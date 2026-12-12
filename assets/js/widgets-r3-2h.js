/* ==========================================================================
   Widgets for topic Reactivity 3.2 (Additional HL) — Electron transfer reactions.
   r3-2h.she          measure a half-cell against the standard hydrogen electrode
   r3-2h.cell         cell builder: two half-cells → electrodes, electron flow, equation, E⦵cell, ΔG⦵
   r3-2h.ladder       E⦵ ladder: pick an oxidizing agent and a reducing agent → will they react?
   r3-2h.electrolysis aqueous electrolysis explorer: solution, concentration, electrodes → products
   r3-2h.plating      electroplating set-up checker

   Data. Every E⦵ value is the one recorded for data booklet section 19 in
   docs/research/syllabus-reactivity3.md §4e (standard textbook values; that file notes they
   are not yet checked line by line against the official booklet). F = 9.65 × 10^4 C mol−1
   (S1.chem.constants.F). E⦵ values are stored in hundredths of a volt (integers) so that
   differences are exact. Balanced overall equations, n and ΔG⦵ are computed, never typed in.
   Every user-visible string goes through t("English text", {vars}).
   ========================================================================== */
(function () {
  'use strict';
  var S1 = window.S1, chem = S1.chem, el = S1.util.el;
  var t = S1.t || function (s, v) { return v ? s.replace(/\{(\w+)\}/g, function (_, k) { return v[k]; }) : s; };
  var NS = 'http://www.w3.org/2000/svg', MINUS = '−';
  var FARADAY = (chem.constants && chem.constants.F) || 96500;

  /* ---------- data: standard electrode potentials (hundredths of a volt) ----------
     ox / red: lists of [coefficient, species] for the reduction half-equation ox + n e− ⇌ red.
     metal: the metal of a metal/metal-ion half-cell (that metal is the electrode); others use Pt. */
  var COUPLES = [
    { id: 'li', ox: [[1, 'Li^+']], red: [[1, 'Li']], n: 1, E: -304, metal: 'Li' },
    { id: 'k', ox: [[1, 'K^+']], red: [[1, 'K']], n: 1, E: -293, metal: 'K' },
    { id: 'ca', ox: [[1, 'Ca^2+']], red: [[1, 'Ca']], n: 2, E: -287, metal: 'Ca' },
    { id: 'na', ox: [[1, 'Na^+']], red: [[1, 'Na']], n: 1, E: -271, metal: 'Na' },
    { id: 'mg', ox: [[1, 'Mg^2+']], red: [[1, 'Mg']], n: 2, E: -237, metal: 'Mg' },
    { id: 'al', ox: [[1, 'Al^3+']], red: [[1, 'Al']], n: 3, E: -166, metal: 'Al' },
    { id: 'mn', ox: [[1, 'Mn^2+']], red: [[1, 'Mn']], n: 2, E: -118, metal: 'Mn' },
    { id: 'h2o', ox: [[2, 'H2O']], red: [[1, 'H2'], [2, 'OH^-']], n: 2, E: -83, alkaline: true },
    { id: 'zn', ox: [[1, 'Zn^2+']], red: [[1, 'Zn']], n: 2, E: -76, metal: 'Zn' },
    { id: 'fe', ox: [[1, 'Fe^2+']], red: [[1, 'Fe']], n: 2, E: -45, metal: 'Fe' },
    { id: 'ni', ox: [[1, 'Ni^2+']], red: [[1, 'Ni']], n: 2, E: -26, metal: 'Ni' },
    { id: 'sn', ox: [[1, 'Sn^2+']], red: [[1, 'Sn']], n: 2, E: -14, metal: 'Sn' },
    { id: 'pb', ox: [[1, 'Pb^2+']], red: [[1, 'Pb']], n: 2, E: -13, metal: 'Pb' },
    { id: 'h', ox: [[2, 'H^+']], red: [[1, 'H2']], n: 2, E: 0 },
    { id: 'cu', ox: [[1, 'Cu^2+']], red: [[1, 'Cu']], n: 2, E: 34, metal: 'Cu' },
    { id: 'o2oh', ox: [[1, 'O2'], [2, 'H2O']], red: [[4, 'OH^-']], n: 4, E: 40, alkaline: true },
    { id: 'cu1', ox: [[1, 'Cu^+']], red: [[1, 'Cu']], n: 1, E: 52, metal: 'Cu' },
    { id: 'i2', ox: [[1, 'I2']], red: [[2, 'I^-']], n: 2, E: 54 },
    { id: 'fe3', ox: [[1, 'Fe^3+']], red: [[1, 'Fe^2+']], n: 1, E: 77 },
    { id: 'ag', ox: [[1, 'Ag^+']], red: [[1, 'Ag']], n: 1, E: 80, metal: 'Ag' },
    { id: 'br2', ox: [[1, 'Br2']], red: [[2, 'Br^-']], n: 2, E: 107 },
    { id: 'o2', ox: [[1, 'O2'], [4, 'H^+']], red: [[2, 'H2O']], n: 4, E: 123 },
    { id: 'cr', ox: [[1, 'Cr2O7^2-'], [14, 'H^+']], red: [[2, 'Cr^3+'], [7, 'H2O']], n: 6, E: 136 },
    { id: 'cl2', ox: [[1, 'Cl2']], red: [[2, 'Cl^-']], n: 2, E: 136 },
    { id: 'mn7', ox: [[1, 'MnO4^-'], [8, 'H^+']], red: [[1, 'Mn^2+'], [4, 'H2O']], n: 5, E: 151 },
    { id: 'f2', ox: [[1, 'F2']], red: [[2, 'F^-']], n: 2, E: 287 }
  ];
  var BY = {};
  COUPLES.forEach(function (c) { BY[c.id] = c; });
  /* Half-cells offered in the cell builder: no metals that react with water, no alkaline couples. */
  var CELL_IDS = ['mg', 'al', 'zn', 'fe', 'ni', 'pb', 'h', 'cu', 'i2', 'fe3', 'ag', 'br2', 'cl2'];

  /* ---------- formatting ------------------------------------------------------ */
  var SUBS = '₀₁₂₃₄₅₆₇₈₉', SUPS = { '2': '²', '3': '³', '+': '⁺', '-': '⁻' };
  /** 'Cr2O7^2-' → 'Cr₂O₇²⁻' for plain-text places (SVG, option labels). */
  function uni(s) {
    return String(s).replace(/\^(\d?)([+-])$/, function (_, d, sg) { return (d ? SUPS[d] : '') + SUPS[sg]; })
      .replace(/([A-Za-z)])(\d+)/g, function (_, a, d) { return a + d.split('').map(function (c) { return SUBS[+c]; }).join(''); });
  }
  function eV(e100) { return (e100 > 0 ? '+' : e100 < 0 ? MINUS : '') + (Math.abs(e100) / 100).toFixed(2); }
  function eVu(e100) { return eV(e100) + ' V'; }
  function eParen(e100) { return e100 < 0 ? '(' + eV(e100) + ')' : eV(e100); }
  function terms(list) { return list.map(function (p) { return (p[0] > 1 ? p[0] : '') + p[1]; }).join(' + '); }
  function eStr(n) { return (n > 1 ? n : '') + 'e-'; }
  function F(str) { return '<span class="chem">' + chem.formula(str) + '</span>'; }
  function redEq(c) { return F(terms(c.ox) + ' + ' + eStr(c.n) + ' <=> ' + terms(c.red)); }
  function redArrow(c) { return F(terms(c.ox) + ' + ' + eStr(c.n) + ' -> ' + terms(c.red)); }
  function oxArrow(c) { return F(terms(c.red) + ' -> ' + terms(c.ox) + ' + ' + eStr(c.n)); }
  function coupleUni(c) {
    return c.ox.map(function (p) { return uni(p[1]); }).join(', ') + ' / ' + c.red.map(function (p) { return uni(p[1]); }).join(', ');
  }
  /** Short couple label for the ladder: first oxidized species / first reduced species. */
  function ladderLabel(c) { return uni(c.ox[0][1]) + ' / ' + uni(c.red[0][1]); }
  function gcd(a, b) { while (b) { var r = a % b; a = b; b = r; } return a; }
  /** Balanced overall equation for: oxidizing agent from couple `o` (reduced) + reducing agent from couple `r` (oxidized). */
  function combine(o, r) {
    var L = o.n * r.n / gcd(o.n, r.n), a = L / o.n, b = L / r.n;
    var left = {}, right = {}, order = [];
    function add(side, list, k) { list.forEach(function (p) { if (order.indexOf(p[1]) < 0) order.push(p[1]); side[p[1]] = (side[p[1]] || 0) + p[0] * k; }); }
    add(left, o.ox, a); add(left, r.red, b); add(right, o.red, a); add(right, r.ox, b);
    order.forEach(function (s) {
      if (left[s] && right[s]) { var m = Math.min(left[s], right[s]); left[s] -= m; right[s] -= m; }
    });
    var g = L;
    order.forEach(function (s) { if (left[s]) g = gcd(g, left[s]); if (right[s]) g = gcd(g, right[s]); });
    function list(side) { return order.filter(function (s) { return side[s]; }).map(function (s) { return [side[s] / g, s]; }); }
    var l = list(left), rr = list(right);
    return { left: l, right: rr, n: L / g, html: F(terms(l) + ' -> ' + terms(rr)) };
  }
  function dGkJ(n, e100) { return -n * FARADAY * (e100 / 100) / 1000; }
  function fmtKJ(x) {
    var r = chem.roundSig(x, 3);
    var s = Math.abs(r) >= 1000 ? chem.sci(Math.abs(r), 3) : String(Math.abs(r));
    return (r < 0 ? MINUS : r > 0 ? '+' : '') + s;
  }
  function fmtJ(x) { var a = Math.round(Math.abs(x)); return (x < 0 ? MINUS : '') + String(a).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }

  /* ---------- SVG helpers ----------------------------------------------------- */
  function sv(tag, attrs, parent, text) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) if (attrs[k] != null) n.setAttribute(k, attrs[k]);
    if (text != null) n.textContent = text;
    if (parent) parent.appendChild(n);
    return n;
  }
  function clear(node) { while (node.firstChild) node.removeChild(node.firstChild); }
  function txt(parent, x, y, s, o) {
    o = o || {};
    return sv('text', { x: x, y: y, 'text-anchor': o.anchor || 'middle', 'font-size': o.size || 14,
      'font-weight': o.bold ? 700 : null, fill: o.fill || 'var(--ink)', class: o.cls || null, 'data-i18n': o.off ? 'off' : null }, parent, s);
  }
  /** Arrowhead (filled triangle) at (x, y) pointing along angle a (radians). */
  function head(parent, x, y, a, fill) {
    var s = 7, p = [[x, y], [x - s * Math.cos(a) + s * 0.6 * Math.sin(a), y - s * Math.sin(a) - s * 0.6 * Math.cos(a)],
      [x - s * Math.cos(a) - s * 0.6 * Math.sin(a), y - s * Math.sin(a) + s * 0.6 * Math.cos(a)]];
    sv('polygon', { points: p.map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' '), fill: fill || 'var(--accent)' }, parent);
  }
  function msgBox(parent) {
    var box = el('div', { class: 'r32h-msg', role: 'status', 'aria-live': 'polite', hidden: true });
    parent.appendChild(box);
    return {
      el: box,
      show: function (tone, html) { box.hidden = false; box.setAttribute('data-tone', tone); box.innerHTML = html; },
      hide: function () { box.hidden = true; box.innerHTML = ''; }
    };
  }
  function lines(box, arr) {
    box.innerHTML = '';
    arr.forEach(function (l) {
      if (l == null) return;
      if (typeof l === 'object') box.appendChild(el('p', { class: 'r32h-note', html: l.note }));
      else box.appendChild(el('div', { class: 'worked__math', html: l }));
    });
  }

  /* ---------- voltaic cell drawing (shared by .she and .cell) ------------------
     Draws two half-cells joined by a salt bridge and a voltmeter. Left = A, right = B. */
  function halfCellLabel(c) {
    if (c.metal) return uni(c.ox[0][1]) + '(aq)';
    if (c.id === 'h') return uni('H^+') + '(aq)';
    return c.ox.concat(c.red).map(function (p) { return uni(p[1]); }).join(', ') + '(aq)';
  }
  function electrodeName(c) { return c.metal || 'Pt'; }
  function drawCell(svg, A, B, o) {
    clear(svg);
    o = o || {};
    var same = A.id === B.id, cath = null, an = null;
    if (!same && A.E !== B.E) { cath = A.E > B.E ? A : B; an = cath === A ? B : A; }
    var X = [70, 270];                       // electrode centres
    var g = sv('g', {}, svg);
    // wires and voltmeter
    sv('path', { d: 'M' + X[0] + ' 74 V30 H151 M189 30 H' + X[1] + ' V74', fill: 'none', stroke: 'var(--ink-2)', 'stroke-width': 2 }, g);
    sv('circle', { cx: 170, cy: 30, r: 19, fill: 'var(--surface)', stroke: 'var(--ink-2)', 'stroke-width': 2 }, g);
    txt(g, 170, 36, 'V', { bold: true, size: 17, off: true });
    var volts = same ? 0 : Math.abs(A.E - B.E);
    txt(g, 170, 72, (volts / 100).toFixed(2) + ' V', { bold: true, size: 18, off: true });
    // electron flow
    if (an) {
      var dir = an === A ? 1 : -1;            // +1: electrons move to the right along the top wire
      [112, 228].forEach(function (x) {
        head(g, x + dir * 8, 30, dir > 0 ? 0 : Math.PI, 'var(--accent)');
        txt(g, x, 20, dir > 0 ? t('e⁻ →') : t('← e⁻'), { size: 15, fill: 'var(--accent-ink)', bold: true });
      });
    }
    // salt bridge
    sv('path', { d: 'M118 180 V104 H222 V180', fill: 'none', stroke: 'var(--line-strong)', 'stroke-width': 16, 'stroke-linejoin': 'round' }, g);
    sv('path', { d: 'M118 180 V104 H222 V180', fill: 'none', stroke: 'var(--surface-2)', 'stroke-width': 11, 'stroke-linejoin': 'round' }, g);
    txt(g, 170, 97, t('salt bridge'), { size: 14, fill: 'var(--ink-2)' });
    if (an) txt(g, 170, 130, an === A ? t('← anions') : t('anions →'), { size: 14, fill: 'var(--ink-2)' });
    // beakers
    [A, B].forEach(function (c, i) {
      var x0 = X[i] - 62, x1 = X[i] + 62;
      sv('rect', { x: x0, y: 150, width: 124, height: 98, fill: 'var(--surface-2)' }, g);
      sv('path', { d: 'M' + x0 + ' 118 V248 H' + x1 + ' V118', fill: 'none', stroke: 'var(--line-strong)', 'stroke-width': 2 }, g);
      sv('line', { x1: x0, y1: 150, x2: x1, y2: 150, stroke: 'var(--line-strong)', 'stroke-width': 1, 'stroke-dasharray': '4 3' }, g);
      var metal = !!c.metal, side = i ? -1 : 1;
      sv('rect', { x: X[i] - (metal ? 9 : 5), y: 74, width: metal ? 18 : 10, height: 150, fill: metal ? 'var(--ink-2)' : 'var(--line-strong)', stroke: 'var(--ink-2)', 'stroke-width': 1 }, g);
      txt(g, X[i] - side * 14, 92, electrodeName(c), { anchor: i ? 'start' : 'end', bold: true, size: 15, off: true });
      if (c.id === 'h') {
        [[-14, 210], [12, 196], [-10, 180], [15, 168]].forEach(function (b) { sv('circle', { cx: X[i] + b[0], cy: b[1], r: 3.5, fill: 'none', stroke: 'var(--ink-2)' }, g); });
        txt(g, X[i] - side * 14, 112, uni('H2') + '(g)', { anchor: i ? 'start' : 'end', size: 13, off: true });
      }
      var lab = halfCellLabel(c);
      txt(g, X[i], 240, lab, { size: lab.length > 12 ? 12 : 15, off: true });
      if (o.she && c.id === 'h') txt(g, X[i] + 20, 170, t('1.00 mol dm⁻³'), { size: 12, fill: 'var(--ink-2)', anchor: 'start' });
      // role labels
      var role = c === cath ? t('cathode (+)') : c === an ? t('anode (−)') : '';
      var proc = c === cath ? t('reduction') : c === an ? t('oxidation') : '';
      if (same) { role = t('identical'); proc = t('no reaction'); }
      if (!same && !an) { role = t('equal E⦵'); proc = t('no reaction'); }
      txt(g, X[i], 272, role, { bold: true, size: 16 });
      txt(g, X[i], 292, proc, { size: 15, fill: 'var(--ink-2)' });
    });
    if (o.she) txt(g, X[0] + 14, 140, t('SHE'), { bold: true, size: 14, anchor: 'start' });
    return { cath: cath, an: an };
  }
  function cellOption(c) { return { value: c.id, label: (c.metal ? uni(c.ox[0][1]) + ' / ' + c.metal : coupleUni(c)) + '  (' + eV(c.E) + ' V)' }; }

  /* ---------- r3-2h.she -------------------------------------------------------- */
  S1.widgets.register('r3-2h.she', function (w) {
    var ids = CELL_IDS.filter(function (id) { return id !== 'h'; });
    var pick = w.select({ label: t('Half-cell to measure'), options: ids.map(function (id) { return cellOption(BY[id]); }), value: w.options.start || 'zn', onChange: update });
    var svg = w.svg('0 0 340 300', { label: t('A standard hydrogen electrode joined by a salt bridge and a voltmeter to a second half-cell') });
    svg.setAttribute('class', 'r32h-svg');
    var setV = w.readoutItem(t('Voltmeter reading'));
    var setSign = w.readoutItem(t('Sign of the measured electrode'));
    var setE = w.readoutItem(t('Standard electrode potential, E⦵'));
    var work = el('div', { class: 'r32h-working' });
    w.stage.appendChild(work);
    function update() {
      var c = BY[pick.value], H = BY.h;
      drawCell(svg, H, c, { she: true });
      var name = electrodeName(c), pos = c.E > 0;
      setV((Math.abs(c.E) / 100).toFixed(2) + ' V');
      setSign(pos ? t('{el} electrode is positive', { el: name }) : t('{el} electrode is negative', { el: name }));
      setE(eVu(c.E));
      lines(work, [
        { note: pos ? t('The {el} electrode is positive, so reduction happens there. Its half-cell takes electrons from the hydrogen electrode more readily than H⁺ does.', { el: name })
          : t('The {el} electrode is negative, so oxidation happens there. It gives electrons to the hydrogen electrode more readily than H₂ does.', { el: name }) },
        redEq(c) + '    <i>E</i><sup>⦵</sup> = ' + eVu(c.E),
        { note: t('E⦵ is the reading, with the sign of the measured electrode. The hydrogen electrode is 0.00 V by convention.') }
      ]);
    }
    update();
  });

  /* ---------- r3-2h.cell ------------------------------------------------------- */
  S1.widgets.register('r3-2h.cell', function (w) {
    var opts = CELL_IDS.map(function (id) { return cellOption(BY[id]); });
    var a = w.select({ label: t('Left half-cell'), options: opts, value: w.options.left || 'zn', onChange: update });
    var b = w.select({ label: t('Right half-cell'), options: opts, value: w.options.right || 'cu', onChange: update });
    w.button(t('Swap sides'), function () { var v = a.value; a.set(b.value); b.set(v); update(); });
    var svg = w.svg('0 0 340 300', { label: t('Voltaic cell: two half-cells, a salt bridge, a voltmeter and the direction of electron flow') });
    svg.setAttribute('class', 'r32h-svg');
    var setPos = w.readoutItem(t('Positive electrode (cathode)'));
    var setNeg = w.readoutItem(t('Negative electrode (anode)'));
    var setE = w.readoutItem(t('E⦵cell'));
    var setG = w.readoutItem(t('ΔG⦵'));
    var work = el('div', { class: 'r32h-working' });
    w.stage.appendChild(work);
    function update() {
      var A = BY[a.value], B = BY[b.value];
      var r = drawCell(svg, A, B, {});
      if (!r.an) {
        setPos('—'); setNeg('—'); setE('0.00 V'); setG('0 ' + chem.unit('kJ mol-1'));
        lines(work, [{ note: A.id === B.id ? t('Both half-cells are the same, so there is no potential difference and no reaction. Choose two different half-cells.')
          : t('These two half-cells have the same E⦵, so E⦵cell = 0.00 V. Neither direction is favoured under standard conditions.') }]);
        return;
      }
      var c = r.cath, n = r.an, eq = combine(c, n), ecell = c.E - n.E, g = dGkJ(eq.n, ecell);
      setPos(electrodeName(c) + (c.metal ? '' : ' (' + coupleUni(c) + ')'));
      setNeg(electrodeName(n) + (n.metal ? '' : ' (' + coupleUni(n) + ')'));
      setE(eVu(ecell));
      setG(fmtKJ(g) + ' ' + chem.unit('kJ mol-1'));
      lines(work, [
        { note: t('Cathode (+), reduction: the half-cell with the more positive E⦵.') },
        redArrow(c),
        { note: t('Anode (−), oxidation: the half-cell with the less positive E⦵. Its half-equation is reversed.') },
        oxArrow(n),
        { note: t('Overall equation: multiply to make the electrons equal, then add. Here {n} electrons are transferred.', { n: eq.n }) },
        eq.html,
        '<i>E</i><sup>⦵</sup><sub>cell</sub> = <i>E</i><sup>⦵</sup>(cathode) − <i>E</i><sup>⦵</sup>(anode) = ' + eV(c.E) + ' − ' + eParen(n.E) + ' = <b>' + eVu(ecell) + '</b>',
        { note: t('E⦵ values are never multiplied by the coefficients in the equation.') },
        '<span class="nowrap">Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup></span> = −' + eq.n + ' × 96 500 × ' + (ecell / 100).toFixed(2) + ' = ' + fmtJ(g * 1000) + ' J mol<sup>−1</sup> = <b>' + fmtKJ(g) + ' kJ mol<sup>−1</sup></b>'
      ]);
    }
    update();
  });

  /* ---------- r3-2h.ladder ----------------------------------------------------- */
  S1.widgets.register('r3-2h.ladder', function (w) {
    var pickable = COUPLES.filter(function (c) { return !c.alkaline; });
    function oxLabel(c) { return c.ox.map(function (p) { return uni(p[1]); }).join(' + ') + '  (' + eV(c.E) + ' V)'; }
    function redLabel(c) { return c.red.filter(function (p) { return p[1] !== 'H2O' || c.red.length === 1; }).map(function (p) { return uni(p[1]); }).join(' + ') + '  (' + eV(c.E) + ' V)'; }
    var oxSel = w.select({ label: t('Oxidizing agent (left side)'), options: pickable.slice().reverse().map(function (c) { return { value: c.id, label: oxLabel(c) }; }), value: w.options.ox || 'cl2', onChange: function () { quiz = null; update(); } });
    var redSel = w.select({ label: t('Reducing agent (right side)'), options: pickable.map(function (c) { return { value: c.id, label: redLabel(c) }; }), value: w.options.red || 'br2', onChange: function () { quiz = null; update(); } });
    w.button(t('Test me'), newQuiz, { primary: true });
    var svg = w.svg('0 0 320 660', { label: t('Standard electrode potentials on a vertical scale from −3 V to +3 V, most positive at the top') });
    svg.setAttribute('class', 'r32h-svg');
    var box = msgBox(w.stage);
    var setOx = w.readoutItem(t('Oxidizing agent'));
    var setRed = w.readoutItem(t('Reducing agent'));
    var setE = w.readoutItem(t('E⦵cell'));
    var setVerdict = w.readoutItem(t('Prediction'), { text: true });
    var work = el('div', { class: 'r32h-working' });
    w.stage.appendChild(work);
    var quiz = null;

    var TOP = 66, BOT = 600, EMAX = 300, EMIN = -310;
    function yOf(e100) { return TOP + (EMAX - e100) / (EMAX - EMIN) * (BOT - TOP); }
    // label positions: sorted from top (most positive) to bottom, at least GAP apart
    var GAP = 20.5, sorted = COUPLES.slice().sort(function (p, q) { return q.E - p.E; });
    var ly = sorted.map(function (c) { return yOf(c.E); });
    for (var i = 1; i < ly.length; i++) ly[i] = Math.max(ly[i], ly[i - 1] + GAP);
    if (ly[ly.length - 1] > BOT + 16) { ly[ly.length - 1] = BOT + 16; for (var j = ly.length - 2; j >= 0; j--) ly[j] = Math.min(ly[j], ly[j + 1] - GAP); }
    var LY = {};
    sorted.forEach(function (c, k) { LY[c.id] = ly[k]; });

    function draw(showResult) {
      clear(svg);
      var o = BY[oxSel.value], r = BY[redSel.value];
      txt(svg, 4, 20, t('↑ stronger oxidizing agents (left side)'), { anchor: 'start', size: 14, bold: true });
      txt(svg, 4, 652, t('↓ stronger reducing agents (right side)'), { anchor: 'start', size: 14, bold: true });
      txt(svg, 316, 44, t('E⦵ / V'), { anchor: 'end', size: 13, fill: 'var(--ink-2)' });
      sv('line', { x1: 40, y1: TOP - 8, x2: 40, y2: BOT + 8, stroke: 'var(--ink-2)', 'stroke-width': 2 }, svg);
      for (var v = -3; v <= 3; v++) {
        var y = yOf(v * 100);
        sv('line', { x1: 34, y1: y, x2: 40, y2: y, stroke: 'var(--ink-2)', 'stroke-width': 1.5 }, svg);
        txt(svg, 30, y + 5, (v > 0 ? '+' : v < 0 ? MINUS : '') + Math.abs(v), { anchor: 'end', size: 14, fill: 'var(--ink-2)', off: true });
      }
      if (showResult && o.id !== r.id) {
        var y1 = yOf(o.E), y2 = yOf(r.E);
        sv('line', { x1: 40, y1: y1, x2: 40, y2: y2, stroke: o.E > r.E ? 'var(--accent)' : 'var(--ink-3)', 'stroke-width': 6, 'stroke-linecap': 'round' }, svg);
      }
      sorted.forEach(function (c) {
        var yE = yOf(c.E), yL = LY[c.id], isO = c.id === o.id, isR = c.id === r.id;
        if (isO || isR) sv('rect', { x: 58, y: yL - 15, width: 262, height: 20, fill: 'var(--accent-soft)' }, svg);
        sv('line', { x1: 40, y1: yE, x2: 60, y2: yL - 5, stroke: isO || isR ? 'var(--accent)' : 'var(--line-strong)', 'stroke-width': 1 }, svg);
        txt(svg, 63, yL, ladderLabel(c), { anchor: 'start', size: 14.5, bold: isO || isR, fill: c.alkaline ? 'var(--ink-3)' : 'var(--ink)', off: true });
        txt(svg, 318, yL, eV(c.E), { anchor: 'end', size: 14.5, bold: isO || isR, fill: c.alkaline ? 'var(--ink-3)' : 'var(--ink)', off: true });
        var tag = isO && isR ? t('both') : isO ? t('oxidizing agent') : isR ? t('reducing agent') : '';
        if (tag) txt(svg, 270, yL, tag, { anchor: 'end', size: 12, fill: 'var(--accent-ink)', bold: true });
      });
    }
    function verdict(o, r) {
      var e = o.E - r.E;
      if (o.id === r.id) return { e: 0, ok: false, text: t('These are the two sides of the same half-equation. Choose species from two different half-equations.') };
      if (e > 0) return { e: e, ok: true, text: t('E⦵cell is positive, so the reaction is spontaneous under standard conditions: {ox} oxidizes {red}.', { ox: uni(o.ox[0][1]), red: uni(r.red[0][1]) }) };
      if (e < 0) return { e: e, ok: false, text: t('E⦵cell is negative, so there is no reaction under standard conditions. (The reverse reaction is the spontaneous one.)') };
      return { e: 0, ok: false, text: t('E⦵cell = 0.00 V, so neither direction is favoured under standard conditions.') };
    }
    function update() {
      var o = BY[oxSel.value], r = BY[redSel.value], v = verdict(o, r);
      var hidden = quiz && !quiz.answered;
      draw(!hidden);
      setOx(F(o.ox.map(function (p) { return p[1]; }).join(' + ')) + ' (' + eVu(o.E) + ')');
      setRed(F(r.red.map(function (p) { return p[1]; }).join(' + ')) + ' (' + eVu(r.E) + ')');
      if (hidden) { setE('?'); setVerdict(t('Make your prediction first.')); work.innerHTML = ''; return; }
      if (!quiz) box.hide();
      setE(o.id === r.id ? '—' : eVu(v.e));
      setVerdict(v.text);
      if (o.id === r.id) { lines(work, []); return; }
      var arr = [
        { note: t('Reduction (oxidizing agent):') }, redArrow(o),
        { note: t('Oxidation (reducing agent):') }, oxArrow(r),
        '<i>E</i><sup>⦵</sup><sub>cell</sub> = ' + eV(o.E) + ' − ' + eParen(r.E) + ' = <b>' + eVu(v.e) + '</b>'
      ];
      if (v.e > 0) { var eq = combine(o, r); arr.push({ note: t('Overall equation ({n} electrons transferred):', { n: eq.n }) }, eq.html); }
      lines(work, arr);
    }
    function newQuiz() {
      var o, r, guard = 0;
      do {
        o = pickable[Math.floor(Math.random() * pickable.length)];
        r = pickable[Math.floor(Math.random() * pickable.length)];
        guard++;
      } while ((o.id === r.id || o.E === r.E || (quiz && quiz.o === o.id && quiz.r === r.id)) && guard < 100);
      oxSel.set(o.id); redSel.set(r.id);
      quiz = { o: o.id, r: r.id, answered: false };
      var ask = el('p', { html: t('Will {ox} react with {red} under standard conditions? Use the ladder, then choose.', { ox: F(o.ox[0][1]), red: F(r.red[0][1]) }) });
      var row = el('div', { class: 'btn-row' });
      [[true, t('It reacts')], [false, t('No reaction')]].forEach(function (pr) {
        var bt = el('button', { class: 'btn btn--small', type: 'button', html: pr[1] });
        bt.addEventListener('click', function () { answer(pr[0]); });
        row.appendChild(bt);
      });
      box.show('info', ''); box.el.appendChild(ask); box.el.appendChild(row);
      update();
    }
    function answer(says) {
      if (!quiz || quiz.answered) return;
      var o = BY[quiz.o], r = BY[quiz.r], right = (o.E > r.E) === says;
      quiz.answered = true;
      box.show(right ? 'ok' : 'bad', '<p>' + (right ? t('Correct.') : t('Not this time.')) + ' ' +
        (o.E > r.E ? t('The oxidizing agent is higher on the ladder than the reducing agent, so E⦵cell is positive.')
          : t('The oxidizing agent is lower on the ladder than the reducing agent, so E⦵cell is negative.')) + '</p>');
      update();
    }
    update();
  });

  /* ---------- r3-2h.electrolysis ----------------------------------------------- */
  S1.widgets.register('r3-2h.electrolysis', function (w) {
    var SOLS = [
      { id: 'nacl', f: 'NaCl', cat: 'na', an: 'cl' },
      { id: 'cuso4', f: 'CuSO4', cat: 'cu', an: 'so4' },
      { id: 'water', f: 'H2SO4', cat: 'h', an: 'so4', water: true },
      { id: 'na2so4', f: 'Na2SO4', cat: 'na', an: 'so4' },
      { id: 'cucl2', f: 'CuCl2', cat: 'cu', an: 'cl' },
      { id: 'ki', f: 'KI', cat: 'k', an: 'i' },
      { id: 'kbr', f: 'KBr', cat: 'k', an: 'br' },
      { id: 'agno3', f: 'AgNO3', cat: 'ag', an: 'no3' },
      { id: 'naoh', f: 'NaOH', cat: 'na', an: 'oh' }
    ];
    var SOL = {};
    SOLS.forEach(function (s) { SOL[s.id] = s; });
    var ANION = { cl: { couple: 'cl2', sp: 'Cl^-', prod: 'Cl2' }, br: { couple: 'br2', sp: 'Br^-', prod: 'Br2' }, i: { couple: 'i2', sp: 'I^-', prod: 'I2' },
      so4: { sp: 'SO4^2-' }, no3: { sp: 'NO3^-' }, oh: { couple: 'o2oh', sp: 'OH^-', prod: 'O2' } };
    function solLabel(s) { return s.water ? t('water (acidified with dilute H₂SO₄)') : uni(s.f) + '(aq)'; }
    var sol = w.select({ label: t('Solution'), options: SOLS.map(function (s) { return { value: s.id, label: solLabel(s) }; }), value: w.options.start || 'nacl', onChange: onSol });
    var conc = w.select({ label: t('Concentration'), options: [{ value: 'conc', label: t('concentrated') }, { value: 'dil', label: t('dilute') }], value: 'conc', onChange: update });
    var elec = w.select({ label: t('Electrodes'), options: [{ value: 'inert', label: t('inert (graphite or platinum)') }], value: 'inert', onChange: update });
    var svg = w.svg('0 0 320 300', { label: t('Electrolytic cell: a power supply, an anode on the left and a cathode on the right, dipping into the solution') });
    svg.setAttribute('class', 'r32h-svg');
    var setC = w.readoutItem(t('Cathode (−) product'));
    var setA = w.readoutItem(t('Anode (+) product'));
    var setS = w.readoutItem(t('What happens to the solution'), { text: true });
    var tableBox = el('div', { class: 'r32h-working' });
    w.stage.appendChild(tableBox);

    function onSol() {
      var s = SOL[sol.value];
      var list = [{ value: 'inert', label: t('inert (graphite or platinum)') }];
      if (s.cat === 'cu') list.push({ value: 'cu', label: t('copper') });
      elec.setOptions(list);
      update();
    }
    function decide() {
      var s = SOL[sol.value], dilute = conc.value === 'dil', cu = elec.value === 'cu' && s.cat === 'cu';
      // cathode: the species with the most positive E⦵ is reduced
      var catC = [{ c: BY[s.cat], sp: BY[s.cat].ox[0][1], prod: BY[s.cat].metal || 'H2' }];
      if (s.cat !== 'h') catC.push({ c: BY.h2o, sp: 'H2O', prod: 'H2', water: true });
      var cat = catC.reduce(function (p, q) { return q.c.E > p.c.E ? q : p; });
      // anode: the species with the least positive E⦵ is oxidized
      var A = ANION[s.an], anC = [];
      if (cu) anC.push({ c: BY.cu, sp: 'Cu', prod: 'Cu^2+', electrode: true, eq: oxArrow(BY.cu) });
      if (A.couple && s.an !== 'oh') anC.push({ c: BY[A.couple], sp: A.sp, prod: A.prod, eq: oxArrow(BY[A.couple]) });
      if (s.an === 'oh') anC.push({ c: BY.o2oh, sp: 'OH^-', prod: 'O2', water: true, eq: oxArrow(BY.o2oh) });
      else anC.push({ c: BY.o2, sp: 'H2O', prod: 'O2', water: true, eq: oxArrow(BY.o2) });
      var an = anC.reduce(function (p, q) { return q.c.E < p.c.E ? q : p; });
      var concNote = null;
      if (s.an === 'cl' && !cu) {
        var cl = anC.filter(function (x) { return x.sp === 'Cl^-'; })[0], wt = anC.filter(function (x) { return x.water; })[0];
        if (dilute) { an = wt; concNote = t('Dilute: E⦵ predicts oxygen (+1.23 V is less positive than +1.36 V), and mainly oxygen forms. Some chlorine may also form.'); }
        else { an = cl; concNote = t('Concentrated: the two E⦵ values are close, and the high concentration of Cl⁻ makes chlorine the main product, even though E⦵ alone predicts oxygen.'); }
      }
      return { s: s, cu: cu, dilute: dilute, catC: catC, cat: cat, anC: anC, an: an, concNote: concNote };
    }
    function solutionText(d) {
      var s = d.s;
      if (d.cu && d.an.electrode) return t('The copper anode dissolves and copper is deposited on the cathode at the same rate. The Cu²⁺ concentration and the blue colour stay the same.');
      if (d.cat.water && d.an.water) return t('Only water is decomposed: 2H₂O → 2H₂ + O₂. The volume of hydrogen is twice the volume of oxygen, and the solution slowly becomes more concentrated.');
      if (s.water) return t('Only water is decomposed: 2H₂O → 2H₂ + O₂. The volume of hydrogen is twice the volume of oxygen, and the acid slowly becomes more concentrated.');
      if (d.cat.water && !d.an.water) return t('OH⁻ ions form at the cathode and the halide ions are used up, so the solution becomes alkaline ({base} forms).', { base: s.cat === 'na' ? 'NaOH' : 'KOH' });
      if (!d.cat.water && d.an.water) return s.cat === 'cu' ? t('Cu²⁺ ions are used up, so the blue colour fades. H⁺ ions form at the anode, so the solution becomes acidic.')
        : t('Ag⁺ ions are used up and H⁺ ions form at the anode, so the solution becomes acidic.');
      return t('Copper(II) chloride is used up, so the blue-green colour fades.');
    }
    function prodName(x) { return x.electrode ? t('copper dissolves (Cu²⁺)') : uni(x.prod); }
    function drawSetup(d) {
      clear(svg);
      var XL = 100, XR = 220, g = sv('g', {}, svg);
      // power supply
      sv('path', { d: 'M' + XL + ' 74 V34 H148 M172 34 H' + XR + ' V74', fill: 'none', stroke: 'var(--ink-2)', 'stroke-width': 2 }, g);
      sv('line', { x1: 150, y1: 20, x2: 150, y2: 48, stroke: 'var(--ink)', 'stroke-width': 2 }, g);
      sv('line', { x1: 170, y1: 26, x2: 170, y2: 42, stroke: 'var(--ink)', 'stroke-width': 5 }, g);
      txt(g, 138, 20, '+', { bold: true, size: 18, off: true });
      txt(g, 184, 20, MINUS, { bold: true, size: 18, off: true });
      // beaker and solution
      sv('rect', { x: 30, y: 130, width: 260, height: 120, fill: 'var(--surface-2)' }, g);
      sv('path', { d: 'M30 100 V250 H290 V100', fill: 'none', stroke: 'var(--line-strong)', 'stroke-width': 2 }, g);
      sv('line', { x1: 30, y1: 130, x2: 290, y2: 130, stroke: 'var(--line-strong)', 'stroke-dasharray': '4 3' }, g);
      txt(g, 160, 212, d.s.water ? t('water + dilute H₂SO₄') : uni(d.s.f) + '(aq)', { size: 14, off: !d.s.water });
      if (d.s.an === 'cl' && !d.cu) txt(g, 160, 232, d.dilute ? t('dilute') : t('concentrated'), { size: 14, fill: 'var(--ink-2)' });
      // electrodes
      [XL, XR].forEach(function (x, i) {
        var copper = d.cu, isAnode = i === 0;
        var wdt = copper && isAnode ? 12 : 16;
        sv('rect', { x: x - wdt / 2, y: 74, width: wdt, height: 150, fill: copper ? 'var(--ink-2)' : 'var(--ink-3)', stroke: 'var(--ink-2)' }, g);
        txt(g, x + (i ? 13 : -13), 92, copper ? 'Cu' : 'C', { anchor: i ? 'start' : 'end', bold: true, size: 15, off: true });
      });
      // products
      function bubbles(x) { [[-15, 205], [13, 190], [-12, 172], [15, 156], [-14, 142]].forEach(function (b) { sv('circle', { cx: x + b[0], cy: b[1], r: 4, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 1.3 }, g); }); }
      if (d.cat.prod === 'H2') bubbles(XR);
      else sv('rect', { x: XR - 12, y: 134, width: 24, height: 94, fill: 'none', stroke: 'var(--accent)', 'stroke-width': 4 }, g);
      if (d.an.prod === 'O2' || d.an.prod === 'Cl2') bubbles(XL);
      else if (d.an.electrode) sv('path', { d: 'M' + (XL - 6) + ' 140 l-3 12 l3 12 l-3 12 l3 12 l-3 12 l3 12 l-3 12', fill: 'none', stroke: 'var(--surface-2)', 'stroke-width': 3 }, g);
      else sv('path', { d: 'M' + (XL + 10) + ' 140 q8 20 -2 40 q-8 20 4 40', fill: 'none', stroke: 'var(--accent)', 'stroke-width': 3, 'stroke-dasharray': '3 3' }, g);
      txt(g, XL, 273, t('anode (+)'), { bold: true, size: 16 });
      txt(g, XR, 273, t('cathode (−)'), { bold: true, size: 16 });
      txt(g, XL, 293, prodName(d.an), { size: 15, fill: 'var(--accent-ink)', bold: true });
      txt(g, XR, 293, d.cat.prod === 'H2' ? uni('H2') : d.cat.prod, { size: 15, fill: 'var(--accent-ink)', bold: true, off: true });
    }
    function update() {
      var d = decide(), s = d.s;
      conc.el.hidden = s.an !== 'cl' || d.cu;
      drawSetup(d);
      var catEq = d.cat.water ? redArrow(BY.h2o) : redArrow(d.cat.c);
      setC(d.cat.prod === 'H2' ? F('H2') + ' ' + t('(hydrogen gas)') : d.cat.prod + ' ' + t('(metal deposited)'));
      setA(d.an.electrode ? t('Cu dissolves as Cu²⁺') : F(d.an.prod));
      setS(solutionText(d));
      // comparison table
      function row(x, chosen, side) {
        var eq = side === 'c' ? (x.water ? redArrow(BY.h2o) : redArrow(x.c)) : x.eq;
        return '<tr' + (chosen ? ' class="r32h-chosen"' : '') + '><td>' + eq + (x.electrode ? ' ' + t('(the anode itself)') : '') +
          '</td><td class="num">' + eVu(x.c.E) + '</td><td>' + (chosen ? '<b>' + t('✓ happens') + '</b>' : '') + '</td></tr>';
      }
      var head = '<thead><tr><th scope="col">' + t('Possible reaction') + '</th><th scope="col" class="num">E⦵</th><th scope="col"><span class="sr-only">' + t('Result') + '</span></th></tr></thead>';
      var html = '<p class="r32h-cap">' + t('At the cathode (−): the most positive E⦵ is reduced.') + '</p><div class="table-scroll"><table class="data r32h-table">' + head + '<tbody>' +
        d.catC.map(function (x) { return row(x, x === d.cat, 'c'); }).join('') + '</tbody></table></div>';
      html += '<p class="r32h-cap">' + t('At the anode (+): the least positive E⦵ is oxidized.') + '</p>';
      if (s.an === 'so4' || s.an === 'no3') {
        html += '<p class="r32h-note">' + t('{ion} is very hard to oxidize, so it is not discharged at the anode.', { ion: F(ANION[s.an].sp) }) + '</p>';
      }
      html += '<div class="table-scroll"><table class="data r32h-table">' + head + '<tbody>' +
        d.anC.map(function (x) { return row(x, x === d.an, 'a'); }).join('') + '</tbody></table></div>';
      if (d.concNote) html += '<p class="r32h-note">' + d.concNote + '</p>';
      if (s.cat !== 'h' && d.cat.water && !s.water) html += '<p class="r32h-note">' + t('Water is reduced instead of {ion}: its E⦵ (−0.83 V) is much more positive.', { ion: F(BY[s.cat].ox[0][1]) }) + '</p>';
      html += '<p class="r32h-note">' + t('Half-equations:') + '</p><div class="worked__math">' + t('cathode:') + ' ' + catEq + '</div><div class="worked__math">' + t('anode:') + ' ' + d.an.eq + '</div>';
      tableBox.innerHTML = html;
      S1.enhance(tableBox);
    }
    onSol();
  });

  /* ---------- r3-2h.plating ---------------------------------------------------- */
  S1.widgets.register('r3-2h.plating', function (w) {
    var METALS = { ag: { name: t('silver'), sym: 'Ag', couple: 'ag' }, cu: { name: t('copper'), sym: 'Cu', couple: 'cu' }, ni: { name: t('nickel'), sym: 'Ni', couple: 'ni' } };
    var ELYTES = [{ id: 'agno3', f: 'AgNO3', cat: 'ag' }, { id: 'cuso4', f: 'CuSO4', cat: 'cu' }, { id: 'niso4', f: 'NiSO4', cat: 'ni' }, { id: 'nano3', f: 'NaNO3', cat: 'na' }];
    var EL = {};
    ELYTES.forEach(function (e) { EL[e.id] = e; });
    var metal = w.select({ label: t('Plate the key with'), options: [{ value: 'ag', label: t('silver') }, { value: 'cu', label: t('copper') }, { value: 'ni', label: t('nickel') }], value: 'ag', onChange: update });
    var term = w.select({ label: t('Connect the key to the'), options: [{ value: 'neg', label: t('negative terminal') }, { value: 'pos', label: t('positive terminal') }], value: w.options.term || 'pos', onChange: update });
    var other = w.select({ label: t('Other electrode'), options: [{ value: 'bar', label: t('a bar of the plating metal') }, { value: 'c', label: t('a graphite rod') }], value: 'bar', onChange: update });
    var elyte = w.select({ label: t('Electrolyte'), options: ELYTES.map(function (e) { return { value: e.id, label: uni(e.f) + '(aq)' }; }), value: w.options.elyte || 'cuso4', onChange: update });
    var time = w.slider({ label: t('Time switched on'), min: 0, max: 10, step: 1, value: 4, unit: 'min', onInput: update });
    var svg = w.svg('0 0 320 300', { label: t('Electroplating cell: a key and a second electrode in an electrolyte, joined to a power supply') });
    svg.setAttribute('class', 'r32h-svg');
    var setCat = w.readoutItem(t('Cathode (−) equation'));
    var setAn = w.readoutItem(t('Anode (+) equation'));
    var setRes = w.readoutItem(t('Result'), { text: true });
    var box = el('div', { class: 'r32h-checks' });
    w.stage.appendChild(box);

    function drawKey(g, x, coat, corrode) {
      var k = sv('g', {}, g);
      sv('line', { x1: x, y1: 74, x2: x, y2: 128, stroke: 'var(--ink-2)', 'stroke-width': 2 }, k);
      var fill = 'var(--ink-3)', st = coat > 0 ? 'var(--accent)' : 'var(--ink-2)', sw = coat > 0 ? 1 + coat : 1.2;
      sv('rect', { x: x - 5, y: 128, width: 10, height: 70, fill: fill, stroke: st, 'stroke-width': sw }, k);
      sv('rect', { x: x + 5, y: 140, width: 9, height: 7, fill: fill, stroke: st, 'stroke-width': sw }, k);
      sv('rect', { x: x + 5, y: 156, width: 6, height: 7, fill: fill, stroke: st, 'stroke-width': sw }, k);
      sv('circle', { cx: x, cy: 213, r: 16, fill: fill, stroke: st, 'stroke-width': sw }, k);
      sv('circle', { cx: x, cy: 213, r: 6, fill: 'var(--surface-2)', stroke: st, 'stroke-width': 1 }, k);
      if (corrode) [[-3, 170], [2, 185], [-2, 200], [8, 222]].forEach(function (p) { sv('circle', { cx: x + p[0], cy: p[1], r: 2.5, fill: 'var(--surface-2)' }, k); });
    }
    function update() {
      var m = METALS[metal.value], e = EL[elyte.value], keyNeg = term.value === 'neg', bar = other.value === 'bar', min = time.value;
      // cathode: whatever is on the negative terminal; the electrolyte cation (or water) is reduced
      var cation = BY[e.cat], waterWins = BY.h2o.E > cation.E;
      var deposit = waterWins ? null : cation.metal;
      var catEq = waterWins ? redArrow(BY.h2o) : redArrow(cation);
      // anode: whatever is on the positive terminal
      var anodeIsKey = !keyNeg, anEq, anodeDissolves = false;
      if (anodeIsKey) { anEq = oxArrow(BY.fe); anodeDissolves = true; }
      else if (bar) { anEq = oxArrow(BY[m.couple]); anodeDissolves = true; }
      else anEq = oxArrow(BY.o2);
      setCat(catEq); setAn(anEq);
      var checks = [], good = keyNeg && bar && deposit === m.sym;
      checks.push(keyNeg ? ['ok', t('The key is the cathode (negative), so metal ions are reduced onto it.')]
        : ['bad', t('The key is the anode (positive), so it is oxidized: the iron in the steel key dissolves. The object must be the cathode.')]);
      checks.push(bar ? ['ok', t('The anode is a bar of {m}. It dissolves and replaces the ions that are deposited.', { m: m.name })]
        : ['warn', t('A graphite anode works for a while, but water is oxidized to oxygen there, so the metal ions in the solution are used up.')]);
      if (deposit === m.sym) checks.push(['ok', t('The electrolyte contains {ion} ions, the ions of the plating metal.', { ion: uni(BY[m.couple].ox[0][1]) })]);
      else if (deposit) checks.push(['bad', t('The electrolyte contains {ion} ions, so {dep} is deposited, not {m}. Use a solution of a {m} salt.', { ion: uni(cation.ox[0][1]), dep: deposit, m: m.name })]);
      else checks.push(['bad', t('Na⁺ is not reduced in water: water is reduced to hydrogen instead (−0.83 V is more positive than −2.71 V). No metal is deposited.')]);
      box.innerHTML = '<ul class="r32h-checklist">' + checks.map(function (c) {
        return '<li data-tone="' + c[0] + '"><span class="r32h-mark">' + (c[0] === 'ok' ? t('Good') : c[0] === 'warn' ? t('Works, but') : t('Problem')) + '</span> ' + c[1] + '</li>';
      }).join('') + '</ul>';
      var res;
      if (good) res = t('The key is coated evenly with {m}. The {m} bar gets thinner and the concentration of {ion} stays the same.', { m: m.name, ion: uni(BY[m.couple].ox[0][1]) });
      else if (keyNeg && deposit === m.sym) res = t('The key is coated with {m}, but the concentration of {ion} falls as the ions are used up.', { m: m.name, ion: uni(BY[m.couple].ox[0][1]) });
      else if (!keyNeg) res = t('The key corrodes instead of being plated.');
      else res = deposit ? t('The key is coated, but with the wrong metal.') : t('Hydrogen bubbles form on the key. No plating.');
      setRes(res);
      // drawing
      clear(svg);
      var XL = 100, XR = 220, g = sv('g', {}, svg);
      sv('path', { d: 'M' + XL + ' 74 V34 H148 M172 34 H' + XR + ' V74', fill: 'none', stroke: 'var(--ink-2)', 'stroke-width': 2 }, g);
      sv('line', { x1: 150, y1: 20, x2: 150, y2: 48, stroke: 'var(--ink)', 'stroke-width': 2 }, g);
      sv('line', { x1: 170, y1: 26, x2: 170, y2: 42, stroke: 'var(--ink)', 'stroke-width': 5 }, g);
      txt(g, 138, 20, '+', { bold: true, size: 18, off: true });
      txt(g, 184, 20, MINUS, { bold: true, size: 18, off: true });
      sv('rect', { x: 30, y: 120, width: 260, height: 130, fill: 'var(--surface-2)' }, g);
      sv('path', { d: 'M30 96 V250 H290 V96', fill: 'none', stroke: 'var(--line-strong)', 'stroke-width': 2 }, g);
      txt(g, 160, 242, uni(e.f) + '(aq)', { size: 14, off: true });
      var keyX = keyNeg ? XR : XL, barX = keyNeg ? XL : XR;
      var coat = keyNeg && deposit ? Math.min(5, min * 0.5) : 0;
      drawKey(g, keyX, coat, anodeIsKey && min > 0);
      if (!keyNeg && deposit && min > 0) {
        sv('rect', { x: barX - 9, y: 120, width: 18, height: 104, fill: 'none', stroke: 'var(--accent)', 'stroke-width': Math.min(5, min * 0.5) }, g);
      }
      var bw = bar && keyNeg ? Math.max(6, 18 - min * 1.1) : 18;
      sv('rect', { x: barX - bw / 2, y: 74, width: bw, height: 150, fill: bar ? 'var(--ink-2)' : 'var(--ink-3)', stroke: 'var(--ink-2)' }, g);
      if (!bar && keyNeg && min > 0) [[-15, 205], [13, 190], [-12, 172], [15, 156]].forEach(function (b) { sv('circle', { cx: barX + b[0], cy: b[1], r: 4, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 1.3 }, g); });
      if (keyNeg && !deposit && min > 0) [[-24, 205], [22, 190], [-20, 172], [24, 160]].forEach(function (b) { sv('circle', { cx: keyX + b[0], cy: b[1], r: 4, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 1.3 }, g); });
      txt(g, barX + (barX === XL ? -14 : 14), 92, bar ? m.sym : 'C', { anchor: barX === XL ? 'end' : 'start', bold: true, size: 15, off: true });
      txt(g, XL, 273, t('anode (+)'), { bold: true, size: 16 });
      txt(g, XR, 273, t('cathode (−)'), { bold: true, size: 16 });
      txt(g, keyX, 293, t('key'), { size: 15, fill: 'var(--ink-2)' });
      txt(g, barX, 293, bar ? t('{m} bar', { m: m.name }) : t('graphite'), { size: 15, fill: 'var(--ink-2)' });
    }
    update();
  });
})();
