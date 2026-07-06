import { scrollToId } from '../../hooks/useLenis';
import { content } from '../../data/content';

const NAV = [
  { label: 'Experience', id: '#experience' },
  { label: 'Work', id: '#work' },
  { label: 'Lab', id: '#lab' },
  { label: 'Contact', id: '#contact' },
];

export function Header() {
  return (
    <header className="header">
      <a
        className="header__logo"
        href="#top"
        onClick={(e) => {
          e.preventDefault();
          scrollToId('#top');
        }}
      >
        <span className="dot" />
        MT
      </a>
      <nav className="header__nav" aria-label="Primary">
        {NAV.map((n) => (
          <a
            key={n.id}
            href={n.id}
            onClick={(e) => {
              e.preventDefault();
              scrollToId(n.id);
            }}
          >
            {n.label}
          </a>
        ))}
        <a href={content.contact.resumeUrl} target="_blank" rel="noreferrer">
          Résumé ↗
        </a>
      </nav>
    </header>
  );
}
