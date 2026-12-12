/* ==========================================================================
   Widgets for Lab 12 — Verifying Hess's law by experiment (Reactivity 1.2.2).
   lab-hess-law.rig     Virtual calorimetry: add magnesium (or magnesium oxide) to
                        hydrochloric acid in a cup, log temperature against time,
                        plot it live with S1.chart, extrapolate the cooling line back
                        to the moment of mixing, and calculate the enthalpy change.
   lab-hess-law.cycle   The energy cycle: combine the two measured enthalpy changes with
                        the enthalpy of formation of water (textbook value −286 kJ mol⁻¹)
                        to get that of magnesium oxide, with uncertainty and percentage error
                        against the textbook value (about −602 kJ mol⁻¹). Drawn to scale.

   Model. A well-stirred solution of mass V × 1.00 g with a vessel heat capacity, losing heat
   to the room by Newton's law (dT/dt = Q'/C − κ(T − T_room)). The solid is added at 150 s
   and releases its heat exponentially (time constant about 25 s for Mg pieces, about 45 s
   for MgO powder). The hidden model values per mole of the solid are
       Mg(s)  + 2HCl(aq) -> MgCl2(aq) + H2(g)     −467 kJ mol⁻¹
       MgO(s) + 2HCl(aq) -> MgCl2(aq) + H2O(l)    −151 kJ mol⁻¹
   (chosen to be consistent with tabulated enthalpies of formation; they are model values
   for this lab, not data-booklet values). With ΔHf(H2O(l)) = −286 these give
   −467 − (−151) + (−286) = −602 kJ mol⁻¹ for MgO, the textbook value.
   Systematic effects built in: heat loss (largest for a beaker or no lid), heat absorbed by
   the vessel, the real heat capacity of the solution being a little below 4.18 J g⁻¹ K⁻¹ ×
   1.00 g cm⁻³, an oxide coat on uncleaned Mg, and old MgO that has taken up water.
   Random effects: balance and cylinder reading, thermometer noise, room temperature.
   Every visible string goes through t().
   ========================================================================== */
