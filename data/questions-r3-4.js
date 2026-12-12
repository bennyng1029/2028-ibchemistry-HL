/* ==========================================================================
   Structure Lab — question bank for Reactivity 3.4 Electron-pair sharing
   reactions: SL and HL core (understandings 3.4.1–3.4.5).
   Schema: docs/AUTHORING.md section 4.  All questions are original.
   The Additional HL understandings 3.4.6–3.4.13 (Lewis acids and bases,
   complex ions, SN1/SN2, leaving groups, addition mechanisms, carbocations,
   benzene) are in data/questions-r3-4h.js, not here.

   Scope (docs/research/syllabus-reactivity3.md, 3.4 and 7d): recognize
   nucleophiles (neutral and negative) and electrophiles; heterolytic fission
   and full curly arrows; nucleophilic substitution equations (halogenoalkane
   + OH-) with the electron-pair movement; alkene + H2 / X2 / HX / H2O
   equations; bromine water.  No SN1/SN2 names, no transition states, no
   carbocation mechanisms, no "major product" questions, no Markovnikov.
   Molar masses from data booklet Ar values (S1.chem.molarMass): C2H5Br 108.97,
   C2H6O 46.08, C2H4 28.06, C2H4Br2 187.86, Br2 159.80, C4H9Br 137.03,
   C4H10O 74.14.  Every numeric answer was recomputed in node.
   ========================================================================== */
