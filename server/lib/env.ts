import 'dotenv/config'
import { z } from 'zod'

/**
 * Every variable is optional: the site must build and run without a DB or a
 * mail provider, and tell the visitor honestly when something is missing.
 */
const schema = z.object({
  MONGODB_URI: z.string().trim().optional(),
  CORS_ORIGINS: z
    .string()
    .trim()
    .default('http://localhost:5173,http://127.0.0.1:5173'),
  RESEND_API_KEY: z.string().trim().optional(),
  SMTP_HOST: z.string().trim().optional(),
  SMTP_PORT: z.string().trim().optional(),
  SMTP_USER: z.string().trim().optional(),
  SMTP_PASS: z.string().trim().optional(),
  MAIL_FROM: z.string().trim().default('Dar Zitoun <no-reply@example.com>'),
  MAIL_TO: z.string().trim().optional(),
  PORT: z.string().trim().default('3001'),
  NODE_ENV: z.string().trim().default('development'),
})

const parsed = schema.parse(process.env)

export const env = {
  ...parsed,
  MONGODB_URI: parsed.MONGODB_URI || undefined,
  RESEND_API_KEY: parsed.RESEND_API_KEY || undefined,
  SMTP_HOST: parsed.SMTP_HOST || undefined,
  SMTP_USER: parsed.SMTP_USER || undefined,
  SMTP_PASS: parsed.SMTP_PASS || undefined,
  MAIL_TO: parsed.MAIL_TO || undefined,
}

export const allowedOrigins = env.CORS_ORIGINS.split(',')
  .map((value) => value.trim())
  .filter(Boolean)

export const mailChannel: 'resend' | 'smtp' | 'none' = env.RESEND_API_KEY
  ? 'resend'
  : env.SMTP_HOST && env.SMTP_USER && env.SMTP_PASS
    ? 'smtp'
    : 'none'
