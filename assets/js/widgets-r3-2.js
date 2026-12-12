/* ==========================================================================
   Widgets for Reactivity 3.2 — Electron transfer reactions (SL and HL core,
   understandings 3.2.1–3.2.11).
   r3-2.oxstate       oxidation states in an equation: who is oxidized, who is
                      reduced, which species are the agents; plus a calculator
   r3-2.half          half-equation stepper (acidic or neutral solution) and a
                      "combine two halves" mode
   r3-2.displace      activity series displacement tester (metals and halogens)
   r3-2.voltaic       primary (voltaic) cell from two metal half-cells
   r3-2.electrolysis  electrolysis of a molten binary salt
   r3-2.organic       organic redox: alcohol oxidation, reduction, hydrogenation
   No E° values are used on this page: they are Additional HL (r3-2h).
   The metal order is the order of the activity series in the data booklet.
   Every user-visible string goes through t("English text", {vars}).
   ========================================================================== */
(function () {
  'use strict';
  var S1 = window.S1, chem = S1.chem, el = S1.util.el;
  var t = S1.t || function (s, v) { return v ? s.replace(/\{(\w+)\}/g, function (_, k) { return v[k]; }) : s; };
  var SVGNS = 'http://www.w3.org/2000/svg';
  var MINUS = '−';

  /* ---------- Small shared helpers ------------------------------------------- */
  function svgEl(tag, attrs, parent) {
    var n = document.createElementNS(SVGNS, tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { if (k === 'text') n.textContent = attrs[k]; else n.setAttribute(k, attrs[k]); });
    if (parent) parent.appendChild(n);
    return n;
  }
  function stxt(parent, x, y, str, cls, anchor) {
    return svgEl('text', { x: x, y: y, text: str, class: cls || 'r32-svg-label', 'text-anchor': anchor || 'middle' }, parent);
  }
  function arrowHead(parent, x, y, ang, size, fill) {
    var s = size || 9, a1 = ang + 2.6, a2 = ang - 2.6;
    return svgEl('path', { d: 'M' + x + ' ' + y + ' L' + (x + s * Math.cos(a1)) + ' ' + (y + s * Math.sin(a1)) + ' L' + (x + s * Math.cos(a2)) + ' ' + (y + s * Math.sin(a2)) + ' Z', fill: fill || 'var(--ink)' }, parent);
  }
  function arrowLine(parent, x1, y1, x2, y2, color, width) {
    var g = svgEl('g', {}, parent);
    svgEl('line', { x1: x1, y1: y1, x2: x2, y2: y2, stroke: color || 'var(--ink)', 'stroke-width': width || 2 }, g);
    arrowHead(g, x2, y2, Math.atan2(y2 - y1, x2 - x1), 10, color);
    return g;
  }
  /** Segmented button group. items: [{value, label}] → {value, set(v), el}. */
  function seg(w, label, items, value, onChange, parent) {
    var id = S1.util.uid('seg');
    var group = el('div', { class: 'seg r32-seg__group', role: 'group', 'aria-labelledby': id });
    var state = { value: value, buttons: [] };
    items.forEach(function (it) {
      var b = el('button', { class: 'seg__btn', type: 'button', 'aria-pressed': String(it.value === value), html: it.label });
      b.addEventListener('click', function () { if (b.disabled) return; state.set(it.value); if (onChange) onChange(it.value); });
      b._value = it.value;
      state.buttons.push(b);
      group.appendChild(b);
    });
    state.set = function (v) {
      state.value = v;
      state.buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b._value === v)); });
    };
    var wrap = el('div', { class: 'control r32-seg' }, [el('span', { class: 'control__label', id: id, html: label }), group]);
    (parent || w.controls).appendChild(wrap);
    state.el = wrap;
    return state;
  }
  /** Message box with a tone: 'ok' | 'bad' | 'warn' | 'info'. */
  function msgBox(parent) {
    var box = el('div', { class: 'r32-msg', hidden: true, role: 'status', 'aria-live': 'polite' });
    if (parent) parent.appendChild(box);
    return {
      el: box,
      show: function (tone, html) { box.hidden = false; box.setAttribute('data-tone', tone); box.innerHTML = html; },
      hide: function () { box.hidden = true; box.innerHTML = ''; }
    };
  }
  function p(html) { return '<p>' + html + '</p>'; }
  function f(s) { return '<span class="chem">' + chem.formula(s) + '</span>'; }
  function gcd(a, b) { return b ? gcd(b, a % b) : Math.abs(a); }
  function lcm(a, b) { return a / gcd(a, b) * b; }
  function signed(n) {
    if (Math.abs(n - Math.round(n)) < 1e-9) { n = Math.round(n); return n > 0 ? '+' + n : n < 0 ? MINUS + Math.abs(n) : '0'; }
    for (var d = 2; d <= 8; d++) {
      var k = n * d;
      if (Math.abs(k - Math.round(k)) < 1e-9) { k = Math.round(k); return (k > 0 ? '+' : MINUS) + Math.abs(k) + '/' + d; }
    }
    return (n > 0 ? '+' : MINUS) + Math.abs(n).toFixed(2);
  }
  var SUB = { 0: '₀', 1: '₁', 2: '₂', 3: '₃', 4: '₄', 5: '₅', 6: '₆', 7: '₇', 8: '₈', 9: '₉' };
  var SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '+': '⁺', '-': '⁻' };
  /** Plain-text formula with Unicode sub- and superscripts, for <option> labels and SVG text. */
  function uni(s) {
    s = s.replace(/->/g, '→');
    s = s.replace(/\^(\d*)([+-])/g, function (m, d, sg) { return d.split('').map(function (x) { return SUP[x]; }).join('') + SUP[sg]; });
    s = s.replace(/([A-Za-z\)\]])(\d+)/g, function (m, a, d) { return a + d.split('').map(function (x) { return SUB[x]; }).join(''); });
    s = s.replace(/([A-Za-z\)₀-₉])([+-])(?=\s|$|\(|,)/g, function (m, a, sg) { return a + SUP[sg]; });
    return s;
  }
  function term(c, sp) { return (c > 1 ? c : '') + sp; }
  function side(list) { return list.map(function (x) { return term(x.c, x.sp); }).join(' + '); }

  /* ==========================================================================
     1. Oxidation states in an equation, and an oxidation state calculator
     ========================================================================== */
  var G1 = ['Li', 'Na', 'K', 'Rb', 'Cs'], G2 = ['Be', 'Mg', 'Ca', 'Sr', 'Ba'], HAL = ['Cl', 'Br', 'I'];
  function isMetalFixed(e) { return G1.indexOf(e) > -1 || G2.indexOf(e) > -1 || e === 'Al'; }

  /** Oxidation states by the usual rules, solving for one unknown. Returns {os, why, unknown, error}. */
  function solveOS(str) {
    var pf = chem.parseFormula(str);
    if (!pf) return { error: t('This formula could not be read. Use element symbols with capital letters, and write a charge after a caret, for example SO4^2- or NH4+.') };
    var els = pf.order, n = pf.counts, q = pf.charge, os = {}, why = {};
    if (els.length === 1) {
      os[els[0]] = q / n[els[0]];
      why[els[0]] = q === 0 ? t('An element: the oxidation state is 0.') : t('All the atoms are the same, so the charge is shared equally between them.');
      return { os: os, why: why, order: els, unknown: null, charge: q, counts: n };
    }
    els.forEach(function (e) {
      if (e === 'F') { os.F = -1; why.F = t('Fluorine is always −1 in its compounds.'); }
      else if (G1.indexOf(e) > -1) { os[e] = 1; why[e] = t('A group 1 metal is always +1 in its compounds.'); }
      else if (G2.indexOf(e) > -1) { os[e] = 2; why[e] = t('A group 2 metal is always +2 in its compounds.'); }
      else if (e === 'Al') { os.Al = 3; why.Al = t('Aluminium is +3 in its compounds.'); }
    });
    if (n.H && os.H == null) {
      var onlyMetals = els.filter(function (e) { return e !== 'H'; }).every(isMetalFixed);
      if (onlyMetals) { os.H = -1; why.H = t('Hydrogen is −1 in a metal hydride.'); }
      else { os.H = 1; why.H = t('Hydrogen is +1 when it is bonded to a non-metal.'); }
    }
    if (n.O && os.O == null && !n.F) { os.O = -2; why.O = t('Oxygen is −2 in most compounds.'); }
    function unknowns() { return els.filter(function (e) { return os[e] == null; }); }
    function knownSum() { return els.reduce(function (s, e) { return s + (os[e] == null ? 0 : os[e] * n[e]); }, 0); }
    var u = unknowns();
    if (u.length > 1 && !n.O) {
      u.forEach(function (e) { if (HAL.indexOf(e) > -1 && u.length > 1) { os[e] = -1; why[e] = t('A halogen with no oxygen present is −1 (it is the more electronegative element here).'); } });
      u = unknowns();
    }
    if (u.length === 0 && Math.abs(knownSum() - q) > 1e-9 && os.O === -2) {
      delete os.O; why.O = t('The usual rules do not add up, so this is a peroxide: work oxygen out from the total.'); u = ['O'];
    }
    if (u.length === 0) {
      if (Math.abs(knownSum() - q) > 1e-9) return { error: t('The usual rules give a total that does not match the charge. This species needs more information than these rules give.') };
      return { os: os, why: why, order: els, unknown: null, charge: q, counts: n };
    }
    if (u.length > 1) return { error: t('This species has more than one element without a fixed rule ({list}). The calculator can only solve for one unknown.', { list: u.join(', ') }) };
    var x = u[0];
    os[x] = (q - knownSum()) / n[x];
    if (!why[x]) why[x] = t('Worked out from the total.');
    return { os: os, why: why, order: els, unknown: x, charge: q, counts: n };
  }

  S1.widgets.register('r3-2.oxstate', function (w) {
    // species: [formula, coefficient, side, {element: oxidation state}]; oa / ra: index of the agent, -1 = not redox
    var EQS = [
      { id: 'mgcu', label: 'Mg + Cu^2+ -> Mg^2+ + Cu', sp: [['Mg', 1, 'L', { Mg: 0 }], ['Cu^2+', 1, 'L', { Cu: 2 }], ['Mg^2+', 1, 'R', { Mg: 2 }], ['Cu', 1, 'R', { Cu: 0 }]], oa: 1, ra: 0 },
      { id: 'clbr', label: 'Cl2 + 2Br- -> 2Cl- + Br2', sp: [['Cl2', 1, 'L', { Cl: 0 }], ['Br-', 2, 'L', { Br: -1 }], ['Cl-', 2, 'R', { Cl: -1 }], ['Br2', 1, 'R', { Br: 0 }]], oa: 0, ra: 1 },
      { id: 'nacl', label: '2Na + Cl2 -> 2NaCl', sp: [['Na', 2, 'L', { Na: 0 }], ['Cl2', 1, 'L', { Cl: 0 }], ['NaCl', 2, 'R', { Na: 1, Cl: -1 }]], oa: 1, ra: 0 },
      { id: 'cuo', label: 'CuO + H2 -> Cu + H2O', sp: [['CuO', 1, 'L', { Cu: 2, O: -2 }], ['H2', 1, 'L', { H: 0 }], ['Cu', 1, 'R', { Cu: 0 }], ['H2O', 1, 'R', { H: 1, O: -2 }]], oa: 0, ra: 1 },
      { id: 'znhcl', label: 'Zn + 2HCl -> ZnCl2 + H2', sp: [['Zn', 1, 'L', { Zn: 0 }], ['HCl', 2, 'L', { H: 1, Cl: -1 }], ['ZnCl2', 1, 'R', { Zn: 2, Cl: -1 }], ['H2', 1, 'R', { H: 0 }]], oa: 1, ra: 0 },
      { id: 'fei', label: '2Fe^3+ + 2I- -> 2Fe^2+ + I2', sp: [['Fe^3+', 2, 'L', { Fe: 3 }], ['I-', 2, 'L', { I: -1 }], ['Fe^2+', 2, 'R', { Fe: 2 }], ['I2', 1, 'R', { I: 0 }]], oa: 0, ra: 1 },
      { id: 'mno4', label: 'MnO4- + 5Fe^2+ + 8H+ -> Mn^2+ + 5Fe^3+ + 4H2O', sp: [['MnO4-', 1, 'L', { Mn: 7, O: -2 }], ['Fe^2+', 5, 'L', { Fe: 2 }], ['H+', 8, 'L', { H: 1 }], ['Mn^2+', 1, 'R', { Mn: 2 }], ['Fe^3+', 5, 'R', { Fe: 3 }], ['H2O', 4, 'R', { H: 1, O: -2 }]], oa: 0, ra: 1 },
      { id: 'cr2o7', label: 'Cr2O7^2- + 3SO3^2- + 8H+ -> 2Cr^3+ + 3SO4^2- + 4H2O', sp: [['Cr2O7^2-', 1, 'L', { Cr: 6, O: -2 }], ['SO3^2-', 3, 'L', { S: 4, O: -2 }], ['H+', 8, 'L', { H: 1 }], ['Cr^3+', 2, 'R', { Cr: 3 }], ['SO4^2-', 3, 'R', { S: 6, O: -2 }], ['H2O', 4, 'R', { H: 1, O: -2 }]], oa: 0, ra: 1 },
      { id: 'h2o2', label: '2H2O2 -> 2H2O + O2', sp: [['H2O2', 2, 'L', { H: 1, O: -1 }], ['H2O', 2, 'R', { H: 1, O: -2 }], ['O2', 1, 'R', { O: 0 }]], oa: 0, ra: 0 },
      { id: 'neut', label: 'NaOH + HCl -> NaCl + H2O', sp: [['NaOH', 1, 'L', { Na: 1, O: -2, H: 1 }], ['HCl', 1, 'L', { H: 1, Cl: -1 }], ['NaCl', 1, 'R', { Na: 1, Cl: -1 }], ['H2O', 1, 'R', { H: 1, O: -2 }]], oa: -1, ra: -1 },
      { id: 'caco3', label: 'CaCO3 -> CaO + CO2', sp: [['CaCO3', 1, 'L', { Ca: 2, C: 4, O: -2 }], ['CaO', 1, 'R', { Ca: 2, O: -2 }], ['CO2', 1, 'R', { C: 4, O: -2 }]], oa: -1, ra: -1 }
    ];
    var mode = 'eq', eq = EQS[0], showOS = false, stepIdx = 0;

    var modeSeg = seg(w, t('Mode'), [{ value: 'eq', label: t('Equations') }, { value: 'calc', label: t('Calculator') }], mode, function (v) { mode = v; render(); });
    var pick = w.select({ label: t('Equation'), options: EQS.map(function (e) { return { value: e.id, label: uni(e.label) }; }), value: eq.id, onChange: function (v) { eq = EQS.filter(function (e) { return e.id === v; })[0]; showOS = false; render(); } });
    var toggle = w.button(t('Show oxidation states'), function () { showOS = !showOS; drawEq(); });
    var box = el('div', { class: 'r32-ox' });
    w.stage.appendChild(box);
    var setA = w.readoutItem(t('Oxidation states'), { text: true });
    var setB = w.readoutItem(t('Result'), { text: true });
    void modeSeg;

    function changes(e) {
      var L = {}, R = {};
      e.sp.forEach(function (s) {
        Object.keys(s[3]).forEach(function (k) {
          var bag = s[2] === 'L' ? L : R; bag[k] = bag[k] || [];
          if (bag[k].indexOf(s[3][k]) < 0) bag[k].push(s[3][k]);
        });
      });
      var out = [];
      Object.keys(L).forEach(function (k) {
        var a = L[k].slice().sort(), b = (R[k] || []).slice().sort();
        if (a.join() === b.join()) return;
        var kind;
        if (a.length === 1 && b.every(function (x) { return x > a[0]; })) kind = 'ox';
        else if (a.length === 1 && b.every(function (x) { return x < a[0]; })) kind = 'red';
        else kind = 'both';
        out.push({ el: k, from: a, to: b, kind: kind });
      });
      return out;
    }
    function changeText(c) {
      var s = c.el + ': ' + c.from.map(signed).join(t(' and ')) + ' → ' + c.to.map(signed).join(t(' and '));
      if (c.kind === 'ox') return s + ' ' + t('(increases: oxidized)');
      if (c.kind === 'red') return s + ' ' + t('(decreases: reduced)');
      return s + ' ' + t('(goes both up and down: the same species is both oxidized and reduced)');
    }
    function drawEq() {
      toggle.textContent = showOS ? t('Hide oxidation states') : t('Show oxidation states');
      var row = box.querySelector('.r32-eqrow');
      if (!row) return;
      row.innerHTML = '';
      var leftDone = false;
      eq.sp.forEach(function (s, i) {
        if (s[2] === 'R' && !leftDone) { leftDone = true; row.appendChild(el('span', { class: 'r32-eqrow__op', html: '→' })); }
        else if (i > 0) row.appendChild(el('span', { class: 'r32-eqrow__op', html: '+' }));
        var pf = chem.parseFormula(s[0]);
        var osLine = pf.order.map(function (k) { return '<span class="nowrap">' + k + ' ' + signed(s[3][k]) + '</span>'; }).join(' ');
        row.appendChild(el('span', { class: 'r32-card' }, [
          el('span', { class: 'r32-card__f', html: (s[1] > 1 ? '<span class="r32-coef">' + s[1] + '</span>' : '') + f(s[0]) }),
          el('span', { class: 'r32-card__os', html: showOS ? osLine : '&nbsp;' })
        ]));
      });
      setA(showOS ? eq.sp.map(function (s) { var pf = chem.parseFormula(s[0]); return uni(s[0]) + ': ' + pf.order.map(function (k) { return k + ' ' + signed(s[3][k]); }).join(', '); }).join('; ') : t('Hidden. Work them out, then press “Show oxidation states”.'));
    }
    function wrongMsg(e, chosen, want) {
      var ch = changes(e);
      if (chosen === 'none') return t('Look again: at least one oxidation state changes, so this is a redox reaction.');
      if (e.oa < 0) return t('No oxidation state changes in this reaction, so nothing is oxidized or reduced. Show the oxidation states to check.');
      var s = e.sp[chosen], moved = ch.filter(function (c) { return s[3][c.el] != null && c.from.indexOf(s[3][c.el]) > -1; });
      if (!moved.length) return t('No oxidation state in {sp} changes. It takes part, but it is neither oxidized nor reduced, so it is not an agent.', { sp: f(s[0]) });
      if (want === 'oa') return t('{sp} loses electrons: its oxidation state goes up. It is oxidized, so it is the reducing agent.', { sp: f(s[0]) });
      return t('{sp} gains electrons: its oxidation state goes down. It is reduced, so it is the oxidizing agent.', { sp: f(s[0]) });
    }
    function ask(parent, which) {
      var e = eq, step = el('div', { class: 'r32-step' });
      step.appendChild(el('p', { class: 'r32-q', html: which === 'oa' ? t('Step 1. Which reactant is the oxidizing agent?') : t('Step 2. Which reactant is the reducing agent?') }));
      var row = el('div', { class: 'btn-row' }), fb = msgBox();
      var seen = {};
      var opts = [];
      e.sp.forEach(function (s, i) { if (s[2] === 'L' && !seen[s[0]]) { seen[s[0]] = 1; opts.push({ v: i, html: f(s[0]) }); } });
      opts.push({ v: 'none', html: t('None: not a redox reaction') });
      var answer = which === 'oa' ? e.oa : e.ra;
      opts.forEach(function (o) {
        var b = el('button', { class: 'btn btn--small', type: 'button', html: o.html });
        b.addEventListener('click', function () {
          var right = (o.v === 'none' && answer < 0) || o.v === answer;
          if (!right) { fb.show('bad', p(wrongMsg(e, o.v, which))); return; }
          Array.prototype.forEach.call(row.children, function (c) { c.disabled = true; });
          b.setAttribute('aria-pressed', 'true');
          if (answer < 0) {
            fb.show('ok', p(t('Right. No oxidation state changes, so this is not a redox reaction. There is no oxidizing agent and no reducing agent.')));
            finish(); return;
          }
          var s = e.sp[answer];
          if (which === 'oa') {
            fb.show('ok', p(e.ra === e.oa ? t('Right. {sp} is the oxidizing agent: some of its atoms are reduced.', { sp: f(s[0]) }) : t('Right. {sp} is the oxidizing agent. It gains electrons and is itself reduced.', { sp: f(s[0]) })));
            ask(parent, 'ra');
          } else {
            fb.show('ok', p(e.ra === e.oa ? t('Right. {sp} is also the reducing agent: other atoms of the same species are oxidized. This is called disproportionation.', { sp: f(s[0]) }) : t('Right. {sp} is the reducing agent. It loses electrons and is itself oxidized.', { sp: f(s[0]) })));
            finish();
          }
        });
        row.appendChild(b);
      });
      step.appendChild(row); step.appendChild(fb.el);
      parent.appendChild(step);
    }
    function finish() {
      var ch = changes(eq);
      if (!showOS) { showOS = true; drawEq(); }
      setB(ch.length ? ch.map(changeText).join('; ') : t('No oxidation state changes: not a redox reaction.'));
      stepIdx++;
    }
    function renderEq() {
      box.appendChild(el('div', { class: 'r32-eqrow', 'data-i18n': 'off' }));
      drawEq();
      setB(t('Answer the questions below.'));
      ask(box, 'oa');
    }
    function renderCalc() {
      setA(t('Type a formula and press Find.'));
      setB('—');
      var id = S1.util.uid('r32f');
      var input = el('input', { class: 'input r32-forminput', type: 'text', id: id, autocomplete: 'off', spellcheck: 'false', value: 'Cr2O7^2-' });
      var btn = el('button', { class: 'btn btn--small btn--primary', type: 'button', html: t('Find oxidation states') });
      box.appendChild(el('p', { html: t('Type a formula. Write a charge after a caret: {a}, {b}, {c}.', { a: '<code>SO4^2-</code>', b: '<code>NH4+</code>', c: '<code>Fe^3+</code>' }) }));
      box.appendChild(el('div', { class: 'btn-row' }, [el('label', { for: id, html: t('Formula') }), input, btn]));
      var ex = el('div', { class: 'btn-row r32-gap' }, [el('span', { class: 'small muted', html: t('Examples:') })]);
      ['KMnO4', 'NH4+', 'H2O2', 'NaH', 'ClO3-', 'S2O3^2-', 'Fe3O4', 'OF2'].forEach(function (s) {
        var b = el('button', { class: 'btn btn--small btn--quiet', type: 'button', html: f(s) });
        b.addEventListener('click', function () { input.value = s; run(); });
        ex.appendChild(b);
      });
      box.appendChild(ex);
      var out = msgBox(box);
      function run() {
        var r = solveOS(input.value.trim());
        if (r.error) { out.show('warn', p(r.error)); setA('—'); setB('—'); return; }
        var lines = r.order.map(function (k) {
          return '<li><b>' + k + ' ' + signed(r.os[k]) + '</b> — ' + r.why[k] + '</li>';
        }).join('');
        var html = p(t('Species: {sp}. Total of the oxidation states = {q}.', { sp: f(input.value.trim()), q: signed(r.charge) })) + '<ul>' + lines + '</ul>';
        if (r.unknown) {
          var terms = r.order.map(function (k) { return (r.counts[k] > 1 ? r.counts[k] : '') + (k === r.unknown ? '<i>x</i>' : '(' + signed(r.os[k]) + ')'); }).join(' + ');
          html += '<div class="worked__math" data-i18n="off">' + terms + ' = ' + signed(r.charge) + '</div>';
          html += p(t('So the oxidation state of {el} is {x}.', { el: r.unknown, x: '<b>' + signed(r.os[r.unknown]) + '</b>' }));
          if (Math.abs(r.os[r.unknown] - Math.round(r.os[r.unknown])) > 1e-9) html += p(t('A fraction means an average: the atoms of {el} in this species are not all in the same oxidation state.', { el: r.unknown }));
        }
        out.show('ok', html);
        setA(r.order.map(function (k) { return k + ' ' + signed(r.os[k]); }).join(', '));
        setB(r.unknown ? t('Solved for {el}', { el: r.unknown }) : t('All values come straight from the rules.'));
      }
      btn.addEventListener('click', run);
      input.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') run(); });
    }
    function render() {
      box.innerHTML = '';
      pick.el.hidden = mode !== 'eq'; toggle.hidden = mode !== 'eq';
      if (mode === 'eq') renderEq(); else renderCalc();
    }
    render();
  });

  /* ==========================================================================
     2. Half-equation stepper (acidic or neutral solution)
     ========================================================================== */
  var REDS = [['MnO4-', 'Mn^2+'], ['Cr2O7^2-', 'Cr^3+'], ['NO3-', 'NO'], ['NO3-', 'NO2'], ['H2O2', 'H2O'], ['SO4^2-', 'SO2'], ['IO3-', 'I2'], ['PbO2', 'Pb^2+'], ['VO2+', 'VO^2+'], ['Cl2', 'Cl-'], ['Fe^3+', 'Fe^2+'], ['Cu^2+', 'Cu']];
  var OXS = [['Fe^2+', 'Fe^3+'], ['I-', 'I2'], ['Br-', 'Br2'], ['SO3^2-', 'SO4^2-'], ['SO2', 'SO4^2-'], ['H2O2', 'O2'], ['C2O4^2-', 'CO2'], ['Zn', 'Zn^2+'], ['Mg', 'Mg^2+'], ['CH3CH2OH', 'CH3COOH']];

  /** Balance A → B in acidic solution. Returns the stages and the final half-equation. */
  function balanceHalf(A, B) {
    var pa = chem.parseFormula(A), pb = chem.parseFormula(B);
    var X = pa.order.filter(function (e) { return e !== 'O' && e !== 'H'; })[0] || 'O';
    var na = pa.counts[X], nb = pb.counts[X], L = lcm(na, nb), a = L / na, b = L / nb;
    var oL = a * (pa.counts.O || 0), oR = b * (pb.counts.O || 0), wat = Math.abs(oL - oR), watSide = oL > oR ? 'R' : 'L';
    var hL = a * (pa.counts.H || 0) + (watSide === 'L' ? 2 * wat : 0), hR = b * (pb.counts.H || 0) + (watSide === 'R' ? 2 * wat : 0);
    var hp = Math.abs(hL - hR), hSide = hL > hR ? 'R' : 'L';
    var qL = a * pa.charge + (hSide === 'L' ? hp : 0), qR = b * pb.charge + (hSide === 'R' ? hp : 0);
    var e = Math.abs(qL - qR), eSide = qL > qR ? 'L' : 'R';
    function build(stage) {
      var Ls = [{ sp: A, c: stage >= 1 ? a : 1 }], Rs = [{ sp: B, c: stage >= 1 ? b : 1 }];
      if (stage >= 2 && wat) (watSide === 'L' ? Ls : Rs).push({ sp: 'H2O', c: wat });
      if (stage >= 3 && hp) (hSide === 'L' ? Ls : Rs).push({ sp: 'H+', c: hp });
      if (stage >= 4 && e) (eSide === 'L' ? Ls : Rs).push({ sp: 'e-', c: e });
      return { L: Ls, R: Rs };
    }
    return { A: A, B: B, X: X, a: a, b: b, wat: wat, watSide: watSide, hp: hp, hSide: hSide, e: e, eSide: eSide,
      kind: e === 0 ? 'none' : eSide === 'L' ? 'reduction' : 'oxidation', build: build, final: build(4) };
  }
  function tally(stage) {
    var c = {}, order = [], q = 0;
    stage.forEach(function (x) {
      if (x.sp === 'e-') { q -= x.c; return; }
      var pf = chem.parseFormula(x.sp);
      pf.order.forEach(function (k) { if (!(k in c)) { c[k] = 0; order.push(k); } c[k] += pf.counts[k] * x.c; });
      q += pf.charge * x.c;
    });
    return { c: c, order: order, q: q };
  }
  function eqHtml(st) { return f(side(st.L) + ' -> ' + side(st.R)); }

  S1.widgets.register('r3-2.half', function (w) {
    var ALL = REDS.concat(OXS);
    var mode = 'balance', cur = ALL[0], stage = 0, redPick = REDS[0], oxPick = OXS[0];
    seg(w, t('Mode'), [{ value: 'balance', label: t('Balance a half-equation') }, { value: 'combine', label: t('Combine two halves') }], mode, function (v) { mode = v; render(); });
    function key(h) { return h[0] + '>' + h[1]; }
    function find(list, k) { return list.filter(function (h) { return key(h) === k; })[0]; }
    var pick = w.select({ label: t('Change'), options: ALL.map(function (h) { return { value: key(h), label: uni(h[0] + ' -> ' + h[1]) }; }), value: key(cur), onChange: function (v) { cur = find(ALL, v); stage = 0; render(); } });
    var pickR = w.select({ label: t('Reduction half'), options: REDS.map(function (h) { return { value: key(h), label: uni(h[0] + ' -> ' + h[1]) }; }), value: key(redPick), onChange: function (v) { redPick = find(REDS, v); render(); } });
    var pickO = w.select({ label: t('Oxidation half'), options: OXS.map(function (h) { return { value: key(h), label: uni(h[0] + ' -> ' + h[1]) }; }), value: key(oxPick), onChange: function (v) { oxPick = find(OXS, v); render(); } });
    var back = w.button(t('Back'), function () { if (stage > 0) { stage--; render(); } });
    var next = w.button(t('Next step'), function () { if (stage < 4) { stage++; render(); } }, { primary: true });
    var box = el('div', { class: 'r32-half' });
    w.stage.appendChild(box);
    var setEq = w.readoutItem(t('Equation'), { text: true });
    var setBal = w.readoutItem(t('Balance check'), { text: true });

    function stepText(r, s) {
      if (s === 0) return t('Start with the species that changes. Write it on the left and what it becomes on the right. The solution is acidic or neutral, so you may add {w} and {h}.', { w: f('H2O'), h: f('H+') });
      if (s === 1) return r.X === 'O' ? t('Step 1. There is no element other than O and H, so balance the oxygen atoms with the coefficients of the two species.') + (r.a === 1 && r.b === 1 ? ' ' + t('They already balance.') : '') :
        (r.a === 1 && r.b === 1 ? t('Step 1. Balance the atoms that are not O or H. There is one {x} atom on each side already.', { x: r.X }) : t('Step 1. Balance the atoms that are not O or H: put {a} in front of {A} and {b} in front of {B}, so there are {n} {x} atoms on each side.', { a: r.a, b: r.b, A: f(r.A), B: f(r.B), n: r.a * chem.parseFormula(r.A).counts[r.X], x: r.X }));
      if (s === 2) return r.wat ? t('Step 2. Balance oxygen by adding {w} to the side that is short of oxygen: {n} {w} on the {side}.', { w: f('H2O'), n: r.wat, side: r.watSide === 'L' ? t('left') : t('right') }) : t('Step 2. The oxygen atoms already balance (or there are none), so no {w} is needed.', { w: f('H2O') });
      if (s === 3) return r.hp ? t('Step 3. Balance hydrogen by adding {h} to the side that is short of hydrogen: {n} {h} on the {side}.', { h: f('H+'), n: r.hp, side: r.hSide === 'L' ? t('left') : t('right') }) : t('Step 3. The hydrogen atoms already balance (or there are none), so no {h} is needed.', { h: f('H+') });
      return t('Step 4. Balance the charge by adding electrons to the more positive side: {n} e− on the {side}. Electrons {gain}, so this is {kind}.', { n: r.e, side: r.eSide === 'L' ? t('left') : t('right'), gain: r.eSide === 'L' ? t('are gained') : t('are lost'), kind: r.kind === 'reduction' ? t('a reduction') : t('an oxidation') });
    }
    function tallyTable(st) {
      var a = tally(st.L), b = tally(st.R), order = a.order.slice();
      b.order.forEach(function (k) { if (order.indexOf(k) < 0) order.push(k); });
      var rows = order.map(function (k) {
        var ok = (a.c[k] || 0) === (b.c[k] || 0);
        return '<tr><th scope="row">' + k + '</th><td class="num">' + (a.c[k] || 0) + '</td><td class="num">' + (b.c[k] || 0) + '</td><td>' + (ok ? t('balanced') : t('not balanced')) + '</td></tr>';
      });
      var okq = a.q === b.q;
      rows.push('<tr><th scope="row">' + t('charge') + '</th><td class="num">' + signed(a.q) + '</td><td class="num">' + signed(b.q) + '</td><td>' + (okq ? t('balanced') : t('not balanced')) + '</td></tr>');
      var allOk = order.every(function (k) { return (a.c[k] || 0) === (b.c[k] || 0); });
      return { html: '<div class="table-scroll"><table class="data r32-tally"><caption>' + t('Count on each side') + '</caption><thead><tr><th scope="col">' + t('Atom') + '</th><th scope="col" class="num">' + t('Left') + '</th><th scope="col" class="num">' + t('Right') + '</th><th scope="col">' + t('Check') + '</th></tr></thead><tbody>' + rows.join('') + '</tbody></table></div>', atoms: allOk, charge: okq };
    }
    function renderBalance() {
      var r = balanceHalf(cur[0], cur[1]), st = r.build(stage);
      box.appendChild(el('div', { class: 'r32-bigeq', 'data-i18n': 'off', html: eqHtml(st) }));
      box.appendChild(el('p', { class: 'r32-steptext', html: stepText(r, stage) }));
      var tb = tallyTable(st);
      box.appendChild(el('div', { html: tb.html }));
      var dots = el('p', { class: 'small muted', html: t('Stage {i} of 4', { i: stage }) });
      box.appendChild(dots);
      back.disabled = stage === 0; next.disabled = stage === 4;
      setEq(uni(side(st.L) + ' -> ' + side(st.R)));
      setBal(tb.atoms && tb.charge ? t('Atoms and charge balance.') : tb.atoms ? t('Atoms balance; charge does not yet.') : t('Not balanced yet.'));
    }
    function renderCombine() {
      var r1 = balanceHalf(redPick[0], redPick[1]), r2 = balanceHalf(oxPick[0], oxPick[1]);
      var Lc = lcm(r1.e, r2.e), m1 = Lc / r1.e, m2 = Lc / r2.e;
      var net = {}, order = [];
      function addSide(list, sign, m) { list.forEach(function (x) { if (!(x.sp in net)) { net[x.sp] = 0; order.push(x.sp); } net[x.sp] += sign * m * x.c; }); }
      addSide(r1.final.L, -1, m1); addSide(r2.final.L, -1, m2); addSide(r1.final.R, 1, m1); addSide(r2.final.R, 1, m2);
      function rank(sp) { return sp === 'H2O' ? 1 : sp === 'H+' ? 2 : sp === 'e-' ? 3 : 0; }
      var sorted = order.slice().sort(function (x, y) { return rank(x) - rank(y) || order.indexOf(x) - order.indexOf(y); });
      var Lt = [], Rt = [];
      sorted.forEach(function (sp) { var v = net[sp]; if (v < 0) Lt.push({ sp: sp, c: -v }); else if (v > 0) Rt.push({ sp: sp, c: v }); });
      function mult(st, m) { return { L: st.L.map(function (x) { return { sp: x.sp, c: x.c * m }; }), R: st.R.map(function (x) { return { sp: x.sp, c: x.c * m }; }) }; }
      var lines = [
        '<h4 class="r32-h4">' + t('1. Balance each half-equation') + '</h4>',
        '<div class="r32-line" data-i18n="off">' + eqHtml(r1.final) + '</div>',
        '<div class="r32-line" data-i18n="off">' + eqHtml(r2.final) + '</div>',
        '<h4 class="r32-h4">' + t('2. Make the electrons equal: {n} e− in each', { n: Lc }) + '</h4>',
        p(t('Multiply the reduction by {a} and the oxidation by {b}.', { a: m1, b: m2 })),
        '<div class="r32-line" data-i18n="off">' + eqHtml(mult(r1.final, m1)) + '</div>',
        '<div class="r32-line" data-i18n="off">' + eqHtml(mult(r2.final, m2)) + '</div>',
        '<h4 class="r32-h4">' + t('3. Add them and cancel what appears on both sides') + '</h4>',
        p(t('The electrons cancel completely. Any {w} and {h} that appear on both sides cancel too.', { w: f('H2O'), h: f('H+') })),
        '<div class="r32-bigeq" data-i18n="off">' + f(side(Lt) + ' -> ' + side(Rt)) + '</div>'
      ];
      box.innerHTML = lines.join('');
      setEq(uni(side(Lt) + ' -> ' + side(Rt)));
      setBal(t('{n} electrons are transferred in the equation as written.', { n: Lc }));
    }
    function render() {
      box.innerHTML = '';
      var bal = mode === 'balance';
      pick.el.hidden = !bal; back.hidden = !bal; next.hidden = !bal;
      pickR.el.hidden = bal; pickO.el.hidden = bal;
      if (bal) renderBalance(); else renderCombine();
    }
    render();
  });

  /* ==========================================================================
     3. Activity series: displacement tester (metals and halogens)
     ========================================================================== */
  var METALS = ['Mg', 'Zn', 'Fe', 'Pb', 'Cu', 'Ag'];                 // most reactive first (data booklet order)
  var ION = { Mg: 'Mg^2+', Zn: 'Zn^2+', Fe: 'Fe^2+', Pb: 'Pb^2+', Cu: 'Cu^2+', Ag: 'Ag+', Ni: 'Ni^2+' };
  var CHG = { Mg: 2, Zn: 2, Fe: 2, Pb: 2, Cu: 2, Ag: 1, Ni: 2 };
  var HALS = ['Cl', 'Br', 'I'];

  function displaceEq(m, n) {
    var a = CHG[m], b = CHG[n], L = lcm(a, b), cm = L / a, cn = L / b;
    return { full: term(cm, m) + ' + ' + term(cn, ION[n]) + ' -> ' + term(cm, ION[m]) + ' + ' + term(cn, n),
      ox: m + ' -> ' + ION[m] + ' + ' + term(a, 'e-'), red: ION[n] + ' + ' + term(b, 'e-') + ' -> ' + n };
  }

  S1.widgets.register('r3-2.displace', function (w) {
    var NAMES = {
      Mg: t('magnesium'), Zn: t('zinc'), Fe: t('iron'), Pb: t('lead'), Cu: t('copper'), Ag: t('silver'),
      Cl: t('chlorine'), Br: t('bromine'), I: t('iodine')
    };
    var SOLN = { Mg: t('magnesium sulfate'), Zn: t('zinc sulfate'), Fe: t('iron(II) sulfate'), Pb: t('lead(II) nitrate'), Cu: t('copper(II) sulfate'), Ag: t('silver nitrate') };
    var HSOLN = { Cl: t('potassium chloride'), Br: t('potassium bromide'), I: t('potassium iodide') };
    var DEPOSIT = { Zn: t('a grey coating of zinc forms on the metal'), Fe: t('a dark grey coating of iron forms on the metal'), Pb: t('grey crystals of lead form on the metal'), Cu: t('a red-brown coating of copper forms on the metal'), Ag: t('shiny grey crystals of silver grow on the metal') };
    var mode = 'metal', metal = 'Zn', ionM = 'Cu', hal = 'Cl', halide = 'Br', grid = false;
    seg(w, t('Test'), [{ value: 'metal', label: t('Metals') }, { value: 'hal', label: t('Halogens') }], mode, function (v) { mode = v; render(); });
    var selM = w.select({ label: t('Metal'), options: METALS.map(function (m) { return { value: m, label: m + ' (' + NAMES[m] + ')' }; }), value: metal, onChange: function (v) { metal = v; render(); } });
    var selI = w.select({ label: t('Solution'), options: METALS.map(function (m) { return { value: m, label: uni(ION[m]) + ' (' + SOLN[m] + ')' }; }), value: ionM, onChange: function (v) { ionM = v; render(); } });
    var selH = w.select({ label: t('Halogen (aqueous)'), options: HALS.map(function (h) { return { value: h, label: uni(h + '2') + ' (' + NAMES[h] + ')' }; }), value: hal, onChange: function (v) { hal = v; render(); } });
    var selX = w.select({ label: t('Halide solution'), options: HALS.map(function (h) { return { value: h, label: uni(h + '-') + ' (' + HSOLN[h] + ')' }; }), value: halide, onChange: function (v) { halide = v; render(); } });
    var gridBtn = w.button(t('Show results grid'), function () { grid = !grid; render(); });

    var wrap = el('div', { class: 'r32-disp' });
    w.stage.appendChild(wrap);
    var setR = w.readoutItem(t('Reaction?'), { text: true });
    var setE = w.readoutItem(t('Ionic equation'), { text: true });
    var setO = w.readoutItem(t('What you would see'), { text: true });

    function tube(svg, x, reacting, metalLabel, solLabel, deposit) {
      svgEl('path', { d: 'M' + (x - 40) + ' 30 L' + (x - 40) + ' 210 Q' + (x - 40) + ' 250 ' + x + ' 250 Q' + (x + 40) + ' 250 ' + (x + 40) + ' 210 L' + (x + 40) + ' 30', fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2 }, svg);
      svgEl('path', { d: 'M' + (x - 38) + ' 90 L' + (x - 38) + ' 210 Q' + (x - 38) + ' 248 ' + x + ' 248 Q' + (x + 38) + ' 248 ' + (x + 38) + ' 210 L' + (x + 38) + ' 90 Z', fill: 'var(--accent-soft)' }, svg);
      svgEl('line', { x1: x - 38, y1: 90, x2: x + 38, y2: 90, stroke: 'var(--accent)', 'stroke-width': 1.5 }, svg);
      if (metalLabel) {
        svgEl('rect', { x: x - 9, y: 10, width: 18, height: 200, fill: 'var(--surface-2)', stroke: 'var(--ink-2)', 'stroke-width': 1.5 }, svg);
        if (deposit) for (var k = 0; k < 9; k++) {
          svgEl('circle', { cx: x - 10 + (k % 2) * 20, cy: 110 + k * 11, r: 4.5, fill: 'var(--ink-2)' }, svg);
        }
      }
      if (metalLabel) stxt(svg, x, 275, metalLabel, 'r32-svg-label');
      stxt(svg, x, 295, solLabel, 'r32-svg-note');
    }
    function drawMetal() {
      var svg = svgEl('svg', { viewBox: '0 0 360 310', class: 'r32-tube', role: 'img' }, wrap);
      var same = metal === ionM, react = METALS.indexOf(metal) < METALS.indexOf(ionM);
      svg.setAttribute('aria-label', t('Test tube: a strip of {m} in a solution containing {i} ions. {r}', { m: NAMES[metal], i: uni(ION[ionM]), r: react ? t('A deposit forms on the strip.') : t('Nothing changes.') }));
      tube(svg, 90, react, t('{m} strip', { m: metal }), t('{i}(aq)', { i: uni(ION[ionM]) }), react);
      if (react) stxt(svg, 165, 150, t('deposit of {n}', { n: ionM }), 'r32-svg-note', 'start');
      // activity ladder
      stxt(svg, 285, 22, t('More reactive'), 'r32-svg-note');
      METALS.forEach(function (m, i) {
        var y = 50 + i * 36, mark = m === metal ? t('metal') : m === ionM ? t('ion') : '';
        svgEl('rect', { x: 255, y: y - 15, width: 60, height: 28, fill: mark ? 'var(--accent-soft)' : 'var(--surface)', stroke: mark ? 'var(--accent)' : 'var(--line-strong)', 'stroke-width': mark ? 2 : 1 }, svg);
        stxt(svg, 285, y + 5, m, 'r32-svg-label');
        if (mark) stxt(svg, 250, y + 5, mark, 'r32-svg-note', 'end');
      });
      arrowLine(svg, 330, 268, 330, 40, 'var(--ink-3)', 1.5);
      stxt(svg, 285, 290, t('Less reactive'), 'r32-svg-note');
      if (same) {
        setR(t('No reaction: the metal and the metal ion are the same element.'));
        setE('—'); setO(t('No change.'));
        return;
      }
      if (react) {
        var d = displaceEq(metal, ionM);
        setR(t('Yes. {m} is above {n} in the activity series, so {m} atoms lose electrons to {i} ions. {m} is oxidized and {i} is reduced.', { m: metal, n: ionM, i: uni(ION[ionM]) }));
        setE(uni(d.full) + ' (' + t('oxidation') + ': ' + uni(d.ox) + '; ' + t('reduction') + ': ' + uni(d.red) + ')');
        var obs = [DEPOSIT[ionM]];
        if (ionM === 'Cu') obs.push(t('the blue colour of the solution fades'));
        if (ionM === 'Fe') obs.push(t('the pale green colour of the solution fades'));
        if (metal === 'Cu') obs.push(t('the solution slowly turns blue as copper(II) ions form'));
        if (metal === 'Fe') obs.push(t('the solution may turn pale green as iron(II) ions form'));
        obs.push(t('the {m} strip slowly gets thinner', { m: NAMES[metal] }));
        setO(obs.join('; ') + '.');
      } else {
        setR(t('No. {m} is below {n} in the activity series, so it cannot reduce {i} ions.', { m: metal, n: ionM, i: uni(ION[ionM]) }));
        setE(t('No reaction'));
        setO(t('No change: the strip stays the same and so does the solution.'));
      }
    }
    function drawHal() {
      var svg = svgEl('svg', { viewBox: '0 0 360 310', class: 'r32-tube', role: 'img' }, wrap);
      var same = hal === halide, react = HALS.indexOf(hal) < HALS.indexOf(halide);
      svg.setAttribute('aria-label', t('Test tube: aqueous {h} added to a solution of {x} ions.', { h: NAMES[hal], x: uni(halide + '-') }));
      tube(svg, 90, react, '', t('{h} + {x}', { h: uni(hal + '2(aq)'), x: uni(halide + '-(aq)') }), false);
      if (react) stxt(svg, 90, 170, t('{x} forms', { x: uni(halide + '2') }), 'r32-svg-label');
      stxt(svg, 285, 22, t('Stronger oxidizing agent'), 'r32-svg-note');
      HALS.forEach(function (h, i) {
        var y = 70 + i * 60, mark = h === hal ? t('halogen') : h === halide ? t('halide') : '';
        svgEl('rect', { x: 255, y: y - 17, width: 60, height: 32, fill: mark ? 'var(--accent-soft)' : 'var(--surface)', stroke: mark ? 'var(--accent)' : 'var(--line-strong)', 'stroke-width': mark ? 2 : 1 }, svg);
        stxt(svg, 285, y + 5, uni(h + '2'), 'r32-svg-label');
        if (mark) stxt(svg, 250, y + 5, mark, 'r32-svg-note', 'end');
      });
      arrowLine(svg, 330, 40, 330, 230, 'var(--ink-3)', 1.5);
      stxt(svg, 285, 260, t('down group 17'), 'r32-svg-note');
      if (same) { setR(t('No reaction: the halogen and the halide ion are the same element.')); setE('—'); setO(t('No change.')); return; }
      if (react) {
        setR(t('Yes. {h} is higher in group 17, so it is the stronger oxidizing agent. {h} is reduced to {hi} and {x} is oxidized to {x2}.', { h: uni(hal + '2'), hi: uni(hal + '-'), x: uni(halide + '-'), x2: uni(halide + '2') }));
        setE(uni(hal + '2 + 2' + halide + '- -> 2' + hal + '- + ' + halide + '2'));
        setO(halide === 'Br' ? t('The colourless solution turns yellow-orange as bromine forms.') : t('The colourless solution turns brown as iodine forms.'));
      } else {
        setR(t('No. {h} is lower in group 17 than {x}, so it is a weaker oxidizing agent and cannot oxidize {xi} ions.', { h: uni(hal + '2'), x: uni(halide + '2'), xi: uni(halide + '-') }));
        setE(t('No reaction'));
        setO(t('No reaction: you only see the colour of the diluted halogen solution.'));
      }
    }
    function drawGrid() {
      var list = mode === 'metal' ? METALS : HALS;
      var head = list.map(function (x) { return '<th scope="col">' + (mode === 'metal' ? uni(ION[x]) : uni(x + '-')) + '</th>'; }).join('');
      var rows = list.map(function (r, i) {
        return '<tr><th scope="row">' + (mode === 'metal' ? r : uni(r + '2')) + '</th>' + list.map(function (c, j) {
          return '<td>' + (i === j ? '—' : i < j ? '✓ ' + t('yes') : '✗ ' + t('no')) + '</td>';
        }).join('') + '</tr>';
      }).join('');
      wrap.appendChild(el('div', { class: 'table-scroll r32-gap', html: '<table class="data r32-grid"><caption>' + (mode === 'metal' ? t('Does the metal (row) react with the ion (column)?') : t('Does the halogen (row) react with the halide (column)?')) + '</caption><thead><tr><th scope="col"></th>' + head + '</tr></thead><tbody>' + rows + '</tbody></table></div>' }));
      wrap.appendChild(el('p', { class: 'small muted', html: t('Count the ticks in each row. The more ticks, the more reactive the element. That ranking is an activity series.') }));
    }
    function render() {
      wrap.innerHTML = '';
      var m = mode === 'metal';
      selM.el.hidden = !m; selI.el.hidden = !m; selH.el.hidden = m; selX.el.hidden = m;
      gridBtn.textContent = grid ? t('Hide results grid') : t('Show results grid');
      if (m) drawMetal(); else drawHal();
      if (grid) drawGrid();
    }
    render();
  });

  /* ==========================================================================
     4. Primary (voltaic) cell
     ========================================================================== */
  var CELLM = ['Mg', 'Zn', 'Fe', 'Ni', 'Pb', 'Cu', 'Ag'];            // most reactive first

  /** Point at fraction s (0–1) along a polyline. */
  function along(pts, s) {
    var lens = [], tot = 0, i;
    for (i = 1; i < pts.length; i++) { var d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); lens.push(d); tot += d; }
    var target = s * tot;
    for (i = 0; i < lens.length; i++) {
      if (target <= lens[i]) { var k = lens[i] ? target / lens[i] : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k]; }
      target -= lens[i];
    }
    return pts[pts.length - 1];
  }

  S1.widgets.register('r3-2.voltaic', function (w) {
    var NAMES = { Mg: t('magnesium'), Zn: t('zinc'), Fe: t('iron'), Ni: t('nickel'), Pb: t('lead'), Cu: t('copper'), Ag: t('silver') };
    var left = 'Zn', right = 'Cu', playing = false, phase = 0, CX = 260;
    w.select({ label: t('Left half-cell'), options: CELLM.map(function (m) { return { value: m, label: m + ' / ' + uni(ION[m]) + ' (' + NAMES[m] + ')' }; }), value: left, onChange: function (v) { left = v; draw(); } });
    w.select({ label: t('Right half-cell'), options: CELLM.map(function (m) { return { value: m, label: m + ' / ' + uni(ION[m]) + ' (' + NAMES[m] + ')' }; }), value: right, onChange: function (v) { right = v; draw(); } });
    var playBtn = w.button(t('Animate electrons'), function () {
      playing = !playing;
      if (playing) loop.start(true); else loop.stop();
      dots.forEach(function (d) { d.setAttribute('visibility', playing ? 'visible' : 'hidden'); });
      playBtn.textContent = playing ? t('Pause') : t('Animate electrons');
    });
    var svg = w.svg('0 0 520 390', { label: t('Voltaic cell made of two metal half-cells joined by a wire and a salt bridge') });
    svg.classList.add('r32-svg');
    var setAn = w.readoutItem(t('Anode (−), oxidation'), { text: true });
    var setCa = w.readoutItem(t('Cathode (+), reduction'), { text: true });
    var setOv = w.readoutItem(t('Overall'), { text: true });
    var setFl = w.readoutItem(t('Flow'), { text: true });
    var dots = [], wirePts = null;
    var loop = w.loop(function (dt) {
      phase = (phase + dt * 0.12) % 1;
      if (!wirePts) return;
      dots.forEach(function (d, i) { var q = along(wirePts, (phase + i / dots.length) % 1); d.setAttribute('cx', q[0]); d.setAttribute('cy', q[1]); });
    });

    function beaker(x, metal, role, outer) {
      svgEl('path', { d: 'M' + (x - 72) + ' 170 L' + (x - 72) + ' 330 L' + (x + 72) + ' 330 L' + (x + 72) + ' 170', fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2 }, svg);
      svgEl('rect', { x: x - 70, y: 200, width: 140, height: 128, fill: 'var(--accent-soft)' }, svg);
      svgEl('rect', { x: x - 12, y: 120, width: 24, height: 175, fill: 'var(--surface-2)', stroke: 'var(--ink-2)', 'stroke-width': 1.5 }, svg);
      stxt(svg, x + 18 * outer, 142, metal, 'r32-svg-big', outer > 0 ? 'start' : 'end');
      stxt(svg, x, 318, uni(ION[metal] + '(aq)'), 'r32-svg-label');
      if (role) {
        stxt(svg, x, 352, role === 'an' ? t('anode (−)') : t('cathode (+)'), 'r32-svg-label');
        stxt(svg, x, 374, role === 'an' ? t('oxidation') : t('reduction'), 'r32-svg-note');
      }
    }
    function draw() {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      dots = []; wirePts = null;
      var xl = 110, xr = 410;
      if (left === right) {
        beaker(xl, left, null, -1); beaker(xr, right, null, 1);
        stxt(svg, CX, 60, t('Choose two different metals.'), 'r32-svg-label');
        setAn('—'); setCa('—'); setOv(t('No cell: both half-cells are the same, so there is no tendency for electrons to flow.')); setFl('—');
        return;
      }
      var anL = CELLM.indexOf(left) < CELLM.indexOf(right);
      var an = anL ? left : right, ca = anL ? right : left;
      beaker(xl, left, anL ? 'an' : 'ca', -1); beaker(xr, right, anL ? 'ca' : 'an', 1);
      // wire and voltmeter
      svgEl('polyline', { points: [xl, 120, xl, 40, xr, 40, xr, 120].join(' '), fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2 }, svg);
      svgEl('circle', { cx: CX, cy: 40, r: 20, fill: 'var(--surface)', stroke: 'var(--ink)', 'stroke-width': 2 }, svg);
      stxt(svg, CX, 46, 'V', 'r32-svg-big');
      // electron arrows on the wire
      var dir = anL ? 1 : -1;
      [[CX - 95, 'e⁻'], [CX + 95, 'e⁻']].forEach(function (a) {
        arrowLine(svg, a[0] - 22 * dir, 22, a[0] + 22 * dir, 22, 'var(--accent-ink)', 2.5);
        stxt(svg, a[0], 14, a[1], 'r32-svg-acc');
      });
      stxt(svg, CX, 84, t('electrons flow in the wire'), 'r32-svg-note');
      // salt bridge
      svgEl('path', { d: 'M' + (xl + 38) + ' 260 L' + (xl + 38) + ' 150 L' + (xr - 38) + ' 150 L' + (xr - 38) + ' 260', fill: 'none', stroke: 'var(--line-strong)', 'stroke-width': 22, 'stroke-linejoin': 'round' }, svg);
      svgEl('path', { d: 'M' + (xl + 38) + ' 260 L' + (xl + 38) + ' 150 L' + (xr - 38) + ' 150 L' + (xr - 38) + ' 260', fill: 'none', stroke: 'var(--surface)', 'stroke-width': 16, 'stroke-linejoin': 'round' }, svg);
      stxt(svg, CX, 132, t('salt bridge, KNO₃(aq)'), 'r32-svg-note');
      // ions in the bridge: anions to the anode side, cations to the cathode side
      var anX = anL ? xl + 38 : xr - 38, caX = anL ? xr - 38 : xl + 38;
      arrowLine(svg, CX + (anX > CX ? -30 : 30), 172, CX + (anX > CX ? 50 : -50), 172, 'var(--ink-2)', 2);
      stxt(svg, CX + (anX > CX ? -40 : 40), 177, 'NO₃⁻', 'r32-svg-label', anX > CX ? 'end' : 'start');
      arrowLine(svg, CX + (caX > CX ? -30 : 30), 200, CX + (caX > CX ? 50 : -50), 200, 'var(--ink-2)', 2);
      stxt(svg, CX + (caX > CX ? -40 : 40), 205, 'K⁺', 'r32-svg-label', caX > CX ? 'end' : 'start');
      void caX;
      // moving electrons (hidden until animated)
      wirePts = anL ? [[xl, 120], [xl, 40], [xr, 40], [xr, 120]] : [[xr, 120], [xr, 40], [xl, 40], [xl, 120]];
      for (var i = 0; i < 8; i++) {
        var q = along(wirePts, (phase + i / 8) % 1);
        dots.push(svgEl('circle', { cx: q[0], cy: q[1], r: 4.5, fill: 'var(--accent)', stroke: 'var(--paper)', 'stroke-width': 1, visibility: playing ? 'visible' : 'hidden' }, svg));
      }
      var a = CHG[an], b = CHG[ca], L = lcm(a, b);
      setAn(uni(an + ' -> ' + ION[an] + ' + ' + term(a, 'e-')) + ' — ' + t('{m} is more reactive, so it is oxidized.', { m: NAMES[an] }));
      setCa(uni(ION[ca] + ' + ' + term(b, 'e-') + ' -> ' + ca));
      setOv(uni(term(L / a, an) + ' + ' + term(L / b, ION[ca]) + ' -> ' + term(L / a, ION[an]) + ' + ' + term(L / b, ca)));
      setFl(t('Electrons: {an} → {ca} through the wire. Salt bridge: NO₃⁻ ions move towards the {an} half-cell and K⁺ ions towards the {ca} half-cell. No electrons pass through the salt bridge.', { an: an, ca: ca }));
    }
    w.onCleanup(function () { loop.stop(); });
    draw();
  });

  /* ==========================================================================
     5. Electrolysis of a molten binary salt
     ========================================================================== */
  S1.widgets.register('r3-2.electrolysis', function (w) {
    // cation, its charge, anion element, product notes
    var SALTS = {
      NaCl: { m: 'Na', q: 1, x: 'Cl', name: t('sodium chloride'), gas: t('pale green chlorine gas bubbles off') },
      PbBr2: { m: 'Pb', q: 2, x: 'Br', name: t('lead(II) bromide'), gas: t('brown bromine vapour forms') },
      KI: { m: 'K', q: 1, x: 'I', name: t('potassium iodide'), gas: t('purple iodine vapour forms') },
      LiCl: { m: 'Li', q: 1, x: 'Cl', name: t('lithium chloride'), gas: t('pale green chlorine gas bubbles off') },
      MgCl2: { m: 'Mg', q: 2, x: 'Cl', name: t('magnesium chloride'), gas: t('pale green chlorine gas bubbles off') }
    };
    var salt = 'PbBr2', molten = true, playing = false;
    w.select({ label: t('Salt'), options: Object.keys(SALTS).map(function (k) { return { value: k, label: uni(k) + ' (' + SALTS[k].name + ')' }; }), value: salt, onChange: function (v) { salt = v; build(); } });
    var stSeg = seg(w, t('State'), [{ value: 'solid', label: t('Solid') }, { value: 'molten', label: t('Molten') }], 'molten', function (v) { molten = v === 'molten'; build(); });
    void stSeg;
    var playBtn = w.button(t('Move the ions'), function () {
      playing = !playing;
      if (playing) loop.start(true); else loop.stop();
      playBtn.textContent = playing ? t('Pause') : t('Move the ions');
    });
    var svg = w.svg('0 0 520 400', { label: t('Electrolytic cell: two inert electrodes dip into a salt, connected to a power supply') });
    svg.classList.add('r32-svg');
    var setC = w.readoutItem(t('Cathode (−), reduction'), { text: true });
    var setA = w.readoutItem(t('Anode (+), oxidation'), { text: true });
    var setO = w.readoutItem(t('Overall'), { text: true });
    var setI = w.readoutItem(t('How the current flows'), { text: true });
    var ions = [], XL = 140, XR = 380, TOP = 200, BOT = 345;
    var loop = w.loop(function (dt) {
      if (!molten) return;
      ions.forEach(function (o) {
        o.x += o.dir * dt * 38;
        if (o.dir < 0 && o.x < XL + 22) o.x = XR - 22;
        if (o.dir > 0 && o.x > XR - 22) o.x = XL + 22;
        o.g.setAttribute('transform', 'translate(' + o.x + ' ' + o.y + ')');
      });
    });
    function ion(x, y, label, kind) {
      var g = svgEl('g', { transform: 'translate(' + x + ' ' + y + ')' }, svg);
      svgEl('circle', { r: 15, fill: kind === 'c' ? 'var(--surface)' : 'var(--accent-soft)', stroke: kind === 'c' ? 'var(--ink)' : 'var(--accent)', 'stroke-width': 1.5, 'stroke-dasharray': kind === 'c' ? '' : '3 2' }, g);
      stxt(g, 0, 5, label, 'r32-svg-ion');
      return g;
    }
    function build() {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      ions = [];
      var s = SALTS[salt], catL = uni(s.m + (s.q > 1 ? '^' + s.q + '+' : '+')), anL = uni(s.x + '-');
      // power supply: long line = positive terminal
      svgEl('polyline', { points: [XL - 60, 190, XL - 60, 50, 240, 50].join(' '), fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2 }, svg);
      svgEl('polyline', { points: [280, 50, XR + 60, 50, XR + 60, 190].join(' '), fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2 }, svg);
      svgEl('line', { x1: 252, y1: 34, x2: 252, y2: 66, stroke: 'var(--ink)', 'stroke-width': 2 }, svg);      // short line: negative
      svgEl('line', { x1: 268, y1: 24, x2: 268, y2: 76, stroke: 'var(--ink)', 'stroke-width': 2 }, svg);      // long line: positive
      svgEl('line', { x1: 240, y1: 50, x2: 252, y2: 50, stroke: 'var(--ink)', 'stroke-width': 2 }, svg);
      svgEl('line', { x1: 268, y1: 50, x2: 280, y2: 50, stroke: 'var(--ink)', 'stroke-width': 2 }, svg);
      stxt(svg, 240, 20, '−', 'r32-svg-big'); stxt(svg, 282, 20, '+', 'r32-svg-big');
      stxt(svg, 260, 98, t('power supply (d.c.)'), 'r32-svg-note');
      // electrodes
      svgEl('line', { x1: XL - 60, y1: 190, x2: XL - 60, y2: 190, stroke: 'var(--ink)' }, svg);
      svgEl('rect', { x: XL - 72, y: 150, width: 24, height: 175, fill: 'var(--ink-2)' }, svg);
      svgEl('rect', { x: XR + 48, y: 150, width: 24, height: 175, fill: 'var(--ink-2)' }, svg);
      // container and melt
      svgEl('path', { d: 'M' + (XL - 105) + ' 170 L' + (XL - 105) + ' 360 L' + (XR + 105) + ' 360 L' + (XR + 105) + ' 170', fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2 }, svg);
      svgEl('rect', { x: XL - 103, y: 185, width: XR - XL + 206, height: 173, fill: molten ? 'var(--accent-soft)' : 'var(--surface-2)', 'fill-opacity': 0.7 }, svg);
      stxt(svg, XL - 60, 385, t('cathode (−)'), 'r32-svg-label');
      stxt(svg, XR + 60, 385, t('anode (+)'), 'r32-svg-label');
      // electrons in the wires: from the anode to the + terminal; from the − terminal to the cathode
      if (molten) {
        arrowLine(svg, 190, 36, 140, 36, 'var(--accent-ink)', 2.5); stxt(svg, 165, 28, 'e⁻', 'r32-svg-acc');
        arrowLine(svg, XR + 60 + 14, 110, XR + 60 + 14, 70, 'var(--accent-ink)', 2.5);
        arrowLine(svg, 390, 36, 340, 36, 'var(--accent-ink)', 2.5); stxt(svg, 365, 28, 'e⁻', 'r32-svg-acc');
        arrowLine(svg, XL - 60 - 14, 80, XL - 60 - 14, 120, 'var(--accent-ink)', 2.5);
      }
      if (molten) {
        var nCat = s.q === 1 ? 6 : 4, nAn = s.q === 1 ? 6 : 8, lanes = [226, 262, 298, 334];
        [[nCat, 'c', [0, 2]], [nAn, 'a', [1, 3]]].forEach(function (spec) {
          var per = spec[0] / 2, span = XR - XL - 60;
          for (var i = 0; i < spec[0]; i++) {
            var lane = spec[2][i % 2], k = Math.floor(i / 2);
            var x = XL + 30 + (k + 0.5 + (i % 2) * 0.5) * span / per, y = lanes[lane];
            if (x > XR - 22) x -= span;
            var g = ion(x, y, spec[1] === 'c' ? catL : anL, spec[1]);
            ions.push({ g: g, x: x, y: y, dir: spec[1] === 'c' ? -1 : 1 });
          }
        });
        arrowLine(svg, 240, 205, 190, 205, 'var(--ink-2)', 1.8); stxt(svg, 195, 198, t('cations'), 'r32-svg-note', 'end');
        arrowLine(svg, 280, 205, 330, 205, 'var(--ink-2)', 1.8); stxt(svg, 325, 198, t('anions'), 'r32-svg-note', 'start');
        stxt(svg, XL - 48, 140, t('{m} forms', { m: s.m }), 'r32-svg-label', 'start');
        stxt(svg, XR + 48, 140, t('{x} forms', { x: uni(s.x + '2') }), 'r32-svg-label', 'end');
        for (var b = 0; b < 4; b++) svgEl('circle', { cx: XR + 38 - (b % 2) * 6, cy: 300 - b * 28, r: 5 + (b % 2), fill: 'none', stroke: 'var(--ink-2)', 'stroke-width': 1.5 }, svg);
      } else {
        for (var r = 0; r < 4; r++) for (var c = 0; c < 8; c++) {
          var cat = (r + c) % 2 === 0;
          ion(XL + 2 + c * 34, 215 + r * 36, cat ? catL : anL, cat ? 'c' : 'a');
        }
        stxt(svg, 260, 140, t('solid: ions fixed in the lattice'), 'r32-svg-label');
      }
      var tot = lcm(s.q, 2);
      setC(molten ? uni(s.m + (s.q > 1 ? '^' + s.q + '+' : '+') + ' + ' + term(s.q, 'e-') + ' -> ' + s.m + '(l)') + ' — ' + t('{m} ions gain electrons.', { m: uni(s.m + (s.q > 1 ? '^' + s.q + '+' : '+')) }) : '—');
      setA(molten ? uni('2' + s.x + '- -> ' + s.x + '2(g) + 2e-') + ' — ' + s.gas + '.' : '—');
      setO(molten ? uni(term(tot / s.q, salt) + '(l) -> ' + term(tot / s.q, s.m) + '(l) + ' + term(tot / 2, s.x + '2') + '(g)') : t('No reaction.'));
      setI(molten ? t('Electrons carry the current in the wires. In the melt the ions move: positive ions to the cathode, negative ions to the anode. Electrons do not travel through the melt.') : t('No current. The ions are held in fixed positions in the lattice and cannot move to the electrodes. Heat the salt until it melts.'));
      playBtn.disabled = !molten;
      if (!molten && playing) { playing = false; loop.stop(); playBtn.textContent = t('Move the ions'); }
    }
    w.onCleanup(function () { loop.stop(); });
    build();
  });

  /* ==========================================================================
     6. Organic redox: oxidation of alcohols, reduction, hydrogenation
     ========================================================================== */
  S1.widgets.register('r3-2.organic', function (w) {
    var C = {
      ethanol: { n: t('ethanol'), cf: 'CH3CH2OH', sk: { chain: ['', '', 'OH'] } },
      propan1ol: { n: t('propan-1-ol'), cf: 'CH3CH2CH2OH', sk: { chain: ['', '', '', 'OH'] } },
      butan1ol: { n: t('butan-1-ol'), cf: 'CH3CH2CH2CH2OH', sk: { chain: ['', '', '', '', 'OH'] } },
      propan2ol: { n: t('propan-2-ol'), cf: 'CH3CH(OH)CH3', sk: { chain: 3, subs: { 2: 'OH' } } },
      butan2ol: { n: t('butan-2-ol'), cf: 'CH3CH(OH)CH2CH3', sk: { chain: 4, subs: { 2: 'OH' } } },
      mp2ol: { n: t('2-methylpropan-2-ol'), cf: '(CH3)3COH', sk: { chain: 3, subs: { 2: ['OH', 'C'] } } },
      ethanal: { n: t('ethanal'), cf: 'CH3CHO', sk: { chain: 2, subs: { 2: '=O' } } },
      propanal: { n: t('propanal'), cf: 'CH3CH2CHO', sk: { chain: 3, subs: { 3: '=O' } } },
      butanal: { n: t('butanal'), cf: 'CH3CH2CH2CHO', sk: { chain: 4, subs: { 4: '=O' } } },
      ethanoic: { n: t('ethanoic acid'), cf: 'CH3COOH', sk: { chain: ['', '', 'OH'], subs: { 2: '=O' } } },
      propanoic: { n: t('propanoic acid'), cf: 'CH3CH2COOH', sk: { chain: ['', '', '', 'OH'], subs: { 3: '=O' } } },
      butanoic: { n: t('butanoic acid'), cf: 'CH3CH2CH2COOH', sk: { chain: ['', '', '', '', 'OH'], subs: { 4: '=O' } } },
      propanone: { n: t('propanone'), cf: 'CH3COCH3', sk: { chain: 3, subs: { 2: '=O' } } },
      butanone: { n: t('butanone'), cf: 'CH3COCH2CH3', sk: { chain: 4, subs: { 2: '=O' } } },
      ethene: { n: t('ethene'), cf: 'CH2=CH2', st: { chain: ['C', 'C'], bonds: [2] }, pi: 1 },
      propene: { n: t('propene'), cf: 'CH2=CHCH3', st: { chain: ['C', 'C', 'C'], bonds: [2, 1] }, pi: 1 },
      but2ene: { n: t('but-2-ene'), cf: 'CH3CH=CHCH3', st: { chain: ['C', 'C', 'C', 'C'], bonds: [1, 2, 1] }, pi: 1 },
      ethyne: { n: t('ethyne'), cf: 'HC≡CH', st: { chain: ['C', 'C'], bonds: [3] }, pi: 2 },
      propyne: { n: t('propyne'), cf: 'HC≡CCH3', st: { chain: ['C', 'C', 'C'], bonds: [3, 1] }, pi: 2 },
      but2yne: { n: t('but-2-yne'), cf: 'CH3C≡CCH3', st: { chain: ['C', 'C', 'C', 'C'], bonds: [1, 3, 1] }, pi: 2 },
      ethane: { n: t('ethane'), cf: 'CH3CH3', st: { chain: ['C', 'C'] }, pi: 0 },
      propane: { n: t('propane'), cf: 'CH3CH2CH3', st: { chain: ['C', 'C', 'C'] }, pi: 0 },
      butane: { n: t('butane'), cf: 'CH3CH2CH2CH3', st: { chain: ['C', 'C', 'C', 'C'] }, pi: 0 }
    };
    var OX = {
      ethanol: { cls: 1, ald: 'ethanal', acid: 'ethanoic' }, propan1ol: { cls: 1, ald: 'propanal', acid: 'propanoic' }, butan1ol: { cls: 1, ald: 'butanal', acid: 'butanoic' },
      propan2ol: { cls: 2, ket: 'propanone' }, butan2ol: { cls: 2, ket: 'butanone' }, mp2ol: { cls: 3 }
    };
    var RED = {
      ethanoic: ['ethanal', 'ethanol'], propanoic: ['propanal', 'propan1ol'], ethanal: ['ethanol'], propanal: ['propan1ol'], propanone: ['propan2ol'], butanone: ['butan2ol']
    };
    var HYD = { ethene: ['ethane'], propene: ['propane'], but2ene: ['butane'], ethyne: ['ethene', 'ethane'], propyne: ['propene', 'propane'], but2yne: ['but2ene', 'butane'] };
    var mode = 'ox', start = { ox: 'ethanol', red: 'ethanoic', hyd: 'ethyne' }, cond = 'distil', h2 = 1;
    function opts(map) { return Object.keys(map).map(function (k) { return { value: k, label: C[k].n }; }); }
    seg(w, t('Reaction'), [{ value: 'ox', label: t('Oxidize an alcohol') }, { value: 'red', label: t('Reduce') }, { value: 'hyd', label: t('Hydrogenate') }], mode, function (v) { mode = v; render(); });
    var sOx = w.select({ label: t('Alcohol'), options: opts(OX), value: start.ox, onChange: function (v) { start.ox = v; render(); } });
    var sRed = w.select({ label: t('Starting compound'), options: opts(RED), value: start.red, onChange: function (v) { start.red = v; render(); } });
    var sHyd = w.select({ label: t('Unsaturated compound'), options: opts(HYD), value: start.hyd, onChange: function (v) { start.hyd = v; render(); } });
    var condSeg = seg(w, t('Conditions'), [{ value: 'distil', label: t('Distil the product off') }, { value: 'reflux', label: t('Heat under reflux') }], cond, function (v) { cond = v; render(); });
    var h2Seg = seg(w, t('H₂ added per mole'), [{ value: 1, label: '1 mol' }, { value: 2, label: '2 mol' }], h2, function (v) { h2 = v; render(); });
    var box = el('div', { class: 'r32-org' });
    w.stage.appendChild(box);
    var setK = w.readoutItem(t('Type'), { text: true });
    var setP = w.readoutItem(t('Product'), { text: true });
    var setE = w.readoutItem(t('Equation'), { text: true });
    var setS = w.readoutItem(t('What you would see'), { text: true });

    function molCard(key, note) {
      var c = C[key], fig = el('div', { class: 'r32-mol' });
      var pic = el('div', { class: 'r32-mol__pic' });
      fig.appendChild(pic);
      fig.appendChild(el('p', { class: 'r32-mol__name', html: c.n }));
      fig.appendChild(el('p', { class: 'r32-mol__cf', 'data-i18n': 'off', html: f(c.cf) }));
      if (note) fig.appendChild(el('p', { class: 'r32-mol__note small muted', html: note }));
      if (S1.mol) {
        if (c.sk) S1.mol.skeletal(pic, Object.assign({ scale: 30, label: t('Skeletal formula of {n}', { n: c.n }) }, c.sk));
        else S1.mol.structural(pic, Object.assign({ scale: 30, label: t('Structural formula of {n}', { n: c.n }) }, c.st));
      }
      return fig;
    }
    function arrow(label) { return el('div', { class: 'r32-arrow', html: '<span class="r32-arrow__lab">' + label + '</span><span class="r32-arrow__line" aria-hidden="true">→</span>' }); }
    function apparatus(kind) {
      var s = svgEl('svg', { viewBox: '0 0 260 170', class: 'r32-app', role: 'img' });
      s.setAttribute('aria-label', kind === 'reflux' ? t('Reflux: a flask with a vertical condenser above it. Vapour condenses and drips back into the flask.') : t('Distillation: a flask with a sloping condenser. Vapour condenses and is collected in a separate tube.'));
      svgEl('circle', { cx: 60, cy: 120, r: 34, fill: 'var(--accent-soft)', stroke: 'var(--ink)', 'stroke-width': 2 }, s);
      svgEl('path', { d: 'M40 158 L80 158 M60 158 L60 166', stroke: 'var(--ink-3)', 'stroke-width': 2 }, s);
      stxt(s, 60, 125, t('heat'), 'r32-svg-note');
      if (kind === 'reflux') {
        svgEl('rect', { x: 50, y: 10, width: 20, height: 78, fill: 'var(--surface)', stroke: 'var(--ink)', 'stroke-width': 2 }, s);
        svgEl('rect', { x: 44, y: 22, width: 32, height: 54, fill: 'none', stroke: 'var(--ink-2)', 'stroke-width': 1.5 }, s);
        arrowLine(s, 60, 70, 60, 92, 'var(--accent-ink)', 2);
        stxt(s, 92, 40, t('condenser'), 'r32-svg-note', 'start');
        stxt(s, 92, 60, t('vapour returns to the flask'), 'r32-svg-note', 'start');
      } else {
        svgEl('path', { d: 'M60 86 L60 60 L170 100', fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2 }, s);
        svgEl('path', { d: 'M80 58 L160 88', fill: 'none', stroke: 'var(--ink-2)', 'stroke-width': 10, 'stroke-opacity': 0.35 }, s);
        svgEl('path', { d: 'M180 104 L180 150 Q180 160 195 160 Q210 160 210 150 L210 104', fill: 'var(--surface)', stroke: 'var(--ink)', 'stroke-width': 2 }, s);
        svgEl('rect', { x: 182, y: 135, width: 26, height: 22, fill: 'var(--accent-soft)' }, s);
        stxt(s, 120, 50, t('condenser'), 'r32-svg-note');
        stxt(s, 195, 98, t('collect'), 'r32-svg-note');
      }
      return s;
    }
    function row(nodes) { var r = el('div', { class: 'r32-orgrow' }); nodes.forEach(function (n) { r.appendChild(n); }); return r; }
    function renderOx() {
      var key = start.ox, o = OX[key], a = C[key];
      var clsName = o.cls === 1 ? t('primary alcohol') : o.cls === 2 ? t('secondary alcohol') : t('tertiary alcohol');
      setK(clsName);
      var reag = '[O]<br><span class="small">' + t('acidified {r}, heat', { r: f('K2Cr2O7') }) + '</span>';
      if (o.cls === 1 && cond === 'distil') {
        box.appendChild(row([molCard(key), arrow(reag), molCard(o.ald, t('distils off as it forms (low boiling point), so it is not oxidized further'))]));
        setP(t('{p} (an aldehyde)', { p: C[o.ald].n }));
        setE(uni(a.cf + ' + [O] -> ' + C[o.ald].cf + ' + H2O'));
      } else if (o.cls === 1) {
        box.appendChild(row([molCard(key), arrow(reag), molCard(o.ald, t('stays in the flask and is oxidized further')), arrow('[O]'), molCard(o.acid)]));
        setP(t('{p} (a carboxylic acid)', { p: C[o.acid].n }));
        setE(uni(a.cf + ' + 2[O] -> ' + C[o.acid].cf + ' + H2O'));
      } else if (o.cls === 2) {
        box.appendChild(row([molCard(key), arrow(reag), molCard(o.ket, t('a ketone is not oxidized further'))]));
        setP(t('{p} (a ketone), with either set of conditions', { p: C[o.ket].n }));
        setE(uni(a.cf + ' + [O] -> ' + C[o.ket].cf + ' + H2O'));
      } else {
        box.appendChild(row([molCard(key, t('The carbon bonded to OH has no hydrogen atom, so it cannot be oxidized under these conditions.')), arrow(reag), el('div', { class: 'r32-none', html: t('no reaction') })]));
        setP(t('None'));
        setE(t('No reaction'));
      }
      setS(o.cls === 3 ? t('The dichromate stays orange.') : t('The orange dichromate(VI) solution turns green as Cr³⁺ ions form.'));
      var ap = el('div', { class: 'r32-appwrap' });
      ap.appendChild(apparatus(cond));
      ap.appendChild(el('p', { class: 'small', html: cond === 'reflux' ? t('Reflux: vapour condenses and runs back, so everything stays in contact with the oxidizing agent for a long time.') : t('Distillation: the volatile product leaves the reaction mixture as soon as it forms and is collected.') }));
      box.appendChild(ap);
    }
    function renderRed() {
      var key = start.red, path = RED[key], a = C[key];
      var isAcid = key === 'ethanoic' || key === 'propanoic', isKet = key === 'propanone' || key === 'butanone';
      setK(isAcid ? t('carboxylic acid') : isKet ? t('ketone') : t('aldehyde'));
      var reag = '[H]<br><span class="small">' + t('hydride (H⁻) source') + '</span>';
      var nodes = [molCard(key), arrow(reag)];
      if (path.length === 2) { nodes.push(molCard(path[0], t('intermediate: reduced further at once'))); nodes.push(arrow('[H]')); }
      nodes.push(molCard(path[path.length - 1]));
      box.appendChild(row(nodes));
      var prod = C[path[path.length - 1]];
      setP(isKet ? t('{p} (a secondary alcohol)', { p: prod.n }) : t('{p} (a primary alcohol)', { p: prod.n }));
      setE(isAcid ? uni(a.cf + ' + 4[H] -> ' + prod.cf + ' + H2O') + ' (' + t('via {x}', { x: C[path[0]].n }) + ')' : uni(a.cf + ' + 2[H] -> ' + prod.cf));
      setS(t('Usually nothing striking: the product is colourless, like the starting compound.'));
      box.appendChild(el('p', { class: 'small', html: t('The reducing agent supplies hydride ions, H⁻. A hydride ion bonds to the carbon atom of the C=O group. A common example is lithium aluminium hydride, LiAlH₄, in dry ether; sodium borohydride, NaBH₄, reduces aldehydes and ketones only.') }));
    }
    function renderHyd() {
      var key = start.hyd, path = HYD[key], a = C[key];
      var alkyne = a.pi === 2, n = alkyne ? h2 : 1;
      var prod = C[path[Math.min(n, path.length) - 1]];
      setK(alkyne ? t('alkyne (two π bonds)') : t('alkene (one π bond)'));
      var nodes = [molCard(key), arrow('+ ' + (n > 1 ? n : '') + 'H₂<br><span class="small">' + t('Ni catalyst, heat') + '</span>'), molCard(path[n - 1])];
      box.appendChild(row(nodes));
      setP(prod.n);
      setE(uni(a.cf + ' + ' + term(n, 'H2') + ' -> ' + prod.cf));
      setS(t('Degree of unsaturation: {a} → {b}. Each mole of H₂ removes one π bond.', { a: a.pi, b: prod.pi }) + (!alkyne && h2 === 2 ? ' ' + t('An alkene takes only 1 mol of H₂; the extra H₂ is left over.') : ''));
    }
    function render() {
      box.innerHTML = '';
      sOx.el.hidden = mode !== 'ox'; condSeg.el.hidden = mode !== 'ox';
      sRed.el.hidden = mode !== 'red';
      sHyd.el.hidden = mode !== 'hyd'; h2Seg.el.hidden = mode !== 'hyd';
      if (mode === 'ox') renderOx(); else if (mode === 'red') renderRed(); else renderHyd();
    }
    render();
  });
})();
