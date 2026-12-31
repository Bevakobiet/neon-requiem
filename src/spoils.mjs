import { r, h, ae, qe, Cn } from "./runtime.mjs";
import { Te, preparePaintings } from "./art.mjs";
import { ne, fa, bn, Bo, ce, ie } from "./catalog.mjs";
import { Mark } from "./marks.mjs";
import { offerInfo, resonanceExample, improvement } from "./offers.mjs";
import { dockHeal } from "./engine.mjs";

const colours = {
  keepsake: ["Keepsake", "drownedwedding"],
  stim: ["Supply", "surgeon"],
  token: ["Courier", "pip"],
  scrip: ["Salvage", "debtoffice"],
  mod: ["Body mod", "hound"],
  heal: ["Recovery", "noodles"],
};
const schools = { Static: "tickerwraith", Aegis: "floodgate", Sever: "enforcer", Ember: "belltower", Ledger: "archive" };

function face(item) {
  if (item.kind === "skill") {
    const skill = ne(item.refId);
    return [skill.family + " skill", schools[skill.family], skill.family, skill.name];
  }
  const [label, art] = colours[item.kind] ?? ["Supply", "district"];
  return [label, art, item.kind, item.name];
}

export function Gains({ item, run, settings }) {
  const info = offerInfo(run, item, settings);
  const [, , family] = face(item);
  return h("div", { className: "nr-gains " + family, children: [
    r(Mark, { name: family, size: 28 }),
    h("div", { children: [
      r("b", { children: info.detail }),
      info.synergy && r("p", { children: info.synergy }),
    ] }),
  ] });
}

// A shop visit can include both a free reroll and limited, paid ones.
// Keep the cost on the same key. Another control or Escape disarms it.
export function StockReroll({ paid, price, play, Action, disabled, onClick }) {
  const [pending, arm] = ae(false);
  const ref = Cn(null);
  qe(() => {
    if (!pending) return;
    const cancel = event => { if (!ref.current?.contains(event.target)) arm(false); };
    document.addEventListener("pointerdown", cancel);
    return () => document.removeEventListener("pointerdown", cancel);
  }, [pending]);
  return r("div", { className: "nr-shop-reroll", ref, onBlur: () => arm(false),
    onKeyDown: e => { if (e.key === "Escape") arm(false); },
    children: r(Action, { tone: pending ? "amber" : "ghost", disabled, sub: price,
      children: pending ? "Confirm reroll" : "Reroll",
      onClick: () => {
        if (paid && !pending) { play("tap"); arm(true); return; }
        arm(false);
        onClick();
      },
    }),
  });
}

