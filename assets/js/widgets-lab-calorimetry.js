/* ==========================================================================
   Widgets for Lab 11 — Measuring enthalpy changes with a calorimeter (Reactivity 1.1.4).
   lab-calorimetry.rig       Virtual calorimetry experiment. Choose neutralization (HCl(aq) + NaOH(aq) in a
                             polystyrene cup or beaker) or combustion (an alcohol in a spirit burner heating
                             water in a copper can), the thermometer and the logging interval. A stopwatch runs,
                             temperatures are logged in a raw-data table and plotted live with S1.chart.
   lab-calorimetry.analyse   Graph-processing tool. Uses the last finished run: the student chooses the part of
                             the cooling curve to fit, the tool draws the line of best fit, extrapolates it back
                             to the time of mixing (or of flame-out), and works out Q, n and ΔH for the highest
                             reading and for the extrapolated value, with percentage error and percentage
                             uncertainty.
   Model (all in SI units, simulated seconds):
     Neutralization: the solution is at the room temperature, T0, until the NaOH is added at 150 s. The mixing
       releases n|ΔH| (per-run hidden ΔH near -57 kJ/mol, limiting reactant from the true volumes and
       concentrations) which warms solution + container instantly (heat capacity m c_eff + C_container, with a
       solution c_eff of 4.10 J g-1 K-1 and density 1.02 g cm-3, so that m c = 418 J/K for 100 cm3), and then the
       solution loses heat to the room by Newton cooling, dT/dt = -k (T - T_room), k = h / C. The container
       decides h (lidded polystyrene cup < open cup < glass beaker) and C. The thermometer lags (6 s glass,
       3 s digital), is read to its scale and has a small random scatter.
     Combustion: heat input = (burn rate / M) |ΔHc| x f, where f (about 0.30 without a draught shield, 0.48
       with one, a little less for the sootier alcohols) is the fraction that reaches water + can, plus an
       afterglow of the hot wick and can (time constant 10 s) after the flame is capped. Loss to the room:
       h (T - T_room). Burn starts at 60 s and lasts 120 or 180 s; readings continue for 300 s afterwards.
       Mass of fuel burned has a random burn-rate scatter, plus a little evaporation after the flame is out.
   Textbook literature values used on the page: neutralization of a strong acid with a strong base about
   -57 kJ/mol; ΔHc ethanol -1367, propan-1-ol -2021, butan-1-ol -2676 kJ/mol. c(water) = 4.18 J g-1 K-1.
   The page-level objects are exposed as S1.labCal so that the two widgets share the last run.
   Every visible string goes through t().
   ========================================================================== */
