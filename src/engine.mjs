// Neon Requiem v6, 9bed3bd. See README.md for module provenance.
import { No, Ao, Co, fa, ne, ma, ce, ie, Bt, Bo, Mo, bn } from "./catalog.mjs";

import { stations, crossedShield } from "./line-map.mjs";
var k5 = [
    "shop",
    "reward",
    "event",
    "carousel",
    "menu",
    "privilege",
    "route",
    "resonance",
    "debt",
    "bond",
    "keepsake",
    "office",
    "tide",
  ],
  Ka = () => ({ master: 0.8, music: 0.5, sfx: 0.9, ambience: 0.6, calm: !1, muted: !1 }),
  n1 = 4,
  Jl = () => ({
    version: n1,
    meta: {
      echoes: 0,
      runs: 0,
      wins: 0,
      deaths: 0,
      best: 0,
      lore: [],
      cleared: [],
      seenEvents: [],
      inspectedSkills: [],
      lifetimeEchoes: 0,
      officeUnlocks: [],
      codex: [],
      legacyEchoes: [],
      memorials: [],
      seenMoves: {},
      fullClears: 0,
      defeated: [],
      triedPairings: [],
      pairingStats: {},
    },
    settings: {
      fontLarge: !1,
      reduceMotion: !1,
      sound: !0,
      story: !1,
      freeRerolls: !1,
      hintsDone: !1,
      fastAnim: !1,
      audio: Ka(),
      soundMigrated: !0,
      speed: "normal",
      hintsSeen: [],
      difficulty: "standard",
      tideLevel: 0,
      haptics: !1,
    },
    run: null,
    backup: null,
  });
function Wl(e) {
  let t = Jl(),
    a = {
      ...t,
      ...e,
      version: n1,
      meta: { ...t.meta, ...e.meta },
      settings: { ...t.settings, ...e.settings, audio: { ...Ka(), ...(e.settings?.audio ?? {}) } },
      run: e.run ?? null,
      backup: e.backup ?? null,
    };
  if (
    ((a.meta.seenEvents ??= []),
    (a.meta.inspectedSkills ??= []),
    (a.meta.defeated ??= []),
    (a.meta.triedPairings ??= []),
    (a.meta.pairingStats ??= {}),
    a.run)
  ) {
    let n = `${a.run.charId}+${a.run.echoId}`;
    if (!a.meta.triedPairings.includes(n)) a.meta.triedPairings.push(n);
  }
  if (!e.settings?.soundMigrated) {
    if (a.settings.sound === !1 && !a.settings.audio?.muted) a.settings.sound = !0;
    a.settings.soundMigrated = !0;
  }
  if (e.settings?.speed === void 0) a.settings.speed = a.settings.fastAnim ? "fast" : "normal";
  if (e.settings?.hintsSeen === void 0) a.settings.hintsSeen = (e.meta?.runs ?? 0) > 0 ? [...k5] : [];
  if (a.run && !a.meta.inspectedSkills.length) a.meta.inspectedSkills = [...a.run.skills];
  if (((a.meta.lifetimeEchoes = Math.max(a.meta.lifetimeEchoes ?? 0, a.meta.echoes)), a.run)) {
    if (
      ((a.run.pityTriggers ??= 0),
      (a.run.lastPity ??= !1),
      (a.run.deathMath ??= ""),
      (a.run.payoutNote ??= ""),
      a.run.combat)
    )
      ((a.run.combat.stunCooldown ??= 0), (a.run.combat.callout ??= ""));
  }
  if (
    ((a.meta.officeUnlocks ??= []),
    (a.meta.codex ??= []),
    (a.meta.legacyEchoes ??= []),
    (a.meta.memorials ??= []),
    (a.meta.seenMoves ??= {}),
    (a.meta.fullClears ??= 0),
    (a.settings.difficulty ??= a.settings.story ? "story" : "standard"),
    (a.settings.tideLevel ??= 0),
    (a.settings.haptics ??= !1),
    a.run)
  ) {
    let n = a.run;
    ((n.act ??= 1),
      (n.seed ??= 1e5 + a.meta.runs * 7919),
      (n.rngState ??= n.seed),
      (n.routeLayers ??= null),
      (n.bondXP ??= 0),
      (n.defiances ??= 0),
      (n.severed ??= !1),
      (n.disapproval ??= 0),
      (n.flags ??= {}),
      (n.keepsakes ??= []),
      (n.resonances ??= []),
      (n.pendingResonance ??= null),
      (n.keepsakeChoices ??= null),
      (n.keepsakeAfter ??= null),
      (n.tide ??= n.index),
      (n.tideLevel ??= 0),
      (n.difficulty ??= a.settings.difficulty),
      (n.debtThresholds ??= []),
      (n.collectorPending ??= !1),
      (n.foreclosurePending ??= !1),
      (n.patches ??= 1),
      (n.smokes ??= 1),
      (n.skillUses ??= {}),
      (n.skillUpgrades ??= {}),
      (n.soldSkills ??= []),
      (n.market ??= { combat: 1, love: 1, trade: 1 }),
      (n.legacy ??= null),
      (n.trueSignature ??= !1),
      (n.bondTierReached ??= 1));
  }
  return a;
}
var ec = [
    {
      id: "satchel",
      name: "Courier's Satchel",
      cost: 15,
      desc: "Start every run with +1 courier's token (a reroll you earned, not bought).",
    },
    {
      id: "candle",
      name: "Chapel Candle",
      cost: 40,
      desc: "Skipping spoils pays 32 scrip instead of 20 — the chapel keeps your change warm.",
    },
    {
      id: "ledger",
      name: "Vey's Regulars Ledger",
      cost: 80,
      desc: "Your first shop reroll each visit is free. Regulars get looked after.",
    },
    {
      id: "openfile",
      name: "The Open File",
      cost: 140,
      desc: "Enemy inspect sheets show their full intent pattern, in order.",
    },
    {
      id: "dawn",
      name: "Dawn Broker",
      cost: 220,
      desc: "Closing a file pays +5 extra echoes. The city tips for finished work.",
    },
  ],
  as = (e, t) => (e.lifetimeEchoes ?? e.echoes) >= (ec.find((a) => a.id === t)?.cost ?? 1 / 0),
  _o = (e) => ec.find((t) => (e.lifetimeEchoes ?? e.echoes) < t.cost) ?? null,
  Do = 123456789;
function Oo(e) {
  Do = e >>> 0;
}
function Ro() {
  return Do >>> 0;
}
function Ne() {
  Do = (Do + 1831565813) >>> 0;
  let e = Do;
  return (
    (e = Math.imul(e ^ (e >>> 15), e | 1)),
    (e ^= e + Math.imul(e ^ (e >>> 7), e | 61)),
    ((e ^ (e >>> 14)) >>> 0) / 4294967296
  );
}
var ts = (e, t) => Math.floor(e + Ne() * (t - e + 1)),
  Kh = (e) => e[Math.floor(Ne() * e.length)];
function Gt(e) {
  let t = [...e];
  for (let a = t.length - 1; a > 0; a--) {
    let n = Math.floor(Ne() * (a + 1));
    [t[a], t[n]] = [t[n], t[a]];
  }
  return t;
}
var Re = (e, t, a) => Math.max(t, Math.min(a, e)),
  S5 = [
    ["combat", "event"],
    ["event", "combat", "rest"],
    ["combat", "elite", "event"],
    ["shop", "event", "combat"],
    ["shop"],
    ["mini"],
    ["event", "combat", "rest"],
    ["combat", "elite", "shop"],
    ["event", "rest", "combat"],
    ["combat", "elite", "event"],
    ["shop"],
    ["boss"],
  ],
  T5 = [
    ["combat", "event"],
    ["event", "elite", "rest"],
    ["combat", "shop", "event"],
    ["elite", "combat", "rest"],
    ["event", "combat", "shop"],
    ["mini"],
    ["rest", "event", "combat"],
    ["elite", "shop", "event"],
    ["combat", "event", "rest"],
    ["elite", "combat", "shop"],
    ["event", "rest", "combat"],
    ["shop"],
    ["boss"],
  ];
