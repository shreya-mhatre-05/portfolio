import { Briefcase, CheckCircle2 } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import SpotlightCard from './SpotlightCard';

export default function Experience({ experience }) {
  return (
    <section id="experience" className="section section--bordered experience">
      <div className="container">
        <SectionHeader eyebrow={experience.eyebrow} heading={experience.heading} />

        <Reveal delay={70}>
          <SpotlightCard className="experience-card">
            <div className="experience-card__head">
              <h3 className="experience-card__title">Seeking First Internship Opportunity</h3>
              <span className="badge">
                <Briefcase size={13} />
                <span>{experience.statusBadge}</span>
              </span>
            </div>

            <p className="experience-card__summary">{experience.summary}</p>

            <div className="experience-traits">
              {experience.traits.map((trait) => (
                <div key={trait} className="trait-pill">
                  <CheckCircle2
                    size={17}
                    color="#a78bfa"
                    style={{ flexShrink: 0, marginTop: '2px' }}
                  />
                  <span>{trait}</span>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
}
