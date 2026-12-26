import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';

export default function Footer({ profile, copyright }) {
  const linkedin = profile.socials.find((s) => s.id === 'linkedin');
  const github = profile.socials.find((s) => s.id === 'github');

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__identity">
          <span className="footer__name">{profile.name}</span>
          <span className="footer__role">{profile.role}</span>
          <p className="footer__copyright">{copyright}</p>
        </div>

        <div className="footer__right">
          <div className="footer__socials">
            {linkedin ? (
              <a
                href={linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-link"
              >
                <Linkedin size={15} />
                <span>LinkedIn</span>
              </a>
            ) : null}

            {github ? (
              <a
                href={github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-link"
              >
                <Github size={15} />
                <span>GitHub</span>
              </a>
            ) : null}

            <a href={`mailto:${profile.email}`} className="footer__social-link">
              <Mail size={15} />
              <span>Email</span>
            </a>
          </div>

          <a href="#home" className="btn btn--ghost btn--sm" aria-label="Back to top">
            <span>Top</span>
            <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
