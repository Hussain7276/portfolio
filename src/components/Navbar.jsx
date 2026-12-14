import { useState } from 'react'
import { Sun, Moon, Menu, X, Download, Github, Linkedin } from 'lucide-react'
import { profile } from '../data/profile'
export const SECTIONS = ['home', 'about', 'skills', 'experience', 'projects', 'education', 'contact']
export default function Navbar({ theme, toggleTheme, active }) {
  const [open, setOpen] = useState(false)
  const links = SECTIONS.map(id => (
    <a key={id} href={`#${id}`} className="link capitalize block" aria-current={active === id} onClick={() => setOpen(false)}>{id}</a>
  ))
  const ext = (href, Icon, label) => href && <a href={href} target="_blank" rel="noreferrer" aria-label={label} className="p-2"><Icon size={20} /></a>
  return (
    <header className="nav">
      <div className="wrap flex items-center justify-between h-16">
        <a href="#home" className="display font-extrabold text-lg no-underline" aria-label={`${profile.name} home`}>{profile.initials} <span className="hidden sm:inline font-medium">{profile.name}</span></a>
        <nav className="hidden lg:flex gap-1" aria-label="Primary">{links}</nav>
        <div className="flex items-center gap-1">
          {ext(profile.github, Github, 'GitHub')}{ext(profile.linkedin, Linkedin, 'LinkedIn')}
          <a className="btn primary hidden sm:inline-flex !py-1.5" href={profile.resume} download><Download size={16} />Resume</a>
          <button className="p-2" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>{theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}</button>
          <button className="p-2 lg:hidden" onClick={() => setOpen(o => !o)} aria-expanded={open} aria-label="Menu">{open ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </div>
      {open && <nav className="wrap lg:hidden pb-4 grid gap-1" aria-label="Mobile" style={{ animation: 'fade .2s' }}>{links}<a className="btn primary justify-center mt-2" href={profile.resume} download><Download size={16} />Download resume</a></nav>}
    </header>
  )
}
