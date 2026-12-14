import type { FaqItem, Testimonial } from '@shared/content'
import type { ContactFieldErrors, ContactFormInput } from '@shared/contact'

export class ApiError extends Error {
  readonly status: number
  readonly code: string
  readonly fields?: ContactFieldErrors

  constructor(status: number, code: string, fields?: ContactFieldErrors) {
    super(code)
    this.name = 'ApiError'
    this.status = status
    this.code = code
    this.fields = fields
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response
  try {
    response = await fetch(path, {
      ...init,
      headers: { 'Content-Type': 'application/json', ...init?.headers },
    })
  } catch {
    throw new ApiError(0, 'network')
  }

  const text = await response.text()
  const data = text ? (JSON.parse(text) as Record<string, unknown>) : {}

  if (!response.ok) {
    const code = typeof data.error === 'string' ? data.error : 'request_failed'
    const fields =
      data.fields && typeof data.fields === 'object' ? (data.fields as ContactFieldErrors) : undefined
    throw new ApiError(response.status, code, fields)
  }

  return data as T
}

export async function fetchTestimonials(): Promise<Testimonial[]> {
  const data = await request<{ items: Testimonial[] }>('/api/testimonials')
  return data.items
}

export async function fetchFaq(): Promise<FaqItem[]> {
  const data = await request<{ items: FaqItem[] }>('/api/faq')
  return data.items
}

export type ContactResult = { ok: boolean; stored: boolean; emailed: boolean }

export async function sendContactMessage(input: ContactFormInput): Promise<ContactResult> {
  return request<ContactResult>('/api/contact', {
    method: 'POST',
    body: JSON.stringify(input),
  })
}
