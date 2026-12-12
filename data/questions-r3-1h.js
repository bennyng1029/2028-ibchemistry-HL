/* ==========================================================================
   Question bank: Reactivity 3.1 Proton transfer reactions — Additional HL (r3-1h)
   45 original questions, all level 'ahl' (understandings 3.1.9–3.1.17).
   Schema and rules: docs/AUTHORING.md.
   Values: Kw = 1.00 × 10^-14 at 298 K; pH + pOH = 14.00 at 298 K.
   Every pKa / pKb used is GIVEN in the stem (values agree with the data booklet
   table as recorded in docs/research/syllabus-reactivity3.md, section 4d).
   pH answers to 2 d.p. (tolerance ±0.02); Ka / Kb to 2–3 s.f. (tolerance 2 %).
   Every number was recomputed in node by the writer (scratchpad r31h/nums*.js).
   ========================================================================== */
(function () {
  'use strict';
  function m(line) { return '<div class="worked__math">' + line + '</div>'; }
  function c(f) { return '<span class="chem">' + f + '</span>'; }
  function u(x) { return '<span class="unit">' + x + '</span>'; }
  function E(a, b) { return a + ' × 10<sup>' + String(b).replace('-', '−') + '</sup>'; }
  var MD = u('mol dm-3');
  var Ka = '<i>K</i><sub>a</sub>', Kb = '<i>K</i><sub>b</sub>', pKa = 'p<i>K</i><sub>a</sub>', pKb = 'p<i>K</i><sub>b</sub>', Kw = '<i>K</i><sub>w</sub>';
  var PH = { abs: 0.02 };

  S1.questions.register('r3-1h', [

    /* ---------------------------------------------------------------- 3.1.9 pOH */
    {
      id: 'r3-1h-q001', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1, syllabus: 'Reactivity 3.1.9',
      stem: '<p>A solution at 298 K has a pH of 9.40. What is its pOH?</p>',
      options: ['4.60', '9.40', '23.40', E('3.98', -10)],
      answer: 0,
      misconception: {
        1: 'pH and pOH are only equal in a neutral solution (both 7.00). This solution is alkaline, so its pOH is below 7.',
        2: 'pH and pOH add up to 14.00 at 298 K. They are not added to 14 to give pOH.',
        3: 'That is [H<sup>+</sup>] = 10<sup>−9.40</sup>, a concentration. pOH is a number on a log scale, like pH.'
      },
      hints: ['At 298 K, pH + pOH = 14.00.'],
      solution: m('pOH = 14.00 − pH = 14.00 − 9.40 = <b>4.60</b>')
    },
    {
      id: 'r3-1h-q002', level: 'ahl', tier: 'foundation', type: 'numeric', marks: 1, syllabus: 'Reactivity 3.1.9',
      stem: '<p>Calculate the pOH of 0.0050 ' + MD + ' potassium hydroxide, ' + c('KOH') + ', at 298 K. Give your answer to 2 decimal places.</p>',
      answer: 2.3010, tolerance: PH,
      hints: ['KOH is a strong base: it is fully ionized, so [OH<sup>−</sup>] equals the concentration of KOH.', 'pOH = −log[OH<sup>−</sup>].'],
      solution: m('[OH<sup>−</sup>] = 0.0050 ' + MD) + m('pOH = −log(0.0050) = <b>2.30</b>') + '<p>The pH is then 14.00 − 2.30 = 11.70.</p>'
    },
    {
      id: 'r3-1h-q003', level: 'ahl', tier: 'foundation', type: 'numeric', marks: 2, syllabus: 'Reactivity 3.1.9',
      stem: '<p>A cleaning solution has [OH<sup>−</sup>] = ' + E('2.5', -4) + ' ' + MD + ' at 298 K. Calculate its pH, to 2 decimal places.</p>',
      answer: 10.3979, tolerance: PH,
      hints: ['Find pOH first, from [OH<sup>−</sup>].', 'Then use pH + pOH = 14.00.'],
      solution: m('pOH = −log(' + E('2.5', -4) + ') = 3.602') + m('pH = 14.00 − 3.602 = <b>10.40</b>')
    },
    {
      id: 'r3-1h-q031', level: 'ahl', tier: 'exam', type: 'mcq', marks: 1, syllabus: 'Reactivity 3.1.9',
      stem: '<p>The pH of a solution at 298 K is 2.70. What is [OH<sup>−</sup>] in the solution, in ' + MD + '?</p>',
      options: [E('2.0', -3), E('5.0', -12), E('5.0', -3), '11.30'],
      answer: 1,
      misconception: {
        0: 'That is [H<sup>+</sup>] = 10<sup>−2.70</sup>. An acidic solution has a very small [OH<sup>−</sup>].',
        2: 'Check the power of ten: pOH is 11.30, so [OH<sup>−</sup>] = 10<sup>−11.30</sup>, not 10<sup>−2.30</sup>.',
        3: '11.30 is the pOH, not the concentration. Convert it with [OH<sup>−</sup>] = 10<sup>−pOH</sup>.'
      },
      hints: ['First find the pOH.', '[OH<sup>−</sup>] = 10<sup>−pOH</sup>.'],
      solution: m('pOH = 14.00 − 2.70 = 11.30') + m('[OH<sup>−</sup>] = 10<sup>−11.30</sup> = <b>' + E('5.0', -12) + ' ' + MD + '</b>') +
        '<p>Check: [H<sup>+</sup>] × [OH<sup>−</sup>] = (' + E('2.0', -3) + ')(' + E('5.0', -12) + ') = ' + E('1.0', -14) + ' = ' + Kw + '.</p>'
    },

    /* ---------------------------------------------------------------- 3.1.10 Ka, Kb, pKa, pKb */
    {
      id: 'r3-1h-q004', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1, syllabus: 'Reactivity 3.1.10',
      stem: '<p>Data for four weak acids are given. Which is the <strong>strongest</strong> acid?</p>',
      options: ['Acid W: ' + pKa + ' = 4.20', 'Acid X: ' + Ka + ' = ' + E('1.8', -4), 'Acid Y: ' + pKa + ' = 4.87', 'Acid Z: ' + Ka + ' = ' + E('6.3', -6)],
      answer: 1,
      misconception: {
        0: 'Convert before you compare. ' + Ka + ' = ' + E('1.8', -4) + ' is a p' + '<i>K</i><sub>a</sub> of 3.74, which is smaller than 4.20.',
        2: 'A larger p' + '<i>K</i><sub>a</sub> means a weaker acid, not a stronger one. pKa = −log Ka, so the scale runs the other way.',
        3: 'Z has the smallest ' + Ka + ' (p<i>K</i><sub>a</sub> 5.20), so it is the weakest acid here.'
      },
      hints: ['Put all four on the same scale: p<i>K</i><sub>a</sub> = −log <i>K</i><sub>a</sub>.', 'Stronger acid: larger <i>K</i><sub>a</sub>, smaller p<i>K</i><sub>a</sub>.'],
      solution: '<p>Convert: X has p' + '<i>K</i><sub>a</sub> = −log(' + E('1.8', -4) + ') = 3.74; Z has p<i>K</i><sub>a</sub> = 5.20. The order of p<i>K</i><sub>a</sub> is X 3.74 &lt; W 4.20 &lt; Y 4.87 &lt; Z 5.20. The smallest p<i>K</i><sub>a</sub> is the strongest acid: <b>X</b>.</p>'
    },
    {
      id: 'r3-1h-q005', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1, syllabus: 'Reactivity 3.1.10',
      stem: '<p>Which is the acid dissociation constant expression for methanoic acid, ' + c('HCOOH') + '?</p>',
      options: [
        Ka + ' = [HCOO<sup>−</sup>][H<sup>+</sup>] / [HCOOH]',
        Ka + ' = [HCOOH] / [HCOO<sup>−</sup>][H<sup>+</sup>]',
        Ka + ' = [HCOO<sup>−</sup>][H<sup>+</sup>]',
        Ka + ' = [HCOO<sup>−</sup>][H<sup>+</sup>] / [HCOOH][H<sub>2</sub>O]'
      ],
      answer: 0,
      misconception: {
        1: 'This is upside down. Products of the ionization go on top: ' + c('HCOOH <=> H+ + HCOO-') + '.',
        2: 'The concentration of the un-ionized acid must be on the bottom of the expression.',
        3: 'Water is the solvent. Its concentration is almost constant and is not written in the expression.'
      },
      hints: ['Write the ionization first: ' + c('HCOOH <=> H+ + HCOO-') + '.'],
      solution: '<p>' + c('HCOOH(aq) <=> H+(aq) + HCOO-(aq)') + '</p>' + m(Ka + ' = [H<sup>+</sup>][HCOO<sup>−</sup>] / [HCOOH]')
    },
    {
      id: 'r3-1h-q013', level: 'ahl', tier: 'foundation', type: 'order', marks: 1, syllabus: 'Reactivity 3.1.10',
      stem: '<p>Put these bases in order of strength, <strong>weakest first</strong>. The values are given.</p>',
      options: ['phenylamine, p<i>K</i><sub>b</sub> = 9.13', 'pyridine, <i>K</i><sub>b</sub> = ' + E('1.7', -9), 'ammonia, p<i>K</i><sub>b</sub> = 4.75', 'methylamine, <i>K</i><sub>b</sub> = ' + E('4.6', -4)],
      hints: ['Convert the <i>K</i><sub>b</sub> values to p<i>K</i><sub>b</sub> = −log <i>K</i><sub>b</sub>.', 'Weaker base: smaller <i>K</i><sub>b</sub>, larger p<i>K</i><sub>b</sub>.'],
      solution: '<p>p<i>K</i><sub>b</sub> values: phenylamine 9.13, pyridine 8.77, ammonia 4.75, methylamine 3.34. Weakest base has the largest p<i>K</i><sub>b</sub>: phenylamine &lt; pyridine &lt; ammonia &lt; methylamine.</p>'
    },
    {
      id: 'r3-1h-q014', level: 'ahl', tier: 'exam', type: 'numeric', marks: 3, syllabus: 'Reactivity 3.1.10',
      stem: '<p>Calculate the pH of 0.200 ' + MD + ' methanoic acid, ' + c('HCOOH') + '. ' + pKa + '(HCOOH) = 3.75. State one assumption you make.</p><p>Enter the pH to 2 decimal places.</p>',
      answer: 2.2245, tolerance: PH,
      hints: [Ka + ' = 10<sup>−3.75</sup>. Write the ' + Ka + ' expression with [H<sup>+</sup>] = [HCOO<sup>−</sup>].', 'Assume [HCOOH] ≈ 0.200 ' + MD + ', so [H<sup>+</sup>]<sup>2</sup> = ' + Ka + ' × 0.200.'],
      solution: m(Ka + ' = 10<sup>−3.75</sup> = ' + E('1.778', -4)) + m('[H<sup>+</sup>]<sup>2</sup> = ' + E('1.778', -4) + ' × 0.200 = ' + E('3.557', -5)) +
        m('[H<sup>+</sup>] = ' + E('5.964', -3) + ' ' + MD) + m('pH = −log(' + E('5.964', -3) + ') = <b>2.22</b>') +
        '<p>Assumptions: the ionization is so small that [HCOOH] at equilibrium ≈ 0.200 ' + MD + ' (here 3 % ionizes); [H<sup>+</sup>] = [HCOO<sup>−</sup>] (H<sup>+</sup> from water is negligible).</p>'
    },
    {
      id: 'r3-1h-q015', level: 'ahl', tier: 'exam', type: 'numeric', marks: 2, syllabus: 'Reactivity 3.1.10',
      stem: '<p>A 0.150 ' + MD + ' solution of a weak monoprotic acid, HA, has a pH of 2.85. Calculate ' + Ka + ' for HA.</p>',
      answer: 1.3302e-5, tolerance: '2%', sigfigs: [2, 3], unit: 'mol dm-3',
      hints: ['[H<sup>+</sup>] = 10<sup>−2.85</sup>, and [A<sup>−</sup>] = [H<sup>+</sup>].', Ka + ' = [H<sup>+</sup>]<sup>2</sup> / 0.150. Do not forget to square.'],
      solution: m('[H<sup>+</sup>] = 10<sup>−2.85</sup> = ' + E('1.413', -3) + ' ' + MD) + m(Ka + ' = (' + E('1.413', -3) + ')<sup>2</sup> / 0.150 = <b>' + E('1.33', -5) + '</b>') +
        '<p>[HA] is taken as 0.150 ' + MD + ', because under 1 % of it ionizes.</p>'
    },
    {
      id: 'r3-1h-q016', level: 'ahl', tier: 'exam', type: 'numeric', marks: 3, syllabus: 'Reactivity 3.1.10',
      stem: '<p>Calculate the pH of 0.0500 ' + MD + ' aqueous ammonia at 298 K. ' + pKb + '(' + c('NH3') + ') = 4.75. Give the pH to 2 decimal places.</p>',
      answer: 10.9745, tolerance: PH,
      hints: ['Use ' + Kb + ': ' + c('NH3 + H2O <=> NH4+ + OH-') + ', with [NH<sub>4</sub><sup>+</sup>] = [OH<sup>−</sup>].', 'Find [OH<sup>−</sup>], then pOH, then pH = 14.00 − pOH.'],
      solution: m(Kb + ' = 10<sup>−4.75</sup> = ' + E('1.778', -5)) + m('[OH<sup>−</sup>] = √(' + E('1.778', -5) + ' × 0.0500) = ' + E('9.43', -4) + ' ' + MD) +
        m('pOH = 3.03') + m('pH = 14.00 − 3.03 = <b>10.97</b>') + '<p>A common slip is to stop at the pOH, or to treat [OH<sup>−</sup>] as [H<sup>+</sup>].</p>'
    },
    {
      id: 'r3-1h-q017', level: 'ahl', tier: 'exam', type: 'mcq', marks: 1, syllabus: 'Reactivity 3.1.11',
      stem: '<p>' + pKa + '(HCOOH) = 3.75 and ' + pKa + '(CH<sub>3</sub>COOH) = 4.76. Which statement is correct?</p>',
      options: [
        'Ethanoate, ' + c('CH3COO-') + ', is a stronger base than methanoate, ' + c('HCOO-') + '.',
        'Methanoate is a stronger base than ethanoate, because methanoic acid is the stronger acid.',
        'Both conjugate bases have the same strength, because both acids are weak.',
        'Ethanoate is a stronger base, because ethanoic acid has the larger ' + Ka + '.'
      ],
      answer: 0,
      misconception: {
        1: 'It is the other way round. The stronger the acid, the weaker its conjugate base, because ' + Ka + ' × ' + Kb + ' = ' + Kw + '.',
        2: 'Weak acids differ in strength, so their conjugate bases differ too. Use p<i>K</i><sub>b</sub> = 14.00 − p<i>K</i><sub>a</sub>.',
        3: 'The conclusion is right but the reason is wrong: ethanoic acid has the larger p<i>K</i><sub>a</sub>, so the <em>smaller</em> ' + Ka + '.'
      },
      hints: ['p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00 for a conjugate pair.'],
      solution: '<p>p<i>K</i><sub>b</sub>(HCOO<sup>−</sup>) = 14.00 − 3.75 = 10.25; p<i>K</i><sub>b</sub>(CH<sub>3</sub>COO<sup>−</sup>) = 14.00 − 4.76 = 9.24. The smaller p<i>K</i><sub>b</sub> belongs to ethanoate, so ethanoate is the stronger base. Ethanoic acid is the weaker acid, so its conjugate base is stronger.</p>'
    },

    /* ---------------------------------------------------------------- 3.1.11 Ka × Kb = Kw */
    {
      id: 'r3-1h-q006', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1, syllabus: 'Reactivity 3.1.11',
      stem: '<p>The conjugate acid of a weak base B has ' + pKa + ' = 10.64 at 298 K. What is ' + pKb + ' of B?</p>',
      options: ['3.36', '10.64', '24.64', E('2.3', -11)],
      answer: 0,
      misconception: {
        1: 'p<i>K</i><sub>a</sub> and p<i>K</i><sub>b</sub> of a conjugate pair are only equal if both are 7.00. Here they add up to 14.00.',
        2: 'p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00, so subtract from 14.00, do not add.',
        3: 'That is ' + Ka + ' = 10<sup>−10.64</sup>, not a p<i>K</i><sub>b</sub>.'
      },
      hints: ['For a conjugate pair at 298 K: p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00.'],
      solution: m('p<i>K</i><sub>b</sub> = 14.00 − 10.64 = <b>3.36</b>')
    },
    {
      id: 'r3-1h-q018', level: 'ahl', tier: 'exam', type: 'numeric', marks: 2, syllabus: 'Reactivity 3.1.11',
      stem: '<p>Benzoic acid, ' + c('C6H5COOH') + ', has ' + pKa + ' = 4.20. Calculate ' + Kb + ' of the benzoate ion, ' + c('C6H5COO-') + ', at 298 K.</p>',
      answer: 1.5849e-10, tolerance: '2%', sigfigs: [2, 3],
      hints: ['p<i>K</i><sub>b</sub> = 14.00 − p<i>K</i><sub>a</sub>.', Kb + ' = 10<sup>−p<i>K</i><sub>b</sub></sup>.'],
      solution: m(pKb + ' = 14.00 − 4.20 = 9.80') + m(Kb + ' = 10<sup>−9.80</sup> = <b>' + E('1.58', -10) + '</b>') +
        '<p>Or: ' + Ka + ' = 10<sup>−4.20</sup> = ' + E('6.31', -5) + ', and ' + Kb + ' = ' + Kw + ' / ' + Ka + ' = ' + E('1.00', -14) + ' / ' + E('6.31', -5) + ' = ' + E('1.58', -10) + '.</p>'
    },

    /* ---------------------------------------------------------------- 3.1.12 salts */
    {
      id: 'r3-1h-q007', level: 'ahl', tier: 'foundation', type: 'multi', marks: 2, syllabus: 'Reactivity 3.1.12',
      stem: '<p>Which of these salts give an aqueous solution with a pH <strong>greater than 7</strong> at 298 K? Select all that apply.</p>',
      options: ['sodium ethanoate, ' + c('CH3COONa'), 'sodium carbonate, ' + c('Na2CO3'), 'ammonium chloride, ' + c('NH4Cl'), 'sodium chloride, ' + c('NaCl'), 'sodium hydrogencarbonate, ' + c('NaHCO3')],
      answer: [0, 1, 4],
      misconception: {
        2: 'NH<sub>4</sub><sup>+</sup> is the conjugate acid of a weak base. It donates H<sup>+</sup> to water, so the solution is acidic.',
        3: 'Na<sup>+</sup> and Cl<sup>−</sup> come from a strong base and a strong acid. Neither reacts with water, so the solution is neutral.'
      },
      hints: ['Ask for each ion: is it the conjugate of a weak acid or a weak base? Only those ions react with water.', 'Anions of weak acids (CH<sub>3</sub>COO<sup>−</sup>, CO<sub>3</sub><sup>2−</sup>, HCO<sub>3</sub><sup>−</sup>) accept H<sup>+</sup> from water and make OH<sup>−</sup>.'],
      solution: '<p>CH<sub>3</sub>COO<sup>−</sup>, CO<sub>3</sub><sup>2−</sup> and HCO<sub>3</sub><sup>−</sup> are conjugate bases of weak acids. Each accepts a proton from water and releases OH<sup>−</sup>, so these solutions are alkaline. NaHCO<sub>3</sub>(aq) is only weakly alkaline. NH<sub>4</sub>Cl is acidic and NaCl is neutral.</p>'
    },
    {
      id: 'r3-1h-q008', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1, syllabus: 'Reactivity 3.1.12',
      stem: '<p>Which equation shows why a solution of ammonium chloride is acidic?</p>',
      options: [
        c('NH4+(aq) + H2O(l) <=> NH3(aq) + H3O+(aq)'),
        c('NH4Cl(aq) -> NH4+(aq) + Cl-(aq)'),
        c('Cl-(aq) + H2O(l) <=> HCl(aq) + OH-(aq)'),
        c('NH3(aq) + H2O(l) <=> NH4+(aq) + OH-(aq)')
      ],
      answer: 0,
      misconception: {
        1: 'This only shows the salt dissolving into ions. It produces no H<sup>+</sup>, so it cannot explain the acidity.',
        2: 'Cl<sup>−</sup> is the conjugate base of a strong acid. It is too weak a base to take a proton from water. (This equation would also make the solution alkaline.)',
        3: 'This is ammonia acting as a base. It makes OH<sup>−</sup>, not H<sub>3</sub>O<sup>+</sup>.'
      },
      hints: ['Which ion is the conjugate of a weak species? That ion reacts with water.'],
      solution: '<p>NH<sub>4</sub><sup>+</sup> is the conjugate acid of the weak base NH<sub>3</sub>. It donates a proton to water: ' + c('NH4+ + H2O <=> NH3 + H3O+') + '. The H<sub>3</sub>O<sup>+</sup> lowers the pH below 7.</p>'
    },
    {
      id: 'r3-1h-q019', level: 'ahl', tier: 'exam', type: 'short', marks: 2, syllabus: 'Reactivity 3.1.12',
      stem: '<p>A solution of sodium carbonate, ' + c('Na2CO3') + ', has a pH of about 11. Explain this, with an equation.</p>',
      answer: '<p>' + c('CO3^2-(aq) + H2O(l) <=> HCO3-(aq) + OH-(aq)') + '. The carbonate ion is the conjugate base of a weak acid (HCO<sub>3</sub><sup>−</sup>). It accepts a proton from water, which releases OH<sup>−</sup> ions, so [OH<sup>−</sup>] &gt; [H<sup>+</sup>]. Na<sup>+</sup> does not react with water.</p>',
      markscheme: [
        'Equation: CO<sub>3</sub><sup>2−</sup> + H<sub>2</sub>O ⇌ HCO<sub>3</sub><sup>−</sup> + OH<sup>−</sup> (water must be a reactant; equilibrium or single arrow accepted).',
        'CO<sub>3</sub><sup>2−</sup> is a (Brønsted–Lowry) base / conjugate base of a weak acid that accepts a proton from water, producing OH<sup>−</sup> ions (so [OH<sup>−</sup>] &gt; [H<sup>+</sup>]).'
      ],
      hints: ['Which ion comes from a weak acid?', 'Show that ion taking H<sup>+</sup> from H<sub>2</sub>O.'],
      solution: '<p>The carbonate ion hydrolyses: it accepts a proton from water. ' + c('CO3^2- + H2O <=> HCO3- + OH-') + '. The OH<sup>−</sup> produced makes the solution alkaline. Do not write H<sup>+</sup> as a product: a carbonate cannot make the solution acidic.</p>'
    },
    {
      id: 'r3-1h-q020', level: 'ahl', tier: 'exam', type: 'mcq', marks: 1, syllabus: 'Reactivity 3.1.12',
      stem: '<p>Solutions of four salts have the same concentration. Which solution has the <strong>lowest</strong> pH? (' + pKa + ' values: HCOOH 3.75, CH<sub>3</sub>COOH 4.76; ' + pKb + '(' + c('NH3') + ') = 4.75)</p>',
      options: ['NH<sub>4</sub>NO<sub>3</sub>', 'KNO<sub>3</sub>', 'HCOONa', 'CH<sub>3</sub>COONa'],
      answer: 0,
      misconception: {
        1: 'K<sup>+</sup> and NO<sub>3</sub><sup>−</sup> come from a strong base and a strong acid, so this solution is neutral (pH 7). One of the others is acidic.',
        2: 'HCOO<sup>−</sup> is a base: it makes the solution alkaline, so its pH is above 7.',
        3: 'CH<sub>3</sub>COO<sup>−</sup> is a base, slightly stronger than HCOO<sup>−</sup>, so this solution has the highest pH of the four.'
      },
      hints: ['Decide for each salt: acidic, neutral or alkaline?'],
      solution: '<p>NH<sub>4</sub><sup>+</sup> (conjugate acid of a weak base) donates H<sup>+</sup> to water: acidic. KNO<sub>3</sub>: neutral. HCOONa and CH<sub>3</sub>COONa: alkaline. Lowest pH: <b>NH<sub>4</sub>NO<sub>3</sub></b>.</p>'
    },
    {
      id: 'r3-1h-q034', level: 'ahl', tier: 'challenge', type: 'numeric', marks: 3, syllabus: 'Reactivity 3.1.12',
      stem: '<p>Calculate the pH of 0.150 ' + MD + ' ammonium chloride, ' + c('NH4Cl') + ', at 298 K. ' + pKb + '(' + c('NH3') + ') = 4.75. Give the pH to 2 decimal places.</p>',
      answer: 5.0370, tolerance: PH,
      hints: ['NH<sub>4</sub><sup>+</sup> is a weak acid. Find its p' + '<i>K</i><sub>a</sub> from p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00.', 'Then treat it exactly like a weak acid: [H<sup>+</sup>] = √(' + Ka + ' × 0.150).'],
      solution: m(pKa + '(NH<sub>4</sub><sup>+</sup>) = 14.00 − 4.75 = 9.25') + m(Ka + ' = 10<sup>−9.25</sup> = ' + E('5.62', -10)) +
        m('[H<sup>+</sup>] = √(' + E('5.62', -10) + ' × 0.150) = ' + E('9.18', -6) + ' ' + MD) + m('pH = <b>5.04</b>')
    },
    {
      id: 'r3-1h-q041', level: 'ahl', tier: 'challenge', type: 'numeric', marks: 3, syllabus: 'Reactivity 3.1.11',
      stem: '<p>A 0.100 ' + MD + ' solution of the sodium salt NaA of a weak acid HA has a pH of 8.60 at 298 K. Calculate ' + Ka + ' of HA.</p>',
      answer: 6.3096e-5, tolerance: '2%', sigfigs: [2, 3],
      hints: ['A<sup>−</sup> + H<sub>2</sub>O ⇌ HA + OH<sup>−</sup>. Find [OH<sup>−</sup>] from the pH, then ' + Kb + ' of A<sup>−</sup>.', 'Finally ' + Ka + ' = ' + Kw + ' / ' + Kb + '.'],
      solution: m('pOH = 14.00 − 8.60 = 5.40, so [OH<sup>−</sup>] = 10<sup>−5.40</sup> = ' + E('3.98', -6) + ' ' + MD) +
        m(Kb + '(A<sup>−</sup>) = (' + E('3.98', -6) + ')<sup>2</sup> / 0.100 = ' + E('1.58', -10)) +
        m(Ka + '(HA) = ' + E('1.00', -14) + ' / ' + E('1.58', -10) + ' = <b>' + E('6.31', -5) + '</b>') +
        '<p>This is p<i>K</i><sub>a</sub> = 4.20, the value for benzoic acid.</p>'
    },

    /* ---------------------------------------------------------------- 3.1.13 pH curves */
    {
      id: 'r3-1h-q009', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1, syllabus: 'Reactivity 3.1.13',
      stem: '<p>Ethanoic acid is titrated with sodium hydroxide solution. What is the pH at the equivalence point?</p>',
      options: ['greater than 7', 'exactly 7', 'less than 7', 'equal to the ' + pKa + ' of ethanoic acid'],
      answer: 0,
      misconception: {
        1: 'Only a strong acid–strong base titration reaches equivalence at pH 7. Here the flask then holds sodium ethanoate, which is basic.',
        2: 'A pH below 7 at equivalence is typical of a strong acid with a weak base, where the salt contains NH<sub>4</sub><sup>+</sup>.',
        3: 'pH = p<i>K</i><sub>a</sub> at the <em>half</em>-equivalence point, when half of the acid has been neutralized.'
      },
      hints: ['At equivalence the flask holds only the salt, CH<sub>3</sub>COONa, and water. Is that salt acidic, neutral or basic?'],
      solution: '<p>At equivalence the solution contains CH<sub>3</sub>COO<sup>−</sup>, a weak base: ' + c('CH3COO- + H2O <=> CH3COOH + OH-') + '. So the pH is above 7 (about 8.7 for 0.1 ' + MD + ' solutions).</p>'
    },
    {
      id: 'r3-1h-q021', level: 'ahl', tier: 'exam', type: 'mcq', marks: 1, syllabus: 'Reactivity 3.1.13',
      stem: '<p>A pH curve starts at pH 1.0. The pH changes sharply from about 3 to about 7 at the equivalence point, which is at pH 5.3. After equivalence the pH levels off at about 9. Which titration does it show?</p>',
      options: ['A weak base added to a strong acid', 'A strong base added to a strong acid', 'A strong base added to a weak acid', 'A weak base added to a weak acid'],
      answer: 0,
      misconception: {
        1: 'With a strong base the equivalence point would be at pH 7 and the final pH would be about 12–13.',
        2: 'A weak acid starts near pH 3, not pH 1, and its equivalence point is above 7.',
        3: 'A weak acid would start near pH 3, and a weak acid–weak base curve has no sharp jump at all.'
      },
      hints: ['The start tells you about the acid in the flask. The level reached at the end tells you about the base.', 'Equivalence below 7 means the salt formed is acidic.'],
      solution: '<p>Start at pH 1.0: a strong acid in the flask. Equivalence at 5.3 (below 7) and a final pH of only about 9: the base is weak (the excess NH<sub>3</sub> and NH<sub>4</sub><sup>+</sup> form a buffer). So it is a <b>weak base added to a strong acid</b>.</p>'
    },
    {
      id: 'r3-1h-q022', level: 'ahl', tier: 'exam', type: 'numeric', marks: 2, syllabus: 'Reactivity 3.1.13',
      stem: '<p>20.0 ' + u('cm3') + ' of a weak monoprotic acid is titrated with sodium hydroxide. The equivalence point is at 16.40 ' + u('cm3') + '. After 8.20 ' + u('cm3') + ' of the alkali has been added, the pH is 4.87.</p><p>Determine ' + Ka + ' of the acid.</p>',
      answer: 1.349e-5, tolerance: '2%', sigfigs: [2, 3],
      hints: ['8.20 ' + u('cm3') + ' is exactly half of 16.40 ' + u('cm3') + '. What is special about that point?', 'At half-equivalence, [HA] = [A<sup>−</sup>], so pH = p<i>K</i><sub>a</sub>.'],
      solution: m('8.20 = ½ × 16.40, so this is the half-equivalence point: p<i>K</i><sub>a</sub> = pH = 4.87') + m(Ka + ' = 10<sup>−4.87</sup> = <b>' + E('1.35', -5) + '</b>') +
        '<p>Why: half of the HA has become A<sup>−</sup>, so [HA] = [A<sup>−</sup>] and ' + Ka + ' = [H<sup>+</sup>][A<sup>−</sup>]/[HA] = [H<sup>+</sup>].</p>'
    },
    {
      id: 'r3-1h-q023', level: 'ahl', tier: 'exam', type: 'multi', marks: 2, syllabus: 'Reactivity 3.1.13',
      stem: '<p>Which statements describe the pH curve when 0.10 ' + MD + ' sodium hydroxide is added to 25 ' + u('cm3') + ' of 0.10 ' + MD + ' ethanoic acid? Select all that apply.</p>',
      options: [
        'The initial pH is higher than for 0.10 ' + MD + ' hydrochloric acid.',
        'There is a buffer region before the equivalence point.',
        'The pH at the equivalence point is 7.',
        'The pH halfway to the equivalence point equals the ' + pKa + ' of ethanoic acid.',
        'The steep section at equivalence is longer than for hydrochloric acid.'
      ],
      answer: [0, 1, 3],
      misconception: {
        2: 'The salt formed, sodium ethanoate, is basic, so the equivalence point is above 7 (about 8.7).',
        4: 'The steep section is shorter: it starts higher, around pH 7, because of the buffer before it.'
      },
      hints: ['A weak acid is only slightly ionized at the start.', 'Think about what is in the flask halfway, and at the end.'],
      solution: '<p>Correct: higher starting pH (about 2.9, weak acid); a buffer region (ethanoic acid and ethanoate both present); pH = p<i>K</i><sub>a</sub> at half-equivalence. Wrong: equivalence is above 7, and the vertical section is shorter (about pH 7 to 11) than for a strong acid (about 3 to 11).</p>'
    },
    {
      id: 'r3-1h-q035', level: 'ahl', tier: 'challenge', type: 'short', marks: 4, syllabus: 'Reactivity 3.1.13',
      stem: '<p>25.0 ' + u('cm3') + ' of 0.100 ' + MD + ' aqueous ammonia is titrated with 0.100 ' + MD + ' hydrochloric acid. ' + pKb + '(' + c('NH3') + ') = 4.75.</p><p>Describe the main features of the pH curve. Include the approximate initial pH, the volume and pH region of the equivalence point, the buffer region, and the pH at half-equivalence.</p>',
      answer: '<p>The curve falls as acid is added. Initial pH about 11.1 (weak base). Buffer region from a few cm<sup>3</sup> to about 22 ' + u('cm3') + ', where NH<sub>3</sub> and NH<sub>4</sub><sup>+</sup> are both present. At 12.5 ' + u('cm3') + ' (half-equivalence), pOH = p<i>K</i><sub>b</sub> = 4.75, so pH = 9.25. Equivalence at 25.0 ' + u('cm3') + ', at a pH below 7 (about 5.3), because NH<sub>4</sub><sup>+</sup> is acidic. After equivalence the pH falls towards about 1.5–2 (excess strong acid).</p>',
      markscheme: [
        'Starts at about pH 11 (weak base, accept 10.5–11.5) and the pH falls.',
        'Equivalence point at 25.0 cm<sup>3</sup> with pH below 7 (accept about 5–5.5).',
        'Buffer region before equivalence (NH<sub>3</sub>/NH<sub>4</sub><sup>+</sup> both present).',
        'At 12.5 cm<sup>3</sup>, pOH = p<i>K</i><sub>b</sub> = 4.75, so pH ≈ 9.25.'
      ],
      hints: ['Equal concentrations and 1:1 reaction: equivalence at the same volume as in the flask.', 'At half-equivalence, [NH<sub>3</sub>] = [NH<sub>4</sub><sup>+</sup>], so pOH = p<i>K</i><sub>b</sub>.'],
      solution: '<p>Initial pH: [OH<sup>−</sup>] = √(10<sup>−4.75</sup> × 0.100) = ' + E('1.33', -3) + ', pOH 2.88, pH 11.12. Half-equivalence (12.5 cm<sup>3</sup>): pH = 14.00 − 4.75 = 9.25. Equivalence (25.0 cm<sup>3</sup>): only NH<sub>4</sub>Cl, acidic, pH about 5.3. Then the curve levels off at about pH 1.5–2.</p>'
    },
    {
      id: 'r3-1h-q036', level: 'ahl', tier: 'challenge', type: 'numeric', marks: 4, syllabus: 'Reactivity 3.1.10',
      stem: '<p>25.00 ' + u('cm3') + ' of a weak monoprotic acid needs 21.50 ' + u('cm3') + ' of 0.120 ' + MD + ' sodium hydroxide to reach the equivalence point. The pH of the acid before any alkali was added was 2.92.</p><p>Calculate ' + Ka + ' of the acid.</p>',
      answer: 1.4006e-5, tolerance: '2%', sigfigs: [2, 3],
      hints: ['First find the concentration of the acid from the titration: <i>n</i>(NaOH) = <i>n</i>(HA).', 'Then [H<sup>+</sup>] = 10<sup>−2.92</sup> and ' + Ka + ' = [H<sup>+</sup>]<sup>2</sup> / [HA].'],
      solution: m('<i>n</i>(NaOH) = 0.120 × 0.02150 = ' + E('2.58', -3) + ' mol = <i>n</i>(HA)') + m('[HA] = ' + E('2.58', -3) + ' / 0.02500 = 0.1032 ' + MD) +
        m('[H<sup>+</sup>] = 10<sup>−2.92</sup> = ' + E('1.202', -3) + ' ' + MD) + m(Ka + ' = (' + E('1.202', -3) + ')<sup>2</sup> / 0.1032 = <b>' + E('1.40', -5) + '</b>')
    },

    /* ---------------------------------------------------------------- 3.1.14 indicators */
    {
      id: 'r3-1h-q010', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1, syllabus: 'Reactivity 3.1.14',
      stem: '<p>Which statement about an acid–base indicator, HIn, is correct?</p>',
      options: [
        'It is a weak acid, and HIn and In<sup>−</sup> have different colours.',
        'It is a strong acid that changes colour when it is neutralized.',
        'It changes colour at pH 7 in every titration.',
        'Its colour depends on its own concentration, not on the pH.'
      ],
      answer: 0,
      misconception: {
        1: 'An indicator must be a weak acid, so that both HIn and In<sup>−</sup> are present in an equilibrium that shifts with pH.',
        2: 'Each indicator changes colour at a pH close to its own p<i>K</i><sub>a</sub>, which can be far from 7 (methyl orange about 3.7, phenolphthalein about 9.6).',
        3: 'The colour depends on the ratio [In<sup>−</sup>]/[HIn], which is set by [H<sup>+</sup>].'
      },
      hints: ['Write the equilibrium HIn ⇌ H<sup>+</sup> + In<sup>−</sup>.'],
      solution: '<p>An indicator is a weak acid: ' + c('HIn <=> H+ + In-') + '. The two forms have different colours, and the position of the equilibrium depends on [H<sup>+</sup>].</p>'
    },
    {
      id: 'r3-1h-q025', level: 'ahl', tier: 'exam', type: 'short', marks: 3, syllabus: 'Reactivity 3.1.14',
      stem: '<p>Methyl orange is a weak acid, HIn. HIn is red and In<sup>−</sup> is yellow. Explain why methyl orange is red in a solution of pH 2 and yellow in a solution of pH 6.</p>',
      answer: '<p>' + c('HIn <=> H+ + In-') + '. At pH 2, [H<sup>+</sup>] is high, so the equilibrium shifts to the left: HIn (red) is the main form. At pH 6, [H<sup>+</sup>] is low (or OH<sup>−</sup> removes H<sup>+</sup>), so the equilibrium shifts to the right: In<sup>−</sup> (yellow) is the main form.</p>',
      markscheme: [
        'Equilibrium: HIn ⇌ H<sup>+</sup> + In<sup>−</sup>.',
        'At low pH / high [H<sup>+</sup>] the equilibrium lies to the left, so HIn / the red form is the main species.',
        'At high pH / low [H<sup>+</sup>] the equilibrium lies to the right, so In<sup>−</sup> / the yellow form is the main species.'
      ],
      hints: ['Write the equilibrium, then use Le Chatelier’s principle.'],
      solution: '<p>Increasing [H<sup>+</sup>] pushes the equilibrium to the left (more HIn). Decreasing [H<sup>+</sup>] pulls it to the right (more In<sup>−</sup>). The colour changes over about one pH unit either side of p<i>K</i><sub>a</sub> (3.7), where neither form dominates.</p>'
    },

    /* ---------------------------------------------------------------- 3.1.15 choosing an indicator */
    {
      id: 'r3-1h-q011', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1, syllabus: 'Reactivity 3.1.15',
      stem: '<p>Which statement best distinguishes the <strong>end point</strong> of a titration from its <strong>equivalence point</strong>?</p>',
      options: [
        'The end point is where the indicator changes colour; the equivalence point is where the amounts of acid and base match the equation.',
        'They are two names for the same point.',
        'The end point is where the pH is 7; the equivalence point is where the indicator changes colour.',
        'The end point is reached only when excess base has been added.'
      ],
      answer: 0,
      misconception: {
        1: 'They are different ideas. A good indicator makes them coincide, but a poor choice gives an end point far from equivalence.',
        2: 'Neither point has to be at pH 7. Only a strong acid–strong base equivalence point is at pH 7.',
        3: 'With a well-chosen indicator, the end point comes within a drop of equivalence, not with a large excess.'
      },
      hints: ['One point is about the indicator. The other is about the stoichiometry.'],
      solution: '<p>End point: the indicator changes colour (pH ≈ its p<i>K</i><sub>a</sub>). Equivalence point: stoichiometrically equivalent amounts of acid and base have reacted. A suitable indicator has its end point at the equivalence point.</p>'
    },
    {
      id: 'r3-1h-q024', level: 'ahl', tier: 'exam', type: 'mcq', marks: 1, syllabus: 'Reactivity 3.1.15',
      stem: '<p>Aqueous ammonia is titrated with hydrochloric acid. The equivalence point is at pH 5.3 and the steep section runs from about pH 7 to pH 3.5. Which indicator is most suitable?</p>',
      options: ['methyl red, range 4.4–6.2', 'phenolphthalein, range 8.3–10.0', 'phenol red, range 6.8–8.4', 'any indicator, because all of them change colour during the titration'],
      answer: 0,
      misconception: {
        1: 'Phenolphthalein changes colour in the buffer region, long before equivalence. It would give a titre that is far too small.',
        2: 'Most of the phenol red range lies above the steep section, so it would change colour before the equivalence point.',
        3: 'The colour must change exactly when the pH jumps at equivalence. An indicator that changes in the buffer region changes slowly and at the wrong volume.'
      },
      hints: ['Find the indicator whose range lies inside the steep section and includes the equivalence pH.'],
      solution: '<p>Methyl red changes between 4.4 and 6.2, inside the steep section (7 to 3.5) and around the equivalence pH of 5.3. So it changes colour within a drop of equivalence.</p>'
    },
    {
      id: 'r3-1h-q037', level: 'ahl', tier: 'challenge', type: 'mcq', marks: 1, syllabus: 'Reactivity 3.1.15',
      stem: '<p>A student titrates 25.0 ' + u('cm3') + ' of hydrochloric acid with sodium hydroxide twice: first with both solutions at 0.100 ' + MD + ', then with both at 0.00100 ' + MD + '. In the dilute titration the pH changes only from about 5.4 to 8.6 within 0.2 ' + u('cm3') + ' of equivalence. Which indicator is suitable for <strong>both</strong> titrations?</p>',
      options: ['bromothymol blue, p' + '<i>K</i><sub>a</sub> 7.0, range 6.0–7.6', 'methyl orange, p<i>K</i><sub>a</sub> 3.7, range 3.1–4.4', 'phenolphthalein, p<i>K</i><sub>a</sub> 9.6, range 8.3–10.0', 'none: an indicator cannot be used with dilute solutions'],
      answer: 0,
      misconception: {
        1: 'Methyl orange is fine for the 0.100 ' + MD + ' titration, but in the dilute one its p<i>K</i><sub>a</sub> (3.7) is below the steep section, so it changes too early.',
        2: 'Phenolphthalein works at 0.100 ' + MD + ', but its p<i>K</i><sub>a</sub> (9.6) is above the narrower steep section of the dilute titration.',
        3: 'The dilute titration still has a jump of about 3 pH units. An indicator with p<i>K</i><sub>a</sub> inside that jump works.'
      },
      hints: ['Dilution shortens the steep section at both ends, but it stays centred on pH 7.', 'Find the p<i>K</i><sub>a</sub> that lies inside 5.4–8.6.'],
      solution: '<p>Only bromothymol blue, with p<i>K</i><sub>a</sub> 7.0 and range 6.0–7.6, lies within the dilute steep section (5.4–8.6). It also lies inside the longer steep section of the concentrated titration (about 3.4–10.6).</p>'
    },

    /* ---------------------------------------------------------------- 3.1.16 buffers */
    {
      id: 'r3-1h-q012', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1, syllabus: 'Reactivity 3.1.16',
      stem: '<p>Which mixture is an acidic buffer solution?</p>',
      options: ['ethanoic acid and sodium ethanoate', 'hydrochloric acid and sodium chloride', 'ethanoic acid and sodium chloride', 'ammonia and ammonium chloride'],
      answer: 0,
      misconception: {
        1: 'HCl is a strong acid and Cl<sup>−</sup> is too weak a base to remove added H<sup>+</sup>. A buffer needs a weak acid and its conjugate base.',
        2: 'Cl<sup>−</sup> is not the conjugate base of ethanoic acid, and it cannot react with added H<sup>+</sup>.',
        3: 'This is a buffer, but a basic one (pH about 9). The question asks for an acidic buffer.'
      },
      hints: ['An acidic buffer contains a weak acid and its conjugate base, both in significant amounts.'],
      solution: '<p>Ethanoic acid (weak acid) with ethanoate ions (its conjugate base, from the salt) is an acidic buffer, pH around 4.8. NH<sub>3</sub>/NH<sub>4</sub>Cl is a basic buffer.</p>'
    },
    {
      id: 'r3-1h-q032', level: 'ahl', tier: 'exam', type: 'mcq', marks: 1, syllabus: 'Reactivity 3.1.16',
      stem: '<p>A buffer contains ammonia and ammonium chloride. A small amount of hydrochloric acid is added. Which equation shows how the buffer resists the change in pH?</p>',
      options: [c('NH3 + H+ -> NH4+'), c('NH4+ + OH- -> NH3 + H2O'), c('NH4+ + H+ -> NH5^2+'), c('Cl- + H+ -> HCl')],
      answer: 0,
      misconception: {
        1: 'This is how the buffer removes added OH<sup>−</sup>, not added acid.',
        2: 'NH<sub>4</sub><sup>+</sup> is already the acid form. It cannot accept another proton.',
        3: 'Cl<sup>−</sup> is the conjugate base of a strong acid. HCl does not stay un-ionized in water, so this reaction does not remove H<sup>+</sup>.'
      },
      hints: ['Which component of the buffer is a base?'],
      solution: '<p>The base form, NH<sub>3</sub>, removes the added H<sup>+</sup>: ' + c('NH3 + H+ -> NH4+') + '. There is a large reservoir of NH<sub>3</sub>, so [H<sup>+</sup>] hardly changes.</p>'
    },
    {
      id: 'r3-1h-q026', level: 'ahl', tier: 'exam', type: 'short', marks: 3, syllabus: 'Reactivity 3.1.16',
      stem: '<p>A buffer is made from ethanoic acid, ' + c('CH3COOH') + ', and sodium ethanoate, ' + c('CH3COONa') + '. Explain, with equations, how it resists a change in pH when a small amount of acid or of alkali is added.</p>',
      answer: '<p>Added acid: ' + c('CH3COO- + H+ -> CH3COOH') + '. Added alkali: ' + c('CH3COOH + OH- -> CH3COO- + H2O') + '. Both components are present in large amounts compared with what is added, so the ratio [CH<sub>3</sub>COO<sup>−</sup>]/[CH<sub>3</sub>COOH] changes only slightly, and so does the pH.</p>',
      markscheme: [
        'Added H<sup>+</sup> is removed by ethanoate: CH<sub>3</sub>COO<sup>−</sup> + H<sup>+</sup> → CH<sub>3</sub>COOH.',
        'Added OH<sup>−</sup> is removed by ethanoic acid: CH<sub>3</sub>COOH + OH<sup>−</sup> → CH<sub>3</sub>COO<sup>−</sup> + H<sub>2</sub>O.',
        'Large amounts / reservoir of both acid and conjugate base, so the ratio (and [H<sup>+</sup>] / pH) changes very little.'
      ],
      hints: ['One component deals with added H<sup>+</sup>, the other with added OH<sup>−</sup>.', 'Why is the change in pH so small?'],
      solution: '<p>Write one equation for each addition, then say why the pH barely moves: both forms are present in large amounts, so their ratio changes little. Do not write that the pH “stays constant”: a buffer only resists change.</p>'
    },
    {
      id: 'r3-1h-q039', level: 'ahl', tier: 'challenge', type: 'multi', marks: 2, syllabus: 'Reactivity 3.1.16',
      stem: '<p>All solutions are 0.100 ' + MD + '. Which mixtures form a buffer solution? Select all that apply.</p>',
      options: [
        '50 ' + u('cm3') + ' ethanoic acid + 25 ' + u('cm3') + ' sodium hydroxide',
        '50 ' + u('cm3') + ' ethanoic acid + 50 ' + u('cm3') + ' sodium hydroxide',
        '50 ' + u('cm3') + ' aqueous ammonia + 25 ' + u('cm3') + ' hydrochloric acid',
        '50 ' + u('cm3') + ' hydrochloric acid + 25 ' + u('cm3') + ' sodium hydroxide',
        '50 ' + u('cm3') + ' nitric acid + 50 ' + u('cm3') + ' sodium nitrate'
      ],
      answer: [0, 2],
      misconception: {
        1: 'Equal amounts react completely: all the acid becomes ethanoate, so there is no weak acid left. This is the equivalence point, not a buffer.',
        3: 'Both are strong. The mixture is just dilute HCl and NaCl, with no weak acid–conjugate base pair.',
        4: 'HNO<sub>3</sub> is a strong acid and NO<sub>3</sub><sup>−</sup> is not a useful base, so this cannot resist added acid.'
      },
      hints: ['A weak acid (or base) partly neutralized by a strong base (or acid) leaves both the weak species and its conjugate.', 'Work out what is left after the reaction in each mixture.'],
      solution: '<p>Mixture 1: 5.0 mmol CH<sub>3</sub>COOH + 2.5 mmol OH<sup>−</sup> → 2.5 mmol CH<sub>3</sub>COOH and 2.5 mmol CH<sub>3</sub>COO<sup>−</sup>: buffer. Mixture 3: 5.0 mmol NH<sub>3</sub> + 2.5 mmol H<sup>+</sup> → 2.5 mmol each of NH<sub>3</sub> and NH<sub>4</sub><sup>+</sup>: buffer. Mixture 2 has no acid left; mixtures 4 and 5 contain only strong species.</p>'
    },

    /* ---------------------------------------------------------------- 3.1.17 buffer pH */
    {
      id: 'r3-1h-q027', level: 'ahl', tier: 'exam', type: 'numeric', marks: 2, syllabus: 'Reactivity 3.1.17',
      stem: '<p>A buffer contains 0.250 ' + MD + ' ammonia and 0.400 ' + MD + ' ammonium chloride. ' + pKb + '(' + c('NH3') + ') = 4.75. Calculate the pH of the buffer at 298 K.</p>',
      answer: 9.0459, tolerance: PH,
      hints: [Kb + ' = [NH<sub>4</sub><sup>+</sup>][OH<sup>−</sup>]/[NH<sub>3</sub>]. Rearrange for [OH<sup>−</sup>], or use pOH = p<i>K</i><sub>b</sub> + log([NH<sub>4</sub><sup>+</sup>]/[NH<sub>3</sub>]).', 'Then pH = 14.00 − pOH.'],
      solution: m('pOH = 4.75 + log(0.400 / 0.250) = 4.75 + 0.204 = 4.954') + m('pH = 14.00 − 4.954 = <b>9.05</b>') +
        '<p>Or with p<i>K</i><sub>a</sub>(NH<sub>4</sub><sup>+</sup>) = 9.25: pH = 9.25 + log(0.250/0.400) = 9.05.</p>'
    },
    {
      id: 'r3-1h-q028', level: 'ahl', tier: 'exam', type: 'numeric', marks: 3, syllabus: 'Reactivity 3.1.17',
      stem: '<p>40.0 ' + u('cm3') + ' of 0.150 ' + MD + ' ethanoic acid is mixed with 15.0 ' + u('cm3') + ' of 0.200 ' + MD + ' sodium hydroxide. ' + pKa + '(' + c('CH3COOH') + ') = 4.76. Calculate the pH of the mixture.</p>',
      answer: 4.76, tolerance: PH,
      hints: ['Find the amount of each reactant in mol, then what is left after ' + c('CH3COOH + OH- -> CH3COO- + H2O') + '.', 'pH = p<i>K</i><sub>a</sub> + log(<i>n</i>(CH<sub>3</sub>COO<sup>−</sup>)/<i>n</i>(CH<sub>3</sub>COOH)). The total volume cancels.'],
      solution: m('<i>n</i>(CH<sub>3</sub>COOH) = 0.150 × 0.0400 = ' + E('6.00', -3) + ' mol') + m('<i>n</i>(OH<sup>−</sup>) = 0.200 × 0.0150 = ' + E('3.00', -3) + ' mol') +
        m('left: CH<sub>3</sub>COOH ' + E('3.00', -3) + ' mol; CH<sub>3</sub>COO<sup>−</sup> ' + E('3.00', -3) + ' mol') + m('pH = 4.76 + log(1) = <b>4.76</b>') +
        '<p>Exactly half of the acid was neutralized: this is the half-equivalence point, where pH = p<i>K</i><sub>a</sub>.</p>'
    },
    {
      id: 'r3-1h-q029', level: 'ahl', tier: 'exam', type: 'mcq', marks: 1, syllabus: 'Reactivity 3.1.17',
      stem: '<p>A buffer of pH 4.64 is diluted with an equal volume of distilled water. What happens to its pH?</p>',
      options: ['It stays almost the same.', 'It rises by about 0.30.', 'It falls by about 0.30.', 'It rises to 7.00.'],
      answer: 0,
      misconception: {
        1: 'That would be true for a strong acid, where [H<sup>+</sup>] halves. In a buffer, both [HA] and [A<sup>−</sup>] halve, so their ratio is unchanged.',
        2: 'Adding water cannot make a solution more acidic. And the ratio of the buffer components does not change.',
        3: 'Water does not neutralize the acid. The buffer keeps the ratio [A<sup>−</sup>]/[HA], which sets the pH.'
      },
      hints: ['pH = p<i>K</i><sub>a</sub> + log([A<sup>−</sup>]/[HA]). What happens to the ratio when both are halved?'],
      solution: '<p>Dilution changes both concentrations by the same factor, so [A<sup>−</sup>]/[HA] and the pH stay (almost) the same. The diluted buffer can, however, neutralize less added acid or alkali before it is used up.</p>'
    },
    {
      id: 'r3-1h-q030', level: 'ahl', tier: 'exam', type: 'order', marks: 1, syllabus: 'Reactivity 3.1.17',
      stem: '<p>A buffer is made by adding sodium hydroxide solution to an excess of a weak acid HA. Put the steps for calculating its pH in order.</p>',
      options: [
        'Calculate the amounts, in mol, of HA and of OH<sup>−</sup> mixed.',
        'Subtract: the OH<sup>−</sup> converts the same amount of HA into A<sup>−</sup>.',
        'Write the amounts of HA and A<sup>−</sup> left after the reaction.',
        'Substitute into ' + Ka + ' = [H<sup>+</sup>][A<sup>−</sup>]/[HA] (the volume cancels) to find [H<sup>+</sup>].',
        'Calculate pH = −log[H<sup>+</sup>].'
      ],
      hints: ['React first, then use the equilibrium expression.'],
      solution: '<p>Amounts mixed → reaction (OH<sup>−</sup> + HA → A<sup>−</sup> + H<sub>2</sub>O) → amounts left → ' + Ka + ' expression → pH. The most common error is to use the amounts before the reaction.</p>'
    },
    {
      id: 'r3-1h-q033', level: 'ahl', tier: 'challenge', type: 'numeric', marks: 3, syllabus: 'Reactivity 3.1.17',
      stem: '<p>What mass of sodium ethanoate, ' + c('CH3COONa') + ' (<i>M</i> = 82.04 ' + u('g mol-1') + '), must be dissolved in 250.0 ' + u('cm3') + ' of 0.100 ' + MD + ' ethanoic acid to make a buffer of pH 5.00? ' + pKa + '(' + c('CH3COOH') + ') = 4.76. Assume the volume does not change.</p>',
      answer: 3.5642, tolerance: '2%', sigfigs: 3, unit: 'g',
      hints: ['Use pH = p<i>K</i><sub>a</sub> + log([A<sup>−</sup>]/[HA]) to find the ratio [A<sup>−</sup>]/[HA].', '<i>n</i>(HA) = 0.100 × 0.2500 mol. Multiply by the ratio to get <i>n</i>(A<sup>−</sup>), then the mass.'],
      solution: m('log([A<sup>−</sup>]/[HA]) = 5.00 − 4.76 = 0.24, so ratio = 10<sup>0.24</sup> = 1.738') + m('<i>n</i>(HA) = 0.100 × 0.2500 = 0.0250 mol') +
        m('<i>n</i>(CH<sub>3</sub>COO<sup>−</sup>) = 1.738 × 0.0250 = 0.04345 mol') + m('<i>m</i> = 0.04345 × 82.04 = <b>3.56 g</b>')
    },
    {
      id: 'r3-1h-q038', level: 'ahl', tier: 'challenge', type: 'numeric', marks: 3, syllabus: 'Reactivity 3.1.17',
      stem: '<p>100.0 ' + u('cm3') + ' of a buffer contains 0.100 ' + MD + ' ethanoic acid and 0.100 ' + MD + ' sodium ethanoate (pH 4.76). 2.0 ' + u('cm3') + ' of 1.00 ' + MD + ' hydrochloric acid is added. ' + pKa + ' = 4.76. Calculate the new pH.</p>',
      answer: 4.5839, tolerance: PH,
      hints: ['<i>n</i>(H<sup>+</sup>) added = 0.0020 mol. It turns the same amount of CH<sub>3</sub>COO<sup>−</sup> into CH<sub>3</sub>COOH.', 'Start: 0.0100 mol of each. Then pH = p<i>K</i><sub>a</sub> + log(<i>n</i>(A<sup>−</sup>)/<i>n</i>(HA)).'],
      solution: m('start: 0.0100 mol CH<sub>3</sub>COOH, 0.0100 mol CH<sub>3</sub>COO<sup>−</sup>; add 0.0020 mol H<sup>+</sup>') + m('after: CH<sub>3</sub>COOH 0.0120 mol; CH<sub>3</sub>COO<sup>−</sup> 0.0080 mol') +
        m('pH = 4.76 + log(0.0080 / 0.0120) = 4.76 − 0.18 = <b>4.58</b>') +
        '<p>The same acid added to 100 ' + u('cm3') + ' of pure water would give [H<sup>+</sup>] = 0.0020/0.102 = 0.020 ' + MD + ', pH 1.71: a fall of more than 5 units instead of 0.18.</p>'
    },
    {
      id: 'r3-1h-q040', level: 'ahl', tier: 'challenge', type: 'short', marks: 2, syllabus: 'Reactivity 3.1.17',
      stem: '<p>A student dilutes an ammonia–ammonium chloride buffer to ten times its volume with distilled water. Explain what happens to the pH, and to the ability of the buffer to resist added acid.</p>',
      answer: '<p>The pH stays almost the same: [NH<sub>3</sub>] and [NH<sub>4</sub><sup>+</sup>] are both divided by ten, so their ratio, which sets the pH (pOH = p<i>K</i><sub>b</sub> + log([NH<sub>4</sub><sup>+</sup>]/[NH<sub>3</sub>])), is unchanged. But the same volume now holds a tenth of the amount of NH<sub>3</sub>, so a smaller amount of added acid uses it up: the buffer resists less well.</p>',
      markscheme: [
        'pH (almost) unchanged, because the ratio [NH<sub>3</sub>]/[NH<sub>4</sub><sup>+</sup>] is unchanged (both diluted by the same factor).',
        'Less NH<sub>3</sub> (and NH<sub>4</sub><sup>+</sup>) per unit volume, so a smaller amount of added acid can be neutralized before the pH changes sharply.'
      ],
      hints: ['What sets the pH of a buffer: the concentrations, or their ratio?', 'What does a buffer use up when acid is added?'],
      solution: '<p>Ratio unchanged → pH unchanged (to a good approximation). Amount of base per cm<sup>3</sup> reduced → less acid can be absorbed before the buffer is overwhelmed.</p>'
    },
    /* ---------------------------------------------------------------- 3.1.14 indicators (added in the second pass) */
    {
      id: 'r3-1h-q042', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1, syllabus: 'Reactivity 3.1.14',
      stem: '<p>Bromothymol blue is an indicator with ' + pKa + ' = 7.0. Its acid form, HIn, is yellow and its conjugate base, In<sup>−</sup>, is blue. What colour does it show in a solution of pH 7.0?</p>',
      options: ['yellow', 'blue', 'green, a mixture of the two colours', 'colourless'],
      answer: 2,
      misconception: {
        0: 'Yellow is the colour of HIn alone. It is seen well below the ' + pKa + ', when HIn is at least ten times In<sup>−</sup>.',
        1: 'Blue is the colour of In<sup>−</sup> alone. It is seen well above the ' + pKa + '.',
        3: 'Both forms are coloured, so the mixture is never colourless. (Phenolphthalein, whose acid form is colourless, is a different case.)'
      },
      hints: ['When pH = ' + pKa + ', [H<sup>+</sup>] = ' + Ka + ' of the indicator. What does that say about the amounts of HIn and In<sup>−</sup>?'],
      solution: '<p>At pH = ' + pKa + ' the two forms are present in equal amounts, [HIn] = [In<sup>−</sup>]. You see a mixture of yellow and blue: <strong>green</strong>.</p>'
    },
    {
      id: 'r3-1h-q043', level: 'ahl', tier: 'exam', type: 'numeric', marks: 2, syllabus: 'Reactivity 3.1.14',
      stem: '<p>Methyl red is a weak acid, HIn, with ' + pKa + ' = 5.1. Calculate the ratio [In<sup>−</sup>] / [HIn] in a solution of pH 4.50. Give your answer to 2 significant figures.</p>',
      answer: 0.2512, tolerance: '2%', sigfigs: [2, 3],
      hints: ['Rearrange ' + Ka + ' = [H<sup>+</sup>][In<sup>−</sup>] / [HIn] to give [In<sup>−</sup>] / [HIn] = ' + Ka + ' / [H<sup>+</sup>].', 'Or use log([In<sup>−</sup>] / [HIn]) = pH − ' + pKa + '.'],
      solution: m('[In<sup>−</sup>] / [HIn] = ' + Ka + ' / [H<sup>+</sup>] = 10<sup>−5.1</sup> / 10<sup>−4.50</sup> = 10<sup>−0.60</sup> = <strong>0.25</strong>') +
        '<p>The ratio is below 1, so more of the red acid form is present than of the yellow base form: the solution looks red-orange.</p>'
    },
    {
      id: 'r3-1h-q044', level: 'ahl', tier: 'exam', type: 'short', marks: 2, syllabus: 'Reactivity 3.1.14',
      stem: '<p>Only two or three drops of indicator are added to the flask in a titration. Explain why a large volume of indicator should not be used.</p>',
      answer: '<p>An indicator is itself a weak acid (or base), so it reacts with the alkali (or acid) being added. A large amount would use up some of the titrant, so the volume at the end point would no longer match the equivalence point. A few drops contain a negligible amount.</p>',
      markscheme: [
        'The indicator is itself a weak acid / base, so it reacts with the titrant.',
        'A large amount would change the volume of titrant needed, so the end point would not match the equivalence point (a few drops have a negligible effect).'
      ],
      hints: ['Remember what an indicator is chemically: HIn ⇌ H<sup>+</sup> + In<sup>−</sup>.'],
      solution: '<p>Think of HIn as a very small extra amount of acid in the flask. A few drops contain a tiny amount, which is negligible. A large volume would not be.</p>'
    },
    {
      id: 'r3-1h-q045', level: 'ahl', tier: 'exam', type: 'multi', marks: 1, syllabus: 'Reactivity 3.1.14',
      stem: '<p>Which statements about an indicator HIn with ' + pKa + ' = 6.0 are correct? Select all that apply.</p>',
      options: [
        'At pH 6.0, [HIn] = [In<sup>−</sup>].',
        'At pH 7.0, [In<sup>−</sup>] is ten times [HIn].',
        'The colour changes sharply at exactly pH 6.0, with no mixed colour.',
        'A strong acid would make a better indicator, because it ionizes completely.'
      ],
      answer: [0, 1],
      misconception: {
        2: 'Near the ' + pKa + ' both forms are present, so the colour passes through a mixed colour. The eye sees a change over about 2 pH units, around the ' + pKa + '.',
        3: 'A strong acid is fully ionized, so there is no equilibrium between HIn and In<sup>−</sup> to respond to [H<sup>+</sup>]. An indicator must be a weak acid.'
      },
      hints: ['Use [In<sup>−</sup>] / [HIn] = ' + Ka + ' / [H<sup>+</sup>] = 10<sup>pH − ' + pKa + '</sup>.'],
      solution: '<p>At pH = ' + pKa + ' the ratio is 10<sup>0</sup> = 1, so the amounts are equal. One pH unit higher, the ratio is 10<sup>1</sup> = 10.</p>'
    }
  ]);
})();
