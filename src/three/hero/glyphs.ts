import type { DrawFn } from './sampling';

const INK = '#ffffff';

// ── The name (wide target) ──
export const drawName: DrawFn = (ctx, w, h) => {
  ctx.fillStyle = INK;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `700 ${Math.round(h * 0.62)}px "Space Grotesk Variable", system-ui, sans-serif`;
  ctx.fillText('MIHIR', w / 2, h * 0.32);
  ctx.font = `700 ${Math.round(h * 0.62)}px "Space Grotesk Variable", system-ui, sans-serif`;
  ctx.fillText('TALE', w / 2, h * 0.74);
};

// ── Web: code brackets </> ──
export const drawWeb: DrawFn = (ctx, w, h) => {
  ctx.fillStyle = INK;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `700 ${Math.round(h * 0.55)}px "JetBrains Mono Variable", monospace`;
  ctx.fillText('</>', w / 2, h / 2);
};

// ── ML: a small neural graph (thick nodes + edges) ──
export const drawML: DrawFn = (ctx, w, h) => {
  const cx = w / 2;
  const cy = h / 2;
  const s = Math.min(w, h) * 0.34;
  const layers = [
    [{ x: -1, y: -0.7 }, { x: -1, y: 0 }, { x: -1, y: 0.7 }],
    [{ x: 0, y: -0.45 }, { x: 0, y: 0.45 }],
    [{ x: 1, y: 0 }],
  ];
  const nodes = layers.map((l) => l.map((n) => ({ x: cx + n.x * s, y: cy + n.y * s })));
  ctx.strokeStyle = INK;
  ctx.lineWidth = Math.max(4, s * 0.05);
  for (let i = 0; i < nodes.length - 1; i++) {
    nodes[i].forEach((a) => {
      nodes[i + 1].forEach((b) => {
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      });
    });
  }
  ctx.fillStyle = INK;
  nodes.flat().forEach((n) => {
    ctx.beginPath();
    ctx.arc(n.x, n.y, s * 0.14, 0, Math.PI * 2);
    ctx.fill();
  });
};

// ── AR / VR: an isometric cube wireframe ──
export const drawAR: DrawFn = (ctx, w, h) => {
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) * 0.36;
  ctx.strokeStyle = INK;
  ctx.lineWidth = Math.max(5, r * 0.08);
  ctx.lineJoin = 'round';
  // outer hexagon silhouette of a cube
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i - Math.PI / 6;
    const x = cx + r * Math.cos(a);
    const y = cy + r * Math.sin(a);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.stroke();
  // three spokes to the centre → 3D cube corner
  const spokes = [-Math.PI / 6, Math.PI / 2, (7 * Math.PI) / 6];
  spokes.forEach((a) => {
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a));
    ctx.stroke();
  });
};

// ── Systems: a chip / die with pins ──
export const drawSystems: DrawFn = (ctx, w, h) => {
  const cx = w / 2;
  const cy = h / 2;
  const s = Math.min(w, h) * 0.42;
  ctx.fillStyle = INK;
  // body
  const bx = cx - s / 2;
  const by = cy - s / 2;
  ctx.beginPath();
  const rad = s * 0.1;
  ctx.roundRect(bx, by, s, s, rad);
  ctx.fill();
  // knock out an inner square to read as a die
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath();
  ctx.roundRect(bx + s * 0.24, by + s * 0.24, s * 0.52, s * 0.52, rad * 0.6);
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
  // pins
  const pin = s * 0.09;
  const gap = s * 0.2;
  for (let i = -1; i <= 1; i++) {
    const o = i * gap;
    ctx.fillRect(cx + o - pin / 2, by - pin * 1.4, pin, pin * 1.4); // top
    ctx.fillRect(cx + o - pin / 2, by + s, pin, pin * 1.4); // bottom
    ctx.fillRect(bx - pin * 1.4, cy + o - pin / 2, pin * 1.4, pin); // left
    ctx.fillRect(bx + s, cy + o - pin / 2, pin * 1.4, pin); // right
  }
};
