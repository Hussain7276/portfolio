import { useState } from 'react'
import { Copy, Check, Mail, Phone, Github, Linkedin } from 'lucide-react'
import { profile } from '../data/profile'
export function Contact() {
  const [copied, setCopied] = useState(false)
  const [msg, setMsg] = useState('')
  const copy = async () => { try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch {} }
  const submit = async e => {
    e.preventDefault()
    const form = e.target, f = new FormData(form)
    if (profile.formEndpoint) {
      try { const r = await fetch(profile.formEndpoint, { method: 'POST', body: f, headers: { Accept: 'application/json' } }); setMsg(r.ok ? 'Message sent.' : 'Sending failed. Email me directly instead.'); if (r.ok) form.reset() } catch { setMsg('Sending failed. Email me directly instead.') }
    } else {
      location.href = `mailto:${profile.email}?subject=${encodeURIComponent('Portfolio message from ' + f.get('name'))}&body=${encodeURIComponent(f.get('message') + '\n\n' + f.get('email'))}`
      setMsg('Opening your email app. Set formEndpoint in profile.js to send from this page.')
    }
  }
  return (
    <section id="contact"><div className="wrap grid gap-10 md:grid-cols-2 reveal">
      <div><h2>Contact</h2>
        <p>Open to software, Python, backend, full-stack and AI/ML roles.</p>
        <div className="grid gap-3 mt-4">
          <div className="flex flex-wrap gap-2 items-center"><a className="btn" href={`mailto:${profile.email}`}><Mail size={18} />{profile.email}</a>
            <button className="btn" onClick={copy} aria-live="polite">{copied ? <Check size={16} /> : <Copy size={16} />}{copied ? 'Copied' : 'Copy email'}</button></div>
          <a className="btn w-fit" href={`tel:${profile.phone}`}><Phone size={18} />{profile.phone}</a>
          {profile.github && <a className="btn w-fit" href={profile.github} target="_blank" rel="noreferrer"><Github size={18} />GitHub</a>}
          {profile.linkedin && <a className="btn w-fit" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} />LinkedIn</a>}
        </div></div>
      <form className="card grid gap-4" onSubmit={submit}>
        <div><label htmlFor="name">Name</label><input id="name" name="name" required autoComplete="name" /></div>
        <div><label htmlFor="email">Email</label><input id="email" name="email" type="email" required autoComplete="email" /></div>
        <div><label htmlFor="message">Message</label><textarea id="message" name="message" rows="5" required /></div>
        <button className="btn primary justify-center" type="submit">Send message</button>
        <p role="status" className="m-0 text-sm">{msg}</p>
      </form>
    </div></section>
  )
}
export const Footer = () => (
  <footer style={{ borderTop: '1px solid var(--line)' }} className="py-8"><div className="wrap flex flex-wrap justify-between gap-4 text-sm">
    <div><b>{profile.name}</b><br />{profile.title}</div>
    <nav className="flex flex-wrap gap-4" aria-label="Footer">{['about', 'skills', 'projects', 'contact'].map(i => <a key={i} href={`#${i}`} className="capitalize">{i}</a>)}
      {profile.github && <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>}{profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
      <a href={`mailto:${profile.email}`}>Email</a></nav>
    <div>© {new Date().getFullYear()} {profile.name}</div>
  </div></footer>
)
