import Reveal from './Reveal';

/**
 * Consistent editorial section header with eyebrow index, heading, and optional subtitle.
 */
export default function SectionHeader({ eyebrow, heading, subtitle }) {
  return (
    <Reveal>
      <header className="section-header">
        <span className="eyebrow">{eyebrow}</span>
        <h2 className="section-title">{heading}</h2>
        {subtitle ? <p className="section-subtitle">{subtitle}</p> : null}
      </header>
    </Reveal>
  );
}
