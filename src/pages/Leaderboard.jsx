import { useState } from 'react'
import { Medal } from 'lucide-react'
// DEMO DATA: sample values for presentation only
const SAMPLE = {
  College: [['ABVGIET Pragatinagar', 482.5, true], ['Sample Polytechnic A', 410.2], ['Sample Degree College B', 355.8], ['Sample University C', 290.4], ['Sample School D', 188.9]],
  Neighborhood: [['Sample Ward 5', 220.1], ['Sample Colony North', 198.7], ['Sample Market Road', 160.3], ['Sample Hill View', 121.9]],
  Weekly: [['Riya S. (sample)', 14.2], ['Aman K. (sample)', 11.8], ['Neha P. (sample)', 9.5], ['Karan T. (sample)', 7.1]],
  Users: [['Aarav M. (sample)', 38.4], ['Simran K. (sample)', 31.2], ['Vikram R. (sample)', 27.9], ['Pooja D. (sample)', 19.6]] }
const colors = ['text-yellow-500', 'text-gray-400', 'text-amber-700']
export default function Leaderboard({ app }) {
  const [tab, setTab] = useState('College')
  const myKg = app.stats.grams / 1000
  let rows = SAMPLE[tab].map(([n, kg, f]) => ({ n, kg, f }))
  if (tab === 'Users' || tab === 'Weekly') rows.push({ n: app.user.name + ' (you)', kg: myKg, me: true })
  rows.sort((a, b) => b.kg - a.kg)
  return (<div className="space-y-4"><h1 className="text-2xl font-bold">Leaderboard</h1>
    <p className="rounded-xl bg-orange-50 p-2 text-xs text-orange-700">Demo data: sample names and numbers. Only your own row is real.</p>
    <div className="flex gap-2 overflow-x-auto">{Object.keys(SAMPLE).map((t) => <button key={t} onClick={() => setTab(t)} className={'shrink-0 rounded-full px-4 py-2 text-sm font-semibold ' + (tab === t ? 'bg-green-600 text-white' : 'bg-white')}>{t === 'Weekly' ? 'Weekly top' : t}</button>)}</div>
    <div className="rounded-2xl bg-white p-2 shadow-sm">{rows.map((r, i) => <div key={r.n} className={'flex items-center gap-3 rounded-xl p-3 ' + (r.f ? 'bg-green-50 ring-2 ring-green-500' : r.me ? 'bg-orange-50' : '')}>
      <div className="w-8 text-center font-bold">{i < 3 ? <Medal className={colors[i]} /> : i + 1}</div>
      <div className="flex-1 text-sm font-semibold">{r.n}{r.f && <span className="ml-2 rounded-full bg-green-600 px-2 py-0.5 text-[10px] text-white">Featured</span>}</div>
      <div className="text-sm font-bold text-green-700">{r.kg.toFixed(1)} kg</div></div>)}</div></div>)
}
