import mongoose from 'mongoose';
import { idField, schemaOptions } from './helpers.js';

const recordSchema = new mongoose.Schema(
  {
    _id: idField,
    userId: { type: String, required: true, index: true },
    petId: { type: String, required: true, index: true },
    type: { type: String, default: 'Other' },
    title: { type: String, required: true },
    date: { type: String, required: true },
    notes: { type: String, default: '' },
  },
  schemaOptions,
);

export const HealthRecord = mongoose.model('Record', recordSchema);
