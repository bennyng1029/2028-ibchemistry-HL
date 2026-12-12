/* ==========================================================================
   Widgets for Lab 15 — Acid–base titration (Reactivity 3.1; pH curve at AHL).
   lab-titration.rig       Virtual titration. Choose the experiment (unknown HCl or
                           ethanoic acid titrated with standard NaOH, or an unknown NaOH
                           titrated with standard HCl) and an indicator. Add titrant with a
                           slider (0.05 cm³ is about one drop), watch the flask colour, record
                           rough and accurate titrations in a raw-data table, then analyse:
                           concordant titres, mean titre, concentration, uncertainty and
                           percentage error against the hidden prepared value.
   lab-titration.phcurve   AHL. A pH meter in the flask. Take pH readings, plot the pH curve,
                           find the equivalence point from the steepest part, and compare it
                           with the end point of methyl orange or phenolphthalein.
   lab-titration.uncert    Uncertainty of a titration result: burette, pipette and titre,
                           then the percentage error compared with the percentage uncertainty.

   Model. The pH at every volume is found by solving the charge balance
   [Na+] + [H+] = [OH-] + [Cl-] + [A-] (or the ammonium version) with Kw = 1.0e-14,
   pKa(CH3COOH) = 4.76 and pKb(NH3) = 4.75 (textbook values at 25 degrees C). The
   indicator colours use the textbook ranges: methyl orange 3.1–4.4 (red to yellow) and
   phenolphthalein 8.3–10.0 (colourless to pink); the simulation takes the middle of the
   range as the end point of methyl orange. Colours in the drawing are theme tokens
   standing in for the real colours, and the colour name is always written out.
   Each run has a hidden prepared concentration, a pipette whose true volume differs a
   little from 25.00 cm³, and a burette read to the nearest 0.05 cm³ with a small random
   reading error. Every visible string goes through t().
   ========================================================================== */
