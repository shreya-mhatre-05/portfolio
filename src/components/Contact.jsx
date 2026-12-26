import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import SpotlightCard from './SpotlightCard';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact({ contact, profile, onNotify }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const linkedin = profile.socials.find((s) => s.id === 'linkedin');
  const github = profile.socials.find((s) => s.id === 'github');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      onNotify(`Copied ${profile.email} to clipboard.`);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      onNotify('Copy unavailable here. Use the email link directly.');
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const subjectText = form.subject.trim() || `Internship Inquiry from ${form.name.trim()}`;
    const bodyText = `Hi Shreya,\n\n${form.message.trim()}\n\nBest regards,\n${form.name.trim()}\n${form.email.trim()}`;
    const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(
      subjectText
    )}&body=${encodeURIComponent(bodyText)}`;

    window.location.href = mailtoUrl;
    setSubmitted(true);
    onNotify('Opening your email client with a pre-filled message.');
    setForm(INITIAL_FORM);
  };

  return (
    <section id="contact" className="section section--bordered contact">
      <div className="container">
        <SectionHeader
          eyebrow={contact.eyebrow}
          heading={contact.heading}
          subtitle={contact.description}
        />

        <div className="contact__grid">
          <div className="contact-cards">
            <Reveal delay={60}>
              <SpotlightCard className="contact-info-card">
                <div className="contact-info-card__left">
                  <div className="contact-info-card__icon" aria-hidden="true">
                    <Mail size={19} />
                  </div>
                  <div>
                    <div className="contact-info-card__label">Email</div>
                    <a href={`mailto:${profile.email}`} className="contact-info-card__value">
                      {profile.email}
                    </a>
                  </div>
                </div>
                <div className="contact-info-card__actions">
                  <button
                    type="button"
                    className="btn btn--secondary btn--sm"
                    onClick={handleCopyEmail}
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </SpotlightCard>
            </Reveal>

            {linkedin ? (
              <Reveal delay={110}>
                <SpotlightCard className="contact-info-card">
                  <div className="contact-info-card__left">
                    <div className="contact-info-card__icon" aria-hidden="true">
                      <Linkedin size={19} />
                    </div>
                    <div>
                      <div className="contact-info-card__label">{linkedin.label}</div>
                      <a
                        href={linkedin.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-info-card__value"
                      >
                        {linkedin.handle}
                      </a>
                    </div>
                  </div>
                  <a
                    href={linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--ghost btn--sm"
                    aria-label="Open LinkedIn profile"
                  >
                    <span>Profile</span>
                    <ArrowUpRight size={14} />
                  </a>
                </SpotlightCard>
              </Reveal>
            ) : null}

            {github ? (
              <Reveal delay={160}>
                <SpotlightCard className="contact-info-card">
                  <div className="contact-info-card__left">
                    <div className="contact-info-card__icon" aria-hidden="true">
                      <Github size={19} />
                    </div>
                    <div>
                      <div className="contact-info-card__label">{github.label}</div>
                      <a
                        href={github.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-info-card__value"
                      >
                        {profile.githubUsername}
                      </a>
                    </div>
                  </div>
                  <a
                    href={github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--ghost btn--sm"
                    aria-label="Open GitHub profile"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight size={14} />
                  </a>
                </SpotlightCard>
              </Reveal>
            ) : null}

            <Reveal delay={210}>
              <SpotlightCard className="contact-info-card">
                <div className="contact-info-card__left">
                  <div className="contact-info-card__icon" aria-hidden="true">
                    <MapPin size={19} />
                  </div>
                  <div>
                    <div className="contact-info-card__label">Location</div>
                    <div className="contact-info-card__value">{profile.location}</div>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>

            <Reveal delay={260}>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', paddingLeft: '0.25rem' }}>
                {contact.note}
              </p>
            </Reveal>
          </div>

          <Reveal delay={110}>
            <SpotlightCard className="contact-form-card">
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className="field">
                    <label htmlFor="contact-name" className="field__label">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      className="field__input"
                      placeholder="Your name"
                      value={form.name}
                      onChange={handleChange}
                    />
                    {errors.name ? <span className="field__error">{errors.name}</span> : null}
                  </div>

                  <div className="field">
                    <label htmlFor="contact-email" className="field__label">
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      className="field__input"
                      placeholder="name@company.com"
                      value={form.email}
                      onChange={handleChange}
                    />
                    {errors.email ? <span className="field__error">{errors.email}</span> : null}
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="contact-subject" className="field__label">
                    Subject (Optional)
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    className="field__input"
                    placeholder="Web / Frontend Development Internship"
                    value={form.subject}
                    onChange={handleChange}
                  />
                </div>

                <div className="field">
                  <label htmlFor="contact-message" className="field__label">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    className="field__input field__textarea"
                    placeholder="Share details about the internship role or how we can connect..."
                    value={form.message}
                    onChange={handleChange}
                  />
                  {errors.message ? <span className="field__error">{errors.message}</span> : null}
                </div>

                {submitted ? (
                  <div className="form-feedback" role="status">
                    Your email app should open with this message addressed to{' '}
                    <strong>{profile.email}</strong>. You can also email directly or connect via
                    LinkedIn.
                  </div>
                ) : null}

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '0.25rem' }}>
                  <button type="submit" className="btn btn--primary">
                    <Send size={15} />
                    <span>Send via Email</span>
                  </button>
                  <a href={`mailto:${profile.email}`} className="btn btn--secondary">
                    <Mail size={15} />
                    <span>Direct Email</span>
                  </a>
                </div>
              </form>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
