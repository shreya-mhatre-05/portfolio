import { Code2, GitBranch, Layers } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import SpotlightCard from './SpotlightCard';

const GROUP_ICONS = {
  frontend: Layers,
  programming: Code2,
  tools: GitBranch,
};

export default function Skills({ skills }) {
  return (
    <section id="skills" className="section section--bordered skills">
      <div className="container">
        <SectionHeader
          eyebrow={skills.eyebrow}
          heading={skills.heading}
          subtitle={skills.subtitle}
        />

        <div className="skills-layout">
          {skills.groups.map((group, idx) => {
            const Icon = GROUP_ICONS[group.id] || Code2;
            return (
              <Reveal key={group.id} delay={idx * 75}>
                <SpotlightCard className="skill-group-card">
                  <div className="skill-group-card__head">
                    <div>
                      <h3 className="skill-group-card__title">{group.title}</h3>
                      <p className="skill-group-card__desc">{group.description}</p>
                    </div>
                    <div className="skill-group-card__icon" aria-hidden="true">
                      <Icon size={20} />
                    </div>
                  </div>

                  <ul className="skill-list">
                    {group.items.map((item) => (
                      <li key={item.name} className="skill-item">
                        <div className="skill-item__top">
                          <span className="skill-item__name">{item.name}</span>
                          <span className="skill-item__stage">{item.stage}</span>
                        </div>
                        <p className="skill-item__note">{item.note}</p>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
