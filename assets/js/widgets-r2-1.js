/* ==========================================================================
   Widgets for Reactivity 2.1 — How much? The amount of chemical change.
   r2-1.balancer     equation balancer with atom counts on each side
   r2-1.route        reacting quantities: given → mol → mole ratio → mol → wanted
   r2-1.limiting     limiting reactant particle picture (before / after)
   r2-1.atomeconomy  atom economy comparator for alternative routes
   Molar masses come from S1.chem.molarMass (data booklet Ar to 2 d.p.);
   the molar volume is S1.chem.constants.Vm_STP = 22.7 dm3 mol-1 at STP.
   Every user-visible English string goes through t("…", {vars}).
   ========================================================================== */
(function () {
  'use strict';
  var S1 = window.S1, chem = S1.chem, el = S1.util.el, esc = S1.util.escapeHtml;
  var t = S1.t || function (s, v) { return v ? s.replace(/\{(\w+)\}/g, function (_, k) { return v[k]; }) : s; };
  var VM = chem.constants.Vm_STP;
  var U = { gmol: 'g mol<sup>−1</sup>', moldm: 'mol dm<sup>−3</sup>', cm3: 'cm<sup>3</sup>', dm3: 'dm<sup>3</sup>', vm: 'dm<sup>3</sup> mol<sup>−1</sup>' };

  /* ---------- shared helpers -------------------------------------------- */
  function num(str) { var p = chem.parseNumber(str); return p ? p.value : NaN; }
  function sfOf(str) { var p = chem.parseNumber(str); return p ? S1.util.clamp(p.sfMax, 2, 4) : 3; }
  function F(x, n) { return chem.fmt(x, n || 3); }
  /** Intermediate value: exact if short, otherwise 5 s.f. and an ellipsis. */
  function mid(x) {
    if (x === 0) return '0';
    for (var n = 1; n <= 4; n++) if (Math.abs(chem.roundSig(x, n) - x) <= Math.abs(x) * 1e-10) return F(x, Math.max(n, 2));
    return F(x, 5) + '…';
  }
  function fm(f) { return chem.formula(f); }
  function subDigits(f) { return String(f).replace(/\d/g, function (c) { return '₀₁₂₃₄₅₆₇₈₉'[c]; }); }
  /** Plain-text equation for a <select> option: 2H₂(g) + O₂(g) → 2H₂O(l). */
  function plainEq(sp, coefs) {
    var out = '', prev = null;
    sp.forEach(function (s, i) {
      if (i) out += (s.side === 'p' && prev === 'r') ? ' → ' : ' + ';
      var c = coefs ? coefs[i] : s.c;
      out += (c > 1 ? c : '') + subDigits(s.f) + (s.s ? '(' + s.s + ')' : '');
      prev = s.side;
    });
    return out;
  }
  /** HTML equation, formatted by S1.chem.formula so it wraps between terms. */
  function htmlEq(sp, coefs) {
    var out = '', prev = null;
    sp.forEach(function (s, i) {
      if (i) out += (s.side === 'p' && prev === 'r') ? ' -> ' : ' + ';
      var c = coefs ? coefs[i] : s.c;
      out += (c > 1 ? c : '') + s.f + (s.s ? '(' + s.s + ')' : '');
      prev = s.side;
    });
    return '<span class="chem chem--eq">' + chem.formula(out) + '</span>';
  }
  function lines(box, arr) {
    box.innerHTML = '';
    arr.forEach(function (l) {
      if (l == null) return;
      if (typeof l === 'object') box.appendChild(el('p', { class: 'am-note', html: l.note }));
      else box.appendChild(el('div', { class: 'worked__math', html: l }));
    });
  }
  /** Labelled text box in the controls area. */
  function field(parent, o) {
    var id = S1.util.uid('fld');
    var input = el('input', { class: 'input am-input', type: 'text', id: id, value: o.value == null ? '' : o.value,
      autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', inputmode: o.inputmode || 'decimal' });
    var label = el('label', { class: 'control__label', for: id, html: o.label });
    var wrap = el('div', { class: 'control am-field' + (o.wide ? ' am-field--wide' : '') }, [label, input]);
    if (o.onInput) input.addEventListener('input', function () { o.onInput(input.value); });
    parent.appendChild(wrap);
    return { el: wrap, input: input, get value() { return input.value; }, set: function (v) { input.value = v; }, setLabel: function (h) { label.innerHTML = h; } };
  }
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function sp(list) {   // ['r', 2, 'H2', 'g'] → {side, c, f, s}
    return list.map(function (a) { return { side: a[0], c: a[1], f: a[2], s: a[3] || '' }; });
  }

  /* =======================================================================
     1. Equation balancer
     ======================================================================= */
  S1.widgets.register('r2-1.balancer', function (w) {
    var EQS = [
      sp([['r', 2, 'H2', 'g'], ['r', 1, 'O2', 'g'], ['p', 2, 'H2O', 'l']]),
      sp([['r', 1, 'CH4', 'g'], ['r', 2, 'O2', 'g'], ['p', 1, 'CO2', 'g'], ['p', 2, 'H2O', 'l']]),
      sp([['r', 2, 'Na', 's'], ['r', 2, 'H2O', 'l'], ['p', 2, 'NaOH', 'aq'], ['p', 1, 'H2', 'g']]),
      sp([['r', 4, 'Al', 's'], ['r', 3, 'O2', 'g'], ['p', 2, 'Al2O3', 's']]),
      sp([['r', 1, 'Ca(OH)2', 'aq'], ['r', 2, 'HCl', 'aq'], ['p', 1, 'CaCl2', 'aq'], ['p', 2, 'H2O', 'l']]),
      sp([['r', 1, 'H2SO4', 'aq'], ['r', 2, 'NaOH', 'aq'], ['p', 1, 'Na2SO4', 'aq'], ['p', 2, 'H2O', 'l']]),
      sp([['r', 1, 'Fe2O3', 's'], ['r', 3, 'CO', 'g'], ['p', 2, 'Fe', 'l'], ['p', 3, 'CO2', 'g']]),
      sp([['r', 1, 'C3H8', 'g'], ['r', 5, 'O2', 'g'], ['p', 3, 'CO2', 'g'], ['p', 4, 'H2O', 'l']]),
      sp([['r', 1, 'C2H5OH', 'l'], ['r', 3, 'O2', 'g'], ['p', 2, 'CO2', 'g'], ['p', 3, 'H2O', 'l']]),
      sp([['r', 2, 'KClO3', 's'], ['p', 2, 'KCl', 's'], ['p', 3, 'O2', 'g']]),
      sp([['r', 4, 'NH3', 'g'], ['r', 5, 'O2', 'g'], ['p', 4, 'NO', 'g'], ['p', 6, 'H2O', 'g']]),
      sp([['r', 2, 'C4H10', 'g'], ['r', 13, 'O2', 'g'], ['p', 8, 'CO2', 'g'], ['p', 10, 'H2O', 'l']]),
      sp([['r', 2, 'Pb(NO3)2', 's'], ['p', 2, 'PbO', 's'], ['p', 4, 'NO2', 'g'], ['p', 1, 'O2', 'g']])
    ];
    var MAXC = 20;
    var start = Number(w.options.start) || 1;
    var pick = w.select({ label: t('Reaction'), options: EQS.map(function (e, i) { return { value: i, label: plainEq(e, e.map(function () { return 1; })) }; }), value: start, onChange: function () { reset(); } });
    w.button(t('Set all to 1'), reset);
    w.button(t('Show a balanced version'), function () { coefs = EQS[Number(pick.value)].map(function (s) { return s.c; }); build(); update(); });

    var row = el('div', { class: 'am-eqrow', role: 'group', 'aria-label': t('Equation with a coefficient control in front of each formula') });
    w.stage.appendChild(row);
    var tableBox = el('div', { class: 'table-scroll am-tablebox' }); w.stage.appendChild(tableBox);
    var note = el('p', { class: 'am-note' }); w.stage.appendChild(note);
    var setStatus = w.readoutItem(t('Status'), { text: true });
    var setMassL = w.readoutItem(t('Mass of reactants'));
    var setMassR = w.readoutItem(t('Mass of products'));

    var coefs = [], outs = [];
    function reset() { coefs = EQS[Number(pick.value)].map(function () { return 1; }); build(); update(); }
    function build() {
      var e = EQS[Number(pick.value)];
      row.innerHTML = ''; outs = [];
      var prev = null;
      e.forEach(function (s, i) {
        if (i) row.appendChild(el('span', { class: 'am-eqrow__sign', 'aria-hidden': 'true', text: (s.side === 'p' && prev === 'r') ? '→' : '+' }));
        prev = s.side;
        var label = subDigits(s.f);
        var minus = el('button', { class: 'btn btn--small am-step', type: 'button', text: '−', 'aria-label': t('Decrease the coefficient of {f}', { f: label }) });
        var out = el('output', { class: 'am-coef', 'aria-live': 'off', text: String(coefs[i]) });
        var plus = el('button', { class: 'btn btn--small am-step', type: 'button', text: '+', 'aria-label': t('Increase the coefficient of {f}', { f: label }) });
        minus.addEventListener('click', function () { if (coefs[i] > 1) { coefs[i]--; update(); } });
        plus.addEventListener('click', function () { if (coefs[i] < MAXC) { coefs[i]++; update(); } });
        outs.push(out);
        row.appendChild(el('span', { class: 'am-term' }, [
          el('span', { class: 'am-term__ctl' }, [minus, out, plus]),
          el('span', { class: 'am-term__f', html: fm(s.f + (s.s ? '(' + s.s + ')' : '')) })
        ]));
      });
    }
    function update() {
      var e = EQS[Number(pick.value)];
      outs.forEach(function (o, i) { o.textContent = String(coefs[i]); });
      var order = [], L = {}, R = {}, mL = 0, mR = 0;
      e.forEach(function (s, i) {
        var p = chem.parseFormula(s.f);
        p.order.forEach(function (sym) {
          if (order.indexOf(sym) < 0) order.push(sym);
          var side = s.side === 'r' ? L : R;
          side[sym] = (side[sym] || 0) + coefs[i] * p.counts[sym];
        });
        if (s.side === 'r') mL += coefs[i] * Math.round(p.M * 100); else mR += coefs[i] * Math.round(p.M * 100);
      });
      var bad = [], h = '<table class="data am-atoms"><caption>' + t('Atoms of each element on each side') + '</caption><thead><tr><th scope="col">' + t('Element') +
        '</th><th scope="col" class="num">' + t('Left') + '</th><th scope="col" class="num">' + t('Right') + '</th><th scope="col">' + t('Equal?') + '</th></tr></thead><tbody>';
      order.forEach(function (sym) {
        var a = L[sym] || 0, b = R[sym] || 0, ok = a === b;
        if (!ok) bad.push(t('{el}: {a} on the left, {b} on the right', { el: sym, a: a, b: b }));
        h += '<tr><th scope="row">' + sym + '</th><td class="num">' + a + '</td><td class="num">' + b + '</td><td class="' + (ok ? 'am-ok' : 'am-bad') + '">' +
          (ok ? '✓ ' + t('yes') : '✗ ' + t('no')) + '</td></tr>';
      });
      h += '</tbody></table>';
      tableBox.innerHTML = h;
      var g = coefs.reduce(function (a, b) { return gcd(a, b); });
      var status;
      if (bad.length) {
        status = t('Not balanced yet. {list}.', { list: bad.join('; ') });
        note.innerHTML = t('Change only the coefficients, the big numbers in front. The subscripts are fixed by the formula of each substance. Balance elements that appear in only one formula on each side first, and leave an element that appears on its own (such as O<sub>2</sub>) until last.');
      } else if (g > 1) {
        status = t('Balanced, but not in the lowest whole-number ratio. Divide every coefficient by {g}.', { g: g });
        note.innerHTML = t('Atoms are conserved, so the equation is balanced. IB answers use the smallest whole numbers, so simplify it.');
      } else {
        status = t('Balanced. Every element has the same number of atoms on both sides.');
        note.innerHTML = t('Balanced equation: {eq}. The coefficients give the mole ratio of the reaction.', { eq: htmlEq(e, coefs) });
      }
      setStatus(status);
      setMassL(chem.fixed(mL / 100, 2) + ' g');
      setMassR(chem.fixed(mR / 100, 2) + ' g');
    }
    reset();
  });

  /* =======================================================================
     2. Reacting quantities: the equation route
     ======================================================================= */
  S1.widgets.register('r2-1.route', function (w) {
    var EQS = [
      { sp: sp([['r', 1, 'CaCO3', 's'], ['r', 2, 'HCl', 'aq'], ['p', 1, 'CaCl2', 'aq'], ['p', 1, 'H2O', 'l'], ['p', 1, 'CO2', 'g']]), given: 0, gAs: 'mass', gv: '5.00', want: 4, wAs: 'gas' },
      { sp: sp([['r', 2, 'Mg', 's'], ['r', 1, 'O2', 'g'], ['p', 2, 'MgO', 's']]), given: 0, gAs: 'mass', gv: '6.00', want: 2, wAs: 'mass' },
      { sp: sp([['r', 2, 'NaOH', 'aq'], ['r', 1, 'H2SO4', 'aq'], ['p', 1, 'Na2SO4', 'aq'], ['p', 2, 'H2O', 'l']]), given: 1, gAs: 'sol', gv: '0.0500', gv2: '21.60', want: 0, wAs: 'conc', wv: '25.00' },
      { sp: sp([['r', 1, 'Zn', 's'], ['r', 2, 'HCl', 'aq'], ['p', 1, 'ZnCl2', 'aq'], ['p', 1, 'H2', 'g']]), given: 3, gAs: 'gas', gv: '0.150', want: 0, wAs: 'mass' },
      { sp: sp([['r', 1, 'N2', 'g'], ['r', 3, 'H2', 'g'], ['p', 2, 'NH3', 'g']]), given: 2, gAs: 'mass', gv: '10.0', want: 1, wAs: 'gas' },
      { sp: sp([['r', 1, 'Fe2O3', 's'], ['r', 3, 'CO', 'g'], ['p', 2, 'Fe', 'l'], ['p', 3, 'CO2', 'g']]), given: 0, gAs: 'mass', gv: '25.0', want: 2, wAs: 'mass' },
      { sp: sp([['r', 2, 'H2O2', 'aq'], ['p', 2, 'H2O', 'l'], ['p', 1, 'O2', 'g']]), given: 0, gAs: 'sol', gv: '0.500', gv2: '25.0', want: 2, wAs: 'gas' },
      { sp: sp([['r', 1, 'C3H8', 'g'], ['r', 5, 'O2', 'g'], ['p', 3, 'CO2', 'g'], ['p', 4, 'H2O', 'l']]), given: 0, gAs: 'mass', gv: '11.0', want: 1, wAs: 'gas' },
      { sp: sp([['r', 1, 'Na2CO3', 'aq'], ['r', 2, 'HCl', 'aq'], ['p', 2, 'NaCl', 'aq'], ['p', 1, 'H2O', 'l'], ['p', 1, 'CO2', 'g']]), given: 1, gAs: 'sol', gv: '0.100', gv2: '22.40', want: 0, wAs: 'mass' }
    ];
    var GIVEN_AS = { mass: t('Mass'), gas: t('Gas volume at STP'), sol: t('Solution (concentration and volume)') };
    var WANT_AS = { amount: t('Amount (mol)'), mass: t('Mass (g)'), gas: t('Gas volume at STP (dm³)'), vol: t('Volume of a solution of known concentration'), conc: t('Concentration of a known volume of solution') };

    var eq = w.select({ label: t('Reaction'), options: EQS.map(function (e, i) { return { value: i, label: plainEq(e.sp) }; }), value: 0, onChange: function () { loadPreset(); } });
    var gSp = w.select({ label: t('Given substance'), options: [{ value: 0, label: '-' }], value: 0, onChange: function () { refreshAs(); update(); } });
    var gAs = w.select({ label: t('Given as'), options: [{ value: 'mass', label: GIVEN_AS.mass }], value: 'mass', onChange: update });
    var gVal = field(w.controls, { label: '', value: '5.00', onInput: update });
    var gVol = field(w.controls, { label: t('Volume of solution / cm<sup>3</sup>'), value: '25.0', onInput: update });
    var wSp = w.select({ label: t('Wanted substance'), options: [{ value: 0, label: '-' }], value: 0, onChange: function () { refreshAs(); update(); } });
    var wAs = w.select({ label: t('Find'), options: [{ value: 'amount', label: WANT_AS.amount }], value: 'amount', onChange: update });
    var wVal = field(w.controls, { label: '', value: '25.0', onInput: update });

    var eqLine = el('p', { class: 'am-eqline' }); w.stage.appendChild(eqLine);
    var strip = el('div', { class: 'am-strip', role: 'group', 'aria-label': t('Route of the calculation: given quantity, amount of given substance, amount of wanted substance, wanted quantity') });
    w.stage.appendChild(strip);
    var work = el('div', { class: 'am-work' }); w.stage.appendChild(work);
    var setRatio = w.readoutItem(t('Mole ratio (wanted : given)'));
    var setAns = w.readoutItem(t('Answer'));

    function speciesOpts(e, side) {
      return e.sp.map(function (s, i) { return { s: s, i: i }; }).filter(function (o) { return side ? o.s.side === side : true; })
        .map(function (o) { return { value: o.i, label: subDigits(o.s.f) + '(' + o.s.s + ')' }; });
    }
    function loadPreset() {
      var e = EQS[Number(eq.value)];
      gSp.setOptions(speciesOpts(e), e.given); gSp.set(e.given);
      wSp.setOptions(speciesOpts(e), e.want); wSp.set(e.want);
      refreshAs();
      gAs.set(e.gAs); wAs.set(e.wAs);
      gVal.set(e.gv); gVol.set(e.gv2 || '25.0'); wVal.set(e.wv || (e.wAs === 'vol' ? '0.100' : '25.0'));
      update();
    }
    function refreshAs() {
      var e = EQS[Number(eq.value)], g = e.sp[Number(gSp.value)], wv = e.sp[Number(wSp.value)];
      var ga = [{ value: 'mass', label: GIVEN_AS.mass }];
      if (g.s === 'g') ga.push({ value: 'gas', label: GIVEN_AS.gas });
      if (g.s === 'aq') ga.push({ value: 'sol', label: GIVEN_AS.sol });
      gAs.setOptions(ga);
      var wa = [{ value: 'amount', label: WANT_AS.amount }, { value: 'mass', label: WANT_AS.mass }];
      if (wv.s === 'g') wa.push({ value: 'gas', label: WANT_AS.gas });
      if (wv.s === 'aq') { wa.push({ value: 'vol', label: WANT_AS.vol }); wa.push({ value: 'conc', label: WANT_AS.conc }); }
      wAs.setOptions(wa);
    }
    function cell(title, value, unit, on) {
      return el('div', { class: 'am-strip__cell' + (on ? ' is-on' : '') }, [
        el('span', { class: 'am-strip__title', html: title }),
        el('span', { class: 'am-strip__val', html: value }),
        el('span', { class: 'am-strip__unit', html: unit })
      ]);
    }
    function op(html) { return el('div', { class: 'am-strip__op', html: html }); }

    function update() {
      var e = EQS[Number(eq.value)], gi = Number(gSp.value), wi = Number(wSp.value), G = e.sp[gi], W = e.sp[wi];
      var ga = gAs.value, wa = wAs.value;
      eqLine.innerHTML = htmlEq(e.sp);
      gVal.setLabel(ga === 'mass' ? t('Mass of {f} / g', { f: fm(G.f) }) : ga === 'gas' ? t('Volume of {f} at STP / dm<sup>3</sup>', { f: fm(G.f) }) : t('Concentration of {f} / mol dm<sup>−3</sup>', { f: fm(G.f) }));
      gVol.el.hidden = ga !== 'sol';
      gVol.setLabel(t('Volume of {f} solution / cm<sup>3</sup>', { f: fm(G.f) }));
      wVal.el.hidden = !(wa === 'vol' || wa === 'conc');
      wVal.setLabel(wa === 'vol' ? t('Concentration of the {f} solution / mol dm<sup>−3</sup>', { f: fm(W.f) }) : t('Volume of the {f} solution / cm<sup>3</sup>', { f: fm(W.f) }));
      var out = [], x = num(gVal.value), sf = sfOf(gVal.value);
      function fail(msg) { strip.innerHTML = ''; lines(work, [{ note: msg }]); setRatio('—'); setAns('—'); }
      if (gi === wi) return fail(t('Choose two different substances. The equation links one substance to another.'));
      if (!isFinite(x) || x <= 0) return fail(t('Type a positive number for the quantity you are given.'));
      var Mg = chem.molarMass(G.f), Mw = chem.molarMass(W.f), nG, gShow, gUnit, step1;
      if (ga === 'mass') {
        nG = x / Mg; gShow = esc(gVal.value.trim()); gUnit = 'g';
        out.push('<i>M</i>(' + fm(G.f) + ') = ' + Mg.toFixed(2) + ' ' + U.gmol);
        out.push('<i>n</i>(' + fm(G.f) + ') = <i>m</i> ÷ <i>M</i> = ' + gShow + ' g ÷ ' + Mg.toFixed(2) + ' ' + U.gmol + ' = ' + mid(nG) + ' mol');
        step1 = '÷ ' + Mg.toFixed(2);
      } else if (ga === 'gas') {
        nG = x / VM; gShow = esc(gVal.value.trim()); gUnit = U.dm3;
        out.push('<i>n</i>(' + fm(G.f) + ') = <i>V</i> ÷ <i>V</i><sub>m</sub> = ' + gShow + ' ' + U.dm3 + ' ÷ 22.7 ' + U.vm + ' = ' + mid(nG) + ' mol');
        step1 = '÷ 22.7';
      } else {
        var v = num(gVol.value);
        if (!isFinite(v) || v <= 0) return fail(t('Type the volume of the solution in cm<sup>3</sup>.'));
        nG = x * v / 1000; gShow = esc(gVal.value.trim()) + ' × ' + esc(gVol.value.trim()); gUnit = U.moldm + ' × ' + U.cm3;
        sf = Math.min(sf, sfOf(gVol.value));
        out.push('<i>V</i> = ' + esc(gVol.value.trim()) + ' ' + U.cm3 + ' ÷ 1000 = ' + mid(v / 1000) + ' ' + U.dm3);
        out.push('<i>n</i>(' + fm(G.f) + ') = <i>C</i> × <i>V</i> = ' + esc(gVal.value.trim()) + ' ' + U.moldm + ' × ' + mid(v / 1000) + ' ' + U.dm3 + ' = ' + mid(nG) + ' mol');
        step1 = '<i>C</i> × <i>V</i>';
      }
      var nW = nG * W.c / G.c;
      out.push(t('Mole ratio from the equation: {w} : {g} = {cw} : {cg}', { w: fm(W.f), g: fm(G.f), cw: W.c, cg: G.c }));
      out.push('<i>n</i>(' + fm(W.f) + ') = ' + mid(nG) + ' mol × <span class="frac"><span>' + W.c + '</span><span>' + G.c + '</span></span> = ' + mid(nW) + ' mol');
      var ans, ansUnit, step3, tail = ' <span class="am-unitnote">' + t('({sf} s.f.)', { sf: sf }) + '</span>';
      if (wa === 'amount') {
        ans = F(nW, sf); ansUnit = 'mol'; step3 = '';
        out[out.length - 1] = '<i>n</i>(' + fm(W.f) + ') = ' + mid(nG) + ' mol × <span class="frac"><span>' + W.c + '</span><span>' + G.c + '</span></span> = <b>' + ans + ' mol</b>' + tail;
      } else if (wa === 'mass') {
        ans = F(nW * Mw, sf); ansUnit = 'g'; step3 = '× ' + Mw.toFixed(2);
        out.push('<i>M</i>(' + fm(W.f) + ') = ' + Mw.toFixed(2) + ' ' + U.gmol);
        out.push('<i>m</i>(' + fm(W.f) + ') = <i>n</i> × <i>M</i> = ' + mid(nW) + ' mol × ' + Mw.toFixed(2) + ' ' + U.gmol + ' = <b>' + ans + ' g</b>' + tail);
      } else if (wa === 'gas') {
        ans = F(nW * VM, sf); ansUnit = U.dm3; step3 = '× 22.7';
        out.push('<i>V</i>(' + fm(W.f) + ') = <i>n</i> × <i>V</i><sub>m</sub> = ' + mid(nW) + ' mol × 22.7 ' + U.vm + ' = <b>' + ans + ' ' + U.dm3 + '</b>' + tail);
      } else {
        var y = num(wVal.value);
        if (!isFinite(y) || y <= 0) return fail(wa === 'vol' ? t('Type the concentration of the solution of the wanted substance.') : t('Type the volume of the solution of the wanted substance, in cm<sup>3</sup>.'));
        sf = Math.min(sf, sfOf(wVal.value));
        if (wa === 'vol') {
          var V = nW / y;
          ans = F(V * 1000, sf); ansUnit = U.cm3; step3 = '÷ <i>C</i>';
          out.push('<i>V</i> = <i>n</i> ÷ <i>C</i> = ' + mid(nW) + ' mol ÷ ' + esc(wVal.value.trim()) + ' ' + U.moldm + ' = ' + mid(V) + ' ' + U.dm3 + ' = <b>' + ans + ' ' + U.cm3 + '</b>' + tail);
        } else {
          var Vd = y / 1000, c = nW / Vd;
          ans = F(c, sf); ansUnit = U.moldm; step3 = '÷ <i>V</i>';
          out.push('<i>V</i> = ' + esc(wVal.value.trim()) + ' ' + U.cm3 + ' ÷ 1000 = ' + mid(Vd) + ' ' + U.dm3);
          out.push('<i>C</i> = <i>n</i> ÷ <i>V</i> = ' + mid(nW) + ' mol ÷ ' + mid(Vd) + ' ' + U.dm3 + ' = <b>' + ans + ' ' + U.moldm + '</b>' + tail);
        }
      }
      // the strip
      strip.innerHTML = '';
      strip.appendChild(cell(t('Given: {f}', { f: fm(G.f) }), gShow, gUnit, true));
      strip.appendChild(op(step1));
      strip.appendChild(cell(t('Amount of {f}', { f: fm(G.f) }), mid(nG), 'mol', false));
      strip.appendChild(op('× <span class="frac"><span>' + W.c + '</span><span>' + G.c + '</span></span>'));
      strip.appendChild(cell(t('Amount of {f}', { f: fm(W.f) }), wa === 'amount' ? ans : mid(nW), 'mol', wa === 'amount'));
      if (wa !== 'amount') {
        strip.appendChild(op(step3));
        strip.appendChild(cell(t('Wanted: {f}', { f: fm(W.f) }), ans, ansUnit, true));
      }
      if (ga === 'gas' || wa === 'gas') out.push({ note: t('22.7 dm<sup>3</sup> mol<sup>−1</sup> is the molar volume of an ideal gas at STP (273.15 K, 100 kPa), from the data booklet. Use it only for gases at STP.') });
      if (W.s === 'l' && W.f === 'H2O') out.push({ note: t('Water is a liquid here, so it has no gas volume. Its amount still follows the mole ratio.') });
      out.push({ note: t('Rounded to {sf} significant figures, the fewest in the data you typed. The working keeps extra digits until the end.', { sf: sf }) });
      lines(work, out);
      setRatio(W.c + ' : ' + G.c);
      setAns(ans + ' ' + ansUnit);
    }
    loadPreset();
  });

  /* =======================================================================
     3. Limiting reactant: particle picture
     ======================================================================= */
  // Molecule glyphs: atoms [symbol, dx, dy] in px, drawn in order (small atoms first).
  var GLYPH = {
    H2: [['H', -5, 0], ['H', 5, 0]],
    N2: [['N', -7, 0], ['N', 7, 0]],
    O2: [['O', -7, 0], ['O', 7, 0]],
    Cl2: [['Cl', -8, 0], ['Cl', 8, 0]],
    NH3: [['H', -10, 6], ['H', 10, 6], ['H', 0, -10], ['N', 0, 1]],
    H2O: [['H', -11, 6], ['H', 11, 6], ['O', 0, 0]],
    HCl: [['H', -9, 0], ['Cl', 4, 0]],
    CH4: [['H', -10, -8], ['H', 10, -8], ['H', -10, 8], ['H', 10, 8], ['C', 0, 0]],
    CO2: [['O', -13, 0], ['O', 13, 0], ['C', 0, 0]],
    CO: [['O', 7, 0], ['C', -7, 0]]
  };
  var RAD = { H: 6, C: 8, N: 8, O: 8, Cl: 9 };

  S1.widgets.register('r2-1.limiting', function (w) {
    var RX = [
      { sp: sp([['r', 1, 'N2', 'g'], ['r', 3, 'H2', 'g'], ['p', 2, 'NH3', 'g']]), a: 4, b: 9 },
      { sp: sp([['r', 2, 'H2', 'g'], ['r', 1, 'O2', 'g'], ['p', 2, 'H2O', 'g']]), a: 6, b: 4 },
      { sp: sp([['r', 1, 'CH4', 'g'], ['r', 2, 'O2', 'g'], ['p', 1, 'CO2', 'g'], ['p', 2, 'H2O', 'g']]), a: 3, b: 8 },
      { sp: sp([['r', 1, 'H2', 'g'], ['r', 1, 'Cl2', 'g'], ['p', 2, 'HCl', 'g']]), a: 5, b: 3 },
      { sp: sp([['r', 2, 'CO', 'g'], ['r', 1, 'O2', 'g'], ['p', 2, 'CO2', 'g']]), a: 6, b: 5 }
    ];
    function maxFor(c) { return c === 1 ? 8 : c === 2 ? 16 : 18; }
    var rx = w.select({ label: t('Reaction'), options: RX.map(function (r, i) { return { value: i, label: plainEq(r.sp) }; }), value: 0, onChange: function () { setup(); } });
    var sA = w.slider({ label: t('Molecules of reactant A'), min: 1, max: 8, step: 1, value: 4, onInput: update });
    var sB = w.slider({ label: t('Molecules of reactant B'), min: 3, max: 18, step: 3, value: 9, onInput: update });
    var labA = sA.el.querySelector('label'), labB = sB.el.querySelector('label');

    var cv = w.canvas({ height: function (wd) { return wd < 560 ? 600 : 300; }, label: t('Particle picture of the reaction mixture before and after the reaction, with the limiting reactant used up and the excess reactant left over') });
    var work = el('div', { class: 'am-work' }); w.stage.appendChild(work);
    var setLim = w.readoutItem(t('Limiting reactant'));
    var setProd = w.readoutItem(t('Product formed'));
    var setLeft = w.readoutItem(t('Left over'));
    var state = null;

    function setup() {
      var r = RX[Number(rx.value)], A = r.sp[0], B = r.sp[1];
      sA.setRange(A.c, maxFor(A.c), A.c, true); sA.set(r.a, true);
      sB.setRange(B.c, maxFor(B.c), B.c, true); sB.set(r.b, true);
      labA.innerHTML = t('Molecules of {f} (steps of {c})', { f: fm(A.f), c: A.c });
      labB.innerHTML = t('Molecules of {f} (steps of {c})', { f: fm(B.f), c: B.c });
      update();
    }
    function update() {
      var r = RX[Number(rx.value)], A = r.sp[0], B = r.sp[1];
      // the number box accepts any value: snap it to whole reaction "events" so no part-molecule is needed
      var a = Math.max(A.c, Math.round(sA.value / A.c) * A.c), b = Math.max(B.c, Math.round(sB.value / B.c) * B.c);
      var xa = a / A.c, xb = b / B.c, x = Math.min(xa, xb);
      var lim = xa < xb ? 'A' : xb < xa ? 'B' : 'both';
      var prods = r.sp.slice(2).map(function (p) { return { f: p.f, n: p.c * x }; });
      var leftA = a - A.c * x, leftB = b - B.c * x;
      state = { r: r, a: a, b: b, prods: prods, leftA: leftA, leftB: leftB, lim: lim };
      var out = [];
      out.push({ note: t('Divide each amount by its coefficient in the equation:') });
      out.push(fm(A.f) + ': ' + a + ' ÷ ' + A.c + ' = ' + xa + ' &nbsp; ' + fm(B.f) + ': ' + b + ' ÷ ' + B.c + ' = ' + xb);
      if (lim === 'both') out.push({ note: t('The two numbers are equal, so the reactants are in the exact mole ratio of the equation. Both are used up and nothing is left over.') });
      else out.push({ note: t('The smaller number belongs to {f}, so {f} runs out first: it is the limiting reactant. {g} is in excess.', { f: fm(lim === 'A' ? A.f : B.f), g: fm(lim === 'A' ? B.f : A.f) }) });
      out.push(t('{f} that reacts = {n}; left over = {l}', { f: fm(lim === 'A' ? B.f : A.f), n: lim === 'A' ? B.c * x : A.c * x, l: lim === 'A' ? leftB : leftA }));
      out.push(prods.map(function (p) { return fm(p.f) + ' ' + t('formed') + ' = ' + p.n; }).join(' &nbsp; '));
      lines(work, out);
      setLim(lim === 'both' ? t('neither (exact ratio)') : fm(lim === 'A' ? A.f : B.f));
      setProd(prods.map(function (p) { return p.n + ' ' + fm(p.f); }).join(', '));
      var lefts = [];
      if (leftA) lefts.push(leftA + ' ' + fm(A.f));
      if (leftB) lefts.push(leftB + ' ' + fm(B.f));
      setLeft(lefts.length ? lefts.join(', ') : t('nothing'));
      cv.draw();
    }

    function atom(ctx, sym, x, y) {
      var r = RAD[sym] || 8, fill, stroke, ink;
      if (sym === 'H') { fill = w.color('--surface'); stroke = w.color('--ink-2'); ink = w.color('--ink'); }
      else if (sym === 'N') { fill = w.color('--accent-soft'); stroke = w.color('--accent'); ink = w.color('--accent-ink'); }
      else if (sym === 'O') { fill = w.color('--ink-2'); stroke = w.color('--ink'); ink = w.color('--paper'); }
      else if (sym === 'C') { fill = w.color('--ink'); stroke = w.color('--ink'); ink = w.color('--paper'); }
      else { fill = w.color('--line-strong'); stroke = w.color('--ink-2'); ink = w.color('--ink'); }
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = 1.3; ctx.strokeStyle = stroke; ctx.stroke();
      ctx.fillStyle = ink; ctx.font = '700 ' + (sym === 'H' ? 8 : sym === 'Cl' ? 8.5 : 9.5) + 'px ' + w.color('--font-mono');
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(sym, x, y + 0.5);
    }
    function molecule(ctx, f, x, y, faded) {
      ctx.save(); if (faded) ctx.globalAlpha = 0.95;
      (GLYPH[f] || []).forEach(function (a) { atom(ctx, a[0], x + a[1], y + a[2]); });
      ctx.restore();
    }
    /** One panel: rows of [label, formula, count, tag]. Returns nothing. */
    function panel(ctx, x0, y0, pw, ph, title, rows) {
      ctx.strokeStyle = w.color('--line-strong'); ctx.lineWidth = 1.2; ctx.strokeRect(x0 + 0.5, y0 + 0.5, pw - 1, ph - 1);
      ctx.fillStyle = w.color('--ink'); ctx.font = '700 13px ' + w.color('--font-body'); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      ctx.fillText(title, x0 + 10, y0 + 19);
      var cellW = 46, cellH = 34, labW = 74, perRow = Math.max(1, Math.floor((pw - labW - 14) / cellW)), y = y0 + 34;
      rows.forEach(function (rw) {
        if (!rw.n) return;
        ctx.fillStyle = w.color('--ink'); ctx.font = '600 12px ' + w.color('--font-mono'); ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        ctx.fillText(rw.n + ' ' + subDigits(rw.f), x0 + 10, y + cellH / 2 - (rw.tag ? 6 : 0));
        if (rw.tag) { ctx.fillStyle = w.color('--ink-2'); ctx.font = '11px ' + w.color('--font-body'); ctx.fillText(rw.tag, x0 + 10, y + cellH / 2 + 8); }
        for (var i = 0; i < rw.n; i++) {
          var cx = x0 + labW + 8 + (i % perRow) * cellW + cellW / 2, cy = y + Math.floor(i / perRow) * cellH + cellH / 2;
          molecule(ctx, rw.f, cx, cy);
        }
        var used = Math.ceil(rw.n / perRow);
        if (rw.tag) {   // dashed box around the left-over molecules
          ctx.setLineDash([4, 3]); ctx.strokeStyle = w.color('--ink-2'); ctx.lineWidth = 1;
          ctx.strokeRect(x0 + labW + 4, y + 1, Math.min(rw.n, perRow) * cellW + 8, used * cellH - 2);
          ctx.setLineDash([]);
        }
        y += used * cellH + 6;
      });
    }
    cv.draw(function (ctx, W, H) {
      if (!state) return;
      var r = state.r, A = r.sp[0], B = r.sp[1], narrow = W < 560, gap = 12;
      var pw = narrow ? W : (W - gap) / 2, ph = narrow ? (H - gap) / 2 : H;
      panel(ctx, 0, 0, pw, ph, t('Before the reaction'), [{ f: A.f, n: state.a }, { f: B.f, n: state.b }]);
      var after = state.prods.map(function (p) { return { f: p.f, n: p.n }; });
      if (state.leftA) after.push({ f: A.f, n: state.leftA, tag: t('left over') });
      if (state.leftB) after.push({ f: B.f, n: state.leftB, tag: t('left over') });
      panel(ctx, narrow ? 0 : pw + gap, narrow ? ph + gap : 0, pw, ph, t('After the reaction'), after);
    });
    setup();
  });

  /* =======================================================================
     4. Atom economy comparator
     ======================================================================= */
  /** Parse "C2H5OH -> C2H4 + H2O" into species, or {error}. */
  function parseEquation(str) {
    var s = String(str || '').replace(/→|=>|⟶/g, '->');
    var halves = s.split('->');
    if (halves.length !== 2) return { error: t('Write one arrow, as in C2H5OH -> C2H4 + H2O.') };
    var list = [], err = null;
    halves.forEach(function (half, h) {
      half.split('+').forEach(function (term) {
        if (err) return;
        var m = /^\s*(\d*)\s*([A-Za-z0-9().]+?)\s*(\((?:s|l|g|aq)\))?\s*$/.exec(term);
        if (!m || !m[2]) { err = t('Check the terms on each side. Separate them with +.'); return; }
        var p = chem.parseFormula(m[2]);
        if (!p || !isFinite(p.M)) { err = t('“{f}” is not a formula this tool can read. Use capital letters for element symbols.', { f: esc(m[2]) }); return; }
        list.push({ side: h ? 'p' : 'r', c: m[1] ? parseInt(m[1], 10) : 1, f: m[2], s: m[3] ? m[3].slice(1, -1) : '', p: p });
      });
    });
    if (err) return { error: err };
    var L = {}, R = {};
    list.forEach(function (x) { x.p.order.forEach(function (sym) { var o = x.side === 'r' ? L : R; o[sym] = (o[sym] || 0) + x.c * x.p.counts[sym]; }); });
    var keys = Object.keys(L).concat(Object.keys(R));
    for (var i = 0; i < keys.length; i++) if ((L[keys[i]] || 0) !== (R[keys[i]] || 0)) return { error: t('The equation is not balanced. {el}: {a} on the left, {b} on the right. Atom economy needs a balanced equation.', { el: keys[i], a: L[keys[i]] || 0, b: R[keys[i]] || 0 }) };
    return { sp: list };
  }

  S1.widgets.register('r2-1.atomeconomy', function (w) {
    var SETS = [
      { name: t('Ethanol'), routes: [
        { name: t('Hydration of ethene (addition)'), eq: 'C2H4(g) + H2O(g) -> C2H5OH(g)', want: 2 },
        { name: t('Fermentation of glucose'), eq: 'C6H12O6(aq) -> 2C2H5OH(aq) + 2CO2(g)', want: 1 } ] },
      { name: t('Chloroethane'), routes: [
        { name: t('Ethene + hydrogen chloride (addition)'), eq: 'C2H4(g) + HCl(g) -> C2H5Cl(g)', want: 2 },
        { name: t('Ethane + chlorine (substitution)'), eq: 'C2H6(g) + Cl2(g) -> C2H5Cl(g) + HCl(g)', want: 2 } ] },
      { name: t('Ethene'), routes: [
        { name: t('Dehydration of ethanol (elimination)'), eq: 'C2H5OH(g) -> C2H4(g) + H2O(g)', want: 1 },
        { name: t('Cracking of decane'), eq: 'C10H22(g) -> C8H18(g) + C2H4(g)', want: 2 } ] },
      { name: t('Hydrogen'), routes: [
        { name: t('Steam reforming of methane'), eq: 'CH4(g) + H2O(g) -> CO(g) + 3H2(g)', want: 3 },
        { name: t('Electrolysis of water'), eq: '2H2O(l) -> 2H2(g) + O2(g)', want: 1 } ] },
      { name: t('Iron'), routes: [
        { name: t('Reduction by carbon monoxide'), eq: 'Fe2O3(s) + 3CO(g) -> 2Fe(l) + 3CO2(g)', want: 2 },
        { name: t('Reduction by aluminium (thermite)'), eq: 'Fe2O3(s) + 2Al(s) -> 2Fe(l) + Al2O3(s)', want: 2 } ] },
      { name: t('Titanium'), routes: [
        { name: t('Reduction by magnesium'), eq: 'TiCl4(g) + 2Mg(l) -> Ti(s) + 2MgCl2(l)', want: 2 },
        { name: t('Reduction by sodium'), eq: 'TiCl4(g) + 4Na(l) -> Ti(s) + 4NaCl(l)', want: 2 } ] }
    ];
    var CUSTOM = 'custom';
    var opts = SETS.map(function (s, i) { return { value: i, label: s.name }; });
    opts.push({ value: CUSTOM, label: t('My own equation') });
    var pick = w.select({ label: t('Desired product'), options: opts, value: Number(w.options.start) || 0, onChange: function () { refresh(); } });
    var own = field(w.controls, { label: t('Balanced equation'), value: 'CaCO3 -> CaO + CO2', inputmode: 'text', wide: true, onInput: function () { refreshOwn(); } });
    var ownWant = w.select({ label: t('Desired product in your equation'), options: [{ value: 0, label: '-' }], value: 0, onChange: update });

    var box = el('div', { class: 'am-ae' }); w.stage.appendChild(box);
    var setA = w.readoutItem(t('Route 1 atom economy'));
    var setB = w.readoutItem(t('Route 2 atom economy'));
    var setV = w.readoutItem(t('Verdict'), { text: true });
    var ownParsed = null;

    function refreshOwn() {
      ownParsed = parseEquation(own.value);
      if (ownParsed.sp) {
        var list = [];
        ownParsed.sp.forEach(function (x, i) { if (x.side === 'p') list.push({ value: i, label: subDigits(x.f) }); });
        ownWant.setOptions(list);
      } else ownWant.setOptions([{ value: -1, label: '-' }]);
      update();
    }
    function refresh() {
      var isOwn = pick.value === CUSTOM;
      own.el.hidden = !isOwn; ownWant.el.hidden = !isOwn;
      if (isOwn) refreshOwn(); else update();
    }
    function routeBlock(title, spx, want) {
      var reac = spx.filter(function (x) { return x.side === 'r'; });
      var W = spx[want], Mw = W.c * Math.round(W.p.M * 100) / 100;
      var den = reac.reduce(function (s, x) { return s + x.c * Math.round(x.p.M * 100); }, 0) / 100;
      var ae = Mw / den * 100;
      var term = function (x) { return (x.c > 1 ? x.c + ' × ' : '') + x.p.M.toFixed(2); };
      var lhs = function (x) { return (x.c > 1 ? x.c + ' × ' : '') + '<i>M</i>(' + fm(x.f) + ')'; };
      var expr = function (list, v) {
        var a = list.map(lhs).join(' + '), b = list.map(term).join(' + ');
        return a + ' = ' + (b === v.toFixed(2) ? '' : b + ' = ') + v.toFixed(2) + ' g mol<sup>−1</sup>';
      };
      var div = el('div', { class: 'am-ae__route' });
      div.appendChild(el('h4', { class: 'am-ae__title', html: title }));
      div.appendChild(el('p', { class: 'am-eqline', html: htmlEq(spx) }));
      div.appendChild(el('p', { class: 'am-note', html: t('Desired product:') }));
      div.appendChild(el('div', { class: 'worked__math', html: expr([W], Mw) }));
      div.appendChild(el('p', { class: 'am-note', html: t('All reactants:') }));
      div.appendChild(el('div', { class: 'worked__math', html: expr(reac, den) }));
      div.appendChild(el('div', { class: 'worked__math', html: t('atom economy = {a} ÷ {b} × 100 = <b>{ae} %</b>', { a: Mw.toFixed(2), b: den.toFixed(2), ae: chem.fixed(ae, 1) }) }));
      var bar = el('div', { class: 'am-bar', role: 'img', 'aria-label': t('{p} % of the reactant mass ends up in the desired product and {q} % in other products', { p: chem.fixed(ae, 1), q: chem.fixed(100 - ae, 1) }) });
      var good = el('span', { class: 'am-bar__good' }); good.style.width = ae.toFixed(2) + '%';
      var waste = el('span', { class: 'am-bar__waste' }); waste.style.width = (100 - ae).toFixed(2) + '%';
      bar.appendChild(good); bar.appendChild(waste);
      div.appendChild(bar);
      div.appendChild(el('p', { class: 'am-bar__key', html: t('Filled part: desired product, {p} %. Empty part: other products (waste unless they can be used), {q} %.', { p: chem.fixed(ae, 1), q: chem.fixed(100 - ae, 1) }) }));
      box.appendChild(div);
      return ae;
    }
    function update() {
      box.innerHTML = '';
      if (pick.value === CUSTOM) {
        setB('—');
        if (!ownParsed || ownParsed.error) { box.appendChild(el('p', { class: 'am-note', html: ownParsed ? ownParsed.error : '' })); setA('—'); setV('—'); return; }
        var wi = Number(ownWant.value);
        if (!(wi >= 0) || !ownParsed.sp[wi]) { setA('—'); setV('—'); return; }
        var ae0 = routeBlock(t('Your equation'), ownParsed.sp, wi);
        setA(chem.fixed(ae0, 1) + ' %');
        setV(ae0 > 99.95 ? t('100 %: every reactant atom ends up in the desired product, as in an addition reaction.') : t('{q} % of the reactant mass ends up in other products.', { q: chem.fixed(100 - ae0, 1) }));
        return;
      }
      var set = SETS[Number(pick.value)], res = [];
      set.routes.forEach(function (r, i) {
        var parsed = parseEquation(r.eq);
        res.push(routeBlock(t('Route {n}: {name}', { n: i + 1, name: r.name }), parsed.sp, r.want));
      });
      setA(chem.fixed(res[0], 1) + ' %'); setB(chem.fixed(res[1], 1) + ' %');
      var better = res[0] > res[1] ? 0 : 1;
      setV(Math.abs(res[0] - res[1]) < 0.05 ? t('The two routes have the same atom economy.')
        : t('Route {n} has the higher atom economy, so less of the reactant mass is wasted. Yield, energy use, rate and the value of any by-product also matter.', { n: better + 1 }));
    }
    refresh();
  });
})();
