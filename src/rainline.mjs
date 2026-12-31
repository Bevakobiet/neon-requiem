import { ce, ie, fa } from "./catalog.mjs";
import { Oo, Ro, tc, hc, ye } from "./engine.mjs";
import { stations, finales } from "./line-map.mjs";
import { selves, clients, clientStory, goodbye } from "./voices.mjs";

export function canBoard(run) {
  return !!(run?.act === 2 && run.phase === "victory" && run.finished &&
    run.encounters[run.index]?.id === "ledgerkeeper");
}

export const stop = run => run.index - run.rail.start;
const both = rail => rail.crew && rail.copper;

function ally(run) {
  if (run.flags.tamDebt === "settled") return "Tam brings a fuse in the pocket of his good coat.";
  if (run.flags.veyTrust === "back-shelf") return "Vey saves you a fuse from the back shelf.";
  if (run.flags.choirHeard === "loft") return "A chorister slips you the loft’s spare fuse.";
  return "";
}

// Both fresh victories and v6 imports come here AFTER the original settlement.
// Never reopen its award or infer a playable build from historical wins alone.
export function board(state) {
  const { run, meta } = state;
  if (!canBoard(run)) return false;
  const start = run.index + 1;
  const nodes = stations.map(([id]) => ({
    id, kind: ({ moth: "combat", lineman: "mini", operator: "boss" })[id] || "event", rail: true,
  }));
  run.encounters = [...run.encounters.slice(0, start), ...nodes];
  if (run.routeLayers) run.routeLayers = [...run.routeLayers.slice(0, start), ...nodes.map(n => [{ ...n }])];
  run.rail = {
    start, banked: run.echoesEarned, crew: false, copper: false, route: null,
    self: null, client: null, fuses: 1 + (ally(run) ? 1 : 0), bonusShield: 0,
    detour: false, ending: null, history: [],
  };
  state.version = 5;
  run.index = start;
  run.act = 3;
  run.phase = "rail";
  run.combat = null;
  run.finished = false;
  delete run.finishedAt;
  run.echoesEarned = 0;
  run.payoutNote = "";
  run.hp = Math.min(run.maxHp, Math.max(1, run.hp) + Math.ceil(run.maxHp * 0.45));
  meta.railTrips = (meta.railTrips ?? 0) + 1;
  meta.best = Math.max(meta.best, start + 1);
  return true;
}

const option = (id, label, detail, effects = {}, cue = "rail-patch") => ({ id, label, detail, effects, cue });
const fight = (id, label, detail) => option(id, label, detail, { enemy: id }, "warning");
const missing = rail => [!rail.crew && "Crew", !rail.copper && "Copper"].filter(Boolean).join(" + ");
const heal = (run, fraction) => Math.min(run.maxHp - run.hp, Math.ceil(run.maxHp * fraction));

function boarding(run) {
  const echo = ie(run.echoId).name;
  // The cook lends a hydraulic track jack. Show the exact gain, and never
  // lower the damage of a build that already outperforms the loaner.
  const jack = Math.max(0, 18 - run.atk);
  return {
    title: "The Rainline", art: "rainline", kicker: "Act III · The last tram",
    paragraphs: [
      "The Exchange has written you off. On the platform above it a telephone rings in an empty tram.",
      "“Get upstairs. Take the children. Leave the plates.” It’s " + echo + " on the wire. The same breath, the same catch. Then it starts again.",
      run.severed ? "The bond is silent. Someone is playing a copy."
        : "The second heartbeat comes back of its own accord. “That isn’t me.”",
    ],
    tip: "Boarding restores 45% of max HP. Your Exchange payout is safe. " + ally(run),
    choices: [
      option("crew", "Follow the voices inside", "Meet the Crew · +1 stim" + (jack ? " · track jack raises ATK to 18" : ""),
        { route: "crew", crew: true, stims: 1, atk: jack }, "rail-ring"),
      option("copper", "Climb the service ladder", "Recover Copper · +2 ATK this act", { route: "copper", copper: true, atk: 2 }, "rail-board"),
    ],
  };
}

