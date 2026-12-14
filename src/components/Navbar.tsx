import { useEffect, useState } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { Menu, MessageCircle, X } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'
import { LangSwitcher } from '@/components/LangSwitcher'
import { Logo } from '@/components/Logo'
import { ThemeToggle } from '@/components/ThemeToggle'
import { whatsappLink } from '@/content/site'
import { useLang, type Dictionary } from '@/lib/i18n'
import { cn } from '@/lib/utils'

type NavKey = keyof Dictionary['nav']

const links: Array<{ to: string; key: NavKey }> = [
  { to: '/', key: 'home' },
  { to: '/services', key: 'services' },
  { to: '/about', key: 'about' },
  { to: '/gallery', key: 'gallery' },
  { to: '/contact', key: 'contact' },
]

export function Navbar() {
  const { dict, lang } = useLang()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      'text-sm transition-colors',
      isActive ? 'text-ink font-medium' : 'text-muted hover:text-ink',
    )

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b bg-canvas/85 backdrop-blur-md transition-shadow',
        scrolled ? 'border-line shadow-[0_1px_0_0_var(--line)]' : 'border-transparent',
      )}
    >
      <div className="shell flex h-16 items-center justify-between gap-4 md:h-20">
        <Logo />

        <nav aria-label={dict.nav.home} className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'} className={linkClass}>
              {dict.nav[link.key]}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LangSwitcher className="hidden sm:inline-flex" />
          <ThemeToggle />
          <a
            href={whatsappLink(lang)}
            target="_blank"
            rel="noreferrer noopener"
            className="ms-1 hidden h-10 items-center gap-2 rounded-full bg-brand px-4 text-sm font-medium text-canvas transition-opacity hover:opacity-90 lg:inline-flex"
          >
            <MessageCircle aria-hidden="true" className="size-4" />
            {dict.actions.whatsapp}
          </a>

          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                aria-label={dict.nav.menu}
                className="inline-flex size-10 items-center justify-center rounded-full border border-line md:hidden"
              >
                <Menu aria-hidden="true" className="size-5" />
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/40 backdrop-blur-sm data-[state=open]:animate-in" />
              <Dialog.Content className="fixed inset-y-0 end-0 z-50 flex w-[min(20rem,85vw)] flex-col gap-6 border-s border-line bg-canvas p-6 shadow-2xl">
                <div className="flex items-center justify-between">
                  <Dialog.Title className="font-display text-lg">{dict.nav.menu}</Dialog.Title>
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label={dict.nav.close}
                      className="inline-flex size-9 items-center justify-center rounded-full border border-line"
                    >
                      <X aria-hidden="true" className="size-4" />
                    </button>
                  </Dialog.Close>
                </div>

                <nav aria-label={dict.nav.menu} className="flex flex-col gap-1">
                  {links.map((link) => (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      end={link.to === '/'}
                      className={({ isActive }) =>
                        cn(
                          'rounded-xl px-3 py-3 text-base transition-colors',
                          isActive ? 'bg-surface font-medium text-ink' : 'text-muted hover:bg-surface',
                        )
                      }
                    >
                      {dict.nav[link.key]}
                    </NavLink>
                  ))}
                </nav>

                <div className="mt-auto flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-3">
                    <LangSwitcher />
                    <ThemeToggle />
                  </div>
                  <a
                    href={whatsappLink(lang)}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-brand text-sm font-medium text-canvas"
                  >
                    <MessageCircle aria-hidden="true" className="size-4" />
                    {dict.actions.whatsapp}
                  </a>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  )
}
