import { Resend } from 'resend'
import nodemailer from 'nodemailer'
import { siteConfig } from '@/config/site.config'
import { escapeHtml } from '@/lib/sanitize'
import type { ContactFormValues } from '@/validations/contact.schema'

export interface EmailDispatchResult {
  delivered: boolean
  provider: 'resend' | 'smtp' | 'console'
  id?: string
}

function buildEmailHtml(payload: ContactFormValues): string {
  const safeName = escapeHtml(payload.name)
  const safeEmail = escapeHtml(payload.email)
  const safeSubject = escapeHtml(payload.subject)
  const safeMessage = escapeHtml(payload.message).replace(/\n/g, '<br />')

  return `
    <div style="font-family: system-ui, -apple-system, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #111827; background: #ffffff; border: 1px solid #e5e7eb; border-radius: 12px;">
      <h2 style="margin: 0 0 16px; color: #6d28d9;">New Portfolio Inquiry</h2>
      <p style="margin: 0 0 8px;"><strong>From:</strong> ${safeName} (${safeEmail})</p>
      <p style="margin: 0 0 16px;"><strong>Subject:</strong> ${safeSubject}</p>
      <div style="padding: 16px; background: #f9fafb; border-radius: 8px; line-height: 1.6;">
        ${safeMessage}
      </div>
      <p style="margin: 20px 0 0; font-size: 12px; color: #6b7280;">
        Sent via ${escapeHtml(siteConfig.name)} Portfolio Contact API
      </p>
    </div>
  `
}

export async function sendContactEmail(payload: ContactFormValues): Promise<EmailDispatchResult> {
  const toEmail = process.env.CONTACT_TO_EMAIL || siteConfig.email
  const fromEmail = process.env.CONTACT_FROM_EMAIL || 'Portfolio <onboarding@resend.dev>'
  const html = buildEmailHtml(payload)
  const text = `New Portfolio Inquiry\nFrom: ${payload.name} (${payload.email})\nSubject: ${payload.subject}\n\n${payload.message}`

  if (process.env.RESEND_API_KEY) {
    const resend = new Resend(process.env.RESEND_API_KEY)
    const result = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: payload.email,
      subject: `[Portfolio] ${payload.subject}`,
      html,
      text,
    })

    if (result.error) {
      throw new Error(result.error.message || 'Resend delivery failed')
    }

    return {
      delivered: true,
      provider: 'resend',
      id: result.data?.id,
    }
  }

  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 465),
      secure: process.env.SMTP_SECURE !== 'false',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })

    const info = await transporter.sendMail({
      from: fromEmail,
      to: toEmail,
      replyTo: payload.email,
      subject: `[Portfolio] ${payload.subject}`,
      html,
      text,
    })

    return {
      delivered: true,
      provider: 'smtp',
      id: info.messageId,
    }
  }

  if (process.env.NODE_ENV === 'production') {
    throw new Error('Email provider is not configured on the server.')
  }

  console.info('[Contact API Dev Preview]', {
    to: toEmail,
    from: payload.email,
    subject: payload.subject,
  })

  return {
    delivered: true,
    provider: 'console',
  }
}
