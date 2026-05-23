import { motion, AnimatePresence } from 'framer-motion'
import { useState, useMemo } from 'react'
import { Screen, Header } from '../components/Screen'
import { Icon } from '../lib/icons'
import { Tap, StatusDot, Pill } from '../components/ui'
import Avatar from '../components/Avatar'
import { Spark } from '../components/charts'
import { statusMeta } from '../lib/format'
import { useNav } from '../nav'
import { useMembers } from '../store/members'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'Active' },
  { id: 'expiring', label: 'Expiring' },
  { id: 'expired', label: 'Expired' },
  { id: 'inactive', label: 'Inactive' },
]

export function MemberRow({ m, i, onClick }) {
  const meta = statusMeta[m.status]
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ delay: Math.min(i * 0.04, 0.3), type: 'spring', stiffness: 260, damping: 24 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="glass hairline rounded-3xl p-3 flex items-center gap-3 cursor-pointer"
    >
      <Avatar member={m} size={52} ring={meta.glow} />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5">
          <span className="font-semibold text-[15px] text-graphite truncate">{m.name}</span>
          <span className="text-[12px]">{m.flag}</span>
          {m.faceRegistered && (
            <span className="grid place-items-center rounded-full bg-holo/15 text-holo" style={{ width: 16, height: 16 }} title="Face ID registered">
              <Icon name="face" size={11} />
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 mt-0.5">
          <Pill color={m.planAccent} bg={`${m.planAccent}22`}>{m.plan}</Pill>
          <span className="text-[11px] text-graphite/45 flex items-center gap-1">
            <Icon name="dumbbell" size={12} /> {m.attendance}
          </span>
        </div>
      </div>
      <div className="flex flex-col items-end gap-1">
        <StatusDot status={m.status} withLabel />
        <div className="text-graphite/30"><Spark data={m.visits12} accent={m.planAccent} w={58} h={20} /></div>
        <span className="text-[10.5px] font-semibold" style={{ color: m.daysLeft <= 7 ? meta.color : '#9a9186' }}>
          {m.daysLeft < 0 ? `${-m.daysLeft}d overdue` : `${m.daysLeft}d left`}
        </span>
      </div>
    </motion.div>
  )
}

export default function Members() {
  const { push } = useNav()
  const { members } = useMembers()
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState('all')

  const counts = useMemo(() => {
    const c = { all: members.length, active: 0, expiring: 0, expired: 0, inactive: 0 }
    members.forEach((m) => { c[m.status] = (c[m.status] || 0) + 1 })
    return c
  }, [members])

  const list = useMemo(() => {
    return members.filter((m) => {
      const okF = filter === 'all' || m.status === filter
      const okQ = !q || m.name.toLowerCase().includes(q.toLowerCase()) || m.phone.includes(q)
      return okF && okQ
    })
  }, [members, q, filter])

  return (
    <Screen>
      <Header
        title="Members"
        subtitle={`${members.length} enrolled · ${counts.active} active`}
        right={
          <Tap onClick={() => push('addMember')} className="grid place-items-center rounded-2xl text-white"
               style={{ width: 42, height: 42, background: 'linear-gradient(135deg,#FF7A1A,#FFB23E)', boxShadow: '0 10px 24px -8px rgba(255,138,40,0.7)' }}>
            <Icon name="plus" size={22} />
          </Tap>
        }
      />

      {/* search */}
      <div className="px-5 mt-1">
        <div className="glass hairline rounded-2xl flex items-center gap-2 px-3.5 py-3">
          <Icon name="search" size={18} className="text-graphite/40" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search name or number…"
            className="flex-1 bg-transparent outline-none text-[14px] text-graphite placeholder:text-graphite/35"
          />
          <Icon name="filter" size={18} className="text-graphite/40" />
        </div>
      </div>

      {/* filter chips */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar px-5 mt-3">
        {FILTERS.map((f) => {
          const active = filter === f.id
          return (
            <Tap
              key={f.id}
              onClick={() => setFilter(f.id)}
              className="shrink-0 px-3.5 py-1.5 rounded-full text-[12px] font-semibold transition-colors"
              style={active ? { background: '#1C1A17', color: '#FCFAF5' } : { background: 'rgba(255,255,255,0.55)', color: '#6b6358', border: '1px solid rgba(255,255,255,0.7)' }}
            >
              {f.label}
              <span className={active ? 'text-ivory/60 ml-1' : 'text-graphite/40 ml-1'}>{counts[f.id] ?? 0}</span>
            </Tap>
          )
        })}
      </div>

      {/* list */}
      <div className="px-5 mt-4 space-y-2.5">
        <AnimatePresence mode="popLayout">
          {list.map((m, i) => (
            <MemberRow key={m.id} m={m} i={i} onClick={() => push('member', { id: m.id })} />
          ))}
        </AnimatePresence>
        {list.length === 0 && (
          <div className="text-center text-graphite/40 text-sm py-12">No members match your search.</div>
        )}
      </div>
    </Screen>
  )
}
