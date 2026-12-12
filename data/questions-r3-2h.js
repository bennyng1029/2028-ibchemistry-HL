/* ==========================================================================
   Question bank: Reactivity 3.2 — Electron transfer reactions: Additional HL
   42 original questions, all level 'ahl' (understandings 3.2.12–3.2.16).
   Schema and rules: docs/AUTHORING.md.
   E⦵ values: as recorded for data booklet section 19 in docs/research/syllabus-reactivity3.md §4e.
   They are quoted in each stem that needs them. F = 9.65 × 10^4 C mol−1 (96 500), R = 8.31 J K−1 mol−1.
   Every number was recomputed in node by the writer (scratchpad r32h-check.js).
   Out of scope and not asked: Faraday's-law calculations (Q = It), the Nernst equation.
   ========================================================================== */
(function () {
  'use strict';

  function c(f) { return '<span class="chem">' + f + '</span>'; }
  function u(x) { return '<span class="unit">' + x + '</span>'; }
  function m(line) { return '<div class="worked__math">' + line + '</div>'; }
  var E0 = '<i>E</i><sup>⦵</sup>', EC = '<i>E</i><sup>⦵</sup><sub>cell</sub>', DG = 'Δ<i>G</i><sup>⦵</sup>';
  var KJ = u('kJ mol-1');
  /** A small table of E⦵ values for a stem: rows are [half-equation, value]. */
  function etab(rows) {
    return '<div class="table-scroll"><table class="data"><thead><tr><th scope="col">Half-equation</th><th scope="col" class="num">' + E0 + ' / V</th></tr></thead><tbody>' +
      rows.map(function (r) { return '<tr><td>' + c(r[0]) + '</td><td class="num">' + r[1] + '</td></tr>'; }).join('') + '</tbody></table></div>';
  }
  var H = {
    li: ['Li^+ + e- <=> Li', '−3.04'], k: ['K^+ + e- <=> K', '−2.93'], na: ['Na^+ + e- <=> Na', '−2.71'],
    mg: ['Mg^2+ + 2e- <=> Mg', '−2.37'], al: ['Al^3+ + 3e- <=> Al', '−1.66'], mn: ['Mn^2+ + 2e- <=> Mn', '−1.18'],
    h2o: ['2H2O + 2e- <=> H2 + 2OH^-', '−0.83'], zn: ['Zn^2+ + 2e- <=> Zn', '−0.76'], fe: ['Fe^2+ + 2e- <=> Fe', '−0.45'],
    ni: ['Ni^2+ + 2e- <=> Ni', '−0.26'], pb: ['Pb^2+ + 2e- <=> Pb', '−0.13'], h: ['2H^+ + 2e- <=> H2', '0.00'],
    cu: ['Cu^2+ + 2e- <=> Cu', '+0.34'], i2: ['I2 + 2e- <=> 2I^-', '+0.54'], fe3: ['Fe^3+ + e- <=> Fe^2+', '+0.77'],
    ag: ['Ag^+ + e- <=> Ag', '+0.80'], br2: ['Br2 + 2e- <=> 2Br^-', '+1.07'], o2: ['O2 + 4H^+ + 4e- <=> 2H2O', '+1.23'],
    cr: ['Cr2O7^2- + 14H^+ + 6e- <=> 2Cr^3+ + 7H2O', '+1.36'], cl2: ['Cl2 + 2e- <=> 2Cl^-', '+1.36'],
    mn7: ['MnO4^- + 8H^+ + 5e- <=> Mn^2+ + 4H2O', '+1.51'], f2: ['F2 + 2e- <=> 2F^-', '+2.87']
  };
  function T() { return etab(Array.prototype.map.call(arguments, function (k) { return H[k]; })); }

  S1.questions.register('r3-2h', [

    /* ====================================================================
       Reactivity 3.2.12 — standard electrode potentials and the SHE
       ==================================================================== */
    {
      id: 'r3-2h-q001', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1, syllabus: 'Reactivity 3.2.12',
      stem: '<p>What is the standard electrode potential of the standard hydrogen electrode?</p>',
      options: ['0.00 V, by convention', '+1.00 V, because the H<sup>+</sup> concentration is 1.00 ' + u('mol dm-3'), '+1.23 V', 'It depends on the half-cell it is connected to.'],
      answer: 0,
      misconception: {
        1: 'The 1.00 ' + u('mol dm-3') + ' is a standard condition, not a voltage. The value of the reference is chosen, not measured.',
        2: '+1.23 V is the value for the oxygen half-cell, O<sub>2</sub> / H<sub>2</sub>O. It is a different half-equation.',
        3: 'The voltmeter reading depends on the other half-cell. The value given to the hydrogen electrode itself is fixed.'
      },
      hints: ['The potential of a single half-cell cannot be measured, so one half-cell is chosen as the reference.'],
      solution: '<p>The standard hydrogen electrode is the reference half-cell. Its potential is set at 0.00 V by convention. Every other ' + E0 + ' value is measured relative to it.</p>'
    },
    {
      id: 'r3-2h-q002', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1, syllabus: 'Reactivity 3.2.12',
      stem: '<p>Which conditions are used for measuring standard electrode potentials?</p>',
      options: [
        '273 K, 100 kPa, solutions of 1.00 ' + u('mol dm-3'),
        '298 K, 100 kPa, solutions of 1.00 ' + u('mol dm-3'),
        '298 K, 100 kPa, solutions of 0.100 ' + u('mol dm-3'),
        '298 K, any pressure, any concentration'
      ],
      answer: 1,
      misconception: {
        0: '273 K is the temperature used for STP in gas calculations. Standard thermodynamic conditions use 298 K.',
        2: 'Standard concentration is 1.00 ' + u('mol dm-3') + ' for every ion in solution.',
        3: 'Electrode potentials change with concentration and gas pressure, so these must be fixed for the values to be comparable.'
      },
      hints: ['They are the same standard conditions as for ΔH<sup>⦵</sup> and Δ<i>G</i><sup>⦵</sup>, plus a fixed concentration.'],
      solution: '<p>Standard conditions: 298 K, 100 kPa (for any gas, such as H<sub>2</sub>) and 1.00 ' + u('mol dm-3') + ' for the ions in solution.</p>'
    },
    {
      id: 'r3-2h-q003', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1, syllabus: 'Reactivity 3.2.12',
      stem: '<p>Use these data booklet values.</p>' + T('zn', 'cu', 'ag', 'br2') + '<p>Which species is the strongest oxidizing agent?</p>',
      options: [c('Zn^2+'), c('Cu^2+'), c('Ag'), c('Br2')],
      answer: 3,
      misconception: {
        0: c('Zn^2+') + ' has the most negative value, so it is the <em>weakest</em> oxidizing agent here. A negative ' + E0 + ' means the oxidized form is hard to reduce.',
        1: c('Cu^2+') + ' is an oxidizing agent, but its ' + E0 + ' is less positive than that of bromine.',
        2: c('Ag') + ' is on the right-hand side of its half-equation. It is a reducing agent, not an oxidizing agent.'
      },
      hints: ['Oxidizing agents are on the left of the half-equations.', 'The more positive ' + E0 + ', the more readily the left-hand species is reduced.'],
      solution: '<p>Oxidizing agents are on the left. The most positive ' + E0 + ' is +1.07 V, so ' + c('Br2') + ' is the most easily reduced: it is the strongest oxidizing agent.</p>'
    },
    {
      id: 'r3-2h-q004', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1, syllabus: 'Reactivity 3.2.12',
      stem: '<p>Use these data booklet values.</p>' + T('mg', 'fe', 'ag') + '<p>Which species is the strongest reducing agent?</p>',
      options: [c('Mg^2+'), c('Mg'), c('Ag'), c('Ag^+')],
      answer: 1,
      misconception: {
        0: c('Mg^2+') + ' is on the left of its half-equation. It can only gain electrons, so it is an (extremely weak) oxidizing agent.',
        2: 'Silver is the reduced form with the most positive ' + E0 + ', so it is the weakest reducing agent of the three metals.',
        3: c('Ag^+') + ' is the strongest oxidizing agent here, not a reducing agent.'
      },
      hints: ['Reducing agents are on the right of the half-equations.', 'The more negative ' + E0 + ', the more readily the right-hand species gives away electrons.'],
      solution: '<p>Reducing agents are on the right. The most negative ' + E0 + ' is −2.37 V, so ' + c('Mg') + ' loses electrons most readily: it is the strongest reducing agent.</p>'
    },
    {
      id: 'r3-2h-q005', level: 'ahl', tier: 'exam', type: 'numeric', marks: 1, syllabus: 'Reactivity 3.2.12',
      stem: '<p>A nickel half-cell, ' + c('Ni^2+(aq) | Ni(s)') + ', is connected to a standard hydrogen electrode under standard conditions. The voltmeter reads 0.26 V, and the nickel electrode is the negative electrode.</p><p>Deduce the standard electrode potential of the nickel half-cell, in V.</p>',
      answer: -0.26, tolerance: { abs: 0.005 }, unit: 'V',
      hints: ['The hydrogen electrode is 0.00 V, so the reading is the size of ' + E0 + '.', 'If the metal electrode is negative, electrons leave it: it is oxidized more readily than H<sub>2</sub>. What sign does that give?'],
      solution: m(EC + ' = 0.26 V; the nickel electrode is negative, so it is the anode.') + m(E0 + '(Ni<sup>2+</sup>/Ni) = 0.00 − 0.26 = <b>−0.26 V</b>') + '<p>A half-cell that is negative against the hydrogen electrode has a negative ' + E0 + '.</p>'
    },
    {
      id: 'r3-2h-q006', level: 'ahl', tier: 'exam', type: 'order', marks: 1, syllabus: 'Reactivity 3.2.12',
      stem: '<p>Use the data booklet values: ' + c('Zn^2+') + ' −0.76 V, ' + c('Fe^2+') + ' (to Fe) −0.45 V, ' + c('Cu^2+') + ' +0.34 V, ' + c('Ag^+') + ' +0.80 V, ' + c('Cl2') + ' +1.36 V.</p><p>Put these species in order of strength as oxidizing agents, <strong>weakest first</strong>.</p>',
      options: [c('Zn^2+'), c('Fe^2+'), c('Cu^2+'), c('Ag^+'), c('Cl2')],
      hints: ['All five are on the left of their half-equations, so all are oxidizing agents.', 'The more positive ' + E0 + ', the stronger the oxidizing agent.'],
      solution: '<p>Order of ' + E0 + ' from most negative to most positive: ' + c('Zn^2+') + ' (−0.76) &lt; ' + c('Fe^2+') + ' (−0.45) &lt; ' + c('Cu^2+') + ' (+0.34) &lt; ' + c('Ag^+') + ' (+0.80) &lt; ' + c('Cl2') + ' (+1.36).</p>'
    },
    {
      id: 'r3-2h-q007', level: 'ahl', tier: 'exam', type: 'short', marks: 2, syllabus: 'Reactivity 3.2.12',
      stem: '<p>Explain why standard electrode potentials are measured against a standard hydrogen electrode, rather than measured for each half-cell on its own.</p>',
      answer: '<p>A voltmeter can only measure a potential <em>difference</em>, which needs a complete circuit of two half-cells. The potential of one half-cell alone cannot be measured. So a reference half-cell, the standard hydrogen electrode, is given a potential of 0.00 V, and every other half-cell is measured against it under standard conditions.</p>',
      markscheme: [
        'The potential of a single half-cell cannot be measured / only a potential difference between two half-cells can be measured.',
        'The hydrogen electrode is a reference assigned 0.00 V, so all values are measured relative to it (and can be compared).'
      ],
      hints: ['What does a voltmeter actually measure?', 'Why does every value need the same partner?'],
      solution: '<p>Only a difference in potential between two electrodes can be measured. Choosing one reference half-cell and calling it 0.00 V lets every other half-cell be given a value on the same scale.</p>'
    },
    {
      id: 'r3-2h-q008', level: 'ahl', tier: 'exam', type: 'multi', marks: 2, syllabus: 'Reactivity 3.2.12',
      stem: '<p>Half-cell X has a more positive standard electrode potential than half-cell Y. Which statements are correct? Select <strong>all</strong> that apply.</p>',
      options: [
        'The oxidized form in X is a stronger oxidizing agent than the oxidized form in Y.',
        'The reduced form in X is a weaker reducing agent than the reduced form in Y.',
        'In a cell made from X and Y, X is the positive electrode.',
        'The reaction at X is faster than the reaction at Y.',
        'If the half-equation of X is doubled, its ' + E0 + ' is doubled.'
      ],
      answer: [0, 1, 2],
      misconception: {
        3: E0 + ' values tell you about the position of equilibrium and spontaneity. They say nothing about rate.',
        4: E0 + ' does not depend on the amount: it is the same however the half-equation is multiplied.'
      },
      hints: ['A more positive ' + E0 + ' means the left-hand species is more easily reduced.', 'One of the wrong statements is about kinetics, the other about stoichiometry.'],
      solution: '<p>More positive ' + E0 + ': the oxidized form is more easily reduced (stronger oxidizing agent), so the reduced form gives up electrons less readily (weaker reducing agent). In a cell, reduction happens at X, the positive electrode. ' + E0 + ' says nothing about rate, and it is not multiplied by coefficients.</p>'
    },

    /* ====================================================================
       Reactivity 3.2.13 — E⦵cell and spontaneity
       ==================================================================== */
    {
      id: 'r3-2h-q009', level: 'ahl', tier: 'foundation', type: 'numeric', marks: 1, syllabus: 'Reactivity 3.2.13',
      stem: '<p>A voltaic cell is made from a zinc half-cell and a silver half-cell under standard conditions.</p>' + T('zn', 'ag') + '<p>Calculate the standard cell potential, ' + EC + ', in V.</p>',
      answer: 1.56, tolerance: { abs: 0.005 }, unit: 'V',
      hints: ['The half-cell with the more positive ' + E0 + ' is the cathode.', EC + ' = ' + E0 + '(cathode) − ' + E0 + '(anode).'],
      solution: m('Cathode: Ag (+0.80 V). Anode: Zn (−0.76 V).') + m(EC + ' = +0.80 − (−0.76) = <b>+1.56 V</b>')
    },
    {
      id: 'r3-2h-q010', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1, syllabus: 'Reactivity 3.2.13',
      stem: '<p>A voltaic cell is made from a magnesium half-cell (' + E0 + ' = −2.37 V) and a copper half-cell (' + E0 + ' = +0.34 V). Which row is correct?</p>',
      options: [
        'Copper electrode: positive, cathode',
        'Copper electrode: negative, anode',
        'Magnesium electrode: positive, cathode',
        'Magnesium electrode: positive, anode'
      ],
      answer: 0,
      misconception: {
        1: 'Copper has the more positive ' + E0 + ', so ' + c('Cu^2+') + ' is reduced there. Reduction happens at the cathode.',
        2: 'Magnesium has the more negative ' + E0 + ', so it is oxidized. Oxidation happens at the anode.',
        3: 'In a voltaic cell the anode is the negative electrode. (In an electrolytic cell it is positive.)'
      },
      hints: ['The more positive ' + E0 + ' is reduced.', 'In a voltaic cell: cathode positive, anode negative.'],
      solution: '<p>' + c('Cu^2+') + ' has the more positive ' + E0 + ', so it is reduced at the copper electrode. Reduction happens at the cathode, which is the positive electrode of a voltaic cell. Magnesium is oxidized at the negative anode.</p>'
    },
    {
      id: 'r3-2h-q011', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1, syllabus: 'Reactivity 3.2.13',
      stem: '<p>In a voltaic cell made from a lead half-cell (' + E0 + ' = −0.13 V) and a silver half-cell (' + E0 + ' = +0.80 V), how do electrons move?</p>',
      options: [
        'From lead to silver, through the external wire',
        'From silver to lead, through the external wire',
        'From lead to silver, through the salt bridge',
        'From silver to lead, through the salt bridge'
      ],
      answer: 0,
      misconception: {
        1: 'Electrons leave the anode, where oxidation happens. Lead has the more negative ' + E0 + ', so lead is the anode.',
        2: 'Electrons never travel through the salt bridge. Ions move in the salt bridge; electrons move in the wire.',
        3: 'Electrons do not move through the salt bridge, and they flow from the anode (lead), not from silver.'
      },
      hints: ['Which metal is oxidized? It gives away the electrons.', 'What carries the current in the salt bridge?'],
      solution: '<p>Lead (−0.13 V) is oxidized: ' + c('Pb -> Pb^2+ + 2e-') + '. The electrons travel through the external wire to the silver electrode, where ' + c('Ag^+') + ' is reduced. Ions, not electrons, move through the salt bridge.</p>'
    },
    {
      id: 'r3-2h-q012', level: 'ahl', tier: 'exam', type: 'mcq', marks: 1, syllabus: 'Reactivity 3.2.13',
      stem: '<p>Calculate ' + EC + ' for this reaction under standard conditions.</p><p>' + c('Al(s) + 3Ag^+(aq) -> Al^3+(aq) + 3Ag(s)') + '</p>' + T('al', 'ag'),
      options: ['−0.86 V', '+0.86 V', '+2.46 V', '+4.06 V'],
      answer: 2,
      misconception: {
        0: 'This adds the two values as written: +0.80 + (−1.66). Subtract the anode value from the cathode value instead.',
        1: 'The sign of the aluminium value has been lost. +0.80 − (−1.66) is +0.80 + 1.66.',
        3: 'This multiplies the silver value by 3. ' + E0 + ' values are never multiplied by the coefficients.'
      },
      hints: ['Silver ions are reduced (cathode); aluminium is oxidized (anode).', 'Do not multiply by 3.'],
      solution: m(EC + ' = ' + E0 + '(cathode) − ' + E0 + '(anode)') + m('= +0.80 − (−1.66) = <b>+2.46 V</b>') + '<p>The coefficient 3 balances the electrons. It does not change ' + E0 + '.</p>'
    },
    {
      id: 'r3-2h-q013', level: 'ahl', tier: 'exam', type: 'mcq', marks: 1, syllabus: 'Reactivity 3.2.13',
      stem: '<p>Use the data booklet values below. Which reaction is spontaneous under standard conditions?</p>' + T('cu', 'h', 'i2', 'br2', 'cl2'),
      options: [
        c('I2 + 2Cl^- -> 2I^- + Cl2'),
        c('Cu + 2H^+ -> Cu^2+ + H2'),
        c('Br2 + 2I^- -> 2Br^- + I2'),
        c('I2 + 2Br^- -> 2I^- + Br2')
      ],
      answer: 2,
      misconception: {
        0: 'Here ' + c('I2') + ' would oxidize ' + c('Cl^-') + '. ' + EC + ' = +0.54 − (+1.36) = −0.82 V, so it does not happen. The reverse is spontaneous.',
        1: 'Here ' + c('H^+') + ' would oxidize copper. ' + EC + ' = 0.00 − (+0.34) = −0.34 V. Copper does not react with dilute acids.',
        3: 'Here ' + c('I2') + ' would oxidize ' + c('Br^-') + '. ' + EC + ' = +0.54 − (+1.07) = −0.53 V, so it is not spontaneous.'
      },
      hints: ['For each equation, find the species that is reduced and the species that is oxidized.', EC + ' = ' + E0 + '(species reduced) − ' + E0 + '(species oxidized). Spontaneous if positive.'],
      solution: m('Br<sub>2</sub> is reduced (+1.07 V); I<sup>−</sup> is oxidized (+0.54 V).') + m(EC + ' = +1.07 − (+0.54) = +0.53 V, positive, so spontaneous.') + '<p>The other three all give a negative ' + EC + '.</p>'
    },
    {
      id: 'r3-2h-q014', level: 'ahl', tier: 'exam', type: 'numeric', marks: 1, syllabus: 'Reactivity 3.2.13',
      stem: '<p>Chlorine oxidizes iron(II) ions:</p><p>' + c('Cl2(aq) + 2Fe^2+(aq) -> 2Cl^-(aq) + 2Fe^3+(aq)') + '</p>' + T('fe3', 'cl2') + '<p>Calculate ' + EC + ' for this reaction, in V.</p>',
      answer: 0.59, tolerance: { abs: 0.005 }, unit: 'V',
      hints: ['Chlorine is reduced. Which half-equation is reversed?', 'Do not multiply the iron value by 2.'],
      solution: m(EC + ' = ' + E0 + '(Cl<sub>2</sub>/Cl<sup>−</sup>) − ' + E0 + '(Fe<sup>3+</sup>/Fe<sup>2+</sup>)') + m('= +1.36 − (+0.77) = <b>+0.59 V</b>')
    },
    {
      id: 'r3-2h-q015', level: 'ahl', tier: 'exam', type: 'short', marks: 3, syllabus: 'Reactivity 3.2.13',
      stem: '<p>A student wants to know whether acidified potassium manganate(VII) can oxidize chloride ions to chlorine under standard conditions.</p>' + T('cl2', 'mn7') + '<p>Deduce whether the reaction is spontaneous. Include the overall equation and ' + EC + '.</p>',
      answer: '<p>' + c('MnO4^-') + ' is reduced and ' + c('Cl^-') + ' is oxidized. ' + EC + ' = +1.51 − (+1.36) = +0.15 V. This is positive, so the reaction is spontaneous under standard conditions.</p><p>' + c('2MnO4^- + 16H^+ + 10Cl^- -> 2Mn^2+ + 8H2O + 5Cl2') + '</p>',
      markscheme: [
        c('MnO4^-') + ' is reduced / is the oxidizing agent AND ' + EC + ' = +0.15 V.',
        EC + ' is positive, so the reaction is spontaneous (under standard conditions).',
        'Balanced equation: ' + c('2MnO4^- + 16H^+ + 10Cl^- -> 2Mn^2+ + 8H2O + 5Cl2') + '.'
      ],
      hints: ['Manganate(VII) has the more positive ' + E0 + ', so it is the one that is reduced.', 'To balance: the manganese half-equation uses 5 electrons, the chlorine one 2. Find the lowest common multiple.'],
      solution: m(EC + ' = +1.51 − (+1.36) = +0.15 V → spontaneous') + m('×2: ' + c('2MnO4^- + 16H^+ + 10e- -> 2Mn^2+ + 8H2O')) + m('×5: ' + c('10Cl^- -> 5Cl2 + 10e-')) + m(c('2MnO4^- + 16H^+ + 10Cl^- -> 2Mn^2+ + 8H2O + 5Cl2'))
    },
    {
      id: 'r3-2h-q016', level: 'ahl', tier: 'challenge', type: 'numeric', marks: 2, syllabus: 'Reactivity 3.2.13',
      stem: '<p>A half-cell of an unknown metal M in a 1.00 ' + u('mol dm-3') + ' solution of ' + c('M^2+') + ' is connected to a standard copper half-cell (' + E0 + ' = +0.34 V). The cell potential is 1.52 V, and the copper electrode is positive.</p><p>Determine the standard electrode potential of the ' + c('M^2+') + ' / M half-cell, in V.</p>',
      answer: -1.18, tolerance: { abs: 0.005 }, unit: 'V',
      hints: ['Copper is the cathode, so M is the anode.', 'Rearrange ' + EC + ' = ' + E0 + '(cathode) − ' + E0 + '(anode).'],
      solution: m('1.52 = +0.34 − ' + E0 + '(M<sup>2+</sup>/M)') + m(E0 + '(M<sup>2+</sup>/M) = 0.34 − 1.52 = <b>−1.18 V</b>') + '<p>This matches manganese in the data booklet.</p>'
    },
    {
      id: 'r3-2h-q017', level: 'ahl', tier: 'challenge', type: 'multi', marks: 2, syllabus: 'Reactivity 3.2.13',
      stem: '<p>Use the data booklet values below.</p>' + T('zn', 'fe', 'ni', 'h', 'cu', 'i2', 'fe3', 'br2') + '<p>Which species can reduce ' + c('I2') + ' to ' + c('I^-') + ' but <strong>cannot</strong> reduce ' + c('Fe^2+') + ' to ' + c('Fe') + ', under standard conditions? Select <strong>all</strong> that apply.</p>',
      options: [c('Zn'), c('Ni'), c('H2'), c('Cu'), c('Fe^2+'), c('Br^-')],
      answer: [1, 2, 3],
      misconception: {
        0: 'Zinc (−0.76 V) is below iron on the ladder, so it is a strong enough reducing agent to reduce ' + c('Fe^2+') + ' as well.',
        4: c('Fe^2+') + ' as a reducing agent belongs to the +0.77 V half-equation. That is above iodine, so it cannot reduce ' + c('I2') + '.',
        5: c('Br^-') + ' belongs to the +1.07 V half-equation, above iodine, so it cannot reduce ' + c('I2') + '.'
      },
      hints: ['To reduce ' + c('I2') + ', the reducing agent\'s half-equation must have ' + E0 + ' less positive than +0.54 V.', 'To be unable to reduce ' + c('Fe^2+') + ', its ' + E0 + ' must be more positive than −0.45 V.'],
      solution: '<p>The reducing agent must come from a half-equation with ' + E0 + ' between −0.45 V and +0.54 V. These are Ni (−0.26 V), H<sub>2</sub> (0.00 V) and Cu (+0.34 V). Zn is too strong; ' + c('Fe^2+') + ' and ' + c('Br^-') + ' are too weak.</p>'
    },
    {
      id: 'r3-2h-q018', level: 'ahl', tier: 'challenge', type: 'short', marks: 2, syllabus: 'Reactivity 3.2.13',
      stem: '<p>' + EC + ' for the reaction between magnesium and water is large and positive. Yet a piece of magnesium ribbon in cold water shows almost no visible reaction.</p><p>Suggest two reasons why a positive ' + EC + ' does not guarantee that a reaction will be seen.</p>',
      answer: '<p>' + EC + ' shows that a reaction is thermodynamically favourable, but says nothing about its rate: the activation energy may be high, so the reaction is very slow (here a surface oxide layer also protects the metal). Also, ' + EC + ' applies to standard conditions; real concentrations, pressures or temperature may differ.</p>',
      markscheme: [
        E0 + ' / ' + EC + ' gives no information about rate / the activation energy may be high / the reaction may be very slow (accept: a protective oxide layer).',
        'Conditions are not standard (concentration, pressure or temperature differ from standard values).'
      ],
      hints: ['Think about kinetics (Reactivity 2.2).', 'What conditions does a "standard" value assume?'],
      solution: '<p>Spontaneous does not mean fast. A high activation energy or a protective surface layer can make a favourable reaction too slow to see. And ' + EC + ' is calculated for standard conditions, which may not apply.</p>'
    },

    /* ====================================================================
       Reactivity 3.2.14 — ΔG⦵ = −nFE⦵
       ==================================================================== */
    {
      id: 'r3-2h-q019', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1, syllabus: 'Reactivity 3.2.14',
      stem: '<p>A redox reaction has a positive ' + EC + '. What can be deduced about ' + DG + ' for the reaction?</p>',
      options: [DG + ' is negative, so the reaction is spontaneous.', DG + ' is positive, so the reaction is spontaneous.', DG + ' is positive, so the reaction is not spontaneous.', DG + ' is zero.'],
      answer: 0,
      misconception: {
        1: 'A spontaneous reaction has a negative ' + DG + ' (Reactivity 1.4). The two signs are linked by the minus sign in ' + DG + ' = −<i>nFE</i><sup>⦵</sup>.',
        2: 'Because of the minus sign in ' + DG + ' = −<i>nFE</i><sup>⦵</sup>, a positive ' + EC + ' gives a negative ' + DG + '.',
        3: DG + ' is zero only when ' + EC + ' is zero.'
      },
      hints: [DG + ' = −<i>nFE</i><sup>⦵</sup>. <i>n</i> and <i>F</i> are always positive.'],
      solution: '<p>' + DG + ' = −<i>nFE</i><sup>⦵</sup>. With <i>n</i> and <i>F</i> positive, a positive ' + EC + ' gives a negative ' + DG + ': the reaction is spontaneous.</p>'
    },
    {
      id: 'r3-2h-q020', level: 'ahl', tier: 'foundation', type: 'numeric', marks: 2, syllabus: 'Reactivity 3.2.14',
      stem: '<p>For the reaction ' + c('Mg(s) + Cu^2+(aq) -> Mg^2+(aq) + Cu(s)') + ', ' + EC + ' = +2.71 V.</p><p>Calculate ' + DG + ', in ' + KJ + '. Use <i>F</i> = 9.65 × 10<sup>4</sup> ' + u('C mol-1') + '.</p>',
      answer: -523.03, tolerance: '1%', sigfigs: [3, 4], unit: 'kJ mol-1',
      hints: ['How many electrons are transferred in the equation as written?', DG + ' = −<i>nFE</i><sup>⦵</sup> gives J mol<sup>−1</sup>. Divide by 1000 for kJ.'],
      solution: m('<i>n</i> = 2 (each Mg gives two electrons to one Cu<sup>2+</sup>)') + m(DG + ' = −2 × 96 500 × 2.71 = −523 030 J mol<sup>−1</sup>') + m('= <b>−523 kJ mol<sup>−1</sup></b>')
    },
    {
      id: 'r3-2h-q021', level: 'ahl', tier: 'exam', type: 'numeric', marks: 2, syllabus: 'Reactivity 3.2.14',
      stem: '<p>Chlorine reacts with bromide ions: ' + c('Cl2 + 2Br^- -> 2Cl^- + Br2') + '</p>' + T('br2', 'cl2') + '<p>Calculate ' + DG + ' for this reaction, in ' + KJ + '.</p>',
      answer: -55.97, tolerance: '1%', sigfigs: [2, 3], unit: 'kJ mol-1',
      hints: [EC + ' = +1.36 − (+1.07). Then find <i>n</i> from the equation.', 'Two electrons pass from 2Br<sup>−</sup> to Cl<sub>2</sub>.'],
      solution: m(EC + ' = +1.36 − 1.07 = +0.29 V') + m(DG + ' = −2 × 96 500 × 0.29 = −55 970 J mol<sup>−1</sup>') + m('= <b>−56.0 kJ mol<sup>−1</sup></b>')
    },
    {
      id: 'r3-2h-q022', level: 'ahl', tier: 'exam', type: 'mcq', marks: 1, syllabus: 'Reactivity 3.2.14',
      stem: '<p>For ' + c('Al(s) + 3Ag^+(aq) -> Al^3+(aq) + 3Ag(s)') + ', ' + EC + ' = +2.46 V. What is ' + DG + '?</p>',
      options: ['−237 ' + KJ, '−712 ' + KJ, '+712 ' + KJ, '−2140 ' + KJ],
      answer: 1,
      misconception: {
        0: 'This uses <i>n</i> = 1. Each aluminium atom loses three electrons, one to each of three silver ions, so <i>n</i> = 3.',
        2: 'The minus sign has been lost. A positive ' + EC + ' always gives a negative ' + DG + '.',
        3: 'This multiplies by 3 twice: once in <i>n</i> and once more by tripling ' + EC + '. ' + EC + ' is never multiplied.'
      },
      hints: ['<i>n</i> is the number of electrons transferred in the equation as written.'],
      solution: m('<i>n</i> = 3') + m(DG + ' = −3 × 96 500 × 2.46 = −712 170 J mol<sup>−1</sup> = <b>−712 kJ mol<sup>−1</sup></b>')
    },
    {
      id: 'r3-2h-q023', level: 'ahl', tier: 'exam', type: 'numeric', marks: 3, syllabus: 'Reactivity 3.2.14',
      stem: '<p>Iron(III) ions oxidize iodide ions:</p><p>' + c('2Fe^3+(aq) + 2I^-(aq) -> 2Fe^2+(aq) + I2(aq)') + '</p>' + T('i2', 'fe3') + '<p>Determine ' + DG + ' for this reaction, in ' + KJ + '.</p>',
      answer: -44.39, tolerance: '1%', sigfigs: [2, 3], unit: 'kJ mol-1',
      hints: ['First find ' + EC + '. Which species is reduced?', 'Two electrons are transferred in the equation as written.'],
      solution: m(EC + ' = +0.77 − (+0.54) = +0.23 V') + m('<i>n</i> = 2') + m(DG + ' = −2 × 96 500 × 0.23 = −44 390 J mol<sup>−1</sup> = <b>−44.4 kJ mol<sup>−1</sup></b>')
    },
    {
      id: 'r3-2h-q024', level: 'ahl', tier: 'challenge', type: 'short', marks: 2, syllabus: 'Reactivity 3.2.14',
      stem: '<p>Two equations describe the same reaction:</p><p>(1) ' + c('Cu + 2Ag^+ -> Cu^2+ + 2Ag') + '</p><p>(2) ' + c('2Cu + 4Ag^+ -> 2Cu^2+ + 4Ag') + '</p><p>Compare ' + EC + ' and ' + DG + ' for equations (1) and (2). Explain your answer.</p>',
      answer: '<p>' + EC + ' is the same for both (+0.46 V), because a potential does not depend on the amount of substance. ' + DG + ' for (2) is twice that for (1), because <i>n</i> doubles from 2 to 4: ' + DG + ' is per mole of reaction <em>as written</em>.</p>',
      markscheme: [
        EC + ' is the same for both equations (it does not depend on the amount / coefficients).',
        DG + '(2) = 2 × ' + DG + '(1), because <i>n</i> is 4 instead of 2 (' + DG + ' refers to the equation as written).'
      ],
      hints: ['Does a voltage depend on how much of the reaction there is?', 'Count <i>n</i> in each equation.'],
      solution: m(EC + ' = +0.80 − (+0.34) = +0.46 V for both') + m('(1): ' + DG + ' = −2 × 96 500 × 0.46 = −88.8 kJ mol<sup>−1</sup>') + m('(2): ' + DG + ' = −4 × 96 500 × 0.46 = −178 kJ mol<sup>−1</sup>')
    },
    {
      id: 'r3-2h-q025', level: 'ahl', tier: 'challenge', type: 'numeric', marks: 2, syllabus: 'Reactivity 3.2.14',
      stem: '<p>For a redox reaction in which two electrons are transferred, ' + DG + ' = −409 ' + KJ + '.</p><p>Calculate ' + EC + ', in V.</p>',
      answer: 2.1192, tolerance: '1%', sigfigs: 3, unit: 'V',
      hints: ['Rearrange: ' + EC + ' = −' + DG + ' / (<i>nF</i>).', 'Convert ' + DG + ' to J mol<sup>−1</sup> first.'],
      solution: m(EC + ' = −' + DG + ' / (<i>nF</i>)') + m('= −(−409 000) / (2 × 96 500) = <b>+2.12 V</b>')
    },
    {
      id: 'r3-2h-q026', level: 'ahl', tier: 'challenge', type: 'numeric', marks: 3, syllabus: 'Reactivity 3.2.14',
      stem: '<p>For ' + c('Cu(s) + 2Ag^+(aq) <=> Cu^2+(aq) + 2Ag(s)') + ', ' + EC + ' = +0.46 V.</p><p>Calculate the equilibrium constant, <i>K</i>, at 298 K. Use ' + DG + ' = −<i>nFE</i><sup>⦵</sup> and ' + DG + ' = −<i>RT</i> ln <i>K</i> (Reactivity 1.4), with <i>R</i> = 8.31 ' + u('J K-1 mol-1') + '.</p>',
      answer: 3.71e15, tolerance: '5%', sigfigs: [2, 3],
      hints: ['First find ' + DG + ' in J mol<sup>−1</sup>, with <i>n</i> = 2.', 'ln <i>K</i> = −' + DG + ' / (<i>RT</i>). Then <i>K</i> = e<sup>ln <i>K</i></sup>.'],
      solution: m(DG + ' = −2 × 96 500 × 0.46 = −88 780 J mol<sup>−1</sup>') + m('ln <i>K</i> = 88 780 / (8.31 × 298) = 35.85') + m('<i>K</i> = e<sup>35.85</sup> = <b>3.7 × 10<sup>15</sup></b>') + '<p>A very large <i>K</i>: the reaction goes essentially to completion.</p>'
    },
    {
      id: 'r3-2h-q027', level: 'ahl', tier: 'exam', type: 'multi', marks: 2, syllabus: 'Reactivity 3.2.14',
      stem: '<p>Which statements about ' + DG + ' = −<i>nFE</i><sup>⦵</sup> are correct? Select <strong>all</strong> that apply.</p>',
      options: [
        '<i>n</i> is the number of moles of electrons transferred in the equation as written.',
        'Using <i>F</i> in ' + u('C mol-1') + ' and ' + E0 + ' in V gives ' + DG + ' in J mol<sup>−1</sup>.',
        'A negative ' + EC + ' gives a positive ' + DG + ': the reaction is not spontaneous as written.',
        '<i>n</i> is the number of moles of ions in the equation.',
        'The equation gives ' + DG + ' directly in kJ mol<sup>−1</sup>.'
      ],
      answer: [0, 1, 2],
      misconception: {
        3: '<i>n</i> counts electrons, not ions. Find it from the balanced half-equations.',
        4: 'C mol<sup>−1</sup> × V = J mol<sup>−1</sup>. You must divide by 1000 to get kJ mol<sup>−1</sup>.'
      },
      hints: ['1 C × 1 V = 1 J.'],
      solution: '<p><i>n</i> is the amount of electrons transferred. Coulombs × volts = joules, so the result is in J mol<sup>−1</sup>; divide by 1000 for kJ mol<sup>−1</sup>. The minus sign means negative ' + EC + ' ↔ positive ' + DG + '.</p>'
    },

    /* ====================================================================
       Reactivity 3.2.15 — electrolysis of aqueous solutions
       ==================================================================== */
    {
      id: 'r3-2h-q028', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1, syllabus: 'Reactivity 3.2.15',
      stem: '<p>Aqueous sodium chloride is electrolysed with inert electrodes. What is formed at the cathode?</p>',
      options: ['sodium', 'hydrogen', 'chlorine', 'oxygen'],
      answer: 1,
      misconception: {
        0: 'Sodium forms only from <em>molten</em> sodium chloride. In water, ' + c('H2O') + ' (−0.83 V) is reduced much more readily than ' + c('Na^+') + ' (−2.71 V).',
        2: 'Chlorine forms by oxidation of chloride ions. Oxidation happens at the anode.',
        3: 'Oxygen forms by oxidation of water. Oxidation happens at the anode.'
      },
      hints: ['Compare ' + E0 + ' for ' + c('Na^+') + ' (−2.71 V) with water (−0.83 V).'],
      solution: '<p>At the cathode the species with the more positive ' + E0 + ' is reduced. Water (−0.83 V) beats ' + c('Na^+') + ' (−2.71 V): ' + c('2H2O + 2e- -> H2 + 2OH^-') + '.</p>'
    },
    {
      id: 'r3-2h-q029', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1, syllabus: 'Reactivity 3.2.15',
      stem: '<p>Aqueous copper(II) sulfate is electrolysed with inert electrodes. What is formed at the anode?</p>',
      options: ['copper', 'oxygen', 'sulfur dioxide', 'hydrogen'],
      answer: 1,
      misconception: {
        0: 'Copper forms by reduction of ' + c('Cu^2+') + ', at the cathode.',
        2: 'Sulfate ions are very hard to oxidize, so they are not discharged. Water is oxidized instead.',
        3: 'Hydrogen would come from reduction, at the cathode. Here ' + c('Cu^2+') + ' is reduced there instead.'
      },
      hints: ['Which species can be oxidized at the anode: sulfate ions or water?'],
      solution: '<p>Sulfate ions are not oxidized, so water is: ' + c('2H2O -> O2 + 4H^+ + 4e-') + '. Oxygen forms at the anode.</p>'
    },
    {
      id: 'r3-2h-q030', level: 'ahl', tier: 'exam', type: 'mcq', marks: 1, syllabus: 'Reactivity 3.2.15',
      stem: '<p>Aqueous sodium chloride is electrolysed with inert electrodes, first as a concentrated solution and then as a very dilute solution. What is the main product at the anode in each case?</p>',
      options: [
        'concentrated: chlorine; dilute: chlorine',
        'concentrated: chlorine; dilute: oxygen',
        'concentrated: oxygen; dilute: chlorine',
        'concentrated: sodium; dilute: hydrogen'
      ],
      answer: 1,
      misconception: {
        0: 'In a very dilute solution there are few chloride ions, and ' + E0 + ' favours water (+1.23 V against +1.36 V). Mainly oxygen forms.',
        2: 'This is the wrong way round. A high chloride concentration makes chlorine the main product.',
        3: 'Sodium and hydrogen would both come from reduction, which happens at the cathode, not the anode.'
      },
      hints: ['The ' + E0 + ' values for water (+1.23 V) and chloride (+1.36 V) are close.', 'Which ion is present in large amounts in the concentrated solution?'],
      solution: '<p>' + E0 + ' values favour oxidation of water slightly. In concentrated solution, the high ' + c('Cl^-') + ' concentration makes chlorine the main product. In dilute solution, mainly oxygen forms.</p>'
    },
    {
      id: 'r3-2h-q031', level: 'ahl', tier: 'exam', type: 'short', marks: 3, syllabus: 'Reactivity 3.2.15',
      stem: '<p>Concentrated aqueous potassium chloride is electrolysed with inert electrodes. Hydrogen, not potassium, forms at the cathode.</p>' + T('k', 'h2o') + '<p>Explain this, and write the half-equation for the reaction at the cathode.</p>',
      answer: '<p>At the cathode, the species that is most easily reduced is discharged: the one with the more positive ' + E0 + '. Water (−0.83 V) has a much more positive ' + E0 + ' than ' + c('K^+') + ' (−2.93 V), so water is reduced: ' + c('2H2O + 2e- -> H2 + 2OH^-') + '.</p>',
      markscheme: [
        'Water and ' + c('K^+') + ' both compete to be reduced at the cathode.',
        E0 + ' for water (−0.83 V) is more positive / less negative than for ' + c('K^+') + ' (−2.93 V), so water is more easily reduced.',
        c('2H2O + 2e- -> H2 + 2OH^-') + ' (accept ' + c('2H^+ + 2e- -> H2') + ').'
      ],
      hints: ['Reduction happens at the cathode. Which two species could be reduced?', 'The more positive ' + E0 + ' wins.'],
      solution: '<p>Compare: ' + c('K^+') + ' −2.93 V; water −0.83 V. Water is reduced: ' + c('2H2O + 2e- -> H2 + 2OH^-') + '. The ' + c('OH^-') + ' ions formed make the solution alkaline.</p>'
    },
    {
      id: 'r3-2h-q032', level: 'ahl', tier: 'exam', type: 'order', marks: 1, syllabus: 'Reactivity 3.2.15',
      stem: '<p>Use these values: ' + c('Ag^+') + ' +0.80 V, ' + c('Cu^2+') + ' +0.34 V, ' + c('H2O') + ' (to ' + c('H2') + ') −0.83 V, ' + c('Na^+') + ' −2.71 V.</p><p>Put these species in order of how readily they are reduced at the cathode in aqueous electrolysis, <strong>most readily reduced first</strong>.</p>',
      options: [c('Ag^+'), c('Cu^2+'), c('H2O'), c('Na^+')],
      hints: ['The more positive ' + E0 + ', the more readily the species is reduced.'],
      solution: '<p>' + c('Ag^+') + ' (+0.80) &gt; ' + c('Cu^2+') + ' (+0.34) &gt; ' + c('H2O') + ' (−0.83) &gt; ' + c('Na^+') + ' (−2.71). So silver and copper are deposited from their solutions, but sodium never is: water is reduced first.</p>'
    },
    {
      id: 'r3-2h-q033', level: 'ahl', tier: 'exam', type: 'multi', marks: 2, syllabus: 'Reactivity 3.2.15',
      stem: '<p>Aqueous copper(II) sulfate is electrolysed using two <strong>copper</strong> electrodes. Which observations are expected? Select <strong>all</strong> that apply.</p>',
      options: [
        'The cathode gains mass.',
        'The anode loses mass.',
        'The blue colour of the solution stays the same.',
        'Bubbles of oxygen form at the anode.',
        'The solution becomes acidic.'
      ],
      answer: [0, 1, 2],
      misconception: {
        3: 'With a copper anode, copper (+0.34 V) is oxidized much more readily than water (+1.23 V), so the anode dissolves instead of making oxygen.',
        4: 'Acid forms only when water is oxidized at the anode. Here the copper anode is oxidized instead.'
      },
      hints: ['Which is more easily oxidized at the anode: copper metal (+0.34 V) or water (+1.23 V)?', 'Copper enters the solution at one electrode and leaves it at the other.'],
      solution: '<p>Anode: ' + c('Cu -> Cu^2+ + 2e-') + ' (it dissolves). Cathode: ' + c('Cu^2+ + 2e- -> Cu') + ' (it gains mass). Copper ions are added and removed at the same rate, so the concentration and colour do not change.</p>'
    },
    {
      id: 'r3-2h-q034', level: 'ahl', tier: 'challenge', type: 'short', marks: 4, syllabus: 'Reactivity 3.2.15',
      stem: '<p>Aqueous potassium iodide is electrolysed with inert electrodes.</p>' + T('k', 'h2o', 'i2', 'o2') + '<p>Deduce the product at each electrode, with half-equations, and state what happens to the pH of the solution.</p>',
      answer: '<p>Cathode: water (−0.83 V) is reduced rather than ' + c('K^+') + ' (−2.93 V): ' + c('2H2O + 2e- -> H2 + 2OH^-') + '. Anode: ' + c('I^-') + ' (+0.54 V) is oxidized rather than water (+1.23 V): ' + c('2I^- -> I2 + 2e-') + '. The pH rises: ' + c('OH^-') + ' ions build up, so the solution becomes alkaline (KOH forms).</p>',
      markscheme: [
        'Cathode: hydrogen, because water has the more positive ' + E0 + ' than ' + c('K^+') + '.',
        c('2H2O + 2e- -> H2 + 2OH^-') + '.',
        'Anode: iodine, ' + c('2I^- -> I2 + 2e-') + ', because ' + c('I^-') + ' (+0.54 V) is more easily oxidized than water (+1.23 V).',
        'pH increases / the solution becomes alkaline (OH<sup>−</sup> forms).'
      ],
      hints: ['At the anode, the half-equation with the less positive ' + E0 + ' runs backwards (oxidation).', 'Which ions are left in solution at the end?'],
      solution: m('Cathode: ' + c('2H2O + 2e- -> H2 + 2OH^-')) + m('Anode: ' + c('2I^- -> I2 + 2e-')) + '<p>' + c('K^+') + ' and ' + c('OH^-') + ' remain, so the solution becomes alkaline. Iodine colours the solution near the anode brown.</p>'
    },
    {
      id: 'r3-2h-q035', level: 'ahl', tier: 'challenge', type: 'mcq', marks: 1, syllabus: 'Reactivity 3.2.15',
      stem: '<p>Aqueous copper(II) sulfate is electrolysed with inert electrodes for a long time. What happens to the solution?</p>',
      options: [
        'The blue colour fades and the pH falls.',
        'The blue colour fades and the pH rises.',
        'The blue colour stays the same and the pH stays the same.',
        'The blue colour stays the same and the pH falls.'
      ],
      answer: 0,
      misconception: {
        1: 'The anode makes ' + c('H^+') + ', not ' + c('OH^-') + ': ' + c('2H2O -> O2 + 4H^+ + 4e-') + '. ' + c('OH^-') + ' would form only if water were reduced at the cathode.',
        2: 'That is what happens with <em>copper</em> electrodes. With inert electrodes, copper ions are removed and not replaced.',
        3: 'Copper ions are deposited on the cathode and not replaced, so the blue colour must fade.'
      },
      hints: ['What happens to ' + c('Cu^2+') + ' at the cathode? Is it replaced?', 'Write the anode half-equation. What ion does it produce?'],
      solution: '<p>Cathode: ' + c('Cu^2+') + ' is deposited, so the blue fades. Anode: ' + c('2H2O -> O2 + 4H^+ + 4e-') + ', so ' + c('H^+') + ' builds up (with the sulfate ions, sulfuric acid forms) and the pH falls.</p>'
    },
    {
      id: 'r3-2h-q036', level: 'ahl', tier: 'foundation', type: 'numeric', marks: 1, syllabus: 'Reactivity 3.2.15',
      stem: '<p>Water acidified with dilute sulfuric acid is electrolysed with inert electrodes. 36.0 ' + u('cm3') + ' of hydrogen is collected at the cathode.</p><p>Calculate the volume of oxygen collected at the anode at the same temperature and pressure, in ' + u('cm3') + '.</p>',
      answer: 18.0, tolerance: '1%', sigfigs: [2, 3], unit: 'cm3',
      hints: ['Overall: ' + c('2H2O -> 2H2 + O2') + '.', 'Equal amounts of gas have equal volumes at the same temperature and pressure.'],
      solution: m('Cathode: ' + c('4H^+ + 4e- -> 2H2') + '; anode: ' + c('2H2O -> O2 + 4H^+ + 4e-')) + m('For 4 electrons: 2 mol H<sub>2</sub> and 1 mol O<sub>2</sub>') + m('<i>V</i>(O<sub>2</sub>) = 36.0 / 2 = <b>18.0 cm<sup>3</sup></b>')
    },

    /* ====================================================================
       Reactivity 3.2.16 — electroplating
       ==================================================================== */
    {
      id: 'r3-2h-q037', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1, syllabus: 'Reactivity 3.2.16',
      stem: '<p>A steel spoon is to be electroplated with silver. Which electrode should the spoon be?</p>',
      options: ['The cathode, connected to the negative terminal', 'The anode, connected to the positive terminal', 'The cathode, connected to the positive terminal', 'Either electrode: it makes no difference'],
      answer: 0,
      misconception: {
        1: 'Metal ions gain electrons to form metal. That is reduction, which happens at the cathode. As the anode, the spoon would be oxidized and would corrode.',
        2: 'In an electrolytic cell the cathode is the <em>negative</em> electrode.',
        3: 'Only the cathode receives the deposit, because only there are metal ions reduced.'
      },
      hints: [c('Ag^+ + e- -> Ag') + ' is a reduction.'],
      solution: '<p>The silver must be deposited by reduction, ' + c('Ag^+ + e- -> Ag') + ', which happens at the cathode. In electrolysis the cathode is connected to the negative terminal.</p>'
    },
    {
      id: 'r3-2h-q038', level: 'ahl', tier: 'foundation', type: 'multi', marks: 2, syllabus: 'Reactivity 3.2.16',
      stem: '<p>A brass key is to be nickel-plated. Which features of the set-up are correct? Select <strong>all</strong> that apply.</p>',
      options: [
        'The key is the cathode.',
        'The anode is a bar of nickel.',
        'The electrolyte is an aqueous solution of a nickel(II) salt.',
        'The key is connected to the positive terminal.',
        'The electrolyte is aqueous sodium chloride.'
      ],
      answer: [0, 1, 2],
      misconception: {
        3: 'The positive electrode is the anode, where oxidation happens. The key would corrode, not be plated.',
        4: 'There are no nickel ions to deposit. At the cathode, water would be reduced to hydrogen.'
      },
      hints: ['Where does the nickel come from? Where is it deposited?'],
      solution: '<p>Object = cathode (negative). Anode = nickel bar, which dissolves: ' + c('Ni -> Ni^2+ + 2e-') + '. Electrolyte contains ' + c('Ni^2+') + ', which is deposited on the key: ' + c('Ni^2+ + 2e- -> Ni') + '.</p>'
    },
    {
      id: 'r3-2h-q039', level: 'ahl', tier: 'exam', type: 'short', marks: 3, syllabus: 'Reactivity 3.2.16',
      stem: '<p>Describe how a copper ring could be electroplated with silver. Include the half-equations at both electrodes.</p>',
      answer: '<p>Connect the ring to the negative terminal of a DC supply, so it is the cathode, and a bar of silver to the positive terminal as the anode. Dip both into a solution of a silver salt, such as aqueous silver nitrate. Anode: ' + c('Ag -> Ag^+ + e-') + '. Cathode (ring): ' + c('Ag^+ + e- -> Ag') + '.</p>',
      markscheme: [
        'The ring is the cathode / connected to the negative terminal, AND the anode is silver.',
        'The electrolyte contains ' + c('Ag^+') + ' ions (e.g. AgNO<sub>3</sub>(aq)).',
        'Both half-equations: anode ' + c('Ag -> Ag^+ + e-') + '; cathode ' + c('Ag^+ + e- -> Ag') + '.'
      ],
      hints: ['Three things to choose: the electrode the ring is, the other electrode, the electrolyte.'],
      solution: '<p>Ring = cathode (−); silver bar = anode (+); electrolyte = silver nitrate solution. Silver dissolves at the anode and is deposited on the ring, so the concentration of ' + c('Ag^+') + ' stays constant.</p>'
    },
    {
      id: 'r3-2h-q040', level: 'ahl', tier: 'exam', type: 'mcq', marks: 1, syllabus: 'Reactivity 3.2.16',
      stem: '<p>An iron nail is copper-plated, with a copper anode in aqueous copper(II) sulfate. Which half-equation shows the reaction at the anode?</p>',
      options: [c('Cu -> Cu^2+ + 2e-'), c('Cu^2+ + 2e- -> Cu'), c('2H2O -> O2 + 4H^+ + 4e-'), c('Fe -> Fe^2+ + 2e-')],
      answer: 0,
      misconception: {
        1: 'This is reduction, the reaction on the nail at the cathode.',
        2: 'Water is oxidized only when the anode is inert. Copper (+0.34 V) is oxidized more readily than water (+1.23 V).',
        3: 'The iron nail is the cathode, so it is not oxidized. This would happen only if it were wrongly connected as the anode.'
      },
      hints: ['The anode is made of copper. Oxidation happens at the anode.'],
      solution: '<p>At the copper anode, copper atoms are oxidized and dissolve: ' + c('Cu -> Cu^2+ + 2e-') + '. These ions replace the ' + c('Cu^2+') + ' deposited on the nail.</p>'
    },
    {
      id: 'r3-2h-q041', level: 'ahl', tier: 'challenge', type: 'mcq', marks: 1, syllabus: 'Reactivity 3.2.16',
      stem: '<p>A student copper-plates a key in aqueous copper(II) sulfate, but uses a graphite rod as the anode instead of a copper bar. How does this change the process?</p>',
      options: [
        'Oxygen forms at the anode and the concentration of ' + c('Cu^2+') + ' falls, so the plating slows down.',
        'Nothing changes: copper is still deposited and the ' + c('Cu^2+') + ' concentration stays constant.',
        'No copper is deposited, because there is no copper anode to supply it.',
        'The graphite anode dissolves and carbon is deposited on the key.'
      ],
      answer: 0,
      misconception: {
        1: 'A copper anode replaces the copper ions that are deposited. Graphite cannot do this, so the solution is gradually used up.',
        2: 'The copper ions already in the solution are deposited on the key at first. The anode is not the direct source of the deposit.',
        3: 'Graphite is inert in this cell. Water is oxidized at its surface instead.'
      },
      hints: ['What is oxidized at an inert anode in copper(II) sulfate solution?', 'Is anything replacing the copper ions deposited on the key?'],
      solution: '<p>At an inert anode water is oxidized: ' + c('2H2O -> O2 + 4H^+ + 4e-') + '. Copper ions are still deposited on the key, but nothing replaces them, so their concentration (and the blue colour) falls and the solution becomes acidic.</p>'
    },
    {
      id: 'r3-2h-q042', level: 'ahl', tier: 'exam', type: 'order', marks: 1, syllabus: 'Reactivity 3.2.16',
      stem: '<p>Put these steps for silver-plating a metal spoon in a sensible order.</p>',
      options: [
        'Clean and degrease the spoon so the coating will stick.',
        'Connect the spoon to the negative terminal and a silver bar to the positive terminal.',
        'Dip both electrodes into aqueous silver nitrate.',
        'Pass a small direct current for a measured time.',
        'Remove the spoon, rinse it with water and dry it.'
      ],
      hints: ['The surface must be ready before any metal is deposited.', 'Current flows only once the circuit is complete through the electrolyte.'],
      solution: '<p>Clean → connect (spoon = cathode, silver = anode) → immerse in silver nitrate solution → pass a small current → rinse and dry. A small current gives an even coating that sticks well.</p>'
    }
  ]);
})();