// Old routes can contain another client's private errand, or the client
// can sever after it was drawn. Keep the node playable without granting
// an unrelated client's quest flags. No new random draws on resume.
export function eventFor(run, id) {
  const event = Bt.find(item => item.id === id);
  const requirement = event?.requires;
  const eligible = event?.choices.some(choice => !choice.echo ||
    (!run.severed && choice.echo === run.echoId));
  if (eligible && (!requirement || run.flags?.[requirement.flag] === requirement.value)) return event;
  return Bt.find(item => item.id === (run.act === 2 ? "exchange-floor" : "ferryman"));
}
function i1(e, t, a) {
  let n = e === 1 ? S5 : T5,
    i = Co.filter((M) => !M.boss && !M.mini && !M.elite && (M.act ?? 1) === e),
    s = Gt(i),
    o = 0,
    c = () => s[o++ % s.length].id,
    d = Bt.filter((M) => !a.severed && M.chain === t && (M.act ?? 1) === e),
    f = Bt.filter((M) => (M.act ?? 1) === e && !M.chain),
    w = Gt(f.filter((M) => M.choices.some((p) => p.echo === t))),
    k = Gt(f.filter((M) => !w.slice(0, 2).includes(M))),
    x = [...w.slice(0, 2), ...k],
    S = 0,
    B = new Set(),
    N = (M) => {
      let p = d.find((O) => O.id.endsWith("-1")),
        y = d.find((O) => O.id.endsWith("-2"));
      if (p && M >= 1 && M <= 4 && !B.has(p.id)) return (B.add(p.id), p.id);
      if (y && M >= 7 && a.flags?.[`chain-${t}-1`] === "done" && !B.has(y.id)) return (B.add(y.id), y.id);
      let b = Bt.find((O) => (O.act ?? 1) === e && O.chain && O.chain !== t && O.choices.some(choice => !choice.echo) && !B.has(O.id) && M >= 2);
      if (b && Ne() < 0.5) return (B.add(b.id), b.id);
      while (S < x.length && B.has(x[S].id)) S++;
      let E = x[S++ % x.length];
      return (B.add(E.id), E.id);
    };
  return n.map((M, p) =>
    M.map((y) => {
      let b = { kind: y };
      if (y === "combat") b.id = c();
      if (y === "elite") b.id = "collector-elite";
      if (y === "event") b.id = N(p);
      if (y === "mini") b.id = e === 1 ? "tollkeeper" : "bellkeeper";
      if (y === "boss") b.id = e === 1 ? "archivist" : "ledgerkeeper";
      if (p >= 8 && (y === "combat" || y === "elite" || y === "event") && Ne() < 0.45) b.flooded = !0;
      return b;
    }),
  );
}
function s1(e, t, a, n = {}) {
  let i = ce(e),
    s = n.seed ?? Math.floor(1e5 + Ne() * 900000);
  Oo(s);
  let o = {
    charId: e,
    echoId: t,
    hp: i.hp,
    maxHp: i.hp,
    atk: i.atk,
    guard: i.guard,
    crit: i.crit,
    scrip: 80,
    debt: 0,
    stims: 2,
    tokens: 1 + (a && as(a, "satchel") ? 1 : 0),
    skills: [...i.skills],
    mods: [],
    encounters: [],
    index: 0,
    phase: "opening",
    combat: null,
    shop: null,
    shopNotice: "",
    rewards: null,
    rewardTitle: "",
    resultTitle: "",
    resultText: "",
    resultNotes: [],
    echoesEarned: 0,
    choicesMade: 0,
    kills: 0,
    cheated: !1,
    offersSinceSkill: 0,
    startedAt: new Date().toISOString(),
    deathCause: "",
    pityTriggers: 0,
    lastPity: !1,
    deathMath: "",
    payoutNote: "",
    act: 1,
    seed: s,
    rngState: s,
    routeLayers: null,
    bondXP: 0,
    defiances: 0,
    severed: !1,
    disapproval: 0,
    flags: {},
    keepsakes: [],
    resonances: [],
    pendingResonance: null,
    keepsakeChoices: null,
    keepsakeAfter: null,
    tide: 0,
    tideLevel: n.tideLevel ?? 0,
    difficulty: n.difficulty ?? "standard",
    debtThresholds: [],
    collectorPending: !1,
    foreclosurePending: !1,
    patches: 1,
    smokes: 1,
    skillUses: {},
    skillUpgrades: {},
    soldSkills: [],
    market: { combat: 0.85 + Ne() * 0.55, love: 0.85 + Ne() * 0.55, trade: 0.85 + Ne() * 0.55 },
    legacy: n.legacy ?? null,
    trueSignature: !1,
    bondTierReached: 1,
  };
  if (n.legacy && !o.skills.includes(n.legacy.skillId)) o.skills.push(n.legacy.skillId);
  return (
    (o.routeLayers = i1(1, t, o)),
    (o.encounters = o.routeLayers.map((c) => ({ ...c[0] }))),
    (o.rngState = Ro()),
    o
  );
}
function o1(e) {
  (Oo(e.rngState ?? e.seed ?? 1), (e.act = 2));
  let t = i1(2, e.echoId, e);
  if (
    ((e.routeLayers = [...(e.routeLayers ?? e.encounters.map((a) => [a])), ...t]),
    (e.encounters = [...e.encounters, ...t.map((a) => ({ ...a[0] }))]),
    (e.market = { combat: 0.85 + Ne() * 0.55, love: 0.85 + Ne() * 0.55, trade: 0.85 + Ne() * 0.55 }),
    _e(e, "last-stamp"))
  )
    e.tokens += 1;
  e.rngState = Ro();
}
var vn = (e, t) => e.mods.some((a) => ma(a).flag === t);
function jh(e, t, a) {
  let n = ce(e.charId);
  return Re(Math.round(a + (n[t] - 10) * 4), 10, 92);
}
var E5 = { attack: "Attack", heavy: "Heavy blow", charge: "Charging", debuff: "Curse", shield: "Guarding" };
function r1(e, t) {
  let a = fa(t.enemyId),
    n;
  if (t.charged) n = "heavy";
  else {
    let c =
      a.boss && t.phase2
        ? a.secondPattern ?? (e.flags?.choirHeard && a.id === "ledgerkeeper"
          ? ["shield", "debuff", "attack", "charge", "heavy", "attack"]
          : ["heavy", "debuff", "attack", "charge", "heavy", "attack"])
        : t.patternAlt && a.altPattern
          ? a.altPattern
          : a.pattern;
    if (((n = c[t.patternIdx % c.length]), (t.patternIdx += 1), a.act !== 3 && Ne() < 0.18 && n === "attack"))
      n = Kh(["attack", "heavy", "debuff"]);
    if (n === "debuff" && !a.debuff) n = "attack";
  }
  if (t.soldSkillId && t.turn % 3 === 0 && !t.charged) {
    let c = ne(t.soldSkillId);
    return {
      type: "attack",
      dmg: Math.round((c.dmgMult ? t.atk * c.dmgMult : t.atk * 0.8) * (0.9 + Ne() * 0.2)),
      hits: 1,
      label: `Your sold ${c.name}`,
    };
  }
  let i = a.act === 3 ? 1 : 0.9 + Ne() * 0.2,
    s = 0;
  if (n === "attack") s = Math.round(t.atk * i);
  if (n === "heavy") s = Math.round(t.atk * 1.55 * i * (t.charged ? 1.25 : 1));
  if (n === "debuff") s = Math.round(t.atk * 0.45);
  if (t.turn > 14) s = Math.round(s * (1 + (t.turn - 14) * 0.15));
  let o = a.id === "auditor" && n === "attack" ? 3 : a.id === "bellringer" && n === "attack" ? 2 : 1;
  return { type: n, dmg: s, hits: o, label: t.charged && n === "heavy" ? "Charged heavy blow" : E5[n] };
}
function La(e, t, a = !1, n = 0) {
  let i = e.intent.dmg;
  if (e.weakTurns > 0) i = Math.round(i * 0.75);
  if (t.story || t.difficulty === "story") i = Math.round(i * 0.4);
  if (t.difficulty === "brutal") i = Math.round(i * 1.25);
  if (a) i = Math.round(i * (1 - n / 100));
  return i;
}
function tc(e, t, a) {
  let n = fa(t),
    i = e.encounters[e.index],
    s = !!i?.flooded && e.charId !== "odette",
    o = (e.act ?? 1) === 2 ? 1 : 1,
    c = n.boss || n.mini ? 1 : 1 + Math.min(e.index, 11) * 0.02 + ((e.act ?? 1) - 1) * 0.06,
    d = Math.round(n.hp * c * o),
    f = Math.round(n.atk * (n.boss || n.mini ? 1 : 1 + Math.min(e.index, 11) * 0.012));
  if (s) ((d = Math.round(d * 1.15)), (f += 1));
  if ((e.tideLevel ?? 0) >= 5) d = Math.round(d * 1.1);
  if (n.elite && (e.tideLevel ?? 0) >= 3) f += 1;
  let w = ye(e),
    k = !!e.severed,
    x = 2;
  if (!k && e.echoId === "pip") x += 2;
  if (k && e.echoId === "pip") x += 3;
  if (k && e.echoId === "juno") x += 2;
  if (vn(e, "calves")) x += 1;
  let S = 0;
  if (!k && e.echoId === "bram") S += w >= 2 ? 6 : 4;
  if (vn(e, "vialskin")) S += 10;
  if (_e(e, "porcelain-chip")) S += 6;
  if (!k && e.echoId === "silt" && w >= 2) S += 6;
  if (De(e, "aegis-doctrine")) S = Math.round(S * 1.5);
  let B = {
    enemyId: t,
    hp: d,
    maxHp: d,
    atk: f,
    shield: 0,
    burnDmg: 0,
    burnTurns: 0,
    weakTurns: 0,
    charged: !1,
    stunned: !1,
    patternIdx: 0,
    intent: { type: "attack", dmg: 0, label: "Attack" },
    turn: 1,
    energy: Re(x, 0, 6),
    playerShield: S,
    playerWeak: 0,
    playerBurnDmg: 0,
    playerBurnTurns: 0,
    firstSkillUsed: !1,
    firstAttackDone: !1,
    phase2: !1,
    stunCooldown: 0,
    callout: "",
    patternAlt: !!(
      (n.altPattern && a?.defeated?.includes(t) && Ne() < 0.6) ||
      (n.elite && (e.tideLevel ?? 0) >= 3)
    ),
    signatureUsed: !1,
    firstGuardDone: !1,
    severCritBonus: 0,
    soldSkillId:
      (n.elite || i?.collector) && (e.soldSkills?.length ?? 0) > 0
        ? e.soldSkills[e.soldSkills.length - 1]
        : void 0,
    elite: !!n.elite,
    log: [n.intro],
  };
  if (!k && e.echoId === "silt")
    ((B.weakTurns = w >= 2 ? 3 : 2), B.log.push("Mother Silt reads the water: the enemy starts Weakened."));
  if (k && e.echoId === "silt")
    ((B.burnDmg = 4), (B.burnTurns = 3), B.log.push("Severed Tide: the enemy starts Burning."));
  if (s) B.log.push(floodNote(i, e));
  if (B.soldSkillId)
    B.log.push(`It carries ${ne(B.soldSkillId).name} — a memory you sold. It will use it every third turn.`);
  ((B.intent = r1(e, B)), l1(e, B), (e.combat = B));
}
function l1(e, t) {
  if (e.severed || ye(e) < 3 || t.signatureUsed) return;
  if (!(t.intent.type === "heavy" || t.intent.type === "charge")) return;
  if (e.echoId === "pip")
    ((t.signatureUsed = !0),
      (t.intent = {
        type: "attack",
        dmg: Math.round(t.intent.dmg * 0.7),
        hits: 1,
        label: t.intent.type === "charge" ? "Wrong Address (charge cancelled)" : "Wrong Address (was heavy)",
      }),
      (t.charged = !1),
      (t.log = [
        ...t.log.slice(-7),
        t.intent.dmg ? "SIGNATURE — Wrong Address: Pip delivers the heavy blow to the wrong rooftop. It lands as a plain attack at 70%." : "SIGNATURE — Wrong Address: Pip sends the charge to an empty rooftop. No heavy blow follows.",
      ]));
  else if (e.echoId === "silt")
    ((t.signatureUsed = !0),
      (t.intent = {
        ...t.intent,
        dmg: Math.round(t.intent.dmg / 2),
        label: `${t.intent.label} (the Tide decides)`,
      }),
      (t.weakTurns = Math.max(t.weakTurns, 2)),
      (t.burnDmg = Math.max(t.burnDmg, e.trueSignature ? 7 : 5)),
      (t.burnTurns = Math.max(t.burnTurns, 3)),
      (t.log = [
        ...t.log.slice(-7),
        "SIGNATURE — The Tide Decides: the flood takes half the blow and leaves the enemy Weakened and Burning.",
      ]));
}
function ti(e, t, a) {
  let n = zo(e, a),
    i = n.cost;
  if (!e.severed && e.echoId === "isolde" && !t.firstSkillUsed) return 0;
  if (!e.severed && e.echoId === "isolde" && ye(e) >= 2 && t.firstSkillUsed && !t.secondSkillUsed)
    i = Math.floor(i / 2);
  if (e.severed && e.echoId === "isolde") i -= 1;
  if (De(e, "ledger-compound") && a.family === "Ledger" && t.weakTurns > 0) i -= 1;
  if (_e(e, "margin-note")) i -= 1;
  return n.cost === 0 ? 0 : Math.max(1, i);
}
// The card, inspector and resolver share the same current modifiers. The
// forecast uses extrema only. Rolling strength and criticals stays in c1.
function critRate(run, bonus, family) {
  const fight = run.combat;
  let chance = run.crit + bonus + (fight?.severCritBonus ?? 0);
  if (run.echoId === "pip") {
    if (run.severed) chance += 10;
    else if (fight && (!fight.firstAttackDone || (ye(run) >= 2 && fight.turn <= 2))) chance = Math.max(chance, 50);
  }
  if (fight && family === "Sever" && De(run, "sever-firstcut") && !fight.firstSeverUsed) return 100;
  return Math.min(100, chance);
}

