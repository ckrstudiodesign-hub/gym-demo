import { motion } from 'framer-motion'
import { useState } from 'react'
import { Screen, Header } from '../components/Screen'
import { Icon } from '../lib/icons'
import { Tap } from '../components/ui'
import { AreaLine, Bars, Donut } from '../components/charts'
import { WEEK_ATTENDANCE, MEMBER_GROWTH, PEAK_HOURS, REPORT_STATS, PLANS } from '../data/members'

const DIST = [
  { label: 'Active', v: 198, c: '#34D29A' },
  { label: 'Expiring', v: 14, c: '#FFB23E' },
  { label: 'Expired', v: 22, c: '#FF6B6B' },
  { label: 'Inactive', v: 14, c: '#9AA0A6' },
]

function Card({ title, sub, children, accent }) {
  return (
    <div className="glass hairline rounded-3xl p-4 relative overflow-hidden">
      {accent && <div className="absolute -right-8 -top-10 w-28 h-28 rounded-full blur-2xl" style={{ background: `${accent}22` }} />}
      <div className="relative flex items-center justify-between mb-2">
        <div>
          <div className="font-display text-[15px] font-semibold text-graphite">{title}</div>
          {sub && <div className="text-[11px] text-graphite/45">{sub}</div>}
        </div>
      </div>
      <div className="relative text-graphite">{children}</div>
    </div>
  )
}

export default function Reports() {
  const [range, setRange] = useState('Month')
  const total = DIST.reduce((s, d) => s + d.v, 0)

  return (
    <Screen>
      <Header title="Reports" subtitle="Analytics & insights"
        right={
          <Tap className="grid place-items-center rounded-2xl glass" style={{ width: 42, height: 42 }}>
            <Icon name="upload" size={19} className="text-graphite" />
          </Tap>
        }
      />

      <div className="flex gap-1 px-5 glass rounded-full p-1 mx-5 w-fit">
        {['Week', 'Month', 'Year'].map((r) => (
          <button key={r} onClick={() => setRange(r)} className="text-[12px] font-semibold px-4 py-1.5 rounded-full transition-colors"
                  style={range === r ? { background: '#1C1A17', color: '#FCFAF5' } : { color: '#7d756a' }}>
            {r}
          </button>
        ))}
      </div>

      {/* AI success hero */}
      <div className="px-5 mt-4">
        <div className="rounded-3xl p-4 text-ivory relative overflow-hidden glass-dark">
          <div className="absolute -left-10 -bottom-12 w-40 h-40 rounded-full blur-3xl" style={{ background: 'rgba(185,140,255,0.4)' }} />
          <div className="relative flex items-center gap-4">
            <div className="text-neon"><Donut value={REPORT_STATS.aiSuccess} size={120} label="AI success" /></div>
            <div className="flex-1 space-y-2.5">
              {[
                { l: 'Avg scan time', v: `${REPORT_STATS.avgScanMs}ms`, c: '#46C8FF' },
                { l: 'False rejects', v: `${REPORT_STATS.falseRejects}%`, c: '#FFB23E' },
                { l: 'Member retention', v: `${REPORT_STATS.retention}%`, c: '#34D29A' },
              ].map((s) => (
                <div key={s.l} className="flex items-center justify-between">
                  <span className="text-[12px] text-ivory/60">{s.l}</span>
                  <span className="font-display text-[16px] font-semibold tnum" style={{ color: s.c }}>{s.v}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative mt-3 text-[11.5px] text-ivory/55 flex items-center gap-1.5">
            <Icon name="ai" size={14} className="text-holo" /> {REPORT_STATS.monthlyCheckins.toLocaleString()} AI check-ins processed this month
          </div>
        </div>
      </div>

      <div className="px-5 mt-4 space-y-4">
        <Card title="Attendance trend" sub="Daily check-ins · this week" accent="#FF7A1A">
          <AreaLine data={WEEK_ATTENDANCE} h={140} />
        </Card>

        <Card title="Member growth" sub="Total members · 6 months" accent="#34D29A">
          <AreaLine data={MEMBER_GROWTH} h={130} accent="#34D29A" accent2="#5EEAD4" />
          <div className="text-[11px] text-graphite/55 mt-1 flex items-center gap-1">
            <Icon name="trend" size={12} className="text-[#1F9D6B]" /> +66 members since December · +36%
          </div>
        </Card>

        <Card title="Peak gym hours" sub="Avg occupancy by hour" accent="#46C8FF">
          <Bars data={PEAK_HOURS} h={130} accent="#1FA9E8" />
        </Card>

        {/* expiry / membership distribution */}
        <Card title="Membership status" sub={`${total} members`} accent="#FFB23E">
          <div className="flex h-3 rounded-full overflow-hidden mb-3">
            {DIST.map((d, i) => (
              <motion.div key={d.label} initial={{ width: 0 }} animate={{ width: `${(d.v / total) * 100}%` }}
                          transition={{ delay: 0.2 + i * 0.1, ease: 'easeOut' }} style={{ background: d.c }} />
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2">
            {DIST.map((d) => (
              <div key={d.label} className="flex items-center gap-2 text-[12px]">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: d.c }} />
                <span className="text-graphite/60">{d.label}</span>
                <span className="ml-auto font-semibold tnum text-graphite">{d.v}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* revenue by plan */}
        <Card title="Revenue by plan" sub="Active distribution" accent="#B98CFF">
          <div className="space-y-2.5">
            {PLANS.map((p) => {
              const max = Math.max(...PLANS.map((x) => x.members))
              return (
                <div key={p.id} className="flex items-center gap-2.5">
                  <span className="text-[12px] text-graphite/65 w-24 truncate">{p.name}</span>
                  <div className="flex-1 h-2.5 rounded-full bg-graphite/8 overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${(p.members / max) * 100}%` }}
                                transition={{ ease: 'easeOut', duration: 0.9 }}
                                className="h-full rounded-full" style={{ background: p.accent }} />
                  </div>
                  <span className="text-[11px] font-semibold tnum text-graphite w-7 text-right">{p.members}</span>
                </div>
              )
            })}
          </div>
        </Card>
      </div>
    </Screen>
  )
}
