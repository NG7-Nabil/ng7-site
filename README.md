# NG7 — v82

Pro hardening + logo/clock flight. Tap the small top-left logo: it takes
ONE smooth curved path straight to the NG7 below the clock centre — no
go-to-centre, no hold, no second drop — and the clock appears at the same
moment it starts moving. When the clock goes, the logo flies back home
along the same single path while the clock fades — and the 30s idle clock
arrives with the same flight.

Hardening (research-backed: INP/yield, PWA caching strategies): every
saved config/prefs/discoveries shape is sanitized with fallbacks (poisoned
storage can never crash the site), Admin text edits now truly stick
(copyVersion stamp; old copy still resets once), global error recovery
unsticks overlays, canvas GPU-context restore rebuilds, modal focus trap
+ focus return, mobile URL-bar resize wobble no longer rebuilds the sky
mid-scroll, orb/space loops pause when hidden, service worker
network-first with 3.5s timeout fallback + stale-while-revalidate assets
+ update check on return, Admin fail-closed biometric verify, PIN/bio/
lockout shape checks, single-reload preview, seeded Admin sky, noscript
fallback, fetchpriority hero logo.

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
