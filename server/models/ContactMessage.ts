import mongoose, { type InferSchemaType } from 'mongoose'
import { LOCALES } from '../../shared/contact.js'

const contactMessageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 160 },
    phone: { type: String, trim: true, maxlength: 25 },
    subject: { type: String, required: true, trim: true, maxlength: 120 },
    message: { type: String, required: true, trim: true, maxlength: 2000 },
    locale: { type: String, enum: LOCALES, default: 'fr' },
    status: { type: String, enum: ['new', 'read', 'replied'], default: 'new' },
    emailDelivered: { type: Boolean, default: false },
    ipHash: { type: String, select: false },
  },
  { timestamps: true },
)

contactMessageSchema.index({ createdAt: -1 })

export type ContactMessageDoc = InferSchemaType<typeof contactMessageSchema>

export const ContactMessage =
  mongoose.models.ContactMessage ?? mongoose.model('ContactMessage', contactMessageSchema)
