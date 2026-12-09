export const rnd = (i) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}

const f1 = (n) => n.toFixed(1)

/* ───────── dusty-blue succulent rose ───────── */
const LAYERS = [
  { n: 9, R: 1.0, w: 0.4, fill: '#7f95b6', st: '#5d7396' },
  { n: 8, R: 0.82, w: 0.36, fill: '#8ea2c0', st: '#617798' },
  { n: 7, R: 0.65, w: 0.34, fill: '#9eb0ca', st: '#6c83a5' },
  { n: 6, R: 0.49, w: 0.32, fill: '#afbed5', st: '#7d92b3' },
  { n: 5, R: 0.34, w: 0.3, fill: '#c1cddf', st: '#8da0bf' },
  { n: 4, R: 0.2, w: 0.28, fill: '#d6dfec', st: '#9fb0cb' },
]

function Rose({ cx, cy, r, rot = 0, seed = 0 }) {
  return (
    <g transform={`translate(${f1(cx)} ${f1(cy)}) rotate(${rot})`}>
      {LAYERS.map((L, li) => {
        const R = L.R * r
        const w = L.w * r
        const off = rnd(seed + li * 5) * 40
        return Array.from({ length: L.n }, (_, i) => {
          const a = off + (360 / L.n) * i + li * 17
          return (
            <g key={li + '_' + i} transform={`rotate(${f1(a)})`}>
              <path
                d={`M0 0C${f1(-w)} ${f1(-R * 0.35)} ${f1(-w * 0.8)} ${f1(-R * 0.95)} 0 ${f1(-R)}C${f1(w * 0.8)} ${f1(-R * 0.95)} ${f1(w)} ${f1(-R * 0.35)} 0 0Z`}
                fill={L.fill} stroke={L.st} strokeWidth=".6"
              />
              <path d={`M0 ${f1(-R * 0.18)}L0 ${f1(-R * 0.78)}`} stroke={L.st} strokeWidth=".4" opacity=".55" />
            </g>
          )
        })
      })}
      <circle r={r * 0.07} fill="#e6ecf5" />
    </g>
  )
}

