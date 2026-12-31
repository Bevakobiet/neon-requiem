import { r, h, ae, qe } from "./runtime.mjs";
import { useSwipe } from "./swipe.mjs";
import { Te } from "./art.mjs";
import { ce, fa, ie, ne } from "./catalog.mjs";
import { Meter, Pair } from "./crew.mjs";
import { Lo, ai, skillStats, strikeInfo, ye, _e } from "./engine.mjs";
import { skillCharge } from "./offers.mjs";
import { response, focusText } from "./tempo.mjs";
import { Mark } from "./marks.mjs";

const ink = { attack: "sword", debuff: "curse", charge: "charge", shield: "shield", heavy: "heavy" };

function Numbers({ frame, target }) {
  const items = frame?.items.filter(fx => fx.target === target && fx.text !== "+0 HP") ?? [];
  if (!items.length) return null;
  const rank = { crit: 0, heavy: 1, dmg: 2, heal: 3, shield: 4, burn: 5, status: 6 };
  const [main, ...other] = items.sort((a, b) => rank[a.kind] - rank[b.kind]);
  const part = ["hit", "anticipate", "stopped"].includes(frame.step) ? "out" : "back";
  return h("div", { className: "duel-impact " + target, "aria-hidden": true, children: [
    r("strong", { className: main.kind, children: main.text }),
    ...other.map((fx, index) => r("span", { className: fx.kind, children: fx.text }, index)),
  ] }, part);
}

function Effects({ fight, player, open, disabled }) {
  const stats = player
    ? [["shield", fight.playerShield, "Shield " + fight.playerShield],
       ["weak", fight.playerWeak, "Weak " + fight.playerWeak + "t"],
       ["burn", fight.playerBurnTurns, "Burn " + fight.playerBurnDmg + "×" + fight.playerBurnTurns]]
    : [["shield", fight.shield, "Shield " + fight.shield],
       ["burn", fight.burnTurns, "Burn " + fight.burnDmg + "×" + fight.burnTurns],
       ["weak", fight.weakTurns, "Weak " + fight.weakTurns + "t"],
       ["intent", fight.charged, "Charged"],
       ["stun", fight.stunCooldown, "Poise " + fight.stunCooldown + "t"]];
  return r("div", { className: "duel-effects", children: stats.filter(([, on]) => on > 0).map(([id, , label]) =>
    r("button", { type: "button", className: id, disabled, onClick: () => open({ kind: "status", id }),
      "aria-label": (player ? "You" : "Foe") + ", " + label + ". Show the math", children: r("span", { children: label }),
    }, id)),
  });
}

function skillLine(run, base, settings) {
  const s = skillStats(run, base, settings), effects = [];
  if (s.dmgMult) {
    const { low, high, crit, minimum, maximum } = strikeInfo(run, s);
    effects.push(crit === 100 ? "Crit " + minimum + "–" + maximum : low + "–" + high);
  }
  if (s.selfHp) effects.push("−" + s.selfHp + " HP");
  if (s.heal) effects.push("+" + s.heal + " HP");
  if (s.shield) effects.push("+" + s.shield + " shield");
  if (s.burnDmg) effects.push("Burn " + s.burnDmg + "×" + s.burnTurns);
  if (s.weakTurns) effects.push("Weak " + s.weakTurns + "t");
  if (s.stunChance) effects.push(run.combat.stunCooldown ? "Poise" : s.stunChance + "% stun");
  if (s.interrupt && (run.combat.charged || !effects.length)) effects.push("interrupt");
  if (s.delay) {
    const foe = fa(run.combat.enemyId);
    effects.push(foe.boss || foe.mini || foe.elite ? "resists delay" : "delay");
  }
  if (s.bait) effects.push("bait");
  if (s.dull) effects.push("dull " + (s.dull + (_e(run, "sluice-key") ? 4 : 0)));
  if (s.redirect) effects.push("redirect");
  if (s.energyGain) effects.push("+" + s.energyGain + " EN");
  if (s.drain) effects.push("drain " + s.drain + "%");
  return effects.join(" · ");
}

