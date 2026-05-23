import { motion } from 'framer-motion'
import { useState } from 'react'
import { Screen } from '../components/Screen'
import { Icon } from '../lib/icons'
import { Tap, SectionTitle, StatusDot } from '../components/ui'
import Counter from '../components/Counter'
import Logo from '../components/Logo'
import Avatar from '../components/Avatar'
import { AreaLine, Bars } from '../components/charts'
import { KPIS, WEEK_ATTENDANCE, PEAK_HOURS, CHECKINS, AI_INSIGHTS, MEMBERS, GYM } from '../data/members'
import { useNav } from '../nav'

const ACCENT = {
  warm: { c: '#FF7A1A', g: 'rgba(255,122,26,0.16)' },
  neon: { c: '#1FA9E8', g: 'rgba(70,200,255,0.16)' },
  amber: { c: '#E0941F', g: 'rgba(255,178,62,0.18)' },
  gold: { c: '#B8923F', g: 'rgba(212,175,106,0.18)' },
  holo: { c: '#8B5CF6', g: 'rgba(185,140,255,0.16)' },
}
const byId = (id) => MEMBERS.find((m) => m.id === id)

function KpiCard({ kpi, i }) {
  const a = ACCENT[kpi.accent]
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.05 * i, type: 'spring', stiffness: 240, damping: 22 }}
      whileTap={{ scale: 0.97 }}
      className="glass hairline rounded-3xl p-3.5 relative overflow-hidden"
    >
      <div className="absolute -right-6 -top-8 w-24 h-24 rounded-full blur-2xl" style={{ background: a.g }} />
      <div className="flex items-center justify-between">
        <span className="grid place-items-center rounded-xl" style={{ width: 32, height: 32, background: a.g, color: a.c }}>
          <Icon name={kpi.icon} size={17} />
        </span>
        {kpi.id === 'present' && <StatusDot status="active" />}
      </div>
      <div className="mt-3 font-display text-[23px] font-semibold text-graphite leading-none flex items-baseline">
        <Counter
          to={kpi.value}
          prefix={kpi.prefix || ''}
          decimals={kpi.id === 'accuracy' ? 1 : 0}
          suffix={kpi.id === 'accuracy' ? '%' : ''}
        />
        {kpi.id === 'present' && <span className="text-[12px] font-medium text-graphite/40 ml-1">/248</span>}
      </div>
      <div className="mt-1 flex items-center justify-between">
        <span className="text-[11px] font-medium text-graphite/55">{kpi.label}</span>
        <span
          className="text-[10px] font-bold flex items-center gap-0.5"
          style={{ color: kpi.up ? '#1F9D6B' : a.c }}
        >
          {kpi.up && <Icon name="trend" size={11} />}
          {kpi.delta}
        </span>
      </div>
    </motion.div>
  )
}

