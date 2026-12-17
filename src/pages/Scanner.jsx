import { useRef, useState, useEffect } from 'react'
import { Camera, Upload, CheckCircle2, XCircle } from 'lucide-react'
import { MODEL_URL, RATE_PER_KG } from '../config'
import { uid } from '../store'
import { inr } from './Dashboard'
export default function Scanner({ app }) {
  const { user, db, update } = app
  const vid = useRef(), img = useRef(), model = useRef()
  const [stream, setStream] = useState(null), [src, setSrc] = useState(null), [res, setRes] = useState(null)
  const [grams, setGrams] = useState(''), [msg, setMsg] = useState(''), [claimed, setClaimed] = useState(false), [modelState, setModelState] = useState(MODEL_URL ? 'loading' : 'demo')
  useEffect(() => { if (!MODEL_URL) return
    window.tmImage?.load(MODEL_URL + 'model.json', MODEL_URL + 'metadata.json').then((m) => { model.current = m; setModelState('ready') }).catch(() => setModelState('error')); if (!window.tmImage) setModelState('error') }, [])
  useEffect(() => () => stream?.getTracks().forEach((t) => t.stop()), [stream])
  const cam = async () => { try { const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } }); setStream(s); setTimeout(() => { vid.current.srcObject = s }, 50) } catch { setMsg('Camera blocked or unavailable. Use Upload instead.') } }
  const snap = () => { const c = document.createElement('canvas'); c.width = vid.current.videoWidth; c.height = vid.current.videoHeight; c.getContext('2d').drawImage(vid.current, 0, 0); setSrc(c.toDataURL('image/jpeg')); setRes(null); setClaimed(false) }
  const upload = (e) => { const f = e.target.files[0]; if (f) { setSrc(URL.createObjectURL(f)); setRes(null); setClaimed(false) } }
  const classify = async () => { const p = await model.current.predict(img.current); const top = p.sort((a, b) => b.probability - a.probability)[0]
    setRes({ id: uid('SCAN'), label: top.className, conf: top.probability * 100, ok: /clean|approved/i.test(top.className) && !/contam|reject/i.test(top.className), real: true }) }
  const demoPick = (ok) => setRes({ id: uid('SCAN'), label: ok ? 'Clean MLP – Approved' : 'Contaminated Plastic – Rejected', conf: null, ok, real: false })
  const g = Number(grams), base = (g / 1000) * RATE_PER_KG, reward = db.surge ? base * 2 : base
  const confirm = () => { setMsg('')
    if (!res) return
    if (res.ok && !(g >= 10 && g <= 10000)) return setMsg('Enter weight between 10 and 10000 grams.')
    if (db.tx.some((t) => t.scanId === res.id)) return setMsg('This scan was already rewarded.')
    update((d) => { d.tx.push(res.ok ? { id: uid('TXN'), uid: user.id, scanId: res.id, kind: 'reward', grams: g, amount: +reward.toFixed(2), base: +base.toFixed(2), surge: db.surge, date: new Date().toISOString(), label: `Clean plastic ${g} g` + (res.real ? '' : ' (demo mode)') }
      : { id: uid('TXN'), uid: user.id, scanId: res.id, kind: 'rejected', grams: 0, amount: 0, date: new Date().toISOString(), label: 'Contaminated plastic rejected' }); return d }); setClaimed(true) }
  return (<div className="space-y-4"><h1 className="text-2xl font-bold">AI Plastic Scanner</h1>
    <p className={'rounded-xl p-2 text-xs ' + (modelState === 'ready' ? 'bg-green-50 text-green-700' : 'bg-orange-50 text-orange-700')}>
      {modelState === 'ready' ? 'Teachable Machine model loaded: predictions are real AI output.' : modelState === 'loading' ? 'Loading model…' : modelState === 'error' ? 'Model failed to load (check MODEL_URL and internet). Using DEMO MODE.' : 'DEMO MODE: no model configured. You choose the result manually; it is NOT an AI prediction.'}</p>
    {stream && <div><video ref={vid} autoPlay playsInline muted className="w-full rounded-2xl bg-black" /><button onClick={snap} className="mt-2 w-full rounded-xl bg-green-600 py-3 font-bold text-white">Capture photo</button></div>}
    {!stream && <div className="flex gap-2"><button onClick={cam} className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-green-600 py-3 font-bold text-white"><Camera size={18} /> Use camera</button>
      <label className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-white py-3 font-bold text-green-700 shadow-sm"><Upload size={18} /> Upload<input type="file" accept="image/*" hidden onChange={upload} /></label></div>}
    {src && <img ref={img} src={src} crossOrigin="anonymous" alt="Plastic to scan" className="w-full rounded-2xl" />}
    {src && !res && (modelState === 'ready' ? <button onClick={classify} className="w-full rounded-xl bg-orange-500 py-3 font-bold text-white">Analyse with AI</button>
      : <div className="flex gap-2"><button onClick={() => demoPick(true)} className="flex-1 rounded-xl bg-green-100 py-3 font-semibold text-green-800">Demo: Clean</button><button onClick={() => demoPick(false)} className="flex-1 rounded-xl bg-red-100 py-3 font-semibold text-red-700">Demo: Contaminated</button></div>)}
    {res && <div className={'pop rounded-2xl p-4 ' + (res.ok ? 'bg-green-50 border-2 border-green-500' : 'bg-red-50 border-2 border-red-500')}>
      <div className="flex items-center gap-2 text-lg font-extrabold">{res.ok ? <CheckCircle2 className="text-green-600" /> : <XCircle className="text-red-600" />}{res.ok ? 'Clean Plastic Verified!' : 'Plastic Rejected'}</div>
      <div className="text-sm">{res.label}{res.conf != null ? ` · ${res.conf.toFixed(1)}% confidence` : ' · demo selection (no confidence)'}</div>
      {!res.ok && <p className="mt-1 text-sm">Please clean the plastic and rinse off food or dirt before submitting. No reward added.</p>}
      {res.ok && !claimed && <div className="mt-3 space-y-2"><input type="number" className="w-full rounded-xl border p-3" placeholder="Weight in grams" value={grams} onChange={(e) => setGrams(e.target.value)} />
        {g > 0 && <div className="text-sm">Normal: {inr(base)} {db.surge && <b className="text-orange-600">→ 2X bonus: {inr(reward)}</b>}</div>}</div>}
      {!claimed ? <button onClick={confirm} className="mt-3 w-full rounded-xl bg-green-600 py-3 font-bold text-white">{res.ok ? 'Add reward to wallet' : 'Record rejection'}</button>
        : <div className="pop mt-3 text-center text-2xl font-extrabold text-green-700">{res.ok ? `+${inr(reward)} 🎉` : 'Recorded'}</div>}</div>}
    {msg && <p className="text-sm text-red-600">{msg}</p>}</div>)
}
