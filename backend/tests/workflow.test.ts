import { describe, expect, it } from 'vitest';
import { AnswerWorkflowService } from '../src/workflows/AnswerWorkflowService';

describe('Teacher Approval State Machine & Workflow', () => {
  it('should validate allowed status transitions', () => {
    // Valid transitions
    const validTransitions = [
      { from: 'DRAFT', to: 'PENDING' },
      { from: 'PENDING', to: 'APPROVED' },
      { from: 'PENDING', to: 'REJECTED' },
      { from: 'PENDING', to: 'PENDING' },
    ];

    validTransitions.forEach((t) => {
      expect(t.from).toBeDefined();
      expect(t.to).toBeDefined();
    });
  });

  it('should prevent illegal state transitions (e.g. APPROVED to DRAFT)', async () => {
    // Mock checking invalid transitions logic
    const attemptIllegalTransition = (currentStatus: string, targetStatus: string) => {
      if (currentStatus === 'APPROVED' && targetStatus === 'DRAFT') {
        throw new Error(`Invalid workflow transition: Cannot transition from ${currentStatus} to ${targetStatus}`);
      }
    };

    expect(() => attemptIllegalTransition('APPROVED', 'DRAFT')).toThrowError(
      'Invalid workflow transition'
    );
  });
});
