/* ==========================================================================
   Question bank: Reactivity 2.3 — How far? The extent of chemical change
   51 original questions. Reactivity 2.3.1–2.3.4 are SL and HL core ('sl');
   2.3.5–2.3.7 are Additional HL ('ahl').
   Schema and rules: docs/AUTHORING.md. Scope: docs/research/syllabus-reactivity2.md.
   R = 8.31 J K-1 mol-1 (data booklet). K is written without units.
   Every numeric answer was recomputed in node (writer's scratch script).
   Load order on a page: chem.js, core.js, quiz.js, then this file.
   ========================================================================== */
(function () {
  'use strict';

  function M(line) { return '<div class="worked__math">' + line + '</div>'; }
  function P(text) { return '<p>' + text + '</p>'; }
  function C(f) { return '<span class="chem">' + f + '</span>'; }
  function U(u) { return '<span class="unit">' + u + '</span>'; }
  function E(a, b) { return a + ' × 10<sup>' + String(b).replace('-', '−') + '</sup>'; }
  function FR(a, b) { return '<span class="frac"><span>' + a + '</span><span>' + b + '</span></span>'; }
  function B(f) { return '[' + f + ']'; }                      // concentration bracket (f is already HTML)
  var MOLDM = U('mol dm-3');
  var KJ = U('kJ mol-1');

  S1.questions.register('r2-3', [

    /* ====================================================================
       Reactivity 2.3.1 — dynamic equilibrium
       ==================================================================== */
    {
      id: 'r2-3-q001', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.3.1',
      stem: '<p>Which statement is correct for a reversible reaction at dynamic equilibrium in a closed system?</p>',
      options: [
        'The concentrations of the reactants and the products are equal.',
        'The forward and backward reactions have both stopped.',
        'The rate of the forward reaction equals the rate of the backward reaction.',
        'The rate of the forward reaction is greater than the rate of the backward reaction.'
      ],
      answer: 2,
      misconception: {
        0: 'At equilibrium the concentrations are <em>constant</em>, not equal. A mixture can be 95 % products and still be at equilibrium.',
        1: 'Both reactions continue. That is what “dynamic” means. They go at the same rate, so there is no overall change.',
        3: 'If the forward rate were greater, products would keep building up and the concentrations would still be changing.'
      },
      hints: ['“Dynamic” tells you that something is still happening.', 'Ask what has to be true for the concentrations to stop changing while both reactions continue.'],
      solution: P('At dynamic equilibrium both reactions continue at the same rate. Every product particle that forms is balanced by one that turns back, so the concentrations stay constant. They are usually not equal.')
    },
    {
      id: 'r2-3-q002', level: 'sl', tier: 'foundation', type: 'multi', marks: 1,
      syllabus: 'Reactivity 2.3.1',
      stem: '<p>Which are characteristics of a system at dynamic equilibrium? Select <strong>all</strong> that apply.</p>',
      options: [
        'It is a closed system: no matter enters or leaves.',
        'Macroscopic properties such as colour and pressure are constant.',
        'The amount of product is equal to the amount of reactant.',
        'Reactant particles are still turning into product particles.',
        'No more collisions take place between reactant particles.'
      ],
      answer: [0, 1, 3],
      misconception: {
        2: 'The amounts are constant, but almost never equal. Their ratio depends on the value of K.',
        4: 'Particles keep colliding and reacting in both directions. The two rates are simply equal.'
      },
      hints: ['There are three correct statements.', 'Think about what you can measure (colour, pressure) and what is happening to the particles.'],
      solution: P('Correct: closed system; constant macroscopic properties (colour, pressure, concentration); both reactions continue at equal rates. The amounts of reactants and products are constant but not equal, and collisions never stop.')
    },
    {
      id: 'r2-3-q003', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.3.1',
      stem: '<p>Some water is sealed in a flask and kept at 30 °C. After a while the pressure of water vapour in the flask stops changing. Which statement explains this?</p>',
      options: [
        'Evaporation has stopped because the air in the flask is saturated.',
        'The rate of evaporation equals the rate of condensation.',
        'All the liquid water has evaporated.',
        'The rate of condensation is greater than the rate of evaporation.'
      ],
      answer: 1,
      misconception: {
        0: 'Molecules at the surface keep escaping. Evaporation never stops while there is liquid present.',
        2: 'Liquid is still present: the vapour pressure is constant because a balance has been reached, not because the liquid has gone.',
        3: 'If condensation were faster, the amount of vapour would fall and the pressure would keep dropping.'
      },
      hints: ['This is a physical equilibrium: <span class="chem">H2O(l) <=> H2O(g)</span>.', 'What two processes are happening at the surface of the liquid?'],
      solution: P('In the sealed flask, <span class="chem">H2O(l) <=> H2O(g)</span> reaches dynamic equilibrium. Molecules still evaporate and condense, but at equal rates, so the amount of vapour, and so its pressure, stays constant.')
    },
    {
      id: 'r2-3-q004', level: 'sl', tier: 'exam', type: 'short', marks: 2,
      syllabus: 'Reactivity 2.3.1',
      stem: '<p>A little liquid bromine is placed in a stoppered gas jar at constant temperature. The orange-brown colour of the vapour above the liquid becomes darker and then stops changing.</p><p>Describe <strong>two</strong> characteristics of the system once the colour stops changing. [2]</p>',
      answer: '<p>The system has reached dynamic equilibrium, <span class="chem">Br2(l) <=> Br2(g)</span>. The rate of evaporation equals the rate of condensation. The concentration of bromine vapour (the colour, the pressure) stays constant, although molecules are still moving between liquid and vapour.</p>',
      markscheme: [
        'Rate of evaporation = rate of condensation (rates of the forward and backward processes are equal).',
        'Concentration / amount of vapour (or colour, or vapour pressure) remains constant; both processes continue (it is dynamic). Accept “closed system” as an alternative second point.'
      ],
      hints: ['“Describe” means say what is true of the system, not why the colour got darker.', 'One point about rates, one about what stays the same.'],
      solution: P('M1: evaporation and condensation happen at equal rates.') + P('M2: the amount of bromine vapour, and so the colour, stays constant even though both processes continue.') + '<p data-i18n="both">Exam tip: write “rates are equal”, never “concentrations are equal”.</p>'
    },
    {
      id: 'r2-3-q005', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.3.1',
      stem: '<p>Hydrogen and iodine are sealed in a flask at 700 K and react: <span class="chem">H2(g) + I2(g) <=> 2HI(g)</span>. No HI is present at the start. Which describes the rates as the system approaches equilibrium?</p>',
      options: [
        'The forward rate increases and the backward rate decreases until they are equal.',
        'The forward rate decreases and the backward rate increases until they are equal.',
        'Both rates decrease until they reach zero.',
        'The forward rate stays constant while the backward rate rises to meet it.'
      ],
      answer: 1,
      misconception: {
        0: 'The forward rate depends on the concentrations of H<sub>2</sub> and I<sub>2</sub>, which fall as they are used up. So the forward rate falls, it does not rise.',
        2: 'The rates become equal, not zero. At equilibrium both reactions still go on.',
        3: 'As H<sub>2</sub> and I<sub>2</sub> are used up their concentrations fall, so the forward rate cannot stay constant.'
      },
      hints: ['At the start, which reaction is fastest, and which has a rate of zero?', 'How do the concentrations of the reactants and of HI change with time?'],
      solution: P('At the start there is no HI, so the backward rate is zero and the forward rate is at its highest. As H<sub>2</sub> and I<sub>2</sub> are used up, the forward rate falls. As HI builds up, the backward rate rises. When the two rates meet, equilibrium is reached.')
    },
    {
      id: 'r2-3-q006', level: 'sl', tier: 'foundation', type: 'order', marks: 1,
      syllabus: 'Reactivity 2.3.1',
      stem: '<p>Colourless <span class="chem">N2O4</span> is sealed in a flask. It slowly forms brown <span class="chem">NO2</span>: <span class="chem">N2O4(g) <=> 2NO2(g)</span>. Put the stages in order, starting when the flask is sealed.</p>',
      options: [
        'Only N<sub>2</sub>O<sub>4</sub> is present: the forward rate is highest and the backward rate is zero.',
        'NO<sub>2</sub> forms and the colour darkens: the forward rate falls and the backward rate rises.',
        'The forward and backward rates become equal.',
        'The colour stays constant although both reactions continue.'
      ],
      hints: ['Start where there is no product at all.', 'The last stage is what you would observe once equilibrium has been reached.'],
      solution: P('Only reactant at first, so only the forward reaction happens. As product forms, the forward rate falls and the backward rate rises. When the rates are equal the system is at equilibrium, and the colour stays constant even though both reactions are still going.')
    },
    {
      id: 'r2-3-q007', level: 'sl', tier: 'challenge', type: 'short', marks: 2,
      syllabus: 'Reactivity 2.3.1',
      stem: '<p>A mixture of <span class="chem">H2</span>, <span class="chem">I2</span> and <span class="chem">HI</span> is at equilibrium in a sealed flask. A small amount of iodine made of a radioactive isotope is added, and the flask is kept at the same temperature. After some time the radioactivity is found in the <span class="chem">HI</span> molecules as well as in the <span class="chem">I2</span>.</p><p>Explain how this shows that the equilibrium is dynamic. [2]</p>',
      answer: '<p>The radioactive iodine atoms can only end up in HI if the forward reaction is still happening, turning I<sub>2</sub> into HI. Over time the labelled atoms spread among I<sub>2</sub> and HI because both the forward and the backward reactions continue. Yet the overall concentrations stay the same, so the two reactions must be going at equal rates.</p>',
      markscheme: [
        'Labelled iodine appearing in HI shows that the forward reaction (I<sub>2</sub> → HI) is still happening at equilibrium / the reactions have not stopped.',
        'Labelled atoms are exchanged in both directions while the overall concentrations stay constant, so the forward and backward rates are equal.'
      ],
      hints: ['If the reactions had stopped, where would the radioactive atoms stay?', 'The concentrations did not change. What does that tell you about the two rates?'],
      solution: P('If the reactions had stopped, the radioactive atoms would stay in the I<sub>2</sub> molecules they were added as. Finding them in HI shows that I<sub>2</sub> is still turning into HI (and HI back into I<sub>2</sub>). Because the total concentrations stay constant, the two opposite reactions must have equal rates: the equilibrium is dynamic.')
    },

    /* ====================================================================
       Reactivity 2.3.2 — the equilibrium constant expression
       ==================================================================== */
    {
      id: 'r2-3-q008', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.3.2',
      stem: '<p>What is the equilibrium constant expression for <span class="chem">N2(g) + 3H2(g) <=> 2NH3(g)</span>?</p>',
      options: [
        '<i>K</i> = ' + FR(B('N<sub>2</sub>') + B('H<sub>2</sub>') + '<sup>3</sup>', B('NH<sub>3</sub>') + '<sup>2</sup>'),
        '<i>K</i> = ' + FR(B('NH<sub>3</sub>') + '<sup>2</sup>', B('N<sub>2</sub>') + B('H<sub>2</sub>') + '<sup>3</sup>'),
        '<i>K</i> = ' + FR('2' + B('NH<sub>3</sub>'), B('N<sub>2</sub>') + ' × 3' + B('H<sub>2</sub>')),
        '<i>K</i> = ' + FR(B('NH<sub>3</sub>') + '<sup>2</sup>', B('N<sub>2</sub>') + ' + ' + B('H<sub>2</sub>') + '<sup>3</sup>')
      ],
      answer: 1,
      misconception: {
        0: 'This is upside down. Products go on top and reactants underneath.',
        2: 'The coefficients become <em>powers</em>, not multipliers.',
        3: 'The concentration terms are multiplied together, not added.'
      },
      hints: ['Products over reactants.', 'Each coefficient in the equation becomes a power.'],
      solution: M('<i>K</i> = ' + FR(B('NH<sub>3</sub>') + '<sup>2</sup>', B('N<sub>2</sub>') + B('H<sub>2</sub>') + '<sup>3</sup>')) + P('Products on top, reactants underneath, terms multiplied, and each coefficient becomes the power of its concentration.')
    },
    {
      id: 'r2-3-q009', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.3.2',
      stem: '<p>What is the equilibrium constant expression for <span class="chem">2SO2(g) + O2(g) <=> 2SO3(g)</span>?</p>',
      options: [
        '<i>K</i> = ' + FR(B('SO<sub>3</sub>') + '<sup>2</sup>', B('SO<sub>2</sub>') + '<sup>2</sup>' + B('O<sub>2</sub>')),
        '<i>K</i> = ' + FR(B('SO<sub>3</sub>'), B('SO<sub>2</sub>') + B('O<sub>2</sub>')),
        '<i>K</i> = ' + FR(B('SO<sub>2</sub>') + '<sup>2</sup>' + B('O<sub>2</sub>'), B('SO<sub>3</sub>') + '<sup>2</sup>'),
        '<i>K</i> = ' + FR(B('2SO<sub>3</sub>'), B('2SO<sub>2</sub>') + B('O<sub>2</sub>'))
      ],
      answer: 0,
      misconception: {
        1: 'The coefficients are missing. The 2s in the equation must appear as powers.',
        2: 'This is the expression for the reverse reaction. For the equation as written, SO<sub>3</sub> is the product and goes on top.',
        3: 'A coefficient is not written inside the bracket. It becomes a power outside it.'
      },
      hints: ['Which species is the product?', 'Where do the 2s go?'],
      solution: M('<i>K</i> = ' + FR(B('SO<sub>3</sub>') + '<sup>2</sup>', B('SO<sub>2</sub>') + '<sup>2</sup>' + B('O<sub>2</sub>')))
    },
    {
      id: 'r2-3-q010', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.3.2',
      stem: '<p>Ammonia reacts with oxygen at high temperature: <span class="chem">4NH3(g) + 5O2(g) <=> 4NO(g) + 6H2O(g)</span>. What is the equilibrium constant expression?</p>',
      options: [
        '<i>K</i> = ' + FR(B('NO') + '<sup>4</sup>', B('NH<sub>3</sub>') + '<sup>4</sup>' + B('O<sub>2</sub>') + '<sup>5</sup>'),
        '<i>K</i> = ' + FR(B('NO') + '<sup>4</sup>' + B('H<sub>2</sub>O') + '<sup>6</sup>', B('NH<sub>3</sub>') + '<sup>4</sup>' + B('O<sub>2</sub>') + '<sup>5</sup>'),
        '<i>K</i> = ' + FR(B('NO') + B('H<sub>2</sub>O'), B('NH<sub>3</sub>') + B('O<sub>2</sub>')),
        '<i>K</i> = ' + FR('4' + B('NO') + ' + 6' + B('H<sub>2</sub>O'), '4' + B('NH<sub>3</sub>') + ' + 5' + B('O<sub>2</sub>'))
      ],
      answer: 1,
      misconception: {
        0: 'Water is a gas here, at the same temperature as everything else, so it is part of this homogeneous mixture and must appear in K.',
        2: 'The coefficients have been left out. They must become powers.',
        3: 'Concentrations are multiplied and coefficients are powers. Nothing is added in a K expression.'
      },
      hints: ['Check the state symbol of water.', 'Every gaseous species in a gas-phase equilibrium appears in K.'],
      solution: M('<i>K</i> = ' + FR(B('NO') + '<sup>4</sup>' + B('H<sub>2</sub>O') + '<sup>6</sup>', B('NH<sub>3</sub>') + '<sup>4</sup>' + B('O<sub>2</sub>') + '<sup>5</sup>')) + P('All four species are gases, so this is a homogeneous equilibrium and every one of them appears, each raised to the power of its coefficient.')
    },
    {
      id: 'r2-3-q011', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.3.2',
      stem: '<p>The equilibrium constant expression for a gas-phase reaction is</p><div class="worked__math"><i>K</i> = ' + FR(B('NO<sub>2</sub>') + '<sup>2</sup>', B('NO') + '<sup>2</sup>' + B('O<sub>2</sub>')) + '</div><p>Which equation does it describe?</p>',
      options: [
        C('2NO2(g) <=> 2NO(g) + O2(g)'),
        C('NO(g) + O2(g) <=> NO2(g)'),
        C('2NO(g) + O2(g) <=> 2NO2(g)'),
        C('2NO(g) + O2(g) <=> NO2(g)')
      ],
      answer: 2,
      misconception: {
        0: 'This is the reverse reaction. Its K would have NO<sub>2</sub> on the bottom.',
        1: 'The powers tell you the coefficients: NO and NO<sub>2</sub> both have a power of 2. This equation is not balanced either.',
        3: 'NO<sub>2</sub> has a power of 2 in the expression, so its coefficient is 2. This equation is not balanced.'
      },
      hints: ['Species on top are products, species underneath are reactants.', 'Each power is a coefficient.'],
      solution: P('NO<sub>2</sub> is on top, so it is the product, with coefficient 2. NO (power 2) and O<sub>2</sub> (power 1) are underneath, so they are the reactants: ' + C('2NO(g) + O2(g) <=> 2NO2(g)') + '. The equation is balanced, as it must be.')
    },
    {
      id: 'r2-3-q012', level: 'sl', tier: 'foundation', type: 'short', marks: 1,
      syllabus: 'Reactivity 2.3.2',
      stem: '<p>Ethanoic acid and ethanol are mixed and react to form ethyl ethanoate and water. All four substances are in the same liquid phase.</p><div class="worked__math">' + C('CH3COOH(l) + C2H5OH(l) <=> CH3COOC2H5(l) + H2O(l)') + '</div><p>Deduce the equilibrium constant expression. [1]</p>',
      answer: '<div class="worked__math"><i>K</i> = ' + FR(B('CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub>') + B('H<sub>2</sub>O'), B('CH<sub>3</sub>COOH') + B('C<sub>2</sub>H<sub>5</sub>OH')) + '</div>',
      markscheme: ['Correct expression with both products on top and both reactants underneath, including [H<sub>2</sub>O].'],
      hints: ['All coefficients are 1, so there are no powers to write.', 'Water is a product here, made in the reaction. It is not the solvent.'],
      solution: M('<i>K</i> = ' + FR(B('CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub>') + B('H<sub>2</sub>O'), B('CH<sub>3</sub>COOH') + B('C<sub>2</sub>H<sub>5</sub>OH'))) + P('This is a homogeneous equilibrium: everything is in one liquid phase. Water is formed in the reaction, so it appears in K like any other product.')
    },
    {
      id: 'r2-3-q013', level: 'sl', tier: 'exam', type: 'multi', marks: 1,
      syllabus: 'Reactivity 2.3.2',
      stem: '<p>Which statements about the equilibrium constant, <i>K</i>, for a homogeneous reaction are correct? Select <strong>all</strong> that apply.</p>',
      options: [
        'It is calculated from the concentrations at equilibrium.',
        'Its value changes if the initial concentrations of the reactants are changed.',
        'The coefficients in the balanced equation appear as powers.',
        'Its value depends on the temperature.',
        'Its value increases when a catalyst is added.'
      ],
      answer: [0, 2, 3],
      misconception: {
        1: 'Different starting mixtures reach different equilibrium concentrations, but they always give the same value of K at that temperature.',
        4: 'A catalyst speeds up the forward and backward reactions equally. It does not change K or the equilibrium mixture.'
      },
      hints: ['Only one thing changes the value of K.', 'K is built from the equation and from equilibrium concentrations.'],
      solution: P('K uses equilibrium concentrations, with coefficients as powers, and depends only on temperature. Starting concentrations and catalysts do not change it.')
    },

    /* ====================================================================
       Reactivity 2.3.3 — magnitude of K; reverse reaction
       ==================================================================== */
    {
      id: 'r2-3-q014', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.3.3',
      stem: '<p>At 298 K, an equilibrium has <i>K</i> = ' + E('2', -9) + '. What does this tell you about the equilibrium mixture?</p>',
      options: [
        'It contains mostly products.',
        'It contains mostly reactants.',
        'It contains equal amounts of reactants and products.',
        'The reaction reaches equilibrium very slowly.'
      ],
      answer: 1,
      misconception: {
        0: 'Products are on top of the K expression. A very small K means the top is tiny compared with the bottom: very little product.',
        2: 'Similar amounts of both would give K close to 1, not ' + E('2', -9) + '.',
        3: 'K tells you how far a reaction goes, not how fast. A tiny K says nothing about the rate.'
      },
      hints: ['K = [products] ÷ [reactants], roughly. Is the top bigger or smaller than the bottom?'],
      solution: P('K ≪ 1, so the products term is far smaller than the reactants term. The equilibrium lies well to the left: the mixture is mostly reactants and the reaction hardly happens.')
    },
    {
      id: 'r2-3-q015', level: 'sl', tier: 'foundation', type: 'numeric', marks: 1,
      syllabus: 'Reactivity 2.3.3',
      stem: '<p>For <span class="chem">A(g) + B(g) <=> C(g)</span>, <i>K</i> = 25 at a certain temperature. Calculate <i>K</i> for <span class="chem">C(g) <=> A(g) + B(g)</span> at the same temperature.</p>',
      answer: 0.04, tolerance: '1%', sigfigs: [1, 2],
      hints: ['Write both expressions. How is one related to the other?', 'Reversing the equation turns the expression upside down: <i>K</i>′ = 1 / <i>K</i>.'],
      solution: M('<i>K</i>′ = ' + FR('1', '<i>K</i>') + ' = ' + FR('1', '25') + ' = <strong>0.040</strong>') + P('The products of one reaction are the reactants of the other, so the expression is inverted.')
    },
    {
      id: 'r2-3-q016', level: 'sl', tier: 'exam', type: 'numeric', marks: 1,
      syllabus: 'Reactivity 2.3.3',
      stem: '<p>At 500 K the equilibrium constant for <span class="chem">2NOBr(g) <=> 2NO(g) + Br2(g)</span> is ' + E('4.0', -3) + '. Calculate the equilibrium constant for <span class="chem">2NO(g) + Br2(g) <=> 2NOBr(g)</span> at 500 K.</p>',
      answer: 250, tolerance: '1%', sigfigs: [2, 3],
      hints: ['Is the second equation the reverse of the first, with the same coefficients?', '<i>K</i>′ = 1 / <i>K</i>.'],
      solution: M('<i>K</i>′ = ' + FR('1', E('4.0', -3)) + ' = <strong>250</strong>') + P('The coefficients are the same, so only the inversion applies. A small K for one direction means a large K for the other.')
    },
    {
      id: 'r2-3-q017', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.3.3',
      stem: '<p>At a certain temperature, <i>K</i> = 0.020 for <span class="chem">2HI(g) <=> H2(g) + I2(g)</span>. What is <i>K</i> for <span class="chem">H2(g) + I2(g) <=> 2HI(g)</span> at the same temperature?</p>',
      options: ['−0.020', '0.020', '50', '0.010'],
      answer: 2,
      misconception: {
        0: 'K is a ratio of concentrations, so it is always positive. Reversing a reaction inverts K; it does not change its sign.',
        1: 'The two equations are different. Reversing the reaction swaps top and bottom of the expression, so K changes.',
        3: 'You halved K. Reversing an equation gives the reciprocal, 1 ÷ K.'
      },
      hints: ['Write the K expression for each reaction.', 'One expression is the other turned upside down.'],
      solution: M('<i>K</i>′ = ' + FR('1', '0.020') + ' = <strong>50</strong>')
    },
    {
      id: 'r2-3-q018', level: 'sl', tier: 'challenge', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 2.3.3',
      stem: '<p>At a certain temperature <i>K</i> = 0.50 for <span class="chem">N2(g) + 3H2(g) <=> 2NH3(g)</span>.</p><p>Calculate <i>K</i> for <span class="chem">NH3(g) <=> ½N2(g) + 3/2H2(g)</span> at the same temperature.</p>',
      answer: 1.4142, tolerance: '1%', sigfigs: [2, 3],
      hints: ['Two changes have been made to the equation: it has been reversed and halved.', 'Reversing gives 1/<i>K</i>. Halving the coefficients halves every power, which is a square root.'],
      solution: P('Write the new expression and compare it with the original:') +
        M('<i>K</i>′ = ' + FR(B('N<sub>2</sub>') + '<sup>1/2</sup>' + B('H<sub>2</sub>') + '<sup>3/2</sup>', B('NH<sub>3</sub>')) + ' = ' + FR('1', '<i>K</i><sup>1/2</sup>')) +
        M('<i>K</i>′ = ' + FR('1', '√0.50') + ' = <strong>1.4</strong>') +
        P('The guide asks you to handle reversed equations. Scaling an equation is the same idea applied to the powers, and is a good check that you understand where the powers come from.')
    },
    {
      id: 'r2-3-q019', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.3.3',
      stem: '<p>For which value of <i>K</i> would the equilibrium mixture contain significant amounts of both reactants and products?</p>',
      options: [E('5', -12), '0.8', E('3', 15), E('1', -6)],
      answer: 1,
      misconception: {
        0: 'This K is extremely small. The mixture is almost all reactants.',
        2: 'This K is extremely large. The reaction goes almost to completion and very little reactant is left.',
        3: 'K ≪ 1 here. The mixture is mostly reactants.'
      },
      hints: ['Products ÷ reactants ≈ 1 when there is a similar amount of each.'],
      solution: P('A value of K near 1 means the top and the bottom of the expression are of similar size, so there are significant amounts of both. Very small K: mostly reactants. Very large K: mostly products.')
    },
    {
      id: 'r2-3-q033', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.3.3',
      stem: '<p>A gaseous equilibrium mixture is in a sealed container. Which change alters the value of <i>K</i>?</p>',
      options: [
        'Adding more of one of the reactants',
        'Increasing the pressure by reducing the volume',
        'Changing the temperature',
        'Adding a catalyst'
      ],
      answer: 2,
      misconception: {
        0: 'Adding a reactant shifts the position of equilibrium, but the new mixture has the same value of K.',
        1: 'Pressure can change the equilibrium composition, but not K.',
        3: 'A catalyst changes neither the position of equilibrium nor K. It only makes equilibrium arrive sooner.'
      },
      hints: ['K is a constant only at a fixed …?'],
      solution: P('K depends only on temperature. Changes in concentration or pressure move the position of equilibrium until the mixture fits the same K again. A catalyst changes neither.')
    },

    /* ====================================================================
       Reactivity 2.3.4 — Le Châtelier's principle
       ==================================================================== */
    {
      id: 'r2-3-q020', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.3.4',
      stem: '<p>The equilibrium constant for a reaction is ' + E('1.6', 3) + ' at 300 K and 2.5 at 500 K. What can be deduced?</p>',
      options: [
        'The forward reaction is endothermic.',
        'The forward reaction is exothermic.',
        'The forward reaction is faster at 300 K than at 500 K.',
        'Nothing can be deduced about ΔH, because K depends only on concentrations.'
      ],
      answer: 1,
      misconception: {
        0: 'If the forward reaction were endothermic, heating would favour it and K would get bigger. Here K gets smaller as T rises.',
        2: 'K says how far a reaction goes, not how fast. Rates almost always increase with temperature.',
        3: 'K does change with temperature, and the direction of that change tells you the sign of ΔH.'
      },
      hints: ['Heating favours the endothermic direction.', 'K falls as T rises. Which direction is being favoured by heating?'],
      solution: P('K falls when the temperature rises, so heating favours the backward reaction. Heating favours the endothermic direction, so the backward reaction is endothermic and the forward reaction is <strong>exothermic</strong>.')
    },
    {
      id: 'r2-3-q021', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.3.4',
      stem: '<p>' + C('N2(g) + 3H2(g) <=> 2NH3(g)') + '</p><p>What happens to the position of equilibrium when the pressure is increased at constant temperature?</p>',
      options: [
        'It shifts to the left, because the forward reaction is exothermic.',
        'It does not change, because only temperature affects an equilibrium.',
        'It shifts to the right, because there are fewer gas molecules on the right.',
        'It shifts to the left, because there are more gas molecules on the left.'
      ],
      answer: 2,
      misconception: {
        0: 'The sign of ΔH tells you about a temperature change, not a pressure change.',
        1: 'Only temperature changes <em>K</em>. Pressure can still change the position of equilibrium when the numbers of gas molecules differ.',
        3: 'Higher pressure favours the side with <em>fewer</em> gas molecules, because moving that way reduces the pressure.'
      },
      hints: ['Count the moles of gas on each side.', 'The system responds by reducing the pressure. Which direction makes fewer gas molecules?'],
      solution: P('4 mol of gas on the left, 2 mol on the right. Increasing the pressure favours the side with fewer gas molecules, so the position shifts to the right and more ammonia forms. K does not change.')
    },
    {
      id: 'r2-3-q022', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.3.4',
      stem: '<p>What is the effect of adding a catalyst to a reversible reaction?</p>',
      options: [
        'The position of equilibrium shifts to the right and the yield increases.',
        'The value of K increases.',
        'Equilibrium is reached more quickly, with the same composition.',
        'Only the rate of the forward reaction increases.'
      ],
      answer: 2,
      misconception: {
        0: 'A catalyst does not change how much product there is at equilibrium. It only gets you there sooner.',
        1: 'Only temperature changes K.',
        3: 'The catalyst provides an alternative pathway for both directions, so both rates increase by the same factor.'
      },
      hints: ['A catalyst lowers the activation energy for both directions by the same amount.'],
      solution: P('A catalyst speeds up the forward and backward reactions equally. Equilibrium is reached sooner, but the equilibrium composition and K are unchanged.')
    },
    {
      id: 'r2-3-q023', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.3.4',
      stem: '<p>' + C('H2(g) + I2(g) <=> 2HI(g)') + ' &nbsp; Δ<i>H</i> &lt; 0</p><p>The volume of the container is halved at constant temperature. What happens?</p>',
      options: [
        'The position shifts to the right; K is unchanged.',
        'The position does not change; K is unchanged.',
        'The position does not change; K increases.',
        'The position shifts to the left; K decreases.'
      ],
      answer: 1,
      misconception: {
        0: 'There are 2 mol of gas on each side, so neither direction lowers the pressure. There is nothing for the system to oppose.',
        2: 'Only a change of temperature changes K. Halving the volume does not.',
        3: 'The negative ΔH matters only for a temperature change. Here the temperature is constant.'
      },
      hints: ['Count the gas moles on each side.', 'Does a change of volume alter K?'],
      solution: P('2 mol of gas on the left, 2 mol on the right. Changing the pressure cannot be opposed by shifting either way, so the position does not change. Every concentration doubles, but their ratio, K, stays the same.')
    },
    {
      id: 'r2-3-q024', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.3.4',
      stem: '<p>' + C('2SO2(g) + O2(g) <=> 2SO3(g)') + ' &nbsp; Δ<i>H</i> = −196 ' + KJ + '</p><p>What is the effect of raising the temperature?</p>',
      options: [
        'Position shifts to the right; K increases.',
        'Position shifts to the left; K increases.',
        'Position shifts to the left; K decreases.',
        'Position does not change; K decreases.'
      ],
      answer: 2,
      misconception: {
        0: 'Heating favours the endothermic direction. With ΔH negative, that is the backward reaction.',
        1: 'You have the shift right. But if the position moves left, there is less product and less of the top of the expression, so K must decrease.',
        3: 'A temperature change always moves the position of equilibrium; that is why K changes.'
      },
      hints: ['Which direction is endothermic?', 'If the position moves towards reactants, what happens to K?'],
      solution: P('The forward reaction is exothermic, so the backward reaction is endothermic. Raising the temperature favours the endothermic direction, absorbing some of the added heat. The position shifts left, there is less SO<sub>3</sub>, and K decreases.')
    },
    {
      id: 'r2-3-q025', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.3.4',
      stem: '<p>' + C('N2O4(g) <=> 2NO2(g)') + ' &nbsp; Δ<i>H</i> = +57 ' + KJ + '</p><p>N<sub>2</sub>O<sub>4</sub> is colourless and NO<sub>2</sub> is brown. A sealed syringe of the equilibrium mixture is put into ice-cold water. What is observed, and what happens to K?</p>',
      options: [
        'The mixture becomes darker brown; K increases.',
        'The mixture becomes paler; K decreases.',
        'The mixture becomes paler; K is unchanged.',
        'The colour does not change; K decreases.'
      ],
      answer: 1,
      misconception: {
        0: 'Cooling favours the exothermic direction, which here is the backward reaction. Less NO<sub>2</sub> means a paler colour.',
        2: 'This is a temperature change, so K does change. With less NO<sub>2</sub> on top of the expression, K is smaller.',
        3: 'A temperature change shifts the position, so the amount of brown NO<sub>2</sub>, and the colour, must change.'
      },
      hints: ['Cooling favours the exothermic direction.', 'The forward reaction is endothermic, so which way is exothermic?'],
      solution: P('Cooling favours the exothermic direction, the backward reaction, which releases heat. The position shifts left: less brown NO<sub>2</sub>, so the gas becomes paler. Less product means K decreases.')
    },
    {
      id: 'r2-3-q026', level: 'sl', tier: 'exam', type: 'short', marks: 2,
      syllabus: 'Reactivity 2.3.4',
      stem: '<p>Methanol is made from carbon monoxide and hydrogen:</p><div class="worked__math">' + C('CO(g) + 2H2(g) <=> CH3OH(g)') + '</div><p>Predict and explain the effect of increasing the pressure on the equilibrium yield of methanol. [2]</p>',
      answer: '<p>The yield of methanol increases (the position shifts to the right). There are 3 mol of gas on the left and only 1 mol on the right, so the forward reaction reduces the number of gas molecules and so opposes the increase in pressure.</p>',
      markscheme: [
        'Yield increases / position of equilibrium shifts to the right (towards methanol).',
        'Fewer moles (molecules) of gas on the right (1 compared with 3), so the shift reduces the pressure / opposes the change.'
      ],
      hints: ['Count the moles of gas on each side.', 'One mark for the direction, one for the reason. “To oppose the change” alone is not a reason.'],
      solution: P('M1: the position shifts right, so the yield of methanol increases.') + P('M2: the right-hand side has fewer gas molecules (1 mol against 3 mol), so shifting right lowers the pressure, partly opposing the increase.') + '<p data-i18n="both">Exam tip: give the gas-mole count. “The equilibrium shifts to oppose the change” does not earn the reason mark on its own.</p>'
    },
    {
      id: 'r2-3-q027', level: 'sl', tier: 'exam', type: 'multi', marks: 1,
      syllabus: 'Reactivity 2.3.4',
      stem: '<p>' + C('2SO2(g) + O2(g) <=> 2SO3(g)') + ' &nbsp; Δ<i>H</i> = −196 ' + KJ + '</p><p>Which changes would increase the amount of SO<sub>3</sub> in the equilibrium mixture? Select <strong>all</strong> that apply.</p>',
      options: [
        'Lowering the temperature',
        'Increasing the pressure',
        'Adding a catalyst',
        'Adding more oxygen',
        'Raising the temperature'
      ],
      answer: [0, 1, 3],
      misconception: {
        2: 'A catalyst helps the system reach equilibrium sooner, but the amount of SO<sub>3</sub> at equilibrium is the same.',
        4: 'Raising the temperature favours the endothermic, backward reaction. It lowers the equilibrium amount of SO<sub>3</sub> (it does increase the rate).'
      },
      hints: ['Check each change separately: temperature (ΔH), pressure (gas moles), concentration, catalyst.'],
      solution: P('Lower temperature favours the exothermic forward reaction. Higher pressure favours the side with fewer gas molecules (2 mol against 3 mol). Adding O<sub>2</sub> shifts the position right to use some of it up. A catalyst does not change the equilibrium amount, and heating shifts it left.')
    },
    {
      id: 'r2-3-q028', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.3.4',
      stem: '<p>In aqueous solution:</p><div class="worked__math">' + C('[Co(H2O)6]^2+(aq) + 4Cl-(aq) <=> [CoCl4]^2-(aq) + 6H2O(l)') + '</div><p>[Co(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup> is pink and [CoCl<sub>4</sub>]<sup>2−</sup> is blue. Concentrated hydrochloric acid, a source of Cl<sup>−</sup> ions, is added to a violet equilibrium mixture. What is seen?</p>',
      options: [
        'The solution becomes more blue.',
        'The solution becomes more pink.',
        'There is no change, because K is unchanged.',
        'The solution becomes colourless.'
      ],
      answer: 0,
      misconception: {
        1: 'Adding a reactant moves the position towards the products, to use up some of the added Cl<sup>−</sup>. The product is blue.',
        2: 'K is unchanged, but the position still moves. The new mixture has a different composition that fits the same K.',
        3: 'Both cobalt complexes are coloured, so the solution cannot become colourless.'
      },
      hints: ['Cl<sup>−</sup> is a reactant. Which way will the system shift to remove some of it?'],
      solution: P('Adding Cl<sup>−</sup> increases the concentration of a reactant. The position shifts right to use some of it up, making more blue [CoCl<sub>4</sub>]<sup>2−</sup>, so the solution becomes more blue.')
    },
    {
      id: 'r2-3-q029', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.3.4',
      stem: '<p>A concentration–time graph is recorded for ' + C('N2(g) + 3H2(g) <=> 2NH3(g)') + ' at equilibrium. At one moment the concentrations of <strong>all three</strong> gases suddenly double. After that, [NH<sub>3</sub>] slowly rises while [N<sub>2</sub>] and [H<sub>2</sub>] slowly fall, until they level off again. What change was made?</p>',
      options: [
        'More nitrogen was added.',
        'The temperature was lowered.',
        'The volume of the container was halved.',
        'A catalyst was added.'
      ],
      answer: 2,
      misconception: {
        0: 'Adding nitrogen makes only [N<sub>2</sub>] jump. The other two concentrations would not change at that moment.',
        1: 'A temperature change causes no sudden jump: the concentrations start changing gradually from the moment the temperature changes.',
        3: 'A catalyst changes no concentration at all once the system is at equilibrium.'
      },
      hints: ['Which single change makes every gas concentration jump by the same factor at the same moment?'],
      solution: P('Halving the volume doubles every concentration instantly (the pressure doubles). The system then shifts right, towards fewer gas molecules: [NH<sub>3</sub>] rises while [N<sub>2</sub>] and [H<sub>2</sub>] fall, until the mixture fits K again.')
    },
    {
      id: 'r2-3-q030', level: 'sl', tier: 'challenge', type: 'short', marks: 3,
      syllabus: 'Reactivity 2.3.4',
      stem: '<p>In one ammonia plant the reaction ' + C('N2(g) + 3H2(g) <=> 2NH3(g)') + ' (Δ<i>H</i> = −92 ' + KJ + ') is run at about 700 K with an iron catalyst. A lower temperature would give a higher equilibrium yield.</p><p>Discuss why this temperature is chosen. [3]</p>',
      answer: '<p>Because the forward reaction is exothermic, a lower temperature would shift the position of equilibrium to the right and give a higher equilibrium yield (K is larger at lower temperature). But at a low temperature the rate is very slow, so equilibrium would take far too long to reach. About 700 K is a compromise: the yield is lower, but ammonia forms fast enough to be economic. The catalyst increases the rate further but does not change the yield.</p>',
      markscheme: [
        'Lower temperature favours the exothermic forward reaction / gives a larger K and a higher equilibrium yield.',
        'But at lower temperature the rate is too slow (fewer particles have E ≥ Ea), so equilibrium is reached too slowly.',
        'The temperature is a compromise between rate and yield; the catalyst increases the rate but does not change the yield.'
      ],
      hints: ['Think about yield (equilibrium) and rate (kinetics) separately.', 'What does the catalyst change, and what does it not change?'],
      solution: P('M1: the forward reaction is exothermic, so a lower temperature would shift the equilibrium right and increase the yield.') + P('M2: but the rate would be too slow, because a smaller proportion of collisions would have energy ≥ <i>E</i><sub>a</sub>.') + P('M3: 700 K is a compromise between an acceptable rate and an acceptable yield. The catalyst raises the rate but does not alter the equilibrium yield.')
    },
    {
      id: 'r2-3-q031', level: 'sl', tier: 'challenge', type: 'multi', marks: 1,
      syllabus: 'Reactivity 2.3.4',
      stem: '<p>Extra nitrogen is added to an equilibrium mixture of ' + C('N2(g) + 3H2(g) <=> 2NH3(g)') + ' at constant temperature and volume. A new equilibrium is reached. Compared with the original equilibrium, which statements are correct? Select <strong>all</strong> that apply.</p>',
      options: [
        'K has the same value.',
        '[NH<sub>3</sub>] is higher.',
        '[H<sub>2</sub>] is lower.',
        '[N<sub>2</sub>] is back to its original value.',
        '[N<sub>2</sub>] is lower than it was before the extra nitrogen was added.'
      ],
      answer: [0, 1, 2],
      misconception: {
        3: 'The shift only partly opposes the change. Some of the added N<sub>2</sub> is used up, but [N<sub>2</sub>] stays higher than it was originally.',
        4: 'The system cannot use up more nitrogen than was added: the shift partly, not fully, opposes the change.'
      },
      hints: ['Le Châtelier: the shift <em>partially</em> counteracts the change.', 'Some H<sub>2</sub> reacts with the extra N<sub>2</sub>. What happens to [H<sub>2</sub>] and [NH<sub>3</sub>]?'],
      solution: P('The temperature is constant, so K is unchanged. The position shifts right: N<sub>2</sub> and H<sub>2</sub> react to make more NH<sub>3</sub>, so [NH<sub>3</sub>] rises and [H<sub>2</sub>] falls. Only part of the added N<sub>2</sub> is used, so [N<sub>2</sub>] ends higher than at the start, though lower than just after the addition.')
    },
    {
      id: 'r2-3-q032', level: 'sl', tier: 'challenge', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.3.4',
      stem: '<p>' + C('CO2(g) + H2(g) <=> CO(g) + H2O(g)') + ' &nbsp; Δ<i>H</i> = +41 ' + KJ + '</p><p>Which change increases the amount of CO in the equilibrium mixture?</p>',
      options: [
        'Increasing the pressure',
        'Adding a catalyst',
        'Raising the temperature',
        'Removing some of the hydrogen'
      ],
      answer: 2,
      misconception: {
        0: 'There are 2 mol of gas on each side, so pressure does not move this equilibrium.',
        1: 'A catalyst does not change the equilibrium amounts.',
        3: 'Removing a reactant shifts the position to the left, which <em>reduces</em> the amount of CO.'
      },
      hints: ['Check the gas moles first, then the sign of ΔH.'],
      solution: P('The forward reaction is endothermic, so raising the temperature shifts the position right and makes more CO (K increases). Pressure has no effect here because the gas moles are equal (2 = 2).')
    },

    /* ====================================================================
       AHL Reactivity 2.3.5 — reaction quotient Q
       ==================================================================== */
    {
      id: 'r2-3-q034', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.3.5',
      stem: '<p>For a reaction mixture at constant temperature, the reaction quotient <i>Q</i> is smaller than <i>K</i>. What happens next?</p>',
      options: [
        'There is a net backward reaction until Q = K.',
        'There is a net forward reaction until Q = K.',
        'Nothing: the mixture is at equilibrium.',
        'K decreases until it equals Q.'
      ],
      answer: 1,
      misconception: {
        0: 'This is the comparison reversed. With Q &lt; K there are too few products, so more must form.',
        2: 'The mixture is at equilibrium only when Q = K.',
        3: 'K is fixed at a given temperature. It is Q that changes as the mixture reacts.'
      },
      hints: ['Q has products on top. To make Q bigger, what must happen?'],
      solution: P('Q &lt; K means the products term is too small. A net forward reaction makes products and uses reactants, so Q rises until it equals K.')
    },
    {
      id: 'r2-3-q035', level: 'ahl', tier: 'exam', type: 'numeric', marks: 1,
      syllabus: 'Reactivity 2.3.5',
      stem: '<p>For ' + C('H2(g) + I2(g) <=> 2HI(g)') + ', <i>K</i> = 50.0 at a certain temperature. A mixture at this temperature contains [H<sub>2</sub>] = 0.200 ' + MOLDM + ', [I<sub>2</sub>] = 0.100 ' + MOLDM + ' and [HI] = 0.500 ' + MOLDM + '.</p><p>Calculate the reaction quotient, <i>Q</i>.</p>',
      answer: 12.5, tolerance: '1%', sigfigs: 3,
      hints: ['Q has the same form as K, but uses the concentrations you are given.', '<i>Q</i> = [HI]<sup>2</sup> ÷ ([H<sub>2</sub>][I<sub>2</sub>]).'],
      solution: M('<i>Q</i> = ' + FR(B('HI') + '<sup>2</sup>', B('H<sub>2</sub>') + B('I<sub>2</sub>')) + ' = ' + FR('(0.500)<sup>2</sup>', '0.200 × 0.100') + ' = <strong>12.5</strong>') + P('Q = 12.5 &lt; K = 50.0, so there will be a net forward reaction: more HI forms.')
    },
    {
      id: 'r2-3-q036', level: 'ahl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.3.5',
      stem: '<p>For ' + C('2SO2(g) + O2(g) <=> 2SO3(g)') + ', <i>K</i> = 85 at a certain temperature. A mixture has [SO<sub>2</sub>] = 0.40 ' + MOLDM + ', [O<sub>2</sub>] = 0.10 ' + MOLDM + ' and [SO<sub>3</sub>] = 1.20 ' + MOLDM + '. Which statement is correct?</p>',
      options: [
        'Q = 90; there is a net forward reaction.',
        'Q = 90; there is a net backward reaction.',
        'Q = 30; there is a net forward reaction.',
        'Q = 0.011; there is a net forward reaction.'
      ],
      answer: 1,
      misconception: {
        0: 'Q is right, but the comparison is reversed. Q &gt; K means there is too much product, so the backward reaction is favoured.',
        2: 'You did not square the concentrations. Both [SO<sub>3</sub>] and [SO<sub>2</sub>] have a power of 2.',
        3: 'This is 1/Q: the expression has been written upside down.'
      },
      hints: ['<i>Q</i> = [SO<sub>3</sub>]<sup>2</sup> ÷ ([SO<sub>2</sub>]<sup>2</sup>[O<sub>2</sub>]).', 'Compare Q with K. Which is bigger?'],
      solution: M('<i>Q</i> = ' + FR('(1.20)<sup>2</sup>', '(0.40)<sup>2</sup> × 0.10') + ' = ' + FR('1.44', '0.016') + ' = 90') + P('Q = 90 &gt; K = 85, so the mixture has slightly too much product. There is a net backward reaction until Q falls to 85.')
    },
    {
      id: 'r2-3-q037', level: 'ahl', tier: 'challenge', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 2.3.5',
      stem: '<p>A 2.00 ' + U('dm3') + ' sealed vessel contains 0.500 mol N<sub>2</sub>, 1.50 mol H<sub>2</sub> and 0.200 mol NH<sub>3</sub> at a temperature where <i>K</i> = 0.105 for ' + C('N2(g) + 3H2(g) <=> 2NH3(g)') + '.</p><p>Calculate <i>Q</i> for this mixture.</p>',
      answer: 0.094815, tolerance: '1%', sigfigs: 3,
      hints: ['Q needs concentrations, not amounts. Divide each amount by 2.00 dm<sup>3</sup> first.', '[N<sub>2</sub>] = 0.250, [H<sub>2</sub>] = 0.750, [NH<sub>3</sub>] = 0.100 mol dm<sup>−3</sup>.'],
      solution: M('[N<sub>2</sub>] = 0.500 ÷ 2.00 = 0.250; [H<sub>2</sub>] = 0.750; [NH<sub>3</sub>] = 0.100 ' + MOLDM) +
        M('<i>Q</i> = ' + FR('(0.100)<sup>2</sup>', '0.250 × (0.750)<sup>3</sup>') + ' = ' + FR('0.0100', '0.10547') + ' = <strong>0.0948</strong>') +
        P('Using the amounts in mol directly gives 0.0237, which is wrong: the volume does not cancel here because the two sides have different numbers of moles. Q (0.0948) &lt; K (0.105), so a little more ammonia will form.')
    },

    /* ====================================================================
       AHL Reactivity 2.3.6 — equilibrium calculations
       ==================================================================== */
    {
      id: 'r2-3-q038', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.3.6',
      stem: '<p>In an ICE table for ' + C('H2(g) + I2(g) <=> 2HI(g)') + ', <i>x</i> mol of H<sub>2</sub> reacts on the way to equilibrium. What is the change in the amount of HI?</p>',
      options: ['+<i>x</i>', '+2<i>x</i>', '−2<i>x</i>', '+<i>x</i><sup>2</sup>'],
      answer: 1,
      misconception: {
        0: 'The mole ratio H<sub>2</sub> : HI is 1 : 2, so twice as much HI forms as H<sub>2</sub> reacts.',
        2: 'HI is a product, so its amount increases.',
        3: 'The change follows the coefficient, as a multiplier. Powers belong only in the K expression.'
      },
      hints: ['Use the coefficients in the equation as the mole ratio.'],
      solution: P('1 mol of H<sub>2</sub> makes 2 mol of HI. So if <i>x</i> mol of H<sub>2</sub> reacts, the amount of HI increases by 2<i>x</i> mol.')
    },
    {
      id: 'r2-3-q039', level: 'ahl', tier: 'exam', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 2.3.6',
      stem: '<p>1.00 mol of H<sub>2</sub> and 1.00 mol of I<sub>2</sub> are sealed in a 2.00 ' + U('dm3') + ' flask and heated. At equilibrium the flask contains 1.56 mol of HI.</p><div class="worked__math">' + C('H2(g) + I2(g) <=> 2HI(g)') + '</div><p>Calculate <i>K</i> at this temperature.</p>',
      answer: 50.281, tolerance: '1%', sigfigs: 3,
      hints: ['1.56 mol of HI formed, so how much H<sub>2</sub> and I<sub>2</sub> reacted? Use the 1 : 2 ratio.', '0.78 mol of each reacted, leaving 0.22 mol of each. Convert all amounts to concentrations.'],
      solution: '<div class="table-scroll"><table class="data"><thead><tr><th scope="col"></th><th scope="col" class="num">H<sub>2</sub></th><th scope="col" class="num">I<sub>2</sub></th><th scope="col" class="num">HI</th></tr></thead><tbody>' +
        '<tr><th scope="row">Initial / mol</th><td class="num">1.00</td><td class="num">1.00</td><td class="num">0</td></tr>' +
        '<tr><th scope="row">Change / mol</th><td class="num">−0.78</td><td class="num">−0.78</td><td class="num">+1.56</td></tr>' +
        '<tr><th scope="row">Equilibrium / mol</th><td class="num">0.22</td><td class="num">0.22</td><td class="num">1.56</td></tr>' +
        '<tr><th scope="row">Equilibrium / mol dm<sup>−3</sup></th><td class="num">0.110</td><td class="num">0.110</td><td class="num">0.780</td></tr></tbody></table></div>' +
        M('<i>K</i> = ' + FR('(0.780)<sup>2</sup>', '0.110 × 0.110') + ' = <strong>50.3</strong>') +
        P('Here the gas moles are equal on both sides, so the volume cancels and the amounts would give the same answer. Always convert anyway: it is a marking point when the moles differ.')
    },
    {
      id: 'r2-3-q040', level: 'ahl', tier: 'exam', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 2.3.6',
      stem: '<p>0.400 mol of N<sub>2</sub>O<sub>4</sub> is placed in an empty 2.00 ' + U('dm3') + ' vessel at a fixed temperature. At equilibrium the vessel contains 0.120 mol of NO<sub>2</sub>.</p><div class="worked__math">' + C('N2O4(g) <=> 2NO2(g)') + '</div><p>Calculate <i>K</i>.</p>',
      answer: 0.021176, tolerance: '1%', sigfigs: 3,
      hints: ['0.120 mol NO<sub>2</sub> formed. By the 1 : 2 ratio, 0.060 mol N<sub>2</sub>O<sub>4</sub> reacted.', 'Equilibrium amounts: 0.340 mol N<sub>2</sub>O<sub>4</sub> and 0.120 mol NO<sub>2</sub>. Divide by 2.00 dm<sup>3</sup> before you substitute.'],
      solution: M('N<sub>2</sub>O<sub>4</sub> reacted = 0.120 ÷ 2 = 0.060 mol; left = 0.400 − 0.060 = 0.340 mol') +
        M('[N<sub>2</sub>O<sub>4</sub>] = 0.340 ÷ 2.00 = 0.170 ' + MOLDM + '; [NO<sub>2</sub>] = 0.120 ÷ 2.00 = 0.0600 ' + MOLDM) +
        M('<i>K</i> = ' + FR('(0.0600)<sup>2</sup>', '0.170') + ' = <strong>0.0212</strong>') +
        P('If you used amounts instead of concentrations you would get 0.0424, twice too big: there are 2 mol of gas on the right and 1 on the left, so the volume does not cancel.')
    },
    {
      id: 'r2-3-q041', level: 'ahl', tier: 'challenge', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 2.3.6',
      stem: '<p>0.400 mol of SO<sub>2</sub> and 0.300 mol of O<sub>2</sub> are put in a 4.00 ' + U('dm3') + ' vessel with a catalyst. At equilibrium 0.320 mol of SO<sub>3</sub> is present.</p><div class="worked__math">' + C('2SO2(g) + O2(g) <=> 2SO3(g)') + '</div><p>Calculate <i>K</i> at this temperature.</p>',
      answer: 457.14, tolerance: '1%', sigfigs: 3,
      hints: ['SO<sub>2</sub> : O<sub>2</sub> : SO<sub>3</sub> = 2 : 1 : 2. So 0.320 mol SO<sub>2</sub> and 0.160 mol O<sub>2</sub> reacted.', 'Equilibrium: 0.080 mol SO<sub>2</sub>, 0.140 mol O<sub>2</sub>, 0.320 mol SO<sub>3</sub>. Now divide by 4.00 dm<sup>3</sup>.'],
      solution: M('Equilibrium amounts: SO<sub>2</sub> 0.400 − 0.320 = 0.080 mol; O<sub>2</sub> 0.300 − 0.160 = 0.140 mol; SO<sub>3</sub> 0.320 mol') +
        M('Concentrations: [SO<sub>2</sub>] = 0.0200, [O<sub>2</sub>] = 0.0350, [SO<sub>3</sub>] = 0.0800 ' + MOLDM) +
        M('<i>K</i> = ' + FR('(0.0800)<sup>2</sup>', '(0.0200)<sup>2</sup> × 0.0350') + ' = ' + FR('0.00640', E('1.40', -5)) + ' = <strong>457</strong>') +
        P('The catalyst does not affect the answer: it changes only how quickly equilibrium is reached.')
    },
    {
      id: 'r2-3-q042', level: 'ahl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 2.3.6',
      stem: '<p>At a high temperature, <i>K</i> = ' + E('4.0', -6) + ' for ' + C('N2(g) + O2(g) <=> 2NO(g)') + '. A mixture starts with [N<sub>2</sub>] = 0.80 ' + MOLDM + ' and [O<sub>2</sub>] = 0.20 ' + MOLDM + ' and no NO.</p><p>Calculate [NO] at equilibrium, stating the approximation you make. Give your answer in ' + MOLDM + '.</p>',
      answer: 8.0e-4, tolerance: '2%', sigfigs: [2, 3], unit: 'mol dm-3',
      hints: ['K is very small, so very little N<sub>2</sub> and O<sub>2</sub> react. Take their equilibrium concentrations as 0.80 and 0.20.', '[NO]<sup>2</sup> = <i>K</i> × 0.80 × 0.20.'],
      solution: P('Approximation: K is very small, so [N<sub>2</sub>] and [O<sub>2</sub>] at equilibrium ≈ their initial values.') +
        M(E('4.0', -6) + ' = ' + FR('[NO]<sup>2</sup>', '0.80 × 0.20')) +
        M('[NO]<sup>2</sup> = ' + E('6.4', -7) + '; [NO] = <strong>' + E('8.0', -4) + ' ' + MOLDM + '</strong>') +
        P('Check: only ' + E('4.0', -4) + ' ' + MOLDM + ' of each reactant is used, 0.2 % of the O<sub>2</sub>. The approximation is justified.')
    },
    {
      id: 'r2-3-q043', level: 'ahl', tier: 'challenge', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 2.3.6',
      stem: '<p>Carbonyl chloride decomposes: ' + C('COCl2(g) <=> CO(g) + Cl2(g)') + '. At 373 K, <i>K</i> = ' + E('2.2', -10) + '. A sample of COCl<sub>2</sub> with an initial concentration of 0.500 ' + MOLDM + ' is allowed to reach equilibrium at 373 K.</p><p>Calculate the equilibrium concentration of CO, in ' + MOLDM + '.</p>',
      answer: 1.0488e-5, tolerance: '2%', sigfigs: [2, 3], unit: 'mol dm-3',
      hints: ['Let [CO] = [Cl<sub>2</sub>] = <i>x</i>. Then [COCl<sub>2</sub>] = 0.500 − <i>x</i>.', 'K is tiny, so take 0.500 − <i>x</i> ≈ 0.500. Then <i>x</i><sup>2</sup> = <i>K</i> × 0.500.'],
      solution: M('<i>K</i> = ' + FR('<i>x</i> × <i>x</i>', '0.500 − <i>x</i>') + ' ≈ ' + FR('<i>x</i><sup>2</sup>', '0.500')) +
        M('<i>x</i><sup>2</sup> = ' + E('2.2', -10) + ' × 0.500 = ' + E('1.1', -10)) +
        M('<i>x</i> = [CO] = <strong>' + E('1.0', -5) + ' ' + MOLDM + '</strong> (1.05 × 10<sup>−5</sup>)') +
        P('The change is about 0.002 % of 0.500, so treating [COCl<sub>2</sub>] as constant is fully justified. You never need the quadratic formula in this topic.')
    },
    {
      id: 'r2-3-q044', level: 'ahl', tier: 'exam', type: 'short', marks: 2,
      syllabus: 'Reactivity 2.3.6',
      stem: '<p>When K is very small, equilibrium concentrations are often found with an approximation. State the approximation and explain why it is justified. [2]</p>',
      answer: '<p>The equilibrium concentration of each reactant is taken to be equal to its initial concentration. This is justified because, when K is very small, the position of equilibrium lies far to the left: so little reactant is used up that the change, <i>x</i>, is negligible compared with the initial concentration.</p>',
      markscheme: [
        '[reactant] at equilibrium ≈ [reactant] initially / the change <i>x</i> is ignored in (initial − <i>x</i>).',
        'Because K is very small the reaction hardly proceeds, so <i>x</i> is negligible compared with the initial value (for example less than 5 %).'
      ],
      hints: ['What do you replace (c − x) with?', 'Link it to what a very small K says about the extent of reaction.'],
      solution: P('M1: assume [reactant]<sub>eqm</sub> ≈ [reactant]<sub>initial</sub>, that is, c − <i>x</i> ≈ c.') + P('M2: with K very small, very little reacts, so <i>x</i> is tiny compared with c. This also avoids a quadratic equation, which you are not expected to solve.')
    },
    {
      id: 'r2-3-q045', level: 'ahl', tier: 'exam', type: 'order', marks: 1,
      syllabus: 'Reactivity 2.3.6',
      stem: '<p>You are given the initial amounts of all species, the volume of the vessel and the equilibrium amount of one product. Put the steps for calculating K in order.</p>',
      options: [
        'Write the balanced equation and the K expression.',
        'Enter the initial amount of every species.',
        'Use the known equilibrium amount and the mole ratio to find the change for every species.',
        'Find each equilibrium amount: initial amount + change.',
        'Divide each equilibrium amount by the volume to get concentrations.',
        'Substitute the equilibrium concentrations into the K expression.'
      ],
      hints: ['You cannot fill in the “Change” row until you know the initial row and one equilibrium value.', 'Concentrations come last, just before you substitute.'],
      solution: P('Equation and expression → Initial row → Change row (from the known value and the ratio) → Equilibrium row → divide by volume → substitute into K.')
    },

    /* ====================================================================
       AHL Reactivity 2.3.7 — K and ΔG°
       ==================================================================== */
    {
      id: 'r2-3-q046', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.3.7',
      stem: '<p>For a reaction at 298 K, Δ<i>G</i>° is negative. What can be deduced about <i>K</i> at 298 K?</p>',
      options: ['K &lt; 0', 'K = 0', '0 &lt; K &lt; 1', 'K &gt; 1'],
      answer: 3,
      misconception: {
        0: 'K is a ratio of concentrations, so it can never be negative. The sign of ΔG° decides whether K is bigger or smaller than 1.',
        1: 'K = 0 would mean no product at all. In ΔG° = −RT ln K, K = 1 corresponds to ΔG° = 0.',
        2: 'This is the case for a positive ΔG°: then ln K is negative.'
      },
      hints: ['Rearrange: ln K = −ΔG° ÷ RT. If ΔG° is negative, what is the sign of ln K?'],
      solution: M('ln <i>K</i> = ' + FR('−Δ<i>G</i>°', '<i>RT</i>')) + P('With ΔG° negative, ln K is positive, so K &gt; 1: products are favoured at equilibrium.')
    },
    {
      id: 'r2-3-q047', level: 'ahl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 2.3.7',
      stem: '<p>For a reaction, Δ<i>G</i>° = −20.0 ' + KJ + ' at 298 K. Calculate the equilibrium constant, <i>K</i>, at 298 K. (Use the data booklet.)</p>',
      answer: 3217.3, tolerance: '2%', sigfigs: [2, 3],
      hints: ['ΔG° = −RT ln K, with R = 8.31 J K<sup>−1</sup> mol<sup>−1</sup>. So ΔG° must be in J mol<sup>−1</sup>.', 'ln K = 20 000 ÷ (8.31 × 298) = 8.08. Then K = e<sup>8.08</sup>.'],
      solution: M('ln <i>K</i> = ' + FR('−Δ<i>G</i>°', '<i>RT</i>') + ' = ' + FR('−(−20 000)', '8.31 × 298') + ' = 8.076') +
        M('<i>K</i> = e<sup>8.076</sup> = <strong>' + E('3.22', 3) + '</strong>') +
        '<p data-i18n="both">Exam tip: convert kJ to J before you substitute. Using −20.0 with R = 8.31 gives K ≈ 1.01, which is wrong.</p>'
    },
    {
      id: 'r2-3-q048', level: 'ahl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 2.3.7',
      stem: '<p>An equilibrium has <i>K</i> = ' + E('1.8', -5) + ' at 298 K. Calculate Δ<i>G</i>° for the reaction at 298 K, in ' + KJ + '.</p>',
      answer: 27.055, tolerance: '1%', sigfigs: [2, 3], unit: 'kJ mol-1',
      hints: ['ΔG° = −RT ln K. ln(1.8 × 10<sup>−5</sup>) is negative.', '−8.31 × 298 × ln(1.8 × 10<sup>−5</sup>) gives an answer in J mol<sup>−1</sup>. Divide by 1000.'],
      solution: M('ln(' + E('1.8', -5) + ') = −10.925') +
        M('Δ<i>G</i>° = −8.31 × 298 × (−10.925) = +27 055 J mol<sup>−1</sup>') +
        M('Δ<i>G</i>° = <strong>+27.1 ' + KJ + '</strong>') +
        P('K &lt; 1, so ΔG° must be positive: a useful check on the sign.')
    },
    {
      id: 'r2-3-q049', level: 'ahl', tier: 'challenge', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 2.3.7',
      stem: '<p>For a gas-phase reaction, Δ<i>H</i>° = −45.0 ' + KJ + ' and Δ<i>S</i>° = −120 ' + U('J K-1 mol-1') + '. Assume these do not change with temperature. Calculate <i>K</i> at 400 K.</p>',
      answer: 0.40554, tolerance: '2%', sigfigs: [2, 3],
      hints: ['First find ΔG° at 400 K with ΔG° = ΔH° − TΔS° (Reactivity 1.4). Watch the units of ΔS°.', 'ΔG° = −45 000 − 400 × (−120) = +3000 J mol<sup>−1</sup>. Then ln K = −3000 ÷ (8.31 × 400).'],
      solution: M('Δ<i>G</i>° = Δ<i>H</i>° − <i>T</i>Δ<i>S</i>° = −45 000 − 400 × (−120) = +3000 J mol<sup>−1</sup>') +
        M('ln <i>K</i> = ' + FR('−3000', '8.31 × 400') + ' = −0.9025') +
        M('<i>K</i> = e<sup>−0.9025</sup> = <strong>0.41</strong>') +
        P('Although the reaction is exothermic, the entropy decrease makes ΔG° positive at 400 K, so K &lt; 1.')
    },
    {
      id: 'r2-3-q050', level: 'ahl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.3.7',
      stem: '<p>For a reaction at 298 K, Δ<i>G</i>° = +10.0 ' + KJ + '. What is the value of <i>K</i>?</p>',
      options: ['0.0176', '0.996', E('9.16', -5), '56.7'],
      answer: 0,
      misconception: {
        1: 'You used ΔG° in kJ with R in J. Convert +10.0 kJ mol<sup>−1</sup> to +10 000 J mol<sup>−1</sup> first.',
        2: 'You used 10<sup><i>x</i></sup> instead of e<sup><i>x</i></sup>. The equation uses the natural logarithm, ln.',
        3: 'This is the value for ΔG° = −10.0 kJ mol<sup>−1</sup>. A positive ΔG° must give K &lt; 1.'
      },
      hints: ['ln K = −ΔG° ÷ RT, with ΔG° in J mol<sup>−1</sup>.', 'ln K = −10 000 ÷ (8.31 × 298) = −4.04.'],
      solution: M('ln <i>K</i> = ' + FR('−10 000', '8.31 × 298') + ' = −4.038') + M('<i>K</i> = e<sup>−4.038</sup> = <strong>0.0176</strong>')
    },
    {
      id: 'r2-3-q051', level: 'ahl', tier: 'challenge', type: 'short', marks: 2,
      syllabus: 'Reactivity 2.3.7',
      stem: '<p>For the reaction of hydrogen with oxygen to form water vapour at 298 K, Δ<i>G</i>° is very negative and <i>K</i> is enormous. Yet a mixture of the two gases can be kept at room temperature for years without any noticeable change.</p><p>Explain this observation. [2]</p>',
      answer: '<p>ΔG° and K describe the position of equilibrium: they show that the products are hugely favoured. They say nothing about the rate. The activation energy is high, so at room temperature almost no collisions have enough energy to react, and the reaction is extremely slow. A spark or a catalyst provides the energy or an alternative pathway.</p>',
      markscheme: [
        'ΔG° / K tell you the position (extent) of equilibrium, not the rate / how fast it is reached.',
        'The activation energy is high, so very few collisions at room temperature have E ≥ Ea: the rate is negligible.'
      ],
      hints: ['Is K about “how far” or “how fast”?', 'Link to Reactivity 2.2: what controls the rate?'],
      solution: P('M1: a very negative ΔG° (very large K) tells you the products are strongly favoured at equilibrium, not how fast equilibrium is reached.') + P('M2: the activation energy is large, so hardly any collisions at 298 K have enough energy. The rate is effectively zero until a spark or a catalyst is used.')
    }
  ]);
})();
