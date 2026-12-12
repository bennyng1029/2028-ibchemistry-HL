/* ==========================================================================
   Widgets for Lab 18 — Organic reactions in the laboratory (Reactivity 3.4; also 3.2.9 and 2.1.4).
   lab-organic.rig       oxidation of alcohols with acidified potassium dichromate(VI): choose the alcohol,
                         the reagent, reflux or distillation, the heat source, anti-bumping granules and the
                         heating time; see the colour change, the head thermometer and the product.
   lab-organic.bromine   the bromine water test: hexane, cyclohexane, hex-1-ene, cyclohexene or an unknown,
                         shaken or not, in the dark or in strong light.
   lab-organic.ester     ethyl ethanoate from ethanol and ethanoic acid: quantities, catalyst, reflux time,
                         washing with NaHCO3(aq), drying and distillation, then the percentage yield.
   Models (simple, but they behave like the real thing):
   - Oxidation: first-order steps alcohol -> aldehyde (k1 = 0.35 per min), aldehyde -> acid (k2 = 0.25 per min),
     scaled by the heat source. In a distillation the aldehyde also leaves the flask (rate kd), so it competes
     with its own oxidation. A secondary alcohol gives a ketone that cannot be oxidized further. A tertiary
     alcohol does not react. The colour is drawn as a real colour (orange dichromate, green chromium(III)) and
     is also named in words.
   - Ester: equilibrium Kc = 4 (textbook value, concentration terms cancel because the volume is the same for
     every species), so x_eq follows from (K-1)x^2 - K(nE+nA)x + K nE nA = 0. Rate: first order towards the
     equilibrium, with a time constant that depends on the catalyst and the heat source. Each work-up step has a
     realistic loss. Water, ethanol and ethanoic acid that are not removed stay in the product and add to the mass,
     so an impure, wet product gives an apparent yield above the true yield.
   The 2 cm3 catalyst option loses 10 % of the ethanol to side reactions (darkening) so the extra rate has a cost.
   Textbook values used: Kc about 4 (ethanol + ethanoic acid, near room temperature), densities 0.789 g cm-3
   (ethanol) and 1.05 g cm-3 (ethanoic acid), boiling points ethanol 78, ethanal 20, ethanoic acid 118,
   propan-1-ol 97, propanal 49, propan-2-ol 82, propanone 56, 2-methylpropan-2-ol 82, ethyl ethanoate 77 (deg C).
   Every user-visible string goes through t("English text", {vars}).
   ========================================================================== */