// Show only what improves at this stop. The adjacent lens opens every
// modifier. Reserving a level with no immediate gain takes a second tap.
export function DryDock({ run, settings, open, play, choose, Action, Icon, title }) {
  const upgrades = run.skills.map(ne).map(base => ({ base, info: improvement(run, base, settings) }))
    .filter(item => item.info);
  const repair = Math.min(run.maxHp - run.hp, dockHeal(run));
  const pay = Math.min(run.debt, Math.floor(run.scrip / 2));
  const empty = !repair && !pay && !upgrades.length;
  const [pending, arm] = ae(null);
  const active = Cn(null);
  qe(() => {
    if (!pending) return;
    const cancel = event => { if (!active.current?.contains(event.target)) arm(null); };
    document.addEventListener("pointerdown", cancel);
    return () => document.removeEventListener("pointerdown", cancel);
  }, [pending]);
  const commit = (id, guarded, data) => {
    if (guarded && pending !== id) {
      play("ready");
      arm(id);
      return;
    }
    arm(null);
    choose(data);
  };
  return h("div", { className: "nr-dock anim-scene flex h-full flex-col overflow-hidden",
    onKeyDown: event => { if (event.key === "Escape") arm(null); },
    children: [
      title,
      h("div", { className: "dock-scroll", children: [
        r("p", { className: "font-prose",
          children: "A hull on blocks, a kettle on a burner, nobody asking what the water took. One choice, then the Tide rises anyway." }),
        empty ? r(Action, { onClick: () => choose({ kind: "rest", repair: 0 }),
          sub: "Full health. No upgrades or debt payments available.", children: "Leave the Dry Dock" })
          : r(Action, { disabled: !repair, onClick: () => choose({ kind: "rest", repair }),
            sub: ["HP " + run.hp + " → " + (run.hp + repair), run.tideLevel >= 4 && "Thin Water ×½",
              run.keepsakes.includes("candle-stub") && "Candle Stub +50%"].filter(Boolean).join(" · "),
            children: repair ? "Rest and mend · +" + repair + " HP" : "Health full" }),
        upgrades.length > 0 && r("h3", { children: "Upgrade one skill" }),
        ...upgrades.map(({ base, info }) => {
          const { level, change, immediate } = info;
          const armed = pending === base.id;
          const name = (armed ? "Confirm upgrade " : "Upgrade ") + base.name + " to level " + level;
          return h("div", { className: "dock-row " + base.family + (armed ? " pending" : ""), children: [
            h("button", { type: "button", "aria-label": name + ". " + change,
              ref: armed ? active : null, onBlur: () => arm(null),
              onClick: () => commit(base.id, !immediate, { kind: "upgrade", base, level, change }),
              children: [
                r(Mark, { name: base.family, size: 23 }),
                h("span", { children: [
                  r("b", { children: (armed ? "Spend this stop on " : "") + base.name }),
                  r("span", { className: immediate ? "gain" : "caution", children: change }),
                ] }),
                r("small", { children: armed ? "Confirm" : "Lv " + level }),
              ] }),
            r("button", { type: "button", "aria-label": "Inspect " + base.name + " before upgrade",
              onClick: () => open({ kind: "skill", id: base.id }), children: r(Icon, { name: "info", size: 17 }) }),
          ] }, base.id);
        }),
        run.debt > 0 && r("div", { ref: pending === "debt" ? active : null, onBlur: () => arm(null),
          children: r(Action, { tone: "amber", disabled: !pay,
            sub: "Debt " + run.debt + " → " + (run.debt - pay) + " · scrip " + run.scrip + " → " + (run.scrip - pay * 2),
            onClick: () => commit("debt", true, { kind: "debt", pay }),
            children: pending === "debt" ? "Confirm · spend " + pay * 2 + " scrip" : "Pay down Debt · −" + pay }) }),
      ] }),
    ],
  });
}

