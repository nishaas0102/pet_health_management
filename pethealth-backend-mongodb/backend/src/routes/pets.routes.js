import { Router } from 'express';
import * as c from '../controllers/pets.controller.js';

const router = Router();
router.get('/', c.list);
router.post('/', c.create);
router.get('/:id', c.get);
router.patch('/:id', c.update);
router.delete('/:id', c.remove);

export default router;
