import { useState } from 'react'
import { uid } from '../store'
import { inr } from './Dashboard'
export default function Wallet({ app }) {
  const { user, stats, mine, update } = app; const [upi, setUpi] = useState(''); const [msg, setMsg] = useState('')
  const claim = () => { if (!/^[\w.\-]{2,}@[a-zA-Z]{2,}$/.test(upi)) return setMsg('Enter a valid UPI ID like name@upi.'); if (stats.balance < 1) return setMsg('Minimum ₹1 balance needed.')
    update((d) => { d.tx.push({ id: uid('PAY'), uid: user.id, kind: 'payout', grams: 0, amount: -stats.balance, date: new Date().toISOString(), label: `SIMULATED UPI payout to ${upi}` }); return d }); setMsg('Simulated payout done. No real money was transferred.') }
  return (<div className="space-y-4"><h1 className="text-2xl font-bold">My Wallet</h1>
    <div className="rounded-3xl bg-gradient-to-r from-green-700 to-green-500 p-5 text-white"><div className="text-sm opacity-80">Balance (demo)</div><div className="text-4xl font-extrabold">{inr(stats.balance)}</div><div className="text-sm">Total earnings {inr(stats.earned)}</div></div>
    <div className="space-y-2 rounded-2xl bg-white p-4 shadow-sm"><input className="w-full rounded-xl border p-3" placeholder="UPI ID (simulation)" value={upi} onChange={(e) => setUpi(e.target.value)} />
      <button onClick={claim} className="w-full rounded-xl bg-orange-500 py-3 font-bold text-white">Claim Reward (simulated)</button>{msg && <p className="text-sm text-gray-600">{msg}</p>}</div>
    <div className="rounded-2xl bg-white p-4 shadow-sm"><h2 className="mb-2 font-bold">History</h2>{mine.length === 0 && <p className="text-sm text-gray-500">No transactions yet.</p>}
      {[...mine].reverse().map((t) => <div key={t.id} className="border-t py-2 text-sm"><div className="flex justify-between"><span>{t.label}</span><b className={t.amount < 0 ? 'text-red-600' : 'text-green-700'}>{inr(t.amount)}</b></div>
        <div className="text-xs text-gray-500">{t.id} · {new Date(t.date).toLocaleString()}{t.surge && ' · 2X surge'}</div></div>)}</div></div>)
}
