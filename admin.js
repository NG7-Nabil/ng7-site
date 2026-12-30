(function () {
  "use strict";
  var LANGS = ["en", "fr", "ar"];
  var LANG_NAME = { en: "EN", fr: "FR", ar: "عربي" };
  var A = {
    en: { adminTitle:"Admin", viewSite:"View site", save:"Save", saved:"Saved ✓ — main site updated on this device",
      note:"Edit everything here. Save applies instantly to the main site on this device/browser. To make edits public for everyone, export the config and publish it (Muse can do that for you).",
      siteSection:"Site", siteName:"Site name", metaDesc:"Meta description",
      textsSection:"Texts (3 languages)", projectsSection:"Projects", addProject:"＋ Add project",
      appearanceSection:"Appearance defaults", starSection:"Starfield",
      backup:"Backup & sharing", export:"Export config JSON", import:"Import config JSON",
      copyConfig:"Copy shareable config link", reset:"Reset to defaults",
      backupHint:"Export keeps a backup of every text, project and setting. Import replaces the current config. The shareable link carries the config inside the URL.",
      preview:"Live preview", refresh:"Refresh", copyLink:"Copy site link", share:"Share", copied:"Copied ✓",
      name:"Name", status:"Status", url:"URL", accent:"Accent color", category:"Category",
      short:"Short description", full:"Full description", features:"Highlights (one per line)",
      tech:"Technologies (comma separated)", noteField:"Note (optional)",
      featured:"Featured", hidden:"Hidden", readyLabel:"Project ready?", ready:"Ready", notReady:"Not ready", up:"↑", down:"↓", remove:"Remove",
      confirmRemove:"Remove this project?", confirmReset:"Reset everything to defaults? Your edits on this device will be cleared.",
      imported:"Config imported ✓", importError:"That file is not a valid NG7 config.",
      theme:"Theme", dark:"Dark", light:"Light", stars:"Stars", starBrightness:"Star brightness",
      parallax:"Parallax", glow:"Cursor glow", glass:"Glass intensity",
      reduceMotion:"Reduce motion", sound:"Sound", density:"Star density", meteor:"Meteor frequency",
      heroKicker:"Hero kicker", heroSlogan:"Hero slogan", heroSub:"Hero subtitle", heroCta:"Hero button",
      heroHint:"Hero hint", collectionKicker:"Collection kicker", collectionTitle:"Collection title",
      collectionSub:"Collection subtitle", ecosystemKicker:"Ecosystem kicker",
      ecosystemTitle:"Ecosystem title", ecosystemBody:"Ecosystem text",
      footerLine:"Footer line", footerRights:"Footer rights",
      aboutKicker:"About kicker", aboutTitle:"About title (name)", aboutBody:"About text",
      aboutFact1:"About fact 1", aboutFact2:"About fact 2", aboutFact3:"About fact 3", aboutFact4:"About fact 4",
      screensaver:"Space screensaver",
      lockTitle:"NG7 Admin", createPinSub:"Create your owner PIN for this device (at least 6 characters). You will enter it every time you open Admin here.",
      enterPinSub:"Enter your owner PIN to open Admin.", changePinSub:"Enter your current PIN, then choose a new one.",
      pinLabel:"PIN", confirmPin:"Confirm PIN", currentPin:"Current PIN", newPin:"New PIN",
      unlock:"Unlock", setPinBtn:"Create PIN & open Admin", changePin:"Change PIN", lockBtn:"Lock",
      cancel:"Cancel", wrongPin:"Wrong PIN.", pinTooShort:"PIN must be at least 6 characters.",
      pinMismatch:"PINs do not match.", lockedOut:"Too many attempts. Try again in {s} seconds.",
      pinChanged:"PIN changed ✓",
      lockNote:"Honest note: this is static hosting, so there is no server login. The PIN protects Admin on this device. Edits made on anyone else's device can never change your published site — only publishing to GitHub changes it, and only you (or Muse for you) can do that.",
      forgotPin:"Forgot your PIN? Clearing this site's browser data resets the PIN — but also erases local edits, so export your config regularly. There is no backdoor.",
      bioEnable:"Enable fingerprint / face", bioDisable:"Disable fingerprint / face",
      bioUnlock:"Unlock with fingerprint / face",
      bioOffer:"Fingerprint / face unlock is available — tap to enable it",
      bioEnabled:"Fingerprint / face unlock enabled ✓", bioDisabled:"Fingerprint / face unlock disabled",
      bioUnavailable:"Fingerprint / face is not available here (needs HTTPS and a screen lock on the device). Use your PIN.",
      bioCancelled:"Biometric unlock cancelled — use your PIN.",
      bioFailed:"Biometric unlock failed — use your PIN.",
      pageControl:"Everything", descControl:"Every section, star, space, clock, sound and mode.", sections:"Section visibility", mode:"Experience mode", soundVolume:"Sound volume", behavior:"Star behaviour pace", spaceMode:"Space mode", planetShow:"Planet show (logo tap)", discoveries:"Hidden discoveries", orbStars:"Moving orb stars", clockStars:"Clock ring stars", clockDelay:"Clock delay (seconds)", showSeconds:"Planet show length (seconds)", pageOverview:"Overview", pageProjects:"Projects", pageTexts:"Texts & languages",
      pageAppearance:"Appearance & stars", pageMotion:"Sound & motion", pageSecurity:"Security", pageBackup:"Backup",
      descOverview:"Your site at a glance. Pick a page above to edit one kind of setting.",
      descProjects:"Add, reorder, hide and mark each project ready or not ready.",
      descTexts:"Every site text in English, French and Arabic.",
      descAppearance:"Theme, glass and the star sky defaults.",
      descMotion:"Drop sound, entrance, screensaver and movement.",
      descSecurity:"Owner PIN and fingerprint / face for this device.",
      statProjects:"Projects", statReady:"Ready", statHidden:"Hidden",
      pinRow:"Owner PIN", bioRow:"Fingerprint / face unlock", lockRow:"Lock Admin now",
      intro:"Entrance animation", introIntensity:"Entrance intensity" },
    fr: { adminTitle:"Admin", viewSite:"Voir le site", save:"Enregistrer", saved:"Enregistré ✓ — site mis à jour sur cet appareil",
      note:"Modifiez tout ici. Enregistrer applique instantanément au site principal sur cet appareil/navigateur. Pour rendre les modifications publiques, exportez la configuration et publiez-la (Muse peut le faire pour vous).",
      siteSection:"Site", siteName:"Nom du site", metaDesc:"Méta-description",
      textsSection:"Textes (3 langues)", projectsSection:"Projets", addProject:"＋ Ajouter un projet",
      appearanceSection:"Apparence par défaut", starSection:"Ciel étoilé",
      backup:"Sauvegarde et partage", export:"Exporter la config JSON", import:"Importer la config JSON",
      copyConfig:"Copier le lien de config partageable", reset:"Réinitialiser",
      backupHint:"L’export sauvegarde tous les textes, projets et réglages. L’import remplace la config actuelle. Le lien partageable transporte la config dans l’URL.",
      preview:"Aperçu en direct", refresh:"Actualiser", copyLink:"Copier le lien du site", share:"Partager", copied:"Copié ✓",
      name:"Nom", status:"Statut", url:"URL", accent:"Couleur d’accent", category:"Catégorie",
      short:"Description courte", full:"Description complète", features:"Points forts (un par ligne)",
      tech:"Technologies (séparées par des virgules)", noteField:"Note (facultatif)",
      featured:"À la une", hidden:"Masqué", readyLabel:"Projet prêt ?", ready:"Prêt", notReady:"Pas prêt", up:"↑", down:"↓", remove:"Supprimer",
      confirmRemove:"Supprimer ce projet ?", confirmReset:"Tout réinitialiser ? Vos modifications sur cet appareil seront effacées.",
      imported:"Config importée ✓", importError:"Ce fichier n’est pas une config NG7 valide.",
      theme:"Thème", dark:"Sombre", light:"Clair", stars:"Étoiles", starBrightness:"Luminosité des étoiles",
      parallax:"Parallaxe", glow:"Halo du curseur", glass:"Intensité du verre",
      reduceMotion:"Réduire les mouvements", sound:"Son", density:"Densité des étoiles", meteor:"Fréquence des météores",
      heroKicker:"Sur-titre héros", heroSlogan:"Slogan héros", heroSub:"Sous-titre héros", heroCta:"Bouton héros",
      heroHint:"Indice héros", collectionKicker:"Sur-titre collection", collectionTitle:"Titre collection",
      collectionSub:"Sous-titre collection", ecosystemKicker:"Sur-titre écosystème",
      ecosystemTitle:"Titre écosystème", ecosystemBody:"Texte écosystème",
      footerLine:"Ligne de pied de page", footerRights:"Droits (pied de page)",
      aboutKicker:"Sur-titre à propos", aboutTitle:"Titre à propos (nom)", aboutBody:"Texte à propos",
      aboutFact1:"Fait 1", aboutFact2:"Fait 2", aboutFact3:"Fait 3", aboutFact4:"Fait 4",
      screensaver:"Écran de veille spatial",
      lockTitle:"NG7 Admin", createPinSub:"Créez votre code PIN propriétaire pour cet appareil (au moins 6 caractères). Vous le saisirez à chaque ouverture de l’Admin ici.",
      enterPinSub:"Entrez votre code PIN propriétaire pour ouvrir l’Admin.", changePinSub:"Entrez votre PIN actuel, puis choisissez-en un nouveau.",
      pinLabel:"Code PIN", confirmPin:"Confirmer le PIN", currentPin:"PIN actuel", newPin:"Nouveau PIN",
      unlock:"Déverrouiller", setPinBtn:"Créer le PIN et ouvrir l’Admin", changePin:"Changer le PIN", lockBtn:"Verrouiller",
      cancel:"Annuler", wrongPin:"PIN incorrect.", pinTooShort:"Le PIN doit contenir au moins 6 caractères.",
      pinMismatch:"Les PIN ne correspondent pas.", lockedOut:"Trop de tentatives. Réessayez dans {s} secondes.",
      pinChanged:"PIN modifié ✓",
      lockNote:"Note honnête : hébergement statique, donc pas de connexion serveur. Le PIN protège l’Admin sur cet appareil. Les modifications faites sur l’appareil de quelqu’un d’autre ne peuvent jamais changer votre site publié — seule la publication sur GitHub le change, et vous seul (ou Muse pour vous) pouvez la faire.",
      forgotPin:"PIN oublié ? Effacer les données du site dans le navigateur réinitialise le PIN — mais efface aussi les modifications locales : exportez votre config régulièrement. Il n’y a pas de porte dérobée.",
      bioEnable:"Activer empreinte / visage", bioDisable:"Désactiver empreinte / visage",
      bioUnlock:"Déverrouiller par empreinte / visage",
      bioOffer:"Le déverrouillage par empreinte / visage est disponible — touchez pour l’activer",
      bioEnabled:"Empreinte / visage activé ✓", bioDisabled:"Empreinte / visage désactivé",
      bioUnavailable:"Empreinte / visage indisponible ici (HTTPS et verrouillage d’écran requis). Utilisez votre PIN.",
      bioCancelled:"Déverrouillage biométrique annulé — utilisez votre PIN.",
      bioFailed:"Échec biométrique — utilisez votre PIN.",
      pageControl:"Tout", descControl:"Chaque section, étoile, espace, horloge, son et mode.", sections:"Visibilité des sections", mode:"Mode", soundVolume:"Volume", behavior:"Rythme des étoiles", spaceMode:"Mode espace", planetShow:"Spectacle planètes", discoveries:"Découvertes cachées", orbStars:"Étoiles mobiles", clockStars:"Étoiles horloge", clockDelay:"Délai horloge (s)", showSeconds:"Durée spectacle (s)", pageOverview:"Aperçu", pageProjects:"Projets", pageTexts:"Textes et langues",
      pageAppearance:"Apparence et étoiles", pageMotion:"Son et mouvement", pageSecurity:"Sécurité", pageBackup:"Sauvegarde",
      descOverview:"Votre site en un coup d’œil. Choisissez une page ci-dessus pour un type de réglage.",
      descProjects:"Ajoutez, réordonnez, masquez et marquez chaque projet prêt ou non.",
      descTexts:"Tous les textes du site en anglais, français et arabe.",
      descAppearance:"Thème, verre et ciel étoilé par défaut.",
      descMotion:"Son de goutte, entrée, écran de veille et mouvement.",
      descSecurity:"PIN propriétaire et empreinte / visage pour cet appareil.",
      statProjects:"Projets", statReady:"Prêts", statHidden:"Masqués",
      pinRow:"PIN propriétaire", bioRow:"Empreinte / visage", lockRow:"Verrouiller l’Admin",
      intro:"Animation d’entrée", introIntensity:"Intensité de l’entrée" },
    ar: { adminTitle:"لوحة التحكم", viewSite:"عرض الموقع", save:"حفظ", saved:"تم الحفظ ✓ — تحدّث الموقع على هذا الجهاز",
      note:"عدّل كل شيء هنا. الحفظ يطبق فورًا على الموقع الرئيسي في هذا الجهاز/المتصفح. لجعل التعديلات عامة للجميع، صدّر الإعدادات وانشرها (Muse يقدر يسويها لك).",
      siteSection:"الموقع", siteName:"اسم الموقع", metaDesc:"وصف محركات البحث",
      textsSection:"النصوص (3 لغات)", projectsSection:"المشاريع", addProject:"＋ إضافة مشروع",
      appearanceSection:"المظهر الافتراضي", starSection:"النجوم والشهب",
      backup:"النسخ الاحتياطي والمشاركة", export:"تصدير الإعدادات JSON", import:"استيراد الإعدادات JSON",
      copyConfig:"نسخ رابط إعدادات قابل للمشاركة", reset:"إعادة للافتراضي",
      backupHint:"التصدير يحفظ نسخة من كل النصوص والمشاريع والإعدادات. الاستيراد يستبدل الإعدادات الحالية. رابط المشاركة يحمل الإعدادات داخل الرابط نفسه.",
      preview:"معاينة مباشرة", refresh:"تحديث", copyLink:"نسخ رابط الموقع", share:"مشاركة", copied:"تم النسخ ✓",
      name:"الاسم", status:"الحالة", url:"الرابط", accent:"لون التمييز", category:"التصنيف",
      short:"وصف مختصر", full:"الوصف الكامل", features:"أبرز المزايا (واحدة في كل سطر)",
      tech:"التقنيات (مفصولة بفواصل)", noteField:"ملاحظة (اختياري)",
      featured:"مميز", hidden:"مخفي", readyLabel:"المشروع جاهز؟", ready:"جاهز", notReady:"مو جاهز", up:"↑", down:"↓", remove:"حذف",
      confirmRemove:"حذف هذا المشروع؟", confirmReset:"إعادة كل شيء للافتراضي؟ ستُمسح تعديلاتك على هذا الجهاز.",
      imported:"تم استيراد الإعدادات ✓", importError:"هذا الملف ليس إعدادات NG7 صالحة.",
      theme:"المظهر", dark:"داكن", light:"فاتح", stars:"النجوم", starBrightness:"سطوع النجوم",
      parallax:"حركة العمق", glow:"توهج المؤشر", glass:"قوة الزجاج",
      reduceMotion:"تقليل الحركة", sound:"الصوت", density:"كثافة النجوم", meteor:"تكرار الشهب",
      heroKicker:"نص فوق الشعار", heroSlogan:"الشعار الرئيسي", heroSub:"الوصف تحت الشعار", heroCta:"زر الواجهة",
      heroHint:"تلميح الواجهة", collectionKicker:"عنوان قسم المشاريع الصغير", collectionTitle:"عنوان المشاريع",
      collectionSub:"وصف المشاريع", ecosystemKicker:"عنوان قسم عالم NG7 الصغير",
      ecosystemTitle:"عنوان عالم NG7", ecosystemBody:"نص عالم NG7",
      footerLine:"سطر التذييل", footerRights:"حقوق التذييل",
      aboutKicker:"عنوان قسم عنّي الصغير", aboutTitle:"عنوان عنّي (الاسم)", aboutBody:"نص عنّي",
      aboutFact1:"معلومة 1", aboutFact2:"معلومة 2", aboutFact3:"معلومة 3", aboutFact4:"معلومة 4",
      screensaver:"شاشة التوقف الفضائية",
      lockTitle:"لوحة تحكم NG7", createPinSub:"أنشئ رمز PIN الخاص بك لهذا الجهاز (6 أحرف على الأقل). ستكتبه كل مرة تفتح فيها لوحة التحكم هنا.",
      enterPinSub:"اكتب رمز PIN لفتح لوحة التحكم.", changePinSub:"اكتب رمزك الحالي، ثم اختر رمزًا جديدًا.",
      pinLabel:"رمز PIN", confirmPin:"تأكيد الرمز", currentPin:"الرمز الحالي", newPin:"الرمز الجديد",
      unlock:"فتح القفل", setPinBtn:"إنشاء الرمز وفتح لوحة التحكم", changePin:"تغيير الرمز", lockBtn:"قفل",
      cancel:"إلغاء", wrongPin:"الرمز غير صحيح.", pinTooShort:"الرمز يجب أن يكون 6 أحرف على الأقل.",
      pinMismatch:"الرمزان غير متطابقين.", lockedOut:"محاولات كثيرة. حاول بعد {s} ثانية.",
      pinChanged:"تم تغيير الرمز ✓",
      lockNote:"ملاحظة بصراحة: الاستضافة ثابتة فلا يوجد تسجيل دخول على خادم. الرمز يحمي لوحة التحكم على هذا الجهاز. تعديلات أي شخص آخر على جهازه لا تستطيع أبدًا تغيير موقعك المنشور — النشر على GitHub وحده يغيّره، وأنت فقط (أو Muse نيابة عنك) من يقدر على ذلك.",
      forgotPin:"نسيت الرمز؟ مسح بيانات الموقع من المتصفح يعيد تعيين الرمز — لكنه يمسح أيضًا تعديلاتك المحلية، فصدّر إعداداتك بانتظام. لا يوجد باب خلفي.",
      bioEnable:"تفعيل البصمة/الوجه", bioDisable:"إيقاف البصمة/الوجه",
      bioUnlock:"الفتح بالبصمة/الوجه",
      bioOffer:"فتح القفل بالبصمة/الوجه متاح — اضغط لتفعيله",
      bioEnabled:"تم تفعيل البصمة/الوجه ✓", bioDisabled:"تم إيقاف البصمة/الوجه",
      bioUnavailable:"البصمة/الوجه غير متاحة هنا (تحتاج HTTPS وقفل شاشة على الجهاز). استخدم رمز PIN.",
      bioCancelled:"أُلغي الفتح بالبصمة — استخدم رمز PIN.",
      bioFailed:"فشل الفتح بالبصمة — استخدم رمز PIN.",
      pageControl:"كل شي", descControl:"كل قسم ونجمة وفضاء وساعة وصوت ووضع.", sections:"ظهور الأقسام", mode:"وضع التجربة", soundVolume:"مستوى الصوت", behavior:"سرعة سلوك النجوم", spaceMode:"وضع الفضاء", planetShow:"عرض الكواكب", discoveries:"الاكتشافات المخفية", orbStars:"النجوم المتحركة", clockStars:"نجوم الساعة", clockDelay:"تأخير الساعة (ثواني)", showSeconds:"مدة عرض الكواكب (ثواني)", pageOverview:"الرئيسية", pageProjects:"المشاريع", pageTexts:"النصوص واللغات",
      pageAppearance:"المظهر والنجوم", pageMotion:"الصوت والحركة", pageSecurity:"الأمان", pageBackup:"النسخ الاحتياطي",
      descOverview:"موقعك بنظرة واحدة. اختر صفحة فوق لتعديل نوع واحد من الإعدادات.",
      descProjects:"أضف ورتّب وأخفِ وحدّد كل مشروع جاهز أو مو جاهز.",
      descTexts:"كل نصوص الموقع بالإنجليزية والفرنسية والعربية.",
      descAppearance:"المظهر والزجاج وسماء النجوم الافتراضية.",
      descMotion:"صوت القطرة والدخول وشاشة التوقف والحركة.",
      descSecurity:"رمز PIN والبصمة/الوجه لهذا الجهاز.",
      statProjects:"المشاريع", statReady:"جاهز", statHidden:"مخفي",
      pinRow:"رمز PIN", bioRow:"فتح بالبصمة/الوجه", lockRow:"قفل لوحة التحكم الآن",
      intro:"أنيميشن الدخول", introIntensity:"قوة أنيميشن الدخول" }
  };
  function deepMerge(base, over) {
    if (over === null || over === undefined) return base;
    if (over === "" && typeof base === "string" && base !== "") return base;
    if (Array.isArray(over)) return over.length ? over.slice() : (Array.isArray(base) ? base.slice() : []);
    if (over && typeof over === "object") {
      var out = Array.isArray(base) ? [] : Object.assign({}, base);
      Object.keys(over).forEach(function (k) { if (k === "__proto__" || k === "constructor" || k === "prototype") return; out[k] = deepMerge(base ? base[k] : undefined, over[k]); });
      return out;
    }
    return over === undefined ? base : over;
  }
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    remove: function (k) { try { localStorage.removeItem(k); } catch (e) {} }
  };
  function loadJSON(key) { try { return JSON.parse(store.get(key)); } catch (e) { return null; } }
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  var savedCfg = loadJSON("ng7-config-v1");
  if (!isObj(savedCfg)) savedCfg = {};
  var cfg = deepMerge(window.NG7_DEFAULTS, savedCfg);
  if (!isObj(cfg)) cfg = deepMerge(window.NG7_DEFAULTS, {});
  ["site", "texts", "appearance", "sections", "starfield"].forEach(function (k) {
    if (!isObj(cfg[k])) cfg[k] = Object.assign({}, window.NG7_DEFAULTS[k]);
  });
  if (!Array.isArray(cfg.projects) || !cfg.projects.length)
    cfg.projects = window.NG7_DEFAULTS.projects.slice();
  cfg.projects = cfg.projects.filter(isObj).slice(0, 50);
  if (!cfg.projects.length) cfg.projects = window.NG7_DEFAULTS.projects.slice();
  /* v78 old saved copy resets to the human defaults once; Admin saves
     stamp copyVersion 2 so its text edits then stick everywhere */
  if (!(savedCfg.copyVersion >= 2)) {
    Object.keys(window.NG7_DEFAULTS.texts).forEach(function (k) {
      cfg.texts[k] = Object.assign({}, window.NG7_DEFAULTS.texts[k]);
    });
  }
  /* v118 same collection migration as the site: append missing
     default projects once, keep every Admin edit; the stamp makes
     later deletions stick */
  (function () {
    var seen = {};
    cfg.projects = cfg.projects.filter(function (p) {
      if (!p.id || seen[p.id]) return !!p.id && false;
      seen[p.id] = true; return true;
    });
    if (!(savedCfg.projectsVersion >= 119)) {
      var fresh = savedCfg.projectsVersion >= 118
        ? window.NG7_DEFAULTS.projects.filter(function (dp) {
            return dp.id === "ng7-mind-2"; })
        : window.NG7_DEFAULTS.projects;
      fresh.forEach(function (dp) {
        if (!seen[dp.id]) {
          var copy = JSON.parse(JSON.stringify(dp)), at = -1;
          if (dp.id === "ng7-mind-2") cfg.projects.forEach(function (p, i) {
            if (p.id === "ng7-mind") at = i + 1;
          });
          if (at >= 0) cfg.projects.splice(at, 0, copy);
          else cfg.projects.push(copy);
          seen[dp.id] = true;
        }
      });
      cfg.projects.sort(function (a, b) {
        return (a.id === "ng7-glass" ? 1 : 0) - (b.id === "ng7-glass" ? 1 : 0);
      });
    }
    cfg.projectsVersion = 119;
  })();
  cfg.copyVersion = 2;
  cfg.projects.forEach(function (p) {
    if (typeof p.ready !== "boolean") p.ready = !!(p.url && p.url !== "https://");
  });
  var lang = store.get("ng7-lang");
  if (!A[lang]) { var nav = (navigator.language || "en").slice(0, 2); lang = A[nav] ? nav : "en"; }
  var langAnimTimer = null;
  var PAGES = ["overview","control","projects","texts","appearance","motion","security","backup"]; /* v73 everything page */
  var PAGE_LABEL = { overview:"pageOverview", control:"pageControl", projects:"pageProjects", texts:"pageTexts",
    appearance:"pageAppearance", motion:"pageMotion", security:"pageSecurity", backup:"pageBackup" };
  var currentPage = store.get("ng7-admin-page");
  if (PAGES.indexOf(currentPage) === -1) currentPage = "overview";
  function showPage(page, scroll) {
    if (PAGES.indexOf(page) === -1) page = "overview";
    currentPage = page;
    store.set("ng7-admin-page", page);
    document.querySelectorAll("[data-page]").forEach(function (el) {
      el.hidden = el.getAttribute("data-page") !== page;
    });
    document.querySelectorAll("[data-goto]").forEach(function (b) {
      var on = b.getAttribute("data-goto") === page;
      b.setAttribute("aria-selected", on ? "true" : "false");
      b.classList.toggle("active", on);
    });
    if (scroll) window.scrollTo({ top: 0, behavior: "auto" });
  }
  function moveLangThumbs() {
    document.querySelectorAll(".lang-pill").forEach(function (pill) {
      var thumb = pill.querySelector(".lang-thumb");
      if (!thumb) {
        thumb = document.createElement("span");
        thumb.className = "lang-thumb"; thumb.setAttribute("aria-hidden", "true");
        pill.insertBefore(thumb, pill.firstChild);
        pill.classList.add("has-lang-thumb");
      }
      var active = pill.querySelector('button[aria-pressed="true"]');
      if (!active) return;
      thumb.style.width = active.offsetWidth + "px";
      thumb.style.transform = "translateX(" + active.offsetLeft + "px)";
    });
  }
  function animateLangSwitch() {
    var reduced = (cfg.appearance && cfg.appearance.reduceMotion) ||
      (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
    document.documentElement.classList.toggle("reduce-motion", !!reduced);
    var targets = document.querySelectorAll(
      ".admin-brand, .admin-actions > *:not(.lang-pill), .admin-nav, .admin-note," +
      " #editor .panel, .admin-preview .panel, .lock-card > *:not(.lock-lang)");
    targets.forEach(function (el, i) {
      el.classList.remove("lang-in");
      el.style.setProperty("--lang-i", Math.min(i, 10));
    });
    void document.body.offsetWidth;
    targets.forEach(function (el) { el.classList.add("lang-in"); });
    clearTimeout(langAnimTimer);
    langAnimTimer = setTimeout(function () {
      targets.forEach(function (el) { el.classList.remove("lang-in"); });
    }, reduced ? 260 : 950);
  }
  function a(k) { return A[lang][k] || A.en[k] || k; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return { "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]; }); }
  function getPath(path) { return path.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, cfg); }
  function setPath(path, val) {
    var parts = path.split("."), o = cfg;
    if (parts.some(function (p) {
      return p === "__proto__" || p === "constructor" || p === "prototype";
    })) return;
    for (var i = 0; i < parts.length - 1; i++) { o[parts[i]] = o[parts[i]] || {}; o = o[parts[i]]; }
    o[parts[parts.length - 1]] = val;
  }
  var TEXT_KEYS = Object.keys(window.NG7_DEFAULTS.texts); /* v73 every text */
  var LONG_KEYS = { heroSub:1, ecosystemBody:1, aboutBody:1, principle1Body:1, principle2Body:1, principle3Body:1, showcaseBigBody:1, road1Body:1, road2Body:1, road3Body:1, road4Body:1, faq1A:1, faq2A:1, faq3A:1, faq4A:1 };
  function langFields(path, labelKey, long) {
    return '<div class="field"><label>' + esc(a(labelKey)) + '</label><div class="lang-grid">' +
      LANGS.map(function (l) {
        var val = getPath(path + "." + l) || "";
        var input = long
          ? '<textarea data-bind="' + path + '.' + l + '" dir="' + (l === "ar" ? "rtl" : "ltr") + '">' + esc(val) + '</textarea>'
          : '<input type="text" data-bind="' + path + '.' + l + '" dir="' + (l === "ar" ? "rtl" : "ltr") + '" value="' + esc(val) + '">';
        return '<div><span class="lang-tag">' + LANG_NAME[l] + '</span>' + input + '</div>';
      }).join("") + '</div></div>';
  }
  function switchRow(path, labelKey) {
    var on = !!getPath(path);
    return '<div class="set-row"><label>' + esc(a(labelKey)) + '</label>' +
      '<button type="button" class="switch" role="switch" data-switch="' + path + '" aria-checked="' + on + '"></button></div>';
  }
  function rangeRow(path, labelKey, min, max, step) {
    return '<div class="set-row"><label>' + esc(a(labelKey)) + '</label>' +
      '<input type="range" data-range="' + path + '" min="' + min + '" max="' + max + '" step="' + step +
      '" value="' + esc(getPath(path)) + '"></div>';
  }
  function projectBox(p, i) {
    var base = "projects." + i;
    return '<div class="project-box">' +
      '<div class="row between"><h3>' + esc(p.name || "NG7 // NEW") + '</h3><div class="row">' +
        '<button type="button" class="btn btn-glass small" data-move="-1" data-i="' + i + '" aria-label="up">' + a("up") + '</button>' +
        '<button type="button" class="btn btn-glass small" data-move="1" data-i="' + i + '" aria-label="down">' + a("down") + '</button>' +
        '<button type="button" class="btn btn-glass small danger" data-remove="' + i + '">' + esc(a("remove")) + '</button>' +
      '</div></div>' +
      '<div class="set-row"><label>' + esc(a("readyLabel")) + '</label>' +
        '<div class="seg" role="group" aria-label="' + esc(a("readyLabel")) + '">' +
          '<button type="button" data-ready="' + i + ':true" aria-pressed="' + (p.ready === true) + '">' + esc(a("ready")) + '</button>' +
          '<button type="button" data-ready="' + i + ':false" aria-pressed="' + (p.ready !== true) + '">' + esc(a("notReady")) + '</button>' +
        '</div></div>' +
      '<div class="lang-grid">' +
        '<div class="field"><label>' + esc(a("name")) + '</label><input type="text" data-bind="' + base + '.name" value="' + esc(p.name) + '"></div>' +
        '<div class="field"><label>' + esc(a("status")) + '</label><select data-bind="' + base + '.status">' +
          ["Live","Beta","Active","Coming soon"].map(function (s) {
            return '<option' + (p.status === s ? " selected" : "") + '>' + s + '</option>';
          }).join("") + '</select></div>' +
        '<div class="field"><label>' + esc(a("url")) + '</label><input type="url" dir="ltr" data-bind="' + base + '.url" value="' + esc(p.url) + '"></div>' +
        '<div class="field"><label>' + esc(a("accent")) + '</label><input type="color" data-bind="' + base + '.accent" value="' + esc(/^#[0-9a-f]{6}$/i.test(p.accent||"") && parseInt(p.accent.slice(1),16) ? p.accent : "#e3e6ec") + '"></div>' +
      '</div>' +
      langFields(base + ".category", "category", false) +
      langFields(base + ".short", "short", true) +
      langFields(base + ".full", "full", true) +
      '<div class="field"><label>' + esc(a("features")) + '</label><div class="lang-grid">' +
        LANGS.map(function (l) {
          var val = ((p.features && p.features[l]) || []).join("\n");
          return '<div><span class="lang-tag">' + LANG_NAME[l] + '</span>' +
            '<textarea data-features="' + i + '.' + l + '" dir="' + (l === "ar" ? "rtl" : "ltr") + '">' + esc(val) + '</textarea></div>';
        }).join("") + '</div></div>' +
      '<div class="field"><label>' + esc(a("tech")) + '</label>' +
        '<input type="text" data-tech="' + i + '" value="' + esc((p.tech || []).join(", ")) + '"></div>' +
      langFields(base + ".note", "noteField", false) +
      '<div class="checks">' +
        '<label><input type="checkbox" data-check="' + base + '.featured"' + (p.featured ? " checked" : "") + '>' + esc(a("featured")) + '</label>' +
        '<label><input type="checkbox" data-check="' + base + '.hidden"' + (p.hidden ? " checked" : "") + '>' + esc(a("hidden")) + '</label>' +
      '</div></div>';
  }
  function render() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-a]").forEach(function (el) { el.textContent = a(el.getAttribute("data-a")); });
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false");
    });
    var nav = document.getElementById("adminNav");
    if (nav) nav.innerHTML = PAGES.map(function (pg) {
      return '<button type="button" role="tab" data-goto="' + pg + '">' + esc(a(PAGE_LABEL[pg])) + '</button>';
    }).join("");
    var readyCount = cfg.projects.filter(function (p) { return p.ready && !p.hidden; }).length;
    var hiddenCount = cfg.projects.filter(function (p) { return p.hidden; }).length;
    function pageHead(pg, titleKey) {
      return '<h2>' + esc(a(titleKey)) + '</h2><p class="hint page-desc">' + esc(a("desc" + pg.charAt(0).toUpperCase() + pg.slice(1))) + '</p>';
    }
    var html = "";
    html += '<section class="panel glass" data-page="overview">' + pageHead("overview", "pageOverview") +
      '<div class="stat-grid">' +
        '<div class="stat"><strong>' + cfg.projects.length + '</strong><span>' + esc(a("statProjects")) + '</span></div>' +
        '<div class="stat"><strong>' + readyCount + '</strong><span>' + esc(a("statReady")) + '</span></div>' +
        '<div class="stat"><strong>' + hiddenCount + '</strong><span>' + esc(a("statHidden")) + '</span></div>' +
      '</div>' +
      '<div class="field"><label>' + esc(a("siteName")) + '</label>' +
      '<input type="text" data-bind="site.name" value="' + esc(cfg.site.name) + '"></div>' +
      langFields("site.metaDescription", "metaDesc", true) + '</section>';
    html += '<section class="panel glass" data-page="control">' + pageHead("control", "pageControl") +
      '<h3 class="sub-head">' + esc(a("sections")) + '</h3>' +
      Object.keys(cfg.sections || {}).map(function (k) {
        return switchRow("sections." + k, k);
      }).join("") +
      '<h3 class="sub-head">' + esc(a("pageMotion")) + '</h3>' +
      '<div class="set-row"><label>' + esc(a("mode")) + '</label><div class="seg">' +
        ["calm","dynamic","cinematic"].map(function (m) {
          return '<button type="button" data-mode-val="' + m + '" aria-pressed="' + ((cfg.appearance.mode || "dynamic") === m) + '">' + m + '</button>';
        }).join("") + '</div></div>' +
      switchRow("appearance.spaceMode", "spaceMode") +
      switchRow("appearance.planetShow", "planetShow") +
      switchRow("appearance.discoveries", "discoveries") +
      switchRow("appearance.orbStars", "orbStars") +
      switchRow("appearance.clockStars", "clockStars") +
      rangeRow("appearance.screensaverDelay", "clockDelay", 5, 180, 5) +
      rangeRow("appearance.showSeconds", "showSeconds", 8, 90, 2) +
      rangeRow("appearance.soundVolume", "soundVolume", 0, 1.5, 0.05) +
      rangeRow("appearance.behavior", "behavior", 0.25, 2.5, 0.05) +
      '</section>';
    html += '<section class="panel glass" data-page="texts">' + pageHead("texts", "textsSection") +
      TEXT_KEYS.map(function (k) { return langFields("texts." + k, k, !!LONG_KEYS[k]); }).join("") + '</section>';
    html += '<section class="panel glass" data-page="projects">' + pageHead("projects", "projectsSection") +
      cfg.projects.map(projectBox).join("") +
      '<button type="button" class="btn btn-primary" id="addProject">' + esc(a("addProject")) + '</button></section>';
    html += '<section class="panel glass" data-page="appearance">' + pageHead("appearance", "appearanceSection") +
      '<div class="set-row"><label>' + esc(a("theme")) + '</label><div class="seg" id="themeSeg">' +
        '<button type="button" data-theme-val="dark" aria-pressed="' + (cfg.appearance.theme !== "light") + '">' + esc(a("dark")) + '</button>' +
        '<button type="button" data-theme-val="light" aria-pressed="' + (cfg.appearance.theme === "light") + '">' + esc(a("light")) + '</button>' +
      '</div></div>' +
      switchRow("appearance.stars", "stars") +
      rangeRow("appearance.starBrightness", "starBrightness", 0.3, 1.6, 0.05) +
      rangeRow("appearance.glass", "glass", 0.4, 1.6, 0.05) +
      '<h3 class="sub-head">' + esc(a("starSection")) + '</h3>' +
      rangeRow("starfield.density", "density", 0.3, 2, 0.05) +
      rangeRow("starfield.meteorFrequency", "meteor", 0, 3, 0.1) + '</section>';
    html += '<section class="panel glass" data-page="motion">' + pageHead("motion", "pageMotion") +
      switchRow("appearance.sound", "sound") +
      switchRow("appearance.intro", "intro") +
      rangeRow("appearance.introIntensity", "introIntensity", 0.5, 1.5, 0.05) +
      switchRow("appearance.parallax", "parallax") +
      switchRow("appearance.glow", "glow") +
      switchRow("appearance.reduceMotion", "reduceMotion") +
      switchRow("appearance.screensaver", "screensaver") + '</section>';
    document.getElementById("editor").innerHTML = html;
    bind();
    showPage(currentPage, false);
    moveLangThumbs();
  }
  var previewTimer = null, lastSavedCfg = null;
  function persistCfg() {
    cfg.copyVersion = 2;
    cfg.projectsVersion = 119;
    var text = JSON.stringify(cfg);
    var changed = text !== lastSavedCfg;
    lastSavedCfg = text;
    store.set("ng7-config-v1", text);
    return changed;
  }
  function schedulePreview() {
    clearTimeout(previewTimer);
    previewTimer = setTimeout(function () {
      /* v78 store only: the preview reloads once via the storage event
         (was reloading twice — storage + src — on every edit) */
      persistCfg();
    }, 700);
  }
  function bind() {
    document.querySelectorAll("[data-bind]").forEach(function (el) {
      el.addEventListener("input", function () { setPath(el.getAttribute("data-bind"), el.value); schedulePreview(); });
    });
    document.querySelectorAll("[data-features]").forEach(function (el) {
      el.addEventListener("input", function () {
        var parts = el.getAttribute("data-features").split(".");
        cfg.projects[+parts[0]].features = cfg.projects[+parts[0]].features || {};
        cfg.projects[+parts[0]].features[parts[1]] =
          el.value.split("\n").map(function (s) { return s.trim(); }).filter(Boolean);
        schedulePreview();
      });
    });
    document.querySelectorAll("[data-tech]").forEach(function (el) {
      el.addEventListener("input", function () {
        cfg.projects[+el.getAttribute("data-tech")].tech =
          el.value.split(",").map(function (s) { return s.trim(); }).filter(Boolean);
        schedulePreview();
      });
    });
    document.querySelectorAll("[data-check]").forEach(function (el) {
      el.addEventListener("change", function () { setPath(el.getAttribute("data-check"), el.checked); schedulePreview(); });
    });
    document.querySelectorAll("[data-switch]").forEach(function (el) {
      el.addEventListener("click", function () {
        var path = el.getAttribute("data-switch");
        var val = !getPath(path);
        setPath(path, val);
        el.setAttribute("aria-checked", val ? "true" : "false");
        schedulePreview();
      });
    });
    document.querySelectorAll("[data-number]").forEach(function (el) {
      el.addEventListener("input", function () {
        var v = parseInt(el.value, 10);
        if (isFinite(v)) { setPath(el.getAttribute("data-number"), v); schedulePreview(); }
      });
    });
    document.querySelectorAll("[data-range]").forEach(function (el) {
      el.addEventListener("input", function () {
        setPath(el.getAttribute("data-range"), parseFloat(el.value)); schedulePreview();
      });
    });
    document.querySelectorAll("[data-mode-val]").forEach(function (el) {
      el.addEventListener("click", function () {
        cfg.appearance.mode = el.getAttribute("data-mode-val");
        document.querySelectorAll("[data-mode-val]").forEach(function (b) {
          b.setAttribute("aria-pressed", b === el ? "true" : "false");
        });
        schedulePreview();
      });
    });
    /* v85 theme/ready/move update in place: full render() rebuilt every
       page (hundreds of inputs) and lost scroll+focus on each tap */
    document.querySelectorAll("[data-theme-val]").forEach(function (el) {
      el.addEventListener("click", function () {
        cfg.appearance.theme = el.getAttribute("data-theme-val");
        document.querySelectorAll("[data-theme-val]").forEach(function (b) {
          b.setAttribute("aria-pressed", b === el ? "true" : "false");
        });
        schedulePreview();
      });
    });
    document.querySelectorAll("[data-ready]").forEach(function (el) {
      el.addEventListener("click", function () {
        var parts = el.getAttribute("data-ready").split(":");
        cfg.projects[+parts[0]].ready = parts[1] === "true";
        el.parentNode.querySelectorAll("[data-ready]").forEach(function (b) {
          b.setAttribute("aria-pressed", b === el ? "true" : "false");
        });
        schedulePreview();
      });
    });
    document.querySelectorAll("[data-move]").forEach(function (el) {
      el.addEventListener("click", function () {
        var i = +el.getAttribute("data-i"), j = i + (+el.getAttribute("data-move"));
        if (j < 0 || j >= cfg.projects.length) return;
        var tmp = cfg.projects[i]; cfg.projects[i] = cfg.projects[j]; cfg.projects[j] = tmp;
        var boxes = document.querySelectorAll(".project-box");
        var bi = boxes[i], bj = boxes[j];
        if (bi && bj && bi.parentNode === bj.parentNode) {
          if (j > i) bi.parentNode.insertBefore(bj, bi);
          else bi.parentNode.insertBefore(bi, bj);
          [ [bi, j], [bj, i] ].forEach(function (pair) {
            var box = pair[0], ni = pair[1];
            box.querySelectorAll("[data-i]").forEach(function (n) { n.setAttribute("data-i", ni); });
            box.querySelectorAll("[data-remove]").forEach(function (n) { n.setAttribute("data-remove", ni); });
            box.querySelectorAll("[data-tech]").forEach(function (n) { n.setAttribute("data-tech", ni); });
            box.querySelectorAll("[data-ready]").forEach(function (n) {
              n.setAttribute("data-ready", ni + ":" + n.getAttribute("data-ready").split(":")[1]);
            });
            box.querySelectorAll("[data-features]").forEach(function (n) {
              n.setAttribute("data-features", ni + "." + n.getAttribute("data-features").split(".")[1]);
            });
            box.querySelectorAll("[data-bind],[data-check]").forEach(function (n) {
              ["data-bind", "data-check"].forEach(function (at) {
                var v = n.getAttribute(at);
                if (v && v.indexOf("projects.") === 0)
                  n.setAttribute(at, "projects." + ni + v.slice(v.indexOf(".", 9)));
              });
            });
          });
        } else render();
        schedulePreview();
      });
    });
    document.querySelectorAll("[data-remove]").forEach(function (el) {
      el.addEventListener("click", function () {
        if (!confirm(a("confirmRemove"))) return;
        cfg.projects.splice(+el.getAttribute("data-remove"), 1);
        render(); schedulePreview();
      });
    });
    document.querySelectorAll("[data-goto]").forEach(function (b) {
      b.addEventListener("click", function () { showPage(b.getAttribute("data-goto"), true); });
    });
    var add = document.getElementById("addProject");
    if (add) add.addEventListener("click", function () {
      cfg.projects.push({
        id: "project-" + Date.now(), name: "NG7 // NEW", status: "Coming soon",
        category: { en: "", fr: "", ar: "" }, short: { en: "", fr: "", ar: "" },
        full: { en: "", fr: "", ar: "" }, features: { en: [], fr: [], ar: [] },
        tech: [], url: "", accent: "#e3e6ec", featured: false, hidden: false, ready: false,
        note: { en: "", fr: "", ar: "" }
      });
      render(); schedulePreview();
    });
  }
  var toastEl = document.getElementById("toast"), toastTimer = null;
  function toast(msg, onTap) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    toastEl.onclick = onTap || null;
    toastEl.style.cursor = onTap ? "pointer" : "";
    toastEl.style.pointerEvents = onTap ? "auto" : "";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, onTap ? 9000 : 2600);
  }
  function save(showToast) {
    var changed = persistCfg();
    if (!changed) { /* nothing new for the storage event: refresh manually */
      var f = document.getElementById("preview");
      if (f) f.src = "index.html?t=" + Date.now();
    }
    if (showToast) toast(a("saved"));
  }
  document.getElementById("saveBtn").addEventListener("click", function () { save(true); });
  document.getElementById("refreshPreview").addEventListener("click", function () { save(false); });
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () {
      var next = b.getAttribute("data-lang");
      if (next === lang) return;
      var y = window.scrollY;
      lang = next;
      store.set("ng7-lang", lang);
      render(); drawQR(); animateLangSwitch();
      window.scrollTo(0, y);
      requestAnimationFrame(moveLangThumbs);
    });
  });
  addEventListener("resize", moveLangThumbs);
  document.getElementById("exportBtn").addEventListener("click", function () {
    var blob = new Blob([JSON.stringify(cfg, null, 2)], { type: "application/json" });
    var link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "ng7-config.json";
    link.click();
    setTimeout(function () { URL.revokeObjectURL(link.href); }, 2000);
  });
  document.getElementById("importFile").addEventListener("change", function (e) {
    var file = e.target.files[0];
    if (!file || file.size > 262144) { toast(a("importError")); e.target.value = ""; return; }
    var readText = file.text ? file.text() : new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function () { resolve(String(reader.result || "")); };
      reader.onerror = reject;
      reader.readAsText(file);
    });
    readText.then(function (text) {
      try {
        var parsed = JSON.parse(text);
        if (!parsed || !Array.isArray(parsed.projects) || parsed.projects.length > 50 || !parsed.texts || typeof parsed.texts !== "object") throw new Error("bad");
        cfg = deepMerge(window.NG7_DEFAULTS, parsed);
        cfg.projects = cfg.projects.filter(isObj).slice(0, 50);
        if (!cfg.projects.length) throw new Error("bad");
        if (!(parsed.projectsVersion >= 119)) {
          var seenImp = {};
          cfg.projects.forEach(function (p) { seenImp[p.id] = true; });
          var freshImp = parsed.projectsVersion >= 118
            ? window.NG7_DEFAULTS.projects.filter(function (dp) {
                return dp.id === "ng7-mind-2"; })
            : window.NG7_DEFAULTS.projects;
          freshImp.forEach(function (dp) {
            if (!seenImp[dp.id]) {
              var copy = JSON.parse(JSON.stringify(dp)), at = -1;
              if (dp.id === "ng7-mind-2")
                cfg.projects.forEach(function (p, i) {
                  if (p.id === "ng7-mind") at = i + 1;
                });
              if (at >= 0) cfg.projects.splice(at, 0, copy);
              else cfg.projects.push(copy);
            }
          });
          cfg.projects.sort(function (a, b) {
            return (a.id === "ng7-glass" ? 1 : 0) - (b.id === "ng7-glass" ? 1 : 0);
          });
        }
        cfg.projectsVersion = 119;
        cfg.copyVersion = 2;
        lastSavedCfg = null;
        save(false); render(); toast(a("imported"));
      } catch (err) { toast(a("importError")); }
    }).catch(function () { toast(a("importError")); });
    e.target.value = "";
  });
  document.getElementById("copyConfigBtn").addEventListener("click", function () { copyText(siteURL()); });
  document.getElementById("resetBtn").addEventListener("click", function () {
    if (!confirm(a("confirmReset"))) return;
    store.remove("ng7-config-v1");
    cfg = deepMerge(window.NG7_DEFAULTS, {});
    cfg.copyVersion = 2; cfg.projectsVersion = 119; lastSavedCfg = null;
    render(); save(false);
  });
  function siteURL() { return new URL("index.html", location.href).href; }
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText)
      navigator.clipboard.writeText(text).then(function () { toast(a("copied")); }, function () { toast(text); });
    else toast(text);
  }
  function drawQR() {
    var canvas = document.getElementById("qrCanvas");
    var urlEl = document.getElementById("shareUrl");
    if (!canvas || !window.NG7QR) return;
    var url = siteURL();
    if (urlEl) urlEl.textContent = url;
    var matrix = window.NG7QR.encode(url);
    var ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, canvas.width, canvas.height);
    if (!matrix) return;
    var quiet = 2, n = matrix.length + quiet * 2, cell = canvas.width / n;
    ctx.fillStyle = "#101113";
    for (var y = 0; y < matrix.length; y++)
      for (var x = 0; x < matrix.length; x++)
        if (matrix[y][x]) ctx.fillRect((x + quiet) * cell, (y + quiet) * cell, Math.ceil(cell), Math.ceil(cell));
  }
  document.getElementById("copyLinkBtn").addEventListener("click", function () { copyText(siteURL()); });
  document.getElementById("shareBtn").addEventListener("click", function () {
    if (navigator.share) navigator.share({ title: "NG7", url: siteURL() }).catch(function () {});
    else copyText(siteURL());
  });
  (function backdrop() {
    var c = document.getElementById("stars");
    if (!c) return;
    var ctx = c.getContext("2d");
    var seed = 97, drawnW = 0, drawnH = 0, resizeTimer = 0;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    function draw() {
      /* v78 same seeded sky every redraw; URL-bar height wobble ignored */
      if (Math.abs(innerWidth - drawnW) < 3 && Math.abs(innerHeight - drawnH) < 140 && drawnW) return;
      drawnW = innerWidth; drawnH = innerHeight; seed = 97;
      var dpr = Math.min(devicePixelRatio || 1, 1.5);
      c.width = innerWidth * dpr; c.height = innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      var count = Math.min(220, Math.round(innerWidth * innerHeight / 9000));
      for (var i = 0; i < count; i++) {
        ctx.globalAlpha = 0.25 + rnd() * 0.7;
        ctx.fillStyle = "#e8ecf4";
        ctx.beginPath();
        ctx.arc(rnd() * innerWidth, rnd() * innerHeight,
                0.5 + rnd() * 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    draw();
    addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(draw, 180);
    }, { passive: true });
  })();
  var PIN_KEY = "ng7-admin-pin-v1", LOCK_KEY = "ng7-admin-lockout-v1",
      SESSION_KEY = "ng7-admin-unlocked";
  var started = false, lockMode = "unlock";
  function pinRecord() {
    var rec = loadJSON(PIN_KEY);
    return rec && typeof rec.salt === "string" && typeof rec.hash === "string" &&
      rec.salt && rec.hash ? rec : null;
  }
  function randomSalt() {
    var bytes = new Uint8Array(16);
    if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(bytes);
    else for (var i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
    return Array.prototype.map.call(bytes, function (b) {
      return ("0" + b.toString(16)).slice(-2);
    }).join("");
  }
  function fallbackHash(str) {
    var h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (var round = 0; round < 10000; round++) {
      for (var i = 0; i < str.length; i++) {
        var ch = str.charCodeAt(i);
        h1 = Math.imul(h1 ^ ch, 2654435761);
        h2 = Math.imul(h2 ^ ch, 1597334677);
      }
      h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
      h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    }
    return ("0000000" + (h2 >>> 0).toString(16)).slice(-8) +
           ("0000000" + (h1 >>> 0).toString(16)).slice(-8);
  }
  function hashPin(pin, salt, algo) {
    var input = salt + ":" + pin;
    if (window.crypto && crypto.subtle && window.TextEncoder) {
      var enc = new TextEncoder();
      var finish = function (buf) { return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ("0" + b.toString(16)).slice(-2); }).join(""); };
      if (algo === "sha256") return crypto.subtle.digest("SHA-256", enc.encode(input)).then(function (buf) { return { algo: "sha256", hash: finish(buf) }; });
      return crypto.subtle.importKey("raw", enc.encode(pin), "PBKDF2", false, ["deriveBits"]).then(function (key) {
        return crypto.subtle.deriveBits({ name: "PBKDF2", salt: enc.encode(salt), iterations: 120000, hash: "SHA-256" }, key, 256);
      }).then(function (buf) { return { algo: "pbkdf2", hash: finish(buf) }; })
        .catch(function () { return { algo: "fallback", hash: fallbackHash(input) }; });
    }
    return Promise.resolve({ algo: "fallback", hash: fallbackHash(input) });
  }
  function storePin(pin) {
    var salt = randomSalt();
    return hashPin(pin, salt).then(function (r) {
      store.set(PIN_KEY, JSON.stringify({ salt: salt, algo: r.algo, hash: r.hash }));
    });
  }
  function verifyPin(pin) {
    var rec = pinRecord();
    if (!rec) return Promise.resolve(false);
    if (rec.algo === "fallback")
      return Promise.resolve(fallbackHash(rec.salt + ":" + pin) === rec.hash);
    return hashPin(pin, rec.salt, rec.algo).then(function (r) { var d = r.hash.length ^ rec.hash.length; for (var i = 0; i < r.hash.length && i < rec.hash.length; i++) d |= r.hash.charCodeAt(i) ^ rec.hash.charCodeAt(i); return d === 0; });
  }
  var lockError = document.getElementById("lockError");
  function lockoutState() {
    var st = loadJSON(LOCK_KEY);
    if (!st || typeof st !== "object") return { fails: 0, until: 0 };
    return { fails: Math.max(0, Math.min(50, parseInt(st.fails, 10) || 0)),
             until: Math.max(0, parseFloat(st.until) || 0) };
  }
  function lockRemaining() {
    return Math.max(0, Math.ceil((lockoutState().until - Date.now()) / 1000));
  }
  function registerFail() {
    var st = lockoutState();
    st.fails = (st.fails || 0) + 1;
    if (st.fails >= 5) {
      var secs = Math.min(600, 30 * Math.pow(2, st.fails - 5));
      st.until = Date.now() + secs * 1000;
    }
    store.set(LOCK_KEY, JSON.stringify(st));
    return st;
  }
  function clearFails() { store.remove(LOCK_KEY); }
  function showLock(mode) {
    lockMode = mode;
    document.body.classList.add("locked");
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("#lockScreen [data-a]").forEach(function (el) {
      el.textContent = a(el.getAttribute("data-a"));
    });
    document.querySelectorAll("[data-lock-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-lock-lang") === lang ? "true" : "false");
    });
    var isCreate = mode === "create", isChange = mode === "change";
    document.getElementById("lockSub").textContent =
      a(isCreate ? "createPinSub" : isChange ? "changePinSub" : "enterPinSub");
    document.getElementById("pinCurrentLabel").hidden = !isChange;
    document.getElementById("pinCurrent").hidden = !isChange;
    document.getElementById("pinCurrentLabel").textContent = a("currentPin");
    document.getElementById("pinLabel").textContent = a(isChange ? "newPin" : "pinLabel");
    document.getElementById("pinConfirmLabel").hidden = !(isCreate || isChange);
    document.getElementById("pinConfirm").hidden = !(isCreate || isChange);
    document.getElementById("pinConfirmLabel").textContent = a("confirmPin");
    document.getElementById("lockSubmit").textContent =
      a(isCreate ? "setPinBtn" : isChange ? "changePin" : "unlock");
    var cancel = document.getElementById("lockCancel");
    cancel.hidden = !isChange;
    cancel.textContent = a("cancel");
    ["pinCurrent", "pinInput", "pinConfirm"].forEach(function (id) {
      document.getElementById(id).value = "";
    });
    lockError.textContent = lockRemaining() > 0
      ? a("lockedOut").replace("{s}", lockRemaining()) : "";
    refreshBioUI();
    moveLangThumbs();
    setTimeout(function () {
      document.getElementById(isChange ? "pinCurrent" : "pinInput").focus();
    }, 60);
  }
  function startAdmin() {
    document.body.classList.remove("locked");
    try { sessionStorage.setItem(SESSION_KEY, "1"); } catch (e) {}
    refreshBioUI();
    maybeOfferBiometric();
    if (!started) {
      started = true;
      var f = document.getElementById("preview");
      if (f && !f.getAttribute("src")) f.src = "index.html";
      render();
      drawQR();
    }
  }
  function lockAdmin() {
    try { sessionStorage.removeItem(SESSION_KEY); } catch (e) {}
    showLock(pinRecord() ? "unlock" : "create");
  }
  document.getElementById("lockForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var pin = document.getElementById("pinInput").value;
    var confirmPin = document.getElementById("pinConfirm").value;
    if (lockMode === "create" || lockMode === "change") {
      if (pin.length < 6) { lockError.textContent = a("pinTooShort"); return; }
      if (pin !== confirmPin) { lockError.textContent = a("pinMismatch"); return; }
    }
    if (lockMode === "create") {
      storePin(pin).then(function () { clearFails(); startAdmin(); });
      return;
    }
    if (lockRemaining() > 0) {
      lockError.textContent = a("lockedOut").replace("{s}", lockRemaining());
      return;
    }
    var toVerify = lockMode === "change"
      ? document.getElementById("pinCurrent").value : pin;
    verifyPin(toVerify).then(function (ok) {
      if (!ok) {
        var st = registerFail();
        lockError.textContent = lockRemaining() > 0
          ? a("lockedOut").replace("{s}", lockRemaining())
          : a("wrongPin") + (st.fails >= 3 ? " (" + st.fails + "/5)" : "");
        return;
      }
      clearFails();
      if (lockMode === "change") {
        storePin(pin).then(function () { startAdmin(); toast(a("pinChanged")); });
      } else {
        startAdmin();
      }
    });
  });
  document.getElementById("lockCancel").addEventListener("click", function () {
    if ((function(){try{return sessionStorage.getItem(SESSION_KEY);}catch(e){return null;}})()) startAdmin();
    else showLock(pinRecord() ? "unlock" : "create");
  });
  document.getElementById("lockBtn").addEventListener("click", lockAdmin);
  document.getElementById("changePinBtn").addEventListener("click", function () { showLock("change"); });
  document.querySelectorAll("[data-lock-lang]").forEach(function (b) {
    b.addEventListener("click", function () {
      var next = b.getAttribute("data-lock-lang");
      if (next === lang) return;
      lang = next;
      store.set("ng7-lang", lang);
      showLock(lockMode); animateLangSwitch();
      requestAnimationFrame(moveLangThumbs);
    });
  });
  var BIO_KEY = "ng7-admin-bio-v1";
  var bioAvailableCache = null, bioOffered = false;
  function bioRecord() {
    var rec = loadJSON(BIO_KEY);
    return rec && typeof rec.id === "string" && /^[A-Za-z0-9_-]+$/.test(rec.id) ? rec : null;
  }
  function b64url(buf) {
    var bytes = new Uint8Array(buf), bin = "";
    bytes.forEach(function (b) { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function unb64url(s) {
    var bin = atob(s.replace(/-/g, "+").replace(/_/g, "/"));
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes.buffer;
  }
  function randomBytes(n) {
    var bytes = new Uint8Array(n);
    if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(bytes);
    else for (var i = 0; i < n; i++) bytes[i] = Math.floor(Math.random() * 256);
    return bytes;
  }
  function biometricAvailable() {
    if (bioAvailableCache !== null) return Promise.resolve(bioAvailableCache);
    if (!window.isSecureContext || !window.PublicKeyCredential ||
        !navigator.credentials || !navigator.credentials.create ||
        !PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable) {
      bioAvailableCache = false;
      return Promise.resolve(false);
    }
    return PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()
      .then(function (ok) { bioAvailableCache = !!ok; return bioAvailableCache; })
      .catch(function () { bioAvailableCache = false; return false; });
  }
  function refreshBioUI() {
    var unlockBtn = document.getElementById("bioUnlockBtn");
    var toggleBtn = document.getElementById("bioBtn");
    if (toggleBtn) toggleBtn.textContent = a(bioRecord() ? "bioDisable" : "bioEnable");
    if (!unlockBtn) return;
    unlockBtn.textContent = a("bioUnlock");
    if (!bioRecord() || lockMode !== "unlock") { unlockBtn.hidden = true; return; }
    biometricAvailable().then(function (ok) { unlockBtn.hidden = !ok; });
  }
  function maybeOfferBiometric() {
    if (bioOffered || bioRecord()) return;
    bioOffered = true;
    biometricAvailable().then(function (ok) {
      if (ok && !document.body.classList.contains("locked"))
        toast(a("bioOffer"), enrollBiometric);
    });
  }
  function enrollBiometric() {
    return biometricAvailable().then(function (ok) {
      if (!ok) { toast(a("bioUnavailable")); return false; }
      return navigator.credentials.create({
        publicKey: {
          challenge: randomBytes(32),
          rp: { id: location.hostname, name: "NG7 Admin" },
          user: { id: randomBytes(16), name: "ng7-owner", displayName: "NG7 Owner" },
          pubKeyCredParams: [{ type: "public-key", alg: -7 }, { type: "public-key", alg: -257 }],
          authenticatorSelection: {
            authenticatorAttachment: "platform",
            userVerification: "required",
            residentKey: "preferred"
          },
          timeout: 60000,
          attestation: "none"
        }
      }).then(function (cred) {
        if (!cred || !cred.rawId) throw new Error("no credential");
        var rec = { id: b64url(cred.rawId), pubkey: null, alg: null };
        try {
          var resp = cred.response;
          if (resp && resp.getPublicKey) {
            var pk = resp.getPublicKey();
            if (pk) rec.pubkey = b64url(pk);
          }
          if (resp && resp.getPublicKeyAlgorithm) rec.alg = resp.getPublicKeyAlgorithm();
        } catch (e) {   }
        store.set(BIO_KEY, JSON.stringify(rec));
        refreshBioUI();
        toast(a("bioEnabled"));
        return true;
      }).catch(function (err) {
        toast(err && err.name === "NotAllowedError" ? a("bioCancelled") : a("bioFailed"));
        return false;
      });
    });
  }
  function derToRawSig(der) {
    var bytes = new Uint8Array(der), i = 0;
    if (bytes[i++] !== 0x30) return null;
    i++;
    function readInt() {
      if (bytes[i++] !== 0x02) return null;
      var len = bytes[i++];
      var val = bytes.slice(i, i + len); i += len;
      while (val.length > 32) val = val.slice(1);
      var out = new Uint8Array(32);
      out.set(val, 32 - val.length);
      return out;
    }
    var r = readInt(), s = readInt();
    if (!r || !s) return null;
    var raw = new Uint8Array(64); raw.set(r, 0); raw.set(s, 32);
    return raw.buffer;
  }
  function verifyAssertion(rec, assertion, challenge) {
    if (!assertion || b64url(assertion.rawId) !== rec.id) return Promise.resolve(false);
    var resp = assertion.response;
    if (!resp || !resp.authenticatorData || !resp.clientDataJSON) return Promise.resolve(false);
    var authData = new Uint8Array(resp.authenticatorData);
    if (authData.length < 37 || !(authData[32] & 0x04)) return Promise.resolve(false);
    var clientData;
    try { clientData = JSON.parse(new TextDecoder().decode(resp.clientDataJSON)); }
    catch (e) { return Promise.resolve(false); }
    if (clientData.type !== "webauthn.get" ||
        clientData.challenge !== b64url(challenge)) return Promise.resolve(false);
    if (!rec.pubkey || rec.alg !== -7 || !window.crypto || !crypto.subtle ||
        !resp.signature) return Promise.resolve(true);
    var rawSig = derToRawSig(resp.signature);
    if (!rawSig) return Promise.resolve(false);
    return crypto.subtle.digest("SHA-256", resp.clientDataJSON).then(function (hash) {
      var signed = new Uint8Array(authData.length + 32);
      signed.set(authData, 0); signed.set(new Uint8Array(hash), authData.length);
      return crypto.subtle.importKey("spki", unb64url(rec.pubkey),
        { name: "ECDSA", namedCurve: "P-256" }, false, ["verify"])
        .then(function (key) {
          return crypto.subtle.verify({ name: "ECDSA", hash: "SHA-256" }, key, rawSig, signed);
        });
    }).catch(function () { return false; }); /* v78 fail closed */
  }
  function unlockWithBiometric() {
    var rec = bioRecord();
    if (!rec) return;
    if (lockRemaining() > 0) {
      lockError.textContent = a("lockedOut").replace("{s}", lockRemaining());
      return;
    }
    biometricAvailable().then(function (ok) {
      if (!ok) { lockError.textContent = a("bioUnavailable"); return; }
      var challenge = randomBytes(32);
      navigator.credentials.get({
        publicKey: {
          challenge: challenge,
          rpId: location.hostname,
          allowCredentials: [{ type: "public-key", id: unb64url(rec.id) }],
          userVerification: "required",
          timeout: 60000
        }
      }).then(function (assertion) {
        return verifyAssertion(rec, assertion, challenge);
      }).then(function (verified) {
        if (verified) { clearFails(); startAdmin(); }
        else lockError.textContent = a("bioFailed");
      }).catch(function (err) {
        lockError.textContent =
          err && err.name === "NotAllowedError" ? a("bioCancelled") : a("bioFailed");
      });
    });
  }
  document.getElementById("bioUnlockBtn").addEventListener("click", unlockWithBiometric);
  document.getElementById("bioBtn").addEventListener("click", function () {
    if (bioRecord()) {
      store.remove(BIO_KEY);
      refreshBioUI();
      toast(a("bioDisabled"));
    } else {
      enrollBiometric();
    }
  });
  window.NG7Admin = { showPage: showPage, page: function () { return currentPage; },
    pages: PAGES.slice(), config: function () { return cfg; } };
  var sessionOn = false;
  try { sessionOn = !!sessionStorage.getItem(SESSION_KEY); } catch (e) {}
  if (pinRecord() && sessionOn) startAdmin();
  else showLock(pinRecord() ? "unlock" : "create");
})();
