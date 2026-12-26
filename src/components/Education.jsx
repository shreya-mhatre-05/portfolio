import { GraduationCap, MapPin } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import SpotlightCard from './SpotlightCard';

export default function Education({ education }) {
  return (
    <section id="education" className="section section--bordered education">
      <div className="container">
        <SectionHeader
          eyebrow={education.eyebrow}
          heading={education.heading}
          subtitle={education.subtitle}
        />

        <div className="timeline">
          {education.items.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 80}>
              <div className="timeline-item">
                <span className="timeline-dot" aria-hidden="true" />
                <SpotlightCard className="edu-card">
                  <div className="edu-card__top">
                    <div>
                      <h3 className="edu-card__degree">{item.degree}</h3>
                      <p className="edu-card__school">{item.institution}</p>
                    </div>

                    <div className="edu-card__badges">
                      <span className="badge">
                        <GraduationCap size={13} />
                        <span>{item.status}</span>
                      </span>
                      <span className="badge badge--blue">{item.expectedGraduation}</span>
                    </div>
                  </div>

                  <p className="edu-card__summary">{item.summary}</p>

                  <div className="edu-card__location">
                    <MapPin size={14} />
                    <span>{item.location}</span>
                  </div>
                </SpotlightCard>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
