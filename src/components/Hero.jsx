import { ArrowRight, Code2, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import Reveal from './Reveal';
import SpotlightCard from './SpotlightCard';

export default function Hero({ profile }) {
  return (
    <section id="home" className="hero">
      <div className="container hero__grid">
        <div>
          <Reveal>
            <div className="status-pill">
              <span className="status-dot" aria-hidden="true" />
              <span>{profile.availability}</span>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <span className="hero__eyebrow-greeting">Hello, I&apos;m</span>
            <h1 className="hero__title">
              <span className="hero__gradient">{profile.name}</span>
            </h1>
            <p className="hero__role">{profile.heroSubtitle}</p>
          </Reveal>

          <Reveal delay={130}>
            <p className="hero__summary">{profile.intro}</p>
          </Reveal>

          <Reveal delay={200}>
            <div className="hero__actions">
              <a href="#skills" className="btn btn--primary">
                <Code2 size={16} />
                <span>Explore My Skills</span>
              </a>
              <a href="#contact" className="btn btn--secondary">
                <Mail size={16} />
                <span>Contact Me</span>
                <ArrowRight size={15} />
              </a>
            </div>
          </Reveal>

          <Reveal delay={260}>
            <div className="hero__meta">
              <span className="hero__meta-item">
                <MapPin size={15} />
                <span>{profile.location}</span>
              </span>

              <a
                href={profile.socials[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__meta-item"
              >
                <Linkedin size={15} />
                <span>LinkedIn</span>
              </a>

              <a
                href={profile.socials[1].url}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__meta-item"
              >
                <Github size={15} />
                <span>{profile.socials[1].handle}</span>
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={150}>
          <div className="dev-visual">
            <SpotlightCard className="terminal-card" aria-label="Developer profile summary">
              <div className="terminal-card__bar">
                <div className="terminal-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="terminal-card__filename">shreya.profile.js</span>
              </div>

              <div className="terminal-card__body">
                <div className="code-line">
                  <span className="code-num">1</span>
                  <span>
                    <span className="code-kw">const</span> developer = {'{'}
                  </span>
                </div>
                {profile.codeSnippet.map((line, index) => (
                  <div className="code-line" key={line.key}>
                    <span className="code-num">{index + 2}</span>
                    <span>
                      {'  '}
                      <span className="code-key">{line.key}</span>:{' '}
                      <span className="code-val">{line.value}</span>,
                    </span>
                  </div>
                ))}
                <div className="code-line">
                  <span className="code-num">{profile.codeSnippet.length + 2}</span>
                  <span>{'}'};</span>
                </div>
              </div>

              <div className="terminal-card__footer">
                <div className="terminal-stat">
                  <span className="terminal-stat__label">University</span>
                  <span className="terminal-stat__value">Ajeenkya DY Patil Univ.</span>
                </div>
                <div className="terminal-stat">
                  <span className="terminal-stat__label">Current Stage</span>
                  <span className="terminal-stat__value">2nd Year · Beginner</span>
                </div>
              </div>
            </SpotlightCard>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
