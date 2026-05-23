import { createContext, useContext, useState, useCallback } from 'react'
import { MEMBERS as SEED, PLANS } from '../data/members'

const Ctx = createContext(null)

const CYCLE_DAYS = { day: 1, month: 30, '3 months': 90, year: 365 }
const BASE = new Date(2026, 4, 24) // reference "today" — 24 May 2026

function addDays(date, days) {
  const d = new Date(date)
  d.setDate(d.getDate() + days)
  return d
}
export function fmtDate(d) {
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
}

// Build a complete member record from the Add-Member form draft.
export function draftToMember(draft) {
  const plan = PLANS.find((p) => p.id === draft.planId) || PLANS[1]
  const days = CYCLE_DAYS[plan.cycle] ?? 30
  const expiry = addDays(BASE, days)
  return {
    name: draft.name?.trim() || 'New Member',
    photo: draft.photo || '',
    nationality: draft.nationality || 'Dubai',
    flag: draft.flag || '🇦🇪',
    gender: draft.gender || 'Male',
    age: Number(draft.age) || 25,
    phone: draft.phone || '+971 5_ ___ ____',
    whatsapp: draft.whatsapp || draft.phone || '+971 5_ ___ ____',
    plan: plan.name,
    planAccent: plan.accent,
    joinDate: draft.joinDate || fmtDate(BASE),
    expiryDate: fmtDate(expiry),
    daysLeft: days,
    attendance: 0,
    streak: 0,
    trainer: draft.trainer || 'Coach Yusuf',
    status: 'active',
    lastVisit: 'Not yet',
    emergency: draft.emergency || '—',
    visits12: Array(12).fill(0),
    faceRegistered: false,
  }
}

export function MembersProvider({ children }) {
  const [members, setMembers] = useState(SEED)

  const addMember = useCallback((member) => {
    const id = 'mx' + Date.now().toString(36)
    setMembers((list) => [{ id, ...member }, ...list])
    return id
  }, [])

  const updateMember = useCallback((id, patch) => {
    setMembers((list) => list.map((m) => (m.id === id ? { ...m, ...patch } : m)))
  }, [])

  const removeMember = useCallback((id) => {
    setMembers((list) => list.filter((m) => m.id !== id))
  }, [])

  return (
    <Ctx.Provider value={{ members, addMember, updateMember, removeMember }}>
      {children}
    </Ctx.Provider>
  )
}

export function useMembers() {
  return useContext(Ctx)
}
export function useMember(id) {
  const { members } = useContext(Ctx)
  return members.find((m) => m.id === id)
}
