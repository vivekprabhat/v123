import { useState } from 'react'
import { supabase, useRows, fallbackEbooks } from './lib.js'
import Photo from './Photo.jsx'

function Book({ b }) {
  const [open, setOpen] = useState(false)
  const [f, setF] = useState({ name: '', email: '' })
  const [busy, setBusy] = useState(false)

  async function buy(e) {
    e.preventDefault()
    setBusy(true)
    // Save the buyer first (so you never lose a lead), then go to payment. A save error never blocks the sale.
    if (supabase) await supabase.from('orders').insert({ ebook_slug: b.slug, name: f.name.trim(), email: f.email.trim() })
    window.location.href = b.pay_url
  }

  return (
    <article className="book">
      <Photo className="book-cover" src={b.cover_url} alt={`${b.title} ebook cover`} initials="PDF" />
      <div className="book-body">
        <p className="label">Ebook · PDF</p>
        <h3>{b.title}</h3>
        <p className="muted">{b.description}</p>
        <p className="price"><strong>₹{b.price_inr}</strong>{b.mrp_inr && <s>₹{b.mrp_inr}</s>}</p>

        {!b.pay_url ? <p className="muted">Payment link coming soon.</p> : !open ? (
          <button className="btn btn-primary" onClick={() => setOpen(true)}>Buy now</button>
        ) : (
          <form className="buy-form" onSubmit={buy}>
            <input required minLength={2} placeholder="Your name" aria-label="Your name" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} />
            <input required type="email" placeholder="Email for the PDF" aria-label="Email for the PDF" value={f.email} onChange={e => setF({ ...f, email: e.target.value })} />
            <button className="btn btn-primary" disabled={busy}>{busy ? 'Opening payment…' : 'Continue to payment'}</button>
          </form>
        )}
        <p className="fine">Pay by UPI, card or net banking. The PDF is sent to your email right after payment.</p>
      </div>
    </article>
  )
}

export default function Ebooks() {
  const books = useRows('ebooks', fallbackEbooks)
  return (
    <section className="section" id="ebooks">
      <h2>Knowledge to help you move forward</h2>
      <p className="muted lead">Digital guides for people who want to learn, create and take action.</p>
      <div className="books">{books.map(b => <Book key={b.id} b={b} />)}</div>
    </section>
  )
}
