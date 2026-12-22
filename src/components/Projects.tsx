import { projects } from "../data";

const delayClass = ["", " delay-1", " delay-2"];

export function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="section-head">
        <div>
          <p className="eyebrow reveal">Selected Projects</p>
          <h2 className="reveal delay-1">
            Simplicity
            <br />
            in every detail.
          </h2>
        </div>
        <a href="#contact" className="text-link reveal delay-2">
          View all projects <span className="arrow">↗</span>
        </a>
      </div>

      <div className="project-grid">
        {projects.map((project, i) => (
          <a
            key={project.title}
            href="#contact"
            className={`project-card reveal${delayClass[i % 3]}`}
          >
            <div className="card-img">
              <img src={project.image} alt={project.alt} loading="lazy" />
            </div>
            <div className="card-meta">
              <h3>{project.title}</h3>
              <p>{project.category}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
