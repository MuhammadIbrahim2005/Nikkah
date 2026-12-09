import { useEffect, useState } from 'react'

/* Types the bride, "with", and the groom one after another once `start` is true. */
export function useNamesTypewriter(start, bride, groom, delay = 1400) {
  const [n1, setN1] = useState('')
  const [n2, setN2] = useState('')
  const [n3, setN3] = useState('')
  const [active, setActive] = useState(null)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!start) return
    const timers = []
    const typeTo = (set, txt, key, cb) => {
      setActive(key)
      let i = 0
      const t = () => {
        i++
        set(txt.slice(0, i))
        if (i < txt.length) timers.push(setTimeout(t, 90))
        else { setActive(null); cb && cb() }
      }
      t()
    }
    timers.push(setTimeout(() => typeTo(setN1, bride, 'n1', () => {
      setN2('with')
      typeTo(setN3, groom, 'n3', () => setDone(true))
    }), delay))
    return () => timers.forEach(clearTimeout)
  }, [start, bride, groom, delay])

  return { n1, n2, n3, active, done }
}