export function Spoils({ state, inspect, acquire, reroll, skip, price, play, Icon }) {
  const { run, settings } = state;
  const { rewards, encounters, index } = run;
  const [choice, choose] = ae(null);
  const [pending, arm] = ae("");
  const passing = pending === "skip", replacing = pending === "reroll";
  const selected = rewards[choice];
  const node = encounters[index];
  const art = node?.id && ["combat", "mini"].includes(node.kind) ? fa(node.id).art :
    run.act === 2 ? "exchange" : "district";
  const guarantee = run.lastPity ? "Guaranteed skill dealt"
    : run.offersSinceSkill >= 2 ? "Next offer guarantees a skill"
    : run.offersSinceSkill === 1 ? "Skill guarantee · 1 of 2" : "";
  return h("section", { className: "nr-spoils", "aria-label": "Spoils", children: [
    h("header", { className: "spoils-head", children: [
      r(Te, { art, label: "", eager: true, className: "absolute inset-0" }),
      r("span", { className: "spoils-kicker", children: "Victory   /   Choose one" }),
      r("h2", { className: "font-display", children: "Spoils" }),
      r("button", { type: "button", "aria-label": "Expand painting: Spoils",
        onClick: () => inspect({ kind: "art", art, title: "Spoils", accent: "#ffd393" }),
        children: r(Icon, { name: "expand", size: 18 }),
      }),
    ] }),
    h("div", { className: "spoils-scroll", children: [
      r("p", { className: "spoils-story font-prose", children: run.rewardTitle }),
      guarantee && r("button", { type: "button", className: "spoils-rule", onClick: () => inspect({ kind: "status", id: "pity" }),
        children: guarantee + " ⓘ" }),
      ...rewards.map((item, i) => {
        const [type, art, family, name] = face(item);
        const { detail, synergy, unlock } = offerInfo(run, item, settings);
        const picked = i === choice;
        return h("div", {
          className: "nr-offer " + family + (picked ? " picked" : "") + (unlock ? " resonates" : ""),
          style: { "--order": i },
          children: [
            h("button", {
              type: "button", className: "offer-body", "aria-pressed": picked,
              "aria-label": "Select " + item.name, "aria-describedby": "changes-" + i,
              onClick: () => {
                arm("");
                if (!picked) play("ready");
                choose(i);
              },
              children: [
                h("span", { className: "offer-art", children: [
                  r(Te, { art, label: "", eager: true, className: "absolute inset-0" }),
                  r(Mark, { name: family, size: 25 }),
                ] }),
                h("span", { className: "offer-copy", children: [
                  r("span", { className: "offer-type", children: type }),
                  r("b", { className: "font-display", children: name }),
                  h("span", { id: "changes-" + i, children: [
                    r("span", { className: "offer-change", children: detail }),
                    synergy && r("span", { className: "offer-synergy", children: (unlock ? "◆ " : "") + synergy }),
                  ] }),
                ] }),
              ],
            }),
            h("button", { className: "offer-more", type: "button", "aria-label": "Inspect " + item.name,
              onClick: () => { arm(""); inspect({ kind: "reward", index: i }); },
              children: [r(Icon, { name: "info", size: 17 }), picked && r("span", { "aria-hidden": true, children: "✓" })],
            }),
          ],
        }, item.kind + "-" + item.name + i);
      }),
    ] }),
    h("footer", { className: "spoils-foot", children: [
      selected ? h("button", { type: "button", className: "offer-claim",
        onClick: () => acquire(choice),
        children: [r(Mark, { name: face(selected)[2], size: 22 }),
          r("b", { children: "Take " + face(selected)[3].replace(/^Take /, "") }), r("span", { children: "›" })],
      }) : r("button", { type: "button", className: "offer-help",
        onClick: () => { arm(""); inspect({ kind: "status", id: "pity" }); },
        children: passing ? "Skip gives up all three. Pick a card to cancel." :
          replacing ? "Spend a token to replace all three? Pick a card to cancel." :
          "Choose a card to keep   ·   Offer rules ⓘ",
      }),
      h("div", { className: "spoils-alt", children: [
        h("button", { type: "button", disabled: !run.tokens, "aria-pressed": replacing, className: replacing ? "costly" : "",
          "aria-label": (replacing ? "Confirm reroll" : "Reroll spoils") + ", costs 1 token, " + run.tokens + " left",
          onClick: () => {
            choose(null);
            if (replacing) { arm(""); return reroll(); }
            play("tap");
            arm("reroll");
          },
          children: [!replacing && r(Mark, { name: "token", size: 18 }), replacing ? "Confirm reroll" : "Reroll",
            r("small", { children: run.tokens ? (replacing ? "−1" : "1 of " + run.tokens) : "Empty" })],
        }),
        h("button", { type: "button", "aria-pressed": passing, className: passing ? "costly" : "",
          "aria-label": (passing ? "Tap again to skip" : "Skip spoils") + ", gain " + price + " scrip",
          onClick: () => {
            if (passing) return skip();
            choose(null);
            play("tap");
            arm("skip");
          },
          children: [passing ? "Confirm skip" : "Skip", r("small", { children: "+" + price + " scrip" })],
        }),
      ] }),
    ] }),
  ] });
}

const branchArt = {
  "sever-executioner": "enforcer", "sever-firstcut": "sable",
  "ember-kindling": "belltower", "ember-wildfire": "forger",
  "aegis-doctrine": "bram", "aegis-riposte": "vaultrevenant",
  "ledger-compound": "tradingfloor", "ledger-collections": "collector",
  "static-chain": "tickerwraith", "static-overcharge": "eelkeeper",
};
const relicArt = {
  "wedding-ring": "drownedwedding", "small-hours": "belltower",
  "ferryman-coin": "tam", "candle-stub": "shrine", "last-stamp": "pip",
  "porcelain-chip": "archivist", "ember-jar": "choirloft", "toll-receipt": "tollkeeper",
  "glass-eel": "eelkeeper", "widow-abacus": "debtoffice",
  "sluice-key": "floodgate", "margin-note": "archive",
};

