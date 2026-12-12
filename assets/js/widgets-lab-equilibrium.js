/* ==========================================================================
   Widgets for Lab 14 — Le Chatelier's principle and the equilibrium constant (Reactivity 2.3).
   lab-equilibrium.rig     Disturb an equilibrium mixture (Fe3+/SCN- or Co(H2O)6 2+/Cl-): add a reactant,
                           remove one by precipitation, dilute, heat or cool. Shows three tubes (before, just
                           after the change, new equilibrium), the colour in words, the direction of the shift,
                           K, a log of every step and a concentration-time graph (S1.chart). HL: Q against K.
   lab-equilibrium.colorimetry   (HL) Calibration with a large excess of Fe3+, then five equilibrium mixtures,
                           absorbance from a simulated colorimeter, an ICE table and K_c for each tube.
   lab-equilibrium.qk      (HL) Small Q-against-K calculator for the Fe3+/SCN- system.

   Model. Every state is a set of amounts (mol) in a volume V. After each change the mixture is re-equilibrated by
   solving the equilibrium law exactly (bisection). Totals are conserved except where a precipitate takes a species
   away (AgSCN, AgCl, Fe(OH)3 are treated as removing the ion completely). K depends on temperature through the
   van 't Hoff relation, K(T) = K(298) exp[-(dH/R)(1/T - 1/298)], with ILLUSTRATIVE enthalpy changes
   (Fe system -20 kJ mol-1, Co system +50 kJ mol-1): they reproduce the observed directions and sizes of the shifts, they
   are not data-booklet values. K(298) for the iron system is about 1.4 x 10^2 (textbook value; real values depend on the
   acid and the ionic strength). The K for the cobalt system is a model value chosen to give a half-pink,
   half-blue start; the real value depends on the solvent. Pure water is left out of K and Q.

   Colour. Solution colours are NOT drawn from CSS tokens: a token palette has no way to say "the colour of 5 x 10^-4
   mol dm-3 [Fe(SCN)]2+". As in the flame-test and periodicity labs, the colour is computed in JS from the
   species' concentrations: transmitted = 255 x 10^(-A) for each of R, G, B, with made-up (effective) molar
   absorptivities per channel that give the familiar hues. All outlines, text and the background still use
   tokens, and the colour is always repeated in words, so no meaning depends on colour alone.

   Colorimeter. Absorbance A = (e x [Fe(SCN)2+] + e_bg x [Fe3+]) x 1.00 cm - blank + noise (sd 0.002), read to
   0.001 (stated +-0.005). e(Fe(SCN)2+) at the blue filter (447 nm) is 4.7 x 10^3 dm3 mol-1 cm-1 (a textbook-level value;
   a model value at the other filters). Fe3+ itself absorbs a little (e_bg), so the blank matters.
   Every visible string goes through t().
   ========================================================================== */
