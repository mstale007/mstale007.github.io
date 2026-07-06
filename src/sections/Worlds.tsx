import { content } from '../data/content';
import { WorldSection } from './WorldSection';
import { Marquee } from '../components/ui/Marquee';

export function Worlds() {
  return (
    <div id="work">
      <Marquee
        items={['Web / SDE', 'Machine Learning', 'AR · VR · Gaming', 'Systems Engineering', 'Selected Work']}
        duration={30}
      />
      {content.domains.map((d) => (
        <WorldSection domain={d} key={d.id} />
      ))}
    </div>
  );
}
