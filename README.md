# NG7 — v108

Living liquid-glass universe: particle sphere around the logo, free
companion stars (100 states, 13 shapes), worlds + 6 hidden stars,
CALM/DYNAMIC/CINEMATIC modes, Space-mode scroll journey, 36s cinematic
planet show, idle analog clock with living star ring, full Admin
(PIN/biometric, controls everything), AR/EN/FR, offline PWA.
Vanilla HTML/CSS/JS. Live: https://ng7-nabil.github.io/ng7-site/
Admin: https://ng7-nabil.github.io/ng7-site/admin.html

v108: app top buttons STILL dead after v106 pointerup (Nabil).
Belt-and-suspenders onTap: touchend + pointerup + click, first wins,
400ms per-element dedupe, touchend preventDefault kills echo click,
immediate pressed feedback on touchstart, drag/scroll never fires.
Top bar touch-action manipulation, 44px targets. Native shell:
explicit WebView focus, decorFitsSystemWindows (status bar never
overlays top bar), no touch interception. SW ng7-v111. APK v108
same package/signing, installs over v107.

v107: menu indicator clamped inside track padding at both extremes,
stretch inward only, measured overflow 2.9px -> 0px EN/AR.
v106: app no tap star / no touch tracking, entry 1050ms one timeline.
v105: website full richness, app lighter profile + highest refresh.
