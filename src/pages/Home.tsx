import { ArrowRight, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { FaqAccordion } from '@/components/FaqAccordion'
import { Photo } from '@/components/Photo'
import { SectionHeading } from '@/components/SectionHeading'
import { Testimonials } from '@/components/Testimonials'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { BlurText } from '@/components/motion/BlurText'
import { Marquee } from '@/components/motion/Marquee'
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal'
import { Spotlight } from '@/components/motion/Spotlight'
import { Button } from '@/components/ui/button'
import { galleryItems, services, stats } from '@/content/site'
import { useLang } from '@/lib/i18n'
import { usePageMeta } from '@/lib/seo'

export function Home() {
  const { dict, lang } = useLang()
  usePageMeta({ title: dict.meta.homeTitle, description: dict.meta.homeDescription, path: '/' })

  return (
    <>
      <section className="grain relative overflow-hidden">
        <Spotlight />
        <div className="shell grid items-center gap-12 pt-10 pb-14 md:grid-cols-[1.05fr_0.95fr] md:gap-16 md:pt-16 md:pb-20">
          <div>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.16em] text-muted">
              <span aria-hidden="true" className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              {dict.hero.eyebrow}
            </p>

            <BlurText
              as="h1"
              text={`${dict.hero.titleLine1} ${dict.hero.titleLine2}`}
              className="mt-6 text-[clamp(2.6rem,7.2vw,4.6rem)] leading-[0.98] text-ink"
            />

            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted md:text-lg">{dict.hero.body}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button asChild size="lg">
                <Link to="/services">
                  {dict.actions.discover}
                  <ArrowRight aria-hidden="true" className="size-4 rtl:-scale-x-100" />
                </Link>
              </Button>
              <WhatsAppButton />
            </div>

            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-line pt-6">
              {stats.map((stat) => (
                <div key={stat.key}>
                  <dt className="sr-only">{dict.hero[stat.key]}</dt>
                  <dd>
                    <span dir="ltr" className="block font-display text-2xl text-ink tabular-nums md:text-3xl">
                      {stat.value}
                    </span>
                    <span className="mt-1 block text-xs uppercase tracking-[0.14em] text-muted">
                      {dict.hero[stat.key]}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-x-3 -inset-y-3 rounded-[1.75rem] border border-brand/20"
            />
            <Photo
              src="/images/hero-still-life.jpg"
              alt={
                lang === 'ar'
                  ? 'قارورة زيت زيتون على حجر مع طاسة زرقاء وخلفية جدار أبيض'
                  : "Bouteille d'huile d'olive sur un rebord en pierre, bol bleu et mur chaulé"
              }
              priority
              className="aspect-[4/5] rounded-card"
              imgClassName="transition-transform duration-700 hover:scale-[1.03]"
            />
            <div className="absolute -bottom-5 start-4 rounded-xl border border-line bg-canvas/95 px-4 py-3 shadow-[var(--shadow-soft)] backdrop-blur-sm sm:start-6">
              <p dir="ltr" className="font-display text-xl text-ink tabular-nums">{dict.hero.badgeValue}</p>
              <p className="text-[0.65rem] uppercase tracking-[0.16em] text-muted">{dict.hero.badgeLabel}</p>
            </div>
          </div>
        </div>
      </section>

      <Marquee items={dict.marquee} />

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
              <article className="border-t border-line pt-5">
                <span className="font-display text-sm text-accent">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 text-xl text-ink">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.body}</p>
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
                <article className="group flex h-full flex-col overflow-hidden rounded-card border border-line bg-canvas">
                  <Photo
                    src={service.image}
                    alt={service.title[lang]}
                    className="aspect-[4/3]"
                    imgClassName="transition-transform duration-700 group-hover:scale-105"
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
            <Reveal key={item.src} delay={index * 0.05}>
              <Link to="/gallery" className="block overflow-hidden rounded-xl">
                <Photo
                  src={item.src}
                  alt={item.alt[lang]}
                  className="aspect-square"
                  imgClassName="transition-transform duration-700 hover:scale-105"
                />
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <Testimonials />
      <FaqAccordion />

      <section className="shell pt-20 pb-4 md:pt-28">
        <Reveal>
          <div className="grain relative overflow-hidden rounded-[1.75rem] bg-brand px-6 py-12 text-canvas md:px-14 md:py-16">
            <div className="relative z-10 max-w-2xl">
              <h2 className="text-3xl leading-tight md:text-4xl">{dict.cta.title}</h2>
              <p className="mt-4 text-base leading-relaxed text-canvas/80">{dict.cta.body}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={`https://wa.me/21600000000?text=${encodeURIComponent(dict.hero.eyebrow)}`}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-canvas px-6 text-sm font-medium text-brand transition-opacity hover:opacity-90"
                >
                  <MessageCircle aria-hidden="true" className="size-4" />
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
            <div
              aria-hidden="true"
              className="absolute -end-16 -top-16 size-64 rounded-full border border-canvas/15"
            />
            <div
              aria-hidden="true"
              className="absolute -end-4 top-24 size-40 rounded-full border border-canvas/10"
            />
          </div>
        </Reveal>
      </section>
    </>
  )
}
