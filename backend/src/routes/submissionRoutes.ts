import { Router } from 'express';
import { prisma } from '../config/prisma';
import { authenticate } from '../middleware/authMiddleware';

const router = Router();

// GET /api/submissions (Get current student's submission history)
router.get('/', authenticate, async (req, res, next) => {
  try {
    const userId = req.user!.id;
    const submissions = await prisma.submission.findMany({
      where: { userId },
      include: {
        problem: {
          select: { id: true, title: true, slug: true, difficulty: true },
        },
        aiFeedback: {
          select: { summary: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return res.json({ submissions });
  } catch (err) {
    next(err);
  }
});

// GET /api/submissions/:id (Get submission detail with AI qualitative review)
router.get('/:id', authenticate, async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user!.id;

    const submission = await prisma.submission.findUnique({
      where: { id },
      include: {
        problem: {
          select: { id: true, title: true, slug: true, description: true, starterCode: true },
        },
        testResults: {
          include: {
            testCase: {
              select: { isHidden: true, input: true, expectedOutput: true },
            },
          },
        },
        aiFeedback: true,
      },
    });

    if (!submission) {
      return res.status(404).json({ error: 'Submission not found' });
    }

    // Access Control: Students can only view their own submissions; teachers can view any
    if (req.user!.role === 'STUDENT' && submission.userId !== userId) {
      return res.status(403).json({ error: 'Forbidden: You cannot access other users submissions' });
    }

    // Filter test results to mask hidden test inputs/expected outputs for student
    const sanitizedTestResults = submission.testResults.map((tr) => {
      if (tr.testCase.isHidden && req.user!.role === 'STUDENT') {
        return {
          id: tr.id,
          passed: tr.passed,
          executionTime: tr.executionTime,
          isHidden: true,
          actualOutput: tr.passed ? 'Output matched hidden test' : 'Output mismatched',
        };
      }
      return {
        id: tr.id,
        passed: tr.passed,
        actualOutput: tr.actualOutput,
        error: tr.error,
        executionTime: tr.executionTime,
        input: tr.testCase.input,
        expectedOutput: tr.testCase.expectedOutput,
        isHidden: tr.testCase.isHidden,
      };
    });

    return res.json({
      submission: {
        id: submission.id,
        code: submission.code,
        language: submission.language,
        status: submission.status,
        score: submission.score,
        passedTests: submission.passedTests,
        totalTests: submission.totalTests,
        executionTime: submission.executionTime,
        createdAt: submission.createdAt,
        problem: submission.problem,
        testResults: sanitizedTestResults,
        aiFeedback: submission.aiFeedback,
      },
    });
  } catch (err) {
    next(err);
  }
});

export default router;
