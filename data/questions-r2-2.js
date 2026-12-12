/* ==========================================================================
   Question bank: Reactivity 2.2 — How fast? The rate of chemical change
   (SL and HL core: 2.2.1–2.2.5). All questions are level 'sl'.
   Original questions. Schema and rules: docs/AUTHORING.md.
   Data: Ar to 2 d.p. (S1.chem); molar volume of a gas at room conditions is
   GIVEN in each stem where used (24.0 dm3 mol-1, not a booklet value).
   ========================================================================== */
(function () {
  'use strict';
  function M(line) { return '<div class="worked__math">' + line + '</div>'; }
  function C(f) { return '<span class="chem">' + f + '</span>'; }
  function U(u) { return '<span class="unit">' + u + '</span>'; }
  function E(a, b) { return a + ' × 10<sup>' + String(b).replace('-', '−') + '</sup>'; }
  var RATE = U('mol dm-3 s-1');

  S1.questions.register('r2-2', [

    /* ====================================================================
       Reactivity 2.2.1 — rate, measuring rates, tangents
       ==================================================================== */
    {
      id: 'r2-2-q001', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.1',
      stem: '<p>Which statement defines the <strong>rate of a reaction</strong>?</p>',
      options: [
        'The change in concentration of a particular reactant or product per unit time.',
        'The time taken for the reaction to finish.',
        'The change in the amount of product formed during the reaction.',
        'The minimum energy that colliding particles need to react.'
      ],
      answer: 0,
      misconception: {
        1: 'A time is not a rate. A longer time means a slower reaction, so time is related to 1 / rate, but the rate itself is a change per unit time.',
        2: 'This misses “per unit time”. The same change could happen in one second or in one week. Rate always divides by time.',
        3: 'That is the activation energy, Ea. It helps to explain the rate but it is not the rate.'
      },
      hints: ['A rate in everyday life is “how much per second”. What changes in a reaction?', 'The guide uses concentration of a reactant or product.'],
      solution: '<p>Rate of reaction = change in concentration of a reactant or product ÷ time taken. Its usual unit is ' + RATE + '.</p>'
    },
    {
      id: 'r2-2-q002', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.1',
      stem: '<p>Concentration is measured in ' + U('mol dm-3') + ' and time in ' + U('s') + '. What is the unit of rate of reaction?</p>',
      options: [RATE, U('mol dm-3'), U('mol-1 dm3 s'), U('mol dm-3 s')],
      answer: 0,
      misconception: {
        1: 'This is the unit of concentration. A rate is a concentration divided by a time, so it needs s<sup>−1</sup>.',
        2: 'This is the unit of time ÷ concentration: the ratio is upside down.',
        3: 'This is concentration × time. Rate divides by time, so the power of s is −1.'
      },
      hints: ['Rate = Δ(concentration) ÷ Δ(time).', 'Divide the units in the same way.'],
      solution: '<p>Rate = Δ[ ] / Δ<i>t</i>, so the unit is ' + U('mol dm-3') + ' ÷ ' + U('s') + ' = ' + RATE + '.</p>'
    },
    {
      id: 'r2-2-q003', level: 'sl', tier: 'foundation', type: 'numeric', marks: 1,
      syllabus: 'Reactivity 2.2.1',
      stem: '<p>In a reaction in solution, the concentration of a reactant falls from 0.160 ' + U('mol dm-3') + ' to 0.112 ' + U('mol dm-3') + ' in the first 50.0 ' + U('s') + '.</p><p>Calculate the average rate of reaction over this time, in ' + RATE + '.</p>',
      answer: 9.6e-4, tolerance: '1%', sigfigs: [2, 3], unit: 'mol dm-3 s-1',
      hints: ['Find the change in concentration first. Ignore the minus sign: a rate is given as a positive value.', 'Divide the change by 50.0 s.'],
      solution: M('Δ[reactant] = 0.160 − 0.112 = 0.048 ' + U('mol dm-3')) +
        M('average rate = 0.048 ' + U('mol dm-3') + ' / 50.0 ' + U('s') + ' = <b>' + E('9.6', -4) + ' ' + RATE + '</b>')
    },
    {
      id: 'r2-2-q004', level: 'sl', tier: 'foundation', type: 'multi', marks: 1,
      syllabus: 'Reactivity 2.2.1',
      stem: '<p>Marble chips react with dilute hydrochloric acid in an open conical flask:</p><p>' + C('CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)') + '</p><p>Which measurements could be used to follow the rate of this reaction? Select <strong>all</strong> that apply.</p>',
      options: [
        'The mass of the flask and its contents, read on a balance at regular times.',
        'The volume of gas collected in a gas syringe at regular times.',
        'The pH of the solution at regular times.',
        'The absorbance of the solution in a colorimeter at regular times.'
      ],
      answer: [0, 1, 2],
      misconception: {
        3: 'A colorimeter needs a coloured reactant or product. Every substance here is colourless, so the absorbance does not change.'
      },
      hints: ['A property can be used only if it changes as the reaction goes on.', 'Which substances leave the flask, and which are used up? Is anything coloured?'],
      solution: '<p>Carbon dioxide escapes, so the mass falls (balance) and the gas can be collected (syringe). Acid is used up, so the pH rises. No species is coloured, so colorimetry does not work for this reaction.</p>'
    },
    {
      id: 'r2-2-q005', level: 'sl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 2.2.1',
      stem: '<p>A student plots the volume of oxygen collected against time for the decomposition of hydrogen peroxide. A tangent drawn to the curve at <i>t</i> = 40 ' + U('s') + ' passes through the points (0 ' + U('s') + ', 14 ' + U('cm3') + ') and (100 ' + U('s') + ', 79 ' + U('cm3') + ').</p><p>Calculate the rate of reaction at 40 ' + U('s') + ', in ' + U('cm3 s-1') + '.</p>',
      answer: 0.65, tolerance: '1%', sigfigs: [2, 3], unit: 'cm3 s-1',
      hints: ['The rate at an instant is the gradient of the tangent at that time.', 'Gradient = change in volume ÷ change in time, using the two points on the tangent (not points on the curve).'],
      solution: M('gradient = (79 − 14) ' + U('cm3') + ' / (100 − 0) ' + U('s')) +
        M('rate at 40 s = 65 / 100 = <b>0.65 ' + U('cm3 s-1') + '</b>') +
        '<p>Markschemes accept a range for a gradient read from a sketch, but the unit is required when it is asked for.</p>'
    },
    {
      id: 'r2-2-q006', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.1',
      stem: '<p>A graph shows the mass lost from a flask against time during a reaction. How is the <strong>initial rate</strong> found from the graph?</p>',
      options: [
        'The gradient of a tangent drawn to the curve at <i>t</i> = 0.',
        'Total mass lost ÷ total time for the reaction.',
        'The mass lost when the curve becomes horizontal.',
        'The mass lost at the first reading ÷ the time of the first reading.'
      ],
      answer: 0,
      misconception: {
        1: 'This is the average rate over the whole reaction. The reaction slows down, so the average is much lower than the starting rate.',
        2: 'This is the final reading. It tells you how much product formed (set by the limiting reactant), not how fast.',
        3: 'This is an average over the first interval. The rate is already falling during that time, so it underestimates the initial rate; the tangent at t = 0 does not.'
      },
      hints: ['The rate at one instant is a gradient at one point.', 'Which line touches the curve at exactly t = 0?'],
      solution: '<p>Draw a tangent to the curve at <i>t</i> = 0 and calculate its gradient. That is the initial rate, here in ' + U('g s-1') + '.</p>'
    },
    {
      id: 'r2-2-q007', level: 'sl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 2.2.1',
      stem: '<p>Bromate(V) ions react with bromide ions in acid:</p><p>' + C('BrO3^- (aq) + 5Br^- (aq) + 6H^+ (aq) -> 3Br2(aq) + 3H2O(l)') + '</p><p>At one moment the concentration of ' + C('BrO3^-') + ' is falling at ' + E('2.4', -5) + ' ' + RATE + '. Calculate the rate at which the concentration of bromine is increasing, in ' + RATE + '.</p>',
      answer: 7.2e-5, tolerance: '1%', sigfigs: [2, 3], unit: 'mol dm-3 s-1',
      hints: ['Use the mole ratio in the equation: 1 ' + C('BrO3^-') + ' gives 3 ' + C('Br2') + '.', 'Br<sub>2</sub> forms three times as fast as ' + C('BrO3^-') + ' is used up.'],
      solution: M('rate of formation of Br<sub>2</sub> = 3 × ' + E('2.4', -5)) + M('= <b>' + E('7.2', -5) + ' ' + RATE + '</b>') +
        '<p>This is why a rate is always stated for a <em>particular</em> reactant or product.</p>'
    },
    {
      id: 'r2-2-q008', level: 'sl', tier: 'exam', type: 'order', marks: 2,
      syllabus: 'Reactivity 2.2.1',
      stem: '<p>Put these steps in order to find the rate of reaction at a chosen time from a table of volume–time data.</p>',
      options: [
        'Plot volume against time and draw a smooth curve of best fit.',
        'Mark the point on the curve at the chosen time.',
        'Draw a straight line that touches the curve at that point and follows its direction.',
        'Read the coordinates of two points far apart on the straight line.',
        'Divide the change in volume by the change in time and give the unit.'
      ],
      hints: ['You cannot draw a tangent until there is a curve.', 'Points far apart on the line make the gradient more precise.'],
      solution: '<p>Curve of best fit → point at the chosen time → tangent → two well-separated points on the tangent → gradient = Δ<i>V</i> / Δ<i>t</i> in ' + U('cm3 s-1') + '.</p>'
    },
    {
      id: 'r2-2-q009', level: 'sl', tier: 'exam', type: 'short', marks: 2,
      syllabus: 'Reactivity 2.2.1',
      stem: '<p>A student adds marble chips to acid in a conical flask, then puts in the bung that leads to a gas syringe and starts the timer.</p><p>Identify one source of systematic error in this method and state its effect on the measured initial rate.</p>',
      answer: '<p>Some carbon dioxide escapes before the bung is in place (or some carbon dioxide dissolves in the water), so less gas is recorded at each time and the measured initial rate is too low.</p>',
      markscheme: [
        'A valid systematic error: gas lost before the bung is inserted / CO₂ dissolves in the solution / delay in starting the timer.',
        'Correct direction of the effect: the volumes recorded are too small, so the measured initial rate is lower than the true value.'
      ],
      hints: ['Systematic errors push every reading the same way.', 'Think about the gas made in the first few seconds.'],
      solution: '<p>Gas made before the bung goes in is never collected, so every volume reading is too small and the initial gradient is too shallow. Improvement: put the chips in a small tube inside the flask, seal it, then tip the flask to start the reaction.</p>'
    },

    /* ====================================================================
       Reactivity 2.2.2 — collision theory
       ==================================================================== */
    {
      id: 'r2-2-q010', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.2',
      stem: '<p>According to collision theory, which collisions between reactant particles lead to a reaction?</p>',
      options: [
        'Collisions with energy equal to or greater than the activation energy and the correct orientation.',
        'Every collision.',
        'Collisions with energy equal to or greater than the activation energy.',
        'Collisions with the correct orientation.'
      ],
      answer: 0,
      misconception: {
        1: 'In a gas at room temperature there are billions of collisions per second for each particle. If all of them worked, every reaction would be over almost at once.',
        2: 'Energy is needed, but a fast collision at the wrong end of a molecule still does not break and make the right bonds.',
        3: 'Orientation is needed, but a gentle collision with the right geometry does not have enough energy to break bonds.'
      },
      hints: ['There are two conditions.'],
      solution: '<p>A successful collision has <b>both</b> energy ≥ Ea <b>and</b> the proper orientation (collision geometry).</p>'
    },
    {
      id: 'r2-2-q011', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.2',
      stem: '<p>Which change doubles the average kinetic energy of the particles in a sample of gas?</p>',
      options: [
        'Heating it from 20 °C to 40 °C.',
        'Doubling the pressure at constant temperature.',
        'Heating it from 200 K to 400 K.',
        'Heating it from 100 °C to 200 °C.'
      ],
      answer: 2,
      misconception: {
        0: 'Average kinetic energy is proportional to the temperature in kelvin. 20 °C to 40 °C is 293 K to 313 K, an increase of only about 7 %.',
        1: 'At constant temperature the average kinetic energy is unchanged. More pressure means the particles are closer together, not faster.',
        3: 'In kelvin this is 373 K to 473 K, about 27 % more, not double. Always convert to kelvin.'
      },
      hints: ['Kinetic energy is proportional to absolute temperature.', 'Convert each option to kelvin.'],
      solution: '<p>Average kinetic energy ∝ <i>T</i> in kelvin. Only 200 K → 400 K doubles <i>T</i>.</p>'
    },
    {
      id: 'r2-2-q012', level: 'sl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 2.2.2',
      stem: '<p>A gas is at 25.0 °C. To what temperature, in °C, must it be heated to double the average kinetic energy of its particles?</p>',
      answer: 323.15, tolerance: { abs: 1 }, sigfigs: [3, 4], unit: '°C',
      hints: ['Convert 25.0 °C to kelvin by adding 273.15.', 'Double the kelvin temperature, then convert back to °C.'],
      solution: M('<i>T</i> = 25.0 + 273.15 = 298.15 K') + M('2 × 298.15 = 596.3 K') + M('596.3 − 273.15 = <b>323 °C</b>') +
        '<p>Not 50.0 °C: doubling the Celsius number does not double the kinetic energy.</p>'
    },
    {
      id: 'r2-2-q013', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.2',
      stem: '<p>In the reaction ' + C('NO(g) + O3(g) -> NO2(g) + O2(g)') + ', a new bond forms between the N atom of NO and an <em>end</em> O atom of O<sub>3</sub>.</p><p>All four collisions below have energy greater than Ea. Which one is most likely to lead to reaction?</p>',
      options: [
        'The O atom of NO strikes the central O atom of O<sub>3</sub>.',
        'The N atom of NO strikes an end O atom of O<sub>3</sub>.',
        'The O atom of NO strikes an end O atom of O<sub>3</sub>.',
        'The N atom of NO strikes the central O atom of O<sub>3</sub>.'
      ],
      answer: 1,
      misconception: {
        0: 'Neither of the atoms that must bond is involved. Enough energy is not enough if the geometry is wrong.',
        2: 'The O end of NO is facing O<sub>3</sub>, so the N atom cannot form the new bond.',
        3: 'The central O atom of O<sub>3</sub> is not the atom that is transferred. The N atom must meet an end O atom.'
      },
      hints: ['Read which two atoms form the new bond.', 'Those two atoms must meet.'],
      solution: '<p>The collision must bring together the atoms that form the new bond: the N atom of NO and an end O atom of O<sub>3</sub>. This is collision geometry (orientation).</p>'
    },
    {
      id: 'r2-2-q014', level: 'sl', tier: 'exam', type: 'short', marks: 2,
      syllabus: 'Reactivity 2.2.2',
      stem: '<p>Explain why only a small fraction of collisions between reactant molecules in a gas lead to a reaction.</p>',
      answer: '<p>Most collisions have less energy than the activation energy, so bonds are not broken. Many collisions also have the wrong orientation (collision geometry), so the atoms that must bond do not meet.</p>',
      markscheme: [
        'Most collisions have energy less than the activation energy, Ea.',
        'Many collisions do not have the correct orientation / collision geometry.'
      ],
      hints: ['There are two reasons. One is about energy and one is about geometry.'],
      solution: '<p>A successful collision needs energy ≥ Ea and the right orientation. Most collisions fail at least one of these.</p>'
    },

    /* ====================================================================
       Reactivity 2.2.3 — factors that affect rate
       ==================================================================== */
    {
      id: 'r2-2-q015', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.3',
      stem: '<p>Why does powdered calcium carbonate react faster with dilute acid than the same mass of large lumps?</p>',
      options: [
        'The powder has a larger surface area, so collisions with acid particles are more frequent.',
        'The particles in the powder have more kinetic energy.',
        'The powder has a lower activation energy.',
        'The powder contains more moles of calcium carbonate.'
      ],
      answer: 0,
      misconception: {
        1: 'The temperature is the same, so the average kinetic energy is the same.',
        2: 'Ea depends on the reaction pathway. Grinding does not change the pathway; only a catalyst does.',
        3: 'Same mass of the same substance means the same amount in moles.'
      },
      hints: ['Only particles at the surface of a solid can be hit by acid particles.'],
      solution: '<p>Grinding exposes more surface. More particles of calcium carbonate can be hit at once, so the frequency of collisions with acid particles increases.</p>'
    },
    {
      id: 'r2-2-q016', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.3',
      stem: '<p>The pressure of a mixture of reacting gases is increased by reducing its volume at constant temperature. Why does the rate increase?</p>',
      options: [
        'The particles move faster.',
        'There are more particles per unit volume, so collisions are more frequent.',
        'The activation energy decreases.',
        'A greater proportion of collisions have the correct orientation.'
      ],
      answer: 1,
      misconception: {
        0: 'The temperature is constant, so the particles have the same average speed.',
        2: 'Pressure does not change the reaction pathway, so Ea is unchanged.',
        3: 'The fraction of collisions with the correct orientation does not depend on how close together the particles are.'
      },
      hints: ['Higher pressure of a gas is like higher concentration of a solution.'],
      solution: '<p>The same particles are in a smaller volume, so the concentration is higher and collisions happen more often.</p>'
    },
    {
      id: 'r2-2-q017', level: 'sl', tier: 'foundation', type: 'multi', marks: 1,
      syllabus: 'Reactivity 2.2.3',
      stem: '<p>Magnesium ribbon reacts with excess dilute hydrochloric acid. Which changes increase the initial rate? Select <strong>all</strong> that apply.</p>',
      options: [
        'Using acid of higher concentration.',
        'Warming the acid.',
        'Using magnesium powder instead of ribbon.',
        'Using a larger volume of the same acid.',
        'Using a larger beaker.'
      ],
      answer: [0, 1, 2],
      misconception: {
        3: 'More acid of the same concentration has the same number of acid particles per unit volume, so the collision frequency at the metal surface is unchanged.',
        4: 'The size of the container does not change the concentration of a solution or the surface area of the metal.'
      },
      hints: ['Ask for each change: is there a higher concentration, a larger surface, or higher temperature?'],
      solution: '<p>Higher concentration, higher temperature and larger surface area all increase the rate. Volume of acid and beaker size do not change the concentration.</p>'
    },
    {
      id: 'r2-2-q018', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.3',
      stem: '<p>Excess marble chips react with dilute hydrochloric acid and the gas is collected. The experiment is repeated with the same mass of marble as a powder and the same acid. How does the second volume–time curve compare with the first?</p>',
      options: [
        'Steeper at the start; larger final volume.',
        'Same gradient at the start; larger final volume.',
        'Steeper at the start; same final volume.',
        'Less steep at the start; same final volume.'
      ],
      answer: 2,
      misconception: {
        0: 'The final volume is fixed by the limiting reactant. The acid is limiting and its amount is unchanged, so the same amount of gas forms.',
        1: 'A larger surface area makes the reaction faster, so the initial gradient must change.',
        3: 'Powder has a larger surface area, so the rate increases, not decreases.'
      },
      hints: ['What sets the initial gradient? What sets the final volume?', 'Which reactant is limiting?'],
      solution: '<p>Larger surface area → faster → steeper initial gradient. The acid is still limiting and its amount is unchanged → same final volume.</p>'
    },
    {
      id: 'r2-2-q019', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.3',
      stem: '<p>Excess zinc reacts with 50.0 ' + U('cm3') + ' of 1.00 ' + U('mol dm-3') + ' sulfuric acid and the hydrogen is collected. The experiment is repeated with 50.0 ' + U('cm3') + ' of 0.500 ' + U('mol dm-3') + ' sulfuric acid. How does the second curve compare with the first?</p>',
      options: [
        'Less steep at the start; same final volume.',
        'Same gradient at the start; half the final volume.',
        'Steeper at the start; half the final volume.',
        'Less steep at the start; half the final volume.'
      ],
      answer: 3,
      misconception: {
        0: 'The acid is limiting, and there is now half as much acid in moles (same volume, half the concentration). So half as much hydrogen forms.',
        1: 'Lower concentration means less frequent collisions, so the initial gradient falls too.',
        2: 'Lower concentration slows the reaction; it cannot make it steeper.'
      },
      hints: ['Work out the amount of acid in each run with n = CV.', 'Concentration also controls the collision frequency.'],
      solution: '<p>Half the concentration → fewer collisions per unit time → shallower start. Half the amount of the limiting acid → half the final volume.</p>'
    },
    {
      id: 'r2-2-q020', level: 'sl', tier: 'exam', type: 'short', marks: 3,
      syllabus: 'Reactivity 2.2.3',
      stem: '<p>Explain, using collision theory, why the rate of a reaction increases when the temperature is increased.</p>',
      answer: '<p>At a higher temperature the particles have a greater average kinetic energy. A greater proportion of collisions have energy equal to or greater than the activation energy, so there are more successful collisions per unit time; this is the main reason. The particles also move faster, so collisions are more frequent.</p>',
      markscheme: [
        'Particles have greater (average) kinetic energy / move faster.',
        'A greater proportion / fraction of collisions (particles) have energy ≥ Ea.',
        'Collisions are more frequent (more collisions per unit time); the Ea effect is the more important one.'
      ],
      hints: ['There are two effects of temperature. Which is the bigger one?', 'Use the words “proportion” and “activation energy”.'],
      solution: '<p>Mention both: more frequent collisions, and a greater proportion with E ≥ Ea. “More collisions” alone, or “particles have more energy” alone, does not earn the key mark.</p>'
    },
    {
      id: 'r2-2-q021', level: 'sl', tier: 'exam', type: 'short', marks: 2,
      syllabus: 'Reactivity 2.2.3',
      stem: '<p>The gradient of a volume–time graph for a reaction decreases as time goes on. Explain why.</p>',
      answer: '<p>The reactants are used up, so their concentration falls. The frequency of collisions (and so of successful collisions) decreases, so the rate decreases.</p>',
      markscheme: [
        'Concentration of reactant(s) decreases as they are used up.',
        'Frequency of (successful) collisions decreases / fewer collisions per unit time.'
      ],
      hints: ['What happens to the reactants as the reaction goes on?', 'Write “frequency of collisions”, not just “fewer collisions”.'],
      solution: '<p>Lower reactant concentration → fewer collisions per unit time → lower rate. The gradient is zero when the limiting reactant is used up.</p>'
    },
    {
      id: 'r2-2-q022', level: 'sl', tier: 'exam', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 2.2.3',
      stem: '<p>0.750 ' + U('g') + ' of powdered calcium carbonate is added to 40.0 ' + U('cm3') + ' of 1.00 ' + U('mol dm-3') + ' hydrochloric acid.</p><p>' + C('CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)') + '</p><p>Calculate the final volume of carbon dioxide, in ' + U('cm3') + '. Take the molar volume of a gas under the conditions of the experiment as 24.0 ' + U('dm3 mol-1') + '.</p>',
      answer: 179.84, tolerance: '1%', sigfigs: 3, unit: 'cm3',
      hints: ['Find the amounts of CaCO<sub>3</sub> (<i>M</i> = 100.09 ' + U('g mol-1') + ') and HCl. Which is limiting?', 'The limiting reactant sets the amount of CO<sub>2</sub>. Then multiply by 24.0 ' + U('dm3 mol-1') + '.'],
      solution: M('<i>n</i>(CaCO<sub>3</sub>) = 0.750 / 100.09 = 0.0074933 mol') +
        M('<i>n</i>(HCl) = 0.0400 × 1.00 = 0.0400 mol; needed: 2 × 0.0074933 = 0.0150 mol, so HCl is in excess') +
        M('<i>n</i>(CO<sub>2</sub>) = 0.0074933 mol') +
        M('<i>V</i> = 0.0074933 × 24.0 = 0.17984 dm<sup>3</sup> = <b>180 ' + U('cm3') + '</b>')
    },
    {
      id: 'r2-2-q023', level: 'sl', tier: 'exam', type: 'order', marks: 2,
      syllabus: 'Reactivity 2.2.3',
      stem: '<p>Marble reacts with hydrochloric acid. The acid is in excess in each run. Put the runs in order of initial rate, <strong>slowest first</strong>.</p>',
      options: [
        '1.0 g of large chips, 0.50 mol dm<sup>−3</sup> acid, 20 °C',
        '1.0 g of large chips, 1.0 mol dm<sup>−3</sup> acid, 20 °C',
        '1.0 g of powder, 1.0 mol dm<sup>−3</sup> acid, 20 °C',
        '1.0 g of powder, 1.0 mol dm<sup>−3</sup> acid, 40 °C'
      ],
      hints: ['Each run differs from the one before it by one change only.', 'Each change (higher concentration, larger surface area, higher temperature) increases the rate.'],
      solution: '<p>Each step changes one factor in the direction that increases the rate: concentration, then surface area, then temperature.</p>'
    },

    /* ====================================================================
       Reactivity 2.2.4 — activation energy and Maxwell–Boltzmann
       ==================================================================== */
    {
      id: 'r2-2-q024', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.4',
      stem: '<p>What is the <strong>activation energy</strong>, Ea, of a reaction?</p>',
      options: [
        'The average kinetic energy of the reactant particles.',
        'The energy released when the products form.',
        'The minimum energy that colliding particles need for a successful collision.',
        'The difference in energy between the reactants and the products.'
      ],
      answer: 2,
      misconception: {
        0: 'Ea is a fixed barrier for the reaction. The average kinetic energy changes with temperature; Ea does not.',
        1: 'Energy released belongs to ΔH, not to the barrier the reactants must get over.',
        3: 'That is the enthalpy change, ΔH.'
      },
      hints: ['The guide’s definition has the word “minimum”.'],
      solution: '<p>Ea is the minimum energy that colliding particles need for a successful collision leading to a reaction.</p>'
    },
    {
      id: 'r2-2-q025', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.4',
      stem: '<p>A sample of gas is heated. How does its Maxwell–Boltzmann distribution curve change?</p>',
      options: [
        'The peak becomes lower and moves to a higher energy; the area under the curve is unchanged.',
        'The peak becomes higher and moves to a higher energy.',
        'The peak stays the same height and moves to a higher energy.',
        'The peak becomes lower and moves to a higher energy; the area under the curve increases.'
      ],
      answer: 0,
      misconception: {
        1: 'The curve spreads out over a wider range of energies. With the same number of particles, a wider curve must be lower.',
        2: 'If the curve spreads out and the height stayed the same, the area would grow. It cannot.',
        3: 'The area represents the total number of particles. Heating does not add particles.'
      },
      hints: ['The area under the curve is the number of particles.'],
      solution: '<p>Higher temperature: the peak moves to a higher energy and is lower, the curve is flatter with a longer tail, and the area is unchanged.</p>'
    },
    {
      id: 'r2-2-q026', level: 'sl', tier: 'foundation', type: 'multi', marks: 1,
      syllabus: 'Reactivity 2.2.4',
      stem: '<p>Which statements about a Maxwell–Boltzmann distribution curve are correct? Select <strong>all</strong> that apply.</p>',
      options: [
        'The curve starts at the origin.',
        'The area under the curve represents the total number of particles.',
        'The curve is not symmetrical.',
        'The curve meets the energy axis at a maximum energy.',
        'Most particles have energy greater than the activation energy.'
      ],
      answer: [0, 1, 2],
      misconception: {
        3: 'There is no maximum energy. The tail gets closer and closer to the axis but never reaches it.',
        4: 'For most reactions only a small fraction of particles is beyond Ea. If most were, the reaction would be very fast.'
      },
      hints: ['Think about the shape near zero energy and at very high energy.'],
      solution: '<p>The curve starts at the origin (no particle has zero energy), rises to a peak, then falls in a long tail that never touches the axis. It is not symmetrical. Its area is the number of particles.</p>'
    },
    {
      id: 'r2-2-q027', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.4',
      stem: '<p>On a Maxwell–Boltzmann distribution, the area under the curve to the right of the activation energy is shaded. What does the shaded area represent?</p>',
      options: [
        'The number of particles with energy equal to or greater than Ea.',
        'The number of collisions per second.',
        'The activation energy of the reaction.',
        'The enthalpy change of the reaction.'
      ],
      answer: 0,
      misconception: {
        1: 'The graph shows particles and their energies, not how often they collide.',
        2: 'Ea is a position on the energy axis, not an area.',
        3: 'ΔH does not appear on a Maxwell–Boltzmann curve.'
      },
      hints: ['The area under the whole curve is the number of particles.'],
      solution: '<p>The shaded area is the number (or fraction) of particles with E ≥ Ea: the ones that can react if they collide with the right orientation.</p>'
    },
    {
      id: 'r2-2-q028', level: 'sl', tier: 'exam', type: 'short', marks: 3,
      syllabus: 'Reactivity 2.2.4',
      stem: '<p>Describe the Maxwell–Boltzmann curves you would sketch for a gas at temperatures <i>T</i><sub>1</sub> and <i>T</i><sub>2</sub>, where <i>T</i><sub>2</sub> &gt; <i>T</i><sub>1</sub>, and use them to explain why the rate is higher at <i>T</i><sub>2</sub>.</p>',
      answer: '<p>Axes: number of particles (y) against kinetic energy (x). Both curves start at the origin. The <i>T</i><sub>2</sub> curve has a lower peak at a higher energy and a longer tail; the areas are equal. With Ea marked, the area beyond Ea is larger for <i>T</i><sub>2</sub>, so a greater proportion of particles have E ≥ Ea and there are more successful collisions per unit time.</p>',
      markscheme: [
        'Axes labelled: number (or fraction) of particles against kinetic energy.',
        'T₂ curve: lower peak, shifted to higher energy, same area (tail does not touch the axis).',
        'Ea marked; larger area beyond Ea at T₂, so a greater proportion of particles / collisions have E ≥ Ea.'
      ],
      hints: ['Three things earn marks: axes, the shapes of the two curves, and Ea with the areas.'],
      solution: '<p>Use the Maxwell–Boltzmann widget on this page to check your sketch.</p>'
    },
    {
      id: 'r2-2-q029', level: 'sl', tier: 'challenge', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.4',
      stem: '<p>A rise of 10 K near room temperature increases the collision frequency in a gas by less than 2 %, yet the rate of many reactions roughly doubles. Which explanation is correct?</p>',
      options: [
        'The activation energy decreases as the temperature rises.',
        'The collision frequency doubles for every 10 K rise.',
        'The orientation of collisions improves at higher temperature.',
        'The number of particles with E ≥ Ea increases by a much larger proportion than the collision frequency.'
      ],
      answer: 3,
      misconception: {
        0: 'Ea is a property of the reaction pathway. Temperature changes how many particles can get over the barrier, not the height of the barrier.',
        1: 'The stem says the collision frequency rises by less than 2 %.',
        2: 'Orientation depends on how the particles meet, not on their speed.'
      },
      hints: ['Look at the tail of the Maxwell–Boltzmann curve beyond Ea.'],
      solution: '<p>Ea is far out in the tail of the distribution. A small shift of the curve to higher energy makes the small area beyond Ea much larger in proportion, so the number of successful collisions per unit time rises sharply.</p>'
    },

    /* ====================================================================
       Reactivity 2.2.5 — catalysts
       ==================================================================== */
    {
      id: 'r2-2-q030', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.5',
      stem: '<p>How does a catalyst increase the rate of a reaction?</p>',
      options: [
        'It increases the kinetic energy of the reactant particles.',
        'It provides an alternative reaction pathway with a lower activation energy.',
        'It makes ΔH more negative.',
        'It moves the Maxwell–Boltzmann curve to higher energy.'
      ],
      answer: 1,
      misconception: {
        0: 'Only heating increases the kinetic energy of the particles. A catalyst works at the same temperature.',
        2: 'The reactants and products are the same, so ΔH is the same.',
        3: 'At the same temperature the curve is unchanged. A catalyst moves the Ea line, not the curve.'
      },
      hints: ['The guide’s wording has the words “alternative” and “pathway”.'],
      solution: '<p>A catalyst provides an alternative reaction pathway with a lower Ea. A larger proportion of collisions have E ≥ Ea, so the rate increases.</p>'
    },
    {
      id: 'r2-2-q031', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.5',
      stem: '<p>A catalyst is added to an exothermic reaction. What happens to ΔH?</p>',
      options: ['It does not change.', 'It becomes more negative.', 'It becomes less negative.', 'It becomes zero.'],
      answer: 0,
      misconception: {
        1: 'A catalyst does not release energy. The energies of the reactants and products do not change.',
        2: 'A catalyst lowers the barrier, not the energy difference between reactants and products.',
        3: 'The reactants and products are still the same, so the energy difference between them is the same.'
      },
      hints: ['ΔH is the energy of the products minus the energy of the reactants.'],
      solution: '<p>ΔH is unchanged. Only the height of the barrier (Ea) is lower.</p>'
    },
    {
      id: 'r2-2-q032', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.5',
      stem: '<p>What is an <strong>enzyme</strong>?</p>',
      options: ['A reactant that is used up in cells.', 'A biological catalyst.', 'A product of respiration.', 'A substance that raises the activation energy of a reaction.'],
      answer: 1,
      misconception: {
        0: 'An enzyme is not used up; like any catalyst it is still there at the end.',
        2: 'Enzymes are proteins that speed up reactions; they are not waste products.',
        3: 'A catalyst lowers Ea by providing an alternative pathway.'
      },
      hints: ['The guide gives the name for catalysts in living things.'],
      solution: '<p>Biological catalysts are called enzymes.</p>'
    },
    {
      id: 'r2-2-q033', level: 'sl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 2.2.5',
      stem: '<p>For a reaction, ΔH = −85 ' + U('kJ mol-1') + '. With a catalyst, the activation energy of the forward reaction is 48 ' + U('kJ mol-1') + '.</p><p>Calculate the activation energy of the <strong>reverse</strong> reaction with the catalyst, in ' + U('kJ mol-1') + '.</p>',
      answer: 133, tolerance: { abs: 0.5 }, unit: 'kJ mol-1',
      hints: ['Sketch the profile. The products are 85 kJ mol⁻¹ below the reactants.', 'From the products, the climb to the top of the barrier is 85 + 48.'],
      solution: M('Ea(reverse) = Ea(forward) − ΔH = 48 − (−85) = <b>133 ' + U('kJ mol-1') + '</b>')
    },
    {
      id: 'r2-2-q034', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.5',
      stem: '<p>A catalyst is added to a reaction at constant temperature. How does the Maxwell–Boltzmann diagram change?</p>',
      options: [
        'The curve moves to higher energy.',
        'The curve is unchanged; the Ea line moves to a lower energy, so the area beyond it is larger.',
        'The curve becomes taller and narrower.',
        'A second curve is drawn for the catalysed reaction.'
      ],
      answer: 1,
      misconception: {
        0: 'That is the effect of raising the temperature, not of a catalyst.',
        2: 'The curve shape depends only on temperature, which is constant.',
        3: 'There is one sample at one temperature, so there is one curve. Only the Ea markers differ.'
      },
      hints: ['The temperature is the same, so the particles have the same energies.'],
      solution: '<p>One curve; two Ea lines. Ea(catalysed) is to the left, so a larger area (more particles) has E ≥ Ea(cat).</p>'
    },
    {
      id: 'r2-2-q035', level: 'sl', tier: 'exam', type: 'short', marks: 3,
      syllabus: 'Reactivity 2.2.5',
      stem: '<p>Explain, with reference to a Maxwell–Boltzmann distribution, how a catalyst increases the rate of a reaction.</p>',
      answer: '<p>The catalyst provides an alternative reaction pathway with a lower activation energy. On the Maxwell–Boltzmann distribution, Ea(cat) is at a lower energy, so a greater proportion of particles have energy ≥ Ea(cat). So there are more successful collisions per unit time.</p>',
      markscheme: [
        'Alternative reaction pathway with lower Ea.',
        'Greater proportion / area of particles with E ≥ Ea(cat) on the (same) distribution.',
        'More successful collisions per unit time (collision frequency itself unchanged).'
      ],
      hints: ['“Lowers Ea” alone is not enough: say how.', 'Refer to the area under the curve beyond Ea.'],
      solution: '<p>The curve does not change (same temperature). Only the Ea line moves left.</p>'
    },
    {
      id: 'r2-2-q036', level: 'sl', tier: 'challenge', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.5',
      stem: '<p>A catalyst lowers the activation energy of the forward reaction of an exothermic reaction by 40 ' + U('kJ mol-1') + '. By how much does it lower the activation energy of the reverse reaction?</p>',
      options: ['Not at all.', 'By 40 ' + U('kJ mol-1') + '.', 'By more than 40 ' + U('kJ mol-1') + '.', 'By an amount that depends on ΔH.'],
      answer: 1,
      misconception: {
        0: 'Both directions pass over the same barrier. Lowering the barrier lowers it for both.',
        2: 'The reactant and product levels do not move, so both climbs shrink by exactly the drop in the top of the barrier.',
        3: 'ΔH is the same with and without the catalyst, so it cancels out.'
      },
      hints: ['Draw the profile. Which level moves when a catalyst is added?'],
      solution: '<p>Ea(reverse) = Ea(forward) − ΔH. ΔH does not change, so both activation energies fall by 40 ' + U('kJ mol-1') + '.</p>'
    },

    /* ====================================================================
       Challenge: chains across 2.2.1–2.2.5
       ==================================================================== */
    {
      id: 'r2-2-q037', level: 'sl', tier: 'challenge', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 2.2.1',
      stem: '<p>Marble chips react with 50.0 ' + U('cm3') + ' of hydrochloric acid (marble in excess). At one moment, the tangent to the volume–time graph of CO<sub>2</sub> has a gradient of 0.80 ' + U('cm3 s-1') + '.</p><p>' + C('CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)') + '</p><p>Calculate the rate at which the concentration of HCl is decreasing at that moment, in ' + RATE + '. Take the molar volume of a gas as 24.0 ' + U('dm3 mol-1') + '.</p>',
      answer: 1.3333e-3, tolerance: '1%', sigfigs: [2, 3], unit: 'mol dm-3 s-1',
      hints: ['Convert 0.80 cm³ s⁻¹ into mol s⁻¹ of CO<sub>2</sub> (24.0 dm³ = 24 000 cm³).', 'Two mol of HCl are used for each mol of CO<sub>2</sub>. Then divide by the volume of the solution in dm³.'],
      solution: M('CO<sub>2</sub>: 0.80 / 24 000 = ' + E('3.33', -5) + ' mol s<sup>−1</sup>') +
        M('HCl: 2 × ' + E('3.33', -5) + ' = ' + E('6.67', -5) + ' mol s<sup>−1</sup>') +
        M('rate = ' + E('6.67', -5) + ' / 0.0500 = <b>' + E('1.3', -3) + ' ' + RATE + '</b>')
    },
    {
      id: 'r2-2-q038', level: 'sl', tier: 'challenge', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 2.2.1',
      stem: '<p>A reaction gives off carbon dioxide and is followed by mass loss. A tangent to the mass lost–time curve at 30 ' + U('s') + ' passes through (0 ' + U('s') + ', 0.140 ' + U('g') + ') and (80 ' + U('s') + ', 0.420 ' + U('g') + ').</p><p>Calculate the rate of formation of CO<sub>2</sub> at 30 ' + U('s') + ', in ' + U('mol s-1') + '.</p>',
      answer: 7.953e-5, tolerance: '1%', sigfigs: [2, 3], unit: 'mol s-1',
      hints: ['First find the gradient in g s⁻¹.', 'Divide by the molar mass of CO<sub>2</sub>, 44.01 g mol⁻¹.'],
      solution: M('gradient = (0.420 − 0.140) / 80 = 0.00350 g s<sup>−1</sup>') +
        M('rate = 0.00350 / 44.01 = <b>' + E('7.95', -5) + ' ' + U('mol s-1') + '</b>')
    },
    {
      id: 'r2-2-q039', level: 'sl', tier: 'challenge', type: 'multi', marks: 2,
      syllabus: 'Reactivity 2.2.3',
      stem: '<p>Excess marble chips react with hydrochloric acid (run 1). In run 2 the final volume of CO<sub>2</sub> is the <strong>same</strong> but the initial rate is <strong>higher</strong>. Which single changes could explain run 2? Select <strong>all</strong> that apply.</p>',
      options: [
        'The same mass of marble as smaller chips.',
        'A higher temperature.',
        'The same amount of acid in half the volume (twice the concentration).',
        'Twice the concentration of acid, same volume.',
        'A larger volume of the same acid.'
      ],
      answer: [0, 1, 2],
      misconception: {
        3: 'This doubles the amount of the limiting acid, so the final volume doubles too.',
        4: 'More acid of the same concentration: the rate stays about the same, but there is more acid, so more gas forms.'
      },
      hints: ['Final volume depends only on the amount of the limiting reactant (the acid).', 'Rate depends on concentration, surface area and temperature.'],
      solution: '<p>Any change that raises the rate while keeping the amount (mol) of acid fixed fits: larger surface area, higher temperature, or the same moles at higher concentration.</p>'
    },
    {
      id: 'r2-2-q040', level: 'sl', tier: 'challenge', type: 'short', marks: 3,
      syllabus: 'Reactivity 2.2.4',
      stem: '<p>The combustion of methane is very exothermic, yet a mixture of methane and air does not react at room temperature until a spark is applied. Once lit, it keeps burning. Explain these observations.</p>',
      answer: '<p>The activation energy is high, so at room temperature almost no molecules have E ≥ Ea and the rate is negligible. The spark gives some molecules enough energy to react. The reaction is exothermic, so the energy released heats nearby molecules so that a large proportion have E ≥ Ea, and the reaction continues.</p>',
      markscheme: [
        'High activation energy: very few particles have E ≥ Ea at room temperature.',
        'The spark supplies energy so that some collisions have E ≥ Ea.',
        'Energy released by the exothermic reaction raises the temperature, so more particles have E ≥ Ea and the reaction sustains itself.'
      ],
      hints: ['ΔH tells you how much energy is released, not how fast.', 'Where does the energy for the next molecules come from once it is burning?'],
      solution: '<p>Thermodynamics (ΔH) and kinetics (Ea) are different questions. A very exothermic reaction can be very slow if Ea is high. (Reactivity 1 link.)</p>'
    },
    {
      id: 'r2-2-q041', level: 'sl', tier: 'challenge', type: 'short', marks: 2,
      syllabus: 'Reactivity 2.2.5',
      stem: '<p>A student writes: “A catalyst speeds up a reaction because it gives the particles more energy, so more of them have enough energy to react.” Identify the error and correct it.</p>',
      answer: '<p>A catalyst does not change the energy of the particles (the distribution is the same at the same temperature). It provides an alternative pathway with a lower activation energy, so more of the existing particles have E ≥ Ea(cat).</p>',
      markscheme: [
        'Error: a catalyst does not increase the (kinetic) energy of the particles / the Maxwell–Boltzmann curve is unchanged.',
        'Correction: alternative pathway with lower Ea, so a greater proportion of particles have E ≥ Ea(cat).'
      ],
      hints: ['What changes the energy of particles? What does a catalyst change instead?'],
      solution: '<p>Only temperature changes the particle energies. The catalyst moves the Ea line, not the curve.</p>'
    }
  ]);
})();
