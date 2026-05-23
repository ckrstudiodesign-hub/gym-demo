import { motion } from 'framer-motion'
import { useMemo } from 'react'

// Drifting, breathing mesh-gradient blobs + floating neural dust.
// variant: 'cream' (light luxury) | 'ink' (dark AI cinematic)
export default function AmbientBackground({ variant = 'cream', dust = true, intense = false }) {
  const cream = variant === 'cream'

  const blobs = cream
    ? [
        { c: '#FFB23E', x: '-12%', y: '-8%', s: 320, d: 0 },
        { c: '#FF7A1A', x: '78%', y: '6%', s: 280, d: 2 },
        { c: '#E6C690', x: '60%', y: '78%', s: 360, d: 4 },
        { c: '#FFC9A3', x: '-6%', y: '70%', s: 300, d: 1 },
      ]
    : [
        { c: '#46C8FF', x: '-10%', y: '-6%', s: 320, d: 0 },
        { c: '#B98CFF', x: '74%', y: '4%', s: 300, d: 2 },
        { c: '#5EEAD4', x: '64%', y: '80%', s: 280, d: 4 },
        { c: '#3A6CFF', x: '-8%', y: '74%', s: 320, d: 1 },
      ]

  const dots = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        left: Math.random() * 100,
        bottom: -10 - Math.random() * 20,
        size: 2 + Math.random() * 4,
        dur: 9 + Math.random() * 10,
        delay: Math.random() * 8,
      })),
    [],
  )

  return (
    <div className={`absolute inset-0 overflow-hidden ${cream ? 'ambient-cream' : 'ambient-ink'}`}>
      <div className="mesh-field" style={{ opacity: intense ? 1 : cream ? 0.85 : 0.95 }}>
        {blobs.map((b, i) => (
          <motion.span
            key={i}
            className="mesh-blob"
            style={{ background: b.c, width: b.s, height: b.s, left: b.x, top: b.y }}
            animate={{
              x: [0, 28, -22, 0],
              y: [0, -26, 18, 0],
              scale: [1, 1.12, 0.94, 1],
            }}
            transition={{ duration: 18 + b.d * 2, repeat: Infinity, ease: 'easeInOut', delay: b.d }}
          />
        ))}
      </div>

      {/* fine grain / vignette for depth */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: cream
            ? 'radial-gradient(120% 80% at 50% 0%, transparent 55%, rgba(120,80,30,0.06))'
            : 'radial-gradient(120% 90% at 50% 10%, transparent 50%, rgba(0,0,0,0.55))',
        }}
      />

      {dust && (
        <div className="neural-dust absolute inset-0 pointer-events-none">
          {dots.map((d, i) => (
            <span
              key={i}
              style={{
                left: `${d.left}%`,
                bottom: `${d.bottom}%`,
                width: d.size,
                height: d.size,
                animationDuration: `${d.dur}s`,
                animationDelay: `${d.delay}s`,
                background: cream
                  ? 'radial-gradient(circle, rgba(255,160,70,0.9), transparent)'
                  : 'radial-gradient(circle, rgba(120,200,255,0.95), transparent)',
              }}
            />
          ))}
        </div>
      )}
    </div>
  )
}
