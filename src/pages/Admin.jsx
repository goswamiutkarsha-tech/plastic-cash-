import Bars, { last7 } from '../components/Bars'
import { inr } from './Dashboard'
export default function Admin({ app }) {
  const { db, update, user } = app
  if (user.role !== 'admin') return <p className="rounded-xl bg-red-50 p-4 text-red-700">Admin access only. Log in with the demo admin account.</p>
  const rw = db.tx.filter((t) => t.kind === 'reward'), rj = db.tx.filter((t) => t.kind === 'rejected')
  const S = ({ l, v }) => <div className="rounded-2xl bg-white p-4 shadow-sm"><div className="text-xs text-gray-500">{l}</div><div className="text-xl font-bold text-green-700">{v}</div></div>
  return (<div className="space-y-4"><h1 className="text-2xl font-bold">Admin Panel</h1>
    <div className="grid grid-cols-2 gap-3"><S l="Total users" v={db.users.length} /><S l="Plastic collected" v={(rw.reduce((s, t) => s + t.grams, 0) / 1000).toFixed(2) + ' kg'} /><S l="Approved scans" v={rw.length} /><S l="Rejected scans" v={rj.length} /><S l="Demo rewards" v={inr(rw.reduce((s, t) => s + t.amount, 0))} /><S l="Surge status" v={db.surge ? 'ACTIVE' : 'Off'} /></div>
    <button onClick={() => update((d) => { d.surge = !d.surge; return d })} className={'w-full rounded-2xl py-3 font-bold text-white ' + (db.surge ? 'bg-gray-600' : 'bg-orange-500')}>{db.surge ? 'Deactivate' : 'Activate'} 2X Cash Surge</button>
    <div className="rounded-2xl bg-white p-4 shadow-sm"><h2 className="mb-3 font-bold">Collection, last 7 days</h2><Bars data={last7(db.tx)} /></div>
    <div className="overflow-x-auto rounded-2xl bg-white p-4 shadow-sm"><h2 className="mb-2 font-bold">User activity</h2>
      <table className="w-full text-left text-sm"><thead><tr className="text-xs text-gray-500"><th>User</th><th>ID</th><th>Approved</th><th>Rejected</th><th>Plastic</th></tr></thead><tbody>
        {db.users.map((u) => { const a = rw.filter((t) => t.uid === u.id); return <tr key={u.id} className="border-t"><td className="py-2">{u.name}</td><td>{u.id}</td><td>{a.length}</td><td>{rj.filter((t) => t.uid === u.id).length}</td><td>{a.reduce((s, t) => s + t.grams, 0)} g</td></tr> })}</tbody></table></div></div>)
}
