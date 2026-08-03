import { Router } from 'express';
import { prisma } from '../config/prisma';
import { authenticate } from '../middleware/authMiddleware';
import { executionLimiter } from '../middleware/rateLimiter';
import { GradingService } from '../services/GradingService';
import { runCodeSchema, submitCodeSchema } from '../validators';

const router = Router();

// GET /api/problems
router.get('/', async (_req, res, next) => {
  try {
    const problems = await prisma.problem.findMany({
      select: {
        id: true,
        title: true,
        slug: true,
        description: true,
        difficulty: true,
        language: true,
        createdAt: true,
        _count: {
          select: { testCases: true, submissions: true },
        },
      },
      orderBy: { createdAt: 'asc' },
    });
    return res.json({ problems });
  } catch (err) {
    next(err);
  }
});

// GET /api/problems/:id
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const problem = await prisma.problem.findFirst({
      where: {
        OR: [{ id }, { slug: id }],
      },
      include: {
        testCases: {
          where: { isHidden: false }, // STRICT PRIVACY: Only return public sample test cases
          select: {
            id: true,
            input: true,
            expectedOutput: true,
            isHidden: true,
          },
        },
      },
    });

    if (!problem) {
      return res.status(404).json({ error: 'Problem not found' });
    }

    return res.json({ problem });
  } catch (err) {
    next(err);
  }
});

// POST /api/problems/:id/run (Run sample tests)
router.post('/:id/run', executionLimiter, async (req, res, next) => {
  try {
    const parse = runCodeSchema.safeParse(req.body);
    if (!parse.success) {
      return res.status(400).json({ error: 'Validation Error', details: parse.error.format() });
    }

    const { id } = req.params;
    const result = await GradingService.runSampleTests({
      problemId: id,
      code: parse.data.code,
      language: parse.data.language,
    });

    return res.json(result);
  } catch (err: any) {
    if (err.message === 'Problem not found') {
      return res.status(404).json({ error: err.message });
    }
    next(err);
  }
});

// POST /api/problems/:id/submit (Submit code for automated grading & AI feedback)
router.post('/:id/submit', authenticate, executionLimiter, async (req, res, next) => {
  try {
    const parse = submitCodeSchema.safeParse(req.body);
    if (!parse.success) {
      return res.status(400).json({ error: 'Validation Error', details: parse.error.format() });
    }

    const { id } = req.params;
    const result = await GradingService.submitCode({
      userId: req.user!.id,
      problemId: id,
      code: parse.data.code,
      language: parse.data.language,
    });

    return res.json(result);
  } catch (err: any) {
    if (err.message === 'Problem not found') {
      return res.status(404).json({ error: err.message });
    }
    next(err);
  }
});

export default router;
