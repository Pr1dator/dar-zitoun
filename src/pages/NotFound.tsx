import { ArrowLeft } from 'lucide-react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { SplitReveal } from '@/components/motion/SplitReveal'
import { Button } from '@/components/ui/button'
import { useLang } from '@/lib/i18n'
import { useReducedMotion } from '@/lib/motion'
import { usePageMeta } from '@/lib/seo'

export function NotFound() {
  const { dict } = useLang()
  const reduce = useReducedMotion()
  usePageMeta({ title: dict.meta.notFoundTitle, description: dict.notFound.body, path: '/404' })

  return (
    <section className="grain flex min-h-[60vh] items-center">
      <div className="shell py-20">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 24, letterSpacing: '0.2em' }}
          animate={{ opacity: 1, y: 0, letterSpacing: '0em' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="font-display text-6xl text-accent md:text-8xl"
        >
          {dict.notFound.code}
        </motion.p>
        <SplitReveal
          as="h1"
          immediate
          delay={0.15}
          text={dict.notFound.title}
          className="mt-4 max-w-xl text-3xl text-ink md:text-4xl"
        />
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-4 max-w-md text-base leading-relaxed text-muted"
        >
          {dict.notFound.body}
        </motion.p>
        <Button asChild size="lg" className="group mt-8">
          <Link to="/">
            <ArrowLeft
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:-translate-x-1 rtl:-scale-x-100 rtl:group-hover:translate-x-1"
            />
            {dict.actions.backHome}
          </Link>
        </Button>
      </div>
    </section>
  )
}
