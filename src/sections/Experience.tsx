import { content } from '../data/content';
import type { Experience as Xp } from '../data/types';
import { Reveal } from '../components/ui/Reveal';
import { CompanyLogo } from '../components/ui/CompanyLogo';
import { scrollToId } from '../hooks/useLenis';

const DOMAIN_LABEL: Record<string, string> = {
  web: 'Web / SDE',
  ml: 'ML / AI',
  ar: 'AR · VR',
  systems: 'Systems',
};

function Row({ xp }: { xp: Xp }) {
  return (
    <Reveal className="tl__row" as="article">
      <button
        className="tl__main no-reroll-tween"
        onClick={() => scrollToId(`#${xp.domain}`)}
        aria-label={`${xp.role} at ${xp.company} — jump to ${DOMAIN_LABEL[xp.domain]}`}
      >
        <CompanyLogo company={xp.company} size={46} className="tl__logo" />
        <span className="tl__text">
          <span className="tl__role">
            {xp.role} <span className="tl__company">· {xp.company}</span>
          </span>
          <span className="tl__summary">{xp.summary}</span>
          <span className="tl__tag mono">{DOMAIN_LABEL[xp.domain]} ↗</span>
        </span>
      </button>
      <span className="tl__period mono">{xp.period}</span>
    </Reveal>
  );
}

export function Experience() {
  const rows = content.timeline
    .map((id) => content.experiences.find((e) => e.id === id))
    .filter((e): e is Xp => Boolean(e));

  return (
    <section className="section container" id="experience">
      <div className="section-head">
        <span className="section-head__kicker mono">( Where I've built )</span>
        <h2 className="section-head__title">
          Experience &amp; <em>education</em>.
        </h2>
      </div>

      <div className="tl">{rows.map((xp) => <Row xp={xp} key={xp.id} />)}</div>

      <div className="section-head" style={{ marginTop: 'var(--space-6)' }}>
        <span className="section-head__kicker mono">( Education )</span>
      </div>
      <div className="edu">
        {content.education.map((e) => (
          <Reveal className="edu__item" key={e.school}>
            <div className="edu__left">
              <CompanyLogo company={e.school} size={40} />
              <div>
                <p className="edu__school">{e.school}</p>
                <p className="mono" style={{ color: 'var(--c-ink-64)', marginTop: '0.3rem' }}>
                  {e.degree}
                </p>
              </div>
            </div>
            <div className="edu__meta">
              <p>{e.detail}</p>
              <p>
                {e.period} · {e.location}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
