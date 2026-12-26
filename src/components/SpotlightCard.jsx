import { useCallback } from 'react';

/**
 * Interactive dark surface card with cursor-following radial spotlight.
 */
export default function SpotlightCard({ as: Tag = 'div', className = '', children, ...props }) {
  const handleMouseMove = useCallback((event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    event.currentTarget.style.setProperty('--spot-x', `${x}px`);
    event.currentTarget.style.setProperty('--spot-y', `${y}px`);
  }, []);

  return (
    <Tag className={`card ${className}`.trim()} onMouseMove={handleMouseMove} {...props}>
      {children}
    </Tag>
  );
}
