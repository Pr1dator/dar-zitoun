import { cn } from '@/lib/utils'

type MarqueeProps = {
  items: string[]
  className?: string
}

/**
 * CSS-only marquee (Magic UI style). It duplicates the list so the loop is
 * seamless, pauses on hover, and stops entirely with reduced motion.
 */
export function Marquee({ items, className }: MarqueeProps) {
  const doubled = [...items, ...items]

  return (
    <div className={cn('marquee overflow-hidden border-y border-line py-4', className)}>
      <ul className="marquee-track flex w-max items-center gap-10" aria-label={items.join(', ')}>
        {doubled.map((item, index) => (
          <li
            key={`${item}-${index}`}
            aria-hidden={index >= items.length}
            className="flex items-center gap-10 text-xs font-medium uppercase tracking-[0.18em] text-muted"
          >
            <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}
