# NG7 — الموقع الرئيسي الجديد

## v30 — Admin pages (2026-12-23)
- Admin is now organized into pages, one settings type each: Overview
  (site name, meta description, project counts), Projects, Texts & languages,
  Appearance & stars, Sound & motion, Security (PIN / fingerprint / lock),
  Backup & sharing. The page you left stays open next time.
- No control was removed: every previous setting, project field, backup,
  QR/share and PIN/biometric action is preserved; live preview stays.
- Regression suite grew to 111 checks incl. Admin controls/page switching/save.

## v30 — صفحات Admin (2026-12-23)
- صارت لوحة التحكم صفحات مرتبة، كل صفحة لنوع إعدادات: الرئيسية (اسم الموقع
  ووصف البحث وعدد المشاريع)، المشاريع، النصوص واللغات، المظهر والنجوم،
  الصوت والحركة، الأمان (PIN/البصمة/القفل)، النسخ الاحتياطي والمشاركة.
  والصفحة اللي تركتها تبقى مفتوحة المرة الجاية.
- ما انحذف أي إعداد: كل الإعدادات وحقول المشاريع والنسخ والـQR والمشاركة
  والرمز والبصمة باقية، والمعاينة المباشرة باقية.


نسخة جديدة كليًا من موقع NG7: كل شيء Liquid Glass مثل iOS، بطاقات تطفو فوق النجوم،
قائمة سفلية تنفتح بالتكبير بسلاسة، ثلاث لغات (عربي / Français / English)،
- انتقالات اللغة سلسة: تبديل عربي/Français/English يتحرك بتدرّج ناعم مع انزلاق مؤشر اللغة، في الموقع والـ Admin.
ويتنزّل كتطبيق موقع (PWA) على كل الأجهزة. ومعه موقع Admin لتعديل كل شيء.

## كيف تفتحه
- افتح `index.html` في المتصفح، أو ارفع مجلد الموقع كاملًا على أي استضافة ثابتة
  (GitHub Pages مثلًا) وافتح الرابط.
- ملاحظة: التثبيت كتطبيق والعمل دون اتصال يحتاجان رابط HTTPS (أو localhost).

## كيف تثبّته كتطبيق
- على الهاتف: افتح الرابط في Chrome ← القائمة ⋮ ← «تثبيت التطبيق» /
  «إضافة إلى الشاشة الرئيسية». أو افتح قائمة الموقع السفلية واضغط «تثبيت التطبيق»
  إذا ظهر الزر.
- على الكمبيوتر: أيقونة التثبيت في شريط العنوان في Chrome/Edge.

## كيف تستخدم الـ Admin
- افتح `admin.html` (نفس مجلد/رابط الموقع).
- عدّل: اسم الموقع، كل النصوص باللغات الثلاث، المشاريع (إضافة/حذف/ترتيب،
  الاسم، الحالة، الوصف، الرابط، اللون، إخفاء/تمييز)، المظهر الافتراضي،
- كل مشروع عنده مفتاح **جاهز / مو جاهز** تختاره انت: «مو جاهز» يظهر
  «قريبًا» وزر الزيارة مقفل حتى لو الرابط مليان، و«جاهز» يظهر حالته
  وزر الزيارة شغال. المشروع الجديد يبدأ «مو جاهز» لين تقلبه بنفسك.
  وكثافة النجوم والشهب. المعاينة المباشرة تتحدث أثناء التعديل.
- اضغط «حفظ»: التعديلات تظهر فورًا في الموقع الرئيسي **على نفس الجهاز والمتصفح**.
- لجعل التعديلات عامة لكل الزوار: اضغط «تصدير الإعدادات JSON» وأرسل الملف
  لـ Muse لينشره، أو استبدل القيم في `data.js` بنفسك ثم أعد النشر.
- «نسخ رابط إعدادات قابل للمشاركة» يعطيك رابطًا يحمل إعداداتك داخله.
- في الـ Admin أيضًا QR لرابط الموقع + نسخ الرابط + مشاركة.

## المشاركة و QR
- في قائمة الموقع السفلية قسم «مشاركة»: QR يُولّد تلقائيًا من رابط الموقع الحالي
  (بدون أي خدمة خارجية)، مع نسخ الرابط والمشاركة الأصلية للجهاز.

## مزايا إضافية
- **NG7 // GLASS**: بطاقة رابعة «قريبًا» لثيم HyperOS الخاص (بدون رابط زيارة حتى يجهز).
- **قسم «عنّي»**: بطاقة زجاجية عن Nabil، نصوصها قابلة للتعديل من الـ Admin باللغات الثلاث.
- **شاشة توقف فضائية**: بعد 60 ثانية بدون لمس تختفي الواجهة ويبقى النجوم وساعة زجاجية
  كبيرة؛ أي لمسة توقظها. تنطفئ/تشتغل من قائمة الموقع، ومهلتها قابلة للتعديل من الـ Admin.
- **أصوات زجاجية**: نقرات ووشوشة خفيفة مولّدة بـ WebAudio (بدون ملفات صوت)،
  مغلقة افتراضيًا وتشتغل من مفتاح «الصوت» في القائمة.
- **وضع الفضاء المخفي**: اضغط شعار NG7 مطولًا (ثانية تقريبًا) لفضاء كامل الشاشة
  بنجوم أكثف؛ اضغط في أي مكان أو Esc للخروج. الضغطة العادية تبقى لعرض الشهب.

