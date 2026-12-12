/* ==========================================================================
   Question bank: Reactivity 3.1 — Proton transfer reactions (SL and HL core, 3.1.1–3.1.8)
   49 original questions (20 foundation, 21 exam, 8 challenge), all level 'sl'. Additional HL questions are in questions-r3-1h.js.
   Schema and rules: docs/AUTHORING.md. Blueprint: docs/research/exam-style-reactivity3.md.
   Data: Kw = 1.00 × 10^-14 at 298 K (data booklet, S1.chem.constants.Kw).
   pH answers are modelled to 2 d.p. with an absolute tolerance of 0.02.
   Every number was recomputed in node by the writer (scratchpad r31/nums.js).
   Load order on a page: chem.js, core.js, quiz.js, then this file.
   ========================================================================== */
(function () {
  'use strict';

  function M(line) { return '<div class="worked__math">' + line + '</div>'; }
  function P(text) { return '<p>' + text + '</p>'; }
  function C(f) { return '<span class="chem">' + f + '</span>'; }
  function U(u) { return '<span class="unit">' + u + '</span>'; }
  function E(a, b) { return a + ' × 10<sup>' + String(b).replace('-', '−') + '</sup>'; }
  var H = '[H<sup>+</sup>]', OH = '[OH<sup>−</sup>]', KW = '<i>K</i><sub>w</sub>';
  var MD = U('mol dm-3');
  var KWV = E('1.00', -14);
  var T = 'Reactivity 3.1.';

  S1.questions.register('r3-1', [

    /* ====================================================================
       Reactivity 3.1.1 — Brønsted–Lowry acids and bases
       ==================================================================== */
    {
      id: 'r3-1-q001', topic: 'r3-1', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: T + '1',
      stem: P('Which statement defines a Brønsted–Lowry acid?'),
      options: [
        'A species that accepts a pair of electrons.',
        'A species that donates a proton.',
        'A species that produces hydroxide ions in water.',
        'Any species that contains hydrogen.'
      ],
      answer: 1,
      misconception: {
        0: 'An electron-pair acceptor is a <em>Lewis</em> acid (Additional HL). The Brønsted–Lowry model is about protons.',
        2: 'Producing hydroxide ions describes an alkali, which is a base, not an acid.',
        3: 'Methane contains hydrogen but does not donate protons. What matters is whether the species gives away H<sup>+</sup> in the reaction.'
      },
      hints: ['In the Brønsted–Lowry model, the particle that moves from the acid to the base is H<sup>+</sup>.'],
      solution: P('A Brønsted–Lowry acid is a <strong>proton (H<sup>+</sup>) donor</strong>. A Brønsted–Lowry base is a proton acceptor.')
    },
    {
      id: 'r3-1-q002', topic: 'r3-1', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: T + '1',
      stem: P('Which species acts as a Brønsted–Lowry acid in the forward reaction?') + P(C('NH3 + H2O <=> NH4+ + OH-')),
      options: [C('NH3'), C('H2O'), C('NH4+'), C('OH-')],
      answer: 1,
      misconception: {
        0: C('NH3') + ' gains a proton and becomes ' + C('NH4+') + '. Gaining a proton makes it the base.',
        2: C('NH4+') + ' is a product. It is the conjugate acid, and acts as an acid only in the <em>reverse</em> reaction.',
        3: C('OH-') + ' is a product, and it is a base (the conjugate base of water).'
      },
      hints: ['Follow the proton. Which reactant has one H fewer when it appears on the right?'],
      solution: P(C('H2O') + ' loses a proton and becomes ' + C('OH-') + ', so water is the Brønsted–Lowry <strong>acid</strong>. ' + C('NH3') + ' accepts the proton, so it is the base.')
    },
    {
      id: 'r3-1-q003', topic: 'r3-1', level: 'sl', tier: 'exam', type: 'multi', marks: 1,
      syllabus: T + '1',
      stem: P('In which of these reactions does water act as a Brønsted–Lowry <strong>base</strong>? Select all that apply.'),
      options: [
        C('HNO3 + H2O -> NO3- + H3O+'),
        C('NH3 + H2O <=> NH4+ + OH-'),
        C('CH3COOH + H2O <=> CH3COO- + H3O+'),
        C('CO3^2- + H2O <=> HCO3- + OH-'),
        C('HCO3- + H2O <=> CO3^2- + H3O+')
      ],
      answer: [0, 2, 4],
      misconception: {
        1: 'Here water gives its proton to ammonia and becomes ' + C('OH-') + ': water is the acid.',
        3: 'Water becomes ' + C('OH-') + ', so it has lost a proton. It is the acid here; the carbonate ion is the base.'
      },
      hints: ['Water acting as a base accepts a proton. What does water become when it accepts one?'],
      solution: P('When water accepts a proton it becomes ' + C('H3O+') + '. That happens in the reactions with ' + C('HNO3') + ', ' + C('CH3COOH') + ' and ' + C('HCO3-') + '. When water becomes ' + C('OH-') + ' it has donated a proton and is acting as an acid.')
    },
    {
      id: 'r3-1-q004', topic: 'r3-1', level: 'sl', tier: 'exam', type: 'short', marks: 2,
      syllabus: T + '1',
      stem: P('Hydrogen chloride gas and ammonia gas react to form a white solid.') + P(C('HCl(g) + NH3(g) -> NH4Cl(s)')) +
        P('Explain why this is a Brønsted–Lowry acid–base reaction, even though no water is present.'),
      answer: P(C('HCl') + ' donates a proton (H<sup>+</sup>), so it is the Brønsted–Lowry acid. ' + C('NH3') + ' accepts the proton, using the lone pair on its nitrogen atom, so it is the base. The Brønsted–Lowry model needs only proton transfer, not water.'),
      markscheme: [
        'HCl donates a proton / H<sup>+</sup>, so it is the acid.',
        'NH<sub>3</sub> accepts the proton (on the lone pair of N), so it is the base.'
      ],
      hints: ['Compare ' + C('NH3') + ' with the ' + C('NH4+') + ' ion in the product. Where did the extra H<sup>+</sup> come from?']
    },
    {
      id: 'r3-1-q005', topic: 'r3-1', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: T + '1',
      stem: P('Which species <strong>cannot</strong> act as a Brønsted–Lowry base?'),
      options: [C('NH3'), C('CO3^2-'), C('CH4'), C('O^2-')],
      answer: 2,
      misconception: {
        0: 'Ammonia has a lone pair on nitrogen and readily accepts a proton to form ' + C('NH4+') + '.',
        1: 'The carbonate ion accepts protons, for example forming ' + C('HCO3-') + '. A base does not need to contain OH.',
        3: 'The oxide ion has lone pairs and accepts a proton to form ' + C('OH-') + '. This is why metal oxides neutralize acids.'
      },
      hints: ['To accept a proton, a species needs a lone pair of electrons to bond to it.'],
      solution: P('Methane has no lone pairs: all four electron pairs on carbon are bonding pairs. So it cannot accept a proton. ' + C('NH3') + ', ' + C('CO3^2-') + ' and ' + C('O^2-') + ' all have lone pairs and are bases.')
    },

    /* ====================================================================
       Reactivity 3.1.2 — conjugate acid–base pairs
       ==================================================================== */
    {
      id: 'r3-1-q006', topic: 'r3-1', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: T + '2',
      stem: P('What is the conjugate base of the hydrogensulfate ion, ' + C('HSO4-') + '?'),
      options: [C('H2SO4'), C('SO4^2-'), C('SO4-'), C('HSO3-')],
      answer: 1,
      misconception: {
        0: C('H2SO4') + ' has one H<sup>+</sup> <em>more</em>. It is the conjugate acid of ' + C('HSO4-') + '.',
        2: 'You removed a hydrogen atom but kept the charge. Removing H<sup>+</sup> takes away a positive charge, so the ion becomes one more negative: 2−.',
        3: 'A conjugate pair differs by one H<sup>+</sup>, not by an oxygen atom.'
      },
      hints: ['A conjugate base is what is left after the acid loses one H<sup>+</sup>. Change the hydrogen count <em>and</em> the charge.'],
      solution: P('Remove one H<sup>+</sup> from ' + C('HSO4-') + ': one H fewer, and the charge goes from 1− to 2−. The conjugate base is <strong>' + C('SO4^2-') + '</strong>.')
    },
    {
      id: 'r3-1-q007', topic: 'r3-1', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: T + '2',
      stem: P('What is the conjugate acid of ammonia, ' + C('NH3') + '?'),
      options: [C('NH2-'), C('NH4'), C('NH4+'), C('H3O+')],
      answer: 2,
      misconception: {
        0: C('NH2-') + ' is formed when ammonia <em>loses</em> a proton. That is its conjugate base.',
        1: 'Adding H<sup>+</sup> adds a positive charge as well as a hydrogen. ' + C('NH4') + ' has no charge.',
        3: C('H3O+') + ' is the conjugate acid of water, not of ammonia. A conjugate pair contains the same atoms apart from one H.'
      },
      hints: ['A conjugate acid has one H<sup>+</sup> more than the base.'],
      solution: P(C('NH3 + H+ -> NH4+') + '. The conjugate acid of ammonia is the ammonium ion, <strong>' + C('NH4+') + '</strong>.')
    },
    {
      id: 'r3-1-q008', topic: 'r3-1', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: T + '2',
      stem: P('Which is a conjugate acid–base pair in this reaction?') + P(C('HCO3- + OH- <=> CO3^2- + H2O')),
      options: [
        C('HCO3-') + ' and ' + C('OH-'),
        C('HCO3-') + ' and ' + C('H2O'),
        C('HCO3-') + ' and ' + C('CO3^2-'),
        C('OH-') + ' and ' + C('CO3^2-')
      ],
      answer: 2,
      misconception: {
        0: 'These are the two reactants: the acid and the base. A conjugate pair has one member on each side of the equation.',
        1: 'These are both acids: ' + C('HCO3-') + ' in the forward reaction and ' + C('H2O') + ' in the reverse. A pair is one acid and one base.',
        3: 'These are both bases. Also, they do not differ by a single proton: they contain different atoms.'
      },
      hints: ['Look for two species, one on each side, that differ by exactly one H<sup>+</sup>.'],
      solution: P(C('HCO3-') + ' loses H<sup>+</sup> to become ' + C('CO3^2-') + ': that is one pair (acid / conjugate base). The other pair is ' + C('H2O') + ' / ' + C('OH-') + '.')
    },
    {
      id: 'r3-1-q009', topic: 'r3-1', level: 'sl', tier: 'exam', type: 'multi', marks: 1,
      syllabus: T + '2',
      stem: P('Which of these are conjugate acid–base pairs? Select all that apply.'),
      options: [
        C('H3O+') + ' / ' + C('H2O'),
        C('H3O+') + ' / ' + C('OH-'),
        C('CH3COOH') + ' / ' + C('CH3COO-'),
        C('H2CO3') + ' / ' + C('CO3^2-'),
        C('NH4+') + ' / ' + C('NH3')
      ],
      answer: [0, 2, 4],
      misconception: {
        1: C('H3O+') + ' and ' + C('OH-') + ' differ by <em>two</em> protons. Each is paired with water.',
        3: C('H2CO3') + ' and ' + C('CO3^2-') + ' differ by two protons. The conjugate base of ' + C('H2CO3') + ' is ' + C('HCO3-') + '.'
      },
      hints: ['Count the hydrogens and check the charges. A pair differs by exactly <em>one</em> H<sup>+</sup>.'],
      solution: P('Each correct pair differs by one H<sup>+</sup>: ' + C('H3O+') + '/' + C('H2O') + ', ' + C('CH3COOH') + '/' + C('CH3COO-') + ' and ' + C('NH4+') + '/' + C('NH3') + '. The other two differ by two protons.')
    },
    {
      id: 'r3-1-q010', topic: 'r3-1', level: 'sl', tier: 'challenge', type: 'short', marks: 2,
      syllabus: T + '2',
      stem: P('When concentrated nitric acid and concentrated sulfuric acid are mixed, this equilibrium is set up:') +
        P(C('HNO3 + H2SO4 <=> H2NO3+ + HSO4-')) +
        P('Deduce the role of ' + C('HNO3') + ' in this reaction, and identify both conjugate acid–base pairs.'),
      answer: P(C('HNO3') + ' accepts a proton (it becomes ' + C('H2NO3+') + '), so here it acts as a Brønsted–Lowry <strong>base</strong>.') +
        P('Pairs: ' + C('H2SO4') + ' (acid) / ' + C('HSO4-') + ' (conjugate base); ' + C('H2NO3+') + ' (conjugate acid) / ' + C('HNO3') + ' (base).'),
      markscheme: [
        'HNO<sub>3</sub> is a (Brønsted–Lowry) base: it accepts a proton from H<sub>2</sub>SO<sub>4</sub>.',
        'Both pairs correct: H<sub>2</sub>SO<sub>4</sub> / HSO<sub>4</sub><sup>−</sup> and H<sub>2</sub>NO<sub>3</sub><sup>+</sup> / HNO<sub>3</sub>.'
      ],
      hints: ['Do not decide from the name “nitric acid”. Compare ' + C('HNO3') + ' with ' + C('H2NO3+') + ': has it gained or lost H<sup>+</sup>?',
        'Sulfuric acid is the stronger acid of the two, so it is the proton donor.'],
      solution: P('A species is an acid or a base only within a given reaction. ' + C('H2SO4') + ' donates H<sup>+</sup> and ' + C('HNO3') + ' accepts it.')
    },

    /* ====================================================================
       Reactivity 3.1.3 — amphiprotic species
       ==================================================================== */
    {
      id: 'r3-1-q011', topic: 'r3-1', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: T + '3',
      stem: P('Which species is amphiprotic?'),
      options: [C('CO3^2-'), C('HCO3-'), C('NH4+'), C('Cl-')],
      answer: 1,
      misconception: {
        0: 'The carbonate ion can accept a proton, but it has no hydrogen to donate. It can only act as a base.',
        2: C('NH4+') + ' can donate a proton, but nitrogen has no lone pair left to accept another one. It can only act as an acid.',
        3: 'The chloride ion has no hydrogen to donate, so it cannot act as an acid.'
      },
      hints: ['An amphiprotic species must be able both to donate H<sup>+</sup> (it needs an H) and to accept H<sup>+</sup> (it needs a lone pair).'],
      solution: P(C('HCO3-') + ' can donate a proton (to form ' + C('CO3^2-') + ') and accept a proton (to form ' + C('H2CO3') + '). It is <strong>amphiprotic</strong>.')
    },
    {
      id: 'r3-1-q012', topic: 'r3-1', level: 'sl', tier: 'exam', type: 'short', marks: 2,
      syllabus: T + '3',
      stem: P('The dihydrogenphosphate ion, ' + C('H2PO4-') + ', is amphiprotic. Formulate two equations to show it acting as a Brønsted–Lowry acid with hydroxide ions and as a Brønsted–Lowry base with hydronium ions.'),
      answer: P('As an acid: ' + C('H2PO4- + OH- -> HPO4^2- + H2O')) + P('As a base: ' + C('H2PO4- + H3O+ -> H3PO4 + H2O')),
      markscheme: [
        'Acid: H<sub>2</sub>PO<sub>4</sub><sup>−</sup> + OH<sup>−</sup> → HPO<sub>4</sub><sup>2−</sup> + H<sub>2</sub>O (correct product charge).',
        'Base: H<sub>2</sub>PO<sub>4</sub><sup>−</sup> + H<sub>3</sub>O<sup>+</sup> → H<sub>3</sub>PO<sub>4</sub> + H<sub>2</sub>O. Accept equilibrium arrows, and H<sup>+</sup> for H<sub>3</sub>O<sup>+</sup>.'
      ],
      hints: ['As an acid it loses one H<sup>+</sup>: one H fewer and one more negative charge.', 'As a base it gains one H<sup>+</sup>: one H more and one less negative charge.']
    },
    {
      id: 'r3-1-q013', topic: 'r3-1', level: 'sl', tier: 'exam', type: 'multi', marks: 1,
      syllabus: T + '3',
      stem: P('Which of these species are amphiprotic? Select all that apply.'),
      options: [C('H2O'), C('H2PO4-'), C('NH4+'), C('SO4^2-'), 'glycine, ' + C('H2NCH2COOH')],
      answer: [0, 1, 4],
      misconception: {
        2: C('NH4+') + ' has no lone pair to accept a second proton, so it can only donate.',
        3: C('SO4^2-') + ' has no hydrogen to donate, so it can only accept a proton.'
      },
      hints: ['Check each species for a hydrogen that can be lost as H<sup>+</sup> <em>and</em> a lone pair that can accept one.'],
      solution: P('Water (' + C('OH-') + ' / ' + C('H3O+') + '), dihydrogenphosphate (' + C('HPO4^2-') + ' / ' + C('H3PO4') + ') and glycine (–COOH donates, –NH<sub>2</sub> accepts) can all donate and accept a proton.')
    },
    {
      id: 'r3-1-q014', topic: 'r3-1', level: 'sl', tier: 'challenge', type: 'mcq', marks: 1,
      syllabus: T + '3',
      stem: P('The hydrogenphosphate ion, ' + C('HPO4^2-') + ', is amphiprotic. Which row shows the species formed when it acts as an acid and when it acts as a base?') +
        '<div class="table-scroll"><table class="data"><thead><tr><th scope="col"></th><th scope="col">Acting as an acid</th><th scope="col">Acting as a base</th></tr></thead><tbody>' +
        '<tr><th scope="row">A</th><td>' + C('PO4^3-') + '</td><td>' + C('H2PO4-') + '</td></tr>' +
        '<tr><th scope="row">B</th><td>' + C('H2PO4-') + '</td><td>' + C('PO4^3-') + '</td></tr>' +
        '<tr><th scope="row">C</th><td>' + C('PO4^2-') + '</td><td>' + C('H2PO4^2-') + '</td></tr>' +
        '<tr><th scope="row">D</th><td>' + C('PO4^3-') + '</td><td>' + C('H3PO4') + '</td></tr>' +
        '</tbody></table></div>',
      options: ['A', 'B', 'C', 'D'],
      answer: 0,
      misconception: {
        1: 'The columns are swapped. An acid <em>loses</em> H<sup>+</sup>, so it ends up with fewer hydrogens; a base gains H<sup>+</sup>.',
        2: 'The hydrogen counts are right but the charges are not. Losing H<sup>+</sup> makes the charge one more negative; gaining H<sup>+</sup> makes it one less negative.',
        3: C('H3PO4') + ' is two protons away from ' + C('HPO4^2-') + '. Acting as a base, it gains only one.'
      },
      hints: ['Change the hydrogen count by one and the charge by one, in the matching direction.'],
      solution: M(C('HPO4^2- -> PO4^3- + H+') + ' (acid)') + M(C('HPO4^2- + H+ -> H2PO4-') + ' (base)') + P('So row <strong>A</strong>.')
    },

    /* ====================================================================
       Reactivity 3.1.4 — the pH scale
       ==================================================================== */
    {
      id: 'r3-1-q015', topic: 'r3-1', level: 'sl', tier: 'foundation', type: 'numeric', marks: 1,
      syllabus: T + '4',
      stem: P('A solution has ' + H + ' = ' + E('4.7', -3) + ' ' + MD + '. Calculate its pH. Give your answer to 2 decimal places.'),
      answer: 2.3279, tolerance: { abs: 0.02 },
      hints: ['pH = −log<sub>10</sub>' + H + '.', 'The answer is between 2 and 3.'],
      solution: M('pH = −log<sub>10</sub>(' + E('4.7', -3) + ') = 2.3279…') + P('pH = <strong>2.33</strong>')
    },
    {
      id: 'r3-1-q016', topic: 'r3-1', level: 'sl', tier: 'foundation', type: 'numeric', marks: 1,
      syllabus: T + '4',
      stem: P('A sample of tomato juice has a pH of 5.62. Calculate ' + H + ' in ' + MD + '.'),
      answer: 2.3988e-6, tolerance: '2%', sigfigs: [2, 3], unit: 'mol dm-3',
      hints: [H + ' = 10<sup>−pH</sup>. Do not forget the minus sign.', 'The answer is between 10<sup>−5</sup> and 10<sup>−6</sup>.'],
      solution: M(H + ' = 10<sup>−5.62</sup> = ' + E('2.40', -6) + ' ' + MD) + P('Accept ' + E('2.4', -6) + ' ' + MD + '.')
    },
    {
      id: 'r3-1-q017', topic: 'r3-1', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: T + '4',
      stem: P('Solution X has a pH of 3. Solution Y has a pH of 5. How does ' + H + ' in X compare with ' + H + ' in Y?'),
      options: [
        H + ' in X is 2 times greater.',
        H + ' in X is 100 times greater.',
        H + ' in X is 100 times smaller.',
        H + ' in X is 5/3 times greater.'
      ],
      answer: 1,
      misconception: {
        0: 'pH is a logarithmic scale. A difference of 2 pH units is not a factor of 2.',
        2: 'A <em>lower</em> pH means a <em>higher</em> ' + H + '. X has the lower pH.',
        3: 'You cannot divide pH values to compare concentrations. Each pH unit is a factor of 10.'
      },
      hints: ['Each pH unit is a tenfold change in ' + H + '.'],
      solution: P('The pH values differ by 2, so the concentrations differ by 10<sup>2</sup> = 100. X has the lower pH, so its ' + H + ' is <strong>100 times greater</strong>.')
    },
    {
      id: 'r3-1-q018', topic: 'r3-1', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: T + '4',
      stem: P('A student wants to measure the pH of a colourless solution to 2 decimal places. What should the student use?'),
      options: [
        'Universal indicator paper and a colour chart.',
        'A calibrated pH meter.',
        'Red and blue litmus paper.',
        'A thermometer, because neutralization is exothermic.'
      ],
      answer: 1,
      misconception: {
        0: 'Universal indicator gives the pH only to about the nearest whole number, by comparing colours.',
        2: 'Litmus shows only whether a solution is acidic or alkaline. It gives no pH value.',
        3: 'A thermometer measures temperature, not pH. A temperature change does not tell you the pH of a solution.'
      },
      hints: ['Which instrument gives a numerical reading?'],
      solution: P('A <strong>pH meter</strong>, calibrated with buffer solutions of known pH, reads pH to 1 or 2 decimal places. Universal indicator is quicker but only gives an approximate value.')
    },
    {
      id: 'r3-1-q019', topic: 'r3-1', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: T + '4',
      stem: P('10.0 ' + U('cm3') + ' of hydrochloric acid with pH 1.00 is diluted with water to a total volume of 1.00 ' + U('dm3') + '. What is the pH of the diluted solution?'),
      options: ['1.00', '2.00', '3.00', '−3.00'],
      answer: 2,
      misconception: {
        0: 'Dilution lowers ' + H + ', so the pH must change. Strength (full ionization) does not change, but concentration does.',
        1: 'That is a tenfold dilution. 10.0 ' + U('cm3') + ' to 1000 ' + U('cm3') + ' is a hundredfold dilution.',
        3: 'A pH below zero would need ' + H + ' greater than 1 ' + MD + '. Diluting makes ' + H + ' smaller, so the pH goes up.'
      },
      hints: ['By what factor has the volume increased?', 'Each tenfold dilution of a strong acid raises the pH by 1.'],
      solution: P('The volume increases from 10.0 ' + U('cm3') + ' to 1000 ' + U('cm3') + ': a factor of 100. ' + H + ' falls from 0.100 to ' + E('1.00', -3) + ' ' + MD + ', so the pH rises by 2, to <strong>3.00</strong>.')
    },
    {
      id: 'r3-1-q020', topic: 'r3-1', level: 'sl', tier: 'exam', type: 'numeric', marks: 1,
      syllabus: T + '4',
      stem: P('A solution of hydrochloric acid has a pH of 1.35. Calculate the concentration of the hydrochloric acid, in ' + MD + '.'),
      answer: 0.044668, tolerance: '2%', sigfigs: [2, 3], unit: 'mol dm-3',
      hints: ['HCl is a strong acid, so its concentration equals ' + H + '.', H + ' = 10<sup>−1.35</sup>.'],
      solution: M(H + ' = 10<sup>−1.35</sup> = 0.0447 ' + MD) + P('HCl is fully ionized, so <i>c</i>(HCl) = <strong>0.045 ' + MD + '</strong> (0.0447).')
    },
    {
      id: 'r3-1-q021', topic: 'r3-1', level: 'sl', tier: 'challenge', type: 'numeric', marks: 2,
      syllabus: T + '4',
      stem: P('Equal volumes of two solutions of nitric acid are mixed. One has a pH of 2.00 and the other a pH of 4.00. Calculate the pH of the mixture. Give your answer to 2 decimal places.'),
      answer: 2.2967, tolerance: { abs: 0.02 },
      hints: ['You cannot average pH values. Convert each pH to ' + H + ' first.',
        'Mixing equal volumes halves each concentration. Add the two halved concentrations, then take −log<sub>10</sub>.'],
      solution: M(H + ' = 1.0 × 10<sup>−2</sup> and 1.0 × 10<sup>−4</sup> ' + MD) +
        M('after mixing: ' + H + ' = (0.0100 + 0.000100) / 2 = 0.00505 ' + MD) +
        M('pH = −log<sub>10</sub>(0.00505) = 2.2967… = <strong>2.30</strong>') +
        P('The average of the two pH values, 3.00, is wrong: the more acidic solution dominates because pH is a log scale.')
    },

    /* ====================================================================
       Reactivity 3.1.5 — Kw
       ==================================================================== */
    {
      id: 'r3-1-q022', topic: 'r3-1', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: T + '5',
      stem: P('A solution at 298 K has ' + H + ' = ' + E('1.0', -3) + ' ' + MD + '. What is ' + OH + '?'),
      options: [E('1.0', -3) + ' ' + MD, E('1.0', -11) + ' ' + MD, E('1.0', -17) + ' ' + MD, E('1.0', 11) + ' ' + MD],
      answer: 1,
      misconception: {
        0: H + ' and ' + OH + ' are equal only in a neutral solution. This solution is acidic.',
        2: 'You multiplied ' + KW + ' by ' + H + '. Rearrange ' + KW + ' = ' + H + OH + ' and divide.',
        3: 'You divided the wrong way round. A concentration of 10<sup>11</sup> ' + MD + ' is impossible.'
      },
      hints: [KW + ' = ' + H + OH + ' = ' + KWV + ' at 298 K.'],
      solution: M(OH + ' = ' + KW + ' / ' + H + ' = ' + KWV + ' / ' + E('1.0', -3) + ' = <strong>' + E('1.0', -11) + ' ' + MD + '</strong>')
    },
    {
      id: 'r3-1-q023', topic: 'r3-1', level: 'sl', tier: 'foundation', type: 'numeric', marks: 1,
      syllabus: T + '5',
      stem: P('Calculate the pH of 0.020 ' + MD + ' sodium hydroxide solution at 298 K. Give your answer to 2 decimal places.'),
      answer: 12.301, tolerance: { abs: 0.02 },
      hints: ['NaOH is a strong base: ' + OH + ' = 0.020 ' + MD + '.', H + ' = ' + KWV + ' / 0.020. Then pH = −log<sub>10</sub>' + H + '.'],
      solution: M(H + ' = ' + KWV + ' / 0.020 = ' + E('5.0', -13) + ' ' + MD) + M('pH = −log<sub>10</sub>(' + E('5.0', -13) + ') = 12.30') + P('pH = <strong>12.30</strong>')
    },
    {
      id: 'r3-1-q024', topic: 'r3-1', level: 'sl', tier: 'foundation', type: 'order', marks: 1,
      syllabus: T + '5',
      stem: P('Put these steps in order to calculate the pH of a solution of a strong base, such as potassium hydroxide, of known concentration.'),
      options: [
        'Write [OH<sup>−</sup>] equal to the concentration of the base.',
        'Divide <i>K</i><sub>w</sub> (1.00 × 10<sup>−14</sup>) by [OH<sup>−</sup>] to find [H<sup>+</sup>].',
        'Calculate pH = −log<sub>10</sub>[H<sup>+</sup>].',
        'Round to 2 decimal places and check that the pH is above 7.'
      ],
      hints: ['You need [H<sup>+</sup>] before you can use the pH equation.'],
      solution: P('A strong base gives ' + OH + ' directly. ' + KW + ' converts it to ' + H + ', and then pH = −log<sub>10</sub>' + H + '. An alkaline solution must have pH above 7 at 298 K.')
    },
    {
      id: 'r3-1-q025', topic: 'r3-1', level: 'sl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: T + '5',
      stem: P('Calculate the pH of 0.0035 ' + MD + ' lithium hydroxide solution at 298 K. Give your answer to 2 decimal places.'),
      answer: 11.5441, tolerance: { abs: 0.02 },
      hints: ['LiOH is a group 1 hydroxide, so it is a strong base.', 'Find ' + H + ' from ' + KW + ', then the pH.'],
      solution: M(OH + ' = 0.0035 ' + MD) + M(H + ' = ' + KWV + ' / 0.0035 = ' + E('2.86', -12) + ' ' + MD) + M('pH = −log<sub>10</sub>(' + E('2.86', -12) + ') = 11.544… = <strong>11.54</strong>')
    },
    {
      id: 'r3-1-q026', topic: 'r3-1', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: T + '5',
      stem: P('A few drops of concentrated sodium hydroxide solution are added to pure water at 298 K. What happens to ' + H + ' and to ' + KW + '?') +
        '<div class="table-scroll"><table class="data"><thead><tr><th scope="col"></th><th scope="col">[H<sup>+</sup>]</th><th scope="col"><i>K</i><sub>w</sub></th></tr></thead><tbody>' +
        '<tr><th scope="row">A</th><td>decreases</td><td>stays the same</td></tr>' +
        '<tr><th scope="row">B</th><td>stays the same</td><td>increases</td></tr>' +
        '<tr><th scope="row">C</th><td>decreases</td><td>decreases</td></tr>' +
        '<tr><th scope="row">D</th><td>falls to zero</td><td>stays the same</td></tr>' +
        '</tbody></table></div>',
      options: ['A', 'B', 'C', 'D'],
      answer: 0,
      misconception: {
        1: 'Adding OH<sup>−</sup> cannot leave ' + H + ' unchanged, because the product ' + H + OH + ' must stay equal to ' + KW + '.',
        2: KW + ' depends only on temperature. At 298 K it stays 1.00 × 10<sup>−14</sup>.',
        3: 'Every aqueous solution contains some H<sup>+</sup>. ' + H + ' becomes very small, but never zero.'
      },
      hints: [KW + ' is a constant at a given temperature. If ' + OH + ' goes up, what must happen to ' + H + '?'],
      solution: P(OH + ' increases. Because ' + KW + ' = ' + H + OH + ' is constant at 298 K, ' + H + ' must decrease. ' + KW + ' itself does not change: row <strong>A</strong>.')
    },
    {
      id: 'r3-1-q027', topic: 'r3-1', level: 'sl', tier: 'exam', type: 'multi', marks: 1,
      syllabus: T + '5',
      stem: P('Which statements about pure water at 298 K are correct? Select all that apply.'),
      options: [
        H + ' = ' + OH,
        H + ' = ' + E('1.00', -7) + ' ' + MD,
        'It contains no ions.',
        KW + ' = ' + H + ' + ' + OH,
        'Its pH is 7.00.'
      ],
      answer: [0, 1, 4],
      misconception: {
        2: 'Water ionizes slightly (' + C('H2O <=> H+ + OH-') + '), so pure water contains a small concentration of ions.',
        3: KW + ' is the <em>product</em> of the two concentrations, not their sum.'
      },
      hints: ['Water ionizes to give equal amounts of H<sup>+</sup> and OH<sup>−</sup>. Use ' + KW + ' = ' + KWV + '.'],
      solution: P('In pure water ' + H + ' = ' + OH + ', so ' + H + '<sup>2</sup> = ' + KWV + ' and ' + H + ' = ' + E('1.00', -7) + ' ' + MD + '. pH = 7.00. ' + KW + ' is a product, and water does contain a few ions.')
    },
    {
      id: 'r3-1-q028', topic: 'r3-1', level: 'sl', tier: 'challenge', type: 'numeric', marks: 2,
      syllabus: T + '5',
      stem: P('In a solution at 298 K, ' + OH + ' is exactly 1000 times greater than ' + H + '. Calculate the pH of the solution.'),
      answer: 8.5, tolerance: { abs: 0.02 },
      hints: ['Write ' + OH + ' = 1000' + H + ' and substitute into ' + KW + ' = ' + H + OH + '.',
        'You get 1000' + H + '<sup>2</sup> = ' + KWV + '. Solve for ' + H + '.'],
      solution: M(H + ' × 1000' + H + ' = ' + KWV) + M(H + '<sup>2</sup> = ' + E('1.00', -17) + ', so ' + H + ' = ' + E('3.16', -9) + ' ' + MD) +
        M('pH = −log<sub>10</sub>(' + E('3.16', -9) + ') = <strong>8.50</strong>') +
        P('Check: pH is above 7, as it must be when ' + OH + ' &gt; ' + H + '.')
    },

    /* ====================================================================
       Reactivity 3.1.6 — strong and weak acids and bases
       ==================================================================== */
    {
      id: 'r3-1-q029', topic: 'r3-1', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: T + '6',
      stem: P('Which of these is a weak acid?'),
      options: [C('HNO3'), C('HBr'), C('CH3COOH'), C('H2SO4')],
      answer: 2,
      misconception: {
        0: 'Nitric acid is one of the strong acids: it is completely ionized in water.',
        1: 'Hydrobromic acid is a strong acid, like HCl and HI.',
        3: 'Sulfuric acid is a strong acid: its first proton is completely ionized.'
      },
      hints: ['The strong acids to know are HCl, HBr, HI, ' + C('HNO3') + ' and ' + C('H2SO4') + '.'],
      solution: P('Ethanoic acid, ' + C('CH3COOH') + ', is a weak acid: only a small fraction of its molecules ionize in water. The others are strong acids.')
    },
    {
      id: 'r3-1-q030', topic: 'r3-1', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: T + '6',
      stem: P('What does it mean to say that hydrochloric acid is a <strong>strong</strong> acid?'),
      options: [
        'It is completely ionized in aqueous solution.',
        'It has a high concentration.',
        'It always has a pH below 1.',
        'It reacts with metals.'
      ],
      answer: 0,
      misconception: {
        1: 'Concentration is how much acid is dissolved per dm<sup>3</sup>. Strength is about the extent of ionization. A strong acid can be very dilute.',
        2: 'The pH depends on concentration too: 0.0010 ' + MD + ' HCl is a strong acid with pH 3.00.',
        3: 'Weak acids react with reactive metals too, only more slowly at the same concentration.'
      },
      hints: ['Strength describes the extent of ionization.'],
      solution: P('A strong acid is <strong>completely ionized</strong> in aqueous solution: ' + C('HCl + H2O -> H3O+ + Cl-') + ' goes to completion.')
    },
    {
      id: 'r3-1-q031', topic: 'r3-1', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: T + '6',
      stem: P('Which base is a strong base?'),
      options: [C('NH3'), C('KOH'), C('CH3NH2'), C('H2O')],
      answer: 1,
      misconception: {
        0: 'Ammonia reacts with water only partly (' + C('NH3 + H2O <=> NH4+ + OH-') + '). It is a weak base.',
        2: 'Methylamine, like ammonia, accepts protons from water only partly. It is a weak base.',
        3: 'Water can act as a base, but only very weakly.'
      },
      hints: ['The strong bases you need to know are the group 1 hydroxides.'],
      solution: P('Potassium hydroxide is a group 1 hydroxide. It is completely dissociated into ' + C('K+') + ' and ' + C('OH-') + ' in water, so it is a <strong>strong base</strong>.')
    },
    {
      id: 'r3-1-q032', topic: 'r3-1', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: T + '6',
      stem: P('Separate 50.0 ' + U('cm3') + ' samples of 0.10 ' + MD + ' hydrochloric acid and 0.10 ' + MD + ' ethanoic acid each react with an excess of magnesium ribbon. Which is the <strong>same</strong> for both acids?'),
      options: ['The initial rate of reaction.', 'The pH before the magnesium is added.', 'The total volume of hydrogen produced.', 'The electrical conductivity of the acid.'],
      answer: 2,
      misconception: {
        0: 'The rate depends on ' + H + ', which is much higher in the strong acid. HCl reacts faster.',
        1: 'At the same concentration the strong acid has the higher ' + H + ', so the lower pH.',
        3: 'The strong acid has many more ions in solution, so it conducts better.'
      },
      hints: ['The two samples contain the same amount (in mol) of acid. What happens to the weak acid equilibrium as H<sup>+</sup> is used up?'],
      solution: P('Both samples contain 0.0050 mol of acid. As magnesium removes H<sup>+</sup>, the ethanoic acid equilibrium shifts to the right and more molecules ionize, until all the acid has reacted. So the <strong>total volume of hydrogen is the same</strong>; it is just produced more slowly by the weak acid.')
    },
    {
      id: 'r3-1-q033', topic: 'r3-1', level: 'sl', tier: 'exam', type: 'short', marks: 3,
      syllabus: T + '6',
      stem: P('You are given two unlabelled bottles. One contains 0.10 ' + MD + ' hydrochloric acid and the other 0.10 ' + MD + ' ethanoic acid. Describe <strong>two</strong> tests that would tell them apart. For each, state the result for hydrochloric acid and give the reason.'),
      answer: P('Test 1: measure the pH with a pH meter (or universal indicator). Hydrochloric acid has the lower pH.') +
        P('Test 2: measure the electrical conductivity, or add a piece of magnesium (or calcium carbonate) and compare the rate of bubbling. Hydrochloric acid has the higher conductivity and reacts faster.') +
        P('Reason: HCl is a strong acid and is completely ionized, so at the same concentration it has a higher ' + H + ' (and more ions) than ethanoic acid, which is only partly ionized.'),
      markscheme: [
        'One valid test with the correct result for HCl: lower pH (pH meter or universal indicator).',
        'A second valid test with the correct result for HCl: higher conductivity, or faster rate of gas production with Mg / CaCO<sub>3</sub>.',
        'Reason: HCl is completely ionized / a strong acid, so it has a higher [H<sup>+</sup>] (or more ions) at the same concentration.'
      ],
      hints: ['Which properties depend on ' + H + ' or on the number of ions in solution?', 'Do not use total volume of gas or the volume of alkali needed: those are the same for both.']
    },
    {
      id: 'r3-1-q034', topic: 'r3-1', level: 'sl', tier: 'exam', type: 'order', marks: 1,
      syllabus: T + '6',
      stem: P('Put these solutions in order of <strong>increasing</strong> pH (lowest pH first). All are at 298 K, and all except water have concentration 0.10 ' + MD + '.'),
      options: [
        'hydrochloric acid, ' + C('HCl'),
        'ethanoic acid, ' + C('CH3COOH'),
        'pure water',
        'ammonia, ' + C('NH3'),
        'sodium hydroxide, ' + C('NaOH')
      ],
      hints: ['Strong acid lowest, strong base highest.', 'A weak acid has a higher pH than a strong acid of the same concentration, but it is still below 7. A weak base is above 7 but below a strong base.'],
      solution: P('HCl (fully ionized, pH 1.00) &lt; ' + C('CH3COOH') + ' (partly ionized, pH about 3) &lt; water (7.00) &lt; ' + C('NH3') + ' (weak base, pH about 11) &lt; NaOH (strong base, pH 13.00).')
    },
    {
      id: 'r3-1-q035', topic: 'r3-1', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: T + '6',
      stem: P('Which statement about acid strength and concentration is correct?'),
      options: [
        'A strong acid always has a lower pH than a weak acid.',
        'A dilute solution of a strong acid can have a higher pH than a concentrated solution of a weak acid.',
        'Diluting a weak acid turns it into a strong acid.',
        'A concentrated acid is always a strong acid.'
      ],
      answer: 1,
      misconception: {
        0: 'The pH depends on both strength and concentration. A very dilute strong acid has only a small ' + H + '.',
        2: 'Strength is a property of the acid (its extent of ionization). Dilution changes the concentration, not whether the acid is strong or weak.',
        3: 'Glacial ethanoic acid is very concentrated, but ethanoic acid is still a weak acid.'
      },
      hints: ['Strength and concentration are separate ideas. pH depends on ' + H + ', which depends on both.'],
      solution: P('For example, 0.0010 ' + MD + ' HCl has pH 3.00, while 1.0 ' + MD + ' ethanoic acid has a pH of about 2.4. A dilute strong acid can have the <strong>higher pH</strong>.')
    },
    {
      id: 'r3-1-q036', topic: 'r3-1', level: 'sl', tier: 'challenge', type: 'mcq', marks: 1,
      syllabus: T + '6',
      stem: P('In aqueous ethanoic acid the equilibrium below lies well to the left.') + P(C('CH3COOH + H2O <=> CH3COO- + H3O+')) + P('Which statement explains this?'),
      options: [
        C('H3O+') + ' is a stronger acid than ' + C('CH3COOH') + '.',
        C('H2O') + ' is a stronger base than ' + C('CH3COO-') + '.',
        C('CH3COOH') + ' is a stronger acid than ' + C('H3O+') + '.',
        'There is more water than ethanoic acid in the solution.'
      ],
      answer: 0,
      misconception: {
        1: 'If water were the stronger base, it would win the proton and the equilibrium would lie to the right. In fact ' + C('CH3COO-') + ' is the stronger base.',
        2: 'If ethanoic acid were the stronger acid, it would give its proton away and the equilibrium would lie to the right.',
        3: 'A large amount of water would push the equilibrium to the right, not the left. The position is set by the relative strengths of the acids and bases.'
      },
      hints: ['Two acids compete to donate a proton: ' + C('CH3COOH') + ' on the left and ' + C('H3O+') + ' on the right. The equilibrium lies on the side of the <em>weaker</em> acid.'],
      solution: P('An acid–base equilibrium lies on the side of the weaker acid and weaker base. It lies to the left, so ' + C('CH3COOH') + ' is the weaker acid: <strong>' + C('H3O+') + ' is the stronger acid</strong> (and ' + C('CH3COO-') + ' is a stronger base than ' + C('H2O') + ').')
    },

    /* ====================================================================
       Reactivity 3.1.7 — neutralization
       ==================================================================== */
    {
      id: 'r3-1-q037', topic: 'r3-1', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: T + '7',
      stem: P('What are the products when hydrochloric acid reacts with calcium carbonate?'),
      options: [
        C('CaCl2') + ' and ' + C('H2'),
        C('CaCl2') + ', ' + C('H2O') + ' and ' + C('CO2'),
        C('CaCl') + ', ' + C('H2O') + ' and ' + C('CO2'),
        C('Ca(OH)2') + ' and ' + C('CO2')
      ],
      answer: 1,
      misconception: {
        0: 'Hydrogen comes from an acid and a reactive <em>metal</em>. A carbonate gives carbon dioxide and water.',
        2: 'The calcium ion is ' + C('Ca^2+') + ', so it needs two chloride ions: ' + C('CaCl2') + '.',
        3: 'An acid with a carbonate makes a salt of the acid. Hydrochloric acid makes chlorides, not hydroxides.'
      },
      hints: ['acid + carbonate → salt + water + carbon dioxide.'],
      solution: M(C('CaCO3 + 2HCl -> CaCl2 + H2O + CO2')) + P('The products are calcium chloride, water and carbon dioxide.')
    },
    {
      id: 'r3-1-q038', topic: 'r3-1', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: T + '7',
      stem: P('What is the ionic equation for the neutralization of any strong acid by any strong base in aqueous solution?'),
      options: [
        C('H+(aq) + OH-(aq) -> H2O(l)'),
        C('Na+(aq) + Cl-(aq) -> NaCl(s)'),
        C('H2(g) + O2(g) -> H2O(l)'),
        C('HCl(aq) + NaOH(aq) -> NaCl(aq) + H2O(l)')
      ],
      answer: 0,
      misconception: {
        1: C('Na+') + ' and ' + C('Cl-') + ' are spectator ions. They stay in solution and are left out of the ionic equation.',
        2: 'Water is not formed from the elements in neutralization. It comes from H<sup>+</sup> and OH<sup>−</sup> ions.',
        3: 'This is a full equation for one particular acid and base, not the ionic equation that applies to all of them.'
      },
      hints: ['Remove the spectator ions: the metal ion and the anion of the acid.'],
      solution: P('With the spectator ions removed, every strong acid–strong base neutralization is ' + C('H+(aq) + OH-(aq) -> H2O(l)') + '.')
    },
    {
      id: 'r3-1-q039', topic: 'r3-1', level: 'sl', tier: 'foundation', type: 'multi', marks: 1,
      syllabus: T + '7',
      stem: P('Which of these react with dilute hydrochloric acid to give a salt and water <strong>only</strong>? Select all that apply.'),
      options: [
        'copper(II) oxide, ' + C('CuO'),
        'potassium hydroxide, ' + C('KOH'),
        'sodium carbonate, ' + C('Na2CO3'),
        'magnesium, ' + C('Mg'),
        'sodium hydrogencarbonate, ' + C('NaHCO3')
      ],
      answer: [0, 1],
      misconception: {
        2: 'A carbonate also gives carbon dioxide.',
        3: 'A metal gives a salt and hydrogen, not water. That is a redox reaction.',
        4: 'A hydrogencarbonate also gives carbon dioxide.'
      },
      hints: ['Metal oxides and hydroxides give salt + water. What else forms with carbonates and hydrogencarbonates?'],
      solution: P('Metal oxides and metal hydroxides give a salt and water only: ' + C('CuO + 2HCl -> CuCl2 + H2O') + ', ' + C('KOH + HCl -> KCl + H2O') + '. Carbonates and hydrogencarbonates also give ' + C('CO2') + '; magnesium gives ' + C('H2') + '.')
    },
    {
      id: 'r3-1-q040', topic: 'r3-1', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: T + '7',
      stem: P('Which is the correctly balanced equation for the reaction of sulfuric acid with potassium hydroxide?'),
      options: [
        C('H2SO4 + KOH -> KSO4 + H2O'),
        C('H2SO4 + 2KOH -> K2SO4 + 2H2O'),
        C('H2SO4 + 2KOH -> K2SO4 + H2O'),
        C('H2SO4 + 2KOH -> K2SO4 + H2 + O2')
      ],
      answer: 1,
      misconception: {
        0: 'The sulfate ion is ' + C('SO4^2-') + ' and the potassium ion is ' + C('K+') + ', so potassium sulfate is ' + C('K2SO4') + '.',
        2: 'Count the hydrogens: 4 H on the left (2 from the acid, 2 from the hydroxide) need 2 ' + C('H2O') + ' on the right.',
        3: 'Neutralization forms water, not hydrogen and oxygen gases.'
      },
      hints: ['Write the salt formula from the charges first: ' + C('K+') + ' and ' + C('SO4^2-') + '.'],
      solution: P(C('K2SO4') + ' needs two ' + C('KOH') + '. Two H<sup>+</sup> from the acid and two OH<sup>−</sup> from the base form two ' + C('H2O') + ': ' + C('H2SO4 + 2KOH -> K2SO4 + 2H2O') + '.')
    },
    {
      id: 'r3-1-q041', topic: 'r3-1', level: 'sl', tier: 'exam', type: 'short', marks: 2,
      syllabus: T + '7',
      stem: P('Formulate balanced equations for the reactions of:') +
        '<ol type="a"><li>nitric acid with magnesium oxide</li><li>sulfuric acid with sodium hydrogencarbonate.</li></ol>',
      answer: P('a) ' + C('MgO + 2HNO3 -> Mg(NO3)2 + H2O')) + P('b) ' + C('2NaHCO3 + H2SO4 -> Na2SO4 + 2H2O + 2CO2')),
      markscheme: [
        'MgO + 2HNO<sub>3</sub> → Mg(NO<sub>3</sub>)<sub>2</sub> + H<sub>2</sub>O (correct salt formula and balanced).',
        '2NaHCO<sub>3</sub> + H<sub>2</sub>SO<sub>4</sub> → Na<sub>2</sub>SO<sub>4</sub> + 2H<sub>2</sub>O + 2CO<sub>2</sub> (correct products and balanced).'
      ],
      hints: ['Magnesium forms ' + C('Mg^2+') + ', so its nitrate needs two ' + C('NO3-') + '.', 'Sodium sulfate is ' + C('Na2SO4') + ', so you need two ' + C('NaHCO3') + '. Each one gives one ' + C('H2O') + ' and one ' + C('CO2') + '.']
    },
    {
      id: 'r3-1-q042', topic: 'r3-1', level: 'sl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: T + '7',
      stem: P('25.00 ' + U('cm3') + ' of hydrochloric acid is exactly neutralized by 18.40 ' + U('cm3') + ' of 0.120 ' + MD + ' sodium hydroxide solution. Calculate the concentration of the hydrochloric acid, in ' + MD + '.'),
      answer: 0.08832, tolerance: '1%', sigfigs: 3, unit: 'mol dm-3',
      hints: ['Amount of NaOH = <i>c</i> × <i>V</i>, with <i>V</i> in ' + U('dm3') + '.', 'HCl and NaOH react 1 : 1. Divide the amount of HCl by 0.02500 ' + U('dm3') + '.'],
      solution: M('<i>n</i>(NaOH) = 0.120 × 0.01840 = ' + E('2.208', -3) + ' ' + U('mol')) + M('<i>n</i>(HCl) = ' + E('2.208', -3) + ' ' + U('mol') + ' (1 : 1)') +
        M('<i>c</i>(HCl) = ' + E('2.208', -3) + ' / 0.02500 = <strong>0.0883 ' + MD + '</strong>')
    },

    /* ====================================================================
       Reactivity 3.1.8 — pH curves (strong acid–strong base)
       ==================================================================== */
    {
      id: 'r3-1-q043', topic: 'r3-1', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: T + '8',
      stem: P('Sodium hydroxide solution is added to hydrochloric acid. What is the pH at the equivalence point at 298 K?'),
      options: ['1.00', '7.00', '9.00', '13.00'],
      answer: 1,
      misconception: {
        0: 'pH 1.00 is the pH at the start for 0.10 ' + MD + ' HCl, before any base is added.',
        2: 'A pH above 7 at the equivalence point happens with a weak acid and a strong base (Additional HL). Here both are strong.',
        3: 'pH 13 is roughly where the curve levels off, with a large excess of 0.10 ' + MD + ' NaOH.'
      },
      hints: ['At the equivalence point only the salt (NaCl) and water are present.'],
      solution: P('At the equivalence point, the solution contains only NaCl, a salt of a strong acid and a strong base, in water. It is neutral: <strong>pH 7.00</strong> at 298 K.')
    },
    {
      id: 'r3-1-q044', topic: 'r3-1', level: 'sl', tier: 'exam', type: 'numeric', marks: 1,
      syllabus: T + '8',
      stem: P('A pH curve is recorded as potassium hydroxide solution is added to 20.00 ' + U('cm3') + ' of 0.0750 ' + MD + ' nitric acid. At what pH does the curve start? Give your answer to 2 decimal places.'),
      answer: 1.1249, tolerance: { abs: 0.02 },
      hints: ['Before any base is added, the flask contains only the acid.', 'Nitric acid is strong, so ' + H + ' = 0.0750 ' + MD + '.'],
      solution: M('pH = −log<sub>10</sub>(0.0750) = 1.1249… = <strong>1.12</strong>') + P('The volume of acid does not affect the starting pH, only its concentration.')
    },
    {
      id: 'r3-1-q045', topic: 'r3-1', level: 'sl', tier: 'exam', type: 'short', marks: 3,
      syllabus: T + '8',
      stem: P('0.100 ' + MD + ' sodium hydroxide is added from a burette to 20.00 ' + U('cm3') + ' of 0.100 ' + MD + ' hydrochloric acid, until 40.00 ' + U('cm3') + ' has been added. Describe the shape of the pH curve, giving the pH at the start, the volume and pH of the equivalence point, and the approximate pH at the end.'),
      answer: P('The curve starts at pH 1.00 and rises slowly. Around 20.00 ' + U('cm3') + ' it rises almost vertically, from about pH 3 to about pH 11. The equivalence point is at 20.00 ' + U('cm3') + ' and pH 7.00. After it the curve levels off, reaching about pH 12.5 at 40.00 ' + U('cm3') + '.'),
      markscheme: [
        'Starts at pH 1.00 (and rises slowly at first).',
        'Steep / almost vertical section with the equivalence point at 20.00 cm<sup>3</sup> and pH 7.',
        'Levels off at a high pH, about 12.5 (accept 12–13).'
      ],
      hints: ['Starting pH: −log<sub>10</sub>(0.100).', 'At 40.00 ' + U('cm3') + ', 20.00 ' + U('cm3') + ' of NaOH is in excess in a total volume of 60.00 ' + U('cm3') + '.'],
      solution: M('end: excess OH<sup>−</sup> = 0.100 × 0.02000 = ' + E('2.00', -3) + ' mol in 0.06000 ' + U('dm3')) +
        M(OH + ' = 0.0333 ' + MD + '; ' + H + ' = ' + E('3.0', -13) + '; pH = 12.52')
    },
    {
      id: 'r3-1-q046', topic: 'r3-1', level: 'sl', tier: 'exam', type: 'multi', marks: 1,
      syllabus: T + '8',
      stem: P('Which features belong to the pH curve for a strong acid titrated with a strong base? Select all that apply.'),
      options: [
        'The equivalence point is at pH 7 (at 298 K).',
        'There is a steep, almost vertical section around the equivalence point.',
        'The starting pH depends on the concentration of the acid.',
        'There is a buffer region where the pH changes very little at the start.',
        'The pH at half the equivalence volume equals the p<i>K</i><sub>a</sub> of the acid.'
      ],
      answer: [0, 1, 2],
      misconception: {
        3: 'A buffer region appears when a <em>weak</em> acid is titrated (Additional HL). A strong acid curve just rises slowly at first.',
        4: 'Reading p<i>K</i><sub>a</sub> at half-equivalence applies to weak acids (Additional HL). A strong acid is fully ionized.'
      },
      hints: ['Two of the options describe weak-acid curves.'],
      solution: P('A strong acid–strong base curve starts at a pH set by the acid concentration, rises slowly, then rises steeply through pH 7 at the equivalence point and levels off. Buffer regions and p<i>K</i><sub>a</sub> readings belong to weak acid curves.')
    },
    {
      id: 'r3-1-q047', topic: 'r3-1', level: 'sl', tier: 'challenge', type: 'numeric', marks: 3,
      syllabus: T + '8',
      stem: P('20.00 ' + U('cm3') + ' of 0.100 ' + MD + ' sodium hydroxide is added to 25.00 ' + U('cm3') + ' of 0.100 ' + MD + ' hydrochloric acid. Calculate the pH of the mixture. Give your answer to 2 decimal places.'),
      answer: 1.9542, tolerance: { abs: 0.02 },
      hints: ['Find the amounts of H<sup>+</sup> and OH<sup>−</sup>. Which is in excess, and by how much?',
        'The excess is now in the <em>total</em> volume, 45.00 ' + U('cm3') + '.'],
      solution: M('<i>n</i>(H<sup>+</sup>) = 0.100 × 0.02500 = ' + E('2.50', -3) + ' mol; <i>n</i>(OH<sup>−</sup>) = 0.100 × 0.02000 = ' + E('2.00', -3) + ' mol') +
        M('excess H<sup>+</sup> = ' + E('5.0', -4) + ' mol in 0.04500 ' + U('dm3')) +
        M(H + ' = ' + E('5.0', -4) + ' / 0.04500 = 0.0111 ' + MD) +
        M('pH = −log<sub>10</sub>(0.0111) = 1.954… = <strong>1.95</strong>') +
        P('Most of the acid has been neutralized, yet the pH has risen by less than 1: this is the slow rise before the steep section.')
    },
    {
      id: 'r3-1-q048', topic: 'r3-1', level: 'sl', tier: 'challenge', type: 'numeric', marks: 3,
      syllabus: T + '8',
      stem: P('30.00 ' + U('cm3') + ' of 0.100 ' + MD + ' sodium hydroxide is added to 25.00 ' + U('cm3') + ' of 0.100 ' + MD + ' hydrochloric acid at 298 K. Calculate the pH of the mixture. Give your answer to 2 decimal places.'),
      answer: 11.9586, tolerance: { abs: 0.02 },
      hints: ['This time the base is in excess.', 'Find ' + OH + ' in the total volume (55.00 ' + U('cm3') + '), then use ' + KW + ' to find ' + H + '.'],
      solution: M('excess OH<sup>−</sup> = ' + E('3.00', -3) + ' − ' + E('2.50', -3) + ' = ' + E('5.0', -4) + ' mol in 0.05500 ' + U('dm3')) +
        M(OH + ' = ' + E('9.09', -3) + ' ' + MD) +
        M(H + ' = ' + KWV + ' / ' + E('9.09', -3) + ' = ' + E('1.10', -12) + ' ' + MD) +
        M('pH = −log<sub>10</sub>(' + E('1.10', -12) + ') = <strong>11.96</strong>')
    },
    {
      id: 'r3-1-q049', topic: 'r3-1', level: 'sl', tier: 'challenge', type: 'mcq', marks: 1,
      syllabus: T + '8',
      stem: P('Titration 1: 25.00 ' + U('cm3') + ' of 0.100 ' + MD + ' HCl with 0.100 ' + MD + ' NaOH. Titration 2: 25.00 ' + U('cm3') + ' of 0.0100 ' + MD + ' HCl with 0.0100 ' + MD + ' NaOH. How does the pH curve for titration 2 compare with the curve for titration 1?'),
      options: [
        'It starts 1 pH unit higher, has the same equivalence volume, and a shorter steep section.',
        'It starts 1 pH unit higher, and its equivalence volume is 10 times smaller.',
        'It starts at the same pH, and has its equivalence point at a lower pH.',
        'It starts 1 pH unit lower, has the same equivalence volume, and a longer steep section.'
      ],
      answer: 0,
      misconception: {
        1: 'Both acid and base were diluted tenfold, so the mole ratio is unchanged: the same 25.00 ' + U('cm3') + ' of base is needed.',
        2: 'A tenfold lower ' + H + ' means the starting pH is 1 unit higher. The equivalence point of a strong–strong titration is pH 7 at any concentration.',
        3: 'Lower concentration of H<sup>+</sup> gives a <em>higher</em> pH, not lower.'
      },
      hints: ['Starting pH: −log<sub>10</sub>(0.0100) compared with −log<sub>10</sub>(0.100).', 'The final pH is also closer to 7, because the base is more dilute. What does that do to the vertical section?'],
      solution: P('Titration 2 starts at pH 2.00 instead of 1.00. The equivalence volume is still 25.00 ' + U('cm3') + ' (the ratio of concentrations is the same), and the equivalence point is still pH 7.00. After the equivalence point it levels off about 1 pH unit lower too, because the base is more dilute. So the steep section is <strong>shorter</strong> at both ends.')
    }
  ]);
})();
