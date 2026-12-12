/* ==========================================================================
   Widgets for Reactivity 2.3 — How far? The extent of chemical change.
   r2-3.dynamic      dynamic equilibrium: concentration–time and rate–time for A ⇌ B
   r2-3.kbuilder     equilibrium constant expression builder (reverse, ×2, ×½)
   r2-3.lechatelier  Le Châtelier explorer: disturb an equilibrium and watch it respond
   r2-3.qmeter       (AHL) reaction quotient Q against K: which way will it go?
   r2-3.ice          (AHL) ICE-table solver: K from data, and the small-K approximation
   r2-3.gibbs        (AHL) ΔG° = −RT ln K, both directions
   Every user-visible English string goes through t("…", {vars}).
   R = 8.31 J K-1 mol-1 from S1.chem.constants (data booklet).
   ========================================================================== */
(function () {
  'use strict';
  var S1 = window.S1, chem = S1.chem, el = S1.util.el, esc = S1.util.escapeHtml;
  var t = S1.t || function (s, v) { return v ? s.replace(/\{(\w+)\}/g, function (_, k) { return v[k]; }) : s; };
  var R = (chem.constants && chem.constants.R) || 8.31;
  var F = function (x, n) { return chem.fmt(x, n || 3); };
  var CH = function (f) { return chem.formula(f); };
  var MINUS = '−';
  var SERIES = [
    { color: '--accent', dash: [] },
    { color: '--ink-2', dash: [7, 4] },
    { color: '--ink', dash: [2, 3] },
    { color: '--line-strong', dash: [12, 4, 3, 4] }
  ];

  /* ---------- shared helpers -------------------------------------------- */
  function lines(box, arr) {
    box.innerHTML = '';
    arr.forEach(function (l) {
      if (l == null) return;
      if (typeof l === 'object') box.appendChild(el('p', { class: 'r23-note', html: l.note }));
      else box.appendChild(el('div', { class: 'worked__math', html: l }));
    });
  }
  /** Labelled text box placed in a given parent (usually a row inside the controls). */
  function field(parent, o) {
    var id = S1.util.uid('r23f');
    var input = el('input', { class: 'input r23-input', type: 'text', id: id, value: o.value == null ? '' : o.value,
      autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', inputmode: 'decimal' });
    var wrap = el('div', { class: 'control r23-field' }, [el('label', { class: 'control__label', for: id, html: o.label }), input]);
    if (o.onInput) input.addEventListener('input', function () { o.onInput(input.value); });
    parent.appendChild(wrap);
    return { el: wrap, input: input, get value() { return input.value; }, set: function (v) { input.value = v; } };
  }
  function num(str) { var p = chem.parseNumber(String(str)); return p ? p.value : NaN; }
  function toggle(w, labelOff, labelOn, onChange) {
    var on = false;
    var b = w.button(labelOff, function () { on = !on; b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.textContent = on ? labelOn : labelOff; onChange(on); });
    b.setAttribute('aria-pressed', 'false');
    return { el: b, get on() { return on; } };
  }
  function font(w, kind, size) { return (size || 12) + 'px ' + (w.color(kind === 'mono' ? '--font-mono' : '--font-body') || (kind === 'mono' ? 'monospace' : 'sans-serif')); }
  /** Axes for a canvas panel. Returns {X, Y, box}. */
  function axes(w, ctx, o) {
    var ink = w.color('--ink'), ink3 = w.color('--ink-3'), grid = w.color('--line');
    var l = o.x0, r = o.x1, top = o.y0, bot = o.y1;
    function X(v) { return l + (v - o.xmin) / (o.xmax - o.xmin) * (r - l); }
    function Y(v) { return bot - (v - o.ymin) / (o.ymax - o.ymin) * (bot - top); }
    ctx.lineWidth = 1; ctx.font = font(w, 'mono', 11);
    (o.yticks || []).forEach(function (v) {
      var y = Math.round(Y(v)) + 0.5;
      ctx.strokeStyle = grid; ctx.beginPath(); ctx.moveTo(l, y); ctx.lineTo(r, y); ctx.stroke();
      ctx.fillStyle = ink3; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      ctx.fillText(o.yfmt ? o.yfmt(v) : String(v), l - 5, y);
    });
    (o.xticks || []).forEach(function (v) {
      var x = Math.round(X(v)) + 0.5;
      ctx.strokeStyle = ink3; ctx.beginPath(); ctx.moveTo(x, bot); ctx.lineTo(x, bot + 4); ctx.stroke();
      ctx.fillStyle = ink3; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.fillText(o.xfmt ? o.xfmt(v) : String(v), x, bot + 6);
    });
    ctx.strokeStyle = ink; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(l + 0.5, top); ctx.lineTo(l + 0.5, bot + 0.5); ctx.lineTo(r, bot + 0.5); ctx.stroke();
    ctx.fillStyle = w.color('--ink-2'); ctx.font = font(w, 'body', 12);
    if (o.xlabel) { ctx.textAlign = 'center'; ctx.textBaseline = 'bottom'; ctx.fillText(o.xlabel, (l + r) / 2, o.xlabelY); }
    if (o.ylabel) { ctx.textAlign = 'left'; ctx.textBaseline = 'bottom'; ctx.fillText(o.ylabel, l - (o.ylabelIndent || 0), top - 6); }
    return { X: X, Y: Y };
  }
  function strokeSeries(w, ctx, pts, X, Y, k) {
    var s = SERIES[k % SERIES.length];
    ctx.save(); ctx.strokeStyle = w.color(s.color); ctx.lineWidth = 2.5; ctx.setLineDash(s.dash); ctx.lineJoin = 'round';
    ctx.beginPath();
    pts.forEach(function (p, i) { if (i) ctx.lineTo(X(p[0]), Y(p[1])); else ctx.moveTo(X(p[0]), Y(p[1])); });
    ctx.stroke(); ctx.restore();
  }
  function niceMax(v) { if (!(v > 0)) return 1; var p = Math.pow(10, Math.floor(Math.log(v) / Math.LN10)), f = v / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p; }
  function tickList(max, n) { var out = [], step = max / (n || 4); for (var i = 0; i <= (n || 4); i++) out.push(Number((i * step).toPrecision(6))); return out; }
  /** Plain-text formula for canvas labels: digits to subscripts, ^2+ to superscripts. */
  function plain(f) {
    var sup = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '+': '⁺', '-': '⁻' };
    var sub = '₀₁₂₃₄₅₆₇₈₉';
    return String(f).replace(/\^([0-9]*[+-])/g, function (_, c) { return c.split('').map(function (ch) { return sup[ch]; }).join(''); })
      .replace(/([A-Za-z)\]])(\d+)/g, function (_, a, d) { return a + d.split('').map(function (c) { return sub[c]; }).join(''); })
      .replace(/([A-Za-z)\]])-$/, '$1⁻').replace(/([A-Za-z)\]])\+$/, '$1⁺').replace(/-/g, '⁻');
  }
  function conc(f) { return '[' + CH(f) + ']'; }
  function pow(base, n) {
    if (n === 1) return base;
    var s = n === 0.5 ? '1/2' : n === 1.5 ? '3/2' : n === 2.5 ? '5/2' : String(n);
    return base + '<sup>' + s + '</sup>';
  }
  function frac(top, bottom) { return '<span class="frac"><span>' + top + '</span><span>' + bottom + '</span></span>'; }
  function equation(sp, reversed) {
    var lhs = [], rhs = [];
    sp.forEach(function (s) {
      var nu = reversed ? -s.nu : s.nu, c = Math.abs(nu);
      var txt = (c === 1 ? '' : c === 0.5 ? '½' : c === 1.5 ? '3/2' : c === 2.5 ? '5/2' : String(c)) + s.f + (s.ph ? '(' + s.ph + ')' : '');
      (nu < 0 ? lhs : rhs).push(txt);
    });
    return lhs.join(' + ') + ' <=> ' + rhs.join(' + ');
  }
  function kExpr(sp, mult, reversed) {
    var top = [], bot = [];
    sp.forEach(function (s) {
      if (s.solvent) return;
      var nu = (reversed ? -s.nu : s.nu) * mult;
      (nu > 0 ? top : bot).push(pow(conc(s.f), Math.abs(nu)));
    });
    return { top: top.join(''), bottom: bot.join(''), html: frac(top.join(''), bot.join('')) };
  }
  function prodQ(sp, c) {
    var n = 1, d = 1;
    sp.forEach(function (s, i) { if (s.solvent) return; if (s.nu > 0) n *= Math.pow(c[i], s.nu); else d *= Math.pow(c[i], -s.nu); });
    return n / d;
  }
  function substituted(sp, c, dp) {
    var top = [], bot = [];
    sp.forEach(function (s, i) {
      if (s.solvent) return;
      var v = chem.toSig ? chem.toSig(c[i], dp || 3) : F(c[i]);
      var b = Math.abs(s.nu) === 1 ? '(' + v + ')' : '(' + v + ')<sup>' + Math.abs(s.nu) + '</sup>';
      (s.nu > 0 ? top : bot).push(b);
    });
    return frac(top.join(' × '), bot.join(' × '));
  }
  function extentText(K) {
    if (K >= 1e3) return t('K ≫ 1: the equilibrium mixture is mostly products. The reaction goes almost to completion.');
    if (K > 1.05) return t('K > 1: products are favoured, but a useful amount of reactants is still present.');
    if (K >= 0.95) return t('K ≈ 1: significant amounts of both reactants and products are present.');
    if (K > 1e-3) return t('K < 1: reactants are favoured. Only some of the reactants have turned into products.');
    return t('K ≪ 1: the equilibrium mixture is mostly reactants. The reaction hardly happens.');
  }

  /* =======================================================================
     1. Dynamic equilibrium: A ⇌ B, concentration–time and rate–time
     ======================================================================= */
  S1.widgets.register('r2-3.dynamic', function (w) {
    var TMAX = 20, S0 = 0.5;
    var Ksel = w.select({ label: t('Equilibrium constant, K'), value: '3', options: [
      { value: '0.25', label: '0.25' }, { value: '1', label: '1' }, { value: '3', label: '3' }, { value: '9', label: '9' }], onChange: function () { update(); } });
    var start = w.select({ label: t('Start with'), value: 'A', options: [
      { value: 'A', label: t('only A (reactant)') }, { value: 'B', label: t('only B (product)') }], onChange: function () { update(); } });
    var cat = toggle(w, t('Add a catalyst'), t('Catalyst added'), function () { update(); });
    var time = w.slider({ label: t('Time'), min: 0, max: TMAX, step: 0.1, value: TMAX, unit: 's', onInput: function () { update(true); } });
    var playing = false;
    var loop = w.loop(function (dt) {
      var v = time.value + dt * 2.5;
      if (v >= TMAX) { v = TMAX; stopPlay(); }
      time.set(Math.round(v * 10) / 10, true); update(true);
    });
    var playBtn = w.button(t('Play from 0 s'), function () {
      if (playing) { stopPlay(); return; }
      if (time.value >= TMAX) time.set(0, true);
      playing = true; playBtn.textContent = t('Pause'); loop.start(true);
    }, { primary: true });
    function stopPlay() { playing = false; loop.stop(); playBtn.textContent = t('Play from 0 s'); }

    var cv = w.canvas({ height: function (wd) { return wd < 480 ? 430 : 400; }, label: t('Two graphs against time for the reaction A ⇌ B. Top: the concentrations of A and B change, then level off. Bottom: the forward rate falls and the backward rate rises until they are equal.') });
    var setT = w.readoutItem(t('Time')), setA = w.readoutItem('[A]'), setB = w.readoutItem('[B]');
    var setF = w.readoutItem(t('Forward rate')), setR = w.readoutItem(t('Backward rate')), setS = w.readoutItem(t('State'), { text: true });

    var st = {};
    function model() {
      var K = Number(Ksel.value), s = S0 * (cat.on ? 3 : 1);
      var kf = s * K / (1 + K), kb = s / (1 + K), A0 = start.value === 'A' ? 1 : 0;
      var Aeq = 1 / (1 + K);
      st = { K: K, s: s, kf: kf, kb: kb, A0: A0, Aeq: Aeq,
        A: function (x) { return Aeq + (A0 - Aeq) * Math.exp(-s * x); },
        teq: Math.abs(A0 - Aeq) > 0 ? Math.log(Math.abs(A0 - Aeq) / 0.01) / s : 0 };
    }
    function update(fromTime) {
      model();
      var x = time.value, A = st.A(x), B = 1 - A, rf = st.kf * A, rb = st.kb * B;
      setT(chem.fixed(x, 1) + ' s');
      setA(chem.fixed(A, 3) + ' mol dm<sup>−3</sup>'); setB(chem.fixed(B, 3) + ' mol dm<sup>−3</sup>');
      setF(chem.fixed(rf, 3) + ' mol dm<sup>−3</sup> s<sup>−1</sup>'); setR(chem.fixed(rb, 3) + ' mol dm<sup>−3</sup> s<sup>−1</sup>');
      if (x >= st.teq) setS(t('At equilibrium: the forward and backward rates are equal, so [A] and [B] stay constant. Both reactions are still happening.'));
      else if (rf > rb) setS(t('Not yet at equilibrium: the forward rate is bigger, so there is a net change from A to B.'));
      else setS(t('Not yet at equilibrium: the backward rate is bigger, so there is a net change from B to A.'));
      cv.draw();
    }
    cv.draw(function (ctx, W, H) {
      if (!st.A) model();
      var x = time.value, narrow = W < 480, l = narrow ? 44 : 54, r = W - (narrow ? 34 : 44);
      var mid = Math.round(H / 2);
      var ink2 = w.color('--ink-2'), ink3 = w.color('--ink-3');
      var maxRate = Math.max(st.kf * st.A0, st.kb * (1 - st.A0), 0.01);
      var rmax = niceMax(maxRate * 1.1);
      var panels = [
        { y0: 26, y1: mid - 34, ymax: 1, yt: [0, 0.25, 0.5, 0.75, 1], lab: t('concentration / mol dm⁻³'),
          f: [function (v) { return st.A(v); }, function (v) { return 1 - st.A(v); }], names: ['[A]', '[B]'] },
        { y0: mid + 22, y1: H - 34, ymax: rmax, yt: tickList(rmax, 4), lab: t('rate / mol dm⁻³ s⁻¹'),
          f: [function (v) { return st.kf * st.A(v); }, function (v) { return st.kb * (1 - st.A(v)); }], names: [t('forward'), t('backward')] }
      ];
      panels.forEach(function (p, pi) {
        var ax = axes(w, ctx, { x0: l, x1: r, y0: p.y0, y1: p.y1, xmin: 0, xmax: TMAX, ymin: 0, ymax: p.ymax, yticks: p.yt,
          yfmt: function (v) { return pi ? String(Number(v.toPrecision(3))) : v.toFixed(2); },
          xticks: [0, 5, 10, 15, 20], ylabel: p.lab, ylabelIndent: l - 4, xlabel: pi ? t('time / s') : null, xlabelY: H - 2 });
        // equilibrium marker
        if (st.teq > 0 && st.teq < TMAX) {
          var xe = ax.X(st.teq);
          ctx.save(); ctx.strokeStyle = ink3; ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.moveTo(xe, p.y0); ctx.lineTo(xe, p.y1); ctx.stroke(); ctx.restore();
          if (!pi) { ctx.fillStyle = ink3; ctx.font = font(w, 'body', 11); ctx.textAlign = xe > (l + r) / 2 ? 'right' : 'left'; ctx.textBaseline = 'top'; ctx.fillText(t('equilibrium reached'), xe + (xe > (l + r) / 2 ? -4 : 4), p.y0 + 2); }
        }
        p.f.forEach(function (fn, k) {
          var pts = [], full = [];
          for (var i = 0; i <= 200; i++) { var v = TMAX * i / 200; full.push([v, fn(v)]); if (v <= x + 1e-9) pts.push([v, fn(v)]); }
          pts.push([x, fn(x)]);
          ctx.save(); ctx.globalAlpha = 0.18; strokeSeries(w, ctx, full, ax.X, ax.Y, k); ctx.restore();
          strokeSeries(w, ctx, pts, ax.X, ax.Y, k);
          // direct label at the cursor end
          ctx.fillStyle = w.color(SERIES[k].color === '--line-strong' ? '--ink-2' : SERIES[k].color);
          ctx.font = font(w, 'body', 12); ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
          var yv = ax.Y(fn(TMAX)), other = ax.Y(p.f[1 - k](TMAX));
          if (pi) {
            // rate lines meet at equilibrium: label inside the plot, forward above and backward below
            ctx.textAlign = 'right'; ctx.textBaseline = k ? 'top' : 'bottom';
            ctx.fillText(p.names[k], r - 4, Math.min(yv, other) + (k ? Math.abs(yv - other) + 5 : -5));
          } else {
            if (Math.abs(yv - other) < 14) yv += (yv <= other ? -7 : 7);
            ctx.fillText(p.names[k], r + 4, yv);
          }
        });
        // time cursor
        ctx.strokeStyle = ink2; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(ax.X(x) + 0.5, p.y0); ctx.lineTo(ax.X(x) + 0.5, p.y1); ctx.stroke();
      });
    });
    update();
  });

  /* =======================================================================
     2. Equilibrium constant expression builder
     ======================================================================= */
  var REACTIONS;
  function reactionTable() {
    REACTIONS = [
      { id: 'haber', name: t('Ammonia (Haber process)'), sp: [{ f: 'N2', nu: -1, ph: 'g' }, { f: 'H2', nu: -3, ph: 'g' }, { f: 'NH3', nu: 2, ph: 'g' }] },
      { id: 'contact', name: t('Sulfur trioxide (Contact process)'), sp: [{ f: 'SO2', nu: -2, ph: 'g' }, { f: 'O2', nu: -1, ph: 'g' }, { f: 'SO3', nu: 2, ph: 'g' }] },
      { id: 'hi', name: t('Hydrogen iodide'), sp: [{ f: 'H2', nu: -1, ph: 'g' }, { f: 'I2', nu: -1, ph: 'g' }, { f: 'HI', nu: 2, ph: 'g' }] },
      { id: 'no2', name: t('Nitrogen dioxide and dinitrogen tetroxide'), sp: [{ f: 'NO2', nu: -2, ph: 'g' }, { f: 'N2O4', nu: 1, ph: 'g' }] },
      { id: 'ostwald', name: t('Oxidation of ammonia'), sp: [{ f: 'NH3', nu: -4, ph: 'g' }, { f: 'O2', nu: -5, ph: 'g' }, { f: 'NO', nu: 4, ph: 'g' }, { f: 'H2O', nu: 6, ph: 'g' }] },
      { id: 'steam', name: t('Steam reforming of methane'), sp: [{ f: 'CH4', nu: -1, ph: 'g' }, { f: 'H2O', nu: -1, ph: 'g' }, { f: 'CO', nu: 1, ph: 'g' }, { f: 'H2', nu: 3, ph: 'g' }] },
      { id: 'ester', name: t('Making an ester (all liquids, one phase)'), sp: [{ f: 'CH3COOH', nu: -1, ph: 'l' }, { f: 'C2H5OH', nu: -1, ph: 'l' }, { f: 'CH3COOC2H5', nu: 1, ph: 'l' }, { f: 'H2O', nu: 1, ph: 'l' }] },
      { id: 'thio', name: t('Iron(III) thiocyanate (aqueous)'), sp: [{ f: 'Fe^3+', nu: -1, ph: 'aq' }, { f: 'SCN-', nu: -1, ph: 'aq' }, { f: 'FeSCN^2+', nu: 1, ph: 'aq' }] }
    ];
  }
  reactionTable();

  S1.widgets.register('r2-3.kbuilder', function (w) {
    reactionTable();
    var rx = w.select({ label: t('Reaction'), value: 'haber', options: REACTIONS.map(function (r) { return { value: r.id, label: r.name }; }), onChange: update });
    var dir = w.select({ label: t('Direction'), value: 'f', options: [{ value: 'f', label: t('as written') }, { value: 'r', label: t('reversed') }], onChange: update });
    var mul = w.select({ label: t('Multiply the equation by'), value: '1', options: [{ value: '1', label: '1' }, { value: '2', label: '2' }, { value: '0.5', label: '½' }], onChange: update });
    var logK = w.slider({ label: t('log₁₀ of K for the equation as first written'), min: -6, max: 6, step: 0.5, value: 2, onInput: update });
    var eqBox = el('p', { class: 'r23-equation' }); w.stage.appendChild(eqBox);
    var exBox = el('div', { class: 'eq r23-kexpr' }); w.stage.appendChild(exBox);
    var steps = el('ul', { class: 'r23-steps' }); w.stage.appendChild(steps);
    var setK0 = w.readoutItem(t('K as first written')), setRel = w.readoutItem(t('Relationship')), setK = w.readoutItem(t('K for your equation')), setX = w.readoutItem(t('Extent'), { text: true });

    function update() {
      var r = REACTIONS.filter(function (x) { return x.id === rx.value; })[0], rev = dir.value === 'r', m = Number(mul.value);
      var scaled = r.sp.map(function (s) { return { f: s.f, ph: s.ph, nu: s.nu * m }; });
      eqBox.innerHTML = '<span class="chem">' + esc(equation(scaled, rev)) + '</span>';
      S1.enhance(eqBox);
      var ex = kExpr(r.sp, m, rev);
      exBox.innerHTML = '<div class="eq__formula"><i>K</i> = ' + ex.html + '</div>';
      var prodNames = [], reacNames = [];
      r.sp.forEach(function (s) { ((rev ? -s.nu : s.nu) > 0 ? prodNames : reacNames).push(CH(s.f)); });
      var items = [
        t('Products go on top: {list}.', { list: prodNames.join(', ') }),
        t('Reactants go underneath: {list}.', { list: reacNames.join(', ') }),
        t('Each coefficient in the equation becomes a power. A coefficient of 1 is not written.'),
        t('Square brackets mean the concentration at equilibrium, in mol dm<sup>−3</sup>.')
      ];
      if (r.id === 'ester') items.push(t('Water is a product here, not the solvent, so [H<sub>2</sub>O] is part of the expression.'));
      if (r.id === 'thio') items.push(t('Water is the solvent and does not appear in the equation, so it is not in the expression.'));
      steps.innerHTML = '';
      items.forEach(function (h) { steps.appendChild(el('li', { html: h })); });
      var K0 = Math.pow(10, logK.value), p = (rev ? -1 : 1) * m, K = Math.pow(K0, p);
      setK0(F(K0, 3));
      var rel = p === 1 ? t('K′ = K (the same equation)') : p === -1 ? t('K′ = 1 / K (reversed)') : p === 2 ? t('K′ = K² (doubled)') : p === -2 ? t('K′ = 1 / K² (reversed and doubled)') : p === 0.5 ? t('K′ = √K (halved)') : t('K′ = 1 / √K (reversed and halved)');
      setRel(rel);
      setK(F(K, 3));
      setX(extentText(K));
    }
    update();
  });

  /* =======================================================================
     3. Le Châtelier explorer
     ======================================================================= */
  var SYSTEMS;
  function systemTable() {
    SYSTEMS = {
      haber: { name: t('N₂ + 3H₂ ⇌ 2NH₃ (Haber process)'), eq: 'N2(g) + 3H2(g) <=> 2NH3(g)', dH: -92, gas: true, T0: 700, dT: 50, kHot: 0.35,
        sp: [{ f: 'N2', nu: -1 }, { f: 'H2', nu: -3 }, { f: 'NH3', nu: 2, removable: true }], c0: [1.00, 1.50, 0.80] },
      no2: { name: t('2NO₂ ⇌ N₂O₄ (brown and colourless gases)'), eq: '2NO2(g) <=> N2O4(g)', dH: -57, gas: true, T0: 298, dT: 25, kHot: 0.30,
        sp: [{ f: 'NO2', nu: -2 }, { f: 'N2O4', nu: 1 }], c0: [0.30, 0.50], colour: 'no2' },
      hi: { name: t('H₂ + I₂ ⇌ 2HI (equal gas moles)'), eq: 'H2(g) + I2(g) <=> 2HI(g)', dH: -9, gas: true, T0: 700, dT: 50, kHot: 0.90,
        sp: [{ f: 'H2', nu: -1 }, { f: 'I2', nu: -1 }, { f: 'HI', nu: 2 }], c0: [0.20, 0.20, 1.40] },
      cobalt: { name: t('Cobalt(II) chloride complexes (pink and blue, in solution)'), eq: '[Co(H2O)6]^2+(aq) + 4Cl-(aq) <=> [CoCl4]^2-(aq) + 6H2O(l)', dH: null, endo: true, gas: false, T0: 298, dT: 20, kHot: 2.0,
        sp: [{ f: '[Co(H2O)6]^2+', nu: -1 }, { f: 'Cl-', nu: -4, noPlot: true }, { f: '[CoCl4]^2-', nu: 1 }, { f: 'H2O', nu: 6, solvent: true }], c0: [0.060, 2.00, 0.040, 55.5], colour: 'cobalt' }
    };
  }
  systemTable();

  function lcRates(sys, c, kf, kb) {
    var rf = kf, rb = kb;
    sys.sp.forEach(function (s, i) { if (s.solvent) return; if (s.nu < 0) rf *= Math.pow(c[i], -s.nu); else rb *= Math.pow(c[i], s.nu); });
    return rf - rb;
  }
  function lcRun(sys, c0, K, speed, dur, npts, t0) {
    var p = 1, sum = 0;
    sys.sp.forEach(function (s, i) { if (s.solvent) return; if (s.nu < 0) p *= Math.pow(c0[i], -s.nu); sum += s.nu * s.nu / c0[i]; });
    var kf = 0.7 * speed / (p * sum), kb = kf / K, c = c0.slice(), tt = 0, out = [[t0, c.slice()]], step = dur / npts, next = step, guard = 0;
    while (tt < dur - 1e-9 && guard++ < 200000) {
      var net = lcRates(sys, c, kf, kb), dt = step;
      sys.sp.forEach(function (s, i) { if (s.solvent) return; var d = Math.abs(s.nu * net); if (d > 0) dt = Math.min(dt, 0.004 * c[i] / d); });
      dt = Math.max(dt, 1e-7); if (tt + dt > next) dt = next - tt;
      sys.sp.forEach(function (s, i) { if (!s.solvent) c[i] = Math.max(1e-9, c[i] + s.nu * net * dt); });
      tt += dt;
      if (tt >= next - 1e-9) { out.push([t0 + tt, c.slice()]); next += step; }
    }
    return { pts: out, c: c };
  }
  S1.r23 = { lcRun: lcRun, prodQ: prodQ };   // exposed for the page's test script

  S1.widgets.register('r2-3.lechatelier', function (w) {
    systemTable();
    var SEG = 10, KEEP = 4;
    var sysSel = w.select({ label: t('System at equilibrium'), value: 'haber', options: Object.keys(SYSTEMS).map(function (k) { return { value: k, label: SYSTEMS[k].name }; }), onChange: reset });
    var bar = el('div', { class: 'r23-actions', role: 'group' });
    bar.setAttribute('aria-label', t('Changes you can make'));
    w.controls.appendChild(bar);
    var eqLine = el('p', { class: 'r23-equation' }); w.stage.appendChild(eqLine);
    var cv = w.canvas({ height: function (wd) { return wd < 480 ? 300 : 280; }, label: t('Concentration against time. Each change you make is marked by a numbered dashed line; the lines show how the concentrations respond.') });
    var setChange = w.readoutItem(t('Change')), setShift = w.readoutItem(t('Shift of position'), { text: true }), setK = w.readoutItem(t('Value of K'));
    var setWhy = w.readoutItem(t('Why'), { text: true }), setNow = w.readoutItem(t('Equilibrium concentrations / mol dm⁻³'));
    var setCol = w.readoutItem(t('What you would see'), { text: true });
    var S, hist, c, K, T, speed, catalyst, nEvents, events;

    function sp() { return S.sp; }
    function reset() {
      S = SYSTEMS[sysSel.value]; c = S.c0.slice(); K = prodQ(S.sp, c); T = S.T0; speed = 1; catalyst = false; nEvents = 0;
      hist = [[0, c.slice()], [3, c.slice()]]; events = [];
      eqLine.innerHTML = '<span class="chem">' + esc(S.eq) + '</span>' + (S.dH != null ? ' <span class="nowrap">Δ<i>H</i> = ' + (S.dH < 0 ? MINUS : '+') + Math.abs(S.dH) + ' kJ mol<sup>−1</sup></span>' : ' <span class="nowrap">' + t('forward reaction endothermic') + '</span>');
      S1.enhance(eqLine);
      buildButtons();
      setChange(t('none yet'));
      setShift(t('The system is at equilibrium. Choose a change.'));
      setK(F(K, 3) + ' ' + t('at {T} K', { T: T }));
      setWhy('—');
      showNow(); setCol(colourText(0));
      cv.draw();
    }
    function showNow() {
      setNow(S.sp.filter(function (s) { return !s.solvent; }).map(function (s) { var i = S.sp.indexOf(s); return '[' + CH(s.f) + '] ' + chem.fixed(c[i], c[i] < 0.1 ? 3 : 2); }).join(' &nbsp; '));
    }
    function colourText(dir) {
      if (S.colour === 'no2') return dir > 0 ? t('Paler: less brown NO₂ is present.') : dir < 0 ? t('Darker brown: more NO₂ is present.') : t('Brown: NO₂ is brown, N₂O₄ is colourless.');
      if (S.colour === 'cobalt') return dir > 0 ? t('More blue: more [CoCl₄]²⁻ is present.') : dir < 0 ? t('More pink: more [Co(H₂O)₆]²⁺ is present.') : t('Violet: a mixture of pink [Co(H₂O)₆]²⁺ and blue [CoCl₄]²⁻.');
      return t('All three gases are colourless, so you would see no change.');
    }
    function btn(label, fn, cls) {
      var b = el('button', { class: 'btn btn--small' + (cls ? ' ' + cls : ''), type: 'button', html: label });
      b.addEventListener('click', fn); bar.appendChild(b); return b;
    }
    var catBtn;
    function buildButtons() {
      bar.innerHTML = '';
      S.sp.forEach(function (s, i) {
        if (s.solvent) return;
        if (s.nu < 0) btn(t('Add {f}', { f: plain(s.f) }), function () { act('add', i); });
      });
      S.sp.forEach(function (s, i) {
        if (s.solvent || s.nu < 0 || !s.removable) return;
        btn(t('Remove some {f}', { f: plain(s.f) }), function () { act('remove', i); });
      });
      if (sysSel.value === 'cobalt') btn(t('Add {ag} (removes {cl})', { ag: 'Ag⁺', cl: 'Cl⁻' }), function () { act('silver', 1); });
      if (S.gas) {
        btn(t('Increase pressure'), function () { act('pUp'); });
        btn(t('Decrease pressure'), function () { act('pDown'); });
      }
      btn(t('Heat'), function () { act('heat'); });
      btn(t('Cool'), function () { act('cool'); });
      catBtn = btn(t('Add a catalyst'), function () { act('cat'); });
      btn(t('Reset'), reset, 'btn--quiet');
    }
    function act(kind, i) {
      var Kold = K, cNew = c.slice(), change = '', why = '';
      var gasNet = 0; S.sp.forEach(function (s) { if (!s.solvent) gasNet += s.nu; });
      var forwardExo = S.dH != null ? S.dH < 0 : !S.endo;
      if (kind === 'add') { cNew[i] *= 1.6; change = t('More {f} added', { f: CH(S.sp[i].f) }); }
      if (kind === 'remove') { cNew[i] *= 0.4; change = t('Some {f} removed', { f: CH(S.sp[i].f) }); }
      if (kind === 'silver') { cNew[1] *= 0.5; change = t('{ag} added: it removes {cl} as a white precipitate of AgCl', { ag: CH('Ag+'), cl: CH('Cl-') }); }
      if (kind === 'pUp' || kind === 'pDown') {
        var f = kind === 'pUp' ? 2 : 0.5;
        cNew = cNew.map(function (x, j) { return S.sp[j].solvent ? x : x * f; });
        change = kind === 'pUp' ? t('Pressure doubled by halving the volume') : t('Pressure halved by doubling the volume');
      }
      if (kind === 'heat' || kind === 'cool') {
        var up = kind === 'heat';
        T += up ? S.dT : -S.dT; K = K * (up ? S.kHot : 1 / S.kHot);
        change = up ? t('Temperature raised to {T} K', { T: T }) : t('Temperature lowered to {T} K', { T: T });
      }
      if (kind === 'cat') {
        if (catalyst) return;
        catalyst = true; speed = 3; change = t('Catalyst added');
        catBtn.disabled = true; catBtn.innerHTML = t('Catalyst present');
      }
      var Q = prodQ(S.sp, cNew), rel = Q / K, dir = Math.abs(rel - 1) < 0.005 ? 0 : rel < 1 ? 1 : -1;
      // explanation
      if (kind === 'add') why = t('Adding a reactant: the system uses up some of it by making more products, so the position shifts to the right. K does not change.');
      if (kind === 'remove') why = t('Removing a product: the system makes more of it to replace some of what was removed, so the position shifts to the right. K does not change.');
      if (kind === 'silver') why = t('Removing a reactant: the system makes more of it by turning products back into reactants, so the position shifts to the left. K does not change.');
      if (kind === 'pUp' || kind === 'pDown') {
        var rs = 0, ps = 0; S.sp.forEach(function (s) { if (!s.solvent) { if (s.nu < 0) rs -= s.nu; else ps += s.nu; } });
        if (gasNet === 0) why = t('There are {n} mol of gas on each side, so neither direction changes the pressure. The position does not move and K does not change. (All concentrations still change because the volume changed.)', { n: rs });
        else if (kind === 'pUp') why = t('Higher pressure favours the side with fewer gas molecules ({a} mol on the left, {b} mol on the right), because moving that way lowers the pressure. K does not change.', { a: rs, b: ps });
        else why = t('Lower pressure favours the side with more gas molecules ({a} mol on the left, {b} mol on the right), because moving that way raises the pressure. K does not change.', { a: rs, b: ps });
      }
      if (kind === 'heat') why = forwardExo ? t('Raising the temperature favours the endothermic direction, which absorbs heat. Here that is the backward reaction, so the position shifts left and K decreases.')
        : t('Raising the temperature favours the endothermic direction, which absorbs heat. Here that is the forward reaction, so the position shifts right and K increases.');
      if (kind === 'cool') why = forwardExo ? t('Lowering the temperature favours the exothermic direction, which releases heat. Here that is the forward reaction, so the position shifts right and K increases.')
        : t('Lowering the temperature favours the exothermic direction, which releases heat. Here that is the backward reaction, so the position shifts left and K decreases.');
      if (kind === 'cat') why = t('A catalyst speeds up the forward and backward reactions by the same factor. The system is already at equilibrium, so nothing changes. After your next change, equilibrium is reached sooner.');
      // run
      nEvents++;
      var tEnd = hist[hist.length - 1][0];
      hist.push([tEnd, cNew.slice()]);
      events.push({ t: tEnd, n: nEvents });
      var run = lcRun(S, cNew, K, speed, SEG, 120, tEnd);
      run.pts.shift();
      hist = hist.concat(run.pts);
      c = run.c;
      // keep only the last KEEP segments
      var tMin = hist[hist.length - 1][0] - KEEP * SEG - 3;
      hist = hist.filter(function (p) { return p[0] >= tMin; });
      events = events.filter(function (e) { return e.t >= tMin; });
      setChange(change);
      setShift(dir > 0 ? t('To the right (towards products). Net forward reaction until Q = K again.') : dir < 0 ? t('To the left (towards reactants). Net backward reaction until Q = K again.') : t('No shift: the mixture is still at equilibrium.'));
      setK(Math.abs(K / Kold - 1) < 1e-9 ? t('{K} (unchanged)', { K: F(K, 3) }) : t('{a} → {b} at {T} K', { a: F(Kold, 3), b: F(K, 3), T: T }));
      setWhy(why);
      showNow();
      setCol(S.colour ? colourText(dir) : colourText(0));
      cv.draw();
    }
    cv.draw(function (ctx, W, H) {
      if (!hist) return;
      var narrow = W < 480, l = narrow ? 42 : 50, r = W - (narrow ? 70 : 92), top = 24, bot = H - 36;
      var t1 = hist[hist.length - 1][0], t0 = Math.max(0, t1 - KEEP * SEG - 3), span = Math.max(t1 - t0, 13);
      var ymax = 0;
      hist.forEach(function (p) { p[1].forEach(function (v, j) { if (!S.sp[j].solvent && !S.sp[j].noPlot) ymax = Math.max(ymax, v); }); });
      ymax = niceMax(ymax * 1.08);
      var ax = axes(w, ctx, { x0: l, x1: r, y0: top, y1: bot, xmin: t0, xmax: t0 + span, ymin: 0, ymax: ymax, yticks: tickList(ymax, 4),
        yfmt: function (v) { return String(Number(v.toPrecision(3))); }, xticks: [], ylabel: t('concentration / mol dm⁻³'), ylabelIndent: l - 4, xlabel: t('time →'), xlabelY: H - 4 });
      var ink3 = w.color('--ink-3');
      events.forEach(function (e) {
        var x = Math.round(ax.X(e.t)) + 0.5;
        ctx.save(); ctx.strokeStyle = ink3; ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(x, bot); ctx.stroke(); ctx.restore();
        ctx.fillStyle = w.color('--ink-2'); ctx.font = font(w, 'mono', 11); ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillText(String(e.n), x, bot + 6);
      });
      var k = 0, labels = [];
      S.sp.forEach(function (s, j) {
        if (s.solvent || s.noPlot) return;
        var pts = hist.map(function (p) { return [p[0], p[1][j]]; });
        strokeSeries(w, ctx, pts, ax.X, ax.Y, k);
        labels.push({ y: ax.Y(pts[pts.length - 1][1]), text: plain(s.f), k: k });
        k++;
      });
      labels.sort(function (a, b) { return a.y - b.y; });
      for (var i = 1; i < labels.length; i++) if (labels[i].y - labels[i - 1].y < 14) labels[i].y = labels[i - 1].y + 14;
      ctx.font = font(w, 'body', 12); ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      labels.forEach(function (lb) {
        var s = SERIES[lb.k]; ctx.fillStyle = w.color(s.color === '--line-strong' ? '--ink-2' : s.color);
        ctx.fillText(lb.text, r + 5, Math.min(bot, Math.max(top, lb.y)));
      });
    });
    reset();
  });

  /* =======================================================================
     4. (AHL) Q against K
     ======================================================================= */
  var QSETS;
  function qTable() {
    QSETS = {
      hi: { name: t('H₂ + I₂ ⇌ 2HI, K = 50.0'), K: 50.0, sp: [{ f: 'H2', nu: -1, v: 0.20 }, { f: 'I2', nu: -1, v: 0.10 }, { f: 'HI', nu: 2, v: 0.50 }] },
      so3: { name: t('2SO₂ + O₂ ⇌ 2SO₃, K = 85'), K: 85, sp: [{ f: 'SO2', nu: -2, v: 0.40 }, { f: 'O2', nu: -1, v: 0.10 }, { f: 'SO3', nu: 2, v: 1.20 }] },
      n2o4: { name: t('N₂O₄ ⇌ 2NO₂, K = 4.6 × 10⁻³'), K: 4.6e-3, sp: [{ f: 'N2O4', nu: -1, v: 0.050 }, { f: 'NO2', nu: 2, v: 0.020 }] }
    };
  }
  qTable();

  S1.widgets.register('r2-3.qmeter', function (w) {
    qTable();
    var set, sliders = [];
    var sel = w.select({ label: t('Reaction'), value: 'hi', options: Object.keys(QSETS).map(function (k) { return { value: k, label: QSETS[k].name }; }), onChange: build });
    var sliderBox = el('div', { class: 'r23-sliders' }); w.controls.appendChild(sliderBox);
    var eqLine = el('p', { class: 'r23-equation' }); w.stage.appendChild(eqLine);
    var cv = w.canvas({ height: 150, label: t('A scale of values on a powers-of-ten axis, with K marked above the line and Q marked below it. An arrow shows which way Q must move to reach K.') });
    var work = el('div', { class: 'r23-work' }); w.stage.appendChild(work);
    var setQ = w.readoutItem('Q'), setK = w.readoutItem('K'), setCmp = w.readoutItem(t('Comparison')), setDir = w.readoutItem(t('Net reaction'), { text: true });
    var state = {};
    function build() {
      set = QSETS[sel.value]; sliderBox.innerHTML = ''; sliders = [];
      set.sp.forEach(function (s) {
        sliders.push(w.slider({ label: t('[{f}] / mol dm⁻³', { f: plain(s.f) }), min: 0.01, max: 2, step: 0.01, value: s.v, onInput: update, parent: sliderBox }));
      });
      eqLine.innerHTML = '<span class="chem">' + esc(equation(set.sp.map(function (s) { return { f: s.f, nu: s.nu, ph: 'g' }; }))) + '</span>';
      S1.enhance(eqLine);
      update();
    }
    function update() {
      var c = sliders.map(function (s) { return s.value; }), Q = prodQ(set.sp, c), K = set.K;
      var ex = kExpr(set.sp, 1, false);
      lines(work, [
        '<i>Q</i> = ' + ex.html + ' = ' + substituted(set.sp, c, 2) + ' = <b>' + F(Q, 3) + '</b>',
        { note: t('Q uses the concentrations right now, which need not be equilibrium values. K is fixed at this temperature.') }
      ]);
      var r = Q / K;
      setQ(F(Q, 3)); setK(F(K, 3));
      if (Math.abs(r - 1) < 0.02) { setCmp('Q ≈ K'); setDir(t('The mixture is at (or very close to) equilibrium. No net change.')); }
      else if (r < 1) { setCmp('Q < K'); setDir(t('Net forward reaction: products form and reactants are used up, so Q rises until it equals K.')); }
      else { setCmp('Q > K'); setDir(t('Net backward reaction: reactants re-form and products are used up, so Q falls until it equals K.')); }
      state = { Q: Q, K: K };
      cv.draw();
    }
    cv.draw(function (ctx, W, H) {
      if (!state.K) return;
      var lk = Math.log(state.K) / Math.LN10, span = W < 480 ? 3 : 4, lo = Math.floor(lk) - span, hi = Math.floor(lk) + span + 1;
      var l = 24, r = W - 24, y = 72;
      function X(v) { return l + (v - lo) / (hi - lo) * (r - l); }
      var ink = w.color('--ink'), ink2 = w.color('--ink-2'), acc = w.color('--accent');
      ctx.strokeStyle = ink; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(l, y + 0.5); ctx.lineTo(r, y + 0.5); ctx.stroke();
      ctx.font = font(w, 'mono', 11); ctx.fillStyle = ink2; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      var every = (r - l) / (hi - lo) < 34 ? 2 : 1;
      for (var d = lo; d <= hi; d++) {
        var x = Math.round(X(d)) + 0.5;
        ctx.strokeStyle = ink; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, y - 4); ctx.lineTo(x, y + 4); ctx.stroke();
        if ((d - lo) % every === 0) ctx.fillText('10' + plainExp(d), x, y + 34);
      }
      // K marker
      var xk = X(lk);
      ctx.fillStyle = ink; ctx.beginPath(); ctx.moveTo(xk, y - 3); ctx.lineTo(xk - 7, y - 16); ctx.lineTo(xk + 7, y - 16); ctx.closePath(); ctx.fill();
      ctx.font = font(w, 'body', 13); ctx.textBaseline = 'bottom'; ctx.fillText('K', xk, y - 19);
      // Q marker
      var lq = Math.log(state.Q) / Math.LN10, off = lq < lo ? -1 : lq > hi ? 1 : 0, xq = X(Math.max(lo, Math.min(hi, lq)));
      ctx.fillStyle = acc; ctx.beginPath(); ctx.arc(xq, y + 14, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = w.color('--accent-ink'); ctx.textBaseline = 'top'; ctx.font = font(w, 'body', 13);
      ctx.fillText(off ? (off < 0 ? '◀ Q' : 'Q ▶') : 'Q', xq, y + 22 + 30);
      // arrow from Q towards K
      if (Math.abs(xq - xk) > 12) {
        var yA = y - 34, dirn = xk > xq ? 1 : -1;
        ctx.strokeStyle = acc; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(xq, yA); ctx.lineTo(xk - dirn * 10, yA); ctx.stroke();
        ctx.fillStyle = acc; ctx.beginPath(); ctx.moveTo(xk - dirn * 2, yA); ctx.lineTo(xk - dirn * 12, yA - 6); ctx.lineTo(xk - dirn * 12, yA + 6); ctx.closePath(); ctx.fill();
        ctx.fillStyle = ink2; ctx.font = font(w, 'body', 12); ctx.textBaseline = 'bottom'; ctx.textAlign = 'center';
        ctx.fillText(dirn > 0 ? t('Q rises: net forward') : t('Q falls: net backward'), Math.max(l + 70, Math.min(r - 70, (xq + xk) / 2)), yA - 6);
      }
    });
    function plainExp(d) { var sup = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }; return String(d).split('').map(function (ch) { return sup[ch]; }).join(''); }
    build();
  });

  /* =======================================================================
     5. (AHL) ICE-table solver
     ======================================================================= */
  var ICE;
  function iceTable() {
    ICE = {
      hi: { name: 'H₂ + I₂ ⇌ 2HI', V: '2.00', sp: [{ f: 'H2', nu: -1, n0: '1.00' }, { f: 'I2', nu: -1, n0: '1.00' }, { f: 'HI', nu: 2, n0: '0' }], known: 2, nk: '1.56' },
      n2o4: { name: 'N₂O₄ ⇌ 2NO₂', V: '2.00', sp: [{ f: 'N2O4', nu: -1, n0: '0.400' }, { f: 'NO2', nu: 2, n0: '0' }], known: 1, nk: '0.120' },
      so3: { name: '2SO₂ + O₂ ⇌ 2SO₃', V: '4.00', sp: [{ f: 'SO2', nu: -2, n0: '0.400' }, { f: 'O2', nu: -1, n0: '0.300' }, { f: 'SO3', nu: 2, n0: '0' }], known: 2, nk: '0.320' },
      ester: { name: 'CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O', V: '0.100', sp: [{ f: 'CH3COOH', nu: -1, n0: '1.00' }, { f: 'C2H5OH', nu: -1, n0: '1.00' }, { f: 'CH3COOC2H5', nu: 1, n0: '0' }, { f: 'H2O', nu: 1, n0: '0' }], known: 2, nk: '0.667' }
    };
    SMALL = {
      no: { name: 'N₂ + O₂ ⇌ 2NO', K: '4.0e-6', sp: [{ f: 'N2', nu: -1, c0: '0.80' }, { f: 'O2', nu: -1, c0: '0.20' }, { f: 'NO', nu: 2 }] },
      cocl2: { name: 'COCl₂ ⇌ CO + Cl₂', K: '2.2e-10', sp: [{ f: 'COCl2', nu: -1, c0: '0.500' }, { f: 'CO', nu: 1 }, { f: 'Cl2', nu: 1 }] }
    };
  }
  var SMALL;
  iceTable();

  function coef(n) { return n === 1 ? '' : String(n); }
  function smallSolve(sp, K, c0) {
    // products start at zero; reactants at c0[i]. Returns {approx, exact}.
    var A = 1, B = 1, sumP = 0;
    sp.forEach(function (s, i) { if (s.nu < 0) A *= Math.pow(c0[i], -s.nu); else { B *= Math.pow(s.nu, s.nu); sumP += s.nu; } });
    var approx = Math.pow(K * A / B, 1 / sumP);
    var xmax = Infinity;
    sp.forEach(function (s, i) { if (s.nu < 0) xmax = Math.min(xmax, c0[i] / -s.nu); });
    function f(x) { var n = 1, d = 1; sp.forEach(function (s, i) { if (s.nu > 0) n *= Math.pow(s.nu * x, s.nu); else d *= Math.pow(c0[i] + s.nu * x, -s.nu); }); return n / d - K; }
    var lo = 0, hi = xmax * (1 - 1e-12);
    for (var k = 0; k < 200; k++) { var m = (lo + hi) / 2; if (f(m) > 0) hi = m; else lo = m; }
    return { approx: approx, exact: (lo + hi) / 2 };
  }
  S1.r23.smallSolve = smallSolve;

  S1.widgets.register('r2-3.ice', function (w) {
    iceTable();
    var mode = w.select({ label: t('Problem type'), value: 'k', options: [{ value: 'k', label: t('Find K from equilibrium data') }, { value: 's', label: t('Small K: find equilibrium concentrations') }], onChange: build });
    var rxSel = w.select({ label: t('Reaction'), value: 'hi', options: [], onChange: buildFields });
    var box = el('div', { class: 'r23-fields' }); w.controls.appendChild(box);
    var eqLine = el('p', { class: 'r23-equation' }); w.stage.appendChild(eqLine);
    var tableWrap = el('div', { class: 'table-scroll' }); w.stage.appendChild(tableWrap);
    var work = el('div', { class: 'r23-work' }); w.stage.appendChild(work);
    var setRes = w.readoutItem(t('Result')), setNote = w.readoutItem(t('Check'), { text: true });
    var F_ = {};
    function build() {
      var list = mode.value === 'k' ? ICE : SMALL;
      rxSel.setOptions(Object.keys(list).map(function (k) { return { value: k, label: list[k].name }; }), Object.keys(list)[0]);
      buildFields();
    }
    function buildFields() {
      box.innerHTML = ''; F_ = {};
      var list = mode.value === 'k' ? ICE : SMALL, r = list[rxSel.value] || list[Object.keys(list)[0]];
      if (mode.value === 'k') {
        F_.V = field(box, { label: t('Volume / dm³'), value: r.V, onInput: calc });
        r.sp.forEach(function (s, i) { F_['n' + i] = field(box, { label: t('Initial {f} / mol', { f: CH(s.f) }), value: s.n0, onInput: calc }); });
        F_.nk = field(box, { label: t('Equilibrium {f} / mol', { f: CH(r.sp[r.known].f) }), value: r.nk, onInput: calc });
      } else {
        F_.K = field(box, { label: t('K'), value: r.K, onInput: calc });
        r.sp.forEach(function (s, i) { if (s.nu < 0) F_['c' + i] = field(box, { label: t('Initial [{f}] / mol dm⁻³', { f: CH(s.f) }), value: s.c0, onInput: calc }); });
      }
      eqLine.innerHTML = '<span class="chem">' + esc(equation(r.sp.map(function (s) { return { f: s.f, nu: s.nu, ph: r === ICE.ester ? 'l' : 'g' }; }))) + '</span>';
      S1.enhance(eqLine);
      calc();
    }
    function table(head, rows) {
      var h = '<table class="data r23-ice"><caption>' + t('ICE table') + '</caption><thead><tr><th scope="col"></th>' + head.map(function (x) { return '<th scope="col" class="num">' + x + '</th>'; }).join('') + '</tr></thead><tbody>';
      rows.forEach(function (row) { h += '<tr><th scope="row">' + row[0] + '</th>' + row.slice(1).map(function (x) { return '<td class="num">' + x + '</td>'; }).join('') + '</tr>'; });
      tableWrap.innerHTML = h + '</tbody></table>';
    }
    function fail(msg) { tableWrap.innerHTML = ''; lines(work, [{ note: msg }]); setRes('—'); setNote(msg); }
    function calc() {
      var list = mode.value === 'k' ? ICE : SMALL, r = list[rxSel.value] || list[Object.keys(list)[0]];
      if (mode.value === 'k') calcK(r); else calcSmall(r);
    }
    function calcK(r) {
      var V = num(F_.V.value), n0 = r.sp.map(function (s, i) { return num(F_['n' + i].value); }), nk = num(F_.nk.value);
      if (!(V > 0)) return fail(t('Type a volume greater than zero.'));
      if (n0.some(function (x) { return !(x >= 0); }) || !(nk >= 0)) return fail(t('Type every amount as a number of moles, zero or more.'));
      var ks = r.sp[r.known], x = (nk - n0[r.known]) / ks.nu;
      var neq = n0.map(function (v, i) { return v + r.sp[i].nu * x; });
      if (neq.some(function (v) { return v <= 1e-12; })) return fail(t('With these numbers some amount at equilibrium would be zero or negative. Check the data: the known amount cannot be bigger than the reactants allow.'));
      var ceq = neq.map(function (v) { return v / V; }), K = prodQ(r.sp, ceq);
      var head = r.sp.map(function (s) { return CH(s.f); });
      var dp = function (v) { return chem.toSig(v, 3); };
      table(head, [
        [t('Initial / mol')].concat(n0.map(dp)),
        [t('Change / mol')].concat(r.sp.map(function (s) { var d = s.nu * x; return (d >= 0 ? '+' : MINUS) + dp(Math.abs(d)); })),
        [t('Equilibrium / mol')].concat(neq.map(dp)),
        [t('Equilibrium / mol dm⁻³')].concat(ceq.map(dp))
      ]);
      var ex = kExpr(r.sp, 1, false), dn = 0; r.sp.forEach(function (s) { dn += s.nu; });
      lines(work, [
        t('change in {f} = {a} − {b} = {c} mol', { f: CH(ks.f), a: dp(nk), b: dp(n0[r.known]), c: dp(nk - n0[r.known]) }),
        { note: t('Use the coefficients to get every other change from this one. Then divide each equilibrium amount by the volume, {V} dm<sup>3</sup>.', { V: esc(F_.V.value) }) },
        '<i>K</i> = ' + ex.html + ' = ' + substituted(r.sp, ceq, 3) + ' = <b>' + F(K, 3) + '</b>',
        dn === 0 ? { note: t('Here the total number of moles is the same on both sides, so the volume cancels: you would get the same K from the amounts in mol. Do not rely on this for other reactions.') } : null
      ]);
      setRes('<i>K</i> = ' + F(K, 3));
      setNote(dn === 0 ? t('The volume cancels for this reaction.') : t('The volume does not cancel: you must use concentrations, not amounts.'));
    }
    function calcSmall(r) {
      var K = num(F_.K.value), c0 = r.sp.map(function (s, i) { return s.nu < 0 ? num(F_['c' + i].value) : 0; });
      if (!(K > 0)) return fail(t('Type K as a positive number, for example 4.0e-6.'));
      if (r.sp.some(function (s, i) { return s.nu < 0 && !(c0[i] > 0); })) return fail(t('Type each initial concentration as a number greater than zero.'));
      var sol = smallSolve(r.sp, K, c0), x = sol.approx;
      var head = r.sp.map(function (s) { return CH(s.f); });
      table(head, [
        [t('Initial / mol dm⁻³')].concat(r.sp.map(function (s, i) { return s.nu < 0 ? chem.toSig(c0[i], 3) : '0'; })),
        [t('Change / mol dm⁻³')].concat(r.sp.map(function (s) { return (s.nu < 0 ? MINUS : '+') + coef(Math.abs(s.nu)) + '<i>x</i>'; })),
        [t('Equilibrium / mol dm⁻³')].concat(r.sp.map(function (s, i) { return s.nu < 0 ? chem.toSig(c0[i], 3) + ' ' + MINUS + ' ' + coef(-s.nu) + '<i>x</i> ≈ ' + chem.toSig(c0[i], 3) : coef(s.nu) + '<i>x</i>'; }))
      ]);
      var top = [], bot = [], botNum = [];
      r.sp.forEach(function (s, i) {
        if (s.nu > 0) top.push(s.nu === 1 ? '<i>x</i>' : '(' + s.nu + '<i>x</i>)');
        else { bot.push(Math.abs(s.nu) === 1 ? chem.toSig(c0[i], 3) : '(' + chem.toSig(c0[i], 3) + ')<sup>' + -s.nu + '</sup>'); botNum.push(c0[i]); }
      });
      var topHtml = top.length > 1 && top.every(function (q) { return q === '<i>x</i>'; }) ? '<i>x</i><sup>' + top.length + '</sup>' : top.length === 1 ? top[0] + (r.sp.filter(function (s) { return s.nu > 0; })[0].nu > 1 ? '<sup>' + r.sp.filter(function (s) { return s.nu > 0; })[0].nu + '</sup>' : '') : top.join('');
      var pct = 0;
      r.sp.forEach(function (s, i) { if (s.nu < 0) pct = Math.max(pct, -s.nu * x / c0[i] * 100); });
      var prodLines = r.sp.filter(function (s) { return s.nu > 0; }).map(function (s) { return '[' + CH(s.f) + '] = ' + coef(s.nu) + (s.nu > 1 ? ' × ' : '') + '<i>x</i> = <b>' + F(s.nu * x, 3) + ' mol dm<sup>−3</sup></b>'; });
      lines(work, [
        { note: t('K is very small, so very little reacts: <i>x</i> is tiny compared with the initial concentrations. Assume each reactant concentration at equilibrium equals its initial value.') },
        F(K, 2) + ' = ' + frac(topHtml, bot.join(' × '))
      ].concat(['<i>x</i> = ' + F(x, 3) + ' mol dm<sup>−3</sup>'], prodLines, [
        { note: t('Check: the reactants lose at most {p} % of their starting value, so the approximation is {v}. (Solving without the approximation gives <i>x</i> = {e}.)', { p: pct < 0.01 ? '&lt; 0.01' : F(pct, 2), v: pct < 5 ? t('justified') : t('NOT justified'), e: F(sol.exact, 3) }) }
      ]));
      setRes(prodLines.map(function (h) { return h.replace(/<\/?b>/g, ''); }).join('; '));
      setNote(pct < 5 ? t('Less than 5 % of the reactant is used up, so the approximation holds.') : t('More than 5 % of the reactant is used up, so the approximation is not safe here.'));
    }
    build();
  });

  /* =======================================================================
     6. (AHL) ΔG° = −RT ln K
     ======================================================================= */
  S1.widgets.register('r2-3.gibbs', function (w) {
    var mode = w.select({ label: t('Calculate'), value: 'g', options: [{ value: 'g', label: t('K from ΔG°') }, { value: 'k', label: t('ΔG° from K') }], onChange: show });
    var G = w.slider({ label: t('ΔG°'), min: -60, max: 60, step: 0.5, value: -20, unit: 'kJ mol-1', onInput: update });
    var T = w.slider({ label: t('Temperature'), min: 250, max: 1000, step: 1, value: 298, unit: 'K', onInput: update });
    var kBox = el('div', { class: 'r23-fields' }); w.controls.appendChild(kBox);
    var kField = field(kBox, { label: t('K'), value: '1.8e-5', onInput: update });
    var cv = w.canvas({ height: 230, label: t('Graph of K on a powers-of-ten scale against ΔG° at the chosen temperature. K is 1 where ΔG° is zero; negative ΔG° gives K greater than 1.') });
    var work = el('div', { class: 'r23-work' }); w.stage.appendChild(work);
    var setG = w.readoutItem('ΔG°'), setL = w.readoutItem('ln K'), setK = w.readoutItem('K'), setP = w.readoutItem(t('Position'), { text: true });
    var cur = { G: -20, T: 298 };
    function show() { G.el.style.display = mode.value === 'g' ? '' : 'none'; kBox.style.display = mode.value === 'k' ? '' : 'none'; update(); }
    function update() {
      var TT = T.value, Gj, lnK, K, out = [];
      if (mode.value === 'g') {
        Gj = G.value * 1000; lnK = -Gj / (R * TT); K = Math.exp(lnK);
        out = [
          'Δ<i>G</i>° = ' + chem.fixed(G.value, 1).replace('-', MINUS) + ' kJ mol<sup>−1</sup> = ' + String(Gj).replace('-', MINUS) + ' J mol<sup>−1</sup>',
          'ln <i>K</i> = ' + frac(MINUS + 'Δ<i>G</i>°', '<i>RT</i>') + ' = ' + frac(MINUS + '(' + String(Gj).replace('-', MINUS) + ')', '8.31 × ' + TT) + ' = ' + chem.toSig(lnK, 4).replace('-', MINUS),
          '<i>K</i> = e<sup>' + chem.toSig(lnK, 4).replace('-', MINUS) + '</sup> = <b>' + F(K, 3) + '</b>'
        ];
      } else {
        K = num(kField.value);
        if (!(K > 0)) { lines(work, [{ note: t('Type K as a positive number, for example 1.8e-5.') }]); setG('—'); setL('—'); setK('—'); setP('—'); cur = null; cv.draw(); return; }
        lnK = Math.log(K); Gj = -R * TT * lnK;
        out = [
          'ln <i>K</i> = ln(' + F(K, 3) + ') = ' + chem.toSig(lnK, 4).replace('-', MINUS),
          'Δ<i>G</i>° = ' + MINUS + '<i>RT</i> ln <i>K</i> = ' + MINUS + '8.31 × ' + TT + ' × (' + chem.toSig(lnK, 4).replace('-', MINUS) + ') = ' + F(Gj, 4).replace('-', MINUS) + ' J mol<sup>−1</sup>',
          'Δ<i>G</i>° = <b>' + (Gj > 0 ? '+' : '') + F(Gj / 1000, 3).replace('-', MINUS) + ' kJ mol<sup>−1</sup></b>'
        ];
      }
      out.push({ note: t('R = 8.31 J K<sup>−1</sup> mol<sup>−1</sup> is in joules, so ΔG° must be in J mol<sup>−1</sup>. T is in kelvin. “ln” is the natural logarithm, not log<sub>10</sub>.') });
      lines(work, out);
      setG((Gj > 0 ? '+' : '') + F(Gj / 1000, 3).replace('-', MINUS) + ' kJ mol<sup>−1</sup>');
      setL(chem.toSig(lnK, 3).replace('-', MINUS)); setK(F(K, 3));
      setP(Math.abs(Gj) < 50 ? t('ΔG° ≈ 0 and K ≈ 1: similar amounts of reactants and products.') : Gj < 0 ? t('ΔG° < 0 and K > 1: products are favoured at equilibrium.') : t('ΔG° > 0 and K < 1: reactants are favoured at equilibrium.'));
      cur = { G: Gj / 1000, T: TT };
      cv.draw();
    }
    cv.draw(function (ctx, W, H) {
      var TT = T.value, narrow = W < 480, l = narrow ? 50 : 58, r = W - 16, top = 26, bot = H - 40;
      var gmin = -60, gmax = 60;
      var lmax = 12, ax = axes(w, ctx, { x0: l, x1: r, y0: top, y1: bot, xmin: gmin, xmax: gmax, ymin: -lmax, ymax: lmax,
        yticks: [-12, -8, -4, 0, 4, 8, 12], yfmt: function (v) { return '10' + supNum(v); }, xticks: narrow ? [-60, -30, 0, 30, 60] : [-60, -40, -20, 0, 20, 40, 60],
        xfmt: function (v) { return String(v).replace('-', MINUS); }, ylabel: t('K (powers-of-ten scale)'), ylabelIndent: l - 4, xlabel: t('ΔG° / kJ mol⁻¹'), xlabelY: H - 2 });
      var pts = [];
      for (var g = gmin; g <= gmax; g += 1) pts.push([g, -g * 1000 / (R * TT) / Math.LN10]);
      ctx.save(); ctx.beginPath(); ctx.rect(l, top, r - l, bot - top); ctx.clip();
      strokeSeries(w, ctx, pts, ax.X, ax.Y, 0);
      ctx.restore();
      ctx.fillStyle = w.color('--ink-3'); ctx.font = font(w, 'body', 11); ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
      ctx.fillText(t('K = 1'), ax.X(gmin) + 4, ax.Y(0) - 2);
      ctx.fillText(t('at {T} K', { T: TT }), ax.X(8), ax.Y(lmax) + 14);
      if (cur && cur.G >= gmin && cur.G <= gmax) {
        var ly = -cur.G * 1000 / (R * TT) / Math.LN10;
        if (ly >= -lmax && ly <= lmax) {
          ctx.fillStyle = w.color('--accent'); ctx.strokeStyle = w.color('--surface'); ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(ax.X(cur.G), ax.Y(ly), 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }
      }
    });
    function supNum(v) { var sup = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }; return String(v).split('').map(function (ch) { return sup[ch]; }).join(''); }
    show();
  });
})();
