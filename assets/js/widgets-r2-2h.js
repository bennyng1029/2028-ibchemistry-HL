/* ==========================================================================
   Widgets for Reactivity 2.2 (Additional HL) — How fast? Rate equations,
   mechanisms and the Arrhenius equation.
   r2-2h.mechanism   choose a mechanism and its slow step: molecularity, intermediates,
                     catalyst, predicted rate equation, consistency check, energy profile
   r2-2h.rates       initial-rates explorer: run experiments on a mystery reaction,
                     deduce the orders, build the rate equation, calculate k and its units
   r2-2h.orders      zero, first and second order: [A]–time and rate–[A] graphs,
                     with a tangent on the [A]–time curve linked to a point on the rate–[A] line
   r2-2h.arrhenius   simulated k at five temperatures, ln k against 1/T, best-fit line,
                     gradient → Ea and intercept → A

   Numbers. R = 8.31 J K−1 mol−1 (S1.chem.constants, data booklet). T / K = T / °C + 273.15.
   Every rate, k, gradient and intercept shown is computed here from the model, never typed in.
   Mechanism energy profiles are schematic (not to scale): only the order of the levels and
   the relative size of the barriers carry meaning.
   Every user-visible string goes through t("English text", {vars}).
   ========================================================================== */
(function () {
  'use strict';
  var S1 = window.S1, chem = S1.chem, el = S1.util.el;
  var t = S1.t || function (s, v) { return v ? s.replace(/\{(\w+)\}/g, function (_, k) { return v[k]; }) : s; };
  var R = (chem.constants && chem.constants.R) || 8.31;
  var MINUS = '−';

  /* ---------- small helpers --------------------------------------------------- */
  var SUBS = '₀₁₂₃₄₅₆₇₈₉', SUPS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  /** Plain-text formula with Unicode subscripts and charge, for canvas labels: 'NO3' → 'NO₃', 'IO-' → 'IO⁻'. */
  function uni(f) {
    return String(f)
      .replace(/\^?(\d*)([+-])$/, function (_, d, s) { return d.split('').map(function (c) { return SUPS[+c]; }).join('') + (s === '+' ? '⁺' : '⁻'); })
      .replace(/([A-Za-z)])(\d+)/g, function (_, a, d) { return a + d.split('').map(function (c) { return SUBS[+c]; }).join(''); });
  }
  function supNum(n) { return String(n).replace('-', '⁻').replace(/\d/g, function (c) { return SUPS[+c]; }); }
  function F(x, n) { return chem.fmt(x, n || 3); }
  /** A ratio from 3 s.f. data, shown to at most 2 decimal places without trailing zeros: 2.0004 → '2', 2.25 → '2.25'. */
  function nice(x) { return String(Math.round(x * 100) / 100); }
  function sci(x, n) { return chem.sci(x, n || 3); }
  /** Segmented button group in a parent. items: [{value, label}] → {el, value, set(v)}. */
  function seg(parent, label, items, value, onChange) {
    var id = S1.util.uid('seg');
    var group = el('div', { class: 'seg r22h-seg', role: 'group', 'aria-labelledby': id });
    var state = { value: value, buttons: [] };
    items.forEach(function (it) {
      var b = el('button', { class: 'seg__btn', type: 'button', 'aria-pressed': String(it.value === value), html: it.label });
      b.addEventListener('click', function () { state.set(it.value); if (onChange) onChange(it.value); });
      b._value = it.value; state.buttons.push(b); group.appendChild(b);
    });
    state.set = function (v) { state.value = v; state.buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b._value === v)); }); };
    state.el = el('div', { class: 'control r22h-ctl' }, [el('span', { class: 'control__label', id: id, html: label }), group]);
    parent.appendChild(state.el);
    return state;
  }
  /** Labelled <select> placed anywhere (w.select always goes to the controls bar). */
  function selectIn(parent, label, options, value, onChange) {
    var id = S1.util.uid('sel');
    var s = el('select', { class: 'select', id: id });
    options.forEach(function (o) { var op = el('option', { value: o.value, html: o.label }); if (String(o.value) === String(value)) op.selected = true; s.appendChild(op); });
    if (onChange) s.addEventListener('change', function () { onChange(s.value); });
    var wrap = el('div', { class: 'control r22h-field' }, [el('label', { class: 'control__label', for: id, html: label }), s]);
    parent.appendChild(wrap);
    return { el: wrap, select: s, get value() { return s.value; }, set: function (v) { s.value = v; } };
  }
  function msg(box, tone, html) {
    if (!html) { box.hidden = true; box.innerHTML = ''; return; }
    box.hidden = false; box.setAttribute('data-tone', tone || ''); box.innerHTML = html;
  }
  /** Rate equation HTML from an ordered list of [species, order]. */
  function rateEqHtml(orders) {
    var terms = orders.filter(function (o) { return o[1] > 0; }).map(function (o) {
      return '[' + chem.formula(o[0]) + ']' + (o[1] > 1 ? '<sup>' + o[1] + '</sup>' : '');
    });
    return t('rate') + ' = <i>k</i>' + terms.join('');
  }
  function kUnitHtml(overall) {
    return ['mol dm<sup>−3</sup> s<sup>−1</sup>', 's<sup>−1</sup>', 'dm<sup>3</sup> mol<sup>−1</sup> s<sup>−1</sup>',
      'dm<sup>6</sup> mol<sup>−2</sup> s<sup>−1</sup>', 'dm<sup>9</sup> mol<sup>−3</sup> s<sup>−1</sup>'][overall];
  }
  function fonts(w) {
    return { body: w.color('--font-body') || 'sans-serif', mono: w.color('--font-mono') || 'monospace' };
  }
  function arrowHead(ctx, x, y, dir, size) {
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - size * 0.6, y - dir * size); ctx.lineTo(x + size * 0.6, y - dir * size); ctx.closePath(); ctx.fill();
  }
  /** Axes with ticks inside a box. Returns {X, Y}. */
  function axes(ctx, w, box, o) {
    var f = fonts(w), ink = w.color('--ink'), ink2 = w.color('--ink-2'), ink3 = w.color('--ink-3'), grid = w.color('--line');
    function X(v) { return box.x + (v - o.x0) / (o.x1 - o.x0) * box.w; }
    function Y(v) { return box.y + box.h - (v - o.y0) / (o.y1 - o.y0) * box.h; }
    ctx.lineWidth = 1; ctx.font = '11px ' + f.mono;
    (o.yt || []).forEach(function (v) {
      var y = Math.round(Y(v)) + 0.5;
      ctx.strokeStyle = grid; ctx.beginPath(); ctx.moveTo(box.x, y); ctx.lineTo(box.x + box.w, y); ctx.stroke();
      ctx.fillStyle = ink3; ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; ctx.fillText(o.yf ? o.yf(v) : String(v), box.x - 5, y);
    });
    (o.xt || []).forEach(function (v) {
      var x = Math.round(X(v)) + 0.5;
      ctx.strokeStyle = ink3; ctx.beginPath(); ctx.moveTo(x, box.y + box.h); ctx.lineTo(x, box.y + box.h + 4); ctx.stroke();
      ctx.fillStyle = ink3; ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillText(o.xf ? o.xf(v) : String(v), x, box.y + box.h + 6);
    });
    ctx.strokeStyle = ink; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(box.x + 0.5, box.y); ctx.lineTo(box.x + 0.5, box.y + box.h + 0.5); ctx.lineTo(box.x + box.w, box.y + box.h + 0.5); ctx.stroke();
    ctx.fillStyle = ink2; ctx.font = '12px ' + f.body;
    if (o.xl) { ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillText(o.xl, box.x + box.w / 2, box.y + box.h + 22); }
    if (o.yl) { ctx.save(); ctx.translate(box.x - 40, box.y + box.h / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(o.yl, 0, 0); ctx.restore(); }
    return { X: X, Y: Y };
  }

  /* =======================================================================
     1. Mechanism builder
     ======================================================================= */
  /* Species are written as for S1.chem.formula. lhs / rhs: [[coefficient, species]]. */
  function caseTable() {
    return [
      { id: 'no2co', label: t('NO₂ + CO → NO + CO₂ (below about 500 K)'),
        overall: { lhs: [[1, 'NO2'], [1, 'CO']], rhs: [[1, 'NO'], [1, 'CO2']] },
        exp: [['NO2', 2], ['CO', 0]], products: -0.75,
        mechs: [
          { name: 'A', slow: 0, levels: [0, 0.15, -0.75],
            steps: [{ lhs: [[2, 'NO2']], rhs: [[1, 'NO3'], [1, 'NO']] }, { lhs: [[1, 'NO3'], [1, 'CO']], rhs: [[1, 'NO2'], [1, 'CO2']] }] },
          { name: 'B', slow: 0, levels: [0, -0.75],
            steps: [{ lhs: [[1, 'NO2'], [1, 'CO']], rhs: [[1, 'NO'], [1, 'CO2']] }] },
          { name: 'C', slow: 0, levels: [0, 0.5, -0.75],
            steps: [{ lhs: [[1, 'NO2']], rhs: [[1, 'NO'], [1, 'O']] }, { lhs: [[1, 'O'], [1, 'CO']], rhs: [[1, 'CO2']] }] }
        ] },
      { id: 'nobr', label: t('2NO + Br₂ → 2NOBr'),
        overall: { lhs: [[2, 'NO'], [1, 'Br2']], rhs: [[2, 'NOBr']] },
        exp: [['NO', 2], ['Br2', 1]], products: -0.5,
        mechs: [
          { name: 'A', slow: 1, levels: [0, -0.05, -0.5],
            steps: [{ lhs: [[1, 'NO'], [1, 'Br2']], rhs: [[1, 'NOBr2']] }, { lhs: [[1, 'NOBr2'], [1, 'NO']], rhs: [[2, 'NOBr']] }] },
          { name: 'B', slow: 0, levels: [0, -0.5], termolecular: true,
            steps: [{ lhs: [[2, 'NO'], [1, 'Br2']], rhs: [[2, 'NOBr']] }] },
          { name: 'C', slow: 0, levels: [0, 0.5, -0.5],
            steps: [{ lhs: [[1, 'Br2']], rhs: [[2, 'Br']] }, { lhs: [[1, 'Br'], [1, 'NO']], rhs: [[1, 'NOBr']] }] }
        ] },
      { id: 'h2o2', label: t('2H₂O₂ → 2H₂O + O₂ (catalysed by I⁻ ions)'),
        overall: { lhs: [[2, 'H2O2']], rhs: [[2, 'H2O'], [1, 'O2']] },
        exp: [['H2O2', 1], ['I-', 1]], products: -0.85,
        mechs: [
          { name: 'A', slow: 0, levels: [0, -0.3, -0.85],
            steps: [{ lhs: [[1, 'H2O2'], [1, 'I-']], rhs: [[1, 'H2O'], [1, 'IO-']] }, { lhs: [[1, 'H2O2'], [1, 'IO-']], rhs: [[1, 'H2O'], [1, 'O2'], [1, 'I-']] }] },
          { name: 'B', slow: 0, levels: [0, -0.85],
            steps: [{ lhs: [[2, 'H2O2']], rhs: [[2, 'H2O'], [1, 'O2']] }] }
        ] },
      { id: 'sn1', label: t('(CH₃)₃CBr + OH⁻ → (CH₃)₃COH + Br⁻'),
        overall: { lhs: [[1, '(CH3)3CBr'], [1, 'OH-']], rhs: [[1, '(CH3)3COH'], [1, 'Br-']] },
        exp: [['(CH3)3CBr', 1], ['OH-', 0]], products: -0.4,
        mechs: [
          { name: 'A', slow: 0, levels: [0, 0.45, -0.4],
            steps: [{ lhs: [[1, '(CH3)3CBr']], rhs: [[1, '(CH3)3C+'], [1, 'Br-']] }, { lhs: [[1, '(CH3)3C+'], [1, 'OH-']], rhs: [[1, '(CH3)3COH']] }] },
          { name: 'B', slow: 0, levels: [0, -0.4],
            steps: [{ lhs: [[1, '(CH3)3CBr'], [1, 'OH-']], rhs: [[1, '(CH3)3COH'], [1, 'Br-']] }] }
        ] }
    ];
  }
  function sideStr(side) { return side.map(function (p) { return (p[0] > 1 ? p[0] : '') + p[1]; }).join(' + '); }
  function eqHtml(lhs, rhs) { return chem.formula(sideStr(lhs) + ' -> ' + sideStr(rhs)); }
  function inOverall(c, s) { return c.overall.lhs.concat(c.overall.rhs).some(function (p) { return p[1] === s; }); }
  function analyse(c, m, slow) {
    var steps = m.steps, inter = [], cat = [];
    steps.forEach(function (st, i) {
      st.rhs.forEach(function (p) {
        var s = p[1]; if (inOverall(c, s) || inter.indexOf(s) >= 0) return;
        for (var j = i + 1; j < steps.length; j++) if (steps[j].lhs.some(function (q) { return q[1] === s; })) { inter.push(s); return; }
      });
      st.lhs.forEach(function (p) {
        var s = p[1]; if (inOverall(c, s) || cat.indexOf(s) >= 0) return;
        for (var j = i + 1; j < steps.length; j++) if (steps[j].rhs.some(function (q) { return q[1] === s; })) { cat.push(s); return; }
      });
    });
    // Do the steps add up to the overall equation?
    var net = {}, want = {}, k;
    steps.forEach(function (st) { st.lhs.forEach(function (p) { net[p[1]] = (net[p[1]] || 0) - p[0]; }); st.rhs.forEach(function (p) { net[p[1]] = (net[p[1]] || 0) + p[0]; }); });
    c.overall.lhs.forEach(function (p) { want[p[1]] = -p[0]; }); c.overall.rhs.forEach(function (p) { want[p[1]] = p[0]; });
    var sums = true;
    for (k in net) if ((net[k] || 0) !== (want[k] || 0)) sums = false;
    for (k in want) if ((net[k] || 0) !== want[k]) sums = false;
    var netL = [], netR = [];
    for (k in net) { if (net[k] < 0) netL.push([-net[k], k]); else if (net[k] > 0) netR.push([net[k], k]); }
    // Predicted rate equation (IB rule): reactants of the slow step and of every step before it, intermediates removed.
    var orders = {}, list = [];
    for (var i = 0; i <= slow; i++) steps[i].lhs.forEach(function (p) {
      if (inter.indexOf(p[1]) >= 0) return;
      if (!(p[1] in orders)) { orders[p[1]] = 0; list.push(p[1]); }
      orders[p[1]] += p[0];
    });
    var pred = list.map(function (s) { return [s, orders[s]]; });
    var expMap = {}; c.exp.forEach(function (e) { if (e[1]) expMap[e[0]] = e[1]; });
    var match = true;
    list.forEach(function (s) { if (expMap[s] !== orders[s]) match = false; });
    for (k in expMap) if (orders[k] !== expMap[k]) match = false;
    return { inter: inter, cat: cat, sums: sums, netHtml: eqHtml(netL, netR), pred: pred, match: match };
  }
  function molecularity(st) {
    var n = st.lhs.reduce(function (a, p) { return a + p[0]; }, 0);
    return n === 1 ? t('unimolecular') : n === 2 ? t('bimolecular') : t('termolecular');
  }

  S1.widgets.register('r2-2h.mechanism', function (w) {
    var CASES = caseTable();
    var ci = 0, mi = 0, slow = CASES[0].mechs[0].slow;
    w.select({ label: t('Reaction'), options: CASES.map(function (c, i) { return { value: i, label: c.label }; }), value: 0,
      onChange: function (v) { ci = +v; mi = 0; slow = CASES[ci].mechs[0].slow; buildMechSeg(); update(); } });
    var mechBox = el('div', { class: 'r22h-ctlgroup' }); w.controls.appendChild(mechBox);
    var slowBox = el('div', { class: 'r22h-ctlgroup' }); w.controls.appendChild(slowBox);
    var mechSeg, slowSeg;
    function buildMechSeg() {
      mechBox.innerHTML = '';
      mechSeg = seg(mechBox, t('Proposed mechanism'), CASES[ci].mechs.map(function (m, i) { return { value: i, label: m.name }; }), mi,
        function (v) { mi = v; slow = CASES[ci].mechs[mi].slow; buildSlowSeg(); update(); });
      buildSlowSeg();
    }
    function buildSlowSeg() {
      slowBox.innerHTML = '';
      var steps = CASES[ci].mechs[mi].steps;
      slowSeg = seg(slowBox, t('Slow step'), steps.map(function (s, i) { return { value: i, label: t('Step {n}', { n: i + 1 }) }; }), slow,
        function (v) { slow = v; update(); });
    }

    var head = el('div', { class: 'r22h-mech-head' }); w.stage.appendChild(head);
    var stepList = el('ol', { class: 'r22h-steps' }); w.stage.appendChild(stepList);
    var cv = w.canvas({ height: function (wd) { return wd < 480 ? 250 : 270; }, label: t('Schematic energy profile for the chosen mechanism: one hump for each step, with transition states at the peaks and intermediates in the troughs between them') });
    var checks = el('ul', { class: 'r22h-checks' }); w.stage.appendChild(checks);
    var verdict = el('div', { class: 'r22h-msg', hidden: true }); w.stage.appendChild(verdict);

    var setExp = w.readoutItem(t('Experimental rate equation'));
    var setPred = w.readoutItem(t('Predicted by this mechanism'));
    var setInt = w.readoutItem(t('Intermediates'));
    var setCat = w.readoutItem(t('Catalyst'));
    var state = null;

    function update() {
      var c = CASES[ci], m = c.mechs[mi], a = analyse(c, m, slow);
      state = { c: c, m: m, a: a };
      head.innerHTML = '<p><strong>' + t('Overall equation:') + '</strong> ' + eqHtml(c.overall.lhs, c.overall.rhs) + '</p>' +
        '<p><strong>' + t('Experimental rate equation:') + '</strong> ' + rateEqHtml(c.exp) + '</p>';
      stepList.innerHTML = '';
      m.steps.forEach(function (st, i) {
        stepList.appendChild(el('li', { class: 'r22h-step' + (i === slow ? ' is-slow' : ''), html:
          '<span class="r22h-step__n">' + t('Step {n}', { n: i + 1 }) + '</span> ' + eqHtml(st.lhs, st.rhs) +
          ' <span class="r22h-tag">' + molecularity(st) + '</span>' +
          ' <span class="r22h-tag' + (i === slow ? ' r22h-tag--on' : '') + '">' + (i === slow ? t('slow: rate-determining') : t('fast')) + '</span>' }));
      });
      checks.innerHTML = '';
      checks.appendChild(el('li', { html: (a.sums ? '<strong>' + t('Yes.') + '</strong> ' + t('The steps add up to the overall equation.')
        : '<strong>' + t('No.') + '</strong> ' + t('The steps add up to {eq}, not to the overall equation.', { eq: a.netHtml })) }));
      checks.appendChild(el('li', { html: (a.match ? '<strong>' + t('Yes.') + '</strong> ' + t('The slow step gives {eq}, which matches the experimental rate equation.', { eq: rateEqHtml(a.pred) })
        : '<strong>' + t('No.') + '</strong> ' + t('The slow step gives {eq}, which does not match the experimental rate equation.', { eq: rateEqHtml(a.pred) })) }));
      var ok = a.sums && a.match, note = '';
      if (ok) note = t('Consistent with the data. This supports the mechanism, but it does not prove it: another mechanism could fit the same data.');
      else note = t('Not consistent with the data, so this mechanism (with this slow step) can be rejected.');
      if (ok && m.termolecular) note += ' ' + t('This single step is termolecular. Three particles colliding at the same moment, with enough energy and the right orientation, is very unlikely, so a mechanism made of bimolecular steps is more probable.');
      if (a.cat.length) note += ' ' + t('{x} is used in one step and made again in a later step, so it is a catalyst. It appears in the rate equation but not in the overall equation.', { x: a.cat.map(chem.formula).join(', ') });
      msg(verdict, ok ? 'ok' : 'bad', '<p>' + note + '</p>');
      setExp(rateEqHtml(c.exp));
      setPred(rateEqHtml(a.pred));
      setInt(a.inter.length ? a.inter.map(chem.formula).join(', ') : t('none'));
      setCat(a.cat.length ? a.cat.map(chem.formula).join(', ') : t('none'));
      cv.draw();
    }

    cv.draw(function (ctx, W, H) {
      if (!state) return;
      var f = fonts(w), ink = w.color('--ink'), ink2 = w.color('--ink-2'), ink3 = w.color('--ink-3'), acc = w.color('--accent'), line = w.color('--line-strong');
      var m = state.m, n = m.steps.length, lv = m.levels;
      // Barriers: fast steps are small; the slow step is the largest, and its peak is the highest point.
      var Ea = m.steps.map(function () { return 0.3; }), peaks = [];
      var maxOther = -Infinity;
      for (var i = 0; i < n; i++) if (i !== slow) maxOther = Math.max(maxOther, lv[i] + Ea[i]);
      Ea[slow] = Math.max(0.8, (maxOther === -Infinity ? 0 : maxOther) + 0.25 - lv[slow]);
      for (i = 0; i < n; i++) peaks.push(lv[i] + Ea[i]);
      var ymax = Math.max.apply(null, peaks) + 0.25, ymin = Math.min.apply(null, lv) - 0.2;
      var box = { x: 34, y: 14, w: W - 34 - 66, h: H - 14 - 30 };
      var XU = 1 + 2 * n;
      function X(u) { return box.x + u / XU * box.w; }
      function Y(v) { return box.y + box.h - (v - ymin) / (ymax - ymin) * box.h; }
      // axes
      ctx.strokeStyle = ink; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(box.x + 0.5, box.y); ctx.lineTo(box.x + 0.5, box.y + box.h + 0.5); ctx.lineTo(box.x + box.w + 60, box.y + box.h + 0.5); ctx.stroke();
      ctx.fillStyle = ink2; ctx.font = '12px ' + f.body;
      ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillText(t('Reaction coordinate'), box.x + box.w / 2, box.y + box.h + 8);
      ctx.save(); ctx.translate(14, box.y + box.h / 2); ctx.rotate(-Math.PI / 2); ctx.textBaseline = 'middle'; ctx.fillText(t('Potential energy'), 0, 0); ctx.restore();
      // the curve
      ctx.strokeStyle = acc; ctx.lineWidth = 2.5; ctx.lineJoin = 'round'; ctx.beginPath();
      ctx.moveTo(X(0), Y(lv[0])); ctx.lineTo(X(0.5), Y(lv[0]));
      function ease(u) { return (1 - Math.cos(Math.PI * u)) / 2; }
      for (i = 0; i < n; i++) {
        var x0 = 0.5 + 2 * i;
        for (var s = 1; s <= 24; s++) { var u = s / 24; ctx.lineTo(X(x0 + u), Y(lv[i] + (peaks[i] - lv[i]) * ease(u))); }
        for (s = 1; s <= 24; s++) { u = s / 24; ctx.lineTo(X(x0 + 1 + u), Y(peaks[i] + (lv[i + 1] - peaks[i]) * ease(u))); }
      }
      ctx.lineTo(X(XU), Y(lv[n]));
      ctx.stroke();
      // labels
      ctx.font = '12px ' + f.body; ctx.fillStyle = ink;
      ctx.textAlign = 'left'; ctx.textBaseline = 'top'; ctx.fillText(t('reactants'), X(0) + 3, Y(lv[0]) + 4);
      ctx.textBaseline = 'bottom';
      ctx.textAlign = 'right'; ctx.fillText(t('products'), X(XU) - 2, Y(lv[n]) - 4);
      var narrow = box.w / XU < 34;
      for (i = 0; i < n; i++) {
        var px = X(1.5 + 2 * i);
        ctx.textAlign = 'center'; ctx.textBaseline = 'bottom'; ctx.fillStyle = ink;
        ctx.fillText(n === 1 ? t('TS') : t('TS{n}', { n: i + 1 }), px, Y(peaks[i]) - 3);
        if (i < n - 1) {
          var tx = X(2.5 + 2 * i), ty = Y(lv[i + 1]);
          var inter = state.a.inter.filter(function (sp) { return m.steps[i].rhs.some(function (p) { return p[1] === sp; }); });
          ctx.textBaseline = 'top'; ctx.fillStyle = ink2;
          if (!narrow) ctx.fillText(t('intermediate'), tx, ty + 4);
          ctx.font = '12px ' + f.mono; ctx.fillStyle = ink;
          ctx.fillText(inter.map(uni).join(', ') || '—', tx, ty + (narrow ? 4 : 18));
          ctx.font = '12px ' + f.body;
        }
      }
      // Ea of the slow step: from the level the step starts at up to its transition state, drawn under the peak
      var sx = X(1.5 + 2 * slow), y0 = Y(lv[slow]), y1 = Y(peaks[slow]);
      ctx.setLineDash([4, 3]); ctx.strokeStyle = ink3; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(X(0.5 + 2 * slow) - 4, y0 + 0.5); ctx.lineTo(sx + 6, y0 + 0.5); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = ink; ctx.fillStyle = ink; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(sx, y0 - 2); ctx.lineTo(sx, y1 + 8); ctx.stroke(); arrowHead(ctx, sx, y1 + 3, -1, 7); arrowHead(ctx, sx, y0 - 1, 1, 7);
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.font = '12px ' + f.body;
      var ym = y0 + (y1 - y0) * 0.35;
      ctx.fillText(t('Ea'), sx + 5, ym);
      if (box.w / XU > 58) ctx.fillText(t('(slow step)'), sx + 5, ym + 14);
      // ΔH at the right edge
      var hx = X(XU) + 30, r0 = Y(lv[0]), r1 = Y(lv[n]);
      ctx.setLineDash([4, 3]); ctx.strokeStyle = line; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(X(0.5), r0 + 0.5); ctx.lineTo(hx + 4, r0 + 0.5); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = ink; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(X(XU), r1 + 0.5); ctx.lineTo(hx + 4, r1 + 0.5); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(hx, r0); ctx.lineTo(hx, r1 - 6); ctx.stroke(); arrowHead(ctx, hx, r1 - 1, 1, 7);
      ctx.textAlign = 'left'; ctx.fillText('ΔH', hx + 6, (r0 + r1) / 2);
    });
    buildMechSeg();
    update();
  });

  /* =======================================================================
     2. Initial-rates explorer
     ======================================================================= */
  var CONCS = ['0.010', '0.020', '0.030', '0.040', '0.060'];
  var PRESETS = [{ m: 1, n: 1, mant: 3.6 }, { m: 2, n: 0, mant: 5.2 }, { m: 1, n: 2, mant: 2.4 }, { m: 0, n: 1, mant: 7.5 }, { m: 2, n: 1, mant: 1.8 }];
  function makeReaction(p) {
    var k = chem.roundSig(p.mant * 1e-5 / Math.pow(0.020, p.m + p.n), 3);
    return { m: p.m, n: p.n, k: k };
  }

  S1.widgets.register('r2-2h.rates', function (w) {
    var rx = makeReaction(PRESETS[0]), rows = [], solved = false;
    var which = w.select({ label: t('Reaction'), value: 0,
      options: PRESETS.map(function (p, i) { return { value: i, label: t('Mystery reaction {n}', { n: i + 1 }) }; }).concat([{ value: 'r', label: t('A random reaction') }]),
      onChange: function (v) { newReaction(v); } });
    function newReaction(v) {
      if (v === 'r') {
        var m, n;
        do { m = Math.floor(Math.random() * 3); n = Math.floor(Math.random() * 3); } while (m + n < 1);
        rx = makeReaction({ m: m, n: n, mant: chem.roundSig(1.2 + Math.random() * 8, 2) });
      } else rx = makeReaction(PRESETS[+v]);
      rows = []; solved = false; ordA.set(''); ordB.set(''); kIn.value = ''; kUnit.set('');
      msg(fb, '', ''); work.hidden = true; render();
    }
    var cA = w.select({ label: t('[A] / mol dm⁻³'), options: CONCS.map(function (c) { return { value: c, label: c }; }), value: '0.020' });
    var cB = w.select({ label: t('[B] / mol dm⁻³'), options: CONCS.map(function (c) { return { value: c, label: c }; }), value: '0.020' });
    w.button(t('Run experiment'), function () {
      if (rows.length >= 6) { msg(fb, 'warn', '<p>' + t('The table is full. Clear it to start again.') + '</p>'); return; }
      var a = +cA.value, b = +cB.value;
      var dup = rows.some(function (r) { return r.a === a && r.b === b; });
      if (dup) { msg(fb, 'warn', '<p>' + t('You have already run this experiment. Change one concentration.') + '</p>'); return; }
      rows.push({ a: a, b: b, rate: chem.roundSig(rx.k * Math.pow(a, rx.m) * Math.pow(b, rx.n), 3) });
      msg(fb, '', ''); render();
    }, { primary: true });
    w.button(t('Clear table'), function () { rows = []; msg(fb, '', ''); work.hidden = true; render(); });

    var intro = el('p', { class: 'r22h-note', html: t('The reaction is A + B → products. Its rate equation is hidden. Run experiments, then deduce the rate equation and the rate constant.') });
    w.stage.appendChild(intro);
    var tableWrap = el('div', { class: 'table-scroll' }); w.stage.appendChild(tableWrap);
    var form = el('div', { class: 'r22h-form' }); w.stage.appendChild(form);
    var ordOpts = [{ value: '', label: '?' }, { value: '0', label: '0' }, { value: '1', label: '1' }, { value: '2', label: '2' }];
    var ordA = selectIn(form, t('Order with respect to A'), ordOpts, '');
    var ordB = selectIn(form, t('Order with respect to B'), ordOpts, '');
    var kid = S1.util.uid('k');
    var kIn = el('input', { class: 'input input--num r22h-num', id: kid, type: 'text', inputmode: 'decimal', autocomplete: 'off', spellcheck: 'false', placeholder: t('e.g. 4.5e-2') });
    form.appendChild(el('div', { class: 'control r22h-field' }, [el('label', { class: 'control__label', for: kid, html: t('Rate constant <i>k</i>') }), kIn]));
    var kUnit = selectIn(form, t('Units of <i>k</i>'), [{ value: '', label: '?' }, { value: '0', label: 'mol dm⁻³ s⁻¹' }, { value: '1', label: 's⁻¹' },
      { value: '2', label: 'dm³ mol⁻¹ s⁻¹' }, { value: '3', label: 'dm⁶ mol⁻² s⁻¹' }, { value: 'x', label: 'mol² dm⁻⁶ s⁻¹' }], '');
    var btns = el('div', { class: 'btn-row' }, [
      el('button', { class: 'btn btn--primary btn--small', type: 'button', text: t('Check') }),
      el('button', { class: 'btn btn--small', type: 'button', text: t('Show the answer') })]);
    form.appendChild(btns);
    btns.children[0].addEventListener('click', check);
    btns.children[1].addEventListener('click', reveal);
    var fb = el('div', { class: 'r22h-msg', hidden: true }); w.stage.appendChild(fb);
    var work = el('div', { class: 'r22h-working', hidden: true }); w.stage.appendChild(work);

    var setN = w.readoutItem(t('Experiments run'));
    var setEq = w.readoutItem(t('Rate equation'));
    var setK = w.readoutItem(t('Rate constant'));

    function render() {
      if (!rows.length) tableWrap.innerHTML = '<p class="muted small">' + t('No experiments yet. Choose [A] and [B], then press Run experiment.') + '</p>';
      else {
        var h = '<table class="data r22h-table"><caption>' + t('Initial rates at constant temperature') + '</caption><thead><tr>' +
          '<th scope="col">' + t('Experiment') + '</th><th scope="col" class="num">[A] / mol dm<sup>−3</sup></th><th scope="col" class="num">[B] / mol dm<sup>−3</sup></th>' +
          '<th scope="col" class="num">' + t('Initial rate / mol dm<sup>−3</sup> s<sup>−1</sup>') + '</th></tr></thead><tbody>';
        rows.forEach(function (r, i) {
          h += '<tr><th scope="row">' + (i + 1) + '</th><td class="num">' + r.a.toFixed(3) + '</td><td class="num">' + r.b.toFixed(3) + '</td><td class="num">' + sci(r.rate, 3) + '</td></tr>';
        });
        tableWrap.innerHTML = h + '</tbody></table>';
      }
      setN(String(rows.length));
      if (solved) {
        setEq(rateEqHtml([['A', rx.m], ['B', rx.n]]));
        setK(sci(rx.k, 3) + ' ' + kUnitHtml(rx.m + rx.n));
      } else { setEq(t('not yet deduced')); setK('?'); }
    }
    function pairFor(which) {
      // Two experiments in which only this concentration changes.
      for (var i = 0; i < rows.length; i++) for (var j = i + 1; j < rows.length; j++) {
        var r1 = rows[i], r2 = rows[j];
        if (which === 'A' && r1.b === r2.b && r1.a !== r2.a) return [i, j];
        if (which === 'B' && r1.a === r2.a && r1.b !== r2.b) return [i, j];
      }
      return null;
    }
    function pairLine(which, order) {
      var p = pairFor(which);
      if (!p) return t('Run two experiments in which only [{x}] changes.', { x: which });
      var r1 = rows[p[0]], r2 = rows[p[1]];
      var cf = which === 'A' ? r2.a / r1.a : r2.b / r1.b, rf = r2.rate / r1.rate;
      return t('Experiments {i} and {j}: [{x}] × {cf}, rate × {rf}. {rf} = {cf}<sup>{o}</sup>, so the order with respect to {x} is {o}.',
        { i: p[0] + 1, j: p[1] + 1, x: which, cf: nice(cf), rf: nice(rf), o: order });
    }
    function check() {
      var lines = [], good = 0;
      if (rows.length < 3) { msg(fb, 'warn', '<p>' + t('Run at least three experiments first: you need one pair that changes only [A] and one pair that changes only [B].') + '</p>'); return; }
      var a = ordA.value, b = ordB.value;
      if (a === '' || b === '') { msg(fb, 'warn', '<p>' + t('Choose an order for A and for B.') + '</p>'); return; }
      var okA = +a === rx.m, okB = +b === rx.n;
      lines.push(okA ? t('Order with respect to A: correct.') : t('Order with respect to A: not right. Compare two experiments in which only [A] changes.'));
      lines.push(okB ? t('Order with respect to B: correct.') : t('Order with respect to B: not right. Compare two experiments in which only [B] changes.'));
      good += okA + okB;
      var p = chem.parseNumber(kIn.value), okK = false, okU = false;
      if (!kIn.value.trim()) lines.push(t('Type a value for k, using one experiment and your rate equation.'));
      else if (!p) lines.push(t('I cannot read the value of k. Type a number such as 4.5e-2.'));
      else {
        okK = Math.abs(p.value - rx.k) <= 0.02 * rx.k;
        lines.push(okK ? t('k: correct value.') : (okA && okB ? t('k: not right. Rearrange: k = rate ÷ ([A]<sup>m</sup>[B]<sup>n</sup>), and use the units of each value.') : t('k: check your orders first. The value of k depends on them.')));
        good += okK;
      }
      if (kUnit.value === '') lines.push(t('Choose the units of k.'));
      else {
        okU = kUnit.value === String(rx.m + rx.n);
        lines.push(okU ? t('Units of k: correct.') : t('Units of k: not right. Put the units of rate, concentration and k into the rate equation and solve for k.'));
        good += okU;
      }
      var all = okA && okB && okK && okU;
      if (all) { solved = true; render(); }
      msg(fb, all ? 'ok' : (good ? 'warn' : 'bad'), '<p>' + lines.join('<br>') + '</p>');
    }
    function reveal() {
      if (rows.length < 3) { msg(fb, 'warn', '<p>' + t('Run at least three experiments first: you need one pair that changes only [A] and one pair that changes only [B].') + '</p>'); return; }
      solved = true; render();
      var r = rows[0], ov = rx.m + rx.n;
      var denom = (rx.m ? '(' + r.a.toFixed(3) + ')' + (rx.m > 1 ? '<sup>' + rx.m + '</sup>' : '') : '') + (rx.m && rx.n ? ' × ' : '') + (rx.n ? '(' + r.b.toFixed(3) + ')' + (rx.n > 1 ? '<sup>' + rx.n + '</sup>' : '') : '');
      var kCalc = r.rate / (Math.pow(r.a, rx.m) * Math.pow(r.b, rx.n));
      work.hidden = false;
      work.innerHTML = '<div class="worked__math">' + pairLine('A', rx.m) + '</div><div class="worked__math">' + pairLine('B', rx.n) + '</div>' +
        '<div class="worked__math">' + rateEqHtml([['A', rx.m], ['B', rx.n]]) + ' &nbsp; ' + t('(overall order {o})', { o: ov }) + '</div>' +
        '<div class="worked__math"><i>k</i> = ' + (denom ? sci(r.rate, 3) + ' ÷ ' + (rx.m && rx.n ? '(' + denom + ')' : denom) : sci(r.rate, 3)) + ' = <b>' + sci(kCalc, 3) + ' ' + kUnitHtml(ov) + '</b></div>' +
        '<p class="r22h-note">' + t('Any experiment gives the same k (within rounding). The units come from rate ÷ concentration<sup>{o}</sup>.', { o: ov }) + '</p>';
      msg(fb, '', '');
    }
    render();
  });

  /* =======================================================================
     3. Order graph gallery
     ======================================================================= */
  var KV = 0.0200;   // k in each order's own units, so that all three rates are equal at [A] = 1.00 mol dm−3
  function conc(order, a0, time) {
    if (order === 0) return Math.max(0, a0 - KV * time);
    if (order === 1) return a0 * Math.exp(-KV * time);
    return a0 / (1 + KV * a0 * time);
  }
  function rateOf(order, a) { return order === 0 ? (a > 0 ? KV : 0) : KV * Math.pow(a, order); }

  S1.widgets.register('r2-2h.orders', function (w) {
    var mode = 1;
    seg(w.controls, t('Order with respect to A'), [{ value: 0, label: t('Zero') }, { value: 1, label: t('First') }, { value: 2, label: t('Second') }, { value: 'all', label: t('Compare all') }], mode,
      function (v) { mode = v; update(); });
    var a0 = w.slider({ label: t('Starting concentration [A]₀'), min: 0.5, max: 2, step: 0.05, value: 1, unit: 'mol dm-3', onInput: update });
    var tm = w.slider({ label: t('Time'), min: 0, max: 100, step: 1, value: 20, unit: 's', onInput: update });
    var cv = w.canvas({ height: function (wd) { return wd < 560 ? 560 : 300; },
      label: t('Two graphs. Left or top: concentration of A against time. Right or bottom: rate against concentration of A. A marker shows the chosen time on both graphs; the tangent on the first graph has a gradient equal to minus the rate.') });
    var setEq = w.readoutItem(t('Rate equation'));
    var setA = w.readoutItem(t('[A] at this time'));
    var setR = w.readoutItem(t('Rate at this time'));
    var setS1 = w.readoutItem(t('[A]–time graph'), { text: true });
    var setS2 = w.readoutItem(t('Rate–[A] graph'), { text: true });
    var setU = w.readoutItem(t('Units of k'));

    function orders() { return mode === 'all' ? [0, 1, 2] : [mode]; }
    function update() {
      var A0 = a0.value, time = tm.value;
      if (mode === 'all') {
        setEq(t('rate = k, rate = k[A], rate = k[A]<sup>2</sup>'));
        setA([0, 1, 2].map(function (o) { return t('order {o}: {v}', { o: o, v: chem.fixed(conc(o, A0, time), 3) }); }).join('; ') + ' mol dm<sup>−3</sup>');
        setR([0, 1, 2].map(function (o) { return t('order {o}: {v}', { o: o, v: chem.fixed(rateOf(o, conc(o, A0, time)), 4) }); }).join('; ') + ' mol dm<sup>−3</sup> s<sup>−1</sup>');
        setS1(t('Zero order falls in a straight line. First and second order curve, and second order levels off most.'));
        setS2(t('Zero: horizontal line. First: straight line through the origin. Second: upward curve through the origin.'));
        setU(t('depends on the order'));
      } else {
        var a = conc(mode, A0, time), r = rateOf(mode, a);
        setEq(mode === 0 ? t('rate = k') : mode === 1 ? t('rate = k[A]') : t('rate = k[A]<sup>2</sup>'));
        setA(chem.fixed(a, 3) + ' mol dm<sup>−3</sup>');
        setR(chem.fixed(r, 4) + ' mol dm<sup>−3</sup> s<sup>−1</sup>' + (mode === 0 && a === 0 ? ' ' + t('(A is used up)') : ''));
        setS1(mode === 0 ? t('Straight line with a constant negative gradient: the rate does not change as A is used up.')
          : mode === 1 ? t('Curve: the gradient falls as [A] falls. Doubling [A] doubles the gradient.')
          : t('Curve that falls steeply at first and then levels off more slowly than first order: rate depends on [A]².'));
        setS2(mode === 0 ? t('Horizontal line: the rate is the same at every concentration.')
          : mode === 1 ? t('Straight line through the origin: rate ∝ [A].')
          : t('Upward curve through the origin: doubling [A] makes the rate four times bigger.'));
        setU(mode === 0 ? 'mol dm<sup>−3</sup> s<sup>−1</sup>' : mode === 1 ? 's<sup>−1</sup>' : 'dm<sup>3</sup> mol<sup>−1</sup> s<sup>−1</sup>');
      }
      cv.draw();
    }
    cv.draw(function (ctx, W, H) {
      var f = fonts(w), stacked = W < 560;
      var acc = w.color('--accent'), ink = w.color('--ink'), ink2 = w.color('--ink-2');
      var cols = { 0: ink2, 1: acc, 2: ink };
      var dashes = { 0: [7, 4], 1: [], 2: [2, 3] };
      var A0 = a0.value, time = tm.value, list = orders();
      var b1, b2, pad = { l: 56, r: 14, t: 14, b: 42 };
      if (stacked) {
        var hh = H / 2;
        b1 = { x: pad.l, y: pad.t, w: W - pad.l - pad.r, h: hh - pad.t - pad.b };
        b2 = { x: pad.l, y: hh + pad.t, w: W - pad.l - pad.r, h: hh - pad.t - pad.b };
      } else {
        var half = W / 2;
        b1 = { x: pad.l, y: pad.t, w: half - pad.l - pad.r, h: H - pad.t - pad.b };
        b2 = { x: half + pad.l, y: pad.t, w: half - pad.l - pad.r, h: H - pad.t - pad.b };
      }
      var g1 = axes(ctx, w, b1, { x0: 0, x1: 100, y0: 0, y1: 2, xt: [0, 20, 40, 60, 80, 100], yt: [0, 0.5, 1, 1.5, 2], yf: function (v) { return v.toFixed(1); },
        xl: t('time / s'), yl: t('[A] / mol dm⁻³') });
      var g2 = axes(ctx, w, b2, { x0: 0, x1: 2, y0: 0, y1: 0.08, xt: [0, 0.5, 1, 1.5, 2], xf: function (v) { return v.toFixed(1); }, yt: [0, 0.02, 0.04, 0.06, 0.08], yf: function (v) { return v.toFixed(2); },
        xl: t('[A] / mol dm⁻³'), yl: t('rate / mol dm⁻³ s⁻¹') });
      ctx.font = '12px ' + f.body;
      list.forEach(function (o) {
        var c = mode === 'all' ? cols[o] : acc;
        ctx.strokeStyle = c; ctx.lineWidth = 2.5; ctx.setLineDash(mode === 'all' ? dashes[o] : []);
        ctx.beginPath();
        for (var s = 0; s <= 200; s++) { var tt = s / 2, y = conc(o, A0, tt); if (s) ctx.lineTo(g1.X(tt), g1.Y(y)); else ctx.moveTo(g1.X(tt), g1.Y(y)); }
        ctx.stroke();
        ctx.beginPath();
        for (s = 0; s <= 200; s++) { var x = s / 100, r = o === 0 ? (x > 0 ? KV : 0) : rateOf(o, x); if (s) ctx.lineTo(g2.X(x), g2.Y(Math.min(r, 0.085))); else ctx.moveTo(g2.X(x), g2.Y(o === 0 ? KV : 0)); }
        ctx.stroke(); ctx.setLineDash([]);
        // direct labels
        var lab = o === 0 ? t('zero order') : o === 1 ? t('first order') : t('second order');
        ctx.fillStyle = c; ctx.textAlign = 'right'; ctx.textBaseline = 'bottom';
        var lx2 = o === 2 ? Math.min(2, Math.sqrt(0.076 / KV)) : 2;
        ctx.fillText(lab, g2.X(lx2) - (o === 2 ? 4 : 0), g2.Y(Math.min(rateOf(o, lx2), 0.08)) - 4);
        // marker and tangent at the chosen time
        var a = conc(o, A0, time), rt = rateOf(o, a), mx = g1.X(time), my = g1.Y(a);
        var dt = 18;
        ctx.strokeStyle = ink; ctx.lineWidth = 1.2; ctx.setLineDash([5, 3]);
        ctx.beginPath(); ctx.moveTo(g1.X(Math.max(0, time - dt)), g1.Y(a + rt * Math.min(dt, time))); ctx.lineTo(g1.X(Math.min(100, time + dt)), g1.Y(a - rt * Math.min(dt, 100 - time))); ctx.stroke();
        ctx.setLineDash([]);
        [[mx, my], [g2.X(a), g2.Y(rt)]].forEach(function (pt) {
          ctx.beginPath(); ctx.arc(pt[0], pt[1], 5, 0, Math.PI * 2); ctx.fillStyle = w.color('--surface'); ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.stroke();
        });
      });
      if (mode !== 'all') {
        ctx.fillStyle = ink2; ctx.textAlign = 'right'; ctx.textBaseline = 'top';
        ctx.fillText(t('tangent: gradient = −rate'), b1.x + b1.w - 2, b1.y + 2);
      } else {
        ctx.textAlign = 'right'; ctx.textBaseline = 'top';
        [0, 1, 2].forEach(function (o, i) {
          var ly = b1.y + 2 + i * 15, lab = o === 0 ? t('zero order') : o === 1 ? t('first order') : t('second order');
          var lw = ctx.measureText(lab).width, x1 = b1.x + b1.w - 2 - lw - 6;
          ctx.fillStyle = cols[o]; ctx.fillText(lab, b1.x + b1.w - 2, ly);
          ctx.strokeStyle = cols[o]; ctx.lineWidth = 2.5; ctx.setLineDash(dashes[o]);
          ctx.beginPath(); ctx.moveTo(x1 - 24, ly + 7); ctx.lineTo(x1, ly + 7); ctx.stroke(); ctx.setLineDash([]);
        });
      }
    });
    update();
  });

  /* =======================================================================
     4. Arrhenius plot
     ======================================================================= */
  var TEMPS_C = [20, 30, 40, 50, 60];
  S1.widgets.register('r2-2h.arrhenius', function (w) {
    if (!S1.chart) { w.stage.appendChild(el('p', { text: t('This diagram needs chart.js.') })); return; }
    var view = 'ln', noise = 'real', seed = [];
    seg(w.controls, t('Plot'), [{ value: 'ln', label: t('ln k against 1/T') }, { value: 'k', label: t('k against T') }], view, function (v) { view = v; update(); });
    var ea = w.slider({ label: t('Activation energy used to make the data'), min: 30, max: 150, step: 1, value: 75, unit: 'kJ mol-1', onInput: update });
    var aSel = w.select({ label: t('Arrhenius factor A used'), value: '1e10',
      options: [{ value: '1e8', label: '1.0 × 10⁸ s⁻¹' }, { value: '1e10', label: '1.0 × 10¹⁰ s⁻¹' }, { value: '1e12', label: '1.0 × 10¹² s⁻¹' }], onChange: update });
    seg(w.controls, t('Measurement scatter'), [{ value: 'none', label: t('None') }, { value: 'real', label: t('Realistic') }], noise, function (v) { noise = v; update(); });
    w.button(t('New measurements'), function () { newSeed(); update(); });
    function newSeed() { seed = TEMPS_C.map(function () { var u = 0; for (var i = 0; i < 6; i++) u += Math.random(); return (u - 3) / Math.sqrt(0.5); }); }
    newSeed();
    var chartBox = el('div', { class: 'r22h-chart' }); w.stage.appendChild(chartBox);
    var tableWrap = el('div', { class: 'table-scroll' }); w.stage.appendChild(tableWrap);
    var setG = w.readoutItem(t('Gradient of best-fit line'));
    var setEa = w.readoutItem(t('Ea = −gradient × R'));
    var setI = w.readoutItem(t('Intercept = ln A'));
    var setA = w.readoutItem(t('A = e<sup>intercept</sup>'));
    var chart = null;

    function data() {
      var Ea = ea.value * 1000, A = +aSel.value;
      return TEMPS_C.map(function (c, i) {
        var T = c + 273.15, k = A * Math.exp(-Ea / (R * T));
        if (noise === 'real') k *= Math.exp(0.04 * seed[i]);   // about ±4 % scatter, like timing and temperature errors
        k = chem.roundSig(k, 3);
        return { c: c, T: T, k: k, x: 1 / T, y: Math.log(k) };
      });
    }
    function fit(d) {
      var n = d.length, sx = 0, sy = 0, sxx = 0, sxy = 0;
      d.forEach(function (p) { sx += p.x; sy += p.y; sxx += p.x * p.x; sxy += p.x * p.y; });
      var m = (n * sxy - sx * sy) / (n * sxx - sx * sx);
      return { m: m, c: (sy - m * sx) / n };
    }
    function update() {
      var d = data(), L = fit(d);
      var EaFit = -L.m * R / 1000;
      setG((L.m < 0 ? MINUS : '') + F(Math.abs(L.m), 3) + ' K');
      setEa(F(EaFit, 3) + ' kJ mol<sup>−1</sup> ' + t('(used: {v})', { v: ea.value }));
      setI(chem.fixed(L.c, 2));
      setA(sci(Math.exp(L.c), 2) + ' s<sup>−1</sup>');
      var spec;
      if (view === 'ln') {
        var ys = d.map(function (p) { return p.y; });
        var ylo = Math.floor(Math.min.apply(null, ys) - 0.3), yhi = Math.ceil(Math.max.apply(null, ys) + 0.3);
        var x0 = 2.95, x1 = 3.45;
        spec = { label: 'Graph of ln k against 1/T for the simulated data, with the best-fit straight line. The gradient is minus Ea divided by R.', height: 280,
          x: { label: '1/T / 10⁻³ K⁻¹', min: x0, max: x1, step: 0.1, format: function (v) { return v.toFixed(2); } },
          y: { label: 'ln (k / s⁻¹)', min: ylo, max: yhi, format: function (v) { return String(v).replace('-', MINUS); } },
          series: [
            { type: 'line', color: '--ink-2', width: 1.5, data: [[x0, L.m * x0 / 1000 + L.c], [x1, L.m * x1 / 1000 + L.c]] },
            { type: 'scatter', color: '--accent', data: d.map(function (p) { return [p.x * 1000, p.y]; }) }
          ],
          annotations: [{ x: 3.36, y: L.m * 3.36 / 1000 + L.c, text: 'gradient = −Ea / R', dy: -30 }] };
      } else {
        var kmax = Math.max.apply(null, d.map(function (p) { return p.k; }));
        var curve = [];
        for (var c = 15; c <= 65; c += 1) { var T = c + 273.15; curve.push([T, +aSel.value * Math.exp(-ea.value * 1000 / (R * T))]); }
        var top = Math.max(kmax, curve[curve.length - 1][1]) * 1.1;
        var p10 = Math.pow(10, Math.floor(Math.log(top) / Math.LN10));
        spec = { label: 'Graph of the rate constant k against temperature T in kelvin: k rises faster and faster as T increases.', height: 280,
          x: { label: 'T / K', min: 285, max: 340, step: 10 },
          y: { label: 'k / s⁻¹', min: 0, max: top, format: function (v) { return v === 0 ? '0' : (v / p10).toFixed(1) + ' × 10' + supNum(Math.round(Math.log(p10) / Math.LN10)); } },
          series: [
            { type: 'line', color: '--ink-2', width: 1.5, data: curve },
            { type: 'scatter', color: '--accent', data: d.map(function (p) { return [p.T, p.k]; }) }
          ] };
      }
      if (chart) chart.update(spec); else chart = S1.chart.plot(chartBox, spec);
      var h = '<table class="data r22h-table"><caption>' + t('Simulated rate constants for a first-order reaction') + '</caption><thead><tr>' +
        '<th scope="col" class="num"><i>T</i> / °C</th><th scope="col" class="num"><i>T</i> / K</th><th scope="col" class="num"><i>k</i> / s<sup>−1</sup></th>' +
        '<th scope="col" class="num">(1/<i>T</i>) / K<sup>−1</sup></th><th scope="col" class="num">ln <i>k</i></th></tr></thead><tbody>';
      d.forEach(function (p) {
        h += '<tr><td class="num">' + p.c + '</td><td class="num">' + p.T.toFixed(2) + '</td><td class="num">' + sci(p.k, 3) + '</td><td class="num">' + sci(p.x, 4) + '</td><td class="num">' + chem.fixed(p.y, 2).replace('-', MINUS) + '</td></tr>';
      });
      tableWrap.innerHTML = h + '</tbody></table>';
    }
    update();
  });
})();
