import Section from './Section.jsx';
import { education } from '../data/site.js';

export default function Education() {
  return (
    <Section id="education" index="04" title="Education">
      <ol className="timeline">
        {education.map((e) => (
          <li key={e.title}>
            <h3>{e.title}</h3>
            <p className="muted">{e.place}</p>
            <p>{e.note}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
