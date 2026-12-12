/* ==========================================================================
   Question bank: Reactivity 1.2 — Energy cycles in reactions
   Original questions. 1.2.1–1.2.2 are SL and HL core; 1.2.3–1.2.5 are
   Additional HL (level: 'ahl').
   Schema and rules: docs/AUTHORING.md.

   Data used
   - Average bond enthalpies (data booklet, as recorded in
     docs/research/syllabus-reactivity1.md): H–H 436, C–H 414, C–C 346,
     C=C 614, C–O 358, C=O 804, O–H 463, O=O 498, N–N 158, O–O 144 kJ mol-1.
     Any other bond enthalpy is printed in the stem as given data.
   - First ionization energies and electron affinities: data booklet values
     (Na 496, K 419, Mg 738, Ca 590; Cl −349, F −328, O −141 and +753).
   - Lattice enthalpies: data booklet values, positive (NaCl 790, KCl 720,
     NaF 930, MgCl2 2540, CaCl2 2271, MgO 3791, CaO 3401).
   - ΔHf, ΔHc, atomization enthalpies of metals and second ionization
     energies are given in each stem, as standard literature values
     (ΔHf: NaCl −411, MgCl2 −641, MgO −602, CaO −635, Na2O −414; ΔHc:
     C2H4 −1411, C2H6 −1560, C2H5OH −1367, C3H8 −2219, C6H12O6 −2803).
     Where a question mixes these with booklet values, the cycle does not
     close exactly on the booklet number; the solution says so.
   Every number was recomputed in node before it was written here.
   ========================================================================== */