function Threat({ run, settings, plan, selected, frame, open, Icon }) {
  const f = run.combat;
  const foe = fa(f.enemyId);
  const { type, label } = f.intent;
  const seize = run.echoId === "juno" && !run.severed && ye(run) >= 3 && !f.signatureUsed;
  const action = f.intent.hits > 1 ? label + " · " + f.intent.hits + " hits" : label;
  const threat = type === "charge" ? "Charging"
    : type === "shield" ? "Defending"
    : type === "debuff" ? label + (foe.debuff === "burn" ? " · Burn 4×3" : " · Weak next turn")
    : action + (f.weakTurns ? " · Weakened" : "");
  const note = selected ? focusText(plan) : type === "charge" ? "Heavy next turn. Interrupt or guard."
    : type === "shield" ? (seize ? "Juno will seize the shield if it rises" :
      "Raises " + (foe.boss ? 18 : foe.mini ? 15 : 11) + " shield")
    : plan.blow + " damage" + (plan.shield ? " · " + plan.reaches + " to HP after shield" : f.intent.hits > 1 ? " · Combined damage" : "");
  const forecast = [selected === "attack" && strikeInfo(run).crit + "% crit", note, !selected && plan.burn && "Burn −" + plan.burn + " HP now",
    !selected && plan.fatal && "Lethal risk"].filter(Boolean).join(" · ");
  const stroke = frame?.step;
  const title = frame ? ["windup", "hit"].includes(stroke) ? "Your move" :
    stroke === "down" ? foe.name + " falls" : stroke === "phase" ? "Pattern change" :
    ["stopped", "counter"].includes(stroke) ? "Countered" : "Enemy move" : threat;
  const sub = frame ? frame.detail : forecast;
  const showNumbers = !frame && !selected && type !== "shield" && type !== "charge";
  return h("div", { className: "nr-forecast duel-threat " + type + (!frame && plan.fatal ? " lethal" : ""),
    role: "status", "aria-live": frame ? "off" : "polite", "aria-label": frame ? title + ". " + sub : "Enemy intent: " + threat + ". " +
      (plan.blow != null ? plan.blow + " damage before shield with " + plan.name + ". " : "") + focusText(plan),
    children: [
      r("button", { type: "button", className: "duel-symbol", disabled: !!frame,
        "aria-label": "What do intent icons mean?", onClick: () => open({ kind: "status", id: "intent" }),
        children: r(Icon, { name: frame ? "spark" : ink[type] ?? "sword", size: 20 }),
      }),
      h("div", { className: "duel-tell", children: [
        r("strong", { children: title }),
        r("span", { children: showNumbers ? sub.replace(/^\d+ damage( · )?/, "") || "Incoming damage" : sub }),
      ] }),
      showNumbers && r("b", { className: "duel-damage", children: plan.blow }),
      f.enemyId === "operator" && f.shield > 0 && !frame && r("p", { className: "duel-wire",
        children: plan.strip ? `Crossed wires · ${f.lastFamily} → ${ne(selected.slice(6)).family} strips ${plan.strip} shield`
          : f.lastFamily ? `Switch from ${f.lastFamily} to strip ${Math.min(12, f.shield)} shield.`
          : "Change skill family to strip up to 12 shield.",
      }),
    ] });
}

