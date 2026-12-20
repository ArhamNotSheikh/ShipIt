import { site } from '../data/site.js';

export default function Hero() {
  return (
    <section id="top" className="hero" aria-label="Introduction">
      <div className="container">
        <p className="eyebrow hero-in" style={{ '--d': '0.1s' }}>{site.role} · IIIT Vadodara</p>
        <h1>
          <span className="line"><span className="hero-in" style={{ '--d': '0.25s' }}>Hi, I'm</span></span>
          <span className="line"><span className="hero-in accent" style={{ '--d': '0.4s' }}>{site.name}.</span></span>
        </h1>
        <p className="lede hero-in" style={{ '--d': '0.7s' }}>{site.tagline}</p>
        <div className="hero-links hero-in" style={{ '--d': '0.9s' }}>
          <a className="btn primary" href="#projects">View projects</a>
          <a className="btn" href={site.github} target="_blank" rel="noreferrer">GitHub</a>
          {site.linkedin && <a className="btn" href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
          <a className="btn" href="#contact">Contact</a>
        </div>
      </div>
      <a href="#about" className="scroll-hint" aria-label="Scroll to About">↓</a>
    </section>
  );
}
