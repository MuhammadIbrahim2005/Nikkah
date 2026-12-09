import { MailOpen } from 'lucide-react'
import { C } from '../data/config.js'
import Deco from './Deco.jsx'

export default function Cover({ open, onOpen }) {
  return (
    <div className={`cover ${open ? 'open' : ''}`} onClick={onOpen} aria-label="Invitation cover">
      <div className="cv animate__animated animate__fadeIn animate__slow">
        <Deco fl="a" palm wash="44%" />
        <div className="in-c cvin">
          <p className="caps lite">You are cordially invited</p>
          <h2>Nikkah</h2>
          <div className="nm">{C.brideShort} &amp; {C.groomShort}</div>
          <button className="btn open-btn animate__animated animate__pulse animate__infinite animate__slower">
            <MailOpen /> Open invitation
          </button>
        </div>
      </div>
    </div>
  )
}
