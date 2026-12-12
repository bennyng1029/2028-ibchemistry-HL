/* ==========================================================================
   Question bank: Lab 17 — Redox titration with manganate(VII) (Reactivity 3.2.2)
   14 original Paper 1B style questions. 13 SL, 1 AHL (q013: electrode potentials,
   Reactivity 3.2.13). Schema: docs/AUTHORING.md section 4.
   Numbers checked by script (scratchpad rx-check.js): q004 5 × 0.0200 × 22.40 ÷ 1000
   = 2.240e-3 mol; q005 0.0558 mol dm-3; q006 mean (23.55, 23.50, 23.55) = 23.533;
   q007 19.38 % (Ar(Fe) = 55.85); q009 0.10 ÷ 23.45 × 100 = 0.426 %; q010 2.46 %;
   q014 0.0400 mol dm-3.
   ========================================================================== */
(function () {
  'use strict';
  function M(line) { return '<div class="worked__math">' + line + '</div>'; }
  function P(text) { return '<p>' + text + '</p>'; }
  function C(f) { return '<span class="chem">' + f + '</span>'; }
  function U(u) { return '<span class="unit">' + u + '</span>'; }
  function TABLE(caption, head, rows) {
    var h = '<div class="table-scroll"><table class="data"><caption>' + caption + '</caption><thead><tr>';
    head.forEach(function (c, i) { h += '<th scope="col"' + (i ? ' class="num"' : '') + '>' + c + '</th>'; });
    h += '</tr></thead><tbody>';
    rows.forEach(function (r) { h += '<tr>' + r.map(function (c, i) { return i ? '<td class="num">' + c + '</td>' : '<th scope="row">' + c + '</th>'; }).join('') + '</tr>'; });
    return h + '</tbody></table></div>';
  }
  var ID = 'lab-redox-titration';
  var MN = C('MnO4-'), FE2 = C('Fe^2+');

  S1.questions.register(ID, [
    {
      id: ID + '-q001', topic: ID, level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.2.2',
      stem: P('Iron(II) ions are titrated with acidified potassium manganate(VII) from a burette. No indicator is added to the flask. Which statement explains why the end point can still be seen?'),
      options: [
        'Iron(II) ions change from green to yellow when they are oxidized, and this shows the end point.',
        'Manganate(VII) ions are purple and the product, ' + C('Mn^2+') + ', is almost colourless, so the first excess drop gives a pink colour that stays.',
        'Sulfuric acid changes colour when all the iron(II) has been used up.',
        'Manganese(II) ions are purple, so the solution slowly becomes purple as the titration goes on.'
      ],
      answer: 1,
      misconception: {
        0: 'The colour change of the iron ions is gradual and weak. It cannot be used to find the end point. The sharp change comes from the manganate(VII).',
        2: 'Sulfuric acid is in excess and does not react with the iron(II) or the manganate(VII). It does not change colour in this titration.',
        3: 'The ' + C('Mn^2+') + ' ion is almost colourless. The purple colour belongs to the ' + MN + ' ion, which is used up while iron(II) is still present.'
      },
      hints: ['Which ion is deeply coloured, the reactant or the product?'],
      solution: P('Each drop of purple ' + MN + ' is reduced to almost colourless ' + C('Mn^2+') + ' while iron(II) remains. When the iron(II) has all reacted, the next drop is not decolourized, so the solution turns faint pink. The titration is self-indicating.')
    },
    {
      id: ID + '-q002', topic: ID, level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.2.2',
      stem: P('Which is the half-equation for the reduction of manganate(VII) ions in acidic solution?'),
      options: [
        C('MnO4- + 8H+ -> Mn^2+ + 4H2O'),
        C('MnO4- + 8H+ + 3e- -> Mn^2+ + 4H2O'),
        C('MnO4- + 8H+ + 5e- -> Mn^2+ + 4H2O'),
        C('Mn^2+ + 4H2O -> MnO4- + 8H+ + 5e-')
      ],
      answer: 2,
      misconception: {
        0: 'The atoms balance but the charge does not: +7 on the left and +2 on the right. Five electrons must be added to the left.',
        1: 'The charge on the left is −1 + 8 − 3 = +4, but on the right it is +2. Manganese goes from +7 to +2, so 5 electrons are needed.',
        3: 'That is the reverse reaction, an oxidation. Manganate(VII) is reduced, so electrons are on the left.'
      },
      hints: ['Balance O with water, H with H⁺, then charge with electrons.', 'Mn changes oxidation state from +7 to +2.'],
      solution: P('Balance O with 4 ' + C('H2O') + ', then H with 8 ' + C('H+') + '. The charge on the left is −1 + 8 = +7 and on the right +2, so add 5 electrons to the left.') +
        M(C('MnO4- + 8H+ + 5e- -> Mn^2+ + 4H2O')) + P('The 5 electrons match the change in oxidation state of manganese from +7 to +2.')
    },
    {
      id: ID + '-q003', topic: ID, level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.2.2',
      stem: P('A student acidifies the iron(II) solution with dilute hydrochloric acid instead of dilute sulfuric acid before titrating with manganate(VII). How, and why, does this change the result?'),
      options: [
        'The titre is too large, because chloride ions are also oxidized by manganate(VII).',
        'The titre is too small, because chloride ions react with iron(II) ions.',
        'The titre is too small, because hydrochloric acid is too weak an acid to supply enough ' + C('H+') + '.',
        'The titre is too large, because chloride ions are reduced by manganate(VII).'
      ],
      answer: 0,
      misconception: {
        1: 'Chloride ions do not react with iron(II) ions. The problem is a side reaction with the manganate(VII).',
        2: 'Hydrochloric acid is a strong acid and supplies plenty of ' + C('H+') + '. The problem is the chloride ion.',
        3: 'The titre is too large, but chloride ions are oxidized (to chlorine), not reduced. Manganate(VII) is the oxidizing agent.'
      },
      hints: ['Manganate(VII) is a strong oxidizing agent. What could the chloride ion do?'],
      solution: P('Manganate(VII) oxidizes chloride ions to chlorine. The manganate(VII) used in this reaction is counted as if it had reacted with iron(II), so the titre is too large and the iron is overestimated. Sulfate ions do not react, so dilute sulfuric acid is used.')
    },
    {
      id: ID + '-q004', topic: ID, level: 'sl', tier: 'foundation', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 3.2.2',
      stem: P('A 25.00 ' + U('cm3') + ' sample of an iron(II) solution is titrated with 0.0200 ' + U('mol dm-3') + ' potassium manganate(VII) in excess acid. The titre is 22.40 ' + U('cm3') + '.') +
        P('The equation is ' + C('MnO4- + 8H+ + 5Fe^2+ -> Mn^2+ + 5Fe^3+ + 4H2O') + '. Calculate the amount of ' + FE2 + ' in the 25.00 ' + U('cm3') + ' sample, in mol.'),
      answer: 0.00224, tolerance: '1%', sigfigs: [3, 4], unit: 'mol',
      hints: ['First find the amount of manganate(VII) used: n = CV, with V in dm³.', 'The mole ratio is 1 : 5.'],
      solution: M('<i>n</i>(MnO<sub>4</sub><sup>−</sup>) = 0.0200 × 0.02240 = 4.480 × 10<sup>−4</sup> mol') +
        M('<i>n</i>(Fe<sup>2+</sup>) = 5 × 4.480 × 10<sup>−4</sup> = <b>2.24 × 10<sup>−3</sup> mol</b>')
    },
    {
      id: ID + '-q005', topic: ID, level: 'sl', tier: 'exam', type: 'numeric', marks: 3,
      syllabus: 'Structure 1.4.5',
      stem: P('A student titrates 25.00 ' + U('cm3') + ' portions of an iron(II) sulfate solution, acidified with excess dilute sulfuric acid, with 0.0150 ' + U('mol dm-3') + ' potassium manganate(VII). The mean titre is 18.60 ' + U('cm3') + '.') +
        P('Calculate the concentration of iron(II) ions in the solution, in ' + U('mol dm-3') + '.'),
      answer: 0.0558, tolerance: '1%', sigfigs: 3, unit: 'mol dm-3',
      hints: ['n(MnO₄⁻) = CV, then multiply by 5 for Fe²⁺.', 'Divide the amount of Fe²⁺ by the volume of the sample in dm³ (0.02500).'],
      solution: M('<i>n</i>(MnO<sub>4</sub><sup>−</sup>) = 0.0150 × 0.01860 = 2.790 × 10<sup>−4</sup> mol') +
        M('<i>n</i>(Fe<sup>2+</sup>) = 5 × 2.790 × 10<sup>−4</sup> = 1.395 × 10<sup>−3</sup> mol') +
        M('[Fe<sup>2+</sup>] = 1.395 × 10<sup>−3</sup> ÷ 0.02500 = <b>0.0558 mol dm<sup>−3</sup></b>')
    },
    {
      id: ID + '-q006', topic: ID, level: 'sl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 3.2.2',
      stem: P('A student carries out a rough titration and four accurate titrations of 25.00 ' + U('cm3') + ' portions of an iron(II) solution. The titres are in the table.') +
        TABLE('Titres', ['Titration', 'Titre / cm³ (±0.10)'], [['rough', '24.90'], ['1', '23.55'], ['2', '23.50'], ['3', '23.85'], ['4', '23.55']]) +
        P('Calculate the mean titre that should be used in the calculation, in ' + U('cm3') + '.'),
      answer: 23.5333, tolerance: { abs: 0.04 }, sigfigs: [3, 4], unit: 'cm3',
      hints: ['Leave out the rough titre.', 'Which accurate titres are within 0.10 cm³ of each other?'],
      solution: P('The rough titre is not used. Titres 1, 2 and 4 are within 0.10 cm³ of each other (23.50 to 23.55). Titre 3 is 0.30 cm³ higher than titre 2 and is left out.') +
        M('mean = (23.55 + 23.50 + 23.55) ÷ 3 = <b>23.53 cm³</b>')
    },
    {
      id: ID + '-q007', topic: ID, level: 'sl', tier: 'challenge', type: 'numeric', marks: 4,
      syllabus: 'Structure 1.4.5',
      stem: P('Three iron(II) sulfate tablets have a total mass of 1.02 g. They are dissolved in dilute sulfuric acid and the solution is made up to 100.0 ' + U('cm3') + ' in a volumetric flask. A 25.00 ' + U('cm3') + ' portion needs a mean titre of 17.70 ' + U('cm3') + ' of 0.0100 ' + U('mol dm-3') + ' potassium manganate(VII).') +
        P('Calculate the percentage of iron by mass in the tablets. <i>A</i><sub>r</sub>(Fe) = 55.85.'),
      answer: 19.383, tolerance: '1%', sigfigs: [3, 4], unit: '%',
      hints: ['Find n(MnO₄⁻), then n(Fe²⁺) in the 25.00 cm³, then in the whole 100.0 cm³.', 'Convert to a mass of iron and divide by 1.02 g.'],
      solution: M('<i>n</i>(MnO<sub>4</sub><sup>−</sup>) = 0.0100 × 0.01770 = 1.770 × 10<sup>−4</sup> mol') +
        M('<i>n</i>(Fe<sup>2+</sup>) in 25.00 cm³ = 5 × 1.770 × 10<sup>−4</sup> = 8.85 × 10<sup>−4</sup> mol') +
        M('<i>n</i>(Fe<sup>2+</sup>) in 100.0 cm³ = 4 × 8.85 × 10<sup>−4</sup> = 3.54 × 10<sup>−3</sup> mol') +
        M('<i>m</i>(Fe) = 3.54 × 10<sup>−3</sup> × 55.85 = 0.1977 g') +
        M('% Fe = 0.1977 ÷ 1.02 × 100 = <b>19.4 %</b>')
    },
    {
      id: ID + '-q008', topic: ID, level: 'sl', tier: 'exam', type: 'short', marks: 2,
      syllabus: 'Reactivity 3.2.2',
      stem: P('State the colour change at the end point of a titration of iron(II) with potassium manganate(VII) added from the burette, and explain why no indicator is needed.'),
      answer: P('The solution changes from pale yellow (or colourless) to a faint pink that lasts about 30 s. Manganate(VII) is purple and is reduced to almost colourless manganese(II), so it is decolourized while iron(II) remains. At the end point all the iron(II) has reacted, so the first excess drop of purple manganate(VII) gives the pink colour. The reagent acts as its own indicator.'),
      markscheme: [
        'Colour change from pale yellow / colourless to (faint) pink or purple that persists. Do not accept: “purple to colourless”.',
        'Manganate(VII) is coloured but its product, Mn²⁺, is (almost) colourless, so excess manganate(VII) after all Fe²⁺ has reacted gives the colour. Accept: the reagent is self-indicating.'
      ],
      hints: ['Think about which ion is coloured, and what happens to a drop of it before and after all the iron(II) has reacted.']
    },
    {
      id: ID + '-q009', topic: ID, level: 'sl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 3.2.2',
      stem: P('A burette reads to ±0.05 ' + U('cm3') + '. In one titration the initial reading is 0.40 ' + U('cm3') + ' and the final reading is 23.85 ' + U('cm3') + '. Calculate the percentage uncertainty in the titre.'),
      answer: 0.4264, tolerance: '2%', sigfigs: [2, 3], unit: '%',
      hints: ['The titre is a difference of two readings. Add their absolute uncertainties.', 'Percentage uncertainty = absolute uncertainty ÷ value × 100.'],
      solution: M('titre = 23.85 − 0.40 = 23.45 cm³') + M('absolute uncertainty = 0.05 + 0.05 = ±0.10 cm³') + M('% uncertainty = 0.10 ÷ 23.45 × 100 = <b>0.43 %</b>')
    },
    {
      id: ID + '-q010', topic: ID, level: 'sl', tier: 'exam', type: 'numeric', marks: 1,
      syllabus: 'Reactivity 3.2.2',
      stem: P('An iron tablet is labelled as containing 65.0 mg of iron. A student finds 63.4 mg of iron per tablet by titration with manganate(VII). Calculate the percentage error.'),
      answer: 2.4615, tolerance: '2%', sigfigs: [2, 3], unit: '%',
      hints: ['Percentage error = |experimental − accepted| ÷ accepted × 100.'],
      solution: M('% error = (65.0 − 63.4) ÷ 65.0 × 100 = <b>2.5 %</b>') +
        P('If the percentage uncertainty of the result is smaller than 2.5 %, random reading errors do not explain the difference, and a systematic error (for example, some iron(II) oxidized by air before the titration) is likely.')
    },
    {
      id: ID + '-q011', topic: ID, level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.2.2',
      stem: P('A student calculates a mass of iron in a tablet that is higher than the accepted value. Which error could explain this?'),
      options: [
        'Some iron(II) was oxidized to iron(III) by air while the tablets were dissolving.',
        'The conical flask was rinsed with distilled water before the iron(II) solution was added.',
        'The pipette still contained some water when the iron(II) solution was drawn up.',
        'The burette was rinsed with distilled water and filled without rinsing with manganate(VII) solution.'
      ],
      answer: 3,
      misconception: {
        0: 'Iron(III) does not react with manganate(VII), so less is titrated and the titre is too small. The calculated mass of iron would be too low.',
        1: 'Water in the flask does not change the amount of iron(II) in it, so the titre is unchanged. This is not an error.',
        2: 'Water in the pipette dilutes the sample, so there is less iron(II) in each 25.00 cm³ and the titre is too small.'
      },
      hints: ['Does each error make the titre larger or smaller?'],
      solution: P('Water left in the burette dilutes the manganate(VII), so more volume is needed to react with the same iron(II). The titre is too large, so the calculated amount of iron is too high. Errors 0 and 2 make the result too low, and error 1 has no effect.')
    },
    {
      id: ID + '-q012', topic: ID, level: 'sl', tier: 'exam', type: 'multi', marks: 1,
      syllabus: 'Reactivity 3.2.2',
      stem: P('Which of these are <strong>random</strong> errors in a titration? Select all that apply.'),
      options: [
        'Judging how pale the pink must be differs slightly from one titration to the next.',
        'The manganate(VII) solution is weaker than the concentration on its label.',
        'The burette scale is read slightly too high in some titrations and slightly too low in others.',
        'The pipette always delivers 24.94 ' + U('cm3') + ' instead of 25.00 ' + U('cm3') + '.'
      ],
      answer: [0, 2],
      misconception: {
        1: 'A solution that is weaker than its label affects every titration in the same way. That is a systematic error.',
        3: 'A pipette that always delivers the same wrong volume shifts every result in one direction. That is a systematic error.'
      },
      hints: ['A random error scatters results both ways. A systematic error shifts them all the same way.'],
      solution: P('Judging the colour and reading the scale vary unpredictably, so the titres scatter above and below the true value: random. A solution that is too weak and a pipette that is consistently wrong shift every titre the same way: systematic. Repeating and averaging reduces random errors but not systematic ones.')
    },
    {
      id: ID + '-q013', topic: ID, level: 'ahl', tier: 'challenge', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.2.13',
      stem: P('Standard electrode potentials: ' + MN + ' + 8H<sup>+</sup> + 5e<sup>−</sup> ⇌ Mn<sup>2+</sup> + 4H<sub>2</sub>O, <i>E</i>° = +1.51 V; ' + C('Cl2 + 2e- <=> 2Cl-') + ', <i>E</i>° = +1.36 V; ' + C('Fe^3+ + e- <=> Fe^2+') + ', <i>E</i>° = +0.77 V.') +
        P('Which statement about titrating iron(II) with manganate(VII) in hydrochloric acid is correct?'),
      options: [
        '<i>E</i>°<sub>cell</sub> for the reaction of manganate(VII) with chloride is −0.15 V, so chloride ions do not react.',
        '<i>E</i>°<sub>cell</sub> for the reaction of manganate(VII) with chloride is +0.15 V, so oxidizing chloride is feasible and would make the titre too large.',
        '<i>E</i>°<sub>cell</sub> for the reaction of manganate(VII) with chloride is +2.87 V, so it reacts with chloride before it reacts with iron(II).',
        'Chloride is more easily oxidized than iron(II), because the <i>E</i>° of the chlorine half-cell is more positive than that of the iron half-cell.'
      ],
      answer: 1,
      misconception: {
        0: 'The sign is the wrong way round. The more positive couple (manganate(VII), +1.51 V) is reduced, so <i>E</i>°<sub>cell</sub> = +1.51 − (+1.36) = +0.15 V.',
        2: 'You subtract the electrode potentials: 1.51 − 1.36 = +0.15 V. Adding them is not correct.',
        3: 'A more positive <i>E</i>° means the species on the left is a better oxidizing agent, so the right-hand species is harder to oxidize. Chloride (+1.36 V) is harder to oxidize than iron(II) (+0.77 V).'
      },
      hints: ['<i>E</i>°<sub>cell</sub> = <i>E</i>°(reduction) − <i>E</i>°(oxidation).', 'A positive <i>E</i>°<sub>cell</sub> means the reaction is feasible.'],
      solution: P('Manganate(VII) has the most positive <i>E</i>°, so it is reduced. For chloride: <i>E</i>°<sub>cell</sub> = +1.51 − (+1.36) = +0.15 V, which is positive, so oxidizing chloride to chlorine is feasible. The manganate(VII) used this way is counted as if it had reacted with iron(II), so the titre is too large. (For iron(II): +1.51 − 0.77 = +0.74 V.) A positive <i>E</i>°<sub>cell</sub> says the reaction is feasible, not how fast it is.')
    },
    {
      id: ID + '-q014', topic: ID, level: 'sl', tier: 'challenge', type: 'numeric', marks: 3,
      syllabus: 'Structure 1.4.5',
      stem: P('In a different redox titration, 25.00 ' + U('cm3') + ' of an iodine solution is titrated with 0.100 ' + U('mol dm-3') + ' sodium thiosulfate solution. Starch indicator is added when the iodine solution has faded to pale yellow, and the end point is the change from blue-black to colourless. The titre is 20.00 ' + U('cm3') + '.') +
        P('The equation is ' + C('I2 + 2S2O3^2- -> 2I- + S4O6^2-') + '. Calculate the concentration of iodine in the solution, in ' + U('mol dm-3') + '.'),
      answer: 0.0400, tolerance: '1%', sigfigs: [2, 3], unit: 'mol dm-3',
      hints: ['Find n(S₂O₃²⁻) = CV first.', 'The mole ratio I₂ : S₂O₃²⁻ is 1 : 2.'],
      solution: M('<i>n</i>(S<sub>2</sub>O<sub>3</sub><sup>2−</sup>) = 0.100 × 0.02000 = 2.000 × 10<sup>−3</sup> mol') +
        M('<i>n</i>(I<sub>2</sub>) = 2.000 × 10<sup>−3</sup> ÷ 2 = 1.000 × 10<sup>−3</sup> mol') +
        M('[I<sub>2</sub>] = 1.000 × 10<sup>−3</sup> ÷ 0.02500 = <b>0.0400 mol dm<sup>−3</sup></b>') +
        P('The method is the same as for manganate(VII): moles from <i>CV</i>, then the mole ratio from the equation.')
    }
  ]);
})();
