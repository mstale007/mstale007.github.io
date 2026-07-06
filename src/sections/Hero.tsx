import { motion } from 'framer-motion';
import { content } from '../data/content';
import { scrollToId } from '../hooks/useLenis';
import { Magnetic } from '../components/ui/Magnetic';
import { ArrowUpRight } from '../components/ui/icons';
import { useAppStore } from '../store/useAppStore';
import { HeroView } from '../three/views/HeroView';

const lineReveal = {
  hidden: { yPercent: 118 },
  show: (i: number) => ({
    yPercent: 0,
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.15 + i * 0.12 },
  }),
};

export function Hero() {
  const ready = useAppStore((s) => s.ready);
  const reducedMotion = useAppStore((s) => s.reducedMotion);
  const animate = ready && !reducedMotion ? 'show' : false;

  return (
    <section className="hero container" id="manifesto">
      <HeroView />
      <div className="hero__top mono">
        <span>( What I actually do )</span>
        <span>Scroll to explore ↓</span>
      </div>

      <div className="hero__center">
        <h1 className="hero__headline">
          <span className="line">
            <motion.span
              style={{ display: 'inline-block' }}
              variants={lineReveal}
              initial={reducedMotion ? false : 'hidden'}
              animate={animate}
              custom={0}
            >
              {content.headline[0]}
            </motion.span>
          </span>
          <span className="line">
            <motion.span
              style={{ display: 'inline-block' }}
              variants={lineReveal}
              initial={reducedMotion ? false : 'hidden'}
              animate={animate}
              custom={1}
            >
              <em>{content.headline[1]}</em>
            </motion.span>
          </span>
        </h1>

        <motion.p
          className="hero__lead"
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : false}
          transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          {content.intro}
        </motion.p>

        <motion.div
          className="hero__cta"
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : false}
          transition={{ duration: 0.9, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <Magnetic>
            <button className="btn btn--pop" onClick={() => scrollToId('#work')}>
              Explore the work
              <ArrowUpRight className="arrow" size={16} />
            </button>
          </Magnetic>
          <Magnetic>
            <a className="btn btn--ghost" href={content.contact.resumeUrl} target="_blank" rel="noreferrer">
              Résumé
              <ArrowUpRight className="arrow" size={16} />
            </a>
          </Magnetic>
        </motion.div>
      </div>

      <div className="hero__bottom">
        <div className="hero__domains">
          {content.domains.map((d) => (
            <span key={d.id}>
              <b>{d.title}</b>
            </span>
          ))}
        </div>
        <button className="scroll-hint no-reroll-tween" onClick={() => scrollToId('#about')}>
          <span className="bar" />
          Scroll
        </button>
      </div>
    </section>
  );
}
