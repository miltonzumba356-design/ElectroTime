import { useEffect, useRef, useState } from 'react'
import { Loop } from './media'

const steps = [
  { src: 'faltas', title: 'Reveja as faltas', text: 'O mês já vem preenchido a partir do ponto. Confirme e finalize a folha.' },
  { src: 'enviado', title: 'Envie ao Primavera', text: 'As faltas seguem para o ERP com os códigos que a sua empresa já usa.' },
  { src: 'folha', title: 'Ou processe aqui', text: 'Horas extra, faltas, INSS e IRT calculados para cada colaborador.' },
  { src: 'recibo', title: 'Entregue o recibo', text: 'Veja cada recibo antes de fechar. Depois, chega à app do colaborador.' },
]

/* Cantos do monitor no vídeo (1920 × 1080): sup. esq., sup. dir., inf. dir., inf. esq. */
const VIDEO_WIDTH = 1920
const corners = [[821, 105], [1721, 83], [1699, 663], [819, 609]]
/* Tamanho do ecrã antes de receber a perspetiva; igual a .monitor em site.css */
const SCREEN = [1600, 900]

/** Matriz que leva o retângulo do ecrã até aos quatro cantos do monitor. */
function perspective() {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = corners
  const [w, h] = SCREEN
  const dx1 = x1 - x2, dx2 = x3 - x2, sx = x0 - x1 + x2 - x3
  const dy1 = y1 - y2, dy2 = y3 - y2, sy = y0 - y1 + y2 - y3
  const det = dx1 * dy2 - dx2 * dy1
  const g = (sx * dy2 - dx2 * sy) / det
  const k = (dx1 * sy - sx * dy1) / det
  const a = x1 - x0 + g * x1, b = x3 - x0 + k * x3
  const d = y1 - y0 + g * y1, e = y3 - y0 + k * y3
  return `matrix3d(${[a / w, d / w, 0, g / w, b / h, e / h, 0, k / h, 0, 0, 1, 0, x0, y0, 0, 1].join(',')})`
}
const onMonitor = perspective()

/** Fecho do mês: o vídeo do escritório corre sempre; o ecrã do monitor muda com a rolagem. */
export function MonthEnd() {
  const [active, setActive] = useState(0)
  const [scale, setScale] = useState(1)
  const section = useRef<HTMLElement>(null)
  const scene = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / VIDEO_WIDTH))
    observer.observe(scene.current!)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const { top, height } = section.current!.getBoundingClientRect()
      const progress = -top / (height - window.innerHeight)
      setActive(Math.min(steps.length - 1, Math.max(0, Math.floor(progress * steps.length))))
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

  const goTo = (index: number) => {
    const { top, height } = section.current!.getBoundingClientRect()
    window.scrollTo({ top: window.scrollY + top + (height - window.innerHeight) * ((index + 0.5) / steps.length) })
  }

  return (
    <section ref={section} className="month band-navy" data-minutes={1020} data-place="Fecho do mês">
      <div className="month-view">
        <div className="month-scene" ref={scene}>
          <Loop name="office-monitor" label="Colaboradora a trabalhar ao computador com o ElectroTime" />
          <div className="monitor" style={{ transform: `scale(${scale}) ${onMonitor}` }}>
            <div className="monitor-track" style={{ transform: `translateX(${-active * 100}%)` }}>
              {steps.map((s, i) => (
                <img key={s.src} src={`/media/screens/${s.src}.webp`} alt={`Ecrã do ElectroTime: ${s.title}`} aria-hidden={i !== active} width={2000} height={1125} />
              ))}
            </div>
          </div>
        </div>
        <div className="month-copy">
          <span className="chapter-time">Dia 30</span>
          <h2>O mês fecha-se{' '}<br /><em>quase sozinho.</em></h2>
          <p className="month-lead">Ninguém volta a passar folhas de ponto para o Excel. O que foi marcado à porta chega ao processamento salarial.</p>
          <ol className="month-steps">
            {steps.map((s, i) => (
              <li key={s.src} className={i === active ? 'on' : i < active ? 'before' : ''}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="month-nav" role="group" aria-label="Passos do fecho do mês">
            {steps.map((s, i) => <button key={s.src} aria-label={s.title} aria-pressed={i === active} onClick={() => goTo(i)} />)}
          </div>
        </div>
      </div>
    </section>
  )
}
