/* r3-3.q — ja question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'r3-3.q', {
  questions: {

    // ── r3-3-q001 · mcq · foundation · SL · Reactivity 3.3.1 · 1 mark
    "r3-3-q001": {
      // EN: <p>Which species is a radical?</p>
      stem: "",
      options: [
        // EN: <span class="chem">Cl-</span>
        "",
        // EN: <span class="chem">Cl2</span>
        "",
        // EN: <span class="chem">Cl•</span>
        "",
        // EN: <span class="chem">HCl</span>
        "",
      ],
      // EN: <p>A radical has an unpaired electron. A chlorine atom has 7 valence electrons, an odd number, so one is unpaired: <span class="chem">Cl•</span>.</p>
      solution: "",
      misconception: {
        // EN (option A): The chloride ion has a charge, but it has 8 valence electrons in four pairs. A charge does not make a radical.
        "0": "",
        // EN (option B): In Cl<sub>2</sub> all 14 valence electrons are paired: one bonding pair and six lone pairs.
        "1": "",
        // EN (option D): HCl has 8 valence electrons, all in pairs. It is a stable molecule, not a radical.
        "3": "",
      },
    },

    // ── r3-3-q002 · mcq · foundation · SL · Reactivity 3.3.1 · 1 mark
    "r3-3-q002": {
      // EN: <p>Which statement describes every radical?</p>
      stem: "",
      options: [
        // EN: It has an unpaired electron.
        "",
        // EN: It has a positive or a negative charge.
        "",
        // EN: It contains a halogen atom.
        "",
        // EN: It has at least one lone pair of electrons.
        "",
      ],
      // EN: <p>A radical is a molecular entity with an unpaired electron. That is the whole definition. It is why radicals are so reactive.</p>
      solution: "",
      misconception: {
        // EN (option B): Charge is what defines an ion. Most radicals, such as Cl• and •CH<sub>3</sub>, have no charge.
        "1": "",
        // EN (option C): Halogen radicals are common examples, but •CH<sub>3</sub> and •OH are radicals with no halogen.
        "2": "",
        // EN (option D): A lone pair is a pair of electrons. The methyl radical has no lone pair at all; what it has is one unpaired electron.
        "3": "",
      },
    },

    // ── r3-3-q003 · numeric · foundation · SL · Reactivity 3.3.1 · 1 mark
    "r3-3-q003": {
      // EN: <p>How many valence electrons are there in the methyl radical, <span class="chem">•CH3</span>?</p>
      stem: "",
      hints: [
        // EN: Carbon is in group 14 and hydrogen has one electron.
        "",
        // EN: Add 4 for carbon and 1 for each hydrogen atom.
        "",
      ],
      // EN: <div class="worked__math">4 + 3 × 1 = 7</div><p>Seven is odd, so one electron is unpaired. It is on the carbon atom, which is why the dot is written next to C.</p>
      solution: "",
    },

    // ── r3-3-q004 · multi · foundation · SL · Reactivity 3.3.1 · 1 mark
    "r3-3-q004": {
      // EN: <p>Select <strong>all</strong> the radicals.</p>
      stem: "",
      options: [
        // EN: <span class="chem">•CH3</span>
        "",
        // EN: <span class="chem">CH4</span>
        "",
        // EN: <span class="chem">Br•</span>
        "",
        // EN: <span class="chem">OH-</span>
        "",
        // EN: <span class="chem">•OH</span>
        "",
        // EN: <span class="chem">NO</span>
        "",
      ],
      // EN: <p>Count the valence electrons: •CH<sub>3</sub> 7, Br• 7, •OH 7, NO 5 + 6 = 11. All are odd, so each has an unpaired electron. NO is a radical even though its formula is usually written without a dot. CH<sub>4</sub> (8) and OH<sup>−</sup> (8) are not radicals.</p>
      solution: "",
      misconception: {
        // EN (option B): Methane has 8 valence electrons in four bonding pairs. Nothing is unpaired.
        "1": "",
        // EN (option D): The hydroxide ion has 6 + 1 + 1 = 8 valence electrons, all paired. It is an ion, not a radical.
        "3": "",
      },
    },

    // ── r3-3-q005 · mcq · foundation · SL · Reactivity 3.3.2 · 1 mark
    "r3-3-q005": {
      // EN: <p>What forms when a bromine molecule undergoes homolytic fission?</p>
      stem: "",
      options: [
        // EN: <span class="chem">Br+ + Br-</span>
        "",
        // EN: <span class="chem">2Br-</span>
        "",
        // EN: <span class="chem">Br2+ + e-</span>
        "",
        // EN: <span class="chem">2Br•</span>
        "",
      ],
      // EN: <p>In homolytic fission each atom takes one of the two bonding electrons: <span class="chem">Br2 -> 2Br•</span>. Two radicals form.</p>
      solution: "",
      misconception: {
        // EN (option A): That is heterolytic fission: one atom takes both bonding electrons, so ions form.
        "0": "",
        // EN (option B): Two negative ions would need two extra electrons from somewhere. Breaking a bond does not create electrons.
        "1": "",
        // EN (option C): Removing an electron is ionization, not breaking the Br–Br bond.
        "2": "",
      },
    },

    // ── r3-3-q006 · mcq · foundation · SL · Reactivity 3.3.2 · 1 mark
    "r3-3-q006": {
      // EN: <p>Which condition is needed to start the reaction between methane and chlorine?</p>
      stem: "",
      options: [
        // EN: darkness at room temperature
        "",
        // EN: ultraviolet light
        "",
        // EN: a nickel catalyst
        "",
        // EN: aqueous sodium hydroxide
        "",
      ],
      // EN: <p>UV light (or a high temperature) breaks Cl–Cl bonds homolytically and makes the chlorine radicals that start the chain.</p>
      solution: "",
      misconception: {
        // EN (option A): In the dark at room temperature there is not enough energy to break Cl–Cl bonds, so no radicals form and nothing happens.
        "0": "",
        // EN (option C): A nickel catalyst is used to add hydrogen to alkenes (Reactivity 3.2). It does not make radicals here.
        "2": "",
        // EN (option D): Aqueous hydroxide ions react with halogenoalkanes, not with alkanes. Alkanes have no polar bond for OH<sup>−</sup> to attack.
        "3": "",
      },
    },

    // ── r3-3-q007 · mcq · foundation · SL · Reactivity 3.3.2 · 1 mark
    "r3-3-q007": {
      // EN: <p>What does a fishhook (single-barbed) arrow show in a reaction diagram?</p>
      stem: "",
      options: [
        // EN: the movement of a pair of electrons
        "",
        // EN: the movement of one electron
        "",
        // EN: the movement of a proton
        "",
        // EN: the direction in which a molecule moves
        "",
      ],
      // EN: <p>Half an arrowhead means one electron. Homolytic fission needs two fishhook arrows, one for each electron of the bonding pair.</p>
      solution: "",
      misconception: {
        // EN (option A): A pair of electrons is shown by a full curly arrow with a complete arrowhead. A fishhook has only half a head.
        "0": "",
        // EN (option C): Curly arrows show electrons, never protons or atoms.
        "2": "",
        // EN (option D): Curly arrows show electrons, not the motion of whole molecules.
        "3": "",
      },
    },

    // ── r3-3-q008 · mcq · foundation · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q008": {
      // EN: <p>Which type of step is <span class="chem">Cl• + Cl• -> Cl2</span>?</p>
      stem: "",
      options: [
        // EN: initiation
        "",
        // EN: termination
        "",
        // EN: propagation
        "",
        // EN: heterolytic fission
        "",
      ],
      // EN: <p>Two radicals combine and no radical is left, so the chain stops: termination.</p>
      solution: "",
      misconception: {
        // EN (option A): Initiation makes radicals from a molecule. This step uses up two radicals.
        "0": "",
        // EN (option C): Propagation uses one radical and makes one. Here two radicals go in and none come out.
        "2": "",
        // EN (option D): No bond breaks here. A bond forms when two radicals pair their electrons.
        "3": "",
      },
    },

    // ── r3-3-q009 · mcq · foundation · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q009": {
      // EN: <p>Which equation is a propagation step in the reaction of methane with chlorine?</p>
      stem: "",
      options: [
        // EN: <span class="chem">Cl2 -> 2Cl•</span>
        "",
        // EN: <span class="chem">•CH3 + Cl• -> CH3Cl</span>
        "",
        // EN: <span class="chem">CH4 + Cl• -> •CH3 + HCl</span>
        "",
        // EN: <span class="chem">•CH3 + •CH3 -> C2H6</span>
        "",
      ],
      // EN: <p>A propagation step uses one radical and makes one radical. <span class="chem">CH4 + Cl• -> •CH3 + HCl</span> has one on each side.</p>
      solution: "",
      misconception: {
        // EN (option A): No radicals go in and two come out: this is initiation.
        "0": "",
        // EN (option B): Two radicals go in and none come out: this is a termination step, even though it makes the product.
        "1": "",
        // EN (option D): Two radicals combine and none are left: termination.
        "3": "",
      },
    },

    // ── r3-3-q010 · order · foundation · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q010": {
      // EN: <p>Put these events in the order they first happen when a mixture of methane and chlorine is put in sunlight.</p>
      stem: "",
      options: [
        // EN: Chlorine molecules absorb UV light.
        "",
        // EN: Cl–Cl bonds break homolytically, forming Cl• radicals.
        "",
        // EN: A Cl• radical takes an H atom from CH<sub>4</sub>, forming HCl and •CH<sub>3</sub>.
        "",
        // EN: A •CH<sub>3</sub> radical takes a Cl atom from Cl<sub>2</sub>, forming CH<sub>3</sub>Cl and a new Cl•.
        "",
        // EN: Two radicals meet and combine, so the chain stops.
        "",
      ],
      hints: [
        // EN: Energy must be absorbed before any bond breaks.
        "",
        // EN: Initiation, then the two propagation steps in turn, then termination.
        "",
      ],
      // EN: <p>Absorbing UV light gives the energy to break Cl–Cl (initiation). The two propagation steps then repeat many times. Termination comes last for each chain, when two radicals meet.</p>
      solution: "",
    },

    // ── r3-3-q011 · mcq · foundation · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q011": {
      // EN: <p>What type of reaction happens between ethane and bromine in UV light?</p>
      stem: "",
      options: [
        // EN: electrophilic addition
        "",
        // EN: nucleophilic substitution
        "",
        // EN: radical substitution
        "",
        // EN: radical addition
        "",
      ],
      // EN: <p>A hydrogen atom of ethane is replaced (substituted) by a bromine atom, and the reaction goes by radicals: radical substitution. <span class="chem">C2H6 + Br2 -> C2H5Br + HBr</span>.</p>
      solution: "",
      misconception: {
        // EN (option A): Addition needs a double bond to add across. Ethane is saturated.
        "0": "",
        // EN (option B): Nucleophilic substitution happens to halogenoalkanes, which have a polar C–X bond. Ethane has no such bond.
        "1": "",
        // EN (option D): Nothing adds: an H atom is replaced by a Br atom, so it is substitution.
        "3": "",
      },
    },

    // ── r3-3-q012 · short · foundation · SL · Reactivity 3.3.1 · 2 marks
    "r3-3-q012": {
      // EN: <p>State what is meant by a <strong>radical</strong>, and give the formula of one radical, with its dot.</p>
      stem: "",
      hints: [
        // EN: What is special about the electrons of a radical?
        "",
      ],
      // EN: <p>A radical is a species (molecular entity) with an unpaired electron. Example: <span class="chem">Cl•</span> (or <span class="chem">•CH3</span>, <span class="chem">Br•</span>, <span class="chem">•OH</span>).</p>
      answer: "",
      markscheme: [
        // EN: Species / atom / molecule with an unpaired (single) electron. Do not accept "a charged species".
        "",
        // EN: Correct example with the dot shown, e.g. Cl• or •CH<sub>3</sub>.
        "",
      ],
    },

    // ── r3-3-q013 · mcq · foundation · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q013": {
      // EN: <p>In the first propagation step of the reaction between ethane and chlorine, a chlorine radical reacts with ethane. What is the inorganic product of this step?</p>
      stem: "",
      options: [
        // EN: <span class="chem">HCl</span>
        "",
        // EN: <span class="chem">H2</span>
        "",
        // EN: <span class="chem">Cl-</span>
        "",
        // EN: <span class="chem">H•</span>
        "",
      ],
      // EN: <p><span class="chem">C2H6 + Cl• -> •C2H5 + HCl</span>. The Cl• takes an H atom, forming HCl, and leaves an ethyl radical.</p>
      solution: "",
      misconception: {
        // EN (option B): H<sub>2</sub> would need two H atoms to come off and pair up. The chlorine radical takes just one H atom.
        "1": "",
        // EN (option C): No ions form in radical substitution: every step makes or uses radicals.
        "2": "",
        // EN (option D): Hydrogen radicals are not formed. The chlorine radical bonds to the H atom it takes.
        "3": "",
      },
    },

    // ── r3-3-q014 · short · exam · SL · Reactivity 3.3.2 · 2 marks
    "r3-3-q014": {
      // EN: <p>Methane reacts with bromine to form bromomethane. Write an equation for the initiation step and state the condition needed.</p>
      stem: "",
      hints: [
        // EN: Which bond is the weakest in the mixture?
        "",
        // EN: Each bromine atom keeps one electron.
        "",
      ],
      // EN: <p><span class="chem">Br2 -> 2Br•</span>, in UV light (or at high temperature). The Br–Br bond breaks by homolytic fission.</p>
      answer: "",
      markscheme: [
        // EN: Equation <span class="chem">Br2 -> 2Br•</span> with the dots shown.
        "",
        // EN: UV light / ultraviolet light / sunlight (accept heat or high temperature).
        "",
      ],
    },

    // ── r3-3-q015 · short · exam · SL · Reactivity 3.3.3 · 2 marks
    "r3-3-q015": {
      // EN: <p>Write equations for the <strong>two</strong> propagation steps in the formation of chloroethane from ethane and chlorine.</p>
      stem: "",
      hints: [
        // EN: In the first step the chlorine radical takes an H atom.
        "",
        // EN: In the second step the ethyl radical takes a Cl atom from Cl<sub>2</sub>.
        "",
      ],
      // EN: <p><span class="chem">C2H6 + Cl• -> •C2H5 + HCl</span></p><p><span class="chem">•C2H5 + Cl2 -> C2H5Cl + Cl•</span></p>
      answer: "",
      markscheme: [
        // EN: <span class="chem">C2H6 + Cl• -> •C2H5 + HCl</span> (accept CH<sub>3</sub>CH<sub>2</sub>• or C<sub>2</sub>H<sub>5</sub>•).
        "",
        // EN: <span class="chem">•C2H5 + Cl2 -> C2H5Cl + Cl•</span>. Do not award a step that forms H•.
        "",
      ],
    },

    // ── r3-3-q016 · short · exam · SL · Reactivity 3.3.3 · 2 marks
    "r3-3-q016": {
      // EN: <p>Write equations for <strong>two different</strong> termination steps in the reaction between methane and bromine.</p>
      stem: "",
      hints: [
        // EN: Which radicals are present in the mixture?
        "",
        // EN: In termination, any two radicals combine.
        "",
      ],
      // EN: <p>Any two of: <span class="chem">Br• + Br• -> Br2</span>; <span class="chem">•CH3 + Br• -> CH3Br</span>; <span class="chem">•CH3 + •CH3 -> C2H6</span>.</p>
      answer: "",
      markscheme: [
        // EN: First correct termination step: two radicals on the left, no radical on the right.
        "",
        // EN: Second, different, correct termination step.
        "",
      ],
    },

    // ── r3-3-q017 · multi · exam · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q017": {
      // EN: <p>A mixture of methane and chlorine is exposed to UV light. Select <strong>all</strong> the substances that can be present afterwards, other than unreacted methane and chlorine.</p>
      stem: "",
      options: [
        // EN: <span class="chem">CH2Cl2</span>
        "",
        // EN: <span class="chem">C2H6</span>
        "",
        // EN: <span class="chem">H2</span>
        "",
        // EN: <span class="chem">HCl</span>
        "",
        // EN: <span class="chem">CCl4</span>
        "",
        // EN: <span class="chem">CH3+</span>
        "",
      ],
      // EN: <p>HCl forms in every first propagation step. CH<sub>2</sub>Cl<sub>2</sub> and CCl<sub>4</sub> come from further substitution of the products. C<sub>2</sub>H<sub>6</sub> comes from the termination step <span class="chem">•CH3 + •CH3 -> C2H6</span>.</p>
      solution: "",
      misconception: {
        // EN (option C): Hydrogen would need H• radicals, which are not formed: the chlorine radical always takes an H atom to make HCl.
        "2": "",
        // EN (option F): No ions form in radical substitution. CH<sub>3</sub>• is a radical; CH<sub>3</sub><sup>+</sup> is an ion with only 6 valence electrons.
        "5": "",
      },
    },

    // ── r3-3-q018 · mcq · exam · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q018": {
      // EN: <p>A small amount of ethane is found after methane reacts with chlorine in UV light. How does it form?</p>
      stem: "",
      options: [
        // EN: Two methane molecules join in a propagation step.
        "",
        // EN: A chlorine radical removes a carbon atom from methane.
        "",
        // EN: C–H bonds break heterolytically and the ions then combine.
        "",
        // EN: Two methyl radicals combine in a termination step.
        "",
      ],
      // EN: <p><span class="chem">•CH3 + •CH3 -> C2H6</span>. The two unpaired electrons pair up to form a C–C bond. This termination step is one reason the reaction gives a mixture of products.</p>
      solution: "",
      misconception: {
        // EN (option A): Propagation steps use one radical and make one; two stable methane molecules do not react with each other.
        "0": "",
        // EN (option B): Chlorine radicals remove H atoms, not C atoms. No C–C bond is made in propagation.
        "1": "",
        // EN (option C): UV light breaks Cl–Cl homolytically. No ions form in this mechanism.
        "2": "",
      },
    },

    // ── r3-3-q019 · numeric · exam · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q019": {
      // EN: <p>Calculate ΔH, in <span class="unit">kJ mol-1</span>, for the propagation step <span class="chem">CH4 + Cl• -> •CH3 + HCl</span>. Use these bond enthalpies (in <span class="unit">kJ mol-1</span>): C–H 414, H–Cl 431.</p>
      stem: "",
      hints: [
        // EN: Only one bond breaks and only one bond forms in this step.
        "",
        // EN: ΔH = bonds broken − bonds formed.
        "",
      ],
      // EN: <div class="worked__math">bond broken: C–H, 414</div><div class="worked__math">bond formed: H–Cl, 431</div><div class="worked__math">ΔH = 414 − 431 = −17 <span class="unit">kJ mol-1</span></div>
      solution: "",
    },

    // ── r3-3-q020 · numeric · exam · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q020": {
      // EN: <p>Calculate ΔH, in <span class="unit">kJ mol-1</span>, for the propagation step <span class="chem">•CH3 + Br2 -> CH3Br + Br•</span>. Use these bond enthalpies (in <span class="unit">kJ mol-1</span>): Br–Br 193, C–Br 285.</p>
      stem: "",
      hints: [
        // EN: Which bond breaks? Which bond forms?
        "",
        // EN: ΔH = 193 − 285.
        "",
      ],
      // EN: <div class="worked__math">bond broken: Br–Br, 193</div><div class="worked__math">bond formed: C–Br, 285</div><div class="worked__math">ΔH = 193 − 285 = −92 <span class="unit">kJ mol-1</span></div>
      solution: "",
    },

    // ── r3-3-q021 · mcq · exam · SL · Reactivity 3.3.2 · 1 mark
    "r3-3-q021": {
      // EN: <p>Which statement describes homolytic fission?</p>
      stem: "",
      options: [
        // EN: A covalent bond breaks and one atom takes both bonding electrons, forming ions.
        "",
        // EN: Two radicals combine to form a covalent bond.
        "",
        // EN: A covalent bond breaks and each atom takes one of the bonding electrons, forming radicals.
        "",
        // EN: An ionic bond breaks when a solid dissolves in water.
        "",
      ],
      // EN: <p>"Homo" means the same: the two fragments get the same share, one electron each, so both become radicals.</p>
      solution: "",
      misconception: {
        // EN (option A): That is heterolytic fission, the other way a bond can break (Reactivity 3.4).
        "0": "",
        // EN (option B): That is bond formation (a termination step), the reverse of homolytic fission.
        "1": "",
        // EN (option D): Fission here means breaking a covalent bond, not separating ions in a lattice.
        "3": "",
      },
    },

    // ── r3-3-q022 · mcq · exam · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q022": {
      // EN: <p>Which equation does <strong>not</strong> describe a step in the reaction of methane with chlorine in UV light?</p>
      stem: "",
      options: [
        // EN: <span class="chem">Cl2 -> 2Cl•</span>
        "",
        // EN: <span class="chem">CH4 + Cl• -> CH3Cl + H•</span>
        "",
        // EN: <span class="chem">•CH3 + Cl2 -> CH3Cl + Cl•</span>
        "",
        // EN: <span class="chem">CH3Cl + Cl• -> •CH2Cl + HCl</span>
        "",
      ],
      // EN: <p><span class="chem">CH4 + Cl• -> CH3Cl + H•</span> has one radical on each side, so it looks like propagation, but hydrogen radicals are not formed. The Cl• takes an H atom and forms HCl.</p>
      solution: "",
      misconception: {
        // EN (option A): This is the initiation step: UV light breaks Cl–Cl homolytically.
        "0": "",
        // EN (option C): This is the second propagation step, which makes the product and regenerates Cl•.
        "2": "",
        // EN (option D): This is a real propagation step. It leads to further substitution, giving CH<sub>2</sub>Cl<sub>2</sub>.
        "3": "",
      },
    },

    // ── r3-3-q023 · order · exam · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q023": {
      // EN: <p>Dichloromethane, <span class="chem">CH2Cl2</span>, can form when methane reacts with chlorine in UV light. Put these steps in the order in which they happen to make one molecule of <span class="chem">CH2Cl2</span>.</p>
      stem: "",
      options: [
        // EN: <span class="chem">Cl2 -> 2Cl•</span>
        "",
        // EN: <span class="chem">CH4 + Cl• -> •CH3 + HCl</span>
        "",
        // EN: <span class="chem">•CH3 + Cl2 -> CH3Cl + Cl•</span>
        "",
        // EN: <span class="chem">CH3Cl + Cl• -> •CH2Cl + HCl</span>
        "",
        // EN: <span class="chem">•CH2Cl + Cl2 -> CH2Cl2 + Cl•</span>
        "",
      ],
      hints: [
        // EN: Chloromethane must be made first, then attacked again.
        "",
        // EN: Each time, a Cl• first takes an H atom, then the carbon radical takes a Cl atom.
        "",
      ],
      // EN: <p>Initiation; the two propagation steps that make CH<sub>3</sub>Cl; then the same pair of propagation steps acting on CH<sub>3</sub>Cl. This is further substitution.</p>
      solution: "",
    },

    // ── r3-3-q024 · numeric · exam · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q024": {
      // EN: <p>Propane, <span class="chem">CH3CH2CH3</span>, reacts with chlorine in UV light. How many different <strong>monochloro</strong> products, <span class="chem">C3H7Cl</span>, can form? (Count structural isomers.)</p>
      stem: "",
      hints: [
        // EN: A chlorine atom can replace an H atom on an end carbon or on the middle carbon.
        "",
        // EN: The two end carbons are equivalent.
        "",
      ],
      // EN: <p>Replacing an H on either end carbon gives 1-chloropropane, <span class="chem">CH3CH2CH2Cl</span>. Replacing an H on the middle carbon gives 2-chloropropane, <span class="chem">CH3CHClCH3</span>. So there are 2.</p>
      solution: "",
    },

    // ── r3-3-q025 · mcq · exam · SL · Reactivity 3.3.1 · 1 mark
    "r3-3-q025": {
      // EN: <p>Which species has an unpaired electron?</p>
      stem: "",
      options: [
        // EN: <span class="chem">CO2</span>
        "",
        // EN: <span class="chem">NO2-</span>
        "",
        // EN: <span class="chem">N2</span>
        "",
        // EN: <span class="chem">NO2</span>
        "",
      ],
      // EN: <p><span class="chem">NO2</span> has 5 + 2 × 6 = 17 valence electrons. An odd total means one must be unpaired, so nitrogen dioxide is a radical.</p>
      solution: "",
      misconception: {
        // EN (option A): CO<sub>2</sub> has 4 + 2 × 6 = 16 valence electrons, an even number, all paired.
        "0": "",
        // EN (option B): The extra electron of the nitrite ion makes 18, an even number. Gaining an electron here pairs up the odd one.
        "1": "",
        // EN (option C): N<sub>2</sub> has 10 valence electrons: a triple bond and two lone pairs.
        "2": "",
      },
    },

    // ── r3-3-q026 · short · exam · SL · Reactivity 3.3.3 · 2 marks
    "r3-3-q026": {
      // EN: <p>Outline <strong>two</strong> reasons why the reaction of methane with chlorine in UV light produces a mixture of products.</p>
      stem: "",
      hints: [
        // EN: Can chloromethane react with chlorine radicals too?
        "",
        // EN: What happens when two methyl radicals meet?
        "",
      ],
      // EN: <p>The chloromethane formed still has C–H bonds, so chlorine radicals attack it too: further substitution gives CH<sub>2</sub>Cl<sub>2</sub>, CHCl<sub>3</sub> and CCl<sub>4</sub>. Termination steps also make other products: two methyl radicals combine to form ethane.</p>
      answer: "",
      markscheme: [
        // EN: Further (multiple) substitution: the product reacts with more Cl• / Cl<sub>2</sub>, giving CH<sub>2</sub>Cl<sub>2</sub>, CHCl<sub>3</sub> or CCl<sub>4</sub>.
        "",
        // EN: Termination steps between radicals give other products, e.g. <span class="chem">•CH3 + •CH3 -> C2H6</span>.
        "",
      ],
    },

    // ── r3-3-q027 · mcq · exam · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q027": {
      // EN: <p>Why is the reaction between methane and chlorine described as a chain reaction?</p>
      stem: "",
      options: [
        // EN: The carbon atoms join into long chains.
        "",
        // EN: Every step needs UV light.
        "",
        // EN: The termination steps make new radicals.
        "",
        // EN: Each propagation step makes a radical that can take part in the next propagation step.
        "",
      ],
      // EN: <p>Cl• is used in the first propagation step and made again in the second, so one radical from initiation can go round the cycle thousands of times.</p>
      solution: "",
      misconception: {
        // EN (option A): The "chain" is a chain of steps, not a chain of carbon atoms. The main product, CH<sub>3</sub>Cl, has one carbon.
        "0": "",
        // EN (option B): Only initiation needs UV light. After that, the propagation steps keep going without it.
        "1": "",
        // EN (option C): Termination steps remove radicals; they make none.
        "2": "",
      },
    },

    // ── r3-3-q028 · numeric · challenge · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q028": {
      // EN: <p>2-methylbutane, <span class="chem">CH3CH(CH3)CH2CH3</span>, reacts with chlorine in UV light. How many different monochloro structural isomers, <span class="chem">C5H11Cl</span>, can form?</p>
      stem: "",
      hints: [
        // EN: Group the hydrogen atoms by the carbon they are on. Two of the CH<sub>3</sub> groups are equivalent.
        "",
        // EN: Look at: the two CH<sub>3</sub> on C2, the H on C2, the CH<sub>2</sub>, and the CH<sub>3</sub> at the other end.
        "",
      ],
      // EN: <p>Four kinds of H atom give four products:</p><ul><li>a CH<sub>3</sub> on C2 (both are the same): 1-chloro-2-methylbutane</li><li>the H on C2: 2-chloro-2-methylbutane</li><li>the CH<sub>2</sub>: 2-chloro-3-methylbutane</li><li>the CH<sub>3</sub> at the far end: 1-chloro-3-methylbutane</li></ul>
      solution: "",
    },

    // ── r3-3-q029 · numeric · challenge · SL · Reactivity 3.3.3 · 2 marks
    "r3-3-q029": {
      // EN: <p>Use these bond enthalpies (in <span class="unit">kJ mol-1</span>): C–H 414, Br–Br 193, H–Br 366, C–Br 285. Calculate ΔH for each propagation step in the bromination of methane, and hence ΔH, in <span class="unit">kJ mol-1</span>, for <span class="chem">CH4 + Br2 -> CH3Br + HBr</span>.</p>
      stem: "",
      hints: [
        // EN: Step 1: <span class="chem">CH4 + Br• -> •CH3 + HBr</span>. Step 2: <span class="chem">•CH3 + Br2 -> CH3Br + Br•</span>.
        "",
        // EN: Add the two ΔH values: the radicals cancel.
        "",
      ],
      // EN: <div class="worked__math">step 1: ΔH = 414 − 366 = +48 <span class="unit">kJ mol-1</span></div><div class="worked__math">step 2: ΔH = 193 − 285 = −92 <span class="unit">kJ mol-1</span></div><div class="worked__math">overall: ΔH = (+48) + (−92) = −44 <span class="unit">kJ mol-1</span></div><p>The first step is endothermic for bromine but exothermic for chlorine (−17 <span class="unit">kJ mol-1</span>), which helps explain why bromine reacts more slowly.</p>
      solution: "",
    },

    // ── r3-3-q030 · numeric · challenge · SL · Reactivity 3.3.2 · 2 marks
    "r3-3-q030": {
      // EN: <p>The Cl–Cl bond enthalpy is 242 <span class="unit">kJ mol-1</span>. Calculate the <strong>longest</strong> wavelength of light, in nm, that has enough energy to break one Cl–Cl bond. Use <i>E</i> = <i>hc</i>/<i>λ</i>, <i>h</i> = 6.63 × 10<sup>−34</sup> J s, <i>c</i> = 3.00 × 10<sup>8</sup> m s<sup>−1</sup> and <i>N</i><sub>A</sub> = 6.02 × 10<sup>23</sup> mol<sup>−1</sup>.</p>
      stem: "",
      hints: [
        // EN: First find the energy needed for one bond: divide 242 000 J mol<sup>−1</sup> by N<sub>A</sub>.
        "",
        // EN: Then λ = hc / E, in metres. 1 nm = 10<sup>−9</sup> m.
        "",
      ],
      // EN: <div class="worked__math">E = 242 000 / 6.02 × 10<sup>23</sup> = 4.020 × 10<sup>−19</sup> J</div><div class="worked__math">λ = (6.63 × 10<sup>−34</sup> × 3.00 × 10<sup>8</sup>) / 4.020 × 10<sup>−19</sup> = 4.95 × 10<sup>−7</sup> m</div><div class="worked__math">λ = <b>495 nm</b></div><p>Light of shorter wavelength has more energy per photon. UV light (below about 400 nm) has more than enough, which is why it starts the reaction.</p>
      solution: "",
    },

    // ── r3-3-q031 · short · challenge · SL · Reactivity 3.3.3 · 3 marks
    "r3-3-q031": {
      // EN: <p>2,2-dimethylpropane, <span class="chem">C(CH3)4</span>, gives only <strong>one</strong> monochloro product when it reacts with chlorine in UV light. Explain why, and write the two propagation steps for its formation.</p>
      stem: "",
      hints: [
        // EN: Draw the molecule. How many different kinds of H atom are there?
        "",
        // EN: The propagation steps follow the same pattern as for methane.
        "",
      ],
      // EN: <p>All twelve H atoms are equivalent: each is on one of four identical CH<sub>3</sub> groups joined to the same central carbon. So replacing any one of them gives the same product, <span class="chem">(CH3)3CCH2Cl</span>.</p><p><span class="chem">C(CH3)4 + Cl• -> (CH3)3CCH2• + HCl</span></p><p><span class="chem">(CH3)3CCH2• + Cl2 -> (CH3)3CCH2Cl + Cl•</span></p>
      answer: "",
      markscheme: [
        // EN: All the hydrogen atoms are equivalent (all in identical CH<sub>3</sub> groups on the same carbon), so only one monosubstituted product is possible.
        "",
        // EN: <span class="chem">C(CH3)4 + Cl• -> (CH3)3CCH2• + HCl</span> (or with C<sub>5</sub>H<sub>12</sub> and C<sub>5</sub>H<sub>11</sub>•).
        "",
        // EN: <span class="chem">(CH3)3CCH2• + Cl2 -> (CH3)3CCH2Cl + Cl•</span> (or with C<sub>5</sub>H<sub>11</sub>• and C<sub>5</sub>H<sub>11</sub>Cl).
        "",
      ],
    },

    // ── r3-3-q032 · mcq · challenge · SL · Reactivity 3.3.3 · 1 mark
    "r3-3-q032": {
      // EN: <p>A chemist wants to make mostly chloromethane, with little dichloromethane. Which change helps most?</p>
      stem: "",
      options: [
        // EN: Use a large excess of chlorine.
        "",
        // EN: Carry out the reaction in the dark.
        "",
        // EN: Use a large excess of methane.
        "",
        // EN: Use bromine instead of chlorine.
        "",
      ],
      // EN: <p>With much more CH<sub>4</sub> than CH<sub>3</sub>Cl in the mixture, a Cl• radical is far more likely to collide with a methane molecule than with a chloromethane molecule, so little further substitution happens.</p>
      solution: "",
      misconception: {
        // EN (option A): Excess chlorine makes further substitution more likely, giving more CH<sub>2</sub>Cl<sub>2</sub>, CHCl<sub>3</sub> and CCl<sub>4</sub>.
        "0": "",
        // EN (option B): In the dark no Cl• radicals form, so no reaction happens at all.
        "1": "",
        // EN (option D): Bromine would give bromomethane, not chloromethane.
        "3": "",
      },
    },

    // ── r3-3-q033 · mcq · challenge · SL · Reactivity 3.3.2 · 1 mark
    "r3-3-q033": {
      // EN: <p>In a mixture of methane and chlorine, UV light breaks Cl–Cl bonds rather than C–H bonds. Bond enthalpies: Cl–Cl 242 <span class="unit">kJ mol-1</span>, C–H 414 <span class="unit">kJ mol-1</span>. Which explanation is correct?</p>
      stem: "",
      options: [
        // EN: The Cl–Cl bond is polar, so it breaks more easily.
        "",
        // EN: C–H bonds can only break heterolytically.
        "",
        // EN: Chlorine molecules have unpaired electrons that absorb the light.
        "",
        // EN: The Cl–Cl bond is weaker, so less energy is needed to break it.
        "",
      ],
      // EN: <p>Breaking Cl–Cl needs 242 <span class="unit">kJ mol-1</span>, much less than the 414 <span class="unit">kJ mol-1</span> for C–H. So the energy from UV light breaks the weaker Cl–Cl bond and makes Cl• radicals.</p>
      solution: "",
      misconception: {
        // EN (option A): Cl–Cl is a bond between identical atoms, so it is non-polar.
        "0": "",
        // EN (option B): C–H bonds can break homolytically. A chlorine radical breaks one in the first propagation step.
        "1": "",
        // EN (option C): All the electrons in Cl<sub>2</sub> are paired. The radicals only form after the bond breaks.
        "2": "",
      },
    },

  }
});
