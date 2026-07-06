import { content } from '../data/content';
import { Reveal } from '../components/ui/Reveal';

export function Skills() {
  return (
    <section className="section container" id="skills">
      <div className="section-head">
        <span className="section-head__kicker mono">( Toolkit )</span>
        <h2 className="section-head__title">
          Tools I <em>build with</em>.
        </h2>
      </div>
      <div className="skills__grid">
        {content.skills.map((g, i) => (
          <Reveal className="skillgroup" key={g.label} delay={i * 70}>
            <p className="skillgroup__label mono">{g.label}</p>
            <div className="skillgroup__items">
              {g.items.map((s) => (
                <span className="tag" key={s}>
                  {s}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
