import { HealthRecord } from '../models/index.js';
import { createResourceService } from './resource.service.js';

export const recordsService = createResourceService({
  Model: HealthRecord,
  required: ['petId', 'title', 'date'],
  defaults: { type: 'Other', notes: '' },
});
