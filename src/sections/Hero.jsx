import { Download, Github, Linkedin } from 'lucide-react'
import { profile } from '../data/profile'
const S = ({ children }) => <span style={{ color: '#E3A94B' }}>{children}</span>
const K = ({ children }) => <span style={{ color: '#6FB1E8' }}>{children}</span>
export default function Hero() {
  return (
    <section id="home" className="!pt-16 !pb-20">
      <div className="wrap grid gap-10 lg:grid-cols-2 items-center">
        <div className="hero-in">
          <p className="mono text-sm" style={{ color: 'var(--muted)' }}>{profile.title}</p>
          <h1 className="text-5xl sm:text-6xl font-extrabold my-4">{profile.name}</h1>
          <p className="text-xl max-w-xl" style={{ color: 'var(--muted)' }}>{profile.intro}</p>
          <div className="flex flex-wrap gap-3 mt-8">
            <a className="btn primary" href="#projects">View projects</a>
            <a className="btn" href={profile.resume} download><Download size={18} />Download resume</a>
            {profile.github && <a className="btn" href={profile.github} target="_blank" rel="noreferrer"><Github size={18} />GitHub</a>}
            {profile.linkedin && <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} />LinkedIn</a>}
          </div>
        </div>
        <pre className="term mono m-0" aria-label="Summary of skills as code"><code>
{`# profile.py\n`}<K>class</K>{` Developer:\n    name  = `}<S>"Muhammad Hussain Raza"</S>{`\n    role  = `}<S>"Python Developer"</S>{`\n    works_with = [\n        `}<S>"FastAPI"</S>{`, `}<S>"Django"</S>{`, `}<S>"Flask"</S>{`,\n        `}<S>"React.js"</S>{`, `}<S>"PostgreSQL"</S>{`,\n        `}<S>"XGBoost"</S>{`, `}<S>"LangChain"</S>{`,\n    ]\n    builds = [\n        `}<S>"APIs"</S>{`, `}<S>"ETL pipelines"</S>{`,\n        `}<S>"ML systems"</S>{`, `}<S>"web apps"</S>{`,\n    ]`}
        </code></pre>
      </div>
    </section>
  )
}
