// Read the offer already on screen. Nothing here draws, rerolls or advances a run.
import { bn, ma, ne } from "./catalog.mjs";
import { d1, ea, f1, It, ja, skillStats, strikeInfo, ti, vn, Xh, zo } from "./engine.mjs";

const choices = {
  Sever: "finishers or a guaranteed crit",
  Ember: "energy or stronger Burns",
  Aegis: "more shield or reflection",
  Ledger: "healing or scrip against Weak foes",
  Static: "stun chance or refunds",
};
const effects = {
  "sever-executioner": "+30% damage below half enemy HP",
  "sever-firstcut": "first Sever always crits",
  "ember-kindling": "+1 energy per Burn tick",
  "ember-wildfire": "+2 Burn, 4 damage on ignition",
  "aegis-doctrine": "+50% shield",
  "aegis-riposte": "reflect 30% of shield damage",
  "ledger-compound": "vs Weak, heal 3 and cut Ledger costs",
  "ledger-collections": "vs Weak, +12 scrip and +1 energy",
  "static-chain": "+20% stun, interrupts Weaken",
  "static-overcharge": "stun or interrupt refunds cost and adds 10% crit",
};

// The second skill earns a choice. Neither specific effect is active yet.
// Selling a skill can leave an active resonance with fewer than two pieces.
function familyInfo(run, skill) {
  const { id, family } = skill;
  const active = ja(run, family);
  if (active) return { synergy: `${active.name} · ${effects[active.id]}`, unlock: "" };
  const count = ea(run, family);
  const name = `${family} Resonance`;
  if (count >= 2) return { synergy: `${name} ready`, unlock: "" };
  const next = count + Number(!run.skills.includes(id));
  return next === 2
    ? { synergy: `Unlocks ${name} · ${choices[family]}`, unlock: name }
    : { synergy: `${next}/2 ${family}`, unlock: "" };
}

export function familyHint(run, skill) {
  return familyInfo(run, typeof skill === "string" ? ne(skill) : skill).synergy;
}

// The v6 UI checks a base card against the current hand, while the resolver
// charges the already upgraded card. At rank two the activation threshold can
// exceed the deduction. Preserve both rules, including Isolde's free opener.
const ordinary = { firstSkillUsed: true, secondSkillUsed: true, weakTurns: 0 };
export function skillCharge(run, base, fight = ordinary) {
  const required = ti(run, fight, base);
  const spent = ti(run, fight, zo(run, base));
  const label = required === spent ? required + " energy" : "Need " + required + " energy · spend " + spent;
  return { required, spent, label };
}

// Compare a proposed Dry Dock choice without spending the stop, drawing
// anything, or using a temporary enemy's combat modifiers.
export function improvement(run, base, settings) {
  const level = (run.skillUpgrades?.[base.id] ?? 0) + 1;
  if (level > 2) return null;
  const current = { ...run, combat: null };
  const next = { ...current, skillUpgrades: { ...run.skillUpgrades, [base.id]: level } };
  const now = skillStats(current, base, settings), then = skillStats(next, base, settings);
  const range = (state, skill) => {
    const { low, high } = strikeInfo(state, skill);
    return low + "–" + high;
  };
  let change;
  if (then.dmgMult !== now.dmgMult) change = range(current, now) + " → " + range(next, then) + " damage";
  if (then.heal !== now.heal) change = now.heal + " → " + then.heal + " HP healed";
  if (then.shield !== now.shield) change = now.shield + " → " + then.shield + " shield";
  const from = skillCharge(current, base), to = skillCharge(next, base);
  if (from.required !== to.required || from.spent !== to.spent) {
    change = from.required + " → " + to.required + " energy";
    if (to.required !== to.spent) change += " to use · spend " + to.spent;
  }
  const immediate = !!change;
  if (!change) {
    if (level === 1) {
      const future = improvement(next, base, settings);
      if (future.immediate) change = "No gain yet · Lv 2 opens " + future.change;
    }
    change ??= "No stat or cost change";
  }
  return { level, change, immediate };
}

