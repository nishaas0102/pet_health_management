import { Router } from 'express';
import * as state from '../controllers/state.controller.js';
import { requireAuth } from '../middleware/auth.js';
import { recordsService } from '../services/records.service.js';
import { medicinesService } from '../services/medicines.service.js';
import { remindersService, toggleReminder } from '../services/reminders.service.js';
import authRoutes from './auth.routes.js';
import petsRoutes from './pets.routes.js';
import { createResourceRouter } from './resource.routes.js';

const api = Router();

// ---- public ----
api.get('/health', state.health);
api.use('/auth', authRoutes);

// ---- everything below requires a logged-in user ----
api.use(requireAuth);

api.get('/state', state.getState);
api.put('/owner', state.updateOwner);
api.post('/reset', state.reset);
api.post('/clear', state.clear);

api.use('/pets', petsRoutes);
api.use('/records', createResourceRouter(recordsService));
api.use('/medicines', createResourceRouter(medicinesService));
api.use(
  '/reminders',
  createResourceRouter(remindersService, (router) => {
    router.patch('/:id/toggle', async (req, res) =>
      res.json(await toggleReminder(req.user.id, req.params.id)),
    );
  }),
);

export default api;
