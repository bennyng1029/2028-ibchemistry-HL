/* ==========================================================================
   Widgets for Reactivity 3.4 Electron-pair sharing reactions: Additional HL.
   r3-4h.mechanism   curly-arrow mechanism stepper (SN2 with inversion, SN1,
                     electrophilic addition of HBr, Br2 and H2O to ethene, HBr to
                     propene, benzene + E+, nitration of benzene as an example).
                     data-set="sub" | "add" | "arene" | "all" picks the list;
                     data-start picks the first mechanism.
   r3-4h.arrows      "draw the arrow": choose where each curly arrow starts
                     (a lone pair or a bond) and where it ends (an atom or bond).
   r3-4h.complex     complex-ion charge builder and self-test.
   r3-4h.carbocation carbocation stability comparator for unsymmetrical alkenes.

   All drawings are inline SVG built here (mol.js does not draw curly arrows).
   Colours come from classes in the page <style> block, which use tokens only.
   Every user-visible string goes through t("English text", {vars}).
   ========================================================================== */
(function () {
  'use strict';
  var S1 = window.S1, el = S1.util.el;
  var t = S1.t || function (s, v) { return v ? s.replace(/\{(\w+)\}/g, function (_, k) { return v[k]; }) : s; };
  var NS = 'http://www.w3.org/2000/svg';

  /* ---------- SVG helpers ---------------------------------------------------- */
  function sv(tag, attrs, parent) {
    var n = document.createElementNS(NS, tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    if (parent) parent.appendChild(n);
    return n;
  }
  function clear(node) { while (node.firstChild) node.removeChild(node.firstChild); }

  /** Rich formula text: digits after a letter or ')' are subscripts; ^… is a superscript (charge). */
  function txt(g, x, y, s, o) {
    o = o || {};
    var size = o.size || 20;
    var n = sv('text', { x: x, y: y + size * 0.35, 'text-anchor': o.anchor || 'middle', 'font-size': size, class: o.cls || 'r34h-ink' }, g);
    if (o.bold !== false && !o.cls) n.setAttribute('font-weight', '600');
    var base = 0, re = /\^([^\s]+)|(\d+)|([^\d\^]+)/g, m, prevLetter = false;
    while ((m = re.exec(s))) {
      var sub = !!m[2] && prevLetter, sup = !!m[1];
      var target = sup ? -0.45 * size : sub ? 0.3 * size : 0;
      var sp = sv('tspan', null, n);
      if (target - base) sp.setAttribute('dy', (target - base).toFixed(1));
      base = target;
      if (sub || sup) sp.setAttribute('font-size', (size * 0.68).toFixed(1));
      sp.textContent = m[1] || m[2] || m[3];
      prevLetter = !!m[3] && /[A-Za-z\)]$/.test(m[3]);
      if (sub) prevLetter = true;
    }
    return n;
  }
  function word(g, x, y, s, o) {   // a plain label (already translated)
    o = o || {};
    var n = sv('text', { x: x, y: y, 'text-anchor': o.anchor || 'middle', 'font-size': o.size || 15, class: o.cls || 'r34h-soft' }, g);
    n.textContent = s;
    return n;
  }
  function line(g, x1, y1, x2, y2, o) {
    o = o || {};
    var a = { x1: x1, y1: y1, x2: x2, y2: y2, class: o.cls || 'r34h-bond' };
    if (o.dash) a['stroke-dasharray'] = o.dash;
    return sv('line', a, g);
  }
  /** Bond from atom A to atom B, trimmed so it stops short of the atom labels. type: 1 | 2 | 'wedge' | 'hash' | 'partial' */
  function bond(g, ax, ay, bx, by, type, ta, tb) {
    var dx = bx - ax, dy = by - ay, L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
    ta = ta == null ? 13 : ta; tb = tb == null ? 13 : tb;
    var x1 = ax + ux * ta, y1 = ay + uy * ta, x2 = bx - ux * tb, y2 = by - uy * tb, i;
    if (type === 2) { line(g, x1 + nx * 3.5, y1 + ny * 3.5, x2 + nx * 3.5, y2 + ny * 3.5); line(g, x1 - nx * 3.5, y1 - ny * 3.5, x2 - nx * 3.5, y2 - ny * 3.5); }
    else if (type === 'wedge') sv('polygon', { points: [x1, y1, x2 + nx * 5, y2 + ny * 5, x2 - nx * 5, y2 - ny * 5].map(function (v) { return v.toFixed(1); }).join(' '), class: 'r34h-fill' }, g);
    else if (type === 'hash') {
      for (i = 1; i <= 7; i++) { var k = i / 7, mx = x1 + (x2 - x1) * k, my = y1 + (y2 - y1) * k, hw = 0.8 + 4.2 * k; line(g, mx + nx * hw, my + ny * hw, mx - nx * hw, my - ny * hw, { cls: 'r34h-thin' }); }
    }
    else if (type === 'partial') line(g, x1, y1, x2, y2, { dash: '5 5' });
    else line(g, x1, y1, x2, y2);
  }
  /** Lone pair: two dots centred at (x, y), side by side across the direction `ang` (degrees, 0 = right, 90 = up). */
  function lp(g, x, y, ang) {
    var a = ang * Math.PI / 180, nx = Math.sin(a), ny = Math.cos(a);
    [-4, 4].forEach(function (o) { sv('circle', { cx: (x + nx * o).toFixed(1), cy: (y + ny * o).toFixed(1), r: 2.4, class: 'r34h-fill' }, g); });
  }
  function pos(cx, cy, ang, r) { var a = ang * Math.PI / 180; return { x: cx + Math.cos(a) * r, y: cy - Math.sin(a) * r }; }
  /** Arrowhead marker; one per svg. */
  function defs(svg) {
    var id = S1.util.uid('r34h-ah');
    var d = sv('defs', null, svg);
    var m = sv('marker', { id: id, viewBox: '0 0 10 10', refX: 8.5, refY: 5, markerWidth: 11, markerHeight: 11, markerUnits: 'userSpaceOnUse', orient: 'auto' }, d);
    sv('path', { d: 'M0,0 L10,5 L0,10 Z', class: 'r34h-head' }, m);
    var id2 = S1.util.uid('r34h-ah2');
    var m2 = sv('marker', { id: id2, viewBox: '0 0 10 10', refX: 8.5, refY: 5, markerWidth: 9, markerHeight: 9, markerUnits: 'userSpaceOnUse', orient: 'auto' }, d);
    sv('path', { d: 'M0,0 L10,5 L0,10 Z', class: 'r34h-fill' }, m2);
    svg._ah = id; svg._ah2 = id2;
    return id;
  }
  /** Curly arrow (two-electron, full head) from (x1, y1) to (x2, y2). bend > 0 bulges to the left of the direction of travel. */
  function curly(svg, g, x1, y1, x2, y2, bend) {
    var mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy) || 1;
    var cx = mx + (dy / L) * bend, cy = my - (dx / L) * bend;
    return sv('path', { d: 'M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' Q' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ' ' + x2.toFixed(1) + ' ' + y2.toFixed(1), class: 'r34h-curly', 'marker-end': 'url(#' + svg._ah + ')' }, g);
  }
  function brackets(g, x1, y1, x2, y2) {
    sv('path', { d: 'M' + (x1 + 8) + ' ' + y1 + ' H' + x1 + ' V' + y2 + ' H' + (x1 + 8), class: 'r34h-line' }, g);
    sv('path', { d: 'M' + (x2 - 8) + ' ' + y1 + ' H' + x2 + ' V' + y2 + ' H' + (x2 - 8), class: 'r34h-line' }, g);
  }
  /** Fit the view box around everything that `drawAll` draws (union of several pictures), so that the
      drawing is as large as possible on a narrow screen and does not jump between steps. */
  function fitView(svg, g, drawAll, fallback) {
    var box = null;
    drawAll(function () {
      var b; try { b = g.getBBox(); } catch (e) { b = null; }
      if (!b || b.width < 10) return;
      if (!box) box = { x0: b.x, y0: b.y, x1: b.x + b.width, y1: b.y + b.height };
      else { box.x0 = Math.min(box.x0, b.x); box.y0 = Math.min(box.y0, b.y); box.x1 = Math.max(box.x1, b.x + b.width); box.y1 = Math.max(box.y1, b.y + b.height); }
    });
    clear(g);
    if (!box) { svg.setAttribute('viewBox', fallback); return; }
    var pad = 12;
    svg.setAttribute('viewBox', [box.x0 - pad, box.y0 - pad, box.x1 - box.x0 + 2 * pad, box.y1 - box.y0 + 2 * pad].map(function (v) { return v.toFixed(1); }).join(' '));
  }
  function newSvg(parent, vb, label) {
    var s = sv('svg', { viewBox: vb, role: 'img', class: 'r34h-svg', 'data-i18n': 'off' }, parent);
    s.setAttribute('aria-label', label);
    defs(s);
    return s;
  }
  /** Bromide (or other halide) ion with four lone pairs and a charge. lpLeft: draw the left pair (the one that attacks). */
  function halide(g, x, y, sym) {
    txt(g, x, y, sym);
    lp(g, x - 19, y, 180); lp(g, x + 19, y, 0); lp(g, x, y - 18, 90); lp(g, x, y + 18, 270);
    txt(g, x + 22, y - 20, '−', { size: 18 });
  }

  /* ==========================================================================
     Frames. Each frame draws one picture into a group; `a` lists which of the
     frame's curly arrows to draw. Coordinates are in a 480 × 240 view box.
     Every frame function returns the coordinates the arrow exercise needs.
     ========================================================================== */
  var FR = {};

  /* --- SN2: hydroxide + bromoethane ------------------------------------------ */
  FR.sn2React = function (svg, g, a) {
    // nucleophile
    txt(g, 24, 120, 'H'); bond(g, 24, 120, 60, 120, 1, 9, 11); txt(g, 60, 120, 'O'); lp(g, 60, 101, 90); lp(g, 60, 139, 270); lp(g, 78, 120, 0);
    txt(g, 76, 100, '−', { size: 18 });
    // substrate: C at (205,120); groups point left (towards the nucleophile)
    var C = { x: 205, y: 120 };
    txt(g, C.x, C.y, 'C');
    var me = pos(C.x, C.y, 105, 52), hw = pos(C.x, C.y, 205, 46), hh = pos(C.x, C.y, 245, 46);
    bond(g, C.x, C.y, me.x, me.y, 1, 12, 12); txt(g, me.x - 4, me.y - 8, 'CH3');
    bond(g, C.x, C.y, hw.x, hw.y, 'wedge', 12, 10); txt(g, hw.x - 6, hw.y + 4, 'H');
    bond(g, C.x, C.y, hh.x, hh.y, 'hash', 12, 10); txt(g, hh.x - 3, hh.y + 8, 'H');
    bond(g, C.x, C.y, 290, 120, 1, 12, 15); txt(g, 302, 120, 'Br');
    txt(g, 226, 98, 'δ+', { size: 15, cls: 'r34h-soft' }); txt(g, 328, 102, 'δ−', { size: 15, cls: 'r34h-soft' });
    if (a[0]) curly(svg, g, 84, 113, 190, 112, 34);
    if (a[1]) curly(svg, g, 248, 113, 296, 103, 20);
    return { lpO: [80, 120], OH: [42, 120], O: [60, 120], C: [C.x, C.y], CBr: [248, 120], Br: [302, 120], CH: [hw.x + 20, hw.y - 7] };
  };
  FR.sn2TS = function (svg, g) {
    brackets(g, 22, 40, 380, 200);
    txt(g, 56, 120, 'HO', { anchor: 'middle' });
    bond(g, 60, 120, 205, 120, 'partial', 20, 13);
    var C = { x: 205, y: 120 };
    txt(g, C.x, C.y, 'C');
    var me = pos(C.x, C.y, 90, 50), hw = pos(C.x, C.y, 228, 44), hh = pos(C.x, C.y, 312, 44);
    bond(g, C.x, C.y, me.x, me.y, 1, 12, 12); txt(g, me.x, me.y - 6, 'CH3');
    bond(g, C.x, C.y, hw.x, hw.y, 'wedge', 12, 10); txt(g, hw.x - 7, hw.y + 6, 'H');
    bond(g, C.x, C.y, hh.x, hh.y, 'hash', 12, 10); txt(g, hh.x + 7, hh.y + 6, 'H');
    bond(g, C.x, C.y, 320, 120, 'partial', 13, 16); txt(g, 333, 120, 'Br');
    txt(g, 396, 36, '−', { size: 22 });
  };
  FR.sn2Prod = function (svg, g) {
    var C = { x: 175, y: 120 };
    txt(g, 70, 120, 'HO');
    bond(g, 70, 120, C.x, C.y, 1, 20, 12);
    txt(g, C.x, C.y, 'C');
    var me = pos(C.x, C.y, 75, 52), hw = pos(C.x, C.y, 335, 46), hh = pos(C.x, C.y, 295, 46);
    bond(g, C.x, C.y, me.x, me.y, 1, 12, 12); txt(g, me.x + 4, me.y - 8, 'CH3');
    bond(g, C.x, C.y, hw.x, hw.y, 'wedge', 12, 10); txt(g, hw.x + 6, hw.y + 4, 'H');
    bond(g, C.x, C.y, hh.x, hh.y, 'hash', 12, 10); txt(g, hh.x + 3, hh.y + 8, 'H');
    txt(g, 300, 120, '+', { cls: 'r34h-ink' });
    halide(g, 370, 120, 'Br');
  };

  /* --- SN1: hydroxide + 2-bromo-2-methylpropane ------------------------------- */
  function tBuC(g, C, withPlus, planar) {
    txt(g, C.x, C.y, 'C');
    if (planar) {
      var u = pos(C.x, C.y, 90, 50), l = pos(C.x, C.y, 210, 50), r = pos(C.x, C.y, 330, 50);
      bond(g, C.x, C.y, u.x, u.y, 1, 12, 12); txt(g, u.x, u.y - 6, 'CH3');
      bond(g, C.x, C.y, l.x, l.y, 1, 12, 14); txt(g, l.x - 10, l.y + 5, 'H3C');
      bond(g, C.x, C.y, r.x, r.y, 1, 12, 14); txt(g, r.x + 10, r.y + 5, 'CH3');
    } else {
      bond(g, C.x, C.y, C.x, C.y - 50, 1, 12, 12); txt(g, C.x, C.y - 58, 'CH3');
      bond(g, C.x, C.y, C.x - 46, C.y, 1, 12, 2); txt(g, C.x - 48, C.y, 'H3C', { anchor: 'end' });
      bond(g, C.x, C.y, C.x, C.y + 50, 1, 12, 12); txt(g, C.x, C.y + 60, 'CH3');
    }
    if (withPlus) txt(g, C.x + 15, C.y - 17, '+', { size: 20 });
  }
  FR.sn1React = function (svg, g, a) {
    var C = { x: 180, y: 120 };
    tBuC(g, C, false, false);
    bond(g, C.x, C.y, 300, 120, 1, 12, 15); txt(g, 312, 120, 'Br');
    txt(g, 196, 98, 'δ+', { size: 15, cls: 'r34h-soft' }); txt(g, 338, 102, 'δ−', { size: 15, cls: 'r34h-soft' });
    if (a[0]) curly(svg, g, 240, 113, 305, 106, 24);
    return { C: [C.x, C.y], CBr: [240, 120], Br: [312, 120], CC: [C.x, C.y - 32], Me: [C.x, C.y - 58] };
  };
  FR.sn1Cation = function (svg, g) {
    tBuC(g, { x: 180, y: 125 }, true, true);
    halide(g, 320, 125, 'Br');
  };
  FR.sn1Attack = function (svg, g, a) {
    txt(g, 18, 120, 'H'); bond(g, 18, 120, 52, 120, 1, 9, 11); txt(g, 52, 120, 'O'); lp(g, 52, 101, 90); lp(g, 52, 139, 270); lp(g, 70, 120, 0);
    txt(g, 68, 100, '−', { size: 18 });
    tBuC(g, { x: 230, y: 125 }, true, true);
    if (a[0]) curly(svg, g, 76, 113, 216, 116, 34);
    txt(g, 350, 125, '+ Br^−', { anchor: 'middle' });
    return { lpO: [72, 120], O: [52, 120], C: [230, 125], plus: [245, 108], Me: [230, 67] };
  };
  FR.sn1Prod = function (svg, g) {
    tBuC(g, { x: 190, y: 120 }, false, false);
    bond(g, 190, 120, 262, 120, 1, 12, 4); txt(g, 258, 120, 'OH', { anchor: 'start' });
    txt(g, 318, 120, '+', { cls: 'r34h-ink' });
    halide(g, 370, 120, 'Br');
  };

  /* --- Electrophilic addition to ethene / propene ----------------------------- */
  // alkene: C1 (left) and C2 (right). c2up: group on C2, upper right ('H' or 'CH3').
  function alkene(g, c2up) {
    var C1 = { x: 140, y: 150 }, C2 = { x: 220, y: 150 };
    txt(g, C1.x, C1.y, 'C'); txt(g, C2.x, C2.y, 'C');
    bond(g, C1.x, C1.y, C2.x, C2.y, 2, 12, 12);
    var a = pos(C1.x, C1.y, 150, 44), b = pos(C1.x, C1.y, 210, 44), c = pos(C2.x, C2.y, 30, 44), d = pos(C2.x, C2.y, 330, 44);
    bond(g, C1.x, C1.y, a.x, a.y, 1, 12, 9); txt(g, a.x - 4, a.y - 2, 'H');
    bond(g, C1.x, C1.y, b.x, b.y, 1, 12, 9); txt(g, b.x - 4, b.y + 2, 'H');
    bond(g, C2.x, C2.y, c.x, c.y, 1, 12, c2up === 'H' ? 9 : 14); txt(g, c.x + (c2up === 'H' ? 4 : 16), c.y - 4, c2up);
    bond(g, C2.x, C2.y, d.x, d.y, 1, 12, 9); txt(g, d.x + 4, d.y + 2, 'H');
    return { C1: C1, C2: C2 };
  }
  /** reagent: 'HBr' | 'BrBr' | 'H+' */
  FR.addReact = function (svg, g, a, reagent, c2up) {
    alkene(g, c2up || 'H');
    var out = { CC: [180, 150], C1: [140, 150], C2: [220, 150] };
    if (reagent === 'H+') {
      txt(g, 300, 66, 'H^+');
      if (a[0]) curly(svg, g, 180, 142, 290, 72, 40);
      out.E = [298, 66];
      return out;
    }
    var e = reagent === 'HBr' ? 'H' : 'Br';
    txt(g, 290, 76, e); bond(g, 290, 76, 370, 40, 1, e === 'H' ? 10 : 15, 15); txt(g, 384, 36, 'Br');
    txt(g, 270, 60, 'δ+', { size: 15, cls: 'r34h-soft' }); txt(g, 408, 46, 'δ−', { size: 15, cls: 'r34h-soft' });
    if (reagent === 'BrBr') word(g, 340, 100, t('induced dipole'), { size: 14 });
    if (a[0]) curly(svg, g, 180, 142, 280, 84, 40);
    if (a[1]) curly(svg, g, 330, 58, 378, 24, 24);
    out.E = [290, 76]; out.EBr = [330, 58]; out.Br = [384, 36];
    return out;
  };
  /** Carbocation after the electrophile E has added to C1. nuc: 'Br' | 'H2O'. c2up: 'H' or 'CH3'. */
  FR.addCation = function (svg, g, a, E, nuc, c2up) {
    var C1 = { x: 120, y: 130 }, C2 = { x: 200, y: 130 };
    txt(g, C1.x, C1.y, 'C'); txt(g, C2.x, C2.y, 'C');
    bond(g, C1.x, C1.y, C2.x, C2.y, 1, 12, 12);
    bond(g, C1.x, C1.y, C1.x, C1.y - 44, 1, 12, E === 'Br' ? 13 : 9); txt(g, C1.x, C1.y - 52, E);
    bond(g, C1.x, C1.y, C1.x - 44, C1.y, 1, 12, 9); txt(g, C1.x - 54, C1.y, 'H');
    bond(g, C1.x, C1.y, C1.x, C1.y + 44, 1, 12, 9); txt(g, C1.x, C1.y + 52, 'H');
    var u = pos(C2.x, C2.y, 60, 44), d = pos(C2.x, C2.y, 300, 44);
    bond(g, C2.x, C2.y, u.x, u.y, 1, 12, c2up === 'CH3' ? 14 : 9); txt(g, u.x + (c2up === 'CH3' ? 12 : 4), u.y - 6, c2up || 'H');
    bond(g, C2.x, C2.y, d.x, d.y, 1, 12, 9); txt(g, d.x + 4, d.y + 6, 'H');
    txt(g, C2.x - 16, C2.y - 20, '+', { size: 20 });
    var out = { C: [C2.x, C2.y], plus: [C2.x - 16, C2.y - 20], C1: [C1.x, C1.y] };
    if (nuc === 'Br') {
      halide(g, 350, 130, 'Br');
      if (a[0]) curly(svg, g, 329, 124, 214, 126, 34);
      out.lpBr = [331, 130]; out.Br = [350, 130];
    } else {
      // water: O at (340,130), H up-right and down-right, lone pairs on the left
      txt(g, 340, 130, 'O');
      var h1 = pos(340, 130, 50, 42), h2 = pos(340, 130, 310, 42);
      bond(g, 340, 130, h1.x, h1.y, 1, 12, 9); txt(g, h1.x + 4, h1.y - 4, 'H');
      bond(g, 340, 130, h2.x, h2.y, 1, 12, 9); txt(g, h2.x + 4, h2.y + 4, 'H');
      var l1 = pos(340, 130, 150, 20), l2 = pos(340, 130, 210, 20);
      lp(g, l1.x, l1.y, 150); lp(g, l2.x, l2.y, 210);
      if (a[0]) curly(svg, g, l1.x - 4, l1.y - 3, 214, 124, 36);
      out.lpO = [l1.x, l1.y]; out.O = [340, 130];
    }
    return out;
  };
  /** Product of addition. E on C1 (top), Nu on C2 (right). */
  FR.addProd = function (svg, g, a, E, nu, c2up, extra) {
    var C1 = { x: 130, y: 130 }, C2 = { x: 210, y: 130 };
    txt(g, C1.x, C1.y, 'C'); txt(g, C2.x, C2.y, 'C');
    bond(g, C1.x, C1.y, C2.x, C2.y, 1, 12, 12);
    bond(g, C1.x, C1.y, C1.x, C1.y - 44, 1, 12, E === 'Br' ? 13 : 9); txt(g, C1.x, C1.y - 52, E);
    bond(g, C1.x, C1.y, C1.x - 44, C1.y, 1, 12, 9); txt(g, C1.x - 54, C1.y, 'H');
    bond(g, C1.x, C1.y, C1.x, C1.y + 44, 1, 12, 9); txt(g, C1.x, C1.y + 52, 'H');
    var up = c2up || 'H';
    bond(g, C2.x, C2.y, C2.x, C2.y - 44, 1, 12, up === 'H' ? 9 : 12); txt(g, C2.x, C2.y - 52, up);
    bond(g, C2.x, C2.y, C2.x, C2.y + 44, 1, 12, 9); txt(g, C2.x, C2.y + 52, 'H');
    var out = { C2: [C2.x, C2.y] };
    if (nu === 'OH2+') {
      // protonated alcohol: O+ with two H; arrow O–H bond → O
      txt(g, 290, 130, 'O'); bond(g, C2.x, C2.y, 290, 130, 1, 12, 12);
      lp(g, 290, 111, 90);
      txt(g, 308, 150, '+', { size: 18 });
      bond(g, 290, 130, 290, 174, 1, 12, 9); txt(g, 290, 182, 'H');
      bond(g, 290, 130, 356, 130, 1, 12, 9); txt(g, 364, 130, 'H');
      if (a[0]) curly(svg, g, 326, 124, 300, 116, 16);
      out.OH = [326, 130]; out.O = [290, 130]; out.H = [364, 130];
    } else {
      bond(g, C2.x, C2.y, 296, 130, 1, 12, 8); txt(g, 291, 130, nu, { anchor: 'start' });
    }
    if (extra) txt(g, 410, 130, extra);
    return out;
  };

  /* --- Benzene + E+ ----------------------------------------------------------- */
  var BZ = { x: 165, y: 145, r: 54 };
  function hexPts(c) { var p = []; for (var i = 0; i < 6; i++) p.push(pos(c.x, c.y, 90 + 60 * i, c.r)); return p; }
  function hexagon(g, c, skipTop) {
    var p = hexPts(c);
    for (var i = 0; i < 6; i++) {
      var A = p[i], B = p[(i + 1) % 6];
      line(g, A.x, A.y, B.x, B.y);
    }
    return p;
  }
  FR.bzReact = function (svg, g, a, E) {
    hexagon(g, BZ);
    sv('circle', { cx: BZ.x, cy: BZ.y, r: 32, class: 'r34h-line' }, g);
    txt(g, 318, 60, E + '^+', { anchor: 'start' });
    if (a[0]) curly(svg, g, 182, 117, 312, 62, 34);
    return { ring: [BZ.x, BZ.y + 10], E: [326, 60], C: [BZ.x - 47, BZ.y - 27] };
  };
  FR.bzInter = function (svg, g, a, E) {
    var p = hexagon(g, BZ), top = p[0];
    // horseshoe: arc open towards the top (sp3) carbon
    var r = 32, s = pos(BZ.x, BZ.y, 140, r), e = pos(BZ.x, BZ.y, 40, r);
    sv('path', { d: 'M' + s.x.toFixed(1) + ' ' + s.y.toFixed(1) + ' A' + r + ' ' + r + ' 0 1 0 ' + e.x.toFixed(1) + ' ' + e.y.toFixed(1), class: 'r34h-line' }, g);
    txt(g, BZ.x, BZ.y + 4, '+', { size: 22 });
    var h = pos(top.x, top.y, 130, 46), ee = pos(top.x, top.y, 50, 46);
    bond(g, top.x, top.y, h.x, h.y, 1, 2, 9); txt(g, h.x - 4, h.y - 4, 'H');
    bond(g, top.x, top.y, ee.x, ee.y, 1, 2, 16); txt(g, ee.x + 14, ee.y - 6, E);
    if (a[0]) curly(svg, g, top.x - 15, top.y - 19, top.x - 13, top.y + 29, -22);
    return { CH: [top.x - 15, top.y - 17], H: [h.x - 4, h.y - 4], CE: [top.x + 15, top.y - 17], E: [ee.x + 14, ee.y - 6], ring: [BZ.x, BZ.y - 12] };
  };
  FR.bzProd = function (svg, g, a, E, extra) {
    var p = hexagon(g, BZ), top = p[0];
    sv('circle', { cx: BZ.x, cy: BZ.y, r: 32, class: 'r34h-line' }, g);
    bond(g, top.x, top.y, top.x, top.y - 44, 1, 0, 12); txt(g, top.x, top.y - 54, E);
    txt(g, 300, 145, extra || '+ H^+');
  };

  /* ==========================================================================
     Mechanism data. Built inside a function so that t() runs at widget start.
     ========================================================================== */
  function mechanisms() {
    return {
      sn2: {
        name: t('SN2: bromoethane + hydroxide ion (primary)'), set: 'sub',
        info: t('rate = k[CH₃CH₂Br][OH⁻]   (bimolecular, one step)'),
        steps: [
          { f: function (s, g) { FR.sn2React(s, g, []); }, text: t('Bromoethane is a primary halogenoalkane. Br is more electronegative than C, so the C–Br bond is polar: the carbon is δ+.') },
          { f: function (s, g) { FR.sn2React(s, g, [1]); }, text: t('Arrow 1 starts at a lone pair on the oxygen of OH⁻ and ends at the δ+ carbon. The nucleophile attacks from the side opposite the Br atom.') },
          { f: function (s, g) { FR.sn2React(s, g, [1, 1]); }, text: t('Arrow 2: at the same time, the pair of electrons in the C–Br bond moves onto the Br atom. Both arrows happen in one step.') },
          { f: FR.sn2TS, text: t('Transition state, in square brackets: the C–O bond is half made and the C–Br bond is half broken (dashed). The three other groups lie flat, in one plane. The overall charge is −1.') },
          { f: FR.sn2Prod, text: t('Products: ethanol and Br⁻. The three groups have flipped to the other side, like an umbrella turned inside out by the wind. This inversion of configuration is why SN2 is stereospecific.') }
        ]
      },
      sn1: {
        name: t('SN1: 2-bromo-2-methylpropane + hydroxide ion (tertiary)'), set: 'sub',
        info: t('rate = k[(CH₃)₃CBr]   (unimolecular, two steps)'),
        steps: [
          { f: function (s, g) { FR.sn1React(s, g, []); }, text: t('2-bromo-2-methylpropane is a tertiary halogenoalkane: the carbon bonded to Br is also bonded to three alkyl groups. The C–Br bond is polar.') },
          { f: function (s, g) { FR.sn1React(s, g, [1]); }, text: t('Step 1 (slow, rate-determining): heterolytic fission. The C–Br bond pair moves onto Br. OH⁻ takes no part in this step.') },
          { f: FR.sn1Cation, text: t('A tertiary carbocation and a bromide ion form. The carbocation is trigonal planar (120°). Three alkyl groups push electron density towards C⁺, which makes it relatively stable.') },
          { f: function (s, g) { FR.sn1Attack(s, g, [1]); }, text: t('Step 2 (fast): a lone pair on OH⁻ forms a bond to C⁺. The carbocation is flat, so the nucleophile can attack from either face.') },
          { f: FR.sn1Prod, text: t('Products: 2-methylpropan-2-ol and Br⁻. Only the halogenoalkane is in the rate-determining step, so the rate does not depend on [OH⁻].') }
        ]
      },
      hbr: {
        name: t('Ethene + hydrogen bromide'), set: 'add',
        info: t('electrophilic addition; electrophile: the δ+ H of HBr'),
        steps: [
          { f: function (s, g) { FR.addReact(s, g, [], 'HBr'); }, text: t('The C=C double bond is a region of high electron density. H–Br is polar: H is δ+.') },
          { f: function (s, g) { FR.addReact(s, g, [1], 'HBr'); }, text: t('Arrow 1 starts at the C=C bond (the π electrons) and ends at the δ+ H atom.') },
          { f: function (s, g) { FR.addReact(s, g, [1, 1], 'HBr'); }, text: t('Arrow 2: the H–Br bond breaks heterolytically. Its electron pair moves onto Br, which becomes Br⁻.') },
          { f: function (s, g) { FR.addCation(s, g, [], 'H', 'Br'); }, text: t('Intermediate: a carbocation (C⁺ has only three bonds) and a bromide ion.') },
          { f: function (s, g) { FR.addCation(s, g, [1], 'H', 'Br'); }, text: t('Arrow 3 starts at a lone pair on Br⁻ and ends at C⁺.') },
          { f: function (s, g) { FR.addProd(s, g, [], 'H', 'Br'); }, text: t('Product: bromoethane, CH₃CH₂Br. H and Br have added across the double bond.') }
        ]
      },
      br2: {
        name: t('Ethene + bromine'), set: 'add',
        info: t('electrophilic addition; electrophile: the δ+ end of Br₂ (induced dipole)'),
        steps: [
          { f: function (s, g) { FR.addReact(s, g, [], 'BrBr'); }, text: t('Br₂ is not polar on its own. As it nears the electron-rich C=C, the π electrons repel the electrons in Br–Br. This induces a dipole: the nearer Br becomes δ+.') },
          { f: function (s, g) { FR.addReact(s, g, [1, 1], 'BrBr'); }, text: t('Arrow 1: from the C=C bond to the δ+ Br. Arrow 2: the Br–Br bond pair moves onto the far Br atom, forming Br⁻.') },
          { f: function (s, g) { FR.addCation(s, g, [], 'Br', 'Br'); }, text: t('Intermediate: a carbocation with Br on the other carbon, and a bromide ion.') },
          { f: function (s, g) { FR.addCation(s, g, [1], 'Br', 'Br'); }, text: t('A lone pair on Br⁻ forms a bond to C⁺.') },
          { f: function (s, g) { FR.addProd(s, g, [], 'Br', 'Br'); }, text: t('Product: 1,2-dibromoethane, CH₂BrCH₂Br. This is why bromine water is decolourized by alkenes.') }
        ]
      },
      h2o: {
        name: t('Ethene + water (acid catalyst)'), set: 'add',
        info: t('electrophilic addition; electrophile: H⁺ from the acid catalyst'),
        steps: [
          { f: function (s, g) { FR.addReact(s, g, [], 'H+'); }, text: t('Water alone does not react. An acid catalyst (for example H₂SO₄ or H₃PO₄) provides H⁺, which is the electrophile.') },
          { f: function (s, g) { FR.addReact(s, g, [1], 'H+'); }, text: t('Arrow 1: from the C=C bond to H⁺.') },
          { f: function (s, g) { FR.addCation(s, g, [1], 'H', 'H2O'); }, text: t('A carbocation forms. A lone pair on the O of a water molecule forms a bond to C⁺. Water is the nucleophile.') },
          { f: function (s, g) { FR.addProd(s, g, [1], 'H', 'OH2+'); }, text: t('The oxygen now has three bonds and a positive charge. The electron pair of one O–H bond moves onto O, releasing H⁺.') },
          { f: function (s, g) { FR.addProd(s, g, [], 'H', 'OH', 'H', '+ H^+'); }, text: t('Product: ethanol. H⁺ is given back, so it is a catalyst: used in step 1 and regenerated in the last step.') }
        ]
      },
      prop: {
        name: t('Propene + hydrogen bromide (unsymmetrical)'), set: 'add',
        info: t('major product from the more stable (secondary) carbocation'),
        steps: [
          { f: function (s, g) { FR.addReact(s, g, [], 'HBr', 'CH3'); }, text: t('Propene is unsymmetrical: the two carbons of C=C carry different groups. H can add to either carbon.') },
          { f: function (s, g) { FR.addReact(s, g, [1, 1], 'HBr', 'CH3'); }, text: t('H adds to the CH₂ carbon (C1). The positive charge is left on the middle carbon (C2).') },
          { f: function (s, g) { FR.addCation(s, g, [], 'H', 'Br', 'CH3'); }, text: t('This is a secondary carbocation: C⁺ carries two alkyl groups. Alkyl groups push electron density towards C⁺ (positive inductive effect), so it is more stable than the primary carbocation that would form if H added to C2.') },
          { f: function (s, g) { FR.addCation(s, g, [1], 'H', 'Br', 'CH3'); }, text: t('Br⁻ attacks the secondary carbocation.') },
          { f: function (s, g) { FR.addProd(s, g, [], 'H', 'Br', 'CH3'); }, text: t('Major product: 2-bromopropane. The minor product, 1-bromopropane, comes from the less stable primary carbocation.') }
        ]
      },
      bz: {
        name: t('Benzene + an electrophile E⁺'), set: 'arene',
        info: t('electrophilic substitution: E replaces one H'),
        steps: [
          { f: function (s, g) { FR.bzReact(s, g, [], 'E'); }, text: t('Benzene has six delocalized π electrons above and below the ring: a region of high electron density that attracts the positive electrophile E⁺.') },
          { f: function (s, g) { FR.bzReact(s, g, [1], 'E'); }, text: t('Arrow 1 starts at the delocalized ring (the π electrons) and ends at E⁺.') },
          { f: function (s, g) { FR.bzInter(s, g, [], 'E'); }, text: t('Intermediate: one carbon is now bonded to both H and E. Delocalization is partly broken: the horseshoe covers five carbons and carries the + charge. The horseshoe is open towards the carbon bonded to H and E.') },
          { f: function (s, g) { FR.bzInter(s, g, [1], 'E'); }, text: t('Arrow 2 starts at the C–H bond and ends in the ring. H leaves as H⁺.') },
          { f: function (s, g) { FR.bzProd(s, g, [], 'E'); }, text: t('Product: C₆H₅E and H⁺. The delocalized ring is restored, which is why benzene substitutes rather than adds.') }
        ]
      },
      no2: {
        name: t('Benzene + NO₂⁺ (nitration, an example)'), set: 'arene',
        info: t('example: E⁺ = NO₂⁺ from concentrated HNO₃ and H₂SO₄'),
        steps: [
          { f: function (s, g) { FR.bzReact(s, g, [], 'NO2'); }, text: t('In nitration the electrophile is the nitronium ion, NO₂⁺. A mixture of concentrated nitric and sulfuric acids produces it.') },
          { f: function (s, g) { FR.bzReact(s, g, [1], 'NO2'); }, text: t('Arrow 1: from the delocalized ring to NO₂⁺ (it ends at the N atom).') },
          { f: function (s, g) { FR.bzInter(s, g, [1], 'NO2'); }, text: t('Intermediate with the + horseshoe. Arrow 2: the C–H bond pair moves into the ring and H⁺ leaves.') },
          { f: function (s, g) { FR.bzProd(s, g, [], 'NO2', '+ H^+'); }, text: t('Product: nitrobenzene, C₆H₅NO₂. The H⁺ joins HSO₄⁻ to give back H₂SO₄, so sulfuric acid is a catalyst.') }
        ]
      }
    };
  }

  /* ==========================================================================
     r3-4h.mechanism — stepper
     ========================================================================== */
  S1.widgets.register('r3-4h.mechanism', function (w) {
    var M = mechanisms(), set = w.options.set || 'all';
    var ids = Object.keys(M).filter(function (k) { return set === 'all' || M[k].set === set; });
    var cur = ids.indexOf(w.options.start) >= 0 ? w.options.start : ids[0], step = 0, fitted = null;
    var sel = w.select({ label: t('Mechanism'), options: ids.map(function (k) { return { value: k, label: M[k].name }; }), value: cur, onChange: function (v) { cur = v; step = 0; update(); } });
    var back = w.button(t('Back'), function () { if (step > 0) { step--; update(); } });
    var next = w.button(t('Next step'), function () { if (step < M[cur].steps.length - 1) { step++; update(); } }, { primary: true });
    var again = w.button(t('Start again'), function () { step = 0; update(); });
    var setStep = w.readoutItem(t('Step')), setInfo = w.readoutItem(t('Key facts'), { text: true }), setText = w.readoutItem(t('What happens'), { text: true });
    var svg = newSvg(w.stage, '0 0 480 240', '');
    var g = sv('g', null, svg);
    function update() {
      var m = M[cur], s = m.steps[step];
      if (fitted !== cur) {
        fitView(svg, g, function (measure) { m.steps.forEach(function (st) { clear(g); st.f(svg, g, [1, 1, 1]); measure(); }); }, '0 0 480 240');
        fitted = cur;
      }
      clear(g); s.f(svg, g, [1, 1, 1]);
      svg.setAttribute('aria-label', t('Mechanism diagram: {name}, step {n} of {total}. {text}', { name: m.name, n: step + 1, total: m.steps.length, text: s.text }));
      setStep(t('{n} of {total}', { n: step + 1, total: m.steps.length }));
      setInfo(m.info); setText(s.text);
      back.disabled = step === 0; next.disabled = step === m.steps.length - 1;
    }
    void sel; void again;
    update();
  });

  /* ==========================================================================
     r3-4h.arrows — draw the arrow
     Each task: a frame, the arrows needed [{from, to, draw}], the clickable
     spots, and specific feedback for wrong choices.
     ========================================================================== */
  function arrowTasks() {
    return [
      {
        id: 'bf3', name: t('Lewis acid–base: NH₃ + BF₃'),
        intro: t('Ammonia reacts with boron trifluoride to form a coordination bond. Draw the one curly arrow.'),
        draw: function (svg, g) {
          // NH3 on the left, BF3 on the right
          txt(g, 110, 120, 'N'); lp(g, 129, 120, 0);
          [90, 180, 270].forEach(function (ang) { var q = pos(110, 120, ang, 44); bond(g, 110, 120, q.x, q.y, 1, 12, 9); txt(g, q.x, q.y, 'H'); });
          txt(g, 290, 120, 'B');
          [90, 330, 210].forEach(function (ang) { var q = pos(290, 120, ang, 48); bond(g, 290, 120, q.x, q.y, 1, 12, 12); txt(g, q.x, q.y, 'F'); });
          var f1 = pos(290, 120, 90, 48), f2 = pos(290, 120, 330, 48), f3 = pos(290, 120, 210, 48);
          [[f1, 90], [f2, 330], [f3, 210]].forEach(function (fa) {
            [0, 90, -90].forEach(function (d) { var q = pos(fa[0].x, fa[0].y, fa[1] + d, 18); lp(g, q.x, q.y, fa[1] + d); });
          });
          var lf = pos(f3.x, f3.y, 210, 18);
          return { lpN: [131, 120], N: [110, 120], NH: [110, 98], B: [290, 120], F: [f2.x, f2.y], lpF: [lf.x, lf.y] };
        },
        arrows: [{ from: 'lpN', to: 'B', path: [134, 112, 276, 112, 30] }],
        spots: [['lpN', t('lone pair on N')], ['N', t('N atom')], ['NH', t('N–H bond')], ['B', t('B atom')], ['F', t('F atom')], ['lpF', t('lone pair on F')]],
        start: { N: t('Start at the electrons, not the atom: the lone pair on N is drawn as two dots.'), NH: t('No N–H bond breaks. NH₃ keeps all three of its bonds and uses its lone pair.'), B: t('B has no lone pair: in BF₃ it has only six outer electrons. B accepts the pair, so the arrow ends here.'), F: t('Start at a pair of electrons, not at an atom.'), lpF: t('F has lone pairs, but here BF₃ is the electron-pair acceptor. The donor is the other molecule.') },
        end: { N: t('The arrow ends where the new bond forms: at the acceptor atom.'), NH: t('The arrow ends at the atom that accepts the pair.'), F: t('F already has a full octet. Look for the electron-deficient atom.'), lpF: t('The arrow ends at an atom that can accept a pair. That is not F.'), lpN: t('That is where the arrow starts.') },
        done: t('NH₃ is the Lewis base (electron-pair donor). BF₃ is the Lewis acid (electron-pair acceptor). The new N–B bond is a coordination bond.')
      },
      {
        id: 'cu', name: t('Ligand + metal ion: H₂O + Cu²⁺'),
        intro: t('A water molecule bonds to a copper(II) ion as a ligand. Draw the one curly arrow.'),
        draw: function (svg, g) {
          txt(g, 120, 120, 'O'); lp(g, 139, 112, 20); lp(g, 139, 130, 340);
          var h1 = pos(120, 120, 135, 44), h2 = pos(120, 120, 225, 44);
          bond(g, 120, 120, h1.x, h1.y, 1, 12, 9); txt(g, h1.x - 4, h1.y - 4, 'H');
          bond(g, 120, 120, h2.x, h2.y, 1, 12, 9); txt(g, h2.x - 4, h2.y + 4, 'H');
          txt(g, 310, 120, 'Cu^2+');
          return { lpO: [141, 112], O: [120, 120], OH: [105, 135], H: [h1.x - 4, h1.y - 4], Cu: [302, 120] };
        },
        arrows: [{ from: 'lpO', to: 'Cu', path: [146, 106, 288, 112, 30] }],
        spots: [['lpO', t('lone pair on O')], ['O', t('O atom')], ['OH', t('O–H bond')], ['H', t('H atom')], ['Cu', t('Cu²⁺ ion')]],
        start: { O: t('Start at the lone pair on O, not the atom itself.'), OH: t('No O–H bond breaks. The water molecule stays whole and uses a lone pair.'), H: t('H has no lone pair, so it cannot donate a pair.'), Cu: t('Cu²⁺ is the electron-pair acceptor, so the arrow ends here. A ligand is the donor, never the metal ion.') },
        end: { O: t('The arrow ends at the acceptor: the metal ion.'), OH: t('The arrow ends at the metal ion that accepts the pair.'), H: t('H is not the acceptor here.'), lpO: t('That is where the arrow starts.') },
        done: t('Water is the ligand and the Lewis base. Cu²⁺ is the Lewis acid. Six such coordination bonds give [Cu(H₂O)₆]²⁺.')
      },
      {
        id: 'sn2', name: t('SN2: OH⁻ + bromoethane'),
        intro: t('Draw the two curly arrows of the SN2 mechanism, in order.'),
        draw: function (svg, g) { return FR.sn2React(svg, g, []); },
        arrows: [{ from: 'lpO', to: 'C', path: [84, 113, 190, 112, 34] }, { from: 'CBr', to: 'Br', path: [248, 113, 296, 103, 20] }],
        spots: [['lpO', t('lone pair on O')], ['OH', t('O–H bond')], ['C', t('C atom bonded to Br')], ['CBr', t('C–Br bond')], ['Br', t('Br atom')], ['CH', t('C–H bond')]],
        start: { OH: t('The O–H bond does not break. OH⁻ uses a lone pair on O.'), C: t('The δ+ carbon is attacked; it does not give electrons. Start at the nucleophile.'), Br: t('Br does not give electrons to anything here. It leaves with the C–Br bond pair.'), CH: t('C–H bonds are not involved in this mechanism.') },
        end: { OH: t('The arrow ends at the atom that forms the new bond: the δ+ carbon.'), Br: t('The first arrow forms the new C–O bond, so it ends at carbon.'), CH: t('End at the carbon atom itself.'), lpO: t('That is where the arrow starts.') },
        start2: { lpO: t('The first arrow already starts there. The second arrow shows the bond that breaks.'), C: t('An atom cannot be the start. Which bond breaks?'), Br: t('Start at the bond that breaks, not at an atom.') },
        end2: { C: t('The C–Br pair moves away from carbon, onto Br.'), lpO: t('The C–Br pair moves onto the leaving group.'), CH: t('The pair moves onto the leaving group, Br.') },
        done: t('Arrow 1: lone pair on O → C. Arrow 2: C–Br bond → Br. Both happen in one step, through a transition state.')
      },
      {
        id: 'sn1', name: t('SN1 step 1: heterolytic fission'),
        intro: t('Draw the curly arrow for the slow first step of the SN1 mechanism of 2-bromo-2-methylpropane.'),
        draw: function (svg, g) { return FR.sn1React(svg, g, []); },
        arrows: [{ from: 'CBr', to: 'Br', path: [240, 113, 305, 106, 24] }],
        spots: [['C', t('central C atom')], ['CBr', t('C–Br bond')], ['Br', t('Br atom')], ['CC', t('C–CH₃ bond')]],
        start: { C: t('Start at the bond that breaks, not at an atom.'), Br: t('Br is where the electrons go, so the arrow ends here.'), CC: t('The C–C bonds stay. Only the polar C–Br bond breaks.') },
        end: { C: t('Br is more electronegative, so it takes both electrons. The arrow points to Br.'), CC: t('The pair moves onto the leaving group, Br.') },
        done: t('Both bonding electrons go to Br: heterolytic fission gives Br⁻ and a tertiary carbocation. This is the rate-determining step.')
      },
      {
        id: 'hbr', name: t('Ethene + HBr: first step'),
        intro: t('Draw the two curly arrows of the first step of the addition of HBr to ethene.'),
        draw: function (svg, g) { return FR.addReact(svg, g, [], 'HBr'); },
        arrows: [{ from: 'CC', to: 'E', path: [180, 142, 280, 84, 40] }, { from: 'EBr', to: 'Br', path: [330, 58, 378, 24, 24] }],
        spots: [['CC', t('C=C double bond')], ['C1', t('left C atom')], ['E', t('H atom of HBr')], ['EBr', t('H–Br bond')], ['Br', t('Br atom')]],
        start: { C1: t('Start at the π electrons of the double bond, not at a carbon atom.'), E: t('The δ+ H accepts electrons. It is where an arrow ends.'), EBr: t('That is the second arrow. Which electrons attack the H first?'), Br: t('Br receives electrons; it does not give them here.') },
        end: { C1: t('The C=C electrons move towards the electrophile, not onto a carbon.'), Br: t('The π electrons attack the δ+ end of HBr, which is H.'), CC: t('That is where the arrow starts.'), EBr: t('End at the atom that forms the new bond.') },
        start2: { CC: t('Arrow 1 starts there. Arrow 2 shows the H–Br bond breaking.'), E: t('Start at the bond that breaks.'), Br: t('Start at the bond that breaks.') },
        end2: { E: t('The H–Br pair moves away from H, onto Br.'), CC: t('The H–Br pair moves onto Br.'), C1: t('The H–Br pair moves onto Br.') },
        done: t('Arrow 1: C=C → H. Arrow 2: H–Br bond → Br. A carbocation and Br⁻ form.')
      },
      {
        id: 'cat', name: t('Carbocation + Br⁻'),
        intro: t('Draw the curly arrow for the second step of the addition of HBr to ethene.'),
        draw: function (svg, g) { return FR.addCation(svg, g, [], 'H', 'Br'); },
        arrows: [{ from: 'lpBr', to: 'C', path: [329, 124, 214, 126, 34] }],
        spots: [['lpBr', t('lone pair on Br⁻')], ['Br', t('Br⁻ ion')], ['C', t('C⁺ atom')], ['plus', t('positive charge')], ['C1', t('the other C atom')]],
        start: { Br: t('Start at one of the lone pairs on Br⁻, drawn as two dots.'), C: t('C⁺ is electron-deficient: it accepts the pair.'), plus: t('A positive charge has no electrons to give. Never start an arrow at +.'), C1: t('That carbon is not involved in this step.') },
        end: { C1: t('The pair goes to the carbon with the positive charge.'), plus: t('Draw the arrow to the C atom itself.'), lpBr: t('That is where the arrow starts.') },
        done: t('A lone pair on Br⁻ forms a bond to C⁺. Product: bromoethane.')
      },
      {
        id: 'bz', name: t('Benzene + E⁺'),
        intro: t('Draw the curly arrow for the attack of benzene on the electrophile E⁺.'),
        draw: function (svg, g) { return FR.bzReact(svg, g, [], 'E'); },
        arrows: [{ from: 'ring', to: 'E', path: [182, 117, 312, 62, 34] }],
        spots: [['ring', t('delocalized ring (π electrons)')], ['C', t('a ring C atom')], ['E', t('E⁺')]],
        start: { C: t('The electrons that attack are the delocalized π electrons. Start at the ring, not at one atom.'), E: t('E⁺ is the electron-pair acceptor, so the arrow ends here.') },
        end: { C: t('The arrow ends at the electrophile.'), ring: t('That is where the arrow starts.') },
        done: t('The delocalized π electrons attack E⁺. A positively charged intermediate forms.')
      },
      {
        id: 'bzH', name: t('Benzene intermediate loses H⁺'),
        intro: t('Draw the curly arrow that restores the delocalized ring.'),
        draw: function (svg, g) { return FR.bzInter(svg, g, [], 'E'); },
        arrows: [{ from: 'CH', to: 'ring', path: [150, 72, 152, 120, -22] }],
        spots: [['CH', t('C–H bond')], ['H', t('H atom')], ['CE', t('C–E bond')], ['E', t('E atom')], ['ring', t('the ring')]],
        start: { H: t('Start at the bond that breaks, not at the H atom.'), CE: t('E stays. It is H that leaves.'), E: t('E stays bonded to the ring.'), ring: t('The ring receives the pair; that is where the arrow ends.') },
        end: { H: t('H leaves as H⁺, without the electrons. The pair stays in the ring.'), E: t('The pair moves into the ring, not to E.'), CE: t('The pair moves into the ring.'), CH: t('That is where the arrow starts.') },
        done: t('The C–H bond pair moves into the ring, H⁺ leaves, and the delocalized π system is restored.')
      }
    ];
  }

  S1.widgets.register('r3-4h.arrows', function (w) {
    var TASKS = arrowTasks(), ti = 0, k = 0, phase = 'start', chosen = null, done = false, fitted = -1;
    TASKS.forEach(function (x, i) { if (x.id === w.options.start) ti = i; });
    var sel = w.select({ label: t('Reaction'), options: TASKS.map(function (x, i) { return { value: String(i), label: x.name }; }), value: String(ti), onChange: function (v) { ti = Number(v); reset(); } });
    w.button(t('Try again'), function () { reset(); });
    w.button(t('Next reaction'), function () { ti = (ti + 1) % TASKS.length; sel.set(String(ti)); reset(); }, { primary: true });
    var setTask = w.readoutItem(t('Task'), { text: true }), setDo = w.readoutItem(t('Now choose'), { text: true });
    var svg = newSvg(w.stage, '0 0 480 240', '');
    var g = sv('g', null, svg), hits = sv('g', null, svg);
    var fb = el('div', { class: 'feedback', 'aria-live': 'polite' }); w.stage.appendChild(fb);
    var coords = {};

    function say(kind, html) { fb.className = 'feedback' + (kind ? ' feedback--' + kind : ''); fb.innerHTML = html; }
    function task() { return TASKS[ti]; }
    function drawArrows() {
      var T = task();
      for (var i = 0; i < k; i++) { var p = T.arrows[i].path; curly(svg, g, p[0], p[1], p[2], p[3], p[4]); }
    }
    function render() {
      var T = task();
      clear(g); clear(hits);
      if (fitted !== ti) {
        fitView(svg, g, function (measure) {
          T.draw(svg, g); T.arrows.forEach(function (A) { var q = A.path; curly(svg, g, q[0], q[1], q[2], q[3], q[4]); });
          measure();
        }, '0 0 480 240');
        fitted = ti;
      }
      coords = T.draw(svg, g) || {};
      drawArrows();
      T.spots.forEach(function (s) {
        var c = coords[s[0]]; if (!c) return;
        var h = sv('g', { class: 'r34h-hit', tabindex: '0', role: 'button', 'aria-pressed': String(chosen === s[0]) }, hits);
        h.setAttribute('aria-label', s[1]);
        var r = s[0] === 'ring' ? 22 : 13;
        sv('circle', { cx: c[0], cy: c[1], r: r, class: 'r34h-hit__ring' }, h);
        function go() { pick(s[0], s[1]); }
        h.addEventListener('click', go);
        h.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
      });
      svg.setAttribute('aria-label', t('Reaction diagram: {name}. {n} of {total} arrows drawn.', { name: T.name, n: k, total: T.arrows.length }));
      setTask(T.intro);
      if (done) setDo(t('Done. Choose another reaction.'));
      else setDo(phase === 'start' ? t('Arrow {n}: where does it start?', { n: k + 1 }) : t('Arrow {n}: where does it end?', { n: k + 1 }));
    }
    function pick(id, label) {
      if (done) return;
      var T = task(), A = T.arrows[k];
      if (phase === 'start') {
        if (id === A.from) { chosen = id; phase = 'end'; say('right', '<span class="feedback__label">' + t('Good start') + '</span>' + t('{what}: electrons move from here.', { what: label })); }
        else {
          var msg = (k > 0 && T.start2 && T.start2[id]) || T.start[id] || noEMsg();
          say('wrong', '<span class="feedback__label">' + t('Not there') + '</span>' + msg);
        }
      } else {
        if (id === A.to) {
          k++; chosen = null; phase = 'start';
          if (k >= T.arrows.length) { done = true; say('right', '<span class="feedback__label">' + t('Correct') + '</span>' + T.done); }
          else say('right', '<span class="feedback__label">' + t('Arrow {n} is right', { n: k }) + '</span>' + t('Now draw the next arrow.'));
        } else {
          var m2 = (k > 0 && T.end2 && T.end2[id]) || T.end[id] || t('An arrow ends where the pair of electrons goes: at the atom that forms a new bond, or at the atom that takes the pair.');
          say('wrong', '<span class="feedback__label">' + t('Not there') + '</span>' + m2);
        }
      }
      render();
    }
    function noEMsg() { return t('An arrow shows a pair of electrons moving, so it must start where electrons are: a lone pair, a bond, or a negative ion\'s lone pair. It cannot start at an atom or at a positive charge.'); }
    function reset() { k = 0; phase = 'start'; chosen = null; done = false; say('', ''); render(); }
    reset();
  });

  /* ==========================================================================
     r3-4h.complex — complex-ion charge builder and self-test
     ========================================================================== */
  function metals() {
    return [
      { id: 'Cr3', sym: 'Cr', ox: 3 }, { id: 'Mn2', sym: 'Mn', ox: 2 }, { id: 'Fe2', sym: 'Fe', ox: 2 }, { id: 'Fe3', sym: 'Fe', ox: 3 },
      { id: 'Co2', sym: 'Co', ox: 2 }, { id: 'Co3', sym: 'Co', ox: 3 }, { id: 'Ni2', sym: 'Ni', ox: 2 }, { id: 'Cu1', sym: 'Cu', ox: 1 }, { id: 'Cu2', sym: 'Cu', ox: 2 }
    ];
  }
  var LIG = {
    H2O: { f: 'H2O', q: 0, donor: 'O' }, NH3: { f: 'NH3', q: 0, donor: 'N' }, Cl: { f: 'Cl', q: -1, donor: 'Cl' },
    CN: { f: 'CN', q: -1, donor: 'C' }, OH: { f: 'OH', q: -1, donor: 'O' }
  };
  function sgn(n) { return n > 0 ? '+' + n : n < 0 ? '−' + (-n) : '0'; }
  function chargeSup(n) { return n === 0 ? '' : (Math.abs(n) === 1 ? '' : Math.abs(n)) + (n > 0 ? '+' : '−'); }
  function ligHtml(id, n) {
    var L = LIG[id], body = L.f.replace(/(\d)/g, '<sub>$1</sub>');
    var multi = L.f.length > 2 || id === 'OH' || id === 'CN';
    return n ? (multi ? '(' + body + ')' : body) + (n > 1 ? '<sub>' + n + '</sub>' : '') : '';
  }
  function complexHtml(sym, l1, n1, l2, n2, q) {
    var s = '[' + sym + ligHtml(l1, n1) + (l2 && n2 ? ligHtml(l2, n2) : '') + ']';
    var c = chargeSup(q);
    return '<span class="r34h-f" data-i18n="off">' + s + (c ? '<sup>' + c + '</sup>' : '') + '</span>';
  }
  function parseCharge(s) {
    s = String(s).replace(/\s+/g, '').replace(/[−–]/g, '-');
    if (s === '0') return 0;
    var m = /^([+-])?(\d+)?([+-])?$/.exec(s);
    if (!m || (!m[1] && !m[3] && !m[2])) return null;
    if (m[1] && m[3]) return null;
    var n = m[2] ? Number(m[2]) : 1, sign = m[1] || m[3] || '+';
    if (!m[1] && !m[3]) sign = '+';
    return sign === '-' ? -n : n;
  }

  S1.widgets.register('r3-4h.complex', function (w) {
    var MET = metals(), ligOpts = [
      { value: 'H2O', label: t('H₂O (charge 0)') }, { value: 'NH3', label: t('NH₃ (charge 0)') },
      { value: 'Cl', label: t('Cl⁻ (charge −1)') }, { value: 'CN', label: t('CN⁻ (charge −1)') }, { value: 'OH', label: t('OH⁻ (charge −1)') }
    ];
    var mSel = w.select({ label: t('Metal ion'), options: MET.map(function (m) { return { value: m.id, label: m.sym + (m.ox > 1 ? '⁰¹²³⁴'.charAt(m.ox) : '') + '⁺  (' + t('oxidation state {s}', { s: sgn(m.ox) }) + ')' }; }), value: 'Fe3', onChange: update });
    var l1 = w.select({ label: t('Ligand 1'), options: ligOpts, value: 'H2O', onChange: update });
    var n1 = w.slider({ label: t('How many of ligand 1'), min: 0, max: 6, step: 1, value: 6, onInput: function () { limit(); update(); } });
    var l2 = w.select({ label: t('Ligand 2'), options: ligOpts, value: 'Cl', onChange: update });
    var n2 = w.slider({ label: t('How many of ligand 2'), min: 0, max: 6, step: 1, value: 0, onInput: function () { limit(2); update(); } });
    var setF = w.readoutItem(t('Complex')), setSum = w.readoutItem(t('Working'), { text: true }), setQ = w.readoutItem(t('Charge on the complex'));
    var svg = newSvg(w.stage, '100 15 280 225', '');
    var g = sv('g', null, svg);
    var note = el('p', { class: 'small muted r34h-note' }); w.stage.appendChild(note);

    function limit(which) {
      if (n1.value + n2.value > 6) { if (which === 2) n1.set(6 - n2.value, true); else n2.set(6 - n1.value, true); }
    }
    function metal() { return MET.filter(function (m) { return m.id === mSel.value; })[0]; }
    function update() {
      var M = metal(), a = l1.value, b = l2.value, na = n1.value, nb = n2.value;
      if (a === b) { na = Math.min(6, na + nb); nb = 0; }
      var q = M.ox + na * LIG[a].q + nb * LIG[b].q, total = na + nb;
      setF(complexHtml(M.sym, a, na, b, nb, q));
      var parts = [sgn(M.ox)];
      if (na) parts.push(na + ' × (' + sgn(LIG[a].q) + ')');
      if (nb) parts.push(nb + ' × (' + sgn(LIG[b].q) + ')');
      setSum(parts.join(' + ') + ' = ' + sgn(q));
      setQ(q === 0 ? t('0 (a neutral complex)') : sgn(q));
      // drawing: metal in the centre, ligands around it, each with a coordination-bond arrow
      clear(g);
      var C = { x: 240, y: 125 };
      txt(g, C.x, C.y, M.sym + '^' + (M.ox > 1 ? M.ox : '') + '+', { size: 20 });
      var list = [];
      for (var i = 0; i < na; i++) list.push(a);
      for (i = 0; i < nb; i++) list.push(b);
      var angles = total === 6 ? [90, 30, 330, 270, 210, 150] : total === 5 ? [90, 18, 306, 234, 162] : total === 4 ? [45, 315, 225, 135] : total === 3 ? [90, 330, 210] : total === 2 ? [0, 180] : [0];
      list.forEach(function (id, j) {
        var L = LIG[id], ang = angles[j], far = pos(C.x, C.y, ang, 92), near = pos(C.x, C.y, ang, 30), from = pos(C.x, C.y, ang, 72);
        sv('line', { x1: from.x.toFixed(1), y1: from.y.toFixed(1), x2: near.x.toFixed(1), y2: near.y.toFixed(1), class: 'r34h-bond', 'marker-end': 'url(#' + svg._ah2 + ')' }, g);
        // ligand formula with the donor atom nearest the metal
        var label = L.f, anchor = 'middle', dx = 0;
        if (id === 'H2O') label = Math.cos(ang * Math.PI / 180) < -0.3 ? 'H2O' : 'OH2';
        if (id === 'NH3') label = Math.cos(ang * Math.PI / 180) < -0.3 ? 'H3N' : 'NH3';
        if (id === 'OH') label = Math.cos(ang * Math.PI / 180) < -0.3 ? 'HO' : 'OH';
        if (id === 'CN') label = Math.cos(ang * Math.PI / 180) < -0.3 ? 'NC' : 'CN';
        if (Math.cos(ang * Math.PI / 180) > 0.3) { anchor = 'start'; dx = -10; } else if (Math.cos(ang * Math.PI / 180) < -0.3) { anchor = 'end'; dx = 10; }
        txt(g, far.x + dx, far.y, label + (L.q < 0 ? '^−' : ''), { anchor: anchor, size: 18 });
      });
      if (total === 0) word(g, 240, 200, t('Add at least one ligand.'), { size: 15 });
      svg.setAttribute('aria-label', t('Sketch of the complex: the metal ion in the centre with {n} ligands. Each ligand donates a lone pair to the metal ion through a coordination bond, drawn as an arrow.', { n: total }));
      note.innerHTML = t('Each arrow is a coordination bond: the ligand gives both electrons. The flat sketch does not show the real 3-D shape.');
    }

    /* self-test */
    var box = el('div', { class: 'r34h-test' });
    w.stage.appendChild(box);
    var qP = el('p', { class: 'r34h-test__q' }), inp = el('input', { class: 'input r34h-test__in', type: 'text', inputmode: 'text', autocomplete: 'off', 'aria-label': t('Your answer') });
    var chk = el('button', { class: 'btn btn--small btn--primary', type: 'button', text: t('Check') });
    var nq = el('button', { class: 'btn btn--small', type: 'button', text: t('New question') });
    var qfb = el('div', { class: 'feedback', 'aria-live': 'polite' });
    box.appendChild(el('p', { class: 'r34h-test__h', text: t('Test yourself') }));
    box.appendChild(qP);
    box.appendChild(el('div', { class: 'r34h-test__row' }, [inp, chk, nq]));
    box.appendChild(qfb);
    var Q = null;
    function newQ() {
      var M = MET[Math.floor(Math.random() * MET.length)], ids = Object.keys(LIG);
      var a = ids[Math.floor(Math.random() * ids.length)], b = ids[Math.floor(Math.random() * ids.length)];
      var tot = Math.random() < 0.3 ? 4 : 6, na = 1 + Math.floor(Math.random() * tot), nb = tot - na;
      if (a === b) { na = tot; nb = 0; }
      var q = M.ox + na * LIG[a].q + nb * LIG[b].q, askOx = Math.random() < 0.4;
      Q = { M: M, a: a, b: b, na: na, nb: nb, q: q, askOx: askOx };
      var shown = askOx ? complexHtml(M.sym, a, na, b, nb, q) : complexHtml(M.sym, a, na, b, nb, 0).replace(']</span>', ']<sup>?</sup></span>');
      qP.innerHTML = askOx
        ? t('Deduce the oxidation state of the metal in {c}.', { c: shown })
        : t('The metal ion is {m} (oxidation state {s}). Deduce the charge on {c}.', { m: '<span class="r34h-f" data-i18n="off">' + M.sym + '<sup>' + (M.ox > 1 ? M.ox : '') + '+</sup></span>', s: sgn(M.ox), c: shown });
      inp.value = ''; qfb.className = 'feedback'; qfb.innerHTML = '';
    }
    function check() {
      if (!Q) return;
      var v = parseCharge(inp.value);
      if (v === null) { qfb.className = 'feedback feedback--partial'; qfb.innerHTML = t('Type a whole number with its sign, for example +2, −3 or 0.'); return; }
      var want = Q.askOx ? Q.M.ox : Q.q;
      var lig = Q.na * LIG[Q.a].q + Q.nb * LIG[Q.b].q;
      var work = Q.askOx ? t('oxidation state = charge on complex − sum of ligand charges = {q} − ({l}) = {x}', { q: sgn(Q.q), l: sgn(lig), x: sgn(Q.M.ox) })
        : t('charge = metal ion charge + sum of ligand charges = {m} + ({l}) = {x}', { m: sgn(Q.M.ox), l: sgn(lig), x: sgn(Q.q) });
      if (v === want) { qfb.className = 'feedback feedback--right'; qfb.innerHTML = '<span class="feedback__label">' + t('Correct') + '</span>' + work; }
      else if (v === -want && want !== 0) { qfb.className = 'feedback feedback--wrong'; qfb.innerHTML = '<span class="feedback__label">' + t('Check the sign') + '</span>' + t('The size is right but the sign is not. Add the charges with their signs.'); }
      else if (!Q.askOx && v === Q.M.ox) { qfb.className = 'feedback feedback--wrong'; qfb.innerHTML = '<span class="feedback__label">' + t('Not yet') + '</span>' + t('That is the charge of the metal ion alone. Now add the charges of the ligands: neutral ligands add 0, each anion ligand adds −1.'); }
      else { qfb.className = 'feedback feedback--wrong'; qfb.innerHTML = '<span class="feedback__label">' + t('Not yet') + '</span>' + work; }
    }
    chk.addEventListener('click', check);
    nq.addEventListener('click', newQ);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); check(); } });
    update(); newQ();
  });

  /* ==========================================================================
     r3-4h.carbocation — which carbocation, which product?
     ========================================================================== */
  function alkenes() {
    // Each carbocation: the three groups on C+ (drawn up, lower left, lower right) and the product it gives.
    return [
      { id: 'propene', name: t('propene, CH₂=CHCH₃'),
        c: [{ g: ['CH3', 'H', 'CH3'], f: 'CH3C+HCH3', P: { Br: ['CH3CHBrCH3', t('2-bromopropane')], Cl: ['CH3CHClCH3', t('2-chloropropane')], OH: ['CH3CH(OH)CH3', t('propan-2-ol')] } },
            { g: ['CH2CH3', 'H', 'H'], f: '+CH2CH2CH3', P: { Br: ['CH3CH2CH2Br', t('1-bromopropane')], Cl: ['CH3CH2CH2Cl', t('1-chloropropane')], OH: ['CH3CH2CH2OH', t('propan-1-ol')] } }] },
      { id: 'but1', name: t('but-1-ene, CH₂=CHCH₂CH₃'),
        c: [{ g: ['CH2CH3', 'H', 'CH3'], f: 'CH3C+HCH2CH3', P: { Br: ['CH3CHBrCH2CH3', t('2-bromobutane')], Cl: ['CH3CHClCH2CH3', t('2-chlorobutane')], OH: ['CH3CH(OH)CH2CH3', t('butan-2-ol')] } },
            { g: ['CH2CH2CH3', 'H', 'H'], f: '+CH2CH2CH2CH3', P: { Br: ['CH3CH2CH2CH2Br', t('1-bromobutane')], Cl: ['CH3CH2CH2CH2Cl', t('1-chlorobutane')], OH: ['CH3CH2CH2CH2OH', t('butan-1-ol')] } }] },
      { id: 'mprop', name: t('2-methylpropene, CH₂=C(CH₃)₂'),
        c: [{ g: ['CH3', 'CH3', 'CH3'], f: '(CH3)3C+', P: { Br: ['(CH3)3CBr', t('2-bromo-2-methylpropane')], Cl: ['(CH3)3CCl', t('2-chloro-2-methylpropane')], OH: ['(CH3)3COH', t('2-methylpropan-2-ol')] } },
            { g: ['CH(CH3)2', 'H', 'H'], f: '+CH2CH(CH3)2', P: { Br: ['(CH3)2CHCH2Br', t('1-bromo-2-methylpropane')], Cl: ['(CH3)2CHCH2Cl', t('1-chloro-2-methylpropane')], OH: ['(CH3)2CHCH2OH', t('2-methylpropan-1-ol')] } }] },
      { id: 'mb2', name: t('2-methylbut-2-ene, (CH₃)₂C=CHCH₃'),
        c: [{ g: ['CH2CH3', 'CH3', 'CH3'], f: '(CH3)2C+CH2CH3', P: { Br: ['(CH3)2CBrCH2CH3', t('2-bromo-2-methylbutane')], Cl: ['(CH3)2CClCH2CH3', t('2-chloro-2-methylbutane')], OH: ['(CH3)2C(OH)CH2CH3', t('2-methylbutan-2-ol')] } },
            { g: ['CH(CH3)2', 'H', 'CH3'], f: '(CH3)2CHC+HCH3', P: { Br: ['(CH3)2CHCHBrCH3', t('2-bromo-3-methylbutane')], Cl: ['(CH3)2CHCHClCH3', t('2-chloro-3-methylbutane')], OH: ['(CH3)2CHCH(OH)CH3', t('3-methylbutan-2-ol')] } }] },
      { id: 'mb1', name: t('2-methylbut-1-ene, CH₂=C(CH₃)CH₂CH₃'),
        c: [{ g: ['CH2CH3', 'CH3', 'CH3'], f: '(CH3)2C+CH2CH3', P: { Br: ['(CH3)2CBrCH2CH3', t('2-bromo-2-methylbutane')], Cl: ['(CH3)2CClCH2CH3', t('2-chloro-2-methylbutane')], OH: ['(CH3)2C(OH)CH2CH3', t('2-methylbutan-2-ol')] } },
            { g: ['CH(CH3)CH2CH3', 'H', 'H'], f: '+CH2CH(CH3)CH2CH3', P: { Br: ['CH3CH2CH(CH3)CH2Br', t('1-bromo-2-methylbutane')], Cl: ['CH3CH2CH(CH3)CH2Cl', t('1-chloro-2-methylbutane')], OH: ['CH3CH2CH(CH3)CH2OH', t('2-methylbutan-1-ol')] } }] },
      { id: 'but2', name: t('but-2-ene, CH₃CH=CHCH₃ (symmetric)'), sym: true,
        c: [{ g: ['CH2CH3', 'H', 'CH3'], f: 'CH3C+HCH2CH3', P: { Br: ['CH3CHBrCH2CH3', t('2-bromobutane')], Cl: ['CH3CHClCH2CH3', t('2-chlorobutane')], OH: ['CH3CH(OH)CH2CH3', t('butan-2-ol')] } },
            { g: ['CH2CH3', 'H', 'CH3'], f: 'CH3C+HCH2CH3', P: { Br: ['CH3CHBrCH2CH3', t('2-bromobutane')], Cl: ['CH3CHClCH2CH3', t('2-chlorobutane')], OH: ['CH3CH(OH)CH2CH3', t('butan-2-ol')] } }] }
    ];
  }
  function fmH(s) {   // condensed formula → HTML, '+' becomes a superscript
    return '<span class="r34h-f" data-i18n="off">' + s.replace(/([A-Za-z\)])(\d+)/g, '$1<sub>$2</sub>').replace(/\+/g, '<sup>+</sup>') + '</span>';
  }
  function alkylCount(gr) { return gr.filter(function (x) { return x !== 'H'; }).length; }
  function className(n) { return n === 3 ? t('tertiary') : n === 2 ? t('secondary') : t('primary'); }

  S1.widgets.register('r3-4h.carbocation', function (w) {
    var AL = alkenes(), picked = null;
    var aSel = w.select({ label: t('Alkene'), options: AL.map(function (a) { return { value: a.id, label: a.name }; }), value: 'propene', onChange: function () { picked = null; update(); } });
    var rSel = w.select({ label: t('Reagent'), options: [{ value: 'Br', label: t('HBr') }, { value: 'Cl', label: t('HCl') }, { value: 'OH', label: t('H₂O (acid catalyst)') }], value: 'Br', onChange: update });
    var setA = w.readoutItem(t('Carbocation A')), setB = w.readoutItem(t('Carbocation B')), setP = w.readoutItem(t('Major product'), { text: true });
    var ask = el('p', { class: 'r34h-ask' }); w.stage.appendChild(ask);
    var grid = el('div', { class: 'r34h-cards' }); w.stage.appendChild(grid);
    var same = el('button', { class: 'btn btn--small r34h-same', type: 'button', text: t('They are equally stable') });
    w.stage.appendChild(same);
    var fb = el('div', { class: 'feedback', 'aria-live': 'polite' }); w.stage.appendChild(fb);
    same.addEventListener('click', function () { choose('same'); });

    function cationSvg(parent, gr, label) {
      var s = newSvg(parent, '0 0 220 160', label), gg = sv('g', null, s), C = { x: 110, y: 78 };
      var pl = pos(C.x, C.y, 30, 20);
      txt(gg, C.x, C.y, 'C'); txt(gg, pl.x, pl.y, '+', { size: 18 });
      [90, 210, 330].forEach(function (ang, i) {
        var lab = gr[i], far = pos(C.x, C.y, ang, 48), alkyl = lab !== 'H';
        bond(gg, C.x, C.y, far.x, far.y, 1, 12, alkyl ? 14 : 9);
        if (alkyl) {   // small arrowhead on the bond: electron density pushed towards C+
          var mid = pos(C.x, C.y, ang, 28), a = ang * Math.PI / 180, ux = -Math.cos(a), uy = Math.sin(a), nx = -uy, ny = ux;
          sv('path', { d: 'M' + (mid.x + ux * 5).toFixed(1) + ' ' + (mid.y + uy * 5).toFixed(1) + ' L' + (mid.x - ux * 4 + nx * 5).toFixed(1) + ' ' + (mid.y - uy * 4 + ny * 5).toFixed(1) + ' L' + (mid.x - ux * 4 - nx * 5).toFixed(1) + ' ' + (mid.y - uy * 4 - ny * 5).toFixed(1) + ' Z', class: 'r34h-head' }, gg);
        }
        var anchor = i === 0 ? 'middle' : i === 1 ? 'end' : 'start', dx = i === 0 ? 0 : i === 1 ? 8 : -8, dy = i === 0 ? -8 : 8;
        txt(gg, far.x + dx, far.y + dy, lab, { anchor: anchor, size: lab.length > 6 ? 14 : 17 });
      });
      return s;
    }
    function update() {
      var A = AL.filter(function (x) { return x.id === aSel.value; })[0], X = rSel.value;
      clear(grid);
      ['A', 'B'].forEach(function (L, i) {
        var c = A.c[i], n = alkylCount(c.g);
        var b = el('button', { class: 'r34h-card', type: 'button', 'aria-pressed': String(picked === L) });
        b.appendChild(el('span', { class: 'r34h-card__name', text: t('Carbocation {l}', { l: L }) }));
        cationSvg(b, c.g, t('Carbocation {l}: C⁺ bonded to {groups}', { l: L, groups: c.g.join(', ') }));
        b.appendChild(el('span', { class: 'r34h-card__f', html: fmH(c.f) }));
        b.appendChild(el('span', { class: 'r34h-card__cls', text: picked ? (n === 1 ? t('{cls}: 1 alkyl group on C⁺', { cls: className(n) }) : t('{cls}: {n} alkyl groups on C⁺', { cls: className(n), n: n })) : t('Which is more stable?') }));
        b.addEventListener('click', function () { choose(L); });
        grid.appendChild(b);
      });
      var nA = alkylCount(A.c[0].g), nB = alkylCount(A.c[1].g);
      ask.innerHTML = t('Adding H⁺ to one carbon of the C=C or the other gives carbocation A or B. Choose the more stable one, or say they are equally stable.');
      setA(fmH(A.c[0].f) + ' · ' + (picked ? className(nA) : '?'));
      setB(fmH(A.c[1].f) + ' · ' + (picked ? className(nB) : '?'));
      if (picked) {
        var P = A.c[0].P[X], Pm = A.c[1].P[X];
        setP(A.sym ? t('{f} ({name}), the only product', { f: fmH(P[0]), name: P[1] })
          : t('{f} ({name}). Minor product: {f2} ({name2}).', { f: fmH(P[0]), name: P[1], f2: fmH(Pm[0]), name2: Pm[1] }));
      } else setP(t('Choose a carbocation first.'));
    }
    function choose(L) {
      var A = AL.filter(function (x) { return x.id === aSel.value; })[0];
      var nA = alkylCount(A.c[0].g), nB = alkylCount(A.c[1].g), right = A.sym ? 'same' : (nA > nB ? 'A' : 'B');
      picked = L === 'same' ? 'S' : L;
      var why = A.sym
        ? t('Both carbons of the C=C carry the same groups, so both routes give the same secondary carbocation and the same product.')
        : t('Carbocation A is {ca} ({na} alkyl groups); carbocation B is {cb} ({nb}). Alkyl groups push electron density towards C⁺ (positive inductive effect). More alkyl groups spread the positive charge more, so the carbocation is more stable and forms faster. The major product comes from it.', { ca: className(nA), na: nA, cb: className(nB), nb: nB });
      if ((L === 'same' && right === 'same') || L === right) { fb.className = 'feedback feedback--right'; fb.innerHTML = '<span class="feedback__label">' + t('Correct') + '</span>' + why; }
      else { fb.className = 'feedback feedback--wrong'; fb.innerHTML = '<span class="feedback__label">' + t('Not this one') + '</span>' + why; }
      update();
    }
    void rSel;
    update();
  });
})();