function Blade({ x, y, a, L, w = 11, fill = '#8398b8', st = '#5f7497' }) {
  return (
    <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(a)})`}>
      <path
        d={`M0 0C${f1(L * 0.2)} ${f1(-w)} ${f1(L * 0.75)} ${f1(-w * 0.9)} ${f1(L)} 0C${f1(L * 0.75)} ${f1(w * 0.9)} ${f1(L * 0.2)} ${f1(w)} 0 0Z`}
        fill={fill} stroke={st} strokeWidth=".7"
      />
      <path d={`M2 0L${f1(L * 0.92)} 0`} stroke={st} strokeWidth=".55" opacity=".7" />
    </g>
  )
}

/* one corner cluster; drawn so its mass sits toward the lower-left of the box */
export function Flowers({ seed = 0 }) {
  const blades = [
    [100, 98, 128, 96, 12, '#8a9fbe'],
    [100, 98, 152, 92, 11, '#7b91b3'],
    [100, 98, 178, 88, 11, '#93a6c3'],
    [100, 98, 104, 84, 10, '#7b91b3'],
    [100, 98, 200, 70, 9, '#8a9fbe'],
    [100, 98, 76, 70, 9, '#93a6c3'],
  ]
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true">
      {blades.map(([x, y, a, L, w, fill], i) => (
        <Blade key={i} x={x} y={y} a={a + (rnd(i + seed) - 0.5) * 10} L={L} w={w} fill={fill} />
      ))}
      <Rose cx={104} cy={96} r={64} rot={seed * 23} seed={seed + 1} />
      <Rose cx={44} cy={152} r={36} rot={40 + seed * 11} seed={seed + 8} />
      <Rose cx={150} cy={160} r={17} rot={15} seed={seed + 14} />
    </svg>
  )
}

/* ───────── palm-frond shadow ───────── */
function Frond({ a, len, bend }) {
  const rad = (a * Math.PI) / 180
  const ca = rad - bend
  const P0 = [0, 0]
  const P1 = [Math.cos(ca) * len * 0.62, Math.sin(ca) * len * 0.62]
  const P2 = [Math.cos(rad) * len, Math.sin(rad) * len]
  const pt = (t) => [
    (1 - t) * (1 - t) * P0[0] + 2 * (1 - t) * t * P1[0] + t * t * P2[0],
    (1 - t) * (1 - t) * P0[1] + 2 * (1 - t) * t * P1[1] + t * t * P2[1],
  ]
  const tan = (t) => {
    const dx = 2 * (1 - t) * (P1[0] - P0[0]) + 2 * t * (P2[0] - P1[0])
    const dy = 2 * (1 - t) * (P1[1] - P0[1]) + 2 * t * (P2[1] - P1[1])
    return (Math.atan2(dy, dx) * 180) / Math.PI
  }
  const steps = 26
  const out = []
  for (let i = 3; i <= steps; i++) {
    const t = i / steps
    const [x, y] = pt(t)
    const ta = tan(t)
    const L = 62 * (1 - t * 0.78) + 6
    ;[-1, 1].forEach((s) => {
      const A = ta + s * (58 - t * 14) + (rnd(i * 3 + s + a) - 0.5) * 8
      out.push(
        <path
          key={i + '_' + s}
          transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(A)})`}
          d={`M0 0Q${f1(L * 0.5)} -3.4 ${f1(L)} 0Q${f1(L * 0.5)} 1.6 0 0Z`}
        />
      )
    })
  }
  return (
    <g>
      <path d={`M0 0Q${f1(P1[0])} ${f1(P1[1])} ${f1(P2[0])} ${f1(P2[1])}`} fill="none" stroke="#262a35" strokeWidth="1.6" />
      {out}
    </g>
  )
}

export const Palm = () => (
  <svg viewBox="0 0 300 300" aria-hidden="true">
    <g fill="#262a35">
      <Frond a={22} len={270} bend={0.28} />
      <Frond a={48} len={250} bend={0.3} />
      <Frond a={74} len={230} bend={0.26} />
    </g>
  </svg>
)

/* ───────── small ornaments ───────── */
export const Orn = () => (
  <div className="orn">
    <i />
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2Z" fill="currentColor" />
    </svg>
    <i />
  </div>
)

export const MapArt = () => (
  <svg viewBox="0 0 300 170" aria-hidden="true">
    <rect width="300" height="170" fill="#e8ecf6" />
    <rect x="14" y="14" width="86" height="54" rx="6" fill="#d3dcee" />
    <rect x="196" y="100" width="90" height="56" rx="6" fill="#d3dcee" />
    <rect x="214" y="18" width="70" height="46" rx="6" fill="#dde4f2" />
    <rect x="20" y="110" width="70" height="44" rx="6" fill="#dde4f2" />
    <path d="M-10 92C60 70 110 118 170 92S270 70 310 96" fill="none" stroke="#fff" strokeWidth="12" strokeLinecap="round" />
    <path d="M-10 92C60 70 110 118 170 92S270 70 310 96" fill="none" stroke="#f6f2f8" strokeWidth="7" strokeLinecap="round" />
    <path d="M150 -10C140 40 168 60 150 100S120 150 140 190" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
    <path d="M150 -10C140 40 168 60 150 100S120 150 140 190" fill="none" stroke="#f6f2f8" strokeWidth="5" strokeLinecap="round" />
    <ellipse cx="150" cy="106" rx="16" ry="4" fill="rgba(60,70,100,.22)" />
    <g className="pinb">
      <path d="M150 104C132 80 128 70 128 60a22 22 0 0 1 44 0c0 10-4 20-22 44Z" fill="#e48ab4" stroke="#b9618b" strokeWidth="1.5" />
      <circle cx="150" cy="60" r="9" fill="#f4f6fb" />
    </g>
  </svg>
)
