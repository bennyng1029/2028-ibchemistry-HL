/* ==========================================================================
   Widgets for the rates-of-reaction lab (Reactivity 2.2).
   lab-rates.rig         Marble chips (CaCO3) + hydrochloric acid, followed by a gas syringe (volume of CO2)
                         or by a balance (mass lost from an open flask). Choose [HCl], temperature, form of
                         the solid and reading interval. Raw-data table, live graph, best-fit curve, a tangent
                         with its gradient triangle, an initial-rate log and a rate-against-concentration graph.
   lab-rates.clock       "Disappearing cross" clock: Na2S2O3(aq) + 2HCl(aq). Vary the volume (so the
                         concentration) of thiosulfate and the temperature; 1/t is used as a measure of rate.
   lab-rates.arrhenius   (Additional HL) A temperature series with the clock reaction, plotted as ln(1/t)
                         against 1/T. Gradient = -Ea/R, so Ea = -gradient x R.

   Models (all values are for a typical school practical; the hidden "true" values change on every new run).
   Rig: dV/dt = r0 x [HCl] x a x f(T) x (1 - V/Vmax)^(2/3) x (acid left), first order in [H+], where a is a
   relative surface-area factor (lumps 1, small chips 3, powder 6) and (1 - V/Vmax)^(2/3) is the shrinking
   solid. f(T) = exp(Ea/R (1/293.15 - 1/T)), Ea about 42 kJ mol-1 (apparent value, varies a little per run).
   Systematic effects built in: the bung / balance is not ready for 2-5 s after mixing (that much of the
   curve is lost), 4-8 % of the CO2 stays dissolved, syringe readings to 1 cm3 (balance to 0.01 g).
   Clock: t = t_ref x (50 / V) x exp(Ea/R (1/T_eff - 1/293.15)), first order in thiosulfate, Ea about
   50 kJ mol-1, T_eff is a little below the starting temperature (the mixture cools in the room), the
   endpoint is judged with about 4 % random scatter. Constants: R = 8.31 J K-1 mol-1; M(CaCO3) = 100.09;
   M(CO2) = 44.01; molar volume of gas at room temperature taken as 24.0 dm3 mol-1 (textbook value).
   Every visible string goes through t().
   ========================================================================== */
