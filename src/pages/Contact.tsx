import { useState } from 'react'
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { ContactForm } from '@/components/ContactForm'
import { SectionHeading } from '@/components/SectionHeading'
import { business, whatsappLink } from '@/content/site'
import { useLang } from '@/lib/i18n'
import { usePageMeta } from '@/lib/seo'

export function Contact() {
  const { dict, lang } = useLang()
  const [showMap, setShowMap] = useState(false)
  usePageMeta({ title: dict.meta.contactTitle, description: dict.meta.contactDescription, path: '/contact' })

  return (
    <>
      <section className="grain border-b border-line bg-surface/60">
        <div className="shell py-16 md:py-20">
          <SectionHeading
            eyebrow={dict.contact.eyebrow}
            title={dict.contact.title}
            intro={dict.contact.intro}
          />
        </div>
      </section>

      <section className="shell grid gap-10 py-12 md:py-16 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
        <div>
          <h2 className="sr-only">{dict.contact.form.message}</h2>
          <ContactForm />
        </div>

        <aside className="flex flex-col gap-4">
          <div className="rounded-card border border-line bg-surface p-6">
            <h2 className="text-lg text-ink">{dict.contact.infoTitle}</h2>
            <ul className="mt-5 flex flex-col gap-4 text-sm">
              <li className="flex gap-3">
                <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
                <span>
                  <span className="block text-ink">{business.address[lang]}</span>
                  <span className="mt-1 block text-xs text-muted">{dict.contact.addressNote}</span>
                </span>
              </li>
              <li className="flex gap-3">
                <Clock aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
                <span className="text-ink/85">{dict.contact.hours}</span>
              </li>
              <li className="flex gap-3">
                <Mail aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
                <a href={`mailto:${business.email}`} className="link-underline text-ink/85" dir="ltr">
                  {business.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
                <a href={`tel:${business.phone}`} className="link-underline text-ink/85" dir="ltr">
                  {business.phoneDisplay}
                </a>
              </li>
            </ul>

            <a
              href={whatsappLink(lang)}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-brand text-sm font-medium text-canvas transition-opacity hover:opacity-90"
            >
              <MessageCircle aria-hidden="true" className="size-4" />
              {dict.actions.whatsapp}
            </a>
            <p className="mt-3 text-center text-xs text-muted">{dict.contact.response}</p>
          </div>

          <div className="overflow-hidden rounded-card border border-line bg-surface">
            {showMap ? (
              <iframe
                title={dict.contact.mapTitle}
                src="https://www.google.com/maps?q=Sidi+Bou+Sa%C3%AFd,+Tunisia&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-64 w-full border-0"
              />
            ) : (
              <div className="flex h-64 flex-col items-center justify-center gap-3 bg-[linear-gradient(135deg,var(--accent-soft),var(--surface))] p-6 text-center">
                <MapPin aria-hidden="true" className="size-6 text-brand" />
                <p className="text-sm font-medium text-ink">{dict.contact.mapTitle}</p>
                <p className="max-w-[26ch] text-xs text-muted">{dict.contact.mapNote}</p>
                <button
                  type="button"
                  onClick={() => setShowMap(true)}
                  className="mt-1 inline-flex h-9 items-center rounded-full border border-line bg-canvas px-4 text-xs font-medium text-ink hover:bg-surface"
                >
                  {dict.actions.map}
                </button>
              </div>
            )}
          </div>
        </aside>
      </section>
    </>
  )
}
