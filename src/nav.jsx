import { createContext, useContext, useState, useCallback } from 'react'

const NavCtx = createContext(null)

export const TABS = ['home', 'members', 'reminders', 'reports']

export function NavProvider({ children }) {
  const [tab, setTab] = useState('home')
  const [stack, setStack] = useState([]) // [{ screen, props }]
  const [scanOpen, setScanOpen] = useState(false)

  const push = useCallback((screen, props = {}) => {
    setStack((s) => [...s, { screen, props }])
  }, [])

  const pop = useCallback(() => setStack((s) => s.slice(0, -1)), [])
  const reset = useCallback(() => setStack([]), [])

  const goTab = useCallback((t) => {
    setStack([])
    setTab(t)
  }, [])

  const value = {
    tab,
    setTab: goTab,
    stack,
    top: stack[stack.length - 1] || null,
    push,
    pop,
    reset,
    scanOpen,
    openScan: () => setScanOpen(true),
    closeScan: () => setScanOpen(false),
  }

  return <NavCtx.Provider value={value}>{children}</NavCtx.Provider>
}

export const useNav = () => useContext(NavCtx)