(function () {
  'use strict';
  var S1 = window.S1, el = S1.util.el;
  var t = S1.t || function (s, v) { return v ? s.replace(/\{(\w+)\}/g, function (_, k) { return v[k]; }) : s; };
  var MINUS = '−';
  var TADD = 150, TEND = 600, C_WATER = 4.18, DH_WATER = -286, DH_LIT = -602;
  var M_MG = 24.31, M_MGO = 40.30, M_MGOH2 = 58.32;

  var STORE = S1.hessLab = S1.hessLab || { mg: null, mgo: null };

  function rand(a, b) { return a + Math.random() * (b - a); }
  function gauss() { var u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  function sgn(x) { return String(x).replace('-', MINUS); }
  function num(x, dp) { return sgn(Number(x).toFixed(dp)); }
  function font(w, px, bold, mono) { return (bold ? '700 ' : '') + px + 'px ' + (w.color(mono ? '--font-mono' : '--font-body') || 'sans-serif'); }

  /* ------------------------------------------------------------------ rig */
  S1.widgets.register('lab-hess-law.rig', function (w) {
    var REACT = {
      mg: { name: t('Magnesium + hydrochloric acid'), solid: t('magnesium ribbon'), M: M_MG, dH: -467, tau: [18, 32],
            min: 0.10, max: 0.40, def: 0.20, step: 0.01 },
      mgo: { name: t('Magnesium oxide + hydrochloric acid'), solid: t('magnesium oxide powder'), M: M_MGO, dH: -151, tau: [35, 60],
             min: 0.30, max: 1.50, def: 0.60, step: 0.01 }
    };
    var reac = w.options.reaction === 'mgo' ? 'mgo' : 'mg', speed = 30, processed = false;

    var selR = w.select({ label: t('Reaction'), value: reac, options: [
      { value: 'mg', label: t('Experiment 1: Mg + HCl') }, { value: 'mgo', label: t('Experiment 2: MgO + HCl') }],
      onChange: function (v) { reac = v; setMass(); fillPrep(); reset(); } });
    var selC = w.select({ label: t('Hydrochloric acid concentration'), value: '1.00', options: [
      { value: '0.50', label: t('0.50 mol dm⁻³') }, { value: '1.00', label: t('1.00 mol dm⁻³') }, { value: '2.00', label: t('2.00 mol dm⁻³') }], onChange: reset });
    var selV = w.select({ label: t('Volume of acid (measuring cylinder, ±0.5 cm³)'), value: '50', options: [
      { value: '25', label: t('25.0 cm³') }, { value: '50', label: t('50.0 cm³') }], onChange: reset });
    var massSl = w.slider({ label: t('Mass of solid (balance, ±0.01 g)'), min: REACT[reac].min, max: REACT[reac].max, step: 0.01, value: REACT[reac].def, unit: 'g', onInput: reset });
    var selPrep = w.select({ label: t('Sample'), value: '0', options: [{ value: '0', label: '' }], onChange: reset });
    var selVes = w.select({ label: t('Vessel'), value: 'lid', options: [
      { value: 'lid', label: t('Polystyrene cup with a lid') }, { value: 'nolid', label: t('Polystyrene cup, no lid') }, { value: 'glass', label: t('Glass beaker') }], onChange: reset });
    var selTh = w.select({ label: t('Thermometer'), value: 'digital', options: [
      { value: 'digital', label: t('Digital probe (±0.1 °C)') }, { value: 'glass', label: t('Glass, 1 °C divisions (±0.5 °C)') }], onChange: reset });
    w.select({ label: t('Clock speed'), value: '30', options: [
      { value: '10', label: t('10 × real time') }, { value: '30', label: t('30 × real time') }, { value: '60', label: t('60 × real time') }],
      onChange: function (v) { speed = Number(v); } });
    var fitSl = w.slider({ label: t('Cooling line starts at'), min: 180, max: 480, step: 30, value: 300, unit: 's', onInput: function () { after(); } });

    var btnGo = w.button(t('Start'), function () { if (run.done) return; if (going) { loop.stop(); going = false; } else { loop.start(true); going = true; } label(); }, { primary: true });
    w.button(t('Run to the end'), function () { loop.stop(); going = false; while (!run.done) step(0.1); after(); label(); });
    w.button(t('New run'), function () { reset(); });
    var btnProc = w.button(t('Process the data'), function () { processed = !processed; after(); });
    w.button(t('Keep this result for the energy cycle'), function () { keep(); });

    function setMass() {
      var R = REACT[reac];
      massSl.setRange(R.min, R.max, R.step, true); massSl.set(R.def, true);
    }
    function fillPrep() {
      if (reac === 'mg') selPrep.setOptions([{ value: '0', label: t('Ribbon cleaned with sandpaper') }, { value: '1', label: t('Ribbon not cleaned') }], '0');
      else selPrep.setOptions([{ value: '0', label: t('Fresh, dry powder') }, { value: '1', label: t('Old powder left open to the air') }], '0');
    }

    var setTime = w.readoutItem(t('Time'));
    var setTemp = w.readoutItem(t('Thermometer'));
    var setSeen = w.readoutItem(t('What you see'));
    var setN = w.readoutItem(t('Readings'));

    var cv = w.canvas({ height: 220, label: t('Apparatus: a cup of hydrochloric acid with a thermometer. The solid is added after 150 seconds. Bubbles show hydrogen gas being made; a pile at the bottom shows solid that has not yet reacted.') });
    var chartBox = el('div', { class: 'hs-chart' });
    w.stage.appendChild(chartBox);
    var status = el('p', { class: 'hs-status', role: 'status', 'aria-live': 'polite' });
    w.stage.appendChild(status);
    var procBox = el('div', { class: 'hs-proc table-scroll' });
    w.stage.appendChild(procBox);
    var tableBox = el('div', { class: 'table-scroll hs-table', tabindex: '0' });
    w.stage.appendChild(tableBox);

    var run, going = false, chart = null, lastCalc = null;
    var loop = w.loop(function (dt) { var sim = dt * speed, n = Math.ceil(sim / 0.1); for (var i = 0; i < n && !run.done; i++) step(sim / n); after(); if (run.done) { loop.stop(); going = false; label(); } });

    function label() { btnGo.textContent = run.done ? t('Run finished') : going ? t('Pause') : (run.time > 0 ? t('Continue') : t('Start')); btnGo.disabled = run.done; }

    /* A fresh run: every hidden quantity is drawn here. */
    function reset() {
      loop.stop(); going = false; processed = false; lastCalc = null; status.textContent = '';
      var R = REACT[reac], V = Number(selV.value), c = Number(selC.value), m = massSl.value;
      var digital = selTh.value === 'digital', ves = selVes.value, prep = selPrep.value === '1';
      var mAct = m + rand(-0.005, 0.005), Vact = V + gauss() * 0.25;
      var comps;                                            // what the weighed solid is really made of
      if (reac === 'mg') {
        var p = prep ? rand(0.93, 0.98) : rand(0.995, 1.0);   // oxide coat on uncleaned ribbon
        comps = [{ n: mAct * p / M_MG, dH: -467 }, { n: mAct * (1 - p) / M_MGO, dH: -151 }];
      } else {
        var q = prep ? rand(0.86, 0.94) : rand(0.985, 1.0);   // old powder: some Mg(OH)2 formed
        comps = [{ n: mAct * q / M_MGO, dH: -151 }, { n: mAct * (1 - q) / M_MGOH2, dH: -114 }];
      }
      var nTot = comps[0].n + comps[1].n, nHCl = c * Vact / 1000;
      var scale = Math.min(1, (nHCl / 2) / nTot);           // fraction of the solid that can react
      var Q = (comps[0].n * -comps[0].dH + comps[1].n * -comps[1].dH) * 1000 * scale;
      var T0 = 20 + rand(-1.5, 1.5);
      var Cves = ves === 'glass' ? 70 : 8;                    // J K⁻¹ of the vessel
      var C = Vact * C_WATER * rand(0.965, 0.99) + Cves;      // true heat capacity of the contents + vessel
      var kappa = ves === 'lid' ? rand(0.00025, 0.0004) : ves === 'nolid' ? rand(0.0006, 0.001) : rand(0.0012, 0.002);
      run = {
        R: R, reac: reac, V: V, c: c, m: m, digital: digital, ves: ves, prep: prep,
        Q: Q, C: C, kappa: kappa, tau: rand(R.tau[0], R.tau[1]), scale: scale,
        T0: T0, Tenv: T0 + rand(-0.25, 0.25), T: T0, cal: digital ? rand(-0.1, 0.1) : rand(-0.3, 0.3),
        time: 0, nextRead: 0, rows: [], done: false, dTpeak: Q / C
      };
      after(); label();
    }

    function frac(r) { return r.time < TADD ? 0 : 1 - Math.exp(-(r.time - TADD) / r.tau); }

    function step(dt) {
      var r = run, t0 = r.time, t1 = t0 + dt, e0 = t0 <= TADD ? 1 : Math.exp(-(t0 - TADD) / r.tau), e1 = t1 <= TADD ? 1 : Math.exp(-(t1 - TADD) / r.tau);
      r.T += (r.Q * (e0 - e1)) / r.C - r.kappa * (r.T - r.Tenv) * dt;
      r.time = t1;
      while (r.time >= r.nextRead - 1e-9 && r.nextRead <= TEND) { record(); r.nextRead += 30; }
      if (r.time >= TEND) r.done = true;
    }

    function reading() {
      var r = run, q = r.digital ? 0.1 : 0.5, noise = r.digital ? 0.03 : 0.12;
      return Math.round((r.T + r.cal + gauss() * noise) / q) * q;
    }

    function seen() {
      var r = run, f = frac(r), mgx = r.reac === 'mg', left = r.scale < 0.999 && f > 0.97;
      if (r.time < TADD) return t('acid only');
      if (mgx) {
        if (f < 0.04) return t('solid added');
        if (f < 0.5) return t('vigorous bubbles of gas');
        if (f < 0.95) return t('bubbles slowing');
        return left ? t('bubbles stopped; magnesium left over') : t('no more bubbles; no solid left');
      }
      if (f < 0.04) return t('solid added');
      if (f < 0.95) return t('white powder dissolving');
      return left ? t('white solid left over') : t('clear solution; no solid left');
    }

    function record() {
      var r = run, tt = Math.round(r.nextRead);
      if (tt === TADD) r.rows.push({ time: tt, added: true, seen: t('solid added; no reading') });
      else r.rows.push({ time: tt, T: reading(), seen: seen() });
    }

    function fmtT(v) { return sgn(v.toFixed(1)); }
    function curRead() { var q = run.digital ? 0.1 : 0.5; return Math.round((run.T + run.cal) / q) * q; }

    /* ---- the student's calculation, from the table only ---- */
    function calc() {
      var r = run, pts = r.rows.filter(function (x) { return !x.added; });
      var pre = pts.filter(function (x) { return x.time < TADD; });
      if (!r.done || pre.length < 3) return null;
      var post = pts.filter(function (x) { return x.time >= fitSl.value; });
      if (post.length < 3) return null;
      var n = post.length, sx = 0, sy = 0, sxx = 0, sxy = 0;
      post.forEach(function (x) { sx += x.time; sy += x.T; sxx += x.time * x.time; sxy += x.time * x.T; });
      var slope = (n * sxy - sx * sy) / (n * sxx - sx * sx), icpt = (sy - slope * sx) / n;
      var Tpre = pre.reduce(function (a, x) { return a + x.T; }, 0) / pre.length;
      var Tmax = Math.max.apply(null, pts.map(function (x) { return x.T; }));
      var Tx = icpt + slope * TADD;
      var dT = Tx - Tpre, dTsimple = Tmax - Tpre;
      var uTh = r.digital ? 0.1 : 0.5, udT = 2 * uTh;
      var nS = r.m / r.R.M, nA = r.c * r.V / 1000, nNeed = 2 * nS, acidLimits = nA < nNeed - 1e-12;
      var nUse = acidLimits ? nA / 2 : nS;
      var q = r.V * 1.00 * C_WATER * dT;
      var dH = -q / nUse / 1000;
      var pdT = udT / dT * 100, pV = 0.5 / r.V * 100;
      var pN = acidLimits ? 0.5 / r.V * 100 + 0.01 / r.c * 100 : 0.01 / r.m * 100;
      var pTot = pdT + pV + pN;
      return { Tpre: Tpre, Tx: Tx, slope: slope, dT: dT, dTsimple: dTsimple, udT: udT, nS: nS, nA: nA, nNeed: nNeed, acidLimits: acidLimits, nUse: nUse,
        q: q, dH: dH, dHnaive: -q / nS / 1000, pdT: pdT, pV: pV, pN: pN, pTot: pTot, uH: Math.abs(dH) * pTot / 100, fitFrom: fitSl.value };
    }

    function keep() {
      var r = run, k = calc();
      if (!k) { status.textContent = t('Finish the run and press “Process the data” first.'); return; }
      STORE[r.reac] = { dH: k.dH, u: k.uH };
      status.textContent = t('Kept: ΔH = {h} ± {u} kJ mol⁻¹ for {name}. Open the energy cycle below to use it.', { h: num(k.dH, 0), u: num(k.uH, 0), name: r.R.name });
    }

    function procHTML(k) {
      var r = run;
      if (!r.done) return '<p class="hs-note">' + t('Finish the run (press Start or “Run to the end”), then process the data.') + '</p>';
      if (!k) return '<p class="hs-note">' + t('Not enough readings on the cooling line. Move “Cooling line starts at” earlier, so that at least three readings are used.') + '</p>';
      function row(a, b) { return '<tr><th scope="row">' + a + '</th><td class="num">' + b + '</td></tr>'; }
      var h = '<table class="data hs-calc"><caption>' + t('Your calculation, checked: {name}', { name: r.R.name }) + '</caption><tbody>';
      h += row(t('Mean temperature before the solid is added'), t('{T} °C', { T: num(k.Tpre, 2) }));
      h += row(t('Cooling line: temperature at 150 s (extrapolated)'), t('{T} °C', { T: num(k.Tx, 2) }));
      h += row(t('Temperature change ΔT (extrapolated)'), t('{a} ± {b} °C', { a: num(k.dT, 1), b: num(k.udT, 1) }));
      h += row(t('For comparison: highest reading minus starting mean'), t('{a} °C (too small: heat was lost)', { a: num(k.dTsimple, 1) }));
      h += row(t('Amount of solid, n = m ÷ M'), t('{n} mol', { n: S1.chem.fixed(k.nS * 1000, 2) + ' × 10⁻³' }));
      h += row(t('Amount of HCl, n = cV; needed = 2 × n(solid)'), t('{a} mol; {b} mol', { a: S1.chem.fixed(k.nA * 1000, 1) + ' × 10⁻³', b: S1.chem.fixed(k.nNeed * 1000, 1) + ' × 10⁻³' }));
      h += row(t('Limiting reagent'), k.acidLimits ? t('HCl: the acid runs out, so use n(HCl) ÷ 2 for the amount that reacted') : t('the solid (HCl is in excess)'));
      h += row(t('Energy transferred, q = mcΔT (m = volume × 1.00 g cm⁻³)'), t('{q} J', { q: num(k.q, 0) }));
      h += row(t('Enthalpy change, ΔH = −q ÷ n'), '<b>' + t('{h} kJ mol⁻¹', { h: num(k.dH, 0) }) + '</b>');
      h += row(t('Percentage uncertainty: ΔT, volume, amount of limiting reagent'), t('{a} % + {b} % + {c} %', { a: num(k.pdT, 1), b: num(k.pV, 1), c: num(k.pN, 1) }));
      h += row(t('Total uncertainty'), t('{p} % = ± {u} kJ mol⁻¹', { p: num(k.pTot, 1), u: num(k.uH, 0) }));
      h += '</tbody></table>';
      if (k.acidLimits) h += '<p class="hs-note">' + t('Using n(solid) instead would give {h} kJ mol⁻¹, which is far too small in size. Always check which reactant is limiting.', { h: num(k.dHnaive, 0) }) + '</p>';
      return h;
    }

    function after() {
      var r = run;
      setTime(t('{s} s', { s: Math.round(r.time) }));
      setTemp(t('{T} °C', { T: fmtT(curRead()) }));
      setSeen(seen());
      setN(String(r.rows.filter(function (x) { return !x.added; }).length));
      btnProc.textContent = processed ? t('Hide the processing') : t('Process the data');
      lastCalc = processed ? calc() : null;
      procBox.innerHTML = processed ? procHTML(lastCalc) : '';
      procBox.hidden = !processed;
      table(); plot(); cv.draw();
    }

    function table() {
      var r = run, h = '<table class="data"><caption>' + t('Raw data: {name}', { name: r.R.name }) + '</caption><thead><tr>' +
        '<th scope="col" class="num">' + t('Time / s') + '<br>' + t('±1 s') + '</th><th scope="col" class="num">' + t('Temperature / °C') + '<br>' + (r.digital ? t('±0.1 °C') : t('±0.5 °C')) + '</th><th scope="col">' + t('What you see') + '</th></tr></thead><tbody>';
      if (!r.rows.length) h += '<tr><td colspan="3">' + t('No readings yet. Press Start.') + '</td></tr>';
      r.rows.forEach(function (x) { h += '<tr><td class="num">' + x.time + '</td><td class="num">' + (x.added ? '–' : fmtT(x.T)) + '</td><td>' + x.seen + '</td></tr>'; });
      tableBox.innerHTML = h + '</tbody></table>';
      tableBox.scrollTop = tableBox.scrollHeight;
    }

    function plot() {
      if (!S1.chart) return;
      var r = run, pts = r.rows.filter(function (x) { return !x.added; }).map(function (x) { return [x.time, x.T]; });
      var yMin = Math.floor(r.T0 - 2.5), yMax = Math.ceil(r.T0 + r.dTpeak + 2);
      var span = yMax - yMin, stepY = span > 30 ? 5 : span > 14 ? 2 : 1;
      yMax = yMin + Math.ceil(span / stepY) * stepY;
      var series = [{ type: 'line', points: true, data: pts, name: t('readings') }], ann = [];
      if (lastCalc) {
        var k = lastCalc;
        series.push({ type: 'line', width: 1, color: '--ink-2', name: t('cooling line, extended back'), data: [[TADD, k.Tx], [TEND, k.Tx + k.slope * (TEND - TADD)]] });
        ann.push({ x: TADD, y: k.Tx, dx: 8, dy: -10, text: t('ΔT = {a} °C', { a: num(k.dT, 1) }) });
      }
      var spec = {
        label: t('Graph of temperature against time for the readings in the table'), height: 250,
        x: { label: t('Time / s'), min: 0, max: TEND, step: 100 },
        y: { label: t('Temperature / °C'), min: yMin, max: yMax, step: stepY },
        series: pts.length ? series : [{ type: 'scatter', data: [[0, yMin - 100]] }], annotations: ann
      };
      if (chart) chart.update(spec); else chart = S1.chart.plot(chartBox, spec);
    }

    /* The apparatus drawing. */
    cv.draw(function (ctx, W, H) {
      var r = run; if (!r) return;
      var ink = w.color('--ink'), ink2 = w.color('--ink-2'), ink3 = w.color('--ink-3'), surf = w.color('--surface'), surf2 = w.color('--surface-2'),
        soft = w.color('--accent-soft'), accent = w.color('--accent'), line = w.color('--line-strong');
      var cx = Math.min(W * 0.34, 140), base = H - 22, cw = 112, ch = 112, top = base - ch;
      var glass = r.ves === 'glass', f = frac(r), rate = r.time >= TADD && f < 0.97 ? Math.exp(-(r.time - TADD) / r.tau) : 0;
      ctx.lineJoin = 'round'; ctx.lineWidth = 2;
      var inset = glass ? 0 : 12;
      var x0 = cx - cw / 2, x1 = cx + cw / 2;
      ctx.fillStyle = surf2; ctx.strokeStyle = line; ctx.lineWidth = 1.5;                  // bench
      ctx.beginPath(); ctx.moveTo(x0 - 24, base + 0.5); ctx.lineTo(x1 + 24, base + 0.5); ctx.stroke();
      var lvl = top + 30;
      // contents
      ctx.fillStyle = soft;
      ctx.beginPath(); ctx.moveTo(x0 + (glass ? 0 : inset * (lvl - top) / ch), lvl); ctx.lineTo(x1 - (glass ? 0 : inset * (lvl - top) / ch), lvl); ctx.lineTo(x1 - inset, base); ctx.lineTo(x0 + inset, base); ctx.closePath(); ctx.fill();
      // vessel
      ctx.strokeStyle = ink; ctx.lineWidth = glass ? 2 : 3;
      ctx.beginPath(); ctx.moveTo(x0, top); ctx.lineTo(x0 + inset, base); ctx.lineTo(x1 - inset, base); ctx.lineTo(x1, top); ctx.stroke();
      if (r.ves === 'lid') { ctx.fillStyle = surf; ctx.fillRect(x0 - 6, top - 6, cw + 12, 6); ctx.strokeRect(x0 - 6 + 0.5, top - 6 + 0.5, cw + 12, 6); }
      // unreacted solid
      var left = r.time < TADD ? 1 : 1 - f * r.scale;
      if (r.time >= TADD || true) {
        var sw = 8 + 22 * Math.min(1, r.m / r.R.max) * left;
        ctx.fillStyle = r.time < TADD ? 'transparent' : surf; ctx.strokeStyle = ink2; ctx.lineWidth = 1.2;
        if (r.time >= TADD && left > 0.02) { ctx.fillRect(cx + 6, base - 7, sw, 7); ctx.strokeRect(cx + 6.5, base - 6.5, sw, 7); }
      }
      // bubbles
      ctx.strokeStyle = ink2; ctx.lineWidth = 1;
      if (r.reac === 'mg' && rate > 0.02) {
        var nb = Math.ceil(rate * 9);
        for (var i = 0; i < nb; i++) { var bx = cx - 30 + (i * 37) % 70, by = base - 14 - ((i * 53 + Math.floor(r.time * 3) * 7) % (base - lvl - 18)); ctx.beginPath(); ctx.arc(bx, by, 2.5 + (i % 3), 0, Math.PI * 2); ctx.stroke(); }
      }
      // thermometer
      var tx = cx - 20, tt = top - 38, tb = base - 10;
      ctx.fillStyle = surf; ctx.strokeStyle = ink; ctx.lineWidth = 1.2; ctx.fillRect(tx - 3, tt, 6, tb - tt); ctx.strokeRect(tx - 3, tt, 6, tb - tt);
      ctx.beginPath(); ctx.arc(tx, tb, 5, 0, Math.PI * 2); ctx.fillStyle = ink; ctx.fill();
      var lo = r.T0 - 4, hi = r.T0 + Math.max(8, r.dTpeak + 3), fr = Math.max(0.05, Math.min(0.95, (r.T - lo) / (hi - lo)));
      ctx.fillStyle = accent; ctx.fillRect(tx - 1.5, tb - (tb - tt) * fr, 3, (tb - tt) * fr);
      ctx.font = font(w, 12); ctx.fillStyle = ink2; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      ctx.fillText(t('{v} cm³ HCl(aq), {c} mol dm⁻³', { v: r.V, c: r.c.toFixed(2) }), Math.max(4, x0 - 24), H - 4);
      // right panel
      var px = Math.max(x1 + 34, W * 0.58), pw = W - px - 6;
      ctx.textAlign = 'left';
      ctx.fillStyle = ink3; ctx.font = font(w, 11); ctx.fillText(t('stopwatch'), px, 26);
      ctx.fillStyle = ink; ctx.font = font(w, 20, true, true); ctx.fillText(t('{s} s', { s: Math.floor(r.time) }), px, 48);
      ctx.fillStyle = ink3; ctx.font = font(w, 11); ctx.fillText(t('thermometer'), px, 74);
      ctx.fillStyle = ink; ctx.font = font(w, 20, true, true); ctx.fillText(t('{T} °C', { T: fmtT(curRead()) }), px, 96);
      ctx.fillStyle = ink3; ctx.font = font(w, 11); ctx.fillText(t('contents'), px, 122);
      ctx.fillStyle = ink; ctx.font = font(w, 13, true);
      wrap(ctx, seen(), px, 140, pw, 16);
      function wrap(c, s, x, y, maxW, lh) {
        var words = String(s).split(' '), lineS = '';
        words.forEach(function (wd) { var test = lineS ? lineS + ' ' + wd : wd; if (c.measureText(test).width > maxW && lineS) { c.fillText(lineS, x, y); y += lh; lineS = wd; } else lineS = test; });
        if (lineS) c.fillText(lineS, x, y);
      }
    });

    setMass(); fillPrep();
    reset();
    w.onCleanup(function () { if (chart) chart.destroy(); });
  });

  /* ---------------------------------------------------------------- cycle */
  S1.widgets.register('lab-hess-law.cycle', function (w) {
    var sH1 = w.slider({ label: t('ΔH₁ for Mg + 2HCl, kJ mol⁻¹'), min: -600, max: -350, step: 1, value: -460, unit: 'kJ mol⁻¹', onInput: update });
    var sU1 = w.slider({ label: t('Uncertainty in ΔH₁'), min: 0, max: 80, step: 1, value: 30, unit: 'kJ mol⁻¹', onInput: update });
    var sH2 = w.slider({ label: t('ΔH₂ for MgO + 2HCl, kJ mol⁻¹'), min: -220, max: -80, step: 1, value: -148, unit: 'kJ mol⁻¹', onInput: update });
    var sU2 = w.slider({ label: t('Uncertainty in ΔH₂'), min: 0, max: 40, step: 1, value: 8, unit: 'kJ mol⁻¹', onInput: update });
    w.button(t('Load the results I kept from the experiment'), function () {
      var a = STORE.mg, b = STORE.mgo, got = [];
      if (a) { sH1.set(Math.max(-600, Math.min(-350, Math.round(a.dH))), true); sU1.set(Math.max(0, Math.min(80, Math.round(a.u))), true); got.push(1); }
      if (b) { sH2.set(Math.max(-220, Math.min(-80, Math.round(b.dH))), true); sU2.set(Math.max(0, Math.min(40, Math.round(b.u))), true); got.push(2); }
      note.textContent = got.length === 2 ? t('Loaded both of your results.') : got.length === 1 ? t('Loaded your result for experiment {n} only. Keep a result for the other experiment in the rig above.', { n: got[0] }) : t('You have not kept a result yet. In the rig above, finish a run, press “Process the data”, then “Keep this result for the energy cycle”.');
      update();
    });
    w.button(t('Reset to example values'), function () { sH1.set(-460, true); sU1.set(30, true); sH2.set(-148, true); sU2.set(8, true); note.textContent = ''; update(); });

    var setHf = w.readoutItem(t('ΔH for Mg + ½O₂ → MgO'));
    var setU = w.readoutItem(t('Uncertainty'));
    var setLit = w.readoutItem(t('Textbook value'));
    var setErr = w.readoutItem(t('Percentage error'));
    var setCmp = w.readoutItem(t('Compare'), { text: true });

    var svg = w.svg('0 0 360 330', { label: t('Energy cycle drawn to scale. The top level is magnesium, oxygen and hydrochloric acid. Below it are the levels for magnesium chloride solution with hydrogen and oxygen, for magnesium oxide with hydrochloric acid, and for magnesium chloride solution with water at the bottom.') });
    svg.setAttribute('class', 'hs-svg');
    var note = el('p', { class: 'hs-note', role: 'status', 'aria-live': 'polite' });
    w.stage.appendChild(note);

    function T(x, y, s, cls, anchor) {
      var n = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      n.setAttribute('x', x); n.setAttribute('y', y); n.setAttribute('class', cls || ''); n.setAttribute('text-anchor', anchor || 'start'); n.setAttribute('data-i18n', 'off'); n.textContent = s; return n;
    }
    function add(tag, attrs) {
      var n = document.createElementNS('http://www.w3.org/2000/svg', tag);
      Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
      svg.appendChild(n); return n;
    }
    function arrow(x, y1, y2, col, sw) {
      var d = y2 > y1 ? 1 : -1;
      add('line', { x1: x, y1: y1, x2: x, y2: y2 - d * 6, stroke: col, 'stroke-width': sw });
      add('path', { d: 'M' + x + ' ' + y2 + ' l-4 ' + (-d * 8) + ' h8 z', fill: col });
    }

    function update() {
      var h1 = sH1.value, h2 = sH2.value, u1 = sU1.value, u2 = sU2.value;
      var hf = h1 - h2 + DH_WATER, u = u1 + u2;
      var err = Math.abs(hf - DH_LIT) / Math.abs(DH_LIT) * 100, pu = u / Math.abs(hf) * 100;
      setHf(t('{h} kJ mol⁻¹', { h: num(hf, 0) }));
      setU(t('± {u} kJ mol⁻¹ ({p} %)', { u: u, p: num(pu, 1) }));
      setLit(t('{h} kJ mol⁻¹', { h: num(DH_LIT, 0) }));
      setErr(t('{e} %', { e: num(err, 1) }));
      setCmp(err <= pu ? t('The percentage error is smaller than the percentage uncertainty, so the result agrees with the textbook value within the uncertainty.') : t('The percentage error is larger than the percentage uncertainty, so a systematic error is likely (heat loss, an impure sample, the heat capacity assumed).'));
      draw(h1, h2, hf);
    }

    /* Energy ladder to scale: level A = 0, B = ΔH1, C = ΔHf(MgO), D = ΔH1 + ΔHf(H2O) = ΔHf + ΔH2. */
    function draw(h1, h2, hf) {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      var lv = { A: 0, B: h1, C: hf, D: h1 + DH_WATER };
      var lo = Math.min(lv.A, lv.B, lv.C, lv.D), y0 = 52, y1 = 262, sc = lo < 0 ? (y1 - y0) / -lo : 1;
      function Y(v) { return y0 + (-v) * sc; }
      var ink = 'var(--ink)', acc = 'var(--accent)', ln = 'var(--line-strong)';
      // levels
      add('line', { x1: 24, y1: Y(lv.A), x2: 336, y2: Y(lv.A), stroke: ink, 'stroke-width': 3 });
      add('line', { x1: 24, y1: Y(lv.B), x2: 124, y2: Y(lv.B), stroke: ink, 'stroke-width': 3 });
      add('line', { x1: 236, y1: Y(lv.C), x2: 336, y2: Y(lv.C), stroke: ink, 'stroke-width': 3 });
      add('line', { x1: 24, y1: Y(lv.D), x2: 336, y2: Y(lv.D), stroke: ink, 'stroke-width': 3 });
      svg.appendChild(T(180, Y(lv.A) - 24, 'Mg(s) + ½O₂(g)', 'hs-svg__label', 'middle'));
      svg.appendChild(T(180, Y(lv.A) - 10, '+ 2HCl(aq)', 'hs-svg__label', 'middle'));
      svg.appendChild(T(74, Y(lv.B) - 24, 'MgCl₂(aq) + H₂(g)', 'hs-svg__label', 'middle'));
      svg.appendChild(T(74, Y(lv.B) - 10, '+ ½O₂(g)', 'hs-svg__label', 'middle'));
      svg.appendChild(T(286, Y(lv.C) - 24, 'MgO(s)', 'hs-svg__label', 'middle'));
      svg.appendChild(T(286, Y(lv.C) - 10, '+ 2HCl(aq)', 'hs-svg__label', 'middle'));
      svg.appendChild(T(180, Y(lv.D) + 16, 'MgCl₂(aq) + H₂O(l)', 'hs-svg__label', 'middle'));
      // arrows: wanted (A→C), ΔH2 (C→D), ΔH1 (A→B), water (B→D)
      arrow(300, Y(lv.A), Y(lv.C), acc, 3);
      svg.appendChild(T(294, (Y(lv.A) + Y(lv.C)) / 2 + 4, 'ΔH = ' + num(hf, 0), 'hs-svg__num hs-svg__num--accent', 'end'));
      arrow(262, Y(lv.C), Y(lv.D), ink, 2);
      svg.appendChild(T(256, (Y(lv.C) + Y(lv.D)) / 2 + 4, 'ΔH₂ = ' + num(h2, 0), 'hs-svg__num', 'end'));
      arrow(48, Y(lv.A), Y(lv.B), ink, 2);
      svg.appendChild(T(54, (Y(lv.A) + Y(lv.B)) / 2 + 4, 'ΔH₁ = ' + num(h1, 0), 'hs-svg__num', 'start'));
      arrow(100, Y(lv.B), Y(lv.D), ink, 2);
      svg.appendChild(T(106, (Y(lv.B) + Y(lv.D)) / 2 + 4, 'ΔHf(H₂O) = ' + num(DH_WATER, 0), 'hs-svg__num', 'start'));
      svg.appendChild(T(180, 300, t('Two routes from the top level to the bottom level'), 'hs-svg__small', 'middle'));
      svg.appendChild(T(180, 318, 'ΔH = ΔH₁ − ΔH₂ + ΔHf(H₂O)', 'hs-svg__strong', 'middle'));
      svg.appendChild(T(12, 14, t('kJ mol⁻¹, drawn to scale'), 'hs-svg__small', 'start'));
    }
    update();
  });
})();
