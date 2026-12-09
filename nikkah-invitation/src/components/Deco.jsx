import { Flowers, Palm } from '../art/botanical.jsx'

/* The look from the reference: pink watercolor wash, thin arch line,
   dusty-blue flowers in two corners and an optional palm shadow.
   fl = 'a' (top-right + bottom-left)  |  'b' (top-left + bottom-right) */
export default function Deco({ fl = 'a', palm = false, wash }) {
  return (
    <>
      <div className="wc" style={wash ? { '--wy': wash } : undefined} aria-hidden="true" />
      {palm && <div className="palm" aria-hidden="true"><Palm /></div>}
      <div className="arch" aria-hidden="true" />
      {fl === 'a' ? (
        <>
          <div className="fl tr" aria-hidden="true"><Flowers seed={1} /></div>
          <div className="fl bl" aria-hidden="true"><Flowers seed={4} /></div>
        </>
      ) : (
        <>
          <div className="fl tl" aria-hidden="true"><Flowers seed={2} /></div>
          <div className="fl br" aria-hidden="true"><Flowers seed={5} /></div>
        </>
      )}
    </>
  )
}
