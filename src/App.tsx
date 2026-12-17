import { useEffect, useRef, useState } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  ArrowUp,
  MapPin,
  Mail,
  Phone,
  Menu,
  X,
  Plus,
  Clapperboard,
  PanelsTopLeft,
  BriefcaseBusiness,
  Activity,
  CodeXml,
  ChartNoAxesCombined,
  BrainCircuit,
  Server,
  Terminal,
  Monitor,
  BookOpen,
} from 'lucide-react'
import { Constellation } from './Constellation'
import { contact, projects, skills, inProgress, type Project } from './portfolio'

function GitHubIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .6a11.7 11.7 0 0 0-3.7 22.8c.6.1.8-.2.8-.55v-2.3c-3.26.7-3.95-1.4-3.95-1.4-.53-1.36-1.3-1.72-1.3-1.72-1.06-.73.08-.72.08-.72 1.18.09 1.8 1.21 1.8 1.21 1.04 1.8 2.74 1.28 3.41.98.11-.76.41-1.28.75-1.57-2.6-.3-5.34-1.3-5.34-5.79 0-1.28.46-2.33 1.21-3.15-.12-.3-.52-1.48.12-3.1 0 0 .98-.31 3.22 1.2a11.2 11.2 0 0 1 5.86 0c2.24-1.51 3.22-1.2 3.22-1.2.64 1.62.24 2.8.12 3.1.75.82 1.21 1.87 1.21 3.15 0 4.5-2.74 5.49-5.35 5.78.42.37.8 1.08.8 2.18v3.35c0 .34.21.66.81.55A11.7 11.7 0 0 0 12 .6Z" />
    </svg>
  )
}

function Logo() {
  return (
    <a href="#top" className="logo" aria-label="Pratik Yelwande, back to top">
      <svg width="52" height="34" viewBox="0 0 60 36" fill="currentColor" aria-hidden="true">
        <path d="M0 36 6 12h8l-1.6 6h8L23 8H2l2-8h22l6 7-4 13-6 6H10L8 36zm30 0 4-15L29 0h8l3 13L50 0h10L42 22l-4 14z" />
      </svg>
    </a>
  )
}

function Header() {
  const [isOpen, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)
  useEffect(() => {
    if (!isOpen) return
    function outside(e: Event) {
      if (!header.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
    }
  }, [isOpen])

  return (
    <header
      ref={header}
      id="top"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && isOpen) {
          setOpen(false)
          toggle.current?.focus()
        }
      }}
    >
      <div
        className="wrap bar"
        onClick={(e) => {
          if ((e.target as Element).closest('a')) setOpen(false)
        }}
      >
        <Logo />
        <span className="location">
          <MapPin size={15} /> Maharashtra, India
        </span>
        <button
          type="button"
          className="menu"
          ref={toggle}
          aria-controls="main-nav"
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
        <nav id="main-nav" className={isOpen ? 'expanded' : ''} aria-label="Main">
          <a href="#projects">Projects</a>
          <a href="#stack">Stack</a>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#contact" className="button outline">
            Contact <ArrowUpRight size={17} />
          </a>
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero wrap" aria-labelledby="headline">
      <div className="intro">
        <p className="eyebrow">Pratik Yelwande</p>
        <h1 id="headline">
          AI Engineer
          <br />
          <span>&amp;</span> Software
          <br />
          Developer<span>.</span>
        </h1>
        <p className="summary">
          I build practical AI applications, from data preparation and model training to evaluation,
          integration, and deployment.
        </p>
        <div className="actions">
          <a className="button primary" href="#projects">
            Explore projects <ArrowDown size={19} />
          </a>
          <a className="button outline" href={contact.github}>
            <GitHubIcon /> GitHub <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
      <Constellation />
    </section>
  )
}

