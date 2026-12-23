# NG7 — الموقع الرئيسي

موقع NG7 الرئيسي: Liquid Glass مثل iOS، بطاقات زجاجية شفافة تطفو فوق سماء
نجوم سوداء AMOLED ساكنة، ثلاث لغات (عربي / Français / English)، ويتنزّل
كتطبيق موقع (PWA) يعمل دون اتصال بعد أول فتح. ومعه Admin محمي برمز
وبصمة/وجه لتعديل كل شيء. الزوار بدون حسابات.

- الموقع: https://ng7-nabil.github.io/ng7-site/
- Admin: https://ng7-nabil.github.io/ng7-site/admin.html (للمالك فقط)
- المشاريع: NG7 // STUDIO · MIND · FITNESS · GLASS (قريبًا)، مع مفتاح
  جاهز/غير جاهز لكل مشروع من Admin.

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
