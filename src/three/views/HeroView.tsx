import { View } from '@react-three/drei';
import { ParticleField } from '../hero/ParticleField';

// Tracking div for the hero particle field. The fixed root canvas draws the
// particles into this box (which sits behind the hero copy).
export function HeroView() {
  return (
    <View className="hero__bg" aria-hidden>
      <ParticleField />
    </View>
  );
}
