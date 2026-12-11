/**
 * Copies data from the old JSON file (data/pethealth.json) into MongoDB.
 * Safe to run more than once: existing items are skipped, nothing is duplicated.
 *
 *   npm run import:json                      (uses data/pethealth.json)
 *   npm run import:json -- path/to/file.json
 */
import fs from 'node:fs';
import { env } from '../src/config/env.js';
import { connectDb, disconnectDb } from '../src/db/connect.js';
import { HealthRecord, Medicine, Pet, Reminder, User } from '../src/models/index.js';

const file = process.argv[2] ? process.argv[2] : env.dataFile;
if (!fs.existsSync(file)) {
  console.error(`File not found: ${file}`);
  process.exit(1);
}

const data = JSON.parse(fs.readFileSync(file, 'utf8'));
await connectDb();

const base = Date.now();
let tick = 0;
const stamp = () => new Date(base + tick++);

async function insertIfMissing(Model, doc) {
  const res = await Model.collection.updateOne(
    { _id: doc._id },
    { $setOnInsert: doc },
    { upsert: true },
  );
  return res.upsertedCount === 1;
}

const counts = {};
const bump = (key, inserted) => {
  counts[key] ??= { imported: 0, skipped: 0 };
  counts[key][inserted ? 'imported' : 'skipped']++;
};

// ---- users ----
for (const u of data.users ?? []) {
  try {
    const inserted = await insertIfMissing(User, {
      _id: u.id,
      name: u.name,
      email: String(u.email).toLowerCase(),
      role: u.role || 'Pet Owner',
      passwordHash: u.passwordHash,
      createdAt: u.createdAt ? new Date(u.createdAt) : stamp(),
    });
    bump('users', inserted);
  } catch (error) {
    if (error.code !== 11000) throw error;
    bump('users', false); // same email already exists in MongoDB
  }
}

// Items from before accounts existed (no userId) go to the first user
const firstUser = (data.users ?? [])[0]?.id ?? (await User.findOne().sort({ createdAt: 1 }))?._id;
let orphansSkipped = 0;

const collections = [
  ['pets', Pet],
  ['records', HealthRecord],
  ['medicines', Medicine],
  ['reminders', Reminder],
];
for (const [key, Model] of collections) {
  for (const item of data[key] ?? []) {
    const { id, userId, ...rest } = item;
    const owner = userId || firstUser;
    if (!owner) { orphansSkipped++; continue; }
    const inserted = await insertIfMissing(Model, { ...rest, _id: id, userId: owner, createdAt: stamp() });
    bump(key, inserted);
  }
}

console.log('\nImport finished:');
for (const [key, c] of Object.entries(counts)) {
  console.log(`  ${key.padEnd(10)} imported: ${c.imported}, already there: ${c.skipped}`);
}
if (orphansSkipped) {
  console.log(`\n${orphansSkipped} item(s) had no owner and there is no user yet.`);
  console.log('Create an account in the app first, then run the import again.');
}
await disconnectDb();
