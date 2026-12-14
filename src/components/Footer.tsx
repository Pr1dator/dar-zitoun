import { Link } from 'react-router-dom'
import { Logo } from '@/components/Logo'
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

  return (
    <footer className="mt-24 border-t border-line bg-surface">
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
                <Link to={link.to} className="text-ink/80 transition-colors hover:text-ink">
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
      </div>
    </footer>
  )
}
