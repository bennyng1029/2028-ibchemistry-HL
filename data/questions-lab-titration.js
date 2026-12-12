/* ==========================================================================
   Question bank: Lab 15 — Acid–base titration (Reactivity 3.1; HL: pH curves and indicators)
   14 original Paper 1B style questions. q001–q011 are SL core; q012–q014 are AHL.
   Schema: docs/AUTHORING.md §4. Syllabus tags follow the numbering used on the topic pages
   (3.1.8 titration; 3.1.13 pH curves; 3.1.15 choosing an indicator).
   Numbers checked in the scratchpad: mean of 23.60, 23.70, 23.65 = 23.65;
   0.1000 × 20.40 ÷ 25.00 × 10 = 0.816; 0.10 ÷ 24.80 × 100 + 0.06 ÷ 25.00 × 100 = 0.643 %;
   (0.1000 − 0.0987) ÷ 0.1000 × 100 = 1.3 %; 10^−4.60 = 2.512 × 10^−5.
   Indicator ranges are textbook values (methyl orange 3.1–4.4, phenolphthalein 8.3–10.0).
   ========================================================================== */
(function () {
  'use strict';
  function M(line) { return '<div class="worked__math">' + line + '</div>'; }
  function TABLE(caption, head, rows) {
    var h = '<div class="table-scroll"><table class="data"><caption>' + caption + '</caption><thead><tr>';
    head.forEach(function (c, i) { h += '<th scope="col"' + (i ? ' class="num"' : '') + '>' + c + '</th>'; });
    h += '</tr></thead><tbody>';
    rows.forEach(function (r) { h += '<tr>' + r.map(function (c, i) { return '<td' + (i ? ' class="num"' : '') + '>' + c + '</td>'; }).join('') + '</tr>'; });
    return h + '</tbody></table></div>';
  }
  var ID = 'lab-titration';

  S1.questions.register(ID, [
    {
      id: ID + '-q001', topic: ID, level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.1.8',
      stem: '<p>In a titration the initial burette reading is 0.35 cm<sup>3</sup> and the final reading is 25.65 cm<sup>3</sup>. Each reading is uncertain by ±0.05 cm<sup>3</sup>. What is the titre, with its absolute uncertainty?</p>',
      options: [
        '25.30 ± 0.05 cm³',
        '25.30 ± 0.10 cm³',
        '26.00 ± 0.10 cm³',
        '25.30 ± 0.00 cm³'
      ],
      answer: 1,
      misconception: {
        0: 'The titre is found from two readings, and each has an uncertainty. For a difference, the absolute uncertainties are added: 0.05 + 0.05.',
        2: 'The titre is final − initial, not the sum of the two readings.',
        3: 'Subtracting does not cancel the uncertainties. Each reading is uncertain, so the difference is uncertain too.'
      },
      hints: ['The titre is a difference of two readings. What is the rule for the uncertainty of a difference?'],
      solution: '<p>Titre = 25.65 − 0.35 = 25.30 cm<sup>3</sup>. The titre is a difference of two readings, so the absolute uncertainties add: 0.05 + 0.05 = 0.10 cm<sup>3</sup>. The titre is 25.30 ± 0.10 cm<sup>3</sup>.</p>'
    },
    {
      id: ID + '-q002', topic: ID, level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.1.8',
      stem: '<p>A student titrates 25.00 cm<sup>3</sup> samples of hydrochloric acid with sodium hydroxide from a burette. Which preparation would make the calculated concentration of the acid <strong>too high</strong>?</p>',
      options: [
        'Rinsing the conical flask with distilled water and leaving it wet.',
        'Rinsing the pipette with distilled water only, then filling it with the acid.',
        'Rinsing the burette with a little of the sodium hydroxide solution before filling it.',
        'Rinsing the burette with distilled water only, then filling it with the sodium hydroxide solution.'
      ],
      answer: 3,
      misconception: {
        0: 'A wet flask does not change the amount (in mol) of acid that is put into it, so the titre is unchanged.',
        1: 'Water left in the pipette dilutes the acid, so fewer moles are delivered, the titre is too small, and the calculated concentration is too low.',
        2: 'This is the correct way to prepare the burette. It does not affect the result.'
      },
      hints: ['Which preparation changes the amount of acid or the concentration of the titrant? Decide which way each one moves the titre.'],
      solution: '<p>Water left in the burette dilutes the sodium hydroxide, so more volume is needed to supply the same moles of OH<sup>−</sup>. The titre is too large, and since <i>c</i>(acid) = <i>c</i>(NaOH) × titre ÷ 25.00, the calculated concentration of the acid is too high. The burette and the pipette are rinsed with the solution they will hold; the conical flask is rinsed with water only.</p>'
    },
    {
      id: ID + '-q003', topic: ID, level: 'sl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 3.1.8',
      stem: '<p>A student titrates 25.00 cm<sup>3</sup> of an acid with sodium hydroxide solution. Concordant titres are within 0.10 cm<sup>3</sup> of each other.</p>' +
        TABLE('Titres', ['Titration', 'Titre / cm³'], [['rough', '24.80'], ['1', '23.95'], ['2', '23.60'], ['3', '23.70'], ['4', '23.65']]) +
        '<p>Calculate the mean titre, in cm<sup>3</sup>, that should be used in the calculation.</p>',
      answer: 23.65, tolerance: { abs: 0.006 }, sigfigs: 4, unit: 'cm3',
      hints: ['Ignore the rough titre. Then pick the accurate titres that agree within 0.10 cm³.'],
      solution: '<p>The rough titre is only a guide. Titre 1 (23.95) is 0.25 cm<sup>3</sup> or more from the others, so it is not concordant. Titres 2, 3 and 4 lie within 0.10 cm<sup>3</sup> of each other.</p>' +
        M('mean = (23.60 + 23.70 + 23.65) ÷ 3 = 23.65 cm³')
    },
    {
      id: ID + '-q004', topic: ID, level: 'sl', tier: 'exam', type: 'short', marks: 2,
      syllabus: 'Reactivity 3.1.8',
      stem: '<p>Describe two procedures a student should follow <strong>near the end point</strong> of an accurate titration so that the titre is as precise as possible.</p>',
      answer: '<p>Add the titrant drop by drop near the end point (after a rough titration has shown where it is), swirling the flask all the time. Rinse the inside wall of the flask with distilled water so that no drops are left out of the solution. A white tile under the flask makes the first permanent colour change easier to see.</p>',
      markscheme: [
        'Add the titrant drop by drop (slowly) near the end point, swirling. Accept: use a rough titration first so that you know when to slow down.',
        'Any one of: wash down the wall of the flask with distilled water; place the flask on a white tile; read the burette at eye level; stop at the first colour that lasts about 30 s. Do not accept: “be careful” or “use more accurate equipment”.'
      ],
      hints: ['One mark is for how the titrant is added. The other is for any other good practice that helps you see or collect the end point.']
    },
    {
      id: ID + '-q005', topic: ID, level: 'sl', tier: 'foundation', type: 'multi', marks: 1,
      syllabus: 'Reactivity 3.1.8',
      stem: '<p>A student repeats a titration of the same acid three times. Which of these are <strong>controlled</strong> variables? Select all that apply.</p>',
      options: [
        'The volume of acid pipetted into each flask.',
        'The titre.',
        'The concentration of the sodium hydroxide in the burette.',
        'The indicator used and the number of drops added.'
      ],
      answer: [0, 2, 3],
      misconception: {
        1: 'The titre is what is measured (the dependent variable). It is the result of the titration, not something that is kept the same.'
      },
      hints: ['A controlled variable is one the student deliberately keeps the same in every titration.'],
      solution: '<p>The volume of acid (25.00 cm<sup>3</sup> by pipette), the concentration of the sodium hydroxide, and the indicator with the same number of drops are all kept the same. The titre is what is measured.</p>'
    },
    {
      id: ID + '-q006', topic: ID, level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.1.8',
      stem: '<p>Sodium hydroxide solution is added from a burette to hydrochloric acid in a flask. Phenolphthalein is the indicator. Which observation marks the end point?</p>',
      options: [
        'The solution changes from colourless to pale pink, and the pink lasts for 30 s after swirling.',
        'The solution changes from pink to colourless.',
        'The solution changes from red to yellow.',
        'A pink colour appears where the drops enter, but it disappears when the flask is swirled.'
      ],
      answer: 0,
      misconception: {
        1: 'Phenolphthalein is colourless in acid and pink in alkali. This colour change would be seen if acid were added to alkali.',
        2: 'Red to yellow is the change for methyl orange, not phenolphthalein.',
        3: 'This shows that the end point is near but not reached: the base is still being used up. The end point is the first colour that lasts.'
      },
      hints: ['Phenolphthalein is colourless in acid and pink in alkali. Which way is the pH moving here?'],
      solution: '<p>In acid the flask is colourless. When the acid has just been neutralized, one more drop of base makes the solution slightly alkaline and the indicator turns pale pink. The end point is the first pale pink that lasts (about 30 s).</p>'
    },
    {
      id: ID + '-q007', topic: ID, level: 'sl', tier: 'challenge', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 3.1.8',
      stem: '<p>A student dilutes 10.00 cm<sup>3</sup> of vinegar to 100.0 cm<sup>3</sup> in a volumetric flask. A 25.00 cm<sup>3</sup> portion of the diluted vinegar needs a mean titre of 20.40 cm<sup>3</sup> of 0.1000 <span class="unit">mol dm-3</span> NaOH. The only acid that reacts is ethanoic acid, <span class="chem">CH3COOH</span>. Calculate the concentration of ethanoic acid in the undiluted vinegar.</p>',
      answer: 0.816, tolerance: '1%', sigfigs: 3, unit: 'mol dm-3',
      hints: ['First find the concentration of the diluted vinegar from the titration (1 : 1 reaction).', 'Then multiply by the dilution factor, 100.0 ÷ 10.00.'],
      solution: M('<i>n</i>(NaOH) = 0.1000 × 20.40 ÷ 1000 = 2.040 × 10<sup>−3</sup> mol = <i>n</i>(CH<sub>3</sub>COOH)') +
        M('<i>c</i>(diluted) = 2.040 × 10<sup>−3</sup> ÷ 0.02500 = 0.0816 mol dm<sup>−3</sup>') +
        M('<i>c</i>(vinegar) = 0.0816 × 100.0 ÷ 10.00 = 0.816 mol dm<sup>−3</sup>') +
        '<p>Forgetting the dilution factor gives 0.0816, which is ten times too small.</p>'
    },
    {
      id: ID + '-q008', topic: ID, level: 'sl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 3.1.8',
      stem: '<p>In a titration the mean titre is 24.80 cm<sup>3</sup>. Each burette reading has an uncertainty of ±0.05 cm<sup>3</sup>. The 25.00 cm<sup>3</sup> pipette has an uncertainty of ±0.06 cm<sup>3</sup>. The concentration of the standard solution is taken as exact. Calculate the percentage uncertainty in the calculated concentration of the unknown solution.</p>',
      answer: 0.6432, tolerance: '2%', sigfigs: [2, 3], unit: '%',
      hints: ['The titre is a difference of two readings, so its absolute uncertainty is 0.10 cm³.', 'The concentration comes from a quotient, so add the percentage uncertainties of the titre and the pipette.'],
      solution: M('titre: 0.10 ÷ 24.80 × 100 = 0.403 %') + M('pipette: 0.06 ÷ 25.00 × 100 = 0.240 %') + M('total = 0.403 + 0.240 = 0.643 %') +
        '<p>About <strong>0.64 %</strong>. A common error is to use 0.05 for the titre, which forgets that two readings were taken.</p>'
    },
    {
      id: ID + '-q009', topic: ID, level: 'sl', tier: 'foundation', type: 'numeric', marks: 1,
      syllabus: 'Reactivity 3.1.8',
      stem: '<p>A student finds the concentration of a standard solution of hydrochloric acid as 0.0987 <span class="unit">mol dm-3</span>. The value on the bottle is 0.1000 <span class="unit">mol dm-3</span>. Calculate the percentage error.</p>',
      answer: 1.3, tolerance: '2%', sigfigs: [2, 3], unit: '%',
      hints: ['Percentage error = |experimental − accepted| ÷ accepted × 100.'],
      solution: M('% error = (0.1000 − 0.0987) ÷ 0.1000 × 100 = 1.3 %') +
        '<p>For a titre of about 25 cm³ and a 25.00 cm³ pipette, the percentage uncertainty is about 0.6 %. A percentage error larger than this cannot be explained by reading the burette alone: look for a systematic error.</p>'
    },
    {
      id: ID + '-q010', topic: ID, level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.1.8',
      stem: '<p>A student titrates hydrochloric acid in the flask with sodium hydroxide from a burette. At the start, an air bubble is trapped in the burette tip. It leaves during the titration. What is the effect on the calculated concentration of the acid?</p>',
      options: [
        'The titre is too small, so the concentration is too low.',
        'There is no effect, because the burette readings are still correct.',
        'The titre is too large, so the concentration is too high.',
        'It is a random error, so repeating the titration will remove it.'
      ],
      answer: 2,
      misconception: {
        0: 'The level in the burette falls by the volume of air that leaves as well as by the volume of liquid delivered, so the titre is too large, not too small.',
        1: 'The readings are correct, but not all of the volume that the scale shows has been delivered as solution into the flask.',
        3: 'A bubble that is there every time gives the same error each time: it is systematic. Repeating does not remove it; filling the tip before the first reading does.'
      },
      hints: ['When the bubble leaves, the liquid level drops. Does all of that volume go into the flask as solution?'],
      solution: '<p>When the bubble is expelled, liquid moves down to take its place, so the level falls by more than the volume of liquid that went into the flask. The titre read from the scale is too large. Because <i>c</i>(acid) is proportional to the titre, the calculated concentration is too high. This is a systematic error, removed by filling the tip before the first reading.</p>'
    },
    {
      id: ID + '-q011', topic: ID, level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.1.8',
      stem: '<p>A technician makes a sodium hydroxide solution by dissolving a weighed mass of the solid, but then standardises it by titration instead of relying on the mass. Why?</p>',
      options: [
        'Sodium hydroxide is not soluble enough to make a solution of known concentration.',
        'Solid sodium hydroxide absorbs water and carbon dioxide from the air, so the mass weighed is not all NaOH.',
        'Sodium hydroxide is such a strong base that it cannot be used in a titration.',
        'Sodium hydroxide reacts with the water used as the solvent.'
      ],
      answer: 1,
      misconception: {
        0: 'Sodium hydroxide is very soluble in water. The problem is its purity, not its solubility.',
        2: 'Strong bases are used in titrations all the time: they give the sharp pH change you need.',
        3: 'Sodium hydroxide dissolves and ionizes in water. It does not react with it in a way that changes the amount of OH⁻.'
      },
      hints: ['What happens to solid sodium hydroxide that is left in the open air? Is the mass you weigh equal to the mass of NaOH?'],
      solution: '<p>Solid NaOH takes up water vapour and reacts with carbon dioxide, so the weighed mass is partly water and sodium carbonate. The solution is therefore less concentrated than calculated, and its concentration has to be found by titration against a standard solution.</p>'
    },
    {
      id: ID + '-q012', topic: ID, level: 'ahl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 3.1.15',
      stem: '<p>A pH meter is used when 25.00 cm<sup>3</sup> of ethanoic acid is titrated with 0.100 <span class="unit">mol dm-3</span> sodium hydroxide.</p>' +
        TABLE('pH readings', ['Volume of NaOH / cm³', 'pH'], [['0.0', '2.88'], ['12.5', '4.76'], ['24.9', '7.16'], ['25.0', '8.73'], ['25.1', '10.30'], ['30.0', '11.96']]) +
        '<p>Which indicator should be used? Methyl orange changes colour at pH 3.1–4.4 and phenolphthalein at pH 8.3–10.0.</p>',
      options: [
        'Methyl orange, because the pH at the start of the titration is close to its colour-change range.',
        'Methyl orange, because the pH at the half-equivalence point is 4.76.',
        'Neither, because the vertical section of the curve is too short for any indicator.',
        'Phenolphthalein, because its colour-change range lies on the vertical section of the curve, near the equivalence pH of 8.7.'
      ],
      answer: 3,
      misconception: {
        0: 'The starting pH is not what matters. The indicator must change colour where the pH changes sharply, at the equivalence point.',
        1: 'At half-equivalence the solution is a buffer and the pH is changing slowly. An indicator that changes in this region would give a gradual colour change far too early (within the first 8 cm³ or so of NaOH).',
        2: 'The vertical section, from about pH 7 to about pH 10, is short but it is wide enough to contain the range of phenolphthalein.'
      },
      hints: ['Find the equivalence point (the middle of the vertical section) and its pH. Which indicator changes colour at that pH?'],
      solution: '<p>The vertical section is at 25.0 cm<sup>3</sup>, where the pH rises from about 7 to about 10. The equivalence point is at pH 8.7. Phenolphthalein (8.3–10.0) changes colour on this vertical section, so its end point matches the equivalence point. Methyl orange (3.1–4.4) would change colour in the buffer region, near the beginning of the titration.</p>'
    },
    {
      id: ID + '-q013', topic: ID, level: 'ahl', tier: 'challenge', type: 'short', marks: 3,
      syllabus: 'Reactivity 3.1.15',
      stem: '<p>Ethanoic acid is titrated with sodium hydroxide solution. The equivalence point is at pH 8.7. Distinguish between the equivalence point and the end point of a titration, and explain why methyl orange (colour change at pH 3.1–4.4) is not suitable for this titration.</p>',
      answer: '<p>The equivalence point is where the amounts of acid and base are exactly in the ratio of the equation (here 1 : 1). The end point is where the indicator changes colour. Methyl orange changes colour at pH 3.1–4.4, which is in the buffer region, well before the equivalence point at pH 8.7. The end point would be reached after only a small volume of NaOH, so the titre would be much too small.</p>',
      markscheme: [
        'Equivalence point: the amount of acid and base are in the exact stoichiometric ratio (n(acid) = n(base) for a 1 : 1 reaction).',
        'End point: the point where the indicator changes colour (its colour-change range is reached).',
        'Methyl orange changes at a pH well below the equivalence pH (3.1–4.4 against 8.7), in the buffer region, so the end point is reached long before the equivalence point and the titre is too small. Accept: the pH range of methyl orange is not on the vertical section of the curve.'
      ],
      hints: ['One mark for each of the two definitions, and one for the explanation using the pH values.']
    },
    {
      id: ID + '-q014', topic: ID, level: 'ahl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 3.1.13',
      stem: '<p>A pH curve for 25.00 cm<sup>3</sup> of a weak monoprotic acid HA titrated with NaOH has its equivalence point at 24.0 cm<sup>3</sup>. At 12.0 cm<sup>3</sup> the pH is 4.60. Calculate <i>K</i><sub>a</sub> for the acid.</p>',
      answer: 2.512e-5, tolerance: '2%', sigfigs: [2, 3], unit: 'mol dm-3',
      hints: ['12.0 cm³ is half of 24.0 cm³: the half-equivalence point.', 'At that point [HA] = [A⁻], so pH = pKa.'],
      solution: M('half-equivalence: 12.0 cm³ = ½ × 24.0 cm³, so pH = p<i>K</i><sub>a</sub> = 4.60') +
        M('<i>K</i><sub>a</sub> = 10<sup>−4.60</sup> = 2.5 × 10<sup>−5</sup> mol dm<sup>−3</sup>') +
        '<p>Check: at half-equivalence half the HA has been converted to A<sup>−</sup>, so the two are equal and <i>K</i><sub>a</sub> = [H<sup>+</sup>].</p>'
    }
  ]);
})();
