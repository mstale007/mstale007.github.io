import { useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';

import { useReducedMotion } from './hooks/useReducedMotion';
import { useQualityTier } from './hooks/useQualityTier';
import { usePointer } from './hooks/usePointer';
import { useLenis } from './hooks/useLenis';
import { useAppStore } from './store/useAppStore';

import { MagneticCursor } from './components/ui/MagneticCursor';
import { Loader } from './components/ui/Loader';
import { PaletteReroll } from './components/ui/PaletteReroll';
import { SoundToggle } from './components/ui/SoundToggle';
import { Header } from './components/layout/Header';
import { SideRail } from './components/layout/SideRail';
import { Footer } from './components/layout/Footer';

import { Masthead } from './sections/Masthead';
import { Hero } from './sections/Hero';
import { Experience } from './sections/Experience';
import { Worlds } from './sections/Worlds';
import { Tinkering } from './sections/Tinkering';
import { Skills } from './sections/Skills';
import { Achievements } from './sections/Achievements';
import { Contact } from './sections/Contact';

import { CanvasRoot } from './three/CanvasRoot';

export default function App() {
  const container = useRef<HTMLDivElement>(null);
  const [showLoader, setShowLoader] = useState(true);

  useReducedMotion();
  useQualityTier();
  usePointer();
  const reducedMotion = useAppStore((s) => s.reducedMotion);
  useLenis(!reducedMotion);

  return (
    <div className="app-shell" ref={container}>
      <MagneticCursor />
      <AnimatePresence>{showLoader && <Loader onDone={() => setShowLoader(false)} />}</AnimatePresence>

      <Header />
      <SideRail />

      <main>
        <Masthead />
        <Hero />
        <Experience />
        <Worlds />
        <Tinkering />
        <Skills />
        <Achievements />
        <Contact />
      </main>

      <Footer />

      <div className="controls">
        <PaletteReroll />
        <SoundToggle />
      </div>

      {/* One persistent canvas behind all content; motifs render into it via <View>. */}
      <CanvasRoot eventSource={container} />
    </div>
  );
}
