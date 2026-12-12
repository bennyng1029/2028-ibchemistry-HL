/* ==========================================================================
   Structure Lab — question bank for Reactivity 3.3 Electron sharing reactions
   (SL and HL core, understandings 3.3.1–3.3.3; there is no AHL in 3.3).
   Schema: docs/AUTHORING.md section 4.  All questions are original.

   Scope (docs/research/syllabus-reactivity3.md, 3.3 and 7c): radicals and dot
   notation; homolytic fission of halogens by UV light or heat, fishhook arrows;
   radical substitution of alkanes by halogens (initiation, propagation,
   termination) and why a mixture of products forms.  Not tested: radical
   stability order, radical polymerization, CFC/ozone mechanisms, fishhook
   arrows in propagation steps.
   Bond enthalpies are printed in each stem as given data (kJ mol-1):
   C–H 414 (booklet value recorded in syllabus-reactivity1.md), Cl–Cl 242,
   Br–Br 193, H–Cl 431, H–Br 366, C–Cl 324, C–Br 285.
   h = 6.63e-34 J s, c = 3.00e8 m s-1, NA = 6.02e23 mol-1 (S1.chem.constants).
   ========================================================================== */
(function () {
  'use strict';
  var S1 = window.S1;
  if (!S1 || !S1.questions) return;
  function c(s) { return '<span class="chem">' + s + '</span>'; }
  function m(lines) { return lines.map(function (l) { return '<div class="worked__math">' + l + '</div>'; }).join(''); }
  var KJ = '<span class="unit">kJ mol-1</span>';

  S1.questions.register('r3-3', [

  /* ---------------------------------------------------------------- foundation */
  {
    id: 'r3-3-q001', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.3.1',
    stem: '<p>Which species is a radical?</p>',
    options: [c('Cl-'), c('Cl•'), c('Cl2'), c('HCl')],
    answer: 1,
    misconception: {
      0: 'The chloride ion has a charge, but it has 8 valence electrons in four pairs. A charge does not make a radical.',
      2: 'In Cl<sub>2</sub> all 14 valence electrons are paired: one bonding pair and six lone pairs.',
      3: 'HCl has 8 valence electrons, all in pairs. It is a stable molecule, not a radical.'
    },
    solution: '<p>A radical has an unpaired electron. A chlorine atom has 7 valence electrons, an odd number, so one is unpaired: ' + c('Cl•') + '.</p>'
  },
  {
    id: 'r3-3-q002', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.3.1',
    stem: '<p>Which statement describes every radical?</p>',
    options: ['It has a positive or a negative charge.', 'It has an unpaired electron.', 'It contains a halogen atom.', 'It has at least one lone pair of electrons.'],
    answer: 1,
    misconception: {
      0: 'Charge is what defines an ion. Most radicals, such as Cl• and •CH<sub>3</sub>, have no charge.',
      2: 'Halogen radicals are common examples, but •CH<sub>3</sub> and •OH are radicals with no halogen.',
      3: 'A lone pair is a pair of electrons. The methyl radical has no lone pair at all; what it has is one unpaired electron.'
    },
    solution: '<p>A radical is a molecular entity with an unpaired electron. That is the whole definition. It is why radicals are so reactive.</p>'
  },
  {
    id: 'r3-3-q003', level: 'sl', tier: 'foundation', type: 'numeric', marks: 1,
    syllabus: 'Reactivity 3.3.1',
    stem: '<p>How many valence electrons are there in the methyl radical, ' + c('•CH3') + '?</p>',
    answer: 7, tolerance: { abs: 0.4 },
    hints: ['Carbon is in group 14 and hydrogen has one electron.', 'Add 4 for carbon and 1 for each hydrogen atom.'],
    solution: m(['4 + 3 × 1 = 7']) + '<p>Seven is odd, so one electron is unpaired. It is on the carbon atom, which is why the dot is written next to C.</p>'
  },
  {
    id: 'r3-3-q004', level: 'sl', tier: 'foundation', type: 'multi', marks: 1,
    syllabus: 'Reactivity 3.3.1',
    stem: '<p>Select <strong>all</strong> the radicals.</p>',
    options: [c('•CH3'), c('CH4'), c('Br•'), c('OH-'), c('•OH'), c('NO')],
    answer: [0, 2, 4, 5],
    misconception: {
      1: 'Methane has 8 valence electrons in four bonding pairs. Nothing is unpaired.',
      3: 'The hydroxide ion has 6 + 1 + 1 = 8 valence electrons, all paired. It is an ion, not a radical.'
    },
    solution: '<p>Count the valence electrons: •CH<sub>3</sub> 7, Br• 7, •OH 7, NO 5 + 6 = 11. All are odd, so each has an unpaired electron. NO is a radical even though its formula is usually written without a dot. CH<sub>4</sub> (8) and OH<sup>−</sup> (8) are not radicals.</p>'
  },
  {
    id: 'r3-3-q005', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.3.2',
    stem: '<p>What forms when a bromine molecule undergoes homolytic fission?</p>',
    options: [c('2Br•'), c('Br+ + Br-'), c('2Br-'), c('Br2+ + e-')],
    answer: 0,
    misconception: {
      1: 'That is heterolytic fission: one atom takes both bonding electrons, so ions form.',
      2: 'Two negative ions would need two extra electrons from somewhere. Breaking a bond does not create electrons.',
      3: 'Removing an electron is ionization, not breaking the Br–Br bond.'
    },
    solution: '<p>In homolytic fission each atom takes one of the two bonding electrons: ' + c('Br2 -> 2Br•') + '. Two radicals form.</p>'
  },
  {
    id: 'r3-3-q006', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.3.2',
    stem: '<p>Which condition is needed to start the reaction between methane and chlorine?</p>',
    options: ['ultraviolet light', 'darkness at room temperature', 'a nickel catalyst', 'aqueous sodium hydroxide'],
    answer: 0,
    misconception: {
      1: 'In the dark at room temperature there is not enough energy to break Cl–Cl bonds, so no radicals form and nothing happens.',
      2: 'A nickel catalyst is used to add hydrogen to alkenes (Reactivity 3.2). It does not make radicals here.',
      3: 'Aqueous hydroxide ions react with halogenoalkanes, not with alkanes. Alkanes have no polar bond for OH<sup>−</sup> to attack.'
    },
    solution: '<p>UV light (or a high temperature) breaks Cl–Cl bonds homolytically and makes the chlorine radicals that start the chain.</p>'
  },
  {
    id: 'r3-3-q007', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.3.2',
    stem: '<p>What does a fishhook (single-barbed) arrow show in a reaction diagram?</p>',
    options: ['the movement of one electron', 'the movement of a pair of electrons', 'the movement of a proton', 'the direction in which a molecule moves'],
    answer: 0,
    misconception: {
      1: 'A pair of electrons is shown by a full curly arrow with a complete arrowhead. A fishhook has only half a head.',
      2: 'Curly arrows show electrons, never protons or atoms.',
      3: 'Curly arrows show electrons, not the motion of whole molecules.'
    },
    solution: '<p>Half an arrowhead means one electron. Homolytic fission needs two fishhook arrows, one for each electron of the bonding pair.</p>'
  },
  {
    id: 'r3-3-q008', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.3.3',
    stem: '<p>Which type of step is ' + c('Cl• + Cl• -> Cl2') + '?</p>',
    options: ['initiation', 'propagation', 'termination', 'heterolytic fission'],
    answer: 2,
    misconception: {
      0: 'Initiation makes radicals from a molecule. This step uses up two radicals.',
      1: 'Propagation uses one radical and makes one. Here two radicals go in and none come out.',
      3: 'No bond breaks here. A bond forms when two radicals pair their electrons.'
    },
    solution: '<p>Two radicals combine and no radical is left, so the chain stops: termination.</p>'
  },
  {
    id: 'r3-3-q009', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.3.3',
    stem: '<p>Which equation is a propagation step in the reaction of methane with chlorine?</p>',
    options: [c('Cl2 -> 2Cl•'), c('CH4 + Cl• -> •CH3 + HCl'), c('•CH3 + Cl• -> CH3Cl'), c('•CH3 + •CH3 -> C2H6')],
    answer: 1,
    misconception: {
      0: 'No radicals go in and two come out: this is initiation.',
      2: 'Two radicals go in and none come out: this is a termination step, even though it makes the product.',
      3: 'Two radicals combine and none are left: termination.'
    },
    solution: '<p>A propagation step uses one radical and makes one radical. ' + c('CH4 + Cl• -> •CH3 + HCl') + ' has one on each side.</p>'
  },
  {
    id: 'r3-3-q010', level: 'sl', tier: 'foundation', type: 'order', marks: 1,
    syllabus: 'Reactivity 3.3.3',
    stem: '<p>Put these events in the order they first happen when a mixture of methane and chlorine is put in sunlight.</p>',
    options: ['Chlorine molecules absorb UV light.', 'Cl–Cl bonds break homolytically, forming Cl• radicals.', 'A Cl• radical takes an H atom from CH<sub>4</sub>, forming HCl and •CH<sub>3</sub>.', 'A •CH<sub>3</sub> radical takes a Cl atom from Cl<sub>2</sub>, forming CH<sub>3</sub>Cl and a new Cl•.', 'Two radicals meet and combine, so the chain stops.'],
    hints: ['Energy must be absorbed before any bond breaks.', 'Initiation, then the two propagation steps in turn, then termination.'],
    solution: '<p>Absorbing UV light gives the energy to break Cl–Cl (initiation). The two propagation steps then repeat many times. Termination comes last for each chain, when two radicals meet.</p>'
  },
  {
    id: 'r3-3-q011', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.3.3',
    stem: '<p>What type of reaction happens between ethane and bromine in UV light?</p>',
    options: ['radical substitution', 'electrophilic addition', 'nucleophilic substitution', 'radical addition'],
    answer: 0,
    misconception: {
      1: 'Addition needs a double bond to add across. Ethane is saturated.',
      2: 'Nucleophilic substitution happens to halogenoalkanes, which have a polar C–X bond. Ethane has no such bond.',
      3: 'Nothing adds: an H atom is replaced by a Br atom, so it is substitution.'
    },
    solution: '<p>A hydrogen atom of ethane is replaced (substituted) by a bromine atom, and the reaction goes by radicals: radical substitution. ' + c('C2H6 + Br2 -> C2H5Br + HBr') + '.</p>'
  },
  {
    id: 'r3-3-q012', level: 'sl', tier: 'foundation', type: 'short', marks: 2,
    syllabus: 'Reactivity 3.3.1',
    stem: '<p>State what is meant by a <strong>radical</strong>, and give the formula of one radical, with its dot.</p>',
    answer: '<p>A radical is a species (molecular entity) with an unpaired electron. Example: ' + c('Cl•') + ' (or ' + c('•CH3') + ', ' + c('Br•') + ', ' + c('•OH') + ').</p>',
    markscheme: ['Species / atom / molecule with an unpaired (single) electron. Do not accept "a charged species".', 'Correct example with the dot shown, e.g. Cl• or •CH<sub>3</sub>.'],
    hints: ['What is special about the electrons of a radical?']
  },
  {
    id: 'r3-3-q013', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.3.3',
    stem: '<p>In the first propagation step of the reaction between ethane and chlorine, a chlorine radical reacts with ethane. What is the inorganic product of this step?</p>',
    options: [c('HCl'), c('H2'), c('Cl-'), c('H•')],
    answer: 0,
    misconception: {
      1: 'H<sub>2</sub> would need two H atoms to come off and pair up. The chlorine radical takes just one H atom.',
      2: 'No ions form in radical substitution: every step makes or uses radicals.',
      3: 'Hydrogen radicals are not formed. The chlorine radical bonds to the H atom it takes.'
    },
    solution: '<p>' + c('C2H6 + Cl• -> •C2H5 + HCl') + '. The Cl• takes an H atom, forming HCl, and leaves an ethyl radical.</p>'
  },

  /* ---------------------------------------------------------------- exam */
  {
    id: 'r3-3-q014', level: 'sl', tier: 'exam', type: 'short', marks: 2,
    syllabus: 'Reactivity 3.3.2',
    stem: '<p>Methane reacts with bromine to form bromomethane. Write an equation for the initiation step and state the condition needed.</p>',
    answer: '<p>' + c('Br2 -> 2Br•') + ', in UV light (or at high temperature). The Br–Br bond breaks by homolytic fission.</p>',
    markscheme: ['Equation ' + c('Br2 -> 2Br•') + ' with the dots shown.', 'UV light / ultraviolet light / sunlight (accept heat or high temperature).'],
    hints: ['Which bond is the weakest in the mixture?', 'Each bromine atom keeps one electron.']
  },
  {
    id: 'r3-3-q015', level: 'sl', tier: 'exam', type: 'short', marks: 2,
    syllabus: 'Reactivity 3.3.3',
    stem: '<p>Write equations for the <strong>two</strong> propagation steps in the formation of chloroethane from ethane and chlorine.</p>',
    answer: '<p>' + c('C2H6 + Cl• -> •C2H5 + HCl') + '</p><p>' + c('•C2H5 + Cl2 -> C2H5Cl + Cl•') + '</p>',
    markscheme: [c('C2H6 + Cl• -> •C2H5 + HCl') + ' (accept CH<sub>3</sub>CH<sub>2</sub>• or C<sub>2</sub>H<sub>5</sub>•).', c('•C2H5 + Cl2 -> C2H5Cl + Cl•') + '. Do not award a step that forms H•.'],
    hints: ['In the first step the chlorine radical takes an H atom.', 'In the second step the ethyl radical takes a Cl atom from Cl<sub>2</sub>.']
  },
  {
    id: 'r3-3-q016', level: 'sl', tier: 'exam', type: 'short', marks: 2,
    syllabus: 'Reactivity 3.3.3',
    stem: '<p>Write equations for <strong>two different</strong> termination steps in the reaction between methane and bromine.</p>',
    answer: '<p>Any two of: ' + c('Br• + Br• -> Br2') + '; ' + c('•CH3 + Br• -> CH3Br') + '; ' + c('•CH3 + •CH3 -> C2H6') + '.</p>',
    markscheme: ['First correct termination step: two radicals on the left, no radical on the right.', 'Second, different, correct termination step.'],
    hints: ['Which radicals are present in the mixture?', 'In termination, any two radicals combine.']
  },
  {
    id: 'r3-3-q017', level: 'sl', tier: 'exam', type: 'multi', marks: 1,
    syllabus: 'Reactivity 3.3.3',
    stem: '<p>A mixture of methane and chlorine is exposed to UV light. Select <strong>all</strong> the substances that can be present afterwards, other than unreacted methane and chlorine.</p>',
    options: [c('CH2Cl2'), c('C2H6'), c('H2'), c('HCl'), c('CCl4'), c('CH3+')],
    answer: [0, 1, 3, 4],
    misconception: {
      2: 'Hydrogen would need H• radicals, which are not formed: the chlorine radical always takes an H atom to make HCl.',
      5: 'No ions form in radical substitution. CH<sub>3</sub>• is a radical; CH<sub>3</sub><sup>+</sup> is an ion with only 6 valence electrons.'
    },
    solution: '<p>HCl forms in every first propagation step. CH<sub>2</sub>Cl<sub>2</sub> and CCl<sub>4</sub> come from further substitution of the products. C<sub>2</sub>H<sub>6</sub> comes from the termination step ' + c('•CH3 + •CH3 -> C2H6') + '.</p>'
  },
  {
    id: 'r3-3-q018', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.3.3',
    stem: '<p>A small amount of ethane is found after methane reacts with chlorine in UV light. How does it form?</p>',
    options: ['Two methyl radicals combine in a termination step.', 'Two methane molecules join in a propagation step.', 'A chlorine radical removes a carbon atom from methane.', 'C–H bonds break heterolytically and the ions then combine.'],
    answer: 0,
    misconception: {
      1: 'Propagation steps use one radical and make one; two stable methane molecules do not react with each other.',
      2: 'Chlorine radicals remove H atoms, not C atoms. No C–C bond is made in propagation.',
      3: 'UV light breaks Cl–Cl homolytically. No ions form in this mechanism.'
    },
    solution: '<p>' + c('•CH3 + •CH3 -> C2H6') + '. The two unpaired electrons pair up to form a C–C bond. This termination step is one reason the reaction gives a mixture of products.</p>'
  },
  {
    id: 'r3-3-q019', level: 'sl', tier: 'exam', type: 'numeric', marks: 1,
    syllabus: 'Reactivity 3.3.3',
    stem: '<p>Calculate ΔH, in ' + KJ + ', for the propagation step ' + c('CH4 + Cl• -> •CH3 + HCl') + '. Use these bond enthalpies (in ' + KJ + '): C–H 414, H–Cl 431.</p>',
    answer: -17, tolerance: { abs: 0.5 }, unit: 'kJ mol-1',
    hints: ['Only one bond breaks and only one bond forms in this step.', 'ΔH = bonds broken − bonds formed.'],
    solution: m(['bond broken: C–H, 414', 'bond formed: H–Cl, 431', 'ΔH = 414 − 431 = −17 ' + KJ])
  },
  {
    id: 'r3-3-q020', level: 'sl', tier: 'exam', type: 'numeric', marks: 1,
    syllabus: 'Reactivity 3.3.3',
    stem: '<p>Calculate ΔH, in ' + KJ + ', for the propagation step ' + c('•CH3 + Br2 -> CH3Br + Br•') + '. Use these bond enthalpies (in ' + KJ + '): Br–Br 193, C–Br 285.</p>',
    answer: -92, tolerance: { abs: 0.5 }, unit: 'kJ mol-1',
    hints: ['Which bond breaks? Which bond forms?', 'ΔH = 193 − 285.'],
    solution: m(['bond broken: Br–Br, 193', 'bond formed: C–Br, 285', 'ΔH = 193 − 285 = −92 ' + KJ])
  },
  {
    id: 'r3-3-q021', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.3.2',
    stem: '<p>Which statement describes homolytic fission?</p>',
    options: ['A covalent bond breaks and each atom takes one of the bonding electrons, forming radicals.', 'A covalent bond breaks and one atom takes both bonding electrons, forming ions.', 'Two radicals combine to form a covalent bond.', 'An ionic bond breaks when a solid dissolves in water.'],
    answer: 0,
    misconception: {
      1: 'That is heterolytic fission, the other way a bond can break (Reactivity 3.4).',
      2: 'That is bond formation (a termination step), the reverse of homolytic fission.',
      3: 'Fission here means breaking a covalent bond, not separating ions in a lattice.'
    },
    solution: '<p>"Homo" means the same: the two fragments get the same share, one electron each, so both become radicals.</p>'
  },
  {
    id: 'r3-3-q022', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.3.3',
    stem: '<p>Which equation does <strong>not</strong> describe a step in the reaction of methane with chlorine in UV light?</p>',
    options: [c('CH4 + Cl• -> CH3Cl + H•'), c('Cl2 -> 2Cl•'), c('•CH3 + Cl2 -> CH3Cl + Cl•'), c('CH3Cl + Cl• -> •CH2Cl + HCl')],
    answer: 0,
    misconception: {
      1: 'This is the initiation step: UV light breaks Cl–Cl homolytically.',
      2: 'This is the second propagation step, which makes the product and regenerates Cl•.',
      3: 'This is a real propagation step. It leads to further substitution, giving CH<sub>2</sub>Cl<sub>2</sub>.'
    },
    solution: '<p>' + c('CH4 + Cl• -> CH3Cl + H•') + ' has one radical on each side, so it looks like propagation, but hydrogen radicals are not formed. The Cl• takes an H atom and forms HCl.</p>'
  },
  {
    id: 'r3-3-q023', level: 'sl', tier: 'exam', type: 'order', marks: 1,
    syllabus: 'Reactivity 3.3.3',
    stem: '<p>Dichloromethane, ' + c('CH2Cl2') + ', can form when methane reacts with chlorine in UV light. Put these steps in the order in which they happen to make one molecule of ' + c('CH2Cl2') + '.</p>',
    options: [c('Cl2 -> 2Cl•'), c('CH4 + Cl• -> •CH3 + HCl'), c('•CH3 + Cl2 -> CH3Cl + Cl•'), c('CH3Cl + Cl• -> •CH2Cl + HCl'), c('•CH2Cl + Cl2 -> CH2Cl2 + Cl•')],
    hints: ['Chloromethane must be made first, then attacked again.', 'Each time, a Cl• first takes an H atom, then the carbon radical takes a Cl atom.'],
    solution: '<p>Initiation; the two propagation steps that make CH<sub>3</sub>Cl; then the same pair of propagation steps acting on CH<sub>3</sub>Cl. This is further substitution.</p>'
  },
  {
    id: 'r3-3-q024', level: 'sl', tier: 'exam', type: 'numeric', marks: 1,
    syllabus: 'Reactivity 3.3.3',
    stem: '<p>Propane, ' + c('CH3CH2CH3') + ', reacts with chlorine in UV light. How many different <strong>monochloro</strong> products, ' + c('C3H7Cl') + ', can form? (Count structural isomers.)</p>',
    answer: 2, tolerance: { abs: 0.4 },
    hints: ['A chlorine atom can replace an H atom on an end carbon or on the middle carbon.', 'The two end carbons are equivalent.'],
    solution: '<p>Replacing an H on either end carbon gives 1-chloropropane, ' + c('CH3CH2CH2Cl') + '. Replacing an H on the middle carbon gives 2-chloropropane, ' + c('CH3CHClCH3') + '. So there are 2.</p>'
  },
  {
    id: 'r3-3-q025', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.3.1',
    stem: '<p>Which species has an unpaired electron?</p>',
    options: [c('NO2'), c('CO2'), c('NO2-'), c('N2')],
    answer: 0,
    misconception: {
      1: 'CO<sub>2</sub> has 4 + 2 × 6 = 16 valence electrons, an even number, all paired.',
      2: 'The extra electron of the nitrite ion makes 18, an even number. Gaining an electron here pairs up the odd one.',
      3: 'N<sub>2</sub> has 10 valence electrons: a triple bond and two lone pairs.'
    },
    solution: '<p>' + c('NO2') + ' has 5 + 2 × 6 = 17 valence electrons. An odd total means one must be unpaired, so nitrogen dioxide is a radical.</p>'
  },
  {
    id: 'r3-3-q026', level: 'sl', tier: 'exam', type: 'short', marks: 2,
    syllabus: 'Reactivity 3.3.3',
    stem: '<p>Outline <strong>two</strong> reasons why the reaction of methane with chlorine in UV light produces a mixture of products.</p>',
    answer: '<p>The chloromethane formed still has C–H bonds, so chlorine radicals attack it too: further substitution gives CH<sub>2</sub>Cl<sub>2</sub>, CHCl<sub>3</sub> and CCl<sub>4</sub>. Termination steps also make other products: two methyl radicals combine to form ethane.</p>',
    markscheme: ['Further (multiple) substitution: the product reacts with more Cl• / Cl<sub>2</sub>, giving CH<sub>2</sub>Cl<sub>2</sub>, CHCl<sub>3</sub> or CCl<sub>4</sub>.', 'Termination steps between radicals give other products, e.g. ' + c('•CH3 + •CH3 -> C2H6') + '.'],
    hints: ['Can chloromethane react with chlorine radicals too?', 'What happens when two methyl radicals meet?']
  },
  {
    id: 'r3-3-q027', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.3.3',
    stem: '<p>Why is the reaction between methane and chlorine described as a chain reaction?</p>',
    options: ['Each propagation step makes a radical that can take part in the next propagation step.', 'The carbon atoms join into long chains.', 'Every step needs UV light.', 'The termination steps make new radicals.'],
    answer: 0,
    misconception: {
      1: 'The "chain" is a chain of steps, not a chain of carbon atoms. The main product, CH<sub>3</sub>Cl, has one carbon.',
      2: 'Only initiation needs UV light. After that, the propagation steps keep going without it.',
      3: 'Termination steps remove radicals; they make none.'
    },
    solution: '<p>Cl• is used in the first propagation step and made again in the second, so one radical from initiation can go round the cycle thousands of times.</p>'
  },

  /* ---------------------------------------------------------------- challenge */
  {
    id: 'r3-3-q028', level: 'sl', tier: 'challenge', type: 'numeric', marks: 1,
    syllabus: 'Reactivity 3.3.3',
    stem: '<p>2-methylbutane, ' + c('CH3CH(CH3)CH2CH3') + ', reacts with chlorine in UV light. How many different monochloro structural isomers, ' + c('C5H11Cl') + ', can form?</p>',
    answer: 4, tolerance: { abs: 0.4 },
    hints: ['Group the hydrogen atoms by the carbon they are on. Two of the CH<sub>3</sub> groups are equivalent.', 'Look at: the two CH<sub>3</sub> on C2, the H on C2, the CH<sub>2</sub>, and the CH<sub>3</sub> at the other end.'],
    solution: '<p>Four kinds of H atom give four products:</p><ul><li>a CH<sub>3</sub> on C2 (both are the same): 1-chloro-2-methylbutane</li><li>the H on C2: 2-chloro-2-methylbutane</li><li>the CH<sub>2</sub>: 2-chloro-3-methylbutane</li><li>the CH<sub>3</sub> at the far end: 1-chloro-3-methylbutane</li></ul>'
  },
  {
    id: 'r3-3-q029', level: 'sl', tier: 'challenge', type: 'numeric', marks: 2,
    syllabus: 'Reactivity 3.3.3',
    stem: '<p>Use these bond enthalpies (in ' + KJ + '): C–H 414, Br–Br 193, H–Br 366, C–Br 285. Calculate ΔH for each propagation step in the bromination of methane, and hence ΔH, in ' + KJ + ', for ' + c('CH4 + Br2 -> CH3Br + HBr') + '.</p>',
    answer: -44, tolerance: { abs: 0.5 }, unit: 'kJ mol-1',
    hints: ['Step 1: ' + c('CH4 + Br• -> •CH3 + HBr') + '. Step 2: ' + c('•CH3 + Br2 -> CH3Br + Br•') + '.', 'Add the two ΔH values: the radicals cancel.'],
    solution: m(['step 1: ΔH = 414 − 366 = +48 ' + KJ, 'step 2: ΔH = 193 − 285 = −92 ' + KJ, 'overall: ΔH = (+48) + (−92) = −44 ' + KJ]) + '<p>The first step is endothermic for bromine but exothermic for chlorine (−17 ' + KJ + '), which helps explain why bromine reacts more slowly.</p>'
  },
  {
    id: 'r3-3-q030', level: 'sl', tier: 'challenge', type: 'numeric', marks: 2,
    syllabus: 'Reactivity 3.3.2',
    stem: '<p>The Cl–Cl bond enthalpy is 242 ' + KJ + '. Calculate the <strong>longest</strong> wavelength of light, in nm, that has enough energy to break one Cl–Cl bond. Use <i>E</i> = <i>hc</i>/<i>λ</i>, <i>h</i> = 6.63 × 10<sup>−34</sup> J s, <i>c</i> = 3.00 × 10<sup>8</sup> m s<sup>−1</sup> and <i>N</i><sub>A</sub> = 6.02 × 10<sup>23</sup> mol<sup>−1</sup>.</p>',
    answer: 494.8, tolerance: '1%', sigfigs: [3, 3], unit: 'nm',
    hints: ['First find the energy needed for one bond: divide 242 000 J mol<sup>−1</sup> by N<sub>A</sub>.', 'Then λ = hc / E, in metres. 1 nm = 10<sup>−9</sup> m.'],
    solution: m(['E = 242 000 / 6.02 × 10<sup>23</sup> = 4.020 × 10<sup>−19</sup> J', 'λ = (6.63 × 10<sup>−34</sup> × 3.00 × 10<sup>8</sup>) / 4.020 × 10<sup>−19</sup> = 4.95 × 10<sup>−7</sup> m', 'λ = <b>495 nm</b>']) + '<p>Light of shorter wavelength has more energy per photon. UV light (below about 400 nm) has more than enough, which is why it starts the reaction.</p>'
  },
  {
    id: 'r3-3-q031', level: 'sl', tier: 'challenge', type: 'short', marks: 3,
    syllabus: 'Reactivity 3.3.3',
    stem: '<p>2,2-dimethylpropane, ' + c('C(CH3)4') + ', gives only <strong>one</strong> monochloro product when it reacts with chlorine in UV light. Explain why, and write the two propagation steps for its formation.</p>',
    answer: '<p>All twelve H atoms are equivalent: each is on one of four identical CH<sub>3</sub> groups joined to the same central carbon. So replacing any one of them gives the same product, ' + c('(CH3)3CCH2Cl') + '.</p><p>' + c('C(CH3)4 + Cl• -> (CH3)3CCH2• + HCl') + '</p><p>' + c('(CH3)3CCH2• + Cl2 -> (CH3)3CCH2Cl + Cl•') + '</p>',
    markscheme: ['All the hydrogen atoms are equivalent (all in identical CH<sub>3</sub> groups on the same carbon), so only one monosubstituted product is possible.', c('C(CH3)4 + Cl• -> (CH3)3CCH2• + HCl') + ' (or with C<sub>5</sub>H<sub>12</sub> and C<sub>5</sub>H<sub>11</sub>•).', c('(CH3)3CCH2• + Cl2 -> (CH3)3CCH2Cl + Cl•') + ' (or with C<sub>5</sub>H<sub>11</sub>• and C<sub>5</sub>H<sub>11</sub>Cl).'],
    hints: ['Draw the molecule. How many different kinds of H atom are there?', 'The propagation steps follow the same pattern as for methane.']
  },
  {
    id: 'r3-3-q032', level: 'sl', tier: 'challenge', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.3.3',
    stem: '<p>A chemist wants to make mostly chloromethane, with little dichloromethane. Which change helps most?</p>',
    options: ['Use a large excess of methane.', 'Use a large excess of chlorine.', 'Carry out the reaction in the dark.', 'Use bromine instead of chlorine.'],
    answer: 0,
    misconception: {
      1: 'Excess chlorine makes further substitution more likely, giving more CH<sub>2</sub>Cl<sub>2</sub>, CHCl<sub>3</sub> and CCl<sub>4</sub>.',
      2: 'In the dark no Cl• radicals form, so no reaction happens at all.',
      3: 'Bromine would give bromomethane, not chloromethane.'
    },
    solution: '<p>With much more CH<sub>4</sub> than CH<sub>3</sub>Cl in the mixture, a Cl• radical is far more likely to collide with a methane molecule than with a chloromethane molecule, so little further substitution happens.</p>'
  },
  {
    id: 'r3-3-q033', level: 'sl', tier: 'challenge', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.3.2',
    stem: '<p>In a mixture of methane and chlorine, UV light breaks Cl–Cl bonds rather than C–H bonds. Bond enthalpies: Cl–Cl 242 ' + KJ + ', C–H 414 ' + KJ + '. Which explanation is correct?</p>',
    options: ['The Cl–Cl bond is weaker, so less energy is needed to break it.', 'The Cl–Cl bond is polar, so it breaks more easily.', 'C–H bonds can only break heterolytically.', 'Chlorine molecules have unpaired electrons that absorb the light.'],
    answer: 0,
    misconception: {
      1: 'Cl–Cl is a bond between identical atoms, so it is non-polar.',
      2: 'C–H bonds can break homolytically. A chlorine radical breaks one in the first propagation step.',
      3: 'All the electrons in Cl<sub>2</sub> are paired. The radicals only form after the bond breaks.'
    },
    solution: '<p>Breaking Cl–Cl needs 242 ' + KJ + ', much less than the 414 ' + KJ + ' for C–H. So the energy from UV light breaks the weaker Cl–Cl bond and makes Cl• radicals.</p>'
  }
  ]);
})();
