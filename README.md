# NG7 — v89

Living liquid-glass universe: particle sphere around the logo, free
companion stars (100 states, 13 shapes), worlds + 6 hidden stars,
CALM/DYNAMIC/CINEMATIC modes, Space-mode scroll journey (black hole →
galaxy → molten/ringed/twin/blue worlds), 36s cinematic planet show,
idle analog clock with a living star ring, full Admin (PIN/biometric,
controls everything), AR/EN/FR, offline PWA. Vanilla HTML/CSS/JS.

Live: https://ng7-nabil.github.io/ng7-site/
Admin: https://ng7-nabil.github.io/ng7-site/admin.html

v83: phone smoothness — sky sleeps when settled, orb 300 sprites,
Space DPR 1.5 phone, batched warp, atmo filters off phone. SW ng7-v86.

v84: clock ring rotates as one rigid circle (PC+phone); date fixed in
place, only its letters squash like rubber under the hands; clock
screen locks page scroll. SW ng7-v87.

v85: full fix + lag purge + dead-code removal; clock ring even band,
batched rendering everywhere, no per-frame allocations, loops sleep
when inactive. Regression 619/619. SW ng7-v88.

v86: clock logo in a liquid-glass frame (same pill as the topbar
brand); all hands pass behind it and reflect/refract through the
glass (backdrop blur, glow brightens as a hand passes, no scale).
The logo travels as the whole glass pill at one constant size —
scale 1 in every frame, going to the clock and returning, exact
landing, no grow and no jump. Regression 633/633. SW ng7-v89.

v87: PC mouse lag fixed (Nabil photo) — language pill white blob
removed (thumb specular .7 -> .14, EN readable), cursor ring follows
in ~45ms frame-independent (was .16/frame), cursor light smaller
(380px), faster (.22), no mix-blend repaint, magnetic updates
coalesced to one per frame, hover closest() cached by target, liquid
glow element cached, sky layers drawn clipped to the visible slice
and a settled PC sky redraws ~12fps instead of 12 full-screen layers
at 60fps forever, nebula blur filters removed (gradients already
fade), PC orb 680 sprites at DPR 1.3 with slightly larger dots.
Regression 645/645. SW ng7-v90.

v88: clock ring close to the frame (Nabil phone + PC photos) — ring
stars 1.018–1.032R (was 1.058–1.082R, still far on phone), companion
stars join the same close band, and a radial band clamp (1.002–1.14R
ring / 1.15R companion) keeps hands/pointer from flinging stars into a
second far circle. The useless tilted ss-orbit ellipse + planet around
the dial removed (HTML/CSS/keyframes). Regression 654/654. SW ng7-v91.

v89: full fix/test/smooth/light + date never crooked (Nabil) — date
letters now only ripple watery-light when a hand truly touches them
(radius 0.30R -> 0.13R, amplitude 0.30 -> 0.07, shear capped ~0.86deg
was ~13deg, soft spring, no overshoot past straight, logo refraction
1.6deg -> 0.6deg, no will-change layer per letter, no redundant
transform writes). Slowness hunt with real tests (jsdom boot bench,
76-click interaction sweep, numeric skew): found and fixed a real
crash — drawLayerClipped was block-scoped inside showStars but
drawFront used it, so turning stars off threw ReferenceError every
frame; hoisted out. Clock hand writes quantised (hour/minute/second
rounded, cached) instead of 3 style writes 60x/s. Regression
666/666. SW ng7-v92.
