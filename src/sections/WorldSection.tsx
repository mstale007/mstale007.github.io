import type { CSSProperties } from 'react';
import { content } from '../data/content';
import type { Domain, Experience, Project } from '../data/types';
import { WorldMotifView } from '../three/views/WorldMotifView';
import { useSectionInView } from '../hooks/useSectionInView';
import { Reveal } from '../components/ui/Reveal';
import { SplitText } from '../components/ui/SplitText';
import { ArrowUpRight } from '../components/ui/icons';
import { CompanyLogo } from '../components/ui/CompanyLogo';

function XP({ xp }: { xp: Experience }) {
  return (
    <Reveal className="xp" as="article">
      <div className="xp__top">
        <h3 className="xp__role">
          <CompanyLogo company={xp.company} size={34} className="xp__logo" />
          {xp.role} <span className="xp__company">· {xp.company}</span>
        </h3>
        <span className="xp__period">{xp.period}</span>
      </div>
      <p className="xp__summary">{xp.summary}</p>
      <ul className="xp__highlights">
        {xp.highlights.map((h, i) => (
          <li key={i}>{h}</li>
        ))}
      </ul>
      {xp.metrics && (
        <div className="xp__metrics">
          {xp.metrics.map((m) => (
            <div className="metric" key={m.label}>
              <span className="metric__value">{m.value}</span>
              <span className="metric__label">{m.label}</span>
            </div>
          ))}
        </div>
      )}
      <div className="xp__stack tag-row">
        {xp.stack.map((s) => (
          <span className="tag" key={s}>
            {s}
          </span>
        ))}
      </div>
    </Reveal>
  );
}

function ProjectCard({ p }: { p: Project }) {
  const href = p.links?.[0]?.url;
  const Wrapper = href ? 'a' : 'div';
  return (
    <Reveal>
      <Wrapper
        className="proj"
        {...(href ? { href, target: '_blank', rel: 'noreferrer' } : {})}
      >
        <div className="proj__head">
          <h4 className="proj__title">{p.title}</h4>
          {href && <ArrowUpRight size={20} />}
        </div>
        <p className="proj__blurb">{p.blurb}</p>
        <div className="proj__foot">
          <div className="tag-row">
            {p.tags.map((t) => (
              <span className="tag" key={t}>
                {t}
              </span>
            ))}
          </div>
          {p.metrics?.[0] && (
            <span className="metric__value" style={{ fontSize: '1.5rem' }}>
              {p.metrics[0].value}
            </span>
          )}
        </div>
      </Wrapper>
    </Reveal>
  );
}

export function WorldSection({ domain }: { domain: Domain }) {
  const [ref, inView] = useSectionInView<HTMLDivElement>('25% 0px 25% 0px');
  const exps = domain.experienceIds
    .map((id) => content.experiences.find((e) => e.id === id))
    .filter((e): e is Experience => Boolean(e));
  const projs = domain.projectIds
    .map((id) => content.projects.find((p) => p.id === id))
    .filter((p): p is Project => Boolean(p));

  return (
    <section
      className="world container"
      id={domain.id}
      style={{ '--world-accent': `var(--c-pop-${domain.accent})` } as CSSProperties}
    >
      <div className="world__head">
        <span className="mono" style={{ color: 'var(--c-ink-64)' }}>
          {domain.kicker}
        </span>
        <div className="world__titles">
          <SplitText as="h2" className="world__title" text={domain.title} />
          <p className="world__tagline">{domain.tagline}</p>
        </div>
        <p className="world__desc">{domain.description}</p>
      </div>

      <div className="world__body">
        <div className="world__motif" ref={ref} data-cursor="view" data-cursor-label="explore">
          {inView && <WorldMotifView domain={domain.id} />}
          <div className="world__motif-label mono">
            <span>{domain.title}</span>
            <span>live 3D ✦</span>
          </div>
        </div>

        <div className="world__content">
          {exps.map((xp) => (
            <XP xp={xp} key={xp.id} />
          ))}
          {projs.length > 0 && (
            <div className="projects">
              <p className="mono" style={{ color: 'var(--c-ink-64)', marginTop: '1.5rem' }}>
                ( Selected projects )
              </p>
              {projs.map((p) => (
                <ProjectCard p={p} key={p.id} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
