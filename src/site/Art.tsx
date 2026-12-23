import type { ReactNode } from 'react'
import { CalendarDays, Clock, Fingerprint, IdCard, MapPin, ScanFace, Smartphone } from 'lucide-react'

/* Desenhos de linha dos equipamentos. A cor vem de `stroke` no CSS; .accent é o laranja da marca. */

/** Impressão digital, centrada em 0,0 (cerca de 80 × 100). */
function Print() {
  return (
    <g>
      <path d="M-34 18C-40-14-28-46 0-46s40 32 34 64" />
      <path d="M-25 34C-33-6-22-34 0-34s33 28 24 72" />
      <path d="M-14 42C-23 2-15-22 0-22s23 24 13 68" />
      <path d="M-3 46C-11 8-7-10 0-10s12 18 4 56" />
    </g>
  )
}

/** Leitor de impressão digital com ecrã e teclado (260 × 210). */
export function FingerReader() {
  const keys = [0, 1, 2, 3].flatMap((c) => [0, 1, 2].map((r) => [c, r]))
  return (
    <g>
      <rect width="260" height="210" rx="18" />
      <path d="M168 0v210" />
      <rect x="22" y="22" width="124" height="72" rx="6" />
      <path className="accent" d="m66 58 13 13 25-27" />
      {keys.map(([c, r]) => <rect key={`${c}${r}`} x={22 + c * 33} y={112 + r * 27} width="25" height="18" rx="4" />)}
      <rect x="184" y="46" width="60" height="118" rx="14" />
      <g transform="translate(214 103) scale(.55)"><Print /></g>
      <path className="accent" d="M196 24h12M220 24h12" />
      <path d="M200 184h28" />
    </g>
  )
}

/** Terminal de reconhecimento facial (150 × 290). */
export function FaceTerminal() {
  return (
    <g>
      <rect width="150" height="290" rx="22" />
      <rect x="14" y="40" width="122" height="170" rx="8" />
      <circle cx="59" cy="21" r="6" /><circle cx="91" cy="21" r="6" />
      <path className="accent" d="M30 78V60h18M102 60h18v18M120 172v18h-18M48 190H30v-18" />
      <path d="M53 108c0-18 9-28 22-28s22 10 22 28-10 32-22 32-22-14-22-32Z" />
      <path d="M44 172c3-14 14-21 31-21s28 7 31 21" />
      <path d="M67 107v3M83 107v3M69 124c4 3 8 3 12 0" />
      <circle cx="75" cy="250" r="18" />
      <path d="M67 250h16" />
    </g>
  )
}

/** Leitor de cartão e PIN, com o cartão a aproximar-se (230 × 240). */
export function CardReader() {
  const keys = [0, 1, 2].flatMap((c) => [0, 1, 2, 3].map((r) => [c, r]))
  return (
    <g>
      <rect width="128" height="240" rx="18" />
      <rect x="18" y="20" width="92" height="42" rx="6" />
      <path d="M32 41h4M48 41h4M64 41h4M80 41h4" />
      {keys.map(([c, r]) => <circle key={`${c}${r}`} cx={32 + c * 32} cy={90 + r * 34} r="10" />)}
      <path className="accent" d="M142 84c10 12 10 30 0 42M154 72c17 20 17 46 0 66" />
      <g transform="translate(150 140) rotate(-12)">
        <rect width="104" height="68" rx="9" />
        <circle cx="26" cy="27" r="10" />
        <path d="M12 52c2-9 8-12 14-12s12 3 14 12M54 24h34M54 38h24" />
      </g>
    </g>
  )
}

/** Torniquete de entrada (240 × 220). */
function Turnstile() {
  return (
    <g>
      <path d="M0 24 60 0h100l-60 24ZM0 24v196h100V24M100 220l60-34V0" />
      <circle cx="50" cy="66" r="20" />
      <path d="m41 66 6 7 13-14" />
      <path d="M130 88 235 62M130 88l84 72M130 88v-6" />
      <circle cx="130" cy="88" r="12" />
      <path d="M18 196h64" />
    </g>
  )
}

/** Fundo da abertura: uma entrada de empresa feita só de equipamentos biométricos. */
export function BioScene() {
  return (
    <svg className="bio-scene" viewBox="0 0 1240 700" preserveAspectRatio="xMinYMax slice" aria-hidden="true">
      <path d="M0 688h1240M0 150 330 40l420 90v558M330 40v648M0 230l330-96 420 78" />
      <g transform="translate(34 262) scale(1.4)"><FaceTerminal /></g>
      <g transform="translate(362 176) scale(1.25)"><FingerReader /></g>
      <g transform="translate(330 468)"><Turnstile /></g>
      <g transform="translate(560 468)"><Turnstile /></g>
      <g transform="translate(790 468)"><Turnstile /></g>
      <g transform="translate(792 150) scale(1.1)"><CardReader /></g>
      <g transform="translate(1130 250) scale(1.7)"><Print /></g>
    </svg>
  )
}

export function Device({ children, box }: { children: ReactNode; box: string }) {
  return <svg className="device" viewBox={box} aria-hidden="true">{children}</svg>
}

const icons = [Fingerprint, ScanFace, IdCard, Smartphone, Clock, MapPin, CalendarDays]
const tones = 'abcaacbabacabbacabcaba'

/** Faixa de círculos: duas filas de 22 dias, com alguns acesos e com ícone. */
export function Dots({ from = 8, second }: { from?: number; second?: number }) {
  return (
    <div className="dots wrap" aria-hidden="true">
      {Array.from({ length: 44 }, (_, i) => {
        const col = i % 22
        const start = i < 22 ? from : second
        const lit = start !== undefined && col >= start && col < start + 3 ? col - start : -1
        const Icon = icons[(col + (i < 22 ? 0 : 3)) % icons.length]
        return (
          <span key={i} className={lit >= 0 ? `dot lit-${lit}` : `dot tone-${tones[(col * (i < 22 ? 1 : 5)) % 22]}`}>
            {lit >= 0 && <Icon strokeWidth={1.8} />}
          </span>
        )
      })}
    </div>
  )
}
