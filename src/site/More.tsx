import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowRight, Mail, MapPin, Play, Plus, X } from 'lucide-react'
import { films } from './films'
import type { Film } from './films'
import { Loop } from './media'

export function FilmDialog({ film, onClose }: { film: Film; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = ''
      dialog.close()
    }
  }, [])

  return (
    <dialog
      ref={ref}
      className="film-dialog"
      aria-label={film.title}
      onCancel={(e) => { e.preventDefault(); onClose() }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="film-frame">
        <video src={`/media/films/${film.id}.mp4`} poster={`/media/films/${film.id}.jpg`} controls autoPlay playsInline />
        <button onClick={onClose} aria-label="Fechar filme"><X size={22} /></button>
      </div>
    </dialog>
  )
}

export function Films({ onPlay }: { onPlay: (id: string) => void }) {
  return (
    <section id="filmes" className="wrap wrap-wide section">
      <div className="chapter">
        <p className="kicker">Filmes</p>
        <h2>Veja o sistema <em>a trabalhar.</em></h2>
        <p>Cinco filmes curtos, com narração, gravados sobre os ecrãs do ElectroTime.</p>
      </div>
      <div className="films">
        {films.map((film) => (
          <button key={film.id} className="film" onClick={() => onPlay(film.id)}>
            <span className="film-cover">
              <img src={`/media/films/${film.id}.jpg`} alt="" loading="lazy" />
              <span className="film-play"><Play size={18} fill="currentColor" /> {film.length}</span>
            </span>
            <strong>{film.title}</strong>
            <span className="film-text">{film.text}</span>
          </button>
        ))}
      </div>
    </section>
  )
}

const sectors = [
  { name: 'Construção', text: 'Várias obras, equipas que mudam de local e uma zona por estaleiro.', video: 'mosaico-obra' },
  { name: 'Armazém e logística', text: 'Turnos rotativos e noturnos, com leitor à entrada.', photo: 'warehouse' },
  { name: 'Escritório', text: 'Horários individuais, férias e justificações sem papel.', video: 'escritorio-headset' },
  { name: 'Energia e técnica', text: 'Marcação no telemóvel, no local da intervenção.', video: 'engenheira-tablet' },
]

export function Sectors() {
  const [active, setActive] = useState(0)
  return (
    <section className="section sectors-section">
      <div className="wrap">
        <div className="chapter chapter-wide">
          <h2>Uma equipa,{' '}<br /><em>muitos locais de trabalho.</em></h2>
        </div>
      </div>
      <div className="sectors">
        {sectors.map((s, i) => (
          <button key={s.name} className={i === active ? 'sector on' : 'sector'} aria-pressed={i === active} onClick={() => setActive(i)} onMouseEnter={() => setActive(i)}>
            {s.video ? <Loop name={s.video} label="" /> : <img src={`/media/photos/${s.photo}.webp`} alt="" loading="lazy" />}
            <span className="sector-copy"><strong>{s.name}</strong><span>{s.text}</span></span>
          </button>
        ))}
      </div>
    </section>
  )
}

const faqs = [
  ['Quanto tempo demora a começar?', 'A maioria das empresas fica operacional em menos de 48 horas. Ajudamos a importar os colaboradores e a preparar a equipa de RH.'],
  ['Preciso de comprar leitores novos?', 'Depende dos que já tem. O sistema trabalha com leitores Hikvision e ZKTeco. Se preferir começar sem equipamento, a equipa pode marcar no telemóvel.'],
  ['O ElectroTime segue a localização dos colaboradores?', 'Não. A localização é registada no momento da marcação, para comparar com a zona definida. Não há seguimento ao longo do dia.'],
  ['Já uso o Primavera. Tenho de mudar?', 'Não. O ElectroTime lê os colaboradores e as férias do Primavera e envia-lhe as faltas do mês. O processamento salarial pode continuar lá.'],
  ['Funciona com várias sedes ou obras?', 'Sim. Pode ter leitores em locais diferentes, organizar por departamento e definir zonas de marcação.'],
  ['Qual é o tamanho mínimo da empresa?', 'A partir de 5 colaboradores já compensa.'],
  ['Posso experimentar antes de pagar?', 'Sim. Tem 30 dias de teste gratuito, com acompanhamento da nossa equipa.'],
]

