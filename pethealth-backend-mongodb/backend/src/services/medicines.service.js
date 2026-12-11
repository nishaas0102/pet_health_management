import { Medicine } from '../models/index.js';
import { createResourceService } from './resource.service.js';

export const medicinesService = createResourceService({
  Model: Medicine,
  required: ['petId', 'name'],
  defaults: { dosage: '', frequency: '', startDate: '', endDate: '', notes: '' },
});