(function () {
  'use strict';
  var S1 = window.S1, el = S1.util.el, chem = S1.chem;
  var t = S1.t || function (s, v) { return v ? s.replace(/\{(\w+)\}/g, function (_, k) { return v[k]; }) : s; };
  function f(s) { return '<span class="chem">' + chem.formula(s) + '</span>'; }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function gauss() { var u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  function fonts(w) {
    var mono = w.color('--font-mono') || 'monospace', body = w.color('--font-body') || 'sans-serif';
    return { mono: function (px, bold) { return (bold ? '600 ' : '') + px + 'px ' + mono; }, body: function (px, bold) { return (bold ? '700 ' : '') + px + 'px ' + body; } };
  }
  function rgba(c, a) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; }
  function mix(a, b, k) { return [Math.round(a[0] + (b[0] - a[0]) * k), Math.round(a[1] + (b[1] - a[1]) * k), Math.round(a[2] + (b[2] - a[2]) * k)]; }
  function msgBox(parent) {
    var box = el('div', { class: 'org-msg', role: 'status' });
    box.hidden = true; parent.appendChild(box);
    return { show: function (tone, html) { box.setAttribute('data-tone', tone); box.innerHTML = html; box.hidden = false; }, hide: function () { box.hidden = true; box.innerHTML = ''; } };
  }
  function listBox(parent) { var b = el('div', { class: 'org-obs' }); parent.appendChild(b); return b; }
  function table(parent, cls) { var box = el('div', { class: 'table-scroll org-table' + (cls ? ' ' + cls : '') }); parent.appendChild(box); return box; }
  function th(h, i) { return '<th scope="col"' + (i > 0 ? '' : '') + '>' + h + '</th>'; }
  function tableHtml(caption, heads, rows, rowHeads) {
    var h = '<table class="data"><caption>' + caption + '</caption><thead><tr>' + heads.map(th).join('') + '</tr></thead><tbody>';
    if (!rows.length) h += '<tr><td colspan="' + heads.length + '">' + t('No runs yet.') + '</td></tr>';
    rows.forEach(function (r) { h += '<tr>' + r.map(function (c, i) { return (rowHeads && i === 0) ? '<th scope="row">' + c + '</th>' : '<td>' + c + '</td>'; }).join('') + '</tr>'; });
    return h + '</tbody></table>';
  }
  function checkRow(w, labelText, unitHtml, onCheck) {
    var cid = S1.util.uid('org');
    var input = el('input', { class: 'input', id: cid, type: 'text', inputmode: 'decimal', autocomplete: 'off' });
    var btn = el('button', { class: 'btn btn--small', type: 'button', html: t('Check') });
    var fb = el('p', { class: 'org-check__fb', role: 'status', 'aria-live': 'polite' });
    var lab = el('label', { class: 'control__label', for: cid, html: labelText });
    w.controls.appendChild(el('div', { class: 'org-check' }, [el('div', { class: 'control' }, [lab, el('div', { class: 'control__row' }, [input, el('span', { class: 'control__unit', html: unitHtml })])]), btn, fb]));
    function go() { onCheck(input.value, fb); }
    w.listen(btn, 'click', go);
    w.listen(input, 'keydown', function (e) { if (e.key === 'Enter') go(); });
    return { input: input, fb: fb, label: lab };
  }

  /* =========================================================================
     1. Oxidation of alcohols
     ========================================================================= */
  var ALC = {
    ethanol:  { cls: 'primary',   name: 'Ethanol (primary)',                  f: 'CH3CH2OH',     bp: 78, ald: { name: 'ethanal', f: 'CH3CHO', bp: 20, kd: 0.8 },       acid: { name: 'ethanoic acid', f: 'CH3COOH', bp: 118 }, smellA: 'a pungent, fruity smell', smellC: 'a sharp, vinegar smell' },
    propan1:  { cls: 'primary',   name: 'Propan-1-ol (primary)',              f: 'CH3CH2CH2OH',  bp: 97, ald: { name: 'propanal', f: 'CH3CH2CHO', bp: 49, kd: 0.35 }, acid: { name: 'propanoic acid', f: 'CH3CH2COOH', bp: 141 }, smellA: 'a pungent, sharp smell', smellC: 'a sharp, sour smell' },
    propan2:  { cls: 'secondary', name: 'Propan-2-ol (secondary)',            f: 'CH3CH(OH)CH3', bp: 82, ket: { name: 'propanone', f: 'CH3COCH3', bp: 56, kd: 0.3 } },
    tbutanol: { cls: 'tertiary',  name: '2-Methylpropan-2-ol (tertiary)',     f: '(CH3)3COH',    bp: 82 }
  };

  /* Simulate one oxidation run. p = {alc, oxidant: true|false, mode: 'reflux'|'distil', heat: 'mantle'|'bath', time}, R = random numbers. */
  function oxidation(p, R) {
    var A = ALC[p.alc], reacts = p.oxidant && A.cls !== 'tertiary';
    var kf = p.heat === 'bath' ? (A.bp > 90 ? 0.6 : 0.85) : 1;
    var k1 = reacts ? 0.35 * kf * R.j1 : 0, k2 = 0.25 * kf * R.j2;
    var kd = p.mode === 'distil' ? (A.ald ? A.ald.kd : A.ket ? A.ket.kd : 0) : 0;
    var ka = p.mode === 'distil' ? 0.012 : 0;                   // alcohol that is carried over with the vapour
    var a = 1, b = 0, c = 0, dB = 0, dC = 0, dA = 0, dt = 0.02, tt, n = Math.round(p.time / dt);
    for (var i = 0; i < n; i++) {
      var r1 = k1 * a * dt, r2 = k2 * b * dt, rd = kd * b * dt, ra = ka * a * dt;
      if (A.cls === 'secondary') { a -= r1 + ra; dA += ra; b += r1; var rk = kd * b * dt; b -= rk; dB += rk; continue; }   // b = ketone
      a -= r1 + ra; dA += ra; b += r1 - r2 - rd; c += r2; dB += rd;
    }
    var tOff = k1 > 0 ? 3.2 / k1 * R.jo : 99;                     // time when the head temperature starts to rise
    var tc = k1 > 0 ? Math.max(1, 1.0 / k1 * R.jc) : null;       // time the first green is seen
    var prodBp = A.cls === 'secondary' ? A.ket.bp : A.ald ? A.ald.bp : A.bp;
    var main;
    if (!reacts) main = 'none';
    else if (A.cls === 'secondary') main = 'ketone';
    else if (p.mode === 'distil') main = dB > c ? 'aldehyde' : 'acid';
    else main = c > b ? 'acid' : 'aldehyde';
    return { A: A, reacts: reacts, a: a, b: b, c: c, dB: dB, dA: dA, tOff: tOff, tc: tc, prodBp: prodBp, main: main, k1: k1 };
  }
  function headTemp(o, p, R, tm) {         // reading of the thermometer at the still head, deg C
    var room = 22 + R.room, bp = o.A.bp, prod = o.prodBp, v;
    if (!o.reacts) v = room + (bp - room) * (1 - Math.exp(-tm / 6));
    else {
      var level = Math.max(prod + R.pb, room + 3);
      v = room + (level - room) * (1 - Math.exp(-tm / 2.5));
      if (tm > o.tOff) v = level + (bp - level) * (1 - Math.exp(-(tm - o.tOff) / 3));
    }
    return Math.round((v + gauss() * 0.3) * 2) / 2;
  }

  S1.widgets.register('lab-organic.rig', function (w) {
    var F = fonts(w);
    // Registers strings that are looked up through t(variable) further down, so the translation catalogue lists them.
    void [t('a sharp, vinegar smell'), t('Hex-1-ene'), t('Ethanol (primary)'), t('Propan-1-ol (primary)'), t('Propan-2-ol (secondary)'), t('2-Methylpropan-2-ol (tertiary)'), t('Hexane (alkane)'), t('Cyclohexane (alkane)'), t('Hex-1-ene (alkene)'), t('Cyclohexene (alkene)')];
    var selAlc = w.select({ label: t('Alcohol (2.0 cm³)'), value: 'ethanol', onChange: clear, options: Object.keys(ALC).map(function (k) { return { value: k, label: t(ALC[k].name) }; }) });
    var selOx = w.select({ label: t('Reagent'), value: 'dich', onChange: clear, options: [
      { value: 'dich', label: t('Acidified potassium dichromate(VI), orange') }, { value: 'acid', label: t('Dilute sulfuric acid only (control)') }] });
    var selMode = w.select({ label: t('Apparatus'), value: 'reflux', onChange: clear, options: [
      { value: 'reflux', label: t('Heat under reflux') }, { value: 'distil', label: t('Distil off the product as it forms') }] });
    var selHeat = w.select({ label: t('Heat source'), value: 'mantle', onChange: clear, options: [
      { value: 'mantle', label: t('Electric heating mantle') }, { value: 'bath', label: t('Hot water bath') }, { value: 'flame', label: t('Bunsen burner flame') }] });
    var selGran = w.select({ label: t('Anti-bumping granules'), value: 'yes', onChange: clear, options: [{ value: 'yes', label: t('Added') }, { value: 'no', label: t('Not added') }] });
    var sl = w.slider({ label: t('Heating time'), min: 5, max: 40, step: 5, value: 20, unit: 'min', onInput: clear });
    w.button(t('Heat the mixture'), go, { primary: true });
    w.button(t('New run'), function () { newRun(); });
    var concl = w.select({ label: t('What is the main organic product?'), value: '', onChange: function () {}, options: [
      { value: '', label: t('Choose…') }, { value: 'aldehyde', label: t('An aldehyde') }, { value: 'ketone', label: t('A ketone') },
      { value: 'acid', label: t('A carboxylic acid') }, { value: 'none', label: t('No oxidation: no reaction') }] });
    w.button(t('Check my conclusion'), conclude);

    var setCol = w.readoutItem(t('Colour of the mixture'), { text: true });
    var setHead = w.readoutItem(t('Thermometer at the still head'), { text: true });
    var cv = w.canvas({ height: function (wd) { return Math.round(Math.min(Math.max(wd, 328), 525) / 420 * 250); }, label: t('Apparatus. Left or centre: a round-bottomed flask with a vertical condenser for reflux, or a flask with a still head, thermometer, downward condenser and a receiver in ice for distillation. The colour of the mixture is named in the readout below.') });
    var chartBox = el('div', { class: 'org-chart' }); w.stage.appendChild(chartBox);
    var msg = msgBox(w.stage);
    var obs = listBox(w.stage);
    var logBox = table(w.stage);
    var log = [], R, run = null, chart = null;

    function newRun() {
      R = { j1: rand(0.9, 1.1), j2: rand(0.9, 1.1), jc: rand(0.8, 1.2), jo: rand(0.85, 1.15), pb: rand(-1.5, 1.5), room: rand(-2, 2) };
      clear(); log = []; drawLog();
    }
    function clear() { run = null; msg.hide(); obs.innerHTML = ''; setCol(t('Not heated yet.')); setHead('–'); if (chartBox) chartBox.innerHTML = ''; chart = null; if (cv) cv.draw(); }
    function conclude() {
      if (!run || run.blocked) { msg.show('note', '<p>' + t('Heat the mixture first, then decide what was made.') + '</p>'); return; }
      if (!concl.value) { msg.show('note', '<p>' + t('Choose an answer first.') + '</p>'); return; }
      var o = run.o, A = o.A, ok = concl.value === o.main, pct = function (x) { return Math.round(x * 100); };
      var prod = o.main === 'aldehyde' ? A.ald : o.main === 'acid' ? A.acid : o.main === 'ketone' ? A.ket : null;
      var h = '<p><strong>' + (ok ? t('Correct.') : t('Not quite.')) + '</strong> ';
      if (!prod) h += t('Nothing was oxidized: the mixture stayed {c}, so there was no reaction (the alcohol is tertiary, or there was no oxidizing agent).', { c: run.noOx ? t('colourless') : t('orange') }) + '</p>';
      else {
        h += t('The main product is {n} ({f}).', { n: t(prod.name), f: f(prod.f) }) + '</p>';
        var eq = o.main === 'acid' ? f(A.f + ' + 2[O] -> ' + prod.f + ' + H2O') : f(A.f + ' + [O] -> ' + prod.f + ' + H2O');
        h += '<div class="worked__math">' + eq + '</div>';
        if (o.main === 'acid' || (A.cls === 'primary' && o.main === 'aldehyde')) h += '<p class="small muted">' + t('Primary alcohols are oxidized in two steps: {a} then {b}.', { a: f(A.f + ' + [O] -> ' + A.ald.f + ' + H2O'), b: f(A.ald.f + ' + [O] -> ' + A.acid.f) }) + '</p>';
      }
      if (o.reacts) {
        var lines = [];
        if (A.cls === 'secondary') lines.push(t('left in the flask: {x} % alcohol, {y} % ketone', { x: pct(o.a), y: pct(o.b) }), t('collected in the receiver: {z} % ketone', { z: pct(o.dB) }));
        else if (run.p.mode === 'distil') lines.push(t('left in the flask: {x} % alcohol, {y} % aldehyde, {z} % acid', { x: pct(o.a), y: pct(o.b), z: pct(o.c) }), t('collected in the receiver: {y} % aldehyde, {x} % alcohol', { y: pct(o.dB), x: pct(o.dA) }));
        else lines.push(t('in the flask: {x} % alcohol, {y} % aldehyde, {z} % acid', { x: pct(o.a), y: pct(o.b), z: pct(o.c) }));
        h += '<p class="small muted">' + t('Model values, as a percentage of the alcohol you started with:') + ' ' + lines.join('; ') + '.</p>';
      }
      msg.show(ok ? 'ok' : 'bad', h);
    }

    function go() {
      if (!R) newRun();
      msg.hide(); obs.innerHTML = '';
      var p = { alc: selAlc.value, oxidant: selOx.value === 'dich', mode: selMode.value, heat: selHeat.value === 'flame' ? 'mantle' : selHeat.value, time: sl.value };
      var A = ALC[p.alc];
      if (selHeat.value === 'flame') {
        run = { blocked: 'flame' };
        msg.show('bad', '<p><strong>' + t('Stopped by the teacher.') + '</strong> ' + t('{a} and its vapour are flammable, and the vapour from the apparatus can reach a naked flame. Use an electric heating mantle or a hot water bath, with no flames in the room.', { a: t(A.name.split(' (')[0]) }) + '</p>');
        setCol(t('Not heated.')); setHead('–'); cv.draw(); drawLog(); return;
      }
      if (selGran.value === 'no' && Math.random() < 0.7) {
        run = { blocked: 'bump' };
        msg.show('bad', '<p><strong>' + t('The mixture bumped.') + '</strong> ' + t('Without anti-bumping granules the liquid became superheated, then boiled suddenly and threw hot, acidic, chromium-containing liquid up the apparatus. In a real laboratory you would stop, switch off the heat and clear up. Add granules and run again.') + '</p>');
        setCol(t('Spilt: run stopped.')); setHead('–'); cv.draw(); drawLog(); return;
      }
      var o = oxidation(p, R);
      run = { p: p, o: o, noOx: !p.oxidant };
      var colour;
      if (!p.oxidant) colour = t('colourless (no dichromate)');
      else if (!o.reacts) colour = t('stays orange for the whole {m} min', { m: p.time });
      else colour = t('orange to green; first green seen after about {m} min', { m: Math.round(o.tc) });
      setCol(colour);
      var rows = [], mode = p.mode;
      rows.push([t('Colour of the mixture'), colour]);
      if (mode === 'distil') {
        var pts = [], i;
        for (i = 0; i <= p.time; i++) pts.push([i, headTemp(o, p, R, i)]);
        run.pts = pts;
        var plateau = pts.filter(function (q) { return q[0] >= 4 && q[0] <= Math.min(o.tOff, p.time); });
        var mean = plateau.length ? plateau.reduce(function (s, q) { return s + q[1]; }, 0) / plateau.length : null;
        setHead(mean != null ? t('steady at about {T} °C (graph below)', { T: Math.round(mean) }) : t('{T} °C at the end', { T: pts[pts.length - 1][1] }));
        rows.push([t('Thermometer at the still head'), mean != null ? t('steady at about {T} °C for a while, then rises again', { T: Math.round(mean) }) : t('rises slowly towards {T} °C', { T: A.bp })]);
        if (o.reacts) rows.push([t('Receiver (cooled in ice)'), t('colourless liquid collects, with {s}', { s: t(A.cls === 'secondary' ? 'a sweet, solvent smell' : A.smellA) })]);
        else rows.push([t('Receiver (cooled in ice)'), t('colourless liquid with the smell of the alcohol; nothing new forms')]);
        rows.push([t('Mixture left in the flask'), o.reacts ? t('green solution') : p.oxidant ? t('orange solution') : t('colourless solution')]);
      } else {
        setHead(t('not used: the vapour condenses and runs back'));
        rows.push([t('Condenser'), t('vapour condenses and drips back into the flask; the mixture boils gently')]);
        if (o.reacts) rows.push([t('After {m} min', { m: p.time }), A.cls === 'secondary' ? t('green solution; the mixture smells {s}', { s: t('sweet and solvent-like') }) : (o.c > o.b ? t('green solution; the mixture smells of {s}', { s: t(A.smellC) }) : t('green solution; the mixture still smells of {s}', { s: t(A.smellA) }))]);
        else rows.push([t('After {m} min', { m: p.time }), p.oxidant ? t('orange solution with the smell of the alcohol; nothing new forms') : t('colourless solution with the smell of the alcohol')]);
      }
      obs.innerHTML = tableHtml(t('Observations for this run'), [t('What you look at'), t('What you see')], rows, true);
      if (mode === 'distil') plot(run.pts, o);
      else { chartBox.innerHTML = ''; chart = null; }
      cv.draw();
      var main = o.main;
      log.push([t(A.name), p.oxidant ? t('K₂Cr₂O₇ / H₂SO₄') : t('H₂SO₄ only'), mode === 'distil' ? t('distillation') : t('reflux'), selHeat.value === 'bath' ? t('water bath') : t('mantle'), String(p.time),
        o.reacts ? t('orange → green') : p.oxidant ? t('stays orange') : t('colourless')]);
      if (log.length > 8) log.shift();
      drawLog();
    }
    function plot(pts, o) {
      if (!S1.chart) return;
      var spec = {
        label: t('Graph of the temperature at the still head against time during the distillation'), height: 230,
        x: { label: t('Time / min'), min: 0, max: Math.max(10, sl.value), step: sl.value > 20 ? 10 : 5 },
        y: { label: t('Temperature / °C'), min: 0, max: 120, step: 20 },
        series: [{ type: 'line', points: true, data: pts, name: t('head thermometer') }]
      };
      if (chart) chart.update(spec); else chart = S1.chart.plot(chartBox, spec);
    }
    function drawLog() {
      logBox.innerHTML = tableHtml(t('Your runs so far'), [t('Alcohol'), t('Reagent'), t('Apparatus'), t('Heat'), t('Time / min'), t('Colour change')], log, true);
    }

    /* ---------- drawing ---------- */
    cv.draw(function (ctx, W, H) {
      var ink = w.color('--ink'), ink2 = w.color('--ink-2'), ink3 = w.color('--ink-3'), surf = w.color('--surface'), surf2 = w.color('--surface-2'), soft = w.color('--accent-soft'), accent = w.color('--accent');
      var s = Math.min(1.25, W / 420), ox = (W - 420 * s) / 2;
      ctx.save(); ctx.translate(ox, 0); ctx.scale(s, s);
      var mode = selMode.value, ORANGE = [226, 128, 28], GREEN = [58, 138, 78];
      var prog = 0, colour = null;
      if (run && run.o) { prog = run.o.reacts ? 1 - run.o.a : 0; colour = !run.p.oxidant ? null : mix(ORANGE, GREEN, prog); }
      else if (selOx.value === 'dich') colour = ORANGE;
      ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.strokeStyle = ink; ctx.fillStyle = surf;
      function flask(cx, cy, r, neckTop, level) {
        ctx.beginPath(); ctx.arc(cx, cy, r, -Math.PI / 2 + 0.42, -Math.PI / 2 - 0.42 + Math.PI * 2, false);
        var nx = 9;
        ctx.lineTo(cx + nx, neckTop); ctx.lineTo(cx - nx, neckTop); ctx.closePath();
        ctx.save(); ctx.clip();
        ctx.fillStyle = colour ? rgba(colour, 0.78) : soft; ctx.fillRect(cx - r, cy - r * level + r * 0.1, 2 * r, r * 2);
        ctx.restore();
        ctx.beginPath(); ctx.arc(cx, cy, r, -Math.PI / 2 + 0.42, -Math.PI / 2 - 0.42 + Math.PI * 2, false);
        ctx.lineTo(cx + nx, neckTop); ctx.moveTo(cx - nx, neckTop); ctx.lineTo(cx - Math.sin(0.42) * r, cy - Math.cos(0.42) * r); ctx.stroke();
        if (selGran.value === 'yes') { ctx.fillStyle = ink2; [-10, -2, 8, 14, 1].forEach(function (dx, i) { ctx.beginPath(); ctx.arc(cx + dx, cy + r - 6 - (i % 2) * 4, 1.6, 0, 6.3); ctx.fill(); }); }
      }
      function heater(cx, cy, r) {
        if (selHeat.value === 'bath') {
          ctx.fillStyle = soft; ctx.strokeStyle = ink; ctx.lineWidth = 1.5;
          ctx.fillRect(cx - r - 12, cy - 8, 2 * r + 24, r + 30); ctx.strokeRect(cx - r - 12, cy - 8, 2 * r + 24, r + 30);
          ctx.fillStyle = ink3; ctx.font = F.body(11); ctx.textAlign = 'center'; ctx.fillText(t('water bath'), cx, cy + r + 36);
        } else if (selHeat.value === 'flame') {
          ctx.fillStyle = surf2; ctx.strokeStyle = ink; ctx.lineWidth = 1.5; ctx.fillRect(cx - 14, cy + r + 8, 28, 20); ctx.strokeRect(cx - 14, cy + r + 8, 28, 20);
          ctx.beginPath(); ctx.moveTo(cx, cy + r + 8); ctx.quadraticCurveTo(cx + 9, cy + r - 4, cx, cy + r - 14); ctx.quadraticCurveTo(cx - 9, cy + r - 4, cx, cy + r + 8); ctx.stroke();
          ctx.fillStyle = ink3; ctx.font = F.body(11); ctx.textAlign = 'center'; ctx.fillText(t('Bunsen flame'), cx, cy + r + 42);
        } else {
          ctx.fillStyle = surf2; ctx.strokeStyle = ink; ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.arc(cx, cy, r + 8, 0.35, Math.PI - 0.35); ctx.lineTo(cx - r + 4, cy + r + 16); ctx.lineTo(cx + r - 4, cy + r + 16); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillStyle = ink3; ctx.font = F.body(11); ctx.textAlign = 'center'; ctx.fillText(t('heating mantle'), cx, cy + r + 32);
        }
      }
      function tube(x1, y1, x2, y2, wd, fill) {         // a straight glass tube drawn as a rotated rectangle
        var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy);
        ctx.save(); ctx.translate(x1, y1); ctx.rotate(Math.atan2(dy, dx));
        ctx.fillStyle = fill || surf; ctx.fillRect(0, -wd / 2, L, wd); ctx.strokeRect(0, -wd / 2, L, wd); ctx.restore();
      }
      function label(txt, x, y, al) { ctx.fillStyle = ink2; ctx.font = F.body(11); ctx.textAlign = al || 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillText(txt, x, y); }
      function arrow(x1, y1, x2, y2) {
        ctx.strokeStyle = accent; ctx.fillStyle = accent; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        var a = Math.atan2(y2 - y1, x2 - x1); ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - 7 * Math.cos(a - 0.4), y2 - 7 * Math.sin(a - 0.4)); ctx.lineTo(x2 - 7 * Math.cos(a + 0.4), y2 - 7 * Math.sin(a + 0.4)); ctx.closePath(); ctx.fill(); ctx.strokeStyle = ink; ctx.lineWidth = 2;
      }
      if (mode === 'reflux') {
        var cx = 180, cy = 168, r = 38;
        heater(cx, cy, r);
        ctx.strokeStyle = ink; ctx.lineWidth = 2; flask(cx, cy, r, 100, 0.62);
        tube(cx, 104, cx, 14, 26, surf2);                       // vertical condenser
        ctx.strokeStyle = ink; ctx.strokeRect(cx - 13, 14, 26, 90); ctx.fillStyle = soft; ctx.fillRect(cx - 9, 22, 18, 74);
        arrow(cx + 40, 96, cx + 18, 96); arrow(cx + 18, 24, cx + 42, 24);
        label(t('cold water in'), cx + 44, 99); label(t('water out'), cx + 46, 27);
        label(t('vertical condenser'), cx + 20, 60); label(t('open at the top'), cx - 22, 10, 'right');
        label(t('flask, mixture and boiling granules'), 8, 240);
      } else {
        var fx = 88, fy = 176, fr = 36;
        heater(fx, fy, fr);
        ctx.strokeStyle = ink; ctx.lineWidth = 2; flask(fx, fy, fr, 112, 0.6);
        ctx.strokeStyle = ink; tube(fx, 112, fx, 70, 18, surf);       // neck to the still head
        tube(fx, 70, 222, 100, 16, surf2);                              // sloping condenser
        ctx.strokeStyle = ink; ctx.beginPath(); ctx.moveTo(fx - 22, 66); ctx.lineTo(fx + 22, 66); ctx.stroke();
        var hx = fx + 4, th = run && run.pts ? run.pts[run.pts.length - 1][1] : null;                     // thermometer
        ctx.fillStyle = surf; ctx.strokeRect(hx - 3, 18, 6, 70); ctx.fillRect(hx - 2.5, 18.5, 5, 69);
        ctx.fillStyle = accent; ctx.fillRect(hx - 1.5, 88 - 70 * Math.min(1, ((th == null ? 22 : th) / 110)), 3, 70 * Math.min(1, ((th == null ? 22 : th) / 110)));
        label(t('thermometer'), hx + 10, 24); label(t('still head'), 8, 62);
        label(t('condenser'), 150, 62); label(t('water in'), 190, 138);
        arrow(204, 124, 196, 108);
        // receiver in an ice bath
        ctx.strokeStyle = ink; ctx.lineWidth = 2; ctx.fillStyle = soft; ctx.fillRect(244, 170, 90, 52); ctx.strokeRect(244, 170, 90, 52);
        ctx.fillStyle = surf; ctx.strokeStyle = ink; ctx.beginPath(); ctx.moveTo(262, 140); ctx.lineTo(262, 158); ctx.lineTo(250, 196); ctx.lineTo(328, 196); ctx.lineTo(316, 158); ctx.lineTo(316, 140); ctx.stroke();
        if (run && run.o && run.o.dB > 0.01) { ctx.fillStyle = rgba([150, 190, 215], 0.7); ctx.fillRect(252, 190 - 12 * Math.min(1, run.o.dB + 0.3), 70, 12 * Math.min(1, run.o.dB + 0.3) + 4); }
        ctx.strokeStyle = ink; ctx.beginPath(); ctx.moveTo(222, 100); ctx.lineTo(290, 140); ctx.stroke();
        label(t('receiver in ice'), 289, 238, 'center');
      }
      ctx.restore();
    });

    newRun();
    w.onCleanup(function () { if (chart) chart.destroy(); });
  });

  /* =========================================================================
     2. The bromine water test
     ========================================================================= */
  var SAMP = {
    hexane:      { name: 'Hexane (alkane)',        f: 'C6H14',   alkene: false },
    cyclohexane: { name: 'Cyclohexane (alkane)',   f: 'C6H12',   alkene: false },
    hexene:      { name: 'Hex-1-ene (alkene)',     f: 'CH2=CH(CH2)3CH3', alkene: true, prod: '1,2-dibromohexane', pf: 'CH2BrCHBr(CH2)3CH3' },
    cyclohexene: { name: 'Cyclohexene (alkene)',   f: 'C6H10',   alkene: true, prod: '1,2-dibromocyclohexane', pf: 'C6H10Br2' }
  };
  var BRW = [236, 160, 40];           // bromine water, orange
  var BRO = [214, 112, 28];           // bromine dissolved in the organic layer, deeper orange-brown
  var BRP = [250, 226, 150];          // pale yellow

  function bromineTest(key, light, shake, minutes) {
    var S = SAMP[key], top, bot, fumes = false;
    // top = organic layer (less dense than water), bot = aqueous layer
    if (!shake) {
      top = { c: null, w: 'colourless' };
      bot = { c: BRW, w: 'orange' };
      if (S.alkene && minutes >= 15) bot = { c: mix(BRW, BRP, 0.4), w: 'orange, a little paler at the boundary' };
    } else if (S.alkene) {
      top = { c: null, w: 'colourless' }; bot = { c: null, w: 'colourless' };
    } else {
      top = { c: BRO, w: 'orange-brown' }; bot = { c: BRP, w: 'pale yellow' };
      if (light === 'uv' && minutes >= 15) { top = { c: BRP, w: 'pale yellow' }; bot = { c: null, w: 'colourless' }; fumes = true; }
    }
    return { top: top, bot: bot, fumes: fumes, S: S };
  }

  S1.widgets.register('lab-organic.bromine', function (w) {
    var F = fonts(w);
    var keys = ['hexane', 'cyclohexane', 'hexene', 'cyclohexene'];
    var unknown = null;
    var selS = w.select({ label: t('Sample (2 cm³)'), value: 'hexene', onChange: reset, options: keys.map(function (k) { return { value: k, label: t(SAMP[k].name) }; }).concat([{ value: 'unk', label: t('Unknown X (random)') }]) });
    var selL = w.select({ label: t('Light'), value: 'dark', onChange: reset, options: [
      { value: 'dark', label: t('In the dark (tube in a cupboard)') }, { value: 'uv', label: t('In strong light (sunlight or UV lamp)') }] });
    var selSh = w.select({ label: t('Mixing'), value: 'shake', onChange: reset, options: [
      { value: 'shake', label: t('Stopper, then shake well') }, { value: 'still', label: t('Do not shake') }] });
    var selT = w.select({ label: t('Observe after'), value: '1', onChange: reset, options: [{ value: '1', label: t('1 min') }, { value: '15', label: t('15 min') }] });
    w.button(t('Add 2 cm³ of bromine water and test'), go, { primary: true });
    w.button(t('New unknown'), function () { unknown = keys[Math.floor(Math.random() * 4)]; log = []; reset(); drawLog(); });
    var ans = w.select({ label: t('Is X an alkene or an alkane?'), value: '', onChange: function () {}, options: [
      { value: '', label: t('Choose…') }, { value: 'alkene', label: t('Alkene (unsaturated)') }, { value: 'alkane', label: t('Alkane (saturated)') }] });
    w.button(t('Check my decision'), decide);
    var setTop = w.readoutItem(t('Upper layer (organic)'), { text: true });
    var setBot = w.readoutItem(t('Lower layer (aqueous)'), { text: true });
    var setFum = w.readoutItem(t('Fumes'), { text: true });
    var cv = w.canvas({ height: 200, label: t('A test tube with two liquid layers: the organic liquid above and the bromine water below. The colour of each layer is named in the readout below.') });
    var msg = msgBox(w.stage);
    var logBox = table(w.stage);
    var log = [], res = null;
    unknown = keys[Math.floor(Math.random() * 4)];

    function cur() { return selS.value === 'unk' ? unknown : selS.value; }
    function reset() { res = null; msg.hide(); setTop('–'); setBot('–'); setFum('–'); cv.draw(); }
    function go() {
      var k = cur(), r = bromineTest(k, selL.value, selSh.value === 'shake', Number(selT.value));
      res = r; msg.hide();
      setTop(t(r.top.w)); setBot(t(r.bot.w)); setFum(r.fumes ? t('misty (steamy) fumes when the stopper is removed') : t('none'));
      var nm = selS.value === 'unk' ? t('Unknown X') : t(SAMP[k].name.split(' (')[0]);
      log.push([nm, selL.value === 'uv' ? t('strong light') : t('dark'), selSh.value === 'shake' ? t('shaken') : t('not shaken'), selT.value, t(r.top.w), t(r.bot.w), r.fumes ? t('yes') : t('no')]);
      if (log.length > 10) log.shift();
      drawLog(); cv.draw();
    }
    function decide() {
      if (selS.value !== 'unk') { msg.show('note', '<p>' + t('Choose “Unknown X” as the sample to use this check.') + '</p>'); return; }
      if (!ans.value) { msg.show('note', '<p>' + t('Choose an answer first.') + '</p>'); return; }
      var S = SAMP[unknown], ok = (ans.value === 'alkene') === S.alkene;
      var h = '<p><strong>' + (ok ? t('Correct.') : t('Not quite.')) + '</strong> ' + t('X was {n}.', { n: t(S.name) }) + '</p>';
      if (S.alkene) h += '<div class="worked__math">' + f(S.f + ' + Br2 -> ' + S.pf) + '</div><p class="small muted">' + t('The product is {p}. Bromine is used up as it adds across the C=C bond, so the orange colour goes.', { p: t(S.prod) }) + '</p>';
      else h += '<p class="small muted">' + t('An alkane has no C=C bond. In the dark nothing happens: the bromine just dissolves in the organic layer. In strong light a slow radical substitution can occur, which makes {hbr} (misty fumes), so the colour fades slowly.', { hbr: f('HBr') }) + '</p>';
      msg.show(ok ? 'ok' : 'bad', h);
    }
    function drawLog() {
      logBox.innerHTML = tableHtml(t('Your tests so far'), [t('Sample'), t('Light'), t('Mixing'), t('Time / min'), t('Upper layer'), t('Lower layer'), t('Fumes')], log, true);
    }

    cv.draw(function (ctx, W, H) {
      var ink = w.color('--ink'), ink2 = w.color('--ink-2'), surf = w.color('--surface');
      var cx = Math.min(W * 0.32, 130), top = 22, bot = H - 22, tw = 48, tx = cx - tw / 2;
      var r = res || { top: { c: null }, bot: { c: BRW } };
      var yMid = top + (bot - top) * 0.28 + 20, yUp = top + 20;
      ctx.save(); ctx.beginPath(); ctx.rect(tx, top, tw, bot - top - tw / 2); ctx.arc(cx, bot - tw / 2, tw / 2, 0, Math.PI); ctx.clip();
      ctx.fillStyle = surf; ctx.fillRect(tx, top, tw, bot - top + 4);
      if (!res) { ctx.fillStyle = rgba(BRW, 0.85); ctx.fillRect(tx, yMid + 30, tw, bot - yMid); }
      else {
        if (r.top.c) { ctx.fillStyle = rgba(r.top.c, 0.85); ctx.fillRect(tx, yUp + 20, tw, yMid - yUp + 10); }
        if (r.bot.c) { ctx.fillStyle = rgba(r.bot.c, 0.85); ctx.fillRect(tx, yMid + 30, tw, bot - yMid); }
      }
      ctx.restore();
      ctx.strokeStyle = ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(tx, top); ctx.lineTo(tx, bot - tw / 2); ctx.arc(cx, bot - tw / 2, tw / 2, Math.PI, 0, true); ctx.lineTo(tx + tw, top); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(tx, yMid + 30); ctx.lineTo(tx + tw, yMid + 30); ctx.strokeStyle = w.color('--line-strong'); ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = ink2; ctx.font = F.body(12); ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      var lx = tx + tw + 14, a1 = res ? t(r.top.w) : t('organic sample (colourless)'), a2 = res ? t(r.bot.w) : t('bromine water (orange)');
      ctx.fillText(t('upper layer: {w}', { w: a1 }), lx, yUp + 36);
      ctx.fillText(t('lower layer: {w}', { w: a2 }), lx, yMid + 70);
      ctx.fillStyle = w.color('--ink-3'); ctx.fillText(t('The organic liquid floats on the water.'), lx, bot - 6);
    });
    reset(); drawLog();
  });

  /* =========================================================================
     3. Esterification, work-up and percentage yield
     ========================================================================= */
  var K_EQ = 4, RHO_E = 0.789, RHO_A = 1.05, MR = { eth: 46.07, acid: 60.05, ester: 88.11, water: 18.02 };
  var CAT = { none: { h: 0, tau: 4000, k: K_EQ }, few: { h: 0.011, tau: 14, k: K_EQ }, large: { h: 0.074, tau: 7, k: 4.8, sel: 0.9 } };

  function esterModel(p, R) {
    var nE = p.vE * RHO_E / MR.eth, nA = p.vA * RHO_A / MR.acid, cat = CAT[p.cat], K = cat.k;
    var s = nE + nA, xEq = (K * s - Math.sqrt(K * K * s * s - 4 * (K - 1) * K * nE * nA)) / (2 * (K - 1));
    var tau = cat.tau * R.tau * (p.heat === 'bath' ? 1.3 : 1);
    var x = xEq * (1 - Math.exp(-p.time / tau)) * (cat.sel || 1), openLoss = p.reflux ? 0 : R.open;
    var ester = x * (1 - openLoss), eth = (nE - x) * (1 - openLoss), acid = nA - x, water = x;
    var st = [], g = function (n) { return n * MR.ester; };
    st.push({ k: 'reflux', ester: g(ester) });
    ester *= 1 - R.handle; var effer = [], i, a, take;
    var multi = p.washes > 0, hAcid = acid + cat.h;
    for (i = 0; i < p.washes; i++) {
      ester *= 1 - R.wl[i]; eth *= 1 - R.we;
      take = Math.min(hAcid, 0.022 * R.bic); hAcid -= take; effer.push(take / (0.022 * R.bic));
    }
    var acidOrg = multi ? Math.min(acid, Math.max(0, hAcid)) * 0.4 : acid;
    var waterG = multi ? 0.033 * g(ester) : water * MR.water;
    st.push({ k: 'wash', ester: g(ester) });
    if (p.dry) {
      ester *= 1 - R.dry; eth *= 0.92;
      waterG = multi ? 0.003 * g(ester) : 0.3 * water * MR.water;
    }
    st.push({ k: 'dry', ester: g(ester) });
    var mAcidG = acidOrg * MR.acid, mEthG = eth * MR.eth;
    if (p.distil === 'cut') { ester *= 1 - R.dist; mEthG *= 0.9; mAcidG *= 0.03; waterG *= 0.9; }
    else if (p.distil === 'all') { ester *= 0.97; mAcidG *= 0.9; }
    st.push({ k: 'dist', ester: g(ester) });
    var mEst = g(ester), mass = mEst + mEthG + mAcidG + waterG;
    var theor = Math.min(nE, nA) * MR.ester;
    return {
      nE: nE, nA: nA, xEq: xEq, x: x, tau: tau, eq: xEq / Math.min(nE, nA), theor: theor, stages: st, effer: effer,
      comp: { ester: mEst, eth: mEthG, acid: mAcidG, water: waterG }, mass: mass, purity: mEst / mass,
      measured: Math.round((mass + R.bal) * 100) / 100, trueYield: mEst / theor * 100, wet: waterG / mass > 0.02, acidic: hAcid > 0.003 && multi || (!multi && acid > 0.003)
    };
  }

  S1.widgets.register('lab-organic.ester', function (w) {
    var F = fonts(w);
    var vE = w.slider({ label: t('Ethanol'), min: 3, max: 10, step: 0.5, value: 5, unit: 'cm³', onInput: stale });
    var vA = w.slider({ label: t('Glacial ethanoic acid'), min: 3, max: 10, step: 0.5, value: 5, unit: 'cm³', onInput: stale });
    var selCat = w.select({ label: t('Concentrated H₂SO₄ catalyst'), value: 'few', onChange: stale, options: [
      { value: 'none', label: t('None') }, { value: 'few', label: t('A few drops (about 0.3 cm³)') }, { value: 'large', label: t('2 cm³ (large amount)') }] });
    var selHeat = w.select({ label: t('Heat source'), value: 'mantle', onChange: stale, options: [
      { value: 'mantle', label: t('Electric heating mantle') }, { value: 'bath', label: t('Hot water bath') }, { value: 'flame', label: t('Bunsen burner flame') }] });
    var selRef = w.select({ label: t('Apparatus'), value: 'reflux', onChange: stale, options: [
      { value: 'reflux', label: t('Reflux with a vertical condenser') }, { value: 'open', label: t('Open flask, no condenser') }] });
    var time = w.slider({ label: t('Time under reflux'), min: 5, max: 60, step: 5, value: 30, unit: 'min', onInput: stale });
    var selW = w.select({ label: t('Washes with saturated NaHCO₃(aq), 20 cm³ each'), value: '3', onChange: stale, options: [
      { value: '0', label: t('No wash') }, { value: '1', label: t('1 wash') }, { value: '2', label: t('2 washes') }, { value: '3', label: t('3 washes') }] });
    var selD = w.select({ label: t('Drying'), value: 'yes', onChange: stale, options: [
      { value: 'yes', label: t('Anhydrous sodium sulfate, then decant') }, { value: 'no', label: t('No drying') }] });
    var selDi = w.select({ label: t('Distillation'), value: 'cut', onChange: stale, options: [
      { value: 'cut', label: t('Simple distillation, collect 74–80 °C') }, { value: 'all', label: t('Simple distillation, collect everything') }, { value: 'none', label: t('No distillation') }] });
    w.button(t('Make and purify the ester'), go, { primary: true });
    w.button(t('New run'), function () { newRun(); });
    var chk = checkRow(w, t('Your percentage yield (from the mass of product)'), '%', checkYield);
    var setM = w.readoutItem(t('Mass of product'));
    var setTh = w.readoutItem(t('Theoretical yield'));
    var msg = msgBox(w.stage);
    var chartBox = el('div', { class: 'org-chart' }); w.stage.appendChild(chartBox);
    var dataBox = table(w.stage), stBox = table(w.stage), obsBox = table(w.stage);
    var R, res = null, chart = null, last = null;

    function newRun() {
      R = { tau: rand(0.85, 1.15), handle: rand(0.01, 0.03), wl: [rand(0.035, 0.065), rand(0.035, 0.065), rand(0.035, 0.065)], we: rand(0.7, 0.85), bic: rand(0.9, 1.1),
        dry: rand(0.01, 0.03), dist: rand(0.04, 0.09), open: rand(0.3, 0.5), bal: gauss() * 0.004, boil: gauss() * 0.2 };
      stale(); chk.fb.innerHTML = ''; chk.input.value = '';
    }
    function stale() {
      res = null; msg.hide(); setM('–'); setTh('–'); chartBox.innerHTML = ''; chart = null;
      dataBox.innerHTML = tableHtml(t('Measurements made so far'), [t('Quantity'), t('Value')], [
        [t('Ethanol, volume'), t('{v} cm³', { v: Number(vE.value).toFixed(1) })], [t('Glacial ethanoic acid, volume'), t('{v} cm³', { v: Number(vA.value).toFixed(1) })],
        [t('Densities (textbook values)'), t('ethanol 0.789 g cm⁻³; ethanoic acid 1.05 g cm⁻³')],
        [t('Molar masses'), t('ethanol {a}; ethanoic acid {b}; ethyl ethanoate {c} g mol⁻¹', { a: MR.eth.toFixed(2), b: MR.acid.toFixed(2), c: MR.ester.toFixed(2) })]], true);
      stBox.innerHTML = ''; obsBox.innerHTML = '';
    }
    function go() {
      if (!R) newRun();
      msg.hide();
      if (selHeat.value === 'flame') {
        res = null; stBox.innerHTML = ''; obsBox.innerHTML = ''; chartBox.innerHTML = ''; chart = null;
        msg.show('bad', '<p><strong>' + t('Stopped by the teacher.') + '</strong> ' + t('Ethanol and ethyl ethanoate vapours are highly flammable and ethanoic acid vapour is corrosive. Heat with an electric mantle or a hot water bath, with a condenser, and with no naked flames.') + '</p>');
        return;
      }
      var p = { vE: Number(vE.value), vA: Number(vA.value), cat: selCat.value, heat: selHeat.value, reflux: selRef.value === 'reflux', time: time.value, washes: Number(selW.value), dry: selD.value === 'yes', distil: selDi.value };
      res = esterModel(p, R); last = p;
      setM(t('{m} g', { m: res.measured.toFixed(2) })); setTh(t('{m} g', { m: res.theor.toFixed(2) }));
      var C = res.comp, eff = res.effer.map(function (e) { return e > 0.6 ? t('vigorous fizzing (CO₂)') : e > 0.15 ? t('weak fizzing (CO₂)') : t('no more fizzing'); });
      var rows = [
        [t('Crude product after reflux'), res.stages[0].ester.toFixed(2), selCat.value === 'large' ? t('mixture has darkened; it smells of vinegar and a sweet ester') : t('colourless mixture, vinegar smell and a sweet ester smell')],
        [t('After the washes'), res.stages[1].ester.toFixed(2), p.washes === 0 ? t('no washing: one mixed liquid, no separate layers') : t('two layers: the ester floats on the aqueous layer; {e}', { e: eff.join(', ') })],
        [t('After drying'), res.stages[2].ester.toFixed(2), p.dry ? t('liquid clears once it is dry') : (res.wet ? t('liquid is cloudy: water is present') : t('liquid looks clear'))],
        [t('After distillation'), res.stages[3].ester.toFixed(2), p.distil === 'none' ? t('not distilled') : t('collected as the fraction boiling near the boiling point of the ester')]
      ];
      stBox.innerHTML = tableHtml(t('Mass of ethyl ethanoate in the product at each stage (hidden from you in a real lab)'), [t('Stage'), t('Ester / g'), t('What you see')], rows, true);
      // product observations
      var smell = C.acid / res.mass > 0.01 ? t('sweet and fruity, but with a sharp vinegar smell') : t('sweet and fruity, like nail-varnish remover or pear drops');
      var br = p.distil === 'none' ? t('not measured') : res.wet ? t('starts near 71 °C, then rises (cloudy first drops)') : (function () {
        var lo = 77 - Math.min(5, 0.5 + 14 * (1 - res.purity)) + R.boil, hi = 78 + R.boil * 0.3 + (res.purity < 0.9 ? 1 : 0);
        return t('{a} to {b} °C', { a: (Math.round(lo * 2) / 2).toFixed(1), b: (Math.round(hi * 2) / 2).toFixed(1) });
      })();
      var ph = res.acidic ? t('moist pH paper turns orange or red (acidic)') : t('moist pH paper stays green or yellow-green (neutral)');
      obsBox.innerHTML = tableHtml(t('Observations on the product'), [t('Test'), t('Result')], [
        [t('Balance reading (±0.01 g)'), t('{m} g', { m: res.measured.toFixed(2) })], [t('Appearance'), res.wet ? t('cloudy, colourless') : t('clear, colourless liquid')], [t('Smell (wafted)'), smell], [t('Boiling range'), br], [t('Moist pH paper'), ph]], true);
      plot(res);
    }
    function plot(r) {
      if (!S1.chart) return;
      var cats = [t('Theory'), t('Reflux'), t('Washed'), t('Dried'), t('Distilled')];
      var vals = [r.theor, r.stages[0].ester, r.stages[1].ester, r.stages[2].ester, r.stages[3].ester];
      var spec = { label: t('Bar chart of the mass of ethyl ethanoate: the theoretical yield and what is left after reflux, the washes, drying and distillation'), height: 240,
        categories: cats, x: { label: t('Stage') }, y: { label: t('Mass of ethyl ethanoate / g'), min: 0, max: Math.ceil(r.theor), step: Math.max(1, Math.round(r.theor / 5)) },
        series: [{ type: 'bar', data: vals.map(function (v, i) { return [i, Math.round(v * 100) / 100]; }), labels: true, name: t('ester') }] };
      if (chart) chart.update(spec); else chart = S1.chart.plot(chartBox, spec);
    }
    function checkYield(val, fb) {
      if (!res) { fb.innerHTML = t('Make the ester first, then work out the yield from the mass on the balance.'); return; }
      var ans = res.measured / res.theor * 100, r = chem.checkNumeric(val, { answer: ans, tolerance: '2%', sigfigs: [2, 3] });
      if (r.status === 'correct') fb.innerHTML = t('Correct: {y} %. Work: theoretical yield = {th} g, so % yield = {m} ÷ {th} × 100.', { y: ans.toFixed(1), th: res.theor.toFixed(2), m: res.measured.toFixed(2) }) + (res.purity < 0.97 ? ' ' + t('But only {p} % of your product is ester, so the true yield is lower ({ty} %).', { p: (res.purity * 100).toFixed(0), ty: res.trueYield.toFixed(1) }) : ' ' + t('The product is {p} % ester.', { p: (res.purity * 100).toFixed(0) }));
      else if (r.status === 'sigfig') fb.innerHTML = t('Right value. Give it to 2 or 3 significant figures.');
      else if (r.status === 'invalid') fb.innerHTML = t('Type a number, such as 45.');
      else fb.innerHTML = t('Not yet. First find the limiting reagent: n = volume × density ÷ M for each, then theoretical mass = n(limiting) × 88.11. Then % yield = actual ÷ theoretical × 100.');
    }
    newRun();
    w.onCleanup(function () { if (chart) chart.destroy(); });
  });

  /* test hooks for the headless checks in the scratchpad */
  S1.labOrganic = { oxidation: oxidation, bromineTest: bromineTest, esterModel: esterModel, ALC: ALC };
})();