(function () {
  'use strict';
  var S1 = window.S1, chem = S1.chem, el = S1.util.el;
  var t = S1.t || function (s, v) { return v ? s.replace(/\{(\w+)\}/g, function (_, k) { return v[k]; }) : s; };
  var MINUS = '−', R_GAS = 8.31;
  var K_LIT = 140;                                     // textbook value of K_c for Fe3+ + SCN-, about 25 C

  function rand(a, b) { return a + Math.random() * (b - a); }
  function gauss() { var u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  function font(w, px, bold, mono) { return (bold ? '700 ' : '') + px + 'px ' + (w.color(mono ? '--font-mono' : '--font-body') || 'sans-serif'); }
  function sg(x) { return String(x).replace('-', MINUS); }
  function strip(html) { var d = document.createElement('div'); d.innerHTML = html; return (d.textContent || '').replace(/\s+/g, ' ').trim(); }

  var FE = 'Fe<sup>3+</sup>', SCN = 'SCN<sup>−</sup>', FESCN = '[Fe(SCN)]<sup>2+</sup>';
  var COAQ = '[Co(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup>', COCL = '[CoCl<sub>4</sub>]<sup>2−</sup>', CL = 'Cl<sup>−</sup>';

  /* ---------- the equilibrium solvers ------------------------------------ */
  /* Fe3+ + SCN- <=> [Fe(SCN)]2+ : concentrations in mol dm-3; returns [FeSCN2+] */
  function solveFe(Ft, St, K) {
    var lo = 0, hi = Math.min(Ft, St), x, f, i;
    for (i = 0; i < 90; i++) { x = (lo + hi) / 2; f = x - K * (Ft - x) * (St - x); if (f > 0) hi = x; else lo = x; }
    return (lo + hi) / 2;
  }
  /* [Co(H2O)6]2+ + 4Cl- <=> [CoCl4]2- + 6H2O : returns [CoCl4 2-] */
  function solveCo(Ct, Clt, K) {
    var lo = 0, hi = Math.min(Ct, Clt / 4), y, f, i;
    for (i = 0; i < 90; i++) { y = (lo + hi) / 2; f = y - K * (Ct - y) * Math.pow(Clt - 4 * y, 4); if (f > 0) hi = y; else lo = y; }
    return (lo + hi) / 2;
  }
  function kAt(K25, dH, TC) { return K25 * Math.exp(-(dH / R_GAS) * (1 / (TC + 273.15) - 1 / 298.15)); }

  /* Systems. State: {V (dm3), s: amounts in mol, T (deg C)}. s.a = reactant 1, s.b = reactant 2, s.c = complex/product. */
  function systems() {
    var fe = {
      id: 'fe', K25: K_LIT * rand(0.95, 1.05), dH: -20000, scale: 1e-4, unit: t('10⁻⁴ mol dm⁻³'),
      start: null,
      eq: function (st, K) { var V = st.V, c = solveFe((st.s.a + st.s.c) / V, (st.s.b + st.s.c) / V, K) * V; return { a: st.s.a + st.s.c - c, b: st.s.b + st.s.c - c, c: c }; },
      Q: function (st) { var V = st.V; return (st.s.c / V) / ((st.s.a / V) * (st.s.b / V)); },
      eps: { a: [1, 4, 15], c: [150, 1500, 2500] },
      names: { prod: FESCN, r1: FE, r2: SCN },
      eqn: 'Fe<sup>3+</sup>(aq) + SCN<sup>−</sup>(aq) ⇌ [Fe(SCN)]<sup>2+</sup>(aq)',
      plot: { y1: 'c', y2: 'b', n1: t('[Fe(SCN)²⁺]'), n2: t('[SCN⁻]') }
    };
    var co = {
      id: 'co', K25: 0.0625 * rand(0.95, 1.05), dH: 50000, scale: 1e-3, unit: t('10⁻³ mol dm⁻³'),
      start: null,
      eq: function (st, K) { var V = st.V, Ct = (st.s.a + st.s.c) / V, Clt = (st.s.b + 4 * st.s.c) / V, y = solveCo(Ct, Clt, K) * V; return { a: st.s.a + st.s.c - y, b: st.s.b + 4 * st.s.c - 4 * y, c: y }; },
      Q: function (st) { var V = st.V; return (st.s.c / V) / ((st.s.a / V) * Math.pow(st.s.b / V, 4)); },
      eps: { a: [2, 12, 6], c: [30, 16, 1] },
      names: { prod: COCL, r1: COAQ, r2: CL },
      eqn: '[Co(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup>(aq) + 4Cl<sup>−</sup>(aq) ⇌ [CoCl<sub>4</sub>]<sup>2−</sup>(aq) + 6H<sub>2</sub>O(l)',
      plot: { y1: 'c', y2: 'a', n1: t('[CoCl₄²⁻]'), n2: t('[Co(H₂O)₆²⁺]') }
    };
    /* the start mixtures are at equilibrium: the amounts come from the solver */
    co.start = function () {
      var V = 0.010, K = co.K25, Ct = 0.0200, Clt = 2.0, y = solveCo(Ct, Clt, K);
      return { V: V, s: { a: (Ct - y) * V, b: (Clt - 4 * y) * V, c: y * V }, T: 25 };
    };
    fe.start = function () {
      var V = 0.010, K = fe.K25, Ft = 0.0100, St = 0.00100, x = solveFe(Ft, St, K);
      return { V: V, s: { a: (Ft - x) * V, b: (St - x) * V, c: x * V }, T: 25 };
    };
    return { fe: fe, co: co };
  }

  /* Colour of a solution from its composition (see the header comment). */
  function colourRGB(sys, st) {
    var ch = [0, 0, 0], k, i, rgb = [];
    for (k in sys.eps) for (i = 0; i < 3; i++) ch[i] += sys.eps[k][i] * (st.s[k] / st.V);
    for (i = 0; i < 3; i++) rgb.push(Math.round(255 * Math.pow(10, -ch[i])));
    return rgb;
  }
  function colourWords(sys, st) {
    var c = st.s.c / st.V;
    if (sys.id === 'fe') {
      if (c < 2e-5) return t('very pale yellow');
      if (c < 1e-4) return t('pale orange');
      if (c < 3e-4) return t('orange-red');
      if (c < 6e-4) return t('red');
      if (c < 9e-4) return t('deep red');
      return t('very deep red (blood-red)');
    }
    var f = st.s.c / (st.s.a + st.s.c);
    if (f < 0.15) return t('pink');
    if (f < 0.4) return t('pink-violet');
    if (f < 0.6) return t('violet');
    if (f < 0.85) return t('blue-violet');
    return t('blue');
  }
  function rgbCss(c, a) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + (a == null ? 1 : a) + ')'; }

  /* =========================================================================
     Rig: disturb an equilibrium
     ========================================================================= */
  S1.widgets.register('lab-equilibrium.rig', function (w) {
    var SYS = systems();
    var sysId = w.options.system && SYS[w.options.system] ? w.options.system : 'fe';
    var run, hist = [], ppt = null, pptPrev = null, tl = null, chart = null, last = null;

    function disturbances(id) {
      if (id === 'fe') return [
        { v: 'addFe', label: t('Add Fe³⁺: iron(III) nitrate solution, 0.100 mol dm⁻³'), conc: 0.100 },
        { v: 'addSCN', label: t('Add SCN⁻: potassium thiocyanate solution, 0.0100 mol dm⁻³'), conc: 0.0100 },
        { v: 'addAg', label: t('Add Ag⁺: silver nitrate solution, 0.00500 mol dm⁻³'), conc: 0.00500 },
        { v: 'addOH', label: t('Add OH⁻: sodium hydroxide solution, 0.100 mol dm⁻³'), conc: 0.100 },
        { v: 'water', label: t('Add distilled water (dilute the mixture)'), conc: 0 },
        { v: 'T50', label: t('Warm the tube in a water bath at 50 °C'), temp: 50 },
        { v: 'T75', label: t('Warm the tube in a water bath at 75 °C'), temp: 75 },
        { v: 'T5', label: t('Cool the tube in an ice–water bath at 5 °C'), temp: 5 },
        { v: 'T25', label: t('Return the tube to room temperature (25 °C)'), temp: 25 }
      ];
      return [
        { v: 'addCl', label: t('Add Cl⁻: concentrated hydrochloric acid, 12 mol dm⁻³'), conc: 12 },
        { v: 'addAg', label: t('Add Ag⁺: silver nitrate solution, 2.0 mol dm⁻³'), conc: 2.0 },
        { v: 'water', label: t('Add distilled water (dilute the mixture)'), conc: 0 },
        { v: 'T50', label: t('Warm the tube in a water bath at 50 °C'), temp: 50 },
        { v: 'T80', label: t('Warm the tube in a water bath at 80 °C'), temp: 80 },
        { v: 'T0', label: t('Cool the tube in an ice–water bath at 0 °C'), temp: 0 },
        { v: 'T25', label: t('Return the tube to room temperature (25 °C)'), temp: 25 }
      ];
    }

    var selSys = w.select({ label: t('Equilibrium system'), value: sysId, options: [
      { value: 'fe', label: t('Iron(III) and thiocyanate (red complex)') },
      { value: 'co', label: t('Cobalt(II) and chloride (pink and blue complexes)') }], onChange: function (v) { sysId = v; fillDist(); newTube(); } });
    var selDist = w.select({ label: t('Disturbance'), value: 'addFe', options: [{ value: 'addFe', label: '' }], onChange: function () { } });
    var selAmt = w.select({ label: t('Amount of reagent or water'), value: '1', options: [
      { value: '0.5', label: t('small (0.5 cm³; water 2 cm³)') }, { value: '1', label: t('medium (1.0 cm³; water 4 cm³)') }, { value: '2', label: t('large (2.0 cm³; water 8 cm³)') }] });
    var selPred = w.select({ label: t('Your prediction (optional)'), value: 'none', options: [
      { value: 'none', label: t('no prediction') }, { value: 'right', label: t('shifts to the right') }, { value: 'left', label: t('shifts to the left') }, { value: 'none2', label: t('no shift') }] });
    w.button(t('Apply the change'), function () { apply(); }, { primary: true });
    w.button(t('New tube'), function () { newTube(); });

    function fillDist() {
      var list = disturbances(sysId);
      selDist.setOptions(list.map(function (d) { return { value: d.v, label: d.label }; }), list[0].v);
    }

    var setBefore = w.readoutItem(t('Colour before'), { text: true });
    var setAfter = w.readoutItem(t('Colour at new equilibrium'), { text: true });
    var setShift = w.readoutItem(t('Position of equilibrium'), { text: true });
    var setK = w.readoutItem(t('K'), { text: true });
    var setPred = w.readoutItem(t('Your prediction'), { text: true });

    var cv = w.canvas({ height: function (wd) { return wd < 480 ? 250 : 230; }, label: t('Three test tubes drawn side by side: the mixture before the change, just after the change, and at the new equilibrium. The colour of each solution is also given in words below the tubes.') });
    var why = el('p', { class: 'labw-note' });
    var ahl = el('div', { 'data-level': 'ahl', 'data-no-badge': true }, [el('p', { class: 'labw-note', role: 'status', 'aria-live': 'polite' })]);
    var chartBox = el('div', { class: 'labw-chart' });
    var tableBox = el('div', { class: 'table-scroll labw-log', tabindex: '0' });
    w.stage.appendChild(why); w.stage.appendChild(ahl); w.stage.appendChild(chartBox); w.stage.appendChild(tableBox);
    var ahlP = ahl.firstChild;

    function sys() { return SYS[sysId]; }
    function cloneState(st) { return { V: st.V, s: { a: st.s.a, b: st.s.b, c: st.s.c }, T: st.T }; }

    function newTube() {
      SYS = systems();
      var S = sys();
      run = S.start(); run.K = kAt(S.K25, S.dH, run.T);
      hist = []; ppt = null; pptPrev = null; last = null;
      tl = { t: 10, pts: [[0, run.s.c / run.V], [10, run.s.c / run.V]], pts2: [[0, run.s[S.plot.y2 === 'b' ? 'b' : 'a'] / run.V], [10, run.s[S.plot.y2 === 'b' ? 'b' : 'a'] / run.V]] };
      why.innerHTML = t('Choose a disturbance, say what you expect to happen, then press “Apply the change”. The first tube shows the mixture you start with.');
      ahlP.innerHTML = '';
      setBefore(colourWords(S, run)); setAfter('—'); setShift('—'); setK(t('{K} at {T} °C (model value)', { K: chem.fmt(run.K, 3), T: run.T })); setPred('—');
      table(); plot(); cv.draw();
    }

    function apply() {
      var S = sys(), list = disturbances(sysId), d = list.filter(function (x) { return x.v === selDist.value; })[0] || list[0];
      var m = Number(selAmt.value), prev = cloneState(run), inst = cloneState(run), pre = cloneState(run);
      var vol = d.v === 'water' ? 4 * m : m, dV = vol / 1000, added = d.conc * dV, note = '', removed = 0, deficit;
      pptPrev = ppt;
      if (d.temp == null) { inst.V += dV; pre.V += dV; }
      if (sysId === 'fe') {
        if (d.v === 'addFe') { inst.s.a += added; pre.s.a += added; note = 'fe'; }
        else if (d.v === 'addSCN') { inst.s.b += added; pre.s.b += added; }
        else if (d.v === 'addAg') {
          removed = Math.min(added, inst.s.b); inst.s.b -= removed; pre.s.b -= removed;
          deficit = added - removed;
          if (deficit > 0) { pre.s.c -= deficit; pre.s.a += deficit; if (pre.s.c < 0) pre.s.c = 0; }
          ppt = 'AgSCN';
        } else if (d.v === 'addOH') {
          var nFe = added / 3; removed = Math.min(nFe, inst.s.a); inst.s.a -= removed; pre.s.a -= removed;
          deficit = nFe - removed;
          if (deficit > 0) { pre.s.c -= deficit; pre.s.b += deficit; if (pre.s.c < 0) pre.s.c = 0; }
          ppt = 'Fe(OH)3';
        }
      } else {
        if (d.v === 'addCl') { inst.s.b += added; pre.s.b += added; }
        else if (d.v === 'addAg') {
          removed = Math.min(added, inst.s.b); inst.s.b -= removed; pre.s.b -= removed;
          deficit = added - removed;
          if (deficit > 0) { pre.s.c -= deficit / 4; pre.s.a += deficit / 4; if (pre.s.c < 0) pre.s.c = 0; }
          ppt = 'AgCl';
        }
      }
      if (d.temp != null) { inst.T = d.temp; pre.T = d.temp; }
      var Kold = run.K, Knew = kAt(S.K25, S.dH, pre.T);
      // keep the floor so Q is finite
      ['a', 'b', 'c'].forEach(function (k) { if (inst.s[k] < 1e-15) inst.s[k] = 1e-15; });
      var after = { V: pre.V, T: pre.T, s: S.eq(pre, Knew) };
      var Qi = S.Q(inst), c0 = inst.s.c / inst.V, c1 = after.s.c / after.V;
      var rel = (c1 - c0) / Math.max(c0, 1e-12);
      var dir = Math.abs(rel) < 0.005 ? 'none' : rel > 0 ? 'right' : 'left';
      var pr = selPred.value === 'none2' ? 'none' : selPred.value;
      var rec = { n: hist.length + 1, label: d.label, vol: vol, d: d, prev: prev, inst: inst, after: after, dir: dir, Kold: Kold, Knew: Knew, Q: Qi, pred: selPred.value === 'none' ? null : pr, T: pre.T, ratio: c1 / Math.max(prev.s.c / prev.V, 1e-12) };
      hist.push(rec); last = rec; run = after; run.K = Knew;
      // concentration-time graph: jump, then an exponential approach (tau is illustrative)
      var t0 = tl.t + 30, tau = sysId === 'fe' ? 3 : 6, y1 = S.plot.y1, y2 = S.plot.y2, i, tt;
      tl.pts.push([t0, prev.s[y1] / prev.V], [t0, inst.s[y1] / inst.V]);
      tl.pts2.push([t0, prev.s[y2] / prev.V], [t0, inst.s[y2] / inst.V]);
      for (i = 1; i <= 8; i++) {
        tt = i * 2.5;
        tl.pts.push([t0 + tt, c1 + (c0 - c1) * Math.exp(-tt / tau)]);
        var u0 = inst.s[y2] / inst.V, u1 = after.s[y2] / after.V;
        tl.pts2.push([t0 + tt, u1 + (u0 - u1) * Math.exp(-tt / tau)]);
      }
      tl.t = t0 + 20;
      // readouts
      var rw = rec.ratio;
      var rel2 = rw < 0.5 ? t('much paler than before') : rw < 0.95 ? t('paler than before') : rw <= 1.05 ? t('about the same as before') : rw <= 1.5 ? t('deeper than before') : t('much deeper than before');
      setBefore(colourWords(S, prev));
      setAfter(t('{w} ({r})', { w: colourWords(S, after), r: rel2 }));
      var dirTxt = dir === 'right' ? t('shifts to the right: more {p}', { p: S.names.prod }) : dir === 'left' ? t('shifts to the left: less {p}', { p: S.names.prod }) : t('no shift');
      setShift(dirTxt);
      setK(Math.abs(Knew / Kold - 1) < 1e-9 ? t('K unchanged: {K} (model value)', { K: chem.fmt(Knew, 3) }) : t('K changed from {a} to {b} (model values)', { a: chem.fmt(Kold, 3), b: chem.fmt(Knew, 3) }));
      setPred(rec.pred == null ? t('none made') : (rec.pred === dir ? t('correct') : t('not correct: the shift is {d}', { d: dir === 'none' ? t('none') : dir === 'right' ? t('to the right') : t('to the left') })));
      why.innerHTML = explain(rec);
      var cmp = Qi < Knew * 0.999 ? '<' : Qi > Knew * 1.001 ? '>' : '=';
      ahlP.innerHTML = t('Q just after the change = {Q}. K = {K}. Q {c} K, so the net reaction goes {d} until Q = K.', {
        Q: Qi > 1e6 ? t('very large (almost no free reactant left)') : chem.fmt(Qi, 3), K: chem.fmt(Knew, 3), c: cmp, d: cmp === '<' ? t('in the forward direction') : cmp === '>' ? t('in the reverse direction') : t('neither way') });
      table(); plot(); cv.draw();
    }

    function explain(r) {
      var S = sys(), d = r.d.v, dirR = r.dir === 'right', h = '';
      var kNote = Math.abs(r.Knew / r.Kold - 1) < 1e-9 ? ' ' + t('The value of K does not change.') : ' ' + t('K changes because the temperature changed.');
      if (sysId === 'fe') {
        if (d === 'addFe') h = t('More Fe³⁺ is added. The system opposes this by using up some of it, so the position shifts to the right and more [Fe(SCN)]²⁺ forms.');
        else if (d === 'addSCN') h = t('More SCN⁻ is added. The system uses up some of it, so the position shifts to the right and more [Fe(SCN)]²⁺ forms.');
        else if (d === 'addAg') h = t('Ag⁺ reacts with SCN⁻ to form a white precipitate of silver thiocyanate, AgSCN. This removes SCN⁻, so the system replaces some of it: the position shifts to the left, some [Fe(SCN)]²⁺ dissociates and the red colour fades.');
        else if (d === 'addOH') h = t('OH⁻ reacts with Fe³⁺ to form a brown precipitate of iron(III) hydroxide, Fe(OH)₃. This removes Fe³⁺, so the position shifts to the left, some [Fe(SCN)]²⁺ dissociates and the red colour fades.');
        else if (d === 'water') h = t('Water lowers every concentration. The side with more dissolved particles is favoured (two particles on the left, one on the right), so the position shifts to the left. The paler colour is partly simple dilution and partly this shift.');
        else if (r.Knew < r.Kold) h = t('The forward reaction is exothermic. Raising the temperature favours the endothermic direction, the reverse reaction, so the position shifts to the left and K decreases. The red colour fades.');
        else h = t('The forward reaction is exothermic. Lowering the temperature favours the exothermic direction, the forward reaction, so the position shifts to the right and K increases. The red colour deepens.');
        if (d === 'T25' && r.Knew === r.Kold) h = t('The tube is already at 25 °C, so nothing changes.');
      } else {
        if (d === 'addCl') h = t('More Cl⁻ is added. The system uses up some of it, so the position shifts to the right and more of the blue [CoCl₄]²⁻ forms.');
        else if (d === 'addAg') h = t('Ag⁺ reacts with Cl⁻ to form a white precipitate of silver chloride, AgCl. This removes Cl⁻, so the position shifts to the left and the solution becomes pinker.');
        else if (d === 'water') h = t('Water lowers every concentration. The left side has five dissolved particles (one Co²⁺ complex and four Cl⁻), the right side only one, so dilution favours the left: the position shifts to the left and the solution becomes pinker.');
        else if (r.Knew > r.Kold) h = t('The forward reaction is endothermic (Δ𝐻 > 0). Raising the temperature favours the endothermic direction, so the position shifts to the right and K increases. The solution turns bluer.');
        else h = t('The forward reaction is endothermic (Δ𝐻 > 0). Lowering the temperature favours the exothermic direction, the reverse reaction, so the position shifts to the left and K decreases. The solution turns pinker.');
        if (d === 'T25' && r.Knew === r.Kold) h = t('The tube is already at 25 °C, so nothing changes.');
      }
      return h + (d === 'water' || d.indexOf('T') === 0 ? '' : '') + kNote;
    }

    function table() {
      var S = sys();
      var h = '<table class="data"><caption>' + t('Log of the changes') + '</caption><thead><tr><th scope="col" class="num">' + t('No.') + '</th><th scope="col">' + t('Change made') + '</th><th scope="col">' + t('Colour before → after') + '</th><th scope="col">' + t('Shift') + '</th><th scope="col">' + t('Your prediction') + '</th></tr></thead><tbody>';
      if (!hist.length) h += '<tr><td colspan="5">' + t('No changes yet.') + '</td></tr>';
      hist.forEach(function (r) {
        var sh = r.dir === 'right' ? t('right') : r.dir === 'left' ? t('left') : t('none');
        var pr = r.pred == null ? '—' : r.pred === r.dir ? t('correct') : t('not correct');
        var lab = r.d.temp != null ? strip(r.label) : t('{l} ({v} cm³)', { l: strip(r.label).split(':')[0].split(' (')[0], v: r.vol });
        h += '<tr><td class="num">' + r.n + '</td><td>' + lab + '</td><td>' + colourWords(S, r.prev) + ' → ' + colourWords(S, r.after) + '</td><td>' + sh + '</td><td>' + pr + '</td></tr>';
      });
      tableBox.innerHTML = h + '</tbody></table>';
    }

    function niceMax(v) { var e = Math.pow(10, Math.floor(Math.log(v) / Math.LN10)), m = v / e; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * e; }
    function plot() {
      if (!S1.chart) return;
      var S = sys(), sc = S.scale, i, mx = 0;
      var p1 = tl.pts.map(function (p) { return [p[0], p[1] / sc]; }), p2 = tl.pts2.map(function (p) { return [p[0], p[1] / sc]; });
      p1.concat(p2).forEach(function (p) { mx = Math.max(mx, p[1]); });
      var top = niceMax(mx * 1.1), tmax = Math.max(60, Math.ceil((tl.t + 10) / 30) * 30);
      var spec = {
        label: t('Graph of the concentrations of the coloured complex and of one reactant against time, with a jump at each change and a gradual shift to the new equilibrium'), height: 240,
        x: { label: t('Time / s'), min: 0, max: tmax, step: tmax > 240 ? 60 : 30 },
        y: { label: t('Concentration / {u}', { u: S.unit }), min: 0, max: top, step: top / 5 },
        series: [{ type: 'line', data: p1, name: strip(S.plot.n1), color: '--accent' }, { type: 'line', data: p2, name: strip(S.plot.n2), color: '--ink-2' }]
      };
      if (chart) chart.update(spec); else chart = S1.chart.plot(chartBox, spec);
    }

    /* Drawing: three tubes. Solution colours are computed (see the header comment); everything else uses tokens. */
    cv.draw(function (ctx, W, H) {
      if (!run) return;
      var S = sys(), ink = w.color('--ink'), ink2 = w.color('--ink-2'), ink3 = w.color('--ink-3'), surf = w.color('--surface'), line = w.color('--line-strong');
      var states = last ? [last.prev, last.inst, last.after] : [run, null, null];
      var heads = [t('before'), t('just after the change'), t('new equilibrium')];
      var n = 3, colW = W / n, tw = Math.min(46, colW * 0.34), top = 16, bot = 140, i;
      ctx.lineJoin = 'round';
      for (i = 0; i < n; i++) {
        var cx = colW * (i + 0.5), x0 = cx - tw / 2, st = states[i];
        ctx.lineWidth = 1.8; ctx.strokeStyle = st ? ink : line;
        var level = Math.min(bot - 6, top + 34 - Math.min(14, (st ? st.V : run.V) * 400 - 4)) ;
        if (st) {
          var rgb = colourRGB(S, st);
          ctx.fillStyle = rgbCss(rgb);
          ctx.beginPath(); ctx.moveTo(x0, level); ctx.lineTo(x0 + tw, level); ctx.lineTo(x0 + tw, bot); ctx.arc(cx, bot, tw / 2, 0, Math.PI); ctx.closePath(); ctx.fill();
          var pp = i === 0 ? pptPrev : ppt;
          if (pp && i > 0 || (i === 0 && pptPrev)) {
            ctx.strokeStyle = ink3; ctx.lineWidth = 1;
            for (var d = 0; d < 7; d++) {
              ctx.fillStyle = pp === 'Fe(OH)3' ? 'rgb(150,90,50)' : surf;
              ctx.beginPath(); ctx.arc(cx - tw * 0.3 + (d % 4) * tw * 0.2, bot + tw / 2 - 5 - Math.floor(d / 4) * 6, 2.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            }
          }
        }
        ctx.strokeStyle = st ? ink : line; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(x0, top); ctx.lineTo(x0, bot); ctx.arc(cx, bot, tw / 2, Math.PI, 0, true); ctx.lineTo(x0 + tw, top); ctx.stroke();
        ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
        ctx.fillStyle = ink; ctx.font = font(w, 12, true); ctx.fillText(heads[i], cx, bot + tw / 2 + 20, colW - 6);
        if (st) {
          ctx.fillStyle = ink2; ctx.font = font(w, 12); wrapText(ctx, colourWords(S, st), cx, bot + tw / 2 + 36, colW - 8, 14);
          ctx.fillStyle = ink3; ctx.font = font(w, 11); ctx.fillText(t('{T} °C', { T: st.T }), cx, H - 4);
        } else { ctx.fillStyle = ink3; ctx.font = font(w, 11); ctx.fillText(t('(no change made yet)'), cx, bot + tw / 2 + 36, colW - 6); }
      }
      function wrapText(c, s, x, y, maxW, lh) {
        var words = String(s).split(' '), ln = '';
        words.forEach(function (wd) { var test = ln ? ln + ' ' + wd : wd; if (c.measureText(test).width > maxW && ln) { c.fillText(ln, x, y); y += lh; ln = wd; } else ln = test; });
        if (ln) c.fillText(ln, x, y);
      }
    });

    fillDist();
    newTube();
    w.onCleanup(function () { if (chart) chart.destroy(); });
  });

  /* =========================================================================
     Colorimetry: calibration with a large excess of Fe3+, then K_c from five mixtures (HL)
     ========================================================================= */
  var FILTERS = {
    blue: { nm: 447, eps: 4700, bg: 3 },
    green: { nm: 530, eps: 1500, bg: 1 },
    red: { nm: 630, eps: 150, bg: 0.3 }
  };
  var CAL_V = [0.20, 0.40, 0.60, 0.80, 1.00];     // cm3 of 2.00e-3 mol dm-3 KSCN
  var MIX_V = [1.00, 2.00, 3.00, 4.00, 5.00];     // cm3 of 0.0200 mol dm-3 Fe(NO3)3
  var C_SCN_STOCK = 2.00e-3, C_FE_CAL = 0.400, C_FE_MIX = 0.0200, V_TOT = 10.00;

  S1.widgets.register('lab-equilibrium.colorimetry', function (w) {
    var F = 'blue', blank = 'matched', run, cal = null, mix = null, fit = null, showFit = false, showWork = false, tubeSel = '3', chart = null;

    var selF = w.select({ label: t('Colorimeter filter'), value: 'blue', options: [
      { value: 'blue', label: t('Blue (447 nm)') }, { value: 'green', label: t('Green (530 nm)') }, { value: 'red', label: t('Red (630 nm)') }], onChange: function (v) { F = v; wipe(); } });
    var selB = w.select({ label: t('Zero the colorimeter with'), value: 'matched', options: [
      { value: 'matched', label: t('a blank with the same Fe³⁺ and acid, but no SCN⁻') }, { value: 'water', label: t('distilled water') }], onChange: function (v) { blank = v; wipe(); } });
    w.button(t('Measure the calibration standards'), function () { doCal(); }, { primary: true });
    w.button(t('Measure the five mixtures'), function () { doMix(); }, { primary: true });
    w.button(t('Draw the best-fit line'), function () { showFit = true; refresh(); });
    w.button(t('Show the K working (ICE)'), function () { showWork = true; refresh(); });
    var selT = w.select({ label: t('ICE table for tube'), value: '3', options: ['1', '2', '3', '4', '5'].map(function (x) { return { value: x, label: x }; }), onChange: function (v) { tubeSel = v; refresh(); } });
    w.button(t('New run'), function () { newRun(); });

    var setFit = w.readoutItem(t('Best-fit line'), { text: true });
    var setK = w.readoutItem(t('Mean K'), { text: true });
    var setErr = w.readoutItem(t('Percentage error'), { text: true });

    var msg = el('p', { class: 'labw-note', role: 'status', 'aria-live': 'polite' });
    var chartBox = el('div', { class: 'labw-chart' });
    var calBox = el('div', { class: 'table-scroll labw-log', tabindex: '0' });
    var mixBox = el('div', { class: 'table-scroll labw-log', tabindex: '0' });
    var workBox = el('div', { class: 'labw-work' });
    [msg, chartBox, calBox, mixBox, workBox].forEach(function (n) { w.stage.appendChild(n); });

    function newRun() {
      run = {
        K: K_LIT * rand(0.93, 1.07), cStock: C_SCN_STOCK * (1 + gauss() * 0.003), cFeCal: C_FE_CAL * (1 + gauss() * 0.003), cFeMix: C_FE_MIX * (1 + gauss() * 0.003),
        vTot: V_TOT + gauss() * 0.01
      };
      wipe();
    }
    function wipe() {
      cal = null; mix = null; fit = null; showFit = false; showWork = false;
      msg.innerHTML = t('Measure the calibration standards first. The nominal volumes are in the tables; every pipette and burette delivers a slightly different volume each time.');
      refresh();
    }

    function absorb(FeTot, SCNTot) {
      var fl = FILTERS[F], x = solveFe(FeTot, SCNTot, run.K), feFree = FeTot - x;
      var A = (fl.eps * x + fl.bg * feFree) * 1.00;
      if (blank === 'matched') A -= fl.bg * FeTot * 1.00; else A -= 0;
      A += gauss() * 0.002;
      return Math.round(A * 1000) / 1000;
    }
    function doCal() {
      var rows = CAL_V.map(function (v, i) {
        var vS = v + gauss() * 0.005, vFe = 5.00 + gauss() * 0.025;
        var Ft = run.cFeCal * vFe / run.vTot, St = run.cStock * vS / run.vTot;
        return { n: i + 1, v: v, c0: C_SCN_STOCK * v / V_TOT, A: absorb(Ft, St) };
      });
      cal = rows; fit = lsq(rows.map(function (r) { return [r.c0, r.A]; })); showFit = false; showWork = false;
      msg.innerHTML = t('Calibration standards measured. Each has 5.00 cm³ of 0.400 mol dm⁻³ Fe³⁺, so Fe³⁺ is in huge excess. Plot absorbance against the starting [SCN⁻] and draw the best-fit line.');
      refresh();
    }
    function doMix() {
      var rows = MIX_V.map(function (v, i) {
        var vS = 1.00 + gauss() * 0.005, vFe = v + gauss() * 0.025;
        var Ft = run.cFeMix * vFe / run.vTot, St = run.cStock * vS / run.vTot;
        return { n: i + 1, v: v, fe0: C_FE_MIX * v / V_TOT, scn0: C_SCN_STOCK * 1.00 / V_TOT, A: absorb(Ft, St) };
      });
      mix = rows; showWork = false;
      msg.innerHTML = t('Mixtures measured. Each has 1.00 cm³ of 2.00 × 10⁻³ mol dm⁻³ SCN⁻ made up to 10.00 cm³, with the volume of 0.0200 mol dm⁻³ Fe³⁺ shown.');
      refresh();
    }
    function lsq(pts) {
      var n = pts.length, sx = 0, sy = 0, sxx = 0, sxy = 0, syy = 0;
      pts.forEach(function (p) { sx += p[0]; sy += p[1]; sxx += p[0] * p[0]; sxy += p[0] * p[1]; syy += p[1] * p[1]; });
      var m = (n * sxy - sx * sy) / (n * sxx - sx * sx), b = (sy - m * sx) / n;
      var ssr = 0, sst = syy - sy * sy / n;
      pts.forEach(function (p) { var e = p[1] - (m * p[0] + b); ssr += e * e; });
      return { m: m, b: b, r2: 1 - ssr / sst };
    }

    function results() {
      if (!cal || !mix) return null;
      var out = mix.map(function (r) {
        var x = (r.A - fit.b) / fit.m, a = r.fe0 - x, b = r.scn0 - x, ok = x > 0 && a > 0 && b > 0;
        return { r: r, x: x, a: a, b: b, K: ok ? x / (a * b) : null };
      });
      var ks = out.filter(function (o) { return o.K != null; }).map(function (o) { return o.K; });
      return { rows: out, mean: ks.length === out.length ? ks.reduce(function (s, v) { return s + v; }, 0) / ks.length : null, ks: ks };
    }

    function refresh() {
      var fl = FILTERS[F];
      var th = '<table class="data"><caption>' + t('Calibration standards (colorimeter {nm} nm, absorbance ±0.005)', { nm: fl.nm }) + '</caption><thead><tr><th scope="col" class="num">' + t('Tube') + '</th><th scope="col" class="num">' + t('V(KSCN) / cm³') + '<br>' + t('±0.01 cm³') + '</th><th scope="col" class="num">' + t('[SCN⁻] / 10⁻⁵ mol dm⁻³') + '</th><th scope="col" class="num">' + t('Absorbance') + '</th></tr></thead><tbody>';
      if (!cal) th += '<tr><td colspan="4">' + t('No readings yet.') + '</td></tr>';
      else cal.forEach(function (r) { th += '<tr><td class="num">' + r.n + '</td><td class="num">' + r.v.toFixed(2) + '</td><td class="num">' + (r.c0 * 1e5).toFixed(2) + '</td><td class="num">' + r.A.toFixed(3) + (r.A > 1 ? ' *' : '') + '</td></tr>'; });
      calBox.innerHTML = th + '</tbody></table>' + (cal && cal.some(function (r) { return r.A > 1; }) ? '<p class="labw-note">' + t('* A reading above 1.0 is outside the range where a colorimeter is reliable.') + '</p>' : '');
      var mh = '<table class="data"><caption>' + t('Equilibrium mixtures (same filter, absorbance ±0.005)') + '</caption><thead><tr><th scope="col" class="num">' + t('Tube') + '</th><th scope="col" class="num">' + t('V(Fe³⁺) / cm³') + '<br>' + t('±0.05 cm³') + '</th><th scope="col" class="num">' + t('[Fe³⁺]₀ / 10⁻³ mol dm⁻³') + '</th><th scope="col" class="num">' + t('[SCN⁻]₀ / 10⁻⁴ mol dm⁻³') + '</th><th scope="col" class="num">' + t('Absorbance') + '</th></tr></thead><tbody>';
      if (!mix) mh += '<tr><td colspan="5">' + t('No readings yet.') + '</td></tr>';
      else mix.forEach(function (r) { mh += '<tr><td class="num">' + r.n + '</td><td class="num">' + r.v.toFixed(2) + '</td><td class="num">' + (r.fe0 * 1e3).toFixed(2) + '</td><td class="num">' + (r.scn0 * 1e4).toFixed(2) + '</td><td class="num">' + r.A.toFixed(3) + '</td></tr>'; });
      mixBox.innerHTML = mh + '</tbody></table>';

      setFit(fit && showFit ? t('A = {m} × [Fe(SCN)²⁺] + ({b}); slope {m} dm³ mol⁻¹, R² = {r}', { m: chem.sci(fit.m, 3), b: sg(fit.b.toFixed(3)), r: fit.r2.toFixed(4) }) : t('not drawn yet'));
      var res = results();
      workBox.innerHTML = ''; setK('—'); setErr('—');
      if (showWork) {
        if (!res) workBox.appendChild(el('p', { class: 'labw-note', html: t('Measure both the calibration standards and the five mixtures first.') }));
        else workBox.appendChild(workings(res));
        if (res && res.mean != null) {
          setK(t('{k} (mean of five; individual values {lo} to {hi})', { k: chem.sci(res.mean, 2), lo: chem.fmt(Math.min.apply(null, res.ks), 3), hi: chem.fmt(Math.max.apply(null, res.ks), 3) }));
          setErr(t('{e} % compared with the textbook value of {k}', { e: (Math.abs(res.mean - K_LIT) / K_LIT * 100).toFixed(1), k: chem.sci(K_LIT, 2) }));
        }
      }
      plot();
    }

    function workings(res) {
      var box = el('div', {}), o = res.rows[Number(tubeSel) - 1], r = o.r, bad = o.K == null;
      var ice = '<table class="data"><caption>' + t('ICE table for tube {n} (concentrations in mol dm⁻³)', { n: r.n }) + '</caption><thead><tr><th scope="col"></th><th scope="col" class="num">' + FE + '</th><th scope="col" class="num">' + SCN + '</th><th scope="col" class="num">' + FESCN + '</th></tr></thead><tbody>' +
        '<tr><th scope="row">' + t('Initial') + '</th><td class="num">' + chem.sci(r.fe0, 3) + '</td><td class="num">' + chem.sci(r.scn0, 3) + '</td><td class="num">0</td></tr>' +
        '<tr><th scope="row">' + t('Change') + '</th><td class="num">−<i>x</i></td><td class="num">−<i>x</i></td><td class="num">+<i>x</i></td></tr>' +
        '<tr><th scope="row">' + t('Equilibrium') + '</th><td class="num">' + (bad ? '—' : chem.sci(o.a, 3)) + '</td><td class="num">' + (bad ? '—' : chem.sci(o.b, 3)) + '</td><td class="num">' + (o.x > 0 ? chem.sci(o.x, 3) : sg(o.x.toExponential(2))) + '</td></tr></tbody></table>';
      box.appendChild(el('div', { class: 'table-scroll', html: ice }));
      var line = bad ? t('<i>x</i> = ({A} − ({b})) ÷ {m} = {x} mol dm⁻³, which is not a sensible concentration. Check the blank used to zero the colorimeter.', { A: r.A.toFixed(3), b: sg(fit.b.toFixed(3)), m: chem.sci(fit.m, 3), x: sg(o.x.toExponential(2)) })
        : t('<i>x</i> = [Fe(SCN)²⁺] = (A − intercept) ÷ slope = ({A} − ({b})) ÷ {m} = {x} mol dm⁻³', { A: r.A.toFixed(3), b: sg(fit.b.toFixed(3)), m: chem.sci(fit.m, 3), x: chem.sci(o.x, 3) });
      box.appendChild(el('div', { class: 'worked__math', html: line }));
      if (!bad) box.appendChild(el('div', { class: 'worked__math', html: t('<i>K</i><sub>c</sub> = [Fe(SCN)²⁺] ÷ ([Fe³⁺][SCN⁻]) = {x} ÷ ({a} × {b}) = {K}', { x: chem.sci(o.x, 3), a: chem.sci(o.a, 3), b: chem.sci(o.b, 3), K: chem.fmt(o.K, 3) }) }));
      var sum = '<table class="data"><caption>' + t('K for each tube') + '</caption><thead><tr><th scope="col" class="num">' + t('Tube') + '</th><th scope="col" class="num">' + t('[Fe(SCN)²⁺] / 10⁻⁵') + '</th><th scope="col" class="num">' + t('[Fe³⁺]eq / 10⁻³') + '</th><th scope="col" class="num">' + t('[SCN⁻]eq / 10⁻⁵') + '</th><th scope="col" class="num"><i>K</i><sub>c</sub></th></tr></thead><tbody>';
      res.rows.forEach(function (q) { sum += '<tr><td class="num">' + q.r.n + '</td><td class="num">' + sg((q.x * 1e5).toFixed(2)) + '</td><td class="num">' + (q.K == null ? '—' : (q.a * 1e3).toFixed(2)) + '</td><td class="num">' + (q.K == null ? '—' : (q.b * 1e5).toFixed(2)) + '</td><td class="num">' + (q.K == null ? '—' : chem.fmt(q.K, 3)) + '</td></tr>'; });
      box.appendChild(el('div', { class: 'table-scroll', html: sum + '</tbody></table>' }));
      return box;
    }

    function plot() {
      if (!S1.chart) return;
      var pts = cal ? cal.map(function (r) { return [r.c0 * 1e5, r.A]; }) : [];
      var series = [{ type: 'scatter', data: pts.length ? pts : [[-100, -100]], name: t('standards') }];
      if (showFit && fit) series.push({ type: 'line', width: 1.5, color: '--ink-2', name: t('best fit'), data: [[0, fit.b], [22, fit.b + fit.m * 22e-5]] });
      var top = 1.0;
      if (pts.length) pts.forEach(function (p) { top = Math.max(top, p[1]); });
      top = Math.ceil(top * 5) / 5;
      var spec = {
        label: t('Calibration graph: absorbance of the standards against the starting concentration of thiocyanate, with the line of best fit once it has been drawn'), height: 250,
        x: { label: t('[SCN⁻] in the standard / 10⁻⁵ mol dm⁻³'), min: 0, max: 22, step: 2 },
        y: { label: t('Absorbance'), min: 0, max: top, step: top > 1.5 ? 0.5 : 0.2 }, series: series
      };
      if (chart) chart.update(spec); else chart = S1.chart.plot(chartBox, spec);
    }

    newRun();
    w.onCleanup(function () { if (chart) chart.destroy(); });
  });

  /* =========================================================================
     Q against K (HL)
     ========================================================================= */
  S1.widgets.register('lab-equilibrium.qk', function (w) {
    var K = K_LIT, T = 25, Kt = K;
    var sA, sB, sC, sT;
    var setQ = w.readoutItem(t('Q'));
    var setK = w.readoutItem(t('K'));
    var setD = w.readoutItem(t('Net reaction'), { text: true });
    sA = w.slider({ label: t('[Fe³⁺] / 10⁻³ mol dm⁻³'), min: 0.5, max: 10, step: 0.5, value: 5, onInput: upd });
    sB = w.slider({ label: t('[SCN⁻] / 10⁻⁴ mol dm⁻³'), min: 0.5, max: 10, step: 0.5, value: 2, onInput: upd });
    sC = w.slider({ label: t('[Fe(SCN)²⁺] / 10⁻⁴ mol dm⁻³'), min: 0.1, max: 10, step: 0.1, value: 1, onInput: upd });
    sT = w.slider({ label: t('Temperature / °C'), min: 5, max: 75, step: 5, value: 25, onInput: upd });
    var cv = w.canvas({ height: 110, label: t('A logarithmic scale of Q and K. The marker for Q is to the left of the marker for K when the forward reaction is favoured, and to the right when the reverse reaction is favoured.') });
    function upd() {
      Kt = kAt(K, -20000, sT.value);
      var Q = (sC.value * 1e-4) / ((sA.value * 1e-3) * (sB.value * 1e-4));
      setQ(chem.fmt(Q, 3)); setK(chem.fmt(Kt, 3));
      setD(Math.abs(Q / Kt - 1) < 0.02 ? t('Q ≈ K: at equilibrium, no net change') : Q < Kt ? t('Q < K: net reaction to the right (forward) until Q = K') : t('Q > K: net reaction to the left (reverse) until Q = K'));
      cv.draw();
    }
    cv.draw(function (ctx, W, H) {
      var Q = (sC.value * 1e-4) / ((sA.value * 1e-3) * (sB.value * 1e-4));
      var ink = w.color('--ink'), ink2 = w.color('--ink-2'), ink3 = w.color('--ink-3'), acc = w.color('--accent'), pad = 24, y = 52;
      function X(v) { var lg = Math.log(v) / Math.LN10; lg = Math.max(-1, Math.min(5, lg)); return pad + (lg + 1) / 6 * (W - 2 * pad); }
      ctx.strokeStyle = ink3; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(pad, y); ctx.lineTo(W - pad, y); ctx.stroke();
      ctx.font = font(w, 11); ctx.fillStyle = ink3; ctx.textAlign = 'center';
      for (var e = -1; e <= 5; e++) { var x = X(Math.pow(10, e)); ctx.beginPath(); ctx.moveTo(x, y - 4); ctx.lineTo(x, y + 4); ctx.stroke(); ctx.fillText(['10⁻¹', '1', '10', '10²', '10³', '10⁴', '10⁵'][e + 1], x, y + 20); }
      ctx.fillStyle = acc; ctx.beginPath(); ctx.moveTo(X(Kt), y - 4); ctx.lineTo(X(Kt) - 7, y - 18); ctx.lineTo(X(Kt) + 7, y - 18); ctx.closePath(); ctx.fill();
      ctx.fillStyle = ink; ctx.font = font(w, 12, true); ctx.fillText('K', X(Kt), y - 24);
      ctx.strokeStyle = ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X(Q), y - 12); ctx.lineTo(X(Q), y + 12); ctx.stroke();
      ctx.fillText('Q', X(Q), y + 38);
    });
    upd();
  });
})();
