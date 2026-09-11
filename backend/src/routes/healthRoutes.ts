import { Router } from 'express';
import { env } from '../config/env';
import { prisma } from '../config/prisma';
import { SandboxFactory } from '../sandbox/SandboxFactory';

const router = Router();

// GET /api/health
router.get('/', async (_req, res) => {
  let dbStatus: 'connected' | 'unavailable' = 'connected';
  try {
    await prisma.$queryRaw`SELECT 1`;
  } catch (err: any) {
    // Log technical detail server-side only; never expose credentials or raw error
    console.error('[Health Check DB Error]:', err?.message || err);
    dbStatus = 'unavailable';
  }

  const isHealthy = dbStatus === 'connected';
  const statusCode = isHealthy ? 200 : 503;
  const sandboxProvider = SandboxFactory.getProvider().constructor.name;

  return res.status(statusCode).json({
    status: isHealthy ? 'ok' : 'degraded',
    timestamp: new Date().toISOString(),
    environment: env.NODE_ENV,
    database: dbStatus,
    sandboxProvider,
    aiProvider: env.AI_PROVIDER,
  });
});

export default router;
