import dotenv from 'dotenv';
import app from '../app.js';
import { connectDB } from '../config/db.js';
import { seedDatabaseIfEmpty } from '../seedData.js';

dotenv.config();

let seedPromise = null;

export default async function handler(req, res) {
  await connectDB(process.env.MONGO_URI);
  if (process.env.AUTO_SEED === 'true') {
    if (!seedPromise) {
      seedPromise = seedDatabaseIfEmpty().catch((err) => {
        seedPromise = null;
        throw err;
      });
    }
    await seedPromise;
  }
  return app(req, res);
}
