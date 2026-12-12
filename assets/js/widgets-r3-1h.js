/* ==========================================================================
   Widgets for Reactivity 3.1 Proton transfer reactions: Additional HL (r3-1h)
   r3-1h.weakacid    weak acid / weak base pH calculator, step by step (and Ka from pH)
   r3-1h.titration   pH curve explorer: all four strong/weak combinations, equivalence,
                     half-equivalence (pH = pKa or pOH = pKb), buffer region, indicator overlay
   r3-1h.indicator   indicator equilibrium HIn <=> H+ + In-: ratio and colour against pH
   r3-1h.buffer      buffer simulator: add H+ or OH-, dilute, compare with water
   Curves and buffer pH values are computed exactly from the charge balance (no approximation),
   with Kw = 1.00 × 10^-14 at 298 K. The page text teaches the approximate methods the IB expects.
   Every user-visible English string goes through t("…", {vars}).
   ========================================================================== */
(function () {
  'use strict';
  var S1 = window.S1, chem = S1.chem, el = S1.util.el;
  var t = S1.t || function (s, v) { return v ? s.replace(/\{(\w+)\}/g, function (_, k) { return v[k]; }) : s; };
  var KW = (chem.constants && chem.constants.Kw) || 1e-14;
  var MINUS = '−';
  var U = { moldm: 'mol dm<sup>−3</sup>', cm3: 'cm<sup>3</sup>', dm3: 'dm<sup>3</sup>' };

  /* ---------- shared helpers -------------------------------------------- */
  function log10(x) { return Math.log(x) / Math.LN10; }
  function P(x) { return chem.fixed(x, 2); }                     // pH, pKa to 2 d.p.
  function F(x, n) { return chem.fmt(x, n || 3); }
  function SCI(x, n) { return chem.sci(x, n || 3); }
  /** Solve a monotonic increasing charge-balance function f(h) = 0 for [H+] by bisection on log h. */
  function solveH(f) {
    var lo = -15.5, hi = 1.3;
    for (var i = 0; i < 80; i++) { var m = (lo + hi) / 2; if (f(Math.pow(10, m)) > 0) hi = m; else lo = m; }
    return Math.pow(10, (lo + hi) / 2);
  }
  function mathLine(html) { return el('div', { class: 'worked__math', html: html }); }

  /* Indicator data: pKa and pH range as tabulated in the data booklet's indicator table
     (values agree with the research file, section 4c). Colours: acid form → base form. */
  var IND;
  function indTable() {
    IND = [
      { id: 'mo', name: t('methyl orange'), pKa: 3.7, lo: 3.1, hi: 4.4, acid: t('red'), base: t('yellow') },
      { id: 'bpb', name: t('bromophenol blue'), pKa: 4.2, lo: 3.0, hi: 4.6, acid: t('yellow'), base: t('blue') },
      { id: 'mr', name: t('methyl red'), pKa: 5.1, lo: 4.4, hi: 6.2, acid: t('red'), base: t('yellow') },
      { id: 'btb', name: t('bromothymol blue'), pKa: 7.0, lo: 6.0, hi: 7.6, acid: t('yellow'), base: t('blue') },
      { id: 'pr', name: t('phenol red'), pKa: 7.9, lo: 6.8, hi: 8.4, acid: t('yellow'), base: t('red') },
      { id: 'pp', name: t('phenolphthalein'), pKa: 9.6, lo: 8.3, hi: 10.0, acid: t('colourless'), base: t('pink') }
    ];
  }
  indTable();
  function indById(id) { for (var i = 0; i < IND.length; i++) if (IND[i].id === id) return IND[i]; return null; }

  /* =======================================================================
     1. Weak acid / weak base calculator, step by step
     ======================================================================= */
  S1.widgets.register('r3-1h.weakacid', function (w) {
    var CONCS = ['1.00', '0.500', '0.200', '0.100', '0.0500', '0.0200', '0.0100', '0.00100'];
    var mode = w.select({ label: t('Calculation'), value: 'acid', onChange: function () { syncMode(); restart(); },
      options: [{ value: 'acid', label: t('pH of a weak acid') }, { value: 'base', label: t('pH of a weak base') }, { value: 'ka', label: t('Ka from pH') }] });
    var conc = w.select({ label: t('Concentration / mol dm⁻³'), value: '0.100', onChange: restart, options: CONCS });
    var pk = w.slider({ label: t('pKa of the acid'), min: 2, max: 10, step: 0.01, value: Number(w.options.pka) || 4.76, onInput: restart });
    var phS = w.slider({ label: t('Measured pH'), min: 1, max: 6.5, step: 0.01, value: 2.88, onInput: restart });
    var next = w.button(t('Next step'), function () { shown = Math.min(steps.length, shown + 1); render(); }, { primary: true });
    w.button(t('Show all steps'), function () { shown = steps.length; render(); });
    w.button(t('Start again'), function () { shown = 1; render(); });
    var list = el('ol', { class: 'r31h-steps' }); w.stage.appendChild(list);
    var setPH = w.readoutItem(t('Result')), setIon = w.readoutItem(t('Fraction ionized')), setOk = w.readoutItem(t('Approximation'), { text: true });
    var steps = [], shown = 1;

    function syncMode() {
      var m = mode.value;
      pk.el.hidden = m === 'ka'; phS.el.hidden = m !== 'ka';
      pk.el.querySelector('label').innerHTML = m === 'base' ? t('pKb of the base') : t('pKa of the acid');
    }
    function step(title, why, linesHtml) { steps.push({ title: title, why: why, lines: linesHtml }); }
    function build() {
      steps = [];
      var m = mode.value, c = Number(conc.value), cs = conc.value, x, K, pK = pk.value, frac, exactP, approxP;
      if (m === 'acid' || m === 'base') {
        var A = m === 'acid';
        K = Math.pow(10, -pK);
        x = Math.sqrt(K * c);
        frac = x / c;
        // exact (quadratic) for comparison only
        var xe = (-K + Math.sqrt(K * K + 4 * K * c)) / 2;
        step(A ? t('Write the equilibrium and Ka') : t('Write the equilibrium and Kb'),
          A ? t('A weak acid only partly ionizes, so use its Ka expression.') : t('A weak base only partly reacts with water, so use its Kb expression.'),
          A ? ['HA(aq) ⇌ H<sup>+</sup>(aq) + A<sup>−</sup>(aq)', '<i>K</i><sub>a</sub> = [H<sup>+</sup>][A<sup>−</sup>] / [HA]']
            : ['B(aq) + H<sub>2</sub>O(l) ⇌ BH<sup>+</sup>(aq) + OH<sup>−</sup>(aq)', '<i>K</i><sub>b</sub> = [BH<sup>+</sup>][OH<sup>−</sup>] / [B]']);
        step(A ? t('Convert pKa to Ka') : t('Convert pKb to Kb'), t('The expression needs K, not pK. K = 10 to the power of minus pK.'),
          [(A ? '<i>K</i><sub>a</sub>' : '<i>K</i><sub>b</sub>') + ' = 10<sup>' + MINUS + P(pK) + '</sup> = ' + SCI(K, 3)]);
        step(t('Make the two approximations'), A ? t('Each HA that ionizes gives one H+ and one A−. So little ionizes that [HA] stays close to its starting value.')
          : t('Each B that reacts gives one BH+ and one OH−. So little reacts that [B] stays close to its starting value.'),
          A ? ['[H<sup>+</sup>] = [A<sup>−</sup>] = <i>x</i>', '[HA] ≈ ' + cs + ' ' + U.moldm]
            : ['[OH<sup>−</sup>] = [BH<sup>+</sup>] = <i>x</i>', '[B] ≈ ' + cs + ' ' + U.moldm]);
        step(A ? t('Solve for [H+]') : t('Solve for [OH−]'), t('Substitute, then take the square root.'),
          [SCI(K, 3) + ' = <i>x</i><sup>2</sup> / ' + cs,
           '<i>x</i> = √(' + SCI(K, 3) + ' × ' + cs + ') = ' + SCI(x, 3) + ' ' + U.moldm]);
        if (A) {
          approxP = -log10(x); exactP = -log10(xe);
          step(t('Find the pH'), t('pH = −log[H+]. Give pH to 2 decimal places.'), ['pH = ' + MINUS + 'log(' + SCI(x, 3) + ') = <b>' + P(approxP) + '</b>']);
        } else {
          var pOH = -log10(x); approxP = 14 - pOH; exactP = 14 + log10(xe);
          step(t('Find pOH, then pH'), t('At 298 K, pH + pOH = 14.00.'), ['pOH = ' + MINUS + 'log(' + SCI(x, 3) + ') = ' + P(pOH), 'pH = 14.00 ' + MINUS + ' ' + P(pOH) + ' = <b>' + P(approxP) + '</b>']);
        }
        step(t('Check the approximation'), t('The approximation is good when only a small fraction ionizes (a few percent or less).'),
          [t('fraction ionized = {x} ÷ {c} × 100 = {p} %', { x: SCI(x, 3), c: cs, p: F(frac * 100, 2) })]);
        setPH('pH = ' + P(approxP));
        setIon(F(frac * 100, 2) + ' %');
        setOk(frac <= 0.05 ? t('Good: under 5 % ionized. The exact pH is {e}, the same to 2 d.p. or within 0.01.', { e: P(exactP) })
          : t('Weak: over 5 % ionized. The exact pH would be {e}. Exams still accept the approximate method unless told otherwise.', { e: P(exactP) }));
      } else {
        var pHv = phS.value, h = Math.pow(10, -pHv), Ka = h * h / c, Ka2 = h * h / (c - h);
        frac = h / c;
        if (h >= c) {
          steps = [{ title: t('Impossible data'), why: t('[H+] cannot be larger than the concentration of a monoprotic acid. Raise the pH or the concentration.'), lines: [] }];
          setPH('—'); setIon('—'); setOk(t('Not a weak acid: change the data.')); return;
        }
        step(t('Find [H+] from the pH'), t('[H+] = 10 to the power of minus pH.'), ['[H<sup>+</sup>] = 10<sup>' + MINUS + P(pHv) + '</sup> = ' + SCI(h, 3) + ' ' + U.moldm]);
        step(t('Use the ionization equation'), t('Each HA that ionizes gives one H+ and one A−, so [A−] = [H+].'), ['[A<sup>−</sup>] = [H<sup>+</sup>] = ' + SCI(h, 3) + ' ' + U.moldm, '[HA] ≈ ' + cs + ' ' + U.moldm]);
        step(t('Substitute into Ka'), t('Square [H+], because [H+] and [A−] are equal.'), ['<i>K</i><sub>a</sub> = (' + SCI(h, 3) + ')<sup>2</sup> / ' + cs + ' = <b>' + SCI(Ka, 3) + '</b>']);
        step(t('Find pKa if asked'), t('pKa = −log Ka.'), ['p<i>K</i><sub>a</sub> = ' + MINUS + 'log(' + SCI(Ka, 3) + ') = <b>' + P(-log10(Ka)) + '</b>']);
        setPH('<i>K</i><sub>a</sub> = ' + SCI(Ka, 3));
        setIon(F(frac * 100, 2) + ' %');
        setOk(frac <= 0.05 ? t('Good: under 5 % ionized. Using [HA] = c − [H+] gives Ka = {k}.', { k: SCI(Ka2, 3) })
          : t('Weak: over 5 % ionized. Using [HA] = c − [H+] gives Ka = {k}.', { k: SCI(Ka2, 3) }));
      }
    }
    function render() {
      list.innerHTML = '';
      steps.forEach(function (s, i) {
        if (i >= shown) return;
        var li = el('li', { class: 'r31h-step' }, [el('p', { class: 'r31h-step__title', html: s.title }), el('p', { class: 'r31h-step__why', html: s.why })]);
        s.lines.forEach(function (l) { li.appendChild(mathLine(l)); });
        list.appendChild(li);
      });
      next.disabled = shown >= steps.length;
    }
    function restart() { build(); shown = Math.min(shown, steps.length) || 1; render(); }
    syncMode(); build(); shown = 1; render();
  });

  /* =======================================================================
     2. pH curve explorer
     ======================================================================= */
  /** pH of the mixture in the flask after adding volume v (cm3) of titrant. */
  function curvePH(s, v) {
    var vol = s.vFlask + v, nA, nB;
    if (s.dir === 'b2a') { nA = s.ca * s.vFlask; nB = s.cb * v; } else { nB = s.cb * s.vFlask; nA = s.ca * v; }
    var CA = nA / vol, CB = nB / vol, Ka = s.Ka, KaBH = s.Kb ? KW / s.Kb : 0;
    var h = solveH(function (h) {
      var an = Ka ? CA * Ka / (Ka + h) : CA;
      var cat = s.Kb ? CB * h / (h + KaBH) : CB;
      return h + cat - KW / h - an;
    });
    return -log10(h);
  }
  /** Volume at which the curve crosses a pH value (the curve is monotonic). */
  function volAtPH(s, target, vmax) {
    var rising = s.dir === 'b2a', lo = 0, hi = vmax;
    var p0 = curvePH(s, lo), p1 = curvePH(s, hi);
    if (rising ? (target <= p0 || target >= p1) : (target >= p0 || target <= p1)) return null;
    for (var i = 0; i < 60; i++) {
      var m = (lo + hi) / 2, p = curvePH(s, m);
      if (rising ? p < target : p > target) lo = m; else hi = m;
    }
    return (lo + hi) / 2;
  }

  S1.widgets.register('r3-1h.titration', function (w) {
    indTable();
    var VF = 25.0;
    var combo = w.select({ label: t('Acid and base'), value: w.options.combo || 'wa-sb', onChange: update, options: [
      { value: 'sa-sb', label: t('strong acid + strong base') }, { value: 'wa-sb', label: t('weak acid + strong base') },
      { value: 'sa-wb', label: t('strong acid + weak base') }, { value: 'wa-wb', label: t('weak acid + weak base') }] });
    var dir = w.select({ label: t('In the burette'), value: 'b2a', onChange: update, options: [
      { value: 'b2a', label: t('base (acid in the flask)') }, { value: 'a2b', label: t('acid (base in the flask)') }] });
    var ind = w.select({ label: t('Indicator'), value: w.options.indicator || 'none', onChange: update,
      options: [{ value: 'none', label: t('none') }].concat(IND.map(function (d) { return { value: d.id, label: t('{name} (range {lo}–{hi})', { name: d.name, lo: d.lo.toFixed(1), hi: d.hi.toFixed(1) }) }; })) });
    var pka = w.slider({ label: t('pKa of the weak acid'), min: 2.5, max: 7, step: 0.01, value: 4.76, onInput: update });
    var pkb = w.slider({ label: t('pKb of the weak base'), min: 2.5, max: 7, step: 0.01, value: 4.75, onInput: update });
    var ca = w.slider({ label: t('Acid concentration'), min: 0.01, max: 0.2, step: 0.005, value: 0.1, unit: 'mol dm-3', onInput: update });
    var cb = w.slider({ label: t('Base concentration'), min: 0.01, max: 0.2, step: 0.005, value: 0.1, unit: 'mol dm-3', onInput: update });
    var cv = w.canvas({ height: function (wd) { return wd < 480 ? 300 : 340; }, label: t('pH curve: pH of the flask contents against volume of titrant added, with the equivalence point, the half-equivalence point, the buffer region and the chosen indicator range marked') });
    var setStart = w.readoutItem(t('Initial pH')), setEq = w.readoutItem(t('Equivalence point')), setHalf = w.readoutItem(t('Half-equivalence')),
      setJump = w.readoutItem(t('Steep section')), setInd = w.readoutItem(t('Indicator'), { text: true });
    var S = null, pts = [], info = {};

    function state() {
      var c = combo.value, weakA = c.charAt(0) === 'w', weakB = c.slice(-2) === 'wb';
      pka.el.hidden = !weakA; pkb.el.hidden = !weakB;
      return { dir: dir.value, ca: ca.value, cb: cb.value, vFlask: VF, Ka: weakA ? Math.pow(10, -pka.value) : 0, Kb: weakB ? Math.pow(10, -pkb.value) : 0, weakA: weakA, weakB: weakB };
    }
    function update() {
      S = state();
      var b2a = S.dir === 'b2a';
      var veq = b2a ? S.ca * VF / S.cb : S.cb * VF / S.ca, vmax = 2 * veq, N = 400;
      pts = [];
      for (var i = 0; i <= N; i++) { var v = vmax * i / N; pts.push([v, curvePH(S, v)]); }
      // add points close to equivalence so the steep part is drawn sharply
      [-0.5, -0.2, -0.1, -0.05, -0.02, 0, 0.02, 0.05, 0.1, 0.2, 0.5].forEach(function (d) { var v = veq + d; if (v > 0 && v < vmax) pts.push([v, curvePH(S, v)]); });
      pts.sort(function (a, b) { return a[0] - b[0]; });
      var pEq = curvePH(S, veq), p0 = curvePH(S, 0);
      var pLo = curvePH(S, Math.max(0, veq - 0.2)), pHi = curvePH(S, veq + 0.2), jump = Math.abs(pHi - pLo);
      // half-equivalence marker for a weak species in the flask
      var flaskWeak = b2a ? S.weakA : S.weakB, half = null;
      if (flaskWeak) half = { v: veq / 2, p: curvePH(S, veq / 2), target: b2a ? pka.value : 14 - pkb.value };
      info = { veq: veq, vmax: vmax, pEq: pEq, p0: p0, half: half, jump: jump, flaskWeak: flaskWeak };
      setStart(P(p0));
      setEq(t('{v} cm³ at pH {p}', { v: veq.toFixed(2), p: P(pEq) }));
      if (half) setHalf(b2a ? t('pH {p} at {v} cm³, so pKa = {k}', { p: P(half.p), v: half.v.toFixed(2), k: P(half.p) })
        : t('pH {p} at {v} cm³, so pOH = {q} = pKb', { p: P(half.p), v: half.v.toFixed(2), q: P(14 - half.p) }));
      else setHalf(t('not used: the species in the flask is strong'));
      setJump(jump < 2 ? t('{d} pH units over ±0.20 cm³: no sharp jump', { d: jump.toFixed(1) }) : t('{a} to {b} over ±0.20 cm³', { a: P(Math.min(pLo, pHi)), b: P(Math.max(pLo, pHi)) }));
      var d = indById(ind.value);
      if (!d) setInd(t('Choose an indicator to test it against this curve.'));
      else {
        var vEnd = volAtPH(S, d.pKa, vmax);
        if (vEnd == null) setInd(t('{name}: the curve never reaches pH {k}, so the colour never changes within this titration.', { name: d.name, k: d.pKa.toFixed(1) }));
        else {
          var err = vEnd - veq, a = Math.abs(err);
          var verdict = jump < 2 ? t('Unsuitable: with no sharp jump the colour changes gradually over many cm³.')
            : a <= 0.10 ? t('Suitable: its range lies in the steep section.')
            : a <= 0.20 ? t('Usable, but not the best choice: its range is at the edge of the steep section.')
            : t('Unsuitable: its range is outside the steep section.');
          setInd(t('{name}: end point (pH {k}) at {v} cm³, {e} cm³ from equivalence. {verdict}', { name: d.name, k: d.pKa.toFixed(1), v: vEnd.toFixed(2), e: (a < 0.005 ? '' : err > 0 ? '+' : MINUS) + a.toFixed(2), verdict: verdict }));
        }
      }
      info.ind = d;
      cv.draw();
    }

    cv.draw(function (ctx, W, H) {
      if (!S) return;
      var col = w.color, ink = col('--ink'), ink2 = col('--ink-2'), ink3 = col('--ink-3'), grid = col('--line'), acc = col('--accent'), accSoft = col('--accent-soft'), surf2 = col('--surface-2'), lineS = col('--line-strong');
      var body = col('--font-body') || 'sans-serif', mono = col('--font-mono') || 'monospace';
      var m = { l: 44, r: 12, t: 14, b: 42 }, pw = W - m.l - m.r, ph = H - m.t - m.b;
      function X(v) { return m.l + v / info.vmax * pw; }
      function Y(p) { return m.t + (1 - p / 14) * ph; }
      ctx.font = '12px ' + mono; ctx.lineWidth = 1;
      // indicator band
      if (info.ind) {
        ctx.fillStyle = surf2; ctx.fillRect(m.l, Y(info.ind.hi), pw, Y(info.ind.lo) - Y(info.ind.hi));
        ctx.setLineDash([5, 4]); ctx.strokeStyle = ink2;
        [info.ind.lo, info.ind.hi].forEach(function (p) { ctx.beginPath(); ctx.moveTo(m.l, Y(p) + 0.5); ctx.lineTo(m.l + pw, Y(p) + 0.5); ctx.stroke(); });
        ctx.setLineDash([]);
      }
      // buffer region (weak species in flask): ratio between 1:10 and 10:1
      if (info.flaskWeak) {
        var x0 = X(info.veq / 11), x1 = X(info.veq * 10 / 11);
        ctx.fillStyle = accSoft; ctx.fillRect(x0, m.t, x1 - x0, ph);
      }
      // grid + y ticks
      for (var p = 0; p <= 14; p += 2) {
        var y = Math.round(Y(p)) + 0.5;
        ctx.strokeStyle = grid; ctx.beginPath(); ctx.moveTo(m.l, y); ctx.lineTo(m.l + pw, y); ctx.stroke();
        ctx.fillStyle = ink3; ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; ctx.fillText(String(p), m.l - 6, y);
      }
      // x ticks
      var step = info.vmax <= 30 ? 5 : info.vmax <= 60 ? 10 : info.vmax <= 150 ? 25 : info.vmax <= 300 ? 50 : 100;
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      for (var v = 0; v <= info.vmax + 1e-9; v += step) { var x = Math.round(X(v)) + 0.5; ctx.strokeStyle = ink3; ctx.beginPath(); ctx.moveTo(x, m.t + ph); ctx.lineTo(x, m.t + ph + 4); ctx.stroke(); ctx.fillStyle = ink3; ctx.fillText(String(v), x, m.t + ph + 6); }
      // axes
      ctx.strokeStyle = ink; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(m.l + 0.5, m.t); ctx.lineTo(m.l + 0.5, m.t + ph + 0.5); ctx.lineTo(m.l + pw, m.t + ph + 0.5); ctx.stroke();
      ctx.fillStyle = ink2; ctx.font = '13px ' + body; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
      ctx.fillText(t('Volume of titrant added / cm³'), m.l + pw / 2, H - 2);
      ctx.save(); ctx.translate(12, m.t + ph / 2); ctx.rotate(-Math.PI / 2); ctx.textBaseline = 'middle'; ctx.fillText('pH', 0, 0); ctx.restore();
      // labels for bands
      ctx.font = '12px ' + body; ctx.textBaseline = 'top'; ctx.textAlign = 'left';
      if (info.flaskWeak) { ctx.fillStyle = col('--accent-ink'); ctx.fillText(t('buffer region'), X(info.veq / 11) + 4, m.t + 3); }
      if (info.ind) { ctx.fillStyle = ink2; ctx.textAlign = 'right'; ctx.textBaseline = 'bottom'; ctx.fillText(info.ind.name, m.l + pw - 4, Y(info.ind.hi) - 2); }
      // curve
      ctx.save(); ctx.beginPath(); ctx.rect(m.l, m.t, pw, ph); ctx.clip();
      ctx.strokeStyle = acc; ctx.lineWidth = 2.5; ctx.lineJoin = 'round'; ctx.beginPath();
      pts.forEach(function (q, i) { if (i) ctx.lineTo(X(q[0]), Y(q[1])); else ctx.moveTo(X(q[0]), Y(q[1])); });
      ctx.stroke(); ctx.restore();
      // equivalence marker
      function marker(v, p, text, below) {
        ctx.setLineDash([3, 3]); ctx.strokeStyle = ink2; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(X(v), Y(p)); ctx.lineTo(X(v), m.t + ph); ctx.moveTo(m.l, Y(p)); ctx.lineTo(X(v), Y(p)); ctx.stroke(); ctx.setLineDash([]);
        ctx.beginPath(); ctx.arc(X(v), Y(p), 4.5, 0, Math.PI * 2); ctx.fillStyle = col('--surface'); ctx.fill(); ctx.strokeStyle = ink; ctx.lineWidth = 2; ctx.stroke();
        ctx.font = '12px ' + body; ctx.fillStyle = ink; ctx.textBaseline = 'middle';
        var tw = ctx.measureText(text).width, tx = X(v) + 8;
        if (tx + tw > m.l + pw) tx = X(v) - 8 - tw;
        ctx.textAlign = 'left';
        var ty = Y(p) + (below ? 14 : -12);
        ty = Math.max(m.t + 8, Math.min(m.t + ph - 8, ty));
        ctx.globalAlpha = 0.9; ctx.fillStyle = col('--surface'); ctx.fillRect(tx - 3, ty - 8, tw + 6, 16); ctx.globalAlpha = 1;
        ctx.fillStyle = ink; ctx.fillText(text, tx, ty);
      }
      marker(info.veq, info.pEq, t('equivalence, pH {p}', { p: P(info.pEq) }), S.dir !== 'b2a');
      if (info.half) marker(info.half.v, info.half.p, S.dir === 'b2a' ? t('half-equivalence: pH = pKa') : t('half-equivalence: pOH = pKb'), S.dir === 'b2a');
      // start point
      ctx.beginPath(); ctx.arc(X(0) + 1, Y(info.p0), 4, 0, Math.PI * 2); ctx.fillStyle = ink; ctx.fill();
    });
    update();
  });

  /* =======================================================================
     3. Indicator equilibrium
     ======================================================================= */
  S1.widgets.register('r3-1h.indicator', function (w) {
    indTable();
    var ind = w.select({ label: t('Indicator'), value: 'mo', onChange: update, options: IND.map(function (d) { return { value: d.id, label: d.name }; }) });
    var ph = w.slider({ label: t('pH of the solution'), min: 0, max: 14, step: 0.1, value: 3.7, onInput: update });
    var svg = w.svg('0 0 360 150', { label: t('Bar showing the fractions of the indicator present as HIn (acid form) and In− (base form) at the chosen pH') });
    svg.classList.add('r31h-ind');
    var setRatio = w.readoutItem(t('[In⁻] : [HIn]')), setFrac = w.readoutItem(t('Base form In⁻')), setCol = w.readoutItem(t('Colour seen'), { text: true });
    var NS = 'http://www.w3.org/2000/svg';
    function sv(tag, a, text) { var n = document.createElementNS(NS, tag); for (var k in a) n.setAttribute(k, a[k]); if (text != null) n.textContent = text; return n; }
    function update() {
      var d = indById(ind.value), r = Math.pow(10, ph.value - d.pKa), f = r / (1 + r);
      svg.innerHTML = '';
      var x0 = 20, x1 = 340, wB = (x1 - x0);
      svg.appendChild(sv('text', { x: x0, y: 22, 'font-size': 13, fill: 'var(--ink-2)' }, t('HIn: {c}', { c: d.acid })));
      svg.appendChild(sv('text', { x: x1, y: 22, 'font-size': 13, fill: 'var(--ink-2)', 'text-anchor': 'end' }, t('In⁻: {c}', { c: d.base })));
      svg.appendChild(sv('rect', { x: x0, y: 32, width: wB * (1 - f), height: 36, fill: 'var(--line-strong)' }));
      svg.appendChild(sv('rect', { x: x0 + wB * (1 - f), y: 32, width: wB * f, height: 36, fill: 'var(--accent)' }));
      svg.appendChild(sv('rect', { x: x0, y: 32, width: wB, height: 36, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 1.5 }));
      // pH scale with the indicator range
      var Y = 110; function X(p) { return x0 + p / 14 * wB; }
      svg.appendChild(sv('rect', { x: X(d.lo), y: Y - 10, width: X(d.hi) - X(d.lo), height: 20, fill: 'var(--surface-2)', stroke: 'var(--ink-2)', 'stroke-dasharray': '4 3' }));
      svg.appendChild(sv('line', { x1: x0, y1: Y, x2: x1, y2: Y, stroke: 'var(--ink)', 'stroke-width': 1.5 }));
      for (var p = 0; p <= 14; p += 2) {
        svg.appendChild(sv('line', { x1: X(p), y1: Y - 4, x2: X(p), y2: Y + 4, stroke: 'var(--ink)' }));
        svg.appendChild(sv('text', { x: X(p), y: Y + 20, 'font-size': 12, 'text-anchor': 'middle', fill: 'var(--ink-3)', 'font-family': 'var(--font-mono)' }, String(p)));
      }
      svg.appendChild(sv('path', { d: 'M' + X(ph.value) + ' ' + (Y - 12) + ' l-6 -10 h12 z', fill: 'var(--ink)' }));
      svg.appendChild(sv('text', { x: X(d.pKa), y: Y + 36, 'font-size': 12, 'text-anchor': 'middle', fill: 'var(--ink-2)' }, t('pKa {k}', { k: d.pKa.toFixed(1) })));
      setRatio(r >= 100 || r < 0.01 ? SCI(r, 2) + ' : 1' : F(r, 2) + ' : 1');
      setFrac(F(f * 100, 3) + ' %');
      var c = ph.value < d.lo ? t('{c} (acid form, HIn, dominates)', { c: d.acid }) : ph.value > d.hi ? t('{c} (base form, In⁻, dominates)', { c: d.base })
        : t('changing: a mixture of {a} and {b}, inside the range {lo}–{hi}', { a: d.acid, b: d.base, lo: d.lo.toFixed(1), hi: d.hi.toFixed(1) });
      setCol(c);
    }
    update();
  });

  /* =======================================================================
     4. Buffer simulator
     ======================================================================= */
  S1.widgets.register('r3-1h.buffer', function (w) {
    var V0 = 100.0;   // cm3
    var SYS = {
      eth: { pKa: 4.76, acidCharge: 0 },
      amm: { pKa: 9.25, acidCharge: 1 }
    };
    var sys = w.select({ label: t('Buffer'), value: 'eth', onChange: reset, options: [
      { value: 'eth', label: t('ethanoic acid + sodium ethanoate (pKa 4.76)') }, { value: 'amm', label: t('ammonia + ammonium chloride (pKa of NH₄⁺ 9.25)') }] });
    var cAcid = w.slider({ label: t('[weak acid form] at the start'), min: 0.02, max: 0.5, step: 0.01, value: 0.1, unit: 'mol dm-3', onInput: reset });
    var cBase = w.slider({ label: t('[conjugate base form] at the start'), min: 0.02, max: 0.5, step: 0.01, value: 0.1, unit: 'mol dm-3', onInput: reset });
    var bH = w.button(t('Add 1.0 cm³ of 1.00 mol dm⁻³ HCl'), function () { act('h'); });
    var bOH = w.button(t('Add 1.0 cm³ of 1.00 mol dm⁻³ NaOH'), function () { act('oh'); });
    var bDil = w.button(t('Dilute ten times with water'), function () { act('dil'); });
    w.button(t('Start again'), reset);
    var chartBox = el('div', { class: 'r31h-chart' }); w.stage.appendChild(chartBox);
    var log = el('p', { class: 'r31h-log small' }); w.stage.appendChild(log);
    var setB = w.readoutItem(t('Buffer pH')), setW = w.readoutItem(t('Water pH')), setN = w.readoutItem(t('Amounts in the buffer')), setNote = w.readoutItem(t('What happened'), { text: true });
    var st, hist, chart = null;

    function pHbuffer(s) {
      var vol = s.vol / 1000, T = (s.nA + s.nB) / vol, Na = s.na / vol, Cl = s.cl / vol, Ka = Math.pow(10, -SYS[s.sys].pKa), q = SYS[s.sys].acidCharge;
      var h = solveH(function (h) {
        var fracAcid = h / (h + Ka);
        var pos = q ? T * fracAcid : 0, neg = q ? 0 : T * (1 - fracAcid);
        return h + Na + pos - KW / h - Cl - neg;
      });
      return -log10(h);
    }
    function pHwater(s) {
      var vol = s.vol / 1000, d = (s.wNa - s.wCl) / vol;   // net strong base
      var h = d >= 0 ? KW / ((d + Math.sqrt(d * d + 4 * KW)) / 2) : (-d + Math.sqrt(d * d + 4 * KW)) / 2;
      return -log10(h);
    }
    function reset() {
      var k = sys.value, nHA = cAcid.value * V0 / 1000, nA = cBase.value * V0 / 1000;
      // nA: acid form (HA or NH4+); nB: base form (A- or NH3). Spectator ions from the salt.
      st = { sys: k, vol: V0, nA: nHA, nB: nA, na: k === 'eth' ? nA : 0, cl: k === 'amm' ? nHA : 0, wNa: 0, wCl: 0, step: 0 };
      hist = [[0, pHbuffer(st), pHwater(st)]];
      show(t('Start: 100 cm³ of buffer and 100 cm³ of pure water.'));
    }
    function act(kind) {
      var n = 0.0010;   // 1.0 cm3 of 1.00 mol dm-3
      var note;
      if (kind === 'dil') {
        if (st.vol >= 10000) { show(t('The volume is already 10 dm³. Start again to dilute further.')); return; }
        st.vol *= 10; note = t('Diluted: the volume is now {v} cm³. Both forms are diluted by the same factor, so their ratio is unchanged.', { v: String(st.vol) });
      } else if (kind === 'h') {
        st.vol += 1; st.wCl += n; st.cl += n;
        var used = Math.min(n, st.nB); st.nB -= used; st.nA += used;
        note = used < n ? t('Added H⁺ used up all of the base form. The buffer has been overwhelmed, so the pH falls sharply.') : t('Added H⁺ reacts with the base form: it becomes the acid form, so the ratio changes only a little.');
      } else {
        st.vol += 1; st.wNa += n; st.na += n;
        var used2 = Math.min(n, st.nA); st.nA -= used2; st.nB += used2;
        note = used2 < n ? t('Added OH⁻ used up all of the acid form. The buffer has been overwhelmed, so the pH rises sharply.') : t('Added OH⁻ reacts with the acid form: it becomes the base form, so the ratio changes only a little.');
      }
      st.step++;
      hist.push([st.step, pHbuffer(st), pHwater(st)]);
      show(note);
    }
    function show(note) {
      var last = hist[hist.length - 1];
      setB(P(last[1])); setW(P(last[2]));
      var A = sys.value === 'eth' ? ['CH<sub>3</sub>COOH', 'CH<sub>3</sub>COO<sup>−</sup>'] : ['NH<sub>4</sub><sup>+</sup>', 'NH<sub>3</sub>'];
      setN(A[0] + ' ' + F(st.nA * 1000, 3) + ' mmol, ' + A[1] + ' ' + F(st.nB * 1000, 3) + ' mmol');
      setNote(note);
      log.innerHTML = t('Henderson–Hasselbalch estimate: pH = pKa + log(n(base form) ÷ n(acid form)) = {p}', {
        p: st.nA > 1e-9 && st.nB > 1e-9 ? P(SYS[sys.value].pKa + log10(st.nB / st.nA)) : t('not valid, one form is used up') });
      bDil.disabled = st.vol >= 10000;
      var spec = {
        label: t('Line chart of pH after each action, for the buffer and for pure water'), height: 240,
        x: { label: 'Action number', min: 0, max: Math.max(5, hist.length - 1), step: 1 },
        y: { label: 'pH', min: 0, max: 14, step: 2 },
        series: [
          { type: 'line', points: true, color: '--accent', name: 'buffer', data: hist.map(function (h) { return [h[0], h[1]]; }) },
          { type: 'line', points: true, color: '--ink-2', name: 'pure water', data: hist.map(function (h) { return [h[0], h[2]]; }) }
        ]
      };
      if (chart && document.documentElement.contains(chart.canvas)) chart.update(spec); else chart = S1.chart.plot(chartBox, spec);
    }
    reset();
  });
})();
