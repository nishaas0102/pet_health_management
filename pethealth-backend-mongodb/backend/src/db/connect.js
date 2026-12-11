import mongoose from 'mongoose';
import { env } from '../config/env.js';

export async function connectDb(uri = env.mongoUri) {
  mongoose.set('strictQuery', true);
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 });
  } catch (error) {
    console.error(`\nCould not connect to MongoDB at ${uri}`);
    console.error('Make sure MongoDB is running (MongoDB Compass can connect to it too).');
    console.error(`Reason: ${error.message}\n`);
    throw error;
  }
  console.log(`Connected to MongoDB: ${mongoose.connection.name}`);
}

export const disconnectDb = () => mongoose.disconnect();
