/* ==========================================================================
   Question bank: Lab 13 — Investigating rates of reaction (Reactivity 2.2)
   14 original Paper 1B style questions. Q001–Q011 are SL / HL core (syllabus tags Reactivity 2.2.1–2.2.4, topic
   page r2-2); Q012–Q014 are Additional HL (Reactivity 2.2.9, 2.2.12, topic page r2-2h). Schema: docs/AUTHORING.md §4.
   Numbers checked in node (scratchpad lab-rates): 0.250 / 100.09 x 24 000 = 59.95 cm3; 1.0 / 36.0 x 100 = 2.78 %;
   0.02 / 0.11 x 100 = 18.2 %; 18 / 60 = 0.300; (4.20 - 2.40) / 0.30e-3 = 6.00e3 K; 6.00e3 x 8.31 = 49.9 kJ mol-1.
   ========================================================================== */
(function () {
  'use strict';
  function M(line) { return '<div class="worked__math">' + line + '</div>'; }
  function TABLE(caption, head, rows) {
    var h = '<div class="table-scroll"><table class="data"><caption>' + caption + '</caption><thead><tr>';
    head.forEach(function (c) { h += '<th scope="col" class="num">' + c + '</th>'; });
    h += '</tr></thead><tbody>';
    rows.forEach(function (r) { h += '<tr>' + r.map(function (c) { return '<td class="num">' + c + '</td>'; }).join('') + '</tr>'; });
    return h + '</tbody></table></div>';
  }
  var ID = 'lab-rates';

  S1.questions.register(ID, [
    {
      id: ID + '-q001', topic: ID, level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.1',
      stem: '<p>A student follows the reaction of marble chips with hydrochloric acid with a gas syringe and plots the volume of gas against time. The curve is steep at first and then flattens. Which method gives the rate of reaction at 60 s?</p>',
      options: [
        'Divide the final volume of gas by the total time taken.',
        'Draw a tangent to the curve at 60 s and find its gradient.',
        'Divide the volume at 60 s by 60 s.',
        'Find the area under the curve between 0 and 60 s.'
      ],
      answer: 1,
      misconception: {
        0: 'That gives the average rate over the whole reaction. The rate changes during the reaction, so it is not the rate at 60 s.',
        2: 'That is the average rate over the first 60 s. Because the reaction slows down, it is larger than the rate at 60 s.',
        3: 'The area under a volume–time graph has no meaning as a rate. The rate is the gradient.'
      },
      hints: ['The rate is the change in volume per unit time. Which line on a curve has the same gradient as the curve at one point?'],
      solution: '<p>The rate at an instant is the gradient of the tangent to the curve at that time. Dividing a volume by a time gives an average rate over an interval, not the rate at a particular time.</p>'
    },
    {
      id: ID + '-q002', topic: ID, level: 'sl', tier: 'foundation', type: 'multi', marks: 1,
      syllabus: 'Reactivity 2.2.3',
      stem: '<p>A student uses the “disappearing cross” method to investigate the effect of <strong>temperature</strong> on the rate of the reaction between sodium thiosulfate solution and hydrochloric acid. Which of these must be kept constant? Select all that apply.</p>',
      options: [
        'The volume and concentration of the sodium thiosulfate solution.',
        'The volume and concentration of the hydrochloric acid added.',
        'The temperature of the mixture.',
        'The same cross, the same flask and the same person judging the end point.'
      ],
      answer: [0, 1, 3],
      misconception: {
        2: 'Temperature is the independent variable here. It is the one thing the student changes on purpose.'
      },
      hints: ['Only the independent variable is changed. Everything else that could affect the time is a controlled variable.'],
      solution: '<p>The temperature is changed on purpose. The amounts and concentrations of both solutions, and the cross, flask and observer, must stay the same so that any change in the time is due to the temperature alone.</p>'
    },
    {
      id: ID + '-q003', topic: ID, level: 'sl', tier: 'foundation', type: 'numeric', marks: 1,
      syllabus: 'Reactivity 2.2.1',
      stem: '<p>On a graph of volume of gas (<span class="unit">cm3</span>) against time (s), a tangent drawn at 40 s passes through the points (10 s, 18 <span class="unit">cm3</span>) and (70 s, 36 <span class="unit">cm3</span>). Calculate the rate of reaction at 40 s in <span class="unit">cm3 s-1</span>.</p>',
      answer: 0.3, tolerance: '2%', sigfigs: [1, 3], unit: 'cm3 s-1',
      hints: ['Rate = gradient of the tangent = change in volume ÷ change in time.'],
      solution: M('gradient = (36 − 18) ÷ (70 − 10) = 18 ÷ 60 = 0.300 <span class="unit">cm3 s-1</span>') + '<p>The rate at 40 s is <strong>0.30 <span class="unit">cm3 s-1</span></strong>.</p>'
    },
    {
      id: ID + '-q004', topic: ID, level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.3',
      stem: '<p>The same mass of calcium carbonate is reacted with excess hydrochloric acid, once as large marble chips and once as a powder. The powder reacts much faster. What is the best explanation?</p>',
      options: [
        'The activation energy of the reaction is lower for the powder.',
        'A greater fraction of the collisions has energy of at least the activation energy.',
        'More particles of calcium carbonate are exposed to the acid, so collisions are more frequent.',
        'The particles of the powder move faster than the particles in the chips.'
      ],
      answer: 2,
      misconception: {
        0: 'The activation energy depends on the reaction, not on the size of the pieces. Only a catalyst changes it.',
        1: 'The fraction of collisions with enough energy depends on the temperature and the activation energy, and neither has changed.',
        3: 'The temperature, and so the average kinetic energy, is the same. Particles inside a solid do not move around like those in a gas or solution.'
      },
      hints: ['Which of the factors in collision theory does a larger surface area change: the frequency of collisions, or the fraction that are successful?'],
      solution: '<p>Powder has a much larger surface area. More calcium carbonate particles are in contact with the acid, so there are more collisions per second and more successful collisions per second. The activation energy and the fraction of collisions with enough energy are unchanged.</p>'
    },
    {
      id: ID + '-q005', topic: ID, level: 'sl', tier: 'exam', type: 'short', marks: 2,
      syllabus: 'Reactivity 2.2.4',
      stem: '<p>In the reaction of sodium thiosulfate with hydrochloric acid, the cross disappears after 60 s at 20 °C and after 31 s at 30 °C. Explain, using collision theory, why the reaction is faster at the higher temperature.</p>',
      answer: '<p>At the higher temperature the particles have a greater average kinetic energy, so a larger fraction of the collisions has energy of at least the activation energy. Collisions are also a little more frequent. So more collisions per second are successful and the rate is greater.</p>',
      markscheme: [
        'The particles have more (average) kinetic energy / move faster, so a greater proportion (fraction) of particles or collisions has energy greater than or equal to the activation energy. Do not accept “more particles have enough energy” without “greater proportion”.',
        'There are more frequent collisions, so more successful collisions per unit time. Accept: more collisions per second that lead to a reaction.'
      ],
      hints: ['One mark is about the energy of the collisions (activation energy), one is about how many successful collisions happen per second.']
    },
    {
      id: ID + '-q006', topic: ID, level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.3',
      stem: '<p>Two experiments each use 0.250 g of calcium carbonate and 50.0 <span class="unit">cm3</span> of hydrochloric acid at 20 °C. In experiment 1 the acid is 0.50 <span class="unit">mol dm-3</span>. In experiment 2 it is 2.00 <span class="unit">mol dm-3</span>. The acid is in excess in both. Which comparison of the gas syringe results is correct?</p>',
      options: [
        'The final volumes of gas are the same, and the initial rate is greater in experiment 2.',
        'The final volume is four times greater in experiment 2, and the initial rate is the same.',
        'The final volumes are the same, and the initial rate is the same.',
        'The final volume is greater in experiment 1, because the reaction takes longer.'
      ],
      answer: 0,
      misconception: {
        1: 'The amount of gas is set by the calcium carbonate, which is the limiting reactant and the same in both. The acid concentration changes the rate, not the final volume.',
        2: 'A higher concentration means more H⁺ ions in each cm³, so collisions with the solid are more frequent and the initial rate is greater.',
        3: 'Both reactions end with the same amount of CaCO₃ used up. A longer time does not produce more gas.'
      },
      hints: ['Which reactant limits the amount of CO₂? Does the concentration of the other reactant change how much CO₂ is made, or only how fast?'],
      solution: '<p>0.250 g of CaCO<sub>3</sub> is 2.50 mmol and needs 5.0 mmol of HCl. Even 25 mmol (0.50 <span class="unit">mol dm-3</span> in 50.0 <span class="unit">cm3</span>) is in excess, so CaCO<sub>3</sub> limits the CO<sub>2</sub> and the final volumes are equal. The higher concentration gives more frequent collisions, so the initial rate is greater.</p>'
    },
    {
      id: ID + '-q007', topic: ID, level: 'sl', tier: 'exam', type: 'numeric', marks: 1,
      syllabus: 'Reactivity 2.2.1',
      stem: '<p>A gas syringe is read to ±0.5 <span class="unit">cm3</span>. At 20 s the reading is 12.0 <span class="unit">cm3</span> and at 80 s it is 48.0 <span class="unit">cm3</span>. Calculate the percentage uncertainty in the volume of gas made between 20 s and 80 s.</p>',
      answer: 2.7778, tolerance: '2%', sigfigs: [2, 3], unit: '%',
      hints: ['The volume made is a difference of two readings. For a difference, add the absolute uncertainties, then divide by the value.'],
      solution: M('volume made = 48.0 − 12.0 = 36.0 <span class="unit">cm3</span>') + M('absolute uncertainty = 0.5 + 0.5 = ±1.0 <span class="unit">cm3</span>') + M('percentage uncertainty = 1.0 ÷ 36.0 × 100 = 2.78 %') + '<p>About <strong>2.8 %</strong>.</p>'
    },
    {
      id: ID + '-q008', topic: ID, level: 'sl', tier: 'foundation', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 2.2.1',
      stem: '<p>0.250 g of calcium carbonate, <span class="chem">CaCO3</span> (<i>M</i> = 100.09 <span class="unit">g mol-1</span>), reacts completely with excess hydrochloric acid: <span class="chem">CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)</span>. Calculate the volume of carbon dioxide, in <span class="unit">cm3</span>, that should be collected at room temperature. Take the molar volume of a gas as 24.0 <span class="unit">dm3 mol-1</span>.</p>',
      answer: 59.946, tolerance: '1%', sigfigs: [2, 3], unit: 'cm3',
      hints: ['Find the amount of CaCO₃ in mol. The mole ratio CaCO₃ : CO₂ is 1 : 1.', 'Volume in dm³ = n × 24.0. Then convert to cm³.'],
      solution: M('<i>n</i>(CaCO<sub>3</sub>) = 0.250 ÷ 100.09 = 2.498 × 10<sup>−3</sup> mol') + M('<i>n</i>(CO<sub>2</sub>) = 2.498 × 10<sup>−3</sup> mol (1 : 1)') + M('<i>V</i> = 2.498 × 10<sup>−3</sup> × 24.0 = 0.05995 <span class="unit">dm3</span> = 59.95 <span class="unit">cm3</span>') + '<p>To 3 significant figures: <strong>59.9 <span class="unit">cm3</span></strong>.</p>'
    },
    {
      id: ID + '-q009', topic: ID, level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.1',
      stem: '<p>A student reacts 0.250 g of calcium carbonate with excess hydrochloric acid and expects 59.9 <span class="unit">cm3</span> of CO<sub>2</sub>, but the gas syringe finally reads 53 <span class="unit">cm3</span> in each of three repeats. Which explanation best fits this result?</p>',
      options: [
        'The syringe was read from the side, which is a random error.',
        'The stopwatch was started late in each run.',
        'The acid concentration was too low, so less CO₂ formed.',
        'Some CO₂ escaped before the bung was fitted and some dissolved in the liquid.'
      ],
      answer: 3,
      misconception: {
        0: 'A reading error from the side would scatter the three repeats up and down. All three are low by about the same amount, which suggests a systematic error.',
        1: 'A late start changes the times recorded, not the final volume of gas.',
        2: 'The acid is in excess, so its concentration does not change how much CO₂ forms. The amount is set by the calcium carbonate.'
      },
      hints: ['The same shortfall in every repeat points to a systematic error. Which of these removes gas from the measurement?'],
      solution: '<p>CO<sub>2</sub> that escapes while the bung is being fitted is never collected, and CO<sub>2</sub> is moderately soluble in water, so some stays in the flask. Both make the volume low every time. Repeating the experiment does not remove a systematic error: the method must change (for example, tip in the solid after the bung is on).</p>'
    },
    {
      id: ID + '-q010', topic: ID, level: 'sl', tier: 'exam', type: 'numeric', marks: 1,
      syllabus: 'Reactivity 2.2.1',
      stem: '<p>In the balance method, the mass of a flask and its contents is 128.50 g at the start and 128.39 g at the end (balance ±0.01 g). The mass lost is 0.11 g. Calculate the percentage uncertainty in the mass lost.</p>',
      answer: 18.18, tolerance: '2%', sigfigs: [2, 3], unit: '%',
      hints: ['The mass lost is a difference of two readings. Add the absolute uncertainties.'],
      solution: M('absolute uncertainty = 0.01 + 0.01 = ±0.02 g') + M('percentage uncertainty = 0.02 ÷ 0.11 × 100 = 18.2 %') + '<p>About <strong>18 %</strong>. This is large because only a small mass is lost, so the gas syringe (or a balance reading to 0.001 g) is a better choice.</p>'
    },
    {
      id: ID + '-q011', topic: ID, level: 'sl', tier: 'challenge', type: 'short', marks: 2,
      syllabus: 'Reactivity 2.2.1',
      stem: '<p>A student repeats the thiosulfate clock reaction at 50 °C and the cross disappears after 6.2 s. Give one reason why this time is less reliable than one measured at 20 °C, and suggest one improvement that addresses your reason.</p>',
      answer: '<p>Starting and stopping the stopwatch by hand, and judging when the cross vanishes, gives an error of a few tenths of a second, which is a large percentage of a short time. Use a lower concentration of thiosulfate so the time is longer, or use a light sensor and data logger.</p>',
      markscheme: [
        'A valid reason, for example: the reaction time of the person (or judging the end point) is a large percentage of a short time; or the mixture cools during the run so the temperature is lower than stated. Accept either, but not just “human error”.',
        'An improvement that fixes that reason, for example: lower the concentration so that the time is longer; use a light sensor or data logger; insulate the flask, or use the mean of the starting and final temperatures.'
      ],
      hints: ['At short times a fixed error of about 0.5 s is a large percentage. What could you change so the time is longer, or measured automatically?']
    },
    {
      id: ID + '-q012', topic: ID, level: 'ahl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.9',
      stem: '<p>In a thiosulfate clock experiment the total volume is kept at 50.0 <span class="unit">cm3</span> by adding water, and the rate is taken as 1/<i>t</i>.</p>' +
        TABLE('Disappearing cross at 20 °C', ['Volume of 0.100 mol dm<sup>−3</sup> Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub> / cm<sup>3</sup>', 'Time, t / s'], [['20.0', '150'], ['40.0', '75']]) +
        '<p>What is the order of reaction with respect to thiosulfate?</p>',
      options: ['Zero', 'Second', 'First', 'It cannot be deduced without the balanced equation.'],
      answer: 2,
      misconception: {
        0: 'Zero order would mean the rate does not change when the concentration doubles. Here the time halves, so the rate doubles.',
        1: 'Second order would give four times the rate when the concentration doubles. The time would fall to a quarter.',
        3: 'Orders are found from experimental data, as here, not from the coefficients in the balanced equation.'
      },
      hints: ['Doubling the volume doubles the concentration. How many times faster is the reaction if the time halves?'],
      solution: '<p>Concentration × 2 (20.0 to 40.0 <span class="unit">cm3</span> in the same total volume). Rate ∝ 1/<i>t</i>, so rate = (1 ÷ 75) ÷ (1 ÷ 150) = 2 times faster. 2<sup><i>n</i></sup> = 2, so <i>n</i> = 1: <strong>first order</strong>.</p>'
    },
    {
      id: ID + '-q013', topic: ID, level: 'ahl', tier: 'exam', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 2.2.13',
      stem: '<p>A graph of ln(1/<i>t</i>) against 1/<i>T</i> for a clock reaction is a straight line. Two points on the line are (3.10 × 10<sup>−3</sup> <span class="unit">K-1</span>, −2.40) and (3.40 × 10<sup>−3</sup> <span class="unit">K-1</span>, −4.20). Calculate the activation energy, in <span class="unit">kJ mol-1</span>. <i>R</i> = 8.31 <span class="unit">J K-1 mol-1</span>.</p>',
      answer: 49.86, tolerance: '2%', sigfigs: [2, 3], unit: 'kJ mol-1',
      hints: ['The gradient of a graph of ln <i>k</i> (or ln(1/<i>t</i>)) against 1/<i>T</i> is −<i>E</i><sub>a</sub>/<i>R</i>.', 'Gradient = Δy ÷ Δx. Then <i>E</i><sub>a</sub> = −gradient × <i>R</i>, in J mol⁻¹. Divide by 1000.'],
      solution: M('gradient = (−4.20 − (−2.40)) ÷ (3.40 × 10<sup>−3</sup> − 3.10 × 10<sup>−3</sup>) = −1.80 ÷ 3.0 × 10<sup>−4</sup> = −6.00 × 10<sup>3</sup> K') + M('<i>E</i><sub>a</sub> = 6.00 × 10<sup>3</sup> × 8.31 = 4.99 × 10<sup>4</sup> <span class="unit">J mol-1</span> = 49.9 <span class="unit">kJ mol-1</span>') + '<p><strong>49.9 <span class="unit">kJ mol-1</span></strong>. The activation energy is positive.</p>'
    },
    {
      id: ID + '-q014', topic: ID, level: 'ahl', tier: 'challenge', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.12',
      stem: '<p>A student plots ln(1/<i>t</i>) against 1/<i>T</i> for a clock reaction and gets a straight line with a gradient of −6.0 × 10<sup>3</sup> K. Which change to the reaction would make the gradient less steep (a smaller size)?</p>',
      options: [
        'Adding a catalyst that lowers the activation energy.',
        'Using a higher concentration of one reactant.',
        'Measuring the temperature in °C instead of kelvin.',
        'Taking the readings over a wider range of temperature.'
      ],
      answer: 0,
      misconception: {
        1: 'A higher concentration changes the rate at every temperature by the same factor. It shifts the line up, but the gradient, −Eₐ/R, is unchanged.',
        2: 'The Arrhenius equation needs kelvin. Using °C gives a curve, not a line, and does not change the activation energy.',
        3: 'A wider range gives a more reliable gradient, but the gradient of the true line is still −Eₐ/R.'
      },
      hints: ['The gradient is −Eₐ/R. Which change alters Eₐ?'],
      solution: '<p>The gradient is −<i>E</i><sub>a</sub>/<i>R</i>. Only a change in the activation energy changes the gradient. A catalyst provides a pathway with a lower <i>E</i><sub>a</sub>, so the size of the gradient falls. Changing a concentration shifts the line up or down (the constant term) but not its gradient.</p>'
    }
  ]);
})();