function hitPower(run, mult, flat, family, scale) {
  const fight = run.combat;
  let damage = (run.atk * mult + flat) * scale;
  if (fight && family === "Sever" && De(run, "sever-executioner") && fight.hp < fight.maxHp / 2) damage *= 1.3;
  if (fight?.playerWeak > 0) damage *= 0.75;
  return damage;
}

export function strikeInfo(run, skill) {
  const crit = critRate(run, skill?.critBonus ?? 0, skill?.family);
  const power = scale => hitPower(run, skill ? skill.dmgMult ?? 0 : 1, skill?.flat ?? 0, skill?.family, scale);
  const low = power(0.9), high = power(1.1);
  return {
    low: Math.round(low), high: Math.round(high), crit,
    minimum: Math.round(crit === 100 ? low * 1.6 : low),
    maximum: Math.round(crit > 0 ? high * 1.6 : high),
  };
}

export function skillStats(run, base, settings) {
  const skill = { ...zo(run, base) };
  if (skill.heal && (settings?.story || (settings?.difficulty ?? run.difficulty) === "story")) skill.heal *= 2;
  if (skill.shield && De(run, "aegis-doctrine")) skill.shield = Math.round(skill.shield * 1.5);
  if (skill.burnDmg && De(run, "ember-wildfire")) skill.burnDmg += 2;
  if (skill.stunChance && De(run, "static-chain")) skill.stunChance += 20;
  return skill;
}

export const phaseLimit = run => run.combat.maxHp * ((run.tideLevel ?? 0) >= 5 ? 0.6 : 0.5);

