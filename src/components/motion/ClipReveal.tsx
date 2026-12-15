import { motion } from 'framer-motion'
import { useReducedMotion } from '@/lib/motion'
import type { ReactNode } from 'react'

type ClipRevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  /** Zoom the content out while the frame opens. */
  zoom?: boolean
}

/** A frame that opens from the bottom edge while its content settles. */
export function ClipReveal({ children, className, delay = 0, zoom = true }: ClipRevealProps) {
  const reduce = useReducedMotion()

  if (reduce) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ clipPath: 'inset(12% 6% 100% 6% round 1.25rem)', opacity: 0 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 1.25rem)', opacity: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        initial={zoom ? { scale: 1.12 } : undefined}
        whileInView={zoom ? { scale: 1 } : undefined}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 1.3, delay, ease: [0.16, 1, 0.3, 1] }}
        className="h-full w-full"
      >
        {children}
      </motion.div>
    </motion.div>
  )
}
