import mongoose from 'mongoose';

export async function connectDatabase(): Promise<boolean> {
  const { MONGODB_URI } = process.env;

  if (!MONGODB_URI) {
    console.warn('MONGODB_URI no está configurada; el servidor se iniciará sin base de datos.');
    return false;
  }

  await mongoose.connect(MONGODB_URI);
  console.log('Conexión con MongoDB establecida.');
  return true;
}

