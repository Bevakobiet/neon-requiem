// Presentation of a *settled* turn. No RNG or state writes. A frame carries
// the art, numbers and sound for the same event, including indirect kills.
import { ne } from "./catalog.mjs";
import { forecast } from "./forecast.mjs";

export function response(run, settings, id) {
  if (id === "smoke") return { protected: true, name: "Smoke", note: "Spend one bomb. Flee without spoils or echoes." };
  const skill = id.startsWith("skill:") ? ne(id.slice(6)) : null;
  const prediction = forecast(run, settings, id);
  if (id === "stim") {
    const heal = Math.min(run.maxHp - run.hp, settings.story || settings.difficulty === "story" ? 44 : 22);
    const effect = heal ? "+" + heal + " HP" : "Full HP, spends 1 stim for no healing";
    prediction.note = [effect, prediction.note].filter(Boolean).join(" · ");
  }
  const name = skill?.name ?? id[0].toUpperCase() + id.slice(1);
  const confirm = id === "stim" || id === "fuse" || !!skill?.selfHp || prediction.fatal;
  return { ...prediction, name, protected: confirm };
}

export function focusText(plan) {
  if (plan.name === "Smoke") return plan.note;
  const guard = plan.name === "Guard";
  const label = plan.blow ? `${plan.blow} incoming${guard ? " after Guard" : ""}` : "";
  const risk = plan.fatal ? "Can be lethal" : "";
  return [risk, label, plan.note].filter(Boolean).join(" · ") || "No incoming damage";
}

const isHit = fx => fx.kind === "dmg" || fx.kind === "crit";
const isBurn = fx => /\d+ burn/i.test(fx.text);
const has = (effects, kind, who) => effects.some(fx => fx.kind === kind && (!who || who === fx.target));

// Keep the amount the engine actually applied. In particular the heavy move
// marker on a player hit is not a player critical, and −0 is a block.
function visible(items) {
  return items.map(fx => {
    if (fx.target === "player" && isHit(fx) && fx.text === "−0")
      return { ...fx, kind: "shield", text: "Blocked" };
    if (fx.target === "player" && fx.kind === "crit")
      return { ...fx, kind: "heavy", text: fx.text + " Heavy" };
    if (isBurn(fx)) return { ...fx, kind: "burn", text: "−" + fx.text };
    if (fx.target === "enemy" && isHit(fx) && /^0\b/.test(fx.text))
      return { ...fx, kind: "shield", text: "Blocked" };
    return fx;
  });
}

function skillSound(move, effects) {
  if (has(effects, "crit", "enemy")) return "crit";
  if (move.type === "stim") return "heal";
  if (move.type === "guard") return "guard";
  if (move.type === "fuse") return "rail-guard";
  if (move.type === "skill") {
    if (has(effects, "heal") && !has(effects, "shield") && !has(effects, "dmg", "enemy")) return "heal";
    return ne(move.id).family.toLowerCase();
  }
  return "slash";
}

function replySound(foe, effects, result) {
  if (result.enemyDealt > 0) {
    if (foe.intent.hits === 3) return "triple";
    if (foe.intent.hits === 2) return "double";
    return foe.intent.type === "heavy" ? "heavy" : "hurt";
  }
  if (effects.some(f => isHit(f) && f.target === "player")) return "catch";
  if (effects.some(f => f.text === "STUNNED")) return "stun";
  if (effects.some(f => f.text === "CANCELLED")) return "";
  if (effects.some(f => f.text === "CHARGED")) return "warning";
  if (has(effects, "shield")) return "guard";
  if (effects.some(isBurn)) return "burn";
  if (has(effects, "dmg", "enemy")) return "slash";
  return effects.length ? "mark" : "";
}

function report(move, player, reply, result) {
  const name = move.type === "skill" ? ne(move.id).name : move.type[0].toUpperCase() + move.type.slice(1);
  const list = visible([...player, ...reply]);
  const side = target => [...new Set(list.filter(fx => fx.target === target).map(fx => fx.text))].join(" · ");
  const theirs = side("enemy");
  const yours = side("player");
  return [name, theirs && "Foe " + theirs, yours && "You " + yours,
    !theirs && !yours ? result.callout : ""].filter(Boolean).join("   /   ");
}

function changes(a, b) {
  const old = a.combat, next = b.combat;
  const notes = [];
  const pair = (label, x, y) => {
    if (x !== y) notes.push(label + " " + Math.max(x, 0) + "→" + Math.max(y, 0));
  };
  pair("Foe HP", old.hp, next.hp);
  pair("Foe shield", old.shield, next.shield);
  pair("HP", a.hp, b.hp);
  pair("Shield", old.playerShield, next.playerShield);
  pair("Energy", old.energy, next.energy);
  return notes.join(" · ");
}

