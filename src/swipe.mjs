import { Cn, qe } from "./runtime.mjs";

// Horizontal skill and cast changes coexist with vertical reading. Chromium
// otherwise treats a fast swipe as a fling and eats the first tap which
// follows it. Never capture vertical movement or a two-finger zoom.
export function useSwipe(change) {
  const track = Cn(null), handler = Cn(change);
  handler.current = change;
  qe(() => {
    const element = track.current;
    if (!element) return;
    let origin = null;
    const start = event => {
      origin = event.touches.length === 1 ? event.touches[0] : null;
    };
    const cancel = () => { origin = null; };
    const move = event => {
      if (!origin || event.touches.length !== 1) return cancel();
      const dx = Math.abs(event.touches[0].clientX - origin.clientX);
      const dy = Math.abs(event.touches[0].clientY - origin.clientY);
      if (Math.max(dx, dy) < 6) return;
      if (dx < dy * 1.6) return cancel();
      if (event.cancelable) event.preventDefault();
    };
    const end = event => {
      const first = origin;
      cancel();
      const last = event.changedTouches[0];
      if (!first || !last || event.touches.length || last.identifier !== first.identifier) return;
      const dx = last.clientX - first.clientX;
      if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(last.clientY - first.clientY) * 1.6)
        handler.current(dx > 0 ? -1 : 1);
    };
    element.addEventListener("touchstart", start, { passive: true });
    element.addEventListener("touchmove", move, { passive: false });
    element.addEventListener("touchend", end, { passive: true });
    element.addEventListener("touchcancel", cancel, { passive: true });
    return () => {
      element.removeEventListener("touchstart", start);
      element.removeEventListener("touchmove", move);
      element.removeEventListener("touchend", end);
      element.removeEventListener("touchcancel", cancel);
    };
  }, []);
  return track;
}
