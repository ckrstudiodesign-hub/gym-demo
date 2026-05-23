import { useEffect, useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AmbientBackground from '../components/AmbientBackground'
import StatusBar from '../components/StatusBar'
import { Header } from '../components/Screen'
import FaceViewport from '../components/FaceViewport'
import { Icon } from '../lib/icons'
import { GlowButton, Tap } from '../components/ui'
import { useNav } from '../nav'
import { useMember, useMembers } from '../store/members'

const STEPS = [
  { p: 'detect', t: 'Detecting face…', s: 'Position your face inside the frame', conf: 0 },
  { p: 'align', t: 'Aligning facial geometry', s: 'Hold still — keep eyes level', conf: 0.45 },
  { p: 'capture', t: 'Capturing 128-point face map', s: 'Mapping neural signature', conf: 0.8 },
  { p: 'success', t: 'Face registered', s: 'Neural signature stored securely', conf: 1 },
]

export default function FaceRegister({ id }) {
  const { pop, reset, setTab } = useNav()
  const { updateMember } = useMembers()
  const member = useMember(id)
  const isNew = id && id.startsWith('mx')

  const [step, setStep] = useState(0)
  const [conf, setConf] = useState(62)
  const [useCam, setUseCam] = useState(false)
  const [captured, setCaptured] = useState(null)
  const videoRef = useRef(null)
  const streamRef = useRef(null)

  // step timeline
  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 1200),
      setTimeout(() => setStep(2), 2500),
      setTimeout(() => setStep(3), 4300),
    ]
    return () => timers.forEach(clearTimeout)
  }, [])

  // live camera is opt-in (tap to grant) so it never blocks unattended flows
  const enableCamera = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false })
      streamRef.current = stream
      setUseCam(true)
    } catch { /* denied / no device — keep photo fallback */ }
  }, [])

  // release camera on unmount
  useEffect(() => () => streamRef.current?.getTracks().forEach((t) => t.stop()), [])

  // attach stream once the <video> is mounted
  useEffect(() => {
    if (useCam && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current
    }
  }, [useCam])

  // ramp confidence
  useEffect(() => {
    const target = [78, 91, 98, 99.6][step]
    const iv = setInterval(() => {
      setConf((c) => (c < target ? Math.min(target, c + (target - c) * 0.18 + 0.4) : target))
    }, 60)
    return () => clearInterval(iv)
  }, [step])

  const done = STEPS[step].p === 'success'

  // on success: snapshot the face, persist it, release the camera
  useEffect(() => {
    if (!done) return
    let photo = member?.photo || ''
    const v = videoRef.current
    if (useCam && v && v.videoWidth) {
      try {
        const c = document.createElement('canvas')
        c.width = v.videoWidth
        c.height = v.videoHeight
        const ctx = c.getContext('2d')
        ctx.translate(c.width, 0)
        ctx.scale(-1, 1) // un-mirror to match the live preview
        ctx.drawImage(v, 0, 0, c.width, c.height)
        photo = c.toDataURL('image/jpeg', 0.85)
      } catch { /* keep fallback */ }
    }
    setCaptured(photo)
    setUseCam(false)
    streamRef.current?.getTracks().forEach((t) => t.stop())
    if (id) updateMember(id, { faceRegistered: true, ...(photo ? { photo } : {}) })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done])

  const cur = STEPS[step]

  return (
    <div className="absolute inset-0">
      <AmbientBackground variant="ink" dust intense />
      <StatusBar dark={false} />
      <Header title="Face registration" subtitle={isNew ? 'New member' : member?.name} onBack={pop} light />

      <div className="relative px-5 mt-2">
        <FaceViewport
          videoRef={useCam ? videoRef : undefined}
          subjectImg={useCam ? undefined : captured || member?.photo}
          accent={done ? '#34D29A' : '#46C8FF'}
          locked={step >= 1}
          progress={done ? 1 : cur.conf}
          scanning={!done}
        />

        <AnimatePresence>
          {done && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="absolute inset-x-0 top-[150px] grid place-items-center pointer-events-none"
            >
              <motion.div
                initial={{ scale: 0.3 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 240, damping: 14 }}
                className="grid place-items-center rounded-full"
                style={{ width: 92, height: 92, background: 'rgba(52,210,154,0.18)', border: '2px solid #34D29A', boxShadow: '0 0 40px -4px #34D29A' }}
              >
                <Icon name="check" size={50} className="text-neural" strokeWidth={2.4} />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {!done && (
        <div className="relative flex justify-center mt-4">
          {useCam ? (
            <span className="glass-dark rounded-full px-3 py-1.5 text-[11px] text-ivory/80 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" /> Live camera on
            </span>
          ) : (
            <Tap onClick={enableCamera} className="glass-dark rounded-full px-4 py-2 text-[12px] font-semibold text-ivory flex items-center gap-2">
              <Icon name="camera" size={15} className="text-neon" /> Use live camera
            </Tap>
          )}
        </div>
      )}

      <div className="relative px-7 mt-5 text-center">
        <AnimatePresence mode="wait">
          <motion.div key={cur.p} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
            <h2 className="font-display text-[22px] font-semibold" style={{ color: done ? '#34D29A' : '#FCFAF5' }}>
              {done ? 'Face Registered Successfully' : cur.t}
            </h2>
            <p className="text-[13px] text-ivory/55 mt-1">
              {done && member ? `${member.name.split(' ')[0]}'s neural signature stored securely` : cur.s}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="mt-6 glass-dark rounded-2xl px-4 py-3 max-w-[300px] mx-auto">
          <div className="flex items-center justify-between text-[11px] text-ivory/60 mb-2">
            <span className="flex items-center gap-1.5"><Icon name="ai" size={13} className="text-neon" /> Match confidence</span>
            <span className="tnum font-bold" style={{ color: done ? '#34D29A' : '#46C8FF' }}>{conf.toFixed(1)}%</span>
          </div>
          <div className="h-2 rounded-full bg-white/10 overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ width: `${conf}%`, background: done ? 'linear-gradient(90deg,#34D29A,#5EEAD4)' : 'linear-gradient(90deg,#46C8FF,#B98CFF)' }}
              transition={{ ease: 'easeOut' }}
            />
          </div>
          <div className="flex justify-between mt-2.5 text-[10px] text-ivory/40">
            <span className={step >= 0 ? 'text-neon' : ''}>● Detect</span>
            <span className={step >= 1 ? 'text-neon' : ''}>● Align</span>
            <span className={step >= 2 ? 'text-neon' : ''}>● Map</span>
            <span className={done ? 'text-neural' : ''}>● Store</span>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {done && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="absolute bottom-8 inset-x-0 px-7">
            <GlowButton tone="ai" icon="check" className="w-full" onClick={() => { reset(); setTab('members') }}>
              Done — back to members
            </GlowButton>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