function skillDetail(run, base, settings) {
  const s = skillStats(run, base, settings);
  // Ordinary cost after always-on discounts, outside a particular fight.
  const { required, label } = skillCharge(run, base);
  const free = required > 0 && !run.severed && run.echoId === "isolde";
  const parts = [`${label}${free ? " (first free)" : ""}`];
  if (s.selfHp) parts.push(`−${s.selfHp} HP`);
  if (s.dmgMult) {
    const { low, high, crit } = strikeInfo(run, s);
    parts.push(`${low}–${high} dmg`);
    if (s.critBonus) parts.push(`${crit}% crit`);
  }
  if (s.heal) parts.push(`heal ${s.heal} HP`);
  if (s.shield) parts.push(`+${s.shield} shield`);
  if (s.burnDmg) parts.push(`Burn ${s.burnDmg}×${s.burnTurns}`);
  if (s.weakTurns) parts.push(`Weak ${s.weakTurns}t`);
  if (s.drain) parts.push(`${s.drain}% drain`);
  if (s.stunChance) parts.push(`${s.stunChance}% stun`);
  if (s.interrupt) parts.push("break charge");
  if (s.delay) parts.push("Delay ordinary foes");
  if (s.dull) parts.push(`Dull −${s.dull + (run.keepsakes?.includes("sluice-key") ? 4 : 0)}`);
  if (s.redirect) parts.push("redirect their blow");
  if (s.bait) parts.push("bait shield or charge");
  if (s.energyGain) parts.push(`+${s.energyGain} energy`);
  return parts.join(" · ");
}

function passive(run, item, settings) {
  const shield = n => run.resonances?.includes("aegis-doctrine") ? n * 1.5 : n;
  if (item.kind === "mod") {
    switch (ma(item.refId).flag) {
      case "ember": return "Basic attack · Burn 3×2";
      case "calves": return "Start fights with +1 energy";
      case "vialskin": return `Start fights with +${shield(10)} shield`;
      case "lungs": return "Heal 6 HP after each win";
      case "stomach": return vn(run, "stomach") ? "Food healing stays halved" : "Halves food healing";
    }
  }
  if (item.kind === "keepsake") {
    switch (item.refId) {
      case "wedding-ring": return `First Guard · +${shield(8)} shield, +1 extra energy`;
      case "small-hours": return "+1 energy every third turn";
      case "ferryman-coin": return "+20% scrip from combat loot";
      case "candle-stub": return "Heal 5 HP after wins · +50% Dock healing";
      case "last-stamp": return run.act === 1 ? "+1 token at Act II and per elite" : "+1 token per elite";
      case "porcelain-chip": return `Start fights with +${shield(6)} shield`;
      case "ember-jar": return vn(run, "ember") ? "Basic Burn already stronger" : "Basic attack · Burn 2×2";
      case "toll-receipt": return run.severed ? "Shop discount lost to Severance" : "−10% shop prices";
      case "widow-abacus": return "Debt thresholds rise by 15";
      case "sluice-key": return "Intent edits refund 1 energy · Dull +4";
      case "margin-note": return "Skills cost 1 less energy (min 1)";
    }
  }
  if (item.kind === "stim") return `Heal up to ${settings.story || settings.difficulty === "story" ? 44 : 22} HP in combat`;
  if (item.kind === "token") return "One reroll";
  if (item.kind === "patch") return "Heal up to 20 HP outside combat";
  if (item.kind === "smoke") return "Flee a fight · no spoils or echoes";
  return "";
}

const units = {
  atk: "ATK", crit: "% crit", guard: "% Guard", maxHp: "max HP", hp: "HP",
  scrip: "scrip", tokens: "token", stims: "stim", patches: "patch", smokes: "smoke", debt: "scrip debt",
};

