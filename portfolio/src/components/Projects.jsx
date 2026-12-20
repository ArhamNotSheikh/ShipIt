import { useState } from 'react';
import Section from './Section.jsx';
import ProjectCard from './ProjectCard.jsx';
import { projects } from '../data/projects.js';
import { useMedia } from '../hooks/useMedia.js';

const CARD_W = 360;

function Carousel() {
  const n = projects.length;
  const [active, setActive] = useState(0);
  const step = 360 / n;
  const radius = Math.max(380, Math.round(CARD_W / 2 / Math.tan(Math.PI / n)) + 60);
  const go = (d) => setActive((a) => (a + d + n) % n);

  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
  };

  return (
    <div
      className="carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Projects"
      tabIndex={0}
      onKeyDown={onKey}
      style={{ '--r': `${radius}px`, '--w': `${CARD_W}px` }}
    >
      <div className="scene">
        <div className="ring" style={{ transform: `translateZ(-${radius}px) rotateY(${-active * step}deg)` }}>
          {projects.map((p, i) => (
            <div
              key={p.id}
              className={`slot${i === active ? ' active' : ''}`}
              style={{ transform: `rotateY(${i * step}deg) translateZ(${radius}px)` }}
              inert={i !== active}
              aria-hidden={i !== active}
            >
              <ProjectCard project={p} index={i} />
            </div>
          ))}
        </div>
      </div>
      <div className="carousel-ctrl">
        <button className="btn" onClick={() => go(-1)} aria-label="Previous project">←</button>
        <div className="dots" role="group" aria-label="Choose project">
          {projects.map((p, i) => (
            <button
              key={p.id}
              className={i === active ? 'on' : ''}
              onClick={() => setActive(i)}
              aria-label={`Show ${p.name}`}
              aria-current={i === active}
            />
          ))}
        </div>
        <button className="btn" onClick={() => go(1)} aria-label="Next project">→</button>
      </div>
      <p className="sr-only" aria-live="polite">{`Showing ${projects[active].name}, project ${active + 1} of ${n}`}</p>
    </div>
  );
}

function Grid() {
  return (
    <div className="grid">
      {projects.map((p, i) => (
        <ProjectCard key={p.id} project={p} index={i} />
      ))}
    </div>
  );
}

export default function Projects() {
  const wide = useMedia('(min-width: 900px)');
  const reduced = useMedia('(prefers-reduced-motion: reduce)');
  return (
    <Section id="projects" index="03" title="Selected projects">
      {wide && !reduced ? <Carousel /> : <Grid />}
    </Section>
  );
}