export default function Dashboard() {
  const { push, setTab, openScan } = useNav()
  const [range, setRange] = useState('Week')

  return (
    <Screen>
      {/* greeting header */}
      <div className="px-5 pt-14 flex items-center gap-3">
        <Logo size={44} orbit={false} />
        <div className="flex-1">
          <div className="text-[11px] font-semibold uppercase tracking-widest text-graphite/45">Good morning</div>
          <div className="font-display text-[19px] font-semibold text-graphite leading-tight">{GYM.name} · {GYM.branch.split(' ')[0]}</div>
        </div>
        <Tap onClick={() => push('settings')} className="grid place-items-center rounded-2xl glass" style={{ width: 42, height: 42 }}>
          <Icon name="settings" size={20} className="text-graphite" />
        </Tap>
      </div>

      {/* live status strip */}
      <div className="px-5 mt-3">
        <div className="glass-dark rounded-2xl px-4 py-2.5 flex items-center gap-2 text-ivory"
             style={{ background: 'linear-gradient(100deg,rgba(28,26,23,0.92),rgba(40,36,31,0.88))' }}>
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neural opacity-70" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-neural" />
          </span>
          <span className="text-[12px] font-medium">AI face engine <b className="text-neural">online</b> · 2 lanes active</span>
          <span className="ml-auto text-[11px] text-ivory/55 tnum">99.2% acc.</span>
        </div>
      </div>

      {/* KPI grid */}
      <div className="px-5 mt-4 grid grid-cols-2 gap-3">
        {KPIS.map((k, i) => (
          <KpiCard key={k.id} kpi={k} i={i} />
        ))}
      </div>

      {/* Attendance graph */}
      <div className="px-5 mt-6">
        <div className="glass hairline rounded-3xl p-4">
          <div className="flex items-center justify-between mb-1">
            <div>
              <div className="text-[11px] uppercase tracking-widest text-graphite/45 font-semibold">Attendance</div>
              <div className="font-display text-[18px] font-semibold text-graphite">Check-ins this week</div>
            </div>
            <div className="flex gap-1 glass rounded-full p-1">
              {['Week', 'Month'].map((r) => (
                <button
                  key={r}
                  onClick={() => setRange(r)}
                  className="text-[11px] font-semibold px-3 py-1 rounded-full transition-colors"
                  style={range === r ? { background: '#1C1A17', color: '#FCFAF5' } : { color: '#7d756a' }}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
          <div className="text-graphite mt-2">
            <AreaLine data={WEEK_ATTENDANCE} h={140} />
          </div>
          <div className="flex items-center gap-4 mt-1 text-[11px] text-graphite/55">
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-orange" /> 640 total visits</span>
            <span className="flex items-center gap-1.5"><Icon name="trend" size={12} className="text-[#1F9D6B]" /> Peak Sat · 118</span>
          </div>
        </div>
      </div>

      {/* Realtime check-in feed */}
      <div className="px-5 mt-6">
        <SectionTitle action="History" onAction={() => push('history')}>Live check-ins</SectionTitle>
        <div className="space-y-2">
          {CHECKINS.slice(0, 4).map((c, i) => {
            const m = byId(c.memberId)
            return (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + i * 0.08 }}
                className="glass hairline rounded-2xl p-2.5 flex items-center gap-3"
              >
                <Avatar member={m} size={42} ring="rgba(52,210,154,0.6)" />
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-[14px] text-graphite truncate">{m.name}</div>
                  <div className="text-[11px] text-graphite/50 flex items-center gap-1">
                    <Icon name="scanFace" size={12} className="text-neon" /> Face match · {c.confidence}%
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[13px] font-semibold tnum text-graphite">{c.time}</div>
                  <div className="text-[10px] text-[#1F9D6B] font-semibold">Checked in</div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Peak hours */}
      <div className="px-5 mt-6">
        <div className="glass hairline rounded-3xl p-4">
          <SectionTitle>Peak gym hours</SectionTitle>
          <div className="text-graphite -mt-1">
            <Bars data={PEAK_HOURS} h={130} accent="#FF7A1A" />
          </div>
          <div className="text-[11px] text-graphite/55 mt-1">Busiest at <b className="text-orange">6:00 PM</b> — floor at 100% capacity.</div>
        </div>
      </div>

      {/* AI insights */}
      <div className="mt-6">
        <div className="px-5"><SectionTitle>AI insights</SectionTitle></div>
        <div className="flex gap-3 overflow-x-auto no-scrollbar px-5 pb-1">
          {AI_INSIGHTS.map((ins, i) => {
            const a = ACCENT[ins.tone]
            return (
              <motion.div
                key={ins.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 * i }}
                className="shrink-0 w-[250px] rounded-3xl p-4 relative overflow-hidden glass-dark text-ivory"
              >
                <div className="absolute -right-8 -top-8 w-28 h-28 rounded-full blur-2xl" style={{ background: a.g }} />
                <div className="flex items-center gap-2 mb-2">
                  <span className="grid place-items-center rounded-lg" style={{ width: 26, height: 26, background: a.g, color: a.c }}>
                    <Icon name="ai" size={15} />
                  </span>
                  <span className="text-[10px] uppercase tracking-widest font-semibold" style={{ color: a.c }}>Neural insight</span>
                </div>
                <div className="font-display text-[15px] font-semibold leading-snug">{ins.title}</div>
                <p className="text-[11.5px] text-ivory/60 mt-1 leading-relaxed">{ins.body}</p>
                <Tap
                  onClick={() => (ins.tone === 'amber' ? setTab('reminders') : setTab('reports'))}
                  className="mt-3 text-[11px] font-semibold flex items-center gap-1"
                  style={{ color: a.c }}
                >
                  {ins.action} <Icon name="chevron" size={12} />
                </Tap>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* quick scan banner */}
      <div className="px-5 mt-6">
        <Tap
          onClick={openScan}
          className="w-full rounded-3xl p-4 flex items-center gap-3 text-white relative overflow-hidden"
          style={{ background: 'linear-gradient(110deg,#46C8FF,#7C7CFF 50%,#B98CFF)', boxShadow: '0 18px 50px -16px rgba(120,160,255,0.7)' }}
        >
          <div className="absolute inset-0 shimmer opacity-60" />
          <span className="relative grid place-items-center rounded-2xl bg-white/20" style={{ width: 46, height: 46 }}>
            <Icon name="scanFace" size={24} />
          </span>
          <div className="relative text-left flex-1">
            <div className="font-display text-[16px] font-semibold">Open AI Face Scanner</div>
            <div className="text-[11.5px] text-white/75">Mark attendance in under 0.4 seconds</div>
          </div>
          <Icon name="chevron" size={20} className="relative" />
        </Tap>
      </div>
    </Screen>
  )
}
