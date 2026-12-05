import dotenv from 'dotenv';
import app from './app.js';
import { connectDB } from './config/db.js';
import { seedDatabaseIfEmpty } from './seedData.js';

dotenv.config();

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await connectDB(process.env.MONGO_URI);
    if (process.env.AUTO_SEED === 'true') {
      const seeded = await seedDatabaseIfEmpty();
      if (seeded) {
        console.log('Database was empty — auto-seeded Khazaano catalog and demo data.');
      }
    }
    app.listen(PORT, () => {
      console.log(`Khazaano API listening on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
}

startServer();
