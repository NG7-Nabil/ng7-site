# NG7 — v84

Pro hardening + logo/clock flight. Tap the small top-left logo: it takes
ONE smooth curved path straight to the NG7 below the clock centre — no
go-to-centre, no hold, no second drop — and the clock appears at the same
moment it starts moving. When the clock goes, the logo flies back home
along the same single path while the clock fades — and the 30s idle clock
arrives with the same flight.

Hardening: sanitized saved shapes with fallbacks, Admin edits stick,
error recovery, GPU-context rebuild, focus trap, PWA network-first
timeout + stale-while-revalidate, fail-closed Admin biometric.

Live: https://ng7-nabil.github.io/ng7-site/
Admin: https://ng7-nabil.github.io/ng7-site/admin.html


v79: clock date closer to centre, elastic hand/pointer avoidance; hand behind NG7 mark glows/refracts liquid-glass.

v80: one smooth logo path to the clock (no two movements), clock appears at the same time; spamming the small logo only squashes it (4s clock cooldown); SW ng7-v83.

v81: PC only (desktop fine pointer) — star sphere sits lower around the
logo and its particles flee the mouse more strongly (wider radius,
stronger push/speed response, quicker continuous spring). Phone/tablet
position and touch flee unchanged; SW ng7-v84.

v82: hero top-left discovery star removed (Nabil's screenshot); six hidden
stars remain (collection/universe/about/showcase/roadmap/ecosystem),
progress/stats/copy updated to 6, saved finds preserved (ids 1-6);
SW ng7-v85.

v83: full fix + phone smoothness first. The background sky used to
repaint 12 full-screen layers at 60fps forever on phones (sub-3px
drift + front-layer breathing kept it awake); now the drift/breathing
are static on phone and the sky sleeps when settled — scroll, touch,
tilt and meteors wake it instantly, motion stays continuous while
awake. Orb 340→300 slightly larger sprites, no sqrt for far
particles; Space journey phone DPR 2→1.5 (44% fewer pixels, still
crisp), cached context, warp streaks one batched stroke; full-screen
#atmo hue/saturate filters off on phone (repainted the whole nebula
every frame), reveal filter transition removed, world orbs lighter;
scrollIntoView guarded for old webviews, world-orb rect cached.
Regression 578/578 + 13 interactive control tests, zero errors.
SW ng7-v86.

v84: clock stars rotate like before — a true circular ring turning as
one shape around the dial (same angular speed for every star, ring and
companion stars alike, PC and phone), never shearing or flattening.
The clock date no longer moves from its place: only its letters squash
like rubber in place as a hand passes over them (compressed along the
hand, bulging sideways, springing back; zero translation, hands only).
Arabic letters stay joined (ZWJ). Clock screen locks page scroll
(no long page scrolling behind it; position preserved). SW ng7-v87.
