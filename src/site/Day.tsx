import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { ArrowRight, MousePointer2, Pause, Play } from 'lucide-react'
import { Phone, Screen, Window } from './media'

function Chapter({ time, title, children, center = false }: { time: string; title: ReactNode; children: ReactNode; center?: boolean }) {
  return (
    <div className={center ? 'chapter chapter-center' : 'chapter'}>
      <span className="chapter-time">{time}</span>
      <h2>{title}</h2>
      <p>{children}</p>
    </div>
  )
}

/* 08:14 — portátil a usar o sistema sozinho, sobre os ecrãs reais */
const STEP_MS = 4200

const demo = [
  { src: 'ponto-a', title: 'Veja logo quem falta', text: '19 pessoas dentro, 3 por chegar. Não precisa de ligar a ninguém para saber.', x: 61, y: 46.6, target: { label: 'Escolher Carla Manuel', w: 16.4, h: 9.4 } },
  { src: 'ponto-b', title: 'Resolva em dois toques', text: 'A Carla chegou sem telemóvel. O supervisor abre a ficha dela e regista a entrada.', x: 77.4, y: 62, target: { label: 'Registar entrada', w: 11.6, h: 11 } },
  { src: 'ponto-c', title: 'Fique com a hora certa', text: 'Entrou às 08:14 e já são 20 dentro. Nada para passar a limpo no fim do dia.', x: 88, y: 77 },
  { src: 'painel', title: 'Feche o mês com tudo feito', text: 'Cada marcação entra no painel, com atrasos, faltas e assiduidade já calculados.', x: 78, y: 45 },
]

