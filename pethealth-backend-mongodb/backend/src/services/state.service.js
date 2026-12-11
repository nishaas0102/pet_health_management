import crypto from 'node:crypto';
import { Pet, HealthRecord, Medicine, Reminder, User } from '../models/index.js';
import { makeSeed } from '../db/seed.js';
import { notFound } from '../utils/httpError.js';
import { requireFields } from '../utils/validate.js';

const findUser = async (userId) => {
  const user = await User.findById(userId);
  if (!user) throw notFound('User not found');
  return user;
};

const mine = async (Model, userId) =>
  (await Model.find({ userId }).sort({ createdAt: 1 })).map((d) => d.toJSON());

export async function fullState(userId) {
  const user = await findUser(userId);
  const [pets, records, medicines, reminders] = await Promise.all([
    mine(Pet, userId),
    mine(HealthRecord, userId),
    mine(Medicine, userId),
    mine(Reminder, userId),
  ]);
  return { owner: { name: user.name, role: user.role }, pets, records, medicines, reminders };
}

export async function updateOwner(userId, body) {
  requireFields(body, ['name', 'role']);
  const user = await findUser(userId);
  user.name = String(body.name).trim();
  user.role = String(body.role).trim();
  await user.save();
  return { name: user.name, role: user.role };
}

export async function clearAll(userId) {
  await Promise.all(
    [Pet, HealthRecord, Medicine, Reminder].map((Model) => Model.deleteMany({ userId })),
  );
  return fullState(userId);
}

/** Replace this user's data with fresh sample data (new ids, so users never collide). */
export async function resetToSample(userId) {
  await clearAll(userId);
  const seed = makeSeed();
  const petIds = new Map();
  const base = Date.now();
  let tick = 0;
  const stamp = () => new Date(base + tick++); // keeps sample order stable

  const withStamp = (item, extra) => ({
    ...item,
    ...extra,
    _id: extra._id ?? crypto.randomUUID(),
    userId,
    createdAt: stamp(),
  });

  const pets = seed.pets.map((pet) => {
    const _id = crypto.randomUUID();
    petIds.set(pet.id, _id);
    const { id, ...rest } = pet; // eslint-disable-line no-unused-vars
    return withStamp(rest, { _id });
  });
  const child = (items) =>
    items.map(({ id, petId, ...rest }) => withStamp(rest, { petId: petIds.get(petId) })); // eslint-disable-line no-unused-vars

  await Pet.insertMany(pets);
  await HealthRecord.insertMany(child(seed.records));
  await Medicine.insertMany(child(seed.medicines));
  await Reminder.insertMany(child(seed.reminders));

  return fullState(userId);
}
