import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

type BlurTextProps = {
  text: string
  className?: string
  delay?: number
  as?: 'h1' | 'h2' | 'p'
}

/**
 * React Bits "BlurText", written here for Vite + Tailwind 4: each word fades
 * in from a light blur. Static text when reduced motion is requested.
 */
export function BlurText({ text, className, delay = 0, as = 'h1' }: BlurTextProps) {
  const reduce = useReducedMotion()
  const words = text.split(' ')
  const Component = motion[as]

  if (reduce) {
    return <Component className={className}>{text}</Component>
  }

  return (
    <Component
      className={cn('inline-flex flex-wrap', className)}
      initial="hidden"
      animate="visible"
      variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.07, delayChildren: delay } } }}
      aria-label={text}
    >
      {words.map((word, index) => (
        <motion.span
          aria-hidden="true"
          key={`${word}-${index}`}
          className="inline-block whitespace-pre"
          variants={{
            hidden: { opacity: 0, filter: 'blur(8px)', y: 10 },
            visible: {
              opacity: 1,
              filter: 'blur(0px)',
              y: 0,
              transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
            },
          }}
        >
          {word}
          {index < words.length - 1 ? ' ' : ''}
        </motion.span>
      ))}
    </Component>
  )
}