- **لوغو شفاف + زجاج سائل يتبع الإصبع**: اللوغو صار PNG شفافًا (الأسود شفاف والحروف الكروم باقية) فلا مربع أبدًا. حبة القائمة السفلية وحبة اللغة تنسحبان يمينًا ويسارًا بالإصبع: تتمددان وتنضغطان مثل الماء حسب سرعة السحب، واللمعة تركب داخلهما، وعند الإفلات تقفزان لأقرب عنصر باهتزاز سائل وتنتقلان إليه؛ اللمسة العادية تشتغل، والنزول العمودي يمرّر الصفحة عادي. كل سطح زجاجي يتبع إصبعك بلمعة ناعمة، والبطاقات تميل نحو لمستك، والضغطة تسوي موجة ماء.

## العمل بدون إنترنت
- بعد أول فتح على رابط HTTPS، يُخزَّن الموقع كاملًا على الجهاز (الواجهة،
  الـ Admin، الخطوط، الأيقونات، كل شيء) ويشتغل **بدون إنترنت** كواجهة رئيسية:
  التصفح، اللغات، المظهر، شاشة التوقف، وحتى فتح الـ Admin والحفظ.
- روابط «زيارة الموقع» للمشاريع تحتاج إنترنت بطبيعتها؛ بدون اتصال تظهر
  رسالة توضيحية بدل صفحة مكسورة.
- عند صدور نسخة جديدة تظهر رسالة «نسخة جديدة جاهزة» — اضغطها للتحديث،
  والنسخة القديمة تُنظَّف تلقائيًا.

## قفل الـ Admin (للمالك فقط)
- لا يوجد أي رابط للـ Admin في الموقع العام؛ الدخول من رابط `admin.html` مباشرة فقط.
- أول مرة تفتحه على جهاز، تنشئ رمز PIN خاصًا بك (6 أحرف على الأقل مع التأكيد).
  يُحفظ على الجهاز كتجزئة SHA-256 مملّحة فقط — لا يُحفظ الرمز نفسه أبدًا،
  ولا يوجد رمز مكتوب في الكود. بعدها يطلب الرمز عند كل فتح، مع زر «قفل»
  و«تغيير الرمز» داخل اللوحة، وقفل مؤقت بعد 5 محاولات خاطئة.
- بصراحة: الاستضافة ثابتة فلا يوجد تسجيل دخول على خادم. الرمز يحمي اللوحة
  على جهازك، وتعديلات أي شخص على جهازه لا تغيّر موقعك المنشور أبدًا —
  النشر على GitHub وحده يغيّره، وهو بيدك أنت (أو Muse نيابة عنك).
- نسيت الرمز؟ مسح بيانات الموقع من المتصفح يعيد تعيينه، لكنه يمسح أيضًا
  تعديلاتك المحلية — صدّر إعداداتك بانتظام. لا يوجد باب خلفي.

- **البصمة/الوجه**: بعد إنشاء الرمز، فعّل «تفعيل البصمة/الوجه» من داخل اللوحة
  لتفتح القفل ببصمتك أو وجهك، والرمز يبقى بديلًا دائمًا. بياناتك البيومترية
  لا تغادر جهازك أبدًا (يديرها Android/Chrome)، ويحتاج ذلك رابط HTTPS
  (GitHub Pages) وقفل شاشة مفعّلًا على هاتفك.

- **أنيميشن دخول سينمائي**: نجوم تنطلق نحوك، شعار NG7 يظهر بلمعة ضوئية وحلقة مدارية، ثم البطاقات والقائمة. اضغط في أي مكان لتسريعه بسلاسة (نفس الأنيميشن كاملًا لكن أسرع، وضغطة ثانية أسرع أكثر — مو تخطي فوري)؛ يشتغل كاملًا في كل دخول (أول مرة وكل ما أغلقت التطبيق ورجعت)، ويتحول لتلاشٍ بسيط مع «تقليل الحركة»، وينطفئ/يُضبط من الإعدادات والـ Admin.
- **نجوم بأبعاد حقيقية**: خمس طبقات عمق (بعيدة صغيرة بطيئة ← قريبة كبيرة سريعة) + سديم أبعد، كل طبقة تتحرك بسرعة مختلفة عند النزول وتتوقف متأخرة بسلاسة (قصور ذاتي)، كأنها عالم كامل ورا الزجاج. أيقونة التطبيق هي صورة اللوغو كاملة بدون إطار داخلي (قد يحتاج التطبيق المثبت حذفًا وإعادة تثبيت لتحديث الأيقونة على أندرويد).
- **فضاء واقعي فخم**: نجوم دائرية ناعمة بهالة ضوئية (بدون أشكال صليبية)، توزيع طبيعي (عناقيد وفراغات، أغلبها خافت وقليلها لامع)، أسود عميق مع تدرّج، خيوط سديم فضية خافتة جدًا ومجرّة بعيدة باهتة، وشهب رفيعة بذيل متلاشٍ.
- **نجوم أسرع من النزول**: طبقات العمق الخمس بسرعات مختلفة جدًا (0.15 ← 1.55)، والطبقتان القريبتان أسرع من سرعة نزولك وصعودك نفسها — النجوم القريبة تسبق إصبعك والبعيدة تزحف، مع انزلاق وتوقف متأخر بسلاسة، وتمدد خفيف للنجوم القريبة عند النزول السريع. حروف اللوغو شفافة الخلفية ونظيفة تمامًا (بدون غبار نجوم حولها يرسم مربعًا).

---

# NG7 — new main website

A brand-new NG7 site: everything iOS-style Liquid Glass, project cards floating
over an animated starfield, a bottom dock that zoom-morphs open, trilingual
(AR/FR/EN with RTL), installable as a PWA on any device — plus an admin site
to edit everything.

## Open it
- Open `index.html`, or host the whole folder on any static host
  (e.g. GitHub Pages). Install/offline need HTTPS (or localhost).

