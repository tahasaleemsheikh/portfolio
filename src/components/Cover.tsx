import type { ReactNode } from 'react'
import type { Motif, Tone } from '../data/projects'

const tones: Record<Tone, { bg: string; fg: string; ac: string; mute: string }> = {
  ink: { bg: '#141413', fg: '#ecebe6', ac: '#ff6236', mute: '#2c2c29' },
  accent: { bg: '#e2471b', fg: '#141413', ac: '#f1efe9', mute: '#c63d14' },
  forest: { bg: '#1e3a2f', fg: '#e7eee9', ac: '#f2c14e', mute: '#2d5042' },
  navy: { bg: '#18233f', fg: '#e8ebf4', ac: '#ff7a4d', mute: '#27355d' },
  sand: { bg: '#e3dccb', fg: '#141413', ac: '#e2471b', mute: '#d0c6af' },
  plum: { bg: '#3b1f33', fg: '#f2e8ee', ac: '#ff9f6b', mute: '#55304a' },
}

/** Deterministic 0..1 noise so covers look hand-placed but never change between renders. */
const rnd = (i: number) => {
  const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453
  return x - Math.floor(x)
}
const range = (n: number) => Array.from({ length: n }, (_, i) => i)

type C = (typeof tones)[Tone]

function Tickets({ c }: { c: C }) {
  const tags = ['open', 'SLA 2h', 'resolved', 'assigned', 'escalated']
  return (
    <>
      {range(5).map((i) => {
        const y = 42 + i * 46
        return (
          <g key={i}>
            <rect x="40" y={y} width="320" height="36" rx="3" fill={c.mute} />
            <circle cx="60" cy={y + 18} r="5" fill={i === 4 ? c.ac : c.fg} opacity={i === 4 ? 1 : 0.7} />
            <rect x="78" y={y + 11} width={110 + rnd(i) * 80} height="6" rx="1" fill={c.fg} opacity="0.85" />
            <rect x="78" y={y + 22} width={50 + rnd(i + 9) * 40} height="4" rx="1" fill={c.fg} opacity="0.35" />
            <text x="346" y={y + 22} textAnchor="end" fontSize="10" fontFamily="Geist Mono, monospace" fill={i === 4 ? c.ac : c.fg} opacity="0.8">
              {tags[i]}
            </text>
          </g>
        )
      })}
    </>
  )
}

function Plots({ c }: { c: C }) {
  // A little site plan: blocks of plots split by roads, coloured Low / Medium / High.
  const cells: ReactNode[] = []
  range(5).forEach((r) =>
    range(8).forEach((col) => {
      const x = 34 + col * 40 + (col >= 4 ? 14 : 0)
      const y = 40 + r * 44 + (r >= 3 ? 12 : 0)
      const v = rnd(r * 8 + col)
      const fill = v > 0.62 ? c.ac : v > 0.3 ? c.fg : c.mute
      cells.push(<rect key={`${r}-${col}`} x={x} y={y} width="34" height="38" rx="1.5" fill={fill} opacity={fill === c.fg ? 0.75 : 1} />)
    }),
  )
  return (
    <>
      {cells}
      <text x="34" y="282" fontSize="10" fontFamily="Geist Mono, monospace" fill={c.fg} opacity="0.6">
        LOW · MEDIUM · HIGH
      </text>
    </>
  )
}

function Waves({ c }: { c: C }) {
  return (
    <>
      {range(4).map((k) => {
        const pts = range(21).map((s) => {
          const x = s * 20
          const y = 110 + k * 38 + Math.sin(s / 2.6 + k * 1.7) * (16 + rnd(k) * 14) + Math.sin(s / 1.3 + k) * 6
          return `${x},${y.toFixed(1)}`
        })
        return <path key={k} d={`M0,300 L${pts.join(' L')} L400,300 Z`} fill={k === 1 ? c.ac : c.fg} opacity={k === 1 ? 0.95 : 0.12 + k * 0.12} />
      })}
    </>
  )
}

function Scatter({ c }: { c: C }) {
  const centers = [
    { x: 125, y: 115, col: c.fg },
    { x: 280, y: 100, col: c.ac },
    { x: 205, y: 215, col: c.fg },
  ]
  return (
    <>
      <path d="M60 175 C 160 150, 230 160, 360 140" stroke={c.fg} strokeOpacity="0.35" strokeDasharray="4 5" fill="none" />
      <path d="M215 40 C 200 120, 240 180, 250 270" stroke={c.fg} strokeOpacity="0.35" strokeDasharray="4 5" fill="none" />
      {centers.map((ce, k) =>
        range(34).map((i) => {
          const a = rnd(k * 100 + i) * Math.PI * 2
          const d = Math.sqrt(rnd(k * 100 + i + 50)) * 62
          return (
            <circle
              key={`${k}-${i}`}
              cx={ce.x + Math.cos(a) * d}
              cy={ce.y + Math.sin(a) * d * 0.8}
              r="3.4"
              fill={ce.col}
              opacity={k === 2 ? 0.45 : 0.9}
            />
          )
        }),
      )}
    </>
  )
}

