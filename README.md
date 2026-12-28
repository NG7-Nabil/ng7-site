# NG7 — v109

Living liquid-glass universe: particle sphere around the logo, free
companion stars (100 states, 13 shapes), worlds + 6 hidden stars,
CALM/DYNAMIC/CINEMATIC modes, Space-mode scroll journey, 36s cinematic
planet show, idle analog clock with living star ring, full Admin
(PIN/biometric, controls everything), AR/EN/FR, offline PWA.
Vanilla HTML/CSS/JS. Live: https://ng7-nabil.github.io/ng7-site/
Admin: https://ng7-nabil.github.io/ng7-site/admin.html

v109: phone code rebuilt clean (Nabil: many phone errors, redo it).
Root cause of dead top buttons reproduced with real touchscreen taps:
one finger emits BOTH touch and pointer streams; v108 stored one
down-id, pointerdown overwrote the touch id, touchend mismatched and
cleared the gesture, pointerup found nothing, and touchend
preventDefault had killed the fallback click. New PhoneTap: one
gesture object, streams join (ids collected, never overwrite), first
end decides tap vs drag and fires once, echoes ignored, real clicks
(mouse/keyboard/spam) always fire. Applied to every phone control:
language, small logo, dock menu+items (panel+pill one gesture),
cards/detail, switches, theme, modal close, copy/share, space exit,
install, worlds, discoveries, modes. Phone entry: compositor-only
CSS timeline + one finish timer, no rAF clock / animation scan.
Phone CSS consolidated to one clean layer; no huge blur on phone.
SW ng7-v112. APK v109 same package/signing, installs over v108.

v107: menu indicator clamped inside track padding at both extremes,
stretch inward only, measured overflow 2.9px -> 0px EN/AR.
v106: app no tap star / no touch tracking, entry 1050ms one timeline.
v105: website full richness, app lighter profile + highest refresh.
