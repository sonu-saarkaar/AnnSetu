import { logger } from '../utils/logger.js';
import { env } from '../config/env.js';

export const notFound = (req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  error.status = 404;
  next(error);
};

export const errorHandler = (err, req, res, next) => {
  const statusCode = err.status || 500;
  logger.error({ err, path: req.originalUrl }, 'API Error');
  
  // Never expose stack trace or internal errors in production
  const isProduction = env.NODE_ENV === 'production';
  const response = {
    success: false,
    message: isProduction 
      ? (statusCode === 500 ? 'Internal server error' : err.message)
      : err.message || 'Server error',
  };
  
  // Only expose validation errors in development
  if (!isProduction && err.errors) {
    response.errors = err.errors;
  }
  
  res.status(statusCode).json(response);
};
