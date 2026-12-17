import { ScanLine, Wallet, Zap } from 'lucide-react'
export const inr = (n) => '₹' + n.toFixed(2)
export default function Dashboard({ app, go }) {
  const { user, stats, mine, db, update } = app
  const kg = stats.grams / 1000
  const Stat = ({ l, v }) => <div className="rounded-2xl bg-white p-4 shadow-sm"><div className="text-xs text-gray-500">{l}</div><div className="text-xl font-bold text-green-700">{v}</div></div>
  return (<div className="space-y-4">
    {db.surge && <div className="rounded-2xl bg-orange-500 p-3 text-center font-extrabold text-white"><Zap className="inline" size={18} /> 2X CASH SURGE ACTIVE IN YOUR AREA!</div>}
    <h1 className="text-2xl font-bold">Welcome, {user.name}</h1>
    <div className="rounded-3xl bg-gradient-to-r from-green-700 to-green-500 p-5 text-white"><div className="text-sm opacity-80">Wallet balance (simulated)</div><div className="text-4xl font-extrabold">{inr(stats.balance)}</div></div>
    <div className="grid grid-cols-2 gap-3"><Stat l="Plastic recycled" v={kg.toFixed(2) + ' kg'} /><Stat l="Items scanned" v={stats.scans} /><Stat l="Rewards earned" v={inr(stats.earned)} /><Stat l="Plastic diverted" v={stats.grams + ' g'} /></div>
    <button onClick={() => go('scan')} className="flex w-full items-center justify-center gap-2 rounded-2xl bg-orange-500 py-4 text-lg font-extrabold text-white hover:bg-orange-600"><ScanLine /> START PLASTIC SCAN</button>
    <button onClick={() => go('wallet')} className="flex w-full items-center justify-center gap-2 rounded-2xl bg-white py-3 font-semibold text-green-700 shadow-sm"><Wallet size={18} /> Open wallet</button>
    {user.role === 'admin' && <button onClick={() => update((d) => { d.surge = !d.surge; return d })} className="w-full rounded-2xl border-2 border-orange-400 py-3 font-semibold text-orange-600">Admin: {db.surge ? 'Deactivate' : 'Activate'} 2X Cash Surge</button>}
    <div className="rounded-2xl bg-white p-4 shadow-sm"><h2 className="mb-2 font-bold">Recent activity</h2>
      {mine.length === 0 && <p className="text-sm text-gray-500">No activity yet. Start your first scan.</p>}
      {[...mine].reverse().slice(0, 5).map((t) => <div key={t.id} className="flex justify-between border-t py-2 text-sm"><span>{t.label}</span><span className={t.amount < 0 ? 'text-red-600' : 'text-green-700'}>{t.amount ? inr(t.amount) : 'Rejected'}</span></div>)}</div>
    <p className="text-xs text-gray-500">Impact so far: {stats.grams} g of clean plastic submitted for recycling in this demo. No carbon or tree claims are made.</p>
  </div>)
}
