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
}

/** `/images/x.jpg` -> `/images/x.webp`, so the browser gets the light file first. */
function toWebp(src: string): string {
  return src.replace(/\.(jpe?g|png)$/i, '.webp')
}

/**
 * Lazy image that tries the WebP version first, falls back to the JPEG, then
 * to a labelled placeholder: the layout never collapses on a missing file.
 */
export function Photo({ src, alt, className, imgClassName, priority = false, sizes }: PhotoProps) {
  const webp = toWebp(src)
  const [current, setCurrent] = useState(webp)
  const [failed, setFailed] = useState(false)

  function handleError() {
    if (current !== src) {
      setCurrent(src)
      return
    }
    setFailed(true)
  }

  return (
    <div className={cn('relative overflow-hidden bg-sand/50 dark:bg-white/5', className)}>
      {failed ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-sand/70 via-cream to-accent-soft p-4 text-center dark:from-white/10 dark:via-white/5 dark:to-transparent">
          <Leaf aria-hidden="true" className="size-6 text-brand/70" />
          <span className="max-w-[24ch] text-xs leading-snug text-muted">{alt}</span>
        </div>
      ) : (
        <img
          src={current}
          alt={alt}
          sizes={sizes}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          onError={handleError}
          className={cn('h-full w-full object-cover', imgClassName)}
        />
      )}
    </div>
  )
}