## Install as an app
- Phone: open the link in Chrome → ⋮ → "Install app" / "Add to Home screen",
  or use the Install button inside the site's bottom menu when it appears.
- Desktop: install icon in the Chrome/Edge address bar.

## Admin
- Open `admin.html` next to the site. Edit site name, all texts in 3 languages,
  projects (add/remove/reorder, status, descriptions, URL, accent, hide/feature),
- Every project has your own **Ready / Not ready** switch: Not ready shows
  "Coming soon" with Visit disabled even if a URL is filled; Ready shows its
  status with Visit enabled. New projects start Not ready until you flip them.
  appearance defaults, star/meteor settings — with live preview.
- **Save** applies instantly to the main site **on the same device/browser**.
- To make edits public for everyone: **Export config JSON** and publish it
  (send it to Muse, or fold the values into `data.js` and redeploy).
- "Copy shareable config link" carries the whole config inside the URL.
- Admin also has a QR of the site URL, copy-link and native share.

## Share / QR
- The bottom menu's Share section generates a QR of the current site URL
  locally (no external API), with copy-link and native share.

## Extra features
- **NG7 // GLASS**: a fourth "Coming soon" card for the private HyperOS theme
  (no visit link until it is ready).
- **About section**: a floating glass card about Nabil; texts editable in
  Admin in all three languages.
- **Space screensaver**: after 60s idle the UI fades away leaving the
  starfield and a large glass clock; any touch wakes it. Toggle in the site
  menu; idle delay editable in Admin.
- **Glass sounds**: soft WebAudio-generated clicks/whooshes (no audio files),
  off by default, enabled via the Sound switch in the menu.
- **Hidden space mode**: long-press the NG7 logo (~1s) for fullscreen dense
  space; tap anywhere or press Esc to exit. A normal tap still triggers the
  meteor shower.

- **Transparent logo + liquid finger glass**: the logo is now a transparent PNG (black keyed out, chrome letters kept) so no square is possible. The dock pill and language pill drag left/right with your finger: they stretch and squash like water with drag velocity, the specular highlight rides inside them, and on release they spring to the nearest item with a liquid wobble and navigate/switch; plain taps still work and vertical scrolling is never blocked. Every glass surface tracks your finger with a lerped specular glow, cards tilt toward your touch, and taps send a water ripple.

## Offline use
- After the first load over HTTPS, the whole site is stored on the device
  (interface, admin, fonts, icons — everything) and works **fully offline**
  as the main interface: browsing, languages, appearance, screensaver, and
  even opening Admin and saving edits.
- Project "Visit website" links inherently need internet; offline they show
  a clear note instead of a broken page.
- When a new version is published, a "new version ready" toast appears —
  tap it to update; old caches are cleaned automatically.

## Admin lock (owner only)
- There is no admin link anywhere in the public site; Admin opens only via
  the direct `admin.html` URL.
- First open on a device asks you to create your PIN (min. 6 characters,
  with confirmation). Only a salted SHA-256 hash is stored on the device —
  never the PIN itself, and no PIN is hardcoded. Later opens require the
  PIN, with Lock and Change PIN inside, and a temporary lockout after
  5 wrong attempts.
- Honestly: static hosting means no server login. The PIN protects Admin
  on your device, and edits on anyone else's device can never change your
  published site — only publishing to GitHub changes it, which only you
  (or Muse for you) can do.
- Forgot the PIN? Clearing the site's browser data resets it, but also
  erases local edits — export your config regularly. No backdoor.

- **Fingerprint / face**: after creating your PIN, enable
  "Enable fingerprint / face" inside Admin to unlock biometrically; the PIN
  always remains as fallback. Biometric data never leaves your device
  (handled by Android/Chrome); it requires HTTPS (GitHub Pages) and a
  screen lock enrolled on your phone.

- **Cinematic entrance**: star warp, NG7 wordmark reveal with light sweep and orbital ring, then cards and dock cascade in. Tap anywhere to smoothly fast-forward it (same full sequence, just faster; a second tap is faster still — never an instant skip); plays in full on EVERY entry (first visit and every reopen), a simple fade with Reduce motion, toggle/intensity in settings and Admin.
- **True-depth starfield**: five depth layers (far tiny/slow to near large/fast) plus a farthest nebula; each layer scrolls at a different speed and settles late with inertia, like a whole world behind the glass. The app icon is the logo picture full-bleed with no inset frame (an already-installed PWA may need uninstall + reinstall for Android to refresh its icon).
- **Realistic luxury space**: round soft stars with dissolving halos (no cross shapes), natural distribution (clusters and voids, mostly faint, few bright), deep-black gradient vignette, barely-there silver nebula wisps, one faint distant galaxy, thin meteors with fading tails.
- **Stars faster than your scroll**: the five depth layers move at dramatically different speeds (0.15 → 1.55) and the two near layers outrun your own scroll down/up — near stars race past your finger while far stars crawl, still gliding and settling late with inertia, with a slight vertical stretch on near stars during fast scrolls. The logo letters are clean transparent PNG with no star-dust around them outlining a square.

## Files
`index.html` main site · `admin.html` admin · `styles.css` / `admin.css` ·
`app.js` / `admin.js` · `data.js` default config · `qr.js` QR encoder ·
`manifest.webmanifest` + `sw.js` PWA · `assets/` fonts, wordmark, icons.
No build step, no libraries.

## v3 (2026-12-22)
Silver-gray transparent liquid glass (no green), user NG7 logo as app icon/hero/intro, app-like fixed viewport (no pinch-zoom layout breakage), mobile-first display, iOS-style sliding glass pill dock. Lock (PIN/biometric) is Admin-only; main site is open to guests.

