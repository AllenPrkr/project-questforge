import jwt from 'jsonwebtoken';
import type { NextFunction, Request, Response } from 'express';
import { MESSAGES } from '../config/messages.js';

export function requireAuth(request: Request, response: Response, next: NextFunction): void {
  const authorization = request.headers.authorization || '';
  const [scheme, token] = authorization.split(' ');

  if (scheme !== 'Bearer' || !token) {
    response.status(401).json({ message: MESSAGES.authRequired });
    return;
  }

  try {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
      response.status(500).json({ message: MESSAGES.authNotConfigured });
      return;
    }
    const payload = jwt.verify(token, secret);
    if (typeof payload !== 'object' || typeof payload.userId !== 'string') {
      response.status(401).json({ message: MESSAGES.invalidToken });
      return;
    }
    request.userId = payload.userId;
    next();
  } catch {
    response.status(401).json({ message: MESSAGES.invalidToken });
  }
}
