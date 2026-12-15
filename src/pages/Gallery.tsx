import { useMemo, useState } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { Photo } from '@/components/Photo'
import { SectionHeading } from '@/components/SectionHeading'
import { TiltCard } from '@/components/motion/TiltCard'
import { galleryItems, type GalleryCategory } from '@/content/site'
import { useLang } from '@/lib/i18n'
import { useReducedMotion } from '@/lib/motion'
import { usePageMeta } from '@/lib/seo'
import { cn } from '@/lib/utils'

type Filter = 'all' | GalleryCategory

const EASE = [0.16, 1, 0.3, 1] as const

export function Gallery() {
  const { dict, lang } = useLang()
  const reduce = useReducedMotion()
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
          <SectionHeading eyebrow={dict.gallery.eyebrow} title={dict.gallery.title} intro={dict.gallery.intro} />
        </div>
      </section>

      <section className="shell py-12 md:py-16">
        <div role="group" aria-label={dict.gallery.eyebrow} className="flex flex-wrap gap-2">
          {filters.map((option) => {
            const active = filter === option.value
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => {
                  setFilter(option.value)
                  setOpenIndex(null)
                }}
                aria-pressed={active}
                className={cn(
                  'relative rounded-full border px-4 py-2 text-sm transition-colors duration-200',
                  active ? 'border-transparent text-canvas' : 'border-line text-muted hover:border-accent/50 hover:text-ink',
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="gallery-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-brand"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                ) : null}
                <span className="relative">{option.label}</span>
              </button>
            )
          })}
        </div>

        {items.length === 0 ? (
          <p role="status" className="mt-10 text-sm text-muted">
            {dict.gallery.empty}
          </p>
        ) : (
          <motion.ul layout className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {items.map((item, index) => (
                <motion.li
                  key={item.src}
                  layout
                  initial={reduce ? false : { opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduce ? undefined : { opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.45, ease: EASE }}
                >
                  <TiltCard className="rounded-xl">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(index)}
                      className="group block w-full overflow-hidden rounded-xl text-start focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                      aria-label={`${item.caption[lang]} — ${dict.actions.seeAll}`}
                    >
                      <div className="relative">
                        <Photo
                          src={item.src}
                          alt={item.alt[lang]}
                          className="aspect-[4/3]"
                          imgClassName="transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute bottom-3 end-3 inline-flex size-9 translate-y-2 items-center justify-center rounded-full bg-canvas/85 text-ink opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                        >
                          <Expand className="size-4" />
                        </span>
                      </div>
                      <span className="mt-2 flex items-center justify-between gap-2 text-xs text-muted">
                        {item.caption[lang]}
                        <span
                          aria-hidden="true"
                          className="h-px w-0 bg-accent transition-[width] duration-500 group-hover:w-8"
                        />
                      </span>
                    </button>
                  </TiltCard>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        )}
      </section>

      <Dialog.Root open={openIndex !== null} onOpenChange={(open) => !open && setOpenIndex(null)}>
        <AnimatePresence>
          {openIndex !== null ? (
            <Dialog.Portal forceMount>
              <Dialog.Overlay asChild forceMount>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="fixed inset-0 z-50 bg-ink/85 backdrop-blur-sm"
                />
              </Dialog.Overlay>
              <Dialog.Content asChild forceMount>
                <motion.div
                  initial={reduce ? false : { opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 p-4 md:p-10"
                  onKeyDown={(event) => {
                    if (event.key === 'ArrowRight') step(1)
                    if (event.key === 'ArrowLeft') step(-1)
                  }}
                >
                  <Dialog.Title className="sr-only">{current?.caption[lang] ?? dict.gallery.title}</Dialog.Title>
                  <Dialog.Description className="sr-only">
                    {current?.alt[lang] ?? dict.gallery.intro}
                  </Dialog.Description>

                  <AnimatePresence mode="wait">
                    {current ? (
                      <motion.img
                        key={current.src}
                        src={current.src}
                        alt={current.alt[lang]}
                        initial={reduce ? false : { opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={reduce ? undefined : { opacity: 0, x: -30 }}
                        transition={{ duration: 0.3, ease: EASE }}
                        className="max-h-[74vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
                      />
                    ) : null}
                  </AnimatePresence>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => step(-1)}
                      aria-label={dict.actions.prevPhoto}
                      className="inline-flex size-10 items-center justify-center rounded-full border border-canvas/30 text-canvas transition-colors hover:bg-canvas/10"
                    >
                      <ChevronLeft aria-hidden="true" className="size-5 rtl:-scale-x-100" />
                    </button>
                    <p className="min-w-40 text-center text-sm text-canvas/80">{current?.caption[lang]}</p>
                    <button
                      type="button"
                      onClick={() => step(1)}
                      aria-label={dict.actions.nextPhoto}
                      className="inline-flex size-10 items-center justify-center rounded-full border border-canvas/30 text-canvas transition-colors hover:bg-canvas/10"
                    >
                      <ChevronRight aria-hidden="true" className="size-5 rtl:-scale-x-100" />
                    </button>
                  </div>

                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label={dict.actions.closePhoto}
                      className="absolute end-4 top-4 inline-flex size-10 items-center justify-center rounded-full border border-canvas/30 text-canvas transition-colors hover:bg-canvas/10"
                    >
                      <X aria-hidden="true" className="size-5" />
                    </button>
                  </Dialog.Close>
                </motion.div>
              </Dialog.Content>
            </Dialog.Portal>
          ) : null}
        </AnimatePresence>
      </Dialog.Root>
    </>
  )
}
