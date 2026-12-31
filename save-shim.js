// Local-only successor to the v6 POST interceptor. Keep the old key intact
// so opening either edition can never feed Act III state to the old UI.
import { Jl, Wl } from "./src/engine.mjs";
import { Ft, Yt, No, Co, Ao, Mo, Bo } from "./src/catalog.mjs";
import { stations, finales } from "./src/line-map.mjs";

export const PREVIOUS_KEY = "neon-requiem-save-v1";
export const CURRENT_KEY = "neon-requiem-save-v2";
const phases = new Set(["encounter", "bossIntro", "dead", "victory", "resonance", "foreclosure",
  "route", "keepsake", "transition", "opening", "result", "reward", "rail"]);
const object = value => !!value && typeof value === "object" && !Array.isArray(value);
const known = (items, id) => items.some(item => item.id === id);
const validList = (values, items) => Array.isArray(values) && values.every(id => known(items, id));
const strings = values => Array.isArray(values) && values.every(item => typeof item === "string");
const pair = entry => object(entry) && known(Ft, entry.charId) && known(Yt, entry.echoId);
const fightKinds = new Set(["combat", "mini", "elite", "boss"]);
const node = entry => object(entry) && (fightKinds.has(entry.kind)
  ? known(Co, entry.id)
  : ["event", "shop", "rest"].includes(entry.kind) && (entry.id == null || typeof entry.id === "string"));
const numberMap = value => object(value) && Object.values(value).every(Number.isFinite);
function item(entry) {
  if (!object(entry) || typeof entry.name !== "string" || typeof entry.desc !== "string") return false;
  switch (entry.kind) {
    case "skill": return known(No, entry.refId);
    case "mod": return known(Ao, entry.refId);
    case "keepsake": return known(Mo, entry.refId);
    default: return ["stim", "heal", "food", "patch", "scrip", "token", "smoke"].includes(entry.kind);
  }
}

function check(condition) {
  if (!condition) throw Error("Unsupported or damaged save");
}

function checkRun(run) {
  check(object(run) && [1, 2, 3].includes(run.act) && phases.has(run.phase));
  check(pair(run) && object(run.flags) && object(run.market));
  check(numberMap(run.skillUpgrades) && numberMap(run.skillUses) && validList(run.soldSkills, No));
  check(["story", "standard", "brutal"].includes(run.difficulty));
  check(Array.isArray(run.debtThresholds) && run.debtThresholds.every(Number.isFinite));
  for (const key of ["hp", "maxHp", "scrip", "atk", "guard", "crit", "stims", "tokens", "echoesEarned", "rngState", "choicesMade", "kills", "debt", "tideLevel"]) {
    check(Number.isFinite(run[key]));
  }
  check(run.maxHp > 0 && run.hp >= 0 && run.hp <= run.maxHp);
  check(validList(run.skills, No) && validList(run.mods, Ao));
  check(validList(run.keepsakes, Mo) && validList(run.resonances, Bo));
  check(Array.isArray(run.encounters) && Number.isInteger(run.index) && object(run.encounters[run.index]));
  check(run.encounters.every(node));
  if (run.routeLayers != null) {
    check(Array.isArray(run.routeLayers) && run.routeLayers.every(layer => Array.isArray(layer) && layer.every(node)));
  }
  const here = run.encounters[run.index];
  if (run.phase === "resonance") check(Bo.some(benefit => benefit.family === run.pendingResonance));
  if (run.phase === "result") check(strings(run.resultNotes) && typeof run.resultText === "string");
  if (run.phase === "route") check(Array.isArray(run.routeLayers?.[run.index]) && run.routeLayers[run.index].length);
  if (run.phase === "reward") check(Array.isArray(run.rewards) && run.rewards.length && run.rewards.every(item));
  if (run.phase === "keepsake") check(validList(run.keepsakeChoices, Mo) && run.keepsakeChoices.length);
  if (run.phase === "encounter") {
    if (here.kind === "shop") check(Array.isArray(run.shop) && run.shop.every(entry => item(entry) && Number.isFinite(entry.price)));
    if (fightKinds.has(here.kind)) check(run.combat?.enemyId === here.id);
  }
  if (run.combat) {
    const c = run.combat;
    check(known(Co, c.enemyId) && object(c.intent) && Number.isFinite(c.intent.dmg) &&
      Number.isFinite(c.hp) && Number.isFinite(c.energy) && strings(c.log));
    check(typeof c.intent.label === "string" && ["charge", "shield", "attack", "heavy", "debuff"].includes(c.intent.type));
    check(c.lastFamily == null || No.some(skill => skill.family === c.lastFamily));
    check(c.soldSkillId == null || known(No, c.soldSkillId));
    for (const key of ["maxHp", "atk", "shield", "turn", "patternIdx", "playerShield"]) check(Number.isFinite(c[key]));
  }
  if (run.act !== 3) {
    check(run.phase !== "rail" && !run.rail);
    return;
  }
  const rail = run.rail;
  check(object(rail) && Number.isInteger(rail.start) && rail.start > 0 &&
    run.encounters[rail.start - 1]?.id === "ledgerkeeper");
  const offset = run.index - rail.start;
  check(offset >= 0 && offset < stations.length && run.encounters.length === rail.start + stations.length);
  check(Number.isInteger(rail.fuses) && rail.fuses >= 0 && Number.isFinite(rail.bonusShield));
  check(Array.isArray(rail.history) && rail.history.every(h => object(h) && typeof h.label === "string" && typeof h.receipt === "string"));
  check(typeof rail.crew === "boolean" && typeof rail.copper === "boolean");
  check(["rail", "encounter", "victory", "dead"].includes(run.phase));
  check(rail.history.length === offset + (run.phase === "rail" ? 0 : 1));
  if (offset >= 1) check(["crew", "copper"].includes(rail.route));
  if (offset > 3) check(["lend", "keep"].includes(rail.self));
  if (offset > 6) check(["release", "seal"].includes(rail.client));
  check(run.phase === "encounter" ? !!run.combat && run.combat.enemyId === run.encounters[run.index].id : !run.combat);
  check(!!run.finished === ["victory", "dead"].includes(run.phase));
  check(run.phase === "victory" ? typeof rail.ending === "string" && Object.hasOwn(finales, rail.ending) &&
    offset === stations.length - 1 : !rail.ending);
  if (rail.ending === "patch") check(rail.crew && rail.copper);
  for (const [i, [id]] of stations.entries()) {
    const node = run.encounters[rail.start + i];
    check(node.rail && (node.id === id || (id === "siding" && node.id === "trace" && rail.detour)));
  }
}

