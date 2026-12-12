/* ==========================================================================
   Question bank: Lab 14 — Le Chatelier's principle and the equilibrium constant (Reactivity 2.3)
   14 original Paper 1B style questions. 8 SL (Reactivity 2.3.3, 2.3.4), 6 AHL (Reactivity 2.3.5, 2.3.6). Schema: docs/AUTHORING.md §4.
   Numbers checked by script: 1 / 0.050 = 20; Q = 1.2e-4 / (3.0e-3 x 2.0e-4) = 200;
   x = 0.395 / 4.53e3 = 8.72e-5, Kc = 8.72e-5 / ((6.00e-3 - 8.72e-5)(2.00e-4 - 8.72e-5)) = 130.7;
   (152 - 140) / 140 x 100 = 8.57 %.
   ========================================================================== */
(function () {
  'use strict';
  function M(line) { return '<div class="worked__math">' + line + '</div>'; }
  var ID = 'lab-equilibrium';

  S1.questions.register(ID, [
    {
      id: ID + '-q001', topic: ID, level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.3.4',
      stem: '<p>A red equilibrium mixture contains <span class="chem">Fe^3+(aq)</span>, <span class="chem">SCN-(aq)</span> and <span class="chem">[Fe(SCN)]^2+(aq)</span>. A student adds a few drops of concentrated iron(III) nitrate solution at constant temperature. What is observed and why?</p>',
      options: [
        'The colour becomes deeper red, because the position of equilibrium shifts right and <i>K</i> increases.',
        'The colour becomes deeper red, because the position of equilibrium shifts right and <i>K</i> is unchanged.',
        'The colour fades, because the position of equilibrium shifts left to use up the added iron(III) ions.',
        'The colour is unchanged, because iron(III) ions are not coloured.'
      ],
      answer: 1,
      misconception: {
        0: 'The shift is correct, but <i>K</i> only changes with temperature. Adding a reactant changes the concentrations, and they settle at a new equilibrium with the same <i>K</i>.',
        2: 'The system opposes the change. Adding a reactant is opposed by using some of it up, which is the forward reaction, so the position shifts right.',
        3: 'Iron(III) ions are a reactant. Adding more of a reactant shifts the position, and the complex it forms is red.'
      },
      hints: ['Added reactant: which direction uses it up?', 'Does K change when the temperature has not changed?'],
      solution: '<p>Adding Fe<sup>3+</sup> increases the concentration of a reactant. The system partly opposes the change by using some of it up: the position shifts to the right, more [Fe(SCN)]<sup>2+</sup> forms and the colour deepens. The temperature is constant, so <i>K</i> is unchanged.</p>'
    },
    {
      id: ID + '-q002', topic: ID, level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.3.4',
      stem: '<p>Silver nitrate solution is added to the red equilibrium mixture of <span class="chem">Fe^3+(aq) + SCN-(aq) &lt;=&gt; [Fe(SCN)]^2+(aq)</span>. A white precipitate forms and the red colour fades. Which is the best explanation?</p>',
      options: [
        'Silver ions are a catalyst, so the reverse reaction becomes faster than the forward reaction.',
        'Silver ions dilute the mixture, and dilution alone makes the colour fade.',
        'Silver ions react with the red complex and destroy it.',
        'Silver ions remove thiocyanate ions as a precipitate, so the position of equilibrium shifts to the left.'
      ],
      answer: 3,
      misconception: {
        0: 'A catalyst speeds up the forward and reverse reactions equally and does not change the position of equilibrium. Also, silver is not a catalyst here: it is consumed in the precipitate.',
        1: 'A few drops barely dilute the mixture. The fading is a chemical effect of removing an ion, not just dilution.',
        2: 'The silver ions react with free SCN<sup>−</sup>, not with the complex. The complex then dissociates to replace the SCN<sup>−</sup> that was removed.'
      },
      hints: ['Which ion in the equilibrium forms an insoluble salt with silver?'],
      solution: '<p>Ag<sup>+</sup>(aq) + SCN<sup>−</sup>(aq) → AgSCN(s). Removing SCN<sup>−</sup> lowers a reactant concentration, so the position shifts to the left (the direction that makes more SCN<sup>−</sup>). [Fe(SCN)]<sup>2+</sup> dissociates and the red colour fades.</p>'
    },
    {
      id: ID + '-q003', topic: ID, level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.3.4',
      stem: '<p>A test tube containing the red equilibrium mixture of <span class="chem">Fe^3+(aq) + SCN-(aq) &lt;=&gt; [Fe(SCN)]^2+(aq)</span> is placed in a hot water bath. The colour fades. What can be deduced?</p>',
      options: [
        'The forward reaction is exothermic and <i>K</i> decreases.',
        'The forward reaction is exothermic and <i>K</i> increases.',
        'The forward reaction is endothermic and <i>K</i> decreases.',
        'The forward reaction is endothermic and <i>K</i> is unchanged.'
      ],
      answer: 0,
      misconception: {
        1: 'If <i>K</i> increased, more complex would form and the red would deepen. The colour faded, so <i>K</i> decreased.',
        2: 'Heating favours the endothermic direction. The reverse reaction is favoured here, so the reverse reaction is the endothermic one, and the forward reaction is exothermic.',
        3: 'The temperature has changed, and temperature is the one change that alters <i>K</i>.'
      },
      hints: ['Raising the temperature favours the endothermic direction. Which direction did the position shift?'],
      solution: '<p>The colour fades, so the position shifts left, towards the reactants. Raising the temperature favours the endothermic direction, so the reverse reaction is endothermic and the forward reaction is exothermic. Less product at equilibrium means <i>K</i> has decreased.</p>'
    },
    {
      id: ID + '-q004', topic: ID, level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.3.4',
      stem: '<p>A pink solution of cobalt(II) chloride in chloride ions turns blue when warmed and returns to pink when cooled in ice.</p><p class="chem">[Co(H2O)6]^2+(aq) + 4Cl-(aq) &lt;=&gt; [CoCl4]^2-(aq) + 6H2O(l)&nbsp;&nbsp;&nbsp;pink → blue</p><p>Which statement is correct?</p>',
      options: [
        'The forward reaction is exothermic and <i>K</i> is larger at the higher temperature.',
        'The forward reaction is exothermic and <i>K</i> is smaller at the higher temperature.',
        'The forward reaction is endothermic and <i>K</i> is larger at the higher temperature.',
        'The forward reaction is endothermic and <i>K</i> is the same at both temperatures.'
      ],
      answer: 2,
      misconception: {
        0: 'Warming shifts the position towards the endothermic direction. If the forward reaction were exothermic, warming would favour the reactants and the solution would turn pinker.',
        1: 'Warming made more blue complex, so the forward reaction is favoured by heat, which means it is endothermic.',
        3: 'The concentrations changed with temperature while nothing was added: that is only possible if <i>K</i> has changed.'
      },
      hints: ['Warming gives more of the blue product. Which kind of reaction does heat favour?'],
      solution: '<p>Warming gives more [CoCl<sub>4</sub>]<sup>2−</sup>: the forward reaction is favoured by a higher temperature, so it is endothermic. More product at equilibrium at the higher temperature means <i>K</i> is larger there. No reagent was added, so the change of concentrations must come from a change of <i>K</i>.</p>'
    },
    {
      id: ID + '-q005', topic: ID, level: 'sl', tier: 'exam', type: 'short', marks: 2,
      syllabus: 'Reactivity 2.3.4',
      stem: '<p>Concentrated hydrochloric acid is added to a violet solution of cobalt(II) chloride, and the solution turns blue.</p><p class="chem">[Co(H2O)6]^2+(aq) + 4Cl-(aq) &lt;=&gt; [CoCl4]^2-(aq) + 6H2O(l)</p><p>Explain the colour change, and state what happens to the value of <i>K</i>.</p>',
      answer: '<p>Adding the acid increases the concentration of chloride ions, so the position of equilibrium shifts to the right to use up some of the added chloride (more blue [CoCl<sub>4</sub>]<sup>2−</sup> forms). <i>K</i> is unchanged, because it depends only on temperature.</p>',
      markscheme: [
        'Chloride ion concentration increases, so the position of equilibrium shifts to the right (forward) and more of the blue [CoCl<sub>4</sub>]<sup>2−</sup> forms.',
        '<i>K</i> is unchanged because the temperature is constant (only temperature changes <i>K</i>).'
      ],
      hints: ['Which species in the equilibrium does hydrochloric acid supply?']
    },
    {
      id: ID + '-q006', topic: ID, level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Tool 1',
      stem: '<p>In an experiment, 1 cm<sup>3</sup> of concentrated hydrochloric acid is added to a cobalt(II) chloride solution. Which precaution is the most appropriate?</p>',
      options: [
        'Work on an open bench and wear a lab coat only.',
        'Work in a fume cupboard and wear eye protection and gloves.',
        'Warm the acid first so that it mixes more quickly.',
        'Pour any leftover acid and cobalt solution down the sink with a lot of water.'
      ],
      answer: 1,
      misconception: {
        0: 'Concentrated hydrochloric acid is corrosive and its fumes irritate the lungs. Eye protection is needed too, and a fume cupboard.',
        2: 'Warming concentrated acid increases the fumes and makes the hazard worse.',
        3: 'Cobalt compounds are toxic and harmful to the environment; they go in a labelled waste container.'
      },
      hints: ['What are the hazards of concentrated hydrochloric acid, and of cobalt(II) chloride?'],
      solution: '<p>Concentrated HCl is corrosive and gives off irritating fumes, so it is used in a fume cupboard with eye protection and gloves. Cobalt solutions are toxic, so the waste is collected, not poured away.</p>'
    },
    {
      id: ID + '-q007', topic: ID, level: 'sl', tier: 'exam', type: 'multi', marks: 1,
      syllabus: 'Tool 1',
      stem: '<p>A student investigates the effect of temperature on a cobalt(II) chloride equilibrium mixture by placing identical tubes in water baths at different temperatures and recording the colour. Which are <strong>controlled</strong> variables? Select all that apply.</p>',
      options: [
        'The volume of the cobalt solution in each tube.',
        'The temperature of the water bath.',
        'The time each tube is left in its bath.',
        'The colour of the solution.'
      ],
      answer: [0, 2],
      misconception: {
        1: 'The temperature is the variable the student changes on purpose: it is the independent variable.',
        3: 'The colour is what is observed in response: it is the dependent variable.'
      },
      hints: ['A controlled variable is kept the same in every tube. Which quantity is changed on purpose, and which is observed?'],
      solution: '<p>The temperature is the independent variable and the colour is the dependent variable. The volume of solution and the time in the bath are kept the same, so they are controlled.</p>'
    },
    {
      id: ID + '-q008', topic: ID, level: 'sl', tier: 'exam', type: 'numeric', marks: 1,
      syllabus: 'Reactivity 2.3.3',
      stem: '<p>At a certain temperature, <i>K</i> = 0.050 for <span class="chem">[Co(H2O)6]^2+(aq) + 4Cl-(aq) &lt;=&gt; [CoCl4]^2-(aq) + 6H2O(l)</span> (water omitted from the expression). Calculate <i>K</i> for the reverse reaction at the same temperature.</p>',
      answer: 20, tolerance: '1%', sigfigs: [1, 2, 3],
      hints: ['The expression for the reverse reaction is the reciprocal of the forward one.'],
      solution: M('<i>K</i>′ = 1 ÷ <i>K</i> = 1 ÷ 0.050 = 20') + '<p>A forward <i>K</i> below 1 means reactants are favoured; the reverse reaction has <i>K</i> above 1 and is favoured.</p>'
    },
    {
      id: ID + '-q009', topic: ID, level: 'ahl', tier: 'exam', type: 'numeric', marks: 1,
      syllabus: 'Reactivity 2.3.5',
      stem: '<p>For <span class="chem">Fe^3+(aq) + SCN-(aq) &lt;=&gt; [Fe(SCN)]^2+(aq)</span>, a mixture has [Fe<sup>3+</sup>] = 3.0 × 10<sup>−3</sup> mol dm<sup>−3</sup>, [SCN<sup>−</sup>] = 2.0 × 10<sup>−4</sup> mol dm<sup>−3</sup> and [[Fe(SCN)]<sup>2+</sup>] = 1.2 × 10<sup>−4</sup> mol dm<sup>−3</sup>. Calculate the reaction quotient, <i>Q</i>.</p>',
      answer: 200, tolerance: '2%', sigfigs: [1, 2, 3],
      hints: ['<i>Q</i> has the same expression as <i>K</i>, using the concentrations now.'],
      solution: M('<i>Q</i> = [[Fe(SCN)]<sup>2+</sup>] ÷ ([Fe<sup>3+</sup>][SCN<sup>−</sup>])') + M('= 1.2 × 10<sup>−4</sup> ÷ (3.0 × 10<sup>−3</sup> × 2.0 × 10<sup>−4</sup>) = 200') + '<p>With <i>K</i> = 1.4 × 10<sup>2</sup>, <i>Q</i> &gt; <i>K</i>: the net reaction goes to the left.</p>'
    },
    {
      id: ID + '-q010', topic: ID, level: 'ahl', tier: 'challenge', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.3.5',
      stem: '<p>An equilibrium mixture of <span class="chem">Fe^3+(aq) + SCN-(aq) &lt;=&gt; [Fe(SCN)]^2+(aq)</span> is diluted by adding an equal volume of water at constant temperature. Which statement about the mixture immediately after dilution is correct?</p>',
      options: [
        '<i>Q</i> = <i>K</i> ÷ 2, so the net reaction goes to the right.',
        '<i>Q</i> = <i>K</i>, because the temperature has not changed.',
        '<i>Q</i> = 2<i>K</i>, so the net reaction goes to the left.',
        '<i>Q</i> = 4<i>K</i>, so the net reaction goes to the left.'
      ],
      answer: 2,
      misconception: {
        0: 'Halving each concentration halves the numerator but divides the denominator by four. Work out the ratio carefully.',
        1: '<i>K</i> is unchanged, but <i>Q</i> uses concentrations at that moment, and they have all changed.',
        3: 'The numerator is halved and the denominator is quartered, so <i>Q</i> doubles, not quadruples.'
      },
      hints: ['Halve each of the three concentrations in the expression for <i>Q</i>. How does the ratio change?'],
      solution: M('<i>Q</i> = (<i>c</i> ÷ 2) ÷ [(<i>a</i> ÷ 2)(<i>b</i> ÷ 2)] = 2 × <i>c</i> ÷ (<i>a</i><i>b</i>) = 2<i>K</i>') + '<p><i>Q</i> &gt; <i>K</i>, so the net reaction goes to the left: more of the side with more dissolved particles (two against one). This agrees with Le Châtelier’s principle.</p>'
    },
    {
      id: ID + '-q011', topic: ID, level: 'ahl', tier: 'challenge', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 2.3.6',
      stem: '<p>A mixture is made with [Fe<sup>3+</sup>]<sub>0</sub> = 6.00 × 10<sup>−3</sup> mol dm<sup>−3</sup> and [SCN<sup>−</sup>]<sub>0</sub> = 2.00 × 10<sup>−4</sup> mol dm<sup>−3</sup>. Its absorbance in a colorimeter is 0.395. A calibration graph for [Fe(SCN)]<sup>2+</sup> is a straight line through the origin with gradient 4.53 × 10<sup>3</sup> dm<sup>3</sup> mol<sup>−1</sup>. Calculate <i>K</i><sub>c</sub> for <span class="chem">Fe^3+(aq) + SCN-(aq) &lt;=&gt; [Fe(SCN)]^2+(aq)</span>.</p>',
      answer: 130.7, tolerance: '3%', sigfigs: [2, 3],
      hints: ['Find [[Fe(SCN)]<sup>2+</sup>] at equilibrium from absorbance ÷ gradient.', 'Subtract that from both starting concentrations (ICE table), then use <i>K</i><sub>c</sub> = [complex] ÷ ([Fe<sup>3+</sup>][SCN<sup>−</sup>]).'],
      solution: M('<i>x</i> = 0.395 ÷ 4.53 × 10<sup>3</sup> = 8.72 × 10<sup>−5</sup> mol dm<sup>−3</sup>') + M('[Fe<sup>3+</sup>]<sub>eq</sub> = 6.00 × 10<sup>−3</sup> − 8.72 × 10<sup>−5</sup> = 5.91 × 10<sup>−3</sup>') + M('[SCN<sup>−</sup>]<sub>eq</sub> = 2.00 × 10<sup>−4</sup> − 8.72 × 10<sup>−5</sup> = 1.13 × 10<sup>−4</sup>') + M('<i>K</i><sub>c</sub> = 8.72 × 10<sup>−5</sup> ÷ (5.91 × 10<sup>−3</sup> × 1.13 × 10<sup>−4</sup>) = 131 (about 1.3 × 10<sup>2</sup>)')
    },
    {
      id: ID + '-q012', topic: ID, level: 'ahl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.3.6',
      stem: '<p>To calibrate a colorimeter for [Fe(SCN)]<sup>2+</sup>, standards are made with a large excess of Fe<sup>3+</sup> and different small amounts of SCN<sup>−</sup>. Why is the large excess of Fe<sup>3+</sup> used?</p>',
      options: [
        'Almost all the SCN<sup>−</sup> is converted to the complex, so [[Fe(SCN)]<sup>2+</sup>] is very nearly equal to the starting [SCN<sup>−</sup>].',
        'It increases the value of <i>K</i>, so that the complex is more stable.',
        'It acts as a catalyst, so the standards reach equilibrium sooner.',
        'It makes the solution colourless, so the colorimeter reads zero for the blank.'
      ],
      answer: 0,
      misconception: {
        1: '<i>K</i> depends only on temperature. Adding more reactant shifts the position, not <i>K</i>.',
        2: 'Fe<sup>3+</sup> is a reactant, not a catalyst, and a catalyst would not change the position of equilibrium.',
        3: 'The blank is a separate solution with no SCN<sup>−</sup>. Fe<sup>3+</sup> is pale yellow and absorbs a little light, which is why the blank must contain it.'
      },
      hints: ['What does a large excess of one reactant do to the position of equilibrium?'],
      solution: '<p>With a large excess of Fe<sup>3+</sup> the position is pushed so far to the right that nearly all the SCN<sup>−</sup> is converted. The concentration of the complex in each standard is then almost exactly the starting concentration of SCN<sup>−</sup>, which is known from the volumes used. This gives the calibration line.</p>'
    },
    {
      id: ID + '-q013', topic: ID, level: 'ahl', tier: 'challenge', type: 'short', marks: 2,
      syllabus: 'Reactivity 2.3.6',
      stem: '<p>A student zeroes the colorimeter with distilled water instead of a blank containing Fe<sup>3+</sup> and nitric acid. Fe<sup>3+</sup> absorbs a little light at the wavelength used. State the effect of this error on the calibration line and on the values of <i>K</i><sub>c</sub>, and suggest an improvement.</p>',
      answer: '<p>Every absorbance reading is too high (the calibration line has a positive intercept, and the amount of the shift differs between tubes with different [Fe<sup>3+</sup>]). The concentrations of the complex found from the line are therefore wrong, so the values of <i>K</i><sub>c</sub> are systematically wrong. Zero the colorimeter with a blank that has the same Fe<sup>3+</sup> and acid but no thiocyanate.</p>',
      markscheme: [
        'Systematic error: all the absorbances are raised (positive intercept), by an amount that depends on [Fe<sup>3+</sup>], so [Fe(SCN)<sup>2+</sup>] and <i>K</i><sub>c</sub> are wrong in the same direction (too high if the same line is used).',
        'Use a blank containing the same Fe<sup>3+</sup> and acid concentration but no SCN<sup>−</sup> to zero the colorimeter. Accept: subtract the absorbance of Fe<sup>3+</sup> alone.'
      ],
      hints: ['Does repeating the measurement remove this error? Is it random or systematic?']
    },
    {
      id: ID + '-q014', topic: ID, level: 'ahl', tier: 'exam', type: 'numeric', marks: 1,
      syllabus: 'Reactivity 2.3.6',
      stem: '<p>A student finds the mean <i>K</i><sub>c</sub> of the iron(III) thiocyanate equilibrium to be 1.52 × 10<sup>2</sup>. The textbook value is 1.40 × 10<sup>2</sup>. Calculate the percentage error.</p>',
      answer: 8.571, tolerance: '2%', sigfigs: [1, 2, 3], unit: '%',
      hints: ['Percentage error = |experimental − literature| ÷ literature × 100.'],
      solution: M('% error = (152 − 140) ÷ 140 × 100 = 8.6 %') + '<p>If the percentage uncertainty of the method is larger than this (about 7 % in the worked example in the lab), the difference is within the uncertainty; if it is smaller, a systematic error is likely.</p>'
    }
  ]);
})();
