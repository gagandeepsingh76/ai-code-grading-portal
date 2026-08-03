import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.string().transform((val) => parseInt(val, 10)).default('5000'),
  FRONTEND_URL: z.string().default('http://localhost:3000'),
  DATABASE_URL: z.string().default('postgresql://postgres:postgres@localhost:5432/code_grading_db?schema=public'),
  DIRECT_URL: z.string().optional(),
  GEMINI_API_KEY: z.string().optional(),
  AI_PROVIDER: z.string().default('gemini'),
  CODE_EXECUTION_PROVIDER: z.enum(['docker', 'piston', 'disabled']).default('piston'),
  SANDBOX_API_URL: z.string().default('https://emkc.org/api/v2/piston'),
  SANDBOX_API_KEY: z.string().optional(),
  JWT_SECRET: z.string().default('super-secret-jwt-key-for-dev-environment-12345'),
});

const _env = envSchema.safeParse(process.env);

if (!_env.success) {
  console.error('Invalid environment variables:', _env.error.format());
  process.exit(1);
}

export const env = _env.data;
