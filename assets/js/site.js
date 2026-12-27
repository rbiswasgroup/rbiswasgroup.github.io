/* ==========================================================================
   COSMOS (Rajib Biswas Group) — shared behaviour
   - Header, footer and theme toggle on every page
   - Renderers for data in /data/*.js (activated by data-render="...")
   You should not need to edit this file to update content.
   ========================================================================== */
(function () {
  "use strict";

  var SITE = {
    name: "COSMOS",
    expansion: "Computational Spectroscopy and Molecular Simulation",
    group: "Rajib Biswas Group, IIT Tirupati",
    short: "COSMOS",
    sub: "Computational Spectroscopy and Molecular Simulation",
    nav: [
      ["research.html", "Research"],
      ["people.html", "People"],
      ["publications.html", "Publications"],
      ["resources.html", "Software & Books"],
      ["news.html", "News"],
      ["gallery.html", "Gallery"],
      ["join.html", "Join us"],
      ["contact.html", "Contact"]
    ],
    email: ["rajib", "iittp.ac.in"],
    phone: "+91 877 250 3107"
  };

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  /* ---------- spam-protected email links ----------
     No complete address is ever written into the page. Each link carries an
     encoded token (reversed, then base64) and the real mailto: address is
     assembled only when a person clicks or presses Enter on the link. */
  function mailText(parts) { return parts ? parts[0] + "[at]" + parts[1] : ""; }
  function mailToken(parts) { return btoa((parts[0] + "|" + parts[1]).split("").reverse().join("")); }
  function mailLink(parts, label) {
    if (!parts) return "";
    return '<a href="#" class="js-mail" data-m="' + mailToken(parts) + '" aria-label="Email ' + esc(mailText(parts)) + '">' + (label ? esc(label) : esc(mailText(parts))) + "</a>";
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a.js-mail");
    if (!a) return;
    e.preventDefault();
    var p = atob(a.getAttribute("data-m")).split("").reverse().join("").split("|");
    window.location.href = "mai" + "lto:" + p[0] + String.fromCharCode(64) + p[1];
  });
  function initials(name) {
    return name.replace(/^(Dr\.|Prof\.)\s+/, "").split(/\s+/).filter(function (w) { return /^[A-Z]/.test(w) && w.length > 2; })
      .slice(0, 2).map(function (w) { return w[0]; }).join("") || name[0];
  }
  function ext(url) { return /^https?:/.test(url) ? ' target="_blank" rel="noopener"' : ""; }

  var ICON = {
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3 5 3-1.5-8"/></svg>',
    paper: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h8M9 17h8"/></svg>',
    grant: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 21h18M5 21V10M19 21V10M9.5 21V10M14.5 21V10M2 10l10-7 10 7z"/></svg>',
    people: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/></svg>',
    milestone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M5 22V3M5 4h12l-2 4 2 4H5"/></svg>',
    software: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/></svg>',
    talk: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4M8 22h8"/></svg>'
  };
  var KIND = { award: "Award", paper: "Paper", grant: "Funding", people: "People", milestone: "Milestone", software: "Software", talk: "Talk" };
  var AREA_LABEL = { spectroscopy: "Spectroscopy", batteries: "Batteries", metalloproteins: "Metalloproteins", peptides: "Peptides", desalination: "Desalination", interfaces: "Interfaces", ai: "Machine learning", theory: "Statistical mechanics" };

  function themed(base, alt, cls, w, h) {
    var a = ' alt="' + alt + '" width="' + w + '" height="' + h + '" decoding="async"';
    return '<img class="' + cls + ' only-light" src="' + base + '-light.svg"' + a + '>' +
           '<img class="' + cls + ' only-dark" src="' + base + '-dark.svg" alt="" aria-hidden="true" width="' + w + '" height="' + h + '" decoding="async">';
  }
  var LOGO = themed("assets/logo/cosmos-emblem", "COSMOS emblem", "brand-mark", 992, 1248);

  /* ---------- theme ---------- */
  function currentTheme() { return document.documentElement.getAttribute("data-theme") || "light"; }
  function setTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem("theme", t); } catch (e) { /* storage unavailable */ }
    var b = $(".theme-toggle");
    if (b) b.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
    document.dispatchEvent(new CustomEvent("themechange"));
  }

  /* ---------- header / footer ---------- */
  function header() {
    var here = (location.pathname.split("/").pop() || "index.html");
    var links = SITE.nav.map(function (n) {
      return '<a href="' + n[0] + '"' + (n[0] === here ? ' aria-current="page"' : "") + ">" + n[1] + "</a>";
    }).join("");
    var el = document.createElement("header");
    el.className = "site-header";
    el.innerHTML =
      '<div class="wrap">' +
      '<a class="brand" href="index.html" aria-label="' + SITE.name + ', home">' + LOGO +
      '<span class="brand-text"><span class="brand-name">' + SITE.short + '</span><span class="brand-sub">' + SITE.sub + "</span></span></a>" +
      '<nav class="nav" id="site-nav" aria-label="Main">' + links + "</nav>" +
      '<button class="icon-btn theme-toggle" type="button" aria-label="Switch theme">' + ICON.moon.replace("<svg", '<svg class="moon"') + ICON.sun.replace("<svg", '<svg class="sun"') + "</button>" +
      '<button class="icon-btn menu-btn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="site-nav">' + ICON.menu + "</button>" +
      "</div>";
    document.body.insertBefore(el, document.body.firstChild);
    var skip = document.createElement("a");
    skip.className = "skip"; skip.href = "#main"; skip.textContent = "Skip to content";
    document.body.insertBefore(skip, el);

    $(".theme-toggle").addEventListener("click", function () { setTheme(currentTheme() === "dark" ? "light" : "dark"); });
    setTheme(currentTheme());
    var mb = $(".menu-btn"), nav = $("#site-nav");
    mb.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      mb.setAttribute("aria-expanded", open);
      mb.innerHTML = open ? ICON.close : ICON.menu;
      mb.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
  }

  function footer() {
    var el = document.createElement("footer");
    el.className = "site-footer";
    var y = new Date().getFullYear();
    el.innerHTML =
      '<div class="wrap"><div class="footer-grid">' +
      '<div><h2 class="cosmos-derive" aria-label="COSMOS: Computational Spectroscopy and Molecular Simulation">' +
      '<span class="wm" aria-hidden="true"><span class="g1">CO</span><span class="g2">S</span><span class="g1">MO</span><span class="g2">S</span></span>' +
      '<span class="exp" aria-hidden="true"><b class="g1">CO</b>mputational <b class="g2">S</b>pectroscopy and <b class="g1">MO</b>lecular <b class="g2">S</b>imulation</span></h2>' +
      '<p class="footer-exp">' + SITE.group + "</p><address>Department of Chemistry<br>Indian Institute of Technology Tirupati<br>Yerpedu–Venkatagiri Road, Yerpedu<br>Tirupati, Andhra Pradesh 517619, India</address></div>" +
      '<div><h2>Get in touch</h2><ul><li>' + mailLink(SITE.email) + "</li><li>" + SITE.phone + '</li><li><a href="join.html">Open positions</a></li></ul></div>' +
      '<div><h2>Elsewhere</h2><ul>' +
      '<li><a href="https://scholar.google.com/citations?user=JN29Zl0AAAAJ&sortby=pubdate" target="_blank" rel="noopener">Google Scholar</a></li>' +
      '<li><a href="https://orcid.org/0000-0001-9517-9485" target="_blank" rel="noopener">ORCID</a></li>' +
      '<li><a href="https://github.com/rbiswasgroup" target="_blank" rel="noopener">GitHub</a></li>' +
      '<li><a href="https://iittp.ac.in" target="_blank" rel="noopener">IIT Tirupati</a></li></ul></div>' +
      '</div><div class="footer-base"><span>© ' + y + " " + SITE.name + ", " + SITE.group + '</span><a href="#top">Back to top</a></div></div>';
    document.body.appendChild(el);
  }

  /* ---------- news ---------- */
  function newsItem(n, withYear) {
    return "<li>" + '<span class="when">' + (withYear ? n.year : "") + "</span>" +
      "<p>" + (withYear ? '<span class="kind" data-t="' + n.type + '">' + (KIND[n.type] || "") + "</span>" : '<span class="kind" data-t="' + n.type + '">' + (KIND[n.type] || "") + "</span> ") + esc(n.text) +
      (n.link ? ' <a href="' + esc(n.link) + '"' + ext(n.link) + ">Read</a>" : "") + "</p>" +
      (n.logo ? '<span class="news-logo">' + themed(n.logo, "", "nl-img", 1500, 440) + "</span>" : "") + "</li>";
  }
  var R = {};
  R["news-latest"] = function (el) {
    var n = +el.getAttribute("data-count") || 6, skip = el.hasAttribute("data-skip-highlights");
    el.innerHTML = '<ul class="newslist">' + (window.NEWS || []).filter(function (x) { return !(skip && x.highlight); }).slice(0, n).map(function (x) { return newsItem(x, true); }).join("") + "</ul>";
  };
  R["highlights"] = function (el) {
    var n = +el.getAttribute("data-count") || 4;
    var items = (window.NEWS || []).filter(function (x) { return x.highlight; }).slice(0, n);
    el.innerHTML = '<ul class="highlights">' + items.map(function (x) {
      return '<li data-t="' + x.type + '"><span class="glyph" aria-hidden="true">' + (ICON[x.type] || ICON.milestone) + "</span><div>" + (x.logo ? '<span class="news-logo">' + themed(x.logo, "", "nl-img", 1500, 440) + "</span>" : "") + "<p>" + esc(x.text) + '</p><div class="meta">' + x.year + " " + (x.link ? '<a href="' + esc(x.link) + '"' + ext(x.link) + ">Details</a>" : "") + "</div></div></li>";
    }).join("") + "</ul>";
  };
  R["news-archive"] = function (el) {
    var all = window.NEWS || [], active = "all";
    var types = ["all"].concat(Object.keys(KIND).filter(function (k) { return all.some(function (n) { return n.type === k; }); }));
    el.innerHTML = '<div class="toolbar" style="top:4.25rem"><div class="chips" role="group" aria-label="Filter news">' +
      types.map(function (t) { return '<button class="chip" type="button" data-t="' + t + '" aria-pressed="' + (t === "all") + '">' + (t === "all" ? "All" : KIND[t]) + "</button>"; }).join("") +
      '</div></div><div class="out"></div>';
    var out = $(".out", el);
    function draw() {
      var list = all.filter(function (n) { return active === "all" || n.type === active; });
      var years = [];
      list.forEach(function (n) { if (years.indexOf(n.year) < 0) years.push(n.year); });
      out.innerHTML = years.map(function (y) {
        return '<section class="year-group"><h2>' + y + '</h2><ul class="newslist">' +
          list.filter(function (n) { return n.year === y; }).map(function (n) { return newsItem(n, false); }).join("") + "</ul></section>";
      }).join("") || '<p class="empty">Nothing in this category yet.</p>';
    }
    $all(".chip", el).forEach(function (b) {
      b.addEventListener("click", function () {
        active = b.getAttribute("data-t");
        $all(".chip", el).forEach(function (c) { c.setAttribute("aria-pressed", c === b); });
        draw();
      });
    });
    draw();
  };

  /* ---------- publications ---------- */
  function authors(a) {
    var s = esc(a);
    (window.GROUP_AUTHORS || []).forEach(function (g) {
      var e = esc(g);
      s = s.split(e).join(g === "R. Biswas" ? "<b>" + e + "</b>" : "<u>" + e + "</u>");
    });
    return s;
  }
  function pubHTML(p, n) {
    var ref = p.type === "preprint"
      ? "<i>arXiv</i>:" + esc(p.volume)
      : p.status
        ? "<i>" + esc(p.journal) + "</i> (" + esc(p.status) + ")"
        : "<i>" + esc(p.journal) + "</i> " + esc(p.volume) + (p.pages ? ", " + esc(p.pages) : "") + " (" + p.year + ")";
    return '<li class="pub">' + (n != null ? '<span class="n">' + n + "</span>" : "") + "<div>" +
      (p.url ? '<a class="t" href="' + esc(p.url) + '" target="_blank" rel="noopener">' + esc(p.title) + "</a>" : '<span class="t">' + esc(p.title) + "</span>") +
      (p.type === "preprint" ? '<span class="tag">Preprint</span>' : "") +
      '<div class="a">' + authors(p.authors) + '</div><div class="j">' + ref + "</div>" +
      (p.note ? '<span class="note">' + esc(p.note) + "</span>" : "") + "</div></li>";
  }
  R["pubs-recent"] = function (el) {
    var n = +el.getAttribute("data-count") || 4;
    el.innerHTML = '<ol class="pubs pubs-compact">' + (window.PUBLICATIONS || []).slice(0, n).map(function (p) { return pubHTML(p); }).join("") + "</ol>";
  };
  R["pubs-area"] = function (el) {
    var id = el.getAttribute("data-area"), n = +el.getAttribute("data-count") || 4;
    var list = (window.PUBLICATIONS || []).filter(function (p) { return p.areas.indexOf(id) >= 0; }).slice(0, n);
    if (!list.length) { el.remove(); return; }
    el.innerHTML = "<h3>Selected papers</h3><ol class=\"pubs pubs-compact\">" + list.map(function (p) { return pubHTML(p); }).join("") + "</ol>";
  };
  R["pubs-all"] = function (el) {
    var all = window.PUBLICATIONS || [], total = all.length, q = "", area = "all";
    var areas = ["all"].concat(Object.keys(AREA_LABEL).filter(function (k) { return all.some(function (p) { return p.areas.indexOf(k) >= 0; }); }));
    el.innerHTML =
      '<div class="toolbar"><label class="search">' + ICON.search + '<span class="visually-hidden">Search publications</span><input type="search" placeholder="Search title, author or journal" autocomplete="off"></label>' +
      '<div class="chips" role="group" aria-label="Filter by research area">' + areas.map(function (a) {
        return '<button class="chip" type="button" data-a="' + a + '" aria-pressed="' + (a === "all") + '">' + (a === "all" ? "All areas" : AREA_LABEL[a]) + "</button>";
      }).join("") + '</div></div><p class="count" aria-live="polite"></p><div class="out"></div>';
    var out = $(".out", el), count = $(".count", el);
    function draw() {
      var words = q.toLowerCase().split(/\s+/).filter(Boolean);
      var list = all.map(function (p, i) { return { p: p, n: total - i }; }).filter(function (o) {
        var hay = (o.p.title + " " + o.p.authors + " " + o.p.journal + " " + o.p.year).toLowerCase();
        return (area === "all" || o.p.areas.indexOf(area) >= 0) && words.every(function (w) { return hay.indexOf(w) >= 0; });
      });
      count.textContent = list.length === total ? total + " journal articles. Group members are underlined." : "Showing " + list.length + " of " + total + " articles.";
      var html = "", y = null;
      list.forEach(function (o) {
        if (o.p.year !== y) { if (y !== null) html += "</ol>"; y = o.p.year; html += '<h2 class="year-head">' + y + '</h2><ol class="pubs">'; }
        html += pubHTML(o.p, o.n);
      });
      out.innerHTML = list.length ? html + "</ol>" : '<p class="empty">No publications match that search. Try fewer words or another area.</p>';
    }
    $(".search input", el).addEventListener("input", function (e) { q = e.target.value; draw(); });
    $all(".chip", el).forEach(function (b) {
      b.addEventListener("click", function () {
        area = b.getAttribute("data-a");
        $all(".chip", el).forEach(function (c) { c.setAttribute("aria-pressed", c === b); });
        draw();
      });
    });
    draw();
  };
  R["preprints"] = function (el) {
    el.innerHTML = '<ol class="pubs">' + (window.PREPRINTS || []).map(function (p, i, a) { return pubHTML(p, "P" + (a.length - i)); }).join("") + "</ol>";
  };
  R["theses"] = function (el) {
    var T = window.THESES || { phd: [], masters: [] };
    function rows(list) {
      return list.map(function (t) { return '<tr><td class="y">' + t.year + "</td><td><strong>" + esc(t.name) + "</strong><br><i>" + esc(t.title) + '</i></td><td class="muted">' + esc(t.place) + "</td></tr>"; }).join("");
    }
    el.innerHTML = '<h3 class="group-title">Doctoral theses</h3><div class="table-wrap"><table><thead><tr><th>Year</th><th>Author and title</th><th>Institution</th></tr></thead><tbody>' + rows(T.phd) + "</tbody></table></div>" +
      '<h3 class="group-title">Master\'s theses</h3><div class="table-wrap"><table><thead><tr><th>Year</th><th>Author and title</th><th>Institution</th></tr></thead><tbody>' + rows(T.masters) + "</tbody></table></div>";
  };

  /* ---------- research ---------- */
  var ART = {
    zinc: '<svg viewBox="0 0 600 220" role="img" aria-label="Schematic of a zinc ion surrounded by a solvation shell of water molecules"><g fill="none" stroke="var(--rule-strong)" stroke-dasharray="3 5"><circle cx="300" cy="110" r="78"/></g>' +
      (function () { var s = ""; for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3 + .3, x = 300 + 78 * Math.cos(a), y = 110 + 78 * Math.sin(a), b = a + Math.PI; s += '<line x1="300" y1="110" x2="' + x.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="var(--accent)" stroke-opacity=".35" stroke-width="1.5"/><circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="13" fill="var(--accent-2)" fill-opacity=".85"/>' + [-.55, .55].map(function (d) { var hx = x + 20 * Math.cos(a + d), hy = y + 20 * Math.sin(a + d); return '<circle cx="' + hx.toFixed(1) + '" cy="' + hy.toFixed(1) + '" r="7" fill="var(--rule-strong)"/>'; }).join(""); } return s; })() +
      '<circle cx="300" cy="110" r="26" fill="var(--accent)"/><text x="300" y="116" text-anchor="middle" fill="var(--paper)" font-family="var(--serif)" font-size="18">Zn²⁺</text>' +
      '<g fill="var(--muted)" font-family="var(--sans)" font-size="13"><text x="40" y="60">Deep eutectic</text><text x="40" y="78">electrolyte</text><text x="470" y="160">First solvation</text><text x="470" y="178">shell</text></g></svg>',
    layers: '<svg viewBox="0 0 600 220" role="img" aria-label="Schematic of water layers between two surfaces"><rect x="20" y="20" width="18" height="180" fill="var(--rule-strong)"/><rect x="562" y="20" width="18" height="180" fill="var(--rule-strong)"/>' +
      (function () { var s = ""; for (var c = 0; c < 9; c++) for (var r = 0; r < 6; r++) { var x = 70 + c * 58 + (r % 2) * 10, y = 40 + r * 30, near = c === 0 || c === 8, o = near ? 1 : .45; s += '<circle cx="' + x + '" cy="' + y + '" r="7" fill="var(--accent)" fill-opacity="' + o + '"/>'; } return s; })() +
      '<g fill="var(--muted)" font-family="var(--sans)" font-size="13"><text x="46" y="215">Interfacial layer</text><text x="270" y="215">Bulk-like water</text></g></svg>',
    network: '<svg viewBox="0 0 600 220" role="img" aria-label="Schematic of a neural network mapping atomic environments to energies">' +
      (function () {
        var cols = [[60, 5], [220, 6], [380, 6], [530, 1]], s = "", pts = [];
        cols.forEach(function (c) { var ys = []; for (var i = 0; i < c[1]; i++) ys.push(110 + (i - (c[1] - 1) / 2) * 32); pts.push(ys.map(function (y) { return [c[0], y]; })); });
        for (var k = 0; k < pts.length - 1; k++) pts[k].forEach(function (a) { pts[k + 1].forEach(function (b) { s += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="var(--rule-strong)" stroke-width="1"/>'; }); });
        pts.forEach(function (col, k) { col.forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (k === 3 ? 14 : 9) + '" fill="' + (k === 0 ? "var(--accent-2)" : "var(--accent)") + '"/>'; }); });
        return s;
      })() +
      '<g fill="var(--muted)" font-family="var(--sans)" font-size="13"><text x="20" y="210">Atomic environments</text><text x="500" y="150">Energy, forces</text></g></svg>'
  };
  R["research-teaser"] = function (el) {
    el.innerHTML = '<div class="rcards">' + (window.RESEARCH || []).map(function (a) {
      var media = a.image ? '<div class="media">' + themed(a.image, "", "rimg", 1600, 900).replace(/<img /g, '<img loading="lazy" ') + "</div>" : '<div class="media art">' + (ART[a.svg] || "") + "</div>";
      return '<a class="rcard" href="research.html#' + a.id + '">' + media + '<div class="body"><h3>' + esc(a.title) + "</h3><p>" + esc(a.short) + "</p></div></a>";
    }).join("") + "</div>";
  };
  R["research-full"] = function (el) {
    var A = window.RESEARCH || [];
    var toc = '<aside class="toc" aria-label="On this page"><p>On this page</p><ol>' + A.map(function (a) { return '<li><a href="#' + a.id + '">' + esc(a.title) + "</a></li>"; }).join("") +
      '<li><a href="#funding">Funding</a></li><li><a href="#collaborators">Collaborators</a></li></ol></aside>';
    var body = A.map(function (a) {
      var fig = a.image ? "<figure>" + themed(a.image, esc(a.alt), "rimg", 1600, 900).replace(/<img /g, '<img loading="lazy" ') + "</figure>" : (a.svg ? '<figure class="art">' + ART[a.svg] + "</figure>" : "");
      return '<article class="area" id="' + a.id + '"><h2>' + esc(a.title) + "</h2>" + fig + '<div class="prose">' + a.body.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</div>" +
        '<div data-render="pubs-area" data-area="' + a.id + '" data-count="6"></div></article>';
    }).join("");
    el.innerHTML = '<div class="research-layout">' + toc + "<div>" + body + "</div></div>";
    $all('[data-render="pubs-area"]', el).forEach(function (x) { R["pubs-area"](x); });
    // highlight current section in the side nav
    if ("IntersectionObserver" in window) {
      var links = $all(".toc a", el);
      var io = new IntersectionObserver(function (ents) {
        ents.forEach(function (e) {
          if (e.isIntersecting) links.forEach(function (l) { l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id); });
        });
      }, { rootMargin: "-30% 0px -60% 0px" });
      $all(".area, #funding, #collaborators").forEach(function (s) { io.observe(s); });
    }
  };
  R["funding"] = function (el) {
    el.innerHTML = '<dl class="deflist">' + (window.FUNDING || []).map(function (f) {
      return "<dt>" + esc(f.agency) + "<br>" + esc(f.years) + "</dt><dd><strong>" + esc(f.title) + "</strong>" + (f.role ? esc(f.role) : "") + "</dd>";
    }).join("") + "</dl>";
  };
  R["computing"] = function (el) {
    el.innerHTML = '<dl class="deflist">' + (window.COMPUTING || []).map(function (c) { return "<dt>" + esc(c.name) + "</dt><dd>" + esc(c.what) + "</dd>"; }).join("") + "</dl>";
  };
  R["collaborators"] = function (el) {
    el.innerHTML = '<div class="collabs">' + (window.COLLABORATORS || []).map(function (c) {
      return '<a class="collab" href="' + esc(c.url) + '" target="_blank" rel="noopener">' + (c.photo ? '<img src="' + c.photo + '" alt="" loading="lazy">' : '<span class="ini" aria-hidden="true">' + esc(initials(c.name)) + "</span>") + '<div><h4>' + esc(c.name) + "</h4><p>" + esc(c.field) + "<br>" + esc(c.where) + "</p></div></a>";
    }).join("") + "</div>";
  };

  /* ---------- people ---------- */
  function face(m) {
    var ini = '<span aria-hidden="true">' + esc(initials(m.name)) + "</span>";
    return m.photo ? '<img src="' + m.photo + '" alt="Portrait of ' + esc(m.name) + '" loading="lazy" data-ini="' + esc(initials(m.name)) + '">' : ini;
  }
  // If a portrait file is missing, show initials instead of a broken image.
  document.addEventListener("error", function (e) {
    var t = e.target;
    if (t && t.tagName === "IMG" && t.hasAttribute("data-ini")) {
      var sp = document.createElement("span"); sp.setAttribute("aria-hidden", "true"); sp.textContent = t.getAttribute("data-ini");
      t.replaceWith(sp);
    }
  }, true);
  R["pi"] = function (el) {
    var p = window.PI;
    function tl(list) { return '<ol class="timeline">' + list.map(function (x) { return '<li><span class="y">' + esc(x.years) + '</span><span class="w">' + esc(x.what) + (x.where ? "<span>" + esc(x.where) + "</span>" : "") + "</span></li>"; }).join("") + "</ol>"; }
    el.innerHTML = '<div class="pi"><div class="pi-photo"><img src="' + p.photo + '" alt="Portrait of ' + esc(p.name) + '"></div><div>' +
      "<h2>" + esc(p.name) + '</h2><p class="bn" lang="bn">' + esc(p.nameBn) + '</p><p class="roles">' + p.roles.map(esc).join("<br>") + "<br>" + esc(p.institute) + "</p>" +
      '<div class="prose"><p>' + esc(p.bio) + "</p></div>" +
      '<ul class="linkrow"><li>' + mailLink(p.email) + "</li>" + p.links.map(function (l) { return '<li><a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + "</a></li>"; }).join("") + "</ul>" +
      "</div></div>" +
      '<div class="facts"><div><h3>Career</h3>' + tl(p.career) + "</div><div><h3>Education</h3>" + tl(p.education) + "</div><div><h3>Recognition and service</h3>" + tl(p.recognition) + "</div></div>";
  };
  R["members"] = function (el) {
    var M = window.MEMBERS || [];
    var groups = [["phd", "Doctoral researchers"], ["masters", "Master's researchers"], ["postdoc", "Postdoctoral researchers"], ["project", "Project staff"]];
    el.innerHTML = groups.map(function (g) {
      var list = M.filter(function (m) { return m.group === g[0]; });
      if (!list.length && g[0] === "project") return "";
      var cards = list.map(function (m) {
        var links = (m.links || []).map(function (l) { return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + "</a>"; }).join("");
        return '<article class="member"><div class="face">' + face(m) + "</div><h4>" + esc(m.name) + '</h4><p class="topic">' + esc(m.topic) + '</p><p class="bg">' + esc(m.background) + (m.since ? ". Joined " + m.since : "") + "</p>" +
          (m.honours ? '<p class="hon">' + esc(m.honours) + "</p>" : "") + (m.email ? '<p class="uid" title="Add @iittp.ac.in">' + esc(m.email[0]) + "</p>" : "") + (links ? '<div class="links">' + links + "</div>" : "") + "</article>";
      }).join("");
      if (!list.length) cards = '<div class="vacancy"><strong>This could be you.</strong>We host postdoctoral fellows through national fellowship schemes. <a href="join.html#postdoc">See how to apply</a></div>';
      return '<h3 class="group-title">' + g[1] + (list.length ? '<span class="c">' + list.length + "</span>" : "") + '</h3><div class="members">' + cards + "</div>";
    }).join("");
  };
  R["faces"] = function (el) {
    var M = (window.MEMBERS || []);
    el.innerHTML = '<div class="faces">' + M.map(function (m) { return m.photo ? '<img src="' + m.photo + '" alt="' + esc(m.name) + '" title="' + esc(m.name) + '" data-ini="' + esc(initials(m.name)) + '">' : '<span title="' + esc(m.name) + '">' + esc(initials(m.name)) + "</span>"; }).join("") + "</div>";
  };
  R["alumni"] = function (el) {
    var A = window.ALUMNI || [];
    var groups = [["Doctoral graduates", function (a) { return a.role === "Ph.D."; }],
                  ["Master's and other thesis students", function (a) { return a.role !== "Ph.D." && !/intern|JRF/i.test(a.role); }],
                  ["Interns and research fellows", function (a) { return /intern|JRF/i.test(a.role); }]];
    el.innerHTML = groups.map(function (g) {
      var list = A.filter(g[1]);
      if (!list.length) return "";
      return '<h3 class="group-title">' + g[0] + '<span class="c">' + list.length + '</span></h3><div class="alumni-grid">' + list.map(function (a) {
        return '<article class="alumnus"><div class="face">' + face(a) + "</div><div><h4>" + esc(a.name) + "</h4><p>" + esc(a.role) + ", " + a.year + "</p>" +
          (a.work ? "<p>" + esc(a.work) + "</p>" : "") + (a.now ? '<p class="now">' + esc(a.now) + "</p>" : "") + "</div></article>";
      }).join("") + "</div>";
    }).join("");
  };
  /* ---------- gallery ---------- */
  var GAL = "assets/img/gallery/";
  function flatPhotos() {
    var out = [];
    (window.ALBUMS || []).forEach(function (al, ai) {
      al.photos.forEach(function (p) { out.push({ file: p[0], caption: p[1] || al.title, album: al, ai: ai }); });
    });
    return out;
  }
  var lightbox = null;
  function openLightbox(list, i) {
    if (!lightbox) {
      lightbox = document.createElement("dialog");
      lightbox.className = "lightbox";
      lightbox.setAttribute("aria-label", "Photo viewer");
      lightbox.innerHTML = '<figure><img alt=""><figcaption><span class="cap"></span><span class="count"></span></figcaption></figure>' +
        '<button class="lb-btn lb-close" type="button" aria-label="Close">' + ICON.close + "</button>" +
        '<button class="lb-btn lb-prev" type="button" aria-label="Previous photo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button>' +
        '<button class="lb-btn lb-next" type="button" aria-label="Next photo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button>';
      document.body.appendChild(lightbox);
      $(".lb-close", lightbox).addEventListener("click", function () { lightbox.close(); });
      lightbox.addEventListener("click", function (e) { if (e.target === lightbox) lightbox.close(); });
      lightbox.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") { e.preventDefault(); lightbox._go(1); }
        if (e.key === "ArrowLeft") { e.preventDefault(); lightbox._go(-1); }
      });
      $(".lb-prev", lightbox).addEventListener("click", function () { lightbox._go(-1); });
      $(".lb-next", lightbox).addEventListener("click", function () { lightbox._go(1); });
      var sx = null;
      lightbox.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
      lightbox.addEventListener("touchend", function (e) { if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) lightbox._go(dx < 0 ? 1 : -1); sx = null; });
    }
    var idx = i;
    function show() {
      var p = list[idx], img = $("img", lightbox);
      img.src = GAL + "full/" + p.file + ".webp"; img.alt = p.caption;
      $(".cap", lightbox).textContent = p.caption + (p.album.when && p.caption.indexOf(p.album.when) < 0 ? " (" + p.album.when + ")" : "");
      $(".count", lightbox).textContent = (idx + 1) + " / " + list.length;
      // preload neighbours
      [idx - 1, idx + 1].forEach(function (j) { if (list[j]) { var im = new Image(); im.src = GAL + "full/" + list[j].file + ".webp"; } });
    }
    lightbox._go = function (d) { idx = (idx + d + list.length) % list.length; show(); };
    show();
    if (!lightbox.open) lightbox.showModal ? lightbox.showModal() : lightbox.setAttribute("open", "");
  }
  function thumb(p, i, big) {
    return '<button type="button" class="ph" data-i="' + i + '" aria-label="Open photo: ' + esc(p.caption) + '"><img src="' + GAL + "thumb/" + p.file + '.webp" srcset="' +
      GAL + "thumb/" + p.file + ".webp 1000w, " + GAL + "full/" + p.file + '.webp 2400w" sizes="' + (big ? "(max-width: 760px) 100vw, 40rem" : "(max-width: 760px) 50vw, 22rem") +
      '" alt="' + esc(p.caption) + '" loading="lazy"></button>';
  }
  R["gallery-full"] = function (el) {
    var all = flatPhotos(), A = window.ALBUMS || [];
    var html = '<p class="count">' + all.length + " photos in " + A.length + " albums. Select a photo to enlarge it; use the arrow keys or swipe to move between photos.</p>";
    A.forEach(function (al, ai) {
      var items = all.map(function (p, i) { return [p, i]; }).filter(function (x) { return x[0].ai === ai; });
      html += '<section class="album"><header><h2>' + esc(al.title) + '</h2><p>' + [al.where, al.when].filter(Boolean).map(esc).join(", ") + '<span class="n">' + items.length + (items.length === 1 ? " photo" : " photos") + "</span></p></header>" +
        '<div class="ph-grid' + (items.length === 1 ? " single" : "") + '">' + items.map(function (x) { return thumb(x[0], x[1], items.length === 1); }).join("") + "</div></section>";
    });
    el.innerHTML = html;
    $all(".ph", el).forEach(function (b) { b.addEventListener("click", function () { openLightbox(all, +b.getAttribute("data-i")); }); });
  };
  R["gallery-teaser"] = function (el) {
    var all = flatPhotos(), n = +el.getAttribute("data-count") || 8, list = all.slice(0, n);
    el.innerHTML = '<div class="ph-grid teaser">' + list.map(thumb).join("") + "</div>";
    $all(".ph", el).forEach(function (b) { b.addEventListener("click", function () { openLightbox(list, +b.getAttribute("data-i")); }); });
  };

  /* ---------- resources ---------- */
  R["software"] = function (el) {
    el.innerHTML = (window.SOFTWARE || []).map(function (s) {
      var head = s.logo ? '<h3 class="sw-logo">' + themed(s.logo, esc(s.name), "sw-img", 1500, 440) + "</h3>" : "<h3>" + esc(s.name) + "</h3>";
      return '<article class="item' + (s.logo ? " has-logo" : "") + '"><div>' + head + "<p>" + esc(s.summary) + '</p><div class="pills">' + s.uses.map(function (u) { return "<span>" + esc(u) + "</span>"; }).join("") + (s.license ? "<span>" + esc(s.license) + "</span>" : "") + (s.released ? "<span>Released " + s.released + "</span>" : "") + '</div></div><div class="side"><a class="btn btn-ghost" href="' + esc(s.repo) + '" target="_blank" rel="noopener">View on GitHub</a></div></article>';
    }).join("") + '<p class="muted small">All group code lives in the <a href="https://github.com/rbiswasgroup" target="_blank" rel="noopener">rbiswasgroup GitHub organisation</a>.</p>';
  };
  R["books"] = function (el) {
    el.innerHTML = (window.BOOKS || []).map(function (b) {
      return '<article class="book"><div class="cover" aria-hidden="true"><b>' + esc(b.title.split(":")[0]) + "</b><small>" + esc(b.title.split(":")[1] || "") + "<br><br>" + esc(b.authors) + '</small></div><div><span class="status">' + esc(b.status) + "</span><h3 style=\"font-family:var(--serif);font-weight:500;font-size:1.5rem\">" + esc(b.title) + '</h3><p class="muted">' + esc(b.authors) + '</p><p class="prose" style="color:var(--ink-2)">' + esc(b.summary) + "</p>" + (b.link ? '<a class="btn btn-ghost" href="' + esc(b.link) + '"' + ext(b.link) + ">See the book</a>" : "") + "</div></article>";
    }).join("");
  };
  R["tutorials"] = function (el) {
    var T = window.TUTORIALS || [];
    var mine = T.length ? '<ul class="newslist">' + T.map(function (t) { return '<li><span class="when">' + esc(t.level || "") + '</span><p><a href="' + esc(t.url) + '"' + ext(t.url) + "><strong>" + esc(t.title) + "</strong></a><br>" + esc(t.summary || "") + "</p></li>"; }).join("") + "</ul>"
      : '<div class="empty-state"><p><strong>Group tutorials are being written.</strong> Hands-on guides to molecular dynamics, trajectory analysis and spectroscopy calculations will appear here as they are ready. Until then, the resources below are the ones we point new students to.</p></div>';
    var links = '<ul class="linklist">' + (window.LEARNING_LINKS || []).map(function (l) { return '<li><a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.title) + "</a><span>" + esc(l.by) + "</span></li>"; }).join("") + "</ul>";
    el.innerHTML = mine + links;
  };
  R["courses"] = function (el) {
    el.innerHTML = '<div class="table-wrap"><table class="courses"><thead><tr><th>Code</th><th>Course</th><th>Level</th><th>Syllabus</th></tr></thead><tbody>' + (window.COURSES || []).map(function (c) {
      return "<tr><td>" + esc(c.code) + "</td><td>" + esc(c.title) + '</td><td class="muted">' + esc(c.level) + "</td><td>" + (c.syllabus ? '<a href="' + esc(c.syllabus) + '" target="_blank" rel="noopener">PDF</a>' : '<span class="muted">—</span>') + "</td></tr>";
    }).join("") + "</tbody></table></div>";
  };
  R["tools"] = function (el) {
    el.innerHTML = '<div class="tools">' + (window.TOOLS || []).map(function (g) {
      return "<div><h3>" + esc(g.group) + "</h3><ul>" + g.items.map(function (i) { return "<li" + (i[2] ? ' class="pref"' : "") + '><a href="' + esc(i[1]) + '"' + (/^https?:/.test(i[1]) ? ' target="_blank" rel="noopener"' : "") + ">" + esc(i[0]) + "</a>" + (i[2] ? '<span class="pref-tag">' + esc(i[2]) + "</span>" : "") + "</li>"; }).join("") + "</ul></div>";
    }).join("") + "</div>";
  };
  R["resources-teaser"] = function (el) {
    var S = window.SOFTWARE || [], B = window.BOOKS || [], T = window.TUTORIALS || [];
    el.innerHTML = '<div class="res-grid">' +
      '<div class="res-col"><h3>Software</h3><p>Open-source analysis tools from the group.</p><ul>' + S.map(function (s) { return '<li><a href="' + esc(s.repo) + '" target="_blank" rel="noopener">' + esc(s.name) + "</a><span>" + esc(s.uses[1] || "") + "</span></li>"; }).join("") + "</ul></div>" +
      '<div class="res-col"><h3>Books</h3><p>Textbooks and monographs written in the group.</p><ul>' + B.map(function (b) { return '<li><a href="resources.html#books">' + esc(b.title.split(":")[0]) + "</a><span>" + esc(b.status) + "</span></li>"; }).join("") + "</ul></div>" +
      '<div class="res-col"><h3>Tutorials and teaching</h3><p>Learning material for students in the group and beyond.</p><ul>' +
      (T.length ? T.slice(0, 3).map(function (t) { return '<li><a href="' + esc(t.url) + '">' + esc(t.title) + "</a></li>"; }).join("") : '<li><a href="resources.html#tutorials">Tutorials</a><span>In preparation</span></li>') +
      '<li><a href="resources.html#teaching">Courses taught</a><span>' + (window.COURSES || []).length + " courses at IIT Tirupati and IISER Tirupati</span></li></ul></div></div>";
  };

  /* ---------- home page extras ---------- */
  /* ---------- year in review ----------
     data-render="year-review" shows the summary and faces;
     add data-full to show the note for each person as well. */
  R["year-review"] = function (el) {
    var Y = window.YEAR_REVIEW, full = el.hasAttribute("data-full");
    if (!Y) { (el.closest("section") || el).remove(); $all('a[href="#year-review"]').forEach(function (a) { a.remove(); }); return; }
    var known = (window.MEMBERS || []).concat(window.COLLABORATORS || [], window.ALUMNI || []);
    function face(p) {
      var k = known.filter(function (x) { return x.name === p.name; })[0];
      return k && k.photo
        ? '<img src="' + esc(k.photo) + '" alt="" width="480" height="480" loading="lazy" decoding="async">'
        : '<span class="ini" aria-hidden="true">' + esc(initials(p.name)) + "</span>";
    }
    function group(title, list, cls) {
      return '<div class="yr-group ' + cls + '"><h3>' + title + '</h3><ul class="' + (full ? "yr-notes" : "yr-faces") + '">' + list.map(function (p) {
        return "<li>" + face(p) + "<div><b>" + esc(p.name) + "</b>" + (full ? "<p>" + esc(p.note) + "</p>" : "") + "</div></li>";
      }).join("") + "</ul></div>";
    }
    function link(url, html) { return url ? '<a href="' + esc(url) + '"' + ext(url) + ">" + html + "</a>" : html; }
    el.innerHTML = '<article class="yr" aria-labelledby="yr-title"><header><span class="yr-year" aria-hidden="true">' + Y.year + "</span><div>" +
      '<h2 id="yr-title">' + esc(Y.title) + "</h2><p>" + esc(Y.message) + "</p></div></header>" +
      '<div class="yr-body"><div class="yr-done"><div data-t="paper"><h3><span class="glyph" aria-hidden="true">' + ICON.paper + "</span>" + esc(Y.papersTitle) + '</h3><ul class="yr-papers">' +
      Y.papers.map(function (p) {
        return "<li>" + link(p.url, "<i>" + esc(p.journal) + "</i>") + (p.state ? " (" + esc(p.state) + ")" : "") + "<span>" + esc(p.about) + "</span></li>";
      }).join("") + '</ul></div><ul class="yr-items">' +
      Y.done.map(function (d) {
        return '<li data-t="' + d.type + '"><span class="glyph" aria-hidden="true">' + (ICON[d.type] || ICON.milestone) + "</span><div><b>" + link(d.url, esc(d.title)) + "</b><span>" + esc(d.text) + "</span></div></li>";
      }).join("") + "</ul></div>" +
      '<div class="yr-people">' + group("The group", Y.people, "is-group") + group("Our collaborators", Y.collaborators, "is-collab") + "</div>" +
      (full ? '<p class="yr-co">' + esc(Y.coauthors) + "</p>" : "") +
      '<footer><p>' + esc(Y.next) + "</p>" + (full ? "" : '<a class="btn btn-ghost" href="gallery.html#year-review">What each person did</a>') + "</footer></div></article>";
  };

  R["stats"] = function (el) {
    var years = new Date().getFullYear() - 2017;
    var items = [
      [(window.PUBLICATIONS || []).length, "journal articles"],
      [(window.MEMBERS || []).length, "researchers in the group now"],
      [(window.ALUMNI || []).length, "alumni and interns"],
      [years, "years at IIT Tirupati"]
    ];
    el.innerHTML = items.map(function (i) { return "<div><b>" + i[0] + "</b>" + i[1] + "</div>"; }).join("");
  };
  R["quote"] = function (el) {
    var Q = window.QUOTES || [];
    if (!Q.length) { el.closest("section").remove(); return; }
    var i = Math.floor(Math.random() * Q.length);
    function draw() {
      var q = Q[i];
      el.innerHTML = '<figure class="quote"><blockquote>' + esc(q.text) + '</blockquote><figcaption><span class="who">' + esc(q.author) + "</span>" +
        (q.source ? '<span class="src">' + esc(q.source) + "</span>" : '<span class="src">Attributed</span>') +
        '<button type="button" class="next">Another quote</button></figcaption></figure>';
      $(".next", el).addEventListener("click", function () { i = (i + 1 + Math.floor(Math.random() * (Q.length - 1))) % Q.length; draw(); $(".next", el).focus(); });
    }
    draw();
  };

  /* ---------- contact ---------- */
  R["email"] = function (el) { el.innerHTML = mailLink(SITE.email); };

  /* ---------- boot ---------- */
  function boot() {
    document.body.id = "top";
    header();
    footer();
    $all("[data-render]").forEach(function (el) {
      var fn = R[el.getAttribute("data-render")];
      if (fn) { try { fn(el); } catch (e) { console.error(e); } }
    });
    if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
