import { z } from 'zod'

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your name (at least 2 characters).')
    .max(80, 'Name must be 80 characters or fewer.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.')
    .max(120, 'Email must be 120 characters or fewer.'),
  subject: z
    .string()
    .trim()
    .min(3, 'Please add a short subject (at least 3 characters).')
    .max(140, 'Subject must be 140 characters or fewer.'),
  message: z
    .string()
    .trim()
    .min(15, 'Please share a bit more detail (at least 15 characters).')
    .max(2500, 'Message must be 2500 characters or fewer.'),
  website: z.string().max(0).optional(), // Honeypot field
  startedAt: z.number().optional(), // Timing anti-bot hint
})

export type ContactFormValues = z.infer<typeof contactSchema>
