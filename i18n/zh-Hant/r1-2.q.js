/* r1-2 — zh-Hant question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('zh-Hant', 'r1-2', {
  questions: {

    // ── r1-2-q001 · mcq · foundation · SL · Reactivity 1.2.1 · 1 mark
    "r1-2-q001": {
      // EN: <p>Which statement about the energy changes when bonds break and form is correct?</p>
      stem: "",
      options: [
        // EN: Breaking a bond releases energy, and forming a bond absorbs energy.
        "",
        // EN: Breaking a bond absorbs energy, and forming a bond releases energy.
        "",
        // EN: Breaking and forming bonds both release energy.
        "",
        // EN: Breaking a bond releases energy only if the reaction is exothermic.
        "",
      ],
      hints: [
        // EN: Think of two atoms attracted to each other. What do you have to do to separate them?
        "",
      ],
      // EN: <p>Bond breaking is always endothermic: energy is needed to overcome the attraction between the bonded atoms. Bond forming is always exothermic: the same energy is released when the attraction pulls the atoms together.</p>
      solution: "",
      misconception: {
        // EN (option A): This is the reverse. Atoms held by a bond attract each other, so you must put energy in to pull them apart. The idea that "breaking bonds releases energy" comes from food and fuel releasing energy overall, which is the net result of breaking and forming.
        "0": "",
        // EN (option C): Pulling bonded atoms apart works against their attraction, so it always needs energy. Only forming bonds releases energy.
        "2": "",
        // EN (option D): Breaking any bond is always endothermic. Whether the whole reaction is exothermic depends on the balance between energy absorbed in breaking and released in forming.
        "3": "",
      },
    },

    // ── r1-2-q002 · numeric · foundation · SL · Reactivity 1.2.1 · 2 marks
    "r1-2-q002": {
      // EN: <p>Hydrogen reacts with chlorine: <span class="chem">H2(g) + Cl2(g) -> 2HCl(g)</span></p><div class="table-scroll"><table class="data"><caption>Bond enthalpies</caption><thead><tr><th scope="col">Bond</th><th scope="col" class="num">Bond enthalpy / <span class="unit">kJ mol-1</span></th></tr></thead><tbody><tr><th scope="row">H–H</th><td class="num">436</td></tr><tr><th scope="row">Cl–Cl (given)</th><td class="num">242</td></tr><tr><th scope="row">H–Cl (given)</th><td class="num">431</td></tr></tbody></table></div><p>Calculate the enthalpy change of this reaction, in <span class="unit">kJ mol-1</span>.</p>
      stem: "",
      hints: [
        // EN: Bonds broken: one H–H and one Cl–Cl. Bonds formed: count the H–Cl bonds in 2HCl.
        "",
        // EN: Δ<i>H</i> = Σ(bonds broken) − Σ(bonds formed).
        "",
      ],
      // EN: <div class="worked__math">Bonds broken = 436 + 242 = +678 <span class="unit">kJ mol-1</span></div><div class="worked__math">Bonds formed = 2 × 431 = 862 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i> = 678 − 862 = <strong>−184 <span class="unit">kJ mol-1</span></strong></div><p>Two H–Cl bonds form because the equation makes 2 mol of HCl. Forgetting the 2 gives +247, which has the wrong sign as well as the wrong size.</p>
      solution: "",
    },

    // ── r1-2-q003 · mcq · foundation · SL · Reactivity 1.2.1 · 1 mark
    "r1-2-q003": {
      // EN: <p>Which expression gives the enthalpy change of a reaction from average bond enthalpies?</p>
      stem: "",
      options: [
        // EN: Σ(bond enthalpies of bonds broken) − Σ(bond enthalpies of bonds formed)
        "",
        // EN: Σ(bond enthalpies of bonds formed) − Σ(bond enthalpies of bonds broken)
        "",
        // EN: Σ(bond enthalpies of bonds broken) + Σ(bond enthalpies of bonds formed)
        "",
        // EN: Σ(bonds broken) − Σ(bonds formed), counting the bonds in one molecule of each substance and ignoring the coefficients
        "",
      ],
      hints: [
        // EN: Energy in (breaking) is positive. Energy out (forming) is negative.
        "",
      ],
      // EN: <p>Δ<i>H</i> = Σ(bonds broken) − Σ(bonds formed). The bonds broken are those in the reactants, the bonds formed are those in the products, and each is multiplied by the number of moles in the balanced equation.</p>
      solution: "",
      misconception: {
        // EN (option B): This is "products minus reactants" applied to bond enthalpies. It gives the right size but the wrong sign. Breaking bonds is the energy taken in, so it carries the + sign.
        "1": "",
        // EN (option C): Adding the two treats both processes as absorbing energy. Forming bonds releases energy, so its total is subtracted.
        "2": "",
        // EN (option D): The coefficients tell you how many molecules react. Two molecules of O<sub>2</sub> means two O=O bonds to break, so the coefficients must be used.
        "3": "",
      },
    },

    // ── r1-2-q004 · multi · foundation · SL · Reactivity 1.2.1 · 2 marks
    "r1-2-q004": {
      // EN: <p>An enthalpy of combustion calculated from average bond enthalpies is different from the value found from accurate measurements. Which reasons explain this? Select <strong>all</strong> that apply.</p>
      stem: "",
      options: [
        // EN: Bond enthalpies are averages taken over many different compounds.
        "",
        // EN: Bond enthalpies apply to gases, but some substances in the reaction are liquids under standard conditions.
        "",
        // EN: Heat is lost to the surroundings when bond enthalpies are used.
        "",
        // EN: The actual strength of a bond depends a little on the rest of the molecule it is in.
        "",
        // EN: Bond enthalpies can only be used for endothermic reactions.
        "",
      ],
      hints: [
        // EN: Ask what an "average" bond enthalpy is averaged over.
        "",
        // EN: Ask what state the species must be in for a bond enthalpy to apply.
        "",
      ],
      // EN: <p>The C–H bond in methane is not exactly as strong as a C–H bond in ethanol, so the table gives an average over many compounds. Bond enthalpies also refer to gaseous species. If water forms as a liquid, extra energy is released as it condenses, and the bond-enthalpy calculation leaves that out.</p>
      solution: "",
      misconception: {
        // EN (option C): Heat loss is a problem with a <em>measurement</em> in a calorimeter. A calculation from a table of data involves no experiment, so nothing is lost.
        "2": "",
        // EN (option E): Bond enthalpies can be used for any reaction. Exothermic ones such as combustion are the most common examples.
        "4": "",
      },
    },

    // ── r1-2-q005 · numeric · exam · SL · Reactivity 1.2.1 · 3 marks
    "r1-2-q005": {
      // EN: <p>Methane burns in oxygen: <span class="chem">CH4(g) + 2O2(g) -> CO2(g) + 2H2O(g)</span></p><p>Use average bond enthalpies from the data booklet to calculate the enthalpy change, in <span class="unit">kJ mol-1</span>.</p>
      stem: "",
      hints: [
        // EN: Draw the structures. CH<sub>4</sub> has 4 C–H bonds; each O<sub>2</sub> has one O=O; CO<sub>2</sub> has 2 C=O; each H<sub>2</sub>O has 2 O–H.
        "",
        // EN: Booklet values: C–H 414, O=O 498, C=O 804, O–H 463 <span class="unit">kJ mol-1</span>.
        "",
      ],
      // EN: <div class="worked__math">Bonds broken = 4(C–H) + 2(O=O) = 4(414) + 2(498) = 1656 + 996 = +2652 <span class="unit">kJ mol-1</span> &nbsp; (M1)</div><div class="worked__math">Bonds formed = 2(C=O) + 4(O–H) = 2(804) + 4(463) = 1608 + 1852 = 3460 <span class="unit">kJ mol-1</span> &nbsp; (M2)</div><div class="worked__math">Δ<i>H</i> = 2652 − 3460 = <strong>−808 <span class="unit">kJ mol-1</span></strong> &nbsp; (M3)</div><p>Common slips: counting only 2 O–H bonds (one water molecule) gives +118; using formed − broken gives +808.</p>
      solution: "",
    },

    // ── r1-2-q006 · numeric · exam · SL · Reactivity 1.2.1 · 2 marks
    "r1-2-q006": {
      // EN: <p>Ethene reacts with hydrogen in the presence of a nickel catalyst: <span class="chem">C2H4(g) + H2(g) -> C2H6(g)</span></p><p>Use average bond enthalpies from the data booklet to calculate the enthalpy change, in <span class="unit">kJ mol-1</span>.</p>
      stem: "",
      hints: [
        // EN: Only some bonds change. The C=C becomes C–C, the H–H breaks, and two new C–H bonds form. The other four C–H bonds are on both sides.
        "",
        // EN: C=C 614, H–H 436, C–C 346, C–H 414.
        "",
      ],
      // EN: <div class="worked__math">Bonds broken = C=C + H–H = 614 + 436 = +1050 <span class="unit">kJ mol-1</span></div><div class="worked__math">Bonds formed = C–C + 2(C–H) = 346 + 2(414) = 1174 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i> = 1050 − 1174 = <strong>−124 <span class="unit">kJ mol-1</span></strong></div><p>Counting every bond gives the same answer: broken 614 + 4(414) + 436 = 2706, formed 346 + 6(414) = 2830, and 2706 − 2830 = −124.</p>
      solution: "",
    },

    // ── r1-2-q007 · mcq · exam · SL · Reactivity 1.2.1 · 1 mark
    "r1-2-q007": {
      // EN: <p>Hydrazine has been used as a rocket fuel: <span class="chem">N2H4(g) + O2(g) -> N2(g) + 2H2O(g)</span></p><p>Hydrazine has the structure H<sub>2</sub>N–NH<sub>2</sub>. Use the booklet values for N–N, O=O and O–H, and these given values: N–H 391 <span class="unit">kJ mol-1</span>, N≡N 945 <span class="unit">kJ mol-1</span>. What is the enthalpy change, in <span class="unit">kJ mol-1</span>?</p>
      stem: "",
      options: [
        // EN: −577
        "",
        // EN: +577
        "",
        // EN: −735
        "",
        // EN: +349
        "",
      ],
      hints: [
        // EN: Bonds broken: 4 N–H, 1 N–N (158), 1 O=O (498).
        "",
        // EN: Bonds formed: 1 N≡N and 4 O–H (463).
        "",
      ],
      // EN: <div class="worked__math">Bonds broken = 4(391) + 158 + 498 = 2220 <span class="unit">kJ mol-1</span></div><div class="worked__math">Bonds formed = 945 + 4(463) = 2797 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i> = 2220 − 2797 = <strong>−577 <span class="unit">kJ mol-1</span></strong></div>
      solution: "",
      misconception: {
        // EN (option B): Right size, wrong sign: you calculated bonds formed − bonds broken.
        "1": "",
        // EN (option C): You left out the N–N bond in hydrazine. Bonds broken are 4(N–H) + N–N + O=O.
        "2": "",
        // EN (option D): You counted the O–H bonds in only one water molecule. 2H<sub>2</sub>O contains 4 O–H bonds.
        "3": "",
      },
    },

    // ── r1-2-q008 · short · exam · SL · Reactivity 1.2.1 · 2 marks
    "r1-2-q008": {
      // EN: <p>The enthalpy of combustion of ethanol calculated from average bond enthalpies is −1263 <span class="unit">kJ mol-1</span> (with all species as gases). An accurate value measured under standard conditions, with ethanol and water as liquids, is −1367 <span class="unit">kJ mol-1</span>.</p><p>Explain why the two values differ.</p>
      stem: "",
      hints: [
        // EN: There are two separate reasons. One is about the word "average".
        "",
        // EN: The other is about the states of ethanol and water at 298 K.
        "",
      ],
      // EN: <p>Two reasons are needed for two marks. "Heat loss" scores nothing here: no experiment was done for the bond-enthalpy value, and the measured value is described as accurate.</p>
      solution: "",
      // EN: <p>Average bond enthalpies are averages over many compounds, so the bonds in ethanol, CO<sub>2</sub> and H<sub>2</sub>O do not have exactly these strengths. Bond enthalpies also apply only to gaseous species; under standard conditions water forms as a liquid (and ethanol starts as a liquid), and the energy changes for these changes of state are not included in the calculation.</p>
      answer: "",
      markscheme: [
        // EN: Bond enthalpies are average values (from a range of compounds), not the values for the specific bonds in these molecules.
        "",
        // EN: Bond enthalpies refer to the gaseous state, but ethanol / water are liquids under standard conditions, so the energy of the change of state (e.g. condensing water releases energy) is not included.
        "",
      ],
    },

    // ── r1-2-q009 · numeric · exam · SL · Reactivity 1.2.1 · 2 marks
    "r1-2-q009": {
      // EN: <p>For the reaction <span class="chem">H2(g) + F2(g) -> 2HF(g)</span>, Δ<i>H</i> = −542 <span class="unit">kJ mol-1</span>.</p><p>The H–F bond enthalpy is 568 <span class="unit">kJ mol-1</span> (given). Use the booklet value for H–H to determine the F–F bond enthalpy, in <span class="unit">kJ mol-1</span>.</p>
      stem: "",
      hints: [
        // EN: Write the bond-enthalpy equation with the unknown as <i>x</i>: −542 = (436 + <i>x</i>) − 2(568).
        "",
        // EN: Solve for <i>x</i>.
        "",
      ],
      // EN: <div class="worked__math">−542 = (436 + <i>x</i>) − 2(568)</div><div class="worked__math">−542 = <i>x</i> − 700</div><div class="worked__math"><i>x</i> = <strong>+158 <span class="unit">kJ mol-1</span></strong></div><p>A bond enthalpy is always positive. A negative answer here would mean the bonds-broken and bonds-formed terms had been swapped.</p>
      solution: "",
    },

    // ── r1-2-q010 · order · foundation · SL · Reactivity 1.2.1 · 2 marks
    "r1-2-q010": {
      // EN: <p>Put these steps in order to calculate an enthalpy change from average bond enthalpies.</p>
      stem: "",
      options: [
        // EN: Write the balanced equation and draw the structure of every species, so that every bond is visible.
        "",
        // EN: List the bonds broken in the reactants, multiplied by the coefficients, and add their bond enthalpies.
        "",
        // EN: List the bonds formed in the products, multiplied by the coefficients, and add their bond enthalpies.
        "",
        // EN: Subtract: Δ<i>H</i> = Σ(bonds broken) − Σ(bonds formed).
        "",
        // EN: Write the answer with its sign and the unit kJ mol<sup>−1</sup>.
        "",
      ],
      hints: [
        // EN: You cannot count bonds until you can see them.
        "",
      ],
      // EN: <p>Structures first, then the two totals, then the subtraction, then the sign and unit. Most lost marks come from a bond that was never drawn, so the first step matters most.</p>
      solution: "",
    },

    // ── r1-2-q011 · numeric · challenge · SL · Reactivity 1.2.1 · 3 marks
    "r1-2-q011": {
      // EN: <p>Use average bond enthalpies from the data booklet to estimate the energy released, in <span class="unit">kJ</span>, when 10.0 <span class="unit">g</span> of methane burns completely to form carbon dioxide and water vapour.</p><p><i>A</i><sub>r</sub>: C = 12.01, H = 1.01.</p>
      stem: "",
      hints: [
        // EN: First find Δ<i>H</i> per mole of CH<sub>4</sub> from bond enthalpies (break 4 C–H and 2 O=O; form 2 C=O and 4 O–H).
        "",
        // EN: Then find the amount of methane in 10.0 g and scale.
        "",
      ],
      // EN: <div class="worked__math">Δ<i>H</i> = [4(414) + 2(498)] − [2(804) + 4(463)] = 2652 − 3460 = −808 <span class="unit">kJ mol-1</span></div><div class="worked__math"><i>n</i>(CH<sub>4</sub>) = 10.0 ÷ 16.05 = 0.6231 mol</div><div class="worked__math">Energy released = 0.6231 × 808 = <strong>503 <span class="unit">kJ</span></strong></div><p>The question asks for energy <em>released</em>, so a positive number is fine here. Written as an enthalpy change it would be −503 kJ.</p>
      solution: "",
    },

    // ── r1-2-q012 · mcq · challenge · SL · Reactivity 1.2.1 · 1 mark
    "r1-2-q012": {
      // EN: <p>For which reaction would Δ<i>H</i> calculated from bond enthalpies be closest to an accurate experimental value?</p>
      stem: "",
      options: [
        // EN: <span class="chem">H2(g) + Cl2(g) -> 2HCl(g)</span>
        "",
        // EN: <span class="chem">C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)</span>
        "",
        // EN: <span class="chem">C6H12O6(s) + 6O2(g) -> 6CO2(g) + 6H2O(l)</span>
        "",
        // EN: <span class="chem">CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)</span>
        "",
      ],
      hints: [
        // EN: Two things make bond-enthalpy answers inaccurate: averaging, and non-gaseous species.
        "",
        // EN: For a diatomic molecule there is only one compound the value can come from.
        "",
      ],
      // EN: <p>Every species in H<sub>2</sub> + Cl<sub>2</sub> → 2HCl is a gas, and each bond is in a diatomic molecule. The H–H, Cl–Cl and H–Cl values come from those exact molecules, not from an average, so the calculated value matches experiment closely.</p>
      solution: "",
      misconception: {
        // EN (option B): Ethanol and water are liquids here, and bond enthalpies apply only to gases. The C–H, C–C and C–O values are also averages over many compounds.
        "1": "",
        // EN (option C): Glucose is a solid and water a liquid, so the change-of-state energies are missing from a bond-enthalpy calculation. Many of its bond values are also averages.
        "2": "",
        // EN (option D): The water is a liquid in this equation, so the energy released when it condenses is not counted in the bond-enthalpy calculation.
        "3": "",
      },
    },

    // ── r1-2-q013 · numeric · challenge · SL · Reactivity 1.2.1 · 3 marks
    "r1-2-q013": {
      // EN: <p>Hydrogen peroxide decomposes: <span class="chem">2H2O2(g) -> 2H2O(g) + O2(g)</span>. Hydrogen peroxide has the structure H–O–O–H.</p><p>Use average bond enthalpies from the data booklet to calculate the enthalpy change <strong>per mole of hydrogen peroxide</strong>, in <span class="unit">kJ mol-1</span>.</p>
      stem: "",
      hints: [
        // EN: For the equation as written: break 4 O–H and 2 O–O; form 4 O–H and 1 O=O.
        "",
        // EN: O–O 144, O=O 498. Then divide the answer for the equation by 2.
        "",
      ],
      // EN: <div class="worked__math">Bonds broken = 4(463) + 2(144) = 2140 <span class="unit">kJ mol-1</span></div><div class="worked__math">Bonds formed = 4(463) + 498 = 2350 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i>(equation) = 2140 − 2350 = −210 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i>(per mol H<sub>2</sub>O<sub>2</sub>) = −210 ÷ 2 = <strong>−105 <span class="unit">kJ mol-1</span></strong></div><p>The O–H bonds cancel: in effect two weak O–O bonds are replaced by one strong O=O bond.</p>
      solution: "",
    },

    // ── r1-2-q014 · mcq · foundation · SL · Reactivity 1.2.1 · 1 mark
    "r1-2-q014": {
      // EN: <p>The combustion of propane is exothermic. Which statement explains this in terms of bonds?</p>
      stem: "",
      options: [
        // EN: More energy is absorbed when the bonds in the reactants break than is released when the bonds in the products form.
        "",
        // EN: More energy is released when the bonds in the products form than is absorbed when the bonds in the reactants break.
        "",
        // EN: Energy is released when the bonds in propane break.
        "",
        // EN: The products have more bonds than the reactants.
        "",
      ],
      hints: [
        // EN: Exothermic means more energy out than in. Where does energy come out?
        "",
      ],
      // EN: <p>Breaking bonds takes energy in; forming bonds gives energy out. Because Σ(bonds formed) is larger than Σ(bonds broken), there is a net release of energy, so Δ<i>H</i> is negative.</p>
      solution: "",
      misconception: {
        // EN (option A): That describes an endothermic reaction: overall energy would be taken in.
        "0": "",
        // EN (option C): Bond breaking always absorbs energy. The energy comes from forming the strong C=O and O–H bonds.
        "2": "",
        // EN (option D): Counting bonds is not enough. It is the total bond <em>enthalpy</em> that matters, and some bonds are much stronger than others.
        "3": "",
      },
    },

    // ── r1-2-q015 · mcq · foundation · SL · Reactivity 1.2.2 · 1 mark
    "r1-2-q015": {
      // EN: <p>Which statement is Hess’s law?</p>
      stem: "",
      options: [
        // EN: The enthalpy change for a reaction depends on the number of steps it takes.
        "",
        // EN: The enthalpy change for a reaction is independent of the pathway between the initial and final states.
        "",
        // EN: The enthalpy change of a reaction equals the activation energy of the slowest step.
        "",
        // EN: Energy is released when bonds break and absorbed when bonds form.
        "",
      ],
      hints: [
        // EN: Think of the height difference between the bottom and the top of a hill. Does it depend on the path you climb?
        "",
      ],
      // EN: <p>Hess’s law: the enthalpy change for a reaction is independent of the pathway between the initial and final states. It follows from the conservation of energy.</p>
      solution: "",
      misconception: {
        // EN (option A): This is the opposite of Hess’s law. However many steps you take, the total enthalpy change between the same start and finish is the same.
        "0": "",
        // EN (option C): Activation energy is about rate (Reactivity 2.2), not about the overall enthalpy change.
        "2": "",
        // EN (option D): This statement is wrong in itself (breaking absorbs, forming releases), and it is not Hess’s law.
        "3": "",
      },
    },

    // ── r1-2-q016 · mcq · foundation · SL · Reactivity 1.2.2 · 1 mark
    "r1-2-q016": {
      // EN: <p>For the reaction <span class="chem">A -> 2B</span>, Δ<i>H</i> = −120 <span class="unit">kJ mol-1</span>.</p><p>What is Δ<i>H</i> for <span class="chem">4B -> 2A</span>?</p>
      stem: "",
      options: [
        // EN: −240 <span class="unit">kJ mol-1</span>
        "",
        // EN: +120 <span class="unit">kJ mol-1</span>
        "",
        // EN: +60 <span class="unit">kJ mol-1</span>
        "",
        // EN: +240 <span class="unit">kJ mol-1</span>
        "",
      ],
      hints: [
        // EN: The new equation is the old one reversed, and also multiplied by 2.
        "",
      ],
      // EN: <div class="worked__math">Reverse: <span class="chem">2B -> A</span>, Δ<i>H</i> = +120 <span class="unit">kJ mol-1</span></div><div class="worked__math">Multiply by 2: <span class="chem">4B -> 2A</span>, Δ<i>H</i> = 2 × (+120) = <strong>+240 <span class="unit">kJ mol-1</span></strong></div>
      solution: "",
      misconception: {
        // EN (option A): You doubled the equation but did not change the sign. Reversing a reaction changes the sign of Δ<i>H</i>.
        "0": "",
        // EN (option B): You reversed the equation but did not double it. The new equation uses twice as much of everything.
        "1": "",
        // EN (option C): You halved instead of doubling. 4B is twice 2B.
        "2": "",
      },
    },

    // ── r1-2-q017 · numeric · foundation · SL · Reactivity 1.2.2 · 2 marks
    "r1-2-q017": {
      // EN: <p>Use these equations:</p><p><span class="chem">2Cu(s) + O2(g) -> 2CuO(s)</span> &nbsp; Δ<i>H</i> = −314 <span class="unit">kJ mol-1</span></p><p><span class="chem">2Cu2O(s) + O2(g) -> 4CuO(s)</span> &nbsp; Δ<i>H</i> = −292 <span class="unit">kJ mol-1</span></p><p>to calculate Δ<i>H</i>, in <span class="unit">kJ mol-1</span>, for <span class="chem">4Cu(s) + O2(g) -> 2Cu2O(s)</span>.</p>
      stem: "",
      hints: [
        // EN: You need 4Cu on the left, so double the first equation.
        "",
        // EN: You need 2Cu<sub>2</sub>O on the right, so reverse the second equation. Then add.
        "",
      ],
      // EN: <div class="worked__math">2 × first: <span class="chem">4Cu(s) + 2O2(g) -> 4CuO(s)</span> &nbsp; Δ<i>H</i> = −628 <span class="unit">kJ mol-1</span></div><div class="worked__math">reverse second: <span class="chem">4CuO(s) -> 2Cu2O(s) + O2(g)</span> &nbsp; Δ<i>H</i> = +292 <span class="unit">kJ mol-1</span></div><div class="worked__math">Add (4CuO and one O<sub>2</sub> cancel): Δ<i>H</i> = −628 + 292 = <strong>−336 <span class="unit">kJ mol-1</span></strong></div>
      solution: "",
    },

    // ── r1-2-q018 · numeric · exam · SL · Reactivity 1.2.2 · 2 marks
    "r1-2-q018": {
      // EN: <p>Use these equations:</p><p><span class="chem">C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)</span> &nbsp; Δ<i>H</i> = −1367 <span class="unit">kJ mol-1</span></p><p><span class="chem">CH3CHO(l) + 5/2O2(g) -> 2CO2(g) + 2H2O(l)</span> &nbsp; Δ<i>H</i> = −1167 <span class="unit">kJ mol-1</span></p><p>to calculate Δ<i>H</i>, in <span class="unit">kJ mol-1</span>, for the oxidation of ethanol to ethanal: <span class="chem">C2H5OH(l) + ½O2(g) -> CH3CHO(l) + H2O(l)</span>.</p>
      stem: "",
      hints: [
        // EN: Ethanol is a reactant in the target, so keep the first equation as it is.
        "",
        // EN: Ethanal is a product in the target, so reverse the second equation. Then add.
        "",
      ],
      // EN: <div class="worked__math">first: <span class="chem">C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)</span> &nbsp; −1367</div><div class="worked__math">reverse second: <span class="chem">2CO2(g) + 2H2O(l) -> CH3CHO(l) + 5/2O2(g)</span> &nbsp; +1167</div><div class="worked__math">Add: 2CO<sub>2</sub> cancels, 2H<sub>2</sub>O cancels leaving H<sub>2</sub>O on the right, 3O<sub>2</sub> − 5/2O<sub>2</sub> leaves ½O<sub>2</sub> on the left</div><div class="worked__math">Δ<i>H</i> = −1367 + 1167 = <strong>−200 <span class="unit">kJ mol-1</span></strong></div>
      solution: "",
    },

    // ── r1-2-q019 · mcq · exam · SL · Reactivity 1.2.2 · 1 mark
    "r1-2-q019": {
      // EN: <p>In an energy cycle, reactants X can be turned into products Y directly (Δ<i>H</i><sub>x</sub>). Both X and Y can also be turned into the same substances Z: X → Z has Δ<i>H</i><sub>1</sub> and Y → Z has Δ<i>H</i><sub>2</sub>.</p><p>Which expression gives Δ<i>H</i><sub>x</sub>?</p>
      stem: "",
      options: [
        // EN: Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub>
        "",
        // EN: Δ<i>H</i><sub>1</sub> + Δ<i>H</i><sub>2</sub>
        "",
        // EN: Δ<i>H</i><sub>2</sub> − Δ<i>H</i><sub>1</sub>
        "",
        // EN: −Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub>
        "",
      ],
      hints: [
        // EN: Write the indirect route from X to Y: X → Z, then Z → Y.
        "",
        // EN: Going against an arrow changes the sign of its Δ<i>H</i>.
        "",
      ],
      // EN: <p>Route X → Z → Y: the first step is Δ<i>H</i><sub>1</sub>; the second step is the reverse of Y → Z, so it is −Δ<i>H</i><sub>2</sub>. By Hess’s law Δ<i>H</i><sub>x</sub> = Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub>. This is the shape of the cycle used with combustion data.</p>
      solution: "",
      misconception: {
        // EN (option B): The indirect route is X → Z then Z → Y. The second step goes against the Y → Z arrow, so its sign must change.
        "1": "",
        // EN (option C): This would be the route Y → X, the reverse of the one asked for.
        "2": "",
        // EN (option D): Only one of the two arrows is followed backwards. Going X → Z follows Δ<i>H</i><sub>1</sub> forwards.
        "3": "",
      },
    },

    // ── r1-2-q020 · numeric · challenge · SL · Reactivity 1.2.2 · 4 marks
    "r1-2-q020": {
      // EN: <p>The enthalpy change for <span class="chem">CuSO4(s) + 5H2O(l) -> CuSO4.5H2O(s)</span> cannot be measured directly. A student dissolves each solid in water instead.</p><p>Experiment 1: 0.0250 mol of anhydrous <span class="chem">CuSO4</span> is added to 50.0 g of water. The temperature rises by 7.9 K.</p><p>Experiment 2: 0.0250 mol of <span class="chem">CuSO4.5H2O</span> is added to 50.0 g of water. The temperature falls by 1.3 K.</p><p>Assume the mass heated is 50.0 g and <i>c</i> = 4.18 J g<sup>−1</sup> K<sup>−1</sup>. Calculate Δ<i>H</i> for the hydration reaction, in <span class="unit">kJ mol-1</span>.</p>
      stem: "",
      hints: [
        // EN: Find Δ<i>H</i> for each dissolving with <i>Q</i> = <i>mc</i>Δ<i>T</i> and Δ<i>H</i> = −<i>Q</i>/<i>n</i>. Watch the signs: one warms, one cools.
        "",
        // EN: Both solids end as the same solution. Route: CuSO<sub>4</sub>(s) → solution, then solution → CuSO<sub>4</sub>·5H<sub>2</sub>O(s), which is the reverse of experiment 2.
        "",
      ],
      // EN: <div class="worked__math">Exp 1: <i>Q</i> = 50.0 × 4.18 × 7.9 = 1651 J; Δ<i>H</i><sub>1</sub> = −1.651 kJ ÷ 0.0250 mol = −66.0 <span class="unit">kJ mol-1</span></div><div class="worked__math">Exp 2: <i>Q</i> = 50.0 × 4.18 × 1.3 = 272 J absorbed; Δ<i>H</i><sub>2</sub> = +0.272 kJ ÷ 0.0250 mol = +10.9 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i>(hydration) = Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub> = −66.0 − (+10.9) = <strong>−76.9 <span class="unit">kJ mol-1</span></strong></div><p>Hess’s law lets two reactions you <em>can</em> measure give the enthalpy change of one you cannot. The temperature changes are only given to 2 s.f., so −77 is also a fair answer.</p>
      solution: "",
    },

    // ── r1-2-q021 · short · exam · SL · Reactivity 1.2.2 · 2 marks
    "r1-2-q021": {
      // EN: <p>State Hess’s law and explain why it must be true.</p>
      stem: "",
      hints: [
        // EN: The guiding question of this topic names the law that Hess’s law depends on.
        "",
      ],
      // EN: <p>The second mark needs the idea of a cycle: out by one route, back by another, ending where you started with a net gain or loss of energy. That is impossible.</p>
      solution: "",
      // EN: <p>The enthalpy change for a reaction is independent of the pathway between the initial and final states. If two routes between the same states had different enthalpy changes, you could go one way and come back the other and create (or destroy) energy, which breaks the law of conservation of energy.</p>
      answer: "",
      markscheme: [
        // EN: Enthalpy change is independent of the route / pathway, depending only on the initial and final states.
        "",
        // EN: Otherwise energy could be created or destroyed by going round a cycle; this would break the law of conservation of energy.
        "",
      ],
    },

    // ── r1-2-q022 · multi · foundation · SL · Reactivity 1.2.2 · 2 marks
    "r1-2-q022": {
      // EN: <p>Which statements about using thermochemical equations in Hess’s law are correct? Select <strong>all</strong> that apply.</p>
      stem: "",
      options: [
        // EN: When an equation is reversed, the sign of Δ<i>H</i> changes.
        "",
        // EN: When an equation is multiplied by 2, Δ<i>H</i> is multiplied by 2.
        "",
        // EN: When equations are added, their Δ<i>H</i> values are added.
        "",
        // EN: When an equation is reversed, Δ<i>H</i> stays the same because the same bonds are involved.
        "",
        // EN: When an equation is halved, Δ<i>H</i> is unchanged because Δ<i>H</i> is "per mole".
        "",
      ],
      hints: [
        // EN: Δ<i>H</i> belongs to the equation exactly as it is written.
        "",
      ],
      // EN: <p>Reverse → change the sign. Multiply or divide → do the same to Δ<i>H</i>. Add equations → add Δ<i>H</i> values.</p>
      solution: "",
      misconception: {
        // EN (option D): The same bonds are involved, but the ones broken in one direction are formed in the other. So the energy flows the other way and the sign changes.
        "3": "",
        // EN (option E): "Per mole" means per mole of the equation as written. Halving the equation halves the amounts, so Δ<i>H</i> is halved too.
        "4": "",
      },
    },

    // ── r1-2-q023 · numeric · challenge · SL · Reactivity 1.2.2 · 3 marks
    "r1-2-q023": {
      // EN: <p>Use these equations:</p><p><span class="chem">N2(g) + 3H2(g) -> 2NH3(g)</span> &nbsp; Δ<i>H</i> = −92 <span class="unit">kJ mol-1</span></p><p><span class="chem">2H2(g) + O2(g) -> 2H2O(l)</span> &nbsp; Δ<i>H</i> = −572 <span class="unit">kJ mol-1</span></p><p>to calculate Δ<i>H</i>, in <span class="unit">kJ mol-1</span>, for <span class="chem">4NH3(g) + 3O2(g) -> 2N2(g) + 6H2O(l)</span>.</p>
      stem: "",
      hints: [
        // EN: NH<sub>3</sub> must be on the left with coefficient 4: reverse the first equation and multiply by 2.
        "",
        // EN: You need 6H<sub>2</sub>O: multiply the second equation by 3. Check that the H<sub>2</sub> cancels.
        "",
      ],
      // EN: <div class="worked__math">−2 × first: <span class="chem">4NH3(g) -> 2N2(g) + 6H2(g)</span> &nbsp; Δ<i>H</i> = +184 <span class="unit">kJ mol-1</span></div><div class="worked__math">3 × second: <span class="chem">6H2(g) + 3O2(g) -> 6H2O(l)</span> &nbsp; Δ<i>H</i> = −1716 <span class="unit">kJ mol-1</span></div><div class="worked__math">Add (6H<sub>2</sub> cancels): Δ<i>H</i> = 184 − 1716 = <strong>−1532 <span class="unit">kJ mol-1</span></strong></div>
      solution: "",
    },

    // ── r1-2-q024 · order · exam · SL · Reactivity 1.2.2 · 2 marks
    "r1-2-q024": {
      // EN: <p>Put these steps in order to find an enthalpy change by combining given equations.</p>
      stem: "",
      options: [
        // EN: Write down the target equation and note which side each substance is on.
        "",
        // EN: Reverse any given equation that has a target substance on the wrong side, changing the sign of its Δ<i>H</i>.
        "",
        // EN: Multiply each equation so that the target substances have the right coefficients, multiplying its Δ<i>H</i> too.
        "",
        // EN: Add the equations, cancelling substances that appear on both sides, and check the result is the target equation.
        "",
        // EN: Add the Δ<i>H</i> values of the equations you used.
        "",
      ],
      hints: [
        // EN: You cannot decide how to change an equation until you know what the target needs.
        "",
      ],
      // EN: <p>Target first; then direction; then amounts; then add and check; then add the Δ<i>H</i> values. Checking that the sum really is the target catches most errors.</p>
      solution: "",
    },

    // ── r1-2-q025 · mcq · foundation · AHL · Reactivity 1.2.3 · 1 mark
    "r1-2-q025": {
      // EN: <p>Which equation represents the standard enthalpy of formation of ethanol?</p>
      stem: "",
      options: [
        // EN: <span class="chem">4C(s) + 6H2(g) + O2(g) -> 2C2H5OH(l)</span>
        "",
        // EN: <span class="chem">2C(s) + 3H2(g) + ½O2(g) -> C2H5OH(l)</span>
        "",
        // EN: <span class="chem">2C(g) + 6H(g) + O(g) -> C2H5OH(l)</span>
        "",
        // EN: <span class="chem">C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)</span>
        "",
      ],
      hints: [
        // EN: Formation: one mole of the compound, from its elements in their standard states.
        "",
      ],
      // EN: <p>ΔH<sub>f</sub><sup>⦵</sup> is the enthalpy change when one mole of a compound forms from its elements in their standard states under standard conditions: <span class="chem">2C(s) + 3H2(g) + ½O2(g) -> C2H5OH(l)</span>.</p>
      solution: "",
      misconception: {
        // EN (option A): This makes 2 mol of ethanol. ΔH<sub>f</sub> is for <em>one</em> mole of the compound, so fractions such as ½O<sub>2</sub> are allowed.
        "0": "",
        // EN (option C): The elements must be in their standard states: carbon as solid graphite, hydrogen and oxygen as diatomic gases, not as gaseous atoms.
        "2": "",
        // EN (option D): This is the standard enthalpy of <em>combustion</em> of ethanol.
        "3": "",
      },
    },

    // ── r1-2-q026 · mcq · foundation · AHL · Reactivity 1.2.3 · 1 mark
    "r1-2-q026": {
      // EN: <p>Which species has a standard enthalpy of formation of zero?</p>
      stem: "",
      options: [
        // EN: <span class="chem">O3(g)</span>
        "",
        // EN: <span class="chem">O2(g)</span>
        "",
        // EN: <span class="chem">O(g)</span>
        "",
        // EN: <span class="chem">H2O(l)</span>
        "",
      ],
      hints: [
        // EN: Only an element <em>in its standard state</em> has ΔH<sub>f</sub> = 0.
        "",
      ],
      // EN: <p>An element in its standard state is formed from itself with no change, so its ΔH<sub>f</sub><sup>⦵</sup> is zero. For oxygen the standard state is O<sub>2</sub>(g).</p>
      solution: "",
      misconception: {
        // EN (option A): Ozone is an element, but not in its standard state. The standard state of oxygen is O<sub>2</sub>(g), so forming O<sub>3</sub> from O<sub>2</sub> has an enthalpy change.
        "0": "",
        // EN (option C): Gaseous oxygen atoms are not the standard state. Making them from O<sub>2</sub> needs energy to break the O=O bond.
        "2": "",
        // EN (option D): Water is a compound, and forming it from hydrogen and oxygen releases a lot of energy.
        "3": "",
      },
    },

    // ── r1-2-q027 · mcq · exam · AHL · Reactivity 1.2.3 · 1 mark
    "r1-2-q027": {
      // EN: <p>Which equation represents the standard enthalpy of combustion of methanol?</p>
      stem: "",
      options: [
        // EN: <span class="chem">2CH3OH(l) + 3O2(g) -> 2CO2(g) + 4H2O(l)</span>
        "",
        // EN: <span class="chem">CH3OH(l) + 3/2O2(g) -> CO2(g) + 2H2O(g)</span>
        "",
        // EN: <span class="chem">CH3OH(l) + 3/2O2(g) -> CO2(g) + 2H2O(l)</span>
        "",
        // EN: <span class="chem">CH3OH(l) + O2(g) -> CO(g) + 2H2O(l)</span>
        "",
      ],
      hints: [
        // EN: One mole of fuel, complete combustion, standard states at 298 K.
        "",
      ],
      // EN: <p>The standard enthalpy of combustion is for one mole of the substance burned completely in oxygen under standard conditions, with products in their standard states: <span class="chem">CH3OH(l) + 3/2O2(g) -> CO2(g) + 2H2O(l)</span>.</p>
      solution: "",
      misconception: {
        // EN (option A): This is correct chemistry but for 2 mol of methanol. ΔH<sub>c</sub> is per mole of the substance burned.
        "0": "",
        // EN (option B): Under standard conditions (298 K) water is a liquid. Using H<sub>2</sub>O(g) gives a different, less exothermic value.
        "1": "",
        // EN (option D): This is incomplete combustion. ΔH<sub>c</sub> is for complete combustion, with carbon ending as CO<sub>2</sub>.
        "3": "",
      },
    },

    // ── r1-2-q028 · short · exam · AHL · Reactivity 1.2.3 · 2 marks
    "r1-2-q028": {
      // EN: <p>Deduce the equation, including state symbols, for the reaction whose enthalpy change is the standard enthalpy of formation of glucose, <span class="chem">C6H12O6(s)</span>.</p>
      stem: "",
      hints: [
        // EN: Start from the elements in their standard states: carbon is a solid, hydrogen and oxygen are diatomic gases.
        "",
      ],
      // EN: <p>Count atoms in one glucose molecule: 6 C, 12 H (6 H<sub>2</sub>), 6 O (3 O<sub>2</sub>). Do not make 2 mol, and do not write H or O atoms.</p>
      solution: "",
      // EN: <p><span class="chem">6C(s) + 6H2(g) + 3O2(g) -> C6H12O6(s)</span></p>
      answer: "",
      markscheme: [
        // EN: Correct formulas, balanced, forming exactly one mole of C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> from C, H<sub>2</sub> and O<sub>2</sub>.
        "",
        // EN: Correct state symbols: C(s), H<sub>2</sub>(g), O<sub>2</sub>(g), C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>(s).
        "",
      ],
    },

    // ── r1-2-q029 · multi · exam · AHL · Reactivity 1.2.3 · 2 marks
    "r1-2-q029": {
      // EN: <p>Which pairs of enthalpy changes are equal? Select <strong>all</strong> that apply.</p>
      stem: "",
      options: [
        // EN: ΔH<sub>c</sub><sup>⦵</sup> of H<sub>2</sub>(g) and ΔH<sub>f</sub><sup>⦵</sup> of H<sub>2</sub>O(l)
        "",
        // EN: ΔH<sub>c</sub><sup>⦵</sup> of C(graphite) and ΔH<sub>f</sub><sup>⦵</sup> of CO<sub>2</sub>(g)
        "",
        // EN: ΔH<sub>c</sub><sup>⦵</sup> of CO(g) and ΔH<sub>f</sub><sup>⦵</sup> of CO<sub>2</sub>(g)
        "",
        // EN: ΔH<sub>c</sub><sup>⦵</sup> of H<sub>2</sub>(g) and ΔH<sub>f</sub><sup>⦵</sup> of H<sub>2</sub>O(g)
        "",
      ],
      hints: [
        // EN: Write both equations. If they are the same equation, the enthalpy changes are equal.
        "",
      ],
      // EN: <p><span class="chem">H2(g) + ½O2(g) -> H2O(l)</span> is both the combustion of H<sub>2</sub> and the formation of H<sub>2</sub>O(l). <span class="chem">C(s) + O2(g) -> CO2(g)</span> is both the combustion of graphite and the formation of CO<sub>2</sub>.</p>
      solution: "",
      misconception: {
        // EN (option C): Burning CO starts from a compound, CO, not from the elements. Its equation is CO + ½O<sub>2</sub> → CO<sub>2</sub>, which is not a formation equation.
        "2": "",
        // EN (option D): The standard combustion of hydrogen gives liquid water. Gaseous water is a different state with a different enthalpy.
        "3": "",
      },
    },

    // ── r1-2-q030 · short · foundation · AHL · Reactivity 1.2.3 · 2 marks
    "r1-2-q030": {
      // EN: <p>Define the <strong>standard enthalpy of combustion</strong> of a substance.</p>
      stem: "",
      hints: [
        // EN: Three ideas: how much substance, how completely it burns, and under what conditions.
        "",
      ],
      // EN: <p>"One mole" and "completely" are the words most often missing. Standard conditions are 100 kPa and 298 K.</p>
      solution: "",
      // EN: <p>The enthalpy change when one mole of a substance is completely burned in (excess) oxygen under standard conditions (100 kPa, 298 K), with all substances in their standard states.</p>
      answer: "",
      markscheme: [
        // EN: Enthalpy change when one mole of the substance is burned completely / in excess oxygen.
        "",
        // EN: Under standard conditions (100 kPa and 298 K) / with reactants and products in their standard states.
        "",
      ],
    },

    // ── r1-2-q031 · numeric · foundation · AHL · Reactivity 1.2.4 · 2 marks
    "r1-2-q031": {
      // EN: <p>Calcium carbonate decomposes when heated: <span class="chem">CaCO3(s) -> CaO(s) + CO2(g)</span></p><div class="table-scroll"><table class="data"><caption>Given standard enthalpies of formation</caption><thead><tr><th scope="col">Substance</th><th scope="col" class="num">Δ<i>H</i><sub>f</sub><sup>⦵</sup> / <span class="unit">kJ mol-1</span></th></tr></thead><tbody><tr><th scope="row"><span class="chem">CaCO3(s)</span></th><td class="num">−1207</td></tr><tr><th scope="row"><span class="chem">CaO(s)</span></th><td class="num">−635</td></tr><tr><th scope="row"><span class="chem">CO2(g)</span></th><td class="num">−394</td></tr></tbody></table></div><p>Calculate the standard enthalpy change of the reaction, in <span class="unit">kJ mol-1</span>.</p>
      stem: "",
      hints: [
        // EN: Δ<i>H</i><sup>⦵</sup> = ΣΔ<i>H</i><sub>f</sub><sup>⦵</sup>(products) − ΣΔ<i>H</i><sub>f</sub><sup>⦵</sup>(reactants).
        "",
      ],
      // EN: <div class="worked__math">ΣΔ<i>H</i><sub>f</sub>(products) = −635 + (−394) = −1029 <span class="unit">kJ mol-1</span></div><div class="worked__math">ΣΔ<i>H</i><sub>f</sub>(reactants) = −1207 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i> = −1029 − (−1207) = <strong>+178 <span class="unit">kJ mol-1</span></strong></div><p>The reaction is endothermic, which is why limestone has to be heated strongly to decompose.</p>
      solution: "",
    },

    // ── r1-2-q032 · mcq · exam · AHL · Reactivity 1.2.4 · 1 mark
    "r1-2-q032": {
      // EN: <p>Use the given data to find the standard enthalpy change for <span class="chem">C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)</span>.</p><div class="table-scroll"><table class="data"><caption>Given standard enthalpies of formation</caption><thead><tr><th scope="col">Substance</th><th scope="col" class="num">Δ<i>H</i><sub>f</sub><sup>⦵</sup> / <span class="unit">kJ mol-1</span></th></tr></thead><tbody><tr><th scope="row"><span class="chem">C2H5OH(l)</span></th><td class="num">−278</td></tr><tr><th scope="row"><span class="chem">CO2(g)</span></th><td class="num">−394</td></tr><tr><th scope="row"><span class="chem">H2O(l)</span></th><td class="num">−286</td></tr></tbody></table></div>
      stem: "",
      options: [
        // EN: +1368 <span class="unit">kJ mol-1</span>
        "",
        // EN: −796 <span class="unit">kJ mol-1</span>
        "",
        // EN: −1368 <span class="unit">kJ mol-1</span>
        "",
        // EN: −1646 <span class="unit">kJ mol-1</span>
        "",
      ],
      hints: [
        // EN: ΔH<sub>f</sub> of O<sub>2</sub>(g) is zero. Multiply each value by its coefficient.
        "",
      ],
      // EN: <div class="worked__math">ΣΔ<i>H</i><sub>f</sub>(products) = 2(−394) + 3(−286) = −788 − 858 = −1646 <span class="unit">kJ mol-1</span></div><div class="worked__math">ΣΔ<i>H</i><sub>f</sub>(reactants) = −278 + 3(0) = −278 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i> = −1646 − (−278) = <strong>−1368 <span class="unit">kJ mol-1</span></strong></div>
      solution: "",
      misconception: {
        // EN (option A): You used reactants − products. With formation data it is products − reactants.
        "0": "",
        // EN (option B): You used the ΔH<sub>f</sub> of water once. The equation has 3H<sub>2</sub>O, so multiply by 3.
        "1": "",
        // EN (option D): You left out the ethanol term. ΔH<sub>f</sub>(ethanol) is not zero; only elements in their standard states, such as O<sub>2</sub>, are zero.
        "3": "",
      },
    },

    // ── r1-2-q033 · numeric · exam · AHL · Reactivity 1.2.4 · 2 marks
    "r1-2-q033": {
      // EN: <p>Propane cannot be made directly from carbon and hydrogen in a calorimeter, but its enthalpy of formation can be found from combustion data.</p><div class="table-scroll"><table class="data"><caption>Given standard enthalpies of combustion</caption><thead><tr><th scope="col">Substance</th><th scope="col" class="num">Δ<i>H</i><sub>c</sub><sup>⦵</sup> / <span class="unit">kJ mol-1</span></th></tr></thead><tbody><tr><th scope="row"><span class="chem">C(s)</span></th><td class="num">−394</td></tr><tr><th scope="row"><span class="chem">H2(g)</span></th><td class="num">−286</td></tr><tr><th scope="row"><span class="chem">C3H8(g)</span></th><td class="num">−2219</td></tr></tbody></table></div><p>Calculate the standard enthalpy of formation of propane, in <span class="unit">kJ mol-1</span>.</p>
      stem: "",
      hints: [
        // EN: Target: <span class="chem">3C(s) + 4H2(g) -> C3H8(g)</span>.
        "",
        // EN: With combustion data: Δ<i>H</i> = ΣΔ<i>H</i><sub>c</sub>(reactants) − ΣΔ<i>H</i><sub>c</sub>(products).
        "",
      ],
      // EN: <div class="worked__math">ΣΔ<i>H</i><sub>c</sub>(reactants) = 3(−394) + 4(−286) = −1182 − 1144 = −2326 <span class="unit">kJ mol-1</span></div><div class="worked__math">ΣΔ<i>H</i><sub>c</sub>(products) = −2219 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i><sub>f</sub><sup>⦵</sup>(C<sub>3</sub>H<sub>8</sub>) = −2326 − (−2219) = <strong>−107 <span class="unit">kJ mol-1</span></strong></div><p>Using products − reactants by mistake gives +107: the right size with the wrong sign. Tables list −104 or −105 kJ mol<sup>−1</sup>; small differences come from rounding of data from different sources.</p>
      solution: "",
    },

    // ── r1-2-q034 · numeric · exam · AHL · Reactivity 1.2.4 · 2 marks
    "r1-2-q034": {
      // EN: <p>In the manufacture of nitric acid, ammonia is oxidized: <span class="chem">4NH3(g) + 5O2(g) -> 4NO(g) + 6H2O(g)</span></p><div class="table-scroll"><table class="data"><caption>Given standard enthalpies of formation</caption><thead><tr><th scope="col">Substance</th><th scope="col" class="num">Δ<i>H</i><sub>f</sub><sup>⦵</sup> / <span class="unit">kJ mol-1</span></th></tr></thead><tbody><tr><th scope="row"><span class="chem">NH3(g)</span></th><td class="num">−46</td></tr><tr><th scope="row"><span class="chem">NO(g)</span></th><td class="num">+90</td></tr><tr><th scope="row"><span class="chem">H2O(g)</span></th><td class="num">−242</td></tr></tbody></table></div><p>Calculate the standard enthalpy change of the reaction, in <span class="unit">kJ mol-1</span>.</p>
      stem: "",
      hints: [
        // EN: Multiply each ΔH<sub>f</sub> by its coefficient. O<sub>2</sub> counts as zero.
        "",
        // EN: NO has a positive ΔH<sub>f</sub>; keep its sign.
        "",
      ],
      // EN: <div class="worked__math">ΣΔ<i>H</i><sub>f</sub>(products) = 4(+90) + 6(−242) = 360 − 1452 = −1092 <span class="unit">kJ mol-1</span></div><div class="worked__math">ΣΔ<i>H</i><sub>f</sub>(reactants) = 4(−46) + 5(0) = −184 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i> = −1092 − (−184) = <strong>−908 <span class="unit">kJ mol-1</span></strong></div>
      solution: "",
    },

    // ── r1-2-q035 · mcq · foundation · AHL · Reactivity 1.2.4 · 1 mark
    "r1-2-q035": {
      // EN: <p>Which expression gives the standard enthalpy change of a reaction from standard enthalpies of <strong>combustion</strong>?</p>
      stem: "",
      options: [
        // EN: ΣΔH<sub>c</sub><sup>⦵</sup>(products) − ΣΔH<sub>c</sub><sup>⦵</sup>(reactants)
        "",
        // EN: ΣΔH<sub>c</sub><sup>⦵</sup>(reactants) + ΣΔH<sub>c</sub><sup>⦵</sup>(products)
        "",
        // EN: ΣΔH<sub>c</sub><sup>⦵</sup>(reactants) − ΣΔH<sub>c</sub><sup>⦵</sup>(products)
        "",
        // EN: ΣΔH<sub>c</sub><sup>⦵</sup>(products) only, because the reactants are burned
        "",
      ],
      hints: [
        // EN: Picture the cycle: reactants → combustion products → back up to products.
        "",
      ],
      // EN: <p>Δ<i>H</i><sup>⦵</sup> = ΣΔ<i>H</i><sub>c</sub><sup>⦵</sup>(reactants) − ΣΔ<i>H</i><sub>c</sub><sup>⦵</sup>(products). Both this and the formation formula are in the data booklet; the skill is choosing the right one.</p>
      solution: "",
      misconception: {
        // EN (option A): That is the order for formation data. Combustion arrows point <em>down</em> from the reactants and products, so the order is reversed.
        "0": "",
        // EN (option B): In a cycle one arrow is followed forwards and the other backwards, so one sum is subtracted.
        "1": "",
        // EN (option D): Both reactants and products can be burned to the same combustion products; both sums are needed.
        "3": "",
      },
    },

    // ── r1-2-q036 · numeric · challenge · AHL · Reactivity 1.2.4 · 3 marks
    "r1-2-q036": {
      // EN: <p>The standard enthalpy of combustion of ethanol, <span class="chem">C2H5OH(l)</span>, is −1367 <span class="unit">kJ mol-1</span>. The standard enthalpies of formation of <span class="chem">CO2(g)</span> and <span class="chem">H2O(l)</span> are −394 and −286 <span class="unit">kJ mol-1</span>.</p><p>Calculate the standard enthalpy of formation of ethanol, in <span class="unit">kJ mol-1</span>.</p>
      stem: "",
      hints: [
        // EN: Write the combustion equation and apply the formation formula to it, with ΔH<sub>f</sub>(ethanol) as the unknown <i>x</i>.
        "",
        // EN: −1367 = [2(−394) + 3(−286)] − <i>x</i>.
        "",
      ],
      // EN: <div class="worked__math"><span class="chem">C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)</span> &nbsp; Δ<i>H</i> = −1367 <span class="unit">kJ mol-1</span></div><div class="worked__math">−1367 = [2(−394) + 3(−286)] − [<i>x</i> + 3(0)]</div><div class="worked__math">−1367 = −1646 − <i>x</i></div><div class="worked__math"><i>x</i> = −1646 + 1367 = <strong>−279 <span class="unit">kJ mol-1</span></strong></div><p>The trick is to see the combustion reaction as just another reaction whose Δ<i>H</i> is known, then solve for the missing formation value. Tables list −278 kJ mol<sup>−1</sup>; the one-unit gap comes from rounding in the data.</p>
      solution: "",
    },

    // ── r1-2-q037 · numeric · challenge · AHL · Reactivity 1.2.4 · 3 marks
    "r1-2-q037": {
      // EN: <p>Yeast ferments glucose: <span class="chem">C6H12O6(s) -> 2C2H5OH(l) + 2CO2(g)</span></p><div class="table-scroll"><table class="data"><caption>Given standard enthalpies of combustion</caption><thead><tr><th scope="col">Substance</th><th scope="col" class="num">Δ<i>H</i><sub>c</sub><sup>⦵</sup> / <span class="unit">kJ mol-1</span></th></tr></thead><tbody><tr><th scope="row"><span class="chem">C6H12O6(s)</span></th><td class="num">−2803</td></tr><tr><th scope="row"><span class="chem">C2H5OH(l)</span></th><td class="num">−1367</td></tr></tbody></table></div><p>Calculate the standard enthalpy change of fermentation, in <span class="unit">kJ mol-1</span>.</p>
      stem: "",
      hints: [
        // EN: What is the enthalpy of combustion of CO<sub>2</sub>? It cannot burn any further.
        "",
        // EN: ΣΔH<sub>c</sub>(reactants) − ΣΔH<sub>c</sub>(products).
        "",
      ],
      // EN: <div class="worked__math">ΣΔ<i>H</i><sub>c</sub>(reactants) = −2803 <span class="unit">kJ mol-1</span></div><div class="worked__math">ΣΔ<i>H</i><sub>c</sub>(products) = 2(−1367) + 2(0) = −2734 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i> = −2803 − (−2734) = <strong>−69 <span class="unit">kJ mol-1</span></strong></div><p>CO<sub>2</sub> is already fully oxidized, so it has no enthalpy of combustion: it counts as zero, just as an element counts as zero in a formation calculation.</p>
      solution: "",
    },

    // ── r1-2-q038 · short · challenge · AHL · Reactivity 1.2.4 · 3 marks
    "r1-2-q038": {
      // EN: <p>Two students find Δ<i>H</i> for <span class="chem">CH4(g) + 2O2(g) -> CO2(g) + 2H2O</span>. Student A uses average bond enthalpies and gets −808 <span class="unit">kJ mol-1</span>. Student B uses standard enthalpies of formation (CO<sub>2</sub> −394, H<sub>2</sub>O(l) −286, CH<sub>4</sub> −75 <span class="unit">kJ mol-1</span>) and gets −891 <span class="unit">kJ mol-1</span>.</p><p>Explain why B’s value is more exothermic, and state which value is more reliable for the standard reaction.</p>
      stem: "",
      hints: [
        // EN: Compare the state of water in each method.
        "",
        // EN: Which data set describes the actual molecules in this reaction?
        "",
      ],
      // EN: <div class="worked__math">Check: ΔH (B) = [−394 + 2(−286)] − [−75] = −966 + 75 = −891 <span class="unit">kJ mol-1</span></div><p>Most of the 83 kJ difference is the energy released as 2 mol of water vapour condenses; the rest comes from using average bond enthalpies. Do not blame heat loss: neither value came from an experiment by these students.</p>
      solution: "",
      // EN: <p>Student B’s calculation has water as a liquid, the standard state at 298 K; bond enthalpies refer to gaseous water. Condensing 2 mol of water vapour releases extra energy, so B’s value is more exothermic. B’s value is also built from data measured for these exact compounds, whereas A’s bond enthalpies are averages over many compounds. So B’s value (−891 kJ mol⁻¹) is more reliable for the standard reaction.</p>
      answer: "",
      markscheme: [
        // EN: B has H<sub>2</sub>O as a liquid (standard state) while bond enthalpies apply to gaseous H<sub>2</sub>O.
        "",
        // EN: Condensation (gas → liquid) releases energy, so the value with liquid water is more exothermic.
        "",
        // EN: B’s value is more reliable: ΔH<sub>f</sub> data are specific to these compounds, while bond enthalpies are averages.
        "",
      ],
    },

    // ── r1-2-q039 · numeric · exam · AHL · Reactivity 1.2.4 · 2 marks
    "r1-2-q039": {
      // EN: <p>Use the given standard enthalpies of combustion to calculate the standard enthalpy change for <span class="chem">C2H4(g) + H2(g) -> C2H6(g)</span>, in <span class="unit">kJ mol-1</span>.</p><div class="table-scroll"><table class="data"><caption>Given standard enthalpies of combustion</caption><thead><tr><th scope="col">Substance</th><th scope="col" class="num">Δ<i>H</i><sub>c</sub><sup>⦵</sup> / <span class="unit">kJ mol-1</span></th></tr></thead><tbody><tr><th scope="row"><span class="chem">C2H4(g)</span></th><td class="num">−1411</td></tr><tr><th scope="row"><span class="chem">H2(g)</span></th><td class="num">−286</td></tr><tr><th scope="row"><span class="chem">C2H6(g)</span></th><td class="num">−1560</td></tr></tbody></table></div>
      stem: "",
      hints: [
        // EN: ΣΔH<sub>c</sub>(reactants) − ΣΔH<sub>c</sub>(products).
        "",
      ],
      // EN: <div class="worked__math">ΣΔ<i>H</i><sub>c</sub>(reactants) = −1411 + (−286) = −1697 <span class="unit">kJ mol-1</span></div><div class="worked__math">ΣΔ<i>H</i><sub>c</sub>(products) = −1560 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i> = −1697 − (−1560) = <strong>−137 <span class="unit">kJ mol-1</span></strong></div><p>Compare: average bond enthalpies give −124 <span class="unit">kJ mol-1</span> for the same reaction. The difference comes from using averages.</p>
      solution: "",
    },

    // ── r1-2-q040 · mcq · foundation · AHL · Reactivity 1.2.5 · 1 mark
    "r1-2-q040": {
      // EN: <p>Which equation represents the lattice enthalpy of magnesium chloride, as defined in the IB data booklet?</p>
      stem: "",
      options: [
        // EN: <span class="chem">MgCl2(s) -> Mg^2+(g) + 2Cl-(g)</span>
        "",
        // EN: <span class="chem">Mg^2+(g) + 2Cl-(g) -> MgCl2(s)</span>
        "",
        // EN: <span class="chem">Mg(s) + Cl2(g) -> MgCl2(s)</span>
        "",
        // EN: <span class="chem">MgCl2(s) -> Mg(g) + 2Cl(g)</span>
        "",
      ],
      hints: [
        // EN: Lattice enthalpy in the booklet is positive. Which process must absorb energy?
        "",
      ],
      // EN: <p>Lattice enthalpy: one mole of a solid ionic compound separated into its gaseous ions. It is always endothermic, e.g. +2540 <span class="unit">kJ mol-1</span> for MgCl<sub>2</sub>.</p>
      solution: "",
      misconception: {
        // EN (option B): This is the reverse process, used in some older textbooks. The booklet defines lattice enthalpy as breaking up the lattice, which is endothermic, so the values are positive.
        "1": "",
        // EN (option C): This is the enthalpy of formation of MgCl<sub>2</sub>.
        "2": "",
        // EN (option D): The lattice separates into gaseous <em>ions</em>, not atoms.
        "3": "",
      },
    },

    // ── r1-2-q041 · mcq · foundation · AHL · Reactivity 1.2.5 · 1 mark
    "r1-2-q041": {
      // EN: <p>In a Born–Haber cycle for sodium chloride, what is the name of the enthalpy change for <span class="chem">Na(s) -> Na(g)</span>?</p>
      stem: "",
      options: [
        // EN: Enthalpy of atomization of sodium
        "",
        // EN: First ionization energy of sodium
        "",
        // EN: Electron affinity of sodium
        "",
        // EN: Lattice enthalpy of sodium
        "",
      ],
      hints: [
        // EN: Solid metal becomes gaseous atoms. What is made?
        "",
      ],
      // EN: <p>Forming one mole of gaseous atoms from an element in its standard state is the enthalpy of atomization. For a metal it is the same as the enthalpy of sublimation.</p>
      solution: "",
      misconception: {
        // EN (option B): No electron is removed here, so it is not an ionization energy. Markschemes do not accept "ionization energy" for other steps.
        "1": "",
        // EN (option C): Electron affinity is about adding an electron to a gaseous atom; no electron changes hand here.
        "2": "",
        // EN (option D): Lattice enthalpy belongs to an ionic compound, not to a metal.
        "3": "",
      },
    },

    // ── r1-2-q042 · mcq · foundation · AHL · Reactivity 1.2.5 · 1 mark
    "r1-2-q042": {
      // EN: <p>The first electron affinity of oxygen is −141 <span class="unit">kJ mol-1</span>. Which statement about the second electron affinity of oxygen, <span class="chem">O-(g) + e- -> O^2-(g)</span>, is correct?</p>
      stem: "",
      options: [
        // EN: It is negative, because oxygen is very electronegative.
        "",
        // EN: It is negative and about twice the first electron affinity.
        "",
        // EN: It is positive, because the electron is added to a negative ion, which repels it.
        "",
        // EN: It is zero, because O<sup>−</sup> already has a stable octet.
        "",
      ],
      hints: [
        // EN: What is the charge on the species receiving the electron?
        "",
      ],
      // EN: <p>Adding a second electron means pushing it onto a negative ion. The repulsion must be overcome, so the process absorbs energy: the second electron affinity of oxygen is +753 <span class="unit">kJ mol-1</span>.</p>
      solution: "",
      misconception: {
        // EN (option A): Electronegativity is about attraction for a shared pair in a bond. Here an electron is being forced onto an ion that is already negative.
        "0": "",
        // EN (option B): Successive electron affinities do not simply double. The second one has the opposite sign: +753 <span class="unit">kJ mol-1</span> in the booklet.
        "1": "",
        // EN (option D): O<sup>−</sup> has 7 outer electrons, not 8. The O<sup>2−</sup> ion is stable in a lattice only because the lattice enthalpy repays the energy.
        "3": "",
      },
    },

    // ── r1-2-q043 · numeric · exam · AHL · Reactivity 1.2.5 · 2 marks
    "r1-2-q043": {
      // EN: <p>Use the data to determine the lattice enthalpy of sodium chloride, in <span class="unit">kJ mol-1</span>.</p><div class="table-scroll"><table class="data"><caption>Data</caption><thead><tr><th scope="col">Enthalpy change</th><th scope="col" class="num">Value / <span class="unit">kJ mol-1</span></th></tr></thead><tbody><tr><th scope="row">Atomization of Na (given)</th><td class="num">+107</td></tr><tr><th scope="row">½ × Cl–Cl bond enthalpy (given)</th><td class="num">+121</td></tr><tr><th scope="row">First ionization energy of Na</th><td class="num">+496</td></tr><tr><th scope="row">First electron affinity of Cl</th><td class="num">−349</td></tr><tr><th scope="row">Enthalpy of formation of NaCl(s) (given)</th><td class="num">−411</td></tr></tbody></table></div>
      stem: "",
      hints: [
        // EN: Going round the cycle: ΔH<sub>f</sub> = atomizations + IE + EA − ΔH<sub>latt</sub>.
        "",
        // EN: Rearrange: ΔH<sub>latt</sub> = (107 + 121 + 496 − 349) − (−411).
        "",
      ],
      // EN: <div class="worked__math">Sum of steps to gaseous ions = 107 + 121 + 496 + (−349) = +375 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i><sub>latt</sub> = 375 − (−411) = <strong>+786 <span class="unit">kJ mol-1</span></strong></div><p>This is close to the booklet value, +790 <span class="unit">kJ mol-1</span>. The small difference arises because the data come from different sources. A negative answer means the lattice enthalpy was treated as the formation of the lattice.</p>
      solution: "",
    },

    // ── r1-2-q044 · numeric · exam · AHL · Reactivity 1.2.5 · 3 marks
    "r1-2-q044": {
      // EN: <p>Use the data to determine the lattice enthalpy of magnesium oxide, in <span class="unit">kJ mol-1</span>.</p><div class="table-scroll"><table class="data"><caption>Data</caption><thead><tr><th scope="col">Enthalpy change</th><th scope="col" class="num">Value / <span class="unit">kJ mol-1</span></th></tr></thead><tbody><tr><th scope="row">Atomization of Mg (given)</th><td class="num">+148</td></tr><tr><th scope="row">½ × O=O bond enthalpy</th><td class="num">+249</td></tr><tr><th scope="row">First ionization energy of Mg</th><td class="num">+738</td></tr><tr><th scope="row">Second ionization energy of Mg (given)</th><td class="num">+1451</td></tr><tr><th scope="row">First electron affinity of O</th><td class="num">−141</td></tr><tr><th scope="row">Second electron affinity of O</th><td class="num">+753</td></tr><tr><th scope="row">Enthalpy of formation of MgO(s) (given)</th><td class="num">−602</td></tr></tbody></table></div>
      stem: "",
      hints: [
        // EN: Both ionization energies of Mg and both electron affinities of O are needed for Mg<sup>2+</sup> and O<sup>2−</sup>.
        "",
        // EN: ΔH<sub>latt</sub> = (sum of steps to gaseous ions) − ΔH<sub>f</sub>.
        "",
      ],
      // EN: <div class="worked__math">Sum = 148 + 249 + 738 + 1451 + (−141) + 753 = +3198 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i><sub>latt</sub> = 3198 − (−602) = <strong>+3800 <span class="unit">kJ mol-1</span></strong></div><p>The booklet lists +3791 <span class="unit">kJ mol-1</span>. Values calculated from data of different sources usually differ by a few kJ mol<sup>−1</sup>.</p>
      solution: "",
    },

    // ── r1-2-q045 · numeric · exam · AHL · Reactivity 1.2.5 · 2 marks
    "r1-2-q045": {
      // EN: <p>Use the data to determine the lattice enthalpy of calcium oxide, in <span class="unit">kJ mol-1</span>.</p><div class="table-scroll"><table class="data"><caption>Data</caption><thead><tr><th scope="col">Enthalpy change</th><th scope="col" class="num">Value / <span class="unit">kJ mol-1</span></th></tr></thead><tbody><tr><th scope="row">Atomization of Ca (given)</th><td class="num">+178</td></tr><tr><th scope="row">½ × O=O bond enthalpy</th><td class="num">+249</td></tr><tr><th scope="row">First ionization energy of Ca</th><td class="num">+590</td></tr><tr><th scope="row">Second ionization energy of Ca (given)</th><td class="num">+1145</td></tr><tr><th scope="row">First electron affinity of O</th><td class="num">−141</td></tr><tr><th scope="row">Second electron affinity of O</th><td class="num">+753</td></tr><tr><th scope="row">Enthalpy of formation of CaO(s) (given)</th><td class="num">−635</td></tr></tbody></table></div>
      stem: "",
      hints: [
        // EN: ΔH<sub>latt</sub> = (sum of the steps to gaseous ions) − ΔH<sub>f</sub>.
        "",
      ],
      // EN: <div class="worked__math">Sum = 178 + 249 + 590 + 1145 + (−141) + 753 = +2774 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i><sub>latt</sub> = 2774 − (−635) = <strong>+3409 <span class="unit">kJ mol-1</span></strong></div><p>The booklet lists +3401 <span class="unit">kJ mol-1</span>; the small difference comes from combining data from different sources.</p>
      solution: "",
    },

    // ── r1-2-q046 · mcq · exam · AHL · Reactivity 1.2.5 · 1 mark
    "r1-2-q046": {
      // EN: <p>Values in <span class="unit">kJ mol-1</span>: atomization of Mg +148 (given); first and second ionization energies of Mg +738 and +1451 (second given); Cl–Cl bond enthalpy 242 (given); first electron affinity of Cl −349; enthalpy of formation of MgCl<sub>2</sub>(s) −641 (given).</p><p>What is the lattice enthalpy of MgCl<sub>2</sub>, in <span class="unit">kJ mol-1</span>?</p>
      stem: "",
      options: [
        // EN: +2522
        "",
        // EN: +2750
        "",
        // EN: +1071
        "",
        // EN: +1240
        "",
      ],
      hints: [
        // EN: Two chloride ions: two atomizations of chlorine (each ½ × 242) and two electron affinities.
        "",
      ],
      // EN: <div class="worked__math">Sum = 148 + 738 + 1451 + 2(121) + 2(−349) = +1881 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i><sub>latt</sub> = 1881 − (−641) = <strong>+2522 <span class="unit">kJ mol-1</span></strong></div><p>The booklet value is +2540 <span class="unit">kJ mol-1</span>. A cycle built from data of different sources rarely closes to better than a few tens of kJ mol<sup>−1</sup> for a large lattice enthalpy.</p>
      solution: "",
      misconception: {
        // EN (option B): You formed only one Cl<sup>−</sup> ion. MgCl<sub>2</sub> needs 2 × ½(242) for atomization and 2 × (−349) for electron affinity.
        "1": "",
        // EN (option C): You left out the second ionization energy. Mg<sup>2+</sup> needs both electrons removed.
        "2": "",
        // EN (option D): You subtracted the enthalpy of formation instead of adding it. ΔH<sub>latt</sub> = (sum of steps) − ΔH<sub>f</sub>, and ΔH<sub>f</sub> is negative.
        "3": "",
      },
    },

    // ── r1-2-q047 · order · exam · AHL · Reactivity 1.2.5 · 2 marks
    "r1-2-q047": {
      // EN: <p>Without using data, put these compounds in order of lattice enthalpy, <strong>smallest first</strong>. Use the charges and sizes of the ions.</p>
      stem: "",
      options: [
        // EN: <span class="chem">KCl</span>
        "",
        // EN: <span class="chem">NaCl</span>
        "",
        // EN: <span class="chem">NaF</span>
        "",
        // EN: <span class="chem">CaO</span>
        "",
        // EN: <span class="chem">MgO</span>
        "",
      ],
      hints: [
        // EN: Charge matters most: the 2+/2− oxides have far larger lattice enthalpies than the 1+/1− halides.
        "",
        // EN: With the same charges, smaller ions are closer together and attract more strongly.
        "",
      ],
      // EN: <p>Booklet values: KCl 720 &lt; NaCl 790 &lt; NaF 930 &lt; CaO 3401 &lt; MgO 3791 <span class="unit">kJ mol-1</span>.</p><p>K<sup>+</sup> is larger than Na<sup>+</sup>, and Cl<sup>−</sup> is larger than F<sup>−</sup>, so the attraction rises from KCl to NaF. The oxides have doubly charged ions, so their lattice enthalpies are about four times larger; Mg<sup>2+</sup> is smaller than Ca<sup>2+</sup>.</p>
      solution: "",
    },

    // ── r1-2-q048 · short · exam · AHL · Reactivity 1.2.5 · 2 marks
    "r1-2-q048": {
      // EN: <p>The lattice enthalpy of MgO is 3791 <span class="unit">kJ mol-1</span> and that of NaCl is 790 <span class="unit">kJ mol-1</span>. Explain the difference.</p>
      stem: "",
      hints: [
        // EN: Two factors decide the strength of the attraction between ions.
        "",
      ],
      // EN: <p>Say <em>ionic</em> radius, not atomic radius: markschemes have insisted on this. "Charge density" is also accepted.</p>
      solution: "",
      // EN: <p>Mg<sup>2+</sup> and O<sup>2−</sup> have twice the charges of Na<sup>+</sup> and Cl<sup>−</sup>, and the Mg<sup>2+</sup> and O<sup>2−</sup> ions are smaller (smaller ionic radii), so they are closer together. Both make the electrostatic attraction between the ions much stronger, so more energy is needed to separate them.</p>
      answer: "",
      markscheme: [
        // EN: Higher ionic charges in MgO (2+ and 2−, compared with 1+ and 1−).
        "",
        // EN: Smaller ionic radii / ions closer together in MgO, so stronger electrostatic attraction (more energy to separate the ions).
        "",
      ],
    },

    // ── r1-2-q049 · multi · foundation · AHL · Reactivity 1.2.5 · 2 marks
    "r1-2-q049": {
      // EN: <p>Which enthalpy changes in the Born–Haber cycle for sodium oxide, <span class="chem">Na2O</span>, are <strong>exothermic</strong> (negative)? Select <strong>all</strong> that apply.</p>
      stem: "",
      options: [
        // EN: Atomization of sodium
        "",
        // EN: First ionization energy of sodium
        "",
        // EN: First electron affinity of oxygen
        "",
        // EN: Second electron affinity of oxygen
        "",
        // EN: Lattice enthalpy of Na<sub>2</sub>O (booklet convention)
        "",
        // EN: Enthalpy of formation of Na<sub>2</sub>O
        "",
      ],
      hints: [
        // EN: Only two steps release energy: one adds an electron to a neutral atom, and one makes the stable compound from its elements.
        "",
      ],
      // EN: <p>Exothermic: the first electron affinity of O (−141 <span class="unit">kJ mol-1</span>) and the enthalpy of formation of Na<sub>2</sub>O. Every other step is endothermic.</p>
      solution: "",
      misconception: {
        // EN (option A): Turning a solid into a gas always needs energy.
        "0": "",
        // EN (option B): Removing an electron from an atom always needs energy.
        "1": "",
        // EN (option D): The second electron is added to a negative ion and is repelled: +753 <span class="unit">kJ mol-1</span>.
        "3": "",
        // EN (option E): In the booklet convention lattice enthalpy is the separation of the lattice, which is endothermic.
        "4": "",
      },
    },

    // ── r1-2-q050 · numeric · challenge · AHL · Reactivity 1.2.5 · 3 marks
    "r1-2-q050": {
      // EN: <p>Use these values (<span class="unit">kJ mol-1</span>) to determine the second electron affinity of oxygen: atomization of Ca +178 (given); ½ × O=O bond enthalpy +249; first and second ionization energies of Ca +590 and +1145 (second given); first electron affinity of O −141; lattice enthalpy of CaO +3401; enthalpy of formation of CaO(s) −635 (given).</p>
      stem: "",
      hints: [
        // EN: Write the cycle equation with the second electron affinity as <i>x</i>: −635 = 178 + 249 + 590 + 1145 − 141 + <i>x</i> − 3401.
        "",
      ],
      // EN: <div class="worked__math">−635 = 178 + 249 + 590 + 1145 + (−141) + <i>x</i> − 3401</div><div class="worked__math">−635 = <i>x</i> − 1380</div><div class="worked__math"><i>x</i> = <strong>+745 <span class="unit">kJ mol-1</span></strong></div><p>Positive, as expected: the electron is added to O<sup>−</sup>, which repels it. The booklet value is +753 <span class="unit">kJ mol-1</span>; data from different sources do not close a cycle exactly.</p>
      solution: "",
    },

    // ── r1-2-q051 · numeric · challenge · AHL · Reactivity 1.2.5 · 3 marks
    "r1-2-q051": {
      // EN: <p>Determine the lattice enthalpy of sodium oxide, <span class="chem">Na2O</span>, in <span class="unit">kJ mol-1</span>, from these values (<span class="unit">kJ mol-1</span>): atomization of Na +107 (given); first ionization energy of Na +496; ½ × O=O bond enthalpy +249; first and second electron affinities of O −141 and +753; enthalpy of formation of Na<sub>2</sub>O(s) −414 (given).</p>
      stem: "",
      hints: [
        // EN: Na<sub>2</sub>O contains two Na<sup>+</sup> ions, so the sodium steps are doubled.
        "",
      ],
      // EN: <div class="worked__math">Sum = 2(107) + 2(496) + 249 + (−141) + 753 = 214 + 992 + 249 − 141 + 753 = +2067 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i><sub>latt</sub> = 2067 − (−414) = <strong>+2481 <span class="unit">kJ mol-1</span></strong></div><p>Forgetting to double the sodium steps gives +1878.</p>
      solution: "",
    },

    // ── r1-2-q052 · numeric · challenge · AHL · Reactivity 1.2.5 · 3 marks
    "r1-2-q052": {
      // EN: <p>Use these values (<span class="unit">kJ mol-1</span>) to determine the first electron affinity of chlorine: atomization of Mg +148 (given); first and second ionization energies of Mg +738 and +1451 (second given); Cl–Cl bond enthalpy 242 (given); lattice enthalpy of MgCl<sub>2</sub> +2540; enthalpy of formation of MgCl<sub>2</sub>(s) −641 (given).</p>
      stem: "",
      hints: [
        // EN: MgCl<sub>2</sub>: two Cl atoms are made (2 × ½ × 242) and two electrons are added, so the electron affinity appears as 2<i>x</i>.
        "",
        // EN: −641 = 148 + 738 + 1451 + 242 + 2<i>x</i> − 2540.
        "",
      ],
      // EN: <div class="worked__math">−641 = 148 + 738 + 1451 + 2(121) + 2<i>x</i> − 2540</div><div class="worked__math">−641 = 2<i>x</i> + 39</div><div class="worked__math">2<i>x</i> = −680, so <i>x</i> = <strong>−340 <span class="unit">kJ mol-1</span></strong></div><p>Forgetting to halve gives −680. The booklet value is −349 <span class="unit">kJ mol-1</span>; the difference comes from combining data from different sources.</p>
      solution: "",
    },

    // ── r1-2-q053 · short · challenge · AHL · Reactivity 1.2.5 · 2 marks
    "r1-2-q053": {
      // EN: <p>Forming Mg<sup>2+</sup>(g) and O<sup>2−</sup>(g) from the elements needs about +3200 <span class="unit">kJ mol-1</span>, mostly for the second ionization energy of Mg and the second electron affinity of O. Use the Born–Haber cycle to explain why MgO still forms exothermically, and why "MgO" made of Mg<sup>+</sup> and O<sup>−</sup> ions does not exist.</p>
      stem: "",
      hints: [
        // EN: Compare the energy put in to make the ions with the energy given out when they come together.
        "",
        // EN: How does the attraction between ions depend on their charges?
        "",
      ],
      // EN: <p>This links Reactivity 1.2.5 to Structure 2.1: lattice enthalpy depends strongly on ionic charge. You are not expected to calculate the lattice enthalpy of the hypothetical compound.</p>
      solution: "",
      // EN: <p>The 2+ and 2− ions attract each other very strongly, so a very large amount of energy is released when the gaseous ions form the lattice (the reverse of the lattice enthalpy, −3791 kJ mol⁻¹). This is larger than the energy needed to make the ions, so ΔH<sub>f</sub> is negative. A lattice of Mg<sup>+</sup> and O<sup>−</sup> ions would save the second IE and second EA, but with only single charges its lattice enthalpy would be far smaller (roughly a quarter), so overall it would be much less stable than Mg<sup>2+</sup>O<sup>2−</sup>.</p>
      answer: "",
      markscheme: [
        // EN: Energy released when the gaseous 2+ and 2− ions form the lattice (−ΔH<sub>latt</sub>, about 3800 kJ mol⁻¹) is greater than the energy needed to form the ions, so ΔH<sub>f</sub> is negative.
        "",
        // EN: With 1+ and 1− charges the lattice enthalpy would be much smaller (weaker attraction), which would not make up for it; so Mg<sup>2+</sup>O<sup>2−</sup> is the more stable compound.
        "",
      ],
    },

  }
});
