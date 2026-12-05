import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import { seedDatabase } from './seedData.js';

dotenv.config();

async function run() {
  try {
    await connectDB(process.env.MONGO_URI);
    const result = await seedDatabase({ reset: true });
    console.log(`Seeded ${result.productsCount} Khazaano paper products, demo users, orders, and waste claims.`);
    console.log('Demo Customer -> amina@campus.edu / Password123!');
    console.log('Demo Admin    -> admin@khazaano.eco / Password123!');
  } catch (err) {
    console.error('Seed failed:', err);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

run();
