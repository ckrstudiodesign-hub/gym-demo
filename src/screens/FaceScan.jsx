import { useEffect, useState, useCallback, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AmbientBackground from '../components/AmbientBackground'
import StatusBar from '../components/StatusBar'
import FaceViewport from '../components/FaceViewport'
import { Icon } from '../lib/icons'
import { Tap, GlowButton, Pill } from '../components/ui'
import Avatar from '../components/Avatar'
import { useNav } from '../nav'
import { useMembers } from '../store/members'

export default function FaceScan() {
  const { closeScan } = useNav()
  const { members } = useMembers()
  const [idx, setIdx] = useState(0)
  const [phase, setPhase] = useState('scan') // scan | match | done
  const [conf, setConf] = useState(41)

  // recognise newly face-registered members first, then the seed demo trio
  const queue = useMemo(() => {
    const custom = members.filter((m) => m.faceRegistered && m.id.startsWith('mx'))
    const base = ['m01', 'm04', 'm06'].map((id) => members.find((m) => m.id === id)).filter(Boolean)
    return [...custom, ...base]
  }, [members])
  const member = queue[idx % queue.length] || members[0]

  const run = useCallback(() => {
    setPhase('scan')
    setConf(41)
    const t1 = setTimeout(() => setPhase('match'), 1900)
    const t2 = setTimeout(() => setPhase('done'), 3200)
    return () => [t1, t2].forEach(clearTimeout)
  }, [])

  useEffect(() => run(), [run, idx])

  useEffect(() => {
    const target = phase === 'scan' ? 88 : phase === 'match' ? 99.4 : 99.4
    const iv = setInterval(() => setConf((c) => (c < target ? Math.min(target, c + (target - c) * 0.2 + 0.5) : target)), 55)
    return () => clearInterval(iv)
  }, [phase])

  const done = phase === 'done'
  const accent = done ? '#34D29A' : phase === 'match' ? '#B98CFF' : '#46C8FF'

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-[80]"
    >
      <AmbientBackground variant="ink" dust intense />
      <StatusBar dark={false} />

      {/* top bar */}
      <div className="absolute top-0 inset-x-0 pt-14 px-5 flex items-center justify-between z-20">
        <div className="flex items-center gap-2 text-ivory">
          <span className="grid place-items-center rounded-xl glass-dark" style={{ width: 36, height: 36 }}>
            <Icon name="scanFace" size={19} className="text-neon" />
          </span>
          <div>
            <div className="font-display text-[15px] font-semibold leading-tight">AI Attendance</div>
            <div className="text-[10.5px] text-ivory/55">Lane 1 · Bay Square</div>
          </div>
        </div>
        <Tap onClick={closeScan} className="grid place-items-center rounded-xl glass-dark text-ivory" style={{ width: 38, height: 38 }}>
          <Icon name="x" size={20} />
        </Tap>
      </div>

      {/* viewport */}
      <div className="relative px-5 mt-[120px]">
        <FaceViewport
          subjectImg={member.photo}
          accent={accent}
          locked={phase !== 'scan'}
          progress={done ? 1 : phase === 'match' ? 0.7 : conf / 100}
          scanning={!done}
          height={400}
        />

        {/* tracking label that floats on the face while scanning */}
        <AnimatePresence>
          {!done && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute left-1/2 -translate-x-1/2 top-[70px]"
            >
              <motion.div
                animate={{ x: [-4, 5, -3, 0], y: [0, -3, 3, 0] }}
                transition={{ duration: 1.6, repeat: Infinity }}
                className="px-2 py-0.5 rounded-md text-[10px] font-semibold tracking-wide"
                style={{ background: `${accent}cc`, color: '#06121c' }}
              >
                {phase === 'scan' ? 'FACE DETECTED' : 'MATCHING…'} · {conf.toFixed(0)}%
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* status text */}
      <div className="relative text-center px-7 mt-6">
        <AnimatePresence mode="wait">
          {!done ? (
            <motion.div key={phase} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
              <h2 className="font-display text-[21px] font-semibold text-ivory">
                {phase === 'scan' ? 'Scanning face…' : 'Identifying member…'}
              </h2>
              <p className="text-[12.5px] text-ivory/55 mt-1">
                {phase === 'scan' ? 'Neural engine analysing 128 facial points' : 'Cross-checking enrolled signatures'}
              </p>
              <div className="mt-3 inline-flex items-center gap-2 glass-dark rounded-full px-3 py-1.5 text-[12px] text-ivory">
                <Icon name="ai" size={14} className="text-neon" />
                <span className="tnum font-bold" style={{ color: accent }}>{conf.toFixed(1)}%</span>
                <span className="text-ivory/45">confidence</span>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      {/* recognized card */}
      <AnimatePresence>
        {done && (
          <motion.div
            initial={{ y: 320 }}
            animate={{ y: 0 }}
            transition={{ type: 'spring', stiffness: 220, damping: 26 }}
            className="absolute bottom-0 inset-x-0 z-30"
          >
            {/* celebratory glow */}
            <motion.div
              initial={{ scale: 0, opacity: 0.8 }} animate={{ scale: 4, opacity: 0 }}
              transition={{ duration: 1.2 }}
              className="absolute left-1/2 -top-10 -translate-x-1/2 w-40 h-40 rounded-full"
              style={{ background: 'radial-gradient(circle,#34D29A,transparent 70%)' }}
            />
            <div className="glass-dark rounded-t-[34px] px-6 pt-6 pb-9 text-ivory relative overflow-hidden"
                 style={{ boxShadow: '0 -20px 60px -10px rgba(52,210,154,0.35)' }}>
              <div className="absolute -top-16 inset-x-0 h-32 blur-3xl opacity-50" style={{ background: 'radial-gradient(circle,#34D29A,transparent 70%)' }} />
              <div className="relative flex items-center gap-2 justify-center text-neural text-[12px] font-semibold tracking-widest mb-3">
                <Icon name="check" size={16} strokeWidth={2.5} /> ATTENDANCE MARKED
              </div>
              <div className="relative flex items-center gap-4">
                <Avatar member={member} size={70} ring="rgba(52,210,154,0.7)" />
                <div className="flex-1">
                  <div className="text-[12px] text-ivory/55">Welcome back,</div>
                  <div className="font-display text-[24px] font-semibold leading-tight">{member.name.split(' ')[0]} {member.flag}</div>
                  <div className="flex items-center gap-2 mt-1.5">
                    <Pill color={member.planAccent} bg={`${member.planAccent}28`}>{member.plan}</Pill>
                    <span className="text-[11px] text-ivory/55 flex items-center gap-1"><Icon name="flame" size={12} className="text-orange" /> {member.streak + 1} day streak</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-display text-[20px] font-semibold tnum">09:41</div>
                  <div className="text-[10px] text-neural">Check-in #{member.attendance + 1}</div>
                </div>
              </div>

              <div className="relative grid grid-cols-3 gap-2 mt-5 text-center">
                {[
                  { l: 'Match', v: `${conf.toFixed(1)}%`, c: '#34D29A' },
                  { l: 'Scan time', v: '0.38s', c: '#46C8FF' },
                  { l: 'Days left', v: `${member.daysLeft}d`, c: member.daysLeft <= 7 ? '#FFB23E' : '#FCFAF5' },
                ].map((s) => (
                  <div key={s.l} className="glass-dark rounded-2xl py-2.5">
                    <div className="font-display text-[16px] font-semibold tnum" style={{ color: s.c }}>{s.v}</div>
                    <div className="text-[10px] text-ivory/45">{s.l}</div>
                  </div>
                ))}
              </div>

              <div className="relative flex gap-3 mt-5">
                <Tap onClick={closeScan} className="flex-1 rounded-2xl glass-dark py-3.5 font-semibold text-ivory text-center">Close</Tap>
                <GlowButton tone="ai" icon="scanFace" className="flex-1" onClick={() => setIdx((i) => i + 1)}>Scan next</GlowButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
