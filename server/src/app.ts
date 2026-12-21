import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import rateLimit from 'express-rate-limit';
import { connectDatabase } from './config/db.js';
import { errorHandler, notFound } from './middleware/error.js';
import authRoutes from './routes/auth.js';
import campaignRoutes from './routes/campaigns.js';
import dndRoutes from './routes/dnd.js';
import userRoutes from './routes/users.js';
import { APP_NAME, DEFAULT_PORT } from './config/constants.js';

const app = express();
const port = Number(process.env.PORT || DEFAULT_PORT);
const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';

app.use(cors({ origin: clientUrl }));
app.set('trust proxy', 1);
app.use(express.json({ limit: '100kb' }));
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 300, standardHeaders: true, legacyHeaders: false }));

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/campaigns', campaignRoutes);
app.use('/api/dnd', dndRoutes);

app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok', app: APP_NAME });
});

app.use(notFound);
app.use(errorHandler);

export { app };

async function startServer(): Promise<void> {
  try {
    await connectDatabase();
    app.listen(port, () => console.log(`QuestForge API escuchando en http://localhost:${port}`));
  } catch (error) {
    console.error('No se pudo conectar con MongoDB:', error);
    process.exit(1);
  }
}

if (process.env.NODE_ENV !== 'test') startServer();
