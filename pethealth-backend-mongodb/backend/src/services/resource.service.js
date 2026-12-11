import { Pet } from '../models/index.js';
import { badRequest, notFound } from '../utils/httpError.js';
import { isBlank, pick, requireFields } from '../utils/validate.js';

async function requireOwnPet(userId, petId) {
  const exists = await Pet.exists({ _id: String(petId), userId });
  if (!exists) throw badRequest('Pet not found');
}

/**
 * Generic CRUD service for per-pet collections (records, medicines, reminders).
 * Every operation is scoped to the logged-in user.
 */
export function createResourceService({ Model, required, defaults }) {
  const allowed = [...new Set(['petId', ...Object.keys(defaults), ...required])];

  const findOwn = async (userId, id) => {
    const doc = await Model.findOne({ _id: id, userId });
    if (!doc) throw notFound('Item not found');
    return doc;
  };

  const clean = (data) => {
    for (const f of required) {
      if (typeof data[f] === 'string') data[f] = data[f].trim();
      if (isBlank(data[f])) throw badRequest(`${f} is required`);
    }
    return data;
  };

  return {
    async list(userId, petId) {
      const filter = { userId };
      if (petId) filter.petId = String(petId);
      const docs = await Model.find(filter).sort({ createdAt: 1 });
      return docs.map((d) => d.toJSON());
    },

    async get(userId, id) {
      return (await findOwn(userId, id)).toJSON();
    },

    async create(userId, body) {
      requireFields(body, required);
      await requireOwnPet(userId, body.petId);
      const data = clean({ ...defaults, ...pick(body, allowed) });
      const doc = await Model.create({ ...data, userId });
      return doc.toJSON();
    },

    async update(userId, id, body) {
      const doc = await findOwn(userId, id);
      if (body.petId !== undefined) await requireOwnPet(userId, body.petId);
      const updates = pick(body, allowed);
      clean({ ...doc.toObject(), ...updates });
      doc.set(updates);
      await doc.save();
      return doc.toJSON();
    },

    async remove(userId, id) {
      const doc = await findOwn(userId, id);
      await doc.deleteOne();
    },
  };
}
