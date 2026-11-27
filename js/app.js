/**
 * NERA Technical Solutions — Single-File Corporate Multi-View Application
 * All 5 corporate views (Home, About, Solutions, Industries, Contact/RFQ)
 * live cleanly inside index.html with hash routing, EN/AR RTL localization,
 * and interactive 3D animations.
 */
(function () {
  "use strict";

  var data = window.NERA_CONTENT;
  if (!data || !data.locales) return;

  var site = data.site;
  var enabledLocales = site.enabledLocales || ["en", "ar"];
  var VALID_VIEWS = ["home", "about", "solutions", "industries", "contact"];
  var base = document.body.getAttribute("data-base") || "";
  var activeLocale = resolveInitialLocale();
  var activeView = "home";
  var activeAnchor = "";
  var activeRouteParams = {};
  var activeSolutionFilter = "all";
  var activeFormMode = "inquiry";
  var formLoadedAt = Date.now();
  var contactFormBound = false;

  var ICONS = {
    "medical-equipment":
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M7 10h2.5l1.5-3 2 6 1.5-3H17"/><path d="M8 20h8"/><path d="M12 16v4"/></svg>',
    "medical-instruments":
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3v6a4 4 0 0 0 8 0V3"/><path d="M10 13v3a4 4 0 0 0 8 0v-2"/><circle cx="18" cy="12" r="2"/><path d="M4 3h4"/><path d="M12 3h4"/></svg>',
    "water-treatment":
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.2C12 3.2 6.5 9.6 6.5 14a5.5 5.5 0 0 0 11 0C17.5 9.6 12 3.2 12 3.2Z"/><path d="M9.5 15.2a2.8 2.8 0 0 0 3.2 1.8"/><path d="M3 21h18"/></svg>',
    "alternative-power":
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 4.5 13H11l-1 9 8.5-11H12l1-9Z"/></svg>',
    "analytical-testing":
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6"/><path d="M10 3v5.2L5.3 17a2.5 2.5 0 0 0 2.2 3.7h9a2.5 2.5 0 0 0 2.2-3.7L14 8.2V3"/><path d="M7.5 14.5h9"/></svg>',
    healthcare:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M9.5 11h5"/><path d="M12 8.5v5"/></svg>',
    manufacturing:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 20h20"/><path d="M4 20V9l6 4V9l6 4V5h4v15"/><path d="M9 17h1"/><path d="M14 17h1"/></svg>',
    "water-utilities":
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M2 17c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M12 3s3.5 3.8 3.5 6a3.5 3.5 0 0 1-7 0C8.5 6.8 12 3 12 3Z"/></svg>',
    "energy-petroleum":
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v4"/><path d="m4.9 4.9 2.8 2.8"/><path d="M2 12h4"/><path d="M18 12h4"/><path d="m16.3 7.7 2.8-2.8"/><circle cx="12" cy="12" r="4"/><path d="M8 21h8"/><path d="M12 16v5"/></svg>',
    "development-infrastructure":
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 21v-6h6v6"/><path d="M9 10h.01"/><path d="M15 10h.01"/></svg>',
    arrow:
      '<svg class="icon-arrow" width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 10h11"/><path d="m11 5.5 4.5 4.5L11 14.5"/></svg>',
    check:
      '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 10.5 8 14.5 16 6.5"/></svg>'
  };

  function isEnabledLocale(code) {
    return enabledLocales.indexOf(code) !== -1 && Boolean(data.locales[code]);
  }

  function resolveInitialLocale() {
    var params = new URLSearchParams(window.location.search);
    var q = params.get("lang");
    if (q && isEnabledLocale(q)) {
      try {
        window.localStorage.setItem("nera_locale", q);
      } catch (_) {}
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
    if (!raw) {
      return { view: "home", anchor: "", params: {} };
    }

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
      var usp = new URLSearchParams(queryPart);
      usp.forEach(function (v, k) {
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
    try {
      window.localStorage.setItem("nera_locale", code);
    } catch (_) {}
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
  function renderChrome(loc) {
    var headerHost = document.getElementById("site-chrome-header");
    var footerHost = document.getElementById("site-chrome-footer");
    var nav = loc.common.nav;

    if (headerHost) {
      var navItems = [
        { id: "home", label: nav.home, href: routeHref("home") },
        { id: "about", label: nav.about, href: routeHref("about") },
        { id: "solutions", label: nav.solutions, href: routeHref("solutions") },
        { id: "industries", label: nav.industries, href: routeHref("industries") },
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
        esc(base + "assets/nera-logo-horizontal.svg") +
        '" alt="' +
        esc(loc.seo.logoAlt) +
        '" width="184" height="40">' +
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
            var activeCls = item.id === activeView ? " is-active" : "";
            var ariaCur = item.id === activeView ? ' aria-current="page"' : "";
            return (
              '<a class="nav-link' +
              activeCls +
              '" href="' +
              esc(item.href) +
              '"' +
              ariaCur +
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
        "</header>";

      bindLangButtons(headerHost);
      setupMobileNav();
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
        '" width="166" height="36">' +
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
        esc(routeHref("industries")) +
        '">' +
        esc(nav.industries) +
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
  }

  /* ========================================================================
     View Renderers (all 5 views inside index.html)
     ======================================================================== */
  function renderHome(loc) {
    var h = loc.home;

    var heroList = document.getElementById("hero-domain-list");
    if (heroList) {
      heroList.innerHTML = loc.solutions.items
        .map(function (s) {
          return (
            '<li><a class="hero-domain-link" href="' +
            esc(routeHref("solutions", s.id)) +
            '" title="' +
            esc(s.title) +
            '">' +
            '<span class="hero-domain-top">' +
            '<span class="hero-domain-icon">' +
            (ICONS[s.icon] || ICONS["analytical-testing"]) +
            "</span>" +
            ICONS.arrow +
            "</span>" +
            "<span>" +
            esc(s.shortTitle || s.title) +
            "</span>" +
            "</a></li>"
          );
        })
        .join("");
    }

    var strip = document.getElementById("capability-strip");
    if (strip) {
      strip.innerHTML = h.stripItems
        .map(function (item) {
          return (
            '<div class="capability-cell">' +
            '<span class="capability-tag">' +
            esc(item.tag) +
            "</span>" +
            '<h2 class="capability-title">' +
            esc(item.title) +
            "</h2>" +
            '<p class="capability-text">' +
            esc(item.text) +
            "</p>" +
            "</div>"
          );
        })
        .join("");
    }

    var pillars = document.getElementById("home-about-pillars");
    if (pillars) {
      pillars.innerHTML = h.aboutPillars
        .map(function (p) {
          return (
            '<div class="pillar-card"><h3>' +
            esc(p.title) +
            "</h3><p>" +
            esc(p.text) +
            "</p></div>"
          );
        })
        .join("");
    }

    var solGrid = document.getElementById("home-solutions-grid");
    if (solGrid) {
      solGrid.innerHTML = loc.solutions.items
        .map(function (s) {
          return (
            '<article class="solution-card">' +
            '<div class="icon-box">' +
            (ICONS[s.icon] || ICONS["analytical-testing"]) +
            "</div>" +
            "<h3>" +
            esc(s.title) +
            "</h3>" +
            "<p>" +
            esc(s.summary) +
            "</p>" +
            '<a class="inline-link" href="' +
            esc(routeHref("solutions", s.id)) +
            '"><span>' +
            esc(loc.common.learnMore) +
            "</span>" +
            ICONS.arrow +
            "</a>" +
            "</article>"
          );
        })
        .join("");
    }

    var indGrid = document.getElementById("home-industries-grid");
    if (indGrid) {
      indGrid.classList.remove("has-active");
      indGrid.innerHTML = loc.industries.items
        .map(function (ind, idx) {
          var num = String(idx + 1).padStart(2, "0");
          var iconSvg = ICONS[ind.icon] || ICONS.manufacturing;
          var extras = (ind.challenges || [])
            .map(function (c) {
              return "<li>" + ICONS.check + "<span>" + esc(c) + "</span></li>";
            })
            .join("");

          return (
            '<article class="industry-mini-card" tabindex="0">' +
            '<div class="industry-card-content">' +
            '<div class="industry-card-top">' +
            '<div class="icon-box">' +
            iconSvg +
            "</div>" +
            '<span class="industry-card-num">' +
            num +
            "</span>" +
            "</div>" +
            "<h3>" +
            esc(ind.title) +
            "</h3>" +
            "<p>" +
            esc(ind.summary) +
            "</p>" +
            '<ul class="industry-card-extras">' +
            extras +
            "</ul>" +
            '<div class="industry-card-actions">' +
            '<a class="inline-link" href="' +
            esc(routeHref("industries", ind.id)) +
            '"><span>' +
            esc(loc.common.learnMore) +
            "</span>" +
            ICONS.arrow +
            "</a>" +
            '<a class="btn btn-green btn-sm industry-card-rfq" href="' +
            esc(routeHref("contact", null, { mode: "rfq", industry: ind.id })) +
            '"><span>' +
            esc(loc.common.requestQuote) +
            "</span>" +
            ICONS.arrow +
            "</a>" +
            "</div>" +
            "</div>" +
            '<div class="industry-card-visual" aria-hidden="true">' +
            iconSvg +
            "</div>" +
            "</article>"
          );
        })
        .join("");

      setupIndustriesHoverShowcase(indGrid);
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

  function setupIndustriesHoverShowcase(grid) {
    if (!grid) return;
    var cards = Array.prototype.slice.call(grid.querySelectorAll(".industry-mini-card"));

    function activate(card) {
      grid.classList.add("has-active");
      cards.forEach(function (c) {
        c.classList.toggle("is-expanded", c === card);
      });
    }

    function resetAll() {
      if (grid._hoverTimer) {
        window.clearTimeout(grid._hoverTimer);
        grid._hoverTimer = null;
      }
      grid.classList.remove("has-active");
      grid.querySelectorAll(".industry-mini-card").forEach(function (c) {
        c.classList.remove("is-expanded");
      });
    }

    cards.forEach(function (card) {
      card.addEventListener("mouseenter", function () {
        if (grid._hoverTimer) window.clearTimeout(grid._hoverTimer);
        grid._hoverTimer = window.setTimeout(function () {
          activate(card);
        }, 90);
      });
      card.addEventListener("focus", function () {
        activate(card);
      });
    });

    if (!grid.dataset.showcaseBound) {
      grid.dataset.showcaseBound = "1";
      grid.addEventListener("mouseleave", resetAll);
      grid.addEventListener("focusout", function (e) {
        if (!grid.contains(e.relatedTarget)) {
          resetAll();
        }
      });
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

    var stepsGrid = document.getElementById("about-process-grid");
    if (stepsGrid) {
      stepsGrid.innerHTML = a.steps
        .map(function (st) {
          return (
            '<article class="process-step">' +
            '<div class="process-num">' +
            esc(st.num) +
            "</div>" +
            "<h3>" +
            esc(st.title) +
            "</h3>" +
            "<p>" +
            esc(st.text) +
            "</p>" +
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
          init3DTiltCards();
        });
      });
    }

    var list = document.getElementById("solutions-detail-list");
    if (list) {
      list.innerHTML = s.items
        .map(function (item) {
          var isHidden = activeSolutionFilter !== "all" && activeSolutionFilter !== item.id;
          var rfqHref = routeHref("contact", null, { mode: "rfq", solution: item.id });
          var scopeItems = item.scope
            .map(function (line) {
              return "<li>" + ICONS.check + "<span>" + esc(line) + "</span></li>";
            })
            .join("");
          var sectorTags = item.sectors
            .map(function (sec) {
              return '<span class="sector-tag">' + esc(sec) + "</span>";
            })
            .join("");

          return (
            '<article class="solution-detail-card" id="sol-' +
            esc(item.id) +
            '"' +
            (isHidden ? " hidden" : "") +
            ">" +
            "<div>" +
            '<div class="solution-detail-head">' +
            '<div class="icon-box">' +
            (ICONS[item.icon] || ICONS["analytical-testing"]) +
            "</div>" +
            "<h2>" +
            esc(item.title) +
            "</h2>" +
            "</div>" +
            '<p class="solution-detail-desc">' +
            esc(item.description) +
            "</p>" +
            '<div class="tag-row">' +
            sectorTags +
            "</div>" +
            '<a class="btn btn-green btn-sm" href="' +
            esc(rfqHref) +
            '"><span>' +
            esc(loc.common.inquireNow) +
            "</span>" +
            ICONS.arrow +
            "</a>" +
            "</div>" +
            '<div class="scope-panel">' +
            "<h3>" +
            esc(s.scopeHeading) +
            "</h3>" +
            '<ul class="check-list">' +
            scopeItems +
            "</ul>" +
            "</div>" +
            "</article>"
          );
        })
        .join("");
    }
  }

  function renderIndustries(loc) {
    var ind = loc.industries;
    var solutionMap = {};
    loc.solutions.items.forEach(function (s) {
      solutionMap[s.id] = s.shortTitle || s.title;
    });

    var grid = document.getElementById("industries-full-grid");
    if (grid) {
      grid.innerHTML = ind.items
        .map(function (item) {
          var challenges = item.challenges
            .map(function (c) {
              return "<li>" + ICONS.check + "<span>" + esc(c) + "</span></li>";
            })
            .join("");

          var related = item.solutions
            .map(function (sid) {
              return (
                '<a class="related-pill" href="' +
                esc(routeHref("solutions", sid)) +
                '">' +
                esc(solutionMap[sid] || sid) +
                "</a>"
              );
            })
            .join("");

          var rfqHref = routeHref("contact", null, { mode: "rfq", industry: item.id });

          return (
            '<article class="industry-full-card" id="ind-' +
            esc(item.id) +
            '">' +
            '<div class="industry-full-head">' +
            '<div class="icon-box icon-box--green">' +
            (ICONS[item.icon] || ICONS.manufacturing) +
            "</div>" +
            "<h2>" +
            esc(item.title) +
            "</h2>" +
            "</div>" +
            '<p class="industry-full-summary">' +
            esc(item.summary) +
            "</p>" +
            '<ul class="check-list" style="margin-bottom:1.35rem">' +
            challenges +
            "</ul>" +
            '<div class="industry-related">' +
            '<div><span class="channel-label" style="margin-bottom:0.4rem">' +
            esc(ind.relatedLabel) +
            '</span><div class="related-pills">' +
            related +
            "</div></div>" +
            '<a class="btn btn-outline-blue btn-sm" href="' +
            esc(rfqHref) +
            '"><span>' +
            esc(ind.ctaLabel) +
            "</span>" +
            ICONS.arrow +
            "</a>" +
            "</div>" +
            "</article>"
          );
        })
        .join("");
    }
  }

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
            String(idx + 1) +
            "</span><span>" +
            esc(txt) +
            "</span></li>"
          );
        })
        .join("");
    }

    populateSelect(
      "field-inquiry-type",
      c.form.inquiryTypeDefault,
      loc.solutions.items
        .map(function (s) {
          return { value: s.id, label: s.title };
        })
        .concat([
          { value: "partnership", label: c.form.inquiryPartnership },
          { value: "general", label: c.form.inquiryGeneral }
        ])
    );

    populateSelect(
      "field-industry",
      c.form.industryDefault,
      loc.industries.items.map(function (ind) {
        return { value: ind.id, label: ind.title };
      })
    );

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
    if (activeRouteParams.industry) {
      var indEl = document.getElementById("field-industry");
      if (indEl) indEl.value = activeRouteParams.industry;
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
      "field-inquiry-type",
      "field-industry",
      "field-solution",
      "field-application",
      "field-location",
      "field-attachment",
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
      var phoneVal = val("field-phone");
      var msgVal = val("field-message");
      var consentEl = document.getElementById("field-consent");

      if (!nameVal) { setFieldError("field-name", v.nameRequired); hasErr = true; }
      if (!orgVal) { setFieldError("field-org", v.organizationRequired); hasErr = true; }
      if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailVal)) {
        setFieldError("field-email", v.emailRequired);
        hasErr = true;
      }

      var topicSummary = "";
      var extraBody = "";

      if (activeFormMode === "inquiry") {
        var typeEl = document.getElementById("field-inquiry-type");
        if (!typeEl || !typeEl.value) {
          setFieldError("field-inquiry-type", v.inquiryTypeRequired);
          hasErr = true;
        } else {
          topicSummary = typeEl.options[typeEl.selectedIndex].text;
        }
      } else {
        var indEl = document.getElementById("field-industry");
        var solEl = document.getElementById("field-solution");
        var appVal = val("field-application");
        var locVal = val("field-location");
        var fileEl = document.getElementById("field-attachment");

        if (!indEl || !indEl.value) { setFieldError("field-industry", v.industryRequired); hasErr = true; }
        if (!solEl || !solEl.value) { setFieldError("field-solution", v.solutionRequired); hasErr = true; }
        if (!appVal) { setFieldError("field-application", v.applicationRequired); hasErr = true; }
        if (!locVal) { setFieldError("field-location", v.locationRequired); hasErr = true; }

        if (fileEl && fileEl.files && fileEl.files.length > 0) {
          var file = fileEl.files[0];
          var ext = "." + (file.name.split(".").pop() || "").toLowerCase();
          var allowed = site.form.allowedExtensions || [".pdf"];
          var maxBytes = (site.form.maxFileSizeMb || 10) * 1024 * 1024;
          if (allowed.indexOf(ext) === -1) {
            setFieldError("field-attachment", v.fileInvalidType);
            hasErr = true;
          } else if (file.size > maxBytes) {
            setFieldError("field-attachment", v.fileTooLarge);
            hasErr = true;
          }
        }

        if (solEl && solEl.value) {
          topicSummary = "RFQ: " + solEl.options[solEl.selectedIndex].text;
          extraBody =
            "\nIndustry: " +
            (indEl && indEl.value ? indEl.options[indEl.selectedIndex].text : "") +
            "\nSolution: " +
            solEl.options[solEl.selectedIndex].text +
            "\nApplication: " +
            appVal +
            "\nLocation: " +
            locVal;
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
            (phoneVal ? "\nPhone: " + phoneVal : "") +
            extraBody +
            "\n\nDetails:\n" +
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
     Shared UI Utilities (Mobile Nav, Privacy Modal)
     ======================================================================== */
  function setupMobileNav() {
    var toggle = document.getElementById("menu-toggle");
    var navGroup = document.getElementById("header-nav-group");
    if (!toggle || !navGroup) return;

    toggle.addEventListener("click", function () {
      var open = navGroup.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    navGroup.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navGroup.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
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
    }
  });

  /* ========================================================================
     3D Visual Engine (Canvas Wireframe Geometry, 3D Card Tilt & Scroll Reveal)
     ======================================================================== */
  var prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var active3DCleanup = null;

  function initHero3DCanvas() {
    if (prefersReducedMotion) return;

    // Clean up any previous view's canvas loop
    if (active3DCleanup) {
      active3DCleanup();
      active3DCleanup = null;
    }

    var activeSection = document.querySelector('.page-view[data-view="' + activeView + '"]');
    if (!activeSection) return;
    var host = activeSection.querySelector(".hero-corporate, .page-banner");
    if (!host) return;

    var oldCanvas = host.querySelector(".hero-3d-canvas");
    if (oldCanvas) oldCanvas.remove();

    var canvas = document.createElement("canvas");
    canvas.className = "hero-3d-canvas";
    canvas.setAttribute("aria-hidden", "true");
    host.insertBefore(canvas, host.firstChild);

    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var phi = (1 + Math.sqrt(5)) / 2;
    var rawVerts = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
    ];
    var verts = rawVerts.map(function (v) {
      var len = Math.hypot(v[0], v[1], v[2]);
      return { x: v[0] / len, y: v[1] / len, z: v[2] / len };
    });

    var edges = [];
    for (var i = 0; i < verts.length; i++) {
      for (var j = i + 1; j < verts.length; j++) {
        var dist = Math.hypot(
          verts[i].x - verts[j].x,
          verts[i].y - verts[j].y,
          verts[i].z - verts[j].z
        );
        if (dist < 1.15) edges.push([i, j]);
      }
    }

    var coreVerts = [
      { x: 0.55, y: 0, z: 0 }, { x: -0.55, y: 0, z: 0 },
      { x: 0, y: 0.55, z: 0 }, { x: 0, y: -0.55, z: 0 },
      { x: 0, y: 0, z: 0.55 }, { x: 0, y: 0, z: -0.55 }
    ];
    var coreEdges = [
      [0, 2], [0, 3], [0, 4], [0, 5],
      [1, 2], [1, 3], [1, 4], [1, 5],
      [2, 4], [4, 3], [3, 5], [5, 2]
    ];

    var particles = [];
    for (var p = 0; p < 28; p++) {
      particles.push({
        theta: (p / 28) * Math.PI * 2,
        elev: ((p % 7) - 3) * 0.28,
        rad: 1.25 + (p % 4) * 0.24,
        speed: 0.002 + (p % 5) * 0.00055,
        green: p % 2 === 0
      });
    }

    var width = 0;
    var height = 0;
    var mouseX = 0;
    var mouseY = 0;
    var smoothX = 0;
    var smoothY = 0;
    var rotY = 0;
    var rotX = 0.28;
    var rafId = null;

    function resize() {
      var rect = host.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function rotatePoint(pt, ax, ay) {
      var cosY = Math.cos(ay);
      var sinY = Math.sin(ay);
      var x1 = pt.x * cosY - pt.z * sinY;
      var z1 = pt.x * sinY + pt.z * cosY;
      var cosX = Math.cos(ax);
      var sinX = Math.sin(ax);
      var y2 = pt.y * cosX - z1 * sinX;
      var z2 = pt.y * sinX + z1 * cosX;
      return { x: x1, y: y2, z: z2 };
    }

    function project(pt, cx, cy, scale) {
      var fov = 3.4;
      var perspective = fov / (fov + pt.z);
      return {
        x: cx + pt.x * scale * perspective,
        y: cy + pt.y * scale * perspective,
        z: pt.z,
        s: perspective
      };
    }

    function drawFrame() {
      if (document.hidden || !width || !height) {
        rafId = window.requestAnimationFrame(drawFrame);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      smoothX += (mouseX - smoothX) * 0.05;
      smoothY += (mouseY - smoothY) * 0.05;
      rotY += 0.0038;

      var isRtl = document.documentElement.dir === "rtl";
      var isHome = host.classList.contains("hero-corporate");
      var cx = isRtl ? width * 0.16 : width * 0.84;
      var cy = isHome ? height * 0.34 : height * 0.52;
      var scale = Math.min(width * 0.17, isHome ? 155 : 108);
      if (width < 760) {
        cx = isRtl ? width * 0.18 : width * 0.82;
        scale = Math.min(width * 0.24, 92);
      }

      var ax = rotX + smoothY * 0.38;
      var ay = rotY + smoothX * 0.45;

      var projOuter = verts.map(function (v) {
        return project(rotatePoint(v, ax, ay), cx, cy, scale);
      });

      for (var e = 0; e < edges.length; e++) {
        var a = projOuter[edges[e][0]];
        var b = projOuter[edges[e][1]];
        var depth = Math.max(0, Math.min(1, (1.4 - (a.z + b.z) * 0.5) / 2.4));
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle =
          e % 3 === 0
            ? "rgba(94, 234, 212," + (0.09 + depth * 0.28).toFixed(3) + ")"
            : "rgba(155, 196, 226," + (0.07 + depth * 0.22).toFixed(3) + ")";
        ctx.lineWidth = 0.7 + depth * 0.9;
        ctx.stroke();
      }

      var projCore = coreVerts.map(function (v) {
        return project(rotatePoint(v, -ax * 1.15, -ay * 1.45), cx, cy, scale);
      });

      for (var ce = 0; ce < coreEdges.length; ce++) {
        var ca = projCore[coreEdges[ce][0]];
        var cb = projCore[coreEdges[ce][1]];
        ctx.beginPath();
        ctx.moveTo(ca.x, ca.y);
        ctx.lineTo(cb.x, cb.y);
        ctx.strokeStyle = "rgba(31, 165, 117, 0.42)";
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }

      for (var k = 0; k < projOuter.length; k++) {
        var pt = projOuter[k];
        var dAlpha = Math.max(0.18, Math.min(0.88, (1.3 - pt.z) * 0.42));
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 1.8 * pt.s + 0.8, 0, Math.PI * 2);
        ctx.fillStyle =
          k % 2 === 0
            ? "rgba(110, 231, 183," + dAlpha.toFixed(3) + ")"
            : "rgba(219, 236, 248," + dAlpha.toFixed(3) + ")";
        ctx.fill();
      }

      for (var n = 0; n < particles.length; n++) {
        var par = particles[n];
        par.theta += par.speed;
        var px = Math.cos(par.theta) * par.rad;
        var pz = Math.sin(par.theta) * par.rad;
        var py = Math.sin(par.theta * 1.4 + par.elev) * 0.55;
        var rp = rotatePoint({ x: px, y: py, z: pz }, ax * 0.65, ay * 0.35);
        var pp = project(rp, cx, cy, scale);
        var alpha = Math.max(0.08, Math.min(0.65, (1.5 - rp.z) * 0.25));
        ctx.beginPath();
        ctx.arc(pp.x, pp.y, 1.3 * pp.s + 0.5, 0, Math.PI * 2);
        ctx.fillStyle = par.green
          ? "rgba(94, 234, 212," + alpha.toFixed(3) + ")"
          : "rgba(180, 214, 238," + alpha.toFixed(3) + ")";
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(drawFrame);
    }

    function onMouseMove(e) {
      var rect = host.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      mouseY = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    }

    resize();
    window.addEventListener("resize", resize);
    host.addEventListener("mousemove", onMouseMove);
    rafId = window.requestAnimationFrame(drawFrame);

    active3DCleanup = function () {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      host.removeEventListener("mousemove", onMouseMove);
      if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
    };
  }

  function init3DTiltCards() {
    if (prefersReducedMotion) return;
    if (window.matchMedia && !window.matchMedia("(hover: hover)").matches) return;

    var activeSection = document.querySelector('.page-view[data-view="' + activeView + '"]');
    if (!activeSection) return;

    var selector = [
      ".hero-domain-link",
      ".solution-card",
      ".why-card",
      ".mv-card",
      ".process-step",
      ".pillar-card",
      ".solution-detail-card",
      ".industry-full-card",
      ".profile-card"
    ].join(",");

    activeSection.querySelectorAll(selector).forEach(function (card) {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = "1";
      card.classList.add("tilt-3d");

      var isLarge =
        card.classList.contains("solution-detail-card") ||
        card.classList.contains("industry-full-card");
      var maxTilt = isLarge ? 3.5 : 7.5;

      card.addEventListener("mouseenter", function () {
        card.classList.add("is-tilting");
        card.style.setProperty("--glare-o", "1");
      });

      card.addEventListener("mousemove", function (e) {
        var rect = card.getBoundingClientRect();
        var x = e.clientX - rect.left;
        var y = e.clientY - rect.top;
        var px = x / Math.max(1, rect.width) - 0.5;
        var py = y / Math.max(1, rect.height) - 0.5;
        var rotY = px * maxTilt * 2;
        var rotX = -py * maxTilt * 2;

        card.style.setProperty("--glare-x", x.toFixed(1) + "px");
        card.style.setProperty("--glare-y", y.toFixed(1) + "px");
        card.style.transform =
          "perspective(950px) rotateX(" +
          rotX.toFixed(2) +
          "deg) rotateY(" +
          rotY.toFixed(2) +
          "deg) translate3d(0, -4px, 0)";
      });

      card.addEventListener("mouseleave", function () {
        card.classList.remove("is-tilting");
        card.style.setProperty("--glare-o", "0");
        card.style.transform = "";
      });
    });
  }

  function init3DScrollReveal() {
    if (prefersReducedMotion) return;

    var activeSection = document.querySelector('.page-view[data-view="' + activeView + '"]');
    if (!activeSection) return;

    var revealSelector = [
      ".capability-cell",
      ".solution-card",
      ".industry-mini-card",
      ".why-card",
      ".pillar-card",
      ".mv-card",
      ".process-step",
      ".solution-detail-card",
      ".industry-full-card",
      ".cta-banner",
      ".panel-card",
      ".profile-card"
    ].join(",");

    var nodes = Array.prototype.slice.call(activeSection.querySelectorAll(revealSelector));
    if (!nodes.length || !("IntersectionObserver" in window)) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
    );

    nodes.forEach(function (el, idx) {
      el.classList.remove("is-visible");
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.94) {
        el.classList.add("reveal-3d", "is-visible");
      } else {
        el.style.setProperty("--reveal-delay", ((idx % 4) * 65) + "ms");
        el.classList.add("reveal-3d");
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

    if (activeView === "solutions" && activeAnchor) {
      activeSolutionFilter = "all";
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
      if (activeAnchor) {
        var prefix = activeView === "solutions" ? "sol-" : activeView === "industries" ? "ind-" : "";
        var targetEl =
          document.getElementById(prefix + activeAnchor) || document.getElementById(activeAnchor);
        if (targetEl) {
          window.setTimeout(function () {
            targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 50);
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  function renderAll() {
    var loc = data.locales[activeLocale];
    if (!loc) return;

    document.documentElement.lang = loc.code;
    document.documentElement.dir = loc.dir;

    var seoPage = (loc.seo.pages && loc.seo.pages[activeView]) || loc.seo.pages.home;
    if (seoPage) {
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
    renderIndustries(loc);
    renderContact(loc);
    setupContactInteractions();

    initHero3DCanvas();
    init3DTiltCards();
    init3DScrollReveal();
  }

  window.addEventListener("hashchange", function () {
    syncActiveViewFromHash(true);
  });

  syncActiveViewFromHash(false);
  if (activeAnchor) {
    var pref = activeView === "solutions" ? "sol-" : activeView === "industries" ? "ind-" : "";
    var initialTarget =
      document.getElementById(pref + activeAnchor) || document.getElementById(activeAnchor);
    if (initialTarget) {
      window.setTimeout(function () {
        initialTarget.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
    }
  }
})();
