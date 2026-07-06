import { content } from '../data/content';
import { Reveal } from '../components/ui/Reveal';
import { ArrowUpRight, PlayIcon, YouTubeIcon } from '../components/ui/icons';

export function Tinkering() {
  const { kicker, intro, playlists } = content.videos;
  return (
    <section className="section container" id="lab">
      <div className="section-head">
        <span className="section-head__kicker mono">{kicker}</span>
        <h2 className="section-head__title">
          Learning <em>out loud</em>.
        </h2>
        <p className="world__desc" style={{ marginTop: '0.5rem' }}>
          {intro}
        </p>
      </div>

      <div className="lab__grid">
        {playlists.map((pl, i) => (
          <Reveal key={pl.id} delay={i * 80}>
            <a className="ytcard" href={pl.url} target="_blank" rel="noreferrer" data-cursor="view" data-cursor-label="watch">
              <div className="ytcard__thumb">
                <img
                  src={`https://img.youtube.com/vi/${pl.videoId}/hqdefault.jpg`}
                  alt={`${pl.title} — YouTube playlist`}
                  loading="lazy"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.opacity = '0';
                  }}
                />
                <span className="ytcard__dots" />
                <span className="ytcard__play">
                  <PlayIcon size={54} />
                </span>
                <span className="ytcard__badge mono">
                  <YouTubeIcon size={14} /> Playlist
                </span>
              </div>
              <div className="ytcard__body">
                <h3 className="ytcard__title">{pl.title}</h3>
                <p className="ytcard__blurb">{pl.blurb}</p>
                <span className="ytcard__cta mono">
                  Watch on YouTube <ArrowUpRight size={15} />
                </span>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
