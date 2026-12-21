import { Router } from 'express';
import User from '../models/User.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();
router.use(requireAuth);

router.get('/me', async (request, response) => {
  const user = await User.findById(request.userId);
  if (!user) {
    response.status(404).json({ message: 'Usuario no encontrado.' });
    return;
  }
  response.json({ id: user._id.toString(), name: user.name, email: user.email });
});

export default router;
