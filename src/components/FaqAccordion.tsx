import * as Accordion from '@radix-ui/react-accordion'
import { Plus } from 'lucide-react'
import { SectionHeading } from '@/components/SectionHeading'
import { Button } from '@/components/ui/button'
import { fetchFaq } from '@/lib/api'
import { useLang } from '@/lib/i18n'
import { useRemote } from '@/lib/useRemote'

export function FaqAccordion() {
  const { dict, lang } = useLang()
  const { status, items, retry } = useRemote(fetchFaq)

  return (
    <section className="border-t border-line bg-surface/60" aria-labelledby="faq-title">
      <div className="shell py-20 md:py-28">
        <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            id="faq-title"
            eyebrow={dict.faq.eyebrow}
            title={dict.faq.title}
            intro={dict.faq.intro}
          />

          <div>
            {status === 'loading' ? (
              <div aria-live="polite" className="flex flex-col gap-3">
                <p className="sr-only">{dict.faq.loading}</p>
                {[0, 1, 2, 3].map((key) => (
                  <div key={key} className="h-14 animate-pulse rounded-xl border border-line" />
                ))}
              </div>
            ) : null}

            {status === 'error' ? (
              <div role="alert" className="rounded-card border border-line bg-canvas p-6">
                <p className="font-medium text-ink">{dict.faq.error}</p>
                <p className="mt-1 text-sm text-muted">{dict.ui.errorBody}</p>
                <Button variant="outline" size="sm" className="mt-4" onClick={retry}>
                  {dict.actions.retry}
                </Button>
              </div>
            ) : null}

            {status === 'ready' && items.length === 0 ? (
              <p role="status" className="text-sm text-muted">
                {dict.faq.empty}
              </p>
            ) : null}

            {status === 'ready' && items.length > 0 ? (
              <Accordion.Root type="single" collapsible className="flex flex-col gap-3">
                {items.map((item, index) => (
                  <Accordion.Item
                    key={item.slug}
                    value={item.slug}
                    className="overflow-hidden rounded-xl border border-line bg-canvas"
                  >
                    <Accordion.Header>
                      <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-start text-sm font-medium text-ink transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                        <span>
                          <span className="me-3 text-xs text-muted">{String(index + 1).padStart(2, '0')}</span>
                          {item.question[lang]}
                        </span>
                        <Plus
                          aria-hidden="true"
                          className="size-4 shrink-0 text-muted transition-transform duration-300 group-data-[state=open]:rotate-45"
                        />
                      </Accordion.Trigger>
                    </Accordion.Header>
                    <Accordion.Content className="grid overflow-hidden text-sm leading-relaxed text-muted transition-[grid-template-rows] duration-300 data-[state=closed]:grid-rows-[0fr] data-[state=open]:grid-rows-[1fr]">
                      <div className="min-h-0 px-5 pb-5 ps-[3.1rem]">{item.answer[lang]}</div>
                    </Accordion.Content>
                  </Accordion.Item>
                ))}
              </Accordion.Root>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
