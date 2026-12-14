import { useLang, type Lang } from '@/lib/i18n'
import { cn } from '@/lib/utils'

const options: Array<{ value: Lang; label: string }> = [
  { value: 'fr', label: 'FR' },
  { value: 'ar', label: 'ع' },
]

export function LangSwitcher({ className }: { className?: string }) {
  const { lang, setLang, dict } = useLang()

  return (
    <div
      role="group"
      aria-label={dict.ui.language}
      className={cn('inline-flex items-center rounded-full border border-line p-0.5', className)}
    >
      {options.map((option) => {
        const active = option.value === lang
        return (
          <button
            key={option.value}
            type="button"
            lang={option.value}
            onClick={() => setLang(option.value)}
            aria-pressed={active}
            aria-label={option.value === 'fr' ? dict.ui.french : dict.ui.arabic}
            className={cn(
              'min-w-9 rounded-full px-2.5 py-1.5 text-xs font-semibold transition-colors',
              active ? 'bg-ink text-canvas' : 'text-muted hover:text-ink',
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
