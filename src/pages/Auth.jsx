import { useState } from 'react'
import { Recycle } from 'lucide-react'
import { uid } from '../store'
export default function Auth({ db, update }) {
  const [mode, setMode] = useState('login'); const [f, setF] = useState({ name: '', email: '', pass: '' }); const [err, setErr] = useState('')
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = (e) => { e.preventDefault(); setErr('')
    const email = f.email.trim().toLowerCase()
    if (!/^\S+@\S+\.\S+$/.test(email)) return setErr('Enter a valid email.')
    if (f.pass.length < 6) return setErr('Password must be at least 6 characters.')
    if (mode === 'signup') {
      if (f.name.trim().length < 2) return setErr('Enter your name.')
      if (db.users.some((u) => u.email === email)) return setErr('Email already registered.')
      const u = { id: uid('PC'), name: f.name.trim(), email, pass: f.pass, role: 'user' }
      update((d) => { d.users.push(u); d.session = u.id; return d })
    } else {
      const u = db.users.find((x) => x.email === email && x.pass === f.pass)
      if (!u) return setErr('Wrong email or password.')
      update((d) => { d.session = u.id; return d }) } }
  const demo = (email, pass) => setF({ name: '', email, pass })
  return (<div className="min-h-screen grid place-items-center bg-gradient-to-br from-green-700 to-green-500 p-4">
    <form onSubmit={submit} className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl space-y-3">
      <div className="flex items-center gap-2 text-green-700 text-2xl font-extrabold"><Recycle /> PLASTI-CASH</div>
      <p className="text-sm text-gray-500">Recycle Plastic. Earn Rewards. Save the Planet.</p>
      <p className="text-xs rounded-lg bg-orange-50 text-orange-700 p-2">Demo authentication only: data stays in this browser. Do not use real passwords.</p>
      {mode === 'signup' && <input className="w-full rounded-xl border p-3" placeholder="Full name" value={f.name} onChange={set('name')} />}
      <input className="w-full rounded-xl border p-3" placeholder="Email" value={f.email} onChange={set('email')} />
      <input className="w-full rounded-xl border p-3" type="password" placeholder="Password" value={f.pass} onChange={set('pass')} />
      {err && <p className="text-sm text-red-600">{err}</p>}
      <button className="w-full rounded-xl bg-green-600 py-3 font-bold text-white hover:bg-green-700">{mode === 'login' ? 'Log in' : 'Create account'}</button>
      <button type="button" className="w-full text-sm text-green-700" onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setErr('') }}>{mode === 'login' ? 'New here? Sign up' : 'Have an account? Log in'}</button>
      <div className="flex gap-2 text-xs"><button type="button" onClick={() => demo('demo@plasticash.demo', 'demo123')} className="flex-1 rounded-lg bg-gray-100 p-2">Fill demo user</button>
        <button type="button" onClick={() => demo('admin@plasticash.demo', 'admin123')} className="flex-1 rounded-lg bg-gray-100 p-2">Fill demo admin</button></div>
    </form></div>)
}
