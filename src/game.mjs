import { openStorage, restore, exportCode, importCode } from "../save-shim.js";
import { board, canBoard, chooseRail } from "./rainline.mjs";
import { LineView, LineLog } from "./rail-view.mjs";
import { StatusBar } from "./crew.mjs";
import { Cast } from "./cast.mjs";
import { Arena } from "./arena.mjs";
import { sequence, response, focusText } from "./tempo.mjs";
import { Destinations, Outcome } from "./choices.mjs";
import { junction, takePath } from "./routes.mjs";
import { Spoils, StockReroll, Gains, Resonance, Keepsakes, DryDock, prepareSpoils } from "./spoils.mjs";
import { Mark } from "./marks.mjs";
import { offerInfo, familyHint, skillCharge } from "./offers.mjs";
import { resolveFight, chooseEvent } from "./turn.mjs";
// Neon Requiem v6, 9bed3bd. See README.md for module provenance.
import { Rc, qe, Cn, ae, nt, r, h, Lc, hr, ct, $h } from "./runtime.mjs";
import { Te } from "./art.mjs";
import { Ft, Yt, fa, ne, ma, ce, ie, Uh, Hh, J0, zh, bn, W0, Lh, ql } from "./catalog.mjs";
import { eventFor, Ka, Jl, ec, as, _o, Oo, Ro, s1, o1, jh, La, tc, ai, $o, u1, Fh, nc, d1, Ih, f1, ic, Ho, sc, ja, Ph, ye, oc, rc, It, lc, Xh, ns, ni, y1, st, xn, uc, Lo, jo, hc, af, ii, Ko, tf, dc } from "./engine.mjs";
import { Mt } from "./audio.mjs";

function W({ name: e, size: t = 16, color: a = "currentColor" }) {
  let n = {
    sword: h("g", {
      fill: "none",
      stroke: a,
      strokeWidth: "1.9",
      strokeLinecap: "round",
      children: [
        r("path", { d: "M6 18 L17 7" }),
        r("path", { d: "M14 3 L21 3 L21 10 L17 7 Z", fill: a, stroke: "none" }),
        r("path", { d: "M4 14 L10 20" }),
        r("path", { d: "M3 21 L6 18" }),
      ],
    }),
    heavy: r("path", {
      d: "M12 3 L15 10 L22 10 L16.5 14.5 L18.5 21 L12 17 L5.5 21 L7.5 14.5 L2 10 L9 10 Z",
      fill: a,
    }),
    charge: r("path", { d: "M13 2 L5 13 L11 13 L9 22 L19 10 L13 10 Z", fill: a }),
    curse: r("path", {
      d: "M12 3 C7 3 4 7 4 11 C4 15 6 17 8 18 L8 21 L16 21 L16 18 C18 17 20 15 20 11 C20 7 17 3 12 3 Z M8.5 12 a1.8 1.8 0 1 0 .1 0 M15.5 12 a1.8 1.8 0 1 0 .1 0",
      fill: a,
    }),
    shield: r("path", {
      d: "M12 3 L20 6 L20 12 C20 17 16.5 20 12 21.5 C7.5 20 4 17 4 12 L4 6 Z",
      fill: "none",
      stroke: a,
      strokeWidth: "2",
    }),
    event: r("path", {
      d: "M9 9 a3.2 3.2 0 1 1 4.6 2.8 C12.6 12.4 12 13 12 15 M12 18.5 L12 19",
      fill: "none",
      stroke: a,
      strokeWidth: "2.2",
      strokeLinecap: "round",
    }),
    shop: r("path", {
      d: "M4 9 L6 4 L18 4 L20 9 M4 9 a2.7 2.7 0 0 0 5.3 0 a2.7 2.7 0 0 0 5.4 0 a2.7 2.7 0 0 0 5.3 0 M6 12 L6 20 L18 20 L18 12",
      fill: "none",
      stroke: a,
      strokeWidth: "1.8",
    }),
    gate: r("path", {
      d: "M5 21 L5 8 Q12 3 19 8 L19 21 M5 13 L19 13 M9 21 L9 10 M15 21 L15 10",
      fill: "none",
      stroke: a,
      strokeWidth: "1.8",
    }),
    eye: h("g", {
      fill: "none",
      stroke: a,
      strokeWidth: "1.8",
      children: [
        r("path", { d: "M2 12 Q12 4 22 12 Q12 20 2 12 Z" }),
        r("circle", { cx: "12", cy: "12", r: "3.4", fill: a }),
      ],
    }),
    vial: h("g", {
      children: [
        r("rect", { x: "9", y: "6", width: "6", height: "14", rx: "3", fill: a, opacity: "0.85" }),
        r("rect", { x: "10", y: "2.5", width: "4", height: "4", fill: a }),
      ],
    }),
    coin: h("g", {
      fill: "none",
      stroke: a,
      strokeWidth: "1.8",
      children: [
        r("circle", { cx: "12", cy: "12", r: "8.5" }),
        r("rect", { x: "9.5", y: "9.5", width: "5", height: "5" }),
      ],
    }),
    heart: r("path", {
      d: "M12 20.5 C6 16 3.5 12.8 3.5 9.3 C3.5 6.4 5.7 4.5 8.2 4.5 C10 4.5 11.3 5.4 12 6.6 C12.7 5.4 14 4.5 15.8 4.5 C18.3 4.5 20.5 6.4 20.5 9.3 C20.5 12.8 18 16 12 20.5 Z",
      fill: a,
    }),
    token: h("g", {
      fill: "none",
      stroke: a,
      strokeWidth: "1.8",
      children: [
        r("circle", { cx: "12", cy: "12", r: "8.5" }),
        r("path", { d: "M8 12 L16 12 M13 8.5 L16.5 12 L13 15.5" }),
      ],
    }),
    gear: h("g", {
      fill: "none",
      stroke: a,
      strokeWidth: "1.9",
      strokeLinecap: "round",
      children: [
        r("circle", { cx: "12", cy: "12", r: "3.2" }),
        r("path", {
          d: "M12 2.8 L12 6 M12 18 L12 21.2 M2.8 12 L6 12 M18 12 L21.2 12 M5.5 5.5 L7.8 7.8 M16.2 16.2 L18.5 18.5 M18.5 5.5 L16.2 7.8 M7.8 16.2 L5.5 18.5",
        }),
      ],
    }),
    flame: r("path", {
      d: "M12 2.5 C13 7 18 9.5 18 14.5 A6 6 0 1 1 6 14.5 C6 10.5 8.5 8.5 10 6 C10.4 8.4 11.2 9.4 12.4 10 C11.6 7.4 11.6 4.8 12 2.5 Z",
      fill: a,
    }),
    spark: r("path", { d: "M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z", fill: a }),
    food: h("g", {
      fill: "none",
      stroke: a,
      strokeWidth: "1.9",
      strokeLinecap: "round",
      children: [
        r("path", { d: "M3 13 L21 13 C20.4 17.6 16.8 20.5 12 20.5 C7.2 20.5 3.6 17.6 3 13 Z" }),
        r("path", { d: "M8 9 C8 6.5 10 6 10 3.5 M14 9 C14 6.5 16 6 16 3.5" }),
      ],
    }),
    mod: h("g", {
      fill: "none",
      stroke: a,
      strokeWidth: "1.9",
      children: [
        r("circle", { cx: "12", cy: "12", r: "4" }),
        r("path", { d: "M12 8 L12 3 M12 21 L12 16 M8 12 L3 12 M21 12 L16 12", strokeLinecap: "round" }),
      ],
    }),
    buff: r("g", {
      fill: "none",
      stroke: a,
      strokeWidth: "2.2",
      strokeLinecap: "round",
      children: r("path", { d: "M12 20 L12 5 M6 10 L12 4 L18 10" }),
    }),
    sound: h("g", {
      fill: "none",
      stroke: a,
      strokeWidth: "2",
      strokeLinecap: "round",
      children: [
        r("path", { d: "M4 9 L8 9 L13 5 L13 19 L8 15 L4 15 Z", fill: a, stroke: "none" }),
        r("path", { d: "M16 9 Q19 12 16 15 M18.5 6.5 Q23 12 18.5 17.5" }),
      ],
    }),
    mute: h("g", {
      fill: "none",
      stroke: a,
      strokeWidth: "2",
      strokeLinecap: "round",
      children: [
        r("path", { d: "M4 9 L8 9 L13 5 L13 19 L8 15 L4 15 Z", fill: a, stroke: "none" }),
        r("path", { d: "M16 9 L21 15 M21 9 L16 15" }),
      ],
    }),
    help: h("g", {
      fill: "none",
      stroke: a,
      strokeWidth: "2",
      strokeLinecap: "round",
      children: [
        r("circle", { cx: "12", cy: "12", r: "9" }),
        r("path", { d: "M9.5 9.5 a2.8 2.8 0 1 1 4 2.4 C12.6 12.4 12 13 12 15 M12 18 L12 18.4" }),
      ],
    }),
    menu: r("g", {
      stroke: a,
      strokeWidth: "2.2",
      strokeLinecap: "round",
      children: r("path", { d: "M4 7 L20 7 M4 12 L20 12 M4 17 L20 17" }),
    }),
    info: h("g", {
      fill: "none",
      stroke: a,
      strokeWidth: "2",
      strokeLinecap: "round",
      children: [r("circle", { cx: "12", cy: "12", r: "9" }), r("path", { d: "M12 11 L12 17 M12 7.2 L12 7.6" })],
    }),
    left: r("path", {
      d: "M15 4 L7 12 L15 20",
      fill: "none",
      stroke: a,
      strokeWidth: "2.6",
      strokeLinecap: "round",
    }),
    right: r("path", {
      d: "M9 4 L17 12 L9 20",
      fill: "none",
      stroke: a,
      strokeWidth: "2.6",
      strokeLinecap: "round",
    }),
    lock: h("g", { stroke: a, strokeWidth: "2", fill: "none", children: [
      r("rect", { x: 5, y: 10, width: 14, height: 11, rx: 1 }),
      r("path", { d: "M8 10V7a4 4 0 1 1 8 0v3M12 14v3" }),
    ] }),
    expand: r("g", {
      fill: "none",
      stroke: a,
      strokeWidth: "2",
      strokeLinecap: "round",
      children: r("path", { d: "M4 9 L4 4 L9 4 M15 4 L20 4 L20 9 M20 15 L20 20 L15 20 M9 20 L4 20 L4 15" }),
    }),
  };
  return r("svg", {
    width: t,
    height: t,
    viewBox: "0 0 24 24",
    "aria-hidden": "true",
    className: "shrink-0",
    children: n[e] ?? n.vial,
  });
}
function fe({ children: e, color: t = "#aab4d6", className: a = "" }) {
  return r("span", {
    className: `inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-semibold ring-1 ${a}`,
    style: { color: t, background: `${t}18`, ["--tw-ring-color"]: `${t}66` },
    children: e,
  });
}
function Wh({ value: e, still: t, fromZero: a = !1 }) {
  let [n, i] = ae(a && !t ? 0 : e),
    s = Cn(n);
  return (
    qe(() => {
      if (t) {
        (i(e), (s.current = e));
        return;
      }
      let o = s.current;
      if (o === e) return;
      let c = null,
        d = Math.min(800, 240 + Math.abs(e - o) * 6),
        f = 0,
        w = (k) => {
          c ??= k;
          let x = Math.max(0, Math.min(1, (k - c) / d)),
            S = 1 - (1 - x) ** 3,
            B = Math.round(o + (e - o) * S);
          if ((i(B), (s.current = B), x < 1)) f = requestAnimationFrame(w);
        };
      return ((f = requestAnimationFrame(w)), () => cancelAnimationFrame(f));
    }, [e, t]),
    r("span", { className: "tabular-nums", children: n })
  );
}
function Y({ children: e, onClick: t, tone: a = "cyan", disabled: n, sub: i, autoFocus: s }) {
  return h("button", {
    type: "button",
    disabled: n,
    onClick: t,
    autoFocus: s,
    className: `press nr-action ${a}`,
    children: [
      r("span", { className: "nr-action-main", children: e }),
      i && r("span", { className: "nr-action-note", children: i }),
    ],
  });
}
function wn({ label: e, sub: t, value: a, onChange: n }) {
  return h("button", {
    type: "button",
    role: "switch",
    "aria-checked": a,
    "aria-label": e,
    onClick: () => n(!a),
    className:
      "press flex w-full items-center justify-between gap-3 rounded-xl bg-white/5 px-4 py-3 text-left ring-1 ring-[var(--border)]",
    children: [
      h("span", {
        children: [
          r("span", { className: "block font-bold", children: e }),
          r("span", { className: "mt-0.5 block text-xs text-[var(--dim)]", children: t }),
        ],
      }),
      r("span", {
        className: `relative h-7 w-12 shrink-0 rounded-full transition-colors duration-300 ${a ? "bg-cyan-400 shadow-[0_0_14px_rgba(34,211,238,0.7)]" : "bg-white/15"}`,
        children: r("span", {
          className: "absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all duration-300",
          style: { left: a ? 24 : 4, transitionTimingFunction: "cubic-bezier(0.2,0.9,0.3,1.3)" },
        }),
      }),
    ],
  });
}
var x1 = {
  floodgate: "floodgate",
  "debt-notice": "debtoffice",
  "courier-memorial": "shrine",
  "drowned-chapel": "shrine",
  "sunken-vault": "debtoffice",
  "gate-queue": "tollkeeper",
  "rooftop-route": "shrine",
  crane: "floodgate",
};
var ef = {
    burn: {
      title: "Burn",
      icon: "flame",
      color: "#ffb066",
      body: "Burn ignores shield. The enemy takes its tick before responding and can die first. You take yours after the response, including the turn you catch fire. A fuse stops a new curse. It cannot put out an existing fire.",
    },
    weak: {
      title: "Weakness",
      icon: "curse",
      color: "#c4a6ff",
      body: "Deals 25% less damage. The preview accounts for Weakness. A boss can clear it on entering phase II, before striking. Each round uses up one turn.",
    },
    shield: {
      title: "Shield",
      icon: "shield",
      color: "#22d3ee",
      body: "Absorbs damage before HP, point for point. Burn bypasses it. Shield lasts for the whole fight unless spent; it does not decay between turns.",
    },
    stun: {
      title: "Stun",
      icon: "charge",
      color: "#ffd27a",
      body: "The enemy loses its telegraphed move entirely, charge included. Chain-stun cap: after being stunned, an enemy has 3 turns of poise and cannot be stunned again. Neither side can stun-lock.",
    },
    interrupt: {
      title: "Interrupt",
      icon: "charge",
      color: "#ffd27a",
      body: "Breaks a charge: the charged heavy blow loses its charge bonus (÷1.25) before it lands. The banner previews the smaller blow.",
    },
    guard: {
      title: "Guard",
      icon: "shield",
      color: "#22d3ee",
      body: "The number under Guard is the damage you would take after Guard, shield and Burn. Gain 1 energy, up to 6. The Wedding Ring adds 1 more on your first Guard.",
    },
    energy: {
      title: "Energy",
      icon: "spark",
      color: "#22d3ee",
      body: "Skills cost energy; Attack and Guard are free. You gain 1 energy each turn and 1 more when you Guard, up to 6.",
    },
    crit: {
      title: "Critical hits",
      icon: "heavy",
      color: "#ffd27a",
      body: "Your attacks crit at your printed percentage for ×1.6 damage. Nothing in this city one-shots anyone from full health — crits included.",
    },
    debt: {
      title: "Debt",
      icon: "coin",
      color: "#f0428f",
      body: "Scrip you owe for body-mods and favors. Madame Vey collects it at the next shop, before she will even look at you.",
    },
    echoes: {
      title: "Echoes",
      icon: "vial",
      color: "#22d3ee",
      body: "Permanent meta currency, earned by clearing encounters and finishing runs — victory and death both pay, scaled by progress. Echoes unlock variety on the ladder. They are never sold.",
    },
    scrip: {
      title: "Scrip",
      icon: "coin",
      color: "#f2b544",
      body: "In-run money for shops, food and bribes. It dies with the run; echoes do not.",
    },
    pity: {
      title: "Spoils and the skill guarantee",
      icon: "vial",
      color: "#2ee6a8",
      body: "Select one card, then take it. Inspect any offer for the math or claim it from that sheet. One token redraws the whole offer. Skip pays the printed scrip and asks before letting the cards go. After two offers without a skill, the next one guarantees a skill.",
    },
    intent: {
      title: "Intent",
      icon: "eye",
      color: "#f0428f",
      body: "You act first. Sword means attack, star means heavy, bolt means charge, shield means defense and skull means a curse. The number is the full blow before shield. Preview shows what reaches HP and any extra Burn. A kill or stun can stop the reply. A boss can shed Weakness before striking.",
    },
    resonance: {
      title: "Resonance",
      icon: "spark",
      color: "#2ee6a8",
      body: "Own 2 skills of one family (Sever, Ember, Aegis, Ledger, Static) and choose 1 of 2 Resonances that rewrite how that family plays. The changed math is printed on every affected skill card — no hidden interactions, ever.",
    },
    keepsake: {
      title: "Keepsakes of the Dead",
      icon: "heart",
      color: "#ffd27a",
      body: "Passive relics from elite Collectors (guaranteed), boss kills (1 of 3), and rare events. The strongest carry a printed drawback. Tap one in the run menu for its exact trigger.",
    },
    bond: {
      title: "Echo Bond",
      icon: "vial",
      color: "#f0428f",
      body: "Bond XP comes from echo-favored choices and fight wins. Tier 2 (6 XP) upgrades the echo's rule; tier 3 (14 XP) unlocks a once-per-fight Signature. Three defiances Sever the bond: silence and no price help, but a stronger selfish rule.",
    },
    tide: {
      title: "Tide",
      icon: "charge",
      color: "#22d3ee",
      body: "Each encounter raises the Tide by one. Flooded foes get 15% more HP and +1 ATK unless you play Odette. Flooded fights pay 50% more scrip. Elites also award a Keepsake and at least one token. Optional Tide Levels unlock after a clear.",
    },
    elite: {
      title: "Elite Collector",
      icon: "coin",
      color: "#ffd27a",
      body: "A harder Collector with a senior pattern. Guaranteed Keepsake choice plus a reroll token. They resist Delay, and they fight with skills you sold at shops.",
    },
    delay: {
      title: "Delay",
      icon: "charge",
      color: "#c4a6ff",
      body: "The enemy's intent slips a turn: instead of executing, they charge, and next turn lands heavy unless you interrupt or guard. Bosses, mini-bosses and elites resist Delay — the intent banner says so.",
    },
    token: {
      title: "Courier's token",
      icon: "token",
      color: "#f2b544",
      body: "An earned reroll — from the gate, events, or spoils. Spend it on spoils or shop stock. No ads, ever.",
    },
  },
  R5 = (e) => {
    let t = e.toLowerCase();
    if (t.startsWith("burn")) return "burn";
    if (t.startsWith("weak")) return "weak";
    if (t.startsWith("shield")) return "shield";
    if (t.startsWith("stun")) return "stun";
    if (t.startsWith("interrupt")) return "interrupt";
    if (t.startsWith("guard")) return "guard";
    if (t.startsWith("energy")) return "energy";
    if (t.startsWith("crit")) return "crit";
    if (t.startsWith("debt")) return "debt";
    if (t.startsWith("echo")) return "echoes";
    if (t.startsWith("scrip")) return "scrip";
    if (t.startsWith("pity")) return "pity";
    if (t.startsWith("token")) return "token";
    if (t.startsWith("resonance")) return "resonance";
    if (t.startsWith("keepsake")) return "keepsake";
    if (t.startsWith("bond")) return "bond";
    if (t.startsWith("tide")) return "tide";
    if (t.startsWith("elite")) return "elite";
    if (t.startsWith("delay")) return "delay";
    return null;
  };
