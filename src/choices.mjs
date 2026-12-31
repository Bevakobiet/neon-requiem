import { r, h } from "./runtime.mjs";
import { Te } from "./art.mjs";
import { fa } from "./catalog.mjs";
import { dc, dockNote, floodNote, eventFor, uc, xn } from "./engine.mjs";

export function Destinations({ run, select, artMap, Icon }) {
  const paths = run.routeLayers[run.index];
  return h("div", { className: "nr-destinations", children: [
    ...paths.map((node, order) => {
      const story = node.kind === "event";
      const combat = ["combat", "mini", "boss", "elite"].includes(node.kind);
      const art = combat && node.id ? fa(node.id).art
        : node.kind === "shop" ? (run.act === 2 ? "vey2" : "vey")
        : node.kind === "rest" ? "drydock"
        : story && node.id ? (artMap[node.id] ?? eventFor(run, node.id).art) : "district";
      const name = combat && node.id ? fa(node.id).name : xn[node.kind];
      const risks = floodNote(node, run);
      const tag = combat ? xn[node.kind] : story ? "Choice" : node.kind === "shop" ? "Trade" : "Rest";
      const note = node.kind === "combat" ? "Choose one of three spoils or take scrip."
        : story ? "A choice with stakes. Your echo may take sides."
        : node.kind === "rest" ? dockNote(run)
        : node.kind === "shop" ? "Spend scrip, sell memories or settle debt. Debts come due here."
        : dc({ ...node, flooded: false }, run);
      return h("button", { type: "button", className: "nr-destination " + node.kind,
        "aria-label": `Route option: ${xn[node.kind]}. ${name}. ${note} ${risks}`,
        onClick: () => select(order),
        children: [
          r(Te, { art, label: "", className: "destination-art absolute inset-0" }),
          h("span", { className: "destination-copy", children: [
            h("span", { className: "destination-label", children: [
              r(Icon, { name: uc[node.kind] ?? "eye", size: 15 }), tag,
            ] }),
            r("b", { className: "font-display", children: name }),
            r("span", { children: note }),
            risks && r("strong", { children: risks }),
          ] }),
          r("span", { "aria-hidden": true, children: "›" }),
        ],
      }, order);
    }),
  ] });
}

export function Outcome({ run, Prose, title, paths, next, details, advance }) {
  const pending = run.collectorPending || run.foreclosurePending;
  const preview = run.encounters[run.index + 1];
  const note = text => /^(?:-|−)|debt|severed|defiance/i.test(text) ? "loss" :
    /\+|earned|learned|approves/i.test(text) ? "gain" : "";
  return h("section", { className: "nr-outcome anim-scene" + (paths ? " junction" : ""), children: [
    title,
    h("div", { className: "outcome-scroll", children: [
      h("article", { className: "outcome-copy", children: [
        run.resultChoice && r("p", { className: "outcome-choice", children: "“" + run.resultChoice + "”" }),
        r(Prose, { text: run.resultText, className: "outcome-text" }),
        run.resultNotes.length > 0 && r("ul", { children: run.resultNotes.map((value, i) =>
          r("li", { className: note(value), children: value }, i)) }),
      ] }),
      paths ? h("section", { className: "outcome-paths", children: [
        h("h3", { className: "font-display", children: [
          "Choose your route",
          r("span", { children: "+2 echoes" }),
        ] }),
        next,
      ] }) : run.hp > 0 && preview && !pending &&
        h("button", { type: "button", className: "outcome-next", onClick: details, children: [
          r("b", { children: "Next   /   " + xn[preview.kind] + "  ⓘ" }),
          r("span", { children: dc(preview, run) }),
        ] }),
    ] }),
    !paths && advance,
  ] }, run.index);
}