function branch(run) {
  const inside = run.rail.route === "crew";
  return {
    title: inside ? "The soup car" : "Above the wires", art: inside ? "crew" : "receiver",
    kicker: inside ? "Inside · The night shift" : "Roof · The trunk line",
    paragraphs: inside ? [
      "“People stopped answering the sirens,” the cook tells you. “After the third false alarm we lost a whole street. Then someone tried calling them in the voices of their dead.”",
      "She passes you a bowl. “Worked first time. Now the city wants a new recording every night.”",
      ...(run.rail.jack ? ["The cook lends you a track jack from under the stove. “Bring it back. We use it for the tins.”"] : []),
    ] : [
      "The cable is warm. A thousand recordings run up it, each addressed to a single household. In one you hear a father use a name his son has never told a soul.",
      "Halfway up the wire a maintenance tag flaps in the rain. RETURN TO FAMILY has been crossed out. In its place, RENEW AUTOMATICALLY.",
    ],
    tip: "Crew + Copper open a third ending. You can still find both on the way.",
    choices: inside ? [
      option("coat", "Borrow the cook’s oilskin", "Start every Rainline fight with 9 more shield", { shield: 9 }),
      option("jar", "Pack the emergency tin", "+2 fuses · each cancels one enemy move", { fuses: 2 }),
    ] : [
      option("earth", "Earth the live cable", "Start every Rainline fight with 9 more shield", { shield: 9 }),
      option("coil", "Wind a striking coil", "+2 ATK and +1 fuse", { atk: 2, fuses: 1 }),
    ],
  };
}

function playback(run) {
  const arc = selves[run.charId];
  return {
    art: ce(run.charId).art, title: arc.title, kicker: ce(run.charId).name + " · Playback",
    paragraphs: [arc.text],
    tip: "The city kept a reel for you, too. You decide who gets it.",
    choices: [
      option("lend", arc.lend, (run.rail.crew ? "Crew on call" : "Recruit Crew") + " · +1 fuse", { self: "lend", crew: true, fuses: 1 }, "rail-air"),
      option("keep", arc.keep, "+3 ATK for the remaining fights", { self: "keep", atk: 3 }, "rail-cut"),
    ],
  };
}

function privateCall(run) {
  const arc = clients[run.echoId];
  const shield = run.trueSignature && !run.severed ? 16 : 10;
  return {
    art: ie(run.echoId).art, title: arc.title, kicker: ie(run.echoId).name + (run.severed ? " · Recorded" : " · Private line"),
    paragraphs: clientStory(run),
    tip: run.severed ? "The bond stays severed. Only the recording is yours to move."
      : run.trueSignature ? "True Signature gives the sealed recording 6 extra shield." : "Keep one voice private or send it home.",
    choices: [
      option("release", arc.release, (run.rail.copper ? "Spare Copper" : "Recover Copper") + " · +1 fuse", { client: "release", copper: true, fuses: 1 }, "rail-air"),
      option("seal", arc.keep, "+" + shield + " opening shield and +1 stim", { client: "seal", shield, stims: 1 }, "rail-cut"),
    ],
  };
}

function encounter(run, id) {
  const foe = fa(id);
  const lines = {
    moth: ["A paper wing beats against the window. The punched holes spell out your address. Then the glass caves in."],
    lineman: ["A signal goes red. The city’s repair crew consists of one machine, and you are the break in the line."],
    operator: [
      "“My son won’t get out of bed for a siren,” says the woman at the board. “He gets up for his father.”",
      "Behind her, the flood gauge clicks up a notch. She puts on her headset. “If you want my seat, you’d better be quick.”",
    ],
  };
  const guidance = {
    moth: "Opens with Burn, then charges. A fuse cancels the whole move. Existing Burn still ticks.",
    lineman: "Charges first. The next hit is heavy. Save a fuse or interrupt it. Resists Delay.",
    operator: "At " + (run.tideLevel >= 5 ? "60" : "50") + "% HP she clears Burn and Weakness, gains 16 shield and 2 ATK. Switch skill families to strip up to 12 shield before each skill.",
  };
  return {
    title: foe.name, art: foe.art, kicker: foe.boss ? "Terminus · Act boss" : foe.mini ? "The gantry · Gatekeeper" : "Overhead · Interference",
    paragraphs: lines[id], tip: guidance[id],
    choices: [fight(id, id === "operator" ? "Take the board" : id === "lineman" ? "Step onto the roof" : "Defend the carriage",
      id === "operator" ? "Break her hold on the lines · choose the warning" : id === "lineman" ? "Win · +8 echoes and 25% HP" : "Win · +4 echoes and 40 scrip")],
  };
}

