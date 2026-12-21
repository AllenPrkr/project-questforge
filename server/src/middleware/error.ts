import type { ErrorRequestHandler, RequestHandler } from 'express';

export const notFound: RequestHandler = (_request, response) => {
  response.status(404).json({ message: 'Ruta no encontrada.' });
};

export const errorHandler: ErrorRequestHandler = (error, _request, response, _next) => {
  void _next;
  console.error(error);
  const statusCode = typeof error?.statusCode === 'number' ? error.statusCode : 500;
  const message = statusCode >= 500 ? 'Error interno del servidor.' : error.message;
  response.status(statusCode).json({ message });
};
