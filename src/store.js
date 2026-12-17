import { useState, useCallback } from 'react'
const KEY = 'plasticash_db_v1'
const seed = () => ({
  users: [
    { id: 'PC-1001', name: 'Demo Student', email: 'demo@plasticash.demo', pass: 'demo123', role: 'user' },
    { id: 'PC-0001', name: 'Demo Admin', email: 'admin@plasticash.demo', pass: 'admin123', role: 'admin' }],
  session: null, tx: [], surge: false })
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || seed() } catch { return seed() } }
export const uid = (p) => p + '-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 6).toUpperCase()
export function useDB() {
  const [db, setDb] = useState(load)
  const update = useCallback((fn) => setDb((d) => { const n = fn(structuredClone(d)); localStorage.setItem(KEY, JSON.stringify(n)); return n }), [])
  const user = db.users.find((u) => u.id === db.session) || null
  const mine = db.tx.filter((t) => t.uid === user?.id)
  const stats = {
    balance: mine.reduce((s, t) => s + t.amount, 0),
    earned: mine.filter((t) => t.kind === 'reward').reduce((s, t) => s + t.amount, 0),
    grams: mine.filter((t) => t.kind === 'reward').reduce((s, t) => s + t.grams, 0),
    scans: mine.filter((t) => t.kind === 'reward' || t.kind === 'rejected').length }
  return { db, update, user, mine, stats }
}
