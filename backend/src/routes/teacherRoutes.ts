import { Router } from 'express';
import { prisma } from '../config/prisma';
import { authenticate, requireRole } from '../middleware/authMiddleware';
import { AnswerWorkflowService } from '../workflows/AnswerWorkflowService';
import { editDraftSchema } from '../validators';

const router = Router();

// Enforce authentication & TEACHER role authorization across all endpoints in this router
router.use(authenticate);
router.use(requireRole('TEACHER'));

// GET /api/teacher/reviews (List all pending AI drafts for teacher moderation)
router.get('/reviews', async (_req, res, next) => {
  try {
    const reviews = await AnswerWorkflowService.getPendingReviewsForTeacher();
    return res.json({ reviews });
  } catch (err) {
    next(err);
  }
});

// GET /api/teacher/reviews/:id (Get single review detail)
router.get('/reviews/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const review = await prisma.aIAnswerDraft.findUnique({
      where: { id },
      include: {
        doubt: {
          include: {
            student: { select: { id: true, name: true, email: true } },
            problem: { select: { id: true, title: true, description: true } },
          },
        },
      },
    });

    if (!review) {
      return res.status(404).json({ error: 'Review item not found' });
    }

    if (review.doubtId) {
      await AnswerWorkflowService.markAsSeen(review.doubtId);
    }

    return res.json({ review });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/teacher/reviews/:id/edit (Edit pending AI draft)
router.patch('/reviews/:id/edit', async (req, res, next) => {
  try {
    const parse = editDraftSchema.safeParse(req.body);
    if (!parse.success) {
      return res.status(400).json({ error: 'Validation Error', details: parse.error.format() });
    }

    const { id } = req.params;
    const updated = await AnswerWorkflowService.editDraft({
      draftId: id,
      teacherId: req.user!.id,
      editedContent: parse.data.editedContent,
    });

    return res.json({
      message: 'Draft edited successfully',
      draft: updated,
    });
  } catch (err: any) {
    if (err.message.includes('not found')) {
      return res.status(404).json({ error: err.message });
    }
    if (err.message.includes('Cannot edit')) {
      return res.status(422).json({ error: err.message });
    }
    next(err);
  }
});

// POST /api/teacher/reviews/:id/approve (Approve AI draft -> status = APPROVED)
router.post('/reviews/:id/approve', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { editedContent } = req.body || {};

    const updated = await AnswerWorkflowService.approveDraft({
      draftId: id,
      teacherId: req.user!.id,
      editedContent,
    });

    return res.json({
      message: 'Draft approved successfully. Answer is now published to students.',
      draft: updated,
    });
  } catch (err: any) {
    if (err.message.includes('not found')) {
      return res.status(404).json({ error: err.message });
    }
    if (err.message.includes('Invalid workflow transition')) {
      return res.status(422).json({ error: err.message });
    }
    next(err);
  }
});

// POST /api/teacher/reviews/:id/reject (Reject AI draft -> status = REJECTED)
router.post('/reviews/:id/reject', async (req, res, next) => {
  try {
    const { id } = req.params;

    const updated = await AnswerWorkflowService.rejectDraft({
      draftId: id,
      teacherId: req.user!.id,
    });

    return res.json({
      message: 'Draft rejected successfully.',
      draft: updated,
    });
  } catch (err: any) {
    if (err.message.includes('not found')) {
      return res.status(404).json({ error: err.message });
    }
    if (err.message.includes('Invalid workflow transition')) {
      return res.status(422).json({ error: err.message });
    }
    next(err);
  }
});

export default router;
