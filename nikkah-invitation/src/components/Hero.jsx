import { ChevronsDown } from 'lucide-react'
import { C, E } from '../data/config.js'
import Deco from './Deco.jsx'
import { useNamesTypewriter } from '../hooks/useTypewriter.js'

export default function Hero({ go }) {
  const { n1, n2, n3, active, done } = useNamesTypewriter(go, C.bride, C.groom)
  // staggered Animate.css entrance for each line
  const st = (i) => ({
    className: go ? 'on animate__animated animate__fadeInUp' : '',
    style: go ? { animationDelay: i * 0.28 + 's' } : undefined,
  })
  const cls = (base, i) => `stag ${base} ${st(i).className}`

  return (
    <header className="hero">
      <div className="hcard">
        <Deco fl="a" palm wash="56%" />
        <div className="in-c hin">
          <p className={cls('caps hhost', 0)} style={st(0).style}>{C.host}</p>
          <p className={cls('caps lite hinv', 1)} style={st(1).style}>cordially invite you to the</p>
          <h2 className={cls('hbar', 2)} style={st(2).style}>Nikkah</h2>
          <p className={cls('caps lite hinv', 3)} style={st(3).style}>ceremony of their beloved daughter</p>
          <h1 className="names">
            <span className={`nm1 ${active === 'n1' ? 'cur' : ''}`}>{n1}</span>
            <span className="wi caps">{n2}</span>
            <span className={`nm1 ${active === 'n3' ? 'cur' : ''}`}>{n3}</span>
          </h1>
          <p className={`caps hdate ${done ? 'show' : ''}`}>{E.dateText}</p>
        </div>
      </div>
      <div className="hint flex flex-col items-center"><span>scroll</span><ChevronsDown /></div>
    </header>
  )
}
