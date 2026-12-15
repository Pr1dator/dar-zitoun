import { useRef, type ReactNode } from 'react'
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
} from 'framer-motion'
import { useReducedMotion } from '@/lib/motion'
import { cn } from '@/lib/utils'

type ScrollVelocityProps = {
  children: ReactNode
  /** Percent of the track per second. Negative values run the other way. */
  baseVelocity?: number
  className?: string
}

/**
 * React Bits "Scroll Velocity": a marquee that speeds up and slows down with
 * the page scroll, and turns with its direction. Stops under reduced motion.
 */
export function ScrollVelocity({ children, baseVelocity = 2.5, className }: ScrollVelocityProps) {
  const reduce = useReducedMotion()
  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 })
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], { clamp: false })
  const directionFactor = useRef(1)
  const x = useTransform(baseX, (value) => `${wrap(-25, 0, value)}%`)

  useAnimationFrame((_time, delta) => {
    if (reduce) return
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000)

    if (velocityFactor.get() < 0) {
      directionFactor.current = -1
    } else if (velocityFactor.get() > 0) {
      directionFactor.current = 1
    }

    moveBy += directionFactor.current * moveBy * velocityFactor.get()
    baseX.set(baseX.get() + moveBy)
  })

  return (
    <div className={cn('overflow-hidden', className)}>
      <motion.div className="flex w-max flex-nowrap" style={reduce ? undefined : { x }}>
        {[0, 1, 2, 3].map((copy) => (
          <span key={copy} aria-hidden={copy > 0} className="flex shrink-0 items-center">
            {children}
          </span>
        ))}
      </motion.div>
    </div>
  )
}