export function prepareSpoils(run) {
  if (!["reward", "keepsake"].includes(run.phase)) return;
  const portraits = [ce(run.charId).art, ie(run.echoId).art];
  const offers = run.phase === "reward" ? run.rewards.map(item => face(item)[1])
    : run.keepsakeChoices.map(id => relicArt[id]);
  const backdrop = run.phase === "keepsake" ? "drownedwedding" : fa(run.encounters[run.index].id).art;
  return preparePaintings([...portraits, backdrop, ...offers]);
}

export function Resonance({ run, choose, inspect, head }) {
  const family = run.pendingResonance;
  const skills = run.skills.map(ne).filter(s => s.family === family);
  return h("section", { className: "nr-prize nr-resonance anim-scene " + family, children: [
    head,
    h("div", { className: "prize-list", children: [
      h("div", { className: "prize-info", children: [
        r("p", { children: "Choose one effect for the rest of this run." }),
        r("div", { className: "prize-hand", children: skills.map(s =>
          h("button", { type: "button", onClick: () => inspect({ kind: "skill", id: s.id }),
            "aria-label": "Inspect " + s.name, children: [r(Mark, { name: family, size: 17 }), s.name] }, s.id)),
        }),
      ] }),
      ...Bo.filter(m => m.family === family).map(choice => {
        const example = resonanceExample(run, choice);
        return h("button", { type: "button", className: "nr-branch",
          "aria-label": "Choose Resonance " + choice.name + ". " + choice.desc + " " + example,
          onClick: () => choose(choice),
          children: [
            r(Te, { art: branchArt[choice.id], label: "", eager: true, className: "absolute inset-0 branch-art" }),
            h("span", { className: "branch-name", children: [
              r(Mark, { name: family, size: 22 }), r("b", { className: "font-display", children: choice.name }),
              r("span", { "aria-hidden": true, children: "›" }),
            ] }),
            r("span", { className: "branch-rule", children: choice.desc }),
            example && r("span", { className: "branch-example", children: example }),
          ],
        }, choice.id);
      }),
    ] }),
  ] });
}

export function Keepsakes({ run, settings, choose, inspect, head }) {
  const [armed, arm] = ae(null);
  const elite = run.keepsakeAfter === "advance" && run.encounters[run.index]?.kind === "elite";
  // Also recover the payout from the sentence stored by pre-polish saves.
  const paid = elite && run.rewardTitle?.match(/\+\d+ scrip/)?.[0];
  const tokens = run.keepsakes.includes("last-stamp") ? "+2 tokens" : "+1 token";
  return h("section", { className: "nr-prize nr-keepsake anim-scene", children: [
    head,
    h("div", { className: "prize-list", children: [
      h("p", { className: "prize-info", children: [
        paid && r("b", { children: paid + " · " + tokens + ". " }), "Choose one for this run.",
      ] }),
      ...(run.keepsakeChoices ?? []).map(id => {
        const item = bn(id);
        if (!item) return null;
        const { detail, synergy } = offerInfo(run, { kind: "keepsake", refId: id }, settings);
        const confirm = armed === id;
        return h("div", { className: "nr-relic" + (confirm ? " armed" : ""), children: [
          h("button", { className: "relic-face", type: "button",
            "aria-label": (confirm ? "Confirm Keepsake " : "Take Keepsake ") + item.name +
              ". " + detail + ". " + synergy + (item.drawback && !confirm ? " Confirm to take the drawback." : ""),
            onClick: () => item.drawback && !confirm ? arm(id) : choose(item),
            children: [
              h("span", { className: "offer-art", children: [
                r(Te, { art: relicArt[id], label: "", eager: true, className: "absolute inset-0" }),
                r(Mark, { name: "keepsake", size: 24 }),
              ] }),
              h("span", { className: "offer-copy", children: [
                r("b", { className: "font-display", children: item.name }),
                synergy && r("span", { className: "offer-change", children: synergy }),
                r("span", { className: item.drawback ? "relic-risk" : "offer-change", children: detail }),
                confirm && r("strong", { children: "Tap again to take it" }),
              ] }),
            ],
          }),
          r("button", { type: "button", className: "relic-details", "aria-label": "Inspect " + item.name,
            onClick: () => { arm(null); inspect({ kind: "keepsake", id }); }, children: "ⓘ" }),
        ] }, id);
      }),
    ] }),
  ] });
}
