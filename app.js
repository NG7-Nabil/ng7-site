(function () {
  "use strict";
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
  /* v78 sanitize every saved shape: poisoned/old storage can never crash
     the site — each problem falls back to the shipped default */
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  var savedCfg = loadJSON("ng7-config-v1");
  if (!isObj(savedCfg)) savedCfg = {};
  var CONFIG = deepMerge(window.NG7_DEFAULTS, savedCfg);
  if (!isObj(CONFIG)) CONFIG = deepMerge(window.NG7_DEFAULTS, {});
  ["site", "texts", "appearance", "sections", "starfield"].forEach(function (k) {
    if (!isObj(CONFIG[k])) CONFIG[k] = Object.assign({}, window.NG7_DEFAULTS[k]);
  });
  if (!Array.isArray(CONFIG.projects) || !CONFIG.projects.length)
    CONFIG.projects = window.NG7_DEFAULTS.projects.slice();
  CONFIG.projects = CONFIG.projects.filter(isObj).slice(0, 50);
  if (!CONFIG.projects.length) CONFIG.projects = window.NG7_DEFAULTS.projects.slice();
  CONFIG.projects.forEach(function (p, i) {
    if (typeof p.id !== "string" || !p.id) p.id = "project-" + (i + 1);
    if (typeof p.name !== "string" || !p.name) p.name = "NG7";
    ["category", "short", "full", "note"].forEach(function (k) { if (!isObj(p[k])) p[k] = {}; });
    if (!isObj(p.features)) p.features = {};
    ["en", "fr", "ar"].forEach(function (l) {
      if (!Array.isArray(p.features[l])) p.features[l] = [];
      p.features[l] = p.features[l].filter(function (x) { return typeof x === "string"; }).slice(0, 24);
    });
    if (!Array.isArray(p.tech)) p.tech = [];
    p.tech = p.tech.filter(function (x) { return typeof x === "string"; }).slice(0, 24);
    if (typeof p.url !== "string") p.url = "";
  });
  /* v66 human copy wins over OLD saved configs; v78: once Admin saves
     (copyVersion 2 stamp) its text edits are respected — Admin really
     controls everything, including the hero hint */
  try {
    if (!(savedCfg.copyVersion >= 2)) {
      Object.keys(window.NG7_DEFAULTS.texts).forEach(function (k) {
        CONFIG.texts[k] = Object.assign({}, window.NG7_DEFAULTS.texts[k]);
      });
    }
    CONFIG.appearance.starBrightness = Math.max(
      parseFloat(CONFIG.appearance.starBrightness) || 1, 1.35);
  } catch (e) {}
  /* v78 last-resort recovery: an unexpected error must never leave the
     page locked behind a stuck overlay; canvas GPU resets rebuild */
  var recovering = false;
  function recoverStuckUI() {
    if (recovering) return; recovering = true;
    setTimeout(function () { recovering = false; }, 1000);
    try {
      document.documentElement.classList.remove("detail-lock", "clock-lock");
      document.body.classList.remove("intro-playing", "intro-fade", "intro-phone", "screensaver-on", "clock-gradual");
      var intro = document.getElementById("intro");
      if (intro) intro.classList.remove("active");
      var ss = document.getElementById("screensaver");
      if (ss) ss.setAttribute("aria-hidden", "true");
    } catch (e) {}
  }
  addEventListener("error", recoverStuckUI);
  addEventListener("unhandledrejection", recoverStuckUI);
  document.addEventListener("contextlost", function (e) {
    if (e.target && e.target.tagName === "CANVAS") e.preventDefault();
  }, true);
  document.addEventListener("contextrestored", function () {
    try { dispatchEvent(new Event("resize")); } catch (e) {}
  }, true);
  var UI = {
    en: { navCollection:"Collection", navAbout:"About", navEcosystem:"Ecosystem", home:"Home", menu:"Menu",
      screensaver:"Space screensaver", spaceHint:"Scroll to travel through space",
      offlineNote:"You are offline — this project needs internet to open.",
      updateReady:"A new version of NG7 is ready — tap to update", intro:"Entrance animation",
      appearance:"Appearance", theme:"Theme", dark:"Dark", light:"Light", night:"Night", day:"Day", stars:"Stars",
      parallax:"Parallax", glow:"Cursor glow", glassIntensity:"Glass intensity",
      reduceMotion:"Reduce motion", sound:"Sound", language:"Language", install:"Install app",
      share:"Share", copyLink:"Copy link", copied:"Link copied ✓",
      visit:"Visit website", details:"Details", close:"Close", features:"Highlights",
      technologies:"Technologies", status:"Status", category:"Category",
      live:"Live", beta:"Beta", active:"Active", soon:"Coming soon" },
    fr: { navCollection:"Collection", navAbout:"À propos", navEcosystem:"Écosystème", home:"Accueil", menu:"Menu",
      screensaver:"Écran de veille spatial", spaceHint:"Faites défiler pour voyager",
      offlineNote:"Vous êtes hors ligne — ce projet nécessite Internet.",
      updateReady:"Une nouvelle version de NG7 est prête — touchez pour mettre à jour", intro:"Animation d’entrée",
      appearance:"Apparence", theme:"Thème", dark:"Sombre", light:"Clair", night:"Nuit", day:"Jour", stars:"Étoiles",
      parallax:"Parallaxe", glow:"Halo du curseur", glassIntensity:"Intensité du verre",
      reduceMotion:"Réduire les mouvements", sound:"Son", language:"Langue", install:"Installer l’app",
      share:"Partager", copyLink:"Copier le lien", copied:"Lien copié ✓",
      visit:"Visiter le site", details:"Détails", close:"Fermer", features:"Points forts",
      technologies:"Technologies", status:"Statut", category:"Catégorie",
      live:"En ligne", beta:"Bêta", active:"Actif", soon:"Bientôt" },
    ar: { navCollection:"المشاريع", navAbout:"عنّي", navEcosystem:"عالم NG7", home:"الرئيسية", menu:"القائمة",
      screensaver:"شاشة التوقف الفضائية", spaceHint:"انزل للسفر في الفضاء",
      offlineNote:"أنت بدون اتصال — هذا المشروع يحتاج إنترنت ليفتح.",
      updateReady:"نسخة جديدة من NG7 جاهزة — اضغط للتحديث", intro:"أنيميشن الدخول",
      appearance:"المظهر", theme:"المظهر", dark:"داكن", light:"فاتح", night:"ليل", day:"نهار", stars:"النجوم",
      parallax:"حركة العمق", glow:"توهج المؤشر", glassIntensity:"قوة الزجاج",
      reduceMotion:"تقليل الحركة", sound:"الصوت", language:"اللغة", install:"تثبيت التطبيق",
      share:"مشاركة", copyLink:"نسخ الرابط", copied:"تم نسخ الرابط ✓",
      visit:"زيارة الموقع", details:"التفاصيل", close:"إغلاق", features:"أبرز المزايا",
      technologies:"التقنيات", status:"الحالة", category:"التصنيف",
      live:"مباشر", beta:"تجريبي", active:"نشط", soon:"قريبًا" }
  };
  ["contextmenu", "selectstart", "dragstart"].forEach(function (ev) {
    document.addEventListener(ev, function (e) { e.preventDefault(); }, { passive: false });
  });
  if (window.getSelection) { try { window.getSelection().removeAllRanges(); } catch (err) {} }
  var phoneLight = window.matchMedia("(max-width:760px)");
  /* v105 split: website (Chrome/PWA) keeps full richness; only the
     native app (WebView, flag injected by MainActivity) runs lighter.
     WebView lags Chrome by architecture, so the app sheds work the
     website does not have to. */
  var IS_APP = window.__NG7_APP__ === true || /[?&]ng7app=1(?:&|$)/.test(location.search);
  if (IS_APP) { window.__NG7_APP__ = true;
    if (document.body) document.body.classList.add("ng7-app"); }
  function isPhone() { return phoneLight.matches; }
  function isAppLight() { return IS_APP && phoneLight.matches; }
  /* v109 PHONE TAP — rewritten clean from scratch (Nabil: phone code
     rebuilt). Root cause of dead top buttons, reproduced with real
     touchscreen taps: ONE finger produces BOTH touch and pointer
     streams. v108 stored a single down-id, so pointerdown overwrote
     the touch id, touchend then mismatched and cleared the gesture,
     pointerup found nothing, and touchend preventDefault had already
     killed the fallback click. Every tap died. jsdom synthetic
     single-stream tests passed; a real finger did not.
     Clean design: one gesture object; touch and pointer downs JOIN
     the same gesture (ids collected, never overwrite); the FIRST end
     (touchend or pointerup) decides tap vs drag by distance/time and
     fires once; later ends/clicks of the same gesture are echoes and
     are ignored by timestamp; a click with no gesture (mouse,
     keyboard, assistive tech) still fires. Pressed feedback is
     immediate. Drag/scroll (>16px or >800ms) never fires. */
  function onTap(el, fn) {
    if (!el || el.__ng7Tap) return;
    el.__ng7Tap = true;
    var gesture = null;      /* {x,y,t,ids:{}} one finger, both streams */
    var gestureFiredAt = 0;  /* echo suppression: only gesture->click */
    function press(on) { el.classList.toggle("tap-pressed", !!on); }
    function join(x, y, id) {
      if (!gesture) gesture = { x: x, y: y, t: Date.now(), ids: {} };
      if (id != null) gesture.ids[id] = true;
      press(true);
    }
    function finish(x, y, e) {
      press(false);
      if (!gesture) return; /* echo end of an already-decided gesture */
      var g = gesture; gesture = null;
      var moved = Math.hypot(x - g.x, y - g.y);
      if (moved > 16 || Date.now() - g.t > 800) return; /* scroll/drag */
      gestureFiredAt = Date.now();
      fn(e);
    }
    function cancel() { gesture = null; press(false); }
    el.addEventListener("touchstart", function (e) {
      var t = e.changedTouches && e.changedTouches[0];
      if (t) join(t.clientX, t.clientY, "t" + t.identifier);
    }, { passive: true });
    el.addEventListener("touchend", function (e) {
      var t = e.changedTouches && e.changedTouches[0];
      if (!t) return;
      if (e.cancelable) e.preventDefault(); /* no echo click; v110 no console error when browser owns scroll */
      finish(t.clientX, t.clientY, e);
    }, { passive: false });
    el.addEventListener("touchcancel", cancel, { passive: true });
    el.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "mouse") { press(true); return; }
      join(e.clientX, e.clientY, "p" + e.pointerId);
    }, { passive: true });
    el.addEventListener("pointerup", function (e) {
      if (e.pointerType === "mouse") { press(false); return; }
      finish(e.clientX, e.clientY, e);
    }, { passive: true });
    el.addEventListener("pointercancel", function (e) {
      if (e.pointerType !== "mouse") cancel();
    }, { passive: true });
    el.addEventListener("click", function (e) {
      press(false);
      if (Date.now() - gestureFiredAt < 500) return; /* echo of touch/pointer */
      fn(e); /* real click (mouse/keyboard/spam) always fires */
    });
  }
  function physLeft(el, bar) {
    return el.getBoundingClientRect().left - bar.getBoundingClientRect().left;
  }
  function physCenter(el, bar) { return physLeft(el, bar) + el.offsetWidth / 2; }
  function pillSuppressed(bar) {
    return !!(bar && (bar.dataset.liquidDrag ||
      Date.now() < (parseInt(bar.dataset.liquidSuppress || "0", 10) || 0)));
  }
  function detectLang() {
    var saved = store.get("ng7-lang");
    if (saved && UI[saved]) return saved;
    var nav = (navigator.language || "en").slice(0, 2).toLowerCase();
    return UI[nav] ? nav : "en";
  }
  var lang = detectLang();
  var savedPrefs = loadJSON("ng7-prefs-v1");
  var prefs = deepMerge(CONFIG.appearance, isObj(savedPrefs) ? savedPrefs : {});
  if (!isObj(prefs)) prefs = Object.assign({}, CONFIG.appearance);
  /* v75 clamp every numeric pref: bad saved values can never break the site */
  [["starBrightness",0.3,1.6],["glass",0.4,1.6],["soundVolume",0,1.5],
   ["behavior",0.25,2.5],["screensaverDelay",5,180],["showSeconds",8,90],
   ["introIntensity",0.5,1.5]].forEach(function (r) {
    var v = parseFloat(prefs[r[0]]);
    prefs[r[0]] = isFinite(v) ? Math.max(r[1], Math.min(r[2], v)) : CONFIG.appearance[r[0]];
  });
  if (["calm","dynamic","cinematic"].indexOf(prefs.mode) === -1) prefs.mode = "dynamic";
  if (prefs.theme !== "light") prefs.theme = "dark";
  if (matchMedia("(prefers-reduced-motion: reduce)").matches && !isObj(savedPrefs))
    prefs.reduceMotion = true;
  var langAnimTimer = null;

  /* v113 glass fix + smoothness: droplet below labels (no doubling),
     gentler rim-only displacement, one filter pass (no saturate chain),
     governor sheds every backdrop pass at lowest quality.
     v112 NG7 glass touch (Nabil reference video): real lens refraction.
     Research: SVG feDisplacementMap in backdrop-filter is the only web
     route that bends backdrop pixels (blur only smears); Chromium-only
     (POCO Chrome/WebView yes), Safari/Firefox get graceful blur+saturate
     fallback via CSS. Map is baked once per element size (rounded-rect
     SDF, neutral flat centre, strongest bend at rim, sampling toward
     centre = magnification), regenerated only on resize — no per-frame
     JS, no animated blur radius. Few chrome elements only (floating
     pills + indicators), never content cards, to protect 120Hz. */
  var NG7Glass = (function () {
    var ua = navigator.userAgent || "";
    var chromium = /Chrome\/|Chromium\/|Edg\//.test(ua) && !/Firefox\//.test(ua);
    var weak = (navigator.deviceMemory && navigator.deviceMemory <= 2);
    var svg = null, seq = 0;
    function defs() {
      if (svg) return svg;
      svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("width", "0"); svg.setAttribute("height", "0");
      svg.setAttribute("aria-hidden", "true");
      svg.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
      svg.innerHTML = "<defs></defs>";
      document.body.appendChild(svg);
      return svg;
    }
    function sdf(x, y, w, h, r) {
      var qx = Math.abs(x - w / 2) - (w / 2 - r);
      var qy = Math.abs(y - h / 2) - (h / 2 - r);
      var ax = Math.max(qx, 0), ay = Math.max(qy, 0);
      return Math.sqrt(ax * ax + ay * ay) + Math.min(Math.max(qx, qy), 0) - r;
    }
    function mapURL(w, h) {
      var mw = Math.max(24, Math.min(256, Math.round(w)));
      var mh = Math.max(16, Math.min(128, Math.round(h * mw / w)));
      var c = document.createElement("canvas"); c.width = mw; c.height = mh;
      var ctx = c.getContext("2d"); if (!ctx) return "";
      var img = ctx.createImageData(mw, mh), d = img.data;
      var r = Math.min(mh / 2, mw / 2);
      var bezel = Math.max(3, Math.min(mh * 0.24, 14 * mh / Math.max(h, 1)));
      for (var y = 0; y < mh; y++) for (var x = 0; x < mw; x++) {
        var dist = -sdf(x + .5, y + .5, mw, mh, r); /* inside depth */
        var i = (y * mw + x) * 4, R = 128, G = 128;
        if (dist < bezel) {
          var t = 1 - Math.max(dist, 0) / bezel;
          var f = t * t * t; /* rim-only falloff: flat clear centre */
          var e = 1.5;
          var gx = sdf(x + e, y, mw, mh, r) - sdf(x - e, y, mw, mh, r);
          var gy = sdf(x, y + e, mw, mh, r) - sdf(x, y - e, mw, mh, r);
          var gl = Math.sqrt(gx * gx + gy * gy) || 1;
          /* sample toward centre along inward normal: magnification */
          R = 128 - (gx / gl) * f * 68;
          G = 128 - (gy / gl) * f * 68;
        }
        d[i] = R; d[i + 1] = G; d[i + 2] = 128; d[i + 3] = 255;
      }
      ctx.putImageData(img, 0, 0);
      return c.toDataURL("image/png");
    }
    function apply(el, scale) {
      if (!el || !chromium || weak) return false;
      var w = el.offsetWidth, h = el.offsetHeight;
      if (w < 24 || h < 16) return false;
      var key = Math.round(w) + "x" + Math.round(h);
      if (el.dataset.ng7Glass === key) return true;
      var url = mapURL(w, h); if (!url) return false;
      var id = el.dataset.ng7GlassId;
      if (!id) { id = "ng7g" + (++seq); el.dataset.ng7GlassId = id; }
      var old = document.getElementById(id); if (old) old.remove();
      var f = document.createElementNS("http://www.w3.org/2000/svg", "filter");
      f.setAttribute("id", id);
      f.setAttribute("x", "-8%"); f.setAttribute("y", "-8%");
      f.setAttribute("width", "116%"); f.setAttribute("height", "116%");
      f.setAttribute("color-interpolation-filters", "sRGB");
      f.innerHTML = '<feImage href="' + url + '" x="0" y="0" width="100%" height="100%" preserveAspectRatio="none" result="map"/>' +
        '<feDisplacementMap in="SourceGraphic" in2="map" scale="' + scale +
        '" xChannelSelector="R" yChannelSelector="G"/>';
      defs().querySelector("defs").appendChild(f);
      var val = "url(#" + id + ")"; /* displacement alone: one pass, no saturate/blur chain */
      el.style.setProperty("backdrop-filter", val, "important");
      el.style.setProperty("-webkit-backdrop-filter", val, "important");
      el.classList.add("ng7-refract");
      el.dataset.ng7Glass = key;
      return true;
    }
    function refresh() {
      var app = isAppLight();
      apply(document.querySelector(".brand-glass"), app ? 5 : 7);
      apply(document.querySelector(".theme-pill"), app ? 5 : 7);
      apply(document.querySelector(".lang-pill"), app ? 5 : 7);
      apply(document.getElementById("dock"), app ? 6 : 8);
      apply(document.getElementById("dockPill"), app ? 8 : 10);
      document.querySelectorAll(".menu-thumb").forEach(function (t) {
        apply(t, app ? 8 : 10);
      });
    }
    /* frame governor shed: at lowest quality drop EVERY backdrop
       refraction pass (containers + indicators) to cheap CSS blur;
       backdrop readback repeats per scroll frame, so fewer = smoother */
    var shed = false;
    setInterval(function () {
      var q = window.NG7Sky && NG7Sky.quality ? NG7Sky.quality() : 0;
      if (q >= 3 && !shed) {
        shed = true;
        [".brand-glass", ".theme-pill", ".lang-pill", "#dock", "#dockPill", ".menu-thumb"].forEach(function (sel) {
        document.querySelectorAll(sel).forEach(function (el) {
          el.style.removeProperty("backdrop-filter");
          el.style.removeProperty("-webkit-backdrop-filter");
          delete el.dataset.ng7Glass;
        });
        });
      } else if (q < 3 && shed) { shed = false; refresh(); }
    }, 2000);
    var rt = 0;
    addEventListener("resize", function () {
      clearTimeout(rt); rt = setTimeout(refresh, 180);
    }, { passive: true });
    return { apply: apply, refresh: refresh, supported: chromium && !weak };
  })();
  window.NG7Glass = NG7Glass;
  function moveLangThumbs() {
    document.querySelectorAll(".lang-pill,.theme-pill").forEach(function (pill) {
      if (pillSuppressed(pill)) return;
      var thumb = pill.querySelector(".menu-thumb");
      if (!thumb) {
        thumb = document.createElement("span");
        thumb.className = "menu-thumb"; thumb.setAttribute("aria-hidden", "true");
        pill.insertBefore(thumb, pill.firstChild);
        pill.classList.add("has-menu-thumb");
      }
      var active = pill.querySelector('button[aria-pressed="true"]');
      if (!active) return;
      var w = active.offsetWidth + "px";
      var tr = "translateX(" + physLeft(active, pill) + "px)";
      if (thumb.style.width === w &&
          (thumb.style.transform === tr || thumb.style.transform === tr + " scale(1,1)")) return;
      thumb.style.width = w;
      thumb.style.left = "0";
      thumb.style.transform = tr;
      NG7Glass.apply(thumb, isAppLight() ? 14 : 18);
    });
  }
  function animateLangSwitch() {
    if (isPhone()) { /* v110 harmony: indicator glide, RTL flip and
       content share one 420ms timeline; no 90-node stagger repaint */
      document.documentElement.classList.remove("lang-harmony");
      void document.documentElement.offsetWidth;
      document.documentElement.classList.add("lang-harmony");
      clearTimeout(langAnimTimer);
      langAnimTimer = setTimeout(function () {
        document.documentElement.classList.remove("lang-harmony");
      }, 460);
      return;
    }
    var targets = document.querySelectorAll(
      ".hero > *:not(.orbit), .section-head, .card, .about, .eco, footer > *," +
      " .topbar nav a, .dock-bar > a, .dock-bar > button, .dock-panel h4, .dock-panel .set-row");
    targets.forEach(function (el, i) {
      el.classList.remove("lang-in");
      el.style.setProperty("--lang-i", Math.min(i, 10));
    });
    void document.body.offsetWidth;
    targets.forEach(function (el) { el.classList.add("lang-in"); });
    clearTimeout(langAnimTimer);
    langAnimTimer = setTimeout(function () {
      targets.forEach(function (el) { el.classList.remove("lang-in"); });
    }, prefs.reduceMotion ? 260 : 950);
  }
  function t(obj) { return (obj && (obj[lang] || obj.en)) || ""; }
  function ui(key) { return UI[lang][key] || UI.en[key] || key; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return { "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]; }); }
  function safeUrl(u) {
    var s = String(u || "").trim();
    if (!/^https?:\/\/[^\s\\]+$/i.test(s) || /[\u0000-\u001f\u007f]/.test(s)) return "";
    try { var x = new URL(s); return (x.protocol === "https:" || x.protocol === "http:") && !x.username && !x.password ? x.href : ""; }
    catch (e) { return ""; }
  }
  function statusLabel(s) {
    var k = String(s || "").toLowerCase();
    return ui(k === "live" ? "live" : k === "beta" ? "beta" : k === "active" ? "active" : "soon") || s;
  }
  function isReady(p) {
    if (typeof p.ready === "boolean") return p.ready;
    return !!(p.url && p.url !== "https://");
  }
  function accent(p) {
    var a = String((p && p.accent) || "#e3e6ec").trim();
    var m = a.match(/^#([0-9a-f]{6})$/i);
    if (!m) return "#e3e6ec";
    var n = parseInt(m[1], 16), r = n >> 16 & 255, g = n >> 8 & 255, b = n & 255;
    if (Math.max(r, g, b) - Math.min(r, g, b) > 26) return "#e3e6ec";
    return "#" + m[1].toLowerCase();
  }
  function projectChip(p) { return isReady(p) ? statusLabel(p.status) : ui("soon"); }
  var cardsEl = document.getElementById("cards");
  var ecoEl = document.getElementById("ecoList");
  /* v85 static DOM lists cached once: render() runs on every language
     switch and must not re-query the whole page each time */
  var textEls = document.querySelectorAll("[data-text]");
  var uiEls = document.querySelectorAll("[data-ui]");
  var langBtns = document.querySelectorAll("[data-lang]");
  var metaDescEl = document.querySelector('meta[name="description"]');
  function visibleProjects() { return CONFIG.projects.filter(function (p) { return !p.hidden; }); }
  function render() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.body.classList.toggle("rtl", lang === "ar");
    document.title = CONFIG.site.name + " — " + t(CONFIG.texts.heroSlogan);
    if (metaDescEl) metaDescEl.setAttribute("content", t(CONFIG.site.metaDescription));
    /* v94 write only what changed: re-setting dir+text on ~90 nodes
       every render forced style/layout churn on language switch */
    textEls.forEach(function (el) {
      var v = t(CONFIG.texts[el.getAttribute("data-text")]);
      if (el.textContent !== v) el.textContent = v;
      if (el.getAttribute("dir") !== "auto") el.setAttribute("dir", "auto");
    });
    uiEls.forEach(function (el) {
      var v = ui(el.getAttribute("data-ui"));
      if (el.textContent !== v) el.textContent = v;
      if (el.getAttribute("dir") !== "auto") el.setAttribute("dir", "auto");
    });
    langBtns.forEach(function (b) {
      var v = b.getAttribute("data-lang") === lang ? "true" : "false";
      if (b.getAttribute("aria-pressed") !== v) b.setAttribute("aria-pressed", v);
    });
    var vis = visibleProjects(); /* v85 one pass, safeUrl once per project */
    var visUrl = vis.map(function (p) { return safeUrl(p.url); });
    cardsEl.innerHTML = vis.map(function (p, i) {
      return '<article class="card glass proj-' + esc(String(p.id).replace(/[^a-z0-9-]/gi, '')) + '" data-card="' + esc(p.id) + '" style="--accent:' + esc(accent(p)) + '">' +
        '<div class="card-top"><span class="card-num">NG7 / 0' + (i + 1) + '</span>' +
        '<span class="chip"><i></i>' + esc(projectChip(p)) + '</span></div>' +
        '<div class="card-mid"><h3>' + esc(p.name) + '</h3>' +
        '<p>' + esc(t(p.short)) + '</p>' +
        (t(p.note) ? '<p class="note">' + esc(t(p.note)) + '</p>' : '') + '</div>' +
        '<div class="card-foot"><div class="card-meta"><span class="cat">' + esc(t(p.category)) + '</span>' +
        '<span class="card-status">' + esc(projectChip(p)) + '</span></div>' +
        '<button type="button" class="card-arrow" data-detail="' + esc(p.id) + '" aria-label="' + esc(ui("details")) + '">↗</button></div>' +
        '<div class="card-actions">' +
          (isReady(p) && visUrl[i]
            ? '<a class="btn btn-primary" href="' + esc(visUrl[i]) + '" target="_blank" rel="noopener">' + esc(ui("visit")) + ' ↗</a>'
            : '<span class="btn btn-primary btn-disabled" aria-disabled="true">' + esc(ui("soon")) + '</span>') +
          '<button type="button" class="btn btn-glass" data-detail="' + esc(p.id) + '">' + esc(ui("details")) + '</button>' +
        '</div></article>';
    }).join("");
    ecoEl.innerHTML = vis.map(function (p, i) {
      var inner = '<span class="eco-dot" aria-hidden="true">•</span><span class="eco-num">0' + (i + 1) + '</span>' +
        '<span class="eco-name">' + esc(p.name) + '</span>' +
        '<span class="eco-state">' + esc(projectChip(p)) + '</span><span class="eco-arrow" aria-hidden="true">↗</span>';
      return isReady(p) && visUrl[i]
        ? '<a class="eco-row" href="' + esc(visUrl[i]) + '" target="_blank" rel="noopener">' + inner + '</a>'
        : '<span class="eco-row eco-soon">' + inner + '</span>';
    }).join("");
    cardsEl.querySelectorAll("[data-detail]").forEach(function (b) {
      onTap(b, function (e) {
        e.stopPropagation();
        toggleCard(b.closest(".card"));
      });
    });
    cardsEl.querySelectorAll(".card").forEach(function (card) {
      onTap(card, function (e) {
        if (e.target.closest("a")) return;
        if (e.target.closest("button") && !e.target.closest("[data-detail]")) return;
        if (e.target.closest("[data-detail]")) return;
        toggleCard(card);
      });
    });
    expandedCard = null; if (expandTimer) { clearTimeout(expandTimer); expandTimer = null; }
    /* v85 re-render (language switch) while a detail is open used to
       leave detailState="open" and the sky paused forever */
    stopDetailAnim(); detailState = "closed"; detailProgress = 0;
    if (flipSource) { flipSource.classList.remove("detail-source"); flipSource.style.opacity = ""; flipSource = null; }
    modalBack.classList.remove("open","flip-done"); document.documentElement.classList.remove("detail-lock"); modalBack.setAttribute("aria-hidden","true");
    setSkyPaused(false);
    if (typeof initCinematic === "function") initCinematic();
    splitSlogan();
    moveLangThumbs();
  }
  function splitSlogan() {
    var el = document.querySelector(".hero-slogan");
    if (!el) return;
    var words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map(function (w, i) {
      return '<span class="slogan-word" style="--i:' + i + '">' + esc(w) + '</span>';
    }).join(" ");
  }
  var expandedCard = null, expandTimer = null, expandScrollY = 0;
  var EXPAND_MS = 10000;
  function closeCard(restore) {
    if (!expandedCard && !modalBack.classList.contains("open")) return;
    expandedCard = null;
    if (expandTimer) { clearTimeout(expandTimer); expandTimer = null; }
    closeDetail();
  }
  function openCard(card) {
    if (!card) return;
    if (expandedCard && expandedCard !== card) closeCard(false);
    expandedCard = card;
    expandScrollY = window.scrollY;
    openDetail(card.getAttribute("data-card"), card);
    if (expandTimer) clearTimeout(expandTimer);
    expandTimer = setTimeout(function () { closeCard(true); }, EXPAND_MS);
  }
  function toggleCard(card) {
    if (!card) return;
    if (expandedCard === card) closeCard(true); else openCard(card);
  }
  var modalBack = document.getElementById("modalBack");
  var modalBody = document.getElementById("modalBody");
  var modalEl = modalBack.querySelector(".modal");
  var flipSource = null;
  var detailState = "closed", detailEnd = null, detailStart = null;
  var DETAIL_EASE = "cubic-bezier(.32,.72,0,1)";
  var DETAIL_OPEN_MS = 580, DETAIL_CLOSE_MS = 620; /* v105 closing especially smooth */ /* v68 silky open/close */ /* v66 smoother card detail, direct no rebound */
  var detailProgress = 0, detailRaf = 0, detailAnim = null;
  function detailEase(x) {
    if (x <= 0) return 0; if (x >= 1) return 1;
    var t = x, i, cx, d;
    for (i = 0; i < 5; i++) {
      cx = 3 * (1 - t) * (1 - t) * t * .32 + 3 * (1 - t) * t * t * 0 + t * t * t;
      d = 3 * (1 - t) * (1 - t) * .32 + 6 * (1 - t) * t * (0 - .32) + 3 * t * t * (1 - 0);
      if (Math.abs(cx - x) < 1e-4 || !d) break;
      t -= (cx - x) / d;
    }
    var y = 3 * (1 - t) * (1 - t) * t * .72 + 3 * (1 - t) * t * t * 1 + t * t * t;
    return y; /* v105 pure direct ease: no velocity kink mid-close, no rebound */
  }
  function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function setSkyPaused(on) {
    if (typeof Sky !== "undefined" && Sky && Sky.setPaused) Sky.setPaused(on);
  }
  function detailDebug() {
    if (window.NG7) window.NG7.detailDebug = { start: detailStart, end: detailEnd,
      state: detailState, openMs: DETAIL_OPEN_MS, closeMs: DETAIL_CLOSE_MS,
      easing: DETAIL_EASE, progress: detailProgress,
      starPaused: (typeof Sky !== "undefined" && Sky && Sky.isPaused) ? Sky.isPaused() : null };
  }
  function clampRect(r) {
    var vw = innerWidth || 400, vh = innerHeight || 800;
    var left = Math.max(0, Math.min(r.left, vw - 40));
    var top = Math.max(0, Math.min(r.top, vh - 40));
    var right = Math.max(left + 40, Math.min(r.left + r.width, vw));
    var bottom = Math.max(top + 40, Math.min(r.top + r.height, vh));
    return { left: left, top: top, width: right - left, height: bottom - top };
  }
  function endRect() {
    var vw = innerWidth || 400, vh = innerHeight || 800;
    var w = Math.min(680, vw - 32);
    modalEl.style.width = w + "px"; modalEl.style.height = "auto";
    modalEl.style.maxHeight = Math.round(vh * .88) + "px";
    var h = Math.min(modalEl.scrollHeight || modalEl.offsetHeight || 320, vh * .88);
    return { left: (vw - w) / 2, top: Math.max(16, (vh - h) / 2), width: w, height: h };
  }
  function placeModal(r) {
    modalEl.style.left = r.left + "px"; modalEl.style.top = r.top + "px";
    modalEl.style.width = r.width + "px"; modalEl.style.height = r.height + "px";
  }
  function applyDetail(p) {
    detailProgress = p;
    if (detailStart && detailEnd) {
      var dx = (detailStart.left - detailEnd.left) * (1 - p);
      var dy = (detailStart.top - detailEnd.top) * (1 - p);
      var sx = detailStart.width / detailEnd.width;
      var sy = detailStart.height / detailEnd.height;
      modalEl.style.transform = "translate3d(" + dx.toFixed(2) + "px," + dy.toFixed(2) + "px,0) scale(" +
        (sx + (1 - sx) * p) + "," + (sy + (1 - sy) * p) + ")";
      /* v68 no border-radius paint during flight */
    }
    modalBack.style.backgroundColor = "rgba(0,0,0," + (.78 * p * p * (3 - 2 * p)).toFixed(3) + ")";
    var body = clamp01((p - .30) / .62); body = body * body * (3 - 2 * body); /* gradual content fade */
    modalBody.style.opacity = body.toFixed(3);
    modalBody.style.transform = "translate3d(0," + ((1 - body) * 14).toFixed(1) + "px,0)";
    if (flipSource) flipSource.style.opacity = p < .38 ? ((.38 - p) / .38).toFixed(3) : "0"; /* v68 source melts back gradually */
    /* v105 modal melts into the source card at the end of closing
       (and out of it at open start): no hard swap, no foggy scaled text */
    modalEl.style.opacity = p < .2 ? (.3 + .7 * (p / .2)).toFixed(3) : "1";
    /* v85 no debug object allocation per animation frame */
  }
  function stopDetailAnim() {
    if (detailRaf) { cancelAnimationFrame(detailRaf); detailRaf = 0; }
    detailAnim = null;
  }
  function animateDetail(to, fullMs, done) {
    stopDetailAnim();
    var from = detailProgress, dist = Math.abs(to - from);
    if (!dist || prefs.reduceMotion || !window.requestAnimationFrame) {
      applyDetail(to); if (done) done(); return;
    }
    detailAnim = { from: from, to: to, start: null,
      dur: Math.max(60, fullMs * dist), done: done };
    var step = function (ts) {
      if (!detailAnim) return;
      if (detailAnim.start === null) detailAnim.start = ts;
      var x = clamp01((ts - detailAnim.start) / detailAnim.dur);
      applyDetail(detailAnim.from + (detailAnim.to - detailAnim.from) * detailEase(x));
      if (x < 1) { detailRaf = requestAnimationFrame(step); return; }
      var cb = detailAnim.done; stopDetailAnim();
      if (cb) cb();
    };
    detailRaf = requestAnimationFrame(step);
  }
  function openDetail(id, sourceEl) {
    var p = CONFIG.projects.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    if ((detailState === "closing" || detailState === "opening") &&
        flipSource === sourceEl && detailStart && detailEnd) {
      detailState = "opening"; modalEl.classList.add("animating");
      animateDetail(1, DETAIL_OPEN_MS, function () {
        detailState = "open"; modalEl.classList.remove("animating");
        modalBack.classList.add("flip-done"); detailDebug();
      });
      return;
    }
    var feats = (p.features && (p.features[lang] || p.features.en)) || [];
    modalBody.innerHTML =
      '<span class="chip" style="--accent:' + esc(accent(p)) + '"><i></i>' + esc(projectChip(p)) + '</span>' +
      '<h3 id="modalTitle">' + esc(p.name) + '</h3>' +
      '<div class="cat" style="color:' + esc(accent(p)) + ';font-weight:700;letter-spacing:.12em;text-transform:uppercase;font-size:13px">' + esc(t(p.category)) + '</div>' +
      '<p class="full">' + esc(t(p.full) || t(p.short)) + '</p>' +
      (feats.length ? '<h4>' + esc(ui("features")) + '</h4><ul>' +
        feats.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join("") + '</ul>' : '') +
      '<div class="meta">' +
        (p.tech || []).map(function (x) { return '<span class="chip">' + esc(x) + '</span>'; }).join("") +
      '</div>' +
      (t(p.note) ? '<p class="note">' + esc(t(p.note)) + '</p>' : '') +
      (isReady(p) && safeUrl(p.url)
        ? '<a class="btn btn-primary" href="' + esc(safeUrl(p.url)) + '" target="_blank" rel="noopener">' + esc(ui("visit")) + ' ↗</a>'
        : '<span class="btn btn-primary btn-disabled" aria-disabled="true">' + esc(ui("soon")) + '</span>');
    stopDetailAnim();
    if (flipSource && flipSource !== sourceEl) flipSource.style.opacity = "";
    flipSource = sourceEl || null;
    var raw = flipSource && flipSource.getBoundingClientRect ? flipSource.getBoundingClientRect() : null;
    detailStart = raw && raw.width > 4 ? clampRect(raw) : null;
    document.documentElement.classList.add("detail-lock");
    modalBack.classList.add("open");
    modalBack.classList.remove("flip-done");
    modalBack.setAttribute("aria-hidden", "false");
    blip("open");
    detailEnd = endRect(); placeModal(detailEnd);
    setSkyPaused(true);
    if (flipSource) flipSource.classList.add("detail-source");
    if (detailStart && !prefs.reduceMotion) {
      detailState = "opening";
      modalEl.classList.add("animating");
      modalEl.style.willChange = "transform";
      applyDetail(0);
      animateDetail(1, DETAIL_OPEN_MS, function () {
        detailState = "open";
        modalEl.style.willChange = ""; modalEl.classList.remove("animating");
        modalBack.classList.add("flip-done"); detailDebug();
      });
    } else {
      detailState = "open"; applyDetail(1);
      modalEl.classList.remove("animating"); modalBack.classList.add("flip-done");
    }
    detailDebug();
    try { document.getElementById("modalClose").focus({ preventScroll: true }); } catch (e) {}
  }
  function closeDetail() {
    if (!modalBack.classList.contains("open") || detailState === "closing" ||
        detailState === "closed") return;
    detailState = "closing";
    modalBack.classList.remove("flip-done");
    var finish = function () {
      stopDetailAnim();
      applyDetail(0);
      modalBack.classList.remove("open", "flip-done");
      modalBack.setAttribute("aria-hidden", "true");
      document.documentElement.classList.remove("detail-lock");
      if (flipSource) { flipSource.classList.remove("detail-source"); flipSource.style.opacity = ""; }
      modalEl.style.cssText = ""; modalEl.style.opacity = ""; modalBody.style.opacity = ""; modalBody.style.transform = "";
      modalBack.style.backgroundColor = "";
      var backTo = flipSource;
      flipSource = null; detailState = "closed"; detailProgress = 0;
      /* v78 focus returns to the card that opened the detail */
      if (backTo && backTo.isConnected) {
        var btn = backTo.querySelector("[data-detail]") || backTo;
        try { btn.focus({ preventScroll: true }); } catch (e) {}
      }
      modalEl.classList.remove("animating");
      setSkyPaused(false); detailDebug();
    };
    if (detailStart && detailEnd && !prefs.reduceMotion) {
      modalEl.style.willChange = "transform"; modalEl.classList.add("animating");
      animateDetail(0, DETAIL_CLOSE_MS, function () {
        modalEl.style.willChange = ""; finish();
      });
    } else finish();
  }
  addEventListener("resize", function () {
    /* v85 resize/rotate mid-flight too: recompute both rects and keep
       the current progress, instead of landing at a stale size */
    if (detailState === "closed" || !modalBack.classList.contains("open")) return;
    var rr = flipSource && flipSource.getBoundingClientRect ? flipSource.getBoundingClientRect() : null;
    if (rr && rr.width > 4) detailStart = clampRect(rr);
    detailEnd = endRect(); placeModal(detailEnd);
    applyDetail(detailProgress);
    if (detailState === "open") modalBack.classList.add("flip-done");
  });
  onTap(document.getElementById("modalClose"), function () { closeCard(true); });
  modalBack.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest("a")) return;
    closeCard(true);
  });
  addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeCard(true); closeDetail(); setDock(false);
      if (window.NG7) window.NG7.exitSpaceMode();
    }
    /* v78 modal focus trap: Tab cycles inside the open detail */
    if (e.key === "Tab" && modalBack.classList.contains("open")) {
      var focusables = modalBack.querySelectorAll(
        'a[href], button:not([disabled])');
      if (!focusables.length) return;
      var first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault(); first.focus();
      } else if (!modalBack.contains(document.activeElement)) {
        e.preventDefault(); first.focus();
      }
    }
  });
  function savePrefs() { store.set("ng7-prefs-v1", JSON.stringify(prefs)); }
  function applySections() { /* v73 Admin controls every section */
    var sec = CONFIG.sections || {};
    Object.keys(sec).forEach(function (k) {
      var el = k === "marquee" ? document.querySelector(".marquee")
        : k === "stats" ? document.querySelector(".stats")
        : k === "footer" ? document.querySelector("footer")
        : k === "dock" ? document.querySelector(".dock-wrap")
        : k === "topbar" ? document.querySelector(".topbar")
        : document.getElementById(k);
      if (el) el.hidden = sec[k] === false;
    });
  }
  var prefBtns = document.querySelectorAll("[data-pref]");
  var themeBtns = document.querySelectorAll("[data-theme-val]");
  var glassRangeEl = document.getElementById("glassRange");
  function applyPrefs() {
    applySections();
    document.documentElement.setAttribute("data-theme", prefs.theme === "light" ? "light" : "dark");
    document.documentElement.classList.toggle("reduce-motion", !!prefs.reduceMotion);
    document.body.classList.toggle("glow-on", !!prefs.glow);
    document.documentElement.style.setProperty("--glass", prefs.glass || 1);
    prefBtns.forEach(function (b) {
      b.setAttribute("aria-checked", prefs[b.getAttribute("data-pref")] ? "true" : "false");
    });
    themeBtns.forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-theme-val") === prefs.theme ? "true" : "false");
    });
    if (glassRangeEl && document.activeElement !== glassRangeEl)
      glassRangeEl.value = prefs.glass || 1;
    moveLangThumbs(); /* v110 theme thumb needs aria-pressed first */
    Sky.setLight(prefs.theme === "light");
    Sky.setEnabled(!!prefs.stars && !prefs.reduceMotion, !!prefs.stars);
  }
  prefBtns.forEach(function (b) {
    onTap(b, function () {
      var k = b.getAttribute("data-pref");
      prefs[k] = !prefs[k]; savePrefs(); applyPrefs(); blip();
      if (typeof scheduleIdle === "function") scheduleIdle();
    });
  });
  function commitTheme(val) {
    if (val !== "dark" && val !== "light") return;
    if (prefs.theme === val) { moveLangThumbs(); blip("click"); return; }
    prefs.theme = val; savePrefs(); applyPrefs(); blip();
    requestAnimationFrame(moveLangThumbs);
  }
  themeBtns.forEach(function (b) {
    onTap(b, function () { commitTheme(b.getAttribute("data-theme-val")); });
  });
  /* v85 slider: --glass updates instantly, save+full apply debounced
     (was localStorage + sky restart on every input tick = slider lag) */
  var glassSaveTimer = null;
  glassRangeEl.addEventListener("input", function (e) {
    prefs.glass = parseFloat(e.target.value);
    document.documentElement.style.setProperty("--glass", prefs.glass || 1);
    clearTimeout(glassSaveTimer);
    glassSaveTimer = setTimeout(function () { savePrefs(); applyPrefs(); }, 180);
  });
  function commitLang(next) {
    if (!UI[next]) return;
    if (next === lang) { moveLangThumbs(); blip("click"); return; }
    var y = window.scrollY;
    lang = next;
    store.set("ng7-lang", lang);
    render(); animateLangSwitch(); blip("language");
    window.scrollTo({ top: y, left: 0, behavior: "instant" });
    requestAnimationFrame(function () { moveLangThumbs(); movePillToActive(); });
  }
  langBtns.forEach(function (b) {
    onTap(b, function () { commitLang(b.getAttribute("data-lang")); });
  });
  addEventListener("resize", moveLangThumbs);
  var dock = document.getElementById("dock");
  var menuBtn = document.getElementById("menuBtn");
  var dockPanel = document.getElementById("dockPanel");
  function setDock(open) {
    dock.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    dockPanel.setAttribute("aria-hidden", open ? "false" : "true");
    if (open) { /* v101 QR off the open frame: panel glides first */
      if (window.requestIdleCallback) requestIdleCallback(drawQR, { timeout: 600 });
      else setTimeout(drawQR, 120);
    }
  }
  /* v109 menu button handled in the dockItems PhoneTap loop below:
     one gesture opens the panel AND glides the pill (touchend
     preventDefault kills the old separate click, so they must merge) */
  document.addEventListener("click", function (e) {
    if (dock.classList.contains("open") && !dock.contains(e.target)) setDock(false);
  });
  dock.querySelectorAll(".dock-bar a").forEach(function (a) {
    a.addEventListener("click", function () { setDock(false); });
  });
  var dockBar = document.getElementById("dockBar");
  var dockPill = document.getElementById("dockPill");
  var dockItems = dockBar ? Array.prototype.slice.call(dockBar.querySelectorAll("a,button")) : [];
  var pillTapTarget = null, pillTapLockUntil = 0, pillTapLockCap = 0;
  function pillLocked() { return !!pillTapTarget && Date.now() < pillTapLockUntil; }
  function lockPillTo(el) {
    pillTapTarget = el;
    pillTapLockCap = Date.now() + 4000;
    pillTapLockUntil = Date.now() + 900;
  }
  addEventListener("scroll", function () {
    if (pillLocked())
      pillTapLockUntil = Math.min(pillTapLockCap, Date.now() + 900);
  }, { passive: true });
  addEventListener("scrollend", function () {
    if (pillTapTarget && Date.now() >= pillTapLockUntil) pillTapTarget = null;
  }, { passive: true });
  /* v101 liquid indicator engine: ONE timeline drives the pill and
     the content change. Tap: glides from where it is (never teleports
     to or centres on the finger), stretches like a droplet mid-flight,
     settles exactly on the option centre, direct easing, no rebound.
     Behaviour only from the reel — menu content stays NG7's own. */
  var pillState = { center: null, width: 0, raf: 0, anim: null };
  function pillEase(t) { return t * t * t * (t * (t * 6 - 15) + 10); } /* smootherstep: gentle start, direct settle, no overshoot, bounded frame step */
  /* v107 menu clamp (Nabil, all apps): the indicator never pokes
     outside its track. The track is the bar's padding box; the
     centre clamps inside it and stretch is capped near an edge so
     the droplet only ever stretches inward. One clamp shared by
     tap glide, drag and settle, physical coords so RTL = LTR. */
  var pillPads = new WeakMap();
  addEventListener("resize", function () { pillPads = new WeakMap(); }, { passive: true });
  function clampPill(center, width, stretch, bar) {
    bar = bar || dockBar;
    var bw = bar ? bar.clientWidth : 0;
    if (!bw || !(width > 0)) return { center: center, stretch: stretch || 0 };
    var pillPad = pillPads.get(bar);
    if (!pillPad) {
      var cs = getComputedStyle(bar);
      pillPad = { l: parseFloat(cs.paddingLeft) || 0, r: parseFloat(cs.paddingRight) || 0 };
      pillPads.set(bar, pillPad);
    }
    var half = width / 2, lo = pillPad.l + half, hi = bw - pillPad.r - half;
    var c = lo > hi ? bw / 2 : Math.max(lo, Math.min(hi, center));
    var room = Math.min(c - pillPad.l, bw - pillPad.r - c);
    var maxStretch = Math.max(0, room * 2 / width - 1);
    return { center: c, stretch: Math.min(stretch || 0, maxStretch) };
  }
  function renderPillAt(center, width, stretch, swell) {
    swell = swell || 0;
    var cl = clampPill(center, width, stretch + swell * 0.06);
    center = cl.center; stretch = cl.stretch;
    pillState.center = center; pillState.width = width;
    dockPill.style.width = width + "px";
    dockPill.style.left = "0";
    /* v112 droplet swells under finger; vertical swell capped inside
       the bar so it never pokes outside its track */
    var maxY = dockBar && dockPill.offsetHeight ?
      Math.max(1, (dockBar.clientHeight - 4) / dockPill.offsetHeight) : 1.16;
    var sy = Math.min(maxY, 1 + swell * 0.16 - stretch * 0.18);
    dockPill.style.transform = "translateX(" + (center - width / 2) + "px) scale(" +
      (1 + stretch) + "," + sy + ")";
  }
  function pillCurrent(el) {
    if (pillState.center !== null && pillState.width > 0) return pillState;
    var from = dockItems.filter(function (i) { return i.classList.contains("active"); })[0] || el;
    return { center: physCenter(from, dockBar), width: from.offsetWidth };
  }
  function glidePill(el, duration) {
    if (!dockPill || !el) return;
    var cur = pillCurrent(el);
    var toC = physCenter(el, dockBar), toW = el.offsetWidth;
    var dist = Math.abs(toC - cur.center);
    dockPill.classList.add("on");
    if (prefs.reduceMotion || dist < 0.5) {
      if (pillState.raf) cancelAnimationFrame(pillState.raf);
      pillState.raf = 0; pillState.anim = null;
      document.body.classList.remove("pill-gliding");
      renderPillAt(toC, toW, 0);
      return;
    }
    var dur = duration || Math.max(340, Math.min(520, 300 + dist * 0.9));
    var fromC = cur.center, fromW = cur.width;
    var stretchMax = Math.min(dist / 1400, 0.15);
    var swellFrom = pillState.swell || 0;
    var start = performance.now();
    pillState.anim = { fromC: fromC, toC: toC, dur: dur, start: start };
    document.body.classList.add("pill-gliding");
    if (pillState.raf) cancelAnimationFrame(pillState.raf);
    (function step(now) {
      var t = Math.min(1, (now - start) / dur);
      var e = pillEase(t);
      var stretch = Math.sin(Math.PI * t) * stretchMax;
      renderPillAt(fromC + (toC - fromC) * e, fromW + (toW - fromW) * e, stretch,
        swellFrom * (1 - e) + Math.sin(Math.PI * t) * 0.45);
      if (t < 1) { pillState.raf = requestAnimationFrame(step); }
      else {
        pillState.raf = 0; pillState.anim = null;
        document.body.classList.remove("pill-gliding");
        pillState.swell = 0;
        renderPillAt(toC, toW, 0, 0); /* exact centre, exact width */
      }
    })(start);
  }
  /* v101 one-timeline section travel: same start/duration/easing as
     the pill glide; user wheel/touch cancels instantly. */
  var scrollAnim = 0;
  function travelTo(el, duration) {
    var href = el.getAttribute("href");
    if (!href || href.charAt(0) !== "#") return;
    var target = href === "#top" ? 0 :
      Math.max(0, (document.getElementById(href.slice(1)) || {}).offsetTop - 84 || 0);
    var from = scrollY, dist = Math.abs(target - from);
    try { history.pushState(null, "", href); } catch (e) { location.hash = href; }
    if (prefs.reduceMotion || dist < 2) { scrollTo({ top: target, behavior: "instant" }); return; }
    var start = performance.now();
    if (scrollAnim) cancelAnimationFrame(scrollAnim);
    (function step(now) {
      var t = Math.min(1, (now - start) / duration);
      scrollTo({ top: from + (target - from) * pillEase(t), behavior: "instant" });
      if (t < 1) scrollAnim = requestAnimationFrame(step); else scrollAnim = 0;
    })(start);
  }
  ["wheel", "touchstart"].forEach(function (ev) {
    addEventListener(ev, function () {
      if (scrollAnim) { cancelAnimationFrame(scrollAnim); scrollAnim = 0; }
    }, { passive: true });
  });
  function movePill(el, force, duration) {
    if (!dockPill || !el) return;
    if (!force && pillSuppressed(dockBar)) return;
    if (!force && pillLocked() && el !== pillTapTarget) return;
    if (force) lockPillTo(el);
    dockItems.forEach(function (i) { i.classList.toggle("active", i === el); });
    glidePill(el, duration);
  }
  function movePillToActive() {
    var el = dockItems.filter(function (i) { return i.classList.contains("active"); })[0] ||
      pillTapTarget || dockItems[0];
    movePill(el);
  }
  function pillForHash() {
    if (pillLocked()) { movePill(pillTapTarget); return; }
    var h = location.hash || "#top";
    var el = dockItems.filter(function (i) { return i.getAttribute("href") === h; })[0] || dockItems[0];
    movePill(el);
  }
  dockItems.forEach(function (i) {
    onTap(i, function (e) {
      if (i === menuBtn) {
        var opening = !dock.classList.contains("open");
        setDock(opening); blip(opening ? "open" : "close");
        movePill(i, true, 620); return; /* panel + pill, one timeline */
      }
      var href = i.getAttribute("href");
      if (href && href.charAt(0) === "#") {
        if (e.cancelable && e.type !== "pointerup") e.preventDefault(); /* passive pointerup: no console error */
        var dur = prefs.reduceMotion ? 0 : 560;
        movePill(i, true, dur || undefined);
        travelTo(i, dur || 1);
      } else movePill(i, true);
      if (i !== menuBtn) setDock(false);
    });
  });
  /* v101 tap between options selects the nearest one (NG7 menu rule);
     the pill then glides from its current place, never to the finger */
  dockBar.addEventListener("click", function (e) {
    if (e.target.closest("a,button")) return;
    var best = null, bd = Infinity;
    dockItems.forEach(function (i) {
      var r = i.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - e.clientX);
      if (d < bd) { bd = d; best = i; }
    });
    if (best) best.click();
  });
  document.querySelectorAll(".lang-pill,.lang-seg").forEach(function (bar) {
    bar.addEventListener("click", function (e) {
      if (e.target.closest("button")) return;
      var best = null, bd = Infinity;
      bar.querySelectorAll("button").forEach(function (b) {
        var r = b.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - e.clientX);
        if (d < bd) { bd = d; best = b; }
      });
      if (best) best.click();
    });
  });
  addEventListener("resize", pillForHash);
  addEventListener("hashchange", pillForHash);
  /* v72 scroll-spy: #top is <main> (whole page) so it never leaves —
     observe the hero for Home, sections for the rest */
  var spyMap = [];
  var heroEl = document.querySelector(".hero");
  if (heroEl) spyMap.push([heroEl, "#top"]);
  ["collection", "about", "ecosystem"].forEach(function (id) {
    var s = document.getElementById(id); if (s) spyMap.push([s, "#" + id]);
  });
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (es) {
      if (pillLocked()) return;
      es.forEach(function (e) {
        if (e.isIntersecting) {
          var pair = spyMap.filter(function (m) { return m[0] === e.target; })[0];
          if (!pair) return;
          var el = dockItems.filter(function (i) { return i.getAttribute("href") === pair[1]; })[0];
          if (el && !dock.classList.contains("open")) movePill(el);
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    spyMap.forEach(function (m) { spy.observe(m[0]); });
  }
  /* belt + braces: back at the very top always means Home */
  var spyTick = false;
  addEventListener("scroll", function () {
    if (spyTick) return; spyTick = true;
    requestAnimationFrame(function () {
      spyTick = false;
      if (scrollY < innerHeight * 0.35 && !dock.classList.contains("open")) {
        if (pillLocked() && pillTapTarget &&
            pillTapTarget.getAttribute("href") !== "#top" && scrollY < 4)
          pillTapTarget = null;
        if (!pillLocked()) movePill(dockItems[0]);
      }
    });
  }, { passive: true });
  requestAnimationFrame(pillForHash);
  setTimeout(pillForHash, 350);
  var Liquid = (function () {
    function reduced() { return !!prefs.reduceMotion; }
    var suppressClickUntil = 0;
    document.addEventListener("click", function (e) {
      /* v104 suppress ONLY the dock's own echo click: the old global
         capture lock also swallowed real taps on the top buttons */
      if (Date.now() < suppressClickUntil && e.target.closest &&
          e.target.closest("#dockBar,.lang-pill,.theme-pill")) {
        e.preventDefault(); e.stopPropagation();
      }
    }, true);
    function suppressNextClick() { suppressClickUntil = Date.now() + 400; }
    var SEL = ".card,.dock"; /* v98 logo excluded from liquid glow tracking: no --mx repaints on it */
    var tracked = new Map(), glowRaf = 0, scrolling = false, scrollEnd = null;
    addEventListener("scroll", function () {
      if (!scrolling) {
        scrolling = true;
        document.body.classList.add("is-scrolling");
        document.querySelectorAll(".card.liquid-on").forEach(release);
      }
      clearTimeout(scrollEnd);
      scrollEnd = setTimeout(function () {
        scrolling = false;
        document.body.classList.remove("is-scrolling");
      }, 140);
    }, { passive: true });
    function detailOpen() {
      var m = document.getElementById("modalBack");
      return !!(m && m.classList.contains("open"));
    }
    function ensureGlow(el) {
      if (el._liquidGlow || el.classList.contains("dock") || el.classList.contains("modal")) return;
      el._liquidGlow = true; /* v87 cached: querySelector on every pointermove was pure waste */
      var g = document.createElement("span");
      g.className = "liquid-glow"; g.setAttribute("aria-hidden", "true");
      el.appendChild(g);
    }
    function glowLoop() {
      glowRaf = 0;
      var active = false;
      tracked.forEach(function (st, el) {
        st.x += (st.tx - st.x) * 0.18;
        st.y += (st.ty - st.y) * 0.18;
        var mx = Math.round(st.x * 200) / 2, my = Math.round(st.y * 200) / 2; /* v87 0.5% steps: fewer gradient repaints, same look */
        if (st.lmx !== mx) { st.lmx = mx; el.style.setProperty("--mx", mx + "%"); }
        if (st.lmy !== my) { st.lmy = my; el.style.setProperty("--my", my + "%"); }
        if (el.classList.contains("card") && (st.held || st.hover) && !scrolling && !detailOpen()) {
          el.style.transform = "perspective(1000px) rotateX(" + ((0.5 - st.y) * 7) +
            "deg) rotateY(" + ((st.x - 0.5) * 9) + "deg) translateY(-4px) scale(1.014)";
        }
        if (Math.abs(st.tx - st.x) > 0.001 || Math.abs(st.ty - st.y) > 0.001) active = true;
      });
      if (active) glowRaf = requestAnimationFrame(glowLoop);
    }
    function track(el, e, held) {
      var st = tracked.get(el);
      if (!st) { st = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, held: false, rect: null }; tracked.set(el, st); }
      /* v85 document rect cached: getBoundingClientRect on every
         pointermove forced layout while the glow wrote styles */
      if (!st.rect || held) {
        var rr = el.getBoundingClientRect();
        if (!rr.width || !rr.height) return;
        st.rect = { left: rr.left + scrollX, top: rr.top + scrollY,
                    width: rr.width, height: rr.height };
      }
      var r = st.rect;
      st.hover = true;
      st.tx = Math.min(1, Math.max(0, (e.clientX + scrollX - r.left) / r.width));
      st.ty = Math.min(1, Math.max(0, (e.clientY + scrollY - r.top) / r.height));
      if (held) st.held = true;
      ensureGlow(el);
      if (!el.classList.contains("liquid-on")) el.classList.add("liquid-on");
      if (!glowRaf) glowRaf = requestAnimationFrame(glowLoop);
    }
    function release(el) {
      el.classList.remove("liquid-on");
      var st = tracked.get(el);
      if (st) { st.held = false; st.hover = false; st.rect = null; }
      if (el.classList.contains("card")) el.style.transform = "";
    }
    function ripple(el, e) {
      if (el.classList.contains("dock") || el.classList.contains("modal")) return;
      var r = el.getBoundingClientRect();
      if (!r.width) return;
      var size = Math.max(r.width, r.height) * 1.15;
      var s = document.createElement("span");
      s.className = "liquid-ripple"; s.setAttribute("aria-hidden", "true");
      s.style.width = s.style.height = size + "px";
      s.style.left = (e.clientX - r.left - size / 2) + "px";
      s.style.top = (e.clientY - r.top - size / 2) + "px";
      el.appendChild(s);
      setTimeout(function () { if (s.parentNode) s.parentNode.removeChild(s); }, 720);
    }
    function surfaceOf(e) {
      return e.target && e.target.closest ? e.target.closest(SEL) : null;
    }
    document.addEventListener("pointermove", function (e) {
      if (reduced() || scrolling || (isPhone() && e.pointerType === "touch")) return; /* v110 no touch tracking on phone */
      var el = surfaceOf(e);
      if (el && !(el.classList.contains("card") && detailOpen())) track(el, e, e.buttons > 0);
    }, { passive: true });
    document.addEventListener("pointerdown", function (e) {
      if (reduced() || scrolling || (isPhone() && e.pointerType === "touch")) return; /* v110 no touch tracking/ripple on phone */
      var el = surfaceOf(e);
      if (el && el.classList.contains("card") && detailOpen()) return;
      if (el) { track(el, e, true); ripple(el, e); }
    }, { passive: true });
    ["pointerup", "pointercancel"].forEach(function (ev) {
      document.addEventListener(ev, function () {
        document.querySelectorAll(".liquid-on").forEach(release);
      }, { passive: true });
    });
    document.addEventListener("pointerout", function (e) {
      var el = surfaceOf(e);
      if (el && !(e.relatedTarget && el.contains(e.relatedTarget))) release(el);
    }, { passive: true });
    function makeDraggable(bar, pillOf, items, getActive, setActive, onSnap, direct) {
      if (!bar || !items.length) return null;
      var st = { id: null, dragging: false, startX: 0, startY: 0, lastX: 0, lastT: 0,
                 cur: 0, target: 0, width: 0, targetWidth: 0, vel: 0, raf: 0, centers: [], swell: 0,
                 startCenter: 0, lo: 0, hi: 0 };
      function nearest(x) {
        var best = 0, bd = Infinity;
        st.centers.forEach(function (c, i) {
          var d = Math.abs(c - x); if (d < bd) { bd = d; best = i; }
        });
        return best;
      }
      function clampCenter(x, width) {
        /* v107 same track clamp as the glide: padding box, not the
           border box the old clamp used (that let it poke out) */
        return clampPill(x, width, 0, bar).center;
      }
      function renderPill() {
        var pill = pillOf(); if (!pill) return;
        var stretch = Math.min(Math.abs(st.vel) / 2200, 0.16);
        /* v112 swell grows under the finger; clamp includes swell so
           position+stretch+swell never exit the track, inward only */
        var cl = clampPill(st.cur, st.width, stretch + st.swell * 0.06, bar);
        st.cur = cl.center; stretch = cl.stretch;
        pill.style.width = st.width + "px";
        var maxY = pill.offsetHeight ?
          Math.max(1, (bar.clientHeight - 4) / pill.offsetHeight) : 1.16;
        var sy = Math.min(maxY, 1 + st.swell * 0.16 - stretch * 0.18);
        pill.style.transform = "translateX(" + (st.cur - st.width / 2) + "px) scale(" +
          (1 + stretch) + "," + sy + ")";
        if (bar === dockBar) {
          pillState.center = st.cur; pillState.width = st.width;
          pillState.swell = st.swell;
        }
      }
      function loop() {
        st.raf = 0;
        if (!st.dragging) return;
        st.cur += (st.target - st.cur) * 0.34;
        st.width += (st.targetWidth - st.width) * 0.34;
        st.swell += ((st.dragging ? 1 : 0) - st.swell) * 0.22;
        st.vel *= 0.85;
        renderPill();
        if (Math.abs(st.target - st.cur) > 0.2 || Math.abs(st.targetWidth - st.width) > 0.2 ||
            Math.abs(st.vel) > 4 || Math.abs((st.dragging ? 1 : 0) - st.swell) > 0.02)
          st.raf = requestAnimationFrame(loop);
        else { st.cur = st.target; st.width = st.targetWidth; st.swell = st.dragging ? 1 : 0; renderPill(); }
      }
      function kick() { if (!st.raf) st.raf = requestAnimationFrame(loop); }
      bar.addEventListener("pointerdown", function (e) {
        if (reduced() || (e.button && e.button > 0)) return;
        st.id = e.pointerId;
        st.startX = st.lastX = e.clientX; st.startY = e.clientY;
        st.lastT = performance.now(); st.vel = 0; st.dragging = false;
        st.centers = items.map(function (i) { return physCenter(i, bar); });
        st.lo = Math.min.apply(null, st.centers);
        st.hi = Math.max.apply(null, st.centers);
        var idx = Math.max(0, getActive());
        st.cur = st.target = st.startCenter = st.centers[idx] || 0;
        st.width = st.targetWidth = items[idx] ? items[idx].offsetWidth : 0;
      });
      bar.addEventListener("pointermove", function (e) {
        if (st.id === null || e.pointerId !== st.id || reduced()) return;
        var dx = e.clientX - st.startX, dy = e.clientY - st.startY;
        if (!st.dragging) {
          if (Math.abs(dx) < 8) return;
          if (Math.abs(dy) > Math.abs(dx)) { st.id = null; return; }
          st.dragging = true;
          bar.dataset.liquidDrag = "1";
          var pill = pillOf(); if (pill) pill.classList.add("dragging");
          try { bar.setPointerCapture(e.pointerId); } catch (err) {   }
        }
        e.preventDefault();
        var now = performance.now(), dt = Math.max(now - st.lastT, 1);
        st.vel = st.vel * 0.6 + ((e.clientX - st.lastX) / dt * 16.7) * 0.4;
        st.lastX = e.clientX; st.lastT = now;
        var x = st.startCenter + dx;
        x = Math.max(st.lo, Math.min(st.hi, x));
        x = clampCenter(x, items[nearest(x)].offsetWidth * 1.10);
        st.target = x;
        var idx = nearest(x);
        st.targetWidth = items[idx].offsetWidth * 1.10;
        if (setActive) setActive(idx);
        var p = pillOf();
        if (p) p.style.setProperty("--mx",
          (((x - (st.cur - st.width / 2)) / Math.max(st.width, 1)) * 100) + "%");
        if (direct) { /* v110 top menus: finger 1:1, no lerp lag;
           swell eases on its own rAF so position never lags */
          st.cur = st.target; st.width = st.targetWidth; renderPill(); kick();
        } else kick();
      }, { passive: false });
      function finish(e) {
        if (st.id === null || (e && e.pointerId !== st.id)) return;
        st.id = null;
        if (!st.dragging) return;
        st.dragging = false;
        delete bar.dataset.liquidDrag;
        bar.dataset.liquidSuppress = String(Date.now() + 800);
        var pill = pillOf();
        var idx = nearest(st.target), item = items[idx];
        if (pill) {
          pill.classList.remove("dragging");
          if (bar === dockBar) {
            /* v101 settle from the exact drag position, droplet glide;
               v112 page switches only now, on release */
            pillState.center = st.cur; pillState.width = st.width;
            pillState.swell = st.swell;
            glidePill(item, 380);
          } else {
            pill.style.width = item.offsetWidth + "px";
            pill.style.left = "0";
            pill.style.transform = "translateX(" + physLeft(item, bar) + "px) scale(1,1)";
          }
        }
        if (setActive) setActive(idx);
        if (onSnap) onSnap(item, idx);
        suppressNextClick();
      }
      bar.addEventListener("pointerup", finish);
      bar.addEventListener("pointercancel", finish);
      return st;
    }
    var dockDrag = makeDraggable(dockBar,
      function () { return dockPill; }, dockItems,
      function () {
        var i = dockItems.findIndex(function (x) { return x.classList.contains("active"); });
        return i < 0 ? 0 : i;
      },
      function (idx) {
        /* v112 page does NOT change during drag: only the indicator
           moves (near highlight); active/page commit on release */
        dockItems.forEach(function (x, i) { x.classList.toggle("menu-near", i === idx); });
      },
      function (item) {
        dockItems.forEach(function (x) { x.classList.remove("menu-near"); });
        if (item === menuBtn) {
          var opening = !dock.classList.contains("open");
          setDock(opening); blip(opening ? "open" : "close");
        } else {
          setDock(false);
          movePill(item, true, 560);
          travelTo(item, 560);
          return;
        }
        movePill(item, true, 620);
      });
    /* v110 top menus slide (Nabil named them): language + Night/Day,
       same NG7 mechanics as the dock — grab offset kept, stretch
       inward clamped in track, settle nearest, no rebound. Settings
       segmented controls stay static. Commit on release only, so
       language/theme never flicker mid-drag. */
    function topMenu(barSel, getIdx, commit) {
      var bar = document.querySelector(barSel);
      if (!bar) return null;
      var items = Array.prototype.slice.call(bar.querySelectorAll("button"));
      return makeDraggable(bar,
        function () { return bar.querySelector(".menu-thumb"); }, items,
        getIdx,
        function (idx) {
          items.forEach(function (x, i) {
            x.classList.toggle("menu-near", i === idx);
          });
        },
        function (item) {
          items.forEach(function (x) { x.classList.remove("menu-near"); });
          commit(item);
        }, true);
    }
    var langDrag = topMenu(".topbar .lang-pill",
      function () {
        var i = ["ar", "fr", "en"].indexOf(lang); return i < 0 ? 0 : i;
      },
      function (item) { commitLang(item.getAttribute("data-lang")); });
    var themeDrag = topMenu(".topbar .theme-pill",
      function () { return prefs.theme === "light" ? 1 : 0; },
      function (item) { commitTheme(item.getAttribute("data-theme-val")); });
    var langDrags = [langDrag, themeDrag];
    return {
      dockDrag: dockDrag,
      langDrags: langDrags,
      debugState: function () {
        return {
          dockDragging: !!(dockDrag && dockDrag.dragging),
          dockCur: dockDrag ? dockDrag.cur : 0,
          dockTarget: dockDrag ? dockDrag.target : 0,
          langTargets: langDrags.map(function (d) { return d ? d.target : 0; }),
          pillTransform: dockPill ? dockPill.style.transform : "",
          pillWidth: dockPill ? dockPill.style.width : "", dockBarWidth: dockBar ? dockBar.clientWidth : 0,
          pillLocked: pillLocked(),
          pillTapTarget: pillTapTarget ? (pillTapTarget.getAttribute("href") || pillTapTarget.id || "") : "",
          trackedSurfaces: tracked.size
        };
      }
    };
  })();
  window.NG7Liquid = Liquid;
  requestAnimationFrame(function () { NG7Glass.refresh(); });
  setTimeout(function () { NG7Glass.refresh(); }, 600);
  function siteURL() { return location.href.split("#")[0].split("?")[0]; }
  var qrDrawnFor = "";
  function drawQR() {
    var canvas = document.getElementById("qrCanvas");
    if (qrDrawnFor === siteURL()) return; /* v68 QR once, menu opens light */
    qrDrawnFor = siteURL();
    var urlEl = document.getElementById("shareUrl");
    if (!canvas || !window.NG7QR) return;
    var url = siteURL();
    if (urlEl) urlEl.textContent = url;
    var matrix = window.NG7QR.encode(url);
    var ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, canvas.width, canvas.height);
    if (!matrix) return;
    var quiet = 2, n = matrix.length + quiet * 2;
    var cell = canvas.width / n;
    ctx.fillStyle = "#101113";
    for (var y = 0; y < matrix.length; y++)
      for (var x = 0; x < matrix.length; x++)
        if (matrix[y][x]) ctx.fillRect((x + quiet) * cell, (y + quiet) * cell, Math.ceil(cell), Math.ceil(cell));
  }
  onTap(document.getElementById("copyLinkBtn"), function () {
    var btn = document.getElementById("copyLinkBtn");
    function done() { btn.querySelector("span").textContent = ui("copied");
      setTimeout(function () { btn.querySelector("span").textContent = ui("copyLink"); }, 1800); }
    if (navigator.clipboard && navigator.clipboard.writeText)
      navigator.clipboard.writeText(siteURL()).then(done, done);
    else done();
  });
  onTap(document.getElementById("shareBtn"), function () {
    if (navigator.share) navigator.share({ title: "NG7", url: siteURL() }).catch(function () {});
    else document.getElementById("copyLinkBtn").click();
  });
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.08, rootMargin: "0px 0px 35% 0px" /* v103 reveal earlier: no ghost overlap on fast scroll */ }) : null;
  document.documentElement.classList.add("reveal-armed");
  document.querySelectorAll(".reveal").forEach(function (el) {
    if (io && !prefs.reduceMotion) io.observe(el); else el.classList.add("in");
  });
  setTimeout(function () {
    document.querySelectorAll(".reveal:not(.in)").forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < innerHeight * 1.2) el.classList.add("in");
    });
  }, 1400);
  /* v52: count-up stats + scroll progress hairline (transform only) */
  (function () {
    var bar = document.getElementById("scrollProgress");
    var ticking = false, maxScroll = 1;
    function measure() { maxScroll = Math.max(1, document.documentElement.scrollHeight - innerHeight); }
    function upd() {
      ticking = false;
      if (bar) bar.style.transform = "scaleX(" + Math.min(1, scrollY / maxScroll) + ")";
    }
    measure(); addEventListener("resize", measure, { passive: true });
    setTimeout(measure, 1200);
    addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
    upd();
    document.querySelectorAll("[data-count]").forEach(function (el) {
      var target = +el.getAttribute("data-count"), suffix = el.getAttribute("data-suffix") || "";
      function run() {
        if (prefs.reduceMotion) { el.textContent = target + suffix; return; }
        var t0 = performance.now();
        (function step(now) {
          var k = Math.min(1, (now - t0) / 1400), e = 1 - Math.pow(1 - k, 3);
          el.textContent = Math.round(target * e) + suffix;
          if (k < 1) requestAnimationFrame(step);
        })(t0);
      }
      if ("IntersectionObserver" in window) {
        var cio = new IntersectionObserver(function (en) {
          if (en[0].isIntersecting) { cio.disconnect(); run(); }
        }, { threshold: 0.4 });
        cio.observe(el);
      } else run();
    });
  })();
  var audioCtx = null;
  function ensureAudio() {
    if (!prefs.sound) return null;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = audioCtx || new AC();
      if (audioCtx.state === "suspended" && audioCtx.resume) { var rp = audioCtx.resume(); if (rp && rp.catch) rp.catch(function () {}); }
      return audioCtx;
    } catch (e) { return null; }
  }
  var soundBus = null;
  function ensureSoundBus(ctx) {
    if (soundBus) return soundBus;
    var master = ctx.createGain(); master.gain.value = 0.22 * Math.max(0, Math.min(1.5, prefs.soundVolume == null ? 1 : prefs.soundVolume)); /* v73 Admin volume */
    master.connect(ctx.destination);
    var delay = ctx.createDelay(1); delay.delayTime.value = 0.17;
    var feedback = ctx.createGain(); feedback.gain.value = 0.34;
    var damp = ctx.createBiquadFilter(); damp.type = "lowpass";
    damp.frequency.value = 1700;
    var wet = ctx.createGain(); wet.gain.value = 0.2;
    delay.connect(damp).connect(feedback).connect(delay);
    delay.connect(wet).connect(master);
    soundBus = { master: master, echo: delay };
    return soundBus;
  }
  function voiceOut(ctx, node) {
    var bus = ensureSoundBus(ctx);
    node.connect(bus.master); node.connect(bus.echo);
  }
  /* v111 premium glass tap (Nabil: droplet was bad, most luxurious
     sound). Sample: Kenney Interface Sounds glass_001, CC0 1.0
     (kenney.nl/assets/interface-sounds, license verified in pack
     LICENSE.txt) — soft glass/metal tap 0.29s, not a cheap beep.
     Fallback synth below mirrors it if the sample cannot load. */
  function glassTap(ctx, baseHz, at, peak) {
    var t0 = ctx.currentTime + at;
    [[1, 1], [2.71, .38], [5.13, .14]].forEach(function (h) {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "sine"; o.frequency.value = baseHz * h[0];
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(peak * h[1], t0 + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.28);
      o.connect(g); voiceOut(ctx, g);
      o.start(t0); o.stop(t0 + 0.32);
    });
  }
  var clickBuffer = null, clickLoading = false, clickFailed = false;
  function loadClick(ctx) {
    if (clickBuffer || clickLoading || clickFailed || !window.fetch) return;
    clickLoading = true;
    fetch("assets/ng7-click.mp3").then(function (r) {
      if (!r.ok) throw new Error("click fetch");
      return r.arrayBuffer();
    }).then(function (buf) {
      return new Promise(function (res, rej) {
        var pr = ctx.decodeAudioData(buf, res, rej);
        if (pr && pr.catch) pr.catch(rej);
      });
    }).then(function (decoded) {
      clickBuffer = decoded; clickLoading = false;
    }).catch(function () { clickFailed = true; clickLoading = false; });
  }
  function playClick(ctx, rate, at, gain) {
    if (!clickBuffer) return false;
    var src = ctx.createBufferSource(); src.buffer = clickBuffer;
    src.playbackRate.value = rate;
    var g = ctx.createGain(); g.gain.value = gain * .8;
    src.connect(g); voiceOut(ctx, g);
    src.start(ctx.currentTime + at);
    return true;
  }
  function clickNote(ctx, rate, at, gain) {
    if (!playClick(ctx, rate, at, gain))
      glassTap(ctx, Math.round(1560 * rate), at, gain * .4);
  }
  function blip(kind) {
    var ctx = ensureAudio();
    if (!ctx) return;
    loadClick(ctx);
    try {
      var seq;
      if (kind === "open") seq = [[1, 0, .85], [1.25, .1, .8]];
      else if (kind === "close") seq = [[.8, 0, .9], [.65, .14, .5]];
      else if (kind === "language") seq = [[1.1, 0, .8], [1.4, .12, .75]];
      else if (kind === "logo") seq = [[.95, 0, .8], [1.15, .11, .8], [1.35, .22, .78], [1.6, .35, .7]];
      else if (kind === "fx-galaxy") seq = [[1.15, 0, .7]]; /* once only (Nabil) */
      else seq = [[1, 0, .9]];
      seq.forEach(function (n) { clickNote(ctx, n[0], n[1], n[2]); });
    } catch (e) {   }
  }
  document.addEventListener("click", function (e) {
    var el = e.target && e.target.closest
      ? e.target.closest(".btn,.cta,.dock-bar a,.eco-list a,.lang-pill button,.seg button")
      : null;
    if (el && !el.classList.contains("btn-disabled")) blip("click");
  });
  var Sky = (function () {
    var starCanvas = document.getElementById("stars");
    var meteorCanvas = document.getElementById("meteors");
    var frontCanvas = document.getElementById("starsFront");
    var sctx = starCanvas.getContext("2d");
    var mctx = meteorCanvas.getContext("2d");
    var fctx = frontCanvas ? frontCanvas.getContext("2d") : null;
    var W = 0, H = 0, stars = [], meteors = [], raf = 0, running = false, showStars = true;
    var parAmt = 1, staticFrame = false;
    var paused = false;
    var layerCanvases = [], curDpr = 1, sleeping = false, sleepTimer = 0;
    var LAYERS = [
      { factor: 0.15, tau: 0.34, r: 0.42, a: 0.30, drift: 0,  weight: 0.34, mouse: 4 },
      { factor: 0.35, tau: 0.27, r: 0.58, a: 0.45, drift: 0,  weight: 0.27, mouse: 8 },
      { factor: 0.65, tau: 0.20, r: 0.82, a: 0.62, drift: 0,  weight: 0.19, mouse: 14 },
      { factor: 1.05, tau: 0.14, r: 1.12, a: 0.82, drift: 0,  weight: 0.12, mouse: 22 },
      { factor: 1.55, tau: 0.09, r: 1.48, a: 1.00, drift: 0, weight: 0.08, mouse: 34 }
    ];
    var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    var mouseTarget = { x: 0, y: 0 };
    /* PC mouse scatter: stars near the cursor fly away elegantly, then
       glide home — fine-pointer only, no dots following the cursor, no rebound */
    var mousePos = { x: -9999, y: -9999, active: false, speed: 0, lastT: 0 };
    var scatterSettled = true, scatterDisplaced = 0, scatterMax = 0;
    var SCATTER_R = 150;
    var mouseSmooth = LAYERS.map(function () { return { x: 0, y: 0 }; });
    /* device tilt (deviceorientation / space drag): same luxury depth in
       the main interface and space mode; background stars stay calm:
       fixed with gentle parallax only, no scatter/drift (Nabil) */
    var tiltTarget = { x: 0, y: 0 };
    var tiltSmooth = LAYERS.map(function () { return { x: 0, y: 0 }; });
    var skyPhone = Math.min(innerWidth, innerHeight) < 500; /* v83 phone smoothness */
    var tiltAmp = 1.7; /* same strength in main UI and space mode (Nabil) */
    /* background stars: fixed, calm parallax only — no drift, no scatter.
       (Alive motion lives in the orb, glass sheen, logo breathing.) */
    var aliveTmp = { x: 0, y: 0 };
    function aliveOff(layer, now) { /* v55 living universe: barely-there drift, deeper = slower */
      if (!now || prefs.reduceMotion || skyPhone) { aliveTmp.x = 0; aliveTmp.y = 0; return aliveTmp; } /* v83 sub-3px drift is invisible on phone but kept 12 full-screen layers repainting forever */
      var amp = 0.5 + layer * 0.55, t = now / 1000;
      aliveTmp.x = Math.sin(t * 0.05 + layer * 1.7) * amp;
      aliveTmp.y = Math.cos(t * 0.04 + layer * 2.3) * amp * 0.7;
      return aliveTmp; /* v85 reused: no per-frame allocation */
    }
    var mOffCache = LAYERS.map(function () { return { x: 0, y: 0 }; });
    function mouseOffsets() {
      for (var i = 0; i < LAYERS.length; i++) {
        mOffCache[i].x = mouseSmooth[i].x * LAYERS[i].mouse * parAmt + tiltSmooth[i].x * tiltAmp * LAYERS[i].mouse;
        mOffCache[i].y = mouseSmooth[i].y * LAYERS[i].mouse * parAmt + tiltSmooth[i].y * tiltAmp * LAYERS[i].mouse;
      }
      return mOffCache;
    }
    function makeStarSprite(rgb) {
      var c = document.createElement("canvas"); c.width = c.height = 64;
      var g = c.getContext("2d");
      var grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, "rgba(" + rgb + ",1)");
      grad.addColorStop(0.16, "rgba(" + rgb + ",0.88)");
      grad.addColorStop(0.34, "rgba(" + rgb + ",0.30)");
      grad.addColorStop(0.62, "rgba(" + rgb + ",0.08)");
      grad.addColorStop(1, "rgba(" + rgb + ",0)");
      g.fillStyle = grad; g.fillRect(0, 0, 64, 64);
      return c;
    }
    var STAR_SPRITES = {
      silver: makeStarSprite("232,236,244"),
      white: makeStarSprite("255,255,255"),
      warm: makeStarSprite("242,227,194"),
      light: makeStarSprite("60,65,82")
    };
    var smoothScroll = LAYERS.map(function () { return window.scrollY || 0; });
    var scrollVel = 0;
    var spaceMode = false;
    var QUALITY = [
      { dpr: 1.25,density: 1,    meteorCap: 3 },
      { dpr: 1.1, density: 0.85, meteorCap: 3 },
      { dpr: 1,   density: 0.65, meteorCap: 2 },
      { dpr: 1,   density: 0.45, meteorCap: 1 }
    ];
    var quality = 0;
    if (Math.min(innerWidth, innerHeight) < 500) quality = 2; /* v63 phone: start light, upgrade only if FPS proves it */
    if ((navigator.hardwareConcurrency || 8) <= 4) quality = Math.max(quality, 1);
    if (navigator.deviceMemory && navigator.deviceMemory <= 4) quality = Math.max(quality, 2);
    var bgGrad = null, isLight = false;
    var fpsAcc = 0, fpsFrames = 0, fpsWindowStart = performance.now(), goodWindows = 0;
    var refreshEst = 1 / 60; /* v101 tightens to 1/90, 1/120 on fast panels */
    function resize() {
      var dpr = Math.min(devicePixelRatio || 1, QUALITY[quality].dpr);
      var oldW = W, oldH = H; /* v76 keep the same stars, scaled — never a sudden new sky */
      W = innerWidth; H = innerHeight; skyPhone = Math.min(W, H) < 500;
      [starCanvas, meteorCanvas, frontCanvas].forEach(function (c) { if (!c) return;
        c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
      });
      curDpr = dpr;
      sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      mctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (fctx) fctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      bgGrad = null;
      seedStars(oldW, oldH); buildLayers();
    }
    function seedStars(oldW, oldH) {
      var base = Math.round((W * H) / 1600 * (CONFIG.starfield.density || 1) * QUALITY[quality].density
                            * (spaceMode ? 2.1 : 1));
      var phoneCap = Math.min(innerWidth, innerHeight) < 500; /* v63 */
      var count = Math.max(spaceMode ? 220 : (phoneCap ? 100 : 120), Math.min(spaceMode ? (phoneCap ? (IS_APP ? 380 : 520) : 800) : (phoneCap ? (IS_APP ? 170 : 240) : 420), base)); /* v102 phone sky sparser */
      starLimit = count;
      if (stars.length && oldW && oldH) { /* v76 continuity: scale, don't reseed */
        stars.forEach(function (st) { st.x *= W / oldW; st.y *= H / oldH; });
        if (stars.length >= count) return;
      } else if (stars.length && stars.length >= count) return;
      var adding = stars.length > 0;
      var clusters = [];
      for (var ci = 0; ci < 5; ci++) {
        clusters.push({ x: Math.random() * W, y: Math.random() * H,
                        spread: Math.max(W, H) * (0.14 + Math.random() * 0.22) });
      }
      function gauss() { return (Math.random() + Math.random() + Math.random()) / 1.5 - 1; }
      for (var i = stars.length; i < count; i++) {
        var roll = Math.random(), layer = 0, acc = 0;
        while (layer < LAYERS.length - 1 && roll > (acc += LAYERS[layer].weight)) layer++;
        var L = LAYERS[layer];
        var ang = Math.random() * Math.PI * 2;
        var sx, sy;
        if (Math.random() < 0.55) {
          var cl = clusters[(Math.random() * clusters.length) | 0];
          sx = cl.x + gauss() * cl.spread;
          sy = cl.y + gauss() * cl.spread * 0.55;
        } else { sx = Math.random() * W; sy = Math.random() * H; }
        var mag = Math.pow(Math.random(), 2.1);
        var temp = Math.random();
        stars.push({
          x: sx, y: sy,
          r: L.r * (0.45 + mag * 0.95),
          layer: layer,
          z: layer / (LAYERS.length - 1) + (Math.random() - 0.5) * 0.12,
          a: L.a * (0.28 + mag * 0.72),
          phase: Math.random() * Math.PI * 2,
          tw: 0,
          ox: 0, oy: 0,
          temp: temp < 0.12 ? "warm" : (temp < 0.37 ? "white" : "silver"),
          hero: (layer === 4 && Math.random() < 0.08) || (layer === 3 && Math.random() < 0.03),
          front: adding ? true : (layer === 4 || (layer === 3 && Math.random() < 0.35)),
          fade: adding ? 0 : 1 /* v76 new stars fade in, never pop */
        });
      }
    }
    var frontLayer = null, prevLayers = null, prevFront = null, layerFade = 1;
    var starLimit = 0; /* v85 active star cap: space/quality density is
       reversible instead of permanently denser after one space visit */
    function buildLayers() {
      /* v77 crossfade old sky into new: rebuilds never pop.
         v85: stale crossfade canvases are recycled as the next buffers
         (no 6-canvas allocation per resize/quality/theme change), each
         layer context is fetched once (was getContext per star), and
         only starLimit stars are baked (density stays reversible). */
      /* only recycle once the crossfade finished: clearing a canvas
         still being blended would pop */
      var recycle = layerFade >= 1 ? prevLayers : null;
      var recycleFront = layerFade >= 1 ? prevFront : null;
      if (layerCanvases.length) { prevLayers = layerCanvases; prevFront = frontLayer; layerFade = 0; }
      var lw = Math.max(1, Math.round((W + 80) * curDpr));
      var lh = Math.max(1, Math.round((H + 88) * curDpr));
      function layerCanvas(old) {
        var c = old && old.width === lw && old.height === lh ? old
          : document.createElement("canvas");
        if (c.width !== lw) c.width = lw;
        if (c.height !== lh) c.height = lh;
        var g = c.getContext("2d");
        g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, lw, lh);
        g.setTransform(curDpr, 0, 0, curDpr, 0, 0);
        return c;
      }
      layerCanvases = LAYERS.map(function (_, li) {
        return layerCanvas(recycle && recycle[li]);
      });
      var layerCtx = layerCanvases.map(function (c) { return c.getContext("2d"); });
      var bright = (CONFIG.appearance.starBrightness || 1) * (skyPhone ? 0.95 : 1); /* v103 star brightness restored, governor keeps frames */
      var bakeN = starLimit ? Math.min(starLimit, stars.length) : stars.length;
      for (var bi = 0; bi < bakeN; bi++) {
        var s = stars[bi];
        if (s.front) continue; /* near stars live on the front 3D layer */
        var g = layerCtx[s.layer];
        var x = ((s.x % (W + 8)) + W + 8) % (W + 8) - 4 + 40;
        var y = ((s.y % (H + 8)) + H + 8) % (H + 8) - 4 + 40;
        var size = s.r * (s.hero ? 13 : 7.5);
        g.globalAlpha = Math.min(1, s.a * bright * 1.25 + 0.08) * (isLight ? 0.5 : 1);
        g.drawImage(isLight ? STAR_SPRITES.light : STAR_SPRITES[s.temp],
                    x - size / 2, y - size / 2, size, size);
        g.globalAlpha = 1;
      }
      /* v77 front near-stars pre-rendered too: scrolling draws 12 images,
         never hundreds of per-star sprites (that was the scroll lag) */
      frontLayer = layerCanvas(recycleFront);
      var fg = frontLayer.getContext("2d");
      for (var fi = 0; fi < bakeN; fi++) {
        var s = stars[fi];
        if (!s.front) continue;
        if (skyPhone && !s.hero && fi % 3 !== 0) continue; /* v102 front layer sparse on phone */
        var fz = Math.max(0, Math.min(1, s.z));
        var x = ((s.x % (W + 8)) + W + 8) % (W + 8) - 4 + 40;
        var y = ((s.y % (H + 8)) + H + 8) % (H + 8) - 4 + 40;
        var size = s.r * (s.hero ? 15 : 8.5) * (0.75 + fz * 0.55) * (skyPhone ? 0.9 : 1); /* v103 front star size restored near v101 */
        fg.globalAlpha = Math.min(1, (s.a * bright * 1.25 + 0.10) * (0.85 + fz * 0.45)) * (isLight ? 0.5 : 1) * (skyPhone ? 0.70 : 1); /* v103 front layer visible again, still behind content */
        fg.drawImage(isLight ? STAR_SPRITES.light : STAR_SPRITES[s.temp],
                     x - size / 2, y - size / 2, size, size);
      }
      fg.globalAlpha = 1;
    }
    function spawnMeteor() {
      var fromLeft = Math.random() < 0.5;
      var speed = 380 + Math.random() * 320;
      var angle = (fromLeft ? 1 : -1) * (0.42 + Math.random() * 0.25);
      meteors.push({
        x: Math.random() * W * 0.9 + W * 0.05,
        y: Math.random() * H * 0.35,
        vx: Math.cos(angle) * speed * (fromLeft ? 1 : 1) * (Math.random() < 0.5 ? 1 : -1),
        vy: Math.abs(Math.sin(angle)) * speed,
        life: 0, ttl: 0.9 + Math.random() * 0.7,
        len: 110 + Math.random() * 130
      });
    }
    var meteorTimer = 0;
    var meteorDirty = false, frontDirty = false; /* v99 only clear canvases that actually drew */
    /* v89 defined once, outside showStars: drawFront uses it even when
       stars are off — the block-scoped def crashed the frame loop
       (ReferenceError every frame = lag) when showStars was false */
    function wrap(v, m) { return ((v % m) + m) % m; } /* v94 hoisted out of frame */
    function drawLayerClipped(ctx, img, dx, dy) {
      var vx = Math.max(0, dx), vy = Math.max(0, dy);
      var vw = Math.min(W, dx + W + 80) - vx, vh = Math.min(H, dy + H + 88) - vy;
      if (vw <= 0 || vh <= 0) return;
      ctx.drawImage(img, (vx - dx) * curDpr, (vy - dy) * curDpr,
                    vw * curDpr, vh * curDpr, vx, vy, vw, vh);
    }
    function frame(now) {
      if (!running || paused) return;
      raf = requestAnimationFrame(frame);
      var dt = Math.min(0.05, (now - (frame.last || now)) / 1000 || 0.016);
      frame.last = now;
      fpsAcc += dt; fpsFrames++;
      /* v101 frame governor: estimate the display refresh from the
         shortest frames seen, then shed work (density/DPR/meteors)
         BEFORE frames drop — at 60, 90 or 120Hz alike. Upgrades
         need sustained headroom so quality never thrashes. */
      if (dt > 0.002 && dt < refreshEst) refreshEst = dt;
      if (now - fpsWindowStart > (isAppLight() ? 320 : 450) && /* v102 governor reacts in half the time */
          !document.body.classList.contains("is-scrolling")) { /* v77 quality changes only when settled: resizing canvases mid-scroll was a hitch */
        var fps = fpsFrames / Math.max(fpsAcc, 0.001);
        var refresh = Math.min(144, Math.max(50, 1 / Math.max(refreshEst, 0.004)));
        if (fps < refresh * 0.88 && quality < 3) { quality += fps < refresh * 0.6 ? 2 : 1; if (quality > 3) quality = 3; goodWindows = 0; resize(); } /* v102 shed fast, two levels on a hard drop */
        else if (fps > refresh * 0.97 && quality > 0) { if (++goodWindows >= 8) /* v102 recover slowly, no oscillation */ { quality--; goodWindows = 0; resize(); } }
        else goodWindows = 0;
        fpsAcc = 0; fpsFrames = 0; fpsWindowStart = now;
      }
      var light = isLight;
      parAmt += ((prefs.parallax ? 1 : 0) - parAmt) * (1 - Math.exp(-dt / 0.25));
      var target = scrollY || 0, prevNear = smoothScroll[LAYERS.length - 1];
      for (var li = 0; li < LAYERS.length; li++) {
        if (staticFrame) smoothScroll[li] = target;
        else smoothScroll[li] += (target - smoothScroll[li]) * (1 - Math.exp(-dt / LAYERS[li].tau));
      }
      var mouseSettled = true; /* tiltAmp constant 1.7 everywhere */
      for (var mi = 0; mi < LAYERS.length; mi++) {
        if (staticFrame) { mouseSmooth[mi].x = mouseTarget.x; mouseSmooth[mi].y = mouseTarget.y; }
        else {
          var mk = 1 - Math.exp(-dt / (LAYERS[mi].tau * 0.9));
          mouseSmooth[mi].x += (mouseTarget.x - mouseSmooth[mi].x) * mk;
          mouseSmooth[mi].y += (mouseTarget.y - mouseSmooth[mi].y) * mk;
        }
        if (Math.abs(mouseTarget.x - mouseSmooth[mi].x) <= 0.002) mouseSmooth[mi].x = mouseTarget.x;
        if (Math.abs(mouseTarget.y - mouseSmooth[mi].y) <= 0.002) mouseSmooth[mi].y = mouseTarget.y;
        if (mouseSmooth[mi].x !== mouseTarget.x || mouseSmooth[mi].y !== mouseTarget.y) mouseSettled = false;
        var tk = 1 - Math.exp(-dt / (LAYERS[mi].tau * 1.1));
        tiltSmooth[mi].x += (tiltTarget.x - tiltSmooth[mi].x) * tk;
        tiltSmooth[mi].y += (tiltTarget.y - tiltSmooth[mi].y) * tk;
        if (Math.abs(tiltTarget.x - tiltSmooth[mi].x) <= 0.002) tiltSmooth[mi].x = tiltTarget.x;
        if (Math.abs(tiltTarget.y - tiltSmooth[mi].y) <= 0.002) tiltSmooth[mi].y = tiltTarget.y;
        if (tiltSmooth[mi].x !== tiltTarget.x || tiltSmooth[mi].y !== tiltTarget.y) mouseSettled = false;
      }
      var mOff = mouseOffsets();
      /* v85 per-star fade loop removed: baked layers never read s.fade,
         it only kept the sky awake 1.4s for an invisible effect */
      /* v77 background stars stay calm — no drift, no scatter, and no
         per-star redraw while scrolling: pre-rendered layers only, so
         scroll speed can never change how the sky is drawn */
      /* v51: background stars stay calm — mouse scatter lives on the orb */
      scatterSettled = true; scatterDisplaced = 0; scatterMax = 0;
      mousePos.speed *= Math.exp(-dt * 3.5);
      var instVel = dt > 0 ? (smoothScroll[LAYERS.length - 1] - prevNear) / dt : 0;
      scrollVel += (instVel - scrollVel) * (1 - Math.exp(-dt / 0.12));
      /* v87 PC idle throttle: alive drift/breathe are sub-pixel and
         slow, so a settled sky redraws ~12fps instead of repainting
         12 full-screen layers at 60fps forever (mouse felt heavy).
         Any scroll/mouse/meteor wakes it to full rate instantly. */
      if (!staticFrame && !skyPhone && meteors.length === 0 && meteorTimer > 0.15 &&
          mouseSettled && layerFade >= 1 &&
          Math.abs(parAmt - (prefs.parallax ? 1 : 0)) < 0.01 &&
          Math.abs(target - smoothScroll[LAYERS.length - 1]) < 0.1 &&
          Math.abs(scrollVel) < 2 && frame.lastDraw && now - frame.lastDraw < 80)
        return;
      frame.lastDraw = now;
      sctx.clearRect(0, 0, W, H);
      if (showStars) {
        if (!light) { sctx.fillStyle = "#000"; sctx.fillRect(0, 0, W, H); }
        /* v77 always the same pre-rendered layers (no jump at layer switch
           because there is no switch): parallax offsets glide via
           smoothScroll, independent of scroll speed spikes */
        if (layerFade < 1) layerFade = Math.min(1, layerFade + dt / 0.9);
        /* v87 clipped layer draw: only the visible slice of each
           full-screen layer is rasterised (was 12 whole-screen images
           per frame on PC, most of them off-screen) */
        function drawSky(layers, alphaMul) {
          if (!layers) return;
          for (var li2 = 0; li2 < LAYERS.length; li2++) {
            if (!layers[li2]) continue;
            var av = aliveOff(li2, now);
            var off = wrap(-smoothScroll[li2] * LAYERS[li2].factor * parAmt + av.y, H + 8);
            var dx = mOff[li2].x + av.x - 40, dy = mOff[li2].y - 40;
            sctx.globalAlpha = alphaMul;
            drawLayerClipped(sctx, layers[li2], dx, off - (H + 8) - 4 + dy);
            drawLayerClipped(sctx, layers[li2], dx, off - 4 + dy);
          }
        }
        if (layerFade < 1 && prevLayers) drawSky(prevLayers, 1 - layerFade);
        drawSky(layerCanvases, layerFade);
        if (layerFade >= 1) { prevLayers = null; prevFront = null; }
        sctx.globalAlpha = 1;
      }
      /* front 3D star layer: near stars pass IN FRONT of content with
         size/brightness/haze by depth — real depth, not flat background */
      if (fctx) {
        var frontDraw = !!(showStars && frontLayer); /* v99 */
        if (frontDirty || frontDraw) fctx.clearRect(0, 0, W, H);
        frontDirty = frontDraw;
        if (frontDraw) {
          /* gentle twinkle front layer: whole-layer breathing, pre-rendered */
          var fav = aliveOff(LAYERS.length - 1, now);
          var foff = wrap(-smoothScroll[LAYERS.length - 1] *
                          LAYERS[LAYERS.length - 1].factor * parAmt + fav.y, H + 8);
          var fdx = mOff[LAYERS.length - 1].x + fav.x - 40;
          var fdy = mOff[LAYERS.length - 1].y - 40;
          var breatheA = prefs.reduceMotion ? 1 : skyPhone ? 0.96 : 0.93 + 0.07 * Math.sin(now / 760); /* v83 constant on phone so the sky can sleep */
          function drawFront(img, a) {
            if (!img || a <= 0.003) return;
            fctx.globalAlpha = a;
            drawLayerClipped(fctx, img, fdx, foff - (H + 8) - 4 + fdy);
            drawLayerClipped(fctx, img, fdx, foff - 4 + fdy);
          }
          if (layerFade < 1 && prevFront) drawFront(prevFront, (1 - layerFade) * breatheA);
          drawFront(frontLayer, layerFade * breatheA);
        }
        fctx.globalAlpha = 1;
      }
      if (meteorDirty || meteors.length) mctx.clearRect(0, 0, W, H); /* v99 */
      var freq = CONFIG.starfield.meteorFrequency;
      meteorTimer -= dt;
      var cap = QUALITY[quality].meteorCap;
      if (showStars && freq > 0 && meteorTimer <= 0 && meteors.length < cap) {
        spawnMeteor();
        meteorTimer = (2.4 + Math.random() * 4.5) / freq / (spaceMode ? 2.2 : 1);
      }
      for (var mi2 = meteors.length - 1; mi2 >= 0; mi2--)
        if (meteors[mi2].life >= meteors[mi2].ttl) meteors.splice(mi2, 1);
      meteors.forEach(function (m) {
        m.life += dt; m.x += m.vx * dt; m.y += m.vy * dt;
        var fade = Math.sin(Math.PI * Math.min(1, m.life / m.ttl));
        var mag = Math.hypot(m.vx, m.vy) || 1;
        var tx = m.x - (m.vx / mag) * m.len, ty = m.y - (m.vy / mag) * m.len;
        var grad = mctx.createLinearGradient(m.x, m.y, tx, ty);
        grad.addColorStop(0, "rgba(255,255,255," + (0.9 * fade) + ")");
        grad.addColorStop(0.3, "rgba(222,227,236," + (0.32 * fade) + ")");
        grad.addColorStop(1, "rgba(200,206,216,0)");
        mctx.strokeStyle = grad; mctx.lineWidth = 1.3; mctx.lineCap = "round";
        mctx.beginPath(); mctx.moveTo(m.x, m.y); mctx.lineTo(tx, ty); mctx.stroke();
        mctx.globalAlpha = fade;
        mctx.drawImage(STAR_SPRITES.white, m.x - 7, m.y - 7, 14, 14);
        mctx.globalAlpha = 1;
      });
      meteorDirty = meteors.length > 0; /* v99 */
      /* calm sky sleeps when settled (meteors wake it); alive motion is
         in the orb/glass/logo, background stars stay fixed + parallax */
      if (!staticFrame && (prefs.reduceMotion || skyPhone) && meteors.length === 0 && mouseSettled && scatterSettled &&
          layerFade >= 1 && Math.abs(parAmt - (prefs.parallax ? 1 : 0)) < 0.01 &&
          Math.abs(target - smoothScroll[LAYERS.length - 1]) < 0.1 &&
          Math.abs(scrollVel) < 2 && meteorTimer > 0.15) {
        running = false; sleeping = true;
        cancelAnimationFrame(raf);
        clearTimeout(sleepTimer);
        sleepTimer = setTimeout(function () {
          sleeping = false; meteorTimer = 0;
          if (showStars && prefs.stars && !document.hidden) start(); /* v83 meteors wake the sleeping phone sky */
        }, Math.min(Math.max(meteorTimer, 0.4), 7) * 1000);
      }
    }
    function start() {
      if (paused) return;
      clearTimeout(sleepTimer); sleeping = false;
      if (!running) { running = true; frame.last = 0; fpsWindowStart = performance.now();
        fpsAcc = 0; fpsFrames = 0; raf = requestAnimationFrame(frame); }
    }
    function stop() { running = false; sleeping = false; clearTimeout(sleepTimer); cancelAnimationFrame(raf); }
    function wakeOnScroll() {
      if (sleeping && showStars && prefs.stars) start(); /* v83 scroll wakes it instantly */
    }
    window.addEventListener("scroll", wakeOnScroll, { passive: true });
    window.addEventListener("pointermove", function (e) {
      /* stars feel alive with you: mouse, pen AND touch drag all stir
         them gently (touch softer), scroll/tilt already move the layers */
      if (prefs.reduceMotion || !prefs.stars || !showStars) return;
      var isTouch = e.pointerType === "touch";
      if (isTouch && IS_APP) return; /* v106 app: stars never track touch */
      if (!isTouch && !finePointer.matches) return;
      mousePos.touch = isTouch;
      mouseTarget.x = Math.max(-1, Math.min(1, (e.clientX / Math.max(W, 1)) * 2 - 1));
      mouseTarget.y = Math.max(-1, Math.min(1, (e.clientY / Math.max(H, 1)) * 2 - 1));
      var nowMs = performance.now();
      if (mousePos.active && mousePos.lastT) {
        var inst = Math.hypot(e.clientX - mousePos.x, e.clientY - mousePos.y) /
                   Math.max((nowMs - mousePos.lastT) / 1000, 0.008);
        mousePos.speed = Math.max(mousePos.speed, Math.min(inst, 2600));
      }
      mousePos.lastT = nowMs;
      mousePos.x = e.clientX; mousePos.y = e.clientY; mousePos.active = true;
      if (isTouch) mousePos.speed = Math.min(mousePos.speed, 900);
      if (!running && !document.hidden) start();
    }, { passive: true });
    function mouseGone() {
      if (!mousePos.active) return;
      mousePos.active = false; mousePos.touch = false; mousePos.x = -9999; mousePos.y = -9999; mousePos.speed = 0;
      if (!running && !document.hidden && showStars && prefs.stars && !prefs.reduceMotion) start();
    }
    document.addEventListener("mouseleave", mouseGone);
    window.addEventListener("pointerup", function (e) { if (e.pointerType === "touch") mouseGone(); }, { passive: true });
    window.addEventListener("pointercancel", mouseGone, { passive: true });
    window.addEventListener("blur", mouseGone);
    if (finePointer.addEventListener) finePointer.addEventListener("change", function () {
      if (!finePointer.matches) {
        mouseTarget.x = 0; mouseTarget.y = 0; mouseGone();
        if (!running && showStars && prefs.stars && !prefs.reduceMotion) start();
      }
    });
    function drawStatic() {
      if (running || paused) return;
      running = true; staticFrame = true;
      frame(performance.now());
      staticFrame = false; running = false;
      cancelAnimationFrame(raf);
    }
    setInterval(function () {
      if (!paused && !document.hidden && showStars && prefs.stars && !prefs.reduceMotion && !running && !sleeping) start();
    }, 4000);
    var resizeTimer = 0;
    addEventListener("resize", function () {
      /* v78 URL-bar height wobble on phones fired full sky rebuilds
         mid-scroll (a hitch). Width changes apply fast; height-only
         settles first, then one smooth rebuild. */
      var widthChanged = Math.abs(innerWidth - W) > 2;
      var bigHeight = Math.abs(innerHeight - H) > 140;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        resize(); if (!running) drawStatic();
      }, widthChanged || bigHeight ? 60 : 320);
    }, { passive: true });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stop();
      else if (prefs.stars && !prefs.reduceMotion) start();
    });
    resize();
    return {
      setEnabled: function (animate, show) {
        showStars = show;
        if (animate) start(); else { stop(); drawStatic(); }
      },
      quality: function () { return quality; },
      setLight: function (v) { if (isLight !== !!v) { isLight = !!v; buildLayers(); if (!running) drawStatic(); } },
      isRunning: function () { return running; },
      isPaused: function () { return paused; },
      setPaused: function (on) {
        paused = !!on;
        if (paused) { cancelAnimationFrame(raf); running = false; clearTimeout(sleepTimer); }
        else if (showStars && prefs.stars && !prefs.reduceMotion && !document.hidden) start();
      },
      setSpaceMode: function (on) {
        spaceMode = !!on;
        seedStars(); buildLayers();
        if (prefs.reduceMotion) { stop(); drawStatic(); }
        else if (showStars) start();
      },
      isSpaceMode: function () { return spaceMode; },
      setTilt: function (x, y) {
        tiltTarget.x = Math.max(-1, Math.min(1, x || 0));
        tiltTarget.y = Math.max(-1, Math.min(1, y || 0));
        if (!running && !paused && !document.hidden && showStars && prefs.stars) start();
      },
      debugState: function () {
        return {
          layers: LAYERS.map(function (l) { return { factor: l.factor, tau: l.tau }; }),
          smoothScroll: smoothScroll.slice(),
          scrollVel: scrollVel, running: running, driftT: 0, quality: quality,
          idleStatic: true, alive: false, paused: paused,
          mouse: { fine: !!finePointer.matches,
                   target: { x: mouseTarget.x, y: mouseTarget.y },
                   offsets: mouseOffsets(),
                   scatter: { active: mousePos.active, radius: SCATTER_R,
                              displaced: scatterDisplaced, max: Math.round(scatterMax),
                              settled: scatterSettled } }, sleeping: sleeping, showStars: showStars, prefStars: !!prefs.stars, prefReduce: !!prefs.reduceMotion,
          samplePositions: stars.slice(0, 12).map(function (st) {
            return [Math.round(((st.x % (W + 8)) + W + 8) % (W + 8) - 4),
                    Math.round((((st.y - smoothScroll[st.layer] * LAYERS[st.layer].factor * parAmt) % (H + 8)) + H + 8) % (H + 8) - 4)];
          }),
          starCount: stars.length, spaceMode: spaceMode, tilt: { x: tiltTarget.x, y: tiltTarget.y },
          tiltAmp: tiltAmp, mainTilt: true,
          starLayers: stars.reduce(function (m, s) { m[s.layer] = (m[s.layer] || 0) + 1; return m; }, {})
        };
      }
    };
  })();
  window.NG7Sky = Sky;
  var logoBtn = document.getElementById("logoBtn");
  var brandBtn = document.querySelector(".brand-glass");
  var pressTimer = null, longPressFired = false, suppressClick = false;
  function cancelPress() { if (pressTimer) { clearTimeout(pressTimer); pressTimer = null; } }
  logoBtn.addEventListener("pointerdown", function () {
    longPressFired = false;
    cancelPress();
    pressTimer = setTimeout(function () {
      longPressFired = true; suppressClick = true;
      endLogoEffect(true);
      enterSpaceMode();
    }, 1000);
  });
  ["pointerup", "pointerleave", "pointercancel"].forEach(function (ev) {
    logoBtn.addEventListener(ev, cancelPress);
  });
  logoBtn.addEventListener("contextmenu", function (e) { e.preventDefault(); });
  /* one logo effect only: Solar System Cinematic Experience (36s, 6 scenes),
     tap advances scene / tap planet focuses, 7s rest after */
  var LOGO_FX = [{ id: "galaxy", dur: Math.max(8, (CONFIG.appearance.showSeconds || 36)) * 1000 }]; /* v73 Admin show length */
  var LOGO_COOLDOWN = 7000;
  var fxActive = null, fxStart = 0, fxRaf = 0;
  var fxHandledAt = -1000, fxCooldownUntil = 0;
  try {
    fxCooldownUntil = parseInt(store.get("ng7-logo-fx-cooldown"), 10) || 0;
    store.remove("ng7-logo-fx-last");
    store.remove("ng7-logo-fx-index");
  } catch (e) {   }
  function fxPersist() {
    try { store.set("ng7-logo-fx-cooldown", String(fxCooldownUntil)); }
    catch (e) {   }
  }
  var fxCanvas = document.createElement("canvas");
  fxCanvas.className = "logo-fx";
  fxCanvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(fxCanvas);
  var fxCtx = fxCanvas.getContext("2d");
  /* v56 cinematic state + elegant minimal controls */
  var fxSim = 0, fxElapsed = 0, fxPrevNow = 0, fxPaused = false, fxFree = false;
  var fxFocus = -2, freeZoom = 1, freeRot = 0, freeTilt = 0, fxLow = false;
  var fxBodies = [], fxSceneIdx = -1, fxDrag = null, fxPinch = 0;
  var FX_SCENES = [
    { at: 0, en: "01 — THE REVELATION", ar: "01 — الكشف", fr: "01 — LA RÉVÉLATION" },
    { at: .14, en: "02 — THE ORBIT", ar: "02 — المدار", fr: "02 — L'ORBITE" },
    { at: .30, en: "03 — INNER PLANETS", ar: "03 — الكواكب الداخلية", fr: "03 — PLANÈTES INTERNES" },
    { at: .52, en: "04 — THE GIANTS", ar: "04 — العمالقة", fr: "04 — LES GÉANTES" },
    { at: .74, en: "05 — THE OUTER PLANETS", ar: "05 — الكواكب الخارجية", fr: "05 — PLANÈTES EXTERNES" },
    { at: .88, en: "06 — THE GRAND REVEAL", ar: "06 — الكشف الكبير", fr: "06 — LA GRANDE RÉVÉLATION" }
  ];
  var fxUI = document.createElement("div");
  fxUI.className = "fx-ui"; fxUI.setAttribute("aria-hidden", "true"); /* v57 controls above dock */
  fxUI.innerHTML = '<div class="fx-caption"></div><div class="fx-controls">' +
    '<button type="button" data-fx="pause"><i>❚❚</i><span></span></button>' +
    '<button type="button" data-fx="mode"><i>◎</i><span></span></button>' +
    '<button type="button" data-fx="overview"><i>⌂</i><span></span></button>' +
    '<button type="button" data-fx="close"><i>✕</i><span></span></button></div>';
  document.body.appendChild(fxUI);
  var fxCaption = fxUI.querySelector(".fx-caption");
  function fxLabelList() {
    return { en: ["Pause", "Free", "Overview", "Close"],
             ar: ["إيقاف", "حر", "شاملة", "إغلاق"],
             fr: ["Pause", "Libre", "Vue", "Fermer"] }[lang] ||
           ["Pause", "Free", "Overview", "Close"];
  }
  function fxLabels() {
    var L = fxLabelList();
    fxUI.querySelectorAll("button").forEach(function (b, i) {
      b.title = L[i]; b.setAttribute("aria-label", L[i]);
      b.querySelector("span").textContent = L[i];
    });
  }
  function fxSyncButtons() {
    fxUI.querySelectorAll("button").forEach(function (b) {
      var act = b.getAttribute("data-fx");
      if (act === "pause") {
        b.querySelector("i").textContent = fxPaused ? "▶" : "❚❚";
        b.classList.toggle("on", fxPaused);
      } else if (act === "mode") b.classList.toggle("on", fxFree);
      else if (act === "overview")
        b.classList.toggle("on", fxFree && fxFocus === -1 && freeZoom === 1);
    });
  }
  function fxFlash(text) {
    fxCaption.textContent = text;
    fxCaption.classList.remove("show"); void fxCaption.offsetWidth;
    fxCaption.classList.add("show");
  }
  /* v59: act on pointerdown (instant), dedupe PER BUTTON only — the old
     global 350ms lock swallowed real taps on other buttons, and overview
     had no visible state, so buttons felt dead on the phone. */
  var fxBtnAt = {};
  function fxButton(e) {
    var b = e.target.closest ? e.target.closest("button[data-fx]") : null;
    if (!b || !fxActive) return;
    e.preventDefault(); e.stopPropagation();
    var act = b.getAttribute("data-fx");
    var now = performance.now();
    if (now - (fxBtnAt[act] || 0) < 500) return; /* same-button echo only */
    fxBtnAt[act] = now;
    b.classList.add("pressed");
    setTimeout(function () { b.classList.remove("pressed"); }, 220);
    blip("click");
    var L = fxLabelList();
    if (act === "pause") {
      fxPaused = !fxPaused;
      fxFlash(fxPaused ? L[0] + " ❚❚" : "▶");
    } else if (act === "mode") {
      fxFree = !fxFree; if (fxFree && fxFocus === -2) fxFocus = -1;
      fxFlash(fxFree ? L[1] + " ◎" : "NG7");
    } else if (act === "overview") {
      fxFree = true; fxFocus = -1; freeZoom = 1; freeRot = 0; freeTilt = 0;
      fxFlash(L[2] + " ⌂");
    } else if (act === "close") { endLogoEffect(); return; }
    fxSyncButtons();
  }
  fxUI.addEventListener("pointerdown", fxButton);
  fxUI.addEventListener("touchstart", fxButton, { passive: false });
  fxUI.addEventListener("click", fxButton);
  var bgStars = [];
  for (var bi2 = 0; bi2 < 300; bi2++)
    bgStars.push({ x: Math.random(), y: Math.random(), s: 0.35 + Math.random() * 1.25,
                   o: 0.18 + Math.random() * 0.72, z: bi2 % 3, tw: Math.random() * 6.283 });
  /* orbital system (reel recreation): o = orbit radius x min(W,H),
     w = angular speed rad/s, ph = start phase, r = planet radius x min(W,H) */
  var PLANETS = [
    { o: 0.090, w: .55, ph: 2.45, r: 0.010, c1: "#b8ab98", c2: "#4a443c", type: "mercury", atm: "rgba(220,205,180," },
    { o: 0.140, w: .42, ph: 5.55, r: 0.016,  c1: "#d9bd8a", c2: "#77603c", type: "venus", atm: "rgba(250,220,165," },
    { o: 0.190, w: .34, ph: 4.49, r: 0.018,  c1: "#8fb4cc", c2: "#1e3d5c", type: "earth", atm: "rgba(140,195,255," },
    { o: 0.240, w: .27, ph: 3.65, r: 0.014,  c1: "#c98a66", c2: "#5f3120", type: "mars", atm: "rgba(240,175,135," },
    { o: 0.320, w: .175, ph: 2.95, r: 0.040, c1: "#d3ba96", c2: "#71563a", type: "jupiter", atm: "rgba(245,222,180," },
    { o: 0.380, w: .128, ph: 3.40, r: 0.033, c1: "#d8c69c", c2: "#77683f", type: "saturn", ring: true, atm: "rgba(248,230,185," },
    { o: 0.420, w: .092, ph: 1.55, r: 0.023, c1: "#9fc2c4", c2: "#3d5f68", type: "uranus", atm: "rgba(175,230,235," },
    { o: 0.460, w: .072, ph: 4.35, r: 0.022, c1: "#8aa6cc", c2: "#263f66", type: "neptune", atm: "rgba(150,185,255," }
  ];
  var ORBIT_ROT = -0.07;
  function galSeed(seed) {
    return function () { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  }
  function galCanvas(w, h) {
    var cv = document.createElement("canvas");
    cv.width = Math.max(2, Math.round(w)); cv.height = Math.max(2, Math.round(h));
    return cv;
  }
  function planetSprite(pl, pr, idx) {
    var ss = pr < 22 ? 3 : 2, pad = pr * (pl.ring ? 2.25 : 1.55);
    var cv = galCanvas(pad * 2 * ss, pad * 2 * ss), g = cv.getContext("2d");
    g.scale(ss, ss); g.translate(pad, pad);
    var rnd = galSeed(977 + idx * 131), i, x, y;
    function ringArc(front) {
      var bands = [[2.02, .10, .30], [1.88, .13, .55], [1.72, .09, .38], [1.58, .07, .22]];
      bands.forEach(function (b) {
        g.strokeStyle = "rgba(238,222,182," + b[2] + ")";
        g.lineWidth = Math.max(.7, pr * b[1]);
        g.beginPath();
        g.ellipse(0, 0, pr * b[0], pr * b[0] * .27, -0.16,
                  front ? Math.PI * .03 : Math.PI * 1.03,
                  front ? Math.PI * .97 : Math.PI * 1.97);
        g.stroke();
      });
    }
    if (pl.ring) ringArc(false);
    var halo = g.createRadialGradient(0, 0, pr * .8, 0, 0, pr * 1.5);
    halo.addColorStop(0, pl.atm + ".07)"); halo.addColorStop(1, pl.atm + "0)");
    g.fillStyle = halo; g.beginPath(); g.arc(0, 0, pr * 1.5, 0, 6.283); g.fill();
    var base = g.createRadialGradient(0, 0, pr * .08, 0, 0, pr * 1.18);
    base.addColorStop(0, pl.c1); base.addColorStop(.72, pl.c1); base.addColorStop(1, pl.c2);
    g.fillStyle = base; g.beginPath(); g.arc(0, 0, pr, 0, 6.283); g.fill();
    g.save(); g.beginPath(); g.arc(0, 0, pr, 0, 6.283); g.clip();
    function blob(bx, by, rx, ry, rot, col, a) {
      g.globalAlpha = a; g.fillStyle = col; g.beginPath();
      g.ellipse(bx, by, rx, ry, rot, 0, 6.283); g.fill(); g.globalAlpha = 1;
    }
    function wavyBand(off, thick, col, a, amp) {
      g.globalAlpha = a; g.fillStyle = col; g.beginPath();
      for (x = -pr; x <= pr; x += 2) {
        y = off * pr + Math.sin(x / pr * 3.1 + idx + off * 7) * pr * amp;
        if (x === -pr) g.moveTo(x, y); else g.lineTo(x, y);
      }
      for (x = pr; x >= -pr; x -= 2)
        g.lineTo(x, off * pr + thick * pr + Math.sin(x / pr * 3.1 + idx + off * 7) * pr * amp);
      g.closePath(); g.fill(); g.globalAlpha = 1;
    }
    if (pl.type === "mercury" || pl.type === "mars") {
      for (i = 0; i < 170; i++)
        blob((rnd() * 2 - 1) * pr * .92, (rnd() * 2 - 1) * pr * .92,
             pr * (.03 + rnd() * .10), pr * (.025 + rnd() * .08), rnd() * 3,
             pl.type === "mars" ? "#9c5638" : "#8a7f6e", .16 + rnd() * .22);
      if (pl.type === "mars") {
        blob(-pr * .2, pr * .42, pr * .62, pr * .24, .15, "#6e3a26", .34);
        blob(0, -pr * .94, pr * .34, pr * .14, 0, "#fff4e8", .8);
      }
    } else if (pl.type === "venus") {
      [-.62, -.34, -.05, .26, .56].forEach(function (o, j) {
        wavyBand(o, .17, j % 2 ? "#d9b47e" : "#fff0cd", .30, .05);
      });
    } else if (pl.type === "earth") {
      blob(-pr * .34, -pr * .28, pr * .46, pr * .32, .5, "#6f9e68", .78);
      blob(pr * .30, pr * .38, pr * .38, pr * .26, -.4, "#7fae72", .72);
      blob(pr * .52, -pr * .42, pr * .26, pr * .20, .3, "#8a9a63", .62);
      blob(-pr * .58, pr * .48, pr * .24, pr * .17, -.2, "#74996b", .6);
      for (i = 0; i < 48; i++)
        blob((rnd() * 2 - 1) * pr * .9, (rnd() * 2 - 1) * pr * .9,
             pr * (.16 + rnd() * .3), pr * (.05 + rnd() * .09), (rnd() - .5) * .7,
             "#ffffff", .20 + rnd() * .30);
      blob(0, -pr * .96, pr * .48, pr * .17, 0, "#ffffff", .9);
      blob(0, pr * .97, pr * .4, pr * .15, 0, "#eef6ff", .85);
    } else if (pl.type === "jupiter" || pl.type === "saturn") {
      var cols = pl.type === "jupiter"
        ? ["#c49a68", "#f6e8c8", "#b38154", "#ecd3a8", "#c99f6d", "#f2e2bc"]
        : ["#d9c08c", "#f7ecc6", "#c8ab72", "#efe0b4", "#d3ba84"];
      cols.forEach(function (col, j) {
        wavyBand(-.85 + j * (1.7 / cols.length), 1.7 / cols.length, col,
                 pl.type === "jupiter" ? .5 : .38, .018);
      });
      if (pl.type === "jupiter") {
        blob(pr * .34, pr * .36, pr * .30, pr * .17, 0, "#c4744e", .78);
        blob(pr * .34, pr * .36, pr * .20, pr * .105, 0, "#d98d5f", .8);
        for (i = 0; i < 12; i++)
          blob((rnd() * 2 - 1) * pr, (rnd() * 2 - 1) * pr * .8,
               pr * (.1 + rnd() * .22), pr * .035, 0, "#fff6e0", .16);
      }
    } else {
      [-.5, -.16, .2, .54].forEach(function (o, j) {
        wavyBand(o, .15, j % 2 ? "#ffffff" : pl.c2, pl.type === "neptune" ? .22 : .13, .03);
      });
      if (pl.type === "neptune") blob(-pr * .18, -pr * .3, pr * .34, pr * .19, -.15, "#243d70", .55);
      blob(0, -pr * .95, pr * .42, pr * .14, 0, "#ffffff", .35);
    }
    var limbP = g.createRadialGradient(0, 0, pr * .55, 0, 0, pr);
    limbP.addColorStop(0, "rgba(0,0,0,0)"); limbP.addColorStop(1, "rgba(0,0,0,.42)");
    g.fillStyle = limbP; g.fillRect(-pr, -pr, pr * 2, pr * 2);
    g.restore();
    if (pl.ring) ringArc(true);
    return { cv: cv, half: pad, pr: pr, ss: ss };
  }
  function sunSprite(sunR) {
    var pad = sunR * 5.6, cv = galCanvas(pad * 2, pad * 2), g = cv.getContext("2d");
    g.translate(pad, pad);
    var rnd = galSeed(4242), i;
    var corona = g.createRadialGradient(0, 0, 0, 0, 0, pad);
    corona.addColorStop(0, "rgba(255,246,214,.98)");
    corona.addColorStop(.16, "rgba(252,214,145,.40)");
    corona.addColorStop(.38, "rgba(238,175,98,.12)");
    corona.addColorStop(.68, "rgba(215,140,70,.07)");
    corona.addColorStop(1, "rgba(215,140,70,0)");
    g.fillStyle = corona; g.beginPath(); g.arc(0, 0, pad, 0, 6.283); g.fill();
    for (i = 0; i < 64; i++) {
      var ang = (i / 64) * 6.283 + rnd() * .05;
      var len = sunR * (1.7 + Math.pow(rnd(), 2) * 3.1);
      var wid = .006 + rnd() * .016;
      var ray = g.createLinearGradient(0, 0, Math.cos(ang) * len, Math.sin(ang) * len);
      ray.addColorStop(0, "rgba(255,232,180," + (.10 + rnd() * .13) + ")");
      ray.addColorStop(1, "rgba(255,210,140,0)");
      g.fillStyle = ray; g.beginPath(); g.moveTo(0, 0);
      g.lineTo(Math.cos(ang - wid) * len, Math.sin(ang - wid) * len);
      g.lineTo(Math.cos(ang + wid) * len, Math.sin(ang + wid) * len);
      g.closePath(); g.fill();
    }
    var streak = g.createLinearGradient(-pad, 0, pad, 0);
    streak.addColorStop(0, "rgba(255,225,170,0)");
    streak.addColorStop(.5, "rgba(255,240,205,.15)");
    streak.addColorStop(1, "rgba(255,225,170,0)");
    g.fillStyle = streak;
    g.beginPath(); g.ellipse(0, 0, pad, sunR * .16, 0, 0, 6.283); g.fill();
    var disc = g.createRadialGradient(-sunR * .32, -sunR * .32, sunR * .08, 0, 0, sunR);
    disc.addColorStop(0, "#fffdf2"); disc.addColorStop(.45, "#ffedb8");
    disc.addColorStop(.82, "#ffc978"); disc.addColorStop(1, "#e8933f");
    g.fillStyle = disc; g.beginPath(); g.arc(0, 0, sunR, 0, 6.283); g.fill();
    g.save(); g.beginPath(); g.arc(0, 0, sunR, 0, 6.283); g.clip();
    for (i = 0; i < 620; i++) {
      var a2 = rnd() * 6.283, d2 = Math.sqrt(rnd()) * sunR * .96;
      g.globalAlpha = .05 + rnd() * .10;
      g.fillStyle = rnd() < .5 ? "#fff8dc" : "#e89a4e";
      g.beginPath();
      g.arc(Math.cos(a2) * d2, Math.sin(a2) * d2, .6 + rnd() * sunR * .045, 0, 6.283);
      g.fill();
    }
    g.globalAlpha = 1;
    var limb = g.createRadialGradient(0, 0, sunR * .55, 0, 0, sunR);
    limb.addColorStop(0, "rgba(190,105,35,0)"); limb.addColorStop(1, "rgba(190,105,35,.38)");
    g.fillStyle = limb; g.fillRect(-sunR, -sunR, sunR * 2, sunR * 2);
    g.restore();
    return { cv: cv, half: pad };
  }
  function milkyLayer(W, H, layer) {
    /* diagonal Milky Way band, pre-rendered: layer 0 = soft glow + far stars,
       layer 1 = dust grains + dark lanes + bright band stars */
    var cv = galCanvas(W, H), g = cv.getContext("2d");
    var rnd = galSeed(20240 + layer * 977);
    var diag = Math.hypot(W, H), ang = Math.atan2(H, W) * 0.82 + 0.16;
    var ux = Math.cos(ang), uy = Math.sin(ang), vx = -uy, vy = ux;
    var cx0 = W * 0.46, cy0 = H * 0.42, bandW = Math.min(W, H) * 0.30;
    function bandPoint(spread) {
      var t = (rnd() * 2 - 1) * diag * 0.62;
      var off = (rnd() + rnd() + rnd() - 1.5) / 1.5 * bandW * spread;
      return [cx0 + ux * t + vx * off, cy0 + uy * t + vy * off, off];
    }
    var i, pt, r, gr;
    if (layer === 0) {
      for (i = 0; i < 46; i++) {
        pt = bandPoint(1.15); r = bandW * (0.55 + rnd() * 1.15);
        gr = g.createRadialGradient(pt[0], pt[1], 0, pt[0], pt[1], r);
        var warm = rnd() < 0.52;
        gr.addColorStop(0, warm ? "rgba(216,196,168,.075)" : "rgba(168,188,222,.070)");
        gr.addColorStop(1, "rgba(160,175,205,0)");
        g.fillStyle = gr; g.beginPath(); g.arc(pt[0], pt[1], r, 0, 6.283); g.fill();
      }
      for (i = 0; i < 900; i++) {
        pt = bandPoint(1.5);
        g.globalAlpha = 0.10 + rnd() * 0.5;
        g.fillStyle = rnd() < 0.4 ? "#e8ddc8" : "#dbe6f5";
        g.beginPath(); g.arc(pt[0], pt[1], 0.35 + rnd() * 0.85, 0, 6.283); g.fill();
      }
      g.globalAlpha = 1;
    } else {
      for (i = 0; i < 1500; i++) {
        pt = bandPoint(0.92);
        var core = 1 - Math.min(1, Math.abs(pt[2]) / bandW);
        g.globalAlpha = (0.08 + rnd() * 0.55) * (0.35 + core * 0.65);
        g.fillStyle = rnd() < 0.55 ? "#efe0c2" : "#d7e4f6";
        g.beginPath(); g.arc(pt[0], pt[1], 0.4 + rnd() * 1.35, 0, 6.283); g.fill();
      }
      g.globalAlpha = 1;
      for (i = 0; i < 30; i++) { /* dark dust lanes eating into the band */
        pt = bandPoint(0.55); r = bandW * (0.16 + rnd() * 0.34);
        gr = g.createRadialGradient(pt[0], pt[1], 0, pt[0], pt[1], r);
        gr.addColorStop(0, "rgba(0,0,0,.34)"); gr.addColorStop(1, "rgba(0,0,0,0)");
        g.fillStyle = gr;
        g.beginPath(); g.ellipse(pt[0], pt[1], r * 1.9, r * 0.55, ang, 0, 6.283); g.fill();
      }
      for (i = 0; i < 90; i++) { /* a few bright band stars with soft halo */
        pt = bandPoint(1.25); r = 2.2 + rnd() * 4.5;
        gr = g.createRadialGradient(pt[0], pt[1], 0, pt[0], pt[1], r);
        gr.addColorStop(0, "rgba(255,250,238,.85)"); gr.addColorStop(0.25, "rgba(240,232,214,.28)");
        gr.addColorStop(1, "rgba(240,232,214,0)");
        g.fillStyle = gr; g.beginPath(); g.arc(pt[0], pt[1], r, 0, 6.283); g.fill();
      }
    }
    return cv;
  }
  var galArt = null, galKey = "";
  function buildGalaxyArt(W, H) {
    /* v85 height quantized: URL-bar wobble mid-show used to rebuild
       every sprite (spiral 2600 pts, planets, sun) in one hitch */
    var key = W + "x" + Math.round(H / 160) * 160;
    if (galArt && galKey === key) return galArt;
    var U = Math.min(W, H);
    var grain = galCanvas(140, 140), gg = grain.getContext("2d");
    var img = gg.createImageData(140, 140), rnd = galSeed(777);
    for (var i = 0; i < img.data.length; i += 4) {
      var v = 118 + Math.floor(rnd() * 120);
      img.data[i] = v; img.data[i + 1] = v; img.data[i + 2] = v;
      img.data[i + 3] = Math.floor(rnd() * 26);
    }
    gg.putImageData(img, 0, 0);
    var spiral = galCanvas(U * 0.62, U * 0.62), sg = spiral.getContext("2d");
    sg.translate(U * 0.31, U * 0.31); sg.scale(1, 0.42);
    var srnd = galSeed(9091);
    for (var si = 0; si < 2600; si++) {
      var arm = si % 2, tt = Math.pow(srnd(), 0.72);
      var sang = arm * Math.PI + tt * 4.4 + (srnd() - .5) * (0.55 - tt * 0.3);
      var srad = tt * U * 0.29;
      sg.globalAlpha = (1 - tt) * 0.75 + 0.08;
      sg.fillStyle = srnd() < 0.45 ? "#e9e2d2" : (srnd() < 0.5 ? "#b9cbe8" : "#d8c4e2");
      sg.beginPath();
      sg.arc(Math.cos(sang) * srad, Math.sin(sang) * srad,
             0.4 + srnd() * (1.7 - tt), 0, 6.283);
      sg.fill();
    }
    sg.globalAlpha = 1;
    var core = sg.createRadialGradient(0, 0, 0, 0, 0, U * 0.075);
    core.addColorStop(0, "rgba(255,246,222,.95)");
    core.addColorStop(.5, "rgba(240,214,170,.35)");
    core.addColorStop(1, "rgba(240,214,170,0)");
    sg.fillStyle = core; sg.beginPath(); sg.arc(0, 0, U * 0.075, 0, 6.283); sg.fill();
    var belt = [], brnd = galSeed(5150);
    for (var bi3 = 0; bi3 < 340; bi3++)
      belt.push({ a: brnd() * 6.283, r: 0.272 + (brnd() + brnd() - 1) * 0.016,
                  s: 0.5 + brnd() * 1.5, o: 0.25 + brnd() * 0.65,
                  w: 0.20 + brnd() * 0.05 });
    var motes = [], mrnd = galSeed(3141);
    for (var mi = 0; mi < 70; mi++)
      motes.push({ x: mrnd(), y: mrnd(), z: 0.3 + mrnd() * 0.7,
                   s: 0.6 + mrnd() * 1.8, o: 0.10 + mrnd() * 0.4 });
    galArt = {
      spiral: spiral, belt: belt, motes: motes,
      sun: sunSprite(U * 0.115),
      planets: PLANETS.map(function (pl, j) {
        return planetSprite(pl, Math.max(10, pl.r * U * 4.6), j);
      }),
      milky: [milkyLayer(W, H, 0), milkyLayer(W, H, 1)],
      grain: fxCtx.createPattern(grain, "repeat")
    };
    /* v85 nebula tints + vignette pre-rendered once (was 4 full-screen
       radial gradients created every frame) */
    var tint = galCanvas(W, H), tg = tint.getContext("2d");
    [[.16, .20, .34, "120,140,220"], [.86, .66, .30, "170,130,200"],
     [.72, .14, .24, "220,170,130"]].forEach(function (nb) {
      var ng = tg.createRadialGradient(W * nb[0], H * nb[1], 0,
                                       W * nb[0], H * nb[1], U * nb[2]);
      ng.addColorStop(0, "rgba(" + nb[3] + ",.045)");
      ng.addColorStop(1, "rgba(" + nb[3] + ",0)");
      tg.fillStyle = ng; tg.fillRect(0, 0, W, H);
    });
    galArt.tint = tint;
    var vigC = galCanvas(W, H), vg = vigC.getContext("2d");
    var vigG = vg.createRadialGradient(W / 2, H / 2, U * .46,
                                        W / 2, H / 2, Math.hypot(W, H) * .62);
    vigG.addColorStop(0, "rgba(0,0,0,0)");
    vigG.addColorStop(1, "rgba(0,0,0,.50)");
    vg.fillStyle = vigG; vg.fillRect(0, 0, W, H);
    galArt.vig = vigC;
    galKey = key;
    return galArt;
  }
  function fxResize() {
    var dpr = Math.min(devicePixelRatio || 1, innerWidth < 760 ? 1.25 : 2); /* adaptive quality v63 phone */
    var tw = Math.round(innerWidth * dpr), th = Math.round(innerHeight * dpr);
    /* v85 URL-bar height wobble no longer resets the show canvas */
    if (fxCanvas.width !== tw) fxCanvas.width = tw;
    if (Math.abs(fxCanvas.height - th) > 140 * dpr) fxCanvas.height = th;
    fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  addEventListener("resize", fxResize); fxResize();
  function prebuildGalaxy() {
    try {
      buildGalaxyArt(innerWidth, innerHeight);
    } catch (e) {   }
  }
  if (window.requestIdleCallback) requestIdleCallback(prebuildGalaxy, { timeout: 2500 });
  else setTimeout(prebuildGalaxy, 1400);
  function setLogoTransform(t, o) {
    [logoBtn].forEach(function (el) {
      if (!el) return;
      el.style.transform = t || "";
      el.style.opacity = o == null ? "" : o;
    });
  }
  function easeIO(p) { return p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; }
  function clamp01(v) { return Math.max(0, Math.min(1, v)); }
  function seg(p, a, b) { return easeIO(clamp01((p - a) / (b - a))); }
  function startLogoEffect() {
    if (fxActive || Date.now() < fxCooldownUntil) return false;
    fxActive = LOGO_FX[0]; fxStart = performance.now();
    fxSim = 0; fxElapsed = 0; fxPrevNow = 0; fxPaused = false; fxFree = false;
    fxFocus = -2; freeZoom = 1; freeRot = 0; freeTilt = 0; fxSceneIdx = -1;
    camSm = null; fxLow = false; /* v85 fresh camera + quality each show */
    fxLabels();
    fxSyncButtons();
    document.body.appendChild(fxUI); /* v59 topmost DOM node, nothing above */
    document.body.classList.add("fx-on", "fx-galaxy"); fxUI.setAttribute("aria-hidden", "false");
    blip("fx-galaxy");
    cancelAnimationFrame(fxRaf);
    fxRaf = requestAnimationFrame(fxFrame);
    return true;
  }
  function endLogoEffect(instant) {
    if (!fxActive) return;
    fxActive = null;
    cancelAnimationFrame(fxRaf);
    fxCtx.clearRect(0, 0, innerWidth, innerHeight);
    document.body.classList.remove("fx-on", "fx-galaxy"); fxUI.setAttribute("aria-hidden", "true");
    setLogoTransform("", null);
    fxCooldownUntil = Date.now() + LOGO_COOLDOWN;
    fxPersist();
  }
  /* camera keyframes: [p, focus(-1 sun/system, 0-7 planet), zoom, tilt, rot]
     curved dolly/orbit travel between planets, smooth interpolation + inertia */
  var FX_KEYS = [
    [0, -1, .80, .42, -.10], [.07, -1, 1.02, .40, -.05],
    [.14, -1, 2.05, .33, .02], [.20, -1, 1.50, .47, .10],
    [.30, -1, 1.12, .53, .16], [.38, 2, 5.2, .37, .22],
    [.46, 3, 4.6, .45, .28], [.54, 4, 3.4, .34, .34],
    [.66, 5, 3.6, .50, .40], [.76, 7, 4.6, .41, .46],
    [.84, 6, 4.2, .47, .50], [.92, -1, 1.06, .44, .54],
    [1, -1, .94, .42, .56]
  ];
  var FX_SPIN = [.05, -.03, .16, .14, .30, .26, -.12, .15]; /* axial rotation */
  var camSm = null; /* smoothed camera (inertia, never jumps) */
  function fxCamera(p) {
    var a = FX_KEYS[0], b = FX_KEYS[FX_KEYS.length - 1], i;
    for (i = 0; i < FX_KEYS.length - 1; i++)
      if (p >= FX_KEYS[i][0] && p <= FX_KEYS[i + 1][0]) { a = FX_KEYS[i]; b = FX_KEYS[i + 1]; break; }
    var q = easeIO(clamp01((p - a[0]) / Math.max(.0001, b[0] - a[0])));
    return { fa: a[1], fb: b[1], q: q,
             zoom: Math.exp(Math.log(a[2]) + (Math.log(b[2]) - Math.log(a[2])) * q),
             tilt: a[3] + (b[3] - a[3]) * q, rot: a[4] + (b[4] - a[4]) * q };
  }
  function fxFallback(W, H) {
    /* v90 last-resort scene: if sprite art ever fails on a device,
       draw the sun + planets directly — the show is never empty */
    var U = Math.min(W, H), cx = W / 2, cy = H * .47;
    fxCtx.fillStyle = "#000"; fxCtx.fillRect(0, 0, W, H);
    var glow = fxCtx.createRadialGradient(cx, cy, 0, cx, cy, U * .3);
    glow.addColorStop(0, "rgba(255,240,200,.95)");
    glow.addColorStop(.25, "rgba(252,214,145,.35)");
    glow.addColorStop(1, "rgba(252,214,145,0)");
    fxCtx.fillStyle = glow; fxCtx.beginPath(); fxCtx.arc(cx, cy, U * .3, 0, 6.283); fxCtx.fill();
    fxCtx.fillStyle = "#ffedb8"; fxCtx.beginPath();
    fxCtx.arc(cx, cy, Math.max(10, U * .052), 0, 6.283); fxCtx.fill();
    PLANETS.forEach(function (pl) {
      var th = pl.ph + fxSim * pl.w;
      var x = cx + Math.cos(th) * pl.o * U * 1.6;
      var y = cy + Math.sin(th) * pl.o * U * 1.6 * .45;
      fxCtx.fillStyle = pl.c1; fxCtx.beginPath();
      fxCtx.arc(x, y, Math.max(4, pl.r * U * 1.6), 0, 6.283); fxCtx.fill();
    });
  }
  function fxFrame(now) {
    try { fxFrameInner(now); }
    catch (e) {
      if (!fxActive) return;
      try { fxFallback(innerWidth, innerHeight); } catch (e2) {   }
      fxRaf = requestAnimationFrame(fxFrame);
    }
  }
  function fxFrameInner(now) {
    if (!fxActive) return;
    var dur = prefs.reduceMotion ? 900 : fxActive.dur;
    var dt = fxPrevNow ? Math.min(80, now - fxPrevNow) : 16;
    fxPrevNow = now;
    if (dt > 30) fxLow = true; /* adaptive quality on slow devices */
    if (!fxPaused) {
      fxSim += dt / 1000;
      if (!fxFree) fxElapsed += dt;
    }
    var p = clamp01(fxElapsed / dur);
    var W = innerWidth, H = innerHeight;
    fxCtx.clearRect(0, 0, W, H);
    if (prefs.reduceMotion) {
      setLogoTransform("", 0.55 + 0.45 * Math.abs(Math.sin(p * Math.PI)));
    } else {
      var fadeIn = seg(p, 0, .018), fadeOut = fxFree ? 1 : 1 - seg(p, .965, 1); /* v90 sun/planets present from the first moment, never an empty ring */
      var alpha = Math.min(fadeIn, fadeOut);
      var tSec = fxSim, U = Math.min(W, H);
      var art = buildGalaxyArt(W, H);
      fxCtx.fillStyle = "rgba(0,0,0," + (0.985 * alpha) + ")";
      fxCtx.fillRect(0, 0, W, H);
      var camK = fxCamera(p);
      var tiltNow = Math.max(.22, Math.min(.68, camK.tilt + (fxFree ? freeTilt : 0)));
      var camRot = camK.rot + (fxFree ? freeRot : 0);
      var zoom = camK.zoom * (fxFree ? freeZoom : 1);
      /* world positions (orbit radius in U units, tilted plane) */
      var raw = PLANETS.map(function (pl, j) {
        var th = pl.ph + tSec * pl.w;
        return { pl: pl, j: j, th: th, depth: (Math.sin(th) + 1) / 2,
                 wx: Math.cos(th) * pl.o, wy: Math.sin(th) * pl.o * tiltNow };
      });
      function focusPt(f) { return f < 0 ? { x: 0, y: 0 } : { x: raw[f].wx, y: raw[f].wy }; }
      var fA = focusPt(camK.fa), fB = focusPt(camK.fb);
      var foc = fxFree ? focusPt(fxFocus < 0 ? -1 : fxFocus)
        : { x: fA.x + (fB.x - fA.x) * camK.q, y: fA.y + (fB.y - fA.y) * camK.q };
      if (!camSm) camSm = { x: foc.x, y: foc.y, zoom: zoom, rot: camRot };
      /* camera keeps gliding even while paused so overview/mode taps are
         visibly answered (planets stay frozen) */
      var k = Math.max(.14, 1 - Math.pow(.0018, dt / 1000)); /* inertia */
      camSm.x += (foc.x - camSm.x) * k; camSm.y += (foc.y - camSm.y) * k;
      camSm.zoom += (zoom - camSm.zoom) * k; camSm.rot += (camRot - camSm.rot) * k;
      var scale = U * camSm.zoom, ca = Math.cos(ORBIT_ROT + camSm.rot),
          sa = Math.sin(ORBIT_ROT + camSm.rot);
      function proj(wx, wy) {
        var dx = wx - camSm.x, dy = wy - camSm.y;
        return { x: W / 2 + (dx * ca - dy * sa) * scale,
                 y: H * .47 + (dx * sa + dy * ca) * scale };
      }
      var sunP = proj(0, 0), sunX = sunP.x, sunY = sunP.y;
      var sunR = Math.max(6, U * .052 * camSm.zoom);
      var bodies = raw.map(function (b) {
        var s2 = proj(b.wx, b.wy);
        var appear = seg(p, b.j * .002, .02 + b.j * .002); /* v90 solid reveal immediately */
        return { pl: b.pl, j: b.j, th: b.th, depth: b.depth, appear: appear,
                 x: s2.x, y: s2.y,
                 pr: Math.max(2.2, b.pl.r * scale) * (0.92 + b.depth * 0.18) };
      });
      fxBodies = bodies;
      /* scene caption */
      var sIdx = 0;
      FX_SCENES.forEach(function (sc, i) { if (p >= sc.at) sIdx = i; });
      if (sIdx !== fxSceneIdx) {
        fxSceneIdx = sIdx;
        fxCaption.textContent = FX_SCENES[sIdx][lang] || FX_SCENES[sIdx].en;
        fxCaption.classList.remove("show"); void fxCaption.offsetWidth;
        fxCaption.classList.add("show");
      }
      /* background: milky way, nebula, spiral, layered stars (parallax) */
      fxCtx.save(); fxCtx.globalAlpha = alpha;
      var parX = -camSm.x * U * .18, parY = -camSm.y * U * .18;
      fxCtx.drawImage(art.milky[0], -W * .12 + parX, -H * .12 + parY, W * 1.24, H * 1.24);
      /* v85 background stars batched by layer x alpha bucket */
      for (var bz = 0; bz < 3; bz++) {
        fxCtx.fillStyle = bz === 2 ? "#f2f5fb" : "#dbe3f0";
        for (var bb = 0; bb < 6; bb++) {
          fxCtx.globalAlpha = alpha * (bb + 0.5) / 6;
          fxCtx.beginPath();
          var anyBg = false;
          for (var bsi = 0; bsi < bgStars.length; bsi++) {
            var st = bgStars[bsi];
            if (st.z !== bz) continue;
            var tw = .82 + .18 * Math.sin(now * .0006 + st.tw);
            if (Math.min(5, (st.o * tw * 6) | 0) !== bb) continue;
            anyBg = true;
            var bx2 = st.x * W * 1.24 - W * .12 + parX * (st.z + 1) * .5;
            var by2 = st.y * H * 1.24 - H * .12 + parY * (st.z + 1) * .5;
            fxCtx.moveTo(bx2 + st.s, by2);
            fxCtx.arc(bx2, by2, st.s, 0, 6.283);
          }
          if (anyBg) fxCtx.fill();
        }
      }
      fxCtx.globalAlpha = alpha * .52;
      fxCtx.drawImage(art.milky[1], -W * .12 + parX, -H * .12 + parY, W * 1.24, H * 1.24);
      fxCtx.globalAlpha = alpha;
      fxCtx.drawImage(art.tint, parX, parY, W, H); /* v85 pre-rendered */
      fxCtx.save(); fxCtx.globalAlpha = alpha * .34;
      fxCtx.translate(W * .76 + parX, H * .15 + parY);
      fxCtx.rotate(-.5 + tSec * .008);
      fxCtx.drawImage(art.spiral, -U * .24, -U * .24, U * .48, U * .48);
      fxCtx.restore(); fxCtx.restore();
      /* orbital hairlines */
      fxCtx.save(); fxCtx.globalAlpha = alpha;
      bodies.forEach(function (b) {
        fxCtx.strokeStyle = "rgba(205,218,238," + (.075 * b.appear) + ")";
        fxCtx.lineWidth = 1;
        fxCtx.beginPath();
        fxCtx.ellipse(sunX, sunY, b.pl.o * scale, b.pl.o * scale * tiltNow,
                      ORBIT_ROT + camSm.rot, 0, 6.283);
        fxCtx.stroke();
      });
      function drawBody(b) {
        if (b.appear <= .01 || b.x < -b.pr * 4 || b.x > W + b.pr * 4 ||
            b.y < -b.pr * 4 || b.y > H + b.pr * 4) return;
        fxCtx.save();
        fxCtx.globalAlpha = alpha * b.appear; /* v57 opaque solid planets, no see-through */
        var sp = art.planets[b.j], half = sp.half * (b.pr / sp.pr);
        /* v57 opaque core disc first: stars/orbits never show through */
        var core = fxCtx.createRadialGradient(b.x - b.pr * .35, b.y - b.pr * .35, b.pr * .1, b.x, b.y, b.pr);
        core.addColorStop(0, b.pl.c1); core.addColorStop(.75, b.pl.c1); core.addColorStop(1, b.pl.c2);
        fxCtx.fillStyle = core; fxCtx.beginPath(); fxCtx.arc(b.x, b.y, b.pr, 0, 6.283); fxCtx.fill();
        if (b.pl.ring) { /* Saturn: rings slowly rotate/shimmer, planet disc axial band drift */
          fxCtx.save(); fxCtx.translate(b.x, b.y);
          fxCtx.rotate(Math.sin(tSec * .11) * .035);
          fxCtx.drawImage(sp.cv, -half, -half, half * 2, half * 2);
          fxCtx.restore();
        } else { /* axial rotation: surface texture drifts across the disc */
          fxCtx.drawImage(sp.cv, b.x - half, b.y - half, half * 2, half * 2);
          /* axial rotation: surface features drift across the disc */
          fxCtx.save();
          fxCtx.beginPath(); fxCtx.arc(b.x, b.y, b.pr, 0, 6.283); fxCtx.clip();
          var srnd2 = galSeed(3000 + b.j * 77);
          for (var fi = 0; fi < 14; fi++) {
            var fx0 = ((srnd2() * 2 - 1) * b.pr + tSec * FX_SPIN[b.j] * b.pr * 2) %
                      (b.pr * 2);
            if (fx0 > b.pr) fx0 -= b.pr * 2; if (fx0 < -b.pr) fx0 += b.pr * 2;
            fxCtx.globalAlpha = alpha * b.appear * .13;
            fxCtx.fillStyle = fi % 2 ? "#ffffff" : "#000000";
            fxCtx.beginPath();
            fxCtx.ellipse(b.x + fx0, b.y + (srnd2() * 2 - 1) * b.pr * .75,
                          b.pr * (.14 + srnd2() * .2), b.pr * .06, 0, 0, 6.283);
            fxCtx.fill();
          }
          fxCtx.restore();
          if (b.pl.type === "earth") { /* rotating cloud layer */
            fxCtx.save();
            fxCtx.beginPath(); fxCtx.arc(b.x, b.y, b.pr, 0, 6.283); fxCtx.clip();
            var crnd = galSeed(606);
            for (var ci = 0; ci < 16; ci++) {
              var cxp = b.x + (((crnd() * 2 - 1) * b.pr + tSec * b.pr * .05) %
                        (b.pr * 2) + b.pr * 2) % (b.pr * 2) - b.pr;
              fxCtx.globalAlpha = alpha * b.appear * .28;
              fxCtx.fillStyle = "#ffffff";
              fxCtx.beginPath();
              fxCtx.ellipse(cxp, b.y + (crnd() * 2 - 1) * b.pr * .8,
                            b.pr * (.18 + crnd() * .3), b.pr * .07, 0, 0, 6.283);
              fxCtx.fill();
            }
            fxCtx.restore();
          }
        }
        /* night side + atmospheric rim, lit from the Sun */
        var la = Math.atan2(sunY - b.y, sunX - b.x);
        fxCtx.save();
        fxCtx.beginPath(); fxCtx.arc(b.x, b.y, b.pr, 0, 6.283); fxCtx.clip();
        fxCtx.translate(b.x, b.y); fxCtx.rotate(la);
        var term = fxCtx.createLinearGradient(b.pr, 0, -b.pr, 0);
        term.addColorStop(0, "rgba(0,0,4,0)");
        term.addColorStop(.52, "rgba(0,0,6,.10)");
        term.addColorStop(.80, "rgba(1,2,8,.55)");
        term.addColorStop(1, "rgba(2,3,10,.88)");
        fxCtx.fillStyle = term;
        fxCtx.fillRect(-b.pr, -b.pr, b.pr * 2, b.pr * 2);
        fxCtx.restore();
        [1.6, .8].forEach(function (lw, kk) {
          fxCtx.strokeStyle = b.pl.atm + (.06 + kk * .12) + ")";
          fxCtx.lineWidth = Math.max(.6, b.pr * .05 * lw);
          fxCtx.beginPath();
          fxCtx.arc(b.x, b.y, b.pr, la - 1.15, la + 1.15);
          fxCtx.stroke();
        });
        fxCtx.restore();
      }
      function drawBelt(near) {
        /* v85 belt batched by alpha bucket (was 340 arc+fills x2) */
        fxCtx.fillStyle = "#cfc4ae";
        var beltA = alpha * .38 * seg(p, .008, .07);
        for (var bb2 = 0; bb2 < 6; bb2++) {
          fxCtx.globalAlpha = beltA * (bb2 + 0.5) / 6;
          fxCtx.beginPath();
          var anyBelt = false;
          for (var bai = 0; bai < art.belt.length; bai++) {
            var as = art.belt[bai];
            if (Math.min(5, (as.o * 6) | 0) !== bb2) continue;
            var th2 = as.a + tSec * as.w;
            if ((Math.sin(th2) >= 0) !== near) continue;
            anyBelt = true;
            var bp = proj(Math.cos(th2) * as.r, Math.sin(th2) * as.r * tiltNow);
            var br = as.s * (near ? .9 : .6);
            fxCtx.moveTo(bp.x + br, bp.y);
            fxCtx.arc(bp.x, bp.y, br, 0, 6.283);
          }
          if (anyBelt) fxCtx.fill();
        }
        fxCtx.globalAlpha = alpha;
      }
      drawBelt(false);
      bodies.filter(function (b) { return b.depth < .5; })
            .sort(function (a, b) { return a.depth - b.depth; }).forEach(drawBody);
      /* Sun: corona bloom restrained, disc detailed */
      fxCtx.save();
      fxCtx.globalAlpha = alpha * seg(p, 0, .025);
      fxCtx.translate(sunX, sunY);
      fxCtx.rotate(Math.sin(now * .00005) * .02);
      var sunScale = (sunR / (U * .115)) * (0.86 + seg(p, 0, .04) * .14);
      fxCtx.drawImage(art.sun.cv, -art.sun.half * sunScale, -art.sun.half * sunScale,
                      art.sun.half * sunScale * 2, art.sun.half * sunScale * 2);
      fxCtx.restore();
      bodies.filter(function (b) { return b.depth >= .5; })
            .sort(function (a, b) { return a.depth - b.depth; }).forEach(drawBody);
      drawBelt(true);
      fxCtx.restore();
      /* foreground dust + grade + vignette + grain (skipped when low quality) */
      if (!fxLow) {
        fxCtx.save();
        fxCtx.fillStyle = "#e8ecf4";
        for (var mb = 0; mb < 5; mb++) {
          fxCtx.globalAlpha = alpha * .5 * (mb + 0.5) / 5;
          fxCtx.beginPath();
          var anyM = false;
          for (var moi = 0; moi < art.motes.length; moi++) {
            var mo = art.motes[moi];
            if (Math.min(4, (mo.o * 5) | 0) !== mb) continue;
            anyM = true;
            var mx = ((mo.x - tSec * .008 * mo.z) % 1 + 1) % 1 * W;
            var my = ((mo.y + tSec * .004 * mo.z) % 1 + 1) % 1 * H;
            var mr = mo.s * mo.z * 1.6;
            fxCtx.moveTo(mx + mr, my);
            fxCtx.arc(mx, my, mr, 0, 6.283);
          }
          if (anyM) fxCtx.fill();
        }
        fxCtx.restore();
      }
      fxCtx.globalCompositeOperation = "lighter";
      var grade = fxCtx.createRadialGradient(sunX, sunY, 0, sunX, sunY, U * 1.15);
      grade.addColorStop(0, "rgba(255,214,150," + (.05 * alpha) + ")");
      grade.addColorStop(.55, "rgba(200,160,110," + (.030 * alpha) + ")");
      grade.addColorStop(1, "rgba(0,0,0,0)");
      fxCtx.fillStyle = grade; fxCtx.fillRect(0, 0, W, H);
      fxCtx.globalCompositeOperation = "source-over";
      fxCtx.globalAlpha = alpha;
      fxCtx.drawImage(art.vig, 0, 0, W, H); /* v85 pre-rendered */
      fxCtx.globalAlpha = 1;
      if (!fxLow) {
        fxCtx.save(); fxCtx.globalAlpha = .45 * alpha;
        fxCtx.translate(-(Math.floor(now / 90) % 7) * 17, -(Math.floor(now / 90) % 5) * 23);
        fxCtx.fillStyle = art.grain;
        fxCtx.fillRect(0, 0, W + 140, H + 140);
        fxCtx.restore();
      }
    }
    if (p >= 1 && !fxFree) { endLogoEffect(); return; }
    fxRaf = requestAnimationFrame(fxFrame);
  }
  /* interaction: tap planet = focus, tap space = next scene (last = return),
     drag = rotate view, pinch/wheel = zoom (free mode) */
  var fxPointers = {};
  fxCanvas.addEventListener("pointerdown", function (e) {
    if (!fxActive) return;
    fxCanvas.setPointerCapture && fxCanvas.setPointerCapture(e.pointerId);
    fxPointers[e.pointerId] = { x: e.clientX, y: e.clientY };
    fxDrag = { x: e.clientX, y: e.clientY, t: performance.now(), moved: 0 };
    var ids = Object.keys(fxPointers);
    if (ids.length === 2) {
      var a = fxPointers[ids[0]], b = fxPointers[ids[1]];
      fxPinch = Math.hypot(a.x - b.x, a.y - b.y);
    }
  });
  fxCanvas.addEventListener("pointermove", function (e) {
    if (!fxActive || !fxPointers[e.pointerId]) return;
    var prev = fxPointers[e.pointerId];
    fxPointers[e.pointerId] = { x: e.clientX, y: e.clientY };
    var ids = Object.keys(fxPointers);
    if (ids.length === 2 && fxPinch) {
      var a = fxPointers[ids[0]], b = fxPointers[ids[1]];
      var d = Math.hypot(a.x - b.x, a.y - b.y);
      fxFree = true; if (fxFocus === -2) fxFocus = -1;
      freeZoom = Math.max(.45, Math.min(4.5, freeZoom * d / fxPinch));
      fxPinch = d; if (fxDrag) fxDrag.moved += 10;
      return;
    }
    if (!fxDrag) return;
    var dx = e.clientX - prev.x, dy = e.clientY - prev.y;
    fxDrag.moved += Math.abs(dx) + Math.abs(dy);
    if (fxDrag.moved > 8) {
      fxFree = true; if (fxFocus === -2) fxFocus = -1;
      freeRot += dx * .0035;
      freeTilt = Math.max(-.22, Math.min(.22, freeTilt + dy * .0012));
    }
  });
  function fxPointerUp(e) {
    delete fxPointers[e.pointerId];
    if (!fxActive || !fxDrag) return;
    var quick = performance.now() - fxDrag.t < 450, still = fxDrag.moved < 8;
    fxDrag = null; fxPinch = 0;
    if (!quick || !still) return;
    fxHandledAt = performance.now();
    var hit = null;
    fxBodies.forEach(function (b) {
      if (Math.hypot(e.clientX - b.x, e.clientY - b.y) < Math.max(26, b.pr * 1.7)) hit = b;
    });
    if (hit) { fxFree = true; fxFocus = hit.j; freeZoom = Math.max(freeZoom, 1); fxSyncButtons(); blip("open"); return; }
    if (fxFree) { fxFree = false; fxFocus = -2; fxSyncButtons(); blip("click"); return; }
    var dur2 = fxActive.dur, p2 = fxElapsed / dur2, next = null;
    FX_SCENES.forEach(function (sc) { if (sc.at > p2 + .01 && next === null) next = sc.at; });
    if (next === null) { endLogoEffect(); return; }
    fxElapsed = next * dur2; blip("click");
  }
  fxCanvas.addEventListener("pointerup", fxPointerUp);
  fxCanvas.addEventListener("pointercancel", fxPointerUp);
  fxCanvas.addEventListener("wheel", function (e) {
    if (!fxActive) return;
    e.preventDefault();
    fxFree = true; if (fxFocus === -2) fxFocus = -1;
    freeZoom = Math.max(.45, Math.min(4.5, freeZoom * Math.exp(-e.deltaY * .0012)));
  }, { passive: false });
  function logoTap() {
    if (fxActive) return;
    if (performance.now() - fxHandledAt < 500) return;
    if (Date.now() < fxCooldownUntil) {
      blip("click");
      setLogoTransform("scale(.96)", null);
      setTimeout(function () { if (!fxActive) setLogoTransform("", null); }, 160);
      return;
    }
    if (prefs.planetShow !== false) startLogoEffect(); /* v73 Admin */
  }
  logoBtn.addEventListener("click", function () {
    if (suppressClick) { suppressClick = false; return; }
    logoTap();
  });
  /* v80 spam guard: first tap opens the clock; spamming the small logo
     after that only squashes it — no repeated clock, flight or sound.
     Covers rapid taps, wake-and-retap cycles and held Enter key. */
  var brandClockAt = 0, brandSquashTimer = null, brandLockUntil = 0;
  if (brandBtn) onTap(brandBtn, function (e) {
    if (e.cancelable && e.type !== "pointerup") e.preventDefault(); /* pointerup listener is passive */
    /* v111 logo lock (Nabil): unpressable during clock flight until
       the clock fully completes + 1s wait, same on return flight —
       spam cannot break it. No squash, no sound, nothing. */
    if (brandFlying || ssActive || Date.now() < brandLockUntil) return;
    brandBtn.classList.remove("droplet-press");
    void brandBtn.offsetWidth;
    brandBtn.classList.add("droplet-press");
    if (brandSquashTimer) clearTimeout(brandSquashTimer);
    brandSquashTimer = setTimeout(function () {
      brandBtn.classList.remove("droplet-press"); brandSquashTimer = null;
    }, 650);
    var now = Date.now();
    if (ssActive || brandFlying || fxActive || spaceActive ||
        modalBack.classList.contains("open") || now - brandClockAt < (isAppLight() ? 2600 : 4000))
      return; /* spam: squash only */
    brandClockAt = now;
    blip("click");
    flyBrandToClock(true); /* v80 one smooth path, clock at the same time */
  });
  var tapStars = 0;
  /* v110: no tap star on phone at all (Nabil, website + app);
     PC mouse keeps the single elegant star */
  document.addEventListener("pointerdown", function (e) {
    if (isPhone() || e.pointerType === "touch" ||
        tapStars > 6 || e.clientX == null) return;
    tapStars++;
    var st = document.createElement("span");
    st.className = "tap-star";
    st.style.left = e.clientX + "px";
    st.style.top = e.clientY + "px";
    document.body.appendChild(st);
    setTimeout(function () { st.remove(); tapStars--; }, 1100);
  }, { passive: true });
  var spaceActive = false;
  var tiltBase = null, tiltInput = { x: 0, y: 0 }, spaceDrag = null, spaceDragged = false;
  var tiltPermissionAsked = false;
  function requestTiltPermission() {
    if (tiltPermissionAsked) return;
    tiltPermissionAsked = true;
    try {
      if (window.DeviceOrientationEvent && DeviceOrientationEvent.requestPermission)
        DeviceOrientationEvent.requestPermission().catch(function () {   });
    } catch (e) {   }
  }
  /* iOS needs a user gesture for the sensor; ask once on first touch */
  document.addEventListener("pointerdown", requestTiltPermission, { passive: true });
  function tiltPaused() {
    /* only real blockers; parallax/reduce-motion prefs must not kill tilt */
    return document.hidden || !!fxActive || ssActive ||
           modalBack.classList.contains("open") || !prefs.stars;
  }
  var tiltSensorSeen = false;
  function onDeviceTilt(e) {
    if (e.gamma == null || e.beta == null) return;
    tiltSensorSeen = true;
    if (!tiltBase || tiltPaused()) {
      /* re-baseline while paused so resuming never jumps */
      tiltBase = { gamma: e.gamma, beta: e.beta };
      tiltInput.x = 0; tiltInput.y = 0;
      Sky.setTilt(0, 0);
      return;
    }
    var dg = e.gamma - tiltBase.gamma, db = e.beta - tiltBase.beta;
    var ang = (screen.orientation && screen.orientation.angle) || window.orientation || 0;
    if (ang === 90) { var swap1 = dg; dg = db; db = -swap1; }
    else if (ang === -90 || ang === 270) { var swap2 = dg; dg = -db; db = swap2; }
    else if (ang === 180) { dg = -dg; db = -db; }
    var div = 28; /* same sensitivity in main UI and space mode */
    var rx = Math.max(-1, Math.min(1, dg / div));
    var ry = Math.max(-1, Math.min(1, db / div));
    if (Math.abs(rx) < 0.01) rx = 0; /* deadzone: no sensor jitter */
    if (Math.abs(ry) < 0.01) ry = 0;
    tiltInput.x += (rx - tiltInput.x) * 0.35; /* low-pass, inertia settle in Sky */
    tiltInput.y += (ry - tiltInput.y) * 0.35;
    Sky.setTilt(tiltInput.x, tiltInput.y);
  }
  addEventListener("deviceorientation", onDeviceTilt);
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) { tiltBase = null; tiltInput.x = 0; tiltInput.y = 0; Sky.setTilt(0, 0); }
  });
  function enterSpaceMode() {
    if (spaceActive || prefs.spaceMode === false) return; /* v73 Admin */
    spaceActive = true;
    if (P45.spaceStart) P45.spaceStart(); /* v85 loop only runs in space */
    document.body.classList.add("space-mode");
    var sj = document.getElementById("spaceJourney");
    if (sj) sj.scrollTop = 0; /* v64 journey always starts at the black hole */
    Sky.setSpaceMode(true); /* tilt continues, amp eases up in Sky */
    requestTiltPermission();
    blip("open");
    try {
      var el = document.documentElement;
      if (el.requestFullscreen) {
        var p = el.requestFullscreen();
        if (p && p.catch) p.catch(function () {   });
      }
    } catch (e) {   }
  }
  function exitSpaceMode() {
    if (!spaceActive) return;
    spaceActive = false;
    document.body.classList.remove("space-mode");
    spaceDrag = null; /* main-interface tilt keeps running, amp eases down */
    Sky.setSpaceMode(false);
    applyPrefs();
    blip("close");
    try {
      if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen();
    } catch (e) {   }
  }
  onTap(document.getElementById("spaceHint"), exitSpaceMode);
  document.addEventListener("pointerdown", function (e) {
    if (spaceActive) { spaceDrag = { x: e.clientX, y: e.clientY }; spaceDragged = false; }
  }, { passive: true });
  var mainDrag = null;
  document.addEventListener("pointerdown", function (e) {
    if (spaceActive || tiltSensorSeen || e.pointerType === "mouse" || IS_APP) return; /* v106 app: no hero touch-drag star tracking */
    if (e.target && e.target.closest && e.target.closest(".hero") &&
        !e.target.closest("button,a")) mainDrag = { x: e.clientX, y: e.clientY };
  }, { passive: true });
  document.addEventListener("pointermove", function (e) {
    if (mainDrag && !spaceActive && !tiltSensorSeen && e.buttons > 0) {
      var mdx = e.clientX - mainDrag.x, mdy = e.clientY - mainDrag.y;
      if (Math.abs(mdx) > Math.abs(mdy))
        Sky.setTilt(mdx / Math.max(innerWidth, 1) * 2.4, mdy / Math.max(innerHeight, 1) * 2.4);
    }
    if (!spaceActive || !spaceDrag || !(e.buttons > 0)) return;
    var dx = e.clientX - spaceDrag.x, dy = e.clientY - spaceDrag.y;
    if (Math.abs(dx) + Math.abs(dy) > 14) spaceDragged = true;
    if (spaceDragged && Math.abs(dx) > Math.abs(dy)) Sky.setTilt(dx / Math.max(innerWidth, 1) * 2.4, dy / Math.max(innerHeight, 1) * 2.4);
  }, { passive: true });
  ["pointerup", "pointercancel"].forEach(function (ev) {
    document.addEventListener(ev, function () { mainDrag = null; }, { passive: true });
  });
  document.addEventListener("click", function (e) {
    if (spaceDragged) { spaceDragged = false; spaceDrag = null; return; }
    /* v64: tap does NOT exit — scrolling travels; clear ✕ button exits */
  }, true);
  document.addEventListener("fullscreenchange", function () {
    if (!document.fullscreenElement && spaceActive) exitSpaceMode();
  });
  var ssEl = document.getElementById("screensaver");
  var ssDate = document.getElementById("ssDate");
  var ssFace = document.getElementById("ssFace");
  var ssHour = document.getElementById("ssHour");
  var ssMinute = document.getElementById("ssMinute");
  var ssSecond = document.getElementById("ssSecond");
  /* v97 stars in the clock background: full-screen deterministic
     field behind the dial (the opaque clock page hid the sky, so
     the background was empty black), gradual fade, gentle twinkle */
  var ssBgStars = document.getElementById("ssBgStars");
  if (ssBgStars) {
    var bseed = 1234567;
    var brnd = function () { bseed = (bseed * 16807) % 2147483647; return bseed / 2147483647; };
    for (var bi = 0; bi < 160; bi++) {
      var bstar = document.createElement("i");
      var bsz = brnd() < 0.10 ? 2.5 : brnd() < 0.38 ? 1.7 : 1.1;
      bstar.className = "ss-bg-star" + (bi % 4 === 0 ? " tw" : "");
      bstar.style.left = (brnd() * 100).toFixed(2) + "%";
      bstar.style.top = (brnd() * 100).toFixed(2) + "%";
      bstar.style.width = bsz + "px"; bstar.style.height = bsz + "px";
      bstar.style.opacity = (0.35 + brnd() * 0.65).toFixed(2);
      if (bsz > 2) bstar.style.boxShadow = "0 0 7px rgba(255,255,255,.85)";
      if (bi % 4 === 0) {
        bstar.style.animationDelay = (brnd() * 3.6).toFixed(2) + "s";
        bstar.style.animationDuration = (2.8 + brnd() * 2.4).toFixed(2) + "s";
      }
      ssBgStars.appendChild(bstar);
    }
  }
  /* stars inside the dial: deterministic field, space touch */
  var ssStars = document.getElementById("ssStars");
  if (ssStars) {
    var seed = 7;
    var rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (var si = 0; si < 90; si++) {
      var ang = rnd() * Math.PI * 2, rad = Math.sqrt(rnd()) * 47;
      var star = document.createElement("i");
      var sz = rnd() < 0.14 ? 2.8 : rnd() < 0.45 ? 1.9 : 1.2; /* v97 centre stars clearer */
      star.className = "ss-star";
      star.style.left = (50 + Math.cos(ang) * rad) + "%";
      star.style.top = (50 + Math.sin(ang) * rad) + "%";
      star.style.width = sz + "px"; star.style.height = sz + "px";
      star.style.opacity = (0.45 + rnd() * 0.55).toFixed(2); /* v97 brighter */
      if (sz > 2) star.style.boxShadow = "0 0 6px rgba(255,255,255,.8)";
      star._hx = Math.cos(ang) * rad / 50; star._hy = Math.sin(ang) * rad / 50;
      star._ox = 0; star._oy = 0;
      ssStars.appendChild(star);
    }
  }
  /* analog face: 60 fine ticks, 12 longer hour marks, no numerals */
  if (ssFace) for (var ti = 0; ti < 60; ti++) {
    var tick = document.createElement("i");
    tick.className = "ss-tick" + (ti % 5 === 0 ? " ss-tick-hour" : "");
    tick.style.transform = "rotate(" + (ti * 6) + "deg)";
    ssFace.appendChild(tick);
  }
  /* v92 ONE star circle around the clock: the companion stars
     travel to it, orbit it and glide back (restored after v91
     deleted the wrong circle). The second, fixed ring circle is
     deleted outright. ringR is
     just the dial radius for date/logo/inside-star physics. */
  var ssClockEl = ssEl ? ssEl.querySelector(".ss-clock") : null;
  var ringR = 0, ringLast = 0;
  var handAng = { h: 0, m: 0, s: 0 };
  var ssPointer = { x: -9999, y: -9999, down: false, moved: false, dx: 0, dy: 0 };
  /* v84 fixed date, rubber letters + liquid-glass logo glow.
     The date itself never moves: only each letter squashes in place
     when a hand passes it (PC and phone alike). */
  var datePhys = { glow: 0, glowV: 0 };
  var dateLetters = [];
  function cacheDateLetters() {
    if (!ssDate || !ringR) return;
    dateLetters.forEach(function (L) {
      L.x = ssDate.offsetLeft + L.el.offsetLeft + L.el.offsetWidth / 2 - ringR;
      L.y = ssDate.offsetTop + L.el.offsetTop + L.el.offsetHeight / 2 - ringR;
    });
  }
  function buildDateLetters(text) {
    if (!ssDate) return;
    ssDate.textContent = "";
    ssDate.setAttribute("aria-label", text);
    ssDate.setAttribute("dir", /[\u0600-\u06FF]/.test(text) ? "rtl" : "ltr");
    ssDate.style.transform = ""; /* v84 the date stays exactly in place */
    dateLetters = [];
    var chars = Array.from(text);
    var dual = "بتثجحخسشصضطظعغفقكلمنهيئپچگڤ";
    chars.forEach(function (ch, i) {
      var el = document.createElement("span");
      el.className = "ss-date-letter";
      el.setAttribute("aria-hidden", "true");
      if (ch === " ") el.textContent = "\u00a0";
      else {
        /* ZWJ keeps Arabic letters joined while each letter squashes */
        var prev = chars[i - 1] || "", next = chars[i + 1] || "";
        el.textContent = (dual.indexOf(prev) > -1 ? "\u200d" : "") + ch +
          (dual.indexOf(ch) > -1 && next && next !== " " ? "\u200d" : "");
      }
      ssDate.appendChild(el);
      dateLetters.push({ el: el, x: 0, y: 0, p: 0, v: 0, ux: 1, uy: 0 });
    });
    cacheDateLetters();
  }
  function ringResize() {
    if (!ssClockEl) return;
    ringR = (ssClockEl.clientWidth || 320) / 2;
    cacheDateLetters(); /* v84 letter homes follow the dial size, never drift */
  }
  /* v85 segment distance into a reused record: the old version
     allocated ~750 objects per clock frame (stars x hands + letters) */
  var segOut = { d: 0, dx: 0, dy: 0 };
  function segDist(px, py, tx, ty) {
    var tt = Math.max(0, Math.min(1, (px * tx + py * ty) / (tx * tx + ty * ty || 1)));
    segOut.dx = px - tx * tt; segOut.dy = py - ty * tt;
    segOut.d = Math.sqrt(segOut.dx * segOut.dx + segOut.dy * segOut.dy);
    return segOut;
  }
  var clockHands = [
    { len: 1.30, tip: 0.84, rad: 0.42, pow: 4500, sweep: 1300, squash: 1 },
    { len: 1.08, tip: 0.72, rad: 0.36, pow: 2600, sweep: 500, squash: 0.82 },
    { len: 0.80, tip: 0.48, rad: 0.32, pow: 2000, sweep: 220, squash: 0.68 }
  ];
  function drawRing(nowMs) {
    if (!ringR) return; var drawStars = prefs.clockStars !== false; /* v79 date moves even if clock stars off; v92 inside-dial stars only, companion circle lives in the orb */
    var dt = Math.min(0.05, ringLast ? (nowMs - ringLast) / 1000 : 0.016);
    ringLast = nowMs;
    var calm = !!prefs.reduceMotion;
    /* hand tips: hour .48R, minute .72R, second .84R (hand heights) */
    /* v85 hand records preallocated, fields updated in place.
       v92 hands drive inside-dial stars, date letters and the
       reflection behind the glass logo frame. */
    var hands = clockHands;
    drawRing._ha = drawRing._ha || [0, 0, 0]; /* v94 no array per frame */
    var handAngles = drawRing._ha;
    handAngles[0] = handAng.s; handAngles[1] = handAng.m; handAngles[2] = handAng.h;
    for (var hi = 0; hi < 3; hi++) {
      var hh = hands[hi], ha = handAngles[hi];
      hh.tx = Math.sin(ha) * ringR * hh.len; hh.ty = -Math.cos(ha) * ringR * hh.len;
      hh.dx = Math.sin(ha) * ringR * hh.tip; hh.dy = -Math.cos(ha) * ringR * hh.tip;
      hh.radPx = ringR * hh.rad; hh.rad62 = hh.radPx * 0.62; /* v94 */
      hh.ux = Math.cos(ha); hh.uy = Math.sin(ha);
      hh.rx = Math.sin(ha); hh.ry = -Math.cos(ha);
    }
    /* v68 stars inside the dial flee the hands crossing them */
    if (ssStars && !calm && drawStars) {
      var kids = ssStars.children;
      var physSteps = dt > 0.02 ? 3 : 1, physH = dt / physSteps; /* v99 substep under hitches */
      var idamp = Math.exp(-physH * 6.3); /* v94 once per frame, was per star */
      for (var ki = 0; ki < kids.length; ki++) {
        var el = kids[ki];
        if (el._hx === undefined) continue;
        var px = el._hx * ringR + el._ox, py = el._hy * ringR + el._oy;
        var fx = -el._ox * 4.5, fy = -el._oy * 4.5;
        for (var hj = 0; hj < hands.length; hj++) {
          var hsd = segDist(px, py, hands[hj].tx, hands[hj].ty);
          if (hsd.d < hands[hj].rad62 && hsd.d > 0.01) {
            var hf = (1 - hsd.d / hands[hj].rad62);
            fx += hsd.dx / hsd.d * hf * hf * 2600;
            fy += hsd.dy / hsd.d * hf * hf * 2600;
          }
        }
        /* v97 centre stars flee the mouse/finger too, spring home */
        var pdx = px - ssPointer.x, pdy = py - ssPointer.y;
        var pd2 = pdx * pdx + pdy * pdy, prad = ringR * 0.42;
        if (pd2 < prad * prad) {
          var pd = Math.sqrt(pd2) || 0.01;
          var pf = 1 - pd / prad;
          fx += pdx / pd * pf * pf * 3400;
          fy += pdy / pd * pf * pf * 3400;
        }
        for (var ps = 0; ps < physSteps; ps++) { /* v99 */
          el._ox += fx * physH; el._oy += fy * physH;
          el._ox *= idamp; el._oy *= idamp; /* v76 same feel at any fps */
        }
        var qx = Math.round(el._ox * 20) / 20, qy = Math.round(el._oy * 20) / 20;
        if (el._qx !== qx || el._qy !== qy) {
          el._qx = qx; el._qy = qy;
          el.style.transform = (qx || qy)
            ? "translate(" + qx + "px," + qy + "px)" : "";
        }
      }
    }
    /* v84 the date never moves from its place. Only the letters
       squash like rubber as a hand passes over them: compressed
       along the hand, bulging sideways, springing back in place.
       No translation, no pointer effect — hands only, PC + phone.
       A hand behind the NG7 mark still glows/refracts liquid glass. */
    if (ssDate && ssFace) {
      var glowTarget = 0;
      if (!calm) for (var dh = 0; dh < hands.length; dh++) {
        var msd = segDist(0, ringR * 0.38, hands[dh].tx, hands[dh].ty); /* v97 pill logo centre */
        var mrad = ringR * 0.36; /* v97 pill half-width + reflection reach */
        if (msd.d < mrad) glowTarget = Math.max(glowTarget, Math.pow(1 - msd.d / mrad, 1.5));
      }
      var squashRad = ringR * 0.13; /* v89 only when a hand truly touches the letter */
      for (var li = 0; li < dateLetters.length; li++) {
        var L = dateLetters[li], target = 0;
        if (!calm) for (var lh = 0; lh < hands.length; lh++) {
          var lsd = segDist(L.x, L.y, hands[lh].dx, hands[lh].dy);
          if (lsd.d < squashRad) {
            var q = 1 - lsd.d / squashRad;
            var t2 = hands[lh].squash * q * q * (3 - 2 * q); /* smooth in/out */
            if (t2 > target) { target = t2; L.ux = hands[lh].rx; L.uy = hands[lh].ry; }
          }
        }
        /* v89 watery, light only (Nabil: date went crooked). Soft
           spring, no overshoot past straight, tiny amplitude and
           shear capped ~0.9deg — a ripple, never a bend. zero translation: in place */
        var lSteps = dt > 0.02 ? 3 : 1, lH = dt / lSteps; /* v99 no low-fps wobble */
        for (var ls = 0; ls < lSteps; ls++) {
          L.v += ((target - L.p) * 90 - 19 * L.v) * lH;
          L.p = Math.max(0, Math.min(1, L.p + L.v * lH));
        }
        if (L.p > 0.004 || Math.abs(L.v) > 0.01) {
          var k = 0.07 * L.p, bulge = 0.05 * L.p;
          var ma = 1 - k * L.ux * L.ux + bulge * L.uy * L.uy;
          var md = 1 - k * L.uy * L.uy + bulge * L.ux * L.ux;
          var mb = -(k + bulge) * L.ux * L.uy * 0.25;
          var tr = "matrix(" + ma.toFixed(3) + "," + mb.toFixed(3) + "," +
            mb.toFixed(3) + "," + md.toFixed(3) + ",0,0)";
          if (L._tr !== tr) { L._tr = tr; L.el.style.transform = tr; } /* v89 no redundant writes */
        } else if (L._tr) { L._tr = ""; L.el.style.transform = ""; }
      }
      /* glow eases in/out smoothly, never pops */
      var gSteps = dt > 0.02 ? 3 : 1, gH = dt / gSteps; /* v99 */
      for (var gs = 0; gs < gSteps; gs++) {
        datePhys.glowV += ((glowTarget - datePhys.glow) * 26 - datePhys.glowV * 8) * gH;
        datePhys.glow = Math.max(0, Math.min(1, datePhys.glow + datePhys.glowV * gH));
      }
      var glowQ = Math.round(datePhys.glow * 200) / 200;
      if (datePhys.glowQ !== glowQ) {
        datePhys.glowQ = glowQ;
        ssFace.style.setProperty("--mark-glow", glowQ.toFixed(3));
        ssFace.style.setProperty("--mark-skew", (glowQ * 0.6).toFixed(2) /* v89 light refraction, no crooked logo */ + "deg");
      }
    }
  }
  var ssRect = null;
  function ssPointerPos(e) {
    if (!ssClockEl) return;
    if (!ssRect) ssRect = ssClockEl.getBoundingClientRect(); /* v85 cached */
    ssPointer.x = e.clientX - (ssRect.left + ssRect.width / 2);
    ssPointer.y = e.clientY - (ssRect.top + ssRect.height / 2);
  }
  var idleTimer = null, clockRaf = null, ssActive = false, ssLastMin = "", clockGradualTimer = null;
  var inPreview = false;
  try { inPreview = window.self !== window.top; } catch (e) { inPreview = true; }
  function ssDelayMs() { return Math.max(5, prefs.screensaverDelay || 30) * 1000; } /* v73 Admin clock delay */
  function updateClock() {
    var now = new Date();
    var sec = now.getSeconds() + now.getMilliseconds() / 1000;
    var min = now.getMinutes() + sec / 60;
    var hr = (now.getHours() % 12) + min / 60;
    handAng.h = hr * Math.PI / 6; handAng.m = min * Math.PI / 30; handAng.s = sec * Math.PI / 30;
    /* v89 quantised hand writes: hour/minute barely move per frame,
       writing 3 transforms 60x/s was pure style churn. Second hand
       stays a smooth sweep, rounded to 0.01deg. */
    var hTr = "rotate(" + Math.round(hr * 6000) / 200 + "deg)";
    if (updateClock._h !== hTr) { updateClock._h = hTr; if (ssHour) ssHour.style.transform = hTr; }
    var mTr = "rotate(" + Math.round(min * 600) / 100 + "deg)";
    if (updateClock._m !== mTr) { updateClock._m = mTr; if (ssMinute) ssMinute.style.transform = mTr; }
    if (ssSecond) ssSecond.style.transform = "rotate(" + Math.round(sec * 600) / 100 + "deg)";
    var minKey = now.getHours() + ":" + now.getMinutes() + ":" + lang;
    if (minKey !== ssLastMin) {
      ssLastMin = minKey;
      if (ssFace) ssFace.setAttribute("aria-label",
        String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0"));
      var loc = lang === "ar" ? "ar" : lang === "fr" ? "fr-FR" : "en-GB";
      try {
        buildDateLetters(new Intl.DateTimeFormat(loc,
          { weekday: "long", day: "numeric", month: "long" }).format(now));
      } catch (e) { buildDateLetters(now.toDateString()); }
    }
  }
  function ssBlocked() {
    return inPreview || document.hidden || spaceActive || !!fxActive ||
           modalBack.classList.contains("open") || dock.classList.contains("open");
  }
  function showScreensaver(force) {
    if (ssActive || (!force && prefs.screensaver === false) || ssBlocked()) { scheduleIdle(); return; }
    ssActive = true;
    ssLastMin = "";
    ssPointer.x = ssPointer.y = -9999; ssPointer.down = ssPointer.moved = false;
    ringLast = 0; ringResize(); ssRect = null;
    datePhys.glow = datePhys.glowV = 0; datePhys.glowQ = -1;
    dateLetters.forEach(function (L) { L.p = L.v = 0; L._tr = ""; L.el.style.transform = ""; });
    if (clockGradualTimer) { clearTimeout(clockGradualTimer); clockGradualTimer = null; }
    document.body.classList.add("screensaver-on", "clock-gradual"); /* v96 clock arrives gradually */
    document.documentElement.classList.add("clock-lock"); /* v84 clock screen: no long page scrolling behind it */
    ssEl.setAttribute("aria-hidden", "false");
    /* continuous sweep: second hand glides via rAF, no stepping */
    var sweep = function (ts) {
      if (!ssActive) return;
      updateClock();
      drawRing(ts || performance.now());
      clockRaf = requestAnimationFrame(sweep);
    };
    sweep();
  }
  function restoreBrand() {
    /* v90 watchdog: whatever interrupted the flight, the small logo
       always comes back once the clock is gone */
    if (ssActive) return;
    document.body.classList.remove("logo-in-clock", "logo-flying");
    brandFlying = false; pendingReturn = false;
    document.querySelectorAll(".logo-fly").forEach(function (c) { c.remove(); });
  }
  function hideScreensaver() {
    if (!ssActive) { restoreBrand(); return; }
    ssActive = false;
    document.body.classList.remove("screensaver-on"); /* v96 clock-gradual stays: exit is gradual too */
    document.documentElement.classList.remove("clock-lock"); /* scroll returns exactly where it was */
    /* v78 logo returns home as the clock fades */
    if (brandFlying) pendingReturn = true;
    else if (document.body.classList.contains("logo-in-clock")) flyClockToBrand();
    else document.body.classList.remove("logo-flying");
    ssEl.setAttribute("aria-hidden", "true");
    if (clockRaf) { cancelAnimationFrame(clockRaf); clockRaf = null; }
    if (clockGradualTimer) clearTimeout(clockGradualTimer);
    clockGradualTimer = setTimeout(function () {
      clockGradualTimer = null;
      if (!ssActive) document.body.classList.remove("clock-gradual");
    }, 2100); /* v96 after the gradual exit, normal transitions resume */
    setTimeout(restoreBrand, 2400); /* v96 return flight is 1.6s; force-restore after */
  }
  /* v80 tap the small top-left logo: ONE smooth curved path straight
     to the NG7 below the clock centre — no go-to-centre, no hold, no
     second drop. The clock appears at the same moment the logo starts
     moving. Same single path in reverse when the clock goes. */
  var brandFlying = false, pendingReturn = false;
  function logoFlightFrames(from, to, fromOpacity, toOpacity) {
    var sx = from.left + from.width / 2, sy = from.top + from.height / 2;
    var ex = to.left + to.width / 2, ey = to.top + to.height / 2;
    var dx = ex - sx, dy = ey - sy;
    var dist = Math.sqrt(dx * dx + dy * dy) || 1;
    /* gentle bow off the straight line: one continuous arc */
    var bow = Math.min(64, dist * 0.11);
    var px = dy / dist, py = -dx / dist;
    var c1x = sx + dx / 3 + px * bow, c1y = sy + dy / 3 + py * bow;
    var c2x = sx + dx * 2 / 3 + px * bow, c2y = sy + dy * 2 / 3 + py * bow;
    /* v97 the clock logo is the homepage pill slightly bigger, so
       the travelling logo grows/shrinks smoothly along the one
       path (scale eased by the same smootherstep) and lands
       exactly on its centre — no jump, no second movement */
    var frames = [], steps = 28, i, t, u, v, x, y, w, h, sc, endScale = to.width / from.width;
    for (i = 0; i <= steps; i++) {
      t = i / steps;
      u = t * t * t * (t * (t * 6 - 15) + 10); /* smootherstep: soft start/end, no stop in between */
      v = 1 - u;
      x = v * v * v * sx + 3 * v * v * u * c1x + 3 * v * u * u * c2x + u * u * u * ex;
      y = v * v * v * sy + 3 * v * v * u * c1y + 3 * v * u * u * c2y + u * u * u * ey;
      sc = 1 + (endScale - 1) * u;
      w = from.width * sc; h = from.height * sc;
      frames.push({
        transform: "translate(" + (x - w / 2 - from.left).toFixed(2) + "px," +
          (y - h / 2 - from.top).toFixed(2) + "px) scale(" + sc.toFixed(4) + ")",
        opacity: fromOpacity + (toOpacity - fromOpacity) * u,
        offset: t
      });
    }
    return frames;
  }
  function fadeFlyClone(clone, fromOpacity) {
    /* overlap the landing: clone fades out while the real logo fades
       in underneath at the exact same spot — no dip, no second move */
    if (!clone.animate) { clone.remove(); return; }
    var a = clone.animate([{ opacity: fromOpacity }, { opacity: 0 }],
      { duration: 300, easing: "ease", fill: "forwards" });
    var gone = false;
    var rm = function () { if (!gone) { gone = true; clone.remove(); } };
    if (a && a.finished && a.finished.then) a.finished.then(rm, rm);
    setTimeout(rm, 450);
  }
  function makeFlyClone(from, source) {
    /* v97 travelling logo: the homepage glass pill going to the
       clock (grows a little), the clock pill itself coming back
       (shrinks to brand size) — one smooth path, exact landing */
    var isEmblem = source && source.classList.contains("ss-mark-frame");
    var clone = (source || brandBtn).cloneNode(true);
    clone.className = "logo-fly " + (isEmblem ? "ss-mark-frame" : "brand-glass");
    clone.removeAttribute("href");
    clone.setAttribute("aria-hidden", "true");
    clone.setAttribute("tabindex", "-1");
    clone.style.left = from.left + "px";
    clone.style.top = from.top + "px";
    clone.style.width = from.width + "px";
    if (isEmblem) { clone.style.height = from.height + "px"; clone.style.transform = "none"; }
    clone.style.margin = "0";
    document.body.appendChild(clone);
    return clone;
  }
  function flyBrandToClock(force) {
    if (brandFlying || ssActive || fxActive || spaceActive ||
        modalBack.classList.contains("open") || (!force && ssBlocked())) {
      if (!force) scheduleIdle();
      return;
    }
    var mark = ssEl ? ssEl.querySelector(".ss-mark-frame") : null;
    if (!brandBtn || !mark || prefs.reduceMotion || !brandBtn.animate) {
      showScreensaver(force); return;
    }
    var from = brandBtn.getBoundingClientRect();
    if (!from.width) { showScreensaver(force); return; }
    brandFlying = true;
    brandLockUntil = Date.now() + (isAppLight() ? 950 : 1600) + 1000;
    document.body.classList.add("logo-flying", "logo-in-clock");
    var clone = makeFlyClone(from, brandBtn);
    /* v80 clock appears at the same time as the logo starts moving */
    showScreensaver(force);
    if (!ssActive) {
      clone.remove(); brandFlying = false;
      document.body.classList.remove("logo-flying", "logo-in-clock");
      return;
    }
    var to = mark.getBoundingClientRect();
    if (!to.width) {
      clone.remove(); brandFlying = false;
      document.body.classList.remove("logo-flying");
      if (!ssActive) document.body.classList.remove("logo-in-clock");
      return;
    }
    var anim = null;
    try { anim = clone.animate(
      logoFlightFrames(from, to, 1, 1),
      { duration: isAppLight() ? 950 : 1600, easing: "linear", fill: "forwards" }); }
    catch (e) { anim = null; } /* v90 fallback timer below still lands it */
    var finished = false;
    var done = function () {
      if (finished) return; finished = true;
      document.body.classList.remove("logo-flying");
      brandFlying = false;
      if (!ssActive && pendingReturn) { clone.remove(); pendingReturn = false; flyClockToBrand(); }
      else {
        fadeFlyClone(clone, 1);
        if (!ssActive) document.body.classList.remove("logo-in-clock");
      }
    };
    if (anim && anim.finished && anim.finished.then)
      anim.finished.then(done, done);
    else setTimeout(done, 1650);
    setTimeout(done, 2150); /* fallback: clone can never get stuck */
  }
  /* v80 clock goes -> the logo flies back along the same one smooth
     path, while the clock fades at the same time */
  function flyClockToBrand() {
    var mark = ssEl ? ssEl.querySelector(".ss-mark-frame") : null;
    if (!brandBtn || !mark || prefs.reduceMotion || !brandBtn.animate || brandFlying) {
      document.body.classList.remove("logo-in-clock", "logo-flying");
      return;
    }
    var from = mark.getBoundingClientRect();
    var to = brandBtn.getBoundingClientRect();
    if (!from.width || !to.width) {
      document.body.classList.remove("logo-in-clock", "logo-flying");
      return;
    }
    brandFlying = true;
    brandLockUntil = Date.now() + (isAppLight() ? 950 : 1600) + 1000;
    document.body.classList.add("logo-flying", "logo-in-clock");
    var clone = makeFlyClone(from, mark);
    var anim = null;
    try { anim = clone.animate(
      logoFlightFrames(from, to, 1, 1),
      { duration: isAppLight() ? 950 : 1600, easing: "linear", fill: "forwards" }); }
    catch (e) { anim = null; }
    var finished = false;
    var done = function () {
      if (finished) return; finished = true;
      document.body.classList.remove("logo-flying", "logo-in-clock");
      brandFlying = false;
      fadeFlyClone(clone, 1);
    };
    if (anim && anim.finished && anim.finished.then)
      anim.finished.then(done, done);
    else setTimeout(done, 1650);
    setTimeout(done, 2150); /* fallback: clone can never get stuck */
  }
  function scheduleIdle() {
    if (idleTimer) clearTimeout(idleTimer);
    if (prefs.screensaver === false || inPreview) return;
    idleTimer = setTimeout(function () { flyBrandToClock(false); }, ssDelayMs()); /* v78 idle clock arrives with the same logo flight */
  }
  var lastMove = 0;
  function onActivity(e) {
    if (ssActive) {
      /* v65: dismiss ONLY on click/tap — mouse move plays with the
         ring stars and never wakes; drag plays too, tap wakes */
      if (e.type === "pointermove" || e.type === "touchmove") {
        var t = e.touches && e.touches[0] ? e.touches[0] : e;
        if (!(IS_APP && (e.type === "touchmove" || e.pointerType === "touch"))) ssPointerPos(t); /* v106 app clock stars ignore touch */
        if (ssPointer.down &&
            Math.abs(t.clientX - ssPointer.dx) + Math.abs(t.clientY - ssPointer.dy) > 14)
          ssPointer.moved = true;
        return;
      }
      if (e.type === "pointerdown" || e.type === "touchstart") {
        var d = e.touches && e.touches[0] ? e.touches[0] : e;
        ssPointer.down = true; ssPointer.moved = false;
        ssPointer.dx = d.clientX; ssPointer.dy = d.clientY;
        ssPointerPos(d);
        return;
      }
      if (e.type === "pointerup" || e.type === "touchend") {
        var wasTap = ssPointer.down && !ssPointer.moved;
        ssPointer.down = false; ssPointer.moved = false;
        if (wasTap && Date.now() < brandLockUntil) return; /* v111 clock completing +1s: spam taps cannot break it */
        if (wasTap) {
          /* v106 dismiss tap must not fall through as a click on the
             big logo underneath (it opened the planet show) */
          var swallow = function (ce) {
            if (ce.cancelable) ce.preventDefault(); ce.stopPropagation();
            removeEventListener("click", swallow, true);
          };
          addEventListener("click", swallow, true);
          setTimeout(function () { removeEventListener("click", swallow, true); }, 700);
          hideScreensaver(); scheduleIdle();
        }
        return;
      }
      return; /* keydown / wheel / scroll never dismiss the clock */
    }
    if (e && (e.type === "pointermove" || e.type === "scroll" || e.type === "wheel")) {
      var now = Date.now();
      if (now - lastMove < 400) return;
      lastMove = now;
    }
    scheduleIdle();
  }
  ["pointerdown", "pointermove", "pointerup", "keydown", "scroll", "touchstart", "touchmove", "touchend", "wheel"].forEach(function (ev) {
    addEventListener(ev, onActivity, { passive: true });
  });
  addEventListener("keydown", function (e) {
    if (ssActive && [" ", "ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End"].indexOf(e.key) > -1)
      e.preventDefault(); /* v84 clock screen never scrolls the long page */
  });
  addEventListener("resize", function () {
    ssRect = null;
    if (ssActive) ringResize();
  }, { passive: true });
  document.addEventListener("pointerleave", function () { ssPointer.x = ssPointer.y = -9999; });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) { hideScreensaver(); if (idleTimer) clearTimeout(idleTimer); }
    else scheduleIdle();
  });
  scheduleIdle();
  window.NG7 = { logoFlightFrames: logoFlightFrames, showScreensaver: showScreensaver, hideScreensaver: hideScreensaver, flyBrandToClock: flyBrandToClock, flyClockToBrand: flyClockToBrand,
                 enterSpaceMode: enterSpaceMode, exitSpaceMode: exitSpaceMode,
                 isScreensaverOn: function () { return ssActive; },
                 isSpaceModeOn: function () { return spaceActive; } };
  var toastEl = document.getElementById("toast"), toastTimer = null;
  function showToast(msg, onTap) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    toastEl.onclick = onTap || null;
    toastEl.style.cursor = onTap ? "pointer" : "";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, onTap ? 12000 : 3200);
  }
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href^="http"]') : null;
    if (!a) return;
    var url;
    try { url = new URL(a.href); } catch (err) { return; }
    if (url.origin === location.origin) return;
    if (!navigator.onLine) { e.preventDefault(); showToast(ui("offlineNote")); }
  }, true);
  var deferredInstall = null;
  addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault(); deferredInstall = e;
    document.getElementById("installBtn").hidden = false;
  });
  onTap(document.getElementById("installBtn"), function () {
    if (!deferredInstall) return;
    deferredInstall.prompt();
    deferredInstall.userChoice.then(function () {
      deferredInstall = null;
      document.getElementById("installBtn").hidden = true;
    });
  });
  if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0) {
    addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").then(function (reg) {
        /* v78 check for a new version when returning to the app */
        document.addEventListener("visibilitychange", function () {
          if (!document.hidden && reg.update) reg.update().catch(function () {});
        });
        reg.addEventListener("updatefound", function () {
          var worker = reg.installing;
          if (!worker) return;
          worker.addEventListener("statechange", function () {
            if (worker.state === "installed" && navigator.serviceWorker.controller)
              showToast(ui("updateReady"), function () { location.reload(); });
          });
        });
      }).catch(function () {   });
    });
  }
  (function () {
    var fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    function off() { return !!prefs.reduceMotion; }
    var debug = { magnetic: false, cursor: false };
    if (window.NG7) window.NG7.extrasDebug = debug;
    var MAG_SEL = ".btn,.cta,.card-arrow,.modal-close"; /* v98 small top-left logo never magnetic: it dragged/squashed under the mouse (Nabil video) */
    var magEl = null, magRect = null, magPending = null, magRaf = 0;
    /* v87 coalesce to one magnetic update per frame: high-polling
       mice fire pointermove far faster than the screen refreshes */
    function magApply() {
      magRaf = 0;
      var e = magPending; magPending = null;
      if (!e) return;
      var el = e.target && e.target.closest ? e.target.closest(MAG_SEL) : null;
      if (magEl && magEl !== el) { magEl.style.transform = ""; magEl = null; magRect = null; }
      if (!el) return;
      /* v85 rect cached in document coords (transform we write would
         otherwise feed back into the next layout read) */
      if (!magRect) {
        var rr = el.getBoundingClientRect();
        if (!rr.width) return;
        magRect = { left: rr.left + scrollX, top: rr.top + scrollY,
                    width: rr.width, height: rr.height };
      }
      var r = magRect;
      var dx = (e.clientX + scrollX - (r.left + r.width / 2)) / r.width;
      var dy = (e.clientY + scrollY - (r.top + r.height / 2)) / r.height;
      el.style.transform = "translate(" + (dx * 7).toFixed(1) + "px," + (dy * 5).toFixed(1) + "px)";
      magEl = el; debug.magnetic = true;
    }
    document.addEventListener("pointermove", function (e) {
      if (!fine.matches || off() || e.pointerType === "touch") return;
      magPending = { target: e.target, clientX: e.clientX, clientY: e.clientY };
      if (!magRaf) magRaf = requestAnimationFrame(magApply);
    }, { passive: true });
    document.addEventListener("pointerout", function (e) {
      if (magEl && !(e.relatedTarget && magEl.contains(e.relatedTarget))) {
        magEl.style.transform = ""; magEl = null; magRect = null;
      }
    }, { passive: true });
    var dot = null, ring = null, cx = -100, cy = -100, rx = -100, ry = -100, cursorRaf = 0, cursorLast = 0;
    function cursorLoop(now) {
      cursorRaf = 0;
      /* v98 ring glued to the pointer (~16ms): 45ms + hidden native
         cursor made the mouse feel slow on PC (Nabil video) */
      var k = 1 - Math.exp(-Math.min(50, now - (cursorLast || now)) / 16);
      cursorLast = now;
      rx += (cx - rx) * k; ry += (cy - ry) * k;
      if (Math.abs(cx - rx) <= .5) rx = cx;
      if (Math.abs(cy - ry) <= .5) ry = cy;
      if (ring) ring.style.transform = "translate(" + rx + "px," + ry + "px) translate(-50%,-50%) scale(" +
        (ring.classList.contains("cursor-hot") ? 1.35 : 1) + ")";
      if (rx !== cx || ry !== cy)
        cursorRaf = requestAnimationFrame(cursorLoop);
      else cursorLast = 0;
    }
    document.addEventListener("pointermove", function (e) {
      if (!fine.matches || off() || e.pointerType === "touch") return;
      if (!dot) {
        dot = document.createElement("div"); dot.className = "cursor-dot"; dot.setAttribute("aria-hidden", "true");
        ring = document.createElement("div"); ring.className = "cursor-ring"; ring.setAttribute("aria-hidden", "true");
        document.body.appendChild(ring); /* v98 native cursor stays visible; ring is an accent only */
        document.body.classList.add("glass-cursor");
        rx = e.clientX; ry = e.clientY; debug.cursor = true;
      }
      cx = e.clientX; cy = e.clientY;
      dot.style.transform = "translate(" + cx + "px," + cy + "px) translate(-50%,-50%)";
      if (ring._hotTarget !== e.target) { /* v87 closest() only when the hovered element changes */
        ring._hotTarget = e.target;
        var hot = !!(e.target && e.target.closest &&
          e.target.closest("a,button,.card,input,.switch"));
        if (ring._hot !== hot) { ring._hot = hot; ring.classList.toggle("cursor-hot", hot); }
      }
      if (!cursorRaf) cursorRaf = requestAnimationFrame(cursorLoop);
    }, { passive: true });
    document.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "touch" && dot) {
        dot.style.opacity = "0"; ring.style.opacity = "0";
        document.body.classList.remove("glass-cursor");
      } else if (dot) { dot.style.opacity = "1"; ring.style.opacity = "1"; }
    }, { passive: true });
  })();
  addEventListener("storage", function (e) {
    if (e.key === "ng7-config-v1") location.reload();
  });
  var introEl = document.getElementById("intro");
  var introPlaying = false, introTimers = [], introRaf = 0;
  var introElapsed = 0, introTotal = 0, introLastTs = null;
  var introSpeed = 1, introTargetSpeed = 1;
  var INTRO_ANIM_NAMES = ["introOut", "ringSweep", "letterUp", "dollySettle",
    "wordIn", "introDrop", "introRise", "introCard",
    "introFadeIn", "markIn20", "sweep20", "dockRise20", "lineDraw20", "irisOpen20"];
  function introFrame(cb) {
    return window.requestAnimationFrame
      ? requestAnimationFrame(cb)
      : setTimeout(function () { cb(performance.now()); }, 16);
  }
  var introAnims = null;
  function applyIntroSpeed() {
    if (!document.getAnimations) return false;
    /* v85 getAnimations() every frame scanned every animation on the
       page; collect the intro set once and reuse it */
    if (!introAnims || !introAnims.length) {
      introAnims = document.getAnimations().filter(function (a) {
        return INTRO_ANIM_NAMES.indexOf(a.animationName) !== -1;
      });
    }
    var found = false;
    introAnims.forEach(function (a) {
      if (INTRO_ANIM_NAMES.indexOf(a.animationName) !== -1) {
        try { a.playbackRate = introSpeed; found = true; } catch (e) {   }
      }
    });
    return found;
  }
  function finishIntro() {
    if (!introPlaying) return;
    introPlaying = false; introAnims = null;
    introTimers.forEach(clearTimeout); introTimers = [];
    if (introRaf) {
      if (window.cancelAnimationFrame) cancelAnimationFrame(introRaf);
      clearTimeout(introRaf);
      introRaf = 0;
    }
    document.body.classList.remove("intro-playing", "intro-fade", "intro-phone");
    if (introEl) introEl.classList.remove("active");
    removeEventListener("pointerdown", speedUpIntro, true);
    removeEventListener("keydown", speedUpIntro, true);
  }
  function speedUpIntro() {
    if (!introPlaying) return;
    introTargetSpeed = introTargetSpeed < 2.75 ? 2.75
      : Math.min(4, introTargetSpeed + 1.25);
    if (isPhone()) {
      /* tap fast-forwards smoothly: raise playbackRate once and
         pull the finish timer in; never an instant skip */
      introSpeed = introTargetSpeed;
      applyIntroSpeed();
      introTimers.forEach(clearTimeout); introTimers = [];
      introTimers.push(setTimeout(finishIntro,
        Math.max(180, introTotal / introTargetSpeed)));
    }
  }
  function introClock(ts) {
    if (!introPlaying) return;
    if (introLastTs === null) introLastTs = ts;
    var realDt = Math.min(100, Math.max(0, ts - introLastTs));
    introLastTs = ts;
    introSpeed += (introTargetSpeed - introSpeed) *
      Math.min(1, realDt / 160);
    if (Math.abs(introTargetSpeed - introSpeed) < 0.01)
      introSpeed = introTargetSpeed;
    var virtualDt = realDt * introSpeed;
    introElapsed += virtualDt;
    if (!IS_APP || introTargetSpeed > 1) applyIntroSpeed(); /* v106 app: no per-frame animation scan unless tap fast-forward */
    if (introElapsed >= introTotal) { finishIntro(); return; }
    introRaf = introFrame(introClock);
  }
  function startIntroClock(totalMs) {
    introTotal = totalMs;
    introElapsed = 0;
    introSpeed = 1;
    introTargetSpeed = 1;
    introLastTs = null;
    if (isPhone()) {
      /* v109 phone entry: compositor-only CSS timeline (transform/
         opacity) + ONE finish timer. No rAF loop, no per-frame
         getAnimations() scan competing with the entry frames. */
      introTimers.push(setTimeout(finishIntro, totalMs + 250));
      return;
    }
    introRaf = introFrame(introClock);
    introTimers.push(setTimeout(finishIntro, totalMs + 900));
  }
  function playIntro() {
    if (!introEl || prefs.intro === false) return;
    var intensity = Number(CONFIG.appearance.introIntensity) || 1;
    intensity = Math.max(0.5, Math.min(1.5, intensity));
    document.documentElement.style.setProperty("--intro-intensity", intensity);
    var sloganEl = document.getElementById("introSlogan");
    if (sloganEl) {
      var sloganTxt = t(CONFIG.texts.heroSlogan).trim();
      sloganEl.innerHTML = (lang === "ar" ? sloganTxt.split(/\s+/) : sloganTxt.split(""))
        .map(function (w, i) {
          return '<span class="slogan-word"><span class="slogan-letter" style="--i:' + i + '">' +
            esc(w === " " ? "\u00a0" : w) + '</span></span>';
        }).join(lang === "ar" ? " " : "");
    }
    introPlaying = true;
    introEl.classList.add("active");
    addEventListener("pointerdown", speedUpIntro, true);
    addEventListener("keydown", speedUpIntro, true);
    if (prefs.reduceMotion) {
      document.body.classList.add("intro-fade");
      startIntroClock(450);
      return;
    }
    document.body.classList.add("intro-playing");
    if (isPhone()) {
      /* v104 falcon entry kept both profiles: hero itself rises in one
         chained timeline, no opaque overlay/second logo/ghost; website
         entry richer/longer, app entry lighter/shorter (v105 split) */
      document.body.classList.add("intro-phone");
      startIntroClock(IS_APP ? 1050 : 1500); /* v106 app entry one chained timeline, no tail wait */
      return;
    }
    startIntroClock(2200);
  }
  if (window.NG7) {
    window.NG7.finishIntro = finishIntro;
    window.NG7.isIntroPlaying = function () { return introPlaying; };
    window.NG7.introSpeed = function () { return introSpeed; };
    window.NG7.introTargetSpeed = function () { return introTargetSpeed; };
    window.NG7.introElapsed = function () { return introElapsed; };
    window.NG7.toggleCard = toggleCard;
    window.NG7.closeCard = closeCard;
    window.NG7.isCardExpanded = function () { return !!expandedCard; };
    window.NG7.expandMs = EXPAND_MS;
    window.NG7.logoFx = function () {
      return { order: LOGO_FX.map(function (f) { return f.id; }),
               durations: LOGO_FX.map(function (f) { return f.dur; }),
               active: fxActive ? fxActive.id : null,
               cooldownMs: LOGO_COOLDOWN,
               cooldownLeft: Math.max(0, Math.round(fxCooldownUntil - Date.now())) };
    };
    window.NG7.galaxyDebug = function () {
      prebuildGalaxy();
      return { built: !!galArt, planets: galArt ? galArt.planets.length : 0,
               milkyLayers: galArt ? galArt.milky.length : 0, orbits: PLANETS.length,
               belt: galArt ? galArt.belt.length : 0, spiral: !!(galArt && galArt.spiral),
               types: PLANETS.map(function (pl) { return pl.type; }),
               active: !!fxActive, paused: fxPaused, free: fxFree,
               focus: fxFocus, elapsed: Math.round(fxElapsed) };
    };
    window.NG7.p45 = function () { return { ring: !!P45.ringCv,
      companion: !!P45.scrollCv, ring3d: true, orb: true, alive: true,
      lead: 0, orbR: P45.orbR || 0, blend: P45.blend || 0,
      free: true, shape: P45.shapeName || "star", mood: P45.mood || "core",
      blackHole: !!P45.bhCv,
      bhPts: P45.bhPts.length,
      spaceScenes: P45.spaceScenes || 0,
      spaceProgress: P45.spaceProgress || 0 }; };
    window.NG7.logoTap = logoTap;
    window.NG7.endLogoEffect = endLogoEffect;
  }
  /* ===== v45 particle animations (adapted open MIT techniques:
     canvas particle sphere + particle-text morph; credited in README) ===== */
  var P45 = { blend: 0, lead: 0, orbR: 0, bhPts: [], bhCv: null, ringCv: null, scrollCv: null };
  function p45rand(seed) { return function () { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }; }
  function textPoints(text, n, w, h) {
    var cv = document.createElement("canvas"); cv.width = 480; cv.height = 180;
    var g = cv.getContext("2d");
    g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle";
    g.font = "900 150px Arial, sans-serif";
    g.fillText(text, 240, 95);
    var data;
    try { data = g.getImageData(0, 0, 480, 180).data; } catch (e) { return null; }
    if (!data || data.length < 480 * 180 * 4) return null;
    var pool = [];
    for (var y = 0; y < 180; y += 3) for (var x = 0; x < 480; x += 3)
      if (data[(y * 480 + x) * 4 + 3] > 128) pool.push([x / 480 - .5, y / 180 - .5]);
    if (!pool.length) return null;
    var rnd = p45rand(1234), out = [];
    for (var i = 0; i < n; i++) {
      var q = pool[Math.floor(rnd() * pool.length)];
      out.push({ x: q[0] * w, y: q[1] * h, z: (rnd() - .5) * 0.12 });
    }
    return out;
  }
  function shapePoints(kind, n, R) {
    var rnd = p45rand(700 + kind * 97), out = [], i, a, t;
    for (i = 0; i < n; i++) {
      if (kind === 0) { /* sphere */
        var th = rnd() * 6.283, ph = Math.acos(2 * rnd() - 1);
        out.push({ x: Math.sin(ph) * Math.cos(th), y: Math.cos(ph) * .92,
                   z: Math.sin(ph) * Math.sin(th) });
      } else if (kind === 1) { /* spiral galaxy */
        t = Math.pow(rnd(), .7); a = (i % 2) * Math.PI + t * 4.6 + (rnd() - .5) * .5;
        out.push({ x: Math.cos(a) * t * 1.25, y: Math.sin(a) * t * .48, z: (rnd() - .5) * .18 });
      } else if (kind === 2) { /* NG7 text (unit space, scaled at draw) */
        out.push({ x: 0, y: 0, z: 0 });
      } else if (kind === 3) { /* star outline */
        var seg5 = Math.floor(rnd() * 10), u5 = rnd();
        var r1 = seg5 % 2 ? 0.42 : 0.95, r2 = seg5 % 2 ? 0.95 : 0.42;
        var a1 = seg5 * Math.PI / 5 - Math.PI / 2, a2 = a1 + Math.PI / 5;
        out.push({ x: Math.cos(a1) * r1 + (Math.cos(a2) * r2 - Math.cos(a1) * r1) * u5,
                   y: Math.sin(a1) * r1 + (Math.sin(a2) * r2 - Math.sin(a1) * r1) * u5,
                   z: (rnd() - .5) * .15 });
      } else if (kind === 4) { /* cube edges */
        var e = Math.floor(rnd() * 12), u = rnd() * 2 - 1, c = [-.62, .62];
        var A = [[c[0],c[0],c[0]],[c[1],c[0],c[0]],[c[1],c[1],c[0]],[c[0],c[1],c[0]],
                 [c[0],c[0],c[1]],[c[1],c[0],c[1]],[c[1],c[1],c[1]],[c[0],c[1],c[1]]];
        var E = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
        var p1 = A[E[e][0]], p2 = A[E[e][1]], f = (u + 1) / 2;
        out.push({ x: p1[0] + (p2[0] - p1[0]) * f, y: p1[1] + (p2[1] - p1[1]) * f,
                   z: p1[2] + (p2[2] - p1[2]) * f });
      } else if (kind === 5) { /* ring / torus */
        a = rnd() * 6.283; t = rnd() * 6.283;
        out.push({ x: Math.cos(a) * (0.85 + .16 * Math.cos(t)),
                   y: Math.sin(a) * (0.85 + .16 * Math.cos(t)) * .92,
                   z: .16 * Math.sin(t) });
      } else if (kind === 7) { /* diamond: faceted gem outline + core */
        t = rnd(); var dy = (t - .5) * 1.9, dw = (1 - Math.abs(t - .5) * 1.55) * .72;
        a = rnd() * 6.283;
        out.push({ x: Math.cos(a) * Math.max(.03, dw), y: dy, z: Math.sin(a) * Math.max(.03, dw) * .7 });
      } else if (kind === 8) { /* crown: band + five points */
        if (rnd() < .45) { a = rnd() * 6.283;
          out.push({ x: Math.cos(a) * .82, y: .42 + (rnd() - .5) * .16, z: Math.sin(a) * .82 });
        } else { var pk = Math.floor(rnd() * 5), pa = pk / 5 * 6.283, pu = rnd();
          out.push({ x: Math.cos(pa) * .82 * (1 - pu * .25), y: .42 - pu * .95,
                     z: Math.sin(pa) * .82 * (1 - pu * .25) }); }
      } else if (kind === 9) { /* crescent moon */
        a = (rnd() * 1.55 - .775) * Math.PI; t = .72 + rnd() * .26;
        out.push({ x: Math.cos(a) * t + .22, y: Math.sin(a) * t, z: (rnd() - .5) * .16 });
      } else if (kind === 10) { /* infinity loop */
        a = rnd() * 6.283; var den = 1 + Math.sin(a) * Math.sin(a);
        out.push({ x: Math.cos(a) / den * 1.35, y: Math.sin(a) * Math.cos(a) / den * 1.35,
                   z: (rnd() - .5) * .2 });
      } else if (kind === 11) { /* comet: bright head + streaming tail */
        t = Math.pow(rnd(), 1.7);
        out.push({ x: .62 - t * 1.75 + (rnd() - .5) * .1 * (1 + t * 2.2),
                   y: -.42 + t * 1.05 + (rnd() - .5) * .1 * (1 + t * 2.2),
                   z: (rnd() - .5) * .18 });
      } else if (kind === 12) { /* atom: nucleus + three tilted orbits */
        if (rnd() < .18) { a = rnd() * 6.283; t = rnd() * .2;
          out.push({ x: Math.cos(a) * t, y: Math.sin(a) * t, z: (rnd() - .5) * .2 });
        } else { var orb = Math.floor(rnd() * 3), oa = rnd() * 6.283;
          var ox = Math.cos(oa) * .95, oy = Math.sin(oa) * .38;
          var tilt = orb * Math.PI / 3;
          out.push({ x: ox * Math.cos(tilt) - oy * Math.sin(tilt),
                     y: ox * Math.sin(tilt) + oy * Math.cos(tilt),
                     z: Math.sin(oa) * .22 }); }
      } else { /* helix */
        t = rnd(); a = t * 12.56 + (i % 2) * Math.PI;
        out.push({ x: Math.cos(a) * .55, y: (t - .5) * 1.7, z: Math.sin(a) * .55 });
      }
    }
    if (kind === 2) {
      var tp = textPoints("NG7", n, 2.5, 0.95);
      if (tp) return tp;
      return shapePoints(0, n, R);
    }
    return out;
  }
  /* 1+2+3 v60: ONE particle system, BIG CLEAR ORB, FREE LIVING STARS.
     A large bright 3D particle sphere lives around/behind the logo: back
     hemisphere behind the letters, front hemisphere in front but dimmed
     over the letters/slogan so text stays clean (depth occlusion). The
     orb rotates and breathes CONTINUOUSLY — the site is alive, never
     waiting. v60 (Nabil): the stars are NOT tied to scrolling. They have
     their own brain and clock: when the logo leaves view they descend
     smoothly on their own timing (never dragged by scroll position or
     speed), then wander/orbit freely around where they are, morph on
     their own schedule into shapes that suit the section they are in,
     lean curiously toward the pointer, play wider when you are idle and
     calm down while you read. Nothing ever spawns or despawns. */
  function smooth01(x) { x = Math.max(0, Math.min(1, x)); return x * x * x * (x * (x * 6 - 15) + 10); } /* v76 smootherstep: zero vel+accel at ends */
  function initLogoRing3D() {
    var btn = document.getElementById("logoBtn");
    if (!btn || P45.ringCv) return;
    var back = document.createElement("canvas");
    back.className = "ring-back"; back.setAttribute("aria-hidden", "true");
    var front = document.createElement("canvas");
    front.className = "ring-front"; front.setAttribute("aria-hidden", "true");
    document.body.appendChild(back); document.body.appendChild(front);
    P45.ringCv = back; P45.scrollCv = front; P45.blend = 0;
    var slogan = document.querySelector(".hero-slogan");
    var rnd = p45rand(777), N = innerWidth < 700 ? (IS_APP ? 190 : 280) : 680 /* v103 orb presence restored (v102 210 too dim, v101 300 too much) */ /* v87 PC lighter, slightly larger sprites below */ /* v83 phone: fewer sprites, same clear orb */, ring = []; /* v63 phone lighter, same big clear orb (slightly larger dots below) */
    for (var i = 0; i < N; i++) {
      /* Fibonacci sphere: even, clear coverage like the screenshot */
      var yy0 = 1 - (i / (N - 1)) * 2, rad = Math.sqrt(Math.max(0, 1 - yy0 * yy0));
      var th = i * 2.399963 + (rnd() - .5) * .05;
      var shell = 0.94 + rnd() * 0.10;
      ring.push({ px: Math.cos(th) * rad * shell, py: yy0 * shell,
                  pz: Math.sin(th) * rad * shell,
                  s: (innerWidth < 700 ? (IS_APP ? 1.05 : .95) : .85) + rnd() * (innerWidth < 700 ? (IS_APP ? 1.35 : 1.25) : 1.55), o: (innerWidth < 700 ? (IS_APP ? .62 : .55) : .5) + rnd() * (innerWidth < 700 ? (IS_APP ? .38 : .45) : .5), /* v103 particle size/alpha near v101 */ tw: rnd() * 6.283, ox: 0, oy: 0,
                  delay: rnd(), ovx: 0, ovy: 0, lane: 0, swirl: 0 }); /* v76 flee velocity: continuous, no snap */
      var qp = ring[ring.length - 1];
      qp.lane = 1.025 + (qp.o - 0.5) * 0.014 + Math.sin(qp.tw * 3) * 0.003; /* v94 precomputed, was sin/particle/frame */
      qp.swirl = Math.sin(qp.tw) * 0.35;
    }
    /* free-star brain: shapes precomputed once, morphs on its own clock */
    /* v94 shapes built lazily on first morph/descent: 13xN points +
       NG7 text raster were pure boot cost while the orb is a sphere */
    var shapeSets = null;
    function ensureShapes() {
      if (shapeSets) return;
      shapeSets = [shapePoints(3, N, 1), shapePoints(4, N, 1),
                     shapePoints(5, N, 1), shapePoints(1, N, 1),
                     shapePoints(6, N, 1), shapePoints(0, N, 1),
                     shapePoints(2, N, 1), shapePoints(7, N, 1),
                     shapePoints(8, N, 1), shapePoints(9, N, 1),
                     shapePoints(10, N, 1), shapePoints(11, N, 1),
                     shapePoints(12, N, 1)]; /* v74 luxury shapes */
    }
    var shapeNames = ["star", "cube", "ring", "galaxy", "helix", "sphere", "NG7",
                      "diamond", "crown", "crescent", "infinity", "comet", "atom"];
    /* the shape that suits the place they are in (section mood) */
    var moodShape = { collection: 0, universe: 3, about: 2, principles: 1,
                      showcase: 4, roadmap: 2, faq: 5, ecosystem: 3 };
    var brain = { e: 0, cx: -1, cy: -1, vx: 0, vy: 0,
                  shapeFrom: 0, shapeTo: 0, morph: 1, morphStart: 0,
                  nextMorph: 0, anchorX: 0.5, anchorY: 0.4, nextAnchor: 0,
                  anchorSide: 1, mood: "core", lastInteract: 0, seed: 0.37, clock: 0,
                  eVel: 0, clockVel: 0, cvx: 0, cvy: 0, play: 0.45, lean: 0, leanX: 0, leanY: 0,
                  anchorCurX: 0.5, anchorCurY: 0.4, rotPhase: 0, shapePhase: 0.4, pulsePhase: 0,
                  clockPhase: 0, morphFromPts: null, hx: -1, hy: -1, placeR: 1,
                  rotLean: 0, moodCand: null, moodSince: 0, pendingShape: -1 }; /* v77 decoupled follow state */
    P45.shapeName = "star"; P45.mood = "core";
    /* v70 star behaviour system: 10 places x 10 behaviours = 100
       states. Not a routine: a small decision brain scores every
       behaviour from context (place, idle time, pointer, scrolling,
       clock, energy, memory of recent states) and chooses, so the
       same place rarely plays the same way twice. */
    var STAR_PLACES = ["core","collection","universe","about","principles",
                       "showcase","roadmap","faq","ecosystem","clock"];
    var STAR_BEHAVIORS = ["orbit","wander","curious","playful","calm",
                          "dance","spiral","breathe","guard","explore"];
    var STAR_STATES = [];
    STAR_PLACES.forEach(function (place, pi) {
      STAR_BEHAVIORS.forEach(function (beh, bi) {
        var h = ((pi + 1) * 37 + (bi + 1) * 91) % 100 / 100;
        STAR_STATES.push({ id: pi * 10 + bi, place: place, behavior: beh,
          speed: 0.5 + h * 1.3, wander: 0.3 + ((h * 7) % 1) * 1.4,
          radius: 0.82 + ((h * 13) % 1) * 0.42, spin: 0.4 + ((h * 17) % 1) * 1.8,
          pulse: ((h * 23) % 1) * 0.09, shape: (pi * 3 + bi * 7) % 13, /* v74 all luxury shapes in rotation */
          energyCost: 0.2 + ((h * 29) % 1) * 0.8 });
      });
    });
    P45.starStates = STAR_STATES.length;
    /* v71 place personality: how stars behave in each place */
    var PLACE_PROFILE = {
      core:{y:0.40,r:1.0}, collection:{y:0.36,r:0.92}, universe:{y:0.42,r:1.08},
      about:{y:0.38,r:0.88}, principles:{y:0.34,r:0.95}, showcase:{y:0.44,r:1.05},
      roadmap:{y:0.40,r:0.9}, faq:{y:0.36,r:0.85}, ecosystem:{y:0.42,r:1.02},
      clock:{y:0.5,r:1.0} };
    brain.state = STAR_STATES[0]; brain.stateUntil = 0;
    brain.energy = 0.8; brain.memory = []; brain.params = null;
    function decideState(now, ctx) {
      var place = ctx.clock ? "clock" : (STAR_PLACES.indexOf(brain.mood) > -1 ? brain.mood : "core");
      var best = null, bestScore = -1e9;
      STAR_STATES.forEach(function (st) {
        if (st.place !== place) return;
        var score = brainRnd() * 0.55; /* spontaneity */
        if (ctx.clock && st.behavior === "orbit") score += 3;
        if (ctx.idle > 9000 && (st.behavior === "playful" || st.behavior === "explore" || st.behavior === "dance")) score += 1.4;
        if (ctx.idle < 2500 && (st.behavior === "calm" || st.behavior === "guard" || st.behavior === "breathe")) score += 1.1;
        if (ctx.pointer && st.behavior === "curious") score += 1.6;
        if (ctx.scrolling && (st.behavior === "calm" || st.behavior === "guard")) score += 1.2;
        if (brain.energy < 0.3 && (st.behavior === "breathe" || st.behavior === "calm")) score += 1.5;
        if (brain.energy > 0.75 && (st.behavior === "dance" || st.behavior === "spiral")) score += 0.8;
        if (prefs.mode === "calm" && (st.behavior === "calm" || st.behavior === "breathe")) score += 1;
        if (prefs.mode === "cinematic" && (st.behavior === "spiral" || st.behavior === "dance")) score += 0.9;
        var recent = brain.memory.indexOf(st.id);
        if (recent > -1) score -= (brain.memory.length - recent) * 0.45; /* memory: no repeats */
        if (brain.state && st.id === brain.state.id) score -= 0.8;
        if (score > bestScore) { bestScore = score; best = st; }
      });
      brain.state = best;
      brain.memory.push(best.id);
      if (brain.memory.length > 6) brain.memory.shift();
      brain.energy = Math.max(0.12, Math.min(1,
        brain.energy - best.energyCost * 0.16 + (best.behavior === "breathe" || best.behavior === "calm" ? 0.35 : 0.06)));
      brain.stateUntil = now + (4200 + brainRnd() * 5200) / Math.max(0.25, prefs.behavior || 1); /* v73 Admin behaviour pace */
      P45.starState = best.place + ":" + best.behavior;
      P45.starEnergy = Math.round(brain.energy * 100);
      if (best.shape !== brain.shapeTo && brain.e > 0.3 && !prefs.reduceMotion)
        requestMorph(best.shape, now);
    }
    function requestMorph(next, now) { /* v77 never interrupt a morph mid-flight: queue it, shapes finish becoming themselves first */
      if (brain.morph < 0.85) { brain.pendingShape = next; return; }
      startMorph(next, now);
    }
    function startMorph(next, now) { /* v76 snapshot current blend: interrupting a morph never jumps */
      ensureShapes(); /* v94 */
      var sm0 = smooth01(brain.morph), from = brain.morphFromPts || shapeSets[brain.shapeFrom], to = shapeSets[brain.shapeTo];
      brain.morphFromPts = ring.map(function (q, i) {
        var smi = smooth01(sm0 * 1.35 - q.delay * 0.35);
        return { x: from[i].x + (to[i].x - from[i].x) * smi,
                 y: from[i].y + (to[i].y - from[i].y) * smi,
                 z: from[i].z + (to[i].z - from[i].z) * smi };
      });
      brain.shapeFrom = brain.shapeTo; brain.shapeTo = next;
      brain.morph = 0; brain.morphStart = now;
      P45.shapeName = shapeNames[next];
    }
    function brainRnd() { /* own deterministic wander stream */
      brain.seed = (brain.seed * 9301 + 49297) % 233280;
      return brain.seed / 233280;
    }
    function pickAnchor(now) {
      /* a new free home in the viewport, alternating sides, never centre-locked */
      brain.anchorSide = -brain.anchorSide;
      brain.anchorX = 0.5 + brain.anchorSide * (0.06 + brainRnd() * 0.16);
      brain.anchorY = 0.30 + brainRnd() * 0.26;
      brain.nextAnchor = now + 7000 + brainRnd() * 5000;
    }
    function pickShape(now) {
      var mood = moodShape[brain.mood];
      var next;
      if (mood !== undefined && mood !== brain.shapeTo && brainRnd() < 0.65) next = mood;
      else { do { next = Math.floor(brainRnd() * shapeNames.length); } /* v94 */
             while (next === brain.shapeTo); }
      requestMorph(next, now);
      var base = prefs.mode === "calm" ? 12000
               : prefs.mode === "cinematic" ? 6000 : 8500;
      brain.nextMorph = now + base + brainRnd() * 3500;
    }
    var lastT = 0, orbFrameNo = 0, gbCtx = back.getContext("2d"), gfCtx = front.getContext("2d"), cachedLr = null, cachedSr = null;
    var orbCvW = 0, orbCvH = 0;
    /* v85 rotate/resize/font swap must not leave the orb centred on a
       stale logo rect for up to 90 frames */
    addEventListener("resize", function () { cachedLr = null; cachedSr = null; }, { passive: true });
    if (document.fonts && document.fonts.ready)
      document.fonts.ready.then(function () { cachedLr = null; cachedSr = null; });
    var dotSprite = (function () { /* v77 pre-rendered dot: drawImage beats 340 arc fills while scrolling */
      var c = document.createElement("canvas"); c.width = c.height = 64;
      var g = c.getContext("2d"), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.32, "rgba(255,255,255,0.96)");
      gr.addColorStop(0.55, "rgba(235,240,248,0.34)"); gr.addColorStop(1, "rgba(220,228,240,0)");
      g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return c;
    })();
    var frontCleared = false;
    var orbPrevB = null, orbPrevF = null; /* v99 dirty-rect clears */
    ["pointerdown", "keydown", "touchstart"].forEach(function (ev) {
      window.addEventListener(ev, function () {
        brain.lastInteract = performance.now();
      }, { passive: true });
    });
    /* mouse scatter lives HERE now: the rotating orb/companion particles
       flee the cursor, background stars stay calm (Nabil clarification) */
    var orbMouse = { x: -9999, y: -9999, active: false, speed: 0, lastT: 0, touch: false };
    var fineOrb = window.matchMedia("(hover: hover) and (pointer: fine)");
    window.addEventListener("pointermove", function (e) {
      var isTouch = e.pointerType === "touch";
      if (isTouch && IS_APP) return; /* v106 app: orb never flees/follows touch */
      if (!isTouch && !fineOrb.matches) return;
      var nowMs = performance.now();
      if (orbMouse.active && orbMouse.lastT) {
        var inst = Math.hypot(e.clientX - orbMouse.x, e.clientY - orbMouse.y) /
                   Math.max((nowMs - orbMouse.lastT) / 1000, 0.008);
        orbMouse.speed = Math.max(orbMouse.speed, Math.min(inst, 2600));
      }
      orbMouse.lastT = nowMs; orbMouse.touch = isTouch;
      orbMouse.x = e.clientX; orbMouse.y = e.clientY; orbMouse.active = true;
      brain.lastInteract = nowMs;
    }, { passive: true });
    function orbMouseGone() { orbMouse.active = false; orbMouse.x = -9999; orbMouse.y = -9999; orbMouse.speed = 0; }
    document.addEventListener("mouseleave", orbMouseGone);
    window.addEventListener("pointerup", function (e) { if (e.pointerType === "touch") orbMouseGone(); }, { passive: true });
    window.addEventListener("pointercancel", orbMouseGone, { passive: true });
    window.addEventListener("blur", orbMouseGone);
    var orbRunning = false, orbCleared = false;
    /* v99 hoisted out of frame: no closure allocation per frame.
       Critically-damped spring, velocity-continuous (v76). */
    var springOut = [0, 0];
    function springTo(cur, vel, target, omega, dt) {
      var steps = dt > 0.034 ? 3 : 1, h = dt / steps;
      for (var si2 = 0; si2 < steps; si2++) {
        vel += ((target - cur) * omega * omega - 2 * omega * vel) * h;
        cur += vel * h;
      }
      springOut[0] = cur; springOut[1] = vel;
      return springOut; /* reused pair, read immediately */
    }
    function frame(now) {
      if (document.hidden) { orbRunning = false; lastT = 0; return; }
      requestAnimationFrame(frame);
      if (fxActive || spaceActive ||
          modalBack.classList.contains("open") || !prefs.stars || prefs.orbStars === false) {
        /* v90 never leave a frozen companion ring hanging over the
           planet show / space mode / a card */
        if (!orbCleared) {
          orbCleared = true;
          gbCtx.setTransform(1, 0, 0, 1, 0, 0);
          gbCtx.clearRect(0, 0, back.width, back.height);
          gfCtx.setTransform(1, 0, 0, 1, 0, 0);
          gfCtx.clearRect(0, 0, front.width, front.height);
          orbPrevB = orbPrevF = null; /* v99 */
        }
        return;
      }
      orbCleared = false;
      /* v69 stars stay alive for the clock: they travel to it, orbit
         it, and glide back to the site when it closes */
      /* v63: while touch-scrolling on phone, orb renders every 2nd frame
         (scroll itself stays native 60fps; stars still glide smoothly) */
      orbFrameNo++; /* v76 every frame: skipping frames made motion choppy */
      var W = innerWidth, H = innerHeight;
      var dpr = Math.min(devicePixelRatio || 1, W < 700 ? (IS_APP ? 1 : 1.15) : 1.3); /* v103 orb DPR back to v101 clarity */
      var tw = Math.round(W * dpr), th = Math.round(H * dpr);
      if (tw !== orbCvW || Math.abs(th - orbCvH) > 140 * dpr) {
        orbCvW = tw; orbCvH = th;
        back.width = tw; back.height = th;
        front.width = tw; front.height = th;
        orbPrevB = orbPrevF = null; /* v99 resize already cleared both */
      }
      var gb = gbCtx, gf = gfCtx; /* v63 cached contexts */
      /* v99 clear only last frame's particle bounds (+sprite margin),
         not two full screens: same pixels erased, far less fill-rate */
      gb.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (orbPrevB) gb.clearRect(orbPrevB[0], orbPrevB[1], orbPrevB[2], orbPrevB[3]);
      else gb.clearRect(0, 0, W, H);
      if (brain.e < 0.97) {
        gf.setTransform(dpr, 0, 0, dpr, 0, 0);
        if (orbPrevF) gf.clearRect(orbPrevF[0], orbPrevF[1], orbPrevF[2], orbPrevF[3]);
        else gf.clearRect(0, 0, W, H);
      }
      if (!cachedLr || orbFrameNo % 90 === 0) { /* v76 document coords: scroll tracked exactly, no rect jumps */
        var br0 = btn.getBoundingClientRect();
        cachedLr = { left: br0.left + scrollX, top: br0.top + scrollY, width: br0.width, height: br0.height };
        /* v102 protect ALL hero text (kicker/slogan/sub/cta/hint), not
           just the slogan: union rect of the hero text block */
        var txEls = document.querySelectorAll(".hero-kicker,.hero-slogan,.hero-sub,.hero .cta,.hero-hint");
        var uL = 1e9, uT = 1e9, uR = -1e9, uB = -1e9;
        for (var te = 0; te < txEls.length; te++) {
          var tr = txEls[te].getBoundingClientRect();
          if (!tr.width) continue;
          if (tr.left < uL) uL = tr.left; if (tr.top < uT) uT = tr.top;
          if (tr.right > uR) uR = tr.right; if (tr.bottom > uB) uB = tr.bottom;
        }
        cachedSr = uR > uL ? { left: uL + scrollX, top: uT + scrollY, width: uR - uL, height: uB - uT } : null;
      }
      /* v85 view rects reused, no per-frame objects */
      if (!frame.lr) { frame.lr = {}; frame.sr = {}; }
      var lr = frame.lr, sr = cachedSr ? frame.sr : null;
      lr.left = cachedLr.left - scrollX; lr.top = cachedLr.top - scrollY;
      lr.width = cachedLr.width; lr.height = cachedLr.height;
      lr.right = lr.left + lr.width; lr.bottom = lr.top + lr.height;
      if (!lr.width) return;
      if (sr) {
        sr.left = cachedSr.left - scrollX; sr.top = cachedSr.top - scrollY;
        sr.width = cachedSr.width; sr.height = cachedSr.height;
        sr.right = sr.left + sr.width; sr.bottom = sr.top + sr.height;
      }
      var dt = Math.min(0.05, Math.max(0.001, (now - (lastT || now)) / 1000)); /* v77 hitch = gentle slow-mo, never a leap */
      lastT = now; orbMouse.speed *= Math.exp(-dt * 3.5);
      /* v85 a parked cursor used to count as interaction forever, so
         idle play/curiosity never engaged; expire after 2.5s still */
      if (orbMouse.active && now - orbMouse.lastT > 2500 && !orbMouse.touch)
        orbMouse.active = false;
      /* FREE DESCENT: only whether the logo is in view matters, never the
         scroll position/speed. e glides on the stars' own clock (~2.6s),
         so they descend smoothly and return smoothly, at their pace. */
      var heroHome = lr.bottom > H * 0.16 && lr.top < H * 0.8;
      var eTarget = heroHome ? 0 : 1;
      /* v90 back at the hero the stars are the filled sphere again —
         a leftover companion/clock ring outline must morph home */
      if (heroHome && brain.shapeTo !== 5 && brain.morph >= 1 &&
          !prefs.reduceMotion && brain.clock < 0.05) {
        if (brain.e < 0.02) { /* v94 invisible: no morph snapshot at boot */
          brain.shapeFrom = brain.shapeTo = 5; brain.morphFromPts = null;
          P45.shapeName = "sphere";
        } else startMorph(5, now);
      }
      var eRes = springTo(brain.e, brain.eVel, eTarget, prefs.reduceMotion ? 3.2 : 1.55, dt);
      brain.e = Math.max(0, Math.min(1, eRes[0])); brain.eVel = eRes[1];
      if ((brain.e === 0 && brain.eVel < 0) || (brain.e === 1 && brain.eVel > 0)) brain.eVel = 0;
      var e = smooth01(brain.e);
      P45.blend = e; P45.lead = 0;
      var clockTarget = ssActive ? 1 : 0;
      var cRes = springTo(brain.clock, brain.clockVel, clockTarget, prefs.reduceMotion ? 3.2 : 0.82, dt); /* v96 same hero stars travel slowly to the frame and back, never spawn */
      brain.clock = Math.max(0, Math.min(1, cRes[0])); brain.clockVel = cRes[1];
      if ((brain.clock === 0 && brain.clockVel < 0) || (brain.clock === 1 && brain.clockVel > 0)) brain.clockVel = 0;
      var clockBlend = smooth01(brain.clock);
      P45.clockBlend = clockBlend;
      var clockCx = W / 2, clockCy = H / 2;
      var clockR = Math.min(W * 0.92, H * 0.86, 540) / 2;
      var logoCx = lr.left + lr.width / 2, logoCy = lr.top + lr.height / 2;
      /* BIG orb: ~92% of phone width, centred just below the logo */
      var orbR = Math.min(W * 0.46, Math.max(lr.width * 0.62, Math.min(W, H) * 0.42));
      P45.orbR = Math.round(orbR);
      var pcOrb = W >= 1024 && fineOrb.matches; /* v81 PC only; phone/tablet keep v78 centre */
      var orbCx = logoCx, orbCy = logoCy + lr.height * (pcOrb ? 0.38 : 0.06); /* v81 lower on PC, phone unchanged */
      /* intelligence: notice the place they are in; a new section makes
         them choose a fitting shape soon and drift to a fresh side */
      /* v77 stars know where they are, but react when you settle there —
         flying past sections while scrolling must not yank shape/anchor
         every half second (that read as sudden, unsmooth changes) */
      var scrollingNow = document.body.classList.contains("is-scrolling"); /* v99 once per frame */
      var moodNow = document.body.getAttribute("data-atmo") || "core";
      if (moodNow !== brain.moodCand) { brain.moodCand = moodNow; brain.moodSince = now; }
      var settledHere = now - brain.moodSince > 850 && !scrollingNow;
      if (settledHere && brain.moodCand !== brain.mood) {
        brain.mood = brain.moodCand; P45.mood = brain.mood;
        brain.stateUntil = Math.min(brain.stateUntil || now + 900, now + 900);
        if (e > 0.4) {
          brain.nextMorph = Math.max(now + 1600,
            Math.min(brain.nextMorph || now + 2600, now + 2600));
          brain.nextAnchor = Math.min(brain.nextAnchor || now + 2400, now + 2400);
          var prof = PLACE_PROFILE[brain.mood];
          if (prof) brain.anchorY = prof.y;
        }
      }
      var mood = brain.mood;
      if (!brain.nextMorph) brain.nextMorph = now + 5000;
      var idleNow = now - (brain.lastInteract || now);
      if (now >= brain.stateUntil && !prefs.reduceMotion)
        decideState(now, { clock: ssActive, idle: idleNow,
          pointer: orbMouse.active,
          scrolling: scrollingNow });
      var targetParams = brain.state || STAR_STATES[0];
      if (!brain.params) brain.params = { speed: 1, wander: 1, radius: 1, spin: 1, pulse: 0.03 };
      var pk = 1 - Math.exp(-dt / 1.8); /* v76 frame-rate independent */
      brain.params.speed += (targetParams.speed - brain.params.speed) * pk;
      brain.params.wander += (targetParams.wander - brain.params.wander) * pk;
      brain.params.radius += (targetParams.radius - brain.params.radius) * pk;
      brain.params.spin += (targetParams.spin - brain.params.spin) * pk;
      brain.params.pulse += (targetParams.pulse - brain.params.pulse) * pk;
      var bp = brain.params;
      if (!brain.nextAnchor) pickAnchor(now);
      if (now >= brain.nextAnchor && e > 0.4 && !scrollingNow) pickAnchor(now); /* v77 no new home mid-scroll */
      if (now >= brain.nextMorph && e > 0.3 && !prefs.reduceMotion &&
          !scrollingNow) pickShape(now); /* v77 shapes change when calm, not mid-flight */
      if (brain.morph < 1)
        brain.morph = Math.min(1, (now - brain.morphStart) / 4200); /* v77 slower, silkier morph */
      if (brain.morph >= 0.85 && brain.pendingShape > -1 &&
          brain.pendingShape !== brain.shapeTo && !prefs.reduceMotion) {
        var pend = brain.pendingShape; brain.pendingShape = -1;
        startMorph(pend, now);
      } else if (brain.pendingShape === brain.shapeTo) brain.pendingShape = -1;
      /* free wander: lissajous play around their anchor; wider when idle,
         calmer while you interact/read; curious lean toward the pointer */
      var idleFor = now - (brain.lastInteract || now);
      var playTarget = prefs.reduceMotion ? 0 : idleFor > 6000 ? 1 : 0.45;
      brain.play += (playTarget - brain.play) * (1 - Math.exp(-dt / 1.3)); /* v76 amplitude eases, no jump */
      var play = brain.play * bp.wander;
      var wx = Math.sin(now * 0.00021) * W * 0.055 * play
             + Math.sin(now * 0.000083 + 1.7) * W * 0.04 * play;
      var wy = Math.sin(now * 0.00031 + 0.6) * H * 0.045 * play
             + Math.cos(now * 0.00011) * H * 0.03 * play;
      var ak = 1 - Math.exp(-dt / 1.7); /* v76 anchor itself glides to its new home */
      brain.anchorCurX += (brain.anchorX - brain.anchorCurX) * ak;
      brain.anchorCurY += (brain.anchorY - brain.anchorCurY) * ak;
      var txC = brain.anchorCurX * W + wx, tyC = brain.anchorCurY * H + wy;
      var leanTarget = (orbMouse.active && !orbMouse.touch && e > 0.4) ? 1 : 0;
      brain.lean += (leanTarget - brain.lean) * (1 - Math.exp(-dt / 0.9));
      var leanTX = Math.max(-70, Math.min(70, (orbMouse.x - txC) * 0.16)) * brain.lean;
      var leanTY = Math.max(-50, Math.min(50, (orbMouse.y - tyC) * 0.16)) * brain.lean;
      var lk = 1 - Math.exp(-dt / 0.7);
      brain.leanX += (leanTX - brain.leanX) * lk;
      brain.leanY += (leanTY - brain.leanY) * lk;
      txC += brain.leanX; tyC += brain.leanY;
      if (brain.cx < 0) { brain.cx = orbCx; brain.cy = orbCy; }
      var xRes = springTo(brain.cx, brain.cvx, txC, 1.15, dt); /* v76 velocity-continuous centre */
      var yRes = springTo(brain.cy, brain.cvy, tyC, 1.15, dt);
      brain.cx = xRes[0]; brain.cvx = xRes[1];
      brain.cy = yRes[0]; brain.cvy = yRes[1];
      brain.vx = brain.cvx; brain.vy = brain.cvy;
      var cx = brain.cx, cy = brain.cy;
      /* v77 FOLLOW, NOT TIED: the orb's home centre is its own smoothed
         state. At the hero it follows the logo closely; the moment you
         scroll away it stops being dragged by the logo's viewport
         position (fast scroll used to stretch/tear the cluster) and
         glides to the companion centre at capped speed. Returning, it
         glides back to the logo the same capped, smooth way. */
      if (brain.hx < 0) { brain.hx = orbCx; brain.hy = orbCy; }
      var homeTX = eTarget === 0 ? orbCx : cx;
      var homeTY = eTarget === 0 ? orbCy : cy;
      var homeCap = eTarget === 0 ? 760 : 420; /* px/s, smooth-capped */
      var hvx = (homeTX - brain.hx) / 0.09, hvy = (homeTY - brain.hy) / 0.09;
      brain.hx += homeCap * Math.tanh(hvx / homeCap) * dt;
      brain.hy += homeCap * Math.tanh(hvy / homeCap) * dt;
      var homeCx = brain.hx, homeCy = brain.hy;
      var morphDip = 1 - Math.sin(smooth01(brain.morph) * Math.PI) * 0.05;
      if (!prefs.reduceMotion) { /* v76 integrate phases: changing spin/speed never teleports */
        brain.pulsePhase += dt * 0.45 * bp.speed;
        brain.rotPhase += dt * 0.22 * bp.spin;
        brain.shapePhase += dt * 0.14 * bp.spin;
        brain.clockPhase += dt * 0.16;
      }
      brain.placeR += (((PLACE_PROFILE[brain.mood] || {}).r || 1) - brain.placeR) *
                      (1 - Math.exp(-dt / 1.6)); /* v77 place radius eases, never snaps per section */
      var R = Math.min(W, H) * 0.34 * morphDip * bp.radius * brain.placeR
            * (prefs.reduceMotion ? 1 : 1 + Math.sin(brain.pulsePhase) * (0.03 + bp.pulse));
      var rotY = prefs.reduceMotion ? 0.6 : brain.rotPhase;
      var tiltX = 0.42 + (prefs.reduceMotion ? 0 : Math.sin(now * 0.00011) * 0.09);
      var cyr = Math.cos(rotY), syr = Math.sin(rotY);
      var cxt = Math.cos(tiltX), sxt = Math.sin(tiltX);
      var breathe = prefs.reduceMotion ? 1 : 1 + Math.sin(now * 0.0005) * 0.016;
      var setA = null, setB = null;
      if (e > 0.001 || brain.morph < 1) { /* v94 shapes only when visible */
        ensureShapes();
        setA = brain.morphFromPts || shapeSets[brain.shapeFrom];
        setB = shapeSets[brain.shapeTo];
      }
      var sm = smooth01(brain.morph);
      /* lean into their own travel, like a living thing turning */
      brain.rotLean += (Math.max(-0.22, Math.min(0.22, brain.vx * 0.0006)) - brain.rotLean) *
                       (1 - Math.exp(-dt / 0.8)); /* v77 travel lean eases */
      var shapeRot = prefs.reduceMotion ? 0.4 : brain.shapePhase + brain.rotLean;
      var ca = Math.cos(shapeRot), sa = Math.sin(shapeRot);
      var lift = Math.sin(e * Math.PI) * 26; /* gentle arc while descending */
      var drawFront = e < 0.97; /* v77 companion mode: front canvas sleeps */
      if (!drawFront && !frontCleared) {
        gf.setTransform(dpr, 0, 0, dpr, 0, 0); gf.clearRect(0, 0, W, H);
        frontCleared = true; orbPrevF = null; /* v99 */
      }
      if (drawFront) frontCleared = false;
      /* v99 per-frame invariants hoisted out of the particle loop */
      var pcMouse = pcOrb && orbMouse.active && !orbMouse.touch; /* v81 stronger PC flee only */
      var fleeOn = orbMouse.active && !prefs.reduceMotion;
      var om = pcMouse && !prefs.reduceMotion ? 6.45 : 5.5; /* v81 PC reacts sooner; velocity stays continuous */
      var om2 = om * om, fleeSteps = dt > 0.02 ? 3 : 1, fleeH = dt / fleeSteps;
      var fleeBaseR = pcMouse ? 218 : 150;
      var fleeSpeedK = 1 + Math.min(orbMouse.speed / (pcMouse ? 820 : 1100), pcMouse ? 1.18 : 0.85);
      var fleeMul = orbMouse.touch ? 0.55 : pcMouse ? 1.82 : 1;
      var dsK = W < 700 ? 4.7 : 4.9, orbRB = orbR * breathe; /* v102 phone dots luxury-small, not snowballs */
      var shapeCa = R * ca, shapeSa = R * sa, twBase = now * 0.0016;
      var bMinX = 1e9, bMinY = 1e9, bMaxX = -1e9, bMaxY = -1e9;
      var fMinX = 1e9, fMinY = 1e9, fMaxX = -1e9, fMaxY = -1e9;
      var orbStride = (W < 700 && window.NG7Sky && NG7Sky.quality() >= (IS_APP ? 2 : 3)) ? 2 : 1; /* v102 governor sheds orb density before frames */
      for (var i = 0; i < N; i += orbStride) {
        var q = ring[i];
        /* rotate sphere point: Y spin then X tilt; depth = z after rotation */
        var x1 = q.px * cyr + q.pz * syr, z1 = -q.px * syr + q.pz * cyr;
        var y2 = q.py * cxt - z1 * sxt, depth = q.py * sxt + z1 * cxt;
        var persp = 1 + depth * 0.10;
        var ringX = homeCx + x1 * orbRB * persp;
        var ringY = homeCy + y2 * orbRB * persp;
        var sx = 0, sy = 0, sz = 0;
        if (setB) {
          var pa = setA[i], pb = setB[i];
          var smi = sm >= 1 ? 1 : smooth01(sm * 1.35 - q.delay * 0.35); /* v94 fast path */
          sx = pa.x + (pb.x - pa.x) * smi; sy = pa.y + (pb.y - pa.y) * smi;
          sz = pa.z + (pb.z - pa.z) * smi;
        }
        var shapeX = cx + sx * shapeCa - sz * shapeSa;
        var shapeY = cy + sy * R;
        var ei = e <= 0 ? 0 : e >= 1 ? 1 : smooth01(e * 1.35 - q.delay * 0.35); /* v94 */
        var x = ringX + (shapeX - ringX) * ei;
        var yy = ringY + (shapeY - ringY) * ei - lift * (0.4 + q.o * 0.6);
        var clockCi = 0;
        if (clockBlend > 0.001) {
          /* v84 orbit the clock like before: a true circular ring
             turning as one shape — same angular speed for every star
             (PC and phone), so the rotation never shears or flattens */
          var ci = clockBlend >= 1 ? 1 : smooth01(clockBlend * 1.35 - q.delay * 0.35); /* v94 */
          clockCi = ci;
          var lane = q.lane; /* v88 companion stars join the same close frame band */
          var oAng = q.tw + (prefs.reduceMotion ? 0 : brain.clockPhase);
          var orbitX = clockCx + Math.cos(oAng) * clockR * lane;
          var orbitY = clockCy + Math.sin(oAng) * clockR * lane;
          var arc = Math.sin(ci * Math.PI) * 34;
          x += (orbitX - x) * ci;
          yy += (orbitY - yy) * ci - arc * (0.4 + q.o * 0.6);
        }
        /* orb particles flee the mouse (depth-scaled), then glide home */
        var tx = 0, ty = 0;
        if (fleeOn) {
          var ddx = x - orbMouse.x, ddy = yy - orbMouse.y;
          var RR = fleeBaseR * (0.7 + ((depth + 1) / 2) * 0.55);
          var d2 = ddx * ddx + ddy * ddy;
          if (d2 < RR * RR) {
            var dd = Math.sqrt(d2) || 0.001, fall = 1 - dd / RR; fall *= fall;
            var push = fall * (22 + ((depth + 1) / 2) * 46) * fleeSpeedK * fleeMul;
            var swirl = q.swirl; /* v94 */
            tx = (ddx / dd - ddy / dd * swirl) * push;
            ty = (ddy / dd + ddx / dd * swirl) * push;
          }
        }
        /* v99 flee spring substeps under hitches: identical at >=50fps,
           no coarse/jittery step when a frame runs long */
        for (var fs2 = 0; fs2 < fleeSteps; fs2++) {
          q.ovx += ((tx - q.ox) * om2 - 2 * om * q.ovx) * fleeH;
          q.ovy += ((ty - q.oy) * om2 - 2 * om * q.ovy) * fleeH;
          q.ox += q.ovx * fleeH; q.oy += q.ovy * fleeH;
        }
        x += q.ox; yy += q.oy;
        if (clockCi > 0.001) {
          /* v88 no second far circle on PC: while orbiting the clock,
             companion stars stay in the same close band as ring stars;
             the clamp eases in with clockCi, so no snap either way */
          var cdx = x - clockCx, cdy = yy - clockCy;
          var cdc = Math.sqrt(cdx * cdx + cdy * cdy) || 1;
          var cMax = clockR * 1.15, cMin = clockR * 1.002;
          if (cdc > cMax) {
            x += (clockCx + cdx * cMax / cdc - x) * clockCi;
            yy += (clockCy + cdy * cMax / cdc - yy) * clockCi;
          } else if (cdc < cMin && clockCi > 0.5) {
            x += (clockCx + cdx * cMin / cdc - x) * clockCi;
            yy += (clockCy + cdy * cMin / cdc - yy) * clockCi;
          }
        }
        var tw = prefs.reduceMotion ? .9 : .68 + .32 * Math.sin(twBase + q.tw);
        var d01 = (depth + 1) / 2;
        var size = q.s * (0.62 + d01 * 0.85) * (1 - ei * 0.18);
        var alpha = Math.min(1, q.o * tw * (W < 700 ? 1.35 : 1.3) * (1 - 0.38 * ei) * (0.48 + d01 * 0.72)); /* v102 phone orb alpha calmer */
        /* v76 depth/text dimming blend gradually — no pop crossing equator or letters */
        if (x < -36 || x > W + 36 || yy < -36 || yy > H + 36) continue; /* v77 cull offscreen */
        var bf = depth <= -0.09 ? 0 : depth >= 0.09 ? 1 : smooth01((depth + 0.09) / 0.18); /* v94 */
        /* depth/text dimming blend gradually — no pop crossing equator or letters */
        var textDim = 1;
        if (ei < 0.9) {
          var dxr = Math.max(lr.left - x, 0, x - lr.right);
          var dyr = Math.max(lr.top - yy, 0, yy - lr.bottom);
          var rd = dxr * dxr + dyr * dyr;
          if (sr) {
            var dxs = Math.max(sr.left - x, 0, x - sr.right);
            var dys = Math.max(sr.top - yy, 0, yy - sr.bottom);
            rd = Math.min(rd, dxs * dxs + dys * dys);
          }
          textDim = rd >= 3136 ? 1 : 0.10 + 0.90 * smooth01(Math.sqrt(rd) / 56); /* v103 text protected, sphere still alive around it */
        }
        var frontA = alpha * bf * (1 - ei) * textDim * (W < 700 ? 0.95 : 1); /* v103 front hemisphere present, dimmed only over text */
        var backA = alpha * (1 - bf * (1 - ei));
        var ds = size * dsK; /* v87 PC fewer, slightly larger dots: same clear orb */
        if (backA > 0.002) {
          gb.globalAlpha = Math.min(1, backA * 1.12);
          gb.drawImage(dotSprite, x - ds / 2, yy - ds / 2, ds, ds);
          if (x < bMinX) bMinX = x; if (x > bMaxX) bMaxX = x;
          if (yy < bMinY) bMinY = yy; if (yy > bMaxY) bMaxY = yy;
        }
        if (drawFront && frontA > 0.002) {
          gf.globalAlpha = Math.min(1, frontA * 1.12);
          gf.drawImage(dotSprite, x - ds / 2, yy - ds / 2, ds, ds);
          if (x < fMinX) fMinX = x; if (x > fMaxX) fMaxX = x;
          if (yy < fMinY) fMinY = yy; if (yy > fMaxY) fMaxY = yy;
        }
      }
      /* v99 remember drawn bounds (+24px sprite margin) for next clear */
      orbPrevB = bMaxX > -1e8 ? [bMinX - 24, bMinY - 24, bMaxX - bMinX + 48, bMaxY - bMinY + 48] : null;
      if (drawFront)
        orbPrevF = fMaxX > -1e8 ? [fMinX - 24, fMinY - 24, fMaxX - fMinX + 48, fMaxY - fMinY + 48] : null;
      gb.globalAlpha = 1; gf.globalAlpha = 1;
    }
    function orbStart() {
      if (orbRunning || document.hidden) return;
      orbRunning = true; requestAnimationFrame(frame);
    }
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) orbStart();
    });
    orbStart();
  }
  /* 4: v64 Space mode scroll journey — black hole at top, scenes morph
     smoothly on scroll: galaxy, molten planet, ringed planet + moon,
     two planets + bright star, NG7 finale. Camera slowly orbits. */
  function initBlackHole() {
    if (P45.bhCv) return;
    var cv = document.createElement("canvas");
    cv.className = "blackhole-canvas"; cv.setAttribute("aria-hidden", "true");
    document.body.appendChild(cv);
    P45.bhCv = cv; P45.spaceScenes = 6; P45.spaceProgress = 0;
    /* scrollable journey overlay + clear exit button + caption + dots */
    var journey = document.createElement("div");
    journey.id = "spaceJourney"; journey.setAttribute("aria-hidden", "true");
    journey.innerHTML = '<div class="space-scroll"></div>';
    document.body.appendChild(journey);
    var ui = document.createElement("div");
    ui.className = "space-ui";
    ui.innerHTML = '<button type="button" class="space-exit" aria-label="Exit space mode">✕</button>' +
      '<div class="space-caption"></div>'; /* v68: no progress dots */
    document.body.appendChild(ui);
    var caption = ui.querySelector(".space-caption");
    onTap(ui.querySelector(".space-exit"), function (e) {
      e.stopPropagation(); exitSpaceMode();
    });
    var CAP = {
      en: ["NG7 · Black Hole", "NG7 · Spiral Galaxy", "NG7 · Molten World",
           "NG7 · Ringed Planet", "NG7 · Twin Worlds", "NG7 · Blue World"],
      fr: ["NG7 · Trou noir", "NG7 · Galaxie spirale", "NG7 · Monde en fusion",
           "NG7 · Planète à anneaux", "NG7 · Mondes jumeaux", "NG7 · Monde bleu"],
      ar: ["NG7 · الثقب الأسود", "NG7 · المجرة الحلزونية", "NG7 · الكوكب المنصهر",
           "NG7 · الكوكب ذو الحلقات", "NG7 · عالمان توأمان", "NG7 · العالم الأزرق"]
    };
    var phone = innerWidth < 700;
    var rnd = p45rand(31337), N = phone ? 950 : 2200; /* v68 4K-like detail */
    for (var i = 0; i < N; i++) {
      var rr = 1.25 + Math.pow(rnd(), 1.6) * 2.6;
      P45.bhPts.push({ r: rr, a: rnd() * 6.283, s: 0.6 + rnd() * 1.6,
                       o: 0.25 + rnd() * 0.75, w: 0.55 / Math.pow(rr, 1.5) });
    }
    var galPts = [], nebPts = [], cracks = [], i2;
    var GN = phone ? 1500 : 3200;
    for (i2 = 0; i2 < GN; i2++) {
      var gt = Math.pow(rnd(), 0.62), ga = (i2 % 2) * Math.PI + gt * 5.2 + (rnd() - .5) * (0.25 + gt * 0.7);
      galPts.push({ t: gt, a: ga, s: 0.5 + rnd() * (gt < .2 ? 1.8 : 1.2), o: 0.25 + rnd() * 0.75, warm: rnd() });
    }
    /* v94 galaxy points pre-bucketed by colour x alpha (both static):
       draw was 24 full scans of 1500-3200 points every frame */
    var galBuckets = [];
    for (i2 = 0; i2 < 24; i2++) galBuckets.push([]);
    galPts.forEach(function (q) {
      var gc0 = q.warm < 0.45 ? 0 : q.warm < 0.8 ? 1 : 2;
      galBuckets[gc0 * 8 + Math.min(7, (q.o * (1 - q.t * 0.45) * 8) | 0)].push(q);
    });
    for (i2 = 0; i2 < (phone ? 260 : 520); i2++)
      nebPts.push({ x: rnd(), y: rnd(), r: 30 + rnd() * 130, hue: Math.floor(rnd() * 4), o: 0.05 + rnd() * 0.10 });
    for (i2 = 0; i2 < 26; i2++) { /* molten cracks: glowing polylines */
      var cx0 = (rnd() - .5) * 1.5, cy0 = (rnd() - .5) * 1.5, line = [[cx0, cy0]];
      for (var k2 = 0; k2 < 5; k2++) { cx0 += (rnd() - .5) * .55; cy0 += (rnd() - .5) * .55; line.push([cx0, cy0]); }
      cracks.push(line);
    }
    var prog = 0, lastScene = 0, lastNow = 0;
    caption.textContent = (CAP[lang] || CAP.en)[0]; /* v68 caption from first frame */
    function weight(p, c) { /* smooth triangular scene weight, width .2 */
      var d = Math.abs(p - c) / 0.2;
      if (d >= 1) return 0;
      var s = 1 - d; return s * s * (3 - 2 * s);
    }
    var nebSprite = null, nebKey = "";
    function nebula(g, W, H, alpha, t) {
      /* pre-rendered once per size: no gradient storm per frame (no lag).
         v85 height quantized: phone URL-bar wobble used to rebuild
         260 gradients mid-journey */
      var key = W + "x" + Math.round(H / 160) * 160;
      if (!nebSprite || nebKey !== key) {
        nebKey = key;
        nebSprite = document.createElement("canvas");
        nebSprite.width = W;
        nebSprite.height = Math.round(H / 160) * 160; /* v68 full-res nebula */
        var ng = nebSprite.getContext("2d");
        var cols = ["88,80,180", "40,110,190", "150,70,160", "30,150,160"];
        nebPts.forEach(function (q) {
          var x = q.x * nebSprite.width, y = q.y * nebSprite.height, r = q.r;
          var gr = ng.createRadialGradient(x, y, 0, x, y, r);
          gr.addColorStop(0, "rgba(" + cols[q.hue] + "," + q.o.toFixed(3) + ")");
          gr.addColorStop(1, "rgba(" + cols[q.hue] + ",0)");
          ng.fillStyle = gr; ng.beginPath(); ng.arc(x, y, r, 0, 6.283); ng.fill();
        });
      }
      g.globalAlpha = alpha;
      g.drawImage(nebSprite, Math.sin(t * 0.05) * 10 - 10, 0, W + 20, H);
      g.globalAlpha = 1;
    }
    var surfSeed = 97;
    function surfRnd() { surfSeed = (surfSeed * 16807) % 2147483647; return surfSeed / 2147483647; }
    var surfPts = [];
    for (var spi = 0; spi < 420; spi++) {
      var sa = surfRnd() * 6.283, sr2 = Math.sqrt(surfRnd()) * 0.96;
      surfPts.push({ x: Math.cos(sa) * sr2, y: Math.sin(sa) * sr2,
                     r: 0.008 + surfRnd() * 0.045, l: surfRnd() });
    }
    /* v94 surface points pre-bucketed (side/lit are static): draw was
       12 full scans of 420 points per planet per frame */
    var surfBuckets = [];
    for (var sbi = 0; sbi < 12; sbi++) surfBuckets.push([]);
    surfPts.forEach(function (q, idx) {
      q.i = idx;
      var lit0 = 0.5 - (q.x + q.y) * 0.42;
      if (lit0 < 0.08) return;
      surfBuckets[(q.l < 0.5 ? 0 : 6) + Math.min(5, (lit0 * 6) | 0)].push(q);
    });
    function planet(g, x, y, R, c1, c2, rim) {
      /* v68 detailed planet: atmosphere, surface texture, terminator */
      var atmo = g.createRadialGradient(x, y, R * .92, x, y, R * 1.22);
      atmo.addColorStop(0, rim.replace(/,[\d.]+\)$/, ",.28)"));
      atmo.addColorStop(1, rim.replace(/,[\d.]+\)$/, ",0)"));
      g.fillStyle = atmo; g.beginPath(); g.arc(x, y, R * 1.22, 0, 6.283); g.fill();
      var gr = g.createRadialGradient(x - R * .45, y - R * .45, R * .1, x, y, R * 1.05);
      gr.addColorStop(0, c1); gr.addColorStop(0.55, c2); gr.addColorStop(1, "#05060a");
      g.fillStyle = gr; g.beginPath(); g.arc(x, y, R, 0, 6.283); g.fill();
      g.save(); g.beginPath(); g.arc(x, y, R, 0, 6.283); g.clip();
      var surfN = R > 90 ? surfPts.length : R > 45 ? 200 : 70; /* v71 light: detail by size */
      /* v85 surface batched: 2 colors x 6 alpha buckets = <=12 fills
         instead of up to 420 arc+fill+string builds per planet/frame */
      for (var side = 0; side < 2; side++) {
        for (var ab = 0; ab < 6; ab++) {
          var sBucket = surfBuckets[side * 6 + ab]; /* v94 pre-bucketed */
          g.fillStyle = side === 0
            ? "rgba(255,255,255," + (0.10 * (ab + 0.5) / 6).toFixed(3) + ")"
            : "rgba(0,0,0," + (0.16 * (ab + 0.5) / 6).toFixed(3) + ")";
          g.beginPath();
          var anyS = false;
          for (var pi = 0; pi < sBucket.length; pi++) {
            var q = sBucket[pi];
            if (q.i >= surfN) continue; /* detail-by-size cutoff kept */
            anyS = true;
            var sr = Math.max(0.6, q.r * R);
            g.moveTo(x + q.x * R + sr, y + q.y * R);
            g.arc(x + q.x * R, y + q.y * R, sr, 0, 6.283);
          }
          if (anyS) g.fill();
        }
      }
      var term = g.createLinearGradient(x - R, y - R, x + R, y + R);
      term.addColorStop(0.52, "rgba(0,0,0,0)"); term.addColorStop(0.82, "rgba(0,0,0,.55)");
      term.addColorStop(1, "rgba(0,0,0,.92)");
      g.fillStyle = term; g.fillRect(x - R, y - R, R * 2, R * 2);
      g.restore();
      g.strokeStyle = rim; g.lineWidth = Math.max(1.2, R * 0.012);
      g.beginPath(); g.arc(x, y, R - 1, Math.PI * 0.65, Math.PI * 1.55); g.stroke();
    }
    function drawBH(g, W, H, alpha, t, camX, camY) {
      var cx = W / 2 + camX, cy = H * 0.44 + camY, R = Math.min(W, H) * 0.105;
      var glow = g.createRadialGradient(cx, cy, R * .8, cx, cy, R * 4.6);
      glow.addColorStop(0, "rgba(255,190,110," + (0.30 * alpha) + ")");
      glow.addColorStop(0.5, "rgba(255,120,60," + (0.10 * alpha) + ")");
      glow.addColorStop(1, "rgba(255,120,60,0)");
      g.fillStyle = glow; g.beginPath(); g.arc(cx, cy, R * 4.6, 0, 6.283); g.fill();
      /* accretion disk: gold/blue-white one side, red-orange the other.
         v85 batched by color x alpha bucket: ~48 fills, not 950. */
      var bhCols = ["#eaf2ff", "#bcd4ff", "#ffe9c4", "#ff8a4a"];
      /* v94 ONE pass: colour/alpha depend on the moving angle, so the
         old 32 bucket scans recomputed cos/sin 32x per point per frame
         (30k-70k trig calls). Collect into reused flat buckets, then
         fill in the same colour/alpha order as before. */
      if (!drawBH._buckets) {
        drawBH._buckets = [];
        for (var bbi = 0; bbi < 32; bbi++) drawBH._buckets.push([]);
      }
      var bhBuckets = drawBH._buckets;
      for (var bbr = 0; bbr < 32; bbr++) bhBuckets[bbr].length = 0;
      var bhSpin = prefs.reduceMotion ? 0 : 1;
      for (var bqi = 0; bqi < P45.bhPts.length; bqi++) {
        var q = P45.bhPts[bqi];
        var a = q.a + t * q.w * bhSpin;
        var ca2 = Math.cos(a), sa2 = Math.sin(a);
        var col = ca2 < 0 ? (q.r < 1.8 ? 0 : 1) : (q.r < 1.8 ? 2 : 3);
        var beam = 0.35 + 0.65 * Math.max(0, -sa2);
        var behind = sa2 < 0 && Math.abs(ca2) < 0.5;
        var pa = q.o * beam * (behind ? 0.22 : 0.95);
        bhBuckets[col * 8 + Math.min(7, (pa * 8) | 0)].push(
          cx + ca2 * q.r * R * 2.35, cy + sa2 * q.r * R * 0.60, q.s);
      }
      for (var bc = 0; bc < 4; bc++) {
        g.fillStyle = bhCols[bc];
        for (var ba = 0; ba < 8; ba++) {
          var bhArr = bhBuckets[bc * 8 + ba];
          if (!bhArr.length) continue;
          g.globalAlpha = alpha * (ba + 0.5) / 8;
          g.beginPath();
          for (var bhj = 0; bhj < bhArr.length; bhj += 3) {
            g.moveTo(bhArr[bhj] + bhArr[bhj + 2], bhArr[bhj + 1]);
            g.arc(bhArr[bhj], bhArr[bhj + 1], bhArr[bhj + 2], 0, 6.283);
          }
          g.fill();
        }
      }
      g.globalAlpha = 1;
      /* gravitational lensing halo above + below the horizon */
      g.lineCap = "round";
      [[-1, "rgba(255,214,160,"], [1, "rgba(255,150,90,"]].forEach(function (h) {
        for (var li = 0; li < 3; li++) {
          g.strokeStyle = h[1] + (alpha * (0.55 - li * 0.15)) + ")";
          g.lineWidth = R * (0.20 - li * 0.05);
          g.beginPath();
          g.ellipse(cx, cy, R * (1.18 + li * 0.16), R * (1.18 + li * 0.16), 0,
            h[0] < 0 ? Math.PI * 1.12 : Math.PI * 0.12,
            h[0] < 0 ? Math.PI * 1.88 : Math.PI * 0.88);
          g.stroke();
        }
      });
      /* event horizon + photon ring */
      g.globalAlpha = alpha; g.fillStyle = "#000";
      g.beginPath(); g.arc(cx, cy, R, 0, 6.283); g.fill();
      g.strokeStyle = "rgba(255,240,214,.95)"; g.lineWidth = 1.8;
      g.beginPath(); g.arc(cx, cy, R * 1.04, 0, 6.283); g.stroke();
      g.strokeStyle = "rgba(255,180,110,.4)"; g.lineWidth = 5;
      g.beginPath(); g.arc(cx, cy, R * 1.15, 0, 6.283); g.stroke();
      /* disk front arc over the horizon */
      g.strokeStyle = "rgba(255,205,150," + (0.55 * alpha) + ")"; g.lineWidth = R * 0.20;
      g.beginPath(); g.ellipse(cx, cy, R * 2.7, R * 0.68, 0, Math.PI * 0.06, Math.PI * 0.94); g.stroke();
      g.globalAlpha = 1;
    }
    function drawGalaxy(g, W, H, alpha, t, camX, camY) {
      var cx = W / 2 + camX, cy = H * 0.46 + camY, R = Math.min(W, H) * 0.46;
      var core = g.createRadialGradient(cx, cy, 0, cx, cy, R * 0.55);
      core.addColorStop(0, "rgba(255,246,224," + (0.95 * alpha) + ")");
      core.addColorStop(0.25, "rgba(255,214,160," + (0.45 * alpha) + ")");
      core.addColorStop(1, "rgba(255,190,120,0)");
      g.fillStyle = core; g.beginPath(); g.arc(cx, cy, R * 0.55, 0, 6.283); g.fill();
      /* v85 galaxy batched by color x alpha bucket (~24 fills, not 1500);
         v94 buckets precomputed: one pass over each point, not 24 */
      var galCols = ["#ffe3b8", "#dfe9ff", "#a9c6ff"];
      var galSpin = prefs.reduceMotion ? 0 : 1;
      for (var gc = 0; gc < 3; gc++) {
        g.fillStyle = galCols[gc];
        for (var ga2 = 0; ga2 < 8; ga2++) {
          var bucket = galBuckets[gc * 8 + ga2];
          if (!bucket.length) continue;
          g.globalAlpha = alpha * (ga2 + 0.5) / 8;
          g.beginPath();
          for (var gqi = 0; gqi < bucket.length; gqi++) {
            var q = bucket[gqi];
            var a = q.a + t * 0.03 * (1.2 - q.t) * galSpin;
            var gx = cx + Math.cos(a) * q.t * R * 1.25;
            var gy = cy + Math.sin(a) * q.t * R * 0.52;
            g.moveTo(gx + q.s, gy);
            g.arc(gx, gy, q.s, 0, 6.283);
          }
          g.fill();
        }
      }
      g.globalAlpha = 1;
    }
    function drawMolten(g, W, H, alpha, t, camX, camY) {
      nebula(g, W, H, alpha * 0.7, t);
      var cx = W * 0.52 + camX, cy = H * 0.46 + camY, R = Math.min(W, H) * 0.30;
      var glow = g.createRadialGradient(cx, cy, R * .7, cx, cy, R * 1.7);
      glow.addColorStop(0, "rgba(255,110,40," + (0.35 * alpha) + ")");
      glow.addColorStop(1, "rgba(255,110,40,0)");
      g.fillStyle = glow; g.beginPath(); g.arc(cx, cy, R * 1.7, 0, 6.283); g.fill();
      g.globalAlpha = alpha;
      planet(g, cx, cy, R, "#4a2c22", "#1c100c", "rgba(255,150,80,.8)");
      g.save(); g.beginPath(); g.arc(cx, cy, R, 0, 6.283); g.clip();
      cracks.forEach(function (line, idx) {
        var pulse = 0.55 + 0.45 * Math.sin(t * 1.6 + idx * 1.7);
        /* v85 glow = wide faint under-stroke, no shadowBlur (one of the
           most expensive canvas ops, was 26x per frame) */
        for (var pass = 0; pass < 2; pass++) {
          g.strokeStyle = "rgba(255," + Math.round(120 + pulse * 90) + ",40," +
            (alpha * pulse * (pass ? 1 : 0.28)) + ")";
          g.lineWidth = pass ? 2.2 : 6.5;
          g.beginPath();
          line.forEach(function (pt, j) {
            var x = cx + pt[0] * R * 0.72, y = cy + pt[1] * R * 0.72;
            if (j === 0) g.moveTo(x, y); else g.lineTo(x, y);
          });
          g.stroke();
        }
      });
      g.restore();
      planet(g, cx + R * 1.55, cy - R * 1.15, R * 0.20, "#cfd6e2", "#5a6474", "rgba(220,230,245,.7)");
      g.globalAlpha = 1;
    }
    function drawRinged(g, W, H, alpha, t, camX, camY) {
      nebula(g, W, H, alpha, t);
      var cx = W / 2 + camX, cy = H * 0.46 + camY, R = Math.min(W, H) * 0.21;
      g.globalAlpha = alpha;
      /* rings behind */
      for (var ri = 0; ri < 4; ri++) {
        g.strokeStyle = "rgba(232,220,196," + (0.5 - ri * 0.1) + ")";
        g.lineWidth = R * (0.16 - ri * 0.03);
        g.beginPath(); g.ellipse(cx, cy, R * (1.7 + ri * 0.28), R * (0.52 + ri * 0.09), -0.18, Math.PI, Math.PI * 2); g.stroke();
      }
      planet(g, cx, cy, R, "#e8d9b8", "#8a744e", "rgba(255,240,210,.85)");
      g.save(); g.beginPath(); g.arc(cx, cy, R, 0, 6.283); g.clip();
      for (var bi = -3; bi <= 3; bi++) {
        g.fillStyle = bi % 2 ? "rgba(120,95,60,.35)" : "rgba(255,244,214,.22)";
        g.fillRect(cx - R, cy + bi * R * 0.26 - R * 0.1, R * 2, R * 0.17);
      }
      g.restore();
      /* rings front */
      for (var rj = 0; rj < 4; rj++) {
        g.strokeStyle = "rgba(240,228,204," + (0.75 - rj * 0.14) + ")";
        g.lineWidth = R * (0.16 - rj * 0.03);
        g.beginPath(); g.ellipse(cx, cy, R * (1.7 + rj * 0.28), R * (0.52 + rj * 0.09), -0.18, 0, Math.PI); g.stroke();
      }
      planet(g, cx - R * 2.1, cy - R * 1.5, R * 0.30, "#d7e6f5", "#5d7d9e", "rgba(210,232,255,.8)");
      g.globalAlpha = 1;
    }
    function drawTwins(g, W, H, alpha, t, camX, camY) {
      nebula(g, W, H, alpha, t);
      var sx = W * 0.5 + camX, sy = H * 0.34 + camY, R = Math.min(W, H);
      var star = g.createRadialGradient(sx, sy, 0, sx, sy, R * 0.34);
      star.addColorStop(0, "rgba(255,252,240," + alpha + ")");
      star.addColorStop(0.12, "rgba(255,226,170," + (0.75 * alpha) + ")");
      star.addColorStop(1, "rgba(255,200,130,0)");
      g.fillStyle = star; g.beginPath(); g.arc(sx, sy, R * 0.34, 0, 6.283); g.fill();
      g.globalAlpha = alpha;
      g.strokeStyle = "rgba(255,240,210,.55)"; g.lineWidth = 1.4;
      g.beginPath(); g.moveTo(sx - R * 0.30, sy); g.lineTo(sx + R * 0.30, sy);
      g.moveTo(sx, sy - R * 0.22); g.lineTo(sx, sy + R * 0.22); g.stroke();
      planet(g, W * 0.30 + camX, H * 0.66 + camY, R * 0.17, "#9fc4e8", "#2c4d78", "rgba(190,220,255,.9)");
      planet(g, W * 0.72 + camX, H * 0.60 + camY, R * 0.12, "#e8b48f", "#7a4630", "rgba(255,205,170,.9)");
      g.globalAlpha = 1;
    }
    function drawFinale(g, W, H, alpha, t, camX, camY) {
      /* v68 blue world close pass — no logo, just the planet */
      nebula(g, W, H, alpha * 0.5, t);
      var cx = W * 0.5 + camX, cy = H * 0.48 + camY, R = Math.min(W, H) * 0.40;
      g.globalAlpha = alpha;
      planet(g, cx, cy, R, "#7fb2e0", "#1d4a7a", "rgba(150,200,255,.9)");
      g.save(); g.beginPath(); g.arc(cx, cy, R, 0, 6.283); g.clip();
      /* continents + drifting cloud bands */
      g.fillStyle = "rgba(96,150,110,.55)";
      [[-.42,-.30,.34],[.18,-.52,.26],[.44,.10,.30],[-.15,.34,.38],[.62,-.34,.18]].forEach(function (c) {
        g.beginPath(); g.ellipse(cx + c[0] * R, cy + c[1] * R, c[2] * R, c[2] * R * 0.62, 0.5, 0, 6.283); g.fill();
      });
      g.fillStyle = "rgba(255,255,255,.34)";
      for (var ci = 0; ci < 9; ci++) {
        var cyy = cy + (ci / 9 - 0.5) * R * 1.7;
        var cxx = cx + Math.sin(t * 0.05 + ci * 2.1) * R * 0.22 * (prefs.reduceMotion ? 0 : 1);
        g.beginPath(); g.ellipse(cxx, cyy, R * (0.55 - Math.abs(ci - 4) * 0.05), R * 0.055, -0.06, 0, 6.283); g.fill();
      }
      var term2 = g.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
      term2.addColorStop(0.55, "rgba(0,0,0,0)"); term2.addColorStop(1, "rgba(0,0,0,.88)");
      g.fillStyle = term2; g.fillRect(cx - R, cy - R, R * 2, R * 2);
      g.restore();
      /* small moon companion */
      planet(g, cx + R * 1.45, cy - R * 1.05, R * 0.16, "#d8dde6", "#646c7a", "rgba(225,232,245,.8)");
      g.globalAlpha = 1;
    }
    var SCENES = [drawBH, drawGalaxy, drawMolten, drawRinged, drawTwins, drawFinale];
    var spaceRunning = false, spaceCtx = null, journeyMax = 0, journeyTick = 0;
    function frame(now) {
      if (document.hidden || !spaceActive) {
        /* v85 loop fully stops outside space mode (was rAF forever
           from page load, waking 60x/s to do nothing) */
        spaceRunning = false; lastNow = now; return;
      }
      requestAnimationFrame(frame);
      var dt = Math.min(0.05, (now - lastNow) / 1000 || 0.016); lastNow = now;
      if (!journeyMax || (++journeyTick % 90) === 0)
        journeyMax = journey.scrollHeight - journey.clientHeight;
      var max = journeyMax;
      var target = max > 0 ? Math.max(0, Math.min(1, journey.scrollTop / max)) : 0;
      prog += (target - prog) * Math.min(1, dt * 3.4); /* v68 cinematic travel, smooth morph, no jump */
      if (Math.abs(target - prog) < 0.0004) prog = target;
      P45.spaceProgress = prog;
      var scene = Math.round(prog * 5);
      if (scene !== lastScene) {
        lastScene = scene;
        caption.textContent = (CAP[lang] || CAP.en)[scene];
      }
      phone = innerWidth < 700; /* v85 rotate/resize aware */
      var dpr = Math.min(devicePixelRatio || 1, phone ? 1.5 : 2); /* v83 phone smoothness: 1.5 still crisp, 44% fewer pixels than DPR2 */
      var W = innerWidth, H = innerHeight;
      if (cv.width !== Math.round(W * dpr) ||
          Math.abs(cv.height - Math.round(H * dpr)) > 140 * dpr) {
        cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      }
      var g = spaceCtx || (spaceCtx = cv.getContext("2d")); /* v83 cached */
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, W, H);
      var t = now * 0.001;
      /* camera slowly orbits + tilt/drag parallax */
      var camX = Math.sin(t * 0.07) * W * 0.018 + tiltInput.x * 20;
      var camY = Math.cos(t * 0.055) * H * 0.012 + tiltInput.y * 14;
      /* v68 travel: outgoing scene flies past the camera, incoming
         approaches from deep space — one continuous journey */
      var local = prog * 5, warp = Math.abs(local - Math.round(local));
      for (var si = 0; si < 6; si++) {
        var w = weight(prog, si / 5);
        if (w <= 0.01) continue;
        var rel = local - si; /* -1 approaching, 0 here, +1 leaving */
        var scale = rel > 0 ? 1 + rel * 0.55 : 1 + rel * 0.20;
        g.save();
        g.translate(W / 2, H * 0.46); g.scale(scale, scale);
        g.translate(-W / 2 + rel * W * 0.05, -H * 0.46);
        SCENES[si](g, W, H, w, t, camX, camY);
        g.restore();
      }
      if (warp > 0.18 && !prefs.reduceMotion) { /* star streaks between places */
        g.strokeStyle = "rgba(230,238,250,.5)"; g.lineCap = "round";
        g.globalAlpha = (warp - 0.18) * 0.55; g.lineWidth = 1.3; g.beginPath(); /* v83 one batched stroke, not 46 */
        for (var wi = 0; wi < 46; wi++) {
          var wa = (wi * 2.39996 + Math.floor(t * 2) * 0.7) % 6.283;
          var wr = (0.16 + ((wi * 37) % 70) / 100) * Math.min(W, H);
          var wl = warp * 90;
          g.moveTo(W / 2 + Math.cos(wa) * wr, H * 0.46 + Math.sin(wa) * wr);
          g.lineTo(W / 2 + Math.cos(wa) * (wr + wl), H * 0.46 + Math.sin(wa) * (wr + wl));
        }
        g.stroke();
        g.globalAlpha = 1;
      }
    }
    function spaceStart() {
      if (spaceRunning || document.hidden) return;
      spaceRunning = true; requestAnimationFrame(frame);
    }
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden && spaceActive) spaceStart();
    });
    addEventListener("resize", function () { journeyMax = 0; }, { passive: true });
    P45.spaceStart = spaceStart; /* v85 started by enterSpaceMode only */
  }
  /* 5: cinematic scroll — word-by-word headlines, cards slide in */
  function splitHeadlines() {
    document.querySelectorAll(".section-head h2").forEach(function (h) {
      if (h.querySelector(".w-word")) return;
      var words = h.textContent.trim().split(/\s+/);
      h.innerHTML = words.map(function (w, i) {
        return '<span class="w-word" style="--wi:' + i + '">' + esc(w) + "</span>";
      }).join(" ");
    });
  }
  var cineIO = null;
  function initCinematic() {
    document.documentElement.classList.add("cinematic-armed");
    splitHeadlines();
    if (cineIO) cineIO.disconnect(); /* v78 no observer leak per render */
    var io2 = "IntersectionObserver" in window ? new IntersectionObserver(function (en) {
      en.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("cine-in"); io2.unobserve(e.target);
          setTimeout(function () { e.target.style.transitionDelay = "0s"; }, 1400); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px 10% 0px" }) : null;
    cineIO = io2;
    document.querySelectorAll(".section-head, .card, .about, .eco").forEach(function (el, i) {
      el.style.setProperty("--ci", i % 4);
      /* v85 already-revealed sections are not re-observed per render */
      if (el.classList.contains("cine-in")) return;
      if (io2 && !prefs.reduceMotion) io2.observe(el);
      else el.classList.add("cine-in");
    });
  }
  (function initCursorLight() { /* v55 cursor-following light, inertia lerp */
    var el = document.getElementById("cursorLight");
    if (!el || prefs.reduceMotion || !matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    var tx = innerWidth / 2, ty = innerHeight / 3, x = tx, y = ty, raf = 0, on = false;
    function loop() {
      raf = 0; x += (tx - x) * 0.22; y += (ty - y) * 0.22; /* v87 light keeps up with the mouse (was .08: felt like lag) */
      el.style.transform = "translate(" + (x - 190) + "px," + (y - 190) + "px)";
      if (on && (Math.abs(tx - x) > 0.4 || Math.abs(ty - y) > 0.4)) raf = requestAnimationFrame(loop);
    }
    addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX; ty = e.clientY;
      if (!on) { on = true; el.classList.add("on"); }
      if (!raf && !document.hidden) raf = requestAnimationFrame(loop);
    }, { passive: true });
    document.addEventListener("mouseleave", function () { on = false; el.classList.remove("on"); });
    document.addEventListener("visibilitychange", function () { if (document.hidden && raf) { cancelAnimationFrame(raf); raf = 0; } });
  })();

  /* v58 Immersive Interactive Universe: worlds, discoveries, modes, portals.
     Original implementation inspired by studied references (exploration,
     chapters/atmospheres, frame-breaking portal transitions). */
  var UNI = {
    en:{k:"✦ / Universe",t:"Explore the NG7 universe.",s:"Five worlds. Hidden stars. One identity.",prog:"Discoveries",enter:"Enter",found:"Discovery found",all:"Universe unlocked — every star found ✦",mode:"Experience",
      worlds:[["CORE","The central hub of NG7.","core"],["MIND","A memory laboratory.","mind"],["STUDIO","A creative workshop.","studio"],["FITNESS","Strength, measured.","fitness"],["GLASS","Liquid Glass environment.","glass"]]},
    fr:{k:"✦ / Univers",t:"Explorez l'univers NG7.",s:"Cinq mondes. Des étoiles cachées. Une identité.",prog:"Découvertes",enter:"Entrer",found:"Découverte trouvée",all:"Univers débloqué — toutes les étoiles ✦",mode:"Expérience",
      worlds:[["CORE","Le centre de NG7.","core"],["MIND","Un laboratoire de mémoire.","mind"],["STUDIO","Un atelier créatif.","studio"],["FITNESS","La force, mesurée.","fitness"],["GLASS","Environnement Liquid Glass.","glass"]]},
    ar:{k:"✦ / الكون",t:"استكشف كون NG7.",s:"خمسة عوالم. نجوم مخفية. هوية واحدة.",prog:"الاكتشافات",enter:"ادخل",found:"وجدت اكتشافًا",all:"انفتح الكون — وجدت كل النجوم ✦",mode:"التجربة",
      worlds:[["CORE","مركز NG7.","core"],["MIND","مختبر ذاكرة.","mind"],["STUDIO","ورشة إبداعية.","studio"],["FITNESS","قوة تُقاس.","fitness"],["GLASS","بيئة Liquid Glass.","glass"]]}
  };
  var DISC_TOTAL = 6; /* v82 hero discovery star removed; ids 1-6 kept so saved finds survive */
  var discoveries = loadJSON("ng7-discoveries-v1");
  discoveries = Array.isArray(discoveries)
    ? discoveries.filter(function (n, i, a) {
        return Number.isInteger(n) && n >= 1 && n <= DISC_TOTAL && a.indexOf(n) === i;
      }) : [];
  function uniToast(msg){ var el=document.getElementById("discoveryToast"); if(!el)return;
    el.textContent=msg; el.classList.add("on"); clearTimeout(el._t);
    el._t=setTimeout(function(){el.classList.remove("on");},2600); }
  function uniProgress(){ var u=UNI[lang]||UNI.en;
    var c=document.getElementById("uniProgCount"),f=document.getElementById("uniBarFill"),l=document.getElementById("uniProgLabel");
    if(c)c.textContent=discoveries.length+"/"+DISC_TOTAL; if(f)f.style.width=(discoveries.length/DISC_TOTAL*100)+"%"; if(l)l.textContent=u.prog;
    document.body.classList.toggle("universe-unlocked",discoveries.length>=DISC_TOTAL); }
  function portalTo(fn){ var p=document.getElementById("portal");
    if(!p||prefs.reduceMotion){ fn(); return; }
    p.classList.remove("on"); void p.offsetWidth; p.classList.add("on"); blip();
    setTimeout(fn,420); setTimeout(function(){p.classList.remove("on");},900); }
  function renderUniverse(){ var u=UNI[lang]||UNI.en, box=document.getElementById("worlds"); if(!box)return;
    document.getElementById("uniKicker").textContent=u.k;
    document.getElementById("uniTitle").textContent=u.t;
    document.getElementById("uniSub").textContent=u.s;
    var mt=document.getElementById("modeTitle"); if(mt)mt.textContent=u.mode;
    box.innerHTML=u.worlds.map(function(w){
      return '<article class="world glass reveal cine-in" data-world="'+w[2]+'"><div class="world-orb" role="button" tabindex="0" aria-label="NG7 '+w[0]+'"></div><h3>NG7 // '+w[0]+'</h3><p>'+esc(w[1])+'</p><button type="button" class="btn btn-glass world-enter" data-world="'+w[2]+'">'+esc(u.enter)+'</button></article>';
    }).join("");
    /* v100 worlds are created after the reveal observer was armed, so
       observe them here — otherwise .reveal:not(.in) keeps them at
       opacity 0 forever: a huge empty gap under Discoveries. */
    box.querySelectorAll(".world").forEach(function(el){
      if (io && !prefs.reduceMotion) io.observe(el); else el.classList.add("in");
    });
    box.querySelectorAll(".world").forEach(function(card){
      var orb=card.querySelector(".world-orb"), vx=0,vy=0,x=0,y=0,raf=0;
      function spring(){ raf=0; vx+=(-x*0.09); vy+=(-y*0.09); vx*=0.82; vy*=0.82; x+=vx; y+=vy;
        orb.style.transform="translate("+x.toFixed(1)+"px,"+y.toFixed(1)+"px) scale("+(1+Math.min(.12,Math.abs(vy)*.004))+")";
        if(Math.abs(x)+Math.abs(y)+Math.abs(vx)+Math.abs(vy)>0.15) raf=requestAnimationFrame(spring); }
      function impulse(dx,dy){ if(prefs.reduceMotion)return; vx+=dx; vy+=dy; if(!raf)raf=requestAnimationFrame(spring); }
      var orbRect=null;
      orb.addEventListener("pointerenter",function(){ orbRect=orb.getBoundingClientRect(); },{passive:true});
      orb.addEventListener("pointerleave",function(){ orbRect=null; },{passive:true});
      orb.addEventListener("pointermove",function(e){ if(IS_APP&&e.pointerType==="touch")return; /* v106 */ var r=orbRect||(orbRect=orb.getBoundingClientRect()); /* v83 cached rect */
        impulse((e.clientX-r.left-r.width/2)*0.012,(e.clientY-r.top-r.height/2)*0.012); },{passive:true});
      orb.addEventListener("click",function(){ impulse((Math.random()-0.5)*7,-6); blip(); });
      orb.addEventListener("keydown",function(e){ if(e.key==="Enter"||e.key===" "){e.preventDefault();impulse(0,-6);} });
    });
    box.querySelectorAll(".world-enter").forEach(function(b){
      onTap(b,function(){ var id=b.getAttribute("data-world");
        portalTo(function(){ var beh=prefs.reduceMotion?"auto":"smooth";
          function go(el,center){ if(!el)return;
            if(el.scrollIntoView)el.scrollIntoView({behavior:beh,block:center?"center":"start"}); /* v83 guard old webviews */
            else window.scrollTo({top:0,behavior:beh}); }
          if(id==="core"){ go(document.getElementById("top")); }
          else { var card=document.querySelector('#cards .card[data-card="ng7-'+id+'"]')||document.querySelector("#cards .card");
            if(card){ go(card,true); setTimeout(function(){openDetail('ng7-'+id,card);},prefs.reduceMotion?0:650); } } }); });
    });
    uniProgress();
  }
  function initDiscoveries(){
    if (prefs.discoveries === false) return; /* v73 Admin */
    var spots=[["collection","88%","6%",1],["universe","6%","10%",2],["about","90%","14%",3],["showcase","8%","70%",4],["roadmap","88%","60%",5],["ecosystem","10%","84%",6]];
    spots.forEach(function(s){ var i=s[3], host=document.getElementById(s[0]);
      if(!host||host.querySelector('.discovery[data-disc="'+i+'"]'))return;
      if(getComputedStyle(host).position==="static")host.style.position="relative";
      var b=document.createElement("button"); b.type="button"; b.className="discovery"+(discoveries.indexOf(i)>-1?" found":"");
      b.setAttribute("data-disc",i); b.setAttribute("aria-label","NG7 discovery "+i); b.textContent="✦";
      b.style.left=s[1]; b.style.top=s[2];
      onTap(b,function(){ var u=UNI[lang]||UNI.en;
        if(discoveries.indexOf(i)===-1){ discoveries.push(i); store.set("ng7-discoveries-v1",JSON.stringify(discoveries));
          b.classList.add("found"); uniProgress(); blip();
          uniToast(discoveries.length>=DISC_TOTAL?u.all:u.found+" · "+discoveries.length+"/"+DISC_TOTAL); } });
      host.appendChild(b); });
    uniProgress();
  }
  function applyMode(){ var m=["calm","dynamic","cinematic"].indexOf(prefs.mode)>-1?prefs.mode:"dynamic";
    document.documentElement.setAttribute("data-mode",m);
    document.querySelectorAll("[data-mode-val]").forEach(function(b){
      b.setAttribute("aria-pressed",b.getAttribute("data-mode-val")===m?"true":"false"); }); }
  document.querySelectorAll("[data-mode-val]").forEach(function(b){
    onTap(b,function(){ prefs.mode=b.getAttribute("data-mode-val"); savePrefs(); applyMode(); blip(); }); });
  (function initAtmospheres(){ if(!("IntersectionObserver" in window))return;
    var io=new IntersectionObserver(function(en){ en.forEach(function(e){
      if(e.isIntersecting)document.body.setAttribute("data-atmo",e.target.id||"core"); }); },{threshold:0.35});
    document.querySelectorAll("main section[id]").forEach(function(s){io.observe(s);}); })();
  new MutationObserver(function(){ renderUniverse(); }).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  if(window.NG7){ window.NG7.universe=function(){return{worlds:document.querySelectorAll(".world").length,discoveries:discoveries.slice(),mode:prefs.mode};}; }

  initLogoRing3D(); initBlackHole();
  render();
  renderUniverse(); initDiscoveries(); applyMode();
  applyPrefs();
  /* v85 QR encodes on first menu open, not at startup */
  scheduleIdle();
  playIntro();
})();
