import { motion } from 'framer-motion'

// FitDXB monogram — a glowing hex badge with an orbiting AI ring.
export default function Logo({ size = 56, orbit = true, glow = true }) {
  const r = size / 2
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      {orbit && (
        <motion.div
          className="absolute rounded-full"
          style={{ width: size * 1.28, height: size * 1.28, border: '1.5px dashed rgba(255,160,70,0.4)' }}
          animate={{ rotate: 360 }}
          transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
        >
          <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full"
                style={{ background: '#46C8FF', boxShadow: '0 0 10px #46C8FF' }} />
        </motion.div>
      )}
      <div
        className="relative grid place-items-center"
        style={{
          width: size,
          height: size,
          borderRadius: size * 0.32,
          background: 'linear-gradient(150deg,#FF7A1A,#FFB23E 55%,#E6C690)',
          boxShadow: glow
            ? '0 10px 30px -6px rgba(255,138,40,0.7), inset 0 1px 0 rgba(255,255,255,0.5)'
            : 'inset 0 1px 0 rgba(255,255,255,0.4)',
        }}
      >
        <svg viewBox="0 0 24 24" width={size * 0.56} height={size * 0.56}>
          <path
            d="M7 5h11M7 5v14M7 12h8"
            fill="none"
            stroke="#1C1A17"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="17.5" cy="16.5" r="2.4" fill="none" stroke="#1C1A17" strokeWidth="2" />
        </svg>
      </div>
    </div>
  )
}
