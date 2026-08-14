import { projects } from "../data/content";

function Projects() {
  return (
    <section id="projects" className="section">
      <h2 className="section__heading">Projects</h2>
      <div className="project-grid">
        {projects.map((project) => (
          <article key={project.name} className="project-card">
            <p className="project-card__tag">{project.tag}</p>
            <h3>{project.name}</h3>
            <p className="project-card__text">{project.summary}</p>
            {project.detail && <p className="project-card__text">{project.detail}</p>}
            {project.result && (
              <p className="project-card__result">
                <strong>Result:</strong> {project.result}
              </p>
            )}
            <ul className="tag-list project-card__stack">
              {project.stack.map((tech) => (
                <li key={tech} className="tag">
                  {tech}
                </li>
              ))}
            </ul>
            {project.link && (
              <a href={project.link} target="_blank" rel="noreferrer">
                View publication →
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