- v4: original-site luxury monochrome (pure black, huge blended chrome logo with no square edges, framed logo in ecosystem, thin type, underlined explore link, large project panels with circular arrow, ecosystem list rows), no blue tap highlight anywhere, project detail expands from the tapped card (FLIP) and closes back into it. SW ng7-v7.
- v4b: glassy cards with shiny silver rim edges (specular top edge, corner glints, inner glow, sheen sweep on hover/tap) on project/about/ecosystem cards, dock, modal, admin panels.
- v4c: everything liquid glass + iOS spring smoothness (topbar/dock/buttons/chips/inputs/switches/pills glassy with shiny edges; spring press/slide/FLIP/language/reveal, transform/opacity only, admin too).

- v7: transparent alpha logo everywhere (hero/intro/screensaver/admin lock/ecosystem frame; app icon stays the full picture) + liquid finger glass (draggable dock/language pills with velocity stretch/squash, in-pill specular, spring snap + wobble; finger-tracked glow, card tilt, tap ripples; vertical scroll untouched). SW ng7-v10.
- v8: star speed boost — layer parallax factors 0.15/0.35/0.65/1.05/1.55 (near layers faster than scroll itself), snappier inertia taus with late-settle glide kept, faster idle drift, velocity stretch on near stars, seamless modulo wrap; logo alpha cleaned of star-dust specks outside the letters. SW ng7-v11.
- v9: إصلاح اتجاه سحب فقاعة القائمة واللغة في العربية (السحب يمين يحرّكها يمين 1:1، قياس فيزيائي بدون قلب RTL، ومراقب التمرير لا يقاتل السحب)، بطاقات شفافة زجاج مائي بدون أي لون أبيض/حليبي (حتى بطاقة ONE IDENTITY وإطار اللوغو الداخلي — الحروف تطفو على زجاج شفاف والنجوم تبين من وراها)، وإلغاء تحديد النص نهائيًا في الموقع الرئيسي (الضغط المطوّل على كلمة لا يجيب Google). SW ng7-v12.
- v9 (EN): dock + language pill drag direction fixed in RTL (drag right moves right 1:1, physical geometry, scroll-spy no longer fights drag/snap); truly transparent water-glass cards with no white/milky fills anywhere including the ONE IDENTITY card and inner logo frame (letters float, stars show through); text selection fully killed on the main site (long-press never summons Google lens/search; Admin inputs stay editable). SW ng7-v12.


## v10
- Lag fix: smaller backdrop blur (cards/dock/modal only), content-visibility, DPR cap 1.5, leaner starfield, cached gradients/sprites, rAF-throttled glow/dolly, passive scroll.
- Project card expands in place with details, auto-returns after 10s or on tap/outside/Esc; Visit never closes.
- Stars drift visibly while idle (watchdog keeps loop alive).
- New entrance: silver line, iris aperture revealing logo, kinetic slogan letters, camera dolly settle; tap fast-forwards. Subtle film grain + hero scroll dolly.
- AR: إصلاح اللاغ، البطاقة تكبر في مكانها وترجع بعد 10 ثوانٍ، النجوم تتحرك بدون لمس، دخول جديد بعدسة زجاجية.

## v11
- الخلفية ثابتة بدون سبب: النجوم في مكانها عند عدم اللمس، بس الشهب تعدي؛ تتحرك فقط مع النزول/الصعود بطبقات عمق. أسود AMOLED بدون ضوء مشتت.
- لوغو NG7 حروف زجاجية شفافة: النجوم تبين من وراها وحوافها لمّاعة.
- الضغط على اللوغو = عرض فخم ~3 ثواني (حلقات، مسح ضوئي، انفجار نجوم، شهب)، وأي لمسة تنهيه.
- فقاعة القائمة/اللغة ما تطلع من الإطار ولا ترتعش. بدون سهم نزول.
- البطاقة: طبقة تطلع منها وتكبر فوقها بالتفاصيل، وترجع بعد 10 ثواني أو بلمسة.

## v11 (EN)
- Still AMOLED-black sky: stars fixed when untouched, only meteors pass; scroll depth-parallax only.
- Transparent glass NG7 letters (stars visible through, bright rims); logo tap = ~3s luxury show.
- Pill clamped inside its frame, no wobble; no down arrow; card detail layer FLIPs from the card, auto-returns in 10s.

## v12
- تطهير الأداء: إزالة اللاغ بدون خسارة الجمال — blur الزجاج بس في القائمة والشريط العلوي وطبقة البطاقة، البطاقات شفافة بحواف لمّاعة بدون blur.
- النجوم: طبقات مرسومة مسبقًا، والخلفية تنام تمامًا بدون لمس (لا رسم)، تصحى مع النزول أو لشهاب.
- إلغاء الأنيميشن اللانهائي والظلال الضخمة والفلاتر الثقيلة.

## v12 (EN)
- Performance purge: backdrop blur only on dock/topbar/card layer; cards transparent tint + shiny rim, no blur.
- Pre-rendered star layers (5 drawImage/frame); sky sleeps with zero redraw when untouched, wakes on scroll/meteor.
- Infinite animations, huge shadows and heavy filters removed. SW ng7-v15.

## v13
- تنظيف الكود: دمج طبقات CSS المتراكمة (v4–v12) في ملف واحد منظم، حذف القواعد الميتة/المُستبدَلة وحركات warp القديمة من JS — الشكل والسلوك بدون أي تغيير (تحقق بمقارنة computed styles واختبارات jsdom).
- الأحجام: styles.css ‏65.5KB ← 48.2KB، app.js ‏76.4KB ← 74.0KB، admin.css ‏9.1KB ← 8.3KB. SW ng7-v16.

