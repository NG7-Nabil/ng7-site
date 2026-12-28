# NG7 — v102

Living liquid-glass universe: particle sphere around the logo, free
companion stars (100 states, 13 shapes), worlds + 6 hidden stars,
CALM/DYNAMIC/CINEMATIC modes, Space-mode scroll journey (black hole →
galaxy → molten/ringed/twin/blue worlds), 36s cinematic planet show,
idle analog clock with a living star ring, full Admin (PIN/biometric,
controls everything), AR/EN/FR, offline PWA. Vanilla HTML/CSS/JS.

Live: https://ng7-nabil.github.io/ng7-site/

v102: star lag/stutter + stars-on-top fix (Nabil POCO video).
Isolated under 4x CPU throttle, phone viewport: blur(44px) on the
huge animated nebula layers was the biggest frame cost, then
background-position/box-shadow decorative animations. Phone: no
nebula blur (gradients already soft), sheen/slogan/chip static
luxury, front near-stars sparse/faint and BEHIND content, orb
210 smaller/dimmer particles at DPR 1, front hemisphere dimmed
with all hero text protected, sky cap 200, governor sheds in
450ms (two levels on hard drop, orb stride at quality 3) and
recovers slowly. Median frame 83-117ms -> 16.7ms in throttled
headless (SwiftShader, not a POCO claim). APK v102 same package
com.ng7.site, same signing key, installs over v101. SW ng7-v105.
Admin: https://ng7-nabil.github.io/ng7-site/admin.html

v101: NG7 menu + frame stability + APK. Bottom dock is a true
liquid indicator: tap glides from its current place (never to the
finger), droplet stretch mid-flight, exact-centre settle, no
rebound; drag keeps grab offset 1:1, release settles nearest;
tap between options picks nearest. One timeline: pill + section
travel / menu panel share start, duration, easing. Refresh-aware
frame governor (60/90/120Hz) sheds star density/DPR before frames
drop; QR deferred off menu-open frame. Nothing removed. APK:
com.ng7.site v101 (versionCode 101), site bundled fully offline,
Admin via long-press launcher shortcut, external links open in
browser. SW ng7-v104.

v100: empty-space fix (Nabil video). World cards were created
after the reveal observer was armed and never observed, so they
stayed opacity 0 — a huge black gap under Discoveries. Now
renderUniverse observes them; phone worlds compact (58px orbs,
tighter padding/margins). SW ng7-v103.

v99: lag/code cleanup, NO visual/feature change. Orb canvases
clear only last frame's particle bounds (not two full screens);
sky meteor/front canvases clear only when they drew; flee +
clock/date springs substep under frame hitches (identical at
60fps, smoother at 20-30fps, no overshoot); per-frame invariants
hoisted out of the particle loop; springTo hoisted. SW ng7-v102.

v98: PC mouse lightness: native cursor visible, ring glued to
pointer (~16ms), small logo never magnetic, lang pill faster.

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
v83-v89: phone smoothness, clock ring/date, lag purge, PC mouse.
