// Integration tests - they need a running MongoDB (the same one Compass connects to).
// They use a throw-away database that is dropped at the end, so your real data is never touched.
import assert from 'node:assert/strict';
import mongoose from 'mongoose';
import { after, before, describe, it } from 'node:test';

process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test-secret';
const baseUri = process.env.MONGODB_URI_TEST || 'mongodb://127.0.0.1:27017';
const testUri = `${baseUri.replace(/\/$/, '')}/pethealth_test_${process.pid}`;

const { connectDb, disconnectDb } = await import('../src/db/connect.js');
const { createApp } = await import('../src/app.js');

let server;
let base;
const call = async (method, url, body, token) => {
  const res = await fetch(base + url, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  return { status: res.status, body: text ? JSON.parse(text) : null };
};

let alice;
let bob;
let alicePets = []; // Bruno, Luna, Coco after reset

before(async () => {
  await connectDb(testUri);
  await mongoose.connection.dropDatabase();
  await Promise.all(Object.values(mongoose.models).map((m) => m.init())); // build unique indexes
  server = createApp().listen(0);
  base = `https://pet-health-management.onrender.com:${server.address().port}`;
});
after(async () => {
  server.close();
  await mongoose.connection.dropDatabase();
  await disconnectDb();
});

describe('auth', () => {
  it('rejects requests without a token', async () => {
    assert.equal((await call('GET', '/api/pets')).status, 401);
    assert.equal((await call('GET', '/api/state', null, 'garbage')).status, 401);
    assert.equal((await call('GET', '/api/health')).status, 200); // public
  });

  it('validates signup', async () => {
    const bad = (b) => call('POST', '/api/auth/register', b);
    assert.equal((await bad({ name: 'A', email: 'nope', password: 'password1' })).status, 400);
    assert.equal((await bad({ name: 'A', email: 'a@b.com', password: 'short' })).status, 400);
    assert.equal((await bad({ email: 'a@b.com', password: 'password1' })).status, 400);
  });

  it('registers, logs in, /me works, password hash never leaks', async () => {
    const r = await call('POST', '/api/auth/register', { name: 'Alice', email: 'Alice@Test.com', password: 'password1' });
    assert.equal(r.status, 201);
    assert.equal(r.body.user.email, 'alice@test.com');
    assert.equal(r.body.user.passwordHash, undefined);
    alice = r.body.token;

    const login = await call('POST', '/api/auth/login', { email: 'ALICE@test.com', password: 'password1' });
    assert.equal(login.status, 200);
    const me = await call('GET', '/api/auth/me', null, login.body.token);
    assert.equal(me.body.user.name, 'Alice');

    // new accounts start empty
    const state = await call('GET', '/api/state', null, alice);
    assert.equal(state.body.pets.length, 0);
    assert.equal(state.body.owner.name, 'Alice');
  });

  it('rejects duplicate email and wrong password', async () => {
    assert.equal((await call('POST', '/api/auth/register', { name: 'X', email: 'alice@test.com', password: 'password1' })).status, 409);
    assert.equal((await call('POST', '/api/auth/login', { email: 'alice@test.com', password: 'wrongpass1' })).status, 401);
    assert.equal((await call('POST', '/api/auth/login', { email: 'ghost@test.com', password: 'password1' })).status, 401);
  });
});

describe('sample data + per-user isolation', () => {
  it('reset loads sample data with consistent ids, in order', async () => {
    const reset = await call('POST', '/api/reset', null, alice);
    assert.equal(reset.status, 200);
    alicePets = reset.body.pets;
    assert.deepEqual(alicePets.map((p) => p.name), ['Bruno', 'Luna', 'Coco']);
    assert.ok(alicePets.every((p) => typeof p.id === 'string' && !p._id && !p.userId && !p.__v));

    const petIds = new Set(alicePets.map((p) => p.id));
    assert.equal(reset.body.records.length, 4);
    assert.ok(reset.body.records.every((r) => petIds.has(r.petId)));
    assert.equal(reset.body.medicines.length, 2);
    assert.equal(reset.body.reminders.length, 3);
  });

  it('second user cannot see or touch the first user\'s data', async () => {
    const r = await call('POST', '/api/auth/register', { name: 'Bob', email: 'bob@test.com', password: 'password1' });
    bob = r.body.token;
    const brunoId = alicePets[0].id;

    assert.equal((await call('GET', '/api/pets', null, bob)).body.length, 0);
    assert.equal((await call('GET', `/api/pets/${brunoId}`, null, bob)).status, 404);
    assert.equal((await call('PATCH', `/api/pets/${brunoId}`, { name: 'Hacked' }, bob)).status, 404);
    assert.equal((await call('DELETE', `/api/pets/${brunoId}`, null, bob)).status, 404);
    assert.equal((await call('POST', '/api/records', { petId: brunoId, title: 't', date: 'd' }, bob)).status, 400);
    assert.equal((await call('GET', `/api/pets/${brunoId}`, null, alice)).body.name, 'Bruno');
    assert.equal((await call('GET', '/api/pets/not-a-real-id', null, alice)).status, 404);
  });
});

describe('PetHealth API (authenticated)', () => {
  it('pet CRUD with checkup reminder + cascade delete', async () => {
    const created = await call('POST', '/api/pets', { name: 'Rex', species: 'Dog', age: 2, nextCheckup: '2030-01-01' }, alice);
    assert.equal(created.status, 201);
    assert.equal(created.body.breed, '');
    const id = created.body.id;

    assert.equal((await call('GET', `/api/reminders?petId=${id}`, null, alice)).body.length, 1);
    const patched = await call('PATCH', `/api/pets/${id}`, { name: 'Max', weight: '12.5' }, alice);
    assert.equal(patched.body.name, 'Max');
    assert.equal(patched.body.weight, 12.5);
    assert.equal((await call('GET', `/api/reminders?petId=${id}`, null, alice)).body[0].title, "Max's Vet Checkup");

    await call('POST', '/api/records', { petId: id, title: 'Checkup', date: '2030-01-02' }, alice);
    assert.equal((await call('DELETE', `/api/pets/${id}`, null, alice)).status, 204);
    assert.equal((await call('GET', `/api/records?petId=${id}`, null, alice)).body.length, 0);
    assert.equal((await call('GET', `/api/reminders?petId=${id}`, null, alice)).body.length, 0);
    assert.equal((await call('GET', `/api/pets/${id}`, null, alice)).status, 404);
  });

  it('validates input', async () => {
    assert.equal((await call('POST', '/api/pets', { name: 'x' }, alice)).status, 400);
    assert.equal((await call('POST', '/api/pets', { name: 'x', species: 'Dog', age: -1 }, alice)).status, 400);
    assert.equal((await call('POST', '/api/records', { petId: 'nope', title: 't', date: 'd' }, alice)).status, 400);
    assert.equal((await call('PATCH', `/api/pets/${alicePets[0].id}`, { name: '  ' }, alice)).status, 400);
  });

  it('medicines, reminder toggle, owner, unknown route, id/userId cannot be overridden', async () => {
    const petId = alicePets[0].id;
    const med = await call('POST', '/api/medicines', { petId, name: 'Test' }, alice);
    assert.equal(med.status, 201);
    assert.equal(med.body.dosage, '');

    const remId = (await call('GET', '/api/reminders', null, alice)).body[0].id;
    assert.equal((await call('PATCH', `/api/reminders/${remId}/toggle`, null, alice)).body.done, true);
    assert.equal((await call('PATCH', `/api/reminders/${remId}/toggle`, null, alice)).body.done, false);

    const upd = await call('PATCH', `/api/medicines/${med.body.id}`, { dosage: '2 tablets' }, alice);
    assert.equal(upd.body.dosage, '2 tablets');
    assert.equal((await call('DELETE', `/api/medicines/${med.body.id}`, null, alice)).status, 204);

    assert.equal((await call('PUT', '/api/owner', { name: 'Alice B', role: 'Owner' }, alice)).body.name, 'Alice B');
    assert.equal((await call('GET', '/api/nothing', null, alice)).status, 404);

    const r = await call('POST', '/api/records', { id: 'hack', _id: 'hack', userId: 'x', petId, title: 'a', date: 'b' }, alice);
    assert.notEqual(r.body.id, 'hack');
    assert.equal(r.body.userId, undefined);
  });

  it('clear + reset only affect the current user', async () => {
    await call('POST', '/api/pets', { name: 'BobPet', species: 'Cat' }, bob);

    assert.equal((await call('POST', '/api/clear', null, alice)).body.pets.length, 0);
    assert.equal((await call('GET', '/api/pets', null, bob)).body.length, 1);

    assert.equal((await call('POST', '/api/reset', null, alice)).body.pets.length, 3);
    assert.equal((await call('GET', '/api/pets', null, bob)).body.length, 1);
  });
});
