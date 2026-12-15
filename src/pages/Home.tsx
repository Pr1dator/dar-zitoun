import { useRef } from 'react'
import { ArrowRight, Droplet, MessageCircle, Sprout, Truck } from 'lucide-react'
import { motion, useScroll, useTransform, type Variants } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaqAccordion } from '@/components/FaqAccordion'
import { Photo } from '@/components/Photo'
import { SectionHeading } from '@/components/SectionHeading'
import { Testimonials } from '@/components/Testimonials'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { CircularText } from '@/components/motion/CircularText'
import { ClipReveal } from '@/components/motion/ClipReveal'
import { CountUp } from '@/components/motion/CountUp'
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal'
import { ScrollVelocity } from '@/components/motion/ScrollVelocity'
import { Spotlight } from '@/components/motion/Spotlight'
import { SpotlightCard } from '@/components/motion/SpotlightCard'
import { SplitReveal } from '@/components/motion/SplitReveal'
import { TiltCard } from '@/components/motion/TiltCard'
import { Button } from '@/components/ui/button'
import { galleryItems, services } from '@/content/site'
import { useLang } from '@/lib/i18n'
import { useReducedMotion } from '@/lib/motion'
import { usePageMeta } from '@/lib/seo'

const EASE = [0.16, 1, 0.3, 1] as const

const cardStagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.75 } },
}

const glassCard: Variants = {
  hidden: { opacity: 0, y: 26, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: EASE } },
}

const cardIcons = [Droplet, Truck, Sprout]
const statNumbers = [
  { to: 1400, key: 'stat1' as const },
  { to: 4, key: 'stat2' as const },
  { to: 11, key: 'stat3' as const },
]

