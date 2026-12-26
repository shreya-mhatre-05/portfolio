import { CheckSquare, ExternalLink, Github, Layers, Server, Sparkles } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import SpotlightCard from './SpotlightCard';

const HIGHLIGHT_ICONS = [CheckSquare, Server, Sparkles];

export default function Projects({ projects }) {
  return (
    <section id="projects" className="section section--bordered projects">
      <div className="container">
        <SectionHeader
          eyebrow={projects.eyebrow}
          heading={projects.heading}
          subtitle={projects.subtitle}
        />

        <div className="projects-list">
          {projects.items.map((project, idx) => (
            <Reveal key={project.id} delay={60 + idx * 80}>
              <SpotlightCard as="article" className="project-showcase-card">
                <div className="project-showcase-card__main">
                  <div className="project-showcase-card__accent" aria-hidden="true" />

                  <div className="project-showcase-card__badges">
                    <span className="badge">
                      <Layers size={13} />
                      <span>{project.category}</span>
                    </span>
                    {project.featuredBadge ? (
                      <span className="badge badge--blue">
                        <Sparkles size={13} />
                        <span>{project.featuredBadge}</span>
                      </span>
                    ) : null}
                  </div>

                  <h3 className="project-showcase-card__title">{project.title}</h3>
                  <p className="project-showcase-card__desc">{project.description}</p>

                  <div className="project-tech-block">
                    <span className="project-tech-block__label">Technologies Used</span>
                    <ul className="project-tech-tags" aria-label="Technologies used">
                      {project.technologies.map((tech) => (
                        <li key={tech} className="project-tech-tag">
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="project-showcase-card__actions">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--primary"
                    >
                      <span>Live Demo</span>
                      <ExternalLink size={15} />
                    </a>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--secondary"
                    >
                      <Github size={16} />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>

                {project.highlights?.length ? (
                  <div className="project-showcase-card__aside" aria-label="Project highlights">
                    <div className="project-aside__header">
                      <span className="project-aside__dot" aria-hidden="true" />
                      <span>Key Capabilities</span>
                    </div>

                    <ul className="project-highlights">
                      {project.highlights.map((item, hIdx) => {
                        const Icon = HIGHLIGHT_ICONS[hIdx % HIGHLIGHT_ICONS.length];
                        return (
                          <li key={item.title} className="project-highlight-item">
                            <div className="project-highlight-item__icon" aria-hidden="true">
                              <Icon size={17} />
                            </div>
                            <div>
                              <h4 className="project-highlight-item__title">{item.title}</h4>
                              <p className="project-highlight-item__detail">{item.detail}</p>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ) : null}
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
