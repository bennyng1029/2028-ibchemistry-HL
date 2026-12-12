/* ==========================================================================
   Question bank: Reactivity 1.3 — Energy from fuels
   43 original questions. All SL (Reactivity 1.3 has no Additional HL content).
   Schema and rules: docs/AUTHORING.md.
   Values: Ar to 2 d.p. (H 1.01, C 12.01, O 16.00). Enthalpies of combustion
   are GIVEN in each stem (298 K, rounded to whole kJ mol-1); students use the
   data booklet in the exam. Numbers checked in node (writer's scratchpad
   r13/calc.js and r13/check-bank.js).
   Load order on a page: chem.js, core.js, quiz.js, then this file.
   ========================================================================== */
(function () {
  'use strict';

  function M(line) { return '<div class="worked__math">' + line + '</div>'; }
  function P(text) { return '<p>' + text + '</p>'; }
  function C(f) { return '<span class="chem">' + f + '</span>'; }
  function U(u) { return '<span class="unit">' + u + '</span>'; }
  function E(a, b) { return a + ' × 10<sup>' + String(b).replace('-', '−') + '</sup>'; }
  var DHC = '<i>ΔH</i><sub>c</sub>';
  var KJ = U('kJ mol-1');

  S1.questions.register('r1-3', [

    /* ====================================================================
       Reactivity 1.3.1 — combustion of metals, non-metals and organic compounds
       ==================================================================== */
    {
      id: 'r1-3-q001', topic: 'r1-3', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.3.1',
      stem: '<p>Which equation shows the <strong>complete</strong> combustion of propane?</p>',
      options: [
        C('C3H8 + 10O2 -> 3CO2 + 4H2O'),
        C('C3H8 + 3O2 -> 3CO2 + 4H2'),
        C('2C3H8 + 7O2 -> 6CO + 8H2O'),
        C('C3H8 + 5O2 -> 3CO2 + 4H2O')
      ],
      answer: 3,
      misconception: {
        1: 'The hydrogen in a fuel is oxidized to water, never released as hydrogen gas. Burning means reacting with oxygen.',
        0: 'You counted oxygen <em>atoms</em> (10) and wrote that as the number of ' + C('O2') + ' molecules. Each ' + C('O2') + ' supplies two O atoms, so halve it.',
        2: 'This equation is balanced, but the carbon product is carbon monoxide. That is incomplete combustion.'
      },
      hints: [
        'Complete combustion gives only carbon dioxide and water.',
        'Balance C, then H, then count the O atoms needed on the right and halve.'
      ],
      solution: P('3 C atoms give 3 ' + C('CO2') + '; 8 H atoms give 4 ' + C('H2O') + '.') +
        M('O atoms on the right = 3 × 2 + 4 = 10, so 5 ' + C('O2')) +
        M(C('C3H8 + 5O2 -> 3CO2 + 4H2O'))
    },
    {
      id: 'r1-3-q002', topic: 'r1-3', level: 'sl', tier: 'foundation', type: 'numeric', marks: 1,
      syllabus: 'Reactivity 1.3.1',
      stem: '<p>Pentane, ' + C('C5H12') + ', burns completely in oxygen. In the balanced equation with whole-number coefficients and 1 ' + C('C5H12') + ', what is the coefficient of ' + C('O2') + '?</p>',
      answer: 8, tolerance: { abs: 0.01 },
      hints: [
        'Products: 5 ' + C('CO2') + ' and 6 ' + C('H2O') + '.',
        'Count the O atoms on the right (5 × 2 + 6) and halve.'
      ],
      solution: M(C('C5H12 + 8O2 -> 5CO2 + 6H2O')) +
        P('O atoms on the right: 10 + 6 = 16, so 8 ' + C('O2') + '.')
    },
    {
      id: 'r1-3-q003', topic: 'r1-3', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.3.1',
      stem: '<p>Which is the balanced equation for magnesium burning in oxygen?</p>',
      options: [
        C('Mg + O2 -> MgO2'),
        C('Mg + O -> MgO'),
        C('4Mg + O2 -> 2Mg2O'),
        C('2Mg + O2 -> 2MgO')
      ],
      answer: 3,
      misconception: {
        0: 'You balanced by changing the formula of the product. Magnesium oxide is ' + C('MgO') + ' (' + C('Mg^2+') + ' and ' + C('O^2-') + '). Balance with coefficients instead.',
        1: 'Oxygen exists as diatomic molecules, ' + C('O2') + ', not as single atoms.',
        2: 'Magnesium forms ' + C('Mg^2+') + ' ions, so its oxide is ' + C('MgO') + ', not ' + C('Mg2O') + '. ' + C('Na2O') + ' has this pattern because sodium forms 1+ ions.'
      },
      hints: [
        'Work out the formula of the oxide from the ion charges first.',
        C('Mg^2+') + ' and ' + C('O^2-') + ' combine 1 : 1. Then balance the oxygen molecule.'
      ],
      solution: P('The oxide is ' + C('MgO') + '. One ' + C('O2') + ' molecule gives two oxide ions, so two Mg are needed.') +
        M(C('2Mg + O2 -> 2MgO'))
    },
    {
      id: 'r1-3-q004', topic: 'r1-3', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.3.1',
      stem: '<p>Sulfur is burned in a jar of oxygen. Which statement about the main product is correct?</p>',
      options: [
        'It is ' + C('SO4^2-') + ', because sulfur forms sulfate when it burns.',
        'It is ' + C('SO2') + ', a basic oxide.',
        'It is ' + C('H2S') + ', because sulfur reacts with water vapour in the air.',
        'It is ' + C('SO2') + ', an acidic oxide.'
      ],
      answer: 3,
      misconception: {
        1: 'Non-metal oxides are acidic; it is metal oxides that are basic. ' + C('SO2') + ' dissolves in water to give an acidic solution.',
        2: 'Combustion is reaction with oxygen. ' + C('H2S') + ' contains no oxygen and is not formed by burning.',
        0: C('SO4^2-') + ' is an ion found in solutions and salts. Burning sulfur gives a covalent gas, not an ion.'
      },
      hints: [
        'Burning an element gives its oxide.',
        'Is sulfur a metal or a non-metal? What kind of oxide does that give?'
      ],
      solution: M(C('S + O2 -> SO2')) +
        P('Sulfur dioxide is a non-metal oxide, so it is acidic. It is one cause of acid rain (Structure 3.1).')
    },
    {
      id: 'r1-3-q005', topic: 'r1-3', level: 'sl', tier: 'exam', type: 'numeric', marks: 1,
      syllabus: 'Reactivity 1.3.1',
      stem: '<p>Propan-1-ol, ' + C('C3H7OH') + ', burns completely. What is the <strong>sum of all the coefficients</strong> in the balanced equation written with the smallest whole numbers?</p>',
      answer: 25, tolerance: { abs: 0.01 },
      hints: [
        'Per mole of propan-1-ol: 3 ' + C('CO2') + ' and 4 ' + C('H2O') + '. The fuel brings one O atom.',
        'O atoms from ' + C('O2') + ' = 6 + 4 − 1 = 9, which is 4.5 ' + C('O2') + '. Double everything to clear the half.'
      ],
      solution: M(C('C3H7OH + 4.5O2 -> 3CO2 + 4H2O')) +
        M(C('2C3H7OH + 9O2 -> 6CO2 + 8H2O')) +
        M('sum = 2 + 9 + 6 + 8 = <strong>25</strong>') +
        P('If you forget the O atom already in the fuel, you get 5 ' + C('O2') + ' per mole, and the oxygen no longer balances (11 O atoms on the left, 10 on the right).')
    },
    {
      id: 'r1-3-q006', topic: 'r1-3', level: 'sl', tier: 'exam', type: 'order', marks: 2,
      syllabus: 'Reactivity 1.3.1',
      stem: '<p>Put these steps in order to balance the equation for the complete combustion of an alcohol.</p>',
      options: [
        'Write the formulas: alcohol + ' + C('O2') + ' → ' + C('CO2') + ' + ' + C('H2O') + '.',
        'Balance carbon: one ' + C('CO2') + ' for each C atom in the alcohol.',
        'Balance hydrogen: one ' + C('H2O') + ' for every two H atoms, including the H of the OH group.',
        'Count the O atoms on the right and subtract the O atom already in the alcohol.',
        'Halve the remaining number of O atoms to get the coefficient of ' + C('O2') + ', and double everything if it is not a whole number.'
      ],
      hints: [
        'Oxygen appears in more than one place, so it is balanced last.',
        'You cannot work out the oxygen needed until you know how many ' + C('CO2') + ' and ' + C('H2O') + ' form.'
      ],
      solution: P('Formulas, then C, then H, then O (remembering the O in the fuel), then tidy the coefficients. Balancing oxygen last means you only adjust one coefficient, the one for ' + C('O2') + ', at the end.')
    },
    {
      id: 'r1-3-q007', topic: 'r1-3', level: 'sl', tier: 'exam', type: 'multi', marks: 1,
      syllabus: 'Reactivity 1.3.1',
      stem: '<p>Which of these combustion equations are correctly balanced? Select <strong>all</strong> that apply.</p>',
      options: [
        C('4Na + O2 -> 2Na2O'),
        C('C2H5OH + 3O2 -> 2CO2 + 3H2O'),
        C('C2H4 + 2O2 -> 2CO2 + 2H2O'),
        C('2CH3OH + 3O2 -> 2CO2 + 4H2O'),
        C('H2 + O2 -> H2O')
      ],
      answer: [0, 1, 3],
      misconception: {
        2: 'Count the O atoms on the right: 2 × 2 + 2 = 6. That needs 3 ' + C('O2') + ', not 2.',
        4: 'The left has 2 O atoms and the right has 1. The correct equation is ' + C('2H2 + O2 -> 2H2O') + '.'
      },
      hints: [
        'Count every atom of each element on both sides, including the O inside the alcohols.',
        'For ' + C('C2H4') + ': how many O atoms are in 2 ' + C('CO2') + ' and 2 ' + C('H2O') + '?'
      ],
      solution: P('Sodium: 4 Na and 2 O on each side. Ethanol: 1 + 6 = 7 O on the left, 4 + 3 = 7 on the right. Methanol: 2 + 6 = 8 O on the left, 4 + 4 = 8 on the right.') +
        P('Ethene needs ' + C('C2H4 + 3O2 -> 2CO2 + 2H2O') + '. Hydrogen needs ' + C('2H2 + O2 -> 2H2O') + '.')
    },
    {
      id: 'r1-3-q008', topic: 'r1-3', level: 'sl', tier: 'foundation', type: 'short', marks: 2,
      syllabus: 'Reactivity 1.3.1',
      stem: '<p>Hexane, ' + C('C6H14') + ', is a component of petrol. Deduce the equation for its complete combustion.</p>',
      answer: '<p>' + C('C6H14 + 9.5O2 -> 6CO2 + 7H2O') + ', or ' + C('2C6H14 + 19O2 -> 12CO2 + 14H2O') + '.</p>',
      markscheme: [
        'Correct formulas of reactants and products: ' + C('C6H14') + ', ' + C('O2') + ', ' + C('CO2') + ', ' + C('H2O') + '.',
        'Correctly balanced (19/2 or 9.5 ' + C('O2') + ' per ' + C('C6H14') + ', or doubled).'
      ],
      hints: [
        '6 C atoms and 14 H atoms: how many ' + C('CO2') + ' and ' + C('H2O') + '?',
        'O atoms on the right = 12 + 7 = 19. Half of 19 is not a whole number; that is allowed, or double everything.'
      ],
      solution: M(C('C6H14 + 9.5O2 -> 6CO2 + 7H2O')) + M(C('2C6H14 + 19O2 -> 12CO2 + 14H2O'))
    },

    /* ====================================================================
       Reactivity 1.3.2 — incomplete combustion
       ==================================================================== */
    {
      id: 'r1-3-q009', topic: 'r1-3', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.3.2',
      stem: '<p>A hydrocarbon burns in a <strong>limited</strong> supply of oxygen. Which list contains only substances that can be products?</p>',
      options: [
        C('CO2') + ' and ' + C('H2') + ' only',
        C('CO') + ', ' + C('C') + ' and ' + C('H2O'),
        C('CO') + ', ' + C('C') + ' and ' + C('H2'),
        C('CO') + ', ' + C('H2O') + ' and ' + C('O3')
      ],
      answer: 1,
      misconception: {
        2: 'Hydrogen in the fuel still forms water. Hydrogen is more easily oxidized than carbon, so it is the carbon that runs short of oxygen.',
        0: 'Hydrogen gas is not a combustion product. With limited oxygen, some carbon forms CO or C rather than ' + C('CO2') + '.',
        3: 'Ozone is not made by burning fuels. You may be mixing up incomplete combustion with ozone in the upper atmosphere.'
      },
      hints: [
        'With too little oxygen, carbon is only partly oxidized. What can it become?',
        'What always happens to the hydrogen atoms in a fuel?'
      ],
      solution: P('Carbon can end up as ' + C('CO2') + ', ' + C('CO') + ' or ' + C('C') + ' (soot), depending on the oxygen available. The hydrogen always forms ' + C('H2O') + '.')
    },
    {
      id: 'r1-3-q010', topic: 'r1-3', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.3.2',
      stem: '<p>Why is carbon monoxide from a faulty gas heater dangerous to people in the room?</p>',
      options: [
        'It binds to haemoglobin and reduces the amount of oxygen the blood can carry.',
        'It dissolves in rain to form an acid.',
        'It absorbs infrared radiation and warms the room.',
        'It destroys ozone and lets ultraviolet radiation in.'
      ],
      answer: 0,
      misconception: {
        1: 'Carbon monoxide is not an acidic oxide in this sense, and acid rain does not harm people indoors. The danger is to the blood.',
        2: 'Absorbing infrared is a property of greenhouse gases. It does not explain why CO is poisonous.',
        3: 'Ozone depletion is caused by CFCs high in the atmosphere. It has nothing to do with CO in a room.'
      },
      hints: [
        'Think about what carries oxygen around the body.',
        'CO is toxic because of what it does in the blood, not because of anything it does to the air.'
      ],
      solution: P('Carbon monoxide combines with haemoglobin more strongly than oxygen does, so less oxygen is carried to the body’s cells. It is colourless and odourless, so people do not notice it.')
    },
    {
      id: 'r1-3-q011', topic: 'r1-3', level: 'sl', tier: 'exam', type: 'numeric', marks: 1,
      syllabus: 'Reactivity 1.3.2',
      stem: '<p>Butane, ' + C('C4H10') + ', burns in a limited supply of air, and the only carbon product is carbon monoxide. How many moles of ' + C('O2') + ' react with 1 mol of butane?</p>',
      answer: 4.5, tolerance: { abs: 0.01 }, unit: 'mol',
      hints: [
        'Products: 4 CO and 5 ' + C('H2O') + '.',
        'Count the O atoms in the products and halve.'
      ],
      solution: M(C('C4H10 + 4.5O2 -> 4CO + 5H2O')) +
        P('O atoms on the right: 4 + 5 = 9, so 4.5 mol of ' + C('O2') + ' (or ' + C('2C4H10 + 9O2 -> 8CO + 10H2O') + '). Complete combustion would need 6.5 mol.')
    },
    {
      id: 'r1-3-q012', topic: 'r1-3', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.3.2',
      stem: '<p>Which equation shows the incomplete combustion of ethanol in which the only carbon product is carbon (soot)?</p>',
      options: [
        C('C2H5OH + 2O2 -> 2CO + 3H2O'),
        C('C2H5OH + O2 -> 2C + 3H2O'),
        C('C2H5OH + 1.5O2 -> 2C + 3H2O'),
        C('C2H5OH -> 2C + 2H2 + H2O')
      ],
      answer: 1,
      misconception: {
        0: 'This is balanced, but the carbon product is carbon monoxide, not carbon.',
        2: 'You forgot the O atom already in the ethanol. The right side has 3 O atoms; the fuel brings 1, so only 2 O atoms (one ' + C('O2') + ') are needed.',
        3: 'With no oxygen this is not combustion at all, and hydrogen gas is not a product of burning.'
      },
      hints: [
        '2 C and 3 ' + C('H2O') + ' on the right. How many O atoms is that?',
        'Subtract the O atom in ' + C('C2H5OH') + ' before you work out the ' + C('O2') + '.'
      ],
      solution: M('O atoms on the right = 3; O in ethanol = 1; needed from ' + C('O2') + ' = 2') +
        M(C('C2H5OH + O2 -> 2C + 3H2O'))
    },
    {
      id: 'r1-3-q013', topic: 'r1-3', level: 'sl', tier: 'exam', type: 'short', marks: 2,
      syllabus: 'Reactivity 1.3.2',
      stem: '<p>Outline <strong>two</strong> harmful effects of the incomplete combustion of a fuel in a home heating boiler.</p>',
      answer: '<p>Carbon monoxide is produced, which is toxic: it binds to haemoglobin and reduces the oxygen carried in the blood. Soot (carbon particles) is produced, which can be breathed in and damage the lungs, and which blackens and blocks the boiler. Less energy is released per gram of fuel, so fuel is wasted.</p>',
      markscheme: [
        'CO is toxic / binds to haemoglobin / reduces oxygen transport in the blood.',
        'Soot / carbon particulates cause respiratory problems / blacken surfaces / reduce efficiency of the boiler.',
        'Less energy released per unit of fuel / fuel wasted (accept as one of the two effects).'
      ],
      hints: [
        'Name the two products that form instead of ' + C('CO2') + '.',
        'For each, say what harm it does. Be specific: “toxic because …”.'
      ],
      solution: P('Any two of: carbon monoxide poisoning (binds haemoglobin); soot particles harming the lungs or blocking and blackening the boiler; less energy released, so more fuel used. “It pollutes” alone does not score.')
    },
    {
      id: 'r1-3-q014', topic: 'r1-3', level: 'sl', tier: 'exam', type: 'multi', marks: 1,
      syllabus: 'Reactivity 1.3.2',
      stem: '<p>Which conditions make incomplete combustion <strong>more</strong> likely? Select <strong>all</strong> that apply.</p>',
      options: [
        'Closing the air hole of a Bunsen burner.',
        'Burning a fuel whose molecules contain a high proportion of carbon compared with hydrogen.',
        'Burning methane with a large excess of air.',
        'Burning a solid fuel such as coal in a closed stove with little ventilation.',
        'Burning hydrogen gas in a limited supply of air.'
      ],
      answer: [0, 1, 3],
      misconception: {
        2: 'Excess air supplies more than enough oxygen, which favours complete combustion.',
        4: 'Hydrogen contains no carbon, so it cannot form CO or soot. Its only combustion product is water.'
      },
      hints: [
        'Incomplete combustion happens when the carbon in a fuel does not get enough oxygen.',
        'Think about the oxygen supply, and about how much carbon the fuel has to oxidize.'
      ],
      solution: P('Less oxygen (closed air hole, poor ventilation) and more carbon to oxidize (fuels rich in carbon, such as coal or long-chain hydrocarbons) both favour CO and soot. Hydrogen has no carbon, so it cannot burn “incompletely” in this sense.')
    },
    {
      id: 'r1-3-q015', topic: 'r1-3', level: 'sl', tier: 'challenge', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 1.3.2',
      stem: '<p>Use these given enthalpy changes:</p>' +
        '<p>' + C('C3H8(g) + 5O2(g) -> 3CO2(g) + 4H2O(l)') + ' &nbsp; Δ<i>H</i> = −2219 ' + KJ + '</p>' +
        '<p>' + C('CO(g) + 0.5O2(g) -> CO2(g)') + ' &nbsp; Δ<i>H</i> = −283 ' + KJ + '</p>' +
        '<p>Calculate Δ<i>H</i>, in ' + KJ + ', for the incomplete combustion ' + C('C3H8(g) + 3.5O2(g) -> 3CO(g) + 4H2O(l)') + '.</p>',
      answer: -1370, tolerance: { abs: 2 }, sigfigs: [3, 4], unit: 'kJ mol-1',
      hints: [
        'Hess’s law: go from propane to ' + C('CO2') + ' (first equation), then turn 3 ' + C('CO2') + ' back into 3 CO.',
        'Reverse the second equation and multiply it by 3: Δ<i>H</i> = 3 × (+283).'
      ],
      solution: M('Δ<i>H</i> = −2219 + 3 × (+283)') +
        M('Δ<i>H</i> = −2219 + 849 = <strong>−1370 ' + KJ + '</strong>') +
        P('So burning propane only to CO releases 1370 kJ instead of 2219 kJ per mole: about 38% of the energy is wasted. Named slips: −3068 (added 3 × −283 instead of reversing), −1936 (did not multiply by 3).')
    },
    {
      id: 'r1-3-q016', topic: 'r1-3', level: 'sl', tier: 'challenge', type: 'short', marks: 3,
      syllabus: 'Reactivity 1.3.2',
      stem: '<p>A student measures the enthalpy of combustion of hexane with a spirit burner under a copper can of water. The flame is yellow and a black deposit forms on the bottom of the can.</p><p>Explain how these observations help to account for the measured value being much less exothermic than the data booklet value.</p>',
      answer: '<p>The yellow flame and black deposit (soot, carbon) show that combustion is incomplete. Some carbon forms C or CO instead of CO<sub>2</sub>, so less energy is released per mole of hexane than in complete combustion, which the booklet value refers to. The soot layer also insulates the can, so less of the heat that is released reaches the water. Both make the temperature rise, and so the calculated |Δ<i>H</i>|, too small.</p>',
      markscheme: [
        'Black deposit / yellow flame shows incomplete combustion (carbon / soot, and probably CO, formed).',
        'Less energy released per mole of fuel than for complete combustion, which the booklet ΔHc refers to.',
        'Soot on the can reduces heat transfer to the water / so ΔT and calculated ΔH are smaller in magnitude.'
      ],
      hints: [
        'What is the black deposit, and what does it tell you about the oxygen supply?',
        'Which process is the booklet value for? And what does a layer of soot do to heat flowing into the can?'
      ],
      solution: P('Link each observation to the energy. Incomplete combustion releases less energy than complete combustion (the definition of Δ<i>H</i><sub>c</sub> assumes complete combustion), and soot is a poor conductor of heat. The other usual reason, heat lost to the surroundings, is not what these observations show.')
    },

    /* ====================================================================
       Reactivity 1.3.3 — fossil fuels, energy per mass, CO2, greenhouse effect
       ==================================================================== */
    {
      id: 'r1-3-q017', topic: 'r1-3', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.3.3',
      stem: '<p>Which of these is <strong>not</strong> a fossil fuel?</p>',
      options: ['coal', 'natural gas', 'crude oil', 'ethanol made by fermenting sugar cane'],
      answer: 3,
      misconception: {
        0: 'Coal formed from plant remains over millions of years, so it is a fossil fuel.',
        1: 'Natural gas (mostly methane) formed underground over millions of years, so it is a fossil fuel.',
        2: 'Crude oil formed from marine organisms over millions of years, so it is a fossil fuel.'
      },
      hints: [
        'The three fossil fuels named in the guide are coal, crude oil and natural gas.',
        'How long ago was the carbon in each fuel taken from the air?'
      ],
      solution: P('Ethanol from sugar cane is a biofuel: the carbon was fixed by photosynthesis within the last year or so. Fossil fuels formed over millions of years.')
    },
    {
      id: 'r1-3-q018', topic: 'r1-3', level: 'sl', tier: 'foundation', type: 'numeric', marks: 1,
      syllabus: 'Reactivity 1.3.3',
      stem: '<p>Methane has ' + DHC + ' = −891 ' + KJ + '. Calculate the energy released, in ' + U('kJ g-1') + ', when 1 g of methane burns completely. (<i>A</i><sub>r</sub>: C 12.01, H 1.01)</p>',
      answer: 891 / 16.05, tolerance: '1%', sigfigs: 3, unit: 'kJ g-1',
      hints: [
        'Find the molar mass of ' + C('CH4') + '.',
        'Divide the energy per mole by the mass per mole: 891 ÷ 16.05.'
      ],
      solution: M('<i>M</i>(CH<sub>4</sub>) = 12.01 + 4(1.01) = 16.05 ' + U('g mol-1')) +
        M('energy per gram = 891 ÷ 16.05 = <strong>55.5 ' + U('kJ g-1') + '</strong>') +
        P('Named slip: 891 × 16.05 = 14 300 has units kJ g mol<sup>−2</sup>, which makes no sense. Check the units cancel to kJ g<sup>−1</sup>.')
    },
    {
      id: 'r1-3-q019', topic: 'r1-3', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.3.3',
      stem: '<p>Which statement best describes how carbon dioxide contributes to the greenhouse effect?</p>',
      options: [
        'It absorbs ultraviolet radiation from the Sun before it reaches the Earth.',
        'It absorbs infrared radiation emitted by the Earth’s surface and re-emits some of it back towards the surface.',
        'It destroys ozone, so more radiation reaches the surface.',
        'It reflects visible sunlight back down to the Earth.'
      ],
      answer: 1,
      misconception: {
        0: 'Absorbing UV on the way in is what ozone does. The greenhouse effect is about infrared radiation leaving the warm surface.',
        2: 'That is ozone depletion, caused by CFCs. It is a different problem from the greenhouse effect.',
        3: 'Visible sunlight passes through CO<sub>2</sub>. What CO<sub>2</sub> absorbs is the infrared given off by the surface.'
      },
      hints: [
        'The Sun’s light warms the surface. In what form does the warm surface give off energy?',
        'Greenhouse gases absorb that radiation on its way out.'
      ],
      solution: P('The surface emits infrared radiation. CO<sub>2</sub> absorbs some of it and re-emits it in all directions, including back to the surface, so the lower atmosphere is warmer. More CO<sub>2</sub> means more infrared absorbed.')
    },
    {
      id: 'r1-3-q020', topic: 'r1-3', level: 'sl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 1.3.3',
      stem: '<p>Propane, ' + C('C3H8') + ', has ' + DHC + ' = −2219 ' + KJ + '. Calculate the mass of ' + C('CO2') + ', in g, released for every 1000 kJ of energy when propane burns completely. (<i>M</i>(CO<sub>2</sub>) = 44.01 ' + U('g mol-1') + ')</p>',
      answer: 3 * 44.01 / 2219 * 1000, tolerance: '1%', sigfigs: 3, unit: 'g',
      hints: [
        'Write the complete combustion equation. How many moles of ' + C('CO2') + ' come from 1 mol of propane?',
        '3 × 44.01 g of CO<sub>2</sub> come with 2219 kJ. Scale to 1000 kJ.'
      ],
      solution: M(C('C3H8 + 5O2 -> 3CO2 + 4H2O')) +
        M('mass of CO<sub>2</sub> per mol of propane = 3 × 44.01 = 132.03 g') +
        M('per 1000 kJ = 132.03 × 1000 ÷ 2219 = <strong>59.5 g</strong>') +
        P('Named slip: 19.8 g uses 1 mol of CO<sub>2</sub> per mole of propane instead of 3.')
    },
    {
      id: 'r1-3-q021', topic: 'r1-3', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.3.3',
      stem: '<p>Given enthalpies of combustion (' + KJ + '): methane ' + C('CH4') + ' −891; octane ' + C('C8H18') + ' −5470; carbon ' + C('C') + ' −394; ethanol ' + C('C2H5OH') + ' −1367.</p><p>Which fuel releases the <strong>least</strong> carbon dioxide for each kJ of energy released?</p>',
      options: ['methane', 'octane', 'carbon', 'ethanol'],
      answer: 0,
      misconception: {
        1: 'Octane has the largest Δ<i>H</i><sub>c</sub> per mole, but it also makes 8 mol of CO<sub>2</sub> per mole: 8 ÷ 5470 = 1.46 × 10<sup>−3</sup> mol kJ<sup>−1</sup>, more than methane.',
        2: 'Carbon gives 1 mol of CO<sub>2</sub> for only 394 kJ: the <em>most</em> CO<sub>2</sub> per kJ of these fuels.',
        3: 'Ethanol is a biofuel, but burning it still releases CO<sub>2</sub>: 2 ÷ 1367 = 1.46 × 10<sup>−3</sup> mol kJ<sup>−1</sup>, more than methane.'
      },
      hints: [
        'For each fuel, divide the moles of CO<sub>2</sub> formed per mole of fuel by the energy released per mole.',
        'Methane: 1 ÷ 891. Octane: 8 ÷ 5470. Carbon: 1 ÷ 394. Ethanol: 2 ÷ 1367.'
      ],
      solution: M('CH<sub>4</sub>: 1 ÷ 891 = 1.12 × 10<sup>−3</sup> mol kJ<sup>−1</sup>') +
        M('C<sub>8</sub>H<sub>18</sub>: 8 ÷ 5470 = 1.46 × 10<sup>−3</sup> mol kJ<sup>−1</sup>') +
        M('C: 1 ÷ 394 = 2.54 × 10<sup>−3</sup> mol kJ<sup>−1</sup>') +
        M('C<sub>2</sub>H<sub>5</sub>OH: 2 ÷ 1367 = 1.46 × 10<sup>−3</sup> mol kJ<sup>−1</sup>') +
        P('Methane releases the least CO<sub>2</sub> per kJ, because it has the most hydrogen per carbon atom.')
    },
    {
      id: 'r1-3-q022', topic: 'r1-3', level: 'sl', tier: 'exam', type: 'short', marks: 4,
      syllabus: 'Reactivity 1.3.3',
      stem: '<p>A country is deciding whether to build a new power station that burns coal or one that burns natural gas.</p><p>Evaluate the two fuels for this purpose.</p>',
      answer: '<p>Natural gas releases less CO<sub>2</sub> per unit of energy (about 49 g MJ<sup>−1</sup> against about 112 g MJ<sup>−1</sup> for carbon), so it adds less to the enhanced greenhouse effect. It burns more completely (less CO and soot) and contains little sulfur, so less <span class="chem">SO2</span> and acid rain. It releases more energy per gram. However, gas reserves may be smaller or must be imported; leaks of unburned methane are a strong greenhouse gas; and gas needs pipelines or liquefaction. Coal has large reserves, is cheap and easy to store, but releases the most CO<sub>2</sub> per unit of energy, plus SO<sub>2</sub>, soot and ash, and mining damages land. On balance, gas is the better choice for the environment, although it is still a non-renewable fossil fuel that releases CO<sub>2</sub>.</p>',
      markscheme: [
        'Natural gas releases less CO₂ per unit of energy than coal (methane has more H per C).',
        'Coal burns incompletely more easily / produces more soot and CO; and/or coal releases SO₂ (acid rain) and ash.',
        'An advantage of coal: large reserves / cheap / easy to store and transport as a solid.',
        'A disadvantage of gas: methane leaks are a greenhouse gas / needs pipelines or liquefaction / supply security. Both non-renewable.',
        'A judgement (for example: gas is less harmful, but both add CO₂).'
      ],
      hints: [
        'Compare CO<sub>2</sub> per unit of energy, incomplete combustion, and other pollutants.',
        '“Evaluate” needs strengths and limitations of each, and a conclusion.'
      ],
      solution: P('Any four points from the markscheme. A top answer uses a number (CO<sub>2</sub> per MJ or energy per gram), covers both fuels on both sides, and ends with a reasoned judgement.')
    },
    {
      id: 'r1-3-q023', topic: 'r1-3', level: 'sl', tier: 'exam', type: 'multi', marks: 1,
      syllabus: 'Reactivity 1.3.3',
      stem: '<p>Which statements about crude oil and the fuels made from it are correct? Select <strong>all</strong> that apply.</p>',
      options: [
        'Crude oil is a mixture of hydrocarbons.',
        'Crude oil is renewable, because it is still forming today.',
        'Liquid fuels made from it, such as petrol, are easy to transport and store.',
        'When its fuels burn completely, the products are carbon dioxide and water.',
        'Fuels from crude oil can never contain sulfur compounds.'
      ],
      answer: [0, 2, 3],
      misconception: {
        1: 'It forms over millions of years, far slower than we use it, so it is non-renewable.',
        4: 'Crude oil can contain sulfur compounds; burning them releases sulfur dioxide unless the sulfur is removed first.'
      },
      hints: [
        'Renewable means replaced as fast as it is used.',
        'Crude oil formed from living things, which contain more elements than just C and H.'
      ],
      solution: P('Crude oil is a hydrocarbon mixture; its liquid fuels are convenient to store and move; complete combustion gives CO<sub>2</sub> and H<sub>2</sub>O. It is non-renewable and can contain sulfur.')
    },
    {
      id: 'r1-3-q024', topic: 'r1-3', level: 'sl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 1.3.3',
      stem: '<p>Calculate the mass of carbon dioxide, in kg, produced when 1.00 kg of octane, ' + C('C8H18') + ', burns completely. (<i>A</i><sub>r</sub>: C 12.01, H 1.01, O 16.00)</p>',
      answer: 1000 / 114.26 * 8 * 44.01 / 1000, tolerance: '1%', sigfigs: 3, unit: 'kg',
      hints: [
        'Find the amount of octane in 1000 g. <i>M</i>(C<sub>8</sub>H<sub>18</sub>) = 114.26 ' + U('g mol-1') + '.',
        'Each mole of octane gives 8 mol of ' + C('CO2') + ' (44.01 ' + U('g mol-1') + ').'
      ],
      solution: M('<i>n</i>(C<sub>8</sub>H<sub>18</sub>) = 1000 g ÷ 114.26 ' + U('g mol-1') + ' = 8.7520 mol') +
        M('<i>n</i>(CO<sub>2</sub>) = 8 × 8.7520 = 70.016 mol') +
        M('<i>m</i>(CO<sub>2</sub>) = 70.016 × 44.01 = 3081 g = <strong>3.08 kg</strong>') +
        P('The CO<sub>2</sub> weighs about three times as much as the fuel, because each C atom (12) picks up two O atoms (32).')
    },
    {
      id: 'r1-3-q025', topic: 'r1-3', level: 'sl', tier: 'challenge', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 1.3.3',
      stem: '<p>Treat coal as pure carbon (' + DHC + ' = −394 ' + KJ + ') and natural gas as methane (' + DHC + ' = −891 ' + KJ + ').</p><p>A power station switches from coal to natural gas and keeps its energy output the same. By what factor does the mass of CO<sub>2</sub> it releases <strong>decrease</strong>? (That is, CO<sub>2</sub> from coal ÷ CO<sub>2</sub> from gas.)</p>',
      answer: 891 / 394, tolerance: '1%', sigfigs: 3,
      hints: [
        'Both fuels give 1 mol of CO<sub>2</sub> per mole burned. So compare the moles of fuel needed for the same energy.',
        'For 1 kJ: coal needs 1/394 mol, methane needs 1/891 mol. Divide.'
      ],
      solution: M('mol CO<sub>2</sub> per kJ: coal 1 ÷ 394; methane 1 ÷ 891') +
        M('factor = (1 ÷ 394) ÷ (1 ÷ 891) = 891 ÷ 394 = <strong>2.26</strong>') +
        P('The CO<sub>2</sub> released falls to less than half. Named slip: 394 ÷ 891 = 0.442 is the fraction remaining, not the factor of decrease.')
    },
    {
      id: 'r1-3-q026', topic: 'r1-3', level: 'sl', tier: 'challenge', type: 'short', marks: 3,
      syllabus: 'Reactivity 1.3.3',
      stem: '<p>Methane releases 55.5 ' + U('kJ g-1') + ' and octane 47.9 ' + U('kJ g-1') + ' when they burn completely. Yet most cars run on petrol (mainly octane-like hydrocarbons), not on methane.</p><p>Suggest reasons for this, and state one environmental advantage methane would have.</p>',
      answer: '<p>Methane is a gas at room temperature, so one dm<sup>3</sup> holds very little mass and therefore little energy (about 36 kJ dm<sup>−3</sup> at 298 K and 100 kPa, against about 34 000 kJ dm<sup>−3</sup> for liquid octane). A car would need a very large tank, or the gas must be compressed in heavy high-pressure tanks. Liquids are easy to pump, store and carry, and the supply network for petrol already exists. Advantage of methane: it releases less CO<sub>2</sub> per unit of energy (more H per C) and burns more completely, giving less CO and soot.</p>',
      markscheme: [
        'Methane is a gas / has a low density, so little energy per unit volume.',
        'It would need large tanks or compression / liquefaction (heavy pressure tanks, safety); liquids are easy to store, pump and transport / existing infrastructure.',
        'Methane releases less CO₂ per kJ / burns more completely (less CO or soot).'
      ],
      hints: [
        'Energy per gram is not the only thing that matters in a vehicle. What about the space the fuel takes up?',
        'What state is each fuel in at room temperature? How does that affect energy per dm<sup>3</sup>?'
      ],
      solution: P('Energy per volume matters for a vehicle with a limited tank. A gas has a tiny density at normal pressure, so its energy per dm<sup>3</sup> is about a thousand times smaller than a liquid’s. Methane’s advantage is environmental: less CO<sub>2</sub> per MJ (49 against 64 g MJ<sup>−1</sup>) and cleaner burning.')
    },
    {
      id: 'r1-3-q027', topic: 'r1-3', level: 'sl', tier: 'exam', type: 'order', marks: 1,
      syllabus: 'Reactivity 1.3.3',
      stem: '<p>Given ' + DHC + ' values (' + KJ + '): ' + C('CH4') + ' −891, ' + C('C3H8') + ' −2219, ' + C('C8H18') + ' −5470, ' + C('C') + ' −394.</p><p>Put the fuels in order of the mass of CO<sub>2</sub> released per kJ of energy, <strong>smallest first</strong>.</p>',
      options: ['methane, ' + C('CH4'), 'propane, ' + C('C3H8'), 'octane, ' + C('C8H18'), 'carbon (as a model of coal), ' + C('C')],
      hints: [
        'Work out mol CO<sub>2</sub> ÷ energy released for each fuel.',
        'Methane 1/891, propane 3/2219, octane 8/5470, carbon 1/394.'
      ],
      solution: M('CH<sub>4</sub> 1.12, C<sub>3</sub>H<sub>8</sub> 1.35, C<sub>8</sub>H<sub>18</sub> 1.46, C 2.54 (× 10<sup>−3</sup> mol CO<sub>2</sub> kJ<sup>−1</sup>)') +
        P('As the ratio of H to C falls (4, 2.67, 2.25, 0), the CO<sub>2</sub> per kJ rises.')
    },
    {
      id: 'r1-3-q043', topic: 'r1-3', level: 'sl', tier: 'foundation', type: 'numeric', marks: 1,
      syllabus: 'Reactivity 1.3.3',
      stem: '<p>Ethanol has ' + DHC + ' = −1367 ' + KJ + ' and <i>M</i> = 46.08 ' + U('g mol-1') + '. Calculate the energy released per gram of ethanol.</p>',
      answer: 1367 / 46.08, tolerance: '1%', sigfigs: 3, unit: 'kJ g-1',
      hints: [
        'Energy per gram = energy per mole ÷ mass per mole.',
        '1367 ÷ 46.08.'
      ],
      solution: M('energy per gram = 1367 ÷ 46.08 = <strong>29.7 ' + U('kJ g-1') + '</strong>') +
        P('Less than octane (47.9 ' + U('kJ g-1') + '): ethanol already contains oxygen, so it is partly oxidized before it burns.')
    },

    /* ====================================================================
       Reactivity 1.3.4 — biofuels, photosynthesis, renewable
       ==================================================================== */
    {
      id: 'r1-3-q028', topic: 'r1-3', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.3.4',
      stem: '<p>Which is the balanced equation for photosynthesis?</p>',
      options: [
        C('6CO2 + 6H2O -> C6H12O6 + 6O2'),
        C('6CO + 6H2O -> C6H12O6 + 3O2'),
        C('C6H12O6 + 6O2 -> 6CO2 + 6H2O'),
        C('6CO2 + 6H2O -> C6H12O6 + 3O2')
      ],
      answer: 0,
      misconception: {
        2: 'This is the reverse: respiration (or the combustion of glucose). Photosynthesis uses carbon dioxide and water.',
        3: 'Count the O atoms: 12 + 6 = 18 on the left, but 6 + 6 = 12 on the right. Six ' + C('O2') + ' are released.',
        1: 'Plants fix carbon dioxide, not carbon monoxide. The reactants of photosynthesis are ' + C('CO2') + ' and ' + C('H2O') + '.'
      },
      hints: [
        'Plants take in carbon dioxide and water and release oxygen.',
        'Check that the oxygen atoms balance.'
      ],
      solution: M(C('6CO2 + 6H2O -> C6H12O6 + 6O2')) + P('Light energy is absorbed: photosynthesis is endothermic.')
    },
    {
      id: 'r1-3-q029', topic: 'r1-3', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.3.4',
      stem: '<p>What is meant by a <strong>renewable</strong> energy source?</p>',
      options: [
        'A source that is replaced naturally at least as fast as it is used.',
        'A source that produces no carbon dioxide.',
        'Any fuel that was originally made by living things.',
        'A fuel whose combustion products can be collected and burned again.'
      ],
      answer: 0,
      misconception: {
        1: 'Renewable is about supply, not emissions. Burning a biofuel releases CO<sub>2</sub>, yet it is renewable.',
        2: 'Coal and crude oil came from living things, but they are non-renewable: they took millions of years to form.',
        3: 'Combustion products (' + C('CO2') + ', ' + C('H2O') + ') cannot be burned again; they are fully oxidized.'
      },
      hints: [
        'Think about the timescale: can it be replaced within a human lifetime?',
        'Coal formed from plants. Is it renewable?'
      ],
      solution: P('A renewable source is replenished at the rate it is used (or faster). Biofuels qualify because a new crop fixes carbon in months or years; fossil fuels took millions of years.')
    },
    {
      id: 'r1-3-q030', topic: 'r1-3', level: 'sl', tier: 'foundation', type: 'multi', marks: 1,
      syllabus: 'Reactivity 1.3.4',
      stem: '<p>Which of these are biofuels? Select <strong>all</strong> that apply.</p>',
      options: [
        'ethanol made by fermenting sugar from maize',
        'biodiesel made from used cooking oil',
        'methane (biogas) from rotting animal manure',
        'methane (natural gas) from an underground gas field',
        'coal'
      ],
      answer: [0, 1, 2],
      misconception: {
        3: 'The same compound can be a biofuel or a fossil fuel. Natural gas was formed over millions of years, so it is a fossil fuel.',
        4: 'Coal formed from ancient plants over millions of years: a fossil fuel, not a biofuel.'
      },
      hints: [
        'A biofuel comes from carbon fixed by photosynthesis over a short time.',
        'Methane appears twice. Where did each sample come from?'
      ],
      solution: P('Bioethanol, biodiesel and biogas come from recent biological material. Natural gas and coal are fossil fuels, even though natural gas is the same compound as biogas.')
    },
    {
      id: 'r1-3-q031', topic: 'r1-3', level: 'sl', tier: 'exam', type: 'short', marks: 3,
      syllabus: 'Reactivity 1.3.4',
      stem: '<p>An advertisement says: “Our bioethanol is carbon neutral.”</p><p>Evaluate this claim.</p>',
      answer: '<p>For: the carbon in bioethanol was taken from the atmosphere by photosynthesis recently, so the CO<sub>2</sub> released by fermentation and combustion (2 + 4 = 6 mol per mol of glucose) equals the CO<sub>2</sub> absorbed (6 mol). Against: growing, harvesting, fertilizing, transporting and distilling use energy, mostly from fossil fuels, so there is a net release of CO<sub>2</sub>; clearing land for crops can also release stored carbon. So the claim is not strictly true: bioethanol has lower net emissions than petrol but is not fully carbon neutral.</p>',
      markscheme: [
        'CO₂ released on burning (and fermentation) was absorbed by photosynthesis recently / equal amounts in theory.',
        'Energy for farming / fertilizer / transport / distillation usually comes from fossil fuels, releasing extra CO₂ (or land clearing releases CO₂).',
        'Judgement: lower net CO₂ than fossil fuels but not completely carbon neutral.'
      ],
      hints: [
        'Where did the carbon in the ethanol come from?',
        'What else has to happen, and use energy, before the ethanol reaches a fuel tank?'
      ],
      solution: P('Give both sides and conclude. The theoretical cycle balances; the real process uses fossil energy.')
    },
    {
      id: 'r1-3-q032', topic: 'r1-3', level: 'sl', tier: 'exam', type: 'numeric', marks: 1,
      syllabus: 'Reactivity 1.3.4',
      stem: '<p>1 mol of glucose made by photosynthesis is fermented: ' + C('C6H12O6 -> 2C2H5OH + 2CO2') + '. All the ethanol is then burned completely.</p><p>What is the <strong>total</strong> amount of CO<sub>2</sub>, in mol, released by the fermentation and the combustion together?</p>',
      answer: 6, tolerance: { abs: 0.01 }, unit: 'mol',
      hints: [
        'Fermentation releases 2 mol of CO<sub>2</sub>. How many moles of ethanol are there to burn?',
        'Each ' + C('C2H5OH') + ' has 2 C atoms, so it gives 2 ' + C('CO2') + ' when it burns.'
      ],
      solution: M('fermentation: 2 mol CO<sub>2</sub>') +
        M('combustion: 2 mol C<sub>2</sub>H<sub>5</sub>OH × 2 = 4 mol CO<sub>2</sub>') +
        M('total = <strong>6 mol</strong>') +
        P('This matches the 6 mol of CO<sub>2</sub> absorbed by photosynthesis to make 1 mol of glucose: the basis of the “carbon neutral” idea.')
    },
    {
      id: 'r1-3-q033', topic: 'r1-3', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.3.4',
      stem: '<p>Both coal and wood come from plants. Why is wood classed as a renewable fuel but coal is not?</p>',
      options: [
        'Wood releases no carbon dioxide when it burns.',
        'The carbon in wood was fixed by photosynthesis over a short time, and new trees can be grown within a human lifetime.',
        'Wood has a higher energy per gram than coal.',
        'Coal contains sulfur but wood does not.'
      ],
      answer: 1,
      misconception: {
        0: 'Wood releases CO<sub>2</sub> when it burns. “Renewable” is about how fast the source is replaced.',
        2: 'Energy per gram has nothing to do with being renewable (and wood is in fact lower than coal).',
        3: 'Sulfur content affects pollution, not whether a fuel is renewable.'
      },
      hints: [
        'Renewable is about the timescale of replacement.',
        'How long does it take to grow a tree? To make coal?'
      ],
      solution: P('The difference is time. Trees fix carbon from the air in years or decades and can be replanted; coal took millions of years to form and cannot be replaced on a human timescale.')
    },
    {
      id: 'r1-3-q034', topic: 'r1-3', level: 'sl', tier: 'challenge', type: 'multi', marks: 1,
      syllabus: 'Reactivity 1.3.4',
      stem: '<p>Which statements are valid <strong>disadvantages</strong> of replacing petrol with bioethanol? Select <strong>all</strong> that apply.</p>',
      options: [
        'Land used to grow fuel crops cannot be used to grow food.',
        'Fertilizers, farm machinery and distillation use energy, often from fossil fuels.',
        'Ethanol releases less energy per gram than octane, so more fuel must be burned for the same distance.',
        'Burning ethanol releases about twice as much CO<sub>2</sub> per MJ as burning octane.',
        'Ethanol cannot be blended with petrol.'
      ],
      answer: [0, 1, 2],
      misconception: {
        3: 'Using the given data, the two are almost identical: about 64.4 g of CO<sub>2</sub> per MJ for each. The real difference is that ethanol’s carbon was recently in the air.',
        4: 'Ethanol is commonly blended with petrol (for example 10% ethanol) and used in existing engines.'
      },
      hints: [
        'Think about land, energy used in production, and energy per gram.',
        'Ethanol: 2 mol CO<sub>2</sub> for 1367 kJ. Octane: 8 mol CO<sub>2</sub> for 5470 kJ. Compare.'
      ],
      solution: M('CO<sub>2</sub> per MJ: ethanol 2 × 44.01 × 1000 ÷ 1367 = 64.4 g; octane 8 × 44.01 × 1000 ÷ 5470 = 64.4 g') +
        P('Food against fuel, fossil energy in production, and lower energy per gram (29.7 against 47.9 kJ g<sup>−1</sup>) are real disadvantages.')
    },

    /* ====================================================================
       Reactivity 1.3.5 — fuel cells (hydrogen and methanol)
       ==================================================================== */
    {
      id: 'r1-3-q035', topic: 'r1-3', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.3.5',
      stem: '<p>A hydrogen fuel cell has an <strong>acidic</strong> electrolyte. Which half-equation shows the reaction at the anode?</p>',
      options: [
        C('H2 + 2e- -> 2H-'),
        C('H2 -> 2H+ + 2e-'),
        C('O2 + 4H+ + 4e- -> 2H2O'),
        C('H2 + 2OH- -> 2H2O + 2e-')
      ],
      answer: 1,
      misconception: {
        0: 'Electrons on the left mean a reduction. Oxidation happens at the anode, so the fuel must lose electrons.',
        2: 'This is the reduction of oxygen. It happens at the cathode.',
        3: 'This is the anode reaction in an <em>alkaline</em> cell. An acidic electrolyte contains H<sup>+</sup> ions, not OH<sup>−</sup>.'
      },
      hints: [
        'Oxidation happens at the anode. Is the fuel or the oxygen oxidized?',
        'In acid, use H<sup>+</sup> ions to balance.'
      ],
      solution: P('At the anode, hydrogen is oxidized: it loses electrons and forms H<sup>+</sup> ions in the acidic electrolyte.') + M(C('H2 -> 2H+ + 2e-'))
    },
    {
      id: 'r1-3-q036', topic: 'r1-3', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.3.5',
      stem: '<p>What does a fuel cell do?</p>',
      options: [
        'It burns a fuel to heat water, and the steam drives a turbine.',
        'It stores electrical energy and releases it later, like a rechargeable battery.',
        'It uses electrical energy to split water into hydrogen and oxygen.',
        'It converts chemical energy from a fuel directly into electrical energy.'
      ],
      answer: 3,
      misconception: {
        0: 'That is a thermal power station. A fuel cell does not burn the fuel; it oxidizes it at an electrode.',
        1: 'A fuel cell is not recharged: it keeps working as long as fuel and oxygen are supplied.',
        2: 'That is electrolysis, the reverse process. A fuel cell produces electrical energy.'
      },
      hints: [
        'The key word in the definition is “directly”.',
        'Which energy goes in and which comes out?'
      ],
      solution: P('A fuel cell converts the chemical energy of a continuously supplied fuel directly into electrical energy, without combustion and without the heat–steam–turbine steps.')
    },
    {
      id: 'r1-3-q037', topic: 'r1-3', level: 'sl', tier: 'exam', type: 'short', marks: 2,
      syllabus: 'Reactivity 1.3.5',
      stem: '<p>In an <strong>alkaline</strong> hydrogen fuel cell, the anode reaction is ' + C('H2 + 2OH- -> 2H2O + 2e-') + '.</p><p>Deduce the half-equation at the cathode, and the overall equation for the cell.</p>',
      answer: '<p>Cathode: ' + C('O2 + 2H2O + 4e- -> 4OH-') + '. Overall: ' + C('2H2 + O2 -> 2H2O') + '.</p>',
      markscheme: [
        'Cathode: O₂ + 2H₂O + 4e⁻ → 4OH⁻ (accept multiples or fractions).',
        'Overall: 2H₂ + O₂ → 2H₂O (accept H₂ + ½O₂ → H₂O).'
      ],
      hints: [
        'At the cathode oxygen is reduced. In alkali, balance with ' + C('H2O') + ' and ' + C('OH-') + ', not ' + C('H+') + '.',
        'Double the anode equation so both involve 4e<sup>−</sup>, add, and cancel what appears on both sides.'
      ],
      solution: M(C('O2 + 2H2O + 4e- -> 4OH-')) +
        M(C('2H2 + 4OH- -> 4H2O + 4e-')) +
        P('Adding: 2H<sub>2</sub> + O<sub>2</sub> + 2H<sub>2</sub>O + 4OH<sup>−</sup> → 4H<sub>2</sub>O + 4OH<sup>−</sup>. Cancel 4OH<sup>−</sup> and 2H<sub>2</sub>O:') +
        M(C('2H2 + O2 -> 2H2O'))
    },
    {
      id: 'r1-3-q038', topic: 'r1-3', level: 'sl', tier: 'exam', type: 'numeric', marks: 1,
      syllabus: 'Reactivity 1.3.5',
      stem: '<p>In a methanol fuel cell the anode reaction is ' + C('CH3OH + H2O -> CO2 + 6H+ + 6e-') + '.</p><p>Calculate the amount of electrons, in mol, that flow through the external circuit when 0.250 mol of methanol is oxidized.</p>',
      answer: 1.5, tolerance: '1%', sigfigs: 3, unit: 'mol',
      hints: [
        'Read the ratio of electrons to methanol from the half-equation.',
        'Multiply 0.250 mol by 6.'
      ],
      solution: M('<i>n</i>(e<sup>−</sup>) = 6 × 0.250 = <strong>1.50 mol</strong>')
    },
    {
      id: 'r1-3-q039', topic: 'r1-3', level: 'sl', tier: 'exam', type: 'order', marks: 2,
      syllabus: 'Reactivity 1.3.5',
      stem: '<p>Put these steps in order to deduce the anode half-equation for a methanol fuel cell with an acidic electrolyte.</p>',
      options: [
        'Write methanol going to carbon dioxide: ' + C('CH3OH -> CO2') + '.',
        'Balance oxygen by adding one ' + C('H2O') + ' to the left.',
        'Balance hydrogen by adding six ' + C('H+') + ' to the right.',
        'Balance charge by adding six electrons to the right.',
        'Check that atoms and charges balance, and that electrons are products (oxidation).'
      ],
      hints: [
        'Balance atoms other than O and H first, then O with water, then H with H<sup>+</sup>.',
        'Electrons are added last, to balance the charge.'
      ],
      solution: M(C('CH3OH + H2O -> CO2 + 6H+ + 6e-')) +
        P('The order is always: other atoms, oxygen (with H<sub>2</sub>O), hydrogen (with H<sup>+</sup> in acid), charge (with e<sup>−</sup>), check.')
    },
    {
      id: 'r1-3-q040', topic: 'r1-3', level: 'sl', tier: 'challenge', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 1.3.5',
      stem: '<p>A methanol fuel cell with an acidic electrolyte uses 2.50 g of methanol, ' + C('CH3OH') + '.</p><p>Calculate the mass, in g, of oxygen consumed at the cathode. (<i>A</i><sub>r</sub>: C 12.01, H 1.01, O 16.00)</p>',
      answer: 2.50 / 32.05 * 1.5 * 32.00, tolerance: '1%', sigfigs: 3, unit: 'g',
      hints: [
        'Use the electrons: 1 mol of methanol releases 6 mol of e<sup>−</sup>; 1 mol of ' + C('O2') + ' takes 4 mol of e<sup>−</sup>.',
        'So 1 mol of methanol needs 6 ÷ 4 = 1.5 mol of ' + C('O2') + '. <i>n</i>(CH<sub>3</sub>OH) = 2.50 ÷ 32.05.'
      ],
      solution: M('<i>n</i>(CH<sub>3</sub>OH) = 2.50 g ÷ 32.05 ' + U('g mol-1') + ' = 0.078003 mol') +
        M('<i>n</i>(e<sup>−</sup>) = 6 × 0.078003 = 0.46802 mol') +
        M('<i>n</i>(O<sub>2</sub>) = 0.46802 ÷ 4 = 0.11700 mol') +
        M('<i>m</i>(O<sub>2</sub>) = 0.11700 × 32.00 = <strong>3.74 g</strong>') +
        P('Check with the overall equation ' + C('2CH3OH + 3O2 -> 2CO2 + 4H2O') + ': 3 ÷ 2 = 1.5 mol of O<sub>2</sub> per mol of methanol. Named slips: 2.50 g uses a 1 : 1 ratio; 1.66 g inverts the ratio (2 : 3 instead of 3 : 2).')
    },
    {
      id: 'r1-3-q041', topic: 'r1-3', level: 'sl', tier: 'challenge', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.3.5',
      stem: '<p>Which statement about a hydrogen fuel cell with an <strong>alkaline</strong> electrolyte is correct?</p>',
      options: [
        'Water forms at the anode, and OH<sup>−</sup> ions move through the electrolyte towards the cathode.',
        'Water forms at the cathode, and H<sup>+</sup> ions move through the electrolyte towards the cathode.',
        'Water forms at the cathode, and electrons move through the electrolyte towards the cathode.',
        'Water forms at the anode, and OH<sup>−</sup> ions move through the electrolyte towards the anode.'
      ],
      answer: 3,
      misconception: {
        1: 'That describes the acidic cell. An alkaline electrolyte carries charge with OH<sup>−</sup> ions.',
        0: 'OH<sup>−</sup> ions are made at the cathode (' + C('O2 + 2H2O + 4e- -> 4OH-') + ') and used up at the anode, so they move towards the anode.',
        2: 'Electrons travel through the external wire, not through the electrolyte. Ions carry the charge in the electrolyte.'
      },
      hints: [
        'Write both half-equations for the alkaline cell. Where does H<sub>2</sub>O appear as a product?',
        'Where are OH<sup>−</sup> ions made, and where are they used up?'
      ],
      solution: M('anode: ' + C('H2 + 2OH- -> 2H2O + 2e-')) +
        M('cathode: ' + C('O2 + 2H2O + 4e- -> 4OH-')) +
        P('Water is a product at the anode. OH<sup>−</sup> ions form at the cathode and are consumed at the anode, so they move towards the anode.')
    },
    {
      id: 'r1-3-q042', topic: 'r1-3', level: 'sl', tier: 'exam', type: 'short', marks: 3,
      syllabus: 'Reactivity 1.3.5',
      stem: '<p>Compare using hydrogen in a fuel cell to power a bus with burning hydrogen in an engine. Give one advantage of the fuel cell, and discuss whether a hydrogen fuel cell bus produces no CO<sub>2</sub> at all.</p>',
      answer: '<p>The fuel cell converts chemical energy directly to electrical energy, so it is more efficient: fewer energy-transfer steps and less energy wasted as heat (it is also quiet). At the bus itself, the only product is water, so no CO<sub>2</sub> is released there. But most hydrogen is made from fossil fuels such as methane, which releases CO<sub>2</sub>; only hydrogen made by electrolysis with renewable electricity is close to zero-carbon.</p>',
      markscheme: [
        'Fuel cell is more efficient / converts chemical energy directly to electrical energy / less waste heat.',
        'Only product at the bus is water / no CO₂ (or CO, soot) emitted when it is used.',
        'Hydrogen production (e.g. from methane / using fossil-fuel electricity) releases CO₂, so not zero overall.'
      ],
      hints: [
        'How many energy changes happen in an engine compared with a fuel cell?',
        'Where does the hydrogen come from?'
      ],
      solution: P('Efficiency comes from skipping the heat step. The “zero emissions” claim holds only where the bus is used; the overall CO<sub>2</sub> depends on how the hydrogen was made.')
    }
  ]);
})();
