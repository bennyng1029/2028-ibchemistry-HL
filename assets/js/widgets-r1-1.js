/* ==========================================================================
   Widgets for Reactivity 1.1 — Measuring enthalpy changes.
   r1-1.heattemp     heat versus temperature: two samples of water given the
                     same heat, or warmed by the same temperature rise
   r1-1.profile      energy profile explorer: exo/endothermic, ΔH arrow,
                     relative stability, optional energy barrier
   r1-1.calorimeter  coffee-cup calorimetry: choose a reaction, amounts and
                     cup; temperature–time readings with realistic scatter;
                     heat loss and the extrapolation correction; Q and ΔH
   Values: c(water) = 4.18 J g-1 K-1 from S1.chem.constants.cw (data booklet).
   Model ΔH values are approximate literature values and are labelled as such
   in the widget; they are not data booklet values.
   Every user-visible English string goes through t("…", {vars}).
   ========================================================================== */
(function () {
  'use strict';
  var S1 = window.S1, chem = S1.chem, el = S1.util.el;
  var t = S1.t || function (s, v) { return v ? s.replace(/\{(\w+)\}/g, function (_, k) { return v[k]; }) : s; };
  var CW = (chem.constants && chem.constants.cw) || 4.18;
  var MINUS = '−';

  /* ---------- shared helpers -------------------------------------------- */
  function sgn(x) { return String(x).replace('-', MINUS); }
  /** Signed value with an explicit + for positive numbers, to dp decimal places. */
  function signed(x, dp) { var s = Math.abs(x).toFixed(dp); return (x > 0 && Number(s) !== 0 ? '+' : x < 0 && Number(s) !== 0 ? MINUS : '') + s; }
  /** Signed value to n significant figures. */
  function signedSig(x, n) { var s = chem.toSig(Math.abs(x), n); return (x > 0 ? '+' : x < 0 ? MINUS : '') + s; }
  function gauss() { var u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function font(w, px, bold, mono) { return (bold ? '700 ' : '') + px + 'px ' + (w.color(mono ? '--font-mono' : '--font-body') || 'sans-serif'); }
  function lines(box, arr) {
    box.innerHTML = '';
    arr.forEach(function (l) {
      if (l == null) return;
      if (typeof l === 'object') box.appendChild(el('p', { class: 'eh-note', html: l.note }));
      else box.appendChild(el('div', { class: 'worked__math', html: l }));
    });
  }
  var KJMOL = 'kJ mol<sup>−1</sup>';

  /* =======================================================================
     1. Heat versus temperature
     ======================================================================= */
  S1.widgets.register('r1-1.heattemp', function (w) {
    var T0 = 20.0;
    var mode = w.select({ label: t('Compare'), value: 'heat', onChange: update, options: [
      { value: 'heat', label: t('Same heat for both') },
      { value: 'temp', label: t('Same temperature rise for both') }
    ] });
    var mA = w.slider({ label: t('Mass of water in A'), min: 100, max: 500, step: 10, value: 100, unit: 'g', onInput: update });
    var mB = w.slider({ label: t('Mass of water in B'), min: 100, max: 500, step: 10, value: 400, unit: 'g', onInput: update });
    var Q = w.slider({ label: t('Heat given to each sample'), min: 1, max: 20, step: 0.5, value: 8, unit: 'kJ', onInput: update });
    var dT = w.slider({ label: t('Temperature rise of each sample'), min: 1, max: 40, step: 1, value: 10, unit: 'K', onInput: update });
    var svg = w.svg('0 0 380 250', { label: t('Two beakers of water, A and B, each with a thermometer. The water level shows the mass and the thermometer shows the final temperature.') });
    svg.classList.add('eh-svg');
    var setA = w.readoutItem(t('Sample A')), setB = w.readoutItem(t('Sample B')), setN = w.readoutItem(t('What it shows'), { text: true });

    function beaker(cx, m, Tf, name, Qj, dTk) {
      var bw = 104, base = 196, top = 50, hMax = 120, h = 24 + (m - 100) / 400 * (hMax - 24), x0 = cx - bw / 2 - 18, s = '';
      // water
      s += '<rect x="' + x0 + '" y="' + (base - h) + '" width="' + bw + '" height="' + h + '" fill="var(--accent-soft)"/>';
      s += '<line x1="' + x0 + '" y1="' + (base - h) + '" x2="' + (x0 + bw) + '" y2="' + (base - h) + '" stroke="var(--accent)" stroke-width="1.5"/>';
      // glass
      s += '<path d="M' + x0 + ' ' + top + ' V' + base + ' H' + (x0 + bw) + ' V' + top + '" fill="none" stroke="var(--ink)" stroke-width="2"/>';
      s += '<text x="' + (x0 + bw / 2) + '" y="' + (base - h / 2 + 4) + '" text-anchor="middle" class="eh-svg__label">' + m + ' g</text>';
      // thermometer 0–80 °C
      var tx = x0 + bw + 20, tTop = 40, tBot = 186, y = function (T) { return tBot - (T / 80) * (tBot - tTop); };
      s += '<rect x="' + (tx - 4) + '" y="' + tTop + '" width="8" height="' + (tBot - tTop) + '" rx="4" fill="var(--surface)" stroke="var(--ink-2)" stroke-width="1.2"/>';
      s += '<circle cx="' + tx + '" cy="' + (tBot + 6) + '" r="7" fill="var(--accent)" stroke="var(--ink-2)" stroke-width="1.2"/>';
      s += '<rect x="' + (tx - 2) + '" y="' + y(Math.min(Tf, 80)) + '" width="4" height="' + (tBot + 2 - y(Math.min(Tf, 80))) + '" fill="var(--accent)"/>';
      s += '<line x1="' + (tx + 5) + '" y1="' + y(T0) + '" x2="' + (tx + 11) + '" y2="' + y(T0) + '" stroke="var(--ink-2)"/>';
      s += '<text x="' + (tx + 13) + '" y="' + (y(T0) + 3.5) + '" class="eh-svg__tick">20</text>';
      s += '<text x="' + tx + '" y="' + (tTop - 8) + '" text-anchor="middle" class="eh-svg__tick eh-svg__strong">' + Tf.toFixed(1) + ' °C</text>';
      s += '<text x="' + (x0 + bw / 2) + '" y="' + (top - 12) + '" text-anchor="middle" class="eh-svg__title">' + name + '</text>';
      s += '<text x="' + (x0 + bw / 2) + '" y="' + (base + 20) + '" text-anchor="middle" class="eh-svg__label">Q = ' + chem.toSig(Qj / 1000, 3) + ' kJ</text>';
      s += '<text x="' + (x0 + bw / 2) + '" y="' + (base + 38) + '" text-anchor="middle" class="eh-svg__label">ΔT = +' + chem.toSig(dTk, 3) + ' K</text>';
      return s;
    }

    function update() {
      var heat = mode.value === 'heat';
      Q.el.hidden = !heat; dT.el.hidden = heat;
      var a = mA.value, b = mB.value, QA, QB, dA, dB;
      if (heat) { QA = QB = Q.value * 1000; dA = QA / (a * CW); dB = QB / (b * CW); }
      else { dA = dB = dT.value; QA = a * CW * dA; QB = b * CW * dB; }
      svg.innerHTML = beaker(95, a, T0 + dA, 'A', QA, dA) + beaker(285, b, T0 + dB, 'B', QB, dB);
      setA(t('{Q} kJ in, ΔT = +{dT} K, final {T} °C', { Q: chem.toSig(QA / 1000, 3), dT: chem.toSig(dA, 3), T: (T0 + dA).toFixed(1) }));
      setB(t('{Q} kJ in, ΔT = +{dT} K, final {T} °C', { Q: chem.toSig(QB / 1000, 3), dT: chem.toSig(dB, 3), T: (T0 + dB).toFixed(1) }));
      if (a === b) setN(t('Equal masses of water: the same heat gives the same temperature rise.'));
      else if (heat) setN(t('Same heat, different temperature rise. In the smaller sample the energy is shared among fewer particles, so their average kinetic energy, and the temperature, rises more.'));
      else setN(t('Same temperature rise, different heat. The larger sample has more particles to speed up, so it needs {r} times as much energy.', { r: chem.toSig(Math.max(a, b) / Math.min(a, b), 3) }));
    }
    update();
  });

  /* =======================================================================
     2. Energy profile explorer
     ======================================================================= */
  S1.widgets.register('r1-1.profile', function (w) {
    var PRESETS = [
      { v: 'custom', label: t('Your own value (use the slider)') },
      { v: 'h2', label: t('Hydrogen burns to give liquid water'), r: 'H₂(g) + ½O₂(g)', p: 'H₂O(l)', dH: -286 },
      { v: 'zn', label: t('Zinc displaces copper from copper(II) ions'), r: 'Zn(s) + Cu²⁺(aq)', p: 'Zn²⁺(aq) + Cu(s)', dH: -218 },
      { v: 'neut', label: t('Neutralization of a strong acid by a strong base'), r: 'H⁺(aq) + OH⁻(aq)', p: 'H₂O(l)', dH: -57 },
      { v: 'nh4', label: t('Ammonium nitrate dissolves in water'), r: 'NH₄NO₃(s)', p: 'NH₄⁺(aq) + NO₃⁻(aq)', dH: 26 },
      { v: 'caco3', label: t('Calcium carbonate decomposes on heating'), r: 'CaCO₃(s)', p: 'CaO(s) + CO₂(g)', dH: 178 }
    ];
    var start = Number(w.options.start);
    var preset = w.select({ label: t('Reaction'), value: w.options.preset || 'zn', options: PRESETS.map(function (p) { return { value: p.v, label: p.label }; }), onChange: function (v) {
      var p = PRESETS.filter(function (x) { return x.v === v; })[0];
      if (p && p.dH != null) dH.set(p.dH, true);
      update();
    } });
    var dH = w.slider({ label: t('ΔH of the reaction'), min: -400, max: 400, step: 1, value: isFinite(start) ? start : -218, unit: 'kJ mol-1', onInput: function () { preset.set('custom'); update(); } });
    var path = w.select({ label: t('Path between reactants and products'), value: 'levels', onChange: update, options: [
      { value: 'levels', label: t('Levels and ΔH only') },
      { value: 'hump', label: t('Show the energy barrier too') }
    ] });
    var svg = w.svg('0 0 380 280', { label: t('Energy profile: potential energy of reactants and products against the reaction coordinate, with an arrow for ΔH') });
    svg.classList.add('eh-svg');
    var setH = w.readoutItem(t('ΔH')), setK = w.readoutItem(t('Type of reaction')), setS = w.readoutItem(t('More stable')), setT = w.readoutItem(t('Surroundings'), { text: true });
    if (w.options.preset || !isFinite(start)) { var p0 = PRESETS.filter(function (x) { return x.v === preset.value; })[0]; if (p0 && p0.dH != null) dH.set(p0.dH, true); }

    var L = 50, R = 370, T = 22, B = 226;
    function Y(E) { return B - 24 - (E + 420) / (420 + 560) * (B - 24 - T); }   // energy scale −420 … +560 kJ mol-1 (reactants at 0)
    function update() {
      var v = dH.value, p = PRESETS.filter(function (x) { return x.v === preset.value; })[0] || PRESETS[0];
      var exo = v < 0, endo = v > 0, yr = Y(0), yp = Y(v), h = '';
      // axes
      h += '<defs><marker id="eh-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="var(--ink)"/></marker>' +
        '<marker id="eh-arr2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="var(--accent)"/></marker></defs>';
      h += '<line x1="' + L + '" y1="' + B + '" x2="' + L + '" y2="' + (T - 6) + '" stroke="var(--ink)" stroke-width="1.6" marker-end="url(#eh-arr)"/>';
      h += '<line x1="' + L + '" y1="' + B + '" x2="' + (R + 4) + '" y2="' + B + '" stroke="var(--ink)" stroke-width="1.6" marker-end="url(#eh-arr)"/>';
      h += '<text transform="translate(20 ' + ((T + B) / 2) + ') rotate(-90)" text-anchor="middle" class="eh-svg__label">' + t('potential energy') + '</text>';
      h += '<text x="' + ((L + R) / 2) + '" y="' + (B + 22) + '" text-anchor="middle" class="eh-svg__label">' + t('reaction coordinate') + '</text>';
      // levels
      var rx1 = 66, rx2 = 156, px1 = 286, px2 = 364;
      if (path.value === 'hump') {
        var peak = Y(Math.max(0, v) + 130);
        h += '<path d="M' + rx2 + ' ' + yr + ' C ' + (rx2 + 34) + ' ' + yr + ', ' + (rx2 + 30) + ' ' + peak + ', ' + ((rx2 + px1) / 2) + ' ' + peak + ' S ' + (px1 - 34) + ' ' + yp + ', ' + px1 + ' ' + yp + '" fill="none" stroke="var(--ink-2)" stroke-width="2"/>';
        h += '<text x="' + ((rx2 + px1) / 2) + '" y="' + (peak - 8) + '" text-anchor="middle" class="eh-svg__small">' + t('barrier: Reactivity 2.2') + '</text>';
      }
      h += '<line x1="' + rx1 + '" y1="' + yr + '" x2="' + rx2 + '" y2="' + yr + '" stroke="var(--ink)" stroke-width="3"/>';
      h += '<line x1="' + px1 + '" y1="' + yp + '" x2="' + px2 + '" y2="' + yp + '" stroke="var(--ink)" stroke-width="3"/>';
      h += '<text x="' + ((rx1 + rx2) / 2) + '" y="' + (yr - 8) + '" text-anchor="middle" class="eh-svg__label">' + t('reactants') + '</text>';
      h += '<text x="' + ((px1 + px2) / 2) + '" y="' + (yp - 8) + '" text-anchor="middle" class="eh-svg__label">' + t('products') + '</text>';
      if (p.r) {
        h += '<text x="' + ((rx1 + rx2) / 2) + '" y="' + (yr + 16) + '" text-anchor="middle" class="eh-svg__small" data-i18n="off">' + p.r + '</text>';
        h += '<text x="' + ((px1 + px2) / 2) + '" y="' + (yp + 16) + '" text-anchor="middle" class="eh-svg__small" data-i18n="off">' + p.p + '</text>';
      }
      // ΔH arrow: from the reactant level to the product level
      var ax = 200;
      if (v !== 0) {
        h += '<line x1="' + rx2 + '" y1="' + yr + '" x2="' + (ax + 6) + '" y2="' + yr + '" stroke="var(--line-strong)" stroke-width="1.2" stroke-dasharray="4 3"/>';
        h += '<line x1="' + ax + '" y1="' + yr + '" x2="' + ax + '" y2="' + yp + '" stroke="var(--accent)" stroke-width="2.6" marker-end="url(#eh-arr2)"/>';
        // small gap: write the label under the lower level, clear of the levels and any hump
        var ly = Math.abs(yr - yp) < 34 ? Math.max(yr, yp) + 16 : (yr + yp) / 2 - 2;
        h += '<text x="' + (ax + 8) + '" y="' + ly + '" class="eh-svg__label eh-svg__strong">ΔH = ' + signed(v, 0) + '</text>';
        h += '<text x="' + (ax + 8) + '" y="' + (ly + 15) + '" class="eh-svg__small">kJ mol⁻¹</text>';
        // stability tag under the lower level
        var lowY = exo ? yp : yr;
        h += '<text x="' + (exo ? px2 : rx1) + '" y="' + (lowY + (p.r ? 32 : 18) + (Math.abs(yr - yp) < 34 ? 22 : 0)) + '" text-anchor="' + (exo ? 'end' : 'start') + '" class="eh-svg__small eh-svg__strong">' + t('lower energy: more stable') + '</text>';
      } else {
        h += '<text x="' + ax + '" y="' + (yr - 12) + '" text-anchor="middle" class="eh-svg__small">' + t('ΔH = 0: same energy') + '</text>';
      }
      // energy transfer label
      h += '<text x="' + R + '" y="' + (T + 6) + '" text-anchor="end" class="eh-svg__small">' +
        (exo ? t('energy released to the surroundings') : endo ? t('energy absorbed from the surroundings') : t('no net energy transfer')) + '</text>';
      svg.innerHTML = h;
      setH(signed(v, 0) + ' ' + KJMOL);
      setK(exo ? t('exothermic') : endo ? t('endothermic') : t('neither'));
      setS(exo ? t('products') : endo ? t('reactants') : t('equal'));
      setT(exo ? t('Energy flows from the system to the surroundings, so the surroundings warm up.') : endo ? t('Energy flows from the surroundings to the system, so the surroundings cool down.') : t('No net transfer: the temperature does not change.'));
    }
    update();
  });

  /* =======================================================================
     3. Coffee-cup calorimetry
     ======================================================================= */
  S1.widgets.register('r1-1.calorimeter', function (w) {
    /* Model ΔH values: approximate literature values (not data booklet values).
       kr = first-order rate constant of heat release after mixing (s-1). */
    function experiments() {
      return {
        neut: { name: t('HCl(aq) + NaOH(aq): neutralization'), dH: -57.2, kr: 0.05 },
        cu: { name: t('Zn(s), in excess, + CuSO₄(aq): displacement'), dH: -218, kr: 0.022 },
        nh4: { name: t('NH₄NO₃(s) dissolving in water'), dH: 25.7, kr: 0.035, M: 80.06 }
      };
    }
    var EXP = experiments();
    var CUPS = { lid: 0.0005, beaker: 0.0018, ideal: 0 };   // Newton cooling constants, s-1
    var TMIX = 150, TEND = 600, STEP = 30;

    var exp = w.select({ label: t('Experiment'), value: w.options.experiment || 'neut', onChange: function () { showControls(); run(); }, options: [
      { value: 'neut', label: EXP.neut.name }, { value: 'cu', label: EXP.cu.name }, { value: 'nh4', label: EXP.nh4.name }
    ] });
    var cup = w.select({ label: t('Calorimeter'), value: w.options.cup || 'beaker', onChange: run, options: [
      { value: 'lid', label: t('Polystyrene cup with a lid') },
      { value: 'beaker', label: t('Glass beaker, no lid') },
      { value: 'ideal', label: t('Perfect insulation (imaginary)') }
    ] });
    var nV = w.slider({ label: t('Volume of each solution'), min: 25, max: 100, step: 5, value: 50, unit: 'cm3', onInput: run });
    var nC = w.slider({ label: t('Concentration of each solution'), min: 0.5, max: 2.0, step: 0.1, value: 1.0, unit: 'mol dm-3', onInput: run });
    var cV = w.slider({ label: t('Volume of CuSO₄(aq)'), min: 25, max: 100, step: 5, value: 50, unit: 'cm3', onInput: run });
    var cC = w.slider({ label: t('Concentration of CuSO₄(aq)'), min: 0.10, max: 0.50, step: 0.05, value: 0.20, unit: 'mol dm-3', onInput: run });
    var dM = w.slider({ label: t('Mass of NH₄NO₃ added'), min: 2, max: 8, step: 0.5, value: 5, unit: 'g', onInput: run });
    var dV = w.slider({ label: t('Volume of water'), min: 25, max: 100, step: 5, value: 50, unit: 'cm3', onInput: run });
    w.button(t('Repeat the run'), run, { primary: true });
    var showExt = true;
    var extBtn = w.button(t('Hide the extrapolation'), function () { showExt = !showExt; extBtn.textContent = showExt ? t('Hide the extrapolation') : t('Show the extrapolation'); cv.draw(); });

    var cv = w.canvas({ height: function (W) { return W < 480 ? 300 : 280; }, label: t('Temperature–time graph of the readings, with the time of mixing marked and a line through the later readings extrapolated back to the time of mixing') });
    var work = el('div', { class: 'eh-work' }); w.stage.appendChild(work);
    var det = el('details', { class: 'eh-raw' });
    var sum = el('summary', { text: t('Raw data table') });
    var tbox = el('div', { class: 'table-scroll' });
    det.appendChild(sum); det.appendChild(tbox); w.stage.appendChild(det);
    var setTi = w.readoutItem(t('Initial temperature')), setTx = w.readoutItem(t('Highest or lowest reading')),
      setDr = w.readoutItem(t('ΔT from that reading')), setDe = w.readoutItem(t('ΔT by extrapolation')),
      setH = w.readoutItem(t('ΔH from extrapolated ΔT')), setLit = w.readoutItem(t('Value used by the model'));

    var data = null;

    function showControls() {
      var e = exp.value;
      nV.el.hidden = nC.el.hidden = e !== 'neut';
      cV.el.hidden = cC.el.hidden = e !== 'cu';
      dM.el.hidden = dV.el.hidden = e !== 'nh4';
    }

    function setup() {
      var e = exp.value, X = EXP[e], m, n, nLine, mLine;
      if (e === 'neut') {
        m = 2 * nV.value; n = nC.value * nV.value / 1000;
        mLine = t('mass of solution: {a} cm³ + {a} cm³ = {m} cm³, so {m} g', { a: nV.value, m: m });
        nLine = '<i>n</i>(H<sub>2</sub>O formed) = ' + nC.value.toFixed(2) + ' mol dm<sup>−3</sup> × ' + chem.toSig(nV.value / 1000, 3) + ' dm<sup>3</sup> = ' + chem.toSig(n, 3) + ' mol';
      } else if (e === 'cu') {
        m = cV.value; n = cC.value * cV.value / 1000;
        mLine = t('mass of solution: {m} cm³, so {m} g', { m: m });
        nLine = '<i>n</i>(Cu<sup>2+</sup>) = ' + cC.value.toFixed(2) + ' mol dm<sup>−3</sup> × ' + chem.toSig(cV.value / 1000, 3) + ' dm<sup>3</sup> = ' + chem.toSig(n, 3) + ' mol';
      } else {
        m = dV.value; n = dM.value / X.M;
        mLine = t('mass of water heated or cooled: {m} g (the solid is left out)', { m: m });
        nLine = '<i>n</i>(NH<sub>4</sub>NO<sub>3</sub>) = ' + dM.value.toFixed(2) + ' g ÷ 80.06 g mol<sup>−1</sup> = ' + chem.toSig(n, 3) + ' mol';
      }
      return { e: e, X: X, m: m, n: n, mLine: mLine, nLine: nLine };
    }

    function run() {
      var s = setup(), k = CUPS[cup.value];
      var room = Math.round(rand(19.5, 23.0) * 10) / 10, T = room + rand(-0.3, 0.3);
      var dTad = -s.X.dH * 1000 * s.n / (s.m * CW);    // temperature change with no heat loss
      var off = gauss() * 0.05;                         // small calibration offset of this thermometer
      var readings = [], time = 0, dt = 0.5;
      for (var ts = 0; ts <= TEND; ts += STEP) {
        while (time < ts - 1e-9) {
          var src = time >= TMIX ? dTad * s.X.kr * Math.exp(-s.X.kr * (time - TMIX)) : 0;
          T += (src - k * (T - room)) * dt; time += dt;
        }
        if (ts === TMIX) continue;                       // mixing happens here: no reading
        readings.push([ts, Math.round((T + off + gauss() * 0.04) * 10) / 10]);
      }
      data = { s: s, k: k, room: room, readings: readings, dTad: dTad };
      analyse();
      cv.draw();
      report();
    }

    function analyse() {
      var r = data.readings, pre = r.filter(function (p) { return p[0] < TMIX; }), post = r.filter(function (p) { return p[0] > TMIX; });
      var Ti = pre.reduce(function (a, p) { return a + p[1]; }, 0) / pre.length;
      var up = data.dTad >= 0, ext = post[0];
      post.forEach(function (p) { if (up ? p[1] > ext[1] : p[1] < ext[1]) ext = p; });
      var from = Math.max(ext[0] + STEP, TMIX + 3 / data.s.X.kr);
      var fit = post.filter(function (p) { return p[0] >= from - 1e-9; }).slice(0, 8);   // a straight line only fits the first few minutes of cooling
      if (fit.length < 4) fit = post.slice(-4);
      var n = fit.length, sx = 0, sy = 0, sxx = 0, sxy = 0;
      fit.forEach(function (p) { sx += p[0]; sy += p[1]; sxx += p[0] * p[0]; sxy += p[0] * p[1]; });
      var b = (n * sxy - sx * sy) / (n * sxx - sx * sx), a = (sy - b * sx) / n;
      // Values are read to 0.1 °C, as a student would read them from the graph.
      data.Ti = Math.round(Ti * 10) / 10; data.ext = ext; data.fit = fit; data.a = a; data.b = b;
      data.Text = Math.round((a + b * TMIX) * 10) / 10;
      data.dTraw = Math.round((ext[1] - data.Ti) * 10) / 10; data.dText = Math.round((data.Text - data.Ti) * 10) / 10;
    }

    function report() {
      var s = data.s, d = data;
      var dTe = d.dText, Q = s.m * CW * dTe, dH = -Q / 1000 / s.n;
      var Qr = s.m * CW * d.dTraw, dHr = -Qr / 1000 / s.n;
      setTi(d.Ti.toFixed(1) + ' °C');
      setTx(d.ext[1].toFixed(1) + ' °C');
      setDr(signed(d.dTraw, 1) + ' K');
      setDe(signed(dTe, 1) + ' K');
      setH(signedSig(dH, 3) + ' ' + KJMOL);
      setLit(signed(s.X.dH, s.X.dH % 1 ? 1 : 0) + ' ' + KJMOL);
      var out = [];
      out.push(s.mLine);
      out.push('Δ<i>T</i> = ' + d.Text.toFixed(1) + ' °C − ' + d.Ti.toFixed(1) + ' °C = ' + signed(dTe, 1) + ' K');
      out.push('<i>Q</i> = <i>mc</i>Δ<i>T</i> = ' + s.m + ' g × 4.18 J g<sup>−1</sup> K<sup>−1</sup> × ' + (dTe < 0 ? '(' + sgn(dTe.toFixed(1)) + ' K)' : dTe.toFixed(1) + ' K') + ' = ' + sgn(chem.toSig(Q, 3)) + ' J');
      out.push(s.nLine);
      out.push('Δ<i>H</i> = −<span class="frac"><span><i>Q</i></span><span><i>n</i></span></span> = −<span class="frac"><span>' + sgn(chem.toSig(Q / 1000, 3)) + ' kJ</span><span>' + chem.toSig(s.n, 3) + ' mol</span></span> = <b>' + signedSig(dH, 3) + ' ' + KJMOL + '</b>');
      out.push({ note: t('Using the highest or lowest reading instead gives ΔT = {dT} K and ΔH = {dH} kJ mol⁻¹.', { dT: signed(d.dTraw, 1), dH: signedSig(dHr, 3) }) });
      if (d.k === 0) out.push({ note: t('With perfect insulation no heat is lost, so the extreme reading and the extrapolation agree (apart from the scatter of the readings) and ΔH matches the model value.') });
      else out.push({ note: t('Heat is exchanged with the room while the reaction is still going, so the extreme reading is never as far from the start as it would be with no heat loss. The extrapolated line estimates the temperature at the moment of mixing, which corrects most of this. Some error remains: no correction is perfect.') });
      if (s.e === 'nh4') out.push({ note: t('Here the solution cools, so it gains heat from the room: Q for the water is negative and ΔH is positive (endothermic).') });
      lines(work, out);
      // raw data table
      var rows = d.readings.map(function (p) { return '<tr><td class="num">' + p[0] + '</td><td class="num">' + p[1].toFixed(1) + '</td></tr>'; });
      rows.splice(5, 0, '<tr><td class="num">' + TMIX + '</td><td>' + t('mixed (no reading)') + '</td></tr>');
      tbox.innerHTML = '<table class="data"><caption>' + t('Readings every 30 s; thermometer ±0.1 °C') + '</caption><thead><tr><th scope="col" class="num">' + t('time / s') + '</th><th scope="col" class="num">' + t('temperature / °C') + '</th></tr></thead><tbody>' + rows.join('') + '</tbody></table>';
    }

    cv.draw(function (ctx, W, H) {
      if (!data) return;
      var d = data, L = 46, R = W - 12, Tp = 14, B = H - 40;
      var ys = d.readings.map(function (p) { return p[1]; }).concat([d.Text, d.Ti]);
      var lo = Math.min.apply(null, ys), hi = Math.max.apply(null, ys), span = hi - lo;
      var step = span > 20 ? 5 : span > 8 ? 2 : span > 3 ? 1 : 0.5;
      var y0 = Math.floor((lo - 0.3) / step) * step, y1 = Math.ceil((hi + 0.3) / step) * step;
      function X(s) { return L + s / TEND * (R - L); }
      function Y(v) { return B - (v - y0) / (y1 - y0) * (B - Tp); }
      ctx.lineWidth = 1; ctx.font = font(w, 11, false, true); ctx.fillStyle = w.color('--ink-2');
      // grid + ticks
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      for (var v = y0; v <= y1 + 1e-9; v += step) {
        ctx.strokeStyle = w.color('--line'); ctx.beginPath(); ctx.moveTo(L, Y(v)); ctx.lineTo(R, Y(v)); ctx.stroke();
        ctx.fillText(sgn(step < 1 ? v.toFixed(1) : String(Math.round(v))), L - 5, Y(v));
      }
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      var xstep = W < 420 ? 200 : 100;
      for (var s = 0; s <= TEND; s += xstep) { ctx.fillText(String(s), X(s), B + 5); }
      ctx.strokeStyle = w.color('--ink'); ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(L, Tp); ctx.lineTo(L, B); ctx.lineTo(R, B); ctx.stroke();
      ctx.fillStyle = w.color('--ink'); ctx.font = font(w, 12);
      ctx.fillText(t('time / s'), (L + R) / 2, B + 22);
      ctx.save(); ctx.translate(12, (Tp + B) / 2); ctx.rotate(-Math.PI / 2); ctx.textBaseline = 'middle'; ctx.fillText(t('temperature / °C'), 0, 0); ctx.restore();
      // time of mixing
      ctx.setLineDash([4, 4]); ctx.strokeStyle = w.color('--line-strong'); ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(X(TMIX), Tp); ctx.lineTo(X(TMIX), B); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = w.color('--ink-2'); ctx.font = font(w, 11); ctx.textAlign = 'left';
      ctx.textBaseline = d.dTad >= 0 ? 'bottom' : 'top';
      ctx.fillText(t('mixed'), X(TMIX) + 4, d.dTad >= 0 ? B - 3 : Tp + 2);
      // initial temperature line
      ctx.strokeStyle = w.color('--ink-2'); ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(X(0), Y(d.Ti)); ctx.lineTo(X(TMIX), Y(d.Ti)); ctx.stroke();
      if (showExt) {
        ctx.setLineDash([6, 4]); ctx.strokeStyle = w.color('--accent'); ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(X(TMIX), Y(d.Text)); ctx.lineTo(X(TEND), Y(d.a + d.b * TEND)); ctx.stroke(); ctx.setLineDash([]);
        // ΔT bracket at the time of mixing
        var bx = X(TMIX) - 8;
        ctx.strokeStyle = w.color('--accent'); ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(bx, Y(d.Ti)); ctx.lineTo(bx, Y(d.Text)); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(bx - 4, Y(d.Ti)); ctx.lineTo(bx + 4, Y(d.Ti)); ctx.moveTo(bx - 4, Y(d.Text)); ctx.lineTo(bx + 4, Y(d.Text)); ctx.stroke();
        ctx.beginPath(); ctx.arc(X(TMIX), Y(d.Text), 4, 0, 2 * Math.PI); ctx.fillStyle = w.color('--accent'); ctx.fill();
        ctx.fillStyle = w.color('--accent-ink'); ctx.font = font(w, 12, true); ctx.textBaseline = 'middle';
        var lab = t('ΔT = {v} K', { v: signed(d.dText, 1) }), lw = ctx.measureText(lab).width, my = (Y(d.Ti) + Y(d.Text)) / 2;
        if (bx - 6 - lw > L + 4) { ctx.textAlign = 'right'; ctx.fillText(lab, bx - 6, my); }
        else {   // narrow screen: no room left of the bracket, so write it on a backing box to the right of the mixing line
          ctx.fillStyle = w.color('--surface'); ctx.fillRect(X(TMIX) + 4, my - 9, lw + 6, 18);
          ctx.fillStyle = w.color('--accent-ink'); ctx.textAlign = 'left'; ctx.fillText(lab, X(TMIX) + 7, my);
        }
      }
      // readings as crosses; the extreme reading is ringed
      ctx.strokeStyle = w.color('--ink'); ctx.lineWidth = 1.6;
      d.readings.forEach(function (p) {
        var x = X(p[0]), y = Y(p[1]);
        ctx.beginPath(); ctx.moveTo(x - 3.5, y - 3.5); ctx.lineTo(x + 3.5, y + 3.5); ctx.moveTo(x + 3.5, y - 3.5); ctx.lineTo(x - 3.5, y + 3.5); ctx.stroke();
      });
      ctx.strokeStyle = w.color('--ink-2'); ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(X(d.ext[0]), Y(d.ext[1]), 7, 0, 2 * Math.PI); ctx.stroke();
      ctx.fillStyle = w.color('--ink-2'); ctx.font = font(w, 11); ctx.textAlign = 'left'; ctx.textBaseline = d.dTad >= 0 ? 'bottom' : 'top';
      ctx.fillText(d.dTad >= 0 ? t('highest reading') : t('lowest reading'), X(d.ext[0]) + 9, Y(d.ext[1]) + (d.dTad >= 0 ? -6 : 6));
    });

    showControls();
    run();
  });
})();
