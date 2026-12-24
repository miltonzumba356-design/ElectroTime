import { useEffect, useState } from 'react'
import { ArrowRight, CalendarCheck, Check, ChevronLeft, ChevronRight, Play, Rocket, ScanFace, ShieldCheck, Users } from 'lucide-react'
import { BioScene, CardReader, Device, FaceTerminal, FingerReader } from './Art'
import { CutoutVideo } from './CutoutVideo'

const slides = [
  {
    lead: 'O seu assistente de',
    title: 'gestão de tempo',
    text: 'Controle ponto, férias e assiduidade da sua equipa, de qualquer lugar, em qualquer dispositivo.',
  },
  {
    lead: 'Um toque no leitor e',
    title: 'está marcado',
    text: 'Impressão digital, rosto, cartão ou PIN. A hora certa entra logo no sistema, com o nome certo.',
  },
]

/** A mão desce, toca no leitor e a faixa confirma a hora. O ritmo está em site.css (--press). */
function Press() {
  return (
    <>
      <div className="press" role="img" aria-label="Mão de um colaborador a marcar o ponto num leitor de impressão digital">
        <img className="press-sensor" src="/media/cutouts/sensor.webp" alt="" width={1410} height={882} />
        <i className="press-glow" />
        <img className="press-hand" src="/media/cutouts/mao.webp" alt="" width={1410} height={882} />
      </div>
      <div className="opening-stripe stripe-press" aria-hidden="true">
        <span className="press-wait"><i />A ler impressão digital</span>
        <span className="press-done"><b><Check size={24} strokeWidth={3} /></b>Entrada registada, 08:14</span>
      </div>
    </>
  )
}

export function Opening() {
  const [index, setIndex] = useState(0)
  const slide = slides[index]
  // Alterna sozinha até a pessoa usar as setas; espera enquanto o rato ou o foco estão em cima
  const [auto, setAuto] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [held, setHeld] = useState(false)
  const move = () => { setAuto(false); setIndex((index + 1) % slides.length) }

  useEffect(() => {
    if (!auto || held) return
    const timer = setTimeout(() => setIndex((index + 1) % slides.length), index === 0 ? 8000 : 11000)
    return () => clearTimeout(timer)
  }, [auto, held, index])

  return (
    <section id="inicio" className="opening" data-minutes={460} data-place="Antes de abrir">
      <BioScene />
      {index === 0 ? (
        <>
          <span className="opening-stripe" aria-hidden="true" />
          <p className="opening-side" aria-hidden="true"><span>Sempre</span> a horas</p>
          <CutoutVideo
            name="engenheira"
            className="opening-figure"
            alt="Engenheira de capacete e colete a usar um tablet"
            width={580}
            height={678}
          />
        </>
      ) : <Press />}
      <div
        className="opening-circle"
        aria-live={auto ? 'off' : 'polite'}
        onMouseEnter={() => setHeld(true)}
        onMouseLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)}
        onBlur={() => setHeld(false)}
      >
        <h1><span>{slide.lead}</span> {slide.title}</h1>
        <p>{slide.text}</p>
        <a href="/cadastro-empresa" className="btn btn-accent">Cadastrar empresa</a>
      </div>
      <button className="arrow opening-prev" aria-label="Destaque anterior" onClick={move}><ChevronLeft /></button>
      <button className="arrow opening-next" aria-label="Destaque seguinte" onClick={move}><ChevronRight /></button>
    </section>
  )
}

export function Mission() {
  return <p className="mission">A equipa trabalha. O ElectroTime <strong>conta as horas.</strong></p>
}

const ways = [
  { image: 'photos/fingerprint.webp', kind: 'Na empresa', title: 'Leitor biométrico', text: 'Hikvision e ZKTeco' },
  { image: 'loops/mosaico-praca.jpg', kind: 'Na rua', title: 'Telemóvel', text: 'Com a localização' },
  { image: 'photos/turnstiles.webp', kind: 'Na passagem', title: 'Várias entradas', text: 'Uma só lista' },
  { image: 'photos/manager.webp', kind: 'Na equipa', title: 'Supervisor', text: 'Por quem não marcou' },
]

export function Ways() {
  return (
    <section id="dia" className="wrap wrap-wide ways" aria-label="Formas de marcar o ponto" data-minutes={465} data-place="A equipa chega">
      {ways.map((w) => (
        <article key={w.title} className="way">
          <img src={`/media/${w.image}`} alt="" loading="lazy" />
          <div><span>{w.kind}</span><h3>{w.title}</h3><span>{w.text}</span></div>
        </article>
      ))}
    </section>
  )
}

