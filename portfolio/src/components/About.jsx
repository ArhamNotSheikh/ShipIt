import Section from './Section.jsx';
import { about, interests } from '../data/site.js';

export default function About() {
  return (
    <Section id="about" index="01" title="About">
      <div className="about-grid">
        <div>
          {about.map((p) => (
            <p key={p} className="body-lg">{p}</p>
          ))}
        </div>
        <ul className="chips" aria-label="Interests">
          {interests.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
