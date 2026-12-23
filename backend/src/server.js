import { createApp } from './app.js';
import { connectDatabase, disconnectDatabase } from './config/db.js';
import { env, validateRuntimeEnv } from './config/env.js';
import { ensureSeedData } from './utils/seedService.js';

async function bootstrap() {
  validateRuntimeEnv();
  await connectDatabase();
  await ensureSeedData();

  const app = createApp();
  const server = app.listen(env.port, () => {
    console.log(`Vetrivel Portfolio API listening on http://127.0.0.1:${env.port}`);
  });

  const shutdown = async () => {
    server.close(async () => {
      await disconnectDatabase();
      process.exit(0);
    });
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

bootstrap().catch((err) => {
  console.error('Failed to start backend server:', err.message);
  process.exit(1);
});
