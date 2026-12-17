import Bars, { last7 } from '../components/Bars'
import { inr } from './Dashboard'
export default function Impact({ app }) {
  const { stats, mine, db } = app
  const all = db.tx.filter((t) => t.kind === 'reward')
  const Row = ({ l, v }) => <div className="flex justify-between border-t py-2 text-sm"><span>{l}</span><b>{v}</b></div>
  return (<div className="space-y-4"><h1 className="text-2xl font-bold">Eco Impact</h1>
    <div className="rounded-2xl bg-white p-4 shadow-sm"><h2 className="mb-3 font-bold">Your plastic submitted, last 7 days</h2><Bars data={last7(mine)} /></div>
    <div className="rounded-2xl bg-white p-4 shadow-sm"><h2 className="font-bold">Your totals</h2>
      <Row l="Plastic recycled" v={(stats.grams / 1000).toFixed(2) + ' kg'} /><Row l="Items collected" v={mine.filter((t) => t.kind === 'reward').length} /><Row l="Rewards distributed (simulated)" v={inr(stats.earned)} /><Row l="Plastic diverted from disposal (estimate)" v={(stats.grams / 1000).toFixed(2) + ' kg'} /></div>
    <div className="rounded-2xl bg-white p-4 shadow-sm"><h2 className="font-bold">All users on this device</h2><Row l="Total plastic" v={(all.reduce((s, t) => s + t.grams, 0) / 1000).toFixed(2) + ' kg'} /><Row l="Approved submissions" v={all.length} /></div>
    <p className="text-xs text-gray-500">Weight comes from what users type in, so figures are estimates. No carbon or tree-planting claims are made.</p></div>)
}