function ai(e, t, settings) {
  let a = skillStats(e, t, settings),
    n = [];
  if (a.dmgMult) {
    let { low: i, high: s, crit } = strikeInfo(e, a);
    n.push(
      `${i}–${s} damage (${a.dmgMult}× ATK${a.flat ? ` +${a.flat}` : ""}, crit ×1.6 at ${crit}%)`,
    );
  }
  if (a.burnDmg)
    n.push(
      `Burn ${a.burnDmg}/turn for ${a.burnTurns} turns (ignores shield)${De(e, "ember-wildfire") ? ", +4 instantly" : ""}`,
    );
  if (a.weakTurns) n.push(`Weakness ${a.weakTurns} turns (enemy damage −25%)`);
  if (a.shield)
    n.push(
      `+${a.shield} shield${De(e, "aegis-doctrine") ? " (Bulwark Doctrine)" : ""}`,
    );
  if (a.heal) n.push(`heal ${a.heal} HP`);
  if (a.stunChance) n.push(`${a.stunChance}% stun (enemy skips its move)`);
  if (a.interrupt)
    n.push(`interrupts a charge${De(e, "static-chain") ? " and Weakens 2 turns (Chain Lightning)" : ""}`);
  if (a.delay) n.push("DELAY: the intent slips — the enemy charges instead (bosses/elites resist)");
  if (a.dull) n.push(`DULL: this turn's intent deals ${a.dull + (_e(e, "sluice-key") ? 4 : 0)} less damage`);
  if (a.redirect) n.push("REDIRECT: the intent hits the enemy's own shield/HP instead of you");
  if (a.bait) n.push("BAIT: a shield/charge intent becomes a weak attack at 50% ATK");
  if (a.energyGain) n.push(`+${a.energyGain} energy`);
  if (a.drain) n.push(`heal ${a.drain}% of damage dealt`);
  if (a.selfHp) n.push(`costs ${a.selfHp} HP up front`);
  if (Ph(e, a.id)) n.push("Dry Dock upgraded");
  if (a.family === "Sever" && De(e, "sever-executioner"))
    n.push("+30% vs enemies below half HP (Executioner's Clause)");
  if (a.family === "Sever" && De(e, "sever-firstcut"))
    n.push("first Sever skill each fight auto-crits (First Cut)");
  return n.join(" · ") || a.flavor;
}
function t1(e, t) {
  let a = Math.min(e.shield, t);
  e.shield -= a;
  let n = t - a;
  return ((e.hp -= n), n);
}
function N5(e, t, a) {
  let n = Math.min(t.playerShield, a);
  t.playerShield -= n;
  let i = a - n;
  return ((e.hp -= i), i);
}
function c1(e, t, a) {
  let n = e.combat;
  if (!n)
    return {
      fx: [],
      ended: null,
      callout: "",
      intentLabel: "",
      intentType: "",
      prevented: "",
      enemyDealt: 0,
      hits: 1,
      mid: "",
    };
  let i = fa(n.enemyId),
    s = [],
    o = (A) => {
      n.log = [...n.log.slice(-7), A];
    },
    c = !1,
    d = t.story || t.difficulty === "story" ? 2 : 1,
    f = !1,
    w = "player",
    k = (A) => s.push({ ...A, beat: w }),
    x = e.hp,
    S = { ...n.intent },
    B = La(n, t),
    N = 0,
    M = "",
    p = "",
    y = "",
    b = (A) => {
      let D = [];
      if (M) D.push(M);
      else if (p) D.push(p);
      else if (A === "win") D.push(`${i.name} never got to act`);
      if (B > 0 && c && !M) D.push(`Guarded ${B}→${La({ ...n, intent: S }, t, !0, e.guard)}`);
      D.push(`HP ${x}→${Math.max(0, e.hp)}`);
      let z = D.join(" · ");
      return (
        (n.callout = z),
        {
          fx: s,
          ended: A,
          callout: z,
          intentLabel: S.label,
          intentType: S.type,
          prevented: M,
          enemyDealt: N,
          hits: S.hits ?? 1,
          mid: y || JSON.stringify(e),
        }
      );
    },
    E = (A, D, z, Q, R) => {
      let q = critRate(e, z, R);
      if (R === "Sever") n.firstSeverUsed = !0;
      n.firstAttackDone = !0;
      let me = hitPower(e, A, D, R, 0.9 + Ne() * 0.2);
      let Z = Ne() * 100 < q;
      if (Z) me *= 1.6;
      if (n.hp >= n.maxHp) me = Math.min(me, n.maxHp - 1 + n.shield);
      let Qa = t1(n, Math.round(me));
      return (
        k({ target: "enemy", text: Z ? `${Qa} CRIT` : `${Qa}`, kind: Z ? "crit" : "dmg" }),
        o(`${Q}: ${Qa} damage${Z ? " — a crit, the kind they vial" : ""}.`),
        Qa
      );
    };
  if (a.type === "attack") {
    if ((E(1, 0, 0, "Attack"), vn(e, "ember") && n.hp > 0))
      ((n.burnDmg = Math.max(n.burnDmg, 3)), (n.burnTurns = Math.max(n.burnTurns, 2)));
    if (_e(e, "ember-jar") && n.hp > 0)
      ((n.burnDmg = Math.max(n.burnDmg, 2)), (n.burnTurns = Math.max(n.burnTurns, 2)));
  } else if (a.type === "fuse") {
    if (e.act !== 3 || !e.rail?.fuses) throw Error("No spare fuse");
    e.rail.fuses--;
    k({ target: "player", text: "GROUNDED", kind: "shield" });
    o("Fuse spent. This move is grounded. Existing Burn still ticks.");
  } else if (a.type === "guard") {
    const beforeGuard = n.energy;
    ((c = !0), (n.energy = Re(n.energy + 1, 0, 6)));
    let A = 0;
    if (!e.severed && e.echoId === "bram") A += ye(e) >= 2 ? 5 : 4;
    if (_e(e, "wedding-ring") && !n.firstGuardDone) ((A += 8), (n.energy = Re(n.energy + 1, 0, 6)));
    if (((n.firstGuardDone = !0), De(e, "aegis-doctrine"))) A = Math.round(A * 1.5);
    const charge = n.energy > beforeGuard ? `+${n.energy - beforeGuard} energy` : "energy full";
    if (A > 0)
      ((n.playerShield += A),
        k({ target: "player", text: `+${A} shield`, kind: "shield" }),
        o(`You guard behind the picket line (−${e.guard}% damage, +${A} shield, ${charge}).`));
    else o(`You guard (−${e.guard}% of the telegraphed blow, ${charge}).`);
  } else if (a.type === "stim") {
    e.stims = Math.max(0, e.stims - 1);
    let A = Math.min(e.maxHp - e.hp, 22 * d);
    ((e.hp += A),
      k({ target: "player", text: `+${A} HP`, kind: "heal" }),
      o(`Stim: +${A} HP. It tastes like a second chance and canal water.`));
  } else {
    let A = zo(e, ne(a.id)),
      D = ti(e, n, A);
    if (((n.energy -= D), n.firstSkillUsed)) n.secondSkillUsed = !0;
    ((n.firstSkillUsed = !0),
      (e.skillUses = e.skillUses ?? {}),
      (e.skillUses[A.id] = (e.skillUses[A.id] ?? 0) + 1));
    // HP costs are paid up front. Resolve a lethal spend before the enemy
    // can be killed, a shield stripped or any healing/other effect applied.
    if (A.selfHp) {
      e.hp = Math.max(0, e.hp - A.selfHp);
      k({ target: "player", text: `−${A.selfHp}`, kind: "dmg" });
      if (!e.hp) {
        e.deathCause = `You spent your last heartbeat against ${i.name}.`;
        e.deathMath = `You had ${x} HP. ${A.name} cost ${A.selfHp} HP before it could take effect.`;
        return b("dead");
      }
    }
    if (i.id === "operator") {
      const crossed = crossedShield(n, A.family);
      if (crossed) {
        n.shield -= crossed;
        o(`Crossed wires: ${n.lastFamily} → ${A.family}. The exchange drops ${crossed} shield.`);
        k({ target: "enemy", text: "−" + crossed + " SHIELD", kind: "status" });
      }
      n.lastFamily = A.family;
    }
    let z = n.weakTurns;
    let Q = 0;
    if (A.dmgMult) Q = E(A.dmgMult, A.flat ?? 0, A.critBonus ?? 0, A.name, A.family);
    else o(`${A.name}. ${A.flavor}`);
    if (A.burnDmg) {
      let Z = De(e, "ember-wildfire");
      if (
        ((n.burnDmg = Math.max(n.burnDmg, A.burnDmg + (Z ? 2 : 0))),
        (n.burnTurns = Math.max(n.burnTurns, A.burnTurns ?? 2)),
        k({ target: "enemy", text: "BURN", kind: "status" }),
        Z && n.hp > 0)
      )
        ((n.hp -= 4),
          k({ target: "enemy", text: "4 wildfire", kind: "status" }),
          o("Wildfire: the Burn catches instantly for 4 through shield."));
    }
    if (A.weakTurns)
      ((n.weakTurns = Math.max(n.weakTurns, A.weakTurns)), k({ target: "enemy", text: "WEAK", kind: "status" }));
    if (A.shield) {
      let Z = De(e, "aegis-doctrine") ? Math.round(A.shield * 1.5) : A.shield;
      ((n.playerShield += Z), k({ target: "player", text: `+${Z} shield`, kind: "shield" }));
    }
    if (A.heal) {
      let Z = Math.min(e.maxHp - e.hp, A.heal * d);
      ((e.hp += Z), k({ target: "player", text: `+${Z} HP`, kind: "heal" }));
    }
    if (A.drain && Q > 0) {
      let Z = Math.min(e.maxHp - e.hp, Math.round((Q * A.drain) / 100));
      if (((e.hp += Z), Z > 0)) k({ target: "player", text: `+${Z} HP`, kind: "heal" });
    }
    let R = !1;
    if (A.delay) {
      if (i.boss || i.mini || i.elite)
        (o(`${i.name} RESISTS Delay — the intent stands. The Weakness still applies.`),
          k({ target: "enemy", text: "RESISTS", kind: "status" }));
      else if (n.intent.type !== "charge")
        ((n.intent = { type: "charge", dmg: 0, hits: 1, label: "Delayed — charging instead" }),
          (M = "Delayed! The intent slips a turn"),
          (R = !0),
          o("Stay of execution: the intent slips. The enemy charges instead — interrupt or guard next turn."),
          k({ target: "enemy", text: "DELAYED", kind: "status" }));
    }
    if (A.dull && n.intent.dmg > 0) {
      let Z = A.dull + (_e(e, "sluice-key") ? 4 : 0);
      ((n.intent = { ...n.intent, dmg: Math.max(0, n.intent.dmg - Z), label: `${n.intent.label} (dulled)` }),
        (M = `Dulled −${Z}`),
        (R = !0),
        k({ target: "enemy", text: `DULL −${Z}`, kind: "status" }));
    }
    if (A.redirect && n.intent.dmg > 0)
      ((f = !0),
        (R = !0),
        (M = "Redirected — it hits its owner"),
        k({ target: "enemy", text: "REDIRECTED", kind: "status" }));
    if (A.bait && (n.intent.type === "shield" || n.intent.type === "charge"))
      ((n.intent = { type: "attack", dmg: Math.round(n.atk * 0.5), hits: 1, label: "Baited attack" }),
        (n.charged = !1),
        (R = !0),
        (M = "Baited — a weak attack instead"),
        o("The opening was a trap. Their buff becomes a weak, angry swing."),
        k({ target: "enemy", text: "BAITED", kind: "status" }));
    if (R && _e(e, "sluice-key")) n.energy = Re(n.energy + 1, 0, 6);
    let q = !1;
    if (A.interrupt && n.charged) {
      if (
        ((n.charged = !1),
        (q = !0),
        (n.intent = { ...n.intent, dmg: Math.round(n.intent.dmg / 1.25), label: "Heavy blow" }),
        (M = "Interrupted! The charge bonus is gone"),
        o("The charge breaks apart, unfinished."),
        k({ target: "enemy", text: "INTERRUPTED", kind: "status" }),
        De(e, "static-chain"))
      )
        ((n.weakTurns = Math.max(n.weakTurns, 2)), o("Chain Lightning: the interrupt also Weakens."));
    }
    let me = !1;
    if (A.stunChance) {
      let Z = A.stunChance + (De(e, "static-chain") ? 20 : 0);
      if ((n.stunCooldown ?? 0) > 0)
        o(`Stun resisted — ${i.name} cannot be chain-stunned (${n.stunCooldown} turns of poise left).`);
      else if (Ne() * 100 < Z)
        ((n.stunned = !0),
          (me = !0),
          (n.stunCooldown = 4),
          k({ target: "enemy", text: "STUNNED", kind: "status" }));
    }
    if (A.family === "Static" && De(e, "static-overcharge") && (me || q))
      ((n.energy = Re(n.energy + D, 0, 6)),
        (n.severCritBonus = (n.severCritBonus ?? 0) + 10),
        o("Overcharge: cost refunded, +10% crit for the fight."));
    if (A.family === "Ledger" && De(e, "ledger-collections") && z > 0)
      ((e.scrip += 12),
        (n.energy = Re(n.energy + 1, 0, 6)),
        o("Collections: +12 scrip, +1 energy. The house collects."),
        k({ target: "player", text: "+12 scrip", kind: "status" }));
    if (A.energyGain) n.energy = Re(n.energy + A.energyGain, 0, 6);
  }
  if (i.boss && !n.phase2 && n.hp > 0 && n.hp <= phaseLimit(e))
    ((n.phase2 = !0),
      (n.atk += 2),
      (n.patternIdx = i.secondPattern ? 0 : n.patternIdx),
      (n.burnTurns = 0),
      (n.weakTurns = 0),
      (n.shield += 16),
      o(
        i.id === "operator" ? "The switchboard goes white. The Operator takes the second headset off its hook." :
        i.id === "ledgerkeeper"
          ? 'The abacus halo stops. "ENOUGH," says the Ledger-Keeper, and every bell on the floor rings once. Her pattern changes; her blows land harder; the account stays open.'
          : 'The porcelain cracks. "ENOUGH," says the Archivist, and the shelves lean in to listen. Her pattern changes; her blows land harder; the file stays open.',
      ),
      k({ target: "enemy", text: "PHASE II", kind: "status" }));
  if (n.hp <= 0) return ((M = `${i.name} down before acting`), b("win"));
  if (((y = JSON.stringify(e)), (w = "enemy"), n.burnTurns > 0)) {
    if (((n.hp -= n.burnDmg), (n.burnTurns -= 1), De(e, "ember-kindling")))
      ((n.energy = Re(n.energy + 1, 0, 6)), o("Kindling Heart: the Burn pays +1 energy."));
    if ((k({ target: "enemy", text: `${n.burnDmg} burn`, kind: "status" }), n.hp <= 0))
      return (o(`${i.name} burns down to inventory.`), (M = "Burn finished it first"), b("win"));
  }
  if (a.type === "fuse") {
    n.charged = false;
    M = "Grounded — the line goes dead for one turn";
    k({ target: "enemy", text: "CANCELLED", kind: "status" });
  } else if (n.stunned)
    ((n.stunned = !1),
      (n.charged = !1),
      (M = "STUNNED — enemy lost its move"),
      k({ target: "enemy", text: "STUNNED", kind: "status" }),
      o(`${i.name} is stunned and loses the move entirely.`));
  else {
    let A = n.intent;
    if (A.type === "charge") {
      if (!e.severed && e.echoId === "juno") n.energy = Re(n.energy + 1, 0, 6);
      ((n.charged = !0),
        (p = `${i.name} CHARGED — heavy next turn`),
        k({ target: "enemy", text: "CHARGED", kind: "status" }),
        o(`${i.name} winds up. Next turn lands heavy — guard it, interrupt it, or finish this.`));
    } else if (A.type === "shield") {
      let D = i.boss ? 18 : i.mini ? 15 : 11;
      if (!e.severed && e.echoId === "juno") n.energy = Re(n.energy + 1, 0, 6);
      if (!e.severed && e.echoId === "juno" && ye(e) >= 3 && !n.signatureUsed) {
        n.signatureUsed = !0;
        const seized = D + n.shield;
        const gain = De(e, "aegis-doctrine") ? Math.round(seized * 1.5) : seized;
        n.shield = 0;
        n.playerShield += gain;
        p = `SIGNATURE — Hostile Takeover: you gained ${gain} shield`;
        k({ target: "player", text: `+${gain} shield`, kind: "shield" });
        o(`SIGNATURE — Hostile Takeover: Juno seizes ${seized} shield as it rises. +${gain} shield is yours now.`);
      } else
        ((n.shield += D),
          (p = `${i.name} raised ${D} shield`),
          k({ target: "enemy", text: `+${D} shield`, kind: "shield" }),
          o(`${i.name} guards behind ${D} shield.`));
    } else {
      let D = La(n, t, c, e.guard),
        z = e.hp,
        Q = n.playerShield;
      if (f) {
        let R = t1(n, D);
        if (
          ((N = 0),
          (p = `${i.name} acts — ${A.label} redirected into itself for ${R}`),
          k({ target: "enemy", text: `${R}`, kind: "dmg" }),
          o(`Mirror Clause: the ${A.label.toLowerCase()} lands on its owner for ${R}.`),
          A.type === "heavy")
        )
          n.charged = !1;
      } else {
        if (e.hp >= e.maxHp) D = Math.min(D, e.hp - 1 + n.playerShield);
        let R = N5(e, n, D);
        if (
          ((N = R),
          (p = `${i.name} dealt ${R}${Q > n.playerShield ? ` (${Q - n.playerShield} absorbed by shield)` : ""}`),
          e.hp <= 0)
        ) {
          let me = La(n, t, !0, e.guard);
          e.deathMath = `${i.name}${n.phase2 ? " Phase II" : ""} — ${A.label} ${D}${(A.hits ?? 1) > 1 ? ` (${Math.round(D / (A.hits ?? 1))}×${A.hits})` : ""}, you had ${z} HP${Q ? ` + ${Q} shield` : ""}; ${c ? "even guarded it was enough" : `Guard would have cut it to ${me}`}.`;
        }
        k({ target: "player", text: `−${R}`, kind: A.type === "heavy" ? "crit" : "dmg" });
        let q = Q - n.playerShield;
        if (q > 0 && De(e, "aegis-riposte") && n.hp > 0) {
          let me = Math.max(1, Math.round(q * 0.3));
          ((n.hp -= me),
            k({ target: "enemy", text: `${me} riposte`, kind: "status" }),
            o(`Riposte Wall: ${me} reflected off your shield.`));
        }
        if (c && e.severed && e.echoId === "bram" && n.hp > 0) {
          let me = Math.max(0, La(n, t) - D),
            Z = Math.round(me * 0.4);
          if (Z > 0)
            ((n.hp -= Z),
              k({ target: "enemy", text: `${Z} severed`, kind: "status" }),
              o(`Severed Picket: ${Z} reflected. He stands alone now.`));
        }
        if (A.type === "debuff")
          if (i.debuff === "burn")
            ((n.playerBurnDmg = 4),
              (n.playerBurnTurns = 3),
              o(`${i.name} curses you: ${R} damage and Burn 4 for 3 turns.`));
          else
            ((n.playerWeak = 2),
              o(`${i.name} reads your debts aloud: ${R} damage and Weakness (−25% damage on your next turn).`));
        else o(`${i.name} lands the ${A.label.toLowerCase()} for ${R}${c ? " through your guard" : ""}.`);
        if (A.type === "debuff" && !e.severed && e.echoId === "juno" && ye(e) >= 2)
          n.energy = Re(n.energy + 1, 0, 6);
        if (A.type === "heavy") n.charged = !1;
      }
    }
  }
  if (n.playerBurnTurns > 0)
    ((e.hp -= n.playerBurnDmg),
      (n.playerBurnTurns -= 1),
      k({ target: "player", text: `${n.playerBurnDmg} burn`, kind: "status" }));
  if (e.hp <= 0 && !e.severed && e.echoId === "isolde" && ye(e) >= 3 && !n.signatureUsed)
    ((n.signatureUsed = !0),
      (e.hp = 1),
      (p = "SIGNATURE — Encore: Isolde refuses the ending. You stand at 1 HP"),
      k({ target: "player", text: "ENCORE · 1 HP", kind: "heal" }),
      o(
        "SIGNATURE — Encore: the lethal hit lands, and Isolde holds the note. You are at 1 HP. The song is not over.",
      ));
  if (e.hp > 0 && e.hp <= e.maxHp / 2 && !e.severed && e.echoId === "bram" && ye(e) >= 3 && !n.signatureUsed) {
    n.signatureUsed = !0;
    const base = e.trueSignature ? 20 : 12;
    const gain = De(e, "aegis-doctrine") ? Math.round(base * 1.5) : base;
    n.playerShield += gain;
    k({ target: "player", text: `+${gain} shield`, kind: "shield" });
    o(`SIGNATURE — Flood the Arena: Bram opens the gates. +${gain} shield.`);
  }
  if (n.turn >= 3 && !e.severed && e.echoId === "juno" && ye(e) >= 3 && !n.signatureUsed && n.hp > 0)
    ((n.signatureUsed = !0),
      (n.energy = Re(n.energy + 2, 0, 6)),
      (n.weakTurns = Math.max(n.weakTurns, 2)),
      o(
        "SIGNATURE — Hostile Takeover (fallback): no shield to seize, so Juno takes +2 energy and leaves them Weakened.",
      ),
      k({ target: "player", text: "+2 energy", kind: "status" }));
  if (De(e, "ledger-compound") && n.weakTurns > 0 && e.hp > 0) {
    let A = Math.min(e.maxHp - e.hp, 3);
    if (A > 0) ((e.hp += A), k({ target: "player", text: `+${A} HP`, kind: "heal" }));
  }
  if (n.weakTurns > 0) n.weakTurns -= 1;
  if (n.playerWeak > 0) n.playerWeak -= 1;
  if ((n.stunCooldown ?? 0) > 0) n.stunCooldown = (n.stunCooldown ?? 0) - 1;
  if (e.hp <= 0) {
    if (!e.deathMath) e.deathMath = `Started at ${x} HP. ${N} damage reached you before Burn, which ignores shield.`;
    e.hp = 0;
    e.deathCause = `${i.name} closed your file ${e.act === 3 ? "on the Rainline" : e.act === 2 ? "in the Sunken Exchange" : "in the Drowned Market"}.`;
    return b("dead");
  }
  if (n.hp <= 0) return b("win");
  if (((n.turn += 1), (n.energy = Re(n.energy + 1, 0, 6)), _e(e, "small-hours") && n.turn % 3 === 0))
    ((n.energy = Re(n.energy + 1, 0, 6)), o("Ledger of Small Hours: +1 energy. The small hours pay out."));
  return ((n.intent = r1(e, n)), l1(e, n), b(null));
}
function $o(e) {
  let t = [e.family];
  if (e.burnDmg) t.push("Burn");
  if (e.delay) t.push("Delay");
  if (e.dull) t.push("Dull");
  if (e.redirect) t.push("Redirect");
  if (e.bait) t.push("Bait");
  if (e.stunChance || e.interrupt) t.push("Stun");
  if (e.heal) t.push("Heal");
  return [...new Set(t)].slice(0, 3);
}
function u1(e) {
  let t = [`${e.family} family`];
  if (e.dmgMult) t.push("counts as an attack (can crit)");
  if (e.burnDmg) t.push("Burn ticks before the enemy acts, ignores shield");
  if (e.weakTurns) t.push("Weak cuts enemy damage 25%");
  if (e.shield) t.push("shield absorbs before HP");
  if (e.stunChance) t.push("stun deletes the move (no chain-stun)");
  if (e.interrupt) t.push("cancels a charge");
  if (e.delay) t.push("Delay slips the intent a turn; bosses/elites resist");
  if (e.dull) t.push("Dull cuts this intent's damage, printed in the preview");
  if (e.redirect) t.push("Redirect turns the intent on its owner");
  if (e.bait) t.push("Bait converts a buff intent into a weak attack");
  if (e.drain) t.push("heals from damage actually dealt");
  if (e.heal) t.push("healing doubled in Story Mode");
  if (e.energyGain) t.push("energy caps at 6");
  return t.join(" · ");
}
function Uo(e, t) {
  let a = [],
    n = ea(e, t.family),
    i = ja(e, t.family);
  if (i) a.push(`${t.family} Resonance active: ${i.name}`);
  else if (n >= 1) a.push(`${n + 1} ${t.family} skills — Resonance unlocked by this pick`);
  else a.push(`First ${t.family} piece — 1 away from Resonance planning`);
  if (t.burnDmg && vn(e, "ember")) a.push("Ember Glands already light your attacks — this stacks the bigger Burn");
  if (t.shield && e.echoId === "bram" && !e.severed) a.push("Bram's Picket Line makes shield turns stronger");
  if (t.cost >= 3 && e.echoId === "isolde" && !e.severed) a.push("Isolde makes your first skill each fight free");
  if (t.critBonus && e.crit >= 15) a.push(`Your ${e.crit}% crit makes this hit hard often`);
  if (t.heal && e.hp < e.maxHp * 0.6) a.push("You are hurt — this is live right now");
  return a.join(" · ");
}
function A5(e, t) {
  let a = Vh(e).filter(
    (o) => qh(t, o) && !(o.heal && !o.dmgMult && e.skills.map(ne).filter((c) => c.heal).length >= 2),
  );
  if (!a.length) return;
  let n = (o) => {
      let c = 1,
        d = ea(e, o.family);
      if (d === 1 && !ja(e, o.family)) c += 1.6;
      else if (d >= 2) c += 0.5;
      if (o.burnDmg && vn(e, "ember")) c += 0.6;
      if (o.shield && e.echoId === "bram") c += 0.8;
      return c;
    },
    i = a.reduce((o, c) => o + n(c), 0),
    s = Ne() * i;
  for (let o of a) if (((s -= n(o)), s <= 0)) return o;
  return a[0];
}
function Vh(e) {
  return No.filter((t) => !e.skills.includes(t.id));
}
function Qh(e) {
  return Ao.filter((t) => !e.mods.includes(t.id));
}
function Fh(e, t) {
  let a = [],
    n = Gt(Qh(e)),
    i = e.offersSinceSkill >= 2,
    s = A5(e, t),
    o = s ? { kind: "skill", refId: s.id, name: `Learn ${s.name}`, desc: `${s.flavor} (${s.cost} energy)` } : null;
  if (n[0] && Ne() < 0.85)
    a.push({ kind: "mod", refId: n[0].id, name: n[0].name, desc: `${n[0].gain}. Cost: ${n[0].cost}.` });
  if (
    (a.push({
      kind: "scrip",
      amount: ts(45, 75),
      name: "Take the scrip",
      desc: "Dry money, in this city, is a kind of miracle.",
    }),
    e.hp < e.maxHp * 0.92)
  )
    a.push({
      kind: "heal",
      amount: 26,
      name: "Catch your breath",
      desc: "Heal 26 HP under an awning while the rain argues with itself.",
    });
  if (e.tokens < 3)
    a.push({
      kind: "token",
      amount: 1,
      name: "Courier's token",
      desc: "One free reroll, no questions, courier's honor.",
    });
  if (e.stims < 4)
    a.push({
      kind: "stim",
      amount: 1,
      name: "Field stim",
      desc: "Heal 22 HP in a fight, whenever you choose to spend the turn.",
    });
  let c = [];
  if (((e.lastPity = !!(i && o)), e.lastPity)) e.pityTriggers = (e.pityTriggers ?? 0) + 1;
  if (o && (i || Ne() < 0.72)) c.push(o);
  let d = Mo.filter((f) => !_e(e, f.id));
  if (d.length && Ne() < 0.08) {
    let f = Kh(d);
    c.push({
      kind: "keepsake",
      refId: f.id,
      name: f.name,
      desc: f.desc + (f.drawback ? ` Drawback: ${f.drawback}` : ""),
    });
  }
  for (let f of Gt(a)) {
    if (c.length >= 3) break;
    if (!c.some((w) => w.kind === f.kind)) c.push(f);
  }
  if (c.length < 3)
    c.push({
      kind: "scrip",
      amount: ts(35, 55),
      name: "Salvage the stall",
      desc: "Convert the wreckage to dry scrip.",
    });
  return (
    (e.offersSinceSkill = c.some((f) => f.kind === "skill") ? 0 : e.offersSinceSkill + 1),
    Gt(c.slice(0, 3))
  );
}
function Yh(e, t, a) {
  let n = ma(t);
  if (!e.mods.includes(t)) e.mods.push(t);
  if (n.atk) e.atk += n.atk;
  if (n.crit) e.crit = Re(e.crit + n.crit, 0, 80);
  if (n.guard) e.guard = Re(e.guard + n.guard, 0, 85);
  if (n.maxHp) ((e.maxHp = Math.max(30, e.maxHp + n.maxHp)), (e.hp = Re(e.hp + Math.max(0, n.maxHp), 1, e.maxHp)));
  if (n.debt) lc(e, n.debt, a);
  return `${n.name} installed: ${n.gain}. Cost: ${n.cost}.`;
}
function nc(e, t) {
  let a = bn(t);
  if (!a || _e(e, t)) return "";
  if (((e.keepsakes = [...(e.keepsakes ?? []), t]), t === "porcelain-chip"))
    ((e.maxHp = Math.max(30, e.maxHp - 8)), (e.hp = Math.min(e.hp, e.maxHp)));
  if (t === "margin-note") ((e.maxHp = Math.max(30, e.maxHp - 18)), (e.hp = Math.min(e.hp, e.maxHp)));
  if (t === "glass-eel") ((e.crit = Re(e.crit + 7, 0, 80)), (e.guard = Re(e.guard - 6, 0, 85)));
  if (t === "last-stamp") e.tokens += 1;
  return `Keepsake claimed: ${a.name}. ${a.desc}${a.drawback ? ` Drawback: ${a.drawback}` : ""}`;
}
function Gh(e, t = !1) {
  let n = Gt(Mo.filter((i) => !_e(e, i.id)))
    .slice(0, 3)
    .map((i) => i.id);
  if (t && !n.includes("margin-note") && !_e(e, "margin-note")) n[2] = "margin-note";
  return n;
}
function d1(e, t, a) {
  if (t.kind === "skill" && t.refId) return (e.skills.push(t.refId), `You learn ${ne(t.refId).name}.`);
  if (t.kind === "mod" && t.refId) return Yh(e, t.refId, a);
  if (t.kind === "keepsake" && t.refId) return nc(e, t.refId);
  if (t.kind === "scrip") return ((e.scrip += t.amount ?? 50), `+${t.amount} scrip.`);
  if (t.kind === "heal") {
    let n = Math.min(e.maxHp - e.hp, (t.amount ?? 20) * (a.story || a.difficulty === "story" ? 2 : 1));
    return ((e.hp += n), `+${n} HP.`);
  }
  if (t.kind === "token") return ((e.tokens += 1), "+1 courier's token.");
  return ((e.stims += 1), "+1 field stim.");
}
var C5 = [
  { kind: "food", food: !0, name: "Restorative bowl", desc: "Heal 26 HP. Broth like a held hand.", hp: 26 },
  {
    kind: "food",
    food: !0,
    name: "Duelist's bowl",
    desc: "+2 ATK, −6 HP. The chili is a weapon.",
    hp: -6,
    atk: 2,
  },
  { kind: "food", food: !0, name: "Eel soup", desc: "Heal 14 HP, +5% crit. Faintly electric.", hp: 14, crit: 5 },
  {
    kind: "food",
    food: !0,
    name: "Ferryman's tin",
    desc: "Heal 18 HP, +4 max HP. Tam's own recipe.",
    hp: 18,
    maxHp: 4,
  },
  {
    kind: "food",
    food: !0,
    name: "Gambler's skewers",
    desc: "+8% crit, −8 HP. Canal eel, brave seasoning.",
    hp: -8,
    crit: 8,
  },
  {
    kind: "food",
    food: !0,
    name: "Union hall stew",
    desc: "Heal 34 HP, −1 ATK while it settles. Permanently.",
    hp: 34,
    atk: -1,
  },
];
function Ih(e, t) {
  let a = rc(e),
    n = (f, w = !1) =>
      Math.max(5, Math.round(f * a.price * (w ? a.food : 1) * Xh(e) * ((e.tideLevel ?? 0) >= 2 ? 1.15 : 1))),
    i = [],
    s = 0,
    o = () => `s${Date.now()}-${s++}-${Ne().toString(36).slice(2, 6)}`;
  (i.push({
    uid: o(),
    kind: "stim",
    name: "Field stim",
    desc: "Heal 22 HP in a fight. Tastes like a second chance.",
    price: n(35),
  }),
    i.push(
      Ne() < 0.5
        ? {
            uid: o(),
            kind: "patch",
            name: "Field patch",
            desc: "Heal 20 HP out of combat, from the run menu. Belt slot.",
            price: n(30),
          }
        : {
            uid: o(),
            kind: "smoke",
            name: "Smoke vial",
            desc: "Flee a non-boss fight. No spoils, no echoes — you live. Belt slot.",
            price: n(40),
          },
    ));
  for (let f of Gt(C5).slice(0, 2)) i.push({ ...f, uid: o(), price: n(30, !0) });
  let c = Gt(Vh(e).filter((f) => qh(t, f)))[0];
  if (c)
    i.push({
      uid: o(),
      kind: "skill",
      refId: c.id,
      name: `Vial: ${c.name}`,
      desc: `${c.flavor} (${c.cost} energy) — ${ai(e, c)}`,
      price: n(85),
    });
  let d = Gt(Qh(e))[0];
  if (d)
    i.push({
      uid: o(),
      kind: "mod",
      refId: d.id,
      name: d.name,
      desc: `${d.gain}. Cost: ${d.cost}.`,
      price: n(95),
    });
  i.push(
    Ne() < 0.5
      ? { uid: o(), kind: "token", name: "Courier's token", desc: "One free shop reroll.", price: n(25) }
      : {
          uid: o(),
          kind: "maxhp",
          name: "Load-bearing memory",
          desc: "+10 max HP, heal 10. A Tuesday, the sturdy kind.",
          price: n(70),
        },
  );
  while (i.length < 6)
    i.push({ uid: o(), kind: "stim", name: "Field stim", desc: "Heal 22 HP in a fight.", price: n(35) });
  return i.slice(0, 6);
}
function h1(e, t) {
  if (((e.shopNotice = ""), e.debt > 0)) {
    let a = Math.min(e.scrip, e.debt);
    ((e.scrip -= a),
      (e.debt -= a),
      (e.shopNotice =
        a > 0
          ? `Madame Vey collects ${a} scrip of your mod debt before she'll even look at you.${e.debt > 0 ? ` ${e.debt} still owing. "The ledger remembers, broker."` : ` "Square," she says. "Don't make a habit of it."`}`
          : `You owe ${e.debt} scrip and carry none. Vey sighs like a settling barge. "Browse, then. The ledger remembers."`));
  }
  e.shop = Ih(e, t);
}
function f1(e, t, a) {
  if (((e.scrip -= t.price), t.kind === "stim")) return ((e.stims += 1), "Field stim, pocketed.");
  if (t.kind === "patch")
    return ((e.patches = (e.patches ?? 0) + 1), "Field patch, belted. Heal out of combat from the run menu.");
  if (t.kind === "smoke")
    return ((e.smokes = (e.smokes ?? 0) + 1), "Smoke vial, belted. Flee a non-boss fight from the thumb bar.");
  if (t.kind === "token") return ((e.tokens += 1), "Courier's token, pocketed.");
  if (t.kind === "maxhp")
    return (
      (e.maxHp += 10),
      (e.hp = Math.min(e.maxHp, e.hp + 10)),
      "The Tuesday settles in, load-bearing. +10 max HP."
    );
  if (t.kind === "skill" && t.refId)
    return (e.skills.push(t.refId), `You drink the vial and learn ${ne(t.refId).name}.`);
  if (t.kind === "mod" && t.refId) return Yh(e, t.refId, a);
  let n = [];
  if (t.maxHp) ((e.maxHp += t.maxHp), n.push(`+${t.maxHp} max HP`));
  if (t.hp) {
    let i = t.hp;
    if (i > 0 && vn(e, "stomach")) i = Math.round(i / 2);
    if (i > 0 && (a.story || a.difficulty === "story")) i *= 2;
    ((e.hp = Re(e.hp + i, 1, e.maxHp)), n.push(`${i > 0 ? "+" : ""}${i} HP`));
  }
  if (t.atk) ((e.atk += t.atk), n.push(`${t.atk > 0 ? "+" : ""}${t.atk} ATK`));
  if (t.crit) ((e.crit = Re(e.crit + t.crit, 0, 80)), n.push(`+${t.crit}% crit`));
  return `${t.name}: ${n.join(", ")}.`;
}
function ic(e) {
  if (e.family === "Sever" || e.family === "Ember" || e.family === "Static") return "combat";
  if (e.family === "Aegis") return "love";
  return "trade";
}
function Ho(e, t) {
  let a = ne(t),
    n = e.skillUses?.[t] ?? 0,
    i = e.market?.[ic(a)] ?? 1;
  return Math.max(15, Math.round((35 + a.cost * 18 + n * 9) * i));
}
function sc(e, t, a) {
  let n = ne(t),
    i = Ho(e, t);
  if (((e.skills = e.skills.filter((s) => s !== t)), (e.soldSkills = [...(e.soldSkills ?? []), t]), a)) {
    let s = Math.min(e.debt, i);
    return (
      (e.debt -= s),
      `Sold ${n.name}: ${s} debt relieved. Collectors may fight with it now — that is printed, and it is true.`
    );
  }
  return (
    (e.scrip += i),
    `Sold ${n.name} for ${i} scrip. Collectors may fight with it now — that is printed, and it is true.`
  );
}
function m1(e, t, a, n) {
  let i = [];
  if (a.scrip) ((e.scrip = Math.max(0, e.scrip + a.scrip)), i.push(`${a.scrip > 0 ? "+" : ""}${a.scrip} scrip`));
  if (a.maxHp)
    ((e.maxHp += a.maxHp), (e.hp = Math.min(e.maxHp, e.hp + Math.max(0, a.maxHp))), i.push(`+${a.maxHp} max HP`));
  if (a.hp) {
    let s = a.hp > 0 && (n.story || n.difficulty === "story") ? a.hp * 2 : a.hp;
    ((e.hp = Re(e.hp + s, 0, e.maxHp)), i.push(`${s > 0 ? "+" : ""}${s} HP`));
  }
  if (a.atk) ((e.atk += a.atk), i.push(`${a.atk > 0 ? "+" : ""}${a.atk} ATK`));
  if (a.crit) ((e.crit = Re(e.crit + a.crit, 0, 80)), i.push(`+${a.crit}% crit`));
  if (a.stim) ((e.stims += a.stim), i.push(`+${a.stim} stim`));
  if (a.token) ((e.tokens += a.token), i.push(`+${a.token} token`));
  if (a.debt) {
    let s = lc(e, a.debt, n);
    if ((i.push(`${a.debt} scrip debt`), s)) i.push(s);
  }
  if (a.echoes) ((e.echoesEarned += a.echoes), i.push(`+${a.echoes} echoes`));
  if (a.skill) {
    let s = Gt(Vh(e).filter((o) => qh(t, o)))[0];
    if (s) (e.skills.push(s.id), i.push(`Learned ${s.name}`));
  }
  if (a.mod) {
    let s = Gt(Qh(e))[0];
    if (s) i.push(Yh(e, s.id, n));
  }
  if (a.keepsake) {
    let s = Mo.filter((o) => !_e(e, o.id));
    if (s.length) i.push(nc(e, Kh(s).id));
  }
  if (a.flags) {
    if (((e.flags = { ...(e.flags ?? {}), ...a.flags }), a.flags.tamDebt === "settled")) st(t, "chain-tam");
    if (a.flags.veyTrust === "back-shelf") st(t, "chain-vey");
    if (a.flags.choirHeard === "loft") st(t, "chain-choir");
    for (let [s, o] of Object.entries(a.flags)) {
      let c = s.match(/^chain-(.+)-done$/);
      if (c && o === "done") st(t, `ending-${c[1]}`);
    }
  }
  if (a.lore && !t.lore.includes(a.lore))
    (t.lore.push(a.lore), (e.loreGained = (e.loreGained ?? 0) + 1), i.push("Lore remembered"));
  return i;
}
var B5 = ["Sever", "Ember", "Aegis", "Ledger", "Static"],
  ea = (e, t) => e.skills.filter((a) => ne(a).family === t).length,
  De = (e, t) => (e.resonances ?? []).includes(t),
  ja = (e, t) => Bo.find((a) => a.family === t && De(e, a.id));
