import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Screen, Header } from '../components/Screen'
import { Icon } from '../lib/icons'
import { Tap } from '../components/ui'
import Avatar from '../components/Avatar'
import { MEMBERS } from '../data/members'

const CATS = [
  { id: 'expiring', label: 'Expiring', icon: 'clock', color: '#E0941F' },
  { id: 'expired', label: 'Overdue', icon: 'bell', color: '#FF6B6B' },
  { id: 'inactive', label: 'Inactive', icon: 'pulse', color: '#9AA0A6' },
]

function message(m, cat) {
  const f = m.name.split(' ')[0]
  if (cat === 'expiring')
    return `Hi ${f}, your ${m.plan} membership expires in ${m.daysLeft} day${m.daysLeft === 1 ? '' : 's'} (${m.expiryDate}). Renew now to keep your ${m.streak}-day streak alive 💪 — FitDXB`
  if (cat === 'expired')
    return `Hi ${f}, your ${m.plan} membership expired on ${m.expiryDate}. Reactivate this week and we'll waive the joining fee 🎟️ — FitDXB`
  return `Hi ${f}, we miss you at FitDXB! It's been a while since your last visit (${m.lastVisit}). Come crush a session this week 🔥 — FitDXB`
}

export default function Reminders() {
  const [cat, setCat] = useState('expiring')
  const [sent, setSent] = useState({})
  const [toast, setToast] = useState(null)

  const list = MEMBERS.filter((m) => m.status === cat)
  const send = (m) => {
    setSent((s) => ({ ...s, [m.id]: 'sending' }))
    setTimeout(() => {
      setSent((s) => ({ ...s, [m.id]: 'done' }))
      setToast(m.name.split(' ')[0])
      setTimeout(() => setToast(null), 2200)
    }, 1100)
  }
  const counts = {
    expiring: MEMBERS.filter((m) => m.status === 'expiring').length,
    expired: MEMBERS.filter((m) => m.status === 'expired').length,
    inactive: MEMBERS.filter((m) => m.status === 'inactive').length,
  }

  return (
    <Screen>
      <Header title="Reminder Center" subtitle="WhatsApp automation"
        right={
          <span className="grid place-items-center rounded-2xl text-white" style={{ width: 42, height: 42, background: 'linear-gradient(135deg,#25D366,#12a350)', boxShadow: '0 10px 24px -8px rgba(37,211,102,0.7)' }}>
            <Icon name="whatsapp" size={22} />
          </span>
        }
      />

      {/* category stats */}
      <div className="px-5 grid grid-cols-3 gap-2.5">
        {CATS.map((c) => {
          const active = cat === c.id
          return (
            <Tap key={c.id} onClick={() => setCat(c.id)}
                 className="rounded-2xl p-3 text-center transition-all"
                 style={active ? { background: `${c.color}1c`, border: `1.5px solid ${c.color}` } : { background: 'rgba(255,255,255,0.5)', border: '1.5px solid rgba(255,255,255,0.7)' }}>
              <span className="grid place-items-center mx-auto rounded-xl mb-1" style={{ width: 30, height: 30, background: `${c.color}22`, color: c.color }}>
                <Icon name={c.icon} size={16} />
              </span>
              <div className="font-display text-[19px] font-semibold" style={{ color: c.color }}>{counts[c.id]}</div>
              <div className="text-[10.5px] text-graphite/55">{c.label}</div>
            </Tap>
          )
        })}
      </div>

      {/* list */}
      <div className="px-5 mt-5 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-[15px] font-semibold text-graphite">{list.length} reminder{list.length === 1 ? '' : 's'} ready</h3>
          <Tap onClick={() => list.forEach((m, i) => setTimeout(() => send(m), i * 250))}
               className="text-[12px] font-semibold flex items-center gap-1 text-[#12a350]">
            <Icon name="send" size={14} /> Send all
          </Tap>
        </div>

        {list.map((m, i) => {
          const st = sent[m.id]
          return (
            <motion.div key={m.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
                        className="glass hairline rounded-3xl p-3.5">
              <div className="flex items-center gap-3">
                <Avatar member={m} size={44} />
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-[14px] text-graphite">{m.name}</div>
                  <div className="text-[11px] text-graphite/50">{m.whatsapp}</div>
                </div>
                <Tap
                  onClick={() => !st && send(m)}
                  className="grid place-items-center rounded-xl text-white px-3.5 h-9 text-[12px] font-semibold gap-1.5 flex items-center"
                  style={{ background: st === 'done' ? '#1F9D6B' : 'linear-gradient(135deg,#25D366,#12a350)', boxShadow: '0 8px 18px -8px rgba(37,211,102,0.7)', minWidth: 86 }}
                >
                  {st === 'sending' ? (
                    <motion.span animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}>
                      <Icon name="spark" size={15} />
                    </motion.span>
                  ) : st === 'done' ? (
                    <><Icon name="check" size={15} /> Sent</>
                  ) : (
                    <><Icon name="send" size={15} /> Send</>
                  )}
                </Tap>
              </div>

              {/* whatsapp preview bubble */}
              <div className="mt-3 ml-1 relative">
                <div className="rounded-2xl rounded-tl-md px-3.5 py-2.5 text-[12.5px] leading-relaxed relative"
                     style={{ background: 'linear-gradient(180deg,#dcf8c6,#d2f4b8)', color: '#0c2a16' }}>
                  {message(m, cat)}
                  <div className="flex items-center justify-end gap-1 mt-1 text-[10px]" style={{ color: '#5a8a64' }}>
                    9:41 AM
                    <svg width="15" height="11" viewBox="0 0 16 11" fill="none" style={{ color: st === 'done' ? '#34B7F1' : '#7faa86' }}>
                      <path d="M1 6l3 3 6-7M6 9l1 1 6-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              </div>
            </motion.div>
          )
        })}

        {list.length === 0 && <div className="text-center text-graphite/40 text-sm py-12">No members in this category 🎉</div>}
      </div>

      {/* success toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed left-1/2 -translate-x-1/2 bottom-28 z-[90] glass-dark rounded-2xl px-4 py-3 flex items-center gap-2.5 text-ivory"
            style={{ boxShadow: '0 18px 40px -12px rgba(37,211,102,0.5)' }}
          >
            <span className="grid place-items-center rounded-full" style={{ width: 30, height: 30, background: '#25D366' }}>
              <Icon name="check" size={17} strokeWidth={2.5} />
            </span>
            <div>
              <div className="text-[13px] font-semibold">Reminder sent to {toast}</div>
              <div className="text-[10.5px] text-ivory/55">Delivered via WhatsApp Business</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Screen>
  )
}
