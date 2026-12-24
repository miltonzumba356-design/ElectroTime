import { useEffect, useRef, useState } from 'react'
import type { FormEvent, InputHTMLAttributes } from 'react'
import { ArrowLeft, ArrowRight, Check, Eye, EyeOff, Loader2 } from 'lucide-react'
import '../site/site.css'
import { BioScene } from '../site/Art'

type RegisterForm = {
  nome: string
  nif: string
  email: string
  telefone: string
  endereco: string
  admin_username: string
  admin_email: string
  admin_nome: string
  admin_sobrenome: string
  admin_senha: string
}

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000'

const initialForm: RegisterForm = {
  nome: '',
  nif: '',
  email: '',
  telefone: '',
  endereco: '',
  admin_username: '',
  admin_email: '',
  admin_nome: '',
  admin_sobrenome: '',
  admin_senha: '',
}

const EMAIL = 'info@electrotime.ao'

const companyFields: (keyof RegisterForm)[] = ['nome', 'nif', 'email', 'telefone', 'endereco']
type Errors = Partial<Record<keyof RegisterForm, string>>

const journey = [
  { title: 'Envia o pedido', text: 'Dados da empresa e de quem vai administrar o sistema.' },
  { title: 'Nós analisamos', text: 'Confirmamos os dados e respondemos para o email indicado.' },
  { title: 'Começa a usar', text: 'Com o acesso aprovado, configura equipas, horários e zonas de marcação.' },
]

/** Separa os erros da API entre os que pertencem a um campo e os restantes. */
function readErrors(data: unknown, status: number) {
  const fields: Errors = {}
  const general: string[] = []
  if (data && typeof data === 'object') {
    for (const [key, value] of Object.entries(data)) {
      const message = [value].flat().map((v) => (typeof v === 'string' ? v : JSON.stringify(v))).join(' ')
      if (key in initialForm) fields[key as keyof RegisterForm] = message
      else general.push(message)
    }
  }
  if (!general.length && !Object.keys(fields).length) general.push(`O servidor não aceitou o pedido (erro ${status}). Tente de novo ou escreva para ${EMAIL}.`)
  return { fields, general: general.join(' ') }
}

