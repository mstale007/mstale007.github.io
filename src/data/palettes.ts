// Hand-tuned pop-art palettes. One is picked at random on every page load and
// pushed to CSS custom properties + WebGL uniforms. Each keeps a light editorial
// `bg` with a near-black `ink` (body text is always ink-on-bg → AA-safe), plus
// three punchy pop accents and a duotone pair for the halftone headshot.

export interface Palette {
  id: string;
  name: string;
  bg: string; // editorial canvas (light)
  ink: string; // near-black text
  pop: [string, string, string];
  halftone: string; // dot color for decorative bursts
  duotoneDark: string; // headshot shadows
  duotoneLight: string; // headshot highlights
}

export const palettes: Palette[] = [
  {
    id: 'lichtenstein',
    name: 'Lichtenstein',
    bg: '#f4efe3',
    ink: '#141110',
    pop: ['#ff2b2b', '#1b4dff', '#ffcf00'],
    halftone: '#1b4dff',
    duotoneDark: '#141110',
    duotoneLight: '#ff2b2b',
  },
  {
    id: 'warhol',
    name: 'Warhol',
    bg: '#fbf2ee',
    ink: '#17110f',
    pop: ['#ff2e93', '#00d3a7', '#7a3cff'],
    halftone: '#ff2e93',
    duotoneDark: '#25073f',
    duotoneLight: '#00d3a7',
  },
  {
    id: 'risograph',
    name: 'Risograph',
    bg: '#f1eee7',
    ink: '#1a1a1a',
    pop: ['#ff4f81', '#2340d6', '#ff6a13'],
    halftone: '#2340d6',
    duotoneDark: '#141a3a',
    duotoneLight: '#ff4f81',
  },
  {
    id: 'miami',
    name: 'Miami',
    bg: '#fdf5ef',
    ink: '#161616',
    pop: ['#ff5ea8', '#12c6dd', '#ffce2e'],
    halftone: '#12c6dd',
    duotoneDark: '#1b2b4d',
    duotoneLight: '#ff5ea8',
  },
  {
    id: 'acid',
    name: 'Acid',
    bg: '#f2f5e8',
    ink: '#10120c',
    pop: ['#9fe80c', '#ff2ea6', '#1a1cff'],
    halftone: '#ff2ea6',
    duotoneDark: '#101408',
    duotoneLight: '#9fe80c',
  },
  {
    id: 'cobalt',
    name: 'Cobalt',
    bg: '#edf0f6',
    ink: '#0f1220',
    pop: ['#2b4bff', '#ff5b46', '#ffb400'],
    halftone: '#2b4bff',
    duotoneDark: '#0f1636',
    duotoneLight: '#ff5b46',
  },
  {
    id: 'sunburst',
    name: 'Sunburst',
    bg: '#fff6ea',
    ink: '#1a120b',
    pop: ['#ff5400', '#ff206e', '#01baef'],
    halftone: '#ff206e',
    duotoneDark: '#2a1006',
    duotoneLight: '#ff5400',
  },
  {
    id: 'ultraviolet',
    name: 'Ultraviolet',
    bg: '#f2eff7',
    ink: '#141024',
    pop: ['#6a2cff', '#ff3d81', '#c6ff3d'],
    halftone: '#6a2cff',
    duotoneDark: '#170b33',
    duotoneLight: '#ff3d81',
  },
  {
    id: 'emerald',
    name: 'Emerald Pop',
    bg: '#edf3ee',
    ink: '#0d1512',
    pop: ['#00b368', '#ff5a5f', '#ffd000'],
    halftone: '#00b368',
    duotoneDark: '#0a1f18',
    duotoneLight: '#ff5a5f',
  },
  {
    id: 'inkneon',
    name: 'Ink & Neon',
    bg: '#ededea',
    ink: '#101010',
    pop: ['#ff1f3d', '#2f6bff', '#e9ff00'],
    halftone: '#101010',
    duotoneDark: '#101010',
    duotoneLight: '#2f6bff',
  },
  {
    id: 'tangerine',
    name: 'Tangerine',
    bg: '#fdf3ea',
    ink: '#181008',
    pop: ['#ff7a00', '#0e3bd6', '#ff2d55'],
    halftone: '#ff7a00',
    duotoneDark: '#141026',
    duotoneLight: '#ff7a00',
  },
  {
    id: 'grape',
    name: 'Grape Soda',
    bg: '#f4f0f5',
    ink: '#150f1a',
    pop: ['#8a2be2', '#00c2a8', '#ffb703'],
    halftone: '#8a2be2',
    duotoneDark: '#1c0f2e',
    duotoneLight: '#00c2a8',
  },
];

export function pickRandomPalette(): Palette {
  return palettes[Math.floor(Math.random() * palettes.length)];
}

export function pickDifferentPalette(current: Palette): Palette {
  if (palettes.length < 2) return current;
  let next = current;
  while (next.id === current.id) {
    next = palettes[Math.floor(Math.random() * palettes.length)];
  }
  return next;
}
