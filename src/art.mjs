// Neon Requiem v6, 9bed3bd. See README.md for module provenance.
import { nt, r, h } from "./runtime.mjs";
import { ART_1 } from "./art-data-1.mjs";
import { ART_2 } from "./art-data-2.mjs";
import { ART_3 } from "./art-data-3.mjs";
import { ART_4 } from "./art-data-4.mjs";
import { ART_5 } from "./art-data-5.mjs";
const ART = Object.assign({}, ART_1, ART_2, ART_3, ART_4, ART_5);


var Xl = ART["assets/v6/district.webp"];
var Jb = ART["assets/v6/sable.webp"];
var Wb = ART["assets/v6/oren.webp"];
var e0 = ART["assets/v6/mira.webp"];
var t0 = ART["assets/v6/isolde.webp"];
var a0 = ART["assets/v6/bram.webp"];
var n0 = ART["assets/v6/pip.webp"];
var i0 = ART["assets/v6/vey.webp"];
var s0 = ART["assets/v6/tam.webp"];
var o0 = ART["assets/v6/nix.webp"];
var r0 = ART["assets/v6/tollkeeper.webp"];
var l0 = ART["assets/v6/archivist.webp"];
var c0 = ART["assets/v6/archive.webp"];
var u0 = ART["assets/v6/ghoul.webp"];
var d0 = ART["assets/v6/hound.webp"];
var h0 = ART["assets/v6/collector.webp"];
var f0 = ART["assets/v6/surgeon.webp"];
var m0 = ART["assets/v6/enforcer.webp"];
var p0 = ART["assets/v6/choir.webp"];
var g0 = ART["assets/v6/brute.webp"];
var y0 = ART["assets/v6/forger.webp"];
var b0 = ART["assets/v6/eelkeeper.webp"];
var v0 = ART["assets/v6/auditor.webp"];
var w0 = ART["assets/v6/floodgate.webp"];
var x0 = ART["assets/v6/debtoffice.webp"];
var k0 = ART["assets/v6/shrine.webp"];
var S0 = ART["assets/v6/noodles.webp"];
var T0 = ART["assets/v6/dawn.webp"];
var E0 = ART["assets/v6/exchange.webp"];
var N0 = ART["assets/v6/office.webp"];
var A0 = ART["assets/v6/drydock.webp"];
var C0 = ART["assets/v6/choirloft.webp"];
var B0 = ART["assets/v6/vault.webp"];
var M0 = ART["assets/v6/tradingfloor.webp"];
var D0 = ART["assets/v6/belltower.webp"];
var _0 = ART["assets/v6/exchangedawn.webp"];
var O0 = ART["assets/v6/drownedwedding.webp"];
var R0 = ART["assets/v6/odette.webp"];
var $0 = ART["assets/v6/silas.webp"];
var U0 = ART["assets/v6/silt.webp"];
var H0 = ART["assets/v6/juno.webp"];
var z0 = ART["assets/v6/seniorcollector.webp"];
var L0 = ART["assets/v6/bellkeeper.webp"];
var K0 = ART["assets/v6/ledgerkeeper.webp"];
var j0 = ART["assets/v6/tickerwraith.webp"];
var V0 = ART["assets/v6/vaultrevenant.webp"];
var Q0 = ART["assets/v6/shortseller.webp"];
var F0 = ART["assets/v6/dividendghoul.webp"];
var Y0 = ART["assets/v6/bellringer.webp"];
var G0 = ART["assets/v6/liquidator.webp"];
var I0 = ART["assets/v6/margincall.webp"];
var P0 = ART["assets/v6/eelbroker.webp"];
var Z0 = ART["assets/v6/tam2.webp"];
var X0 = ART["assets/v6/vey2.webp"];
var q0 = ART["assets/v6/exchangeshrine.webp"];
var w5 = {
    district: Xl,
    market: Xl,
    sable: Jb,
    oren: Wb,
    mira: e0,
    isolde: t0,
    bram: a0,
    pip: n0,
    vey: i0,
    tam: s0,
    nix: o0,
    tollkeeper: r0,
    archivist: l0,
    archive: c0,
    ghoul: u0,
    hound: d0,
    collector: h0,
    surgeon: f0,
    enforcer: m0,
    choir: p0,
    brute: g0,
    forger: y0,
    eelkeeper: b0,
    auditor: v0,
    floodgate: w0,
    debtoffice: x0,
    shrine: k0,
    noodles: S0,
    dawn: T0,
    exchange: E0,
    office: N0,
    drydock: A0,
    choirloft: C0,
    vault: B0,
    tradingfloor: M0,
    belltower: D0,
    exchangedawn: _0,
    drownedwedding: O0,
    odette: R0,
    silas: $0,
    silt: U0,
    juno: H0,
    seniorcollector: z0,
    bellkeeper: L0,
    ledgerkeeper: K0,
    tickerwraith: j0,
    vaultrevenant: V0,
    shortseller: Q0,
    dividendghoul: F0,
    bellringer: Y0,
    liquidator: G0,
    margincall: I0,
    eelbroker: P0,
    tam2: Z0,
    vey2: X0,
    exchangeshrine: q0,
  },
  x5 = {
    district: "50% 38%",
    market: "50% 38%",
    dawn: "50% 42%",
    archive: "50% 30%",
    sable: "50% 18%",
    oren: "50% 16%",
    mira: "50% 16%",
    isolde: "50% 14%",
    bram: "50% 16%",
    pip: "50% 16%",
    vey: "42% 20%",
    tam: "50% 24%",
    nix: "55% 22%",
    tollkeeper: "42% 20%",
    archivist: "50% 18%",
    ghoul: "50% 18%",
    hound: "50% 30%",
    collector: "58% 16%",
    surgeon: "42% 20%",
    enforcer: "50% 20%",
    choir: "55% 18%",
    brute: "42% 22%",
    forger: "50% 22%",
    eelkeeper: "58% 20%",
    auditor: "50% 26%",
    floodgate: "50% 40%",
    debtoffice: "50% 40%",
    shrine: "50% 36%",
    noodles: "50% 44%",
    exchange: "50% 40%",
    office: "50% 38%",
    drydock: "50% 40%",
    choirloft: "50% 36%",
    vault: "50% 42%",
    tradingfloor: "50% 40%",
    belltower: "50% 36%",
    exchangedawn: "50% 42%",
    drownedwedding: "50% 40%",
    odette: "50% 18%",
    silas: "50% 16%",
    silt: "50% 16%",
    juno: "50% 18%",
    seniorcollector: "50% 18%",
    bellkeeper: "50% 22%",
    ledgerkeeper: "50% 18%",
    tickerwraith: "50% 20%",
    vaultrevenant: "50% 18%",
    shortseller: "50% 18%",
    dividendghoul: "50% 18%",
    bellringer: "50% 18%",
    liquidator: "50% 22%",
    margincall: "50% 20%",
    eelbroker: "50% 20%",
    tam2: "50% 30%",
    vey2: "50% 20%",
    exchangeshrine: "50% 40%",
  };
