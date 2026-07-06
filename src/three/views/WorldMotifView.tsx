import { View } from '@react-three/drei';
import type { DomainId } from '../../data/types';
import { WebWorld } from '../worlds/WebWorld';
import { MLWorld } from '../worlds/MLWorld';
import { ARWorld } from '../worlds/ARWorld';
import { SystemsWorld } from '../worlds/SystemsWorld';

const SCENES: Record<DomainId, () => JSX.Element> = {
  web: WebWorld,
  ml: MLWorld,
  ar: ARWorld,
  systems: SystemsWorld,
};

// Renders the domain's 3D motif into its section's tracking box. Mounted only
// when the section is near the viewport (see WorldSection).
export function WorldMotifView({ domain }: { domain: DomainId }) {
  const Scene = SCENES[domain];
  return (
    <View className="world__motif-view" aria-hidden>
      <Scene />
    </View>
  );
}
