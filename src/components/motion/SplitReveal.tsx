import { motion } from 'framer-motion'
import { useReducedMotion } from '@/lib/motion'
import { cn } from '@/lib/utils'

type SplitRevealProps = {
  text: string
  className?: string
  id?: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
  /** Seconds before the first word moves. */
  delay?: number
  /** Seconds between two words. */
  stagger?: number
  /** Play at once on mount instead of when scrolled into view. */
  immediate?: boolean
  /** Play only the first time it enters the viewport. */
  once?: boolean
}

/**
 * React Bits "Split Text", adapted: each word rises out of its own mask with a
 * small tilt. Words, not letters, so Arabic ligatures stay intact.
 * Static text when the visitor asks for reduced motion.
 */
export function SplitReveal({
  text,
  className,
  id,
  as = 'h2',
  delay = 0,
  stagger = 0.055,
  immediate = false,
  once = true,
}: SplitRevealProps) {
  const reduce = useReducedMotion()
  const Tag = as
  const words = text.split(' ')

  if (reduce) {
    return (
      <Tag id={id} className={className}>
        {text}
      </Tag>
    )
  }

  const trigger = immediate
    ? { animate: 'visible' as const }
    : { whileInView: 'visible' as const, viewport: { once, margin: '-70px' } }

  return (
    <Tag id={id} className={cn(className)} aria-label={text}>
      <motion.span
        aria-hidden="true"
        className="inline"
        initial="hidden"
        {...trigger}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
        }}
      >
        {words.map((word, index) => (
          <span
            key={`${word}-${index}`}
            className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom"
          >
            <motion.span
              className="inline-block will-change-transform"
              variants={{
                hidden: { y: '115%', rotate: 3, opacity: 0 },
                visible: {
                  y: '0%',
                  rotate: 0,
                  opacity: 1,
                  transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
                },
              }}
            >
              {word}
              {index < words.length - 1 ? '\u00A0' : ''}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}
