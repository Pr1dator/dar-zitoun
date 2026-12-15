import { useId, type CSSProperties } from 'react'
import { cn } from '@/lib/utils'

type CircularTextProps = {
  text: string
  className?: string
  /** Seconds for one full turn. */
  duration?: number
}

/**
 * React Bits "Circular Text": letters set on a circle that turns slowly.
 * It pauses when hovered and stands still with reduced motion.
 */
export function CircularText({ text, className, duration = 22 }: CircularTextProps) {
  const pathId = useId().replace(/:/g, '')

  return (
    <div
      className={cn(
        'group/circle relative grid aspect-square place-items-center text-ink transition-colors',
        className,
      )}
    >
      <svg
        viewBox="0 0 120 120"
        aria-hidden="true"
        className="size-full animate-[spin_var(--turn)_linear_infinite] motion-reduce:animate-none group-hover/circle:[animation-play-state:paused]"
        style={{ '--turn': `${duration}s` } as CSSProperties}
      >
        <defs>
          <path
            id={pathId}
            d="M 60,60 m -42,0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
            fill="none"
          />
        </defs>
        <text className="fill-current text-[8.4px] font-semibold uppercase tracking-[0.22em]">
          <textPath href={`#${pathId}`} startOffset="0">
            {text}
          </textPath>
        </text>
      </svg>
      <span
        aria-hidden="true"
        className="absolute size-2 rounded-full bg-accent"
      />
    </div>
  )
}
