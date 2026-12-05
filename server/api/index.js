import dotenv from 'dotenv';
import app from '../app.js';
import { connectDB } from '../config/db.js';
import { seedDatabaseIfEmpty } from '../seedData.js';

dotenv.config();

let seededCheckDone = false;

export default async function handler(req, res) {
  await connectDB(process.env.MONGO_URI);
  if (!seededCheckDone && process.env.AUTO_SEED === 'true') {
    seededCheckDone = true;
    await seedDatabaseIfEmpty();
  }
  return app(req, res);
}
