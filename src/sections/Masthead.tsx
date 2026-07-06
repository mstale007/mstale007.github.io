import { content } from '../data/content';
import { Reveal } from '../components/ui/Reveal';
import { Magnetic } from '../components/ui/Magnetic';
import { GitHubIcon, LinkedInIcon, MailIcon, YouTubeIcon } from '../components/ui/icons';

// The cover: photo + name first, before any of the animated storytelling.
export function Masthead() {
  const base = import.meta.env.BASE_URL;
  const c = content.contact;
  return (
    <section className="masthead container" id="top">
      <p className="masthead__avail mono">
        <span className="dot-live" /> {content.availability}
      </p>

      <div className="masthead__grid">
        <div className="masthead__intro">
          <p className="mono masthead__role">{content.role}</p>
          <h1 className="masthead__name display">Mihir Tale</h1>
          <p className="masthead__tag serif">{content.tagline}</p>

          <div className="masthead__socials">
            <Magnetic>
              <a className="icon-btn" href={c.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <LinkedInIcon size={18} />
              </a>
            </Magnetic>
            <Magnetic>
              <a className="icon-btn" href={c.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <GitHubIcon size={18} />
              </a>
            </Magnetic>
            <Magnetic>
              <a className="icon-btn" href={c.youtube} target="_blank" rel="noreferrer" aria-label="YouTube">
                <YouTubeIcon size={18} />
              </a>
            </Magnetic>
            <Magnetic>
              <a className="icon-btn" href={`mailto:${c.email}`} aria-label="Email">
                <MailIcon size={18} />
              </a>
            </Magnetic>
          </div>
        </div>

        <Reveal className="headshot headshot--plain masthead__photo">
          <img
            className="headshot__img"
            src={`${base}headshot.jpg`}
            alt="Portrait of Mihir Tale"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = 'none';
            }}
          />
          <span className="headshot__tag mono">Seattle</span>
        </Reveal>
      </div>

      <div className="masthead__stats">
        {content.stats.map((s, i) => (
          <Reveal className="metric" key={s.label} delay={i * 60}>
            <span className="metric__value">{s.value}</span>
            <span className="metric__label">{s.label}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
