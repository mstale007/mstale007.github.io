import { content } from '../../data/content';
import { scrollToId } from '../../hooks/useLenis';
import { GitHubIcon, LinkedInIcon, MailIcon, YouTubeIcon } from '../ui/icons';

export function Footer() {
  const year = 2026;
  return (
    <footer className="footer container">
      <div className="footer__grid">
        <div>
          <p className="mono" style={{ color: 'var(--c-ink-64)', marginBottom: '1rem' }}>
            ( Currently )
          </p>
          <h2 className="footer__big">
            {content.availability}
          </h2>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
          <a className="btn btn--pop" href={`mailto:${content.contact.email}`}>
            <MailIcon size={16} /> {content.contact.email}
          </a>
          <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
            <a className="btn btn--ghost" href={content.contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <LinkedInIcon size={16} /> LinkedIn
            </a>
            <a className="btn btn--ghost" href={content.contact.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <GitHubIcon size={16} /> GitHub
            </a>
            <a className="btn btn--ghost" href={content.contact.youtube} target="_blank" rel="noreferrer" aria-label="YouTube">
              <YouTubeIcon size={16} /> YouTube
            </a>
          </div>
        </div>
      </div>

      <div className="footer__meta mono">
        <span>{content.location}</span>
        <button className="no-reroll-tween" style={{ font: 'inherit', letterSpacing: 'inherit', textTransform: 'inherit' }} onClick={() => scrollToId('#top')}>
          ↑ Back to top
        </button>
        <span>© {year} Mihir Tale</span>
      </div>
    </footer>
  );
}
