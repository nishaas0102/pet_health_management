import { Router } from 'express';
import { createResourceController } from '../controllers/resource.controller.js';

export function createResourceRouter(service, extend) {
  const c = createResourceController(service);
  const router = Router();
  router.get('/', c.list);
  router.post('/', c.create);
  if (extend) extend(router); // extra routes must be added before '/:id'
  router.get('/:id', c.get);
  router.patch('/:id', c.update);
  router.delete('/:id', c.remove);
  return router;
}