(function () {
  'use strict';
  var S1 = window.S1, el = S1.util.el;
  var t = S1.t || function (s, v) { return v ? s.replace(/\{(\w+)\}/g, function (_, k) { return v[k]; }) : s; };
  var MINUS = '−', CW = 4.18, LIT_NEUT = -57;

  function rand(a, b) { return a + Math.random() * (b - a); }
  function gauss() { var u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  function sgn(x) { return String(x).replace('-', MINUS); }
  function fx(x, dp) { return sgn(Number(x).toFixed(dp)); }
  function font(w, px, bold, mono) { return (bold ? '700 ' : '') + px + 'px ' + (w.color(mono ? '--font-mono' : '--font-body') || 'sans-serif'); }
  function mean(a) { return a.reduce(function (s, x) { return s + x; }, 0) / a.length; }

  /* The run shared by the two widgets. */
  var shared = {
    run: null, subs: [],
    publish: function (run) { shared.run = run; shared.subs.slice().forEach(function (f) { f(run); }); },
    analyse: analyse
  };
  S1.labCal = shared;

  function containers() {
    return [
      { id: 'lid', name: t('Polystyrene cup with a lid'), C: 6, h: 0.15 },
      { id: 'open', name: t('Polystyrene cup, no lid'), C: 6, h: 0.38 },
      { id: 'beaker', name: t('Glass beaker, no lid'), C: 50, h: 0.85 }
    ];
  }
  function fuels() {
    return [
      { id: 'eth', name: t('Ethanol, C₂H₅OH'), short: t('ethanol'), M: 46.08, lit: -1367, rate: 0.0045, e: 1.0, soot: 0 },
      { id: 'prop', name: t('Propan-1-ol, C₃H₇OH'), short: t('propan-1-ol'), M: 60.11, lit: -2021, rate: 0.0040, e: 0.97, soot: 1 },
      { id: 'but', name: t('Butan-1-ol, C₄H₉OH'), short: t('butan-1-ol'), M: 74.14, lit: -2676, rate: 0.0035, e: 0.94, soot: 2 }
    ];
  }

  /* ---------- Analysis: least squares through the chosen part of the cooling curve ---------- */
  function analyse(run, a, b) {
    if (!run) return null;
    var base = run.rows.filter(function (x) { return x.T != null && x.time < run.tStart; });
    var post = run.rows.filter(function (x) { return x.T != null && x.time > run.tEvent; });
    if (!base.length || post.length < 3) return null;
    var T0 = mean(base.map(function (x) { return x.T; }));
    var Tmax = Math.max.apply(null, post.map(function (x) { return x.T; }));
    var fit = post.filter(function (x) { return x.time >= a - 1e-9 && x.time <= b + 1e-9; });
    if (fit.length < 2) return null;
    var mx = mean(fit.map(function (x) { return x.time; })), my = mean(fit.map(function (x) { return x.T; })), sxx = 0, sxy = 0;
    fit.forEach(function (x) { sxx += (x.time - mx) * (x.time - mx); sxy += (x.time - mx) * (x.T - my); });
    var slope = sxy / sxx, icpt = my - slope * mx, Text = icpt + slope * run.tEvent;
    function result(dT) {
      var Q = run.mStudent * CW * dT, dH = -Q / 1000 / run.nStudent;
      return { dT: dT, Q: Q, dH: dH, err: Math.abs(dH - run.lit) / Math.abs(run.lit) * 100 };
    }
    var cor = result(Text - T0), unc = result(Tmax - T0);
    var pT = 2 * run.U / cor.dT * 100, pTu = 2 * run.U / unc.dT * 100;
    return {
      T0: T0, Tmax: Tmax, slope: slope, icpt: icpt, Text: Text, cor: cor, unc: unc, nfit: fit.length,
      pT: pT, pm: run.mPct, pn: run.nPct, pTot: pT + run.mPct + run.nPct, pTotU: pTu + run.mPct + run.nPct
    };
  }

  /* ======================================================================== */
  S1.widgets.register('lab-calorimetry.rig', function (w) {
    var CONT = containers(), FUEL = fuels();
    var exp = w.options.experiment === 'comb' ? 'comb' : 'neut';
    var setup = exp === 'comb' ? 'eth' : 'lid', opt = exp === 'comb' ? 'shield' : '50', timing = exp === 'comb' ? '180' : '150';
    var kind = 'digital', interval = 30, speed = 30;

    var selExp = w.select({ label: t('Experiment'), value: exp, options: [
      { value: 'neut', label: t('Neutralization: HCl(aq) + NaOH(aq)') }, { value: 'comb', label: t('Combustion: alcohol in a spirit burner') }],
      onChange: function (v) { exp = v; fill(); reset(); } });
    var selSetup = w.select({ label: t('Container'), value: setup, options: ['x'], onChange: function (v) { setup = v; reset(); } });
    var selOpt = w.select({ label: t('Amounts'), value: opt, options: ['x'], onChange: function (v) { opt = v; reset(); } });
    var selTime = w.select({ label: t('Timing'), value: timing, options: ['x'], onChange: function (v) { timing = v; reset(); } });
    w.select({ label: t('Thermometer'), value: kind, options: [
      { value: 'digital', label: t('Digital probe (±0.1 °C)') }, { value: 'glass', label: t('Glass, 1 °C divisions (±0.5 °C)') }],
      onChange: function (v) { kind = v; reset(); } });
    w.select({ label: t('Log a reading every'), value: '30', options: [
      { value: '15', label: t('15 s') }, { value: '30', label: t('30 s') }, { value: '60', label: t('60 s') }],
      onChange: function (v) { interval = Number(v); reset(); } });
    w.select({ label: t('Clock speed'), value: '30', options: [
      { value: '10', label: t('10 × real time') }, { value: '30', label: t('30 × real time') }, { value: '60', label: t('60 × real time') }],
      onChange: function (v) { speed = Number(v); } });

    var btnGo = w.button(t('Start'), function () { if (run.done) return; if (going) { loop.stop(); going = false; } else { loop.start(true); going = true; } label(); }, { primary: true });
    w.button(t('Run to the end'), function () { loop.stop(); going = false; while (!run.done) step(0.25); after(); label(); });
    w.button(t('New run'), function () { reset(); });

    function fill() {
      if (exp === 'neut') {
        selSetup.setOptions(CONT.map(function (c) { return { value: c.id, label: c.name }; }), 'lid'); setup = selSetup.value;
        selOpt.setOptions([{ value: '50', label: t('50.0 cm³ + 50.0 cm³, both 1.00 mol dm⁻³') }, { value: '25', label: t('25.0 cm³ + 25.0 cm³, both 1.00 mol dm⁻³') }], '50'); opt = selOpt.value;
        selTime.setOptions([{ value: '150', label: t('Add the NaOH at 150 s') }], '150'); timing = selTime.value;
      } else {
        selSetup.setOptions(FUEL.map(function (f) { return { value: f.id, label: f.name }; }), 'eth'); setup = selSetup.value;
        selOpt.setOptions([{ value: 'shield', label: t('With a draught shield') }, { value: 'none', label: t('No draught shield') }], 'shield'); opt = selOpt.value;
        selTime.setOptions([{ value: '120', label: t('Burn for 120 s') }, { value: '180', label: t('Burn for 180 s') }], '180'); timing = selTime.value;
      }
    }

    var setTime = w.readoutItem(t('Time'));
    var setTemp = w.readoutItem(t('Thermometer'));
    var setStage = w.readoutItem(t('Stage'));
    var setN = w.readoutItem(t('Readings'));

    var cv = w.canvas({ height: 220, label: t('Apparatus. Neutralization: an insulated cup of solution with a thermometer and a stirrer. Combustion: a spirit burner under a metal can of water with a thermometer and a stirrer. The drawing shows the thermometer level and whether the flame is lit.') });
    var measBox = el('div', { class: 'cal-meas table-scroll', 'data-i18n': 'off' });
    w.stage.appendChild(measBox);
    var chartBox = el('div', { class: 'cal-chart' });
    w.stage.appendChild(chartBox);
    var tableBox = el('div', { class: 'table-scroll cal-table', tabindex: '0', 'data-i18n': 'off' });
    w.stage.appendChild(tableBox);

    var run, going = false, chart = null;
    var loop = w.loop(function (dt) { var sim = dt * speed, n = Math.ceil(sim / 0.25); for (var i = 0; i < n && !run.done; i++) step(sim / n); after(); if (run.done) { loop.stop(); going = false; label(); } });
    function label() { btnGo.textContent = run.done ? t('Run finished') : going ? t('Pause') : (run.time > 0 ? t('Continue') : t('Start')); btnGo.disabled = run.done; }

    function reset() {
      loop.stop(); going = false;
      var T0 = rand(19.0, 23.0), r = { exp: exp, kind: kind, interval: interval, time: 0, nextRead: 0, rows: [], done: false, T0: T0, T: T0, Tth: T0,
        U: kind === 'glass' ? 0.5 : 0.1, tau: kind === 'glass' ? 6 : 3, cal: kind === 'glass' ? rand(-0.3, 0.3) : rand(-0.1, 0.1), Tamb: T0 + rand(-0.5, 0.5) };
      if (exp === 'neut') {
        var cont = CONT.filter(function (c) { return c.id === setup; })[0] || CONT[0], Vn = Number(opt);
        var Va = Vn + rand(-0.35, 0.35), Vb = Vn + rand(-0.35, 0.35), ca = 1.0 * (1 + rand(-0.004, 0.004)), cb = 1.0 * (1 + rand(-0.01, 0.01));
        var n = Math.min(ca * Va, cb * Vb) / 1000, m = 1.02 * (Va + Vb), Cs = m * 4.10 + cont.C;
        r.cont = cont; r.Vn = Vn; r.dHtrue = -(57.2 + rand(-0.35, 0.35));
        r.dTi = n * 1000 * Math.abs(r.dHtrue) / Cs;
        r.kPost = cont.h / Cs; r.kPre = cont.h / (0.5 * m * 4.10 + cont.C);
        r.tStart = r.tEvent = Number(timing); r.dur = 600; r.mixed = false;
        r.lit = LIT_NEUT; r.mStudent = 2 * Vn; r.nStudent = Vn / 1000;
        r.mPct = 1.0 / (2 * Vn) * 100; r.nPct = 0.5 / Vn * 100;
        r.yMin = Math.floor(T0) - 1; r.yMax = r.yMin + 12; r.yStep = 2; r.xStep = 150;
      } else {
        var F = FUEL.filter(function (f) { return f.id === setup; })[0] || FUEL[0], shield = opt === 'shield', tb = Number(timing);
        var mw = Math.round((100 + rand(-2, 2)) * 10) / 10, Cc = 30 + rand(-3, 3), rf = 1 + rand(-0.08, 0.08);
        r.F = F; r.shield = shield; r.tb = tb; r.mw = mw;
        r.Ctot = mw * CW + Cc;
        r.Pin = F.rate * rf / F.M * Math.abs(F.lit) * 1000 * (shield ? 0.48 : 0.30) * F.e * (1 + rand(-0.08, 0.08));
        r.h = shield ? 0.30 : 0.42;
        var m1 = Math.round((rand(118, 124) + gauss() * 0.004) * 100) / 100, burned = F.rate * rf * tb, evap = rand(0.01, 0.04);
        r.m1 = m1; r.m2 = Math.round((m1 - burned - evap + gauss() * 0.004) * 100) / 100;
        r.tLight = 60; r.tStart = 60; r.tEvent = 60 + tb; r.dur = r.tEvent + 300; r.lit0 = false; r.out = false;
        r.lit = F.lit; r.mStudent = mw; r.nStudent = (r.m1 - r.m2) / F.M;
        r.mPct = 0.1 / mw * 100; r.nPct = 0.02 / (r.m1 - r.m2) * 100;
        r.yMin = Math.floor(T0) - 1; r.yMax = r.yMin + 35; r.yStep = 5; r.xStep = 120;
      }
      run = r; shared.publish(r);
      after(); label();
    }

    /* One time step (dt in simulated seconds). */
    function step(dt) {
      var r = run;
      r.time += dt;
      if (r.exp === 'neut') {
        if (!r.mixed && r.time >= r.tEvent) {
          r.mixed = true; r.T += r.dTi;
          r.rows.push({ time: r.tEvent, T: null, note: t('NaOH added; stirring starts') });
        }
        r.T -= (r.mixed ? r.kPost : r.kPre) * (r.T - r.Tamb) * dt;
      } else {
        if (!r.lit0 && r.time >= r.tLight) r.lit0 = true;
        if (!r.out && r.time >= r.tEvent) r.out = true;
        var P = 0;
        if (r.lit0 && !r.out) P = r.Pin; else if (r.out) P = r.Pin * Math.exp(-(r.time - r.tEvent) / 10);
        r.T += (P - r.h * (r.T - r.Tamb)) / r.Ctot * dt;
      }
      r.Tth += (r.T - r.Tth) * (1 - Math.exp(-dt / r.tau));
      while (r.time >= r.nextRead - 1e-9 && r.nextRead <= r.dur + 1e-9) { record(); r.nextRead += r.interval; }
      if (r.time >= r.dur) r.done = true;
    }

    function reading() {
      var r = run, q = r.kind === 'glass' ? 0.5 : 0.1, noise = r.kind === 'glass' ? 0.12 : 0.03;
      return Math.round((r.Tth + r.cal + gauss() * noise) / q) * q;
    }
    function seen() {
      var r = run;
      if (r.exp === 'neut') return r.mixed ? t('mixture, stirring') : t('acid in the cup, stirring');
      if (r.out) return t('flame out, burner capped, stirring');
      if (r.lit0) return r.F.soot && !r.shield ? t('flame lit; soot on the can') : t('flame lit, stirring');
      return t('water in the can, stirring');
    }
    function record() {
      var r = run, tm = Math.round(r.nextRead), note = null;
      if (r.exp === 'neut') { if (Math.abs(r.nextRead - r.tEvent) < 1e-6) return; }
      else if (tm === r.tLight) note = t('burner lit');
      else if (tm === r.tEvent) note = t('flame out; burner capped');
      r.rows.push({ time: tm, T: reading(), note: note || seen() });
    }

    function thermoText() {
      var r = run, q = r.kind === 'glass' ? 0.5 : 0.1;
      return fx(Math.round((r.Tth + r.cal) / q) * q, 1);
    }

    function after() {
      var r = run;
      setTime(t('{s} s', { s: Math.round(r.time) }));
      setTemp(t('{T} °C', { T: thermoText() }));
      setStage(seen());
      setN(String(r.rows.filter(function (x) { return x.T != null; }).length));
      meas(); table(); plot(); cv.draw();
      if (r.done) shared.publish(r);
    }

    function meas() {
      var r = run, h;
      if (r.exp === 'neut') {
        h = '<table class="data"><caption>' + t('Measurements for this run') + '</caption><tbody>' +
          '<tr><th scope="row">' + t('Hydrochloric acid, HCl(aq)') + '</th><td class="num">' + t('{V} cm³ (±0.5 cm³), 1.00 mol dm⁻³', { V: r.Vn.toFixed(1) }) + '</td></tr>' +
          '<tr><th scope="row">' + t('Sodium hydroxide, NaOH(aq)') + '</th><td class="num">' + t('{V} cm³ (±0.5 cm³), 1.00 mol dm⁻³', { V: r.Vn.toFixed(1) }) + '</td></tr>' +
          '<tr><th scope="row">' + t('Container') + '</th><td class="num">' + r.cont.name + '</td></tr>' +
          '<tr><th scope="row">' + t('Assume for the solution') + '</th><td class="num">' + t('density 1.00 g cm⁻³, c = 4.18 J g⁻¹ K⁻¹') + '</td></tr></tbody></table>';
      } else {
        h = '<table class="data"><caption>' + t('Measurements for this run') + '</caption><tbody>' +
          '<tr><th scope="row">' + t('Mass of water in the can') + '</th><td class="num">' + t('{m} g (±0.1 g)', { m: r.mw.toFixed(1) }) + '</td></tr>' +
          '<tr><th scope="row">' + t('Fuel') + '</th><td class="num">' + t('{name}, M = {M} g mol⁻¹', { name: r.F.short, M: r.F.M.toFixed(2) }) + '</td></tr>' +
          '<tr><th scope="row">' + t('Burner and fuel before') + '</th><td class="num">' + t('{m} g (±0.01 g)', { m: r.m1.toFixed(2) }) + '</td></tr>' +
          '<tr><th scope="row">' + t('Burner and fuel after') + '</th><td class="num">' + (r.out ? t('{m} g (±0.01 g)', { m: r.m2.toFixed(2) }) : t('not weighed yet')) + '</td></tr>' +
          '<tr><th scope="row">' + t('Draught shield') + '</th><td class="num">' + (r.shield ? t('yes') : t('no')) + '</td></tr></tbody></table>';
      }
      measBox.innerHTML = h;
    }

    function table() {
      var r = run, h = '<table class="data"><caption>' + t('Raw data: {what}', { what: r.exp === 'neut' ? t('neutralization') : t('combustion') }) + '</caption><thead><tr>' +
        '<th scope="col" class="num">' + t('Time / s') + '<br>' + t('±1 s') + '</th><th scope="col" class="num">' + t('Temperature / °C') + '<br>' + (r.kind === 'glass' ? t('±0.5 °C') : t('±0.1 °C')) + '</th><th scope="col">' + t('What you see') + '</th></tr></thead><tbody>';
      if (!r.rows.length) h += '<tr><td colspan="3">' + t('No readings yet.') + '</td></tr>';
      r.rows.forEach(function (x) { h += '<tr><td class="num">' + x.time + '</td><td class="num">' + (x.T == null ? '–' : fx(x.T, 1)) + '</td><td>' + x.note + '</td></tr>'; });
      tableBox.innerHTML = h + '</tbody></table>';
      tableBox.scrollTop = tableBox.scrollHeight;
    }

    function plot() {
      if (!S1.chart) return;
      var r = run, data = r.rows.filter(function (x) { return x.T != null; }).map(function (x) { return [x.time, x.T]; });
      var spec = {
        label: t('Graph of temperature against time for the readings in the table'), height: 250,
        x: { label: t('Time / s'), min: 0, max: r.dur, step: r.xStep },
        y: { label: t('Temperature / °C'), min: r.yMin, max: r.yMax, step: r.yStep },
        series: data.length ? [{ type: 'line', points: true, data: data, name: t('readings') }] : [{ type: 'scatter', data: [[0, r.yMin - 100]] }]
      };
      if (chart) chart.update(spec); else chart = S1.chart.plot(chartBox, spec);
    }

    /* The apparatus drawing. */
    cv.draw(function (ctx, W, H) {
      var r = run; if (!r) return;
      var ink = w.color('--ink'), ink2 = w.color('--ink-2'), ink3 = w.color('--ink-3'), line = w.color('--line-strong'),
        surf = w.color('--surface'), surf2 = w.color('--surface-2'), soft = w.color('--accent-soft'), accent = w.color('--accent');
      var cx = Math.min(W * 0.34, 140), base = H - 28;
      ctx.lineWidth = 1.5; ctx.lineJoin = 'round';
      ctx.strokeStyle = ink; ctx.beginPath(); ctx.moveTo(cx - 80, base + 0.5); ctx.lineTo(cx + 80, base + 0.5); ctx.stroke();
      var foot;
      if (r.exp === 'neut') {
        var beaker = r.cont.id === 'beaker', top = base - 104, tw = beaker ? 46 : 46, bw = beaker ? 46 : 33, lvl = top + 22;
        function xl(y) { return cx - tw + (tw - bw) * (y - top) / (base - top); }
        function xr(y) { return cx + tw - (tw - bw) * (y - top) / (base - top); }
        ctx.beginPath(); ctx.moveTo(xl(lvl), lvl); ctx.lineTo(xr(lvl), lvl); ctx.lineTo(xr(base), base); ctx.lineTo(xl(base), base); ctx.closePath(); ctx.fillStyle = soft; ctx.fill();
        ctx.beginPath(); ctx.moveTo(cx - tw, top); ctx.lineTo(xl(base), base); ctx.lineTo(xr(base), base); ctx.lineTo(cx + tw, top);
        ctx.strokeStyle = beaker ? ink2 : ink; ctx.lineWidth = beaker ? 1.5 : 3; ctx.stroke();
        if (r.cont.id === 'lid') { ctx.strokeStyle = ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx - tw - 6, top - 2); ctx.lineTo(cx + tw + 6, top - 2); ctx.stroke(); }
        // stirrer
        ctx.strokeStyle = ink2; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(cx - 16, top - 36); ctx.lineTo(cx - 16, base - 12); ctx.moveTo(cx - 22, base - 12); ctx.lineTo(cx - 10, base - 12); ctx.stroke();
        thermo(ctx, cx + 14, top - 40, base - 14);
        foot = r.cont.name;
      } else {
        var bT = base - 32, canB = bT - 40, canT = canB - 62, canW = 40;
        // draught shield
        if (r.shield) {
          ctx.strokeStyle = ink3; ctx.lineWidth = 1.2; ctx.setLineDash([5, 4]);
          ctx.strokeRect(cx - 62, canT + 18, 124, base - canT - 18);
          ctx.setLineDash([]);
        }
        // tripod
        ctx.strokeStyle = ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx - 46, canB + 1); ctx.lineTo(cx - 56, base); ctx.moveTo(cx + 46, canB + 1); ctx.lineTo(cx + 56, base); ctx.moveTo(cx - 46, canB + 1); ctx.lineTo(cx + 46, canB + 1); ctx.stroke();
        // can with water
        ctx.fillStyle = soft; ctx.fillRect(cx - canW, canT + 14, canW * 2, canB - canT - 14);
        ctx.strokeStyle = ink; ctx.lineWidth = 2; ctx.strokeRect(cx - canW, canT, canW * 2, canB - canT);
        ctx.strokeStyle = ink2; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(cx - 22, canT - 24); ctx.lineTo(cx - 22, canB - 8); ctx.stroke();
        thermo(ctx, cx + 14, canT - 34, canB - 8);
        // burner
        ctx.fillStyle = surf2; ctx.strokeStyle = ink; ctx.lineWidth = 2; ctx.fillRect(cx - 24, bT, 48, base - bT); ctx.strokeRect(cx - 24, bT, 48, base - bT);
        ctx.fillStyle = soft; ctx.fillRect(cx - 22, bT + 12, 44, base - bT - 12);
        ctx.fillStyle = ink; ctx.fillRect(cx - 3, bT - 6, 6, 6);
        if (r.lit0 && !r.out) {
          ctx.beginPath(); ctx.moveTo(cx, canB + 2); ctx.bezierCurveTo(cx + 14, bT - 16, cx + 7, bT - 8, cx, bT - 6); ctx.bezierCurveTo(cx - 7, bT - 8, cx - 14, bT - 16, cx, canB + 2);
          ctx.fillStyle = surf; ctx.fill(); ctx.strokeStyle = ink; ctx.lineWidth = 1.6; ctx.stroke();
        }
        foot = r.F.short + ' · ' + (r.shield ? t('draught shield') : t('no draught shield'));
      }
      ctx.font = font(w, 12); ctx.fillStyle = ink2; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      ctx.fillText(foot, 4, H - 6);
      // right-hand panel
      var px = Math.max(cx + 86, W * 0.58), pw = W - px - 6;
      ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = ink3; ctx.font = font(w, 11); ctx.fillText(t('stopwatch'), px, 26);
      ctx.fillStyle = ink; ctx.font = font(w, 20, true, true); ctx.fillText(t('{s} s', { s: Math.floor(r.time) }), px, 48);
      ctx.fillStyle = ink3; ctx.font = font(w, 11); ctx.fillText(t('thermometer'), px, 74);
      ctx.fillStyle = ink; ctx.font = font(w, 20, true, true); ctx.fillText(t('{T} °C', { T: thermoText() }), px, 96);
      ctx.fillStyle = ink3; ctx.font = font(w, 11); ctx.fillText(t('state'), px, 122);
      ctx.fillStyle = ink; ctx.font = font(w, 13, true);
      wrap(ctx, seen(), px, 140, pw, 16);

      function thermo(c, x, top, bottom) {
        c.fillStyle = surf; c.strokeStyle = ink; c.lineWidth = 1.2;
        c.fillRect(x - 3, top, 6, bottom - top); c.strokeRect(x - 3, top, 6, bottom - top);
        c.beginPath(); c.arc(x, bottom, 5, 0, Math.PI * 2); c.fillStyle = ink; c.fill();
        var frac = Math.max(0.05, Math.min(0.95, (r.Tth - r.yMin) / (r.yMax - r.yMin)));
        c.fillStyle = accent; c.fillRect(x - 1.5, bottom - (bottom - top) * frac, 3, (bottom - top) * frac);
      }
      function wrap(c, s, x, y, maxW, lh) {
        var words = String(s).split(' '), lineS = '';
        words.forEach(function (wd) { var test = lineS ? lineS + ' ' + wd : wd; if (c.measureText(test).width > maxW && lineS) { c.fillText(lineS, x, y); y += lh; lineS = wd; } else lineS = test; });
        if (lineS) c.fillText(lineS, x, y);
      }
    });

    fill();
    reset();
    w.onCleanup(function () { if (chart) chart.destroy(); });
  });

  /* ======================================================================== */
  S1.widgets.register('lab-calorimetry.analyse', function (w) {
    var run = null, chart = null, from, to;
    var setT0 = w.readoutItem(t('Starting temperature'));
    var setExt = w.readoutItem(t('Extrapolated temperature'));
    var setdT = w.readoutItem(t('ΔT, extrapolated'));
    var setdH = w.readoutItem(t('ΔH, extrapolated'));
    var msg = el('p', { class: 'cal-msg' });
    w.stage.appendChild(msg);
    var chartBox = el('div', { class: 'cal-chart' });
    w.stage.appendChild(chartBox);
    var out = el('div', { class: 'table-scroll', 'data-i18n': 'off' });
    w.stage.appendChild(out);

    from = w.slider({ label: t('Fit the line from'), min: 0, max: 600, step: 30, value: 240, unit: 's', onInput: function () { keep('from'); draw(); } });
    to = w.slider({ label: t('Fit the line to'), min: 0, max: 600, step: 30, value: 600, unit: 's', onInput: function () { keep('to'); draw(); } });
    w.button(t('Choose a sensible part of the curve'), function () { if (!run) return; defaults(); draw(); });

    function keep(which) {
      if (!run) return;
      var gap = 2 * run.interval;
      if (to.value - from.value < gap) { if (which === 'from') from.set(to.value - gap, true); else to.set(from.value + gap, true); }
    }
    function times() { return run.rows.filter(function (x) { return x.T != null && x.time > run.tEvent; }).map(function (x) { return x.time; }); }
    function defaults() {
      var ts = times(), lo = run.tEvent + 60, i = 0;
      while (i < ts.length - 1 && ts[i] < lo - 1e-9) i++;
      var j = i; while (j < ts.length - 1 && ts[j + 1] <= run.tEvent + 270 + 1e-9) j++;
      j = Math.max(j, Math.min(i + 2, ts.length - 1));
      from.set(ts[Math.min(i, ts.length - 3)], true); to.set(ts[j], true);
    }
    function connect(r) {
      run = r && r.done ? r : null;
      if (run) {
        var ts = times();
        from.setRange(ts[0], ts[ts.length - 3], run.interval, true); to.setRange(ts[2], ts[ts.length - 1], run.interval, true);
        defaults();
      }
      draw();
    }
    shared.subs.push(connect);
    w.onCleanup(function () { var i = shared.subs.indexOf(connect); if (i >= 0) shared.subs.splice(i, 1); if (chart) chart.destroy(); });

    function empty(text) {
      msg.textContent = text; msg.hidden = false; out.innerHTML = '';
      setT0('–'); setExt('–'); setdT('–'); setdH('–');
      var spec = { label: t('Empty graph: no finished run yet'), height: 250, x: { label: t('Time / s'), min: 0, max: 600, step: 150 }, y: { label: t('Temperature / °C'), min: 0, max: 40, step: 10 }, series: [{ type: 'scatter', data: [[0, -100]] }] };
      if (chart) chart.update(spec); else chart = S1.chart.plot(chartBox, spec);
    }

    function draw() {
      if (!run) return empty(shared.run && !shared.run.done ? t('The run is not finished. Press “Run to the end” in the experiment above, then come back here.') : t('Run the experiment above first. Press “Run to the end”, then come back here.'));
      var a = analyse(run, from.value, to.value);
      if (!a) return empty(t('Choose at least two readings after the event for the line of best fit.'));
      msg.hidden = true;
      var neut = run.exp === 'neut', evName = neut ? t('mixing') : t('flame out');
      setT0(t('{T} °C', { T: fx(a.T0, 2) })); setExt(t('{T} °C', { T: fx(a.Text, 2) }));
      setdT(t('{T} K', { T: fx(a.cor.dT, 2) })); setdH(t('{H} kJ mol⁻¹', { H: fx(a.cor.dH, 1) }));

      var pts = run.rows.filter(function (x) { return x.T != null; }), ys = pts.map(function (x) { return x.T; }).concat([a.Text]);
      var ymin = Math.floor(Math.min.apply(null, ys) - 1), ymax = Math.ceil(Math.max.apply(null, ys) + 1);
      function yf(x) { return a.icpt + a.slope * x; }
      var spec = {
        label: t('Graph of temperature against time. The line of best fit through the chosen cooling readings is extended back to the time of {ev}.', { ev: evName }), height: 270,
        x: { label: t('Time / s'), min: 0, max: run.dur, step: run.xStep },
        y: { label: t('Temperature / °C'), min: ymin, max: ymax, step: ymax - ymin > 20 ? 5 : 2 },
        series: [
          { type: 'scatter', data: pts.map(function (x) { return [x.time, x.T]; }), name: t('readings') },
          { type: 'line', data: [[run.tEvent, yf(run.tEvent)], [to.value, yf(to.value)]], color: '--ink-2', width: 2, name: t('line of best fit, extrapolated') },
          { type: 'line', data: [[run.tEvent, ymin], [run.tEvent, ymax]], color: '--line-strong', width: 1, name: evName }
        ],
        annotations: [{ x: run.tEvent, y: a.Text, text: t('{T} °C at {s} s', { T: fx(a.Text, 1), s: run.tEvent }), dx: 70, dy: -14 }]
      };
      if (chart) chart.update(spec); else chart = S1.chart.plot(chartBox, spec);

      var pE = a.cor.err, pU = a.unc.err;
      var h = '<table class="data"><caption>' + t('Worked out from the line you drew (check your own working first)') + '</caption><thead><tr><th scope="col">' + t('Quantity') + '</th><th scope="col" class="num">' + t('From the highest reading') + '</th><th scope="col" class="num">' + t('From the extrapolated line') + '</th></tr></thead><tbody>' +
        '<tr><th scope="row">' + t('Temperature after') + '</th><td class="num">' + fx(a.Tmax, 1) + ' °C</td><td class="num">' + fx(a.Text, 2) + ' °C</td></tr>' +
        '<tr><th scope="row">ΔT</th><td class="num">' + fx(a.unc.dT, 2) + ' K</td><td class="num">' + fx(a.cor.dT, 2) + ' K</td></tr>' +
        '<tr><th scope="row"><i>Q</i> = <i>mc</i>Δ<i>T</i></th><td class="num">' + fx(a.unc.Q / 1000, 3) + ' kJ</td><td class="num">' + fx(a.cor.Q / 1000, 3) + ' kJ</td></tr>' +
        '<tr><th scope="row"><i>n</i></th><td class="num" colspan="2">' + t('{n} mol ({what})', { n: run.nStudent.toPrecision(3), what: neut ? t('limiting reactant, from c × V') : t('fuel burned, from the loss in mass ÷ M') }) + '</td></tr>' +
        '<tr><th scope="row">ΔH</th><td class="num">' + fx(a.unc.dH, 1) + ' ' + t('kJ mol⁻¹') + '</td><td class="num">' + fx(a.cor.dH, 1) + ' ' + t('kJ mol⁻¹') + '</td></tr>' +
        '<tr><th scope="row">' + t('Literature (textbook) value') + '</th><td class="num" colspan="2">' + fx(run.lit, 0) + ' ' + t('kJ mol⁻¹') + '</td></tr>' +
        '<tr><th scope="row">' + t('Percentage error') + '</th><td class="num">' + pU.toFixed(1) + ' %</td><td class="num">' + pE.toFixed(1) + ' %</td></tr>' +
        '<tr><th scope="row">' + t('Percentage uncertainty in ΔH') + '</th><td class="num">' + a.pTotU.toFixed(1) + ' %</td><td class="num">' + a.pTot.toFixed(1) + ' %</td></tr>' +
        '</tbody></table>';
      var note = t('Slope of the line: {s} K per minute. Percentage uncertainties added: ΔT {a} %, mass {b} %, amount {c} %.', { s: fx(a.slope * 60, 2), a: a.pT.toFixed(1), b: a.pm.toFixed(1), c: a.pn.toFixed(1) });
      var verdict;
      if (neut) verdict = pE <= a.pTot ? t('The percentage error is no bigger than the percentage uncertainty: the result agrees with the textbook value within its uncertainty.') : t('The percentage error is bigger than the percentage uncertainty: look for a systematic error such as heat loss or heat absorbed by the container.');
      else verdict = t('Only about {p} % of the literature energy per mole shows up in the water. The rest went to the air and the apparatus, or the fuel did not burn completely. That is a systematic error, far bigger than the percentage uncertainty.', { p: Math.round(a.cor.dH / run.lit * 100) });
      out.innerHTML = h + '<p class="small">' + note + '</p><p class="small"><strong>' + verdict + '</strong></p>';
    }

    connect(shared.run);
  });
})();
