import { Screen, Header } from '../components/Screen'
import { Icon } from '../lib/icons'
import { Tap, StatusDot, Pill, GlowButton } from '../components/ui'
import Avatar from '../components/Avatar'
import { AreaLine } from '../components/charts'
import { statusMeta } from '../lib/format'
import { useNav } from '../nav'
import { useMember } from '../store/members'

function Stat({ icon, value, label, accent }) {
  return (
    <div className="glass hairline rounded-2xl p-3 flex-1 text-center">
      <span className="grid place-items-center mx-auto rounded-xl mb-1.5" style={{ width: 30, height: 30, background: `${accent}22`, color: accent }}>
        <Icon name={icon} size={16} />
      </span>
      <div className="font-display text-[19px] font-semibold text-graphite tnum">{value}</div>
      <div className="text-[10.5px] text-graphite/50">{label}</div>
    </div>
  )
}

function ContactRow({ icon, label, value, action, tone = '#1C1A17', onClick }) {
  return (
    <div className="flex items-center gap-3 py-2.5">
      <span className="grid place-items-center rounded-xl glass" style={{ width: 38, height: 38, color: tone }}>
        <Icon name={icon} size={18} />
      </span>
      <div className="flex-1 min-w-0">
        <div className="text-[10.5px] text-graphite/45 uppercase tracking-wide">{label}</div>
        <div className="text-[14px] font-medium text-graphite truncate">{value}</div>
      </div>
      {action && (
        <Tap onClick={onClick} className="grid place-items-center rounded-xl" style={{ width: 36, height: 36, background: `${tone}18`, color: tone }}>
          <Icon name={action} size={17} />
        </Tap>
      )}
    </div>
  )
}

export default function MemberDetail({ id }) {
  const { pop, push, openScan } = useNav()
  const m = useMember(id)
  if (!m) return null
  const meta = statusMeta[m.status]
  // membership progress (rough visual)
  const total = 30
  const pct = Math.max(6, Math.min(100, ((total - Math.max(m.daysLeft, 0)) / total) * 100))

  return (
    <Screen>
      <Header
        title="Member profile"
        onBack={pop}
        right={
          <Tap className="grid place-items-center rounded-2xl glass" style={{ width: 42, height: 42 }}>
            <Icon name="edit" size={19} className="text-graphite" />
          </Tap>
        }
      />

      {/* hero */}
      <div className="px-5">
        <div className="glass hairline rounded-[28px] p-5 flex flex-col items-center text-center relative overflow-hidden">
          <div className="absolute -top-10 inset-x-0 h-28 blur-2xl opacity-40" style={{ background: `radial-gradient(circle at 50% 0,${m.planAccent},transparent 70%)` }} />
          <Avatar member={m} size={92} ring={meta.glow} />
          <div className="mt-3 flex items-center gap-2">
            <h2 className="font-display text-[22px] font-semibold text-graphite">{m.name}</h2>
            <span className="text-[16px]">{m.flag}</span>
          </div>
          <div className="text-[12.5px] text-graphite/50 mt-0.5">{m.nationality} · {m.gender} · {m.age} yrs</div>
          <div className="flex items-center gap-2 mt-3 flex-wrap justify-center">
            <Pill color={m.planAccent} bg={`${m.planAccent}22`}><Icon name="star" size={12} /> {m.plan}</Pill>
            <StatusDot status={m.status} withLabel />
            {m.faceRegistered
              ? <Pill color="#8B5CF6" bg="rgba(139,92,246,0.14)"><Icon name="face" size={12} /> Face ID</Pill>
              : <Pill color="#9a9186" bg="rgba(28,26,23,0.06)"><Icon name="face" size={12} /> No Face ID</Pill>}
          </div>
          <div className="text-[12px] text-graphite/55 mt-2 flex items-center gap-1.5">
            <Icon name="dumbbell" size={14} className="text-orange" /> {m.trainer}
          </div>
        </div>
      </div>

      {/* quick stats */}
      <div className="px-5 mt-3 flex gap-2.5">
        <Stat icon="pulse" value={m.attendance} label="Total visits" accent="#1FA9E8" />
        <Stat icon="flame" value={`${m.streak}d`} label="Streak" accent="#FF7A1A" />
        <Stat icon="clock" value={m.daysLeft < 0 ? `${-m.daysLeft}d` : `${m.daysLeft}d`} label={m.daysLeft < 0 ? 'Overdue' : 'Remaining'} accent={meta.color} />
      </div>

      {/* membership timeline */}
      <div className="px-5 mt-4">
        <div className="glass hairline rounded-3xl p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-display text-[15px] font-semibold text-graphite">Membership</h3>
            <Tap onClick={() => push('plans')} className="text-[11px] font-semibold text-orange">Change plan</Tap>
          </div>
          <div className="flex justify-between text-[11px] text-graphite/50 mb-1.5">
            <span>Joined {m.joinDate}</span>
            <span style={{ color: meta.color }}>Expires {m.expiryDate}</span>
          </div>
          <div className="h-2.5 rounded-full bg-graphite/8 overflow-hidden">
            <div className="h-full rounded-full" style={{ width: `${pct}%`, background: `linear-gradient(90deg,${m.planAccent},${meta.color})` }} />
          </div>
          {m.daysLeft <= 7 && (
            <div className="mt-3 flex items-center gap-2 rounded-2xl px-3 py-2 text-[12px] font-medium"
                 style={{ background: `${meta.color}18`, color: meta.color }}>
              <Icon name="bell" size={15} />
              {m.daysLeft < 0 ? 'Membership expired — send renewal' : `Expires in ${m.daysLeft} day${m.daysLeft === 1 ? '' : 's'} — send reminder`}
            </div>
          )}
        </div>
      </div>

      {/* attendance graph */}
      <div className="px-5 mt-4">
        <div className="glass hairline rounded-3xl p-4 text-graphite">
          <h3 className="font-display text-[15px] font-semibold mb-1">Attendance trend</h3>
          <AreaLine data={m.visits12.map((v, i) => ({ label: `${i + 1}`, value: v }))} h={120} accent={m.planAccent} accent2={m.planAccent} />
        </div>
      </div>

      {/* contact */}
      <div className="px-5 mt-4">
        <div className="glass hairline rounded-3xl px-4 py-1.5 divide-y divide-graphite/8">
          <ContactRow icon="phone" label="Phone" value={m.phone} action="phone" tone="#1FA9E8" />
          <ContactRow icon="whatsapp" label="WhatsApp" value={m.whatsapp} action="send" tone="#1FA350" onClick={() => push('reminders')} />
          <ContactRow icon="shield" label="Emergency contact" value={m.emergency} tone="#FF6B6B" />
        </div>
      </div>

      {/* actions */}
      <div className="px-5 mt-5 grid grid-cols-2 gap-3">
        <GlowButton tone="whatsapp" icon="whatsapp" onClick={() => push('reminders')}>Remind</GlowButton>
        <GlowButton tone="ai" icon="scanFace" onClick={openScan}>Check in</GlowButton>
        <Tap onClick={() => push('faceRegister', { id: m.id })} className="col-span-2 rounded-2xl glass hairline py-3.5 flex items-center justify-center gap-2 font-semibold text-graphite">
          <Icon name="face" size={19} className="text-holo" /> Re-register face ID
        </Tap>
      </div>
    </Screen>
  )
}
