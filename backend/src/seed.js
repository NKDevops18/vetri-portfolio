import { connectDatabase, disconnectDatabase } from './config/db.js';
import { env } from './config/env.js';
import { seedAdminFromEnv, seedPortfolioContent } from './utils/seedService.js';

async function runSeed() {
  if (!env.mongodbUri && !env.useInMemoryDb) {
    throw new Error('Set MONGODB_URI in backend/.env before running seed.');
  }

  await connectDatabase();
  await seedPortfolioContent();
  const createdAdmin = await seedAdminFromEnv();

  console.log('Portfolio content seed verified.');
  if (createdAdmin) {
    console.log(`Admin account created for ${env.adminEmail}.`);
  } else if (env.adminEmail) {
    console.log(`Admin account for ${env.adminEmail} already exists.`);
  } else {
    console.log('Skipped Admin creation (ADMIN_EMAIL or ADMIN_PASSWORD not set).');
  }

  await disconnectDatabase();
}

runSeed().catch(async (err) => {
  console.error('Seed failed:', err.message);
  await disconnectDatabase();
  process.exit(1);
});
