import { Request } from 'express';
import rateLimit from 'express-rate-limit';

/**
 * Safe rate-limit key generator:
 * - For authenticated requests (Bearer JWT present): Scopes rate limit to user token + client IP.
 *   This ensures individual authenticated students do not collide even if behind the same NAT/proxy.
 * - For unauthenticated requests (e.g. login, health): Scopes to client IP.
 */
export const getUserOrIpKey = (req: Request): string => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.substring(7).trim();
    if (token.length > 10) {
      return `usr_${token.slice(-24)}_${req.ip}`;
    }
  }
  return `ip_${req.ip}`;
};

// General API rate limiter (200 requests per 15 minutes per user/IP)
export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: getUserOrIpKey,
  message: { error: 'Too many requests, please try again later.' },
});

// Stricter limiter for heavy code execution & AI generation (20 requests per 5 minutes per user/IP)
export const executionLimiter = rateLimit({
  windowMs: 5 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: getUserOrIpKey,
  message: { error: 'Execution limit exceeded. Please wait a few moments before trying again.' },
});
