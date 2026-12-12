/* ==========================================================================
   Structure Lab — question bank for Reactivity 3.4 Electron-pair sharing
   reactions: Additional HL (understandings 3.4.6–3.4.13: Lewis acids and bases,
   coordination bonds, charge on complex ions, SN1 and SN2, leaving groups,
   electrophilic addition mechanisms, carbocation stability, electrophilic
   substitution of benzene).  Every question is AHL.
   Schema: docs/AUTHORING.md section 4.  All questions are original.

   Data
   - C–X average bond enthalpies (C–F 492, C–Cl 324, C–Br 285, C–I 228 kJ mol-1)
     are given in the stems as data, not quoted as booklet values (the research
     file could not confirm the 2025 booklet numbers).
   - Mechanisms are described in words in the solutions (no figures), so the bank
     also works on the practice page, which does not load the widget file.
   ========================================================================== */
(function () {
  'use strict';
  var S1 = window.S1;
  if (!S1 || !S1.questions) return;

  // f('CH3CH2Br') → formula with subscripts; ^… marks a superscript charge: f('Cu^2+').
  function f(s) {
    var parts = s.split('^'), body = parts[0].replace(/([A-Za-z\)\]])(\d+)/g, '$1<sub>$2</sub>');
    var charge = parts[1] ? '<sup>' + parts[1].replace(/-/g, '−') + '</sup>' : '';
    return '<span class="chem">' + body + charge + '<span></span></span>';
  }
  function math(lines) {
    return lines.map(function (l) { return '<div class="worked__math">' + l + '</div>'; }).join('');
  }
  var CX = '<div class="table-scroll" tabindex="0"><table class="data"><caption>Average bond enthalpies (given)</caption><thead><tr><th scope="col">Bond</th><th scope="col">kJ mol<sup>−1</sup></th></tr></thead><tbody>' +
    '<tr><th scope="row">C–F</th><td>492</td></tr><tr><th scope="row">C–Cl</th><td>324</td></tr><tr><th scope="row">C–Br</th><td>285</td></tr><tr><th scope="row">C–I</th><td>228</td></tr></tbody></table></div>';

  S1.questions.register('r3-4h', [

  /* ======================= Reactivity 3.4.6 — Lewis acids and bases ======== */
  {
    id: 'r3-4h-q001', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.6',
    stem: '<p>Which statement defines a Lewis acid?</p>',
    options: ['An electron-pair acceptor', 'A proton donor', 'An electron-pair donor', 'A species that loses electrons'],
    answer: 0,
    misconception: {
      1: 'That is the Brønsted–Lowry definition of an acid. The Lewis theory is about electron pairs, not protons.',
      2: 'An electron-pair donor is a Lewis <em>base</em>. The acid is the species that takes the pair.',
      3: 'Losing electrons is oxidation (Reactivity 3.2). In a Lewis reaction no electrons are transferred completely; a pair becomes shared.'
    },
    hints: ['The Lewis theory is about electron pairs.', 'The acid is the partner that receives the pair.'],
    solution: '<p>A Lewis acid is an <strong>electron-pair acceptor</strong>. A Lewis base is an electron-pair donor.</p>'
  },
  {
    id: 'r3-4h-q002', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.6',
    stem: '<p>Which species can act as a Lewis base?</p>',
    options: [f('NH3'), f('BF3'), f('CH4'), f('Fe^3+')],
    answer: 0,
    misconception: {
      1: 'B in ' + f('BF3') + ' has only six outer electrons and no lone pair. It accepts a pair, so it is a Lewis acid.',
      2: 'Every outer electron of C in ' + f('CH4') + ' is in a C–H bond. With no lone pair, methane cannot donate a pair.',
      3: 'A positive metal ion accepts electron pairs from ligands. It is a Lewis acid.'
    },
    hints: ['A Lewis base must have a pair of electrons it can give away.', 'Look for a lone pair.'],
    solution: '<p>' + f('NH3') + ' has a lone pair on N, which it can donate. It is a Lewis base. ' + f('BF3') + ' and ' + f('Fe^3+') + ' are Lewis acids; ' + f('CH4') + ' is neither.</p>'
  },
  {
    id: 'r3-4h-q003', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.6',
    stem: '<p>Boron trifluoride reacts with fluoride ions: <span class="chem">BF3 + F- -> BF4-</span>. Which species is the Lewis acid?</p>',
    options: [f('BF3'), f('F^-'), f('BF4^-'), 'Neither reactant, because no proton is transferred'],
    answer: 0,
    misconception: {
      1: f('F^-') + ' has four lone pairs and donates one of them. It is the Lewis base.',
      2: f('BF4^-') + ' is the product. Acid and base are the reactants that accept and donate the pair.',
      3: 'The Lewis theory does not need a proton. Any electron-pair acceptor is a Lewis acid.'
    },
    hints: ['Which reactant has an incomplete octet?', 'The acid accepts the pair of electrons.'],
    solution: '<p>B in ' + f('BF3') + ' has only six outer electrons. It accepts a lone pair from ' + f('F^-') + ', forming a coordination bond. So ' + f('BF3') + ' is the Lewis acid and ' + f('F^-') + ' is the Lewis base.</p>'
  },
  {
    id: 'r3-4h-q004', level: 'ahl', tier: 'exam', type: 'multi', marks: 1,
    syllabus: 'Reactivity 3.4.6',
    stem: '<p>Which of these are Lewis acid–base reactions? Select <strong>all</strong> that apply.</p>',
    options: [
      '<span class="chem">NH3 + H+ -> NH4+</span>',
      '<span class="chem">Cu^2+ + 4Cl- -> [CuCl4]^2-</span>',
      '<span class="chem">2Na + Cl2 -> 2NaCl</span>',
      '<span class="chem">CH3CH2Br + OH- -> CH3CH2OH + Br-</span>',
      '<span class="chem">CH4 + Cl2 -> CH3Cl + HCl</span> (in UV light)'
    ],
    answer: [0, 1, 3],
    misconception: {
      2: 'Sodium transfers electrons completely to chlorine. This is a redox reaction, not the sharing of a donated pair.',
      4: 'This is radical substitution. Bonds break homolytically and single electrons move, not pairs.'
    },
    hints: ['In a Lewis acid–base reaction a lone pair is donated to form a new bond.', 'A nucleophile is a Lewis base and the carbon it attacks is a Lewis acid.'],
    solution: '<ul><li>' + f('NH3') + ' donates its lone pair to ' + f('H^+') + ': yes.</li><li>Each ' + f('Cl^-') + ' ligand donates a pair to ' + f('Cu^2+') + ': yes.</li><li>Sodium and chlorine: electron transfer (redox): no.</li><li>' + f('OH^-') + ' (nucleophile, Lewis base) donates a pair to the δ+ carbon (electrophile, Lewis acid): yes.</li><li>Methane and chlorine: radicals: no.</li></ul>'
  },
  {
    id: 'r3-4h-q005', level: 'ahl', tier: 'exam', type: 'short', marks: 2,
    syllabus: 'Reactivity 3.4.6',
    stem: '<p>Explain why every Brønsted–Lowry base is also a Lewis base, but not every Lewis acid is a Brønsted–Lowry acid. Give one example of a Lewis acid that is not a Brønsted–Lowry acid.</p>',
    answer: '<p>A Brønsted–Lowry base accepts a proton by donating a lone pair to it, so it is an electron-pair donor, a Lewis base. A Lewis acid only has to accept an electron pair; it does not need a proton to donate. For example, ' + f('BF3') + ' (or ' + f('AlCl3') + ', or a transition element ion such as ' + f('Cu^2+') + ') accepts a pair but has no H<sup>+</sup> to donate.</p>',
    markscheme: [
      'To accept a proton, a Brønsted–Lowry base must donate a lone pair (to form the bond to H⁺), so it is an electron-pair donor / Lewis base.',
      'A Lewis acid need not contain H / donate a proton; example such as BF₃, AlCl₃ or a transition metal ion.'
    ],
    hints: ['How does a base form a bond to H<sup>+</sup>? Where do the bonding electrons come from?', 'Think of an electron-pair acceptor with no hydrogen atoms.'],
    solution: '<p>The Lewis theory is wider. Every proton transfer is also an electron-pair donation to H<sup>+</sup>. But many electron-pair acceptors contain no hydrogen at all.</p>'
  },
  {
    id: 'r3-4h-q006', level: 'ahl', tier: 'exam', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.6',
    stem: '<p>In the second step of the addition of HBr to ethene, a bromide ion bonds to a carbocation:</p><p><span class="chem">CH3CH2+ + Br- -> CH3CH2Br</span></p><p>Which row describes the two reactants?</p>',
    options: [
      f('CH3CH2^+') + ': Lewis acid and electrophile; ' + f('Br^-') + ': Lewis base and nucleophile',
      f('CH3CH2^+') + ': Lewis base and nucleophile; ' + f('Br^-') + ': Lewis acid and electrophile',
      f('CH3CH2^+') + ': Lewis acid and nucleophile; ' + f('Br^-') + ': Lewis base and electrophile',
      'Neither is a Lewis acid or base, because this is an organic reaction'
    ],
    answer: 0,
    misconception: {
      1: 'The carbocation has only three bonds and a positive charge. It cannot give a pair; it accepts one.',
      2: 'A nucleophile is an electron-pair donor, so it must be a Lewis base, not a Lewis acid. The labels in this row contradict each other.',
      3: 'Lewis theory applies to organic reactions too: nucleophiles are Lewis bases and electrophiles are Lewis acids.'
    },
    hints: ['Which reactant has a lone pair to give?', 'Nucleophile = electron-pair donor = Lewis base.'],
    solution: '<p>' + f('Br^-') + ' donates a lone pair: it is the nucleophile and the Lewis base. The carbocation accepts the pair: it is the electrophile and the Lewis acid.</p>'
  },

  /* ======================= Reactivity 3.4.7 — coordination bonds ============ */
  {
    id: 'r3-4h-q007', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.7',
    stem: '<p>Ammonia reacts with boron trifluoride to form <span class="chem">H3NBF3</span>. Which statement about the new N–B bond is correct?</p>',
    options: [
      'Both shared electrons came from the N atom.',
      'Both shared electrons came from the B atom.',
      'One shared electron came from N and one from B.',
      'Electrons were transferred from N to B, so the bond is ionic.'
    ],
    answer: 0,
    misconception: {
      1: 'B in ' + f('BF3') + ' has no lone pair to give. It is the acceptor.',
      2: 'That describes an ordinary covalent bond. Here N gives its lone pair, so both electrons come from N.',
      3: 'The pair is shared between N and B, not transferred. The bond is covalent.'
    },
    hints: ['Which atom has a lone pair before the reaction?'],
    solution: '<p>N donates its lone pair to B. Both electrons in the N–B bond come from N, so it is a <strong>coordination bond</strong>. NH<sub>3</sub> is the Lewis base and BF<sub>3</sub> the Lewis acid.</p>'
  },
  {
    id: 'r3-4h-q008', level: 'ahl', tier: 'exam', type: 'multi', marks: 1,
    syllabus: 'Reactivity 3.4.7',
    stem: '<p>Water reacts with a proton: <span class="chem">H2O + H+ -> H3O+</span>. Which statements are correct? Select <strong>all</strong> that apply.</p>',
    options: [
      'A coordination bond forms from a lone pair on O.',
      f('H^+') + ' acts as a Lewis acid.',
      'Water acts as a Lewis acid because it gains a proton.',
      'In ' + f('H3O^+') + ', the three O–H bonds are identical once formed.',
      'The reaction is a Lewis acid–base reaction but not a Brønsted–Lowry one.'
    ],
    answer: [0, 1, 3],
    misconception: {
      2: 'Water gives the electron pair, so it is the Lewis base. Gaining a proton makes it a Brønsted–Lowry base, which fits.',
      4: 'It is both: a proton is transferred to water (Brønsted–Lowry), and that happens by water donating a lone pair (Lewis).'
    },
    hints: ['Who gives the electron pair, and who receives it?', 'Can one reaction fit both theories?'],
    solution: '<p>A lone pair on O is donated to ' + f('H^+') + ' (a Lewis acid with an empty orbital), forming a coordination bond. Once formed, it is the same as the other two O–H bonds. The reaction is acid–base in both the Lewis and the Brønsted–Lowry sense.</p>'
  },
  {
    id: 'r3-4h-q009', level: 'ahl', tier: 'challenge', type: 'short', marks: 3,
    syllabus: 'Reactivity 3.4.7',
    stem: '<p>Aluminium chloride, <span class="chem">AlCl3</span>, reacts with chloride ions to form <span class="chem">AlCl4-</span>.</p><p>Explain this reaction using Lewis acid–base theory, and deduce the shape of <span class="chem">AlCl4-</span>.</p>',
    answer: '<p>In ' + f('AlCl3') + ' the Al atom has only six outer electrons (an incomplete octet), so it can accept an electron pair: it is the Lewis acid. ' + f('Cl^-') + ' donates one of its lone pairs: it is the Lewis base. A coordination bond forms from Cl to Al. In ' + f('AlCl4^-') + ' Al has four bonding domains and no lone pairs, so the ion is tetrahedral (109.5°).</p>',
    markscheme: [
      'Al in AlCl₃ has an incomplete octet / six outer electrons / can accept a pair, so AlCl₃ is the Lewis acid.',
      'Cl⁻ donates a lone pair / is the Lewis base, forming a coordination bond.',
      'AlCl₄⁻: four electron domains, no lone pairs on Al, so tetrahedral (109.5°).'
    ],
    hints: ['Count the outer electrons on Al in ' + f('AlCl3') + '.', 'For the shape, count the electron domains around Al in the product (Structure 2.2).'],
    solution: '<p>The same pattern as ' + f('BF3') + ' + ' + f('NH3') + ': an atom with an incomplete octet accepts a donated pair. After the reaction all four Al–Cl bonds are identical.</p>'
  },

  /* ======================= Reactivity 3.4.8 — complex ions =================== */
  {
    id: 'r3-4h-q010', level: 'ahl', tier: 'foundation', type: 'numeric', marks: 1,
    syllabus: 'Reactivity 3.4.8',
    stem: '<p>Six water molecules act as ligands to one <span class="chem">Fe^3+</span> ion. Deduce the charge on the complex ion. Give the number with its sign.</p>',
    answer: 3, tolerance: { abs: 0.01 },
    hints: ['What is the charge of a water molecule?', 'charge = charge on metal ion + sum of ligand charges.'],
    solution: math(['+3 + 6(0) = <b>+3</b>']) + '<p>The complex ion is [Fe(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup>. Neutral ligands do not change the charge.</p>'
  },
  {
    id: 'r3-4h-q011', level: 'ahl', tier: 'foundation', type: 'numeric', marks: 1,
    syllabus: 'Reactivity 3.4.8',
    stem: '<p>Four chloride ions act as ligands to one <span class="chem">Cu^2+</span> ion. Deduce the charge on the complex ion. Give the number with its sign.</p>',
    answer: -2, tolerance: { abs: 0.01 },
    hints: ['Each chloride ligand has a charge of −1.', '+2 + 4(−1) = ?'],
    solution: math(['+2 + 4(−1) = <b>−2</b>']) + '<p>The complex ion is [CuCl<sub>4</sub>]<sup>2−</sup>.</p>'
  },
  {
    id: 'r3-4h-q012', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.8',
    stem: '<p>Which statement about the ligands in a complex ion is correct?</p>',
    options: [
      'Each ligand donates an electron pair to the metal ion.',
      'Each ligand accepts an electron pair from the metal ion.',
      'Each ligand must be a negative ion.',
      'Each ligand transfers one electron to the metal ion.'
    ],
    answer: 0,
    misconception: {
      1: 'The direction is reversed. The metal ion is the Lewis acid (acceptor); the ligand is the Lewis base (donor).',
      2: 'Neutral molecules with a lone pair, such as ' + f('H2O') + ' and ' + f('NH3') + ', are common ligands.',
      3: 'No electron is transferred. A whole pair is donated and then shared, forming a coordination bond.'
    },
    hints: ['A ligand is a Lewis base.'],
    solution: '<p>A ligand donates a lone pair to the transition element ion, forming a coordination bond. Ligands can be neutral or negative.</p>'
  },
  {
    id: 'r3-4h-q013', level: 'ahl', tier: 'exam', type: 'numeric', marks: 1,
    syllabus: 'Reactivity 3.4.8',
    stem: '<p>A complex ion contains one iron(II) ion and six cyanide ligands, <span class="chem">CN-</span>. Deduce the charge on the complex ion. Give the number with its sign.</p>',
    answer: -4, tolerance: { abs: 0.01 },
    hints: ['Iron(II) means the ion is Fe<sup>2+</sup>.', '+2 + 6(−1) = ?'],
    solution: math(['+2 + 6(−1) = <b>−4</b>']) + '<p>The complex ion is [Fe(CN)<sub>6</sub>]<sup>4−</sup>.</p>'
  },
  {
    id: 'r3-4h-q014', level: 'ahl', tier: 'exam', type: 'numeric', marks: 1,
    syllabus: 'Reactivity 3.4.8',
    stem: '<p>Deduce the oxidation state of chromium in the complex ion <span class="chem">[Cr(NH3)4Cl2]+</span>. Give the number with its sign.</p>',
    answer: 3, tolerance: { abs: 0.01 },
    hints: ['Let the oxidation state be x. NH<sub>3</sub> is neutral; each Cl<sup>−</sup> is −1.', 'x + 4(0) + 2(−1) = +1.'],
    solution: math(['x + 0 + 2(−1) = +1', 'x = <b>+3</b>']) + '<p>The complex contains Cr<sup>3+</sup>.</p>'
  },
  {
    id: 'r3-4h-q015', level: 'ahl', tier: 'exam', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.8',
    stem: '<p>A complex ion contains one <span class="chem">Co^3+</span> ion, five <span class="chem">NH3</span> ligands and one <span class="chem">Cl-</span> ligand. What is its formula?</p>',
    options: [
      '<span class="chem">[Co(NH3)5Cl]^2+</span>',
      '<span class="chem">[Co(NH3)5Cl]^3+</span>',
      '<span class="chem">[Co(NH3)5Cl]^6+</span>',
      '<span class="chem">[Co(NH3)5Cl]^4+</span>'
    ],
    answer: 0,
    misconception: {
      1: 'That is the charge of the metal ion alone. The chloride ligand brings a charge of −1.',
      2: 'The charge is not the number of ligands. Add the charges: +3 + 0 + (−1).',
      3: 'The chloride charge has been added as +1 instead of −1.'
    },
    hints: ['Add the charges of all the parts.', '+3 + 5(0) + (−1) = ?'],
    solution: math(['+3 + 5(0) + (−1) = +2']) + '<p>The formula is [Co(NH<sub>3</sub>)<sub>5</sub>Cl]<sup>2+</sup>.</p>'
  },
  {
    id: 'r3-4h-q016', level: 'ahl', tier: 'exam', type: 'order', marks: 1,
    syllabus: 'Reactivity 3.4.8',
    stem: '<p>Put these complex ions in order of their charge, <strong>most negative first</strong>. The oxidation state of each metal is given.</p>',
    options: [
      'iron(II) with six ' + f('CN^-') + ' ligands',
      'copper(II) with four ' + f('Cl^-') + ' ligands',
      'chromium(III) with four ' + f('H2O') + ' and two ' + f('Cl^-') + ' ligands',
      'nickel(II) with six ' + f('NH3') + ' ligands',
      'iron(III) with six ' + f('H2O') + ' ligands'
    ],
    hints: ['Work out each charge: metal charge + ligand charges.', 'You should get −4, −2, +1, +2 and +3.'],
    solution: '<ul><li>[Fe(CN)<sub>6</sub>]<sup>4−</sup>: +2 + 6(−1) = −4</li><li>[CuCl<sub>4</sub>]<sup>2−</sup>: +2 + 4(−1) = −2</li><li>[Cr(H<sub>2</sub>O)<sub>4</sub>Cl<sub>2</sub>]<sup>+</sup>: +3 + 0 + 2(−1) = +1</li><li>[Ni(NH<sub>3</sub>)<sub>6</sub>]<sup>2+</sup>: +2 + 0 = +2</li><li>[Fe(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup>: +3 + 0 = +3</li></ul>'
  },
  {
    id: 'r3-4h-q017', level: 'ahl', tier: 'challenge', type: 'numeric', marks: 2,
    syllabus: 'Reactivity 3.4.8',
    stem: '<p>The solid <span class="chem">[Co(NH3)6]Cl3</span> dissolves in water. The complex ion stays intact and the chloride ions outside the square brackets are released.</p><p>How many moles of ions are released into solution when 1 mol of the solid dissolves?</p>',
    answer: 4, tolerance: { abs: 0.01 }, unit: 'mol',
    hints: ['Three Cl<sup>−</sup> ions balance the charge of one complex ion. What is that charge?', 'The complex ion counts as one ion.'],
    solution: math(['charge on complex = +3 (three Cl<sup>−</sup> outside the brackets balance it)', '[Co(NH<sub>3</sub>)<sub>6</sub>]Cl<sub>3</sub> → [Co(NH<sub>3</sub>)<sub>6</sub>]<sup>3+</sup> + 3Cl<sup>−</sup>', '1 + 3 = <b>4 mol</b> of ions']) + '<p>Since NH<sub>3</sub> is neutral, cobalt is in the +3 oxidation state. Only the chloride ions outside the brackets are free; none is bonded to the cobalt.</p>'
  },
  {
    id: 'r3-4h-q018', level: 'ahl', tier: 'challenge', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.8',
    stem: '<p>A neutral complex has the formula <span class="chem">[M(NH3)2Cl2]</span>, where M is a transition element. What is the oxidation state of M?</p>',
    options: ['+2', '+4', '0', '−2'],
    answer: 0,
    misconception: {
      1: 'You have counted every ligand as −1. Ammonia is neutral; only the two chloride ligands are charged.',
      2: 'A neutral complex does not mean a neutral metal. The two chloride ligands carry −2 in total, which the metal must balance.',
      3: 'The sign is reversed. The metal must cancel the −2 of the chloride ligands, so it is positive.'
    },
    hints: ['The total charge is 0.', 'x + 2(0) + 2(−1) = 0.'],
    solution: math(['x + 2(0) + 2(−1) = 0', 'x = <b>+2</b>'])
  },

  /* ======================= Reactivity 3.4.9 — SN1 and SN2 ===================== */
  {
    id: 'r3-4h-q019', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.9',
    stem: '<p>Which halogenoalkane reacts with aqueous hydroxide ions mainly by an SN2 mechanism?</p>',
    options: [f('CH3CH2CH2CH2Br'), f('(CH3)3CBr'), f('(CH3)2C(Cl)CH2CH3'), f('(CH3)3CI')],
    answer: 0,
    misconception: {
      1: 'This is a tertiary halogenoalkane. It forms a stable tertiary carbocation and its crowded carbon blocks back attack, so it reacts by SN1.',
      2: 'The carbon bonded to Cl carries three alkyl groups, so this is tertiary and reacts by SN1.',
      3: 'Changing the halogen does not change the class. This is still tertiary, so SN1.'
    },
    hints: ['Count the alkyl groups on the carbon bonded to the halogen.', 'SN2 is the route for primary halogenoalkanes.'],
    solution: '<p>1-bromobutane is <strong>primary</strong>: the carbon bonded to Br has one alkyl group. Primary halogenoalkanes react by SN2. The other three are tertiary and react by SN1.</p>'
  },
  {
    id: 'r3-4h-q020', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.9',
    stem: '<p>2-bromo-2-methylpropane, <span class="chem">(CH3)3CBr</span>, reacts with <span class="chem">OH-</span>(aq). What is the rate equation?</p>',
    options: ['rate = <i>k</i>[(CH<sub>3</sub>)<sub>3</sub>CBr]', 'rate = <i>k</i>[(CH<sub>3</sub>)<sub>3</sub>CBr][OH<sup>−</sup>]', 'rate = <i>k</i>[OH<sup>−</sup>]', 'rate = <i>k</i>[(CH<sub>3</sub>)<sub>3</sub>CBr]<sup>2</sup>'],
    answer: 0,
    misconception: {
      1: 'That is the SN2 rate equation. A tertiary halogenoalkane reacts by SN1, and OH<sup>−</sup> is not in the slow step.',
      2: 'The slow step is the breaking of the C–Br bond. OH<sup>−</sup> only takes part in the fast second step.',
      3: 'Only one molecule of halogenoalkane is in the slow step: SN1 is unimolecular, so the order is 1.'
    },
    hints: ['Is the halogenoalkane primary or tertiary?', 'Only species in the rate-determining step appear in the rate equation.'],
    solution: '<p>Tertiary → SN1. The slow step is the heterolytic fission of the C–Br bond, which involves only the halogenoalkane. So rate = <i>k</i>[(CH<sub>3</sub>)<sub>3</sub>CBr].</p>'
  },
  {
    id: 'r3-4h-q021', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.9',
    stem: '<p>What happens in the rate-determining step of an SN1 reaction?</p>',
    options: [
      'The C–X bond breaks heterolytically, forming a carbocation and a halide ion.',
      'The nucleophile bonds to the carbocation.',
      'The C–X bond breaks homolytically, forming two radicals.',
      'The nucleophile and the halogenoalkane collide and react in one step.'
    ],
    answer: 0,
    misconception: {
      1: 'That is the second step, which is fast.',
      2: 'Homolytic fission gives radicals (Reactivity 3.3). In SN1 both electrons go to the halogen.',
      3: 'That describes SN2, where everything happens in one step.'
    },
    hints: ['SN1 has two steps. Which one is slow?'],
    solution: '<p>Step 1 (slow): heterolytic fission of C–X: both bonding electrons go to X, giving X<sup>−</sup> and a carbocation. Step 2 (fast): the nucleophile bonds to the carbocation.</p>'
  },
  {
    id: 'r3-4h-q022', level: 'ahl', tier: 'exam', type: 'multi', marks: 1,
    syllabus: 'Reactivity 3.4.9',
    stem: '<p>Which statements describe the SN2 reaction of a primary halogenoalkane with <span class="chem">OH-</span>? Select <strong>all</strong> that apply.</p>',
    options: [
      'It happens in one step.',
      'It is bimolecular.',
      'It goes through a carbocation intermediate.',
      'It gives inversion of configuration at the carbon atom.',
      'Its rate does not depend on [OH<sup>−</sup>].'
    ],
    answer: [0, 1, 3],
    misconception: {
      2: 'SN2 goes through a transition state, not an intermediate. A primary carbocation is too unstable to form.',
      4: 'OH<sup>−</sup> is in the only step, so the rate is proportional to [OH<sup>−</sup>]: rate = <i>k</i>[RX][OH<sup>−</sup>].'
    },
    hints: ['How many species are in the single step?', 'From which side does the nucleophile attack?'],
    solution: '<p>SN2: one step, two species (bimolecular), a transition state, attack from the side opposite the leaving group, so the configuration is inverted. rate = <i>k</i>[RX][OH<sup>−</sup>].</p>'
  },
  {
    id: 'r3-4h-q023', level: 'ahl', tier: 'exam', type: 'order', marks: 1,
    syllabus: 'Reactivity 3.4.9',
    stem: '<p>Put these statements about the SN1 reaction of 2-chloro-2-methylpropane with <span class="chem">OH-</span> in order.</p>',
    options: [
      'The C–Cl bond is polar, with the carbon atom δ+.',
      'The C–Cl bond breaks heterolytically and both electrons go to Cl, forming Cl<sup>−</sup> (slow).',
      'A tertiary carbocation is left: trigonal planar, with the positive charge on the central carbon.',
      'A lone pair on the O of OH<sup>−</sup> forms a bond to the carbocation (fast).',
      '2-methylpropan-2-ol is formed.'
    ],
    hints: ['The carbocation must exist before the nucleophile can attack it.'],
    solution: '<p>Polar bond → heterolytic fission (slow, rate-determining) → planar tertiary carbocation → nucleophile attacks (fast) → alcohol.</p>'
  },
  {
    id: 'r3-4h-q024', level: 'ahl', tier: 'exam', type: 'short', marks: 4,
    syllabus: 'Reactivity 3.4.9',
    stem: '<p>1-bromopropane, <span class="chem">CH3CH2CH2Br</span>, reacts with aqueous sodium hydroxide.</p><p>Describe the mechanism of this reaction. State what your curly arrows, any transition state and the products would show.</p>',
    answer: '<p>SN2 (one step). A curly arrow goes from a lone pair on the O of OH<sup>−</sup> to the δ+ carbon bonded to Br, attacking from the side opposite Br. A second curly arrow goes from the C–Br bond to the Br atom. The transition state is drawn in square brackets: HO····C····Br with dashed partial bonds, the other three groups (CH<sub>2</sub>CH<sub>3</sub>, H, H) in one plane, and an overall charge of −1. The products are propan-1-ol, CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>OH, and Br<sup>−</sup>.</p>',
    markscheme: [
      'Curly arrow from a lone pair (or the negative charge) on the O of OH⁻ to the C bonded to Br.',
      'Curly arrow from the C–Br bond to Br.',
      'Transition state in square brackets with partial bonds to both O and Br, and a negative charge.',
      'Products: CH₃CH₂CH₂OH and Br⁻.'
    ],
    hints: ['Is 1-bromopropane primary or tertiary? So how many steps?', 'Two curly arrows, then a bracketed transition state.'],
    solution: '<p>1-bromopropane is primary, so the mechanism is SN2. Both arrows belong to the same single step. A drawing with the arrow pointing from carbon to the oxygen would reverse the electron flow and lose the mark.</p>'
  },
  {
    id: 'r3-4h-q025', level: 'ahl', tier: 'exam', type: 'numeric', marks: 1,
    syllabus: 'Reactivity 3.4.9',
    stem: '<p>1-iodobutane reacts with <span class="chem">OH-</span>(aq) by an SN2 mechanism. The concentration of 1-iodobutane is doubled and the concentration of <span class="chem">OH-</span> is tripled. By what factor does the rate increase?</p>',
    answer: 6, tolerance: '1%',
    hints: ['Write the rate equation for SN2.', 'rate = <i>k</i>[RI][OH<sup>−</sup>], so multiply the two factors.'],
    solution: math(['rate = <i>k</i>[RI][OH<sup>−</sup>]', 'factor = 2 × 3 = <b>6</b>'])
  },
  {
    id: 'r3-4h-q026', level: 'ahl', tier: 'exam', type: 'numeric', marks: 1,
    syllabus: 'Reactivity 3.4.9',
    stem: '<p>2-bromo-2-methylbutane, <span class="chem">(CH3)2CBrCH2CH3</span>, reacts with <span class="chem">OH-</span>(aq). The concentration of the halogenoalkane is halved and the concentration of <span class="chem">OH-</span> is doubled. By what factor does the rate change?</p>',
    answer: 0.5, tolerance: '1%',
    hints: ['The carbon bonded to Br carries three alkyl groups. Which mechanism?', 'SN1: rate = <i>k</i>[RBr]. [OH<sup>−</sup>] does not appear.'],
    solution: math(['tertiary → SN1 → rate = <i>k</i>[RBr]', 'factor = ½ = <b>0.5</b>']) + '<p>Doubling [OH<sup>−</sup>] has no effect. A common slip is to multiply ½ × 2 = 1, which treats the reaction as SN2.</p>'
  },
  {
    id: 'r3-4h-q027', level: 'ahl', tier: 'exam', type: 'short', marks: 3,
    syllabus: 'Reactivity 3.4.9',
    stem: '<p>Explain why 2-bromo-2-methylpropane reacts with hydroxide ions by an SN1 mechanism, while 1-bromobutane reacts by an SN2 mechanism.</p>',
    answer: '<p>2-bromo-2-methylpropane is tertiary. Heterolytic fission gives a tertiary carbocation, which is stabilized by the positive inductive effect of three alkyl groups, so it can form in a separate first step (SN1). The three bulky methyl groups also crowd the back of the carbon, so the nucleophile cannot attack from the side opposite Br (steric hindrance), which blocks SN2. 1-bromobutane is primary: a primary carbocation would be too unstable, and the carbon has only small H atoms around it, so OH<sup>−</sup> can attack from the back in one step (SN2).</p>',
    markscheme: [
      'Tertiary carbocation is (relatively) stable because three alkyl groups release electron density / positive inductive effect.',
      'Alkyl groups around the tertiary carbon block back-side attack / steric hindrance, so SN2 is not possible.',
      'Primary carbocation too unstable to form, and primary carbon is accessible to back-side attack, so SN2.'
    ],
    hints: ['Think about the stability of the carbocation each would form.', 'Think about how easily OH<sup>−</sup> can reach the back of each carbon.'],
    solution: '<p>Two factors point the same way: carbocation stability (electronic) and crowding around the carbon (steric). Use both to score full marks.</p>'
  },
  {
    id: 'r3-4h-q028', level: 'ahl', tier: 'challenge', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.9',
    stem: '<p>In an SN2 reaction, the nucleophile approaches the carbon atom from the side opposite the leaving group. Which statement describes the product?</p>',
    options: [
      'The nucleophile ends up on the opposite side from where the leaving group was, and the other three groups have flipped over: the configuration is inverted.',
      'The nucleophile takes the exact place of the leaving group, so the configuration is unchanged.',
      'A racemic mixture forms, because the nucleophile attacks from either side.',
      'The three other groups end up in one plane with the carbon atom.'
    ],
    answer: 0,
    misconception: {
      1: 'Attack is from the back, not from the front where the leaving group sits. So the arrangement cannot be retained.',
      2: 'Attack from either side happens when there is a planar carbocation, in SN1. SN2 has no carbocation.',
      3: 'The three groups are planar only in the transition state. In the product they point the other way, like an umbrella turned inside out.'
    },
    hints: ['Picture an umbrella in a strong wind.'],
    solution: '<p>As the new bond forms at the back and the old bond breaks at the front, the three other groups pass through a flat arrangement (in the transition state) and end up pointing the other way. This inversion makes SN2 stereospecific.</p>'
  },
  {
    id: 'r3-4h-q029', level: 'ahl', tier: 'challenge', type: 'short', marks: 3,
    syllabus: 'Reactivity 3.4.9',
    stem: '<p>3-bromo-3-methylhexane, <span class="chem">CH3CH2C(CH3)(Br)CH2CH2CH3</span>, has a chiral carbon atom. A sample containing only one enantiomer reacts with <span class="chem">OH-</span>(aq) by an SN1 mechanism.</p><p>Predict whether the alcohol product rotates plane-polarized light. Explain your answer.</p>',
    answer: '<p>The product does not rotate plane-polarized light. In SN1 the C–Br bond breaks first, giving a carbocation that is trigonal planar. OH<sup>−</sup> can attack either face of the planar carbocation with equal probability, so the two enantiomers of the alcohol form in equal amounts: a racemic mixture, which is optically inactive.</p>',
    markscheme: [
      'Carbocation intermediate is (trigonal) planar.',
      'Nucleophile attacks from either side / both faces with equal probability.',
      'Racemic mixture forms, so no (net) rotation of plane-polarized light / optically inactive.'
    ],
    hints: ['What is the shape of the carbocation?', 'Racemic mixtures were met in Structure 3.2.'],
    solution: '<p>Compare SN2: back-side attack in one step gives only one, inverted, enantiomer. In SN1 the planar intermediate loses the memory of the original arrangement.</p>'
  },
  {
    id: 'r3-4h-q030', level: 'ahl', tier: 'challenge', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.9',
    stem: '<p>Two energy profiles are sketched for substitution reactions. Profile P has one maximum. Profile Q has two maxima with a dip between them, and the first maximum is higher. Which row is correct?</p>',
    options: [
      'P: SN2, primary; Q: SN1, tertiary, with the carbocation in the dip',
      'P: SN1, tertiary; Q: SN2, primary, with the transition state in the dip',
      'P: SN2, tertiary; Q: SN1, primary, with the carbocation in the dip',
      'P: SN1, primary; Q: SN2, tertiary, with the carbocation at the higher maximum'
    ],
    answer: 0,
    misconception: {
      1: 'SN1 has two steps, so two maxima. A transition state is always at a maximum, never in a dip.',
      2: 'The mechanisms match the profiles, but the halogenoalkane classes are swapped: SN2 is for primary, SN1 for tertiary.',
      3: 'An intermediate sits in a dip; transition states sit at maxima. And SN2 is the one-step route.'
    },
    hints: ['Each step has its own maximum.', 'Intermediates sit in dips; transition states sit at maxima.'],
    solution: '<p>SN2 is one step: one maximum (the transition state). SN1 is two steps: two maxima with the carbocation intermediate in the dip. The first maximum is higher because step 1 is the slow, rate-determining step.</p>'
  },

  /* ======================= Reactivity 3.4.10 — leaving group ================== */
  {
    id: 'r3-4h-q031', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.10',
    stem: '<p>Which halogenoalkane reacts fastest with aqueous hydroxide ions under the same conditions?</p>',
    options: ['1-iodobutane', '1-chlorobutane', '1-fluorobutane', '1-bromobutane'],
    answer: 0,
    misconception: {
      1: 'The C–Cl bond is stronger than C–Br and C–I, so it breaks more slowly.',
      2: 'C–F is the most polar bond, but it is also by far the strongest. Fluoroalkanes hardly react.',
      3: 'C–Br is weaker than C–Cl, but C–I is weaker still.'
    },
    hints: ['The C–X bond breaks in the mechanism.', 'Which C–X bond is the weakest?'],
    solution: '<p>The C–I bond is the weakest of the four, so it breaks most easily and 1-iodobutane reacts fastest.</p>'
  },
  {
    id: 'r3-4h-q032', level: 'ahl', tier: 'exam', type: 'order', marks: 1,
    syllabus: 'Reactivity 3.4.10',
    stem: '<p>Put these compounds in order of their rate of hydrolysis by water, <strong>fastest first</strong>.</p>',
    options: ['1-iodopropane', '1-bromopropane', '1-chloropropane', '1-fluoropropane'],
    hints: ['The rate depends on how easily the C–X bond breaks.', 'Bond strength increases up group 17.'],
    solution: '<p>C–I &lt; C–Br &lt; C–Cl &lt; C–F in bond enthalpy, so the rate order is the reverse: iodo &gt; bromo &gt; chloro &gt; fluoro.</p>'
  },
  {
    id: 'r3-4h-q033', level: 'ahl', tier: 'exam', type: 'short', marks: 2,
    syllabus: 'Reactivity 3.4.10',
    stem: '<p>1-iodobutane reacts faster than 1-chlorobutane with aqueous sodium hydroxide. Explain this, using the data.</p>' + CX,
    answer: '<p>The C–I bond (228 kJ mol<sup>−1</sup>) is weaker than the C–Cl bond (324 kJ mol<sup>−1</sup>). The C–X bond breaks in the (rate-determining) step, so less energy is needed to break C–I: the activation energy is lower and the reaction is faster.</p>',
    markscheme: [
      'C–I bond weaker / lower bond enthalpy than C–Cl (228 vs 324 kJ mol⁻¹).',
      'Less energy needed to break the bond / lower activation energy, so faster rate.'
    ],
    hints: ['Compare the two bond enthalpies.', 'Link bond strength to activation energy.'],
    solution: '<p>Quote the data and finish the chain: weaker bond → lower activation energy → faster reaction.</p>'
  },
  {
    id: 'r3-4h-q034', level: 'ahl', tier: 'challenge', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.10',
    stem: '<p>A student says: “Fluorine is the most electronegative halogen, so the carbon in a C–F bond is the most δ+. Fluoroalkanes must therefore be attacked fastest by nucleophiles.” Which statement best evaluates this claim?</p>' + CX,
    options: [
      'The polarity argument is reasonable, but bond strength matters more: C–F is much the strongest bond, so fluoroalkanes react slowest.',
      'The claim is correct: polarity decides the rate, so fluoroalkanes react fastest.',
      'The claim is wrong because C–F is the least polar C–X bond.',
      'The claim is wrong because fluoride ions cannot exist in water.'
    ],
    answer: 0,
    misconception: {
      1: 'Experiments show the opposite order (iodo fastest). Polarity alone does not explain the data.',
      2: 'C–F is the <em>most</em> polar C–X bond. The student is right about polarity.',
      3: 'Fluoride ions are stable in water. The problem is that the C–F bond is hard to break.'
    },
    hints: ['Which order do the experiments give?', 'Which factor matches the bond enthalpy data?'],
    solution: '<p>Polarity favours fluoroalkanes, but the C–X bond must break in the mechanism. The C–F bond (492 kJ mol<sup>−1</sup>) is far stronger than C–I (228 kJ mol<sup>−1</sup>). Bond strength wins, so the rate order is R–I &gt; R–Br &gt; R–Cl &gt; R–F.</p>'
  },
  {
    id: 'r3-4h-q035', level: 'ahl', tier: 'exam', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.10',
    stem: '<p>Equal amounts of 1-chlorobutane, 1-bromobutane and 1-iodobutane are warmed in separate tubes with aqueous silver nitrate in ethanol. Which observation is expected?</p>',
    options: [
      'A yellow precipitate appears first, in the tube with 1-iodobutane.',
      'A white precipitate appears first, in the tube with 1-chlorobutane.',
      'All three precipitates appear at the same time, since all three are primary.',
      'A cream precipitate appears first, in the tube with 1-bromobutane.'
    ],
    answer: 0,
    misconception: {
      1: 'AgCl is white, but 1-chlorobutane has the strongest C–X bond of the three, so it releases its halide ion last.',
      2: 'The mechanism is the same, but the leaving group is different. The C–X bond strength changes the rate.',
      3: 'C–Br is weaker than C–Cl but stronger than C–I, so the bromo compound is in the middle.'
    },
    hints: ['The precipitate appears when the halide ion is released.', 'Which C–X bond breaks fastest?'],
    solution: '<p>The halide ion released forms a silver halide precipitate. C–I breaks fastest, so yellow AgI appears first, then cream AgBr, then white AgCl.</p>'
  },

  /* ======================= Reactivity 3.4.11 — electrophilic addition ========== */
  {
    id: 'r3-4h-q036', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.11',
    stem: '<p>In the first step of the reaction between ethene and hydrogen bromide, where does the first curly arrow start and end?</p>',
    options: [
      'From the C=C double bond to the H atom of HBr',
      'From the H atom of HBr to the C=C double bond',
      'From the Br atom of HBr to a carbon atom',
      'From the C=C double bond to the Br atom of HBr'
    ],
    answer: 0,
    misconception: {
      1: 'This reverses the electron flow. The electrons are in the C=C π bond, and they move towards the electrophile.',
      2: 'Br<sup>−</sup> only attacks in the second step, after the carbocation has formed.',
      3: 'The π electrons attack the δ+ end of H–Br, which is H, not Br.'
    },
    hints: ['Arrows start where electrons are.', 'Which end of HBr is δ+?'],
    solution: '<p>The π electrons of C=C attack the δ+ H atom. At the same time a second arrow moves the H–Br bond pair onto Br.</p>'
  },
  {
    id: 'r3-4h-q037', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.11',
    stem: '<p>The Br–Br bond is non-polar. Why can bromine act as an electrophile towards ethene?</p>',
    options: [
      'The π electrons of the C=C bond repel the electrons in Br–Br, inducing a dipole; the nearer Br becomes δ+.',
      'Bromine molecules are permanently polar.',
      'Bromine molecules split into Br<sup>+</sup> and Br<sup>−</sup> ions in the bottle before they reach the alkene.',
      'Ethene is electron-poor, so it attracts the electrons of bromine.'
    ],
    answer: 0,
    misconception: {
      1: 'Two identical atoms share the electrons equally, so Br<sub>2</sub> has no permanent dipole.',
      2: 'The bond only breaks during the reaction, as the π electrons attack. Br<sub>2</sub> is not ionized on its own.',
      3: 'The C=C bond is a region of high electron density. That is why the alkene is attacked by electrophiles.'
    },
    hints: ['What does a region of high electron density do to nearby electrons?'],
    solution: '<p>As Br<sub>2</sub> approaches the electron-rich C=C bond, its electrons are pushed away. This induces a temporary dipole: Br<sup>δ+</sup>–Br<sup>δ−</sup>. The δ+ end acts as the electrophile.</p>'
  },
  {
    id: 'r3-4h-q038', level: 'ahl', tier: 'foundation', type: 'multi', marks: 1,
    syllabus: 'Reactivity 3.4.11',
    stem: '<p>Which species act as <strong>electrophiles</strong> in electrophilic addition mechanisms? Select <strong>all</strong> that apply.</p>',
    options: [
      f('H^+') + ' from an acid catalyst',
      'the δ+ H of ' + f('HBr'),
      f('Br^-') + ' formed in the first step',
      f('H2O') + ' in the second step of hydration',
      'the δ+ Br of a polarized ' + f('Br2') + ' molecule'
    ],
    answer: [0, 1, 4],
    misconception: {
      2: f('Br^-') + ' donates a lone pair to the carbocation. It is a nucleophile.',
      3: 'In the second step water uses a lone pair on O to bond to C<sup>+</sup>. It is a nucleophile there.'
    },
    hints: ['An electrophile accepts a pair of electrons from the C=C bond.'],
    solution: '<p>Electrophiles accept the π electrons: H<sup>+</sup>, the δ+ H of HBr and the δ+ Br of Br<sub>2</sub>. Br<sup>−</sup> and H<sub>2</sub>O are the nucleophiles of step 2.</p>'
  },
  {
    id: 'r3-4h-q039', level: 'ahl', tier: 'exam', type: 'order', marks: 1,
    syllabus: 'Reactivity 3.4.11',
    stem: '<p>Put the steps of the acid-catalysed addition of water to ethene in order.</p>',
    options: [
      'The π electrons of C=C attack H<sup>+</sup>, forming a carbocation.',
      'A lone pair on the O of a water molecule forms a bond to C<sup>+</sup>.',
      'The oxygen now has three bonds and a positive charge.',
      'An O–H bond pair moves onto O and H<sup>+</sup> is released.',
      'Ethanol has formed and the catalyst is regenerated.'
    ],
    hints: ['The electrophile comes first, then the nucleophile.', 'The catalyst is given back at the end.'],
    solution: '<p>H<sup>+</sup> adds first (carbocation), water adds next (protonated alcohol, CH<sub>3</sub>CH<sub>2</sub>OH<sub>2</sub><sup>+</sup>), and losing H<sup>+</sup> gives ethanol and regenerates the catalyst.</p>'
  },
  {
    id: 'r3-4h-q040', level: 'ahl', tier: 'exam', type: 'short', marks: 4,
    syllabus: 'Reactivity 3.4.11',
    stem: '<p>Describe the mechanism of the reaction between ethene and bromine. Include what the curly arrows, the intermediate and the product would show.</p>',
    answer: '<p>As Br<sub>2</sub> approaches the C=C bond, a dipole is induced (Br<sup>δ+</sup>–Br<sup>δ−</sup>). A curly arrow goes from the C=C bond to the δ+ Br, and a second arrow goes from the Br–Br bond to the δ− Br. This gives a carbocation, CH<sub>2</sub>BrCH<sub>2</sub><sup>+</sup>, and a bromide ion. A curly arrow from a lone pair on Br<sup>−</sup> to C<sup>+</sup> forms the product, 1,2-dibromoethane, CH<sub>2</sub>BrCH<sub>2</sub>Br.</p>',
    markscheme: [
      'Induced dipole in Br₂ / δ+ and δ− shown; curly arrow from C=C bond to the δ+ Br.',
      'Curly arrow from the Br–Br bond to the other Br.',
      'Carbocation intermediate CH₂BrCH₂⁺ (+ on the correct carbon) and Br⁻.',
      'Curly arrow from a lone pair on Br⁻ to C⁺, giving CH₂BrCH₂Br.'
    ],
    hints: ['Bromine has no permanent dipole. What does the alkene do to it?', 'Two steps; the carbocation is in between.'],
    solution: '<p>The carbocation intermediate is the expected mechanism at this level. A cyclic bromonium ion is not required.</p>'
  },
  {
    id: 'r3-4h-q041', level: 'ahl', tier: 'exam', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.11',
    stem: '<p>Ethene reacts with steam in the presence of an acid catalyst. What is the role of <span class="chem">H+</span> in the mechanism?</p>',
    options: [
      'It is the electrophile in the first step and is regenerated in the last step, so it acts as a catalyst.',
      'It is the nucleophile that attacks the carbocation.',
      'It is used up, so it is a reactant, not a catalyst.',
      'It removes a hydride ion from ethene to start the reaction.'
    ],
    answer: 0,
    misconception: {
      1: f('H^+') + ' has no electron pair to give. Water is the nucleophile.',
      2: 'H<sup>+</sup> is released again when the protonated alcohol loses a proton.',
      3: 'Nothing is removed from ethene. The π electrons attack H<sup>+</sup>.'
    },
    hints: ['Follow H<sup>+</sup> through every step.'],
    solution: '<p>Step 1: C=C attacks H<sup>+</sup> (electrophile). Step 2: water attacks C<sup>+</sup>. Step 3: the protonated alcohol loses H<sup>+</sup>. One H<sup>+</sup> in, one H<sup>+</sup> out: a catalyst.</p>'
  },
  {
    id: 'r3-4h-q042', level: 'ahl', tier: 'exam', type: 'numeric', marks: 1,
    syllabus: 'Reactivity 3.4.11',
    stem: '<p>How many curly arrows are needed to show the complete mechanism of the reaction between ethene and hydrogen bromide?</p>',
    answer: 3, tolerance: { abs: 0.01 }, unit: 'arrows',
    hints: ['Step 1 has two arrows: one makes a bond, one breaks a bond.', 'Step 2 has one arrow.'],
    solution: '<ul><li>Arrow 1: C=C bond → H.</li><li>Arrow 2: H–Br bond → Br.</li><li>Arrow 3: lone pair on Br<sup>−</sup> → C<sup>+</sup>.</li></ul><p>Total: <strong>3</strong>.</p>'
  },

  /* ======================= Reactivity 3.4.12 — carbocation stability ========== */
  {
    id: 'r3-4h-q043', level: 'ahl', tier: 'foundation', type: 'order', marks: 1,
    syllabus: 'Reactivity 3.4.12',
    stem: '<p>Put these carbocations in order of stability, <strong>least stable first</strong>.</p>',
    options: [
      '<span class="chem">CH3CH2CH2<span></span></span><sup>+</sup> (positive charge on the end carbon)',
      '<span class="chem">CH3CHCH3<span></span></span> with the positive charge on the middle carbon',
      '<span class="chem">(CH3)3C<span></span></span><sup>+</sup>'
    ],
    hints: ['Count the alkyl groups on the positive carbon.', 'More alkyl groups, more stable.'],
    solution: '<p>Primary (1 alkyl group) &lt; secondary (2) &lt; tertiary (3). Alkyl groups push electron density towards C<sup>+</sup> and spread the charge.</p>'
  },
  {
    id: 'r3-4h-q044', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.12',
    stem: '<p>What is the major product when propene reacts with hydrogen bromide?</p>',
    options: ['2-bromopropane', '1-bromopropane', '1,2-dibromopropane', 'propan-2-ol'],
    answer: 0,
    misconception: {
      1: '1-bromopropane forms through the primary carbocation, which is less stable. It is only the minor product.',
      2: 'Two Br atoms add when the reagent is Br<sub>2</sub>. HBr adds one H and one Br.',
      3: 'An alcohol forms with water and an acid catalyst, not with HBr.'
    },
    hints: ['Which carbocation forms when H adds to the CH<sub>2</sub> end?'],
    solution: '<p>H adds to the CH<sub>2</sub> carbon, giving the secondary carbocation CH<sub>3</sub>C<sup>+</sup>HCH<sub>3</sub>. Br<sup>−</sup> bonds to it, giving 2-bromopropane, CH<sub>3</sub>CHBrCH<sub>3</sub>.</p>'
  },
  {
    id: 'r3-4h-q045', level: 'ahl', tier: 'exam', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.12',
    stem: '<p>Why is a tertiary carbocation more stable than a primary carbocation?</p>',
    options: [
      'Its three alkyl groups release electron density towards the positive carbon, spreading the charge.',
      'Its three alkyl groups withdraw electron density from the positive carbon.',
      'It has more hydrogen atoms on the positive carbon to share the charge.',
      'It has a larger positive charge, so it attracts nucleophiles more strongly.'
    ],
    answer: 0,
    misconception: {
      1: 'The direction is reversed. Alkyl groups are electron-releasing (positive inductive effect).',
      2: 'A tertiary carbocation has no H atoms on the positive carbon. It is the alkyl groups that stabilize it.',
      3: 'Every carbocation here carries a charge of +1. Stability comes from how well the charge is spread.'
    },
    hints: ['Think about the inductive effect of alkyl groups.'],
    solution: '<p>Alkyl groups push electron density along their σ bonds towards C<sup>+</sup> (positive inductive effect). Three alkyl groups spread the positive charge more than one, so the tertiary carbocation is more stable.</p>'
  },
  {
    id: 'r3-4h-q046', level: 'ahl', tier: 'exam', type: 'short', marks: 3,
    syllabus: 'Reactivity 3.4.12',
    stem: '<p>2-methylpropene, <span class="chem">CH2=C(CH3)2</span>, reacts with hydrogen chloride. Predict the major product and explain why it is formed.</p>',
    answer: '<p>Major product: 2-chloro-2-methylpropane, (CH<sub>3</sub>)<sub>3</sub>CCl. When H adds to the CH<sub>2</sub> carbon, the tertiary carbocation (CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup> forms. The other carbocation would be primary, <sup>+</sup>CH<sub>2</sub>CH(CH<sub>3</sub>)<sub>2</sub>. The tertiary carbocation is more stable because its three alkyl groups push electron density towards C<sup>+</sup> (positive inductive effect), so it forms preferentially and Cl<sup>−</sup> bonds to it.</p>',
    markscheme: [
      '2-chloro-2-methylpropane / (CH₃)₃CCl.',
      'Formed through the tertiary carbocation (CH₃)₃C⁺ (rather than the primary one).',
      'Tertiary carbocation more stable: three alkyl groups release electron density / positive inductive effect.'
    ],
    hints: ['Draw both carbocations.', 'Which one has more alkyl groups on C<sup>+</sup>?'],
    solution: '<p>Naming a rule earns nothing here; the marks are for the carbocation reasoning.</p>'
  },
  {
    id: 'r3-4h-q047', level: 'ahl', tier: 'exam', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.12',
    stem: '<p>2-methylbut-2-ene, <span class="chem">(CH3)2C=CHCH3</span>, reacts with steam in the presence of an acid catalyst. What is the major product?</p>',
    options: ['2-methylbutan-2-ol', '3-methylbutan-2-ol', '2-methylbutan-1-ol', '2-methylbutane'],
    answer: 0,
    misconception: {
      1: 'This forms through the secondary carbocation (H added to the C(CH<sub>3</sub>)<sub>2</sub> carbon). The tertiary carbocation is more stable.',
      2: 'Neither carbon of the C=C is C1, so no primary alcohol can form here.',
      3: 'Adding H<sub>2</sub> (hydrogenation) would give the alkane. Water adds H and OH.'
    },
    hints: ['Which carbon of the C=C carries two methyl groups?', 'Put the + on that carbon. What type of carbocation is it?'],
    solution: '<p>H<sup>+</sup> adds to the CH carbon, leaving the + on the carbon bonded to two CH<sub>3</sub> groups and one CH<sub>2</sub>CH<sub>3</sub> group, a tertiary carbocation. Water bonds there: (CH<sub>3</sub>)<sub>2</sub>C(OH)CH<sub>2</sub>CH<sub>3</sub>, 2-methylbutan-2-ol.</p>'
  },
  {
    id: 'r3-4h-q048', level: 'ahl', tier: 'challenge', type: 'multi', marks: 1,
    syllabus: 'Reactivity 3.4.12',
    stem: '<p>But-1-ene reacts with hydrogen bromide. Which statements are correct? Select <strong>all</strong> that apply.</p>',
    options: [
      'The major product is 2-bromobutane.',
      'The major product contains a chiral carbon atom.',
      'The major product forms as a racemic mixture, because Br<sup>−</sup> can attack the planar carbocation from either face.',
      'The major product forms through a primary carbocation.',
      'The minor product, 1-bromobutane, is chiral.'
    ],
    answer: [0, 1, 2],
    misconception: {
      3: 'The major product comes from the secondary carbocation, CH<sub>3</sub>C<sup>+</sup>HCH<sub>2</sub>CH<sub>3</sub>.',
      4: 'In 1-bromobutane every carbon has at least two identical groups (two H atoms), so it has no chiral carbon.'
    },
    hints: ['Find the major product first.', 'Does C2 of 2-bromobutane have four different groups? What shape is the carbocation?'],
    solution: '<p>H adds to C1, giving the secondary carbocation; Br<sup>−</sup> gives 2-bromobutane. C2 carries H, Br, CH<sub>3</sub> and CH<sub>2</sub>CH<sub>3</sub>, so it is chiral. The carbocation is planar, so both faces are attacked equally: a racemic mixture.</p>'
  },
  {
    id: 'r3-4h-q049', level: 'ahl', tier: 'challenge', type: 'short', marks: 4,
    syllabus: 'Reactivity 3.4.12',
    stem: '<p>A chemist wants to make 2-methylpropan-2-ol from 2-methylpropene in two steps, with a halogenoalkane in between.</p><p>(a) State the reagents for each step and the halogenoalkane formed. (b) Identify the substitution mechanism in step 2 and explain your choice.</p>',
    answer: '<p>(a) Step 1: HBr (or HCl) adds to 2-methylpropene, giving 2-bromo-2-methylpropane (major product, via the tertiary carbocation). Step 2: warm with aqueous NaOH (OH<sup>−</sup>), giving 2-methylpropan-2-ol. (b) SN1: the halogenoalkane is tertiary, so it forms a stable tertiary carbocation (inductive effect of three alkyl groups), and the crowded carbon blocks back-side attack.</p>',
    markscheme: [
      'Step 1: HBr/HCl, giving 2-bromo- (or 2-chloro-) 2-methylpropane.',
      'Step 2: aqueous NaOH / OH⁻(aq) (warm).',
      'SN1.',
      'Tertiary halogenoalkane: stable tertiary carbocation / steric hindrance prevents SN2.'
    ],
    hints: ['Step 1 is an electrophilic addition to an unsymmetrical alkene.', 'Classify the halogenoalkane before choosing SN1 or SN2.'],
    solution: '<p>Both steps go through the same tertiary carbocation, (CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup>. The direct route, steam with an acid catalyst, gives the same alcohol in one step.</p>'
  },

  /* ======================= Reactivity 3.4.13 — benzene ======================== */
  {
    id: 'r3-4h-q050', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.13',
    stem: '<p>What type of reaction occurs between benzene and a positively charged electrophile, E<sup>+</sup>?</p>',
    options: ['Electrophilic substitution', 'Electrophilic addition', 'Nucleophilic substitution', 'Radical substitution'],
    answer: 0,
    misconception: {
      1: 'Addition would destroy the delocalized ring. Benzene keeps it by swapping an H for E.',
      2: 'Benzene is attacked by an electrophile (it donates the electrons), not by a nucleophile.',
      3: 'E<sup>+</sup> is a charged species and the electrons move in pairs; no radicals are involved.'
    },
    hints: ['Benzene is electron-rich.', 'What happens to the delocalized ring?'],
    solution: '<p>The electron-rich ring attacks the electrophile and then loses H<sup>+</sup>, restoring the ring: electrophilic substitution.</p>'
  },
  {
    id: 'r3-4h-q051', level: 'ahl', tier: 'foundation', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.13',
    stem: '<p>Why does benzene undergo substitution rather than addition?</p>',
    options: [
      'Substitution keeps the delocalized π system, which makes benzene especially stable.',
      'Benzene has no π electrons, so it cannot add.',
      'Addition would need a nucleophile, which benzene cannot provide.',
      'Benzene contains three separate C=C bonds that are too strong to break.'
    ],
    answer: 0,
    misconception: {
      1: 'Benzene has six delocalized π electrons. They are what the electrophile is attracted to.',
      2: 'The ring itself provides the electron pair. The problem with addition is losing delocalization.',
      3: 'Benzene does not contain separate C=C bonds; its π electrons are delocalized over the whole ring.'
    },
    hints: ['Think about the stability that delocalization gives (Structure 2.2).'],
    solution: '<p>Delocalization makes benzene more stable than a ring with three separate C=C bonds. Addition would lose this stability; substitution restores the delocalized ring in the final step.</p>'
  },
  {
    id: 'r3-4h-q052', level: 'ahl', tier: 'exam', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.13',
    stem: '<p>Which statement describes the intermediate in the reaction of benzene with E<sup>+</sup>?</p>',
    options: [
      'One carbon is bonded to both H and E; the positive charge is delocalized over the other five carbons.',
      'The ring of six delocalized π electrons is intact and E carries the positive charge.',
      'It is a negative ion, because benzene has gained a pair of electrons.',
      'It is a radical, because one electron from the ring moved to E.'
    ],
    answer: 0,
    misconception: {
      1: 'Two π electrons formed the C–E bond, so the full delocalized ring cannot be intact. Draw a horseshoe, not a full circle.',
      2: 'Benzene gave a pair of electrons to E<sup>+</sup>, so the intermediate carries the + charge.',
      3: 'A pair of electrons moved (a full curly arrow), so no unpaired electron is formed.'
    },
    hints: ['Two of the six π electrons are now in the C–E bond.'],
    solution: '<p>The intermediate has an sp<sup>3</sup> carbon bonded to H and E. Four π electrons and the + charge are spread over the other five carbons (the horseshoe).</p>'
  },
  {
    id: 'r3-4h-q053', level: 'ahl', tier: 'exam', type: 'short', marks: 4,
    syllabus: 'Reactivity 3.4.13',
    stem: '<p>Describe the mechanism of the reaction between benzene and an electrophile E<sup>+</sup>. State what the curly arrows, the intermediate and the products would show.</p>',
    answer: '<p>A curly arrow goes from the delocalized π ring (inside the circle) to E<sup>+</sup>. The intermediate has E and H on the same carbon, with a horseshoe-shaped partial ring (open towards that carbon) and a + charge inside it. A curly arrow goes from the C–H bond back into the ring. The products are C<sub>6</sub>H<sub>5</sub>E and H<sup>+</sup>.</p>',
    markscheme: [
      'Curly arrow from the delocalized ring / π electrons to E⁺.',
      'Intermediate: horseshoe (partial delocalization) with + charge, H and E on the same carbon.',
      'Curly arrow from the C–H bond into the ring.',
      'Products C₆H₅E and H⁺.'
    ],
    hints: ['Three stages: attack, intermediate, restore the ring.', 'Where does the H go?'],
    solution: '<p>A common lost mark: drawing a full circle in the intermediate. The carbon bonded to H and E is no longer part of the delocalized system.</p>'
  },
  {
    id: 'r3-4h-q054', level: 'ahl', tier: 'challenge', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.13',
    stem: '<p>In the nitration of benzene, a mixture of concentrated nitric acid and concentrated sulfuric acid is used. Which species is the electrophile that attacks the ring?</p>',
    options: [f('NO2^+'), f('NO3^-'), f('HNO3'), f('HSO4^-')],
    answer: 0,
    misconception: {
      1: 'The nitrate ion is negative. It would be repelled by the electron-rich ring, not attracted to it.',
      2: 'Nitric acid is a neutral molecule. In the mixture it is converted into a positive ion that is a much stronger electrophile.',
      3: 'The hydrogensulfate ion is negative. In the last step it can take the H<sup>+</sup> released by the intermediate.'
    },
    hints: ['An electrophile is attracted to electrons. Which species is positive?'],
    solution: '<p>The nitronium ion, NO<sub>2</sub><sup>+</sup>, forms in the acid mixture: ' + '<span class="chem">HNO3 + 2H2SO4 -> NO2+ + H3O+ + 2HSO4-</span>' + '. It attacks the ring as E<sup>+</sup>. The product is nitrobenzene, C<sub>6</sub>H<sub>5</sub>NO<sub>2</sub>.</p>'
  },
  {
    id: 'r3-4h-q055', level: 'ahl', tier: 'challenge', type: 'order', marks: 1,
    syllabus: 'Reactivity 3.4.13',
    stem: '<p>Put these events in the nitration of benzene in order.</p>',
    options: [
      'Concentrated sulfuric acid reacts with nitric acid to produce NO<sub>2</sub><sup>+</sup>.',
      'The delocalized π electrons of the ring attack NO<sub>2</sub><sup>+</sup>.',
      'A positively charged intermediate forms, with H and NO<sub>2</sub> on the same carbon.',
      'The C–H bond pair moves into the ring and H<sup>+</sup> is lost.',
      'Nitrobenzene forms and the delocalized ring is restored.'
    ],
    hints: ['The electrophile must exist before it can be attacked.'],
    solution: '<p>Form the electrophile → attack by the ring → intermediate → loss of H<sup>+</sup> → product with the ring restored.</p>'
  },
  {
    id: 'r3-4h-q056', level: 'ahl', tier: 'challenge', type: 'multi', marks: 1,
    syllabus: 'Reactivity 3.4.13',
    stem: '<p>Compare the reaction of benzene with E<sup>+</sup> and the reaction of ethene with HBr. Which statements are correct? Select <strong>all</strong> that apply.</p>',
    options: [
      'In both, the first curly arrow starts at π electrons.',
      'In both, the intermediate carries a positive charge.',
      'In both, the final step is attack by a nucleophile on the intermediate.',
      'Both are addition reactions.',
      'In both, the organic reactant acts as a Lewis base in the first step.'
    ],
    answer: [0, 1, 4],
    misconception: {
      2: 'For benzene the final step is the loss of H<sup>+</sup> from the intermediate, which restores the ring. No nucleophile adds.',
      3: 'Benzene undergoes substitution: E replaces H.'
    },
    hints: ['What does each intermediate do next?'],
    solution: '<p>Both start with π electrons attacking an electrophile (the organic molecule is the Lewis base) and give a positive intermediate. Then ethene\'s carbocation adds Br<sup>−</sup> (addition), while benzene\'s intermediate loses H<sup>+</sup> (substitution).</p>'
  }

  ]);
})();
