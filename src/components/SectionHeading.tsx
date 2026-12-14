import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  eyebrow: string
  title: string
  intro?: string
  className?: string
  align?: 'start' | 'center'
  id?: string
}

export function SectionHeading({ eyebrow, title, intro, className, align = 'start', id }: SectionHeadingProps) {
  return (
    <div className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center', className)}>
      <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
        <span aria-hidden="true" className="h-px w-7 bg-accent" />
        {eyebrow}
      </p>
      <h2 id={id} className="text-3xl leading-[1.08] text-ink sm:text-4xl md:text-[2.9rem]">
        {title}
      </h2>
      {intro ? <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">{intro}</p> : null}
    </div>
  )
}
