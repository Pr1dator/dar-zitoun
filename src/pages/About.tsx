import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { Photo } from '@/components/Photo'
import { SectionHeading } from '@/components/SectionHeading'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { ClipReveal } from '@/components/motion/ClipReveal'
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal'
import { SplitReveal } from '@/components/motion/SplitReveal'
import { SpotlightCard } from '@/components/motion/SpotlightCard'
import { business } from '@/content/site'
import { useLang } from '@/lib/i18n'
import { useReducedMotion } from '@/lib/motion'
import { usePageMeta } from '@/lib/seo'

export function About() {
  const { dict, lang } = useLang()
  const reduce = useReducedMotion()
  usePageMeta({ title: dict.meta.aboutTitle, description: dict.meta.aboutDescription, path: '/about' })

  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 48])

  const timelineRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ['start 85%', 'end 60%'],
  })
  const beam = useSpring(timelineProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

  return (
    <>
      <section ref={heroRef} className="grain relative overflow-hidden border-b border-line">
        <div className="shell grid gap-10 py-16 md:grid-cols-[1fr_0.85fr] md:items-center md:py-24">
          <div>
            <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
              <span aria-hidden="true" className="h-px w-7 bg-accent" />
              {dict.about.eyebrow}
            </p>
            <SplitReveal
              as="h1"
              immediate
              text={dict.about.title}
              className="text-[clamp(2.4rem,5.4vw,3.8rem)] leading-[1.02] text-ink"
            />
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">{dict.about.intro}</p>
              <dl className="mt-10 grid max-w-md grid-cols-2 gap-6 border-t border-line pt-6">
                <div>
                  <dt className="text-xs uppercase tracking-[0.16em] text-muted">{dict.hero.stat2}</dt>
                  <dd className="mt-1 font-display text-2xl text-ink">1928</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.16em] text-muted">{business.city}</dt>
                  <dd dir="ltr" className="mt-1 font-display text-2xl text-ink">
                    36.87° N
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>

          <motion.div style={reduce ? undefined : { y: imageY }}>
            <ClipReveal delay={0.1}>
              <Photo
                src="/images/atelier.jpg"
                alt={
                  lang === 'ar'
                    ? 'داخل المعصرة: حجر طحن وجرار فخارية وضوء دافئ'
                    : 'Intérieur de la presse : meule en pierre, jarres et lumière chaude'
                }
                priority
                className="aspect-[4/5] rounded-card"
                imgClassName="transition-transform duration-[1.6s] ease-out hover:scale-105"
              />
            </ClipReveal>
          </motion.div>
        </div>
      </section>

      <section className="shell grid gap-10 py-16 md:grid-cols-[0.8fr_1.2fr] md:py-24" aria-labelledby="story-title">
        <SplitReveal
          as="h2"
          id="story-title"
          text={dict.about.storyTitle}
          className="text-2xl text-ink md:text-3xl"
        />
        <div className="flex flex-col gap-5 text-base leading-relaxed text-muted">
          <Reveal>
            <p>{dict.about.story1}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p>{dict.about.story2}</p>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-surface/60" aria-labelledby="values-title">
        <div className="shell py-16 md:py-24">
          <SectionHeading id="values-title" eyebrow={dict.about.eyebrow} title={dict.about.valuesTitle} />
          <Stagger className="mt-10 grid gap-5 sm:grid-cols-2">
            {dict.about.values.map((value, index) => (
              <StaggerItem key={value.title} className="h-full">
                <SpotlightCard className="h-full">
                  <article className="h-full p-6">
                    <span className="font-display text-sm text-accent">{String(index + 1).padStart(2, '0')}</span>
                    <h3 className="mt-2 text-lg text-ink">{value.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{value.body}</p>
                  </article>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="shell py-16 md:py-24" aria-labelledby="timeline-title">
        <SplitReveal
          as="h2"
          id="timeline-title"
          text={dict.about.timelineTitle}
          className="text-2xl text-ink md:text-3xl"
        />
        <div ref={timelineRef} className="relative mt-10">
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-line" />
          <motion.div
            aria-hidden="true"
            style={reduce ? undefined : { scaleX: beam }}
            className="absolute inset-x-0 top-0 h-px origin-left bg-accent rtl:origin-right"
          />
          <ol className="grid gap-8 pt-8 md:grid-cols-4">
            {dict.about.timeline.map((entry, index) => (
              <motion.li
                key={entry.year}
                initial={reduce ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <span dir="ltr" className="block font-display text-2xl text-accent">
                  {entry.year}
                </span>
                <p className="mt-2 text-sm leading-relaxed text-muted">{entry.text}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      <section className="shell pb-6">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-card bg-brand p-8 text-canvas md:flex-row md:items-center md:p-12">
            <div className="max-w-lg">
              <h2 className="text-2xl md:text-3xl">{dict.contact.hours}</h2>
              <p className="mt-3 text-sm leading-relaxed text-canvas/80">{dict.contact.addressNote}</p>
            </div>
            <WhatsAppButton className="h-12 border-canvas/40 bg-canvas/10 text-canvas hover:bg-canvas/20" />
          </div>
        </Reveal>
      </section>
    </>
  )
}
