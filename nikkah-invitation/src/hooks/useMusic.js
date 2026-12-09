import { useCallback, useEffect, useRef, useState } from 'react'

/* Soft piano-style melody (Am · F · C · G) generated with the Web Audio API.
   Pass an .mp3 url to play your own file instead. */
const CH = [[57, 60, 64, 69], [53, 57, 60, 65], [48, 52, 55, 60], [55, 59, 62, 67]]
const MEL = [[81, 0, 0, 76, 0, 79, 0, 0], [84, 0, 0, 81, 0, 77, 0, 0], [79, 0, 76, 0, 0, 72, 0, 76], [74, 0, 79, 0, 83, 0, 79, 0]]
const ORD = [0, 1, 2, 3, 2, 1, 3, 2]
const STEP = 0.46
const mf = (n) => 440 * Math.pow(2, (n - 69) / 12)

export function useMusic(musicUrl) {
  const [playing, setPlaying] = useState(false)
  const r = useRef({ ctx: null, bus: null, master: null, iv: null, nextT: 0, step: 0, audio: null })

  const init = () => {
    const x = r.current
    const ctx = new (window.AudioContext || window.webkitAudioContext)()
    const master = ctx.createGain()
    master.gain.value = 0
    master.connect(ctx.destination)
    const lp = ctx.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = 2400
    const dl = ctx.createDelay(1)
    dl.delayTime.value = 0.46
    const fb = ctx.createGain()
    fb.gain.value = 0.36
    const wet = ctx.createGain()
    wet.gain.value = 0.38
    lp.connect(master); lp.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(wet); wet.connect(master)
    x.ctx = ctx; x.master = master; x.bus = lp
  }

  const pluck = (f, t, v, dur) => {
    const { ctx, bus } = r.current
    const a = ctx.createOscillator(), b = ctx.createOscillator(), g = ctx.createGain()
    a.type = 'triangle'; b.type = 'sine'
    a.frequency.value = f; b.frequency.value = f * 2
    g.gain.setValueAtTime(0, t)
    g.gain.linearRampToValueAtTime(v, t + 0.012)
    g.gain.exponentialRampToValueAtTime(0.0008, t + dur)
    a.connect(g); b.connect(g); g.connect(bus)
    a.start(t); b.start(t); a.stop(t + dur + 0.1); b.stop(t + dur + 0.1)
  }

  const pad = (f, t, dur) => {
    const { ctx, bus } = r.current
    ;[-4, 4].forEach((dt) => {
      const o = ctx.createOscillator(), g = ctx.createGain()
      o.type = 'sine'; o.frequency.value = f; o.detune.value = dt
      g.gain.setValueAtTime(0, t)
      g.gain.linearRampToValueAtTime(0.05, t + 1.4)
      g.gain.linearRampToValueAtTime(0.04, t + dur - 1)
      g.gain.linearRampToValueAtTime(0, t + dur + 0.6)
      o.connect(g); g.connect(bus); o.start(t); o.stop(t + dur + 0.7)
    })
  }

  const sched = () => {
    const x = r.current
    while (x.nextT < x.ctx.currentTime + 0.7) {
      const bar = Math.floor(x.step / 8) % 4, k = x.step % 8, ch = CH[bar]
      pluck(mf(ch[ORD[k]]), x.nextT, 0.15, 2.2)
      if (k === 0) { pad(mf(ch[0] - 12), x.nextT, STEP * 8); pad(mf(ch[2] - 12), x.nextT, STEP * 8) }
      const m = MEL[bar][k]
      if (m) pluck(mf(m), x.nextT, 0.1, 2.8)
      x.step++
      x.nextT += STEP
    }
  }

  const start = useCallback(() => {
    const x = r.current
    if (musicUrl) {
      x.audio = x.audio || Object.assign(new Audio(musicUrl), { loop: true })
      x.audio.play().then(() => setPlaying(true)).catch(() => {})
      return
    }
    try {
      if (!x.ctx) init()
      x.ctx.resume()
      x.nextT = x.ctx.currentTime + 0.15
      clearInterval(x.iv)
      x.iv = setInterval(sched, 150)
      sched()
      const t = x.ctx.currentTime
      x.master.gain.cancelScheduledValues(t)
      x.master.gain.setValueAtTime(x.master.gain.value, t)
      x.master.gain.linearRampToValueAtTime(0.7, t + 1.5)
      setPlaying(true)
    } catch (e) { /* audio not available */ }
  }, [musicUrl])

  const stop = useCallback(() => {
    const x = r.current
    setPlaying(false)
    if (x.audio) { x.audio.pause(); return }
    if (x.ctx) {
      const t = x.ctx.currentTime
      x.master.gain.cancelScheduledValues(t)
      x.master.gain.setValueAtTime(x.master.gain.value, t)
      x.master.gain.linearRampToValueAtTime(0, t + 0.4)
      setTimeout(() => clearInterval(x.iv), 500)
    }
  }, [])

  const toggle = useCallback(() => (playing ? stop() : start()), [playing, start, stop])
  useEffect(() => () => clearInterval(r.current.iv), [])

  return { playing, start, toggle }
}
