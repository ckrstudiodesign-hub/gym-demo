import { motion } from 'framer-motion'
import { Icon } from '../lib/icons'
import { useNav } from '../nav'

const ITEMS = [
  { id: 'home', icon: 'home', label: 'Home' },
  { id: 'members', icon: 'users', label: 'Members' },
  { id: 'scan', icon: 'scanFace', label: 'Scan', center: true },
  { id: 'reminders', icon: 'whatsapp', label: 'Remind' },
  { id: 'reports', icon: 'chart', label: 'Reports' },
]

export default function BottomNav() {
  const { tab, setTab, openScan } = useNav()

  return (
    <div className="absolute bottom-0 inset-x-0 z-40 pb-3 pt-2 px-4 pointer-events-none">
      <div className="glass hairline rounded-[26px] px-2 py-2 flex items-center justify-between pointer-events-auto"
           style={{ boxShadow: '0 18px 50px -18px rgba(28,26,23,0.5), inset 0 1px 0 rgba(255,255,255,0.6)' }}>
        {ITEMS.map((it) => {
          if (it.center) {
            return (
              <motion.button
                key={it.id}
                onClick={openScan}
                whileTap={{ scale: 0.9 }}
                className="relative -mt-7 grid place-items-center"
              >
                <span className="absolute inset-0 rounded-full animate-pulseRing" style={{ background: 'rgba(70,200,255,0.5)' }} />
                <span className="relative grid place-items-center rounded-full text-white"
                      style={{ width: 58, height: 58, background: 'linear-gradient(135deg,#46C8FF,#B98CFF)', boxShadow: '0 12px 30px -6px rgba(120,160,255,0.7), inset 0 1px 0 rgba(255,255,255,0.4)' }}>
                  <Icon name="scanFace" size={26} strokeWidth={1.9} />
                </span>
                <span className="text-[9px] font-semibold text-graphite/70 mt-1">Scan</span>
              </motion.button>
            )
          }
          const active = tab === it.id
          return (
            <motion.button
              key={it.id}
              onClick={() => setTab(it.id)}
              whileTap={{ scale: 0.88 }}
              className="relative flex flex-col items-center gap-1 px-3 py-1.5 rounded-2xl"
            >
              {active && (
                <motion.span
                  layoutId="navglow"
                  className="absolute inset-0 rounded-2xl"
                  style={{ background: 'rgba(255,138,40,0.14)', boxShadow: 'inset 0 0 0 1px rgba(255,138,40,0.3)' }}
                />
              )}
              <span className="relative" style={{ color: active ? '#FF7A1A' : '#7d756a' }}>
                <Icon name={it.icon} size={21} strokeWidth={active ? 2 : 1.7} />
              </span>
              <span className="relative text-[9px] font-semibold" style={{ color: active ? '#FF7A1A' : '#9a9186' }}>
                {it.label}
              </span>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
