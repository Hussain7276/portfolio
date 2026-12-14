import { profile } from '../data/profile'
import { skills, experience, education } from '../data/resume'
export const About = () => (
  <section id="about"><div className="wrap reveal">
    <h2>About</h2>
    <div className="grid gap-4 max-w-2xl">{profile.about.map(p => <p key={p} className="m-0">{p}</p>)}</div>
  </div></section>
)
export const Skills = () => (
  <section id="skills"><div className="wrap">
    <h2 className="reveal">Skills</h2>
    <div className="grid-p">{skills.map(s => (
      <div key={s.group} className="card reveal"><h3 className="text-lg mb-3">{s.group}</h3>
        <div className="flex flex-wrap gap-2">{s.items.map(i => <span key={i} className="chip">{i}</span>)}</div></div>))}</div>
  </div></section>
)
export const Experience = () => (
  <section id="experience"><div className="wrap">
    <h2 className="reveal">Experience</h2>
    <div className="tl">{experience.map(e => (
      <div key={e.company} className="reveal">
        <h3 className="text-xl">{e.role}</h3>
        <p className="m-0">{e.company}</p><p className="m-0 mono text-sm" style={{ color: 'var(--muted)' }}>{e.dates}</p>
        {e.highlights.length > 0 && <ul className="mt-2 pl-5 list-disc">{e.highlights.map(h => <li key={h}>{h}</li>)}</ul>}
      </div>))}</div>
  </div></section>
)
export const Education = () => (
  <section id="education"><div className="wrap">
    <h2 className="reveal">Education</h2>
    <div className="tl">{education.map(e => (
      <div key={e.school} className="reveal"><h3 className="text-xl">{e.school}</h3>
        <p className="m-0">{e.degree}</p><p className="m-0 mono text-sm" style={{ color: 'var(--muted)' }}>{e.dates} · {e.place}</p></div>))}</div>
  </div></section>
)
