import { useState } from 'react'
import './site.css'
import Nav from './Nav'
import { Dots } from './Art'
import { About, Biometrics, Facts, Mission, Opening, Readers, Ways } from './Intro'
import { ClockIn, Employee, Field, Manage } from './Day'
import { MonthEnd } from './MonthEnd'
import { Contact, FilmDialog, Films, Foot, Questions, Sectors } from './More'
import { films } from './films'

export default function Site() {
  const [playing, setPlaying] = useState<string | null>(null)
  const film = films.find((f) => f.id === playing)

  return (
    <div className="site">
      <div className="backdrop" aria-hidden="true" />
      <Nav />
      <main>
        <Opening />
        <Mission />
        <Ways />
        <About onPlay={() => setPlaying('pessoas')} />
        <Dots from={12} />
        <Biometrics />
        <Facts />
        <ClockIn onPlay={() => setPlaying('desktop')} />
        <Field onPlay={() => setPlaying('geofencing')} />
        <Manage />
        <Employee />
        <MonthEnd />
        <Films onPlay={setPlaying} />
        <Sectors />
        <Dots from={12} second={6} />
        <Readers />
        <Questions />
        <Contact />
      </main>
      <Foot />
      {film && <FilmDialog film={film} onClose={() => setPlaying(null)} />}
    </div>
  )
}
