import { useState } from 'react'
import { Leaf } from 'lucide-react'
import { cn } from '@/lib/utils'

type PhotoProps = {
  src: string
  alt: string
  className?: string
  imgClassName?: string
  priority?: boolean
  sizes?: string
  onClick?: never
}

/**
 * Lazy image with a graceful placeholder: the layout never collapses when a
 * photo is missing or fails to load.
 */
export function Photo({ src, alt, className, imgClassName, priority = false, sizes }: PhotoProps) {
  const [failed, setFailed] = useState(false)

  return (
    <div className={cn('relative overflow-hidden bg-sand/50 dark:bg-white/5', className)}>
      {failed ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-sand/70 via-cream to-accent-soft p-4 text-center dark:from-white/10 dark:via-white/5 dark:to-transparent">
          <Leaf aria-hidden="true" className="size-6 text-brand/70" />
          <span className="max-w-[24ch] text-xs leading-snug text-muted">{alt}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          sizes={sizes}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          onError={() => setFailed(true)}
          className={cn('h-full w-full object-cover', imgClassName)}
        />
      )}
    </div>
  )
}
