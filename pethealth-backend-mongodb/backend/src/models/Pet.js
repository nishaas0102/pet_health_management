import mongoose from 'mongoose';
import { idField, schemaOptions } from './helpers.js';

const petSchema = new mongoose.Schema(
  {
    _id: idField,
    userId: { type: String, required: true, index: true },
    name: { type: String, required: true },
    species: { type: String, required: true },
    breed: { type: String, default: '' },
    age: { type: Number, default: 0 },
    gender: { type: String, default: '' },
    weight: { type: Number, default: 0 },
    nextCheckup: { type: String, default: null },
    image: { type: String, default: '' },
  },
  schemaOptions,
);

export const Pet = mongoose.model('Pet', petSchema);
