export default function ProjectCard({ project, index, ...rest }) {
  const { name, summary, stack, repo, demo, featured } = project;
  return (
    <article className="card" {...rest}>
      <div className="card-top">
        <span className="card-num">{String(index + 1).padStart(2, '0')}</span>
        {featured && <span className="tag">Featured</span>}
      </div>
      <h3>{name}</h3>
      <p>{summary}</p>
      <ul className="stack" aria-label="Tech stack">
        {stack.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <div className="card-links">
        <a href={repo} target="_blank" rel="noreferrer" aria-label={`${name} source code on GitHub`}>Code ↗</a>
        {demo && (
          <a href={demo} target="_blank" rel="noreferrer" aria-label={`${name} live demo`}>Live demo ↗</a>
        )}
      </div>
    </article>
  );
}
