/* ==========================================================================
   Question bank: Lab 16 — Voltaic cells and electrolysis (Reactivity 3.2)
   14 original Paper 1B style questions. Q1–Q9 are SL (Reactivity 3.2.3, 3.2.5, 3.2.6);
   Q10–Q14 are Additional HL (Reactivity 3.2.12, 3.2.13, 3.2.15, 3.2.16). Schema: docs/AUTHORING.md §4.
   Textbook standard potentials used (V): Zn2+/Zn −0.76, Cu2+/Cu +0.34, Ag+/Ag +0.80,
   Mg2+/Mg −2.37, Fe2+/Fe −0.45.
   Numbers checked in the scratchpad: 0.01 / 0.74 × 100 = 1.351 %; 0.80 − (−2.37) = 3.17 V;
   (1.10 − 1.06) / 1.10 × 100 = 3.64 %; 0.02 / 0.15 × 100 = 13.3 %.
   ========================================================================== */
(function () {
  'use strict';
  function M(line) { return '<div class="worked__math">' + line + '</div>'; }
  function c(s) { return '<span class="chem">' + s + '</span>'; }
  var E0 = 'E<sup>⦵</sup>', EC = 'E<sup>⦵</sup><sub>cell</sub>';
  function TABLE(caption, head, rows) {
    var h = '<div class="table-scroll"><table class="data"><caption>' + caption + '</caption><thead><tr>';
    head.forEach(function (x, i) { h += '<th scope="col"' + (i ? ' class="num"' : '') + '>' + x + '</th>'; });
    h += '</tr></thead><tbody>';
    rows.forEach(function (r) { h += '<tr>' + r.map(function (x, i) { return '<td' + (i ? ' class="num"' : '') + '>' + x + '</td>'; }).join('') + '</tr>'; });
    return h + '</tbody></table></div>';
  }
  var ID = 'lab-electrochem';

  S1.questions.register(ID, [
    {
      id: ID + '-q001', topic: ID, level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.2.6',
      stem: '<p>In a voltaic cell, a salt bridge joins the two half-cells. What is its main function?</p>',
      options: [
        'It lets electrons travel from one half-cell to the other.',
        'It lets ions move between the half-cells, so that charge does not build up and the circuit is complete.',
        'It supplies the electrons that flow round the circuit.',
        'It increases the voltage of the cell.'
      ],
      answer: 1,
      misconception: {
        0: 'Electrons move only in the metal wire. In the solutions and the salt bridge, the charge is carried by ions.',
        2: 'The electrons come from the metal that is oxidized at the anode, not from the salt bridge.',
        3: 'The salt bridge completes the circuit. The voltage is set by the two half-cells, not by the bridge.'
      },
      hints: ['What carries the charge through the solutions, and what would happen to the charge in each beaker without a bridge?'],
      solution: '<p>Electrons flow through the external wire. Ions flow through the salt bridge: anions towards the anode half-cell and cations towards the cathode half-cell. This stops positive charge building up around the anode and negative charge around the cathode, so the reaction can continue.</p>'
    },
    {
      id: ID + '-q002', topic: ID, level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.2.5, 3.2.6',
      stem: '<p>A voltaic cell is made from zinc in ' + c('Zn^2+(aq)') + ' and copper in ' + c('Cu^2+(aq)') + ', joined by a salt bridge and a wire through a voltmeter. Zinc is more reactive than copper. Which statement is correct?</p>',
      options: [
        'Copper is the anode, and it is the negative electrode.',
        'Electrons flow through the salt bridge from the copper half-cell to the zinc half-cell.',
        'Zinc is the cathode, where zinc ions are reduced.',
        'Electrons flow through the wire from the zinc electrode to the copper electrode.'
      ],
      answer: 3,
      misconception: {
        0: 'The more reactive metal, zinc, is oxidized, so zinc is the anode. Copper ions are reduced at the copper cathode.',
        1: 'Electrons never enter the salt bridge. They go through the wire, and ions move in the bridge.',
        2: 'Reduction takes place at the cathode, but it is copper(II) ions that are reduced here. Zinc metal is oxidized at the anode.'
      },
      hints: ['Oxidation happens at the anode. Which metal is oxidized?'],
      solution: '<p>Zinc is oxidized: ' + c('Zn(s) -> Zn^2+(aq) + 2e-') + ', so zinc is the anode (negative electrode). The electrons travel through the external wire to the copper, where ' + c('Cu^2+(aq) + 2e- -> Cu(s)') + ', so copper is the cathode (positive electrode).</p>'
    },
    {
      id: ID + '-q003', topic: ID, level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.2.3, 3.2.6',
      stem: '<p>A student builds two cells with 1.0 mol dm<sup>−3</sup> solutions and a salt bridge. In each, the red (+) lead of a digital voltmeter is connected to the first metal named. The voltmeter reads positive when the red lead is on the positive electrode.</p>' +
        TABLE('Voltmeter readings', ['Red lead on / black lead on', 'Reading / V'], [['Cu / Fe', '+0.78'], ['Fe / Zn', '+0.31']]) +
        '<p>Which row gives the three metals in order of decreasing reactivity?</p>',
      options: ['Zn, Fe, Cu', 'Cu, Fe, Zn', 'Fe, Zn, Cu', 'Zn, Cu, Fe'],
      answer: 0,
      misconception: {
        1: 'This is the reverse order. A positive reading means the red lead is on the positive electrode, which is the less reactive metal.',
        2: 'In the second cell iron is the positive electrode, so it is the less reactive of iron and zinc.',
        3: 'In the first cell copper is the positive electrode and iron the negative one, so iron is more reactive than copper.'
      },
      hints: ['A positive reading means the lead on the first metal is on the positive electrode (the cathode). The more reactive metal is the negative electrode (the anode).'],
      solution: '<p>Cell 1: copper is positive (cathode), so iron is the anode: Fe is more reactive than Cu. Cell 2: iron is positive (cathode), so zinc is the anode: Zn is more reactive than Fe.</p>' + M('Zn &gt; Fe &gt; Cu')
    },
    {
      id: ID + '-q004', topic: ID, level: 'sl', tier: 'exam', type: 'numeric', marks: 1,
      syllabus: 'Tool 3: uncertainties',
      stem: '<p>A digital voltmeter shows 0.74 V for an iron–copper cell. The uncertainty of the voltmeter is ±0.01 V. Calculate the percentage uncertainty of this reading.</p>',
      answer: 1.351, tolerance: '2%', sigfigs: [1, 3], unit: '%',
      hints: ['Percentage uncertainty = absolute uncertainty ÷ measured value × 100.'],
      solution: M('% uncertainty = 0.01 ÷ 0.74 × 100 = 1.35 %') + '<p>About <strong>1.4 %</strong> (or 1 % to one significant figure).</p>'
    },
    {
      id: ID + '-q005', topic: ID, level: 'sl', tier: 'exam', type: 'short', marks: 2,
      syllabus: 'Reactivity 3.2.6',
      stem: '<p>A student sets up a zinc–copper cell but forgets the salt bridge. The voltmeter reads 0.00 V. Explain this reading.</p>',
      answer: '<p>Without the salt bridge the circuit is not complete: ions cannot move between the half-cells. As soon as a few electrons move, charge builds up in each half-cell (positive around the anode, negative around the cathode), which stops any more electrons flowing, so there is no sustained current and no voltage is measured.</p>',
      markscheme: [
        'The circuit is incomplete / there is no path for ions to move between the half-cells.',
        'Charge would build up in each half-cell (excess positive ions near the anode, excess negative charge near the cathode), so the reaction cannot continue / no current flows. Accept: ions cannot flow to balance the charge.'
      ],
      hints: ['Think about the ions in each beaker once electrons have left one electrode and arrived at the other.']
    },
    {
      id: ID + '-q006', topic: ID, level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Tool 1: safety',
      stem: '<p>A student prepares voltaic cells with solutions of copper(II) sulfate and silver nitrate. Which precaution is the most appropriate?</p>',
      options: [
        'Hold the metal strips with bare hands, because the solutions are only at 1.0 mol dm<sup>−3</sup>.',
        'Heat the solutions to make the voltage steadier.',
        'Wear eye protection, avoid skin contact, and wash hands afterwards. Collect the used solutions for disposal.',
        'Pour the leftover silver nitrate solution down the sink with plenty of water.'
      ],
      answer: 2,
      misconception: {
        0: 'Copper(II) sulfate is harmful and silver nitrate stains skin and is corrosive to the eyes, even at 1.0 mol dm<sup>−3</sup>. Avoid skin contact.',
        1: 'Heating is unnecessary and adds a hazard. It would also change the voltage, because a cell voltage depends on temperature.',
        3: 'Silver compounds are toxic to aquatic life. The leftover solution is collected for disposal, not poured down the sink.'
      },
      hints: ['Think about the hazards of the solutions, and what is done with metal ions that are harmful to the environment.'],
      solution: '<p>Eye protection, avoiding skin contact, washing hands and collecting waste solutions are the sensible precautions. Heating is unnecessary, and metal-ion solutions should not go down the drain.</p>'
    },
    {
      id: ID + '-q007', topic: ID, level: 'sl', tier: 'exam', type: 'short', marks: 2,
      syllabus: 'Tool 1: variables',
      stem: '<p>A student measures the voltage of several voltaic cells, each made from two different metals, to compare the reactivity of the metals. State <strong>two</strong> variables that must be controlled, and how each is controlled.</p>',
      answer: '<p>Concentration of the metal-ion solutions: use 1.0 mol dm<sup>−3</sup> for every half-cell (made up from the same stock solutions). Temperature: do all measurements at room temperature (or in a water bath at the same temperature). Also acceptable: the same type of salt bridge (the same KNO<sub>3</sub> solution), surface area / cleaning of the electrodes, the same voltmeter.</p>',
      markscheme: [
        'Concentration of the ion solutions kept the same, for example all 1.0 mol dm<sup>−3</sup>. (Do not accept: “amount of solution” alone.)',
        'A second controlled variable with a method, for example temperature (same room temperature), the same salt bridge solution, the same voltmeter or the electrodes cleaned in the same way.'
      ],
      hints: ['The independent variable is the pair of metals. What else changes the voltage of a cell?']
    },
    {
      id: ID + '-q008', topic: ID, level: 'sl', tier: 'exam', type: 'short', marks: 2,
      syllabus: 'Tool 1: evaluation',
      stem: '<p>A student finds that the voltage readings for a magnesium–copper cell are different every time the cell is set up, and the voltmeter reading drifts for the first half minute. Suggest <strong>two</strong> changes to the method that would make the results more reliable, and say why each helps.</p>',
      answer: '<p>Clean the metal strips with emery paper before use: this removes the oxide layer, which otherwise lowers and varies the voltage. Wait for the reading to settle and repeat each measurement with fresh solutions and a fresh salt bridge, then take a mean: this reduces random errors. (Also acceptable: use the same concentration and temperature each time; use a high-resistance digital voltmeter and connect for the same time before reading.)</p>',
      markscheme: [
        'A change that removes a source of error, such as cleaning the electrodes (removing the oxide film), with a reason.',
        'A second, different change, such as repeating the readings and taking a mean (reduces random error), using fresh salt bridge and solutions, or waiting for a steady reading, with a reason. Do not accept: “be more careful” or “use more accurate equipment”.'
      ],
      hints: ['Magnesium ribbon is covered by a layer of oxide. Which kind of error does repeating and averaging reduce?']
    },
    {
      id: ID + '-q009', topic: ID, level: 'sl', tier: 'challenge', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.2.6 (extension, not required by the guide)',
      stem: '<p>A zinc–copper cell with both solutions at 1.0 mol dm<sup>−3</sup> gives 1.06 V. The copper(II) sulfate solution is then diluted to 0.010 mol dm<sup>−3</sup>, and nothing else is changed. The cell reaction is ' + c('Zn(s) + Cu^2+(aq) -> Zn^2+(aq) + Cu(s)') + '. What happens to the voltage?</p>',
      options: [
        'It increases, because there are fewer copper ions to accept electrons.',
        'It decreases, because the reaction is less strongly driven forwards when there are fewer ' + c('Cu^2+') + ' ions.',
        'It stays the same, because the metals have not changed.',
        'It becomes negative, because copper becomes the anode.'
      ],
      answer: 1,
      misconception: {
        0: 'Fewer reactant ions make the forward reaction less favourable, so the voltage falls.',
        2: 'The standard potential belongs to the metals, but the actual cell voltage also depends on the concentrations of the ions.',
        3: 'Zinc is still much more reactive than copper in dilute solution. The voltage falls a little, but zinc remains the anode.'
      },
      hints: ['Use Le Chatelier’s principle on the cell reaction: what does removing a reactant do to the position of equilibrium?'],
      solution: '<p>Lowering the concentration of a reactant (' + c('Cu^2+') + ') pushes the reaction less far towards the products, so the cell voltage is lower than 1.06 V. It is still positive, and zinc is still the anode. The quantitative relationship (the Nernst equation) is not in the IB course; only this trend is a sensible prediction.</p>'
    },
    {
      id: ID + '-q010', topic: ID, level: 'ahl', tier: 'foundation', type: 'numeric', marks: 1,
      syllabus: 'Reactivity 3.2.13',
      stem: '<p>A cell is made from magnesium in ' + c('Mg^2+(aq)') + ' and silver in ' + c('Ag+(aq)') + ' under standard conditions. Use the textbook values ' + E0 + '(' + c('Mg^2+/Mg') + ') = −2.37 V and ' + E0 + '(' + c('Ag+/Ag') + ') = +0.80 V. Calculate ' + EC + ' in V.</p>',
      answer: 3.17, tolerance: { abs: 0.005 }, unit: 'V',
      hints: [EC + ' = ' + E0 + '(cathode) − ' + E0 + '(anode). Which half-cell is the cathode?'],
      solution: M('Cathode: Ag (+0.80 V). Anode: Mg (−2.37 V).') + M(EC + ' = +0.80 − (−2.37) = <b>+3.17 V</b>') + '<p>Do not multiply the silver value by 2: ' + E0 + ' does not depend on how many moles of electrons the equation shows.</p>'
    },
    {
      id: ID + '-q011', topic: ID, level: 'ahl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.2.13, Tool 3',
      stem: '<p>A student measures a zinc–copper cell with 1.0 mol dm<sup>−3</sup> solutions at room temperature. Three readings are 1.05 V, 1.07 V and 1.06 V (voltmeter uncertainty ±0.01 V). The textbook value of ' + EC + ' is 1.10 V. Which conclusion is best?</p>',
      options: [
        'The measured value agrees with the textbook value within the uncertainty of the voltmeter.',
        'The textbook value must be wrong, because the three readings agree with each other.',
        'The difference is caused by random errors, because it is smaller than 5 %.',
        'The mean, 1.06 V, is about 3.6 % below the textbook value. This is larger than the 0.9 % uncertainty, so a systematic error is likely.'
      ],
      answer: 3,
      misconception: {
        0: 'The mean is 0.04 V below the textbook value, which is more than the ±0.01 V uncertainty of the voltmeter. It is not within the uncertainty.',
        1: 'Good agreement between repeats shows that random errors are small. It does not show that the textbook value is wrong.',
        2: 'The size of the difference alone does not tell you the type of error. Compare it with the percentage uncertainty. Repeats that agree closely suggest a systematic error.'
      },
      hints: ['Calculate the percentage difference from the textbook value and the percentage uncertainty of the mean, and compare them.'],
      solution: M('mean = (1.05 + 1.07 + 1.06) ÷ 3 = 1.06 V') + M('% difference = (1.10 − 1.06) ÷ 1.10 × 100 = 3.6 %') + M('% uncertainty = 0.01 ÷ 1.06 × 100 = 0.9 %') + '<p>The difference is bigger than the uncertainty and the readings agree with each other, so there is a systematic error: for example concentrations that are not exactly 1.0 mol dm<sup>−3</sup>, a surface film on the zinc, or a junction effect at the salt bridge.</p>'
    },
    {
      id: ID + '-q012', topic: ID, level: 'ahl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.2.15, 3.2.16',
      stem: '<p>Copper(II) sulfate solution is electrolysed using two copper electrodes. After 20 minutes, which statement describes the result?</p>',
      options: [
        'The cathode gains mass, the anode loses a similar mass, and the solution stays blue.',
        'The cathode gains mass, the anode does not change, and oxygen forms at the anode.',
        'Both electrodes lose mass, and the solution becomes paler.',
        'The cathode loses mass and the anode gains mass, because electrons flow from the cathode to the anode.'
      ],
      answer: 0,
      misconception: {
        1: 'With an inert anode (graphite) this would be right. A copper anode is itself oxidized, which needs less energy than oxidizing water.',
        2: 'Copper ions are reduced at the cathode, so the cathode gains copper. It does not lose mass.',
        3: 'Reduction (copper plating) happens at the cathode, so it gains mass. The anode is where copper is oxidized and dissolves.'
      },
      hints: ['What is reduced at the cathode? What is oxidized at a copper anode, and what does that do to the amount of ' + c('Cu^2+') + ' in the solution?'],
      solution: M('cathode: ' + c('Cu^2+(aq) + 2e- -> Cu(s)')) + M('anode: ' + c('Cu(s) -> Cu^2+(aq) + 2e-')) + '<p>Each copper atom that dissolves at the anode puts a copper(II) ion in the solution, and each copper(II) ion that is reduced at the cathode takes one out. The cathode gains about as much mass as the anode loses, and the concentration (the blue colour) stays the same. In practice the anode loses slightly more, because small pieces of copper fall off it.</p>'
    },
    {
      id: ID + '-q013', topic: ID, level: 'ahl', tier: 'exam', type: 'short', marks: 3,
      syllabus: 'Reactivity 3.2.15',
      stem: '<p>The electrolysis of copper(II) sulfate solution is repeated with a graphite anode instead of a copper anode. The cathode is still copper. Write the half-equation at each electrode, and state what happens to the colour of the solution.</p>',
      answer: '<p>Cathode: ' + c('Cu^2+(aq) + 2e- -> Cu(s)') + '. Anode: ' + c('2H2O(l) -> O2(g) + 4H^+(aq) + 4e-') + ' (oxygen is formed; the sulfate ion is not oxidized). The blue colour fades, because copper(II) ions are removed at the cathode and none are added at the anode.</p>',
      markscheme: [
        'Cathode: ' + c('Cu^2+ + 2e- -> Cu') + '. Accept: ' + c('Cu^2+(aq) + 2e- -> Cu(s)') + '.',
        'Anode: ' + c('2H2O -> O2 + 4H^+ + 4e-') + '. Accept: ' + c('4OH^- -> O2 + 2H2O + 4e-') + '. Do not accept: oxidation of sulfate.',
        'The blue colour fades / the solution becomes paler, because the concentration of ' + c('Cu^2+') + ' falls.'
      ],
      hints: ['Graphite is inert. Which species is oxidized at an inert anode in a dilute aqueous solution of a sulfate: the sulfate ion or water?']
    },
    {
      id: ID + '-q014', topic: ID, level: 'ahl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 3.2.16, Tool 3',
      stem: '<p>In an electrolysis of copper(II) sulfate with copper electrodes, the cathode is weighed on a balance with an uncertainty of ±0.01 g.</p>' +
        TABLE('Cathode mass', ['', 'Mass / g'], [['before', '6.52'], ['after', '6.67']]) +
        '<p>Calculate the percentage uncertainty of the mass gained by the cathode.</p>',
      answer: 13.33, tolerance: '3%', sigfigs: [1, 3], unit: '%',
      hints: ['The mass gained is a difference of two readings. Add the absolute uncertainties, then divide by the mass gained.'],
      solution: M('mass gained = 6.67 − 6.52 = 0.15 g') + M('absolute uncertainty = 0.01 + 0.01 = ±0.02 g') + M('% uncertainty = 0.02 ÷ 0.15 × 100 = <b>13 %</b>') + '<p>A difference between two close readings has a large percentage uncertainty. A balance reading to 0.001 g, or a longer run that deposits more copper, would reduce it.</p>'
    }
  ]);
})();
