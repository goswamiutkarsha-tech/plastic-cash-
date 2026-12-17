export default function Profile({ app }) {
  const { user, update } = app
  return (<div className="space-y-3"><h1 className="text-2xl font-bold">Profile</h1>
    <div className="space-y-1 rounded-2xl bg-white p-4 shadow-sm text-sm"><div>Name: <b>{user.name}</b></div><div>Email: <b>{user.email}</b></div><div>User ID: <b>{user.id}</b></div><div>Role: <b>{user.role}</b></div></div>
    <button onClick={() => update((d) => { d.session = null; return d })} className="w-full rounded-xl bg-red-600 py-3 font-bold text-white">Log out</button></div>)
}
