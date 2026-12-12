/* r3-3 — ja translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'r3-3', {
  strings: {

    // page title (browser tab)
    "3.3 Electron sharing reactions | IB Chem Lab": "",

    // Electron sharing reactions > page header > p
    "Reactivity 3.3": "",

    // Electron sharing reactions > page header > h1
    "Electron sharing reactions": "",

    // Electron sharing reactions > page header > span
    "What happens when a species possesses an unpaired electron?": "",

    // What you need to be able to do > data-toc attribute
    "What you need to do": "",

    // What you need to be able to do > h2
    "What you need to be able to do": "",

    // What you need to be able to do > p
    "Most reactions you have met so far involve ions or pairs of electrons. This short topic is about species with a single, unpaired electron. They are called radicals, and they react fast and in chains.": "",

    // What you need to be able to do > p
    "Everything on this page is for SL and HL students. Tick each item when you can do it without your notes.": "",

    // What you need to be able to do > checklist > span
    "State what a radical is, and explain why radicals are very reactive.": "",

    // What you need to be able to do > checklist > span
    "Identify radicals and write them with a dot for the unpaired electron, for example <span class=\"chem\">Cl•</span> and <span class=\"chem\">•CH3</span>.": "",

    // What you need to be able to do > checklist > span
    "Explain homolytic fission of a halogen, with an equation, and state that it needs UV light or heat.": "",

    // What you need to be able to do > checklist > span
    "Use fishhook (single-barbed) arrows to show single electrons moving.": "",

    // What you need to be able to do > checklist > span
    "Write the initiation step of the reaction between an alkane and a halogen.": "",

    // What you need to be able to do > checklist > span
    "Write the two propagation steps for an alkane and a halogen.": "",

    // What you need to be able to do > checklist > span
    "Write termination steps, and explain why the reaction gives a mixture of products.": "",

    // What you need to be able to do > not needed for IB > data-title attribute
    "All of 3.3 is core": "",

    // What you need to be able to do > not needed for IB > p
    "Reactivity 3.3 has no Additional HL content. SL and HL students learn exactly the same things here.": "",

    // Radicals: one unpaired electron > data-toc attribute
    "Radicals": "",

    // Radicals: one unpaired electron > h2
    "Radicals: one unpaired electron": "",

    // Radicals: one unpaired electron > p
    "In most molecules and ions, every electron is in a pair: a bonding pair or a lone pair. A <dfn data-def=\"A molecular entity that has an unpaired electron.\">radical</dfn> is different. It is a molecular entity that has an <strong>unpaired electron</strong>.": "",

    // Radicals: one unpaired electron > data-def attribute
    "A molecular entity that has an unpaired electron.": "",

    // Radicals: one unpaired electron > p
    "An unpaired electron is unstable on its own. A radical reacts quickly with almost any molecule it meets, to pair that electron up again. That is why radicals are <strong>highly reactive</strong>.": "",

    // Radicals: one unpaired electron > h3
    "Writing a radical": "",

    // Radicals: one unpaired electron > p
    "Show the unpaired electron with a single dot. Put the dot on the atom that has the unpaired electron.": "",

    // Radicals: one unpaired electron > p
    "The quickest test: count the valence electrons in the species. If the total is <strong>odd</strong>, one electron must be unpaired, so it is a radical. A chlorine atom has 7 valence electrons, so <span class=\"chem\">Cl•</span> is a radical. The methyl radical has 4 + 3 = 7.": "",

    // Radicals: one unpaired electron > aria-label attribute
    "Three species made from chlorine, drawn with their valence electrons. A chlorine radical has three lone pairs and one single unpaired electron: seven valence electrons, an odd number, so it is a radical. A chloride ion has four lone pairs: eight valence electrons, all paired, so it is not a radical. A chlorine molecule has one shared pair and three lone pairs on each atom: all electrons paired, not a radical.": "",

    // Radicals: one unpaired electron > figure label
    "odd: one unpaired": "",

    // Radicals: one unpaired electron > figure label
    "all paired": "",

    // Radicals: one unpaired electron > figure label
    // widget string (assets/js/widgets-r3-3.js)
    "radical": "",

    // Radicals: one unpaired electron > figure label
    "not a radical": "",

    // Radicals: one unpaired electron > figcaption
    "Count the electrons. An odd total means an unpaired electron, which makes a radical. Chloride has a charge but no unpaired electron; chlorine radical has an unpaired electron but no charge.": "",

    // Radicals: one unpaired electron > table > caption
    "A radical is not the same as an ion": "",

    // Radicals: one unpaired electron > table > th
    "Species": "",

    // Radicals: one unpaired electron > table > th
    // Radicals: one unpaired electron > try it > data-label attribute
    // widget string (assets/js/widgets-r3-3.js)
    "Valence electrons": "",

    // Radicals: one unpaired electron > table > th
    "Charge": "",

    // Radicals: one unpaired electron > table > th
    "Radical?": "",

    // Radicals: one unpaired electron > table > th
    "<span class=\"chem\">Cl•</span>": "",

    // Radicals: one unpaired electron > table > td
    "none": "",

    // Radicals: one unpaired electron > table > td
    "yes: one unpaired electron": "",

    // Radicals: one unpaired electron > table > th
    "<span class=\"chem\">Cl-</span>": "",

    // Radicals: one unpaired electron > table > td
    "no: four pairs": "",

    // Radicals: one unpaired electron > table > th
    "<span class=\"chem\">•CH3</span>": "",

    // Radicals: one unpaired electron > table > td
    "yes": "",

    // Radicals: one unpaired electron > table > th
    "<span class=\"chem\">CH3+</span>": "",

    // Radicals: one unpaired electron > table > td
    "no: three bonding pairs": "",

    // Radicals: one unpaired electron > table > th
    "<span class=\"chem\">NO</span>": "",

    // Radicals: one unpaired electron > table > td
    "yes: an odd total, even with no dot written": "",

    // Radicals: one unpaired electron > common mistake > p
    "A radical is not an ion. <span class=\"chem\">Cl-</span> has a charge but all its electrons are paired, so it is not a radical. <span class=\"chem\">Cl•</span> has no charge but has an unpaired electron. The dot, not a charge, is what matters.": "",

    // Radicals: one unpaired electron > exam tip (shown in English + translation) > p
    "Always draw the dot. An answer of \"Cl\" for a chlorine radical does not score. Writing <span class=\"chem\">•CH3</span> puts the dot next to the carbon, where the unpaired electron is; <span class=\"chem\">CH3•</span> is also widely used.": "",

    // Radicals: one unpaired electron > widget > data-title attribute
    "Radical or not?": "",

    // Radicals: one unpaired electron > widget > data-kicker attribute
    "Practice": "",

    // Radicals: one unpaired electron > widget > figcaption
    "The formula is shown without a dot. Count the valence electrons, allow for any charge, then decide. Watch out for ions: a charge alone does not make a radical.": "",

    // Radicals: one unpaired electron > try it > p
    "How many valence electrons are there in the ethyl radical, <span class=\"chem\">•C2H5</span>? Is the number odd or even?": "",

    // Radicals: one unpaired electron > try it > li
    "Carbon has 4 valence electrons and hydrogen has 1.": "",

    // Radicals: one unpaired electron > try it > p
    "13 is odd, so one electron is unpaired: the ethyl group is a radical.": "",

    // Radicals: one unpaired electron > data-title attribute
    "Radicals: quick check": "",

    // Homolytic fission makes radicals > data-toc attribute
    // Homolytic fission makes radicals > figure label
    "Homolytic fission": "",

    // Homolytic fission makes radicals > h2
    "Homolytic fission makes radicals": "",

    // Homolytic fission makes radicals > p
    "A covalent bond is a shared pair of electrons. When the bond breaks, the pair can be split in two ways.": "",

    // Homolytic fission makes radicals > p
    "In <dfn data-def=\"Breaking of a covalent bond in which each fragment takes one of the two bonding electrons, forming two radicals.\">homolytic fission</dfn>, the bond breaks evenly. Each atom takes back <strong>one</strong> of the two bonding electrons. Two radicals form.": "",

    // Homolytic fission makes radicals > data-def attribute
    "Breaking of a covalent bond in which each fragment takes one of the two bonding electrons, forming two radicals.": "",

    // Homolytic fission makes radicals > p
    "Halogen molecules split like this when they absorb energy from <strong>ultraviolet (UV) light</strong> or are heated:": "",

    // Homolytic fission makes radicals > p
    "<span class=\"chem\">Cl2 -&gt; 2Cl•</span> &nbsp; (UV light or heat)": "",

    // Homolytic fission makes radicals > aria-label attribute
    "Homolytic fission of chlorine. The shared pair of electrons sits between two Cl atoms. Two fishhook arrows start at the bond: one curves to the left Cl, one to the right Cl. The products are two chlorine radicals.": "",

    // Homolytic fission makes radicals > figure label
    "UV": "",

    // Homolytic fission makes radicals > figcaption
    "Each fishhook arrow has a single barb. It shows <strong>one</strong> electron moving. The arrow starts at the bond and ends at the atom that keeps that electron.": "",

    // Homolytic fission makes radicals > key idea > p
    "Half an arrowhead means one electron. A full arrowhead means a pair. Homolytic fission always needs two fishhook arrows, one for each electron of the pair.": "",

    // Homolytic fission makes radicals > h3
    "Why the halogen bond breaks, not a C–H bond": "",

    // Homolytic fission makes radicals > p
    "In a mixture of methane and chlorine, UV light breaks the Cl–Cl bonds. The Cl–Cl bond (242 <span class=\"unit\">kJ mol-1</span>) is much weaker than a C–H bond (414 <span class=\"unit\">kJ mol-1</span>), so it needs less energy to break. Bromine is similar: the Br–Br bond (193 <span class=\"unit\">kJ mol-1</span>) is weaker still.": "",

    // Homolytic fission makes radicals > data booklet note > p
    "Average bond enthalpies, including C–H, Cl–Cl and Br–Br, are in the data booklet. You will use them in Reactivity 1.2, and below to find the enthalpy change of each step.": "",

    // Homolytic fission makes radicals > aria-label attribute
    "A bar chart of average bond enthalpies in kilojoules per mole: bromine–bromine 193, chlorine–chlorine 242, carbon–hydrogen 414. The two halogen bars are highlighted because they are the bonds broken by ultraviolet light in initiation. The weaker the bond, the less energy is needed to break it.": "",

    // Homolytic fission makes radicals > figure label
    "broken in initiation": "",

    // Homolytic fission makes radicals > figcaption
    "Why UV light breaks the halogen bond first: Br–Br and Cl–Cl are much weaker than C–H, so photons of lower energy are enough. Average bond enthalpies from the data booklet.": "",

    // Homolytic fission makes radicals > h3
    "The other way to break a bond": "",

    // Homolytic fission makes radicals > p
    "A bond can also break <em>unevenly</em>, with one atom taking both electrons. That is <strong>heterolytic fission</strong>. It makes ions, not radicals, and it is drawn with one full curly arrow. You meet it in Reactivity 3.4. Use the next diagram to compare the two.": "",

    // Homolytic fission makes radicals > aria-label attribute
    "Two ways to break a bond, side by side. Homolytic fission of Cl–Cl: two single-barbed fishhook arrows start at the shared pair and curve one to each chlorine atom, so each atom keeps one electron and two chlorine radicals form. Heterolytic fission of H–Br: one full-headed curly arrow starts at the shared pair and ends on the bromine atom, which keeps both electrons, so a hydrogen ion and a bromide ion form.": "",

    // Homolytic fission makes radicals > figure label
    "Heterolytic fission": "",

    // Homolytic fission makes radicals > figure label
    "one electron to each atom: two radicals": "",

    // Homolytic fission makes radicals > figure label
    "half-headed (fishhook) arrows": "",

    // Homolytic fission makes radicals > figure label
    "both electrons to Br: two ions": "",

    // Homolytic fission makes radicals > figure label
    "full-headed curly arrow": "",

    // Homolytic fission makes radicals > figcaption
    "Homolytic fission splits the shared pair one electron each (half-headed arrows, radicals). Heterolytic fission gives both electrons to one atom (a full-headed arrow, ions). Heterolytic fission is the start of the electron-pair reactions in Reactivity 3.4.": "",

    // Homolytic fission makes radicals > widget > data-title attribute
    "Breaking a bond, step by step": "",

    // Homolytic fission makes radicals > widget > figcaption
    "Choose a bond and a type of fission, then press Next step. Compare the arrows (one barb or two), how many electrons each fragment takes, and whether radicals or ions form.": "",

    // Homolytic fission makes radicals > aria-label attribute
    "Three ways two radicals can meet. Each radical has one unpaired electron, shown as a dot. The two dots pair up to form a new single bond and no radical is left. Chlorine plus chlorine gives Cl2. Methyl plus chlorine gives chloromethane. Methyl plus methyl gives ethane, which was not in the starting mixture.": "",

    // Homolytic fission makes radicals > figure label
    "chain ends": "",

    // Homolytic fission makes radicals > figure label
    "ethane: a by-product": "",

    // Homolytic fission makes radicals > figcaption
    "Termination: the two unpaired electrons pair up. Count the radicals: two are used and none is made, so that chain ends. Ethane is a tell-tale by-product that shows termination happened.": "",

    // Homolytic fission makes radicals > table > caption
    "Homolytic and heterolytic fission": "",

    // Homolytic fission makes radicals > table > th
    "Homolytic": "",

    // Homolytic fission makes radicals > table > th
    "Heterolytic": "",

    // Homolytic fission makes radicals > table > th
    "Bonding electrons": "",

    // Homolytic fission makes radicals > table > td
    "one to each fragment": "",

    // Homolytic fission makes radicals > table > td
    "both to one fragment": "",

    // Homolytic fission makes radicals > table > th
    // widget string (assets/js/widgets-r3-3.js)
    "Products": "",

    // Homolytic fission makes radicals > table > td
    "two radicals": "",

    // Homolytic fission makes radicals > table > td
    "a positive ion and a negative ion": "",

    // Homolytic fission makes radicals > table > th
    "Arrows": "",

    // Homolytic fission makes radicals > table > td
    "two fishhook arrows": "",

    // Homolytic fission makes radicals > table > td
    "one full curly arrow": "",

    // Homolytic fission makes radicals > table > th
    "Example": "",

    // Homolytic fission makes radicals > table > td
    "<span class=\"chem\">Br2 -&gt; 2Br•</span>": "",

    // Homolytic fission makes radicals > table > td
    "<span class=\"chem\">HBr -&gt; H+ + Br-</span>": "",

    // Homolytic fission makes radicals > exam tip (shown in English + translation) > p
    "For \"explain the initiation step\", give three things: the equation <span class=\"chem\">Cl2 -&gt; 2Cl•</span>, the condition (UV light), and the type of bond breaking (homolytic fission: each atom takes one electron).": "",

    // Homolytic fission makes radicals > data-title attribute
    "Homolytic fission: quick check": "",

    // Radical substitution of alkanes > data-toc attribute
    "Radical substitution": "",

    // Radical substitution of alkanes > h2
    "Radical substitution of alkanes": "",

    // Radical substitution of alkanes > p
    "Alkanes are unreactive. Their C–C and C–H bonds are strong and almost non-polar, so ions and polar reagents leave them alone. Radicals are reactive enough to attack them.": "",

    // Radical substitution of alkanes > p
    "In UV light, methane and chlorine react. A hydrogen atom is <strong>substituted</strong> (replaced) by a chlorine atom:": "",

    // Radical substitution of alkanes > p
    "<span class=\"chem\">CH4 + Cl2 -&gt; CH3Cl + HCl</span> &nbsp; (UV light)": "",

    // Radical substitution of alkanes > p
    "The reaction is called <dfn>radical substitution</dfn>. It does not happen in one step. It happens as a <strong>chain reaction</strong> in three stages.": "",

    // Radical substitution of alkanes > h3
    "1. Initiation: radicals are made": "",

    // Radical substitution of alkanes > p
    "UV light breaks some Cl–Cl bonds by homolytic fission.": "",

    // Radical substitution of alkanes > p
    "<span class=\"chem\">Cl2 -&gt; 2Cl•</span>": "",

    // Radical substitution of alkanes > h3
    "2. Propagation: radicals react, and new radicals form": "",

    // Radical substitution of alkanes > p
    "A chlorine radical takes a hydrogen atom from methane. The products are hydrogen chloride and a methyl radical.": "",

    // Radical substitution of alkanes > p
    "<span class=\"chem\">CH4 + Cl• -&gt; •CH3 + HCl</span>": "",

    // Radical substitution of alkanes > p
    "The methyl radical takes a chlorine atom from a chlorine molecule. This makes the product, chloromethane, and a <strong>new</strong> chlorine radical.": "",

    // Radical substitution of alkanes > p
    "<span class=\"chem\">•CH3 + Cl2 -&gt; CH3Cl + Cl•</span>": "",

    // Radical substitution of alkanes > p
    "That new <span class=\"chem\">Cl•</span> can start the first propagation step again. So the two steps repeat in a cycle, and one radical from initiation can make thousands of product molecules. That is why it is a chain reaction. Add the two propagation steps and cancel the radicals: you get the overall equation.": "",

    // Radical substitution of alkanes > aria-label attribute
    "The radical chain reaction of methane with chlorine as a cycle. At the top, initiation: UV light splits Cl2 into two Cl radicals, which enter the loop. In propagation step one, methane and a Cl radical give a methyl radical and HCl. The methyl radical passes down to propagation step two, where it reacts with Cl2 to give chloromethane and a new Cl radical. The new Cl radical returns up the left side to step one, so the loop repeats. Termination, at the bottom, happens when two radicals meet: Cl and Cl give Cl2, methyl and Cl give chloromethane, two methyls give ethane.": "",

    // Radical substitution of alkanes > figure label
    "Initiation (UV light)": "",

    // Radical substitution of alkanes > figure label
    "Propagation 1": "",

    // Radical substitution of alkanes > figure label
    "Propagation 2": "",

    // Radical substitution of alkanes > figure label
    "two radicals meet": "",

    // Radical substitution of alkanes > figure label
    "Termination: no radical left": "",

    // Radical substitution of alkanes > figcaption
    "The chain as a cycle. Each trip round the loop makes one molecule of product and one new chlorine radical, so one initiation can drive thousands of trips. The chain only stops when termination removes radicals.": "",

    // Radical substitution of alkanes > h3
    "3. Termination: radicals are removed": "",

    // Radical substitution of alkanes > p
    "When two radicals meet, their unpaired electrons pair up and form a bond. No radical is left, so that chain stops.": "",

    // Radical substitution of alkanes > p
    "<span class=\"chem\">Cl• + Cl• -&gt; Cl2</span>": "",

    // Radical substitution of alkanes > p
    "<span class=\"chem\">•CH3 + Cl• -&gt; CH3Cl</span>": "",

    // Radical substitution of alkanes > p
    "<span class=\"chem\">•CH3 + •CH3 -&gt; C2H6</span>": "",

    // Radical substitution of alkanes > table > caption
    "Counting radicals tells you the type of step": "",

    // Radical substitution of alkanes > table > th
    // widget string (assets/js/widgets-r3-3.js)
    "Step": "",

    // Radical substitution of alkanes > table > th
    "Radicals used": "",

    // Radical substitution of alkanes > table > th
    "Radicals made": "",

    // Radical substitution of alkanes > table > th
    "Effect": "",

    // Radical substitution of alkanes > table > th
    // widget string (assets/js/widgets-r3-3.js)
    "initiation": "",

    // Radical substitution of alkanes > table > td
    "starts chains": "",

    // Radical substitution of alkanes > table > th
    // widget string (assets/js/widgets-r3-3.js)
    "propagation": "",

    // Radical substitution of alkanes > table > td
    "keeps the chain going and makes the product": "",

    // Radical substitution of alkanes > table > th
    // widget string (assets/js/widgets-r3-3.js)
    "termination": "",

    // Radical substitution of alkanes > table > td
    "ends a chain": "",

    // Radical substitution of alkanes > common mistake > p
    "A common wrong propagation step is <span class=\"chem\">CH4 + Cl• -&gt; CH3Cl + H•</span>. Hydrogen radicals are not formed. The chlorine radical takes a <em>hydrogen atom</em> and makes <span class=\"chem\">HCl</span>, leaving <span class=\"chem\">•CH3</span>.": "",

    // Radical substitution of alkanes > h3
    "Why you get a mixture of products": "",

    // Radical substitution of alkanes > li
    "<strong>Further substitution.</strong> Chloromethane still has C–H bonds. A chlorine radical can attack it too, giving <span class=\"chem\">CH2Cl2</span>, then <span class=\"chem\">CHCl3</span> and <span class=\"chem\">CCl4</span>.": "",

    // Radical substitution of alkanes > li
    "<strong>Termination products.</strong> Two methyl radicals give ethane, <span class=\"chem\">C2H6</span>, which was not in the starting mixture.": "",

    // Radical substitution of alkanes > li
    "<strong>Different hydrogen atoms.</strong> In a larger alkane, the halogen can replace different H atoms. Propane gives both 1-chloropropane and 2-chloropropane.": "",

    // Radical substitution of alkanes > p
    "So radical substitution is not a clean way to make one product. Using a large excess of the alkane makes the monosubstituted product the main one, because a chlorine radical then usually meets an alkane molecule, not a product molecule.": "",

    // Radical substitution of alkanes > widget > data-title attribute
    "Radical chain workbench": "",

    // Radical substitution of alkanes > widget > figcaption
    "Work through the three tasks for each reaction. In task 1, two of the steps are not part of the mechanism at all: counting radicals alone will not catch them.": "",

    // Radical substitution of alkanes > worked example > h3
    "The mechanism for ethane and bromine": "",

    // Radical substitution of alkanes > worked example > p
    "Ethane reacts with bromine in UV light to form bromoethane. Write equations for the initiation step, the two propagation steps and one termination step that forms an unexpected hydrocarbon.": "",

    // Radical substitution of alkanes > worked example > data-title attribute
    "Initiation": "",

    // Radical substitution of alkanes > worked example > p
    "UV light breaks the weakest bond, Br–Br, homolytically.": "",

    // Radical substitution of alkanes > worked example > data-title attribute
    "First propagation step": "",

    // Radical substitution of alkanes > worked example > p
    "The halogen radical takes an H atom from the alkane: HBr and an alkyl radical form.": "",

    // Radical substitution of alkanes > worked example > data-title attribute
    "Second propagation step": "",

    // Radical substitution of alkanes > worked example > p
    "The alkyl radical takes a Br atom from Br<sub>2</sub>, making the product and a new Br•.": "",

    // Radical substitution of alkanes > worked example > data-title attribute
    "Termination giving a hydrocarbon": "",

    // Radical substitution of alkanes > worked example > p
    "Two ethyl radicals pair their electrons. The C4 chain is the unexpected product.": "",

    // Radical substitution of alkanes > worked example > data-title attribute
    // widget string (assets/js/widgets-r3-3.js)
    "Check": "",

    // Radical substitution of alkanes > worked example > p
    "Each propagation step has one radical on each side; the termination step has none on the right.": "",

    // Radical substitution of alkanes > worked example > maths line
    "propagation: 1 radical → 1 radical; termination: 2 radicals → 0": "",

    // Radical substitution of alkanes > worked example > p
    "<span class=\"chem\">Br2 -&gt; 2Br•</span>; <span class=\"chem\">C2H6 + Br• -&gt; •C2H5 + HBr</span>; <span class=\"chem\">•C2H5 + Br2 -&gt; C2H5Br + Br•</span>; <span class=\"chem\">•C2H5 + •C2H5 -&gt; C4H10</span> (butane).": "",

    // Radical substitution of alkanes > aria-label attribute
    "A ladder of products from repeated chlorination of methane. Methane, CH4, goes to chloromethane CH3Cl, then dichloromethane CH2Cl2, then trichloromethane CHCl3, then tetrachloromethane CCl4. Each step down needs another chlorine molecule and gives HCl. Ethane, C2H6, can also appear from termination.": "",

    // Radical substitution of alkanes > figure label
    "methane": "",

    // Radical substitution of alkanes > figure label
    "chloromethane": "",

    // Radical substitution of alkanes > figure label
    "dichloromethane": "",

    // Radical substitution of alkanes > figure label
    "trichloromethane": "",

    // Radical substitution of alkanes > figure label
    "tetrachloromethane": "",

    // Radical substitution of alkanes > figcaption
    "Why radical substitution gives a mixture. A chlorine radical cannot tell chloromethane from methane, so substitution continues down the ladder. A large excess of alkane keeps the first product the main one.": "",

    // Radical substitution of alkanes > h3
    "Energy changes in the propagation steps": "",

    // Radical substitution of alkanes > p
    "You can find the enthalpy change of each step from bond enthalpies (Reactivity 1.2): bonds broken minus bonds formed. A radical has no bond to break where its dot is, so only the bonds that change count.": "",

    // Radical substitution of alkanes > aria-label attribute
    "An energy-level staircase for the two propagation steps of chlorination of methane. The start, CH4 plus Cl radical plus Cl2, is at zero. After step one, methyl radical plus HCl plus Cl2, the level is 17 kilojoules per mole lower. After step two, CH3Cl plus HCl plus a Cl radical, the level is a further 82 lower. The overall change is minus 99 kilojoules per mole.": "",

    // Radical substitution of alkanes > figure label
    "enthalpy ↑": "",

    // Radical substitution of alkanes > figure label
    "overall": "",

    // Radical substitution of alkanes > figcaption
    "Both propagation steps are exothermic, so the chain keeps running once started. Bond enthalpies give ΔH = (bonds broken) − (bonds formed). Activation energies are not shown.": "",

    // Radical substitution of alkanes > worked example > h3
    "Enthalpy change of the propagation steps for chlorine": "",

    // Radical substitution of alkanes > worked example > p
    "Use these bond enthalpies, in <span class=\"unit\">kJ mol-1</span>: C–H 414, Cl–Cl 242, H–Cl 431, C–Cl 324. Calculate ΔH for each propagation step in the chlorination of methane, and show that they add up to ΔH for <span class=\"chem\">CH4 + Cl2 -&gt; CH3Cl + HCl</span>.": "",

    // Radical substitution of alkanes > worked example > p
    "One C–H bond breaks; one H–Cl bond forms.": "",

    // Radical substitution of alkanes > worked example > p
    "One Cl–Cl bond breaks; one C–Cl bond forms.": "",

    // Radical substitution of alkanes > worked example > data-title attribute
    "Add the two steps": "",

    // Radical substitution of alkanes > worked example > p
    "The radicals cancel when you add the steps, so the ΔH values add too (Hess's law).": "",

    // Radical substitution of alkanes > worked example > data-title attribute
    "Check against the overall equation": "",

    // Radical substitution of alkanes > worked example > p
    "Overall, one C–H and one Cl–Cl break; one C–Cl and one H–Cl form.": "",

    // Radical substitution of alkanes > worked example > p
    "−17 <span class=\"unit\">kJ mol-1</span> and −82 <span class=\"unit\">kJ mol-1</span>; total −99 <span class=\"unit\">kJ mol-1</span>. Both propagation steps are exothermic.": "",

    // Radical substitution of alkanes > try it > p
    "For bromine, use C–H 414, Br–Br 193, H–Br 366 and C–Br 285 <span class=\"unit\">kJ mol-1</span>. Calculate ΔH for the first propagation step, <span class=\"chem\">CH4 + Br• -&gt; •CH3 + HBr</span>. Include the sign.": "",

    // Radical substitution of alkanes > try it > li
    "Which bond breaks, and which bond forms, in this step?": "",

    // Radical substitution of alkanes > try it > li
    "ΔH = E(C–H) − E(H–Br).": "",

    // Radical substitution of alkanes > try it > p
    "This step is endothermic for bromine. It is one reason why bromine reacts with methane more slowly than chlorine does.": "",

    // Radical substitution of alkanes > not needed for IB > p
    "Equations with dots are what you need for propagation and termination. Fishhook arrows for propagation steps, the order of stability of radicals, radical addition polymerization and the radical chemistry of CFCs and ozone are not required here.": "",

    // Radical substitution of alkanes > data-title attribute
    "Radical substitution: quick check": "",

    // Linking it up > h2
    "Linking it up": "",

    // Linking it up > h3
    "Why does a reaction with radicals need light or heat to start, but then keep going?": "",

    // Linking it up > p
    "Making the first radicals means breaking a covalent bond, and that needs energy: UV light or heat (Reactivity 1.2, bond enthalpy). Once radicals exist, each propagation step uses one radical and makes another. Each step is fast because radicals are so reactive, so the chain continues until two radicals happen to meet.": "",

    // Linking it up > h3
    "How is radical substitution different from the reactions in Reactivity 3.4?": "",

    // Linking it up > p
    "Radical reactions move single electrons and involve species with no charge. In Reactivity 3.4, bonds break and form by moving <em>pairs</em> of electrons: a nucleophile donates a pair, an electrophile accepts one, and ions are often involved. The arrows show the difference: fishhook arrows here, full curly arrows there.": "",

    // Linking it up > h3
    "Why are alkanes so unreactive, yet useful as fuels?": "",

    // Linking it up > p
    "C–C and C–H bonds are strong and almost non-polar (Structure 2.2), so there is no partial charge for an ion or polar molecule to attack. Only very reactive species, such as radicals or oxygen at high temperature, react with them. Combustion (Reactivity 1.3) also goes by radical chain reactions, which is why a flame or spark is needed to start it.": "",

    // Linking it up > h3
    "Why do radicals matter in the upper atmosphere?": "",

    // Linking it up > p
    "UV light in the stratosphere can break C–Cl bonds in CFCs homolytically. The chlorine radicals then destroy ozone in a chain reaction, so one radical removes many ozone molecules. You do not need the equations, but the idea is the same chain of initiation, propagation and termination.": "",

    // Exam-style practice > h2
    "Exam-style practice": "",

    // Exam-style practice > p
    "Three sets, from first steps to stretch. You get feedback after each question, and questions you have not yet answered correctly come up first.": "",

    // Exam-style practice > data-title attribute
    "3.3 Foundation: one idea at a time": "",

    // Exam-style practice > data-title attribute
    "3.3 Exam standard": "",

    // Exam-style practice > data-title attribute
    "3.3 Challenge": "",

    // widget string (assets/js/widgets-r3-3.js)
    "One chlorine atom: 7 valence electrons.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Chlorine has 7 valence electrons. The negative charge adds one more: 8.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Two chlorine atoms: 7 + 7 = 14 valence electrons.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Carbon 4 + three hydrogen 3 = 7 valence electrons. The unpaired electron is on the carbon atom.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Carbon 4 + hydrogen 3 = 7, and the positive charge removes one: 6.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Carbon 4 + hydrogen 4 = 8 valence electrons.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Oxygen 6 + hydrogen 1 = 7 valence electrons. This is the hydroxyl radical.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Oxygen 6 + hydrogen 1 = 7, and the negative charge adds one: 8. This is the hydroxide ion.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Nitrogen 5 + oxygen 6 = 11 valence electrons. An odd number cannot all be paired.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Nitrogen 5 + two oxygen 12 = 17 valence electrons.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Carbon 4 + two oxygen 12 = 16 valence electrons.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "One bromine atom: 7 valence electrons.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Two carbon 8 + five hydrogen 5 = 13 valence electrons.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "A hydrogen atom has 1 electron.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "A hydrogen ion has no electrons at all.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Hydrogen 1 + chlorine 7 = 8 valence electrons.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Carbon 4 + hydrogen 2 + chlorine 7 = 13 valence electrons.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Nitrogen 5 + hydrogen 3 = 8 valence electrons.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Score": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Next species": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Is this species a radical? Count its valence electrons first.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Radical": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Not a radical": "",

    // widget string (assets/js/widgets-r3-3.js)
    "{r} of {n}": "",

    // widget string (assets/js/widgets-r3-3.js)
    "odd": "",

    // widget string (assets/js/widgets-r3-3.js)
    "even": "",

    // widget string (assets/js/widgets-r3-3.js)
    "An odd number of electrons means one is unpaired, so this is a radical.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "An even number of electrons: here they are all in pairs, so this is not a radical.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "A charge does not make a species a radical. Only an unpaired electron does.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Correct.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Not quite.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "chlorine, Cl–Cl": "",

    // widget string (assets/js/widgets-r3-3.js)
    "bromine, Br–Br": "",

    // widget string (assets/js/widgets-r3-3.js)
    "hydrogen bromide, H–Br": "",

    // widget string (assets/js/widgets-r3-3.js)
    "chloromethane, H₃C–Cl": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Bond to break": "",

    // widget string (assets/js/widgets-r3-3.js)
    "C–Cl bond in chloromethane": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Type of fission": "",

    // widget string (assets/js/widgets-r3-3.js)
    "homolytic": "",

    // widget string (assets/js/widgets-r3-3.js)
    "heterolytic": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Back": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Next step": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Start again": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Two atoms joined by a shared pair of electrons, and the arrows that show how the bond breaks": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Arrow": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Electrons to each fragment": "",

    // widget string (assets/js/widgets-r3-3.js)
    "shared pair": "",

    // widget string (assets/js/widgets-r3-3.js)
    "two fishhook arrows: one electron each": "",

    // widget string (assets/js/widgets-r3-3.js)
    "one full curly arrow: the whole pair": "",

    // widget string (assets/js/widgets-r3-3.js)
    "negative ion": "",

    // widget string (assets/js/widgets-r3-3.js)
    "positive ion": "",

    // widget string (assets/js/widgets-r3-3.js)
    "{n} of {m}": "",

    // widget string (assets/js/widgets-r3-3.js)
    "fishhook (single-barbed): one electron": "",

    // widget string (assets/js/widgets-r3-3.js)
    "full curly arrow (double-barbed): a pair": "",

    // widget string (assets/js/widgets-r3-3.js)
    "one and one": "",

    // widget string (assets/js/widgets-r3-3.js)
    "two and none": "",

    // widget string (assets/js/widgets-r3-3.js)
    "A covalent bond is a shared pair of electrons. Here it is the bond in {name}.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Homolytic fission: the bond breaks evenly. Each atom takes back one electron of the pair. Each fishhook arrow shows one electron moving.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Heterolytic fission: one atom takes both electrons. The two atoms have the same electronegativity, so this only happens when something nearby makes the bond polar.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Heterolytic fission: one atom takes both electrons. {x} is more electronegative ({e1}) than {y} ({e2}), so {x} takes the pair. The arrow starts at the bond and ends at that atom.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Each fragment now has one unpaired electron. Two radicals form. They have no charge.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "One fragment has both electrons and becomes a negative ion. The other has lost its share and becomes a positive ion.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Homolytic fission of a halogen needs energy: ultraviolet (UV) light or heat. This is the initiation step of radical substitution (Reactivity 3.3).": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Heterolytic fission forms ions. It is the kind of bond breaking you meet in Reactivity 3.4, with nucleophiles and electrophiles.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "(UV light or heat)": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Step {n}.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "No radicals on the left, two on the right. UV light breaks the {x}–{x} bond homolytically.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "One radical in, one radical out. The halogen radical takes an H atom and leaves an alkyl radical.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "One radical in, one radical out. The alkyl radical takes a halogen atom and makes a new halogen radical.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Two radicals combine. No radicals are left, so this chain stops.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Two alkyl radicals combine and make a larger alkane. No radicals are left.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "One radical in, one radical out. The product molecule is attacked again: this leads to further substitution.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "One radical in, one radical out. A disubstituted product forms.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Counting radicals makes this look like propagation, but it does not happen. The halogen radical takes an H atom (forming {hx}); H• radicals are not formed in this mechanism.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "This is heterolytic fission: it makes ions, not radicals. UV light breaks the halogen bond homolytically.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "the main monosubstituted product": "",

    // widget string (assets/js/widgets-r3-3.js)
    "formed in the first propagation step": "",

    // widget string (assets/js/widgets-r3-3.js)
    "further substitution of the product": "",

    // widget string (assets/js/widgets-r3-3.js)
    "two ethyl radicals combine in a termination step": "",

    // widget string (assets/js/widgets-r3-3.js)
    "would need H• radicals, which are not formed": "",

    // widget string (assets/js/widgets-r3-3.js)
    "no ions form: every step makes or uses radicals": "",

    // widget string (assets/js/widgets-r3-3.js)
    "more further substitution": "",

    // widget string (assets/js/widgets-r3-3.js)
    "every H substituted": "",

    // widget string (assets/js/widgets-r3-3.js)
    "two methyl radicals combine in a termination step": "",

    // widget string (assets/js/widgets-r3-3.js)
    "not a step in this mechanism": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Reaction": "",

    // widget string (assets/js/widgets-r3-3.js)
    "methane + chlorine": "",

    // widget string (assets/js/widgets-r3-3.js)
    "methane + bromine": "",

    // widget string (assets/js/widgets-r3-3.js)
    "ethane + chlorine": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Task": "",

    // widget string (assets/js/widgets-r3-3.js)
    "1. Classify the steps": "",

    // widget string (assets/js/widgets-r3-3.js)
    "2. Find the chain carriers": "",

    // widget string (assets/js/widgets-r3-3.js)
    "3. Which products can form?": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Radicals in → out": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Overall reaction:": "",

    // widget string (assets/js/widgets-r3-3.js)
    "(UV light)": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Step {n} of {m}. What kind of step is this?": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Correct: {k}.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "This step does happen. Count the radicals on each side.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Look closely at the products. Is every species one that this mechanism really makes?": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Count the radicals: initiation makes radicals from none, propagation uses one and makes one, termination uses two and leaves none.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "These are the two propagation steps. A chain carrier is a radical that is used up in one step and made again in the other. Select every chain carrier, then press Check.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Correct. {a} is used in the first step and made again in the second. {b} is made in the first step and used in the second. Each turn of the cycle makes one {p} and one {hx}, and gives back the {a} that started it, so one radical can go round thousands of times.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "{s} is not a radical, so it cannot carry the chain. Chain carriers have an unpaired electron (a dot).": "",

    // widget string (assets/js/widgets-r3-3.js)
    "You have found one. There are two radicals in these steps, and each one is used up in one step and made in the other.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "The propagation cycle: the halogen radical reacts with the alkane to give the alkyl radical and the hydrogen halide; the alkyl radical reacts with the halogen to give the product and a new halogen radical, which starts the cycle again.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "A mixture of {rh} and {x2} is exposed to UV light. Select every substance that can be found in the mixture afterwards (apart from unreacted {rh} and {x2}), then press Check.": "",

    // widget string (assets/js/widgets-r3-3.js)
    "can form": "",

    // widget string (assets/js/widgets-r3-3.js)
    "cannot form": "",

    // widget string (assets/js/widgets-r3-3.js)
    "{n} of your choices need another look. Here is the full list:": "",

    // widget string (assets/js/widgets-r3-3.js)
    "Correct. Radical substitution gives a mixture:": "",

    // widget string (assets/js/widgets-r3-3.js)
    "The mixture forms because the products can be attacked again (further substitution) and because any two radicals can combine in termination.": "",

  }
});
