import { motion } from 'framer-motion'
import { useEffect } from 'react'
import AmbientBackground from '../components/AmbientBackground'
import Logo from '../components/Logo'

export default function Splash({ onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2900)
    return () => clearTimeout(t)
  }, [onDone])

  return (
    <div className="absolute inset-0 grid place-items-center">
      <AmbientBackground variant="ink" dust intense />
      {/* expanding glow ring on entry */}
      <motion.div
        className="absolute rounded-full"
        style={{ width: 200, height: 200, background: 'radial-gradient(circle,rgba(255,138,40,0.35),transparent 70%)' }}
        initial={{ scale: 0.2, opacity: 0 }}
        animate={{ scale: 3.5, opacity: [0, 0.8, 0] }}
        transition={{ duration: 2.4, ease: 'easeOut' }}
      />

      <div className="relative flex flex-col items-center">
        <motion.div
          initial={{ scale: 0.4, opacity: 0, rotate: -20 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 180, damping: 14 }}
        >
          <Logo size={92} />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="font-display text-[40px] font-semibold mt-7 tracking-tight"
        >
          <span className="text-ivory">Fit</span>
          <span className="text-gradient-warm">DXB</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="flex items-center gap-2 mt-1"
        >
          <span className="h-px w-6 bg-gradient-to-r from-transparent to-neon/70" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.32em] text-ivory/70">
            AI Attendance
          </span>
          <span className="h-px w-6 bg-gradient-to-l from-transparent to-holo/70" />
        </motion.div>

        {/* progress */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-14 w-44 h-[3px] rounded-full overflow-hidden bg-white/10"
        >
          <motion.div
            className="h-full rounded-full"
            style={{ background: 'linear-gradient(90deg,#46C8FF,#B98CFF,#FF8A33)' }}
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ delay: 1, duration: 1.7, ease: 'easeInOut' }}
          />
        </motion.div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.55 }}
          transition={{ delay: 1.3 }}
          className="text-[10.5px] text-ivory mt-4 tracking-wide"
        >
          Initialising neural face engine…
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-12 text-[10px] uppercase tracking-[0.3em] text-ivory/60"
      >
        Business Bay · Dubai
      </motion.div>
    </div>
  )
}