export function Home() {
  const { dict, lang } = useLang()
  const reduce = useReducedMotion()
  usePageMeta({ title: dict.meta.homeTitle, description: dict.meta.homeDescription, path: '/' })

  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 64])
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -28])
  const parallax = reduce ? undefined : { y: imageY }
  const copyParallax = reduce ? undefined : { y: copyY }

  return (
    <>
      <section ref={heroRef} className="grain relative overflow-hidden">
        <Spotlight />
        <div className="shell grid min-h-[calc(100svh-4rem)] items-center gap-12 py-10 md:min-h-[calc(100svh-5rem)] md:grid-cols-[1.05fr_0.95fr] md:gap-16 md:py-14">
          <motion.div style={copyParallax}>
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.16em] text-muted"
            >
              <span aria-hidden="true" className="relative flex size-2">
                <motion.span
                  aria-hidden="true"
                  className="absolute inline-flex size-full rounded-full bg-accent"
                  animate={reduce ? undefined : { scale: [1, 2.4], opacity: [0.6, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
                />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              {dict.hero.eyebrow}
            </motion.p>

            <h1 className="mt-6 text-[clamp(2.6rem,7.2vw,4.6rem)] leading-[0.98] text-ink">
              <span className="sr-only">
                {dict.hero.titleLine1} {dict.hero.titleLine2}
              </span>
              <span aria-hidden="true">
                <SplitReveal
                  as="span"
                  immediate
                  text={dict.hero.titleLine1}
                  delay={0.12}
                  className="block"
                />
                <SplitReveal
                  as="span"
                  immediate
                  text={dict.hero.titleLine2}
                  delay={0.3}
                  className="block text-brand"
                />
              </span>
            </h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55, ease: EASE }}
              className="mt-6 max-w-lg text-base leading-relaxed text-muted md:text-lg"
            >
              {dict.hero.body}
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7, ease: EASE }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Button asChild size="lg" className="group">
                <Link to="/services">
                  {dict.actions.discover}
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
                  />
                </Link>
              </Button>
              <WhatsAppButton />
            </motion.div>

            <motion.dl
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.85, ease: EASE }}
              className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-line pt-6"
            >
              {statNumbers.map((stat) => (
                <div key={stat.key}>
                  <dt className="sr-only">{dict.hero[stat.key]}</dt>
                  <dd>
                    <CountUp
                      to={stat.to}
                      className="block font-display text-2xl text-ink tabular-nums md:text-3xl"
                    />
                    <span className="mt-1 block text-xs uppercase tracking-[0.14em] text-muted">
                      {dict.hero[stat.key]}
                    </span>
                  </dd>
                </div>
              ))}
            </motion.dl>
          </motion.div>

          <motion.div style={parallax} className="relative">
            <motion.div
              aria-hidden="true"
              className="absolute -inset-x-3 -inset-y-3 rounded-[1.75rem] border border-brand/20"
              initial={reduce ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
            />
            <motion.div
              aria-hidden="true"
              className="absolute -top-12 -start-10 -z-10 size-44 rounded-full border border-dashed border-accent/30"
              animate={reduce ? undefined : { rotate: 360 }}
              transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
            />

            <CircularText
              text={lang === 'ar' ? 'DAR ZITOUN • SIDI BOU SAÏD • ' : dict.hero.circle}
              className="absolute -top-8 -end-4 z-20 hidden size-24 rounded-full border border-line bg-canvas/80 p-1 backdrop-blur-md sm:grid md:-end-8 md:size-28"
            />

            <ClipReveal className="relative" delay={0.15}>
              <Photo
                src="/images/hero-still-life.jpg"
                alt={
                  lang === 'ar'
                    ? 'قارورة زيت زيتون على حجر مع طاسة زرقاء وخلفية جدار أبيض'
                    : "Bouteille d'huile d'olive sur un rebord en pierre, bol bleu et mur chaulé"
                }
                priority
                className="aspect-[4/5] rounded-card"
                imgClassName="transition-transform duration-[1.6s] ease-out hover:scale-[1.04]"
              />
            </ClipReveal>

            <motion.ul
              variants={cardStagger}
              initial={reduce ? false : 'hidden'}
              animate="visible"
              className="mt-4 grid grid-cols-3 gap-2 md:absolute md:-bottom-7 md:inset-x-5 md:mt-0 md:gap-3"
            >
              {dict.hero.cards.map((card, index) => {
                const Icon = cardIcons[index] ?? Droplet
                return (
                  <motion.li
                    key={card.label}
                    variants={glassCard}
                    className="flex flex-col gap-1.5 rounded-2xl border border-white/40 bg-canvas/80 px-3 py-3 backdrop-blur-md transition-transform duration-300 hover:-translate-y-1 dark:border-white/10 dark:bg-surface/80 md:px-4 md:py-3.5"
                  >
                    <span className="flex items-center gap-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-muted">
                      <Icon aria-hidden="true" className="size-3.5 text-accent" />
                      {card.label}
                    </span>
                    <span dir="ltr" className="font-display text-lg leading-none text-ink tabular-nums md:text-2xl">
                      {card.value}
                    </span>
                  </motion.li>
                )
              })}
            </motion.ul>
          </motion.div>
        </div>
      </section>

      <section aria-hidden="true" className="overflow-hidden border-y border-line bg-surface/50 py-7">
        <ScrollVelocity baseVelocity={2.4} className="text-ink">
          {dict.marquee.map((item) => (
            <span key={item} className="mx-5 flex items-center gap-5 font-display text-2xl md:mx-7 md:text-4xl">
              {item}
              <span className="size-2 rounded-full bg-accent" />
            </span>
          ))}
        </ScrollVelocity>
        <ScrollVelocity baseVelocity={-1.5} className="mt-3 text-accent">
          {dict.marquee.map((item) => (
            <span
              key={item}
              className="mx-4 flex items-center gap-4 text-[0.65rem] font-semibold uppercase tracking-[0.3em]"
            >
              {item}
              <span className="h-px w-8 bg-accent/50" />
            </span>
          ))}
        </ScrollVelocity>
      </section>

      <section className="shell py-20 md:py-28" aria-labelledby="pillars-title">
        <SectionHeading
          id="pillars-title"
          eyebrow={dict.pillars.eyebrow}
          title={dict.pillars.title}
          intro={dict.pillars.intro}
        />

        <Stagger className="mt-12 grid gap-8 md:grid-cols-3">
          {dict.pillars.items.map((item, index) => (
            <StaggerItem key={item.title}>
              <article className="group border-t border-line pt-5 transition-colors hover:border-accent">
                <span className="font-display text-sm text-accent">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 text-xl text-ink">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.body}</p>
                <span
                  aria-hidden="true"
                  className="mt-4 block h-px w-0 bg-accent transition-[width] duration-500 group-hover:w-16"
                />
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="border-y border-line bg-surface/60" aria-labelledby="range-title">
        <div className="shell py-20 md:py-28">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              id="range-title"
              eyebrow={dict.services.eyebrow}
              title={dict.services.title}
              intro={dict.services.intro}
            />
            <Link
              to="/services"
              className="link-underline w-fit text-sm font-medium text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              {dict.actions.seeAll}
            </Link>
          </div>

          <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <StaggerItem key={service.slug} className="h-full">
                <SpotlightCard className="h-full">
                  <article className="flex h-full flex-col">
                    <Photo
                      src={service.image}
                      alt={service.title[lang]}
                      className="aspect-[4/3]"
                      imgClassName="transition-transform duration-700 group-hover/spot:scale-105"
                    />
                    <div className="flex flex-1 flex-col gap-3 p-5">
                      <h3 className="text-lg leading-snug text-ink">{service.title[lang]}</h3>
                      <p className="text-sm leading-relaxed text-muted">{service.short[lang]}</p>
                      <div className="mt-auto flex items-baseline justify-between gap-2 border-t border-line pt-3">
                        <span dir="ltr" className="font-display text-lg text-ink">
                          {service.price}
                        </span>
                        <span className="text-[0.7rem] text-muted">{service.unit[lang]}</span>
                      </div>
                    </div>
                  </article>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="shell py-20 md:py-28" aria-labelledby="gallery-teaser-title">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="gallery-teaser-title"
            eyebrow={dict.gallery.eyebrow}
            title={dict.gallery.title}
            intro={dict.gallery.intro}
          />
          <Link
            to="/gallery"
            className="link-underline w-fit text-sm font-medium text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            {dict.actions.seeAll}
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
          {galleryItems.slice(0, 4).map((item, index) => (
            <Reveal key={item.src} delay={index * 0.06}>
              <TiltCard>
                <Link to="/gallery" className="group block overflow-hidden rounded-xl">
                  <Photo
                    src={item.src}
                    alt={item.alt[lang]}
                    className="aspect-square"
                    imgClassName="transition-transform duration-700 group-hover:scale-110"
                  />
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      <Testimonials />
      <FaqAccordion />

      <section className="shell pt-20 pb-4 md:pt-28">
        <Reveal>
          <div className="grain relative overflow-hidden rounded-[1.75rem] bg-brand px-6 py-12 text-canvas md:px-14 md:py-16">
            <motion.div
              aria-hidden="true"
              className="absolute -end-16 -top-16 size-64 rounded-full border border-canvas/20"
              animate={reduce ? undefined : { rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              aria-hidden="true"
              className="absolute -end-6 top-20 size-40 rounded-full border border-dashed border-canvas/20"
              animate={reduce ? undefined : { rotate: -360 }}
              transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
            />
            <div className="relative z-10 max-w-2xl">
              <SplitReveal as="h2" text={dict.cta.title} className="text-3xl leading-tight md:text-4xl" />
              <p className="mt-4 text-base leading-relaxed text-canvas/80">{dict.cta.body}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={`https://wa.me/21600000000?text=${encodeURIComponent(dict.hero.eyebrow)}`}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-canvas px-6 text-sm font-medium text-brand transition-opacity hover:opacity-90"
                >
                  <MessageCircle
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover:-rotate-12"
                  />
                  {dict.actions.whatsapp}
                </a>
                <Link
                  to="/contact"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-canvas/40 px-6 text-sm font-medium text-canvas transition-colors hover:bg-canvas/10"
                >
                  {dict.actions.contact}
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  )
}
