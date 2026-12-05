import mongoose from 'mongoose';

let cached = globalThis._khazaanoMongoose;
if (!cached) {
  cached = globalThis._khazaanoMongoose = { conn: null, promise: null };
}

export async function connectDB(uri) {
  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  const mongoUri = uri || process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/khazaano';
  mongoose.set('strictQuery', true);

  if (!cached.promise) {
    cached.promise = mongoose.connect(mongoUri).then((m) => {
      console.log(`MongoDB connected: ${m.connection.host}/${m.connection.name}`);
      return m;
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (err) {
    cached.promise = null;
    throw err;
  }

  return cached.conn;
}
