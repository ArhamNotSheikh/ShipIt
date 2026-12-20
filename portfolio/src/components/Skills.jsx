import Section from './Section.jsx';
import { skills } from '../data/skills.js';

export default function Skills() {
  return (
    <Section id="skills" index="02" title="Skills">
      <div className="skills-grid">
        {skills.map(({ category, items }) => (
          <div key={category} className="skill-group">
            <h3>{category}</h3>
            <ul>
              {items.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
