import { useState } from 'react'
import { supabase, SITE } from './lib.js'

const empty = { name: '', email: '', mobile: '', enquiry_type: '', company: '', message: '', website: '' }

export default function Contact() {
  const [f, setF] = useState(empty)
  const [state, setState] = useState({ busy: false, ok: false, err: '' })
  const set = k => e => setF({ ...f, [k]: e.target.value })

  async function submit(e) {
    e.preventDefault()
    if (f.website) return setState({ busy: false, ok: true, err: '' }) // spam trap: bots fill this hidden field
    setState({ busy: true, ok: false, err: '' })
    const { website, ...row } = f
    if (!supabase) { // Supabase not set up yet: open the visitor's email app instead
      window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent('Enquiry: ' + f.enquiry_type)}&body=${encodeURIComponent(f.message + '\n\n' + f.name + ' · ' + f.mobile)}`
      return setState({ busy: false, ok: false, err: '' })
    }
    const { error } = await supabase.from('contact_messages').insert(row)
    if (error) return setState({ busy: false, ok: false, err: `Message not sent. Try again, or email ${SITE.email}.` })
    setF(empty)
    setState({ busy: false, ok: true, err: '' })
  }

  return (
    <section className="section contact" id="contact">
      <div>
        <h2>Every great project starts with a conversation</h2>
        <p className="muted lead">For collaboration, sponsorship, being a podcast guest or just a hello — send a message and I will reply soon.</p>
        <p><a className="link" href={SITE.youtube} target="_blank" rel="noreferrer">YouTube ↗</a> &nbsp; <a className="link" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
      </div>

      <form className="form" onSubmit={submit}>
        <input className="trap" tabIndex={-1} autoComplete="off" aria-hidden="true" name="website" value={f.website} onChange={set('website')} />
        <div className="row">
          <label>Full name<input required minLength={2} maxLength={100} value={f.name} onChange={set('name')} /></label>
          <label>Email<input required type="email" value={f.email} onChange={set('email')} /></label>
        </div>
        <div className="row">
          <label>Mobile number<input required type="tel" pattern="[0-9+\s\-]{10,15}" placeholder="+91 98765 43210" value={f.mobile} onChange={set('mobile')} /></label>
          <label>I want to
            <select required value={f.enquiry_type} onChange={set('enquiry_type')}>
              <option value="" disabled>Select one</option>
              <option>Sponsorship</option><option>Collaboration</option><option>Be a podcast guest</option>
              <option>Business enquiry</option><option>Just say hello</option>
            </select>
          </label>
        </div>
        <label>Company or brand (optional)<input maxLength={120} value={f.company} onChange={set('company')} /></label>
        <label>Your message<textarea required rows={5} minLength={5} maxLength={2000} placeholder="Tell me about your idea…" value={f.message} onChange={set('message')} /></label>
        <button className="btn btn-primary" disabled={state.busy}>{state.busy ? 'Sending…' : 'Send message'}</button>
        <p role="status" className={state.ok ? 'ok' : 'bad'}>{state.ok ? 'Thank you! Your message is sent. I will reply soon.' : state.err}</p>
      </form>
    </section>
  )
}