function siding(run) {
  const needs = missing(run.rail);
  const hp = heal(run, 0.35);
  return {
    art: "trace", title: "The siding", kicker: "A stop off the timetable",
    paragraphs: [
      "Someone is climbing the side of the train. In the cracked globe of its head you see the faces of people who died waiting for a connection.",
      "The Trace has the repair cart in its grip. Two fitters and a reel of copper hang over the edge.",
    ],
    tip: "The next gate is the Linesman. There’s time for one stop.",
    choices: [
      fight("trace", "Pull the cart back up", "Risk a fight · " + (needs ? "gain " + needs + ", " : "") + "+3 ATK, +10 echoes"),
      option("pass", "Ride past in the dark", hp ? "No fight · recover " + hp + " HP and take 1 fuse" : "No fight · full HP, take 1 fuse", { heal: hp, fuses: 1 }, "rail-board"),
    ],
  };
}

function stores(run) {
  const hp = heal(run, 0.50);
  const price = run.flags.veyTrust === "back-shelf" ? 40 : 60;
  const swap = run.tokens > 0;
  return {
    title: "The last stop", art: "crew", kicker: "The service hatch · Take one",
    paragraphs: ["Vey’s cousin slides the hatch open. “There’s a woman upstairs who’s worked nine years without a day off. Before you go up there, decide what you’re offering her.”"],
    tip: "Next comes the Operator. " + (both(run.rail) ? "The volunteer line is ready." : "Still missing " + missing(run.rail) + " for a volunteer line."),
    choices: [
      option("broth", "Drink the hot broth", "Free · " + (hp ? "restore " + hp + " HP" : "full HP") + ", +1 stim, +1 fuse", { heal: hp, stims: 1, fuses: 1 }),
      option("kit", "Take a repair kit", "Free · +2 fuses and +10 opening shield", { fuses: 2, shield: 10 }),
      { ...option("coil", "Fit a live coil", (swap ? "Spend 1 reroll token" : "Spend " + price + " scrip") + " · +4 ATK, +1 fuse",
        { atk: 4, fuses: 1, ...(swap ? { tokens: -1 } : { scrip: -price }) }),
        disabled: !swap && run.scrip < price },
    ],
  };
}

export function sceneFor(run) {
  if (run.act !== 3 || run.phase !== "rail") return null;
  const id = stations[stop(run)]?.[0];
  switch (id) {
    case "platform": return boarding(run);
    case "branch": return branch(run);
    case "self": return playback(run);
    case "siding": return siding(run);
    case "client": return privateCall(run);
    case "stores": return stores(run);
    case "board": return {
      art: "switchboard", title: "One call left", kicker: "Terminus · Final decision",
      paragraphs: [
        "The Operator takes off her headset. For the first time you can hear the rain inside the room.",
        "“The river’s over the wall,” she says. “Who do you want them to hear?”",
      ],
      choices: Object.entries(finales).map(([key, ending]) => {
        const locked = key === "patch" && !both(run.rail);
        return { ...option(key, ending.label, locked ? "Missing " + missing(run.rail) + " from the journey" : ending.detail, { ending: key }, ending.cue), disabled: locked };
      }),
    };
    default: return encounter(run, id);
  }
}

function next(state) {
  const run = state.run;
  run.combat = null;
  run.index++;
  run.tide++;
  run.phase = "rail";
  state.meta.best = Math.max(state.meta.best, run.index + 1);
}

