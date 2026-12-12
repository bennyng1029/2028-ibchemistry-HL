/* ==========================================================================
   Widgets for Lab 17 — Redox titration with manganate(VII) (Reactivity 3.2.2).
   lab-redox-titration.rig      Virtual titration of iron(II) with potassium
                                manganate(VII) in acid. Two samples: iron tablets
                                (find the mass of iron and the percentage of iron by
                                mass) or an iron(II) solution of unknown concentration.
                                The student adds manganate(VII) from a burette (5 cm3,
                                1 cm3, 0.1 cm3 or one drop at a time), watches the
                                colour, records a rough and then accurate titres, and
                                the table picks the concordant ones. A chart shows the
                                titres and their mean.
   lab-redox-titration.budget   Uncertainty budget: percentage uncertainties of the
                                titre, pipette, flask and balance, and which one
                                dominates.
   Model. Each run has hidden true values: the real concentration of the manganate(VII)
   (a little different from the label, because it slowly decomposes), the iron(II) in
   the sample (a little of it is oxidized by air, so it cannot be titrated), the volume
   of the pipette and flask, and the mass of the tablets. The end point is the volume at
   which one more drop gives a faint pink that lasts 30 s. The student judges it with a
   drop size of about 0.05 cm3, so the titre is always a little high. Readings are made
   to 0.05 cm3 with a small reading error. Hydrochloric acid in the flask makes the
   manganate(VII) also oxidize chloride ions, so the titre is too large.
   Constants: A_r(Fe) = 55.85 (data booklet); nominal c(MnO4-) = 0.0100 mol dm-3;
   mole ratio MnO4- : Fe2+ = 1 : 5. Every visible string goes through t().
   ========================================================================== */
