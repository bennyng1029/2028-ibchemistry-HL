/* ==========================================================================
   Question bank: Lab 12 — Verifying Hess's law by experiment (Reactivity 1.2.2)
   14 original Paper 1B style questions. SL except q014 (AHL, Reactivity 1.2.3).
   Schema: docs/AUTHORING.md §4. Calorimetry (Q = mcΔT) is Reactivity 1.1.4.
   Numbers checked by script (scratchpad): q003 2591.6 J; q004 −460.7 kJ mol⁻¹;
   q005 n(Mg) 0.01234, n(HCl) 0.0125; q009 −604; q011 6.6 %; q012 1.163 %.
   ========================================================================== */
(function () {
  'use strict';
  function M(line) { return '<div class="worked__math">' + line + '</div>'; }
  var ID = 'lab-hess-law';

  S1.questions.register(ID, [
    {
      id: ID + '-q001', topic: ID, level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.2.2',
      stem: '<p>The enthalpy change for <span class="chem">Mg(s) + ½O2(g) -> MgO(s)</span> is found from two experiments in which Mg and MgO each react with hydrochloric acid. Which statement explains why this works?</p>',
      options: [
        'The temperature change of the acid is the same in both experiments.',
        'The enthalpy change depends only on the initial and final states, so two routes between the same states have the same total.',
        'Magnesium and magnesium oxide react at the same rate with the acid.',
        'The same mass of each solid is used in both experiments.'
      ],
      answer: 1,
      misconception: {
        0: 'The temperature changes are different (the two reactions release different amounts of energy). It is the final solution that is the same, not the temperature change.',
        2: 'Rate has no effect on an enthalpy change. Hess’s law is about the energy difference between the start and the end.',
        3: 'The masses are chosen to give a measurable temperature rise. They are not what links the two experiments; the common product, magnesium chloride solution, is.'
      },
      hints: ['Both routes (direct, or through the acid reactions) start from the same substances and end at the same substances.'],
      solution: '<p>Hess’s law: the enthalpy change for a reaction is independent of the pathway between the initial and final states. Mg + ½O<sub>2</sub> + 2HCl can reach MgCl<sub>2</sub>(aq) + H<sub>2</sub>O(l) directly (through MgO) or through Mg + 2HCl, so the two routes must have the same total enthalpy change.</p>'
    },
    {
      id: ID + '-q002', topic: ID, level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.2.2',
      stem: '<p>Magnesium ribbon is added to 1.00 mol dm<sup>−3</sup> hydrochloric acid in a polystyrene cup. Which is the most appropriate safety precaution?</p>',
      options: [
        'Warm the acid first, because the reaction is too slow when cold.',
        'Seal the cup tightly with a bung so that no gas escapes.',
        'Wear eye protection and keep naked flames away, because hydrogen gas is made.',
        'Work in a fume cupboard because the reaction gives off chlorine.'
      ],
      answer: 2,
      misconception: {
        0: 'Warming is unnecessary and would spoil the experiment: the reaction is already exothermic, and the starting temperature must be steady.',
        1: 'A sealed container would build up pressure from the hydrogen gas. The lid must have a hole so that gas can escape.',
        3: 'The gas is hydrogen, not chlorine. Dilute hydrochloric acid does not give off chlorine in this reaction.'
      },
      hints: ['Write the equation for Mg with HCl. What gas is made, and what is its hazard?'],
      solution: '<p><span class="chem">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span>. Hydrogen is flammable, so keep flames away and allow it to escape. The acid can irritate the eyes, so wear eye protection.</p>'
    },
    {
      id: ID + '-q003', topic: ID, level: 'sl', tier: 'foundation', type: 'numeric', marks: 1,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>50.0 cm<sup>3</sup> of acid solution rises in temperature by 12.4 °C when a solid reacts with it. Assume the density of the solution is 1.00 g cm<sup>−3</sup> and its specific heat capacity is 4.18 J g<sup>−1</sup> K<sup>−1</sup>. Calculate the energy transferred to the solution, in J.</p>',
      answer: 2591.6, tolerance: '1%', sigfigs: [3, 4], unit: 'J',
      hints: ['<i>q</i> = <i>mc</i>Δ<i>T</i>. The mass is 50.0 g.'],
      solution: M('<i>q</i> = 50.0 × 4.18 × 12.4 = 2591.6 J') + '<p>To 3 significant figures: <strong>2590 J</strong> (2.59 kJ).</p>'
    },
    {
      id: ID + '-q004', topic: ID, level: 'sl', tier: 'exam', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 1.2.2',
      stem: '<p>0.150 g of magnesium (<i>A</i><sub>r</sub> = 24.31) is added to 50.0 cm<sup>3</sup> of 1.00 mol dm<sup>−3</sup> hydrochloric acid. The extrapolated temperature rise is 13.6 °C. Calculate Δ<i>H</i> for <span class="chem">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span> in kJ mol<sup>−1</sup>. Use <i>c</i> = 4.18 J g<sup>−1</sup> K<sup>−1</sup> and 1.00 g cm<sup>−3</sup>.</p>',
      answer: -460.7, tolerance: '1.5%', sigfigs: [2, 4], unit: 'kJ mol-1',
      hints: ['Is the acid in excess? Compare 0.0500 mol HCl with twice <i>n</i>(Mg).', 'Calculate <i>q</i> in joules, then divide by <i>n</i>(Mg) and convert to kJ. The reaction is exothermic.'],
      solution: M('<i>n</i>(Mg) = 0.150 ÷ 24.31 = 0.006170 mol; HCl needed = 0.01234 mol &lt; 0.0500 mol (excess)') +
        M('<i>q</i> = 50.0 × 4.18 × 13.6 = 2842 J = 2.842 kJ') +
        M('Δ<i>H</i> = −2.842 ÷ 0.006170 = −460.7 kJ mol<sup>−1</sup>') + '<p>To 3 s.f.: <strong>−461 kJ mol<sup>−1</sup></strong>. The sign is negative because the temperature rose.</p>'
    },
    {
      id: ID + '-q005', topic: ID, level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.2.2',
      stem: '<p>A student adds 0.30 g of magnesium (<i>A</i><sub>r</sub> = 24.31) to 25.0 cm<sup>3</sup> of 0.50 mol dm<sup>−3</sup> hydrochloric acid. Which statement is correct?</p>',
      options: [
        'Magnesium is limiting, because 0.30 g is a smaller mass than 25.0 g of acid.',
        'Both reactants are used up exactly.',
        'Hydrochloric acid is in excess, because its volume is larger than that of the solid.',
        'Hydrochloric acid is limiting, so Δ<i>H</i> must be calculated from <i>n</i>(HCl) ÷ 2, not from the mass of magnesium weighed.'
      ],
      answer: 3,
      misconception: {
        0: 'Limiting reagent is decided by moles and the equation ratio, not by comparing masses or volumes.',
        1: 'n(Mg) = 0.01234 mol needs 0.02468 mol HCl, but there is only 0.0125 mol HCl. They are not in the 1 : 2 ratio.',
        2: 'Volume says nothing about amount on its own. n(HCl) = 0.50 × 0.0250 = 0.0125 mol, which is less than the 0.02468 mol needed.'
      },
      hints: ['Calculate <i>n</i>(Mg) and <i>n</i>(HCl), and use the 1 : 2 ratio from the equation.'],
      solution: M('<i>n</i>(Mg) = 0.30 ÷ 24.31 = 0.01234 mol; HCl needed = 2 × 0.01234 = 0.02468 mol') + M('<i>n</i>(HCl) = 0.50 × 0.0250 = 0.0125 mol &lt; 0.02468 mol') +
        '<p>HCl is limiting. Only 0.0125 ÷ 2 = 0.00625 mol of Mg reacts, and some magnesium is left over. Δ<i>H</i> is found by dividing <i>q</i> by 0.00625 mol.</p>'
    },
    {
      id: ID + '-q006', topic: ID, level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>In a calorimetry experiment the temperature is recorded every 30 s. The solid is added at 150 s. The student draws a line of best fit through the cooling readings and extends it back to 150 s. Why?</p>',
      options: [
        'To estimate the temperature rise there would have been if the reaction were instant and no heat were lost to the surroundings.',
        'To remove the random error in each thermometer reading.',
        'To correct for a thermometer that always reads too high.',
        'To find the time at which the reaction stops.'
      ],
      answer: 0,
      misconception: {
        1: 'Random errors are reduced by repeating and averaging, or by a line of best fit through many points. Extending the line back is a different correction.',
        2: 'A constant offset in the thermometer cancels when you subtract the starting temperature from another reading. The extrapolation corrects heat loss.',
        3: 'The end of the reaction is seen from the peak and from observations (no more bubbles). The extended line is read at the time of mixing, 150 s.'
      },
      hints: ['What happens to the solution’s temperature after the reaction has finished?'],
      solution: '<p>While the solid reacts, the solution is also losing heat to the room. The highest reading is therefore lower than the temperature that the reaction alone would have caused. Extending the cooling line back to the time of mixing estimates that temperature, so ΔT is larger and nearer the true value.</p>'
    },
    {
      id: ID + '-q007', topic: ID, level: 'sl', tier: 'exam', type: 'short', marks: 2,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>A student does the Mg + HCl experiment in an open polystyrene cup with no lid and uses the highest temperature reached to find ΔT. State the effect of this on the calculated Δ<i>H</i>, and suggest one improvement to the method that would reduce the error.</p>',
      answer: '<p>Heat is lost to the surroundings, so the highest temperature (and ΔT) is too low and the calculated Δ<i>H</i> is less negative (smaller in size) than the true value. Improvement: use a lid (more insulation), or plot temperature against time and extrapolate the cooling line back to the time of mixing.</p>',
      markscheme: [
        'ΔT is too small / the calculated enthalpy change is less exothermic (less negative, smaller in magnitude) than the true value because heat is lost. Do not accept “the results are inaccurate”.',
        'A lid or better insulation; or extrapolation of the cooling line to the time of mixing; or a data logger to take readings more often. Accept any one.'
      ],
      hints: ['Does heat loss make the highest temperature too high or too low? What does that do to <i>q</i>?']
    },
    {
      id: ID + '-q008', topic: ID, level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.2.2',
      stem: '<p>Experiment 1 uses magnesium and Experiment 2 uses magnesium oxide, each with hydrochloric acid. Which variable must be controlled to compare the two experiments fairly?</p>',
      options: [
        'The mass of solid, which must be 0.20 g in both.',
        'The volume and concentration of the acid, and its starting temperature.',
        'The temperature rise.',
        'The amount of acid left over at the end.'
      ],
      answer: 1,
      misconception: {
        0: 'Mg and MgO have different molar masses, so equal masses are different amounts in moles. Δ<i>H</i> is per mole, so each mass is chosen to give a good temperature rise and is then converted to moles.',
        2: 'The temperature rise is the thing you measure (the dependent variable). It is not controlled.',
        3: 'That is a result of the amounts used, not something you set. What must be the same is the amount of acid you start with.'
      },
      hints: ['A controlled variable is one you keep the same on purpose. Which quantities would change the temperature rise for reasons unrelated to the solid?'],
      solution: '<p>The acid volume and concentration (so the same mass of solution to warm and enough acid in excess) and the starting temperature should be the same. The mass of solid is chosen for each solid separately, and the temperature rise is the measured result.</p>'
    },
    {
      id: ID + '-q009', topic: ID, level: 'sl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 1.2.2',
      stem: '<p>A student finds Δ<i>H</i> = −466 kJ mol<sup>−1</sup> for <span class="chem">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span> and Δ<i>H</i> = −148 kJ mol<sup>−1</sup> for <span class="chem">MgO(s) + 2HCl(aq) -> MgCl2(aq) + H2O(l)</span>. The enthalpy change for <span class="chem">H2(g) + ½O2(g) -> H2O(l)</span> is −286 kJ mol<sup>−1</sup>. Calculate Δ<i>H</i> for <span class="chem">Mg(s) + ½O2(g) -> MgO(s)</span>, in kJ mol<sup>−1</sup>.</p>',
      answer: -604, tolerance: { abs: 0.5 }, sigfigs: 3, unit: 'kJ mol-1',
      hints: ['Keep the first equation, reverse the second, keep the third, and add the Δ<i>H</i> values.'],
      solution: M('Δ<i>H</i> = Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub> + Δ<i>H</i>(H<sub>2</sub>O)') + M('= (−466) − (−148) + (−286) = −466 + 148 − 286 = <b>−604 kJ mol<sup>−1</sup></b>') +
        '<p>Reversing the MgO equation changes the sign of its Δ<i>H</i> from −148 to +148.</p>'
    },
    {
      id: ID + '-q010', topic: ID, level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.2.2',
      stem: '<p>Δ<i>H</i><sub>1</sub> = −460 ± 30 kJ mol<sup>−1</sup> and Δ<i>H</i><sub>2</sub> = −150 ± 10 kJ mol<sup>−1</sup>. What is the absolute uncertainty in the value of Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub>?</p>',
      options: ['± 10 kJ mol<sup>−1</sup>', '± 20 kJ mol<sup>−1</sup>', '± 40 kJ mol<sup>−1</sup>', '± 300 kJ mol<sup>−1</sup>'],
      answer: 2,
      misconception: {
        0: 'That is the uncertainty of Δ<i>H</i><sub>2</sub> only. Both values contribute to the uncertainty of the result.',
        1: 'Uncertainties do not subtract, even when the values do. A difference is less certain than either value, not more.',
        3: 'That mixes up the rules. Percentage uncertainties are added for products and quotients; for a sum or difference, add the absolute uncertainties.'
      },
      hints: ['For a sum or a difference, add the absolute uncertainties.'],
      solution: '<p>Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub> = −460 − (−150) = −310 kJ mol<sup>−1</sup>. The absolute uncertainties add: 30 + 10 = ±40 kJ mol<sup>−1</sup>.</p>'
    },
    {
      id: ID + '-q011', topic: ID, level: 'sl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 1.2.2',
      stem: '<p>In an experiment, the mass of magnesium is 0.25 ± 0.01 g, the volume of acid is 50.0 ± 0.5 cm<sup>3</sup> and the temperature change is 12.5 ± 0.2 °C. Δ<i>H</i> is calculated from −<i>mc</i>Δ<i>T</i> ÷ <i>n</i>, with <i>n</i> from the mass of Mg. Calculate the percentage uncertainty in Δ<i>H</i>.</p>',
      answer: 6.6, tolerance: '2%', sigfigs: [2, 3], unit: '%',
      hints: ['Δ<i>H</i> is a product and quotient of measured quantities, so add the percentage uncertainties.', 'Percentage uncertainty = absolute ÷ value × 100 for each of the three quantities.'],
      solution: M('mass: 0.01 ÷ 0.25 × 100 = 4.0 %') + M('volume (mass of solution): 0.5 ÷ 50.0 × 100 = 1.0 %') + M('ΔT: 0.2 ÷ 12.5 × 100 = 1.6 %') + M('total = 4.0 + 1.0 + 1.6 = <b>6.6 %</b>') +
        '<p>The mass of magnesium gives the biggest contribution. A larger mass of Mg would reduce it.</p>'
    },
    {
      id: ID + '-q012', topic: ID, level: 'sl', tier: 'exam', type: 'numeric', marks: 1,
      syllabus: 'Reactivity 1.2.2',
      stem: '<p>A student’s result for the enthalpy change of <span class="chem">Mg(s) + ½O2(g) -> MgO(s)</span> is −595 kJ mol<sup>−1</sup>. The textbook value is −602 kJ mol<sup>−1</sup>. Calculate the percentage error.</p>',
      answer: 1.1628, tolerance: '2%', sigfigs: [2, 3], unit: '%',
      hints: ['Percentage error = |experimental − textbook| ÷ |textbook| × 100.'],
      solution: M('% error = |−595 − (−602)| ÷ 602 × 100 = 7 ÷ 602 × 100 = 1.16 %') + '<p>About <strong>1.2 %</strong>. If the percentage uncertainty of the result is larger than this, the difference can be explained by uncertainty alone.</p>'
    },
    {
      id: ID + '-q013', topic: ID, level: 'sl', tier: 'challenge', type: 'multi', marks: 2,
      syllabus: 'Reactivity 1.2.2',
      stem: '<p>Which of these would make the measured Δ<i>H</i> for <span class="chem">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span> <strong>less negative</strong> than the true value? Select all that apply.</p>',
      options: [
        'Some heat is lost to the room before the highest temperature is reached.',
        'The magnesium ribbon is covered with a layer of magnesium oxide, which is weighed as if it were magnesium.',
        'The specific heat capacity of the solution is lower than the 4.18 J g<sup>−1</sup> K<sup>−1</sup> used in the calculation.',
        'The thermometer is read to the nearest half division, sometimes a little above and sometimes a little below the true reading.'
      ],
      answer: [0, 1],
      misconception: {
        2: 'If the true heat capacity is lower, the real <i>q</i> is smaller than the calculated one, so the calculated Δ<i>H</i> is more negative than the true value, not less.',
        3: 'This is a random error: it scatters results both ways and does not shift the mean in one direction.'
      },
      hints: ['Decide for each whether ΔT, or the amount of magnesium that really reacted, is too small or too large in the calculation.'],
      solution: '<p>Heat loss lowers the highest temperature, so <i>q</i> and the size of Δ<i>H</i> are too small. An oxide coat means the true amount of Mg is less than the mass suggests, and the oxide gives out less energy per gram, so Δ<i>H</i> per mole of Mg is too small in size. A lower real heat capacity makes the calculated value too negative, and reading to half a division is random.</p>'
    },
    {
      id: ID + '-q014', topic: ID, level: 'ahl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.2.3',
      stem: '<p>Which equation represents the standard enthalpy of formation of magnesium oxide?</p>',
      options: [
        '<span class="chem">Mg(s) + ½O2(g) -> MgO(s)</span>',
        '<span class="chem">2Mg(s) + O2(g) -> 2MgO(s)</span>',
        '<span class="chem">Mg(g) + O(g) -> MgO(s)</span>',
        '<span class="chem">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span>'
      ],
      answer: 0,
      misconception: {
        1: 'This forms two moles. Enthalpy of formation is for the formation of one mole of the compound.',
        2: 'The elements must be in their standard states: magnesium is a solid and oxygen is a diatomic gas, not separate gaseous atoms.',
        3: 'This is one of the reactions measured in the experiment. It does not form MgO from its elements.'
      },
      hints: ['One mole of the compound, formed from its elements in their standard states.'],
      solution: '<p>The enthalpy of formation is the enthalpy change when one mole of a compound forms from its elements in their standard states: <span class="chem">Mg(s) + ½O2(g) -> MgO(s)</span>. This is the reaction found in the lab by Hess’s law; the textbook value is about −602 kJ mol<sup>−1</sup>.</p>'
    }
  ]);
})();