export function Questions() {
  return (
    <section id="perguntas" className="wrap section questions">
      <h2>Perguntas{' '}<br /><em>frequentes</em></h2>
      <div>
        {faqs.map(([q, a]) => (
          <details key={q} name="faq">
            <summary><Plus size={19} />{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

const EMAIL = 'info@electrotime.ao'

export function Contact() {
  const [opened, setOpened] = useState(false)

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const value = (key: string) => String(data.get(key) ?? '')
    const subject = `Demonstração ElectroTime: ${value('empresa')}`
    const body = `Nome: ${value('nome')}\nEmpresa: ${value('empresa')}\nTelefone: ${value('telefone')}\nFuncionários: ${value('funcionarios')}\n\n${value('mensagem')}`
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setOpened(true)
  }

  return (
    <section id="contacto" className="band band-navy section">
      <div className="wrap contact">
        <div>
          <h2>Amanhã às 08:14,{' '}<br /><em>já podia saber.</em></h2>
          <p>Cadastre a empresa agora ou peça uma demonstração com os seus horários e as suas equipas.</p>
          <a href="/cadastro-empresa" className="btn btn-accent">Cadastrar empresa <ArrowRight size={18} /></a>
        </div>
        <form onSubmit={submit}>
          <h3>Pedir demonstração</h3>
          <label>Nome<input name="nome" required autoComplete="name" /></label>
          <label>Empresa<input name="empresa" required autoComplete="organization" /></label>
          <label>Telefone<input name="telefone" type="tel" autoComplete="tel" /></label>
          <label>Funcionários
            <select name="funcionarios" required defaultValue="">
              <option value="" disabled>Escolha</option>
              {['1 a 20', '21 a 50', '51 a 200', '201 a 500', 'Mais de 500'].map((o) => <option key={o}>{o}</option>)}
            </select>
          </label>
          <label className="full">O que gostava de ver? (opcional)<textarea name="mensagem" rows={3} /></label>
          <button className="btn btn-dark full">Preparar email</button>
          <p className="full form-note" role="status">
            {opened ? `Abrimos o seu programa de email. Se não abriu, escreva para ${EMAIL}.` : 'O pedido abre no seu email, já preenchido.'}
          </p>
        </form>
      </div>
    </section>
  )
}

export function Foot() {
  return (
    <footer className="foot">
      <div className="wrap wrap-wide foot-grid">
        <div>
          <img src="/media/brand/logo.png" alt="ElectroTime" width={802} height={169} />
          <p>Ponto, férias e salários da sua equipa, num só sistema.</p>
        </div>
        <nav aria-label="Conhecer">
          <h3>Conhecer</h3>
          <a href="#dia">Um dia de trabalho</a>
          <a href="#biometria">Biometria</a>
          <a href="#filmes">Filmes</a>
        </nav>
        <nav aria-label="Atalhos">
          <h3>Atalhos</h3>
          <a href="#perguntas">Perguntas</a>
          <a href="/cadastro-empresa">Cadastrar empresa</a>
          <a href="/app/#/login">Entrar</a>
        </nav>
        <div>
          <h3>Contacto</h3>
          <p className="foot-line"><MapPin size={18} aria-hidden="true" />Luanda, Angola</p>
          <a className="foot-line" href={`mailto:${EMAIL}`}><Mail size={18} aria-hidden="true" />{EMAIL}</a>
          <div className="foot-dots" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
        </div>
      </div>
      <div className="foot-bar">
        <div className="wrap wrap-wide">
          <span>© {new Date().getFullYear()} ElectroTime, by ElectroSoft</span>
          <span>Os ecrãs mostram dados de demonstração.</span>
        </div>
      </div>
    </footer>
  )
}