function p1(e) {
  for (let t of B5) if (ea(e, t) >= 2 && !ja(e, t)) return t;
  return null;
}
var _e = (e, t) => (e.keepsakes ?? []).includes(t);
function zo(e, t) {
  let a = e.skillUpgrades?.[t.id] ?? 0;
  if (!a) return t;
  let n = { ...t };
  if (a >= 1 && n.dmgMult) n.dmgMult = Math.round((n.dmgMult + 0.25) * 100) / 100;
  if (a >= 1 && !n.dmgMult && n.heal) n.heal += 6;
  if (a >= 1 && !n.dmgMult && !n.heal && n.shield) n.shield += 6;
  if (a >= 2) n.cost = Math.max(0, n.cost - 1);
  return n;
}
var Ph = (e, t) => (e.skillUpgrades?.[t] ?? 0) > 0,
  a1 = [0, 6, 14];
function ye(e) {
  let t = e.bondXP ?? 0;
  return t >= a1[2] ? 3 : t >= a1[1] ? 2 : 1;
}
function Zh(e, t) {
  let a = ye(e);
  e.bondXP = (e.bondXP ?? 0) + t;
  let n = ye(e);
  if (
    ((e.bondTierReached = Math.max(e.bondTierReached ?? 1, n)),
    n === 3 && e.flags?.[`chain-${e.echoId}-done`] === "done")
  )
    e.trueSignature = !0;
  return n > a;
}
function oc(e) {
  if (
    ((e.defiances = (e.defiances ?? 0) + 1),
    (e.disapproval = Math.min(3, (e.disapproval ?? 0) + 1)),
    (e.defiances ?? 0) >= 3 && !e.severed)
  )
    return ((e.severed = !0), !0);
  return !1;
}
function rc(e) {
  let t = ie(e.echoId);
  if (e.severed)
    return {
      price: e.echoId === "pip" ? 1.1 : 1,
      food: 1,
      note: `${t.name.split(" ")[0]} is severed: no dialogue, no price help.`,
    };
  let { priceMult: a, foodMult: n } = t;
  if (ye(e) >= 2 && e.echoId === "pip") a = 0.8;
  if (ye(e) >= 2 && e.echoId === "juno") a = 0.85;
  let i = (e.disapproval ?? 0) * 0.05;
  if (i > 0) a += i;
  if (_e(e, "toll-receipt")) a *= 0.9;
  return { price: a, food: n, note: i > 0 ? `Disapproval raises prices +${Math.round(i * 100)}%.` : t.shopNote };
}
function It(e) {
  let t = (_e(e, "widow-abacus") ? 15 : 0) - ((e.tideLevel ?? 0) >= 1 ? 15 : 0);
  return [30 + t, 60 + t, 90 + t];
}
function lc(e, t, a) {
  if (t <= 0) return "";
  let n = t;
  if (a?.story || e.difficulty === "story") n = Math.ceil(n / 2);
  if (e.charId === "silas") n = Math.floor(n * 0.75);
  if ((e.tideLevel ?? 0) >= 4) n = Math.ceil(n * 1.25);
  e.debt += n;
  let [i, s, o] = It(e),
    c = e.debtThresholds ?? (e.debtThresholds = []),
    d = [];
  if (e.debt >= i && !c.includes(i))
    (c.push(i), (e.collectorPending = !0), d.push(`Debt ${e.debt}: a Collector has been dispatched.`));
  if (e.debt >= s && !c.includes(s))
    (c.push(s), (e.collectorPending = !0), d.push(`Debt ${e.debt}: shop prices rise +20% until you pay down.`));
  if (e.debt >= o && !c.includes(o))
    (c.push(o),
      (e.foreclosurePending = !0),
      d.push(`Debt ${e.debt}: foreclosure. They will take a memory unless you pay.`));
  return d.join(" ");
}
function Xh(e) {
  if (e.charId === "silas") return 1;
  let [, t] = It(e);
  return e.debt >= t ? 1.2 : 1;
}
var ns = [
    {
      id: "pool-short-sale",
      kind: "skill",
      refId: "short-sale",
      cost: 15,
      name: "Pool: Short Sale",
      desc: "Sever skill joins reward/shop pools. Sell high, cut low.",
    },
    {
      id: "self-odette",
      kind: "self",
      refId: "odette",
      cost: 35,
      name: "Self: Odette Lark",
      desc: "The Cartographer. Flooded nodes lose their harder intents.",
    },
    {
      id: "pool-compound",
      kind: "skill",
      refId: "compound-interest",
      cost: 25,
      name: "Pool: Compound Interest",
      desc: "Ledger skill joins the pools. Time is money — theirs.",
    },
    {
      id: "echo-silt",
      kind: "echo",
      refId: "silt",
      cost: 45,
      name: "Echo: Mother Silt",
      desc: "Dead tide-priestess. Enemies start Weakened; parish food rates.",
    },
    {
      id: "pool-bell-toll",
      kind: "skill",
      refId: "bell-toll",
      cost: 35,
      name: "Pool: Bell Toll",
      desc: "Static skill joins the pools. The Exchange bell, point-blank.",
    },
    {
      id: "self-silas",
      kind: "self",
      refId: "silas",
      cost: 80,
      name: "Self: Silas Crowe",
      desc: "The Underwriter. Debt accrues slower; prices never rise from it.",
    },
    {
      id: "pool-pyre",
      kind: "skill",
      refId: "pyre-ledger",
      cost: 45,
      name: "Pool: Pyre Ledger",
      desc: "Ember skill joins the pools. Burn the books, bill the ashes.",
    },
    {
      id: "echo-juno",
      kind: "echo",
      refId: "juno",
      cost: 100,
      name: "Echo: Juno Park",
      desc: "Dead exchange runner. Energy off enemy tells; floor discount.",
    },
    {
      id: "pool-dry-dock",
      kind: "skill",
      refId: "dry-dock-hands",
      cost: 55,
      name: "Pool: Dry Dock Hands",
      desc: "Aegis skill joins the pools. Caulk, patch, breathe.",
    },
    {
      id: "pool-final-bell",
      kind: "skill",
      refId: "final-bell",
      cost: 65,
      name: "Pool: Final Bell",
      desc: "Sever skill joins the pools. Trading is closed.",
    },
  ],
  ni = (e, t) => (e.officeUnlocks ?? []).includes(t);
