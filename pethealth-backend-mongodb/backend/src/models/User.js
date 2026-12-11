import mongoose from 'mongoose';
import { idField, schemaOptions } from './helpers.js';

const userSchema = new mongoose.Schema(
  {
    _id: idField,
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    role: { type: String, default: 'Pet Owner' },
    passwordHash: { type: String, required: true },
  },
  schemaOptions,
);

export const User = mongoose.model('User', userSchema);
