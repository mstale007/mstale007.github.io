import { useEffect } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { playBlip, setSoundEnabled } from '../../lib/sound';
import { SoundIcon } from './icons';

export function SoundToggle() {
  const audioOn = useAppStore((s) => s.audioOn);
  const toggleAudio = useAppStore((s) => s.toggleAudio);

  useEffect(() => {
    setSoundEnabled(audioOn);
    if (audioOn) playBlip(660, 0.1, 'triangle');
  }, [audioOn]);

  return (
    <button
      className="chip-btn no-reroll-tween"
      onClick={toggleAudio}
      aria-pressed={audioOn}
      aria-label={audioOn ? 'Mute sound' : 'Enable sound'}
      title={audioOn ? 'Sound on' : 'Sound off'}
    >
      <SoundIcon on={audioOn} />
      <span>{audioOn ? 'Sound' : 'Muted'}</span>
    </button>
  );
}
