import request from 'supertest';
import { beforeAll, describe, expect, it } from 'vitest';
import app from '../src/app';

describe('End-to-End Live Database & API Suite', () => {
  let studentToken: string;
  let teacherToken: string;
  let problemId: string;

  it('1. GET /api/health should report status ok and database connected', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(res.body.database).toBe('connected');
    expect(res.body.environment).toBeDefined();
  });

  it('2. GET /api/auth/demo-users should return seeded student and teacher accounts', async () => {
    const res = await request(app).get('/api/auth/demo-users');
    expect(res.status).toBe(200);
    expect(res.body.users).toBeInstanceOf(Array);
    expect(res.body.users.length).toBeGreaterThanOrEqual(2);

    const student = res.body.users.find((u: any) => u.email === 'student@example.com');
    const teacher = res.body.users.find((u: any) => u.email === 'teacher@example.com');
    expect(student).toBeDefined();
    expect(teacher).toBeDefined();
  });

  it('3. POST /api/auth/login should authenticate student credentials and return token', async () => {
    const res = await request(app).post('/api/auth/login').send({
      email: 'student@example.com',
      password: 'student123',
    });
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('token');
    expect(res.body.user.role).toBe('STUDENT');
    studentToken = res.body.token;
  });

  it('4. POST /api/auth/login should authenticate teacher credentials and return token', async () => {
    const res = await request(app).post('/api/auth/login').send({
      email: 'teacher@example.com',
      password: 'teacher123',
    });
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('token');
    expect(res.body.user.role).toBe('TEACHER');
    teacherToken = res.body.token;
  });

  it('5. GET /api/problems should return all seeded problems', async () => {
    const res = await request(app).get('/api/problems');
    expect(res.status).toBe(200);
    expect(res.body.problems).toBeInstanceOf(Array);
    expect(res.body.problems.length).toBe(12);

    problemId = res.body.problems[0].id;
    expect(problemId).toBeDefined();
  });

  it('6. GET /api/problems/:id should return single problem details with public test cases', async () => {
    const res = await request(app).get(`/api/problems/${problemId}`);
    expect(res.status).toBe(200);
    expect(res.body.problem).toBeDefined();
    expect(res.body.problem.id).toBe(problemId);
    expect(res.body.problem.testCases).toBeInstanceOf(Array);
    // Ensure hidden test cases are not exposed
    res.body.problem.testCases.forEach((tc: any) => {
      expect(tc.isHidden).toBe(false);
    });
  });

  it('7. GET /api/auth/me should identify current authenticated student', async () => {
    const res = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${studentToken}`);
    expect(res.status).toBe(200);
    expect(res.body.user.email).toBe('student@example.com');
  });

  it('8. POST /api/doubts should allow student to create a doubt ticket', async () => {
    const res = await request(app)
      .post('/api/doubts')
      .set('Authorization', `Bearer ${studentToken}`)
      .send({
        problemId,
        title: 'How does the edge case for empty array work?',
        content: 'I am getting an index out of bounds error when the array is empty.',
      });

    expect(res.status).toBe(201);
    expect(res.body.doubt).toBeDefined();
    expect(res.body.doubt.title).toBe('How does the edge case for empty array work?');
  });

  it('9. GET /api/teacher/reviews should allow teacher to view pending doubt drafts', async () => {
    const res = await request(app)
      .get('/api/teacher/reviews')
      .set('Authorization', `Bearer ${teacherToken}`);

    expect(res.status).toBe(200);
    expect(res.body.reviews).toBeInstanceOf(Array);
  });
});
