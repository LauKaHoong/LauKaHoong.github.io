import { useEffect, useState } from 'react';
import { profile, about, skills, projects, experience, education } from './data.js';

const NAV = ['about', 'projects', 'experience', 'contact'];

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <a href="#top" className="nav__logo">
        <span className="accent">&gt;</span> lkh<span className="cursor">_</span>
      </a>
      <button className="nav__toggle" onClick={() => setOpen(!open)} aria-label="Menu">
        {open ? '✕' : '☰'}
      </button>
      <nav className={`nav__links ${open ? 'is-open' : ''}`}>
        {NAV.map((id, i) => (
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
            <span className="mono accent">0{i + 1}.</span> {id}
          </a>
        ))}
        <a className="btn btn--small" href={profile.cv} target="_blank" rel="noreferrer">
          CV
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <p className="mono accent">Hi, my name is</p>
      <h1>{profile.name}.</h1>
      <h2>{profile.role}.</h2>
      <p className="hero__tagline">{profile.tagline}</p>
      <div className="hero__actions">
        <a className="btn" href="#projects">See my projects</a>
        <a className="btn btn--ghost" href={profile.cv} target="_blank" rel="noreferrer">
          Download CV
        </a>
      </div>
      <div className="hero__links mono">
        <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
        <span>/</span>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <span>/</span>
        <a href={`mailto:${profile.email}`}>Email</a>
      </div>
    </section>
  );
}

function SectionTitle({ num, children }) {
  return (
    <h3 className="section__title">
      <span className="mono accent">0{num}.</span> {children}
    </h3>
  );
}

function About() {
  return (
    <section className="section reveal" id="about">
      <SectionTitle num={1}>About me</SectionTitle>
      <div className="about">
        <div>
          {about.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <div className="skills">
          {skills.map((s) => (
            <div key={s.group} className="skills__group">
              <h4 className="mono">{s.group}</h4>
              <ul>
                {s.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section reveal" id="projects">
      <SectionTitle num={2}>Things I've built</SectionTitle>
      <div className="projects">
        {projects.map((p) => (
          <article key={p.title} className="card">
            <div className="card__top">
              <span className="card__tag mono">{p.tag}</span>
              <div className="card__links">
                {p.github && <a href={p.github} target="_blank" rel="noreferrer">Code ↗</a>}
                {p.demo && <a href={p.demo} target="_blank" rel="noreferrer">View ↗</a>}
              </div>
            </div>
            <h4>{p.title}</h4>
            <p>{p.description}</p>
            <ul className="card__tech mono">
              {p.tech.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function Timeline({ items }) {
  return (
    <ol className="timeline">
      {items.map((e) => (
        <li key={e.title + e.org}>
          <div className="timeline__head">
            <h4>
              {e.title} <span className="accent">@ {e.org}</span>
            </h4>
            <span className="mono muted">{e.period}</span>
          </div>
          {e.points && (
            <ul>
              {e.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  );
}

function Experience() {
  return (
    <section className="section reveal" id="experience">
      <SectionTitle num={3}>Experience & education</SectionTitle>
      <div className="exp">
        <div>
          <h4 className="mono muted exp__label">// experience</h4>
          <Timeline items={experience} />
        </div>
        <div>
          <h4 className="mono muted exp__label">// education</h4>
          <Timeline items={education} />
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section contact reveal" id="contact">
      <p className="mono accent">04. What's next?</p>
      <h3>Get in touch</h3>
      <p>
        I'm looking for a software engineering or AI internship starting January 2027. If you have a
        role, a project, or just want to say hi, my inbox is open.
      </p>
      <a className="btn" href={`mailto:${profile.email}`}>Say hello</a>
    </section>
  );
}

export default function App() {
  // fade sections in as they scroll into view
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => en.isIntersecting && en.target.classList.add('is-visible')),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <footer className="footer mono">
        Designed & built by {profile.name} · {new Date().getFullYear()}
      </footer>
    </>
  );
}