function qh(e, t) {
  if (!t.poolLocked) return !0;
  if (!e) return !1;
  return ns.some((a) => a.refId === t.id && ni(e, a.id));
}
var g1 = [
    { level: 1, name: "Collectors Arrive Sooner", desc: "Debt thresholds are 15 lower. +15% echoes." },
    { level: 2, name: "The Floor Takes Its Cut", desc: "Shop prices +15%. +30% echoes." },
    { level: 3, name: "Elites Learn", desc: "Elite Collectors gain a second routine and +1 ATK. +45% echoes." },
    { level: 4, name: "Thin Water", desc: "Dry Dock healing halved; Debt gains +25%. +60% echoes." },
    {
      level: 5,
      name: "The Ledger Opens Early",
      desc: "Bosses enter Phase II at 60% HP; enemies +10% HP. +80% echoes.",
    },
  ],
  y1 = [
    {
      id: "death-combat",
      title: "Closed by violence",
      line: `Tam: "The canal takes the loud ones first. Quiet's not safety, mind. Just a slower fare."`,
      how: "Die in a fight",
    },
    {
      id: "death-event",
      title: "Closed by the market",
      line: 'Tam: "Stories kill more brokers than blades. Stories have better margins."',
      how: "Die to an event choice",
    },
    {
      id: "death-debt",
      title: "Closed by foreclosure",
      line: `Tam: "Debt's just drowning with paperwork. Pay the small numbers early, broker."`,
      how: "Lose a memory to foreclosure",
    },
    {
      id: "boss-archivist",
      title: "The Archivist, read aloud",
      line: `Tam: "She catalogued her own tears once. Nobody's only one thing. Not even her."`,
      how: "Close Act 1",
    },
    {
      id: "boss-ledger",
      title: "The Ledger-Keeper, settled",
      line: 'Tam: "Written off. In nine years nobody made her do that. The water said you would."',
      how: "Close Act 2",
    },
    {
      id: "chain-tam",
      title: "Tam's accounting",
      line: 'Tam: "The canal pays its debts. Remember who taught the Exchange that."',
      how: "Settle with Tam in the Exchange",
    },
    {
      id: "chain-vey",
      title: "Vey's back shelf",
      line: `Tam: "Staff rates. Don't die owing the family."`,
      how: "Reach the black-market tier",
    },
    {
      id: "chain-choir",
      title: "The Choir's price",
      line: `Tam: "They're paid not to sing her name. Names are load-bearing, broker."`,
      how: "Learn what the loft cost",
    },
    {
      id: "bond-tier3",
      title: "A bond, full strength",
      line: `Tam: "The dead don't get lighter. You just learn the carrying."`,
      how: "Reach Bond tier 3",
    },
    {
      id: "severed",
      title: "Severed",
      line: 'Tam: "Silence from the dead is also a fare. Some pay it gladly. Some pay it twice."',
      how: "Defy an echo three times",
    },
    {
      id: "legacy-filed",
      title: "A Closed Account, filed",
      line: `Tam: "They're not gone. They're inventory with opinions. Bond one sometime."`,
      how: "Die at Bond tier 2 or higher",
    },
    {
      id: "resonance",
      title: "Resonance",
      line: `Tam: "Two memories in the same key. The water hums along. So do I, when nobody's paying."`,
      how: "Choose a Resonance",
    },
    {
      id: "keepsake",
      title: "Keepsakes of the Dead",
      line: `Tam: "Small things, carried right, outweigh big ones. That's ferry law."`,
      how: "Claim a Keepsake",
    },
    {
      id: "ending-isolde",
      title: "Isolde's wedding, finished",
      line: 'Tam: "She sang the last verse herself. The water kept time. Weddings down here end when the debt does."',
      how: "Finish Isolde's chain",
    },
    {
      id: "ending-bram",
      title: "Bram's crew, named",
      line: `Tam: "He read the names off the banner slow, like fares. Crew's at rest. Gate's lighter."`,
      how: "Finish Bram's chain",
    },
    {
      id: "ending-pip",
      title: "Pip's rigged game, settled",
      line: 'Tam: "Kid finally lost honest. Grinned doing it. Some debts you pay by playing fair once."',
      how: "Finish Pip's chain",
    },
    {
      id: "ending-silt",
      title: "Mother Silt's parish, drowned kind",
      line: `Tam: "She blessed the flood instead of fighting it. Parish sleeps dry inside the wet. Don't ask how."`,
      how: "Finish Mother Silt's chain",
    },
    {
      id: "ending-juno",
      title: "Juno's last trade, closed",
      line: 'Tam: "She sold her own name back to the floor. Bought a morning with it. Fair price, she said."',
      how: "Finish Juno's chain",
    },
    {
      id: "elite",
      title: "The Senior Collector",
      line: 'Tam: "Escalation has a face, broker. Polite. Punctual. Armed."',
      how: "Beat an elite Collector",
    },
  ];
