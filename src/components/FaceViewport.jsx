import { motion } from 'framer-motion'

// Shared cinematic camera viewport with HUD, laser, oval guide and capture dots.
// subjectImg: optional image to show as the "live" subject.
export default function FaceViewport({ subjectImg, videoRef, accent = '#46C8FF', locked = false, progress = 0, scanning = true, height = 380 }) {
  const dots = Array.from({ length: 10 }, (_, i) => {
    const ang = (i / 10) * Math.PI * 2 - Math.PI / 2
    return { x: 50 + Math.cos(ang) * 33, y: 50 + Math.sin(ang) * 40, on: progress > i / 10 }
  })
  return (
    <div className="relative mx-auto rounded-[34px] overflow-hidden" style={{ width: 290, height, background: 'radial-gradient(circle at 50% 35%,#1b2330,#0a0d12)' }}>
      {/* subject */}
      {videoRef ? (
        <video ref={videoRef} autoPlay muted playsInline className="absolute inset-0 w-full h-full object-cover" style={{ transform: 'scaleX(-1)' }} />
      ) : subjectImg ? (
        <img src={subjectImg} alt="" className="absolute inset-0 w-full h-full object-cover opacity-90" />
      ) : (
        <div className="absolute inset-0 grid place-items-center">
          <svg width="150" height="180" viewBox="0 0 150 180" className="opacity-25">
            <circle cx="75" cy="62" r="42" fill="#5b6b82" />
            <path d="M18 180c0-38 26-58 57-58s57 20 57 58Z" fill="#5b6b82" />
          </svg>
        </div>
      )}
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,rgba(10,13,18,0.35),rgba(10,13,18,0.55))' }} />

      {/* grid overlay */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.14]" preserveAspectRatio="none">
        {[20, 40, 60, 80].map((p) => (
          <line key={'h' + p} x1="0" y1={`${p}%`} x2="100%" y2={`${p}%`} stroke={accent} strokeWidth="0.5" />
        ))}
        {[20, 40, 60, 80].map((p) => (
          <line key={'v' + p} x1={`${p}%`} y1="0" x2={`${p}%`} y2="100%" stroke={accent} strokeWidth="0.5" />
        ))}
      </svg>

      {/* oval face guide */}
      <motion.div
        className="absolute left-1/2 top-1/2 rounded-[50%]"
        style={{ width: 170, height: 215, x: '-50%', y: '-50%', border: `2px solid ${locked ? accent : 'rgba(255,255,255,0.4)'}`, boxShadow: locked ? `0 0 30px -4px ${accent}` : 'none' }}
        animate={locked ? { scale: [1, 1.015, 1] } : { scale: 1 }}
        transition={{ duration: 1.6, repeat: Infinity }}
      />

      {/* capture dots around oval */}
      {dots.map((d, i) => (
        <span
          key={i}
          className="absolute rounded-full transition-all duration-300"
          style={{
            left: `${d.x}%`, top: `${d.y}%`, width: 7, height: 7, transform: 'translate(-50%,-50%)',
            background: d.on ? accent : 'rgba(255,255,255,0.25)',
            boxShadow: d.on ? `0 0 10px ${accent}` : 'none',
          }}
        />
      ))}

      {/* scanning laser */}
      {scanning && (
        <motion.div
          className="absolute left-0 right-0 h-12 pointer-events-none"
          style={{ background: `linear-gradient(180deg,transparent,${accent}55,transparent)`, borderTop: `1.5px solid ${accent}`, borderBottom: `1.5px solid ${accent}` }}
          animate={{ top: ['8%', '78%', '8%'] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}

      {/* HUD corner brackets */}
      {[
        { t: 14, l: 14, b: 'TL' },
        { t: 14, r: 14, b: 'TR' },
        { btm: 14, l: 14, b: 'BL' },
        { btm: 14, r: 14, b: 'BR' },
      ].map((c, i) => (
        <span
          key={i}
          className="absolute"
          style={{
            top: c.t, left: c.l, right: c.r, bottom: c.btm, width: 26, height: 26,
            borderTop: c.t != null ? `2px solid ${accent}` : 'none',
            borderBottom: c.btm != null ? `2px solid ${accent}` : 'none',
            borderLeft: c.l != null ? `2px solid ${accent}` : 'none',
            borderRight: c.r != null ? `2px solid ${accent}` : 'none',
            borderTopLeftRadius: c.b === 'TL' ? 10 : 0,
            borderTopRightRadius: c.b === 'TR' ? 10 : 0,
            borderBottomLeftRadius: c.b === 'BL' ? 10 : 0,
            borderBottomRightRadius: c.b === 'BR' ? 10 : 0,
          }}
        />
      ))}

      {/* rec dot */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 text-[10px] font-semibold text-white/80 tracking-widest">
        <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" /> LIVE
      </div>
    </div>
  )
}