## v13 (EN)
- Clean-code refactor: v4–v12 CSS override layers consolidated into one organized stylesheet; dead/overridden rules and old warp code removed. Look and behavior unchanged (computed-style comparison + jsdom regression verified).
- Sizes: styles.css 65.5KB -> 48.2KB, app.js 76.4KB -> 74.0KB, admin.css 9.1KB -> 8.3KB. SW ng7-v16.

## v14
- تلميع سطح المكتب: حروف زجاجية عالية الدقة 1920px بحواف ناعمة، عرض محتوى أقصاه 1100px، بطاقات عمودين، فقاعة قائمة زجاجية شفافة بدون بقعة بيضاء. SW ng7-v17.

## v14 (EN)
- Desktop polish: 1920px glass letters with smoothed alpha edges, 1100px content cap, 2-column cards, transparent glass dock pill (no white blob), labels above pill. SW ng7-v17.

## v15
- في البيسي: خلفية النجوم تتبع الماوس — كل طبقة عمق تتحرك بمقدار مختلف (البعيدة قليل، القريبة أكثر) بانزلاق ناعم وتتوقف ثابتة. الهاتف/اللمس بدون أي تغيير: سماء ثابتة وشهب بس. SW ng7-v18.

## v15 (EN)
- PC mouse-follow stars: fine-pointer only, each depth layer leans toward the mouse by a different amount (far 4px .. near 34px) with smooth inertia, then settles perfectly still. Touch/no-hover unchanged: static sky, meteors only. SW ng7-v18.

## v16
- Fixed section overlaps on phone (removed content-visibility wrong-height placeholders), transparent dock pill (no white blob over the label), darker glass card-detail layer above dock/topbar. SW ng7-v19.

## v17
- إعادة بناء فتح التفاصيل: الطبقة تطلع من البطاقة نفسها بالضبط (نفس المكان والحجم) وتكبر بسلاسة للوسط، المحتوى يظهر بعد 40% بدون نص مزدوج، البطاقة الأصلية تختفي مؤقتًا، والإغلاق يرجع داخل البطاقة. قفل تمرير أثناء الفتح. SW ng7-v20.

## v17 (EN)
- Detail-opening redesign: true FLIP — layer starts exactly at the tapped card rect, grows smoothly to center, content fades in after 40% (no ghost/double text), source card hidden meanwhile, close reverses back into the card; scroll locked while open. SW ng7-v20.

## v18
- حركة مباشرة بدون ارتداد: الفقاعة وفتح/إغلاق البطاقة يروحون للمكان المضغوط مرة وحدة ويوقفون (بدون تجاوز ورجوع). فتح 420ms وإغلاق 360ms بنفس منحنى ease-out.
- إصلاح لاغ فتح البطاقات: إزالة blur الخلفية من طبقة التفاصيل (زجاج غامق أصلًا)، ظل أصغر أثناء الحركة، إيقاف رسم النجوم أثناء الفتح/العرض، وعدم إعادة قياس البطاقة عند الإغلاق. SW ng7-v21.

## v18 (EN)
- Direct motion, no overshoot: dock/language pill snap and card detail open (420ms) / close (360ms) use one ease-out cubic-bezier(.22,1,.36,1) and land exactly on target.
- Card-open lag fix: no backdrop blur on the detail layer/backdrop (dark glass already), smaller shadow while animating, star canvas paused while detail animates/opens, cached card rect reused on close (no re-measure). SW ng7-v21.

## v19
- إصلاح اهتزاز فقاعة القائمة عند الضغط المباشر (يمين-يسار-يمين): السبب أن مراقب التمرير كان يعيد توجيه الفقاعة لأقسام وسيطة أثناء التمرير الناعم لقسم الهدف. الحين الضغطة تقفل هدفًا واحدًا وتروح له مباشرة مرة وحدة، ومراقب التمرير/الرابط ما يقدرون يغيّرون الهدف لين يستقر التمرير (900ms بعد آخر تمرير). السحب يبقى سائل 1:1 والتمدد أثناء السحب بس، مو عند الضغط. SW ng7-v22.

## v19 (EN)
- Dock pill direct-tap wobble fix (right-left-right): scroll-spy was retargeting the pill to intermediate sections during the smooth scroll to the tapped section. A tap now locks one target and transitions straight to it once; scroll-spy/hash/resize cannot retarget until scroll settles (900ms after last scroll, scrollend never unlocks earlier). Dragging stays 1:1 liquid with stretch only while dragging, never on tap; language thumb likewise one direct transition. SW ng7-v22.

## v20
- خروج سلس من التفاصيل: حركة واحدة متزامنة (الطبقة والخلفية والنص والبطاقة) ترجع بنفس طريق الفتح داخل البطاقة، بدون قفزة، والضغط أثناء الفتح يعكس الحركة من مكانها.
- تحسين أنيميشن الدخول: خط فضي ← قزحية ← حروف زجاجية بلمعة ← كلمات الشعار ← صعود القائمة، حوالي 2.2 ثانية، والضغط يسرّعها بسلاسة.
- لوغو القائمة الرئيسية زجاجي مائي: حروف NG7 صغيرة داخل فقاعة شفافة بحواف لمّاعة ولمعة تتبع الإصبع/الماوس.
- تنظيف الكود القديم: إزالة التصريحات المتجاوزة والكود الميت لتخفيف اللاغ. SW ng7-v23.

