# NG7 — v116

Living liquid-glass universe: particle sphere around the logo, free
companion stars (100 states, 13 shapes), worlds + 6 hidden stars,
CALM/DYNAMIC/CINEMATIC modes, Space-mode scroll journey, 36s cinematic
planet show, idle analog clock with living star ring, full Admin
(PIN/biometric, controls everything), AR/EN/FR, offline PWA.
Vanilla HTML/CSS/JS. Live: https://ng7-nabil.github.io/ng7-site/
Admin: https://ng7-nabil.github.io/ng7-site/admin.html

v116: top menus slimmer + finer glass (Nabil). Pill height 46->40px
(PC 42), lighter border/shadow, finer gradient/top light edge/inner
specular, clearer labels (600/700, Arabic letter-spacing 0), refined
single oval thumb, logo capsule hugs letters. 44px hit area kept via
transparent extension. No displacement near text. SW ng7-v119. APK v116.

v114: doubling STILL on POCO fixed at root. Nested displacement
backdrop-filter sampled labels, painting displaced copies; v113
headless governor shed refraction so screenshots lied. Displacement
removed entirely near text/icons; swell, transparent glass, top
light edge, specular, plain container blur stay. SW ng7-v117. APK v114.

v113: glass doubling fixed (Nabil video). Indicator droplet now BELOW
icons/labels (FITNESS v20 proven fix), refraction only on content
behind glass, gentler rim displacement (scale 7-10, was 16-20), one
filter pass, governor sheds all backdrop passes at lowest quality,
will-change only while dragging, dead .lang-thumb CSS removed.
Swell/release-only switch/bounds unchanged. SW ng7-v116. APK v113.

v112: NG7 glass touch (Nabil reference video). Menu droplet swells
under finger, real lens refraction (SVG feDisplacementMap backdrop,
Chromium; blur+saturate fallback Safari/Firefox), indicator lens above
icons/text magnifies/bends at rim, page switches only on release
settling nearest no rebound, tap glides no jump, bounds clamped
overflow 0 RTL/LTR. Floating separate transparent glass pills (brand,
Night/Day, language, dock) with top light edge; content distorts under
edges while scrolling. Governor sheds container refraction at lowest
quality. SW ng7-v115. APK v112 over v111.

v111: top bar layout (Nabil screenshots). Phone: brand fixed, Night/Day
+ language menus share remaining width with equal segments, breathing
room at 320-430px, sliding menus unchanged (finger 1:1, clamped).
PC: logo inline-start, controls pushed to empty inline-end (right LTR,
mirrored RTL). Click sound: Kenney glass_001 CC0 premium glass tap replaces droplet,
off by default. Day redesigned pearl-dawn like NG7 NOTES (adapted):
warm pearl, dawn glows, ink logo clear, stars faint dust, white glass
cards/bars; night untouched. SW ng7-v114. APK v111 over v110.

v110: phone top menus + day mode (Nabil). Language menu on top now
slides like NG7 menu (liquid indicator, finger 1:1 direct, grab
offset, stretch inward clamped in track, settle nearest, no
rebound, RTL/LTR, commit on release); new Night/Day sliding menu
beside it wired to appearance theme, persisted (ليل/نهار, Nuit/Jour).
Settings segmented controls stay static. No tap star on phone
(website + app; PC mouse keeps it), no touch tracking/ripple on
phone, decorative repaint animations off on phone (nebula drift,
marquee, glow pulses) while important animation stays alive (living
stars/orb, liquid menus, entry, card detail, clock, planet show).
Day mode rebuilt readable premium light glass: opaque settings
panel, white-glass cards/top/dock, dark text (muted #454a55),
readable switches/indicators. Language switch harmony: indicator,
RTL flip and content share one 420ms timeline, no stagger repaint.
Errors found/fixed: theme thumb invisible on first entry
(aria-pressed set after thumb render), clampPill was dock-only
(now per-bar), touchend/passive preventDefault console errors.
SW ng7-v113. APK v110 same package/signing, installs over v109.


v115: language menu two circles + transition overlap fixed. Root:
after a language drag committed, dir flipped (segments swap sides)
but the 800ms drag-suppress window blocked thumb correction, so
the indicator stranded on the wrong segment = second circle.
Force-place thumb in new layout, dedupe indicators, buttons paint
no own background/shadow, thumb segment-oval. Clean sequential language
switch (hide, swap invisible, fade in; spam lands latest) —
no frame with two languages. Theme colours cross-fade. SW
ng7-v118. APK v115.
