import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// Self-hosted fonts (bundled — no external CDN, no FOUT).
import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/jetbrains-mono';
import '@fontsource/instrument-serif';
import '@fontsource/instrument-serif/400-italic.css';

// Styles, in cascade order.
import './styles/reset.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/sections.css';
import './styles/webgl.css';
import './styles/extra.css';

import { PaletteProvider } from './context/PaletteProvider';
import { applyPaletteToUniforms } from './three/shared/paletteUniforms';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PaletteProvider onPalette={applyPaletteToUniforms}>
      <App />
    </PaletteProvider>
  </StrictMode>,
);
