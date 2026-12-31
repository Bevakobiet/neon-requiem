import { r, h } from "./runtime.mjs";

// Paired silhouettes and fine cuts, drawn on the same grid as the family
// insignia on a reward. The name always accompanies a gameplay symbol.
const cuts = {
  attack: ["M9 19 22 5l7-2-2 7-14 13zM8 22l2 2-5 6-3-3z", "M5 16l11 11M13 19 24 8"],
  guard: ["M16 2 29 7v7c0 7-6 12-13 16C9 26 3 21 3 14V7zm0 4L7 9v5c0 5 4 9 9 12z", "M21 8v12m-4-9h8"],
  stim: ["M17 6l3-3 9 9-3 3-2-2-6 6-6 6-6-6 12-11zM4 23l5 5-5 2-2-2z", "M11 19l6-6m-5 0 5 5M20 8l4 4"],
  smoke: ["M8 14h13l2 4H6zm-2 6h17l2 8H4zM14 12C8 7 21 7 16 2c10 5-2 5-2 10ZM24 13c-2-4 6-4 2-9 8 5-1 7-2 9Z", "M10 24h9"],
  fuse: ["M20 1 4 19h10l-3 12 17-19H17z", "M4 7h6m12 18h6M19 14l-4 4"],
  Sever: ["M2 26 24 4l6-2-2 6L6 30zm0-9L17 2h4L2 21zm9 13 19-19v4L15 30z", "M8 24 25 7"],
  Ember: ["M16 1c1 7 13 11 11 20-1 6-6 9-12 9C3 30 0 18 8 9c0 4 2 6 4 6-1-4 5-8 4-14Z", "M17 27c-8-3 1-8 0-12 5 5 6 10 0 12Z"],
  Static: ["M21 1 6 18h8l-3 13 16-19h-9zM5 5h6l-6 7zm22 22h-6l6-7z", "M18 14l-4 5"],
  Aegis: ["M16 1 30 9l-3 12-11 10L5 21 2 9zm0 5L7 11l3 8 6 6 6-6 3-8zM16 8l5 7-5 7-5-7Z", "M16 12v6"],
  Ledger: ["M16 1 30 8v16l-14 7-14-7V8zM6 10v12l8 4V14zm20 0-8 4v12l8-4zM9 7l7 4 7-4-7-3z", "M6 12l8 4M18 16l8-4"],
  mod: ["M12 1h8l1 5 4 2 4-1 2 7-4 2v4l2 3-6 6-4-3h-6l-4 3-6-6 2-3v-4l-4-2 2-7 4 1 4-2zm4 7a8 8 0 1 0 .01 0Z", "M16 12v8m-4-4h8"],
  keepsake: ["M16 1 29 13 16 31 3 13zm0 5L8 14l8 11 8-11zm0 3 5 5-5 8-5-8z", "M16 12v5"],
  scrip: ["M16 2a14 14 0 1 1-.01 0Zm0 4A10 10 0 1 0 16 26 10 10 0 1 0 16 6Zm0 3 6 7-6 7-6-7Z", "M15 16h2"],
  token: ["M3 14A13 13 0 0 1 25 6l4-3v12L17 13l5-4A9 9 0 0 0 7 14zm26 4A13 13 0 0 1 7 26l-4 3V17l12 2-5 4a9 9 0 0 0 15-5z", ""],
  heal: ["M12 3h8v9h9v8h-9v9h-8v-9H3v-8h9z", "M16 8v16M8 16h16"],
  tide: ["M16 1 23 13l7 3-7 3-7 12-7-12-7-3 7-3zm0 7-4 8 4 8 4-8z", ""],
};

export function Mark({ name, size = 24, className = "" }) {
  const [body, cut] = cuts[name] ?? cuts.tide;
  return h("svg", { width: size, height: size, viewBox: "0 0 32 32", className: "nr-mark " + className,
    "aria-hidden": true, focusable: false, children: [
      r("path", { d: body, fill: "currentColor", fillRule: "evenodd" }),
      cut && r("path", { d: cut, stroke: "var(--cut, #0b1421)", strokeWidth: 1.5, fill: "none" }),
    ],
  });
}
