/* r1-2 — ja translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'r1-2', {
  strings: {

    // page title (browser tab)
    "Reactivity 1.2 Energy cycles in reactions | IB Chem Lab": "",

    // Energy cycles in reactions > page header > p
    "Reactivity 1.2": "",

    // Energy cycles in reactions > page header > h1
    "Energy cycles in reactions": "",

    // Energy cycles in reactions > page header > span
    "How does application of the law of conservation of energy help us to predict energy changes during reactions?": "",

    // What you need to be able to do > h2
    "What you need to be able to do": "",

    // What you need to be able to do > p
    "Energy cannot be created or destroyed. This whole topic uses that one law to work out enthalpy changes you cannot measure directly. Bond enthalpies and Hess’s law with given equations are SL and HL core. Formation and combustion data and Born–Haber cycles are Additional HL. Tick each item when you can do it without notes.": "",

    // What you need to be able to do > checklist > span
    "Explain that bond breaking absorbs energy and bond forming releases energy, and use this to say why a reaction is exothermic or endothermic.": "",

    // What you need to be able to do > checklist > span
    "Calculate Δ<i>H</i> of a reaction from average bond enthalpies, counting every bond broken and formed.": "",

    // What you need to be able to do > checklist > span
    "Explain why bond enthalpy values are averages, and why a Δ<i>H</i> found from them can differ from a measured value.": "",

    // What you need to be able to do > checklist > span
    "State Hess’s law and link it to the conservation of energy.": "",

    // What you need to be able to do > checklist > span
    "Reverse, multiply and add given thermochemical equations to find an unknown Δ<i>H</i>.": "",

    // What you need to be able to do > checklist > Additional HL > span
    "Define the standard enthalpies of formation and combustion, and write their equations with state symbols.": "",

    // What you need to be able to do > checklist > Additional HL > span
    "Calculate Δ<i>H</i><sup>⦵</sup> of a reaction from enthalpies of formation.": "",

    // What you need to be able to do > checklist > Additional HL > span
    "Calculate Δ<i>H</i><sup>⦵</sup> of a reaction from enthalpies of combustion.": "",

    // What you need to be able to do > checklist > Additional HL > span
    "Name each step of a Born–Haber cycle and read its sign and value from a diagram.": "",

    // What you need to be able to do > checklist > Additional HL > span
    "Determine a lattice enthalpy, an enthalpy of formation or another missing value from a Born–Haber cycle for univalent and divalent ions.": "",

    // Bond breaking absorbs energy, bond forming releases it > data-toc attribute
    "Bond enthalpies": "",

    // Bond breaking absorbs energy, bond forming releases it > h2
    "Bond breaking absorbs energy, bond forming releases it": "",

    // Bond breaking absorbs energy, bond forming releases it > p
    "Two bonded atoms attract each other. To pull them apart you have to put energy in, so <strong>breaking a bond is always endothermic</strong>. When the bond forms again, the same energy comes out, so <strong>forming a bond is always exothermic</strong>.": "",

    // Bond breaking absorbs energy, bond forming releases it > p
    "A chemical reaction does both. The bonds in the reactants break, and the bonds in the products form. Whether the whole reaction is exothermic depends on which is bigger.": "",

    // Bond breaking absorbs energy, bond forming releases it > li
    "More energy released forming bonds than absorbed breaking them: <b>exothermic</b>, Δ<i>H</i> negative.": "",

    // Bond breaking absorbs energy, bond forming releases it > li
    "More energy absorbed breaking bonds than released forming them: <b>endothermic</b>, Δ<i>H</i> positive.": "",

    // Bond breaking absorbs energy, bond forming releases it > common mistake > p
    "“Burning fuel releases energy, so breaking the bonds in the fuel releases energy.” No. Breaking bonds always takes energy in. The energy from a fuel comes from forming the strong C=O and O–H bonds in the products.": "",

    // Bond breaking absorbs energy, bond forming releases it > h3
    "Average bond enthalpy": "",

    // Bond breaking absorbs energy, bond forming releases it > p
    "The <dfn data-def=\"The energy needed to break one mole of a given bond in gaseous molecules, averaged over a range of similar compounds.\">average bond enthalpy</dfn> is the energy needed to break one mole of a given bond in gaseous molecules, averaged over many compounds. A C–H bond in methane is not quite the same as a C–H bond in ethanol, so the table gives one average value for all of them.": "",

    // Bond breaking absorbs energy, bond forming releases it > data-def attribute
    "The energy needed to break one mole of a given bond in gaseous molecules, averaged over a range of similar compounds.": "",

    // Bond breaking absorbs energy, bond forming releases it > table > caption
    "Average bond enthalpies used on this page (kJ mol<sup>−1</sup>)": "",

    // Bond breaking absorbs energy, bond forming releases it > table > th
    "Bond": "",

    // Bond breaking absorbs energy, bond forming releases it > table > th
    // Born–Haber cycles > table > Additional HL > th
    "kJ mol<sup>−1</sup>": "",

    // Bond breaking absorbs energy, bond forming releases it > data booklet note > p
    "Average bond enthalpies are in the data booklet. Use the booklet values, not older tables (for example C–H 412 or O=O 496): the final answer must match the booklet. The booklet lists more bonds than the table above (Cl–Cl and N≡N among them). Where a question here needs one that is not in the table, it prints the value as given data.": "",

    // Bond breaking absorbs energy, bond forming releases it > equation > maths line
    "Δ<i>H</i> = Σ(bonds broken) − Σ(bonds formed)": "",

    // Bond breaking absorbs energy, bond forming releases it > equation > dd
    "enthalpy change of the reaction as written <span class=\"unit\">kJ mol-1</span>": "",

    // Bond breaking absorbs energy, bond forming releases it > equation > dt
    "Σ(bonds broken)": "",

    // Bond breaking absorbs energy, bond forming releases it > equation > dd
    "total of the bond enthalpies of all bonds in the reactants <span class=\"unit\">kJ mol-1</span>": "",

    // Bond breaking absorbs energy, bond forming releases it > equation > dt
    "Σ(bonds formed)": "",

    // Bond breaking absorbs energy, bond forming releases it > equation > dd
    "total of the bond enthalpies of all bonds in the products <span class=\"unit\">kJ mol-1</span>": "",

    // Bond breaking absorbs energy, bond forming releases it > p
    "This relationship is not one of the data booklet equations (the booklet gives the bond enthalpy values, not this rule), so learn it. It reads “energy in minus energy out”. Every species must be a gas for it to apply.": "",

    // Bond breaking absorbs energy, bond forming releases it > widget > data-title attribute
    "Bond-enthalpy calculator": "",

    // Bond breaking absorbs energy, bond forming releases it > widget > figcaption
    "Choose a reaction to see every bond broken and formed, and the energy-level diagram: up to separated atoms, then down to the products. Switch to “Only bonds that change” to see that bonds on both sides cancel.": "",

    // Bond breaking absorbs energy, bond forming releases it > worked example > h3
    "Combustion of propane from bond enthalpies": "",

    // Bond breaking absorbs energy, bond forming releases it > worked example > p
    "Use average bond enthalpies to calculate the enthalpy change for <span class=\"chem\">C3H8(g) + 5O2(g) -&gt; 3CO2(g) + 4H2O(g)</span>.": "",

    // Bond breaking absorbs energy, bond forming releases it > worked example > data-title attribute
    "Draw every structure": "",

    // Bond breaking absorbs energy, bond forming releases it > worked example > p
    "You cannot count bonds you cannot see. Propane is CH<sub>3</sub>–CH<sub>2</sub>–CH<sub>3</sub>.": "",

    // Bond breaking absorbs energy, bond forming releases it > worked example > data-title attribute
    "Total the bonds broken": "",

    // Bond breaking absorbs energy, bond forming releases it > worked example > p
    "Multiply by the coefficients: 5 molecules of O<sub>2</sub> means 5 O=O bonds.": "",

    // Bond breaking absorbs energy, bond forming releases it > worked example > maths line
    "broken = 2(346) + 8(414) + 5(498) = 692 + 3312 + 2490 = +6494 kJ mol<sup>−1</sup>": "",

    // Bond breaking absorbs energy, bond forming releases it > worked example > data-title attribute
    "Total the bonds formed": "",

    // Bond breaking absorbs energy, bond forming releases it > worked example > p
    "3CO<sub>2</sub> has 6 C=O bonds; 4H<sub>2</sub>O has 8 O–H bonds.": "",

    // Bond breaking absorbs energy, bond forming releases it > worked example > maths line
    "formed = 6(804) + 8(463) = 4824 + 3704 = 8528 kJ mol<sup>−1</sup>": "",

    // Bond breaking absorbs energy, bond forming releases it > worked example > data-title attribute
    "Subtract, and give the sign": "",

    // Bond breaking absorbs energy, bond forming releases it > worked example > p
    "Energy in minus energy out. The answer is negative, so the reaction is exothermic, as a combustion must be.": "",

    // Bond breaking absorbs energy, bond forming releases it > worked example > p
    "Δ<i>H</i> = −2034 kJ mol<sup>−1</sup>": "",

    // Bond breaking absorbs energy, bond forming releases it > aria-label attribute
    "Bar-by-bar energy diagram for the combustion of propane, drawn to scale. Bonds broken, two C–C, eight C–H and five O=O, lift the energy by 6494 kilojoules per mole to separated atoms. Bonds formed, six C=O and eight O–H, release 8528. The net change, delta H, is minus 2034.": "",

    // Bond breaking absorbs energy, bond forming releases it > figure label
    // Hess’s law with formation and combustion data > Additional HL > figure label
    // widget string (assets/js/widgets-r1-2.js)
    "reactants": "",

    // Bond breaking absorbs energy, bond forming releases it > figure label
    "separated atoms": "",

    // Bond breaking absorbs energy, bond forming releases it > figure label
    // Hess’s law with formation and combustion data > Additional HL > figure label
    // widget string (assets/js/widgets-r1-2.js)
    "products": "",

    // Bond breaking absorbs energy, bond forming releases it > figcaption
    "The worked example above, drawn to scale. Each bar is one kind of bond, as long as its total bond enthalpy: the three bars up are the energy you pay, the two bars down are the energy you get back. The second set is bigger, so Δ<i>H</i> is negative.": "",

    // Bond breaking absorbs energy, bond forming releases it > try it > p
    "Use average bond enthalpies to calculate Δ<i>H</i> for the combustion of gaseous ethanol: <span class=\"chem\">C2H5OH(g) + 3O2(g) -&gt; 2CO2(g) + 3H2O(g)</span>. Ethanol is CH<sub>3</sub>–CH<sub>2</sub>–O–H.": "",

    // Bond breaking absorbs energy, bond forming releases it > try it > li
    "Ethanol has 1 C–C, 5 C–H, 1 C–O and 1 O–H bond. Do not forget the three O=O.": "",

    // Bond breaking absorbs energy, bond forming releases it > try it > li
    "Broken = 346 + 5(414) + 358 + 463 + 3(498). Formed = 4(804) + 6(463).": "",

    // Bond breaking absorbs energy, bond forming releases it > try it > maths line
    "broken = 346 + 2070 + 358 + 463 + 1494 = 4731 kJ mol<sup>−1</sup>": "",

    // Bond breaking absorbs energy, bond forming releases it > try it > maths line
    "formed = 3216 + 2778 = 5994 kJ mol<sup>−1</sup>": "",

    // Bond breaking absorbs energy, bond forming releases it > h3
    "Why bond-enthalpy answers are only estimates": "",

    // Bond breaking absorbs energy, bond forming releases it > p
    "An accurate measured value for burning liquid ethanol to liquid water is about −1367 kJ mol<sup>−1</sup>, but bond enthalpies give −1263 kJ mol<sup>−1</sup>. There are two reasons, and you need both.": "",

    // Bond breaking absorbs energy, bond forming releases it > li
    "<b>They are averages.</b> The real strength of a bond depends a little on the rest of the molecule, so the average is never exactly right for one particular compound.": "",

    // Bond breaking absorbs energy, bond forming releases it > li
    "<b>They apply to gases.</b> Under standard conditions ethanol and water are liquids. When water vapour condenses, extra energy is released, and a bond-enthalpy calculation leaves it out.": "",

    // Bond breaking absorbs energy, bond forming releases it > exam tip (shown in English + translation) > p
    "Markschemes give one mark for each step: Σ(bonds broken), Σ(bonds formed), then Δ<i>H</i> with its sign. Show both totals, so a slip in one still lets the others score. When asked why the value differs from experiment, write “average values” and “bond enthalpies refer to the gaseous state”. “Heat loss” does not score: no experiment was done.": "",

    // Bond breaking absorbs energy, bond forming releases it > not needed for IB > p
    "You do not need to learn any bond enthalpy values; they are in the data booklet. You also do not need the difference between a bond dissociation enthalpy for one particular molecule and an average bond enthalpy, beyond knowing that the booklet values are averages.": "",

    // Bond breaking absorbs energy, bond forming releases it > data-title attribute
    "Bond enthalpies: quick check": "",

    // Hess’s law: the route does not matter > data-toc attribute
    // Hess’s law with formation and combustion data > Additional HL > figure label
    "Hess’s law": "",

    // Hess’s law: the route does not matter > h2
    "Hess’s law: the route does not matter": "",

    // Hess’s law: the route does not matter > p
    "<dfn data-def=\"The enthalpy change for a reaction is independent of the pathway between the initial and final states.\">Hess’s law</dfn>: the enthalpy change for a reaction is independent of the pathway between the initial and final states.": "",

    // Hess’s law: the route does not matter > data-def attribute
    "The enthalpy change for a reaction is independent of the pathway between the initial and final states.": "",

    // Hess’s law: the route does not matter > p
    "It has to be true. If one route from A to B gave out more energy than another, you could go from A to B by the first route and back by the second, and end up where you started with energy to spare. That would create energy, and energy is conserved.": "",

    // Hess’s law: the route does not matter > key idea > p
    "Hess’s law lets you find an enthalpy change that is hard or impossible to measure, from other enthalpy changes that you can measure. You build a cycle: two routes between the same start and finish must have the same total Δ<i>H</i>.": "",

    // Hess’s law: the route does not matter > aria-label attribute
    "Hess cycle. Carbon and oxygen at top left, carbon monoxide and half an oxygen at top right, carbon dioxide at the bottom. Direct arrow along the top: delta H wanted. Arrow from top left down to carbon dioxide: minus 394. Arrow from top right down to carbon dioxide: minus 283.": "",

    // Hess’s law: the route does not matter > figcaption
    "Two routes from carbon and oxygen to carbon dioxide. Direct: −394 kJ mol<sup>−1</sup>. Indirect: through carbon monoxide. So Δ<i>H</i> + (−283) = −394.": "",

    // Hess’s law: the route does not matter > h3
    "Three rules for combining equations": "",

    // Hess’s law: the route does not matter > p
    "A Δ<i>H</i> value belongs to its equation exactly as written. So when you change the equation, change Δ<i>H</i> in the same way.": "",

    // Hess’s law: the route does not matter > table > caption
    "What happens to Δ<i>H</i>": "",

    // Hess’s law: the route does not matter > table > th
    "You do this to the equation": "",

    // Hess’s law: the route does not matter > table > th
    "Do this to Δ<i>H</i>": "",

    // Hess’s law: the route does not matter > table > th
    "Reverse it (swap sides)": "",

    // Hess’s law: the route does not matter > table > td
    "Change the sign": "",

    // Hess’s law: the route does not matter > table > th
    "Multiply it by a number (for example 2 or ½)": "",

    // Hess’s law: the route does not matter > table > td
    "Multiply by the same number": "",

    // Hess’s law: the route does not matter > table > th
    "Add it to another equation": "",

    // Hess’s law: the route does not matter > table > td
    "Add the two Δ<i>H</i> values": "",

    // Hess’s law: the route does not matter > aria-label attribute
    "Three panels. Reverse: an arrow from A to B with delta H minus 100 becomes an arrow from B to A with plus 100. Multiply: doubling the amount doubles the arrow, from minus 100 to minus 200. Add: two steps of minus 100 and minus 50 add to a single arrow of minus 150.": "",

    // Hess’s law: the route does not matter > figure label
    // widget string (assets/js/widgets-r1-2.js)
    "Reverse": "",

    // Hess’s law: the route does not matter > figure label
    "change the sign": "",

    // Hess’s law: the route does not matter > figure label
    "Multiply": "",

    // Hess’s law: the route does not matter > figure label
    "scale ΔH the same way": "",

    // Hess’s law: the route does not matter > figure label
    "twice the amount": "",

    // Hess’s law: the route does not matter > figure label
    "Add": "",

    // Hess’s law: the route does not matter > figure label
    "add the ΔH values": "",

    // Hess’s law: the route does not matter > figure label
    "two steps = one route": "",

    // Hess’s law: the route does not matter > figcaption
    "The three rules as arrows. The length of an arrow is its Δ<i>H</i>: reverse it and it points the other way, double the amounts and it doubles, join two steps and the lengths add.": "",

    // Hess’s law: the route does not matter > p
    "The method: write the target equation; reverse any given equation that has a target substance on the wrong side; multiply so that the amounts match; add, cancel anything that appears on both sides, and check you have the target.": "",

    // Hess’s law: the route does not matter > worked example > h3
    "The enthalpy change for making carbon monoxide": "",

    // Hess’s law: the route does not matter > worked example > p
    "Carbon always burns partly to CO<sub>2</sub>, so Δ<i>H</i> for <span class=\"chem\">C(s) + ½O2(g) -&gt; CO(g)</span> cannot be measured directly. Find it from:": "",

    // Hess’s law: the route does not matter > worked example > p
    "<span class=\"chem\">C(s) + O2(g) -&gt; CO2(g)</span> &nbsp; Δ<i>H</i><sub>1</sub> = −394 kJ mol<sup>−1</sup>": "",

    // Hess’s law: the route does not matter > worked example > p
    "<span class=\"chem\">CO(g) + ½O2(g) -&gt; CO2(g)</span> &nbsp; Δ<i>H</i><sub>2</sub> = −283 kJ mol<sup>−1</sup>": "",

    // Hess’s law: the route does not matter > worked example > data-title attribute
    "Check which side each target substance is on": "",

    // Hess’s law: the route does not matter > worked example > p
    "C is a reactant in the target and in equation 1, so keep equation 1. CO is a product in the target but a reactant in equation 2, so reverse equation 2.": "",

    // Hess’s law: the route does not matter > worked example > maths line
    "reverse 2: CO<sub>2</sub>(g) → CO(g) + ½O<sub>2</sub>(g) &nbsp; Δ<i>H</i> = +283 kJ mol<sup>−1</sup>": "",

    // Hess’s law: the route does not matter > worked example > data-title attribute
    "Add and cancel": "",

    // Hess’s law: the route does not matter > worked example > p
    "CO<sub>2</sub> appears on both sides and cancels. O<sub>2</sub> on the left minus ½O<sub>2</sub> on the right leaves ½O<sub>2</sub> on the left.": "",

    // Hess’s law: the route does not matter > worked example > maths line
    "C(s) + ½O<sub>2</sub>(g) → CO(g) &nbsp; (the target)": "",

    // Hess’s law: the route does not matter > worked example > data-title attribute
    "Add the ΔH values": "",

    // Hess’s law: the route does not matter > worked example > p
    "The same operations apply to Δ<i>H</i>.": "",

    // Hess’s law: the route does not matter > worked example > p
    "Δ<i>H</i> = −111 kJ mol<sup>−1</sup>": "",

    // Hess’s law: the route does not matter > aria-label attribute
    "Energy-level diagram to scale. Carbon plus oxygen is at zero, carbon monoxide plus half an oxygen is at minus 111, and carbon dioxide is at minus 394. The direct route is minus 394. The indirect route is delta H, unknown, then minus 283. So delta H is minus 111.": "",

    // Hess’s law: the route does not matter > figure label
    "−394 = ΔH + (−283), so ΔH = −111 kJ mol⁻¹": "",

    // Hess’s law: the route does not matter > figcaption
    "The worked example as an energy ladder, drawn to scale. Both routes start and finish at the same levels, so the two routes drop by the same total.": "",

    // Hess’s law: the route does not matter > widget > data-title attribute
    "Hess’s law builder": "",

    // Hess’s law: the route does not matter > widget > figcaption
    "Pick a problem. For each given equation, choose whether to reverse it and what to multiply it by. The widget adds your equations, cancels what appears on both sides and tells you when the result is the target.": "",

    // Hess’s law: the route does not matter > try it > p
    "Use <span class=\"chem\">S(s) + O2(g) -&gt; SO2(g)</span>, Δ<i>H</i> = −297 kJ mol<sup>−1</sup>, and <span class=\"chem\">2SO2(g) + O2(g) -&gt; 2SO3(g)</span>, Δ<i>H</i> = −198 kJ mol<sup>−1</sup>, to find Δ<i>H</i> for <span class=\"chem\">S(s) + 3/2O2(g) -&gt; SO3(g)</span>.": "",

    // Hess’s law: the route does not matter > try it > li
    "The target makes one SO<sub>3</sub>, but the second equation makes two. What do you multiply it by?": "",

    // Hess’s law: the route does not matter > try it > li
    "Keep the first equation; halve the second. Δ<i>H</i> = −297 + ½(−198).": "",

    // Hess’s law: the route does not matter > try it > maths line
    "½ × second: SO<sub>2</sub>(g) + ½O<sub>2</sub>(g) → SO<sub>3</sub>(g) &nbsp; Δ<i>H</i> = −99 kJ mol<sup>−1</sup>": "",

    // Hess’s law: the route does not matter > h3
    "Hess’s law in the laboratory": "",

    // Hess’s law: the route does not matter > p
    "Some reactions cannot be done in a calorimeter. The reaction of anhydrous copper(II) sulfate with water to form the blue hydrated solid is an example: you cannot add exactly five water molecules to each formula unit. But you can dissolve each solid in water separately and measure both temperature changes (Reactivity 1.1). Both routes end in the same solution, so the difference between the two enthalpy changes is the one you want.": "",

    // Hess’s law: the route does not matter > common mistake > p
    "The two slips that cost the most marks: reversing an equation but keeping the sign of Δ<i>H</i>, and multiplying an equation by 2 but not its Δ<i>H</i>. Write the new Δ<i>H</i> next to every equation you change, before you add anything.": "",

    // Hess’s law: the route does not matter > exam tip (shown in English + translation) > p
    "Show each manipulated equation with its new Δ<i>H</i>. Markschemes usually give one mark for the correct manipulation (right signs and multiples) and one for the answer with its sign and unit.": "",

    // Hess’s law: the route does not matter > not needed for IB > p
    "At SL the Hess’s law skill is combining given equations, as here. Calculating Δ<i>H</i> from tables of enthalpies of formation or combustion with the booklet formulas is Additional HL.": "",

    // Hess’s law: the route does not matter > data-title attribute
    "Hess’s law: quick check": "",

    // Standard enthalpies of formation and combustion > Additional HL > data-toc attribute
    "Formation and combustion": "",

    // Standard enthalpies of formation and combustion > Additional HL > h2
    "Standard enthalpies of formation and combustion": "",

    // Standard enthalpies of formation and combustion > Additional HL > p
    "Instead of listing an enthalpy change for every possible reaction, chemists list two kinds of enthalpy change for each substance. Any other reaction can then be built from these with Hess’s law.": "",

    // Standard enthalpies of formation and combustion > Additional HL > p
    "“Standard” (the symbol <sup>⦵</sup>) means standard conditions, 100 kPa and 298 K, with every substance in its <dfn data-def=\"The pure form of a substance that is most stable at 100 kPa and 298 K, for example O2(g), C(s, graphite), H2O(l).\">standard state</dfn>: its most stable form under those conditions.": "",

    // Standard enthalpies of formation and combustion > Additional HL > data-def attribute
    "The pure form of a substance that is most stable at 100 kPa and 298 K, for example O2(g), C(s, graphite), H2O(l).": "",

    // Standard enthalpies of formation and combustion > Additional HL > h3
    "Formation": "",

    // Standard enthalpies of formation and combustion > Additional HL > p
    "The <dfn data-def=\"The enthalpy change when one mole of a compound is formed from its elements in their standard states under standard conditions.\">standard enthalpy of formation</dfn>, Δ<i>H</i><sub>f</sub><sup>⦵</sup>, is the enthalpy change when one mole of a compound is formed from its elements in their standard states under standard conditions.": "",

    // Standard enthalpies of formation and combustion > Additional HL > data-def attribute
    "The enthalpy change when one mole of a compound is formed from its elements in their standard states under standard conditions.": "",

    // Standard enthalpies of formation and combustion > equation > Additional HL > dd
    "carbon in its standard state, graphite": "",

    // Standard enthalpies of formation and combustion > equation > Additional HL > dd
    "diatomic gases, not atoms": "",

    // Standard enthalpies of formation and combustion > equation > Additional HL > dt
    "C<sub>2</sub>H<sub>5</sub>OH(l)": "",

    // Standard enthalpies of formation and combustion > equation > Additional HL > dd
    "exactly one mole of product, so fractions such as ½O<sub>2</sub> are fine": "",

    // Standard enthalpies of formation and combustion > key idea > Additional HL > p
    "The enthalpy of formation of an element in its standard state is zero: forming O<sub>2</sub>(g) from O<sub>2</sub>(g) is no change at all. This is why O<sub>2</sub> drops out of formation calculations. It is not zero for an element in another form, such as O<sub>3</sub>(g) or O(g).": "",

    // Standard enthalpies of formation and combustion > Additional HL > h3
    "Combustion": "",

    // Standard enthalpies of formation and combustion > Additional HL > p
    "The <dfn data-def=\"The enthalpy change when one mole of a substance is completely burned in oxygen under standard conditions.\">standard enthalpy of combustion</dfn>, Δ<i>H</i><sub>c</sub><sup>⦵</sup>, is the enthalpy change when one mole of a substance is completely burned in oxygen under standard conditions. It is always negative.": "",

    // Standard enthalpies of formation and combustion > Additional HL > data-def attribute
    "The enthalpy change when one mole of a substance is completely burned in oxygen under standard conditions.": "",

    // Standard enthalpies of formation and combustion > equation > Additional HL > dt
    "CH<sub>3</sub>OH(l)": "",

    // Standard enthalpies of formation and combustion > equation > Additional HL > dd
    "one mole of the substance burned": "",

    // Standard enthalpies of formation and combustion > equation > Additional HL > dt
    "CO<sub>2</sub>(g)": "",

    // Standard enthalpies of formation and combustion > equation > Additional HL > dd
    "complete combustion: carbon ends as CO<sub>2</sub>, not CO or C": "",

    // Standard enthalpies of formation and combustion > equation > Additional HL > dd
    "water is a liquid at 298 K": "",

    // Standard enthalpies of formation and combustion > Additional HL > p
    "Some equations do two jobs. <span class=\"chem\">H2(g) + ½O2(g) -&gt; H2O(l)</span> is both the combustion of hydrogen and the formation of water, so the two values are equal. The same is true for graphite and carbon dioxide.": "",

    // Standard enthalpies of formation and combustion > Additional HL > aria-label attribute
    "Energy-level diagram to scale for ethanol. The elements are at zero. Ethanol plus oxygen is 278 kilojoules per mole lower, the standard enthalpy of formation. Carbon dioxide plus water is at minus 1646. The step from ethanol down to the products is the enthalpy of combustion, minus 1368.": "",

    // Standard enthalpies of formation and combustion > Additional HL > figure label
    // Born–Haber cycles > Additional HL > figure label
    "ΔHf": "",

    // Standard enthalpies of formation and combustion > Additional HL > figure label
    "ΔHc": "",

    // Standard enthalpies of formation and combustion > Additional HL > figure label
    "2ΔHf(CO₂)": "",

    // Standard enthalpies of formation and combustion > Additional HL > figure label
    "+ 3ΔHf(H₂O)": "",

    // Standard enthalpies of formation and combustion > Additional HL > figcaption
    "Formation and combustion on one ladder, to scale. Δ<i>H</i><sub>f</sub> climbs from the elements to the compound; Δ<i>H</i><sub>c</sub> burns the compound to CO<sub>2</sub> and H<sub>2</sub>O. The data give −1368; tables list −1367.": "",

    // Standard enthalpies of formation and combustion > common mistake > Additional HL > p
    "Four ways to lose the mark for a formation or combustion equation: making 2 mol instead of 1; writing H<sub>2</sub>O(g) instead of H<sub>2</sub>O(l); starting from atoms such as O(g) instead of O<sub>2</sub>(g); and, for combustion, making CO instead of CO<sub>2</sub>.": "",

    // Standard enthalpies of formation and combustion > data booklet note > Additional HL > p
    "Tables of Δ<i>H</i><sub>f</sub><sup>⦵</sup> and Δ<i>H</i><sub>c</sub><sup>⦵</sup> values are in the data booklet, so you do not learn the numbers. On this page they are given with each question; your booklet may differ by a few kJ mol<sup>−1</sup>.": "",

    // Standard enthalpies of formation and combustion > Additional HL > data-title attribute
    "Formation and combustion: quick check": "",

    // Hess’s law with formation and combustion data > Additional HL > data-toc attribute
    "Hess’s law with data": "",

    // Hess’s law with formation and combustion data > Additional HL > h2
    "Hess’s law with formation and combustion data": "",

    // Hess’s law with formation and combustion data > Additional HL > p
    "Every reaction can go “through the elements”: break the reactants down into their elements, then build the products from them. Every reaction of compounds of C, H and O can also go “through the combustion products”: burn the reactants, and compare with burning the products. These two cycles give the two formulas in the data booklet.": "",

    // Hess’s law with formation and combustion data > equation > Additional HL > maths line
    "Δ<i>H</i><sup>⦵</sup> = ΣΔ<i>H</i><sub>f</sub><sup>⦵</sup>(products) − ΣΔ<i>H</i><sub>f</sub><sup>⦵</sup>(reactants)": "",

    // Hess’s law with formation and combustion data > equation > Additional HL > dt
    "ΣΔ<i>H</i><sub>f</sub><sup>⦵</sup>": "",

    // Hess’s law with formation and combustion data > equation > Additional HL > dd
    "sum of the enthalpies of formation, each multiplied by its coefficient <span class=\"unit\">kJ mol-1</span>": "",

    // Hess’s law with formation and combustion data > equation > Additional HL > maths line
    "Δ<i>H</i><sup>⦵</sup> = ΣΔ<i>H</i><sub>c</sub><sup>⦵</sup>(reactants) − ΣΔ<i>H</i><sub>c</sub><sup>⦵</sup>(products)": "",

    // Hess’s law with formation and combustion data > equation > Additional HL > dt
    "ΣΔ<i>H</i><sub>c</sub><sup>⦵</sup>": "",

    // Hess’s law with formation and combustion data > equation > Additional HL > dd
    "sum of the enthalpies of combustion, each multiplied by its coefficient <span class=\"unit\">kJ mol-1</span>": "",

    // Hess’s law with formation and combustion data > data booklet note > Additional HL > p
    "Both formulas are in the data booklet. The skill is to pick the one that matches the data you are given, and to multiply every value by its coefficient.": "",

    // Hess’s law with formation and combustion data > Additional HL > p
    "Why are they opposite ways round? In the formation cycle the arrows point <em>up</em> from the elements to both reactants and products. In the combustion cycle the arrows point <em>down</em> from both reactants and products to CO<sub>2</sub> and H<sub>2</sub>O. Going against an arrow changes its sign, so the order flips.": "",

    // Hess’s law with formation and combustion data > Additional HL > aria-label attribute
    "Decision map for choosing a method to find an enthalpy change. Average bond enthalpies lead to delta H equals bonds broken minus bonds formed. Other equations with delta H values lead to Hess law: reverse, multiply, add. A table of enthalpies of formation leads to products minus reactants. A table of enthalpies of combustion leads to reactants minus products. The last two are Additional HL, drawn with dashed boxes.": "",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "Which route?": "",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "You are given…": "",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "Use…": "",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "Average bond enthalpies": "",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "all species gaseous": "",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "ΔH = Σ(broken) − Σ(formed)": "",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "SL and HL": "",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "Equations with ΔH values": "",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "a cycle you can build": "",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "reverse, multiply, add": "",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "A table of ΔHf values": "",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "elements count as zero": "",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "Σ(products) − Σ(reactants)": "",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "Additional HL": "",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "A table of ΔHc values": "",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "CO₂ and H₂O count as zero": "",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "Σ(reactants) − Σ(products)": "",

    // Hess’s law with formation and combustion data > Additional HL > figcaption
    "Look at the data first; the data choose the method. Dashed boxes are Additional HL. If the question gives ionization energies and electron affinities for an ionic solid, the route is a Born–Haber cycle.": "",

    // Hess’s law with formation and combustion data > widget > Additional HL > data-title attribute
    "Formation or combustion: which way round?": "",

    // Hess’s law with formation and combustion data > widget > Additional HL > figcaption
    "Choose a reaction and the kind of data. The cycle shows which way the arrows point. Then try “Swapped order” to see the most common slip: the sign flips.": "",

    // Hess’s law with formation and combustion data > worked example > Additional HL > h3
    "From enthalpies of formation": "",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "Calculate Δ<i>H</i><sup>⦵</sup> for <span class=\"chem\">C2H5OH(l) + 3O2(g) -&gt; 2CO2(g) + 3H2O(l)</span>.": "",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "Given Δ<i>H</i><sub>f</sub><sup>⦵</sup> / kJ mol<sup>−1</sup>: C<sub>2</sub>H<sub>5</sub>OH(l) −278, CO<sub>2</sub>(g) −394, H<sub>2</sub>O(l) −286.": "",

    // Hess’s law with formation and combustion data > worked example > Additional HL > data-title attribute
    "Sum for the products": "",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "Multiply each value by its coefficient.": "",

    // Hess’s law with formation and combustion data > worked example > Additional HL > maths line
    "ΣΔ<i>H</i><sub>f</sub>(products) = 2(−394) + 3(−286) = −788 − 858 = −1646 kJ mol<sup>−1</sup>": "",

    // Hess’s law with formation and combustion data > worked example > Additional HL > data-title attribute
    "Sum for the reactants": "",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "O<sub>2</sub>(g) is an element in its standard state, so it counts as zero.": "",

    // Hess’s law with formation and combustion data > worked example > Additional HL > maths line
    "ΣΔ<i>H</i><sub>f</sub>(reactants) = −278 + 3(0) = −278 kJ mol<sup>−1</sup>": "",

    // Hess’s law with formation and combustion data > worked example > Additional HL > data-title attribute
    "Products minus reactants": "",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "Write the bracket round the negative number so the two minus signs are not lost.": "",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "Δ<i>H</i><sup>⦵</sup> = −1368 kJ mol<sup>−1</sup>. This is the enthalpy of combustion of ethanol; tables give −1367, the same within rounding.": "",

    // Hess’s law with formation and combustion data > Additional HL > aria-label attribute
    "Hess cycle for the formation-data worked example. Reactants ethanol and oxygen top left, products carbon dioxide and water top right, elements in their standard states at the bottom. Arrows up from the elements to the reactants, minus 278, and to the products, minus 1646. The top arrow, delta H, is minus 1646 minus minus 278, which is minus 1368.": "",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "elements in standard states": "",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "ΣΔHf = −278": "",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "ΣΔHf = −1646": "",

    // Hess’s law with formation and combustion data > Additional HL > figcaption
    "Formation data: both arrows start at the elements, so Δ<i>H</i> = Σ products − Σ reactants.": "",

    // Hess’s law with formation and combustion data > worked example > Additional HL > h3
    "From enthalpies of combustion": "",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "Carbon and hydrogen do not react cleanly to give methane, so its enthalpy of formation is found from combustion data. Calculate Δ<i>H</i><sub>f</sub><sup>⦵</sup> of CH<sub>4</sub>(g).": "",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "Given Δ<i>H</i><sub>c</sub><sup>⦵</sup> / kJ mol<sup>−1</sup>: C(s) −394, H<sub>2</sub>(g) −286, CH<sub>4</sub>(g) −891.": "",

    // Hess’s law with formation and combustion data > worked example > Additional HL > data-title attribute
    "Write the target equation": "",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "An enthalpy of formation: one mole of methane from its elements.": "",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "Both elements burn, so both have a value. Multiply by the coefficients.": "",

    // Hess’s law with formation and combustion data > worked example > Additional HL > maths line
    "ΣΔ<i>H</i><sub>c</sub>(reactants) = −394 + 2(−286) = −966 kJ mol<sup>−1</sup>": "",

    // Hess’s law with formation and combustion data > worked example > Additional HL > data-title attribute
    "Reactants minus products": "",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "With combustion data the order is reversed compared with formation data.": "",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "Δ<i>H</i><sub>f</sub><sup>⦵</sup>(CH<sub>4</sub>) = −75 kJ mol<sup>−1</sup>": "",

    // Hess’s law with formation and combustion data > Additional HL > aria-label attribute
    "Hess cycle for the combustion-data worked example. Reactants carbon and hydrogen top left, product methane top right, carbon dioxide and water at the bottom. Arrows down from the reactants, minus 966, and from methane, minus 891. The enthalpy of formation of methane is minus 966 minus minus 891, which is minus 75.": "",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "ΣΔHc = −966": "",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "ΣΔHc = −891": "",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "ΔHf = −966 − (−891)": "",

    // Hess’s law with formation and combustion data > Additional HL > figcaption
    "Combustion data: both arrows end at CO<sub>2</sub> and H<sub>2</sub>O, so Δ<i>H</i> = Σ reactants − Σ products.": "",

    // Hess’s law with formation and combustion data > try it > Additional HL > p
    "Calculate the standard enthalpy of combustion of propane, <span class=\"chem\">C3H8(g) + 5O2(g) -&gt; 3CO2(g) + 4H2O(l)</span>, from these given Δ<i>H</i><sub>f</sub><sup>⦵</sup> values in kJ mol<sup>−1</sup>: C<sub>3</sub>H<sub>8</sub>(g) −104, CO<sub>2</sub>(g) −394, H<sub>2</sub>O(l) −286.": "",

    // Hess’s law with formation and combustion data > try it > Additional HL > li
    "Formation data: products minus reactants. O<sub>2</sub> counts as zero.": "",

    // Hess’s law with formation and combustion data > try it > Additional HL > li
    "Products: 3(−394) + 4(−286). Reactants: −104.": "",

    // Hess’s law with formation and combustion data > try it > Additional HL > maths line
    "ΣΔ<i>H</i><sub>f</sub>(products) = −1182 − 1144 = −2326 kJ mol<sup>−1</sup>": "",

    // Hess’s law with formation and combustion data > try it > Additional HL > p
    "Tables of combustion data give −2219 kJ mol<sup>−1</sup>; the small difference is rounding in the data.": "",

    // Hess’s law with formation and combustion data > common mistake > Additional HL > p
    "The two commonest slips: using “products − reactants” with combustion data, which flips the sign; and giving O<sub>2</sub> a non-zero enthalpy of formation. O<sub>2</sub>, H<sub>2</sub>, N<sub>2</sub> and C(graphite) are elements in their standard states, so their Δ<i>H</i><sub>f</sub><sup>⦵</sup> is zero. In combustion data, CO<sub>2</sub> and H<sub>2</sub>O cannot burn further, so they count as zero too.": "",

    // Hess’s law with formation and combustion data > exam tip (shown in English + translation) > Additional HL > p
    "Write the formula you are using before you substitute. Markschemes usually say “Award [2] for correct final answer”, but if the answer is wrong, a correctly written sum with coefficients can still earn the first mark.": "",

    // Hess’s law with formation and combustion data > Additional HL > data-title attribute
    "Formation and combustion data: quick check": "",

    // Born–Haber cycles > Additional HL > data-toc attribute
    // Born–Haber cycles > Additional HL > h2
    "Born–Haber cycles": "",

    // Born–Haber cycles > Additional HL > p
    "The lattice enthalpy of an ionic compound cannot be measured directly: you cannot pull a crystal apart into separate gaseous ions in a calorimeter. A <dfn data-def=\"An energy cycle, an application of Hess’s law, that links the enthalpy of formation of an ionic compound to the steps that turn its elements into gaseous ions.\">Born–Haber cycle</dfn> is a Hess’s law cycle that finds it from values that can be measured.": "",

    // Born–Haber cycles > Additional HL > data-def attribute
    "An energy cycle, an application of Hess’s law, that links the enthalpy of formation of an ionic compound to the steps that turn its elements into gaseous ions.": "",

    // Born–Haber cycles > Additional HL > p
    "The idea: there are two routes from the elements to the solid ionic compound.": "",

    // Born–Haber cycles > Additional HL > li
    "<b>Direct:</b> the enthalpy of formation, Δ<i>H</i><sub>f</sub>.": "",

    // Born–Haber cycles > Additional HL > li
    "<b>Indirect:</b> turn the elements into gaseous atoms, turn the atoms into gaseous ions, then let the ions come together into the lattice.": "",

    // Born–Haber cycles > Additional HL > h3
    "The steps and their names": "",

    // Born–Haber cycles > table > Additional HL > caption
    "Steps in the Born–Haber cycle for sodium chloride": "",

    // Born–Haber cycles > table > Additional HL > th
    "Name": "",

    // Born–Haber cycles > table > Additional HL > th
    "Equation": "",

    // Born–Haber cycles > table > Additional HL > th
    "Enthalpy of atomization of Na (given)": "",

    // Born–Haber cycles > table > Additional HL > td
    "<span class=\"chem\">Na(s) -&gt; Na(g)</span>": "",

    // Born–Haber cycles > table > Additional HL > th
    "Enthalpy of atomization of Cl: ½ × Cl–Cl bond enthalpy (given 242)": "",

    // Born–Haber cycles > table > Additional HL > td
    "<span class=\"chem\">½Cl2(g) -&gt; Cl(g)</span>": "",

    // Born–Haber cycles > table > Additional HL > th
    "First ionization energy of Na": "",

    // Born–Haber cycles > table > Additional HL > td
    "<span class=\"chem\">Na(g) -&gt; Na+(g) + e-</span>": "",

    // Born–Haber cycles > table > Additional HL > th
    "First electron affinity of Cl": "",

    // Born–Haber cycles > table > Additional HL > td
    "<span class=\"chem\">Cl(g) + e- -&gt; Cl-(g)</span>": "",

    // Born–Haber cycles > table > Additional HL > th
    "Enthalpy of formation of NaCl (given)": "",

    // Born–Haber cycles > table > Additional HL > td
    "<span class=\"chem\">Na(s) + ½Cl2(g) -&gt; NaCl(s)</span>": "",

    // Born–Haber cycles > table > Additional HL > th
    "Lattice enthalpy of NaCl (data booklet)": "",

    // Born–Haber cycles > table > Additional HL > td
    "<span class=\"chem\">NaCl(s) -&gt; Na+(g) + Cl-(g)</span>": "",

    // Born–Haber cycles > Additional HL > p
    "The <dfn data-def=\"The enthalpy change when one mole of gaseous atoms is formed from an element in its standard state.\">enthalpy of atomization</dfn> makes one mole of gaseous atoms from an element in its standard state. For a metal it is the same as sublimation. For a diatomic gas such as Cl<sub>2</sub> or O<sub>2</sub> it is half the bond enthalpy, because one mole of bonds gives two moles of atoms.": "",

    // Born–Haber cycles > Additional HL > data-def attribute
    "The enthalpy change when one mole of gaseous atoms is formed from an element in its standard state.": "",

    // Born–Haber cycles > Additional HL > p
    "The <dfn data-def=\"The enthalpy change when one mole of a solid ionic compound is separated into its gaseous ions. Always positive in the IB data booklet.\">lattice enthalpy</dfn>, Δ<i>H</i><sub>latt</sub>, is the enthalpy change when one mole of a solid ionic compound is separated into its gaseous ions. It is always endothermic, because the ions attract each other.": "",

    // Born–Haber cycles > Additional HL > data-def attribute
    "The enthalpy change when one mole of a solid ionic compound is separated into its gaseous ions. Always positive in the IB data booklet.": "",

    // Born–Haber cycles > data booklet note > Additional HL > p
    "First ionization energies and electron affinities (including the second electron affinity of oxygen, +753 kJ mol<sup>−1</sup>) are in the data booklet, and so are lattice enthalpies, listed as positive values: NaCl 790, MgO 3791 kJ mol<sup>−1</sup>. Other values, such as atomization enthalpies of metals and second ionization energies, are given in the question.": "",

    // Born–Haber cycles > common mistake > Additional HL > p
    "Some textbooks define lattice enthalpy the other way round, as ions forming the lattice (−790 kJ mol<sup>−1</sup>). The IB booklet uses the separation of the lattice, so it is positive. Mixing the two conventions flips the sign in your cycle algebra.": "",

    // Born–Haber cycles > Additional HL > h3
    "Reading the cycle": "",

    // Born–Haber cycles > Additional HL > p
    "Going round the cycle and back to the start, the total enthalpy change is zero. That gives one equation to solve for whichever value is missing:": "",

    // Born–Haber cycles > equation > Additional HL > maths line
    "Δ<i>H</i><sub>f</sub> = Δ<i>H</i><sub>at</sub>(metal) + IE + Δ<i>H</i><sub>at</sub>(non-metal) + EA − Δ<i>H</i><sub>latt</sub>": "",

    // Born–Haber cycles > equation > Additional HL > dt
    "Δ<i>H</i><sub>f</sub>": "",

    // Born–Haber cycles > equation > Additional HL > dd
    "enthalpy of formation of the solid compound <span class=\"unit\">kJ mol-1</span>": "",

    // Born–Haber cycles > equation > Additional HL > dt
    "Δ<i>H</i><sub>at</sub>": "",

    // Born–Haber cycles > equation > Additional HL > dd
    "enthalpies of atomization, multiplied by the number of atoms in the formula <span class=\"unit\">kJ mol-1</span>": "",

    // Born–Haber cycles > equation > Additional HL > dt
    "IE": "",

    // Born–Haber cycles > equation > Additional HL > dd
    "ionization energies of the metal (first, and second for a 2+ ion) <span class=\"unit\">kJ mol-1</span>": "",

    // Born–Haber cycles > equation > Additional HL > dt
    "EA": "",

    // Born–Haber cycles > equation > Additional HL > dd
    "electron affinities of the non-metal (first, and second for a 2− ion) <span class=\"unit\">kJ mol-1</span>": "",

    // Born–Haber cycles > equation > Additional HL > dt
    "Δ<i>H</i><sub>latt</sub>": "",

    // Born–Haber cycles > equation > Additional HL > dd
    "lattice enthalpy, positive <span class=\"unit\">kJ mol-1</span>": "",

    // Born–Haber cycles > Additional HL > p
    "The lattice enthalpy is subtracted because its arrow points up from the solid to the ions, against the direction of travel from elements to compound.": "",

    // Born–Haber cycles > widget > Additional HL > data-title attribute
    "Born–Haber cycle explorer": "",

    // Born–Haber cycles > widget > Additional HL > figcaption
    "Build a cycle one step at a time, or switch to “Find the unknown”: one value is hidden and you work it out from the rest. Compare NaCl with MgCl<sub>2</sub> and MgO to see the extra steps for 2+ and 2− ions.": "",

    // Born–Haber cycles > worked example > Additional HL > h3
    "Lattice enthalpy of sodium chloride": "",

    // Born–Haber cycles > worked example > Additional HL > p
    "Use the values in the table above, without the booklet lattice enthalpy, to determine the lattice enthalpy of NaCl.": "",

    // Born–Haber cycles > worked example > Additional HL > data-title attribute
    "Add the steps from elements to gaseous ions": "",

    // Born–Haber cycles > worked example > Additional HL > p
    "Up arrows are positive, down arrows negative.": "",

    // Born–Haber cycles > worked example > Additional HL > data-title attribute
    "Use the cycle equation": "",

    // Born–Haber cycles > worked example > Additional HL > p
    "The two routes from the elements to NaCl(s) must have the same total.": "",

    // Born–Haber cycles > worked example > Additional HL > data-title attribute
    "Solve, and check the sign": "",

    // Born–Haber cycles > worked example > Additional HL > p
    "A lattice enthalpy in the booklet convention must be positive.": "",

    // Born–Haber cycles > worked example > Additional HL > p
    "Δ<i>H</i><sub>latt</sub>(NaCl) = +786 kJ mol<sup>−1</sup>. The booklet gives +790: the values in a cycle come from different measurements, so they rarely close exactly.": "",

    // Born–Haber cycles > Additional HL > aria-label attribute
    "Waterfall energy diagram for sodium chloride, drawn to scale. From the elements at zero: atomize sodium plus 107, atomize chlorine plus 121, first ionization energy of sodium plus 496, first electron affinity of chlorine minus 349, then the gaseous ions fall by 786 into the solid lattice. The total from the elements to NaCl solid is the enthalpy of formation, minus 411.": "",

    // Born–Haber cycles > Additional HL > figure label
    "atomize": "",

    // Born–Haber cycles > Additional HL > figure label
    "first IE": "",

    // Born–Haber cycles > Additional HL > figure label
    "first EA": "",

    // Born–Haber cycles > Additional HL > figure label
    "ions →": "",

    // Born–Haber cycles > Additional HL > figure label
    "lattice": "",

    // Born–Haber cycles > Additional HL > figure label
    "elements: 0": "",

    // Born–Haber cycles > Additional HL > figcaption
    "The sodium chloride cycle drawn to scale. Bars up cost energy, bars down release it. The fifth bar is the reverse of lattice enthalpy: the cycle gives +786 kJ mol<sup>−1</sup> for the separation (booklet value +790, for comparison only).": "",

    // Born–Haber cycles > Additional HL > h3
    "Divalent ions: count every step": "",

    // Born–Haber cycles > Additional HL > p
    "For a 2+ metal ion the cycle needs the first <em>and</em> second ionization energies. For an oxide ion it needs the first electron affinity of oxygen, which is negative, and the second, which is <b>positive</b>: the second electron is pushed onto a negative ion and repelled. For a formula such as MgCl<sub>2</sub>, everything about chlorine happens twice.": "",

    // Born–Haber cycles > worked example > Additional HL > h3
    "Lattice enthalpy of magnesium oxide": "",

    // Born–Haber cycles > worked example > Additional HL > p
    "Values in kJ mol<sup>−1</sup>: atomization of Mg +148 (given); ½ × O=O bond enthalpy +249; first and second ionization energies of Mg +738 and +1451 (second given); first and second electron affinities of O −141 and +753; Δ<i>H</i><sub>f</sub>(MgO) −602 (given). Determine the lattice enthalpy of MgO.": "",

    // Born–Haber cycles > worked example > Additional HL > data-title attribute
    "Make the gaseous atoms": "",

    // Born–Haber cycles > worked example > Additional HL > p
    "One Mg atom and one O atom: half a mole of O<sub>2</sub> bonds.": "",

    // Born–Haber cycles > worked example > Additional HL > data-title attribute
    "Make the gaseous ions": "",

    // Born–Haber cycles > worked example > Additional HL > p
    "Mg<sup>2+</sup> needs two ionization energies; O<sup>2−</sup> needs two electron affinities.": "",

    // Born–Haber cycles > worked example > Additional HL > maths line
    "total to Mg<sup>2+</sup>(g) + O<sup>2−</sup>(g) = 397 + 2801 = +3198 kJ mol<sup>−1</sup>": "",

    // Born–Haber cycles > worked example > Additional HL > data-title attribute
    "Close the cycle": "",

    // Born–Haber cycles > worked example > Additional HL > p
    "Δ<i>H</i><sub>f</sub> = (sum of steps) − Δ<i>H</i><sub>latt</sub>.": "",

    // Born–Haber cycles > worked example > Additional HL > p
    "Δ<i>H</i><sub>latt</sub>(MgO) = +3800 kJ mol<sup>−1</sup> (booklet: +3791), almost five times that of NaCl.": "",

    // Born–Haber cycles > try it > Additional HL > p
    "Determine the lattice enthalpy of calcium chloride, CaCl<sub>2</sub>. Values in kJ mol<sup>−1</sup>: atomization of Ca +178 (given); Cl–Cl bond enthalpy 242 (given); first and second ionization energies of Ca +590 and +1145 (second given); first electron affinity of Cl −349; Δ<i>H</i><sub>f</sub>(CaCl<sub>2</sub>) −796 (given).": "",

    // Born–Haber cycles > try it > Additional HL > li
    "Two chloride ions: atomize two Cl atoms (2 × ½ × 242) and add two electron affinities (2 × −349).": "",

    // Born–Haber cycles > try it > Additional HL > li
    "Sum of steps = 178 + 242 + 590 + 1145 − 698. Then Δ<i>H</i><sub>latt</sub> = sum − Δ<i>H</i><sub>f</sub>.": "",

    // Born–Haber cycles > try it > Additional HL > maths line
    "sum = 178 + 2(121) + 590 + 1145 + 2(−349) = +1457 kJ mol<sup>−1</sup>": "",

    // Born–Haber cycles > try it > Additional HL > p
    "The booklet lists +2271 kJ mol<sup>−1</sup>; the difference comes from combining data from different sources.": "",

    // Born–Haber cycles > Additional HL > h3
    "What the numbers tell you": "",

    // Born–Haber cycles > Additional HL > p
    "Lattice enthalpy measures the strength of the ionic bonding (Structure 2.1). It is larger when the ions have <b>higher charges</b> and <b>smaller ionic radii</b>, because the ions attract each other more strongly. Compare KCl 720, NaCl 790 and NaF 930 with CaO 3401 and MgO 3791 kJ mol<sup>−1</sup>. The cycle also shows why MgO exists at all: making Mg<sup>2+</sup> and O<sup>2−</sup> costs over 3000 kJ mol<sup>−1</sup>, but the huge lattice enthalpy more than repays it.": "",

    // Born–Haber cycles > Additional HL > aria-label attribute
    "Horizontal bar chart of booklet lattice enthalpies: potassium chloride 720, sodium chloride 790, sodium fluoride 930, calcium oxide 3401 and magnesium oxide 3791 kilojoules per mole. The two oxides, with 2 plus and 2 minus ions, have bars about four times longer than the three 1 plus 1 minus halides.": "",

    // Born–Haber cycles > Additional HL > figure label
    "Lattice enthalpy / kJ mol⁻¹": "",

    // Born–Haber cycles > Additional HL > figure label
    "ion charges shown beside each formula": "",

    // Born–Haber cycles > Additional HL > figcaption
    "Lattice enthalpy (data booklet values) against the ions in the compound. Doubling both charges gives about four times the lattice enthalpy; among the 1+, 1− compounds, smaller ions give larger values.": "",

    // Born–Haber cycles > common mistake > Additional HL > p
    "The Born–Haber slips markschemes see most: one atomization and one electron affinity of chlorine for MgCl<sub>2</sub> instead of two; the first ionization energy only for Mg<sup>2+</sup>; the whole Cl–Cl bond enthalpy instead of half for one Cl atom; a negative second electron affinity for oxygen; and calling a step “ionization energy” when it is an atomization or an electron affinity.": "",

    // Born–Haber cycles > exam tip (shown in English + translation) > Additional HL > p
    "Name steps exactly: “enthalpy of atomization”, “first ionization energy”, “first electron affinity”, “lattice enthalpy”, “enthalpy of formation”. When comparing lattice enthalpies, say <em>ionic</em> radius and ionic charge; markschemes have refused “atomic radius” and plain “size”.": "",

    // Born–Haber cycles > not needed for IB > Additional HL > p
    "You will not be asked to construct a complete Born–Haber cycle from nothing: you interpret one and determine values from it. Only univalent and divalent ions are included, so no Al<sup>3+</sup> or N<sup>3−</sup>. Enthalpies of solution and hydration cycles, and calculated (theoretical) lattice enthalpies such as Born–Landé, are not in the course.": "",

    // Born–Haber cycles > Additional HL > data-title attribute
    "Born–Haber cycles: quick check": "",

    // Where this topic stops > data-toc attribute
    "What is not in 1.2": "",

    // Where this topic stops > h2
    "Where this topic stops": "",

    // Where this topic stops > p
    "Energy cycles attract a lot of extra material. This table shows what is in Reactivity 1.2, what is elsewhere, and what you can leave alone.": "",

    // Where this topic stops > table > caption
    "In, elsewhere, or not needed": "",

    // Where this topic stops > table > th
    "Idea": "",

    // Where this topic stops > table > th
    // widget string (assets/js/widgets-r1-2.js)
    "Status": "",

    // Where this topic stops > table > th
    "Δ<i>H</i> from average bond enthalpies; why they are averages": "",

    // Where this topic stops > table > td
    "SL and HL (1.2.1)": "",

    // Where this topic stops > table > th
    "Hess’s law with given equations": "",

    // Where this topic stops > table > td
    "SL and HL (1.2.2)": "",

    // Where this topic stops > table > th
    "Δ<i>H</i><sub>f</sub><sup>⦵</sup> and Δ<i>H</i><sub>c</sub><sup>⦵</sup>: definitions, equations, calculations with the booklet formulas": "",

    // Where this topic stops > table > td
    "Additional HL (1.2.3, 1.2.4)": "",

    // Where this topic stops > table > th
    "Born–Haber cycles for univalent and divalent ions": "",

    // Where this topic stops > table > td
    "Additional HL (1.2.5)": "",

    // Where this topic stops > table > th
    "Measuring Δ<i>H</i> by calorimetry, <i>Q</i> = <i>mc</i>Δ<i>T</i>": "",

    // Where this topic stops > table > td
    "Reactivity 1.1": "",

    // Where this topic stops > table > th
    "Lattice enthalpy as a measure of ionic bond strength (charge and radius)": "",

    // Where this topic stops > table > td
    "Structure 2.1": "",

    // Where this topic stops > table > th
    "Entropy and Gibbs energy": "",

    // Where this topic stops > table > td
    "Reactivity 1.4 (Additional HL)": "",

    // Where this topic stops > table > th
    "Constructing a whole Born–Haber cycle unaided; ions with charge 3+ or 3−": "",

    // Where this topic stops > table > td
    "Not assessed": "",

    // Where this topic stops > table > th
    "Enthalpy of solution and hydration cycles; Born–Landé or Kapustinskii lattice energies": "",

    // Where this topic stops > table > td
    "Not in the IB guide": "",

    // Where this topic stops > table > th
    "Memorizing bond enthalpies, Δ<i>H</i><sub>f</sub>, Δ<i>H</i><sub>c</sub> or lattice enthalpy values": "",

    // Where this topic stops > table > td
    "Not needed: they are in the data booklet": "",

    // Linking it up > data-toc attribute
    // Linking it up > h2
    "Linking it up": "",

    // Linking it up > p
    "The guide asks questions that connect this topic to others. Here are short answers.": "",

    // Linking it up > h3
    "How would you expect bond enthalpy data to relate to bond length and polarity?": "",

    // Linking it up > p
    "Shorter bonds are usually stronger: the shared electrons are closer to both nuclei. That is why C≡C is stronger than C=C, which is stronger than C–C (Structure 2.2). A polar bond often has some extra strength from the attraction between the partial charges, so the very polar H–F bond is much stronger than the non-polar F–F bond.": "",

    // Linking it up > h3
    "How does the strength of a carbon–halogen bond affect the rate of nucleophilic substitution?": "",

    // Linking it up > p
    "To substitute a halogenoalkane, the C–halogen bond must break. The C–I bond is the weakest and C–F the strongest, so iodoalkanes react fastest and fluoroalkanes hardly react at all. Bond enthalpy, not bond polarity, decides the order here. You will meet this in Reactivity 3.4.": "",

    // Linking it up > h3
    "Why do CFCs in the atmosphere release chlorine radicals but not fluorine radicals?": "",

    // Linking it up > p
    "Ultraviolet light high in the atmosphere has enough energy to break the weaker C–Cl bond but not the much stronger C–F bond. So the chlorine atoms come off as radicals and destroy ozone (Reactivity 3.3).": "",

    // Linking it up > Additional HL > h3
    "What factors influence the strength of lattice enthalpy in an ionic compound?": "",

    // Linking it up > Additional HL > p
    "The charges on the ions and their ionic radii. Higher charges and smaller ions give a stronger electrostatic attraction, so a larger lattice enthalpy. Charge has the bigger effect: MgO (2+, 2−) has nearly five times the lattice enthalpy of NaCl (1+, 1−). This links the Born–Haber values here to melting points in Structure 2.1.": "",

    // Exam-style practice > data-toc attribute
    // Exam-style practice > h2
    "Exam-style practice": "",

    // Exam-style practice > p
    "Work through the three levels in order. Write your working on paper with every sign, then type the answer. Each set draws questions you have not yet answered correctly first. In “SL core only” mode the Additional HL questions are left out.": "",

    // Exam-style practice > h3
    "Foundation: one idea at a time": "",

    // Exam-style practice > data-title attribute
    "1.2 foundation": "",

    // Exam-style practice > h3
    "Exam standard": "",

    // Exam-style practice > data-title attribute
    "1.2 exam standard": "",

    // Exam-style practice > h3
    "Challenge: level 7 stretch": "",

    // Exam-style practice > data-title attribute
    "1.2 challenge": "",

    // Exam-style practice > Additional HL > data-title attribute
    "1.2 Additional HL only: formation, combustion and Born–Haber": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Combustion of methane": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Hydrogenation of ethene": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Hydrogen and chlorine": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Combustion of hydrogen": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Combustion of ethanol (gas)": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Hydration of ethene": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Hydrazine burning in oxygen": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Reaction": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Bonds to count": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Every bond": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Only bonds that change": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Energy-level diagram: reactants, an upward arrow for the energy absorbed to break bonds, a higher level of separated atoms, a downward arrow for the energy released when new bonds form, and the products; a third arrow shows ΔH from reactants to products": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Bonds broken (absorbed)": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Bonds formed (released)": "",

    // widget string (assets/js/widgets-r1-2.js)
    "So": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Bonds": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Working": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Total": "",

    // widget string (assets/js/widgets-r1-2.js)
    "enthalpy": "",

    // widget string (assets/js/widgets-r1-2.js)
    "gaseous atoms": "",

    // widget string (assets/js/widgets-r1-2.js)
    "after breaking only these bonds": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Bonds broken: energy absorbed (+)": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Bonds formed: energy released (−)": "",

    // widget string (assets/js/widgets-r1-2.js)
    "More energy is released forming bonds than is absorbed breaking them: exothermic.": "",

    // widget string (assets/js/widgets-r1-2.js)
    "More energy is absorbed breaking bonds than is released forming them: endothermic.": "",

    // widget string (assets/js/widgets-r1-2.js)
    "* Value given here, not one of the booklet values quoted on this page.": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Bonds that appear on both sides cancel. The answer is the same as counting every bond, with less arithmetic.": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Every species is a gas, so these average bond enthalpies apply. ΔH = Σ(bonds broken) − Σ(bonds formed).": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Enthalpy of formation of carbon monoxide": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Sulfur to sulfur trioxide": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Nitrogen to nitrogen dioxide": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Methane from its elements": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Problem": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Reset": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Show a solution": "",

    // widget string (assets/js/widgets-r1-2.js)
    "ΔH of your combination": "",

    // widget string (assets/js/widgets-r1-2.js)
    "(nothing: everything cancels)": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Target equation": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Equation {n} as given": "",

    // widget string (assets/js/widgets-r1-2.js)
    "0 (do not use)": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Multiply by": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Used as": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Add the equations you used and cancel what appears on both sides": "",

    // widget string (assets/js/widgets-r1-2.js)
    "(no equations used)": "",

    // widget string (assets/js/widgets-r1-2.js)
    "This is the target equation, so by Hess’s law ΔH = {h} kJ mol<sup>−1</sup>.": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Choose how to use each given equation.": "",

    // widget string (assets/js/widgets-r1-2.js)
    "{c} on the left": "",

    // widget string (assets/js/widgets-r1-2.js)
    "{c} on the right": "",

    // widget string (assets/js/widgets-r1-2.js)
    "none": "",

    // widget string (assets/js/widgets-r1-2.js)
    "{sp}: you have {have}, the target has {want}.": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Not the target yet.": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Matches the target equation.": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Does not match the target yet.": "",

    // widget string (assets/js/widgets-r1-2.js)
    "No equations used.": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Formation of methane": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Formation of propane": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Combustion of methanol": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Combustion of ethanol": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Data you are given": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Enthalpies of formation, ΔHf": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Enthalpies of combustion, ΔHc": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Formula": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Booklet order": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Swapped order (a common slip)": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Hess cycle. Top left: reactants. Top right: products. A horizontal arrow between them is the ΔH wanted. With formation data, arrows go up from the elements at the bottom to the reactants and to the products. With combustion data, arrows go down from the reactants and from the products to the combustion products at the bottom.": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Σ reactants": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Σ products": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Check": "",

    // widget string (assets/js/widgets-r1-2.js)
    "elements in their standard states": "",

    // widget string (assets/js/widgets-r1-2.js)
    "combustion products": "",

    // widget string (assets/js/widgets-r1-2.js)
    "0 (does not burn)": "",

    // widget string (assets/js/widgets-r1-2.js)
    "0 (already fully burned)": "",

    // widget string (assets/js/widgets-r1-2.js)
    "0 (element)": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Given ΔHf values": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Given ΔHc values": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Substance": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Amount": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Wrong order: the sign is flipped. The correct answer is {h} kJ mol<sup>−1</sup>.": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Formation: products minus reactants. Elements in their standard states count as zero.": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Combustion: reactants minus products. Anything that cannot burn further counts as zero.": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Sign flipped by the slip.": "",

    // widget string (assets/js/widgets-r1-2.js)
    "The other data set gives the same ΔH: {h} kJ mol<sup>−1</sup>.": "",

    // widget string (assets/js/widgets-r1-2.js)
    "The other data set gives {h} kJ mol<sup>−1</sup>: the same within the rounding of the given data.": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Enthalpy of atomization of {el}": "",

    // widget string (assets/js/widgets-r1-2.js)
    "½ × {bond} bond enthalpy ({v})": "",

    // widget string (assets/js/widgets-r1-2.js)
    "First ionization energy of {el}": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Second ionization energy of {el}": "",

    // widget string (assets/js/widgets-r1-2.js)
    "First electron affinity of {el}": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Second electron affinity of {el}": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Compound": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Mode": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Build it step by step": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Find the unknown": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Unknown": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Lattice enthalpy": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Back": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Next step": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Show all": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Show working": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Your value / kJ mol<sup>−1</sup> (with its sign)": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Born–Haber cycle drawn as energy levels. The elements are at zero. Numbered arrows go up for atomization and ionization, and down for a negative electron affinity. The lattice enthalpy arrow goes up from the solid compound to the gaseous ions, and the enthalpy of formation arrow goes down from the elements to the compound. Not to scale.": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Step": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Enthalpy change": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Lattice enthalpy from this cycle": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Enthalpy of formation": "",

    // widget string (assets/js/widgets-r1-2.js)
    "given": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Lattice enthalpy from this cycle (booklet value: {v})": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Steps in the cycle for {f}": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Elements in their standard states: the zero of the cycle.": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Lattice enthalpy from this cycle: solid to gaseous ions": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Enthalpy of formation: elements to solid": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Find: {name}": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Booklet values: first ionization energies, electron affinities and the O=O bond enthalpy. Atomization enthalpies of the metals, second ionization energies and ΔH<sub>f</sub> are given data.": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Booklet values: first ionization energies, electron affinities and the O=O bond enthalpy. Atomization enthalpies of the metals, second ionization energies and ΔH<sub>f</sub> are given data. The lattice enthalpy shown is the one this cycle gives; the booklet value ({v} kJ mol<sup>−1</sup>) differs slightly because the data come from different sources.": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Hess’s law: going round the cycle, the total enthalpy change is zero.": "",

    // widget string (assets/js/widgets-r1-2.js)
    "sum of steps 1 to {n}": "",

    // widget string (assets/js/widgets-r1-2.js)
    "sum of steps": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Type a number, with a minus sign if it is negative.": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Correct: {v} kJ mol<sup>−1</sup>.": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Right size, wrong sign. Look at the direction of that arrow in the cycle.": "",

    // widget string (assets/js/widgets-r1-2.js)
    "That is the value for {n} mol. The question wants the value per mole of atoms or ions: divide by {n}.": "",

    // widget string (assets/js/widgets-r1-2.js)
    "Not yet. Go round the cycle: every step up is +, every step down is −, and the total must equal ΔH<sub>f</sub>.": "",

    // widget string (assets/js/widgets-r1-2.js)
    "not to scale": "",

  }
});
