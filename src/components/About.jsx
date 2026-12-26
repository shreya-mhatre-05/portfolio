import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import SpotlightCard from './SpotlightCard';

export default function About({ about, profile }) {
  return (
    <section id="about" className="section section--bordered about">
      <div className="container">
        <SectionHeader eyebrow={about.eyebrow} heading={about.heading} />

        <div className="about__grid">
          <Reveal delay={60}>
            <SpotlightCard className="identity-card">
              <div className="identity-card__top">
                <div className="identity-monogram" aria-hidden="true">
                  {profile.initials}
                </div>
                <div>
                  <h3 className="identity-card__name">{profile.name}</h3>
                  <p className="identity-card__role">{profile.role}</p>
                </div>
              </div>

              <div className="identity-list">
                <div className="identity-list__row">
                  <span className="identity-list__key">university</span>
                  <span className="identity-list__val">Ajeenkya DY Patil University</span>
                </div>
                <div className="identity-list__row">
                  <span className="identity-list__key">program</span>
                  <span className="identity-list__val">B.Tech AI &amp; Data Science</span>
                </div>
                <div className="identity-list__row">
                  <span className="identity-list__key">year</span>
                  <span className="identity-list__val">Second Year (2029)</span>
                </div>
                <div className="identity-list__row">
                  <span className="identity-list__key">location</span>
                  <span className="identity-list__val">{profile.location}</span>
                </div>
                <div className="identity-list__row">
                  <span className="identity-list__key">skill_level</span>
                  <span className="identity-list__val">Beginner · Continuous Learner</span>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          <div className="about__story">
            {about.paragraphs.map((text, idx) => (
              <Reveal key={idx} delay={70 + idx * 55}>
                <p className="about__paragraph">{text}</p>
              </Reveal>
            ))}

            <Reveal delay={230}>
              <div className="facts-grid">
                {about.highlights.map((fact) => (
                  <SpotlightCard key={fact.label} className="fact-card">
                    <div className="fact-card__label">{fact.label}</div>
                    <div className="fact-card__value">{fact.value}</div>
                    <div className="fact-card__detail">{fact.detail}</div>
                  </SpotlightCard>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
