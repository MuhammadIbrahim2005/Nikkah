import { useEffect, useState, useCallback, useRef } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import { C, E } from './data/config.js'
import { useMusic } from './hooks/useMusic.js'
import Cover from './components/Cover.jsx'
import Hero from './components/Hero.jsx'
import Leaves from './components/Leaves.jsx'
import { TableCard, CountdownCard, DetailsCard, VenueCard, ProgrammeCard, ClosingCard } from './components/Cards.jsx'

export default function App() {
  const [open, setOpen] = useState(false)
  const [coverGone, setCoverGone] = useState(false)
  const [go, setGo] = useState(false)
  const [toast, setToast] = useState('')
  const toastTimer = useRef(null)
  const music = useMusic(C.musicUrl)

  useEffect(() => {
    document.title = `Nikkah Ceremony — ${C.bride} & ${C.groom}`
  }, [])

  useEffect(() => {
    document.body.classList.toggle('lock', !coverGone)
  }, [coverGone])

  const notify = useCallback((msg) => {
    setToast(msg)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2400)
  }, [])

  const openInvite = () => {
    if (open) return
    setOpen(true)
    music.start() // must run inside the tap so the browser allows sound
    setTimeout(() => setGo(true), 900)
    setTimeout(() => setCoverGone(true), 2300)
  }

  return (
    <>
      <Leaves on={go} />
      {!coverGone && <Cover open={open} onOpen={openInvite} />}

      <main>
        <Hero go={go} />
        <div className="board">
          <div className="col"><TableCard /><CountdownCard /></div>
          <div className="col"><DetailsCard /><VenueCard notify={notify} /></div>
          <div className="col"><ProgrammeCard /><ClosingCard notify={notify} /></div>
        </div>
      </main>

      <footer className="foot">
        <p className="jz">JazakAllah Khair — we look forward to celebrating with you.</p>
        <p className="cp">© {E.year} All rights reserved by {C.credit}</p>
      </footer>

      {open && (
        <button className="music" aria-label="Toggle music" onClick={music.toggle}>
          {music.playing ? <Volume2 /> : <VolumeX />}
        </button>
      )}
      <div className={`toast ${toast ? 'on' : ''}`} role="status">{toast}</div>
    </>
  )
}
