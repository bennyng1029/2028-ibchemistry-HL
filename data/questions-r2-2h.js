/* ==========================================================================
   Question bank: Reactivity 2.2 Additional HL — How fast? Rate equations,
   orders, the rate constant, mechanisms, molecularity and the Arrhenius equation.
   52 original questions, all level 'ahl' (the whole page is Additional HL).
   Schema and rules: docs/AUTHORING.md. Scope: docs/research/syllabus-reactivity2.md.
   Values: R = 8.31 J K-1 mol-1 (data booklet); T / K = T / °C + 273.15.
   Integer orders 0, 1, 2 only. No half-life or integrated rate laws.
   Every numeric answer was recomputed in node by the writer (scratchpad r22h/q.js).
   Load order on a page: chem.js, core.js, quiz.js, then this file.
   ========================================================================== */
(function () {
  'use strict';

  function M(line) { return '<div class="worked__math">' + line + '</div>'; }
  function P(text) { return '<p>' + text + '</p>'; }
  function C(f) { return '<span class="chem">' + f + '</span>'; }
  function U(u) { return '<span class="unit">' + u + '</span>'; }
  function E(a, b) { return a + ' × 10<sup>' + String(b).replace('-', '−') + '</sup>'; }
  var k = '<i>k</i>';
  var RATE = 'rate = ' + k;
  var MOLDM = U('mol dm-3'), RATEU = U('mol dm-3 s-1');
  /** A data table: caption, header cells (HTML), rows of cells (HTML). The first cell of each row is a row header. */
  function TABLE(caption, heads, rows) {
    return '<div class="table-scroll"><table class="data"><caption>' + caption + '</caption><thead><tr>' +
      heads.map(function (h, i) { return '<th scope="col"' + (i ? ' class="num"' : '') + '>' + h + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return i ? '<td class="num">' + c + '</td>' : '<th scope="row">' + c + '</th>'; }).join('') + '</tr>'; }).join('') +
      '</tbody></table></div>';
  }

  S1.questions.register('r2-2h', [

    /* ====================================================================
       Reactivity 2.2.9 — rate equations from experimental data
       ==================================================================== */
    {
      id: 'r2-2h-q001', topic: 'r2-2h', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.9',
      stem: P('Why can the rate equation for a reaction <strong>not</strong> be written from its balanced equation?'),
      options: [
        'The balanced equation does not show the states of the reactants.',
        'The coefficients in the balanced equation change with temperature.',
        'Only reactants that are gases appear in a rate equation.',
        'The rate equation depends on the mechanism, which the balanced equation does not show.'
      ],
      answer: 3,
      misconception: {
        0: 'State symbols do not decide the orders. Two reactions with the same states can have very different rate equations.',
        1: 'Coefficients are fixed by conservation of atoms. They do not change with temperature.',
        2: 'Reactants in solution appear in rate equations too, for example [H<sup>+</sup>] in the iodination of propanone.'
      },
      hints: ['Think about what the orders tell you: which particles take part in the slow step.', 'Does the overall equation tell you the steps by which the reaction happens?'],
      solution: P('The orders in a rate equation depend on the mechanism: the series of elementary steps, and in particular the slow step. The balanced equation shows only the overall change, not the steps, so the rate equation must be found by experiment.')
    },
    {
      id: 'r2-2h-q002', topic: 'r2-2h', level: 'ahl', tier: 'foundation', type: 'order', marks: 1,
      syllabus: 'Reactivity 2.2.9',
      stem: P('Put these stages of the initial-rates method in order, to find the order with respect to reactant A.'),
      options: [
        'Make up several mixtures at the same temperature, each with a different starting [A] but the same starting concentrations of the other reactants.',
        'For each mixture, follow a property such as colour or gas volume against time.',
        'Draw a tangent to each curve at time zero to find the initial rate.',
        'Compare how the initial rate changes when [A] changes, and deduce the order with respect to A.'
      ],
      hints: ['Only one concentration may change from one experiment to the next.', 'You need the data before you can draw a tangent, and the rates before you can compare them.'],
      solution: P('Plan the mixtures (only [A] changes, same temperature), measure, find each initial rate from a tangent at t = 0, then compare the factor change in rate with the factor change in [A].')
    },
    {
      id: 'r2-2h-q003', topic: 'r2-2h', level: 'ahl', tier: 'exam', type: 'numeric', marks: 1,
      syllabus: 'Reactivity 2.2.9',
      stem: P('A reaction has the rate equation ' + RATE + '[A]<sup>2</sup>[B]. At constant temperature, [A] is tripled and [B] is doubled. By what factor does the rate increase?'),
      answer: 18, tolerance: 0.01,
      hints: ['Raise each concentration factor to the power of its order.', 'Multiply the two factors together.'],
      solution: M('factor = 3<sup>2</sup> × 2<sup>1</sup> = 9 × 2 = <b>18</b>') +
        P('A common slip is to add the factors (9 + 2 = 11). The rate equation is a product, so the factors multiply.')
    },
    {
      id: 'r2-2h-q004', topic: 'r2-2h', level: 'ahl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.9',
      stem: P('The reaction X + Y + Z → products was studied at constant temperature.') +
        TABLE('Initial rates (given data)', ['Experiment', '[X] / ' + MOLDM, '[Y] / ' + MOLDM, '[Z] / ' + MOLDM, 'Initial rate / ' + RATEU], [
          ['1', '0.10', '0.10', '0.10', E('1.5', -4)],
          ['2', '0.20', '0.10', '0.10', E('6.0', -4)],
          ['3', '0.10', '0.30', '0.10', E('1.5', -4)],
          ['4', '0.10', '0.10', '0.20', E('3.0', -4)]
        ]) + P('What is the rate equation?'),
      options: [
        RATE + '[X][Y][Z]',
        RATE + '[X]<sup>2</sup>[Y][Z]',
        RATE + '[X][Z]<sup>2</sup>',
        RATE + '[X]<sup>2</sup>[Z]'
      ],
      answer: 3,
      misconception: {
        0: 'This assumes every reactant is first order, as if the rate equation could be read from the equation. Compare the experiments.',
        1: 'In experiments 1 and 3, [Y] triples but the rate does not change, so Y is zero order and does not appear.',
        2: 'The orders are swapped. Doubling [X] makes the rate 4 times bigger (second order); doubling [Z] doubles it (first order).'
      },
      hints: ['Compare experiment 1 with each of the others in turn. Only one concentration changes each time.', 'A factor of 4 for a doubling means second order. No change means zero order.'],
      solution: M('1 → 2: [X] × 2, rate × 4: second order in X') +
        M('1 → 3: [Y] × 3, rate × 1: zero order in Y') +
        M('1 → 4: [Z] × 2, rate × 2: first order in Z') +
        P('So ' + RATE + '[X]<sup>2</sup>[Z], third order overall.')
    },
    {
      id: 'r2-2h-q005', topic: 'r2-2h', level: 'ahl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 2.2.9',
      stem: P('For the reaction of X with Y at constant temperature:') +
        TABLE('Initial rates (given data)', ['Experiment', '[X] / ' + MOLDM, '[Y] / ' + MOLDM, 'Initial rate / ' + RATEU], [
          ['1', '0.050', '0.10', E('3.20', -5)],
          ['2', '0.10', '0.10', E('6.40', -5)],
          ['3', '0.050', '0.30', E('2.88', -4)],
          ['4', '0.20', '0.20', '?']
        ]) + P('Calculate the initial rate in experiment 4, in ' + RATEU + '.'),
      answer: 5.12e-4, tolerance: '1%', sigfigs: [2, 3], unit: 'mol dm-3 s-1',
      hints: ['Experiments 1 and 2 give the order in X. Experiments 1 and 3 give the order in Y (the factor is 3, not 2).', 'From experiment 1 to experiment 4, [X] × 4 and [Y] × 2. Apply each factor to the power of its order.'],
      solution: M('1 → 2: [X] × 2, rate × 2: first order in X') +
        M('1 → 3: [Y] × 3, rate × 9 = 3<sup>2</sup>: second order in Y') +
        M(RATE + '[X][Y]<sup>2</sup>') +
        M('1 → 4: rate × 4 × 2<sup>2</sup> = × 16') +
        M('rate = 16 × ' + E('3.20', -5) + ' = <b>' + E('5.12', -4) + ' mol dm<sup>−3</sup> s<sup>−1</sup></b>') +
        P('You can also find ' + k + ' = 3.20 × 10<sup>−5</sup> ÷ (0.050 × 0.10<sup>2</sup>) = 0.064 ' + U('dm6 mol-2 s-1') + ' and then rate = 0.064 × 0.20 × 0.20<sup>2</sup>.')
    },
    {
      id: 'r2-2h-q006', topic: 'r2-2h', level: 'ahl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.9',
      stem: P('A reaction between P and Q is known to be first order with respect to P. In two experiments at the same temperature, <strong>both</strong> [P] and [Q] were doubled, and the initial rate increased by a factor of 8.') + P('What is the order with respect to Q?'),
      options: ['0', '1', '2', '3'],
      answer: 2,
      misconception: {
        0: 'If Q were zero order, doubling both concentrations would only double the rate (from P).',
        1: 'With first order in both, the rate would rise 2 × 2 = 4 times, not 8.',
        3: 'You may have divided 8 by 2 and then added 1, or forgotten the contribution from P. Also, only orders 0, 1 and 2 are used for a single reactant here.'
      },
      hints: ['Doubling [P] alone multiplies the rate by 2<sup>1</sup> = 2.', 'The rest of the factor of 8 must come from Q: 8 ÷ 2 = 2<sup>n</sup>.'],
      solution: M('factor from P = 2<sup>1</sup> = 2') + M('factor from Q = 8 ÷ 2 = 4 = 2<sup>2</sup>') + P('So the reaction is <strong>second order</strong> with respect to Q.')
    },
    {
      id: 'r2-2h-q007', topic: 'r2-2h', level: 'ahl', tier: 'exam', type: 'short', marks: 3,
      syllabus: 'Reactivity 2.2.9',
      stem: P('Bromate(V) ions react with bromide ions in acid. A student finds these initial rates at 25 °C:') +
        TABLE('Initial rates (given data)', ['Experiment', '[' + C('BrO3-') + '] / ' + MOLDM, '[' + C('Br-') + '] / ' + MOLDM, '[' + C('H+') + '] / ' + MOLDM, 'Initial rate / ' + RATEU], [
          ['1', '0.010', '0.050', '0.10', E('1.2', -5)],
          ['2', '0.020', '0.050', '0.10', E('2.4', -5)],
          ['3', '0.020', '0.10', '0.10', E('4.8', -5)],
          ['4', '0.010', '0.050', '0.20', E('4.8', -5)]
        ]) + P('Deduce the rate equation. Show how you used the data.'),
      answer: P('1 → 2: [' + C('BrO3-') + '] doubles and the rate doubles, so first order in ' + C('BrO3-') + '.') +
        P('2 → 3: [' + C('Br-') + '] doubles and the rate doubles, so first order in ' + C('Br-') + '.') +
        P('1 → 4: [' + C('H+') + '] doubles and the rate is 4 times bigger, so second order in ' + C('H+') + '.') +
        P(RATE + '[' + C('BrO3-') + '][' + C('Br-') + '][' + C('H+') + ']<sup>2</sup>'),
      markscheme: [
        'First order in BrO₃⁻ AND first order in Br⁻, each with the pair of experiments used (1 and 2; 2 and 3).',
        'Second order in H⁺, from experiments 1 and 4 (rate × 4 when [H⁺] × 2).',
        'rate = k[BrO₃⁻][Br⁻][H⁺]² (accept ECF from wrong orders).'
      ],
      hints: ['Find pairs of experiments in which only one concentration changes.', 'For Br⁻, use experiments 2 and 3, not 1 and 3: in 1 and 3 two concentrations change.'],
      solution: P('Experiments 1 and 3 cannot be used for Br⁻ on their own, because [' + C('BrO3-') + '] also changes. Use 2 and 3.') +
        M('1 → 2: rate × 2 when [BrO<sub>3</sub><sup>−</sup>] × 2: order 1') +
        M('2 → 3: rate × 2 when [Br<sup>−</sup>] × 2: order 1') +
        M('1 → 4: rate × 4 when [H<sup>+</sup>] × 2: order 2') +
        P(RATE + '[BrO<sub>3</sub><sup>−</sup>][Br<sup>−</sup>][H<sup>+</sup>]<sup>2</sup>, fourth order overall. Each order is 2 or less, as the course requires; the overall order can be larger.')
    },
    {
      id: 'r2-2h-q008', topic: 'r2-2h', level: 'ahl', tier: 'challenge', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 2.2.9',
      stem: P('A reaction has the rate equation ' + RATE + '[A][B]<sup>2</sup>, with ' + k + ' = 1.20 ' + U('dm6 mol-2 s-1') + ' at 298 K.') +
        P('In one experiment at 298 K, [A] = 0.150 ' + MOLDM + ' and the initial rate is ' + E('2.70', -4) + ' ' + RATEU + '. Calculate the concentration of B, in ' + MOLDM + '.'),
      answer: 0.03873, tolerance: '1%', sigfigs: 3, unit: 'mol dm-3',
      hints: ['Rearrange: [B]<sup>2</sup> = rate ÷ (' + k + '[A]).', 'Do not forget to take the square root at the end.'],
      solution: M('[B]<sup>2</sup> = ' + E('2.70', -4) + ' ÷ (1.20 × 0.150) = ' + E('1.50', -3)) +
        M('[B] = √(' + E('1.50', -3) + ') = <b>0.0387 mol dm<sup>−3</sup></b>')
    },

    /* ====================================================================
       Reactivity 2.2.10 — orders and their graphs
       ==================================================================== */
    {
      id: 'r2-2h-q009', topic: 'r2-2h', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.10',
      stem: P('A graph of rate against [A] is a horizontal straight line. What is the order with respect to A?'),
      options: ['1', '0', '2', 'It cannot be found from this graph.'],
      answer: 1,
      misconception: {
        0: 'First order gives a straight line on this graph, but it slopes up from the origin: rate ∝ [A].',
        2: 'Second order gives an upward curve through the origin.',
        3: 'The rate–[A] graph is the most direct way to see the order. A horizontal line means the rate does not change with [A].'
      },
      hints: ['What happens to the rate when [A] doubles, if the line is horizontal?'],
      solution: P('The rate is the same at every concentration of A, so rate = ' + k + '[A]<sup>0</sup> = ' + k + '. The reaction is <strong>zero order</strong> in A.')
    },
    {
      id: 'r2-2h-q010', topic: 'r2-2h', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.10',
      stem: P('A graph of [A] against time is a straight line with a negative gradient, until A is used up. What is the order with respect to A?'),
      options: ['1', '0', '2', 'It depends on the starting concentration.'],
      answer: 1,
      misconception: {
        0: 'This confuses the two graphs. A <em>rate–[A]</em> straight line through the origin means first order. On a concentration–time graph, first order gives a curve.',
        2: 'Second order gives a curve that is steep at first and then levels off.',
        3: 'The shape tells you the order, whatever the starting concentration.'
      },
      hints: ['The gradient of a concentration–time graph is minus the rate.', 'A straight line has the same gradient everywhere. What does that say about the rate as [A] falls?'],
      solution: P('A constant gradient means a constant rate, even though [A] is falling. The rate does not depend on [A], so the reaction is <strong>zero order</strong> in A.')
    },
    {
      id: 'r2-2h-q011', topic: 'r2-2h', level: 'ahl', tier: 'foundation', type: 'numeric', marks: 1,
      syllabus: 'Reactivity 2.2.10',
      stem: P('What is the overall order of a reaction with the rate equation ' + RATE + '[X][Y]<sup>2</sup>?'),
      answer: 3, tolerance: 0.01,
      hints: ['The overall order is the sum of the individual orders.'],
      solution: M('overall order = 1 + 2 = <b>3</b>')
    },
    {
      id: 'r2-2h-q012', topic: 'r2-2h', level: 'ahl', tier: 'exam', type: 'multi', marks: 1,
      syllabus: 'Reactivity 2.2.10',
      stem: P('A reaction is second order with respect to A and zero order with respect to everything else. Which statements are correct? Select <strong>all</strong> that apply.'),
      options: [
        'A graph of rate against [A] is a curve through the origin that gets steeper.',
        'Halving [A] halves the rate.',
        'A graph of [A] against time is a curve whose gradient becomes less steep with time.',
        'The units of ' + k + ' are ' + U('dm3 mol-1 s-1') + '.',
        'A graph of [A] against time is a straight line.'
      ],
      answer: [0, 2, 3],
      misconception: {
        1: 'Halving [A] makes the rate (½)<sup>2</sup> = ¼ as big for a second-order reaction.',
        4: 'Only a zero-order reaction gives a straight concentration–time line.'
      },
      hints: ['rate = ' + k + '[A]<sup>2</sup>. What does a factor of ½ do?', 'Work out the units from ' + k + ' = rate ÷ [A]<sup>2</sup>.'],
      solution: P('rate = ' + k + '[A]<sup>2</sup>: the rate–[A] graph is a parabola through the origin; the [A]–time curve gets less steep as [A] falls; halving [A] quarters the rate; ' + k + ' = ' + RATEU + ' ÷ (' + MOLDM + ')<sup>2</sup> = ' + U('dm3 mol-1 s-1') + '.')
    },
    {
      id: 'r2-2h-q013', topic: 'r2-2h', level: 'ahl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.10',
      stem: P('In the reaction A + B → C, tripling [B] while [A] stays the same does not change the initial rate. Which statement is correct?'),
      options: [
        'B does not take part in the reaction.',
        'B must be a catalyst.',
        'B does not take part in the rate-determining step or in any step before it.',
        'The reaction is zero order overall.'
      ],
      answer: 2,
      misconception: {
        0: 'B is in the equation, so it is used up. It just reacts in a fast step after the slow step.',
        1: 'A catalyst is not used up, but B appears in the overall equation as a reactant.',
        3: 'Only B is zero order. The rate may still depend on [A].'
      },
      hints: ['Zero order means [B] does not affect the rate.', 'Which steps of a mechanism control the rate?'],
      solution: P('The reaction is zero order in B. B is consumed, but only in a fast step after the rate-determining step, so its concentration does not affect the rate.')
    },
    {
      id: 'r2-2h-q014', topic: 'r2-2h', level: 'ahl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 2.2.10',
      stem: P('A graph of initial rate against [A] is a straight line through the origin. It passes through the point [A] = 0.400 ' + MOLDM + ', rate = ' + E('2.00', -3) + ' ' + RATEU + '.') +
        P('Deduce the order with respect to A and calculate the value of ' + k + ', in ' + U('s-1') + '.'),
      answer: 5.00e-3, tolerance: '1%', sigfigs: 3, unit: 's-1',
      hints: ['A straight line through the origin means rate ∝ [A].', 'For a first-order reaction, ' + k + ' is the gradient of the rate–[A] line.'],
      solution: P('Straight line through the origin: first order, rate = ' + k + '[A].') +
        M(k + ' = gradient = ' + E('2.00', -3) + ' ÷ 0.400 = <b>' + E('5.00', -3) + ' s<sup>−1</sup></b>')
    },
    {
      id: 'r2-2h-q015', topic: 'r2-2h', level: 'ahl', tier: 'challenge', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.10',
      stem: P('The rate of a reaction was measured at three concentrations of A. All other conditions were kept the same.') +
        TABLE('Rates at three concentrations (given data)', ['Run', '[A] / ' + MOLDM, 'Rate / ' + RATEU], [
          ['1', '0.10', E('1.2', -4)], ['2', '0.20', E('4.8', -4)], ['3', '0.30', E('1.08', -3)]
        ]) + P('Which pair of graph shapes fits this reaction?'),
      options: [
        '[A]–time: curve. Rate–[A]: curve through the origin that gets steeper.',
        '[A]–time: straight line sloping down. Rate–[A]: horizontal line.',
        '[A]–time: curve. Rate–[A]: straight line through the origin.',
        '[A]–time: straight line sloping down. Rate–[A]: curve through the origin that gets steeper.'
      ],
      answer: 0,
      misconception: {
        1: 'These are the zero-order shapes, but the rate clearly changes with [A].',
        2: 'For first order the rate would double from run 1 to run 2. Here it rises 4 times.',
        3: 'A straight [A]–time line means a constant rate, which cannot happen if the rate depends on [A].'
      },
      hints: ['Compare runs 1 and 2, then 1 and 3: [A] × 2 and × 3. What happens to the rate?', 'A rate that depends on [A] falls as A is used up, so the [A]–time graph cannot be straight.'],
      solution: M('[A] × 2, rate × 4; [A] × 3, rate × 9: second order') +
        P('Second order: the rate–[A] graph is a parabola through the origin, and the [A]–time graph is a curve that falls steeply and then levels off.')
    },

    /* ====================================================================
       Reactivity 2.2.11 — the rate constant and its units
       ==================================================================== */
    {
      id: 'r2-2h-q016', topic: 'r2-2h', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.11',
      stem: P('What are the units of the rate constant for a reaction that is first order overall? Time is measured in seconds.'),
      options: [U('mol dm-3 s-1'), U('dm3 mol-1 s-1'), U('s-1'), U('mol dm-3 s')],
      answer: 2,
      misconception: {
        0: 'These are the units of rate itself, which is also the unit of k for a zero-order reaction.',
        1: 'These are the units for a second-order reaction.',
        3: 'This turns s<sup>−1</sup> upside down. Rate is per second, so k must contain s<sup>−1</sup>.'
      },
      hints: [k + ' = rate ÷ [A].', 'Cancel ' + MOLDM + ' from the top and bottom.'],
      solution: M(k + ' = mol dm<sup>−3</sup> s<sup>−1</sup> ÷ mol dm<sup>−3</sup> = <b>s<sup>−1</sup></b>')
    },
    {
      id: 'r2-2h-q017', topic: 'r2-2h', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.11',
      stem: P('Which change alters the value of the rate constant, ' + k + ', for a reaction?'),
      options: [
        'Increasing the concentration of a reactant',
        'Using smaller volumes of the same solutions',
        'Measuring the rate after a longer time',
        'Increasing the temperature'
      ],
      answer: 3,
      misconception: {
        0: 'Concentration changes the rate, but k is the constant that links rate to concentration. It does not depend on concentration.',
        1: 'The volume of solution used does not change the concentrations or the temperature, so k is unchanged.',
        2: 'The rate falls as reactants are used up, but k stays the same at a fixed temperature.'
      },
      hints: ['k is called a constant because it stays the same when concentrations change.'],
      solution: P(k + ' depends on temperature (and on the activation energy, so a catalyst changes it too). It does not depend on concentration. A higher temperature gives a larger ' + k + '.')
    },
    {
      id: 'r2-2h-q018', topic: 'r2-2h', level: 'ahl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 2.2.11',
      stem: P('A reaction has the rate equation ' + RATE + '[A][B]. When [A] = 0.040 ' + MOLDM + ' and [B] = 0.025 ' + MOLDM + ', the rate is ' + E('1.30', -4) + ' ' + RATEU + '.') +
        P('Calculate the value of ' + k + ', in ' + U('dm3 mol-1 s-1') + '.'),
      answer: 0.130, tolerance: '1%', sigfigs: [2, 3], unit: 'dm3 mol-1 s-1',
      hints: [k + ' = rate ÷ ([A][B]).', '0.040 × 0.025 = ' + E('1.0', -3) + '.'],
      solution: M(k + ' = ' + E('1.30', -4) + ' ÷ (0.040 × 0.025)') + M(k + ' = ' + E('1.30', -4) + ' ÷ ' + E('1.0', -3) + ' = <b>0.13 dm<sup>3</sup> mol<sup>−1</sup> s<sup>−1</sup></b>')
    },
    {
      id: 'r2-2h-q019', topic: 'r2-2h', level: 'ahl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.11',
      stem: P('The rate equation for a reaction is ' + RATE + '[NO]<sup>2</sup>[' + C('O2') + ']. What are the units of ' + k + '?'),
      options: [U('dm3 mol-1 s-1'), U('mol2 dm-6 s-1'), U('dm6 mol-2 s-1'), U('dm9 mol-3 s-1')],
      answer: 2,
      misconception: {
        0: 'These are the units for second order overall. This reaction is 2 + 1 = 3rd order overall.',
        1: 'This is upside down. Dividing by (mol dm<sup>−3</sup>)<sup>3</sup> gives mol<sup>−2</sup> and dm<sup>+6</sup>.',
        3: 'These are the units for a reaction that is fourth order overall. This reaction is 2 + 1 = 3rd order: divide by (mol dm<sup>−3</sup>)<sup>3</sup>, not by the fourth power.'
      },
      hints: ['Overall order = 2 + 1 = 3.', k + ' = (mol dm<sup>−3</sup> s<sup>−1</sup>) ÷ (mol dm<sup>−3</sup>)<sup>3</sup>.'],
      solution: M(k + ' = mol dm<sup>−3</sup> s<sup>−1</sup> ÷ mol<sup>3</sup> dm<sup>−9</sup> = mol<sup>−2</sup> dm<sup>6</sup> s<sup>−1</sup>') + P('So the units are <strong>dm<sup>6</sup> mol<sup>−2</sup> s<sup>−1</sup></strong>.')
    },
    {
      id: 'r2-2h-q020', topic: 'r2-2h', level: 'ahl', tier: 'exam', type: 'short', marks: 2,
      syllabus: 'Reactivity 2.2.11',
      stem: P('The decomposition of hydrogen iodide has the rate equation ' + RATE + '[HI]<sup>2</sup>. Deduce the units of ' + k + ', showing your working. Time is in seconds.'),
      answer: P(k + ' = rate ÷ [HI]<sup>2</sup> = (mol dm<sup>−3</sup> s<sup>−1</sup>) ÷ (mol dm<sup>−3</sup>)<sup>2</sup> = mol<sup>−1</sup> dm<sup>3</sup> s<sup>−1</sup>, which is dm<sup>3</sup> mol<sup>−1</sup> s<sup>−1</sup>.'),
      markscheme: [
        'Working: k = rate ÷ [HI]², with units (mol dm⁻³ s⁻¹) ÷ (mol dm⁻³)².',
        'dm³ mol⁻¹ s⁻¹ (accept mol⁻¹ dm³ s⁻¹).'
      ],
      hints: ['Rearrange the rate equation for k first.', 'Cancel one mol dm<sup>−3</sup> from the top and the bottom.'],
      solution: M(k + ' = mol dm<sup>−3</sup> s<sup>−1</sup> ÷ (mol dm<sup>−3</sup>)<sup>2</sup>') + M('= mol<sup>−1</sup> dm<sup>3</sup> s<sup>−1</sup> = <b>dm<sup>3</sup> mol<sup>−1</sup> s<sup>−1</sup></b>')
    },
    {
      id: 'r2-2h-q021', topic: 'r2-2h', level: 'ahl', tier: 'challenge', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 2.2.11',
      stem: P('A reaction is first order in A and zero order in everything else. When [A] = 0.150 ' + MOLDM + ', the rate is ' + E('3.6', -3) + ' ' + U('mol dm-3 min-1') + '.') +
        P('Calculate ' + k + ' in ' + U('s-1') + '.'),
      answer: 4.0e-4, tolerance: '1%', sigfigs: [2, 3], unit: 's-1',
      hints: ['First find ' + k + ' in ' + U('min-1') + ': ' + k + ' = rate ÷ [A].', 'A rate “per minute” is 60 times bigger than the same rate “per second”, so divide by 60.'],
      solution: M(k + ' = ' + E('3.6', -3) + ' ÷ 0.150 = 0.024 min<sup>−1</sup>') +
        M(k + ' = 0.024 ÷ 60 = <b>' + E('4.0', -4) + ' s<sup>−1</sup></b>') +
        P('Multiplying by 60 instead of dividing is the usual slip. Something that happens 0.024 times per minute happens fewer times per second.')
    },
    {
      id: 'r2-2h-q022', topic: 'r2-2h', level: 'ahl', tier: 'challenge', type: 'multi', marks: 1,
      syllabus: 'Reactivity 2.2.11',
      stem: P('Which statements about rate constants are correct? Select <strong>all</strong> that apply.'),
      options: [
        'For a zero-order reaction, ' + k + ' has the same units as the rate.',
        'If the rate equation is ' + RATE + '[A], ' + k + ' is the rate when [A] = 1 ' + MOLDM + '.',
        'Doubling [A] in a first-order reaction doubles ' + k + '.',
        'The units of ' + k + ' tell you the overall order of the reaction.',
        'A reaction with a larger ' + k + ' is always faster, whatever its order.'
      ],
      answer: [0, 1, 3],
      misconception: {
        2: 'Doubling [A] doubles the rate. k is unchanged; it changes only with temperature (or a catalyst).',
        4: 'Values of k for different orders have different units, so they cannot be compared directly. The rate also depends on the concentrations.'
      },
      hints: ['For zero order, rate = k.', 'Each overall order gives a different set of units.'],
      solution: P('Zero order: rate = ' + k + ', so they share units. For rate = ' + k + '[A], putting [A] = 1 gives rate = ' + k + ' numerically. The units of ' + k + ' (s<sup>−1</sup>, dm<sup>3</sup> mol<sup>−1</sup> s<sup>−1</sup> …) fix the overall order. ' + k + ' does not change with concentration, and rate constants of different orders cannot be compared.')
    },

    /* ====================================================================
       Reactivity 2.2.6 — mechanisms and the rate-determining step
       ==================================================================== */
    {
      id: 'r2-2h-q023', topic: 'r2-2h', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.6',
      stem: P('What is the rate-determining step of a reaction mechanism?'),
      options: [
        'The first step of the mechanism',
        'The step with the most reacting particles',
        'The slowest step of the mechanism',
        'The step that releases the most energy'
      ],
      answer: 2,
      misconception: {
        0: 'The slow step is often the first step, but not always. Some mechanisms have a fast first step and a slow second step.',
        1: 'The number of particles is the molecularity. It does not decide which step is slowest.',
        3: 'Speed depends on the activation energy of a step, not on how much energy it releases.'
      },
      hints: ['The overall reaction cannot go faster than one of its steps.'],
      solution: P('The rate-determining step is the <strong>slowest</strong> step. It limits the rate of the whole reaction, as the slowest checkout limits a queue.')
    },
    {
      id: 'r2-2h-q024', topic: 'r2-2h', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.6',
      stem: P('A proposed mechanism for ' + C('2NO2Cl -> 2NO2 + Cl2') + ' is:') +
        '<ul><li>Step 1: ' + C('NO2Cl -> NO2 + Cl') + '</li><li>Step 2: ' + C('NO2Cl + Cl -> NO2 + Cl2') + '</li></ul>' +
        P('Which species is an intermediate?'),
      options: [C('Cl'), C('NO2Cl'), C('NO2'), C('Cl2')],
      answer: 0,
      misconception: {
        1: 'NO<sub>2</sub>Cl is the reactant. It is in the overall equation.',
        2: 'NO<sub>2</sub> is a product. It is formed in both steps and is not used up.',
        3: 'Cl<sub>2</sub> is a product in the overall equation. An intermediate never appears in the overall equation.'
      },
      hints: ['An intermediate is made in one step and used up in a later step.', 'Which species is not in the overall equation?'],
      solution: P('A Cl atom is formed in step 1 and used in step 2, and Cl is not in the overall equation. So <strong>Cl</strong> is the intermediate.')
    },
    {
      id: 'r2-2h-q025', topic: 'r2-2h', level: 'ahl', tier: 'foundation', type: 'multi', marks: 1,
      syllabus: 'Reactivity 2.2.6',
      stem: P('Which statements about an intermediate in a reaction mechanism are correct? Select <strong>all</strong> that apply.'),
      options: [
        'It is formed in one step and used up in a later step.',
        'It does not appear in the overall equation.',
        'It is found at a peak on the energy profile.',
        'It is used up in one step and formed again in a later step.'
      ],
      answer: [0, 1],
      misconception: {
        2: 'A peak is a transition state. An intermediate sits in a trough between two peaks.',
        3: 'That describes a catalyst: used first, then regenerated.'
      },
      hints: ['Compare an intermediate with a catalyst: which one comes first, being made or being used?'],
      solution: P('An intermediate is made first and used later, so it is absent from the overall equation, and it sits in a trough on the energy profile. A species used first and regenerated later is a catalyst.')
    },
    {
      id: 'r2-2h-q026', topic: 'r2-2h', level: 'ahl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.6',
      stem: P('For ' + C('2NO2Cl -> 2NO2 + Cl2') + ', the experimental rate equation is ' + RATE + '[' + C('NO2Cl') + ']. Which mechanism is consistent with this?'),
      options: [
        'Step 1 (slow): ' + C('NO2Cl -> NO2 + Cl') + '; Step 2 (fast): ' + C('NO2Cl + Cl -> NO2 + Cl2'),
        'Step 1 (slow): ' + C('NO2Cl + NO2Cl -> 2NO2 + Cl2'),
        'Step 1 (fast): ' + C('NO2Cl -> NO2 + Cl') + '; Step 2 (slow): ' + C('NO2Cl + Cl -> NO2 + Cl2'),
        'Step 1 (fast): ' + C('NO2Cl -> NO2 + Cl') + ' (twice); Step 2 (slow): ' + C('Cl + Cl -> Cl2')
      ],
      answer: 0,
      misconception: {
        1: 'This single bimolecular step would give rate = k[NO<sub>2</sub>Cl]<sup>2</sup>, second order, not first.',
        2: 'With step 2 slow, the RDS contains NO<sub>2</sub>Cl and the intermediate Cl (made from NO<sub>2</sub>Cl), so the rate equation would be second order in NO<sub>2</sub>Cl.',
        3: 'The steps do add up, but the slow step uses two Cl atoms, and each one was made from one NO<sub>2</sub>Cl in a fast step before it. This predicts rate = k[NO<sub>2</sub>Cl]<sup>2</sup>.'
      },
      hints: ['Test 1: do the steps add up to the overall equation?', 'Test 2: the rate equation contains the reactants of the slow step and of any step before it.'],
      solution: P('For the mechanism with a slow first step, the steps add to 2NO<sub>2</sub>Cl → 2NO<sub>2</sub> + Cl<sub>2</sub>, and the slow step has one NO<sub>2</sub>Cl only, giving rate = ' + k + '[NO<sub>2</sub>Cl]. Both tests are passed.')
    },
    {
      id: 'r2-2h-q027', topic: 'r2-2h', level: 'ahl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.6',
      stem: P('In the upper atmosphere, chlorine atoms take part in this two-step mechanism:') +
        '<ul><li>Step 1: ' + C('Cl + O3 -> ClO + O2') + '</li><li>Step 2: ' + C('ClO + O -> Cl + O2') + '</li></ul>' +
        P('Which row is correct?'),
      options: [
        'Catalyst: ' + C('ClO') + '. Intermediate: ' + C('Cl'),
        'Catalyst: ' + C('O2') + '. Intermediate: ' + C('ClO'),
        'Catalyst: ' + C('Cl') + '. Intermediate: ' + C('ClO'),
        'Catalyst: ' + C('Cl') + '. Intermediate: ' + C('O2')
      ],
      answer: 2,
      misconception: {
        0: 'Swapped. ClO is made first and then used: an intermediate. Cl is used first and then made again: a catalyst.',
        1: 'O<sub>2</sub> is formed in both steps and never used. It is a product of the overall reaction O<sub>3</sub> + O → 2O<sub>2</sub>.',
        3: 'O<sub>2</sub> is a product, not an intermediate: it is not used up in a later step.'
      },
      hints: ['Add the steps to get the overall equation first. Then look for what cancels.', 'Which cancelling species is used before it is made, and which is made before it is used?'],
      solution: P('Overall: ' + C('O3 + O -> 2O2') + '. Cl is used in step 1 and regenerated in step 2: catalyst. ClO is formed in step 1 and used in step 2: intermediate.')
    },
    {
      id: 'r2-2h-q028', topic: 'r2-2h', level: 'ahl', tier: 'exam', type: 'short', marks: 3,
      syllabus: 'Reactivity 2.2.6',
      stem: P('For ' + C('2NO + O2 -> 2NO2') + ', the experimental rate equation is ' + RATE + '[NO]<sup>2</sup>[' + C('O2') + ']. A proposed mechanism is:') +
        '<ul><li>Step 1 (fast): ' + C('NO + NO -> N2O2') + '</li><li>Step 2 (slow): ' + C('N2O2 + O2 -> 2NO2') + '</li></ul>' +
        P('Evaluate whether this mechanism is consistent with the data.'),
      answer: P('The steps add up to 2NO + O<sub>2</sub> → 2NO<sub>2</sub> (N<sub>2</sub>O<sub>2</sub> cancels). The slow step involves N<sub>2</sub>O<sub>2</sub> and O<sub>2</sub>; N<sub>2</sub>O<sub>2</sub> is an intermediate made from two NO in the fast step before it, so the predicted rate equation is rate = k[NO]<sup>2</sup>[O<sub>2</sub>], which matches. The mechanism is consistent with the data, so it is possible, but this does not prove it is correct.'),
      markscheme: [
        'Steps add up to the overall equation (N₂O₂ cancels / is an intermediate).',
        'Slow step involves N₂O₂ and O₂, and N₂O₂ comes from 2NO, so predicted rate = k[NO]²[O₂], matching the experimental rate equation.',
        'Conclusion: consistent / a possible mechanism (but not proved; another mechanism might also fit).'
      ],
      hints: ['Check the two tests: stoichiometry, then kinetics.', 'The slow step contains an intermediate. Replace it with the species that formed it.'],
      solution: P('Stoichiometry: NO + NO + N<sub>2</sub>O<sub>2</sub> + O<sub>2</sub> → N<sub>2</sub>O<sub>2</sub> + 2NO<sub>2</sub>, which simplifies to the overall equation.') +
        P('Kinetics: the RDS has N<sub>2</sub>O<sub>2</sub> + O<sub>2</sub>. N<sub>2</sub>O<sub>2</sub> comes from 2NO, so the rate depends on [NO]<sup>2</sup>[O<sub>2</sub>]. This matches the data.') +
        '<p data-i18n="both">Exam tip: “consistent with” or “supports” earns the mark; “proves” does not.</p>'
    },
    {
      id: 'r2-2h-q029', topic: 'r2-2h', level: 'ahl', tier: 'challenge', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.6',
      stem: P('The reaction A + 2B → AB<sub>2</sub> has this mechanism:') +
        '<ul><li>Step 1 (fast): A + B → AB</li><li>Step 2 (slow): AB + B → AB<sub>2</sub></li></ul>' +
        P('What rate equation does this mechanism predict?'),
      options: [RATE + '[AB][B]', RATE + '[A][B]', RATE + '[A][B]<sup>2</sup>', RATE + '[A]<sup>2</sup>[B]'],
      answer: 2,
      misconception: {
        0: 'AB is an intermediate. An intermediate cannot appear in the final rate equation: replace it with A and B, which formed it.',
        1: 'This is the rate equation of step 1. Step 1 is fast, so it is not rate-determining on its own.',
        3: 'Count again: step 1 uses one A and one B, and step 2 uses one more B. That is one A and two B.'
      },
      hints: ['The rate equation includes the reactants in the slow step and in any step before it.', 'Replace the intermediate AB by the species that formed it.'],
      solution: P('The slow step needs AB and B. AB comes from A + B in the fast first step. In total, one A and two B are involved up to and including the slow step, so ' + RATE + '[A][B]<sup>2</sup>.')
    },
    {
      id: 'r2-2h-q030', topic: 'r2-2h', level: 'ahl', tier: 'challenge', type: 'multi', marks: 1,
      syllabus: 'Reactivity 2.2.6',
      stem: P('The reaction 2P + Q → P<sub>2</sub>Q has the experimental rate equation ' + RATE + '[P]<sup>2</sup>. Which proposed mechanisms are consistent with this? Select <strong>all</strong> that apply.'),
      options: [
        'Step 1 (slow): P + P → P<sub>2</sub>. Step 2 (fast): P<sub>2</sub> + Q → P<sub>2</sub>Q.',
        'Step 1 (slow): P + Q → PQ. Step 2 (fast): PQ + P → P<sub>2</sub>Q.',
        'Step 1 (fast): P + P → P<sub>2</sub>. Step 2 (slow): P<sub>2</sub> + Q → P<sub>2</sub>Q.',
        'Step 1 (slow): 2P + Q → P<sub>2</sub>Q.',
        'Step 1 (fast): P + P → P<sub>2</sub>. Step 2 (slow): P<sub>2</sub> → P<sub>2</sub>*. Step 3 (fast): P<sub>2</sub>* + Q → P<sub>2</sub>Q.'
      ],
      answer: [0, 4],
      misconception: {
        1: 'The slow step contains Q, so this predicts rate = k[P][Q].',
        2: 'Q is in the slow step, so it would appear in the rate equation: rate = k[P]<sup>2</sup>[Q].',
        3: 'One termolecular step would give rate = k[P]<sup>2</sup>[Q].'
      },
      hints: ['Q must react only after the slow step.', 'Two P particles must be involved in or before the slow step.'],
      solution: P('The mechanism with slow P + P: Q reacts later, so rate = ' + k + '[P]<sup>2</sup>. The three-step mechanism: the slow step uses P<sub>2</sub>, which came from 2P in a fast step before it, and Q reacts only after it: rate = ' + k + '[P]<sup>2</sup>. Both also add up to the overall equation. The other three put Q in or before the slow step.')
    },

    /* ====================================================================
       Reactivity 2.2.7 — energy profiles of multistep reactions
       ==================================================================== */
    {
      id: 'r2-2h-q031', topic: 'r2-2h', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.7',
      stem: P('On the energy profile of a multistep reaction, where are the intermediates?'),
      options: ['In the troughs between the peaks', 'At the peaks', 'At the level of the reactants', 'At the level of the products'],
      answer: 0,
      misconception: {
        1: 'The peaks are transition states: unstable arrangements with bonds partly broken and partly made.',
        2: 'The reactants are on the left. An intermediate forms only after the first step.',
        3: 'The products are on the right, after the last step.'
      },
      hints: ['An intermediate is a real species that exists for a short time between two steps.'],
      solution: P('Each intermediate sits in a <strong>trough</strong>, between the transition state of the step that makes it and the transition state of the step that uses it.')
    },
    {
      id: 'r2-2h-q032', topic: 'r2-2h', level: 'ahl', tier: 'foundation', type: 'order', marks: 1,
      syllabus: 'Reactivity 2.2.7',
      stem: P('A reaction happens in two steps. Put these points on its energy profile in order along the reaction coordinate, from left to right.'),
      options: ['Reactants', 'First transition state', 'Intermediate', 'Second transition state', 'Products'],
      hints: ['Each step goes up to a transition state and down again.', 'The intermediate is between the two steps.'],
      solution: P('Reactants → first transition state (peak) → intermediate (trough) → second transition state (peak) → products.')
    },
    {
      id: 'r2-2h-q033', topic: 'r2-2h', level: 'ahl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 2.2.7',
      stem: P('The energy profile of a two-step reaction has these levels, relative to the reactants at 0 ' + U('kJ mol-1') + ': first peak +50, trough +20, second peak +75, products −30.') +
        P('Deduce the activation energy of the rate-determining step, in ' + U('kJ mol-1') + '.'),
      answer: 55, tolerance: 0.5, unit: 'kJ mol-1',
      hints: ['Measure each barrier from the level where that step starts.', 'Step 2 starts at the trough, not at the reactants.'],
      solution: M('E<sub>a</sub>(1) = 50 − 0 = 50 kJ mol<sup>−1</sup>') + M('E<sub>a</sub>(2) = 75 − 20 = 55 kJ mol<sup>−1</sup>') +
        P('Step 2 has the larger barrier, so it is rate-determining: E<sub>a</sub> = <b>55 kJ mol<sup>−1</sup></b>. The answer 75 measures step 2 from the reactants, which is a common slip.')
    },
    {
      id: 'r2-2h-q034', topic: 'r2-2h', level: 'ahl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.7',
      stem: P('An energy profile has three peaks between the reactants and the products. Which statement is correct?'),
      options: [
        'The reaction has three steps and three intermediates.',
        'The reaction has two steps and three transition states.',
        'The reaction has three intermediates and two transition states.',
        'The reaction has three steps and two intermediates.'
      ],
      answer: 3,
      misconception: {
        0: 'Intermediates are in the troughs between peaks. Three peaks have only two troughs between them.',
        1: 'Each peak is the transition state of one step, so three peaks means three steps.',
        2: 'Swapped. The peaks are the transition states (three), and the troughs between them are intermediates (two).'
      },
      hints: ['One step = one hump = one transition state.'],
      solution: P('Three peaks → three transition states → three elementary steps. There are two troughs between three peaks, so two intermediates.')
    },
    {
      id: 'r2-2h-q035', topic: 'r2-2h', level: 'ahl', tier: 'challenge', type: 'short', marks: 3,
      syllabus: 'Reactivity 2.2.7',
      stem: P('A reaction happens in two steps. Step 1 is slow and step 2 is fast. The overall reaction is exothermic.') +
        P('Describe the energy profile you would sketch for this reaction. Include what you would label.'),
      answer: P('Axes: potential energy (or enthalpy) against reaction coordinate. Two humps. The first hump (step 1) is the larger barrier and reaches the higher peak; it is followed by a trough (the intermediate) and a smaller second hump (step 2). The products end below the reactants. Label: the two transition states at the peaks, the intermediate in the trough, E<sub>a</sub> of the rate-determining step from the reactants to the first peak, and ΔH from reactants down to products.'),
      markscheme: [
        'Two humps with a trough between them, the trough labelled intermediate and the peaks labelled transition states.',
        'First barrier larger than the second (step 1 is slow / rate-determining), with Ea for step 1 shown from the reactant level to the first peak.',
        'Products below reactants, with ΔH (negative) shown from reactants to products; axes labelled.'
      ],
      hints: ['Each step has its own hump. Which hump must be bigger?', 'Exothermic: where are the products compared with the reactants?'],
      solution: P('Slow step = large barrier, fast step = small barrier, so the first hump is the larger one. The intermediate is the trough between the humps. Exothermic means the products finish lower than the reactants, and ΔH is drawn from the reactant level to the product level.')
    },

    /* ====================================================================
       Reactivity 2.2.8 — molecularity
       ==================================================================== */
    {
      id: 'r2-2h-q036', topic: 'r2-2h', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.8',
      stem: P('What is the molecularity of the elementary step ' + C('NO2 + NO2 -> NO3 + NO') + '?'),
      options: ['unimolecular', 'bimolecular', 'termolecular', 'It cannot be known without experiments.'],
      answer: 1,
      misconception: {
        0: 'Unimolecular means one reacting particle. Here two NO<sub>2</sub> molecules collide.',
        2: 'Count the reacting particles only, on the left-hand side: there are two.',
        3: 'Molecularity is read from the equation of an elementary step. It is the order of the overall reaction that needs experiments.'
      },
      hints: ['Count the particles on the left of the arrow.'],
      solution: P('Two particles collide in this step, so it is <strong>bimolecular</strong>.')
    },
    {
      id: 'r2-2h-q037', topic: 'r2-2h', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.8',
      stem: P('Why are termolecular steps rare in reaction mechanisms?'),
      options: [
        'Three particles cannot all have energy greater than E<sub>a</sub>.',
        'Termolecular steps are always endothermic.',
        'The rate equation of a termolecular step would be third order, which is not allowed.',
        'A collision of three particles at the same moment, with enough energy and the right orientation, is very unlikely.'
      ],
      answer: 3,
      misconception: {
        0: 'The energy is shared in the collision. The problem is getting three particles to meet at once in the right way.',
        1: 'The number of particles does not decide whether a step is exothermic or endothermic.',
        2: 'A third-order overall rate equation is possible, for example rate = k[NO]<sup>2</sup>[O<sub>2</sub>].'
      },
      hints: ['Think about the chance of three particles arriving at the same point at the same instant.'],
      solution: P('Three particles must collide simultaneously, with enough energy and with the correct orientation. That is far less likely than a collision between two particles, so termolecular steps are rare.')
    },
    {
      id: 'r2-2h-q038', topic: 'r2-2h', level: 'ahl', tier: 'exam', type: 'multi', marks: 1,
      syllabus: 'Reactivity 2.2.8',
      stem: P('Which statements about molecularity and order are correct? Select <strong>all</strong> that apply.'),
      options: [
        'Molecularity describes one elementary step; order describes the experimental rate equation.',
        'For an elementary step, the rate equation can be written from the equation of that step.',
        'The overall order of a reaction is always equal to the molecularity of its first step.',
        'Molecularity can be 0.',
        'A unimolecular step involves a single particle breaking apart or rearranging.'
      ],
      answer: [0, 1, 4],
      misconception: {
        2: 'Not if a later step is rate-determining, or if fast steps come before the slow step.',
        3: 'At least one particle must take part in a step, so molecularity is 1, 2 or 3. An order, on the other hand, can be 0.'
      },
      hints: ['An order comes from measurement; a molecularity comes from a proposed step.'],
      solution: P('Molecularity counts the particles in one elementary step (1, 2 or 3) and only for that step can you write the rate equation from its equation. Order is found by experiment for the whole reaction; it equals the molecularity of the first step only when that step is rate-determining.')
    },
    {
      id: 'r2-2h-q039', topic: 'r2-2h', level: 'ahl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.8',
      stem: P('Assume that ' + C('2NO + Cl2 -> 2NOCl') + ' happens in a single elementary step. Which row is correct for this step?'),
      options: [
        'bimolecular; rate = ' + k + '[NO][' + C('Cl2') + ']',
        'termolecular; rate = ' + k + '[NO]<sup>2</sup>[' + C('Cl2') + ']',
        'termolecular; rate = ' + k + '[NO][' + C('Cl2') + ']',
        'unimolecular; rate = ' + k + '[NOCl]<sup>2</sup>'
      ],
      answer: 1,
      misconception: {
        0: 'There are three reacting particles: two NO and one Cl<sub>2</sub>.',
        2: 'For an elementary step, the coefficients do give the orders: two NO molecules collide, so [NO] is squared.',
        3: 'Molecularity counts the reacting particles on the left, and products never appear in the rate equation.'
      },
      hints: ['Count the reacting particles.', 'For one elementary step only, coefficients become orders.'],
      solution: P('Three particles collide: termolecular. Because this is an elementary step, its rate equation follows from it: rate = ' + k + '[NO]<sup>2</sup>[Cl<sub>2</sub>].')
    },

    /* ====================================================================
       Reactivity 2.2.12 — the Arrhenius equation
       ==================================================================== */
    {
      id: 'r2-2h-q040', topic: 'r2-2h', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.12',
      stem: P('The temperature of a reaction mixture is raised. What happens to the rate constant, ' + k + ', and the activation energy, E<sub>a</sub>?'),
      options: [
        k + ' increases; E<sub>a</sub> stays the same',
        k + ' increases; E<sub>a</sub> decreases',
        k + ' stays the same; E<sub>a</sub> stays the same',
        k + ' stays the same; E<sub>a</sub> decreases'
      ],
      answer: 0,
      misconception: {
        1: 'Temperature does not change E<sub>a</sub>. It changes the fraction of particles with energy ≥ E<sub>a</sub>. Lowering E<sub>a</sub> is what a catalyst does.',
        2: 'The rate constant is temperature dependent: that is what the Arrhenius equation describes.',
        3: 'Both parts are wrong: k rises with temperature and E<sub>a</sub> is unchanged.'
      },
      hints: ['In k = Ae<sup>−Ea/RT</sup>, which quantity are you changing?'],
      solution: P('Raising T makes −E<sub>a</sub>/RT less negative, so e<sup>−Ea/RT</sup> and ' + k + ' increase. E<sub>a</sub> is a property of the pathway and does not change.')
    },
    {
      id: 'r2-2h-q041', topic: 'r2-2h', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.12',
      stem: P('A graph of ln ' + k + ' (y-axis) against 1/<i>T</i> (x-axis) is a straight line. What is its gradient equal to?'),
      options: ['E<sub>a</sub>/<i>R</i>', '−E<sub>a</sub>/<i>R</i>', 'ln <i>A</i>', '−E<sub>a</sub>/<i>RT</i>'],
      answer: 1,
      misconception: {
        0: 'The sign matters: ln k falls as 1/T rises, so the gradient is negative.',
        2: 'ln A is the intercept on the y-axis, not the gradient.',
        3: 'T is part of the x variable (1/T). The gradient is a constant and contains no T.'
      },
      hints: ['Compare ln k = −(E<sub>a</sub>/R)(1/T) + ln A with y = mx + c.'],
      solution: P('ln ' + k + ' = −(E<sub>a</sub>/R) × (1/T) + ln A has the form y = mx + c, so the gradient m = <strong>−E<sub>a</sub>/R</strong> and the intercept c = ln A.')
    },
    {
      id: 'r2-2h-q042', topic: 'r2-2h', level: 'ahl', tier: 'foundation', type: 'numeric', marks: 1,
      syllabus: 'Reactivity 2.2.12',
      stem: P('To plot an Arrhenius graph, a student needs 1/<i>T</i> for a reaction at 35.0 °C. Calculate 1/<i>T</i>, in ' + U('K-1') + '.'),
      answer: 3.2452e-3, tolerance: '0.3%', sigfigs: [3, 4], unit: 'K-1',
      hints: ['Convert to kelvin first: add 273.15.'],
      solution: M('<i>T</i> = 35.0 + 273.15 = 308.15 K') + M('1/<i>T</i> = 1 ÷ 308.15 = <b>' + E('3.245', -3) + ' K<sup>−1</sup></b>') +
        P('Using 1/35.0 = 0.0286 is the classic mistake: the Arrhenius equation needs absolute temperature.')
    },
    {
      id: 'r2-2h-q043', topic: 'r2-2h', level: 'ahl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 2.2.12',
      stem: P('The best-fit line on a graph of ln ' + k + ' against 1/<i>T</i> has a gradient of −6.20 × 10<sup>3</sup> K. Calculate the activation energy, in ' + U('kJ mol-1') + '. Use R = 8.31 ' + U('J K-1 mol-1') + '.'),
      answer: 51.522, tolerance: '1%', sigfigs: 3, unit: 'kJ mol-1',
      hints: ['gradient = −E<sub>a</sub>/R, so E<sub>a</sub> = −gradient × R.', 'R is in joules, so divide by 1000 for kJ.'],
      solution: M('E<sub>a</sub> = −(−6.20 × 10<sup>3</sup> K) × 8.31 J K<sup>−1</sup> mol<sup>−1</sup> = 51 522 J mol<sup>−1</sup>') + M('E<sub>a</sub> = <b>51.5 kJ mol<sup>−1</sup></b>')
    },
    {
      id: 'r2-2h-q044', topic: 'r2-2h', level: 'ahl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.12',
      stem: P('The gradient of an Arrhenius plot (ln ' + k + ' against 1/<i>T</i>) is −4.00 × 10<sup>3</sup> K. What is the activation energy?'),
      options: ['33.2 ' + U('kJ mol-1'), '−33.2 ' + U('kJ mol-1'), '0.481 ' + U('kJ mol-1'), '33 200 ' + U('kJ mol-1')],
      answer: 0,
      misconception: {
        1: 'The minus sign in gradient = −E<sub>a</sub>/R cancels the negative gradient. An activation energy is always positive.',
        2: 'You divided by R instead of multiplying: E<sub>a</sub> = −gradient × R.',
        3: '−gradient × R = 33 200 <em>J</em> mol<sup>−1</sup>, because R is in J K<sup>−1</sup> mol<sup>−1</sup>. In kJ it is 33.2.'
      },
      hints: ['E<sub>a</sub> = −gradient × R.', 'Check the unit of R.'],
      solution: M('E<sub>a</sub> = 4.00 × 10<sup>3</sup> × 8.31 = 33 240 J mol<sup>−1</sup> = <b>33.2 kJ mol<sup>−1</sup></b>')
    },
    {
      id: 'r2-2h-q045', topic: 'r2-2h', level: 'ahl', tier: 'exam', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 2.2.12',
      stem: P('The rate constant of a first-order reaction is ' + E('2.15', -4) + ' ' + U('s-1') + ' at 20.0 °C and ' + E('1.38', -3) + ' ' + U('s-1') + ' at 40.0 °C.') +
        P('Calculate the activation energy, in ' + U('kJ mol-1') + '.'),
      answer: 70.92, tolerance: '1.5%', sigfigs: [2, 3], unit: 'kJ mol-1',
      hints: ['Convert to kelvin: 293.15 K and 313.15 K.', 'ln(k<sub>2</sub>/k<sub>1</sub>) = (E<sub>a</sub>/R)(1/T<sub>1</sub> − 1/T<sub>2</sub>). Rearrange for E<sub>a</sub>.'],
      solution: M('ln(1.38 × 10<sup>−3</sup> ÷ 2.15 × 10<sup>−4</sup>) = ln 6.419 = 1.8592') +
        M('1/293.15 − 1/313.15 = 2.1787 × 10<sup>−4</sup> K<sup>−1</sup>') +
        M('E<sub>a</sub> = 8.31 × 1.8592 ÷ 2.1787 × 10<sup>−4</sup> = 70 915 J mol<sup>−1</sup>') +
        M('E<sub>a</sub> = <b>70.9 kJ mol<sup>−1</sup></b>')
    },
    {
      id: 'r2-2h-q046', topic: 'r2-2h', level: 'ahl', tier: 'exam', type: 'short', marks: 3,
      syllabus: 'Reactivity 2.2.12',
      stem: P('Outline how you would use measured rate constants at several temperatures to determine the activation energy of a reaction graphically.'),
      answer: P('Convert each temperature to kelvin and calculate 1/T and ln k for each one. Plot ln k (y-axis) against 1/T (x-axis) and draw the straight line of best fit. Find the gradient of the line using two points on it that are far apart. The gradient equals −E<sub>a</sub>/R, so E<sub>a</sub> = −gradient × 8.31 J K<sup>−1</sup> mol<sup>−1</sup> (then divide by 1000 for kJ mol<sup>−1</sup>).'),
      markscheme: [
        'Calculate 1/T (T in K) and ln k for each temperature.',
        'Plot ln k against 1/T and draw a straight line of best fit; find its gradient.',
        'Ea = −gradient × R (R = 8.31 J K⁻¹ mol⁻¹), giving Ea in J mol⁻¹.'
      ],
      hints: ['Use the linear form of the Arrhenius equation from the data booklet.', 'What do the gradient and the axes represent?'],
      solution: P('This is the y = mx + c form of ln k = −(E<sub>a</sub>/R)(1/T) + ln A. A straight best-fit line averages out random errors in individual points, which is why the gradient is taken from the line, not from two data points.')
    },
    {
      id: 'r2-2h-q047', topic: 'r2-2h', level: 'ahl', tier: 'challenge', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 2.2.12',
      stem: P('A reaction has E<sub>a</sub> = 65.0 ' + U('kJ mol-1') + ' and ' + k + ' = ' + E('3.00', -3) + ' ' + U('s-1') + ' at 300 K. Calculate ' + k + ' at 320 K, in ' + U('s-1') + '.'),
      answer: 0.015305, tolerance: '2%', sigfigs: [2, 3], unit: 's-1',
      hints: ['ln(k<sub>2</sub>/k<sub>1</sub>) = (E<sub>a</sub>/R)(1/T<sub>1</sub> − 1/T<sub>2</sub>). Use E<sub>a</sub> in J mol<sup>−1</sup>.', 'Find k<sub>2</sub>/k<sub>1</sub> = e<sup>(that number)</sup>, then multiply by k<sub>1</sub>.'],
      solution: M('(E<sub>a</sub>/R)(1/T<sub>1</sub> − 1/T<sub>2</sub>) = (65 000 ÷ 8.31) × (1/300 − 1/320) = 1.6296') +
        M('<i>k</i><sub>2</sub>/<i>k</i><sub>1</sub> = e<sup>1.6296</sup> = 5.102') +
        M('<i>k</i><sub>2</sub> = 5.102 × 3.00 × 10<sup>−3</sup> = <b>0.0153 s<sup>−1</sup></b>') +
        P('A 20 K rise makes this reaction about five times faster.')
    },
    {
      id: 'r2-2h-q048', topic: 'r2-2h', level: 'ahl', tier: 'challenge', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 2.2.12',
      stem: P('A reaction has E<sub>a</sub> = 52.0 ' + U('kJ mol-1') + '. At 298 K its rate constant is ' + k + '<sub>1</sub>. Calculate the temperature, in K, at which the rate constant is 2' + k + '<sub>1</sub>.'),
      answer: 308.17, tolerance: '0.3%', sigfigs: [3, 4], unit: 'K',
      hints: ['ln(k<sub>2</sub>/k<sub>1</sub>) = ln 2 = (E<sub>a</sub>/R)(1/T<sub>1</sub> − 1/T<sub>2</sub>).', 'Rearrange: 1/T<sub>2</sub> = 1/T<sub>1</sub> − R ln 2 / E<sub>a</sub>.'],
      solution: M('R ln 2 / E<sub>a</sub> = 8.31 × 0.6931 ÷ 52 000 = 1.1077 × 10<sup>−4</sup> K<sup>−1</sup>') +
        M('1/<i>T</i><sub>2</sub> = 1/298 − 1.1077 × 10<sup>−4</sup> = 3.2449 × 10<sup>−3</sup> K<sup>−1</sup>') +
        M('<i>T</i><sub>2</sub> = <b>308 K</b>') +
        P('This is the origin of the rough rule that a 10 K rise doubles the rate: it works only for E<sub>a</sub> near 50 kJ mol<sup>−1</sup> at room temperature.')
    },

    /* ====================================================================
       Reactivity 2.2.13 — the Arrhenius factor
       ==================================================================== */
    {
      id: 'r2-2h-q049', topic: 'r2-2h', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 2.2.13',
      stem: P('What does the Arrhenius factor, <i>A</i>, in ' + k + ' = <i>A</i>e<sup>−Ea/RT</sup> take into account?'),
      options: [
        'The fraction of collisions with energy equal to or greater than E<sub>a</sub>',
        'The concentrations of the reactants',
        'The enthalpy change of the reaction',
        'The frequency of collisions with the proper orientation'
      ],
      answer: 3,
      misconception: {
        0: 'That is the job of the exponential term e<sup>−Ea/RT</sup>.',
        1: 'Concentrations appear in the rate equation, not in k.',
        2: 'ΔH does not appear in the Arrhenius equation. Rate depends on E<sub>a</sub>, not on ΔH.'
      },
      hints: ['Collision theory needs two things: enough energy and the right orientation. Which part of the equation handles each?'],
      solution: P('<i>A</i> takes into account the <strong>frequency of collisions with the proper orientation</strong>. The term e<sup>−Ea/RT</sup> takes into account the energy.')
    },
    {
      id: 'r2-2h-q050', topic: 'r2-2h', level: 'ahl', tier: 'exam', type: 'numeric', marks: 1,
      syllabus: 'Reactivity 2.2.13',
      stem: P('For a first-order reaction, the best-fit line of ln (' + k + ' / ' + U('s-1') + ') against 1/<i>T</i> has an intercept on the y-axis of 25.4. Calculate the Arrhenius factor, <i>A</i>, in ' + U('s-1') + '.'),
      answer: 1.0742e11, tolerance: '2%', sigfigs: [2, 3], unit: 's-1',
      hints: ['The intercept is ln A.', 'A = e<sup>intercept</sup>.'],
      solution: M('<i>A</i> = e<sup>25.4</sup> = <b>' + E('1.07', 11) + ' s<sup>−1</sup></b>') + P('A has the same units as k.')
    },
    {
      id: 'r2-2h-q051', topic: 'r2-2h', level: 'ahl', tier: 'exam', type: 'multi', marks: 1,
      syllabus: 'Reactivity 2.2.13',
      stem: P('A catalyst is added to a reaction at constant temperature. Which statements are correct? Select <strong>all</strong> that apply.'),
      options: [
        'The reaction follows a pathway with a lower E<sub>a</sub>.',
        'The rate constant, ' + k + ', increases.',
        'The temperature at which ' + k + ' is measured increases.',
        'The Arrhenius plot of the catalysed reaction has a less steep (less negative) gradient.',
        'The overall equation of the reaction changes.'
      ],
      answer: [0, 1, 3],
      misconception: {
        2: 'A catalyst does not heat the mixture. It changes the pathway.',
        4: 'The catalyst is regenerated, so the overall equation is the same.'
      },
      hints: ['Gradient = −E<sub>a</sub>/R. What happens to it when E<sub>a</sub> is smaller?'],
      solution: P('An alternative pathway with lower E<sub>a</sub> makes e<sup>−Ea/RT</sup>, and so ' + k + ', larger. A smaller E<sub>a</sub> gives a gradient −E<sub>a</sub>/R closer to zero. The overall equation does not change.')
    },
    {
      id: 'r2-2h-q052', topic: 'r2-2h', level: 'ahl', tier: 'challenge', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 2.2.13',
      stem: P('A first-order reaction has ' + k + ' = ' + E('5.0', -5) + ' ' + U('s-1') + ' at 300 K and ' + k + ' = ' + E('8.0', -4) + ' ' + U('s-1') + ' at 340 K.') +
        P('Determine the Arrhenius factor, <i>A</i>, in ' + U('s-1') + '.'),
      answer: 8.590e5, tolerance: '4%', sigfigs: [2, 3], unit: 's-1',
      hints: ['First find E<sub>a</sub> from the two rate constants.', 'Then use ln A = ln k<sub>1</sub> + E<sub>a</sub>/(RT<sub>1</sub>).'],
      solution: M('ln(8.0 × 10<sup>−4</sup> ÷ 5.0 × 10<sup>−5</sup>) = ln 16 = 2.7726') +
        M('1/300 − 1/340 = 3.9216 × 10<sup>−4</sup> K<sup>−1</sup>') +
        M('E<sub>a</sub> = 8.31 × 2.7726 ÷ 3.9216 × 10<sup>−4</sup> = 58 753 J mol<sup>−1</sup>') +
        M('ln <i>A</i> = ln(5.0 × 10<sup>−5</sup>) + 58 753 ÷ (8.31 × 300) = −9.9035 + 23.5670 = 13.6635') +
        M('<i>A</i> = e<sup>13.6635</sup> = <b>' + E('8.6', 5) + ' s<sup>−1</sup></b>') +
        P('Keep all the digits of E<sub>a</sub> until the end. A small rounding in ln A becomes a large error in A.')
    }
  ]);
})();
