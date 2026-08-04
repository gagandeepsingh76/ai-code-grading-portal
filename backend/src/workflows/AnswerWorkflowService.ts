import { DoubtStatus, ReviewStatus } from '@prisma/client';
import { AIFactory } from '../ai/AIFactory';
import { prisma } from '../config/prisma';

export interface CreateDoubtInput {
  studentId: string;
  problemId?: string;
  title: string;
  content: string;
}

export interface ReviewActionInput {
  draftId: string;
  teacherId: string;
  editedContent?: string;
}

export class AnswerWorkflowService {
  /**
   * Student creates a doubt.
   * System creates Doubt record (status = SUBMITTED), triggers AI draft generation, and sets draft status to PENDING.
   * Draft remains INVISIBLE to students until approved by a teacher!
   */
  public static async createDoubt(input: CreateDoubtInput) {
    let problemTitle: string | undefined;
    let problemDescription: string | undefined;

    if (input.problemId) {
      const problem = await prisma.problem.findUnique({ where: { id: input.problemId } });
      if (problem) {
        problemTitle = problem.title;
        problemDescription = problem.description;
      }
    }

    const doubt = await prisma.doubt.create({
      data: {
        studentId: input.studentId,
        problemId: input.problemId || null,
        title: input.title,
        content: input.content,
        status: DoubtStatus.SUBMITTED,
      },
    });

    // Generate AI draft answer asynchronously/post-creation
    let generatedContent = 'Thank you for posting your doubt. A teacher will review and publish an official answer soon.';
    try {
      const aiProvider = AIFactory.getProvider();
      const aiResponse = await aiProvider.generateDoubtAnswer({
        doubtTitle: input.title,
        doubtContent: input.content,
        problemTitle,
        problemDescription,
      });
      generatedContent = aiResponse.answer;
    } catch (err: any) {
      console.warn(`AI Doubt draft generation failed for doubt ${doubt.id}:`, err?.message || err);
    }

    // Create AIAnswerDraft record in PENDING state
    const draft = await prisma.aIAnswerDraft.create({
      data: {
        doubtId: doubt.id,
        generatedContent,
        status: ReviewStatus.PENDING,
      },
    });

    return {
      doubt,
      draftStatus: draft.status,
    };
  }

  /**
   * Teacher marks a doubt as SEEN.
   */
  public static async markAsSeen(doubtId: string) {
    const doubt = await prisma.doubt.findUnique({ where: { id: doubtId } });
    if (doubt && doubt.status === DoubtStatus.SUBMITTED) {
      await prisma.doubt.update({
        where: { id: doubtId },
        data: {
          status: DoubtStatus.SEEN_BY_TEACHER,
          seenAt: new Date(),
        },
      });
    }
  }

  /**
   * Teacher edits a pending AI draft.
   * State transitions to UNDER_REVIEW.
   */
  public static async editDraft(input: ReviewActionInput) {
    const draft = await prisma.aIAnswerDraft.findUnique({
      where: { id: input.draftId },
      include: { doubt: true },
    });

    if (!draft) {
      throw new Error('AI answer draft not found');
    }

    // Reject edits if draft is already APPROVED or REJECTED
    if (draft.status !== ReviewStatus.PENDING && draft.status !== ReviewStatus.DRAFT) {
      throw new Error(`Cannot edit draft with status '${draft.status}'. Only PENDING drafts can be edited.`);
    }

    const updated = await prisma.aIAnswerDraft.update({
      where: { id: input.draftId },
      data: {
        editedContent: input.editedContent,
        status: ReviewStatus.PENDING, // State transition: PENDING -> PENDING
        reviewedById: input.teacherId,
        updatedAt: new Date(),
      },
    });

    // Update parent doubt status to UNDER_REVIEW
    if (draft.doubtId) {
      await prisma.doubt.update({
        where: { id: draft.doubtId },
        data: {
          status: DoubtStatus.UNDER_REVIEW,
          seenAt: draft.doubt?.seenAt || new Date(),
        },
      });
    }

    return updated;
  }

  /**
   * Teacher approves a pending draft.
   * State transition: PENDING -> APPROVED
   * Doubt status -> RESOLVED
   * Only now does the content become visible on student doubt endpoints!
   */
  public static async approveDraft(input: ReviewActionInput) {
    const draft = await prisma.aIAnswerDraft.findUnique({
      where: { id: input.draftId },
      include: { doubt: true },
    });

    if (!draft) {
      throw new Error('AI answer draft not found');
    }

    // Strict State Machine Guard: Only PENDING -> APPROVED allowed
    if (draft.status !== ReviewStatus.PENDING) {
      throw new Error(`Invalid workflow transition: Cannot approve draft in '${draft.status}' status. Must be PENDING.`);
    }

    const updated = await prisma.$transaction(async (tx) => {
      const updatedDraft = await tx.aIAnswerDraft.update({
        where: { id: input.draftId },
        data: {
          editedContent: input.editedContent !== undefined ? input.editedContent : draft.editedContent,
          status: ReviewStatus.APPROVED, // PENDING -> APPROVED
          reviewedById: input.teacherId,
          reviewedAt: new Date(),
        },
      });

      if (draft.doubtId) {
        await tx.doubt.update({
          where: { id: draft.doubtId },
          data: {
            status: DoubtStatus.RESOLVED,
            seenAt: draft.doubt?.seenAt || new Date(),
          },
        });
      }

      return updatedDraft;
    });

    return updated;
  }

