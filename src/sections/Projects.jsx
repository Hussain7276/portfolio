import { useEffect, useRef, useState } from 'react'
import { X, Github, ExternalLink } from 'lucide-react'
import { projects, categories } from '../data/projects'
const Stats = ({ m }) => m && <div className="flex flex-wrap gap-6 my-3">{m.map(([v, l]) => <div className="stat" key={l}><b>{v}</b><span className="text-sm">{l}</span></div>)}</div>
const Chips = ({ t }) => <div className="flex flex-wrap gap-2">{t.map(x => <span className="chip" key={x}>{x}</span>)}</div>
function Modal({ p, onClose }) {
  const ref = useRef()
  useEffect(() => {
    ref.current.focus()
    const k = e => e.key === 'Escape' && onClose()
    addEventListener('keydown', k); document.body.style.overflow = 'hidden'
    return () => { removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [onClose])
  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="pm-title" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between gap-4"><h3 id="pm-title" className="text-2xl">{p.title}</h3>
          <button ref={ref} onClick={onClose} aria-label="Close project details"><X /></button></div>
        <p>{p.description}</p>
        <Stats m={p.metrics} />
        <h4 className="font-semibold">Highlights</h4>
        <ul className="pl-5 list-disc mb-4">{p.features.map(f => <li key={f}>{f}</li>)}</ul>
        <Chips t={p.technologies} />
        <div className="flex gap-3 flex-wrap mt-4">
          {p.github ? <a className="btn" href={p.github} target="_blank" rel="noreferrer"><Github size={16} />Code</a> : <span className="chip">Add GitHub link in projects.js</span>}
          {p.liveDemo && <a className="btn" href={p.liveDemo} target="_blank" rel="noreferrer"><ExternalLink size={16} />Live demo</a>}
        </div>
      </div>
    </div>
  )
}
export default function Projects() {
  const [cat, setCat] = useState('All')
  const [sel, setSel] = useState(null)
  const list = projects.filter(p => cat === 'All' || p.category.includes(cat))
  return (
    <section id="projects"><div className="wrap">
      <h2 className="reveal">Projects</h2>
      <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label="Filter projects">
        {categories.map(c => <button key={c} className="btn" aria-pressed={cat === c} style={cat === c ? { background: 'var(--accent)', color: 'var(--accent-ink)' } : {}} onClick={() => setCat(c)}>{c}</button>)}
      </div>
      <div className="grid-p">{list.map(p => (
        <button key={p.title} className={`card pcard ${p.featured && cat === 'All' ? 'feat' : ''}`} onClick={() => setSel(p)}>
          <h3 className="text-xl">{p.title}</h3>
          <p className="mono text-sm my-1" style={{ color: 'var(--muted)' }}>{p.tagline}</p>
          <p>{p.description}</p>
          <Stats m={p.metrics} /><Chips t={p.technologies} />
        </button>))}</div>
      {sel && <Modal p={sel} onClose={() => setSel(null)} />}
    </div></section>
  )
}