(function () {
  'use strict';
  var S1 = window.S1, el = S1.util.el;
  var t = S1.t || function (s, v) { return v ? s.replace(/\{(\w+)\}/g, function (_, k) { return v[k]; }) : s; };
  var MINUS = '−';
  var R = 8.31, TREF = 293.15, VM = 24.0, MCO2 = 44.01, MCACO3 = 100.09, VACID = 50.0;

  function rand(a, b) { return a + Math.random() * (b - a); }
  function gauss() { var u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  function sgn(x) { return String(x).replace('-', MINUS); }
  function font(w, px, bold, mono) { return (bold ? '700 ' : '') + px + 'px ' + (w.color(mono ? '--font-mono' : '--font-body') || 'sans-serif'); }
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  function sup(n) { return String(n).split('').map(function (c) { return SUP[c] || c; }).join(''); }
  /* A number to sf significant figures; very small or large numbers as a × 10^n. */
  function num(x, sf) {
    if (x == null || !isFinite(x)) return '–';
    if (x === 0) return '0';
    var a = Math.abs(x);
    if (a < 0.01 || a >= 1e5) { var e = Math.floor(Math.log(a) / Math.LN10 + 1e-12), m = x / Math.pow(10, e); return sgn(m.toFixed(sf - 1)) + ' × 10' + sup(e); }
    var s = x.toPrecision(sf);
    return sgn(s.indexOf('e') >= 0 ? String(Number(s)) : s);
  }
  function fix(x, dp) { return sgn(x.toFixed(dp)); }
  function niceUp(v, list) { for (var i = 0; i < list.length; i++) if (list[i] >= v) return list[i]; return list[list.length - 1]; }
  function stepFor(span) { var ss = [1, 2, 5, 10, 20, 50, 100, 200], i; for (i = 0; i < ss.length; i++) if (span / ss[i] <= 6) return ss[i]; return 200; }

  /* Least-squares line y = m x + c. */
  function linfit(pts) {
    var n = pts.length, sx = 0, sy = 0, sxx = 0, sxy = 0;
    pts.forEach(function (p) { sx += p[0]; sy += p[1]; sxx += p[0] * p[0]; sxy += p[0] * p[1]; });
    var d = n * sxx - sx * sx; if (!d) return null;
    var m = (n * sxy - sx * sy) / d; return { m: m, c: (sy - m * sx) / n };
  }

  /* Local quadratic fit to the readings nearest to t0 (a "smooth curve through the points"):
     returns the curve value at t0 and the gradient of the tangent there. */
  function localFit(rows, t0) {
    if (rows.length < 5) return null;
    var k = Math.min(rows.length, 7);
    var near = rows.slice().sort(function (a, b) { return Math.abs(a.time - t0) - Math.abs(b.time - t0); }).slice(0, k);
    var S = [0, 0, 0, 0, 0], B = [0, 0, 0];
    near.forEach(function (p) {
      var u = p.time - t0, y = p.y;
      for (var i = 0; i < 5; i++) S[i] += Math.pow(u, i);
      B[0] += y; B[1] += u * y; B[2] += u * u * y;
    });
    var A = [[S[0], S[1], S[2], B[0]], [S[1], S[2], S[3], B[1]], [S[2], S[3], S[4], B[2]]], i, j, c;
    for (i = 0; i < 3; i++) {
      var piv = i; for (j = i + 1; j < 3; j++) if (Math.abs(A[j][i]) > Math.abs(A[piv][i])) piv = j;
      var tmp = A[i]; A[i] = A[piv]; A[piv] = tmp;
      if (Math.abs(A[i][i]) < 1e-12) return null;
      for (j = i + 1; j < 3; j++) { var f = A[j][i] / A[i][i]; for (c = i; c < 4; c++) A[j][c] -= f * A[i][c]; }
    }
    var x = [0, 0, 0];
    for (i = 2; i >= 0; i--) { var s = A[i][3]; for (j = i + 1; j < 3; j++) s -= A[i][j] * x[j]; x[i] = s / A[i][i]; }
    return { y: x[0], m: x[1] };
  }

  /* ======================================================================
     Rig: CaCO3 + HCl, gas syringe or balance
     ====================================================================== */
  S1.widgets.register('lab-rates.rig', function (w) {
    var conc = 1.0, Tc = 20, form = 'lump', method = 'syringe', interval = 10, speed = 30;
    var FORMS = { lump: 1, small: 3, powder: 6 };

    w.select({ label: t('Method'), value: method, options: [
      { value: 'syringe', label: t('Gas syringe, 100 cm³ (±0.5 cm³)') }, { value: 'balance', label: t('Balance, mass lost (±0.01 g)') }],
      onChange: function (v) { method = v; reset(); } });
    w.select({ label: t('HCl(aq), 50.0 cm³, concentration'), value: '1', options: [
      { value: '0.5', label: t('0.50 mol dm⁻³') }, { value: '1', label: t('1.00 mol dm⁻³') }, { value: '1.5', label: t('1.50 mol dm⁻³') }, { value: '2', label: t('2.00 mol dm⁻³') }],
      onChange: function (v) { conc = Number(v); reset(); } });
    w.select({ label: t('Temperature of the acid'), value: '20', options: [
      { value: '20', label: t('20 °C (room temperature)') }, { value: '30', label: t('30 °C') }, { value: '40', label: t('40 °C') }, { value: '50', label: t('50 °C') }],
      onChange: function (v) { Tc = Number(v); reset(); } });
    w.select({ label: t('0.250 g of CaCO₃ as'), value: form, options: [
      { value: 'lump', label: t('large marble chips') }, { value: 'small', label: t('small marble chips') }, { value: 'powder', label: t('powder') }],
      onChange: function (v) { form = v; reset(); } });
    w.select({ label: t('Reading every'), value: '10', options: [
      { value: '2', label: t('2 s') }, { value: '5', label: t('5 s') }, { value: '10', label: t('10 s') }, { value: '30', label: t('30 s') }],
      onChange: function (v) { interval = Number(v); reset(); } });
    w.select({ label: t('Clock speed'), value: '30', options: [
      { value: '10', label: t('10 × real time') }, { value: '30', label: t('30 × real time') }, { value: '100', label: t('100 × real time') }],
      onChange: function (v) { speed = Number(v); } });

    var btnGo = w.button(t('Start'), function () { if (run.done) return; if (going) { loop.stop(); going = false; } else { loop.start(true); going = true; } label(); }, { primary: true });
    w.button(t('Run to the end'), function () { loop.stop(); going = false; while (!run.done) step(0.5); after(); label(); });
    w.button(t('New run'), function () { reset(); });
    var btnFit = w.button(t('Show best-fit curve'), function () { showFit = !showFit; after(); });
    var btnTan = w.button(t('Show tangent'), function () { showTan = !showTan; after(); });
    var tanSlider = w.slider({ label: t('Tangent at time t'), min: 0, max: 300, step: 1, value: 0, unit: ' s', onInput: function () { after(); } });
    w.button(t('Log the initial rate'), function () { logRate(); });
    var btnTrue = w.button(t('Reveal the model’s initial rate'), function () { showTrue = !showTrue; after(); });
    w.button(t('Clear the log'), function () { logRows = []; after(); });

    var setTime = w.readoutItem(t('Time'));
    var setVal = w.readoutItem(t('Reading'));
    var setN = w.readoutItem(t('Readings'));
    var setTan = w.readoutItem(t('Tangent'), { text: true });
    var setTrue = w.readoutItem(t('Model check'), { text: true });
    var setRatio = w.readoutItem(t('From the log'), { text: true });

    var cv = w.canvas({ height: 200, label: t('Apparatus: a conical flask containing hydrochloric acid and calcium carbonate. The gas goes to a gas syringe whose plunger moves out as carbon dioxide collects, or, in the other method, the open flask stands on a balance.') });
    var chartBox = el('div', { class: 'rt-chart' }); w.stage.appendChild(chartBox);
    var tableBox = el('div', { class: 'table-scroll rt-table', tabindex: '0' }); w.stage.appendChild(tableBox);
    var logBox = el('div', { class: 'table-scroll rt-table', tabindex: '0' }); w.stage.appendChild(logBox);
    var chartBox2 = el('div', { class: 'rt-chart' }); w.stage.appendChild(chartBox2);

    var run, going = false, showFit = false, showTan = false, showTrue = false, chart = null, chart2 = null, logRows = [];
    var loop = w.loop(function (dt) { var sim = dt * speed, n = Math.ceil(sim / 0.5); for (var i = 0; i < n && !run.done; i++) step(sim / n); after(); if (run.done) { loop.stop(); going = false; label(); } });

    function label() { btnGo.textContent = run.done ? t('Run finished') : going ? t('Pause') : (run.time > 0 ? t('Continue') : t('Start')); btnGo.disabled = run.done; }

    /* The model: the volume of CO2 (cm3, at room temperature) made, against time since mixing. */
    function simulate(c, T, a, r0f, EaJ, Vmax) {
      var fT = Math.exp(EaJ / R * (1 / TREF - 1 / (T + 273.15))), ri = 0.6 * r0f * c * a * fT;
      var dt = 0.05, V = 0, tt = 0, arr = [0], hn = c * VACID, t995 = null;
      while (V < Vmax * 0.9995 && tt < 1500) {
        var f = V / Vmax, acid = Math.max(0, 1 - (2 * V / VM) / hn);
        V += ri * Math.pow(Math.max(0, 1 - f), 2 / 3) * acid * dt;
        if (V > Vmax) V = Vmax;
        tt += dt; arr.push(V);
        if (t995 == null && V >= Vmax * 0.995) t995 = tt;
      }
      if (t995 == null) t995 = tt;
      return { ri: ri, dt: dt, arr: arr, t995: t995, at: function (tau) { var i = Math.min(arr.length - 1, Math.max(0, Math.round(tau / dt))); return i >= arr.length - 1 && V >= Vmax * 0.9995 ? Vmax : arr[i]; } };
    }

    function reset() {
      loop.stop(); going = false; showFit = false; showTan = false; showTrue = false;
      var a = FORMS[form], mass = 0.250 + rand(-0.004, 0.004), Vmax = mass / MCACO3 * 1000 * VM;
      var Ea = rand(38, 46) * 1000, r0f = rand(0.94, 1.06), ds = rand(2, 5), fd = rand(0.04, 0.08) * Math.max(0.3, 1 - (Tc - 20) / 60);
      var sim = simulate(conc, Tc, a, r0f, Ea, Vmax);
      var tEnd = Math.max(sim.t995 - ds, 2 * interval);
      var dur = niceUp(tEnd * 1.12 + interval, [10, 20, 30, 40, 60, 80, 100, 120, 150, 200, 250, 300, 400, 500, 600, 800, 1000, 1200]);
      run = { conc: conc, Tc: Tc, form: form, method: method, interval: interval, a: a, sim: sim, Vmax: Vmax, ds: ds, fd: fd, dur: dur,
        m0: Math.round(rand(128.5, 131.5) * 100) / 100, time: 0, nextRead: 0, rows: [], done: false, evap: 2e-6 * (Tc - 20) };
      tanSlider.setRange(0, dur, 1, true); tanSlider.set(0, true);
      after(); label();
    }

    /* What the instrument would show with no random error, at time tm after the apparatus was ready. */
    function trueY(tm) {
      var r = run, dv = Math.max(0, r.sim.at(tm + r.ds) - r.sim.at(r.ds)) * (1 - r.fd);
      return r.method === 'syringe' ? dv : dv / VM * MCO2 / 1000 + r.evap * tm;
    }
    function step(dt) {
      var r = run; r.time += dt;
      while (r.time >= r.nextRead - 1e-9 && r.nextRead <= r.dur + 1e-9) { record(r.nextRead); r.nextRead += r.interval; }
      if (r.time >= r.dur) r.done = true;
    }
    function record(tm) {
      var r = run, row;
      if (r.method === 'syringe') {
        var v = Math.max(0, Math.round(trueY(tm) + (tm > 0 ? gauss() * 0.3 : 0)));
        row = { time: Math.round(tm * 10) / 10, y: v, raw: v };
      } else {
        var m = Math.round((r.m0 - trueY(tm) + (tm > 0 ? gauss() * 0.004 : 0)) * 100) / 100;
        row = { time: Math.round(tm * 10) / 10, y: Math.round((r.m0 - m) * 100) / 100, raw: m };
      }
      r.rows.push(row);
    }

    var isSyr = function () { return run.method === 'syringe'; };
    var unitY = function () { return isSyr() ? t('cm³') : t('g'); };
    var unitRate = function () { return isSyr() ? t('cm³ s⁻¹') : t('g s⁻¹'); };
    function yFmt(v) { return isSyr() ? String(Math.round(v)) : v.toFixed(2); }

    function yMax() { return isSyr() ? 70 : 0.12; }

    /* tangent for the slider position */
    function tangent() {
      var r = run, t0 = Number(tanSlider.value) || 0, f = localFit(r.rows, t0);
      if (!f) return null;
      var a = Math.max(r.interval, Math.min(r.dur / 5, 0.4 * yMax() / Math.max(1e-9, Math.abs(f.m)))), x1 = t0 < a ? t0 : t0 - a, x2 = x1 + 2 * a;
      if (x2 > r.dur) { x2 = r.dur; x1 = Math.max(0, x2 - 2 * a); }
      var y1 = f.y + f.m * (x1 - t0), y2 = f.y + f.m * (x2 - t0);
      return { t0: t0, y0: f.y, m: f.m, x1: x1, x2: x2, y1: y1, y2: y2 };
    }

    function logRate() {
      var f = localFit(run.rows, 0);
      if (!f) { setTan(t('Not enough readings yet. Run the experiment first (at least 5 readings).')); return; }
      logRows.push({ conc: run.conc, Tc: run.Tc, form: run.form, method: run.method, rate: f.m, ri: isSyr() ? run.sim.ri : run.sim.ri / VM * MCO2 / 1000 });
      showTan = true; tanSlider.set(0, true); after();
    }

    function formName(f) { return f === 'lump' ? t('large chips') : f === 'small' ? t('small chips') : t('powder'); }

    function after() {
      var r = run, cur = trueY(r.time);
      setTime(t('{s} s', { s: Math.round(r.time) }));
      setVal(isSyr() ? t('{v} cm³ of gas', { v: Math.round(cur) }) : t('{v} g lost', { v: cur.toFixed(2) }));
      setN(String(r.rows.length));
      var tg = tangent();
      btnFit.textContent = showFit ? t('Hide best-fit curve') : t('Show best-fit curve');
      btnTan.textContent = showTan ? t('Hide tangent') : t('Show tangent');
      btnTrue.textContent = showTrue ? t('Hide the model’s initial rate') : t('Reveal the model’s initial rate');
      if (!showTan) setTan(t('Press “Show tangent”, then move the slider.'));
      else if (!tg) setTan(t('Not enough readings for a tangent (at least 5 are needed).'));
      else setTan(t('at t = {t0} s the gradient is {m} {u}, from Δ{y} / Δ{x} = {dy} / {dx} s', { t0: Math.round(tg.t0), m: num(Math.abs(tg.m) < 1e-12 ? 0 : tg.m, 3), u: unitRate(),
        y: isSyr() ? 'V' : 'm', x: 't', dy: num(tg.y2 - tg.y1, 3) + ' ' + unitY(), dx: num(tg.x2 - tg.x1, 3) }));
      if (!showTrue) setTrue(t('Hidden. Log your initial rate first, then compare.'));
      else {
        var tr = isSyr() ? r.sim.ri : r.sim.ri / VM * MCO2 / 1000, f0 = localFit(r.rows, 0);
        setTrue(f0 ? t('model’s initial rate of CO₂ formation {a} {u}; yours (tangent at 0 s) {b} {u}; difference {p} %', { a: num(tr, 3), b: num(f0.m, 3), u: unitRate(), p: fix((f0.m - tr) / tr * 100, 0) })
          : t('model’s initial rate of CO₂ formation {a} {u}', { a: num(tr, 3), u: unitRate() }));
      }
      table(); logTable(); plot(tg); plot2(); cv.draw();
    }

    function table() {
      var r = run, syr = r.method === 'syringe';
      var h = '<table class="data"><caption>' + t('Raw data: {c} mol dm⁻³ HCl at {T} °C, {f}', { c: r.conc.toFixed(2), T: r.Tc, f: formName(r.form) }) + '</caption><thead><tr><th scope="col" class="num">' + t('Time / s') + '<br>' + t('±1 s') + '</th>' +
        (syr ? '<th scope="col" class="num">' + t('Volume of gas / cm³') + '<br>' + t('±0.5 cm³') + '</th>' :
          '<th scope="col" class="num">' + t('Balance reading / g') + '<br>' + t('±0.01 g') + '</th><th scope="col" class="num">' + t('Mass lost / g') + '<br>' + t('±0.02 g') + '</th>') + '</tr></thead><tbody>';
      if (!r.rows.length) h += '<tr><td colspan="' + (syr ? 2 : 3) + '">' + t('No readings yet. Press Start.') + '</td></tr>';
      r.rows.forEach(function (x) {
        h += '<tr><td class="num">' + x.time + '</td>' + (syr ? '<td class="num">' + x.raw + '</td>' : '<td class="num">' + x.raw.toFixed(2) + '</td><td class="num">' + x.y.toFixed(2) + '</td>') + '</tr>';
      });
      tableBox.innerHTML = h + '</tbody></table>'; tableBox.scrollTop = tableBox.scrollHeight;
    }

    function logTable() {
      var h = '<table class="data"><caption>' + t('Results log: initial rates (gradient of the tangent at t = 0)') + '</caption><thead><tr><th scope="col" class="num">' + t('Run') + '</th><th scope="col" class="num">' + t('[HCl] / mol dm⁻³') + '</th><th scope="col" class="num">' + t('Temperature / °C') + '</th><th scope="col">' + t('CaCO₃') + '</th><th scope="col" class="num">' + t('Initial rate') + '</th></tr></thead><tbody>';
      if (!logRows.length) h += '<tr><td colspan="5">' + t('Empty. Run an experiment, then press “Log the initial rate”.') + '</td></tr>';
      logRows.forEach(function (x, i) {
        h += '<tr><td class="num">' + (i + 1) + '</td><td class="num">' + x.conc.toFixed(2) + '</td><td class="num">' + x.Tc + '</td><td>' + formName(x.form) + '</td><td class="num">' + num(x.rate, 3) + ' ' + (x.method === 'syringe' ? t('cm³ s⁻¹') : t('g s⁻¹')) + '</td></tr>';
      });
      logBox.innerHTML = h + '</tbody></table>';
    }

    function plot(tg) {
      if (!S1.chart) return;
      var r = run, pts = r.rows.map(function (x) { return [x.time, x.y]; });
      var series = [{ type: 'scatter', data: pts, name: t('readings'), color: '--accent' }];
      var ann = [];
      if (showFit && r.rows.length >= 5) {
        var cur = [], N = 40, i;
        for (i = 0; i <= N; i++) { var f = localFit(r.rows, r.dur * i / N); if (f) cur.push([r.dur * i / N, Math.max(0, f.y)]); }
        series.push({ type: 'line', data: cur, color: '--ink-2', width: 1.5, name: t('best-fit curve') });
      }
      if (showTan && tg) {
        series.push({ type: 'line', data: [[tg.x1, tg.y1], [tg.x2, tg.y2], [tg.x2, tg.y1], [tg.x1, tg.y1]], color: '--ink', width: 1.5, name: t('tangent and triangle') });
        ann.push({ x: (tg.x1 + tg.x2) / 2, y: tg.y1, text: t('Δx = {v} s', { v: num(tg.x2 - tg.x1, 3) }), dy: 13 });
        ann.push({ x: tg.x2, y: (tg.y1 + tg.y2) / 2, text: t('Δy = {v}', { v: num(tg.y2 - tg.y1, 3) }), dx: -34 });
      }
      if (!pts.length) series[0].data = [[0, -1000]];
      var spec = {
        label: isSyr() ? t('Graph of the volume of gas against time for the readings in the table') : t('Graph of the mass lost against time for the readings in the table'), height: 270,
        x: { label: t('Time / s'), min: 0, max: r.dur, step: stepFor(r.dur) },
        y: { label: isSyr() ? t('Volume of gas / cm³') : t('Mass lost / g'), min: 0, max: yMax(), step: isSyr() ? 10 : 0.02 },
        series: series, annotations: ann
      };
      if (chart) chart.update(spec); else chart = S1.chart.plot(chartBox, spec);
    }

    function plot2() {
      if (!S1.chart) return;
      var r = run, same = logRows.filter(function (x) { return x.Tc === r.Tc && x.form === r.form && x.method === r.method; });
      var pts = same.map(function (x) { return [x.conc, x.rate]; }), top = Math.max.apply(null, same.map(function (x) { return x.rate; }).concat([isSyr() ? 0.5 : 0.001]));
      var spec = {
        label: t('Graph of the initial rate against the concentration of hydrochloric acid, for the logged runs with the same temperature and form of calcium carbonate as the current run'), height: 230,
        x: { label: t('[HCl] / mol dm⁻³'), min: 0, max: 2.25, step: 0.25 },
        y: { label: t('Initial rate / {u}', { u: unitRate() }), min: 0, max: top * 1.2 },
        series: [{ type: 'scatter', data: pts.length ? pts : [[0, -1e9]], name: t('logged initial rates'), color: '--accent' }]
      };
      if (chart2) chart2.update(spec); else chart2 = S1.chart.plot(chartBox2, spec);
      if (same.length >= 2) {
        var lo = same.reduce(function (a, b) { return b.conc < a.conc ? b : a; }), hi = same.reduce(function (a, b) { return b.conc > a.conc ? b : a; });
        if (hi.conc > lo.conc) setRatio(t('concentration × {c}, initial rate × {r} (runs at {T} °C, {f})', { c: num(hi.conc / lo.conc, 3), r: num(hi.rate / lo.rate, 3), T: r.Tc, f: formName(r.form) }));
        else setRatio(t('Log runs at different concentrations (same temperature and form).'));
      } else setRatio(t('Log runs at two or more concentrations (same temperature and form) to compare.'));
    }

    /* The apparatus. */
    cv.draw(function (ctx, W, H) {
      var r = run; if (!r) return;
      var ink = w.color('--ink'), ink2 = w.color('--ink-2'), ink3 = w.color('--ink-3'), surf = w.color('--surface'), surf2 = w.color('--surface-2'),
        soft = w.color('--accent-soft'), accent = w.color('--accent');
      var syr = r.method === 'syringe', fx = Math.min(78, W * 0.24), base = H - 34, fw = 46, topN = base - 112, bodyTop = base - 62;
      var cur = trueY(r.time), frac = Math.min(1, cur / (syr ? 100 : 0.12));
      ctx.lineWidth = 1.6; ctx.lineJoin = 'round';
      if (!syr) {   // balance
        var bx = fx - 62, bw = 124;
        ctx.fillStyle = surf2; ctx.strokeStyle = ink; ctx.fillRect(bx, base + 2, bw, 20); ctx.strokeRect(bx, base + 2, bw, 20);
        ctx.fillStyle = ink; ctx.font = font(w, 13, true, true); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText((r.m0 - cur).toFixed(2) + ' g', fx, base + 12);
      } else { ctx.strokeStyle = ink; ctx.beginPath(); ctx.moveTo(fx - 62, base + 2); ctx.lineTo(fx + 62, base + 2); ctx.stroke(); }
      // flask
      function flask() { ctx.beginPath(); ctx.moveTo(fx - 9, topN); ctx.lineTo(fx - 9, bodyTop); ctx.lineTo(fx - fw, base); ctx.lineTo(fx + fw, base); ctx.lineTo(fx + 9, bodyTop); ctx.lineTo(fx + 9, topN); }
      ctx.save(); flask(); ctx.clip();
      ctx.fillStyle = soft; ctx.fillRect(fx - fw, base - 40, 2 * fw, 42);
      ctx.restore();
      ctx.strokeStyle = ink; flask(); ctx.stroke();
      // solid at the bottom
      ctx.fillStyle = surf; ctx.strokeStyle = ink2; ctx.lineWidth = 1;
      var left = 1 - Math.min(1, Math.max(0, r.sim.at(r.time + r.ds) / r.Vmax)), n = r.form === 'lump' ? 3 : r.form === 'small' ? 9 : 26, sz = r.form === 'lump' ? 11 : r.form === 'small' ? 6 : 2.5, k, shown = Math.max(left > 0.02 ? 1 : 0, Math.round(n * Math.pow(left, 2 / 3) + 0.0001));
      for (k = 0; k < shown; k++) { var px = fx - 28 + (k % (r.form === 'powder' ? 13 : 5)) * (sz + 3.4) + (Math.floor(k / 5) % 2) * 2, py = base - sz - 2 - (r.form === 'powder' ? Math.floor(k / 13) : Math.floor(k / 5)) * (sz + 1.5);
        ctx.fillRect(px, py, sz, sz); ctx.strokeRect(px + 0.5, py + 0.5, sz, sz); }
      // bubbles
      if (r.time > 0 && !r.done) { ctx.strokeStyle = ink2; for (k = 0; k < 6; k++) { ctx.beginPath(); ctx.arc(fx - 26 + k * 10 + ((r.time * 7 + k * 5) % 5), base - 24 - ((r.time * 9 + k * 13) % 20), 1.8, 0, Math.PI * 2); ctx.stroke(); } }
      // stopper / cotton wool
      ctx.lineWidth = 1.6;
      if (syr) {
        ctx.fillStyle = surf2; ctx.strokeStyle = ink; ctx.fillRect(fx - 11, topN - 8, 22, 9); ctx.strokeRect(fx - 11, topN - 8, 22, 9);
        // tube to syringe
        var sx = Math.max(fx + 66, W * 0.46), sw = W - sx - 12, sy = topN - 30;
        ctx.beginPath(); ctx.moveTo(fx, topN - 4); ctx.lineTo(fx, sy + 11); ctx.lineTo(sx, sy + 11); ctx.stroke();
        // syringe barrel
        ctx.fillStyle = surf; ctx.fillRect(sx, sy, sw, 22); ctx.strokeRect(sx, sy, sw, 22);
        var px2 = sx + sw * frac * 0.88;
        ctx.fillStyle = accent; ctx.fillRect(sx + 1, sy + 1, Math.max(0, px2 - sx - 1), 20);
        ctx.fillStyle = ink; ctx.fillRect(px2 - 2, sy - 3, 4, 28); ctx.beginPath(); ctx.moveTo(px2, sy + 11); ctx.lineTo(Math.min(W - 4, px2 + sw * 0.1 + 10), sy + 11); ctx.stroke();
        ctx.fillStyle = ink3; ctx.font = font(w, 11); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
        ctx.fillText(t('gas syringe'), sx, sy - 7);
        ctx.fillStyle = ink; ctx.font = font(w, 15, true, true); ctx.fillText(t('{v} cm³', { v: Math.round(cur) }), sx, sy + 46);
      } else {
        ctx.fillStyle = surf; ctx.strokeStyle = ink2; ctx.beginPath(); ctx.arc(fx, topN - 3, 11, Math.PI, 0); ctx.lineTo(fx + 9, topN + 2); ctx.lineTo(fx - 9, topN + 2); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = ink3; ctx.font = font(w, 11); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
        ctx.fillText(t('cotton wool plug'), fx + 18, topN - 6);
        var tx = Math.max(fx + 80, W * 0.5);
        ctx.fillStyle = ink3; ctx.fillText(t('balance reading'), tx, 40);
        ctx.fillStyle = ink; ctx.font = font(w, 20, true, true); ctx.fillText((r.m0 - cur).toFixed(2) + ' g', tx, 66);
        ctx.fillStyle = ink3; ctx.font = font(w, 11); ctx.fillText(t('mass lost'), tx, 94);
        ctx.fillStyle = ink; ctx.font = font(w, 15, true, true); ctx.fillText(cur.toFixed(2) + ' g', tx, 114);
      }
      ctx.fillStyle = ink3; ctx.font = font(w, 11); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      ctx.fillText(t('{c} mol dm⁻³ HCl, {T} °C, {f}', { c: r.conc.toFixed(2), T: r.Tc, f: formName(r.form) }), 6, H - 6);
    });

    reset();
    w.onCleanup(function () { if (chart) chart.destroy(); if (chart2) chart2.destroy(); });
  });

  /* ======================================================================
     Clock: Na2S2O3 + HCl, disappearing cross
     ====================================================================== */
  var CLOCK_TREF = 60;         /* s, for 50 cm3 of Na2S2O3 at 20 degrees C in this model */
  var CLOCK_CSTOCK = 0.100;    /* mol dm-3 */
  function clockTime(vol, Tinit, B) {
    var Teff = Tinit - 0.03 * (Tinit - 20);                         /* the mixture cools towards the room */
    return B.tref * (50 / vol) * Math.exp(B.Ea / R * (1 / (Teff + 273.15) - 1 / TREF));
  }
  function newBatch() { return { tref: CLOCK_TREF * rand(0.95, 1.05), Ea: rand(46, 54) * 1000, cal: rand(-0.3, 0.3) }; }
  function clockRun(vol, Tset, B) {
    var T0 = Tset + rand(-0.4, 0.4), tm = clockTime(vol, T0, B);
    var obs = Math.max(1.5, tm * (1 + 0.04 * gauss()) + 0.25 * gauss());
    return { vol: vol, Tset: Tset, Tread: Math.round((T0 + B.cal + gauss() * 0.15) * 2) / 2, t: Math.round(obs * 10) / 10 };
  }

  S1.widgets.register('lab-rates.clock', function (w) {
    var vol = 50, Tset = 20, speed = 60, B = newBatch(), rows = [], trial = null, showLine = false, chart = null, going = false;

    w.select({ label: t('Volume of 0.100 mol dm⁻³ Na₂S₂O₃(aq), made up to 50.0 cm³ with water'), value: '50', options: [
      { value: '10', label: t('10.0 cm³') }, { value: '20', label: t('20.0 cm³') }, { value: '30', label: t('30.0 cm³') }, { value: '40', label: t('40.0 cm³') }, { value: '50', label: t('50.0 cm³') }],
      onChange: function (v) { vol = Number(v); idle(); } });
    w.select({ label: t('Starting temperature'), value: '20', options: [20, 25, 30, 35, 40, 45, 50].map(function (x) { return { value: String(x), label: t('{x} °C', { x: x }) }; }),
      onChange: function (v) { Tset = Number(v); idle(); } });
    w.select({ label: t('Clock speed'), value: '60', options: [
      { value: '20', label: t('20 × real time') }, { value: '60', label: t('60 × real time') }, { value: '200', label: t('200 × real time') }],
      onChange: function (v) { speed = Number(v); } });
    var btnGo = w.button(t('Add 5.0 cm³ of HCl and start timing'), function () { if (going) return; start(); }, { primary: true });
    w.button(t('Skip to the end'), function () { if (trial) finish(); });
    var btnLine = w.button(t('Add line of best fit'), function () { showLine = !showLine; after(); });
    w.button(t('New batch (clear the table)'), function () { B = newBatch(); rows = []; trial = null; going = false; loop.stop(); showLine = false; after(); });

    var setT = w.readoutItem(t('Stopwatch'));
    var setC = w.readoutItem(t('[S₂O₃²⁻] in the mixture'));
    var setLine = w.readoutItem(t('Best-fit line'), { text: true });

    var cv = w.canvas({ height: 170, label: t('A conical flask seen from above, standing on a paper with a black cross. As sulfur forms the mixture turns cloudy and the cross fades. The stopwatch stops when the cross can no longer be seen.') });
    var chartBox = el('div', { class: 'rt-chart' }); w.stage.appendChild(chartBox);
    var tableBox = el('div', { class: 'table-scroll rt-table', tabindex: '0' }); w.stage.appendChild(tableBox);
    var loop = w.loop(function (dt) { if (!trial) return; trial.el += dt * speed; if (trial.el >= trial.r.t) finish(); else { setT(t('{s} s', { s: trial.el.toFixed(1) })); cv.draw(); } });

    function conc(v) { return CLOCK_CSTOCK * v / 55.0; }
    function idle() { if (!going) { trial = null; } after(); }
    function start() { trial = { r: clockRun(vol, Tset, B), el: 0 }; going = true; btnGo.disabled = true; loop.start(true); after(); }
    function finish() {
      loop.stop(); going = false; btnGo.disabled = false;
      var r = trial.r; rows.push(r); trial = { r: r, el: r.t, done: true }; after();
    }

    function after() {
      setT(trial ? t('{s} s', { s: Math.min(trial.el, trial.r.t).toFixed(1) }) : t('0.0 s'));
      setC(t('{c} mol dm⁻³', { c: num(conc(vol), 3) }));
      btnLine.textContent = showLine ? t('Hide line of best fit') : t('Add line of best fit');
      table(); plot(); cv.draw();
    }

    function table() {
      var h = '<table class="data"><caption>' + t('Raw data and processing: disappearing cross') + '</caption><thead><tr><th scope="col" class="num">' + t('V(Na₂S₂O₃) / cm³') + '<br>' + t('±0.5 cm³') + '</th><th scope="col" class="num">' + t('[S₂O₃²⁻] / mol dm⁻³') + '</th><th scope="col" class="num">' + t('Temperature / °C') + '<br>' + t('±0.5 °C') + '</th><th scope="col" class="num">' + t('Time, t / s') + '<br>' + t('±1 s') + '</th><th scope="col" class="num">' + t('1/t / s⁻¹') + '</th></tr></thead><tbody>';
      if (!rows.length) h += '<tr><td colspan="5">' + t('No runs yet. Press the first button.') + '</td></tr>';
      rows.forEach(function (x) { h += '<tr><td class="num">' + x.vol.toFixed(1) + '</td><td class="num">' + num(conc(x.vol), 3) + '</td><td class="num">' + x.Tread.toFixed(1) + '</td><td class="num">' + x.t.toFixed(1) + '</td><td class="num">' + num(1 / x.t, 3) + '</td></tr>'; });
      tableBox.innerHTML = h + '</tbody></table>'; tableBox.scrollTop = tableBox.scrollHeight;
    }

    function plot() {
      if (!S1.chart) return;
      var same = rows.filter(function (x) { return x.Tset === Tset; }), pts = same.map(function (x) { return [conc(x.vol), 1 / x.t]; });
      var top = Math.max.apply(null, pts.map(function (p) { return p[1]; }).concat([0.02])), ymax = niceUp(top * 1.15, [0.02, 0.04, 0.06, 0.1, 0.2, 0.3, 0.5, 1]);
      var series = [{ type: 'scatter', data: pts.length ? pts : [[0, -1]], name: t('runs at {T} °C', { T: Tset }), color: '--accent' }], fit = null;
      if (showLine && pts.length >= 3) {
        fit = linfit(pts);
        if (fit) series.push({ type: 'line', data: [[0, fit.c], [0.1, fit.c + fit.m * 0.1]], color: '--ink-2', width: 1.5, name: t('line of best fit') });
      }
      setLine(fit ? t('1/t = {m} × [S₂O₃²⁻] {s} {c} (intercept close to 0 means 1/t is proportional to concentration)', { m: num(fit.m, 3), s: fit.c < 0 ? MINUS : '+', c: num(Math.abs(fit.c), 2) })
        : t('Needs at least 3 runs at the temperature shown, and the line switched on.'));
      var spec = { label: t('Graph of 1/t against the concentration of sodium thiosulfate for the runs at the chosen starting temperature'), height: 240,
        x: { label: t('[S₂O₃²⁻] / mol dm⁻³'), min: 0, max: 0.1, step: 0.02 }, y: { label: t('1/t / s⁻¹'), min: 0, max: ymax }, series: series };
      if (chart) chart.update(spec); else chart = S1.chart.plot(chartBox, spec);
    }

    cv.draw(function (ctx, W, H) {
      var ink = w.color('--ink'), ink2 = w.color('--ink-2'), ink3 = w.color('--ink-3'), surf = w.color('--surface'), surf2 = w.color('--surface-2'), soft = w.color('--accent-soft');
      var cx = Math.min(W * 0.3, 120), cy = H / 2, rad = Math.min(62, H / 2 - 8);
      var p = trial ? Math.min(1, trial.el / trial.r.t) : 0;
      ctx.lineWidth = 1.6;
      ctx.fillStyle = surf; ctx.strokeStyle = ink; ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, rad - 3, 0, Math.PI * 2); ctx.clip();
      ctx.globalAlpha = Math.max(0.05, 1 - Math.pow(p, 1.6)); ctx.strokeStyle = ink; ctx.lineWidth = 7;
      ctx.beginPath(); ctx.moveTo(cx - rad * 0.55, cy - rad * 0.55); ctx.lineTo(cx + rad * 0.55, cy + rad * 0.55); ctx.moveTo(cx + rad * 0.55, cy - rad * 0.55); ctx.lineTo(cx - rad * 0.55, cy + rad * 0.55); ctx.stroke();
      ctx.globalAlpha = Math.min(0.97, Math.pow(p, 1.2) * 0.97); ctx.fillStyle = surf2; ctx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
      ctx.restore(); ctx.globalAlpha = 1;
      var tx = Math.max(cx + rad + 24, W * 0.5);
      ctx.fillStyle = ink3; ctx.font = font(w, 11); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      ctx.fillText(t('view from above'), tx, 34);
      ctx.fillStyle = ink; ctx.font = font(w, 22, true, true);
      ctx.fillText(t('{s} s', { s: (trial ? Math.min(trial.el, trial.r.t) : 0).toFixed(1) }), tx, 64);
      ctx.fillStyle = ink3; ctx.font = font(w, 11); ctx.fillText(t('mixture'), tx, 94);
      ctx.fillStyle = ink; ctx.font = font(w, 13, true);
      ctx.fillText(trial && trial.done ? t('cross gone') : trial ? t('cross fading') : t('clear, cross visible'), tx, 112);
      ctx.fillStyle = ink3; ctx.font = font(w, 11); ctx.fillText(t('{v} cm³ Na₂S₂O₃, {T} °C', { v: vol.toFixed(1), T: Tset }), tx, H - 8);
    });

    after();
    w.onCleanup(function () { if (chart) chart.destroy(); });
  });

  /* ======================================================================
     Arrhenius plot from a temperature series (Additional HL)
     ====================================================================== */
  S1.widgets.register('lab-rates.arrhenius', function (w) {
    var set = 'wide', B = null, rows = [], showLine = false, showTrue = false, chart = null;
    var SETS = { wide: [20, 25, 30, 35, 40, 45, 50], narrow: [20, 22, 24, 26, 28, 30] };

    w.select({ label: t('Temperatures'), value: set, options: [
      { value: 'wide', label: t('20 to 50 °C, seven runs') }, { value: 'narrow', label: t('20 to 30 °C, six runs') }],
      onChange: function (v) { set = v; run(); } });
    w.button(t('Run a new series'), function () { run(); }, { primary: true });
    var btnLine = w.button(t('Add line of best fit'), function () { showLine = !showLine; after(); });
    var btnTrue = w.button(t('Compare with the model’s Eₐ'), function () { showTrue = !showTrue; after(); });

    var setG = w.readoutItem(t('Gradient'));
    var setE = w.readoutItem(t('Eₐ from the gradient'));
    var setC = w.readoutItem(t('Model check'), { text: true });

    var chartBox = el('div', { class: 'rt-chart' }); w.stage.appendChild(chartBox);
    var tableBox = el('div', { class: 'table-scroll rt-table', tabindex: '0' }); w.stage.appendChild(tableBox);

    function run() {
      B = newBatch(); showLine = false; showTrue = false;
      rows = SETS[set].map(function (T) {
        var r = clockRun(50, T, B), Tk = r.Tread + 273.15;
        return { T: r.Tread, Tk: Tk, x: 1000 / Tk, t: r.t, y: Math.log(1 / r.t) };
      });
      after();
    }

    function after() {
      var pts = rows.map(function (r) { return [r.x, r.y]; }), fit = linfit(pts), grad = fit ? fit.m * 1000 : null, Ea = grad == null ? null : -grad * R / 1000;
      btnLine.textContent = showLine ? t('Hide line of best fit') : t('Add line of best fit');
      btnTrue.textContent = showTrue ? t('Hide the model’s Eₐ') : t('Compare with the model’s Eₐ');
      setG(showLine && fit ? t('{g} K', { g: num(grad, 3) }) : '–');
      setE(showLine && fit ? t('{e} kJ mol⁻¹', { e: num(Ea, 3) }) : '–');
      var tr = B.Ea / 1000;
      setC(showTrue ? (showLine && fit ? t('model’s Eₐ {a} kJ mol⁻¹; yours {b} kJ mol⁻¹; difference {p} %', { a: num(tr, 3), b: num(Ea, 3), p: fix((Ea - tr) / tr * 100, 1) }) : t('model’s Eₐ {a} kJ mol⁻¹ (add the line to compare)', { a: num(tr, 3) })) : t('Hidden. Find Eₐ first, then compare.'));
      table();
      if (!S1.chart) return;
      var xs = rows.map(function (r) { return r.x; }), ys = rows.map(function (r) { return r.y; });
      var x0 = Math.floor((Math.min.apply(null, xs) - 0.02) * 50) / 50, x1 = Math.ceil((Math.max.apply(null, xs) + 0.02) * 50) / 50;
      var y0 = Math.floor(Math.min.apply(null, ys) - 0.3), y1 = Math.ceil(Math.max.apply(null, ys) + 0.3);
      var series = [{ type: 'scatter', data: pts, name: t('readings'), color: '--accent' }];
      if (showLine && fit) series.push({ type: 'line', data: [[x0, fit.m * x0 + fit.c], [x1, fit.m * x1 + fit.c]], color: '--ink-2', width: 1.5, name: t('line of best fit') });
      var spec = { label: t('Graph of ln(1/t) against 1000/T for the temperature series. The points fall close to a straight line with a negative gradient.'), height: 260,
        x: { label: t('1/T / 10⁻³ K⁻¹'), min: x0, max: x1, step: x1 - x0 > 0.25 ? 0.1 : x1 - x0 > 0.12 ? 0.05 : 0.02, format: function (v) { return v.toFixed(2); } },
        y: { label: t('ln(1/t)'), min: y0, max: y1, step: 1 }, series: series };
      if (chart) chart.update(spec); else chart = S1.chart.plot(chartBox, spec);
    }

    function table() {
      var h = '<table class="data"><caption>' + t('Temperature series: 50.0 cm³ of 0.100 mol dm⁻³ Na₂S₂O₃ each time') + '</caption><thead><tr><th scope="col" class="num">' + t('Temperature / °C') + '<br>' + t('±0.5 °C') + '</th><th scope="col" class="num">' + t('T / K') + '</th><th scope="col" class="num">' + t('1/T / 10⁻³ K⁻¹') + '</th><th scope="col" class="num">' + t('Time, t / s') + '<br>' + t('±1 s') + '</th><th scope="col" class="num">' + t('ln(1/t)') + '</th></tr></thead><tbody>';
      rows.forEach(function (r) { h += '<tr><td class="num">' + r.T.toFixed(1) + '</td><td class="num">' + r.Tk.toFixed(2) + '</td><td class="num">' + r.x.toFixed(3) + '</td><td class="num">' + r.t.toFixed(1) + '</td><td class="num">' + fix(r.y, 3) + '</td></tr>'; });
      tableBox.innerHTML = h + '</tbody></table>';
    }

    run();
    w.onCleanup(function () { if (chart) chart.destroy(); });
  });
})();
