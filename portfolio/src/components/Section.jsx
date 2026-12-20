import { useReveal } from '../hooks/useReveal.js';

export default function Section({ id, index, title, children }) {
  const ref = useReveal();
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <div ref={ref} className="container reveal">
        <header className="section-head">
          <span className="eyebrow">{index}</span>
          <h2 id={`${id}-title`}>{title}</h2>
        </header>
        {children}
      </div>
    </section>
  );
}
