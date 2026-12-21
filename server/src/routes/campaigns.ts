import mongoose from 'mongoose';
import { Router, type Request } from 'express';
import Campaign from '../models/Campaign.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();
router.use(requireAuth);

function userId(request: Request): string {
  if (!request.userId) throw new Error('Usuario no autenticado.');
  return request.userId;
}

function validId(id: string): boolean { return mongoose.isValidObjectId(id); }

router.get('/', async (request, response) => {
  response.json(await Campaign.find({ owner: userId(request) }).sort({ createdAt: -1 }));
});

router.post('/', async (request, response) => {
  const { name, description, system } = request.body as Record<string, unknown>;
  if (typeof name !== 'string' || name.trim().length < 2) {
    response.status(400).json({ message: 'El nombre debe tener al menos 2 caracteres.' });
    return;
  }
  const campaign = await Campaign.create({
    owner: userId(request),
    name: name.trim(),
    description: typeof description === 'string' ? description.trim() : '',
    system: typeof system === 'string' && system.trim() ? system.trim() : 'D&D 5e',
  });
  response.status(201).json(campaign);
});

router.get('/:id', async (request, response) => {
  if (!validId(request.params.id)) { response.status(404).json({ message: 'Campaña no encontrada.' }); return; }
  const campaign = await Campaign.findById(request.params.id);
  if (!campaign) { response.status(404).json({ message: 'Campaña no encontrada.' }); return; }
  if (campaign.owner.toString() !== userId(request)) { response.status(403).json({ message: 'No tienes permiso para ver esta campaña.' }); return; }
  response.json(campaign);
});

router.patch('/:id', async (request, response) => {
  if (!validId(request.params.id)) { response.status(404).json({ message: 'Campaña no encontrada.' }); return; }
  const updates: Record<string, string> = {};
  if (request.body.name !== undefined) {
    if (typeof request.body.name !== 'string' || request.body.name.trim().length < 2) {
      response.status(400).json({ message: 'El nombre debe tener al menos 2 caracteres.' }); return;
    }
    updates.name = request.body.name.trim();
  }
  if (request.body.description !== undefined) updates.description = String(request.body.description).trim();
  if (request.body.system !== undefined) updates.system = String(request.body.system).trim();
  const existing = await Campaign.findById(request.params.id);
  if (!existing) { response.status(404).json({ message: 'Campaña no encontrada.' }); return; }
  if (existing.owner.toString() !== userId(request)) { response.status(403).json({ message: 'No tienes permiso para modificar esta campaña.' }); return; }
  const campaign = await Campaign.findByIdAndUpdate(request.params.id, updates, { new: true, runValidators: true });
  response.json(campaign);
});

router.delete('/:id', async (request, response) => {
  if (!validId(request.params.id)) { response.status(404).json({ message: 'Campaña no encontrada.' }); return; }
  const campaign = await Campaign.findById(request.params.id);
  if (!campaign) { response.status(404).json({ message: 'Campaña no encontrada.' }); return; }
  if (campaign.owner.toString() !== userId(request)) { response.status(403).json({ message: 'No tienes permiso para eliminar esta campaña.' }); return; }
  await Campaign.deleteOne({ _id: request.params.id });
  response.status(204).send();
});

export default router;
