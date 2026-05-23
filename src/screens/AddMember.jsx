import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Screen, Header } from '../components/Screen'
import { Icon } from '../lib/icons'
import { Tap, GlowButton } from '../components/ui'
import { PLANS, TRAINERS } from '../data/members'
import { useNav } from '../nav'
import { useMembers, draftToMember, fmtDate } from '../store/members'

function Field({ label, icon, children }) {
  return (
    <label className="block">
      <span className="text-[11px] font-semibold uppercase tracking-wide text-graphite/45 ml-1">{label}</span>
      <div className="glass hairline rounded-2xl flex items-center gap-2.5 px-3.5 py-3 mt-1.5">
        {icon && <Icon name={icon} size={17} className="text-graphite/40" />}
        {children}
      </div>
    </label>
  )
}
const inputCls = 'flex-1 bg-transparent outline-none text-[14px] text-graphite placeholder:text-graphite/30'
const TODAY = fmtDate(new Date(2026, 4, 24))

export default function AddMember() {
  const { pop, push, reset, setTab } = useNav()
  const { addMember } = useMembers()
  const fileRef = useRef(null)

  const [photo, setPhoto] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [gender, setGender] = useState('Male')
  const [age, setAge] = useState('')
  const [joinDate, setJoinDate] = useState(TODAY)
  const [planId, setPlanId] = useState('core')
  const [trainer, setTrainer] = useState(TRAINERS[0])
  const [emergency, setEmergency] = useState('')

  const onFile = (e) => {
    const f = e.target.files?.[0]
    if (!f) return
    const r = new FileReader()
    r.onload = () => setPhoto(r.result)
    r.readAsDataURL(f)
  }

  const draft = () =>
    draftToMember({ photo, name, phone, whatsapp, gender, age, joinDate, planId, trainer, emergency })

  const saveOnly = () => {
    addMember(draft())
    reset()
    setTab('members')
  }
  const saveAndRegister = () => {
    const id = addMember(draft())
    push('faceRegister', { id })
  }

  return (
    <Screen padBottom={false} dust={false}>
      <Header title="Add member" subtitle="New enrolment" onBack={pop} />

      {/* hidden file input */}
      <input ref={fileRef} type="file" accept="image/*" capture="user" onChange={onFile} className="hidden" />

      {/* profile capture */}
      <div className="px-5 flex flex-col items-center mt-1">
        <motion.button whileTap={{ scale: 0.96 }} onClick={() => fileRef.current?.click()} className="relative">
          <div className="grid place-items-center rounded-[28px] glass hairline overflow-hidden" style={{ width: 104, height: 104 }}>
            {photo ? (
              <img src={photo} alt="" className="w-full h-full object-cover" />
            ) : (
              <Icon name="camera" size={34} className="text-graphite/35" />
            )}
          </div>
          <span className="absolute -bottom-1 -right-1 grid place-items-center rounded-full text-white"
                style={{ width: 34, height: 34, background: 'linear-gradient(135deg,#FF7A1A,#FFB23E)', boxShadow: '0 6px 16px -4px rgba(255,138,40,0.8)' }}>
            <Icon name={photo ? 'edit' : 'plus'} size={17} />
          </span>
        </motion.button>
        <div className="text-[12px] text-graphite/50 mt-2">{photo ? 'Tap to change photo' : 'Upload photo or capture from camera'}</div>
      </div>

      <div className="px-5 mt-5 space-y-3.5">
        <Field label="Full name" icon="id">
          <input value={name} onChange={(e) => setName(e.target.value)} className={inputCls} placeholder="e.g. Layla Hassan" />
        </Field>

        <div className="grid grid-cols-2 gap-3">
          <Field label="Phone" icon="phone"><input value={phone} onChange={(e) => setPhone(e.target.value)} className={inputCls} placeholder="+971 5_ ___ ____" inputMode="tel" /></Field>
          <Field label="WhatsApp" icon="whatsapp"><input value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} className={inputCls} placeholder="+971 5_ ___ ____" inputMode="tel" /></Field>
        </div>

        {/* gender segmented */}
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wide text-graphite/45 ml-1">Gender</span>
          <div className="glass hairline rounded-2xl p-1 mt-1.5 flex">
            {['Male', 'Female'].map((g) => (
              <button key={g} onClick={() => setGender(g)} className="flex-1 py-2.5 rounded-xl text-[13px] font-semibold transition-colors relative">
                {gender === g && <motion.span layoutId="genderpill" className="absolute inset-0 rounded-xl" style={{ background: '#1C1A17' }} />}
                <span className="relative" style={{ color: gender === g ? '#FCFAF5' : '#7d756a' }}>{g}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Field label="Age" icon="users"><input value={age} onChange={(e) => setAge(e.target.value)} className={inputCls} placeholder="28" inputMode="numeric" /></Field>
          <Field label="Join date" icon="calendar"><input value={joinDate} onChange={(e) => setJoinDate(e.target.value)} className={inputCls} placeholder={TODAY} /></Field>
        </div>

        {/* plan select */}
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wide text-graphite/45 ml-1">Membership plan</span>
          <div className="flex gap-2 overflow-x-auto no-scrollbar mt-1.5 pb-1">
            {PLANS.map((p) => {
              const sel = planId === p.id
              return (
                <Tap key={p.id} onClick={() => setPlanId(p.id)}
                     className="shrink-0 rounded-2xl px-3.5 py-2.5 text-left transition-all"
                     style={sel
                       ? { background: `${p.accent}1f`, border: `1.5px solid ${p.accent}`, boxShadow: `0 8px 20px -10px ${p.accent}` }
                       : { background: 'rgba(255,255,255,0.5)', border: '1.5px solid rgba(255,255,255,0.7)' }}>
                  <div className="text-[13px] font-semibold text-graphite">{p.name}</div>
                  <div className="text-[11px]" style={{ color: p.accent }}>AED {p.price}/{p.cycle}</div>
                </Tap>
              )
            })}
          </div>
        </div>

        {/* trainer */}
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wide text-graphite/45 ml-1">Trainer assigned</span>
          <div className="flex gap-2 overflow-x-auto no-scrollbar mt-1.5 pb-1">
            {TRAINERS.map((t) => {
              const sel = trainer === t
              return (
                <Tap key={t} onClick={() => setTrainer(t)}
                     className="shrink-0 px-3.5 py-2 rounded-full text-[12px] font-semibold"
                     style={sel ? { background: '#1C1A17', color: '#FCFAF5' } : { background: 'rgba(255,255,255,0.5)', color: '#7d756a', border: '1px solid rgba(255,255,255,0.7)' }}>
                  {t}
                </Tap>
              )
            })}
          </div>
        </div>

        <Field label="Emergency contact" icon="shield"><input value={emergency} onChange={(e) => setEmergency(e.target.value)} className={inputCls} placeholder="+971 5_ ___ ____" inputMode="tel" /></Field>

        {/* face registration entry */}
        <Tap onClick={saveAndRegister}
             className="w-full rounded-2xl p-3.5 flex items-center gap-3 text-white relative overflow-hidden"
             style={{ background: 'linear-gradient(110deg,#46C8FF,#B98CFF)', boxShadow: '0 14px 36px -14px rgba(120,160,255,0.7)' }}>
          <div className="absolute inset-0 shimmer opacity-50" />
          <span className="relative grid place-items-center rounded-xl bg-white/20" style={{ width: 40, height: 40 }}>
            <Icon name="face" size={22} />
          </span>
          <div className="relative flex-1 text-left">
            <div className="font-semibold text-[14px]">Register Face ID</div>
            <div className="text-[11px] text-white/75">Required for AI attendance</div>
          </div>
          <Icon name="chevron" size={18} className="relative" />
        </Tap>
      </div>

      <div className="px-5 mt-5 pb-8 space-y-2.5">
        <GlowButton icon="face" tone="ai" onClick={saveAndRegister} className="w-full">
          Save & register face
        </GlowButton>
        <Tap onClick={saveOnly} className="w-full rounded-2xl glass hairline py-3.5 flex items-center justify-center gap-2 font-semibold text-graphite">
          <Icon name="check" size={18} className="text-orange" /> Save without face ID
        </Tap>
      </div>
    </Screen>
  )
}
