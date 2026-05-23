import { useState } from 'react'
import { motion } from 'framer-motion'
import { Screen, Header } from '../components/Screen'
import { Icon } from '../lib/icons'
import { Tap } from '../components/ui'
import Logo from '../components/Logo'
import { GYM } from '../data/members'
import { useNav } from '../nav'

function Toggle({ on, set, color = '#FF7A1A' }) {
  return (
    <button onClick={() => set(!on)} className="relative rounded-full transition-colors shrink-0"
            style={{ width: 46, height: 28, background: on ? color : 'rgba(28,26,23,0.15)' }}>
      <motion.span layout transition={{ type: 'spring', stiffness: 500, damping: 32 }}
                   className="absolute top-1 w-5 h-5 rounded-full bg-white shadow"
                   style={{ left: on ? 22 : 4 }} />
    </button>
  )
}

function Row({ icon, title, desc, color = '#1C1A17', children, last }) {
  return (
    <div className={`flex items-center gap-3 py-3 ${last ? '' : 'border-b border-graphite/8'}`}>
      <span className="grid place-items-center rounded-xl shrink-0" style={{ width: 36, height: 36, background: `${color}18`, color }}>
        <Icon name={icon} size={18} />
      </span>
      <div className="flex-1 min-w-0">
        <div className="text-[14px] font-semibold text-graphite">{title}</div>
        {desc && <div className="text-[11px] text-graphite/45 leading-snug">{desc}</div>}
      </div>
      {children}
    </div>
  )
}

function Group({ title, children }) {
  return (
    <div className="px-5 mt-5">
      <div className="text-[11px] font-semibold uppercase tracking-widest text-graphite/40 ml-1 mb-2">{title}</div>
      <div className="glass hairline rounded-3xl px-4 py-1">{children}</div>
    </div>
  )
}

export default function Settings() {
  const { pop } = useNav()
  const [ai, setAi] = useState(true)
  const [liveness, setLiveness] = useState(true)
  const [autoCheck, setAutoCheck] = useState(true)
  const [dupe, setDupe] = useState(true)
  const [lateAlert, setLateAlert] = useState(false)
  const [waAuto, setWaAuto] = useState(true)
  const [dark, setDark] = useState(false)
  const [threshold, setThreshold] = useState(95)
  const [days, setDays] = useState(3)

  return (
    <Screen>
      <Header title="Settings" subtitle="Gym configuration" onBack={pop} />

      {/* branding */}
      <div className="px-5">
        <div className="glass hairline rounded-3xl p-4 flex items-center gap-3.5">
          <Logo size={56} />
          <div className="flex-1">
            <div className="font-display text-[18px] font-semibold text-graphite">{GYM.name}</div>
            <div className="text-[12px] text-graphite/50">{GYM.branch} · {GYM.location}</div>
          </div>
          <Tap className="rounded-2xl glass px-3 py-2 text-[12px] font-semibold text-graphite flex items-center gap-1.5">
            <Icon name="upload" size={15} /> Logo
          </Tap>
        </div>
      </div>

      <Group title="Facial recognition">
        <Row icon="face" title="AI face attendance" desc="Recognise members on entry" color="#8B5CF6">
          <Toggle on={ai} set={setAi} color="#8B5CF6" />
        </Row>
        <Row icon="shield" title="Liveness detection" desc="Block photo & video spoofing" color="#1FA9E8">
          <Toggle on={liveness} set={setLiveness} color="#1FA9E8" />
        </Row>
        <Row icon="scanFace" title="Auto check-in" desc="Mark attendance without tap" color="#34D29A" last>
          <Toggle on={autoCheck} set={setAutoCheck} color="#34D29A" />
        </Row>
        {/* threshold slider */}
        <div className="py-3 border-t border-graphite/8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[13px] font-semibold text-graphite">Match confidence threshold</span>
            <span className="text-[13px] font-bold tnum text-holo">{threshold}%</span>
          </div>
          <input type="range" min="80" max="99" value={threshold} onChange={(e) => setThreshold(+e.target.value)}
                 className="w-full accent-[#8B5CF6]" style={{ accentColor: '#8B5CF6' }} />
        </div>
      </Group>

      <Group title="Attendance">
        <Row icon="clock" title="Duplicate-scan window" desc="Ignore re-scans within 90 minutes" color="#FF7A1A">
          <Toggle on={dupe} set={setDupe} color="#FF7A1A" />
        </Row>
        <Row icon="bell" title="Late-entry alerts" desc="Notify on after-hours check-ins" color="#E0941F" last>
          <Toggle on={lateAlert} set={setLateAlert} color="#E0941F" />
        </Row>
      </Group>

      <Group title="WhatsApp reminders">
        <Row icon="whatsapp" title="Automated reminders" desc="Send renewals via WhatsApp Business" color="#12a350">
          <Toggle on={waAuto} set={setWaAuto} color="#25D366" />
        </Row>
        <Row icon="calendar" title="Notify before expiry" desc="Days ahead to send the first nudge" color="#1FA9E8" last>
          <div className="flex items-center gap-2.5">
            <Tap onClick={() => setDays((d) => Math.max(1, d - 1))} className="grid place-items-center rounded-lg glass text-graphite" style={{ width: 28, height: 28 }}><Icon name="x" size={13} /></Tap>
            <span className="font-display text-[16px] font-semibold tnum w-5 text-center">{days}</span>
            <Tap onClick={() => setDays((d) => Math.min(14, d + 1))} className="grid place-items-center rounded-lg glass text-graphite" style={{ width: 28, height: 28 }}><Icon name="plus" size={14} /></Tap>
          </div>
        </Row>
      </Group>

      <Group title="Appearance">
        <Row icon={dark ? 'moon' : 'sun'} title="Dark mode" desc="Cinematic night theme" color={dark ? '#8B5CF6' : '#FFB23E'} last>
          <Toggle on={dark} set={setDark} color="#8B5CF6" />
        </Row>
      </Group>

      <div className="px-5 mt-6 text-center">
        <div className="flex items-center justify-center gap-1.5 text-[11px] text-graphite/40">
          <Icon name="ai" size={13} /> Powered by FitDXB Neural Engine v2.4
        </div>
        <div className="text-[10px] text-graphite/30 mt-1">Build 2026.05 · Business Bay, Dubai</div>
      </div>
    </Screen>
  )
}
