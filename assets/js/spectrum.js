/* ==========================================================================
   Home page hero: infrared spectrum of liquid water + a live water molecule.
   - Wavenumber increases left to right (low-frequency modes on the left).
   - Moving across a band, or pressing a band button, makes the molecule
     perform that vibration.
   ========================================================================== */
(function () {
  "use strict";
  var host = document.getElementById("spectrum");
  if (!host) return;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- band model (positions and widths typical of liquid H2O; amplitudes schematic) ---------- */
  function g(nu, c, w) { var d = (nu - c) / w; return Math.exp(-0.5 * d * d); }
  function absorb(nu) {
    return 0.94 * g(nu, 3405, 150) + 0.22 * g(nu, 3250, 95) + 0.10 * g(nu, 3610, 70) +
           0.26 * g(nu, 1645, 34) + 0.055 * g(nu, 2130, 105) +
           0.46 * g(nu, 650, 170) + 0.12 * g(nu, 440, 60);
  }
  var NU_MIN = 300, NU_MAX = 4000, PEAK = 1.0;
  for (var q = NU_MIN; q <= NU_MAX; q += 5) PEAK = Math.max(PEAK, absorb(q));
  PEAK *= 1.04;

  var MODES = {
    idle: { name: "Water in motion", what: "Move across the spectrum, or pick a band below, to see what each vibration looks like." },
    libration: { name: "Libration", what: "The whole molecule rocks back and forth inside its cage of hydrogen bonds.", lo: 300, hi: 1150, nu: 660 },
    combo: { name: "Bend + libration", what: "A combination band: the molecule bends while it rocks. Weak, but sensitive to the hydrogen-bond network.", lo: 1950, hi: 2350, nu: 2130 },
    bend: { name: "H–O–H bend", what: "The angle between the two O–H bonds opens and closes like a pair of scissors.", lo: 1450, hi: 1850, nu: 1645 },
    stretch: { name: "O–H stretch", what: "The O–H bonds lengthen and shorten. Stronger hydrogen bonds pull this band to lower frequency.", lo: 2850, hi: 3800, nu: 3400 }
  };
  var chosen = "idle", hover = null;
  function mode() { return hover || chosen; }

  /* ---------- molecule card ---------- */
  var card = document.getElementById("mol-card");
  var mol = null;
  if (card) {
    card.insertAdjacentHTML("afterbegin",
      '<svg viewBox="0 0 240 190" aria-hidden="true">' +
      '<defs><radialGradient id="mO" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#ffb2a6"/><stop offset=".55" stop-color="#f2514b"/><stop offset="1" stop-color="#b4232c"/></radialGradient>' +
      '<radialGradient id="mH" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#cfe0ff"/><stop offset="1" stop-color="#7d9cff"/></radialGradient></defs>' +
      '<g class="cage" stroke="rgba(160,220,255,.45)" stroke-width="2" stroke-dasharray="4 5" fill="none">' +
      '<line x1="120" y1="72" x2="120" y2="16"/><line x1="78" y1="128" x2="36" y2="168"/><line x1="162" y1="128" x2="204" y2="168"/>' +
      '<circle cx="120" cy="10" r="5" fill="rgba(160,220,255,.35)" stroke="none"/><circle cx="31" cy="172" r="5" fill="rgba(160,220,255,.35)" stroke="none"/><circle cx="209" cy="172" r="5" fill="rgba(160,220,255,.35)" stroke="none"/></g>' +
      '<g class="mol"><line class="b1" stroke="#e7efff" stroke-width="7" stroke-linecap="round"/><line class="b2" stroke="#e7efff" stroke-width="7" stroke-linecap="round"/>' +
      '<circle class="h1" r="15" fill="url(#mH)"/><circle class="h2" r="15" fill="url(#mH)"/><circle class="o" cx="120" cy="90" r="25" fill="url(#mO)"/></g></svg>');
    mol = {
      g: card.querySelector(".mol"), b1: card.querySelector(".b1"), b2: card.querySelector(".b2"),
      h1: card.querySelector(".h1"), h2: card.querySelector(".h2"),
      name: card.querySelector(".mode"), what: card.querySelector(".what")
    };
  }
  var OX = 120, OY = 90, BL = 50, HALF = 52.25;
  function pose(t) {
    if (!mol) return;
    var m = mode(), rot = 0, bl1 = BL, bl2 = BL, half = HALF;
    var s = reduce ? 0 : 1;
    if (m === "idle") rot = 6 * Math.sin(t * 1.4) * s;
    if (m === "libration") rot = 22 * Math.sin(t * 5) * s;
    if (m === "bend") half = HALF + 13 * Math.sin(t * 9) * s;
    if (m === "combo") { half = HALF + 11 * Math.sin(t * 9) * s; rot = 16 * Math.sin(t * 4) * s; }
    if (m === "stretch") { var a = Math.sin(t * 16) * s; bl1 = BL + 9 * a; bl2 = BL + 9 * a; }
    var r1 = (90 + half) * Math.PI / 180, r2 = (90 - half) * Math.PI / 180;
    var x1 = OX + bl1 * Math.cos(r1), y1 = OY + bl1 * Math.sin(r1), x2 = OX + bl2 * Math.cos(r2), y2 = OY + bl2 * Math.sin(r2);
    mol.b1.setAttribute("x1", OX); mol.b1.setAttribute("y1", OY); mol.b1.setAttribute("x2", x1); mol.b1.setAttribute("y2", y1);
    mol.b2.setAttribute("x1", OX); mol.b2.setAttribute("y1", OY); mol.b2.setAttribute("x2", x2); mol.b2.setAttribute("y2", y2);
    mol.h1.setAttribute("cx", x1); mol.h1.setAttribute("cy", y1); mol.h2.setAttribute("cx", x2); mol.h2.setAttribute("cy", y2);
    mol.g.setAttribute("transform", "rotate(" + rot.toFixed(2) + " " + OX + " " + (OY + 18) + ")");
  }
  var shown = null;
  function caption() {
    if (!mol) return;
    var m = mode();
    if (m === shown) return;
    shown = m;
    mol.name.textContent = MODES[m].name;
    mol.what.textContent = MODES[m].what;
    zones.forEach(function (z) { z.el.classList.toggle("on", z.key === m); });
    btns.forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-m") === chosen); });
  }

  /* ---------- spectrum ---------- */
  var svg, zones = [], btns = [], built = null, layout;
  function build(narrow, animate) {
    var W = narrow ? 640 : 1200, H = narrow ? 340 : 280, L = 10, R = 10, T = narrow ? 92 : 54, B = narrow ? 52 : 44;
    layout = { W: W, L: L, R: R };
    var noAnim = reduce || !animate;
    function x(nu) { return L + (nu - NU_MIN) / (NU_MAX - NU_MIN) * (W - L - R); }
    function y(a) { return H - B - a / PEAK * (H - B - T); }
    var pts = [];
    for (var nu = NU_MIN; nu <= NU_MAX; nu += 4) pts.push(x(nu).toFixed(1) + " " + y(absorb(nu)).toFixed(1));
    var d = "M" + pts.join(" L");
    var area = d + " L" + x(NU_MAX).toFixed(1) + " " + (H - B) + " L" + x(NU_MIN).toFixed(1) + " " + (H - B) + " Z";
    var ticks = narrow ? [500, 1500, 2500, 3500] : [500, 1000, 1500, 2000, 2500, 3000, 3500, 4000];
    var labels = [
      { key: "libration", nu: 660, name: "Libration", anchor: "start", dx: -6 },
      { key: "bend", nu: 1645, name: "H–O–H bend", anchor: "start", dx: 8 },
      { key: "combo", nu: 2130, name: "Bend + libration", anchor: "middle", dx: 0 },
      { key: "stretch", nu: 3400, name: "O–H stretch", anchor: "end", dx: -8 }
    ];
    var s = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-labelledby="spec-title spec-desc">' +
      '<title id="spec-title">Infrared spectrum of liquid water</title>' +
      '<desc id="spec-desc">A schematic absorption spectrum from 300 to 4000 inverse centimetres: the librational band below 1000, the H–O–H bend near 1645, a weak combination band near 2130 and the strong O–H stretch near 3400.</desc>' +
      '<defs><linearGradient id="spec-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#6ae9f7" stop-opacity=".35"/><stop offset="1" stop-color="#6ae9f7" stop-opacity="0"/></linearGradient>' +
      '<clipPath id="spec-clip"><rect class="reveal" x="0" y="0" width="' + (noAnim ? W : 0) + '" height="' + H + '"/></clipPath></defs>' +
      ["libration", "bend", "combo", "stretch"].map(function (k) { var m = MODES[k]; return '<rect class="zone" data-k="' + k + '" x="' + x(m.lo) + '" y="' + (T - 10) + '" width="' + (x(m.hi) - x(m.lo)) + '" height="' + (H - B - T + 10) + '" rx="8"/>'; }).join("") +
      '<g class="axis"><line x1="' + L + '" x2="' + (W - R) + '" y1="' + (H - B) + '" y2="' + (H - B) + '"/>' +
      ticks.map(function (t) { return '<g class="tick"><line x1="' + x(t) + '" x2="' + x(t) + '" y1="' + (H - B) + '" y2="' + (H - B + 6) + '"/><text x="' + x(t) + '" y="' + (H - B + 24) + '" text-anchor="middle">' + t + "</text></g>"; }).join("") +
      '<text class="axis-label" x="' + (W - R) + '" y="' + (H - 2) + '" text-anchor="end">Wavenumber (cm⁻¹)</text></g>' +
      '<g clip-path="url(#spec-clip)"><path class="area" d="' + area + '" fill="url(#spec-fill)"/><path class="trace" d="' + d + '"/></g>' +
      labels.filter(function (b) { return !(narrow && b.key === "combo"); }).map(function (b) {
        var bx = x(b.nu), by = y(absorb(b.nu)) - 8, ly = narrow && b.key === "bend" ? T - 18 : T - 34;
        if (b.key === "combo") ly = H - B - 92;
        return '<g class="band" data-nu="' + b.nu + '" style="opacity:' + (noAnim ? 1 : 0) + ';transition:opacity .5s ease">' +
          '<line x1="' + bx + '" x2="' + bx + '" y1="' + by + '" y2="' + (ly + (narrow ? 30 : 22)) + '" stroke-dasharray="2 3"/>' +
          '<text x="' + (bx + b.dx) + '" y="' + ly + '" text-anchor="' + b.anchor + '">' + b.name + "</text>" +
          '<text class="wn" x="' + (bx + b.dx) + '" y="' + (ly + (narrow ? 24 : 17)) + '" text-anchor="' + b.anchor + '">' + b.nu + " cm⁻¹</text></g>";
      }).join("") +
      '<g class="cursor" style="display:none"><line y1="' + (T - 10) + '" y2="' + (H - B) + '"/><circle r="5"/><text y="' + (T - 16) + '"></text></g>' +
      '<rect class="hit" x="' + L + '" y="0" width="' + (W - L - R) + '" height="' + H + '" fill="transparent"/></svg>';
    var old = host.querySelector("svg"); if (old) old.remove();
    host.classList.toggle("narrow", narrow);
    host.insertAdjacentHTML("afterbegin", s);
    svg = host.querySelector("svg");
    zones = Array.prototype.slice.call(svg.querySelectorAll(".zone")).map(function (z) { return { key: z.getAttribute("data-k"), el: z }; });
    shown = null; caption();

    var reveal = svg.querySelector(".reveal"), bandEls = Array.prototype.slice.call(svg.querySelectorAll(".band"));
    if (!noAnim) {
      var start = null, dur = 2400;
      var step = function (ts) {
        if (start === null) start = ts;
        var t = Math.min(1, (ts - start) / dur), e = 1 - Math.pow(1 - t, 3), w = e * W;
        reveal.setAttribute("width", w.toFixed(1));
        bandEls.forEach(function (b) { if (x(+b.getAttribute("data-nu")) < w) b.style.opacity = 1; });
        if (t < 1) requestAnimationFrame(step);
      };
      if ("IntersectionObserver" in window) {
        var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { io.disconnect(); requestAnimationFrame(step); } }, { threshold: .3 });
        io.observe(svg);
      } else requestAnimationFrame(step);
    }

    var cur = svg.querySelector(".cursor"), cl = cur.querySelector("line"), cc = cur.querySelector("circle"), ct = cur.querySelector("text");
    var hit = svg.querySelector(".hit");
    function move(ev) {
      var r = svg.getBoundingClientRect();
      var px = (ev.clientX - r.left) / r.width * W;
      var nu = Math.max(NU_MIN, Math.min(NU_MAX, NU_MIN + (px - L) / (W - L - R) * (NU_MAX - NU_MIN)));
      var X = x(nu), Y = y(absorb(nu));
      cur.style.display = "";
      cl.setAttribute("x1", X); cl.setAttribute("x2", X);
      cc.setAttribute("cx", X); cc.setAttribute("cy", Y);
      ct.textContent = Math.round(nu / 5) * 5 + " cm⁻¹";
      var flip = X > W - 140;
      ct.setAttribute("x", X + (flip ? -10 : 10)); ct.setAttribute("text-anchor", flip ? "end" : "start");
      hover = null;
      ["libration", "bend", "combo", "stretch"].forEach(function (k) { if (nu >= MODES[k].lo && nu <= MODES[k].hi) hover = k; });
      caption();
    }
    hit.addEventListener("pointermove", move);
    hit.addEventListener("pointerdown", move);
    hit.addEventListener("pointerleave", function () { cur.style.display = "none"; hover = null; caption(); });
  }

  /* ---------- band buttons ---------- */
  var bar = document.getElementById("modes");
  if (bar) {
    bar.innerHTML = ["libration", "bend", "combo", "stretch"].map(function (k) {
      return '<button type="button" data-m="' + k + '" aria-pressed="false">' + MODES[k].name + "<span>" + MODES[k].nu + " cm⁻¹</span></button>";
    }).join("");
    btns = Array.prototype.slice.call(bar.querySelectorAll("button"));
    btns.forEach(function (b) {
      b.addEventListener("click", function () {
        var k = b.getAttribute("data-m");
        chosen = chosen === k ? "idle" : k;
        caption();
      });
    });
  }

  function isNarrow() { return host.getBoundingClientRect().width < 680; }
  built = isNarrow(); build(built, true);
  window.addEventListener("resize", function () { var n = isNarrow(); if (n !== built) { built = n; build(n, false); } });

  /* ---------- molecule animation loop (pauses when off screen) ---------- */
  var visible = true;
  if (card && "IntersectionObserver" in window) {
    new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(card);
  }
  function loop(ts) { if (visible) pose(ts / 1000); requestAnimationFrame(loop); }
  pose(0);
  if (!reduce) requestAnimationFrame(loop);
})();
