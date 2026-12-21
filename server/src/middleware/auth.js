import jwt from 'jsonwebtoken';

export function requireAuth(request, response, next) {
  const authorization = request.headers.authorization || '';
  const [scheme, token] = authorization.split(' ');

  if (scheme !== 'Bearer' || !token) {
    return response.status(401).json({ message: 'Se requiere autenticación.' });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    request.userId = payload.userId;
    return next();
  } catch (error) {
    return response.status(401).json({ message: 'El token no es válido o expiró.' });
  }
}
