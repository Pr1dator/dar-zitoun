import { cn } from '@/lib/utils'

/**
 * Aceternity "Spotlight", reduced to one static radial gradient: no JS, no
 * animation loop, so it costs nothing on mobile or with reduced motion.
 */
export function Spotlight({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 -z-10 overflow-hidden', className)}
    >
      <div
        className="absolute -top-40 start-[10%] h-[34rem] w-[34rem] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, color-mix(in oklab, var(--accent) 26%, transparent) 0%, transparent 68%)',
        }}
      />
      <div
        className="absolute -bottom-52 end-0 h-[26rem] w-[26rem] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, color-mix(in oklab, var(--brand) 22%, transparent) 0%, transparent 70%)',
        }}
      />
    </div>
  )
}
