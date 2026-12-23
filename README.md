# NG7 — v87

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

v85: full fix + lag purge + dead-code removal. Clock ring stars hug
the frame in one even band (radius 1.058–1.082R, evenly spaced; was
1.02–1.28R clumps), companion stars join the same band. Sky contexts
cached, crossfade canvases recycled, reversible star density, no
per-frame allocations. Orb rect/spring caching, resize invalidation,
parked cursor expires. Space loop stops outside space mode; BH/galaxy/
planet points batched; no shadowBlur; URL-bar wobble ignored. Planet
show camera+quality reset each show; tint/vignette pre-rendered;
stars/belt/motes batched. Clock hands/segment math allocation-free,
ring batched. Render lists cached; glass slider debounced; detail
resize mid-flight; re-render no longer leaves sky paused. Admin
theme/ready/move in place, lighter phone blur. Alive animations pause
under overlays. Old backups deleted. Regression 619/619. SW ng7-v88.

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
