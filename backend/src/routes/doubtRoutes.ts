import { Router } from 'express';
import { authenticate } from '../middleware/authMiddleware';
import { executionLimiter } from '../middleware/rateLimiter';
import { AnswerWorkflowService } from '../workflows/AnswerWorkflowService';
import { createDoubtSchema } from '../validators';

const router = Router();

// POST /api/doubts (Student posts a programming doubt)
router.post('/', authenticate, executionLimiter, async (req, res, next) => {
  try {
    const parse = createDoubtSchema.safeParse(req.body);
    if (!parse.success) {
      return res.status(400).json({ error: 'Validation Error', details: parse.error.format() });
    }

    const result = await AnswerWorkflowService.createDoubt({
      studentId: req.user!.id,
      problemId: parse.data.problemId || undefined,
      title: parse.data.title,
      content: parse.data.content,
    });

    return res.status(201).json({
      message: 'Doubt created successfully. AI suggested answer has been submitted for teacher review.',
      doubt: result.doubt,
      status: 'Awaiting Teacher Review',
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/doubts (List doubts - Student receives ONLY APPROVED doubts; Teacher sees all)
router.get('/', authenticate, async (req, res, next) => {
  try {
    const doubts = await AnswerWorkflowService.getApprovedDoubtsForStudents();
    return res.json({ doubts });
  } catch (err) {
    next(err);
  }
});

// GET /api/doubts/:id (Get single doubt - Approved answer visible to student)
router.get('/:id', authenticate, async (req, res, next) => {
  try {
    const { id } = req.params;
    const doubt = await AnswerWorkflowService.getApprovedDoubtByIdForStudent(id);

    if (!doubt) {
      return res.status(404).json({ error: 'Doubt not found' });
    }

    return res.json({ doubt });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/doubts/:id/dismiss-notification (Dismiss resolved doubt notification)
router.patch('/:id/dismiss-notification', authenticate, async (req, res, next) => {
  try {
    const { id } = req.params;
    await AnswerWorkflowService.dismissNotification(id, req.user!.id);
    return res.json({ message: 'Notification dismissed successfully' });
  } catch (err: any) {
    if (err.message.includes('not found')) {
      return res.status(404).json({ error: err.message });
    }
    if (err.message.includes('Forbidden')) {
      return res.status(403).json({ error: err.message });
    }
    next(err);
  }
});

export default router;
