import type { CSSProperties } from 'react';

interface MarqueeProps {
  items: string[];
  duration?: number;
  reverse?: boolean;
}

// Kinetic scrolling band. Content is duplicated so the -50% loop is seamless.
export function Marquee({ items, duration = 28, reverse = false }: MarqueeProps) {
  const group = (
    <span>
      {items.map((it, i) => (
        <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: '2.5rem' }}>
          {it}
          <span className="marquee__star" aria-hidden>
            ✦
          </span>
        </span>
      ))}
    </span>
  );

  return (
    <div className={`marquee${reverse ? ' marquee--rev' : ''}`} aria-hidden style={{ '--marquee-dur': `${duration}s` } as CSSProperties}>
      <div className="marquee__track">
        {group}
        {group}
      </div>
    </div>
  );
}
