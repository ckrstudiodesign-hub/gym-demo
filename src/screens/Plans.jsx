import { motion } from 'framer-motion'
import { Screen, Header } from '../components/Screen'
import { Icon } from '../lib/icons'
import { Tap } from '../components/ui'
import { PLANS } from '../data/members'
import { useNav } from '../nav'

export default function Plans() {
  const { pop } = useNav()
  const revenue = PLANS.reduce((s, p) => s + p.price * p.members * (p.cycle === 'year' ? 1 / 12 : p.cycle === '3 months' ? 1 / 3 : 1), 0)

  return (
    <Screen>
      <Header title="Membership plans" subtitle="5 active tiers" onBack={pop} />

      {/* summary banner */}
      <div className="px-5">
        <div className="rounded-3xl p-4 text-white relative overflow-hidden" style={{ background: 'linear-gradient(120deg,#1C1A17,#3a3128)' }}>
          <div className="absolute -right-6 -top-8 w-32 h-32 rounded-full blur-2xl" style={{ background: 'rgba(255,138,40,0.4)' }} />
          <div className="relative flex items-center justify-between">
            <div>
              <div className="text-[11px] uppercase tracking-widest text-white/55">Projected monthly</div>
              <div className="font-display text-[26px] font-semibold tnum">AED {Math.round(revenue).toLocaleString()}</div>
              <div className="text-[11px] text-white/55 mt-0.5">across {PLANS.reduce((s, p) => s + p.members, 0)} memberships</div>
            </div>
            <span className="grid place-items-center rounded-2xl bg-white/10" style={{ width: 50, height: 50 }}>
              <Icon name="coin" size={26} className="text-amber" />
            </span>
          </div>
        </div>
      </div>

      <div className="px-5 mt-5 space-y-3.5">
        {PLANS.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07, type: 'spring', stiffness: 240, damping: 22 }}
            className="glass hairline rounded-3xl p-4 relative overflow-hidden"
            style={p.popular ? { border: `1.5px solid ${p.accent}`, boxShadow: `0 18px 50px -18px ${p.accent}` } : undefined}
          >
            <div className="absolute -right-8 -top-10 w-28 h-28 rounded-full blur-2xl" style={{ background: `${p.accent}33` }} />
            {p.popular && (
              <span className="absolute top-3.5 right-3.5 text-[10px] font-bold px-2.5 py-1 rounded-full text-white flex items-center gap-1"
                    style={{ background: p.accent }}>
                <Icon name="star" size={11} /> POPULAR
              </span>
            )}
            <div className="flex items-center gap-2.5">
              <span className="grid place-items-center rounded-2xl" style={{ width: 44, height: 44, background: `${p.accent}22`, color: p.accent }}>
                <Icon name="id" size={22} />
              </span>
              <div>
                <div className="font-display text-[17px] font-semibold text-graphite">{p.name}</div>
                <div className="text-[11px] text-graphite/50 flex items-center gap-1"><Icon name="users" size={12} /> {p.members} members</div>
              </div>
            </div>

            <div className="mt-3 flex items-baseline gap-1">
              <span className="font-display text-[28px] font-semibold text-graphite tnum">AED {p.price.toLocaleString()}</span>
              <span className="text-[13px] text-graphite/45">/ {p.cycle}</span>
            </div>

            <div className="mt-3 space-y-1.5">
              {p.perks.map((perk) => (
                <div key={perk} className="flex items-center gap-2 text-[12.5px] text-graphite/70">
                  <span className="grid place-items-center rounded-full" style={{ width: 17, height: 17, background: `${p.accent}22`, color: p.accent }}>
                    <Icon name="check" size={11} strokeWidth={2.5} />
                  </span>
                  {perk}
                </div>
              ))}
            </div>

            <div className="mt-4 flex gap-2.5">
              <Tap className="flex-1 rounded-2xl py-2.5 text-[13px] font-semibold text-white text-center" style={{ background: p.accent }}>
                Assign to member
              </Tap>
              <Tap className="grid place-items-center rounded-2xl glass" style={{ width: 44, color: '#1C1A17' }}>
                <Icon name="edit" size={18} />
              </Tap>
            </div>
          </motion.div>
        ))}
      </div>
    </Screen>
  )
}
