/* ==========================================================================
   Question bank: Reactivity 2.1 — How much? The amount of chemical change
   49 original questions. All SL (Reactivity 2.1 has no Additional HL content).
   Schema and rules: docs/AUTHORING.md.
   Values: Ar to 2 d.p. (S1.chem.elements, data booklet), Vm = 22.7 dm3 mol-1 at STP,
   R = 8.31 J K-1 mol-1. Every numeric answer was recomputed in node with
   S1.chem.molarMass before it was written here.
   Load order on a page: chem.js, core.js, quiz.js, then this file.
   ========================================================================== */
(function () {
  'use strict';

  /* Small local helpers for HTML strings (no globals are added). */
  function M(line) { return '<div class="worked__math">' + line + '</div>'; }
  function P(text) { return '<p>' + text + '</p>'; }
  function C(f) { return '<span class="chem">' + f + '</span>'; }
  function U(u) { return '<span class="unit">' + u + '</span>'; }
  function E(a, b) { return a + ' × 10<sup>' + String(b).replace('-', '−') + '</sup>'; }
  function FR(a, b) { return '<span class="frac"><span>' + a + '</span><span>' + b + '</span></span>'; }
  var VM = '22.7 ' + U('dm3 mol-1');

  S1.questions.register('r2-1', [

    /* ====================================================================
       Reactivity 2.1.1 — balanced equations
       ==================================================================== */
    {
      id: 'r2-1-q001', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.1.1',
      stem: '<p>Ethane burns completely in oxygen:</p><p>' + C('__C2H6(g) + __O2(g) -> __CO2(g) + __H2O(l)') + '</p><p>What is the coefficient of ' + C('O2') + ' when the equation is balanced using the lowest whole numbers?</p>',
      options: ['3.5', '4', '7', '14'],
      answer: 2,
      misconception: {
        0: 'With one ' + C('C2H6') + ' you need 3.5 ' + C('O2') + ', but a fraction is not a whole number. Multiply every coefficient by 2.',
        1: 'Four ' + C('O2') + ' supply the 8 O atoms in 4 ' + C('CO2') + ' only. The 6 ' + C('H2O') + ' molecules also contain oxygen atoms.',
        3: 'This balances the atoms, but it is double the lowest whole-number ratio (4C2H6 + 14O2 …). Divide every coefficient by 2.'
      },
      hints: ['Balance C, then H, and leave oxygen until last.', 'One ' + C('C2H6') + ' gives 2 ' + C('CO2') + ' and 3 ' + C('H2O') + ': 7 O atoms. That is 3.5 ' + C('O2') + '. Now clear the fraction.'],
      solution: M(C('C2H6 + 3.5O2 -> 2CO2 + 3H2O')) + M('× 2: ' + C('2C2H6(g) + 7O2(g) -> 4CO2(g) + 6H2O(l)')) + P('Check: C 4 = 4, H 12 = 12, O 14 = 8 + 6. The coefficient of oxygen is <strong>7</strong>.')
    },
    {
      id: 'r2-1-q002', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.1.1',
      stem: '<p>A student is asked to balance ' + C('H2(g) + O2(g) -> H2O(l)') + ' and writes ' + C('H2(g) + O2(g) -> H2O2(l)') + '. Why is this wrong?</p>',
      options: [
        'Changing a subscript changes the substance: ' + C('H2O2') + ' is hydrogen peroxide, not water.',
        'The atoms are still not balanced.',
        'Oxygen should be written as O, not ' + C('O2') + '.',
        'The state symbol of the product should be (g).'
      ],
      answer: 0,
      misconception: {
        1: 'Count again: 2 H and 2 O on each side. The atoms do balance, which is why the trick is tempting. The problem is the product.',
        2: 'Oxygen gas is made of ' + C('O2') + ' molecules. The formula of a reactant must not be changed.',
        3: 'The state symbol is not the issue. Water at room temperature is a liquid.'
      },
      hints: ['Only coefficients may be changed when balancing.', 'What substance has the formula ' + C('H2O2') + '?'],
      solution: P('Subscripts are fixed by the identity of each substance. To balance, change coefficients: ' + C('2H2(g) + O2(g) -> 2H2O(l)') + '.')
    },
    {
      id: 'r2-1-q003', level: 'sl', tier: 'foundation', type: 'numeric', marks: 1,
      syllabus: 'Reactivity 2.1.1',
      stem: '<p>Aluminium burns in oxygen to form aluminium oxide:</p><p>' + C('__Al(s) + __O2(g) -> __Al2O3(s)') + '</p><p>Balance the equation using the lowest whole numbers. What is the <strong>sum</strong> of the coefficients?</p>',
      answer: 9, tolerance: { abs: 0.1 },
      hints: ['O<sub>2</sub> has 2 O atoms and Al<sub>2</sub>O<sub>3</sub> has 3. The lowest common multiple of 2 and 3 is 6.', 'You need 3 ' + C('O2') + ' and 2 ' + C('Al2O3') + '. Now balance Al.'],
      solution: M(C('4Al(s) + 3O2(g) -> 2Al2O3(s)')) + P('Check: Al 4 = 4, O 6 = 6. Sum = 4 + 3 + 2 = <strong>9</strong>.')
    },
    {
      id: 'r2-1-q004', level: 'sl', tier: 'foundation', type: 'order', marks: 1,
      syllabus: 'Reactivity 2.1.1',
      stem: '<p>Put these steps in order to deduce the balanced equation for the complete combustion of a hydrocarbon.</p>',
      options: [
        'Write the correct formulas of the hydrocarbon, oxygen, carbon dioxide and water.',
        'Balance the carbon atoms with a coefficient in front of ' + C('CO2') + '.',
        'Balance the hydrogen atoms with a coefficient in front of ' + C('H2O') + '.',
        'Balance the oxygen atoms with a coefficient in front of ' + C('O2') + ', using a fraction if necessary.',
        'Multiply every coefficient by 2 if there is a fraction, then recount every element and add state symbols.'
      ],
      hints: ['Formulas first, then elements that are in only one substance on each side.', 'Oxygen is on its own on the left, so it can be adjusted last without upsetting the others.'],
      solution: P('Formulas, carbon, hydrogen, oxygen, then clear fractions and check. Balancing the element that appears on its own last means one coefficient fixes it.')
    },
    {
      id: 'r2-1-q005', level: 'sl', tier: 'exam', type: 'multi', marks: 2,
      syllabus: 'Reactivity 2.1.1',
      stem: '<p>Which equations are balanced? Select <strong>all</strong> that apply.</p>',
      options: [
        C('Fe2O3 + 3CO -> 2Fe + 3CO2'),
        C('2KClO3 -> 2KCl + 3O2'),
        C('CaCO3 + HCl -> CaCl2 + H2O + CO2'),
        C('4NH3 + 5O2 -> 4NO + 6H2O'),
        C('Mg + HNO3 -> Mg(NO3)2 + H2')
      ],
      answer: [0, 1, 3],
      misconception: {
        2: 'Count Cl and H: 1 Cl and 1 H on the left, 2 Cl and 2 H on the right. It needs 2HCl.',
        4: 'There are 2 nitrate groups in ' + C('Mg(NO3)2') + ' and 2 H in ' + C('H2') + '. It needs 2HNO3.'
      },
      hints: ['Count each element on both sides. A subscript after a bracket multiplies everything inside it.'],
      solution: P('Balanced: ' + C('Fe2O3 + 3CO -> 2Fe + 3CO2') + ' (Fe 2, C 3, O 6), ' + C('2KClO3 -> 2KCl + 3O2') + ' (K 2, Cl 2, O 6) and ' + C('4NH3 + 5O2 -> 4NO + 6H2O') + ' (N 4, H 12, O 10).') +
        P('Not balanced: the calcium carbonate equation needs 2HCl, and the magnesium equation needs 2HNO3.')
    },
    {
      id: 'r2-1-q006', level: 'sl', tier: 'exam', type: 'short', marks: 2,
      syllabus: 'Reactivity 2.1.1',
      stem: '<p>Solid sodium hydrogencarbonate, ' + C('NaHCO3') + ', reacts with dilute sulfuric acid to form sodium sulfate solution, water and carbon dioxide.</p><p>Deduce the balanced equation for this reaction, including state symbols.</p>',
      answer: '<p>' + C('2NaHCO3(s) + H2SO4(aq) -> Na2SO4(aq) + 2H2O(l) + 2CO2(g)') + '</p>',
      markscheme: [
        'Correct formulas of all reactants and products, correctly balanced.',
        'Correct state symbols: (s), (aq), (aq), (l), (g).'
      ],
      hints: [C('Na2SO4') + ' contains 2 Na, so you need 2 ' + C('NaHCO3') + '.', 'Then count C, H and O. Each NaHCO<sub>3</sub> gives one CO<sub>2</sub>.'],
      solution: P('Balance Na first (2 ' + C('NaHCO3') + '), then C (2 ' + C('CO2') + '), then H: 2 + 2 = 4 H on the left, so 2 ' + C('H2O') + '. O: 6 + 4 = 10 on the left; 4 + 2 + 4 = 10 on the right.') +
        M(C('2NaHCO3(s) + H2SO4(aq) -> Na2SO4(aq) + 2H2O(l) + 2CO2(g)'))
    },
    {
      id: 'r2-1-q007', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.1.1',
      stem: '<p>Which equation correctly represents the reaction of magnesium with dilute hydrochloric acid?</p>',
      options: [
        C('Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)'),
        C('Mg(s) + HCl(aq) -> MgCl(aq) + H(g)'),
        C('Mg(s) + 2HCl(aq) -> MgCl2(aq) + 2H(g)'),
        C('Mg(s) + HCl(aq) -> MgCl2(aq) + H2(g)')
      ],
      answer: 0,
      misconception: {
        1: 'Magnesium forms Mg<sup>2+</sup>, so its chloride is ' + C('MgCl2') + '. Hydrogen gas is made of ' + C('H2') + ' molecules, not single atoms.',
        2: 'The atoms balance, but hydrogen gas is diatomic: write ' + C('H2(g)') + ', not 2H(g).',
        3: 'The formulas are right, but there is 1 Cl on the left and 2 on the right. It needs 2HCl.'
      },
      hints: ['Magnesium ions are Mg<sup>2+</sup> and chloride ions are Cl<sup>−</sup>.', 'Hydrogen gas is diatomic.'],
      solution: P('Magnesium chloride is ' + C('MgCl2') + ' and hydrogen gas is ' + C('H2') + '. Two HCl provide the 2 Cl and 2 H: ' + C('Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)') + '.')
    },
    {
      id: 'r2-1-q008', level: 'sl', tier: 'challenge', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 2.1.1',
      stem: '<p>Pentan-1-ol, ' + C('C5H11OH') + ', burns completely in oxygen to form carbon dioxide and water.</p><p>Balance the equation using the lowest whole numbers. What is the coefficient of ' + C('O2') + '?</p>',
      answer: 15, tolerance: { abs: 0.1 },
      hints: ['Count all the H atoms: 11 + 1 = 12, so 6 ' + C('H2O') + ' per molecule of alcohol.', 'The alcohol already contains one O atom. O needed from O<sub>2</sub> per alcohol molecule = 10 + 6 − 1 = 15 atoms.'],
      solution: M(C('C5H11OH + 7.5O2 -> 5CO2 + 6H2O')) + M(C('2C5H11OH(l) + 15O2(g) -> 10CO2(g) + 12H2O(l)')) +
        P('Check O: 2 + 30 = 32 on the left; 20 + 12 = 32 on the right. The coefficient is <strong>15</strong>. The common slip is to forget the O atom already in the alcohol, which gives 8 (one molecule) or 16.')
    },

    /* ====================================================================
       Reactivity 2.1.2 — reacting masses
       ==================================================================== */
    {
      id: 'r2-1-q009', level: 'sl', tier: 'foundation', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 2.1.2',
      stem: '<p>Magnesium burns in oxygen: ' + C('2Mg(s) + O2(g) -> 2MgO(s)') + '.</p><p>Calculate the mass, in g, of magnesium oxide formed from 6.00 g of magnesium.</p>',
      answer: 9.949, tolerance: '1%', sigfigs: 3, unit: 'g',
      hints: ['Find <i>n</i>(Mg) with <i>M</i> = 24.31 g mol<sup>−1</sup>.', 'Mg : MgO = 2 : 2 = 1 : 1. <i>M</i>(MgO) = 40.31 g mol<sup>−1</sup>.'],
      solution: M('<i>n</i>(Mg) = 6.00 ÷ 24.31 = 0.24681 mol') + M('<i>n</i>(MgO) = 0.24681 × ' + FR(2, 2) + ' = 0.24681 mol') +
        M('<i>m</i>(MgO) = 0.24681 × 40.31 = 9.949 g = <strong>9.95 g</strong>')
    },
    {
      id: 'r2-1-q010', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.1.2',
      stem: '<p>' + C('2Al(s) + 3Cl2(g) -> 2AlCl3(s)') + '</p><p>What amount of chlorine, in mol, reacts exactly with 0.40 mol of aluminium?</p>',
      options: ['0.27 mol', '0.40 mol', '0.60 mol', '1.2 mol'],
      answer: 2,
      misconception: {
        0: 'The ratio is upside down: 0.40 × 2/3. Put the coefficient of the substance you want on top: 0.40 × 3/2.',
        1: 'You assumed a 1 : 1 ratio. The coefficients say 2 Al react with 3 Cl<sub>2</sub>.',
        3: 'You multiplied by 3 but did not divide by the 2 in front of Al.'
      },
      hints: ['<i>n</i>(wanted) = <i>n</i>(given) × coefficient of wanted ÷ coefficient of given.'],
      solution: M('<i>n</i>(Cl<sub>2</sub>) = 0.40 mol × ' + FR(3, 2) + ' = <strong>0.60 mol</strong>')
    },
    {
      id: 'r2-1-q011', level: 'sl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 2.1.2',
      stem: '<p>Calcium oxide is made by heating calcium carbonate: ' + C('CaCO3(s) -> CaO(s) + CO2(g)') + '.</p><p>Calculate the mass of calcium carbonate that must be decomposed completely to make 2.50 g of calcium oxide.</p>',
      answer: 4.4619, tolerance: '1%', sigfigs: 3, unit: 'g',
      hints: ['Start from the substance you know: <i>n</i>(CaO) = 2.50 ÷ 56.08.', 'The ratio is 1 : 1. Multiply by <i>M</i>(CaCO<sub>3</sub>) = 100.09 g mol<sup>−1</sup>.'],
      solution: M('<i>n</i>(CaO) = 2.50 ÷ 56.08 = 0.044579 mol = <i>n</i>(CaCO<sub>3</sub>)') + M('<i>m</i>(CaCO<sub>3</sub>) = 0.044579 × 100.09 = 4.462 g = <strong>4.46 g</strong>')
    },
    {
      id: 'r2-1-q012', level: 'sl', tier: 'exam', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 2.1.2',
      stem: '<p>Iron is extracted from iron(III) oxide: ' + C('Fe2O3(s) + 3CO(g) -> 2Fe(l) + 3CO2(g)') + '.</p><p>Calculate the maximum mass of iron, in g, that can be made from 25.0 g of iron(III) oxide.</p>',
      answer: 17.486, tolerance: '1%', sigfigs: 3, unit: 'g',
      hints: ['<i>M</i>(Fe<sub>2</sub>O<sub>3</sub>) = 2(55.85) + 3(16.00) = 159.70 g mol<sup>−1</sup>.', 'Each Fe<sub>2</sub>O<sub>3</sub> gives 2 Fe.'],
      solution: M('<i>n</i>(Fe<sub>2</sub>O<sub>3</sub>) = 25.0 ÷ 159.70 = 0.15654 mol') + M('<i>n</i>(Fe) = 2 × 0.15654 = 0.31309 mol') +
        M('<i>m</i>(Fe) = 0.31309 × 55.85 = 17.486 g = <strong>17.5 g</strong>') +
        P('M1 amount of Fe<sub>2</sub>O<sub>3</sub>, M2 ratio applied, M3 mass. Forgetting the 2 gives 8.74 g.')
    },

    /* ---------- gas volumes ---------- */
    {
      id: 'r2-1-q013', level: 'sl', tier: 'foundation', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 2.1.2',
      stem: '<p>5.00 g of calcium carbonate reacts with excess hydrochloric acid:</p><p>' + C('CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)') + '</p><p>Calculate the volume of carbon dioxide formed, in dm<sup>3</sup> at STP.</p>',
      answer: 1.13398, tolerance: '1%', sigfigs: 3, unit: 'dm3',
      hints: ['<i>n</i>(CaCO<sub>3</sub>) = 5.00 ÷ 100.09. The ratio CaCO<sub>3</sub> : CO<sub>2</sub> is 1 : 1.', 'At STP, <i>V</i> = <i>n</i> × 22.7 dm<sup>3</sup> mol<sup>−1</sup>.'],
      solution: M('<i>n</i>(CO<sub>2</sub>) = <i>n</i>(CaCO<sub>3</sub>) = 5.00 ÷ 100.09 = 0.049955 mol') + M('<i>V</i> = 0.049955 × 22.7 = 1.134 dm<sup>3</sup> = <strong>1.13 dm<sup>3</sup></strong>')
    },
    {
      id: 'r2-1-q014', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.1.2',
      stem: '<p>' + C('C3H8(g) + 5O2(g) -> 3CO2(g) + 4H2O(l)') + '</p><p>What volume of oxygen, at STP, is needed to burn 0.100 mol of propane completely?</p>',
      options: ['0.454 ' + U('dm3'), '2.27 ' + U('dm3'), '11.2 ' + U('dm3'), '11.4 ' + U('dm3')],
      answer: 3,
      misconception: {
        0: 'You divided by 5 instead of multiplying: 0.100 ÷ 5 = 0.0200 mol. Each propane needs 5 oxygen molecules, so you need more oxygen, not less.',
        1: 'This is the volume of 0.100 mol of gas. The equation needs 5 mol of O<sub>2</sub> for every mol of propane.',
        2: 'You used 22.4 dm<sup>3</sup> mol<sup>−1</sup>. The data booklet value at STP (100 kPa) is 22.7.'
      },
      hints: ['<i>n</i>(O<sub>2</sub>) = 5 × 0.100 mol.', 'Multiply by the molar volume from the data booklet.'],
      solution: M('<i>n</i>(O<sub>2</sub>) = 0.100 × 5 = 0.500 mol') + M('<i>V</i> = 0.500 × 22.7 = 11.35 dm<sup>3</sup> ≈ <strong>11.4 dm<sup>3</sup></strong>')
    },
    {
      id: 'r2-1-q015', level: 'sl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 2.1.2',
      stem: '<p>Hydrogen is made by adding zinc to excess dilute hydrochloric acid:</p><p>' + C('Zn(s) + 2HCl(aq) -> ZnCl2(aq) + H2(g)') + '</p><p>Calculate the mass of zinc, in g, needed to make 150 cm<sup>3</sup> of hydrogen measured at STP.</p>',
      answer: 0.43203, tolerance: '1%', sigfigs: 3, unit: 'g',
      hints: ['Convert 150 cm<sup>3</sup> to dm<sup>3</sup> before dividing by 22.7.', 'Zn : H<sub>2</sub> = 1 : 1, and <i>A</i><sub>r</sub>(Zn) = 65.38.'],
      solution: M('<i>n</i>(H<sub>2</sub>) = 0.150 dm<sup>3</sup> ÷ 22.7 dm<sup>3</sup> mol<sup>−1</sup> = 6.6079 × 10<sup>−3</sup> mol = <i>n</i>(Zn)') +
        M('<i>m</i>(Zn) = 6.6079 × 10<sup>−3</sup> × 65.38 = 0.432 g') + P('<strong>0.432 g</strong>. Using 150 instead of 0.150 gives an answer 1000 times too big.')
    },
    {
      id: 'r2-1-q016', level: 'sl', tier: 'foundation', type: 'numeric', marks: 1,
      syllabus: 'Reactivity 2.1.2',
      stem: '<p>' + C('2C2H6(g) + 7O2(g) -> 4CO2(g) + 6H2O(l)') + '</p><p>What volume of oxygen, in cm<sup>3</sup>, reacts with 20.0 cm<sup>3</sup> of ethane? Both volumes are measured at the same temperature and pressure.</p>',
      answer: 70.0, tolerance: '1%', sigfigs: 3, unit: 'cm3',
      hints: ['Avogadro’s law: for gases at the same T and p, the volume ratio equals the mole ratio.', 'C<sub>2</sub>H<sub>6</sub> : O<sub>2</sub> = 2 : 7.'],
      solution: M('<i>V</i>(O<sub>2</sub>) = 20.0 cm<sup>3</sup> × ' + FR(7, 2) + ' = <strong>70.0 cm<sup>3</sup></strong>') + P('No conversion to moles is needed, and the volume unit can stay as cm<sup>3</sup>.')
    },

    /* ---------- solutions and titrations ---------- */
    {
      id: 'r2-1-q017', level: 'sl', tier: 'foundation', type: 'numeric', marks: 1,
      syllabus: 'Reactivity 2.1.2',
      stem: '<p>25.0 cm<sup>3</sup> of 0.100 mol dm<sup>−3</sup> sodium hydroxide is exactly neutralized by sulfuric acid:</p><p>' + C('H2SO4(aq) + 2NaOH(aq) -> Na2SO4(aq) + 2H2O(l)') + '</p><p>Calculate the amount, in mol, of sulfuric acid that reacted.</p>',
      answer: 1.25e-3, tolerance: '1%', sigfigs: 3, unit: 'mol',
      hints: ['<i>n</i>(NaOH) = <i>C</i> × <i>V</i>, with <i>V</i> in dm<sup>3</sup>.', 'H<sub>2</sub>SO<sub>4</sub> : NaOH = 1 : 2, so halve it.'],
      solution: M('<i>n</i>(NaOH) = 0.100 × 0.0250 = 2.50 × 10<sup>−3</sup> mol') + M('<i>n</i>(H<sub>2</sub>SO<sub>4</sub>) = 2.50 × 10<sup>−3</sup> × ' + FR(1, 2) + ' = <strong>1.25 × 10<sup>−3</sup> mol</strong>')
    },
    {
      id: 'r2-1-q018', level: 'sl', tier: 'exam', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 2.1.2',
      stem: '<p>25.00 cm<sup>3</sup> of sodium hydroxide solution was titrated with 0.0500 mol dm<sup>−3</sup> sulfuric acid. The mean of the concordant titres was 21.60 cm<sup>3</sup>.</p><p>' + C('H2SO4(aq) + 2NaOH(aq) -> Na2SO4(aq) + 2H2O(l)') + '</p><p>Calculate the concentration of the sodium hydroxide, in mol dm<sup>−3</sup>.</p>',
      answer: 0.0864, tolerance: '1%', sigfigs: 3, unit: 'mol dm-3',
      hints: ['Start with the solution for which you know both <i>C</i> and <i>V</i>: the acid.', 'NaOH : H<sub>2</sub>SO<sub>4</sub> = 2 : 1. Then divide by 0.02500 dm<sup>3</sup>.'],
      solution: M('<i>n</i>(H<sub>2</sub>SO<sub>4</sub>) = 0.0500 × 0.02160 = 1.080 × 10<sup>−3</sup> mol') +
        M('<i>n</i>(NaOH) = 2 × 1.080 × 10<sup>−3</sup> = 2.160 × 10<sup>−3</sup> mol') +
        M('<i>C</i>(NaOH) = 2.160 × 10<sup>−3</sup> ÷ 0.02500 = <strong>0.0864 mol dm<sup>−3</sup></strong>') +
        P('Using a 1 : 1 ratio gives 0.0432 mol dm<sup>−3</sup>, half the true value.')
    },
    {
      id: 'r2-1-q019', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.1.2',
      stem: '<p>What volume of 0.200 mol dm<sup>−3</sup> sodium hydroxide exactly neutralizes 20.0 cm<sup>3</sup> of 0.150 mol dm<sup>−3</sup> sulfuric acid?</p><p>' + C('H2SO4(aq) + 2NaOH(aq) -> Na2SO4(aq) + 2H2O(l)') + '</p>',
      options: ['7.50 ' + U('cm3'), '15.0 ' + U('cm3'), '30.0 ' + U('cm3'), '0.0300 ' + U('cm3')],
      answer: 2,
      misconception: {
        0: 'The ratio is inverted: you halved the amount of acid. Two NaOH are needed for every H<sub>2</sub>SO<sub>4</sub>, so double it.',
        1: 'This assumes a 1 : 1 ratio. Sulfuric acid is diprotic and reacts with 2 NaOH.',
        3: '0.0300 is the volume in dm<sup>3</sup>. Convert to cm<sup>3</sup> by multiplying by 1000.'
      },
      hints: ['<i>n</i>(H<sub>2</sub>SO<sub>4</sub>) = 0.150 × 0.0200. Then use the 1 : 2 ratio.', '<i>V</i> = <i>n</i> ÷ <i>C</i> gives dm<sup>3</sup>.'],
      solution: M('<i>n</i>(H<sub>2</sub>SO<sub>4</sub>) = 0.150 × 0.0200 = 3.00 × 10<sup>−3</sup> mol') + M('<i>n</i>(NaOH) = 6.00 × 10<sup>−3</sup> mol') +
        M('<i>V</i> = 6.00 × 10<sup>−3</sup> ÷ 0.200 = 0.0300 dm<sup>3</sup> = <strong>30.0 cm<sup>3</sup></strong>')
    },
    {
      id: 'r2-1-q020', level: 'sl', tier: 'challenge', type: 'numeric', marks: 4,
      syllabus: 'Reactivity 2.1.2',
      stem: '<p>A 25.00 cm<sup>3</sup> portion of sodium carbonate solution is titrated with 0.105 mol dm<sup>−3</sup> hydrochloric acid:</p><p>' + C('Na2CO3(aq) + 2HCl(aq) -> 2NaCl(aq) + H2O(l) + CO2(g)') + '</p>' +
        '<div class="table-scroll"><table class="data"><caption>Titres</caption><thead><tr><th scope="col">Run</th><th scope="col" class="num">Rough</th><th scope="col" class="num">1</th><th scope="col" class="num">2</th><th scope="col" class="num">3</th></tr></thead>' +
        '<tbody><tr><th scope="row">Titre / cm<sup>3</sup></th><td class="num">23.10</td><td class="num">22.45</td><td class="num">22.70</td><td class="num">22.50</td></tr></tbody></table></div>' +
        '<p>Using only the concordant titres, calculate the concentration of the sodium carbonate solution, in mol dm<sup>−3</sup>.</p>',
      answer: 0.0471975, tolerance: '1%', sigfigs: 3, unit: 'mol dm-3',
      hints: ['Concordant titres agree within 0.10 cm<sup>3</sup>. Which two are they? The rough titre is never used.', 'Mean titre = (22.45 + 22.50) ÷ 2. Then n(HCl), the 1 : 2 ratio, and divide by 0.02500 dm<sup>3</sup>.'],
      solution: M('mean titre = (22.45 + 22.50) ÷ 2 = 22.475 cm<sup>3</sup>') +
        M('<i>n</i>(HCl) = 0.105 × 0.022475 = 2.3599 × 10<sup>−3</sup> mol') +
        M('<i>n</i>(Na<sub>2</sub>CO<sub>3</sub>) = 2.3599 × 10<sup>−3</sup> ÷ 2 = 1.1799 × 10<sup>−3</sup> mol') +
        M('<i>C</i> = 1.1799 × 10<sup>−3</sup> ÷ 0.02500 = <strong>0.0472 mol dm<sup>−3</sup></strong>') +
        P('Averaging runs 1 to 3 gives 0.0474 mol dm<sup>−3</sup>; including the rough titre as well makes it worse.')
    },
    {
      id: 'r2-1-q021', level: 'sl', tier: 'exam', type: 'multi', marks: 2,
      syllabus: 'Reactivity 2.1.2',
      stem: '<p>0.0200 mol of magnesium reacts completely with excess hydrochloric acid:</p><p>' + C('Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)') + '</p><p>Which statements are correct? Select <strong>all</strong> that apply.</p>',
      options: [
        '0.0400 mol of HCl reacts.',
        '0.0200 mol of HCl reacts.',
        'The volume of hydrogen formed is 0.454 dm<sup>3</sup> at STP.',
        'The mass of magnesium chloride formed is 1.90 g.',
        'The volume of hydrogen formed is 0.227 dm<sup>3</sup> at STP.'
      ],
      answer: [0, 2, 3],
      misconception: {
        1: 'This assumes 1 : 1. The equation needs 2 HCl for each Mg.',
        4: 'Mg : H<sub>2</sub> is 1 : 1, so 0.0200 mol of H<sub>2</sub> forms, not 0.0100 mol.'
      },
      hints: ['Use the coefficients: Mg : HCl : MgCl<sub>2</sub> : H<sub>2</sub> = 1 : 2 : 1 : 1.', '<i>M</i>(MgCl<sub>2</sub>) = 24.31 + 2(35.45) = 95.21 g mol<sup>−1</sup>.'],
      solution: M('<i>n</i>(HCl) = 2 × 0.0200 = 0.0400 mol') + M('<i>V</i>(H<sub>2</sub>) = 0.0200 × 22.7 = 0.454 dm<sup>3</sup>') + M('<i>m</i>(MgCl<sub>2</sub>) = 0.0200 × 95.21 = 1.90 g')
    },
    {
      id: 'r2-1-q022', level: 'sl', tier: 'exam', type: 'order', marks: 2,
      syllabus: 'Reactivity 2.1.2',
      stem: '<p>A titration is used to find the concentration of an acid. Put the steps of the calculation in order.</p>',
      options: [
        'Choose the concordant titres and calculate their mean.',
        'Convert the mean titre from cm<sup>3</sup> to dm<sup>3</sup>.',
        'Calculate the amount of the solution of known concentration with <i>n</i> = <i>CV</i>.',
        'Use the mole ratio in the balanced equation to find the amount of acid.',
        'Divide the amount of acid by the volume of acid used, in dm<sup>3</sup>.'
      ],
      hints: ['You cannot use <i>n</i> = <i>CV</i> until you have a single volume in dm<sup>3</sup>.', 'The mole ratio always comes between “amount of what you know” and “amount of what you want”.'],
      solution: P('Mean titre → dm<sup>3</sup> → moles of the known solution → mole ratio → concentration of the unknown. It is the three-step spine with a unit conversion at the start.')
    },

    /* ====================================================================
       Reactivity 2.1.3 — limiting and excess reactants
       ==================================================================== */
    {
      id: 'r2-1-q023', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.1.3',
      stem: '<p>Which statement describes the <strong>limiting reactant</strong>?</p>',
      options: [
        'The reactant that is completely used up first, so it fixes the maximum amount of product.',
        'The reactant with the smallest mass at the start.',
        'The reactant with the smallest number of moles at the start.',
        'The reactant that is left over when the reaction stops.'
      ],
      answer: 0,
      misconception: {
        1: 'Mass does not decide it. 2 g of hydrogen is more than 16 g of oxygen in moles, and in some reactions it is in excess.',
        2: 'The number of moles must be compared using the coefficients. A reactant with fewer moles can still be in excess if the equation needs less of it.',
        3: 'That is the excess reactant.'
      },
      hints: ['When the limiting reactant runs out, the reaction stops.'],
      solution: P('The limiting reactant is used up first. The amount of product is calculated from it: it determines the theoretical yield.')
    },
    {
      id: 'r2-1-q024', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.1.3',
      stem: '<p>3.0 mol of hydrogen is mixed with 2.0 mol of oxygen and ignited: ' + C('2H2(g) + O2(g) -> 2H2O(l)') + '.</p><p>Which is the limiting reactant, and why?</p>',
      options: [
        C('H2') + ', because 3.0 ÷ 2 = 1.5 is smaller than 2.0 ÷ 1 = 2.0.',
        C('O2') + ', because there are fewer moles of oxygen.',
        C('H2') + ', because there are more moles of hydrogen, so it reacts faster.',
        C('O2') + ', because oxygen has the larger molar mass.'
      ],
      answer: 0,
      misconception: {
        1: 'Comparing moles without the coefficients is the classic error. Each O<sub>2</sub> needs two H<sub>2</sub>, so 2.0 mol of O<sub>2</sub> would need 4.0 mol of H<sub>2</sub>.',
        2: 'The answer is right but the reason is wrong. The limiting reactant is about amounts and the mole ratio, not about speed.',
        3: 'Molar mass does not decide which reactant runs out. Compare amounts in moles divided by the coefficients.'
      },
      hints: ['Divide each amount by its coefficient.'],
      solution: M('H<sub>2</sub>: 3.0 ÷ 2 = 1.5; O<sub>2</sub>: 2.0 ÷ 1 = 2.0') + P('1.5 is smaller, so <strong>H<sub>2</sub> is limiting</strong>. 1.5 mol of O<sub>2</sub> reacts and 0.5 mol is left over.')
    },
    {
      id: 'r2-1-q025', level: 'sl', tier: 'foundation', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 2.1.3',
      stem: '<p>2.00 mol of nitrogen and 4.50 mol of hydrogen react: ' + C('N2(g) + 3H2(g) -> 2NH3(g)') + '. Assume the reaction goes to completion.</p><p>Calculate the theoretical yield of ammonia, in mol.</p>',
      answer: 3.00, tolerance: '1%', sigfigs: 3, unit: 'mol',
      hints: ['N<sub>2</sub>: 2.00 ÷ 1; H<sub>2</sub>: 4.50 ÷ 3. Which is smaller?', 'Calculate the ammonia from the limiting reactant, H<sub>2</sub>.'],
      solution: M('N<sub>2</sub>: 2.00 ÷ 1 = 2.00; H<sub>2</sub>: 4.50 ÷ 3 = 1.50, so H<sub>2</sub> is limiting') + M('<i>n</i>(NH<sub>3</sub>) = 4.50 × ' + FR(2, 3) + ' = <strong>3.00 mol</strong>') +
        P('Working from nitrogen would give 4.00 mol, which is impossible because there is not enough hydrogen.')
    },
    {
      id: 'r2-1-q026', level: 'sl', tier: 'exam', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 2.1.3',
      stem: '<p>5.00 g of aluminium is heated with 15.0 g of chlorine: ' + C('2Al(s) + 3Cl2(g) -> 2AlCl3(s)') + '.</p><p>Calculate the maximum mass of aluminium chloride that can form, in g.</p>',
      answer: 18.805, tolerance: '1%', sigfigs: 3, unit: 'g',
      hints: ['<i>n</i>(Al) = 5.00 ÷ 26.98; <i>n</i>(Cl<sub>2</sub>) = 15.0 ÷ 70.90. Divide each by its coefficient.', 'Cl<sub>2</sub> is limiting. AlCl<sub>3</sub> : Cl<sub>2</sub> = 2 : 3; <i>M</i>(AlCl<sub>3</sub>) = 133.33 g mol<sup>−1</sup>.'],
      solution: M('<i>n</i>(Al) = 0.18532 mol; ÷ 2 = 0.092661') + M('<i>n</i>(Cl<sub>2</sub>) = 0.21157 mol; ÷ 3 = 0.070522') +
        P('Cl<sub>2</sub> is limiting (the smaller value), even though its mass is larger.') +
        M('<i>n</i>(AlCl<sub>3</sub>) = 0.21157 × ' + FR(2, 3) + ' = 0.14104 mol') + M('<i>m</i> = 0.14104 × 133.33 = <strong>18.8 g</strong>')
    },
    {
      id: 'r2-1-q027', level: 'sl', tier: 'exam', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 2.1.3',
      stem: '<p>4.00 g of magnesium ribbon is added to 75.0 cm<sup>3</sup> of 2.00 mol dm<sup>−3</sup> hydrochloric acid:</p><p>' + C('Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)') + '</p><p>Calculate the mass of the excess reactant left when the reaction stops, in g.</p>',
      answer: 2.17675, tolerance: '1%', sigfigs: 3, unit: 'g',
      hints: ['<i>n</i>(Mg) = 4.00 ÷ 24.31 and <i>n</i>(HCl) = 2.00 × 0.0750. Which is limiting?', 'HCl is limiting. Mg reacting = 0.150 ÷ 2 mol. Subtract its mass from 4.00 g.'],
      solution: M('<i>n</i>(Mg) = 0.16454 mol (÷ 1 = 0.16454); <i>n</i>(HCl) = 0.150 mol (÷ 2 = 0.0750)') + P('HCl is limiting; Mg is in excess.') +
        M('<i>n</i>(Mg reacting) = 0.0750 mol; <i>m</i> = 0.0750 × 24.31 = 1.823 g') + M('<i>m</i>(Mg left) = 4.00 − 1.823 = <strong>2.18 g</strong>')
    },
    {
      id: 'r2-1-q028', level: 'sl', tier: 'exam', type: 'short', marks: 3,
      syllabus: 'Reactivity 2.1.3',
      stem: '<p>10.0 g of calcium carbonate is added to 45.0 cm<sup>3</sup> of 2.00 mol dm<sup>−3</sup> hydrochloric acid:</p><p>' + C('CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)') + '</p><p>Determine the limiting reactant and calculate the volume of carbon dioxide produced at STP. Show your working.</p>',
      answer: '<p><i>n</i>(CaCO<sub>3</sub>) = 10.0 ÷ 100.09 = 0.0999 mol; <i>n</i>(HCl) = 2.00 × 0.0450 = 0.0900 mol.</p><p>CaCO<sub>3</sub>: 0.0999 ÷ 1 = 0.0999; HCl: 0.0900 ÷ 2 = 0.0450. HCl is limiting.</p><p><i>n</i>(CO<sub>2</sub>) = 0.0450 mol; <i>V</i> = 0.0450 × 22.7 = 1.02 dm<sup>3</sup>.</p>',
      markscheme: [
        'M1: both amounts: n(CaCO3) = 0.0999 mol AND n(HCl) = 0.0900 mol.',
        'M2: HCl is limiting, with a comparison that uses the 1 : 2 ratio (0.0450 < 0.0999, or 0.0999 mol CaCO3 would need 0.200 mol HCl). Naming HCl without the comparison scores zero for this mark.',
        'M3: V(CO2) = 0.0450 × 22.7 = 1.02 dm3 (accept 1.0 dm3; ECF from M2).'
      ],
      hints: ['There are fewer moles of HCl, but that alone is not a justification. Use the coefficients.', 'The CO<sub>2</sub> comes from the limiting reactant: CO<sub>2</sub> : HCl = 1 : 2.'],
      solution: P('Working from CaCO<sub>3</sub> (the excess reactant) would give 2.27 dm<sup>3</sup>, which is impossible because the acid runs out first.')
    },
    {
      id: 'r2-1-q029', level: 'sl', tier: 'exam', type: 'multi', marks: 2,
      syllabus: 'Reactivity 2.1.3',
      stem: '<p>1.0 mol of nitrogen and 6.0 mol of hydrogen react completely: ' + C('N2(g) + 3H2(g) -> 2NH3(g)') + '.</p><p>Which statements are correct? Select <strong>all</strong> that apply.</p>',
      options: [
        'Nitrogen is the limiting reactant.',
        '3.0 mol of hydrogen is left over.',
        '2.0 mol of ammonia forms.',
        'Hydrogen is limiting, because 6.0 ÷ 3 is larger than 1.0 ÷ 1.',
        'Nitrogen is limiting because the limiting reactant always has the fewer moles.'
      ],
      answer: [0, 1, 2],
      misconception: {
        3: 'The <em>smaller</em> value of amount ÷ coefficient marks the limiting reactant. 1.0 is smaller than 2.0, so nitrogen is limiting.',
        4: 'Nitrogen is limiting here, but the general rule is false. You must compare amount ÷ coefficient.'
      },
      hints: ['N<sub>2</sub>: 1.0 ÷ 1 = 1.0; H<sub>2</sub>: 6.0 ÷ 3 = 2.0.'],
      solution: M('N<sub>2</sub> is limiting; H<sub>2</sub> reacting = 3 × 1.0 = 3.0 mol, so 3.0 mol is left') + M('<i>n</i>(NH<sub>3</sub>) = 2 × 1.0 = 2.0 mol')
    },
    {
      id: 'r2-1-q030', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.1.3',
      stem: '<p>Which statement about the <strong>theoretical yield</strong> of a reaction is correct?</p>',
      options: [
        'It is calculated from the amount of the limiting reactant using the balanced equation.',
        'It is the mass of product weighed at the end of the experiment.',
        'It is calculated from the amount of the reactant that is in excess.',
        'It is the total mass of all the reactants.'
      ],
      answer: 0,
      misconception: {
        1: 'That is the experimental (actual) yield.',
        2: 'The excess reactant is not all used, so it cannot set the maximum amount of product.',
        3: 'The total mass of reactants equals the total mass of <em>all</em> products, not the yield of one product.'
      },
      hints: ['Theoretical means calculated, not measured.'],
      solution: P('The theoretical yield is the maximum amount of product, calculated from the limiting reactant with the mole ratio, assuming complete reaction and no losses. The experimental yield is what is actually obtained.')
    },
    {
      id: 'r2-1-q031', level: 'sl', tier: 'challenge', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 2.1.3',
      stem: '<p>25.0 cm<sup>3</sup> of methane is mixed with 40.0 cm<sup>3</sup> of oxygen and ignited:</p><p>' + C('CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)') + '</p><p>The mixture is cooled back to the original temperature and pressure, where water is a liquid. Calculate the total volume of gas remaining, in cm<sup>3</sup>.</p>',
      answer: 25.0, tolerance: '1%', sigfigs: 3, unit: 'cm3',
      hints: ['Volume ratio = mole ratio. CH<sub>4</sub>: 25.0 ÷ 1; O<sub>2</sub>: 40.0 ÷ 2. Which is limiting?', 'O<sub>2</sub> is limiting. Find the methane left over and the CO<sub>2</sub> formed. The water is liquid.'],
      solution: M('CH<sub>4</sub>: 25.0 ÷ 1 = 25.0; O<sub>2</sub>: 40.0 ÷ 2 = 20.0 → O<sub>2</sub> is limiting') +
        M('CH<sub>4</sub> reacting = 20.0 cm<sup>3</sup>; CH<sub>4</sub> left = 5.0 cm<sup>3</sup>') + M('CO<sub>2</sub> formed = 20.0 cm<sup>3</sup>') +
        M('total gas = 5.0 + 20.0 = <strong>25.0 cm<sup>3</sup></strong>') +
        P('A common wrong answer assumes oxygen is in excess because there is more of it.')
    },
    {
      id: 'r2-1-q032', level: 'sl', tier: 'challenge', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 2.1.3',
      stem: '<p>50.0 cm<sup>3</sup> of 0.200 mol dm<sup>−3</sup> barium chloride is mixed with 40.0 cm<sup>3</sup> of 0.300 mol dm<sup>−3</sup> sodium sulfate. Barium sulfate precipitates:</p><p>' + C('BaCl2(aq) + Na2SO4(aq) -> BaSO4(s) + 2NaCl(aq)') + '</p><p>Calculate the maximum mass of barium sulfate, in g.</p>',
      answer: 2.334, tolerance: '1%', sigfigs: 3, unit: 'g',
      hints: ['<i>n</i>(BaCl<sub>2</sub>) = 0.200 × 0.0500; <i>n</i>(Na<sub>2</sub>SO<sub>4</sub>) = 0.300 × 0.0400.', 'The ratio is 1 : 1, so the smaller amount is limiting. <i>M</i>(BaSO<sub>4</sub>) = 233.40 g mol<sup>−1</sup>.'],
      solution: M('<i>n</i>(BaCl<sub>2</sub>) = 0.0100 mol; <i>n</i>(Na<sub>2</sub>SO<sub>4</sub>) = 0.0120 mol → BaCl<sub>2</sub> is limiting') +
        M('<i>m</i>(BaSO<sub>4</sub>) = 0.0100 × 233.40 = 2.334 g = <strong>2.33 g</strong>') +
        P('The larger volume and concentration of one solution do not decide it: only the amounts in moles do.')
    },

    /* ====================================================================
       Reactivity 2.1.4 — percentage yield
       ==================================================================== */
    {
      id: 'r2-1-q033', level: 'sl', tier: 'foundation', type: 'numeric', marks: 1,
      syllabus: 'Reactivity 2.1.4',
      stem: '<p>The theoretical yield of a preparation is 12.4 g. The student obtains 9.85 g of dry product. Calculate the percentage yield.</p>',
      answer: 79.435, tolerance: '0.5%', sigfigs: 3, unit: '%',
      hints: ['Percentage yield = experimental ÷ theoretical × 100.'],
      solution: M('percentage yield = 9.85 ÷ 12.4 × 100 = 79.4 %') + P('<strong>79.4 %</strong>.')
    },
    {
      id: 'r2-1-q034', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.1.4',
      stem: '<p>A reaction should give 0.250 mol of product, but only 0.180 mol is obtained. What is the percentage yield?</p>',
      options: ['28.0 %', '72.0 %', '139 %', '0.720 %'],
      answer: 1,
      misconception: {
        0: 'This is the percentage that was <em>not</em> obtained (100 − 72.0).',
        2: 'The ratio is upside down: theoretical ÷ experimental. The experimental yield goes on top.',
        3: '0.180 ÷ 0.250 = 0.720 is a fraction. Multiply by 100 to make it a percentage.'
      },
      hints: ['Experimental on top, theoretical underneath, then × 100.'],
      solution: M('percentage yield = 0.180 ÷ 0.250 × 100 = <strong>72.0 %</strong>')
    },
    {
      id: 'r2-1-q035', level: 'sl', tier: 'exam', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 2.1.4',
      stem: '<p>5.00 g of copper(II) carbonate is heated until it has fully decomposed: ' + C('CuCO3(s) -> CuO(s) + CO2(g)') + '. 3.02 g of copper(II) oxide is collected.</p><p>Calculate the percentage yield.</p>',
      answer: 93.815, tolerance: '1%', sigfigs: 3, unit: '%',
      hints: ['<i>M</i>(CuCO<sub>3</sub>) = 123.56 g mol<sup>−1</sup>; <i>M</i>(CuO) = 79.55 g mol<sup>−1</sup>.', 'Find the theoretical mass of CuO first, then compare 3.02 g with it.'],
      solution: M('<i>n</i>(CuCO<sub>3</sub>) = 5.00 ÷ 123.56 = 0.040466 mol = <i>n</i>(CuO)') + M('theoretical yield = 0.040466 × 79.55 = 3.219 g') +
        M('percentage yield = 3.02 ÷ 3.219 × 100 = <strong>93.8 %</strong>')
    },
    {
      id: 'r2-1-q036', level: 'sl', tier: 'exam', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 2.1.4',
      stem: '<p>Magnesium sulfate is made by reacting magnesium oxide with excess sulfuric acid: ' + C('MgO(s) + H2SO4(aq) -> MgSO4(aq) + H2O(l)') + '. The percentage yield is 75.0 %.</p><p>Calculate the mass of magnesium oxide needed to obtain 20.0 g of magnesium sulfate.</p>',
      answer: 8.9295, tolerance: '1%', sigfigs: 3, unit: 'g',
      hints: ['You must aim for a theoretical yield larger than 20.0 g: 20.0 ÷ 0.750.', 'Convert that mass of MgSO<sub>4</sub> (120.38 g mol<sup>−1</sup>) to moles, then use 1 : 1 and <i>M</i>(MgO) = 40.31 g mol<sup>−1</sup>.'],
      solution: M('theoretical yield needed = 20.0 ÷ 0.750 = 26.667 g of MgSO<sub>4</sub>') + M('<i>n</i>(MgSO<sub>4</sub>) = 26.667 ÷ 120.38 = 0.22152 mol = <i>n</i>(MgO)') +
        M('<i>m</i>(MgO) = 0.22152 × 40.31 = <strong>8.93 g</strong>') + P('Multiplying by 0.750 instead of dividing gives 5.02 g, which would make too little product.')
    },
    {
      id: 'r2-1-q037', level: 'sl', tier: 'exam', type: 'short', marks: 3,
      syllabus: 'Reactivity 2.1.4',
      stem: '<p>A student prepares crystals of a salt by reacting a solid with an acid, filtering, evaporating some water and leaving the solution to crystallize. The crystals are filtered and weighed.</p><p>Suggest <strong>two</strong> reasons why the percentage yield was below 100 %, and one reason why another student obtained a yield above 100 %.</p>',
      answer: '<p>Below 100 %: some salt stays dissolved in the solution left after crystallization; crystals are left on the filter paper or in the beaker during transfer; the reaction did not go to completion.</p><p>Above 100 %: the crystals were weighed while still wet, or contained an impurity such as unreacted solid.</p>',
      markscheme: [
        'Any one loss specific to the method: salt left in the solution after crystallizing / lost on filter paper or glassware during transfer / lost during washing.',
        'A second, different reason: reaction incomplete (or reversible) / side reaction / another specific transfer loss.',
        'Above 100 %: product still wet (contains water or solvent) OR contains an impurity, e.g. unreacted solid.'
      ],
      hints: ['Think of each step: where could product be lost?', 'A mass above the theoretical maximum means something other than the product was weighed.'],
      solution: P('Answers must be linked to the steps described. “Human error” or “measurement error” are too vague to earn marks.')
    },
    {
      id: 'r2-1-q038', level: 'sl', tier: 'exam', type: 'multi', marks: 2,
      syllabus: 'Reactivity 2.1.4',
      stem: '<p>Which would make the measured percentage yield of a solid product <strong>higher</strong> than the true value? Select <strong>all</strong> that apply.</p>',
      options: [
        'The product is weighed before it is completely dry.',
        'The product contains some unreacted solid reactant.',
        'Some product is left on the filter paper.',
        'A side reaction forms a different product.',
        'The reaction is reversible and does not go to completion.'
      ],
      answer: [0, 1],
      misconception: {
        2: 'Product left behind is not weighed, so the measured yield is lower.',
        3: 'A side reaction uses up reactant, so less of the desired product forms: the yield is lower.',
        4: 'An incomplete reaction gives less product, so the yield is lower.'
      },
      hints: ['To raise the measured mass, something extra must be weighed along with the product.'],
      solution: P('Water and impurities add to the mass weighed, so they raise the apparent yield (sometimes above 100 %). The other three lower the yield.')
    },
    {
      id: 'r2-1-q039', level: 'sl', tier: 'challenge', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 2.1.4',
      stem: '<p>Compound Z (<i>M</i> = 180.0 g mol<sup>−1</sup>) is made from compound A (<i>M</i> = 120.0 g mol<sup>−1</sup>) in three steps. Each step converts one mole of starting material into one mole of product. The step yields are 80.0 %, 75.0 % and 90.0 %.</p><p>Calculate the mass of Z obtained from 10.0 g of A.</p>',
      answer: 8.10, tolerance: '1%', sigfigs: 3, unit: 'g',
      hints: ['Overall yield = product of the step yields as decimals.', 'Theoretical mass of Z = (10.0 ÷ 120.0) × 180.0. Multiply by the overall yield.'],
      solution: M('overall yield = 0.800 × 0.750 × 0.900 = 0.540 (54.0 %)') + M('theoretical: <i>n</i>(A) = 10.0 ÷ 120.0 = 0.08333 mol; <i>m</i>(Z) = 0.08333 × 180.0 = 15.0 g') +
        M('actual <i>m</i>(Z) = 15.0 × 0.540 = <strong>8.10 g</strong>') + P('Adding the losses (100 − 20 − 25 − 10 = 45 %) is wrong: each step works on what is left from the one before.')
    },
    {
      id: 'r2-1-q040', level: 'sl', tier: 'challenge', type: 'mcq', marks: 2,
      syllabus: 'Reactivity 2.1.4',
      stem: '<p>2.00 g of hydrogen reacts with 16.0 g of oxygen: ' + C('2H2(g) + O2(g) -> 2H2O(l)') + '. 15.3 g of water is collected.</p><p>What is the percentage yield?</p>',
      options: ['84.9 %', '85.0 %', '85.8 %', '117 %'],
      answer: 2,
      misconception: {
        0: 'You took oxygen as limiting (0.500 mol O<sub>2</sub> → 1.000 mol H<sub>2</sub>O). Hydrogen: 0.990 mol ÷ 2 = 0.495, which is smaller, so hydrogen is limiting.',
        1: 'You compared with the total mass of reactants, 18.0 g. The theoretical yield must come from the limiting reactant and the mole ratio.',
        3: 'The ratio is inverted: theoretical ÷ experimental.'
      },
      hints: ['<i>n</i>(H<sub>2</sub>) = 2.00 ÷ 2.02; <i>n</i>(O<sub>2</sub>) = 16.0 ÷ 32.00. Divide by the coefficients.', 'With hydrogen limiting, <i>n</i>(H<sub>2</sub>O) = <i>n</i>(H<sub>2</sub>).'],
      solution: M('<i>n</i>(H<sub>2</sub>) = 0.9901 mol (÷ 2 = 0.4950); <i>n</i>(O<sub>2</sub>) = 0.500 mol (÷ 1 = 0.500)') + P('H<sub>2</sub> is limiting, only just.') +
        M('theoretical <i>m</i>(H<sub>2</sub>O) = 0.9901 × 18.02 = 17.84 g') + M('percentage yield = 15.3 ÷ 17.84 × 100 = <strong>85.8 %</strong>')
    },

    /* ====================================================================
       Reactivity 2.1.5 — atom economy
       ==================================================================== */
    {
      id: 'r2-1-q041', level: 'sl', tier: 'foundation', type: 'numeric', marks: 1,
      syllabus: 'Reactivity 2.1.5',
      stem: '<p>Calculate the atom economy for the production of calcium oxide by heating calcium carbonate: ' + C('CaCO3(s) -> CaO(s) + CO2(g)') + '.</p>',
      answer: 56.030, tolerance: '0.5%', sigfigs: 3, unit: '%',
      hints: ['Use the atom economy equation from the data booklet.', '<i>M</i>(CaO) = 56.08 g mol<sup>−1</sup>; <i>M</i>(CaCO<sub>3</sub>) = 100.09 g mol<sup>−1</sup>.'],
      solution: M('atom economy = 56.08 ÷ 100.09 × 100 = <strong>56.0 %</strong>') + P('The rest of the mass leaves as carbon dioxide.')
    },
    {
      id: 'r2-1-q042', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.1.5',
      stem: '<p>Which reaction has an atom economy of 100 % for the product shown first on the right?</p>',
      options: [
        C('C2H4 + Br2 -> C2H4Br2'),
        C('CH4 + Cl2 -> CH3Cl + HCl'),
        C('C2H5OH -> C2H4 + H2O'),
        C('NaOH + HCl -> NaCl + H2O')
      ],
      answer: 0,
      misconception: {
        1: 'Substitution always makes a second product (here HCl), so some reactant mass is wasted.',
        2: 'Elimination forms water as well as ethene, so the atom economy is below 100 %.',
        3: 'Neutralization forms water as well as the salt.'
      },
      hints: ['100 % means every reactant atom ends up in one product.'],
      solution: P('An addition reaction has only one product, so all the reactant mass ends up in it: <strong>' + C('C2H4 + Br2 -> C2H4Br2') + '</strong>.')
    },
    {
      id: 'r2-1-q043', level: 'sl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 2.1.5',
      stem: '<p>Ethanol can be made by fermentation of glucose: ' + C('C6H12O6(aq) -> 2C2H5OH(aq) + 2CO2(g)') + '.</p><p>Calculate the atom economy for ethanol.</p>',
      answer: 51.149, tolerance: '0.5%', sigfigs: 3, unit: '%',
      hints: ['<i>M</i>(C<sub>2</sub>H<sub>5</sub>OH) = 46.08 g mol<sup>−1</sup> and <i>M</i>(C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>) = 180.18 g mol<sup>−1</sup>.', 'Two moles of ethanol form: include the coefficient.'],
      solution: M('desired product = 2 × 46.08 = 92.16 g mol<sup>−1</sup>') + M('atom economy = 92.16 ÷ 180.18 × 100 = <strong>51.1 %</strong>') +
        P('Forgetting the coefficient gives 25.6 %.')
    },
    {
      id: 'r2-1-q044', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.1.5',
      stem: '<p>What is the atom economy for iron in ' + C('Fe2O3(s) + 3CO(g) -> 2Fe(l) + 3CO2(g)') + '?</p><p><i>M</i>(Fe<sub>2</sub>O<sub>3</sub>) = 159.70 g mol<sup>−1</sup>, <i>M</i>(CO) = 28.01 g mol<sup>−1</sup>, <i>A</i><sub>r</sub>(Fe) = 55.85</p>',
      options: ['22.9 %', '29.8 %', '45.8 %', '69.9 %'],
      answer: 2,
      misconception: {
        0: 'You used one Fe in the numerator. The equation makes 2 Fe.',
        1: 'You ignored the coefficients (one Fe, one CO). Both sides of the fraction must use the coefficients.',
        3: 'You left CO out of the denominator. Atom economy uses the mass of <em>all</em> reactants.'
      },
      hints: ['Numerator: 2 × 55.85. Denominator: 159.70 + 3 × 28.01.'],
      solution: M('atom economy = (2 × 55.85) ÷ (159.70 + 3 × 28.01) × 100') + M('= 111.70 ÷ 243.73 × 100 = <strong>45.8 %</strong>')
    },
    {
      id: 'r2-1-q045', level: 'sl', tier: 'exam', type: 'short', marks: 2,
      syllabus: 'Reactivity 2.1.5',
      stem: '<p>Distinguish between the <strong>percentage yield</strong> and the <strong>atom economy</strong> of a reaction.</p>',
      answer: '<p>Percentage yield compares the amount of product actually obtained with the theoretical maximum from the limiting reactant; it needs an experimental result. Atom economy compares the molar mass of the desired product with the total molar mass of all reactants in the balanced equation; it is calculated from the equation alone and shows how much of the reactant mass ends up as waste products, even at 100 % yield.</p>',
      markscheme: [
        'Percentage yield: experimental (actual) yield ÷ theoretical yield × 100; depends on how well the reaction and method work.',
        'Atom economy: molar mass of desired product ÷ total molar mass of reactants × 100; from the balanced equation only, measures the proportion of reactant atoms not wasted as by-products.'
      ],
      hints: ['Which one needs an experiment, and which needs only the equation?'],
      solution: P('A reaction can have a high yield and a low atom economy (for example decomposing CaCO<sub>3</sub>: up to 100 % yield, 56.0 % atom economy), or the reverse.')
    },
    {
      id: 'r2-1-q046', level: 'sl', tier: 'exam', type: 'multi', marks: 2,
      syllabus: 'Reactivity 2.1.5',
      stem: '<p>Which statements about atom economy are correct? Select <strong>all</strong> that apply.</p>',
      options: [
        'A higher atom economy means less of the reactant mass ends up as unwanted products.',
        'Atom economy can be calculated from the balanced equation without doing the experiment.',
        'A reaction with a 100 % yield must have a 100 % atom economy.',
        'Using a large excess of one reactant lowers the atom economy calculated from the equation.',
        'Addition polymerization has an atom economy of 100 %.'
      ],
      answer: [0, 1, 4],
      misconception: {
        2: 'Yield and atom economy are independent. A 100 % yield of CaO from CaCO<sub>3</sub> still has an atom economy of 56.0 %.',
        3: 'Atom economy is calculated from the stoichiometric equation, not from the amounts actually used. (An excess does waste material, but that is not what this measure records.)'
      },
      hints: ['Atom economy uses only molar masses and coefficients.'],
      solution: P('Atom economy depends only on the balanced equation. It is 100 % when there is a single product, as in addition polymerization. It is a different measure from percentage yield.')
    },
    {
      id: 'r2-1-q047', level: 'sl', tier: 'challenge', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 2.1.5',
      stem: '<p>Aspirin, ' + C('C9H8O4') + ', is made from salicylic acid and ethanoic anhydride:</p><p>' + C('C7H6O3 + C4H6O3 -> C9H8O4 + C2H4O2') + '</p><p>Calculate the atom economy for aspirin.</p>',
      answer: 74.999, tolerance: '0.5%', sigfigs: 3, unit: '%',
      hints: ['Work out all three molar masses you need from the data booklet <i>A</i><sub>r</sub> values.', '<i>M</i>(C<sub>9</sub>H<sub>8</sub>O<sub>4</sub>) = 180.17; the reactants are 138.13 and 102.10 g mol<sup>−1</sup>.'],
      solution: M('<i>M</i>(C<sub>7</sub>H<sub>6</sub>O<sub>3</sub>) = 138.13; <i>M</i>(C<sub>4</sub>H<sub>6</sub>O<sub>3</sub>) = 102.10; <i>M</i>(C<sub>9</sub>H<sub>8</sub>O<sub>4</sub>) = 180.17 g mol<sup>−1</sup>') +
        M('atom economy = 180.17 ÷ (138.13 + 102.10) × 100 = 180.17 ÷ 240.23 × 100 = <strong>75.0 %</strong>') +
        P('Check: the by-product, ethanoic acid (60.06), makes up the other 25.0 %. If it can be sold, less is wasted, but the atom economy as defined does not change.')
    },
    {
      id: 'r2-1-q048', level: 'sl', tier: 'challenge', type: 'short', marks: 2,
      syllabus: 'Reactivity 2.1.5',
      stem: '<p>Chloroethane can be made by two routes:</p><p>Route 1: ' + C('C2H6 + Cl2 -> C2H5Cl + HCl') + ' (yield about 90 %)</p><p>Route 2: ' + C('C2H4 + HCl -> C2H5Cl') + ' (yield about 85 %)</p><p>Route 1 has the higher yield. Suggest, with a calculation, why route 2 may still be the greener choice.</p>',
      answer: '<p>Atom economy of route 1 = 64.52 ÷ (30.08 + 70.90) × 100 = 63.9 %; route 2 is an addition reaction, so its atom economy is 100 %. In route 1 over a third of the reactant mass becomes HCl, a by-product that must be separated and disposed of, so route 2 wastes less material even though its yield is slightly lower.</p>',
      markscheme: [
        'Atom economy of route 1 calculated: 63.9 % (accept 64 %); route 2 is 100 % (addition, single product).',
        'Route 2 produces no by-product / less waste per kilogram of product, which outweighs the small difference in yield (accept: route 1 also needs the HCl by-product to be separated).'
      ],
      hints: ['Calculate the atom economy of each route.', 'Yield tells you how much product you get; atom economy tells you how much waste the reaction makes.'],
      solution: P('<i>M</i>(C<sub>2</sub>H<sub>5</sub>Cl) = 64.52, <i>M</i>(C<sub>2</sub>H<sub>6</sub>) = 30.08, <i>M</i>(Cl<sub>2</sub>) = 70.90 g mol<sup>−1</sup>. Green chemistry weighs both measures, as well as energy, hazards and rate.')
    },
    {
      id: 'r2-1-q049', level: 'sl', tier: 'challenge', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 2.1.5',
      stem: '<p>Titanium can be extracted from titanium(IV) chloride by either of two reactions:</p><p>' + C('TiCl4 + 2Mg -> Ti + 2MgCl2') + '</p><p>' + C('TiCl4 + 4Na -> Ti + 4NaCl') + '</p><p>Calculate the atom economy of the route with the <strong>higher</strong> atom economy.</p>',
      answer: 20.089, tolerance: '0.5%', sigfigs: 3, unit: '%',
      hints: ['<i>M</i>(TiCl<sub>4</sub>) = 189.67 g mol<sup>−1</sup>; <i>A</i><sub>r</sub>: Ti 47.87, Mg 24.31, Na 22.99.', 'Denominators: 189.67 + 2(24.31) and 189.67 + 4(22.99).'],
      solution: M('Mg route: 47.87 ÷ (189.67 + 48.62) × 100 = 47.87 ÷ 238.29 × 100 = 20.1 %') +
        M('Na route: 47.87 ÷ (189.67 + 91.96) × 100 = 47.87 ÷ 281.63 × 100 = 17.0 %') +
        P('The magnesium route is higher: <strong>20.1 %</strong>. Sodium atoms are lighter, but four are needed instead of two.')
    }
  ]);
})();
