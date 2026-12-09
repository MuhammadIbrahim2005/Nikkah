import {
  CalendarDays, DoorOpen, Utensils, MapPin, Navigation, Map as MapIcon, Copy, CalendarPlus, Share2,
} from 'lucide-react'
import Card from './Card.jsx'
import { C, E, MAP_URL } from '../data/config.js'
import { useCountdown } from '../hooks/useCountdown.js'
import { downloadCalendar, shareInvite, copyAddress } from '../utils.js'
import { Orn, MapArt } from '../art/botanical.jsx'

/* 1 ─ big date card */
export function TableCard() {
  return (
    <Card fl="a" palm wash="46%">
      <p className="caps small">Nikkah</p>
      <div className="big">{E.day}</div>
      <p className="caps mo">{E.month} {E.year}</p>
      <p className="caps wd">{E.weekday}</p>
    </Card>
  )
}

/* 2 ─ countdown */
export function CountdownCard() {
  const t = useCountdown(E.start)
  return (
    <Card fl="b" wash="36%" delay={0.15}>
      <p className="caps small">Counting down</p>
      <h3>Until the Nikkah</h3>
      <div className="cd">
        <div><b>{t.d}</b><span className="caps">Days</span></div>
        <div><b>{t.h}</b><span className="caps">Hours</span></div>
        <div><b>{t.m}</b><span className="caps">Minutes</span></div>
        <div><b key={t.s} className="pop">{t.s}</b><span className="caps">Seconds</span></div>
      </div>
    </Card>
  )
}

const Row = ({ icon: Icon, k, children }) => (
  <div className="dr"><Icon /><span className="k">{k}</span><div className="v">{children}</div></div>
)

/* 3 ─ details */
export function DetailsCard() {
  return (
    <Card fl="a" wash="30%">
      <h3>Nikkah</h3>
      <p className="invtext">
        <span className="caps">{C.host}</span>
        <span className="caps lite">cordially invite you to the Nikkah ceremony of their beloved daughter</span>
        <span className="scr">{C.bride}</span>
        <span className="caps lite">with</span>
        <span className="scr">{C.groom}</span>
      </p>
      <Orn />
      <div className="det">
        <Row icon={CalendarDays} k="Date">{E.dateText}</Row>
        <Row icon={DoorOpen} k="Guest Arrival"><b>{E.arrival}</b></Row>
        <Row icon={Utensils} k="Lunch"><b>{E.lunch}</b></Row>
        <Row icon={MapPin} k="Venue"><b>{E.venue}</b><br />{E.address}</Row>
      </div>
      <a className="btn" href={MAP_URL} target="_blank" rel="noopener noreferrer"><Navigation /> View on map</a>
    </Card>
  )
}

/* 4 ─ venue / map */
export function VenueCard({ notify }) {
  return (
    <Card fl="b" palm wash="24%" delay={0.15}>
      <p className="caps small">Venue</p>
      <h3>Find the Venue</h3>
      <div className="mapf"><MapArt /></div>
      <p className="vaddr"><b>{E.venue}</b>{E.address}</p>
      <div className="mt-3">
        <a className="btn fill" href={MAP_URL} target="_blank" rel="noopener noreferrer"><MapIcon /> View on map</a>
        <button className="btn" onClick={() => copyAddress(notify)}><Copy /> Copy address</button>
      </div>
    </Card>
  )
}

const Item = ({ icon: Icon, h, children, addr }) => (
  <div className="it"><Icon /><h4>{h}</h4><p className={addr ? 'ad' : ''}>{children}</p></div>
)

/* 5 ─ programme */
export function ProgrammeCard() {
  return (
    <Card fl="a" wash="24%">
      <p className="caps small">{E.weekday} · {E.day} {E.month}</p>
      <h3>Programme</h3>
      <div className="pg">
        <Item icon={DoorOpen} h="Guest Arrival">{E.arrival}</Item>
        <Item icon={Utensils} h="Lunch">{E.lunch}</Item>
        <Item icon={MapPin} h="Venue" addr><b>{E.venue}</b><br />{E.address}</Item>
      </div>
    </Card>
  )
}

/* 6 ─ closing card */
export function ClosingCard({ notify }) {
  return (
    <Card fl="b" wash="34%" delay={0.15} className="pl">
      <p className="caps">With love &amp; prayers</p>
      <div className="scr">{C.brideShort} &amp; {C.groomShort}</div>
      <p className="caps lite">Nikkah Ceremony · {E.day} {E.month} {E.year}</p>
      <Orn />
      <button className="btn" onClick={() => { downloadCalendar(); notify('Calendar file downloaded') }}><CalendarPlus /> Add to calendar</button>
      <button className="btn" onClick={() => shareInvite(notify)}><Share2 /> Share</button>
    </Card>
  )
}