export function restore(raw) {
  const data = JSON.parse(raw);
  check(object(data) && object(data.meta) && object(data.settings));
  check([3, 4, 5].includes(data.version ?? 3));
  check(!data.run || data.run.act !== 3 || data.version === 5);
  const state = Wl(data);
  // v6 could store a negative balance when a skill spent the last HP.
  // Keep its settled outcome and any banked payout, clamping only the meter.
  if (data.version !== 5 && Number.isFinite(state.run?.hp) && state.run.hp < 0 &&
      ["dead", "victory", "reward", "keepsake"].includes(state.run.phase)) state.run.hp = 0;
  if (state.run) {
    checkRun(state.run);
    if (state.run.difficulty !== state.settings.difficulty) {
      // The old picker saved its radio immediately, even when cancelled.
      if (!state.run.cheated) state.settings.story = state.run.difficulty === "story";
      state.settings.difficulty = state.run.difficulty;
    }
  }
  for (const key of ["echoes", "runs", "wins", "deaths", "lifetimeEchoes"]) check(Number.isFinite(state.meta[key]));
  for (const key of ["lore", "cleared", "defeated", "seenEvents", "inspectedSkills", "officeUnlocks",
    "codex", "triedPairings"]) check(strings(state.meta[key]));
  check(Array.isArray(state.meta.memorials) && state.meta.memorials.every(entry => pair(entry) &&
    typeof entry.deathLine === "string" && validList(entry.keepsakes ?? [], Mo)));
  for (const memorial of state.meta.memorials) memorial.keepsakes ??= [];
  check(Array.isArray(state.meta.legacyEchoes) && state.meta.legacyEchoes.every(entry => pair(entry) && known(No, entry.skillId)));
  check(object(state.meta.seenMoves) && Object.values(state.meta.seenMoves).every(record =>
    object(record) && strings(record.types) && Number.isFinite(record.fights) && Number.isFinite(record.maxDmg)));
  check(object(state.meta.pairingStats) && Object.values(state.meta.pairingStats).every(numberMap));
  check(strings(state.settings.hintsSeen) && object(state.settings.audio));
  for (const key of ["master", "music", "sfx", "ambience"]) {
    const level = state.settings.audio[key];
    check(Number.isFinite(level) && level >= 0 && level <= 1);
  }
  for (const key of ["railTrips", "railWins", "railDeaths"]) {
    if (state.meta[key] != null) check(Number.isSafeInteger(state.meta[key]) && state.meta[key] >= 0);
  }
  check(state.meta.railEndings == null || (strings(state.meta.railEndings) &&
    state.meta.railEndings.every(key => Object.hasOwn(finales, key))));
  check(state.backup == null || typeof state.backup === "string");
  state.version = data.version === 5 ? 5 : 4;
  return state;
}

export function exportCode(state) {
  const json = JSON.stringify({ ...state, backup: null });
  const bytes = new TextEncoder().encode(json);
  let text = "";
  for (let i = 0; i < bytes.length; i += 4096) text += String.fromCharCode(...bytes.subarray(i, i + 4096));
  return "NR" + (state.version === 5 ? 5 : 4) + "." + btoa(text);
}

export function importCode(code) {
  const input = code.trim();
  check(input.length < 4_000_000);
  const body = atob(input.replace(/^NR[345]\./, ""));
  const json = new TextDecoder("utf-8", { fatal: true }).decode(Uint8Array.from(body, c => c.charCodeAt(0)));
  return restore(json);
}

// Storage may throw even when reading the localStorage property. Treat it as
// optional and leave unreadable data intact until a deliberate import/reset.
export function openStorage(getStorage = () => window.localStorage) {
  let storage, blocked = false, state, warning = "";
  try {
    storage = getStorage();
    const raw = storage.getItem(CURRENT_KEY) ?? storage.getItem(PREVIOUS_KEY);
    state = raw === null ? Jl() : restore(raw);
  } catch {
    blocked = true;
    state = Jl();
    warning = "Save unavailable. Autosave paused. Keep this tab open and export in Settings.";
  }
  function save(value, replace = false) {
    if (replace) blocked = false;
    if (blocked) return warning;
    try {
      storage.setItem(CURRENT_KEY, JSON.stringify(value));
      return "";
    } catch {
      return "Couldn’t save on this device. Export your code in Settings before leaving.";
    }
  }
  return { state, warning, save };
}
