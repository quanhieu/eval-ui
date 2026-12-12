/** Registry of canvases that feed the post layer's bloom (repaint on demand). */
const canvases = new Map<HTMLCanvasElement, (() => void) | undefined>();
const dirty = new Set<HTMLCanvasElement>();
const onRegister = new Set<() => void>();
const onDirty = new Set<() => void>();

export function consumeDirtyBloomCanvas(c: HTMLCanvasElement) { return dirty.delete(c); }
export function hasDirtyBloomCanvas() { return dirty.size > 0; }
export function isRegisteredBloomCanvas(c: HTMLCanvasElement) { return canvases.has(c); }
export function markBloomCanvasDirty(c: HTMLCanvasElement) { dirty.add(c); onDirty.forEach((f) => f()); }
export function registerBloomCanvas(c: HTMLCanvasElement, repaint?: () => void) {
  canvases.set(c, repaint); dirty.add(c); onRegister.forEach((f) => f());
  return () => { canvases.delete(c); dirty.delete(c); };
}
export function requestAllBloomCanvasRepaints() { canvases.forEach((r, c) => { dirty.add(c); r?.(); }); }
export function requestBloomCanvasRepaint(c: HTMLCanvasElement) { const r = canvases.get(c); if (r) { r(); dirty.add(c); } }
export function subscribeBloomCanvasEvents(h: { onRegister?: () => void; onDirty?: () => void }) {
  if (h.onRegister) onRegister.add(h.onRegister);
  if (h.onDirty) onDirty.add(h.onDirty);
  return () => { if (h.onRegister) onRegister.delete(h.onRegister); if (h.onDirty) onDirty.delete(h.onDirty); };
}
