'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { CheckCircle2, Loader2, Send } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/Button'
import { Input, Textarea } from '@/components/ui/Input'
import { MOTION_DURATIONS, MOTION_EASING } from '@/lib/motion'
import { contactSchema, type ContactFormValues } from '@/validations/contact.schema'

export function ContactForm() {
  const [startedAt, setStartedAt] = useState<number | undefined>(undefined)
  const [serverStatus, setServerStatus] = useState<{
    type: 'idle' | 'success' | 'error'
    message?: string
  }>({ type: 'idle' })

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
      website: '',
    },
  })

  const handleFormInteract = () => {
    if (startedAt === undefined) {
      setStartedAt(Date.now())
    }
  }

  const onSubmit = async (values: ContactFormValues) => {
    setServerStatus({ type: 'idle' })

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          startedAt,
        }),
      })

      const data = (await response.json()) as { ok: boolean; message?: string; error?: string }

      if (!response.ok || !data.ok) {
        setServerStatus({
          type: 'error',
          message: data.error || 'Could not send message. Please try again or email directly.',
        })
        return
      }

      setServerStatus({
        type: 'success',
        message: data.message || 'Thank you! Your message has been sent.',
      })
      reset()
      setStartedAt(undefined)
    } catch {
      setServerStatus({
        type: 'error',
        message: 'Network error while sending your message. Please try again.',
      })
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      onFocusCapture={handleFormInteract}
      noValidate
      className="space-y-4 min-w-0"
    >
      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="min-w-0">
          <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]">
            Full Name
          </label>
          <Input
            id="contact-name"
            placeholder="Muhammad Ali"
            autoComplete="name"
            aria-invalid={!!errors.name}
            {...register('name')}
          />
          {errors.name ? (
            <p role="alert" className="mt-1 text-xs text-red-500">
              {errors.name.message}
            </p>
          ) : null}
        </div>

        <div className="min-w-0">
          <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]">
            Email Address
          </label>
          <Input
            id="contact-email"
            type="email"
            placeholder="you@company.com"
            autoComplete="email"
            aria-invalid={!!errors.email}
            {...register('email')}
          />
          {errors.email ? (
            <p role="alert" className="mt-1 text-xs text-red-500">
              {errors.email.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="min-w-0">
        <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]">
          Subject
        </label>
        <Input
          id="contact-subject"
          placeholder="Flutter App / Full-Stack Engineering Opportunity"
          aria-invalid={!!errors.subject}
          {...register('subject')}
        />
        {errors.subject ? (
          <p role="alert" className="mt-1 text-xs text-red-500">
            {errors.subject.message}
          </p>
        ) : null}
      </div>

      <div className="min-w-0">
        <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]">
          Project or Role Details
        </label>
        <Textarea
          id="contact-message"
          placeholder="Share your project scope, timeline, or engineering role..."
          aria-invalid={!!errors.message}
          {...register('message')}
        />
        {errors.message ? (
          <p role="alert" className="mt-1 text-xs text-red-500">
            {errors.message.message}
          </p>
        ) : null}
      </div>

      <AnimatePresence mode="wait">
        {serverStatus.type === 'success' ? (
          <motion.div
            key="contact-success"
            role="status"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: MOTION_DURATIONS.fast, ease: MOTION_EASING.outExpo }}
            className="flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-sm text-emerald-700 dark:text-emerald-300"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{serverStatus.message}</span>
          </motion.div>
        ) : null}

        {serverStatus.type === 'error' ? (
          <motion.div
            key="contact-error"
            role="alert"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: MOTION_DURATIONS.fast, ease: MOTION_EASING.outExpo }}
            className="rounded-xl border border-red-500/30 bg-red-500/10 p-3.5 text-sm text-red-600 dark:text-red-400"
          >
            {serverStatus.message}
          </motion.div>
        ) : null}
      </AnimatePresence>

      <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Sending Message...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            <span>Send Message</span>
          </>
        )}
      </Button>
    </form>
  )
}
