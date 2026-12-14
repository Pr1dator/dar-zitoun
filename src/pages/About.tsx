import { Photo } from '@/components/Photo'
import { SectionHeading } from '@/components/SectionHeading'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { Reveal } from '@/components/motion/Reveal'
import { business } from '@/content/site'
import { useLang } from '@/lib/i18n'
import { usePageMeta } from '@/lib/seo'

export function About() {
  const { dict, lang } = useLang()
  usePageMeta({ title: dict.meta.aboutTitle, description: dict.meta.aboutDescription, path: '/about' })

  return (
    <>
      <section className="grain relative overflow-hidden border-b border-line">
        <div className="shell grid gap-10 py-16 md:grid-cols-[1fr_0.85fr] md:items-center md:py-24">
          <div>
            <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
              <span aria-hidden="true" className="h-px w-7 bg-accent" />
              {dict.about.eyebrow}
            </p>
            <h1 className="text-[clamp(2.4rem,5.4vw,3.8rem)] leading-[1.02] text-ink">{dict.about.title}</h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">{dict.about.intro}</p>
            <dl className="mt-10 grid max-w-md grid-cols-2 gap-6 border-t border-line pt-6">
              <div>
                <dt className="text-xs uppercase tracking-[0.16em] text-muted">{dict.hero.stat2}</dt>
                <dd className="mt-1 font-display text-2xl text-ink">1928</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.16em] text-muted">{business.city}</dt>
                <dd className="mt-1 font-display text-2xl text-ink">36.87° N</dd>
              </div>
            </dl>
          </div>

          <Photo
            src="/images/atelier.jpg"
            alt={
              lang === 'ar'
                ? 'داخل المعصرة: حجر طحن وجرار فخارية وضوء دافئ'
                : 'Intérieur de la presse : meule en pierre, jarres et lumière chaude'
            }
            priority
            className="aspect-[4/5] rounded-card"
          />
        </div>
      </section>

      <section className="shell grid gap-10 py-16 md:grid-cols-[0.8fr_1.2fr] md:py-24" aria-labelledby="story-title">
        <h2 id="story-title" className="text-2xl text-ink md:text-3xl">
          {dict.about.storyTitle}
        </h2>
        <div className="flex flex-col gap-5 text-base leading-relaxed text-muted">
          <p>{dict.about.story1}</p>
          <p>{dict.about.story2}</p>
        </div>
      </section>

      <section className="border-y border-line bg-surface/60" aria-labelledby="values-title">
        <div className="shell py-16 md:py-24">
          <SectionHeading id="values-title" eyebrow={dict.about.eyebrow} title={dict.about.valuesTitle} />
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {dict.about.values.map((value) => (
              <Reveal key={value.title}>
                <article className="h-full rounded-card border border-line bg-canvas p-6">
                  <h3 className="text-lg text-ink">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{value.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-16 md:py-24" aria-labelledby="timeline-title">
        <h2 id="timeline-title" className="text-2xl text-ink md:text-3xl">
          {dict.about.timelineTitle}
        </h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-4">
          {dict.about.timeline.map((entry) => (
            <li key={entry.year} className="border-t border-line pt-5">
              <span className="font-display text-2xl text-accent">{entry.year}</span>
              <p className="mt-2 text-sm leading-relaxed text-muted">{entry.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="shell pb-6">
        <div className="flex flex-col items-start justify-between gap-6 rounded-card bg-brand p-8 text-canvas md:flex-row md:items-center md:p-12">
          <div className="max-w-lg">
            <h2 className="text-2xl md:text-3xl">{dict.contact.hours}</h2>
            <p className="mt-3 text-sm leading-relaxed text-canvas/80">{dict.contact.addressNote}</p>
          </div>
          <WhatsAppButton className="h-12 border-canvas/40 bg-canvas/10 text-canvas hover:bg-canvas/20" />
        </div>
      </section>
    </>
  )
}
