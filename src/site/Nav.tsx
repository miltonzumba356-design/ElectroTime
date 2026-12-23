import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  ['Um dia de trabalho', '#dia'],
  ['Biometria', '#biometria'],
  ['Filmes', '#filmes'],
  ['Perguntas', '#perguntas'],
]

const pad = (n: number) => String(n).padStart(2, '0')

/** Relógio que avança com a leitura: interpola entre as horas (data-minutes) das secções. */
function DayClock() {
  const hour = useRef<SVGLineElement>(null)
  const minute = useRef<SVGLineElement>(null)
  const time = useRef<HTMLSpanElement>(null)
  const place = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const stops = [...document.querySelectorAll<HTMLElement>('[data-minutes]')]
      if (!stops.length) return
      const line = 120
      const tops = stops.map((el) => el.getBoundingClientRect().top - line)
      let i = 0
      while (i < stops.length - 1 && tops[i + 1] <= 0) i++
      const from = Number(stops[i].dataset.minutes)
      const to = Number(stops[i + 1]?.dataset.minutes ?? from)
      const span = i < stops.length - 1 ? tops[i + 1] - tops[i] : 1
      const progress = Math.min(1, Math.max(0, -tops[i] / span))
      const now = Math.round(from + (to - from) * progress)
      time.current!.textContent = `${pad(Math.floor(now / 60))}:${pad(now % 60)}`
      place.current!.textContent = stops[i].dataset.place ?? ''
      hour.current!.setAttribute('transform', `rotate(${now / 2} 16 16)`)
      minute.current!.setAttribute('transform', `rotate(${now * 6} 16 16)`)
    }
    const request = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
    }
  }, [])

  return (
    <div className="clock" aria-hidden="true">
      <svg viewBox="0 0 32 32" width="30" height="30">
        <path d="M2.5 16a13.5 13.5 0 0 1 27 0" className="clock-top" pathLength={40} />
        <path d="M29.5 16a13.5 13.5 0 0 1-27 0" className="clock-bottom" pathLength={40} />
        <line ref={hour} x1="16" y1="16" x2="16" y2="10" className="clock-hour" />
        <line ref={minute} x1="16" y1="16" x2="16" y2="7" className="clock-minute" />
      </svg>
      <span ref={time} className="clock-time">07:40</span>
      <span ref={place} className="clock-place" />
    </div>
  )
}

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="nav">
      <div className="nav-row">
        <a href="/" className="nav-logo"><img src="/media/brand/logo.png" alt="ElectroTime" width={802} height={169} /></a>
        <div className="nav-pill">
          <DayClock />
          <nav className="nav-links" aria-label="Principal">
            {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          </nav>
        </div>
        <div className="nav-actions">
          <a href="/app/#/login" className="nav-login">Entrar</a>
          <a href="/cadastro-empresa" className="btn btn-dark btn-small">Cadastrar empresa</a>
          <button className="nav-toggle" aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="nav-sheet" aria-label="Menu">
          {[...links, ['Entrar', '/app/#/login'], ['Cadastrar empresa', '/cadastro-empresa']].map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      )}
    </header>
  )
}
