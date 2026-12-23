# NG7 — v79

Pro hardening + logo/clock flights. Tap the small top-left logo: it flies
to the centre, the clock appears around it, then it settles into the NG7
below the centre. When the clock goes, the logo flies back home the same
smooth way — and the 30s idle clock arrives with the same flight.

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