## v20 (EN)
- Smooth detail close: one synchronized progress drives layer/backdrop/content/card, retracing the opening path into the card with no pop; tapping mid-open reverses from current progress.
- Refined entry animation: silver line -> iris -> glass letters sweep -> slogan words -> dock rise, ~2.2s, tap fast-forwards smoothly.
- Water-glass topbar logo: small NG7 letters in a transparent liquid pill, shiny rim, pointer specular, stars through.
- Dead/overridden code cleaned for less lag. SW ng7-v23.
- إضافات معتمدة: ميلان بطاقات 3D خفيف مع لمعة زجاج، أزرار مغناطيسية ومؤشر زجاجي وتمرير سينمائي ناعم (PC بس، اللمس ما يتأثر)، أثر نجوم خفيف ورا الماوس/الإصبع، وفوتر NG7 عملاق مفرّغ يتلاشى في الأسود.
- الصوت صار قطرة ماء: نغمة تنزل بسرعة مع رنين ناعم، ولكل فعل قطرة مختلفة (ضغط/فتح/إغلاق/لغة/لوغو)، صوت منخفض ومقفل افتراضيًا.
- Approved extras: subtle 3D card tilt + glass shine, magnetic buttons, custom glass cursor and cinematic wheel scroll (PC only, touch untouched), light capped star trail, giant outlined NG7 footer fading to black.
- Water-drop sounds: fast pitch-drop droplet with soft resonant harmonic; distinct tap/open/close/language/logo droplets, low volume, off by default.

## v21
- دورة تأثيرات اللوغو: كل ضغطة على لوغو القائمة الرئيسية أو اللوغو الكبير تسوي تأثير مختلف بالترتيب ثم يعيد: 1 نبضة قلب (اللوغو والنجوم ينبضون 3 مرات)، 2 ماء يغمر الشاشة 10 ثواني وكل شي يطوف والضغط يسوي تموّج قطرة وبعدين اللوغو يشفط الماء، 3 مجرة ومجموعة شمسية 10 ثواني والموقع يختفي تدريجيًا والكاميرا تلف، 4 اللوغو يذوب ويقطر ويرجع يتجمع، 5 النجوم تنجذب للوغو وتنفجر، 6 موجة زجاجية والبطاقات تتموج، 7 اللوغو يصير قطرة وينفجر نجوم. بين كل تأثير واللي بعده راحة 7 ثواني. الضغط أثناء التأثير ينهيه (الماء: تموّج، المجرة: رجوع). أصوات قطرة لكل تأثير. SW ng7-v24.

## v21 (EN)
- Logo-tap effect cycle: each tap on the topbar or hero logo plays a different effect in order, then repeats: 1 heartbeat (logo + stars pulse x3), 2 water flood 10s (everything floats, tap = droplet ripple, logo sucks the water back), 3 galaxy + solar system 10s (site fades out, camera rotates, returns), 4 melt/drip/re-gather, 5 stars attract to logo then explode, 6 glass wave with card ripple, 7 droplet burst into stars. 7s rest after each effect; tap during ends it (water: ripple, galaxy: skip to return). Droplet sound per effect. SW ng7-v24.

## v22
- الصوت صار مائي فعلًا: قطرة «بليب» كلاسيكية (النغمة تصعد بسرعة ثم تنزل مثل قطرة تنزل في الماء) مع رنين وطرطشة خفيفة وفقاعات وصدى رطب مثل قطرات في كهف. كل الأصوات من عائلة الماء (ضغط/فتح/إغلاق/لغة/تأثيرات اللوغو)، صوت منخفض ومقفل افتراضيًا، بدون ملفات صوت. SW ng7-v25.

## v22 (EN)
- Truly watery sound: classic droplet "plip" (pitch sweeps up fast then falls, like a drop hitting water) with resonant formant, tiny splash noise, bubble blips and a wet feedback-delay cave echo. All variants water-family (tap/open/close/language/logo effects), low volume, off by default, no audio files. SW ng7-v25.

## v23
- إصلاح دورة اللوغو: العرض الفخم القديم رجع كأول تأثير في الدورة (حلقات تتوسع وتلف، لمعة، تكبير وتوهج، انفجار نجوم ثم استقرار، مطر شهب، لمعان الشعار ~3 ثواني)، وبعده النبضة والماء والمجرة والذوبان والجذب والموجة والقطرة. راحة 7 ثواني صلبة بعد انتهاء كل تأثير: الضغط أثناءها ما يبدأ أي تأثير وما يقدّم الدورة ولا يصفّرها، والفهرس والراحة محفوظان حتى بعد إعادة التحميل/تغيير اللغة، فكل ضغطة تأثير مختلف. SW ng7-v26.

## v23 (EN)
- Logo cycle correction: the old luxury show is restored as the FIRST effect in the cycle (expanding/rotating rings, light sweep, logo scale/glow, star burst then settle, meteor shower, slogan shimmer ~3s), followed by heartbeat, water, galaxy, melt, attract, wave, droplet. Hard 7s cooldown after each effect ends: taps during it never start an effect and never advance/reset the cycle; index + cooldown persist across reload/language/scroll, so every tap is a different effect. SW ng7-v26.

## v24
- تنظيف كود كامل بدون أي تغيير في الشكل أو السلوك: إزالة التصريحات المتجاوزة والمحددات والـ keyframes الميتة من CSS، وإزالة التعليقات والأسطر الفارغة من JavaScript، مع التحقق من تكافؤ الأنماط المحسوبة (0 فروق). SW ng7-v27.

## v24 (EN)
- Full code cleanup with zero look/behavior change: overridden declarations, dead selectors/keyframes removed from CSS; comments and blank lines removed from JavaScript; computed-style equivalence verified (0 diffs). SW ng7-v27.

