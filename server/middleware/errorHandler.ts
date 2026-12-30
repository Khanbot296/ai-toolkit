import type { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/logger.ts';

export interface AppError extends Error {
  statusCode?: number;
  code?: string;
  details?: unknown;
}

export function errorHandler(
  err: AppError,
  req: Request,
  res: Response,
  _next: NextFunction
): void {
  const statusCode = err.statusCode || (typeof (err as { status?: number }).status === 'number' ? (err as { status?: number }).status : undefined) || 500;
  const rawMessage = err.message || 'An unexpected error occurred.';

  // Attempt to parse structured JSON error payloads returned by @google/genai ApiError
  let parsedErrorStatus: string | undefined;
  let parsedErrorMessage: string | undefined;
  if (rawMessage.trim().startsWith('{')) {
    try {
      const parsed = JSON.parse(rawMessage);
      if (parsed.error) {
        parsedErrorStatus = parsed.error.status;
        parsedErrorMessage = parsed.error.message;
      }
    } catch {
      // Non-JSON error message
    }
  }

  // Safe diagnostic details for development troubleshooting (zero secrets or keys logged)
  const isDev = process.env.NODE_ENV !== 'production';
  const sanitizedMessage = rawMessage
    .replace(/AIza[0-9A-Za-z-_]{35}/g, '[REDACTED_API_KEY]')
    .replace(/AQ\.[0-9A-Za-z-_]{40,}/g, '[REDACTED_API_KEY]');

  if (isDev) {
    logger.error(
      `[DEV DIAGNOSTIC] ${req.method} ${req.path} -> Status: ${statusCode}, Category: ${parsedErrorStatus || err.name || 'INTERNAL'}, Detail: ${parsedErrorMessage || sanitizedMessage}`
    );
  } else {
    logger.error(`API Error on ${req.method} ${req.path}: Status ${statusCode}`);
  }

  // Map low-level or SDK messages to secure, user-friendly messages
  let userMessage = 'AI service is temporarily unavailable. Please try again in a moment.';

  if (rawMessage.includes('GEMINI_API_KEY') || rawMessage.includes('API key not found')) {
    userMessage = 'Gemini API key is not configured on the server. Please check your GEMINI_API_KEY configuration.';
  } else if (
    parsedErrorStatus === 'UNAUTHENTICATED' ||
    statusCode === 401 ||
    rawMessage.includes('UNAUTHENTICATED') ||
    rawMessage.includes('API_KEY_INVALID')
  ) {
    userMessage = 'Invalid or expired API credentials. Please verify your Gemini API key.';
  } else if (
    parsedErrorStatus === 'PERMISSION_DENIED' ||
    statusCode === 403 ||
    rawMessage.includes('PERMISSION_DENIED')
  ) {
    userMessage = 'API request denied. Please check your project and API key permissions.';
  } else if (
    parsedErrorStatus === 'RESOURCE_EXHAUSTED' ||
    statusCode === 429 ||
    rawMessage.includes('RESOURCE_EXHAUSTED') ||
    rawMessage.includes('quota')
  ) {
    userMessage = 'API quota or rate limit exceeded. Please wait a moment before retrying.';
  } else if (
    parsedErrorStatus === 'UNAVAILABLE' ||
    statusCode === 503 ||
    rawMessage.includes('high demand') ||
    rawMessage.includes('UNAVAILABLE')
  ) {
    userMessage = 'The AI model is currently experiencing high demand. Please retry in a few seconds.';
  } else if (
    parsedErrorStatus === 'DEADLINE_EXCEEDED' ||
    statusCode === 504 ||
    rawMessage.includes('DEADLINE_EXCEEDED') ||
    rawMessage.includes('timeout')
  ) {
    userMessage = 'The AI generation request timed out. Please try again with a shorter prompt.';
  } else if (
    parsedErrorStatus === 'INVALID_ARGUMENT' ||
    statusCode === 400 ||
    statusCode === 422 ||
    rawMessage.includes('INVALID_ARGUMENT')
  ) {
    userMessage = 'Invalid input provided. Please verify your prompt parameters and try again.';
  } else if (statusCode === 404) {
    userMessage = 'The requested AI model or resource was not found.';
  }

  res.status(statusCode).json({
    error: statusCode >= 500 ? 'Service Error' : 'Request Error',
    message: userMessage,
    ...(isDev
      ? {
          diagnostic: {
            errorName: err.name || 'Error',
            status: statusCode,
            category: parsedErrorStatus || 'INTERNAL_ERROR',
            detail: parsedErrorMessage || sanitizedMessage,
          },
        }
      : {}),
    timestamp: new Date().toISOString(),
  });
}
