/* r3-4.q — ja question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'r3-4.q', {
  questions: {

    // ── r3-4-q001 · mcq · foundation · SL · Reactivity 3.4.1 · 1 mark
    "r3-4-q001": {
      // EN: <p>Which species can act as a nucleophile?</p>
      stem: "",
      options: [
        // EN: <span class="chem">H+</span>
        "",
        // EN: <span class="chem">CH4</span>
        "",
        // EN: <span class="chem">NH3</span>
        "",
        // EN: <span class="chem">NO2+</span>
        "",
      ],
      // EN: <p>A nucleophile donates a pair of electrons. Ammonia has a lone pair on nitrogen, so it is a nucleophile even though it is neutral.</p>
      solution: "",
      misconception: {
        // EN (option A): H<sup>+</sup> has no electrons to donate. It can only accept a pair, so it is an electrophile.
        "0": "",
        // EN (option B): Methane has no lone pair. All its electrons are in C–H bonds, so it cannot donate a pair.
        "1": "",
        // EN (option D): A positive ion attracts electrons. NO<sub>2</sub><sup>+</sup> is an electrophile.
        "3": "",
      },
    },

    // ── r3-4-q002 · mcq · foundation · SL · Reactivity 3.4.4 · 1 mark
    "r3-4-q002": {
      // EN: <p>Which species is an electrophile?</p>
      stem: "",
      options: [
        // EN: <span class="chem">H+</span>
        "",
        // EN: <span class="chem">OH-</span>
        "",
        // EN: <span class="chem">H2O</span>
        "",
        // EN: <span class="chem">Cl-</span>
        "",
      ],
      // EN: <p>An electrophile accepts a pair of electrons. H<sup>+</sup> has no electrons at all, so it can accept a pair to form a bond.</p>
      solution: "",
      misconception: {
        // EN (option B): Hydroxide has lone pairs and a negative charge: it donates a pair. That makes it a nucleophile.
        "1": "",
        // EN (option C): Water has two lone pairs on oxygen. It acts as a nucleophile.
        "2": "",
        // EN (option D): Chloride has four lone pairs and a negative charge. It donates, so it is a nucleophile.
        "3": "",
      },
    },

    // ── r3-4-q003 · mcq · foundation · SL · Reactivity 3.4.1 · 1 mark
    "r3-4-q003": {
      // EN: <p>Which statement describes a nucleophile?</p>
      stem: "",
      options: [
        // EN: It forms a new bond by donating a pair of electrons.
        "",
        // EN: It forms a new bond by accepting a pair of electrons.
        "",
        // EN: It donates a proton.
        "",
        // EN: It has an unpaired electron.
        "",
      ],
      // EN: <p>A nucleophile is an electron-pair donor: it forms a bond to its partner (the electrophile) by donating both bonding electrons.</p>
      solution: "",
      misconception: {
        // EN (option B): Accepting a pair describes an electrophile.
        "1": "",
        // EN (option C): A proton donor is a Brønsted–Lowry acid (Reactivity 3.1).
        "2": "",
        // EN (option D): A species with an unpaired electron is a radical (Reactivity 3.3).
        "3": "",
      },
    },

    // ── r3-4-q004 · mcq · foundation · SL · Reactivity 3.4.3 · 1 mark
    "r3-4-q004": {
      // EN: <p>What happens in heterolytic fission of a covalent bond?</p>
      stem: "",
      options: [
        // EN: Both bonding electrons go to one fragment, and ions form.
        "",
        // EN: Each fragment takes one bonding electron, and radicals form.
        "",
        // EN: Two ions join to form a covalent bond.
        "",
        // EN: A pair of electrons is shared more equally.
        "",
      ],
      // EN: <p>"Hetero" means different: the two fragments end up different, one with both electrons (a negative ion) and one with none of them (a positive ion).</p>
      solution: "",
      misconception: {
        // EN (option B): That is homolytic fission (Reactivity 3.3).
        "1": "",
        // EN (option C): That describes bond formation, not fission (breaking).
        "2": "",
        // EN (option D): Fission means the bond breaks. The pair is not shared any more.
        "3": "",
      },
    },

    // ── r3-4-q005 · mcq · foundation · SL · Reactivity 3.4.3 · 1 mark
    "r3-4-q005": {
      // EN: <p>In a reaction mechanism, what does a full curly arrow (with a complete arrowhead) show?</p>
      stem: "",
      options: [
        // EN: the movement of one electron
        "",
        // EN: the movement of a pair of electrons
        "",
        // EN: the movement of an atom
        "",
        // EN: the direction of the reaction
        "",
      ],
      // EN: <p>A full curly arrow shows a pair of electrons moving: from a lone pair, bond or negative charge to an atom or bond.</p>
      solution: "",
      misconception: {
        // EN (option A): One electron is shown by a fishhook arrow with half a head.
        "0": "",
        // EN (option C): Curly arrows show electrons, not atoms. Atoms follow the electrons.
        "2": "",
        // EN (option D): The reaction arrow (→) between reactants and products shows direction. Curly arrows show electron pairs.
        "3": "",
      },
    },

    // ── r3-4-q006 · mcq · foundation · SL · Reactivity 3.4.2 · 1 mark
    "r3-4-q006": {
      // EN: <p>What is the organic product when bromoethane is warmed with aqueous sodium hydroxide?</p>
      stem: "",
      options: [
        // EN: ethane
        "",
        // EN: ethanoic acid
        "",
        // EN: bromoethanol
        "",
        // EN: ethanol
        "",
      ],
      // EN: <p><span class="chem">CH3CH2Br + OH- -> CH3CH2OH + Br-</span>. The hydroxide ion substitutes the bromine, giving ethanol.</p>
      solution: "",
      misconception: {
        // EN (option A): The bromine is replaced by the OH group of the nucleophile, not by a hydrogen atom.
        "0": "",
        // EN (option B): Ethanoic acid would need oxidation (Reactivity 3.2). Substitution only swaps Br for OH.
        "1": "",
        // EN (option C): In substitution the Br leaves; it is not kept alongside the new OH group.
        "2": "",
      },
    },

    // ── r3-4-q007 · mcq · foundation · SL · Reactivity 3.4.5 · 1 mark
    "r3-4-q007": {
      // EN: <p>What is the product when ethene reacts with bromine?</p>
      stem: "",
      options: [
        // EN: bromoethane
        "",
        // EN: 1,1-dibromoethane
        "",
        // EN: 1,2-dibromoethane
        "",
        // EN: bromoethene
        "",
      ],
      // EN: <p><span class="chem">CH2=CH2 + Br2 -> CH2BrCH2Br</span>. One Br adds to each carbon: 1,2-dibromoethane.</p>
      solution: "",
      misconception: {
        // EN (option A): Bromoethane has only one Br. Br<sub>2</sub> adds two Br atoms, one to each carbon.
        "0": "",
        // EN (option B): In addition, one atom adds to each carbon of the double bond, so the two Br atoms end up on different carbons.
        "1": "",
        // EN (option D): Bromoethene still has a C=C. Addition removes the double bond.
        "3": "",
      },
    },

    // ── r3-4-q008 · mcq · foundation · SL · Reactivity 3.4.5 · 1 mark
    "r3-4-q008": {
      // EN: <p>Bromine water is shaken with cyclohexene. What colour change is seen?</p>
      stem: "",
      options: [
        // EN: orange to colourless
        "",
        // EN: colourless to orange
        "",
        // EN: orange to green
        "",
        // EN: no change
        "",
      ],
      // EN: <p>The bromine adds across the C=C bond and is used up, so the orange colour goes: orange to colourless.</p>
      solution: "",
      misconception: {
        // EN (option B): Bromine water starts orange. The colour disappears as the bromine is used up.
        "1": "",
        // EN (option C): Orange to green is the colour change of acidified dichromate when it oxidizes an alcohol.
        "2": "",
        // EN (option D): No change is what an alkane gives. Cyclohexene has a C=C bond, so it reacts.
        "3": "",
      },
    },

    // ── r3-4-q009 · multi · foundation · SL · Reactivity 3.4.1 · 1 mark
    "r3-4-q009": {
      // EN: <p>Select <strong>all</strong> the species that can act as nucleophiles.</p>
      stem: "",
      options: [
        // EN: <span class="chem">OH-</span>
        "",
        // EN: <span class="chem">H2O</span>
        "",
        // EN: <span class="chem">CH4</span>
        "",
        // EN: <span class="chem">Cl-</span>
        "",
        // EN: <span class="chem">H+</span>
        "",
        // EN: <span class="chem">NH3</span>
        "",
      ],
      // EN: <p>OH<sup>−</sup>, H<sub>2</sub>O, Cl<sup>−</sup> and NH<sub>3</sub> each have at least one lone pair. Two are negative and two are neutral: both kinds can be nucleophiles.</p>
      solution: "",
      misconception: {
        // EN (option C): Methane has no lone pair to donate.
        "2": "",
        // EN (option E): H<sup>+</sup> has no electrons. It accepts a pair: an electrophile.
        "4": "",
      },
    },

    // ── r3-4-q010 · mcq · foundation · SL · Reactivity 3.4.5 · 1 mark
    "r3-4-q010": {
      // EN: <p>Which reagent and conditions convert ethene into ethanol?</p>
      stem: "",
      options: [
        // EN: steam with an acid catalyst, at high temperature and pressure
        "",
        // EN: warm aqueous sodium hydroxide
        "",
        // EN: hydrogen with a nickel catalyst
        "",
        // EN: chlorine in UV light
        "",
      ],
      // EN: <p><span class="chem">CH2=CH2 + H2O -> CH3CH2OH</span>, with steam and an acid catalyst (such as phosphoric acid) at high temperature and pressure.</p>
      solution: "",
      misconception: {
        // EN (option B): Aqueous hydroxide turns a halogenoalkane into an alcohol. It does not add to an alkene.
        "1": "",
        // EN (option C): Hydrogen adds H to each carbon, giving ethane, not ethanol.
        "2": "",
        // EN (option D): Chlorine adds to ethene to give 1,2-dichloroethane; there is no O in the reagent.
        "3": "",
      },
    },

    // ── r3-4-q011 · mcq · foundation · SL · Reactivity 3.4.2 · 1 mark
    "r3-4-q011": {
      // EN: <p>Iodomethane reacts with hydroxide ions: <span class="chem">CH3I + OH- -> CH3OH + I-</span>. What is the leaving group?</p>
      stem: "",
      options: [
        // EN: <span class="chem">OH-</span>
        "",
        // EN: <span class="chem">CH3+</span>
        "",
        // EN: <span class="chem">I-</span>
        "",
        // EN: <span class="chem">H+</span>
        "",
      ],
      // EN: <p>The C–I bond breaks heterolytically and both electrons go with the iodine, which leaves as I<sup>−</sup>: the leaving group.</p>
      solution: "",
      misconception: {
        // EN (option A): OH<sup>−</sup> is the nucleophile: it arrives and forms the new bond.
        "0": "",
        // EN (option B): The carbon stays in the organic product. The leaving group is what is pushed off the carbon.
        "1": "",
        // EN (option D): No H<sup>+</sup> is lost in this reaction.
        "3": "",
      },
    },

    // ── r3-4-q012 · short · foundation · SL · Reactivity 3.4.4 · 2 marks
    "r3-4-q012": {
      // EN: <p>State what is meant by an <strong>electrophile</strong>, and give one example.</p>
      stem: "",
      hints: [
        // EN: It is the partner of a nucleophile.
        "",
      ],
      // EN: <p>A reactant that forms a bond to its partner (the nucleophile) by accepting a pair of electrons: an electron-pair acceptor. Examples: H<sup>+</sup>, NO<sub>2</sub><sup>+</sup>, the δ+ H of HBr, Br<sub>2</sub> (polarized by an alkene).</p>
      answer: "",
      markscheme: [
        // EN: Electron-pair acceptor / accepts a pair of electrons to form a (covalent) bond.
        "",
        // EN: Correct example, e.g. H<sup>+</sup>, NO<sub>2</sub><sup>+</sup>, HBr, Br<sub>2</sub>, a halogenoalkane.
        "",
      ],
    },

    // ── r3-4-q013 · mcq · foundation · SL · Reactivity 3.4.5 · 1 mark
    "r3-4-q013": {
      // EN: <p>Why are alkenes attacked by electrophiles?</p>
      stem: "",
      options: [
        // EN: The carbon atoms of a C=C bond are δ+.
        "",
        // EN: The C=C double bond is a region of high electron density.
        "",
        // EN: Alkenes have lone pairs on their carbon atoms.
        "",
        // EN: The C=C bond is weaker than a C–C single bond.
        "",
      ],
      // EN: <p>A double bond puts two pairs of electrons between the same two carbon atoms. This electron-rich region attracts electrophiles, which accept a pair from it.</p>
      solution: "",
      misconception: {
        // EN (option A): The two carbons of C=C have the same electronegativity, so the bond is not polar. It is electron-rich, not electron-poor.
        "0": "",
        // EN (option C): Carbon in an alkene has no lone pairs. The electrons that attract electrophiles are the bonding pairs of the double bond.
        "2": "",
        // EN (option D): A C=C bond is stronger than a C–C single bond (though less than twice as strong). Electron density, not weakness, attracts electrophiles.
        "3": "",
      },
    },

    // ── r3-4-q014 · short · exam · SL · Reactivity 3.4.2 · 2 marks
    "r3-4-q014": {
      // EN: <p>1-chloropropane is warmed with aqueous sodium hydroxide. Write an ionic equation for the reaction and name the organic product.</p>
      stem: "",
      hints: [
        // EN: The OH group takes the place of the Cl atom on the same carbon.
        "",
      ],
      // EN: <p><span class="chem">CH3CH2CH2Cl + OH- -> CH3CH2CH2OH + Cl-</span></p><p>Propan-1-ol.</p>
      answer: "",
      markscheme: [
        // EN: Correct equation: <span class="chem">CH3CH2CH2Cl + OH- -> CH3CH2CH2OH + Cl-</span> (accept with NaOH and NaCl).
        "",
        // EN: Propan-1-ol (accept 1-propanol).
        "",
      ],
    },

    // ── r3-4-q015 · short · exam · SL · Reactivity 3.4.3 · 2 marks
    "r3-4-q015": {
      // EN: <p>Hydrogen chloride can undergo heterolytic fission. Write an equation for this and explain which atom keeps the bonding pair.</p>
      stem: "",
      hints: [
        // EN: Use electronegativity values from the data booklet.
        "",
      ],
      // EN: <p><span class="chem">HCl -> H+ + Cl-</span>. Chlorine (3.2) is more electronegative than hydrogen (2.2), so it attracts the bonding pair more strongly and keeps both electrons, becoming Cl<sup>−</sup>.</p>
      answer: "",
      markscheme: [
        // EN: Equation <span class="chem">HCl -> H+ + Cl-</span> with both charges.
        "",
        // EN: Cl is more electronegative (attracts the bonding pair more), so it takes both electrons.
        "",
      ],
    },

    // ── r3-4-q016 · mcq · exam · SL · Reactivity 3.4.3 · 1 mark
    "r3-4-q016": {
      // EN: <p>The C–Cl bond in chloromethane breaks heterolytically. Which pair of species forms?</p>
      stem: "",
      options: [
        // EN: <span class="chem">CH3+</span> and <span class="chem">Cl-</span>
        "",
        // EN: <span class="chem">CH3-</span> and <span class="chem">Cl+</span>
        "",
        // EN: <span class="chem">•CH3</span> and <span class="chem">Cl•</span>
        "",
        // EN: <span class="chem">CH3Cl+</span> and <span class="chem">e-</span>
        "",
      ],
      // EN: <p>Cl is more electronegative, so it takes both electrons: <span class="chem">CH3Cl -> CH3+ + Cl-</span>.</p>
      solution: "",
      misconception: {
        // EN (option B): The more electronegative atom takes the pair. Cl (3.2) is more electronegative than C (2.6), so Cl becomes negative.
        "1": "",
        // EN (option C): Radicals form in homolytic fission, where each fragment takes one electron.
        "2": "",
        // EN (option D): Losing an electron is ionization. Fission breaks a bond into two fragments.
        "3": "",
      },
    },

    // ── r3-4-q017 · mcq · exam · SL · Reactivity 3.4.2 · 1 mark
    "r3-4-q017": {
      // EN: <p>A student draws curly arrows for the reaction of OH<sup>−</sup> with bromomethane. Where should the arrow that forms the new C–O bond start?</p>
      stem: "",
      options: [
        // EN: at a lone pair on the oxygen atom of OH<sup>−</sup>
        "",
        // EN: at the carbon atom, pointing to the oxygen
        "",
        // EN: at the hydrogen atom of OH<sup>−</sup>
        "",
        // EN: at the bromine atom
        "",
      ],
      // EN: <p>Arrow 1 starts at a lone pair (or the negative charge) on O and ends at the δ+ carbon. Arrow 2 starts at the C–Br bond and ends at Br.</p>
      solution: "",
      misconception: {
        // EN (option B): Arrows go from the electron-pair donor to the acceptor. The nucleophile (OH<sup>−</sup>) gives the pair, so the arrow points towards the carbon.
        "1": "",
        // EN (option C): The hydrogen of OH<sup>−</sup> has no lone pair. Arrows start where the electrons are.
        "2": "",
        // EN (option D): The arrow involving bromine starts at the C–Br bond and points to Br. It does not form the C–O bond.
        "3": "",
      },
    },

    // ── r3-4-q018 · order · exam · SL · Reactivity 3.4.2 · 1 mark
    "r3-4-q018": {
      // EN: <p>Put these statements in a logical order to describe how hydroxide ions react with chloroethane.</p>
      stem: "",
      options: [
        // EN: Cl is more electronegative than C, so the C–Cl bond is polar and the carbon is δ+.
        "",
        // EN: A lone pair on the O of OH<sup>−</sup> is attracted to the δ+ carbon.
        "",
        // EN: The lone pair forms a new C–O bond, and the C–Cl bond breaks with both electrons going to Cl.
        "",
        // EN: Cl<sup>−</sup> leaves and ethanol is formed.
        "",
      ],
      hints: [
        // EN: Start with why the carbon is attacked at all.
        "",
        // EN: The leaving group departs at the end.
        "",
      ],
      // EN: <p>Polar bond → attraction of the nucleophile → new bond forms as the C–Cl bond breaks heterolytically → chloride leaves and the alcohol is the product.</p>
      solution: "",
    },

    // ── r3-4-q019 · multi · exam · SL · Reactivity 3.4.5 · 1 mark
    "r3-4-q019": {
      // EN: <p>Propene, <span class="chem">CH2=CHCH3</span>, reacts with hydrogen bromide. Select <strong>all</strong> the products that can form.</p>
      stem: "",
      options: [
        // EN: 1-bromopropane
        "",
        // EN: 2-bromopropane
        "",
        // EN: 1,2-dibromopropane
        "",
        // EN: propane
        "",
      ],
      // EN: <p>Propene is unsymmetrical, so the H and the Br can add either way round. H on carbon 1 and Br on carbon 2 gives 2-bromopropane; the other way gives 1-bromopropane. (Which one is the major product is Additional HL.)</p>
      solution: "",
      misconception: {
        // EN (option C): A dibromo product needs Br<sub>2</sub>. HBr adds one H and one Br.
        "2": "",
        // EN (option D): Propane would need H<sub>2</sub> and a nickel catalyst.
        "3": "",
      },
    },

    // ── r3-4-q020 · numeric · exam · SL · Reactivity 3.4.5 · 2 marks
    "r3-4-q020": {
      // EN: <p>Calculate the mass, in g, of 1,2-dibromoethane formed when 1.40 g of ethene reacts completely with bromine. (<i>M</i>: <span class="chem">C2H4</span> 28.06 <span class="unit">g mol-1</span>, <span class="chem">C2H4Br2</span> 187.86 <span class="unit">g mol-1</span>)</p>
      stem: "",
      hints: [
        // EN: Find the amount of ethene in mol.
        "",
        // EN: The equation <span class="chem">C2H4 + Br2 -> C2H4Br2</span> is 1 : 1.
        "",
      ],
      // EN: <div class="worked__math"><i>n</i>(ethene) = 1.40 / 28.06 = 0.049893 mol</div><div class="worked__math"><i>m</i> = 0.049893 × 187.86 = <b>9.37 g</b></div>
      solution: "",
    },

    // ── r3-4-q021 · numeric · exam · SL · Reactivity 3.4.2 · 2 marks
    "r3-4-q021": {
      // EN: <p>Calculate the maximum mass, in g, of ethanol that can be made from 5.45 g of bromoethane with excess aqueous hydroxide ions. (<i>M</i>: <span class="chem">C2H5Br</span> 108.97 <span class="unit">g mol-1</span>, <span class="chem">C2H6O</span> 46.08 <span class="unit">g mol-1</span>)</p>
      stem: "",
      hints: [
        // EN: Find the amount of bromoethane.
        "",
        // EN: One mole of bromoethane gives one mole of ethanol.
        "",
      ],
      // EN: <div class="worked__math"><i>n</i> = 5.45 / 108.97 = 0.050014 mol</div><div class="worked__math"><i>m</i> = 0.050014 × 46.08 = <b>2.30 g</b></div>
      solution: "",
    },

    // ── r3-4-q022 · mcq · exam · SL · Reactivity 3.4.5 · 1 mark
    "r3-4-q022": {
      // EN: <p>What is formed when but-2-ene reacts with hydrogen chloride?</p>
      stem: "",
      options: [
        // EN: 1-chlorobutane only
        "",
        // EN: a mixture of 1-chlorobutane and 2-chlorobutane
        "",
        // EN: 2-chlorobutane only
        "",
        // EN: 2,3-dichlorobutane
        "",
      ],
      // EN: <p><span class="chem">CH3CH=CHCH3 + HCl -> CH3CHClCH2CH3</span>. Because the molecule is symmetrical, there is only one product, 2-chlorobutane.</p>
      solution: "",
      misconception: {
        // EN (option A): The new atoms add to the two carbons of the double bond, carbons 2 and 3. Carbon 1 is not involved.
        "0": "",
        // EN (option B): But-2-ene is symmetrical, so adding H and Cl either way round gives the same compound.
        "1": "",
        // EN (option D): A dichloro product needs Cl<sub>2</sub>. HCl adds one H and one Cl.
        "3": "",
      },
    },

    // ── r3-4-q023 · mcq · exam · SL · Reactivity 3.4.4 · 1 mark
    "r3-4-q023": {
      // EN: <p>Bromine is non-polar, yet Br<sub>2</sub> acts as an electrophile towards ethene. Which statement explains this?</p>
      stem: "",
      options: [
        // EN: Br<sub>2</sub> splits into Br• radicals, which accept electrons.
        "",
        // EN: The electron-rich C=C bond repels the electrons of Br–Br, so the nearer Br atom becomes δ+ and can accept a pair.
        "",
        // EN: Bromine has lone pairs, which it donates to the carbon atoms.
        "",
        // EN: Ethene donates a proton to bromine.
        "",
      ],
      // EN: <p>As Br<sub>2</sub> approaches the double bond, the high electron density repels the Br–Br bonding pair. The molecule becomes polarized, Br<sup>δ+</sup>–Br<sup>δ−</sup>, and the δ+ end accepts a pair from the C=C bond.</p>
      solution: "",
      misconception: {
        // EN (option A): Radicals need UV light and they do not accept pairs. Addition of bromine happens in the dark.
        "0": "",
        // EN (option C): Donating lone pairs is what a nucleophile does. The electrophile accepts a pair.
        "2": "",
        // EN (option D): Ethene is not acting as an acid here. The C=C electrons are what react.
        "3": "",
      },
    },

    // ── r3-4-q024 · short · exam · SL · Reactivity 3.4.5 · 3 marks
    "r3-4-q024": {
      // EN: <p>Write equations for the reactions of ethene with (a) hydrogen, (b) hydrogen bromide and (c) steam. State a condition for (a) and for (c).</p>
      stem: "",
      hints: [
        // EN: Each reagent adds one atom or group to each carbon of the double bond.
        "",
      ],
      // EN: <p>(a) <span class="chem">CH2=CH2 + H2 -> CH3CH3</span>, nickel catalyst (about 150 °C).</p><p>(b) <span class="chem">CH2=CH2 + HBr -> CH3CH2Br</span></p><p>(c) <span class="chem">CH2=CH2 + H2O -> CH3CH2OH</span>, steam with an acid catalyst (H<sub>3</sub>PO<sub>4</sub> or H<sub>2</sub>SO<sub>4</sub>), high temperature and pressure.</p>
      answer: "",
      markscheme: [
        // EN: (a) correct equation and nickel (Ni) catalyst / heat.
        "",
        // EN: (b) correct equation giving bromoethane.
        "",
        // EN: (c) correct equation giving ethanol, and steam / acid catalyst (H<sub>3</sub>PO<sub>4</sub> or H<sub>2</sub>SO<sub>4</sub>).
        "",
      ],
    },

    // ── r3-4-q025 · mcq · exam · SL · Reactivity 3.4.1 · 1 mark
    "r3-4-q025": {
      // EN: <p>Consider the reaction <span class="chem">CH3Br + NH3 -> CH3NH2 + HBr</span>. Which row identifies the nucleophile and the electrophile?</p>
      stem: "",
      options: [
        // EN: nucleophile: CH<sub>3</sub>Br; electrophile: NH<sub>3</sub>
        "",
        // EN: nucleophile: NH<sub>3</sub>; electrophile: CH<sub>3</sub>Br
        "",
        // EN: nucleophile: HBr; electrophile: CH<sub>3</sub>NH<sub>2</sub>
        "",
        // EN: nucleophile: NH<sub>3</sub>; electrophile: HBr
        "",
      ],
      // EN: <p>The N lone pair of ammonia forms a new bond to the δ+ carbon of bromomethane. NH<sub>3</sub> donates (nucleophile); CH<sub>3</sub>Br accepts (electrophile); Br leaves.</p>
      solution: "",
      misconception: {
        // EN (option A): The species with the lone pair is the donor. NH<sub>3</sub> has the lone pair; the δ+ carbon of CH<sub>3</sub>Br accepts it.
        "0": "",
        // EN (option C): Nucleophile and electrophile are reactants. HBr and CH<sub>3</sub>NH<sub>2</sub> are products.
        "2": "",
        // EN (option D): HBr is a product here. The electrophile is the reactant that accepts the pair: the δ+ C of CH<sub>3</sub>Br.
        "3": "",
      },
    },

    // ── r3-4-q026 · mcq · exam · SL · Reactivity 3.4.5 · 1 mark
    "r3-4-q026": {
      // EN: <p>Which test distinguishes hex-1-ene from hexane?</p>
      stem: "",
      options: [
        // EN: Add water: only hexane dissolves.
        "",
        // EN: Add bromine water in the dark: only hex-1-ene decolourizes it.
        "",
        // EN: Add aqueous sodium hydroxide: only hex-1-ene reacts.
        "",
        // EN: Burn them: only hexane gives carbon dioxide.
        "",
      ],
      // EN: <p>Hex-1-ene has a C=C bond, so bromine adds to it and the orange colour disappears. Hexane does not react in the dark, so the colour stays.</p>
      solution: "",
      misconception: {
        // EN (option A): Both are non-polar hydrocarbons and neither dissolves in water.
        "0": "",
        // EN (option C): Hydroxide ions are nucleophiles. They attack δ+ carbons, which neither compound has.
        "2": "",
        // EN (option D): Both are hydrocarbons, and both burn to give carbon dioxide and water.
        "3": "",
      },
    },

    // ── r3-4-q027 · multi · exam · SL · Reactivity 3.4.4 · 1 mark
    "r3-4-q027": {
      // EN: <p>Select <strong>all</strong> the species that can act as electrophiles.</p>
      stem: "",
      options: [
        // EN: <span class="chem">H+</span>
        "",
        // EN: <span class="chem">NO2+</span>
        "",
        // EN: <span class="chem">CH3CH2Br</span>
        "",
        // EN: <span class="chem">Cl-</span>
        "",
        // EN: <span class="chem">NH3</span>
        "",
        // EN: <span class="chem">HBr</span>
        "",
      ],
      // EN: <p>H<sup>+</sup> and NO<sub>2</sub><sup>+</sup> are positive. Bromoethane has a δ+ carbon that accepts a pair from a nucleophile. HBr has a δ+ hydrogen that accepts a pair from a C=C bond.</p>
      solution: "",
      misconception: {
        // EN (option D): Chloride ions have lone pairs and a negative charge: they donate pairs. Nucleophile.
        "3": "",
        // EN (option E): Ammonia has a lone pair to donate. Nucleophile.
        "4": "",
      },
    },

    // ── r3-4-q028 · numeric · challenge · SL · Reactivity 3.4.5 · 2 marks
    "r3-4-q028": {
      // EN: <p>0.700 g of an alkene reacts with exactly 2.00 g of bromine, <span class="chem">Br2</span>. Each alkene molecule has one C=C bond. Calculate the molar mass of the alkene, in <span class="unit">g mol-1</span>. (<i>M</i>(<span class="chem">Br2</span>) = 159.80 <span class="unit">g mol-1</span>)</p>
      stem: "",
      hints: [
        // EN: One C=C bond reacts with one Br<sub>2</sub>, so the amounts of alkene and bromine are equal.
        "",
        // EN: M = m / n for the alkene.
        "",
      ],
      // EN: <div class="worked__math"><i>n</i>(Br<sub>2</sub>) = 2.00 / 159.80 = 0.012516 mol = <i>n</i>(alkene)</div><div class="worked__math"><i>M</i> = 0.700 / 0.012516 = <b>55.9 <span class="unit">g mol-1</span></b></div><p>This fits C<sub>4</sub>H<sub>8</sub> (56.12 <span class="unit">g mol-1</span>), a butene.</p>
      solution: "",
    },

    // ── r3-4-q029 · numeric · challenge · SL · Reactivity 3.4.2 · 2 marks
    "r3-4-q029": {
      // EN: <p>3.00 g of 1-bromobutane is heated with excess aqueous sodium hydroxide, and 1.12 g of butan-1-ol is collected. Calculate the percentage yield. (<i>M</i>: <span class="chem">C4H9Br</span> 137.03 <span class="unit">g mol-1</span>, <span class="chem">C4H10O</span> 74.14 <span class="unit">g mol-1</span>)</p>
      stem: "",
      hints: [
        // EN: First find the theoretical mass of butan-1-ol from 3.00 g of 1-bromobutane (1 : 1).
        "",
        // EN: Percentage yield = actual mass / theoretical mass × 100.
        "",
      ],
      // EN: <div class="worked__math"><i>n</i> = 3.00 / 137.03 = 0.021893 mol</div><div class="worked__math">theoretical mass = 0.021893 × 74.14 = 1.6231 g</div><div class="worked__math">yield = 1.12 / 1.6231 × 100 = <b>69.0 %</b></div>
      solution: "",
    },

    // ── r3-4-q030 · mcq · challenge · SL · Reactivity 3.4.5 · 1 mark
    "r3-4-q030": {
      // EN: <p>An alkene X has four carbon atoms in a straight chain. X reacts with HBr to give only one product, and with Br<sub>2</sub> to give 2,3-dibromobutane. What is X?</p>
      stem: "",
      options: [
        // EN: but-1-ene
        "",
        // EN: but-2-ene
        "",
        // EN: butane
        "",
        // EN: buta-1,3-diene
        "",
      ],
      // EN: <p>2,3-dibromobutane has Br on carbons 2 and 3, so the double bond was between C2 and C3: but-2-ene. It is symmetrical, which is why HBr gives just one product (2-bromobutane).</p>
      solution: "",
      misconception: {
        // EN (option A): But-1-ene would give 1,2-dibromobutane, and two possible products with HBr.
        "0": "",
        // EN (option C): Butane is an alkane. It has no C=C bond for bromine or HBr to add across.
        "2": "",
        // EN (option D): With two C=C bonds, enough bromine would add four Br atoms, not two.
        "3": "",
      },
    },

    // ── r3-4-q031 · multi · challenge · SL · Reactivity 3.4.2 · 1 mark
    "r3-4-q031": {
      // EN: <p>2-bromo-2-methylpropane, <span class="chem">(CH3)3CBr</span>, reacts with aqueous hydroxide ions. Select <strong>all</strong> the correct statements.</p>
      stem: "",
      options: [
        // EN: The organic product is 2-methylpropan-2-ol.
        "",
        // EN: Bromide ion is the leaving group.
        "",
        // EN: The C–Br bond breaks heterolytically.
        "",
        // EN: OH<sup>−</sup> acts as an electrophile.
        "",
        // EN: The product is a primary alcohol.
        "",
      ],
      // EN: <p><span class="chem">(CH3)3CBr + OH- -> (CH3)3COH + Br-</span>. Br takes both electrons of the C–Br bond and leaves as Br<sup>−</sup>. The product, 2-methylpropan-2-ol, is a tertiary alcohol. (How the steps happen for a tertiary halogenoalkane is Additional HL.)</p>
      solution: "",
      misconception: {
        // EN (option D): OH<sup>−</sup> donates a lone pair: it is the nucleophile.
        "3": "",
        // EN (option E): The carbon bearing the OH is bonded to three other carbon atoms, so the alcohol is tertiary.
        "4": "",
      },
    },

    // ── r3-4-q032 · short · challenge · SL · Reactivity 3.4.5 · 3 marks
    "r3-4-q032": {
      // EN: <p>Ethanol can be made from ethene in one step or in two steps. Write an equation for each step of both routes, and state the type of reaction in each step.</p>
      stem: "",
      hints: [
        // EN: One route adds water directly.
        "",
        // EN: The other route makes a halogenoalkane first.
        "",
      ],
      // EN: <p>One step: <span class="chem">CH2=CH2 + H2O -> CH3CH2OH</span> (steam, acid catalyst): electrophilic addition.</p><p>Two steps: <span class="chem">CH2=CH2 + HBr -> CH3CH2Br</span>: electrophilic addition; then <span class="chem">CH3CH2Br + OH- -> CH3CH2OH + Br-</span> (warm aqueous NaOH): nucleophilic substitution.</p>
      answer: "",
      markscheme: [
        // EN: <span class="chem">CH2=CH2 + H2O -> CH3CH2OH</span>, electrophilic addition (hydration).
        "",
        // EN: <span class="chem">CH2=CH2 + HBr -> CH3CH2Br</span> (or HCl / HI), electrophilic addition.
        "",
        // EN: <span class="chem">CH3CH2Br + OH- -> CH3CH2OH + Br-</span>, nucleophilic substitution.
        "",
      ],
    },

    // ── r3-4-q033 · mcq · challenge · SL · Reactivity 3.4.1 · 1 mark
    "r3-4-q033": {
      // EN: <p>Bromoethane reacts much faster with hydroxide ions than with water, although both are nucleophiles. Which explanation is best?</p>
      stem: "",
      options: [
        // EN: Water has no lone pairs on its oxygen atom.
        "",
        // EN: OH<sup>−</sup> is an electrophile and water is a nucleophile.
        "",
        // EN: Water reacts by radical substitution, which is slower.
        "",
        // EN: OH<sup>−</sup> is negatively charged, so it is more strongly attracted to the δ+ carbon.
        "",
      ],
      // EN: <p>Both donate an O lone pair to the δ+ carbon. The full negative charge of OH<sup>−</sup> makes it more strongly attracted to that carbon than a neutral water molecule, so it reacts faster.</p>
      solution: "",
      misconception: {
        // EN (option A): The oxygen in water has two lone pairs. That is why water can be a nucleophile at all.
        "0": "",
        // EN (option B): Both donate a lone pair to carbon, so both act as nucleophiles here.
        "1": "",
        // EN (option C): Radical substitution needs radicals, made by UV light. Water reacts by nucleophilic substitution.
        "2": "",
      },
    },

    // ── r3-4-q034 · order · challenge · SL · Reactivity 3.4.2 · 1 mark
    "r3-4-q034": {
      // EN: <p>Put these steps in order to make propan-2-ol from propane in the laboratory. (Assume the right isomer can be separated at each stage.)</p>
      stem: "",
      options: [
        // EN: React propane with bromine in UV light (radical substitution).
        "",
        // EN: Separate 2-bromopropane from the mixture of products.
        "",
        // EN: Warm 2-bromopropane with aqueous sodium hydroxide (nucleophilic substitution).
        "",
        // EN: Distil off propan-2-ol from the reaction mixture.
        "",
      ],
      hints: [
        // EN: An alkane only reacts by radical substitution.
        "",
        // EN: Radical substitution gives a mixture, so a separation is needed before the next step.
        "",
      ],
      // EN: <p>Propane is an alkane, so the first step must be radical substitution (Reactivity 3.3). That gives a mixture, so 2-bromopropane is separated. Hydroxide then substitutes the Br, and the alcohol is distilled off.</p>
      solution: "",
    },

  }
});
