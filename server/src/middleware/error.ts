import type { ErrorRequestHandler, RequestHandler } from 'express';
import { MESSAGES } from '../config/messages.js';

export const notFound: RequestHandler = (_request, response) => {
  response.status(404).json({ message: MESSAGES.routeNotFound });
};

export const errorHandler: ErrorRequestHandler = (error, _request, response, _next) => {
  void _next;
  console.error(error);
  const statusCode = typeof error?.statusCode === 'number' ? error.statusCode : 500;
  const message = statusCode >= 500 ? MESSAGES.internalError : error.message;
  response.status(statusCode).json({ message });
};
