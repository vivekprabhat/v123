import { useEffect, useState } from 'react'
import { supabase } from './lib.js'

// Private dashboard at  yoursite.in/#admin  — sign in with the Supabase user you create
export default function Admin() {
  const [session, setSession] = useState(null)
  const [cred, setCred] = useState({ email: '', password: '' })
  const [msgs, setMsgs] = useState([])
  const [orders, setOrders] = useState([])
  const [err, setErr] = useState('')

  useEffect(() => {
    if (!supabase) return
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => data.subscription.unsubscribe()
  }, [])

  const load = async () => {
    const m = await supabase.from('contact_messages').select('*').order('created_at', { ascending: false })
    const o = await supabase.from('orders').select('*').order('created_at', { ascending: false })
    setMsgs(m.data || []); setOrders(o.data || [])
  }
  useEffect(() => { if (session) load() }, [session])

  async function login(e) {
    e.preventDefault()
    const { error } = await supabase.auth.signInWithPassword(cred)
    setErr(error ? error.message : '')
  }
  const markRead = async id => { await supabase.from('contact_messages').update({ is_read: true }).eq('id', id); load() }

  if (!supabase) return <main className="section"><h2>Admin</h2><p className="muted">Add your Supabase keys in .env first.</p></main>
  if (!session) return (
    <main className="section narrow">
      <h2>Admin sign in</h2>
      <form className="form" onSubmit={login}>
        <label>Email<input type="email" required value={cred.email} onChange={e => setCred({ ...cred, email: e.target.value })} /></label>
        <label>Password<input type="password" required value={cred.password} onChange={e => setCred({ ...cred, password: e.target.value })} /></label>
        <button className="btn btn-primary">Sign in</button>
        <p className="bad" role="alert">{err}</p>
      </form>
    </main>
  )

  return (
    <main className="section">
      <div className="admin-top"><h2>Inbox ({msgs.filter(m => !m.is_read).length} new)</h2>
        <button className="btn" onClick={() => supabase.auth.signOut()}>Sign out</button></div>
      {msgs.length === 0 && <p className="muted">No messages yet.</p>}
      {msgs.map(m => (
        <article key={m.id} className={`card ${m.is_read ? '' : 'unread'}`}>
          <p><strong>{m.name}</strong> · {m.enquiry_type} · {new Date(m.created_at).toLocaleString('en-IN')}</p>
          <p className="muted"><a href={`mailto:${m.email}`}>{m.email}</a> · {m.mobile}{m.company && ` · ${m.company}`}</p>
          <p>{m.message}</p>
          {!m.is_read && <button className="btn" onClick={() => markRead(m.id)}>Mark as read</button>}
        </article>
      ))}
      <h2>Ebook buyers ({orders.length})</h2>
      {orders.map(o => (
        <article key={o.id} className="card">
          <p><strong>{o.name}</strong> · {o.email}</p>
          <p className="muted">{o.ebook_slug} · {o.status} · {new Date(o.created_at).toLocaleString('en-IN')}</p>
        </article>
      ))}
    </main>
  )
}
