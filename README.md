# Neon Requiem

A three-act cyberpunk text roguelike RPG: pick a self and a dead echo,
branch through the Drowned Market and the Sunken Exchange, build skill
families, settle your account — then board the Rainline, the last tram
out of the Exchange, in Act III.

Play it: https://bevakobiet.github.io/neon-requiem/

Try Act III directly (practice ride, nothing saved):
https://bevakobiet.github.io/neon-requiem/?preview=rainline

Saves live in your own browser (localStorage). NR4 export/import codes
from the two-act build carry a campaign forward; this edition writes
NR5 codes. No accounts, no tracking, no external requests at runtime;
music is procedural WebAudio.

Published Dec 27, 2026 (two-act v6 build); Act III "The Rainline"
published Dec 31, 2026. The 66 WebP paintings are inlined into the JS
as data URIs (the publish route used is text-only); fonts are likewise
inlined in the CSS. `save-shim.js` holds the browser-local save slots.
