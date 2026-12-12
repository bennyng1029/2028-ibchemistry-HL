/* ==========================================================================
   IB Chem Lab — question bank for Reactivity 3.2 Electron transfer reactions
   (SL and HL core, understandings 3.2.1–3.2.11).
   Schema: docs/AUTHORING.md section 4.  All questions are original.
   The Additional HL understandings 3.2.12–3.2.16 (E°, E°cell, ΔG° = −nFE°,
   electrolysis of aqueous solutions, electroplating) are on r3-2h, not here.

   Scope limits (docs/research/syllabus-reactivity3.md):
   - Half-equations in acidic or neutral solution only (no OH−).
   - No E° values: cells and displacement are predicted from the activity
     series or from group position.
   - Electrolysis of molten binary salts only.
   - Organic redox written with [O] and [H]; the hydride ion is the reducing
     species.  Named reagents are examples, not required recall.
   Numbers: Ar from S1.chem.elements (Mg 24.31, Zn 65.38); molar volume of an
   ideal gas at STP 22.7 dm3 mol-1 (data booklet).  Every answer was checked
   in node.
   ========================================================================== */
(function () {
  'use strict';
  var S1 = window.S1;
  if (!S1 || !S1.questions) return;
  function c(s) { return '<span class="chem">' + s + '</span>'; }
  function m(lines) { return lines.map(function (l) { return '<div class="worked__math">' + l + '</div>'; }).join(''); }

  S1.questions.register('r3-2', [

    /* ------------------------------------------------------------------ FOUNDATION */
    {
      id: 'r3-2-q001', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.2.1',
      stem: '<p>What is the oxidation state of chromium in potassium dichromate, ' + c('K2Cr2O7') + '?</p>',
      options: ['+3', '+6', '+7', '+12'],
      answer: 1,
      misconception: {
        0: '+3 is chromium in Cr<sup>3+</sup>, the product when dichromate is reduced. Work it out from the formula: K is +1 and O is −2.',
        2: 'This leaves out the two potassium atoms. K is +1, so the two K atoms contribute +2 to the total.',
        3: '+12 is the total for both chromium atoms. Divide by 2 to get the oxidation state of one atom.'
      },
      hints: ['The oxidation states in a neutral compound add up to 0.', 'K is +1 and O is −2. Let each Cr be x: 2(+1) + 2x + 7(−2) = 0.'],
      solution: m(['2(+1) + 2<i>x</i> + 7(−2) = 0', '2<i>x</i> = +12', '<i>x</i> = <b>+6</b>']) + '<p>The name potassium dichromate(VI) shows this.</p>'
    },
    {
      id: 'r3-2-q002', level: 'sl', tier: 'foundation', type: 'numeric', marks: 1,
      syllabus: 'Reactivity 3.2.1',
      stem: '<p>Deduce the oxidation state of chlorine in the chlorate ion, ' + c('ClO3-') + '. Type the sign first, for example +2 or −2.</p>',
      answer: 5, tolerance: { abs: 0.1 },
      hints: ['The oxidation states in an ion add up to the charge on the ion.', 'x + 3(−2) = −1.'],
      solution: m(['<i>x</i> + 3(−2) = −1', '<i>x</i> = −1 + 6 = <b>+5</b>']) + '<p>The systematic name is chlorate(V).</p>'
    },
    {
      id: 'r3-2-q003', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.2.1',
      stem: '<p>Which statement describes an oxidizing agent?</p>',
      options: ['It loses electrons and is oxidized.', 'It gains electrons and is reduced.', 'It gains electrons and is oxidized.', 'It always contains oxygen.'],
      answer: 1,
      misconception: {
        0: 'That describes a reducing agent. An oxidizing agent takes electrons from another species.',
        2: 'Gaining electrons is reduction, not oxidation (OIL RIG: oxidation is loss, reduction is gain).',
        3: 'Many oxidizing agents contain oxygen, but not all: chlorine and Fe<sup>3+</sup> are oxidizing agents too. The definition is about electrons.'
      },
      hints: ['An oxidizing agent oxidizes something else. What does it take from that species?'],
      solution: '<p>An oxidizing agent oxidizes another species by taking electrons from it. So the oxidizing agent <strong>gains electrons and is itself reduced</strong>; its oxidation state decreases.</p>'
    },
    {
      id: 'r3-2-q004', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.2.1',
      stem: '<p>Iron is extracted in a blast furnace by this reaction:</p><p>' + c('Fe2O3 + 3CO -> 2Fe + 3CO2') + '</p><p>Which species is the reducing agent?</p>',
      options: [c('Fe2O3'), c('CO'), c('Fe'), c('CO2')],
      answer: 1,
      misconception: {
        0: 'Iron in Fe<sub>2</sub>O<sub>3</sub> goes from +3 to 0. It is reduced, so Fe<sub>2</sub>O<sub>3</sub> is the oxidizing agent.',
        2: 'Fe is a product. The agents are the reactants that cause the change.',
        3: 'CO<sub>2</sub> is a product. Look at what the carbon was before the reaction.'
      },
      hints: ['Find the oxidation state of C in CO and in CO<sub>2</sub>.', 'The reducing agent is the reactant that is oxidized.'],
      solution: '<p>C goes from +2 in CO to +4 in CO<sub>2</sub>: it is oxidized. Fe goes from +3 to 0: it is reduced. The species that is oxidized is the reducing agent, so the reducing agent is <strong>CO</strong>.</p>'
    },
    {
      id: 'r3-2-q005', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.2.1',
      stem: '<p>What is the name of ' + c('CuCl') + '?</p>',
      options: ['copper(I) chloride', 'copper(II) chloride', 'copper chloride', 'copper(I) chlorine'],
      answer: 0,
      misconception: {
        1: 'Copper(II) chloride is CuCl<sub>2</sub>. Here Cl is −1 and there is one Cl, so Cu is +1.',
        2: 'Copper has more than one common oxidation state, so the name must show which one with a Roman numeral.',
        3: 'The negative ion is chloride, not chlorine. Chlorine is the element, Cl<sub>2</sub>.'
      },
      hints: ['Chloride is −1. What must copper be for the total to be 0?'],
      solution: '<p>Cl is −1, so Cu is +1. Copper has variable oxidation states, so the Roman numeral is needed: <strong>copper(I) chloride</strong>.</p>'
    },
    {
      id: 'r3-2-q006', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.2.2',
      stem: '<p>Which half-equation is correctly balanced?</p>',
      options: [c('Fe^3+ + e- -> Fe^2+'), c('Cl2 -> 2Cl- + 2e-'), c('Zn + 2e- -> Zn^2+'), c('I2 + e- -> 2I-')],
      answer: 0,
      misconception: {
        1: 'The atoms balance, but the charge does not: 0 on the left and −4 on the right. Chlorine gains electrons, so they go on the left.',
        2: 'The charge on the left is −2 and on the right +2. Zinc loses electrons, so the electrons belong on the right.',
        3: 'The atoms balance, but the charge is −1 on the left and −2 on the right. Two electrons are needed.'
      },
      hints: ['Check atoms first, then add up the charge on each side.'],
      solution: '<p>For ' + c('Fe^3+ + e- -> Fe^2+') + ': one Fe on each side; charge +3 − 1 = +2 on the left and +2 on the right. It balances.</p>'
    },
    {
      id: 'r3-2-q007', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.2.3',
      stem: '<p>Which of these halogens is the strongest oxidizing agent?</p>',
      options: ['chlorine', 'bromine', 'iodine', 'They are all equally strong, because they are in the same group.'],
      answer: 0,
      misconception: {
        1: 'Bromine is below chlorine in group 17. Its atoms are larger, so they attract an extra electron less strongly.',
        2: 'Iodine is the weakest of the three: the largest atom, with the incoming electron furthest from the nucleus.',
        3: 'Elements in a group react in a similar way, but the strength changes steadily down the group.'
      },
      hints: ['An oxidizing agent gains electrons. Which atom attracts an extra electron most strongly?'],
      solution: '<p>Down group 17 the atoms get larger and the incoming electron is further from the nucleus and more shielded. The ease of reduction decreases, so <strong>chlorine</strong> is the strongest oxidizing agent of the three.</p>'
    },
    {
      id: 'r3-2-q008', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.2.3',
      stem: '<p>Which group 1 metal is oxidized most easily?</p>',
      options: ['lithium', 'sodium', 'potassium', 'caesium'],
      answer: 3,
      misconception: {
        0: 'Lithium has the smallest atom in the group. Its outer electron is held most strongly, so it is the hardest to oxidize.',
        1: 'Sodium is easier to oxidize than lithium, but there are larger atoms further down the group.',
        2: 'Potassium is not at the bottom of this list. Ease of oxidation keeps increasing down the group.'
      },
      hints: ['Oxidation of a group 1 metal: M → M<sup>+</sup> + e<sup>−</sup>. Where in the group is the outer electron held least strongly?'],
      solution: '<p>Down group 1 the outer electron is further from the nucleus and more shielded, so it is lost more easily. <strong>Caesium</strong> is the lowest in the group of those listed, so it is oxidized most easily.</p>'
    },
    {
      id: 'r3-2-q009', level: 'sl', tier: 'foundation', type: 'multi', marks: 1,
      syllabus: 'Reactivity 3.2.4',
      stem: '<p>Which metals release hydrogen gas when added to dilute hydrochloric acid? Select all that apply.</p>',
      options: ['magnesium', 'zinc', 'copper', 'iron', 'silver'],
      answer: [0, 1, 3],
      misconception: {
        2: 'Copper is below hydrogen in the activity series. It cannot reduce H<sup>+</sup> ions, so it does not react with dilute acids.',
        4: 'Silver is below hydrogen in the activity series, so it does not release hydrogen from dilute acids.'
      },
      hints: ['Find hydrogen in the activity series. Only metals above it react.'],
      solution: '<p>Metals above hydrogen in the activity series reduce H<sup>+</sup> ions to H<sub>2</sub>: <strong>magnesium, zinc and iron</strong>. Copper and silver are below hydrogen and do not react.</p>'
    },
    {
      id: 'r3-2-q010', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.2.5',
      stem: '<p>In any electrochemical cell, voltaic or electrolytic, what happens at the anode?</p>',
      options: ['oxidation', 'reduction', 'It is always the negative electrode.', 'It is always the positive electrode.'],
      answer: 0,
      misconception: {
        1: 'Reduction happens at the cathode.',
        2: 'The anode is negative in a voltaic cell but positive in an electrolytic cell. The sign changes; the process does not.',
        3: 'The anode is positive in an electrolytic cell, but negative in a voltaic cell.'
      },
      hints: ['The anode and the cathode are named by the process at each one, not by the sign.'],
      solution: '<p><strong>Oxidation</strong> always happens at the anode, and reduction at the cathode. The signs differ between voltaic and electrolytic cells.</p>'
    },
    {
      id: 'r3-2-q011', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.2.8',
      stem: '<p>Molten potassium bromide is electrolysed with inert electrodes. What is formed at each electrode?</p>',
      options: ['cathode: potassium; anode: bromine', 'cathode: bromine; anode: potassium', 'cathode: hydrogen; anode: bromine', 'cathode: potassium; anode: oxygen'],
      answer: 0,
      misconception: {
        1: 'The cathode is negative, so it attracts the positive K<sup>+</sup> ions, which gain electrons there.',
        2: 'There is no water in a molten salt, so there is nothing to form hydrogen. Only K<sup>+</sup> and Br<sup>−</sup> are present.',
        3: 'A molten salt has no water, so oxygen cannot form. The only anions are Br<sup>−</sup>.'
      },
      hints: ['A molten salt contains only its own ions. Which ion goes to the negative electrode?'],
      solution: '<p>K<sup>+</sup> ions move to the cathode (−) and are reduced: ' + c('K+ + e- -> K') + '. Br<sup>−</sup> ions move to the anode (+) and are oxidized: ' + c('2Br- -> Br2 + 2e-') + '. So <strong>potassium at the cathode and bromine at the anode</strong>.</p>'
    },
    {
      id: 'r3-2-q012', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.2.9',
      stem: '<p>Propan-2-ol is heated with acidified potassium dichromate(VI). What is the organic product?</p>',
      options: ['propanone', 'propanal', 'propanoic acid', 'No reaction: propan-2-ol is not oxidized.'],
      answer: 0,
      misconception: {
        1: 'An aldehyde comes from a primary alcohol. Propan-2-ol is secondary: its OH is on the middle carbon.',
        2: 'A carboxylic acid comes from a primary alcohol heated under reflux. A secondary alcohol stops at the ketone.',
        3: 'Tertiary alcohols are not oxidized. Propan-2-ol is secondary: its C–OH carbon has one H atom, so it can be oxidized.'
      },
      hints: ['Is propan-2-ol primary, secondary or tertiary?'],
      solution: '<p>Propan-2-ol is a secondary alcohol, so it is oxidized to a ketone: ' + c('CH3CH(OH)CH3 + [O] -> CH3COCH3 + H2O') + '. The product is <strong>propanone</strong>.</p>'
    },
    {
      id: 'r3-2-q013', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.2.11',
      stem: '<p>Ethene and hydrogen are passed over a heated nickel catalyst. What is the product?</p>',
      options: ['ethane', 'ethanol', 'ethyne', 'poly(ethene)'],
      answer: 0,
      misconception: {
        1: 'Ethanol forms when ethene reacts with water (steam), not with hydrogen.',
        2: 'Ethyne has a triple bond: it is more unsaturated than ethene. Adding hydrogen lowers the degree of unsaturation.',
        3: 'Poly(ethene) forms when ethene molecules add to each other. With hydrogen, H<sub>2</sub> adds across the double bond.'
      },
      hints: ['Hydrogen adds across the C=C double bond.'],
      solution: '<p>' + c('CH2=CH2 + H2 -> CH3CH3') + '. Hydrogen adds across the double bond and the product is <strong>ethane</strong>. Ethene has been reduced.</p>'
    },
    {
      id: 'r3-2-q014', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.2.10',
      stem: '<p>Propanone is reduced by a source of hydride ions. What is the product?</p>',
      options: ['propan-2-ol', 'propan-1-ol', 'propanal', 'propanoic acid'],
      answer: 0,
      misconception: {
        1: 'The C=O group in propanone is on the middle carbon. The OH ends up on that same carbon.',
        2: 'Propanal is an isomer of propanone, not a reduction product. Reduction adds hydrogen.',
        3: 'Propanoic acid would be an oxidation product, and propanone cannot give it anyway.'
      },
      hints: ['A ketone is reduced to which type of alcohol?'],
      solution: '<p>A ketone is reduced to a secondary alcohol: ' + c('CH3COCH3 + 2[H] -> CH3CH(OH)CH3') + '. The product is <strong>propan-2-ol</strong>.</p>'
    },
    {
      id: 'r3-2-q015', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.2.6',
      stem: '<p>How do electrons move in a working voltaic cell?</p>',
      options: ['from the anode to the cathode through the external wire', 'from the cathode to the anode through the external wire', 'from the anode to the cathode through the salt bridge', 'through the solutions from one electrode to the other'],
      answer: 0,
      misconception: {
        1: 'Electrons are released by oxidation at the anode, so they leave from the anode.',
        2: 'Electrons never travel through the salt bridge. Ions move in the salt bridge.',
        3: 'Electrons cannot travel through a solution. In the solutions the charge is carried by ions.'
      },
      hints: ['Where are electrons released, and what can carry electrons?'],
      solution: '<p>Oxidation at the anode releases electrons. They flow <strong>through the external wire to the cathode</strong>, where they are used in reduction. Ions, not electrons, move in the solutions and in the salt bridge.</p>'
    },
    {
      id: 'r3-2-q016', level: 'sl', tier: 'foundation', type: 'order', marks: 1,
      syllabus: 'Reactivity 3.2.2',
      stem: '<p>Put these steps for writing a half-equation in acidic solution in the correct order.</p>',
      options: [
        'Write the species that changes and what it becomes.',
        'Balance the atoms other than oxygen and hydrogen.',
        'Balance oxygen by adding H<sub>2</sub>O.',
        'Balance hydrogen by adding H<sup>+</sup>.',
        'Balance the charge by adding electrons.'
      ],
      hints: ['Adding H<sub>2</sub>O brings in hydrogen atoms too. So which comes first, the water or the H<sup>+</sup>?'],
      solution: '<p>Species → other atoms → O with H<sub>2</sub>O → H with H<sup>+</sup> → charge with e<sup>−</sup>. Water must be added before H<sup>+</sup>, because water adds hydrogen atoms that the H<sup>+</sup> step then balances. Electrons always come last.</p>'
    },

    /* ------------------------------------------------------------------ EXAM */
    {
      id: 'r3-2-q017', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.2.1',
      stem: '<p>Which reaction is <strong>not</strong> a redox reaction?</p>',
      options: [c('2Mg + O2 -> 2MgO'), c('Cl2 + 2KI -> 2KCl + I2'), c('CaCO3 -> CaO + CO2'), c('Zn + CuSO4 -> ZnSO4 + Cu')],
      answer: 2,
      misconception: {
        0: 'Mg goes from 0 to +2 and O from 0 to −2: this is redox. Any reaction of an element that ends up in a compound is redox.',
        1: 'Cl goes from 0 to −1 and I from −1 to 0: this is redox.',
        3: 'Zn goes from 0 to +2 and Cu from +2 to 0: this is redox.'
      },
      hints: ['Assign oxidation states on both sides of each equation.', 'Look for the one in which no oxidation state changes.'],
      solution: '<p>In ' + c('CaCO3 -> CaO + CO2') + ', Ca stays +2, C stays +4 and O stays −2. No oxidation state changes, so it is <strong>not redox</strong> (it is a thermal decomposition). In each of the other reactions an element becomes part of a compound or the reverse, so oxidation states change.</p>'
    },
    {
      id: 'r3-2-q018', level: 'sl', tier: 'exam', type: 'numeric', marks: 1,
      syllabus: 'Reactivity 3.2.2',
      stem: '<p>Dichromate(VI) ions are reduced to chromium(III) ions in acidic solution. Deduce the balanced half-equation. How many H<sup>+</sup> ions appear in it?</p>',
      answer: 14, tolerance: { abs: 0.1 },
      hints: ['Two Cr atoms on the left means 2Cr<sup>3+</sup> on the right. Then balance 7 O atoms with water.', '7H<sub>2</sub>O on the right contains 14 H atoms.'],
      solution: m(['Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> → 2Cr<sup>3+</sup>', 'Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> → 2Cr<sup>3+</sup> + 7H<sub>2</sub>O', 'Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> + 14H<sup>+</sup> → 2Cr<sup>3+</sup> + 7H<sub>2</sub>O', 'Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> + 14H<sup>+</sup> + 6e<sup>−</sup> → 2Cr<sup>3+</sup> + 7H<sub>2</sub>O']) + '<p>There are <strong>14</strong> H<sup>+</sup> ions. Charge check: −2 + 14 − 6 = +6 on the left, and 2(+3) = +6 on the right.</p>'
    },
    {
      id: 'r3-2-q019', level: 'sl', tier: 'exam', type: 'short', marks: 3,
      syllabus: 'Reactivity 3.2.2',
      stem: '<p>Acidified manganate(VII) ions, ' + c('MnO4-') + ', oxidize ethanedioate ions, ' + c('C2O4^2-') + ', to carbon dioxide. The manganese is reduced to ' + c('Mn^2+') + '.</p><p>Deduce the two half-equations and the overall ionic equation.</p>',
      answer: '<p>Reduction: ' + c('MnO4- + 8H+ + 5e- -> Mn^2+ + 4H2O') + '</p><p>Oxidation: ' + c('C2O4^2- -> 2CO2 + 2e-') + '</p><p>Overall (×2 and ×5, 10 electrons): ' + c('2MnO4- + 16H+ + 5C2O4^2- -> 2Mn^2+ + 10CO2 + 8H2O') + '</p>',
      markscheme: [
        'Reduction half-equation correct, with 8H<sup>+</sup>, 5e<sup>−</sup> and 4H<sub>2</sub>O.',
        'Oxidation half-equation correct: C<sub>2</sub>O<sub>4</sub><sup>2−</sup> → 2CO<sub>2</sub> + 2e<sup>−</sup>.',
        'Overall equation with the electrons cancelled: 2 : 16 : 5 → 2 : 10 : 8.'
      ],
      hints: ['Balance each half-equation separately: atoms, O with H<sub>2</sub>O, H with H<sup>+</sup>, charge with e<sup>−</sup>.', 'The reduction uses 5e<sup>−</sup> and the oxidation releases 2e<sup>−</sup>. The lowest common multiple is 10.'],
      solution: '<p>Multiply the reduction by 2 and the oxidation by 5, so both involve 10 electrons. Add and cancel the electrons:</p>' + m(['2MnO<sub>4</sub><sup>−</sup> + 16H<sup>+</sup> + 10e<sup>−</sup> → 2Mn<sup>2+</sup> + 8H<sub>2</sub>O', '5C<sub>2</sub>O<sub>4</sub><sup>2−</sup> → 10CO<sub>2</sub> + 10e<sup>−</sup>', '2MnO<sub>4</sub><sup>−</sup> + 16H<sup>+</sup> + 5C<sub>2</sub>O<sub>4</sub><sup>2−</sup> → 2Mn<sup>2+</sup> + 10CO<sub>2</sub> + 8H<sub>2</sub>O']) + '<p>Check the charge: 2(−1) + 16 + 5(−2) = +4 on the left; 2(+2) = +4 on the right.</p>'
    },
    {
      id: 'r3-2-q020', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.2.2',
      stem: '<p>Which half-equation shows the oxidation of sulfur dioxide to sulfate ions in acidic solution?</p>',
      options: [c('SO2 + 2H2O -> SO4^2- + 4H+ + 2e-'), c('SO2 + 2H2O + 2e- -> SO4^2- + 4H+'), c('SO2 + 2H2O -> SO4^2- + 4H+ + 4e-'), c('SO2 + 4OH- -> SO4^2- + 2H2O + 2e-')],
      answer: 0,
      misconception: {
        1: 'In an oxidation, electrons are lost, so they appear on the product side. Here the charge does not balance either: −2 on the left, +2 on the right.',
        2: 'Count the charge: 0 on the left, but −2 + 4 − 4 = −2 on the right. Only 2 electrons are needed.',
        3: 'This is balanced for alkaline solution, using OH<sup>−</sup>. The question says acidic solution, so use H<sub>2</sub>O and H<sup>+</sup>.'
      },
      hints: ['S goes from +4 to +6. How many electrons is that?', 'Check the total charge on each side.'],
      solution: '<p>S goes from +4 in SO<sub>2</sub> to +6 in SO<sub>4</sub><sup>2−</sup>, so 2 electrons are lost. Add 2H<sub>2</sub>O for oxygen and 4H<sup>+</sup> for hydrogen. Charge: 0 on the left; −2 + 4 − 2 = 0 on the right. The answer is ' + c('SO2 + 2H2O -> SO4^2- + 4H+ + 2e-') + '.</p>'
    },
    {
      id: 'r3-2-q021', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.2.3',
      stem: '<p>Four metals, W, X, Y and Z, were each added to solutions of the nitrates of the other three metals. The results were:</p><ul><li>Y reacted with all three solutions.</li><li>X reacted with the solutions of W and of Z.</li><li>W reacted only with the solution of Z.</li><li>Z did not react with any solution.</li></ul><p>What is the order of reactivity, most reactive first?</p>',
      options: ['Y &gt; X &gt; W &gt; Z', 'Z &gt; W &gt; X &gt; Y', 'Y &gt; W &gt; X &gt; Z', 'X &gt; Y &gt; W &gt; Z'],
      answer: 0,
      misconception: {
        1: 'This is the right sequence backwards. A metal that displaces many others is the most reactive, not the least.',
        2: 'X displaces W, so X must be more reactive than W.',
        3: 'Y displaces X from its solution, so Y is more reactive than X.'
      },
      hints: ['A metal displaces another metal from a solution of its ions only if it is more reactive.', 'Count how many solutions each metal reacts with.'],
      solution: '<p>Y reacts with 3 solutions, X with 2, W with 1 and Z with none. So the activity series is <strong>Y &gt; X &gt; W &gt; Z</strong>.</p>'
    },
    {
      id: 'r3-2-q022', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.2.3',
      stem: '<p>Which mixture reacts?</p>',
      options: ['bromine water and potassium iodide solution', 'iodine solution and potassium bromide solution', 'bromine water and potassium chloride solution', 'copper and zinc sulfate solution'],
      answer: 0,
      misconception: {
        1: 'Iodine is lower in group 17 than bromine. It is the weaker oxidizing agent, so it cannot oxidize Br<sup>−</sup> ions.',
        2: 'Bromine is lower in group 17 than chlorine, so it cannot oxidize Cl<sup>−</sup> ions.',
        3: 'Copper is less reactive than zinc, so it cannot displace zinc from its solution.'
      },
      hints: ['A halogen oxidizes the halide ions of halogens below it in group 17.', 'A metal displaces only metals below it in the activity series.'],
      solution: '<p>Bromine is above iodine in group 17, so it oxidizes iodide ions: ' + c('Br2 + 2I- -> 2Br- + I2') + '. The solution turns brown as iodine forms. None of the other mixtures reacts.</p>'
    },
    {
      id: 'r3-2-q023', level: 'sl', tier: 'exam', type: 'short', marks: 2,
      syllabus: 'Reactivity 3.2.3',
      stem: '<p>Explain why chlorine is a stronger oxidizing agent than iodine.</p>',
      answer: '<p>A chlorine atom is smaller than an iodine atom: it has fewer occupied electron shells. An electron gained by chlorine goes into a shell closer to the nucleus, with less shielding, so it is attracted more strongly. Chlorine therefore gains electrons (is reduced) more readily.</p>',
      markscheme: [
        'Chlorine atoms are smaller / have fewer shells, so the electron gained is closer to the nucleus (or less shielded).',
        'So there is a stronger attraction for the electron, and chlorine is reduced (gains electrons) more easily.'
      ],
      hints: ['An oxidizing agent gains electrons.', 'Compare the size of the two atoms and the distance of the incoming electron from the nucleus.'],
      solution: '<p>Being a strong oxidizing agent means gaining electrons easily. Chlorine has fewer occupied shells than iodine, so the incoming electron is closer to the nucleus and less shielded. The attraction is stronger, so chlorine is reduced more easily.</p>'
    },
    {
      id: 'r3-2-q024', level: 'sl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 3.2.4',
      stem: '<p>0.486 g of magnesium ribbon reacts completely with excess dilute hydrochloric acid:</p><p>' + c('Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)') + '</p><p>Calculate the volume of hydrogen produced, in dm<sup>3</sup>, measured at STP.</p>',
      answer: 0.45381, tolerance: '1%', sigfigs: 3, unit: 'dm3',
      hints: ['Find the amount of Mg using M = 24.31 g mol<sup>−1</sup>.', '1 mol of Mg gives 1 mol of H<sub>2</sub>. The molar volume at STP is 22.7 dm<sup>3</sup> mol<sup>−1</sup>.'],
      solution: m(['<i>n</i>(Mg) = 0.486 g / 24.31 g mol<sup>−1</sup> = 0.019992 mol', '<i>n</i>(H<sub>2</sub>) = <i>n</i>(Mg) = 0.019992 mol', '<i>V</i> = 0.019992 mol × 22.7 dm<sup>3</sup> mol<sup>−1</sup> = <b>0.454 dm<sup>3</sup></b>'])
    },
    {
      id: 'r3-2-q025', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.2.4',
      stem: '<p>Which is the ionic equation for the reaction of aluminium with dilute hydrochloric acid?</p>',
      options: [c('2Al + 6H+ -> 2Al^3+ + 3H2'), c('Al + 3H+ -> Al^3+ + 3H'), c('Al + 2H+ -> Al^2+ + H2'), c('2Al + 6HCl -> 2AlCl3 + 3H2')],
      answer: 0,
      misconception: {
        1: 'Hydrogen is released as H<sub>2</sub> molecules, not as separate atoms.',
        2: 'Aluminium is in group 13 and forms Al<sup>3+</sup> ions, not Al<sup>2+</sup>.',
        3: 'This is balanced, but it is the full equation. An ionic equation leaves out the spectator Cl<sup>−</sup> ions.'
      },
      hints: ['Aluminium forms Al<sup>3+</sup>. Chloride ions do not change, so leave them out.'],
      solution: '<p>Each Al loses 3 electrons and each H<sub>2</sub> needs 2. So 2Al (6 e<sup>−</sup>) reduce 6H<sup>+</sup> to 3H<sub>2</sub>: ' + c('2Al + 6H+ -> 2Al^3+ + 3H2') + '. Cl<sup>−</sup> is a spectator ion.</p>'
    },
    {
      id: 'r3-2-q026', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.2.5',
      stem: '<p>What are the signs of the anode in a voltaic cell and in an electrolytic cell?</p>',
      options: ['voltaic: negative; electrolytic: positive', 'voltaic: positive; electrolytic: negative', 'negative in both', 'positive in both'],
      answer: 0,
      misconception: {
        1: 'This is the wrong way round. In a voltaic cell the anode releases electrons into the wire, so it is negative.',
        2: 'In an electrolytic cell the anode is connected to the positive terminal of the supply, to pull electrons from the anions.',
        3: 'In a voltaic cell, oxidation at the anode pushes electrons out into the wire, making it the negative electrode.'
      },
      hints: ['In both cells the anode is where oxidation happens. In which cell does the anode push electrons out, and in which is electron removal forced by the power supply?'],
      solution: '<p>Voltaic: oxidation at the anode releases electrons into the wire, so it is <strong>negative</strong>. Electrolytic: the power supply pulls electrons away from the anode, which is connected to the positive terminal, so it is <strong>positive</strong>.</p>'
    },
    {
      id: 'r3-2-q027', level: 'sl', tier: 'exam', type: 'multi', marks: 2,
      syllabus: 'Reactivity 3.2.6',
      stem: '<p>A voltaic cell is made from a nickel electrode in ' + c('Ni^2+(aq)') + ' and a silver electrode in ' + c('Ag+(aq)') + ', joined by a wire and a salt bridge of ' + c('KNO3(aq)') + '. Nickel is above silver in the activity series. Which statements are correct? Select all that apply.</p>',
      options: ['Nickel is the anode.', 'Electrons flow from the silver electrode to the nickel electrode in the wire.', 'The mass of the silver electrode increases.', 'Nitrate ions in the salt bridge move towards the nickel half-cell.', 'Silver ions are oxidized.'],
      answer: [0, 2, 3],
      misconception: {
        1: 'Nickel is oxidized and releases electrons, so electrons flow from nickel to silver.',
        4: 'Silver ions gain electrons: Ag<sup>+</sup> + e<sup>−</sup> → Ag. That is reduction.'
      },
      hints: ['The more reactive metal is oxidized and is the anode.', 'Positive Ni<sup>2+</sup> ions build up in the anode compartment. Which ions from the salt bridge balance them?'],
      solution: '<p>Ni is more reactive, so it is oxidized at the anode: ' + c('Ni -> Ni^2+ + 2e-') + '. Electrons flow through the wire to silver, where ' + c('Ag+ + e- -> Ag') + ' deposits silver, so its mass increases. NO<sub>3</sub><sup>−</sup> ions move towards the nickel half-cell to balance the new Ni<sup>2+</sup> ions.</p>'
    },
    {
      id: 'r3-2-q028', level: 'sl', tier: 'exam', type: 'short', marks: 4,
      syllabus: 'Reactivity 3.2.6',
      stem: '<p>A voltaic cell is made from a zinc electrode in zinc sulfate solution and a copper electrode in copper(II) sulfate solution, joined by a wire and a salt bridge.</p><p>(a) Write the half-equation at each electrode. [2]</p><p>(b) State the direction of electron flow in the wire. [1]</p><p>(c) State the purpose of the salt bridge. [1]</p>',
      answer: '<p>(a) Anode (zinc): ' + c('Zn -> Zn^2+ + 2e-') + '. Cathode (copper): ' + c('Cu^2+ + 2e- -> Cu') + '.</p><p>(b) From the zinc electrode to the copper electrode.</p><p>(c) It lets ions move between the half-cells, which completes the circuit and keeps each solution electrically neutral.</p>',
      markscheme: [
        'Zn → Zn<sup>2+</sup> + 2e<sup>−</sup> at the zinc electrode (anode).',
        'Cu<sup>2+</sup> + 2e<sup>−</sup> → Cu at the copper electrode (cathode).',
        'Electrons flow from Zn to Cu through the wire.',
        'Salt bridge: allows ions to flow / completes the circuit / maintains electrical neutrality of the solutions.'
      ],
      hints: ['Zinc is above copper in the activity series.', 'Electrons cannot pass through solutions. So what moves in the salt bridge?'],
      solution: '<p>Zinc is more reactive, so it is oxidized (anode, negative). Copper(II) ions are reduced at the copper cathode. Electrons travel in the wire from zinc to copper. The salt bridge allows ions (not electrons) to move, completing the circuit and balancing the charges in the two solutions.</p>'
    },
    {
      id: 'r3-2-q029', level: 'sl', tier: 'exam', type: 'short', marks: 2,
      syllabus: 'Reactivity 3.2.7',
      stem: '<p>In a lead–acid battery, one electrode reaction during discharge is:</p><p>' + c('Pb(s) + SO4^2-(aq) -> PbSO4(s) + 2e-') + '</p><p>Deduce the equation for the reaction at this electrode when the battery is being charged, and state whether it is now the anode or the cathode.</p>',
      answer: '<p>' + c('PbSO4(s) + 2e- -> Pb(s) + SO4^2-(aq)') + '. This is a reduction, so during charging this electrode is the <strong>cathode</strong>.</p>',
      markscheme: [
        'The equation reversed: PbSO<sub>4</sub> + 2e<sup>−</sup> → Pb + SO<sub>4</sub><sup>2−</sup>.',
        'Cathode, because reduction now takes place there.'
      ],
      hints: ['Charging reverses each electrode reaction.', 'Electrons are now gained at this electrode. What is that process called?'],
      solution: '<p>Charging forces the discharge reactions to run backwards using electrical energy. The oxidation of Pb becomes the reduction of PbSO<sub>4</sub>: ' + c('PbSO4 + 2e- -> Pb + SO4^2-') + '. Reduction happens at the cathode, so this electrode, the anode during discharge, is the cathode during charging.</p>'
    },
    {
      id: 'r3-2-q030', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.2.7',
      stem: '<p>What is an advantage of a secondary (rechargeable) cell compared with a primary cell?</p>',
      options: ['It can be recharged and used many times, so fewer cells are thrown away.', 'It produces electricity without a chemical reaction.', 'It never needs to be replaced.', 'It runs for as long as fuel is supplied to it.'],
      answer: 0,
      misconception: {
        1: 'Every cell, primary or secondary, produces electricity from a redox reaction.',
        2: 'A secondary cell can be recharged many times, but its performance falls over many cycles and it is eventually replaced.',
        3: 'That describes a fuel cell, which uses a continuous supply of fuel.'
      },
      hints: ['What does "rechargeable" let you do?'],
      solution: '<p>A secondary cell’s reactions can be reversed by applying electrical energy, so it is <strong>recharged and reused</strong>. That means less waste and lower long-term cost, although it usually costs more to buy and its capacity falls with use.</p>'
    },
    {
      id: 'r3-2-q031', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.2.8',
      stem: '<p>Why does molten sodium chloride conduct electricity although solid sodium chloride does not?</p>',
      options: ['In the molten salt the ions are free to move.', 'In the molten salt the electrons are free to move.', 'Melting breaks the molecules into ions.', 'The solid contains no ions.'],
      answer: 0,
      misconception: {
        1: 'Electrons do not travel through the melt. The current in a molten salt is carried by moving ions.',
        2: 'Sodium chloride is ionic in the solid too. It has no molecules; melting only lets the ions move.',
        3: 'Solid sodium chloride is made of ions, but they are held in fixed positions in the lattice.'
      },
      hints: ['What carries the charge in the melt? What stops it moving in the solid?'],
      solution: '<p>Both the solid and the melt are made of Na<sup>+</sup> and Cl<sup>−</sup> ions. In the solid they are fixed in the lattice. In the melt the <strong>ions are mobile</strong>, so they move to the electrodes and carry the current.</p>'
    },
    {
      id: 'r3-2-q032', level: 'sl', tier: 'exam', type: 'short', marks: 3,
      syllabus: 'Reactivity 3.2.8',
      stem: '<p>Molten lead(II) bromide is electrolysed using graphite electrodes.</p><p>Write the half-equation at each electrode and state which electrode is connected to the negative terminal of the power supply.</p>',
      answer: '<p>Cathode: ' + c('Pb^2+ + 2e- -> Pb') + '. Anode: ' + c('2Br- -> Br2 + 2e-') + '. The cathode is connected to the negative terminal.</p>',
      markscheme: [
        'Cathode: Pb<sup>2+</sup> + 2e<sup>−</sup> → Pb.',
        'Anode: 2Br<sup>−</sup> → Br<sub>2</sub> + 2e<sup>−</sup> (accept Br<sup>−</sup> → ½Br<sub>2</sub> + e<sup>−</sup>).',
        'The cathode (where lead forms) is negative.'
      ],
      hints: ['Positive ions go to the negative electrode.', 'Bromine is diatomic.'],
      solution: '<p>Pb<sup>2+</sup> ions move to the negative electrode (cathode) and are reduced to molten lead. Br<sup>−</sup> ions move to the positive electrode (anode) and are oxidized to bromine, seen as brown vapour.</p>'
    },
    {
      id: 'r3-2-q033', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.2.9',
      stem: '<p>Which method gives the best yield of ethanal from ethanol?</p>',
      options: ['Warm with acidified potassium dichromate(VI) and distil off the product as it forms.', 'Heat with acidified potassium dichromate(VI) under reflux.', 'Heat with hydrogen and a nickel catalyst.', 'Heat under reflux with excess oxidizing agent, then distil.'],
      answer: 0,
      misconception: {
        1: 'Under reflux the ethanal stays in the flask and is oxidized further to ethanoic acid.',
        2: 'Hydrogen and nickel bring about reduction (hydrogenation), not oxidation.',
        3: 'Reflux with excess oxidizing agent converts ethanol all the way to ethanoic acid before you distil.'
      },
      hints: ['Ethanal can be oxidized further. How do you stop that from happening?'],
      solution: '<p>Ethanal (boiling point 20 °C) is more volatile than ethanol. If it is <strong>distilled off as soon as it forms</strong>, it leaves the oxidizing mixture before it can be oxidized to ethanoic acid.</p>'
    },
    {
      id: 'r3-2-q034', level: 'sl', tier: 'exam', type: 'short', marks: 3,
      syllabus: 'Reactivity 3.2.9',
      stem: '<p>Butan-1-ol is heated under reflux with excess acidified potassium dichromate(VI).</p><p>Write equations, using [O] for the oxidizing agent, for the two steps of the oxidation, and name the final organic product.</p>',
      answer: '<p>' + c('CH3CH2CH2CH2OH + [O] -> CH3CH2CH2CHO + H2O') + '</p><p>' + c('CH3CH2CH2CHO + [O] -> CH3CH2CH2COOH') + '</p><p>Final product: butanoic acid.</p>',
      markscheme: [
        'Step 1: butan-1-ol + [O] → butanal + H<sub>2</sub>O, balanced.',
        'Step 2: butanal + [O] → butanoic acid, balanced.',
        'Final product named: butanoic acid.'
      ],
      hints: ['A primary alcohol is oxidized first to an aldehyde, then to a carboxylic acid.', 'The first step removes two H atoms, which end up in water. The second adds one O atom.'],
      solution: '<p>Butan-1-ol is primary. Under reflux the intermediate butanal stays in the flask and is oxidized further. The final product is <strong>butanoic acid</strong>. Overall: ' + c('CH3CH2CH2CH2OH + 2[O] -> CH3CH2CH2COOH + H2O') + '. The orange dichromate turns green.</p>'
    },
    {
      id: 'r3-2-q035', level: 'sl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 3.2.11',
      stem: '<p>0.150 mol of propyne, ' + c('CH3C≡CH') + ', is completely hydrogenated to propane. Calculate the volume of hydrogen needed, in dm<sup>3</sup>, at STP.</p>',
      answer: 6.81, tolerance: '1%', sigfigs: 3, unit: 'dm3',
      hints: ['A triple bond contains two π bonds. How many moles of H<sub>2</sub> does one mole of an alkyne need to become an alkane?', 'Use V = n × 22.7 dm<sup>3</sup> mol<sup>−1</sup>.'],
      solution: m(['CH<sub>3</sub>C≡CH + 2H<sub>2</sub> → CH<sub>3</sub>CH<sub>2</sub>CH<sub>3</sub>', '<i>n</i>(H<sub>2</sub>) = 2 × 0.150 mol = 0.300 mol', '<i>V</i> = 0.300 mol × 22.7 dm<sup>3</sup> mol<sup>−1</sup> = <b>6.81 dm<sup>3</sup></b>'])
    },
    {
      id: 'r3-2-q036', level: 'sl', tier: 'exam', type: 'order', marks: 2,
      syllabus: 'Reactivity 3.2.3',
      stem: '<p>A student tested four metals, P, Q, R and S, with solutions of each other’s ions:</p><ul><li>R displaced P from a solution of P ions.</li><li>P displaced Q from a solution of Q ions.</li><li>Q displaced S from a solution of S ions.</li><li>S did not displace any of the others.</li></ul><p>Put the metals in order of reactivity, most reactive first.</p>',
      options: ['R', 'P', 'Q', 'S'],
      hints: ['A metal that displaces another is more reactive than it.', 'Chain the results: R &gt; P, P &gt; Q, Q &gt; S.'],
      solution: '<p>R &gt; P (R displaces P), P &gt; Q and Q &gt; S. So the order is <strong>R, P, Q, S</strong>.</p>'
    },

    /* ------------------------------------------------------------------ CHALLENGE */
    {
      id: 'r3-2-q037', level: 'sl', tier: 'challenge', type: 'numeric', marks: 1,
      syllabus: 'Reactivity 3.2.1',
      stem: '<p>Iodine oxidizes thiosulfate ions, ' + c('S2O3^2-') + ', to tetrathionate ions, ' + c('S4O6^2-') + '. Deduce the average oxidation state of sulfur in ' + c('S4O6^2-') + '. Give the answer as a decimal number with its sign.</p>',
      answer: 2.5, tolerance: { abs: 0.01 },
      hints: ['The oxidation states add up to the charge, −2.', '4x + 6(−2) = −2.'],
      solution: m(['4<i>x</i> + 6(−2) = −2', '4<i>x</i> = +10', '<i>x</i> = <b>+2.5</b>']) + '<p>A non-integer value is an average: the four sulfur atoms are not all in the same environment. In ' + c('S2O3^2-') + ' the average is +2, so sulfur is oxidized from +2 to +2.5.</p>'
    },
    {
      id: 'r3-2-q038', level: 'sl', tier: 'challenge', type: 'order', marks: 2,
      syllabus: 'Reactivity 3.2.9',
      stem: '<p>Put these one-carbon compounds in order of the oxidation state of the carbon atom, lowest first. (Each step is an oxidation.)</p>',
      options: ['methane, ' + c('CH4'), 'methanol, ' + c('CH3OH'), 'methanal, ' + c('HCHO'), 'methanoic acid, ' + c('HCOOH'), 'carbon dioxide, ' + c('CO2')],
      hints: ['Use H = +1 and O = −2 and solve for C in each.', 'Each extra O, or each two H atoms removed, raises the carbon by 2.'],
      solution: m(['CH<sub>4</sub>: <i>x</i> + 4 = 0, <i>x</i> = −4', 'CH<sub>3</sub>OH: <i>x</i> + 4 − 2 = 0, <i>x</i> = −2', 'HCHO: <i>x</i> + 2 − 2 = 0, <i>x</i> = 0', 'HCOOH: <i>x</i> + 2 − 4 = 0, <i>x</i> = +2', 'CO<sub>2</sub>: <i>x</i> − 4 = 0, <i>x</i> = +4']) + '<p>Alcohol → aldehyde → carboxylic acid is a series of oxidations, which is why these reactions use an oxidizing agent such as acidified dichromate.</p>'
    },
    {
      id: 'r3-2-q039', level: 'sl', tier: 'challenge', type: 'short', marks: 3,
      syllabus: 'Reactivity 3.2.2',
      stem: '<p>In acidic solution, bromate(V) ions, ' + c('BrO3-') + ', oxidize iodide ions to iodine and are themselves reduced to bromide ions.</p><p>Deduce the two half-equations and the overall ionic equation.</p>',
      answer: '<p>Reduction: ' + c('BrO3- + 6H+ + 6e- -> Br- + 3H2O') + '</p><p>Oxidation: ' + c('2I- -> I2 + 2e-') + '</p><p>Overall: ' + c('BrO3- + 6H+ + 6I- -> Br- + 3I2 + 3H2O') + '</p>',
      markscheme: [
        'BrO<sub>3</sub><sup>−</sup> + 6H<sup>+</sup> + 6e<sup>−</sup> → Br<sup>−</sup> + 3H<sub>2</sub>O.',
        '2I<sup>−</sup> → I<sub>2</sub> + 2e<sup>−</sup>.',
        'Overall: BrO<sub>3</sub><sup>−</sup> + 6H<sup>+</sup> + 6I<sup>−</sup> → Br<sup>−</sup> + 3I<sub>2</sub> + 3H<sub>2</sub>O.'
      ],
      hints: ['Br goes from +5 to −1: that is 6 electrons.', 'Multiply the iodide half-equation by 3.'],
      solution: '<p>Bromate: one Br each side; 3 O need 3H<sub>2</sub>O on the right; 6H<sup>+</sup> on the left; charge −1 + 6 = +5 on the left and −1 on the right, so add 6e<sup>−</sup> to the left. Iodide releases 2e<sup>−</sup> per I<sub>2</sub>, so multiply by 3 and add. Charge check: −1 + 6 − 6 = −1 on the left and −1 on the right.</p>'
    },
    {
      id: 'r3-2-q040', level: 'sl', tier: 'challenge', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.2.9',
      stem: '<p>Ethanol is oxidized to ethanoic acid by acidified dichromate(VI), which is reduced to ' + c('Cr^3+') + '. The half-equations are:</p><p>' + c('Cr2O7^2- + 14H+ + 6e- -> 2Cr^3+ + 7H2O') + '</p><p>' + c('CH3CH2OH + H2O -> CH3COOH + 4H+ + 4e-') + '</p><p>What is the mole ratio of dichromate(VI) ions to ethanol in the overall equation?</p>',
      options: ['2 : 3', '3 : 2', '1 : 1', '1 : 3'],
      answer: 0,
      misconception: {
        1: 'This is the right pair of numbers the wrong way round. Dichromate takes 6 electrons each and ethanol gives 4, so fewer dichromate ions are needed.',
        2: 'The two half-equations transfer different numbers of electrons, 6 and 4, so they cannot combine 1 : 1.',
        3: 'This is the ratio for an oxidation to ethanal (2 electrons per ethanol). Here ethanol releases 4 electrons.'
      },
      hints: ['Find the lowest common multiple of 6 and 4.'],
      solution: '<p>The lowest common multiple of 6 and 4 is 12. So 2Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> accept 12e<sup>−</sup>, and 3CH<sub>3</sub>CH<sub>2</sub>OH release 12e<sup>−</sup>. The ratio is <strong>2 : 3</strong>: ' + c('2Cr2O7^2- + 3CH3CH2OH + 16H+ -> 4Cr^3+ + 3CH3COOH + 11H2O') + '.</p>'
    },
    {
      id: 'r3-2-q041', level: 'sl', tier: 'challenge', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 3.2.4',
      stem: '<p>A 2.00 g sample of a powder of zinc and copper is added to excess dilute hydrochloric acid. When the reaction stops, 0.512 dm<sup>3</sup> of hydrogen has been collected, measured at STP. Calculate the percentage by mass of zinc in the powder.</p>',
      answer: 73.733, tolerance: '1%', sigfigs: 3, unit: '%',
      hints: ['Only one of the two metals reacts with the acid. Which one?', 'Find n(H<sub>2</sub>) using 22.7 dm<sup>3</sup> mol<sup>−1</sup>. Each Zn gives one H<sub>2</sub>.'],
      solution: m(['Zn + 2HCl → ZnCl<sub>2</sub> + H<sub>2</sub>; copper does not react', '<i>n</i>(H<sub>2</sub>) = 0.512 dm<sup>3</sup> / 22.7 dm<sup>3</sup> mol<sup>−1</sup> = 0.022555 mol = <i>n</i>(Zn)', '<i>m</i>(Zn) = 0.022555 mol × 65.38 g mol<sup>−1</sup> = 1.4747 g', '% Zn = 1.4747 g / 2.00 g × 100 = <b>73.7 %</b>'])
    },
    {
      id: 'r3-2-q042', level: 'sl', tier: 'challenge', type: 'multi', marks: 2,
      syllabus: 'Reactivity 3.2.7',
      stem: '<p>Which statements about charging a secondary cell are correct? Select all that apply.</p>',
      options: ['The electrode that was the anode during discharge becomes the cathode.', 'Charging is non-spontaneous, so it needs an external source of electrical energy.', 'Each electrode reaction runs in the reverse direction to discharge.', 'Charging converts chemical energy into electrical energy.', 'Oxidation still happens at the same electrode as during discharge.'],
      answer: [0, 1, 2],
      misconception: {
        3: 'That describes discharge. Charging stores energy: electrical energy is converted into chemical energy.',
        4: 'Every electrode reaction is reversed, so the electrode where oxidation happened now has reduction.'
      },
      hints: ['During charging, the cell behaves as an electrolytic cell.'],
      solution: '<p>Charging reverses both electrode reactions using electrical energy from outside. The electrode that was oxidized during discharge is now reduced, so it becomes the cathode. Electrical energy is stored as chemical energy.</p>'
    },
    {
      id: 'r3-2-q043', level: 'sl', tier: 'challenge', type: 'short', marks: 3,
      syllabus: 'Reactivity 3.2.10',
      stem: '<p>X, Y and Z are three isomers with the formula ' + c('C4H10O') + '. They are all alcohols.</p><ul><li>X is oxidized by hot acidified dichromate(VI) to ' + c('C4H8O') + ', which is not oxidized further, even under reflux. Reducing this product gives back X.</li><li>Y, heated under reflux with the same reagent, gives a carboxylic acid with an unbranched chain.</li><li>Z does not change the colour of the reagent.</li></ul><p>Identify X, Y and Z.</p>',
      answer: '<p>X: butan-2-ol, ' + c('CH3CH(OH)CH2CH3') + ' (a secondary alcohol, oxidized to butanone).</p><p>Y: butan-1-ol, ' + c('CH3CH2CH2CH2OH') + ' (primary, oxidized to butanoic acid).</p><p>Z: 2-methylpropan-2-ol, ' + c('(CH3)3COH') + ' (tertiary, not oxidized).</p>',
      markscheme: [
        'X is butan-2-ol (secondary, gives the ketone butanone).',
        'Y is butan-1-ol (primary, unbranched chain, gives butanoic acid).',
        'Z is 2-methylpropan-2-ol (tertiary: the dichromate stays orange).'
      ],
      hints: ['A product that cannot be oxidized further, and that is reduced back to a secondary alcohol, is a ketone.', 'Which C<sub>4</sub>H<sub>10</sub>O alcohol has no H atom on the carbon bonded to OH?'],
      solution: '<p>X gives a ketone (C<sub>4</sub>H<sub>8</sub>O) that cannot be oxidized further, so X is secondary: butan-2-ol. Y gives an unbranched carboxylic acid, so it is the unbranched primary alcohol butan-1-ol. Z does not react, so it is tertiary: 2-methylpropan-2-ol. (The fourth isomer, 2-methylpropan-1-ol, is primary but branched.)</p>'
    },
    {
      id: 'r3-2-q044', level: 'sl', tier: 'challenge', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 3.2.11',
      stem: '<p>1.00 mol of a mixture of propene and propyne needs exactly 1.35 mol of hydrogen to convert it completely to propane. Calculate the amount, in mol, of propyne in the mixture.</p>',
      answer: 0.35, tolerance: { abs: 0.005 }, sigfigs: [2, 3], unit: 'mol',
      hints: ['Propene takes 1 mol of H<sub>2</sub> per mole; propyne takes 2.', 'Let the amount of propyne be y. Then 2y + 1(1.00 − y) = 1.35.'],
      solution: m(['2<i>y</i> + (1.00 − <i>y</i>) = 1.35', '<i>y</i> + 1.00 = 1.35', '<i>y</i> = <b>0.350 mol</b> of propyne']) + '<p>The mixture contains 0.350 mol of propyne and 0.650 mol of propene.</p>'
    },
    {
      id: 'r3-2-q045', level: 'sl', tier: 'challenge', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.2.6',
      stem: '<p>A voltaic cell is made from copper in ' + c('Cu^2+(aq)') + ' and an unknown metal M in a solution of its ions. Electrons flow through the wire from the copper electrode to M. What can be deduced?</p>',
      options: ['M is less reactive than copper and is the cathode.', 'M is more reactive than copper and is the anode.', 'M is the anode, because electrons flow towards it.', 'Cu<sup>2+</sup> ions are reduced at the copper electrode.'],
      answer: 0,
      misconception: {
        1: 'Electrons leave the anode. They leave copper here, so copper is the anode and is the more reactive metal.',
        2: 'Electrons flow towards the cathode, where they are used in reduction.',
        3: 'Electrons leave the copper electrode, so copper is oxidized there: Cu → Cu<sup>2+</sup> + 2e<sup>−</sup>.'
      },
      hints: ['Electrons leave the electrode where oxidation happens.'],
      solution: '<p>Electrons leave copper, so copper is oxidized: copper is the anode and the more reactive metal of the pair. M ions are reduced at M, the cathode. So <strong>M is less reactive than copper</strong>; silver would behave like this.</p>'
    },
    {
      id: 'r3-2-q046', level: 'sl', tier: 'challenge', type: 'short', marks: 3,
      syllabus: 'Reactivity 3.2.7',
      stem: '<p>Discuss one advantage and one disadvantage of a hydrogen fuel cell compared with a lithium-ion secondary cell for powering a car, and give one advantage of the secondary cell.</p>',
      answer: '<p>Fuel cell advantage: it can be refuelled quickly and runs for as long as hydrogen is supplied; its only product is water. Fuel cell disadvantage: hydrogen is hard to store and transport (a flammable gas needing high pressure), and most hydrogen is made from fossil fuels; the catalysts are expensive. Secondary cell advantage: it can be recharged from the electricity grid, with no fuel to store, and the infrastructure already exists.</p>',
      markscheme: [
        'Fuel cell advantage, e.g. continuous supply / fast refuelling / only water is produced.',
        'Fuel cell disadvantage, e.g. hydrogen storage or transport is difficult / hydrogen often made from fossil fuels / expensive catalyst.',
        'Secondary cell advantage, e.g. recharged from mains electricity / no fuel storage / widely available charging.'
      ],
      hints: ['A fuel cell uses a continuous supply of fuel. A secondary cell stores its reactants inside and is recharged.'],
      solution: '<p>Good answers weigh both sides: the fuel cell refuels fast and emits only water, but hydrogen is difficult to store and is mainly made from fossil fuels at present. The secondary cell is recharged from the grid, but recharging is slow and the cell slowly loses capacity.</p>'
    },
    /* ------------------------------------------------------------------ added in the second pass: 3.2.5 and 3.2.10 */
    {
      id: 'r3-2-q047', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.2.5',
      stem: '<p>A cell is made from a zinc electrode in ' + c('Zn^2+(aq)') + ' and a copper electrode in ' + c('Cu^2+(aq)') + ', joined by a wire and a salt bridge. In which direction do electrons flow?</p>',
      options: [
        'through the wire, from the zinc electrode to the copper electrode',
        'through the wire, from the copper electrode to the zinc electrode',
        'through the salt bridge, from the zinc half-cell to the copper half-cell',
        'through the solutions, from the copper half-cell to the zinc half-cell'
      ],
      answer: 0,
      misconception: {
        1: 'Zinc is the more reactive metal, so it is oxidized: it releases electrons. They leave the zinc electrode.',
        2: 'Electrons do not travel through the salt bridge. Ions carry the current there, and electrons only move in the metal wire.',
        3: 'Electrons do not travel through solutions. They move in the wire, and the direction is from the metal that is oxidized.'
      },
      hints: ['Which metal is higher in the activity series, and so is oxidized?', 'Electrons flow in the wire from the anode to the cathode.'],
      solution: '<p>Zinc is oxidized: ' + c('Zn -> Zn^2+ + 2e-') + ', so zinc is the anode. The electrons travel <strong>through the wire from zinc to copper</strong>, where ' + c('Cu^2+ + 2e- -> Cu') + ' takes place.</p>'
    },
    {
      id: 'r3-2-q048', level: 'sl', tier: 'exam', type: 'multi', marks: 1,
      syllabus: 'Reactivity 3.2.5',
      stem: '<p>Which statements are true for <strong>both</strong> a voltaic cell and an electrolytic cell? Select all that apply.</p>',
      options: [
        'Oxidation takes place at the anode.',
        'Reduction takes place at the cathode.',
        'In the external circuit, electrons flow from the anode towards the cathode.',
        'The anode is the negative electrode.',
        'The overall reaction is spontaneous.'
      ],
      answer: [0, 1, 2],
      misconception: {
        3: 'The anode is negative in a voltaic cell but positive in an electrolytic cell, because it is joined to the positive terminal of the power supply.',
        4: 'A voltaic cell uses a spontaneous reaction. An electrolytic cell is driven by a power supply because its reaction is not spontaneous.'
      },
      hints: ['The names anode and cathode depend on the process at the electrode. The signs depend on the kind of cell.'],
      solution: '<p>The anode is always where oxidation happens and the cathode is where reduction happens. In both kinds of cell the electrons leave the anode and arrive at the cathode through the external circuit. The signs of the electrodes and whether the reaction is spontaneous are different.</p>'
    },
    {
      id: 'r3-2-q049', level: 'sl', tier: 'exam', type: 'short', marks: 2,
      syllabus: 'Reactivity 3.2.5',
      stem: '<p>A voltaic cell is built from a magnesium electrode in ' + c('Mg^2+(aq)') + ' and a silver electrode in ' + c('Ag+(aq)') + '. Identify the electrode at which reduction takes place, give its sign, and state the direction of electron flow in the external circuit.</p>',
      answer: '<p>Reduction takes place at the silver electrode, ' + c('Ag+ + e- -> Ag') + '. It is the cathode and is positive (+). Electrons flow through the external wire from the magnesium electrode (the anode) to the silver electrode.</p>',
      markscheme: [
        'Silver electrode is where reduction occurs (the cathode), and it is positive.',
        'Electrons flow from the magnesium electrode (anode) to the silver electrode (cathode) through the external circuit.'
      ],
      hints: ['Which metal is more reactive? That one is oxidized, so it is the anode.'],
      solution: '<p>Magnesium is above silver in the activity series, so Mg is oxidized (anode, negative). Silver ions are reduced at the other electrode (cathode, positive).</p>'
    },
    {
      id: 'r3-2-q050', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.2.10',
      stem: '<p>Lithium aluminium hydride, ' + c('LiAlH4') + ', reduces carbonyl compounds. Which species attacks the partly positive carbon atom of the C=O group?</p>',
      options: ['the hydride ion, ' + c('H-'), 'the hydrogen ion, ' + c('H+'), 'the hydroxide ion, ' + c('OH-'), 'a hydrogen radical, ' + c('H•')],
      answer: 0,
      misconception: {
        1: 'A positive ion is repelled by the partly positive carbon. The attacking species has a pair of electrons to donate.',
        2: 'Hydroxide would add an OH group, which is not what a reducing agent does. Reduction adds hydrogen.',
        3: 'Radicals are not involved. The reducing agent donates an electron pair, as the hydride ion does.'
      },
      hints: ['The carbon of C=O is δ+. What kind of species is attracted to it?'],
      solution: '<p>The hydride ion, ' + c('H-') + ', has a pair of electrons and is attracted to the δ+ carbon. It bonds to carbon. The oxygen then gains an H<sup>+</sup> to form the O–H bond of the alcohol.</p>'
    },
    {
      id: 'r3-2-q051', level: 'sl', tier: 'exam', type: 'short', marks: 2,
      syllabus: 'Reactivity 3.2.10',
      stem: '<p>Butanal, ' + c('CH3CH2CH2CHO') + ', is reduced by a hydride reducing agent. Write an equation for the reaction, using [H] for the reducing agent, and name the product. State whether the product is a primary, secondary or tertiary alcohol.</p>',
      answer: '<p>' + c('CH3CH2CH2CHO + 2[H] -> CH3CH2CH2CH2OH') + '. The product is butan-1-ol, a primary alcohol.</p>',
      markscheme: [
        'CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CHO + 2[H] → CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CH<sub>2</sub>OH (balanced, with 2[H]).',
        'Butan-1-ol, a primary alcohol.'
      ],
      hints: ['An aldehyde is reduced to the primary alcohol with the same carbon chain.'],
      solution: '<p>The C=O of the aldehyde becomes a C–OH. Two hydrogen atoms are added: one to carbon and one to oxygen. The OH carbon is bonded to one other carbon, so it is primary.</p>'
    },
    {
      id: 'r3-2-q052', level: 'sl', tier: 'exam', type: 'multi', marks: 1,
      syllabus: 'Reactivity 3.2.10',
      stem: '<p>Which compounds give propan-1-ol when reduced with a suitable hydride reducing agent? Select all that apply.</p>',
      options: ['propanal, ' + c('CH3CH2CHO'), 'propanoic acid, ' + c('CH3CH2COOH'), 'propanone, ' + c('CH3COCH3'), 'propene, ' + c('CH3CH=CH2')],
      answer: [0, 1],
      misconception: {
        2: 'A ketone is reduced to a <em>secondary</em> alcohol: propanone gives propan-2-ol.',
        3: 'Hydrogen adds across a C=C bond (hydrogenation) to give propane, not an alcohol.'
      },
      hints: ['The OH carbon of propan-1-ol is at the end of the chain. Which carbonyl groups sit at the end of a chain?'],
      solution: '<p>An aldehyde is reduced to a primary alcohol, and so is a carboxylic acid (the aldehyde formed on the way reacts further). A ketone gives a secondary alcohol, and an alkene gives an alkane.</p>'
    }
  ]);
})();
