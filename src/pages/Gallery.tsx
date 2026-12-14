import { useMemo, useState } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { Photo } from '@/components/Photo'
import { SectionHeading } from '@/components/SectionHeading'
import { galleryItems, type GalleryCategory } from '@/content/site'
import { useLang } from '@/lib/i18n'
import { usePageMeta } from '@/lib/seo'
import { cn } from '@/lib/utils'

type Filter = 'all' | GalleryCategory

export function Gallery() {
  const { dict, lang } = useLang()
  usePageMeta({ title: dict.meta.galleryTitle, description: dict.meta.galleryDescription, path: '/gallery' })

  const [filter, setFilter] = useState<Filter>('all')
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const items = useMemo(
    () => (filter === 'all' ? galleryItems : galleryItems.filter((item) => item.category === filter)),
    [filter],
  )

  const filters: Array<{ value: Filter; label: string }> = [
    { value: 'all', label: dict.gallery.filters.all },
    { value: 'press', label: dict.gallery.filters.press },
    { value: 'grove', label: dict.gallery.filters.grove },
    { value: 'product', label: dict.gallery.filters.product },
  ]

  const current = openIndex === null ? null : items[openIndex] ?? null

  function step(direction: 1 | -1) {
    setOpenIndex((index) => {
      if (index === null) return index
      return (index + direction + items.length) % items.length
    })
  }

  return (
    <>
      <section className="grain border-b border-line bg-surface/60">
        <div className="shell py-16 md:py-20">
          <SectionHeading
            eyebrow={dict.gallery.eyebrow}
            title={dict.gallery.title}
            intro={dict.gallery.intro}
          />
        </div>
      </section>

      <section className="shell py-12 md:py-16">
        <div role="group" aria-label={dict.gallery.eyebrow} className="flex flex-wrap gap-2">
          {filters.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setFilter(option.value)}
              aria-pressed={filter === option.value}
              className={cn(
                'rounded-full border px-4 py-2 text-sm transition-colors',
                filter === option.value
                  ? 'border-brand bg-brand text-canvas'
                  : 'border-line text-muted hover:border-brand/40 hover:text-ink',
              )}
            >
              {option.label}
            </button>
          ))}
        </div>

        {items.length === 0 ? (
          <p role="status" className="mt-10 text-sm text-muted">
            {dict.gallery.empty}
          </p>
        ) : (
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, index) => (
              <li key={item.src}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(index)}
                  className="group block w-full overflow-hidden rounded-xl text-start focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                  aria-label={`${item.caption[lang]} — ${dict.actions.seeAll}`}
                >
                  <Photo
                    src={item.src}
                    alt={item.alt[lang]}
                    className={cn('aspect-[4/3]', index % 5 === 0 && 'lg:aspect-[4/5]')}
                    imgClassName="transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="mt-2 block text-xs text-muted">{item.caption[lang]}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <Dialog.Root open={openIndex !== null} onOpenChange={(open) => !open && setOpenIndex(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/80 backdrop-blur-sm" />
          <Dialog.Content
            className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 p-4 md:p-10"
            onKeyDown={(event) => {
              if (event.key === 'ArrowRight') step(1)
              if (event.key === 'ArrowLeft') step(-1)
            }}
          >
            <Dialog.Title className="sr-only">{current?.caption[lang] ?? dict.gallery.title}</Dialog.Title>
            <Dialog.Description className="sr-only">{current?.alt[lang] ?? dict.gallery.intro}</Dialog.Description>

            {current ? (
              <img
                src={current.src}
                alt={current.alt[lang]}
                className="max-h-[76vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
              />
            ) : null}

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label={dict.actions.prevPhoto}
                className="inline-flex size-10 items-center justify-center rounded-full border border-canvas/30 text-canvas hover:bg-canvas/10"
              >
                <ChevronLeft aria-hidden="true" className="size-5 rtl:-scale-x-100" />
              </button>
              <p className="min-w-40 text-center text-sm text-canvas/80">{current?.caption[lang]}</p>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label={dict.actions.nextPhoto}
                className="inline-flex size-10 items-center justify-center rounded-full border border-canvas/30 text-canvas hover:bg-canvas/10"
              >
                <ChevronRight aria-hidden="true" className="size-5 rtl:-scale-x-100" />
              </button>
            </div>

            <Dialog.Close asChild>
              <button
                type="button"
                aria-label={dict.actions.closePhoto}
                className="absolute end-4 top-4 inline-flex size-10 items-center justify-center rounded-full border border-canvas/30 text-canvas hover:bg-canvas/10"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  )
}
