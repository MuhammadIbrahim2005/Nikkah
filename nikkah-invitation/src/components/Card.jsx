import { useEffect, useRef, useState } from 'react'
import Deco from './Deco.jsx'

/* Invitation card: reveals on scroll, tilts slightly under the mouse. */
export default function Card({ fl = 'a', palm = false, wash, delay = 0, className = '', children }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }),
      { threshold: 0.12 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const canHover = typeof matchMedia !== 'undefined' && matchMedia('(hover:hover)').matches
  const move = (e) => {
    if (!canHover) return
    const el = ref.current, b = el.getBoundingClientRect()
    const x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5
    el.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-4px)`
  }
  const leave = () => { if (ref.current) ref.current.style.transform = '' }

  return (
    <article
      ref={ref}
      className={`card rv ${seen ? 'in' : ''} ${className}`}
      style={{ '--dl': delay + 's' }}
      onPointerMove={move}
      onPointerLeave={leave}
    >
      <Deco fl={fl} palm={palm} wash={wash} />
      <div className="in-c">{children}</div>
    </article>
  )
}
