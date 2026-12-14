import { MessageCircle } from 'lucide-react'
import { business, whatsappLink } from '@/content/site'
import { useLang } from '@/lib/i18n'
import { cn } from '@/lib/utils'

/** Inline CTA used in hero and CTA bands. */
export function WhatsAppButton({ className }: { className?: string }) {
  const { lang, dict } = useLang()

  return (
    <a
      href={whatsappLink(lang)}
      target="_blank"
      rel="noreferrer noopener"
      className={cn(
        'inline-flex h-12 items-center gap-2 rounded-full border border-brand/30 bg-brand/5 px-6 text-sm font-medium text-brand transition-colors hover:bg-brand/10',
        className,
      )}
    >
      <MessageCircle aria-hidden="true" className="size-4" />
      {dict.actions.whatsapp}
      <span className="sr-only">{dict.ui.newTab}</span>
    </a>
  )
}

/** Floating bubble, always reachable on mobile. */
export function WhatsAppFloat() {
  const { lang, dict } = useLang()

  return (
    <a
      href={whatsappLink(lang)}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={`${dict.actions.whatsapp} ${dict.ui.newTab}`}
      className="fixed bottom-5 end-5 z-40 inline-flex size-13 items-center justify-center rounded-full bg-[#1f7a4d] text-white shadow-[0_10px_30px_-10px_rgba(31,122,77,0.9)] transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      <MessageCircle aria-hidden="true" className="size-6" />
    </a>
  )
}

export function WhatsAppNumber({ className }: { className?: string }) {
  return (
    <a href={`tel:${business.phone}`} className={className}>
      {business.phoneDisplay}
    </a>
  )
}
