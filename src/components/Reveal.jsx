import { useReveal } from '../hooks/useReveal';

/**
 * Wraps content with a smooth scroll-triggered reveal animation.
 */
export default function Reveal({ delay = 0, className = '', children }) {
  const [ref, isVisible] = useReveal();

  return (
    <div
      ref={ref}
      className={`reveal ${isVisible ? 'is-visible' : ''} ${className}`.trim()}
      style={delay ? { '--reveal-delay': `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