(function () {
  'use strict';
  var S1 = window.S1, el = S1.util.el, chem = S1.chem;
  var t = S1.t || function (s, v) { return v ? s.replace(/\{(\w+)\}/g, function (_, k) { return v[k]; }) : s; };

  var KW = 1.0e-14, KA = Math.pow(10, -4.76), KAH = KW / Math.pow(10, -4.75);   // KAH: Ka of NH4+
  var CB = 0.1000, VF = 25.00;

  function rand(a, b) { return a + Math.random() * (b - a); }
  function gauss() { var u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  function font(w, px, bold, mono) { return (bold ? '700 ' : '') + px + 'px ' + (w.color(mono ? '--font-mono' : '--font-body') || 'sans-serif'); }
  function q05(x) { return Math.round(x / 0.05) * 0.05; }
  function f2(x) { return x.toFixed(2); }
  function sig3(x) { return Number(x.toPrecision(3)).toString(); }

  /* ---- the chemistry -------------------------------------------------- */
  // sys: {type, cf, vf, cb}.  type: sa-sb, wa-sb, sb-sa, wb-sa.  v in cm³ of titrant added.
  function pH(sys, v) {
    var Vt = sys.vf + v, lo = 0, hi = 14, i, h, cat, an, C;
    for (i = 0; i < 60; i++) {
      var mid = (lo + hi) / 2; h = Math.pow(10, -mid);
      if (sys.type === 'sa-sb') { cat = sys.cb * v / Vt + h; an = KW / h + sys.cf * sys.vf / Vt; }
      else if (sys.type === 'wa-sb') { C = sys.cf * sys.vf / Vt; cat = sys.cb * v / Vt + h; an = KW / h + C * KA / (KA + h); }
      else if (sys.type === 'sb-sa') { cat = sys.cf * sys.vf / Vt + h; an = KW / h + sys.cb * v / Vt; }
      else { C = sys.cf * sys.vf / Vt; cat = C * h / (h + KAH) + h; an = KW / h + sys.cb * v / Vt; }
      if (cat - an > 0) lo = mid; else hi = mid;
    }
    return (lo + hi) / 2;
  }
  function vEq(sys) { return sys.cf * sys.vf / sys.cb; }
  // volume at which the curve passes a given pH (monotone curve); NaN if it never does
  function vAt(sys, target) {
    var a = 0, b = 60, fa = pH(sys, a) - target, fb = pH(sys, b) - target;
    if (fa * fb > 0) return NaN;
    for (var i = 0; i < 50; i++) { var m = (a + b) / 2, fm = pH(sys, m) - target; if (fm * fa > 0) { a = m; fa = fm; } else b = m; }
    return (a + b) / 2;
  }

  /* ---- indicators ----------------------------------------------------- */
  function indicators() {
    return {
      mo: {
        name: t('Methyl orange'), lo: 3.1, hi: 4.4, mid: 3.75,
        state: function (p) { return p < 3.1 ? { k: 'red', n: t('red') } : p < 3.75 ? { k: 'orred', n: t('orange-red') } : p < 4.4 ? { k: 'orange', n: t('orange') } : { k: 'yellow', n: t('yellow') }; }
      },
      pp: {
        name: t('Phenolphthalein'), lo: 8.3, hi: 10.0, mid: 9.15,
        state: function (p) { return p < 8.3 ? { k: 'none', n: t('colourless') } : p < 10 ? { k: 'pale', n: t('pale pink') } : { k: 'pink', n: t('pink') }; }
      }
    };
  }
  function fillFlask(ctx, w, k, x0, y0, wd, ht) {
    var surf = w.color('--surface-2'), amberS = w.color('--amber-soft'), amberL = w.color('--amber-line'), badS = w.color('--bad-soft');
    var base = { red: badS, orred: badS, orange: amberS, yellow: amberS, none: surf, pale: surf, pink: badS }[k] || surf;
    ctx.fillStyle = base; ctx.fillRect(x0, y0, wd, ht);
    var over = k === 'orred' ? [amberS, 0.55] : k === 'orange' ? [amberL, 0.5] : k === 'pale' ? [badS, 0.55] : null;
    if (over) { ctx.globalAlpha = over[1]; ctx.fillStyle = over[0]; ctx.fillRect(x0, y0, wd, ht); ctx.globalAlpha = 1; }
  }

  function experiments() {
    return {
      hcl: { type: 'sa-sb', ind: 'pp', label: t('Unknown HCl, titrated with 0.1000 mol dm⁻³ NaOH'), flask: t('hydrochloric acid, unknown concentration'), bur: t('NaOH'), burFull: t('0.1000 mol dm⁻³ sodium hydroxide'), what: t('HCl') },
      etha: { type: 'wa-sb', ind: 'pp', label: t('Unknown ethanoic acid, titrated with 0.1000 mol dm⁻³ NaOH'), flask: t('ethanoic acid, unknown concentration'), bur: t('NaOH'), burFull: t('0.1000 mol dm⁻³ sodium hydroxide'), what: t('CH₃COOH') },
      naoh: { type: 'sb-sa', ind: 'mo', label: t('Standardise NaOH, titrated with 0.1000 mol dm⁻³ HCl'), flask: t('sodium hydroxide, unknown concentration'), bur: t('HCl'), burFull: t('0.1000 mol dm⁻³ hydrochloric acid'), what: t('NaOH') }
    };
  }

  /* =======================================================================
     The titration rig
     ======================================================================= */
  S1.widgets.register('lab-titration.rig', function (w) {
    var EXP = experiments(), IND = indicators();
    var exp = EXP[w.options.exp] ? w.options.exp : 'hcl';
    var ind = 'pp';
    var run, vol = 0, summary = null;

    var selExp = w.select({ label: t('Experiment'), value: exp, options: Object.keys(EXP).map(function (k) { return { value: k, label: EXP[k].label }; }),
      onChange: function (v) { exp = v; newRun(); } });
    var selInd = w.select({ label: t('Indicator (3 drops in the flask)'), value: ind, options: [
      { value: 'pp', label: t('Phenolphthalein (colour change at pH 8.3–10.0)') }, { value: 'mo', label: t('Methyl orange (colour change at pH 3.1–4.4)') }],
      onChange: function (v) { ind = v; newRun(); } });
    var sl = w.slider({ label: t('Titrant added from the burette'), min: 0, max: 45, step: 0.05, value: 0, unit: t('cm³'), onInput: function (v) { vol = v; update(); } });
    w.button(t('Add 1.00 cm³'), function () { sl.set(Math.min(45, Math.round((vol + 1) * 100) / 100)); vol = sl.value; update(); });
    w.button(t('Add 1 drop (0.05 cm³)'), function () { sl.set(Math.min(45, Math.round((vol + 0.05) * 100) / 100)); vol = sl.value; update(); });
    w.button(t('Record rough titration'), function () { record(true); }, { primary: false });
    w.button(t('Record accurate titration'), function () { record(false); }, { primary: true });
    w.button(t('Analyse my titres'), analyse);
    w.button(t('New run (new flask and new unknown)'), newRun);

    var setRead = w.readoutItem(t('Burette reading'));
    var setCol = w.readoutItem(t('Colour in the flask'));
    var setStop = w.readoutItem(t('Stop when'), { text: true });
    var setRes = w.readoutItem(t('Analysis'), { text: true });

    var cv = w.canvas({ height: 250, label: t('A burette of titrant above a conical flask. The level in the burette falls as titrant is added. The flask shows the colour of the indicator, and the colour is also written beside the drawing.') });
    var tableBox = el('div', { class: 'table-scroll lt-table', tabindex: '0' });
    w.stage.appendChild(tableBox);
    var workBox = el('div', { class: 'lt-work' });
    w.stage.appendChild(workBox);

    function sys() { return { type: EXP[exp].type, cf: run.c, vf: run.vp, cb: run.cb }; }
    function stopText() {
      var base = EXP[exp].type === 'sb-sa', mo = ind === 'mo';
      if (!base && !mo) return t('the first pale pink that stays for 30 s');
      if (!base && mo) return t('the first full orange (not orange-red)');
      if (base && !mo) return t('the pink just disappears (colourless)');
      return t('the yellow first turns orange');
    }

    function newRun() {
      var c = Math.round(rand(0.0800, 0.1200) * 10000) / 10000;
      run = { c: c, vp: Math.max(24.94, Math.min(25.06, 25.00 + gauss() * 0.03)),
        cb: exp === 'naoh' ? CB : CB * (1 - rand(0, 0.007)),     // NaOH in the burette has absorbed a little CO2 and water: a little weaker than its label
        start: q05(rand(0, 1.0)), rows: [], n: 0 };
      vol = 0; sl.set(0); summary = null; workBox.innerHTML = '';
      update(); table();
    }

    function curPH() { return pH(sys(), vol); }
    function readNow() { return run.start + vol; }

    function update() {
      if (!run) return;
      var p = curPH(), s = IND[ind].state(p);
      setRead(t('{x} cm³', { x: f2(q05(readNow() + 1e-9)) }));
      setCol(s.n);
      setStop(stopText() + ' ' + t('(about 1 drop = 0.05 cm³; slow down near the end point)'));
      if (!summary) setRes(run.rows.length ? t('Press “Analyse my titres” when you have at least two accurate titrations.') : t('No titrations recorded yet. Do a rough one first, then accurate ones.'));
      cv.draw();
    }

    function record(rough) {
      if (vol < 1) { setRes(t('Add some titrant first.')); return; }
      var fin = q05(run.start + vol + gauss() * 0.03), ini = run.start;
      run.n++;
      run.rows.push({ n: run.n, rough: rough, ini: ini, fin: fin, titre: Math.round((fin - ini) * 100) / 100, col: IND[ind].state(curPH()).n });
      run.start = q05(rand(0, 1.0)); vol = 0; sl.set(0); summary = null; workBox.innerHTML = '';
      update(); table();
    }

    function table() {
      var h = '<table class="data"><caption>' + t('Raw data: {what} in the flask, {ind}', { what: EXP[exp].what, ind: IND[ind].name }) + '</caption><thead><tr>' +
        '<th scope="col">' + t('Titration') + '</th><th scope="col" class="num">' + t('Initial reading / cm³') + '<br>' + t('±0.05') + '</th><th scope="col" class="num">' + t('Final reading / cm³') + '<br>' + t('±0.05') + '</th><th scope="col" class="num">' + t('Titre / cm³') + '<br>' + t('±0.10') + '</th><th scope="col">' + t('Colour at the end') + '</th></tr></thead><tbody>';
      if (!run.rows.length) h += '<tr><td colspan="5">' + t('No titrations yet.') + '</td></tr>';
      run.rows.forEach(function (r) {
        h += '<tr><th scope="row">' + (r.rough ? t('rough') : t('accurate {n}', { n: run.rows.filter(function (x) { return !x.rough && x.n <= r.n; }).length })) + '</th><td class="num">' + f2(r.ini) + '</td><td class="num">' + f2(r.fin) + '</td><td class="num">' + f2(r.titre) + '</td><td>' + r.col + '</td></tr>';
      });
      tableBox.innerHTML = h + '</tbody></table>';
    }

    /* The largest group of accurate titres whose spread is within 0.10 cm³. */
    function concordant(list) {
      var s = list.slice().sort(function (a, b) { return a - b; }), best = null, i, j;
      for (i = 0; i < s.length; i++) for (j = i + 1; j < s.length; j++) {
        if (s[j] - s[i] <= 0.10 + 1e-9) { var g = s.slice(i, j + 1); if (!best || g.length > best.length || (g.length === best.length && g[g.length - 1] - g[0] < best[best.length - 1] - best[0])) best = g; }
      }
      return best;
    }

    function analyse() {
      var acc = run.rows.filter(function (r) { return !r.rough; }).map(function (r) { return r.titre; });
      workBox.innerHTML = '';
      if (acc.length < 2) { summary = true; setRes(t('You need at least two accurate titrations.')); return; }
      var g = concordant(acc);
      if (!g) { summary = true; setRes(t('No two accurate titres agree within 0.10 cm³ yet. Repeat the titration, more slowly near the end point.')); return; }
      var mean = g.reduce(function (a, b) { return a + b; }, 0) / g.length;
      var c = CB * mean / VF;
      var pT = 0.10 / mean * 100, pP = 0.06 / VF * 100, pTot = pT + pP, abs = c * pTot / 100;
      var err = Math.abs(c - run.c) / run.c * 100;
      var lines = [];
      lines.push(t('Concordant titres (within 0.10 cm³): {g} cm³', { g: g.map(f2).join(', ') }));
      lines.push(t('Mean titre = {m} cm³', { m: f2(mean) }));
      lines.push(t('c({w}) = 0.1000 × {m} ÷ 25.00 = {c} mol dm⁻³', { w: EXP[exp].what, m: f2(mean), c: sig3(c) }));
      lines.push(t('% uncertainty = 0.10 ÷ {m} × 100 + 0.06 ÷ 25.00 × 100 = {a} % + {b} % = {tot} %', { m: f2(mean), a: pT.toFixed(2), b: pP.toFixed(2), tot: pTot.toFixed(2) }));
      lines.push(t('c = {c} ± {u} mol dm⁻³', { c: c.toFixed(Math.max(0, -Math.floor(Math.log10(abs)))), u: Number(abs.toPrecision(1)).toString() }));
      lines.push(t('Prepared (accepted) value = {a} mol dm⁻³, so the % error = {e} %', { a: run.c.toFixed(4), e: err.toFixed(1) }));
      var verdict = err > pTot ? t('The % error is larger than the % uncertainty, so random reading error does not explain the difference. Look for a systematic error: is the indicator suitable? Is the end point colour judged correctly?') : t('The % error is smaller than the % uncertainty, so your result agrees with the accepted value within the uncertainty of the apparatus.');
      lines.push(verdict);
      summary = true;
      setRes(t('Mean titre {m} cm³, c = {c} mol dm⁻³, % error {e} %. Working shown below the table.', { m: f2(mean), c: sig3(c), e: err.toFixed(1) }));
      workBox.innerHTML = lines.slice(0, 6).map(function (l) { return '<div class="worked__math">' + l + '</div>'; }).join('') + '<p>' + lines[6] + '</p>';
    }

    cv.draw(function (ctx, W, H) {
      if (!run) return;
      var ink = w.color('--ink'), ink2 = w.color('--ink-2'), ink3 = w.color('--ink-3'), soft = w.color('--accent-soft'), surf = w.color('--surface');
      var bx = 46, top = 14, bot = 150, sc = (bot - top) / 50, bw = 16;
      var level = top + Math.min(50, readNow()) * sc;
      ctx.lineWidth = 1.5; ctx.lineJoin = 'round';
      // burette: liquid, tube, graduations
      ctx.fillStyle = surf; ctx.fillRect(bx, top, bw, bot - top);
      ctx.fillStyle = soft; ctx.fillRect(bx, level, bw, bot - level);
      ctx.strokeStyle = ink; ctx.strokeRect(bx + 0.5, top, bw, bot - top);
      ctx.font = font(w, 10, false, true); ctx.fillStyle = ink3; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      for (var g = 0; g <= 50; g += 10) {
        var gy = top + g * sc; ctx.strokeStyle = ink2; ctx.beginPath(); ctx.moveTo(bx - 6, gy); ctx.lineTo(bx, gy); ctx.stroke(); ctx.fillText(String(g), bx - 8, gy);
      }
      ctx.strokeStyle = ink; ctx.beginPath(); ctx.moveTo(bx + bw / 2 - 3, bot); ctx.lineTo(bx + bw / 2, bot + 18); ctx.lineTo(bx + bw / 2 + 3, bot); ctx.stroke();
      ctx.fillStyle = ink; ctx.fillRect(bx - 5, bot + 1, bw + 10, 4);
      // falling drop
      if (vol > 0 && vol < 45) { ctx.fillStyle = soft; ctx.strokeStyle = ink2; ctx.beginPath(); ctx.arc(bx + bw / 2, bot + 25, 2.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
      // conical flask
      var fx = bx + bw / 2, ft = 182, fb = H - 12, fw = 40;
      var st = IND[ind].state(curPH());
      ctx.save();
      ctx.beginPath(); ctx.moveTo(fx - 8, ft); ctx.lineTo(fx - fw, fb); ctx.lineTo(fx + fw, fb); ctx.lineTo(fx + 8, ft); ctx.closePath(); ctx.clip();
      fillFlask(ctx, w, st.k, fx - fw, ft + 26, fw * 2, fb - ft);
      ctx.restore();
      ctx.strokeStyle = ink2; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(fx - fw * 0.62, ft + 26.5); ctx.lineTo(fx + fw * 0.62, ft + 26.5); ctx.stroke();
      ctx.strokeStyle = ink; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(fx - 8, ft - 6); ctx.lineTo(fx - 8, ft); ctx.lineTo(fx - fw, fb); ctx.lineTo(fx + fw, fb); ctx.lineTo(fx + 8, ft); ctx.lineTo(fx + 8, ft - 6); ctx.stroke();
      // right-hand panel
      var px = Math.max(fx + fw + 22, W * 0.42), pw = W - px - 6;
      ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = ink3; ctx.font = font(w, 11); ctx.fillText(t('burette holds'), px, 24);
      ctx.fillStyle = ink; ctx.font = font(w, 13, true); wrap(ctx, EXP[exp].burFull, px, 42, pw, 16);
      ctx.fillStyle = ink3; ctx.font = font(w, 11); ctx.fillText(t('burette reading'), px, 90);
      ctx.fillStyle = ink; ctx.font = font(w, 20, true, true); ctx.fillText(t('{x} cm³', { x: f2(q05(readNow() + 1e-9)) }), px, 114);
      ctx.fillStyle = ink3; ctx.font = font(w, 11); ctx.fillText(t('25.00 cm³ pipetted into the flask'), px, 148);
      ctx.fillStyle = ink; ctx.font = font(w, 13, true); wrap(ctx, EXP[exp].flask, px, 166, pw, 16);
      ctx.fillStyle = ink3; ctx.font = font(w, 11); ctx.fillText(t('colour of the flask'), px, 214);
      ctx.fillStyle = ink; ctx.font = font(w, 15, true); ctx.fillText(st.n, px, 234);
      function wrap(c, s, x, y, maxW, lh) {
        var words = String(s).split(' '), line = '';
        words.forEach(function (wd) { var tst = line ? line + ' ' + wd : wd; if (c.measureText(tst).width > maxW && line) { c.fillText(line, x, y); y += lh; line = wd; } else line = tst; });
        if (line) c.fillText(line, x, y);
      }
    });

    newRun();
  });

  /* =======================================================================
     AHL: pH curve with a pH meter
     ======================================================================= */
  S1.widgets.register('lab-titration.phcurve', function (w) {
    var IND = indicators();
    var SYS = {
      'sa-sb': { label: t('25.00 cm³ HCl, titrated with 0.1000 mol dm⁻³ NaOH'), flask: t('HCl'), bur: t('NaOH') },
      'wa-sb': { label: t('25.00 cm³ ethanoic acid, titrated with 0.1000 mol dm⁻³ NaOH'), flask: t('CH₃COOH'), bur: t('NaOH') },
      'wb-sa': { label: t('25.00 cm³ ammonia, titrated with 0.1000 mol dm⁻³ HCl'), flask: t('NH₃'), bur: t('HCl') }
    };
    var type = w.options.combo && SYS[w.options.combo] ? w.options.combo : 'sa-sb', ind = 'mo', step = 'fine';
    var run, data = [], chart = null;

    w.select({ label: t('Titration'), value: type, options: Object.keys(SYS).map(function (k) { return { value: k, label: SYS[k].label }; }),
      onChange: function (v) { type = v; newRun(); } });
    w.select({ label: t('pH readings every'), value: step, options: [
      { value: '2', label: t('2.0 cm³ throughout') }, { value: '1', label: t('1.0 cm³ throughout') }, { value: 'fine', label: t('2 cm³, then every 0.2 cm³ from 22.0 to 28.0 cm³') }],
      onChange: function (v) { step = v; data = []; after(); } });
    w.select({ label: t('Indicator to compare'), value: ind, options: [
      { value: 'mo', label: t('Methyl orange (3.1–4.4)') }, { value: 'pp', label: t('Phenolphthalein (8.3–10.0)') }],
      onChange: function (v) { ind = v; after(); } });
    w.button(t('Take the pH readings'), function () { take(); }, { primary: true });
    w.button(t('New run'), function () { newRun(); });

    var setEq = w.readoutItem(t('Equivalence point from your data'), { text: true });
    var setSteep = w.readoutItem(t('pH at equivalence; steep part ±1 drop'), { text: true });
    var setEnd = w.readoutItem(t('End point of the indicator'), { text: true });
    var setVerdict = w.readoutItem(t('Is the indicator suitable?'), { text: true });
    var box = el('div', { class: 'lt-chart' });
    w.stage.appendChild(box);

    function sys() { return { type: type, cf: run.c, vf: 25.00, cb: CB }; }
    function newRun() { run = { c: Math.round(rand(0.0950, 0.1050) * 10000) / 10000, cal: rand(-0.03, 0.03) }; data = []; after(); }
    function volumes() {
      var out = [], v;
      if (step === '2') for (v = 0; v <= 40; v += 2) out.push(v);
      else if (step === '1') for (v = 0; v <= 40; v += 1) out.push(v);
      else { for (v = 0; v < 20; v += 2) out.push(v); out.push(20, 21); for (v = 22; v <= 28.001; v += 0.2) out.push(Math.round(v * 10) / 10); out.push(30, 32, 34, 36, 38, 40); }
      return out;
    }
    function take() {
      var s = sys();
      data = volumes().map(function (v) { return [v, Math.round((pH(s, v) + run.cal + gauss() * 0.015) * 100) / 100]; });
      after();
    }
    function eqFromData() {
      var best = -1, bi = -1;
      for (var i = 1; i < data.length; i++) { var sl = Math.abs((data[i][1] - data[i - 1][1]) / (data[i][0] - data[i - 1][0])); if (sl > best) { best = sl; bi = i; } }
      return bi < 0 ? null : { v: (data[bi][0] + data[bi - 1][0]) / 2, half: (data[bi][0] - data[bi - 1][0]) / 2 };
    }

    function after() {
      var s = sys(), I = IND[ind], ve = vEq(s);
      var eq = data.length ? eqFromData() : null, vend = vAt(s, I.mid);
      setEq(eq ? t('{v} ± {h} cm³ (midpoint of the steepest section of the readings)', { v: eq.v.toFixed(1), h: eq.half.toFixed(1) }) : t('No readings yet. Press “Take the pH readings”.'));
      if (data.length) {
        var pe = pH(s, ve), a = pH(s, ve - 0.05), b = pH(s, ve + 0.05);
        setSteep(t('pH {e} at the equivalence point; the curve goes from pH {a} to pH {b} between one drop before and one drop after it', { e: pe.toFixed(1), a: a.toFixed(1), b: b.toFixed(1) }));
        if (isNaN(vend)) { setEnd(t('The indicator never changes colour in this titration.')); setVerdict(t('No.')); }
        else {
          var dv = vend - ve;
          setEnd(t('{n} changes colour at {v} cm³, which is {d} cm³ {dir} the equivalence point ({e} cm³)', { n: I.name, v: vend.toFixed(2), d: Math.abs(dv).toFixed(2), dir: dv < 0 ? t('before') : t('after'), e: ve.toFixed(2) }));
          setVerdict(Math.abs(dv) <= 0.15
            ? t('Yes: the end point is within 0.15 cm³ (3 drops) of the equivalence point, so the titre would be right to within the uncertainty of the burette.')
            : t('No: the end point is {d} cm³ from the equivalence point. The indicator changes colour on a flat part of the curve, not on the vertical section.', { d: Math.abs(dv).toFixed(1) }));
        }
      } else { setSteep(t('Take the readings first.')); setEnd(t('Take the readings first.')); setVerdict(t('Take the readings first.')); }
      plot(eq, vend, ve);
    }

    function plot(eq, vend, ve) {
      if (!S1.chart) return;
      var I = IND[ind], series = [{ type: 'line', points: true, name: t('pH readings'), data: data.length ? data : [[0, -5]] }];
      var ann = [];
      series.push({ type: 'line', width: 1, color: '--ahl', data: [[0, I.lo], [40, I.lo]] });
      series.push({ type: 'line', width: 1, color: '--ahl', data: [[0, I.hi], [40, I.hi]] });
      ann.push({ x: 33, y: I.hi, dy: I.hi > 7 ? 14 : -12, text: t('{n} range', { n: I.name }) });
      if (data.length && eq) {
        series.push({ type: 'line', width: 1, color: '--ink-2', data: [[eq.v, 0], [eq.v, 14]] });
        ann.push({ x: eq.v, y: 1.5, dx: eq.v > 28 ? -52 : 52, text: t('equivalence {v} cm³', { v: eq.v.toFixed(1) }) });
        if (!isNaN(vend)) {
          series.push({ type: 'line', width: 1, color: '--ahl', data: [[vend, 0], [vend, 14]] });
          if (Math.abs(vend - ve) > 0.15) ann.push({ x: vend, y: 12.5, dx: vend > 20 ? -46 : 46, text: t('end point {v} cm³', { v: vend.toFixed(1) }) });
        }
      }
      var spec = {
        label: t('Graph of pH against volume of titrant added. The readings form a pH curve. Two horizontal lines mark the colour-change range of the chosen indicator, and a vertical line marks the equivalence point found from the readings.'),
        height: 300, x: { label: t('Volume of titrant added / cm³'), min: 0, max: 40, step: 5 }, y: { label: t('pH'), min: 0, max: 14, step: 2 },
        series: series, annotations: ann
      };
      if (chart) chart.update(spec); else chart = S1.chart.plot(box, spec);
    }

    newRun();
    w.onCleanup(function () { if (chart) chart.destroy(); });
  });

  /* =======================================================================
     Uncertainty of a titration result
     ======================================================================= */
  S1.widgets.register('lab-titration.uncert', function (w) {
    var vt = w.slider({ label: t('Mean titre'), min: 10, max: 40, step: 0.05, value: 25.25, unit: t('cm³'), onInput: update });
    var ub = w.slider({ label: t('Uncertainty of ONE burette reading'), min: 0.02, max: 0.10, step: 0.01, value: 0.05, unit: t('cm³'), onInput: update });
    var up = w.slider({ label: t('Uncertainty of the pipette'), min: 0.02, max: 0.10, step: 0.01, value: 0.06, unit: t('cm³'), onInput: update });
    var ce = w.slider({ label: t('Your concentration'), min: 0.0900, max: 0.1100, step: 0.0001, value: 0.1010, unit: t('mol dm⁻³'), onInput: update });
    var ca = w.slider({ label: t('Accepted concentration'), min: 0.0900, max: 0.1100, step: 0.0001, value: 0.1000, unit: t('mol dm⁻³'), onInput: update });
    var setT = w.readoutItem(t('Uncertainty of the titre (two readings)'));
    var setP = w.readoutItem(t('Percentage uncertainties'), { text: true });
    var setC = w.readoutItem(t('Concentration'));
    var setE = w.readoutItem(t('Percentage error'));
    var setV = w.readoutItem(t('Conclusion'), { text: true });
    var cv = w.canvas({ height: 110, label: t('Two horizontal bars. The first is the percentage uncertainty of the result and the second is the percentage error of the result. Their lengths can be compared.') });
    var pTot = 0, err = 0;

    function update() {
      if (!cv) return;
      var dT = 2 * ub.value, pT = dT / vt.value * 100, pP = up.value / VF * 100;
      pTot = pT + pP; err = Math.abs(ce.value - ca.value) / ca.value * 100;
      var u = ce.value * pTot / 100;
      setT(t('±{d} cm³', { d: dT.toFixed(2) }));
      setP(t('titre {a} % + pipette {b} % = {c} %', { a: pT.toFixed(2), b: pP.toFixed(2), c: pTot.toFixed(2) }));
      setC(t('{c} ± {u} mol dm⁻³', { c: ce.value.toFixed(4), u: u.toFixed(4) }));
      setE(t('{e} %', { e: err.toFixed(2) }));
      setV(err > pTot ? t('The percentage error is larger than the percentage uncertainty: random reading error does not explain it. Suspect a systematic error.') : t('The percentage error is no larger than the percentage uncertainty: the result agrees with the accepted value within the uncertainty.'));
      cv.draw();
    }
    cv.draw(function (ctx, W, H) {
      var ink = w.color('--ink'), ink2 = w.color('--ink-2'), ink3 = w.color('--ink-3'), accent = w.color('--accent'), line = w.color('--line-strong');
      var max = Math.max(2, Math.ceil(Math.max(pTot, err) + 0.2)), x0 = 14, pw = W - x0 - 10;
      ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
      function bar(y, v, label, col) {
        ctx.fillStyle = col; ctx.fillRect(x0, y, Math.max(2, v / max * pw), 18);
        ctx.fillStyle = ink2; ctx.font = font(w, 12); ctx.fillText(label, x0, y - 5);
      }
      bar(24, pTot, t('% uncertainty {x} %', { x: pTot.toFixed(2) }), accent);
      bar(70, err, t('% error {x} %', { x: err.toFixed(2) }), line);
      ctx.strokeStyle = ink; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x0 + 0.5, 8); ctx.lineTo(x0 + 0.5, H - 6); ctx.stroke();
      ctx.fillStyle = ink3; ctx.font = font(w, 10, false, true); ctx.textAlign = 'right'; ctx.fillText(String(max) + ' %', W - 10, H - 2);
    });
    update();
  });
})();
