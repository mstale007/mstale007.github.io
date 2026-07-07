import { content } from '../data/content';
import { Reveal } from '../components/ui/Reveal';
import { Magnetic } from '../components/ui/Magnetic';
import { Starburst } from '../components/ui/Starburst';
import { GitHubIcon, LinkedInIcon, MailIcon, YouTubeIcon, ArrowUpRight } from '../components/ui/icons';

export function Contact() {
  return (
    <section className="section container contact" id="contact">
      <span className="mono" style={{ color: 'var(--c-ink-64)' }}>
        ( Let's talk )
      </span>
      <div style={{ position: 'relative' }}>
        <Reveal>
          <h2 className="contact__big">
            Let's build
            <br />
            <em>something</em>.
          </h2>
        </Reveal>
        <Starburst
          size={130}
          label="HI!"
          className="contact__burst"
        />
      </div>

      <div className="contact__row">
        <Magnetic>
          <a className="btn btn--pop" href={`mailto:${content.contact.email}`}>
            <MailIcon size={16} /> {content.contact.email}
          </a>
        </Magnetic>
        <Magnetic>
          <a className="btn btn--ghost" href={content.contact.linkedin} target="_blank" rel="noreferrer">
            <LinkedInIcon size={16} /> LinkedIn
          </a>
        </Magnetic>
        <Magnetic>
          <a className="btn btn--ghost" href={content.contact.github} target="_blank" rel="noreferrer">
            <GitHubIcon size={16} /> GitHub
          </a>
        </Magnetic>
        <Magnetic>
          <a className="btn btn--ghost" href={content.contact.youtube} target="_blank" rel="noreferrer">
            <YouTubeIcon size={16} /> YouTube
          </a>
        </Magnetic>
        <Magnetic>
          <a className="btn btn--ghost" href={content.contact.resumeUrl} target="_blank" rel="noreferrer">
            Résumé <ArrowUpRight size={16} />
          </a>
        </Magnetic>
      </div>
    </section>
  );
}
