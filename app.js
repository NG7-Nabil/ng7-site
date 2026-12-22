(function () {
  "use strict";
  function deepMerge(base, over) {
    if (over === null || over === undefined) return base;
    if (over === "" && typeof base === "string" && base !== "") return base;
    if (Array.isArray(over)) return over.length ? over.slice() : (Array.isArray(base) ? base.slice() : []);
    if (over && typeof over === "object") {
      var out = Array.isArray(base) ? [] : Object.assign({}, base);
      Object.keys(over).forEach(function (k) { out[k] = deepMerge(base ? base[k] : undefined, over[k]); });
      return out;
    }
    return over === undefined ? base : over;
  }
  function loadJSON(key) { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } }
  var CONFIG = deepMerge(window.NG7_DEFAULTS, loadJSON("ng7-config-v1") || {});
  try {
    var q = new URLSearchParams(location.search).get("config");
    if (q) {
      var json = decodeURIComponent(escape(atob(q.replace(/-/g, "+").replace(/_/g, "/"))));
      CONFIG = deepMerge(CONFIG, JSON.parse(json));
    }
  } catch (e) {   }
  var UI = {
    en: { navCollection:"Collection", navAbout:"About", navEcosystem:"Ecosystem", home:"Home", menu:"Menu",
      screensaver:"Space screensaver", spaceHint:"Tap anywhere to exit space mode",
      offlineNote:"You are offline — this project needs internet to open.",
      updateReady:"A new version of NG7 is ready — tap to update", intro:"Entrance animation",
      appearance:"Appearance", theme:"Theme", dark:"Dark", light:"Light", stars:"Stars",
      parallax:"Parallax", glow:"Cursor glow", glassIntensity:"Glass intensity",
      reduceMotion:"Reduce motion", sound:"Sound", language:"Language", install:"Install app",
      share:"Share", copyLink:"Copy link", copied:"Link copied ✓",
      visit:"Visit website", details:"Details", close:"Close", features:"Highlights",
      technologies:"Technologies", status:"Status", category:"Category",
      live:"Live", beta:"Beta", active:"Active", soon:"Coming soon" },
    fr: { navCollection:"Collection", navAbout:"À propos", navEcosystem:"Écosystème", home:"Accueil", menu:"Menu",
      screensaver:"Écran de veille spatial", spaceHint:"Touchez pour quitter le mode espace",
      offlineNote:"Vous êtes hors ligne — ce projet nécessite Internet.",
      updateReady:"Une nouvelle version de NG7 est prête — touchez pour mettre à jour", intro:"Animation d’entrée",
      appearance:"Apparence", theme:"Thème", dark:"Sombre", light:"Clair", stars:"Étoiles",
      parallax:"Parallaxe", glow:"Halo du curseur", glassIntensity:"Intensité du verre",
      reduceMotion:"Réduire les mouvements", sound:"Son", language:"Langue", install:"Installer l’app",
      share:"Partager", copyLink:"Copier le lien", copied:"Lien copié ✓",
      visit:"Visiter le site", details:"Détails", close:"Fermer", features:"Points forts",
      technologies:"Technologies", status:"Statut", category:"Catégorie",
      live:"En ligne", beta:"Bêta", active:"Actif", soon:"Bientôt" },
    ar: { navCollection:"المشاريع", navAbout:"عنّي", navEcosystem:"عالم NG7", home:"الرئيسية", menu:"القائمة",
      screensaver:"شاشة التوقف الفضائية", spaceHint:"اضغط في أي مكان للخروج من وضع الفضاء",
      offlineNote:"أنت بدون اتصال — هذا المشروع يحتاج إنترنت ليفتح.",
      updateReady:"نسخة جديدة من NG7 جاهزة — اضغط للتحديث", intro:"أنيميشن الدخول",
      appearance:"المظهر", theme:"المظهر", dark:"داكن", light:"فاتح", stars:"النجوم",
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
  function physLeft(el, bar) {
    return el.getBoundingClientRect().left - bar.getBoundingClientRect().left;
  }
  function physCenter(el, bar) { return physLeft(el, bar) + el.offsetWidth / 2; }
  function pillSuppressed(bar) {
    return !!(bar && (bar.dataset.liquidDrag ||
      Date.now() < (parseInt(bar.dataset.liquidSuppress || "0", 10) || 0)));
  }
  function detectLang() {
    var saved = localStorage.getItem("ng7-lang");
    if (saved && UI[saved]) return saved;
    var nav = (navigator.language || "en").slice(0, 2).toLowerCase();
    return UI[nav] ? nav : "en";
  }
  var lang = detectLang();
  var prefs = deepMerge(CONFIG.appearance, loadJSON("ng7-prefs-v1") || {});
  if (matchMedia("(prefers-reduced-motion: reduce)").matches && !loadJSON("ng7-prefs-v1"))
    prefs.reduceMotion = true;
  var langAnimTimer = null;
  function moveLangThumbs() {
    document.querySelectorAll(".lang-pill,.lang-seg").forEach(function (pill) {
      if (pillSuppressed(pill)) return;
      var thumb = pill.querySelector(".lang-thumb");
      if (!thumb) {
        thumb = document.createElement("span");
        thumb.className = "lang-thumb"; thumb.setAttribute("aria-hidden", "true");
        pill.insertBefore(thumb, pill.firstChild);
        pill.classList.add("has-lang-thumb");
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
    });
  }
  function animateLangSwitch() {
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
  function statusLabel(s) {
    var k = String(s || "").toLowerCase();
    return ui(k === "live" ? "live" : k === "beta" ? "beta" : k === "active" ? "active" : "soon") || s;
  }
  function isReady(p) {
    if (typeof p.ready === "boolean") return p.ready;
    return !!(p.url && p.url !== "https://");
  }
  function accent(p) {
    var a = String((p && p.accent) || "#e3e6ec");
    var m = a.match(/^#([0-9a-f]{6})$/i);
    if (m) { var n = parseInt(m[1], 16), r = n >> 16 & 255, g = n >> 8 & 255, b = n & 255;
      if (Math.max(r, g, b) - Math.min(r, g, b) > 26) return "#e3e6ec"; }
    return a;
  }
  function projectChip(p) { return isReady(p) ? statusLabel(p.status) : ui("soon"); }
  var cardsEl = document.getElementById("cards");
  var ecoEl = document.getElementById("ecoList");
  function visibleProjects() { return CONFIG.projects.filter(function (p) { return !p.hidden; }); }
  function render() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.body.classList.toggle("rtl", lang === "ar");
    document.title = CONFIG.site.name + " — " + t(CONFIG.texts.heroSlogan);
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", t(CONFIG.site.metaDescription));
    document.querySelectorAll("[data-text]").forEach(function (el) {
      el.setAttribute("dir", "auto");
      el.textContent = t(CONFIG.texts[el.getAttribute("data-text")]);
    });
    document.querySelectorAll("[data-ui]").forEach(function (el) {
      el.setAttribute("dir", "auto");
      el.textContent = ui(el.getAttribute("data-ui"));
    });
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false");
    });
    cardsEl.innerHTML = visibleProjects().map(function (p, i) {
      return '<article class="card glass" data-card="' + esc(p.id) + '" style="--accent:' + esc(accent(p)) + '">' +
        '<div class="card-top"><span class="card-num">NG7 / 0' + (i + 1) + '</span>' +
        '<span class="chip"><i></i>' + esc(projectChip(p)) + '</span></div>' +
        '<div class="card-mid"><h3>' + esc(p.name) + '</h3>' +
        '<p>' + esc(t(p.short)) + '</p>' +
        (t(p.note) ? '<p class="note">' + esc(t(p.note)) + '</p>' : '') + '</div>' +
        '<div class="card-foot"><div class="card-meta"><span class="cat">' + esc(t(p.category)) + '</span>' +
        '<span class="card-status">' + esc(projectChip(p)) + '</span></div>' +
        '<button type="button" class="card-arrow" data-detail="' + esc(p.id) + '" aria-label="' + esc(ui("details")) + '">↗</button></div>' +
        '<div class="card-actions">' +
          (isReady(p) && p.url
            ? '<a class="btn btn-primary" href="' + esc(p.url) + '" target="_blank" rel="noopener">' + esc(ui("visit")) + ' ↗</a>'
            : '<span class="btn btn-primary btn-disabled" aria-disabled="true">' + esc(ui("soon")) + '</span>') +
          '<button type="button" class="btn btn-glass" data-detail="' + esc(p.id) + '">' + esc(ui("details")) + '</button>' +
        '</div></article>';
    }).join("");
    ecoEl.innerHTML = visibleProjects().map(function (p, i) {
      var inner = '<span class="eco-dot" aria-hidden="true">•</span><span class="eco-num">0' + (i + 1) + '</span>' +
        '<span class="eco-name">' + esc(p.name) + '</span>' +
        '<span class="eco-state">' + esc(projectChip(p)) + '</span><span class="eco-arrow" aria-hidden="true">↗</span>';
      return isReady(p) && p.url
        ? '<a class="eco-row" href="' + esc(p.url) + '" target="_blank" rel="noopener">' + inner + '</a>'
        : '<span class="eco-row eco-soon">' + inner + '</span>';
    }).join("");
    cardsEl.querySelectorAll("[data-detail]").forEach(function (b) {
      b.addEventListener("click", function (e) {
        e.stopPropagation();
        toggleCard(b.closest(".card"));
      });
    });
    cardsEl.querySelectorAll(".card").forEach(function (card) {
      card.addEventListener("click", function (e) {
        if (e.target.closest("a")) return;
        if (e.target.closest("button") && !e.target.closest("[data-detail]")) return;
        if (e.target.closest("[data-detail]")) return;
        toggleCard(card);
      });
    });
    expandedCard = null; if (expandTimer) { clearTimeout(expandTimer); expandTimer = null; } modalBack.classList.remove("open","flip-done"); document.documentElement.classList.remove("detail-lock"); modalBack.setAttribute("aria-hidden","true");
    attachTilt();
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
  var DETAIL_OPEN_MS = 440, DETAIL_CLOSE_MS = 380;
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
    return 3 * (1 - t) * (1 - t) * t * .72 + 3 * (1 - t) * t * t * 1 + t * t * t;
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
      modalEl.style.transform = "translate(" + dx + "px," + dy + "px) scale(" +
        (sx + (1 - sx) * p) + "," + (sy + (1 - sy) * p) + ")";
      modalEl.style.borderRadius = (30 + 6 * p) + "px";
    }
    modalBack.style.backgroundColor = "rgba(0,0,0," + (.78 * p).toFixed(3) + ")";
    var body = clamp01((p - .85) / .15);
    modalBody.style.opacity = body.toFixed(3);
    modalBody.style.transform = "translateY(" + ((1 - body) * 10).toFixed(1) + "px)";
    if (flipSource) flipSource.style.opacity = p < .2 ? ((.2 - p) / .2).toFixed(3) : "0";
    detailDebug();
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
      (isReady(p) && p.url
        ? '<a class="btn btn-primary" href="' + esc(p.url) + '" target="_blank" rel="noopener">' + esc(ui("visit")) + ' ↗</a>'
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
      modalEl.style.cssText = ""; modalBody.style.opacity = ""; modalBody.style.transform = "";
      modalBack.style.backgroundColor = "";
      flipSource = null; detailState = "closed"; detailProgress = 0;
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
    if (detailState !== "open") return;
    stopDetailAnim(); modalEl.classList.remove("animating");
    var rr = flipSource && flipSource.getBoundingClientRect ? flipSource.getBoundingClientRect() : null;
    if (rr && rr.width > 4) detailStart = clampRect(rr);
    detailEnd = endRect(); placeModal(detailEnd);
    applyDetail(1);
    modalBack.classList.add("flip-done");
  });
  document.getElementById("modalClose").addEventListener("click", function () { closeCard(true); });
  modalBack.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest("a")) return;
    closeCard(true);
  });
  addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeCard(true); closeDetail(); setDock(false);
      if (window.NG7) window.NG7.exitSpaceMode();
    }
  });
  function savePrefs() { localStorage.setItem("ng7-prefs-v1", JSON.stringify(prefs)); }
  function applyPrefs() {
    document.documentElement.setAttribute("data-theme", prefs.theme === "light" ? "light" : "dark");
    document.documentElement.classList.toggle("reduce-motion", !!prefs.reduceMotion);
    document.body.classList.toggle("glow-on", !!prefs.glow);
    document.documentElement.style.setProperty("--glass", prefs.glass || 1);
    document.querySelectorAll("[data-pref]").forEach(function (b) {
      b.setAttribute("aria-checked", prefs[b.getAttribute("data-pref")] ? "true" : "false");
    });
    document.querySelectorAll("[data-theme-val]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-theme-val") === prefs.theme ? "true" : "false");
    });
    var range = document.getElementById("glassRange");
    if (range) range.value = prefs.glass || 1;
    Sky.setLight(prefs.theme === "light");
    Sky.setEnabled(!!prefs.stars && !prefs.reduceMotion, !!prefs.stars);
  }
  document.querySelectorAll("[data-pref]").forEach(function (b) {
    b.addEventListener("click", function () {
      var k = b.getAttribute("data-pref");
      prefs[k] = !prefs[k]; savePrefs(); applyPrefs(); blip();
      if (typeof scheduleIdle === "function") scheduleIdle();
    });
  });
  document.querySelectorAll("[data-theme-val]").forEach(function (b) {
    b.addEventListener("click", function () {
      prefs.theme = b.getAttribute("data-theme-val"); savePrefs(); applyPrefs(); blip();
    });
  });
  document.getElementById("glassRange").addEventListener("input", function (e) {
    prefs.glass = parseFloat(e.target.value); savePrefs(); applyPrefs();
  });
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () {
      var next = b.getAttribute("data-lang");
      if (next === lang) return;
      var y = window.scrollY;
      lang = next;
      localStorage.setItem("ng7-lang", lang);
      render(); animateLangSwitch(); blip("language");
      window.scrollTo({ top: y, left: 0, behavior: "instant" });
      requestAnimationFrame(function () { moveLangThumbs(); movePillToActive(); });
    });
  });
  addEventListener("resize", moveLangThumbs);
  var dock = document.getElementById("dock");
  var menuBtn = document.getElementById("menuBtn");
  var dockPanel = document.getElementById("dockPanel");
  function setDock(open) {
    dock.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    dockPanel.setAttribute("aria-hidden", open ? "false" : "true");
    if (open) drawQR();
  }
  menuBtn.addEventListener("click", function () {
    var opening = !dock.classList.contains("open");
    setDock(opening); blip(opening ? "open" : "close");
  });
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
  function movePill(el, force) {
    if (!dockPill || !el) return;
    if (!force && pillSuppressed(dockBar)) return;
    if (!force && pillLocked() && el !== pillTapTarget) return;
    if (force) lockPillTo(el);
    dockItems.forEach(function (i) { i.classList.toggle("active", i === el); });
    var w = el.offsetWidth + "px";
    var tr = "translateX(" + physLeft(el, dockBar) + "px)";
    if (dockPill.style.width !== w ||
        (dockPill.style.transform !== tr && dockPill.style.transform !== tr + " scale(1,1)")) {
      dockPill.style.width = w;
      dockPill.style.left = "0";
      dockPill.style.transform = tr;
    }
    dockPill.classList.add("on");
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
  dockItems.forEach(function (i) { i.addEventListener("click", function () { movePill(i, true); }); });
  addEventListener("resize", pillForHash);
  addEventListener("hashchange", pillForHash);
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (es) {
      if (pillLocked()) return;
      es.forEach(function (e) {
        if (e.isIntersecting) {
          var el = dockItems.filter(function (i) { return i.getAttribute("href") === "#" + e.target.id; })[0];
          if (el && !dock.classList.contains("open")) movePill(el);
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    ["top", "collection", "about", "ecosystem"].forEach(function (id) {
      var s = document.getElementById(id); if (s) spy.observe(s);
    });
  }
  requestAnimationFrame(pillForHash);
  setTimeout(pillForHash, 350);
  var Liquid = (function () {
    function reduced() { return !!prefs.reduceMotion; }
    var suppressClickUntil = 0;
    document.addEventListener("click", function (e) {
      if (Date.now() < suppressClickUntil) { e.preventDefault(); e.stopPropagation(); }
    }, true);
    function suppressNextClick() { suppressClickUntil = Date.now() + 400; }
    var SEL = ".card,.dock,.brand-glass";
    var tracked = new Map(), glowRaf = 0;
    function ensureGlow(el) {
      if (el.classList.contains("dock") || el.classList.contains("modal")) return;
      if (!el.querySelector(":scope > .liquid-glow")) {
        var g = document.createElement("span");
        g.className = "liquid-glow"; g.setAttribute("aria-hidden", "true");
        el.appendChild(g);
      }
    }
    function glowLoop() {
      glowRaf = 0;
      var active = false;
      tracked.forEach(function (st, el) {
        st.x += (st.tx - st.x) * 0.18;
        st.y += (st.ty - st.y) * 0.18;
        el.style.setProperty("--mx", (st.x * 100) + "%");
        el.style.setProperty("--my", (st.y * 100) + "%");
        if (el.classList.contains("card") && (st.held || st.hover)) {
          el.style.transform = "perspective(1100px) rotateX(" + ((0.5 - st.y) * 6) +
            "deg) rotateY(" + ((st.x - 0.5) * 8) + "deg) translateY(-3px) scale(1.012)";
        }
        if (Math.abs(st.tx - st.x) > 0.001 || Math.abs(st.ty - st.y) > 0.001) active = true;
      });
      if (active) glowRaf = requestAnimationFrame(glowLoop);
    }
    function track(el, e, held) {
      var r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      var st = tracked.get(el);
      if (!st) { st = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, held: false }; tracked.set(el, st); }
      st.hover = true;
      st.tx = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      st.ty = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
      if (held) st.held = true;
      ensureGlow(el);
      el.classList.add("liquid-on");
      if (!glowRaf) glowRaf = requestAnimationFrame(glowLoop);
    }
    function release(el) {
      el.classList.remove("liquid-on");
      var st = tracked.get(el);
      if (st) { st.held = false; st.hover = false; }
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
      if (reduced()) return;
      var el = surfaceOf(e);
      if (el) track(el, e, e.buttons > 0);
    }, { passive: true });
    document.addEventListener("pointerdown", function (e) {
      if (reduced()) return;
      var el = surfaceOf(e);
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
    function makeDraggable(bar, pillOf, items, getActive, setActive, onSnap) {
      if (!bar || !items.length) return null;
      var st = { id: null, dragging: false, startX: 0, startY: 0, lastX: 0, lastT: 0,
                 cur: 0, target: 0, width: 0, targetWidth: 0, vel: 0, raf: 0, centers: [],
                 startCenter: 0, lo: 0, hi: 0 };
      function nearest(x) {
        var best = 0, bd = Infinity;
        st.centers.forEach(function (c, i) {
          var d = Math.abs(c - x); if (d < bd) { bd = d; best = i; }
        });
        return best;
      }
      function clampCenter(x, width, stretch) {
        var half = width * (1 + (stretch || 0)) / 2;
        var bw = bar.clientWidth || 0;
        if (!bw || half * 2 >= bw) return bw / 2;
        return Math.max(half, Math.min(bw - half, x));
      }
      function renderPill() {
        var pill = pillOf(); if (!pill) return;
        var stretch = Math.min(Math.abs(st.vel) / 2200, 0.16);
        st.cur = clampCenter(st.cur, st.width, stretch);
        pill.style.width = st.width + "px";
        pill.style.transform = "translateX(" + (st.cur - st.width / 2) + "px) scale(" +
          (1 + stretch) + "," + (1 - stretch * 0.55) + ")";
      }
      function loop() {
        st.raf = 0;
        if (!st.dragging) return;
        st.cur += (st.target - st.cur) * 0.34;
        st.width += (st.targetWidth - st.width) * 0.34;
        st.vel *= 0.85;
        renderPill();
        if (Math.abs(st.target - st.cur) > 0.2 || Math.abs(st.targetWidth - st.width) > 0.2 ||
            Math.abs(st.vel) > 4)
          st.raf = requestAnimationFrame(loop);
        else { st.cur = st.target; st.width = st.targetWidth; renderPill(); }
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
        x = clampCenter(x, items[nearest(x)].offsetWidth * 1.07, 0.16);
        st.target = x;
        var idx = nearest(x);
        st.targetWidth = items[idx].offsetWidth * 1.07;
        if (setActive) setActive(idx);
        var p = pillOf();
        if (p) p.style.setProperty("--mx",
          (((x - (st.cur - st.width / 2)) / Math.max(st.width, 1)) * 100) + "%");
        kick();
      });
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
          pill.style.width = item.offsetWidth + "px";
          pill.style.left = "0";
          pill.style.transform = "translateX(" + physLeft(item, bar) + "px) scale(1,1)";
          pill.classList.remove("liquid-wobble");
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
        dockItems.forEach(function (x, i) { x.classList.toggle("active", i === idx); });
      },
      function (item) {
        if (item === menuBtn) {
          var opening = !dock.classList.contains("open");
          setDock(opening); blip(opening ? "open" : "close");
        } else {
          setDock(false);
          var href = item.getAttribute("href");
          if (href) location.hash = href;
        }
        movePill(item, true);
      });
    var langDrags = [];
    document.querySelectorAll(".lang-pill,.lang-seg").forEach(function (pill) {
      var btns = Array.prototype.slice.call(pill.querySelectorAll("button"));
      langDrags.push(makeDraggable(pill,
        function () { return pill.querySelector(".lang-thumb"); }, btns,
        function () {
          var i = btns.findIndex(function (b) { return b.getAttribute("aria-pressed") === "true"; });
          return i < 0 ? 0 : i;
        },
        null,
        function (btn) { btn.click(); }));
    });
    return {
      dockDrag: dockDrag,
      langDrags: langDrags,
      refresh: function () {   },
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
  function siteURL() { return location.href.split("#")[0].split("?")[0]; }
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
    var quiet = 2, n = matrix.length + quiet * 2;
    var cell = canvas.width / n;
    ctx.fillStyle = "#101113";
    for (var y = 0; y < matrix.length; y++)
      for (var x = 0; x < matrix.length; x++)
        if (matrix[y][x]) ctx.fillRect((x + quiet) * cell, (y + quiet) * cell, Math.ceil(cell), Math.ceil(cell));
  }
  document.getElementById("copyLinkBtn").addEventListener("click", function () {
    var btn = this;
    function done() { btn.querySelector("span").textContent = ui("copied");
      setTimeout(function () { btn.querySelector("span").textContent = ui("copyLink"); }, 1800); }
    if (navigator.clipboard && navigator.clipboard.writeText)
      navigator.clipboard.writeText(siteURL()).then(done, done);
    else done();
  });
  document.getElementById("shareBtn").addEventListener("click", function () {
    if (navigator.share) navigator.share({ title: "NG7", url: siteURL() }).catch(function () {});
    else document.getElementById("copyLinkBtn").click();
  });
  function attachTilt() { if (window.NG7Liquid) window.NG7Liquid.refresh(); }
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.12 }) : null;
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
  var audioCtx = null;
  function ensureAudio() {
    if (!prefs.sound) return null;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = audioCtx || new AC();
      if (audioCtx.state === "suspended") audioCtx.resume();
      return audioCtx;
    } catch (e) { return null; }
  }
  var waterBus = null;
  function ensureWaterBus(ctx) {
    if (waterBus) return waterBus;
    var master = ctx.createGain(); master.gain.value = 0.22;
    master.connect(ctx.destination);
    var delay = ctx.createDelay(1); delay.delayTime.value = 0.17;
    var feedback = ctx.createGain(); feedback.gain.value = 0.34;
    var damp = ctx.createBiquadFilter(); damp.type = "lowpass";
    damp.frequency.value = 1700;
    var wet = ctx.createGain(); wet.gain.value = 0.2;
    delay.connect(damp).connect(feedback).connect(delay);
    delay.connect(wet).connect(master);
    waterBus = { master: master, echo: delay };
    return waterBus;
  }
  function voiceOut(ctx, node) {
    var bus = ensureWaterBus(ctx);
    node.connect(bus.master); node.connect(bus.echo);
  }
  function plip(ctx, peakHz, at, peak, dur) {
    var t0 = ctx.currentTime + at;
    var formant = ctx.createBiquadFilter();
    formant.type = "bandpass"; formant.Q.value = 2.2;
    formant.frequency.setValueAtTime(peakHz * 0.9, t0);
    formant.frequency.exponentialRampToValueAtTime(peakHz * 1.25, t0 + 0.045);
    formant.frequency.exponentialRampToValueAtTime(peakHz * 0.7, t0 + 0.14);
    var out = ctx.createGain(); out.gain.value = 1;
    formant.connect(out); voiceOut(ctx, out);
    [[1, 1], [2.76, .12]].forEach(function (h) {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(peakHz * 0.36 * h[0], t0);
      o.frequency.exponentialRampToValueAtTime(peakHz * h[0], t0 + 0.045);
      o.frequency.exponentialRampToValueAtTime(peakHz * 0.5 * h[0], t0 + 0.12);
      o.frequency.exponentialRampToValueAtTime(peakHz * 0.44 * h[0], t0 + dur);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(peak * h[1], t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(peak * h[1] * .35, t0 + 0.13);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g).connect(formant);
      o.start(t0); o.stop(t0 + dur + 0.05);
    });
    splash(ctx, at, peak * .5);
  }
  function splash(ctx, at, peak) {
    var t0 = ctx.currentTime + at, sr = ctx.sampleRate;
    var buf = ctx.createBuffer(1, Math.round(sr * .07), sr);
    var data = buf.getChannelData(0);
    for (var i = 0; i < data.length; i++)
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 1.6);
    var src = ctx.createBufferSource(); src.buffer = buf;
    var f = ctx.createBiquadFilter(); f.type = "lowpass"; f.Q.value = .7;
    f.frequency.setValueAtTime(2600, t0);
    f.frequency.exponentialRampToValueAtTime(550, t0 + .07);
    var g = ctx.createGain();
    g.gain.setValueAtTime(peak, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + .07);
    src.connect(f).connect(g); voiceOut(ctx, g);
    src.start(t0);
  }
  function bubble(ctx, fromHz, at, peak) {
    var t0 = ctx.currentTime + at;
    var o = ctx.createOscillator(), g = ctx.createGain();
    var f = ctx.createBiquadFilter();
    f.type = "bandpass"; f.Q.value = 5;
    o.type = "sine";
    o.frequency.setValueAtTime(fromHz, t0);
    o.frequency.exponentialRampToValueAtTime(fromHz * 2.1, t0 + 0.045);
    f.frequency.setValueAtTime(fromHz * 1.4, t0);
    f.frequency.exponentialRampToValueAtTime(fromHz * 2.6, t0 + 0.045);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(peak, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.09);
    o.connect(f).connect(g); voiceOut(ctx, g);
    o.start(t0); o.stop(t0 + 0.12);
  }
  var dropBuffer = null, dropLoading = false, dropFailed = false;
  function loadDrop(ctx) {
    if (dropBuffer || dropLoading || dropFailed || !window.fetch) return;
    dropLoading = true;
    fetch("assets/water-drop.mp3").then(function (r) {
      if (!r.ok) throw new Error("drop fetch");
      return r.arrayBuffer();
    }).then(function (buf) {
      return new Promise(function (res, rej) {
        var pr = ctx.decodeAudioData(buf, res, rej);
        if (pr && pr.catch) pr.catch(rej);
      });
    }).then(function (decoded) {
      dropBuffer = decoded; dropLoading = false;
    }).catch(function () { dropFailed = true; dropLoading = false; });
  }
  function playDrop(ctx, rate, at, gain) {
    if (!dropBuffer) return false;
    var src = ctx.createBufferSource(); src.buffer = dropBuffer;
    src.playbackRate.value = rate;
    var g = ctx.createGain(); g.gain.value = gain;
    src.connect(g); voiceOut(ctx, g);
    src.start(ctx.currentTime + at);
    return true;
  }
  function dropNote(ctx, rate, at, gain) {
    if (!playDrop(ctx, rate, at, gain))
      plip(ctx, Math.round(1400 * rate), at, gain * .45, .5);
  }
  function blip(kind) {
    var ctx = ensureAudio();
    if (!ctx) return;
    loadDrop(ctx);
    try {
      var seq;
      if (kind === "open") seq = [[1, 0, .85], [1.25, .1, .8]];
      else if (kind === "close") seq = [[.8, 0, .9], [.65, .14, .5]];
      else if (kind === "language") seq = [[1.1, 0, .8], [1.4, .12, .75]];
      else if (kind === "logo") seq = [[.95, 0, .8], [1.15, .11, .8], [1.35, .22, .78], [1.6, .35, .7]];
      else if (kind === "fx-classic") seq = [[.9, 0, .8], [1.15, .16, .8], [1.5, .34, .75]];
      else if (kind === "fx-heartbeat") {
        seq = [];
        [0, .8, 1.6].forEach(function (t) { seq.push([.65, t, 1], [.55, t + .17, .85]); });
      }
      else if (kind === "fx-water") {
        seq = [[.85, 0, .85], [1.05, .28, .8], [1.25, .56, .75]];
        bubble(ctx, 520, .15, .12); bubble(ctx, 640, .42, .12);
        bubble(ctx, 780, .72, .11); bubble(ctx, 600, 1.05, .1);
      }
      else if (kind === "fx-galaxy") seq = [[1.4, 0, .55], [1.1, .5, .55], [.85, 1, .6]];
      else if (kind === "fx-melt") seq = [[1.15, 0, .8], [1, .36, .75], [.88, .72, .7], [1.3, 1.55, .75]];
      else if (kind === "fx-attract") {
        bubble(ctx, 420, 0, .12); bubble(ctx, 560, .3, .12);
        bubble(ctx, 740, .6, .13); bubble(ctx, 980, .95, .14);
        seq = [[1.7, 1.7, .9]]; splash(ctx, 1.7, .2);
      }
      else if (kind === "fx-wave") seq = [[1, 0, .85], [.85, .22, .65], [.7, .46, .5]];
      else if (kind === "fx-droplet") {
        bubble(ctx, 480, 0, .12); bubble(ctx, 650, .4, .13);
        bubble(ctx, 880, .85, .14);
        seq = [[1.85, 1.55, .9]]; splash(ctx, 1.55, .22);
      }
      else seq = [[1, 0, .9]];
      seq.forEach(function (n) { dropNote(ctx, n[0], n[1], n[2]); });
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
    var sctx = starCanvas.getContext("2d");
    var mctx = meteorCanvas.getContext("2d");
    var W = 0, H = 0, stars = [], meteors = [], raf = 0, running = false, showStars = true;
    var parAmt = 1, staticFrame = false;
    var fxStar = { mode: "", v: 0, x: 0, y: 0 };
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
    var mouseSmooth = LAYERS.map(function () { return { x: 0, y: 0 }; });
    function mouseOffsets() {
      return LAYERS.map(function (L, i) {
        return { x: mouseSmooth[i].x * L.mouse * parAmt,
                 y: mouseSmooth[i].y * L.mouse * parAmt };
      });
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
      { dpr: 1.25,density: 0.62, meteorCap: 3 },
      { dpr: 1.1, density: 0.45, meteorCap: 3 },
      { dpr: 1,   density: 0.32, meteorCap: 2 },
      { dpr: 1,   density: 0.2,  meteorCap: 1 }
    ];
    var quality = 0;
    if (Math.min(innerWidth, innerHeight) < 500) quality = 1;
    if (Math.min(innerWidth, innerHeight) < 500 && (navigator.hardwareConcurrency || 8) <= 6) quality = 2;
    if ((navigator.hardwareConcurrency || 8) <= 4) quality = Math.max(quality, 1);
    if (navigator.deviceMemory && navigator.deviceMemory <= 4) quality = Math.max(quality, 2);
    var bgGrad = null, isLight = false;
    var fpsAcc = 0, fpsFrames = 0, fpsWindowStart = performance.now(), goodWindows = 0;
    function resize() {
      var dpr = Math.min(devicePixelRatio || 1, QUALITY[quality].dpr);
      W = innerWidth; H = innerHeight;
      [starCanvas, meteorCanvas].forEach(function (c) {
        c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
      });
      curDpr = dpr;
      sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      mctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      bgGrad = null;
      seedStars(); buildLayers();
    }
    function seedStars() {
      var base = Math.round((W * H) / 7800 * (CONFIG.starfield.density || 1) * QUALITY[quality].density
                            * (spaceMode ? 1.9 : 1));
      var count = Math.max(50, Math.min(spaceMode ? 380 : 200, base));
      stars = [];
      var clusters = [];
      for (var ci = 0; ci < 5; ci++) {
        clusters.push({ x: Math.random() * W, y: Math.random() * H,
                        spread: Math.max(W, H) * (0.14 + Math.random() * 0.22) });
      }
      function gauss() { return (Math.random() + Math.random() + Math.random()) / 1.5 - 1; }
      for (var i = 0; i < count; i++) {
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
          vx: 0,
          vy: 0,
          temp: temp < 0.12 ? "warm" : (temp < 0.37 ? "white" : "silver"),
          hero: (layer === 4 && Math.random() < 0.08) || (layer === 3 && Math.random() < 0.03)
        });
      }
    }
    function buildLayers() {
      layerCanvases = LAYERS.map(function () {
        var c = document.createElement("canvas");
        c.width = Math.max(1, Math.round((W + 80) * curDpr));
        c.height = Math.max(1, Math.round((H + 88) * curDpr));
        return c;
      });
      var bright = (CONFIG.appearance.starBrightness || 1);
      stars.forEach(function (s) {
        var g = layerCanvases[s.layer].getContext("2d");
        g.setTransform(curDpr, 0, 0, curDpr, 0, 0);
        var x = ((s.x % (W + 8)) + W + 8) % (W + 8) - 4 + 40;
        var y = ((s.y % (H + 8)) + H + 8) % (H + 8) - 4 + 40;
        var size = s.r * (s.hero ? 13 : 7.5);
        g.globalAlpha = Math.min(1, s.a * bright) * (isLight ? 0.5 : 1);
        g.drawImage(isLight ? STAR_SPRITES.light : STAR_SPRITES[s.temp],
                    x - size / 2, y - size / 2, size, size);
        g.globalAlpha = 1;
      });
    }
    function spawnMeteor(shower) {
      var fromLeft = Math.random() < 0.5;
      var speed = 380 + Math.random() * 320;
      var angle = (fromLeft ? 1 : -1) * (0.42 + Math.random() * 0.25);
      meteors.push({
        x: Math.random() * W * 0.9 + W * 0.05,
        y: Math.random() * H * 0.35,
        vx: Math.cos(angle) * speed * (fromLeft ? 1 : 1) * (Math.random() < 0.5 ? 1 : -1),
        vy: Math.abs(Math.sin(angle)) * speed,
        life: 0, ttl: 0.9 + Math.random() * 0.7,
        len: 110 + Math.random() * 130,
        shower: !!shower
      });
    }
    var meteorTimer = 0;
    function frame(now) {
      if (!running || paused) return;
      raf = requestAnimationFrame(frame);
      var dt = Math.min(0.05, (now - (frame.last || now)) / 1000 || 0.016);
      frame.last = now;
      fpsAcc += dt; fpsFrames++;
      if (now - fpsWindowStart > 2000) {
        var fps = fpsFrames / Math.max(fpsAcc, 0.001);
        if (fps < 42 && quality < 3) { quality++; goodWindows = 0; resize(); }
        else if (fps > 57 && quality > 0) { if (++goodWindows >= 3) { quality--; goodWindows = 0; resize(); } }
        else goodWindows = 0;
        fpsAcc = 0; fpsFrames = 0; fpsWindowStart = now;
      }
      var light = isLight;
      var bright = (CONFIG.appearance.starBrightness || 1);
      parAmt += ((prefs.parallax ? 1 : 0) - parAmt) * (1 - Math.exp(-dt / 0.25));
      var target = scrollY || 0, prevNear = smoothScroll[LAYERS.length - 1];
      for (var li = 0; li < LAYERS.length; li++) {
        if (staticFrame) smoothScroll[li] = target;
        else smoothScroll[li] += (target - smoothScroll[li]) * (1 - Math.exp(-dt / LAYERS[li].tau));
      }
      var mouseSettled = true;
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
      }
      var mOff = mouseOffsets();
      var instVel = dt > 0 ? (smoothScroll[LAYERS.length - 1] - prevNear) / dt : 0;
      scrollVel += (instVel - scrollVel) * (1 - Math.exp(-dt / 0.12));
      function wrap(v, m) { return ((v % m) + m) % m; }
      sctx.clearRect(0, 0, W, H);
      if (showStars) {
        if (!light) { sctx.fillStyle = "#000"; sctx.fillRect(0, 0, W, H); }
        if (!fxStar.mode && Math.abs(scrollVel) < 40 && layerCanvases.length === LAYERS.length) {
          for (var li2 = 0; li2 < LAYERS.length; li2++) {
            var off = wrap(-smoothScroll[li2] * LAYERS[li2].factor * parAmt, H + 8);
            var dx = mOff[li2].x - 40, dy = mOff[li2].y - 40;
            sctx.drawImage(layerCanvases[li2], dx, off - (H + 8) - 4 + dy, W + 80, H + 88);
            sctx.drawImage(layerCanvases[li2], dx, off - 4 + dy, W + 80, H + 88);
          }
        } else for (var i = 0; i < stars.length; i++) {
          var s = stars[i], L = LAYERS[s.layer], depth = Math.max(0, Math.min(1, s.z));
          var x = wrap(s.x + mOff[s.layer].x, W + 8) - 4;
          var y = wrap(s.y - smoothScroll[s.layer] * L.factor * parAmt + mOff[s.layer].y, H + 8) - 4;
          var alpha = Math.min(1, s.a * bright) * (light ? 0.5 : 1);
          var size = s.r * (s.hero ? 13 : 7.5);
          if (fxStar.mode === "pulse") {
            x = W / 2 + (x - W / 2) * (1 + fxStar.v * 0.035);
            y = H / 2 + (y - H / 2) * (1 + fxStar.v * 0.035);
            size *= 1 + fxStar.v * 0.55; alpha = Math.min(1, alpha * (1 + fxStar.v * 0.7));
          } else if (fxStar.mode === "attract") {
            var pull = fxStar.v * (0.35 + depth * 0.65);
            x += (fxStar.x - x) * pull; y += (fxStar.y - y) * pull;
            size *= 1 + fxStar.v * 0.4;
          } else if (fxStar.mode === "explode") {
            var bx = x - fxStar.x, by = y - fxStar.y, bd = Math.hypot(bx, by) || 1;
            var push = fxStar.v * 190 * (0.25 + depth);
            x += bx / bd * push; y += by / bd * push;
          }
          var stretch = staticFrame ? 0
            : Math.min(Math.abs(scrollVel) * L.factor / 2400, 0.55) * depth;
          var sw = size * (1 - stretch * 0.25), sh = size * (1 + stretch);
          sctx.globalAlpha = alpha;
          sctx.drawImage(light ? STAR_SPRITES.light : STAR_SPRITES[s.temp],
                         x - sw / 2, y - sh / 2, sw, sh);
        }
        sctx.globalAlpha = 1;
      }
      mctx.clearRect(0, 0, W, H);
      var freq = CONFIG.starfield.meteorFrequency;
      meteorTimer -= dt;
      var cap = QUALITY[quality].meteorCap;
      if (showStars && freq > 0 && meteorTimer <= 0 && meteors.length < cap) {
        spawnMeteor(false);
        meteorTimer = (2.4 + Math.random() * 4.5) / freq / (spaceMode ? 2.2 : 1);
      }
      meteors = meteors.filter(function (m) { return m.life < m.ttl; });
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
      if (!staticFrame && !fxStar.mode && meteors.length === 0 && mouseSettled &&
          Math.abs(target - smoothScroll[LAYERS.length - 1]) < 0.1 &&
          Math.abs(scrollVel) < 2 && meteorTimer > 0.15) {
        running = false; sleeping = true;
        cancelAnimationFrame(raf);
        clearTimeout(sleepTimer);
        sleepTimer = setTimeout(function () {
          sleeping = false; meteorTimer = 0;
          if (showStars && prefs.stars && !prefs.reduceMotion && !document.hidden) start();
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
      if (sleeping && showStars && prefs.stars && !prefs.reduceMotion) start();
    }
    window.addEventListener("scroll", wakeOnScroll, { passive: true });
    window.addEventListener("pointermove", function (e) {
      if (!finePointer.matches || prefs.reduceMotion || !prefs.stars || !showStars) return;
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      mouseTarget.x = Math.max(-1, Math.min(1, (e.clientX / Math.max(W, 1)) * 2 - 1));
      mouseTarget.y = Math.max(-1, Math.min(1, (e.clientY / Math.max(H, 1)) * 2 - 1));
      if (!running && !document.hidden) start();
    }, { passive: true });
    if (finePointer.addEventListener) finePointer.addEventListener("change", function () {
      if (!finePointer.matches) {
        mouseTarget.x = 0; mouseTarget.y = 0;
        if (!running && showStars && prefs.stars && !prefs.reduceMotion) start();
      }
    });
    document.addEventListener("scroll", wakeOnScroll, { passive: true, capture: true });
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
    addEventListener("resize", function () { resize(); if (!running) drawStatic(); });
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
      shower: function (n) { for (var i=0;i<(n||8);i++) spawnMeteor(true); if (showStars && prefs.stars && !prefs.reduceMotion && !document.hidden) start(); },
      fxStarSet: function (mode, v, x, y) {
        fxStar.mode = mode || ""; fxStar.v = v || 0;
        if (x != null) { fxStar.x = x; fxStar.y = y; }
        if (fxStar.mode && showStars && prefs.stars && !prefs.reduceMotion && !document.hidden) start();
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
      debugState: function () {
        return {
          layers: LAYERS.map(function (l) { return { factor: l.factor, tau: l.tau }; }),
          smoothScroll: smoothScroll.slice(),
          scrollVel: scrollVel, running: running, driftT: 0, quality: quality,
          idleStatic: true, fxStar: fxStar.mode, paused: paused,
          mouse: { fine: !!finePointer.matches,
                   target: { x: mouseTarget.x, y: mouseTarget.y },
                   offsets: mouseOffsets() }, sleeping: sleeping, showStars: showStars, prefStars: !!prefs.stars, prefReduce: !!prefs.reduceMotion,
          samplePositions: stars.slice(0, 12).map(function (st) {
            return [Math.round(((st.x % (W + 8)) + W + 8) % (W + 8) - 4),
                    Math.round((((st.y - smoothScroll[st.layer] * LAYERS[st.layer].factor * parAmt) % (H + 8)) + H + 8) % (H + 8) - 4)];
          }),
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
    }, 800);
  });
  ["pointerup", "pointerleave", "pointercancel"].forEach(function (ev) {
    logoBtn.addEventListener(ev, cancelPress);
  });
  logoBtn.addEventListener("contextmenu", function (e) { e.preventDefault(); });
  var LOGO_FX = [
    { id: "classic",   dur: 3000 },
    { id: "heartbeat", dur: 2400 },
    { id: "water",     dur: 10000 },
    { id: "galaxy",    dur: 10000 },
    { id: "melt",      dur: 3000 },
    { id: "attract",   dur: 3400 },
    { id: "wave",      dur: 2600 },
    { id: "droplet",   dur: 2800 }
  ];
  var LOGO_COOLDOWN = 7000;
  var fxActive = null, fxStart = 0, fxRaf = 0, fxShowerDone = false;
  var fxHandledAt = -1000, fxRipples = [], fxParts = [];
  var fxLast = "", fxCooldownUntil = 0;
  try {
    fxLast = localStorage.getItem("ng7-logo-fx-last") || "";
    if (!fxLast) {
      var oldIdx = parseInt(localStorage.getItem("ng7-logo-fx-index"), 10);
      if (!isNaN(oldIdx)) fxLast = LOGO_FX[(((oldIdx - 1) % LOGO_FX.length) + LOGO_FX.length) % LOGO_FX.length].id;
    }
    fxCooldownUntil = parseInt(localStorage.getItem("ng7-logo-fx-cooldown"), 10) || 0;
  } catch (e) {   }
  function fxPersist() {
    try {
      localStorage.setItem("ng7-logo-fx-last", fxLast);
      localStorage.setItem("ng7-logo-fx-cooldown", String(fxCooldownUntil));
    } catch (e) {   }
  }
  function fxPick() {
    var pool = LOGO_FX.filter(function (f) { return f.id !== fxLast; });
    return pool[Math.floor(Math.random() * pool.length)];
  }
  var fxCanvas = document.createElement("canvas");
  fxCanvas.className = "logo-fx";
  fxCanvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(fxCanvas);
  var fxCtx = fxCanvas.getContext("2d");
  var galaxyPts = [];
  for (var gi = 0; gi < 420; gi++) {
    var arm = gi % 3, gt = Math.pow(Math.random(), 0.7);
    galaxyPts.push({ r: 0.06 + gt * 0.94, a: arm * 2.094 + gt * 3.4 + (Math.random() - .5) * .5,
                     s: 0.6 + Math.random() * 1.7, o: 0.25 + Math.random() * 0.75 });
  }
  var PLANETS = [
    { o: .16, s: 3,   v: 1.6,  c: "#c8c2b4" }, { o: .24, s: 5,   v: 1.15, c: "#e3c9a0" },
    { o: .33, s: 5.5, v: .85,  c: "#8fb8dd" }, { o: .42, s: 4,   v: .65,  c: "#d99a76" },
    { o: .56, s: 11,  v: .38,  c: "#d8bd96" }, { o: .72, s: 9,   v: .27,  c: "#e0d2ac" },
    { o: .86, s: 7,   v: .19,  c: "#a8c8d8" }, { o: .98, s: 6.5, v: .15,  c: "#8aa8d8" }
  ];
  function fxResize() {
    var dpr = Math.min(devicePixelRatio || 1, 1.5);
    fxCanvas.width = Math.round(innerWidth * dpr);
    fxCanvas.height = Math.round(innerHeight * dpr);
    fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  addEventListener("resize", fxResize); fxResize();
  function logoCenter(el) {
    var r = (el || logoBtn).getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height };
  }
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
    var fx = fxPick();
    fxActive = fx; fxStart = performance.now(); fxRipples = []; fxParts = [];
    fxShowerDone = false;
    document.body.classList.add("fx-on", "fx-" + fx.id);
    if (fx.id === "droplet") {
      var c = logoCenter();
      for (var i = 0; i < 90; i++) {
        var a = Math.random() * Math.PI * 2, sp = 60 + Math.random() * 320;
        fxParts.push({ x: c.x, y: c.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 40,
                       s: 1 + Math.random() * 2.6, o: .4 + Math.random() * .6 });
      }
    }
    blip("fx-" + fx.id);
    cancelAnimationFrame(fxRaf);
    fxRaf = requestAnimationFrame(fxFrame);
    return true;
  }
  function endLogoEffect(instant) {
    if (!fxActive) return;
    fxLast = fxActive.id;
    fxActive = null;
    cancelAnimationFrame(fxRaf);
    fxCtx.clearRect(0, 0, innerWidth, innerHeight);
    document.body.classList.remove("fx-on", "fx-classic", "fx-heartbeat", "fx-water",
      "fx-galaxy", "fx-melt", "fx-attract", "fx-wave", "fx-droplet");
    setLogoTransform("", null);
    Sky.fxStarSet("", 0);
    document.querySelectorAll(".card").forEach(function (c) { c.style.transform = ""; });
    fxCooldownUntil = Date.now() + LOGO_COOLDOWN;
    fxPersist();
  }
  function fxFrame(now) {
    if (!fxActive) return;
    var dur = prefs.reduceMotion ? 900 : fxActive.dur;
    var p = clamp01((now - fxStart) / dur);
    var W = innerWidth, H = innerHeight, c = logoCenter();
    fxCtx.clearRect(0, 0, W, H);
    if (prefs.reduceMotion) {
      setLogoTransform("", 0.55 + 0.45 * Math.abs(Math.sin(p * Math.PI)));
    } else if (fxActive.id === "classic") {
      var grow = seg(p, 0, .35) * (1 - seg(p, .78, 1));
      setLogoTransform("scale(" + (1 + grow * .13) + ")", null);
      Sky.fxStarSet(p < .55 ? "explode" : "pulse",
                    p < .55 ? seg(p, .15, .55) : (1 - seg(p, .55, 1)) * .7, c.x, c.y);
      if (!fxShowerDone && p > .22) { fxShowerDone = true; Sky.shower(9); }
      for (var ri = 0; ri < 3; ri++) {
        var rp2 = clamp01(p * 1.25 - ri * .14); if (!rp2) continue;
        fxCtx.strokeStyle = "rgba(232,236,244," + (0.4 * (1 - rp2)) + ")";
        fxCtx.lineWidth = 1.4;
        fxCtx.beginPath();
        fxCtx.ellipse(c.x, c.y, 40 + rp2 * Math.min(W, H) * .62,
                      (40 + rp2 * Math.min(W, H) * .62) * .42, p * .9 + ri, 0, 6.283);
        fxCtx.stroke();
      }
      var sweep = seg(p, .18, .72);
      var sg2 = fxCtx.createLinearGradient(c.x - c.w, 0, c.x + c.w, 0);
      sg2.addColorStop(Math.max(0, sweep - .18), "rgba(255,255,255,0)");
      sg2.addColorStop(sweep, "rgba(255,255,255," + (0.20 * grow) + ")");
      sg2.addColorStop(Math.min(1, sweep + .18), "rgba(255,255,255,0)");
      fxCtx.fillStyle = sg2;
      fxCtx.beginPath(); fxCtx.arc(c.x, c.y, 60 + grow * 150, 0, 6.283); fxCtx.fill();
    } else if (fxActive.id === "heartbeat") {
      var beat = Math.pow(Math.abs(Math.sin(p * Math.PI * 3)), 1.6) * (1 - p * .25);
      setLogoTransform("scale(" + (1 + beat * 0.09) + ")", null);
      Sky.fxStarSet("pulse", beat, c.x, c.y);
      fxCtx.strokeStyle = "rgba(232,236,244," + (0.35 * beat) + ")";
      fxCtx.lineWidth = 1.5;
      fxCtx.beginPath(); fxCtx.arc(c.x, c.y, 34 + beat * 46, 0, 6.283); fxCtx.stroke();
    } else if (fxActive.id === "water") {
      var flood = seg(p, 0, .18) * (1 - seg(p, .86, 1));
      var R = Math.hypot(W, H) * flood;
      var grad = fxCtx.createRadialGradient(c.x, c.y, 0, c.x, c.y, Math.max(R, 1));
      grad.addColorStop(0, "rgba(140,190,225,.20)");
      grad.addColorStop(.7, "rgba(90,150,205,.16)");
      grad.addColorStop(1, "rgba(70,130,190,.05)");
      fxCtx.fillStyle = grad;
      fxCtx.beginPath(); fxCtx.arc(c.x, c.y, R, 0, 6.283); fxCtx.fill();
      fxCtx.save();
      fxCtx.beginPath(); fxCtx.arc(c.x, c.y, R, 0, 6.283); fxCtx.clip();
      fxCtx.strokeStyle = "rgba(200,230,250,.16)"; fxCtx.lineWidth = 1.2;
      for (var wy = 0; wy < 7; wy++) {
        fxCtx.beginPath();
        for (var wx = 0; wx <= W; wx += 26) {
          var yy = (H / 7) * wy + Math.sin(wx * .018 + now * .0016 + wy * 1.7) * 7;
          if (wx === 0) fxCtx.moveTo(wx, yy); else fxCtx.lineTo(wx, yy);
        }
        fxCtx.stroke();
      }
      fxCtx.fillStyle = "rgba(220,242,255,.35)";
      for (var bi = 0; bi < 26; bi++) {
        var bx = (bi * 173.3) % W;
        var by = H - ((now * .03 * (1 + (bi % 5) * .22) + bi * 97) % (H + 30));
        fxCtx.beginPath(); fxCtx.arc(bx, by, 1.4 + (bi % 4), 0, 6.283); fxCtx.fill();
      }
      fxCtx.restore();
      fxRipples = fxRipples.filter(function (r) { return now - r.t < 1400; });
      fxRipples.forEach(function (r) {
        var rp = (now - r.t) / 1400;
        [0, .18, .36].forEach(function (off) {
          var q = clamp01(rp - off); if (!q) return;
          fxCtx.strokeStyle = "rgba(215,240,255," + (0.55 * (1 - q)) + ")";
          fxCtx.lineWidth = 1.6;
          fxCtx.beginPath();
          fxCtx.ellipse(r.x, r.y, 12 + q * 150, (12 + q * 150) * .42, 0, 0, 6.283);
          fxCtx.stroke();
        });
      });
      var suck = seg(p, .86, 1);
      setLogoTransform("scale(" + (1 + flood * .06 - suck * .1) + ")", null);
    } else if (fxActive.id === "galaxy") {
      var fadeIn = seg(p, 0, .14), fadeOut = 1 - seg(p, .86, 1);
      var alpha = Math.min(fadeIn, fadeOut);
      var cx = W / 2, cy = H / 2, base = Math.min(W, H);
      var cam = p * 0.55;
      fxCtx.fillStyle = "rgba(0,0,0," + (0.92 * alpha) + ")";
      fxCtx.fillRect(0, 0, W, H);
      fxCtx.save();
      fxCtx.translate(cx, cy); fxCtx.rotate(cam * .35);
      fxCtx.scale(1, .62);
      galaxyPts.forEach(function (g) {
        var a = g.a + now * .00004 * (1.6 - g.r);
        var rr = g.r * base * .78;
        fxCtx.globalAlpha = alpha * g.o * (1 - g.r * .55);
        fxCtx.fillStyle = g.r < .25 ? "#f2e7c8" : "#dfe7f2";
        fxCtx.beginPath();
        fxCtx.arc(Math.cos(a) * rr, Math.sin(a) * rr, g.s, 0, 6.283);
        fxCtx.fill();
      });
      fxCtx.restore();
      fxCtx.save();
      fxCtx.translate(cx, cy); fxCtx.rotate(-cam * .18); fxCtx.scale(1, .8);
      var sunR = base * .045;
      var sg = fxCtx.createRadialGradient(0, 0, 0, 0, 0, sunR * 3.2);
      sg.addColorStop(0, "rgba(255,236,190," + alpha + ")");
      sg.addColorStop(.35, "rgba(245,200,120," + (0.55 * alpha) + ")");
      sg.addColorStop(1, "rgba(245,180,90,0)");
      fxCtx.globalAlpha = 1; fxCtx.fillStyle = sg;
      fxCtx.beginPath(); fxCtx.arc(0, 0, sunR * 3.2, 0, 6.283); fxCtx.fill();
      PLANETS.forEach(function (pl, i) {
        var or = pl.o * base * .46;
        fxCtx.strokeStyle = "rgba(200,212,230," + (0.16 * alpha) + ")";
        fxCtx.lineWidth = 1;
        fxCtx.beginPath(); fxCtx.arc(0, 0, or, 0, 6.283); fxCtx.stroke();
        var pa = now * .00022 * pl.v + i * 2.4;
        fxCtx.globalAlpha = alpha; fxCtx.fillStyle = pl.c;
        fxCtx.beginPath();
        fxCtx.arc(Math.cos(pa) * or, Math.sin(pa) * or, pl.s * (base / 700 + .55), 0, 6.283);
        fxCtx.fill();
        if (i === 5) {
          fxCtx.strokeStyle = "rgba(224,210,172," + (0.7 * alpha) + ")";
          fxCtx.beginPath();
          fxCtx.ellipse(Math.cos(pa) * or, Math.sin(pa) * or,
                        pl.s * 1.9, pl.s * .55, -.4, 0, 6.283);
          fxCtx.stroke();
        }
      });
      fxCtx.restore();
      fxCtx.globalAlpha = 1;
    } else if (fxActive.id === "melt") {
      var melt = seg(p, 0, .45) * (1 - seg(p, .62, 1));
      setLogoTransform("translateY(" + melt * 26 + "px) scale(" +
        (1 - melt * .12) + "," + (1 + melt * .55) + ")", 1 - melt * .35);
      fxCtx.fillStyle = "rgba(190,225,250,.75)";
      for (var di = 0; di < 14; di++) {
        var dp = clamp01(p * 1.6 - di * .045);
        if (!dp || dp >= 1) continue;
        var dx = c.x + (di - 6.5) * (c.w / 15);
        var dy = c.y + 14 + dp * dp * (120 + (di % 4) * 46);
        fxCtx.beginPath();
        fxCtx.ellipse(dx, dy, 2.6, 4.6, 0, 0, 6.283); fxCtx.fill();
      }
    } else if (fxActive.id === "attract") {
      if (p < .52) Sky.fxStarSet("attract", seg(p, 0, .52), c.x, c.y);
      else Sky.fxStarSet("explode", seg(p, .52, .8) * (1 - seg(p, .8, 1)), c.x, c.y);
      var glow = seg(p, 0, .52) * (1 - seg(p, .55, 1));
      setLogoTransform("scale(" + (1 + glow * .14) + ")", null);
      var gg = fxCtx.createRadialGradient(c.x, c.y, 0, c.x, c.y, 90 + glow * 130);
      gg.addColorStop(0, "rgba(240,246,255," + (0.5 * glow) + ")");
      gg.addColorStop(1, "rgba(240,246,255,0)");
      fxCtx.fillStyle = gg;
      fxCtx.beginPath(); fxCtx.arc(c.x, c.y, 90 + glow * 130, 0, 6.283); fxCtx.fill();
    } else if (fxActive.id === "wave") {
      var wr = seg(p, 0, .85) * Math.hypot(W, H);
      [0, 46, 92].forEach(function (off, i) {
        if (wr - off <= 0) return;
        fxCtx.strokeStyle = "rgba(205,232,250," + (0.5 - i * .14) * (1 - p) + ")";
        fxCtx.lineWidth = 2 - i * .4;
        fxCtx.beginPath(); fxCtx.arc(c.x, c.y, wr - off, 0, 6.283); fxCtx.stroke();
      });
      document.querySelectorAll(".card").forEach(function (card) {
        var r = card.getBoundingClientRect();
        var d = Math.hypot(r.left + r.width / 2 - c.x, r.top + r.height / 2 - c.y);
        var hit = Math.max(0, 1 - Math.abs(d - wr) / 130);
        card.style.transform = hit ? "scale(" + (1 + hit * .035) + ") translateY(" +
          (-hit * 5) + "px)" : "";
      });
      setLogoTransform("scale(" + (1 + Math.sin(p * Math.PI) * .07) + ")", null);
    } else if (fxActive.id === "droplet") {
      var swell = seg(p, 0, .55), burst = seg(p, .55, .62);
      if (p < .58) {
        setLogoTransform("scale(" + (1 - swell * .55) + "," + (1 + swell * .3) + ")",
                         1 - swell * .55);
        fxCtx.fillStyle = "rgba(170,215,245," + (0.25 + swell * .5) + ")";
        fxCtx.beginPath();
        fxCtx.ellipse(c.x, c.y, 16 + swell * 30, 22 + swell * 42, 0, 0, 6.283);
        fxCtx.fill();
        fxCtx.fillStyle = "rgba(255,255,255,.75)";
        fxCtx.beginPath();
        fxCtx.ellipse(c.x - 8 - swell * 10, c.y - 12 - swell * 16, 4, 7, -.5, 0, 6.283);
        fxCtx.fill();
      } else {
        setLogoTransform("scale(.6)", seg(p, .8, 1));
        var bp = seg(p, .58, 1);
        fxParts.forEach(function (pt) {
          var px = pt.x + pt.vx * bp * .9, py = pt.y + pt.vy * bp * .9 + bp * bp * 90;
          fxCtx.globalAlpha = pt.o * (1 - bp);
          fxCtx.fillStyle = "#eef3fa";
          fxCtx.beginPath(); fxCtx.arc(px, py, pt.s * (1 - bp * .5), 0, 6.283); fxCtx.fill();
        });
        fxCtx.globalAlpha = 1;
      }
    }
    if (p >= 1) { endLogoEffect(); return; }
    fxRaf = requestAnimationFrame(fxFrame);
  }
  function logoTap() {
    if (fxActive) return;
    if (performance.now() - fxHandledAt < 500) return;
    if (Date.now() < fxCooldownUntil) {
      blip("click");
      setLogoTransform("scale(.96)", null);
      setTimeout(function () { if (!fxActive) setLogoTransform("", null); }, 160);
      return;
    }
    startLogoEffect();
  }
  logoBtn.addEventListener("click", function () {
    if (suppressClick) { suppressClick = false; return; }
    logoTap();
  });
  if (brandBtn) brandBtn.addEventListener("click", function (e) {
    e.preventDefault();
    brandBtn.classList.remove("droplet-press");
    void brandBtn.offsetWidth;
    brandBtn.classList.add("droplet-press");
    setTimeout(function () { brandBtn.classList.remove("droplet-press"); }, 650);
    blip("click");
  });
  var tapStars = 0;
  document.addEventListener("pointerdown", function (e) {
    if (tapStars > 6 || e.clientX == null) return;
    tapStars++;
    var st = document.createElement("span");
    st.className = "tap-star";
    st.style.left = e.clientX + "px";
    st.style.top = e.clientY + "px";
    document.body.appendChild(st);
    setTimeout(function () { st.remove(); tapStars--; }, 1100);
  }, { passive: true });
  document.addEventListener("pointerdown", function (e) {
    if (!fxActive) return;
    fxHandledAt = performance.now();
    if (fxActive.id === "water") {
      fxRipples.push({ x: e.clientX, y: e.clientY, t: performance.now() });
      blip("click");
    } else if (fxActive.id === "galaxy") {
      var dur = prefs.reduceMotion ? 900 : fxActive.dur;
      fxStart = Math.min(fxStart, performance.now() - dur * .86);
      blip("close");
    } else endLogoEffect();
  }, true);
  var spaceActive = false;
  function enterSpaceMode() {
    if (spaceActive) return;
    spaceActive = true;
    document.body.classList.add("space-mode");
    Sky.setSpaceMode(true);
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
    Sky.setSpaceMode(false);
    applyPrefs();
    blip("close");
    try {
      if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen();
    } catch (e) {   }
  }
  document.getElementById("spaceHint").addEventListener("click", exitSpaceMode);
  document.addEventListener("click", function (e) {
    if (spaceActive && e.target && e.target.id !== "logoBtn" &&
        !(e.target.closest && e.target.closest("#logoBtn"))) exitSpaceMode();
  }, true);
  document.addEventListener("fullscreenchange", function () {
    if (!document.fullscreenElement && spaceActive) exitSpaceMode();
  });
  var ssEl = document.getElementById("screensaver");
  var ssTime = document.getElementById("ssTime");
  var ssDate = document.getElementById("ssDate");
  var idleTimer = null, clockTimer = null, ssActive = false;
  var inPreview = false;
  try { inPreview = window.self !== window.top; } catch (e) { inPreview = true; }
  function ssDelayMs() {
    var s = Number(CONFIG.appearance.screensaverDelay);
    if (!isFinite(s) || s < 5) s = 60;
    return s * 1000;
  }
  function updateClock() {
    var now = new Date();
    var loc = lang === "ar" ? "ar" : lang === "fr" ? "fr-FR" : "en-GB";
    try {
      ssTime.textContent = new Intl.DateTimeFormat(loc,
        { hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(now);
      ssDate.textContent = new Intl.DateTimeFormat(loc,
        { weekday: "long", day: "numeric", month: "long" }).format(now);
    } catch (e) {
      ssTime.textContent = String(now.getHours()).padStart(2, "0") + ":" +
                           String(now.getMinutes()).padStart(2, "0");
      ssDate.textContent = now.toDateString();
    }
  }
  function ssBlocked() {
    return inPreview || document.hidden || spaceActive ||
           modalBack.classList.contains("open") || dock.classList.contains("open");
  }
  function showScreensaver() {
    if (ssActive || prefs.screensaver === false || ssBlocked()) { scheduleIdle(); return; }
    ssActive = true;
    updateClock();
    document.body.classList.add("screensaver-on");
    ssEl.setAttribute("aria-hidden", "false");
    clockTimer = setInterval(updateClock, 1000);
  }
  function hideScreensaver() {
    if (!ssActive) return;
    ssActive = false;
    document.body.classList.remove("screensaver-on");
    ssEl.setAttribute("aria-hidden", "true");
    if (clockTimer) { clearInterval(clockTimer); clockTimer = null; }
  }
  function scheduleIdle() {
    if (idleTimer) clearTimeout(idleTimer);
    if (prefs.screensaver === false || inPreview) return;
    idleTimer = setTimeout(showScreensaver, ssDelayMs());
  }
  var lastMove = 0;
  function onActivity(e) {
    if (ssActive) { hideScreensaver(); scheduleIdle(); return; }
    if (e && (e.type === "pointermove" || e.type === "scroll" || e.type === "wheel")) {
      var now = Date.now();
      if (now - lastMove < 400) return;
      lastMove = now;
    }
    scheduleIdle();
  }
  ["pointerdown", "pointermove", "keydown", "scroll", "touchstart", "wheel"].forEach(function (ev) {
    addEventListener(ev, onActivity, { passive: true });
  });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) { hideScreensaver(); if (idleTimer) clearTimeout(idleTimer); }
    else scheduleIdle();
  });
  window.NG7 = { showScreensaver: showScreensaver, hideScreensaver: hideScreensaver,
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
  document.getElementById("installBtn").addEventListener("click", function () {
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
    var debug = { magnetic: false, cursor: false, trail: 0, smoothScroll: false };
    if (window.NG7) window.NG7.extrasDebug = debug;
    var MAG_SEL = ".btn,.cta,.brand-glass,.card-arrow,.modal-close";
    var magEl = null;
    document.addEventListener("pointermove", function (e) {
      if (!fine.matches || off() || e.pointerType === "touch") return;
      var el = e.target && e.target.closest ? e.target.closest(MAG_SEL) : null;
      if (magEl && magEl !== el) { magEl.style.transform = ""; magEl = null; }
      if (!el) return;
      var r = el.getBoundingClientRect();
      if (!r.width) return;
      var dx = (e.clientX - (r.left + r.width / 2)) / r.width;
      var dy = (e.clientY - (r.top + r.height / 2)) / r.height;
      el.style.transform = "translate(" + (dx * 7).toFixed(1) + "px," + (dy * 5).toFixed(1) + "px)";
      magEl = el; debug.magnetic = true;
    }, { passive: true });
    document.addEventListener("pointerout", function (e) {
      if (magEl && !(e.relatedTarget && magEl.contains(e.relatedTarget))) {
        magEl.style.transform = ""; magEl = null;
      }
    }, { passive: true });
    var dot = null, ring = null, cx = -100, cy = -100, rx = -100, ry = -100, cursorRaf = 0;
    function cursorLoop() {
      cursorRaf = 0;
      rx += (cx - rx) * .16; ry += (cy - ry) * .16;
      if (ring) ring.style.transform = "translate(" + rx + "px," + ry + "px) translate(-50%,-50%) scale(" +
        (ring.classList.contains("cursor-hot") ? 1.7 : 1) + ")";
      if (Math.abs(cx - rx) > .5 || Math.abs(cy - ry) > .5)
        cursorRaf = requestAnimationFrame(cursorLoop);
    }
    document.addEventListener("pointermove", function (e) {
      if (!fine.matches || off() || e.pointerType === "touch") return;
      if (!dot) {
        dot = document.createElement("div"); dot.className = "cursor-dot"; dot.setAttribute("aria-hidden", "true");
        ring = document.createElement("div"); ring.className = "cursor-ring"; ring.setAttribute("aria-hidden", "true");
        document.body.appendChild(ring); document.body.appendChild(dot);
        document.body.classList.add("glass-cursor");
        rx = e.clientX; ry = e.clientY; debug.cursor = true;
      }
      cx = e.clientX; cy = e.clientY;
      dot.style.transform = "translate(" + cx + "px," + cy + "px) translate(-50%,-50%)";
      var hot = e.target && e.target.closest &&
        e.target.closest("a,button,.card,input,.switch");
      ring.classList.toggle("cursor-hot", !!hot);
      if (!cursorRaf) cursorRaf = requestAnimationFrame(cursorLoop);
    }, { passive: true });
    document.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "touch" && dot) {
        dot.style.opacity = "0"; ring.style.opacity = "0";
        document.body.classList.remove("glass-cursor");
      } else if (dot) { dot.style.opacity = "1"; ring.style.opacity = "1"; }
    }, { passive: true });
    var trailCanvas = document.createElement("canvas");
    trailCanvas.className = "star-trail"; trailCanvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(trailCanvas);
    var tctx = trailCanvas.getContext("2d");
    var points = [], trailRaf = 0, lastTX = -99, lastTY = -99;
    function sizeTrail() {
      trailCanvas.width = innerWidth; trailCanvas.height = innerHeight;
    }
    sizeTrail(); addEventListener("resize", sizeTrail);
    function trailLoop(ts) {
      trailRaf = 0;
      tctx.clearRect(0, 0, trailCanvas.width, trailCanvas.height);
      points = points.filter(function (p) { return ts - p.t < 650; });
      points.forEach(function (p) {
        var a = 1 - (ts - p.t) / 650;
        tctx.beginPath();
        tctx.fillStyle = "rgba(232,236,244," + (a * .8).toFixed(3) + ")";
        tctx.arc(p.x, p.y, p.r * a + .4, 0, 6.2832); tctx.fill();
        tctx.beginPath();
        tctx.fillStyle = "rgba(232,236,244," + (a * .18).toFixed(3) + ")";
        tctx.arc(p.x, p.y, (p.r * a + .4) * 3, 0, 6.2832); tctx.fill();
      });
      debug.trail = points.length;
      if (points.length) trailRaf = requestAnimationFrame(trailLoop);
      else tctx.clearRect(0, 0, trailCanvas.width, trailCanvas.height);
    }
    document.addEventListener("pointermove", function (e) {
      if (off()) return;
      if (e.pointerType === "touch" && !e.buttons) return;
      var dx = e.clientX - lastTX, dy = e.clientY - lastTY;
      if (dx * dx + dy * dy < 180) return;
      lastTX = e.clientX; lastTY = e.clientY;
      points.push({ x: e.clientX, y: e.clientY, r: 1 + Math.random() * 1.4,
        t: performance.now() });
      if (points.length > 42) points.splice(0, points.length - 42);
      if (!trailRaf) trailRaf = requestAnimationFrame(trailLoop);
    }, { passive: true });
    var scrollTarget = null, scrollRaf = 0;
    function maxScroll() {
      return Math.max(0, document.documentElement.scrollHeight - innerHeight);
    }
    function scrollLoop() {
      scrollRaf = 0;
      if (scrollTarget === null) return;
      var y = window.scrollY, d = scrollTarget - y;
      if (Math.abs(d) < .6) { window.scrollTo(0, scrollTarget); scrollTarget = null; return; }
      window.scrollTo(0, y + d * .085);
      scrollRaf = requestAnimationFrame(scrollLoop);
    }
    addEventListener("wheel", function (e) {
      if (!fine.matches || off() || e.ctrlKey || e.metaKey) return;
      if (document.documentElement.classList.contains("detail-lock")) return;
      if (e.target && e.target.closest && e.target.closest(".modal,.dock-panel")) return;
      var delta = e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? innerHeight : 1);
      if (scrollTarget === null) scrollTarget = window.scrollY;
      delta = Math.max(-140, Math.min(140, delta));
      scrollTarget = Math.max(0, Math.min(maxScroll(), scrollTarget + delta));
      debug.smoothScroll = true;
      if (!scrollRaf) scrollRaf = requestAnimationFrame(scrollLoop);
      e.preventDefault();
    }, { passive: false });
    ["touchstart", "keydown"].forEach(function (ev) {
      addEventListener(ev, function () { scrollTarget = null; }, { passive: true });
    });
    document.addEventListener("click", function (e) {
      if (e.target && e.target.closest && e.target.closest('a[href^="#"]'))
        scrollTarget = null;
    }, true);
  })();
  addEventListener("storage", function (e) {
    if (e.key === "ng7-config-v1") location.reload();
  });
  var introEl = document.getElementById("intro");
  var introPlaying = false, introTimers = [], introRaf = 0;
  var introElapsed = 0, introTotal = 0, introLastTs = null;
  var introSpeed = 1, introTargetSpeed = 1;
  var INTRO_ANIM_NAMES = ["introOut", "lineDraw", "irisOpen", "ringSweep", "markIn", "letterUp", "dollySettle",
    "sweep", "wordIn", "introDrop", "introRise", "introCard",
    "dockZoom", "introFadeIn", "markIn20", "sweep20", "dockRise20", "lineDraw20", "irisOpen20"];
  function introFrame(cb) {
    return window.requestAnimationFrame
      ? requestAnimationFrame(cb)
      : setTimeout(function () { cb(performance.now()); }, 16);
  }
  function applyIntroSpeed() {
    if (!document.getAnimations) return false;
    var found = false;
    document.getAnimations().forEach(function (a) {
      if (INTRO_ANIM_NAMES.indexOf(a.animationName) !== -1) {
        try { a.playbackRate = introSpeed; found = true; } catch (e) {   }
      }
    });
    return found;
  }
  function finishIntro() {
    if (!introPlaying) return;
    introPlaying = false;
    introTimers.forEach(clearTimeout); introTimers = [];
    if (introRaf) {
      if (window.cancelAnimationFrame) cancelAnimationFrame(introRaf);
      clearTimeout(introRaf);
      introRaf = 0;
    }
    document.body.classList.remove("intro-playing", "intro-fade");
    if (introEl) introEl.classList.remove("active");
    removeEventListener("pointerdown", speedUpIntro, true);
    removeEventListener("keydown", speedUpIntro, true);
  }
  function speedUpIntro() {
    if (!introPlaying) return;
    introTargetSpeed = introTargetSpeed < 2.75 ? 2.75
      : Math.min(4, introTargetSpeed + 1.25);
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
    applyIntroSpeed();
    if (introElapsed >= introTotal) { finishIntro(); return; }
    introRaf = introFrame(introClock);
  }
  function startIntroClock(totalMs) {
    introTotal = totalMs;
    introElapsed = 0;
    introSpeed = 1;
    introTargetSpeed = 1;
    introLastTs = null;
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
               random: true, last: fxLast,
               active: fxActive ? fxActive.id : null,
               cooldownMs: LOGO_COOLDOWN,
               cooldownLeft: Math.max(0, Math.round(fxCooldownUntil - Date.now())) };
    };
    window.NG7.logoTap = logoTap;
    window.NG7.endLogoEffect = endLogoEffect;
  }
  render();
  applyPrefs();
  drawQR();
  scheduleIdle();
  playIntro();
})();
