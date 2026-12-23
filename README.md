# NG7 — v95

Living liquid-glass universe: particle sphere around the logo, free
companion stars (100 states, 13 shapes), worlds + 6 hidden stars,
CALM/DYNAMIC/CINEMATIC modes, Space-mode scroll journey (black hole →
galaxy → molten/ringed/twin/blue worlds), 36s cinematic planet show,
idle analog clock with a living star ring, full Admin (PIN/biometric,
controls everything), AR/EN/FR, offline PWA. Vanilla HTML/CSS/JS.

Live: https://ng7-nabil.github.io/ng7-site/
Admin: https://ng7-nabil.github.io/ng7-site/admin.html

v95: no star in the clock logo (the ✦ under the NG7 letters
is deleted from HTML+CSS, letters recentred in the AMOLED
medallion). Orbit arc, hands-behind reflection and companion
stars around the clock unchanged. SW ng7-v98.

v94: full fix/test/smooth/light pass, slowness discovered by real
trials (boot x10, 71-click sweep, clock/space/show/card cycles,
poison configs). Space mode: black-hole disk one pass instead of
32 bucket scans recomputing cos/sin per point (30k-70k trig/frame),
galaxy + planet-surface points pre-bucketed (24/12 scans -> 1);
numeric equivalence: identical buckets/order/coords. Orb shapes
lazy (13xN points + NG7 raster off boot; boot median 76->53ms in
jsdom), per-particle lane/swirl precomputed, morph/blend fast
paths. Language render writes only changed text; clock damping
once per frame; dead dock-panel CSS + permanent will-change layers
removed. SW ng7-v97.

v93: clock logo is now a big clear emblem, not a small word:
AMOLED medallion (34% of the dial, double ring, orbit arc)
with NG7 letters ~2.2x bigger at full opacity; hands still pass
behind it and reflect. Logo flight grows smoothly pill -> emblem
and shrinks back, exact landing, no jump. Companion stars circle
around the clock restored/kept above the face; date stays
watery-light on hand touch only. SW ng7-v96.

v92: companion star circle around the clock restored (v91 deleted
the wrong circle — sorry Nabil): companion stars travel to the
clock, orbit it above the opaque face, and glide back. The second,
fixed ring circle is deleted outright instead. Hands pass behind
the AMOLED glass logo frame and reflect across it. SW ng7-v95.

v91: clock logo pure AMOLED black (glow halo + drop-shadow deleted,
brand pill matches so flight landing has no brightness jump).

v90: planet show never an empty ring (immediate sun/planet reveal,
frame guard + direct-draw fallback, frozen companion ring cleared/
hidden during the show); clock overlay opaque (hero never shows
through the face); small-logo watchdog (brand always returns after
the clock); hero stars morph back to the filled sphere. SW ng7-v93.

v83-v89: phone smoothness, clock ring/date, lag purge, PC mouse.
