/* ==========================================================================
   Widgets for Reactivity 1.4 — Entropy and spontaneity (Additional HL page).
   r1-4.sorter    entropy-sign sorter: predict the sign of ΔS for a change
   r1-4.gibbs     ΔG against T: ΔH and ΔS sliders, crossover temperature,
                  the four sign combinations (uses chart.js)
   r1-4.kconv     ΔG⦵ ↔ K converter with a log10 K plot (uses chart.js)
   r1-4.approach  ΔG = ΔG⦵ + RT ln Q: how ΔG changes as Q moves towards K
   R = 8.31 J K-1 mol-1 from S1.chem.constants (data booklet value).
   Thermodynamic values used in the presets are the "given" values printed on
   the page (literature values; the data booklet table was not re-read).
   Every user-visible English string goes through t("…", {vars}).
   ========================================================================== */
(function () {
  'use strict';
  var S1 = window.S1, chem = S1.chem, el = S1.util.el;
  var t = S1.t || function (s, v) { return v ? s.replace(/\{(\w+)\}/g, function (_, k) { return v[k]; }) : s; };
  var R = (chem.constants && chem.constants.R) || 8.31;
  var LN10 = Math.LN10;

  /* ---------- shared helpers -------------------------------------------- */
  var MINUS = '−';
  /** Fixed decimals with a true minus sign and an explicit + when asked. */
  function fx(x, dp, plus) {
    var v = Math.abs(x) < Math.pow(10, -dp) / 2 ? 0 : x;
    var s = Math.abs(v).toFixed(dp);
    if (v < 0) return MINUS + s;
    return (plus && v > 0 ? '+' : '') + s;
  }
  /** Significant figures, with a true minus sign. */
  function sig(x, n, plus) {
    if (!isFinite(x)) return '—';
    var s = chem.fmt(x, n || 3);
    s = String(s).replace(/^-/, MINUS);
    return (plus && x > 0 ? '+' : '') + s;
  }
  var KJ = '<span class="unit">kJ mol<sup>−1</sup></span>';
  var JK = '<span class="unit">J K<sup>−1</sup> mol<sup>−1</sup></span>';
  function line(html) { return el('div', { class: 'worked__math', html: html }); }
  function chartBox(w) {
    var box = el('div', { class: 'r14-chart' });
    w.stage.appendChild(box);
    return box;
  }
  function noChart(box) {
    box.appendChild(el('p', { class: 'muted small', html: t('The graph needs chart.js. The readout below still gives every value.') }));
  }
  /** Round an axis limit outwards to a tidy multiple. */
  function tidy(lo, hi, minSpan) {
    var span = Math.max(hi - lo, minSpan || 1), pad = span * 0.12;
    lo -= pad; hi += pad;
    var raw = (hi - lo) / 5, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p;
    var step = (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p;
    return { min: Math.floor(lo / step) * step, max: Math.ceil(hi / step) * step, step: step };
  }

  /* =======================================================================
     1. Entropy-sign sorter
     ======================================================================= */
  var ITEMS;
  function itemTable() {
    // ans: '+' | '-' | '0' (no change in moles of gas: small change, sign hard to predict without data)
    ITEMS = [
      { eq: 'H2O(l) -> H2O(g)', ans: '+', gas: [0, 1],
        why: t('A liquid turns into a gas. Gas particles move freely through the whole container, so matter and energy are far more spread out.') },
      { eq: 'CO2(g) -> CO2(s)', ans: '-', gas: [1, 0],
        why: t('A gas turns into a solid (deposition). The particles are locked in fixed positions, so they are much less dispersed.') },
      { eq: 'I2(s) -> I2(g)', ans: '+', gas: [0, 1],
        why: t('Sublimation: a solid becomes a gas. This is the biggest single jump in entropy for a substance.') },
      { eq: 'NaCl(s) -> Na+(aq) + Cl-(aq)', ans: '+', gas: [0, 0],
        why: t('Dissolving: ions leave a fixed lattice and spread through the solution. Most solids that dissolve show an increase in entropy. No gas is involved, so the change is smaller than for boiling.') },
      { eq: 'Ag+(aq) + Cl-(aq) -> AgCl(s)', ans: '-', gas: [0, 0],
        why: t('Precipitation is the reverse of dissolving. Ions that were spread through the solution come together into a solid lattice.') },
      { eq: 'N2(g) + 3H2(g) -> 2NH3(g)', ans: '-', gas: [4, 2],
        why: t('4 mol of gas become 2 mol of gas. Fewer gas particles means fewer ways to spread the energy, so entropy decreases.') },
      { eq: 'CaCO3(s) -> CaO(s) + CO2(g)', ans: '+', gas: [0, 1],
        why: t('A solid gives a gas. Moles of gas go from 0 to 1, and that outweighs everything else.') },
      { eq: '2H2O2(l) -> 2H2O(l) + O2(g)', ans: '+', gas: [0, 1],
        why: t('A gas is made from liquids, and there are more particles on the right (3 mol against 2 mol).') },
      { eq: '2SO2(g) + O2(g) -> 2SO3(g)', ans: '-', gas: [3, 2],
        why: t('3 mol of gas become 2 mol of gas, so entropy decreases.') },
      { eq: 'Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)', ans: '+', gas: [0, 1],
        why: t('Hydrogen gas is produced from a solid and a solution. Moles of gas go from 0 to 1.') },
      { eq: 'H2(g) + Cl2(g) -> 2HCl(g)', ans: '0', gas: [2, 2],
        why: t('2 mol of gas on each side. Every species is a gas and the number of gas particles does not change, so ΔS is small. Data give ΔS⦵ = +20 J K⁻¹ mol⁻¹, but you could not predict that sign with confidence.') },
      { eq: 'C(s) + O2(g) -> CO2(g)', ans: '0', gas: [1, 1],
        why: t('1 mol of gas becomes 1 mol of gas. The solid carbon hardly changes the total, so ΔS is close to zero. Data give ΔS⦵ = +2.9 J K⁻¹ mol⁻¹.') },
      { eq: 'CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)', ans: '-', gas: [3, 1],
        why: t('Watch the state of the water. 3 mol of gas become 1 mol of gas plus a liquid, so entropy decreases.') },
      { eq: 'NH4Cl(s) -> NH3(g) + HCl(g)', ans: '+', gas: [0, 2],
        why: t('One solid gives 2 mol of gas. A large increase in entropy.') }
    ];
  }
  itemTable();

  S1.widgets.register('r1-4.sorter', function (w) {
    itemTable();
    var i = 0, score = 0, answered = 0, done = false, firstTry = true;
    var setScore = w.readoutItem('Correct first time');
    var setGas = w.readoutItem('Moles of gas (left → right)');
    var box = el('div', { class: 'r14-sort' });
    var count = el('p', { class: 'r14-sort__count' });
    var eqn = el('p', { class: 'r14-sort__eq', 'data-i18n': 'off' });
    var btns = el('div', { class: 'btn-row r14-sort__btns', role: 'group' });
    var fb = el('div', { class: 'feedback', 'aria-live': 'polite' });
    box.appendChild(count); box.appendChild(eqn); box.appendChild(btns); box.appendChild(fb);
    w.stage.appendChild(box);
    var CHOICES = [
      { v: '+', label: t('ΔS positive: entropy increases') },
      { v: '-', label: t('ΔS negative: entropy decreases') },
      { v: '0', label: t('Hard to predict: no change in moles of gas') }
    ];
    btns.setAttribute('aria-label', t('Your prediction'));
    var buttons = CHOICES.map(function (c) {
      var b = el('button', { class: 'btn', type: 'button', 'aria-pressed': 'false', text: c.label });
      b.addEventListener('click', function () { choose(c.v, b); });
      btns.appendChild(b);
      return b;
    });
    var next = w.button(t('Next change'), function () { if (i < ITEMS.length - 1) { i++; show(); } else finish(); }, { primary: true });
    w.button(t('Start again'), function () { i = 0; score = 0; answered = 0; done = false; show(); });

    function gasText(it) { return it.gas[0] + ' → ' + it.gas[1]; }
    function show() {
      var it = ITEMS[i]; firstTry = true; done = false;
      count.innerHTML = t('Change {n} of {total}', { n: i + 1, total: ITEMS.length });
      eqn.innerHTML = chem.formula(it.eq);
      eqn.hidden = false; btns.hidden = false;
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); b.disabled = false; });
      fb.className = 'feedback'; fb.innerHTML = '';
      next.disabled = true;
      setGas('?');
      setScore(t('{s} of {n}', { s: score, n: answered }));
    }
    function choose(v, b) {
      if (done) return;
      var it = ITEMS[i], right = v === it.ans;
      buttons.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      if (firstTry) { answered++; if (right) score++; firstTry = false; }
      setScore(t('{s} of {n}', { s: score, n: answered }));
      if (right) {
        done = true;
        buttons.forEach(function (x) { x.disabled = true; });
        fb.className = 'feedback feedback--right';
        fb.innerHTML = '<span class="feedback__label">' + t('Correct') + '</span><p>' + it.why + '</p>';
        setGas(gasText(it));
        next.disabled = false;
        next.focus();
      } else {
        fb.className = 'feedback feedback--wrong';
        var hint = it.gas[0] !== it.gas[1]
          ? t('Not quite. Count the moles of gas on each side first: the side with more gas has more entropy.')
          : (it.gas[0] === 0 ? t('Not quite. No gas is involved here, so look at the states: is matter becoming more spread out (solid → solution) or less (solution → solid)?')
            : t('Not quite. Count the moles of gas on each side. When they are equal, the change in entropy is small and its sign cannot be predicted reliably.'));
        fb.innerHTML = '<span class="feedback__label">' + t('Try again') + '</span><p>' + hint + '</p>';
      }
    }
    function finish() {
      done = true;
      count.innerHTML = t('All {total} changes done.', { total: ITEMS.length });
      eqn.hidden = true; btns.hidden = true;
      fb.className = 'feedback feedback--right';
      fb.innerHTML = '<span class="feedback__label">' + t('You got {s} of {n} right first time.', { s: score, n: ITEMS.length }) + '</span><p>' +
        t('The rule that does most of the work: count the moles of gas. If they are equal, look at the states. Press Start again to have another go.') + '</p>';
      next.disabled = true;
      setGas('—');
    }
    show();
  });

  /* =======================================================================
     2. ΔG against temperature
     ======================================================================= */
  function presetList() {
    return [
      { v: 'c1', label: t('Case: ΔH negative, ΔS positive'), H: -100, S: 100, T: 298 },
      { v: 'c2', label: t('Case: ΔH positive, ΔS negative'), H: 100, S: -100, T: 298 },
      { v: 'c3', label: t('Case: ΔH negative, ΔS negative'), H: -100, S: -150, T: 298 },
      { v: 'c4', label: t('Case: ΔH positive, ΔS positive'), H: 100, S: 150, T: 298 },
      { v: 'caco3', label: t('CaCO₃(s) → CaO(s) + CO₂(g)'), H: 178.5, S: 159.0, T: 298 },
      { v: 'nh3', label: t('N₂(g) + 3H₂(g) → 2NH₃(g)'), H: -91.8, S: -198.1, T: 298 },
      { v: 'n2o4', label: t('N₂O₄(g) → 2NO₂(g)'), H: 57.2, S: 175.9, T: 298 },
      { v: 'boil', label: t('H₂O(l) → H₂O(g)'), H: 44.0, S: 118.8, T: 298 },
      { v: 'so3', label: t('2SO₂(g) + O₂(g) → 2SO₃(g)'), H: -197.8, S: -188.0, T: 298 }
    ];
  }
  /** Words for the four sign combinations. Returns {case, verdict}. */
  function signCase(H, S) {
    var Tc = S !== 0 ? H * 1000 / S : NaN;
    if (H < 0 && S > 0) return { k: 1, text: t('ΔH negative, ΔS positive: spontaneous at all temperatures.') };
    if (H > 0 && S < 0) return { k: 2, text: t('ΔH positive, ΔS negative: not spontaneous at any temperature.') };
    if (H < 0 && S < 0) return { k: 3, Tc: Tc, text: t('ΔH negative, ΔS negative: spontaneous only below {T} K.', { T: sig(Tc, 4) }) };
    if (H > 0 && S > 0) return { k: 4, Tc: Tc, text: t('ΔH positive, ΔS positive: spontaneous only above {T} K.', { T: sig(Tc, 4) }) };
    if (S === 0) return { k: 0, text: H < 0 ? t('ΔS is zero, so ΔG = ΔH at every temperature: spontaneous.') : (H > 0 ? t('ΔS is zero, so ΔG = ΔH at every temperature: not spontaneous.') : t('ΔH and ΔS are both zero: the system is at equilibrium at every temperature.')) };
    return { k: 0, text: S > 0 ? t('ΔH is zero, so the sign of ΔG is the sign of −TΔS: spontaneous at every temperature above 0 K.') : t('ΔH is zero and ΔS is negative: not spontaneous at any temperature above 0 K.') };
  }

  S1.widgets.register('r1-4.gibbs', function (w) {
    var TMAX = 2000;
    var presets = presetList();
    var pick = w.select({ label: t('Start from'), options: presets.map(function (p) { return { value: p.v, label: p.label }; }), value: w.options.start || 'caco3', onChange: load });
    pick.el.classList.add('r14-wide');
    var sH = w.slider({ label: t('ΔH⦵'), min: -400, max: 400, step: 0.1, value: 178.5, unit: 'kJ mol-1', onInput: custom });
    var sS = w.slider({ label: t('ΔS⦵'), min: -300, max: 300, step: 0.1, value: 159.0, unit: 'J K-1 mol-1', onInput: custom });
    var sT = w.slider({ label: t('Temperature, T'), min: 0, max: TMAX, step: 1, value: 298, unit: 'K', onInput: update });
    var box = chartBox(w), chart = null;
    var work = el('div', { class: 'r14-work' });
    w.stage.appendChild(work);
    var setG = w.readoutItem('ΔG⦵ at this T');
    var setSp = w.readoutItem('Spontaneous at this T?');
    var setTc = w.readoutItem('ΔG = 0 at');
    var setCase = w.readoutItem('Sign combination', { text: true });

    function custom() { update(); }
    function load(v) {
      var p = presets.filter(function (q) { return q.v === v; })[0];
      if (!p) return;
      sH.set(p.H, true); sS.set(p.S, true); sT.set(p.T, true);
      update();
    }
    function G(T) { return sH.value - T * sS.value / 1000; }
    function update() {
      var H = sH.value, S = sS.value, T = sT.value, g = G(T);
      var Tc = S !== 0 ? H * 1000 / S : NaN, hasTc = isFinite(Tc) && Tc > 0;
      var c = signCase(H, S);
      // readout
      setG(sig(g, 3, true) + ' ' + KJ);
      var sp = Math.abs(g) < 0.05 ? t('At equilibrium (ΔG = 0)') : (g < 0 ? t('Yes: ΔG is negative') : t('No: ΔG is positive'));
      setSp(sp);
      setTc(hasTc ? sig(Tc, 4) + ' K' : t('no temperature above 0 K'));
      setCase(c.text);
      // working
      work.innerHTML = '';
      work.appendChild(line('Δ<i>S</i>⦵ = ' + fx(S, 1, true) + ' ' + JK + ' = ' + fx(S / 1000, 4, true) + ' <span class="unit">kJ K<sup>−1</sup> mol<sup>−1</sup></span>'));
      work.appendChild(line('Δ<i>G</i>⦵ = Δ<i>H</i>⦵ − <i>T</i>Δ<i>S</i>⦵ = ' + fx(H, 1, true) + ' − (' + T + ' × ' + (S < 0 ? '(' + fx(S / 1000, 4) + ')' : fx(S / 1000, 4)) + ') = <b>' + sig(g, 3, true) + ' ' + KJ + '</b>'));
      if (hasTc) work.appendChild(line('<i>T</i> (Δ<i>G</i> = 0) = <span class="frac"><span>Δ<i>H</i>⦵</span><span>Δ<i>S</i>⦵</span></span> = <span class="frac"><span>' + fx(H, 1) + ' × 1000</span><span>' + fx(S, 1) + '</span></span> = ' + sig(Tc, 4) + ' K'));
      draw(H, S, T, g, Tc, hasTc);
    }
    function draw(H, S, T, g, Tc, hasTc) {
      if (!S1.chart) { if (!box.firstChild) noChart(box); return; }
      var g0 = G(0), g1 = G(TMAX);
      var ax = tidy(Math.min(0, g0, g1), Math.max(0, g0, g1), 100);
      var series = [
        { type: 'line', color: '--line-strong', width: 1.5, data: [[0, 0], [TMAX, 0]] },
        { type: 'line', color: '--accent', width: 3, name: t('ΔG⦵'), data: [[0, g0], [TMAX, g1]] },
        { type: 'scatter', color: '--ink-2', data: [[T, g, sig(g, 3, true)]] }
      ];
      if (hasTc && Tc <= TMAX) series[2].data.push([Tc, 0, t('{T} K', { T: sig(Tc, 4) })]);
      var notes = [];
      if (ax.min < 0) notes.push({ x: TMAX * 0.5, y: ax.min, dy: -14, text: t('ΔG < 0: spontaneous') });
      if (ax.max > 0) notes.push({ x: TMAX * 0.5, y: ax.max, dy: 14, text: t('ΔG > 0: not spontaneous') });
      var spec = {
        label: t('Graph of ΔG⦵ against temperature for the chosen ΔH⦵ and ΔS⦵. The line crosses ΔG = 0 at the temperature where the reaction changes from spontaneous to non-spontaneous.'),
        height: 300,
        x: { label: t('Temperature / K'), min: 0, max: TMAX },
        y: { label: t('ΔG⦵ / kJ mol⁻¹'), min: ax.min, max: ax.max, step: ax.step },
        series: series, annotations: notes
      };
      if (chart) chart.update(spec); else chart = S1.chart.plot(box, spec);
    }
    load(pick.value);
  });

  /* =======================================================================
     3. ΔG⦵ ↔ K converter
     ======================================================================= */
  S1.widgets.register('r1-4.kconv', function (w) {
    var GMAX = 60;
    var sG = w.slider({ label: t('ΔG⦵'), min: -GMAX, max: GMAX, step: 0.1, value: -20, unit: 'kJ mol-1', onInput: function () { update(); } });
    var sT = w.slider({ label: t('Temperature, T'), min: 250, max: 1000, step: 1, value: 298, unit: 'K', onInput: function () { update(); } });
    // K → ΔG⦵ box
    var id = S1.util.uid('k');
    var kin = el('input', { class: 'input input--num r14-k', id: id, type: 'text', inputmode: 'decimal', autocomplete: 'off', spellcheck: 'false', value: '' });
    var kwrap = el('div', { class: 'control r14-kfield' }, [el('label', { class: 'control__label', for: id, text: t('Or type a value of K') }), kin]);
    w.controls.appendChild(kwrap);
    w.button(t('Find ΔG⦵ from K'), fromK);
    kin.addEventListener('keydown', function (e) { if (e.key === 'Enter') fromK(); });
    var msg = el('p', { class: 'r14-msg small', 'aria-live': 'polite' });
    w.stage.appendChild(msg);
    var box = chartBox(w), chart = null;
    var work = el('div', { class: 'r14-work' });
    w.stage.appendChild(work);
    var setK = w.readoutItem('K');
    var setLn = w.readoutItem('ln K');
    var setDec = w.readoutItem('ΔG⦵ change for K × 10');
    var setSide = w.readoutItem('At equilibrium', { text: true });

    function fromK() {
      var p = chem.parseNumber(kin.value);
      if (!p || !(p.value > 0)) { kin.setAttribute('aria-invalid', 'true'); msg.innerHTML = t('Type a positive number for K, for example 2.5e3 or 4.0 × 10^-5. K is never zero or negative.'); return; }
      kin.removeAttribute('aria-invalid');
      var g = -R * sT.value * Math.log(p.value) / 1000;
      if (Math.abs(g) > GMAX) {
        msg.innerHTML = t('For K = {K} at {T} K, ΔG⦵ = {G} kJ mol⁻¹. That is off the scale of this slider (±{max} kJ mol⁻¹), so the graph shows the nearest end.', { K: sig(p.value, 3), T: sT.value, G: sig(g, 3, true), max: GMAX });
      } else msg.innerHTML = '';
      sG.set(Math.round(g * 10) / 10, true);
      update(p.value, g);
    }
    function update(kTyped, gTyped) {
      if (typeof kTyped !== 'number') { kTyped = null; gTyped = null; msg.innerHTML = ''; }
      var T = sT.value, g = gTyped != null ? gTyped : sG.value;
      var lnK = -g * 1000 / (R * T), K = Math.exp(lnK), logK = lnK / LN10;
      var dec = R * T * LN10 / 1000;
      setK(sig(K, 3));
      setLn(sig(lnK, 3, true));
      setDec(fx(dec, 1) + ' ' + KJ);
      setSide(Math.abs(g) < 0.05 ? t('K = 1: about equal amounts of reactants and products') : (g < 0 ? t('K > 1: products favoured') : t('K < 1: reactants favoured')));
      work.innerHTML = '';
      work.appendChild(line('ln <i>K</i> = <span class="frac"><span>−Δ<i>G</i>⦵</span><span><i>RT</i></span></span> = <span class="frac"><span>' + MINUS + '(' + fx(g * 1000, 0) + ')</span><span>8.31 × ' + T + '</span></span> = ' + sig(lnK, 4, true)));
      work.appendChild(line('<i>K</i> = e<sup>' + sig(lnK, 4) + '</sup> = <b>' + sig(K, 3) + '</b>'));
      draw(T, g, logK);
    }
    function draw(T, g, logK) {
      if (!S1.chart) { if (!box.firstChild) noChart(box); return; }
      var a = GMAX * 1000 / (R * T * LN10);   // log10 K at ΔG⦵ = −GMAX
      var gp = Math.max(-GMAX, Math.min(GMAX, g)), lp = -gp * 1000 / (R * T * LN10);
      var top = Math.ceil(a / 2) * 2;
      var spec = {
        label: t('Graph of log10 K against ΔG⦵ at the chosen temperature. It is a straight line: each step of the same size in ΔG⦵ multiplies K by the same factor.'),
        height: 280,
        x: { label: t('ΔG⦵ / kJ mol⁻¹'), min: -GMAX, max: GMAX, step: 20 },
        y: { label: t('log₁₀ K'), min: -top, max: top },
        series: [
          { type: 'line', color: '--line-strong', width: 1.5, data: [[-GMAX, 0], [GMAX, 0]] },
          { type: 'line', color: '--accent', width: 3, data: [[-GMAX, a], [GMAX, -a]] },
          { type: 'scatter', color: '--ink-2', data: [[gp, lp, t('K = {K}', { K: sig(Math.pow(10, lp), 2) })]] }
        ],
        annotations: [
          { x: -GMAX * 0.55, y: -top, dy: -14, text: t('K > 1: products') },
          { x: GMAX * 0.55, y: top, dy: 14, text: t('K < 1: reactants') }
        ]
      };
      if (chart) chart.update(spec); else chart = S1.chart.plot(box, spec);
    }
    update();
  });

  /* =======================================================================
     4. Approaching equilibrium: ΔG = ΔG⦵ + RT ln Q
     ======================================================================= */
  S1.widgets.register('r1-4.approach', function (w) {
    var QL = 6;   // log10 Q from −6 to +6
    var sG = w.slider({ label: t('ΔG⦵'), min: -30, max: 30, step: 0.01, value: 4.78, unit: 'kJ mol-1', onInput: update });
    var sT = w.slider({ label: t('Temperature, T'), min: 250, max: 800, step: 1, value: 298, unit: 'K', onInput: update });
    var sQ = w.slider({ label: t('log₁₀ Q (starting mixture)'), min: -QL, max: QL, step: 0.1, value: -2, onInput: update });
    w.button(t('Let it react a little'), stepIt, { primary: true });
    var box = chartBox(w), chart = null;
    var work = el('div', { class: 'r14-work' });
    w.stage.appendChild(work);
    var setQ = w.readoutItem('Q');
    var setK = w.readoutItem('K');
    var setG = w.readoutItem('ΔG');
    var setDir = w.readoutItem('What happens next', { text: true });

    function logK() { return -sG.value * 1000 / (R * sT.value * LN10); }
    function dG(lq) { return sG.value + R * sT.value * LN10 * lq / 1000; }
    function stepIt() {
      var lk = logK(), lq = sQ.value;
      if (Math.abs(lq - lk) < 0.005) { sQ.set(Math.round(lk * 1000) / 1000, true); update(); return; }
      var nx = lq + (lk - lq) * 0.5;
      if (Math.abs(nx - lk) < 0.1) nx = lk;
      var r = Math.round(nx * 100) / 100;
      // Never let rounding carry the mixture past equilibrium: ΔG does not change sign by itself.
      if (nx === lk || (r - lk) * (lq - lk) <= 0) r = Math.round(lk * 1000) / 1000;
      sQ.set(r, true);
      update();
    }
    function update() {
      var T = sT.value, lq = sQ.value, lk = logK(), g = dG(lq);
      var Q = Math.pow(10, lq), K = Math.pow(10, lk);
      var near = Math.abs(g) < 0.15;
      if (Math.abs(g) < 0.01) g = 0;
      setQ(sig(Q, 3));
      setK(sig(K, 3));
      setG((g === 0 ? '0' : sig(g, 2, true)) + ' ' + KJ);
      setDir(near ? t('Q = K and ΔG = 0: the mixture is at equilibrium. No further net change.')
        : g < 0 ? t('ΔG is negative (Q < K): net forward reaction. Products form, Q rises and ΔG becomes less negative.')
          : t('ΔG is positive (Q > K): net reverse reaction. Reactants form, Q falls and ΔG becomes less positive.'));
      work.innerHTML = '';
      work.appendChild(line('Δ<i>G</i> = Δ<i>G</i>⦵ + <i>RT</i> ln <i>Q</i> = ' + fx(sG.value, 1, true) + ' + (8.31 × ' + T + ' × ln ' + sig(Q, 2) + ') ÷ 1000 = <b>' + sig(g, 2, true) + ' ' + KJ + '</b>'));
      draw(lq, g, lk);
    }
    function draw(lq, g, lk) {
      if (!S1.chart) { if (!box.firstChild) noChart(box); return; }
      var gA = dG(-QL), gB = dG(QL), ax = tidy(Math.min(gA, gB, 0), Math.max(gA, gB, 0), 10);
      var pts = [[lq, g, sig(g, 2, true)]];
      if (lk >= -QL && lk <= QL && Math.abs(lk - lq) > 0.3) pts.push([lk, 0, t('Q = K')]);
      var spec = {
        label: t('Graph of ΔG against log10 Q. ΔG rises in a straight line as Q increases and is zero where Q equals K.'),
        height: 280,
        x: { label: t('log₁₀ Q'), min: -QL, max: QL, step: 2 },
        y: { label: t('ΔG / kJ mol⁻¹'), min: ax.min, max: ax.max, step: ax.step },
        series: [
          { type: 'line', color: '--line-strong', width: 1.5, data: [[-QL, 0], [QL, 0]] },
          { type: 'line', color: '--accent', width: 3, data: [[-QL, gA], [QL, gB]] },
          { type: 'scatter', color: '--ink-2', data: pts }
        ],
        annotations: [
          { x: -QL * 0.5, y: ax.min, dy: -14, text: t('ΔG < 0: forward') },
          { x: QL * 0.5, y: ax.max, dy: 14, text: t('ΔG > 0: reverse') }
        ]
      };
      if (chart) chart.update(spec); else chart = S1.chart.plot(box, spec);
    }
    update();
  });
})();