export function ClockIn({ onPlay }: { onPlay: () => void }) {
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [visible, setVisible] = useState(false)
  const stage = useRef<HTMLDivElement>(null)
  const current = demo[step]
  const running = playing && visible

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.35 })
    observer.observe(stage.current!)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!running) return
    const timer = setTimeout(() => setStep((step + 1) % demo.length), STEP_MS)
    return () => clearTimeout(timer)
  }, [running, step])

  const goTo = (next: number) => { setPlaying(false); setStep(next) }

  return (
    <section className="band band-blue section" data-minutes={494} data-place="Ponto">
      <div className="wrap wrap-wide">
        <Chapter time="08:14" title={<>A esta hora,{' '}<br /><em>já sabe quem falta.</em></>} center>
          Sem telefonemas e sem folha à porta. Veja o ElectroTime a ser usado numa manhã normal, numa empresa com 24 pessoas.
        </Chapter>
        <div className={running ? 'demo running' : 'demo'}>
          <div className="laptop">
            <div className="laptop-lid">
              <div className="laptop-view" ref={stage}>
                <div className="try-stage">
                  {demo.map((d, i) => (
                    <div key={d.src} className={i === step ? 'layer on' : 'layer'} aria-hidden={i !== step}>
                      <Screen src={d.src} alt={`ElectroTime em uso: ${d.title}`} />
                    </div>
                  ))}
                  {current.target && (
                    <button
                      key={step}
                      className="hotspot"
                      aria-label={current.target.label}
                      onClick={() => goTo(step + 1)}
                      style={{ left: `${current.x}%`, top: `${current.y}%`, width: `${current.target.w}%`, height: `${current.target.h}%` }}
                    />
                  )}
                  <span className="cursor" aria-hidden="true" style={{ left: `${current.x}%`, top: `${current.y}%` }}>
                    {running && current.target && <i key={step} />}
                    <MousePointer2 size={26} fill="#0b1b3a" stroke="#fff" strokeWidth={1.6} />
                  </span>
                </div>
              </div>
            </div>
            <div className="laptop-base" />
          </div>
          <div className="demo-side">
            <ol>
              {demo.map((d, i) => (
                <li key={d.src}>
                  <button aria-pressed={i === step} onClick={() => goTo(i)}>
                    <i className="demo-number" aria-hidden="true">{i + 1}</i>
                    <strong>{d.title}</strong>
                    <span>{d.text}</span>
                    <b className="demo-bar" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ol>
            <button className="demo-toggle" onClick={() => setPlaying(!playing)}>
              {playing ? <><Pause size={15} fill="currentColor" /> Parar demonstração</> : <><Play size={15} fill="currentColor" /> Continuar demonstração</>}
            </button>
          </div>
        </div>
        <div className="demo-close">
          <p><strong>Amanhã pode ser a sua equipa neste ecrã.</strong> Tem 30 dias de teste gratuito, com a nossa ajuda para começar.</p>
          <div className="actions">
            <a href="/cadastro-empresa" className="btn btn-accent">Cadastrar empresa <ArrowRight size={18} /></a>
            <button className="btn btn-white" onClick={onPlay}><Play size={16} fill="currentColor" /> Ver o filme</button>
          </div>
        </div>
      </div>
    </section>
  )
}

/* 08:30 — geofencing */
const zoneSteps = [
  { src: 'zona-raio', title: 'Marque o local', text: 'Escreva a morada, confirme o ponto no mapa e escolha o raio autorizado.' },
  { src: 'zona-ativa', title: 'A zona fica ativa', text: 'A partir daí, cada marcação móvel é comparada com o local de trabalho.' },
  { src: 'autorizada', title: 'Decida as exceções', text: 'Quem marca fora da zona explica porquê. O supervisor autoriza ou rejeita.' },
]

export function Field({ onPlay }: { onPlay: () => void }) {
  const [step, setStep] = useState(0)

  return (
    <section className="wrap section split" data-minutes={510} data-place="No terreno">
      <div className="phone-stage">
        {zoneSteps.map((s, i) => (
          <div key={s.src} className={i === step ? 'layer on' : 'layer'} aria-hidden={i !== step}>
            <Phone src={s.src} alt={`Ecrã de geofencing: ${s.title}`} />
          </div>
        ))}
      </div>
      <div>
        <Chapter time="08:30" title={<>Longe da sede,{' '}<br /><em>dentro da zona.</em></>}>
          Técnicos, vendedores e obras marcam no telemóvel. Você define onde essa marcação é válida.
        </Chapter>
        <ol className="steps">
          {zoneSteps.map((s, i) => (
            <li key={s.src}>
              <button aria-pressed={i === step} onClick={() => setStep(i)}>
                <strong>{s.title}</strong>
                <span>{s.text}</span>
              </button>
            </li>
          ))}
        </ol>
        <button className="link" onClick={onPlay}>Ver o geofencing a funcionar <ArrowRight size={17} /></button>
      </div>
    </section>
  )
}

/* 10:00 — gestão */
const views = [
  { src: 'painel', tab: 'Painel', text: 'Assiduidade, atrasos e faltas do mês, por dia e por departamento.' },
  { src: 'semanal', tab: 'Semana', text: 'A hora de entrada e de saída de cada pessoa, dia a dia.' },
  { src: 'mensal', tab: 'Mês', text: 'O mês inteiro numa grelha, pronto a exportar para Excel.' },
  { src: 'calendario', tab: 'Pessoa', text: 'O histórico de um colaborador, com atrasos e horas trabalhadas.' },
  { src: 'leitores', tab: 'Leitores', text: 'Todos os leitores ligados e a hora da última leitura.' },
]

export function Manage() {
  const [view, setView] = useState(0)

  return (
    <section className="band band-mist section manage" data-minutes={600} data-place="Gestão">
      <div className="wrap">
        <Chapter time="10:00" title={<>A manhã inteira{' '}<br /><em>num ecrã.</em></>} center>
          Enquanto a equipa trabalha, o sistema já separou quem chegou a horas, quem se atrasou e quem faltou.
        </Chapter>
        <div className="tabs" role="group" aria-label="Vistas do sistema">
          {views.map((v, i) => <button key={v.src} aria-pressed={i === view} onClick={() => setView(i)}>{v.tab}</button>)}
        </div>
        <Window><Screen key={views[view].src} src={views[view].src} alt={`Ecrã ${views[view].tab}: ${views[view].text}`} /></Window>
        <p className="caption" aria-live="polite">{views[view].text}</p>
      </div>
    </section>
  )
}

/* 13:00 — app do colaborador */
const phones = [
  { src: 'escala', title: 'A minha escala', text: 'Turnos da semana e tarefas do dia.' },
  { src: 'ferias', title: 'As minhas férias', text: 'Dias disponíveis e pedidos em curso.' },
  { src: 'recibos', title: 'Os meus recibos', text: 'Cada mês, pronto a descarregar.' },
]

export function Employee() {
  return (
    <section className="wrap section" data-minutes={780} data-place="Colaborador">
      <Chapter time="13:00" title={<>Menos perguntas{' '}<br /><em>à porta do RH.</em></>}>
        «Quantos dias de férias tenho?» «Onde está o meu recibo?» A resposta está no telemóvel de cada colaborador.
      </Chapter>
      <div className="phones">
        {phones.map((p) => (
          <figure key={p.src}>
            <div className="phone-card"><Phone src={p.src} alt={`App ElectroTime: ${p.title}`} /></div>
            <figcaption><strong>{p.title}</strong>{p.text}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
