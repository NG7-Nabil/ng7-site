# NG7 — v107

Living liquid-glass universe: particle sphere around the logo, free
companion stars (100 states, 13 shapes), worlds + 6 hidden stars,
CALM/DYNAMIC/CINEMATIC modes, Space-mode scroll journey, 36s cinematic
planet show, idle analog clock with living star ring, full Admin
(PIN/biometric, controls everything), AR/EN/FR, offline PWA.
Vanilla HTML/CSS/JS. Live: https://ng7-nabil.github.io/ng7-site/
Admin: https://ng7-nabil.github.io/ng7-site/admin.html

v107: menu clamp (Nabil, all apps: dragging the liquid menu to the
far left/right poked outside its track). One shared clampPill for
tap glide, drag and settle: centre clamped inside the bar padding
box (old drag clamp used the border box, glide had none), stretch
capped near an edge so the droplet only stretches inward, finger
1:1 mid-track, settle exact nearest, RTL = LTR physical coords.
Measured headless phone: overflow into track padding 2.9px -> 0px
at both extremes EN/AR, rapid drags 0px. SW ng7-v110. APK v107
same package/signing, installs over v106.

v106: app top buttons + no tap star / no touch tracking in app
(Nabil app video: top taps spawned only the tap star). Top buttons
(small logo, language) now act on pointerup with per-element echo
click suppression, so a WebView tap answers first time even when no
click is generated; drag/scroll is not a tap, keyboard/mouse click
unchanged, active-language tap answers. App profile: tap-star
handler not registered + CSS hidden, stars/orb/liquid/hero/clock
never track or flee touch (space-mode drag navigation kept).
Website keeps tap star + touch life. App entry one chained 1050ms
timeline, no per-frame animation scan unless tap fast-forward.
Fixed: clock dismiss tap fell through as click on big logo and
opened planet show; onTap pointerup passive preventDefault error.
SW ng7-v109. APK v106 same package/signing, installs over v105.

v105: split website vs app (Nabil: do not cripple the website to
match the laggier app). Website (Chrome/PWA) full richness restored:
orb 280 DPR 1.15, sky 240/520, nebula/marquee/orbit/grain alive,
gradual clock, richer 1.5s one-timeline entry. App (APK WebView,
?ng7app=1 flag) keeps the lighter v104 profile (orb 190 DPR 1, sky
170/380, static decor, blur 4px, fast governor/clock) plus native
fixes: highest display refresh requested (preferredRefreshRate +
setRequestedFrameRate API 35), explicit hardware acceleration +
hardware layer, renderer priority important, onPause/onResume.
Shared fixes kept both: top buttons work, language static taps,
stars off top bar, liquid dock menu, no-ghost entry. SW ng7-v108.
APK v105 same package/signing, installs over v104.

v104: phone-light edition (Nabil POCO video: top buttons dead, lag,
stars over the top, entry a chicken). Top buttons fixed: dock click
suppression scoped to the dock (was swallowing top taps), language =
static tap buttons (no sliding segment, only bottom menu slides),
bigger tap targets, instant language switch on phone, clock flight
950ms phone. Stars masked off the top bar on phone. Entry redesigned
phone: hero itself in one chained ~1.1s timeline, no opaque overlay,
no second logo/ring/sheen block, tap fast-forwards. Phone lighter
than PC: orb 190 particles DPR 1, sky cap 170, static nebula/
marquee/orbit, no grain layer, blur 4px bars, faster governor.
PC unchanged except language static + click-suppress scope. APK v104
same package com.ng7.site, same signing key, installs over v103.
SW ng7-v108.

v103 black identity back; v102 governor; v101 liquid dock + APK.
