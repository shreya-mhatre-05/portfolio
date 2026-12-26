import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

export default function Navbar({ brandName, initials, links, activeId, progress }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <div
          className="scroll-progress__bar"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <header className="navbar">
        <div className="container navbar__inner">
          <a href="#home" className="navbar__brand" onClick={handleNavClick}>
            <span className="navbar__mark" aria-hidden="true">
              {initials}
            </span>
            <span>{brandName}</span>
          </a>

          <nav aria-label="Primary navigation">
            <ul className="navbar__links">
              {links.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className={`navbar__link ${activeId === link.id ? 'is-active' : ''}`}
                    aria-current={activeId === link.id ? 'page' : undefined}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a href="#contact" className="btn btn--secondary btn--sm navbar__cta">
            <span>Get in Touch</span>
            <ArrowUpRight size={15} />
          </a>

          <button
            type="button"
            className="navbar__toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <div
        id="mobile-navigation"
        className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Mobile navigation">
          <ul className="mobile-drawer__list">
            {links.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`mobile-drawer__link ${activeId === link.id ? 'is-active' : ''}`}
                  onClick={handleNavClick}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight size={16} />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}
