import { useEffect, useState } from 'react'
import { SITE, useRows, fallbackEpisodes } from './lib.js'
import Photo from './Photo.jsx'
import Ebooks from './Ebooks.jsx'
import Contact from './Contact.jsx'
import Admin from './Admin.jsx'

const nav = [['about', 'About'], ['podcast', 'Podcast'], ['work', 'Expertise'], ['ebooks', 'E-books']]

const services = [
  ['Video & Content', 'Digital storytelling, video editing, visual content and creator-focused media projects.'],
  ['Podcasting', 'Thoughtful conversations with students, creators, professionals and founders.'],
  ['AI & Technology', 'Exploring practical AI tools, emerging technology and opportunities for people and businesses.'],
]

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="header">
      <a className="brand" href="#home">
        <Photo className="brand-logo" src="/images/logo.jpg" alt="" />
        <span><strong>{SITE.name}</strong><small>Creator, podcaster, founder</small></span>
      </a>
      <button className="menu-toggle" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>☰</button>
      <nav className={open ? 'nav open' : 'nav'} onClick={() => setOpen(false)}>
        {nav.map(([id, t]) => <a key={id} href={`#${id}`}>{t}</a>)}
        <a className="btn btn-primary" href="#contact">Let's connect</a>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div>
        <p className="label">Welcome to my digital space</p>
        <h1>Ideas into action.<br /><span className="accent">Curiosity into impact.</span></h1>
        <p className="lead">I'm <strong>{SITE.name}</strong> — a creator, podcaster and technology enthusiast exploring ideas at the intersection of AI, business, creativity and the future.</p>
        <div className="actions">
          <a className="btn btn-primary" href="#podcast">Explore my podcast</a>
          <a className="btn" href="#about">Discover my story</a>
        </div>
      </div>
      <figure className="portrait">
        <Photo src="/images/vivek-host.jpg" alt={`Portrait of ${SITE.name}`} />
        <figcaption>
          <span className="eq" aria-hidden="true"><i /><i /><i /><i /><i /></span>
          <span><strong>VivekNeuroNext</strong><small>Conversations that matter</small></span>
        </figcaption>
      </figure>
    </section>
  )
}

function About() {
  return (
    <section className="section about" id="about">
      <Photo className="about-photo" src="/images/about.jpg" alt={SITE.name} />
      <div>
        <h2>Driven by curiosity. Built around possibilities.</h2>
        <p className="big">I believe the right question can open a new path — and the right action can turn an idea into something real.</p>
        <p className="muted">Through digital content, podcast conversations and creative projects, I explore how emerging technology changes the way we learn, work, build businesses and see the world. I'm here to keep learning, share useful perspectives and connect with people who think ahead.</p>
        <ul className="principles">
          <li><strong>Stay curious</strong> Ask questions. Explore deeply.</li>
          <li><strong>Create value</strong> Turn knowledge into useful work.</li>
          <li><strong>Think forward</strong> Build for the possibilities ahead.</li>
        </ul>
      </div>
    </section>
  )
}

function Podcast() {
  const eps = useRows('episodes', fallbackEpisodes)
  return (
    <section className="section" id="podcast">
      <h2>Good questions. Bigger perspectives.</h2>
      <p className="muted lead">VivekNeuroNext — meet people with ideas worth sharing. Explore AI, careers, creativity, business and the future.</p>
      <a className="banner" href={SITE.youtube} target="_blank" rel="noopener noreferrer" aria-label="Watch VivekNeuroNext on YouTube">
        <Photo src="/images/podcast-banner.jpg" alt="VivekNeuroNext podcast" initials="VivekNeuroNext" />
      </a>
      <div className="episodes">
        {eps.map(e => (
          <a key={e.id} className="card ep" href={`https://www.youtube.com/watch?v=${e.youtube_id}`} target="_blank" rel="noopener noreferrer">
            <img src={`https://img.youtube.com/vi/${e.youtube_id}/hqdefault.jpg`} alt="" loading="lazy" />
            <div><small className="label">{e.tag}</small><h3>{e.title}</h3></div>
          </a>
        ))}
      </div>
    </section>
  )
}

function Work() {
  return (
    <section className="section" id="work">
      <h2>Creative work with a future-focused mindset</h2>
      <div className="services">
        {services.map(([t, d]) => (
          <article key={t} className="card"><h3>{t}</h3><p className="muted">{d}</p><a className="link" href="#contact">Ask about this</a></article>
        ))}
      </div>
    </section>
  )
}

export default function App() {
  const [admin, setAdmin] = useState(location.hash === '#admin')
  useEffect(() => {
    const on = () => setAdmin(location.hash === '#admin')
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [])

  return (
    <>
      <Header />
      {admin ? <Admin /> : (
        <main><Hero /><About /><Podcast /><Work /><Ebooks /><Contact /></main>
      )}
      <footer className="footer">
        <p>© {new Date().getFullYear()} {SITE.name}. Ideas today. Impact tomorrow.</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  )
}
