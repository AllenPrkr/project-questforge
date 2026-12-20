import bcrypt from 'bcryptjs';
import { Router } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const router = Router();
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function createToken(userId) {
  return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
}

function publicUser(user) {
  return { id: user._id, name: user.name, email: user.email };
}

router.post('/register', async (request, response) => {
  try {
    const { name, email, password } = request.body;
    const normalizedEmail = email?.trim().toLowerCase();

    if (!name || name.trim().length < 2) {
      return response.status(400).json({ message: 'El nombre debe tener al menos 2 caracteres.' });
    }

    if (!normalizedEmail || !emailPattern.test(normalizedEmail)) {
      return response.status(400).json({ message: 'Introduce un email válido.' });
    }

    if (!password || password.length < 8) {
      return response.status(400).json({ message: 'La contraseña debe tener al menos 8 caracteres.' });
    }

    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return response.status(409).json({ message: 'Ya existe una cuenta con ese email.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name: name.trim(), email: normalizedEmail, password: hashedPassword });

    return response.status(201).json({ token: createToken(user._id.toString()), user: publicUser(user) });
  } catch (error) {
    return response.status(500).json({ message: 'No se pudo crear la cuenta.' });
  }
});

router.post('/login', async (request, response) => {
  try {
    const { email, password } = request.body;
    const normalizedEmail = email?.trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail }).select('+password');
    const passwordMatches = user && password ? await bcrypt.compare(password, user.password) : false;

    if (!user || !passwordMatches) {
      return response.status(401).json({ message: 'Email o contraseña incorrectos.' });
    }

    return response.json({ token: createToken(user._id.toString()), user: publicUser(user) });
  } catch (error) {
    return response.status(500).json({ message: 'No se pudo iniciar sesión.' });
  }
});

export default router;
