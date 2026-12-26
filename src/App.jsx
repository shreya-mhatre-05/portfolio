import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { portfolioData } from './data/portfolioData';
import { useScrollSpy } from './hooks/useScrollSpy';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Education from './components/Education';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const sectionIds = useMemo(
    () => portfolioData.navLinks.map((item) => item.id),
    []
  );
  const { activeId, progress } = useScrollSpy(sectionIds);
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);

  useEffect(() => {
    document.title = portfolioData.meta.siteTitle;
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = useCallback((message) => {
    setToastMessage(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
    }, 3400);
  }, []);

  return (
    <>
      <div className="ambient-bg" aria-hidden="true">
        <span className="ambient-orb ambient-orb--purple" />
        <span className="ambient-orb ambient-orb--blue" />
        <span className="ambient-orb ambient-orb--indigo" />
      </div>

      <Navbar
        brandName={portfolioData.meta.brandName}
        initials={portfolioData.profile.initials}
        links={portfolioData.navLinks}
        activeId={activeId}
        progress={progress}
      />

      <main>
        <Hero profile={portfolioData.profile} />
        <About about={portfolioData.about} profile={portfolioData.profile} />
        <Skills skills={portfolioData.skills} />
        <Education education={portfolioData.education} />
        <Projects projects={portfolioData.projects} />
        <Experience experience={portfolioData.experience} />
        <Contact
          contact={portfolioData.contact}
          profile={portfolioData.profile}
          onNotify={showToast}
        />
      </main>

      <Footer
        profile={portfolioData.profile}
        copyright={portfolioData.meta.copyright}
      />

      {toastMessage ? (
        <div className="toast" role="status" aria-live="polite">
          <CheckCircle2 size={17} color="#34d399" />
          <span>{toastMessage}</span>
        </div>
      ) : null}
    </>
  );
}
