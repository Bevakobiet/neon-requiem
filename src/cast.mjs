// A choice made here is a draft. Looking at another pairing, a locked
// portrait or a legacy Echo must not alter the run behind the title.
import { ae, Cn, h, qe, r } from "./runtime.mjs";
import { Te } from "./art.mjs";
import { Ft, Yt, ce, ie, ne, e1 } from "./catalog.mjs";
import { g1, ns, ni } from "./engine.mjs";
import { Mark } from "./marks.mjs";
import { useSwipe } from "./swipe.mjs";

function faces(stage, meta) {
  const list = (stage === "self" ? Ft : Yt).map(person => ({
    person, name: person.name, art: person.art, id: person.id,
    locked: !!person.locked && !ni(meta, stage + "-" + person.id),
    cost: ns.find(item => item.refId === person.id)?.cost ?? 0,
  }));
  if (stage === "echo") for (const legacy of meta.legacyEchoes ?? []) {
    const self = ce(legacy.charId), person = ie(legacy.echoId);
    list.push({ person, legacy, id: legacy.id, art: self.art,
      name: self.name.split(" ")[0] + " + " + person.name.split(" ")[0] });
  }
  return list;
}

function Portraits({ list, stage, index, select, Icon }) {
  const track = Cn(null);
  qe(() => {
    const el = track.current;
    const target = el.children[index];
    el.scrollLeft = target.offsetLeft - (el.clientWidth - target.offsetWidth) / 2;
  }, [index, stage]);
  const arrow = (label, step, icon) => r("button", { type: "button", "aria-label": label + " " + stage,
    className: "cast-arrow", onClick: () => select(index + step), children: r(Icon, { name: icon, size: 20 }) });
  return h("nav", { className: "cast-nav", "aria-label": stage === "self" ? "Selves" : "Echoes", children: [
    arrow("Previous", -1, "left"),
    r("div", { ref: track, children: list.map(({ art, name, id, locked, legacy }, i) => h("button", {
      type: "button", "aria-current": i === index ? "true" : undefined,
      "aria-label": stage + " " + (i + 1) + " of " + list.length + ", " + name +
        (locked ? ", unlock at the Office" : legacy ? ", Closed Account" : ""),
      onClick: () => select(i), children: [
        r(Te, { art, label: "", className: "absolute inset-0", eager: true }),
        locked && r("span", { children: r(Icon, { name: "lock", size: 14 }) }),
        legacy && r("span", { children: "◆" }),
      ],
    }, id)) }),
    arrow("Next", 1, "right"),
  ] });
}

function SelfStats({ person, open, Icon }) {
  const items = [["Health", person.hp, 120], ["Attack", person.atk, 18],
    ["Guard", person.guard, 60, "%"], ["Crit", person.crit, 25, "%"]];
  return h("div", { className: "cast-details", children: [
    r("dl", { className: "cast-stats", children: items.map(([label, value, max, unit]) =>
      h("div", { style: { "--score": Math.min(100, value / max * 100) + "%" }, children: [
        r("dt", { children: label }), r("dd", { children: value + (unit ?? "") }),
      ] }, label)) }),
    r("p", { className: "cast-checks", children:
      "Story checks  ·  Might " + person.might + "  ·  Wits " + person.wits + "  ·  Heart " + person.heart }),
    person.passive && r("p", { className: "cast-passive", children: person.passive }),
    r("div", { className: "cast-hand", children: person.skills.map(id => {
      const skill = ne(id);
      return h("button", { type: "button", className: skill.family,
        "aria-label": "Inspect " + skill.name + ", " + skill.cost + " energy",
        onClick: () => open({ kind: "skill", id, candidate: person.id }),
        children: [
          r(Mark, { name: skill.family, size: 20 }), r("b", { children: skill.name }),
          h("span", { children: [r(Icon, { name: "charge", size: 13 }), skill.cost] }),
        ] }, id);
    }) }),
  ] });
}

function EchoRule({ self, person, legacy }) {
  const [title, ...body] = person.rule.split(" — ");
  const pair = e1[self.id + "+" + person.id];
  return h("div", { className: "cast-details", children: [
    h("p", { className: "cast-rule", children: [r("b", { children: title }), " · ", body.join(" — ")] }),
    r("p", { className: "cast-prices", children: person.shopNote }),
    legacy && r("p", { className: "cast-passive", children:
      "Carries " + ne(legacy.skillId).name + " into the run. Died in Act " + legacy.act + "." }),
    pair && r("p", { className: "cast-pair font-prose", children: pair }),
  ] });
}