## v25
- صوت قطرة ماء حقيقي: ملف صوت قطرة ماء (0.4 ثانية) صار الصوت الأساسي لكل الواجهة، ولكل فعل نسخة منه بسرعة/حدة مختلفة (ضغط قطرة وحدة، فتح قطرتين صاعدتين، إغلاق أخفض، لغة قطرتين، لوغو وتأثيرات اللوغو تسلسلات قطرات). الصوت المركّب «بليب» يبقى احتياطيًا إذا فشل تحميل الملف. مقفل افتراضيًا، والملف محفوظ للعمل بدون إنترنت. SW ng7-v28.
- مصدر الصوت: water drop bloop من slapalert.com (https://slapalert.com/assets/sounds/water-drop.3fb715fe.mp3)، رخصة CC0 (ملك عام، استعمال تجاري بدون نسبة مطلوبة) — محفوظ هنا كـ assets/water-drop.mp3.

## v25 (EN)
- Real water-drop sound: a 0.4s water-drop sample is now the primary UI sound, with per-action variants via playback rate/gain/delay (tap = one drop, open = two rising, close = lower, language = two, logo + logo effects = drop sequences). The synthesized plip stays as fallback if the file fails to load. Off by default; sample precached for offline. SW ng7-v28.
- Sound source: water drop bloop from slapalert.com (https://slapalert.com/assets/sounds/water-drop.3fb715fe.mp3), CC0 licence (public domain, commercial use, no attribution required) — stored here as assets/water-drop.mp3.

## v26 — إصلاح عطل + فحص شامل
- سبب العطل: متغير `t` في تأثير المجرة غطّى دالة الترجمة `t()` فتوقف عرض البطاقات والنصوص وبقيت الواجهة الإنجليزية باتجاه عربي. أعيدت تسميته.
- إعدادات محفوظة فارغة (مشاريع/نصوص) لم تعد تمسح الافتراضية.
- اتجاه اللغة يُضبط قبل أول رسم، والنص الاحتياطي بلغة أخرى يحتفظ باتجاهه.
- البطاقات لا تعتمد على أنيميشن الظهور، ولا عناصر مخفية بدون JS.
- تبديل اللغة بدون ضبابية/تكرار، واستعادة التمرير فورية، وعجلة الفأرة السينمائية محدودة حتى لا تقفز بين الأقسام.
- Service Worker: الكود network-first (لا خلط نسخ قديمة/جديدة)، الأصول cache-first، والعمل دون اتصال باقٍ. Cache: ng7-v29.
- حذفت ملفات قديمة غير مستخدمة: ng7-logo-alpha.png, ng7-logo.png, ng7-wordmark-640/1280.webp, favicon.svg.
- أعيدت تعريفات خطوط Manrope وNoto Sans Arabic كاملة.
- فحص آلي بعد كل تغيير: `../tests/regression.js` (41 فحصًا).

## v26 — regression fix + full audit
- Root cause: galaxy-effect `var t` shadowed the translation helper `t()`, so render threw: no cards, empty facts, English UI stuck in RTL. Renamed to `gt`.
- Empty saved config values can no longer erase defaults; lang/dir set before first paint; fallback text keeps its own direction.
- Cards never depend on reveal; nothing hidden without JS; language switch has no blur ghosting; scroll restore is instant; cinematic wheel delta capped.
- SW network-first for code (no mixed old/new versions), cache-first assets, offline kept. Cache ng7-v29.
- Removed unused: ng7-logo-alpha.png, ng7-logo.png, ng7-wordmark-640/1280.webp, favicon.svg. Restored full Manrope/Noto @font-face set.
- Regression suite run after every change: `../tests/regression.js` (41 checks).

## v27
- صوت قطرة الماء صار الملف اللي أرسله نبيل نفسه (`water-droplet-drip_IQ095jI_1_p60c.mp3`) بدل ملف CC0 السابق، محفوظ بنفس الاسم `assets/water-drop.mp3` بعد قص الصمت من البداية والنهاية فقط (0.34 ثانية) بدون تغيير طابع الصوت. النسخ بسرعات مختلفة والصوت المركّب الاحتياطي والمقفل افتراضيًا كما هي. SW ng7-v30.

## v27 (EN)
- The water-drop sound is now Nabil's own uploaded file (`water-droplet-drip_IQ095jI_1_p60c.mp3`) replacing the previous CC0 sample, stored under the same name `assets/water-drop.mp3` with only leading/trailing silence trimmed (0.34s), character unchanged. Playback-rate variants, synth fallback and off-by-default kept. SW ng7-v30.
- تأثيرات اللوغو الكبير صارت عشوائية وما تتكرر نفس الحركة مرتين ورا بعض (آخر حركة محفوظة)، والراحة 7 ثواني باقية. اللوغو الصغير فوق زجاجي مائي: ضغطته تنضغط مثل قطرة بس، بدون أي تأثير. الضغط في أي مكان يطلّع نجمة فضية أنيقة واحدة بتوهج ناعم واختفاء بطيء، بدون ما تعيق التمرير أو الأزرار.
- Big-logo effects are now random and never repeat consecutively (last effect persisted); 7s rest kept. The small topbar logo is water glass: its tap only squashes like a droplet, no effect. Tapping anywhere shows one refined silver star with soft glow and slow fade, never blocking scroll or buttons.

## v28 — فخامة وفحص شامل
- إيقاع مسافات أوسع، خطوط شعرية فاصلة، تتبّع حروف للعناوين الصغيرة، تباين أوضح للنصوص الخافتة، تحديد نص فضي وشريط تمرير رفيع.
- إصلاح ترقيم قسم Ecosystem إلى 03، وروابط canonical/OG مطلقة.
- حذف keyframes ميتة، فحص شامل للملفات والدوال (لا ملفات بلا فائدة)، regression 54/54. SW ng7-v31.

## v29 — نجوم أكثر، بدون نقاط تتبع
- نجوم الخلفية صارت أكثف بوضوح (هاتف تقريبًا 50 ← 200 نجمة) مع بقائها واقعية وفخمة: طبقات مرسومة مسبقًا، جودة تلقائية، وثابتة بدون لمس.
- وضع الفضاء أغنى أكثر (هاتف تقريبًا 50 ← 420 نجمة).
- انشالت نقاط/أثر تتبع الإصبع والفأرة نهائيًا مع كودها، وبقيت نجمة الضغطة الأنيقة الواحدة فقط.
- regression توسّعت إلى 58 فحصًا. SW ng7-v32.

## v29 (EN)
- Background stars are noticeably denser (phone roughly 50 → 200) while staying realistic and luxurious: pre-rendered layers, auto-quality, still when untouched.
- Space mode is richer still (phone roughly 50 → 420 stars).
- Finger/mouse trail dots removed entirely with their code; only the single elegant tap star remains.
- Regression expanded to 58 checks. SW ng7-v32.

## v31 — ثلاث حركات فقط
- انشالت حركات اللوغو: الكلاسيكية، نبض القلب، الذوبان، الجذب، القطرة — مع كودها وأصواتها وCSS تبعها نهائيًا.
- بقيت ثلاث: الماء (10 ثواني)، المجرة (10 ثواني)، موجة الزجاج. عشوائية بدون تكرار مرتين ورا بعض، راحة 7 ثواني، من اللوغو الكبير فقط.
- المجرة صارت مثل مرجع نبيل: شمس متوهجة على اليسار، الكواكب الثمانية مصطفة بصف واحد فوق قرص غباري، ظلال طويلة، كاميرا تنساب ببطء، وبعدين يرجع الموقع. ضغطة أثناءها تقدّم للعودة.
- الماء اكتسب لمعة سطح وخطوط ضوء، وموجة الزجاج صارت أنعم مع لمعة انكسار.
- SW ng7-v34.

## v31 (EN)
- Removed logo effects: classic, heartbeat, melt, attract, droplet — code, sounds and CSS fully deleted.
- Three remain: water flood (10s), galaxy (10s), glass wave. Random, never same twice in a row, hard 7s rest, big logo only.
- Galaxy rebuilt like Nabil's reference: glowing sun at left, 8 planets aligned in a row over a dusty protoplanetary disk, long shadows, slow camera drift, then the site returns. Tap skips to the return.
- Water gained surface sheen and caustic light; glass wave softer with refraction highlight.
- SW ng7-v34.

## v32 — مجرة وماء أفخم
- بحث فخامة سينمائي طُبّق: ضبط وفراغ، إضاءة واحدة قوية، حركة بطيئة، تفاصيل صغيرة صحيحة بدل زخرفة كثيرة.
- المجرة: شمس بكورونا وأشعة خفيفة وحبيبات سطح ولمعة أفقية، كواكب بتفاصيل إجرائية (فوهات، سحاب زهرة، قارات وسحاب وقطبين للأرض، بقعة المشتري وأحزمته، حلقات زحل بفجوات، بقع نبتون)، حدّ ليل/نهار منحني، إضاءة حافة جوية بلون كل كوكب من جهة الشمس، غبار قرص بثلاث طبقات عمق (قريبة ناعمة ضبابية)، ظلال طويلة ناعمة متدرجة، كاميرا تدفع ببطء مع انحراف خفيف، تدرّج لوني دافئ، فينييت، حبيبات فيلم خفيفة جدًا، شريطا سينما واسم صغير متباعد الحروف يظهر ويختفي بهدوء.
- الماء بنفس المستوى: عمق لوني يمتص الضوء نحو الأسفل، خطوط ضوء (caustics) بطبقتين تتحركان بعكس بعض، أشعة ضوء قطرية ناعمة، فقاعات واقعية (حافة، لمعة، انعكاس سفلي، تموّج شكل أثناء الصعود، عمق شفافية)، جزيئات عائمة، لمعات سطح، لمعة فريسنل علوية، حافة سطح مضيئة، وتموّجات ضغط بخط ظل وخط ضوء مع قطرة تقفز في الوسط.
- الأداء: كل التفاصيل مرسومة مسبقًا كصور (sprites/tiles) تُبنى وقت الخمول قبل أول ضغطة، فلا تعليق عند بدء الحركة ولا رسم ثقيل كل إطار.
- المدد والراحة والعشوائية كما هي: ماء/مجرة 10 ثواني، موجة 2.6، راحة 7 ثواني، بدون تكرار مرتين. SW ng7-v35.

## v32 (EN)
- Cinematic-luxury research applied: restraint, one strong light source, slow motion, small correct details over decoration.
- Galaxy: sun with corona, subtle rays, surface granulation and anamorphic streak; procedurally detailed planets (craters, Venus swirls, Earth continents/clouds/poles, Jupiter bands + Great Red Spot, Saturn ring bands with gaps, Neptune spot), curved terminator, per-planet atmospheric rim light from the sun side, three depth layers of disk dust (near layer soft/blurred), long soft tapered shadows, slow camera push-in with gentle drift, warm color grade, vignette, very subtle film grain, cinematic bars and a quiet tracked micro-label that fades in/out.
- Water at the same level: depth absorption grade, two counter-moving caustics layers, soft diagonal light rays, realistic bubbles (rim, highlight, lower reflection, shape wobble while rising, depth alpha), marine snow, surface sparkles, Fresnel top sheen, lit surface edge, and tap ripples as shadow/highlight ring pairs with a droplet hop in the center.
- Performance: all detail pre-rendered as sprites/tiles built at idle before the first tap — no hitch at effect start, no heavy per-frame drawing.
- Durations/rest/random unchanged: water/galaxy 10s, wave 2.6s, 7s rest, never same twice. SW ng7-v35.