// A turn is only committed here or by the explicit Use button in an
// inspector. During a preview even changing to a free action is a preview.
export function Arena({ state, frame, summary, open, toggleSound, togglePlan, play, commit, skip, Icon }) {
  const { run, settings, meta } = state;
  const fight = run.combat, foe = fa(fight.enemyId), actor = ce(run.charId), echo = ie(run.echoId);
  const [page, go] = ae(0), [selected, setSelected] = ae(null);
  const hand = useSwipe(delta => flip(page + delta));
  const pageCount = Math.ceil(run.skills.length / 4);
  const disabled = !!frame;
  const planning = !!settings.previewMoves;
  const active = disabled ? null : selected;
  const plan = response(run, settings, active ?? "attack");
  const guard = response(run, settings, "guard");
  const attack = strikeInfo(run);
  const energy = guard.gain;
  const heal = Math.min(run.maxHp - run.hp, settings.story || settings.difficulty === "story" ? 44 : 22);
  const sound = settings.sound && !settings.audio?.muted;
  const boss = foe.boss || foe.mini;
  const position = Lo(run);
  // Each page contributes to the same grid cell. A short last page mustn't
  // pull the attack keys away from a player's thumb.
  const pages = Array.from({ length: pageCount }, (_, i) => run.skills.slice(i * 4, i * 4 + 4));
  qe(() => { setSelected(null); }, [fight.turn, !!frame, planning]);

  function flip(n) {
    if (disabled || pageCount < 2 || n === page) return;
    go((n + pageCount) % pageCount);
    setSelected(null);
    play("flip");
  }
  function choose(id) {
    if (disabled) return;
    const pick = response(run, settings, id);
    if (planning || selected || pick.protected) {
      setSelected(id === selected ? null : id);
      play("ready");
    } else commit(id);
  }
  const ui = (label, icon, onClick, always = false) => r("button", {
    type: "button", className: "duel-tool", "aria-label": label, disabled: !always && disabled, onClick,
    children: r(Icon, { name: icon, size: 19 }),
  });
  const basic = (id, label, detail, available = true, description) => h("button", {
    type: "button", className: "duel-key " + id, "data-move": id, "aria-pressed": active === id, "aria-label": description ?? label + ". " + detail,
    disabled: disabled || !available, onClick: () => choose(id), children: [
      r(Mark, { name: id, size: 22 }),
      r("b", { children: label }),
      r("span", { children: detail }),
    ],
  });
  const skill = id => {
    const spec = ne(id);
    const { required: cost, spent, label: energyLabel } = skillCharge(run, spec, fight);
    const fresh = !meta.inspectedSkills?.includes(id);
    const affordable = !spec.selfHp || spec.selfHp < run.hp;
    const usable = affordable && fight.energy >= cost;
    const inspect = () => open({ kind: "skill", id });
    const saving = spent < cost ? "Spend " + spent + " EN · " : "";
    const detail = affordable ? saving + skillLine(run, spec, settings) : "Need >" + spec.selfHp + " HP";
    const armed = active === "skill:" + id;
    const label = `${spec.name}, ${energyLabel}. ${spec.family}. ${ai(run, spec, settings)}` +
      (fresh ? ". New skill. Inspect before first use." : "") + (usable ? "" : affordable ? " Not enough energy." : " Heal first.");
    return h("div", { className: "duel-skill " + spec.family + (armed ? " chosen" : ""), children: [
      h("button", { type: "button", "aria-label": label, "data-move": "skill:" + id, "aria-pressed": armed, disabled: disabled || !usable,
        onClick: fresh ? inspect : () => choose("skill:" + id), children: [
          h("span", { className: "skill-head", children: [
            r("b", { children: spec.name }),
            h("span", { className: "skill-cost", children: [r(Icon, { name: "charge", size: 12 }), String(cost)] }),
          ] }),
          r("span", { className: "skill-note", children: detail }),
        ] }),
      h("button", { type: "button", "aria-label": "Inspect " + spec.name, className: "skill-lens",
        disabled, onClick: inspect, children: [
          r(Mark, { name: spec.family, size: 20 }),
          r("span", { children: fresh ? "New" : "ⓘ" }),
        ] }),
    ] }, id);
  };
  const phase = fight.phase2;
  const stance = frame?.items.find(fx => fx.target === "player" && ["heavy", "dmg", "heal", "shield", "burn"].includes(fx.kind))?.kind;
  const markup = h("div", { className: "duel-strip", children: [
    h("button", { type: "button", disabled, onClick: () => open({ kind: "menu" }),
      "aria-label": `Route map, ${position}. Tap for the map.`, className: "duel-position",
      children: [r(Mark, { name: "tide", size: 17 }), position, (run.cheated || settings.story || settings.freeRerolls) ? " · PRIV" : ""],
    }),
    run.rail && r("button", { type: "button", className: "duel-logbook", "aria-label": "Line log, view crew and cables",
      disabled, onClick: () => open({ kind: "line" }), children: "Line log" }),
    ui(sound ? "Mute sound" : "Unmute sound", sound ? "sound" : "mute", toggleSound, true),
    ui("Help and glossary", "help", () => open({ kind: "glossary" })),
    ui("Run menu", "menu", () => open({ kind: "menu" })),
  ] });
  const words = summary || fight.callout;
  const advice = !settings.hintsDone ? "You act first. Tap a move or preview it." : "Your move";
  const explain = active ? (plan.fatal ? "Risk of death" : plan.name) : planning ? "Choose to preview" : advice;
  const hurt = frame?.items.some(f => f.target === "enemy" && ["crit", "dmg", "burn"].includes(f.kind));
  return h("section", {
    className: "nr-fight duel", "aria-label": "Combat", "data-step": frame?.step ?? "ready",
    "data-impact": hurt ? (frame.crit && frame.step === "hit" ? "critical" : "strike") : "",
    "data-hits": frame?.step === "reply" ? fight.intent.hits : undefined,
    "data-stance": stance ?? "", "data-action": frame?.move ?? "", "data-turn": fight.turn,
    onKeyDownCapture: event => {
        if (event.key === "Escape") setSelected(null);
    },
    children: [
      h("div", { className: "duel-stage", children: [
        r(Te, { art: foe.art, label: foe.name, eager: true, className: "duel-portrait absolute inset-0", accent: foe.accent }),
        r("div", { className: "duel-shade", "aria-hidden": true }),
        markup,
        h("div", { className: "duel-identity", children: [
          h("div", { className: "duel-kicker", children: [
            r("span", { children: `Turn ${fight.turn}` }),
            (boss || foe.elite) && r("span", { children: foe.boss ? "Act boss" : foe.mini ? "Gate" : "Elite" }),
            phase && r("span", { className: "duel-phase", children: "Phase II", "aria-hidden": true }),
          ] }),
          h("button", { className: "duel-name", type: "button", "aria-label": "Inspect " + foe.name,
            disabled, onClick: () => open({ kind: "enemy" }), children: [
              r("h2", { className: "font-display", children: foe.name }),
              r(Icon, { name: "info", size: 16 }),
            ] }),
          phase && r("p", { className: "duel-phase-note", "aria-label": "Phase II", children: "New pattern · +2 ATK, +16 shield. Burn and Weakness cleared." }),
        ] }),
        h("div", { className: "duel-foe-stats", children: [
          h("div", { className: "duel-health", children: [
            r(Effects, { fight, player: false, open, disabled }),
            h("span", { children: [r("b", { children: String(Math.max(0, fight.hp)) }), " / " + fight.maxHp] }),
          ] }),
          r(Meter, { hp: fight.hp, max: fight.maxHp, side: "Enemy" }),
        ] }),
        h("div", { className: "duel-expand", children: [
          ui("Expand painting: " + foe.name, "expand", () => open({ kind: "art", art: foe.art, title: foe.name, accent: foe.accent })),
        ] }),
        hurt && frame.step === "hit" && r("div", { className: "duel-cut", "aria-hidden": true }),
        r(Numbers, { frame, target: "enemy" }),
        frame?.step === "down" && r("div", { className: "duel-win font-display", children: "Victory" }),
        frame && r("button", { type: "button", className: "duel-skip", "aria-label": "Skip animation", onClick: skip,
          children: r("span", { children: "Skip ›" }) }),
      ] }),
      h("div", { className: "duel-console", children: [
        r(Threat, { run, settings, plan, selected: active, frame, open, Icon }),
        h("div", { className: "duel-player", children: [
          r(Pair, { run, open, disabled }),
          h("div", { className: "duel-player-stats", children: [
            h("div", { className: "duel-health", children: [
              h("div", { className: "duel-holder", children: [
                h("strong", { children: [actor.name.split(" ")[0], r("em", { children: " + " + echo.name.split(" ")[0] })] }),
                r(Numbers, { frame, target: "player" }),
              ] }),
              h("span", { children: [r("b", { children: String(Math.max(0, run.hp)) }), " / " + run.maxHp] }),
            ] }),
            r(Meter, { hp: run.hp, max: run.maxHp, side: "Player" }),
            r(Effects, { fight, player: true, open, disabled }),
          ] }),
          h("button", { type: "button", className: "duel-journal", "aria-label": "Open combat log", disabled,
            onClick: () => open({ kind: "log" }), children: [
              r("span", { "aria-hidden": true, children: "≡" }), "Log",
            ] }),
        ] }),
        h("section", { className: "nr-controls duel-controls", "aria-label": "Moves", children: [
          h("div", { className: "duel-command", children: [
            h("button", { className: "duel-energy", type: "button", "aria-label": `Energy ${fight.energy} of 6. Show rules`,
              onClick: () => open({ kind: "status", id: "energy" }), disabled, children: [
                r(Icon, { name: "charge", size: 15 }),
                r("b", { children: fight.energy }),
                r("span", { children: "/6" }),
                r("span", { className: "duel-cells", "aria-hidden": true, children: Array.from({ length: 6 }, (_, i) =>
                  r("i", { className: fight.energy > i ? "lit" : "" }, i)) }),
              ] }),
            active ? h("div", { className: "duel-confirm", children: [
              r("button", { type: "button", "aria-label": "Cancel preview", onClick: () => setSelected(null), children: "Cancel" }),
              r("button", { type: "button", "aria-label": "Commit " + plan.name, className: plan.fatal ? "risk" : "",
                onClick: () => commit(active), children: (active === "smoke" ? "Flee now" : "Use " + plan.name) + " ›",
              }),
            ] }) : h("div", { className: "duel-mode", children: [
              r("span", { className: "duel-ready", children: disabled ? "" : explain }),
              r("button", { type: "button", disabled, "aria-pressed": planning, "aria-label": "Preview moves",
                onClick: togglePlan, children: planning ? "Preview ✓" : "Preview" }),
            ] }),
          ] }),
          h("div", { className: "nr-basics duel-basics", children: [
            basic("attack", "Attack", `${attack.low}–${attack.high} dmg`, true, `Attack. ${attack.low}–${attack.high} damage. ${attack.crit}% critical chance.`),
            basic("guard", "Guard", guard.blow || guard.burn ? `Take ${guard.reaches + guard.burn}` : energy ? `+${energy} EN` : "Full EN", true,
              `Guard. Cuts the telegraphed blow by ${run.guard} percent. ${focusText(guard)}`),
            basic("stim", "Stim ×" + run.stims, !run.stims ? "Empty" : heal ? "+" + heal + " HP" : "Full HP", run.stims > 0),
            run.act === 3
              ? basic("fuse", "Fuse ×" + run.rail.fuses, "Cancel", run.rail.fuses > 0,
                `Fuse, ${run.rail.fuses} left. Cancel the entire move. Existing Burn persists.`)
              : basic("smoke", "Smoke ×" + (run.smokes ?? 0), boss ? "Locked" : "Flee", !!run.smokes && !boss,
                `Smoke bomb, ${run.smokes ?? 0} left. Flee this non-boss fight with no spoils.`),
          ] }),
          r("div", { className: "nr-skills duel-hand", ref: hand,
            children: pages.map((items, i) => r("div", {
              className: "duel-skills" + (pageCount > 1 ? " paged" : ""),
              "aria-hidden": page !== i, inert: page !== i,
              children: items.map(skill),
            }, i)),
          }),
          pageCount > 1 && h("nav", { className: "duel-pages", "aria-label": "Skill pages", children: [
            r("button", { type: "button", disabled, "aria-label": "Previous skills page", onClick: () => flip(page - 1), children: "‹" }),
            ...Array.from({ length: pageCount }, (_, i) => r("button", { type: "button", disabled,
              "aria-label": `Skills page ${i + 1} of ${pageCount}`, "aria-current": page === i ? "page" : undefined,
              onClick: () => flip(i), children: pages[i].length === 1 ? String(4 * i + 1) : `${4 * i + 1}–${4 * i + pages[i].length}`,
            }, i)),
            r("button", { type: "button", disabled, "aria-label": "Next skills page", onClick: () => flip(page + 1), children: "›" }),
          ] }),
        ] }),
        h("button", { type: "button", disabled, className: "duel-recap", onClick: () => open({ kind: "log" }),
          "aria-label": "Recent combat, see full log", children: [
            r("span", { role: "status", "aria-live": frame ? "off" : "polite",
            children: frame ? frame.math : words || `${attack.crit}% crit · ${energy ? "Guard restores +" + energy + " energy" : "Energy full"}` }),
          ] }),
      ] }),
    ],
  });
}
