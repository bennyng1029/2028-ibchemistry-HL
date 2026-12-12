/* ==========================================================================
   Widgets for Reactivity 1.2 — Energy cycles in reactions.
   r1-2.bonds       bond-enthalpy calculator: count bonds broken and formed,
                    energy-level diagram (SL + HL)
   r1-2.hess        Hess's law builder: reverse and multiply given equations,
                    watch species cancel and ΔH add up (SL + HL)
   r1-2.route       formation or combustion data: the two cycles and the two
                    booklet formulas, with the "wrong order" slip (AHL)
   r1-2.bornhaber   Born–Haber cycles for NaCl, KCl, NaF, MgCl2, CaCl2, MgO,
                    CaO: build step by step, or find the unknown (AHL)

   DATA
   Bond enthalpies H–H 436, C–H 414, C–C 346, C=C 614, C–O 358, C=O 804,
   O–H 463, O=O 498, N–N 158, O–O 144 kJ mol-1 are the data booklet values
   recorded in docs/research/syllabus-reactivity1.md (section 4d).  Cl–Cl 242,
   H–Cl 431, N–H 391 and N≡N 945 are not recorded there and are shown as
   "given" values.
   First ionization energies and first and second electron affinities come
   from S1.periodic when periodic-data.js is loaded (booklet section 9), with
   the same numbers written in below as a fallback.  Lattice enthalpies are
   the booklet values recorded in syllabus-structure2.md (positive, lattice →
   gaseous ions); they are shown for comparison.  Enthalpies of atomization
   of the metals, second ionization energies and ΔHf values of the ionic
   compounds are "given" data (standard literature values).  Each cycle closes
   on the lattice enthalpy calculated from its own values ("lattice enthalpy
   from this cycle"), so "find the unknown" is always self-consistent.
   ΔHf / ΔHc values in the Hess and route widgets are "given" standard values,
   rounded to whole kJ mol-1; the two routes may differ by 1–3 kJ mol-1.

   Every user-visible English string goes through t("…", {vars}).
   ========================================================================== */
