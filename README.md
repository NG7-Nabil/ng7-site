# NG7 — v93

Living liquid-glass universe: particle sphere around the logo, free
companion stars (100 states, 13 shapes), worlds + 6 hidden stars,
CALM/DYNAMIC/CINEMATIC modes, Space-mode scroll journey (black hole →
galaxy → molten/ringed/twin/blue worlds), 36s cinematic planet show,
idle analog clock with a living star ring, full Admin (PIN/biometric,
controls everything), AR/EN/FR, offline PWA. Vanilla HTML/CSS/JS.

Live: https://ng7-nabil.github.io/ng7-site/
Admin: https://ng7-nabil.github.io/ng7-site/admin.html

v93: clock logo is now a big clear emblem, not a small word:
AMOLED medallion (34% of the dial, double ring, orbit arc, star)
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

v89: date watery-light only on true hand touch, never crooked
(shear ~0.86deg); stars-off crash fixed; quantised hand writes.
v88: clock ring hugs the frame (1.018-1.032R), useless orbit removed.
v87: PC mouse lightness, language-pill white blob removed.
v86: glass-pill logo flight to clock, same size, hands behind glass.
v85: lag purge, batched rendering, loops sleep when inactive.
v84: rigid clock ring rotation, rubber date letters, scroll lock.
v83: phone smoothness, sky sleeps when settled.
