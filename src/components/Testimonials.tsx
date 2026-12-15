import { Star } from 'lucide-react'
import { SectionHeading } from '@/components/SectionHeading'
import { Stagger, StaggerItem } from '@/components/motion/Reveal'
import { fetchTestimonials } from '@/lib/api'
import { useLang } from '@/lib/i18n'
import { useRemote } from '@/lib/useRemote'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          className={cn('size-3.5', index < rating ? 'fill-accent text-accent' : 'text-line')}
        />
      ))}
    </div>
  )
}

export function Testimonials() {
  const { dict, lang } = useLang()
  const { status, items, retry } = useRemote(fetchTestimonials)

  return (
    <section className="shell py-20 md:py-28" aria-labelledby="testimonials-title">
      <SectionHeading
        id="testimonials-title"
        eyebrow={dict.testimonials.eyebrow}
        title={dict.testimonials.title}
        intro={dict.testimonials.intro}
      />

      <div className="mt-12">
        {status === 'loading' ? (
          <div aria-live="polite" className="grid gap-5 md:grid-cols-3">
            <p className="sr-only">{dict.testimonials.loading}</p>
            {[0, 1, 2].map((key) => (
              <div key={key} className="h-52 animate-pulse rounded-card border border-line bg-surface" />
            ))}
          </div>
        ) : null}

        {status === 'error' ? (
          <div role="alert" className="rounded-card border border-line bg-surface p-6">
            <p className="font-medium text-ink">{dict.testimonials.error}</p>
            <p className="mt-1 text-sm text-muted">{dict.ui.errorBody}</p>
            <Button variant="outline" size="sm" className="mt-4" onClick={retry}>
              {dict.actions.retry}
            </Button>
          </div>
        ) : null}

        {status === 'ready' && items.length === 0 ? (
          <p role="status" className="text-sm text-muted">
            {dict.testimonials.empty}
          </p>
        ) : null}

        {status === 'ready' && items.length > 0 ? (
          <Stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <StaggerItem key={item.slug} className="h-full">
                <figure className="flex h-full flex-col justify-between gap-6 rounded-card border border-line bg-surface p-6 transition-[transform,border-color] duration-300 hover:-translate-y-1.5 hover:border-accent/50">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <Stars rating={item.rating} />
                      <span className="text-xs text-muted">
                        {item.rating}/5 {dict.testimonials.rating}
                      </span>
                    </div>
                    <blockquote className="mt-4 text-sm leading-relaxed text-ink/90">
                      « {item.quote[lang]} »
                    </blockquote>
                  </div>
                  <figcaption className="border-t border-line pt-4">
                    <p className="text-sm font-medium text-ink">{item.author}</p>
                    <p className="mt-0.5 text-xs text-muted">{item.role[lang]}</p>
                  </figcaption>
                </figure>
              </StaggerItem>
            ))}
          </Stagger>
        ) : null}

        {status === 'ready' && items.length > 0 ? (
          <p className="mt-6 text-xs text-muted">{dict.testimonials.intro}</p>
        ) : null}
      </div>
    </section>
  )
}
