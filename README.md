# Neon Requiem

A two-act cyberpunk text roguelike RPG: pick a self and a dead echo,
branch through the Drowned Market and the Sunken Exchange, build skill
families, and settle your account.

Play it: https://bevakobiet.github.io/neon-requiem/

Saves live in your own browser (localStorage). NR4 export/import codes
move a save between versions. No accounts, no tracking, no external
requests at runtime; music is procedural WebAudio.

Published Dec 27, 2026 from the Muse Space `neon-requiem` v6 build.
The 55 WebP paintings are inlined into the JS bundle as data URIs
(the publish route used is text-only); fonts are likewise inlined in
the CSS. `save-shim.js` replaces the Space's server save actions with
browser localStorage, same save format.