(function () {
  'use strict';
  var S1 = window.S1, el = S1.util.el;
  var t = S1.t || function (s, v) { return v ? s.replace(/\{(\w+)\}/g, function (_, k) { return v[k]; }) : s; };
  var MINUS = '−';
  var AR_FE = 55.85, C_MN = 0.0100, V_AL = 25.00, V_FL = 100.0, N_TAB = 4, MAX_ROWS = 6;
  var shared = null;   // last result from the rig, for the uncertainty budget

  function rand(a, b) { return a + Math.random() * (b - a); }
  function gauss() { var u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  function q05(x) { return Math.round(x / 0.05 + 1e-9) * 0.05; }
  function f2(x) { return x.toFixed(2); }
  function sci(x, n) { return S1.chem && S1.chem.sci ? S1.chem.sci(x, n) : x.toExponential(n - 1); }
  function fmt(x, n) { return S1.chem && S1.chem.fmt ? S1.chem.fmt(x, n) : String(Number(x.toPrecision(n))); }
  function font(w, px, bold, mono) { return (bold ? '700 ' : '') + px + 'px ' + (w.color(mono ? '--font-mono' : '--font-body') || 'sans-serif'); }

  /* ---------------------------------------------------------------- the rig */
  S1.widgets.register('lab-redox-titration.rig', function (w) {
    var sample = w.options.sample === 'solution' ? 'solution' : 'tablet';
    var acid = 'h2so4';
    var R = null, F = null, rows = [], showCalc = false, revealed = false, note = '', chart = null;

    var selSample = w.select({ label: t('Sample'), value: sample, options: [
      { value: 'tablet', label: t('Iron tablets: find the percentage of iron by mass') },
      { value: 'solution', label: t('Iron(II) solution: find its concentration') }],
      onChange: function (v) { sample = v; newRun(); } });
    var selAcid = w.select({ label: t('Acid added to the flask'), value: acid, options: [
      { value: 'h2so4', label: t('Dilute sulfuric acid, in excess') },
      { value: 'hcl', label: t('Dilute hydrochloric acid') }],
      onChange: function (v) { acid = v; newRun(); } });

    var btn5 = w.button(t('+ 5 cm³'), function () { add(5); }, { primary: true });
    var btn1 = w.button(t('+ 1 cm³'), function () { add(1); });
    var btn01 = w.button(t('+ 0.1 cm³'), function () { add(0.1); });
    var btnDrop = w.button(t('+ 1 drop'), function () { add(0.05 * rand(0.85, 1.15)); });
    var btnRec = w.button(t('Record titration'), function () { record(); });
    var btnAuto = w.button(t('Add one careful titration'), function () { auto(); });
    var btnCalc = w.button(t('Show the calculation'), function () { showCalc = !showCalc; refresh(); });
    var btnRev = w.button(t('Reveal the accepted value'), function () { revealed = !revealed; refresh(); });
    w.button(t('New run'), function () { newRun(); });

    var setBur = w.readoutItem(t('Burette reading'));
    var setFlask = w.readoutItem(t('In the flask'), { text: true });
    var setN = w.readoutItem(t('Titrations recorded'));
    var setConc = w.readoutItem(t('Concordant titres'), { text: true });
    var setMean = w.readoutItem(t('Mean titre'));
    var setCalc = w.readoutItem(t('Calculation'), { text: true });
    var setRev = w.readoutItem(t('Accepted value'), { text: true });
    var setNote = w.readoutItem(t('Note'), { text: true });

    var cv = w.canvas({ height: 232, label: t('Apparatus: a burette of potassium manganate(VII) solution on the left, with the level marked, and a conical flask of iron(II) solution and acid standing on a white tile. The flask colour changes as the end point is reached: it is pale yellow before, a faint pink at the end point, and a deeper pink or purple after it.') });
    var chartBox = el('div', { class: 'rt-chart' });
    w.stage.appendChild(chartBox);
    var tableBox = el('div', { class: 'table-scroll rt-table', tabindex: '0' });
    w.stage.appendChild(tableBox);

    function newRun() {
      var tab = sample === 'tablet', hcl = acid === 'hcl';
      R = { tab: tab, hcl: hcl, cMn: C_MN * rand(0.985, 1.003), vAl: V_AL + gauss() * 0.02, vFl: V_FL + gauss() * 0.06 };
      if (tab) {
        R.feTab = Math.round(65 * rand(0.97, 1.02) * 10) / 10;                 // mg of Fe(II) per tablet (certificate value)
        R.mTrue = N_TAB * rand(0.325, 0.355);                                  // g
        R.mMeas = Math.round((R.mTrue + rand(-0.004, 0.004)) / 0.01) * 0.01;
        R.nFe = R.feTab * N_TAB / 1000 / AR_FE * (R.vAl / R.vFl) * (1 - rand(0.004, 0.014));
      } else {
        R.cTrue = Math.round(rand(0.0400, 0.0520) * 1e4) / 1e4;
        R.nFe = R.cTrue * R.vAl / 1000 * (1 - rand(0.002, 0.006));
      }
      R.Vt = R.nFe / (5 * R.cMn) * 1000 * (hcl ? rand(1.06, 1.14) : 1);
      R.ep = R.Vt + 0.025;
      rows = []; showCalc = false; revealed = false; note = '';
      flask();
      refresh();
    }

    function flask() {
      var I = 0.05 * Math.floor(Math.random() * 30);
      F = { I: I, Id: Math.round(q05(I + gauss() * 0.02) * 100) / 100, disp: 0, rn: gauss() * 0.02, epf: R.ep + gauss() * 0.012 };
    }

    function reading() { return Math.round(q05(F.I + F.disp + F.rn) * 100) / 100; }
    function full() { return rows.length >= MAX_ROWS; }

    function add(v) {
      if (full()) { note = t('You have recorded six titrations. Press “New run” to start again.'); refresh(); return; }
      if (F.I + F.disp + v > 50) { v = Math.max(0, 50 - F.I - F.disp); note = t('The burette is empty. Record the titration or press “New run”.'); } else note = '';
      F.disp += v; F.rn = gauss() * 0.02;
      refresh();
    }

    function record() {
      if (full()) { note = t('You have recorded six titrations. Press “New run” to start again.'); refresh(); return; }
      if (F.disp < 1) { note = t('Add some manganate(VII) to the flask first.'); refresh(); return; }
      pushRow(F.Id, reading());
      flask(); note = '';
      refresh();
    }

    function pushRow(i, f) {
      rows.push({ i: i, f: f, titre: Math.round((f - i) * 100) / 100, rough: rows.length === 0 });
    }

    /* A careful titration done for the student: drops near the end point, finishing 0 to 1 drop past it. */
    function auto() {
      if (full()) { note = t('You have recorded six titrations. Press “New run” to start again.'); refresh(); return; }
      var rough = rows.length === 0;
      F.disp = rough ? Math.max(0, F.epf + rand(0.3, 1.0)) : F.epf + rand(0, 0.05) + (Math.random() < 0.2 ? 0.05 : 0);
      F.rn = gauss() * 0.02;
      pushRow(F.Id, reading());
      flask();
      note = rough ? t('A rough titration was added first: it is used only to find the approximate end point.') : '';
      refresh();
    }

    /* The colour of the flask, from how far the added volume is from the end point. */
    function state() {
      var d = F.disp - F.epf, hcl = R.hcl;
      if (F.disp < 0.05) return { k: 0, a: 0, short: t('pale yellow'), long: t('pale yellow-green: iron(II) in acid. Nothing added yet.') };
      if (d < -2) return { k: 1, a: 0, short: t('pale yellow'), long: t('pale yellow. Each drop of purple vanishes at once as it is swirled in.') };
      if (d < -0.5) return { k: 2, a: 0, short: t('pale yellow'), long: t('pale yellow. Each drop of purple fades within a second or two.') };
      if (d < -0.1) return { k: 3, a: 0.04, short: t('pale yellow'), long: t('yellow. The purple takes several seconds to fade: go drop by drop.') };
      if (d < 0) return { k: 4, a: 0.1, short: t('almost there'), long: t('yellow, and the purple lingers for 5 to 10 s before it fades: one or two drops to go.') };
      if (d < 0.3) return { k: 5, a: 0.2, end: true, short: t('faint pink'), long: hcl ? t('faint pink, but it fades after about 10 s, and there is a smell of chlorine. The end point is hard to judge.') : t('faint pink that stays for 30 s or more. This is the end point.') };
      if (d < 1) return { k: 6, a: 0.45, short: t('pink'), long: t('pink: you are past the end point.') };
      return { k: 7, a: 0.8, short: t('purple'), long: t('purple: well past the end point.') };
    }

    /* Concordant titres: the largest set of accurate titres that lie within 0.10 cm3 of each other. */
    function concordant() {
      var acc = rows.filter(function (r) { return !r.rough; }), best = null;
      var s = acc.slice().sort(function (a, b) { return a.titre - b.titre; });
      for (var i = 0; i < s.length; i++) for (var j = i + 1; j < s.length; j++) {
        var rg = s[j].titre - s[i].titre, n = j - i + 1;
        if (rg <= 0.1 + 1e-9 && (!best || n > best.n || (n === best.n && rg < best.rg))) best = { n: n, rg: rg, a: i, b: j };
      }
      if (!best) return null;
      var set = s.slice(best.a, best.b + 1), sum = 0;
      set.forEach(function (r) { sum += r.titre; });
      return { set: set, mean: sum / set.length, n: set.length };
    }

    function calcText(m) {
      var nMn = C_MN * m / 1000, nFe = 5 * nMn, h = '';
      h += t('<i>n</i>(MnO₄⁻) = 0.0100 × {v} ÷ 1000 = {n} mol', { v: f2(m), n: sci(nMn, 4) }) + '<br>';
      h += t('<i>n</i>(Fe²⁺) in 25.00 cm³ = 5 × {a} = {n} mol', { a: sci(nMn, 4), n: sci(nFe, 4) }) + '<br>';
      if (R.tab) {
        var nF = nFe * V_FL / V_AL, mFe = nF * AR_FE, per = mFe / N_TAB * 1000, pct = mFe / R.mMeas * 100;
        h += t('<i>n</i>(Fe²⁺) in 100.0 cm³ = 4 × {a} = {n} mol', { a: sci(nFe, 4), n: sci(nF, 4) }) + '<br>';
        h += t('<i>m</i>(Fe) = {n} × 55.85 = {m} g, so {p} mg per tablet', { n: sci(nF, 4), m: fmt(mFe, 4), p: fmt(per, 3) }) + '<br>';
        h += t('mass of iron ÷ mass of tablets = {m} ÷ {M} × 100 = {pct} %', { m: fmt(mFe, 4), M: f2(R.mMeas), pct: fmt(pct, 3) });
        return { html: h, per: per, pct: pct };
      }
      var c = nFe / (V_AL / 1000);
      h += t('[Fe²⁺] = {n} ÷ 0.02500 dm³ = {c} mol dm⁻³', { n: sci(nFe, 4), c: fmt(c, 3) });
      return { html: h, c: c };
    }

    function refresh() {
      var cr = concordant(), s = state(), res = null;
      setBur(t('{v} cm³', { v: f2(reading()) }));
      setFlask(s.long);
      setN(t('{n} of {m}', { n: rows.length, m: MAX_ROWS }));
      if (cr) {
        setConc(t('{n} titres within 0.10 cm³: {list}', { n: cr.n, list: cr.set.map(function (r) { return f2(r.titre); }).join(', ') }));
        setMean(t('{m} cm³', { m: f2(cr.mean) }));
        res = calcText(cr.mean);
        shared = { tab: R.tab, titre: cr.mean, mass: R.tab ? R.mMeas : null };
      } else {
        setConc(rows.length > 1 ? t('No two accurate titres are within 0.10 cm³ yet. Do another titration.') : t('Do a rough titration first, then at least two careful ones.'));
        setMean('–');
      }
      setCalc(showCalc ? (res ? res.html : t('You need at least two concordant titres first.')) : t('Press “Show the calculation” when you have a mean titre.'));
      setRev(revealed ? revealText(cr, res) : t('Hidden until you ask for it.'));
      setNote(note || '–');
      btnCalc.textContent = showCalc ? t('Hide the calculation') : t('Show the calculation');
      btnRev.textContent = revealed ? t('Hide the accepted value') : t('Reveal the accepted value');
      var done = full();
      [btn5, btn1, btn01, btnDrop, btnRec, btnAuto].forEach(function (b) { b.disabled = done; });
      table(cr); plot(cr); cv.draw();
    }

    function revealText(cr, res) {
      if (!cr || !res) return t('Find a mean titre first, then compare it.');
      var h, pu, e1, ref, val;
      if (R.tab) {
        ref = R.feTab; val = res.per;
        e1 = Math.abs(val - ref) / ref * 100;
        pu = 0.10 / cr.mean * 100 + 0.06 / V_AL * 100 + 0.2 / V_FL * 100;
        var refPct = R.feTab * N_TAB / 1000 / R.mTrue * 100, e2 = Math.abs(res.pct - refPct) / refPct * 100, pu2 = pu + 0.01 / R.mMeas * 100;
        h = t('Supplier certificate: {a} mg of iron per tablet (the label says 65 mg). Your value {b} mg: percentage error {e} %, percentage uncertainty {u} %.', { a: fmt(ref, 3), b: fmt(val, 3), e: fmt(e1, 2), u: fmt(pu, 2) }) + '<br>';
        h += t('Iron by mass: accepted {a} %, yours {b} %: percentage error {e} %, percentage uncertainty {u} %.', { a: fmt(refPct, 3), b: fmt(res.pct, 3), e: fmt(e2, 2), u: fmt(pu2, 2) }) + '<br>';
        h += e2 > pu2 ? t('The error is larger than the uncertainty, so a systematic error is likely: see the evaluation section.') : t('The error is smaller than the uncertainty: your result agrees with the accepted value within the uncertainty of the measurements.');
        return h;
      }
      ref = R.cTrue; val = res.c;
      e1 = Math.abs(val - ref) / ref * 100;
      pu = 0.10 / cr.mean * 100 + 0.06 / V_AL * 100;
      h = t('Prepared concentration {a} mol dm⁻³. Your value {b} mol dm⁻³: percentage error {e} %, percentage uncertainty {u} %.', { a: fmt(ref, 3), b: fmt(val, 3), e: fmt(e1, 2), u: fmt(pu, 2) }) + '<br>';
      h += e1 > pu ? t('The error is larger than the uncertainty, so a systematic error is likely: see the evaluation section.') : t('The error is smaller than the uncertainty: your result agrees with the accepted value within the uncertainty of the measurements.');
      return h;
    }

    function table(cr) {
      var used = cr ? cr.set : [];
      var h = '<table class="data"><caption>' + t('Raw data: titration of {what} with 0.0100 mol dm⁻³ potassium manganate(VII)', { what: R.tab ? t('25.00 cm³ portions of the iron tablet solution') : t('25.00 cm³ portions of the iron(II) solution') }) + '</caption><thead><tr>' +
        '<th scope="col">' + t('Titration') + '</th><th scope="col" class="num">' + t('Initial reading / cm³') + '<br>' + t('±0.05') + '</th><th scope="col" class="num">' + t('Final reading / cm³') + '<br>' + t('±0.05') + '</th><th scope="col" class="num">' + t('Titre / cm³') + '<br>' + t('±0.10') + '</th><th scope="col">' + t('Used in the mean?') + '</th></tr></thead><tbody>';
      if (!rows.length) h += '<tr><td colspan="5">' + t('No titrations recorded yet.') + '</td></tr>';
      var n = 0;
      rows.forEach(function (r) {
        var label = r.rough ? t('rough') : String(++n), usedIt = used.indexOf(r) >= 0;
        h += '<tr><th scope="row">' + label + '</th><td class="num">' + f2(r.i) + '</td><td class="num">' + f2(r.f) + '</td><td class="num">' + f2(r.titre) + '</td><td>' +
          (r.rough ? t('no: rough titre') : usedIt ? t('yes: concordant') : (cr ? t('no: not concordant') : t('not yet known'))) + '</td></tr>';
      });
      tableBox.innerHTML = h + '</tbody></table>';
    }

    function plot(cr) {
      if (!S1.chart) return;
      var acc = rows.filter(function (r) { return !r.rough; });
      var data = [], k = 0;
      rows.forEach(function (r) { if (!r.rough) { k++; data.push([k, r.titre]); } });
      var lo = 20, hi = 26;
      if (acc.length) {
        var tt = acc.map(function (r) { return r.titre; });
        lo = Math.floor(Math.min.apply(null, tt) - 0.3); hi = Math.ceil(Math.max.apply(null, tt) + 0.3);
      }
      var series = [{ type: 'scatter', data: data.length ? data : [[0, lo - 100]], name: t('accurate titres') }];
      if (cr) series.push({ type: 'line', width: 1, color: '--ink-2', name: t('mean of concordant titres'), data: [[0, cr.mean], [MAX_ROWS - 1, cr.mean]] });
      var spec = {
        label: t('Graph of the titre of each accurate titration, with a line at the mean of the concordant titres'), height: 200,
        x: { label: t('Accurate titration number'), min: 0, max: MAX_ROWS - 1, step: 1 },
        y: { label: t('Titre / cm³'), min: lo, max: hi, step: hi - lo > 3 ? 1 : 0.5 },
        series: series, annotations: []
      };
      if (chart) chart.update(spec); else chart = S1.chart.plot(chartBox, spec);
    }

    /* The apparatus drawing. */
    cv.draw(function (ctx, W, H) {
      if (!R || !F) return;
      var ink = w.color('--ink'), ink2 = w.color('--ink-2'), ink3 = w.color('--ink-3'), accent = w.color('--accent'),
        surf = w.color('--surface'), surf2 = w.color('--surface-2'), line = w.color('--line-strong');
      var s = state(), rd = reading();
      // burette
      var bx = 44, bw = 14, top = 14, bot = 168, scale = (bot - top) / 50, yL = top + Math.min(50, rd) * scale;
      ctx.lineWidth = 1.5; ctx.lineJoin = 'round';
      ctx.fillStyle = surf; ctx.fillRect(bx, top, bw, bot - top);
      ctx.globalAlpha = 0.55; ctx.fillStyle = accent; ctx.fillRect(bx + 1, yL, bw - 2, bot - yL); ctx.globalAlpha = 1;
      ctx.strokeStyle = ink; ctx.strokeRect(bx, top, bw, bot - top);
      ctx.beginPath(); ctx.moveTo(bx + 4, bot); ctx.lineTo(bx + 4, bot + 8); ctx.moveTo(bx + bw - 4, bot); ctx.lineTo(bx + bw - 4, bot + 8); ctx.stroke();
      ctx.fillStyle = ink2; ctx.fillRect(bx - 4, bot + 3, bw + 8, 4);     // tap
      ctx.font = font(w, 10); ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; ctx.fillStyle = ink3; ctx.strokeStyle = ink3; ctx.lineWidth = 1;
      for (var v = 0; v <= 50; v += 10) {
        var y = top + v * scale; ctx.beginPath(); ctx.moveTo(bx - 4, y); ctx.lineTo(bx, y); ctx.stroke(); ctx.fillText(String(v), bx - 7, y);
      }
      ctx.fillStyle = ink; ctx.strokeStyle = ink;
      ctx.beginPath(); ctx.moveTo(bx + bw + 3, yL); ctx.lineTo(bx + bw + 11, yL - 4); ctx.lineTo(bx + bw + 11, yL + 4); ctx.closePath(); ctx.fill();
      ctx.font = font(w, 12, true, true); ctx.textAlign = 'left'; ctx.fillText(f2(rd), bx + bw + 14, yL);
      ctx.font = font(w, 11); ctx.fillStyle = ink3; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      ctx.fillText(t('burette'), 4, H - 4);
      // flask
      var cx = Math.max(bx + bw + 100, W * 0.64), neckT = 62, neckB = 104, baseY = 200, nw = 14, bwid = 56;
      function hw(y) { return y <= neckB ? nw : nw + (y - neckB) / (baseY - neckB) * (bwid - nw); }
      var lt = 152;
      ctx.beginPath(); ctx.moveTo(cx - hw(lt), lt); ctx.lineTo(cx + hw(lt), lt); ctx.lineTo(cx + bwid, baseY); ctx.lineTo(cx - bwid, baseY); ctx.closePath();
      ctx.fillStyle = surf2; ctx.fill();
      if (s.a > 0) { ctx.globalAlpha = s.a; ctx.fillStyle = accent; ctx.fill(); ctx.globalAlpha = 1; }
      ctx.strokeStyle = ink; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(cx - nw - 4, neckT); ctx.lineTo(cx - nw, neckT); ctx.lineTo(cx - nw, neckB); ctx.lineTo(cx - bwid, baseY); ctx.lineTo(cx + bwid, baseY); ctx.lineTo(cx + nw, neckB); ctx.lineTo(cx + nw, neckT); ctx.lineTo(cx + nw + 4, neckT); ctx.stroke();
      // white tile
      ctx.lineWidth = 1.5; ctx.strokeStyle = line; ctx.fillStyle = surf; ctx.fillRect(cx - bwid - 14, baseY + 2, 2 * bwid + 28, 6); ctx.strokeRect(cx - bwid - 14, baseY + 2, 2 * bwid + 28, 6);
      ctx.font = font(w, 11); ctx.fillStyle = ink3; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
      ctx.fillText(t('white tile'), cx, baseY + 22);
      ctx.fillStyle = ink; ctx.font = font(w, 13, true); ctx.textBaseline = 'alphabetic';
      ctx.fillText(s.short, cx, 40);
      // delivery tip towards flask
      ctx.strokeStyle = ink3; ctx.lineWidth = 1; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(bx + bw / 2, bot + 8); ctx.lineTo(bx + bw / 2, bot + 18); ctx.lineTo(cx, bot + 18); ctx.lineTo(cx, neckT + 2); ctx.stroke(); ctx.setLineDash([]);
    });

    newRun();
    w.onCleanup(function () { if (chart) chart.destroy(); });
  });

  /* ------------------------------------------------------- uncertainty budget */
  S1.widgets.register('lab-redox-titration.budget', function (w) {
    var what = 'tablet';
    var selWhat = w.select({ label: t('Quantity to find'), value: what, options: [
      { value: 'tablet', label: t('Percentage of iron by mass in tablets') },
      { value: 'solution', label: t('Concentration of the iron(II) solution') }], onChange: function (v) { what = v; update(); } });
    var sTitre = w.slider({ label: t('Mean titre / cm³'), min: 10, max: 40, step: 0.05, value: 23.3, onInput: update });
    var sMass = w.slider({ label: t('Mass of the tablets / g'), min: 0.5, max: 2.0, step: 0.01, value: 1.36, onInput: update });
    var selBur = w.select({ label: t('Burette reading uncertainty'), value: '0.05', options: [
      { value: '0.05', label: t('±0.05 cm³ per reading (two readings: ±0.10 cm³)') },
      { value: '0.025', label: t('±0.025 cm³ per reading (two readings: ±0.05 cm³)') }], onChange: update });
    var selPip = w.select({ label: t('25.00 cm³ pipette'), value: '0.06', options: [
      { value: '0.06', label: t('±0.06 cm³') }, { value: '0.03', label: t('±0.03 cm³') }], onChange: update });
    var selFl = w.select({ label: t('100.0 cm³ volumetric flask'), value: '0.2', options: [
      { value: '0.2', label: t('±0.2 cm³') }, { value: '0.1', label: t('±0.1 cm³') }], onChange: update });
    var selBal = w.select({ label: t('Balance'), value: '0.01', options: [
      { value: '0.01', label: t('±0.01 g') }, { value: '0.001', label: t('±0.001 g') }], onChange: update });
    w.button(t('Load my results from the experiment'), function () {
      if (!shared) { setNote(t('No mean titre yet: finish some titrations in the experiment widget first.')); return; }
      what = shared.tab ? 'tablet' : 'solution'; selWhat.set(what);
      sTitre.set(Math.round(shared.titre / 0.05) * 0.05, true);
      if (shared.mass) sMass.set(shared.mass, true);
      update();
    });

    var setTot = w.readoutItem(t('Total percentage uncertainty'));
    var setBig = w.readoutItem(t('Largest contribution'));
    var setNote = w.readoutItem(t('Note'), { text: true });
    var cv = w.canvas({ height: 214, label: t('Bar chart of the percentage uncertainty from each measurement: the titre, the pipette, the volumetric flask and the balance, and their total.') });
    var items = [];

    function update() {
      var tit = sTitre.value, m = sMass.value, ub = Number(selBur.value) * 2, up = Number(selPip.value), uf = Number(selFl.value), um = Number(selBal.value);
      items = [{ name: t('titre (two burette readings)'), v: ub / tit * 100 }, { name: t('25.00 cm³ pipette'), v: up / V_AL * 100 }];
      if (what === 'tablet') { items.push({ name: t('100.0 cm³ flask'), v: uf / V_FL * 100 }); items.push({ name: t('balance (one reading)'), v: um / m * 100 }); }
      var tot = 0, big = items[0];
      items.forEach(function (i) { tot += i.v; if (i.v > big.v) big = i; });
      setTot(t('{p} %', { p: fmt(tot, 2) }));
      setBig(t('{n}: {p} %', { n: big.name, p: fmt(big.v, 2) }));
      setNote(t('The uncertainty in the concentration of the manganate(VII) solution is left out. A percentage uncertainty is the absolute uncertainty ÷ the measured value × 100, and for a result found by multiplying and dividing these are added.'));
      items.push({ name: t('total'), v: tot, total: true });
      cv.draw();
    }

    cv.draw(function (ctx, W, H) {
      var ink = w.color('--ink'), ink2 = w.color('--ink-2'), ink3 = w.color('--ink-3'), accent = w.color('--accent');
      var padL = 8, padR = 10, rowH = 30, y0 = 14;
      var max = 0; items.forEach(function (i) { if (i.v > max) max = i.v; });
      max = Math.max(1, Math.ceil(max));
      var barW = W - padL - padR - 52;
      items.forEach(function (it, k) {
        var y = y0 + k * (rowH + 8);
        ctx.font = font(w, 12); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = it.total ? ink : ink2;
        ctx.fillText(it.name, padL, y + 11);
        var bw = Math.max(1, it.v / max * barW);
        ctx.fillStyle = it.total ? ink2 : accent; ctx.fillRect(padL, y + 16, bw, 10);
        ctx.fillStyle = ink; ctx.font = font(w, 12, true, true); ctx.fillText(fmt(it.v, 2) + ' %', padL + bw + 6, y + 26);
      });
    });

    update();
  });
})();
