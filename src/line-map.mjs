// The order is part of the v5 save format. Encounter ids are stable even
// when Debt inserted collectors before the Ledger-Keeper.
export const stations = [
  ["platform", "The Rainline", "Last tram out of the Exchange. Recover and follow the phone."],
  ["branch", "The night shift", "Recruit the crew or follow a copper wire up the gantry."],
  ["moth", "Relay Moth", "Burn, then a charged strike. One fuse cancels a move."],
  ["self", "Playback", "Your own borrowed voice is on the test reel."],
  ["siding", "The siding", "Fight the Trace for a spare circuit or ride past and recover."],
  ["lineman", "The Linesman", "The gantry keeper charges first. It resists Delay."],
  ["client", "A private call", "A message for your client, even if your bond is severed."],
  ["stores", "The last stop", "Make one guaranteed repair or prepare an offensive upgrade."],
  ["operator", "The Last Operator", "Two phases. She resists Delay. Save a fuse for the second."],
  ["board", "The switchboard", "Keep the sirens, cut the line or build a network with Crew and Copper."],
];

export const lineEnemies = [
  {
    id: "moth", name: "Relay Moth", epithet: "It feeds on the gaps between words",
    intro: "A clatter of perforated paper. A hundred feet of flood warnings fold into wings.",
    hp: 128, atk: 15, pattern: ["debuff", "charge", "attack", "shield", "heavy"],
    debuff: "burn", accent: "#ffd083",
  },
  {
    id: "trace", name: "The Trace", epithet: "The voices nobody collected",
    intro: "A shape made of cable hauls itself up the ladder. Every mouth in the glass is yours.",
    hp: 167, atk: 19, pattern: ["attack", "debuff", "heavy", "charge", "shield"],
    debuff: "weak", accent: "#cbf573",
  },
  {
    id: "lineman", name: "The Linesman", epithet: "Repairs in progress",
    intro: "The pliers open half an inch wider than your throat. A warning light comes on, belatedly.",
    hp: 277, atk: 19, pattern: ["charge", "shield", "attack", "debuff", "heavy", "attack"],
    debuff: "weak", mini: true, accent: "#ffaf63",
  },
  {
    id: "operator", name: "The Last Operator", epithet: "Nine years without relief",
    intro: "She spares one hand for you. With the other she keeps a thousand lines open.",
    hp: 406, atk: 23, pattern: ["debuff", "attack", "charge", "shield", "heavy", "attack"],
    secondPattern: ["charge", "attack", "debuff", "heavy", "shield", "attack"],
    debuff: "burn", boss: true, accent: "#ff7589",
  },
].map(foe => ({ ...foe, art: foe.id, act: 3, scrip: [0, 0] }));

// Only the Operator recombines a player's last signal. Basic actions and
// fuses leave the previous family on the wire. Never carry it across fights.
export function crossedShield(combat, family) {
  return combat.enemyId === "operator" && combat.lastFamily && family && combat.lastFamily !== family
    ? Math.min(12, combat.shield) : 0;
}

export const lineArt = {
  rainline: ["Last tram above the flooded wards", "56% 45%"],
  operator: ["The operator at her switchboard", "50% 38%"],
  crew: ["The night shift shares hot broth on the tram", "50% 37%"],
  receiver: ["A red phone rings in the empty carriage", "50% 40%"],
  switchboard: ["Three loose patch cords at dawn", "50% 44%"],
  moth: ["Wings of punched tape spread across the wire", "50% 43%"],
  lineman: ["A maintenance machine cuts the live cable", "50% 36%"],
  trace: ["An apparition inside a broken signal lamp", "50% 40%"],
  daybreak: ["Volunteers string a line between the roofs", "50% 44%"],
  silence: ["Neighbors carry lamps down the dark canal", "50% 51%"],
  siren: ["The horns sound over the upper wards", "50% 43%"],
};

export const finales = {
  air: {
    title: "Every window lit", art: "siren", cue: "rail-air", label: "Open every channel",
    detail: "Instant warning. The city keeps the voices.",
    text: [
      "At the first sound of a familiar voice, the city gets out of bed. At the second, it climbs. The last child clears the sill with a shoe full of water.",
      "At breakfast the telephone rings again. A man at the next table asks his wife whether the water has gone down. The wire has only the one sentence in her voice. He thanks her anyway.",
    ],
  },
  cut: {
    title: "The hour of lamps", art: "silence", cue: "rail-cut", label: "Cut the trunk line",
    detail: "Free the recordings. Carry the warning by boat.",
    text: [
      "The little brass lamps wink out in rows. Somewhere below, a dog hears the silence and objects. Then comes a spoon against a pot, a boat hook striking iron, a whole canal banging on its neighbours’ doors.",
      "The warning takes eleven minutes to reach the last stair. The print shop loses its presses. At dawn the printer paints names on the boats by hand.",
    ],
  },
  patch: {
    title: "The answering service", art: "daybreak", cue: "rail-patch", label: "Patch in the night shift",
    detail: "Live callers. You owe the first shift.",
    text: [
      "At first nobody picks up. A woman on the next roof leans out of a window. “You have to let it ring twice. Once is a bill.”",
      "You try again. A kitchen answers, then a boat, then forty people talking over one another. The last evacuation call comes back with a request for dry socks. You put your name down for Thursdays.",
    ],
  },
};
