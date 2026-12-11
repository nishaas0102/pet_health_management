import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const backendRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

// backend/.env first, then the project-root .env (shared with Vite)
dotenv.config({
  path: [path.join(backendRoot, '.env'), path.join(backendRoot, '..', '.env')],
  quiet: true,
});

const nodeEnv = process.env.NODE_ENV || 'development';
const corsOrigin = process.env.CORS_ORIGIN || '*';

let jwtSecret = process.env.JWT_SECRET;
if (!jwtSecret) {
  if (nodeEnv === 'production') {
    throw new Error('JWT_SECRET must be set in production');
  }
  jwtSecret = 'dev-only-insecure-secret';
  if (nodeEnv !== 'test') {
    console.warn('[auth] JWT_SECRET is not set. Using an insecure dev secret. Add JWT_SECRET to backend/.env');
  }
}

export const env = {
  port: Number(process.env.PORT || 3000),
  nodeEnv,
  corsOrigin: corsOrigin === '*' ? '*' : corsOrigin.split(',').map((o) => o.trim()),
  mongoUri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/pethealth',
  jwtSecret,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  dataFile: process.env.DATA_FILE
    ? path.resolve(process.env.DATA_FILE)
    : path.join(backendRoot, 'data', 'pethealth.json'),
  distDir: process.env.DIST_DIR
    ? path.resolve(process.env.DIST_DIR)
    : path.join(backendRoot, '..', 'dist'),
};
