import { useMemo } from 'react'
import { rnd } from '../art/botanical.jsx'

/* soft petals drifting down behind the page (pink and dusty blue) */
export default function Leaves({ on }) {
  const leaves = useMemo(
    () => Array.from({ length: 16 }, (_, i) => {
      const s = 14 + rnd(i) * 20
      return {
        left: (rnd(i + 9) * 100).toFixed(1) + '%',
        w: s.toFixed(0), h: (s * 0.6).toFixed(0),
        dur: (16 + rnd(i + 3) * 16).toFixed(1) + 's',
        del: (-rnd(i + 7) * 26).toFixed(1) + 's',
        op: (0.35 + rnd(i + 4) * 0.35).toFixed(2),
        sdur: (3 + rnd(i + 5) * 3).toFixed(1) + 's',
        sdel: (-rnd(i + 2) * 5).toFixed(1) + 's',
        pink: i % 3 !== 0,
      }
    }),
    []
  )
  return (
    <div className={`leaves ${on ? 'on' : ''}`} aria-hidden="true">
      {leaves.map((l, i) => (
        <div key={i} className="lf" style={{ left: l.left, width: +l.w, height: +l.h, animationDuration: l.dur, animationDelay: l.del, opacity: l.op }}>
          <svg viewBox="0 0 24 14" style={{ animationDuration: l.sdur, animationDelay: l.sdel }}>
            <path d="M0 7C5 0 17 0 24 7C17 14 5 14 0 7Z" fill={l.pink ? '#f0a6c6' : '#8ea3c2'} />
            <path d="M1 7H22" stroke={l.pink ? '#fbd9e8' : '#d3dcec'} strokeWidth=".8" />
          </svg>
        </div>
      ))}
    </div>
  )
}
