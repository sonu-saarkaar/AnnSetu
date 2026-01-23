/**
 * @fileoverview Elite error handling system
 * Centralized error handling with user-friendly messages and developer-friendly logs
 */

import { AxiosError } from 'axios';
import { ERROR_MESSAGES } from '../constants';

// ============================================================================
// ERROR CLASSES
// ============================================================================

/**
 * Base application error class
 */
export class AppError extends Error {
  constructor(
    message: string,
    public code: string = 'APP_ERROR',
    public statusCode: number = 500,
    public isOperational: boolean = true
  ) {
    super(message);
    this.name = this.constructor.name;
    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * Authentication error
 */
export class AuthenticationError extends AppError {
  constructor(message: string = ERROR_MESSAGES.UNAUTHORIZED) {
    super(message, 'AUTH_ERROR', 401, true);
  }
}

/**
 * Authorization error
 */
export class AuthorizationError extends AppError {
  constructor(message: string = ERROR_MESSAGES.FORBIDDEN) {
    super(message, 'FORBIDDEN_ERROR', 403, true);
  }
}

/**
 * Validation error
 */
export class ValidationError extends AppError {
  constructor(
    message: string = ERROR_MESSAGES.VALIDATION_ERROR,
    public errors: Array<{ field: string; message: string }> = []
  ) {
    super(message, 'VALIDATION_ERROR', 400, true);
  }
}

/**
 * Not found error
 */
export class NotFoundError extends AppError {
  constructor(message: string = ERROR_MESSAGES.NOT_FOUND) {
    super(message, 'NOT_FOUND', 404, true);
  }
}

/**
 * Network error
 */
export class NetworkError extends AppError {
  constructor(message: string = ERROR_MESSAGES.NETWORK_ERROR) {
    super(message, 'NETWORK_ERROR', 0, true);
  }
}

/**
 * Timeout error
 */
export class TimeoutError extends AppError {
  constructor(message: string = ERROR_MESSAGES.TIMEOUT) {
    super(message, 'TIMEOUT_ERROR', 408, true);
  }
}

// ============================================================================
// ERROR PARSER
// ============================================================================

/**
 * Parsed error object with user-friendly and developer-friendly information
 */
export interface ParsedError {
  message: string;
  code: string;
  statusCode: number;
  isOperational: boolean;
  details?: any;
  stack?: string;
}

/**
 * Parses various error types into a standardized format
 */
export function parseError(error: unknown): ParsedError {
  // Handle AppError instances
  if (error instanceof AppError) {
    return {
      message: error.message,
      code: error.code,
      statusCode: error.statusCode,
      isOperational: error.isOperational,
      details: error instanceof ValidationError ? error.errors : undefined,
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined,
    };
  }

  // Handle Axios errors
  if (error instanceof Error && 'isAxiosError' in error) {
    const axiosError = error as AxiosError;
    
    // Network error (no response)
    if (!axiosError.response) {
      return {
        message: ERROR_MESSAGES.NETWORK_ERROR,
        code: 'NETWORK_ERROR',
        statusCode: 0,
        isOperational: true,
      };
    }

    // Server responded with error
    const response = axiosError.response;
    const data: any = response.data || {};

    // Map HTTP status codes to user-friendly messages
    let message = data.message || data.error || ERROR_MESSAGES.UNKNOWN;
    let code = data.code || 'HTTP_ERROR';

    switch (response.status) {
      case 400:
        message = data.message || ERROR_MESSAGES.VALIDATION_ERROR;
        code = 'VALIDATION_ERROR';
        break;
      case 401:
        message = ERROR_MESSAGES.UNAUTHORIZED;
        code = 'AUTH_ERROR';
        break;
      case 403:
        message = ERROR_MESSAGES.FORBIDDEN;
        code = 'FORBIDDEN_ERROR';
        break;
      case 404:
        message = ERROR_MESSAGES.NOT_FOUND;
        code = 'NOT_FOUND';
        break;
      case 408:
        message = ERROR_MESSAGES.TIMEOUT;
        code = 'TIMEOUT_ERROR';
        break;
      case 429:
        message = 'Too many requests. Please try again later.';
        code = 'RATE_LIMIT_ERROR';
        break;
      case 500:
      case 502:
      case 503:
      case 504:
        message = ERROR_MESSAGES.SERVER_ERROR;
        code = 'SERVER_ERROR';
        break;
    }

    return {
      message,
      code,
      statusCode: response.status,
      isOperational: true,
      details: data.details || data.errors,
    };
  }

  // Handle standard Error objects
  if (error instanceof Error) {
    return {
      message: error.message || ERROR_MESSAGES.UNKNOWN,
      code: 'UNKNOWN_ERROR',
      statusCode: 500,
      isOperational: false,
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined,
    };
  }

  // Handle string errors
  if (typeof error === 'string') {
    return {
      message: error,
      code: 'UNKNOWN_ERROR',
      statusCode: 500,
      isOperational: false,
    };
  }

  // Handle unknown errors
  return {
    message: ERROR_MESSAGES.UNKNOWN,
    code: 'UNKNOWN_ERROR',
    statusCode: 500,
    isOperational: false,
    details: error,
  };
}

// ============================================================================
// ERROR LOGGER
// ============================================================================

/**
 * Logs errors with appropriate level and context
 */
export function logError(error: ParsedError, context?: Record<string, any>): void {
  const isDevelopment = process.env.NODE_ENV === 'development';

  // Don't log operational errors in production (they're expected)
  if (!isDevelopment && error.isOperational) {
    return;
  }

  // Log structure
  const logData = {
    timestamp: new Date().toISOString(),
    code: error.code,
    message: error.message,
    statusCode: error.statusCode,
    isOperational: error.isOperational,
    context,
    ...(isDevelopment && error.stack ? { stack: error.stack } : {}),
    ...(error.details ? { details: error.details } : {}),
  };

  // Log to console in development
  if (isDevelopment) {
    if (error.isOperational) {
      console.warn('⚠️ Operational Error:', logData);
    } else {
      console.error('❌ Fatal Error:', logData);
    }
  }

  // In production, you would send to error tracking service (e.g., Sentry)
  // if (!error.isOperational) {
  //   sendToErrorTrackingService(logData);
  // }
}

// ============================================================================
// ERROR HANDLER HOOK
// ============================================================================

/**
 * React hook for handling errors with toast notifications
 */
export function useErrorHandler() {
  const handleError = (error: unknown, context?: Record<string, any>) => {
    const parsedError = parseError(error);
    logError(parsedError, context);
    return parsedError;
  };

  return { handleError };
}

// ============================================================================
// RETRY LOGIC
// ============================================================================

/**
 * Retry configuration
 */
export interface RetryConfig {
  maxAttempts: number;
  delay: number;
  backoff?: 'linear' | 'exponential';
  shouldRetry?: (error: ParsedError) => boolean;
}

/**
 * Default retry configuration
 */
const DEFAULT_RETRY_CONFIG: RetryConfig = {
  maxAttempts: 3,
  delay: 1000,
  backoff: 'exponential',
  shouldRetry: (error) => {
    // Only retry on network errors or 5xx errors
    return error.statusCode === 0 || error.statusCode >= 500;
  },
};

/**
 * Executes a function with retry logic
 */
export async function withRetry<T>(
  fn: () => Promise<T>,
  config: Partial<RetryConfig> = {}
): Promise<T> {
  const finalConfig = { ...DEFAULT_RETRY_CONFIG, ...config };
  let lastError: ParsedError | null = null;

  for (let attempt = 1; attempt <= finalConfig.maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = parseError(error);

      // Check if we should retry
      const shouldRetry = finalConfig.shouldRetry?.(lastError) ?? true;
      const isLastAttempt = attempt === finalConfig.maxAttempts;

      if (!shouldRetry || isLastAttempt) {
        throw error;
      }

      // Calculate delay
      let delay = finalConfig.delay;
      if (finalConfig.backoff === 'exponential') {
        delay = finalConfig.delay * Math.pow(2, attempt - 1);
      }

      // Wait before retrying
      await new Promise((resolve) => setTimeout(resolve, delay));

      // Log retry attempt
      if (process.env.NODE_ENV === 'development') {
        console.log(`🔄 Retry attempt ${attempt}/${finalConfig.maxAttempts} after ${delay}ms`);
      }
    }
  }

  throw lastError;
}

// ============================================================================
// ASYNC ERROR BOUNDARY
// ============================================================================

/**
 * Wraps async functions to catch and handle errors
 */
export function catchAsync<T extends (...args: any[]) => Promise<any>>(
  fn: T
): (...args: Parameters<T>) => Promise<ReturnType<T> | ParsedError> {
  return async (...args: Parameters<T>) => {
    try {
      return await fn(...args);
    } catch (error) {
      const parsedError = parseError(error);
      logError(parsedError);
      return parsedError;
    }
  };
}

// ============================================================================
// ERROR RECOVERY
// ============================================================================

/**
 * Attempts to recover from an error with fallback
 */
export async function withFallback<T>(
  primaryFn: () => Promise<T>,
  fallbackFn: () => Promise<T> | T
): Promise<T> {
  try {
    return await primaryFn();
  } catch (error) {
    const parsedError = parseError(error);
    logError(parsedError, { recovery: 'fallback' });
    return await fallbackFn();
  }
}
