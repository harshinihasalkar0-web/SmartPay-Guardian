// SmartPay Guardian - Global Express Error Handler Middleware

import { formatResponse } from '../utils/responseFormatter.js';
import { AppError } from '../utils/errors.js';

export const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;
  error.statusCode = err.statusCode || 500;

  // Log internal errors for operations tracing
  if (error.statusCode >= 500) {
    console.error('SERVER ERROR 💥:', err);
  }

  // Handle Prisma Database Constraints
  if (err.code === 'P2002') {
    // Unique constraint violation
    const targetField = err.meta?.target ? err.meta.target.join(', ') : 'Field';
    error.message = `Resource matching this ${targetField} already registered.`;
    error.statusCode = 409;
  }

  if (err.code === 'P2025') {
    // Record not found
    error.message = 'The requested database record does not exist.';
    error.statusCode = 404;
  }

  // JSON Web Token Errors
  if (err.name === 'JsonWebTokenError') {
    error.message = 'Authentication token is invalid. Please sign in again.';
    error.statusCode = 401;
  }
  
  if (err.name === 'TokenExpiredError') {
    error.message = 'Session has expired. Please authenticate again.';
    error.statusCode = 401;
  }

  res.status(error.statusCode).json(
    formatResponse(
      error.message || 'A critical server error occurred.',
      null,
      false
    )
  );
};

export default errorHandler;
