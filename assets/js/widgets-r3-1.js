/* ==========================================================================
   Widgets for Reactivity 3.1 — Proton transfer reactions (SL and HL core).
   r3-1.conjugate   conjugate pair finder: label acid, base, conjugate acid, conjugate base
   r3-1.phscale     pH ↔ [H+] ↔ [OH−] on a log scale, with a linear comparison of two solutions
   r3-1.strength    strong vs weak acid (or base) at equal concentration: particles, pH, conductivity, rate
   r3-1.titration   strong acid–strong base titration curve with a burette slider

   Data. Kw = 1.00 × 10^−14 at 298 K is S1.chem.constants.Kw (data booklet).
   The weak acid and weak base in r3-1.strength are modelled with K = 1.8 × 10^−5
   (ethanoic acid and ammonia, standard literature values). This model value is not
   shown to students: SL work on weak acids is qualitative. The "typical pH" values
   of everyday solutions in r3-1.phscale are rounded, typical values and are labelled so.
   Every user-visible English string goes through t("…", {vars}).
   ========================================================================== */
(function () {
  'use strict';
  var S1 = window.S1, chem = S1.chem, el = S1.util.el;
  var t = S1.t || function (s, v) { return v ? s.replace(/\{(\w+)\}/g, function (_, k) { return v[k]; }) : s; };
  var KW = chem.constants.Kw;
  var MINUS = '−';
  var MOLDM = 'mol dm<sup>−3</sup>';

  function log10(x) { return Math.log(x) / Math.LN10; }
  function pHtext(p) { return chem.fixed(p, 2); }
  /** Concentration in scientific notation, 3 s.f. */
  function conc(x) { return chem.sci(x, 3) + ' ' + MOLDM; }
  /** Plain-text power of ten for canvas labels: 10^-7 → "10⁻⁷". */
  function supText(s) {
    var map = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻', '.': '·' };
    return String(s).split('').map(function (c) { return map[c] || c; }).join('');
  }

  /* =======================================================================
     1. Conjugate pair finder
     ======================================================================= */
  S1.widgets.register('r3-1.conjugate', function (w) {
    var ROLE = {
      acid: t('acid'), base: t('base'), ca: t('conjugate acid'), cb: t('conjugate base')
    };
    // sp: four species, left to right; roles: the correct role of each one.
    var RX = [
      { sp: ['HCl', 'H2O', 'Cl-', 'H3O+'], arrow: '->', roles: ['acid', 'base', 'cb', 'ca'],
        name: t('hydrogen chloride + water'), note: t('HCl is a strong acid, so the arrow is one way. Water accepts the proton on a lone pair of its oxygen atom.') },
      { sp: ['NH3', 'H2O', 'NH4+', 'OH-'], arrow: '<=>', roles: ['base', 'acid', 'ca', 'cb'],
        name: t('ammonia + water'), note: t('Here water is the acid. The base comes first in this equation, so do not label by position.') },
      { sp: ['CH3COOH', 'H2O', 'CH3COO-', 'H3O+'], arrow: '<=>', roles: ['acid', 'base', 'cb', 'ca'],
        name: t('ethanoic acid + water'), note: t('Only the H of the –COOH group is donated. The three H atoms on the carbon stay put.') },
      { sp: ['HCO3-', 'OH-', 'CO3^2-', 'H2O'], arrow: '<=>', roles: ['acid', 'base', 'cb', 'ca'],
        name: t('hydrogencarbonate + hydroxide'), note: t('Hydrogencarbonate acts as an acid here. Compare the next reaction, where it acts as a base: it is amphiprotic.') },
      { sp: ['HCO3-', 'H3O+', 'H2CO3', 'H2O'], arrow: '<=>', roles: ['base', 'acid', 'ca', 'cb'],
        name: t('hydrogencarbonate + hydronium'), note: t('Hydrogencarbonate acts as a base here: it accepts a proton and becomes carbonic acid.') },
      { sp: ['H2PO4-', 'NH3', 'HPO4^2-', 'NH4+'], arrow: '<=>', roles: ['acid', 'base', 'cb', 'ca'],
        name: t('dihydrogenphosphate + ammonia'), note: t('No water is involved: a proton passes straight from one species to the other. When an ion loses H+, its charge becomes one more negative.') },
      { sp: ['CH3NH2', 'H2O', 'CH3NH3+', 'OH-'], arrow: '<=>', roles: ['base', 'acid', 'ca', 'cb'],
        name: t('methylamine + water'), note: t('Like ammonia, the amine accepts a proton on the lone pair of its nitrogen atom.') },
      { sp: ['HSO4-', 'CO3^2-', 'SO4^2-', 'HCO3-'], arrow: '<=>', roles: ['acid', 'base', 'cb', 'ca'],
        name: t('hydrogensulfate + carbonate'), note: t('Check the charges: {a} loses H<sup>+</sup> and becomes {b}; {c} gains H<sup>+</sup> and becomes {d}.', { a: chem.formula('HSO4-'), b: chem.formula('SO4^2-'), c: chem.formula('CO3^2-'), d: chem.formula('HCO3-') }) },
      { sp: ['HNO3', 'H2SO4', 'H2NO3+', 'HSO4-'], arrow: '<=>', roles: ['base', 'acid', 'ca', 'cb'],
        name: t('nitric acid + sulfuric acid'), note: t('A surprise: nitric acid is the base here. Sulfuric acid is the stronger acid and pushes a proton onto {f}. A species is an acid or a base only in a given reaction.', { f: chem.formula('HNO3') }) }
    ];
    var rxSel = w.select({ label: t('Reaction'), options: RX.map(function (r, i) { return { value: i, label: r.name }; }), value: 0, onChange: function () { reset(); } });
    void rxSel;

    var roleBar = el('div', { class: 'r31-roles', role: 'group', 'aria-label': t('Choose a label') });
    var eqBox = el('div', { class: 'r31-eq', 'data-i18n': 'off' });
    var fb = el('div', { class: 'r31-fb' });
    var note = el('p', { class: 'r31-note' });
    var stepHint = el('p', { class: 'r31-note', html: t('1. Choose a label. 2. Tap the species it belongs to. Tap again to remove it.') });
    w.stage.appendChild(stepHint);
    w.stage.appendChild(roleBar);
    w.stage.appendChild(eqBox);
    var actions = el('div', { class: 'r31-steps' });
    w.stage.appendChild(actions);
    w.stage.appendChild(fb);
    w.stage.appendChild(note);

    var setPlaced = w.readoutItem(t('Labels placed'));
    var setResult = w.readoutItem(t('Result'), { text: true });

    var current = 'acid', labels = [null, null, null, null], checked = false, roleBtns = {}, spBtns = [], tags = [];
    Object.keys(ROLE).forEach(function (k) {
      var b = el('button', { class: 'btn btn--small', type: 'button', 'aria-pressed': String(k === current), html: ROLE[k] });
      b.addEventListener('click', function () { current = k; Object.keys(roleBtns).forEach(function (j) { roleBtns[j].setAttribute('aria-pressed', String(j === k)); }); });
      roleBtns[k] = b; roleBar.appendChild(b);
    });
    var checkBtn = el('button', { class: 'btn btn--small btn--primary', type: 'button', html: t('Check my labels') });
    var showBtn = el('button', { class: 'btn btn--small', type: 'button', html: t('Show the answer') });
    var resetBtn = el('button', { class: 'btn btn--small btn--quiet', type: 'button', html: t('Clear') });
    actions.appendChild(checkBtn); actions.appendChild(showBtn); actions.appendChild(resetBtn);
    checkBtn.addEventListener('click', function () { check(false); });
    showBtn.addEventListener('click', function () { check(true); });
    resetBtn.addEventListener('click', function () { reset(); });

    function rx() { return RX[Number(rxSel.value)]; }
    function build() {
      var r = rx();
      eqBox.innerHTML = ''; spBtns = []; tags = [];
      r.sp.forEach(function (f, i) {
        if (i === 1 || i === 3) eqBox.appendChild(el('span', { class: 'r31-opr', 'aria-hidden': 'true', text: '+' }));
        if (i === 2) eqBox.appendChild(el('span', { class: 'r31-opr', 'aria-hidden': 'true', text: r.arrow === '->' ? '→' : '⇌' }));
        var btn = el('button', { class: 'r31-sp__btn', type: 'button', 'aria-pressed': 'false', html: chem.formula(f) });
        var tag = el('span', { class: 'r31-sp__tag', 'aria-live': 'polite' });
        btn.addEventListener('click', function () { tap(i); });
        spBtns.push(btn); tags.push(tag);
        eqBox.appendChild(el('div', { class: 'r31-sp' }, [btn, tag]));
      });
      paint();
    }
    function tap(i) {
      if (checked) { checked = false; fb.innerHTML = ''; note.innerHTML = ''; }
      if (labels[i] === current) labels[i] = null;
      else {
        // One species per label: move the label if it was used elsewhere.
        labels = labels.map(function (l) { return l === current ? null : l; });
        labels[i] = current;
      }
      paint();
    }
    function paint(results) {
      var r = rx();
      labels.forEach(function (l, i) {
        var plainF = chem.formula(r.sp[i]).replace(/<[^>]+>/g, '');
        spBtns[i].setAttribute('aria-pressed', String(!!l));
        spBtns[i].setAttribute('aria-label', l ? t('{f}, labelled {role}', { f: plainF, role: ROLE[l] }) : t('{f}, no label yet', { f: plainF }));
        var txt = l ? ROLE[l] : '';
        if (results) txt += results[i] ? ' ' + t('(right)') : ' ' + t('(not right)');
        tags[i].innerHTML = txt;
        if (results) tags[i].setAttribute('data-state', results[i] ? 'ok' : 'bad'); else tags[i].removeAttribute('data-state');
      });
      setPlaced(labels.filter(Boolean).length + ' / 4');
      if (!results) setResult(t('Label all four species, then check.'));
    }
    function pairsHtml() {
      var r = rx(), F = function (k) { return chem.formula(r.sp[r.roles.indexOf(k)]); };
      return '<p>' + t('Pair 1: {a} (acid) and {b} (its conjugate base). They differ by one H<sup>+</sup>.', { a: '<span class="chem">' + F('acid') + '</span>', b: '<span class="chem">' + F('cb') + '</span>' }) + '</p>' +
        '<p>' + t('Pair 2: {a} (conjugate acid) and {b} (the base it came from). They differ by one H<sup>+</sup>.', { a: '<span class="chem">' + F('ca') + '</span>', b: '<span class="chem">' + F('base') + '</span>' }) + '</p>';
    }
    function check(reveal) {
      var r = rx();
      if (reveal) labels = r.roles.slice();
      if (!reveal && labels.filter(Boolean).length < 4) { setResult(t('Place all four labels first.')); return; }
      var res = labels.map(function (l, i) { return l === r.roles[i]; });
      var right = res.filter(Boolean).length;
      checked = true;
      paint(res);
      if (right === 4) {
        fb.className = 'r31-fb feedback feedback--right';
        fb.innerHTML = '<span class="feedback__label">' + (reveal ? t('Answer') : t('All four are right.')) + '</span>' + pairsHtml();
        setResult(reveal ? t('Answer shown.') : t('4 out of 4 right.'));
        note.innerHTML = r.note;
      } else {
        fb.className = 'r31-fb feedback feedback--wrong';
        fb.innerHTML = '<span class="feedback__label">' + t('{n} out of 4 right.', { n: right }) + '</span><p>' +
          t('Follow the proton. The species that loses H<sup>+</sup> on the left is the acid; what it becomes on the right is its conjugate base. The species that gains H<sup>+</sup> is the base; what it becomes is its conjugate acid.') + '</p>';
        setResult(t('{n} out of 4 right. Change the labels marked “not right” and check again.', { n: right }));
        note.innerHTML = '';
      }
    }
    function reset() { labels = [null, null, null, null]; checked = false; fb.className = 'r31-fb'; fb.innerHTML = ''; note.innerHTML = ''; build(); }
    reset();
  });

  /* =======================================================================
     2. pH ↔ [H+] ↔ [OH−]
     ======================================================================= */
  S1.widgets.register('r3-1.phscale', function (w) {
    var TYPICAL = [
      { v: '', label: t('Choose…') },
      { v: '1.5', label: t('stomach acid (about 1.5)') },
      { v: '2.4', label: t('lemon juice (about 2.4)') },
      { v: '2.9', label: t('vinegar (about 2.9)') },
      { v: '5.0', label: t('black coffee (about 5.0)') },
      { v: '7.00', label: t('pure water at 298 K (7.00)') },
      { v: '7.4', label: t('blood (about 7.4)') },
      { v: '8.1', label: t('seawater (about 8.1)') },
      { v: '11.6', label: t('household ammonia (about 11.6)') },
      { v: '12.5', label: t('bleach (about 12.5)') }
    ];
    var start = Number(w.options.start) || 3;
    var A = w.slider({ label: t('pH of solution A'), min: 0, max: 14, step: 0.01, value: start, onInput: function () { typ.set(''); update(); } });
    var B = w.slider({ label: t('Compare with solution B, pH'), min: 0, max: 14, step: 0.01, value: Math.min(14, start + 1), onInput: update });
    w.button(t('A: −1 pH'), function () { A.set(Math.round((A.value - 1) * 100) / 100); });
    w.button(t('A: +1 pH'), function () { A.set(Math.round((A.value + 1) * 100) / 100); });
    var typ = w.select({ label: t('Typical solution for A'), options: TYPICAL.map(function (o) { return { value: o.v, label: o.label }; }), value: '', onChange: function (v) { if (v !== '') { A.set(Number(v), true); update(); } } });

    var cv = w.canvas({ height: function (wd) { return wd < 480 ? 250 : 230; }, label: t('A pH scale from 0 to 14 with markers for solutions A and B, and two bars drawn to a linear scale comparing their hydrogen ion concentrations') });
    var setPH = w.readoutItem(t('pH of A'));
    var setH = w.readoutItem(t('[H+] in A'));
    var setOH = w.readoutItem(t('[OH−] in A'));
    var setKw = w.readoutItem(t('[H+] × [OH−]'));
    var setKind = w.readoutItem(t('A is'), { text: true });
    var setRatio = w.readoutItem(t('Compared with B'), { text: true });

    cv.draw(function (ctx, W, H) {
      var ink = w.color('--ink'), ink2 = w.color('--ink-2'), ink3 = w.color('--ink-3'), line = w.color('--line-strong'), acc = w.color('--accent'), s2 = w.color('--surface-2');
      var body = w.color('--font-body') || 'sans-serif', mono = w.color('--font-mono') || 'monospace';
      var x0 = 18, x1 = W - 18, y = 44, bh = 16;
      function X(p) { return x0 + p / 14 * (x1 - x0); }
      // band
      ctx.fillStyle = s2; ctx.fillRect(x0, y, x1 - x0, bh);
      ctx.strokeStyle = line; ctx.lineWidth = 1; ctx.strokeRect(x0 + 0.5, y + 0.5, x1 - x0 - 1, bh - 1);
      ctx.font = '11px ' + mono; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      for (var p = 0; p <= 14; p++) {
        var xx = Math.round(X(p)) + 0.5;
        ctx.strokeStyle = p === 7 ? ink : line; ctx.lineWidth = p === 7 ? 2 : 1;
        ctx.beginPath(); ctx.moveTo(xx, y); ctx.lineTo(xx, y + bh); ctx.stroke();
        if (W >= 420 || p % 2 === 0 || p === 7) { ctx.fillStyle = ink3; ctx.fillText(String(p), xx, y + bh + 4); }
      }
      ctx.font = '12px ' + body; ctx.fillStyle = ink2; ctx.textBaseline = 'top';
      ctx.textAlign = 'left'; ctx.fillText(t('acidic'), x0, y + bh + 20);
      ctx.textAlign = 'center'; ctx.fillText(t('neutral'), X(7), y + bh + 20);
      ctx.textAlign = 'right'; ctx.fillText(t('alkaline'), x1, y + bh + 20);
      // markers
      function marker(pv, label, filled) {
        var mx = X(pv);
        ctx.beginPath(); ctx.moveTo(mx, y - 2); ctx.lineTo(mx - 7, y - 14); ctx.lineTo(mx + 7, y - 14); ctx.closePath();
        if (filled) { ctx.fillStyle = acc; ctx.fill(); } else { ctx.fillStyle = w.color('--surface'); ctx.fill(); ctx.strokeStyle = ink2; ctx.lineWidth = 1.5; ctx.stroke(); }
        ctx.font = 'bold 12px ' + body; ctx.fillStyle = filled ? acc : ink2; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
        ctx.fillText(label, Math.max(x0 + 6, Math.min(x1 - 6, mx)), y - 16);
      }
      marker(B.value, 'B', false);
      marker(A.value, 'A', true);
      // linear comparison bars
      var hA = Math.pow(10, -A.value), hB = Math.pow(10, -B.value), big = Math.max(hA, hB);
      var by = y + bh + 64, barH = 18, gap = W < 480 ? 50 : 46;
      ctx.font = '12px ' + body; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom'; ctx.fillStyle = ink;
      ctx.fillText(t('[H⁺] drawn to a linear scale (longest bar = full width)'), x0, by - 6);
      [[hA, 'A', true], [hB, 'B', false]].forEach(function (row, i) {
        var yy = by + 8 + i * gap, len = (x1 - x0) * row[0] / big, tiny = len < 2;
        ctx.fillStyle = s2; ctx.fillRect(x0, yy, x1 - x0, barH);
        if (row[2]) { ctx.fillStyle = acc; ctx.fillRect(x0, yy, Math.max(1.5, len), barH); }
        else { ctx.fillStyle = ink2; ctx.fillRect(x0, yy, Math.max(1.5, len), barH); }
        ctx.fillStyle = ink2; ctx.font = '12px ' + mono; ctx.textBaseline = 'top'; ctx.textAlign = 'left';
        var mant = chem.toSig(row[0] / Math.pow(10, Math.floor(log10(row[0]) + 1e-9)), 2), ex = Math.floor(log10(row[0]) + 1e-9);
        var txt = row[1] + ': [H⁺] = ' + mant + ' × 10' + supText(ex);
        ctx.fillText(txt, x0, yy + barH + 4);
        if (tiny) { ctx.fillStyle = ink3; ctx.font = '11px ' + body; ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; ctx.fillText(t('too small to see'), x1 - 4, yy + barH / 2); }
      });
    });

    function update() {
      var p = A.value, h = Math.pow(10, -p), oh = KW / h, pb = B.value;
      setPH(pHtext(p));
      setH(conc(h));
      setOH(conc(oh));
      setKw('1.00 × 10<sup>−14</sup>');
      setKind(Math.abs(p - 7) < 0.005 ? t('neutral: [H<sup>+</sup>] = [OH<sup>−</sup>]') : p < 7 ? t('acidic: [H<sup>+</sup>] &gt; [OH<sup>−</sup>]') : t('alkaline: [OH<sup>−</sup>] &gt; [H<sup>+</sup>]'));
      var d = pb - p, factor = Math.pow(10, Math.abs(d));
      var fTxt = factor >= 1e4 ? chem.sci(factor, 2) : chem.fmt(factor, factor < 10 ? 2 : 3);
      if (Math.abs(d) < 0.005) setRatio(t('A and B have the same [H<sup>+</sup>].'));
      else if (d > 0) setRatio(t('A is {d} pH units lower, so its [H<sup>+</sup>] is 10<sup>{d}</sup> = {f} times that of B.', { d: chem.fixed(Math.abs(d), 2), f: fTxt }));
      else setRatio(t('A is {d} pH units higher, so its [H<sup>+</sup>] is 10<sup>{d}</sup> = {f} times smaller than that of B.', { d: chem.fixed(Math.abs(d), 2), f: fTxt }));
      cv.draw();
    }
    update();
  });

  /* =======================================================================
     3. Strong vs weak at the same concentration
     ======================================================================= */
  S1.widgets.register('r3-1.strength', function (w) {
    var K_WEAK = 1.8e-5;   // model value for ethanoic acid (Ka) and ammonia (Kb); not shown
    var PAIRS = {
      acid: { strong: 'HCl', weak: 'CH3COOH', strongName: t('hydrochloric acid'), weakName: t('ethanoic acid') },
      base: { strong: 'NaOH', weak: 'NH3', strongName: t('sodium hydroxide'), weakName: t('ammonia') }
    };
    var kind = w.select({ label: t('Compare'), options: [{ value: 'acid', label: t('two acids') }, { value: 'base', label: t('two bases') }], value: w.options.start === 'base' ? 'base' : 'acid', onChange: update });
    var c = w.slider({ label: t('Concentration of each'), min: 0.01, max: 1, step: 0.01, value: 0.1, unit: 'mol dm-3', onInput: update });
    var cv = w.canvas({ height: function (wd) { return wd < 480 ? 270 : 250; }, label: t('Two beakers of the same concentration. The strong one is shown fully ionized; the weak one is shown mostly as un-ionized molecules with only a few ions.') });
    var legend = el('ul', { class: 'r31-legend' }); w.stage.appendChild(legend);
    var setPHs = w.readoutItem(t('pH, strong'));
    var setPHw = w.readoutItem(t('pH, weak'));
    var setIon = w.readoutItem(t('Ionized, weak'));
    var setCond = w.readoutItem(t('Conductivity, weak vs strong'));
    var setExtra = w.readoutItem(t('Also'), { text: true });

    // Fixed jittered slots (deterministic, so the picture is steady between redraws)
    var SLOTS = [], seed = 7;
    function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    for (var r = 0; r < 4; r++) for (var q = 0; q < 6; q++) SLOTS.push({ c: q, r: r, jx: rnd() - 0.5, jy: rnd() - 0.5 });
    var order = SLOTS.map(function (s, i) { return i; }).sort(function (a, b) { return ((a * 7919) % 24) - ((b * 7919) % 24); });

    var state = {};
    function compute() {
      var cc = c.value, x = (-K_WEAK + Math.sqrt(K_WEAK * K_WEAK + 4 * K_WEAK * cc)) / 2, isAcid = kind.value === 'acid';
      state = { c: cc, x: x, frac: x / cc, isAcid: isAcid,
        pHs: isAcid ? -log10(cc) : 14 + log10(cc), pHw: isAcid ? -log10(x) : 14 + log10(x) };
    }

    cv.draw(function (ctx, W, H) {
      var ink = w.color('--ink'), ink2 = w.color('--ink-2'), ink3 = w.color('--ink-3'), line = w.color('--line-strong'), acc = w.color('--accent'), surf = w.color('--surface'), soft = w.color('--accent-soft');
      var body = w.color('--font-body') || 'sans-serif', mono = w.color('--font-mono') || 'monospace';
      var p = PAIRS[kind.value], gap = 16, bw = (W - gap * 3) / 2, top = 34, bh = H - top - 46;
      var N = 12;
      [['strong', 1], ['weak', state.frac]].forEach(function (col, k) {
        var bx = gap + k * (bw + gap);
        // title
        ctx.fillStyle = ink; ctx.font = 'bold 13px ' + body; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
        ctx.fillText(col[0] === 'strong' ? t('strong: {name}', { name: p.strongName }) : t('weak: {name}', { name: p.weakName }), bx + bw / 2, top - 8);
        // beaker
        ctx.fillStyle = soft; ctx.globalAlpha = 0.45; ctx.fillRect(bx + 2, top + 14, bw - 4, bh - 16); ctx.globalAlpha = 1;
        ctx.strokeStyle = ink2; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(bx, top); ctx.lineTo(bx, top + bh); ctx.lineTo(bx + bw, top + bh); ctx.lineTo(bx + bw, top); ctx.stroke();
        // particles
        var ionized = col[0] === 'strong' ? N : Math.max(1, Math.round(N * col[1]));
        var items = [];
        for (var i = 0; i < N; i++) {
          if (i < ionized) { items.push('pos'); items.push('neg'); } else items.push('mol');
        }
        var cw = (bw - 12) / 6, ch = (bh - 26) / 4, rad = Math.max(6, Math.min(12, cw * 0.32));
        items.forEach(function (it, j) {
          var jit = it === 'mol' ? 0.12 : 0.3, s = SLOTS[order[j % 24]], cx = bx + 6 + (s.c + 0.5) * cw + s.jx * cw * jit, cy = top + 20 + (s.r + 0.5) * ch + s.jy * ch * 0.3;
          var filledIsPos = state.isAcid;   // acids: H3O+ filled; bases: OH− filled
          if (it === 'mol') {
            ctx.fillStyle = surf; ctx.strokeStyle = ink2; ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.arc(cx - rad * 0.55, cy, rad * 0.75, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.arc(cx + rad * 0.55, cy, rad * 0.75, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          } else {
            var filled = (it === 'pos') === filledIsPos;
            ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2);
            if (filled) { ctx.fillStyle = acc; ctx.fill(); } else { ctx.fillStyle = surf; ctx.fill(); ctx.strokeStyle = ink; ctx.lineWidth = 1.5; ctx.stroke(); }
            ctx.fillStyle = filled ? w.color('--on-accent') : ink; ctx.font = 'bold ' + Math.round(rad * 1.3) + 'px ' + mono; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText(it === 'pos' ? '+' : MINUS, cx, cy + 0.5);
          }
        });
        // caption under beaker
        ctx.fillStyle = ink2; ctx.font = '12px ' + body; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
        var cap = col[0] === 'strong' ? t('all ionized') : t('about 1 in {n} ionized', { n: Math.round(1 / col[1]) });
        ctx.fillText(cap, bx + bw / 2, top + bh + 6);
        if (col[0] === 'weak') { ctx.fillStyle = ink3; ctx.font = '11px ' + body; ctx.fillText(t('(at least one pair is drawn)'), bx + bw / 2, top + bh + 22); }
        void line;
      });
    });

    function update() {
      compute();
      var s = state, p = PAIRS[kind.value];
      setPHs(pHtext(s.pHs));
      setPHw(t('about {p}', { p: chem.fixed(s.pHw, 1) }));
      setIon(chem.fmt(s.frac * 100, 2) + ' %');
      setCond(t('about {n} times lower', { n: chem.fmt(1 / s.frac, 2) }));
      if (s.isAcid) setExtra(t('Rate with magnesium: faster for HCl (higher [H<sup>+</sup>]). Total volume of hydrogen with excess magnesium: the same, because the amounts of acid are equal.'));
      else setExtra(t('Volume of acid needed to neutralize equal volumes: the same, because the amounts of base are equal.'));
      legend.innerHTML = '';
      var items = s.isAcid
        ? [t('filled circle with + : H<sub>3</sub>O<sup>+</sup> ion'), t('open circle with − : anion ({a} or {b})', { a: '<span class="chem">Cl<sup>−</sup></span>', b: '<span class="chem">CH<sub>3</sub>COO<sup>−</sup></span>' }), t('double circle: un-ionized {f} molecule', { f: '<span class="chem">CH<sub>3</sub>COOH</span>' })]
        : [t('filled circle with − : OH<sup>−</sup> ion'), t('open circle with + : cation ({a} or {b})', { a: '<span class="chem">Na<sup>+</sup></span>', b: '<span class="chem">NH<sub>4</sub><sup>+</sup></span>' }), t('double circle: un-ionized {f} molecule', { f: '<span class="chem">NH<sub>3</sub></span>' })];
      items.forEach(function (h) { legend.appendChild(el('li', { html: h })); });
      void p;
      cv.draw();
    }
    update();
  });

  /* =======================================================================
     4. Strong acid–strong base titration curve
     ======================================================================= */
  S1.widgets.register('r3-1.titration', function (w) {
    var VFLASK = 25.00, VMAX = 50.00;
    var mode = w.select({ label: t('Set-up'), options: [{ value: 'a', label: t('base added to acid') }, { value: 'b', label: t('acid added to base') }], value: 'a', onChange: changed });
    var cFlask = w.select({ label: t('Flask: 25.00 cm³ of concentration'), options: ['0.100', '0.0500', '0.0100'].map(function (v) { return { value: v, label: v + ' mol dm⁻³' }; }), value: '0.100', onChange: changed });
    var cBur = w.select({ label: t('Burette concentration'), options: ['0.100', '0.200', '0.0800'].map(function (v) { return { value: v, label: v + ' mol dm⁻³' }; }), value: '0.100', onChange: changed });
    var vol = w.slider({ label: t('Volume added from the burette'), min: 0, max: VMAX, step: 0.05, value: 0, unit: 'cm3', onInput: update });
    var showAll = false;
    var allBtn = w.button(t('Show the whole curve'), function () { showAll = !showAll; allBtn.setAttribute('aria-pressed', String(showAll)); update(); });
    allBtn.setAttribute('aria-pressed', 'false');
    w.button(t('Go to the equivalence point'), function () { vol.set(Math.round(veq() / 0.05) * 0.05); });

    var cv = w.canvas({ height: function (wd) { return wd < 480 ? 280 : 300; }, label: t('pH curve: pH from 0 to 14 against volume added from 0 to 50 cubic centimetres, with the current point and the equivalence point marked') });
    var work = el('div', { class: 'r31-work' }); w.stage.appendChild(work);
    var setV = w.readoutItem(t('Volume added'));
    var setEx = w.readoutItem(t('In excess'));
    var setPH = w.readoutItem(t('pH'));
    var setStage = w.readoutItem(t('Stage'), { text: true });

    function names() { return mode.value === 'a' ? { flask: t('acid'), bur: t('base') } : { flask: t('base'), bur: t('acid') }; }
    function veq() { return Number(cFlask.value) * VFLASK / Number(cBur.value); }
    /** Exact pH for a strong acid + strong base mixture (includes water's own ions, so it is smooth through the equivalence point). */
    function pHat(v) {
      var nFlask = Number(cFlask.value) * VFLASK / 1000, nBur = Number(cBur.value) * v / 1000, V = (VFLASK + v) / 1000;
      var nH = mode.value === 'a' ? nFlask : nBur, nOH = mode.value === 'a' ? nBur : nFlask;
      var d = (nH - nOH) / V, h = (d + Math.sqrt(d * d + 4 * KW)) / 2;
      return -log10(h);
    }

    cv.draw(function (ctx, W, H) {
      var ink = w.color('--ink'), ink2 = w.color('--ink-2'), ink3 = w.color('--ink-3'), grid = w.color('--line'), line = w.color('--line-strong'), acc = w.color('--accent'), surf = w.color('--surface');
      var body = w.color('--font-body') || 'sans-serif', mono = w.color('--font-mono') || 'monospace';
      var m = { l: 46, r: 14, t: 14, b: 44 }, pw = W - m.l - m.r, ph = H - m.t - m.b;
      function X(v) { return m.l + v / VMAX * pw; }
      function Y(p) { return m.t + (1 - p / 14) * ph; }
      ctx.font = '11px ' + mono; ctx.lineWidth = 1;
      for (var p = 0; p <= 14; p += 2) {
        var yy = Math.round(Y(p)) + 0.5;
        ctx.strokeStyle = grid; ctx.beginPath(); ctx.moveTo(m.l, yy); ctx.lineTo(W - m.r, yy); ctx.stroke();
        ctx.fillStyle = ink3; ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; ctx.fillText(String(p), m.l - 6, yy);
      }
      var step = W < 480 ? 10 : 5;
      for (var v = 0; v <= VMAX; v += step) {
        var xx = Math.round(X(v)) + 0.5;
        ctx.strokeStyle = ink3; ctx.beginPath(); ctx.moveTo(xx, m.t + ph); ctx.lineTo(xx, m.t + ph + 4); ctx.stroke();
        ctx.fillStyle = ink3; ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillText(String(v), xx, m.t + ph + 6);
      }
      ctx.strokeStyle = ink; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(m.l + 0.5, m.t); ctx.lineTo(m.l + 0.5, m.t + ph + 0.5); ctx.lineTo(W - m.r, m.t + ph + 0.5); ctx.stroke();
      ctx.fillStyle = ink2; ctx.font = '12px ' + body; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
      ctx.fillText(t('volume of {x} added / cm³', { x: names().bur }), m.l + pw / 2, H - 2);
      ctx.save(); ctx.translate(12, m.t + ph / 2); ctx.rotate(-Math.PI / 2); ctx.textBaseline = 'middle'; ctx.fillText('pH', 0, 0); ctx.restore();

      var ve = veq(), cur = vol.value;
      function tag(lines2, x, y, align) {
        ctx.font = '12px ' + body; ctx.textBaseline = 'middle';
        var tw = Math.max.apply(null, lines2.map(function (s2) { return ctx.measureText(s2).width; })) + 8, th = lines2.length * 15 + 4;
        var left = align === 'right' ? x - tw : x;
        left = Math.max(m.l + 2, Math.min(W - m.r - tw, left));
        var topY = Math.max(m.t, Math.min(m.t + ph - th, y - th / 2));
        ctx.globalAlpha = 0.9; ctx.fillStyle = surf; ctx.fillRect(left, topY, tw, th); ctx.globalAlpha = 1;
        ctx.fillStyle = ink; ctx.textAlign = 'left';
        lines2.forEach(function (s2, i) { ctx.fillText(s2, left + 4, topY + 9 + i * 15); });
      }
      // equivalence guides
      if (showAll || cur >= ve - 0.001) {
        ctx.setLineDash([4, 4]); ctx.strokeStyle = ink2; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(X(ve), m.t + ph); ctx.lineTo(X(ve), Y(7)); ctx.lineTo(m.l, Y(7)); ctx.stroke(); ctx.setLineDash([]);
        var eqLines = [t('equivalence point'), t('{v} cm³, pH 7.00', { v: chem.fixed(ve, 2) })];
        var roomRight = W - m.r - X(ve) > 150;
        tag(eqLines, roomRight ? X(ve) + 8 : X(ve) - 8, Y(7) + (mode.value === 'a' ? 26 : -26), roomRight ? 'left' : 'right');
      }
      // full curve (dashed) when asked
      function path(v0, v1) { ctx.beginPath(); for (var v2 = v0, first = true; v2 <= v1 + 1e-9; v2 += 0.02) { var yv = Y(pHat(v2)); if (first) { ctx.moveTo(X(v2), yv); first = false; } else ctx.lineTo(X(v2), yv); } }
      if (showAll) { ctx.setLineDash([5, 4]); ctx.strokeStyle = line; ctx.lineWidth = 2; path(0, VMAX); ctx.stroke(); ctx.setLineDash([]); }
      if (cur > 0) { ctx.strokeStyle = acc; ctx.lineWidth = 2.5; ctx.lineJoin = 'round'; path(0, cur); ctx.lineTo(X(cur), Y(pHat(cur))); ctx.stroke(); }
      // start label
      var p0 = pHat(0);
      tag([t('start: pH {p}', { p: pHtext(p0) })], m.l + 8, Y(p0) + (mode.value === 'a' ? -20 : 20), 'left');
      // current point
      var pc = pHat(cur);
      ctx.beginPath(); ctx.arc(X(cur), Y(pc), 5.5, 0, Math.PI * 2); ctx.fillStyle = acc; ctx.fill(); ctx.strokeStyle = surf; ctx.lineWidth = 2; ctx.stroke();
    });

    function changed() { vol.set(Math.min(vol.value, VMAX), true); update(); }
    function update() {
      var v = vol.value, nm = names();
      var nFlask = Number(cFlask.value) * VFLASK / 1000, nBur = Number(cBur.value) * v / 1000, Vt = VFLASK + v;
      var ex = nFlask - nBur, p = pHat(v), ve = veq();
      var exSpecies = mode.value === 'a' ? (ex > 0 ? 'H+' : 'OH-') : (ex > 0 ? 'OH-' : 'H+');
      setV(chem.fixed(v, 2) + ' cm<sup>3</sup>');
      setPH(pHtext(p));
      var lines = [];
      lines.push(t('amount of {x} in the flask = {c} × 0.02500 = {n} mol', { x: nm.flask, c: cFlask.value, n: chem.sci(nFlask, 4) }));
      lines.push(t('amount of {x} added = {c} × {v} = {n} mol', { x: nm.bur, c: cBur.value, v: chem.fixed(v / 1000, 5), n: v > 0 ? chem.sci(nBur, 4) : '0' }));
      if (Math.abs(v - ve) < 0.026) {
        setEx(t('nothing'));
        setStage(t('At the equivalence point. Only a salt and water are present, so pH = 7.00 at 298 K.'));
        lines.push(t('neither in excess: the solution is neutral, pH = 7.00'));
      } else {
        var exN = Math.abs(ex), cEx = exN / (Vt / 1000);
        setEx(chem.sci(exN, 3) + ' mol ' + chem.formula(exSpecies));
        lines.push(t('excess {s} = {n} mol in {V} cm³', { s: chem.formula(exSpecies), n: chem.sci(exN, 3), V: chem.fixed(Vt, 2) }));
        if (exSpecies === 'H+') lines.push('[H<sup>+</sup>] = ' + chem.sci(exN, 3) + ' / ' + chem.fixed(Vt / 1000, 5) + ' = ' + chem.fmt(cEx, 3) + ' ' + MOLDM + '; pH = ' + pHtext(-log10(cEx)));
        else {
          lines.push('[OH<sup>−</sup>] = ' + chem.sci(exN, 3) + ' / ' + chem.fixed(Vt / 1000, 5) + ' = ' + chem.fmt(cEx, 3) + ' ' + MOLDM);
          lines.push('[H<sup>+</sup>] = 1.00 × 10<sup>−14</sup> / ' + chem.fmt(cEx, 3) + ' = ' + conc(KW / cEx) + '; pH = ' + pHtext(-log10(KW / cEx)));
        }
        var near = Math.abs(v - ve) <= 0.6;
        if (v < ve) setStage(near ? t('Just before the equivalence point: on the steep section. One more drop changes the pH a lot.') : v === 0 ? t('Nothing added yet: the pH is that of the {x} alone.', { x: nm.flask }) : t('Before the equivalence point: the {x} in the flask is in excess, so the pH changes slowly.', { x: nm.flask }));
        else setStage(near ? t('Just past the equivalence point: still on the steep section.') : t('After the equivalence point: the {x} from the burette is in excess, and the curve levels off.', { x: nm.bur }));
      }
      work.innerHTML = '';
      lines.forEach(function (h) { work.appendChild(el('div', { class: 'worked__math', html: h })); });
      cv.draw();
    }
    update();
  });
})();