export function offerInfo(run, item, settings = { difficulty: run.difficulty }) {
  const { kind, refId } = item;
  if (kind === "skill") {
    const skill = ne(refId);
    return {
      detail: skillDetail(run, skill, settings),
      ...familyInfo(run, skill),
      receipt: `Learned ${skill.name}`,
    };
  }

  if (kind === "keepsake" && run.keepsakes?.includes(refId)) {
    return { detail: "Already held", synergy: "", receipt: "Already held", unlock: "" };
  }

  // Resolve the item on a scratch copy so Story, Silas, Tide and stat caps
  // stay identical to play. The shop displays the price separately.
  const after = { ...run, mods: [...(run.mods ?? [])], debtThresholds: [...(run.debtThresholds ?? [])] };
  if (["food", "patch", "smoke", "maxhp"].includes(kind)) f1(after, { ...item, price: 0 }, settings);
  else d1(after, item, settings);

  const changes = [];
  for (const [key, unit] of Object.entries(units)) {
    const delta = (after[key] ?? 0) - (run[key] ?? 0);
    if (delta) {
      const sign = delta > 0 ? "+" : "−";
      changes.push(`${sign}${Math.abs(delta)}${unit.startsWith("%") ? "" : " "}${unit}`);
    }
  }
  let synergy = passive(run, item, settings);
  if (after.debt > run.debt) {
    if (synergy) changes.unshift(synergy);
    const warnings = [];
    if (!run.foreclosurePending && after.foreclosurePending) warnings.push("Foreclosure");
    if (!run.collectorPending && after.collectorPending) warnings.push("Collector");
    if (Xh(after) > Xh(run)) warnings.push(`+20% prices at ${It(after)[1]}+ debt`);
    synergy = warnings.join(" · ") || "Collected at the next shop";
  }
  let detail = changes.join(" · ");
  if (!detail) {
    detail = synergy || (kind === "heal" ? "+0 HP · full" : "No stat change");
    synergy = "";
  }
  const receipt = kind === "mod" ? `${ma(refId).name} installed` :
    kind === "keepsake" ? `Claimed ${bn(refId).name}` : detail;
  return { detail, synergy, receipt, unlock: "" };
}

// Show one concrete example from the current hand when a rule changes
// a printed value. This is a forecast only. Never grant a branch here.
export function resonanceExample(run, choice) {
  const current = { ...run, combat: null };
  const upgraded = { ...current, resonances: [...(current.resonances ?? []), choice.id] };
  const skills = run.skills.map(ne).filter(s => s.family === choice.family);
  const field = { "aegis-doctrine": "shield", "ember-wildfire": "burnDmg", "static-chain": "stunChance" }[choice.id];
  const skill = skills.find(s => s[field]);
  if (skill) {
    const from = skillStats(current, skill)[field];
    const to = skillStats(upgraded, skill)[field];
    const unit = { shield: " shield", burnDmg: " per tick", stunChance: "% stun" }[field];
    return skill.name + " · " + from + " → " + to + unit;
  }
  if (choice.id === "ledger-compound") {
    const fight = { firstSkillUsed: true, secondSkillUsed: true, weakTurns: 1 };
    const reduced = skills.find(s => ti(current, fight, s) > ti(upgraded, fight, s));
    if (reduced) return reduced.name + " vs Weak · " + ti(current, fight, reduced) + " → " + ti(upgraded, fight, reduced) + " energy";
  }
  if (choice.family === "Sever") {
    const hit = skills.find(s => s.dmgMult);
    if (hit) {
      const opener = choice.id === "sever-firstcut";
      const foe = { hp: opener ? 100 : 49, maxHp: 100, firstAttackDone: !opener };
      const range = strikeInfo({ ...upgraded, combat: foe }, skillStats(upgraded, hit));
      return (opener ? "Open with " : "") + hit.name + " · " +
        (opener ? range.minimum + "–" + range.maximum + " crit" : range.low + "–" + range.high + " before crit");
    }
  }
  if (choice.id === "static-overcharge") {
    const actions = skills.filter(s => s.stunChance || s.interrupt);
    if (actions.length) return "Triggers on " + actions.map(s => s.name).join(" or ");
  }
  if (choice.id === "aegis-riposte") return "Absorb 10 → reflect 3";
  if (choice.id === "ember-kindling") {
    const burn = skills.find(s => s.burnTurns > 1);
    if (burn) return burn.name + " · up to " + burn.burnTurns + " ticks";
  }
  return "";
}