function beginFight(state, id) {
  const { run, meta } = state;
  Oo(run.rngState ?? run.seed);
  if (id === "trace") {
    run.rail.detour = true;
    run.encounters[run.index] = { id, kind: "combat", rail: true };
    if (run.routeLayers) run.routeLayers[run.index] = [{ ...run.encounters[run.index] }];
  }
  tc(run, id, meta);
  run.rngState = Ro();
  run.combat.playerShield += run.rail.bonusShield;
  run.phase = "encounter";
  hc(state, id, run.combat.intent.type, run.combat.intent.dmg, true);
}

// Choice ids are resolved against the live node, never against data in a save.
export function chooseRail(state, id) {
  const run = state.run;
  if (!run || run.finished) return false;
  const choice = sceneFor(run)?.choices.find(item => item.id === id && !item.disabled);
  if (!choice) return false;
  const rail = run.rail, delta = choice.effects;
  rail.history.push({ id, label: choice.label, receipt: choice.detail });
  if (delta.enemy) {
    beginFight(state, delta.enemy);
    return true;
  }
  run.choicesMade++;
  if (delta.ending) {
    closeLine(state, delta.ending);
    return true;
  }
  if (id === "crew" && delta.atk) rail.jack = true;
  for (const key of ["route", "self", "client", "crew", "copper"]) if (delta[key]) rail[key] = delta[key];
  for (const key of ["atk", "scrip", "tokens", "stims"]) run[key] += delta[key] ?? 0;
  rail.fuses += delta.fuses ?? 0;
  rail.bonusShield += delta.shield ?? 0;
  run.hp += delta.heal ?? 0;
  next(state);
  return true;
}

export function settleRailFight(state, won) {
  const { run } = state;
  if (run.act !== 3 || run.finished || !run.combat) return;
  const id = run.combat.enemyId;
  if (!won) {
    closeLine(state, null);
    return;
  }
  if (id === "moth") {
    run.scrip += 40;
    run.echoesEarned += 4;
  } else if (id === "trace") {
    run.atk += 3;
    run.rail.crew = run.rail.copper = true;
    run.echoesEarned += 10;
  } else if (id === "lineman") {
    run.hp += heal(run, 0.25);
    run.echoesEarned += 8;
  }
  next(state);
}

function closeLine(state, ending) {
  const { run, meta } = state;
  if (run.finished) return;
  const won = !!ending;
  const bonus = Math.round((won ? 35 : 3 + stop(run)) *
    (1 + run.tideLevel * 0.15 + (run.difficulty === "brutal" ? 0.25 : 0)));
  run.echoesEarned += bonus;
  run.rail.ending = ending;
  run.finishedAt = new Date().toISOString();
  run.finished = true;
  run.phase = won ? "victory" : "dead";
  run.combat = null;
  run.payoutNote = "+" + run.echoesEarned + " echoes on the Rainline. Your Exchange payout stays banked.";
  meta.echoes += run.echoesEarned;
  meta.lifetimeEchoes += run.echoesEarned;
  const counter = won ? "railWins" : "railDeaths";
  meta[counter] = (meta[counter] ?? 0) + 1;
  if (won) meta.railEndings = [...new Set([...(meta.railEndings ?? []), ending])];
  meta.memorials = [{
    charId: run.charId, echoId: run.echoId, won, act: 3, reached: run.index + Number(won),
    deathLine: won ? finales[ending].title : run.deathCause, bondTier: ye(run),
    keepsakes: [...run.keepsakes], date: run.finishedAt,
  }, ...meta.memorials].slice(0, 12);
}

export function epilogue(run) {
  const ending = finales[run.rail.ending];
  if (!ending) return {
    title: "No answer", art: "silence", kicker: "Act III · Lost on the line",
    paragraphs: [run.deathCause, run.deathMath, "The phone in the last tram rings until a stranger picks it up. They know your voice."].filter(Boolean),
  };
  const route = run.rail.detour ? "The two fitters you pulled off the siding take the first boat out."
    : run.rail.route === "crew" ? "The cook keeps the hatch open until the last shift has eaten."
      : "Up on the roof, copper wire hums against the rail in the wind.";
  return { ...ending, kicker: "Act III · The Rainline", paragraphs: [...ending.text, route, ...goodbye(run)] };
}
