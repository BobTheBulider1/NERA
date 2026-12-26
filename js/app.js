/**
 * NERA Technical Solutions — Editorial Corporate Multi-View Application
 * Single-file SPA inside index.html with hash routing (#home, #about,
 * #solutions, #solutions/<id>, #contact), EN/AR RTL localization,
 * and photo-led Swiss corporate rendering.
 */
(function () {
  "use strict";

  var data = window.NERA_CONTENT;
  if (!data || !data.locales) return;

  var site = data.site;
  var enabledLocales = site.enabledLocales || ["en", "ar"];
  var VALID_VIEWS = ["home", "about", "solutions", "solution-detail", "contact"];
  var base = document.body.getAttribute("data-base") || "";
  var activeLocale = resolveInitialLocale();
  var FONT_SCALE_MIN = 0.85;
  var FONT_SCALE_MAX = 1.25;
  var FONT_SCALE_STEP = 0.05;
  var activeFontScale = resolveInitialFontScale();
  var activeTheme = resolveInitialTheme();
  var activeView = "home";
  var activeAnchor = "";
  var activeSolutionId = "";
  var activeRouteParams = {};
  var activeSolutionFilter = "all";
  var activeFormMode = "inquiry";
  var formLoadedAt = Date.now();
  var contactFormBound = false;

  var ARROW_ICON =
    '<svg class="icon-arrow" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 10h11"/><path d="m11 5.5 4.5 4.5L11 14.5"/></svg>';

  function resolveInitialFontScale() {
    try {
      var raw = parseFloat(window.localStorage.getItem("nera_font_scale"));
      if (!isNaN(raw) && raw >= FONT_SCALE_MIN && raw <= FONT_SCALE_MAX) {
        return Math.round(raw * 100) / 100;
      }
    } catch (_) {}
    return 1;
  }

  function resolveInitialTheme() {
    try {
      var stored = window.localStorage.getItem("nera_theme");
      if (stored === "dark" || stored === "light") return stored;
    } catch (_) {}
    return "light";
  }

  function applyTheme(theme) {
    activeTheme = theme === "dark" ? "dark" : "light";
    if (activeTheme === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    try {
      window.localStorage.setItem("nera_theme", activeTheme);
    } catch (_) {}

    var headerLogo = document.querySelector(".brand-logo");
    if (headerLogo) {
      headerLogo.src = base + (activeTheme === "dark" ? "assets/nera-logo-light.svg" : "assets/nera-logo-horizontal.svg");
    }

    var widget = document.getElementById("a11y-widget");
    if (widget) {
      var toggle = widget.querySelector('[data-a11y-action="theme"]');
      if (toggle) toggle.setAttribute("aria-pressed", String(activeTheme === "dark"));
    }
    syncA11yResetState();
  }

  function syncA11yResetState() {
    var resetAllBtn = document.querySelector('#a11y-widget [data-a11y-action="reset-all"]');
    if (resetAllBtn) {
      resetAllBtn.hidden = activeFontScale === 1 && activeTheme === "light";
    }
  }

  function applyFontScale(scale) {
    var clamped = Math.min(FONT_SCALE_MAX, Math.max(FONT_SCALE_MIN, Math.round(scale * 100) / 100));
    activeFontScale = clamped;
    document.documentElement.style.setProperty("--font-scale", String(clamped));
    try {
      window.localStorage.setItem("nera_font_scale", String(clamped));
    } catch (_) {}

    var widget = document.getElementById("a11y-widget");
    if (widget) {
      var pct = Math.round(clamped * 100) + "%";
      var resetBtn = widget.querySelector('[data-font-action="reset"]');
      var downBtn = widget.querySelector('[data-font-action="down"]');
      var upBtn = widget.querySelector('[data-font-action="up"]');
      if (resetBtn) {
        resetBtn.textContent = pct;
        resetBtn.classList.toggle("is-modified", clamped !== 1);
      }
      if (downBtn) downBtn.disabled = clamped <= FONT_SCALE_MIN + 0.001;
      if (upBtn) upBtn.disabled = clamped >= FONT_SCALE_MAX - 0.001;
    }
    syncA11yResetState();
  }

  function renderFontSizeDock(loc) {
    var widget = document.getElementById("a11y-widget");
    var wasOpen = false;
    if (!widget) {
      widget = document.createElement("div");
      widget.id = "a11y-widget";
      widget.className = "a11y-widget";
      widget.setAttribute("dir", "ltr");
      document.body.appendChild(widget);
    } else {
      var oldPanel = widget.querySelector(".a11y-panel");
      wasOpen = Boolean(oldPanel && !oldPanel.hidden);
    }

    var labels = (loc.common && loc.common.fontDock) || {};
    var personIcon =
      '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
      '<circle cx="12" cy="4.6" r="2.1"/>' +
      '<path d="M4.2 8.9c0-.65.53-1.15 1.18-1.12 2.42.16 4.42.24 6.62.24s4.2-.08 6.62-.24c.65-.03 1.18.47 1.18 1.12 0 .56-.4 1.03-.96 1.12l-4.24.64v3.4l2.06 5.45c.22.58-.08 1.24-.66 1.45-.58.21-1.22-.09-1.44-.67L12.7 15.6h-1.4l-1.86 4.75c-.22.58-.86.88-1.44.67-.58-.21-.88-.87-.66-1.45l2.06-5.45v-3.4L5.16 10.02c-.56-.09-.96-.56-.96-1.12Z"/>' +
      "</svg>";

    widget.innerHTML =
      '<div class="a11y-panel" id="a11y-panel" role="dialog" aria-label="' +
      esc(labels.title || "Display Settings") +
      '"' +
      (wasOpen ? "" : " hidden") +
      ">" +
      '<div class="a11y-panel-head">' +
      '<span class="a11y-panel-title">' +
      esc(labels.title || "Display Settings") +
      "</span>" +
      '<button type="button" class="a11y-panel-close" data-a11y-action="close" aria-label="' +
      esc(labels.close || "Close") +
      '">' +
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>' +
      "</button>" +
      "</div>" +
      '<div class="a11y-row">' +
      '<span class="a11y-row-label">' +
      esc(labels.textSize || "Text Size") +
      "</span>" +
      '<div class="a11y-font-controls">' +
      '<button type="button" class="font-dock-btn" data-font-action="down" aria-label="' +
      esc(labels.decrease || "Decrease text size") +
      '" title="' +
      esc(labels.decrease || "Decrease text size") +
      '">A-</button>' +
      '<button type="button" class="font-dock-val" data-font-action="reset" aria-label="' +
      esc(labels.reset || "Reset text size") +
      '" title="' +
      esc(labels.reset || "Reset text size") +
      '"></button>' +
      '<button type="button" class="font-dock-btn" data-font-action="up" aria-label="' +
      esc(labels.increase || "Increase text size") +
      '" title="' +
      esc(labels.increase || "Increase text size") +
      '">A+</button>' +
      "</div>" +
      "</div>" +
      '<div class="a11y-row">' +
      '<span class="a11y-row-label">' +
      esc(labels.darkTheme || "Dark Theme") +
      "</span>" +
      '<button type="button" class="a11y-theme-switch" data-a11y-action="theme" aria-pressed="' +
      String(activeTheme === "dark") +
      '" aria-label="' +
      esc(labels.darkTheme || "Dark Theme") +
      '">' +
      '<span class="a11y-switch-track"><span class="a11y-switch-thumb"></span></span>' +
      "</button>" +
      "</div>" +
      '<button type="button" class="a11y-reset-all" data-a11y-action="reset-all" hidden>' +
      esc(labels.resetAll || "Reset All") +
      "</button>" +
      "</div>" +
      '<button type="button" class="a11y-fab" id="a11y-fab" aria-haspopup="dialog" aria-expanded="' +
      String(wasOpen) +
      '" aria-controls="a11y-panel" aria-label="' +
      esc(labels.label || "Display settings") +
      '" title="' +
      esc(labels.label || "Display settings") +
      '">' +
      personIcon +
      "</button>";

    if (!widget.dataset.bound) {
      widget.dataset.bound = "1";
      widget.addEventListener("click", function (e) {
        var fab = document.getElementById("a11y-fab");
        var panel = document.getElementById("a11y-panel");
        var fontBtn = e.target.closest && e.target.closest("[data-font-action]");
        if (fontBtn) {
          var fAct = fontBtn.getAttribute("data-font-action");
          if (fAct === "down") applyFontScale(activeFontScale - FONT_SCALE_STEP);
          else if (fAct === "up") applyFontScale(activeFontScale + FONT_SCALE_STEP);
          else if (fAct === "reset") applyFontScale(1);
          return;
        }

        var actBtn = e.target.closest && e.target.closest("[data-a11y-action]");
        if (actBtn) {
          var act = actBtn.getAttribute("data-a11y-action");
          if (act === "close" && panel && fab) {
            panel.hidden = true;
            fab.setAttribute("aria-expanded", "false");
          } else if (act === "theme") {
            applyTheme(activeTheme === "dark" ? "light" : "dark");
          } else if (act === "reset-all") {
            applyFontScale(1);
            applyTheme("light");
          }
          return;
        }

        if (e.target.closest && e.target.closest("#a11y-fab") && panel && fab) {
          var nextOpen = panel.hidden;
          panel.hidden = !nextOpen;
          fab.setAttribute("aria-expanded", String(nextOpen));
        }
      });

      document.addEventListener("click", function (e) {
        var panel = document.getElementById("a11y-panel");
        var fab = document.getElementById("a11y-fab");
        var curWidget = document.getElementById("a11y-widget");
        if (!panel || panel.hidden || !curWidget) return;
        if (!curWidget.contains(e.target)) {
          panel.hidden = true;
          if (fab) fab.setAttribute("aria-expanded", "false");
        }
      });
    }

    applyFontScale(activeFontScale);
    applyTheme(activeTheme);
  }

  function isEnabledLocale(code) {
    return enabledLocales.indexOf(code) !== -1 && Boolean(data.locales[code]);
  }

  function resolveInitialLocale() {
    var params = new URLSearchParams(window.location.search);
    var q = params.get("lang");
    if (q && isEnabledLocale(q)) {
      try { window.localStorage.setItem("nera_locale", q); } catch (_) {}
      return q;
    }
    try {
      var stored = window.localStorage.getItem("nera_locale");
      if (stored && isEnabledLocale(stored)) return stored;
    } catch (_) {}
    return site.defaultLocale || "en";
  }

  function parseRouteFromHash() {
    var raw = (window.location.hash || "").replace(/^#/, "");
    if (!raw) return { view: "home", anchor: "", params: {} };

    var parts = raw.split("?");
    var pathPart = parts[0] || "home";
    var queryPart = parts[1] || "";

    var segs = pathPart.split("/").filter(Boolean);
    var view = segs[0] || "home";
    var anchor = segs[1] || "";

    if (VALID_VIEWS.indexOf(view) === -1) {
      view = "home";
      anchor = "";
    }

    var params = {};
    if (queryPart) {
      new URLSearchParams(queryPart).forEach(function (v, k) {
        params[k] = v;
      });
    }

    return { view: view, anchor: anchor, params: params };
  }

  function routeHref(view, anchor, query) {
    var hash = "#" + (view || "home");
    if (anchor) hash += "/" + encodeURIComponent(anchor);
    if (query) {
      var qs = [];
      Object.keys(query).forEach(function (k) {
        if (query[k]) qs.push(encodeURIComponent(k) + "=" + encodeURIComponent(query[k]));
      });
      if (qs.length) hash += "?" + qs.join("&");
    }
    return hash;
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getPath(obj, path) {
    return path.split(".").reduce(function (acc, k) {
      return acc && acc[k] !== undefined ? acc[k] : "";
    }, obj);
  }

  function switchLocale(code) {
    if (!isEnabledLocale(code) || code === activeLocale) return;
    try { window.localStorage.setItem("nera_locale", code); } catch (_) {}
    activeLocale = code;
    renderAll();
  }

  function buildLangSwitcherHtml(light) {
    var cls = light ? "lang-switch lang-switch--light" : "lang-switch";
    var btns = enabledLocales
      .map(function (code) {
        var loc = data.locales[code];
        return (
          '<button type="button" class="lang-btn" data-switch-lang="' +
          esc(code) +
          '" lang="' +
          esc(code) +
          '" aria-pressed="' +
          String(code === activeLocale) +
          '">' +
          esc(loc.label) +
          "</button>"
        );
      })
      .join("");
    return '<div class="' + cls + '" role="group">' + btns + "</div>";
  }

  function bindLangButtons(root) {
    (root || document).querySelectorAll("[data-switch-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        switchLocale(btn.getAttribute("data-switch-lang"));
      });
    });
  }

  /* ========================================================================
     Shared Corporate Header & Footer
     ======================================================================== */
  function buildMegaMenuHtml(cfg) {
    var listCls = cfg.twoCol ? "mega-menu-list mega-menu-list--two-col" : "mega-menu-list";
    return (
      '<div class="mega-menu" id="' +
      esc(cfg.id) +
      '" role="region" aria-label="' +
      esc(cfg.title) +
      '">' +
      '<div class="container mega-menu-grid">' +
      '<div class="mega-menu-intro">' +
      '<h2 class="mega-menu-title">' +
      esc(cfg.title) +
      "</h2>" +
      '<p class="mega-menu-desc">' +
      esc(cfg.desc) +
      "</p>" +
      '<a class="inline-link" href="' +
      esc(cfg.allHref) +
      '"><span>' +
      esc(cfg.allLabel) +
      "</span>" +
      ARROW_ICON +
      "</a>" +
      "</div>" +
      '<div class="mega-menu-list-col">' +
      '<a class="mega-menu-heading" href="' +
      esc(cfg.allHref) +
      '">' +
      esc(cfg.listHeading) +
      "</a>" +
      '<ul class="' +
      listCls +
      '">' +
      cfg.items
        .map(function (entry) {
          return (
            '<li><a class="mega-menu-item" href="' +
            esc(entry.href) +
            '">' +
            esc(entry.label) +
            "</a></li>"
          );
        })
        .join("") +
      "</ul>" +
      "</div>" +
      "</div>" +
      "</div>"
    );
  }

  function renderChrome(loc) {
    var headerHost = document.getElementById("site-chrome-header");
    var footerHost = document.getElementById("site-chrome-footer");
    var nav = loc.common.nav;

    if (headerHost) {
      var navItems = [
        { id: "home", label: nav.home, href: routeHref("home") },
        { id: "about", label: nav.about, href: routeHref("about") },
        { id: "solutions", label: nav.solutions, href: routeHref("solutions") },
        { id: "contact", label: nav.contact, href: routeHref("contact") }
      ];

      headerHost.innerHTML =
        '<a class="skip-link" href="#main-content">' +
        esc(loc.common.skipToContent) +
        "</a>" +
        '<div class="top-bar">' +
        '<div class="container top-bar-inner">' +
        '<div class="top-bar-tagline"><span class="top-bar-dot" aria-hidden="true"></span><span>' +
        esc(loc.common.topBarTagline) +
        "</span></div>" +
        '<div class="top-bar-right">' +
        '<a class="top-bar-email" dir="ltr" href="mailto:' +
        esc(site.contact.email) +
        '">' +
        esc(site.contact.email) +
        "</a>" +
        buildLangSwitcherHtml(false) +
        "</div>" +
        "</div>" +
        "</div>" +
        '<header class="site-header">' +
        '<div class="container header-inner">' +
        '<a class="brand-link" href="' +
        esc(routeHref("home")) +
        '" aria-label="' +
        esc(site.brandName) +
        '">' +
        '<img class="brand-logo" src="' +
        esc(base + (activeTheme === "dark" ? "assets/nera-logo-light.svg" : "assets/nera-logo-horizontal.svg")) +
        '" alt="' +
        esc(loc.seo.logoAlt) +
        '" width="175" height="38">' +
        "</a>" +
        '<div class="mobile-controls">' +
        buildLangSwitcherHtml(true) +
        '<button type="button" class="menu-toggle" id="menu-toggle" aria-expanded="false" aria-controls="header-nav-group" aria-label="' +
        esc(nav.menuLabel) +
        '">' +
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>' +
        "</button>" +
        "</div>" +
        '<div class="header-nav-group" id="header-nav-group">' +
        '<nav class="main-nav" aria-label="Primary">' +
        navItems
          .map(function (item) {
            var isCurrent =
              item.id === activeView ||
              (item.id === "solutions" && activeView === "solution-detail");
            var activeCls = isCurrent ? " is-active" : "";
            var ariaCur = isCurrent ? ' aria-current="page"' : "";
            var megaAttr =
              item.id === "solutions" || item.id === "about"
                ? ' id="nav-' +
                  item.id +
                  '-trigger" data-mega-target="' +
                  item.id +
                  '-mega-menu" aria-haspopup="true" aria-expanded="false"'
                : "";
            return (
              '<a class="nav-link' +
              activeCls +
              '" href="' +
              esc(item.href) +
              '"' +
              ariaCur +
              megaAttr +
              ">" +
              esc(item.label) +
              "</a>"
            );
          })
          .join("") +
        "</nav>" +
        '<a class="header-cta" href="' +
        esc(routeHref("contact", null, { mode: "rfq" })) +
        '">' +
        esc(nav.rfqCta) +
        "</a>" +
        "</div>" +
        "</div>" +
        buildMegaMenuHtml({
          id: "about-mega-menu",
          title: nav.aboutMegaTitle || nav.about,
          desc: nav.aboutMegaDesc || "",
          allHref: routeHref("about"),
          allLabel: nav.viewAboutAll || nav.about,
          listHeading: nav.aboutMegaHeading || nav.about,
          twoCol: true,
          items: (nav.aboutLinks || []).map(function (link) {
            return {
              href: routeHref("about", link.anchor),
              label: link.label
            };
          })
        }) +
        buildMegaMenuHtml({
          id: "solutions-mega-menu",
          title: nav.megaTitle || "NERA Solutions",
          desc: nav.megaDesc || "",
          allHref: routeHref("solutions"),
          allLabel: loc.common.viewAllSolutions,
          listHeading: nav.megaListHeading || nav.solutions,
          twoCol: false,
          items: loc.solutions.items.map(function (s) {
            return {
              href: routeHref("solutions", s.id),
              label: s.title
            };
          })
        }) +
        "</header>";

      bindLangButtons(headerHost);
      setupMobileNav();
      setupMegaMenus();
    }

    if (footerHost) {
      var solLinks = loc.solutions.items
        .map(function (s) {
          return (
            '<li><a href="' +
            esc(routeHref("solutions", s.id)) +
            '">' +
            esc(s.shortTitle || s.title) +
            "</a></li>"
          );
        })
        .join("");

      footerHost.innerHTML =
        '<footer class="site-footer">' +
        '<div class="container">' +
        '<div class="footer-grid">' +
        "<div>" +
        '<img class="footer-logo" src="' +
        esc(base + "assets/nera-logo-light.svg") +
        '" alt="' +
        esc(loc.seo.logoAlt) +
        '" width="156" height="34">' +
        '<p class="footer-about">' +
        esc(loc.footer.tagline) +
        "</p>" +
        "</div>" +
        "<div>" +
        '<h2 class="footer-heading">' +
        esc(loc.footer.companyHeading) +
        "</h2>" +
        '<ul class="footer-links">' +
        '<li><a href="' +
        esc(routeHref("home")) +
        '">' +
        esc(nav.home) +
        "</a></li>" +
        '<li><a href="' +
        esc(routeHref("about")) +
        '">' +
        esc(nav.about) +
        "</a></li>" +
        '<li><a href="' +
        esc(routeHref("solutions")) +
        '">' +
        esc(nav.solutions) +
        "</a></li>" +
        '<li><a href="' +
        esc(routeHref("contact")) +
        '">' +
        esc(nav.contact) +
        "</a></li>" +
        "</ul>" +
        "</div>" +
        "<div>" +
        '<h2 class="footer-heading">' +
        esc(loc.footer.solutionsHeading) +
        "</h2>" +
        '<ul class="footer-links">' +
        solLinks +
        "</ul>" +
        "</div>" +
        "<div>" +
        '<h2 class="footer-heading">' +
        esc(loc.footer.contactHeading) +
        "</h2>" +
        '<a class="footer-contact-email" dir="ltr" href="mailto:' +
        esc(site.contact.email) +
        '">' +
        esc(site.contact.email) +
        "</a>" +
        "<div>" +
        buildLangSwitcherHtml(false) +
        "</div>" +
        "</div>" +
        "</div>" +
        '<div class="footer-bottom">' +
        "<p>" +
        esc(loc.footer.copyright) +
        "</p>" +
        '<button type="button" class="privacy-trigger" id="privacy-trigger">' +
        esc(loc.footer.privacyLink) +
        "</button>" +
        "</div>" +
        "</div>" +
        "</footer>" +
        '<div class="modal-backdrop" id="privacy-modal" role="dialog" aria-modal="true" aria-labelledby="privacy-modal-title" hidden>' +
        '<div class="modal-card">' +
        '<div class="modal-header">' +
        '<h2 class="modal-title" id="privacy-modal-title">' +
        esc(loc.footer.privacyTitle) +
        "</h2>" +
        '<button type="button" class="modal-close" id="privacy-modal-close" aria-label="' +
        esc(loc.footer.closeLabel) +
        '">' +
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>' +
        "</button>" +
        "</div>" +
        '<div class="modal-body">' +
        loc.footer.privacyBody
          .map(function (p) {
            return "<p>" + esc(p) + "</p>";
          })
          .join("") +
        "</div>" +
        "</div>" +
        "</div>";

      bindLangButtons(footerHost);
      setupPrivacyModal();
    }

    renderFontSizeDock(loc);
  }

  /* ========================================================================
     View Renderers
     ======================================================================== */
  function renderHome(loc) {
    var h = loc.home;

    var pillarIcons = [
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>',
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="1.8"/></svg>',
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/></svg>'
    ];

    var pillars = document.getElementById("home-about-pillars");
    if (pillars) {
      pillars.innerHTML = h.aboutPillars
        .map(function (p, idx) {
          var iconSvg = pillarIcons[idx % pillarIcons.length];
          return (
            '<article class="pillar-card">' +
            '<span class="pillar-num">' +
            String(idx + 1).padStart(2, "0") +
            "</span>" +
            '<div class="pillar-icon">' +
            iconSvg +
            "</div>" +
            "<h3>" +
            esc(p.title) +
            "</h3><p>" +
            esc(p.text) +
            "</p>" +
            "</article>"
          );
        })
        .join("");
    }

    var solGrid = document.getElementById("home-solutions-grid");
    if (solGrid) {
      solGrid.innerHTML = loc.solutions.items
        .map(function (s, idx) {
          var num = String(idx + 1).padStart(2, "0");
          var detailHref = routeHref("solutions", s.id);
          return (
            '<article class="solution-card" data-card-href="' +
            esc(detailHref) +
            '">' +
            '<div class="solution-media">' +
            '<img src="' +
            esc(base + s.image) +
            '" alt="' +
            esc(s.title) +
            '" loading="lazy">' +
            "</div>" +
            '<div class="solution-body">' +
            "<h3>" +
            esc(s.title) +
            "</h3>" +
            "<p>" +
            esc(s.summary) +
            "</p>" +
            '<a class="inline-link" href="' +
            esc(detailHref) +
            '"><span>' +
            esc(loc.solutions.viewDetails) +
            "</span>" +
            ARROW_ICON +
            "</a>" +
            "</div>" +
            "</article>"
          );
        })
        .join("");

      bindClickableCards(solGrid);
    }

    var whyGrid = document.getElementById("home-why-grid");
    if (whyGrid) {
      whyGrid.innerHTML = h.whyItems
        .map(function (w) {
          return (
            '<article class="why-card">' +
            '<span class="why-num">' +
            esc(w.num) +
            "</span>" +
            "<h3>" +
            esc(w.title) +
            "</h3>" +
            "<p>" +
            esc(w.text) +
            "</p>" +
            "</article>"
          );
        })
        .join("");
    }
  }

  function renderAbout(loc) {
    var a = loc.about;
    var whoCopy = document.getElementById("about-who-paragraphs");
    if (whoCopy) {
      whoCopy.innerHTML = a.whoParagraphs
        .map(function (p, i) {
          var cls = i === 0 ? "lead-quote" : "body-copy";
          return '<p class="' + cls + '">' + esc(p) + "</p>";
        })
        .join("");
    }

    var profileList = document.getElementById("about-profile-list");
    if (profileList) {
      profileList.innerHTML = a.profileRows
        .map(function (r) {
          return (
            '<li><span class="profile-label">' +
            esc(r.label) +
            '</span><span class="profile-val">' +
            esc(r.value) +
            "</span></li>"
          );
        })
        .join("");
    }

    var valuesGrid = document.getElementById("about-values-grid");
    if (valuesGrid && a.valuesItems) {
      valuesGrid.innerHTML = a.valuesItems
        .map(function (v) {
          return (
            '<article class="value-card">' +
            '<span class="value-num">' +
            esc(v.num) +
            "</span>" +
            "<h3>" +
            esc(v.title) +
            "</h3>" +
            "<p>" +
            esc(v.text) +
            "</p>" +
            "</article>"
          );
        })
        .join("");
    }

    var approachList = document.getElementById("about-approach-paragraphs");
    if (approachList && a.approachParagraphs) {
      approachList.innerHTML = a.approachParagraphs
        .map(function (entry) {
          var item = typeof entry === "string" ? { text: entry } : entry;
          var idAttr = item.id ? ' id="' + esc(item.id) + '"' : "";
          var headingHtml = item.heading
            ? '<h3 class="approach-sublabel">' + esc(item.heading) + "</h3>"
            : "";
          return (
            '<div class="approach-item"' +
            idAttr +
            ">" +
            headingHtml +
            "<p>" +
            esc(item.text) +
            "</p></div>"
          );
        })
        .join("");
    }

    var partnerList = document.getElementById("about-partnerships-list");
    if (partnerList && a.partnerships && a.partnerships.cards) {
      partnerList.innerHTML = a.partnerships.cards
        .map(function (card, idx) {
          return (
            '<article class="partner-card">' +
            '<span class="partner-num">' +
            String(idx + 1).padStart(2, "0") +
            "</span>" +
            "<div><h3>" +
            esc(card.title) +
            "</h3><p>" +
            esc(card.text) +
            "</p></div>" +
            "</article>"
          );
        })
        .join("");
    }
  }

  function renderSolutions(loc) {
    var s = loc.solutions;
    var filterBar = document.getElementById("solutions-filter-bar");
    if (filterBar) {
      var pills = [{ id: "all", label: s.filterAll }].concat(
        s.items.map(function (item) {
          return { id: item.id, label: item.shortTitle || item.title };
        })
      );
      filterBar.innerHTML = pills
        .map(function (p) {
          var activeCls = p.id === activeSolutionFilter ? " is-active" : "";
          return (
            '<button type="button" class="filter-pill' +
            activeCls +
            '" data-filter-id="' +
            esc(p.id) +
            '">' +
            esc(p.label) +
            "</button>"
          );
        })
        .join("");

      filterBar.querySelectorAll("[data-filter-id]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          activeSolutionFilter = btn.getAttribute("data-filter-id");
          renderSolutions(data.locales[activeLocale]);
        });
      });
    }

    var list = document.getElementById("solutions-detail-list");
    if (list) {
      list.innerHTML = s.items
        .map(function (item, idx) {
          var num = String(idx + 1).padStart(2, "0");
          var isHidden = activeSolutionFilter !== "all" && activeSolutionFilter !== item.id;
          var detailHref = routeHref("solutions", item.id);
          var rfqHref = routeHref("contact", null, { mode: "rfq", solution: item.id });
          var scopeItems = item.scope
            .map(function (line) {
              return "<li>" + esc(line) + "</li>";
            })
            .join("");

          return (
            '<article class="solution-detail-card" id="sol-' +
            esc(item.id) +
            '" data-card-href="' +
            esc(detailHref) +
            '"' +
            (isHidden ? " hidden" : "") +
            ">" +
            '<div class="solution-row-media">' +
            '<img src="' +
            esc(base + item.image) +
            '" alt="' +
            esc(item.title) +
            '" loading="lazy">' +
            "</div>" +
            '<div class="solution-row-body">' +
            "<div>" +
            '<h2><a href="' +
            esc(detailHref) +
            '" style="color:inherit">' +
            esc(item.title) +
            "</a></h2>" +
            (item.tagline
              ? '<p class="solution-row-tagline">' + esc(item.tagline) + "</p>"
              : "") +
            '<p class="solution-detail-desc">' +
            esc(item.description) +
            "</p>" +
            (item.portfolioHeading
              ? '<p class="solution-scope-label">' + esc(item.portfolioHeading) + "</p>"
              : "") +
            '<ul class="editorial-list">' +
            scopeItems +
            "</ul>" +
            (item.closing
              ? '<p class="solution-closing-note">' + esc(item.closing) + "</p>"
              : "") +
            (item.statusNote || s.statusNote
              ? '<p class="solution-status-note">' + esc(item.statusNote || s.statusNote) + "</p>"
              : "") +
            "</div>" +
            '<div class="solution-card-actions">' +
            '<a class="btn btn-blue btn-sm" href="' +
            esc(detailHref) +
            '"><span>' +
            esc(s.viewDetails) +
            "</span>" +
            ARROW_ICON +
            "</a>" +
            '<a class="btn btn-green btn-sm" href="' +
            esc(rfqHref) +
            '"><span>' +
            esc(item.ctaLabel || loc.common.inquireNow) +
            "</span>" +
            ARROW_ICON +
            "</a>" +
            "</div>" +
            "</div>" +
            "</article>"
          );
        })
        .join("");

      bindClickableCards(list);
    }
  }

  function renderSolutionDetail(loc) {
    var s = loc.solutions;
    var item =
      s.items.find(function (x) {
        return x.id === activeSolutionId;
      }) || s.items[0];
    if (!item) return;

    var banner = document.getElementById("sol-detail-banner");
    var crumb = document.getElementById("sol-detail-crumb");
    var titleEl = document.getElementById("sol-detail-title");
    var summaryEl = document.getElementById("sol-detail-summary");
    var descEl = document.getElementById("sol-detail-description");
    var closingEl = document.getElementById("sol-detail-closing");
    var statusEl = document.getElementById("sol-detail-status");
    var imgEl = document.getElementById("sol-detail-image");
    var blueprintEl = document.getElementById("sol-detail-blueprint");
    var scopeHeadEl = document.getElementById("sol-detail-scope-heading");
    var scopeEl = document.getElementById("sol-detail-scope");
    var supportEl = document.getElementById("sol-detail-support");
    var sectorsEl = document.getElementById("sol-detail-sectors");
    var heroRfq = document.getElementById("sol-detail-hero-rfq");
    var sideRfq = document.getElementById("sol-detail-side-rfq");
    var othersEl = document.getElementById("sol-detail-others");

    var rfqHref = routeHref("contact", null, { mode: "rfq", solution: item.id });
    if (crumb) crumb.textContent = item.shortTitle || item.title;
    if (titleEl) titleEl.textContent = item.title;
    if (summaryEl) summaryEl.textContent = item.summary;
    if (descEl) descEl.textContent = item.description;
    if (closingEl) {
      if (item.closing) {
        closingEl.textContent = item.closing;
        closingEl.hidden = false;
      } else {
        closingEl.textContent = "";
        closingEl.hidden = true;
      }
    }
    if (statusEl) {
      var devNote = item.statusNote || s.statusNote;
      if (devNote) {
        statusEl.textContent = devNote;
        statusEl.hidden = false;
      } else {
        statusEl.textContent = "";
        statusEl.hidden = true;
      }
    }
    if (scopeHeadEl) scopeHeadEl.textContent = item.portfolioHeading || s.scopeHeading;
    if (imgEl && item.image) {
      imgEl.src = base + item.image;
      imgEl.alt = item.title;
    }
    if (blueprintEl) {
      blueprintEl.src = base + (item.blueprint || "assets/hero-blueprint.svg");
      blueprintEl.alt = item.title;
    }
    if (heroRfq) {
      heroRfq.setAttribute("href", rfqHref);
      heroRfq.textContent = item.ctaLabel || loc.common.requestQuote;
    }
    if (sideRfq) {
      sideRfq.setAttribute("href", rfqHref);
      sideRfq.textContent = item.ctaLabel || loc.common.inquireNow;
    }

    if (scopeEl) {
      scopeEl.innerHTML = item.scope
        .map(function (line) {
          return "<li>" + esc(line) + "</li>";
        })
        .join("");
    }

    if (supportEl && s.supportPoints) {
      supportEl.innerHTML = s.supportPoints
        .map(function (pt) {
          return "<li>" + esc(pt) + "</li>";
        })
        .join("");
    }

    if (sectorsEl) {
      sectorsEl.innerHTML = item.sectors
        .map(function (sec) {
          return '<span class="sector-tag">' + esc(sec) + "</span>";
        })
        .join("");
    }

    if (othersEl) {
      othersEl.innerHTML = s.items
        .filter(function (o) {
          return o.id !== item.id;
        })
        .map(function (o) {
          var oHref = routeHref("solutions", o.id);
          return (
            '<article class="solution-card" data-card-href="' +
            esc(oHref) +
            '">' +
            '<div class="solution-media">' +
            '<img src="' +
            esc(base + o.image) +
            '" alt="' +
            esc(o.title) +
            '" loading="lazy">' +
            "</div>" +
            '<div class="solution-body">' +
            "<h3>" +
            esc(o.title) +
            "</h3>" +
            "<p>" +
            esc(o.summary) +
            "</p>" +
            '<a class="inline-link" href="' +
            esc(oHref) +
            '"><span>' +
            esc(s.viewDetails) +
            "</span>" +
            ARROW_ICON +
            "</a>" +
            "</div>" +
            "</article>"
          );
        })
        .join("");

      bindClickableCards(othersEl);
    }
  }

  function bindClickableCards(container) {
    if (!container) return;
    container.querySelectorAll("[data-card-href]").forEach(function (card) {
      card.addEventListener("click", function (e) {
        if (e.target.closest("a, button")) return;
        window.location.hash = card.getAttribute("data-card-href");
      });
    });
  }

  /* ========================================================================
     Contact & RFQ
     ======================================================================== */
  function renderContact(loc) {
    var c = loc.contact;

    var emailLink = document.getElementById("channel-email-link");
    if (emailLink) {
      emailLink.textContent = site.contact.email;
      emailLink.href = "mailto:" + site.contact.email;
    }

    var phoneSlot = document.getElementById("channel-phone-slot");
    if (phoneSlot) {
      if (site.contact.phoneHref) {
        var html =
          '<a class="channel-value" dir="ltr" href="' +
          esc(site.contact.phoneHref) +
          '">' +
          esc(site.contact.phoneDisplay) +
          "</a>";
        if (site.contact.whatsappHref) {
          html +=
            ' · <a class="channel-value" href="' +
            esc(site.contact.whatsappHref) +
            '" target="_blank" rel="noopener noreferrer">' +
            esc(c.whatsappAction) +
            "</a>";
        }
        phoneSlot.innerHTML = html;
      } else {
        phoneSlot.innerHTML =
          '<span class="channel-pending">' + esc(c.phonePending) + "</span>";
      }
    }

    var processList = document.getElementById("contact-process-list");
    if (processList) {
      processList.innerHTML = c.processItems
        .map(function (txt, idx) {
          return (
            '<li><span class="step-dot">' +
            String(idx + 1).padStart(2, "0") +
            "</span><span>" +
            esc(txt) +
            "</span></li>"
          );
        })
        .join("");
    }

    populateSelect(
      "field-solution",
      c.form.solutionDefault,
      loc.solutions.items.map(function (s) {
        return { value: s.id, label: s.title };
      })
    );

    if (activeRouteParams.solution) {
      var solEl = document.getElementById("field-solution");
      if (solEl) solEl.value = activeRouteParams.solution;
    }

    applyFormModeUI(loc);
  }

  function populateSelect(id, defaultLabel, options) {
    var sel = document.getElementById(id);
    if (!sel) return;
    var prev = sel.value;
    var html = '<option value="">' + esc(defaultLabel) + "</option>";
    options.forEach(function (opt) {
      html += '<option value="' + esc(opt.value) + '">' + esc(opt.label) + "</option>";
    });
    sel.innerHTML = html;
    if (prev) sel.value = prev;
  }

  function applyFormModeUI(loc) {
    var isRfq = activeFormMode === "rfq";
    var tabInq = document.getElementById("tab-inquiry");
    var tabRfq = document.getElementById("tab-rfq");
    if (tabInq) tabInq.setAttribute("aria-selected", String(!isRfq));
    if (tabRfq) tabRfq.setAttribute("aria-selected", String(isRfq));

    document.querySelectorAll("[data-mode-only]").forEach(function (el) {
      el.hidden = el.getAttribute("data-mode-only") !== activeFormMode;
    });

    var submitBtn = document.getElementById("contact-submit");
    if (submitBtn && !submitBtn.disabled) {
      submitBtn.textContent = isRfq ? loc.contact.form.submitRfq : loc.contact.form.submitInquiry;
    }
  }

  function setupContactInteractions() {
    if (contactFormBound) return;
    var form = document.getElementById("corporate-contact-form");
    if (!form) return;
    contactFormBound = true;

    var tabInq = document.getElementById("tab-inquiry");
    var tabRfq = document.getElementById("tab-rfq");
    var confirmBox = document.getElementById("form-confirmation");
    var errorBanner = document.getElementById("form-status-error");
    var resetBtn = document.getElementById("form-reset-btn");

    var allFieldIds = [
      "field-name",
      "field-org",
      "field-email",
      "field-solution",
      "field-message",
      "field-consent"
    ];

    function setFieldError(id, msg) {
      var el = document.getElementById(id);
      var err = document.getElementById(id + "-error");
      if (el) el.setAttribute("aria-invalid", "true");
      if (err) err.textContent = msg;
    }

    function clearFieldError(id) {
      var el = document.getElementById(id);
      var err = document.getElementById(id + "-error");
      if (el) el.removeAttribute("aria-invalid");
      if (err) err.textContent = "";
    }

    function clearAllErrors() {
      allFieldIds.forEach(clearFieldError);
    }

    function switchMode(mode) {
      activeFormMode = mode;
      clearAllErrors();
      if (errorBanner) errorBanner.hidden = true;
      if (confirmBox && !confirmBox.hidden) {
        confirmBox.hidden = true;
        form.hidden = false;
      }
      applyFormModeUI(data.locales[activeLocale]);
    }

    if (tabInq) tabInq.addEventListener("click", function () { switchMode("inquiry"); });
    if (tabRfq) tabRfq.addEventListener("click", function () { switchMode("rfq"); });

    allFieldIds.forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      var ev = el.tagName === "SELECT" || el.type === "checkbox" || el.type === "file" ? "change" : "input";
      el.addEventListener(ev, function () {
        clearFieldError(id);
        if (errorBanner) errorBanner.hidden = true;
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var loc = data.locales[activeLocale];
      var v = loc.contact.validation;
      var hasErr = false;

      if (errorBanner) {
        errorBanner.hidden = true;
        errorBanner.textContent = "";
      }

      var hp = document.getElementById("field-website");
      var elapsed = (Date.now() - formLoadedAt) / 1000;
      if ((hp && hp.value.trim() !== "") || elapsed < (site.form.minSubmitSeconds || 2)) {
        if (errorBanner) {
          errorBanner.textContent = v.spamDetected;
          errorBanner.hidden = false;
        }
        return;
      }

      var nameVal = val("field-name");
      var orgVal = val("field-org");
      var emailVal = val("field-email");
      var msgVal = val("field-message");
      var consentEl = document.getElementById("field-consent");

      if (!nameVal) { setFieldError("field-name", v.nameRequired); hasErr = true; }
      if (!orgVal) { setFieldError("field-org", v.organizationRequired); hasErr = true; }
      if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailVal)) {
        setFieldError("field-email", v.emailRequired);
        hasErr = true;
      }

      var topicSummary = loc.contact.tabs.inquiry;
      var extraBody = "";

      if (activeFormMode === "rfq") {
        var solEl = document.getElementById("field-solution");
        if (!solEl || !solEl.value) {
          setFieldError("field-solution", v.solutionRequired);
          hasErr = true;
        } else {
          topicSummary = "RFQ: " + solEl.options[solEl.selectedIndex].text;
          extraBody = "\nSolution Area: " + solEl.options[solEl.selectedIndex].text;
        }
      }

      if (!msgVal) { setFieldError("field-message", v.messageRequired); hasErr = true; }
      if (!consentEl || !consentEl.checked) {
        setFieldError("field-consent", v.consentRequired);
        hasErr = true;
      }

      if (hasErr) {
        var firstBad = form.querySelector('[aria-invalid="true"]');
        if (firstBad) firstBad.focus();
        return;
      }

      var confirmBody = document.getElementById("confirmation-body");
      var mailtoEl = document.getElementById("confirmation-mailto");
      if (confirmBody) {
        confirmBody.textContent =
          activeFormMode === "rfq" ? loc.contact.confirmation.bodyRfq : loc.contact.confirmation.bodyInquiry;
      }
      if (mailtoEl) {
        var subj = encodeURIComponent("[NERA] " + topicSummary + " - " + orgVal);
        var body = encodeURIComponent(
          "Name: " +
            nameVal +
            "\nOrganization: " +
            orgVal +
            "\nEmail: " +
            emailVal +
            extraBody +
            "\n\nMessage:\n" +
            msgVal
        );
        mailtoEl.href = "mailto:" + site.contact.email + "?subject=" + subj + "&body=" + body;
      }

      form.hidden = true;
      if (confirmBox) {
        confirmBox.hidden = false;
        confirmBox.focus();
      }
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        form.reset();
        clearAllErrors();
        formLoadedAt = Date.now();
        if (confirmBox) confirmBox.hidden = true;
        form.hidden = false;
      });
    }
  }

  function val(id) {
    var el = document.getElementById(id);
    return el ? el.value.trim() : "";
  }

  /* ========================================================================
     Mobile Nav, Privacy Modal & Subtle Scroll Reveal
     ======================================================================== */
  function setMegaMenuOpen(activeMenuId) {
    var navEl = document.querySelector(".main-nav");
    var anyOpen = false;

    document.querySelectorAll("[data-mega-target]").forEach(function (trig) {
      var targetId = trig.getAttribute("data-mega-target");
      var menu = targetId ? document.getElementById(targetId) : null;
      var shouldOpen = Boolean(activeMenuId && targetId === activeMenuId && menu);
      if (shouldOpen) anyOpen = true;
      if (menu) menu.classList.toggle("is-open", shouldOpen);
      trig.classList.toggle("is-mega-open", shouldOpen);
      trig.setAttribute("aria-expanded", String(shouldOpen));
    });

    if (navEl) navEl.classList.toggle("is-mega-active", anyOpen);
  }

  function setupMegaMenus() {
    var triggers = document.querySelectorAll("[data-mega-target]");
    if (!triggers.length) return;

    function closeAll() {
      setMegaMenuOpen("");
    }

    triggers.forEach(function (trig) {
      var targetId = trig.getAttribute("data-mega-target");
      var menu = targetId ? document.getElementById(targetId) : null;
      if (!menu) return;

      trig.addEventListener("click", function (e) {
        if (window.innerWidth <= 760) return;
        e.preventDefault();
        var isAlreadyOpen = menu.classList.contains("is-open");
        setMegaMenuOpen(isAlreadyOpen ? "" : targetId);
      });

      menu.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", closeAll);
      });
    });

    if (!document.body.dataset.megaOutsideBound) {
      document.body.dataset.megaOutsideBound = "1";
      document.addEventListener("click", function (e) {
        var openMenu = document.querySelector(".mega-menu.is-open");
        if (!openMenu) return;
        if (openMenu.contains(e.target)) return;
        var clickedTrigger = e.target.closest && e.target.closest("[data-mega-target]");
        if (clickedTrigger) return;
        setMegaMenuOpen("");
      });
      window.addEventListener(
        "scroll",
        function () {
          if (document.querySelector(".mega-menu.is-open")) {
            setMegaMenuOpen("");
          }
        },
        { passive: true }
      );
    }
  }

  function setupMobileNav() {
    var toggle = document.getElementById("menu-toggle");
    var navGroup = document.getElementById("header-nav-group");
    if (!toggle || !navGroup) return;

    function closeMobileMenu() {
      navGroup.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", function () {
      var open = navGroup.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    navGroup.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMobileMenu);
    });

    if (!document.body.dataset.mobileOutsideBound) {
      document.body.dataset.mobileOutsideBound = "1";
      document.addEventListener("click", function (e) {
        var curGroup = document.getElementById("header-nav-group");
        var curToggle = document.getElementById("menu-toggle");
        if (!curGroup || !curGroup.classList.contains("is-open")) return;
        if (curGroup.contains(e.target) || (curToggle && curToggle.contains(e.target))) return;
        curGroup.classList.remove("is-open");
        if (curToggle) curToggle.setAttribute("aria-expanded", "false");
      });
    }
  }

  function setupPrivacyModal() {
    var trigger = document.getElementById("privacy-trigger");
    var modal = document.getElementById("privacy-modal");
    var closeBtn = document.getElementById("privacy-modal-close");
    if (!trigger || !modal || !closeBtn) return;

    trigger.addEventListener("click", function () {
      modal.hidden = false;
      closeBtn.focus();
    });
    closeBtn.addEventListener("click", function () {
      modal.hidden = true;
      trigger.focus();
    });
    modal.addEventListener("click", function (e) {
      if (e.target === modal) {
        modal.hidden = true;
        trigger.focus();
      }
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      var modal = document.getElementById("privacy-modal");
      if (modal && !modal.hidden) modal.hidden = true;
      var a11yPanel = document.getElementById("a11y-panel");
      var a11yFab = document.getElementById("a11y-fab");
      if (a11yPanel && !a11yPanel.hidden) {
        a11yPanel.hidden = true;
        if (a11yFab) a11yFab.setAttribute("aria-expanded", "false");
      }
      setMegaMenuOpen("");
    }
  });

  function initScrollReveal() {
    var activeSection = document.querySelector('.page-view[data-view="' + activeView + '"]');
    if (!activeSection || !("IntersectionObserver" in window)) return;

    var selector = [
      ".solution-card",
      ".why-card",
      ".mv-card",
      ".value-card",
      ".partner-card",
      ".process-step",
      ".solution-detail-card",
      ".cta-banner",
      ".panel-card",
      ".profile-card"
    ].join(",");

    var nodes = Array.prototype.slice.call(activeSection.querySelectorAll(selector));
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    nodes.forEach(function (el, idx) {
      el.classList.remove("is-visible");
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.94) {
        el.classList.add("reveal-up", "is-visible");
      } else {
        el.style.setProperty("--reveal-delay", ((idx % 4) * 55) + "ms");
        el.classList.add("reveal-up");
        observer.observe(el);
      }
    });
  }

  /* ========================================================================
     SPA Router & Master Render
     ======================================================================== */
  function syncActiveViewFromHash(shouldScroll) {
    var route = parseRouteFromHash();
    activeView = route.view;
    activeAnchor = route.anchor;
    activeRouteParams = route.params;
    activeSolutionId = "";

    if (activeView === "solutions" && activeAnchor) {
      var locItems = (data.locales[activeLocale] && data.locales[activeLocale].solutions.items) || [];
      var matchedSol = locItems.find(function (s) {
        return s.id === activeAnchor;
      });
      if (matchedSol) {
        activeView = "solution-detail";
        activeSolutionId = matchedSol.id;
        activeAnchor = "";
      }
    }

    if (activeView === "contact") {
      if (
        activeRouteParams.mode === "rfq" ||
        activeRouteParams.solution ||
        activeRouteParams.industry
      ) {
        activeFormMode = "rfq";
      } else if (activeRouteParams.mode === "inquiry" || !activeRouteParams.mode) {
        activeFormMode = "inquiry";
      }
    }

    document.querySelectorAll(".page-view[data-view]").forEach(function (sec) {
      sec.hidden = sec.getAttribute("data-view") !== activeView;
    });

    renderAll();

    if (shouldScroll) {
      var targetEl = activeAnchor ? document.getElementById(activeAnchor) : null;
      if (targetEl) {
        var targetSection = targetEl.closest("section") || targetEl;
        targetSection.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    }
  }

  function applyNeraWordmarks() {
    var d = window.NERA_WORDMARK_PATH;
    if (!d || !document.createTreeWalker) return;

    var skipTags = {
      SCRIPT: 1,
      STYLE: 1,
      TEXTAREA: 1,
      INPUT: 1,
      SELECT: 1,
      OPTION: 1,
      SVG: 1,
      TITLE: 1
    };

    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        if (!node.nodeValue || node.nodeValue.indexOf("NERA") === -1) {
          return NodeFilter.FILTER_REJECT;
        }
        var p = node.parentNode;
        if (!p || skipTags[p.tagName]) return NodeFilter.FILTER_REJECT;
        if (p.closest && (p.closest(".nera-wm") || p.closest('a[href^="mailto:"]'))) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    var textNodes = [];
    var current;
    while ((current = walker.nextNode())) {
      textNodes.push(current);
    }

    textNodes.forEach(function (node) {
      var text = node.nodeValue;
      var parts = text.split(/(\bNERA\b)/g);
      if (parts.length < 3) return;
      var frag = document.createDocumentFragment();
      parts.forEach(function (part) {
        if (part === "NERA") {
          var span = document.createElement("span");
          span.className = "nera-wm";
          span.setAttribute("dir", "ltr");
          span.setAttribute("aria-label", "NERA");
          span.innerHTML =
            '<svg viewBox="1095 2800 1902 442" focusable="false" aria-hidden="true">' +
            '<path fill="currentColor" fill-rule="evenodd" d="' +
            d +
            '"/></svg>';
          frag.appendChild(span);
        } else if (part) {
          frag.appendChild(document.createTextNode(part));
        }
      });
      if (node.parentNode) {
        node.parentNode.replaceChild(frag, node);
      }
    });
  }

  function renderAll() {
    var loc = data.locales[activeLocale];
    if (!loc) return;

    document.documentElement.lang = loc.code;
    document.documentElement.dir = loc.dir;

    var seoPage = (loc.seo.pages && loc.seo.pages[activeView]) || loc.seo.pages.solutions || loc.seo.pages.home;
    if (activeView === "solution-detail" && activeSolutionId) {
      var activeSol = loc.solutions.items.find(function (x) {
        return x.id === activeSolutionId;
      });
      if (activeSol) {
        document.title = activeSol.title + " | " + site.brandName;
        var md = document.querySelector('meta[name="description"]');
        if (md) md.setAttribute("content", activeSol.summary);
      }
    } else if (seoPage) {
      document.title = seoPage.title;
      var metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute("content", seoPage.description);
    }

    renderChrome(loc);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = getPath(loc, el.getAttribute("data-i18n"));
      if (v) el.textContent = v;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var v = getPath(loc, el.getAttribute("data-i18n-placeholder"));
      if (v) el.setAttribute("placeholder", v);
    });

    renderHome(loc);
    renderAbout(loc);
    renderSolutions(loc);
    if (activeView === "solution-detail") renderSolutionDetail(loc);
    renderContact(loc);
    setupContactInteractions();
    applyNeraWordmarks();
    initScrollReveal();
  }

  window.addEventListener("hashchange", function () {
    syncActiveViewFromHash(true);
  });

  syncActiveViewFromHash(false);
})();
