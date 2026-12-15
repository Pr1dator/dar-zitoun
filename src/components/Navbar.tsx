import { useEffect, useState } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { AnimatePresence, motion, type Variants } from 'framer-motion'
import { Menu, MessageCircle, X } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'
import { LangSwitcher } from '@/components/LangSwitcher'
import { Logo } from '@/components/Logo'
import { MotionToggle } from '@/components/MotionToggle'
import { ThemeToggle } from '@/components/ThemeToggle'
import { whatsappLink } from '@/content/site'
import { useLang, type Dictionary } from '@/lib/i18n'
import { useReducedMotion } from '@/lib/motion'
import { cn } from '@/lib/utils'

type NavKey = keyof Dictionary['nav']

const links: Array<{ to: string; key: NavKey }> = [
  { to: '/', key: 'home' },
  { to: '/services', key: 'services' },
  { to: '/about', key: 'about' },
  { to: '/gallery', key: 'gallery' },
  { to: '/contact', key: 'contact' },
]

const EASE = [0.16, 1, 0.3, 1] as const

const barVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
}

const dropIn: Variants = {
  hidden: { opacity: 0, y: -18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
}

export function Navbar() {
  const { dict, lang, dir } = useLang()
  const reduce = useReducedMotion()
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

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b bg-canvas/85 backdrop-blur-md transition-[border-color,box-shadow] duration-300',
        scrolled ? 'border-line shadow-[0_1px_0_0_var(--line)]' : 'border-transparent',
      )}
    >
      <motion.div
        variants={barVariants}
        initial={reduce ? false : 'hidden'}
        animate="visible"
        className="shell flex h-16 items-center justify-between gap-4 md:h-20"
      >
        <motion.div variants={dropIn}>
          <Logo />
        </motion.div>

        <nav aria-label={dict.nav.home} className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <motion.div key={link.to} variants={dropIn}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'group relative inline-block py-1 text-sm transition-colors',
                    isActive ? 'font-medium text-ink' : 'text-muted hover:text-ink',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {dict.nav[link.key]}
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-x-0 -bottom-0.5 h-px bg-accent"
                        transition={{ duration: 0.4, ease: EASE }}
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-ink/40 transition-transform duration-300 group-hover:scale-x-100 rtl:origin-right"
                      />
                    )}
                  </>
                )}
              </NavLink>
            </motion.div>
          ))}
        </nav>

        <motion.div variants={dropIn} className="flex items-center gap-2">
          <LangSwitcher className="hidden sm:inline-flex" />
          <ThemeToggle />
          <MotionToggle />
          <a
            href={whatsappLink(lang)}
            target="_blank"
            rel="noreferrer noopener"
            className="group ms-1 hidden h-10 items-center gap-2 rounded-full bg-brand px-4 text-sm font-medium text-canvas transition-opacity hover:opacity-90 lg:inline-flex"
          >
            <MessageCircle
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:-rotate-12"
            />
            {dict.actions.whatsapp}
          </a>

          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                aria-label={dict.nav.menu}
                aria-expanded={open}
                className="inline-flex size-10 items-center justify-center rounded-full border border-line transition-colors hover:bg-surface md:hidden"
              >
                <Menu aria-hidden="true" className="size-5" />
              </button>
            </Dialog.Trigger>
            <AnimatePresence>
              {open ? (
                <Dialog.Portal forceMount>
                  <Dialog.Overlay asChild forceMount>
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="fixed inset-0 z-50 bg-ink/40 backdrop-blur-sm"
                    />
                  </Dialog.Overlay>
                  <Dialog.Content asChild forceMount>
                    <motion.div
                      initial={reduce ? false : { x: dir === 'rtl' ? '-100%' : '100%' }}
                      animate={{ x: 0 }}
                      exit={reduce ? undefined : { x: dir === 'rtl' ? '-100%' : '100%' }}
                      transition={{ duration: 0.4, ease: EASE }}
                      className="fixed inset-y-0 end-0 z-50 flex w-[min(20rem,85vw)] flex-col gap-6 border-s border-line bg-canvas p-6 shadow-2xl"
                    >
                      <div className="flex items-center justify-between">
                        <Dialog.Title className="font-display text-lg">{dict.nav.menu}</Dialog.Title>
                        <Dialog.Description className="sr-only">{dict.footer.explore}</Dialog.Description>
                        <Dialog.Close asChild>
                          <button
                            type="button"
                            aria-label={dict.nav.close}
                            className="inline-flex size-9 items-center justify-center rounded-full border border-line transition-colors hover:bg-surface"
                          >
                            <X aria-hidden="true" className="size-4" />
                          </button>
                        </Dialog.Close>
                      </div>

                      <nav aria-label={dict.nav.menu} className="flex flex-col gap-1">
                        {links.map((link, index) => (
                          <motion.div
                            key={link.to}
                            initial={reduce ? false : { opacity: 0, x: 18 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.08 + index * 0.05, duration: 0.4, ease: EASE }}
                          >
                            <NavLink
                              to={link.to}
                              end={link.to === '/'}
                              className={({ isActive }) =>
                                cn(
                                  'block rounded-xl px-3 py-3 text-base transition-colors',
                                  isActive ? 'bg-surface font-medium text-ink' : 'text-muted hover:bg-surface',
                                )
                              }
                            >
                              {dict.nav[link.key]}
                            </NavLink>
                          </motion.div>
                        ))}
                      </nav>

                      <div className="mt-auto flex flex-col gap-3">
                        <div className="flex items-center justify-between gap-3">
                          <LangSwitcher />
                          <ThemeToggle />
                          <MotionToggle />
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
                    </motion.div>
                  </Dialog.Content>
                </Dialog.Portal>
              ) : null}
            </AnimatePresence>
          </Dialog.Root>
        </motion.div>
      </motion.div>
    </header>
  )
}
