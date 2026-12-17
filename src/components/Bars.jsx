// Simple CSS bar chart (no chart library needed)
export const last7 = (tx) => {
  const days = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - (6 - i)); return d.toISOString().slice(0, 10) })
  return days.map((d) => ({ label: d.slice(5), value: tx.filter((t) => t.kind === 'reward' && t.date.slice(0, 10) === d).reduce((s, t) => s + t.grams, 0) }))
}
export default function Bars({ data, unit = 'g' }) {
  const max = Math.max(1, ...data.map((d) => d.value))
  return (<div className="flex h-40 items-end gap-2">{data.map((d) => <div key={d.label} className="flex flex-1 flex-col items-center justify-end gap-1">
    <span className="text-[10px] text-gray-500">{d.value}{unit}</span>
    <div className="w-full rounded-t-lg bg-green-500 transition-all" style={{ height: (d.value / max) * 100 + '%', minHeight: 2 }} />
    <span className="text-[10px] text-gray-500">{d.label}</span></div>)}</div>)
}