function Graph({ c }: { c: C }) {
  const n = [
    [60, 80], [140, 50], [230, 90], [330, 60], [100, 170], [190, 170], [290, 160], [150, 250], [260, 240], [350, 220],
  ]
  const edges = [[0, 1], [1, 2], [2, 3], [0, 4], [1, 5], [2, 5], [2, 6], [3, 6], [4, 5], [5, 6], [4, 7], [5, 7], [5, 8], [6, 8], [6, 9], [8, 9]]
  const path = [[0, 4], [4, 5], [5, 8], [8, 9]]
  const onPath = new Set([0, 4, 5, 8, 9])
  return (
    <>
      {edges.map(([a, b], i) => (
        <line key={i} x1={n[a][0]} y1={n[a][1]} x2={n[b][0]} y2={n[b][1]} stroke={c.fg} strokeOpacity="0.3" strokeWidth="1.5" />
      ))}
      {path.map(([a, b], i) => (
        <line key={`p${i}`} x1={n[a][0]} y1={n[a][1]} x2={n[b][0]} y2={n[b][1]} stroke={c.ac} strokeWidth="3" />
      ))}
      {n.map(([x, y], i) => (
        <circle key={`n${i}`} cx={x} cy={y} r="7" fill={onPath.has(i) ? c.ac : c.bg} stroke={onPath.has(i) ? c.ac : c.fg} strokeWidth="1.5" />
      ))}
    </>
  )
}

function Terminal({ c }: { c: C }) {
  const lines = ['$ ./minios --cores 4 --ram 2048', '[boot] kernel mode ........ ok', '[sched] round robin, q = 4ms', 'pid 1012  notepad   RUNNING', 'pid 1013  calc      READY', 'pid 1014  clock     SLEEPING', '$ _']
  return (
    <>
      {lines.map((l, i) => (
        <text key={i} x="34" y={58 + i * 31} fontSize="14.5" fontFamily="Geist Mono, monospace" fill={i === 0 || i === 6 ? c.ac : c.fg} opacity={i === 0 || i === 6 ? 1 : 0.8}>
          {l}
        </text>
      ))}
    </>
  )
}

function Bars({ c }: { c: C }) {
  return (
    <>
      <line x1="40" y1="250" x2="360" y2="250" stroke={c.fg} strokeOpacity="0.5" />
      {range(9).map((i) => {
        const h = 40 + rnd(i + 3) * 150
        return <rect key={i} x={48 + i * 35} y={250 - h} width="24" height={h} fill={i === 5 ? c.ac : c.fg} opacity={i === 5 ? 1 : 0.75} />
      })}
      {range(4).map((i) => (
        <line key={`g${i}`} x1="40" x2="360" y1={70 + i * 45} y2={70 + i * 45} stroke={c.fg} strokeOpacity="0.12" strokeDasharray="2 4" />
      ))}
    </>
  )
}

function Dashboard({ c }: { c: C }) {
  return (
    <>
      <rect x="30" y="36" width="64" height="228" rx="3" fill={c.mute} />
      {range(5).map((i) => (
        <rect key={i} x="42" y={56 + i * 22} width={i === 1 ? 40 : 30} height="5" rx="1" fill={i === 1 ? c.ac : c.fg} opacity={i === 1 ? 1 : 0.5} />
      ))}
      {range(3).map((i) => (
        <g key={`s${i}`}>
          <rect x={108 + i * 88} y="36" width="80" height="62" rx="3" fill={c.mute} />
          <rect x={118 + i * 88} y="50" width="30" height="4" fill={c.fg} opacity="0.45" />
          <rect x={118 + i * 88} y="66" width={36 + rnd(i) * 20} height="14" fill={i === 0 ? c.ac : c.fg} opacity={i === 0 ? 1 : 0.85} />
        </g>
      ))}
      {range(6).map((i) => (
        <rect key={`r${i}`} x="108" y={112 + i * 26} width="256" height="18" rx="2" fill={c.mute} opacity={i % 2 ? 0.6 : 1} />
      ))}
    </>
  )
}

function Grid({ c }: { c: C }) {
  return (
    <>
      {range(7).map((r) =>
        range(11).map((col) => {
          const v = rnd(r * 11 + col + 7)
          const fill = v > 0.86 ? c.ac : v > 0.5 ? c.fg : c.mute
          return <rect key={`${r}-${col}`} x={38 + col * 30} y={46 + r * 30} width="24" height="24" fill={fill} opacity={fill === c.fg ? 0.7 : 1} />
        }),
      )}
    </>
  )
}

const motifs: Record<Motif, (p: { c: C }) => ReactNode> = {
  tickets: Tickets,
  plots: Plots,
  waves: Waves,
  scatter: Scatter,
  graph: Graph,
  terminal: Terminal,
  bars: Bars,
  dashboard: Dashboard,
  grid: Grid,
}

export function Cover({ motif, tone, className = '' }: { motif: Motif; tone: Tone; className?: string }) {
  const c = tones[tone]
  const Art = motifs[motif]
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className={className} role="presentation" aria-hidden="true">
      <rect width="400" height="300" fill={c.bg} />
      <Art c={c} />
    </svg>
  )
}
