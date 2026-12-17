import { MapPin, Phone, Clock } from 'lucide-react'
// DEMO DATA: sample locations, not real collection centres
const C = [
  { n: 'Sample Green Hub: ABVGIET Campus', a: 'Pragatinagar, Shimla, Himachal Pradesh', h: '9:00 AM – 5:00 PM (Mon–Sat)', p: '+91 00000 00001' },
  { n: 'Sample EcoPoint: Main Market', a: 'Main Market Road, Shimla', h: '10:00 AM – 6:00 PM (Daily)', p: '+91 00000 00002' },
  { n: 'Sample Recycle Depot', a: 'Industrial Area, Shimla', h: '8:00 AM – 4:00 PM (Mon–Fri)', p: '+91 00000 00003' }]
export default function Centres() {
  return (<div className="space-y-4"><h1 className="text-2xl font-bold">Nearby Recycling Centres</h1>
    <p className="rounded-xl bg-orange-50 p-2 text-xs text-orange-700">Demo data: sample centres and placeholder phone numbers. Replace with real partners before launch.</p>
    <div className="grid h-40 place-items-center rounded-2xl border-2 border-dashed border-green-400 bg-white text-sm text-gray-500">Map placeholder (future: Leaflet / OpenStreetMap)</div>
    {C.map((c) => <div key={c.n} className="space-y-1 rounded-2xl bg-white p-4 text-sm shadow-sm"><div className="font-bold text-green-700">{c.n}</div>
      <div className="flex gap-2"><MapPin size={16} />{c.a}</div><div className="flex gap-2"><Clock size={16} />{c.h}</div><div className="flex gap-2"><Phone size={16} />{c.p}</div>
      <a className="inline-block pt-1 font-semibold text-orange-600" target="_blank" rel="noreferrer" href={'https://www.openstreetmap.org/search?query=' + encodeURIComponent(c.a)}>Search address on map</a></div>)}</div>)
}
