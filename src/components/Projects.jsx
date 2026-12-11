
import './Projects.css';

const projectsData = [
  {
    title: 'Studio TFA',
    description: 'E-commerce platform for a client.',
    tech: [],
    link: 'https://studiotfa.com'
  }
];

const Projects = () => {
  return (
    <section id="projects" className="section projects">
      <h2 className="section-title">Selected Projects</h2>
      <div className="projects-grid">
        {projectsData.map((project, index) => (
          <div className="project-card glass-panel" key={index}>
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              {project.tech.length > 0 && (
                <div className="project-tech">
                  {project.tech.map((t, i) => (
                    <span key={i} className="tech-tag">{t}</span>
                  ))}
                </div>
              )}
            </div>
            <div className="project-footer">
              <a
                href={project.link}
                className="project-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Project &rarr;
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
