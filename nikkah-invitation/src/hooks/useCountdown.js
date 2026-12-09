import { useEffect, useState } from 'react'

export function useCountdown(startISO) {
  const target = new Date(startISO).getTime()
  const calc = () => {
    const s = Math.floor(Math.max(0, target - Date.now()) / 1000)
    return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 }
  }
  const [t, setT] = useState(calc)
  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000)
    return () => clearInterval(id)
  }, [target])
  return t
}
