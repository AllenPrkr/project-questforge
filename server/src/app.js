import 'dotenv/config';
import cors from 'cors';
import express from 'express';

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

app.listen(port, () => {
  console.log(`QuestForge API escuchando en http://localhost:${port}`);
});