export default function CompanyRegistration() {
  const [form, setForm] = useState<RegisterForm>(initialForm)
  const [step, setStep] = useState(0)
  const [loading, setLoading] = useState(false)
  const [sentTo, setSentTo] = useState('')
  const [error, setError] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [showPassword, setShowPassword] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const mounted = useRef(false)

  // Ao mudar de passo, o foco vai para o título novo (também sobe a página no telemóvel)
  useEffect(() => {
    if (mounted.current) heading.current?.focus()
    mounted.current = true
  }, [step, sentTo])

  const field = (key: keyof RegisterForm) => ({
    name: key,
    value: form[key],
    error: errors[key],
    onChange: (event: { target: { value: string } }) => {
      setForm((current) => ({ ...current, [key]: event.target.value }))
      setErrors((current) => ({ ...current, [key]: undefined }))
    },
  })

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    if (step === 0) {
      setStep(1)
      return
    }
    setLoading(true)

    try {
      const response = await fetch(`${API_URL}/api/empresas/cadastro_publico/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      if (!response.ok) {
        const found = readErrors(await response.json().catch(() => null), response.status)
        setErrors(found.fields)
        setError(found.general)
        if (companyFields.some((key) => found.fields[key])) setStep(0)
        return
      }

      setSentTo(form.admin_email)
      setForm(initialForm)
    } catch {
      setError(`Não foi possível ligar ao servidor. Verifique a internet e tente de novo, ou escreva para ${EMAIL}.`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="site reg">
      <div className="backdrop" aria-hidden="true" />
      <div className="reg-art" aria-hidden="true"><BioScene /></div>

      <header className="wrap wrap-wide reg-top">
        <a href="/" className="nav-logo"><img src="/media/brand/logo.png" alt="ElectroTime" width={802} height={169} /></a>
        <a href="/" className="reg-back"><ArrowLeft size={18} aria-hidden="true" /> Voltar ao site</a>
      </header>

      <main className="wrap wrap-wide reg-main">
        <section className="reg-intro">
          <p className="kicker">Cadastrar empresa</p>
          <h1>Registe a sua empresa <em>no ElectroTime.</em></h1>
          <p className="reg-lead">Preencha dois passos curtos. Tem 30 dias de teste gratuito, com a nossa ajuda para começar.</p>
          <ol className="reg-journey">
            {journey.map((item, i) => (
              <li key={item.title}><b aria-hidden="true">{i + 1}</b><h2>{item.title}</h2><p>{item.text}</p></li>
            ))}
          </ol>
        </section>

        <section className="reg-card" aria-label="Pedido de registo">
          {sentTo ? (
            <div className="reg-done">
              <span aria-hidden="true"><Check size={38} strokeWidth={3} /></span>
              <h2 ref={heading} tabIndex={-1}>Pedido enviado.</h2>
              <p>Vamos analisar os dados e responder para <strong>{sentTo}</strong>. Depois da aprovação, entra com o utilizador e a senha que escolheu.</p>
              <a href="/" className="btn btn-dark">Voltar ao site</a>
            </div>
          ) : (
            <form onSubmit={submit}>
              <ol className="reg-steps" aria-label="Passos do formulário">
                {['Empresa', 'Administrador'].map((name, i) => (
                  <li key={name} className={i <= step ? 'on' : ''} aria-current={i === step ? 'step' : undefined}>
                    <b>{i < step ? <Check size={15} strokeWidth={3.5} aria-label="Concluído" /> : i + 1}</b>{name}
                  </li>
                ))}
              </ol>

              {step === 0 ? (
                <div className="reg-fields" key="empresa">
                  <h2 ref={heading} tabIndex={-1}>Dados da empresa</h2>
                  <Field label="Nome da empresa" {...field('nome')} placeholder="Empresa, Lda" autoComplete="organization" />
                  <Field label="NIF" {...field('nif')} placeholder="Número fiscal" autoComplete="off" />
                  <Field label="Email da empresa" {...field('email')} type="email" placeholder="empresa@dominio.ao" autoComplete="email" />
                  <Field label="Telefone" {...field('telefone')} type="tel" placeholder="+244 9XX XXX XXX" autoComplete="tel" />
                  <Field label="Endereço" {...field('endereco')} wide placeholder="Rua, município, província" autoComplete="street-address" />
                </div>
              ) : (
                <div className="reg-fields" key="administrador">
                  <h2 ref={heading} tabIndex={-1}>Conta do administrador</h2>
                  <p className="reg-hint">É a primeira pessoa a entrar no sistema, depois da aprovação.</p>
                  <Field label="Nome" {...field('admin_nome')} placeholder="Primeiro nome" autoComplete="given-name" />
                  <Field label="Sobrenome" {...field('admin_sobrenome')} placeholder="Último nome" autoComplete="family-name" />
                  <Field label="Email do administrador" {...field('admin_email')} type="email" wide placeholder="admin@empresa.ao" autoComplete="email" />
                  <Field label="Nome de utilizador" {...field('admin_username')} placeholder="nome.sobrenome" autoComplete="username" autoCapitalize="none" />
                  <div className="reg-password">
                    <Field label="Senha" {...field('admin_senha')} type={showPassword ? 'text' : 'password'} placeholder="Mínimo 8 caracteres" autoComplete="new-password" minLength={8} />
                    <button type="button" aria-label={showPassword ? 'Esconder senha' : 'Mostrar senha'} onClick={() => setShowPassword(!showPassword)}>
                      {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                    </button>
                  </div>
                </div>
              )}

              {error && <p className="reg-error" role="alert">{error}</p>}

              <div className="reg-actions">
                {step === 1 && <button type="button" className="btn btn-light" disabled={loading} onClick={() => setStep(0)}>Voltar</button>}
                <button type="submit" className="btn btn-accent" disabled={loading}>
                  {step === 0 ? <>Continuar <ArrowRight size={18} /></> : loading ? <><Loader2 size={18} className="reg-spin" /> A enviar</> : 'Enviar pedido'}
                </button>
              </div>
              <p className="reg-note">Todos os campos são obrigatórios.</p>
            </form>
          )}
        </section>
      </main>
    </div>
  )
}

function Field({ label, error, wide, ...input }: { label: string; error?: string; wide?: boolean } & InputHTMLAttributes<HTMLInputElement>) {
  const errorId = `${input.name}-erro`
  return (
    <label className={wide ? 'reg-wide' : undefined}>
      {label}
      <input required aria-invalid={error ? true : undefined} aria-describedby={error ? errorId : undefined} {...input} />
      {error && <span id={errorId} className="reg-field-error">{error}</span>}
    </label>
  )
}
