/* ==========================================================================
   Widgets for Reactivity 1.3 — Energy from fuels.
   r1-3.combustion   combustion equation builder: an oxygen-supply slider runs
                     from "carbon only" (soot) through CO to complete combustion
                     and on into excess oxygen; balanced equation, fate of every
                     carbon atom, energy released (given ΔHc data).
   r1-3.fuels        fuel comparison chart: energy per gram, energy per dm³ as
                     stored at 298 K and 100 kPa, and CO₂ per MJ released.
   r1-3.fuelcell     fuel cell diagram (hydrogen acidic / alkaline, methanol
                     acidic) with a step-through of the electrode reactions.
   Enthalpies of combustion here are GIVEN data (standard values at 298 K,
   rounded to whole kJ mol⁻¹). Students use the data booklet in the exam.
   Ar values come from S1.chem (data booklet, 2 d.p.).
   Every user-visible English string goes through t("…", {vars}).
   ========================================================================== */
(function () {
  'use strict';
  var S1 = window.S1, chem = S1.chem, el = S1.util.el;
  var t = S1.t || function (s, v) { return v ? s.replace(/\{(\w+)\}/g, function (_, k) { return v[k]; }) : s; };
  var SVGNS = 'http://www.w3.org/2000/svg';

  /* ---------- shared helpers -------------------------------------------- */
  function sv(tag, attrs, text) {
    var n = document.createElementNS(SVGNS, tag), k;
    for (k in attrs) if (attrs[k] != null) n.setAttribute(k, attrs[k]);
    if (text != null) n.textContent = text;
    return n;
  }
  function F(x, n) { return chem.fmt(x, n || 3); }
  /** Number with a true minus sign. */
  function signed(x) { return (x < 0 ? '−' : '') + String(Math.round(Math.abs(x))); }
  /** Whole kJ, as in the given data. */
  function K(x) { return String(Math.round(x)); }
  /** Coefficient in an equation: 1 is left out, halves are shown as decimals (12.5). */
  function coef(c) { if (c === 1) return ''; return String(Math.round(c * 2) / 2); }
  /** One term of an equation: coefficient + formula, kept together on one line. */
  function term(c, f) { return '<span class="nowrap">' + coef(c) + chem.formula(f) + '</span>'; }
  function side(list) {
    return list.filter(function (x) { return x.c > 1e-9; }).map(function (x) { return term(x.c, x.f); }).join(' + ');
  }
  function equation(left, right) { return '<span class="chem r13-eq">' + side(left) + ' → ' + side(right) + '</span>'; }
  /** Amounts that are whole numbers or halves: 5, 3.5 (no padding zeros). */
  function H(x) { return String(Math.round(x * 2) / 2); }
  function subDigits(f) { return String(f).replace(/\d/g, function (c) { return '₀₁₂₃₄₅₆₇₈₉'[c]; }); }

  /* ---------- data --------------------------------------------------------
     x, y, z = numbers of C, H and O atoms. dHc in kJ mol⁻¹ (GIVEN data).
     ---------------------------------------------------------------------- */
  var ORGANIC;
  function organicTable() {
    ORGANIC = [
      { id: 'methane', name: t('methane'), f: 'CH4', x: 1, y: 4, z: 0, dHc: -891, kind: t('alkane') },
      { id: 'ethane', name: t('ethane'), f: 'C2H6', x: 2, y: 6, z: 0, dHc: -1561, kind: t('alkane') },
      { id: 'propane', name: t('propane'), f: 'C3H8', x: 3, y: 8, z: 0, dHc: -2219, kind: t('alkane') },
      { id: 'butane', name: t('butane'), f: 'C4H10', x: 4, y: 10, z: 0, dHc: -2878, kind: t('alkane') },
      { id: 'hexane', name: t('hexane'), f: 'C6H14', x: 6, y: 14, z: 0, dHc: -4163, kind: t('alkane') },
      { id: 'octane', name: t('octane'), f: 'C8H18', x: 8, y: 18, z: 0, dHc: -5470, kind: t('alkane') },
      { id: 'ethene', name: t('ethene'), f: 'C2H4', x: 2, y: 4, z: 0, dHc: -1411, kind: t('alkene') },
      { id: 'methanol', name: t('methanol'), f: 'CH3OH', x: 1, y: 4, z: 1, dHc: -726, kind: t('alcohol') },
      { id: 'ethanol', name: t('ethanol'), f: 'C2H5OH', x: 2, y: 6, z: 1, dHc: -1367, kind: t('alcohol') },
      { id: 'propanol', name: t('propan-1-ol'), f: 'C3H7OH', x: 3, y: 8, z: 1, dHc: -2021, kind: t('alcohol') },
      { id: 'butanol', name: t('butan-1-ol'), f: 'C4H9OH', x: 4, y: 10, z: 1, dHc: -2676, kind: t('alcohol') }
    ];
  }
  organicTable();
  var DH_CO_TO_CO2 = -283, DH_C_TO_CO2 = -394;   // given: CO + ½O2 → CO2 ; C + O2 → CO2

  /** Products when 1 mol of CxHyOz meets o2 mol of O2. Carbon gets the oxygen left after all H becomes H2O. */
  function burn(fuel, o2) {
    var h2o = fuel.y / 2;
    var A = Math.round(2 * o2 + fuel.z - h2o);    // O atoms available for carbon
    var x = fuel.x, c = 0, co = 0, co2 = 0, left = 0;
    if (A <= x) { co = A; c = x - A; }
    else if (A <= 2 * x) { co2 = A - x; co = 2 * x - A; }
    else { co2 = x; left = (A - 2 * x) / 2; }
    return { o2: o2, h2o: h2o, c: c, co: co, co2: co2, left: left, used: o2 - left };
  }
  function o2Complete(f) { return (2 * f.x + f.y / 2 - f.z) / 2; }
  function o2SootOnly(f) { return (f.y / 2 - f.z) / 2; }

  /* =======================================================================
     1. Combustion equation builder with an oxygen-supply slider
     ======================================================================= */
  S1.widgets.register('r1-3.combustion', function (w) {
    organicTable();
    var start = w.options.start || 'propane';
    var fuelSel = w.select({
      label: t('Fuel'), value: start, onChange: function () { setRange(true); },
      options: ORGANIC.map(function (o) { return { value: o.id, label: t('{name} ({formula})', { name: o.name, formula: subDigits(o.f) }) }; })
    });
    var o2 = w.slider({ label: t('Oxygen supplied per mole of fuel'), min: 0.5, max: 7, step: 0.5, value: 5, unit: 'mol', onInput: update });
    var wholeBtn = w.button(t('Show whole-number coefficients'), function () { whole = !whole; wholeBtn.textContent = whole ? t('Show per mole of fuel') : t('Show whole-number coefficients'); update(); });
    var whole = false;

    var eqBox = el('div', { class: 'r13-eqbox' });
    w.stage.appendChild(eqBox);
    var svg = w.svg('0 0 360 176', { label: t('Diagram of where each carbon atom of the fuel ends up (carbon dioxide, carbon monoxide or carbon), and a bar comparing the oxygen supplied with the oxygen needed for complete combustion. The same facts are in the readout.') });
    svg.classList.add('r13-svg');
    var note = el('p', { class: 'r13-note' });
    w.stage.appendChild(note);

    var setType = w.readoutItem(t('Type of combustion'), { text: true });
    var setO2 = w.readoutItem(t('Oxygen supplied'), { text: true });
    var setProd = w.readoutItem(t('Carbon products'), { text: true });
    var setE = w.readoutItem(t('Energy released'), { text: true });

    function fuel() { return ORGANIC.filter(function (o) { return o.id === fuelSel.value; })[0] || ORGANIC[2]; }
    function setRange(toComplete) {
      var f = fuel(), lo = o2SootOnly(f), full = o2Complete(f);
      o2.setRange(lo, full + 2, 0.5, true);
      if (toComplete) o2.set(full, true);
      update();
    }

    function update() {
      var f = fuel(), r = burn(f, o2.value), full = o2Complete(f);
      var left = [{ c: 1, f: f.f }, { c: r.used, f: 'O2' }];
      var right = [{ c: r.co2, f: 'CO2' }, { c: r.co, f: 'CO' }, { c: r.c, f: 'C' }, { c: r.h2o, f: 'H2O' }];
      var k = 1;
      if (whole) {
        var all = left.concat(right).map(function (x) { return x.c; });
        if (all.some(function (v) { return Math.abs(v - Math.round(v)) > 1e-9; })) k = 2;
        left.forEach(function (x) { x.c *= k; }); right.forEach(function (x) { x.c *= k; });
      }
      var html = '<p class="r13-eqlabel">' + (whole ? t('Balanced equation, whole-number coefficients') : t('Balanced equation, per mole of fuel')) + '</p>' +
        '<p class="r13-eqline">' + equation(left, right) + '</p>';
      if (r.left > 0) html += '<p class="r13-note">' + t('{n} mol of O₂ per mole of fuel is left over. Excess oxygen does not appear in the equation: it does not react.', { n: H(r.left) }) + '</p>';
      eqBox.innerHTML = html;

      var type;
      if (r.co === 0 && r.c === 0) type = r.left > 0 ? t('Complete (oxygen in excess)') : t('Complete (exactly enough oxygen)');
      else if (r.c === 0) type = r.co2 > 0 ? t('Incomplete: a mixture of CO₂ and CO') : t('Incomplete: carbon monoxide only');
      else type = r.co > 0 ? t('Incomplete: CO and carbon (soot)') : t('Incomplete: carbon (soot) only');
      setType(type);
      setO2(t('{s} mol (complete combustion needs {n} mol: {p}%)', { s: H(o2.value), n: H(full), p: Math.round(o2.value / full * 100) }));
      setProd(t('{a} CO₂, {b} CO, {c} C (mol per mol of fuel)', { a: r.co2, b: r.co, c: r.c }));
      var released = -f.dHc + r.co * DH_CO_TO_CO2 + r.c * DH_C_TO_CO2;   // kJ per mol of fuel (a positive number)
      setE(t('{e} kJ per mol of fuel ({p}% of complete combustion)', { e: K(released), p: Math.round(released / -f.dHc * 100) }));

      note.innerHTML = r.co + r.c === 0
        ? t('All {x} carbon atoms are fully oxidized to CO₂ and all the hydrogen becomes H₂O. ΔH<sub>c</sub> = {dh} kJ mol⁻¹ (given).', { x: f.x, dh: signed(f.dHc) })
        : t('The hydrogen still forms water: it is the carbon that runs short of oxygen. Each mole of CO not burned to CO₂ leaves 283 kJ unreleased, and each mole of C leaves 394 kJ (given data).');
      draw(f, r, full);
    }

    function draw(f, r, full) {
      svg.innerHTML = '';
      svg.appendChild(sv('text', { x: 4, y: 14, class: 'r13-svg__label' }, t('Where the {x} carbon atoms go', { x: f.x })));
      var n = f.x, size = Math.min(40, (352 - (n - 1) * 4) / n), gap = 4, x0 = 4;
      var kinds = [];
      for (var i = 0; i < r.co2; i++) kinds.push('co2');
      for (i = 0; i < r.co; i++) kinds.push('co');
      for (i = 0; i < r.c; i++) kinds.push('c');
      kinds.forEach(function (kd, j) {
        var x = x0 + j * (size + gap), g = sv('g', { class: 'r13-atom r13-atom--' + kd });
        g.appendChild(sv('rect', { x: x, y: 24, width: size, height: 34 }));
        g.appendChild(sv('text', { x: x + size / 2, y: 46, 'text-anchor': 'middle', 'data-i18n': 'off' }, kd === 'co2' ? 'CO₂' : kd === 'co' ? 'CO' : 'C'));
        svg.appendChild(g);
      });
      // oxygen bar
      var bx = 4, bw = 352, maxO = full + 2, X = function (v) { return bx + v / maxO * bw; };
      svg.appendChild(sv('text', { x: 4, y: 84, class: 'r13-svg__label' }, t('Oxygen supplied (mol per mol of fuel)')));
      svg.appendChild(sv('rect', { x: bx, y: 92, width: bw, height: 18, class: 'r13-bar__track' }));
      svg.appendChild(sv('rect', { x: bx, y: 92, width: Math.max(0, X(o2.value) - bx), height: 18, class: 'r13-bar__fill' }));
      var marks = [
        { v: o2SootOnly(f), text: t('C only'), up: false },
        { v: (o2SootOnly(f) + full) / 2, text: t('CO only'), up: true },
        { v: full, text: t('complete'), up: false }
      ];
      marks.forEach(function (m) {
        var xm = X(m.v);
        svg.appendChild(sv('line', { x1: xm, x2: xm, y1: 88, y2: 116, class: 'r13-bar__mark' }));
        var anchor = xm < 40 ? 'start' : xm > 320 ? 'end' : 'middle';
        svg.appendChild(sv('text', { x: xm, y: m.up ? 132 : 146, 'text-anchor': anchor, class: 'r13-svg__small' }, m.text + ' ' + H(m.v)));
      });
      svg.appendChild(sv('text', { x: 4, y: 168, class: 'r13-svg__small' }, t('Hydrogen: {h} mol H₂O per mol of fuel at every setting', { h: H(f.y / 2) })));
    }

    setRange(true);
    var startO2 = Number(w.options.o2);
    if (isFinite(startO2) && startO2 > 0) o2.set(startO2);
  });

  /* =======================================================================
     2. Fuel comparison chart
     ======================================================================= */
  var FUELS;
  function fuelTable() {
    // dens: g cm⁻³ for liquids and solids (GIVEN, typical values at 298 K); gases: null (from pV = nRT at 298 K, 100 kPa).
    FUELS = [
      { id: 'h2', name: t('hydrogen'), f: 'H2', group: t('not a fossil fuel'), dHc: -286, nC: 0, dens: null, state: 'g' },
      { id: 'ch4', name: t('methane (natural gas)'), f: 'CH4', group: t('fossil'), dHc: -891, nC: 1, dens: null, state: 'g' },
      { id: 'c3h8', name: t('propane (LPG)'), f: 'C3H8', group: t('fossil'), dHc: -2219, nC: 3, dens: null, state: 'g' },
      { id: 'c8h18', name: t('octane (petrol, from crude oil)'), f: 'C8H18', group: t('fossil'), dHc: -5470, nC: 8, dens: 0.703, state: 'l' },
      { id: 'coal', name: t('coal (modelled as pure carbon)'), f: 'C', group: t('fossil'), dHc: -394, nC: 1, dens: 1.35, state: 's' },
      { id: 'etoh', name: t('ethanol (biofuel)'), f: 'C2H5OH', group: t('biofuel'), dHc: -1367, nC: 2, dens: 0.789, state: 'l' },
      { id: 'meoh', name: t('methanol'), f: 'CH3OH', group: t('not a fossil fuel'), dHc: -726, nC: 1, dens: 0.792, state: 'l' }
    ];
  }
  fuelTable();
  var MCO2 = 12.01 + 2 * 16.00;   // 44.01 g mol⁻¹
  function fuelStats(fu) {
    var M = chem.molarMass(fu.f), spec = -fu.dHc / M;   // kJ g⁻¹
    var R = chem.constants.R, T = 298, p = 100;            // kPa, so V in dm³
    var rho = fu.dens != null ? fu.dens * 1000 : p * M / (R * T);   // g dm⁻³
    return { M: M, spec: spec, rho: rho, perDm3: spec * rho, co2: fu.nC * MCO2 / -fu.dHc * 1000 };   // g CO₂ per MJ
  }

  S1.widgets.register('r1-3.fuels', function (w) {
    fuelTable();
    var METRICS;
    function metricTable() {
      METRICS = {
        spec: { label: t('Energy per gram'), unit: 'kJ g⁻¹', axis: t('kJ released per gram of fuel'), get: function (s) { return s.spec; }, dp: 3 },
        dens: { label: t('Energy per dm³ (298 K, 100 kPa)'), unit: 'kJ dm⁻³', axis: t('kJ released per dm³ of fuel'), get: function (s) { return s.perDm3; }, dp: 3 },
        co2: { label: t('CO₂ per MJ released'), unit: 'g MJ⁻¹', axis: t('grams of CO₂ per MJ released'), get: function (s) { return s.co2; }, dp: 3 }
      };
    }
    metricTable();
    var metric = w.select({ label: t('Compare by'), value: w.options.start || 'spec', onChange: update,
      options: [{ value: 'spec', label: METRICS.spec.label }, { value: 'dens', label: METRICS.dens.label }, { value: 'co2', label: METRICS.co2.label }] });
    var sortSel = w.select({ label: t('Order'), value: 'value', onChange: update, options: [{ value: 'value', label: t('Largest first') }, { value: 'list', label: t('Fixed list') }] });
    var pick = w.select({ label: t('Show the working for'), value: 'ch4', onChange: update,
      options: FUELS.map(function (fu) { return { value: fu.id, label: fu.name }; }) });

    var ROW = 46;
    var cv = w.canvas({ height: function () { return FUELS.length * ROW + 34; }, label: t('Horizontal bar chart comparing seven fuels by the chosen quantity. Each bar is labelled with the fuel and its value; the values are also in the working below.') });
    var work = el('div', { class: 'r13-work' });
    w.stage.appendChild(work);
    var setTop = w.readoutItem(t('Highest'), { text: true });
    var setLow = w.readoutItem(t('Lowest'), { text: true });

    var rows = [];
    function update() {
      var m = METRICS[metric.value];
      rows = FUELS.map(function (fu) { var s = fuelStats(fu); return { fu: fu, s: s, v: m.get(s) }; });
      if (sortSel.value === 'value') rows.sort(function (a, b) { return b.v - a.v; });
      var ranked = rows.slice().sort(function (a, b) { return b.v - a.v; });
      setTop(t('{name}: {v} {u}', { name: ranked[0].fu.name, v: F(ranked[0].v, 3), u: m.unit }));
      var low = ranked[ranked.length - 1];
      setLow(t('{name}: {v} {u}', { name: low.fu.name, v: F(low.v, 3), u: m.unit }));
      cv.draw();
      showWork();
    }
    function showWork() {
      var fu = FUELS.filter(function (x) { return x.id === pick.value; })[0], s = fuelStats(fu), m = metric.value;
      var lines = [];
      var dh = '<i>ΔH</i><sub>c</sub>(' + chem.formula(fu.f) + ') = ' + signed(fu.dHc) + ' kJ mol<sup>−1</sup>';
      lines.push(t('Given: {dh}; <i>M</i> = {M} g mol<sup>−1</sup>', { dh: dh, M: s.M.toFixed(2) }));
      if (m === 'spec' || m === 'dens') lines.push(t('energy per gram = {e} kJ mol<sup>−1</sup> ÷ {M} g mol<sup>−1</sup> = <b>{v} kJ g<sup>−1</sup></b>', { e: K(-fu.dHc), M: s.M.toFixed(2), v: F(s.spec, 3) }));
      if (m === 'dens') {
        if (fu.dens != null) lines.push(t('density (given) = {d} g cm<sup>−3</sup> = {r} g dm<sup>−3</sup>', { d: fu.dens, r: F(s.rho, 3) }));
        else lines.push(t('gas density from <i>pV</i> = <i>nRT</i>: <i>ρ</i> = <i>pM</i> ÷ <i>RT</i> = (100 × {M}) ÷ (8.31 × 298) = {r} g dm<sup>−3</sup>', { M: s.M.toFixed(2), r: F(s.rho, 3) }));
        lines.push(t('energy per dm³ = {e} kJ g<sup>−1</sup> × {r} g dm<sup>−3</sup> = <b>{v} kJ dm<sup>−3</sup></b>', { e: F(s.spec, 3), r: F(s.rho, 3), v: F(s.perDm3, 3) }));
      }
      if (m === 'co2') {
        if (fu.nC === 0) lines.push(t('No carbon in the fuel, so burning it makes no CO₂: <b>0 g MJ<sup>−1</sup></b>. (Making the hydrogen may still release CO₂.)'));
        else lines.push(t('{n} mol CO₂ per mol of fuel; mass of CO₂ per MJ = {n} × 44.01 g ÷ {e} kJ × 1000 kJ = <b>{v} g MJ<sup>−1</sup></b>', { n: fu.nC, e: K(-fu.dHc), v: F(s.co2, 3) }));
      }
      work.innerHTML = '<p class="r13-eqlabel">' + t('Working for {name}', { name: fu.name }) + '</p>' +
        lines.map(function (l) { return '<div class="worked__math">' + l + '</div>'; }).join('') +
        '<p class="r13-note">' + (m === 'dens'
          ? t('Gases hold very little energy per dm³ unless they are compressed or liquefied. That is why petrol and diesel, which are liquids, are so convenient for vehicles.')
          : m === 'co2'
            ? t('The more hydrogen a fuel has for each carbon atom, the less CO₂ it releases for the same energy. Coal, which is mostly carbon, is worst; natural gas is the best fossil fuel.')
            : t('Hydrogen and methane release the most energy per gram. Alcohols release less, because their carbon is already partly oxidized (they contain oxygen).')) + '</p>';
    }

    cv.draw(function (ctx, W) {
      var m = METRICS[metric.value];
      var max = Math.max.apply(null, rows.map(function (r) { return r.v; })) || 1;
      var left = 6, top = 8;
      ctx.font = '12px ' + w.color('--font-mono');
      function valText(v) { return S1.chem.toSig(v, 3).replace(/^-/, '−') + ' ' + m.unit; }
      var lab = Math.max.apply(null, rows.map(function (r) { return ctx.measureText(valText(r.v)).width; }));
      var right = W - lab - 14;
      ctx.textBaseline = 'alphabetic';
      rows.forEach(function (r, i) {
        var y = top + i * ROW;
        ctx.fillStyle = w.color('--ink');
        ctx.textAlign = 'left';
        ctx.font = '13px ' + w.color('--font-body');
        ctx.fillText(r.fu.name + ' · ' + r.fu.group, left, y + 13, W - 12);
        var bw = Math.max(0, (right - left) * r.v / max);
        var isPick = r.fu.id === pick.value;
        ctx.fillStyle = w.color(isPick ? '--accent' : '--ink-2');
        ctx.fillRect(left, y + 19, Math.max(bw, r.v > 0 ? 2 : 0), 16);
        if (isPick) { ctx.strokeStyle = w.color('--ink'); ctx.lineWidth = 1; ctx.strokeRect(left + 0.5, y + 19.5, Math.max(bw, 2) - 1, 15); }
        ctx.fillStyle = w.color('--ink');
        ctx.font = '12px ' + w.color('--font-mono');
        ctx.fillText(valText(r.v), left + Math.max(bw, 2) + 6, y + 32);
      });
      ctx.fillStyle = w.color('--ink-2');
      ctx.font = '12px ' + w.color('--font-body');
      ctx.fillText(m.axis + ' · ' + t('ΔHc values are given data'), left, top + rows.length * ROW + 14, W - 12);
    });

    update();
  });

  /* =======================================================================
     3. Fuel cell diagram with a step-through
     ======================================================================= */
  S1.widgets.register('r1-3.fuelcell', function (w) {
    var CELLS = {
      'h2-acid': {
        fuel: 'H₂', anode: 'H2 -> 2H+ + 2e-', cathode: 'O2 + 4H+ + 4e- -> 2H2O', overall: '2H2 + O2 -> 2H2O',
        ion: 'H⁺', ionDir: 1, anodeOut: null, cathodeOut: 'H₂O', e: 2,
        note: t('In an acidic electrolyte, H⁺ ions carry the charge from the anode to the cathode. Water forms at the cathode.')
      },
      'h2-alk': {
        fuel: 'H₂', anode: 'H2 + 2OH- -> 2H2O + 2e-', cathode: 'O2 + 2H2O + 4e- -> 4OH-', overall: '2H2 + O2 -> 2H2O',
        ion: 'OH⁻', ionDir: -1, anodeOut: 'H₂O', cathodeOut: null, e: 2,
        note: t('In an alkaline electrolyte, OH⁻ ions carry the charge from the cathode to the anode. Water forms at the anode. The overall equation is the same as in the acidic cell.')
      },
      'meoh-acid': {
        fuel: 'CH₃OH', anode: 'CH3OH + H2O -> CO2 + 6H+ + 6e-', cathode: 'O2 + 4H+ + 4e- -> 2H2O', overall: '2CH3OH + 3O2 -> 2CO2 + 4H2O',
        ion: 'H⁺', ionDir: 1, anodeOut: 'CO₂', cathodeOut: 'H₂O', e: 6,
        note: t('Methanol is oxidized to CO₂. Water is a reactant at the anode, and 6 electrons are released per CH₃OH. To add the half-equations, multiply the anode one by 2 and the cathode one by 3, so both involve 12 electrons.')
      }
    };
    var fuelSel = w.select({ label: t('Fuel'), value: w.options.start === 'methanol' ? 'meoh' : 'h2', onChange: changed,
      options: [{ value: 'h2', label: t('Hydrogen') }, { value: 'meoh', label: t('Methanol') }] });
    var elecSel = w.select({ label: t('Electrolyte'), value: 'acid', onChange: changed,
      options: [{ value: 'acid', label: t('Acidic') }, { value: 'alk', label: t('Alkaline') }] });
    var prev = w.button(t('Previous step'), function () { step = Math.max(0, step - 1); update(); });
    var next = w.button(t('Next step'), function () { step = Math.min(STEPS().length - 1, step + 1); update(); }, { primary: true });
    var step = 0;

    var svg = w.svg('0 0 360 250', { label: t('Fuel cell diagram: the fuel enters at the anode on the left, oxygen enters at the cathode on the right, electrons flow through the external circuit from anode to cathode, and ions move through the electrolyte between them. The step text and half-equations are in the readout.') });
    svg.classList.add('r13-svg');
    var eqs = el('div', { class: 'r13-work' });
    w.stage.appendChild(eqs);
    var setStep = w.readoutItem(t('Step'), { text: true });
    var setE = w.readoutItem(t('Electrons per fuel molecule'));

    function key() { return (fuelSel.value === 'meoh' ? 'meoh' : 'h2') + '-' + elecSel.value; }
    function cell() { return CELLS[key()]; }
    function STEPS() {
      var c = cell();
      return [
        { hi: 'all', text: t('The whole cell. Press "Next step" to follow the reactions one at a time.') },
        { hi: 'anode', text: t('Anode (negative electrode): the fuel, {f}, is oxidized. It loses electrons.', { f: c.fuel }) },
        { hi: 'wire', text: t('The electrons flow through the external circuit from the anode to the cathode. This current does useful work, for example driving a motor.') },
        { hi: 'ion', text: c.ionDir > 0 ? t('H⁺ ions move through the electrolyte from the anode to the cathode. This completes the circuit.') : t('OH⁻ ions move through the electrolyte from the cathode to the anode. This completes the circuit.') },
        { hi: 'cathode', text: t('Cathode (positive electrode): oxygen is reduced. It gains the electrons that came round the circuit.') },
        { hi: 'all', text: t('Overall: add the half-equations so the electrons cancel. The products are the same as for combustion, but the energy is released as electricity, not mainly as heat.') }
      ];
    }
    function elecOptions() {
      return fuelSel.value === 'meoh' ? [{ value: 'acid', label: t('Acidic') }] : [{ value: 'acid', label: t('Acidic') }, { value: 'alk', label: t('Alkaline') }];
    }
    function changed() {
      // Methanol: only the acidic electrolyte is offered. setOptions calls changed() again only if the choice changes.
      elecSel.setOptions(elecOptions());
      update();
    }

    function arrow(x1, y1, x2, y2, cls) {
      var g = sv('g', { class: cls });
      g.appendChild(sv('line', { x1: x1, y1: y1, x2: x2, y2: y2 }));
      var a = Math.atan2(y2 - y1, x2 - x1), s = 7;
      g.appendChild(sv('path', { d: 'M' + x2 + ',' + y2 + ' L' + (x2 - s * Math.cos(a - 0.45)) + ',' + (y2 - s * Math.sin(a - 0.45)) + ' L' + (x2 - s * Math.cos(a + 0.45)) + ',' + (y2 - s * Math.sin(a + 0.45)) + ' Z' }));
      return g;
    }
    function on(part) { var h = STEPS()[step].hi; return h === 'all' || h === part; }
    function cls(base, part) { return base + (on(part) ? ' is-on' : ' is-dim'); }

    function draw() {
      var c = cell();
      svg.innerHTML = '';
      // external circuit
      var gw = sv('g', { class: cls('r13-fc__wire', 'wire') });
      gw.appendChild(sv('polyline', { points: '95,78 95,30 265,30 265,78', fill: 'none' }));
      gw.appendChild(sv('rect', { x: 150, y: 18, width: 60, height: 24, class: 'r13-fc__load' }));
      gw.appendChild(sv('text', { x: 180, y: 34, 'text-anchor': 'middle', class: 'r13-svg__small' }, t('load')));
      svg.appendChild(gw);
      var ga = arrow(108, 30, 142, 30, cls('r13-fc__arrow', 'wire')); svg.appendChild(ga);
      var gb = arrow(218, 30, 252, 30, cls('r13-fc__arrow', 'wire')); svg.appendChild(gb);
      svg.appendChild(sv('text', { x: 125, y: 56, 'text-anchor': 'middle', class: cls('r13-svg__label r13-fc__t', 'wire') }, t('e⁻ flow')));
      // electrolyte
      svg.appendChild(sv('rect', { x: 105, y: 78, width: 150, height: 120, class: cls('r13-fc__elyte', 'ion') }));
      svg.appendChild(sv('text', { x: 180, y: 96, 'text-anchor': 'middle', class: 'r13-svg__small' }, elecSel.value === 'acid' ? t('acidic electrolyte') : t('alkaline electrolyte')));
      // ion arrow
      var ia = c.ionDir > 0 ? arrow(125, 140, 235, 140, cls('r13-fc__arrow', 'ion')) : arrow(235, 140, 125, 140, cls('r13-fc__arrow', 'ion'));
      svg.appendChild(ia);
      svg.appendChild(sv('text', { x: 180, y: 130, 'text-anchor': 'middle', class: cls('r13-svg__label r13-fc__t', 'ion'), 'data-i18n': 'off' }, c.ion));
      // electrodes
      var gA = sv('g', { class: cls('r13-fc__electrode', 'anode') });
      gA.appendChild(sv('rect', { x: 85, y: 78, width: 20, height: 120 }));
      svg.appendChild(gA);
      var gC = sv('g', { class: cls('r13-fc__electrode', 'cathode') });
      gC.appendChild(sv('rect', { x: 255, y: 78, width: 20, height: 120 }));
      svg.appendChild(gC);
      svg.appendChild(sv('text', { x: 95, y: 216, 'text-anchor': 'middle', class: cls('r13-svg__label r13-fc__t', 'anode') }, t('anode (−)')));
      svg.appendChild(sv('text', { x: 265, y: 216, 'text-anchor': 'middle', class: cls('r13-svg__label r13-fc__t', 'cathode') }, t('cathode (+)')));
      svg.appendChild(sv('text', { x: 95, y: 232, 'text-anchor': 'middle', class: 'r13-svg__small' }, t('oxidation')));
      svg.appendChild(sv('text', { x: 265, y: 232, 'text-anchor': 'middle', class: 'r13-svg__small' }, t('reduction')));
      // inlets and outlets
      svg.appendChild(arrow(8, 110, 80, 110, cls('r13-fc__arrow', 'anode')));
      svg.appendChild(sv('text', { x: 8, y: 102, class: cls('r13-svg__label r13-fc__t', 'anode') }, t('{f} in', { f: c.fuel })));
      if (c.anodeOut) {
        svg.appendChild(arrow(80, 170, 8, 170, cls('r13-fc__arrow', 'anode')));
        svg.appendChild(sv('text', { x: 8, y: 162, class: cls('r13-svg__label r13-fc__t', 'anode') }, t('{p} out', { p: c.anodeOut })));
      }
      svg.appendChild(arrow(352, 110, 280, 110, cls('r13-fc__arrow', 'cathode')));
      svg.appendChild(sv('text', { x: 352, y: 102, 'text-anchor': 'end', class: cls('r13-svg__label r13-fc__t', 'cathode') }, t('O₂ in')));
      if (c.cathodeOut) {
        svg.appendChild(arrow(280, 170, 352, 170, cls('r13-fc__arrow', 'cathode')));
        svg.appendChild(sv('text', { x: 352, y: 162, 'text-anchor': 'end', class: cls('r13-svg__label r13-fc__t', 'cathode') }, t('{p} out', { p: c.cathodeOut })));
      }
    }

    function update() {
      var c = cell(), steps = STEPS();
      draw();
      setStep(t('{n} of {total}: {text}', { n: step + 1, total: steps.length, text: steps[step].text }));
      setE(String(c.e));
      prev.disabled = step === 0; next.disabled = step === steps.length - 1;
      var hi = steps[step].hi;
      function row(label, eq, part) {
        var mark = hi === 'all' || hi === part ? ' is-on' : '';
        return '<div class="r13-fc__row' + mark + '"><p class="r13-eqlabel">' + label + '</p><p class="r13-eqline"><span class="chem">' + eq + '</span></p></div>';
      }
      eqs.innerHTML = row(t('Anode (oxidation)'), c.anode, 'anode') + row(t('Cathode (reduction)'), c.cathode, 'cathode') + row(t('Overall'), c.overall, 'overall') +
        '<p class="r13-note">' + c.note + '</p>' +
        (fuelSel.value === 'meoh' ? '<p class="r13-note">' + t('Methanol cells are shown with an acidic electrolyte only. In an alkaline one, the CO₂ would react with the OH⁻ ions, which is beyond the syllabus.') + '</p>' : '');
      S1.enhance(eqs);
    }
    elecSel.setOptions(elecOptions());
    update();
  });
})();
