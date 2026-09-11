import request from 'supertest';
import { describe, expect, it, vi } from 'vitest';
import app from '../src/app';
import { prisma } from '../src/config/prisma';

describe('Health Check Endpoint & Resilience', () => {
  it('should return HTTP 200 with status ok and database connected when DB is healthy', async () => {
    // Mock prisma.$queryRaw resolving successfully
    const queryRawSpy = vi.spyOn(prisma, '$queryRaw').mockResolvedValueOnce([1] as any);

    const res = await request(app).get('/api/health');

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('status', 'ok');
    expect(res.body).toHaveProperty('database', 'connected');
    expect(res.body).toHaveProperty('sandboxProvider');
    expect(res.body).toHaveProperty('aiProvider');
    expect(res.body).toHaveProperty('timestamp');

    queryRawSpy.mockRestore();
  });

  it('should return HTTP 503 with status degraded and database unavailable when DB fails', async () => {
    // Mock prisma.$queryRaw throwing an internal connection error
    const queryRawSpy = vi.spyOn(prisma, '$queryRaw').mockRejectedValueOnce(
      new Error('FATAL: (ENOTFOUND) tenant/user postgres.internal-secret-tenant not found')
    );

    const res = await request(app).get('/api/health');

    expect(res.status).toBe(503);
    expect(res.body).toHaveProperty('status', 'degraded');
    expect(res.body).toHaveProperty('database', 'unavailable');
    // Ensure raw error message and secret tenant ID are NEVER leaked in the response
    expect(JSON.stringify(res.body)).not.toContain('FATAL:');
    expect(JSON.stringify(res.body)).not.toContain('internal-secret-tenant');
    expect(JSON.stringify(res.body)).not.toContain('ENOTFOUND');

    queryRawSpy.mockRestore();
  });
});

describe('Production Error Handling & Sanitization', () => {
  it('should not leak database error details, hostnames, or credentials', async () => {
    // Create a mock error simulating PrismaClientInitializationError
    const dbError = new Error('FATAL: password authentication failed for user postgres.sensitive_tenant');
    (dbError as any).name = 'PrismaClientInitializationError';

    // We test that the errorHandler sanitizes when NODE_ENV is production
    const { errorHandler } = await import('../src/middleware/errorHandler');

    let responseJson: any = null;
    let responseStatus: number = 0;

    const mockReq: any = {};
    const mockRes: any = {
      status: (code: number) => {
        responseStatus = code;
        return {
          json: (data: any) => {
            responseJson = data;
          },
        };
      },
    };
    const mockNext: any = vi.fn();

    // Temporarily set NODE_ENV to production
    const originalEnv = process.env.NODE_ENV;
    process.env.NODE_ENV = 'production';

    errorHandler(dbError, mockReq, mockRes, mockNext);

    expect(responseStatus).toBe(500);
    expect(responseJson).toHaveProperty('error');
    expect(responseJson.error).toBe('Database service is temporarily unavailable. Please try again shortly.');
    expect(JSON.stringify(responseJson)).not.toContain('password');
    expect(JSON.stringify(responseJson)).not.toContain('sensitive_tenant');
    expect(JSON.stringify(responseJson)).not.toContain('FATAL');

    process.env.NODE_ENV = originalEnv;
  });
});
