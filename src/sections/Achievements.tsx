import { content } from '../data/content';
import { Reveal } from '../components/ui/Reveal';
import { ArrowUpRight } from '../components/ui/icons';

export function Achievements() {
  return (
    <section className="section container" id="achievements">
      <div className="section-head">
        <span className="section-head__kicker mono">( Recognition )</span>
        <h2 className="section-head__title">
          A few <em>highlights</em>.
        </h2>
      </div>

      <div className="achv">
        {content.achievements.map((a) => (
          <Reveal className="achv__item" as="article" key={a.id}>
            <span className="achv__year mono">{a.year}</span>
            <div>
              <h3 className="achv__title">{a.title}</h3>
              <p className="achv__detail">{a.detail}</p>
            </div>
            {a.href ? (
              <a className="btn btn--ghost" href={a.href} target="_blank" rel="noreferrer" aria-label={`${a.title} — external link`}>
                <ArrowUpRight size={16} />
              </a>
            ) : (
              <span />
            )}
          </Reveal>
        ))}
      </div>
    </section>
  );
}