(function () {
  'use strict';
  var S1 = window.S1;
  if (!S1 || !S1.questions) return;
  function c(s) { return '<span class="chem">' + s + '</span>'; }
  function m(lines) { return lines.map(function (l) { return '<div class="worked__math">' + l + '</div>'; }).join(''); }
  var GM = '<span class="unit">g mol-1</span>';

  S1.questions.register('r3-4', [

  /* ---------------------------------------------------------------- foundation */
  {
    id: 'r3-4-q001', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.1',
    stem: '<p>Which species can act as a nucleophile?</p>',
    options: [c('NH3'), c('H+'), c('CH4'), c('NO2+')],
    answer: 0,
    misconception: {
      1: 'H<sup>+</sup> has no electrons to donate. It can only accept a pair, so it is an electrophile.',
      2: 'Methane has no lone pair. All its electrons are in C–H bonds, so it cannot donate a pair.',
      3: 'A positive ion attracts electrons. NO<sub>2</sub><sup>+</sup> is an electrophile.'
    },
    solution: '<p>A nucleophile donates a pair of electrons. Ammonia has a lone pair on nitrogen, so it is a nucleophile even though it is neutral.</p>'
  },
  {
    id: 'r3-4-q002', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.4',
    stem: '<p>Which species is an electrophile?</p>',
    options: [c('H+'), c('OH-'), c('H2O'), c('Cl-')],
    answer: 0,
    misconception: {
      1: 'Hydroxide has lone pairs and a negative charge: it donates a pair. That makes it a nucleophile.',
      2: 'Water has two lone pairs on oxygen. It acts as a nucleophile.',
      3: 'Chloride has four lone pairs and a negative charge. It donates, so it is a nucleophile.'
    },
    solution: '<p>An electrophile accepts a pair of electrons. H<sup>+</sup> has no electrons at all, so it can accept a pair to form a bond.</p>'
  },
  {
    id: 'r3-4-q003', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.1',
    stem: '<p>Which statement describes a nucleophile?</p>',
    options: ['It forms a new bond by donating a pair of electrons.', 'It forms a new bond by accepting a pair of electrons.', 'It donates a proton.', 'It has an unpaired electron.'],
    answer: 0,
    misconception: {
      1: 'Accepting a pair describes an electrophile.',
      2: 'A proton donor is a Brønsted–Lowry acid (Reactivity 3.1).',
      3: 'A species with an unpaired electron is a radical (Reactivity 3.3).'
    },
    solution: '<p>A nucleophile is an electron-pair donor: it forms a bond to its partner (the electrophile) by donating both bonding electrons.</p>'
  },
  {
    id: 'r3-4-q004', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.3',
    stem: '<p>What happens in heterolytic fission of a covalent bond?</p>',
    options: ['Both bonding electrons go to one fragment, and ions form.', 'Each fragment takes one bonding electron, and radicals form.', 'Two ions join to form a covalent bond.', 'A pair of electrons is shared more equally.'],
    answer: 0,
    misconception: {
      1: 'That is homolytic fission (Reactivity 3.3).',
      2: 'That describes bond formation, not fission (breaking).',
      3: 'Fission means the bond breaks. The pair is not shared any more.'
    },
    solution: '<p>"Hetero" means different: the two fragments end up different, one with both electrons (a negative ion) and one with none of them (a positive ion).</p>'
  },
  {
    id: 'r3-4-q005', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.3',
    stem: '<p>In a reaction mechanism, what does a full curly arrow (with a complete arrowhead) show?</p>',
    options: ['the movement of a pair of electrons', 'the movement of one electron', 'the movement of an atom', 'the direction of the reaction'],
    answer: 0,
    misconception: {
      1: 'One electron is shown by a fishhook arrow with half a head.',
      2: 'Curly arrows show electrons, not atoms. Atoms follow the electrons.',
      3: 'The reaction arrow (→) between reactants and products shows direction. Curly arrows show electron pairs.'
    },
    solution: '<p>A full curly arrow shows a pair of electrons moving: from a lone pair, bond or negative charge to an atom or bond.</p>'
  },
  {
    id: 'r3-4-q006', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.2',
    stem: '<p>What is the organic product when bromoethane is warmed with aqueous sodium hydroxide?</p>',
    options: ['ethanol', 'ethane', 'ethanoic acid', 'bromoethanol'],
    answer: 0,
    misconception: {
      1: 'The bromine is replaced by the OH group of the nucleophile, not by a hydrogen atom.',
      2: 'Ethanoic acid would need oxidation (Reactivity 3.2). Substitution only swaps Br for OH.',
      3: 'In substitution the Br leaves; it is not kept alongside the new OH group.'
    },
    solution: '<p>' + c('CH3CH2Br + OH- -> CH3CH2OH + Br-') + '. The hydroxide ion substitutes the bromine, giving ethanol.</p>'
  },
  {
    id: 'r3-4-q007', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.5',
    stem: '<p>What is the product when ethene reacts with bromine?</p>',
    options: ['1,2-dibromoethane', 'bromoethane', '1,1-dibromoethane', 'bromoethene'],
    answer: 0,
    misconception: {
      1: 'Bromoethane has only one Br. Br<sub>2</sub> adds two Br atoms, one to each carbon.',
      2: 'In addition, one atom adds to each carbon of the double bond, so the two Br atoms end up on different carbons.',
      3: 'Bromoethene still has a C=C. Addition removes the double bond.'
    },
    solution: '<p>' + c('CH2=CH2 + Br2 -> CH2BrCH2Br') + '. One Br adds to each carbon: 1,2-dibromoethane.</p>'
  },
  {
    id: 'r3-4-q008', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.5',
    stem: '<p>Bromine water is shaken with cyclohexene. What colour change is seen?</p>',
    options: ['orange to colourless', 'colourless to orange', 'orange to green', 'no change'],
    answer: 0,
    misconception: {
      1: 'Bromine water starts orange. The colour disappears as the bromine is used up.',
      2: 'Orange to green is the colour change of acidified dichromate when it oxidizes an alcohol.',
      3: 'No change is what an alkane gives. Cyclohexene has a C=C bond, so it reacts.'
    },
    solution: '<p>The bromine adds across the C=C bond and is used up, so the orange colour goes: orange to colourless.</p>'
  },
  {
    id: 'r3-4-q009', level: 'sl', tier: 'foundation', type: 'multi', marks: 1,
    syllabus: 'Reactivity 3.4.1',
    stem: '<p>Select <strong>all</strong> the species that can act as nucleophiles.</p>',
    options: [c('OH-'), c('H2O'), c('CH4'), c('Cl-'), c('H+'), c('NH3')],
    answer: [0, 1, 3, 5],
    misconception: {
      2: 'Methane has no lone pair to donate.',
      4: 'H<sup>+</sup> has no electrons. It accepts a pair: an electrophile.'
    },
    solution: '<p>OH<sup>−</sup>, H<sub>2</sub>O, Cl<sup>−</sup> and NH<sub>3</sub> each have at least one lone pair. Two are negative and two are neutral: both kinds can be nucleophiles.</p>'
  },
  {
    id: 'r3-4-q010', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.5',
    stem: '<p>Which reagent and conditions convert ethene into ethanol?</p>',
    options: ['steam with an acid catalyst, at high temperature and pressure', 'warm aqueous sodium hydroxide', 'hydrogen with a nickel catalyst', 'chlorine in UV light'],
    answer: 0,
    misconception: {
      1: 'Aqueous hydroxide turns a halogenoalkane into an alcohol. It does not add to an alkene.',
      2: 'Hydrogen adds H to each carbon, giving ethane, not ethanol.',
      3: 'Chlorine adds to ethene to give 1,2-dichloroethane; there is no O in the reagent.'
    },
    solution: '<p>' + c('CH2=CH2 + H2O -> CH3CH2OH') + ', with steam and an acid catalyst (such as phosphoric acid) at high temperature and pressure.</p>'
  },
  {
    id: 'r3-4-q011', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.2',
    stem: '<p>Iodomethane reacts with hydroxide ions: ' + c('CH3I + OH- -> CH3OH + I-') + '. What is the leaving group?</p>',
    options: [c('I-'), c('OH-'), c('CH3+'), c('H+')],
    answer: 0,
    misconception: {
      1: 'OH<sup>−</sup> is the nucleophile: it arrives and forms the new bond.',
      2: 'The carbon stays in the organic product. The leaving group is what is pushed off the carbon.',
      3: 'No H<sup>+</sup> is lost in this reaction.'
    },
    solution: '<p>The C–I bond breaks heterolytically and both electrons go with the iodine, which leaves as I<sup>−</sup>: the leaving group.</p>'
  },
  {
    id: 'r3-4-q012', level: 'sl', tier: 'foundation', type: 'short', marks: 2,
    syllabus: 'Reactivity 3.4.4',
    stem: '<p>State what is meant by an <strong>electrophile</strong>, and give one example.</p>',
    answer: '<p>A reactant that forms a bond to its partner (the nucleophile) by accepting a pair of electrons: an electron-pair acceptor. Examples: H<sup>+</sup>, NO<sub>2</sub><sup>+</sup>, the δ+ H of HBr, Br<sub>2</sub> (polarized by an alkene).</p>',
    markscheme: ['Electron-pair acceptor / accepts a pair of electrons to form a (covalent) bond.', 'Correct example, e.g. H<sup>+</sup>, NO<sub>2</sub><sup>+</sup>, HBr, Br<sub>2</sub>, a halogenoalkane.'],
    hints: ['It is the partner of a nucleophile.']
  },
  {
    id: 'r3-4-q013', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.5',
    stem: '<p>Why are alkenes attacked by electrophiles?</p>',
    options: ['The C=C double bond is a region of high electron density.', 'The carbon atoms of a C=C bond are δ+.', 'Alkenes have lone pairs on their carbon atoms.', 'The C=C bond is weaker than a C–C single bond.'],
    answer: 0,
    misconception: {
      1: 'The two carbons of C=C have the same electronegativity, so the bond is not polar. It is electron-rich, not electron-poor.',
      2: 'Carbon in an alkene has no lone pairs. The electrons that attract electrophiles are the bonding pairs of the double bond.',
      3: 'A C=C bond is stronger than a C–C single bond (though less than twice as strong). Electron density, not weakness, attracts electrophiles.'
    },
    solution: '<p>A double bond puts two pairs of electrons between the same two carbon atoms. This electron-rich region attracts electrophiles, which accept a pair from it.</p>'
  },

  /* ---------------------------------------------------------------- exam */
  {
    id: 'r3-4-q014', level: 'sl', tier: 'exam', type: 'short', marks: 2,
    syllabus: 'Reactivity 3.4.2',
    stem: '<p>1-chloropropane is warmed with aqueous sodium hydroxide. Write an ionic equation for the reaction and name the organic product.</p>',
    answer: '<p>' + c('CH3CH2CH2Cl + OH- -> CH3CH2CH2OH + Cl-') + '</p><p>Propan-1-ol.</p>',
    markscheme: ['Correct equation: ' + c('CH3CH2CH2Cl + OH- -> CH3CH2CH2OH + Cl-') + ' (accept with NaOH and NaCl).', 'Propan-1-ol (accept 1-propanol).'],
    hints: ['The OH group takes the place of the Cl atom on the same carbon.']
  },
  {
    id: 'r3-4-q015', level: 'sl', tier: 'exam', type: 'short', marks: 2,
    syllabus: 'Reactivity 3.4.3',
    stem: '<p>Hydrogen chloride can undergo heterolytic fission. Write an equation for this and explain which atom keeps the bonding pair.</p>',
    answer: '<p>' + c('HCl -> H+ + Cl-') + '. Chlorine (3.2) is more electronegative than hydrogen (2.2), so it attracts the bonding pair more strongly and keeps both electrons, becoming Cl<sup>−</sup>.</p>',
    markscheme: ['Equation ' + c('HCl -> H+ + Cl-') + ' with both charges.', 'Cl is more electronegative (attracts the bonding pair more), so it takes both electrons.'],
    hints: ['Use electronegativity values from the data booklet.']
  },
  {
    id: 'r3-4-q016', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.3',
    stem: '<p>The C–Cl bond in chloromethane breaks heterolytically. Which pair of species forms?</p>',
    options: [c('CH3+') + ' and ' + c('Cl-'), c('CH3-') + ' and ' + c('Cl+'), c('•CH3') + ' and ' + c('Cl•'), c('CH3Cl+') + ' and ' + c('e-')],
    answer: 0,
    misconception: {
      1: 'The more electronegative atom takes the pair. Cl (3.2) is more electronegative than C (2.6), so Cl becomes negative.',
      2: 'Radicals form in homolytic fission, where each fragment takes one electron.',
      3: 'Losing an electron is ionization. Fission breaks a bond into two fragments.'
    },
    solution: '<p>Cl is more electronegative, so it takes both electrons: ' + c('CH3Cl -> CH3+ + Cl-') + '.</p>'
  },
  {
    id: 'r3-4-q017', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.2',
    stem: '<p>A student draws curly arrows for the reaction of OH<sup>−</sup> with bromomethane. Where should the arrow that forms the new C–O bond start?</p>',
    options: ['at a lone pair on the oxygen atom of OH<sup>−</sup>', 'at the carbon atom, pointing to the oxygen', 'at the hydrogen atom of OH<sup>−</sup>', 'at the bromine atom'],
    answer: 0,
    misconception: {
      1: 'Arrows go from the electron-pair donor to the acceptor. The nucleophile (OH<sup>−</sup>) gives the pair, so the arrow points towards the carbon.',
      2: 'The hydrogen of OH<sup>−</sup> has no lone pair. Arrows start where the electrons are.',
      3: 'The arrow involving bromine starts at the C–Br bond and points to Br. It does not form the C–O bond.'
    },
    solution: '<p>Arrow 1 starts at a lone pair (or the negative charge) on O and ends at the δ+ carbon. Arrow 2 starts at the C–Br bond and ends at Br.</p>'
  },
  {
    id: 'r3-4-q018', level: 'sl', tier: 'exam', type: 'order', marks: 1,
    syllabus: 'Reactivity 3.4.2',
    stem: '<p>Put these statements in a logical order to describe how hydroxide ions react with chloroethane.</p>',
    options: ['Cl is more electronegative than C, so the C–Cl bond is polar and the carbon is δ+.', 'A lone pair on the O of OH<sup>−</sup> is attracted to the δ+ carbon.', 'The lone pair forms a new C–O bond, and the C–Cl bond breaks with both electrons going to Cl.', 'Cl<sup>−</sup> leaves and ethanol is formed.'],
    hints: ['Start with why the carbon is attacked at all.', 'The leaving group departs at the end.'],
    solution: '<p>Polar bond → attraction of the nucleophile → new bond forms as the C–Cl bond breaks heterolytically → chloride leaves and the alcohol is the product.</p>'
  },
  {
    id: 'r3-4-q019', level: 'sl', tier: 'exam', type: 'multi', marks: 1,
    syllabus: 'Reactivity 3.4.5',
    stem: '<p>Propene, ' + c('CH2=CHCH3') + ', reacts with hydrogen bromide. Select <strong>all</strong> the products that can form.</p>',
    options: ['1-bromopropane', '2-bromopropane', '1,2-dibromopropane', 'propane'],
    answer: [0, 1],
    misconception: {
      2: 'A dibromo product needs Br<sub>2</sub>. HBr adds one H and one Br.',
      3: 'Propane would need H<sub>2</sub> and a nickel catalyst.'
    },
    solution: '<p>Propene is unsymmetrical, so the H and the Br can add either way round. H on carbon 1 and Br on carbon 2 gives 2-bromopropane; the other way gives 1-bromopropane. (Which one is the major product is Additional HL.)</p>'
  },
  {
    id: 'r3-4-q020', level: 'sl', tier: 'exam', type: 'numeric', marks: 2,
    syllabus: 'Reactivity 3.4.5',
    stem: '<p>Calculate the mass, in g, of 1,2-dibromoethane formed when 1.40 g of ethene reacts completely with bromine. (<i>M</i>: ' + c('C2H4') + ' 28.06 ' + GM + ', ' + c('C2H4Br2') + ' 187.86 ' + GM + ')</p>',
    answer: 9.3729, tolerance: '1%', sigfigs: 3, unit: 'g',
    hints: ['Find the amount of ethene in mol.', 'The equation ' + c('C2H4 + Br2 -> C2H4Br2') + ' is 1 : 1.'],
    solution: m(['<i>n</i>(ethene) = 1.40 / 28.06 = 0.049893 mol', '<i>m</i> = 0.049893 × 187.86 = <b>9.37 g</b>'])
  },
  {
    id: 'r3-4-q021', level: 'sl', tier: 'exam', type: 'numeric', marks: 2,
    syllabus: 'Reactivity 3.4.2',
    stem: '<p>Calculate the maximum mass, in g, of ethanol that can be made from 5.45 g of bromoethane with excess aqueous hydroxide ions. (<i>M</i>: ' + c('C2H5Br') + ' 108.97 ' + GM + ', ' + c('C2H6O') + ' 46.08 ' + GM + ')</p>',
    answer: 2.3046, tolerance: '1%', sigfigs: 3, unit: 'g',
    hints: ['Find the amount of bromoethane.', 'One mole of bromoethane gives one mole of ethanol.'],
    solution: m(['<i>n</i> = 5.45 / 108.97 = 0.050014 mol', '<i>m</i> = 0.050014 × 46.08 = <b>2.30 g</b>'])
  },
  {
    id: 'r3-4-q022', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.5',
    stem: '<p>What is formed when but-2-ene reacts with hydrogen chloride?</p>',
    options: ['2-chlorobutane only', '1-chlorobutane only', 'a mixture of 1-chlorobutane and 2-chlorobutane', '2,3-dichlorobutane'],
    answer: 0,
    misconception: {
      1: 'The new atoms add to the two carbons of the double bond, carbons 2 and 3. Carbon 1 is not involved.',
      2: 'But-2-ene is symmetrical, so adding H and Cl either way round gives the same compound.',
      3: 'A dichloro product needs Cl<sub>2</sub>. HCl adds one H and one Cl.'
    },
    solution: '<p>' + c('CH3CH=CHCH3 + HCl -> CH3CHClCH2CH3') + '. Because the molecule is symmetrical, there is only one product, 2-chlorobutane.</p>'
  },
  {
    id: 'r3-4-q023', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.4',
    stem: '<p>Bromine is non-polar, yet Br<sub>2</sub> acts as an electrophile towards ethene. Which statement explains this?</p>',
    options: ['The electron-rich C=C bond repels the electrons of Br–Br, so the nearer Br atom becomes δ+ and can accept a pair.', 'Br<sub>2</sub> splits into Br• radicals, which accept electrons.', 'Bromine has lone pairs, which it donates to the carbon atoms.', 'Ethene donates a proton to bromine.'],
    answer: 0,
    misconception: {
      1: 'Radicals need UV light and they do not accept pairs. Addition of bromine happens in the dark.',
      2: 'Donating lone pairs is what a nucleophile does. The electrophile accepts a pair.',
      3: 'Ethene is not acting as an acid here. The C=C electrons are what react.'
    },
    solution: '<p>As Br<sub>2</sub> approaches the double bond, the high electron density repels the Br–Br bonding pair. The molecule becomes polarized, Br<sup>δ+</sup>–Br<sup>δ−</sup>, and the δ+ end accepts a pair from the C=C bond.</p>'
  },
  {
    id: 'r3-4-q024', level: 'sl', tier: 'exam', type: 'short', marks: 3,
    syllabus: 'Reactivity 3.4.5',
    stem: '<p>Write equations for the reactions of ethene with (a) hydrogen, (b) hydrogen bromide and (c) steam. State a condition for (a) and for (c).</p>',
    answer: '<p>(a) ' + c('CH2=CH2 + H2 -> CH3CH3') + ', nickel catalyst (about 150 °C).</p><p>(b) ' + c('CH2=CH2 + HBr -> CH3CH2Br') + '</p><p>(c) ' + c('CH2=CH2 + H2O -> CH3CH2OH') + ', steam with an acid catalyst (H<sub>3</sub>PO<sub>4</sub> or H<sub>2</sub>SO<sub>4</sub>), high temperature and pressure.</p>',
    markscheme: ['(a) correct equation and nickel (Ni) catalyst / heat.', '(b) correct equation giving bromoethane.', '(c) correct equation giving ethanol, and steam / acid catalyst (H<sub>3</sub>PO<sub>4</sub> or H<sub>2</sub>SO<sub>4</sub>).'],
    hints: ['Each reagent adds one atom or group to each carbon of the double bond.']
  },
  {
    id: 'r3-4-q025', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.1',
    stem: '<p>Consider the reaction ' + c('CH3Br + NH3 -> CH3NH2 + HBr') + '. Which row identifies the nucleophile and the electrophile?</p>',
    options: ['nucleophile: NH<sub>3</sub>; electrophile: CH<sub>3</sub>Br', 'nucleophile: CH<sub>3</sub>Br; electrophile: NH<sub>3</sub>', 'nucleophile: HBr; electrophile: CH<sub>3</sub>NH<sub>2</sub>', 'nucleophile: NH<sub>3</sub>; electrophile: HBr'],
    answer: 0,
    misconception: {
      1: 'The species with the lone pair is the donor. NH<sub>3</sub> has the lone pair; the δ+ carbon of CH<sub>3</sub>Br accepts it.',
      2: 'Nucleophile and electrophile are reactants. HBr and CH<sub>3</sub>NH<sub>2</sub> are products.',
      3: 'HBr is a product here. The electrophile is the reactant that accepts the pair: the δ+ C of CH<sub>3</sub>Br.'
    },
    solution: '<p>The N lone pair of ammonia forms a new bond to the δ+ carbon of bromomethane. NH<sub>3</sub> donates (nucleophile); CH<sub>3</sub>Br accepts (electrophile); Br leaves.</p>'
  },
  {
    id: 'r3-4-q026', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.5',
    stem: '<p>Which test distinguishes hex-1-ene from hexane?</p>',
    options: ['Add bromine water in the dark: only hex-1-ene decolourizes it.', 'Add water: only hexane dissolves.', 'Add aqueous sodium hydroxide: only hex-1-ene reacts.', 'Burn them: only hexane gives carbon dioxide.'],
    answer: 0,
    misconception: {
      1: 'Both are non-polar hydrocarbons and neither dissolves in water.',
      2: 'Hydroxide ions are nucleophiles. They attack δ+ carbons, which neither compound has.',
      3: 'Both are hydrocarbons, and both burn to give carbon dioxide and water.'
    },
    solution: '<p>Hex-1-ene has a C=C bond, so bromine adds to it and the orange colour disappears. Hexane does not react in the dark, so the colour stays.</p>'
  },
  {
    id: 'r3-4-q027', level: 'sl', tier: 'exam', type: 'multi', marks: 1,
    syllabus: 'Reactivity 3.4.4',
    stem: '<p>Select <strong>all</strong> the species that can act as electrophiles.</p>',
    options: [c('H+'), c('NO2+'), c('CH3CH2Br'), c('Cl-'), c('NH3'), c('HBr')],
    answer: [0, 1, 2, 5],
    misconception: {
      3: 'Chloride ions have lone pairs and a negative charge: they donate pairs. Nucleophile.',
      4: 'Ammonia has a lone pair to donate. Nucleophile.'
    },
    solution: '<p>H<sup>+</sup> and NO<sub>2</sub><sup>+</sup> are positive. Bromoethane has a δ+ carbon that accepts a pair from a nucleophile. HBr has a δ+ hydrogen that accepts a pair from a C=C bond.</p>'
  },

  /* ---------------------------------------------------------------- challenge */
  {
    id: 'r3-4-q028', level: 'sl', tier: 'challenge', type: 'numeric', marks: 2,
    syllabus: 'Reactivity 3.4.5',
    stem: '<p>0.700 g of an alkene reacts with exactly 2.00 g of bromine, ' + c('Br2') + '. Each alkene molecule has one C=C bond. Calculate the molar mass of the alkene, in ' + GM + '. (<i>M</i>(' + c('Br2') + ') = 159.80 ' + GM + ')</p>',
    answer: 55.93, tolerance: '1%', sigfigs: 3, unit: 'g mol-1',
    hints: ['One C=C bond reacts with one Br<sub>2</sub>, so the amounts of alkene and bromine are equal.', 'M = m / n for the alkene.'],
    solution: m(['<i>n</i>(Br<sub>2</sub>) = 2.00 / 159.80 = 0.012516 mol = <i>n</i>(alkene)', '<i>M</i> = 0.700 / 0.012516 = <b>55.9 ' + GM + '</b>']) + '<p>This fits C<sub>4</sub>H<sub>8</sub> (56.12 ' + GM + '), a butene.</p>'
  },
  {
    id: 'r3-4-q029', level: 'sl', tier: 'challenge', type: 'numeric', marks: 2,
    syllabus: 'Reactivity 3.4.2',
    stem: '<p>3.00 g of 1-bromobutane is heated with excess aqueous sodium hydroxide, and 1.12 g of butan-1-ol is collected. Calculate the percentage yield. (<i>M</i>: ' + c('C4H9Br') + ' 137.03 ' + GM + ', ' + c('C4H10O') + ' 74.14 ' + GM + ')</p>',
    answer: 69.00, tolerance: '1%', sigfigs: 3, unit: '%',
    hints: ['First find the theoretical mass of butan-1-ol from 3.00 g of 1-bromobutane (1 : 1).', 'Percentage yield = actual mass / theoretical mass × 100.'],
    solution: m(['<i>n</i> = 3.00 / 137.03 = 0.021893 mol', 'theoretical mass = 0.021893 × 74.14 = 1.6231 g', 'yield = 1.12 / 1.6231 × 100 = <b>69.0 %</b>'])
  },
  {
    id: 'r3-4-q030', level: 'sl', tier: 'challenge', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.5',
    stem: '<p>An alkene X has four carbon atoms in a straight chain. X reacts with HBr to give only one product, and with Br<sub>2</sub> to give 2,3-dibromobutane. What is X?</p>',
    options: ['but-2-ene', 'but-1-ene', 'butane', 'buta-1,3-diene'],
    answer: 0,
    misconception: {
      1: 'But-1-ene would give 1,2-dibromobutane, and two possible products with HBr.',
      2: 'Butane is an alkane. It has no C=C bond for bromine or HBr to add across.',
      3: 'With two C=C bonds, enough bromine would add four Br atoms, not two.'
    },
    solution: '<p>2,3-dibromobutane has Br on carbons 2 and 3, so the double bond was between C2 and C3: but-2-ene. It is symmetrical, which is why HBr gives just one product (2-bromobutane).</p>'
  },
  {
    id: 'r3-4-q031', level: 'sl', tier: 'challenge', type: 'multi', marks: 1,
    syllabus: 'Reactivity 3.4.2',
    stem: '<p>2-bromo-2-methylpropane, ' + c('(CH3)3CBr') + ', reacts with aqueous hydroxide ions. Select <strong>all</strong> the correct statements.</p>',
    options: ['The organic product is 2-methylpropan-2-ol.', 'Bromide ion is the leaving group.', 'The C–Br bond breaks heterolytically.', 'OH<sup>−</sup> acts as an electrophile.', 'The product is a primary alcohol.'],
    answer: [0, 1, 2],
    misconception: {
      3: 'OH<sup>−</sup> donates a lone pair: it is the nucleophile.',
      4: 'The carbon bearing the OH is bonded to three other carbon atoms, so the alcohol is tertiary.'
    },
    solution: '<p>' + c('(CH3)3CBr + OH- -> (CH3)3COH + Br-') + '. Br takes both electrons of the C–Br bond and leaves as Br<sup>−</sup>. The product, 2-methylpropan-2-ol, is a tertiary alcohol. (How the steps happen for a tertiary halogenoalkane is Additional HL.)</p>'
  },
  {
    id: 'r3-4-q032', level: 'sl', tier: 'challenge', type: 'short', marks: 3,
    syllabus: 'Reactivity 3.4.5',
    stem: '<p>Ethanol can be made from ethene in one step or in two steps. Write an equation for each step of both routes, and state the type of reaction in each step.</p>',
    answer: '<p>One step: ' + c('CH2=CH2 + H2O -> CH3CH2OH') + ' (steam, acid catalyst): electrophilic addition.</p><p>Two steps: ' + c('CH2=CH2 + HBr -> CH3CH2Br') + ': electrophilic addition; then ' + c('CH3CH2Br + OH- -> CH3CH2OH + Br-') + ' (warm aqueous NaOH): nucleophilic substitution.</p>',
    markscheme: [c('CH2=CH2 + H2O -> CH3CH2OH') + ', electrophilic addition (hydration).', c('CH2=CH2 + HBr -> CH3CH2Br') + ' (or HCl / HI), electrophilic addition.', c('CH3CH2Br + OH- -> CH3CH2OH + Br-') + ', nucleophilic substitution.'],
    hints: ['One route adds water directly.', 'The other route makes a halogenoalkane first.']
  },
  {
    id: 'r3-4-q033', level: 'sl', tier: 'challenge', type: 'mcq', marks: 1,
    syllabus: 'Reactivity 3.4.1',
    stem: '<p>Bromoethane reacts much faster with hydroxide ions than with water, although both are nucleophiles. Which explanation is best?</p>',
    options: ['OH<sup>−</sup> is negatively charged, so it is more strongly attracted to the δ+ carbon.', 'Water has no lone pairs on its oxygen atom.', 'OH<sup>−</sup> is an electrophile and water is a nucleophile.', 'Water reacts by radical substitution, which is slower.'],
    answer: 0,
    misconception: {
      1: 'The oxygen in water has two lone pairs. That is why water can be a nucleophile at all.',
      2: 'Both donate a lone pair to carbon, so both act as nucleophiles here.',
      3: 'Radical substitution needs radicals, made by UV light. Water reacts by nucleophilic substitution.'
    },
    solution: '<p>Both donate an O lone pair to the δ+ carbon. The full negative charge of OH<sup>−</sup> makes it more strongly attracted to that carbon than a neutral water molecule, so it reacts faster.</p>'
  },
  {
    id: 'r3-4-q034', level: 'sl', tier: 'challenge', type: 'order', marks: 1,
    syllabus: 'Reactivity 3.4.2',
    stem: '<p>Put these steps in order to make propan-2-ol from propane in the laboratory. (Assume the right isomer can be separated at each stage.)</p>',
    options: ['React propane with bromine in UV light (radical substitution).', 'Separate 2-bromopropane from the mixture of products.', 'Warm 2-bromopropane with aqueous sodium hydroxide (nucleophilic substitution).', 'Distil off propan-2-ol from the reaction mixture.'],
    hints: ['An alkane only reacts by radical substitution.', 'Radical substitution gives a mixture, so a separation is needed before the next step.'],
    solution: '<p>Propane is an alkane, so the first step must be radical substitution (Reactivity 3.3). That gives a mixture, so 2-bromopropane is separated. Hydroxide then substitutes the Br, and the alcohol is distilled off.</p>'
  }
  ]);
})();
