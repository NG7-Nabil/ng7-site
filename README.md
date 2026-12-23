# NG7 — الموقع الرئيسي

موقع NG7 الرئيسي: Liquid Glass مثل iOS، بطاقات زجاجية شفافة تطفو فوق سماء
نجوم سوداء AMOLED ساكنة، ثلاث لغات (عربي / Français / English)، ويتنزّل
كتطبيق موقع (PWA) يعمل دون اتصال بعد أول فتح. ومعه Admin محمي برمز
وبصمة/وجه لتعديل كل شيء. الزوار بدون حسابات.

- الموقع: https://ng7-nabil.github.io/ng7-site/
- Admin: https://ng7-nabil.github.io/ng7-site/admin.html (للمالك فقط)
- المشاريع: NG7 // STUDIO · MIND · FITNESS · GLASS (قريبًا)، مع مفتاح
  جاهز/غير جاهز لكل مشروع من Admin.

## v62 — cleanup only
No visual/feature change (Nabil: لا تغير شي). Removed duplicate scroll
listener, dead `.chip` selectors in admin.css, trimmed old changelog
bulk from this README. Lag audit: blur already limited to topbar/dock
(off while scrolling), rAF loops sleep/settle, passive listeners,
adaptive quality. Regression expanded, SW ng7-v65.
