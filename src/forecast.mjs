// Read the telegraph without rolling damage, peeking at a seed or spending
// a turn. Report the enemy blow before shield, separately from persistent Burn.
// A kill, stun or phase change can still change whether that blow lands.
import { fa, ne } from "./catalog.mjs";
import { La, ye, zo, strikeInfo, phaseLimit } from "./engine.mjs";
import { crossedShield } from "./line-map.mjs";

export function forecast(run, settings, selected) {
  const fight = run.combat;
  const enemy = fa(fight.enemyId);
  const intent = { ...fight.intent };
  const skill = selected.startsWith("skill:") ? zo(run, ne(selected.slice(6))) : null;
  const guards = selected === "guard";
  const resonant = id => run.resonances.includes(id);
  const owns = id => run.keepsakes.includes(id);
  const extra = [];
  const ongoing = fight.playerBurnTurns > 0;
  const tick = ongoing ? "Burn −" + fight.playerBurnDmg + " HP now" : "";
  const strip = crossedShield(fight, skill?.family);
  if (selected === "fuse") {
    return { blow: 0, reaches: 0, strip: 0, burn: ongoing ? fight.playerBurnDmg : 0,
      fatal: ongoing && run.hp <= fight.playerBurnDmg,
      note: ongoing ? "Move cancelled · " + tick : "Cancels the entire move" };
  }

  let weakTurns = fight.weakTurns;
  let gain = skill?.shield ?? 0;
  if (guards) {
    if (run.echoId === "bram" && !run.severed) gain += ye(run) >= 2 ? 5 : 4;
    if (!fight.firstGuardDone && owns("wedding-ring")) gain += 8;
  }
  if (resonant("aegis-doctrine")) gain = Math.round(gain * 1.5);
  const shield = fight.playerShield + gain;
  if (skill?.weakTurns) weakTurns = Math.max(weakTurns, skill.weakTurns);
  if (skill?.delay) {
    if (enemy.boss || enemy.mini || enemy.elite) extra.push("Resists Delay");
    else if (intent.type !== "charge") {
      intent.dmg = 0;
      intent.type = "charge";
      extra.push("Charges instead");
    }
  }
  if (skill?.dull) intent.dmg = Math.max(0, intent.dmg - skill.dull - (owns("sluice-key") ? 4 : 0));
  if (skill?.bait && ["charge", "shield"].includes(intent.type)) {
    intent.dmg = Math.round(fight.atk * 0.5);
    extra.push("Baited attack");
  }
  if (skill?.interrupt && fight.charged) {
    intent.dmg = Math.round(intent.dmg / 1.25);
    if (resonant("static-chain")) weakTurns = Math.max(weakTurns, 2);
  }

  // The boss purges Weakness before the queued blow, but only after
  // player damage. A roll can straddle the threshold. Show both outcomes
  // in that case without sampling damage, criticals or a possible stun.
  let phaseBlow;
  if (enemy.boss && !fight.phase2 && weakTurns && intent.dmg && !skill?.redirect) {
    const needed = fight.hp - Math.floor(phaseLimit(run));
    const range = selected === "attack" || skill?.dmgMult ? strikeInfo(run, skill) : { minimum: 0, maximum: 0 };
    const wildfire = skill?.burnDmg && resonant("ember-wildfire") ? 4 : 0;
    const triggers = hit => Math.max(0, hit - (fight.shield - strip)) + wildfire >= needed;
    if (triggers(range.minimum)) {
      weakTurns = 0;
      extra.push("Phase II clears Weakness");
    } else if (triggers(range.maximum)) {
      phaseBlow = La({ intent, weakTurns: 0 }, settings, guards, run.guard);
    }
  }
  let blow = La({ intent, weakTurns }, settings, guards, run.guard);
  if (skill?.redirect && blow) {
    extra.push("Redirects " + blow);
    blow = 0;
  }
  const healing = (selected === "stim" ? 22 : skill?.heal ?? 0) * (settings.story || settings.difficulty === "story" ? 2 : 1);
  if (run.hp + healing - (skill?.selfHp ?? 0) >= run.maxHp) {
    const cap = run.maxHp - 1 + shield;
    blow = Math.min(blow, cap);
    if (phaseBlow !== undefined) phaseBlow = Math.min(phaseBlow, cap);
  }
  const reaches = Math.max(0, blow - shield);
  if (blow) extra.unshift(reaches + " reaches HP" + (shield ? " (" + shield + " shield)" : ""));
  if (phaseBlow > blow) extra.push("If Phase II, " + Math.max(0, phaseBlow - shield) + " reaches HP");
  const bonus = !fight.firstGuardDone && owns("wedding-ring") ? 2 : 1;
  const guardGain = guards ? Math.min(6 - fight.energy, bonus) : 0;
  if (guards) extra.push(guardGain ? "+" + guardGain + " EN" : "Energy full");
  if (skill?.selfHp) extra.push("Costs " + skill.selfHp + " HP");
  if (skill?.stunChance) extra.push(fight.stunCooldown > 0
    ? "Poise blocks stun" : (skill.stunChance + (resonant("static-chain") ? 20 : 0)) + "% stun");
  const ignites = intent.type === "debuff" && enemy.debuff === "burn" && !(skill?.redirect && intent.dmg);
  const burn = ignites ? 4 : ongoing ? fight.playerBurnDmg : 0;
  if (ignites) extra.push("Burn −4 HP now");
  else if (ongoing) extra.push(tick);
  // Worst visible reply. Don't count a possible kill, stun, drain, or rescue
  // as a guarantee. When phase change is uncertain, protect the higher hit.
  const phaseReaches = Math.max(0, (phaseBlow ?? 0) - shield);
  const hp = Math.min(run.maxHp, run.hp - (skill?.selfHp ?? 0) + healing);
  const fatal = Math.max(reaches, phaseReaches) + burn >= hp;
  return { blow, reaches, phaseBlow, phaseReaches, gain: guardGain, shield, burn, fatal, strip, note: extra.join(" · ") };
}