function $5(e) {
  let t = e.match(/[^.!?]+[.!?]+["”']?\s*/g) ?? [e],
    a = [],
    n = "";
  for (let i of t) {
    let s = a.length === 0 ? 40 : 80;
    if (n && (n + i).split(/\s+/).length > s) (a.push(n.trim()), (n = i));
    else n += i;
  }
  if (n.trim()) a.push(n.trim());
  return a.length ? a : [e];
}
function Va({ text: e, className: t }) {
  let a = e.split(/(["“][^"”]+["”])/g);
  return r("p", {
    className: `font-prose ${t ?? ""}`,
    children: a.map((n, i) =>
      /^["“]/.test(n)
        ? r("span", { className: "italic text-cyan-100", children: n }, i)
        : r("span", { children: n }, i),
    ),
  });
}
const preview = new URLSearchParams(location.search).get("preview") === "rainline";
const slot = preview
  ? { state: structuredClone((await import("./ticket.mjs")).default), warning: "", save: () => "" }
  : openStorage();
if (preview) board(slot.state);

function k1() {
  let [settled, a] = ae(slot.state),
    [frame, setFrame] = ae(null),
    [turnReport, setReport] = ae(""),
    t = frame ? { ...settled, run: frame.view } : settled,
    R = frame?.step ?? "",
    [saveWarning, warn] = ae(slot.warning),
    [n, i] = ae(preview ? "game" : "home"),
    [s, o] = ae("home"),
    [w, k] = ae(0),
    [x, S] = ae(0),
    [M, p] = ae(""),
    [y, b] = ae([]),
    [E, O] = ae(!1),
    [A, D] = ae(!1),
    [A1, C1] = ae(""),
    [cf, uf] = ae(0),
    [pc, df] = ae(""),
    [hf, B1] = ae(""),
    [ff, M1] = ae("home"),
    [D1, mf] = ae(""),
    [Go, _1] = ae(!1),
    [is, O1] = ae("vey"),
    [ss, Io] = ae("wares"),
    gc = Cn([]),
    yc = Cn(null);
  // Keep keyboard navigation inside the open sheet. Return to the trigger
  // when it closes, even if a second sheet was opened from the first.
  const [systemMotionOff, setMotionOff] = ae(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  qe(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotionOff(preference.matches);
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);
  const sheetTrigger = Cn(null);
  const returnAction = Cn(null);
  qe(() => {
    if (frame || !returnAction.current || y.length) return;
    const move = returnAction.current;
    returnAction.current = null;
    // Native disabled buttons briefly lose focus during a turn. Never
    // override a player who moved on to the mute switch or another control.
    if (document.activeElement !== document.body || !settled.run?.combat) return;
    const available = [...document.querySelectorAll(".duel button[data-move]:enabled")].filter(
      element => !element.closest("[inert]"));
    const next = available.find(element => element.dataset.move === move) ?? available[0];
    next?.focus({ preventScroll: true });
  }, [settled, frame, y]);
  const tapOrigin = Cn("");
  const lastDecision = Cn(null);
  // A second contact at the same spot can otherwise choose for the next
  // scene or spend another turn in instant mode. Keep keyboard and different
  // targets responsive, including changing which card to inspect.
  const protectTap = event => {
    const button = event.target.closest("button, a, summary");
    if (!button) return;
    // Don't let a previous receipt cover the next decision or move.
    if (!event.detail) { if (M) p(""); return; } // keyboard or assistive activation
    // Scrolling can put another switch or inspector under the previous
    // touch. Keep browsing responsive without exempting save or run commits.
    const browsing = button.closest(".nr-cast") && !button.closest(".cast-commit");
    if (browsing || button.closest(".nr-settings [role=switch], .nr-settings [role=radio], .nr-sounds, .duel-pages")) {
      lastDecision.current = null;
      if (M) p("");
      return;
    }
    const type = event.nativeEvent.pointerType || tapOrigin.current;
    const now = performance.now();
    const { clientX: x, clientY: y } = event;
    const last = lastDecision.current;
    // Remember the first mouse click too. A second click across a scene
    // boundary may target a new button, even a previously hidden purchase.
    const repeat = last && (button !== last.button || type !== "mouse" || event.detail > 1);
    if (repeat && now - last.time < 185 && Math.hypot(x - last.x, y - last.y) < 19) {
      event.stopPropagation();
      event.preventDefault();
      return;
    }
    if (M) p("");
    lastDecision.current = { button, x, y, time: now };
  };
  qe(() => {
    if (!y.length) {
      sheetTrigger.current?.focus({ preventScroll: true });
      sheetTrigger.current = null;
      return;
    }
    const sheet = document.querySelector('[role="dialog"][aria-modal="true"]');
    if (!sheet) return;
    const background = document.querySelector("[data-hatch-one-screen]");
    if (!sheetTrigger.current) sheetTrigger.current = document.activeElement;
    if (background) background.inert = true;
    sheet.focus({ preventScroll: true });
    const keys = event => {
      if (event.key === "Escape") {
        event.preventDefault();
        b(stack => stack.slice(0, -1));
      }
      if (event.key !== "Tab") return;
      const controls = [...sheet.querySelectorAll('button:not(:disabled), a[href], input, textarea, [tabindex="0"]')];
      const next = event.shiftKey ? controls.at(-1) : controls[0];
      const edge = event.shiftKey ? controls[0] : controls.at(-1);
      if (document.activeElement === sheet || document.activeElement === edge) {
        event.preventDefault();
        next?.focus();
      }
    };
    sheet.addEventListener("keydown", keys);
    return () => {
      sheet.removeEventListener("keydown", keys);
      if (background) background.inert = false;
    };
  }, [y]);
  const savedTurn = Cn(null);
  qe(() => {
    if (savedTurn.current !== settled) warn(slot.save(settled));
    savedTurn.current = null;
  }, [settled]);
  qe(() => {
    const finish = () => { if (document.hidden) yc.current?.(); };
    document.addEventListener("visibilitychange", finish);
    return () => {
      document.removeEventListener("visibilitychange", finish);
      gc.current.forEach(timer => clearTimeout(timer));
    };
  }, []);
    qe(() => {
      if (t) Mt.configure(t.settings.audio ?? Ka(), t.settings.sound);
      Mt.setCombat(!!(t?.run?.combat && t.run.phase === "encounter"));
      let l = t?.run,
        u = l?.encounters[l.index];
      Mt.setTram(n === "game" && l?.act === 3 && !l.finished &&
        !["platform", "operator", "board"].includes(u?.id));
      if (
        (Mt.setMood(
          n === "home" || n === "self" || n === "echo" || n === "office"
            ? "menu"
            : l?.phase === "victory"
              ? "victory"
              : l?.phase === "dead"
                ? "defeat"
                : l?.combat && l.phase === "encounter"
                  ? u?.kind === "boss"
                    ? "boss"
                    : "combat"
                  : u?.kind === "shop" && l?.phase === "encounter"
                    ? "shop"
                    : "explore",
        ),
        Mt.setDanger(
          !!(
            l?.combat &&
            l.phase === "encounter" &&
            (l.combat.intent.type === "heavy" || l.combat.intent.type === "charge" || l.combat.charged)
          ),
        ),
        l)
      )
        Mt.setEcho(l.echoId, ye(l));
    }, [t, n]),
    qe(() => {
      let l = () => Mt.unlock();
      window.addEventListener("pointerdown", l);
      window.addEventListener("keydown", l);
      return () => {
        window.removeEventListener("pointerdown", l);
        window.removeEventListener("keydown", l);
      };
    }, []),
    qe(() => {
      (document.getElementById("game-scroll")?.scrollTo({ top: 0 }),
      setReport(""),
        uf(0),
        Io("wares"),
      mf(""));
    }, [n, t?.run?.phase, t?.run?.index]),
    qe(() => {
      if (!M) return;
      let l = setTimeout(() => p(""), 2200);
      return () => clearTimeout(l);
    }, [M]);
  let { meta: F, settings: ee, run: v } = t,
    pa = ee.reduceMotion || systemMotionOff,
    Pt = ee.fontLarge ? "text-lg leading-relaxed" : "text-base leading-relaxed",
    ga = ee.audio ?? Ka(),
    ot = ee.fontLarge,
    Xe = {
      cardTitle: ot ? "text-[15px]" : "text-[13px]",
      cardBody: ot ? "text-[13px]" : "text-[10.5px]",
      choice: ot ? "text-[16px]" : "text-[14px]",
      choiceSub: ot ? "text-[12px]" : "text-[10.5px]",
    },
    J = (l) =>
      a((u) => {
        if (!u) return u;
        let g = structuredClone(u);
        if (g.run) Oo(g.run.rngState ?? g.run.seed ?? 1);
        if ((l(g), g.run)) g.run.rngState = Ro();
        return g;
      }),
    bc = (l) => {
      if (ee.haptics)
        try {
          navigator.vibrate?.(l);
        } catch {}
    },
    V = (l) => Mt.play(l),
    oe = (l) => b((u) => [...u, l]),
    rs = () => b((l) => l.slice(0, -1)),
    yf = () => {
      (o(n === "settings" ? "home" : n), b([]), i("settings"));
    },
    bf = () => {
      (M1(n === "how" ? "home" : n), b([]), i("how"));
    },
    ta = (id, label, content) =>
      (ee.hintsSeen ?? []).includes(id) ? null : h("details", { className: "nr-tip", children: [
        r("summary", { children: label + "  ⓘ" }),
        r("p", { children: content }),
      ] }),
    wc = (l, u, g = null, selection = {}) => {
      (J((m) => {
        if (selection.difficulty) {
          m.settings.difficulty = selection.difficulty;
          m.settings.story = selection.difficulty === "story";
        }
        if (selection.tideLevel != null) m.settings.tideLevel = selection.tideLevel;
        if (
          ((m.run = s1(l, u, m.meta, {
            difficulty: m.settings.difficulty ?? "standard",
            tideLevel: (m.meta.fullClears ?? 0) > 0 ? (m.settings.tideLevel ?? 0) : 0,
            legacy: g,
          })),
          m.settings.story || m.settings.freeRerolls || m.settings.difficulty === "story")
        )
          m.run.cheated = !0;
        ((m.meta.runs += 1),
          (m.meta.best = Math.max(m.meta.best, 1)),
          (m.meta.triedPairings = [...new Set([...(m.meta.triedPairings ?? []), `${l}+${u}`])]),
          (m.meta.inspectedSkills = [...new Set([...(m.meta.inspectedSkills ?? []), ...ce(l).skills])]));
      }),
        b([]),
        i("game"),
        V("confirm"));
    },
    ls = move => {
      if (R || yc.current || !v?.combat) return;
      if (document.activeElement?.matches("button:focus-visible"))
        returnAction.current = move.type === "skill" ? "skill:" + move.id : move.type;
      const next = structuredClone(t);
      next.settings.hintsDone = true;
      const resolved = resolveFight(next, move);
      // Persist one complete turn before the first frame. Only the presentation
      // swaps to a snapshot, so a mid-swing mute cannot rewind a save or a move.
      warn(slot.save(next));
      savedTurn.current = next;
      a(next);
      const timeline = sequence(v, move, resolved, pa ? "instant" : ee.speed, next.run);
      const release = timeline.duration && resolved.result.ended === "win" ? prepareSpoils(next.run) : undefined;
      const stop = () => {
        release?.();
        gc.current.forEach(timer => clearTimeout(timer));
        gc.current = [];
        yc.current = null;
        setFrame(null);
        setReport(timeline.summary);
        if (timeline.finish) V(timeline.finish);
        if (timeline.haptic) bc(timeline.haptic);
        if (timeline.bonded) {
          V("bond");
          Mt.motif(next.run.echoId);
        }
      };
      if (!timeline.duration) return stop();
      yc.current = stop;
      const schedule = (ms, play) => {
        if (!ms) play();
        else gc.current.push(window.setTimeout(play, ms));
      };
      for (const beat of timeline.frames) schedule(beat.at, () => {
        setFrame(beat);
        if (beat.sound) V(beat.sound);
        if (beat.haptic) bc(beat.haptic);
        if (beat.step === "reply" && timeline.signature) V("signature");
      });
      schedule(timeline.duration, stop);
    },
    toggleSound = () => {
      const muted = ee.sound && !ga.muted;
      Mt.unlock();
      Mt.configure({ ...ga, muted }, true);
      if (!muted) V("confirm");
      J(state => {
        state.settings.sound = true;
        state.settings.audio = { ...(state.settings.audio ?? Ka()), muted };
      });
    },
    R1 = (choice, title, eventId) => {
      const state = structuredClone(t);
      const bonded = chooseEvent(state, choice, title, eventId);
      a(state);
      if (bonded) setTimeout(() => { V("bond"); Mt.motif(state.run.echoId); }, 350);
      V("flip");
    },
    $1 =
      v && n === "game" && !(v.combat && v.phase === "encounter")
        ? r(StatusBar, { run: v, settings: ee, open: oe, toggleSound, Icon: W, Count: Wh, still: pa })
        : null,
    Fa = (l) =>
      r(nt, {
        children: l.split(/(\s+)/).map((u, g) => {
          let m = R5(u.replace(/[^A-Za-z]/g, ""));
          return m && /^[A-Za-z]/.test(u)
            ? r(
                "button",
                {
                  type: "button",
                  className: "min-h-0 font-bold text-cyan-300 underline decoration-dotted underline-offset-2",
                  "aria-label": `What is ${ef[m]?.title}?`,
                  onClick: () => oe({ kind: "status", id: m }),
                  children: u,
                },
                g,
              )
            : r("span", { children: u }, g);
        }),
      }),
    U1 = (l) => {
      if (l.kind === "line" && v?.rail) return r(LineLog, { run: v });
      if (l.kind === "status") {
        let u = ef[l.id];
        if (!u) return null;
        return h("div", {
          children: [
            h("p", {
              className: "flex items-center gap-2",
              children: [
                r(W, { name: u.icon, size: 22, color: u.color }),
                r("span", {
                  className: "font-display text-xl font-black",
                  style: { color: u.color },
                  children: u.title,
                }),
              ],
            }),
            r("p", { className: "mt-2 text-sm leading-relaxed text-[var(--dim)]", children: u.body }),
          ],
        });
      }
      if (l.kind === "glossary")
        return h("div", {
          children: [
            r("h3", { className: "font-display text-xl font-black", children: "Glossary" }),
            r("p", {
              className: "mt-1 text-xs text-[var(--dim)]",
              children: "Every rule, in the open. Tap a term for its math.",
            }),
            r("div", {
              className: "mt-3 grid grid-cols-2 gap-2",
              children: Object.entries(ef).map(([u, g]) =>
                h(
                  "button",
                  {
                    type: "button",
                    onClick: () => oe({ kind: "status", id: u }),
                    className:
                      "press flex items-center gap-2 rounded-xl bg-white/5 px-3 text-left text-sm font-bold ring-1 ring-[var(--border)]",
                    children: [r(W, { name: g.icon, size: 16, color: g.color }), g.title],
                  },
                  u,
                ),
              ),
            }),
            r("div", {
              className: "mt-3",
              children: r(Y, { tone: "ghost", onClick: bf, children: "How to play, in full" }),
            }),
          ],
        });
      if (l.kind === "skill") {
        let u = ne(l.id),
          // A draft pairing can sit over a suspended run. Inspect only the
          // proposed self's starting stats and never expose the old Use action.
          g = l.candidate ? { ...ce(l.candidate), combat: null, resonances: [], keepsakes: [] } : v,
          m = !!(g?.combat && g.phase === "encounter" && g.skills.includes(u.id)),
          charge = g ? skillCharge(g, u, g.combat ?? undefined) : { required: u.cost, spent: u.cost },
          T = charge.required,
          cannotPayHp = !!(m && u.selfHp && u.selfHp >= g.hp),
          C = !cannotPayHp && (!g?.combat || g.combat.energy >= T);
        return h("div", {
          children: [
            h("div", {
              className: "flex items-start justify-between gap-3",
              children: [
                h("div", {
                  children: [
                    r("h3", { className: "font-display text-2xl font-black", children: u.name }),
                    h("p", {
                      className: "mt-1 flex flex-wrap gap-1",
                      children: [
                        $o(u).map((I) => r(fe, { color: I === u.family ? "#2ee6a8" : "#22d3ee", children: I }, I)),
                        h(fe, { color: "#f2b544", children: charge.spent !== T ? charge.label : [T, " energy", T !== u.cost ? " (modified)" : ""] }),
                        g && Ph(g, u.id) && r(fe, { color: "#ffd27a", children: "UPGRADED" }),
                      ],
                    }),
                    g &&
                      r("p", {
                        className: "mt-1.5 text-xs font-semibold text-[#5ff2c0]",
                        children: ja(g, u.family)
                          ? `${u.family} Resonance: ${ja(g, u.family)?.name} — ${ja(g, u.family)?.desc}`
                        : familyHint(g, u),
                      }),
                  ],
                }),
                r(W, { name: "spark", size: 28, color: "#22d3ee" }),
              ],
            }),
            r("p", {
              className:
                "mt-3 rounded-xl bg-cyan-400/10 p-3 text-sm font-semibold leading-relaxed ring-1 ring-cyan-400/30",
              children: g ? Fa(ai(g, u, ee)) : u.flavor,
            }),
            h("p", {
              className: "mt-2 text-xs leading-relaxed text-[var(--dim)]",
              children: [r("b", { className: "text-[var(--text)]", children: "Triggers:" }), " ", Fa(u1(u))],
            }),
            m && r("p", { className: "duel-inspect-note",
              children: focusText(response(g, ee, "skill:" + u.id)) }),
            r("p", { className: "font-prose mt-2 text-sm italic text-[var(--dim)]", children: u.flavor }),
            m &&
              g &&
              r("div", {
                className: "mt-4",
                children: h(Y, {
                  disabled: !C || !!R,
                  sub: cannotPayHp ? `Costs ${u.selfHp} HP up front. Heal first.` : C
                    ? "Use this skill now. You act first."
                    : `Needs ${T} energy — you have ${g.combat?.energy}.`,
                  onClick: () => {
                    b([]);
                    ls({ type: "skill", id: u.id });
                  },
                  children: ["Use ", u.name],
                }),
              }),
          ],
        });
      }
      if (l.kind === "enemy" && v?.combat) {
        let u = v.combat,
          g = fa(u.enemyId);
        return h("div", {
          children: [
            h("div", {
              className: "relative -mx-5 -mt-5 mb-3",
              children: [
                r(Te, {
                  art: g.art,
                  accent: g.accent,
                  ambient: !0,
                  phase2: u.phase2,
                  label: g.name,
                  className: "h-36 w-full",
                }),
                r("div", {
                  className: "pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12162a] to-transparent",
                }),
                r("h3", {
                  className: "font-display absolute bottom-2 left-5 text-2xl font-black text-white",
                  style: { textShadow: "0 2px 10px #000" },
                  children: g.name,
                }),
              ],
            }),
            r("p", { className: "font-prose text-sm italic text-[var(--dim)]", children: g.epithet }),
            r("div", {
              className: "mt-3 grid grid-cols-3 gap-2 text-center text-sm",
              children: [
                ["HP", `${Math.max(0, u.hp)}/${u.maxHp}`],
                ["ATK", `${u.atk}`],
                ["Shield", `${u.shield}`],
              ].map(([m, T]) =>
                h(
                  "div",
                  {
                    className: "rounded-xl bg-white/5 p-2.5 ring-1 ring-[var(--border)]",
                    children: [
                      r("p", {
                        className: "text-[10px] font-black tracking-widest text-[var(--dim)]",
                        children: m,
                      }),
                      r("p", { className: "font-black", children: T }),
                    ],
                  },
                  m,
                ),
              ),
            }),
            r("p", {
              className: "mt-3 text-sm leading-relaxed text-[var(--dim)]",
              children: Fa(
                `Intent now: ${u.intent.label}${u.intent.dmg ? ` for ${La(u, ee)} damage` : ""}. ${g.debuff ? `Its curse applies ${g.debuff === "burn" ? "Burn" : "Weakness"}. ` : ""}${(u.stunCooldown ?? 0) > 0 ? `Poise: cannot be stunned for ${u.stunCooldown} more turns. ` : ""}Fights enrage after turn 14, so they always end.`,
              ),
            }),
            u.patternAlt &&
              r("p", {
                className: "mt-2 text-xs font-bold text-[#ffd27a]",
                children:
                  "It has changed its routine since you last beat its kind. Watch the banner, not your memory.",
              }),
            (g.boss || g.mini || g.elite) &&
              r("p", {
                className: "mt-2 text-xs font-bold text-[#c4a6ff]",
                children: "Resists Delay — the intent will not slip. Dull, Redirect, Bait and stun still work.",
              }),
            u.soldSkillId &&
              h("p", {
                className: "mt-2 rounded-xl bg-[#f0428f]/10 p-3 text-xs font-semibold ring-1 ring-[#f0428f]/40",
                children: [
                  "It fights with ",
                  ne(u.soldSkillId).name,
                  " — a memory you sold. Every third turn, that intent replaces its routine.",
                ],
              }),
            (() => {
              let m = F.seenMoves?.[g.id];
              return m && m.fights > 0
                ? h("p", {
                    className:
                      "mt-2 rounded-xl bg-white/5 p-3 text-xs leading-relaxed text-[var(--dim)] ring-1 ring-[var(--border)]",
                    children: [
                      r("b", { className: "text-[var(--text)]", children: "Seen moves" }),
                      " (",
                      m.fights,
                      " fight",
                      m.fights === 1 ? "" : "s",
                      "): ",
                      m.types.join(", "),
                      g.act === 3
                        ? ". Fixed pattern. Check the banner for damage after Weakness and difficulty. From turn 15 the hits grow stronger."
                        : `. Typical hit ${Math.round(u.atk * 0.9)}–${Math.round(u.atk * 1.1)}, heavy ${Math.round(u.atk * 1.4)}–${Math.round(u.atk * 1.7)}.`,
                    ],
                  })
                : null;
            })(),
            g.mini &&
              r("p", {
                className: "mt-2 text-xs font-bold text-[#ffd27a]",
                children:
                  g.id === "lineman" ? "The Linesman charges first. Interrupt the heavy blow, guard it or spend a fuse."
                    : `The ${g.name.replace(/^The /, "")} tests your Guard. Watch for a charged heavy.`,
              }),
            g.id === "operator" && r("p", {
              className: "mt-2 rounded-xl bg-cyan-400/10 p-3 text-sm leading-relaxed text-cyan-100",
              children: `At ${v.tideLevel >= 5 ? "60" : "50"}% HP she clears Burn and Weakness, raises 16 shield and gains 2 ATK. Cross two skill families to strip up to 12 shield before your skill hits. Basic actions leave the last family connected. ${u.lastFamily ? "On the wire: " + u.lastFamily + "." : "Any skill starts the link."}`,
            }),
            as(F, "openfile")
              ? h("p", {
                  className: "mt-2 rounded-xl bg-cyan-400/10 p-3 text-xs font-semibold ring-1 ring-cyan-400/30",
                  children: [
                    "The Open File: pattern is ",
                    (u.phase2
                      ? g.secondPattern ?? (v.flags?.choirHeard && g.id === "ledgerkeeper"
                          ? ["shield", "debuff", "attack", "charge", "heavy", "attack"]
                          : ["heavy", "debuff", "attack", "charge", "heavy", "attack"])
                      : u.patternAlt && g.altPattern ? g.altPattern : g.pattern
                    ).map(move => move === "charge" ? "charge → charged heavy" : move).join(" → "),
                  ],
                })
              : r("p", {
                  className: "mt-2 text-xs text-[#7d88b3]",
                  children: "Unlock “The Open File” on the ladder to see full intent patterns here.",
                }),
          ],
        });
      }
      if (l.kind === "mod") {
        let u = ma(l.id);
        return h("div", {
          children: [
            r("h3", { className: "font-display text-2xl font-black", children: u.name }),
            r("p", { className: "mt-1", children: r(fe, { color: "#f0428f", children: "BODY-MOD" }) }),
            h("p", {
              className: "mt-3 rounded-xl bg-[#2ee6a8]/10 p-3 text-sm font-semibold ring-1 ring-[#2ee6a8]/30",
              children: ["Gain: ", Fa(u.gain)],
            }),
            h("p", {
              className: "mt-2 rounded-xl bg-[#f0428f]/10 p-3 text-sm font-semibold ring-1 ring-[#f0428f]/30",
              children: ["Honest cost: ", Fa(u.cost)],
            }),
            v &&
              h("p", {
                className: "mt-2 text-xs text-[var(--dim)]",
                children: [
                  "You now: ATK ",
                  v.atk,
                  " · ",
                  v.hp,
                  "/",
                  v.maxHp,
                  " HP · crit ",
                  v.crit,
                  "% · guard −",
                  v.guard,
                  "%",
                  v.debt ? ` · debt ${v.debt}` : "",
                ],
              }),
          ],
        });
      }
      if (l.kind === "item" && v?.shop) {
        let u = v.shop.find((g) => g.uid === l.uid);
        if (!u) return null;
        return h("div", {
          children: [
            r("h3", { className: "font-display text-2xl font-black", children: u.name }),
            h("p", {
              className: "mt-1 flex gap-1.5",
              children: [
                h(fe, { color: "#f2b544", children: [u.price, " scrip"] }),
                r(fe, { children: u.food ? "Food · tradeoff" : u.kind }),
              ],
            }),
            r(Gains, { run: v, settings: ee, item: u }),
            u.kind === "skill" && r("p", { className: "mt-3 text-sm", children: Fa(ai(v, ne(u.refId), ee)) }),
            h("p", {
              className: "mt-2 text-xs text-[var(--dim)]",
              children: [
                "You carry ",
                v.scrip,
                " scrip · ",
                v.hp,
                "/",
                v.maxHp,
                " HP · ATK ",
                v.atk,
                " · crit ",
                v.crit,
                "%",
              ],
            }),
            !u.sold &&
              v.scrip >= u.price &&
              h("p", {
                className: "mt-1 text-sm font-black text-[#ffd27a]",
                children: ["After buying: ", v.scrip - u.price, " scrip left."],
              }),
            r("div", {
              className: "mt-4",
              children: h(Y, {
                tone: "amber",
                disabled: u.sold || v.scrip < u.price,
                sub: u.sold
                  ? "Already sold."
                  : v.scrip < u.price
                    ? `Need ${u.price - v.scrip} more scrip.`
                    : "No refunds, no judgement.",
                onClick: () => {
                  (b([]), z1(u));
                },
                children: ["Buy for ", u.price, " scrip"],
              }),
            }),
          ],
        });
      }
      if (l.kind === "reward" && v?.rewards) {
        let u = v.rewards[l.index];
        if (!u) return null;
        return h("div", {
          children: [
            r("h3", { className: "font-display text-2xl font-black", children: u.name }),
            r(Gains, { run: v, settings: ee, item: u }),
            !["heal", "stim", "mod"].includes(u.kind) &&
              r("p", { className: "mt-2 font-prose text-base leading-relaxed text-[var(--dim)]", children: u.desc }),
            u.kind === "skill" &&
              u.refId &&
              h(nt, {
                children: [
                  r("p", {
                    className: "mt-2 rounded-xl bg-cyan-400/10 p-3 text-sm font-semibold ring-1 ring-cyan-400/30",
                    children: Fa(ai(v, ne(u.refId), ee)),
                  }),
                  h("p", {
                    className: "mt-2 text-xs text-[#2ee6a8]",
                    children: [u1(ne(u.refId)), " · ", $o(ne(u.refId)).join(" · ")],
                  }),
                ],
              }),
            u.kind === "mod" &&
              u.refId &&
              h("p", {
                className: "mt-2 text-xs text-[var(--dim)]",
                children: [
                  "Downside printed above, before you commit. You now: ATK ",
                  v.atk,
                  " · ",
                  v.hp,
                  "/",
                  v.maxHp,
                  " HP · crit ",
                  v.crit,
                  "% · guard −",
                  v.guard,
                  "%",
                ],
              }),
            r("div", {
              className: "mt-4",
              children: r(Y, {
                onClick: () => acquire(l.index),
                children: "Take " + u.name.replace(/^(Learn|Take) /, ""),
              }),
            }),
          ],
        });
      }
      if (l.kind === "node" && v) {
        let u = v.encounters[l.i];
        if (!u) return null;
        let g = v.routeLayers?.[l.i];
        return h("div", {
          children: [
            h("p", {
              className: "flex items-center gap-2",
              children: [
                r(W, { name: uc[u.kind] ?? "eye", size: 22, color: "#22d3ee" }),
                h("span", {
                  className: "font-display text-xl font-black",
                  children: [l.i + 1, " · ", xn[u.kind], u.flooded ? " · Flooded" : ""],
                }),
              ],
            }),
            r("p", { className: "mt-2 text-sm text-[var(--dim)]", children: dc(u, v) }),
            g &&
              g.length > 1 &&
              l.i >= v.index &&
              h("p", {
                className: "mt-2 text-xs text-[#7d88b3]",
                children: [
                  "Route choice here: ",
                  g.map((m) => xn[m.kind]).join(" / "),
                  ". Stakes are printed on the choice itself.",
                ],
              }),
            h("p", {
              className: "mt-2 text-xs text-[#7d88b3]",
              children: ["Tide ", v.tide ?? v.index, " · Debt ", v.debt, " (thresholds ", It(v).join("/"), ")"],
            }),
          ],
        });
      }
      if (l.kind === "bond" && v) {
        let u = ie(v.echoId),
          g = ye(v);
        return h("div", {
          children: [
            h("div", {
              className: "relative -mx-5 -mt-5 mb-3",
              children: [
                r(Te, { art: u.art, accent: u.accent, ambient: !0, label: u.name, className: "h-36 w-full" }),
                r("div", {
                  className: "pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12162a] to-transparent",
                }),
                r("h3", {
                  className: "font-display absolute bottom-2 left-5 text-2xl font-black text-white",
                  style: { textShadow: "0 2px 10px #000" },
                  children: u.name,
                }),
              ],
            }),
            h("p", {
              className: "flex flex-wrap gap-1.5",
              children: [
                r(fe, {
                  color: v.severed ? "#f0428f" : "#22d3ee",
                  children: v.severed ? "SEVERED" : `BOND TIER ${g}`,
                }),
                h(fe, {
                  children: [
                    v.bondXP ?? 0,
                    " XP",
                    g < 3 ? ` · tier ${g + 1} at ${g === 1 ? 6 : 14}` : " · Signature ready",
                  ],
                }),
                h(fe, { color: "#ffd27a", children: ["Defiances ", v.defiances ?? 0, "/3"] }),
                v.trueSignature && r(fe, { color: "#2ee6a8", children: "TRUE SIGNATURE" }),
              ],
            }),
            h("div", {
              className: "mt-3 space-y-2 text-sm leading-relaxed",
              children: [
                h("p", {
                  className: "rounded-xl bg-cyan-400/10 p-3 ring-1 ring-cyan-400/30",
                  children: [r("b", { children: "Now:" }), " ", v.severed ? u.severed : g >= 2 ? u.tier2 : u.rule],
                }),
                g < 2 &&
                  !v.severed &&
                  h("p", {
                    className: "text-[var(--dim)]",
                    children: [r("b", { className: "text-[var(--text)]", children: "Tier 2:" }), " ", u.tier2],
                  }),
                !v.severed &&
                  h("p", {
                    className: "text-[var(--dim)]",
                    children: [
                      r("b", { className: "text-[var(--text)]", children: "Tier 3 Signature:" }),
                      " ",
                      u.signature,
                    ],
                  }),
                r("p", { className: "text-[var(--dim)]", children: u.favors }),
                h("p", {
                  className: "text-xs text-[#7d88b3]",
                  children: [rc(v).note, " Bond XP: favored choices +3, fight wins +2 (elite/gate/boss +3)."],
                }),
                v.legacy &&
                  h("p", {
                    className: "rounded-xl bg-[#f2b544]/10 p-3 text-xs ring-1 ring-[#f2b544]/40",
                    children: [
                      "Legacy Echo: ",
                      ce(v.legacy.charId).name,
                      " + ",
                      u.name,
                      ", carrying ",
                      ne(v.legacy.skillId).name,
                      ". “",
                      v.legacy.deathLine,
                      "”",
                    ],
                  }),
              ],
            }),
          ],
        });
      }
      if (l.kind === "keepsake") {
        let u = bn(l.id);
        if (!u) return null;
        return h("div", {
          children: [
            h("p", {
              className: "flex items-center gap-2",
              children: [
                r(W, { name: "heart", size: 22, color: "#ffd27a" }),
                r("span", { className: "font-display text-xl font-black", children: u.name }),
              ],
            }),
            r("p", { className: "mt-1", children: r(fe, { color: "#ffd27a", children: "KEEPSAKE OF THE DEAD" }) }),
            r("p", {
              className: "mt-3 rounded-xl bg-[#f2b544]/10 p-3 text-sm font-semibold ring-1 ring-[#f2b544]/35",
              children: u.desc,
            }),
            u.drawback &&
              h("p", {
                className: "mt-2 rounded-xl bg-[#f0428f]/10 p-3 text-sm font-semibold ring-1 ring-[#f0428f]/35",
                children: ["Drawback: ", u.drawback],
              }),
          ],
        });
      }
      if (l.kind === "sell" && v) {
        let u = ne(l.id),
          g = Ho(v, l.id),
          m = ce(v.charId).skills.includes(l.id);
        return h("div", {
          children: [
            h("h3", { className: "font-display text-2xl font-black", children: ["Sell ", u.name, "?"] }),
            h("p", {
              className: "mt-1 flex flex-wrap gap-1",
              children: [
                r(fe, { color: "#2ee6a8", children: u.family }),
                h(fe, { color: "#f2b544", children: [g, " scrip"] }),
                h(fe, { children: [ic(u), " memory · market ×", (v.market?.[ic(u)] ?? 1).toFixed(2)] }),
                h(fe, { children: ["used ", v.skillUses?.[l.id] ?? 0, "× — well-worn fetches more"] }),
              ],
            }),
            h("p", {
              className: "mt-3 text-sm leading-relaxed text-[var(--dim)]",
              children: [
                "Permanent for this run. Collectors will fight with ",
                u.name,
                " — printed here, true out there.",
                m ? " This is a starting skill your echo favors: selling it counts as defiance." : "",
              ],
            }),
            h("div", {
              className: "mt-4 space-y-2",
              children: [
                h(Y, {
                  tone: "amber",
                  onClick: () => {
                    (b([]),
                      J((T) => {
                        if (!T.run) return;
                        let C = sc(T.run, l.id, !1);
                        if (m && !T.run.severed) oc(T.run);
                        p(C);
                      }),
                      V("coin"));
                  },
                  children: ["Sell for ", g, " scrip"],
                }),
                r(Y, {
                  tone: "ghost",
                  disabled: v.debt <= 0,
                  sub: v.debt > 0 ? `Relieves up to ${g} of your ${v.debt} debt.` : "No debt to relieve.",
                  onClick: () => {
                    (b([]),
                      J((T) => {
                        if (!T.run) return;
                        let C = sc(T.run, l.id, !0);
                        if (m && !T.run.severed) oc(T.run);
                        p(C);
                      }),
                      V("coin"));
                  },
                  children: "Sell for debt relief",
                }),
              ],
            }),
          ],
        });
      }
      if (l.kind === "office-buy") {
        let u = ns.find((U) => U.id === l.id);
        if (!u) return null;
        let g = ni(F, u.id),
          m = F.echoes >= u.cost,
          T = u.kind === "self" ? ce(u.refId).art : u.kind === "echo" ? ie(u.refId).art : "archive",
          C = u.kind === "self" ? ce(u.refId).accent : u.kind === "echo" ? ie(u.refId).accent : "#22d3ee",
          I =
            u.kind === "self"
              ? `${ce(u.refId).name} joins the selves you can start a run as.`
              : u.kind === "echo"
                ? `${ie(u.refId).name} joins the echoes you can bond on a new run.`
                : `${ne(u.refId).name} joins the reward and shop pools.`;
        return h("div", {
          children: [
            h("div", {
              className: "relative -mx-5 -mt-5 mb-3",
              children: [
                r(Te, { art: T, accent: C, ambient: !0, label: u.name, className: "h-32 w-full" }),
                r("div", {
                  className: "pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12162a] to-transparent",
                }),
                r("h3", {
                  className: "font-display absolute bottom-2 left-5 text-2xl font-black text-white",
                  style: { textShadow: "0 2px 10px #000" },
                  children: u.name,
                }),
              ],
            }),
            h("p", {
              className: "flex flex-wrap gap-1.5",
              children: [
                h(fe, { color: "#f2b544", children: [u.cost, " echoes"] }),
                h(fe, {
                  color: "#22d3ee",
                  children: ["Echoes ", F.echoes, " → ", Math.max(0, F.echoes - u.cost)],
                }),
                g && r(fe, { color: "#2ee6a8", children: "ALREADY UNLOCKED" }),
              ],
            }),
            r("p", { className: "mt-3 text-sm leading-relaxed text-[var(--dim)]", children: u.desc }),
            h("p", {
              className: "mt-2 rounded-xl bg-cyan-400/10 p-3 text-sm font-semibold ring-1 ring-cyan-400/30",
              children: ["Unlocks: ", I, " Options, not stats — permanent, and echoes are never sold back."],
            }),
            h("div", {
              className: "mt-4 space-y-2",
              children: [
                h(Y, {
                  tone: "amber",
                  disabled: g || !m,
                  sub: g
                    ? "Already yours."
                    : m
                      ? `Echoes after: ${F.echoes - u.cost}.`
                      : `Need ${u.cost - F.echoes} more echoes.`,
                  onClick: () => {
                    (b([]),
                      J((U) => {
                        if (U.meta.echoes < u.cost || ni(U.meta, u.id)) return;
                        ((U.meta.echoes -= u.cost),
                          (U.meta.officeUnlocks = [...(U.meta.officeUnlocks ?? []), u.id]));
                      }),
                      V("keepsake"),
                      p(`${u.name} unlocked. Options, not stats — Vey insists.`));
                  },
                  children: ["Unlock for ", u.cost, " echoes"],
                }),
                h(Y, {
                  tone: "ghost",
                  autoFocus: !0,
                  onClick: rs,
                  children: ["Cancel — keep my ", F.echoes, " echoes"],
                }),
              ],
            }),
          ],
        });
      }
      if (l.kind === "loan" && v) {
        let u = 40;
        if (ee.story || v.difficulty === "story") u = Math.ceil(u / 2);
        if (v.charId === "silas") u = Math.floor(u * 0.75);
        if ((v.tideLevel ?? 0) >= 4) u = Math.ceil(u * 1.25);
        let g = v.debt + u,
          m = It(v),
          T = v.debtThresholds ?? [],
          C = m.map((U, L) => ({ t: U, i: L })).filter(({ t: U }) => v.debt < U && g >= U && !T.includes(U)),
          I = (U, L) =>
            U === 0
              ? `This crosses the ${L} threshold and a Collector will be dispatched.`
              : U === 1
                ? `This crosses the ${L} threshold: a Collector will be dispatched and shop prices rise +20% until you pay down.`
                : `This crosses the ${L} threshold: foreclosure — they will take a memory unless you pay.`;
        return h("div", {
          children: [
            r("h3", { className: "font-display text-2xl font-black", children: "Emergency loan?" }),
            h("p", {
              className: "mt-1 flex flex-wrap gap-1.5",
              children: [
                r(fe, { color: "#2ee6a8", children: "+100 scrip" }),
                h(fe, { color: "#f0428f", children: ["+40 Debt", u !== 40 ? ` (yours: +${u})` : ""] }),
                r(fe, { children: "Once per run" }),
              ],
            }),
            h("p", {
              className:
                "mt-3 rounded-xl bg-[#f0428f]/10 p-3 text-sm font-semibold leading-relaxed ring-1 ring-[#f0428f]/35",
              children: [
                "Scrip ",
                v.scrip,
                " → ",
                v.scrip + 100,
                ". Debt ",
                v.debt,
                " → ",
                g,
                " (thresholds ",
                m.join("/"),
                ").",
                " ",
                C.length
                  ? C.map(({ t: U, i: L }) => I(L, U)).join(" ")
                  : `No new Debt threshold is crossed${g >= m[0] ? " — that threshold already triggered earlier this run" : ""}.`,
              ],
            }),
            r("p", {
              className: "mt-2 text-xs leading-relaxed text-[var(--dim)]",
              children:
                "Vey prints it plain: borrow once, owe until you pay down at a shop or Dry Dock (2 scrip per point).",
            }),
            h("div", {
              className: "mt-4 space-y-2",
              children: [
                r(Y, {
                  tone: "magenta",
                  disabled: !!v.loanTaken,
                  sub: v.loanTaken ? "Already taken this run." : `Debt after: ${g}.`,
                  onClick: () => {
                    (b([]),
                      V("debtbell"),
                      J((U) => {
                        if (!U.run || U.run.loanTaken) return;
                        ((U.run.scrip += 100), (U.run.loanTaken = !0));
                        let L = lc(U.run, 40, U.settings);
                        p(`+100 scrip. ${L || `Debt +${u}.`}`);
                      }));
                  },
                  children: "Take the loan · +100 scrip, +40 Debt",
                }),
                h(Y, {
                  tone: "ghost",
                  autoFocus: !0,
                  onClick: rs,
                  children: ["Cancel — keep my Debt at ", v.debt],
                }),
              ],
            }),
          ],
        });
      }
      if (l.kind === "log" && v?.combat)
        return h("div", {
          children: [
            r("h3", { className: "font-display text-xl font-black", children: "Combat log" }),
            (turnReport || v.combat.callout) && h("div", { className: "nr-log-head", children: [
              turnReport && r("b", { children: turnReport }),
              v.combat.callout && r("p", { children: v.combat.callout }),
            ] }),
            r("div", {
              className: "mt-3 space-y-2",
              children: v.combat.log.map((u, g) =>
                r(
                  "p",
                  {
                    className: `font-prose text-sm leading-relaxed ${g === (v.combat?.log.length ?? 0) - 1 ? "" : "text-[#7d88b3]"}`,
                    children: u,
                  },
                  g,
                ),
              ),
            }),
          ],
        });
      if (l.kind === "menu" && v)
        return h("div", {
          children: [
            h("h3", {
              className: "font-display text-xl font-black",
              children: [v.act === 3 ? "The Rainline" : v.act === 2 ? "The Sunken Exchange" : "The Drowned Market", " · Act ", v.act ?? 1],
            }),
            r("div", {
              className: "mt-2",
              children: ta(
                "menu",
                "Your run, in one sheet",
                "The district track, every skill and mod with full math, the unlock ladder, settings — and Broker's Privilege, the built-in cheat toggle. Tap any node to see what is coming.",
              ),
            }),
            r("div", {
              className: "mt-3 grid grid-cols-6 justify-items-center gap-2",
              children: v.encounters.map((u, g) =>
                h(
                  "button",
                  {
                    type: "button",
                    "aria-label": `Encounter ${g + 1}: ${u.rail ? dc(u, v) : xn[u.kind]}`,
                    onClick: () => oe({ kind: "node", i: g }),
                    className: `press relative flex h-11 w-11 flex-col items-center justify-center rounded-full ring-1 ${g === v.index ? "bg-cyan-400/30 ring-cyan-300" : g < v.index ? "bg-[#1d2340] ring-cyan-400/40" : u.kind === "boss" || u.kind === "mini" ? "bg-[#2a1224] ring-[#f0428f]/60" : "bg-[#0d1128] ring-white/15"}`,
                    children: [
                      r(W, {
                        name: uc[u.kind] ?? "eye",
                        size: 16,
                        color:
                          g <= v.index
                            ? "#67e8f9"
                            : u.kind === "boss" || u.kind === "mini"
                              ? "#f0428f"
                              : "#5b6694",
                      }),
                      r("span", {
                        className: "text-[8px] font-black leading-none text-[var(--dim)]",
                        children: g + 1,
                      }),
                    ],
                  },
                  g,
                ),
              ),
            }),
            h("p", {
              className: "mt-3 text-sm text-[var(--dim)]",
              children: [
                ce(v.charId).name,
                " + ",
                ie(v.echoId).name,
                " · ATK ",
                v.atk,
                " · crit ",
                v.crit,
                "% · guard −",
                v.guard,
                "% · scrip ",
                v.scrip,
                " · tokens ",
                v.tokens,
                " · echoes earned ", v.echoesEarned,
                " · debt ", v.debt, " (thresholds ", It(v).join("/"), ")",
                " · Tide ",
                v.tide ?? v.index,
                " · seed ",
                v.seed,
              ],
            }),
            h("button", {
              type: "button",
              onClick: () => oe({ kind: "bond" }),
              className:
                "press mt-1.5 w-full rounded-xl bg-cyan-400/10 px-3 py-2 text-left text-xs leading-relaxed text-cyan-100 ring-1 ring-cyan-400/35",
              children: [
                h("b", { children: [v.severed ? "SEVERED" : `Bond tier ${ye(v)}`, " · ", v.bondXP ?? 0, " XP."] }),
                " ",
                v.severed ? ie(v.echoId).severed : ye(v) >= 2 ? ie(v.echoId).tier2 : ie(v.echoId).rule,
                r("span", { className: "font-bold text-cyan-300", children: " Details ›" }),
              ],
            }),
            (v.resonances?.length ?? 0) > 0 &&
              h("p", {
                className: "mt-1.5 text-xs leading-relaxed text-[#5ff2c0]",
                children: ["Resonances: ", (v.resonances ?? []).map((u) => zh(u)?.name).join(", ")],
              }),
            (v.keepsakes?.length ?? 0) > 0 &&
              r("div", {
                className: "mt-2 flex flex-wrap gap-1.5",
                children: (v.keepsakes ?? []).map((u) =>
                  r(
                    "button",
                    {
                      type: "button",
                      onClick: () => oe({ kind: "keepsake", id: u }),
                      className:
                        "press inline-flex min-h-11 items-center rounded-full bg-[#f2b544]/12 px-4 py-2 text-xs font-bold text-[#ffd27a] ring-1 ring-[#f2b544]/45",
                      children: bn(u)?.name,
                    },
                    u,
                  ),
                ),
              }),
            h("div", {
              className: "mt-3 grid grid-cols-3 gap-2 text-center text-xs font-bold",
              children: [
                h("span", {
                  className: "rounded-xl bg-white/5 p-2 ring-1 ring-[var(--border)]",
                  children: [
                    "Stim ×",
                    v.stims,
                    r("span", { className: "block text-[9px] text-[var(--dim)]", children: "IN FIGHT" }),
                  ],
                }),
                h("button", {
                  type: "button",
                  disabled: v.finished || (v.patches ?? 0) === 0 || !!v.combat || v.hp >= v.maxHp,
                  onClick: () => {
                    (J((u) => {
                      if (!u.run) return;
                      ((u.run.patches = (u.run.patches ?? 0) - 1),
                        (u.run.hp = Math.min(u.run.maxHp, u.run.hp + 20)));
                    }),
                      V("heal"),
                      p("Patch applied: +20 HP."));
                  },
                  className: "press rounded-xl bg-white/5 p-2 ring-1 ring-[var(--border)] disabled:opacity-40",
                  children: [
                    "Patch ×",
                    v.patches ?? 0,
                    r("span", {
                      className: "block text-[9px] text-[var(--dim)]",
                      children: v.combat ? "OUT OF COMBAT" : "USE · +20 HP",
                    }),
                  ],
                }),
                h("span", {
                  className: "rounded-xl bg-white/5 p-2 ring-1 ring-[var(--border)]",
                  children: [
                    v.rail ? "Fuses ×" : "Smoke ×",
                    v.rail ? v.rail.fuses : v.smokes ?? 0,
                    r("span", { className: "block text-[9px] text-[var(--dim)]", children: v.rail ? "CANCEL ONE MOVE" : "FLEE NON-BOSS" }),
                  ],
                }),
              ],
            }),
            r("p", {
              className: "mt-3 text-[10px] font-black tracking-widest text-[var(--dim)]",
              children: "SKILLS — TAP FOR FULL MATH",
            }),
            h("div", {
              className: "mt-1.5 flex flex-wrap gap-1.5",
              children: [
                v.skills.map((u) =>
                  r(
                    "button",
                    {
                      type: "button",
                      onClick: () => oe({ kind: "skill", id: u }),
                      className:
                        "press inline-flex min-h-11 items-center rounded-full bg-cyan-400/12 px-4 py-2 text-xs font-bold text-cyan-200 ring-1 ring-cyan-400/40",
                      children: ne(u).name,
                    },
                    u,
                  ),
                ),
                v.mods.map((u) =>
                  r(
                    "button",
                    {
                      type: "button",
                      onClick: () => oe({ kind: "mod", id: u }),
                      className:
                        "press inline-flex min-h-11 items-center rounded-full bg-[#f0428f]/12 px-4 py-2 text-xs font-bold text-[#ff6cab] ring-1 ring-[#f0428f]/40",
                      children: ma(u).name,
                    },
                    u,
                  ),
                ),
              ],
            }),
            h("div", {
              className: "mt-4 grid grid-cols-2 gap-2",
              children: [
                r(Y, { tone: "amber", onClick: () => oe({ kind: "privilege" }), children: "Broker's Privilege" }),
                r(Y, { tone: "ghost", onClick: () => oe({ kind: "glossary" }), children: "Glossary" }),
                r(Y, { tone: "ghost", onClick: () => oe({ kind: "ladder" }), children: "Unlock ladder" }),
                r(Y, { tone: "ghost", onClick: yf, children: "Settings" }),
              ],
            }),
            r("div", {
              className: "mt-2",
              children: r(Y, {
                tone: "ghost",
                sub: preview ? "Practice has no autosave." : saveWarning || "Your run is saved exactly here.",
                onClick: () => {
                  (b([]), i("home"));
                },
                children: "Title screen",
              }),
            }),
          ],
        });
      if (l.kind === "privilege")
        return h("div", {
          children: [
            r("p", { className: "font-display text-lg font-bold text-[#ffd27a]", children: "Broker's Privilege" }),
            r("div", {
              className: "mt-2",
              children: ta(
                "privilege",
                "Broker's Privilege",
                "This is the cheat toggle — yours, built in, reversible. Nothing here costs real money and nothing ever will; the run summary simply notes that you used it.",
              ),
            }),
            r("p", {
              className: "mt-1 text-sm text-[var(--dim)]",
              children:
                "The cheat toggle, built in and clearly labeled. Off by default, instant, reversible — and the run summary will say you used it. No ads, no premium currency, ever.",
            }),
            h("div", {
              className: "mt-4 space-y-2",
              children: [
                r(Y, {
                  tone: "amber",
                  disabled: !v,
                  sub: v ? "Instant. Marks this run as privileged." : "Start a run first.",
                  onClick: () => {
                    (J((u) => {
                      if (u.run) ((u.run.scrip += 500), (u.run.cheated = !0));
                    }),
                      V("coin"),
                      p("+500 scrip. The ledger looks the other way."));
                  },
                  children: "+500 scrip now",
                }),
                r(wn, {
                  label: "Free shop rerolls",
                  sub: "Madame Vey restocks on demand, free of charge.",
                  value: ee.freeRerolls,
                  onChange: (u) =>
                    J((g) => {
                      if (((g.settings.freeRerolls = u), u && g.run)) g.run.cheated = !0;
                    }),
                }),
                r(wn, {
                  label: "Story Mode",
                  sub: "Enemy damage −60%, all healing doubled. For the prose, not the punishment.",
                  value: ee.story,
                  onChange: (u) =>
                    J((g) => {
                      if (((g.settings.story = u), u && g.run)) g.run.cheated = !0;
                    }),
                }),
              ],
            }),
          ],
        });
      if (l.kind === "ladder") {
        let u = F.lifetimeEchoes ?? F.echoes,
          g = _o(F);
        return h("div", {
          children: [
            r("h3", { className: "font-display text-xl font-black", children: "The unlock ladder" }),
            h("p", {
              className: "mt-1 text-sm text-[var(--dim)]",
              children: [
                "Echoes are permanent and earned by playing — death pays too. You have earned ",
                r("b", { className: "text-cyan-300", children: u }),
                " in total.",
                g ? ` Next: ${g.name} at ${g.cost}.` : " The ladder is climbed.",
              ],
            }),
            r("p", { className: "nr-summary-line", children: [
              F.runs, " runs · ", F.wins, " files closed · ", F.deaths, " early deaths",
              F.railTrips ? ` · Rainline ${F.railWins ?? 0}W / ${F.railDeaths ?? 0}L` : "",
              F.best ? ` · furthest ${F.best}` : "", F.fullClears ? " · Tide Levels open" : "",
            ] }),
            r("div", {
              className: "mt-3 space-y-2",
              children: ec.map((m) => {
                let T = u >= m.cost;
                return h(
                  "div",
                  {
                    className: `rounded-xl p-3 ring-1 ${T ? "bg-cyan-400/10 ring-cyan-400/40" : g?.id === m.id ? "bg-[#f2b544]/10 ring-[#f2b544]/50" : "bg-white/5 ring-[var(--border)]"}`,
                    children: [
                      h("div", {
                        className: "flex items-center justify-between gap-2",
                        children: [
                          r("p", { className: "font-bold", children: m.name }),
                          r(fe, {
                            color: T ? "#2ee6a8" : "#f2b544",
                            children: T ? "UNLOCKED" : `${Math.min(u, m.cost)}/${m.cost} echoes`,
                          }),
                        ],
                      }),
                      r("p", { className: "mt-0.5 text-xs leading-relaxed text-[var(--dim)]", children: m.desc }),
                      !T &&
                        r("div", {
                          className: "mt-2 h-1.5 overflow-hidden rounded-full bg-black/60",
                          children: r("div", {
                            className: "h-full bg-[#f2b544] transition-all",
                            style: { width: `${Math.min(100, (u / m.cost) * 100)}%` },
                          }),
                        }),
                    ],
                  },
                  m.id,
                );
              }),
            }),
            r("p", {
              className: "mt-2 text-xs text-[#7d88b3]",
              children: "Variety, not raw power. The Broker's Office gives this ladder a home in Act 2.",
            }),
          ],
        });
      }
      if (l.kind === "about")
        return h("div", {
          children: [
            r("h3", { className: "font-display text-xl font-black", children: "Neon Requiem" }),
            r("p", { className: "font-prose nr-summary-line", children: "City of Borrowed Lives — memories are legal tender, and the dead are renting." }),
            r("p", {
              className: `font-prose mt-2 ${Pt} text-[var(--dim)]`,
              children:
                "Five living brokers, five dead clients and three districts. Close a file in the Drowned Market, settle with the Sunken Exchange, then follow a ringing telephone onto the Rainline. Paintings, type and sound live on this device. Your saves stay here, too.",
            }),
          ],
        });
      if (l.kind === "bio")
        return h("div", {
          children: [
            h("div", {
              className: "relative -mx-5 -mt-5 mb-3",
              children: [
                r(Te, { art: l.art, accent: l.accent, ambient: !0, label: l.title, className: "h-44 w-full" }),
                r("div", {
                  className: "pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12162a] to-transparent",
                }),
                r("h3", {
                  className: "font-display absolute bottom-2 left-5 text-2xl font-black text-white",
                  style: { textShadow: "0 2px 10px #000" },
                  children: l.title,
                }),
              ],
            }),
            r("p", { className: "font-prose text-sm italic", style: { color: l.accent }, children: l.sub }),
            r("p", { className: `font-prose mt-2 ${Pt} text-[var(--dim)]`, children: l.body }),
          ],
        });
      if (l.kind === "text")
        return h("div", {
          children: [
            r("h3", { className: "font-display text-xl font-black", children: l.title }),
            l.paragraphs.map((u, g) => r(Va, { text: u, className: `mt-3 ${Pt}` }, g)),
          ],
        });
      return null;
    },
    H1 = y.length
      ? (() => {
          let l = y[y.length - 1];
          if (l.kind === "art")
            return h("div", {
              className: "fixed inset-0 z-40 bg-black",
              role: "dialog",
              "aria-label": l.title,
              "aria-modal": true, tabIndex: -1,
              children: [
                r(Te, {
                  art: l.art,
                  accent: l.accent,
                  ambient: false,
                  imgClassName: "nr-full-art",
                  label: l.title,
                  className: "absolute inset-0 h-full w-full",
                }),
                r("div", {
                  className:
                    "pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30",
                }),
                r("p", {
                  className:
                    "font-display absolute bottom-safe-offset-6 left-5 right-24 text-2xl font-black text-white",
                  style: { textShadow: "0 2px 12px #000" },
                  children: l.title,
                }),
                r("button", {
                  type: "button",
                  onClick: rs,
                  "aria-label": "Close painting",
                  className:
                    "press absolute bottom-safe-offset-6 right-4 rounded-xl bg-black/70 px-4 font-bold text-white ring-1 ring-white/40",
                  children: "Close",
                }),
              ],
            });
          return r("div", {
            className: `nr-sheet sheet-${l.kind} fixed inset-0 z-40 flex items-end justify-center bg-black/70`,
            role: "dialog",
            "aria-label": l.kind === "line" ? "Line log" : "Details",
            "aria-modal": true, tabIndex: -1,
            onClick: rs,
            children: h("div", {
              className:
                "anim-sheet flex max-h-[86%] w-full max-w-xl flex-col rounded-t-3xl bg-[#12162a] ring-1 ring-cyan-400/35",
              onClick: (u) => u.stopPropagation(),
              children: [
                r("div", {
                  className: "shrink-0 pt-3",
                  children: r("div", {
                    className: "mx-auto h-1.5 w-12 rounded-full bg-white/25",
                    "aria-hidden": "true",
                  }),
                }),
                r("div", { className: "min-h-0 flex-1 overflow-y-auto px-5 py-3", children: U1(l) }, y.length),
                r("div", {
                  className: "shrink-0 px-5 pb-safe pt-1.5",
                  children: r("button", {
                    type: "button",
                    onClick: rs,
                    className: "press mb-3 w-full rounded-xl bg-white/5 font-bold ring-1 ring-[var(--border)]",
                    children: y.length > 1 ? "Back" : "Close",
                  }),
                }),
              ],
            }),
          });
        })()
      : null;
  function z1(item) {
    if (!v?.shop || item.sold || v.scrip < item.price) return;
    const next = structuredClone(t);
    const sold = next.run.shop.find(x => x.uid === item.uid);
    if (!sold || sold.sold) return;
    const info = offerInfo(v, item, ee);
    Oo(next.run.rngState ?? next.run.seed ?? 1);
    sold.sold = true;
    f1(next.run, sold, next.settings);
    next.run.rngState = Ro();
    a(next);
    V("sold");
    p(info.receipt + " · −" + item.price + " scrip");
  }
  function acquire(index) {
    const item = v?.phase === "reward" && v.rewards?.[index];
    if (!item) return;
    const info = offerInfo(v, item, ee);
    const next = structuredClone(t);
    Oo(next.run.rngState ?? next.run.seed ?? 1);
    d1(next.run, item, next.settings);
    ii(next, 0);
    next.run.rngState = Ro();
    a(next);
    b([]);
    bc(info.unlock ? 17 : 9);
    V("acquire");
    p(info.receipt + (info.unlock ? " · " + info.unlock + " ready" : ""));
  }
  function reroll() {
    if (v.phase !== "reward" || !v.tokens) return;
    V("reroll");
    J(state => {
      state.run.tokens--;
      state.run.rewards = Fh(state.run, state.meta);
    });
  }
  let aa = (l, u, g, m, T = "h-[158px]") =>
      h("div", {
        className: `nr-scene-head relative shrink-0 overflow-hidden ${T} ${ot ? "max-h-[104px]" : ""}`,
        children: [
          r(Te, {
            art: l,
            accent: u,
            ambient: !pa,
            drift: false,
            label: g,
            className: "absolute inset-0 h-full w-full",
          }),
          r("div", {
            className:
              "pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070912] via-transparent to-black/25",
          }),
          r("button", {
            type: "button",
            "aria-label": `Expand painting: ${g}`,
            onClick: () => oe({ kind: "art", art: l, title: g, accent: u }),
            className:
              "press absolute right-3 top-3 flex min-h-11 w-11 items-center justify-center rounded-lg bg-black/55 ring-1 ring-white/30",
            children: r(W, { name: "expand", size: 16, color: "#e6ebfb" }),
          }),
          h("div", {
            className: "pointer-events-none absolute bottom-2 left-4 right-4",
            children: [
              r("p", {
                className: "text-[10px] font-black tracking-[0.28em]",
                style: { color: u, textShadow: "0 1px 8px #000" },
                children: m,
              }),
              r("h2", {
                className: "font-display text-[26px] font-black leading-tight text-white",
                style: { textShadow: "0 2px 14px #000" },
                children: g,
              }),
            ],
          }),
        ],
      }),
    xc = v && v.phase !== "dead" && v.phase !== "victory",
    ticket = canBoard(v),
    takeTram = () => {
      const next = structuredClone(t);
      if (!board(next)) return;
      V("rail-board");
      a(next);
      b([]);
      i("game");
    },
    cs = _o(F),
    wf = h("div", {
      className: "nr-title anim-scene relative flex h-full flex-col overflow-hidden",
      children: [
        r(Te, {
          art: "rainline",
          accent: "#22d3ee",
          eager: !0,
          ambient: !0,
          drift: !0,
          label: "The elevated Rainline tram above the flooded city",
          className: "absolute inset-0 h-full w-full",
        }),
        r("div", {
          className:
            "pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070912] via-[#070912]/35 to-black/30",
        }),
        h("div", {
          className: "nr-title-panel relative flex min-h-0 flex-1 flex-col px-4 pb-3 pt-safe",
          children: [
            h("div", {
              className: "nr-masthead shrink-0 text-center",
              children: [
                h("h1", { className: "font-display nr-wordmark", "aria-label": "Neon Requiem", children: [
                  r("span", { children: "Neon" }), r("strong", { children: "Requiem" }),
                ] }),
                h("p", { className: "nr-edition", children: [
                  r(Mark, { name: "tide", size: 13 }), "Acts I – III", r(Mark, { name: "tide", size: 13 }),
                ] }),
              ],
            }),
            r("div", { className: "min-h-2 flex-1", "aria-hidden": "true" }),
            h("div", {
              className: "nr-main-menu shrink-0",
              children: [
                ticket && r(Y, { tone: "magenta", onClick: takeTram, children: "Continue to Act III",
                  sub: ce(v.charId).name + " + " + ie(v.echoId).name + " · The last tram is waiting." }),
                v?.act === 3 && v.finished && r(Y, { tone: "cyan", onClick: () => i("game"),
                  children: v.phase === "victory" ? "Revisit your ending" : "Read the last call" }),
                xc && v &&
                  h("button", {
                    type: "button",
                    onClick: () => {
                      (V("confirm"), i("game"));
                    },
                    className: "press nr-resume",
                    children: [
                      r(Te, { art: ce(v.charId).art, label: "", className: "nr-resume-art" }),
                      h("span", { children: [
                        r("b", { className: "font-display", children: "Continue run" }),
                        r("span", { children: ce(v.charId).name.split(" ")[0] + " + " + ie(v.echoId).name.split(" ")[0] + "  ·  " + Lo(v) }),
                        r("small", { children: `${v.hp}/${v.maxHp} HP · ${v.scrip} scrip · ${xn[v.encounters[v.index]?.kind ?? "combat"]}` }),
                      ] }),
                      r("span", { "aria-hidden": true, children: "›" }),
                    ],
                  }),
                E
                  ? h("div", {
                      className: "anim-fade rounded-xl bg-[#1a0d1c]/97 p-3.5 ring-1 ring-[#f0428f]/60",
                      children: [
                        r("p", { className: "font-bold", children: ticket ? "Leave the last tram behind?" : "Abandon the current run?" }),
                        r("p", {
                          className: "mt-0.5 text-xs text-[var(--dim)]",
                          children: "Banked echoes stay yours. Starting over replaces the current run.",
                        }),
                        h("div", {
                          className: "mt-2.5 grid grid-cols-2 gap-2",
                          children: [
                            r(Y, {
                              tone: "magenta",
                              onClick: () => {
                                (O(!1), i("self"));
                              },
                              children: "Yes, new run",
                            }),
                            r(Y, { tone: "ghost", onClick: () => O(!1), children: "Keep playing" }),
                          ],
                        }),
                      ],
                    })
                  : r(Y, {
                      tone: xc || ticket || v?.rail ? "ghost" : "magenta",
                      onClick: () => {
                        if ((V("tap"), xc || ticket)) O(!0);
                        else i("self");
                      },
                      children: "New run",
                    }),
                !preview && !ticket && !v?.rail && r("a", { className: "practice-link press", href: "?preview=rainline",
                  children: "Try Act III   ·   Practice without saving   ›" }),
                h("div", { className: "nr-records", children: [
                  h("button", { type: "button", className: "press", onClick: () => oe({ kind: "ladder" }), children: [
                    r(Mark, { name: "tide", size: 21 }),
                    h("span", { children: [
                      r("b", { children: "Ladder" }),
                      r("small", { children: cs ? `${F.lifetimeEchoes ?? F.echoes} / ${cs.cost} echoes` : "Complete" }),
                    ] }),
                  ] }),
                  h("button", { type: "button", className: "press", onClick: () => { V("confirm"); i("office"); }, children: [
                    r(Mark, { name: "Ledger", size: 21 }),
                    h("span", { children: [
                      r("b", { children: "Broker's Office" }),
                      r("small", { children: F.echoes + " to spend" }),
                    ] }),
                  ] }),
                ] }),
                h("nav", {
                  className: "nr-submenu", "aria-label": "Game menu",
                  children: [
                    r(Y, { tone: "ghost", onClick: bf, children: "How" }),
                    h(Y, {
                      tone: "ghost",
                      onClick: () => i("lore"),
                      children: ["Lore", F.lore.length ? ` ${F.lore.length}` : ""],
                    }),
                    r(Y, { tone: "ghost", onClick: yf, children: "Settings" }),
                    r(Y, { tone: "ghost", onClick: () => oe({ kind: "about" }), children: "About" }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    }),
    cast = n === "self" || n === "echo" ? r(Cast, {
      stage: n, meta: F, settings: ee, selfIndex: w, echoIndex: x, pickSelf: k, pickEcho: S,
      start: wc, open: oe, go: i, play: V, Icon: W, Action: Y,
    }) : null,
    j1 = h("div", {
      className: "anim-scene flex h-full flex-col overflow-hidden",
      children: [
        aa("office", "#f2b544", "The Broker's Office", "BETWEEN RUNS · DEATH IS CONTENT HERE", "h-[128px]"),
        h("div", {
          className: "shrink-0 px-4 pt-2",
          children: [
            ta(
              "office",
              "The Broker's Office",
              "Three stations: Madame Vey spends your echoes on options (new selves, echoes, pool skills — never raw stats), Tam keeps the codex your deaths unlock, and the Wall remembers every closed account.",
            ),
            r("div", {
              className: "mt-2 grid grid-cols-3 gap-1.5",
              role: "tablist",
              "aria-label": "Office stations",
              children: [
                ["vey", "Madame Vey"],
                ["tam", "Tam's Codex"],
                ["wall", "The Wall"],
              ].map(([l, u]) =>
                r(
                  "button",
                  {
                    type: "button",
                    role: "tab",
                    "aria-selected": is === l,
                    onClick: () => {
                      (O1(l), V("flip"));
                    },
                    className: `press rounded-xl text-sm font-black ${is === l ? "bg-[#f2b544] text-[#241a04]" : "bg-white/5 text-[var(--dim)] ring-1 ring-[var(--border)]"}`,
                    children: u,
                  },
                  l,
                ),
              ),
            }),
            h("p", {
              className: "mt-1.5 flex items-center gap-1.5 text-sm font-bold text-cyan-200",
              children: [
                r(W, { name: "vial", size: 15, color: "#22d3ee" }),
                " ",
                F.echoes,
                " echoes to spend",
                h("span", {
                  className: "text-xs font-semibold text-[#7d88b3]",
                  children: ["· ", F.lifetimeEchoes ?? F.echoes, " earned lifetime (ladder)"],
                }),
              ],
            }),
          ],
        }),
        h("div", {
          className: "min-h-0 flex-1 space-y-2 overflow-y-auto px-4 py-2.5",
          children: [
            is === "vey" &&
              ns.map((l) => {
                let u = ni(F, l.id),
                  g = F.echoes >= l.cost,
                  m = l.kind === "self" ? ce(l.refId).art : l.kind === "echo" ? ie(l.refId).art : "archive",
                  T = l.kind === "self" ? ce(l.refId).accent : l.kind === "echo" ? ie(l.refId).accent : "#22d3ee";
                return h(
                  "div",
                  {
                    className:
                      "anim-card flex overflow-hidden rounded-2xl bg-[#12162a] ring-1 ring-[var(--border)]",
                    children: [
                      r(Te, {
                        art: m,
                        accent: T,
                        label: "",
                        className: "w-[72px] shrink-0",
                        imgClassName: u ? "" : "saturate-[0.5]",
                      }),
                      h("div", {
                        className: "min-w-0 flex-1 p-3",
                        children: [
                          h("p", {
                            className: "flex items-center justify-between gap-2",
                            children: [
                              r("span", {
                                className: "font-display text-[15px] font-black leading-tight",
                                children: l.name,
                              }),
                              r(fe, {
                                color: u ? "#2ee6a8" : "#f2b544",
                                children: u ? "UNLOCKED" : `${l.cost} echoes`,
                              }),
                            ],
                          }),
                          r("p", { className: "mt-0.5 text-xs leading-snug text-[var(--dim)]", children: l.desc }),
                          !u &&
                            r("button", {
                              type: "button",
                              disabled: !g,
                              "aria-label": `Buy ${l.name} for ${l.cost} echoes. Opens a confirmation first.`,
                              onClick: () => {
                                (V("tap"), oe({ kind: "office-buy", id: l.id }));
                              },
                              className:
                                "press mt-2 min-h-11 rounded-lg bg-[#f2b544] px-4 py-2 text-sm font-black text-[#241a04] disabled:opacity-40",
                              children: g ? `Buy · ${l.cost} echoes` : `Need ${l.cost - F.echoes} more echoes`,
                            }),
                        ],
                      }),
                    ],
                  },
                  l.id,
                );
              }),
            is === "tam" &&
              y1.map((l) => {
                let u = (F.codex ?? []).includes(l.id);
                return h(
                  "div",
                  {
                    className: `rounded-2xl p-3.5 ring-1 ${u ? "bg-[#10142c] ring-cyan-400/30" : "bg-white/5 ring-[var(--border)]"}`,
                    children: [
                      h("p", {
                        className: "flex items-center justify-between gap-2",
                        children: [
                          r("span", {
                            className: "font-display font-black",
                            children: u ? l.title : "— unfiled —",
                          }),
                          r(fe, { color: u ? "#2ee6a8" : "#7d88b3", children: u ? "REMEMBERED" : l.how }),
                        ],
                      }),
                      u &&
                        r("p", {
                          className: "font-prose mt-1 text-sm italic leading-snug text-[#c6cee9]",
                          children: l.line,
                        }),
                    ],
                  },
                  l.id,
                );
              }),
            is === "wall" &&
              h(nt, {
                children: [
                  (F.legacyEchoes?.length ?? 0) > 0 &&
                    h("div", {
                      className: "rounded-2xl bg-[#f2b544]/10 p-3.5 ring-1 ring-[#f2b544]/40",
                      children: [
                        r("p", {
                          className: "font-display font-black text-[#ffd27a]",
                          children: "Legacy Echoes — bondable ghosts",
                        }),
                        (F.legacyEchoes ?? []).map((l) =>
                          h(
                            "p",
                            {
                              className: "mt-1.5 text-xs leading-snug text-[var(--dim)]",
                              children: [
                                h("b", {
                                  className: "text-[var(--text)]",
                                  children: [ce(l.charId).name, " + ", ie(l.echoId).name],
                                }),
                                " · carries ",
                                ne(l.skillId).name,
                                " · died in Act ",
                                l.act,
                                ". “",
                                l.deathLine,
                                "”",
                              ],
                            },
                            l.id,
                          ),
                        ),
                        r("p", {
                          className: "mt-1.5 text-[11px] text-[#7d88b3]",
                          children: "Find them at the end of the echo carousel on a new run.",
                        }),
                      ],
                    }),
                  (F.memorials?.length ?? 0) === 0
                    ? r("p", {
                        className: "font-prose text-[var(--dim)]",
                        children:
                          "The wall is empty. Finish a run — either way — and the office will remember it here.",
                      })
                    : (F.memorials ?? []).map((l, u) =>
                        h(
                          "div",
                          {
                            className: "flex overflow-hidden rounded-2xl bg-[#12162a] ring-1 ring-[var(--border)]",
                            children: [
                              r(Te, {
                                art: ce(l.charId).art,
                                accent: ce(l.charId).accent,
                                label: "",
                                className: "w-[64px] shrink-0",
                                imgClassName: l.won ? "" : "saturate-[0.45]",
                              }),
                              h("div", {
                                className: "min-w-0 flex-1 p-3",
                                children: [
                                  h("p", {
                                    className: "flex items-center justify-between gap-2",
                                    children: [
                                      h("span", {
                                        className: "font-display text-[15px] font-black leading-tight",
                                        children: [
                                          ce(l.charId).name.split(" ")[0],
                                          " + ",
                                          ie(l.echoId).name.split(" ")[0],
                                        ],
                                      }),
                                      r(fe, {
                                        color: l.won ? "#2ee6a8" : "#f0428f",
                                        children: l.won ? "PAID IN FULL" : `ACT ${l.act} · ${l.reached}`,
                                      }),
                                    ],
                                  }),
                                  h("p", {
                                    className: "font-prose mt-0.5 text-[13px] italic leading-snug text-[#c6cee9]",
                                    children: ["“", l.deathLine, "”"],
                                  }),
                                  h("p", {
                                    className: "mt-0.5 text-[11px] text-[#7d88b3]",
                                    children: [
                                      "Bond tier ",
                                      l.bondTier,
                                      l.keepsakes.length
                                        ? ` · Keepsakes: ${l.keepsakes.map((g) => bn(g)?.name).join(", ")}`
                                        : "",
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          },
                          u,
                        ),
                      ),
                ],
              }),
          ],
        }),
        r("div", {
          className: "shrink-0 px-4 pb-3 pt-1.5",
          children: r(Y, { tone: "ghost", onClick: () => i("home"), children: "Back to the rain" }),
        }),
      ],
    }),
    V1 = h("div", {
      className: "anim-fade mx-auto w-full max-w-2xl space-y-3 px-4 py-4",
      children: [
        h("div", {
          className: "relative overflow-hidden rounded-2xl ring-1 ring-[var(--border)]",
          children: [
            r(Te, {
              art: "archive",
              accent: "#22d3ee",
              ambient: !0,
              label: "The Archive reading room",
              className: "h-36 w-full",
            }),
            r("div", {
              className: "pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070912] to-transparent",
            }),
            r("h2", {
              className: "font-display absolute bottom-3 left-4 text-3xl font-black text-white",
              style: { textShadow: "0 2px 12px #000" },
              children: "How to play",
            }),
          ],
        }),
        [
          [
            "Read, then respond",
            "You move first. The large number shows the enemy blow before shield. Burn applies separately. Tap a basic move or familiar skill to act. Preview lets you compare replies before committing. Supplies, health costs and potentially lethal replies always ask first.",
          ],
          [
            "Energy and Guard",
            "Skills cost energy. You regain one each turn, up to six. Guard cuts the blow and restores extra energy. A kill, stun or phase change can alter the reply. Use the symbol on a skill for its full calculation, or open Log to review the turn.",
          ],
          [
            "Statuses, in the open",
            "Burn bypasses shield. The enemy takes its tick before responding. You take yours after. Weakness cuts damage by 25%. Stun cancels an enemy move, followed by three turns of poise. Tap a status, enemy or map node to inspect it.",
          ],
          [
            "Fair luck",
            "Take one of three spoils or skip for scrip. Rerolling costs a token. After two offers without a skill, the next guarantees one. Two skills of the same family unlock a choice of Resonance.",
          ],
          [
            "Scrip, echoes, debt",
            "Scrip is in-run money; food is a tradeoff, mods print their downside, debt is collected at shops. Echoes are permanent, paid on victory and death alike, and climb a visible unlock ladder. There is no premium currency. There never will be.",
          ],
          [
            "Broker's Privilege",
            "The built-in cheat toggle, in the run menu: +500 scrip, free shop rerolls, or Story Mode. Off by default, instant, reversible, marked on the summary.",
          ],
          [
            "Act 2 systems",
            "Branching routes with printed stakes (elite Collectors guarantee a Keepsake; Dry Docks heal, upgrade, or pay Debt). Skill families build to a Resonance choice at 2 pieces. Debt thresholds dispatch Collectors, raise prices, then foreclose — pay down at shops and Dry Docks. Bond tiers upgrade your echo and unlock a Signature; three defiances Sever it. Intent verbs — Delay, Dull, Redirect, Bait — edit the telegraph itself; bosses resist Delay.",
          ],
          [
            "Act 3 · The Rainline",
            "Beat the Ledger-Keeper, then board the tram with your whole build. Fuses replace Smoke and cancel one move, even a charged heavy. Burn already on you still ticks. At the switchboard, change skill family to strip up to 12 shield. Line log shows your choices. The Exchange payout stays banked.",
          ],
          [
            "The Broker's Office",
            "Between runs: spend echoes on new selves, echoes, and pool skills (options, not stats), read Tam's codex, and visit the Wall of Closed Accounts. A death at Bond tier 2+ in Acts 1 or 2 files a Legacy Echo for the next run, carrying one of its skills. The Rainline records a separate ending or loss after the Exchange has paid out.",
          ],
          [
            "Sound",
            "All procedural — rain, canal water, neon hum, hits and bells, generated in the game with no audio files. Mute is in the HUD; sliders are in Settings. Every sound has a visual twin.",
          ],
        ].map(([l, u]) =>
          h(
            "section",
            {
              className: "rounded-xl bg-[#12162a] p-4 ring-1 ring-[var(--border)]",
              children: [
                r("h3", { className: "font-display font-bold text-cyan-300", children: l }),
                r("p", { className: `font-prose mt-1 ${Pt} text-[var(--dim)]`, children: u }),
              ],
            },
            l,
          ),
        ),
        r(Y, { tone: "ghost", onClick: () => i(ff === "game" && !v ? "home" : ff), children: "Back" }),
      ],
    }),
    Po = (l, u) =>
      h("label", {
        className: "block rounded-xl bg-white/5 px-4 py-2.5 ring-1 ring-[var(--border)]",
        children: [
          h("span", {
            className: "flex justify-between text-sm font-bold",
            children: [
              l,
              h("span", { className: "tabular-nums text-cyan-300", children: [Math.round(ga[u] * 100), "%"] }),
            ],
          }),
          r("input", {
            type: "range",
            min: 0,
            max: 100,
            value: Math.round(ga[u] * 100),
            style: { "--level": Math.round(ga[u] * 100) + "%" },
            "aria-label": `${l} volume`,
            "aria-valuetext": Math.round(ga[u] * 100) + "%",
            className: "mt-1 w-full",
            onChange: (g) =>
              J((m) => {
                m.settings.audio = { ...(m.settings.audio ?? Ka()), [u]: Number(g.target.value) / 100 };
              }),
          }),
        ],
      }),
    Q1 = h("div", {
      className: "nr-settings anim-fade mx-auto w-full max-w-2xl px-4 py-4",
      children: [
        h("header", { children: [
          r("h2", { className: "font-display", children: "Settings" }),
          r(Y, { tone: "ghost", onClick: () => i(s), children: "Back" }),
        ] }),
        r(wn, {
          label: "Large text",
          sub: "Bigger prose, cards, intents, skills and HUD.",
          value: ee.fontLarge,
          onChange: (l) =>
            J((u) => {
              u.settings.fontLarge = l;
            }),
        }),
        r(wn, {
          label: "Reduce motion",
          sub: systemMotionOff ? "Your device already requests reduced motion." : "Instant turns and a written combat log.",
          value: ee.reduceMotion,
          onChange: (l) =>
            J((u) => {
              u.settings.reduceMotion = l;
            }),
        }),
        h("div", {
          className: "rounded-xl bg-white/5 px-4 py-3 ring-1 ring-[var(--border)]",
          children: [
            r("p", { className: "font-bold", children: "Combat speed" }),
            r("p", {
              className: "mt-0.5 text-xs text-[var(--dim)]",
              children: "Scales the beats and the lunges together. Tap the stage mid-turn to skip.",
            }),
            r("div", {
              className: "mt-2 grid grid-cols-3 gap-1.5",
              role: "radiogroup",
              "aria-label": "Combat speed",
              children: ["normal", "fast", "instant"].map((l) =>
                r(
                  "button",
                  {
                    type: "button",
                    role: "radio",
                    "aria-checked": (ee.speed ?? "normal") === l,
                    onClick: () =>
                      J((u) => {
                        ((u.settings.speed = l), (u.settings.fastAnim = l !== "normal"));
                      }),
                    className: `press rounded-lg text-sm font-black capitalize ${(ee.speed ?? "normal") === l ? "bg-cyan-400 text-[#04141a]" : "bg-white/5 text-[var(--dim)] ring-1 ring-[var(--border)]"}`,
                    children: l,
                  },
                  l,
                ),
              ),
            }),
          ],
        }),
        r(wn, {
          label: "Haptics",
          sub: "A 10–30ms tick on hits and crits. Default off.",
          value: !!ee.haptics,
          onChange: (l) =>
            J((u) => {
              u.settings.haptics = l;
            }),
        }),
        r(wn, {
          label: "Combat hints",
              sub: "Show the in-battle tip until the next move.",
          value: !ee.hintsDone,
          onChange: (l) =>
            J((u) => {
              u.settings.hintsDone = !l;
            }),
        }),
            r(wn, {
              label: "Preview moves",
              sub: "Confirm every move. Quick play still checks supplies, HP costs and lethal replies.",
              value: !!ee.previewMoves,
              onChange: value => J(state => { state.settings.previewMoves = value; }),
            }),
            h("div", {
          className: "space-y-2 rounded-2xl bg-[#10142c] p-3 ring-1 ring-cyan-400/25",
          children: [
              r("p", { className: "font-display", children: "Sound" }),
            r(wn, {
              label: "Sound on",
              sub: "Rain, wheel joints, bells and impacts. Starts on first tap.",
              value: ee.sound && !ga.muted,
              onChange: (l) =>
                J((u) => {
                  ((u.settings.sound = !0), (u.settings.audio = { ...(u.settings.audio ?? Ka()), muted: !l }));
                }),
            }),
            Po("Master", "master"),
            Po("Music", "music"),
            Po("Effects", "sfx"),
            Po("Ambience", "ambience"),
            r(wn, {
              label: "Calm audio",
              sub: "Softer hits, no startle. The rain stays.",
              value: ga.calm,
              onChange: (l) =>
                J((u) => {
                  u.settings.audio = { ...(u.settings.audio ?? Ka()), calm: l };
                }),
            }),
            r(Y, {
              tone: "ghost",
              sub: "Always audible, even while sound is off.",
              onClick: () => Mt.test(),
              children: "Test sound",
            }),
            h("details", {
              className: "nr-sounds",
              children: [
                r("summary", { children: "Hear the Rainline and combat" }),
                r("p", { children: !ee.sound || ga.muted || !ga.sfx || !ga.master
                  ? "Turn sound on and raise Master and Effects to listen."
                  : "These use your Effects level. The rolling tram uses Ambience." }),
                r("div", { children: [
                  ["rail-board", "Doors"], ["rail-ring", "Phone"], ["rail-guard", "Fuse"],
                  ["rail-air", "Radio"], ["rail-cut", "Cut wire"], ["rail-patch", "Patch cord"],
                  ["slash", "Attack"], ["crit", "Critical"], ["guard", "Guard"],
                  ["heavy", "Heavy hit"], ["heal", "Heal"], ["acquire", "Reward"],
                ].map(([cue, label]) => r("button", {
                  type: "button", className: "press",
                  disabled: !ee.sound || ga.muted || !ga.sfx || !ga.master,
                  onClick: () => { Mt.unlock(); V(cue); }, children: label,
                }, cue)) }),
              ],
            }),
          ],
        }),
        !preview && h("div", {
          className: "space-y-2 rounded-2xl bg-[#10142c] p-3 ring-1 ring-[var(--border)]",
          children: [
            r("p", { className: "font-display font-bold", children: "Save safety" }),
            r("p", {
              className: "text-xs text-[var(--dim)]",
              children:
                saveWarning || "Autosaves after every settled move. Import NR3 and NR4 codes here. After boarding, export NR5 for this edition. Your original v6 browser save stays separate.",
            }),
            h("div", {
              className: "grid grid-cols-2 gap-2",
              children: [
                r(Y, {
                  tone: "ghost",
                  onClick: () => {
                    (J((l) => {
                      l.backup = JSON.stringify({ ...l, backup: null });
                    }),
                      p("Backup slot written. The chapel keeps a copy."));
                  },
                  children: "Write backup",
                }),
                r(Y, {
                  tone: "ghost",
                  disabled: !t.backup,
                  onClick: () => {
                    try {
                      let l = restore(t.backup);
                      (a({ ...l, backup: t.backup }), p("Backup restored."), i("home"));
                    } catch {
                      p("That backup could not be read.");
                    }
                  },
                  children: "Restore backup",
                }),
              ],
            }),
            r(Y, {
              tone: "ghost",
              onClick: () => {
                const l = exportCode(t);
                (B1(l),
                  navigator.clipboard?.writeText(l).catch(() => {}),
                  p("Export code ready below (copied if the browser allowed it)."));
              },
              children: "Export save code",
            }),
            hf &&
              r("textarea", {
                readOnly: !0,
                value: hf,
                "aria-label": "Export save code",
                rows: 3,
                className: "w-full rounded-xl bg-black/50 p-3 text-[10px] ring-1 ring-cyan-400/40",
                onFocus: (l) => l.target.select(),
              }),
            r("textarea", {
              value: pc,
              onChange: (l) => df(l.target.value),
              "aria-label": "Import save code",
              rows: 3,
              placeholder: "Paste an NR5, NR4 or NR3 save code…",
              className:
                "w-full rounded-xl bg-black/50 p-3 text-[11px] ring-1 ring-[var(--border)] placeholder:text-[#5b6694]",
            }),
            r(Y, {
              tone: "ghost",
              disabled: !pc.trim(),
              onClick: () => {
                try {
                  const imported = importCode(pc);
                  imported.backup = t.backup ?? JSON.stringify({ ...t, backup: null });
                  warn(slot.save(imported, true));
                  a(imported);
                  df("");
                  B1("");
                  i("home");
                  p("Save imported. The file reopens where you left it.");
                } catch {
                  p("That code could not be read. Nothing was changed.");
                }
              },
              children: "Import save code",
            }),
          ],
        }),
        r(Y, { tone: "amber", onClick: () => oe({ kind: "privilege" }), children: "Broker's Privilege…" }),
        !preview && A
          ? h("div", {
              className: "anim-fade rounded-xl bg-[#f0428f]/10 p-4 ring-1 ring-[#f0428f]/50",
              children: [
                r("p", { className: "font-bold", children: "Erase this edition’s save?" }),
                r("p", {
                  className: "mt-1 text-sm text-[var(--dim)]",
                  children: "Erase your run, echoes, lore, settings and backup here. This leaves the v6 storage key alone.",
                }),
                h("div", {
                  className: "mt-3 grid grid-cols-2 gap-2",
                  children: [
                    r(Y, {
                      tone: "magenta",
                      onClick: () => {
                        const empty = Jl();
                        warn(slot.save(empty, true));
                        D(false); a(empty); i("home");
                      },
                      children: "Erase it all",
                    }),
                    r(Y, { tone: "ghost", onClick: () => D(!1), children: "Keep my file" }),
                  ],
                }),
              ],
            })
          : !preview && r(Y, { tone: "ghost", onClick: () => D(!0), children: "Erase save…" }),
      ],
    }),
    F1 = h("div", {
      className: "anim-fade mx-auto w-full max-w-2xl space-y-3 px-4 py-4",
      children: [
        h("div", {
          className: "relative overflow-hidden rounded-2xl ring-1 ring-[var(--border)]",
          children: [
            r(Te, {
              art: "shrine",
              accent: "#f2b544",
              ambient: !0,
              label: "The rooftop shrine of candles and courier satchels",
              className: "h-40 w-full",
            }),
            r("div", {
              className: "pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070912] to-transparent",
            }),
            r("h2", {
              className: "font-display absolute bottom-3 left-4 text-2xl font-black text-white",
              style: { textShadow: "0 2px 12px #000" },
              children: "What the water knows",
            }),
          ],
        }),
        F.lore.length === 0
          ? r("p", {
              className: `font-prose ${Pt} text-[var(--dim)]`,
              children:
                "Nothing yet. Lore is remembered by living it — finish events, ask the right questions, keep the load-bearing memories.",
            })
          : F.lore.map((l, u) =>
              r(
                "p",
                {
                  className: `font-prose rounded-xl bg-[#12162a] p-4 ring-1 ring-[var(--border)] ${Pt}`,
                  children: l,
                },
                u,
              ),
            ),
        r(Y, { tone: "ghost", onClick: () => i("home"), children: "Back" }),
      ],
    }),
    kc = (id, title, paragraphs, art, accent, action, enter) =>
      h("section", { className: "nr-chapter anim-scene", children: [
        aa(art, accent, title, id === "opening" ? "Drowned Market" : "Act boss", "h-[158px]"),
        h("article", { className: "nr-transcript", tabIndex: 0, "aria-label": title, children:
          paragraphs.map((text, i) => r(Va, { text, className: Pt }, i)),
        }),
        r("div", { className: "nr-chapter-foot", children: r(Y, { onClick: enter, children: action }) }),
      ] }, id),
    Y1 = (l, u) => {
      let g = F.lifetimeEchoes ?? F.echoes,
        m = _o(F),
        T = Math.max(
          1,
          Math.round(((l.finishedAt ? Date.parse(l.finishedAt) : Date.now()) - Date.parse(l.startedAt)) / 60000),
        ),
        C = Object.entries(F.pairingStats ?? {}).sort((U, L) => L[1].wins - U[1].wins || L[1].best - U[1].best)[0],
        I = C
          ? `Best pairing: ${ce(C[0].split("+")[0] ?? "").name.split(" ")[0]} + ${ie(C[0].split("+")[1] ?? "").name.split(" ")[0]} (${C[1].wins} closed, furthest ${C[1].best})`
          : "";
      return h("div", {
        className: "space-y-2.5",
        children: [
          h("div", {
            className:
              "flex items-center justify-between rounded-xl bg-cyan-400/10 px-4 py-2.5 ring-1 ring-cyan-400/35",
            children: [
              h("span", {
                className: "flex items-center gap-2 text-sm font-bold text-cyan-200",
                children: [r(W, { name: "vial", size: 16, color: "#22d3ee" }), " Echoes earned"],
              }),
              h("span", {
                className: "font-display text-2xl font-black text-cyan-300",
                children: ["+", r(Wh, { value: l.echoesEarned, still: pa, fromZero: !0 })],
              }),
            ],
          }),
          l.payoutNote &&
            r("p", { className: "text-xs leading-relaxed text-[var(--dim)]", children: l.payoutNote }),
          h("button", {
            type: "button",
            onClick: () => oe({ kind: "ladder" }),
            className: "press w-full rounded-xl bg-[#f2b544]/10 px-3.5 py-2.5 text-left ring-1 ring-[#f2b544]/40",
            children: [
              h("span", {
                className: "flex justify-between gap-2 text-sm font-bold",
                children: [
                  r("span", {
                    className: "truncate",
                    children: m ? `Next unlock: ${m.name}` : "Unlock ladder climbed",
                  }),
                  m && h("span", { className: "shrink-0 text-[#ffd27a]", children: [g, "/", m.cost] }),
                ],
              }),
              m &&
                r("span", {
                  className: "mt-1.5 block h-1.5 overflow-hidden rounded-full bg-black/60",
                  children: r("span", {
                    className: "block h-full bg-[#f2b544]",
                    style: { width: `${Math.min(100, (g / m.cost) * 100)}%` },
                  }),
                }),
              m && r("span", { className: "mt-1 block text-[11px] text-[var(--dim)]", children: m.desc }),
            ],
          }),
          r("div", {
            className: "grid grid-cols-4 gap-2 text-center",
            children: [
              [
                u ? `${l.encounters.length}/${l.encounters.length}` : `${l.index}/${l.encounters.length}`,
                "cleared",
              ],
              [`${l.kills}`, "fights won"],
              [`${l.choicesMade}`, "choices"],
              [`${l.scrip}`, "scrip left"],
            ].map(([U, L]) =>
              h(
                "div",
                {
                  className: "rounded-xl bg-white/5 p-2 ring-1 ring-[var(--border)]",
                  children: [
                    r("p", { className: "font-display text-base font-black", children: U }),
                    r("p", {
                      className: "text-[9px] font-bold tracking-wide text-[var(--dim)]",
                      children: (L ?? "").toUpperCase(),
                    }),
                  ],
                },
                L,
              ),
            ),
          }),
          h("p", {
            className: "text-xs leading-relaxed text-[var(--dim)]",
            children: [
              r("b", { className: "text-[var(--text)]", children: "Bond:" }),
              " tier ",
              l.bondTierReached ?? ye(l),
              l.severed ? " · SEVERED" : "",
              l.trueSignature ? " · true Signature" : "",
              (l.resonances?.length ?? 0) > 0 &&
                h(nt, {
                  children: [
                    r("br", {}),
                    r("b", { className: "text-[var(--text)]", children: "Resonances:" }),
                    " ",
                    (l.resonances ?? []).map((U) => zh(U)?.name).join(", "),
                  ],
                }),
              (l.keepsakes?.length ?? 0) > 0 &&
                h(nt, {
                  children: [
                    r("br", {}),
                    r("b", { className: "text-[var(--text)]", children: "Keepsakes:" }),
                    " ",
                    (l.keepsakes ?? []).map((U) => bn(U)?.name).join(", "),
                  ],
                }),
              r("br", {}),
              r("b", { className: "text-[var(--text)]", children: "Skills:" }),
              " ",
              l.skills.map((U) => ne(U).name).join(", "),
              l.mods.length
                ? h(nt, {
                    children: [
                      r("br", {}),
                      r("b", { className: "text-[var(--text)]", children: "Mods:" }),
                      " ",
                      l.mods.map((U) => ma(U).name).join(", "),
                    ],
                  })
                : null,
              (l.soldSkills?.length ?? 0) > 0 &&
                h(nt, {
                  children: [
                    r("br", {}),
                    r("b", { className: "text-[var(--text)]", children: "Sold memories:" }),
                    " ",
                    (l.soldSkills ?? []).map((U) => ne(U).name).join(", "),
                  ],
                }),
              (l.pityTriggers ?? 0) > 0 &&
                h(nt, {
                  children: [
                    r("br", {}),
                    "Pity fired ",
                    l.pityTriggers,
                    "× — a skill was guaranteed after dry spoils.",
                  ],
                }),
            ],
          }),
          (() => {
            let U = Object.entries(l.flags ?? {})
              .filter(([L]) => !L.startsWith("chain-") || L.endsWith("-1"))
              .map(([L, H]) => `${L}: ${H}`);
            return U.length
              ? h("p", {
                  className:
                    "rounded-xl bg-white/5 p-3 text-xs leading-relaxed text-[var(--dim)] ring-1 ring-[var(--border)]",
                  children: [
                    r("b", { className: "text-[var(--text)]", children: "Threads left hanging:" }),
                    " ",
                    U.join(" · "),
                  ],
                })
              : null;
          })(),
          h("p", {
            className: "text-xs leading-relaxed text-[var(--dim)]",
            children: [
              "Act ",
              l.act ?? 1,
              " · ",
              l.difficulty ?? "standard",
              " difficulty",
              (l.tideLevel ?? 0) > 0 ? ` · Tide Level ${l.tideLevel}` : "",
              " · Debt ",
              l.debt,
              " · seed ",
              l.seed,
              l.closedAccountFiled ? " · Closed Account filed" : "",
            ],
          }),
          h("p", {
            className: "text-xs leading-relaxed text-[var(--dim)]",
            children: [
              "Run time ",
              T,
              " min · lore remembered this run ",
              l.loreGained ?? 0,
              " (",
              F.lore.length,
              " in the chapel of your head)",
              I ? h(nt, { children: [r("br", {}), I] }) : null,
            ],
          }),
          l.cheated &&
            r("p", {
              className: "text-xs font-bold text-[#ffd27a]",
              children: "Broker's Privilege was used this run. The ledger notes it without judgement.",
            }),
        ],
      });
    },
    pathsFor = run => r(Destinations, {
      run, Icon: W, artMap: x1,
      select: order => {
        V("route");
        J(state => takePath(state, order));
      },
    }),
    G1 = (l) => {
      if (l.phase === "route") {
        return h("section", { className: "nr-crossing anim-scene", children: [
          aa(l.act === 2 ? "exchange" : "district", "#71dbe6", "Choose your route",
            l.act === 2 ? "Sunken Exchange" : "Drowned Market", "h-[112px]"),
          pathsFor(l),
          r("button", { type: "button", className: "nr-route-debt", onClick: () => oe({ kind: "status", id: "debt" }),
            children: "Debt thresholds   " + It(l).join(" / ") + "  ⓘ" }),
        ] });
      }
      if (l.phase === "resonance" && l.pendingResonance) {
        const family = l.pendingResonance;
        return r(Resonance, {
          run: l, inspect: oe,
          head: aa("shrine", "#87e5de", family + " Resonance", "Two pieces of one dead hand", "h-[112px]"),
          choose: choice => {
            V("resonance");
            bc(24);
            J(state => {
              if (state.run?.pendingResonance !== family) return;
              state.run.resonances = [...(state.run.resonances ?? []), choice.id];
              state.run.pendingResonance = null;
              if (!af(state)) Ko(state);
            });
            p(choice.name + " · " + family + " rewritten");
          },
        }, family);
      }
      if (l.phase === "keepsake") {
        const story = l.keepsakeAfter === "transition" ? "The Archivist's file, closed" : "The Collector carried this";
        return r(Keepsakes, {
          run: l, settings: ee, inspect: oe,
          head: aa("drownedwedding", "#ffd27a", "A Keepsake of the Dead", story, "h-[112px]"),
          choose: item => {
            V("keepsake");
            J(state => {
              const { run } = state;
              if (!run?.keepsakeChoices?.includes(item.id)) return;
              nc(run, item.id);
              st(state.meta, "keepsake");
              run.keepsakeChoices = null;
              const crossing = run.keepsakeAfter === "transition";
              run.keepsakeAfter = null;
              if (crossing) run.phase = "transition";
              else ii(state, 0);
            });
            p("Claimed " + item.name);
          },
        });
      }
      if (l.phase === "transition") {
        let u = W0;
        return h("div", {
          className: "nr-interlude anim-scene relative flex h-full flex-col overflow-hidden",
          children: [
            h("div", {
              className: "relative min-h-0 flex-1",
              children: [
                r(Te, {
                  art: "exchange",
                  accent: "#22d3ee",
                  ambient: !0,
                  drift: !0,
                  label: u.title,
                  className: "absolute inset-0 h-full w-full",
                }),
                r("div", {
                  className:
                    "pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070912] via-transparent to-black/30",
                }),
                h("div", {
                  className: "absolute inset-x-0 bottom-0 px-4 pb-2",
                  children: [
                    r("p", {
                      className: "text-[10px] font-black tracking-[0.32em] text-cyan-300",
                      style: { textShadow: "0 1px 8px #000" },
                      children: "ACT 2 · THE SUNKEN EXCHANGE",
                    }),
                    r("h2", {
                      className: "font-display text-[30px] font-black leading-none text-white",
                      style: { textShadow: "0 2px 16px #000" },
                      children: u.title,
                    }),
                  ],
                }),
              ],
            }),
            h("div", {
              className: "max-h-[48%] shrink-0 overflow-y-auto px-4 pb-3",
              children: [
                u.text.map((g, m) =>
                  r("p", { className: `font-prose mt-2 leading-relaxed text-[#d5ddf5] ${Pt}`, children: g }, m),
                ),
                h("p", {
                  className: "mt-3 rounded-xl bg-cyan-400/10 p-3 text-sm ring-1 ring-cyan-400/35",
                  children: [
                    "The Exchange restores ",
                    r("b", { children: "40% of max HP" }),
                    ". Build, Keepsakes, Debt ",
                    l.debt,
                    ", and Bond tier ",
                    ye(l),
                    " all cross with you.",
                  ],
                }),
                r("div", {
                  className: "mt-3",
                  children: r(Y, {
                    tone: "cyan",
                    onClick: () => {
                      (V("bell"),
                        J((g) => {
                          if (!g.run) return;
                          if (
                            ((g.run.hp = Math.min(g.run.maxHp, g.run.hp + Math.round(g.run.maxHp * 0.4))),
                            o1(g.run),
                            (g.run.index += 1),
                            !af(g))
                          )
                            Ko(g);
                        }));
                    },
                    children: "Cross into Act 2",
                  }),
                }),
              ],
            }),
          ],
        });
      }
      if (l.phase === "foreclosure") {
        let u = Math.max(0, l.debt - (It(l)[1] - 1)) * 2,
          g = l.skills[l.skills.length - 1];
        return h("div", {
          className: "nr-debt anim-scene h-full overflow-y-auto",
          children: [
            aa("debtoffice", "#f0428f", "Foreclosure", "DEBT AT THE THIRD THRESHOLD", "h-[128px]"),
            h("div", {
              className: "flex flex-col gap-2 px-4 py-3",
              children: [
                h("p", {
                  className: "font-prose text-[15px] leading-relaxed text-[#d5ddf5]",
                  children: [
                    "The office does not knock twice. Debt ",
                    l.debt,
                    " has reached the third threshold. Settle in scrip, or a memory is seized as collateral — your choice, printed, never a surprise.",
                  ],
                }),
                h(Y, {
                  tone: "amber",
                  disabled: l.scrip < u,
                  sub: `Drops Debt below the second threshold. You carry ${l.scrip} scrip.`,
                  onClick: () =>
                    J((m) => {
                      if (!m.run) return;
                      ((m.run.scrip -= u),
                        (m.run.debt = It(m.run)[1] - 1),
                        (m.run.foreclosurePending = !1),
                        p(`Settled. Debt ${m.run.debt}.`),
                        Ko(m));
                    }),
                  children: ["Pay ", u, " scrip to settle"],
                }),
                g &&
                  h(Y, {
                    tone: "magenta",
                    sub: `${ne(g).name} enters the sold pool. Collectors will use it.`,
                    onClick: () =>
                      J((m) => {
                        if (!m.run) return;
                        (sc(m.run, g, !0),
                          (m.run.debt = Math.max(0, m.run.debt - 40)),
                          (m.run.foreclosurePending = !1),
                          st(m.meta, "death-debt"),
                          p(`${ne(g).name} seized. Debt ${m.run.debt}.`),
                          Ko(m));
                      }),
                    children: ["Surrender ", ne(g).name],
                  }),
                r("p", {
                  className: "text-center text-[11px] text-[#7d88b3]",
                  children: "Penalties are capped by design. Pay-down is always available at shops and Dry Docks.",
                }),
              ],
            }),
          ],
        });
      }
      if (l.phase === "encounter" && l.encounters[l.index]?.kind === "rest") {
        return r(DryDock, { run: l, settings: ee, open: oe, play: V, Action: Y, Icon: W,
          title: aa("drydock", "#2ee6a8", "Dry Dock", `ACT ${l.act ?? 1} · REST · ONE CHOICE`, "h-[128px]"),
          choose: ({ kind, repair, pay, base, level, change }) => {
            V(kind === "debt" ? "coin" : kind === "rest" ? "heal" : "acquire");
            J(state => {
              const run = state.run;
              if (run?.phase !== "encounter" || run.encounters[run.index]?.kind !== "rest") return;
              if (kind === "rest") run.hp = Math.min(run.maxHp, run.hp + repair);
              if (kind === "debt") {
                run.debt -= pay;
                run.scrip -= pay * 2;
              }
              if (kind === "upgrade") (run.skillUpgrades ??= {})[base.id] = level;
              ii(state, 1);
            });
            if (kind === "upgrade") p(base.name + " · Lv " + level + " · " + change);
          },
        });
      }
      return null;
    },
    I1 = () => {
      if (!v) return wf;
      if (v.act === 3 && v.phase !== "encounter") return r(LineView, {
        state: t, icon: W, open: oe, preview, lessMotion: pa,
        pick: choice => {
          const next = structuredClone(t);
          if (!chooseRail(next, choice.id)) return;
          V(choice.cue);
          a(next);
        },
        home: () => preview ? location.assign("./") : i("home"),
        replay: () => preview ? location.reload() : wc(v.charId, v.echoId),
      });
      let l = v,
        u = l.encounters[l.index],
        g = G1(l);
      if (g) return g;
      if (l.phase === "opening")
        return kc("opening", Uh.title, Uh.text, "district", "#22d3ee", "Enter the Drowned Market", () => {
          (V("confirm"), J((m) => jo(m)));
        });
      if (l.phase === "bossIntro") {
        if ((l.act ?? 1) === 2)
          return kc("boss2", Lh.title, Lh.text, "ledgerkeeper", "#f0428f", "Face the Ledger-Keeper", () => {
            (V("bell"),
              J((m) => {
                if (m.run) {
                  (tc(m.run, "ledgerkeeper", m.meta), (m.run.phase = "encounter"));
                  let T = m.run.combat;
                  if (T) hc(m, T.enemyId, T.intent.type, T.intent.dmg, !0);
                }
              }));
          });
        return kc("boss", Hh.title, Hh.text, "archivist", "#f0428f", "Face the Archivist", () => {
          (V("warning"),
            J((m) => {
              if (m.run) {
                (tc(m.run, "archivist", m.meta), (m.run.phase = "encounter"));
                let T = m.run.combat;
                if (T) hc(m, T.enemyId, T.intent.type, T.intent.dmg, !0);
              }
            }));
        });
      }
      if (l.phase === "victory" || l.phase === "dead") {
        let m = l.phase === "victory";
        return h("div", {
          className: "nr-receipt anim-scene flex h-full flex-col overflow-hidden",
          children: [
            h("div", {
              className: "relative shrink-0",
              children: [
                r(Te, {
                  art: m ? "exchangedawn" : "archive",
                  accent: m ? "#f2b544" : "#f0428f",
                  ambient: !0,
                  imgClassName: `anim-slowzoom ${m ? "" : "saturate-[0.55]"}`,
                  label: m
                    ? "Dawn over the Sunken Exchange"
                    : "The Archive tower, its circular window burning through rain",
                  className: "h-[168px] w-full",
                }),
                r("div", {
                  className:
                    "pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070912] via-transparent to-transparent",
                }),
                r("button", {
                  type: "button",
                  "aria-label": "Expand painting",
                  onClick: () =>
                    oe({
                      kind: "art",
                      art: m ? "exchangedawn" : "archive",
                      title: m ? "Exchange Dawn" : "The Archive",
                      accent: m ? "#f2b544" : "#f0428f",
                    }),
                  className:
                    "press absolute right-3 top-3 flex min-h-11 w-11 items-center justify-center rounded-lg bg-black/55 ring-1 ring-white/30",
                  children: r(W, { name: "expand", size: 16, color: "#e6ebfb" }),
                }),
                h("div", {
                  className: "absolute bottom-2 left-4",
                  children: [
                    r("p", {
                      className: "text-[10px] font-black tracking-[0.35em]",
                      style: { color: m ? "#ffd27a" : "#f0428f", textShadow: "0 1px 8px #000" },
                      children: m ? "THE FILE IS" : "YOU ARE NOW",
                    }),
                    r("h2", {
                      className: "font-display text-4xl font-black text-white",
                      style: {
                        textShadow: `0 0 30px ${m ? "rgba(242,181,68,.7)" : "rgba(240,66,143,.65)"}, 0 2px 12px #000`,
                      },
                      children: m ? ql.title : "INVENTORY",
                    }),
                  ],
                }),
              ],
            }),
            h("div", {
              className: "min-h-0 flex-1 space-y-2.5 overflow-y-auto px-4 py-2.5",
              children: [
                m
                  ? h(nt, {
                      children: [
                        (Go ? ql.text : ql.text.slice(0, 1)).map((T, C) => r(Va, { text: T, className: Pt }, C)),
                        r("button", {
                          type: "button",
                          "aria-expanded": Go,
                          onClick: () => _1(!Go),
                          className:
                            "press inline-flex min-h-11 items-center rounded-full bg-[#f2b544]/15 px-4 py-2 text-xs font-bold text-[#ffd27a] ring-1 ring-[#f2b544]/45",
                          children: Go ? "Fold the epilogue" : "Read the full epilogue",
                        }),
                        r("p", {
                          className:
                            "rounded-xl bg-cyan-400/10 p-2.5 text-xs font-semibold text-cyan-200 ring-1 ring-cyan-400/30",
                          children:
                            "Exchange settled. Your payout is banked. Carry your build into Act III or start a new run with Tide Levels 1–5.",
                        }),
                      ],
                    })
                  : h(nt, {
                      children: [
                        r(Va, { text: l.deathCause || "The market collected.", className: Pt }),
                        l.closedAccountFiled &&
                          h("p", {
                            className:
                              "rounded-xl bg-[#f2b544]/10 p-3 text-sm font-semibold leading-relaxed ring-1 ring-[#f2b544]/45",
                            children: [
                              "Closed Account filed at Bond tier ",
                              l.bondTierReached ?? ye(l),
                              ". ",
                              ce(l.charId).name.split(" ")[0],
                              " + ",
                              ie(l.echoId).name.split(" ")[0],
                              " waits in the echo carousel as a Legacy Echo, carrying one of this run's skills.",
                            ],
                          }),
                        l.deathMath &&
                          h("p", {
                            className:
                              "rounded-xl bg-[#f0428f]/10 p-3 text-sm font-semibold leading-relaxed ring-1 ring-[#f0428f]/45",
                            children: [
                              r("span", {
                                className: "text-[10px] font-black tracking-widest text-[#ff6cab]",
                                children: "CAUSE OF DEATH · ",
                              }),
                              l.deathMath,
                            ],
                          }),
                      ],
                    }),
                !m &&
                  (() => {
                    let T = _o(F),
                      C = T ? T.cost - (F.lifetimeEchoes ?? F.echoes) : 0,
                      I = F.triedPairings ?? [],
                      U = Ft.flatMap((L) => Yt.map((H) => [L, H])).find(
                        ([L, H]) => !I.includes(`${L.id}+${H.id}`) && !(L.id === l.charId && H.id === l.echoId),
                      );
                    return h("div", {
                      className: "rounded-xl bg-cyan-400/10 p-3 ring-1 ring-cyan-400/35",
                      children: [
                        r("p", {
                          className: "text-sm font-bold leading-snug text-cyan-100",
                          children: T
                            ? C <= 45
                              ? `One unlock away: ${T.name} — ${C} echoes, about one honest run.`
                              : `Next unlock: ${T.name}, ${C} echoes out.`
                            : "The ladder is climbed. The market still owes you a dawn.",
                        }),
                        U &&
                          h("button", {
                            type: "button",
                            onClick: () => wc(U[0].id, U[1].id),
                            className:
                              "press mt-2 inline-flex min-h-11 items-center rounded-full bg-cyan-400/15 px-4 py-2 text-xs font-black text-cyan-200 ring-1 ring-cyan-400/50",
                            children: [
                              "Untried pairing: ",
                              U[0].name.split(" ")[0],
                              " + ",
                              U[1].name.split(" ")[0],
                              " — run it ›",
                            ],
                          }),
                      ],
                    });
                  })(),
                Y1(l, m),
              ],
            }),
            h("div", {
              className: "shrink-0 space-y-2 px-4 pb-3 pt-1.5",
              children: [
                canBoard(l) ? r(Y, { tone: "magenta", onClick: takeTram, children: "Board the Rainline · Act III",
                  sub: "Keep your build and recover 45% of max HP." }) : r(Y, {
                  tone: "magenta",
                  sub: `${ce(l.charId).name} + ${ie(l.echoId).name}, straight back into the rain.`,
                  onClick: () => wc(l.charId, l.echoId),
                  children: m ? "Run it again — same pairing" : "Retry — same pairing",
                }),
                h("div", {
                  className: "grid grid-cols-2 gap-2",
                  children: [
                    r(Y, { tone: "ghost", onClick: () => i("self"), children: "Change pairing" }),
                    r(Y, { tone: "ghost", onClick: () => i("home"), children: "Title" }),
                  ],
                }),
              ],
            }),
          ],
        });
      }
      if (l.phase === "result") {
        const event = u?.kind === "event" ? eventFor(l, u.id) : null;
        const art = event ? x1[event.id] ?? event.art : "district";
        const paths = junction(t);
        return r(Outcome, {
          run: l, Prose: Va, paths, next: paths && pathsFor(paths),
          title: aa(art, "#71dbe6", l.resultTitle, l.act === 2 ? "The Exchange answers" : "The market answers", "h-[140px]"),
          details: () => oe({ kind: "node", i: l.index + 1 }),
          advance: r("div", { className: "outcome-foot", children: r(Y, {
            onClick: () => {
              V("confirm");
              J(state => { if (state.run.hp <= 0) tf(state, false); else ii(state, 2); });
            },
            children: "Continue through the market",
          }) }),
        });
      }
      if (l.phase === "reward" && l.rewards) {
        const price = as(F, "candle") ? 32 : 20;
        return r(Spoils, {
          state: t, inspect: oe, acquire, reroll, price, play: V, Icon: W,
          skip: () => {
            V("coin");
            J(state => {
              state.run.scrip += price;
              ii(state, 0);
            });
            p("Skipped · +" + price + " scrip");
          },
        });
      }
      if (u?.kind === "shop" && l.shop) {
        let m = l.encounters[l.index + 1],
          T = m?.kind === "boss",
          C = m?.kind === "mini",
          I = (as(F, "ledger") || (l.echoId === "juno" && !l.severed)) && cf === 0,
          U = ee.freeRerolls
            ? "free (Privilege)"
            : I
              ? "free (first reroll)"
              : l.tokens > 0
                ? `1 token (${l.tokens} left)`
                : "15 scrip",
          L = {
            food: "noodles",
            stim: "surgeon",
            skill: "archive",
            mod: "hound",
            token: "pip",
            maxhp: "shrine",
            patch: "shrine",
            smoke: "vey2",
          },
          H = {
            food: "food",
            stim: "vial",
            skill: "spark",
            mod: "mod",
            token: "token",
            maxhp: "heart",
            patch: "heart",
            smoke: "eye",
          },
          j = Math.min(l.debt, Math.floor(l.scrip / 2));
        return h("div", {
          className: "nr-shop anim-scene flex h-full flex-col overflow-hidden",
          children: [
            aa(l.act === 2 ? "vey2" : "vey", "#f2b544", "Madame Vey’s", "Black market", "h-[112px]"),
            h("div", {
              className: "shrink-0 px-4 pt-2",
              children: [
                r(Va, {
                  className: "text-[13px] leading-snug text-[var(--dim)]",
                  text: T
                    ? '"The tower, then. Buy like you mean to come back, broker."'
                    : C
                      ? `"The gate's next, and the keeper tests your Guard. This shop is preparation, broker — shield, stims, honest tradeoffs."`
                      : '"The market provides, broker. It also remembers. Sell a memory, settle a debt, or borrow — all printed."',
                }),
                l.shopNotice &&
                  r("p", {
                    className: "mt-1.5 rounded-lg bg-[#f0428f]/10 px-3 py-1.5 text-xs ring-1 ring-[#f0428f]/40",
                    children: l.shopNotice,
                  }),
                h("p", {
                  className: `mt-1 ${Xe.cardBody} font-semibold text-[#7d88b3]`,
                  children: [
                    l.severed
                      ? `${ie(l.echoId).name} is silent. No price help.`
                      : `${ie(l.echoId).name}'s bond: ${rc(l).note}`,
                    Xh(l) > 1 ? " Debt past the second threshold: prices +20%." : "",
                    (l.tideLevel ?? 0) >= 2 ? " Tide 2: shops +15%." : "",
                  ],
                }),
                h("div", {
                  className: "mt-2 grid grid-cols-[1fr_1.7fr] gap-1.5",
                  role: "tablist",
                  "aria-label": "Shop sections",
                  children: [
                    r("button", {
                      type: "button",
                      role: "tab",
                      "aria-selected": ss === "wares",
                      onClick: () => {
                        (Io("wares"), V("flip"));
                      },
                      className: `press min-h-11 rounded-xl text-sm font-black ${ss === "wares" ? "bg-[#f2b544] text-[#241a04]" : "bg-white/5 text-[var(--dim)] ring-1 ring-[var(--border)]"}`,
                      children: "Wares",
                    }),
                    h("button", {
                      type: "button",
                      role: "tab",
                      "aria-selected": ss === "counter",
                      "aria-label": `Counter: sell a memory, pay down debt, emergency loan${l.debt > 0 ? `. Debt ${l.debt}` : ""}`,
                      onClick: () => {
                        (Io("counter"), V("flip"));
                      },
                      className: `press min-h-11 rounded-xl px-2 text-[12.5px] font-black leading-tight ${ss === "counter" ? "bg-[#f2b544] text-[#241a04]" : "bg-[#f2b544]/12 text-[#ffd27a] ring-1 ring-[#f2b544]/55"}`,
                      children: ["Counter: sell · pay debt · loan", l.debt > 0 ? ` · Debt ${l.debt}` : ""],
                    }),
                  ],
                }),
              ],
            }),
            h("div", {
              className: "min-h-0 flex-1 overflow-y-auto px-4 py-2",
              children: [
                r("div", {
                  className: "mb-2",
                  children: ta(
                    "shop",
                    "Madame Vey's, safely",
                    "Food and mods print their tradeoff before you pay. Tapping a card only inspects it — the Buy button lives in the sheet, with your scrip-after. The Counter tab up top is where you sell a memory, pay down Debt, or take the emergency loan; each confirms before it commits.",
                  ),
                }),
                ss === "wares"
                  ? r("div", {
                      className: "nr-stock grid grid-cols-2 gap-2",
                      children: l.shop.map((K, G) => {
                        let $e = K.food
                            ? "#f2b544"
                            : K.kind === "skill"
                              ? "#22d3ee"
                              : K.kind === "mod"
                                ? "#f0428f"
                                : "#2ee6a8",
                          be = l.scrip >= K.price;
                        return h(
                          "div",
                          {
                            className:
                              "anim-card relative flex flex-col overflow-hidden rounded-2xl bg-[#12162a] ring-1 ring-[var(--border)]",
                            style: { animationDelay: `${Math.min(G, 2) * 27}ms` },
                            children: [
                              h("button", {
                                type: "button",
                                "aria-label": `Inspect ${K.name}, ${K.price} scrip${K.sold ? ", sold" : ""}. Buying happens in the sheet.`,
                                onClick: () => {
                                  (V("tap"), oe({ kind: "item", uid: K.uid }));
                                },
                                className: "press flex min-h-0 flex-1 flex-col text-left",
                                children: [
                                  h("div", {
                                    className: `relative ${K.sold ? "brightness-[0.55] saturate-[0.25]" : !be ? "brightness-[0.78] saturate-[0.6]" : ""}`,
                                    children: [
                                      r(Te, {
                                        art: L[K.kind] ?? "vey",
                                        accent: $e,
                                        label: "",
                                        className: "h-[62px] w-full",
                                      }),
                                      r("div", {
                                        className:
                                          "pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12162a] to-transparent",
                                      }),
                                      h("span", {
                                        className:
                                          "absolute left-2 top-2 flex items-center gap-1 rounded-full bg-black/65 px-2 py-0.5 text-[8.5px] font-black tracking-widest",
                                        style: { color: $e },
                                        children: [
                                          r(W, { name: H[K.kind] ?? "vial", size: 10, color: $e }),
                                          K.food ? "FOOD · TRADEOFF" : K.kind.toUpperCase(),
                                        ],
                                      }),
                                      r("span", {
                                        className:
                                          "absolute right-1.5 top-1.5 flex h-8 w-8 items-center justify-center rounded-lg bg-black/60 ring-1 ring-white/25",
                                        "aria-hidden": "true",
                                        children: r(W, { name: "info", size: 15, color: "#e6ebfb" }),
                                      }),
                                    ],
                                  }),
                                  h("div", {
                                    className: "flex flex-1 flex-col p-2.5 pt-1",
                                    children: [
                                      r("p", {
                                        className: `text-left ${Xe.cardTitle} font-black leading-tight`,
                                        children: K.name,
                                      }),
                                      r("p", {
                                    className: "mt-1 flex-1 text-left text-xs leading-snug text-[var(--dim)]",
                                    children: K.sold ? K.desc : (() => {
                                      const info = offerInfo(l, K, ee);
                                      return [info.detail, info.synergy].filter(Boolean).join(" · ");
                                    })(),
                                      }),
                                      h("span", {
                                        className: `mt-1.5 flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg px-1 text-center text-sm font-black tabular-nums ${be && !K.sold ? "bg-[#f2b544]/18 text-[#ffd27a] ring-1 ring-[#f2b544]/55" : "bg-white/8 text-[#7d88b3]"}`,
                                        children: [
                                          r(W, {
                                            name: "coin",
                                            size: 13,
                                            color: be && !K.sold ? "#f2b544" : "#7d88b3",
                                          }),
                                          K.sold
                                            ? "SOLD"
                                            : be
                                      ? `${K.price} scrip`
                                              : `${K.price} · need ${K.price - l.scrip}`,
                                        ],
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              K.sold &&
                                r("span", {
                                  className:
                                    "anim-stamp font-display pointer-events-none absolute left-1/2 top-6 -ml-10 rounded border-2 border-[#f0428f] px-2.5 py-0.5 text-sm font-black tracking-[0.2em] text-[#ff6cab]",
                                  children: "SOLD",
                                }),
                            ],
                          },
                          K.uid,
                        );
                      }),
                    })
                  : h("div", {
                      className: "rounded-2xl bg-[#10142c] p-3.5 ring-1 ring-[#f2b544]/35",
                      children: [
                        r("p", {
                          className: "text-[10px] font-black tracking-[0.24em] text-[#ffd27a]",
                          children: "THE COUNTER",
                        }),
                        h("p", {
                          className: "mt-0.5 text-xs leading-snug text-[var(--dim)]",
                          children: [
                            "You carry ",
                            l.scrip,
                            " scrip · Debt ",
                            l.debt,
                            " (thresholds ",
                            It(l).join("/"),
                            "). Sell a memory, pay Debt down at 2 scrip a point, or borrow — every commit confirms first.",
                          ],
                        }),
                        r("p", {
                          className: "mt-2 flex flex-wrap gap-1.5",
                          "aria-label": "Memory market prices",
                          children: ["combat", "love", "trade"].map((K) =>
                            h(
                              fe,
                              {
                                color: K === "combat" ? "#f0428f" : K === "love" ? "#2ee6a8" : "#f2b544",
                                children: [K, " memories ×", (l.market?.[K] ?? 1).toFixed(2)],
                              },
                              K,
                            ),
                          ),
                        }),
                        r("p", {
                          className: "mt-3 text-[10px] font-black tracking-[0.24em] text-[#ffd27a]",
                          children: "SELL A MEMORY",
                        }),
                        r("p", {
                          className: "mt-0.5 text-xs leading-snug text-[var(--dim)]",
                          children:
                            "Permanent. Priced by type, market, and wear. Collectors fight with what you sell.",
                        }),
                        r("div", {
                          className: "mt-2 flex flex-wrap gap-1.5",
                          children: l.skills.map((K) =>
                            h(
                              "button",
                              {
                                type: "button",
                                disabled: l.skills.length <= 1,
                                "aria-label": `Sell ${ne(K).name} for ${Ho(l, K)} scrip`,
                                onClick: () => oe({ kind: "sell", id: K }),
                                className:
                                  "press inline-flex min-h-11 items-center rounded-full bg-white/5 px-4 py-2 text-[13px] font-bold ring-1 ring-[var(--border)] disabled:opacity-40",
                                children: [ne(K).name, " · ", Ho(l, K)],
                              },
                              K,
                            ),
                          ),
                        }),
                        h("div", {
                          className: "mt-2.5 grid grid-cols-2 gap-2",
                          children: [
                            r("button", {
                              type: "button",
                              disabled: l.debt === 0 || j === 0,
                              "aria-label":
                                l.debt === 0
                                  ? "Pay down debt: no debt owed"
                                  : `Pay down debt by ${j} for ${j * 2} scrip`,
                              onClick: () => {
                                (V("coin"),
                                  J((K) => {
                                    if (!K.run) return;
                                    ((K.run.scrip -= j * 2),
                                      (K.run.debt -= j),
                                      p(`Debt ${K.run.debt}. Vey stamps the page.`));
                                  }));
                              },
                              className:
                                "press min-h-11 rounded-xl bg-[#f2b544]/15 px-3 py-2.5 text-xs font-black text-[#ffd27a] ring-1 ring-[#f2b544]/50 disabled:opacity-40",
                              children:
                                l.debt === 0
                                  ? "No Debt to pay down"
                                  : j === 0
                                    ? "Pay down Debt · need 2 scrip/pt"
                                    : `Pay down Debt −${j} · ${j * 2} scrip`,
                            }),
                            r("button", {
                              type: "button",
                              disabled: !!l.loanTaken,
                              "aria-label":
                                "Emergency loan: plus 100 scrip, plus 40 debt. Opens a confirmation first.",
                              onClick: () => {
                                (V("tap"), oe({ kind: "loan" }));
                              },
                              className:
                                "press min-h-11 rounded-xl bg-[#f0428f]/12 px-3 py-2.5 text-xs font-black text-[#ff6cab] ring-1 ring-[#f0428f]/50 disabled:opacity-40",
                              children: l.loanTaken ? "Loan taken" : "Emergency loan · +100 scrip, +40 Debt",
                            }),
                          ],
                        }),
                      ],
                    }),
              ],
            }),
            r("div", {
              className: "shrink-0 border-t border-cyan-400/20 bg-[#090c1d] px-4 pb-3 pt-2",
              children: h("div", {
                className: "flex items-center gap-2",
                children: [
                  h("span", {
                    className:
                      "flex shrink-0 items-center gap-1 rounded-lg bg-[#f2b544]/12 px-2.5 py-2 text-sm font-black text-[#ffd27a] ring-1 ring-[#f2b544]/45",
                    children: [
                      r(W, { name: "coin", size: 14, color: "#f2b544" }),
                      r(Wh, { value: l.scrip, still: pa }),
                    ],
                  }),
                  r("div", {
                    className: "min-w-0 flex-1",
                    children: r(StockReroll, {
                      paid: !ee.freeRerolls && !I, price: U, play: V, Action: Y,
                      disabled: !ee.freeRerolls && !I && l.tokens === 0 && l.scrip < 15,
                      onClick: () => {
                        (V("reroll"),
                          Io("wares"),
                          uf(cf + 1),
                          J((K) => {
                            let G = K.run;
                            if (!G) return;
                            if (!K.settings.freeRerolls && !I)
                              if (G.tokens > 0) G.tokens -= 1;
                              else G.scrip -= 15;
                            G.shop = Ih(G, K.meta);
                          }));
                      },
                    }),
                  }),
                  r("div", {
                    className: "min-w-0 flex-[1.3]",
                    children: r(Y, {
                      sub: T
                        ? "The boss is waiting."
                        : C
                          ? "The gate chain is audible."
                          : "The route chooses next.",
                      onClick: () => {
                        (V("confirm"), J((K) => ii(K, 1)));
                      },
                      children: T ? "Climb to the boss" : C ? "Go to the gate" : "Leave the shop",
                    }),
                  }),
                ],
              }),
            }),
          ],
        });
      }
      if (u?.kind === "event") {
        let m = eventFor(l, u.id),
          T = x1[m.id] ?? m.art,
          C =
            T === "vey" || T === "noodles" || T === "shrine"
              ? "#f2b544"
              : T === "archive" || T === "tollkeeper"
                ? "#f0428f"
                : "#22d3ee",
          I = (F.seenEvents ?? []).includes(m.id),
          U = I ? J0[m.id] : void 0,
          L = I && A1 !== m.id,
          H = $5(m.text),
          K = [
            ...m.choices.filter((G) => !G.echo || (G.echo === l.echoId && !l.severed)),
            ...(U ? [U.choice] : []),
          ];
        return h(
          "div",
          {
            className: "nr-event anim-scene flex h-full flex-col overflow-hidden",
            children: [
              aa(T, C, m.title, `Act ${l.act ?? 1}  /  ${l.act === 2 ? "Sunken Exchange" : "Drowned Market"}`, "h-[150px]"),
              h("div", {
                className: "flex min-h-0 flex-1 flex-col px-4",
                children: [
                  h("div", {
                    className: "min-h-0 flex-1 space-y-2 overflow-y-auto py-2.5",
                    children: [
                      L
                        ? h("div", {
                            className: "shrink-0 rounded-2xl bg-[#10142c] p-3.5 ring-1 ring-white/10",
                            children: [
                              r("p", {
                                className: "text-[9px] font-black tracking-widest text-cyan-300",
                                children: U ? "YOU KNOW THIS CROSSING — IT HAS CHANGED" : "YOU KNOW THIS CROSSING",
                              }),
                              r(Va, {
                                text: U?.recap ?? H[0] ?? "",
                                className: `mt-1 ${ot ? "text-[17px]" : "text-[15px]"} leading-snug`,
                              }),
                              r("button", {
                                type: "button",
                                onClick: () => C1(m.id),
                                className:
                                  "press mt-2 inline-flex min-h-11 items-center rounded-full bg-white/5 px-4 py-1.5 text-xs font-bold ring-1 ring-[var(--border)]",
                                children: "Read the full scene",
                              }),
                            ],
                          })
                      : r("article", {
                          tabIndex: 0, className: "nr-prose", "aria-label": m.title,
                          children: H.map((text, index) => r(Va, { text, className: Pt }, index)),
                        }),
                    ],
                  }),
                  r("div", {
                    className: "nr-event-actions shrink-0 space-y-1.5 pb-3 pt-1.5",
                    children: K.map((G, $e) => {
                      let be = G.check ? jh(l, G.check.stat, G.check.base) : null,
                        se = G.fail
                          ? [
                              (G.fail.hp ?? 0) < 0 ? `${G.fail.hp} HP` : "",
                              (G.fail.scrip ?? 0) < 0 ? `${G.fail.scrip} scrip` : "",
                            ]
                              .filter(Boolean)
                              .join(", ")
                          : "",
                        na = !!(G.fail?.hp && l.hp + G.fail.hp <= 0),
                        Ke = [
                          G.sub,
                          !l.severed && G.favor?.includes(l.echoId)
                            ? `${ie(l.echoId).name.split(" ")[0]} favors this (+Bond)`
                            : "",
                          !l.severed && G.defy?.includes(l.echoId)
                            ? `defies ${ie(l.echoId).name.split(" ")[0]}`
                            : "",
                          G.check && be !== null ? `${G.check.stat} ${be}%` : "",
                          se ? `risk ${se}` : "",
                          na ? "could end the run" : "",
                          G.cost && l.scrip < G.cost ? `you carry ${l.scrip}` : "",
                        ]
                          .filter(Boolean)
                          .join(" · "),
                        Sc = na || !!G.cost,
                        rt = D1 === `${m.id}:${$e}`;
                      return h(
                        "button",
                        {
                          type: "button",
                          disabled: !!G.cost && l.scrip < G.cost,
                          "aria-label": rt ? `Tap again to confirm: ${G.label}` : void 0,
                          onClick: () => {
                            if (Sc && !rt) {
                              (mf(`${m.id}:${$e}`), V("tap"));
                              return;
                            }
                            R1(G, m.title, m.id);
                          },
                          className: `press anim-card flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2 text-left ring-1 disabled:opacity-40 ${rt ? "bg-[#2a1a08] ring-[#f2b544]" : "bg-gradient-to-b from-[#1a2040] to-[#12172e] ring-[var(--border)]"}`,
                          style: {
                            animationDelay: `${$e * 70}ms`,
                            ...(G.echo ? { boxShadow: `inset 3px 0 0 ${ie(l.echoId).accent}` } : {}),
                          },
                          children: [
                            h("span", {
                              className: "min-w-0 flex-1",
                              children: [
                                r("span", {
                                  className: `block ${Xe.choice} font-bold leading-snug`,
                                  children: rt ? `Tap again to confirm — ${G.label}` : G.label,
                                }),
                                (Ke || rt) &&
                                  r("span", {
                                    className: `block ${Xe.choiceSub} leading-snug ${na || rt ? "font-bold text-[#ffd27a]" : "text-[var(--dim)]"}`,
                                    children: rt
                                      ? `${na ? "This could end the run. " : ""}${G.cost ? `Pays ${G.cost} scrip (${l.scrip - G.cost} left). ` : ""}${Ke}`
                                      : Ke,
                                  }),
                              ],
                            }),
                            G.echo
                              ? h(fe, {
                                  color: ie(l.echoId).accent,
                                  children: [
                                    r(W, { name: "vial", size: 11, color: ie(l.echoId).accent }),
                                    ie(l.echoId).name.split(" ")[0],
                                  ],
                                })
                              : be !== null
                                ? h("span", {
                                    className: "shrink-0 text-center",
                                    children: [
                                      h("span", {
                                        className: "font-display block text-base font-black leading-none",
                                        style: { color: be >= 60 ? "#2ee6a8" : be >= 45 ? "#ffd27a" : "#ff6cab" },
                                        children: [be, "%"],
                                      }),
                                      r("span", {
                                        className: "mt-1 block h-1 w-11 overflow-hidden rounded-full bg-black/60",
                                        children: r("span", {
                                          className: "block h-full",
                                          style: {
                                            width: `${be}%`,
                                            background: be >= 60 ? "#2ee6a8" : be >= 45 ? "#f2b544" : "#f0428f",
                                          },
                                        }),
                                      }),
                                    ],
                                  })
                                : G.cost
                                  ? h(fe, {
                                      color: "#f2b544",
                                      children: [r(W, { name: "coin", size: 12, color: "#f2b544" }), G.cost],
                                    })
                                  : null,
                          ],
                        },
                        $e,
                      );
                    }),
                  }),
                ],
              }),
            ],
          },
          m.id,
        );
      }
      if (l.combat) return P1(l);
      return h("div", {
        className: "mx-auto w-full max-w-2xl space-y-3 px-4 py-6",
        children: [
          r("p", { className: "font-prose", children: "The canal goes quiet for a moment." }),
          r(Y, { onClick: () => J((m) => jo(m)), children: "Continue" }),
        ],
      });
    },
    P1 = run => r(Arena, {
      state: t, frame, summary: turnReport, Icon: W, open: oe, play: V, toggleSound,
      skip: () => yc.current?.(),
      togglePlan: () => {
        V("toggle");
        J(state => { state.settings.previewMoves = !state.settings.previewMoves; });
      },
      commit: id => {
        if (id === "smoke") {
          const foe = fa(run.combat.enemyId);
          if (!run.smokes || foe.boss || foe.mini || R) return;
          J(state => {
            state.run.smokes--;
            state.run.fled = true;
            state.run.combat = null;
            ii(state, 0);
          });
          p("Smoke. No spoils, no echoes. Alive.");
          V("flip");
          return;
        }
        ls(id.startsWith("skill:") ? { type: "skill", id: id.slice(6) } : { type: id });
      },
    }, run.index),
    X1 = n === "how" || n === "lore" || n === "settings";
  return h("div", {
    onPointerDownCapture: event => { tapOrigin.current = event.pointerType; returnAction.current = null; },
    onClickCapture: protectTap,
    onKeyDownCapture: event => {
      if (event.repeat && ["Enter", " "].includes(event.key) && event.target.closest("button")) event.preventDefault();
    },
    className: `nr-game screen-${n} phase-${v?.phase ?? "none"} bg-[var(--bg)] text-[var(--text)] ${pa ? "reduce-motion" : ""}`,
    style: { "--spd": ee.speed === "fast" ? 0.5 : ee.speed === "instant" ? 0.05 : 1 },
    children: [
      h(hr, {
        maxWidth: n === "home" || (n === "game" && (v?.act === 3 || v?.combat)) ? "100rem" : "36rem",
        className: (v?.act === 3 ? "nr-rail " : "") + (ot ? "nr-large" : ""),
        children: [
          preview && h("div", { className: "practice-bar", children: [
            r("span", { children: "Practice · No saves" }),
            r("a", { href: "./", children: "Exit practice" }),
          ] }),
          saveWarning && r("p", { role: "alert", className: "save-alert", children: saveWarning }),
          $1,
          h(hr.Fill, {
            scroll: X1,
            id: "game-scroll",
            children: [
              n === "home" && wf,
              cast,
              n === "how" && V1,
              n === "settings" && Q1,
              n === "lore" && F1,
              n === "office" && j1,
              n === "game" && I1(),
            ],
          }),
        ],
      }),
      H1,
      M &&
        r("div", {
          className: "nr-toast anim-toast pointer-events-none fixed z-50",
          role: "status",
          children: M,
        }),
    ],
  });
}
var S1 = document.querySelector("[data-generated-space-root]");
if (!S1) throw Error("missing generated space root element");
$h(S1).render(
  r(Rc, {
    children: r(Lc, {
      client: ct,
      children: r("div", { className: "hatch-space-root", "data-hatch-space-root": !0, children: r(k1, {}) }),
    }),
  }),
);
