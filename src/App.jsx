import { useState } from 'react'
import { Home, ScanLine, Wallet as W, User, Recycle, Trophy, Leaf, MapPin, Shield } from 'lucide-react'
import { useDB } from './store'
import Auth from './pages/Auth'; import Dashboard from './pages/Dashboard'; import Scanner from './pages/Scanner'; import Wallet from './pages/Wallet'; import Profile from './pages/Profile'
import Leaderboard from './pages/Leaderboard'; import Impact from './pages/Impact'; import Centres from './pages/Centres'; import Admin from './pages/Admin'
const PAGES = { home: Dashboard, scan: Scanner, wallet: Wallet, board: Leaderboard, impact: Impact, centres: Centres, admin: Admin, profile: Profile }
const NAV = [['home', 'Home', Home], ['scan', 'Scan', ScanLine], ['wallet', 'Wallet', W], ['board', 'Ranks', Trophy], ['impact', 'Impact', Leaf], ['centres', 'Centres', MapPin], ['admin', 'Admin', Shield, true], ['profile', 'Profile', User]]
export default function App() {
  const app = useDB(); const [page, go] = useState('home')
  if (!app.user) return <Auth db={app.db} update={app.update} />
  const nav = NAV.filter((n) => !n[3] || app.user.role === 'admin'); const Page = PAGES[page] || Dashboard
  return (<div className="min-h-screen bg-green-50 text-gray-800 md:flex">
    <aside className="hidden w-56 shrink-0 bg-white p-4 md:block"><div className="mb-6 flex items-center gap-2 text-xl font-extrabold text-green-700"><Recycle /> PLASTI-CASH</div>
      {nav.map(([k, l, I]) => <button key={k} onClick={() => go(k)} className={'mb-1 flex w-full items-center gap-2 rounded-xl p-3 ' + (page === k ? 'bg-green-100 font-bold text-green-700' : '')}><I size={18} />{l}</button>)}</aside>
    <main className="mx-auto w-full max-w-2xl p-4 pb-24 md:pb-4"><Page app={app} go={go} /></main>
    <nav className="fixed inset-x-0 bottom-0 flex overflow-x-auto bg-white shadow-[0_-2px_10px_rgba(0,0,0,.08)] md:hidden">{nav.map(([k, l, I]) => <button key={k} onClick={() => go(k)} className={'flex min-w-16 flex-1 flex-col items-center py-2 text-xs ' + (page === k ? 'font-bold text-green-700' : 'text-gray-500')}><I size={20} />{l}</button>)}</nav></div>)
}
