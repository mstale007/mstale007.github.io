// Mutable, module-level frame state read imperatively inside R3F's useFrame.
// Kept out of React state so pointer/scroll updates never trigger re-renders.
export const frameState = {
  pointerX: 0, // normalized -1..1 (viewport)
  pointerY: 0, // normalized -1..1 (viewport), +y up
  pointerPx: { x: 0, y: 0 }, // raw client px
  scrollProgress: 0, // 0..1 through the whole page
  scrollVelocity: 0, // lenis velocity
  hasPointer: false,
};
