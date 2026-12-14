import { Link } from 'react-router-dom'
import { useLang } from '@/lib/i18n'
import { cn } from '@/lib/utils'

export function Logo({ className }: { className?: string }) {
  const { lang } = useLang()

  return (
    <Link
      to="/"
      className={cn('group inline-flex items-center gap-2.5 text-ink', className)}
      aria-label={lang === 'ar' ? 'دار الزيتون' : 'Dar Zitoun'}
    >
      <svg viewBox="0 0 40 40" aria-hidden="true" className="size-9 shrink-0">
        <circle cx="20" cy="20" r="19" fill="currentColor" opacity="0.08" />
        <path d="M20 9c5.6 0 9.9 4.3 10.5 9.9-1.9 5.6-5.6 8.7-10.5 11.1-4.9-2.4-8.6-5.5-10.5-11.1C10.1 13.3 14.4 9 20 9Z" fill="currentColor" opacity="0.16" />
        <path d="M20 30V14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M20 21c-3.2 0-5.6-1.9-6.2-5 3.1-.7 5.6 1.2 6.2 5Z" fill="currentColor" />
        <path d="M20 24c3.2 0 5.6-1.9 6.2-5-3.1-.7-5.6 1.2-6.2 5Z" fill="var(--accent)" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg tracking-tight">{lang === 'ar' ? 'دار الزيتون' : 'Dar Zitoun'}</span>
        <span className="mt-1 text-[0.6rem] uppercase tracking-[0.2em] text-muted">
          {lang === 'ar' ? 'سيدي بوسعيد' : 'Sidi Bou Saïd'}
        </span>
      </span>
    </Link>
  )
}
