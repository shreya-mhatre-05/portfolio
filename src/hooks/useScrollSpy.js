import { useEffect, useState } from 'react';

/**
 * Tracks the currently active section ID and overall page scroll progress (0 to 1).
 */
export function useScrollSpy(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0] || 'home');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frameId = null;

    const update = () => {
      frameId = null;
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0);

      // Determine active section by checking offset from top of viewport
      const offset = 140;
      let current = sectionIds[0] || 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= offset) {
          current = id;
        }
      }

      // Snap to last section when scrolled to bottom
      if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 24) {
        current = sectionIds[sectionIds.length - 1] || current;
      }

      setActiveId(current);
    };

    const onScroll = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [sectionIds]);

  return { activeId, progress };
}