function spoils(last, settled) {
  if (!settled) return "";
  const gains = [];
  for (const [id, unit] of [["scrip", "scrip"], ["echoesEarned", "echoes"], ["hp", "HP"], ["tokens", "token"]]) {
    const qty = settled[id] - last[id];
    if (qty > 0) gains.push("+" + qty + " " + unit + (id === "tokens" && qty > 1 ? "s" : ""));
  }
  return gains.join(" · ");
}

export function sequence(before, move, resolved, mode = "normal", settled) {
  const { result, snapshot, signature, bonded } = resolved;
  const own = result.fx.filter(fx => fx.beat !== "enemy");
  const other = result.fx.filter(fx => fx.beat === "enemy");
  const mid = JSON.parse(result.mid);
  const last = JSON.parse(snapshot);
  const phase = !before.combat.phase2 && mid.combat.phase2;
  const direct = result.ended && !other.length;
  const won = result.ended === "win";
  const boss = before.encounters[before.index]?.kind === "boss";
  const cue = skillSound(move, own);
  const counter = replySound(mid.combat, other, result);
  const finish = won ? (boss ? "victory" : "win") : result.ended === "dead" ? "defeat" : "";
  const summary = report(move, own, other, result);
  const heavy = counter === "heavy";
  const crit = cue === "crit";
  const punch = crit ? 21 : move.type === "guard" || move.type === "fuse" ? 9 : 0;
  const feedback = { summary, signature, bonded, crit, phase };
  const action = move.type === "skill" ? ne(move.id).name : move.type[0].toUpperCase() + move.type.slice(1);
  const frames = [];
  // Instant and reduced motion keep an equally complete written result and
  // play one salient sound. They never queue delayed blows over the next turn.
  if (mode === "instant") {
    const sound = finish || (phase ? "phase2" : signature ? "signature" :
      crit ? cue : ["catch", "heavy", "stun"].includes(counter) ? counter : cue);
    return { ...feedback, frames, finish: sound, haptic: heavy ? 27 : punch, duration: 0 };
  }
  const scale = mode === "fast" ? 0.55 : 1;
  const ms = value => Math.round(value * scale);
  const frame = (at, step, view, items, sound = "", haptic = 0, detail = "", math = "") =>
    frames.push({ at: ms(at), step, view, items: visible(items), sound, haptic, detail, action, math, crit, move: move.type });
  const impact = move.type === "guard" || move.type === "stim" || move.type === "fuse" ? 32 : 56;
  const theirWindup = 210 + (phase ? 148 : 0) + (crit ? 36 : 0);
  const theirHit = theirWindup + (heavy ? 118 : 78);
  const cancel = other.some(f => ["STUNNED", "CANCELLED"].includes(f.text)) ||
    result.prevented === "Burn finished it first";
  const intent = mid.combat.intent;
  const tell = cancel ? result.prevented :
    intent.hits > 1 ? intent.hits + " hits · " + result.enemyDealt + " total to HP" : intent.label;
  // Keep the used intent in view until the last frame. The resolver has
  // already populated next turn's intent and rotated its pattern by now.
  last.combat.intent = mid.combat.intent;
  last.combat.turn = before.combat.turn;
  frame(0, "windup", before, [], "", 0, action);
  const playerFx = own.filter(f => f.text !== "PHASE II");
  if (move.type === "guard" && !playerFx.length)
    playerFx.push({ target: "player", kind: "shield", text: "Guard" });
  // Resolution bundles a boss response with the triggering hit. Display
  // the new armour and label at the phase cue, after the actual strike.
  const hit = phase ? { ...mid, combat: { ...mid.combat, phase2: false,
    atk: before.combat.atk, shield: mid.combat.shield - 16 } } : mid;
  const ownChanges = changes(before, hit);
  frame(impact, "hit", hit, playerFx, cue, punch, action, ownChanges);
  if (phase) frame(204, "phase", mid, [], "phase2", 18, "Phase II · +16 shield · +2 ATK", changes(hit, mid));
  if (!direct) {
    const preparing = cancel ? "stopped" : "anticipate";
    frame(theirWindup, preparing, mid, phase ? [] : playerFx, "", 0, tell, phase ? changes(hit, mid) : ownChanges);
    frame(theirHit, cancel ? "counter" : "reply", last, other, counter,
      heavy ? 28 : result.enemyDealt ? 12 : 0, tell, changes(mid, last));
  }
  // A finishing Burn, reflection or redirect still has its own impact.
  const lastHit = direct ? impact : theirHit;
  const duration = lastHit + (won ? (boss ? 440 : 300) : result.ended ? 320 : heavy ? 278 : 234);
  if (won) frame(lastHit + 120, "down", last, direct ? playerFx : other, "", 0, spoils(last, settled), changes(before, last));
  return { ...feedback, frames, finish, haptic: 0, duration: ms(duration) };
}
