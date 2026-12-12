/* ==========================================================================
   Question bank: Reactivity 1.4 — Entropy and spontaneity (Additional HL)
   43 original questions, all level 'ahl'.
   Schema and rules: docs/AUTHORING.md. Blueprint: docs/research/exam-style-reactivity1.md.
   Values: R = 8.31 J K-1 mol-1 (data booklet). Standard entropies and enthalpies of
   formation are literature values printed as "given" data in each stem (the data
   booklet table was not re-read for this page). Every number was recomputed in node.
   Load order on a page: chem.js, core.js, quiz.js, then this file.
   ========================================================================== */
(function () {
  'use strict';

  function M(line) { return '<div class="worked__math">' + line + '</div>'; }
  function P(text) { return '<p>' + text + '</p>'; }
  function C(f) { return '<span class="chem">' + f + '</span>'; }
  var KJ = '<span class="unit">kJ mol-1</span>';
  var JK = '<span class="unit">J K-1 mol-1</span>';
  var KJK = '<span class="unit">kJ K-1 mol-1</span>';
  var dS = 'Δ<i>S</i><sup>⦵</sup>', dH = 'Δ<i>H</i><sup>⦵</sup>', dG = 'Δ<i>G</i><sup>⦵</sup>', S0 = '<i>S</i><sup>⦵</sup>';
  /** A small table of given data. rows: [[formula, value, value?], …]; heads: column headings after "Substance". */
  function table(heads, rows) {
    return '<div class="table-scroll"><table class="data"><thead><tr><th scope="col">Substance</th>' +
      heads.map(function (h) { return '<th scope="col" class="num">' + h + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr><th scope="row">' + C(r[0]) + '</th>' + r.slice(1).map(function (v) { return '<td class="num">' + v + '</td>'; }).join('') + '</tr>'; }).join('') +
      '</tbody></table></div>';
  }
  var HS = 'S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup>';
  var HH = 'ΔH<sub>f</sub><sup>⦵</sup> / kJ mol<sup>−1</sup>';

  S1.questions.register('r1-4', [

    /* ====================================================================
       Reactivity 1.4.1 — entropy, predicting the sign of ΔS
       ==================================================================== */
    {
      id: 'r1-4-q001', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.4.1',
      stem: '<p>One mole of a substance is compared in three states under the same conditions. Which statement about its entropy is correct?</p>',
      options: [
        '<i>S</i>(gas) &gt; <i>S</i>(liquid) &gt; <i>S</i>(solid)',
        '<i>S</i>(solid) &gt; <i>S</i>(liquid) &gt; <i>S</i>(gas)',
        '<i>S</i>(liquid) &gt; <i>S</i>(gas) &gt; <i>S</i>(solid)',
        'The entropy is the same in every state, because the amount of substance is the same.'
      ],
      answer: 0,
      misconception: {
        1: 'This is the reverse. Particles in a solid are fixed in place, so matter and energy are least dispersed. Gas particles spread through the whole container.',
        2: 'A liquid is more dispersed than a solid, but gas particles move freely and far apart, so a gas has the highest entropy.',
        3: 'Entropy depends on how dispersed the particles and their energy are, not only on how many particles there are.'
      },
      hints: ['Entropy measures how spread out matter and energy are.', 'In which state can the particles move most freely and spread furthest?'],
      solution: P('Gas particles move freely through the whole container, so a gas has the most ways to distribute its matter and energy. A liquid is next, and a solid, with particles in fixed positions, has the lowest entropy: <i>S</i>(gas) &gt; <i>S</i>(liquid) &gt; <i>S</i>(solid).')
    },
    {
      id: 'r1-4-q002', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.4.1',
      stem: '<p>Which change has a <strong>negative</strong> entropy change, ΔS?</p>',
      options: [
        C('2NO2(g) -> N2O4(g)'),
        C('NH4Cl(s) -> NH4+(aq) + Cl-(aq)'),
        C('C2H5OH(l) -> C2H5OH(g)'),
        C('CaCO3(s) -> CaO(s) + CO2(g)')
      ],
      answer: 0,
      misconception: {
        1: 'Dissolving spreads ions from a fixed lattice through the solution, so entropy usually increases.',
        2: 'Evaporation turns a liquid into a gas, which is a large increase in entropy.',
        3: 'A gas is produced from a solid (0 → 1 mol of gas), so entropy increases.'
      },
      hints: ['Count the moles of gas on each side of each equation.', 'Look for the change where the moles of gas go down.'],
      solution: P('In ' + C('2NO2(g) -> N2O4(g)') + ', 2 mol of gas become 1 mol of gas. Fewer gas particles means less dispersal of matter and energy, so ΔS is negative. The other three changes all increase the dispersal of matter.')
    },
    {
      id: 'r1-4-q003', level: 'ahl', tier: 'foundation', type: 'multi', marks: 1,
      syllabus: 'Reactivity 1.4.1',
      stem: '<p>Select <strong>all</strong> the changes in which the entropy of the system increases.</p>',
      options: [
        'Ice melting at 0 °C',
        C('2H2(g) + O2(g) -> 2H2O(l)'),
        'Sugar dissolving in water',
        C('N2O4(g) -> 2NO2(g)'),
        'Steam condensing on a cold window'
      ],
      answer: [0, 2, 3],
      misconception: {
        1: '3 mol of gas become a liquid, so the entropy of the system falls sharply.',
        4: 'Condensing turns a gas into a liquid, which decreases entropy.'
      },
      hints: ['Solid → liquid → gas increases entropy. Dissolving usually does too.', 'For reactions, compare the moles of gas on each side.'],
      solution: P('Melting (solid → liquid), dissolving (particles spread through the solution) and ' + C('N2O4(g) -> 2NO2(g)') + ' (1 → 2 mol of gas) all increase entropy. Forming liquid water from 3 mol of gas, and condensing steam, both decrease it.')
    },
    {
      id: 'r1-4-q004', level: 'ahl', tier: 'foundation', type: 'short', marks: 2,
      syllabus: 'Reactivity 1.4.1',
      stem: '<p>State what is meant by <strong>entropy</strong>, and explain why one mole of water vapour has a higher entropy than one mole of liquid water at the same temperature.</p>',
      answer: '<p>Entropy is a measure of the dispersal (or distribution) of matter and/or energy in a system. In water vapour the molecules move freely and are far apart, so there are many more ways to distribute the molecules and their energy than in the liquid, where they stay close together.</p>',
      markscheme: [
        'Entropy: a measure of the dispersal / distribution of matter and/or energy (in a system). (“Disorder” alone is not enough.)',
        'Gas particles are further apart / move more freely, so matter and energy are more dispersed (more ways to distribute them) than in the liquid.'
      ],
      hints: ['Use the guide’s key word: dispersal.', 'Compare how far apart and how free the particles are in a gas and in a liquid.'],
      solution: P('Entropy measures how dispersed matter and energy are. Gas molecules move freely through the whole volume, so their matter and energy are far more spread out than in a liquid. Higher dispersal means higher entropy.')
    },
    {
      id: 'r1-4-q005', level: 'ahl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.4.1',
      stem: '<p>Which reaction has the largest <strong>increase</strong> in entropy?</p>',
      options: [
        C('NH4Cl(s) -> NH3(g) + HCl(g)'),
        C('2H2O2(l) -> 2H2O(l) + O2(g)'),
        C('H2(g) + Cl2(g) -> 2HCl(g)'),
        C('C(s) + O2(g) -> CO2(g)')
      ],
      answer: 0,
      misconception: {
        1: 'This does increase entropy, but only 1 mol of gas forms. Another reaction makes more gas from a solid.',
        2: 'There are 2 mol of gas on each side, so the entropy change is small.',
        3: '1 mol of gas becomes 1 mol of gas. The entropy change is close to zero.'
      },
      hints: ['Find the change in the number of moles of gas for each reaction.', 'The largest increase in moles of gas gives the largest increase in entropy.'],
      solution: P('Moles of gas: A 0 → 2; B 0 → 1; C 2 → 2; D 1 → 1. Reaction A makes 2 mol of gas from a solid, so it has the largest increase in entropy.')
    },
    {
      id: 'r1-4-q006', level: 'ahl', tier: 'exam', type: 'order', marks: 2,
      syllabus: 'Reactivity 1.4.1',
      stem: '<p>Put these reactions in order of their entropy change, ΔS, from the <strong>most negative</strong> to the <strong>most positive</strong>. Use the moles of gas; no data are needed.</p>',
      options: [
        C('N2(g) + 3H2(g) -> 2NH3(g)'),
        C('2SO2(g) + O2(g) -> 2SO3(g)'),
        C('C(s) + O2(g) -> CO2(g)'),
        C('CaCO3(s) -> CaO(s) + CO2(g)'),
        C('NH4Cl(s) -> NH3(g) + HCl(g)')
      ],
      hints: ['Write the change in moles of gas, Δn(gas), for each reaction.', 'The values are −2, −1, 0, +1 and +2.'],
      solution: P('Δn(gas): ' + C('N2 + 3H2') + ' −2; ' + C('2SO2 + O2') + ' −1; ' + C('C + O2') + ' 0; ' + C('CaCO3') + ' +1; ' + C('NH4Cl') + ' +2. The change in moles of gas sets the order of ΔS, from most negative to most positive.')
    },
    {
      id: 'r1-4-q007', level: 'ahl', tier: 'exam', type: 'short', marks: 2,
      syllabus: 'Reactivity 1.4.1',
      stem: '<p>Magnesium burns in oxygen: ' + C('2Mg(s) + O2(g) -> 2MgO(s)') + '.</p><p>Predict the sign of the entropy change of the system, and explain your answer.</p>',
      answer: '<p>ΔS is negative. One mole of gas is used up and only solids are formed (moles of gas 1 → 0), so matter and energy become less dispersed.</p>',
      markscheme: [
        'Negative / entropy decreases.',
        'Gas (oxygen) is converted into a solid / the number of moles of gas decreases (from 1 to 0).'
      ],
      hints: ['Look at the state symbols.', 'What happens to the number of moles of gas?'],
      solution: P('The only gas, ' + C('O2') + ', is used up and a solid forms. Moles of gas fall from 1 to 0, so the system becomes less dispersed: ΔS is negative. (Given data: ΔS<sup>⦵</sup> = −216.8 ' + JK + '.)')
    },
    {
      id: 'r1-4-q008', level: 'ahl', tier: 'challenge', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.4.1',
      stem: '<p>Why is the entropy of a perfect crystal at 0 K predicted to be zero?</p>',
      options: [
        'The enthalpy of formation of every substance is zero at 0 K.',
        'There is only one possible arrangement of the particles and their energy.',
        'All the particles have turned into a gas of zero volume.',
        'Entropy is only defined at 298 K, so it is taken as zero at any other temperature.'
      ],
      answer: 1,
      misconception: {
        0: 'Enthalpy and entropy are different quantities. A zero ΔH<sub>f</sub> is a convention for elements; it says nothing about dispersal.',
        2: 'At 0 K a substance is a solid with its particles fixed in place, not a gas.',
        3: 'Entropy has a value at every temperature. Tables use 298 K as a standard temperature, but entropy is not defined only there.'
      },
      hints: ['Entropy measures the number of ways matter and energy can be distributed.', 'In a perfect crystal at 0 K, can the particles or their energy be arranged in more than one way?'],
      solution: P('In a perfect crystal at 0 K every particle is in its single lattice position and has the lowest possible energy. There is only one way to arrange the particles and the energy, so nothing is dispersed and S = 0. This links to Structure 1.1.')
    },
    {
      id: 'r1-4-q009', level: 'ahl', tier: 'challenge', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.4.1',
      stem: '<p>A student says: “The standard entropy of ' + C('O2(g)') + ' is zero, because it is an element in its standard state.” Which statement correctly answers the student?</p>',
      options: [
        'The student is right: elements in their standard states have S<sup>⦵</sup> = 0 and ΔH<sub>f</sub><sup>⦵</sup> = 0.',
        'The student is wrong: only solid elements have S<sup>⦵</sup> = 0.',
        'The student is wrong: S<sup>⦵</sup> is an absolute value for the substance itself and is positive for every substance at 298 K.',
        'The student is right for gases, because gas molecules are already fully dispersed.'
      ],
      answer: 2,
      misconception: {
        0: 'ΔH<sub>f</sub><sup>⦵</sup> is a change measured from the elements, so it is zero for them. S<sup>⦵</sup> is not a change: it measures the dispersal in the substance itself.',
        1: 'Solid elements also have positive standard entropies at 298 K (for example graphite, 5.7 ' + JK + '). Only a perfect crystal at 0 K has zero entropy.',
        3: 'Gases have the <em>highest</em> entropies, not zero. Being dispersed means high entropy.'
      },
      hints: ['Is S<sup>⦵</sup> a change, like ΔH<sub>f</sub><sup>⦵</sup>, or a value for the substance itself?', 'When would a substance have zero entropy?'],
      solution: P('S<sup>⦵</sup> is the absolute entropy of one mole of the substance. Above 0 K every substance has some dispersal of matter and energy, so S<sup>⦵</sup> is positive. For ' + C('O2(g)') + ' it is about 205 ' + JK + '. Forgetting this is a classic error when calculating ΔS<sup>⦵</sup>.')
    },

    /* ====================================================================
       Reactivity 1.4.1 — calculating ΔS⦵
       ==================================================================== */
    {
      id: 'r1-4-q010', level: 'ahl', tier: 'foundation', type: 'numeric', marks: 1,
      syllabus: 'Reactivity 1.4.1',
      stem: '<p>Calculate the standard entropy change, in ' + JK + ', for the vaporization of water: ' + C('H2O(l) -> H2O(g)') + '.</p>' +
        table([HS], [['H2O(l)', '70.0'], ['H2O(g)', '188.8']]),
      answer: 118.8, tolerance: { abs: 0.2 }, unit: 'J K-1 mol-1',
      hints: ['ΔS<sup>⦵</sup> = S<sup>⦵</sup>(products) − S<sup>⦵</sup>(reactants).', '188.8 − 70.0. Should the answer be positive or negative?'],
      solution: M(dS + ' = 188.8 − 70.0 = <strong>+118.8 ' + JK + '</strong>') + P('Positive, as expected when a liquid turns into a gas.')
    },
    {
      id: 'r1-4-q011', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.4.1',
      stem: '<p>Which expression gives ΔS<sup>⦵</sup> for ' + C('N2(g) + 3H2(g) -> 2NH3(g)') + '?</p>',
      options: [
        '2S<sup>⦵</sup>(NH<sub>3</sub>) − [S<sup>⦵</sup>(N<sub>2</sub>) + 3S<sup>⦵</sup>(H<sub>2</sub>)]',
        'S<sup>⦵</sup>(NH<sub>3</sub>) − [S<sup>⦵</sup>(N<sub>2</sub>) + S<sup>⦵</sup>(H<sub>2</sub>)]',
        '[S<sup>⦵</sup>(N<sub>2</sub>) + 3S<sup>⦵</sup>(H<sub>2</sub>)] − 2S<sup>⦵</sup>(NH<sub>3</sub>)',
        '2S<sup>⦵</sup>(NH<sub>3</sub>)'
      ],
      answer: 0,
      misconception: {
        1: 'The coefficients are missing. S<sup>⦵</sup> is per mole, so each value must be multiplied by the number of moles in the equation.',
        2: 'This is reactants minus products, which gives the right size but the wrong sign.',
        3: 'This treats the elements as having zero entropy. Elements have positive standard entropies, so they must be included.'
      },
      hints: ['Products minus reactants.', 'Multiply each S<sup>⦵</sup> by its coefficient, and include the elements.'],
      solution: P(dS + ' = ΣS<sup>⦵</sup>(products) − ΣS<sup>⦵</sup>(reactants) = 2S<sup>⦵</sup>(NH<sub>3</sub>) − [S<sup>⦵</sup>(N<sub>2</sub>) + 3S<sup>⦵</sup>(H<sub>2</sub>)]. Every term is multiplied by its coefficient, and the elements are included because their S<sup>⦵</sup> is not zero.')
    },
    {
      id: 'r1-4-q012', level: 'ahl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 1.4.1',
      stem: '<p>Calculate ΔS<sup>⦵</sup>, in ' + JK + ', for ' + C('2SO2(g) + O2(g) -> 2SO3(g)') + '.</p>' +
        table([HS], [['SO2(g)', '248.2'], ['O2(g)', '205.2'], ['SO3(g)', '256.8']]),
      answer: -188.0, tolerance: { abs: 0.3 }, unit: 'J K-1 mol-1',
      hints: ['Multiply each value by its coefficient: two of SO<sub>2</sub> and two of SO<sub>3</sub>.', 'Products: 2(256.8). Reactants: 2(248.2) + 205.2.'],
      solution: M('ΣS<sup>⦵</sup>(products) = 2(256.8) = 513.6') + M('ΣS<sup>⦵</sup>(reactants) = 2(248.2) + 205.2 = 701.6') +
        M(dS + ' = 513.6 − 701.6 = <strong>−188.0 ' + JK + '</strong>') + P('Negative: 3 mol of gas become 2 mol of gas.')
    },
    {
      id: 'r1-4-q013', level: 'ahl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 1.4.1',
      stem: '<p>Calculate ΔS<sup>⦵</sup>, in ' + JK + ', for the complete combustion of methane: ' + C('CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)') + '.</p>' +
        table([HS], [['CH4(g)', '186.3'], ['O2(g)', '205.2'], ['CO2(g)', '213.8'], ['H2O(l)', '70.0']]),
      answer: -242.9, tolerance: { abs: 0.3 }, unit: 'J K-1 mol-1',
      hints: ['Check the state of water: use the value for H<sub>2</sub>O(l).', 'Products: 213.8 + 2(70.0). Reactants: 186.3 + 2(205.2).'],
      solution: M('ΣS<sup>⦵</sup>(products) = 213.8 + 2(70.0) = 353.8') + M('ΣS<sup>⦵</sup>(reactants) = 186.3 + 2(205.2) = 596.7') +
        M(dS + ' = 353.8 − 596.7 = <strong>−242.9 ' + JK + '</strong>') + P('Strongly negative: 3 mol of gas become 1 mol of gas and a liquid.')
    },
    {
      id: 'r1-4-q014', level: 'ahl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.4.1',
      stem: '<p>What is ΔS<sup>⦵</sup>, in ' + JK + ', for ' + C('N2(g) + 3H2(g) -> 2NH3(g)') + '?</p>' +
        table([HS], [['N2(g)', '191.6'], ['H2(g)', '130.7'], ['NH3(g)', '192.8']]),
      options: ['−198.1', '+198.1', '−129.5', '+385.6'],
      answer: 0,
      misconception: {
        1: 'Right size, wrong sign: you subtracted products from reactants. Moles of gas fall from 4 to 2, so ΔS must be negative.',
        2: 'You left out the coefficients. There are 2 mol of NH<sub>3</sub> and 3 mol of H<sub>2</sub> in the equation.',
        3: 'You treated the elements N<sub>2</sub> and H<sub>2</sub> as having zero entropy. Their S<sup>⦵</sup> values are positive and must be subtracted.'
      },
      hints: ['Products minus reactants, each multiplied by its coefficient.', 'Predict the sign from the moles of gas before you calculate.'],
      solution: M(dS + ' = 2(192.8) − [191.6 + 3(130.7)] = 385.6 − 583.7 = <strong>−198.1 ' + JK + '</strong>')
    },
    {
      id: 'r1-4-q015', level: 'ahl', tier: 'challenge', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 1.4.1',
      stem: '<p>For the hydrogenation of ethene, ' + C('C2H4(g) + H2(g) -> C2H6(g)') + ', ΔS<sup>⦵</sup> = −120.8 ' + JK + '.</p>' +
        table([HS], [['C2H4(g)', '219.3'], ['H2(g)', '130.7']]) +
        '<p>Calculate the standard entropy, S<sup>⦵</sup>, of ethane, in ' + JK + '.</p>',
      answer: 229.2, tolerance: { abs: 0.3 }, unit: 'J K-1 mol-1',
      hints: ['Write the usual equation: ΔS<sup>⦵</sup> = S<sup>⦵</sup>(C<sub>2</sub>H<sub>6</sub>) − [S<sup>⦵</sup>(C<sub>2</sub>H<sub>4</sub>) + S<sup>⦵</sup>(H<sub>2</sub>)].', 'Rearrange: S<sup>⦵</sup>(C<sub>2</sub>H<sub>6</sub>) = ΔS<sup>⦵</sup> + 219.3 + 130.7.'],
      solution: M('−120.8 = S<sup>⦵</sup>(C<sub>2</sub>H<sub>6</sub>) − (219.3 + 130.7)') +
        M('S<sup>⦵</sup>(C<sub>2</sub>H<sub>6</sub>) = −120.8 + 350.0 = <strong>229.2 ' + JK + '</strong>') +
        P('Check: a standard entropy is always positive, and a single gas has a value of a few hundred ' + JK + '.')
    },
    {
      id: 'r1-4-q016', level: 'ahl', tier: 'challenge', type: 'short', marks: 3,
      syllabus: 'Reactivity 1.4.1',
      stem: '<p>Consider the reaction ' + C('H2(g) + Cl2(g) -> 2HCl(g)') + '.</p>' +
        table([HS], [['H2(g)', '130.7'], ['Cl2(g)', '223.1'], ['HCl(g)', '186.9']]) +
        '<p>(a) Calculate ΔS<sup>⦵</sup>. [2]</p><p>(b) Explain why the value is much smaller than for most reactions that produce gases. [1]</p>',
      answer: '<p>(a) ΔS<sup>⦵</sup> = 2(186.9) − (130.7 + 223.1) = 373.8 − 353.8 = +20.0 J K<sup>−1</sup> mol<sup>−1</sup>.</p><p>(b) There are 2 mol of gas on each side, so the number of moles of gas does not change and the dispersal of matter hardly changes.</p>',
      markscheme: [
        'M1: products 2 × 186.9 = 373.8 AND reactants 130.7 + 223.1 = 353.8 (coefficients used, elements included).',
        'M2: ΔS⦵ = +20.0 J K⁻¹ mol⁻¹ (sign needed).',
        'M3: no change in the number of moles of gas (2 → 2), so little change in dispersal.'
      ],
      hints: ['Remember the 2 in front of HCl, and include both elements.', 'Count the moles of gas on each side for part (b).'],
      solution: M(dS + ' = 2(186.9) − (130.7 + 223.1) = 373.8 − 353.8 = <strong>+20.0 ' + JK + '</strong>') +
        P('The moles of gas stay the same (2 → 2), so ΔS<sup>⦵</sup> is small. Its sign could not have been predicted reliably without data.')
    },

    /* ====================================================================
       Reactivity 1.4.2 — ΔG⦵ = ΔH⦵ − TΔS⦵
       ==================================================================== */
    {
      id: 'r1-4-q017', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.4.2',
      stem: '<p>A student is using Δ<i>G</i><sup>⦵</sup> = Δ<i>H</i><sup>⦵</sup> − <i>T</i>Δ<i>S</i><sup>⦵</sup> with ΔH<sup>⦵</sup> in ' + KJ + ' and ΔS<sup>⦵</sup> in ' + JK + '. What must the student do to get ΔG<sup>⦵</sup> in ' + KJ + '?</p>',
      options: [
        'Multiply ΔS<sup>⦵</sup> by 1000 before multiplying by T.',
        'Use the temperature in °C instead of K.',
        'Nothing: the units already match.',
        'Divide ΔS<sup>⦵</sup> by 1000 before multiplying by T.'
      ],
      answer: 3,
      misconception: {
        0: 'That makes the mismatch worse. 1 J = 0.001 kJ, so a value in J becomes smaller when converted to kJ.',
        1: 'T must be the absolute temperature in kelvin. Using °C gives a wrong value of TΔS.',
        2: 'ΔH is in kJ but ΔS is in J. Without converting, TΔS is 1000 times too big.'
      },
      hints: ['How many J are in 1 kJ?', 'Change the J in ΔS to kJ so that TΔS and ΔH have the same unit.'],
      solution: P('ΔS<sup>⦵</sup> in J K<sup>−1</sup> mol<sup>−1</sup> ÷ 1000 gives kJ K<sup>−1</sup> mol<sup>−1</sup>. Then TΔS<sup>⦵</sup> is in kJ mol<sup>−1</sup>, the same unit as ΔH<sup>⦵</sup>. T is always in kelvin.')
    },
    {
      id: 'r1-4-q018', level: 'ahl', tier: 'foundation', type: 'numeric', marks: 1,
      syllabus: 'Reactivity 1.4.2',
      stem: '<p>For a reaction, ΔH<sup>⦵</sup> = −91.8 ' + KJ + ' and ΔS<sup>⦵</sup> = −198.1 ' + JK + '. Calculate ΔG<sup>⦵</sup> at 298 K, in ' + KJ + '.</p>',
      answer: -32.7662, tolerance: '1%', sigfigs: [3, 4], unit: 'kJ mol-1',
      hints: ['Convert ΔS<sup>⦵</sup> to kJ: −0.1981 kJ K<sup>−1</sup> mol<sup>−1</sup>.', 'ΔG<sup>⦵</sup> = −91.8 − (298 × (−0.1981)).'],
      solution: M(dG + ' = −91.8 − (298 × (−0.1981))') + M(dG + ' = −91.8 + 59.03 = <strong>−32.8 ' + KJ + '</strong>') +
        P('Negative, so the reaction is spontaneous at 298 K.')
    },
    {
      id: 'r1-4-q019', level: 'ahl', tier: 'exam', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 1.4.2',
      stem: '<p>Calculate ΔG<sup>⦵</sup>, in ' + KJ + ', at 298 K for the decomposition of calcium carbonate, ' + C('CaCO3(s) -> CaO(s) + CO2(g)') + '.</p>' +
        table([HH, HS], [['CaCO3(s)', '−1206.9', '92.9'], ['CaO(s)', '−634.9', '38.1'], ['CO2(g)', '−393.5', '213.8']]),
      answer: 131.118, tolerance: '1%', sigfigs: [3, 4], unit: 'kJ mol-1',
      hints: ['First find ΔH<sup>⦵</sup> (products − reactants of ΔH<sub>f</sub>) and ΔS<sup>⦵</sup> (products − reactants of S<sup>⦵</sup>).', 'ΔH<sup>⦵</sup> = +178.5 kJ mol<sup>−1</sup>, ΔS<sup>⦵</sup> = +159.0 J K<sup>−1</sup> mol<sup>−1</sup>. Now convert ΔS to kJ and use ΔG = ΔH − TΔS.'],
      solution: M(dH + ' = (−634.9 − 393.5) − (−1206.9) = +178.5 ' + KJ) +
        M(dS + ' = (38.1 + 213.8) − 92.9 = +159.0 ' + JK + ' = +0.1590 ' + KJK) +
        M(dG + ' = 178.5 − (298 × 0.1590) = 178.5 − 47.38 = <strong>+131 ' + KJ + '</strong>') +
        P('Positive, so limestone does not decompose at 298 K.')
    },
    {
      id: 'r1-4-q020', level: 'ahl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.4.2',
      stem: '<p>For ' + C('N2O4(g) -> 2NO2(g)') + ', ΔH<sup>⦵</sup> = +57.2 ' + KJ + ' and ΔS<sup>⦵</sup> = +175.9 ' + JK + '. What is ΔG<sup>⦵</sup> at 298 K, in ' + KJ + '?</p>',
      options: ['+4.8', '−52 361', '+109.6', '+52.8'],
      answer: 0,
      misconception: {
        1: 'You multiplied T by ΔS in J and subtracted it from ΔH in kJ. Divide ΔS by 1000 first.',
        2: 'You added TΔS instead of subtracting it. The equation is ΔG = ΔH − TΔS.',
        3: 'You used 25 (°C) for T. The temperature must be in kelvin: 298 K.'
      },
      hints: ['Convert ΔS<sup>⦵</sup> to kJ K<sup>−1</sup> mol<sup>−1</sup>.', 'ΔG<sup>⦵</sup> = 57.2 − (298 × 0.1759).'],
      solution: M(dG + ' = 57.2 − (298 × 0.1759) = 57.2 − 52.42 = <strong>+4.8 ' + KJ + '</strong>') +
        P('Small and positive: at 298 K the reaction is just non-spontaneous under standard conditions, so an equilibrium mixture contains both gases (K is a little below 1).')
    },
    {
      id: 'r1-4-q021', level: 'ahl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 1.4.2',
      stem: '<p>For ' + C('CO(g) + H2O(g) -> CO2(g) + H2(g)') + ', ΔH<sup>⦵</sup> = −41.2 ' + KJ + ' and ΔG<sup>⦵</sup> = −28.7 ' + KJ + ' at 298 K.</p><p>Calculate ΔS<sup>⦵</sup>, in ' + JK + '.</p>',
      answer: -41.946, tolerance: '2%', sigfigs: [2, 3], unit: 'J K-1 mol-1',
      hints: ['Rearrange ΔG = ΔH − TΔS to make ΔS the subject: ΔS = (ΔH − ΔG) ÷ T.', 'The result is in kJ K<sup>−1</sup> mol<sup>−1</sup>. Multiply by 1000 for J.'],
      solution: M(dS + ' = (' + dH + ' − ' + dG + ') ÷ <i>T</i> = (−41.2 − (−28.7)) ÷ 298') +
        M(dS + ' = −12.5 ÷ 298 = −0.04195 ' + KJK + ' = <strong>−41.9 ' + JK + '</strong>') +
        P('The moles of gas stay the same (2 → 2), so the sign of ΔS could not have been predicted. It comes from the data.')
    },
    {
      id: 'r1-4-q022', level: 'ahl', tier: 'exam', type: 'short', marks: 3,
      syllabus: 'Reactivity 1.4.2',
      stem: '<p>Ammonia is made by ' + C('N2(g) + 3H2(g) -> 2NH3(g)') + ', ΔH<sup>⦵</sup> = −91.8 ' + KJ + '.</p>' +
        table([HS], [['N2(g)', '191.6'], ['H2(g)', '130.7'], ['NH3(g)', '192.8']]) +
        '<p>(a) Calculate ΔS<sup>⦵</sup>. [1]</p><p>(b) Calculate ΔG<sup>⦵</sup> at 298 K and state whether the reaction is spontaneous at this temperature. [2]</p>',
      answer: '<p>(a) ΔS<sup>⦵</sup> = 2(192.8) − [191.6 + 3(130.7)] = −198.1 J K<sup>−1</sup> mol<sup>−1</sup>.</p><p>(b) ΔG<sup>⦵</sup> = −91.8 − (298 × −0.1981) = −32.8 kJ mol<sup>−1</sup>. ΔG<sup>⦵</sup> is negative, so the reaction is spontaneous at 298 K.</p>',
      markscheme: [
        'M1: ΔS⦵ = −198.1 J K⁻¹ mol⁻¹.',
        'M2: ΔG⦵ = −32.8 kJ mol⁻¹ (ΔS converted to kJ; accept −32 766 J mol⁻¹). Apply ECF from (a).',
        'M3: spontaneous, because ΔG⦵ is negative (the reason must refer to the sign of ΔG).'
      ],
      hints: ['Products minus reactants, with coefficients, for ΔS<sup>⦵</sup>.', 'Divide ΔS<sup>⦵</sup> by 1000 before using ΔG = ΔH − TΔS.'],
      solution: M(dS + ' = 385.6 − 583.7 = −198.1 ' + JK) + M(dG + ' = −91.8 − (298 × (−0.1981)) = −32.8 ' + KJ) +
        P('ΔG<sup>⦵</sup> &lt; 0, so the reaction is spontaneous at 298 K. The entropy term works against it, but at this low temperature the enthalpy term wins.')
    },
    {
      id: 'r1-4-q023', level: 'ahl', tier: 'challenge', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 1.4.2',
      stem: '<p>For ' + C('2SO2(g) + O2(g) -> 2SO3(g)') + ', ΔH<sup>⦵</sup> = −197.8 ' + KJ + ' and ΔS<sup>⦵</sup> = −188.0 ' + JK + '.</p><p>Calculate ΔG<sup>⦵</sup> at 700 K, in ' + KJ + '. Assume ΔH<sup>⦵</sup> and ΔS<sup>⦵</sup> do not change with temperature.</p>',
      answer: -66.2, tolerance: '1%', sigfigs: [3, 4], unit: 'kJ mol-1',
      hints: ['Use T = 700 K, not 298 K.', 'ΔG<sup>⦵</sup> = −197.8 − (700 × (−0.1880)).'],
      solution: M(dG + ' = −197.8 − (700 × (−0.1880)) = −197.8 + 131.6 = <strong>−66.2 ' + KJ + '</strong>') +
        P('Still negative at 700 K, but much less negative than at 298 K (−141.8 ' + KJ + '). For a reaction with negative ΔS, raising the temperature makes ΔG less negative.')
    },

    /* ====================================================================
       Reactivity 1.4.3 — spontaneity and temperature
       ==================================================================== */
    {
      id: 'r1-4-q024', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.4.3',
      stem: '<p>Which statement about a reaction that is spontaneous at constant pressure is always correct?</p>',
      options: [
        'Its ΔG is negative.',
        'It happens quickly.',
        'Its ΔH is negative.',
        'Its ΔS is positive.'
      ],
      answer: 0,
      misconception: {
        1: 'Spontaneous does not mean fast. A spontaneous reaction with a high activation energy can be extremely slow (Reactivity 2.2).',
        2: 'Some endothermic changes are spontaneous, such as ice melting above 0 °C or ammonium nitrate dissolving.',
        3: 'Some changes with negative ΔS are spontaneous, such as water freezing below 0 °C.'
      },
      hints: ['Which single quantity decides spontaneity?', 'Think of an endothermic change that happens by itself.'],
      solution: P('At constant pressure a change is spontaneous if ΔG is negative. ΔH and ΔS can each have either sign, and spontaneity says nothing about the rate.')
    },
    {
      id: 'r1-4-q025', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.4.3',
      stem: '<p>A reaction has a positive ΔH and a positive ΔS. When is it spontaneous?</p>',
      options: ['Only at high temperatures', 'Only at low temperatures', 'At all temperatures', 'At no temperature'],
      answer: 0,
      misconception: {
        1: 'At low T the −TΔS term is small, so ΔG ≈ ΔH, which is positive. The entropy term only wins when T is large.',
        2: 'With ΔH positive, ΔG is positive whenever TΔS is smaller than ΔH, which happens at low temperatures.',
        3: 'ΔS is positive, so −TΔS is negative and grows with T. At a high enough temperature it outweighs ΔH.'
      },
      hints: ['Write ΔG = ΔH − TΔS. Which term changes with temperature?', 'With ΔS positive, −TΔS is negative and gets bigger as T rises.'],
      solution: P('ΔH is positive (works against), and −TΔS is negative (works for) and grows with T. Above <i>T</i> = ΔH ÷ ΔS, TΔS &gt; ΔH and ΔG is negative. So the reaction is spontaneous only at high temperatures.')
    },
    {
      id: 'r1-4-q026', level: 'ahl', tier: 'foundation', type: 'multi', marks: 1,
      syllabus: 'Reactivity 1.4.3',
      stem: '<p>Select <strong>all</strong> the combinations of signs that allow a reaction to be spontaneous at <strong>some</strong> temperature.</p>',
      options: [
        'ΔH negative, ΔS positive',
        'ΔH negative, ΔS negative',
        'ΔH positive, ΔS positive',
        'ΔH positive, ΔS negative'
      ],
      answer: [0, 1, 2],
      misconception: {
        3: 'With ΔH positive and ΔS negative, both ΔH and −TΔS are positive, so ΔG is positive at every temperature.'
      },
      hints: ['For each row, find the sign of ΔH and the sign of −TΔS.', 'If both are positive, ΔG can never be negative.'],
      solution: P('(−, +): always spontaneous. (−, −): spontaneous at low T. (+, +): spontaneous at high T. (+, −): ΔH and −TΔS are both positive, so never spontaneous.')
    },
    {
      id: 'r1-4-q027', level: 'ahl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 1.4.3',
      stem: '<p>For ' + C('CaCO3(s) -> CaO(s) + CO2(g)') + ', ΔH<sup>⦵</sup> = +178.5 ' + KJ + ' and ΔS<sup>⦵</sup> = +159.0 ' + JK + '.</p><p>Determine the temperature, in K, above which the reaction is spontaneous.</p>',
      answer: 1122.64, tolerance: '1%', sigfigs: [3, 4], unit: 'K',
      hints: ['At the change-over temperature, ΔG = 0, so T = ΔH ÷ ΔS.', 'Make the units match: 178 500 J mol<sup>−1</sup> ÷ 159.0 J K<sup>−1</sup> mol<sup>−1</sup>.'],
      solution: M('0 = ' + dH + ' − <i>T</i>' + dS + ', so <i>T</i> = ' + dH + ' ÷ ' + dS) +
        M('<i>T</i> = 178 500 ÷ 159.0 = <strong>1123 K</strong> (1.12 × 10<sup>3</sup> K)') +
        P('Both ΔH and ΔS are positive, so the reaction is spontaneous above this temperature. Assumption: ΔH and ΔS do not change with temperature.')
    },
    {
      id: 'r1-4-q028', level: 'ahl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 1.4.3',
      stem: '<p>For ' + C('N2(g) + 3H2(g) -> 2NH3(g)') + ', ΔH<sup>⦵</sup> = −91.8 ' + KJ + ' and ΔS<sup>⦵</sup> = −198.1 ' + JK + '.</p><p>Determine the temperature, in K, at which ΔG<sup>⦵</sup> = 0. (Think about whether the reaction is spontaneous above or below it.)</p>',
      answer: 463.40, tolerance: '1%', sigfigs: [3, 4], unit: 'K',
      hints: ['T = ΔH ÷ ΔS with matching units.', 'T = −91 800 ÷ −198.1. Both signs are negative, so T is positive.'],
      solution: M('<i>T</i> = −91 800 J mol<sup>−1</sup> ÷ −198.1 J K<sup>−1</sup> mol<sup>−1</sup> = <strong>463 K</strong>') +
        P('ΔH and ΔS are both negative, so the reaction is spontaneous <strong>below</strong> 463 K. Above this, the positive −TΔS term outweighs ΔH.')
    },
    {
      id: 'r1-4-q029', level: 'ahl', tier: 'exam', type: 'short', marks: 3,
      syllabus: 'Reactivity 1.4.3',
      stem: '<p>For ' + C('N2O4(g) -> 2NO2(g)') + ', ΔH<sup>⦵</sup> = +57.2 ' + KJ + ' and ΔS<sup>⦵</sup> = +175.9 ' + JK + '.</p><p>(a) Determine the temperature at which the reaction becomes spontaneous, and state whether it is spontaneous above or below this temperature. [2]</p><p>(b) State one assumption you made. [1]</p>',
      answer: '<p>(a) T = 57 200 ÷ 175.9 = 325 K. Both ΔH and ΔS are positive, so the reaction is spontaneous above 325 K.</p><p>(b) ΔH and ΔS do not change with temperature.</p>',
      markscheme: [
        'M1: T = ΔH ÷ ΔS with matching units = 325 K (accept 325.2 K; 52 °C).',
        'M2: spontaneous above this temperature (because ΔH and ΔS are both positive / TΔS > ΔH at higher T).',
        'M3: ΔH and ΔS are independent of temperature (OWTTE).'
      ],
      hints: ['Set ΔG = 0 and rearrange.', 'Convert 57.2 kJ to J, or 175.9 J to kJ.'],
      solution: M('<i>T</i> = 57 200 ÷ 175.9 = 325 K') +
        P('With ΔH and ΔS both positive, −TΔS becomes more negative as T rises, so the reaction is spontaneous above 325 K. The calculation assumes that ΔH and ΔS stay constant over the temperature range.')
    },
    {
      id: 'r1-4-q030', level: 'ahl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.4.3',
      stem: '<p>Solid ammonium nitrate dissolves in water at room temperature, and the temperature of the solution falls. Which statement explains why it dissolves?</p>',
      options: [
        'ΔH is negative, so the change is spontaneous.',
        'The entropy of the system decreases, so ΔG is negative.',
        'ΔS is positive, and TΔS is larger than ΔH, so ΔG is negative.',
        'Endothermic changes are always spontaneous at room temperature.'
      ],
      answer: 2,
      misconception: {
        0: 'The solution gets colder, so the change is endothermic: ΔH is positive.',
        1: 'Dissolving spreads the ions through the water, so the entropy of the system increases. A decrease would make ΔG more positive.',
        3: 'Many endothermic changes are not spontaneous at room temperature (for example decomposing limestone). It depends on ΔS and T.'
      },
      hints: ['The solution cools: what is the sign of ΔH?', 'For an endothermic change to be spontaneous, which term must be large?'],
      solution: P('Cooling shows ΔH is positive. Dissolving disperses the ions, so ΔS is positive. At 298 K, TΔS &gt; ΔH, so ΔG = ΔH − TΔS is negative and the change is spontaneous.')
    },
    {
      id: 'r1-4-q031', level: 'ahl', tier: 'exam', type: 'order', marks: 2,
      syllabus: 'Reactivity 1.4.3',
      stem: '<p>Put these steps in order to determine the minimum temperature needed for a thermal decomposition to be spontaneous, starting from tables of ΔH<sub>f</sub><sup>⦵</sup> and S<sup>⦵</sup>.</p>',
      options: [
        'Calculate ΔH<sup>⦵</sup> from the enthalpies of formation (products − reactants).',
        'Calculate ΔS<sup>⦵</sup> from the standard entropies (products − reactants).',
        'Convert ΔS<sup>⦵</sup> from J K<sup>−1</sup> mol<sup>−1</sup> to kJ K<sup>−1</sup> mol<sup>−1</sup>.',
        'Set ΔG<sup>⦵</sup> = 0 and calculate T = ΔH<sup>⦵</sup> ÷ ΔS<sup>⦵</sup>.',
        'State that the reaction is spontaneous above this temperature, because ΔH and ΔS are both positive.'
      ],
      hints: ['You need both ΔH and ΔS before you can use them together.', 'The units must match before you divide. The conclusion comes last.'],
      solution: P('Find ΔH<sup>⦵</sup>, find ΔS<sup>⦵</sup>, make the units match, set ΔG = 0 to find T, then use the signs to say “above”. (Finding ΔH and ΔS can be done in either order, but both come before the conversion.)')
    },
    {
      id: 'r1-4-q032', level: 'ahl', tier: 'challenge', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.4.3',
      stem: '<p>A graph of ΔG<sup>⦵</sup> (in ' + KJ + ') against T (in K) for a reaction is a straight line. It meets the ΔG<sup>⦵</sup> axis at +120 ' + KJ + ' when T = 0 K, and crosses ΔG<sup>⦵</sup> = 0 at T = 800 K.</p><p>What is ΔS<sup>⦵</sup> for the reaction?</p>',
      options: ['−150 ' + JK, '+0.150 ' + JK, '+150 ' + JK, '+6.67 ' + JK],
      answer: 2,
      misconception: {
        0: 'The gradient of the line is −ΔS. The line goes down (gradient −0.150 kJ K<sup>−1</sup> mol<sup>−1</sup>), so ΔS is positive.',
        1: 'The number is right in kJ K<sup>−1</sup> mol<sup>−1</sup>, but the unit given is J. Multiply by 1000.',
        3: 'You divided T by ΔH. At ΔG = 0, ΔS = ΔH ÷ T.'
      },
      hints: ['At T = 0, ΔG = ΔH, so ΔH = +120 kJ mol<sup>−1</sup>.', 'At the crossing, ΔH = TΔS, so ΔS = ΔH ÷ T.'],
      solution: M(dH + ' = +120 ' + KJ + ' (intercept)') + M(dS + ' = ' + dH + ' ÷ <i>T</i> = 120 ÷ 800 = 0.150 ' + KJK + ' = <strong>+150 ' + JK + '</strong>') +
        P('Check with the gradient: the line falls by 120 kJ over 800 K, gradient −0.150 = −ΔS.')
    },
    {
      id: 'r1-4-q033', level: 'ahl', tier: 'challenge', type: 'short', marks: 3,
      syllabus: 'Reactivity 1.4.3',
      stem: '<p>For the combustion of methane, ΔG<sup>⦵</sup> = −818 ' + KJ + ' at 298 K. Yet a mixture of methane and air can be kept at room temperature for years without reacting.</p><p>Explain these observations.</p>',
      answer: '<p>The large negative ΔG<sup>⦵</sup> shows the reaction is spontaneous: the products are strongly favoured. But ΔG says nothing about rate. The reaction has a high activation energy, so at room temperature very few collisions have enough energy to react and the rate is extremely slow. A spark or flame supplies the energy to overcome the activation energy, then the heat released keeps it going.</p>',
      markscheme: [
        'Negative ΔG⦵ means the reaction is (thermodynamically) spontaneous / products favoured.',
        'Spontaneity / ΔG does not determine the rate of reaction.',
        'High activation energy, so (almost) no collisions have E ≥ Ea at room temperature and the rate is negligible (until a spark supplies energy).'
      ],
      hints: ['What does the sign of ΔG tell you, and what does it not tell you?', 'Which quantity from Reactivity 2.2 controls the rate?'],
      solution: P('ΔG<sup>⦵</sup> decides whether a reaction can happen by itself; activation energy decides how fast it happens. Methane combustion is spontaneous but has a high activation energy, so it is extremely slow at room temperature until a spark starts it.')
    },
    {
      id: 'r1-4-q034', level: 'ahl', tier: 'challenge', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 1.4.3',
      stem: '<p>The reaction ' + C('C(s) + H2O(g) -> CO(g) + H2(g)') + ' has ΔH<sup>⦵</sup> = +131.3 ' + KJ + '. It becomes spontaneous above 981 K.</p><p>Calculate ΔS<sup>⦵</sup> for the reaction, in ' + JK + '.</p>',
      answer: 133.843, tolerance: '1%', sigfigs: [3, 4], unit: 'J K-1 mol-1',
      hints: ['At 981 K, ΔG = 0, so ΔH = TΔS.', 'ΔS = 131 300 J mol<sup>−1</sup> ÷ 981 K.'],
      solution: M('At 981 K: 0 = ' + dH + ' − <i>T</i>' + dS) + M(dS + ' = 131 300 ÷ 981 = <strong>+134 ' + JK + '</strong>') +
        P('Positive, as it must be for a reaction that becomes spontaneous at <em>high</em> temperature with a positive ΔH. It also fits the moles of gas: 1 → 2.')
    },

    /* ====================================================================
       Reactivity 1.4.4 — ΔG, Q and K
       ==================================================================== */
    {
      id: 'r1-4-q035', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.4.4',
      stem: '<p>Which statement is correct for a reaction mixture <strong>at equilibrium</strong>?</p>',
      options: ['ΔG<sup>⦵</sup> = 0', 'ΔG = 0', 'K = 0', 'Q = 0'],
      answer: 1,
      misconception: {
        0: 'ΔG<sup>⦵</sup> is a fixed value for the reaction at a given temperature. It is zero only if K = 1. It is ΔG for the actual mixture that becomes zero.',
        2: 'K is never zero. At equilibrium Q equals K, which can be large or small.',
        3: 'Q = 0 would mean no products at all. At equilibrium, Q = K.'
      },
      hints: ['As a reaction approaches equilibrium, ΔG becomes less negative.', 'What value does ΔG reach when there is no further net change?'],
      solution: P('As a reaction approaches equilibrium, ΔG becomes less negative and finally reaches zero. At equilibrium ΔG = 0 and Q = K. ΔG<sup>⦵</sup> is a constant for the reaction.')
    },
    {
      id: 'r1-4-q036', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.4.4',
      stem: '<p>A reaction has a negative ΔG<sup>⦵</sup> at 298 K. What can be deduced about its equilibrium constant, K, at 298 K?</p>',
      options: ['K &lt; 1', 'K = 1', 'K &gt; 1', 'K is negative'],
      answer: 2,
      misconception: {
        0: 'K &lt; 1 goes with a positive ΔG<sup>⦵</sup>. With ΔG<sup>⦵</sup> = −RT ln K, a negative ΔG<sup>⦵</sup> needs a positive ln K.',
        1: 'K = 1 means ln K = 0, so ΔG<sup>⦵</sup> = 0.',
        3: 'K is a ratio of concentrations and is always positive. It is ln K that can be negative.'
      },
      hints: ['Use ΔG<sup>⦵</sup> = −RT ln K.', 'If ΔG<sup>⦵</sup> is negative, what is the sign of ln K?'],
      solution: P('ΔG<sup>⦵</sup> = −RT ln K. If ΔG<sup>⦵</sup> &lt; 0, then ln K &gt; 0, so K &gt; 1: products are favoured at equilibrium.')
    },
    {
      id: 'r1-4-q037', level: 'ahl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 1.4.4',
      stem: '<p>A reaction has ΔG<sup>⦵</sup> = −33.0 ' + KJ + ' at 298 K. Calculate the equilibrium constant, K, at 298 K.</p>',
      answer: 612867, tolerance: '3%', sigfigs: [2, 3],
      hints: ['Convert ΔG<sup>⦵</sup> to J mol<sup>−1</sup>: −33 000.', 'ln K = −ΔG<sup>⦵</sup> ÷ RT = 33 000 ÷ (8.31 × 298). Then K = e<sup>ln K</sup>.'],
      solution: M('ln <i>K</i> = −' + dG + ' ÷ <i>RT</i> = 33 000 ÷ (8.31 × 298) = 13.33') +
        M('<i>K</i> = e<sup>13.33</sup> = <strong>6.1 × 10<sup>5</sup></strong>') +
        P('A small error in ln K changes K a lot, because K is exponential. Keep all digits until the end.')
    },
    {
      id: 'r1-4-q038', level: 'ahl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 1.4.4',
      stem: '<p>At 700 K the equilibrium constant for a reaction is K = 4.0 × 10<sup>−3</sup>. Calculate ΔG<sup>⦵</sup> at 700 K, in ' + KJ + '.</p>',
      answer: 32.1183, tolerance: '1%', sigfigs: [2, 3], unit: 'kJ mol-1',
      hints: ['ΔG<sup>⦵</sup> = −RT ln K, with T = 700 K.', 'ln(4.0 × 10<sup>−3</sup>) is negative, so ΔG<sup>⦵</sup> will be positive.'],
      solution: M(dG + ' = −8.31 × 700 × ln(4.0 × 10<sup>−3</sup>) = −8.31 × 700 × (−5.521)') +
        M(dG + ' = +32 118 J mol<sup>−1</sup> = <strong>+32.1 ' + KJ + '</strong>') +
        P('Positive, as expected for K &lt; 1: reactants are favoured.')
    },
    {
      id: 'r1-4-q039', level: 'ahl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.4.4',
      stem: '<p>For ' + C('N2O4(g) <=> 2NO2(g)') + ', ΔG<sup>⦵</sup> = +4.78 ' + KJ + ' at 298 K. What is K at 298 K?</p>',
      options: ['0.145', '6.89', '0.998', '0.0117'],
      answer: 0,
      misconception: {
        1: 'You lost the minus sign in ln K = −ΔG<sup>⦵</sup> ÷ RT. A positive ΔG<sup>⦵</sup> must give K &lt; 1.',
        2: 'You used ΔG<sup>⦵</sup> in kJ with R in J. That makes ln K tiny, so K is almost 1 for every reaction. Use 4780 J mol<sup>−1</sup>.',
        3: 'You used 10<sup>x</sup> instead of e<sup>x</sup>. The equation uses the natural logarithm, ln.'
      },
      hints: ['ln K = −4780 ÷ (8.31 × 298).', 'Undo ln with e<sup>x</sup>.'],
      solution: M('ln <i>K</i> = −4780 ÷ (8.31 × 298) = −1.930') + M('<i>K</i> = e<sup>−1.930</sup> = <strong>0.145</strong>') +
        P('K is a little below 1, so at equilibrium both gases are present, with N<sub>2</sub>O<sub>4</sub> favoured under standard conditions.')
    },
    {
      id: 'r1-4-q040', level: 'ahl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 1.4.4',
      stem: '<p>For ' + C('N2O4(g) <=> 2NO2(g)') + ' at 298 K, ΔG<sup>⦵</sup> = +4.78 ' + KJ + '. A mixture of the two gases has a reaction quotient Q = 0.010.</p><p>Calculate ΔG for this mixture, in ' + KJ + '. Use the sign of your answer to decide the direction of net reaction.</p>',
      answer: -6.62415, tolerance: '2%', sigfigs: [2, 3], unit: 'kJ mol-1',
      hints: ['ΔG = ΔG<sup>⦵</sup> + RT ln Q. Work in J mol<sup>−1</sup>.', 'RT ln Q = 8.31 × 298 × ln 0.010 = −11 404 J mol<sup>−1</sup>.'],
      solution: M('Δ<i>G</i> = 4780 + 8.31 × 298 × ln 0.010 = 4780 − 11 404 = −6624 J mol<sup>−1</sup>') +
        M('Δ<i>G</i> = <strong>−6.6 ' + KJ + '</strong>') +
        P('ΔG is negative, so there is a net forward reaction: N<sub>2</sub>O<sub>4</sub> forms NO<sub>2</sub> until Q rises to K (0.145) and ΔG reaches zero.')
    },
    {
      id: 'r1-4-q041', level: 'ahl', tier: 'challenge', type: 'short', marks: 3,
      syllabus: 'Reactivity 1.4.4',
      stem: '<p>A reaction has ΔG<sup>⦵</sup> = +15.0 ' + KJ + ' at 298 K.</p><p>(a) Calculate K at 298 K. [2]</p><p>(b) Describe the composition of the equilibrium mixture. [1]</p>',
      answer: '<p>(a) ln K = −15 000 ÷ (8.31 × 298) = −6.057, so K = e<sup>−6.057</sup> = 2.3 × 10<sup>−3</sup>.</p><p>(b) K is much less than 1, so the equilibrium mixture contains mostly reactants, with a small amount of products (not zero).</p>',
      markscheme: [
        'M1: ln K = −15 000 ÷ (8.31 × 298) = −6.06 (ΔG⦵ in J).',
        'M2: K = 2.3 × 10⁻³ (accept 2.34 × 10⁻³).',
        'M3: mostly reactants / position of equilibrium lies to the left, but some products present.'
      ],
      hints: ['Convert ΔG<sup>⦵</sup> to J before dividing by RT.', 'K &lt; 1: which side of the equation is favoured?'],
      solution: M('ln <i>K</i> = −15 000 ÷ (8.31 × 298) = −6.057') + M('<i>K</i> = e<sup>−6.057</sup> = <strong>2.3 × 10<sup>−3</sup></strong>') +
        P('A positive ΔG<sup>⦵</sup> gives K &lt; 1. The equilibrium mixture is mainly reactants. This answers the linking question with Reactivity 2.3: a positive ΔG<sup>⦵</sup> does not mean “no reaction”, only that little product is present at equilibrium.')
    },
    {
      id: 'r1-4-q042', level: 'ahl', tier: 'challenge', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.4.4',
      stem: '<p>The equation for a reaction is doubled: every coefficient is multiplied by 2. How do ΔG<sup>⦵</sup> and K change for the doubled equation?</p>',
      options: [
        'ΔG<sup>⦵</sup> doubles and K doubles.',
        'ΔG<sup>⦵</sup> stays the same and K is squared.',
        'ΔG<sup>⦵</sup> doubles and K is squared.',
        'Both stay the same, because the chemistry has not changed.'
      ],
      answer: 2,
      misconception: {
        0: 'ΔG<sup>⦵</sup> = −RT ln K. Doubling ΔG<sup>⦵</sup> doubles ln K, and 2 ln K = ln(K<sup>2</sup>), so K is squared, not doubled.',
        1: 'ΔG<sup>⦵</sup> is per mole of the equation as written, like ΔH. Twice as many moles react, so it doubles.',
        3: 'The values are tied to the equation as written. Doubling the amounts doubles ΔG<sup>⦵</sup> and changes the K expression (every power doubles).'
      },
      hints: ['ΔG<sup>⦵</sup> behaves like ΔH when you multiply an equation.', 'If ΔG<sup>⦵</sup> doubles, what happens to ln K? What is 2 ln K?'],
      solution: P('ΔG<sup>⦵</sup> doubles, like ΔH. Then ln K doubles: 2 ln K = ln K<sup>2</sup>. So the new K is the square of the old K. This also follows from the K expression, where every power doubles.')
    },
    {
      id: 'r1-4-q043', level: 'ahl', tier: 'challenge', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 1.4.4',
      stem: '<p>For ' + C('2SO2(g) + O2(g) <=> 2SO3(g)') + ', ΔH<sup>⦵</sup> = −197.8 ' + KJ + ' and ΔS<sup>⦵</sup> = −188.0 ' + JK + '.</p><p>Calculate K at 800 K. Assume ΔH<sup>⦵</sup> and ΔS<sup>⦵</sup> do not change with temperature.</p>',
      answer: 1248.83, tolerance: '4%', sigfigs: [2, 3],
      hints: ['First find ΔG<sup>⦵</sup> at 800 K with ΔG = ΔH − TΔS.', 'ΔG<sup>⦵</sup> = −47.4 kJ mol<sup>−1</sup>. Then ln K = 47 400 ÷ (8.31 × 800).'],
      solution: M(dG + ' = −197.8 − (800 × (−0.1880)) = −197.8 + 150.4 = −47.4 ' + KJ) +
        M('ln <i>K</i> = 47 400 ÷ (8.31 × 800) = 7.130') +
        M('<i>K</i> = e<sup>7.130</sup> = <strong>1.2 × 10<sup>3</sup></strong>') +
        P('At 298 K the same reaction has ΔG<sup>⦵</sup> = −141.8 kJ mol<sup>−1</sup> and an enormous K. Raising the temperature makes ΔG<sup>⦵</sup> less negative and K smaller, as expected for an exothermic reaction (Reactivity 2.3).')
    }
  ]);
})();
