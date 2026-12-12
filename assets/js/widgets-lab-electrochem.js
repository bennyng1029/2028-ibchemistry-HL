/* ==========================================================================
   Widgets for Lab 16 — Voltaic cells and electrolysis (Reactivity 3.2).
   lab-electrochem.cell          Voltaic cell rig (core): pick two metal half-cells (Mg, Zn, Fe,
                                 Cu, Ag), the ion concentration in each, a salt bridge or none, and
                                 read a digital voltmeter. Readings go into a raw-data table; the
                                 analysis (anode, cathode, activity order) is shown on request.
                                 The comparison with textbook standard potentials, and the graph of
                                 measured against textbook voltage, are Additional HL.
   lab-electrochem.electrolysis  Electrolysis of CuSO4(aq) (Additional HL): copper cathode, copper
                                 or graphite anode, a chosen current and time, then weigh both
                                 electrodes before and after.
   Models.
   Cell: each half-cell has the textbook standard potential of M(n+)/M, shifted by the Nernst term
   (0.0592/n) log10[M(n+)] at 25 °C, plus a per-run systematic offset for the electrode surface
   (an oxide film on magnesium, partly oxidised Fe2+ solution, and so on), a small random junction
   potential and the voltmeter's reading noise. The voltmeter is digital, ±0.01 V. The reading is
   positive when the left electrode is the cathode (positive electrode) and negative when the leads
   are the other way round. With no salt bridge the circuit is incomplete and it reads 0.00 V.
   Textbook values used (V): Zn2+/Zn −0.76, Cu2+/Cu +0.34, Ag+/Ag +0.80, Mg2+/Mg −2.37,
   Fe2+/Fe −0.45.
   Electrolysis: the charge passed is Q = I t. The amount of copper deposited at the cathode is
   n(Cu) = Q / (2 F) with F = 96 500 C mol-1 and M(Cu) = 63.5 g mol-1. The cathode gain is a little
   below this (loose deposit lost on rinsing); the anode loss is a little above it (flakes of copper
   fall off). A graphite anode does not dissolve: oxygen forms instead. Weighing a damp electrode adds
   water. Balance rounding is ±0.01 g or ±0.001 g.
   Every visible string goes through t().
   ========================================================================== */
