/* ==========================================================================
   Widgets for topic Reactivity 2.2 — How fast? The rate of chemical change
   (SL and HL core: 2.2.1–2.2.5).

   r2-2.rategraph   simulated marble-chip + acid experiment (gas syringe or mass
                    loss) with a draggable tangent: gradient = rate
   r2-2.collisions  particles in a box: temperature, concentration, Ea and
                    orientation; counts of collisions and successful collisions
   r2-2.mb          Maxwell–Boltzmann distribution at two temperatures, Ea
                    marker, shaded fraction, catalyst toggle
   r2-2.profile     energy profile with and without a catalyst (exo / endo)

   Every student-visible English string goes through t("…", {vars}).
   Colours come from CSS tokens. Nothing autoplays without a Pause control,
   and with reduced motion the collision box only moves after Play.
   ========================================================================== */
(function () {
  'use strict';
  var S1 = window.S1, chem = S1.chem;
  var t = S1.t || function (s, v) { return v ? s.replace(/\{(\w+)\}/g, function (_, k) { return v[k]; }) : s; };
  var MINUS = '−';

  /* ---------- shared helpers ------------------------------------------------ */
  function font(w, size, kind, weight) { return (weight ? weight + ' ' : '') + size + 'px ' + (w.color(kind === 'mono' ? '--font-mono' : '--font-body') || 'sans-serif'); }
  function sig(x, n) { return chem.toSig(x, n).replace('-', MINUS); }
  function signed(x, dp) { return (x > 0 ? '+' : '') + chem.fixed(x, dp == null ? 0 : dp); }
  function arrowHead(ctx, x, y, ang, size) {
    ctx.beginPath(); ctx.moveTo(x, y);
    ctx.lineTo(x - size * Math.cos(ang - 0.4), y - size * Math.sin(ang - 0.4));
    ctx.lineTo(x - size * Math.cos(ang + 0.4), y - size * Math.sin(ang + 0.4));
    ctx.closePath(); ctx.fill();
  }
  /** Vertical double-headed arrow from y1 to y2 at x. */
  function vArrow(ctx, x, y1, y2, color, width) {
    ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = width || 1.6;
    ctx.beginPath(); ctx.moveTo(x, y1); ctx.lineTo(x, y2); ctx.stroke();
    var dir = y2 > y1 ? 1 : -1;
    arrowHead(ctx, x, y2, dir > 0 ? Math.PI / 2 : -Math.PI / 2, 8);
  }
  /** Text with a translucent surface box behind it, so it stays legible over lines. */
  function label(w, ctx, text, x, y, align, color) {
    ctx.textAlign = align || 'center'; ctx.textBaseline = 'middle';
    var tw = ctx.measureText(text).width, x0 = align === 'left' ? x : align === 'right' ? x - tw : x - tw / 2;
    ctx.globalAlpha = 0.85; ctx.fillStyle = w.color('--surface'); ctx.fillRect(x0 - 3, y - 9, tw + 6, 18); ctx.globalAlpha = 1;
    ctx.fillStyle = color || w.color('--ink'); ctx.fillText(text, x, y);
  }
  function niceStep(span, target) {
    var raw = span / Math.max(1, target), pow = Math.pow(10, Math.floor(Math.log(raw) / Math.LN10)), f = raw / pow;
    return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * pow;
  }

  /* ---------- Maxwell–Boltzmann (3-D energy distribution) ------------------- */
  /* f(E) = 2/√π · (kT)^(−3/2) · √E · e^(−E/kT); the area under the curve is 1.
     Fraction with E ≥ Ea = erfc(√x) + 2√(x/π)·e^(−x), x = Ea/kT.               */
  function erfc(x) {   // Abramowitz and Stegun 7.1.26 (|error| < 1.5e-7), x ≥ 0
    var tt = 1 / (1 + 0.3275911 * x);
    var y = tt * (0.254829592 + tt * (-0.284496736 + tt * (1.421413741 + tt * (-1.453152027 + tt * 1.061405429))));
    return y * Math.exp(-x * x);
  }
  function mbDensity(E, kT) { return E <= 0 ? 0 : 2 / Math.sqrt(Math.PI) * Math.pow(kT, -1.5) * Math.sqrt(E) * Math.exp(-E / kT); }
  function mbFraction(Ea, kT) { var x = Ea / kT; return erfc(Math.sqrt(x)) + 2 * Math.sqrt(x / Math.PI) * Math.exp(-x); }

  /* ---------- the rate experiment model --------------------------------------
     CaCO3(s) + 2HCl(aq) → CaCl2(aq) + H2O(l) + CO2(g). Marble is in excess; the
     acid is limiting. V(t) = Vf (1 − e^(−kt)), so the rate (gradient) is
     k·Vf·e^(−kt). Vf = n(HCl)/2 × 24.0 dm3 mol-1 (room conditions, model value).
     k is proportional to the marble's surface area and inversely proportional to
     the volume of acid; it roughly doubles for a 10 K rise. Mass lost = n(CO2) × 44.01. */
  var VM_ROOM = 24.0, M_CO2 = 44.01;
  function rateRuns() {
    return [
      { id: 'std', label: t('Standard run'), short: t('standard'), vAcid: 20.0, cAcid: 0.400, area: 1, temp: 20,
        desc: t('2.00 g of large marble chips (excess) and 20.0 cm³ of 0.400 mol dm⁻³ hydrochloric acid at 20 °C.') },
      { id: 'small', label: t('Small chips (same mass)'), vAcid: 20.0, cAcid: 0.400, area: 2.5, temp: 20,
        desc: t('Same mass of marble as smaller chips: larger surface area. Same acid.') },
      { id: 'powder', label: t('Powdered marble (same mass)'), vAcid: 20.0, cAcid: 0.400, area: 7.5, temp: 20,
        desc: t('Same mass of marble as a powder: much larger surface area. Same acid.') },
      { id: 'half', label: t('Acid at half the concentration'), vAcid: 20.0, cAcid: 0.200, area: 1, temp: 20,
        desc: t('20.0 cm³ of 0.200 mol dm⁻³ acid: lower concentration and half the amount of acid.') },
      { id: 'dilute', label: t('Twice the volume of half-strength acid'), vAcid: 40.0, cAcid: 0.200, area: 1, temp: 20,
        desc: t('40.0 cm³ of 0.200 mol dm⁻³ acid: lower concentration but the same amount of acid.') },
      { id: 'hot', label: t('Acid at 30 °C'), vAcid: 20.0, cAcid: 0.400, area: 1, temp: 30,
        desc: t('The standard mixture, 10 °C warmer.') },
      { id: 'lessmarble', label: t('Half the mass of large chips'), vAcid: 20.0, cAcid: 0.400, area: 0.5, temp: 20,
        desc: t('1.00 g of large chips. The marble is still in excess, but there is less surface for the acid to attack.') }
    ];
  }
  function runModel(r) {
    var nAcid = r.vAcid / 1000 * r.cAcid, nCO2 = nAcid / 2;
    var k = 0.0120 * r.area * (20.0 / r.vAcid) * Math.pow(2, (r.temp - 20) / 10);
    return { k: k, nCO2: nCO2, Vf: nCO2 * VM_ROOM * 1000, mf: nCO2 * M_CO2 };
  }

  /* =======================================================================
     1. Rate from a graph: draggable tangent
     ======================================================================= */
  S1.widgets.register('r2-2.rategraph', function (w) {
    var RUNS = rateRuns(), TMAX = 360;
    var byId = {}; RUNS.forEach(function (r) { byId[r.id] = r; });
    var method = w.select({ label: t('What is measured'), value: w.options.method || 'volume', onChange: function () { newData(); update(); },
      options: [{ value: 'volume', label: t('Gas syringe: volume of CO₂') }, { value: 'mass', label: t('Balance: mass lost') }] });
    var cond = w.select({ label: t('Conditions'), value: w.options.run || 'std', onChange: function () { newData(); update(); },
      options: RUNS.map(function (r) { return { value: r.id, label: r.label }; }) });
    var tSlider = w.slider({ label: t('Time of the tangent'), min: 0, max: 300, step: 5, value: Number(w.options.tangent) || 60, unit: 's', onInput: update });
    w.button(t('Repeat the run'), function () { newData(); update(); });

    var setCond = w.readoutItem(t('This run'), { text: true });
    var setAt = w.readoutItem(t('Reading on the curve'));
    var setGrad = w.readoutItem(t('Gradient of the tangent = rate'));
    var setAvg = w.readoutItem(t('Average rate from 0 s'));
    var setFinal = w.readoutItem(t('Final reading'));

    var cv = w.canvas({ height: function (W) { return W < 480 ? 300 : 330; }, label: t('Graph of the volume of carbon dioxide collected, or the mass lost, against time for the chosen run, with the standard run as a dashed curve, the data points and a tangent at the chosen time. The numbers are in the readout.') });
    cv.el.style.touchAction = 'pan-y';
    cv.el.style.cursor = 'ew-resize';
    var data = [], geom = null;

    function isMass() { return method.value === 'mass'; }
    function yOf(m, tt) { var f = 1 - Math.exp(-m.k * tt); return isMass() ? m.mf * f : m.Vf * f; }
    function gradOf(m, tt) { var g = m.k * Math.exp(-m.k * tt); return isMass() ? m.mf * g : m.Vf * g; }
    function newData() {
      var m = runModel(byId[cond.value]); data = [];
      for (var tt = 0; tt <= TMAX; tt += 30) {
        var y = yOf(m, tt);
        if (tt > 0) y += (Math.random() - 0.5) * (isMass() ? 0.003 : 1.6);
        data.push([tt, isMass() ? Math.max(0, Math.round(y * 1000) / 1000) : Math.max(0, Math.round(y))]);
      }
    }

    cv.draw(function (ctx, W, H) {
      var ink = w.color('--ink'), ink2 = w.color('--ink-2'), ink3 = w.color('--ink-3'), grid = w.color('--line'), acc = w.color('--accent'), accInk = w.color('--accent-ink');
      var run = byId[cond.value], m = runModel(run), std = runModel(byId.std), tT = tSlider.value;
      var yMax = isMass() ? 0.20 : 100, yStep = isMass() ? 0.04 : 20;
      var L = W < 420 ? 50 : 58, R = 12, T = 14, B = 44, pw = W - L - R, ph = H - T - B;
      function X(v) { return L + v / TMAX * pw; }
      function Y(v) { return T + (1 - v / yMax) * ph; }
      geom = { L: L, pw: pw };
      ctx.lineWidth = 1; ctx.font = font(w, 11, 'mono');
      for (var gy = 0; gy <= yMax + 1e-9; gy += yStep) {
        var yy = Math.round(Y(gy)) + 0.5; ctx.strokeStyle = grid; ctx.beginPath(); ctx.moveTo(L, yy); ctx.lineTo(W - R, yy); ctx.stroke();
        ctx.fillStyle = ink3; ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; ctx.fillText(isMass() ? gy.toFixed(2) : String(Math.round(gy)), L - 6, yy);
      }
      var xStep = W < 420 ? 120 : 60;
      for (var gx = 0; gx <= TMAX; gx += xStep) {
        var xx = Math.round(X(gx)) + 0.5; ctx.strokeStyle = grid; ctx.beginPath(); ctx.moveTo(xx, T); ctx.lineTo(xx, T + ph); ctx.stroke();
        ctx.fillStyle = ink3; ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillText(String(gx), xx, T + ph + 5);
      }
      ctx.strokeStyle = ink; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(L + 0.5, T); ctx.lineTo(L + 0.5, T + ph + 0.5); ctx.lineTo(W - R, T + ph + 0.5); ctx.stroke();
      ctx.font = font(w, 12); ctx.fillStyle = ink2; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
      ctx.fillText(t('Time / s'), L + pw / 2, H - 3);
      ctx.save(); ctx.translate(12, T + ph / 2); ctx.rotate(-Math.PI / 2); ctx.textBaseline = 'middle';
      ctx.fillText(isMass() ? t('Mass lost / g') : t('Volume of CO₂ / cm³'), 0, 0); ctx.restore();

      ctx.save(); ctx.beginPath(); ctx.rect(L, T, pw, ph); ctx.clip();
      // standard run, dashed, for comparison
      if (run.id !== 'std') {
        ctx.strokeStyle = ink3; ctx.lineWidth = 1.6; ctx.setLineDash([6, 5]); ctx.beginPath();
        for (var s = 0; s <= TMAX; s += 3) { if (s) ctx.lineTo(X(s), Y(yOf(std, s))); else ctx.moveTo(X(s), Y(yOf(std, s))); }
        ctx.stroke(); ctx.setLineDash([]);
      }
      // this run
      ctx.strokeStyle = acc; ctx.lineWidth = 2.4; ctx.beginPath();
      for (var s2 = 0; s2 <= TMAX; s2 += 2) { if (s2) ctx.lineTo(X(s2), Y(yOf(m, s2))); else ctx.moveTo(X(s2), Y(yOf(m, s2))); }
      ctx.stroke();
      // data points (squares, so they read without colour)
      data.forEach(function (d) { ctx.fillStyle = w.color('--surface'); ctx.strokeStyle = ink; ctx.lineWidth = 1.3; ctx.fillRect(X(d[0]) - 3.5, Y(d[1]) - 3.5, 7, 7); ctx.strokeRect(X(d[0]) - 3.5, Y(d[1]) - 3.5, 7, 7); });
      // tangent
      var y0 = yOf(m, tT), g = gradOf(m, tT), span = 150;
      ctx.strokeStyle = ink; ctx.lineWidth = 2; ctx.beginPath();
      ctx.moveTo(X(tT - span), Y(y0 - g * span)); ctx.lineTo(X(tT + span), Y(y0 + g * span)); ctx.stroke();
      // gradient triangle: 60 s either side (clamped to the axes)
      var a = Math.max(0, tT - 60), b = tT + 60;
      if (b > TMAX) { b = TMAX; a = Math.max(0, TMAX - 120); }
      var ya = y0 + g * (a - tT), yb = y0 + g * (b - tT);
      ctx.strokeStyle = accInk; ctx.lineWidth = 1.3; ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.moveTo(X(a), Y(ya)); ctx.lineTo(X(b), Y(ya)); ctx.lineTo(X(b), Y(yb)); ctx.stroke(); ctx.setLineDash([]);
      ctx.restore();
      ctx.font = font(w, 11, 'mono');
      label(w, ctx, 'Δx = ' + Math.round(b - a) + ' s', (X(a) + X(b)) / 2, Math.min(T + ph - 10, Y(ya) + 12), 'center', accInk);
      var dyTxt = 'Δy = ' + (isMass() ? sig(yb - ya, 3) + ' g' : sig(yb - ya, 3) + ' cm³');
      var dyX = X(b) + 6, dyAlign = 'left';
      if (dyX + ctx.measureText(dyTxt).width > W - R) { dyX = X(b) - 6; dyAlign = 'right'; }
      label(w, ctx, dyTxt, dyX, Math.max(T + 10, (Y(ya) + Y(yb)) / 2), dyAlign, accInk);
      // tangent point (a ring + handle line so it reads without colour)
      ctx.strokeStyle = ink3; ctx.lineWidth = 1; ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.moveTo(X(tT), T + ph); ctx.lineTo(X(tT), Y(y0)); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = acc; ctx.beginPath(); ctx.arc(X(tT), Y(y0), 6, 0, 2 * Math.PI); ctx.fill();
      ctx.strokeStyle = ink; ctx.lineWidth = 1.5; ctx.stroke();
      // direct labels
      ctx.font = font(w, 12);
      label(w, ctx, run.id === 'std' ? t('standard run') : t('this run'), X(TMAX) - 4, Y(yOf(m, TMAX)) - 12, 'right', accInk);
      if (run.id !== 'std') {
        var ys = Y(yOf(std, TMAX)) + (yOf(std, TMAX) > yOf(m, TMAX) ? -12 : 12);
        if (Math.abs(ys - (Y(yOf(m, TMAX)) - 12)) < 16) ys += 18;
        label(w, ctx, t('standard (dashed)'), X(TMAX) - 4, ys, 'right', ink2);
      }
    });

    w.listen(cv.el, 'pointerdown', function (e) { dragging = true; moveTo(e); try { cv.el.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ } });
    w.listen(cv.el, 'pointermove', function (e) { if (dragging) moveTo(e); });
    w.listen(cv.el, 'pointerup', function () { dragging = false; });
    w.listen(cv.el, 'pointercancel', function () { dragging = false; });
    var dragging = false;
    function moveTo(e) {
      if (!geom) return;
      var r = cv.el.getBoundingClientRect(), x = e.clientX - r.left;
      var tt = Math.round(((x - geom.L) / geom.pw * TMAX) / 5) * 5;
      tSlider.set(Math.max(0, Math.min(300, tt)));
    }

    function update() {
      var run = byId[cond.value], m = runModel(run), tT = tSlider.value, mass = isMass();
      var y0 = yOf(m, tT), g = gradOf(m, tT);
      var a = Math.max(0, tT - 60), b = tT + 60; if (b > TMAX) { b = TMAX; a = Math.max(0, TMAX - 120); }
      var dy = g * (b - a);
      setCond(run.desc);
      setAt(mass ? t('{y} g lost at {t} s', { y: sig(y0, 3), t: tT }) : t('{y} cm³ at {t} s', { y: sig(y0, 3), t: tT }));
      setGrad(mass ? t('{dy} g ÷ {dx} s = {g} g s⁻¹', { dy: sig(dy, 3), dx: Math.round(b - a), g: chem.fmt(g, 3) })
        : t('{dy} cm³ ÷ {dx} s = {g} cm³ s⁻¹', { dy: sig(dy, 3), dx: Math.round(b - a), g: chem.fmt(g, 3) }));
      setAvg(tT === 0 ? t('no interval yet') : (mass ? t('{g} g s⁻¹', { g: chem.fmt(y0 / tT, 3) }) : t('{g} cm³ s⁻¹', { g: chem.fmt(y0 / tT, 3) })));
      setFinal(mass ? t('{y} g (acid used up)', { y: sig(m.mf, 3) }) : t('{y} cm³ (acid used up)', { y: sig(m.Vf, 3) }));
      cv.draw();
    }
    newData(); update();
  });

  /* =======================================================================
     2. Collision simulator
     ======================================================================= */
  /** Hard discs in a box (model units 400 × 240). A has a reactive end; B is round.
   *  An A–B collision succeeds if the kinetic energy along the line of centres is
   *  at least Ea AND B strikes within ±50° of A's reactive end. */
  function makeSim(rand) {
    rand = rand || Math.random;
    var BW = 400, BH = 240, R = 10, S0 = 100;
    var sim = { BW: BW, BH: BH, R: R, parts: [], T: 300, EaFactor: 2, cone: 50, time: 0, flashes: [],
      n: { coll: 0, energy: 0, orient: 0, success: 0 } };
    function gauss() { var u = 1 - rand(), v = rand(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
    sim.Ea = function () { return sim.EaFactor * S0 * S0; };
    sim.reset = function (nEach) {
      sim.parts = []; sim.time = 0; sim.flashes = []; sim.n = { coll: 0, energy: 0, orient: 0, success: 0 };
      var s = S0 * Math.sqrt(sim.T / 300);
      for (var k = 0; k < 2 * nEach; k++) {
        var p, ok, tries = 0;
        do {
          p = { x: R + rand() * (BW - 2 * R), y: R + rand() * (BH - 2 * R) };
          ok = sim.parts.every(function (q) { return (q.x - p.x) * (q.x - p.x) + (q.y - p.y) * (q.y - p.y) > 5 * R * R; });
        } while (!ok && ++tries < 4000);
        p.vx = gauss() * s; p.vy = gauss() * s; p.kind = k % 2 ? 'B' : 'A'; p.th = rand() * 2 * Math.PI; p.w = (rand() - 0.5) * 4;
        sim.parts.push(p);
      }
    };
    sim.setT = function (T) { var f = Math.sqrt(T / sim.T); sim.T = T; sim.parts.forEach(function (p) { p.vx *= f; p.vy *= f; }); };
    sim.step = function (dt) {
      var P = sim.parts, i, j, Ea = sim.Ea(), cosCone = Math.cos(sim.cone * Math.PI / 180);
      sim.time += dt;
      for (i = 0; i < P.length; i++) {
        var p = P[i]; p.x += p.vx * dt; p.y += p.vy * dt; p.th += p.w * dt;
        if (p.x < R) { p.x = R; p.vx = Math.abs(p.vx); } if (p.x > BW - R) { p.x = BW - R; p.vx = -Math.abs(p.vx); }
        if (p.y < R) { p.y = R; p.vy = Math.abs(p.vy); } if (p.y > BH - R) { p.y = BH - R; p.vy = -Math.abs(p.vy); }
      }
      for (i = 0; i < P.length; i++) for (j = i + 1; j < P.length; j++) {
        var a = P[i], b = P[j], dx = b.x - a.x, dy = b.y - a.y, d2 = dx * dx + dy * dy;
        if (d2 >= 4 * R * R || d2 === 0) continue;
        var d = Math.sqrt(d2), nx = dx / d, ny = dy / d, vn = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
        if (vn <= 0) continue;   // already moving apart
        a.vx -= vn * nx; a.vy -= vn * ny; b.vx += vn * nx; b.vy += vn * ny;   // equal masses: swap normal components
        var ov = (2 * R - d) / 2; a.x -= nx * ov; a.y -= ny * ov; b.x += nx * ov; b.y += ny * ov;
        if ((a.kind === 'A' && b.kind === 'B') || (a.kind === 'B' && b.kind === 'A')) {
          var A = a.kind === 'A' ? a : b, sg = a.kind === 'A' ? 1 : -1;
          var E = 0.25 * vn * vn, hit = (Math.cos(A.th) * nx + Math.sin(A.th) * ny) * sg >= cosCone;
          sim.n.coll++; if (E >= Ea) sim.n.energy++; if (hit) sim.n.orient++;
          if (E >= Ea && hit) { sim.n.success++; a.kind = 'C'; b.kind = 'C'; sim.flashes.push({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, age: 0 }); }
        }
      }
      sim.flashes.forEach(function (f) { f.age += dt; });
      sim.flashes = sim.flashes.filter(function (f) { return f.age < 0.8; });
    };
    sim.left = function () { var n = 0; sim.parts.forEach(function (p) { if (p.kind === 'A') n++; }); return n; };
    return sim;
  }

  S1.widgets.register('r2-2.collisions', function (w) {
    var sim = makeSim();
    var temp = w.slider({ label: t('Temperature'), min: 200, max: 600, step: 10, value: Number(w.options.temp) || 300, unit: 'K', onInput: function (v) { sim.setT(v); show(); } });
    var conc = w.slider({ label: t('Particles of each reactant (concentration)'), min: 4, max: 20, step: 1, value: Number(w.options.count) || 14, onInput: restart });
    var ea = w.select({ label: t('Activation energy'), value: 'high', onChange: function (v) { sim.EaFactor = v === 'low' ? 1.0 : 2.0; show(); },
      options: [{ value: 'high', label: t('Higher Ea') }, { value: 'low', label: t('Lower Ea (as with a catalyst)') }] });
    var loop = w.loop(function (dt) {
      var n = Math.max(1, Math.ceil(dt / (1 / 120)));
      for (var i = 0; i < n; i++) sim.step(dt / n);
      if (sim.left() === 0) { wanted = false; loop.stop(); playBtn.textContent = t('Play'); }
      show();
    });
    var wanted = !w.reducedMotion;
    var playBtn = w.button(wanted ? t('Pause') : t('Play'), function () {
      if (wanted) { wanted = false; loop.stop(); } else { if (sim.left() === 0) restart(); wanted = true; loop.start(true); }
      playBtn.textContent = wanted ? t('Pause') : t('Play');
    }, { primary: true });
    w.button(t('Reset'), restart);
    w.button(t('Run 20 s instantly'), function () {
      for (var i = 0; i < 20 * 120; i++) sim.step(1 / 120);
      sim.flashes = []; show();
    });

    var setTime = w.readoutItem(t('Time'));
    var setColl = w.readoutItem(t('A–B collisions'));
    var setEn = w.readoutItem(t('with E ≥ Ea'));
    var setOr = w.readoutItem(t('with the right orientation'));
    var setOk = w.readoutItem(t('Successful (both)'));
    var setLeft = w.readoutItem(t('A left'));
    var setRate = w.readoutItem(t('Collision frequency'));

    var cv = w.canvas({ height: function (W) { return Math.round(Math.min(W, 640) * 240 / 400) + 34; }, label: t('A box of moving particles. Reactant A is a filled circle with a dot marking its reactive end, reactant B is an open circle and product particles are small squares. A ring appears where a collision is successful. The counts are in the readout.') });
    cv.draw(function (ctx, W, H) {
      var ink = w.color('--ink'), ink3 = w.color('--ink-3'), acc = w.color('--accent'), surf = w.color('--surface'), line = w.color('--line-strong');
      var bw = Math.min(W, 640) - 2, sc = bw / sim.BW, bh = sim.BH * sc, ox = (W - bw) / 2, oy = 1;
      ctx.strokeStyle = ink; ctx.lineWidth = 1.5; ctx.strokeRect(ox, oy, bw, bh);
      var r = sim.R * sc;
      sim.parts.forEach(function (p) {
        var x = ox + p.x * sc, y = oy + p.y * sc;
        if (p.kind === 'A') {
          ctx.fillStyle = acc; ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fill();
          ctx.strokeStyle = ink; ctx.lineWidth = 1; ctx.stroke();
          ctx.fillStyle = ink; ctx.beginPath(); ctx.arc(x + Math.cos(p.th) * r * 0.62, y + Math.sin(p.th) * r * 0.62, Math.max(2, r * 0.32), 0, 2 * Math.PI); ctx.fill();
        } else if (p.kind === 'B') {
          ctx.fillStyle = surf; ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fill();
          ctx.strokeStyle = ink; ctx.lineWidth = 1.8; ctx.stroke();
        } else {
          ctx.fillStyle = line; ctx.fillRect(x - r * 0.75, y - r * 0.75, r * 1.5, r * 1.5);
          ctx.strokeStyle = ink3; ctx.lineWidth = 1; ctx.strokeRect(x - r * 0.75, y - r * 0.75, r * 1.5, r * 1.5);
        }
      });
      sim.flashes.forEach(function (f) {
        ctx.strokeStyle = acc; ctx.lineWidth = 2.5; ctx.globalAlpha = 1 - f.age / 0.8;
        ctx.beginPath(); ctx.arc(ox + f.x * sc, oy + f.y * sc, r * (1.4 + f.age * 4), 0, 2 * Math.PI); ctx.stroke(); ctx.globalAlpha = 1;
      });
      // key
      var ky = oy + bh + 18, kx = ox + 8, kr = 6;
      ctx.font = font(w, 12); ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
      ctx.fillStyle = acc; ctx.beginPath(); ctx.arc(kx + kr, ky, kr, 0, 2 * Math.PI); ctx.fill(); ctx.strokeStyle = ink; ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = ink; ctx.beginPath(); ctx.arc(kx + kr + 3.7, ky, 2, 0, 2 * Math.PI); ctx.fill();
      var txt = t('A (dot = reactive end)'); ctx.fillText(txt, kx + 2 * kr + 5, ky); kx += 2 * kr + 5 + ctx.measureText(txt).width + 14;
      ctx.fillStyle = surf; ctx.beginPath(); ctx.arc(kx + kr, ky, kr, 0, 2 * Math.PI); ctx.fill(); ctx.strokeStyle = ink; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.fillStyle = ink; txt = t('B'); ctx.fillText(txt, kx + 2 * kr + 5, ky); kx += 2 * kr + 5 + ctx.measureText(txt).width + 14;
      if (kx + 80 > ox + bw) { kx = ox + 8; ky += 0; }
      ctx.fillStyle = line; ctx.fillRect(kx, ky - 4.5, 9, 9); ctx.fillStyle = ink; ctx.fillText(t('product'), kx + 14, ky);
    });

    function show() {
      var n = sim.n, tt = sim.time;
      setTime(t('{t} s', { t: chem.fixed(tt, 1) }));
      setColl(String(n.coll));
      setEn(n.coll ? t('{n} ({p} %)', { n: n.energy, p: chem.fixed(100 * n.energy / n.coll, 0) }) : '0');
      setOr(n.coll ? t('{n} ({p} %)', { n: n.orient, p: chem.fixed(100 * n.orient / n.coll, 0) }) : '0');
      setOk(n.coll ? t('{n} ({p} %)', { n: n.success, p: chem.fixed(100 * n.success / n.coll, 1) }) : '0');
      setLeft(t('{n} of {m}', { n: sim.left(), m: conc.value }));
      setRate(tt > 1 ? t('{f} per second', { f: chem.fixed(n.coll / tt, 1) }) : t('counting…'));
      cv.draw();
    }
    function restart() { sim.T = temp.value; sim.EaFactor = ea.value === 'low' ? 1.0 : 2.0; sim.reset(conc.value); show(); }
    restart();
    if (wanted) loop.start();
  });

  /* =======================================================================
     3. Maxwell–Boltzmann distribution
     ======================================================================= */
  S1.widgets.register('r2-2.mb', function (w) {
    var EMAX = 10;   // energy axis in graph units; kT = T / 300 units
    var T1 = w.slider({ label: t('Temperature T₁'), min: 200, max: 800, step: 10, value: Number(w.options.t1) || 300, unit: 'K', onInput: update });
    var T2 = w.slider({ label: t('Temperature T₂'), min: 200, max: 800, step: 10, value: Number(w.options.t2) || 400, unit: 'K', onInput: update });
    var EaS = w.slider({ label: t('Activation energy, Ea (graph units)'), min: 2, max: 8, step: 0.1, value: Number(w.options.ea) || 4, onInput: update });
    var cat = w.select({ label: t('Catalyst'), value: w.options.catalyst || 'off', onChange: update,
      options: [{ value: 'off', label: t('No catalyst') }, { value: 'on', label: t('Catalyst added') }] });
    var zoom = w.select({ label: t('Vertical scale'), value: 'x1', onChange: update,
      options: [{ value: 'x1', label: t('Whole curve') }, { value: 'x5', label: t('Magnify the tail ×5') }] });

    var setF1 = w.readoutItem(t('Fraction with E ≥ Ea at T₁'));
    var setF2 = w.readoutItem(t('Fraction with E ≥ Ea at T₂'));
    var setRatio = w.readoutItem(t('T₂ : T₁'));
    var setCat = w.readoutItem(t('With catalyst, at T₁'));
    var setArea = w.readoutItem(t('Total area under each curve'));

    var cv = w.canvas({ height: function (W) { return W < 480 ? 300 : 320; }, label: t('Maxwell–Boltzmann distribution: number of particles against kinetic energy at two temperatures, with a vertical line at the activation energy and the area beyond it shaded. With a catalyst a second, lower activation energy line is drawn. The fractions are in the readout.') });

    function catEa() { return 0.6 * EaS.value; }
    cv.draw(function (ctx, W, H) {
      var ink = w.color('--ink'), ink2 = w.color('--ink-2'), ink3 = w.color('--ink-3'), acc = w.color('--accent'), accInk = w.color('--accent-ink'), soft = w.color('--accent-soft'), grid = w.color('--line');
      var kt1 = T1.value / 300, kt2 = T2.value / 300, Ea = EaS.value, mag = zoom.value === 'x5' ? 5 : 1;
      var L = 40, R = 14, T = 16, B = 40, pw = W - L - R, ph = H - T - B;
      var yTop = 0.75 / mag;   // fixed scale so curves can be compared
      function X(e) { return L + e / EMAX * pw; }
      function Y(f) { return T + (1 - Math.min(f, yTop * 1.04) / yTop) * ph; }
      // axes
      ctx.strokeStyle = ink; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(L + 0.5, T - 4); ctx.lineTo(L + 0.5, T + ph + 0.5); ctx.lineTo(W - R, T + ph + 0.5); ctx.stroke();
      ctx.fillStyle = ink; arrowHead(ctx, W - R + 2, T + ph + 0.5, 0, 8); arrowHead(ctx, L + 0.5, T - 6, -Math.PI / 2, 8);
      ctx.font = font(w, 12); ctx.fillStyle = ink2; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
      ctx.fillText(t('Kinetic energy, E'), L + pw / 2, H - 4);
      ctx.save(); ctx.translate(14, T + ph / 2); ctx.rotate(-Math.PI / 2); ctx.textBaseline = 'middle';
      ctx.fillText(t('Number of particles'), 0, 0); ctx.restore();
      ctx.fillStyle = ink3; ctx.textAlign = 'left'; ctx.textBaseline = 'top'; ctx.font = font(w, 11, 'mono');
      ctx.fillText('0', L - 10, T + ph + 4);
      if (mag > 1) { ctx.textAlign = 'right'; ctx.font = font(w, 12); ctx.fillStyle = accInk; ctx.fillText(t('vertical scale ×5: the peaks are off the top'), W - R, T); }

      function curvePath(kt) {
        ctx.beginPath();
        for (var i = 0; i <= 300; i++) { var e = i / 300 * EMAX, y = Y(mbDensity(e, kt)); if (i) ctx.lineTo(X(e), y); else ctx.moveTo(X(e), y); }
      }
      function shade(kt, from, style) {
        ctx.beginPath(); ctx.moveTo(X(from), Y(0));
        for (var i = 0; i <= 200; i++) { var e = from + i / 200 * (EMAX - from); ctx.lineTo(X(e), Y(mbDensity(e, kt))); }
        ctx.lineTo(X(EMAX), Y(0)); ctx.closePath();
        if (style === 'solid') { ctx.fillStyle = soft; ctx.fill(); }
        else {   // hatching, so the two shaded areas differ without colour
          ctx.save(); ctx.clip(); ctx.strokeStyle = ink2; ctx.lineWidth = 1;
          for (var hx = X(from) - ph; hx < W; hx += 7) { ctx.beginPath(); ctx.moveTo(hx, T + ph); ctx.lineTo(hx + ph, T); ctx.stroke(); }
          ctx.restore();
        }
      }
      ctx.save(); ctx.beginPath(); ctx.rect(L + 1, T - 2, pw, ph + 2); ctx.clip();
      var hi = kt2 >= kt1 ? kt2 : kt1, lo = kt2 >= kt1 ? kt1 : kt2;
      shade(hi, Ea, 'solid');
      shade(lo, Ea, 'hatch');
      if (cat.value === 'on') { ctx.globalAlpha = 0.55; shade(kt1, catEa(), 'solid'); ctx.globalAlpha = 1; }
      ctx.lineWidth = 2.4; ctx.strokeStyle = ink2; ctx.setLineDash([7, 4]); curvePath(kt1); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = acc; curvePath(kt2); ctx.stroke();
      ctx.restore();
      // Ea lines
      function eaLine(e, text, dashed) {
        ctx.strokeStyle = ink; ctx.lineWidth = 1.6; if (dashed) ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.moveTo(X(e) + 0.5, T + 22); ctx.lineTo(X(e) + 0.5, T + ph); ctx.stroke(); ctx.setLineDash([]);
        ctx.font = font(w, 12, 'body', 700); label(w, ctx, text, X(e), T + 12, 'center', ink);
      }
      eaLine(Ea, t('Ea'));
      if (cat.value === 'on') eaLine(catEa(), t('Ea (catalyst)'), true);
      // legend (top right): line samples so the curves read without colour
      ctx.font = font(w, 12, 'mono'); ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
      var rows = [[t('T₁ = {T} K', { T: T1.value }), ink2, true]];
      if (T1.value !== T2.value) rows.push([t('T₂ = {T} K', { T: T2.value }), acc, false]);
      var lw = 0; rows.forEach(function (r) { lw = Math.max(lw, ctx.measureText(r[0]).width); });
      var lx = W - R - lw - 36, ly = T + (mag > 1 ? 30 : 34);
      if (X(Ea) > lx - 10 && X(Ea) < W - R) ly = T + 40;
      rows.forEach(function (r, i) {
        var yy = ly + i * 20;
        ctx.globalAlpha = 0.85; ctx.fillStyle = w.color('--surface'); ctx.fillRect(lx - 4, yy - 9, lw + 38, 18); ctx.globalAlpha = 1;
        ctx.strokeStyle = r[1]; ctx.lineWidth = 2.4; if (r[2]) ctx.setLineDash([7, 4]);
        ctx.beginPath(); ctx.moveTo(lx, yy); ctx.lineTo(lx + 26, yy); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = ink; ctx.fillText(r[0], lx + 32, yy);
      });
    });

    function pc(f) { return f >= 0.0995 ? chem.fixed(100 * f, 1) + ' %' : sig(100 * f, 2) + ' %'; }
    function update() {
      var kt1 = T1.value / 300, kt2 = T2.value / 300, Ea = EaS.value;
      var f1 = mbFraction(Ea, kt1), f2 = mbFraction(Ea, kt2);
      setF1(pc(f1)); setF2(pc(f2));
      setRatio(t('{r} times as many', { r: sig(f2 / f1, 3) }));
      setCat(cat.value === 'on' ? t('{p} with E ≥ Ea(cat) ({r} times as many)', { p: pc(mbFraction(catEa(), kt1)), r: sig(mbFraction(catEa(), kt1) / f1, 3) }) : t('no catalyst'));
      setArea(t('the same (same number of particles)'));
      cv.draw();
    }
    update();
  });

  /* =======================================================================
     4. Energy profile with and without a catalyst
     ======================================================================= */
  S1.widgets.register('r2-2.profile', function (w) {
    var kind = w.select({ label: t('Reaction'), value: w.options.kind || 'exo', onChange: limits,
      options: [{ value: 'exo', label: t('Exothermic') }, { value: 'endo', label: t('Endothermic') }] });
    var dH = w.slider({ label: t('Size of ΔH'), min: 10, max: 150, step: 5, value: 60, unit: 'kJ mol-1', onInput: limits });
    var Ea = w.slider({ label: t('Ea without catalyst'), min: 40, max: 220, step: 5, value: 120, unit: 'kJ mol-1', onInput: limits });
    var EaC = w.slider({ label: t('Ea with catalyst'), min: 15, max: 215, step: 5, value: 70, unit: 'kJ mol-1', onInput: limits });
    var cat = w.select({ label: t('Pathway shown'), value: w.options.catalyst || 'both', onChange: update,
      options: [{ value: 'none', label: t('Uncatalysed only') }, { value: 'both', label: t('With and without catalyst') }] });

    var setDH = w.readoutItem('ΔH');
    var setEa = w.readoutItem(t('Ea (uncatalysed)'));
    var setEaC = w.readoutItem(t('Ea (catalysed)'));
    var setRev = w.readoutItem(t('Ea of the reverse reaction'));

    var cv = w.canvas({ height: function (W) { return W < 480 ? 320 : 330; }, label: t('Energy profile: potential energy against reaction progress, from reactants over an energy barrier to products. A second, lower barrier shows the catalysed pathway. Arrows mark Ea and ΔH. The values are in the readout.') });

    function sgnH() { return kind.value === 'exo' ? -dH.value : dH.value; }
    function limits() {
      var endo = kind.value === 'endo';
      // Ea must be above ΔH for an endothermic reaction; the catalysed barrier must still be above both ends.
      var minEa = endo ? dH.value + 15 : 40;
      Ea.setRange(minEa, 220, 5, true);
      var minC = endo ? dH.value + 5 : 15;
      EaC.setRange(Math.min(minC, Ea.value - 5), Ea.value - 5, 5, true);
      update();
    }
    cv.draw(function (ctx, W, H) {
      var ink = w.color('--ink'), ink2 = w.color('--ink-2'), ink3 = w.color('--ink-3'), acc = w.color('--accent'), accInk = w.color('--accent-ink');
      var h = sgnH(), ea = Ea.value, eac = EaC.value, both = cat.value === 'both';
      var L = 44, R = 14, T = 14, B = 34, pw = W - L - R, ph = H - T - B;
      var lo = Math.min(0, h), hi = ea, span = hi - lo, pad = span * 0.12;
      function Y(e) { return T + 8 + (1 - (e - lo + pad) / (span + 2 * pad)) * (ph - 8); }
      function X(f) { return L + f * pw; }
      ctx.strokeStyle = ink; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(L + 0.5, T); ctx.lineTo(L + 0.5, T + ph + 0.5); ctx.lineTo(W - R, T + ph + 0.5); ctx.stroke();
      ctx.fillStyle = ink; arrowHead(ctx, L + 0.5, T - 2, -Math.PI / 2, 8); arrowHead(ctx, W - R + 2, T + ph + 0.5, 0, 8);
      ctx.font = font(w, 12); ctx.fillStyle = ink2; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
      ctx.fillText(t('Reaction progress'), L + pw / 2, H - 4);
      ctx.save(); ctx.translate(14, T + ph / 2); ctx.rotate(-Math.PI / 2); ctx.textBaseline = 'middle'; ctx.fillText(t('Potential energy'), 0, 0); ctx.restore();

      var xr0 = 0.04, xr1 = 0.24, xp = 0.5, xq0 = 0.76, xq1 = 0.96;
      function path(top) {
        ctx.beginPath(); ctx.moveTo(X(xr0), Y(0)); ctx.lineTo(X(xr1), Y(0));
        ctx.bezierCurveTo(X(xr1 + 0.12), Y(0), X(xp - 0.12), Y(top), X(xp), Y(top));
        ctx.bezierCurveTo(X(xp + 0.12), Y(top), X(xq0 - 0.12), Y(h), X(xq0), Y(h));
        ctx.lineTo(X(xq1), Y(h));
      }
      ctx.lineWidth = 2.6; ctx.strokeStyle = ink; path(ea); ctx.stroke();
      if (both) { ctx.strokeStyle = acc; ctx.setLineDash([8, 5]); path(eac); ctx.stroke(); ctx.setLineDash([]); }
      // level guides
      ctx.strokeStyle = ink3; ctx.lineWidth = 1; ctx.setLineDash([3, 4]);
      ctx.beginPath(); ctx.moveTo(X(xr1), Y(0)); ctx.lineTo(X(0.86), Y(0)); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(X(0.30), Y(ea)); ctx.lineTo(X(xp), Y(ea)); ctx.stroke();
      if (both) { ctx.beginPath(); ctx.moveTo(X(0.38), Y(eac)); ctx.lineTo(X(xp), Y(eac)); ctx.stroke(); }
      ctx.setLineDash([]);
      // arrows
      vArrow(ctx, X(0.30), Y(0), Y(ea), ink, 1.8);
      ctx.font = font(w, 12, 'body', 700);
      label(w, ctx, t('Ea'), X(0.30) - 6, (Y(0) + Y(ea)) / 2, 'right', ink);
      if (both) { vArrow(ctx, X(0.38), Y(0), Y(eac), accInk, 1.8); label(w, ctx, t('Ea (cat)'), X(0.38) + 6, (Y(0) + Y(eac)) / 2 + 14, 'left', accInk); }
      vArrow(ctx, X(0.86), Y(0), Y(h), ink, 1.8);
      label(w, ctx, 'ΔH', X(0.86) - 6, (Y(0) + Y(h)) / 2, 'right', ink);
      ctx.font = font(w, 12);
      label(w, ctx, t('reactants'), X(0.13), Y(0) + (h < 0 ? -14 : 14), 'center', ink2);
      label(w, ctx, t('products'), X(0.87) + 2, Y(h) + (h < 0 ? 14 : -14), 'center', ink2);
      if (both) { ctx.font = font(w, 11); label(w, ctx, t('catalysed (dashed)'), X(xp) + 8, Y(eac) + 14, 'left', accInk); }
    });
    function update() {
      var h = sgnH(), both = cat.value === 'both';
      setDH(t('{h} kJ mol⁻¹ (same with or without a catalyst)', { h: signed(h) }));
      setEa(t('{e} kJ mol⁻¹', { e: Ea.value }));
      setEaC(both ? t('{e} kJ mol⁻¹, lower by {d} kJ mol⁻¹', { e: EaC.value, d: Ea.value - EaC.value }) : t('not shown'));
      setRev(both ? t('{a} kJ mol⁻¹ uncatalysed, {b} kJ mol⁻¹ catalysed', { a: Ea.value - h, b: EaC.value - h }) : t('{a} kJ mol⁻¹', { a: Ea.value - h }));
      cv.draw();
    }
    limits();
  });

  // Exposed for the page's checking script (no new global: it hangs off the widget registry).
  S1.widgets._r22 = { mbFraction: mbFraction, mbDensity: mbDensity, makeSim: makeSim, runModel: runModel, rateRuns: rateRuns };
})();
