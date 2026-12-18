import { env } from './src/config/env.js';
import { connectDb, disconnectDb } from './src/db/connect.js';
import { createApp } from './src/app.js';

try {
  await connectDb();
} catch {
  process.exit(1);
}

const server = createApp().listen(env.port, () => {
  console.log(`PetHealth API running at https://pet-health-management.onrender.com:${env.port} (${env.nodeEnv})`);
});

const shutdown = (signal) => {
  console.log(`${signal} received, shutting down...`);
  server.close(async () => {
    await disconnectDb();
    process.exit(0);
  });
};
process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
