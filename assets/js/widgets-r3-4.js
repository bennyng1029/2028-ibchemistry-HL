/* ==========================================================================
   Widgets for Reactivity 3.4 — Electron-pair sharing reactions
   (SL and HL core, understandings 3.4.1 – 3.4.5). The Additional HL part
   (Lewis acids and bases, complex ions, SN1 / SN2, addition mechanisms,
   carbocations, benzene) is on r3-4h and is not drawn here.

   r3-4.sorter    nucleophile, electrophile or neither? (Lewis formulas from mol.js)
   r3-4.subst     halogenoalkane + nucleophile: build the substitution step by step,
                  then see the equation and the two curly arrows (SVG)
   r3-4.addition  alkene + H2 / Cl2 / Br2 / HCl / HBr / H2O: predict, then see the
                  product structure (mol.js), equation and conditions

   Every user-visible string goes through t("English text", {vars}).
   ========================================================================== */
(function () {
  'use strict';
  var S1 = window.S1, el = S1.util.el;
  var t = S1.t || function (s, v) { return v ? s.replace(/\{(\w+)\}/g, function (_, k) { return v[k]; }) : s; };
  var SUBS = '₀₁₂₃₄₅₆₇₈₉';

  /* ---------- shared helpers -------------------------------------------- */
  function f(s) { return '<span class="chem' + (/\s/.test(s) ? ' chem--eq' : '') + '">' + S1.chem.formula(s) + '</span>'; }
  function subs(s) { return s.replace(/([A-Za-z)])(\d+)/g, function (_, a, d) { return a + d.split('').map(function (c) { return SUBS[c]; }).join(''); }); }
  function say(box, tone, html) {
    box.className = 'feedback r34-fb' + (tone === 'right' ? ' feedback--right' : tone === 'wrong' ? ' feedback--wrong' : tone === 'partial' ? ' feedback--partial' : '');
    box.innerHTML = html ? '<p>' + html + '</p>' : '';
  }
  function choices(parent, items, onPick) {
    var wrap = el('div', { class: 'r34-opts' }), map = [], api = {};
    items.forEach(function (it) {
      var b = el('button', { class: 'btn r34-opt', type: 'button', html: it.html });
      b.addEventListener('click', function () { if (!b.disabled) onPick(it.value, api); });
      map.push({ value: it.value, b: b }); wrap.appendChild(b);
    });
    api.mark = function (value, state) {
      map.forEach(function (x) {
        if (x.value !== value) return;
        x.b.setAttribute('data-state', state);
        if (!x.b.querySelector('.r34-tick')) x.b.appendChild(el('span', { class: 'r34-tick', text: state === 'right' ? ' ✓' : ' ✗' }));
        if (state === 'wrong') x.b.disabled = true;
      });
    };
    api.lock = function () { map.forEach(function (x) { x.b.disabled = true; }); };
    parent.appendChild(wrap);
    return api;
  }
  function txt(x, y, s, o) {
    o = o || {};
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o.anchor || 'middle') + '"' + (o.off !== false ? ' data-i18n="off"' : '') +
      ' style="fill:' + (o.fill || 'var(--ink)') + ';font-family:var(--font-body);font-size:' + (o.size || 30) + 'px;font-weight:' + (o.weight || 700) + '">' + s + '</text>';
  }
  function line(x1, y1, x2, y2) { return '<path d="M' + x1 + ' ' + y1 + ' L' + x2 + ' ' + y2 + '" style="stroke:var(--ink);stroke-width:2.5;fill:none"/>'; }
  function dot(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="3.6" style="fill:var(--ink)"/>'; }

  /* ======================================================================
     r3-4.sorter — nucleophile, electrophile or neither?
     ====================================================================== */
  S1.widgets.register('r3-4.sorter', function (w) {
    var LIST = [
      { f: 'OH-', kind: 'nu', spec: { central: 'O', outer: ['H'], centralLone: 3, bracket: true, charge: '-' }, why: t('The oxygen has three lone pairs and a negative charge. It donates a lone pair to form a new bond.') },
      { f: 'H2O', kind: 'nu', spec: { central: 'O', outer: ['H', 'H'], centralLone: 2 }, why: t('Water is neutral, but its oxygen has two lone pairs it can donate. Nucleophiles can be neutral.') },
      { f: 'NH3', kind: 'nu', spec: { central: 'N', outer: ['H', 'H', 'H'], centralLone: 1 }, why: t('The nitrogen has a lone pair it can donate. A neutral nucleophile.') },
      { f: 'Cl-', kind: 'nu', spec: { atoms: [{ el: 'Cl', x: 0, y: 0, lone: 4 }], bonds: [], bracket: true, charge: '-' }, why: t('The chloride ion has four lone pairs and a negative charge. It can donate a pair.') },
      { f: 'CN-', kind: 'nu', spec: { atoms: [{ el: 'C', x: 0, y: 0, lone: 1 }, { el: 'N', x: 1.2, y: 0, lone: 1 }], bonds: [{ a: 0, b: 1, order: 3 }], bracket: true, charge: '-' }, why: t('The cyanide ion has a lone pair on carbon and a negative charge. It donates a pair.') },
      { f: 'H+', kind: 'el', spec: { atoms: [{ el: 'H', x: 0, y: 0 }], bonds: [], bracket: true, charge: '+' }, why: t('A hydrogen ion has no electrons at all. It accepts a pair of electrons to form a bond.') },
      { f: 'NO2+', kind: 'el', spec: { atoms: [{ el: 'O', x: -1.25, y: 0, lone: 2 }, { el: 'N', x: 0, y: 0 }, { el: 'O', x: 1.25, y: 0, lone: 2 }], bonds: [{ a: 0, b: 1, order: 2 }, { a: 1, b: 2, order: 2 }], bracket: true, charge: '+' }, why: t('A positive ion that can accept a pair of electrons from a nucleophile.') },
      { f: 'HBr', kind: 'el', spec: { central: 'H', outer: ['Br'], outerLone: [3] }, why: t('Br is more electronegative, so the H end of the bond is δ+. That H accepts a pair of electrons, for example from the C=C bond of an alkene.') },
      { f: 'CH3Br', kind: 'el', spec: { central: 'C', outer: ['Br', 'H', 'H', 'H'], outerLone: [3, 0, 0, 0] }, why: t('The carbon bonded to Br is δ+. A nucleophile donates a pair to this carbon, so the halogenoalkane is the electrophile in nucleophilic substitution.') },
      { f: 'Br2', kind: 'el', spec: { atoms: [{ el: 'Br', x: 0, y: 0, lone: 3 }, { el: 'Br', x: 1.2, y: 0, lone: 3 }], bonds: [{ a: 0, b: 1 }] }, why: t('Br–Br is non-polar on its own. Near the electron-rich C=C bond of an alkene it becomes polarized, and the δ+ Br atom accepts a pair. It acts as an electrophile.') },
      { f: 'CH4', kind: 'no', spec: { central: 'C', outer: ['H', 'H', 'H', 'H'] }, why: t('Methane has no lone pair to donate and no δ+ atom or empty space to accept a pair. It is neither.') },
      { f: 'H2', kind: 'no', spec: { atoms: [{ el: 'H', x: 0, y: 0 }, { el: 'H', x: 1, y: 0 }], bonds: [{ a: 0, b: 1 }] }, why: t('Hydrogen has no lone pair and a non-polar bond. It is neither a nucleophile nor an electrophile.') }
    ];
    var NAMES = { nu: t('nucleophile'), el: t('electrophile'), no: t('neither') };
    var order = S1.util.shuffle(LIST), pos = 0, right = 0, asked = 0, cur, scored;
    var setScore = w.readoutItem(t('Score'));
    var setLone = w.readoutItem(t('Lone pair to donate?'));
    var setAcc = w.readoutItem(t('Can accept a pair?'));
    var card = el('div', { class: 'r34-card' }), pic = el('div', { class: 'r34-pic', 'data-i18n': 'off' }), lab = el('div', { class: 'r34-big', 'data-i18n': 'off' });
    card.appendChild(pic); card.appendChild(lab);
    var prompt = el('p', { class: 'r34-prompt' }), area = el('div'), fb = el('div', { class: 'feedback r34-fb' });
    [card, prompt, area, fb].forEach(function (n) { w.stage.appendChild(n); });
    w.button(t('Next species'), next, { primary: true });
    function next() {
      cur = order[pos++ % order.length]; scored = false;
      var spec = {}; for (var k in cur.spec) spec[k] = cur.spec[k];
      spec.label = t('Lewis formula of {f}', { f: cur.f.replace('-', '⁻').replace('+', '⁺') });
      spec.scale = 40;
      pic.innerHTML = '';
      if (S1.mol && S1.mol.lewis) S1.mol.lewis(pic, spec);
      lab.innerHTML = f(cur.f);
      prompt.innerHTML = t('Is this species a nucleophile, an electrophile, or neither?');
      setLone('—'); setAcc('—'); say(fb, '', ''); area.innerHTML = '';
      choices(area, ['nu', 'el', 'no'].map(function (k) { return { html: NAMES[k], value: k }; }), function (v, api) {
        var ok = v === cur.kind;
        api.mark(v, ok ? 'right' : 'wrong');
        if (!scored) { scored = true; asked++; if (ok) right++; setScore(t('{r} of {n}', { r: right, n: asked })); }
        if (ok) {
          api.lock();
          setLone(cur.kind === 'nu' ? t('yes') : t('no'));
          setAcc(cur.kind === 'el' ? t('yes') : t('no'));
          say(fb, 'right', t('Correct: {k}.', { k: NAMES[cur.kind] }) + ' ' + cur.why);
        } else {
          say(fb, 'wrong', v === 'nu' && cur.kind === 'el' && (cur.f === 'HBr' || cur.f === 'CH3Br' || cur.f === 'Br2') ? t('It does have lone pairs on Br, but that is not how it reacts. Look for a δ+ atom that can accept a pair from a partner.')
            : v === 'nu' ? t('A nucleophile must have a lone pair that it can donate to form a new bond. Look again at the drawing.')
            : v === 'el' ? t('An electrophile accepts a pair of electrons: it is positive, δ+, or short of electrons. Is that true here?')
            : t('Look for a lone pair to donate, or a positive or δ+ atom that could accept a pair.'));
        }
      });
    }
    next();
  });

  /* ======================================================================
     r3-4.subst — nucleophilic substitution builder
     ====================================================================== */
  S1.widgets.register('r3-4.subst', function (w) {
    var RX = {
      ch3cl: { f: 'CH3Cl', r: 'CH3', x: 'Cl', top: 'H', name: t('chloromethane'), deg: 0, alc: t('methanol'), amine: 'CH3NH2' },
      c2h5br: { f: 'CH3CH2Br', r: 'CH3CH2', x: 'Br', top: 'CH₃', name: t('bromoethane'), deg: 1, alc: t('ethanol'), amine: 'CH3CH2NH2' },
      c3h7i: { f: 'CH3CH2CH2I', r: 'CH3CH2CH2', x: 'I', top: 'C₂H₅', name: t('1-iodopropane'), deg: 1, alc: t('propan-1-ol'), amine: 'CH3CH2CH2NH2' },
      c4h9br: { f: 'CH3CH2CH2CH2Br', r: 'CH3CH2CH2CH2', x: 'Br', top: 'C₃H₇', name: t('1-bromobutane'), deg: 1, alc: t('butan-1-ol'), amine: 'CH3CH2CH2CH2NH2' },
      tbu: { f: '(CH3)3CBr', r: '(CH3)3C', x: 'Br', top: 'CH₃', name: t('2-bromo-2-methylpropane'), deg: 3, alc: t('2-methylpropan-2-ol'), amine: '(CH3)3CNH2' }
    };
    var NU = {
      oh: { f: 'OH-', label: t('hydroxide ion, OH⁻'), cond: t('warm aqueous sodium hydroxide (heat under reflux)') },
      h2o: { f: 'H2O', label: t('water, H₂O'), cond: t('warm water: much slower than with OH⁻, because water is neutral') },
      nh3: { f: 'NH3', label: t('ammonia, NH₃'), cond: t('excess ammonia, heated in a sealed tube') }
    };
    var rk = w.options.start && RX[w.options.start] ? w.options.start : 'c2h5br', nk = 'oh', stage, scored, right = 0, asked = 0;
    w.select({ label: t('Halogenoalkane'), value: rk, options: Object.keys(RX).map(function (k) { return { value: k, label: RX[k].name }; }), onChange: function (v) { rk = v; start(); } });
    w.select({ label: t('Nucleophile'), value: nk, options: Object.keys(NU).map(function (k) { return { value: k, label: NU[k].label }; }), onChange: function (v) { nk = v; start(); } });
    w.button(t('Show the answer'), function () { finish(true); });
    var setScore = w.readoutItem(t('Score'));
    var setNu = w.readoutItem(t('Nucleophile'));
    var setLeave = w.readoutItem(t('Leaving group'));
    var setProd = w.readoutItem(t('Organic product'));
    var head = el('p', { class: 'r34-eqn' }), prompt = el('p', { class: 'r34-prompt' }), area = el('div'), fb = el('div', { class: 'feedback r34-fb' });
    var figBox = el('div', { class: 'r34-svgbox' }), out = el('div', { class: 'r34-out' });
    [head, prompt, area, fb, figBox, out].forEach(function (n) { w.stage.appendChild(n); });

    function product(r, n) { return n === 'nh3' ? r.amine : r.r + 'OH'; }
    function start() {
      var r = RX[rk], n = NU[nk];
      stage = 1; scored = false; area.innerHTML = ''; figBox.innerHTML = ''; out.innerHTML = ''; say(fb, '', '');
      head.innerHTML = '<span data-i18n="off">' + f(r.f + ' + ' + n.f + ' -> ') + '</span> <b>?</b>';
      setNu(f(n.f)); setLeave('—'); setProd('—');
      prompt.innerHTML = '<b>' + t('Step 1 of 3.') + '</b> ' + t('Which atom does the nucleophile donate its electron pair to?');
      choices(area, [
        { html: t('the carbon bonded to the halogen (δ+)'), value: 'c' },
        { html: t('the halogen atom (δ−)'), value: 'x' },
        { html: t('a hydrogen atom'), value: 'h' }], function (v, api) {
        if (v !== 'c') { api.mark(v, 'wrong'); slip(); say(fb, 'wrong', v === 'x' ? t('The halogen is δ−. It repels the electron pair of the nucleophile. Look for the δ+ atom.') : t('The C–H bonds are almost non-polar. The nucleophile is attracted to the atom with a partial positive charge.')); return; }
        api.mark(v, 'right'); api.lock(); say(fb, 'right', t('Correct. The halogen is more electronegative than carbon, so the C–{x} bond is polar and the carbon is δ+.', { x: r.x }));
        step2();
      });
    }
    function slip() { if (!scored) { scored = true; asked++; setScore(t('{r} of {n}', { r: right, n: asked })); } }
    function step2() {
      var r = RX[rk];
      stage = 2; area.innerHTML = '';
      prompt.innerHTML = '<b>' + t('Step 2 of 3.') + '</b> ' + t('As the new bond forms, the C–{x} bond breaks. What leaves?', { x: r.x });
      choices(area, S1.util.shuffle([
        { html: f(r.x + '-'), value: 'ion' }, { html: f(r.x + '•'), value: 'rad' }, { html: f(r.x + '+'), value: 'pos' }]), function (v, api) {
        if (v !== 'ion') { api.mark(v, 'wrong'); slip(); say(fb, 'wrong', v === 'rad' ? t('That would be homolytic fission. Here the bond breaks heterolytically: both electrons go one way.') : t('Both electrons of the C–{x} bond go to the more electronegative atom, so the halogen leaves with a negative charge.', { x: r.x })); return; }
        api.mark(v, 'right'); api.lock(); setLeave(f(r.x + '-'));
        say(fb, 'right', t('Correct. Heterolytic fission: the halogen takes both electrons of the C–{x} bond and leaves as a halide ion. It is the leaving group.', { x: r.x }));
        step3();
      });
    }
    function step3() {
      var r = RX[rk], good = product(r, nk), wrongs = [r.r.replace(/CH2$/, 'CH3').replace(/^CH3$/, 'CH4').replace(/\(CH3\)3C$/, '(CH3)3CH'), nk === 'nh3' ? r.r + 'OH' : r.amine];
      if (rk === 'c2h5br') wrongs[0] = 'CH3CH3';
      stage = 3; area.innerHTML = '';
      prompt.innerHTML = '<b>' + t('Step 3 of 3.') + '</b> ' + t('What is the organic product?');
      choices(area, S1.util.shuffle([{ html: f(good), value: 'ok' }, { html: f(wrongs[0]), value: 'h' }, { html: f(wrongs[1]), value: 'swap' }]), function (v, api) {
        if (v !== 'ok') { api.mark(v, 'wrong'); slip(); say(fb, 'wrong', v === 'h' ? t('The halogen is replaced by the nucleophile, not by a hydrogen atom.') : t('Look at which nucleophile was used. Its lone-pair atom ends up bonded to the carbon.')); return; }
        api.mark(v, 'right'); api.lock();
        if (!scored) { scored = true; asked++; right++; setScore(t('{r} of {n}', { r: right, n: asked })); }
        finish(false);
      });
    }
    function finish(shown) {
      var r = RX[rk], n = NU[nk], prod = product(r, nk);
      if (shown && stage < 4) { slip(); area.innerHTML = ''; prompt.innerHTML = ''; }
      stage = 4;
      setLeave(f(r.x + '-')); setProd(f(prod));
      head.innerHTML = '<span data-i18n="off">' + f(r.f + ' + ' + n.f + ' -> ') + ' ' + f(prod) + '</span>';
      var lines = [];
      if (nk === 'oh') {
        lines.push(f(r.f + ' + OH- -> ' + prod + ' + ' + r.x + '-'));
        lines.push(f(r.f + ' + NaOH -> ' + prod + ' + Na' + r.x));
      } else if (nk === 'h2o') {
        lines.push(f(r.f + ' + H2O -> ' + prod + ' + H' + r.x));
      } else {
        lines.push(f(r.f + ' + NH3 -> ' + prod + ' + H' + r.x));
        lines.push(f(r.f + ' + 2NH3 -> ' + prod + ' + NH4' + r.x) + ' <span class="muted">' + t('(with excess ammonia)') + '</span>');
      }
      var cls = nk === 'nh3' ? t('an amine') : r.deg === 3 ? t('a tertiary alcohol') : r.deg === 0 ? t('an alcohol (methanol)') : t('a primary alcohol');
      out.innerHTML = '<p class="r34-lab">' + t('Equations') + '</p>' + lines.map(function (l) { return '<p class="r34-eqline" data-i18n="off">' + l + '</p>'; }).join('') +
        '<p>' + t('Product: {p}, {c}. Conditions: {cond}.', { p: '<b>' + (nk === 'nh3' ? f(prod) : r.alc) + '</b>', c: cls, cond: n.cond }) + '</p>';
      if (shown) say(fb, '', ''); else say(fb, 'right', t('Correct. The nucleophile has replaced the halogen, giving {p}.', { p: f(prod) }));
      if (nk === 'oh' && r.deg < 3) {
        drawArrows(r);
      } else {
        figBox.innerHTML = '<p class="r34-note">' + (r.deg === 3
          ? t('For a tertiary halogenoalkane the C–Br bond breaks first and the nucleophile bonds afterwards, in two separate steps. The equation is the same. The details are Additional HL (Reactivity 3.4, SN1).')
          : t('The same two electron-pair movements happen: a lone pair on the {a} atom forms the new bond to carbon, and the C–{x} pair leaves with {x}. The product then loses H⁺.', { a: nk === 'nh3' ? 'N' : 'O', x: r.x })) + '</p>';
      }
    }
    function drawArrows(r) {
      var id = S1.util.uid('r34s'), s = '<svg viewBox="20 10 520 200" role="img" aria-label="' + S1.util.escapeHtml(t('Curly arrows: one arrow from a lone pair on the oxygen of the hydroxide ion to the δ+ carbon atom; a second arrow from the C–{x} bond to the {x} atom.', { x: r.x })) + '">' +
        '<defs><marker id="' + id + '" viewBox="0 0 12 12" refX="11" refY="6" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto"><path d="M0 0 L12 6 L0 12 Z" style="fill:var(--accent)"/></marker></defs>';
      // hydroxide
      s += txt(80, 130, 'HO') + txt(118, 104, '−', { size: 26 }) + dot(117, 113) + dot(117, 127);
      // carbon and its groups
      s += txt(262, 130, 'C') + line(262, 98, 262, 68) + txt(262, 58, r.top, { size: 26 }) +
        line(250, 136, 222, 172) + txt(212, 198, 'H', { size: 26 }) + line(274, 136, 302, 172) + txt(312, 198, 'H', { size: 26 }) +
        line(282, 120, 378, 120) + txt(408, 130, r.x) +
        txt(296, 100, 'δ+', { size: 20, weight: 600, fill: 'var(--ink-2)' }) + txt(450, 106, 'δ−', { size: 20, weight: 600, fill: 'var(--ink-2)' });
      // arrows: lone pair -> C ; C–X bond -> X
      s += '<path d="M122 110 C 150 54, 214 50, 244 98" style="fill:none;stroke:var(--accent);stroke-width:3" marker-end="url(#' + id + ')"/>';
      s += '<path d="M330 114 C 340 62, 386 58, 402 94" style="fill:none;stroke:var(--accent);stroke-width:3" marker-end="url(#' + id + ')"/>';
      s += '</svg>';
      figBox.innerHTML = s + '<p class="r34-note">' + t('Arrow 1 starts at a lone pair on O and ends at the δ+ carbon: the new C–O bond. Arrow 2 starts at the C–{x} bond and ends at {x}: that pair leaves with the halogen.', { x: r.x }) + '</p>';
    }
    start();
  });

  /* ======================================================================
     r3-4.addition — alkene addition explorer
     ====================================================================== */
  S1.widgets.register('r3-4.addition', function (w) {
    var ALK = {
      ethene: { name: t('ethene'), n: 2, d: 0, cf: 'CH2=CH2', sym: true },
      propene: { name: t('propene'), n: 3, d: 0, cf: 'CH2=CHCH3', sym: false },
      but2ene: { name: t('but-2-ene'), n: 4, d: 1, cf: 'CH3CH=CHCH3', sym: true }
    };
    // products: condensed formula and name for each alkene and reagent; two entries for the unsymmetrical case
    var PROD = {
      ethene: { H2: [['CH3CH3', t('ethane'), {}]], Cl2: [['CH2ClCH2Cl', t('1,2-dichloroethane'), { 0: ['Cl'], 1: ['Cl'] }]], Br2: [['CH2BrCH2Br', t('1,2-dibromoethane'), { 0: ['Br'], 1: ['Br'] }]],
        HCl: [['CH3CH2Cl', t('chloroethane'), { 0: ['Cl'] }]], HBr: [['CH3CH2Br', t('bromoethane'), { 0: ['Br'] }]], H2O: [['CH3CH2OH', t('ethanol'), { 0: ['O'] }]] },
      propene: { H2: [['CH3CH2CH3', t('propane'), {}]], Cl2: [['CH2ClCHClCH3', t('1,2-dichloropropane'), { 0: ['Cl'], 1: ['Cl'] }]], Br2: [['CH2BrCHBrCH3', t('1,2-dibromopropane'), { 0: ['Br'], 1: ['Br'] }]],
        HCl: [['CH3CHClCH3', t('2-chloropropane'), { 1: ['Cl'] }], ['CH2ClCH2CH3', t('1-chloropropane'), { 0: ['Cl'] }]],
        HBr: [['CH3CHBrCH3', t('2-bromopropane'), { 1: ['Br'] }], ['CH2BrCH2CH3', t('1-bromopropane'), { 0: ['Br'] }]],
        H2O: [['CH3CH(OH)CH3', t('propan-2-ol'), { 1: ['O'] }], ['CH3CH2CH2OH', t('propan-1-ol'), { 0: ['O'] }]] },
      but2ene: { H2: [['CH3CH2CH2CH3', t('butane'), {}]], Cl2: [['CH3CHClCHClCH3', t('2,3-dichlorobutane'), { 1: ['Cl'], 2: ['Cl'] }]], Br2: [['CH3CHBrCHBrCH3', t('2,3-dibromobutane'), { 1: ['Br'], 2: ['Br'] }]],
        HCl: [['CH3CHClCH2CH3', t('2-chlorobutane'), { 1: ['Cl'] }]], HBr: [['CH3CHBrCH2CH3', t('2-bromobutane'), { 1: ['Br'] }]], H2O: [['CH3CH(OH)CH2CH3', t('butan-2-ol'), { 1: ['O'] }]] }
    };
    var REAG = {
      H2: { label: t('hydrogen, H₂'), type: t('addition (hydrogenation), a reduction'), cond: t('nickel catalyst, heat (about 150 °C)'), elec: t('none: H₂ is not an electrophile; the metal catalyst is needed'), cls: t('alkane') },
      Cl2: { label: t('chlorine, Cl₂'), type: t('electrophilic addition'), cond: t('room temperature; no UV light needed'), elec: t('Cl₂, polarized by the C=C bond (δ+ Cl)'), cls: t('dihalogenoalkane') },
      Br2: { label: t('bromine, Br₂'), type: t('electrophilic addition'), cond: t('room temperature; no UV light needed'), elec: t('Br₂, polarized by the C=C bond (δ+ Br)'), cls: t('dihalogenoalkane') },
      HCl: { label: t('hydrogen chloride, HCl'), type: t('electrophilic addition'), cond: t('room temperature'), elec: t('the δ+ H of H–Cl'), cls: t('halogenoalkane') },
      HBr: { label: t('hydrogen bromide, HBr'), type: t('electrophilic addition'), cond: t('room temperature'), elec: t('the δ+ H of H–Br'), cls: t('halogenoalkane') },
      H2O: { label: t('water (steam), H₂O'), type: t('electrophilic addition (hydration)'), cond: t('steam with an acid catalyst (for example phosphoric acid), high temperature and pressure'), elec: t('H⁺ from the acid catalyst'), cls: t('alcohol') }
    };
    var ak = w.options.start && ALK[w.options.start] ? w.options.start : 'ethene', rg = 'Br2', shown = false;
    w.select({ label: t('Alkene'), value: ak, options: Object.keys(ALK).map(function (k) { return { value: k, label: ALK[k].name }; }), onChange: function (v) { ak = v; shown = false; render(); } });
    w.select({ label: t('Reagent'), value: rg, options: Object.keys(REAG).map(function (k) { return { value: k, label: REAG[k].label }; }), onChange: function (v) { rg = v; shown = false; render(); } });
    var showBtn = w.button(t('Show the product'), function () { shown = !shown; render(); }, { primary: true });
    var setType = w.readoutItem(t('Type of reaction'), { text: true });
    var setCond = w.readoutItem(t('Conditions'), { text: true });
    var setElec = w.readoutItem(t('Electrophile'), { text: true });
    var setName = w.readoutItem(t('Product'));
    var row = el('div', { class: 'r34-addrow' }), eqn = el('p', { class: 'r34-eqn' }), note = el('div', { class: 'r34-out' });
    [row, eqn, note].forEach(function (n) { w.stage.appendChild(n); });

    function panel(title, draw) {
      var p = el('div', { class: 'r34-panel' }), cap = el('p', { class: 'r34-lab', html: title }), body = el('div', { class: 'r34-panel__body', 'data-i18n': 'off' });
      p.appendChild(cap); p.appendChild(body); row.appendChild(p); draw(body);
    }
    function chain(n) { var a = []; for (var i = 0; i < n; i++) a.push('C'); return a; }
    function render() {
      var A = ALK[ak], R = REAG[rg], P = PROD[ak][rg];
      row.innerHTML = '';
      var bonds = []; for (var i = 0; i < A.n - 1; i++) bonds.push(i === A.d ? 2 : 1);
      panel(t('Alkene: {name}', { name: A.name }), function (b) { S1.mol.structural(b, { chain: chain(A.n), bonds: bonds, scale: 34, label: t('Full structural formula of {name}', { name: A.name }) }); });
      panel(t('Reagent'), function (b) { b.innerHTML = '<span class="r34-big">' + f(rg) + '</span>'; });
      if (shown) {
        P.forEach(function (p, k) {
          panel(P.length > 1 ? t('Possible product {k}: {name}', { k: k + 1, name: p[1] }) : t('Product: {name}', { name: p[1] }), function (b) {
            S1.mol.structural(b, { chain: chain(A.n), subs: p[2], scale: 34, label: t('Full structural formula of {name}', { name: p[1] }) });
          });
        });
      } else {
        panel(t('Product'), function (b) { b.innerHTML = '<span class="r34-q">?</span>'; });
      }
      showBtn.textContent = shown ? t('Hide the product') : t('Show the product');
      setType(R.type); setCond(R.cond); setElec(R.elec);
      setName(shown ? P.map(function (p) { return p[1]; }).join(t(' or ')) : '—');
      eqn.innerHTML = shown ? '<span data-i18n="off">' + P.map(function (p) { return f(A.cf + ' + ' + rg + ' -> ' + p[0]); }).join('<br>') + '</span>'
        : t('Predict the product first: which atoms add to each carbon of the C=C bond? Then press Show the product.');
      var bits = [];
      if (shown) {
        bits.push(t('The double bond becomes a single bond and the two new atoms or groups add one to each carbon of the old C=C. The product is saturated (type: {cls}).', { cls: R.cls }));
        if (P.length > 1) bits.push(t('Propene is unsymmetrical, so the H and the other group can add either way round, and two products are possible. Deciding which one is the major product is Additional HL (Reactivity 3.4).'));
        if (rg === 'Br2') bits.push(t('Bromine water test: orange bromine water turns colourless with an alkene, because the bromine is used up as it adds across the C=C bond. An alkane gives no change in the dark.'));
        if (rg === 'H2') bits.push(t('Hydrogenation is covered in Reactivity 3.2.11 as a reduction.'));
      }
      note.innerHTML = bits.map(function (b) { return '<p>' + b + '</p>'; }).join('');
    }
    render();
  });
})();
