// Path selection is available on the story result only when the next step
// actually is a junction. The held result remains the sole save until a tap.
// Keep previews out of jo(), which can roll an enemy or a shop.
import { ii, jo } from "./engine.mjs";

export function junction(state) {
  const { run } = state;
  if (!run || run.finished || run.hp <= 0) return null;
  if (run.phase === "route") return run;
  if (run.phase !== "result" || run.collectorPending || run.foreclosurePending ||
      !(run.routeLayers?.[run.index + 1]?.length > 1)) return null;
  const next = structuredClone(state);
  ii(next, 2);
  // The offer may first open a Resonance. Ko may also have updated a later
  // Echo event. Read the same layer that ordinary progression would use.
  return next.run.phase === "route" ? next.run : null;
}

export function takePath(state, order) {
  const path = junction(state);
  if (!path || !Number.isInteger(order) || !path.routeLayers?.[path.index]?.[order]) return false;
  if (state.run.phase === "result") ii(state, 2);
  const { run } = state;
  run.encounters[run.index] = run.routeLayers[run.index][order];
  jo(state);
  return true;
}
