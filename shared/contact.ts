import { z } from 'zod'

export const LOCALES = ['fr', 'ar'] as const
export type Locale = (typeof LOCALES)[number]

/**
 * Shared between the React form and the Express route, so both sides
 * enforce the same rules. `website` is a honeypot: humans never fill it.
 */
export const contactSchema = z.object({
  name: z
    .string({ required_error: 'required' })
    .trim()
    .min(2, { message: 'short' })
    .max(80, { message: 'long' }),
  email: z
    .string({ required_error: 'required' })
    .trim()
    .min(1, { message: 'required' })
    .email({ message: 'email' })
    .max(160, { message: 'long' }),
  phone: z.string().trim().max(25, { message: 'long' }).optional(),
  subject: z
    .string({ required_error: 'required' })
    .trim()
    .min(3, { message: 'short' })
    .max(120, { message: 'long' }),
  message: z
    .string({ required_error: 'required' })
    .trim()
    .min(10, { message: 'short' })
    .max(2000, { message: 'long' }),
  locale: z.enum(LOCALES).default('fr'),
  website: z.string().max(120).optional(),
})

export type ContactFormInput = z.input<typeof contactSchema>
export type ContactPayload = z.output<typeof contactSchema>

export type ContactFieldErrors = Partial<Record<keyof ContactFormInput, string>>
