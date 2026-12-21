import bcrypt from 'bcryptjs';
import { Router, type Request, type Response } from 'express';
import jwt from 'jsonwebtoken';
import User, { type UserDocument } from '../models/User.js';
import rateLimit from 'express-rate-limit';
import { AUTH_RATE_LIMIT_MAX, AUTH_RATE_LIMIT_WINDOW } from '../config/constants.js';
import { MESSAGES } from '../config/messages.js';

const router = Router();
const authLimiter = rateLimit({ windowMs: AUTH_RATE_LIMIT_WINDOW, max: AUTH_RATE_LIMIT_MAX, standardHeaders: true, legacyHeaders: false });
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function publicUser(user: UserDocument) {
  return { id: user._id.toString(), name: user.name, email: user.email };
}

function createToken(userId: string): string {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error(MESSAGES.authNotConfigured);
  return jwt.sign({ userId }, secret, { expiresIn: '7d' });
}

function validateCredentials(body: unknown): { name: string; email: string; password: string } | null {
  if (!body || typeof body !== 'object') return null;
  const { name, email, password } = body as Record<string, unknown>;
  const normalizedName = typeof name === 'string' ? name.trim() : '';
  const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
  if (normalizedName.length < 2 || normalizedName.length > 30) return null;
  if (!emailPattern.test(normalizedEmail) || typeof password !== 'string' || password.length < 8) return null;
  return { name: normalizedName, email: normalizedEmail, password };
}

async function signUp(request: Request, response: Response): Promise<void> {
  const credentials = validateCredentials(request.body);
  if (!credentials) {
    response.status(400).json({ message: MESSAGES.invalidCredentials });
    return;
  }
  const existingUser = await User.findOne({ email: credentials.email });
  if (existingUser) {
    response.status(409).json({ message: MESSAGES.duplicateEmail });
    return;
  }
  const hashedPassword = await bcrypt.hash(credentials.password, 10);
  const user = await User.create({ ...credentials, password: hashedPassword });
  response.status(201).json({ token: createToken(user._id.toString()), user: publicUser(user) });
}

async function signIn(request: Request, response: Response): Promise<void> {
  const email = typeof request.body?.email === 'string' ? request.body.email.trim().toLowerCase() : '';
  const password = typeof request.body?.password === 'string' ? request.body.password : '';
  const user = await User.findOne({ email }).select('+password');
  const passwordMatches = user && password ? await bcrypt.compare(password, user.password) : false;
  if (!user || !passwordMatches) {
    response.status(401).json({ message: MESSAGES.invalidLogin });
    return;
  }
  response.json({ token: createToken(user._id.toString()), user: publicUser(user) });
}

router.post(['/signup', '/register'], authLimiter, signUp);
router.post(['/signin', '/login'], authLimiter, signIn);

export default router;
