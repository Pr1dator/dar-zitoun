import { useRef } from 'react'
import { ArrowUpRight, Check, MessageCircle } from 'lucide-react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Photo } from '@/components/Photo'
import { SectionHeading } from '@/components/SectionHeading'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { ClipReveal } from '@/components/motion/ClipReveal'
import { Reveal } from '@/components/motion/Reveal'
import { SplitReveal } from '@/components/motion/SplitReveal'
import { Button } from '@/components/ui/button'
import { business, processSteps, services } from '@/content/site'
import { useLang } from '@/lib/i18n'
import { useReducedMotion } from '@/lib/motion'
import { usePageMeta } from '@/lib/seo'
import { cn } from '@/lib/utils'

export function Services() {
  const { dict, lang } = useLang()
  const reduce = useReducedMotion()
  usePageMeta({ title: dict.meta.servicesTitle, description: dict.meta.servicesDescription, path: '/services' })

  const processRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: processRef, offset: ['start 85%', 'end 65%'] })
  const beam = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

  return (
    <>
      <section className="grain border-b border-line bg-surface/60">
        <div className="shell py-16 md:py-24">
          <SectionHeading
            eyebrow={dict.services.eyebrow}
            title={dict.services.title}
            intro={dict.services.pageIntro}
            className="max-w-3xl"
          />
        </div>
      </section>

      <div className="shell divide-y divide-line">
        {services.map((service, index) => {
          const reversed = index % 2 === 1
          const orderMessage = `${service.title[lang]} — ${service.price}`
          const link = `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(orderMessage)}`

          return (
            <section
              key={service.slug}
              id={service.slug}
              aria-labelledby={`${service.slug}-title`}
              className="grid scroll-mt-24 gap-8 py-14 md:grid-cols-2 md:items-center md:gap-14 md:py-20"
            >
              <ClipReveal className={cn('overflow-hidden rounded-card', reversed && 'md:order-2')}>
                <Photo
                  src={service.image}
                  alt={service.title[lang]}
                  className="aspect-[5/4] rounded-card"
                  imgClassName="transition-transform duration-[1.4s] ease-out hover:scale-105"
                />
              </ClipReveal>

              <div className={cn(reversed && 'md:order-1')}>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                  {String(index + 1).padStart(2, '0')} · {service.price}
                </p>
                <SplitReveal
                  as="h2"
                  id={`${service.slug}-title`}
                  text={service.title[lang]}
                  className="mt-3 text-3xl text-ink md:text-4xl"
                />
                <Reveal delay={0.08}>
                  <p className="mt-4 text-base leading-relaxed text-muted">{service.description[lang]}</p>

                  <ul className="mt-6 flex flex-col gap-2.5">
                    {service.bullets.map((bullet) => (
                      <li key={bullet[lang]} className="flex items-start gap-2.5 text-sm text-ink/85">
                        <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand" />
                        {bullet[lang]}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href={link}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group inline-flex h-11 items-center gap-2 rounded-full bg-brand px-5 text-sm font-medium text-canvas transition-opacity hover:opacity-90"
                    >
                      <MessageCircle
                        aria-hidden="true"
                        className="size-4 transition-transform duration-300 group-hover:-rotate-12"
                      />
                      {dict.actions.whatsapp}
                    </a>
                    <span className="text-sm text-muted">
                      {dict.services.from} {service.price} · {service.unit[lang]}
                    </span>
                  </div>
                </Reveal>
              </div>
            </section>
          )
        })}
      </div>

      <section className="border-t border-line bg-surface/60" aria-labelledby="process-title">
        <div className="shell py-16 md:py-24">
          <h2 id="process-title" className="text-2xl text-ink md:text-3xl">
            <SplitReveal as="span" text={`${dict.actions.discover} — ${dict.pillars.eyebrow}`} />
          </h2>

          <div ref={processRef} className="relative mt-10">
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-line" />
            <motion.div
              aria-hidden="true"
              style={reduce ? undefined : { scaleX: beam }}
              className="absolute inset-x-0 top-0 h-px origin-left bg-accent rtl:origin-right"
            />
            <ol className="grid gap-8 pt-8 md:grid-cols-3">
              {processSteps.map((step, index) => (
                <motion.li
                  key={step.title[lang]}
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.6, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className="font-display text-sm text-accent">{String(index + 1).padStart(2, '0')}</span>
                  <h3 className="mt-3 text-xl text-ink">{step.title[lang]}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.body[lang]}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="shell py-16 md:py-24">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-card border border-line bg-canvas p-8 md:flex-row md:items-center md:p-12">
            <div className="max-w-xl">
              <h2 className="text-2xl text-ink md:text-3xl">{dict.services.ctaTitle}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{dict.services.ctaBody}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="group">
                <Link to="/contact">
                  {dict.actions.contact}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </Button>
              <WhatsAppButton className="h-12" />
            </div>
          </div>
        </Reveal>
      </section>
    </>
  )
}
