import { content } from '../../data/content';

export function SideRail() {
  return (
    <div className="side-rail" aria-hidden>
      <a href={content.contact.linkedin} target="_blank" rel="noreferrer">
        LinkedIn
      </a>
      <a href={content.contact.github} target="_blank" rel="noreferrer">
        GitHub
      </a>
      <a href={content.contact.youtube} target="_blank" rel="noreferrer">
        YouTube
      </a>
    </div>
  );
}