function st(e, t) {
  if (((e.codex ??= []), e.codex.includes(t))) return !1;
  return (e.codex.push(t), !0);
}
var xn = {
    combat: "Fight",
    event: "Story",
    shop: "Shop",
    mini: "Gate exam",
    boss: "Act boss",
    elite: "Elite Collector",
    rest: "Dry Dock",
  },
  uc = { combat: "sword", event: "event", shop: "shop", mini: "gate", boss: "eye", elite: "coin", rest: "heart" };
function Lo(e) {
  if (e.act === 3) return `Act 3 · ${e.index - e.rail.start + 1}/${stations.length}`;
  let t = e.act ?? 1,
    a = t === 2 ? Math.max(1, e.encounters.length - 12) : Math.min(12, e.encounters.length),
    n = t === 2 ? e.index - 11 : e.index + 1;
  return `Act ${t} · ${Math.min(a, Math.max(1, n))}/${a}`;
}
function jo(e) {
  let t = e.run;
  if (!t) return;
  let a = t.encounters[t.index];
  if (!a) return;
  if (
    ((e.meta.best = Math.max(e.meta.best, t.index + 1)),
    (t.combat = null),
    (t.shop = null),
    (t.rewards = null),
    a.kind === "combat" || a.kind === "mini" || a.kind === "elite")
  ) {
    (tc(t, a.id ?? "ghoul", e.meta), (t.phase = "encounter"));
    let n = t.combat;
    if (n) hc(e, n.enemyId, n.intent.type, n.intent.dmg, !0);
  } else if (a.kind === "boss") t.phase = "bossIntro";
  else if (a.kind === "shop") (h1(t, e.meta), (t.phase = "encounter"));
  else t.phase = "encounter";
}
function hc(e, t, a, n, i = !1) {
  let s = (e.meta.seenMoves ??= {}),
    o = s[t] ?? { types: [], maxDmg: 0, fights: 0 };
  if (!o.types.includes(a)) o.types.push(a);
  if (((o.maxDmg = Math.max(o.maxDmg, n)), i)) o.fights += 1;
  s[t] = o;
}
function af(e) {
  let t = e.run;
  if (!t) return !1;
  let a = p1(t);
  if (a && t.phase !== "dead" && t.phase !== "victory")
    return ((t.pendingResonance = a), (t.phase = "resonance"), st(e.meta, "resonance"), !0);
  return !1;
}
function ii(e, t) {
  let a = e.run;
  if (!a) return;
  if (((a.echoesEarned += t), (a.tide = (a.tide ?? a.index) + 1), (a.index += 1), af(e))) return;
  Ko(e);
}
function Ko(e) {
  let t = e.run;
  if (!t) return;
  if (t.foreclosurePending) {
    t.phase = "foreclosure";
    return;
  }
  if (t.collectorPending) {
    if (
      ((t.collectorPending = !1),
      t.encounters.splice(t.index, 0, { kind: "elite", id: "collector-elite", collector: !0 }),
      t.routeLayers)
    )
      t.routeLayers.splice(t.index, 0, [{ kind: "elite", id: "collector-elite", collector: !0 }]);
    jo(e);
    return;
  }
  if (
    t.routeLayers && !t.severed && t.act === 2 &&
    t.flags?.[`chain-${t.echoId}-1`] === "done" &&
    t.flags?.[`chain-${t.echoId}-done`] !== "done"
  ) {
    let n = `chain-${t.echoId}-2`;
    if (!t.routeLayers.slice(t.index).some((s) => s.some((o) => o.id === n)))
      for (let s = t.routeLayers.length - 2; s > t.index; s--) {
        let o = t.routeLayers[s]?.find((c) => c.kind === "event");
        if (o) {
          o.id = n;
          break;
        }
      }
  }
  let a = t.routeLayers?.[t.index];
  if (a && a.length > 1) {
    t.phase = "route";
    return;
  }
  jo(e);
}
function tf(e, t) {
  let a = e.run;
  if (!a || a.finished) return;
  ((a.finished = !0), (a.finishedAt = new Date().toISOString()));
  let n = a.encounters.length;
  {
    let d = `${a.charId}+${a.echoId}`,
      f = (e.meta.pairingStats ??= {})[d] ?? { runs: 0, wins: 0, best: 0 };
    if (((f.runs += 1), t)) f.wins += 1;
    ((f.best = Math.max(f.best, t ? n : a.index)), (e.meta.pairingStats[d] = f));
  }
  let i = t ? n : a.index,
    s = t ? 30 + (as(e.meta, "dawn") ? 5 : 0) : 2 + i,
    o = 1 + (a.tideLevel ?? 0) * 0.15 + (a.difficulty === "brutal" ? 0.25 : 0);
  ((s = Math.round(s * o)),
    (a.echoesEarned += s),
    (a.payoutNote = t
      ? `Both files closed: +${s} echoes${o > 1 ? " (Tide/Brutal bonus included)" : ""}, plus everything the market paid on the way.`
      : `The market pays even for this: +${s} echoes for ${i} encounter${i === 1 ? "" : "s"} cleared, plus what you earned on the way. Death is never a zero.`),
    (e.meta.echoes += a.echoesEarned),
    (e.meta.lifetimeEchoes = (e.meta.lifetimeEchoes ?? 0) + a.echoesEarned));
  let c = t ? "Paid in full, in person." : a.deathCause || "The market collected.";
  if (
    ((e.meta.memorials = [
      {
        charId: a.charId,
        echoId: a.echoId,
        won: t,
        act: a.act ?? 1,
        reached: i,
        deathLine: c,
        bondTier: a.bondTierReached ?? ye(a),
        keepsakes: [...(a.keepsakes ?? [])],
        date: new Date().toISOString(),
      },
      ...(e.meta.memorials ?? []),
    ].slice(0, 12)),
    t)
  ) {
    if (
      ((e.meta.wins += 1), (e.meta.fullClears = (e.meta.fullClears ?? 0) + 1), !e.meta.cleared.includes(a.charId))
    )
      e.meta.cleared.push(a.charId);
    (st(e.meta, "boss-ledger"), (a.phase = "victory"));
  } else if (
    ((e.meta.deaths += 1),
    (a.phase = "dead"),
    st(
      e.meta,
      a.deathCause.includes("foreclosure")
        ? "death-debt"
        : a.deathCause.includes("collected at")
          ? "death-event"
          : "death-combat",
    ),
    (a.bondTierReached ?? 1) >= 2)
  ) {
    let d = a.skills.find((w) => !ce(a.charId).skills.includes(w)) ?? a.skills[0] ?? "sever",
      f = {
        id: `legacy-${Date.now()}`,
        charId: a.charId,
        echoId: a.echoId,
        skillId: d,
        deathLine: c,
        act: a.act ?? 1,
        date: new Date().toISOString(),
      };
    ((e.meta.legacyEchoes = [f, ...(e.meta.legacyEchoes ?? [])].slice(0, 5)),
      (a.closedAccountFiled = !0),
      st(e.meta, "legacy-filed"));
  }
}
// Keep route cards, map details and actual resting on one formula.
export function dockHeal(run) {
  return Math.round(run.maxHp * 0.35 * ((run.tideLevel ?? 0) >= 4 ? 0.5 : 1) * (_e(run, "candle-stub") ? 1.5 : 1));
}
export function dockNote(run) {
  const heals = Math.min(run.maxHp - run.hp, dockHeal(run));
  const options = [];
  if (heals > 0) options.push("heal " + heals + " HP");
  if (run.skills.some(id => (run.skillUpgrades?.[id] ?? 0) < 2)) options.push("upgrade a skill");
  if (run.debt && run.scrip >= 2) options.push("reduce debt");
  if (!options.length) return "No repair needed. The Tide still rises.";
  const last = options.pop();
  const choices = options.length ? options.join(", ") + " or " + last : last;
  return choices[0].toUpperCase() + choices.slice(1) + ". The Tide rises.";
}
export function floodNote(node, run) {
  if (!node.flooded || !["combat", "elite"].includes(node.kind)) return "";
  const strength = run.charId === "odette" ? "Odette cancels the penalty" : "Foe +15% HP, +1 ATK";
  // Both fight types roll loot before the elite grants its extra rewards.
  return "Flooded · " + strength + " · +50% scrip";
}
function dc(e, t) {
  if (e.rail) return e.id === "trace" ? "The Trace. Save the fitters to secure both Crew and Copper." :
    stations.find(([id]) => id === e.id)?.[2] ?? "The Rainline.";
  const note = floodNote(e, t);
  const a = note ? " " + note + "." : "";
  switch (e.kind) {
    case "elite":
      return `Elite Collector: senior pattern, resists Delay${(t.soldSkills?.length ?? 0) ? ", fights with a skill you sold" : ""}. Guaranteed Keepsake choice + ${_e(t, "last-stamp") ? "2 reroll tokens" : "reroll token"}.${a}`;
    case "rest":
      return "Dry Dock · " + dockNote(t);
    case "shop":
      return "Shop: debt collected, food is a tradeoff, sell-a-memory and pay-down at the counter. Preparation, not luck.";
    case "mini":
      return (t.act ?? 1) === 2
        ? "Build exam: the Bellkeeper tests your Guard. The shop before him is preparation. Winning earns a courier token."
        : "Build exam: the Tollkeeper tests your Guard. The shop before him is preparation, not luck. Winning earns a courier token.";
    case "boss":
      return (t.act ?? 1) === 2
        ? "The Ledger-Keeper. Phase II, resists Delay. Keepsake 1-of-3 already banked from Act 1 — spend it well."
        : "The Archivist. Phase II, resists Delay. Winning offers a Keepsake, then Act 2 opens.";
    case "event":
      return `A story with printed odds, printed risks, and Bond consequences.${a}`;
    default:
      return `A fight against ${e.id ? fa(e.id).name : "the market"}. Intent first, always. Spoils are choice-of-3 plus paid Skip.${a}`;
  }
}

export { Ka, Jl, Wl, ec, as, _o, Oo, Ro, ts, s1, o1, vn, jh, La, tc, ti, ai, c1, $o, u1, Uo, Fh, nc, Gh, d1, Ih, f1, ic, Ho, sc, m1, ea, ja, _e, zo, Ph, ye, Zh, oc, rc, It, lc, Xh, ns, ni, g1, y1, st, xn, uc, Lo, jo, hc, af, ii, Ko, tf, dc, Ne, Kh, Gt, Re, p1, Yh, A5, h1, r1 };