function Conditions({ settings, meta, preset, setPreset, play }) {
  const difficulty = preset.difficulty ?? settings.difficulty ?? "standard";
  const tide = preset.tideLevel ?? settings.tideLevel ?? 0;
  const options = (key, title, values, selected) => r("div", {
    className: "cast-options", role: "radiogroup", "aria-label": title,
    children: values.map(choice => r("button", { type: "button", role: "radio", "aria-checked": choice === selected,
      onClick: () => { if (selected !== choice) play("toggle"); setPreset({ ...preset, [key]: choice }); },
      children: choice,
    }, choice)),
  });
  return h("div", { className: "cast-conditions", children: [
    options("difficulty", "Difficulty preset", ["story", "standard", "brutal"], difficulty),
    r("p", { children: difficulty === "story" ? "Enemy damage −60%. Double healing. Marked Story." :
      difficulty === "brutal" ? "Enemy damage +25%. Earn 25% more echoes." : "Earn echoes even in defeat." }),
    (meta.fullClears ?? 0) > 0 ? h("div", { className: "cast-tide", children: [
      r("b", { children: "Tide" }),
      options("tideLevel", "Tide Level", [0, 1, 2, 3, 4, 5], tide),
      tide > 0 && r("p", { children: g1.slice(0, tide).map(affix => affix.name).join(" · ") }),
    ] }) : r("span", { children: "Beat Act II to open Tide 1–5." }),
  ] });
}

function bio(person, echo) {
  return {
    kind: "bio", title: person.name, art: person.art, accent: person.accent, sub: person.epithet,
    body: echo ? [person.bio, "Tier 2 · " + person.tier2, "Tier 3 · Signature · " + person.signature,
      "Severed · " + person.severed, person.favors].join("\n\n") : person.bio,
  };
}

export function Cast({ stage, meta, settings, selfIndex, echoIndex, pickSelf, pickEcho, start, open, go, play, Icon, Action }) {
  const echo = stage === "echo";
  const list = faces(stage, meta);
  const index = (echo ? echoIndex : selfIndex) % list.length;
  const { id, art, person, name, locked, cost, legacy } = list[index];
  const self = Ft[selfIndex % Ft.length];
  const firstName = person.name.split(" ")[0];
  const [preset, setPreset] = ae({});
  const select = position => {
    if (position === index) return;
    play("flip");
    (echo ? pickEcho : pickSelf)((position + list.length) % list.length);
  };
  const surface = useSwipe(delta => select(index + delta));
  qe(() => { surface.current.scrollTop = 0; }, [index, stage]);
  const credit = legacy ? "Closed Account · Legacy Echo" :
    (echo ? "Bond with " + self.name.split(" ")[0] : person.role + (meta.cleared.includes(id) ? " · File closed" : "")) +
    (locked ? " · Office unlock" : "");
  function commit() {
    if (locked) { play("confirm"); go("office"); }
    else if (echo) start(self.id, person.id, legacy ?? null, preset);
    else { play("confirm"); setPreset({}); go("echo"); }
  }
  return h("div", { className: "nr-cast pt-safe", children: [
    h("header", { children: [
      r("h2", { className: "font-display", children: echo ? "Bond an echo" : "Choose your self" }),
      r("button", { type: "button", onClick: () => go(echo ? "self" : "home"), children: echo ? "Selves" : "Back" }),
    ] }),
    h("div", { className: "cast-body", ref: surface, children: [
      h("article", { className: "cast-card anim-fade", children: [
        h("div", { className: "cast-art", children: [
          r(Te, { art, label: name, className: "absolute inset-0", eager: true }),
          r("button", { type: "button", className: "cast-expand", "aria-label": "Expand painting: " + name,
            onClick: () => open({ kind: "art", art, title: name, accent: person.accent }),
            children: r(Icon, { name: "expand", size: 18 }) }),
          r("span", { className: "cast-credit", children: credit }),
          h("div", { className: "cast-name", children: [
            r("h3", { className: "font-display", "aria-live": "polite", children: name }),
            h("button", { type: "button", onClick: () => open(bio(person, echo)),
              "aria-label": echo ? "Their story + Bond tiers" : "Story",
              children: [echo ? "Bond tiers" : "Story", r(Icon, { name: "info", size: 14 })] }),
          ] }),
          r("p", { className: "font-prose", children: legacy ? "“" + legacy.deathLine + "”" : person.epithet }),
        ] }),
        echo ? r(EchoRule, { self, person, legacy }) : r(SelfStats, { person, open, Icon }),
      ] }, stage + id),
      echo && r(Conditions, { settings, meta, preset, setPreset, play }),
    ] }),
    r(Portraits, { list, stage, index, select, Icon }),
    r("div", { className: "cast-commit", children: r(Action, {
      tone: locked ? "ghost" : "magenta", onClick: commit,
      sub: locked ? "The Broker’s Office  ·  " + meta.echoes + " of " + cost + " echoes" : undefined,
      children: locked ? "Unlock " + firstName : echo ? "Begin — Act 1, the Drowned Market" : "Choose " + firstName + "  ›",
    }) }),
  ] });
}
