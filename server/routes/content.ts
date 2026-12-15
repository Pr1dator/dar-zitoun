import { Router } from 'express'
import { faqSeed, testimonialsSeed } from '../../shared/content.js'
import { connectDB, isDbConfigured } from '../lib/db.js'
import { Faq, Testimonial } from '../models/Content.js'

export const contentRouter = Router()

const CACHE_HEADER = 'public, s-maxage=300, stale-while-revalidate=600'

/**
 * Reads from MongoDB when it is configured. When it is not, the same curated
 * content the seed script writes is returned, so the demo stays complete.
 */
contentRouter.get('/testimonials', async (_req, res) => {
  if (!isDbConfigured()) {
    res.set('Cache-Control', CACHE_HEADER)
    res.json({ items: testimonialsSeed, source: 'fallback' })
    return
  }

  try {
    await connectDB()
    const items = await Testimonial.find({ published: true })
      .sort({ order: 1 })
      .select('-_id slug author role quote rating order')
      .lean()

    res.set('Cache-Control', CACHE_HEADER)
    res.json({ items: items.length > 0 ? items : testimonialsSeed, source: 'db' })
  } catch (error) {
    console.error('[content] testimonials failed', error)
    res.status(503).json({ error: 'db_unavailable' })
  }
})

contentRouter.get('/faq', async (_req, res) => {
  if (!isDbConfigured()) {
    res.set('Cache-Control', CACHE_HEADER)
    res.json({ items: faqSeed, source: 'fallback' })
    return
  }

  try {
    await connectDB()
    const items = await Faq.find({ published: true })
      .sort({ order: 1 })
      .select('-_id slug question answer order')
      .lean()

    res.set('Cache-Control', CACHE_HEADER)
    res.json({ items: items.length > 0 ? items : faqSeed, source: 'db' })
  } catch (error) {
    console.error('[content] faq failed', error)
    res.status(503).json({ error: 'db_unavailable' })
  }
})
