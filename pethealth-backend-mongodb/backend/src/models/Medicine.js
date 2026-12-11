import mongoose from 'mongoose';
import { idField, schemaOptions } from './helpers.js';

const medicineSchema = new mongoose.Schema(
  {
    _id: idField,
    userId: { type: String, required: true, index: true },
    petId: { type: String, required: true, index: true },
    name: { type: String, required: true },
    dosage: { type: String, default: '' },
    frequency: { type: String, default: '' },
    startDate: { type: String, default: '' },
    endDate: { type: String, default: '' },
    notes: { type: String, default: '' },
  },
  schemaOptions,
);

export const Medicine = mongoose.model('Medicine', medicineSchema);
