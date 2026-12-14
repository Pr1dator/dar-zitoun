import { useId, useRef, useState, type FormEvent } from 'react'
import { CheckCircle2, Loader2, Send } from 'lucide-react'
import { contactSchema, type ContactFieldErrors, type ContactFormInput } from '@shared/contact'
import { Button } from '@/components/ui/button'
import { FieldError, Input, Label, Select, Textarea } from '@/components/ui/field'
import { ApiError, sendContactMessage } from '@/lib/api'
import { useLang } from '@/lib/i18n'

type Status = 'idle' | 'submitting' | 'success'

const emptyValues: ContactFormInput = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
  website: '',
}

export function ContactForm() {
  const { dict, lang } = useLang()
  const uid = useId()
  const formRef = useRef<HTMLFormElement>(null)
  const [values, setValues] = useState<ContactFormInput>(emptyValues)
  const [errors, setErrors] = useState<ContactFieldErrors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [emailed, setEmailed] = useState(false)

  const fieldId = (name: string) => `${uid}-${name}`
  const errorId = (name: string) => `${fieldId(name)}-error`

  function translateError(key: string): string {
    if (key === 'short' || key === 'long' || key === 'email') {
      return dict.contact.errors[key]
    }
    return dict.contact.errors.required
  }

  function update<K extends keyof ContactFormInput>(key: K, value: string) {
    setValues((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: undefined }))
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormError(null)

    const parsed = contactSchema.safeParse({ ...values, locale: lang })
    if (!parsed.success) {
      const nextErrors: ContactFieldErrors = {}
      for (const issue of parsed.error.issues) {
        const key = issue.path[0]
        if (typeof key === 'string' && !nextErrors[key as keyof ContactFieldErrors]) {
          nextErrors[key as keyof ContactFieldErrors] = issue.message
        }
      }
      setErrors(nextErrors)
      setFormError(dict.contact.form.errorValidation)
      return
    }

    setStatus('submitting')
    try {
      const result = await sendContactMessage(parsed.data)
      setEmailed(result.emailed)
      setStatus('success')
      setValues(emptyValues)
    } catch (error) {
      setStatus('idle')
      if (error instanceof ApiError) {
        if (error.code === 'validation_failed') {
          setErrors(error.fields ?? {})
          setFormError(dict.contact.form.errorValidation)
          return
        }
        if (error.code === 'rate_limited') {
          setFormError(dict.contact.form.errorRate)
          return
        }
        if (error.code === 'db_not_configured' || error.code === 'db_unavailable') {
          setFormError(dict.contact.form.errorDb)
          return
        }
      }
      setFormError(dict.contact.form.errorGeneric)
    }
  }

  if (status === 'success') {
    return (
      <div
        role="status"
        className="flex flex-col items-start gap-4 rounded-card border border-brand/30 bg-surface p-8"
      >
        <CheckCircle2 aria-hidden="true" className="size-8 text-brand" />
        <h3 className="text-2xl text-ink">{dict.contact.form.successTitle}</h3>
        <p className="text-sm leading-relaxed text-muted">
          {dict.contact.form.successBody}
          {emailed ? ` ${dict.contact.form.successMailNote}` : ''}
        </p>
        <Button variant="outline" size="sm" onClick={() => setStatus('idle')}>
          {dict.contact.form.sendAnother}
        </Button>
      </div>
    )
  }

  const busy = status === 'submitting'

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="flex flex-col gap-5" aria-busy={busy}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor={fieldId('name')}>{dict.contact.form.name}</Label>
          <Input
            id={fieldId('name')}
            name="name"
            autoComplete="name"
            required
            value={values.name}
            onChange={(event) => update('name', event.target.value)}
            placeholder={dict.contact.form.namePlaceholder}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? errorId('name') : undefined}
            className="mt-2"
          />
          <FieldError id={errorId('name')}>{errors.name ? translateError(errors.name) : undefined}</FieldError>
        </div>

        <div>
          <Label htmlFor={fieldId('email')}>{dict.contact.form.email}</Label>
          <Input
            id={fieldId('email')}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            dir="ltr"
            required
            value={values.email}
            onChange={(event) => update('email', event.target.value)}
            placeholder={dict.contact.form.emailPlaceholder}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? errorId('email') : undefined}
            className="mt-2"
          />
          <FieldError id={errorId('email')}>{errors.email ? translateError(errors.email) : undefined}</FieldError>
        </div>

        <div>
          <Label htmlFor={fieldId('phone')}>{dict.contact.form.phone}</Label>
          <Input
            id={fieldId('phone')}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            dir="ltr"
            value={values.phone ?? ''}
            onChange={(event) => update('phone', event.target.value)}
            placeholder={dict.contact.form.phonePlaceholder}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? errorId('phone') : undefined}
            className="mt-2"
          />
          <FieldError id={errorId('phone')}>{errors.phone ? translateError(errors.phone) : undefined}</FieldError>
        </div>

        <div>
          <Label htmlFor={fieldId('subject')}>{dict.contact.form.subject}</Label>
          <Select
            id={fieldId('subject')}
            name="subject"
            required
            value={values.subject}
            onChange={(event) => update('subject', event.target.value)}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? errorId('subject') : undefined}
            className="mt-2"
          >
            <option value="">{dict.contact.form.subjectPlaceholder}</option>
            {dict.contact.form.subjects.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </Select>
          <FieldError id={errorId('subject')}>
            {errors.subject ? translateError(errors.subject) : undefined}
          </FieldError>
        </div>
      </div>

      <div>
        <Label htmlFor={fieldId('message')}>{dict.contact.form.message}</Label>
        <Textarea
          id={fieldId('message')}
          name="message"
          required
          value={values.message}
          onChange={(event) => update('message', event.target.value)}
          placeholder={dict.contact.form.messagePlaceholder}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? errorId('message') : undefined}
          className="mt-2"
        />
        <FieldError id={errorId('message')}>
          {errors.message ? translateError(errors.message) : undefined}
        </FieldError>
      </div>

      {/* Honeypot: hidden from people, filled by bots. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={fieldId('website')}>Website</label>
        <input
          id={fieldId('website')}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website ?? ''}
          onChange={(event) => update('website', event.target.value)}
        />
      </div>

      {formError ? (
        <p role="alert" className="rounded-xl border border-accent/40 bg-accent-soft px-4 py-3 text-sm text-ink">
          {formError}
        </p>
      ) : null}

      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted">{dict.contact.form.hint}</p>
        <Button type="submit" size="lg" disabled={busy} className="w-full sm:w-auto">
          {busy ? (
            <Loader2 aria-hidden="true" className="size-4 animate-spin" />
          ) : (
            <Send aria-hidden="true" className="size-4 rtl:-scale-x-100" />
          )}
          {busy ? dict.actions.sending : dict.actions.send}
        </Button>
      </div>
    </form>
  )
}
