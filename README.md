# NG7 — الموقع الرئيسي

موقع NG7 الرئيسي: Liquid Glass مثل iOS، بطاقات زجاجية شفافة تطفو فوق سماء
نجوم سوداء AMOLED ساكنة، ثلاث لغات (عربي / Français / English)، ويتنزّل
كتطبيق موقع (PWA) يعمل دون اتصال بعد أول فتح. ومعه Admin محمي برمز
وبصمة/وجه لتعديل كل شيء. الزوار بدون حسابات.

- الموقع: https://ng7-nabil.github.io/ng7-site/
- Admin: https://ng7-nabil.github.io/ng7-site/admin.html (للمالك فقط)
- المشاريع: NG7 // STUDIO · MIND · FITNESS · GLASS (قريبًا)، مع مفتاح
  جاهز/غير جاهز لكل مشروع من Admin.

## v65 — clock star ring
Idle clock (30s) now has a living star ring around the dial
(150 phone / 230 desktop, silver, slow drift + twinkle). Stars flee
the clock hands as they approach (second hand strongest) and flee
mouse/touch, then glide home on a damped spring — smooth, no snap.
Clock dismisses ONLY on click/tap: mouse move and drag play with
the stars and never wake it; keydown/wheel/scroll do not dismiss.
Reduced-motion = calm static ring. Regression 408/408, SW ng7-v68.

## v64 — Space mode scroll journey
Space mode reworked: black hole at top (Interstellar-style accretion
disk, gold/blue-white one side, red-orange other, lensing halo above
and below, camera slowly orbits). Scroll down and scenes morph
smoothly: majestic spiral galaxy, molten cracked planet, ringed
planet + moon in nebula, two planets + bright star, NG7 finale.
Captions + dots in 3 languages, clear ✕ exit button (tap no longer
exits), tilt/drag parallax, phone-light (nebula pre-rendered once,
420 disk particles, DPR 1.15). Regression 399/399, SW ng7-v67.

## v63 — phone lag fix
Nabil: في لاغ في الهاتف. Same identity/look, lighter on phones: orb
340 particles (was 560) at DPR 1.15 (was 1.6), starfield starts at
quality 2 with aggressive FPS adaptation (drop below 50fps in 1.2s),
phone star cap 270, front stars single-draw, black hole 420 particles,
space show DPR 1.25, orb renders every 2nd frame while touch-scrolling,
cached contexts/rects, batched fill. Mobile CSS: nebula/galaxy blur
removed (gradients already soft), card sheen + chip glow static,
topbar/dock blur 6px, glass buttons no backdrop-blur. Desktop unchanged.
Regression 387/387, SW ng7-v66.
