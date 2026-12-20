import mongoose from 'mongoose';
import { Router } from 'express';
import Campaign from '../models/Campaign.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();
router.use(requireAuth);

function validId(id) {
  return mongoose.isValidObjectId(id);
}

router.get('/', async (request, response) => {
  const campaigns = await Campaign.find({ owner: request.userId }).sort({ createdAt: -1 });
  return response.json(campaigns);
});

router.post('/', async (request, response) => {
  try {
    const { name, description, system } = request.body;
    if (!name || name.trim().length < 2) {
      return response.status(400).json({ message: 'El nombre debe tener al menos 2 caracteres.' });
    }

    const campaign = await Campaign.create({
      owner: request.userId,
      name: name.trim(),
      description: description?.trim() || '',
      system: system?.trim() || 'D&D 5e',
    });
    return response.status(201).json(campaign);
  } catch (error) {
    return response.status(500).json({ message: 'No se pudo crear la campaña.' });
  }
});

router.get('/:id', async (request, response) => {
  if (!validId(request.params.id)) return response.status(404).json({ message: 'Campaña no encontrada.' });

  const campaign = await Campaign.findOne({ _id: request.params.id, owner: request.userId });
  if (!campaign) return response.status(404).json({ message: 'Campaña no encontrada.' });
  return response.json(campaign);
});

router.patch('/:id', async (request, response) => {
  if (!validId(request.params.id)) return response.status(404).json({ message: 'Campaña no encontrada.' });

  const updates = {};
  if (request.body.name !== undefined) {
    if (typeof request.body.name !== 'string' || request.body.name.trim().length < 2) {
      return response.status(400).json({ message: 'El nombre debe tener al menos 2 caracteres.' });
    }
    updates.name = request.body.name.trim();
  }
  if (request.body.description !== undefined) updates.description = String(request.body.description).trim();
  if (request.body.system !== undefined) updates.system = String(request.body.system).trim();

  const campaign = await Campaign.findOneAndUpdate(
    { _id: request.params.id, owner: request.userId },
    updates,
    { new: true, runValidators: true },
  );
  if (!campaign) return response.status(404).json({ message: 'Campaña no encontrada.' });
  return response.json(campaign);
});

router.delete('/:id', async (request, response) => {
  if (!validId(request.params.id)) return response.status(404).json({ message: 'Campaña no encontrada.' });

  const campaign = await Campaign.findOneAndDelete({ _id: request.params.id, owner: request.userId });
  if (!campaign) return response.status(404).json({ message: 'Campaña no encontrada.' });
  return response.status(204).send();
});

export default router;
