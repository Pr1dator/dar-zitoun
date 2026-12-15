import 'dotenv/config'
import mongoose from 'mongoose'
import { faqSeed, testimonialsSeed } from '../shared/content.js'
import { connectDB } from '../server/lib/db.js'
import { Faq, Testimonial } from '../server/models/Content.js'
import { env } from '../server/lib/env.js'

/**
 * Writes the fictional content to MongoDB. Safe to run twice: it replaces
 * only testimonials and FAQs, never contact messages.
 */
async function main() {
  if (!env.MONGODB_URI) {
    console.error('MONGODB_URI is missing. Copy .env.example to .env and add your Atlas string.')
    process.exit(1)
  }

  await connectDB()
  console.log('[seed] connected')

  await Testimonial.deleteMany({})
  await Testimonial.insertMany(testimonialsSeed)
  console.log(`[seed] ${testimonialsSeed.length} testimonials`)

  await Faq.deleteMany({})
  await Faq.insertMany(faqSeed)
  console.log(`[seed] ${faqSeed.length} faq entries`)

  await mongoose.disconnect()
  console.log('[seed] done')
}

main().catch(async (error) => {
  console.error('[seed] failed', error)
  await mongoose.disconnect().catch(() => undefined)
  process.exit(1)
})