(function () {
  'use strict';

  function M(line) { return '<div class="worked__math">' + line + '</div>'; }
  function P(text) { return '<p>' + text + '</p>'; }
  function C(f) { return '<span class="chem">' + f + '</span>'; }
  function U(u) { return '<span class="unit">' + u + '</span>'; }
  var KJ = U('kJ mol-1');
  var HF = 'Δ<i>H</i><sub>f</sub><sup>⦵</sup>', HC = 'Δ<i>H</i><sub>c</sub><sup>⦵</sup>', DH = 'Δ<i>H</i>', HL = 'Δ<i>H</i><sub>latt</sub>';
  /* A small data table for stems. rows: [[label, value], …] */
  function T(caption, head, rows) {
    return '<div class="table-scroll"><table class="data"><caption>' + caption + '</caption><thead><tr><th scope="col">' + head[0] + '</th><th scope="col" class="num">' + head[1] +
      '</th></tr></thead><tbody>' + rows.map(function (r) { return '<tr><th scope="row">' + r[0] + '</th><td class="num">' + r[1] + '</td></tr>'; }).join('') + '</tbody></table></div>';
  }
  var BEH = ['Bond', 'Bond enthalpy / ' + KJ];

  S1.questions.register('r1-2', [

    /* ====================================================================
       Reactivity 1.2.1 — bond enthalpies (SL and HL)
       ==================================================================== */
    {
      id: 'r1-2-q001', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.2.1',
      stem: '<p>Which statement about the energy changes when bonds break and form is correct?</p>',
      options: [
        'Breaking a bond releases energy, and forming a bond absorbs energy.',
        'Breaking a bond absorbs energy, and forming a bond releases energy.',
        'Breaking and forming bonds both release energy.',
        'Breaking a bond releases energy only if the reaction is exothermic.'
      ],
      answer: 1,
      misconception: {
        0: 'This is the reverse. Atoms held by a bond attract each other, so you must put energy in to pull them apart. The idea that "breaking bonds releases energy" comes from food and fuel releasing energy overall, which is the net result of breaking and forming.',
        2: 'Pulling bonded atoms apart works against their attraction, so it always needs energy. Only forming bonds releases energy.',
        3: 'Breaking any bond is always endothermic. Whether the whole reaction is exothermic depends on the balance between energy absorbed in breaking and released in forming.'
      },
      hints: ['Think of two atoms attracted to each other. What do you have to do to separate them?'],
      solution: P('Bond breaking is always endothermic: energy is needed to overcome the attraction between the bonded atoms. Bond forming is always exothermic: the same energy is released when the attraction pulls the atoms together.')
    },
    {
      id: 'r1-2-q002', level: 'sl', tier: 'foundation', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 1.2.1',
      stem: '<p>Hydrogen reacts with chlorine: ' + C('H2(g) + Cl2(g) -> 2HCl(g)') + '</p>' +
        T('Bond enthalpies', BEH, [['H–H', '436'], ['Cl–Cl (given)', '242'], ['H–Cl (given)', '431']]) +
        '<p>Calculate the enthalpy change of this reaction, in ' + KJ + '.</p>',
      answer: -184, tolerance: { abs: 0.5 }, unit: 'kJ mol-1',
      hints: ['Bonds broken: one H–H and one Cl–Cl. Bonds formed: count the H–Cl bonds in 2HCl.', 'Δ<i>H</i> = Σ(bonds broken) − Σ(bonds formed).'],
      solution: M('Bonds broken = 436 + 242 = +678 ' + KJ) +
        M('Bonds formed = 2 × 431 = 862 ' + KJ) +
        M(DH + ' = 678 − 862 = <strong>−184 ' + KJ + '</strong>') +
        P('Two H–Cl bonds form because the equation makes 2 mol of HCl. Forgetting the 2 gives +247, which has the wrong sign as well as the wrong size.')
    },
    {
      id: 'r1-2-q003', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.2.1',
      stem: '<p>Which expression gives the enthalpy change of a reaction from average bond enthalpies?</p>',
      options: [
        'Σ(bond enthalpies of bonds broken) − Σ(bond enthalpies of bonds formed)',
        'Σ(bond enthalpies of bonds formed) − Σ(bond enthalpies of bonds broken)',
        'Σ(bond enthalpies of bonds broken) + Σ(bond enthalpies of bonds formed)',
        'Σ(bonds broken) − Σ(bonds formed), counting the bonds in one molecule of each substance and ignoring the coefficients'
      ],
      answer: 0,
      misconception: {
        1: 'This is "products minus reactants" applied to bond enthalpies. It gives the right size but the wrong sign. Breaking bonds is the energy taken in, so it carries the + sign.',
        2: 'Adding the two treats both processes as absorbing energy. Forming bonds releases energy, so its total is subtracted.',
        3: 'The coefficients tell you how many molecules react. Two molecules of O<sub>2</sub> means two O=O bonds to break, so the coefficients must be used.'
      },
      hints: ['Energy in (breaking) is positive. Energy out (forming) is negative.'],
      solution: P('Δ<i>H</i> = Σ(bonds broken) − Σ(bonds formed). The bonds broken are those in the reactants, the bonds formed are those in the products, and each is multiplied by the number of moles in the balanced equation.')
    },
    {
      id: 'r1-2-q004', level: 'sl', tier: 'foundation', type: 'multi', marks: 2,
      syllabus: 'Reactivity 1.2.1',
      stem: '<p>An enthalpy of combustion calculated from average bond enthalpies is different from the value found from accurate measurements. Which reasons explain this? Select <strong>all</strong> that apply.</p>',
      options: [
        'Bond enthalpies are averages taken over many different compounds.',
        'Bond enthalpies apply to gases, but some substances in the reaction are liquids under standard conditions.',
        'Heat is lost to the surroundings when bond enthalpies are used.',
        'The actual strength of a bond depends a little on the rest of the molecule it is in.',
        'Bond enthalpies can only be used for endothermic reactions.'
      ],
      answer: [0, 1, 3],
      misconception: {
        2: 'Heat loss is a problem with a <em>measurement</em> in a calorimeter. A calculation from a table of data involves no experiment, so nothing is lost.',
        4: 'Bond enthalpies can be used for any reaction. Exothermic ones such as combustion are the most common examples.'
      },
      hints: ['Ask what an "average" bond enthalpy is averaged over.', 'Ask what state the species must be in for a bond enthalpy to apply.'],
      solution: P('The C–H bond in methane is not exactly as strong as a C–H bond in ethanol, so the table gives an average over many compounds. Bond enthalpies also refer to gaseous species. If water forms as a liquid, extra energy is released as it condenses, and the bond-enthalpy calculation leaves that out.')
    },
    {
      id: 'r1-2-q005', level: 'sl', tier: 'exam', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 1.2.1',
      stem: '<p>Methane burns in oxygen: ' + C('CH4(g) + 2O2(g) -> CO2(g) + 2H2O(g)') + '</p><p>Use average bond enthalpies from the data booklet to calculate the enthalpy change, in ' + KJ + '.</p>',
      answer: -808, tolerance: { abs: 0.5 }, unit: 'kJ mol-1',
      hints: ['Draw the structures. CH<sub>4</sub> has 4 C–H bonds; each O<sub>2</sub> has one O=O; CO<sub>2</sub> has 2 C=O; each H<sub>2</sub>O has 2 O–H.', 'Booklet values: C–H 414, O=O 498, C=O 804, O–H 463 ' + KJ + '.'],
      solution: M('Bonds broken = 4(C–H) + 2(O=O) = 4(414) + 2(498) = 1656 + 996 = +2652 ' + KJ + ' &nbsp; (M1)') +
        M('Bonds formed = 2(C=O) + 4(O–H) = 2(804) + 4(463) = 1608 + 1852 = 3460 ' + KJ + ' &nbsp; (M2)') +
        M(DH + ' = 2652 − 3460 = <strong>−808 ' + KJ + '</strong> &nbsp; (M3)') +
        P('Common slips: counting only 2 O–H bonds (one water molecule) gives +118; using formed − broken gives +808.')
    },
    {
      id: 'r1-2-q006', level: 'sl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 1.2.1',
      stem: '<p>Ethene reacts with hydrogen in the presence of a nickel catalyst: ' + C('C2H4(g) + H2(g) -> C2H6(g)') + '</p><p>Use average bond enthalpies from the data booklet to calculate the enthalpy change, in ' + KJ + '.</p>',
      answer: -124, tolerance: { abs: 0.5 }, unit: 'kJ mol-1',
      hints: ['Only some bonds change. The C=C becomes C–C, the H–H breaks, and two new C–H bonds form. The other four C–H bonds are on both sides.', 'C=C 614, H–H 436, C–C 346, C–H 414.'],
      solution: M('Bonds broken = C=C + H–H = 614 + 436 = +1050 ' + KJ) +
        M('Bonds formed = C–C + 2(C–H) = 346 + 2(414) = 1174 ' + KJ) +
        M(DH + ' = 1050 − 1174 = <strong>−124 ' + KJ + '</strong>') +
        P('Counting every bond gives the same answer: broken 614 + 4(414) + 436 = 2706, formed 346 + 6(414) = 2830, and 2706 − 2830 = −124.')
    },
    {
      id: 'r1-2-q007', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.2.1',
      stem: '<p>Hydrazine has been used as a rocket fuel: ' + C('N2H4(g) + O2(g) -> N2(g) + 2H2O(g)') + '</p><p>Hydrazine has the structure H<sub>2</sub>N–NH<sub>2</sub>. Use the booklet values for N–N, O=O and O–H, and these given values: N–H 391 ' + KJ + ', N≡N 945 ' + KJ + '. What is the enthalpy change, in ' + KJ + '?</p>',
      options: ['−577', '+577', '−735', '+349'],
      answer: 0,
      misconception: {
        1: 'Right size, wrong sign: you calculated bonds formed − bonds broken.',
        2: 'You left out the N–N bond in hydrazine. Bonds broken are 4(N–H) + N–N + O=O.',
        3: 'You counted the O–H bonds in only one water molecule. 2H<sub>2</sub>O contains 4 O–H bonds.'
      },
      hints: ['Bonds broken: 4 N–H, 1 N–N (158), 1 O=O (498).', 'Bonds formed: 1 N≡N and 4 O–H (463).'],
      solution: M('Bonds broken = 4(391) + 158 + 498 = 2220 ' + KJ) +
        M('Bonds formed = 945 + 4(463) = 2797 ' + KJ) +
        M(DH + ' = 2220 − 2797 = <strong>−577 ' + KJ + '</strong>')
    },
    {
      id: 'r1-2-q008', level: 'sl', tier: 'exam', type: 'short', marks: 2,
      syllabus: 'Reactivity 1.2.1',
      stem: '<p>The enthalpy of combustion of ethanol calculated from average bond enthalpies is −1263 ' + KJ + ' (with all species as gases). An accurate value measured under standard conditions, with ethanol and water as liquids, is −1367 ' + KJ + '.</p><p>Explain why the two values differ.</p>',
      answer: '<p>Average bond enthalpies are averages over many compounds, so the bonds in ethanol, CO<sub>2</sub> and H<sub>2</sub>O do not have exactly these strengths. Bond enthalpies also apply only to gaseous species; under standard conditions water forms as a liquid (and ethanol starts as a liquid), and the energy changes for these changes of state are not included in the calculation.</p>',
      markscheme: [
        'Bond enthalpies are average values (from a range of compounds), not the values for the specific bonds in these molecules.',
        'Bond enthalpies refer to the gaseous state, but ethanol / water are liquids under standard conditions, so the energy of the change of state (e.g. condensing water releases energy) is not included.'
      ],
      hints: ['There are two separate reasons. One is about the word "average".', 'The other is about the states of ethanol and water at 298 K.'],
      solution: P('Two reasons are needed for two marks. "Heat loss" scores nothing here: no experiment was done for the bond-enthalpy value, and the measured value is described as accurate.')
    },
    {
      id: 'r1-2-q009', level: 'sl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 1.2.1',
      stem: '<p>For the reaction ' + C('H2(g) + F2(g) -> 2HF(g)') + ', Δ<i>H</i> = −542 ' + KJ + '.</p><p>The H–F bond enthalpy is 568 ' + KJ + ' (given). Use the booklet value for H–H to determine the F–F bond enthalpy, in ' + KJ + '.</p>',
      answer: 158, tolerance: { abs: 0.5 }, unit: 'kJ mol-1',
      hints: ['Write the bond-enthalpy equation with the unknown as <i>x</i>: −542 = (436 + <i>x</i>) − 2(568).', 'Solve for <i>x</i>.'],
      solution: M('−542 = (436 + <i>x</i>) − 2(568)') +
        M('−542 = <i>x</i> − 700') +
        M('<i>x</i> = <strong>+158 ' + KJ + '</strong>') +
        P('A bond enthalpy is always positive. A negative answer here would mean the bonds-broken and bonds-formed terms had been swapped.')
    },
    {
      id: 'r1-2-q010', level: 'sl', tier: 'foundation', type: 'order', marks: 2,
      syllabus: 'Reactivity 1.2.1',
      stem: '<p>Put these steps in order to calculate an enthalpy change from average bond enthalpies.</p>',
      options: [
        'Write the balanced equation and draw the structure of every species, so that every bond is visible.',
        'List the bonds broken in the reactants, multiplied by the coefficients, and add their bond enthalpies.',
        'List the bonds formed in the products, multiplied by the coefficients, and add their bond enthalpies.',
        'Subtract: Δ<i>H</i> = Σ(bonds broken) − Σ(bonds formed).',
        'Write the answer with its sign and the unit kJ mol<sup>−1</sup>.'
      ],
      hints: ['You cannot count bonds until you can see them.'],
      solution: P('Structures first, then the two totals, then the subtraction, then the sign and unit. Most lost marks come from a bond that was never drawn, so the first step matters most.')
    },
    {
      id: 'r1-2-q011', level: 'sl', tier: 'challenge', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 1.2.1',
      stem: '<p>Use average bond enthalpies from the data booklet to estimate the energy released, in ' + U('kJ') + ', when 10.0 ' + U('g') + ' of methane burns completely to form carbon dioxide and water vapour.</p><p><i>A</i><sub>r</sub>: C = 12.01, H = 1.01.</p>',
      answer: 808 * 10.0 / 16.05, tolerance: '1%', sigfigs: 3, unit: 'kJ',
      hints: ['First find Δ<i>H</i> per mole of CH<sub>4</sub> from bond enthalpies (break 4 C–H and 2 O=O; form 2 C=O and 4 O–H).', 'Then find the amount of methane in 10.0 g and scale.'],
      solution: M(DH + ' = [4(414) + 2(498)] − [2(804) + 4(463)] = 2652 − 3460 = −808 ' + KJ) +
        M('<i>n</i>(CH<sub>4</sub>) = 10.0 ÷ 16.05 = 0.6231 mol') +
        M('Energy released = 0.6231 × 808 = <strong>503 ' + U('kJ') + '</strong>') +
        P('The question asks for energy <em>released</em>, so a positive number is fine here. Written as an enthalpy change it would be −503 kJ.')
    },
    {
      id: 'r1-2-q012', level: 'sl', tier: 'challenge', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.2.1',
      stem: '<p>For which reaction would Δ<i>H</i> calculated from bond enthalpies be closest to an accurate experimental value?</p>',
      options: [
        C('H2(g) + Cl2(g) -> 2HCl(g)'),
        C('C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)'),
        C('C6H12O6(s) + 6O2(g) -> 6CO2(g) + 6H2O(l)'),
        C('CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)')
      ],
      answer: 0,
      misconception: {
        1: 'Ethanol and water are liquids here, and bond enthalpies apply only to gases. The C–H, C–C and C–O values are also averages over many compounds.',
        2: 'Glucose is a solid and water a liquid, so the change-of-state energies are missing from a bond-enthalpy calculation. Many of its bond values are also averages.',
        3: 'The water is a liquid in this equation, so the energy released when it condenses is not counted in the bond-enthalpy calculation.'
      },
      hints: ['Two things make bond-enthalpy answers inaccurate: averaging, and non-gaseous species.', 'For a diatomic molecule there is only one compound the value can come from.'],
      solution: P('Every species in H<sub>2</sub> + Cl<sub>2</sub> → 2HCl is a gas, and each bond is in a diatomic molecule. The H–H, Cl–Cl and H–Cl values come from those exact molecules, not from an average, so the calculated value matches experiment closely.')
    },
    {
      id: 'r1-2-q013', level: 'sl', tier: 'challenge', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 1.2.1',
      stem: '<p>Hydrogen peroxide decomposes: ' + C('2H2O2(g) -> 2H2O(g) + O2(g)') + '. Hydrogen peroxide has the structure H–O–O–H.</p><p>Use average bond enthalpies from the data booklet to calculate the enthalpy change <strong>per mole of hydrogen peroxide</strong>, in ' + KJ + '.</p>',
      answer: -105, tolerance: { abs: 0.5 }, unit: 'kJ mol-1',
      hints: ['For the equation as written: break 4 O–H and 2 O–O; form 4 O–H and 1 O=O.', 'O–O 144, O=O 498. Then divide the answer for the equation by 2.'],
      solution: M('Bonds broken = 4(463) + 2(144) = 2140 ' + KJ) +
        M('Bonds formed = 4(463) + 498 = 2350 ' + KJ) +
        M(DH + '(equation) = 2140 − 2350 = −210 ' + KJ) +
        M(DH + '(per mol H<sub>2</sub>O<sub>2</sub>) = −210 ÷ 2 = <strong>−105 ' + KJ + '</strong>') +
        P('The O–H bonds cancel: in effect two weak O–O bonds are replaced by one strong O=O bond.')
    },
    {
      id: 'r1-2-q014', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.2.1',
      stem: '<p>The combustion of propane is exothermic. Which statement explains this in terms of bonds?</p>',
      options: [
        'More energy is absorbed when the bonds in the reactants break than is released when the bonds in the products form.',
        'More energy is released when the bonds in the products form than is absorbed when the bonds in the reactants break.',
        'Energy is released when the bonds in propane break.',
        'The products have more bonds than the reactants.'
      ],
      answer: 1,
      misconception: {
        0: 'That describes an endothermic reaction: overall energy would be taken in.',
        2: 'Bond breaking always absorbs energy. The energy comes from forming the strong C=O and O–H bonds.',
        3: 'Counting bonds is not enough. It is the total bond <em>enthalpy</em> that matters, and some bonds are much stronger than others.'
      },
      hints: ['Exothermic means more energy out than in. Where does energy come out?'],
      solution: P('Breaking bonds takes energy in; forming bonds gives energy out. Because Σ(bonds formed) is larger than Σ(bonds broken), there is a net release of energy, so Δ<i>H</i> is negative.')
    },

    /* ====================================================================
       Reactivity 1.2.2 — Hess's law with given equations (SL and HL)
       ==================================================================== */
    {
      id: 'r1-2-q015', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.2.2',
      stem: '<p>Which statement is Hess’s law?</p>',
      options: [
        'The enthalpy change for a reaction depends on the number of steps it takes.',
        'The enthalpy change for a reaction is independent of the pathway between the initial and final states.',
        'The enthalpy change of a reaction equals the activation energy of the slowest step.',
        'Energy is released when bonds break and absorbed when bonds form.'
      ],
      answer: 1,
      misconception: {
        0: 'This is the opposite of Hess’s law. However many steps you take, the total enthalpy change between the same start and finish is the same.',
        2: 'Activation energy is about rate (Reactivity 2.2), not about the overall enthalpy change.',
        3: 'This statement is wrong in itself (breaking absorbs, forming releases), and it is not Hess’s law.'
      },
      hints: ['Think of the height difference between the bottom and the top of a hill. Does it depend on the path you climb?'],
      solution: P('Hess’s law: the enthalpy change for a reaction is independent of the pathway between the initial and final states. It follows from the conservation of energy.')
    },
    {
      id: 'r1-2-q016', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.2.2',
      stem: '<p>For the reaction ' + C('A -> 2B') + ', Δ<i>H</i> = −120 ' + KJ + '.</p><p>What is Δ<i>H</i> for ' + C('4B -> 2A') + '?</p>',
      options: ['−240 ' + KJ, '+120 ' + KJ, '+60 ' + KJ, '+240 ' + KJ],
      answer: 3,
      misconception: {
        0: 'You doubled the equation but did not change the sign. Reversing a reaction changes the sign of Δ<i>H</i>.',
        1: 'You reversed the equation but did not double it. The new equation uses twice as much of everything.',
        2: 'You halved instead of doubling. 4B is twice 2B.'
      },
      hints: ['The new equation is the old one reversed, and also multiplied by 2.'],
      solution: M('Reverse: ' + C('2B -> A') + ', Δ<i>H</i> = +120 ' + KJ) +
        M('Multiply by 2: ' + C('4B -> 2A') + ', Δ<i>H</i> = 2 × (+120) = <strong>+240 ' + KJ + '</strong>')
    },
    {
      id: 'r1-2-q017', level: 'sl', tier: 'foundation', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 1.2.2',
      stem: '<p>Use these equations:</p>' +
        '<p>' + C('2Cu(s) + O2(g) -> 2CuO(s)') + ' &nbsp; Δ<i>H</i> = −314 ' + KJ + '</p>' +
        '<p>' + C('2Cu2O(s) + O2(g) -> 4CuO(s)') + ' &nbsp; Δ<i>H</i> = −292 ' + KJ + '</p>' +
        '<p>to calculate Δ<i>H</i>, in ' + KJ + ', for ' + C('4Cu(s) + O2(g) -> 2Cu2O(s)') + '.</p>',
      answer: -336, tolerance: { abs: 0.5 }, unit: 'kJ mol-1',
      hints: ['You need 4Cu on the left, so double the first equation.', 'You need 2Cu<sub>2</sub>O on the right, so reverse the second equation. Then add.'],
      solution: M('2 × first: ' + C('4Cu(s) + 2O2(g) -> 4CuO(s)') + ' &nbsp; Δ<i>H</i> = −628 ' + KJ) +
        M('reverse second: ' + C('4CuO(s) -> 2Cu2O(s) + O2(g)') + ' &nbsp; Δ<i>H</i> = +292 ' + KJ) +
        M('Add (4CuO and one O<sub>2</sub> cancel): Δ<i>H</i> = −628 + 292 = <strong>−336 ' + KJ + '</strong>')
    },
    {
      id: 'r1-2-q018', level: 'sl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 1.2.2',
      stem: '<p>Use these equations:</p>' +
        '<p>' + C('C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)') + ' &nbsp; Δ<i>H</i> = −1367 ' + KJ + '</p>' +
        '<p>' + C('CH3CHO(l) + 5/2O2(g) -> 2CO2(g) + 2H2O(l)') + ' &nbsp; Δ<i>H</i> = −1167 ' + KJ + '</p>' +
        '<p>to calculate Δ<i>H</i>, in ' + KJ + ', for the oxidation of ethanol to ethanal: ' + C('C2H5OH(l) + ½O2(g) -> CH3CHO(l) + H2O(l)') + '.</p>',
      answer: -200, tolerance: { abs: 0.5 }, unit: 'kJ mol-1',
      hints: ['Ethanol is a reactant in the target, so keep the first equation as it is.', 'Ethanal is a product in the target, so reverse the second equation. Then add.'],
      solution: M('first: ' + C('C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)') + ' &nbsp; −1367') +
        M('reverse second: ' + C('2CO2(g) + 2H2O(l) -> CH3CHO(l) + 5/2O2(g)') + ' &nbsp; +1167') +
        M('Add: 2CO<sub>2</sub> cancels, 2H<sub>2</sub>O cancels leaving H<sub>2</sub>O on the right, 3O<sub>2</sub> − 5/2O<sub>2</sub> leaves ½O<sub>2</sub> on the left') +
        M(DH + ' = −1367 + 1167 = <strong>−200 ' + KJ + '</strong>')
    },
    {
      id: 'r1-2-q019', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.2.2',
      stem: '<p>In an energy cycle, reactants X can be turned into products Y directly (Δ<i>H</i><sub>x</sub>). Both X and Y can also be turned into the same substances Z: X → Z has Δ<i>H</i><sub>1</sub> and Y → Z has Δ<i>H</i><sub>2</sub>.</p><p>Which expression gives Δ<i>H</i><sub>x</sub>?</p>',
      options: ['Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub>', 'Δ<i>H</i><sub>1</sub> + Δ<i>H</i><sub>2</sub>', 'Δ<i>H</i><sub>2</sub> − Δ<i>H</i><sub>1</sub>', '−Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub>'],
      answer: 0,
      misconception: {
        1: 'The indirect route is X → Z then Z → Y. The second step goes against the Y → Z arrow, so its sign must change.',
        2: 'This would be the route Y → X, the reverse of the one asked for.',
        3: 'Only one of the two arrows is followed backwards. Going X → Z follows Δ<i>H</i><sub>1</sub> forwards.'
      },
      hints: ['Write the indirect route from X to Y: X → Z, then Z → Y.', 'Going against an arrow changes the sign of its Δ<i>H</i>.'],
      solution: P('Route X → Z → Y: the first step is Δ<i>H</i><sub>1</sub>; the second step is the reverse of Y → Z, so it is −Δ<i>H</i><sub>2</sub>. By Hess’s law Δ<i>H</i><sub>x</sub> = Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub>. This is the shape of the cycle used with combustion data.')
    },
    {
      id: 'r1-2-q020', level: 'sl', tier: 'challenge', type: 'numeric', marks: 4,
      syllabus: 'Reactivity 1.2.2',
      stem: '<p>The enthalpy change for ' + C('CuSO4(s) + 5H2O(l) -> CuSO4.5H2O(s)') + ' cannot be measured directly. A student dissolves each solid in water instead.</p>' +
        '<p>Experiment 1: 0.0250 mol of anhydrous ' + C('CuSO4') + ' is added to 50.0 g of water. The temperature rises by 7.9 K.</p>' +
        '<p>Experiment 2: 0.0250 mol of ' + C('CuSO4.5H2O') + ' is added to 50.0 g of water. The temperature falls by 1.3 K.</p>' +
        '<p>Assume the mass heated is 50.0 g and <i>c</i> = 4.18 J g<sup>−1</sup> K<sup>−1</sup>. Calculate Δ<i>H</i> for the hydration reaction, in ' + KJ + '.</p>',
      answer: -76.912, tolerance: '1%', sigfigs: [2, 3], unit: 'kJ mol-1',
      hints: ['Find Δ<i>H</i> for each dissolving with <i>Q</i> = <i>mc</i>Δ<i>T</i> and Δ<i>H</i> = −<i>Q</i>/<i>n</i>. Watch the signs: one warms, one cools.', 'Both solids end as the same solution. Route: CuSO<sub>4</sub>(s) → solution, then solution → CuSO<sub>4</sub>·5H<sub>2</sub>O(s), which is the reverse of experiment 2.'],
      solution: M('Exp 1: <i>Q</i> = 50.0 × 4.18 × 7.9 = 1651 J; Δ<i>H</i><sub>1</sub> = −1.651 kJ ÷ 0.0250 mol = −66.0 ' + KJ) +
        M('Exp 2: <i>Q</i> = 50.0 × 4.18 × 1.3 = 272 J absorbed; Δ<i>H</i><sub>2</sub> = +0.272 kJ ÷ 0.0250 mol = +10.9 ' + KJ) +
        M(DH + '(hydration) = Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub> = −66.0 − (+10.9) = <strong>−76.9 ' + KJ + '</strong>') +
        P('Hess’s law lets two reactions you <em>can</em> measure give the enthalpy change of one you cannot. The temperature changes are only given to 2 s.f., so −77 is also a fair answer.')
    },
    {
      id: 'r1-2-q021', level: 'sl', tier: 'exam', type: 'short', marks: 2,
      syllabus: 'Reactivity 1.2.2',
      stem: '<p>State Hess’s law and explain why it must be true.</p>',
      answer: '<p>The enthalpy change for a reaction is independent of the pathway between the initial and final states. If two routes between the same states had different enthalpy changes, you could go one way and come back the other and create (or destroy) energy, which breaks the law of conservation of energy.</p>',
      markscheme: [
        'Enthalpy change is independent of the route / pathway, depending only on the initial and final states.',
        'Otherwise energy could be created or destroyed by going round a cycle; this would break the law of conservation of energy.'
      ],
      hints: ['The guiding question of this topic names the law that Hess’s law depends on.'],
      solution: P('The second mark needs the idea of a cycle: out by one route, back by another, ending where you started with a net gain or loss of energy. That is impossible.')
    },
    {
      id: 'r1-2-q022', level: 'sl', tier: 'foundation', type: 'multi', marks: 2,
      syllabus: 'Reactivity 1.2.2',
      stem: '<p>Which statements about using thermochemical equations in Hess’s law are correct? Select <strong>all</strong> that apply.</p>',
      options: [
        'When an equation is reversed, the sign of Δ<i>H</i> changes.',
        'When an equation is multiplied by 2, Δ<i>H</i> is multiplied by 2.',
        'When equations are added, their Δ<i>H</i> values are added.',
        'When an equation is reversed, Δ<i>H</i> stays the same because the same bonds are involved.',
        'When an equation is halved, Δ<i>H</i> is unchanged because Δ<i>H</i> is "per mole".'
      ],
      answer: [0, 1, 2],
      misconception: {
        3: 'The same bonds are involved, but the ones broken in one direction are formed in the other. So the energy flows the other way and the sign changes.',
        4: '"Per mole" means per mole of the equation as written. Halving the equation halves the amounts, so Δ<i>H</i> is halved too.'
      },
      hints: ['Δ<i>H</i> belongs to the equation exactly as it is written.'],
      solution: P('Reverse → change the sign. Multiply or divide → do the same to Δ<i>H</i>. Add equations → add Δ<i>H</i> values.')
    },
    {
      id: 'r1-2-q023', level: 'sl', tier: 'challenge', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 1.2.2',
      stem: '<p>Use these equations:</p>' +
        '<p>' + C('N2(g) + 3H2(g) -> 2NH3(g)') + ' &nbsp; Δ<i>H</i> = −92 ' + KJ + '</p>' +
        '<p>' + C('2H2(g) + O2(g) -> 2H2O(l)') + ' &nbsp; Δ<i>H</i> = −572 ' + KJ + '</p>' +
        '<p>to calculate Δ<i>H</i>, in ' + KJ + ', for ' + C('4NH3(g) + 3O2(g) -> 2N2(g) + 6H2O(l)') + '.</p>',
      answer: -1532, tolerance: { abs: 0.5 }, unit: 'kJ mol-1',
      hints: ['NH<sub>3</sub> must be on the left with coefficient 4: reverse the first equation and multiply by 2.', 'You need 6H<sub>2</sub>O: multiply the second equation by 3. Check that the H<sub>2</sub> cancels.'],
      solution: M('−2 × first: ' + C('4NH3(g) -> 2N2(g) + 6H2(g)') + ' &nbsp; Δ<i>H</i> = +184 ' + KJ) +
        M('3 × second: ' + C('6H2(g) + 3O2(g) -> 6H2O(l)') + ' &nbsp; Δ<i>H</i> = −1716 ' + KJ) +
        M('Add (6H<sub>2</sub> cancels): Δ<i>H</i> = 184 − 1716 = <strong>−1532 ' + KJ + '</strong>')
    },
    {
      id: 'r1-2-q024', level: 'sl', tier: 'exam', type: 'order', marks: 2,
      syllabus: 'Reactivity 1.2.2',
      stem: '<p>Put these steps in order to find an enthalpy change by combining given equations.</p>',
      options: [
        'Write down the target equation and note which side each substance is on.',
        'Reverse any given equation that has a target substance on the wrong side, changing the sign of its Δ<i>H</i>.',
        'Multiply each equation so that the target substances have the right coefficients, multiplying its Δ<i>H</i> too.',
        'Add the equations, cancelling substances that appear on both sides, and check the result is the target equation.',
        'Add the Δ<i>H</i> values of the equations you used.'
      ],
      hints: ['You cannot decide how to change an equation until you know what the target needs.'],
      solution: P('Target first; then direction; then amounts; then add and check; then add the Δ<i>H</i> values. Checking that the sum really is the target catches most errors.')
    },

    /* ====================================================================
       Reactivity 1.2.3 — standard enthalpies of formation and combustion (AHL)
       ==================================================================== */
    {
      id: 'r1-2-q025', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.2.3',
      stem: '<p>Which equation represents the standard enthalpy of formation of ethanol?</p>',
      options: [
        C('4C(s) + 6H2(g) + O2(g) -> 2C2H5OH(l)'),
        C('2C(s) + 3H2(g) + ½O2(g) -> C2H5OH(l)'),
        C('2C(g) + 6H(g) + O(g) -> C2H5OH(l)'),
        C('C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)')
      ],
      answer: 1,
      misconception: {
        0: 'This makes 2 mol of ethanol. ΔH<sub>f</sub> is for <em>one</em> mole of the compound, so fractions such as ½O<sub>2</sub> are allowed.',
        2: 'The elements must be in their standard states: carbon as solid graphite, hydrogen and oxygen as diatomic gases, not as gaseous atoms.',
        3: 'This is the standard enthalpy of <em>combustion</em> of ethanol.'
      },
      hints: ['Formation: one mole of the compound, from its elements in their standard states.'],
      solution: P('ΔH<sub>f</sub><sup>⦵</sup> is the enthalpy change when one mole of a compound forms from its elements in their standard states under standard conditions: ' + C('2C(s) + 3H2(g) + ½O2(g) -> C2H5OH(l)') + '.')
    },
    {
      id: 'r1-2-q026', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.2.3',
      stem: '<p>Which species has a standard enthalpy of formation of zero?</p>',
      options: [C('O3(g)'), C('O2(g)'), C('O(g)'), C('H2O(l)')],
      answer: 1,
      misconception: {
        0: 'Ozone is an element, but not in its standard state. The standard state of oxygen is O<sub>2</sub>(g), so forming O<sub>3</sub> from O<sub>2</sub> has an enthalpy change.',
        2: 'Gaseous oxygen atoms are not the standard state. Making them from O<sub>2</sub> needs energy to break the O=O bond.',
        3: 'Water is a compound, and forming it from hydrogen and oxygen releases a lot of energy.'
      },
      hints: ['Only an element <em>in its standard state</em> has ΔH<sub>f</sub> = 0.'],
      solution: P('An element in its standard state is formed from itself with no change, so its ΔH<sub>f</sub><sup>⦵</sup> is zero. For oxygen the standard state is O<sub>2</sub>(g).')
    },
    {
      id: 'r1-2-q027', level: 'ahl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.2.3',
      stem: '<p>Which equation represents the standard enthalpy of combustion of methanol?</p>',
      options: [
        C('2CH3OH(l) + 3O2(g) -> 2CO2(g) + 4H2O(l)'),
        C('CH3OH(l) + 3/2O2(g) -> CO2(g) + 2H2O(g)'),
        C('CH3OH(l) + 3/2O2(g) -> CO2(g) + 2H2O(l)'),
        C('CH3OH(l) + O2(g) -> CO(g) + 2H2O(l)')
      ],
      answer: 2,
      misconception: {
        0: 'This is correct chemistry but for 2 mol of methanol. ΔH<sub>c</sub> is per mole of the substance burned.',
        1: 'Under standard conditions (298 K) water is a liquid. Using H<sub>2</sub>O(g) gives a different, less exothermic value.',
        3: 'This is incomplete combustion. ΔH<sub>c</sub> is for complete combustion, with carbon ending as CO<sub>2</sub>.'
      },
      hints: ['One mole of fuel, complete combustion, standard states at 298 K.'],
      solution: P('The standard enthalpy of combustion is for one mole of the substance burned completely in oxygen under standard conditions, with products in their standard states: ' + C('CH3OH(l) + 3/2O2(g) -> CO2(g) + 2H2O(l)') + '.')
    },
    {
      id: 'r1-2-q028', level: 'ahl', tier: 'exam', type: 'short', marks: 2,
      syllabus: 'Reactivity 1.2.3',
      stem: '<p>Deduce the equation, including state symbols, for the reaction whose enthalpy change is the standard enthalpy of formation of glucose, ' + C('C6H12O6(s)') + '.</p>',
      answer: '<p>' + C('6C(s) + 6H2(g) + 3O2(g) -> C6H12O6(s)') + '</p>',
      markscheme: [
        'Correct formulas, balanced, forming exactly one mole of C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> from C, H<sub>2</sub> and O<sub>2</sub>.',
        'Correct state symbols: C(s), H<sub>2</sub>(g), O<sub>2</sub>(g), C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>(s).'
      ],
      hints: ['Start from the elements in their standard states: carbon is a solid, hydrogen and oxygen are diatomic gases.'],
      solution: P('Count atoms in one glucose molecule: 6 C, 12 H (6 H<sub>2</sub>), 6 O (3 O<sub>2</sub>). Do not make 2 mol, and do not write H or O atoms.')
    },
    {
      id: 'r1-2-q029', level: 'ahl', tier: 'exam', type: 'multi', marks: 2,
      syllabus: 'Reactivity 1.2.3',
      stem: '<p>Which pairs of enthalpy changes are equal? Select <strong>all</strong> that apply.</p>',
      options: [
        'ΔH<sub>c</sub><sup>⦵</sup> of H<sub>2</sub>(g) and ΔH<sub>f</sub><sup>⦵</sup> of H<sub>2</sub>O(l)',
        'ΔH<sub>c</sub><sup>⦵</sup> of C(graphite) and ΔH<sub>f</sub><sup>⦵</sup> of CO<sub>2</sub>(g)',
        'ΔH<sub>c</sub><sup>⦵</sup> of CO(g) and ΔH<sub>f</sub><sup>⦵</sup> of CO<sub>2</sub>(g)',
        'ΔH<sub>c</sub><sup>⦵</sup> of H<sub>2</sub>(g) and ΔH<sub>f</sub><sup>⦵</sup> of H<sub>2</sub>O(g)'
      ],
      answer: [0, 1],
      misconception: {
        2: 'Burning CO starts from a compound, CO, not from the elements. Its equation is CO + ½O<sub>2</sub> → CO<sub>2</sub>, which is not a formation equation.',
        3: 'The standard combustion of hydrogen gives liquid water. Gaseous water is a different state with a different enthalpy.'
      },
      hints: ['Write both equations. If they are the same equation, the enthalpy changes are equal.'],
      solution: P(C('H2(g) + ½O2(g) -> H2O(l)') + ' is both the combustion of H<sub>2</sub> and the formation of H<sub>2</sub>O(l). ' + C('C(s) + O2(g) -> CO2(g)') + ' is both the combustion of graphite and the formation of CO<sub>2</sub>.')
    },
    {
      id: 'r1-2-q030', level: 'ahl', tier: 'foundation', type: 'short', marks: 2,
      syllabus: 'Reactivity 1.2.3',
      stem: '<p>Define the <strong>standard enthalpy of combustion</strong> of a substance.</p>',
      answer: '<p>The enthalpy change when one mole of a substance is completely burned in (excess) oxygen under standard conditions (100 kPa, 298 K), with all substances in their standard states.</p>',
      markscheme: [
        'Enthalpy change when one mole of the substance is burned completely / in excess oxygen.',
        'Under standard conditions (100 kPa and 298 K) / with reactants and products in their standard states.'
      ],
      hints: ['Three ideas: how much substance, how completely it burns, and under what conditions.'],
      solution: P('"One mole" and "completely" are the words most often missing. Standard conditions are 100 kPa and 298 K.')
    },

    /* ====================================================================
       Reactivity 1.2.4 — Hess's law with ΔHf and ΔHc data (AHL)
       ==================================================================== */
    {
      id: 'r1-2-q031', level: 'ahl', tier: 'foundation', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 1.2.4',
      stem: '<p>Calcium carbonate decomposes when heated: ' + C('CaCO3(s) -> CaO(s) + CO2(g)') + '</p>' +
        T('Given standard enthalpies of formation', ['Substance', HF + ' / ' + KJ], [[C('CaCO3(s)'), '−1207'], [C('CaO(s)'), '−635'], [C('CO2(g)'), '−394']]) +
        '<p>Calculate the standard enthalpy change of the reaction, in ' + KJ + '.</p>',
      answer: 178, tolerance: { abs: 0.5 }, unit: 'kJ mol-1',
      hints: ['Δ<i>H</i><sup>⦵</sup> = ΣΔ<i>H</i><sub>f</sub><sup>⦵</sup>(products) − ΣΔ<i>H</i><sub>f</sub><sup>⦵</sup>(reactants).'],
      solution: M('ΣΔ<i>H</i><sub>f</sub>(products) = −635 + (−394) = −1029 ' + KJ) +
        M('ΣΔ<i>H</i><sub>f</sub>(reactants) = −1207 ' + KJ) +
        M(DH + ' = −1029 − (−1207) = <strong>+178 ' + KJ + '</strong>') +
        P('The reaction is endothermic, which is why limestone has to be heated strongly to decompose.')
    },
    {
      id: 'r1-2-q032', level: 'ahl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.2.4',
      stem: '<p>Use the given data to find the standard enthalpy change for ' + C('C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)') + '.</p>' +
        T('Given standard enthalpies of formation', ['Substance', HF + ' / ' + KJ], [[C('C2H5OH(l)'), '−278'], [C('CO2(g)'), '−394'], [C('H2O(l)'), '−286']]),
      options: ['+1368 ' + KJ, '−796 ' + KJ, '−1368 ' + KJ, '−1646 ' + KJ],
      answer: 2,
      misconception: {
        0: 'You used reactants − products. With formation data it is products − reactants.',
        1: 'You used the ΔH<sub>f</sub> of water once. The equation has 3H<sub>2</sub>O, so multiply by 3.',
        3: 'You left out the ethanol term. ΔH<sub>f</sub>(ethanol) is not zero; only elements in their standard states, such as O<sub>2</sub>, are zero.'
      },
      hints: ['ΔH<sub>f</sub> of O<sub>2</sub>(g) is zero. Multiply each value by its coefficient.'],
      solution: M('ΣΔ<i>H</i><sub>f</sub>(products) = 2(−394) + 3(−286) = −788 − 858 = −1646 ' + KJ) +
        M('ΣΔ<i>H</i><sub>f</sub>(reactants) = −278 + 3(0) = −278 ' + KJ) +
        M(DH + ' = −1646 − (−278) = <strong>−1368 ' + KJ + '</strong>')
    },
    {
      id: 'r1-2-q033', level: 'ahl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 1.2.4',
      stem: '<p>Propane cannot be made directly from carbon and hydrogen in a calorimeter, but its enthalpy of formation can be found from combustion data.</p>' +
        T('Given standard enthalpies of combustion', ['Substance', HC + ' / ' + KJ], [[C('C(s)'), '−394'], [C('H2(g)'), '−286'], [C('C3H8(g)'), '−2219']]) +
        '<p>Calculate the standard enthalpy of formation of propane, in ' + KJ + '.</p>',
      answer: -107, tolerance: { abs: 0.5 }, unit: 'kJ mol-1',
      hints: ['Target: ' + C('3C(s) + 4H2(g) -> C3H8(g)') + '.', 'With combustion data: Δ<i>H</i> = ΣΔ<i>H</i><sub>c</sub>(reactants) − ΣΔ<i>H</i><sub>c</sub>(products).'],
      solution: M('ΣΔ<i>H</i><sub>c</sub>(reactants) = 3(−394) + 4(−286) = −1182 − 1144 = −2326 ' + KJ) +
        M('ΣΔ<i>H</i><sub>c</sub>(products) = −2219 ' + KJ) +
        M(HF + '(C<sub>3</sub>H<sub>8</sub>) = −2326 − (−2219) = <strong>−107 ' + KJ + '</strong>') +
        P('Using products − reactants by mistake gives +107: the right size with the wrong sign. Tables list −104 or −105 kJ mol<sup>−1</sup>; small differences come from rounding of data from different sources.')
    },
    {
      id: 'r1-2-q034', level: 'ahl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 1.2.4',
      stem: '<p>In the manufacture of nitric acid, ammonia is oxidized: ' + C('4NH3(g) + 5O2(g) -> 4NO(g) + 6H2O(g)') + '</p>' +
        T('Given standard enthalpies of formation', ['Substance', HF + ' / ' + KJ], [[C('NH3(g)'), '−46'], [C('NO(g)'), '+90'], [C('H2O(g)'), '−242']]) +
        '<p>Calculate the standard enthalpy change of the reaction, in ' + KJ + '.</p>',
      answer: -908, tolerance: { abs: 0.5 }, unit: 'kJ mol-1',
      hints: ['Multiply each ΔH<sub>f</sub> by its coefficient. O<sub>2</sub> counts as zero.', 'NO has a positive ΔH<sub>f</sub>; keep its sign.'],
      solution: M('ΣΔ<i>H</i><sub>f</sub>(products) = 4(+90) + 6(−242) = 360 − 1452 = −1092 ' + KJ) +
        M('ΣΔ<i>H</i><sub>f</sub>(reactants) = 4(−46) + 5(0) = −184 ' + KJ) +
        M(DH + ' = −1092 − (−184) = <strong>−908 ' + KJ + '</strong>')
    },
    {
      id: 'r1-2-q035', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.2.4',
      stem: '<p>Which expression gives the standard enthalpy change of a reaction from standard enthalpies of <strong>combustion</strong>?</p>',
      options: [
        'ΣΔH<sub>c</sub><sup>⦵</sup>(products) − ΣΔH<sub>c</sub><sup>⦵</sup>(reactants)',
        'ΣΔH<sub>c</sub><sup>⦵</sup>(reactants) + ΣΔH<sub>c</sub><sup>⦵</sup>(products)',
        'ΣΔH<sub>c</sub><sup>⦵</sup>(reactants) − ΣΔH<sub>c</sub><sup>⦵</sup>(products)',
        'ΣΔH<sub>c</sub><sup>⦵</sup>(products) only, because the reactants are burned'
      ],
      answer: 2,
      misconception: {
        0: 'That is the order for formation data. Combustion arrows point <em>down</em> from the reactants and products, so the order is reversed.',
        1: 'In a cycle one arrow is followed forwards and the other backwards, so one sum is subtracted.',
        3: 'Both reactants and products can be burned to the same combustion products; both sums are needed.'
      },
      hints: ['Picture the cycle: reactants → combustion products → back up to products.'],
      solution: P('Δ<i>H</i><sup>⦵</sup> = ΣΔ<i>H</i><sub>c</sub><sup>⦵</sup>(reactants) − ΣΔ<i>H</i><sub>c</sub><sup>⦵</sup>(products). Both this and the formation formula are in the data booklet; the skill is choosing the right one.')
    },
    {
      id: 'r1-2-q036', level: 'ahl', tier: 'challenge', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 1.2.4',
      stem: '<p>The standard enthalpy of combustion of ethanol, ' + C('C2H5OH(l)') + ', is −1367 ' + KJ + '. The standard enthalpies of formation of ' + C('CO2(g)') + ' and ' + C('H2O(l)') + ' are −394 and −286 ' + KJ + '.</p><p>Calculate the standard enthalpy of formation of ethanol, in ' + KJ + '.</p>',
      answer: -279, tolerance: { abs: 0.5 }, unit: 'kJ mol-1',
      hints: ['Write the combustion equation and apply the formation formula to it, with ΔH<sub>f</sub>(ethanol) as the unknown <i>x</i>.', '−1367 = [2(−394) + 3(−286)] − <i>x</i>.'],
      solution: M(C('C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)') + ' &nbsp; Δ<i>H</i> = −1367 ' + KJ) +
        M('−1367 = [2(−394) + 3(−286)] − [<i>x</i> + 3(0)]') +
        M('−1367 = −1646 − <i>x</i>') +
        M('<i>x</i> = −1646 + 1367 = <strong>−279 ' + KJ + '</strong>') +
        P('The trick is to see the combustion reaction as just another reaction whose Δ<i>H</i> is known, then solve for the missing formation value. Tables list −278 kJ mol<sup>−1</sup>; the one-unit gap comes from rounding in the data.')
    },
    {
      id: 'r1-2-q037', level: 'ahl', tier: 'challenge', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 1.2.4',
      stem: '<p>Yeast ferments glucose: ' + C('C6H12O6(s) -> 2C2H5OH(l) + 2CO2(g)') + '</p>' +
        T('Given standard enthalpies of combustion', ['Substance', HC + ' / ' + KJ], [[C('C6H12O6(s)'), '−2803'], [C('C2H5OH(l)'), '−1367']]) +
        '<p>Calculate the standard enthalpy change of fermentation, in ' + KJ + '.</p>',
      answer: -69, tolerance: { abs: 0.5 }, unit: 'kJ mol-1',
      hints: ['What is the enthalpy of combustion of CO<sub>2</sub>? It cannot burn any further.', 'ΣΔH<sub>c</sub>(reactants) − ΣΔH<sub>c</sub>(products).'],
      solution: M('ΣΔ<i>H</i><sub>c</sub>(reactants) = −2803 ' + KJ) +
        M('ΣΔ<i>H</i><sub>c</sub>(products) = 2(−1367) + 2(0) = −2734 ' + KJ) +
        M(DH + ' = −2803 − (−2734) = <strong>−69 ' + KJ + '</strong>') +
        P('CO<sub>2</sub> is already fully oxidized, so it has no enthalpy of combustion: it counts as zero, just as an element counts as zero in a formation calculation.')
    },
    {
      id: 'r1-2-q038', level: 'ahl', tier: 'challenge', type: 'short', marks: 3,
      syllabus: 'Reactivity 1.2.4',
      stem: '<p>Two students find Δ<i>H</i> for ' + C('CH4(g) + 2O2(g) -> CO2(g) + 2H2O') + '. Student A uses average bond enthalpies and gets −808 ' + KJ + '. Student B uses standard enthalpies of formation (CO<sub>2</sub> −394, H<sub>2</sub>O(l) −286, CH<sub>4</sub> −75 ' + KJ + ') and gets −891 ' + KJ + '.</p><p>Explain why B’s value is more exothermic, and state which value is more reliable for the standard reaction.</p>',
      answer: '<p>Student B’s calculation has water as a liquid, the standard state at 298 K; bond enthalpies refer to gaseous water. Condensing 2 mol of water vapour releases extra energy, so B’s value is more exothermic. B’s value is also built from data measured for these exact compounds, whereas A’s bond enthalpies are averages over many compounds. So B’s value (−891 kJ mol⁻¹) is more reliable for the standard reaction.</p>',
      markscheme: [
        'B has H<sub>2</sub>O as a liquid (standard state) while bond enthalpies apply to gaseous H<sub>2</sub>O.',
        'Condensation (gas → liquid) releases energy, so the value with liquid water is more exothermic.',
        'B’s value is more reliable: ΔH<sub>f</sub> data are specific to these compounds, while bond enthalpies are averages.'
      ],
      hints: ['Compare the state of water in each method.', 'Which data set describes the actual molecules in this reaction?'],
      solution: M('Check: ΔH (B) = [−394 + 2(−286)] − [−75] = −966 + 75 = −891 ' + KJ) +
        P('Most of the 83 kJ difference is the energy released as 2 mol of water vapour condenses; the rest comes from using average bond enthalpies. Do not blame heat loss: neither value came from an experiment by these students.')
    },
    {
      id: 'r1-2-q039', level: 'ahl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 1.2.4',
      stem: '<p>Use the given standard enthalpies of combustion to calculate the standard enthalpy change for ' + C('C2H4(g) + H2(g) -> C2H6(g)') + ', in ' + KJ + '.</p>' +
        T('Given standard enthalpies of combustion', ['Substance', HC + ' / ' + KJ], [[C('C2H4(g)'), '−1411'], [C('H2(g)'), '−286'], [C('C2H6(g)'), '−1560']]),
      answer: -137, tolerance: { abs: 0.5 }, unit: 'kJ mol-1',
      hints: ['ΣΔH<sub>c</sub>(reactants) − ΣΔH<sub>c</sub>(products).'],
      solution: M('ΣΔ<i>H</i><sub>c</sub>(reactants) = −1411 + (−286) = −1697 ' + KJ) +
        M('ΣΔ<i>H</i><sub>c</sub>(products) = −1560 ' + KJ) +
        M(DH + ' = −1697 − (−1560) = <strong>−137 ' + KJ + '</strong>') +
        P('Compare: average bond enthalpies give −124 ' + KJ + ' for the same reaction. The difference comes from using averages.')
    },

    /* ====================================================================
       Reactivity 1.2.5 — Born–Haber cycles (AHL)
       ==================================================================== */
    {
      id: 'r1-2-q040', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.2.5',
      stem: '<p>Which equation represents the lattice enthalpy of magnesium chloride, as defined in the IB data booklet?</p>',
      options: [
        C('MgCl2(s) -> Mg^2+(g) + 2Cl-(g)'),
        C('Mg^2+(g) + 2Cl-(g) -> MgCl2(s)'),
        C('Mg(s) + Cl2(g) -> MgCl2(s)'),
        C('MgCl2(s) -> Mg(g) + 2Cl(g)')
      ],
      answer: 0,
      misconception: {
        1: 'This is the reverse process, used in some older textbooks. The booklet defines lattice enthalpy as breaking up the lattice, which is endothermic, so the values are positive.',
        2: 'This is the enthalpy of formation of MgCl<sub>2</sub>.',
        3: 'The lattice separates into gaseous <em>ions</em>, not atoms.'
      },
      hints: ['Lattice enthalpy in the booklet is positive. Which process must absorb energy?'],
      solution: P('Lattice enthalpy: one mole of a solid ionic compound separated into its gaseous ions. It is always endothermic, e.g. +2540 ' + KJ + ' for MgCl<sub>2</sub>.')
    },
    {
      id: 'r1-2-q041', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.2.5',
      stem: '<p>In a Born–Haber cycle for sodium chloride, what is the name of the enthalpy change for ' + C('Na(s) -> Na(g)') + '?</p>',
      options: ['Enthalpy of atomization of sodium', 'First ionization energy of sodium', 'Electron affinity of sodium', 'Lattice enthalpy of sodium'],
      answer: 0,
      misconception: {
        1: 'No electron is removed here, so it is not an ionization energy. Markschemes do not accept "ionization energy" for other steps.',
        2: 'Electron affinity is about adding an electron to a gaseous atom; no electron changes hand here.',
        3: 'Lattice enthalpy belongs to an ionic compound, not to a metal.'
      },
      hints: ['Solid metal becomes gaseous atoms. What is made?'],
      solution: P('Forming one mole of gaseous atoms from an element in its standard state is the enthalpy of atomization. For a metal it is the same as the enthalpy of sublimation.')
    },
    {
      id: 'r1-2-q042', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.2.5',
      stem: '<p>The first electron affinity of oxygen is −141 ' + KJ + '. Which statement about the second electron affinity of oxygen, ' + C('O-(g) + e- -> O^2-(g)') + ', is correct?</p>',
      options: [
        'It is negative, because oxygen is very electronegative.',
        'It is negative and about twice the first electron affinity.',
        'It is positive, because the electron is added to a negative ion, which repels it.',
        'It is zero, because O<sup>−</sup> already has a stable octet.'
      ],
      answer: 2,
      misconception: {
        0: 'Electronegativity is about attraction for a shared pair in a bond. Here an electron is being forced onto an ion that is already negative.',
        1: 'Successive electron affinities do not simply double. The second one has the opposite sign: +753 ' + KJ + ' (a typical textbook value).',
        3: 'O<sup>−</sup> has 7 outer electrons, not 8. The O<sup>2−</sup> ion is stable in a lattice only because the lattice enthalpy repays the energy.'
      },
      hints: ['What is the charge on the species receiving the electron?'],
      solution: P('Adding a second electron means pushing it onto a negative ion. The repulsion must be overcome, so the process absorbs energy: the second electron affinity of oxygen is +753 ' + KJ + '.')
    },
    {
      id: 'r1-2-q043', level: 'ahl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 1.2.5',
      stem: '<p>Use the data to determine the lattice enthalpy of sodium chloride, in ' + KJ + '.</p>' +
        T('Data', ['Enthalpy change', 'Value / ' + KJ], [
          ['Atomization of Na (given)', '+107'], ['½ × Cl–Cl bond enthalpy (given)', '+121'], ['First ionization energy of Na', '+496'],
          ['First electron affinity of Cl', '−349'], ['Enthalpy of formation of NaCl(s) (given)', '−411']]),
      answer: 786, tolerance: { abs: 0.5 }, unit: 'kJ mol-1',
      hints: ['Going round the cycle: ΔH<sub>f</sub> = atomizations + IE + EA − ΔH<sub>latt</sub>.', 'Rearrange: ΔH<sub>latt</sub> = (107 + 121 + 496 − 349) − (−411).'],
      solution: M('Sum of steps to gaseous ions = 107 + 121 + 496 + (−349) = +375 ' + KJ) +
        M(HL + ' = 375 − (−411) = <strong>+786 ' + KJ + '</strong>') +
        P('This is close to the booklet value, +790 ' + KJ + '. The small difference arises because the data come from different sources. A negative answer means the lattice enthalpy was treated as the formation of the lattice.')
    },
    {
      id: 'r1-2-q044', level: 'ahl', tier: 'exam', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 1.2.5',
      stem: '<p>Use the data to determine the lattice enthalpy of magnesium oxide, in ' + KJ + '.</p>' +
        T('Data', ['Enthalpy change', 'Value / ' + KJ], [
          ['Atomization of Mg (given)', '+148'], ['½ × O=O bond enthalpy', '+249'], ['First ionization energy of Mg', '+738'], ['Second ionization energy of Mg (given)', '+1451'],
          ['First electron affinity of O', '−141'], ['Second electron affinity of O', '+753'], ['Enthalpy of formation of MgO(s) (given)', '−602']]),
      answer: 3800, tolerance: { abs: 0.5 }, unit: 'kJ mol-1',
      hints: ['Both ionization energies of Mg and both electron affinities of O are needed for Mg<sup>2+</sup> and O<sup>2−</sup>.', 'ΔH<sub>latt</sub> = (sum of steps to gaseous ions) − ΔH<sub>f</sub>.'],
      solution: M('Sum = 148 + 249 + 738 + 1451 + (−141) + 753 = +3198 ' + KJ) +
        M(HL + ' = 3198 − (−602) = <strong>+3800 ' + KJ + '</strong>') +
        P('The booklet lists +3791 ' + KJ + '. Values calculated from data of different sources usually differ by a few kJ mol<sup>−1</sup>.')
    },
    {
      id: 'r1-2-q045', level: 'ahl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 1.2.5',
      stem: '<p>Use the data to determine the lattice enthalpy of calcium oxide, in ' + KJ + '.</p>' +
        T('Data', ['Enthalpy change', 'Value / ' + KJ], [
          ['Atomization of Ca (given)', '+178'], ['½ × O=O bond enthalpy', '+249'], ['First ionization energy of Ca', '+590'], ['Second ionization energy of Ca (given)', '+1145'],
          ['First electron affinity of O', '−141'], ['Second electron affinity of O', '+753'], ['Enthalpy of formation of CaO(s) (given)', '−635']]),
      answer: 3409, tolerance: { abs: 0.5 }, unit: 'kJ mol-1',
      hints: ['ΔH<sub>latt</sub> = (sum of the steps to gaseous ions) − ΔH<sub>f</sub>.'],
      solution: M('Sum = 178 + 249 + 590 + 1145 + (−141) + 753 = +2774 ' + KJ) +
        M(HL + ' = 2774 − (−635) = <strong>+3409 ' + KJ + '</strong>') +
        P('The booklet lists +3401 ' + KJ + '; the small difference comes from combining data from different sources.')
    },
    {
      id: 'r1-2-q046', level: 'ahl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.2.5',
      stem: '<p>Values in ' + KJ + ': atomization of Mg +148 (given); first and second ionization energies of Mg +738 and +1451 (second given); Cl–Cl bond enthalpy 242 (given); first electron affinity of Cl −349; enthalpy of formation of MgCl<sub>2</sub>(s) −641 (given).</p><p>What is the lattice enthalpy of MgCl<sub>2</sub>, in ' + KJ + '?</p>',
      options: ['+2522', '+2750', '+1071', '+1240'],
      answer: 0,
      misconception: {
        1: 'You formed only one Cl<sup>−</sup> ion. MgCl<sub>2</sub> needs 2 × ½(242) for atomization and 2 × (−349) for electron affinity.',
        2: 'You left out the second ionization energy. Mg<sup>2+</sup> needs both electrons removed.',
        3: 'You subtracted the enthalpy of formation instead of adding it. ΔH<sub>latt</sub> = (sum of steps) − ΔH<sub>f</sub>, and ΔH<sub>f</sub> is negative.'
      },
      hints: ['Two chloride ions: two atomizations of chlorine (each ½ × 242) and two electron affinities.'],
      solution: M('Sum = 148 + 738 + 1451 + 2(121) + 2(−349) = +1881 ' + KJ) +
        M(HL + ' = 1881 − (−641) = <strong>+2522 ' + KJ + '</strong>') +
        P('The booklet value is +2540 ' + KJ + '. A cycle built from data of different sources rarely closes to better than a few tens of kJ mol<sup>−1</sup> for a large lattice enthalpy.')
    },
    {
      id: 'r1-2-q047', level: 'ahl', tier: 'exam', type: 'order', marks: 2,
      syllabus: 'Reactivity 1.2.5',
      stem: '<p>Without using data, put these compounds in order of lattice enthalpy, <strong>smallest first</strong>. Use the charges and sizes of the ions.</p>',
      options: [C('KCl'), C('NaCl'), C('NaF'), C('CaO'), C('MgO')],
      hints: ['Charge matters most: the 2+/2− oxides have far larger lattice enthalpies than the 1+/1− halides.', 'With the same charges, smaller ions are closer together and attract more strongly.'],
      solution: P('Booklet values: KCl 720 &lt; NaCl 790 &lt; NaF 930 &lt; CaO 3401 &lt; MgO 3791 ' + KJ + '.') +
        P('K<sup>+</sup> is larger than Na<sup>+</sup>, and Cl<sup>−</sup> is larger than F<sup>−</sup>, so the attraction rises from KCl to NaF. The oxides have doubly charged ions, so their lattice enthalpies are about four times larger; Mg<sup>2+</sup> is smaller than Ca<sup>2+</sup>.')
    },
    {
      id: 'r1-2-q048', level: 'ahl', tier: 'exam', type: 'short', marks: 2,
      syllabus: 'Reactivity 1.2.5',
      stem: '<p>The lattice enthalpy of MgO is 3791 ' + KJ + ' and that of NaCl is 790 ' + KJ + '. Explain the difference.</p>',
      answer: '<p>Mg<sup>2+</sup> and O<sup>2−</sup> have twice the charges of Na<sup>+</sup> and Cl<sup>−</sup>, and the Mg<sup>2+</sup> and O<sup>2−</sup> ions are smaller (smaller ionic radii), so they are closer together. Both make the electrostatic attraction between the ions much stronger, so more energy is needed to separate them.</p>',
      markscheme: [
        'Higher ionic charges in MgO (2+ and 2−, compared with 1+ and 1−).',
        'Smaller ionic radii / ions closer together in MgO, so stronger electrostatic attraction (more energy to separate the ions).'
      ],
      hints: ['Two factors decide the strength of the attraction between ions.'],
      solution: P('Say <em>ionic</em> radius, not atomic radius: markschemes have insisted on this. "Charge density" is also accepted.')
    },
    {
      id: 'r1-2-q049', level: 'ahl', tier: 'foundation', type: 'multi', marks: 2,
      syllabus: 'Reactivity 1.2.5',
      stem: '<p>Which enthalpy changes in the Born–Haber cycle for sodium oxide, ' + C('Na2O') + ', are <strong>exothermic</strong> (negative)? Select <strong>all</strong> that apply.</p>',
      options: [
        'Atomization of sodium',
        'First ionization energy of sodium',
        'First electron affinity of oxygen',
        'Second electron affinity of oxygen',
        'Lattice enthalpy of Na<sub>2</sub>O (booklet convention)',
        'Enthalpy of formation of Na<sub>2</sub>O'
      ],
      answer: [2, 5],
      misconception: {
        0: 'Turning a solid into a gas always needs energy.',
        1: 'Removing an electron from an atom always needs energy.',
        3: 'The second electron is added to a negative ion and is repelled: +753 ' + KJ + '.',
        4: 'In the booklet convention lattice enthalpy is the separation of the lattice, which is endothermic.'
      },
      hints: ['Only two steps release energy: one adds an electron to a neutral atom, and one makes the stable compound from its elements.'],
      solution: P('Exothermic: the first electron affinity of O (−141 ' + KJ + ') and the enthalpy of formation of Na<sub>2</sub>O. Every other step is endothermic.')
    },
    {
      id: 'r1-2-q050', level: 'ahl', tier: 'challenge', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 1.2.5',
      stem: '<p>Use these values (' + KJ + ') to determine the second electron affinity of oxygen: atomization of Ca +178 (given); ½ × O=O bond enthalpy +249; first and second ionization energies of Ca +590 and +1145 (second given); first electron affinity of O −141; lattice enthalpy of CaO +3401; enthalpy of formation of CaO(s) −635 (given).</p>',
      answer: 745, tolerance: { abs: 0.5 }, unit: 'kJ mol-1',
      hints: ['Write the cycle equation with the second electron affinity as <i>x</i>: −635 = 178 + 249 + 590 + 1145 − 141 + <i>x</i> − 3401.'],
      solution: M('−635 = 178 + 249 + 590 + 1145 + (−141) + <i>x</i> − 3401') +
        M('−635 = <i>x</i> − 1380') +
        M('<i>x</i> = <strong>+745 ' + KJ + '</strong>') +
        P('Positive, as expected: the electron is added to O<sup>−</sup>, which repels it. A typical textbook value is +753 ' + KJ + '; data from different sources do not close a cycle exactly.')
    },
    {
      id: 'r1-2-q051', level: 'ahl', tier: 'challenge', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 1.2.5',
      stem: '<p>Determine the lattice enthalpy of sodium oxide, ' + C('Na2O') + ', in ' + KJ + ', from these values (' + KJ + '): atomization of Na +107 (given); first ionization energy of Na +496; ½ × O=O bond enthalpy +249; first and second electron affinities of O −141 and +753; enthalpy of formation of Na<sub>2</sub>O(s) −414 (given).</p>',
      answer: 2481, tolerance: { abs: 0.5 }, unit: 'kJ mol-1',
      hints: ['Na<sub>2</sub>O contains two Na<sup>+</sup> ions, so the sodium steps are doubled.'],
      solution: M('Sum = 2(107) + 2(496) + 249 + (−141) + 753 = 214 + 992 + 249 − 141 + 753 = +2067 ' + KJ) +
        M(HL + ' = 2067 − (−414) = <strong>+2481 ' + KJ + '</strong>') +
        P('Forgetting to double the sodium steps gives +1878.')
    },
    {
      id: 'r1-2-q052', level: 'ahl', tier: 'challenge', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 1.2.5',
      stem: '<p>Use these values (' + KJ + ') to determine the first electron affinity of chlorine: atomization of Mg +148 (given); first and second ionization energies of Mg +738 and +1451 (second given); Cl–Cl bond enthalpy 242 (given); lattice enthalpy of MgCl<sub>2</sub> +2540; enthalpy of formation of MgCl<sub>2</sub>(s) −641 (given).</p>',
      answer: -340, tolerance: { abs: 0.5 }, unit: 'kJ mol-1',
      hints: ['MgCl<sub>2</sub>: two Cl atoms are made (2 × ½ × 242) and two electrons are added, so the electron affinity appears as 2<i>x</i>.', '−641 = 148 + 738 + 1451 + 242 + 2<i>x</i> − 2540.'],
      solution: M('−641 = 148 + 738 + 1451 + 2(121) + 2<i>x</i> − 2540') +
        M('−641 = 2<i>x</i> + 39') +
        M('2<i>x</i> = −680, so <i>x</i> = <strong>−340 ' + KJ + '</strong>') +
        P('Forgetting to halve gives −680. The booklet value is −349 ' + KJ + '; the difference comes from combining data from different sources.')
    },
    {
      id: 'r1-2-q053', level: 'ahl', tier: 'challenge', type: 'short', marks: 2,
      syllabus: 'Reactivity 1.2.5',
      stem: '<p>Forming Mg<sup>2+</sup>(g) and O<sup>2−</sup>(g) from the elements needs about +3200 ' + KJ + ', mostly for the second ionization energy of Mg and the second electron affinity of O. Use the Born–Haber cycle to explain why MgO still forms exothermically, and why "MgO" made of Mg<sup>+</sup> and O<sup>−</sup> ions does not exist.</p>',
      answer: '<p>The 2+ and 2− ions attract each other very strongly, so a very large amount of energy is released when the gaseous ions form the lattice (the reverse of the lattice enthalpy, −3791 kJ mol⁻¹). This is larger than the energy needed to make the ions, so ΔH<sub>f</sub> is negative. A lattice of Mg<sup>+</sup> and O<sup>−</sup> ions would save the second IE and second EA, but with only single charges its lattice enthalpy would be far smaller (roughly a quarter), so overall it would be much less stable than Mg<sup>2+</sup>O<sup>2−</sup>.</p>',
      markscheme: [
        'Energy released when the gaseous 2+ and 2− ions form the lattice (−ΔH<sub>latt</sub>, about 3800 kJ mol⁻¹) is greater than the energy needed to form the ions, so ΔH<sub>f</sub> is negative.',
        'With 1+ and 1− charges the lattice enthalpy would be much smaller (weaker attraction), which would not make up for it; so Mg<sup>2+</sup>O<sup>2−</sup> is the more stable compound.'
      ],
      hints: ['Compare the energy put in to make the ions with the energy given out when they come together.', 'How does the attraction between ions depend on their charges?'],
      solution: P('This links Reactivity 1.2.5 to Structure 2.1: lattice enthalpy depends strongly on ionic charge. You are not expected to calculate the lattice enthalpy of the hypothetical compound.')
    }
  ]);
})();
