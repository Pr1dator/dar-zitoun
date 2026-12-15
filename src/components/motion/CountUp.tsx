import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { useReducedMotion } from '@/lib/motion'

type CountUpProps = {
  to: number
  from?: number
  duration?: number
  /** Thousands separator, for example a narrow space. */
  separator?: string
  suffix?: string
  className?: string
}

function easeOutExpo(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t)
}

/** React Bits "Count Up": the number counts from `from` to `to` when seen. */
export function CountUp({
  to,
  from = 0,
  duration = 1.6,
  separator = '\u202F',
  suffix = '',
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const reduce = useReducedMotion()
  const [value, setValue] = useState(reduce ? to : from)

  useEffect(() => {
    if (!inView || reduce) return
    let frame = 0
    const start = performance.now()

    const tick = (now: number) => {
      const progress = Math.min((now - start) / (duration * 1000), 1)
      setValue(Math.round(from + (to - from) * easeOutExpo(progress)))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, reduce, from, to, duration])

  const formatted = String(value).replace(/\B(?=(\d{3})+(?!\d))/g, separator)

  return (
    <span ref={ref} className={className}>
      {formatted}
      {suffix}
    </span>
  )
}
