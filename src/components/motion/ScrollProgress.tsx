import { motion, useScroll, useSpring } from 'framer-motion'

/** Thin reading-progress line at the top of the page, Magic UI style. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-accent rtl:origin-right"
    />
  )
}