function Diagram({ labels }: { labels: string[] }) {
  return (
    <svg className="diagram" viewBox="0 0 460 330" role="img" aria-label={labels.join(', then ')}>
      <defs>
        <pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="#9aefd4" />
        </pattern>
        <linearGradient id="glass" x1="0" y1="1" x2="1" y2="0">
          <stop stopColor="#254c49" />
          <stop offset="1" stopColor="#101424" />
        </linearGradient>
      </defs>
      <g stroke="#aebcda" strokeDasharray="3 5" strokeWidth=".85">
        <path d="M46 88v158M158 32v158M270 88v158M158 144v158" />
      </g>
      {labels.map((_, i) => {
        const n = 2 - i
        return (
          <g key={i} transform={`translate(0 ${n * 76})`}>
            <g transform="matrix(1 .5 -1 .5 158 32)">
              <rect
                width="112"
                height="112"
                rx="6"
                fill="url(#glass)"
                fillOpacity=".82"
                stroke="#8ff1d4"
              />
              {n === 0 && <rect x="6" y="6" width="100" height="100" fill="url(#dots)" />}
              {n === 1 &&
                Array.from({ length: 8 }, (_, k) => (
                  <path
                    key={k}
                    stroke="#8ff1d4"
                    opacity=".65"
                    d={`M12 ${k * 11 + 18} h${k % 3 === 0 ? 60 : 87}`}
                  />
                ))}
              {n === 2 && (
                <path
                  transform="rotate(-45 56 56)"
                  d="M36 59l14 14 29-32"
                  stroke="#8ff1d4"
                  strokeWidth="3"
                  fill="none"
                />
              )}
            </g>
            <path d="M269 88h29l12-12h20" stroke="#9ba9c8" fill="none" />
            <circle cx="269" cy="88" r="3.5" fill="#8ff1d4" />
            <text x="310" y="62" fill="currentColor" fontSize="15" fontWeight="500">
              {labels[n]}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

const projectIcons = [BrainCircuit, Clapperboard, PanelsTopLeft, BriefcaseBusiness, Activity]

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { id, name, intro, stack, source, status, diagram, demoGuide, details } = project
  const Icon = projectIcons[index]
  const sourceLink = source && (
    <a
      className={diagram ? 'button primary' : 'text-link source-link'}
      href={source}
      aria-label={`View source for ${name}`}
    >
      <GitHubIcon /> View source <ArrowUpRight size={16} />
    </a>
  )
  return (
    <article
      id={id}
      className={diagram ? 'project featured' : 'project'}
      tabIndex={-1}
      aria-labelledby={id + '-title'}
    >
      <div className="project-main">
        <div className="project-content">
          <div className="project-top">
            <span className="project-index">0{index + 1}</span>
            <span className="status">{status}</span>
            {!diagram && Icon && <Icon />}
          </div>
          <h3 id={id + '-title'}>{name}</h3>
          <p>{intro}</p>
          <ul className="stack" aria-label="Technology">
            {stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          {diagram && (source || demoGuide) && (
            <div className="actions">
              {sourceLink}
              {demoGuide && (
                <a className="button outline" href={demoGuide}>
                  <BookOpen size={17} /> Demo guide <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          )}
        </div>
        {diagram && (
          <div className="diagram-panel">
            <Diagram labels={diagram} />
          </div>
        )}
      </div>
      <div className="project-footer">
        {!diagram && sourceLink}
        <details>
          <summary aria-label={`${diagram ? 'How it works' : 'Project notes'} for ${name}`}>
            {diagram ? 'How it works' : 'Project notes'} <Plus size={20} />
          </summary>
          <div className="notes">
            {details.map(({ title, text }) => (
              <div key={title}>
                <h4>{title}</h4>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </details>
      </div>
    </article>
  )
}

function Projects() {
  return (
    <section className="wrap section" id="projects" aria-labelledby="work-heading">
      <div className="section-head">
        <h2 id="work-heading">Selected work</h2>
        <a className="text-link" href={contact.github + '?tab=repositories'}>
          All repositories <ArrowUpRight size={17} />
        </a>
      </div>
      <div className="cards">
        {projects.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} />
        ))}
      </div>
    </section>
  )
}

const skillIcons = [CodeXml, ChartNoAxesCombined, BrainCircuit, Monitor, Server, Terminal]

function Stack() {
  return (
    <section id="stack" className="wrap section" aria-labelledby="stack-heading">
      <h2 id="stack-heading">Technologies &amp; libraries</h2>
      <dl className="toolkit">
        {skills.map(([group, items], index) => {
          const Icon = skillIcons[index]
          return (
            <div key={group}>
              <dt>
                {Icon && <Icon size={21} strokeWidth={1.7} />}
                {group}
              </dt>
              <dd>{items}</dd>
            </div>
          )
        })}
      </dl>
    </section>
  )
}

function About() {
  return (
    <div className="wrap section about-grid">
      <section id="about" aria-labelledby="about-heading">
        <h2 id="about-heading">About me</h2>
        <p>
          Building dashboards taught me to ask who needs the information and what they’ll do with it. I
          bring the same questions to AI. In my support project, for example, agents can check the policy
          behind a draft before sending it.
        </p>
        <p>
          I enjoy working across the whole process, from preparing datasets and evaluating models to
          building the APIs and interfaces people use.
        </p>
        <div className="current-work" id={inProgress.id}>
          <p className="eyebrow">In progress</p>
          <h3>{inProgress.name}</h3>
          <p>{inProgress.text}</p>
        </div>
      </section>
      <section id="experience" aria-labelledby="exp-heading">
        <h2 id="exp-heading">Experience</h2>
        <div className="timeline">
          <p className="date">July 2024 – July 2025</p>
          <h3>Software Developer</h3>
          <p className="institution">64 Squares LLP</p>
          <p>
            I worked on ViziSmart’s role-based dashboards using React, Material UI, and Tailwind CSS,
            with i18next for internationalization.
          </p>
        </div>
        <h3>Education</h3>
        <div className="timeline">
          <p className="date">2022 – 2024</p>
          <h4>MCA</h4>
          <p>Savitribai Phule Pune University</p>
          <p className="date">2019 – 2022</p>
          <h4>B.Sc. Computer Science</h4>
        </div>
      </section>
    </div>
  )
}

function Contact() {
  return (
    <section id="contact" className="wrap section" aria-labelledby="contact-heading">
      <p className="eyebrow">Contact</p>
      <h2 id="contact-heading">
        Let’s connect<span>.</span>
      </h2>
      <div className="actions">
        <a className="button primary" href={contact.github}>
          <GitHubIcon /> GitHub <ArrowUpRight size={17} />
        </a>
        {contact.linkedin && (
          <a className="button outline" href={contact.linkedin}>
            LinkedIn <ArrowUpRight size={17} />
          </a>
        )}
        {contact.email && (
          <a className="button outline" href={'mailto:' + contact.email}>
            <Mail size={17} /> {contact.email}
          </a>
        )}
        {contact.phone && (
          <a className="button outline" href={'tel:' + contact.phone.replace(/\s/g, '')}>
            <Phone size={17} /> {contact.phone}
          </a>
        )}
        {contact.resume && (
          <a className="button outline" href={contact.resume}>
            Résumé <ArrowUpRight size={17} />
          </a>
        )}
      </div>
    </section>
  )
}

export function App() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches)
      return
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        if (!entry.target.matches(':target, :focus-within')) entry.target.classList.add('entered')
        observer.unobserve(entry.target)
      }
    })
    document
      .querySelectorAll('.project, .toolkit > div, .about-grid section, #contact')
      .forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <a className="skip" href="#projects">
        Skip to projects
      </a>
      <Header />
      <main>
        <Hero />
        <Projects />
        <Stack />
        <About />
        <Contact />
      </main>
      <footer className="wrap">
        <Logo />
        <span>Pratik Yelwande</span>
        <a href="#top" className="text-link">
          Back to top <ArrowUp size={16} />
        </a>
      </footer>
    </>
  )
}
