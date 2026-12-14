import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { useLang } from '@/lib/i18n'
import { usePageMeta } from '@/lib/seo'

export function NotFound() {
  const { dict } = useLang()
  usePageMeta({ title: dict.meta.notFoundTitle, description: dict.notFound.body, path: '/404' })

  return (
    <section className="grain flex min-h-[60vh] items-center">
      <div className="shell py-20">
        <p className="font-display text-6xl text-accent md:text-8xl">{dict.notFound.code}</p>
        <h1 className="mt-4 max-w-xl text-3xl text-ink md:text-4xl">{dict.notFound.title}</h1>
        <p className="mt-4 max-w-md text-base leading-relaxed text-muted">{dict.notFound.body}</p>
        <Button asChild size="lg" className="mt-8">
          <Link to="/">
            <ArrowLeft aria-hidden="true" className="size-4 rtl:-scale-x-100" />
            {dict.actions.backHome}
          </Link>
        </Button>
      </div>
    </section>
  )
}
