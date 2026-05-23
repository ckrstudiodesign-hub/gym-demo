import { motion } from 'framer-motion'
import { useState } from 'react'
import { Screen, Header } from '../components/Screen'
import { Icon } from '../lib/icons'
import { Tap } from '../components/ui'
import Avatar from '../components/Avatar'
import { MEMBERS } from '../data/members'
import { useNav } from '../nav'

const M = (id) => MEMBERS.find((m) => m.id === id)

const GROUPS = [
  {
    day: 'Today',
    date: '24 May 2026',
    rows: [
      { id: 'm04', time: '05:58', conf: 98.9 },
      { id: 'm09', time: '06:10', conf: 99.1 },
      { id: 'm01', time: '06:42', conf: 99.4 },
      { id: 'm02', time: '07:15', conf: 99.6 },
      { id: 'm06', time: '08:22', conf: 99.0 },
      { id: 'm07', time: '12:40', conf: 97.8 },
      { id: 'm10', time: '18:02', conf: 99.3 },
    ],
  },
  {
    day: 'Yesterday',
    date: '23 May 2026',
    rows: [
      { id: 'm03', time: '19:05', conf: 99.2 },
      { id: 'm01', time: '06:35', conf: 99.5 },
      { id: 'm10', time: '17:40', conf: 98.7 },
      { id: 'm06', time: '08:10', conf: 99.1 },
      { id: 'm04', time: '06:02', conf: 98.8 },
    ],
  },
]

export default function AttendanceHistory() {
  const { pop, openScan } = useNav()
  const [view, setView] = useState('All')

  return (
    <Screen>
      <Header title="Attendance" subtitle="Check-in history" onBack={pop}
        right={
          <Tap onClick={openScan} className="grid place-items-center rounded-2xl text-white"
               style={{ width: 42, height: 42, background: 'linear-gradient(135deg,#46C8FF,#B98CFF)', boxShadow: '0 10px 24px -8px rgba(120,160,255,0.7)' }}>
            <Icon name="scanFace" size={21} />
          </Tap>
        }
      />

      {/* summary */}
      <div className="px-5 grid grid-cols-3 gap-2.5">
        {[
          { v: '86', l: 'Today', c: '#1FA9E8' },
          { v: '640', l: 'This week', c: '#FF7A1A' },
          { v: '99.2%', l: 'AI accuracy', c: '#8B5CF6' },
        ].map((s, i) => (
          <motion.div key={s.l} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
                      className="glass hairline rounded-2xl p-3 text-center">
            <div className="font-display text-[20px] font-semibold tnum" style={{ color: s.c }}>{s.v}</div>
            <div className="text-[10.5px] text-graphite/50">{s.l}</div>
          </motion.div>
        ))}
      </div>

      <div className="flex gap-2 px-5 mt-4">
        {['All', 'AI Face', 'Manual'].map((v) => (
          <Tap key={v} onClick={() => setView(v)} className="px-3.5 py-1.5 rounded-full text-[12px] font-semibold"
               style={view === v ? { background: '#1C1A17', color: '#FCFAF5' } : { background: 'rgba(255,255,255,0.55)', color: '#6b6358', border: '1px solid rgba(255,255,255,0.7)' }}>
            {v}
          </Tap>
        ))}
      </div>

      {GROUPS.map((g, gi) => (
        <div key={g.day} className="px-5 mt-5">
          <div className="flex items-center justify-between mb-2.5">
            <h3 className="font-display text-[15px] font-semibold text-graphite">{g.day}</h3>
            <span className="text-[11px] text-graphite/45">{g.date} · {g.rows.length} check-ins</span>
          </div>
          <div className="relative pl-4">
            {/* timeline rail */}
            <div className="absolute left-[5px] top-2 bottom-2 w-px bg-graphite/12" />
            <div className="space-y-2.5">
              {g.rows.map((r, i) => {
                const m = M(r.id)
                return (
                  <motion.div
                    key={g.day + r.id + r.time}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i }}
                    className="relative"
                  >
                    <span className="absolute -left-[14px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-neural"
                          style={{ boxShadow: '0 0 8px rgba(94,234,212,0.8)' }} />
                    <div className="glass hairline rounded-2xl p-2.5 flex items-center gap-3">
                      <Avatar member={m} size={40} />
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-[14px] text-graphite truncate">{m.name}</div>
                        <div className="text-[11px] text-graphite/50 flex items-center gap-1">
                          <Icon name="scanFace" size={12} className="text-neon" /> AI Face · {r.conf}%
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-[14px] font-semibold tnum text-graphite">{r.time}</div>
                        <div className="text-[10px] text-[#1F9D6B] font-semibold">Verified</div>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      ))}
    </Screen>
  )
}