(function () {
  'use strict';
  var S1 = window.S1, el = S1.util.el;
  var t = S1.t || function (s, v) { return v ? s.replace(/\{(\w+)\}/g, function (_, k) { return v[k]; }) : s; };
  var MINUS = '−';

  function rand(a, b) { return a + Math.random() * (b - a); }
  function gauss() { var u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  function sgn(x) { return String(x).replace('-', MINUS); }
  function font(w, px, bold, mono) { return (bold ? '700 ' : '') + px + 'px ' + (w.color(mono ? '--font-mono' : '--font-body') || 'sans-serif'); }

  /* Textbook standard electrode potentials (V) and electrons per ion. */
  var METALS = {
    Mg: { E: -2.37, n: 2, ion: 'Mg²⁺' },
    Zn: { E: -0.76, n: 2, ion: 'Zn²⁺' },
    Fe: { E: -0.45, n: 2, ion: 'Fe²⁺' },
    Cu: { E: 0.34, n: 2, ion: 'Cu²⁺' },
    Ag: { E: 0.80, n: 1, ion: 'Ag⁺' }
  };
  var ORDER = ['Mg', 'Zn', 'Fe', 'Cu', 'Ag'];
  var CONCS = [1.0, 0.1, 0.01];
  var F = 96500, M_CU = 63.5;

  /* Model, kept free of the DOM so that it can be tested. */
  function newCellRun() {
    var bias = {
      Mg: rand(0.05, 0.13) + gauss() * 0.008,   // oxide film on the ribbon: looks less reactive
      Zn: rand(0.0, 0.04) + gauss() * 0.008,
      Fe: rand(0.01, 0.05) + gauss() * 0.008,   // some Fe2+ oxidised to Fe3+ in the solution
      Cu: gauss() * 0.01,
      Ag: gauss() * 0.01
    };
    return { bias: bias, junction: gauss() * 0.006 };
  }
  function halfPotential(run, m, c) { return METALS[m].E + run.bias[m] + (0.0592 / METALS[m].n) * Math.log(c) / Math.LN10; }
  /* Reading in V for left electrode L (conc cL) and right electrode R (conc cR). Positive when the
     left electrode is the positive one (the cathode). */
  function cellReading(run, L, cL, R, cR, bridge) {
    if (!bridge) return 0;
    var v = halfPotential(run, L, cL) - halfPotential(run, R, cR) + run.junction + gauss() * 0.004;
    return Math.round(v / 0.01) * 0.01;
  }
  function textbookDelta(L, R) { return Math.abs(METALS[L].E - METALS[R].E); }

  function newElectrolysisRun(o) {
    var I = o.setting * rand(0.93, 1.07), q = o.balance;
    var cu = M_CU, tSec = o.minutes * 60;
    var mTh = I * tSec * cu / (2 * F);
    var damp = o.damp;
    var cb = rand(6.2, 6.8), ab = rand(6.2, 6.8);
    var gain = mTh * (1 - rand(0.0, 0.05));
    var loss = o.anode === 'copper' ? mTh * (1 + rand(0.01, 0.07)) : 0;
    var cAfter = cb + gain + (damp ? rand(0.02, 0.08) : 0);
    var aAfter = ab - loss + (damp ? rand(0.02, 0.08) : 0);
    function r(x) { return Math.round(x / q) * q; }
    return { I: I, mTh: mTh, cBefore: r(cb), cAfter: r(cAfter), aBefore: r(ab), aAfter: r(aAfter), q: q };
  }

  S1.labModels = S1.labModels || {};
  S1.labModels['lab-electrochem'] = { METALS: METALS, newCellRun: newCellRun, cellReading: cellReading, textbookDelta: textbookDelta, newElectrolysisRun: newElectrolysisRun, halfPotential: halfPotential };

  function names() {
    return { Mg: t('Magnesium, Mg'), Zn: t('Zinc, Zn'), Fe: t('Iron, Fe'), Cu: t('Copper, Cu'), Ag: t('Silver, Ag') };
  }
  function concText(c) { return c === 1 ? t('1.0 mol dm⁻³') : c === 0.1 ? t('0.10 mol dm⁻³') : t('0.010 mol dm⁻³'); }
  function concShort(c) { return c === 1 ? '1.0' : c === 0.1 ? '0.10' : '0.010'; }

  /* ---------------------------------------------------------------- voltaic cell */
  S1.widgets.register('lab-electrochem.cell', function (w) {
    var NM = names();
    var optsM = ORDER.map(function (m) { return { value: m, label: NM[m] }; });
    var optsC = CONCS.map(function (c) { return { value: String(c), label: concText(c) }; });
    var L = 'Zn', R = 'Cu', cL = 1, cR = 1, bridge = true, flip = false, analyse = false;
    var run = newCellRun(), rows = [], shown = null, chart = null;

    var selL = w.select({ label: t('Left half-cell: metal'), value: L, options: optsM, onChange: function (v) { L = v; refresh(); } });
    var selCL = w.select({ label: t('Left half-cell: ion concentration'), value: '1', options: optsC, onChange: function (v) { cL = Number(v); refresh(); } });
    var selR = w.select({ label: t('Right half-cell: metal'), value: R, options: optsM, onChange: function (v) { R = v; refresh(); } });
    var selCR = w.select({ label: t('Right half-cell: ion concentration'), value: '1', options: optsC, onChange: function (v) { cR = Number(v); refresh(); } });
    var selB = w.select({ label: t('Salt bridge'), value: 'yes', options: [
      { value: 'yes', label: t('Filter paper soaked in KNO₃(aq)') }, { value: 'no', label: t('None (circuit not complete)') }],
      onChange: function (v) { bridge = v === 'yes'; refresh(); } });

    w.button(t('Take reading'), function () { take(); }, { primary: true });
    w.button(t('Swap voltmeter leads'), function () { flip = !flip; refresh(); });
    var btnAn = w.button(t('Show analysis'), function () { analyse = !analyse; after(); });
    w.button(t('New run'), function () { run = newCellRun(); rows = []; shown = null; analyse = false; refresh(); });

    var setMeter = w.readoutItem(t('Voltmeter'));
    var setLead = w.readoutItem(t('Leads'), { text: true });
    var setN = w.readoutItem(t('Readings'));
    var setRank = w.readoutItem(t('Order so far'), { text: true });

    var cv = w.canvas({ height: 270, label: t('Apparatus: two beakers, each with a metal strip in a solution of its own ions, joined by a salt bridge and by a wire through a voltmeter. After you press Take reading with the analysis shown, the drawing marks the anode and cathode and the direction of electron flow.') });
    var chartWrap = el('div', { 'data-level': 'ahl' });
    var chartBox = el('div', { class: 'ec-chart' });
    chartWrap.appendChild(chartBox);
    w.stage.appendChild(chartWrap);
    var tableBox = el('div', { class: 'table-scroll ec-table', tabindex: '0' });
    w.stage.appendChild(tableBox);

    function live() {                                   // the value on the meter right now (new noise each time)
      var v = cellReading(run, L, cL, R, cR, bridge);
      return flip ? -v : v;
    }
    var current = 0;
    function refresh() {
      current = live();
      shown = null;
      after();
    }
    function fmtV(v) { return sgn((Math.abs(v) < 0.005 ? 0 : v).toFixed(2)); }

    function take() {
      current = live();
      var same = L === R && cL === cR;
      rows.push({ L: L, cL: cL, R: R, cR: cR, bridge: bridge, V: current, flip: flip, same: same });
      shown = rows[rows.length - 1];
      after();
    }

    /* Deduce the positive and negative electrodes from one row: the lead sign tells us which. */
    function deduce(r) {
      if (!r.bridge || Math.abs(r.V) < 0.015) return null;
      var leftPos = (r.V > 0) !== r.flip;            // flipped leads reverse the sign of the reading
      return leftPos ? { cath: r.L, anod: r.R, cathSide: 'L' } : { cath: r.R, anod: r.L, cathSide: 'R' };
    }
    function standard(r) { return r.bridge && r.cL === 1 && r.cR === 1 && r.L !== r.R; }

    function ranking() {
      var score = {}, seen = {}, pairs = {}, np = 0;
      rows.forEach(function (r) {
        if (!standard(r)) return;
        var d = deduce(r); if (!d) return;
        score[d.anod] = (score[d.anod] || 0) + 1; score[d.cath] = (score[d.cath] || 0) - 1;
        seen[d.anod] = seen[d.cath] = true;
        var key = [r.L, r.R].sort().join('');
        if (!pairs[key]) { pairs[key] = true; np++; }
      });
      var ms = Object.keys(seen);
      if (ms.length < 2) return null;
      ms.sort(function (a, b) { return score[b] - score[a]; });
      return { list: ms, pairs: np };
    }

    function after() {
      var d = shown ? deduce(shown) : null;
      setMeter(t('{v} V', { v: fmtV(current) }));
      setLead(!bridge ? t('No salt bridge: the circuit is broken, so no current can flow.') : flip ? t('red lead on the right electrode, black lead on the left') : t('red lead on the left electrode, black lead on the right'));
      setN(String(rows.length));
      var rk = ranking();
      setRank(rk ? t(rk.pairs === 1 ? '{order} (from 1 pair with 1.0 mol dm⁻³ solutions; the most reactive metal is first)' : '{order} (from {n} pairs with 1.0 mol dm⁻³ solutions; the most reactive metal is first)', { order: rk.list.join(' > '), n: rk.pairs })
        : t('Record some readings for different metals, all at 1.0 mol dm⁻³ with a salt bridge.'));
      btnAn.textContent = analyse ? t('Hide analysis') : t('Show analysis');
      table(); plot(); cv.draw();
    }

    function table() {
      var h = '<table class="data"><caption>' + t('Raw data: voltmeter readings') + '</caption><thead><tr>' +
        '<th scope="col" class="num">' + t('Run') + '</th><th scope="col">' + t('Left half-cell') + '</th><th scope="col">' + t('Right half-cell') + '</th>' +
        '<th scope="col">' + t('Salt bridge') + '</th><th scope="col" class="num">' + t('Voltmeter reading / V') + '<br>' + t('±0.01 V') + '</th>';
      if (analyse) h += '<th scope="col">' + t('Positive electrode (cathode)') + '</th><th scope="col">' + t('Negative electrode (anode)') + '</th>' +
        '<th scope="col" class="num" data-level="ahl">' + t('Textbook ΔE⦵ / V') + '</th><th scope="col" class="num" data-level="ahl">' + t('Difference from textbook / %') + '</th>';
      h += '</tr></thead><tbody>';
      if (!rows.length) h += '<tr><td colspan="' + (analyse ? 9 : 5) + '">' + t('No readings yet. Press Take reading.') + '</td></tr>';
      rows.forEach(function (r, i) {
        h += '<tr><td class="num">' + (i + 1) + '</td><td>' + r.L + ' | ' + METALS[r.L].ion + ' ' + concShort(r.cL) + '</td><td>' + r.R + ' | ' + METALS[r.R].ion + ' ' + concShort(r.cR) + '</td>' +
          '<td>' + (r.bridge ? t('yes') : t('none')) + '</td><td class="num">' + fmtV(r.V) + '</td>';
        if (analyse) {
          var d = deduce(r), std = standard(r), tb = textbookDelta(r.L, r.R);
          h += '<td>' + (d ? d.cath : '–') + '</td><td>' + (d ? d.anod : '–') + '</td>';
          h += '<td class="num" data-level="ahl">' + (std ? tb.toFixed(2) : '–') + '</td>';
          h += '<td class="num" data-level="ahl">' + (std ? sgn(((Math.abs(r.V) - tb) / tb * 100).toFixed(1)) : '–') + '</td>';
        }
        h += '</tr>';
      });
      tableBox.innerHTML = h + '</tbody></table>';
      tableBox.scrollTop = tableBox.scrollHeight;
    }

    function plot() {
      if (!S1.chart) return;
      var pts = [];
      rows.forEach(function (r) { if (standard(r)) pts.push([textbookDelta(r.L, r.R), Math.abs(r.V)]); });
      var spec = {
        label: t('Graph of measured cell voltage against textbook cell voltage for the readings with 1.0 mol dm⁻³ solutions. The line shows where perfect agreement would fall.'), height: 250,
        x: { label: t('Textbook E⦵ difference / V'), min: 0, max: 3.5, step: 0.5, format: function (v) { return v.toFixed(1); } },
        y: { label: t('Measured cell voltage / V'), min: 0, max: 3.5, step: 0.5, format: function (v) { return v.toFixed(1); } },
        series: [{ type: 'line', width: 1, color: '--line-strong', name: t('perfect agreement'), data: [[0, 0], [3.5, 3.5]] }]
      };
      if (pts.length) spec.series.push({ type: 'scatter', data: pts, name: t('your readings') });
      else spec.series.push({ type: 'scatter', data: [[0, -100]] });
      if (chart) chart.update(spec); else chart = S1.chart.plot(chartBox, spec);
    }

    /* The apparatus drawing. */
    cv.draw(function (ctx, W, H) {
      var ink = w.color('--ink'), ink2 = w.color('--ink-2'), ink3 = w.color('--ink-3'), line = w.color('--line-strong'),
        surf = w.color('--surface'), surf2 = w.color('--surface-2'), soft = w.color('--accent-soft'), accent = w.color('--accent');
      var bw = Math.min(110, W * 0.3), bh = 100, gap = Math.max(40, W * 0.12);
      var x1 = W / 2 - gap / 2 - bw, x2 = W / 2 + gap / 2, base = H - 26, top = base - bh;
      var d = shown ? deduce(shown) : null;
      var showAn = analyse && d && shown && shown.bridge;
      ctx.lineJoin = 'round'; ctx.lineWidth = 2;
      function beaker(x, metal, c, side) {
        ctx.fillStyle = soft; ctx.fillRect(x, top + 26, bw, bh - 26);
        ctx.strokeStyle = ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(x, base); ctx.lineTo(x + bw, base); ctx.lineTo(x + bw, top); ctx.stroke();
        // electrode strip
        var ex = x + bw * (side === 'L' ? 0.2 : 0.68);
        ctx.fillStyle = surf; ctx.strokeStyle = ink; ctx.lineWidth = 1.5; ctx.fillRect(ex, top - 34, 12, bh - 10 + 34); ctx.strokeRect(ex, top - 34, 12, bh - 10 + 34);
        ctx.fillStyle = ink; ctx.font = font(w, 13, true, true); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.textAlign = side === 'L' ? 'left' : 'right';
        ctx.fillText(metal, side === 'L' ? ex + 18 : ex - 6, top + 46);
        ctx.textAlign = 'center';
        ctx.fillStyle = ink2; ctx.font = font(w, 11, false, true); ctx.textBaseline = 'alphabetic';
        ctx.fillText(METALS[metal].ion + ' ' + concShort(c), x + bw * (side === 'L' ? 0.62 : 0.4), base - 8);
        if (showAn) {
          var isCath = d.cathSide === side;
          ctx.fillStyle = ink; ctx.font = font(w, 11, true); ctx.fillText(isCath ? t('cathode (+)') : t('anode (−)'), x + bw / 2, base + 16);
        }
      }
      beaker(x1, L, cL, 'L'); beaker(x2, R, cR, 'R');
      // salt bridge
      var sy = top + 8;
      ctx.lineCap = 'round';
      ctx.strokeStyle = bridge ? line : ink3; ctx.lineWidth = bridge ? 9 : 2;
      if (bridge) {
        ctx.beginPath(); ctx.moveTo(x1 + bw * 0.8, top + 50); ctx.lineTo(x1 + bw * 0.8, sy); ctx.lineTo(x2 + bw * 0.2, sy); ctx.lineTo(x2 + bw * 0.2, top + 50); ctx.stroke();
        ctx.strokeStyle = surf; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(x1 + bw * 0.8, top + 50); ctx.lineTo(x1 + bw * 0.8, sy); ctx.lineTo(x2 + bw * 0.2, sy); ctx.lineTo(x2 + bw * 0.2, top + 50); ctx.stroke();
        ctx.fillStyle = ink3; ctx.font = font(w, 10); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
        ctx.fillText(t('salt bridge'), W / 2, sy + 15);
      } else {
        ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(x1 + bw * 0.8, sy); ctx.lineTo(x2 + bw * 0.2, sy); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = ink3; ctx.font = font(w, 10); ctx.textAlign = 'center'; ctx.fillText(t('no salt bridge'), W / 2, sy + 15);
      }
      // wire and voltmeter
      var wy = 20, ex1 = x1 + bw * 0.2 + 6, ex2 = x2 + bw * 0.68 + 6;
      ctx.lineCap = 'butt'; ctx.strokeStyle = ink; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(ex1, top - 34); ctx.lineTo(ex1, wy); ctx.lineTo(W / 2 - 24, wy); ctx.moveTo(W / 2 + 24, wy); ctx.lineTo(ex2, wy); ctx.lineTo(ex2, top - 34); ctx.stroke();
      ctx.fillStyle = surf; ctx.beginPath(); ctx.arc(W / 2, wy, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = ink; ctx.font = font(w, 11, true, true); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(fmtV(current), W / 2, wy - 2); ctx.font = font(w, 9, false, true); ctx.fillStyle = ink3; ctx.fillText('V', W / 2, wy + 9);
      // lead colours: marked by words, not by colour alone
      ctx.fillStyle = ink2; ctx.font = font(w, 10, true); ctx.textBaseline = 'alphabetic';
      var redX = flip ? ex2 : ex1, blkX = flip ? ex1 : ex2;
      ctx.textAlign = 'center'; ctx.fillText(t('red'), redX, wy - 8); ctx.fillText(t('black'), blkX, wy - 8);
      // electrons and ions
      if (showAn) {
        var fromX = d.cathSide === 'L' ? ex2 : ex1, toX = d.cathSide === 'L' ? ex1 : ex2, mx = (fromX + toX) / 2, dir = Math.sign(toX - fromX);
        ctx.strokeStyle = accent; ctx.fillStyle = accent; ctx.lineWidth = 2;
        var s = fromX + dir * 14, e2 = fromX + dir * Math.min(Math.abs(toX - fromX) * 0.28, 52);
        ctx.beginPath(); ctx.moveTo(s, wy + 11); ctx.lineTo(e2, wy + 11); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(e2, wy + 11); ctx.lineTo(e2 - dir * 6, wy + 7); ctx.lineTo(e2 - dir * 6, wy + 15); ctx.closePath(); ctx.fill();
        ctx.font = font(w, 11, true, true); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
        ctx.fillText(t('e⁻'), (s + e2) / 2, wy + 28);
        // anions in the bridge go to the anode side, cations to the cathode side
        ctx.fillStyle = ink2; ctx.font = font(w, 10, false, true);
        ctx.fillText(d.cathSide === 'L' ? t('NO₃⁻ →') : t('← NO₃⁻'), W / 2, sy - 6 + 0);
        ctx.fillText(d.cathSide === 'L' ? t('← K⁺') : t('K⁺ →'), W / 2, sy + 28);
      }
    });

    refresh();
    w.onCleanup(function () { if (chart) chart.destroy(); });
  });

  /* ---------------------------------------------------------------- electrolysis (AHL) */
  S1.widgets.register('lab-electrochem.electrolysis', function (w) {
    var anode = 'copper', setting = 0.4, minutes = 20, balance = 0.01, damp = false;
    var run, hist = [], phase = 'ready', elapsed = 0, ammeter = 0, iSum = 0, iN = 0, chart = null, lastTick = 0;

    w.select({ label: t('Anode (positive electrode)'), value: anode, options: [
      { value: 'copper', label: t('Copper') }, { value: 'graphite', label: t('Graphite (inert)') }],
      onChange: function (v) { anode = v; fresh(); } });
    w.select({ label: t('Current setting'), value: '0.4', options: [
      { value: '0.2', label: t('about 0.20 A') }, { value: '0.4', label: t('about 0.40 A') }, { value: '0.6', label: t('about 0.60 A') }],
      onChange: function (v) { setting = Number(v); fresh(); } });
    w.select({ label: t('Time'), value: '20', options: [
      { value: '10', label: t('10 min') }, { value: '20', label: t('20 min') }, { value: '30', label: t('30 min') }],
      onChange: function (v) { minutes = Number(v); fresh(); } });
    w.select({ label: t('Balance'), value: '0.01', options: [
      { value: '0.01', label: t('2 d.p., ±0.01 g') }, { value: '0.001', label: t('3 d.p., ±0.001 g') }],
      onChange: function (v) { balance = Number(v); fresh(); } });
    w.select({ label: t('Before weighing again'), value: 'dry', options: [
      { value: 'dry', label: t('Rinse, then dry fully with propanone and warm air') }, { value: 'damp', label: t('Rinse with water and weigh at once (damp)') }],
      onChange: function (v) { damp = v === 'damp'; fresh(); } });

    var btnRun = w.button(t('Start electrolysis'), function () { if (phase === 'ready') { phase = 'running'; lastTick = 0; loop.start(true); } else if (phase === 'running') { loop.stop(); phase = 'paused'; } else if (phase === 'paused') { phase = 'running'; loop.start(true); } after(); }, { primary: true });
    w.button(t('Skip to the end'), function () { if (phase === 'done' || phase === 'weighed') return; loop.stop(); phase = 'running'; advance(minutes * 60 - elapsed); }, {});
    var btnW = w.button(t('Remove, dry and weigh the electrodes'), function () { if (phase !== 'done') return; weigh(); });
    w.button(t('New electrodes'), function () { fresh(); });
    w.button(t('Clear table'), function () { hist = []; after(); });

    var setTime = w.readoutItem(t('Time'));
    var setI = w.readoutItem(t('Ammeter'));
    var setMeanI = w.readoutItem(t('Mean current'));
    var setC = w.readoutItem(t('Cathode before'));
    var setA = w.readoutItem(t('Anode before'));
    var setObs = w.readoutItem(t('Observations'), { text: true });

    var cv = w.canvas({ height: 230, label: t('Apparatus: a beaker of blue copper(II) sulfate solution with two electrodes connected to a direct-current supply through an ammeter. The negative electrode is the cathode and the positive electrode is the anode. Arrows show the direction of electron flow in the wire and the movement of copper ions.') });
    var chartBox = el('div', { class: 'ec-chart' });
    w.stage.appendChild(chartBox);
    var tableBox = el('div', { class: 'table-scroll ec-table', tabindex: '0' });
    w.stage.appendChild(tableBox);

    var loop = w.loop(function (dt) { advance(dt * 240); });

    function advance(sim) {
      var end = minutes * 60;
      while (sim > 0 && elapsed < end) {
        var d = Math.min(sim, 30 - (elapsed % 30) || 30, end - elapsed);
        elapsed += d; sim -= d;
        if (Math.abs(elapsed / 30 - Math.round(elapsed / 30)) < 1e-9 || elapsed >= end) { ammeter = Math.round((run.I + gauss() * 0.004) / 0.01) * 0.01; iSum += ammeter; iN++; }
      }
      if (elapsed >= end - 1e-9) { elapsed = end; loop.stop(); phase = 'done'; }
      after();
    }

    function fresh() {
      loop.stop();
      run = newElectrolysisRun({ anode: anode, setting: setting, minutes: minutes, balance: balance, damp: damp });
      phase = 'ready'; elapsed = 0; iSum = 0; iN = 0; ammeter = 0;
      after();
    }

    function weigh() {
      hist.push({ anode: anode, I: iSum / iN, min: minutes, cb: run.cBefore, ca: run.cAfter, ab: run.aBefore, aa: run.aAfter, q: run.q });
      phase = 'weighed';
      after();
    }

    function dp() { return run.q === 0.01 ? 2 : 3; }
    function f(x) { return sgn(x.toFixed(dp())); }
    function fs(x) { return sgn((x >= 0 ? '+' : '') + x.toFixed(dp())); }

    function after() {
      var mean = iN ? iSum / iN : null;
      setTime(t('{m} min {s} s', { m: Math.floor(elapsed / 60), s: Math.round(elapsed % 60) }));
      setI(phase === 'ready' ? t('0.00 A') : t('{i} A', { i: ammeter.toFixed(2) }));
      setMeanI(mean === null ? t('not yet') : t('{i} A', { i: mean.toFixed(2) }));
      setC(t('{m} g', { m: f(run.cBefore) }));
      setA(t('{m} g', { m: f(run.aBefore) }));
      var cu = anode === 'copper';
      var obs;
      if (phase === 'ready') obs = t('Both electrodes have been weighed and cleaned. The solution is blue. Start the electrolysis.');
      else if (phase === 'weighed') obs = cu ? t('Cathode: pink-brown copper deposit. Anode: thinner, dull surface, with a little dark copper sludge on the bottom of the beaker. The solution is just as blue as before.')
        : t('Cathode: pink-brown copper deposit. Anode: unchanged, but bubbles of a colourless gas formed on it (oxygen). The blue solution is paler.');
      else obs = cu ? t('Cathode: a pink-brown layer is forming. Anode: the surface turns dull. The solution stays blue.')
        : t('Cathode: a pink-brown layer is forming. Anode: bubbles of gas. The blue colour fades slowly.');
      setObs(obs);
      btnRun.textContent = phase === 'running' ? t('Pause') : phase === 'paused' ? t('Continue') : phase === 'ready' ? t('Start electrolysis') : t('Run finished');
      btnRun.disabled = phase === 'done' || phase === 'weighed';
      btnW.disabled = phase !== 'done';
      table(); plot(); cv.draw();
    }

    function table() {
      var h = '<table class="data"><caption>' + t('Raw data: masses of the electrodes') + '</caption><thead><tr>' +
        '<th scope="col" class="num">' + t('Run') + '</th><th scope="col">' + t('Anode') + '</th><th scope="col" class="num">' + t('Mean current / A') + '<br>' + t('±0.01 A') + '</th><th scope="col" class="num">' + t('Time / min') + '</th>' +
        '<th scope="col" class="num">' + t('Cathode before / g') + '</th><th scope="col" class="num">' + t('Cathode after / g') + '</th><th scope="col" class="num">' + t('Cathode change / g') + '</th>' +
        '<th scope="col" class="num">' + t('Anode before / g') + '</th><th scope="col" class="num">' + t('Anode after / g') + '</th><th scope="col" class="num">' + t('Anode change / g') + '</th></tr></thead><tbody>';
      if (!hist.length) h += '<tr><td colspan="10">' + t('No results yet. Run the electrolysis, then remove, dry and weigh the electrodes.') + '</td></tr>';
      hist.forEach(function (r, i) {
        var d = r.q === 0.01 ? 2 : 3;
        function ff(x) { return sgn(x.toFixed(d)); }
        function fc(x) { return sgn((x >= -1e-9 ? '+' : '') + x.toFixed(d)); }
        h += '<tr><td class="num">' + (i + 1) + '</td><td>' + (r.anode === 'copper' ? t('copper') : t('graphite')) + '</td><td class="num">' + r.I.toFixed(2) + '</td><td class="num">' + r.min + '</td>' +
          '<td class="num">' + ff(r.cb) + '</td><td class="num">' + ff(r.ca) + '</td><td class="num">' + fc(r.ca - r.cb) + '</td>' +
          '<td class="num">' + ff(r.ab) + '</td><td class="num">' + ff(r.aa) + '</td><td class="num">' + fc(r.aa - r.ab) + '</td></tr>';
      });
      tableBox.innerHTML = h + '</tbody></table>';
      tableBox.scrollTop = tableBox.scrollHeight;
    }

    function plot() {
      if (!S1.chart) return;
      var cuPts = [], grPts = [];
      hist.forEach(function (r) { var p = [Math.max(0, r.ab - r.aa), r.ca - r.cb]; (r.anode === 'copper' ? cuPts : grPts).push(p); });
      var series = [{ type: 'line', width: 1, color: '--line-strong', name: t('gain = loss'), data: [[0, 0], [0.5, 0.5]] }];
      if (cuPts.length) series.push({ type: 'scatter', data: cuPts, name: t('copper anode') });
      if (grPts.length) series.push({ type: 'scatter', data: grPts, name: t('graphite anode'), color: '--ink-2' });
      if (series.length === 1) series.push({ type: 'scatter', data: [[0, -100]] });
      var spec = {
        label: t('Graph of the mass gained by the cathode against the mass lost by the anode for each run. The line shows where the two would be equal.'), height: 250,
        x: { label: t('Mass lost by the anode / g'), min: 0, max: 0.5, step: 0.1, format: function (v) { return v.toFixed(1); } },
        y: { label: t('Mass gained by the cathode / g'), min: 0, max: 0.5, step: 0.1, format: function (v) { return v.toFixed(1); } },
        series: series
      };
      if (chart) chart.update(spec); else chart = S1.chart.plot(chartBox, spec);
    }

    cv.draw(function (ctx, W, H) {
      var ink = w.color('--ink'), ink2 = w.color('--ink-2'), ink3 = w.color('--ink-3'), line = w.color('--line-strong'),
        surf = w.color('--surface'), soft = w.color('--accent-soft'), accent = w.color('--accent');
      var cu = anode === 'copper', bw = Math.min(190, W * 0.6), bh = 100, bx = W / 2 - bw / 2, base = H - 30, top = base - bh;
      var cx = bx + bw * 0.22, ax = bx + bw * 0.78;
      // supply
      var sy = 26;
      ctx.lineJoin = 'round'; ctx.lineWidth = 1.5; ctx.strokeStyle = ink; ctx.fillStyle = surf;
      var sw = 74, sx = W / 2 - sw / 2;
      ctx.fillRect(sx, sy - 16, sw, 32); ctx.strokeRect(sx, sy - 16, sw, 32);
      ctx.fillStyle = ink; ctx.font = font(w, 10, true); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(t('DC supply'), W / 2, sy - 5);
      ctx.font = font(w, 11, true, true); ctx.fillText(phase === 'ready' ? t('0.00 A') : t('{i} A', { i: ammeter.toFixed(2) }), W / 2, sy + 8);
      ctx.fillStyle = ink2; ctx.font = font(w, 11, true, true);
      ctx.fillText('−', sx + 9, sy); ctx.fillText('+', sx + sw - 9, sy);
      // wires
      ctx.strokeStyle = ink; ctx.beginPath();
      ctx.moveTo(sx, sy); ctx.lineTo(cx, sy); ctx.lineTo(cx, top - 30);
      ctx.moveTo(sx + sw, sy); ctx.lineTo(ax, sy); ctx.lineTo(ax, top - 30); ctx.stroke();
      // beaker and solution
      var fade = !cu && phase !== 'ready' ? Math.min(1, elapsed / (minutes * 60)) * 0.5 : 0;
      ctx.fillStyle = soft; ctx.fillRect(bx, top + 14, bw, bh - 14);
      if (fade > 0) { ctx.globalAlpha = fade; ctx.fillStyle = surf; ctx.fillRect(bx, top + 14, bw, bh - 14); ctx.globalAlpha = 1; }
      ctx.strokeStyle = ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(bx, top); ctx.lineTo(bx, base); ctx.lineTo(bx + bw, base); ctx.lineTo(bx + bw, top); ctx.stroke();
      // electrodes
      var done = phase === 'weighed' || phase === 'done' || phase === 'running' || phase === 'paused';
      var prog = Math.min(1, elapsed / (minutes * 60));
      ctx.lineWidth = 1.5;
      function strip(x, thick, extra) {
        ctx.fillStyle = surf; ctx.strokeStyle = ink;
        var tw = thick; ctx.fillRect(x - tw / 2, top - 30, tw, bh + 22); ctx.strokeRect(x - tw / 2, top - 30, tw, bh + 22);
      }
      strip(cx, 8 + prog * 5);
      strip(ax, cu ? 12 - prog * 4 : 12);
      ctx.fillStyle = ink; ctx.font = font(w, 11, true); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
      ctx.fillText(t('cathode (−)'), cx, base + 16);
      ctx.fillText(t('anode (+)'), ax, base + 16);
      ctx.fillStyle = ink2; ctx.font = font(w, 10, false, true);
      ctx.textAlign = 'left'; ctx.fillText('Cu', cx + 12, top + 40); ctx.textAlign = 'right'; ctx.fillText(cu ? 'Cu' : 'C', ax - 12, top + 40); ctx.textAlign = 'center';
      ctx.fillStyle = ink3; ctx.font = font(w, 10);
      ctx.fillText(t('CuSO₄(aq)'), W / 2, top + 64);
      // bubbles on graphite
      if (!cu && phase !== 'ready') { ctx.strokeStyle = ink2; ctx.lineWidth = 1; for (var b = 0; b < 5; b++) { ctx.beginPath(); ctx.arc(ax + (b % 2 ? 10 : -10), top + 50 - b * 8 - (elapsed % 7), 2.5, 0, Math.PI * 2); ctx.stroke(); } }
      // electron arrow: from the anode through the supply to the cathode
      if (phase !== 'ready') {
        ctx.strokeStyle = accent; ctx.fillStyle = accent; ctx.lineWidth = 2;
        var y = sy - 10, x0 = ax - 6, x1 = sx + sw + 8;
        ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x1, y); ctx.lineTo(x1 + 6, y - 4); ctx.lineTo(x1 + 6, y + 4); ctx.closePath(); ctx.fill();
        ctx.font = font(w, 10, true, true); ctx.textAlign = 'center'; ctx.fillText(t('e⁻'), (x0 + x1) / 2, y - 4);
      }
    });

    fresh();
    w.onCleanup(function () { loop.stop(); if (chart) chart.destroy(); });
  });
})();
