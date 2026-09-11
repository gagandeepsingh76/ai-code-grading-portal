import { NextFunction, Request, Response } from 'express';
import { env } from '../config/env';

export const errorHandler = (err: any, _req: Request, res: Response, _next: NextFunction) => {
  console.error('[Unhandled Server Error]:', err);

  const statusCode = err.status || err.statusCode || 500;
  let message = err.message || 'Internal Server Error';

  const isProduction = env.NODE_ENV === 'production' || process.env.NODE_ENV === 'production';

  // In production, sanitize database and internal errors to prevent leaking infrastructure details
  if (isProduction) {
    const isPrismaOrDbError =
      err?.name?.includes('Prisma') ||
      err?.constructor?.name?.includes('Prisma') ||
      (typeof err?.message === 'string' && (
        err.message.includes('prisma') ||
        err.message.includes('FATAL:') ||
        err.message.includes('database') ||
        err.message.includes('ENOTFOUND') ||
        err.message.includes('ECONNREFUSED') ||
        err.message.includes('tenant')
      ));

    if (isPrismaOrDbError) {
      message = 'Database service is temporarily unavailable. Please try again shortly.';
    } else if (statusCode >= 500) {
      message = 'An unexpected internal error occurred. Please try again later.';
    }
  }

  return res.status(statusCode).json({
    error: message,
    ...(env.NODE_ENV === 'development' ? { stack: err.stack } : {}),
  });
};
