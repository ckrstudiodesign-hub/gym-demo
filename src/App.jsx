import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { NavProvider, useNav } from './nav'
import { MembersProvider } from './store/members'
import PhoneFrame from './components/PhoneFrame'
import BottomNav from './components/BottomNav'
import Splash from './screens/Splash'
import Dashboard from './screens/Dashboard'
import Members from './screens/Members'
import MemberDetail from './screens/MemberDetail'
import AddMember from './screens/AddMember'
import FaceRegister from './screens/FaceRegister'
import FaceScan from './screens/FaceScan'
import AttendanceHistory from './screens/AttendanceHistory'
import Reminders from './screens/Reminders'
import Plans from './screens/Plans'
import Reports from './screens/Reports'
import Settings from './screens/Settings'

const TAB_SCREENS = {
  home: Dashboard,
  members: Members,
  reminders: Reminders,
  reports: Reports,
}
const STACK_SCREENS = {
  member: MemberDetail,
  addMember: AddMember,
  faceRegister: FaceRegister,
  history: AttendanceHistory,
  plans: Plans,
  settings: Settings,
}
// screens that fully take over (hide the tab bar)
const FULLSCREEN = new Set(['faceRegister'])

function AppShell() {
  const { tab, stack, top, scanOpen } = useNav()
  const TabComp = TAB_SCREENS[tab]
  const hideNav = scanOpen || (top && FULLSCREEN.has(top.screen))

  return (
    <div className="absolute inset-0 bg-ivory overflow-hidden">
      {/* base tab layer */}
      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.01 }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <TabComp />
        </motion.div>
      </AnimatePresence>

      {/* pushed stack (top only) */}
      <AnimatePresence>
        {top && (
          <motion.div
            key={stack.length + top.screen}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="absolute inset-0 z-30"
          >
            {(() => {
              const Comp = STACK_SCREENS[top.screen]
              return <Comp {...top.props} />
            })()}
          </motion.div>
        )}
      </AnimatePresence>

      {/* AI scanner overlay */}
      <AnimatePresence>{scanOpen && <FaceScan />}</AnimatePresence>

      {/* bottom nav */}
      <AnimatePresence>
        {!hideNav && (
          <motion.div initial={{ y: 80 }} animate={{ y: 0 }} exit={{ y: 80 }} transition={{ type: 'spring', stiffness: 360, damping: 32 }} className="absolute inset-0 pointer-events-none">
            <BottomNav />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function App() {
  const [booted, setBooted] = useState(false)
  const [scale, setScale] = useState(1)

  // fit the device to any viewport
  useEffect(() => {
    const fit = () => {
      const s = Math.min(1, (window.innerHeight - 36) / 852, (window.innerWidth - 24) / 393)
      setScale(s)
    }
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  return (
    <div className="w-full h-full grid place-items-center overflow-hidden relative">
      {/* ambient stage glow behind device */}
      <div className="absolute w-[520px] h-[520px] rounded-full blur-[120px] opacity-40 pointer-events-none"
           style={{ background: 'radial-gradient(circle,#ff8a33,transparent 70%)' }} />

      <div style={{ transform: `scale(${scale})`, transformOrigin: 'center' }}>
        <PhoneFrame>
          <MembersProvider>
          <NavProvider>
            <AnimatePresence mode="wait">
              {!booted ? (
                <motion.div key="splash" exit={{ opacity: 0, scale: 1.05 }} transition={{ duration: 0.5 }} className="absolute inset-0">
                  <Splash onDone={() => setBooted(true)} />
                </motion.div>
              ) : (
                <motion.div key="app" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} className="absolute inset-0">
                  <AppShell />
                </motion.div>
              )}
            </AnimatePresence>
          </NavProvider>
          </MembersProvider>
        </PhoneFrame>
      </div>
    </div>
  )
}