  /**
   * Teacher rejects a pending draft.
   * State transition: PENDING -> REJECTED
   */
  public static async rejectDraft(input: ReviewActionInput) {
    const draft = await prisma.aIAnswerDraft.findUnique({
      where: { id: input.draftId },
    });

    if (!draft) {
      throw new Error('AI answer draft not found');
    }

    // Strict State Machine Guard: Only PENDING -> REJECTED allowed
    if (draft.status !== ReviewStatus.PENDING) {
      throw new Error(`Invalid workflow transition: Cannot reject draft in '${draft.status}' status. Must be PENDING.`);
    }

    const updated = await prisma.aIAnswerDraft.update({
      where: { id: input.draftId },
      data: {
        status: ReviewStatus.REJECTED, // PENDING -> REJECTED
        reviewedById: input.teacherId,
        reviewedAt: new Date(),
      },
    });

    return updated;
  }

  /**
   * Student Query: Get all doubts with real status timeline.
   */
  public static async getApprovedDoubtsForStudents() {
    const doubts = await prisma.doubt.findMany({
      include: {
        student: {
          select: { id: true, name: true },
        },
        problem: {
          select: { id: true, title: true, slug: true },
        },
        draft: {
          select: {
            id: true,
            status: true,
            generatedContent: true,
            editedContent: true,
            reviewedAt: true,
            reviewedBy: {
              select: { name: true },
            },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return doubts.map((d) => {
      const isApproved = d.draft?.status === ReviewStatus.APPROVED;
      return {
        id: d.id,
        title: d.title,
        content: d.content,
        student: d.student,
        problem: d.problem,
        createdAt: d.createdAt,
        seenAt: d.seenAt,
        studentDismissedAt: d.studentDismissedAt,
        doubtStatus: d.status,
        status: isApproved ? 'APPROVED' : 'PENDING_REVIEW',
        answer: isApproved ? d.draft?.editedContent || d.draft?.generatedContent : null,
        teacherName: isApproved ? d.draft?.reviewedBy?.name || 'Teacher' : null,
        reviewedAt: isApproved ? d.draft?.reviewedAt : null,
      };
    });
  }

  /**
   * Student Query: Get specific doubt by ID.
   */
  public static async getApprovedDoubtByIdForStudent(id: string) {
    const doubt = await prisma.doubt.findUnique({
      where: { id },
      include: {
        student: {
          select: { id: true, name: true },
        },
        problem: {
          select: { id: true, title: true, slug: true, description: true },
        },
        draft: {
          include: {
            reviewedBy: { select: { name: true } },
          },
        },
      },
    });

    if (!doubt) {
      return null;
    }

    const isApproved = doubt.draft?.status === ReviewStatus.APPROVED;

    return {
      id: doubt.id,
      title: doubt.title,
      content: doubt.content,
      student: doubt.student,
      problem: doubt.problem,
      createdAt: doubt.createdAt,
      seenAt: doubt.seenAt,
      studentDismissedAt: doubt.studentDismissedAt,
      doubtStatus: doubt.status,
      status: isApproved ? 'APPROVED' : 'PENDING_REVIEW',
      answer: isApproved ? doubt.draft?.editedContent || doubt.draft?.generatedContent : null,
      teacherName: isApproved ? doubt.draft?.reviewedBy?.name || 'Teacher' : null,
      reviewedAt: isApproved ? doubt.draft?.reviewedAt : null,
    };
  }

  /**
   * Student action: Dismiss resolved doubt notification.
   */
  public static async dismissNotification(doubtId: string, studentId: string) {
    const doubt = await prisma.doubt.findUnique({ where: { id: doubtId } });
    if (!doubt) {
      throw new Error('Doubt not found');
    }
    if (doubt.studentId !== studentId) {
      throw new Error('Forbidden: Cannot dismiss notification for another student');
    }

    return prisma.doubt.update({
      where: { id: doubtId },
      data: {
        studentDismissedAt: new Date(),
      },
    });
  }

  /**
   * Teacher Query: Get all pending reviews for teacher queue.
   */
  public static async getPendingReviewsForTeacher() {
    return prisma.aIAnswerDraft.findMany({
      where: {
        status: ReviewStatus.PENDING,
      },
      include: {
        doubt: {
          include: {
            student: { select: { id: true, name: true, email: true } },
            problem: { select: { id: true, title: true, description: true } },
          },
        },
      },
      orderBy: { createdAt: 'asc' },
    });
  }
}
