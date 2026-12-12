/* ==========================================================================
   Question bank: Lab 11 — Measuring enthalpy changes with a calorimeter (Reactivity 1.1.4)
   14 original Paper 1B style questions. All SL (Reactivity 1.1 has no AHL content). Schema: docs/AUTHORING.md §4.
   Numbers checked in the scratchpad (chk1.py and chk2.py):
     q004  Q = 100.0 × 4.18 × 6.7 = 2800.6 J; limiting reactant NaOH 0.0500 mol; ΔH = −56.01 kJ/mol
     q006  extrapolated T = 26.1 + 2 × 0.3 = 26.7 °C; ΔT = 26.7 − 19.8 = 6.9 K
     q008  Q = 200.0 × 4.18 × 11.5 = 9614 J; n = 0.78 / 60.11 = 0.012976 mol; ΔH = −740.9 kJ/mol
     q010  1.0 / 7.0 × 100 = 14.29 %
     q011  |−54.0 − (−57)| = 3.0 kJ/mol < 4.5 kJ/mol
   ========================================================================== */
(function () {
  'use strict';
  function M(line) { return '<div class="worked__math">' + line + '</div>'; }
  var ID = 'lab-calorimetry';

  S1.questions.register(ID, [
    {
      id: ID + '-q001', topic: ID, level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>In a neutralization experiment, a student records the temperature of the acid in the cup every 30 s for 2.5 min before adding the alkali. What is the main reason for doing this?</p>',
      options: [
        'To warm the acid so that the reaction is faster.',
        'To obtain a reliable starting temperature and check that it is steady before the reaction.',
        'To allow the thermometer to be calibrated against the alkali.',
        'To measure how quickly the acid loses heat to the cup.'
      ],
      answer: 1,
      misconception: {
        0: 'The reaction between a strong acid and a strong base is very fast already. Warming the acid would also make the final temperature higher and spoil Δ<i>T</i>.',
        2: 'The readings come from the acid alone and do not calibrate anything. Calibration needs a known fixed point such as ice and water.',
        3: 'Before mixing there is almost no temperature difference between the acid and the room, so very little heat is lost. The readings are for the starting temperature.'
      },
      hints: ['Δ<i>T</i> is a final temperature minus a starting temperature. How do you know the starting temperature is reliable?'],
      solution: '<p>Several steady readings before mixing give a reliable starting temperature (their mean) and show that the temperature is not drifting. Δ<i>T</i> is then the extrapolated temperature minus this value.</p>'
    },
    {
      id: ID + '-q002', topic: ID, level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>25.0 cm<sup>3</sup> of 1.00 mol dm<sup>-3</sup> hydrochloric acid is mixed with 25.0 cm<sup>3</sup> of 1.00 mol dm<sup>-3</sup> sodium hydroxide solution in an insulated cup. Assume both solutions have a density of 1.00 g cm<sup>-3</sup>. What value of <i>m</i> should be used in <i>Q</i> = <i>mc</i>Δ<i>T</i>?</p>',
      options: [
        '25.0 g, the mass of the acid.',
        '1.91 g, the mass of the HCl and NaOH that react.',
        '50.0 g, the mass of the whole solution.',
        '50.0 g plus the mass of the cup.'
      ],
      answer: 2,
      misconception: {
        0: 'The energy warms all of the liquid in the cup, including the added alkali. Using only the acid would make <i>Q</i> too small.',
        1: 'The mass of dissolved chemicals is tiny. The energy warms the water in the solution, so <i>m</i> is the mass of the whole solution.',
        3: 'In the course, <i>Q</i> = <i>mc</i>Δ<i>T</i> is applied to the solution only. A polystyrene cup absorbs very little energy and its heat capacity is not included.'
      },
      hints: ['<i>m</i> is the mass of the liquid whose temperature changes.'],
      solution: '<p>The solution that is heated has a volume of 25.0 + 25.0 = 50.0 cm<sup>3</sup>, which is 50.0 g at 1.00 g cm<sup>-3</sup>. It is the mass of the whole mixture, not of one reactant and not of the solutes.</p>'
    },
    {
      id: ID + '-q003', topic: ID, level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>A student burns ethanol in a spirit burner under a can of water. Which action is the safest way to put the flame out and handle the apparatus?</p>',
      options: [
        'Put the cap on the burner, and let the can and water cool before touching them.',
        'Blow the flame out, then move the burner away from the can with bare fingers.',
        'Pour more ethanol into the burner while it is still alight, to keep the experiment going.',
        'Wet a cloth in ethanol and cover the burner.'
      ],
      answer: 0,
      misconception: {
        1: 'Blowing can spread burning vapour or scatter the fuel. The burner and the can are also hot. Use the cap, and do not touch hot apparatus.',
        2: 'Never refill a burner that is alight or hot: the vapour can ignite and the burner can flash back. Put the flame out and let it cool first.',
        3: 'Ethanol is flammable and would add fuel to the fire. Use the cap, or a damp cloth that has no fuel on it.'
      },
      hints: ['Alcohols are flammable. How do you stop the fuel burning without adding to the hazard?'],
      solution: '<p>The flame is put out by putting the cap on the burner, which also stops the fuel evaporating. The can, clamp and water are hot, so they must cool before being handled.</p>'
    },
    {
      id: ID + '-q004', topic: ID, level: 'sl', tier: 'exam', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>50.0 cm<sup>3</sup> of 2.00 mol dm<sup>-3</sup> hydrochloric acid is added to 50.0 cm<sup>3</sup> of 1.00 mol dm<sup>-3</sup> sodium hydroxide solution in an insulated cup. The corrected temperature rise is 6.7 K. Assume a density of 1.00 g cm<sup>-3</sup> and <i>c</i> = 4.18 J g<sup>-1</sup> K<sup>-1</sup> for the solution. Calculate the enthalpy change of neutralization, in kJ mol<sup>-1</sup>, with its sign.</p>',
      answer: -56.012, tolerance: '1.5%', sigfigs: [2, 3], unit: 'kJ mol-1',
      hints: ['Which reactant is limiting? <i>n</i> = <i>c</i> × <i>V</i> for each, and the equation is 1 : 1.', 'Δ<i>H</i> = −<i>Q</i> ÷ <i>n</i>, with <i>Q</i> in kJ.'],
      solution: M('<i>m</i> = 50.0 + 50.0 = 100.0 g') + M('<i>Q</i> = 100.0 × 4.18 × 6.7 = 2801 J = 2.801 kJ') +
        M('<i>n</i>(HCl) = 2.00 × 0.0500 = 0.100 mol; <i>n</i>(NaOH) = 1.00 × 0.0500 = 0.0500 mol (limiting)') +
        M('Δ<i>H</i> = −2.801 ÷ 0.0500 = −56.0 kJ mol<sup>-1</sup>') +
        '<p>The negative sign shows the reaction is exothermic. If you used the amount of the acid in excess (0.100 mol) you would get −28.0 kJ mol<sup>-1</sup>, which is wrong.</p>'
    },
    {
      id: ID + '-q005', topic: ID, level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>On a graph of temperature against time for a neutralization, a line of best fit is drawn through the cooling readings and extended back to the time of mixing. What is the purpose of this?</p>',
      options: [
        'To remove random errors from the thermometer readings.',
        'To correct for the heat absorbed by the cup.',
        'To find the time at which the reaction finishes.',
        'To estimate the temperature the solution would have reached if no heat had been lost after mixing.'
      ],
      answer: 3,
      misconception: {
        0: 'A line of best fit does reduce the effect of scatter, but that is not why it is extended back. The extension estimates the temperature at the moment of mixing.',
        1: 'Heat absorbed by the cup is not corrected by extrapolation, and is not part of the course. The extension deals with heat lost to the surroundings.',
        2: 'A reaction between a strong acid and a strong base is complete almost at once, at the time of mixing. The time at which the line meets the mixing time is not the end of the reaction.'
      },
      hints: ['What happens to the temperature of the solution as soon as it is warmer than the room?'],
      solution: '<p>The solution starts to lose heat the moment the reaction starts, so the highest reading is lower than the temperature reached by the reaction. Extending the cooling line back to the time of mixing estimates the temperature with no heat loss, and so gives a larger, more accurate Δ<i>T</i>.</p>'
    },
    {
      id: ID + '-q006', topic: ID, level: 'sl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>A solution is steady at 19.8 °C until two reagents are mixed at 3.0 min. After mixing, the temperature reaches a maximum and then falls in a straight line. The readings are 26.1 °C at 5.0 min, 25.8 °C at 6.0 min and 25.5 °C at 7.0 min. Extrapolate the cooling line back to 3.0 min and find the corrected temperature change, in K.</p>',
      answer: 6.9, tolerance: { abs: 0.1 }, sigfigs: [2, 3], unit: 'K',
      hints: ['The line falls by the same amount every minute. How much?', 'Go back from 5.0 min to 3.0 min: 2 minutes of cooling to add back.'],
      solution: M('fall per minute = 26.1 − 25.8 = 0.3 °C') + M('<i>T</i> at 3.0 min = 26.1 + 2 × 0.3 = 26.7 °C') + M('Δ<i>T</i> = 26.7 − 19.8 = 6.9 K') +
        '<p>The highest reading alone would give a smaller Δ<i>T</i>, because it does not allow for the heat lost before the maximum.</p>'
    },
    {
      id: ID + '-q007', topic: ID, level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>A student burns ethanol in a spirit burner to heat water in a can, and calculates an enthalpy change of combustion of −690 kJ mol<sup>-1</sup>. The textbook value is −1367 kJ mol<sup>-1</sup>. Which is the main reason for the large difference?</p>',
      options: [
        'The ethanol was not all used up, so the amount burned was too large.',
        'Most of the energy released by the flame heated the air and the apparatus instead of the water, so Δ<i>T</i> was too small.',
        'The combustion of ethanol is less exothermic at lower temperatures.',
        'The water absorbed energy to change state, so its temperature did not rise as much.'
      ],
      answer: 1,
      misconception: {
        0: 'The amount burned comes from the loss in mass of the burner, so it is measured. An unburnt remainder does not explain a result that is about half the true value.',
        2: 'The textbook value is for standard conditions and the difference in Δ<i>H</i> between room temperature and flame temperature is small. It cannot explain a 50 % error.',
        3: 'The water in the can stays liquid at about 20–50 °C: there is no change of state, so no energy is used that way.'
      },
      hints: ['In an open spirit burner, where does the energy go besides the water?'],
      solution: '<p>Only a fraction of the energy from the flame reaches the water in the can. The rest warms the air and the burner and can, and is lost. Δ<i>T</i> is too small, so <i>Q</i> and |Δ<sub>c</sub><i>H</i>| are too small. Incomplete combustion and evaporation of fuel also contribute, but the heat lost to the air is the main cause.</p>'
    },
    {
      id: ID + '-q008', topic: ID, level: 'sl', tier: 'exam', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>A spirit burner containing propan-1-ol, <span class="chem">C3H7OH</span> (<i>M</i> = 60.11 g mol<sup>-1</sup>), heats 200.0 g of water. The corrected temperature rise of the water is 11.5 K. The mass of the burner and fuel falls by 0.78 g. Calculate the enthalpy change of combustion of propan-1-ol, in kJ mol<sup>-1</sup>, with its sign. Use <i>c</i> = 4.18 J g<sup>-1</sup> K<sup>-1</sup>.</p>',
      answer: -740.9, tolerance: '1.5%', sigfigs: [2, 3], unit: 'kJ mol-1',
      hints: ['<i>m</i> in <i>Q</i> = <i>mc</i>Δ<i>T</i> is the mass of water, not of the fuel.', '<i>n</i> is the mass of fuel burned divided by its molar mass.'],
      solution: M('<i>Q</i> = 200.0 × 4.18 × 11.5 = 9614 J = 9.614 kJ') + M('<i>n</i> = 0.78 ÷ 60.11 = 0.01298 mol') + M('Δ<sub>c</sub><i>H</i> = −9.614 ÷ 0.01298 = −741 kJ mol<sup>-1</sup>') +
        '<p>This is only about 37 % of the textbook value (−2021 kJ mol<sup>-1</sup>), which is typical of a spirit burner because of heat loss.</p>'
    },
    {
      id: ID + '-q009', topic: ID, level: 'sl', tier: 'exam', type: 'short', marks: 2,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>Spirit-burner experiments give enthalpy changes of combustion of alcohols that are much smaller in size than the literature values. State <strong>two</strong> different reasons for this, and for each say how it affects the calculated value.</p>',
      answer: '<p>Heat is lost to the surroundings (the air, the apparatus), so not all the energy reaches the water: Δ<i>T</i> and |Δ<i>H</i>| are too small. Also, the combustion is incomplete (soot forms), so less energy is released per mole of fuel: |Δ<i>H</i>| is too small. (Evaporation of fuel making the mass loss too big, or the water formed leaving as vapour, are also accepted.)</p>',
      markscheme: [
        'Heat loss to the surroundings / not all the energy from the flame heats the water, so Δ<i>T</i> (and the calculated |Δ<i>H</i>|) is too small.',
        'A second, different reason with its effect: incomplete combustion (less energy per mole); fuel evaporating (n too big); heat absorbed by the can; water formed as vapour not liquid. Do not accept “human error” or “inaccurate apparatus”.'
      ],
      hints: ['Think about where the energy from the flame can go other than into the water, and about whether the fuel burns completely.']
    },
    {
      id: ID + '-q010', topic: ID, level: 'sl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>A thermometer is read to ±0.5 °C. The starting temperature of a solution is 21.0 °C and the extrapolated final temperature is 28.0 °C. Calculate the percentage uncertainty in the temperature change.</p>',
      answer: 14.2857, tolerance: '2%', sigfigs: [2, 3], unit: '%',
      hints: ['Δ<i>T</i> is a difference, so add the absolute uncertainties of the two readings.', 'Percentage uncertainty = absolute uncertainty ÷ Δ<i>T</i> × 100.'],
      solution: M('Δ<i>T</i> = 28.0 − 21.0 = 7.0 K') + M('absolute uncertainty = 0.5 + 0.5 = ±1.0 K') + M('% uncertainty = 1.0 ÷ 7.0 × 100 = 14 %') +
        '<p>A temperature rise of only 7 K with a ±0.5 °C thermometer gives a large percentage uncertainty. A digital probe (±0.1 °C) would reduce it to 2.9 %.</p>'
    },
    {
      id: ID + '-q011', topic: ID, level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>A student finds an enthalpy change of neutralization of −54.0 kJ mol<sup>-1</sup> with an overall uncertainty of ±4.5 kJ mol<sup>-1</sup>. The textbook value is −57 kJ mol<sup>-1</sup>. Which conclusion is best supported by these data?</p>',
      options: [
        'The result is wrong, because it is not equal to −57 kJ mol<sup>-1</sup>.',
        'The result must be affected by heat loss, because it is less negative than the textbook value.',
        'The textbook value lies within the range −58.5 to −49.5 kJ mol<sup>-1</sup>, so the result agrees with it within the uncertainty.',
        'The result is precise because the uncertainty is small.'
      ],
      answer: 2,
      misconception: {
        0: 'No experimental value is exactly equal to the literature value. The question is whether the difference is bigger than the uncertainty. Here the difference is 3.0 and the uncertainty is 4.5.',
        1: 'Heat loss is likely, but these data cannot prove it: the difference (3.0 kJ mol<sup>-1</sup>) is smaller than the uncertainty (4.5), so random error could explain it.',
        3: 'An uncertainty of ±4.5 kJ mol<sup>-1</sup> (8 %) is not small. And precision describes how close repeated results are, not how close they are to the true value.'
      },
      hints: ['Write the range of the result: value ± uncertainty. Is the textbook value inside it?'],
      solution: M('range: −54.0 ± 4.5 = −58.5 to −49.5 kJ mol<sup>-1</sup>') + M('percentage error = 3.0 ÷ 57 × 100 = 5.3 %; percentage uncertainty = 4.5 ÷ 54.0 × 100 = 8.3 %') +
        '<p>The percentage error is smaller than the percentage uncertainty, so the result agrees with the textbook value within its uncertainty. A systematic error cannot be ruled out, but there is no evidence for one.</p>'
    },
    {
      id: ID + '-q012', topic: ID, level: 'sl', tier: 'challenge', type: 'multi', marks: 1,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>A neutralization experiment gives a value of Δ<i>H</i> that is less exothermic than expected, because of heat loss. Which <strong>two</strong> changes would reduce the effect of heat loss on the result? Select both.</p>',
      options: [
        'Put a lid on the polystyrene cup.',
        'Extrapolate the cooling line on the temperature–time graph back to the time of mixing.',
        'Repeat the experiment three times and calculate the mean of Δ<i>H</i>.',
        'Use a glass thermometer with 0.2 °C divisions.'
      ],
      answer: [0, 1],
      misconception: {
        2: 'Heat loss pushes every run the same way (a systematic error). The mean of several runs has just as much heat loss as each run.',
        3: 'Finer divisions reduce the uncertainty of each reading, but the solution still loses heat and every Δ<i>T</i> is still too small.'
      },
      hints: ['Heat loss is a systematic error. Which changes reduce the loss itself, or correct for it?'],
      solution: '<p>A lid reduces the heat lost by evaporation and convection, so there is less loss. Extrapolating the cooling line to the time of mixing corrects the temperature for the heat already lost. Repeating the experiment reduces random error, and a finer thermometer reduces the uncertainty in each reading, but neither deals with heat loss.</p>'
    },
    {
      id: ID + '-q013', topic: ID, level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>A student compares the enthalpy changes of combustion of methanol, ethanol and propan-1-ol using the same spirit burner, can and balance. Which quantity must be kept the same for a fair comparison?</p>',
      options: [
        'The mass of water in the can and the distance between the flame and the can.',
        'The mass of fuel burned in each experiment.',
        'The final temperature of the water.',
        'The molar mass of the fuel.'
      ],
      answer: 0,
      misconception: {
        1: 'The mass burned depends on the fuel and the time. It is measured, and is used to find <i>n</i>. It does not need to be the same: ΔH is per mole.',
        2: 'The final temperature is the dependent variable, not a control. It is measured.',
        3: 'The molar mass is a property of the fuel, so it is different for each alcohol. It cannot be controlled.'
      },
      hints: ['A controlled variable is something that could change the result if it were different but is not being studied.'],
      solution: '<p>The mass of water and the flame-to-can distance both affect the temperature rise and the heat lost, so they must be controlled. The mass of fuel burned and the final temperature are measured results, and the molar mass is a property of the fuel.</p>'
    },
    {
      id: ID + '-q014', topic: ID, level: 'sl', tier: 'challenge', type: 'short', marks: 2,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>A student repeats a neutralization experiment in an open glass beaker instead of a polystyrene cup with a lid. Predict the effect on the temperature rise and on the calculated value of Δ<i>H</i>, and explain your prediction.</p>',
      answer: '<p>The temperature rise is smaller, because more energy is lost from the open glass beaker to the surroundings (glass conducts heat better than polystyrene, and the open top loses heat by evaporation and convection), and the glass also absorbs some energy. The calculated Δ<i>H</i> is therefore less exothermic (smaller in size, less negative) than before.</p>',
      markscheme: [
        'The temperature rise (Δ<i>T</i>) is smaller / the maximum temperature is lower, because more heat is lost to the surroundings (glass is a poorer insulator, open top). Accept: the beaker absorbs some energy.',
        'The calculated Δ<i>H</i> is less exothermic / less negative / smaller in magnitude, because <i>Q</i> = <i>mc</i>Δ<i>T</i> is smaller while <i>n</i> is unchanged.'
      ],
      hints: ['What does a poorer insulator do to Δ<i>T</i>? Then what does a smaller Δ<i>T</i> do to <i>Q</i> and Δ<i>H</i>?']
    }
  ]);
})();