import { lineArt } from "./line-map.mjs";
for (const [id, [, focus]] of Object.entries(lineArt)) {
  w5[id] = ART["assets/rainline/" + id + ".webp"];
  x5[id] = focus;
}
// Queue only the paintings in the settled reward, while the last hit is
// playing. Browser preload is shared with the actual image request. Keep
// the links alive through the next paint, then release them.
export function preparePaintings(keys) {
  const links = [];
  for (const key of new Set(keys)) {
    if (!w5[key]) continue;
    const link = document.createElement("link");
    link.rel = "preload";
    link.as = "image";
    link.href = w5[key];
    document.head.append(link);
    links.push(link);
  }
  return () => requestAnimationFrame(() => requestAnimationFrame(() => {
    for (const link of links) link.remove();
  }));
}

function Te({
  art: e,
  accent: t,
  label: a,
  className: n,
  ambient: i = !1,
  drift: s = !1,
  phase2: o = !1,
  eager: c = !1,
  imgClassName: d = "",
}) {
  let f = w5[e] ?? Xl;
  return h("div", {
    className: `${(n ?? "").includes("absolute") ? "" : "relative"} overflow-hidden bg-[#0a0d20] ${n ?? ""}`,
    children: [
      r("img", {
        src: f,
        alt: a,
        loading: c ? "eager" : "lazy",
        decoding: "async",
        draggable: !1,
        className: `absolute inset-0 h-full w-full select-none object-cover ${s ? "anim-drift" : ""} ${o ? "art-phase2" : ""} ${d}`,
        style: { objectPosition: x5[e] ?? "50% 25%" },
      }),
      o && r("div", { className: "pointer-events-none absolute inset-0 anim-phase2-glow", "aria-hidden": "true" }),
      i &&
        h(nt, {
          children: [
            r("div", { className: "rain-layer", "aria-hidden": "true" }),
            r("div", { className: "rain-layer rain-layer-far", "aria-hidden": "true" }),
            r("div", {
              className: "pointer-events-none absolute inset-0 anim-flicker",
              style: { background: `radial-gradient(ellipse 90% 55% at 50% 18%, ${t}26, transparent 65%)` },
              "aria-hidden": "true",
            }),
            r("div", { className: "water-shimmer", "aria-hidden": "true" }),
          ],
        }),
      r("div", { className: "art-grain", "aria-hidden": "true" }),
      r("div", { className: "art-vignette", "aria-hidden": "true" }),
    ],
  });
}

export { Te };