(function () {
  'use strict';
  var S1 = window.S1, chem = S1.chem, el = S1.util.el;
  var t = S1.t || function (s, v) { return v ? s.replace(/\{(\w+)\}/g, function (_, k) { return v[k]; }) : s; };
  var SVGNS = 'http://www.w3.org/2000/svg';
  var KJ = 'kJ mol<sup>−1</sup>';
  var KJT = 'kJ mol⁻¹';

  /* ---------- shared helpers -------------------------------------------- */
  function sv(tag, attrs, text) {
    var n = document.createElementNS(SVGNS, tag), k;
    for (k in attrs) if (attrs[k] != null) n.setAttribute(k, attrs[k]);
    if (text != null) n.textContent = text;
    return n;
  }
  /** Signed whole number with a true minus: +790, −349, 0. */
  function sg(x) {
    var r = Math.round(x);
    if (Object.is(r, -0)) r = 0;
    return (r > 0 ? '+' : r < 0 ? '−' : '') + Math.abs(r);
  }
  /** Unsigned, true minus only. */
  function nm(x) { var r = Math.round(x); return (r < 0 ? '−' : '') + Math.abs(r); }
  /** Plain formula text with Unicode sub/superscripts, for SVG labels. */
  var SUB = '₀₁₂₃₄₅₆₇₈₉', SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '+': '⁺', '-': '⁻' };
  function uni(f) {
    return String(f)
      .replace(/\^(\d*[+-])/g, function (_, c) { return c.split('').map(function (ch) { return SUP[ch]; }).join(''); })
      .replace(/([A-Za-z)])(\d+)/g, function (_, a, d) { return a + d.split('').map(function (c) { return SUB[c]; }).join(''); })
      .replace(/e-/g, 'e⁻');
  }
  /** Coefficient as text: 1 → '', 0.5 → '½', 1.5 → '3/2', 0.25 → '1/4'. */
  function coef(c) {
    c = Math.abs(c);
    if (Math.abs(c - 1) < 1e-9) return '';
    if (Math.abs(c - Math.round(c)) < 1e-9) return String(Math.round(c));
    if (Math.abs(c - 0.5) < 1e-9) return '½';
    var dens = [2, 3, 4, 6, 8];
    for (var i = 0; i < dens.length; i++) {
      var n = c * dens[i];
      if (Math.abs(n - Math.round(n)) < 1e-9) return Math.round(n) + '/' + dens[i];
    }
    return String(Math.round(c * 100) / 100);
  }
  function multText(m) { return Math.abs(m - 0.5) < 1e-9 ? '½' : String(m); }
  /** Arrow (line + head) in an SVG group. */
  function arrow(g, x1, y1, x2, y2, o) {
    o = o || {};
    var col = o.color || 'var(--ink)', w = o.width || 2;
    var dx = x2 - x1, dy = y2 - y1, len = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / len, uy = dy / len, hs = o.head || 7;
    g.appendChild(sv('line', { x1: x1, y1: y1, x2: x2 - ux * hs * 0.8, y2: y2 - uy * hs * 0.8, stroke: col, 'stroke-width': w, 'stroke-dasharray': o.dash || null }));
    var px = -uy, py = ux;
    g.appendChild(sv('path', { d: 'M' + x2 + ' ' + y2 + ' L' + (x2 - ux * hs + px * hs * 0.55) + ' ' + (y2 - uy * hs + py * hs * 0.55) +
      ' L' + (x2 - ux * hs - px * hs * 0.55) + ' ' + (y2 - uy * hs - py * hs * 0.55) + ' Z', fill: col }));
  }
  function pressed(btn, on) { btn.setAttribute('aria-pressed', on ? 'true' : 'false'); }

  /* Booklet data from periodic-data.js when it is loaded; the same numbers as fallback. */
  function bookletIE1(sym, fallback) { try { var d = S1.periodic && S1.periodic.get(sym); if (d && d.ie1) return d.ie1; } catch (e) { /* ignore */ } return fallback; }
  function bookletEA(sym, key, fallback) { try { var d = S1.periodic && S1.periodic.get(sym); if (d && d[key] != null) return d[key]; } catch (e) { /* ignore */ } return fallback; }

  /* =======================================================================
     1. Bond-enthalpy calculator
     ======================================================================= */
  var BE = {
    'H–H': { v: 436 }, 'C–H': { v: 414 }, 'C–C': { v: 346 }, 'C=C': { v: 614 }, 'C–O': { v: 358 }, 'C=O': { v: 804 },
    'O–H': { v: 463 }, 'O=O': { v: 498 }, 'N–N': { v: 158 }, 'O–O': { v: 144 },
    'Cl–Cl': { v: 242, given: true }, 'H–Cl': { v: 431, given: true }, 'N–H': { v: 391, given: true }, 'N≡N': { v: 945, given: true }
  };
  S1.r12 = S1.r12 || {};
  S1.r12.BE = BE;

  S1.widgets.register('r1-2.bonds', function (w) {
    var RX = [
      { id: 'ch4', name: t('Combustion of methane'), eq: 'CH4(g) + 2O2(g) -> CO2(g) + 2H2O(g)', r: 'CH4 + 2O2', p: 'CO2 + 2H2O',
        broken: [['C–H', 4], ['O=O', 2]], formed: [['C=O', 2], ['O–H', 4]] },
      { id: 'hyd', name: t('Hydrogenation of ethene'), eq: 'C2H4(g) + H2(g) -> C2H6(g)', r: 'C2H4 + H2', p: 'C2H6',
        broken: [['C=C', 1], ['C–H', 4], ['H–H', 1]], formed: [['C–C', 1], ['C–H', 6]] },
      { id: 'hcl', name: t('Hydrogen and chlorine'), eq: 'H2(g) + Cl2(g) -> 2HCl(g)', r: 'H2 + Cl2', p: '2HCl',
        broken: [['H–H', 1], ['Cl–Cl', 1]], formed: [['H–Cl', 2]] },
      { id: 'h2o', name: t('Combustion of hydrogen'), eq: '2H2(g) + O2(g) -> 2H2O(g)', r: '2H2 + O2', p: '2H2O',
        broken: [['H–H', 2], ['O=O', 1]], formed: [['O–H', 4]] },
      { id: 'etoh', name: t('Combustion of ethanol (gas)'), eq: 'C2H5OH(g) + 3O2(g) -> 2CO2(g) + 3H2O(g)', r: 'C2H5OH + 3O2', p: '2CO2 + 3H2O',
        broken: [['C–C', 1], ['C–H', 5], ['C–O', 1], ['O–H', 1], ['O=O', 3]], formed: [['C=O', 4], ['O–H', 6]] },
      { id: 'hydr', name: t('Hydration of ethene'), eq: 'C2H4(g) + H2O(g) -> C2H5OH(g)', r: 'C2H4 + H2O', p: 'C2H5OH',
        broken: [['C=C', 1], ['C–H', 4], ['O–H', 2]], formed: [['C–C', 1], ['C–H', 5], ['C–O', 1], ['O–H', 1]] },
      { id: 'n2h4', name: t('Hydrazine burning in oxygen'), eq: 'N2H4(g) + O2(g) -> N2(g) + 2H2O(g)', r: 'N2H4 + O2', p: 'N2 + 2H2O',
        broken: [['N–H', 4], ['N–N', 1], ['O=O', 1]], formed: [['N≡N', 1], ['O–H', 4]] }
    ];
    var start = Math.max(0, RX.map(function (r) { return r.id; }).indexOf(w.options.start || 'ch4'));
    var rx = w.select({ label: t('Reaction'), options: RX.map(function (r, i) { return { value: i, label: r.name }; }), value: start, onChange: update });
    var mode = w.select({ label: t('Bonds to count'), options: [{ value: 'all', label: t('Every bond') }, { value: 'change', label: t('Only bonds that change') }], value: 'all', onChange: update });

    var eqP = el('p', { class: 'r12-eq' }); w.stage.appendChild(eqP);
    var tables = el('div', { class: 'r12-two' }); w.stage.appendChild(tables);
    var svg = w.svg('0 0 360 250', { label: t('Energy-level diagram: reactants, an upward arrow for the energy absorbed to break bonds, a higher level of separated atoms, a downward arrow for the energy released when new bonds form, and the products; a third arrow shows ΔH from reactants to products') });
    svg.classList.add('r12-svg', 'r12-svg--big');
    var note = el('p', { class: 'r12-note' }); w.stage.appendChild(note);
    var setB = w.readoutItem(t('Bonds broken (absorbed)')), setF = w.readoutItem(t('Bonds formed (released)')), setH = w.readoutItem('ΔH'), setS = w.readoutItem(t('So'), { text: true });

    function reduce(r) {
      var b = {}, f = {}, k;
      r.broken.forEach(function (x) { b[x[0]] = (b[x[0]] || 0) + x[1]; });
      r.formed.forEach(function (x) { f[x[0]] = (f[x[0]] || 0) + x[1]; });
      for (k in b) if (f[k]) { var m = Math.min(b[k], f[k]); b[k] -= m; f[k] -= m; }
      function list(o, orig) { return orig.filter(function (x) { return o[x[0]] > 0; }).map(function (x) { return [x[0], o[x[0]]]; }); }
      return { broken: list(b, r.broken), formed: list(f, r.formed) };
    }
    function table(caption, rows, sign) {
      var total = 0, anyGiven = false;
      var body = rows.map(function (x) {
        var d = BE[x[0]], sub = x[1] * d.v; total += sub; if (d.given) anyGiven = true;
        return '<tr><th scope="row"><span class="mono">' + x[1] + ' × ' + x[0] + (d.given ? '*' : '') + '</span></th><td class="num">' + x[1] + ' × ' + d.v + '</td><td class="num">' + sub + '</td></tr>';
      }).join('');
      var html = '<div class="table-scroll"><table class="data r12-table"><caption>' + caption + '</caption><thead><tr><th scope="col">' + t('Bonds') +
        '</th><th scope="col" class="num">' + t('Working') + '</th><th scope="col" class="num">' + KJ + '</th></tr></thead><tbody>' + body +
        '<tr><th scope="row">' + t('Total') + '</th><td class="num"></td><td class="num"><b>' + sign + total + '</b></td></tr></tbody></table></div>';
      return { html: html, total: total, given: anyGiven };
    }
    function draw(r, B, F) {
      svg.innerHTML = '';
      var H = B - F, top = 30, bot = 200;
      var eMax = B, eMin = Math.min(0, H);
      function Y(e) { return top + (eMax - e) / (eMax - eMin) * (bot - top); }
      var yR = Y(0), yA = Y(B), yP = Y(H);
      var g = sv('g', {}); svg.appendChild(g);
      // axis
      arrow(g, 4, 222, 4, 14, { color: 'var(--ink-2)', width: 1.2, head: 6 });
      g.appendChild(sv('text', { x: 10, y: 14, class: 'r12-svg__small' }, t('enthalpy')));
      // levels
      var lev = [[14, 100, yR], [120, 230, yA], [250, 326, yP]];
      lev.forEach(function (l) { g.appendChild(sv('line', { x1: l[0], y1: l[2], x2: l[1], y2: l[2], stroke: 'var(--ink)', 'stroke-width': 3 })); });
      var tr = sv('text', { x: 57, y: yR - 7, 'text-anchor': 'middle', class: 'r12-svg__label', 'data-i18n': 'off' }, uni(r.r)); g.appendChild(tr);
      g.appendChild(sv('text', { x: 175, y: yA - 7, 'text-anchor': 'middle', class: 'r12-svg__label' }, mode.value === 'all' ? t('gaseous atoms') : t('after breaking only these bonds')));
      g.appendChild(sv('text', { x: 288, y: yP - 7, 'text-anchor': 'middle', class: 'r12-svg__label', 'data-i18n': 'off' }, uni(r.p)));
      // bonds broken (up) and formed (down)
      arrow(g, 110, yR, 110, yA + 2, { color: 'var(--accent)', width: 2.5 });
      g.appendChild(sv('text', { x: 116, y: (yR + yA) / 2 + 4, class: 'r12-svg__val' }, sg(B)));
      arrow(g, 240, yA, 240, yP - 2, { color: 'var(--ink-2)', width: 2.5 });
      g.appendChild(sv('text', { x: 235, y: (yA + yP) / 2 + 4, 'text-anchor': 'end', class: 'r12-svg__val' }, sg(-F)));
      // ΔH
      g.appendChild(sv('line', { x1: 100, y1: yR, x2: 352, y2: yR, stroke: 'var(--line-strong)', 'stroke-width': 1.2, 'stroke-dasharray': '4 3' }));
      if (Math.abs(yP - yR) > 9) arrow(g, 344, yR, 344, yP + (H < 0 ? -2 : 2), { color: 'var(--ink)', width: 2, head: 6 });
      g.appendChild(sv('text', { x: 180, y: 240, 'text-anchor': 'middle', class: 'r12-svg__strong' }, 'ΔH = ' + sg(B) + ' + (' + sg(-F) + ') = ' + sg(H) + ' ' + KJT));
    }
    function update() {
      var r = RX[Number(rx.value)];
      var use = mode.value === 'all' ? r : reduce(r);
      eqP.innerHTML = chem.formula(r.eq);
      var tb = table(t('Bonds broken: energy absorbed (+)'), use.broken, '+'), tf = table(t('Bonds formed: energy released (−)'), use.formed, '−');
      tables.innerHTML = '<div>' + tb.html + '</div><div>' + tf.html + '</div>';
      var B = tb.total, F = tf.total, H = B - F;
      draw(r, B, F);
      setB(sg(B) + ' ' + KJ); setF(sg(-F) + ' ' + KJ); setH('<b>' + sg(H) + ' ' + KJ + '</b>');
      setS(H < 0 ? t('More energy is released forming bonds than is absorbed breaking them: exothermic.') : t('More energy is absorbed breaking bonds than is released forming them: endothermic.'));
      var notes = [];
      if (tb.given || tf.given) notes.push(t('* Value given here, not one of the booklet values quoted on this page.'));
      if (mode.value === 'change') notes.push(t('Bonds that appear on both sides cancel. The answer is the same as counting every bond, with less arithmetic.'));
      else notes.push(t('Every species is a gas, so these average bond enthalpies apply. ΔH = Σ(bonds broken) − Σ(bonds formed).'));
      note.innerHTML = notes.join(' ');
    }
    update();
  });

  /* =======================================================================
     2. Hess's law builder
     ======================================================================= */
  S1.widgets.register('r1-2.hess', function (w) {
    // species: [formula, coefficient]; negative = reactant side, positive = product side.
    function E(reac, prod, dH) {
      var s = {}, order = [];
      reac.forEach(function (x) { s[x[1]] = (s[x[1]] || 0) - x[0]; order.push(x[1]); });
      prod.forEach(function (x) { s[x[1]] = (s[x[1]] || 0) + x[0]; order.push(x[1]); });
      return { s: s, order: order, dH: dH };
    }
    var P = [
      { name: t('Enthalpy of formation of carbon monoxide'),
        target: E([[1, 'C(s)'], [0.5, 'O2(g)']], [[1, 'CO(g)']]),
        given: [E([[1, 'C(s)'], [1, 'O2(g)']], [[1, 'CO2(g)']], -394), E([[1, 'CO(g)'], [0.5, 'O2(g)']], [[1, 'CO2(g)']], -283)],
        sol: [[1, false], [1, true]] },
      { name: t('Sulfur to sulfur trioxide'),
        target: E([[1, 'S(s)'], [1.5, 'O2(g)']], [[1, 'SO3(g)']]),
        given: [E([[1, 'S(s)'], [1, 'O2(g)']], [[1, 'SO2(g)']], -297), E([[2, 'SO2(g)'], [1, 'O2(g)']], [[2, 'SO3(g)']], -198)],
        sol: [[1, false], [0.5, false]] },
      { name: t('Nitrogen to nitrogen dioxide'),
        target: E([[1, 'N2(g)'], [2, 'O2(g)']], [[2, 'NO2(g)']]),
        given: [E([[1, 'N2(g)'], [1, 'O2(g)']], [[2, 'NO(g)']], 181), E([[2, 'NO(g)'], [1, 'O2(g)']], [[2, 'NO2(g)']], -114)],
        sol: [[1, false], [1, false]] },
      { name: t('Methane from its elements'),
        target: E([[1, 'C(s)'], [2, 'H2(g)']], [[1, 'CH4(g)']]),
        given: [E([[1, 'C(s)'], [1, 'O2(g)']], [[1, 'CO2(g)']], -394), E([[1, 'H2(g)'], [0.5, 'O2(g)']], [[1, 'H2O(l)']], -286),
          E([[1, 'CH4(g)'], [2, 'O2(g)']], [[1, 'CO2(g)'], [2, 'H2O(l)']], -891)],
        sol: [[1, false], [2, false], [1, true]] },
      { name: t('Hydrogenation of ethene'),
        target: E([[1, 'C2H4(g)'], [1, 'H2(g)']], [[1, 'C2H6(g)']]),
        given: [E([[1, 'C2H4(g)'], [3, 'O2(g)']], [[2, 'CO2(g)'], [2, 'H2O(l)']], -1411), E([[1, 'H2(g)'], [0.5, 'O2(g)']], [[1, 'H2O(l)']], -286),
          E([[1, 'C2H6(g)'], [3.5, 'O2(g)']], [[2, 'CO2(g)'], [3, 'H2O(l)']], -1560)],
        sol: [[1, false], [1, false], [1, true]] }
    ];
    var MULTS = [0, 0.5, 1, 2, 3, 4];
    var pick = w.select({ label: t('Problem'), options: P.map(function (p, i) { return { value: i, label: p.name }; }), value: 0, onChange: load });
    w.button(t('Reset'), function () { load(); });
    w.button(t('Show a solution'), function () { var p = P[Number(pick.value)]; state = p.sol.map(function (x) { return { m: x[0], rev: x[1] }; }); render(); });

    var targetBox = el('div', { class: 'r12-target' }); w.stage.appendChild(targetBox);
    var rowsBox = el('div', { class: 'r12-rows' }); w.stage.appendChild(rowsBox);
    var sumBox = el('div', { class: 'r12-sum' }); w.stage.appendChild(sumBox);
    var setH = w.readoutItem(t('ΔH of your combination')), setStatus = w.readoutItem(t('Status'), { text: true });
    var state = [];

    function side(sp, order, sign) {
      var out = [], seen = {};
      order.forEach(function (k) {
        if (seen[k]) return; seen[k] = true;
        var c = sp[k] * sign;
        if (c > 1e-9) out.push(coef(c) + k);
      });
      return out;
    }
    function eqHtml(sp, order) {
      var l = side(sp, order, -1), r = side(sp, order, 1);
      if (!l.length && !r.length) return '<span class="muted">' + t('(nothing: everything cancels)') + '</span>';
      return chem.formula((l.join(' + ') || '…') + ' -> ' + (r.join(' + ') || '…'));
    }
    function scaled(eq, m, rev) {
      var s = {}, k, f = m * (rev ? -1 : 1);
      for (k in eq.s) s[k] = eq.s[k] * f;
      return { s: s, order: eq.order, dH: eq.dH * f };
    }
    function load() {
      var p = P[Number(pick.value)];
      state = p.given.map(function () { return { m: 1, rev: false }; });
      render();
    }
    function render() {
      var p = P[Number(pick.value)];
      targetBox.innerHTML = '<p class="r12-label">' + t('Target equation') + '</p><p class="r12-eq">' + eqHtml(p.target.s, p.target.order) + ' &nbsp; ΔH = ?</p>';
      rowsBox.innerHTML = '';
      p.given.forEach(function (g, i) {
        var st = state[i], sc = scaled(g, st.m, st.rev);
        var row = el('div', { class: 'r12-row' + (st.m === 0 ? ' is-off' : '') });
        row.appendChild(el('p', { class: 'r12-label', html: t('Equation {n} as given', { n: i + 1 }) }));
        row.appendChild(el('p', { class: 'r12-eq r12-eq--given', html: eqHtml(g.s, g.order) + ' &nbsp; <span class="nowrap">ΔH = ' + sg(g.dH) + ' ' + KJ + '</span>' }));
        var ctr = el('div', { class: 'r12-row__ctrl' });
        var rev = el('button', { class: 'btn btn--small', type: 'button', html: t('Reverse') });
        pressed(rev, st.rev);
        rev.addEventListener('click', function () { st.rev = !st.rev; render(); focusLater(i, 'rev'); });
        rev.setAttribute('data-k', 'rev' + i);
        var id = S1.util.uid('mult');
        var sel = el('select', { class: 'select r12-mult', id: id });
        MULTS.forEach(function (m) {
          var o = el('option', { value: m, text: m === 0 ? t('0 (do not use)') : '× ' + multText(m) });
          if (m === st.m) o.selected = true; sel.appendChild(o);
        });
        sel.setAttribute('data-k', 'mult' + i);
        sel.addEventListener('change', function () { st.m = Number(sel.value); render(); focusLater(i, 'mult'); });
        ctr.appendChild(rev);
        ctr.appendChild(el('label', { class: 'r12-mult-label', for: id, html: t('Multiply by') }));
        ctr.appendChild(sel);
        row.appendChild(ctr);
        if (st.m !== 0) {
          row.appendChild(el('p', { class: 'r12-label', html: t('Used as') }));
          row.appendChild(el('p', { class: 'r12-eq', html: eqHtml(sc.s, g.order) + ' &nbsp; <span class="nowrap">ΔH = ' + (st.rev ? '−' : '') + '(' + sg(g.dH) + ')' + (st.m !== 1 ? ' × ' + multText(st.m) : '') + ' = <b>' + sg(sc.dH) + '</b> ' + KJ + '</span>' }));
        }
        rowsBox.appendChild(row);
      });
      // sum
      var net = {}, order = [], total = 0, used = 0, parts = [];
      p.given.forEach(function (g, i) {
        var st = state[i]; if (st.m === 0) return;
        used++;
        var sc = scaled(g, st.m, st.rev);
        g.order.forEach(function (k) { if (order.indexOf(k) < 0) order.push(k); net[k] = (net[k] || 0) + sc.s[k]; });
        total += sc.dH; parts.push('(' + sg(sc.dH) + ')');
      });
      // put the target's species first so the result reads in the same order
      var ord = p.target.order.concat(order.filter(function (k) { return p.target.order.indexOf(k) < 0; }));
      var diff = [], all = {}, k;
      for (k in net) all[k] = 1;
      for (k in p.target.s) all[k] = 1;
      for (k in all) if (Math.abs((net[k] || 0) - (p.target.s[k] || 0)) > 1e-9) diff.push(k);
      sumBox.innerHTML = '';
      sumBox.appendChild(el('p', { class: 'r12-label', html: t('Add the equations you used and cancel what appears on both sides') }));
      sumBox.appendChild(el('p', { class: 'r12-eq', html: used ? eqHtml(net, ord) : '<span class="muted">' + t('(no equations used)') + '</span>' }));
      sumBox.appendChild(el('div', { class: 'worked__math', html: 'ΔH = ' + (parts.length ? parts.join(' + ') + ' = ' : '') + '<b>' + sg(total) + ' ' + KJ + '</b>' }));
      var ok = used && !diff.length;
      var msg;
      if (ok) msg = t('This is the target equation, so by Hess’s law ΔH = {h} kJ mol<sup>−1</sup>.', { h: sg(total) });
      else if (!used) msg = t('Choose how to use each given equation.');
      else {
        var hints = diff.map(function (k2) {
          var have = net[k2] || 0, want = p.target.s[k2] || 0;
          var where = function (c) { return c < 0 ? t('{c} on the left', { c: coef(c) || '1' }) : c > 0 ? t('{c} on the right', { c: coef(c) || '1' }) : t('none'); };
          return t('{sp}: you have {have}, the target has {want}.', { sp: chem.formula(k2), have: where(have), want: where(want) });
        });
        msg = t('Not the target yet.') + ' ' + hints.join(' ');
      }
      sumBox.appendChild(el('p', { class: 'r12-status' + (ok ? ' is-ok' : ''), html: msg }));
      setH(sg(total) + ' ' + KJ);
      setStatus(ok ? t('Matches the target equation.') : used ? t('Does not match the target yet.') : t('No equations used.'));
    }
    function focusLater(i, kind) {
      var n = rowsBox.querySelector('[data-k="' + kind + i + '"]');
      if (n) n.focus();
    }
    load();
  });

  /* =======================================================================
     3. Formation or combustion data (AHL)
     ======================================================================= */
  S1.widgets.register('r1-2.route', function (w) {
    // Given standard data, kJ mol-1 (rounded). The two routes can differ by 1–3 kJ mol-1.
    var D = {
      'C(s)': { f: 0, c: -394 }, 'H2(g)': { f: 0, c: -286 }, 'O2(g)': { f: 0, c: null },
      'CO2(g)': { f: -394, c: null }, 'H2O(l)': { f: -286, c: null },
      'CH4(g)': { f: -75, c: -891 }, 'C2H4(g)': { f: 52, c: -1411 }, 'C2H6(g)': { f: -84, c: -1560 },
      'C2H5OH(l)': { f: -278, c: -1367 }, 'C3H8(g)': { f: -104, c: -2219 }, 'CH3OH(l)': { f: -239, c: -726 }
    };
    var RX = [
      { name: t('Hydrogenation of ethene'), r: [[1, 'C2H4(g)'], [1, 'H2(g)']], p: [[1, 'C2H6(g)']] },
      { name: t('Hydration of ethene'), r: [[1, 'C2H4(g)'], [1, 'H2O(l)']], p: [[1, 'C2H5OH(l)']] },
      { name: t('Formation of methane'), r: [[1, 'C(s)'], [2, 'H2(g)']], p: [[1, 'CH4(g)']] },
      { name: t('Formation of propane'), r: [[3, 'C(s)'], [4, 'H2(g)']], p: [[1, 'C3H8(g)']] },
      { name: t('Combustion of methanol'), r: [[1, 'CH3OH(l)'], [1.5, 'O2(g)']], p: [[1, 'CO2(g)'], [2, 'H2O(l)']] },
      { name: t('Combustion of ethanol'), r: [[1, 'C2H5OH(l)'], [3, 'O2(g)']], p: [[2, 'CO2(g)'], [3, 'H2O(l)']] }
    ];
    var rx = w.select({ label: t('Reaction'), options: RX.map(function (r, i) { return { value: i, label: r.name }; }), value: 0, onChange: update });
    var kind = w.select({ label: t('Data you are given'), options: [{ value: 'f', label: t('Enthalpies of formation, ΔHf') }, { value: 'c', label: t('Enthalpies of combustion, ΔHc') }], value: 'f', onChange: update });
    var how = w.select({ label: t('Formula'), options: [{ value: 'ok', label: t('Booklet order') }, { value: 'swap', label: t('Swapped order (a common slip)') }], value: 'ok', onChange: update });

    var eqP = el('p', { class: 'r12-eq' }); w.stage.appendChild(eqP);
    var svg = w.svg('0 0 360 230', { label: t('Hess cycle. Top left: reactants. Top right: products. A horizontal arrow between them is the ΔH wanted. With formation data, arrows go up from the elements at the bottom to the reactants and to the products. With combustion data, arrows go down from the reactants and from the products to the combustion products at the bottom.') });
    svg.classList.add('r12-svg', 'r12-svg--big');
    var tableBox = el('div', { class: 'table-scroll' }); w.stage.appendChild(tableBox);
    var work = el('div', { class: 'r12-work' }); w.stage.appendChild(work);
    var setR = w.readoutItem(t('Σ reactants')), setP = w.readoutItem(t('Σ products')), setH = w.readoutItem('ΔH'), setN = w.readoutItem(t('Check'), { text: true });

    function sideText(list) { return list.map(function (x) { return coef(x[0]) + x[1]; }).join(' + '); }
    function sum(list, k) {
      var s = 0, terms = [];
      list.forEach(function (x) {
        var v = D[x[1]][k];
        var zero = v == null || v === 0;
        s += zero ? 0 : x[0] * v;
        terms.push((x[0] !== 1 ? multText(x[0]) + '(' + (v == null ? '0' : sg(v)) + ')' : '(' + (v == null ? '0' : sg(v)) + ')'));
      });
      return { s: s, terms: terms };
    }
    function draw(r, k, SR, SP, H) {
      svg.innerHTML = '';
      var g = sv('g', {}); svg.appendChild(g);
      function box(x, y, wd, txt, sub, cls) {
        g.appendChild(sv('rect', { x: x, y: y, width: wd, height: 40, fill: 'var(--surface-2)', stroke: 'var(--ink-2)', 'stroke-width': 1.5 }));
        g.appendChild(sv('text', { x: x + wd / 2, y: y + 17, 'text-anchor': 'middle', class: cls || 'r12-svg__label', 'data-i18n': 'off' }, txt));
        if (sub) g.appendChild(sv('text', { x: x + wd / 2, y: y + 32, 'text-anchor': 'middle', class: 'r12-svg__small' }, sub));
      }
      box(4, 10, 150, uni(sideText(r.r)), t('reactants'));
      box(206, 10, 150, uni(sideText(r.p)), t('products'));
      arrow(g, 156, 30, 204, 30, { color: 'var(--accent)', width: 2.5 });
      g.appendChild(sv('text', { x: 180, y: 52, 'text-anchor': 'middle', class: 'r12-svg__strong' }, 'ΔH'));
      if (k === 'f') {
        g.appendChild(sv('rect', { x: 70, y: 172, width: 220, height: 40, fill: 'var(--surface-2)', stroke: 'var(--ink-2)', 'stroke-width': 1.5 }));
        g.appendChild(sv('text', { x: 180, y: 197, 'text-anchor': 'middle', class: 'r12-svg__label' }, t('elements in their standard states')));
        arrow(g, 120, 172, 70, 52, { width: 2 });
        arrow(g, 240, 172, 290, 52, { width: 2 });
        g.appendChild(sv('text', { x: 22, y: 112, class: 'r12-svg__val' }, 'ΣΔHf'));
        g.appendChild(sv('text', { x: 22, y: 128, class: 'r12-svg__val' }, '= ' + sg(SR)));
        g.appendChild(sv('text', { x: 338, y: 112, 'text-anchor': 'end', class: 'r12-svg__val' }, 'ΣΔHf'));
        g.appendChild(sv('text', { x: 338, y: 128, 'text-anchor': 'end', class: 'r12-svg__val' }, '= ' + sg(SP)));
      } else {
        g.appendChild(sv('rect', { x: 70, y: 172, width: 220, height: 40, fill: 'var(--surface-2)', stroke: 'var(--ink-2)', 'stroke-width': 1.5 }));
        g.appendChild(sv('text', { x: 180, y: 190, 'text-anchor': 'middle', class: 'r12-svg__label', 'data-i18n': 'off' }, uni('CO2(g) + H2O(l)')));
        g.appendChild(sv('text', { x: 180, y: 205, 'text-anchor': 'middle', class: 'r12-svg__small' }, t('combustion products')));
        arrow(g, 70, 52, 120, 172, { width: 2 });
        arrow(g, 290, 52, 240, 172, { width: 2 });
        g.appendChild(sv('text', { x: 22, y: 112, class: 'r12-svg__val' }, 'ΣΔHc'));
        g.appendChild(sv('text', { x: 22, y: 128, class: 'r12-svg__val' }, '= ' + sg(SR)));
        g.appendChild(sv('text', { x: 338, y: 112, 'text-anchor': 'end', class: 'r12-svg__val' }, 'ΣΔHc'));
        g.appendChild(sv('text', { x: 338, y: 128, 'text-anchor': 'end', class: 'r12-svg__val' }, '= ' + sg(SP)));
      }
      g.appendChild(sv('text', { x: 180, y: 148, 'text-anchor': 'middle', class: 'r12-svg__strong' }, 'ΔH = ' + sg(H) + ' ' + KJT));
    }
    function update() {
      var r = RX[Number(rx.value)], k = kind.value, swap = how.value === 'swap';
      eqP.innerHTML = chem.formula(sideText(r.r) + ' -> ' + sideText(r.p));
      var R = sum(r.r, k), Pp = sum(r.p, k);
      var right = k === 'f' ? Pp.s - R.s : R.s - Pp.s;
      var H = swap ? -right : right;
      draw(r, k, R.s, Pp.s, H);
      // data table
      var rows = r.r.concat(r.p).map(function (x) {
        var d = D[x[1]], v = d[k];
        var shown = v == null ? (k === 'c' ? (x[1] === 'O2(g)' ? t('0 (does not burn)') : t('0 (already fully burned)')) : '—') : (v === 0 ? t('0 (element)') : sg(v));
        return '<tr><th scope="row">' + chem.formula(x[1]) + '</th><td class="num">' + multText(x[0]) + '</td><td class="num">' + shown + '</td></tr>';
      }).join('');
      tableBox.innerHTML = '<table class="data r12-table r12-route"><caption>' + (k === 'f' ? t('Given ΔHf values') : t('Given ΔHc values')) + '</caption><thead><tr><th scope="col">' + t('Substance') +
        '</th><th scope="col" class="num">' + t('Amount') + '</th><th scope="col" class="num">' + (k === 'f' ? 'ΔH<sub>f</sub>' : 'ΔH<sub>c</sub>') + ' / ' + KJ + '</th></tr></thead><tbody>' + rows + '</tbody></table>';
      var sym = k === 'f' ? 'ΔH<sub>f</sub>' : 'ΔH<sub>c</sub>';
      var lines = [];
      lines.push('Σ' + sym + '(' + t('reactants') + ') = ' + R.terms.join(' + ') + ' = ' + sg(R.s) + ' ' + KJ);
      lines.push('Σ' + sym + '(' + t('products') + ') = ' + Pp.terms.join(' + ') + ' = ' + sg(Pp.s) + ' ' + KJ);
      var formula = (k === 'f') !== swap ? 'ΔH = Σ' + sym + '(' + t('products') + ') − Σ' + sym + '(' + t('reactants') + ')' : 'ΔH = Σ' + sym + '(' + t('reactants') + ') − Σ' + sym + '(' + t('products') + ')';
      lines.push(formula);
      var a = (k === 'f') !== swap ? Pp.s : R.s, b = (k === 'f') !== swap ? R.s : Pp.s;
      lines.push('ΔH = (' + sg(a) + ') − (' + sg(b) + ') = <b>' + sg(H) + ' ' + KJ + '</b>');
      work.innerHTML = lines.map(function (l) { return '<div class="worked__math">' + l + '</div>'; }).join('');
      var note;
      if (swap) note = t('Wrong order: the sign is flipped. The correct answer is {h} kJ mol<sup>−1</sup>.', { h: sg(right) });
      else note = k === 'f' ? t('Formation: products minus reactants. Elements in their standard states count as zero.') : t('Combustion: reactants minus products. Anything that cannot burn further counts as zero.');
      work.appendChild(el('p', { class: 'r12-status' + (swap ? ' is-warn' : ' is-ok'), html: note }));
      setR(sg(R.s) + ' ' + KJ); setP(sg(Pp.s) + ' ' + KJ); setH('<b>' + sg(H) + ' ' + KJ + '</b>');
      var ko = k === 'f' ? 'c' : 'f', Ro = sum(r.r, ko), Po = sum(r.p, ko), other = ko === 'f' ? Po.s - Ro.s : Ro.s - Po.s;
      setN(swap ? t('Sign flipped by the slip.') : (Math.round(other) === Math.round(right) ? t('The other data set gives the same ΔH: {h} kJ mol<sup>−1</sup>.', { h: sg(other) })
        : t('The other data set gives {h} kJ mol<sup>−1</sup>: the same within the rounding of the given data.', { h: sg(other) })));
    }
    update();
  });

  /* =======================================================================
     4. Born–Haber cycles (AHL)
     ======================================================================= */
  S1.widgets.register('r1-2.bornhaber', function (w) {
    // Metals: atomization and IE2 are given data; IE1 from the booklet.
    var MET = {
      Na: { at: 107, ie1: bookletIE1('Na', 496), q: 1 },
      K: { at: 89, ie1: bookletIE1('K', 419), q: 1 },
      Mg: { at: 148, ie1: bookletIE1('Mg', 738), ie2: 1451, q: 2 },
      Ca: { at: 178, ie1: bookletIE1('Ca', 590), ie2: 1145, q: 2 }
    };
    // Non-metals: atomization = ½ × bond enthalpy; EA from the booklet (O=O 498 is a booklet bond enthalpy; Cl–Cl 242 and F–F 158 are given).
    var NON = {
      Cl: { at: 121, bond: 'Cl–Cl', bondV: 242, ea1: bookletEA('Cl', 'ea', -349), q: 1, x2: 'Cl2(g)' },
      F: { at: 79, bond: 'F–F', bondV: 158, ea1: bookletEA('F', 'ea', -328), q: 1, x2: 'F2(g)' },
      O: { at: 249, bond: 'O=O', bondV: 498, ea1: bookletEA('O', 'ea', -141), ea2: bookletEA('O', 'ea2', 753), q: 2, x2: 'O2(g)' }
    };
    // hf: standard enthalpy of formation (given, literature). booklet: lattice enthalpy in the data booklet, for comparison only.
    var CMP = [
      { f: 'NaCl', m: 'Na', x: 'Cl', b: 1, hf: -411, booklet: 790 },
      { f: 'KCl', m: 'K', x: 'Cl', b: 1, hf: -437, booklet: 720 },
      { f: 'NaF', m: 'Na', x: 'F', b: 1, hf: -576, booklet: 930 },
      { f: 'MgCl2', m: 'Mg', x: 'Cl', b: 2, hf: -641, booklet: 2540 },
      { f: 'CaCl2', m: 'Ca', x: 'Cl', b: 2, hf: -796, booklet: 2271 },
      { f: 'MgO', m: 'Mg', x: 'O', b: 1, hf: -602, booklet: 3791 },
      { f: 'CaO', m: 'Ca', x: 'O', b: 1, hf: -635, booklet: 3401 }
    ];
    function build(c) {
      var M = MET[c.m], X = NON[c.x], b = c.b;
      var steps = [];
      var half = b === 1 ? '½' : (b === 2 ? '' : coef(b / 2));
      var xAtoms = (b === 1 ? '' : b) + c.x + '(g)';
      steps.push({ key: 'atM', name: t('Enthalpy of atomization of {el}', { el: c.m }), per: M.at, n: 1, given: true,
        eq: c.m + '(s) -> ' + c.m + '(g)' });
      steps.push({ key: 'atX', name: t('Enthalpy of atomization of {el}', { el: c.x }), per: X.at, n: b, given: X.x2 !== 'O2(g)',
        eq: '½' + X.x2 + ' -> ' + c.x + '(g)', note: t('½ × {bond} bond enthalpy ({v})', { bond: X.bond, v: X.bondV }) });
      steps.push({ key: 'ie1', name: t('First ionization energy of {el}', { el: c.m }), per: M.ie1, n: 1,
        eq: c.m + '(g) -> ' + c.m + '^+(g) + e-' });
      if (M.q === 2) steps.push({ key: 'ie2', name: t('Second ionization energy of {el}', { el: c.m }), per: M.ie2, n: 1, given: true,
        eq: c.m + '^+(g) -> ' + c.m + '^2+(g) + e-' });
      steps.push({ key: 'ea1', name: t('First electron affinity of {el}', { el: c.x }), per: X.ea1, n: b,
        eq: c.x + '(g) + e- -> ' + c.x + '^-(g)' });
      if (X.q === 2) steps.push({ key: 'ea2', name: t('Second electron affinity of {el}', { el: c.x }), per: X.ea2, n: 1,
        eq: c.x + '^-(g) + e- -> ' + c.x + '^2-(g)' });
      // level labels
      var mCat = c.m + (M.q === 2 ? '^2+' : '^+') + '(g)';
      var eTxt = function (n) { return n === 1 ? 'e-' : n + 'e-'; };
      var L = [];
      L.push(c.m + '(s) + ' + half + X.x2);
      L.push(c.m + '(g) + ' + half + X.x2);
      L.push(c.m + '(g) + ' + xAtoms);
      L.push(c.m + '^+(g) + e- + ' + xAtoms);
      if (M.q === 2) L.push(mCat + ' + 2e- + ' + xAtoms);
      var xIon1 = (b === 1 ? '' : b) + c.x + '^-(g)';
      if (X.q === 2) { L.push(mCat + ' + ' + xIon1 + ' + e-'); L.push(mCat + ' + ' + c.x + '^2-(g)'); }
      else L.push(mCat + ' + ' + xIon1);
      var E = [0], s = 0;
      steps.forEach(function (st) { st.val = st.per * st.n; s += st.val; E.push(s); });
      var top = s, hf = c.hf, latt = top - hf;   // the cycle closes on its own lattice enthalpy
      return { c: c, steps: steps, labels: L, E: E, top: top, hf: hf, latt: latt, eTxt: eTxt };
    }
    var cmp = w.select({ label: t('Compound'), options: CMP.map(function (c, i) { return { value: i, label: uni(c.f) }; }), value: Number(w.options.start) || 0, onChange: function () { reset(); } });
    var mode = w.select({ label: t('Mode'), options: [{ value: 'build', label: t('Build it step by step') }, { value: 'find', label: t('Find the unknown') }], value: 'build', onChange: function () { reset(); } });
    var unk = w.select({ label: t('Unknown'), options: [{ value: 'latt', label: t('Lattice enthalpy') }], value: 'latt', onChange: function () { answered = false; ansIn.value = ''; render(); } });
    var bBack = w.button(t('Back'), function () { if (shown > 0) { shown--; render(); } });
    var bNext = w.button(t('Next step'), function () { if (shown < maxShown()) { shown++; render(); } }, { primary: true });
    var bAll = w.button(t('Show all'), function () { shown = maxShown(); render(); });

    // answer box (find mode)
    var ansId = S1.util.uid('bh');
    var ansWrap = el('div', { class: 'r12-answer' });
    var ansIn = el('input', { class: 'input input--num', type: 'text', id: ansId, inputmode: 'decimal', autocomplete: 'off' });
    var ansBtn = el('button', { class: 'btn btn--small btn--primary', type: 'button', text: t('Check') });
    var showBtn = el('button', { class: 'btn btn--small', type: 'button', text: t('Show working') });
    var fb = el('p', { class: 'r12-status', 'aria-live': 'polite' });
    ansWrap.appendChild(el('label', { class: 'control__label', for: ansId, html: t('Your value / kJ mol<sup>−1</sup> (with its sign)') }));
    ansWrap.appendChild(el('div', { class: 'r12-answer__row' }, [ansIn, ansBtn, showBtn]));
    ansWrap.appendChild(fb);
    w.stage.appendChild(ansWrap);

    var svg = w.svg('0 0 360 400', { label: t('Born–Haber cycle drawn as energy levels. The elements are at zero. Numbered arrows go up for atomization and ionization, and down for a negative electron affinity. The lattice enthalpy arrow goes up from the solid compound to the gaseous ions, and the enthalpy of formation arrow goes down from the elements to the compound. Not to scale.') });
    svg.classList.add('r12-svg', 'r12-svg--bh');
    var legend = el('div', { class: 'table-scroll' }); w.stage.appendChild(legend);
    var work = el('div', { class: 'r12-work' }); w.stage.appendChild(work);
    var dataNote = el('p', { class: 'r12-note' }); w.stage.appendChild(dataNote);
    var setStep = w.readoutItem(t('Step'), { text: true }), setVal = w.readoutItem(t('Enthalpy change')), setLat = w.readoutItem(t('Lattice enthalpy from this cycle')), setF = w.readoutItem('ΔH<sub>f</sub>');

    var cyc, shown = 0, answered = false, reveal = false;
    function maxShown() { return cyc.steps.length + 2; }   // steps, then lattice, then ΔHf
    function unknownList() {
      var o = [{ value: 'latt', label: t('Lattice enthalpy') }, { value: 'hf', label: t('Enthalpy of formation') }];
      cyc.steps.forEach(function (st) {
        if (st.key === 'ea1' || st.key === 'ea2' || st.key === 'ie2' || st.key === 'atM') o.push({ value: st.key, label: st.name });
      });
      return o;
    }
    function reset() {
      cyc = build(CMP[Number(cmp.value)]);
      shown = mode.value === 'find' ? maxShown() : 0;
      answered = false; reveal = false; ansIn.value = ''; fb.textContent = ''; fb.className = 'r12-status';
      unk.setOptions(unknownList(), 'latt');
      render();
    }
    function valueOf(key) {
      if (key === 'latt') return cyc.latt;
      if (key === 'hf') return cyc.hf;
      for (var i = 0; i < cyc.steps.length; i++) if (cyc.steps[i].key === key) return cyc.steps[i].per;
      return NaN;
    }
    function render() {
      var find = mode.value === 'find', U = find ? unk.value : null, c = cyc.c;
      unk.el.hidden = !find; bBack.hidden = find; bNext.hidden = find; bAll.hidden = find; ansWrap.hidden = !find;
      bBack.disabled = shown === 0; bNext.disabled = shown >= maxShown();
      var hidden = find && !answered && !reveal;
      drawBH(U, hidden);
      // legend table
      var rows = '';
      cyc.steps.forEach(function (st, i) {
        var on = i < shown, isU = U === st.key;
        var val = isU && hidden ? '?' : (st.n > 1 ? st.n + ' × (' + sg(st.per) + ') = ' + sg(st.val) : sg(st.val));
        rows += '<tr class="' + (on ? '' : 'r12-dim') + '"><th scope="row">' + (i + 1) + '</th><td class="num nowrap">' + (on ? val : '') + '</td><td>' + st.name + (st.given ? ' <span class="muted">(' + t('given') + ')</span>' : '') +
          '<br>' + (st.n > 1 ? '<span class="mono">' + st.n + ' ×</span> ' : '') + '<span class="chem">' + chem.formula(st.eq) + '</span>' + (st.note ? '<br><span class="muted small">' + st.note + '</span>' : '') + '</td></tr>';
      });
      var lOn = shown > cyc.steps.length, fOn = shown > cyc.steps.length + 1;
      var latLabel = U === 'latt' && hidden ? '?' : sg(cyc.latt);
      var hfLabel = U === 'hf' && hidden ? '?' : sg(cyc.hf);
      rows += '<tr class="' + (lOn ? '' : 'r12-dim') + '"><th scope="row">L</th><td class="num nowrap">' + (lOn ? latLabel : '') + '</td><td>' + (U === 'latt' && hidden ? t('Lattice enthalpy from this cycle') : t('Lattice enthalpy from this cycle (booklet value: {v})', { v: sg(c.booklet) })) + '<br><span class="chem">' + chem.formula(c.f + '(s) -> ' + ionsText()) + '</span></td></tr>';
      rows += '<tr class="' + (fOn ? '' : 'r12-dim') + '"><th scope="row">f</th><td class="num nowrap">' + (fOn ? hfLabel : '') + '</td><td>' + t('Enthalpy of formation') + ' <span class="muted">(' + t('given') + ')</span><br><span class="chem">' + chem.formula(cyc.labels[0] + ' -> ' + c.f + '(s)') + '</span></td></tr>';
      legend.innerHTML = '<table class="data r12-table r12-legend"><caption>' + t('Steps in the cycle for {f}', { f: chem.formula(c.f) }) + '</caption><thead><tr><th scope="col">#</th><th scope="col" class="num">' + KJ + '</th><th scope="col">' + t('Step') + '</th></tr></thead><tbody>' + rows + '</tbody></table>';
      // readouts
      if (!find) {
        if (shown === 0) { setStep(t('Elements in their standard states: the zero of the cycle.')); setVal('0'); }
        else if (shown <= cyc.steps.length) { var st = cyc.steps[shown - 1]; setStep(st.name); setVal(sg(st.val) + ' ' + KJ); }
        else if (shown === cyc.steps.length + 1) { setStep(t('Lattice enthalpy from this cycle: solid to gaseous ions')); setVal(sg(cyc.latt) + ' ' + KJ); }
        else { setStep(t('Enthalpy of formation: elements to solid')); setVal(sg(cyc.hf) + ' ' + KJ); }
        setLat(shown > cyc.steps.length ? sg(cyc.latt) + ' ' + KJ : '—');
        setF(shown > cyc.steps.length + 1 ? sg(cyc.hf) + ' ' + KJ : '—');
        work.innerHTML = shown >= maxShown() ? sumHtml(null) : '';
      } else {
        setStep(t('Find: {name}', { name: nameOf(U) })); setVal(hidden ? '?' : sg(valueOf(U)) + ' ' + KJ);
        setLat(U === 'latt' && hidden ? '?' : sg(cyc.latt) + ' ' + KJ); setF(U === 'hf' && hidden ? '?' : sg(cyc.hf) + ' ' + KJ);
        work.innerHTML = reveal || answered ? sumHtml(U) : '';
      }
      dataNote.innerHTML = U === 'latt' && hidden ? t('Booklet values: first ionization energies, electron affinities and the O=O bond enthalpy. Atomization enthalpies of the metals, second ionization energies and ΔH<sub>f</sub> are given data.') : t('Booklet values: first ionization energies, electron affinities and the O=O bond enthalpy. Atomization enthalpies of the metals, second ionization energies and ΔH<sub>f</sub> are given data. The lattice enthalpy shown is the one this cycle gives; the booklet value ({v} kJ mol<sup>−1</sup>) differs slightly because the data come from different sources.', { v: sg(cyc.c.booklet) });
    }
    function nameOf(key) {
      if (key === 'latt') return t('Lattice enthalpy');
      if (key === 'hf') return t('Enthalpy of formation');
      for (var i = 0; i < cyc.steps.length; i++) if (cyc.steps[i].key === key) return cyc.steps[i].name;
      return '';
    }
    function ionsText() {
      var c = cyc.c, M = MET[c.m], X = NON[c.x];
      return c.m + (M.q === 2 ? '^2+' : '^+') + '(g) + ' + (c.b > 1 ? c.b : '') + c.x + (X.q === 2 ? '^2-' : '^-') + '(g)';
    }
    /** Hess sum: ΔHf = Σ(steps) − ΔHlatt, rearranged for the unknown. */
    function sumHtml(U) {
      var c = cyc.c;
      var terms = cyc.steps.map(function (st) { return st.n > 1 ? st.n + '(' + sg(st.per) + ')' : '(' + sg(st.per) + ')'; });
      var out = [];
      out.push('<p class="r12-label">' + t('Hess’s law: going round the cycle, the total enthalpy change is zero.') + '</p>');
      out.push('<div class="worked__math">ΔH<sub>f</sub> = ' + t('sum of steps 1 to {n}', { n: cyc.steps.length }) + ' − ΔH<sub>latt</sub></div>');
      if (!U || U === 'hf') {
        out.push('<div class="worked__math">ΔH<sub>f</sub> = ' + terms.join(' + ') + ' − (' + sg(cyc.latt) + ')</div>');
        out.push('<div class="worked__math">ΔH<sub>f</sub> = ' + sg(cyc.top) + ' − ' + cyc.latt + ' = <b>' + sg(cyc.hf) + ' ' + KJ + '</b></div>');
      } else if (U === 'latt') {
        out.push('<div class="worked__math">ΔH<sub>latt</sub> = ' + t('sum of steps') + ' − ΔH<sub>f</sub></div>');
        out.push('<div class="worked__math">ΔH<sub>latt</sub> = ' + terms.join(' + ') + ' − (' + sg(cyc.hf) + ')</div>');
        out.push('<div class="worked__math">ΔH<sub>latt</sub> = ' + sg(cyc.top) + ' + ' + Math.abs(cyc.hf) + ' = <b>' + sg(cyc.latt) + ' ' + KJ + '</b></div>');
      } else {
        var st, idx;
        cyc.steps.forEach(function (s, i) { if (s.key === U) { st = s; idx = i; } });
        var others = 0, oterms = [];
        cyc.steps.forEach(function (s, i) { if (i !== idx) { others += s.val; oterms.push(s.n > 1 ? s.n + '(' + sg(s.per) + ')' : '(' + sg(s.per) + ')'); } });
        var lhs = st.n > 1 ? st.n + 'x' : 'x';
        out.push('<div class="worked__math">' + sg(cyc.hf) + ' = ' + oterms.join(' + ') + ' + ' + lhs + ' − ' + cyc.latt + '</div>');
        out.push('<div class="worked__math">' + lhs + ' = ' + sg(cyc.hf) + ' − (' + sg(others) + ') + ' + cyc.latt + ' = ' + sg(st.val) + '</div>');
        if (st.n > 1) out.push('<div class="worked__math">x = ' + sg(st.val) + ' ÷ ' + st.n + ' = <b>' + sg(st.per) + ' ' + KJ + '</b></div>');
        else out.push('<div class="worked__math">x = <b>' + sg(st.per) + ' ' + KJ + '</b></div>');
      }
      return out.join('');
    }
    function check() {
      var p = chem.parseNumber(ansIn.value);
      var right = valueOf(unk.value);
      if (!p) { fb.className = 'r12-status is-warn'; fb.innerHTML = t('Type a number, with a minus sign if it is negative.'); return; }
      var v = p.value;
      if (Math.abs(v - right) <= Math.max(2, Math.abs(right) * 0.003)) {
        answered = true; fb.className = 'r12-status is-ok'; fb.innerHTML = t('Correct: {v} kJ mol<sup>−1</sup>.', { v: sg(right) });
      } else if (Math.abs(v + right) <= Math.max(2, Math.abs(right) * 0.003)) {
        fb.className = 'r12-status is-warn'; fb.innerHTML = t('Right size, wrong sign. Look at the direction of that arrow in the cycle.');
      } else {
        // the doubling slip for MX2
        var st = null; cyc.steps.forEach(function (s) { if (s.key === unk.value) st = s; });
        if (st && st.n > 1 && Math.abs(v - st.val) <= 2) { fb.className = 'r12-status is-warn'; fb.innerHTML = t('That is the value for {n} mol. The question wants the value per mole of atoms or ions: divide by {n}.', { n: st.n }); }
        else { fb.className = 'r12-status is-bad'; fb.innerHTML = t('Not yet. Go round the cycle: every step up is +, every step down is −, and the total must equal ΔH<sub>f</sub>.'); }
      }
      render();
    }
    ansBtn.addEventListener('click', check);
    ansIn.addEventListener('keydown', function (e) { if (e.key === 'Enter') check(); });
    showBtn.addEventListener('click', function () { reveal = true; render(); });

    function drawBH(U, hidden) {
      svg.innerHTML = '';
      var c = cyc.c, n = cyc.steps.length;
      // levels: index 0..n (gaseous steps), then compound
      var energies = cyc.E.slice(); energies.push(cyc.hf);
      var labels = cyc.labels.slice(); labels.push(c.f + '(s)');
      var visible = function (i) { return i <= n ? i <= Math.min(shown, n) : shown > n; };
      // y positions: proportional, then pushed apart to a minimum gap in energy order
      var idx = energies.map(function (e, i) { return i; }).sort(function (a, b) { return energies[b] - energies[a] || a - b; });
      var eMax = energies[idx[0]], eMin = energies[idx[idx.length - 1]], H0 = 300, gap = 34, top = 24;
      var y = [];
      var prev = null;
      idx.forEach(function (i) {
        var yy = top + (eMax - energies[i]) / (eMax - eMin) * H0;
        if (prev !== null && yy < prev + gap) yy = prev + gap;
        y[i] = yy; prev = yy;
      });
      var height = prev + 26;
      svg.setAttribute('viewBox', '0 0 360 ' + Math.ceil(height));
      var g = sv('g', {}); svg.appendChild(g);
      // arrow x positions
      var xF = 206, xL = 346, x0 = 228, x1 = 322;
      var xs = cyc.steps.map(function (_, i) { return n === 1 ? x0 : x0 + i * (x1 - x0) / (n - 1); });
      // level line extents
      energies.forEach(function (e, i) {
        if (!visible(i)) return;
        var right;
        if (i === 0) right = xs[0] + 10;
        else if (i < n) right = xs[i] + 10;
        else right = xL + 8;            // the gaseous ions level and the compound reach the lattice arrow
        g.appendChild(sv('line', { x1: 6, y1: y[i], x2: right, y2: y[i], stroke: 'var(--ink)', 'stroke-width': i === n || i === n + 1 || i === 0 ? 2.5 : 1.8 }));
        g.appendChild(sv('text', { x: 8, y: y[i] - 6, class: 'r12-svg__label', 'data-i18n': 'off' }, uni(labels[i])));
      });
      // step arrows
      cyc.steps.forEach(function (st, i) {
        if (i >= shown) return;
        var isU = U === st.key && hidden;
        var x = xs[i], ya = y[i], yb = y[i + 1];
        arrow(g, x, ya, x, yb + (yb > ya ? -1 : 1), { color: isU ? 'var(--accent)' : 'var(--ink-2)', width: isU ? 3 : 2, head: 6 });
        var my = (ya + yb) / 2;
        g.appendChild(sv('circle', { cx: x, cy: my, r: 8, fill: 'var(--surface)', stroke: isU ? 'var(--accent)' : 'var(--ink-2)', 'stroke-width': 1.5 }));
        g.appendChild(sv('text', { x: x, y: my + 4, 'text-anchor': 'middle', class: 'r12-svg__num' }, isU ? '?' : String(i + 1)));
      });
      // lattice arrow: compound up to gaseous ions
      if (shown > n) {
        var isUL = U === 'latt' && hidden;
        arrow(g, xL, y[n + 1], xL, y[n] + 1, { color: isUL ? 'var(--accent)' : 'var(--ink)', width: isUL ? 3 : 2.5 });
        var ml = (y[n + 1] + y[n]) / 2;
        g.appendChild(sv('rect', { x: xL - 74, y: ml - 16, width: 70, height: 30, fill: 'var(--surface)' }));
        g.appendChild(sv('text', { x: xL - 6, y: ml - 4, 'text-anchor': 'end', class: 'r12-svg__val' }, 'ΔH(latt)'));
        g.appendChild(sv('text', { x: xL - 6, y: ml + 10, 'text-anchor': 'end', class: 'r12-svg__val' }, isUL ? '= ?' : '= ' + sg(cyc.latt)));
      }
      // formation arrow: elements down to compound
      if (shown > n + 1) {
        var isUF = U === 'hf' && hidden;
        arrow(g, xF, y[0], xF, y[n + 1] - 1, { color: isUF ? 'var(--accent)' : 'var(--ink)', width: isUF ? 3 : 2.5 });
        var mf = (y[0] + y[n + 1]) / 2;
        g.appendChild(sv('rect', { x: xF - 62, y: mf - 16, width: 58, height: 30, fill: 'var(--surface)' }));
        g.appendChild(sv('text', { x: xF - 6, y: mf - 4, 'text-anchor': 'end', class: 'r12-svg__val' }, 'ΔHf'));
        g.appendChild(sv('text', { x: xF - 6, y: mf + 10, 'text-anchor': 'end', class: 'r12-svg__val' }, isUF ? '= ?' : '= ' + sg(cyc.hf)));
      }
      g.appendChild(sv('text', { x: 354, y: height - 6, 'text-anchor': 'end', class: 'r12-svg__small' }, t('not to scale')));
    }
    S1.r12.bornHaber = build;   // exposed for the page's test script
    reset();
  });
})();
