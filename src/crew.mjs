import { r, h } from "./runtime.mjs";
import { ce, ie } from "./catalog.mjs";
import { Te } from "./art.mjs";
import { LineStatus } from "./rail-view.mjs";
import { It, Lo, ye } from "./engine.mjs";
import { Mark } from "./marks.mjs";

export function Meter({ hp, max, side }) {
  return r("div", { className: "duel-meter", role: "meter", "aria-label": side + " health",
    "aria-valuenow": Math.max(0, hp), "aria-valuemin": 0, "aria-valuemax": max,
    style: { "--fill": Math.max(0, Math.min(max, hp)) * 100 / max + "%" },
    children: r("i", {}),
  });
}

export function Pair({ run, open, disabled }) {
  const actor = ce(run.charId), echo = ie(run.echoId);
  return h("button", { type: "button", className: "duel-bond", disabled,
    "aria-label": `Bond tier ${ye(run)}${run.severed ? ", severed" : ""}, ${run.bondXP ?? 0} XP. Tap for bond details.`,
    onClick: () => open({ kind: "bond" }), children: [
      r(Te, { art: actor.art, label: actor.name, eager: true, className: "duel-self" }),
      r(Te, { art: echo.art, label: echo.name, eager: true, className: "duel-echo" }),
      r("span", { children: run.severed ? "×" : "◆".repeat(ye(run)) }),
    ] });
}

export function StatusBar({ run, settings, open, toggleSound, Icon, Count, still }) {
  const sound = settings.sound && !settings.audio?.muted;
  const privilege = run.cheated || settings.story || settings.freeRerolls;
  const route = Lo(run);
  const tide = run.tide ?? run.index;
  const thresholds = It(run);
  const tools = (label, name, action) => r("button", { type: "button", className: "journey-tool",
    "aria-label": label, onClick: action, children: r(Icon, { name, size: 19 }),
  });
  return h("header", { className: "nr-hud pt-safe", "aria-label": "Run status", children: [
    h("div", { className: "journey-top", children: [
      r(Pair, { run, open }),
      h("button", { type: "button", className: "journey-actors", onClick: () => open({ kind: "menu" }),
        "aria-label": `Your build. ${run.hp} of ${run.maxHp} HP. ${run.stims} stims. ${run.tokens} tokens. ${run.echoesEarned} echoes.`,
        children: [
          h("span", { children: [ce(run.charId).name.split(" ")[0], " + ", r("em", { children: ie(run.echoId).name.split(" ")[0] })] }),
          h("span", { className: "journey-health", children: [
            r(Meter, { hp: run.hp, max: run.maxHp, side: "Player" }),
            h("span", { children: [run.hp, "/", run.maxHp] }),
          ] }),
        ],
      }),
      !run.rail && h("button", { type: "button", className: "nr-wallet", "aria-label": `${run.scrip} scrip. About scrip.`,
        onClick: () => open({ kind: "status", id: "scrip" }), children: [
          r(Mark, { name: "scrip", size: 15 }), r(Count, { value: run.scrip, still }),
        ] }),
      tools(sound ? "Mute sound" : "Unmute sound", sound ? "sound" : "mute", toggleSound),
      tools("Help and glossary", "help", () => open({ kind: "glossary" })),
      tools("Run menu", "menu", () => open({ kind: "menu" })),
    ] }),
    h("div", { className: "journey-track", children: [
      h("button", { type: "button", className: "journey-map", "aria-label": "Route map, " + route + ". Tap for the map.",
        onClick: () => open({ kind: "menu" }), children: [
          r("span", { children: route }),
          privilege && r("small", { title: "Broker’s Privilege active", children: "PRIV" }),
          !run.rail && r("span", { className: "journey-markers", "aria-hidden": true, children:
            run.encounters.map((node, i) => (run.act === 2 ? i < 12 : i >= 12) ? null :
              r("i", { className: i === run.index ? "here" : i < run.index ? "past" : node.kind }, i)),
          }),
        ] }),
      run.rail ? r(LineStatus, { run, open: () => open({ kind: "line" }) }) :
        h("div", { className: "journey-costs", children: [
          r("button", { type: "button", onClick: () => open({ kind: "status", id: "tide" }),
            children: "Tide " + tide + (run.tideLevel > 0 ? " · L" + run.tideLevel : "") }),
          h("button", { type: "button", className: run.debt >= thresholds[0] ? "debt-due" : "",
            onClick: () => open({ kind: "status", id: "debt" }), children: [
              "Debt " + run.debt,
              r("span", { className: "journey-debt", "aria-label": "Thresholds " + thresholds.join(", "),
                children: thresholds.map(n => r("i", { className: run.debt >= n ? "due" : "" }, n)) }),
            ] }),
        ] }),
    ] }),
  ] });
}
