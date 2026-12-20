import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import { connectDatabase } from './config/db.js';

const app = express();
const port = process.env.PORT || 3000;

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json());

app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok', app: 'QuestForge' });
});

app.use((_request, response) => {
  response.status(404).json({ message: 'Ruta no encontrada' });
});

async function startServer() {
  try {
    await connectDatabase();
    app.listen(port, () => {
      console.log(`QuestForge API escuchando en http://localhost:${port}`);
    });
  } catch (error) {
    console.error('No se pudo conectar con MongoDB:', error.message);
    process.exit(1);
  }
}

startServer();
