import { Pet, Reminder, HealthRecord, Medicine } from '../models/index.js';
import { badRequest, notFound } from '../utils/httpError.js';
import { nonNegativeNumber, pick, requireFields } from '../utils/validate.js';

const PET_FIELDS = ['name', 'species', 'breed', 'age', 'gender', 'weight', 'nextCheckup', 'image'];

async function findOwn(userId, id) {
  const pet = await Pet.findOne({ _id: id, userId });
  if (!pet) throw notFound('Pet not found');
  return pet;
}

export async function list(userId) {
  const pets = await Pet.find({ userId }).sort({ createdAt: 1 });
  return pets.map((p) => p.toJSON());
}

export async function get(userId, id) {
  return (await findOwn(userId, id)).toJSON();
}

export async function create(userId, body) {
  requireFields(body, ['name', 'species']);

  const data = {
    userId,
    name: String(body.name).trim(),
    species: String(body.species).trim(),
    breed: String(body.breed ?? '').trim(),
    age: nonNegativeNumber(body.age ?? 0, 'Age'),
    gender: String(body.gender ?? ''),
    weight: nonNegativeNumber(body.weight ?? 0, 'Weight'),
    nextCheckup: body.nextCheckup || null,
    image: String(body.image ?? ''),
  };
  if (!data.name || !data.species) throw badRequest('Name and species cannot be empty');

  const pet = await Pet.create(data);

  // Auto-create a checkup reminder when a next checkup date is given
  if (pet.nextCheckup) {
    await Reminder.create({
      userId,
      petId: pet._id,
      type: 'checkup',
      title: `${pet.name}'s Vet Checkup`,
      note: 'Regular health check',
      date: pet.nextCheckup,
      done: false,
    });
  }
  return pet.toJSON();
}

export async function update(userId, id, body) {
  const pet = await findOwn(userId, id);

  const updates = pick(body, PET_FIELDS);
  if (updates.name !== undefined) updates.name = String(updates.name).trim();
  if (updates.species !== undefined) updates.species = String(updates.species).trim();
  if (updates.name === '' || updates.species === '') {
    throw badRequest('Name and species cannot be empty');
  }
  if (updates.age !== undefined) updates.age = nonNegativeNumber(updates.age, 'Age');
  if (updates.weight !== undefined) updates.weight = nonNegativeNumber(updates.weight, 'Weight');

  pet.set(updates);
  await pet.save();

  // Keep this pet's checkup reminders in sync
  const reminderUpdate = { title: `${pet.name}'s Vet Checkup` };
  if (updates.nextCheckup) reminderUpdate.date = updates.nextCheckup;
  await Reminder.updateMany({ userId, petId: pet._id, type: 'checkup' }, { $set: reminderUpdate });

  return pet.toJSON();
}

export async function remove(userId, id) {
  const pet = await findOwn(userId, id);
  await Promise.all([
    pet.deleteOne(),
    HealthRecord.deleteMany({ userId, petId: pet._id }),
    Medicine.deleteMany({ userId, petId: pet._id }),
    Reminder.deleteMany({ userId, petId: pet._id }),
  ]);
}
