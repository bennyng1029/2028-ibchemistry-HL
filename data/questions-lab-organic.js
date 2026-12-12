/* ==========================================================================
   Question bank: Lab 18 — Organic reactions in the laboratory (Reactivity 3.4; also 3.2.9, 2.1.4, 2.3)
   14 original Paper 1B style questions. SL unless marked level 'ahl' (q012, q013, q014). Schema: docs/AUTHORING.md §4.
   Numbers checked in the scratchpad: 51.1 % (q007), 0.727 % (q008), 14.9 g and x = 0.169 mol (q014).
   ========================================================================== */
(function () {
  'use strict';
  function M(line) { return '<div class="worked__math">' + line + '</div>'; }
  var ID = 'lab-organic';

  S1.questions.register(ID, [
    {
      id: ID + '-q001', topic: ID, level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.2.9',
      stem: '<p>Four alcohols are each heated with acidified potassium dichromate(VI). In which case does the orange solution stay orange?</p>',
      options: ['butan-1-ol', 'butan-2-ol', '2-methylpropan-1-ol', '2-methylpropan-2-ol'],
      answer: 3,
      misconception: {
        0: 'Butan-1-ol is a primary alcohol. It has two hydrogen atoms on the C–OH carbon, so it is oxidized and the solution turns green.',
        1: 'Butan-2-ol is a secondary alcohol. It has one hydrogen atom on the C–OH carbon, so it is oxidized to a ketone and the solution turns green.',
        2: 'Despite the branch, 2-methylpropan-1-ol is a primary alcohol: the C–OH carbon is bonded to only one other carbon. It is oxidized.'
      },
      hints: ['Count the carbon atoms bonded to the carbon that carries the OH group.'],
      solution: '<p>2-Methylpropan-2-ol, <span class="chem">(CH3)3COH</span>, is a tertiary alcohol: the C–OH carbon is bonded to three other carbons and has no hydrogen atom. Oxidation needs an H atom on that carbon, so there is no reaction and the solution stays orange.</p>'
    },
    {
      id: ID + '-q002', topic: ID, level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.2.9',
      stem: '<p>A student wants to make ethanal from ethanol using acidified potassium dichromate(VI). Which method is best?</p>',
      options: [
        'Heat under reflux with an excess of the oxidizing agent.',
        'Heat, and distil the ethanal off as it forms.',
        'Heat in an open beaker so the ethanal can escape.',
        'Heat under reflux for a short time, then let the mixture cool.'
      ],
      answer: 1,
      misconception: {
        0: 'Reflux returns the ethanal to the hot mixture, where excess oxidizing agent turns it into ethanoic acid.',
        2: 'Ethanal and ethanol are flammable and volatile: an open beaker is a fire risk and loses most of the product. The product must be condensed and collected.',
        3: 'A short reflux gives a mixture of ethanal and ethanoic acid. It does not give a way of collecting the ethanal, which still sits in the flask with the oxidizing agent.'
      },
      hints: ['Ethanal boils at about 20 °C; ethanol boils at about 78 °C. How can you use that?'],
      solution: '<p>Ethanal has the lowest boiling point of the compounds present (it cannot hydrogen-bond to itself). If the apparatus is set up for <strong>distillation</strong>, the ethanal vapour leaves the flask as it forms, passes through the condenser and is collected in a receiver kept in ice, so it does not meet the oxidizing agent again.</p>'
    },
    {
      id: ID + '-q003', topic: ID, level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.2.9',
      stem: '<p>Ethanol is heated under reflux with an excess of acidified potassium dichromate(VI). What are the colour change and the final organic product?</p>',
      options: [
        'orange to green; ethanoic acid',
        'green to orange; ethanal',
        'orange to colourless; ethanoic acid',
        'no colour change; ethanol'
      ],
      answer: 0,
      misconception: {
        1: 'The colour change is in the opposite direction. Dichromate(VI) is orange; it is reduced to chromium(III), which is green. And reflux does not stop at ethanal.',
        2: 'Chromium(III) in solution is green, not colourless. (Orange to colourless is the bromine water test.) The product is correct.',
        3: 'Ethanol is a primary alcohol, so it is oxidized. The orange dichromate(VI) is reduced and turns green.'
      },
      hints: ['Under reflux the aldehyde is not removed. What happens to it?'],
      solution: '<p>Ethanol is oxidized first to ethanal and then, because reflux keeps the ethanal in the flask, to ethanoic acid. The dichromate(VI) is reduced to chromium(III), so the mixture turns from orange to green.</p>' + M('<span class="chem">CH3CH2OH + 2[O] -> CH3COOH + H2O</span>')
    },
    {
      id: ID + '-q004', topic: ID, level: 'sl', tier: 'exam', type: 'short', marks: 3,
      syllabus: 'Reactivity 3.2.9',
      stem: '<p>A class oxidizes ethanol with acidified potassium dichromate(VI) under reflux. Give <strong>three</strong> safety precautions, and say what each one prevents.</p>',
      answer: '<p>Add anti-bumping granules (prevents sudden boiling that throws out hot acid); heat with an electric mantle or a hot water bath, not a flame (ethanol vapour is flammable); never close the top of the condenser (prevents pressure build-up); wear goggles and gloves (dichromate(VI) is toxic and acidic); keep chromium waste in a labelled container.</p>',
      markscheme: [
        'Anti-bumping granules, to stop the liquid boiling suddenly and spraying out.',
        'No naked flame: use a heating mantle or water bath, because ethanol (and its vapour) is flammable.',
        'Any one of: apparatus open at the top (no pressure build-up); goggles and gloves (corrosive, toxic chromium(VI)); chromium waste kept separate; cold water in at the bottom of the condenser.'
      ],
      hints: ['Think about fire, boiling and the chemicals themselves.'],
      solution: '<p>Each precaution needs a named hazard. For example: granules, because without them the liquid can bump and throw hot acidic dichromate out; an electric mantle or water bath, because ethanol vapour is flammable; goggles and gloves, because acidified dichromate(VI) is corrosive and toxic.</p>'
    },
    {
      id: ID + '-q005', topic: ID, level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.4.5',
      stem: '<p>Bromine water (2 cm<sup>3</sup>) is added to 2 cm<sup>3</sup> of an unknown hydrocarbon, and the tube is stoppered, shaken and kept in the dark. Which observation shows that the hydrocarbon is an alkene?</p>',
      options: [
        'The mixture stays orange.',
        'The upper layer is orange-brown and the lower layer is pale yellow.',
        'The mixture changes from orange to colourless.',
        'The mixture turns from orange to green.'
      ],
      answer: 2,
      misconception: {
        0: 'If nothing happens the hydrocarbon is saturated (or the tube was not shaken). An alkene uses up the bromine.',
        1: 'This is what an alkane does: the bromine is not used up but dissolves in the organic layer, which is on top because it is less dense than water.',
        3: 'Orange to green is the dichromate(VI) test for oxidizable alcohols. Bromine water has no green product here.'
      },
      hints: ['Bromine adds across the C=C bond, so the bromine is used up.'],
      solution: '<p>An alkene reacts with bromine by electrophilic addition, so the bromine is used up and the mixture goes from <strong>orange to colourless</strong> (not just “clear”). An alkane does not react in the dark, so the bromine stays and the organic layer becomes orange-brown.</p>'
    },
    {
      id: ID + '-q006', topic: ID, level: 'sl', tier: 'exam', type: 'short', marks: 3,
      syllabus: 'Reactivity 3.4.5',
      stem: '<p>A student tests cyclohexane with bromine water. In the dark the upper layer turns orange-brown and the lower layer is pale yellow after shaking. When the tube is left in strong sunlight, the colour fades slowly and misty fumes form.</p><p>(a) Explain why the colour does not fade in the dark. (b) Explain what happens in sunlight. (c) State one change to the method so that the test gives a clear result.</p>',
      answer: '<p>(a) Cyclohexane has no C=C bond, so bromine does not add to it. The bromine only dissolves in the organic layer. (b) In light, a slow radical substitution forms bromocyclohexane and hydrogen bromide (misty fumes). (c) Keep the tube in the dark, or compare it with a control.</p>',
      markscheme: [
        'Cyclohexane is saturated: no C=C bond, so no addition reaction (bromine is just more soluble in the organic layer).',
        'In sunlight, radical substitution occurs, making a bromoalkane and HBr (misty fumes).',
        'Do the test in the dark (or in dim light).'
      ],
      hints: ['Compare the electron density in a C=C bond with that in a C–C bond. What does light do to the Br–Br bond?'],
      solution: '<p>(a) A saturated hydrocarbon has no region of high electron density, so bromine does not react by addition. (b) Light breaks the Br–Br bond homolytically into radicals, which start a slow radical substitution (Reactivity 3.3): <span class="chem">C6H12 + Br2 -> C6H11Br + HBr</span>. The HBr gives misty fumes in moist air. (c) The test is done in the dark so that only an alkene gives a positive result.</p>'
    },
    {
      id: ID + '-q007', topic: ID, level: 'sl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 2.1.4',
      stem: '<p>A student reacts 6.0 cm<sup>3</sup> of ethanol (density 0.789 g cm<sup>−3</sup>) with 4.0 cm<sup>3</sup> of glacial ethanoic acid (density 1.05 g cm<sup>−3</sup>) and a few drops of concentrated sulfuric acid. After reflux and purification, 3.15 g of ethyl ethanoate is obtained. <i>M</i>: ethanol 46.07, ethanoic acid 60.05, ethyl ethanoate 88.11 g mol<sup>−1</sup>.</p><p>Calculate the percentage yield.</p>',
      answer: 51.115, tolerance: '2%', sigfigs: [2, 3], unit: '%',
      hints: ['Find <i>n</i> of each reagent from volume × density ÷ molar mass, and decide which is limiting.', 'The acid is limiting: 0.0699 mol. The theoretical yield is 0.0699 × 88.11.'],
      solution: M('<i>n</i>(ethanol) = 6.0 × 0.789 ÷ 46.07 = 0.1028 mol') + M('<i>n</i>(acid) = 4.0 × 1.05 ÷ 60.05 = 0.06994 mol (limiting)') + M('theoretical mass = 0.06994 × 88.11 = 6.16 g') + M('% yield = 3.15 ÷ 6.16 × 100 = 51.1 %') + '<p>The acid is limiting because its amount (0.0699 mol) is smaller than that of ethanol (0.103 mol). Always compare amounts in mol, not volumes.</p>'
    },
    {
      id: ID + '-q008', topic: ID, level: 'sl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Tool 3',
      stem: '<p>A student finds the mass of ester by difference. The empty flask is 49.59 g and the flask with the product is 52.34 g. The balance reads to ±0.01 g.</p><p>Calculate the percentage uncertainty in the mass of the product.</p>',
      answer: 0.7273, tolerance: '3%', sigfigs: [1, 3], unit: '%',
      hints: ['The mass is a difference of two readings: add their absolute uncertainties.', 'Mass = 2.75 g, uncertainty = ±0.02 g.'],
      solution: M('mass = 52.34 − 49.59 = 2.75 g') + M('absolute uncertainty = 0.01 + 0.01 = ±0.02 g') + M('% uncertainty = 0.02 ÷ 2.75 × 100 = 0.73 %') + '<p>A common slip is to use ±0.01 g, which gives 0.36 %. Both readings carry an uncertainty, and they add.</p>'
    },
    {
      id: ID + '-q009', topic: ID, level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.3.4',
      stem: '<p>Ethanol reacts with ethanoic acid to form ethyl ethanoate and water, with a concentrated sulfuric acid catalyst. The reaction is reversible. A student uses 5.0 cm<sup>3</sup> of ethanol with 5.0 cm<sup>3</sup> of ethanoic acid. Which change would <strong>increase</strong> the equilibrium yield?</p>',
      options: [
        'Use 10.0 cm³ of ethanoic acid with 5.0 cm³ of ethanol.',
        'Use more catalyst.',
        'Reflux for twice as long once equilibrium is reached.',
        'Add water to the mixture.'
      ],
      answer: 0,
      misconception: {
        1: 'A catalyst speeds up the approach to equilibrium but does not change the position of equilibrium or the yield at equilibrium.',
        2: 'Once equilibrium is reached, the composition no longer changes, so more time does not increase the yield.',
        3: 'Water is a product. Adding it shifts the equilibrium to the left and lowers the yield of ester.'
      },
      hints: ['Use Le Châtelier’s principle: which change makes the reaction to the right more favourable?'],
      solution: '<p>An excess of one reactant shifts the equilibrium to the right, giving more ester per mole of the other (limiting) reactant. A catalyst does not change the position of equilibrium, extra time makes no difference once equilibrium has been reached, and added water shifts the equilibrium to the left.</p>'
    },
    {
      id: ID + '-q010', topic: ID, level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.1.4',
      stem: '<p>A student prepares ethyl ethanoate. The crude product is not washed with sodium hydrogencarbonate solution, and is only dried and distilled. The percentage yield is calculated as 103 %. What is the most likely explanation?</p>',
      options: [
        'The reaction made more ester than the equation allows.',
        'The balance had a negative systematic error.',
        'The ester was decomposed during distillation.',
        'The product still contains ethanol and other impurities that add to its mass.'
      ],
      answer: 3,
      misconception: {
        0: 'The equation sets the maximum. A reaction cannot make more product than the limiting reagent allows; a yield above 100 % means the product is not pure.',
        1: 'A balance that reads low would give a smaller mass and a lower yield. Also, two readings are subtracted, so a constant offset cancels out.',
        2: 'Decomposition would reduce the mass of ester and the yield would be lower.'
      },
      hints: ['What does washing remove that distillation alone does not?'],
      solution: '<p>Ethanol boils at about 78 °C and the ester at about 77 °C, so distillation cannot separate them. Without a wash, ethanol (and some water) distils over with the ester, and their mass is counted as ester, which makes the yield look too high. The yield cannot exceed 100 %; a value above it signals an impure or wet product.</p>'
    },
    {
      id: ID + '-q011', topic: ID, level: 'sl', tier: 'exam', type: 'order', marks: 2,
      syllabus: 'Tool 1',
      stem: '<p>Put the steps for purifying the crude ethyl ethanoate after reflux in the correct order.</p>',
      options: [
        'Cool the mixture and pour it into a separating funnel.',
        'Wash with sodium hydrogencarbonate solution, releasing the pressure, and run off the lower layer.',
        'Dry the upper layer with anhydrous sodium sulfate.',
        'Decant the liquid into a dry flask with granules.',
        'Distil and collect the liquid that boils close to 77 °C.'
      ],
      hints: ['Remove the acids and ethanol first, water next, and finish with a distillation.'],
      solution: '<p>Cool, separate and wash first (the hydrogencarbonate neutralizes the acids and the water layer takes most of the ethanol). Then dry (the drying agent removes water). Then decant away from the solid and distil, so that the ester is separated from the last traces of non-volatile material.</p>'
    },
    {
      id: ID + '-q012', topic: ID, level: 'ahl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.4.11',
      stem: '<p>Ethene reacts with bromine by electrophilic addition. Which statement about the mechanism is correct?</p>',
      options: [
        'A bromine radical attacks the C=C bond and a free radical chain forms.',
        'The C=C bond acts as a nucleophile, and a carbocation intermediate forms.',
        'A bromide ion attacks first, and the double bond then breaks.',
        'The reaction is a single step with no intermediate, like SN2.'
      ],
      answer: 1,
      misconception: {
        0: 'A radical mechanism needs light or heat to make radicals by homolytic fission. In the dark bromine reacts with an alkene by heterolytic fission, via a polarized Br–Br bond.',
        2: 'The C=C bond is electron-rich and repels anions. The alkene attacks first, using its π electrons, and the bromide attacks the intermediate second.',
        3: 'The mechanism has two steps, with a carbocation intermediate (the slow step is the first one).'
      },
      hints: ['What is the nucleophile in this reaction, and what is the electrophile?'],
      solution: '<p>The π electrons of C=C induce a dipole in Br<sub>2</sub>. The nearer Br is δ+, so the alkene acts as a nucleophile, using its π electrons to form a bond to this Br while the Br–Br bond breaks heterolytically. This gives a carbocation and Br<sup>−</sup>. In step 2 the bromide ion uses a lone pair to attack the carbocation, giving <span class="chem">CH2BrCH2Br</span>.</p>'
    },
    {
      id: ID + '-q013', topic: ID, level: 'ahl', tier: 'challenge', type: 'short', marks: 4,
      syllabus: 'Reactivity 3.4.11',
      stem: '<p>Explain, with reference to the mechanism, why ethene decolourizes bromine water but ethane does not, in the dark. Include the role of the π bond and what happens to the Br–Br bond.</p>',
      answer: '<p>Ethene has a region of high electron density (π bond). It repels the electrons in Br–Br, which induces a dipole: the nearer Br is δ+. The π electrons form a bond to the δ+ Br (nucleophilic attack by the alkene) while the Br–Br bond breaks heterolytically, giving Br<sup>−</sup> and a carbocation. Br<sup>−</sup> attacks the carbocation to give 1,2-dibromoethane. Ethane has no π bond and no region of high electron density, so Br<sub>2</sub> is not polarized and no reaction occurs in the dark.</p>',
      markscheme: [
        'The C=C bond has a high electron density (π electrons) that repels the Br–Br bond electrons, inducing a dipole in Br<sub>2</sub>.',
        'The π electrons attack the δ+ bromine atom (the alkene is the nucleophile, bromine the electrophile).',
        'The Br–Br bond breaks heterolytically, giving a carbocation intermediate and a bromide ion, which then attacks the carbocation (product 1,2-dibromoethane).',
        'Ethane has only σ bonds and no region of high electron density, so Br<sub>2</sub> is not polarized and it does not react in the dark.'
      ],
      hints: ['Describe what induces the dipole. Then describe each of the two steps in order.'],
      solution: '<p>See the model answer: four points are awarded for the induced dipole, the nucleophilic attack by the π bond, the carbocation and bromide ion, and the lack of reaction in an alkane because it has no electron-rich region.</p>'
    },
    {
      id: ID + '-q014', topic: ID, level: 'ahl', tier: 'challenge', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 2.3.6',
      stem: '<p>For <span class="chem">CH3CH2OH + CH3COOH &lt;=&gt; CH3COOCH2CH3 + H2O</span>, the equilibrium constant is about 4 (a textbook value, with no units). A mixture of 0.200 mol of ethanol and 0.400 mol of ethanoic acid reaches equilibrium. All species are in the same solution, so the volume cancels from <i>K</i><sub>c</sub>.</p><p>Calculate the mass of ethyl ethanoate at equilibrium (<i>M</i> = 88.11 g mol<sup>−1</sup>).</p>',
      answer: 14.896, tolerance: '2%', sigfigs: [2, 3], unit: 'g',
      hints: ['Let <i>x</i> mol of ester form. Then <i>K</i> = <i>x</i><sup>2</sup> ÷ ((0.200 − <i>x</i>)(0.400 − <i>x</i>)).', 'This gives 3<i>x</i><sup>2</sup> − 2.4<i>x</i> + 0.32 = 0. Solve the quadratic and take the root below 0.200.'],
      solution: M('4 = <i>x</i><sup>2</sup> ÷ ((0.200 − <i>x</i>)(0.400 − <i>x</i>))') + M('3<i>x</i><sup>2</sup> − 2.4<i>x</i> + 0.32 = 0') + M('<i>x</i> = (2.4 − √(5.76 − 3.84)) ÷ 6 = 0.169 mol (the other root, 0.631 mol, is more than 0.200 mol)') + M('mass = 0.169 × 88.11 = 14.9 g') + '<p>The ethanol is 84.5 % converted, compared with 66.7 % with equal amounts of each reactant: the excess of ethanoic acid pushes the equilibrium to the right.</p>'
    }
  ]);
})();
