import { Link } from 'react-router-dom'
import { Logo } from '@/components/Logo'
import { ScrollVelocity } from '@/components/motion/ScrollVelocity'
import { business } from '@/content/site'
import { useLang } from '@/lib/i18n'

export function Footer() {
  const { dict, lang } = useLang()
  const year = new Date().getFullYear()

  const links = [
    { to: '/', label: dict.nav.home },
    { to: '/services', label: dict.nav.services },
    { to: '/about', label: dict.nav.about },
    { to: '/gallery', label: dict.nav.gallery },
    { to: '/contact', label: dict.nav.contact },
  ]

  const wordmark = lang === 'ar' ? 'دار الزيتون' : 'Dar Zitoun'

  return (
    <footer className="mt-24 border-t border-line bg-surface">
      <div aria-hidden="true" className="overflow-hidden border-b border-line py-4">
        <ScrollVelocity baseVelocity={1.6} className="text-ink/10">
          {[0, 1, 2, 3].map((index) => (
            <span
              key={index}
              className="mx-6 whitespace-nowrap font-display text-6xl leading-none md:text-8xl"
            >
              {wordmark} <span className="text-accent/30">·</span>
            </span>
          ))}
        </ScrollVelocity>
      </div>

      <div className="shell grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">{dict.footer.about}</p>
        </div>

        <nav aria-label={dict.footer.explore} className="text-sm">
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
            {dict.footer.explore}
          </h2>
          <ul className="flex flex-col gap-3">
            {links.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="inline-block text-ink/80 transition-[color,transform] duration-200 hover:translate-x-1 hover:text-ink rtl:hover:-translate-x-1"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="text-sm">
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
            {dict.footer.contactTitle}
          </h2>
          <address className="flex flex-col gap-3 not-italic text-ink/80">
            <span>{business.address[lang]}</span>
            <a href={`mailto:${business.email}`} className="link-underline w-fit hover:text-ink">
              {business.email}
            </a>
            <a href={`tel:${business.phone}`} dir="ltr" className="link-underline w-fit hover:text-ink">
              {business.phoneDisplay}
            </a>
            <span className="text-muted">{dict.contact.hours}</span>
          </address>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="shell flex flex-col gap-2 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {business.name}. {dict.footer.rights}
          </p>
          <p>{dict.footer.legal}</p>
        </div>
        <p className="shell border-t border-line pb-24 pt-5 text-center text-sm sm:pb-5 font-medium text-ink">
          © {year} · {dict.footer.credit}
        </p>
      </div>
    </footer>
  )
}
