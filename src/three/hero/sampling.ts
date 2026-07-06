// Rasterize an arbitrary 2D drawing to an offscreen canvas, then sample its
// opaque pixels into a normalized point cloud ([-1,1], +y up). Used to build the
// hero morph targets (the name + four domain glyphs) at a fixed point count so
// they interpolate 1:1.

export type DrawFn = (ctx: CanvasRenderingContext2D, w: number, h: number) => void;

// Deterministic PRNG so results are stable across renders (no Math.random needed
// where reproducibility matters, and it keeps StrictMode double-invokes identical).
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function sampleDraw(draw: DrawFn, count: number, w = 320, h = 320, seed = 1): Float32Array {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const out = new Float32Array(count * 3);
  if (!ctx) return out;

  ctx.clearRect(0, 0, w, h);
  draw(ctx, w, h);

  const data = ctx.getImageData(0, 0, w, h).data;
  const pts: number[] = [];
  const step = 2; // sample every other pixel for speed
  for (let y = 0; y < h; y += step) {
    for (let x = 0; x < w; x += step) {
      const alpha = data[(y * w + x) * 4 + 3];
      if (alpha > 128) {
        pts.push(x, y);
      }
    }
  }

  const rng = mulberry32(seed);
  const half = Math.min(w, h) / 2;
  for (let i = 0; i < count; i++) {
    if (pts.length === 0) break;
    const idx = (Math.floor(rng() * (pts.length / 2)) * 2) % pts.length;
    const px = pts[idx] + (rng() - 0.5) * step;
    const py = pts[idx + 1] + (rng() - 0.5) * step;
    // Normalize to [-1,1], flip Y (canvas y-down → world y-up), keep aspect via /half
    out[i * 3] = (px - w / 2) / half;
    out[i * 3 + 1] = -(py - h / 2) / half;
    out[i * 3 + 2] = 0;
  }
  return out;
}

// A spherical cloud fallback / rest state.
export function sampleSphere(count: number, radius = 1.1, seed = 7): Float32Array {
  const out = new Float32Array(count * 3);
  const rng = mulberry32(seed);
  for (let i = 0; i < count; i++) {
    const u = rng();
    const v = rng();
    const theta = 2 * Math.PI * u;
    const phi = Math.acos(2 * v - 1);
    const r = radius * Math.cbrt(rng());
    out[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    out[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    out[i * 3 + 2] = r * Math.cos(phi);
  }
  return out;
}
