import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'

/** Vídeo curto sem som: só carrega e só toca quando está visível. */
export function Loop({ name, label, className = '' }: { name: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {})
        else video.pause()
      },
      { rootMargin: '120px' },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  return (
    <video
      ref={ref}
      className={className}
      src={`/media/loops/${name}.mp4`}
      poster={`/media/loops/${name}.jpg`}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
    />
  )
}

export function Phone({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="phone">
      <img src={`/media/phones/${src}.webp`} alt={alt} loading="lazy" />
    </div>
  )
}

export function Window({ children }: { children: ReactNode }) {
  return <div className="window">{children}</div>
}

export function Screen({ src, alt, eager = false }: { src: string; alt: string; eager?: boolean }) {
  return (
    <img
      className="screen"
      src={`/media/screens/${src}.webp`}
      alt={alt}
      width={2000}
      height={1125}
      loading={eager ? 'eager' : 'lazy'}
    />
  )
}
