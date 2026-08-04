import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1, 'Password is required'),
});

export const forgotPasswordSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
});

export const runCodeSchema = z.object({
  code: z.string().min(1, 'Code is required').max(64000, 'Code exceeds maximum size limit'),
  language: z.string().optional().default('javascript'),
});

export const submitCodeSchema = z.object({
  code: z.string().min(1, 'Code is required').max(64000, 'Code exceeds maximum size limit'),
  language: z.string().optional().default('javascript'),
});

export const createDoubtSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters').max(200),
  content: z.string().min(10, 'Content must be at least 10 characters').max(10000),
  problemId: z.string().uuid().optional().or(z.literal('')),
});

export const editDraftSchema = z.object({
  editedContent: z.string().min(1, 'Edited content cannot be empty'),
});
