import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/jetbrains-mono';
import '@fontsource/instrument-serif';
import '@fontsource/instrument-serif/400-italic.css';

import '../styles/reset.css';
import '../styles/tokens.css';
import '../styles/base.css';
import '../styles/layout.css';
import '../styles/components.css';
import './usmasters.css';

import { PaletteProvider } from '../context/PaletteProvider';
import { UsMasters } from './UsMasters';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PaletteProvider>
      <UsMasters />
    </PaletteProvider>
  </StrictMode>,
);
