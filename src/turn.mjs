// One combat reducer for the interface and deterministic playthroughs.
// Capture animation frames separately. Only the settled state is safe to save.
import { settleRailFight } from "./rainline.mjs";
import { fa, ie } from "./catalog.mjs";
import { Oo, Ro, c1, hc, st, vn, _e, Zh, Gh, ts, Fh, tf, jh, m1, ye, oc } from "./engine.mjs";

export function resolveFight(state, move) {
  const { run, meta, settings } = state;
  if (!run?.combat || run.finished || run.phase !== "encounter") throw Error("No fight in progress");
  const node = run.encounters[run.index];
  const foe = fa(run.combat.enemyId);
  Oo(run.rngState ?? run.seed ?? 1);
  const wasUsed = run.combat.signatureUsed;
  const result = c1(run, settings, move);
  if (move.type === "skill" && !meta.inspectedSkills.includes(move.id)) {
    meta.inspectedSkills.push(move.id);
  }
  run.rngState = Ro();
  hc(state, foe.id, result.intentType, 0);
  if (run.act === 3 && !result.ended) {
    hc(state, foe.id, run.combat.intent.type, run.combat.intent.dmg);
  }
  const snapshot = JSON.stringify(run);
  const signature = !wasUsed && !!run.combat.signatureUsed;
  let bonded = false;
  if (result.ended === "win") {
    run.kills++;
    meta.defeated = [...new Set([...(meta.defeated ?? []), foe.id])];
    if (vn(run, "lungs")) run.hp = Math.min(run.maxHp, run.hp + 6);
    if (_e(run, "candle-stub")) run.hp = Math.min(run.maxHp, run.hp + 5);
    if (run.severed && run.echoId === "juno") run.scrip += 15;
    bonded = Zh(run, ["boss", "mini", "elite"].includes(node.kind) ? 3 : 2);
    if (bonded) st(meta, "bond-tier3");
    if (run.act === 3) {
      settleRailFight(state, true);
    } else if (node.kind === "boss") {
      run.combat = null;
      if (run.act === 1) {
        st(meta, "boss-archivist");
        run.echoesEarned += 8;
        run.keepsakeChoices = Gh(run, true);
        run.keepsakeAfter = "transition";
        run.phase = "keepsake";
      } else {
        tf(state, true);
      }
    } else {
      let loot = ts(...foe.scrip);
      if (node.flooded) loot = Math.round(loot * 1.5);
      if (_e(run, "ferryman-coin")) loot = Math.round(loot * 1.2);
      run.scrip += loot;
      if (node.kind === "elite") {
        st(meta, "elite");
        run.echoesEarned += 4;
        run.tokens += 1 + (_e(run, "last-stamp") ? 1 : 0);
        run.rewardTitle = `${foe.name} is down. +${loot} scrip and a reroll token — and the guaranteed Keepsake.`;
        run.combat = null;
        run.keepsakeChoices = Gh(run);
        run.keepsakeAfter = "advance";
        run.phase = "keepsake";
      } else {
        const mini = node.kind === "mini";
        run.echoesEarned += mini ? 6 : 2;
        if (mini) run.tokens++;
        run.rewardTitle = mini
          ? `The gate chain falls. +${loot} scrip, and the keeper's own courier token — earned, not bought.`
          : `${foe.name} is down. The market pretends not to watch. +${loot} scrip.${node.flooded ? " Flooded loot, as printed." : ""}`;
        run.rewards = Fh(run, meta);
        run.combat = null;
        run.phase = "reward";
      }
    }
  } else if (result.ended === "dead") {
    if (run.act === 3) settleRailFight(state, false);
    else tf(state, false);
  }
  return { result, snapshot, signature, bonded };
}

export function chooseEvent(state, choice, title, eventId) {
  const { run, meta, settings } = state;
  if (!run || run.finished) return false;
  Oo(run.rngState ?? run.seed ?? 1);
  meta.seenEvents = [...new Set([...(meta.seenEvents ?? []), eventId])];
  run.choicesMade++;
  if (choice.cost) run.scrip = Math.max(0, run.scrip - choice.cost);
  let outcome = choice.success;
  let check = "";
  if (choice.check && choice.fail) {
    const { stat, base } = choice.check;
    const odds = jh(run, stat, base);
    const roll = ts(1, 100);
    if (roll > odds) outcome = choice.fail;
    check = `${stat[0].toUpperCase()}${stat.slice(1)} check: rolled ${roll} against ${odds}% — ${roll <= odds ? "the city allows it" : "the city declines"}.`;
  }
  const previousHp = run.hp;
  const notes = m1(run, meta, outcome, settings);
  const name = ie(run.echoId).name;
  let bonded = false;
  if (!run.severed && choice.favor?.includes(run.echoId)) {
    bonded = Zh(run, 3);
    if (bonded) st(meta, "bond-tier3");
    notes.push(`${name.split(" ")[0]} approves${bonded ? " — Bond tier " + ye(run) : " (+Bond)"}`);
  }
  if (!run.severed && choice.defy?.includes(run.echoId)) {
    if (oc(run)) {
      st(meta, "severed");
      notes.push(`SEVERED — ${name} goes silent. The rule inverts.`);
    } else notes.push(`${name.split(" ")[0]} counts this as defiance (${run.defiances}/3 to Severed, prices +5%)`);
  }
  if (run.flags?.[`chain-${run.echoId}-done`] === "done" && ye(run) >= 3) run.trueSignature = true;
  run.resultTitle = title;
  run.resultChoice = choice.label;
  run.resultText = outcome.text;
  run.resultNotes = [check, ...notes].filter(Boolean);
  run.phase = "result";
  if (run.hp <= 0) {
    run.hp = 0;
    run.deathCause = `The ${run.act === 2 ? "Sunken Exchange" : "Drowned Market"} collected at ${title}.`;
    run.deathMath = `You had ${previousHp} HP and risked ${outcome.hp ?? 0} HP on “${choice.label}”.`;
  }
  run.rngState = Ro();
  return bonded;
}
