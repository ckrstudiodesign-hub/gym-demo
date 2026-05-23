import { motion } from 'framer-motion'

// Catmull-Rom -> cubic bezier for buttery smooth lines
function smoothPath(pts) {
  if (pts.length < 2) return ''
  let d = `M ${pts[0].x} ${pts[0].y}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[i + 2] || p2
    const c1x = p1.x + (p2.x - p0.x) / 6
    const c1y = p1.y + (p2.y - p0.y) / 6
    const c2x = p2.x - (p3.x - p1.x) / 6
    const c2y = p2.y - (p3.y - p1.y) / 6
    d += ` C ${c1x} ${c1y} ${c2x} ${c2y} ${p2.x} ${p2.y}`
  }
  return d
}

export function AreaLine({ data, w = 320, h = 140, accent = '#FF8A33', accent2 = '#FFB23E', pad = 14 }) {
  const max = Math.max(...data.map((d) => d.value)) * 1.12
  const min = Math.min(...data.map((d) => d.value)) * 0.8
  const span = max - min || 1
  const pts = data.map((d, i) => ({
    x: pad + (i * (w - pad * 2)) / (data.length - 1),
    y: h - pad - ((d.value - min) / span) * (h - pad * 2),
    label: d.day || d.label || d.m,
    value: d.value,
  }))
  const line = smoothPath(pts)
  const area = `${line} L ${pts[pts.length - 1].x} ${h - pad} L ${pts[0].x} ${h - pad} Z`
  const id = 'al' + accent.replace('#', '')

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full overflow-visible">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity="0.32" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </linearGradient>
        <linearGradient id={id + 's'} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={accent} />
          <stop offset="100%" stopColor={accent2} />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((g) => (
        <line key={g} x1={pad} x2={w - pad} y1={pad + g * (h - pad * 2)} y2={pad + g * (h - pad * 2)}
              stroke="currentColor" strokeOpacity="0.08" strokeDasharray="2 5" />
      ))}
      <motion.path d={area} fill={`url(#${id})`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.8 }} />
      <motion.path
        d={line}
        fill="none"
        stroke={`url(#${id}s)`}
        strokeWidth="3"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
      />
      {pts.map((p, i) => (
        <motion.circle
          key={i}
          cx={p.x}
          cy={p.y}
          r={i === pts.length - 1 ? 4.5 : 0}
          fill="#fff"
          stroke={accent}
          strokeWidth="3"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.1, type: 'spring', stiffness: 400, damping: 16 }}
        />
      ))}
      {pts.map((p, i) => (
        <text key={'t' + i} x={p.x} y={h - 1} textAnchor="middle" fontSize="9" fill="currentColor" fillOpacity="0.5" className="font-sans">
          {p.label}
        </text>
      ))}
    </svg>
  )
}

export function Bars({ data, w = 320, h = 150, accent = '#FF7A1A', pad = 14, highlightMax = true }) {
  const max = Math.max(...data.map((d) => d.v ?? d.value))
  const bw = (w - pad * 2) / data.length
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full overflow-visible">
      <defs>
        <linearGradient id="barg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accent} />
          <stop offset="100%" stopColor={accent} stopOpacity="0.35" />
        </linearGradient>
      </defs>
      {data.map((d, i) => {
        const val = d.v ?? d.value
        const bh = (val / max) * (h - pad * 2 - 14)
        const x = pad + i * bw + bw * 0.22
        const isMax = highlightMax && val === max
        return (
          <g key={i}>
            <motion.rect
              x={x}
              width={bw * 0.56}
              rx={5}
              initial={{ height: 0, y: h - pad - 14 }}
              animate={{ height: bh, y: h - pad - 14 - bh }}
              transition={{ delay: 0.15 + i * 0.05, type: 'spring', stiffness: 220, damping: 22 }}
              fill={isMax ? accent : 'url(#barg)'}
              style={isMax ? { filter: `drop-shadow(0 6px 14px ${accent}66)` } : undefined}
            />
            <text x={x + bw * 0.28} y={h - 2} textAnchor="middle" fontSize="8.5" fill="currentColor" fillOpacity="0.5">
              {d.h ?? d.day ?? d.m ?? d.label}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

export function Donut({ value = 99.2, size = 132, stroke = 13, accent = '#B98CFF', accent2 = '#46C8FF', label = 'AI Accuracy' }) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const off = c - (value / 100) * c
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id="dg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={accent} />
            <stop offset="100%" stopColor={accent2} />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="currentColor" strokeOpacity="0.1" strokeWidth={stroke} />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="url(#dg)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: off }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          style={{ filter: `drop-shadow(0 0 8px ${accent}88)` }}
        />
      </svg>
      <div className="absolute text-center">
        <div className="font-display text-2xl font-semibold tnum">{value}%</div>
        <div className="text-[10px] uppercase tracking-wider opacity-55">{label}</div>
      </div>
    </div>
  )
}

// Tiny inline sparkline for member cards
export function Spark({ data, w = 64, h = 24, accent = '#FF8A33' }) {
  const max = Math.max(...data, 1)
  const min = Math.min(...data)
  const span = max - min || 1
  const pts = data.map((v, i) => ({
    x: (i * w) / (data.length - 1),
    y: h - ((v - min) / span) * (h - 4) - 2,
  }))
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} className="overflow-visible">
      <motion.path
        d={smoothPath(pts)}
        fill="none"
        stroke={accent}
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1, ease: 'easeOut' }}
      />
    </svg>
  )
}
