/* r3-4 — ja translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'r3-4', {
  strings: {

    // page title (browser tab)
    "3.4 Electron-pair sharing reactions | IB Chem Lab": "",

    // Electron-pair sharing reactions > page header > p
    "Reactivity 3.4": "",

    // Electron-pair sharing reactions > page header > h1
    "Electron-pair sharing reactions": "",

    // Electron-pair sharing reactions > page header > span
    "What happens when a species possesses an electron pair?": "",

    // What you need to be able to do > data-toc attribute
    "What you need to do": "",

    // What you need to be able to do > h2
    "What you need to be able to do": "",

    // What you need to be able to do > p
    "In Reactivity 3.3, bonds broke and formed one electron at a time. Most organic reactions move electrons in pairs instead. One species gives a pair, another takes it, and a new bond forms.": "",

    // What you need to be able to do > p
    "This page is the SL and HL core of Reactivity 3.4. Tick each item when you can do it without your notes.": "",

    // What you need to be able to do > checklist > span
    "Explain heterolytic fission, with an equation, and say which ions form.": "",

    // What you need to be able to do > checklist > span
    "Draw full curly arrows that start at a lone pair or a bond and end at an atom.": "",

    // What you need to be able to do > checklist > span
    "Recognize nucleophiles (electron-pair donors), both neutral and negative.": "",

    // What you need to be able to do > checklist > span
    "Recognize electrophiles (electron-pair acceptors).": "",

    // What you need to be able to do > checklist > span
    "Write equations for nucleophilic substitution of halogenoalkanes, for example with hydroxide ions, and describe how the electron pairs move.": "",

    // What you need to be able to do > checklist > span
    "Explain why alkenes are attacked by electrophiles.": "",

    // What you need to be able to do > checklist > span
    "Write equations for the addition of hydrogen, halogens, hydrogen halides and water to alkenes.": "",

    // What you need to be able to do > checklist > span
    "Describe the bromine water test for an alkene.": "",

    // What you need to be able to do > not needed for IB > data-title attribute
    "Where the mechanisms are": "",

    // What you need to be able to do > not needed for IB > p
    "The full step-by-step mechanisms (SN1 and SN2, and electrophilic addition through a carbocation) are Additional HL. They are on the next page, Reactivity 3.4 Additional HL. Here you need the equations, the two kinds of species, and how electron pairs move.": "",

    // Heterolytic fission and curly arrows > data-toc attribute
    "Heterolytic fission": "",

    // Heterolytic fission and curly arrows > h2
    "Heterolytic fission and curly arrows": "",

    // Heterolytic fission and curly arrows > p
    "A covalent bond is a shared pair of electrons. In <dfn data-def=\"Breaking of a covalent bond in which both bonding electrons remain with one of the two fragments.\">heterolytic fission</dfn>, the bond breaks unevenly: <strong>both</strong> bonding electrons stay with one of the two fragments.": "",

    // Heterolytic fission and curly arrows > data-def attribute
    "Breaking of a covalent bond in which both bonding electrons remain with one of the two fragments.": "",

    // Heterolytic fission and curly arrows > p
    "The fragment that keeps the pair has one more electron than it started with, so it becomes a negative ion. The other fragment has lost its share, so it becomes a positive ion. Heterolytic fission makes <strong>ions</strong>, not radicals.": "",

    // Heterolytic fission and curly arrows > p
    "Which way does the pair go? Usually to the more electronegative atom. In hydrogen bromide, Br (3.0) is more electronegative than H (2.2), so the bond is already polar, H<sup>δ+</sup>–Br<sup>δ−</sup>, and Br takes the pair:": "",

    // Heterolytic fission and curly arrows > p
    // Heterolytic fission and curly arrows > table > td
    "<span class=\"chem\">HBr -&gt; H+ + Br-</span>": "",

    // Heterolytic fission and curly arrows > aria-label attribute
    "Heterolytic fission of hydrogen bromide. One full curly arrow starts at the middle of the H–Br bond and ends at the Br atom. The products are a hydrogen ion and a bromide ion.": "",

    // Heterolytic fission and curly arrows > figcaption
    "A full curly arrow has a complete arrowhead. It shows a <strong>pair</strong> of electrons moving. Here it starts at the H–Br bond (where the pair is) and ends at Br (where the pair goes).": "",

    // Heterolytic fission and curly arrows > aria-label attribute
    "Three polar bonds and where the shared pair goes in heterolytic fission. In H–Cl, chlorine (electronegativity 3.2) is more electronegative than hydrogen (2.2), so the pair goes to chlorine: H plus and Cl minus. In H–Br, bromine (3.0) takes the pair: H plus and Br minus. In H–OH, oxygen (3.4) takes the pair: H plus and OH minus. In each case a curly arrow starts at the bond and ends at the more electronegative atom.": "",

    // Heterolytic fission and curly arrows > figure label
    "Cl takes the pair": "",

    // Heterolytic fission and curly arrows > figure label
    "Br takes the pair": "",

    // Heterolytic fission and curly arrows > figure label
    "O takes the pair": "",

    // Heterolytic fission and curly arrows > figcaption
    "The pair goes to the more electronegative atom. The curly arrow starts at the bond and ends at that atom. The numbers are electronegativity values from the data booklet.": "",

    // Heterolytic fission and curly arrows > h3
    "Rules for curly arrows": "",

    // Heterolytic fission and curly arrows > li
    "A full curly arrow shows the movement of a <strong>pair</strong> of electrons. (A fishhook, with half a head, shows one electron: Reactivity 3.3.)": "",

    // Heterolytic fission and curly arrows > li
    "It <strong>starts</strong> where the electrons are now: a lone pair, a bond, or a negative charge.": "",

    // Heterolytic fission and curly arrows > li
    "It <strong>ends</strong> where they go: at an atom (or between two atoms, where a new bond forms).": "",

    // Heterolytic fission and curly arrows > li
    "Electrons move. Atoms do not: never start an arrow at an atom with no lone pair, or at a positive charge.": "",

    // Heterolytic fission and curly arrows > aria-label attribute
    "Two blobs and an arrow. On the left an electron-rich region labelled nucleophile, with examples hydroxide, water, ammonia and bromide ion. On the right an electron-poor region labelled electrophile, with examples a hydrogen ion, the partly positive carbon of a halogenoalkane, and the partly positive hydrogen of hydrogen bromide. A curly arrow runs from the nucleophile to the electrophile and represents the donated pair that becomes the new bond.": "",

    // Heterolytic fission and curly arrows > figure label
    // widget string (assets/js/widgets-r3-4.js)
    "Nucleophile": "",

    // Heterolytic fission and curly arrows > figure label
    "electron-rich": "",

    // Heterolytic fission and curly arrows > figure label
    // widget string (assets/js/widgets-r3-4.js)
    "Electrophile": "",

    // Heterolytic fission and curly arrows > figure label
    "electron-poor (δ+ or +)": "",

    // Heterolytic fission and curly arrows > figure label
    "pair": "",

    // Heterolytic fission and curly arrows > figure label
    "donates a pair": "",

    // Heterolytic fission and curly arrows > figure label
    "accepts the pair": "",

    // Heterolytic fission and curly arrows > figure label
    "the donated pair becomes the new bond": "",

    // Heterolytic fission and curly arrows > figcaption
    "The nucleophile is the electron-pair donor and the electrophile is the acceptor. The curly arrow shows the pair moving, starting at the donor.": "",

    // Heterolytic fission and curly arrows > table > caption
    "Two ways to break a covalent bond": "",

    // Heterolytic fission and curly arrows > table > th
    "Homolytic (3.3)": "",

    // Heterolytic fission and curly arrows > table > th
    "Heterolytic (3.4)": "",

    // Heterolytic fission and curly arrows > table > th
    "Bonding pair": "",

    // Heterolytic fission and curly arrows > table > td
    "one electron to each fragment": "",

    // Heterolytic fission and curly arrows > table > td
    "both electrons to one fragment": "",

    // Heterolytic fission and curly arrows > table > th
    "Products": "",

    // Heterolytic fission and curly arrows > table > td
    "two radicals": "",

    // Heterolytic fission and curly arrows > table > td
    "a positive ion and a negative ion": "",

    // Heterolytic fission and curly arrows > table > th
    "Arrows": "",

    // Heterolytic fission and curly arrows > table > td
    "two fishhook arrows": "",

    // Heterolytic fission and curly arrows > table > td
    "one full curly arrow": "",

    // Heterolytic fission and curly arrows > table > th
    "Example": "",

    // Heterolytic fission and curly arrows > table > td
    "<span class=\"chem\">Cl2 -&gt; 2Cl•</span>": "",

    // Heterolytic fission and curly arrows > common mistake > p
    "A half-headed arrow in a heterolytic step loses the mark. Two electrons move, so the arrow needs a full head. Check the direction too: the arrow points <em>to</em> the atom that gains the pair.": "",

    // Heterolytic fission and curly arrows > data-title attribute
    "Heterolytic fission: quick check": "",

    // Nucleophiles and electrophiles > data-toc attribute
    // Nucleophiles and electrophiles > h2
    "Nucleophiles and electrophiles": "",

    // Nucleophiles and electrophiles > p
    "When a new bond forms from a pair of electrons, one reactant supplies the pair and the other receives it. Chemists give the two partners names.": "",

    // Nucleophiles and electrophiles > p
    "A <dfn data-def=\"A reactant that forms a bond to its reaction partner (the electrophile) by donating both bonding electrons.\">nucleophile</dfn> is a reactant that forms a bond to its reaction partner by <strong>donating both bonding electrons</strong>. It is an electron-pair donor. It needs a lone pair (or another pair it can give). The name means \"nucleus-loving\": it is attracted to positive or δ+ atoms.": "",

    // Nucleophiles and electrophiles > data-def attribute
    "A reactant that forms a bond to its reaction partner (the electrophile) by donating both bonding electrons.": "",

    // Nucleophiles and electrophiles > p
    "An <dfn data-def=\"A reactant that forms a bond to its reaction partner (the nucleophile) by accepting both bonding electrons from that partner.\">electrophile</dfn> is a reactant that forms a bond to its reaction partner by <strong>accepting both bonding electrons</strong>. It is an electron-pair acceptor. It is positive, δ+, or short of electrons. The name means \"electron-loving\".": "",

    // Nucleophiles and electrophiles > data-def attribute
    "A reactant that forms a bond to its reaction partner (the nucleophile) by accepting both bonding electrons from that partner.": "",

    // Nucleophiles and electrophiles > table > caption
    "Common nucleophiles and electrophiles": "",

    // Nucleophiles and electrophiles > table > th
    "Charged": "",

    // Nucleophiles and electrophiles > table > th
    "Neutral": "",

    // Nucleophiles and electrophiles > table > th
    "What to look for": "",

    // Nucleophiles and electrophiles > table > th
    "Nucleophiles": "",

    // Nucleophiles and electrophiles > table > td
    "<span class=\"chem\">OH-</span>, <span class=\"chem\">Cl-</span>, <span class=\"chem\">Br-</span>, <span class=\"chem\">CN-</span>": "",

    // Nucleophiles and electrophiles > table > td
    "<span class=\"chem\">H2O</span>, <span class=\"chem\">NH3</span>": "",

    // Nucleophiles and electrophiles > table > td
    "a lone pair to donate": "",

    // Nucleophiles and electrophiles > table > th
    "Electrophiles": "",

    // Nucleophiles and electrophiles > table > td
    "<span class=\"chem\">H+</span>, <span class=\"chem\">NO2+</span>": "",

    // Nucleophiles and electrophiles > table > td
    "the δ+ H of <span class=\"chem\">HBr</span>; the δ+ C of a halogenoalkane; <span class=\"chem\">Br2</span> near a C=C bond": "",

    // Nucleophiles and electrophiles > table > td
    "a positive or δ+ atom that can accept a pair": "",

    // Nucleophiles and electrophiles > key idea > p
    "Nucleophiles donate a pair; electrophiles accept a pair. A curly arrow always runs <em>from</em> the nucleophile <em>to</em> the electrophile.": "",

    // Nucleophiles and electrophiles > common mistake > p
    "A nucleophile does not have to be negative. Water and ammonia are neutral nucleophiles: what matters is the lone pair. And a species with no lone pair, such as methane, cannot be a nucleophile, however many electrons it has.": "",

    // Nucleophiles and electrophiles > widget > data-title attribute
    "Nucleophile, electrophile or neither?": "",

    // Nucleophiles and electrophiles > widget > data-kicker attribute
    "Practice": "",

    // Nucleophiles and electrophiles > widget > figcaption
    "Look for lone pairs (two dots on an atom) and for positive or δ+ atoms. Some species are neither.": "",

    // Nucleophiles and electrophiles > not needed for IB > data-title attribute
    "Additional HL link": "",

    // Nucleophiles and electrophiles > not needed for IB > p
    "HL students later meet the same idea as Lewis acids (electron-pair acceptors) and Lewis bases (electron-pair donors), including coordination bonds and complex ions. At SL you only need to recognize nucleophiles and electrophiles.": "",

    // Nucleophiles and electrophiles > data-title attribute
    "Nucleophiles and electrophiles: quick check": "",

    // Nucleophilic substitution of halogenoalkanes > data-toc attribute
    "Nucleophilic substitution": "",

    // Nucleophilic substitution of halogenoalkanes > h2
    "Nucleophilic substitution of halogenoalkanes": "",

    // Nucleophilic substitution of halogenoalkanes > p
    "In a halogenoalkane the halogen is more electronegative than carbon. So the C–X bond is polar: C<sup>δ+</sup>–X<sup>δ−</sup>. The δ+ carbon is the electrophile, and it attracts nucleophiles.": "",

    // Nucleophilic substitution of halogenoalkanes > p
    "In <dfn>nucleophilic substitution</dfn>, a nucleophile donates an electron pair to the δ+ carbon to form a new bond. As it does, the C–X bond breaks heterolytically: both its electrons leave with the halogen as a halide ion. The halide ion is the <dfn data-def=\"The atom or group that departs, taking the bonding pair with it.\">leaving group</dfn>. The halogen is substituted by the nucleophile.": "",

    // Nucleophilic substitution of halogenoalkanes > data-def attribute
    "The atom or group that departs, taking the bonding pair with it.": "",

    // Nucleophilic substitution of halogenoalkanes > p
    "With warm aqueous sodium hydroxide, a halogenoalkane gives an alcohol:": "",

    // Nucleophilic substitution of halogenoalkanes > p
    "<span class=\"chem\">CH3CH2Br + OH- -&gt; CH3CH2OH + Br-</span>": "",

    // Nucleophilic substitution of halogenoalkanes > p
    "<span class=\"chem\">CH3CH2Br + NaOH -&gt; CH3CH2OH + NaBr</span>": "",

    // Nucleophilic substitution of halogenoalkanes > aria-label attribute
    "Electron-pair movement when hydroxide reacts with bromoethane. Arrow 1 goes from a lone pair on the oxygen of OH minus to the delta-plus carbon. Arrow 2 goes from the C–Br bond to the Br atom.": "",

    // Nucleophilic substitution of halogenoalkanes > figcaption
    "Two electron pairs move. Arrow 1: a lone pair on the oxygen of <span class=\"chem\">OH-</span> forms the new C–O bond. Arrow 2: the C–Br bonding pair leaves with Br, which becomes <span class=\"chem\">Br-</span>.": "",

    // Nucleophilic substitution of halogenoalkanes > exam tip (shown in English + translation) > p
    "When you draw these arrows, show the lone pair (or the negative charge) on the oxygen where arrow 1 starts, mark C<sup>δ+</sup> and Br<sup>δ−</sup>, and make arrow 2 start on the C–Br bond, not on the carbon atom.": "",

    // Nucleophilic substitution of halogenoalkanes > h3
    "Other nucleophiles": "",

    // Nucleophilic substitution of halogenoalkanes > p
    "Any species with a lone pair can do the same. Water is a neutral nucleophile. It reacts the same way but much more slowly, because it has no negative charge to pull it towards the δ+ carbon. The product loses <span class=\"chem\">H+</span>, so hydrogen bromide forms:": "",

    // Nucleophilic substitution of halogenoalkanes > p
    "<span class=\"chem\">CH3CH2Br + H2O -&gt; CH3CH2OH + HBr</span>": "",

    // Nucleophilic substitution of halogenoalkanes > p
    "Ammonia's lone pair gives an amine:": "",

    // Nucleophilic substitution of halogenoalkanes > p
    "<span class=\"chem\">CH3CH2Br + NH3 -&gt; CH3CH2NH2 + HBr</span>": "",

    // Nucleophilic substitution of halogenoalkanes > p
    "With ammonia in excess, a second ammonia molecule takes the <span class=\"chem\">H+</span>, so the equation is often written with ammonium bromide:": "",

    // Nucleophilic substitution of halogenoalkanes > p
    "<span class=\"chem\">CH3CH2Br + 2NH3 -&gt; CH3CH2NH2 + NH4Br</span>": "",

    // Nucleophilic substitution of halogenoalkanes > aria-label attribute
    "A map of nucleophilic substitution of bromoethane. Bromoethane, CH3CH2Br, is at the top. Three arrows lead to products depending on the nucleophile. With hydroxide ions the products are ethanol and bromide ion. With ammonia they are ethylamine and hydrogen bromide. With water, slowly, they are ethanol and hydrogen bromide.": "",

    // Nucleophilic substitution of halogenoalkanes > figure label
    "bromoethane: δ+ C is attacked": "",

    // Nucleophilic substitution of halogenoalkanes > figure label
    // widget string (assets/js/widgets-r3-4.js)
    "alcohol": "",

    // Nucleophilic substitution of halogenoalkanes > figure label
    "amine": "",

    // Nucleophilic substitution of halogenoalkanes > figure label
    "alcohol (slowly)": "",

    // Nucleophilic substitution of halogenoalkanes > figure label
    "nucleophile on each arrow; second product shown under the organic product": "",

    // Nucleophilic substitution of halogenoalkanes > figcaption
    "One substrate, three nucleophiles. In every case the nucleophile replaces Br and Br leaves with the bonding pair. The product depends on which nucleophile attacks.": "",

    // Nucleophilic substitution of halogenoalkanes > widget > data-title attribute
    "Nucleophilic substitution builder": "",

    // Nucleophilic substitution of halogenoalkanes > widget > figcaption
    "Choose a halogenoalkane and a nucleophile, then answer the three steps. With hydroxide and a primary halogenoalkane, the curly arrows are drawn for you at the end.": "",

    // Nucleophilic substitution of halogenoalkanes > worked example > h3
    "Equation and theoretical yield": "",

    // Nucleophilic substitution of halogenoalkanes > worked example > p
    "1-bromobutane, <span class=\"chem\">CH3CH2CH2CH2Br</span>, is warmed with aqueous sodium hydroxide. (a) Write the equation. (b) Calculate the maximum mass of organic product from 4.11 g of 1-bromobutane, with the hydroxide in excess.": "",

    // Nucleophilic substitution of halogenoalkanes > worked example > data-title attribute
    "Find the nucleophile and the leaving group": "",

    // Nucleophilic substitution of halogenoalkanes > worked example > p
    "OH⁻ donates a pair to the δ+ carbon; bromide leaves.": "",

    // Nucleophilic substitution of halogenoalkanes > worked example > data-title attribute
    "Name the product": "",

    // Nucleophilic substitution of halogenoalkanes > worked example > p
    "OH has replaced Br on carbon 1.": "",

    // Nucleophilic substitution of halogenoalkanes > worked example > p
    "The product is butan-1-ol, a primary alcohol.": "",

    // Nucleophilic substitution of halogenoalkanes > worked example > data-title attribute
    "Amount of 1-bromobutane": "",

    // Nucleophilic substitution of halogenoalkanes > worked example > p
    "n = m / M, with M from the data booklet A<sub>r</sub> values.": "",

    // Nucleophilic substitution of halogenoalkanes > worked example > data-title attribute
    "Mass of butan-1-ol": "",

    // Nucleophilic substitution of halogenoalkanes > worked example > p
    "The mole ratio is 1 : 1.": "",

    // Nucleophilic substitution of halogenoalkanes > worked example > p
    "(a) <span class=\"chem\">CH3CH2CH2CH2Br + OH- -&gt; CH3CH2CH2CH2OH + Br-</span>. (b) 2.22 g of butan-1-ol (3 significant figures, as in 4.11 g).": "",

    // Nucleophilic substitution of halogenoalkanes > try it > p
    "Calculate the maximum mass of ethanol that can be made from 5.45 g of bromoethane, <span class=\"chem\">CH3CH2Br</span>, with excess aqueous hydroxide ions.": "",

    // Nucleophilic substitution of halogenoalkanes > try it > li
    "<i>M</i>(<span class=\"chem\">C2H5Br</span>) = 108.97 <span class=\"unit\">g mol-1</span> and <i>M</i>(<span class=\"chem\">C2H6O</span>) = 46.08 <span class=\"unit\">g mol-1</span>.": "",

    // Nucleophilic substitution of halogenoalkanes > try it > li
    "Find the amount of bromoethane, then use the 1 : 1 ratio.": "",

    // Nucleophilic substitution of halogenoalkanes > not needed for IB > p
    "At SL, write the equations and describe the two electron-pair movements. The names SN1 and SN2, the transition state, the carbocation route for tertiary halogenoalkanes, inversion of configuration and the effect of the leaving group on rate are Additional HL. Elimination reactions of halogenoalkanes are not in the course.": "",

    // Nucleophilic substitution of halogenoalkanes > data-title attribute
    "Nucleophilic substitution: quick check": "",

    // Electrophilic addition to alkenes > data-toc attribute
    "Electrophilic addition": "",

    // Electrophilic addition to alkenes > h2
    "Electrophilic addition to alkenes": "",

    // Electrophilic addition to alkenes > p
    "A C=C double bond has two pairs of electrons between the same two carbon atoms. That makes it a region of <strong>high electron density</strong>. Electrophiles are attracted to it, so alkenes are open to electrophilic attack.": "",

    // Electrophilic addition to alkenes > p
    "In the reaction, the second bond of the C=C breaks and its electrons are used to form new bonds. A new atom or group adds to <strong>each</strong> carbon of the old double bond. Two molecules become one, so this is <dfn>electrophilic addition</dfn>. The product is saturated.": "",

    // Electrophilic addition to alkenes > table > caption
    "Addition reactions of ethene": "",

    // Electrophilic addition to alkenes > table > th
    // widget string (assets/js/widgets-r3-4.js)
    "Reagent": "",

    // Electrophilic addition to alkenes > table > th
    "Equation": "",

    // Electrophilic addition to alkenes > table > th
    // widget string (assets/js/widgets-r3-4.js)
    "Product": "",

    // Electrophilic addition to alkenes > table > th
    "Typical conditions": "",

    // Electrophilic addition to alkenes > table > th
    "hydrogen": "",

    // Electrophilic addition to alkenes > table > td
    "ethane (alkane)": "",

    // Electrophilic addition to alkenes > table > td
    "nickel catalyst, about 150 °C": "",

    // Electrophilic addition to alkenes > table > th
    "halogen": "",

    // Electrophilic addition to alkenes > table > td
    "1,2-dibromoethane (dihalogenoalkane)": "",

    // Electrophilic addition to alkenes > table > td
    // widget string (assets/js/widgets-r3-4.js)
    "room temperature": "",

    // Electrophilic addition to alkenes > table > th
    "hydrogen halide": "",

    // Electrophilic addition to alkenes > table > td
    "bromoethane (halogenoalkane)": "",

    // Electrophilic addition to alkenes > table > th
    "water (steam)": "",

    // Electrophilic addition to alkenes > table > td
    "ethanol (alcohol)": "",

    // Electrophilic addition to alkenes > table > td
    "steam, acid catalyst (for example phosphoric acid), high temperature and pressure": "",

    // Electrophilic addition to alkenes > p
    "The electrophile is the δ+ H of HBr, the H<sup>+</sup> of the acid catalyst in hydration, or a halogen molecule polarized by the electron-rich double bond. Addition of hydrogen also turns an alkene into an alkane, but H<sub>2</sub> is not an electrophile; it needs a metal catalyst. You met it in Reactivity 3.2.11 as hydrogenation, a reduction.": "",

    // Electrophilic addition to alkenes > common mistake > p
    "In addition, nothing is lost: the product contains every atom of both reactants. If your equation has a second product, such as HBr, you have written a substitution, not an addition.": "",

    // Electrophilic addition to alkenes > aria-label attribute
    "Side view of a bromine molecule approaching ethene. The two carbon atoms of the C=C bond lie in a horizontal plane. Above and below that plane are lobes of electron density, the pi bond. A bromine molecule approaches from above. The pi electrons repel the electrons in the bromine molecule, so the nearer Br atom becomes slightly positive and the farther Br atom slightly negative: an induced dipole. A curly arrow starts at the pi bond and ends at the nearer bromine atom.": "",

    // Electrophilic addition to alkenes > figure label
    "induced dipole": "",

    // Electrophilic addition to alkenes > figure label
    "plane of the C=C": "",

    // Electrophilic addition to alkenes > figcaption
    "Why alkenes attract electrophiles: the π electrons sit above and below the plane of the molecule. They induce a dipole in an approaching Br₂, and the δ+ Br is attacked.": "",

    // Electrophilic addition to alkenes > h3
    "The bromine water test": "",

    // Electrophilic addition to alkenes > p
    "Bromine water is orange (orange-brown). Shake it with an alkene and it turns <strong>colourless</strong>, because the bromine is used up as it adds across the C=C bond. An alkane gives no colour change (in the dark, there is no radical substitution). So bromine water tells unsaturated compounds from saturated ones.": "",

    // Electrophilic addition to alkenes > exam tip (shown in English + translation) > p
    "State both colours: \"orange to colourless\". \"The bromine water goes clear\" does not score: clear means see-through, and orange bromine water is already clear.": "",

    // Electrophilic addition to alkenes > not needed for IB > p
    "In bromine water some of the product also contains an OH group. You do not need to know this; the colour change is what is tested.": "",

    // Electrophilic addition to alkenes > aria-label attribute
    "Four test tubes in two pairs. Left pair: bromine water, which is orange, is shaken with an alkene and becomes colourless. Right pair: bromine water is shaken with an alkane and stays orange.": "",

    // Electrophilic addition to alkenes > figure label
    "shake": "",

    // Electrophilic addition to alkenes > figure label
    "Bromine water + alkene": "",

    // Electrophilic addition to alkenes > figure label
    "Bromine water + alkane": "",

    // Electrophilic addition to alkenes > figure label
    "orange": "",

    // Electrophilic addition to alkenes > figure label
    "colourless": "",

    // Electrophilic addition to alkenes > figure label
    "positive test": "",

    // Electrophilic addition to alkenes > figure label
    "no change": "",

    // Electrophilic addition to alkenes > figcaption
    "The bromine water test. Alkene: orange to colourless as bromine adds across C=C. Alkane: stays orange, because there is no reaction in the dark.": "",

    // Electrophilic addition to alkenes > h3
    "Unsymmetrical alkenes": "",

    // Electrophilic addition to alkenes > p
    "In propene, <span class=\"chem\">CH2=CHCH3</span>, the two carbons of the double bond are different. So when HBr adds, the H can go to either carbon. Two products are possible, 1-bromopropane and 2-bromopropane. With bromine there is only one product, because the same atom adds to both carbons.": "",

    // Electrophilic addition to alkenes > not needed for IB > p
    "Predicting which of the two products is the major one, and explaining why with carbocation stability, is Additional HL. The guide explains it with carbocations, not with a named rule.": "",

    // Electrophilic addition to alkenes > widget > data-title attribute
    "Alkene addition explorer": "",

    // Electrophilic addition to alkenes > widget > figcaption
    "Choose an alkene and a reagent. Predict the product first, then press Show the product. Try propene with HBr or water to see two possible products.": "",

    // Electrophilic addition to alkenes > aria-label attribute
    "A map of the addition reactions of ethene. Ethene reacts with hydrogen, using a nickel catalyst at about 150 degrees Celsius, to give ethane. With bromine at room temperature it gives 1,2-dibromoethane. With hydrogen bromide at room temperature it gives bromoethane. With steam and an acid catalyst at high temperature and pressure it gives ethanol.": "",

    // Electrophilic addition to alkenes > figure label
    // widget string (assets/js/widgets-r3-4.js)
    "ethene": "",

    // Electrophilic addition to alkenes > figure label
    // widget string (assets/js/widgets-r3-4.js)
    "ethane": "",

    // Electrophilic addition to alkenes > figure label
    // widget string (assets/js/widgets-r3-4.js)
    "1,2-dibromoethane": "",

    // Electrophilic addition to alkenes > figure label
    // widget string (assets/js/widgets-r3-4.js)
    "bromoethane": "",

    // Electrophilic addition to alkenes > figure label
    // widget string (assets/js/widgets-r3-4.js)
    "ethanol": "",

    // Electrophilic addition to alkenes > figcaption
    "Ethene and four reagents, with the product and conditions for each. In every case the product contains all the atoms of both reactants: nothing is lost.": "",

    // Electrophilic addition to alkenes > worked example > h3
    "Three reactions of but-2-ene": "",

    // Electrophilic addition to alkenes > worked example > p
    "Write equations, using condensed structural formulas, for the reactions of but-2-ene, <span class=\"chem\">CH3CH=CHCH3</span>, with (a) chlorine, (b) hydrogen bromide and (c) steam. Name each product.": "",

    // Electrophilic addition to alkenes > worked example > data-title attribute
    "Find the double bond": "",

    // Electrophilic addition to alkenes > worked example > p
    "The new atoms go onto carbons 2 and 3, the two carbons of the C=C.": "",

    // Electrophilic addition to alkenes > worked example > p
    "Carbons 2 and 3 each gain one new atom or group. Carbons 1 and 4 do not change.": "",

    // Electrophilic addition to alkenes > worked example > data-title attribute
    "(a) Chlorine": "",

    // Electrophilic addition to alkenes > worked example > p
    "One Cl atom goes to each carbon of the double bond.": "",

    // Electrophilic addition to alkenes > worked example > p
    "2,3-dichlorobutane.": "",

    // Electrophilic addition to alkenes > worked example > data-title attribute
    "(b) Hydrogen bromide": "",

    // Electrophilic addition to alkenes > worked example > p
    "H goes to one carbon and Br to the other. But-2-ene is symmetrical, so both ways give the same product.": "",

    // Electrophilic addition to alkenes > worked example > p
    "2-bromobutane.": "",

    // Electrophilic addition to alkenes > worked example > data-title attribute
    "(c) Steam": "",

    // Electrophilic addition to alkenes > worked example > p
    "H goes to one carbon and OH to the other.": "",

    // Electrophilic addition to alkenes > worked example > p
    "butan-2-ol, a secondary alcohol.": "",

    // Electrophilic addition to alkenes > worked example > p
    "(a) 2,3-dichlorobutane; (b) 2-bromobutane; (c) butan-2-ol. Each time, one product only, because but-2-ene is symmetrical.": "",

    // Electrophilic addition to alkenes > try it > p
    "1.40 g of ethene reacts completely with bromine. Calculate the mass of 1,2-dibromoethane formed.": "",

    // Electrophilic addition to alkenes > try it > li
    "<i>M</i>(<span class=\"chem\">C2H4</span>) = 28.06 <span class=\"unit\">g mol-1</span>; <i>M</i>(<span class=\"chem\">C2H4Br2</span>) = 187.86 <span class=\"unit\">g mol-1</span>.": "",

    // Electrophilic addition to alkenes > try it > li
    "One mole of ethene gives one mole of 1,2-dibromoethane.": "",

    // Electrophilic addition to alkenes > aria-label attribute
    "A two-route synthesis. Ethene reacts with hydrogen bromide by electrophilic addition to give bromoethane. Bromoethane reacts with hydroxide ions by nucleophilic substitution to give ethanol. A second route goes straight from ethene to ethanol by electrophilic addition of steam with an acid catalyst.": "",

    // Electrophilic addition to alkenes > figure label
    "addition": "",

    // Electrophilic addition to alkenes > figure label
    "substitution": "",

    // Electrophilic addition to alkenes > figure label
    "Route 2: one step (addition)": "",

    // Electrophilic addition to alkenes > figure label
    "Route 1: two steps (addition, then substitution)": "",

    // Electrophilic addition to alkenes > figcaption
    "Reactions chain into pathways. Ethene to ethanol takes two steps by way of bromoethane (addition, then substitution), or one step with steam. Naming the type of each step is a common exam task.": "",

    // Electrophilic addition to alkenes > data-title attribute
    "Electrophilic addition: quick check": "",

    // Linking it up > h2
    "Linking it up": "",

    // Linking it up > h3
    "How does bond polarity decide where a nucleophile or an electrophile attacks?": "",

    // Linking it up > p
    "Differences in electronegativity (Structure 2.2) make some bonds polar. A nucleophile is drawn to the δ+ end, such as the carbon of a C–Br bond. An electrophile is drawn to electron-rich places, such as the δ− end of a bond, a lone pair, or the two pairs of a C=C bond.": "",

    // Linking it up > h3
    "How are radical reactions and electron-pair reactions different?": "",

    // Linking it up > p
    "In Reactivity 3.3, bonds break homolytically and species with single unpaired electrons react, shown by fishhook arrows. Here, bonds break heterolytically, ions often form, and each new bond is made from a pair donated by one partner, shown by full curly arrows. An alkane reacts with chlorine only by radicals; an alkene reacts with bromine by electrophilic addition, even in the dark.": "",

    // Linking it up > h3
    "How can these reactions be used to make one compound from another?": "",

    // Linking it up > p
    "Each reaction changes one functional group into another (Structure 3.2). For example, ethene with HBr gives bromoethane, and bromoethane with aqueous hydroxide gives ethanol. Ethanol can then be oxidized (Reactivity 3.2). Chains of reactions like this are how chemists plan a synthesis.": "",

    // Linking it up > h3
    "Is the \"proton\" of an acid an electrophile?": "",

    // Linking it up > p
    "Yes. H<sup>+</sup> has no electrons, so it can only accept a pair. When a Brønsted–Lowry base accepts a proton (Reactivity 3.1), it donates a lone pair to the H<sup>+</sup>, so the base is acting as a nucleophile. The same electron-pair idea links both topics.": "",

    // Exam-style practice > h2
    "Exam-style practice": "",

    // Exam-style practice > p
    "Three sets, from first steps to stretch. You get feedback after each question, and questions you have not yet answered correctly come up first.": "",

    // Exam-style practice > data-title attribute
    "3.4 Foundation: one idea at a time": "",

    // Exam-style practice > data-title attribute
    "3.4 Exam standard": "",

    // Exam-style practice > data-title attribute
    "3.4 Challenge": "",

    // Where this topic continues > data-toc attribute
    "Next: Additional HL": "",

    // Where this topic continues > h2
    "Where this topic continues": "",

    // Where this topic continues > p
    "This is the end of the SL and HL core for Reactivity 3.4. SL students have now finished the topic.": "",

    // Where this topic continues > p
    "HL students continue on the Additional HL page. It covers Lewis acids and bases, coordination bonds and complex ions, the SN1 and SN2 mechanisms, how the leaving group affects the rate, the mechanisms of electrophilic addition, carbocation stability with unsymmetrical alkenes, and electrophilic substitution of benzene.": "",

    // Where this topic continues > p
    "<a class=\"btn btn--primary\" href=\"r3-4h.html\">Go to 3.4 Additional HL</a>": "",

    // widget string (assets/js/widgets-r3-4.js)
    "The oxygen has three lone pairs and a negative charge. It donates a lone pair to form a new bond.": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Water is neutral, but its oxygen has two lone pairs it can donate. Nucleophiles can be neutral.": "",

    // widget string (assets/js/widgets-r3-4.js)
    "The nitrogen has a lone pair it can donate. A neutral nucleophile.": "",

    // widget string (assets/js/widgets-r3-4.js)
    "The chloride ion has four lone pairs and a negative charge. It can donate a pair.": "",

    // widget string (assets/js/widgets-r3-4.js)
    "The cyanide ion has a lone pair on carbon and a negative charge. It donates a pair.": "",

    // widget string (assets/js/widgets-r3-4.js)
    "A hydrogen ion has no electrons at all. It accepts a pair of electrons to form a bond.": "",

    // widget string (assets/js/widgets-r3-4.js)
    "A positive ion that can accept a pair of electrons from a nucleophile.": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Br is more electronegative, so the H end of the bond is δ+. That H accepts a pair of electrons, for example from the C=C bond of an alkene.": "",

    // widget string (assets/js/widgets-r3-4.js)
    "The carbon bonded to Br is δ+. A nucleophile donates a pair to this carbon, so the halogenoalkane is the electrophile in nucleophilic substitution.": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Br–Br is non-polar on its own. Near the electron-rich C=C bond of an alkene it becomes polarized, and the δ+ Br atom accepts a pair. It acts as an electrophile.": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Methane has no lone pair to donate and no δ+ atom or empty space to accept a pair. It is neither.": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Hydrogen has no lone pair and a non-polar bond. It is neither a nucleophile nor an electrophile.": "",

    // widget string (assets/js/widgets-r3-4.js)
    "nucleophile": "",

    // widget string (assets/js/widgets-r3-4.js)
    "electrophile": "",

    // widget string (assets/js/widgets-r3-4.js)
    "neither": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Score": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Lone pair to donate?": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Can accept a pair?": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Next species": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Lewis formula of {f}": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Is this species a nucleophile, an electrophile, or neither?": "",

    // widget string (assets/js/widgets-r3-4.js)
    "{r} of {n}": "",

    // widget string (assets/js/widgets-r3-4.js)
    "yes": "",

    // widget string (assets/js/widgets-r3-4.js)
    "no": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Correct: {k}.": "",

    // widget string (assets/js/widgets-r3-4.js)
    "It does have lone pairs on Br, but that is not how it reacts. Look for a δ+ atom that can accept a pair from a partner.": "",

    // widget string (assets/js/widgets-r3-4.js)
    "A nucleophile must have a lone pair that it can donate to form a new bond. Look again at the drawing.": "",

    // widget string (assets/js/widgets-r3-4.js)
    "An electrophile accepts a pair of electrons: it is positive, δ+, or short of electrons. Is that true here?": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Look for a lone pair to donate, or a positive or δ+ atom that could accept a pair.": "",

    // widget string (assets/js/widgets-r3-4.js)
    "chloromethane": "",

    // widget string (assets/js/widgets-r3-4.js)
    "methanol": "",

    // widget string (assets/js/widgets-r3-4.js)
    "1-iodopropane": "",

    // widget string (assets/js/widgets-r3-4.js)
    "propan-1-ol": "",

    // widget string (assets/js/widgets-r3-4.js)
    "1-bromobutane": "",

    // widget string (assets/js/widgets-r3-4.js)
    "butan-1-ol": "",

    // widget string (assets/js/widgets-r3-4.js)
    "2-bromo-2-methylpropane": "",

    // widget string (assets/js/widgets-r3-4.js)
    "2-methylpropan-2-ol": "",

    // widget string (assets/js/widgets-r3-4.js)
    "hydroxide ion, OH⁻": "",

    // widget string (assets/js/widgets-r3-4.js)
    "warm aqueous sodium hydroxide (heat under reflux)": "",

    // widget string (assets/js/widgets-r3-4.js)
    "water, H₂O": "",

    // widget string (assets/js/widgets-r3-4.js)
    "warm water: much slower than with OH⁻, because water is neutral": "",

    // widget string (assets/js/widgets-r3-4.js)
    "ammonia, NH₃": "",

    // widget string (assets/js/widgets-r3-4.js)
    "excess ammonia, heated in a sealed tube": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Halogenoalkane": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Show the answer": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Leaving group": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Organic product": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Step 1 of 3.": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Which atom does the nucleophile donate its electron pair to?": "",

    // widget string (assets/js/widgets-r3-4.js)
    "the carbon bonded to the halogen (δ+)": "",

    // widget string (assets/js/widgets-r3-4.js)
    "the halogen atom (δ−)": "",

    // widget string (assets/js/widgets-r3-4.js)
    "a hydrogen atom": "",

    // widget string (assets/js/widgets-r3-4.js)
    "The halogen is δ−. It repels the electron pair of the nucleophile. Look for the δ+ atom.": "",

    // widget string (assets/js/widgets-r3-4.js)
    "The C–H bonds are almost non-polar. The nucleophile is attracted to the atom with a partial positive charge.": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Correct. The halogen is more electronegative than carbon, so the C–{x} bond is polar and the carbon is δ+.": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Step 2 of 3.": "",

    // widget string (assets/js/widgets-r3-4.js)
    "As the new bond forms, the C–{x} bond breaks. What leaves?": "",

    // widget string (assets/js/widgets-r3-4.js)
    "That would be homolytic fission. Here the bond breaks heterolytically: both electrons go one way.": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Both electrons of the C–{x} bond go to the more electronegative atom, so the halogen leaves with a negative charge.": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Correct. Heterolytic fission: the halogen takes both electrons of the C–{x} bond and leaves as a halide ion. It is the leaving group.": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Step 3 of 3.": "",

    // widget string (assets/js/widgets-r3-4.js)
    "What is the organic product?": "",

    // widget string (assets/js/widgets-r3-4.js)
    "The halogen is replaced by the nucleophile, not by a hydrogen atom.": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Look at which nucleophile was used. Its lone-pair atom ends up bonded to the carbon.": "",

    // widget string (assets/js/widgets-r3-4.js)
    "(with excess ammonia)": "",

    // widget string (assets/js/widgets-r3-4.js)
    "an amine": "",

    // widget string (assets/js/widgets-r3-4.js)
    "a tertiary alcohol": "",

    // widget string (assets/js/widgets-r3-4.js)
    "an alcohol (methanol)": "",

    // widget string (assets/js/widgets-r3-4.js)
    "a primary alcohol": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Equations": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Product: {p}, {c}. Conditions: {cond}.": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Correct. The nucleophile has replaced the halogen, giving {p}.": "",

    // widget string (assets/js/widgets-r3-4.js)
    "For a tertiary halogenoalkane the C–Br bond breaks first and the nucleophile bonds afterwards, in two separate steps. The equation is the same. The details are Additional HL (Reactivity 3.4, SN1).": "",

    // widget string (assets/js/widgets-r3-4.js)
    "The same two electron-pair movements happen: a lone pair on the {a} atom forms the new bond to carbon, and the C–{x} pair leaves with {x}. The product then loses H⁺.": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Curly arrows: one arrow from a lone pair on the oxygen of the hydroxide ion to the δ+ carbon atom; a second arrow from the C–{x} bond to the {x} atom.": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Arrow 1 starts at a lone pair on O and ends at the δ+ carbon: the new C–O bond. Arrow 2 starts at the C–{x} bond and ends at {x}: that pair leaves with the halogen.": "",

    // widget string (assets/js/widgets-r3-4.js)
    "propene": "",

    // widget string (assets/js/widgets-r3-4.js)
    "but-2-ene": "",

    // widget string (assets/js/widgets-r3-4.js)
    "1,2-dichloroethane": "",

    // widget string (assets/js/widgets-r3-4.js)
    "chloroethane": "",

    // widget string (assets/js/widgets-r3-4.js)
    "propane": "",

    // widget string (assets/js/widgets-r3-4.js)
    "1,2-dichloropropane": "",

    // widget string (assets/js/widgets-r3-4.js)
    "1,2-dibromopropane": "",

    // widget string (assets/js/widgets-r3-4.js)
    "2-chloropropane": "",

    // widget string (assets/js/widgets-r3-4.js)
    "1-chloropropane": "",

    // widget string (assets/js/widgets-r3-4.js)
    "2-bromopropane": "",

    // widget string (assets/js/widgets-r3-4.js)
    "1-bromopropane": "",

    // widget string (assets/js/widgets-r3-4.js)
    "propan-2-ol": "",

    // widget string (assets/js/widgets-r3-4.js)
    "butane": "",

    // widget string (assets/js/widgets-r3-4.js)
    "2,3-dichlorobutane": "",

    // widget string (assets/js/widgets-r3-4.js)
    "2,3-dibromobutane": "",

    // widget string (assets/js/widgets-r3-4.js)
    "2-chlorobutane": "",

    // widget string (assets/js/widgets-r3-4.js)
    "2-bromobutane": "",

    // widget string (assets/js/widgets-r3-4.js)
    "butan-2-ol": "",

    // widget string (assets/js/widgets-r3-4.js)
    "hydrogen, H₂": "",

    // widget string (assets/js/widgets-r3-4.js)
    "addition (hydrogenation), a reduction": "",

    // widget string (assets/js/widgets-r3-4.js)
    "nickel catalyst, heat (about 150 °C)": "",

    // widget string (assets/js/widgets-r3-4.js)
    "none: H₂ is not an electrophile; the metal catalyst is needed": "",

    // widget string (assets/js/widgets-r3-4.js)
    "alkane": "",

    // widget string (assets/js/widgets-r3-4.js)
    "chlorine, Cl₂": "",

    // widget string (assets/js/widgets-r3-4.js)
    "electrophilic addition": "",

    // widget string (assets/js/widgets-r3-4.js)
    "room temperature; no UV light needed": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Cl₂, polarized by the C=C bond (δ+ Cl)": "",

    // widget string (assets/js/widgets-r3-4.js)
    "dihalogenoalkane": "",

    // widget string (assets/js/widgets-r3-4.js)
    "bromine, Br₂": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Br₂, polarized by the C=C bond (δ+ Br)": "",

    // widget string (assets/js/widgets-r3-4.js)
    "hydrogen chloride, HCl": "",

    // widget string (assets/js/widgets-r3-4.js)
    "the δ+ H of H–Cl": "",

    // widget string (assets/js/widgets-r3-4.js)
    "halogenoalkane": "",

    // widget string (assets/js/widgets-r3-4.js)
    "hydrogen bromide, HBr": "",

    // widget string (assets/js/widgets-r3-4.js)
    "the δ+ H of H–Br": "",

    // widget string (assets/js/widgets-r3-4.js)
    "water (steam), H₂O": "",

    // widget string (assets/js/widgets-r3-4.js)
    "electrophilic addition (hydration)": "",

    // widget string (assets/js/widgets-r3-4.js)
    "steam with an acid catalyst (for example phosphoric acid), high temperature and pressure": "",

    // widget string (assets/js/widgets-r3-4.js)
    "H⁺ from the acid catalyst": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Alkene": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Show the product": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Type of reaction": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Conditions": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Alkene: {name}": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Full structural formula of {name}": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Possible product {k}: {name}": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Product: {name}": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Hide the product": "",

    // widget string (assets/js/widgets-r3-4.js)
    "or": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Predict the product first: which atoms add to each carbon of the C=C bond? Then press Show the product.": "",

    // widget string (assets/js/widgets-r3-4.js)
    "The double bond becomes a single bond and the two new atoms or groups add one to each carbon of the old C=C. The product is saturated (type: {cls}).": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Propene is unsymmetrical, so the H and the other group can add either way round, and two products are possible. Deciding which one is the major product is Additional HL (Reactivity 3.4).": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Bromine water test: orange bromine water turns colourless with an alkene, because the bromine is used up as it adds across the C=C bond. An alkane gives no change in the dark.": "",

    // widget string (assets/js/widgets-r3-4.js)
    "Hydrogenation is covered in Reactivity 3.2.11 as a reduction.": "",

  }
});
