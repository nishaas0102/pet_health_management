import mongoose from 'mongoose';
import { idField, schemaOptions } from './helpers.js';

const reminderSchema = new mongoose.Schema(
  {
    _id: idField,
    userId: { type: String, required: true, index: true },
    petId: { type: String, required: true, index: true },
    type: { type: String, default: 'other' },
    title: { type: String, required: true },
    note: { type: String, default: '' },
    date: { type: String, required: true },
    done: { type: Boolean, default: false },
  },
  schemaOptions,
);

export const Reminder = mongoose.model('Reminder', reminderSchema);
