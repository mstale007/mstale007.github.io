interface StarburstProps {
  size?: number;
  color?: string;
  points?: number;
  className?: string;
  label?: string;
}

// Comic-style pop starburst badge. Decorative — used sparingly as punctuation.
export function Starburst({ size = 120, color = 'var(--c-pop-0)', points = 12, className, label }: StarburstProps) {
  const r1 = 50;
  const r2 = 38;
  const cx = 60;
  const cy = 60;
  const path: string[] = [];
  const total = points * 2;
  for (let i = 0; i < total; i++) {
    const r = i % 2 === 0 ? r1 : r2;
    const a = (Math.PI * 2 * i) / total - Math.PI / 2;
    path.push(`${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`);
  }
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 120 120" aria-hidden style={{ overflow: 'visible' }}>
      <polygon points={path.join(' ')} fill={color} stroke="var(--c-ink)" strokeWidth="2" />
      {label && (
        <text
          x="60"
          y="64"
          textAnchor="middle"
          fontFamily="var(--font-display)"
          fontWeight="700"
          fontSize="15"
          fill="var(--c-ink)"
        >
          {label}
        </text>
      )}
    </svg>
  );
}
