# NG7 — v98

Living liquid-glass universe: particle sphere around the logo, free
companion stars (100 states, 13 shapes), worlds + 6 hidden stars,
CALM/DYNAMIC/CINEMATIC modes, Space-mode scroll journey (black hole →
galaxy → molten/ringed/twin/blue worlds), 36s cinematic planet show,
idle analog clock with a living star ring, full Admin (PIN/biometric,
controls everything), AR/EN/FR, offline PWA. Vanilla HTML/CSS/JS.

Live: https://ng7-nabil.github.io/ng7-site/
Admin: https://ng7-nabil.github.io/ng7-site/admin.html

v98: PC mouse lightness (Nabil video): native cursor visible
again, ring smaller and glued to the pointer (~16ms), small
top-left logo never magnetic/glow-tracked (no drag/squash),
language pill pointer cursor + faster thumb. SW ng7-v101.

v97: stars back in the clock background (160-star field behind
the dial, gradual fade, gentle twinkle) and brighter centre
stars that flee the mouse/finger and spring home. Clock logo is
the homepage glass pill slightly bigger, transparent liquid
glass (hands visible behind it, reflecting) — circular AMOLED
medallion + orbit arc deleted. SW ng7-v100.

v96: clock arrives and leaves gradually (1.6s face, 1.35s
interface, 1.6s logo flight both ways). The SAME hero/companion
stars travel slowly to orbit the clock frame and glide back to
the interface — no spawned ring; inside-dial stars fade in/out.
SW ng7-v99.

v95: no star in the clock logo; letters recentred. SW ng7-v98.

v94: full fix/test/light pass; Space buckets one-pass, lazy orb shapes, boot 76->53ms. SW ng7-v97.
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
