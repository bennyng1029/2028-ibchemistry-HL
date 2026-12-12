/* ==========================================================================
   Widgets for Reactivity 3.3 — Electron sharing reactions (SL and HL core,
   understandings 3.3.1 – 3.3.3; there is no Additional HL in 3.3).

   r3-3.spot      radical or not? count the valence electrons of a species
   r3-3.fission   homolytic and heterolytic fission, step by step, with
                  fishhook (single-barbed) and full curly arrows drawn in SVG
   r3-3.chain     radical substitution of an alkane: classify each step,
                  find the chain carriers, predict which products can form

   Electronegativity values (Pauling) are the data booklet values:
   H 2.2, C 2.6, Br 3.0, Cl 3.2.
   Every user-visible string goes through t("English text", {vars}).
   ========================================================================== */
(function () {
  'use strict';
  var S1 = window.S1, el = S1.util.el;
  var t = S1.t || function (s, v) { return v ? s.replace(/\{(\w+)\}/g, function (_, k) { return v[k]; }) : s; };
  var NS = 'http://www.w3.org/2000/svg';

  /* ---------- shared helpers -------------------------------------------- */
  function f(s) { return '<span class="chem' + (/\s/.test(s) ? ' chem--eq' : '') + '">' + S1.chem.formula(s) + '</span>'; }
  function say(box, tone, html) {
    box.className = 'feedback r33-fb' + (tone === 'right' ? ' feedback--right' : tone === 'wrong' ? ' feedback--wrong' : tone === 'partial' ? ' feedback--partial' : '');
    box.innerHTML = html ? '<p>' + html + '</p>' : '';
  }
  /** A row of answer buttons. items: [{html, value}]. onPick(value, api). */
  function choices(parent, items, onPick) {
    var wrap = el('div', { class: 'r33-opts' }), map = [], api = {};
    items.forEach(function (it) {
      var b = el('button', { class: 'btn r33-opt', type: 'button', html: it.html });
      b.addEventListener('click', function () { if (!b.disabled) onPick(it.value, api); });
      map.push({ value: it.value, b: b }); wrap.appendChild(b);
    });
    api.mark = function (value, state) {
      map.forEach(function (x) {
        if (x.value !== value) return;
        x.b.setAttribute('data-state', state);
        if (!x.b.querySelector('.r33-tick')) x.b.appendChild(el('span', { class: 'r33-tick', text: state === 'right' ? ' ✓' : ' ✗' }));
      });
    };
    api.lock = function () { map.forEach(function (x) { x.b.disabled = true; }); };
    parent.appendChild(wrap);
    return api;
  }
  function svgMarkers(id) {
    // fishhook: a half arrowhead (one barb); full: a whole arrowhead. Both in the accent colour.
    return '<defs>' +
      '<marker id="' + id + '-fh" viewBox="0 0 12 12" refX="11" refY="6" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto"><path d="M0 0 L12 6 L1 6 Z" style="fill:var(--accent)"/></marker>' +
      '<marker id="' + id + '-full" viewBox="0 0 12 12" refX="11" refY="6" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto"><path d="M0 0 L12 6 L0 12 Z" style="fill:var(--accent)"/></marker>' +
      '<marker id="' + id + '-plain" viewBox="0 0 12 12" refX="11" refY="6" markerUnits="userSpaceOnUse" markerWidth="13" markerHeight="13" orient="auto"><path d="M0 1 L12 6 L0 11 Z" style="fill:var(--ink-2)"/></marker>' +
      '</defs>';
  }
  function dot(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 4) + '" style="fill:var(--ink)"/>'; }
  function txt(x, y, s, o) {
    o = o || {};
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o.anchor || 'middle') + '"' + (o.off ? ' data-i18n="off"' : '') +
      ' style="fill:' + (o.fill || 'var(--ink)') + ';font-family:' + (o.font || 'var(--font-body)') + ';font-size:' + (o.size || 34) + 'px;font-weight:' + (o.weight || 700) + '">' + s + '</text>';
  }

  /* ======================================================================
     r3-3.spot — radical or not?
     ====================================================================== */
  S1.widgets.register('r3-3.spot', function (w) {
    // ve = valence electrons in the whole species (after the charge); shown = formula with the dot
    var LIST = [
      { f: 'Cl', ve: 7, dotted: 'Cl•', why: t('One chlorine atom: 7 valence electrons.') },
      { f: 'Cl-', ve: 8, dotted: 'Cl-', why: t('Chlorine has 7 valence electrons. The negative charge adds one more: 8.') },
      { f: 'Cl2', ve: 14, dotted: 'Cl2', why: t('Two chlorine atoms: 7 + 7 = 14 valence electrons.') },
      { f: 'CH3', ve: 7, dotted: '•CH3', why: t('Carbon 4 + three hydrogen 3 = 7 valence electrons. The unpaired electron is on the carbon atom.') },
      { f: 'CH3+', ve: 6, dotted: 'CH3+', why: t('Carbon 4 + hydrogen 3 = 7, and the positive charge removes one: 6.') },
      { f: 'CH4', ve: 8, dotted: 'CH4', why: t('Carbon 4 + hydrogen 4 = 8 valence electrons.') },
      { f: 'OH', ve: 7, dotted: '•OH', why: t('Oxygen 6 + hydrogen 1 = 7 valence electrons. This is the hydroxyl radical.') },
      { f: 'OH-', ve: 8, dotted: 'OH-', why: t('Oxygen 6 + hydrogen 1 = 7, and the negative charge adds one: 8. This is the hydroxide ion.') },
      { f: 'NO', ve: 11, dotted: 'NO•', why: t('Nitrogen 5 + oxygen 6 = 11 valence electrons. An odd number cannot all be paired.') },
      { f: 'NO2', ve: 17, dotted: 'NO2•', why: t('Nitrogen 5 + two oxygen 12 = 17 valence electrons.') },
      { f: 'CO2', ve: 16, dotted: 'CO2', why: t('Carbon 4 + two oxygen 12 = 16 valence electrons.') },
      { f: 'Br', ve: 7, dotted: 'Br•', why: t('One bromine atom: 7 valence electrons.') },
      { f: 'C2H5', ve: 13, dotted: '•C2H5', why: t('Two carbon 8 + five hydrogen 5 = 13 valence electrons.') },
      { f: 'H', ve: 1, dotted: 'H•', why: t('A hydrogen atom has 1 electron.') },
      { f: 'H+', ve: 0, dotted: 'H+', why: t('A hydrogen ion has no electrons at all.') },
      { f: 'HCl', ve: 8, dotted: 'HCl', why: t('Hydrogen 1 + chlorine 7 = 8 valence electrons.') },
      { f: 'CH2Cl', ve: 13, dotted: '•CH2Cl', why: t('Carbon 4 + hydrogen 2 + chlorine 7 = 13 valence electrons.') },
      { f: 'NH3', ve: 8, dotted: 'NH3', why: t('Nitrogen 5 + hydrogen 3 = 8 valence electrons.') }
    ];
    var order = S1.util.shuffle(LIST), pos = 0, right = 0, asked = 0, cur, scored;
    var setScore = w.readoutItem(t('Score'));
    var setCount = w.readoutItem(t('Valence electrons'));
    var card = el('div', { class: 'r33-card' }), prompt = el('p', { class: 'r33-prompt' }), area = el('div'), fb = el('div', { class: 'feedback r33-fb' });
    w.stage.appendChild(card); w.stage.appendChild(prompt); w.stage.appendChild(area); w.stage.appendChild(fb);
    w.button(t('Next species'), next, { primary: true });
    function next() {
      cur = order[pos++ % order.length]; scored = false;
      card.innerHTML = '<span class="r33-big" data-i18n="off">' + f(cur.f) + '</span>';
      prompt.innerHTML = t('Is this species a radical? Count its valence electrons first.');
      setCount('—'); say(fb, '', ''); area.innerHTML = '';
      choices(area, [{ html: t('Radical'), value: true }, { html: t('Not a radical'), value: false }], function (v, api) {
        var isRad = cur.ve % 2 === 1;
        api.lock();
        api.mark(v, v === isRad ? 'right' : 'wrong');
        if (!scored) { scored = true; asked++; if (v === isRad) right++; setScore(t('{r} of {n}', { r: right, n: asked })); }
        setCount(String(cur.ve) + ' (' + (cur.ve % 2 ? t('odd') : t('even')) + ')');
        card.innerHTML = '<span class="r33-big" data-i18n="off">' + f(cur.dotted) + '</span>';
        var tail = isRad ? t('An odd number of electrons means one is unpaired, so this is a radical.') : t('An even number of electrons: here they are all in pairs, so this is not a radical.');
        if (cur.f === 'Cl-' || cur.f === 'OH-' || cur.f === 'CH3+' || cur.f === 'H+') tail += ' ' + t('A charge does not make a species a radical. Only an unpaired electron does.');
        say(fb, v === isRad ? 'right' : 'wrong', (v === isRad ? t('Correct.') : t('Not quite.')) + ' ' + cur.why + ' ' + tail);
      });
    }
    next();
  });

  /* ======================================================================
     r3-3.fission — homolytic and heterolytic fission, step by step
     ====================================================================== */
  S1.widgets.register('r3-3.fission', function (w) {
    var MOLS = {
      cl2: { a: 'Cl', b: 'Cl', fa: 'Cl', fb: 'Cl', ena: 3.2, enb: 3.2, name: t('chlorine, Cl–Cl') },
      br2: { a: 'Br', b: 'Br', fa: 'Br', fb: 'Br', ena: 3.0, enb: 3.0, name: t('bromine, Br–Br') },
      hbr: { a: 'H', b: 'Br', fa: 'H', fb: 'Br', ena: 2.2, enb: 3.0, name: t('hydrogen bromide, H–Br') },
      ch3cl: { a: 'H₃C', b: 'Cl', fa: 'CH3', fb: 'Cl', ena: 2.6, enb: 3.2, name: t('chloromethane, H₃C–Cl') }
    };
    var key = w.options.start && MOLS[w.options.start] ? w.options.start : 'cl2', mode = 'homo', step = 0, LAST = 3;
    var uid = S1.util.uid('r33f');
    w.select({ label: t('Bond to break'), value: key, options: [
      { value: 'cl2', label: t('chlorine, Cl–Cl') }, { value: 'br2', label: t('bromine, Br–Br') },
      { value: 'hbr', label: t('hydrogen bromide, H–Br') }, { value: 'ch3cl', label: t('C–Cl bond in chloromethane') }],
      onChange: function (v) { key = v; step = 0; render(); } });
    w.select({ label: t('Type of fission'), value: mode, options: [
      { value: 'homo', label: t('homolytic') }, { value: 'hetero', label: t('heterolytic') }],
      onChange: function (v) { mode = v; step = 0; render(); } });
    var back = w.button(t('Back'), function () { if (step > 0) { step--; render(); } });
    var fwd = w.button(t('Next step'), function () { if (step < LAST) { step++; render(); } }, { primary: true });
    w.button(t('Start again'), function () { step = 0; render(); });

    var svg = w.svg('60 0 480 230', { label: t('Two atoms joined by a shared pair of electrons, and the arrows that show how the bond breaks') });
    svg.style.maxWidth = '36rem'; svg.style.display = 'block'; svg.style.margin = '0 auto';
    var say1 = el('p', { class: 'r33-say' }), eqn = el('p', { class: 'r33-eq' });
    w.stage.appendChild(say1); w.stage.appendChild(eqn);
    var setStep = w.readoutItem(t('Step'));
    var setArrow = w.readoutItem(t('Arrow'));
    var setEach = w.readoutItem(t('Electrons to each fragment'));
    var setProd = w.readoutItem(t('Products'));

    function taker(m) { return m.enb >= m.ena ? 'b' : 'a'; }   // the more electronegative atom (B for equal values)
    function render() {
      var m = MOLS[key], homo = mode === 'homo', tk = taker(m), s = svgMarkers(uid);
      var y = 140, ax = 236, bx = 364;
      if (step >= 2) { ax = 170; bx = 430; }
      // atoms
      s += txt(ax, y + 12, m.a, { off: true }) + txt(bx, y + 12, m.b, { off: true });
      if (step < 2) {
        // the shared pair between the atoms
        s += dot(292, y) + dot(308, y);
        if (step === 0) s += txt(300, 205, t('shared pair'), { size: 20, weight: 400, fill: 'var(--ink-2)' }) +
          '<path d="M300 186 L300 154" style="stroke:var(--ink-2);stroke-width:1.5;fill:none" marker-end="url(#' + uid + '-plain)"/>';
        if (step === 1) {
          if (homo) {
            s += '<path d="M296 128 C 290 74, 254 70, 244 104" style="fill:none;stroke:var(--accent);stroke-width:3" marker-end="url(#' + uid + '-fh)"/>';
            s += '<path d="M304 128 C 310 74, 346 70, 356 104" style="fill:none;stroke:var(--accent);stroke-width:3" marker-end="url(#' + uid + '-fh)"/>';
            s += txt(300, 34, t('two fishhook arrows: one electron each'), { size: 20, weight: 400, fill: 'var(--ink-2)' });
          } else {
            s += tk === 'b' ? '<path d="M300 128 C 306 66, 346 62, 360 104" style="fill:none;stroke:var(--accent);stroke-width:3" marker-end="url(#' + uid + '-full)"/>'
              : '<path d="M300 128 C 294 66, 254 62, 240 104" style="fill:none;stroke:var(--accent);stroke-width:3" marker-end="url(#' + uid + '-full)"/>';
            s += txt(300, 34, t('one full curly arrow: the whole pair'), { size: 20, weight: 400, fill: 'var(--ink-2)' });
          }
        }
      } else {
        var wa = m.a.length * 9 + 8, wb = m.b.length * 9 + 8;
        if (homo) {
          s += dot(ax + wa + 4, y) + dot(bx - wb - 4, y);
          s += txt(ax, 205, t('radical'), { size: 20, weight: 400, fill: 'var(--ink-2)' }) + txt(bx, 205, t('radical'), { size: 20, weight: 400, fill: 'var(--ink-2)' });
        } else {
          var gx = tk === 'b' ? bx : ax, lx = tk === 'b' ? ax : bx, gw = tk === 'b' ? wb : wa, lw = tk === 'b' ? wa : wb;
          s += tk === 'b' ? dot(gx - gw - 4, y - 8) + dot(gx - gw - 4, y + 8) : dot(gx + gw + 4, y - 8) + dot(gx + gw + 4, y + 8);
          s += txt(gx + gw + (tk === 'b' ? 8 : 22), y - 18, '−', { size: 28, off: true }) + txt(lx + lw + 8, y - 18, '+', { size: 28, off: true });
          s += txt(gx, 205, t('negative ion'), { size: 20, weight: 400, fill: 'var(--ink-2)' }) + txt(lx, 205, t('positive ion'), { size: 20, weight: 400, fill: 'var(--ink-2)' });
        }
        s += txt(300, y + 10, '+', { size: 30, off: true });
      }
      svg.innerHTML = s;

      var radicalA = m.fa === 'CH3' ? '•CH3' : m.fa + '•', radicalB = m.fb + '•';
      var prodHomo = m.fa === m.fb ? f('2' + m.fa + '•') : f(radicalA) + ' + ' + f(radicalB);
      var plus = tk === 'b' ? m.fa + '+' : m.fb + '+', minus = tk === 'b' ? m.fb + '-' : m.fa + '-';
      var prodHet = f(plus) + ' + ' + f(minus);
      var mol = m.fa === m.fb ? m.fa + '2' : m.fa + m.fb;
      setStep(t('{n} of {m}', { n: step + 1, m: LAST + 1 }));
      setArrow(homo ? t('fishhook (single-barbed): one electron') : t('full curly arrow (double-barbed): a pair'));
      setEach(homo ? t('one and one') : t('two and none'));
      setProd(step >= 2 ? (homo ? prodHomo : prodHet) : '—');
      back.disabled = step === 0; fwd.disabled = step === LAST;

      var lines = [];
      if (step === 0) lines.push(t('A covalent bond is a shared pair of electrons. Here it is the bond in {name}.', { name: m.name }));
      if (step === 1) lines.push(homo ? t('Homolytic fission: the bond breaks evenly. Each atom takes back one electron of the pair. Each fishhook arrow shows one electron moving.')
        : (m.ena === m.enb ? t('Heterolytic fission: one atom takes both electrons. The two atoms have the same electronegativity, so this only happens when something nearby makes the bond polar.')
          : t('Heterolytic fission: one atom takes both electrons. {x} is more electronegative ({e1}) than {y} ({e2}), so {x} takes the pair. The arrow starts at the bond and ends at that atom.',
            { x: tk === 'b' ? m.b : m.a, y: tk === 'b' ? m.a : m.b, e1: tk === 'b' ? m.enb : m.ena, e2: tk === 'b' ? m.ena : m.enb })));
      if (step === 2) lines.push(homo ? t('Each fragment now has one unpaired electron. Two radicals form. They have no charge.')
        : t('One fragment has both electrons and becomes a negative ion. The other has lost its share and becomes a positive ion.'));
      if (step === 3) lines.push(homo ? t('Homolytic fission needs energy: ultraviolet (UV) light or heat. For a halogen molecule such as Cl₂ or Br₂, this is the initiation step of radical substitution (Reactivity 3.3).')
        : t('Heterolytic fission forms ions. It is the kind of bond breaking you meet in Reactivity 3.4, with nucleophiles and electrophiles.'));
      say1.innerHTML = lines.join(' ');
      eqn.innerHTML = step === 3 ? '<span data-i18n="off">' + f(mol + ' -> ') + ' ' + (homo ? prodHomo : prodHet) + '</span>' + (homo ? ' <span class="muted">' + t('(UV light or heat)') + '</span>' : '') : '';
      svg.setAttribute('aria-label', t('Step {n}.', { n: step + 1 }) + ' ' + lines.join(' '));
    }
    render();
  });

  /* ======================================================================
     r3-3.chain — radical substitution: classify steps, chain carriers, products
     ====================================================================== */
  S1.widgets.register('r3-3.chain', function (w) {
    function reaction(k) {
      var X = k === 'ch4br2' ? 'Br' : 'Cl', eth = k === 'c2h6cl2';
      var RH = eth ? 'C2H6' : 'CH4', R = eth ? '•C2H5' : '•CH3', RX = (eth ? 'C2H5' : 'CH3') + X, RR = eth ? 'C4H10' : 'C2H6';
      var R2 = eth ? '•C2H4' + X : '•CH2' + X, RX2 = eth ? 'C2H4' + X + '2' : 'CH2' + X + '2';
      var X2 = X + '2', Xr = X + '•', HX = 'H' + X;
      var steps = [
        { eq: X2 + ' -> 2' + Xr, kind: 'init', rin: 0, rout: 2, why: t('No radicals on the left, two on the right. UV light breaks the {x}–{x} bond homolytically.', { x: X }) },
        { eq: RH + ' + ' + Xr + ' -> ' + R + ' + ' + HX, kind: 'prop', rin: 1, rout: 1, why: t('One radical in, one radical out. The halogen radical takes an H atom and leaves an alkyl radical.') },
        { eq: R + ' + ' + X2 + ' -> ' + RX + ' + ' + Xr, kind: 'prop', rin: 1, rout: 1, why: t('One radical in, one radical out. The alkyl radical takes a halogen atom and makes a new halogen radical.') },
        { eq: Xr + ' + ' + Xr + ' -> ' + X2, kind: 'term', rin: 2, rout: 0, why: t('Two radicals combine. No radicals are left, so this chain stops.') },
        { eq: R + ' + ' + Xr + ' -> ' + RX, kind: 'term', rin: 2, rout: 0, why: t('Two radicals combine. No radicals are left, so this chain stops.') },
        { eq: R + ' + ' + R + ' -> ' + RR, kind: 'term', rin: 2, rout: 0, why: t('Two alkyl radicals combine and make a larger alkane. No radicals are left.') },
        { eq: RX + ' + ' + Xr + ' -> ' + R2 + ' + ' + HX, kind: 'prop', rin: 1, rout: 1, why: t('One radical in, one radical out. The product molecule is attacked again: this leads to further substitution.') },
        { eq: R2 + ' + ' + X2 + ' -> ' + RX2 + ' + ' + Xr, kind: 'prop', rin: 1, rout: 1, why: t('One radical in, one radical out. A disubstituted product forms.') },
        { eq: RH + ' + ' + Xr + ' -> ' + RX + ' + H•', kind: 'none', rin: 1, rout: 1, why: t('Counting radicals makes this look like propagation, but it does not happen. The halogen radical takes an H atom (forming {hx}); H• radicals are not formed in this mechanism.', { hx: HX }) },
        { eq: X2 + ' -> ' + X + '+ + ' + X + '-', kind: 'none', rin: 0, rout: 0, why: t('This is heterolytic fission: it makes ions, not radicals. UV light breaks the halogen bond homolytically.') }
      ];
      var prods = eth ? [
        { f: RX, ok: true, why: t('the main monosubstituted product') }, { f: HX, ok: true, why: t('formed in the first propagation step') },
        { f: RX2, ok: true, why: t('further substitution of the product') }, { f: RR, ok: true, why: t('two ethyl radicals combine in a termination step') },
        { f: 'H2', ok: false, why: t('would need H• radicals, which are not formed') }, { f: X + '-', ok: false, why: t('no ions form: every step makes or uses radicals') },
        { f: 'C2H3' + X + '3', ok: true, why: t('more further substitution') }
      ] : [
        { f: RX, ok: true, why: t('the main monosubstituted product') }, { f: HX, ok: true, why: t('formed in the first propagation step') },
        { f: RX2, ok: true, why: t('further substitution of the product') }, { f: 'CH' + X + '3', ok: true, why: t('more further substitution') },
        { f: 'C' + X + '4', ok: true, why: t('every H substituted') }, { f: RR, ok: true, why: t('two methyl radicals combine in a termination step') },
        { f: 'H2', ok: false, why: t('would need H• radicals, which are not formed') }, { f: X + '-', ok: false, why: t('no ions form: every step makes or uses radicals') }
      ];
      return { X: X, RH: RH, R: R, RX: RX, X2: X2, Xr: Xr, HX: HX, steps: steps, prods: prods };
    }
    var KINDS = { init: t('initiation'), prop: t('propagation'), term: t('termination'), none: t('not a step in this mechanism') };
    var rkey = 'ch4cl2', task = 'classify', rx = reaction(rkey);
    w.select({ label: t('Reaction'), value: rkey, options: [
      { value: 'ch4cl2', label: t('methane + chlorine') }, { value: 'ch4br2', label: t('methane + bromine') }, { value: 'c2h6cl2', label: t('ethane + chlorine') }],
      onChange: function (v) { rkey = v; rx = reaction(v); start(); } });
    w.select({ label: t('Task'), value: task, options: [
      { value: 'classify', label: t('1. Classify the steps') }, { value: 'carriers', label: t('2. Find the chain carriers') }, { value: 'products', label: t('3. Which products can form?') }],
      onChange: function (v) { task = v; start(); } });
    var nextBtn = w.button(t('Next step'), function () { if (task === 'classify') nextStep(); }, { primary: true });
    var setScore = w.readoutItem(t('Score'));
    var setRad = w.readoutItem(t('Radicals in → out'));
    var head = el('p', { class: 'r33-prompt' }), card = el('div', { class: 'r33-card' }), area = el('div'), fb = el('div', { class: 'feedback r33-fb' }), pic = el('div', { class: 'r33-cycle' });
    [head, card, area, fb, pic].forEach(function (n) { w.stage.appendChild(n); });
    var order, pos, right, asked, scored;

    function start() {
      say(fb, '', ''); area.innerHTML = ''; card.innerHTML = ''; pic.innerHTML = ''; setRad('—');
      right = 0; asked = 0; setScore('—');
      nextBtn.hidden = task !== 'classify';
      head.innerHTML = '<span class="muted">' + t('Overall reaction:') + '</span> <span data-i18n="off">' + f(rx.RH + ' + ' + rx.X2 + ' -> ' + rx.RX + ' + ' + rx.HX) + '</span> <span class="muted">' + t('(UV light)') + '</span>';
      if (task === 'classify') { order = S1.util.shuffle(rx.steps); pos = 0; nextStep(); }
      else if (task === 'carriers') carriers();
      else products();
    }
    function nextStep() {
      if (pos >= order.length) { order = S1.util.shuffle(rx.steps); pos = 0; }
      var st = order[pos++]; scored = false;
      card.innerHTML = '<span class="r33-step" data-i18n="off">' + f(st.eq) + '</span>';
      say(fb, '', ''); setRad('—'); area.innerHTML = '';
      var p = el('p', { class: 'r33-prompt', html: t('Step {n} of {m}. What kind of step is this?', { n: pos, m: order.length }) });
      area.appendChild(p);
      choices(area, ['init', 'prop', 'term', 'none'].map(function (k) { return { html: KINDS[k], value: k }; }), function (v, api) {
        var ok = v === st.kind;
        api.mark(v, ok ? 'right' : 'wrong');
        if (!scored) { scored = true; asked++; if (ok) right++; setScore(t('{r} of {n}', { r: right, n: asked })); }
        if (ok) {
          api.lock(); setRad(st.rin + ' → ' + st.rout);
          say(fb, 'right', t('Correct: {k}.', { k: KINDS[st.kind] }) + ' ' + st.why);
        } else {
          say(fb, 'wrong', v === 'none' ? t('This step does happen. Count the radicals on each side.')
            : st.kind === 'none' ? t('Look closely at the products. Is every species one that this mechanism really makes?')
            : t('Count the radicals: initiation makes radicals from none, propagation uses one and makes one, termination uses two and leaves none.'));
        }
      });
    }
    function carriers() {
      var s = rx.steps;
      card.innerHTML = '<span class="r33-step" data-i18n="off">' + f(s[1].eq) + '</span><span class="r33-step" data-i18n="off">' + f(s[2].eq) + '</span>';
      area.innerHTML = '';
      area.appendChild(el('p', { class: 'r33-prompt', html: t('These are the two propagation steps. A chain carrier is a radical that is used up in one step and made again in the other. Select every chain carrier, then press Check.') }));
      var opts = [rx.Xr, rx.R, rx.HX, rx.RX, rx.X2, rx.RH], good = [rx.Xr, rx.R], boxes = [];
      var wrap = el('div', { class: 'chips r33-chips' });
      opts.forEach(function (o) {
        var cb = el('input', { type: 'checkbox', value: o });
        var lab = el('label', { class: 'chip' }, [cb, el('span', { 'data-i18n': 'off', html: f(o) })]);
        boxes.push(cb); wrap.appendChild(lab);
      });
      area.appendChild(wrap);
      var check = el('button', { class: 'btn btn--primary btn--small r33-check', type: 'button', html: t('Check') });
      area.appendChild(check);
      check.addEventListener('click', function () {
        var picked = boxes.filter(function (b) { return b.checked; }).map(function (b) { return b.value; });
        var hit = good.filter(function (g) { return picked.indexOf(g) >= 0; }).length, extra = picked.filter(function (p) { return good.indexOf(p) < 0; });
        asked++; if (hit === 2 && !extra.length) right++; setScore(t('{r} of {n}', { r: right, n: asked }));
        if (hit === 2 && !extra.length) {
          say(fb, 'right', t('Correct. {a} is used in the first step and made again in the second. {b} is made in the first step and used in the second. Each turn of the cycle makes one {p} and one {hx}, and gives back the {a} that started it, so one radical can go round thousands of times.',
            { a: f(rx.Xr), b: f(rx.R), p: f(rx.RX), hx: f(rx.HX) }));
          drawCycle();
        } else if (extra.length) {
          say(fb, 'wrong', t('{s} is not a radical, so it cannot carry the chain. Chain carriers have an unpaired electron (a dot).', { s: extra.map(f).join(', ') }));
        } else {
          say(fb, 'partial', t('You have found one. There are two radicals in these steps, and each one is used up in one step and made in the other.'));
        }
      });
    }
    function drawCycle() {
      var id = S1.util.uid('r33c');
      var s = '<svg viewBox="0 0 600 220" role="img" aria-label="' + S1.util.escapeHtml(t('The propagation cycle: the halogen radical reacts with the alkane to give the alkyl radical and the hydrogen halide; the alkyl radical reacts with the halogen to give the product and a new halogen radical, which starts the cycle again.')) + '">' + svgMarkers(id) +
        '<path d="M190 70 C 260 20, 340 20, 410 70" style="fill:none;stroke:var(--ink-2);stroke-width:2.5" marker-end="url(#' + id + '-plain)"/>' +
        '<path d="M410 150 C 340 200, 260 200, 190 150" style="fill:none;stroke:var(--ink-2);stroke-width:2.5" marker-end="url(#' + id + '-plain)"/>' +
        txt(130, 120, rx.Xr, { size: 30, off: true }) + txt(470, 120, rx.R.replace(/(\d)/g, function (d) { return '₀₁₂₃₄₅₆₇₈₉'[d]; }), { size: 30, off: true }) +
        txt(300, 26, '+ ' + sub(rx.RH) + '  →  ' + sub(rx.HX), { size: 19, weight: 600, off: true, font: 'var(--font-mono)' }) +
        txt(300, 214, '+ ' + sub(rx.X2) + '  →  ' + sub(rx.RX), { size: 19, weight: 600, off: true, font: 'var(--font-mono)' }) +
        '</svg>';
      pic.innerHTML = s;
    }
    function sub(s) { return s.replace(/([A-Za-z])(\d+)/g, function (_, a, d) { return a + d.split('').map(function (c) { return '₀₁₂₃₄₅₆₇₈₉'[c]; }).join(''); }); }
    function products() {
      card.innerHTML = '';
      area.innerHTML = '';
      area.appendChild(el('p', { class: 'r33-prompt', html: t('A mixture of {rh} and {x2} is exposed to UV light. Select every substance that can be found in the mixture afterwards (apart from unreacted {rh} and {x2}), then press Check.', { rh: f(rx.RH), x2: f(rx.X2) }) }));
      var boxes = [], wrap = el('div', { class: 'chips r33-chips' });
      var list = S1.util.shuffle(rx.prods);
      list.forEach(function (p) {
        var cb = el('input', { type: 'checkbox' });
        cb.__p = p;
        wrap.appendChild(el('label', { class: 'chip' }, [cb, el('span', { 'data-i18n': 'off', html: f(p.f) })]));
        boxes.push(cb);
      });
      area.appendChild(wrap);
      var check = el('button', { class: 'btn btn--primary btn--small r33-check', type: 'button', html: t('Check') });
      area.appendChild(check);
      check.addEventListener('click', function () {
        var wrong = boxes.filter(function (b) { return b.checked !== b.__p.ok; });
        asked++; if (!wrong.length) right++; setScore(t('{r} of {n}', { r: right, n: asked }));
        var rows = list.map(function (p) { return '<li>' + f(p.f) + ': ' + (p.ok ? t('can form') : t('cannot form')) + ' — ' + p.why + '</li>'; }).join('');
        say(fb, wrong.length ? (wrong.length <= 2 ? 'partial' : 'wrong') : 'right',
          (wrong.length ? t('{n} of your choices need another look. Here is the full list:', { n: wrong.length }) : t('Correct. Radical substitution gives a mixture:')) + '</p><ul>' + rows + '</ul><p>' +
          t('The mixture forms because the products can be attacked again (further substitution) and because any two radicals can combine in termination.'));
      });
    }
    start();
  });
})();
