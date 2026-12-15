import { createHash } from 'node:crypto'
import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import { contactSchema } from '../../shared/contact.js'
import { connectDB, isDbConfigured } from '../lib/db.js'
import { sendContactNotification } from '../lib/mailer.js'
import { ContactMessage } from '../models/ContactMessage.js'

export const contactRouter = Router()

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'rate_limited' },
})

function hashIp(ip: string | undefined): string | undefined {
  if (!ip) return undefined
  return createHash('sha256').update(ip).digest('hex').slice(0, 24)
}

contactRouter.post('/', contactLimiter, async (req, res) => {
  const body = req.body as Record<string, unknown> | undefined

  // Honeypot: a filled field means a bot. Answer 200 and store nothing.
  if (typeof body?.website === 'string' && body.website.trim() !== '') {
    res.status(200).json({ ok: true, stored: false, emailed: false })
    return
  }

  const parsed = contactSchema.safeParse(body)
  if (!parsed.success) {
    const fields: Record<string, string> = {}
    for (const issue of parsed.error.issues) {
      const key = issue.path[0]
      if (typeof key === 'string' && !fields[key]) {
        fields[key] = issue.message
      }
    }
    res.status(422).json({ error: 'validation_failed', fields })
    return
  }

  if (!isDbConfigured()) {
    res.status(503).json({ error: 'db_not_configured' })
    return
  }

  try {
    await connectDB()
  } catch (error) {
    console.error('[contact] database connection failed', error)
    res.status(503).json({ error: 'db_unavailable' })
    return
  }

  const payload = parsed.data

  try {
    const doc = new ContactMessage({
      name: payload.name,
      email: payload.email,
      phone: payload.phone || undefined,
      subject: payload.subject,
      message: payload.message,
      locale: payload.locale,
      ipHash: hashIp(req.ip),
    })
    await doc.save()

    let emailed = false
    try {
      emailed = (await sendContactNotification(payload)) !== 'skipped'
    } catch (error) {
      // The message is safely stored: a mail failure must not lose it.
      console.error('[contact] notification failed', error)
    }

    if (emailed) {
      await ContactMessage.updateOne({ _id: doc._id }, { $set: { emailDelivered: true } })
    }

    res.status(201).json({ ok: true, stored: true, emailed })
  } catch (error) {
    console.error('[contact] could not save message', error)
    res.status(500).json({ error: 'server_error' })
  }
})