export function About({ onPlay }: { onPlay: () => void }) {
  return (
    <section className="wrap wrap-wide about">
      <button className="about-film" onClick={onPlay} aria-label="Ver o filme Conheça o ElectroTime">
        <img src="/media/loops/escritorio-headset.jpg" alt="" loading="lazy" />
        <span className="about-play"><Play size={30} fill="currentColor" /></span>
      </button>
      <div className="intro-copy">
        <p className="kicker">Conheça o ElectroTime</p>
        <h2>Uma forma mais inteligente de gerir a <em>sua equipa.</em></h2>
        <p>O dia começa em sítios diferentes: no escritório, no armazém, na obra. A marcação vai sempre parar ao mesmo lugar.</p>
        <p>A partir daí, as faltas, as férias e os salários deixam de depender de folhas de papel.</p>
        <button className="btn btn-dark" onClick={onPlay}>Ver o filme <ChevronRight size={18} /></button>
      </div>
    </section>
  )
}

const devices = [
  { title: 'Impressão digital', text: 'Um dedo no sensor e a hora fica registada.', box: '-8 -8 276 226', art: <FingerReader /> },
  { title: 'Rosto', text: 'Basta olhar para o terminal, sem tocar.', box: '-8 -8 166 306', art: <FaceTerminal /> },
  { title: 'Cartão ou PIN', text: 'Para quem prefere aproximar ou digitar.', box: '-8 -8 284 256', art: <CardReader /> },
]

export function Biometrics() {
  return (
    <section id="biometria" className="wrap wrap-wide section biometrics">
      <div className="intro-copy">
        <p className="kicker">Biometria</p>
        <h2>Cada um marca <em>à sua maneira.</em></h2>
        <p>O ElectroTime trabalha com leitores Hikvision e ZKTeco. Pode juntar vários, em locais diferentes, e ver todas as leituras na mesma lista.</p>
        <div className="actions">
          <a href="#contacto" className="btn btn-dark">Pedir demonstração <ChevronRight size={18} /></a>
          <a href="#leitores" className="btn btn-accent">Já tenho leitores</a>
        </div>
      </div>
      <div className="devices">
        {devices.map((d) => (
          <figure key={d.title}>
            <div className="device-circle"><Device box={d.box}>{d.art}</Device></div>
            <figcaption><h3>{d.title}</h3>{d.text}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

const facts = [
  { icon: CalendarCheck, label: 'Teste gratuito', value: '30 dias' },
  { icon: Rocket, label: 'Pronto a usar', value: 'Menos de 48 horas' },
  { icon: ScanFace, label: 'Leitores', value: 'Hikvision e ZKTeco' },
  { icon: Users, label: 'Para empresas', value: 'Desde 5 pessoas' },
]

export function Facts() {
  return (
    <section className="facts" aria-label="O essencial">
      <dl>
        {facts.map(({ icon: Icon, label, value }) => (
          <div key={label}><Icon size={44} strokeWidth={1.3} aria-hidden="true" /><dt>{label}</dt><dd>{value}</dd></div>
        ))}
      </dl>
      <a href="/cadastro-empresa" aria-label="Cadastrar empresa"><ArrowRight size={24} /></a>
    </section>
  )
}

export function Readers() {
  return (
    <section id="leitores" className="wrap wrap-wide readers">
      <svg className="readers-art" viewBox="-4 -4 268 218" aria-hidden="true"><FingerReader /></svg>
      <span className="readers-stripe" aria-hidden="true" />
      <div className="intro-copy">
        <p className="kicker">Leitores compatíveis</p>
        <h2>Já tem leitores?{' '}<br /><em>Ligue-os ao ElectroTime.</em></h2>
        <p>Trabalhamos com leitores Hikvision e ZKTeco. Diga‑nos que modelo tem na empresa e confirmamos a ligação consigo.</p>
        <div className="actions">
          <a href="#contacto" className="btn btn-dark">Confirmar o meu leitor <ArrowRight size={18} /></a>
          <a href="#biometria" className="btn btn-white">Ver formas de marcar</a>
        </div>
      </div>
      <div className="readers-photos">
        <div className="reader reader-main"><img src="/media/readers/hikvision.webp" alt="Leitor de impressão digital Hikvision, com ecrã e teclado" width={434} height={458} loading="lazy" /></div>
        <div className="reader reader-family"><img src="/media/readers/zkteco-familia.webp" alt="Vários modelos de leitores ZKTeco" width={308} height={162} loading="lazy" /></div>
        <div className="reader reader-second"><img src="/media/readers/zkteco-iclock.webp" alt="Leitor ZKTeco iClock 260" width={391} height={309} loading="lazy" /></div>
        <p className="readers-chip"><span><ShieldCheck size={24} aria-hidden="true" /></span><strong>Hikvision e ZKTeco</strong>Marcas compatíveis</p>
      </div>
    </section>
  )
}
