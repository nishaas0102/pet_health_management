import * as pets from '../services/pets.service.js';

export const list = async (req, res) => res.json(await pets.list(req.user.id));
export const get = async (req, res) => res.json(await pets.get(req.user.id, req.params.id));
export const create = async (req, res) =>
  res.status(201).json(await pets.create(req.user.id, req.body));
export const update = async (req, res) =>
  res.json(await pets.update(req.user.id, req.params.id, req.body));
export const remove = async (req, res) => {
  await pets.remove(req.user.id, req.params.id);
  res.status(204).end();
};
