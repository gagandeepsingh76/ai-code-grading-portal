import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import request from 'supertest';
import { describe, expect, it, vi } from 'vitest';
import app from '../src/app';
import { env } from '../src/config/env';
import { prisma } from '../src/config/prisma';
import { GradingService } from '../src/services/GradingService';
import { SandboxFactory } from '../src/sandbox/SandboxFactory';

describe('Authentication API Suite', () => {
  it('should reject login with missing or invalid email format', async () => {
    const res = await request(app).post('/api/auth/login').send({
      email: 'not-an-email',
      password: 'short',
    });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error', 'Validation Error');
  });

  it('should authenticate valid user and return JWT token', async () => {
    const hashedPassword = await bcrypt.hash('student123', 10);
    const mockUser = {
      id: 'mock-user-123',
      email: 'student@example.com',
      name: 'Test Student',
      passwordHash: hashedPassword,
      role: 'STUDENT',
    };

    const findUniqueSpy = vi.spyOn(prisma.user, 'findUnique').mockResolvedValueOnce(mockUser as any);

    const res = await request(app).post('/api/auth/login').send({
      email: 'student@example.com',
      password: 'student123',
    });

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('token');
    expect(res.body.user).toHaveProperty('email', 'student@example.com');
    expect(res.body.user).toHaveProperty('role', 'STUDENT');

    // Verify token validity
    const decoded: any = jwt.verify(res.body.token, env.JWT_SECRET);
    expect(decoded.id).toBe('mock-user-123');

    findUniqueSpy.mockRestore();
  });

  it('should reject login with wrong password', async () => {
    const hashedPassword = await bcrypt.hash('student123', 10);
    const mockUser = {
      id: 'mock-user-123',
      email: 'student@example.com',
      name: 'Test Student',
      passwordHash: hashedPassword,
      role: 'STUDENT',
    };

    const findUniqueSpy = vi.spyOn(prisma.user, 'findUnique').mockResolvedValueOnce(mockUser as any);

    const res = await request(app).post('/api/auth/login').send({
      email: 'student@example.com',
      password: 'wrongpassword',
    });

    expect(res.status).toBe(401);
    expect(res.body).toHaveProperty('error', 'Invalid credentials');

    findUniqueSpy.mockRestore();
  });
});

describe('Core Grading Workflow', () => {
  it('should evaluate code against sample test cases and return accurate score', async () => {
    const mockProblem = {
      id: 'prob-1',
      title: 'Sum Problem',
      language: 'javascript',
      testCases: [
        { id: 'tc-1', input: '1 2', expectedOutput: '3', isHidden: false },
        { id: 'tc-2', input: '5 5', expectedOutput: '10', isHidden: false },
      ],
    };

    const findUniqueSpy = vi.spyOn(prisma.problem, 'findUnique').mockResolvedValueOnce(mockProblem as any);

    // Mock sandbox execution
    const mockSandbox = {
      execute: vi.fn().mockImplementation(async ({ stdin }: { stdin: string }) => {
        if (stdin === '1 2') {
          return { status: 'SUCCESS', stdout: '3\n', executionTimeMs: 12 };
        }
        return { status: 'SUCCESS', stdout: '10\n', executionTimeMs: 15 };
      }),
    };

    const getProviderSpy = vi.spyOn(SandboxFactory, 'getProvider').mockReturnValue(mockSandbox as any);

    const result = await GradingService.runSampleTests({
      problemId: 'prob-1',
      code: 'function sum(a, b) { return a + b; }',
      language: 'javascript',
    });

    expect(result.totalTests).toBe(2);
    expect(result.passedTests).toBe(2);
    expect(result.results[0].passed).toBe(true);
    expect(result.results[1].passed).toBe(true);

    findUniqueSpy.mockRestore();
    getProviderSpy.mockRestore();
  });
});
