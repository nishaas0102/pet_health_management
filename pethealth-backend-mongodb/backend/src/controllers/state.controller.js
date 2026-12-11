import * as stateService from '../services/state.service.js';

export const health = (_req, res) => res.json({ status: 'ok' });
export const getState = async (req, res) => res.json(await stateService.fullState(req.user.id));
export const updateOwner = async (req, res) =>
  res.json(await stateService.updateOwner(req.user.id, req.body));
export const reset = async (req, res) => res.json(await stateService.resetToSample(req.user.id));
export const clear = async (req, res) => res.json(await stateService.clearAll(req.user.id));
