import Section from './Section.jsx';
import { site } from '../data/site.js';

export default function Contact() {
  return (
    <Section id="contact" index="05" title="Get in touch">
      <p className="body-lg contact-lede">
        I'm looking for internship opportunities and happy to talk about projects, web development or data work.
      </p>
      <div className="hero-links">
        {site.email && <a className="btn primary" href={`mailto:${site.email}`}>{site.email}</a>}
        <a className={`btn${site.email ? '' : ' primary'}`} href={site.github} target="_blank" rel="noreferrer">GitHub</a>
        {site.linkedin && <a className="btn" href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
      </div>
    </Section>
  );
}
