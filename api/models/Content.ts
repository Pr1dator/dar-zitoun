import mongoose from 'mongoose'

const localized = {
  fr: { type: String, required: true, trim: true },
  ar: { type: String, required: true, trim: true },
} as const

const testimonialSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    author: { type: String, required: true, trim: true },
    role: localized,
    quote: localized,
    rating: { type: Number, min: 1, max: 5, default: 5 },
    order: { type: Number, default: 0 },
    published: { type: Boolean, default: true },
  },
  { timestamps: true },
)

testimonialSchema.index({ published: 1, order: 1 })

export const Testimonial =
  mongoose.models.Testimonial ?? mongoose.model('Testimonial', testimonialSchema)

const faqSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    question: localized,
    answer: localized,
    order: { type: Number, default: 0 },
    published: { type: Boolean, default: true },
  },
  { timestamps: true },
)

faqSchema.index({ published: 1, order: 1 })

export const Faq = mongoose.models.Faq ?? mongoose.model('Faq', faqSchema)
