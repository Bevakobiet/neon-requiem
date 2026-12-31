import { r, h, Cn, qe } from "./runtime.mjs";
import { Te } from "./art.mjs";
import { lineArt, finales } from "./line-map.mjs";
import { sceneFor, epilogue } from "./rainline.mjs";

export function LineStatus({ run, open }) {
  const rail = run.rail;
  return h("button", {
    type: "button", className: "line-status press", onClick: open,
    "aria-label": `Line log, ${rail.crew ? "Crew ready" : "need Crew"}, ${rail.copper ? "Copper ready" : "need Copper"}, ${rail.fuses} fuses. Check your choices.`,
    children: [
      ...["crew", "copper"].map(key => h("span", {
        className: rail[key] ? "lit" : "", children: [r("i", { "aria-hidden": true }), key],
      }, key)),
      r("span", { children: "Fuses ×" + rail.fuses }),
      r("span", { className: "line-log-link", children: "Line log ›" }),
    ],
  });
}

export function LineLog({ run }) {
  const rail = run.rail;
  return h("section", { className: "line-log", children: [
    r("h2", { className: "font-display", children: "Line log" }),
    r("p", { children: rail.crew && rail.copper ? "The volunteer line is ready. All three calls are possible."
      : "The sirens and the cut are always available. For a volunteer line, enlist the Crew and recover Copper." }),
    r("p", { children: "Crew comes from the soup car or lending your voice. Copper comes from the roof or releasing the recording. Rescue both fitters at the siding to get both." }),
    r("p", { children: "On the tram, fuses take the place of Smoke. Spend one to cancel an enemy move, even a charged hit. Burn already on you still ticks." }),
    r("p", { className: "line-log-stats", children: `${run.atk} ATK · +${rail.bonusShield} starting shield · ${rail.fuses} fuses · ${run.scrip} scrip · ${run.tokens} tokens` }),
    r("p", { children: "At the switchboard, changing skill family strips up to 12 of the Operator’s shield before the skill takes effect. Attacks, guards, fuses and stims keep the last family connected." }),
    ...rail.history.map((item, index) => h("div", { className: "line-record", children: [
      r("strong", { children: item.label }), r("small", { children: item.receipt }),
    ] }, index)),
  ] });
}

export function LineView({ state, pick, open, home, replay, preview, lessMotion, icon: Icon }) {
  const { run, settings, meta } = state;
  const ended = !!run.finished;
  const scene = ended ? epilogue(run) : sceneFor(run);
  const heading = Cn(null);
  const label = lineArt[scene.art]?.[0] ?? scene.kicker;
  const finalChoice = run.encounters[run.index].id === "board";
  qe(() => {
    heading.current?.focus({ preventScroll: true });
  }, [run.index, run.phase, scene.title]);
  const art = h("header", { className: "line-art", children: [
    r(Te, {
      art: scene.art, accent: "#4cddea", label, ambient: !lessMotion && scene.art === "rainline",
      className: "absolute inset-0", eager: true,
    }),
    r("button", {
      type: "button", className: "line-expand press", "aria-label": "Expand painting",
      onClick: () => open({ kind: "art", art: scene.art, title: scene.title, accent: "#43e5df" }),
      children: r(Icon, { name: "expand", size: 18 }),
    }),
    h("div", { className: "line-caption", children: [
      r("p", { className: "line-kicker", children: scene.kicker }),
      r("h2", { tabIndex: -1, ref: heading, className: "font-display", children: scene.title }),
    ] }),
  ] });
  const body = h("div", { className: "line-copy", tabIndex: 0, "aria-label": ended ? "Epilogue" : "Story", children: [
    ...scene.paragraphs.map((text, offset) => r("p", { className: "font-prose", children: text }, offset)),
    scene.tip && h("p", { className: "line-tip", children: [
      r(Icon, { name: "info", size: 15, color: "#6deaf6" }), r("span", { children: scene.tip }),
    ] }),
    ended && h("div", { className: "line-colophon", children: [
      r("p", { children: preview ? "Practice complete. Your campaign is unchanged." : run.payoutNote }),
      !preview && r("p", { children: `${(meta.railEndings ?? []).length} of ${Object.keys(finales).length} endings · ${meta.railWins ?? 0} won · ${meta.railDeaths ?? 0} lost` }),
      run.cheated && r("p", { children: "Broker’s Privilege used" }),
    ] }),
  ] });
  const choices = ended ? [
    r("button", { type: "button", className: "line-main press", onClick: home, children: preview ? "Return to your campaign" : "Return to title" }, "home"),
    r("button", { type: "button", className: "line-again press", onClick: replay, children: preview ? "Ride again" : "New run · same pairing" }, "again"),
  ] : scene.choices.map((choice, index) => h("button", {
    type: "button", className: "line-option press" + (scene.choices.length === 1 ? " go" : ""),
    disabled: choice.disabled, onClick: () => pick(choice), "data-choice": choice.id,
    style: { "--wire": finalChoice ? ["#ff7794", "#ffc878", "#50ebd9"][index] : ["#5fe7f7", "#ffb465", "#e9a7ff"][index % 3] },
    children: [
      h("span", { className: "line-label", children: [
        r("strong", { children: choice.label }), r("small", { children: choice.detail }),
      ] }),
      r(Icon, { name: choice.disabled ? "gate" : "right", size: 18 }),
    ],
  }, choice.id));
  return h("main", {
    className: "line-scene anim-scene" + (settings.fontLarge ? " large" : "") + (ended ? " finished" : ""),
    children: [art, h("div", { className: "line-panel", children: [
      body, r("div", { className: "line-actions", children: choices }),
    ] })],
  }, scene.title);
}
