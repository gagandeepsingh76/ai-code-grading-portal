import bcrypt from 'bcryptjs';
import { Router } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { prisma } from '../config/prisma';
import { authenticate } from '../middleware/authMiddleware';
import { forgotPasswordSchema, loginSchema } from '../validators';

const router = Router();

// POST /api/auth/forgot-password
router.post('/forgot-password', async (req, res, next) => {
  try {
    const parse = forgotPasswordSchema.safeParse(req.body);
    if (!parse.success) {
      return res.status(400).json({ error: 'Please enter a valid email address' });
    }

    const { email } = parse.data;
    const user = await prisma.user.findUnique({ where: { email } });

    if (!user) {
      return res.status(404).json({
        exists: false,
        message: 'No registered user account found with this email address.',
      });
    }

    const demoPasswordHint = user.role === 'TEACHER' ? 'teacher123' : 'student123';

    return res.json({
      exists: true,
      message: `Account verified for ${user.name} (${user.role}). In this evaluation demo, password reset emails are disabled. Default credential password is: ${demoPasswordHint}`,
      user: {
        name: user.name,
        role: user.role,
        email: user.email,
      },
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/auth/login
router.post('/login', async (req, res, next) => {
  try {
    const parse = loginSchema.safeParse(req.body);
    if (!parse.success) {
      return res.status(400).json({ error: 'Validation Error', details: parse.error.format() });
    }

    const { email, password } = parse.data;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    return res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/auth/me
router.get('/me', authenticate, async (req, res) => {
  return res.json({ user: req.user });
});

// GET /api/auth/demo-users
router.get('/demo-users', async (_req, res, next) => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
      },
    });
    return res.json({ users });
  } catch (err) {
    next(err);
  }
});

export default router;
