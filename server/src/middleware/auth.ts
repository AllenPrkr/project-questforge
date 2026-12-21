import jwt from 'jsonwebtoken';
import type { NextFunction, Request, Response } from 'express';

export function requireAuth(request: Request, response: Response, next: NextFunction): void {
  const authorization = request.headers.authorization || '';
  const [scheme, token] = authorization.split(' ');

  if (scheme !== 'Bearer' || !token) {
    response.status(401).json({ message: 'Se requiere autenticación.' });
    return;
  }

  try {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
      response.status(500).json({ message: 'La autenticación no está configurada.' });
      return;
    }
    const payload = jwt.verify(token, secret);
    if (typeof payload !== 'object' || typeof payload.userId !== 'string') {
      response.status(401).json({ message: 'El token no es válido o expiró.' });
      return;
    }
    request.userId = payload.userId;
    next();
  } catch {
    response.status(401).json({ message: 'El token no es válido o expiró.' });
  }
}
