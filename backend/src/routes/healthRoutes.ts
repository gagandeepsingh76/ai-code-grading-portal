import { Router } from 'express';
import { env } from '../config/env';
import { prisma } from '../config/prisma';
import { SandboxFactory } from '../sandbox/SandboxFactory';

const router = Router();

// GET /api/health
router.get('/', async (_req, res) => {
  let dbStatus = 'healthy';
  try {
    await prisma.$queryRaw`SELECT 1`;
  } catch (err: any) {
    dbStatus = `unhealthy: ${err.message}`;
  }

  const sandboxProvider = SandboxFactory.getProvider().constructor.name;

  return res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    environment: env.NODE_ENV,
    database: dbStatus,
    sandboxProvider,
    aiProvider: env.AI_PROVIDER,
  });
});

export default router;
