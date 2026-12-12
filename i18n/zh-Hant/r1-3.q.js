/* r1-3 — zh-Hant question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('zh-Hant', 'r1-3', {
  questions: {

    // ── r1-3-q001 · mcq · foundation · SL · Reactivity 1.3.1 · 1 mark
    "r1-3-q001": {
      // EN: <p>Which equation shows the <strong>complete</strong> combustion of propane?</p>
      stem: "",
      options: [
        // EN: <span class="chem">C3H8 + 10O2 -> 3CO2 + 4H2O</span>
        "",
        // EN: <span class="chem">C3H8 + 3O2 -> 3CO2 + 4H2</span>
        "",
        // EN: <span class="chem">2C3H8 + 7O2 -> 6CO + 8H2O</span>
        "",
        // EN: <span class="chem">C3H8 + 5O2 -> 3CO2 + 4H2O</span>
        "",
      ],
      hints: [
        // EN: Complete combustion gives only carbon dioxide and water.
        "",
        // EN: Balance C, then H, then count the O atoms needed on the right and halve.
        "",
      ],
      // EN: <p>3 C atoms give 3 <span class="chem">CO2</span>; 8 H atoms give 4 <span class="chem">H2O</span>.</p><div class="worked__math">O atoms on the right = 3 × 2 + 4 = 10, so 5 <span class="chem">O2</span></div><div class="worked__math"><span class="chem">C3H8 + 5O2 -> 3CO2 + 4H2O</span></div>
      solution: "",
      misconception: {
        // EN (option A): You counted oxygen <em>atoms</em> (10) and wrote that as the number of <span class="chem">O2</span> molecules. Each <span class="chem">O2</span> supplies two O atoms, so halve it.
        "0": "",
        // EN (option B): The hydrogen in a fuel is oxidized to water, never released as hydrogen gas. Burning means reacting with oxygen.
        "1": "",
        // EN (option C): This equation is balanced, but the carbon product is carbon monoxide. That is incomplete combustion.
        "2": "",
      },
    },

    // ── r1-3-q002 · numeric · foundation · SL · Reactivity 1.3.1 · 1 mark
    "r1-3-q002": {
      // EN: <p>Pentane, <span class="chem">C5H12</span>, burns completely in oxygen. In the balanced equation with whole-number coefficients and 1 <span class="chem">C5H12</span>, what is the coefficient of <span class="chem">O2</span>?</p>
      stem: "",
      hints: [
        // EN: Products: 5 <span class="chem">CO2</span> and 6 <span class="chem">H2O</span>.
        "",
        // EN: Count the O atoms on the right (5 × 2 + 6) and halve.
        "",
      ],
      // EN: <div class="worked__math"><span class="chem">C5H12 + 8O2 -> 5CO2 + 6H2O</span></div><p>O atoms on the right: 10 + 6 = 16, so 8 <span class="chem">O2</span>.</p>
      solution: "",
    },

    // ── r1-3-q003 · mcq · foundation · SL · Reactivity 1.3.1 · 1 mark
    "r1-3-q003": {
      // EN: <p>Which is the balanced equation for magnesium burning in oxygen?</p>
      stem: "",
      options: [
        // EN: <span class="chem">Mg + O2 -> MgO2</span>
        "",
        // EN: <span class="chem">Mg + O -> MgO</span>
        "",
        // EN: <span class="chem">4Mg + O2 -> 2Mg2O</span>
        "",
        // EN: <span class="chem">2Mg + O2 -> 2MgO</span>
        "",
      ],
      hints: [
        // EN: Work out the formula of the oxide from the ion charges first.
        "",
        // EN: <span class="chem">Mg^2+</span> and <span class="chem">O^2-</span> combine 1 : 1. Then balance the oxygen molecule.
        "",
      ],
      // EN: <p>The oxide is <span class="chem">MgO</span>. One <span class="chem">O2</span> molecule gives two oxide ions, so two Mg are needed.</p><div class="worked__math"><span class="chem">2Mg + O2 -> 2MgO</span></div>
      solution: "",
      misconception: {
        // EN (option A): You balanced by changing the formula of the product. Magnesium oxide is <span class="chem">MgO</span> (<span class="chem">Mg^2+</span> and <span class="chem">O^2-</span>). Balance with coefficients instead.
        "0": "",
        // EN (option B): Oxygen exists as diatomic molecules, <span class="chem">O2</span>, not as single atoms.
        "1": "",
        // EN (option C): Magnesium forms <span class="chem">Mg^2+</span> ions, so its oxide is <span class="chem">MgO</span>, not <span class="chem">Mg2O</span>. <span class="chem">Na2O</span> has this pattern because sodium forms 1+ ions.
        "2": "",
      },
    },

    // ── r1-3-q004 · mcq · exam · SL · Reactivity 1.3.1 · 1 mark
    "r1-3-q004": {
      // EN: <p>Sulfur is burned in a jar of oxygen. Which statement about the main product is correct?</p>
      stem: "",
      options: [
        // EN: It is <span class="chem">SO4^2-</span>, because sulfur forms sulfate when it burns.
        "",
        // EN: It is <span class="chem">SO2</span>, a basic oxide.
        "",
        // EN: It is <span class="chem">H2S</span>, because sulfur reacts with water vapour in the air.
        "",
        // EN: It is <span class="chem">SO2</span>, an acidic oxide.
        "",
      ],
      hints: [
        // EN: Burning an element gives its oxide.
        "",
        // EN: Is sulfur a metal or a non-metal? What kind of oxide does that give?
        "",
      ],
      // EN: <div class="worked__math"><span class="chem">S + O2 -> SO2</span></div><p>Sulfur dioxide is a non-metal oxide, so it is acidic. It is one cause of acid rain (Structure 3.1).</p>
      solution: "",
      misconception: {
        // EN (option A): <span class="chem">SO4^2-</span> is an ion found in solutions and salts. Burning sulfur gives a covalent gas, not an ion.
        "0": "",
        // EN (option B): Non-metal oxides are acidic; it is metal oxides that are basic. <span class="chem">SO2</span> dissolves in water to give an acidic solution.
        "1": "",
        // EN (option C): Combustion is reaction with oxygen. <span class="chem">H2S</span> contains no oxygen and is not formed by burning.
        "2": "",
      },
    },

    // ── r1-3-q005 · numeric · exam · SL · Reactivity 1.3.1 · 1 mark
    "r1-3-q005": {
      // EN: <p>Propan-1-ol, <span class="chem">C3H7OH</span>, burns completely. What is the <strong>sum of all the coefficients</strong> in the balanced equation written with the smallest whole numbers?</p>
      stem: "",
      hints: [
        // EN: Per mole of propan-1-ol: 3 <span class="chem">CO2</span> and 4 <span class="chem">H2O</span>. The fuel brings one O atom.
        "",
        // EN: O atoms from <span class="chem">O2</span> = 6 + 4 − 1 = 9, which is 4.5 <span class="chem">O2</span>. Double everything to clear the half.
        "",
      ],
      // EN: <div class="worked__math"><span class="chem">C3H7OH + 4.5O2 -> 3CO2 + 4H2O</span></div><div class="worked__math"><span class="chem">2C3H7OH + 9O2 -> 6CO2 + 8H2O</span></div><div class="worked__math">sum = 2 + 9 + 6 + 8 = <strong>25</strong></div><p>If you forget the O atom already in the fuel, you get 5 <span class="chem">O2</span> per mole, and the oxygen no longer balances (11 O atoms on the left, 10 on the right).</p>
      solution: "",
    },

    // ── r1-3-q006 · order · exam · SL · Reactivity 1.3.1 · 2 marks
    "r1-3-q006": {
      // EN: <p>Put these steps in order to balance the equation for the complete combustion of an alcohol.</p>
      stem: "",
      options: [
        // EN: Write the formulas: alcohol + <span class="chem">O2</span> → <span class="chem">CO2</span> + <span class="chem">H2O</span>.
        "",
        // EN: Balance carbon: one <span class="chem">CO2</span> for each C atom in the alcohol.
        "",
        // EN: Balance hydrogen: one <span class="chem">H2O</span> for every two H atoms, including the H of the OH group.
        "",
        // EN: Count the O atoms on the right and subtract the O atom already in the alcohol.
        "",
        // EN: Halve the remaining number of O atoms to get the coefficient of <span class="chem">O2</span>, and double everything if it is not a whole number.
        "",
      ],
      hints: [
        // EN: Oxygen appears in more than one place, so it is balanced last.
        "",
        // EN: You cannot work out the oxygen needed until you know how many <span class="chem">CO2</span> and <span class="chem">H2O</span> form.
        "",
      ],
      // EN: <p>Formulas, then C, then H, then O (remembering the O in the fuel), then tidy the coefficients. Balancing oxygen last means you only adjust one coefficient, the one for <span class="chem">O2</span>, at the end.</p>
      solution: "",
    },

    // ── r1-3-q007 · multi · exam · SL · Reactivity 1.3.1 · 1 mark
    "r1-3-q007": {
      // EN: <p>Which of these combustion equations are correctly balanced? Select <strong>all</strong> that apply.</p>
      stem: "",
      options: [
        // EN: <span class="chem">4Na + O2 -> 2Na2O</span>
        "",
        // EN: <span class="chem">C2H5OH + 3O2 -> 2CO2 + 3H2O</span>
        "",
        // EN: <span class="chem">C2H4 + 2O2 -> 2CO2 + 2H2O</span>
        "",
        // EN: <span class="chem">2CH3OH + 3O2 -> 2CO2 + 4H2O</span>
        "",
        // EN: <span class="chem">H2 + O2 -> H2O</span>
        "",
      ],
      hints: [
        // EN: Count every atom of each element on both sides, including the O inside the alcohols.
        "",
        // EN: For <span class="chem">C2H4</span>: how many O atoms are in 2 <span class="chem">CO2</span> and 2 <span class="chem">H2O</span>?
        "",
      ],
      // EN: <p>Sodium: 4 Na and 2 O on each side. Ethanol: 1 + 6 = 7 O on the left, 4 + 3 = 7 on the right. Methanol: 2 + 6 = 8 O on the left, 4 + 4 = 8 on the right.</p><p>Ethene needs <span class="chem">C2H4 + 3O2 -> 2CO2 + 2H2O</span>. Hydrogen needs <span class="chem">2H2 + O2 -> 2H2O</span>.</p>
      solution: "",
      misconception: {
        // EN (option C): Count the O atoms on the right: 2 × 2 + 2 = 6. That needs 3 <span class="chem">O2</span>, not 2.
        "2": "",
        // EN (option E): The left has 2 O atoms and the right has 1. The correct equation is <span class="chem">2H2 + O2 -> 2H2O</span>.
        "4": "",
      },
    },

    // ── r1-3-q008 · short · foundation · SL · Reactivity 1.3.1 · 2 marks
    "r1-3-q008": {
      // EN: <p>Hexane, <span class="chem">C6H14</span>, is a component of petrol. Deduce the equation for its complete combustion.</p>
      stem: "",
      hints: [
        // EN: 6 C atoms and 14 H atoms: how many <span class="chem">CO2</span> and <span class="chem">H2O</span>?
        "",
        // EN: O atoms on the right = 12 + 7 = 19. Half of 19 is not a whole number; that is allowed, or double everything.
        "",
      ],
      // EN: <div class="worked__math"><span class="chem">C6H14 + 9.5O2 -> 6CO2 + 7H2O</span></div><div class="worked__math"><span class="chem">2C6H14 + 19O2 -> 12CO2 + 14H2O</span></div>
      solution: "",
      // EN: <p><span class="chem">C6H14 + 9.5O2 -> 6CO2 + 7H2O</span>, or <span class="chem">2C6H14 + 19O2 -> 12CO2 + 14H2O</span>.</p>
      answer: "",
      markscheme: [
        // EN: Correct formulas of reactants and products: <span class="chem">C6H14</span>, <span class="chem">O2</span>, <span class="chem">CO2</span>, <span class="chem">H2O</span>.
        "",
        // EN: Correctly balanced (19/2 or 9.5 <span class="chem">O2</span> per <span class="chem">C6H14</span>, or doubled).
        "",
      ],
    },

    // ── r1-3-q009 · mcq · foundation · SL · Reactivity 1.3.2 · 1 mark
    "r1-3-q009": {
      // EN: <p>A hydrocarbon burns in a <strong>limited</strong> supply of oxygen. Which list contains only substances that can be products?</p>
      stem: "",
      options: [
        // EN: <span class="chem">CO2</span> and <span class="chem">H2</span> only
        "",
        // EN: <span class="chem">CO</span>, <span class="chem">C</span> and <span class="chem">H2O</span>
        "",
        // EN: <span class="chem">CO</span>, <span class="chem">C</span> and <span class="chem">H2</span>
        "",
        // EN: <span class="chem">CO</span>, <span class="chem">H2O</span> and <span class="chem">O3</span>
        "",
      ],
      hints: [
        // EN: With too little oxygen, carbon is only partly oxidized. What can it become?
        "",
        // EN: What always happens to the hydrogen atoms in a fuel?
        "",
      ],
      // EN: <p>Carbon can end up as <span class="chem">CO2</span>, <span class="chem">CO</span> or <span class="chem">C</span> (soot), depending on the oxygen available. The hydrogen always forms <span class="chem">H2O</span>.</p>
      solution: "",
      misconception: {
        // EN (option A): Hydrogen gas is not a combustion product. With limited oxygen, some carbon forms CO or C rather than <span class="chem">CO2</span>.
        "0": "",
        // EN (option C): Hydrogen in the fuel still forms water. Hydrogen is more easily oxidized than carbon, so it is the carbon that runs short of oxygen.
        "2": "",
        // EN (option D): Ozone is not made by burning fuels. You may be mixing up incomplete combustion with ozone in the upper atmosphere.
        "3": "",
      },
    },

    // ── r1-3-q010 · mcq · foundation · SL · Reactivity 1.3.2 · 1 mark
    "r1-3-q010": {
      // EN: <p>Why is carbon monoxide from a faulty gas heater dangerous to people in the room?</p>
      stem: "",
      options: [
        // EN: It binds to haemoglobin and reduces the amount of oxygen the blood can carry.
        "",
        // EN: It dissolves in rain to form an acid.
        "",
        // EN: It absorbs infrared radiation and warms the room.
        "",
        // EN: It destroys ozone and lets ultraviolet radiation in.
        "",
      ],
      hints: [
        // EN: Think about what carries oxygen around the body.
        "",
        // EN: CO is toxic because of what it does in the blood, not because of anything it does to the air.
        "",
      ],
      // EN: <p>Carbon monoxide combines with haemoglobin more strongly than oxygen does, so less oxygen is carried to the body’s cells. It is colourless and odourless, so people do not notice it.</p>
      solution: "",
      misconception: {
        // EN (option B): Carbon monoxide is not an acidic oxide in this sense, and acid rain does not harm people indoors. The danger is to the blood.
        "1": "",
        // EN (option C): Absorbing infrared is a property of greenhouse gases. It does not explain why CO is poisonous.
        "2": "",
        // EN (option D): Ozone depletion is caused by CFCs high in the atmosphere. It has nothing to do with CO in a room.
        "3": "",
      },
    },

    // ── r1-3-q011 · numeric · exam · SL · Reactivity 1.3.2 · 1 mark
    "r1-3-q011": {
      // EN: <p>Butane, <span class="chem">C4H10</span>, burns in a limited supply of air, and the only carbon product is carbon monoxide. How many moles of <span class="chem">O2</span> react with 1 mol of butane?</p>
      stem: "",
      hints: [
        // EN: Products: 4 CO and 5 <span class="chem">H2O</span>.
        "",
        // EN: Count the O atoms in the products and halve.
        "",
      ],
      // EN: <div class="worked__math"><span class="chem">C4H10 + 4.5O2 -> 4CO + 5H2O</span></div><p>O atoms on the right: 4 + 5 = 9, so 4.5 mol of <span class="chem">O2</span> (or <span class="chem">2C4H10 + 9O2 -> 8CO + 10H2O</span>). Complete combustion would need 6.5 mol.</p>
      solution: "",
    },

    // ── r1-3-q012 · mcq · exam · SL · Reactivity 1.3.2 · 1 mark
    "r1-3-q012": {
      // EN: <p>Which equation shows the incomplete combustion of ethanol in which the only carbon product is carbon (soot)?</p>
      stem: "",
      options: [
        // EN: <span class="chem">C2H5OH + 2O2 -> 2CO + 3H2O</span>
        "",
        // EN: <span class="chem">C2H5OH + O2 -> 2C + 3H2O</span>
        "",
        // EN: <span class="chem">C2H5OH + 1.5O2 -> 2C + 3H2O</span>
        "",
        // EN: <span class="chem">C2H5OH -> 2C + 2H2 + H2O</span>
        "",
      ],
      hints: [
        // EN: 2 C and 3 <span class="chem">H2O</span> on the right. How many O atoms is that?
        "",
        // EN: Subtract the O atom in <span class="chem">C2H5OH</span> before you work out the <span class="chem">O2</span>.
        "",
      ],
      // EN: <div class="worked__math">O atoms on the right = 3; O in ethanol = 1; needed from <span class="chem">O2</span> = 2</div><div class="worked__math"><span class="chem">C2H5OH + O2 -> 2C + 3H2O</span></div>
      solution: "",
      misconception: {
        // EN (option A): This is balanced, but the carbon product is carbon monoxide, not carbon.
        "0": "",
        // EN (option C): You forgot the O atom already in the ethanol. The right side has 3 O atoms; the fuel brings 1, so only 2 O atoms (one <span class="chem">O2</span>) are needed.
        "2": "",
        // EN (option D): With no oxygen this is not combustion at all, and hydrogen gas is not a product of burning.
        "3": "",
      },
    },

    // ── r1-3-q013 · short · exam · SL · Reactivity 1.3.2 · 2 marks
    "r1-3-q013": {
      // EN: <p>Outline <strong>two</strong> harmful effects of the incomplete combustion of a fuel in a home heating boiler.</p>
      stem: "",
      hints: [
        // EN: Name the two products that form instead of <span class="chem">CO2</span>.
        "",
        // EN: For each, say what harm it does. Be specific: “toxic because …”.
        "",
      ],
      // EN: <p>Any two of: carbon monoxide poisoning (binds haemoglobin); soot particles harming the lungs or blocking and blackening the boiler; less energy released, so more fuel used. “It pollutes” alone does not score.</p>
      solution: "",
      // EN: <p>Carbon monoxide is produced, which is toxic: it binds to haemoglobin and reduces the oxygen carried in the blood. Soot (carbon particles) is produced, which can be breathed in and damage the lungs, and which blackens and blocks the boiler. Less energy is released per gram of fuel, so fuel is wasted.</p>
      answer: "",
      markscheme: [
        // EN: CO is toxic / binds to haemoglobin / reduces oxygen transport in the blood.
        "",
        // EN: Soot / carbon particulates cause respiratory problems / blacken surfaces / reduce efficiency of the boiler.
        "",
        // EN: Less energy released per unit of fuel / fuel wasted (accept as one of the two effects).
        "",
      ],
    },

    // ── r1-3-q014 · multi · exam · SL · Reactivity 1.3.2 · 1 mark
    "r1-3-q014": {
      // EN: <p>Which conditions make incomplete combustion <strong>more</strong> likely? Select <strong>all</strong> that apply.</p>
      stem: "",
      options: [
        // EN: Closing the air hole of a Bunsen burner.
        "",
        // EN: Burning a fuel whose molecules contain a high proportion of carbon compared with hydrogen.
        "",
        // EN: Burning methane with a large excess of air.
        "",
        // EN: Burning a solid fuel such as coal in a closed stove with little ventilation.
        "",
        // EN: Burning hydrogen gas in a limited supply of air.
        "",
      ],
      hints: [
        // EN: Incomplete combustion happens when the carbon in a fuel does not get enough oxygen.
        "",
        // EN: Think about the oxygen supply, and about how much carbon the fuel has to oxidize.
        "",
      ],
      // EN: <p>Less oxygen (closed air hole, poor ventilation) and more carbon to oxidize (fuels rich in carbon, such as coal or long-chain hydrocarbons) both favour CO and soot. Hydrogen has no carbon, so it cannot burn “incompletely” in this sense.</p>
      solution: "",
      misconception: {
        // EN (option C): Excess air supplies more than enough oxygen, which favours complete combustion.
        "2": "",
        // EN (option E): Hydrogen contains no carbon, so it cannot form CO or soot. Its only combustion product is water.
        "4": "",
      },
    },

    // ── r1-3-q015 · numeric · challenge · SL · Reactivity 1.3.2 · 2 marks
    "r1-3-q015": {
      // EN: <p>Use these given enthalpy changes:</p><p><span class="chem">C3H8(g) + 5O2(g) -> 3CO2(g) + 4H2O(l)</span> &nbsp; Δ<i>H</i> = −2219 <span class="unit">kJ mol-1</span></p><p><span class="chem">CO(g) + 0.5O2(g) -> CO2(g)</span> &nbsp; Δ<i>H</i> = −283 <span class="unit">kJ mol-1</span></p><p>Calculate Δ<i>H</i>, in <span class="unit">kJ mol-1</span>, for the incomplete combustion <span class="chem">C3H8(g) + 3.5O2(g) -> 3CO(g) + 4H2O(l)</span>.</p>
      stem: "",
      hints: [
        // EN: Hess’s law: go from propane to <span class="chem">CO2</span> (first equation), then turn 3 <span class="chem">CO2</span> back into 3 CO.
        "",
        // EN: Reverse the second equation and multiply it by 3: Δ<i>H</i> = 3 × (+283).
        "",
      ],
      // EN: <div class="worked__math">Δ<i>H</i> = −2219 + 3 × (+283)</div><div class="worked__math">Δ<i>H</i> = −2219 + 849 = <strong>−1370 <span class="unit">kJ mol-1</span></strong></div><p>So burning propane only to CO releases 1370 kJ instead of 2219 kJ per mole: about 38% of the energy is wasted. Named slips: −3068 (added 3 × −283 instead of reversing), −1936 (did not multiply by 3).</p>
      solution: "",
    },

    // ── r1-3-q016 · short · challenge · SL · Reactivity 1.3.2 · 3 marks
    "r1-3-q016": {
      // EN: <p>A student measures the enthalpy of combustion of hexane with a spirit burner under a copper can of water. The flame is yellow and a black deposit forms on the bottom of the can.</p><p>Explain how these observations help to account for the measured value being much less exothermic than the data booklet value.</p>
      stem: "",
      hints: [
        // EN: What is the black deposit, and what does it tell you about the oxygen supply?
        "",
        // EN: Which process is the booklet value for? And what does a layer of soot do to heat flowing into the can?
        "",
      ],
      // EN: <p>Link each observation to the energy. Incomplete combustion releases less energy than complete combustion (the definition of Δ<i>H</i><sub>c</sub> assumes complete combustion), and soot is a poor conductor of heat. The other usual reason, heat lost to the surroundings, is not what these observations show.</p>
      solution: "",
      // EN: <p>The yellow flame and black deposit (soot, carbon) show that combustion is incomplete. Some carbon forms C or CO instead of CO<sub>2</sub>, so less energy is released per mole of hexane than in complete combustion, which the booklet value refers to. The soot layer also insulates the can, so less of the heat that is released reaches the water. Both make the temperature rise, and so the calculated |Δ<i>H</i>|, too small.</p>
      answer: "",
      markscheme: [
        // EN: Black deposit / yellow flame shows incomplete combustion (carbon / soot, and probably CO, formed).
        "",
        // EN: Less energy released per mole of fuel than for complete combustion, which the booklet ΔHc refers to.
        "",
        // EN: Soot on the can reduces heat transfer to the water / so ΔT and calculated ΔH are smaller in magnitude.
        "",
      ],
    },

    // ── r1-3-q017 · mcq · foundation · SL · Reactivity 1.3.3 · 1 mark
    "r1-3-q017": {
      // EN: <p>Which of these is <strong>not</strong> a fossil fuel?</p>
      stem: "",
      options: [
        // EN: coal
        "",
        // EN: natural gas
        "",
        // EN: crude oil
        "",
        // EN: ethanol made by fermenting sugar cane
        "",
      ],
      hints: [
        // EN: The three fossil fuels named in the guide are coal, crude oil and natural gas.
        "",
        // EN: How long ago was the carbon in each fuel taken from the air?
        "",
      ],
      // EN: <p>Ethanol from sugar cane is a biofuel: the carbon was fixed by photosynthesis within the last year or so. Fossil fuels formed over millions of years.</p>
      solution: "",
      misconception: {
        // EN (option A): Coal formed from plant remains over millions of years, so it is a fossil fuel.
        "0": "",
        // EN (option B): Natural gas (mostly methane) formed underground over millions of years, so it is a fossil fuel.
        "1": "",
        // EN (option C): Crude oil formed from marine organisms over millions of years, so it is a fossil fuel.
        "2": "",
      },
    },

    // ── r1-3-q018 · numeric · foundation · SL · Reactivity 1.3.3 · 1 mark
    "r1-3-q018": {
      // EN: <p>Methane has <i>ΔH</i><sub>c</sub> = −891 <span class="unit">kJ mol-1</span>. Calculate the energy released, in <span class="unit">kJ g-1</span>, when 1 g of methane burns completely. (<i>A</i><sub>r</sub>: C 12.01, H 1.01)</p>
      stem: "",
      hints: [
        // EN: Find the molar mass of <span class="chem">CH4</span>.
        "",
        // EN: Divide the energy per mole by the mass per mole: 891 ÷ 16.05.
        "",
      ],
      // EN: <div class="worked__math"><i>M</i>(CH<sub>4</sub>) = 12.01 + 4(1.01) = 16.05 <span class="unit">g mol-1</span></div><div class="worked__math">energy per gram = 891 ÷ 16.05 = <strong>55.5 <span class="unit">kJ g-1</span></strong></div><p>Named slip: 891 × 16.05 = 14 300 has units kJ g mol<sup>−2</sup>, which makes no sense. Check the units cancel to kJ g<sup>−1</sup>.</p>
      solution: "",
    },

    // ── r1-3-q019 · mcq · foundation · SL · Reactivity 1.3.3 · 1 mark
    "r1-3-q019": {
      // EN: <p>Which statement best describes how carbon dioxide contributes to the greenhouse effect?</p>
      stem: "",
      options: [
        // EN: It absorbs ultraviolet radiation from the Sun before it reaches the Earth.
        "",
        // EN: It absorbs infrared radiation emitted by the Earth’s surface and re-emits some of it back towards the surface.
        "",
        // EN: It destroys ozone, so more radiation reaches the surface.
        "",
        // EN: It reflects visible sunlight back down to the Earth.
        "",
      ],
      hints: [
        // EN: The Sun’s light warms the surface. In what form does the warm surface give off energy?
        "",
        // EN: Greenhouse gases absorb that radiation on its way out.
        "",
      ],
      // EN: <p>The surface emits infrared radiation. CO<sub>2</sub> absorbs some of it and re-emits it in all directions, including back to the surface, so the lower atmosphere is warmer. More CO<sub>2</sub> means more infrared absorbed.</p>
      solution: "",
      misconception: {
        // EN (option A): Absorbing UV on the way in is what ozone does. The greenhouse effect is about infrared radiation leaving the warm surface.
        "0": "",
        // EN (option C): That is ozone depletion, caused by CFCs. It is a different problem from the greenhouse effect.
        "2": "",
        // EN (option D): Visible sunlight passes through CO<sub>2</sub>. What CO<sub>2</sub> absorbs is the infrared given off by the surface.
        "3": "",
      },
    },

    // ── r1-3-q020 · numeric · exam · SL · Reactivity 1.3.3 · 2 marks
    "r1-3-q020": {
      // EN: <p>Propane, <span class="chem">C3H8</span>, has <i>ΔH</i><sub>c</sub> = −2219 <span class="unit">kJ mol-1</span>. Calculate the mass of <span class="chem">CO2</span>, in g, released for every 1000 kJ of energy when propane burns completely. (<i>M</i>(CO<sub>2</sub>) = 44.01 <span class="unit">g mol-1</span>)</p>
      stem: "",
      hints: [
        // EN: Write the complete combustion equation. How many moles of <span class="chem">CO2</span> come from 1 mol of propane?
        "",
        // EN: 3 × 44.01 g of CO<sub>2</sub> come with 2219 kJ. Scale to 1000 kJ.
        "",
      ],
      // EN: <div class="worked__math"><span class="chem">C3H8 + 5O2 -> 3CO2 + 4H2O</span></div><div class="worked__math">mass of CO<sub>2</sub> per mol of propane = 3 × 44.01 = 132.03 g</div><div class="worked__math">per 1000 kJ = 132.03 × 1000 ÷ 2219 = <strong>59.5 g</strong></div><p>Named slip: 19.8 g uses 1 mol of CO<sub>2</sub> per mole of propane instead of 3.</p>
      solution: "",
    },

    // ── r1-3-q021 · mcq · exam · SL · Reactivity 1.3.3 · 1 mark
    "r1-3-q021": {
      // EN: <p>Given enthalpies of combustion (<span class="unit">kJ mol-1</span>): methane <span class="chem">CH4</span> −891; octane <span class="chem">C8H18</span> −5470; carbon <span class="chem">C</span> −394; ethanol <span class="chem">C2H5OH</span> −1367.</p><p>Which fuel releases the <strong>least</strong> carbon dioxide for each kJ of energy released?</p>
      stem: "",
      options: [
        // EN: methane
        "",
        // EN: octane
        "",
        // EN: carbon
        "",
        // EN: ethanol
        "",
      ],
      hints: [
        // EN: For each fuel, divide the moles of CO<sub>2</sub> formed per mole of fuel by the energy released per mole.
        "",
        // EN: Methane: 1 ÷ 891. Octane: 8 ÷ 5470. Carbon: 1 ÷ 394. Ethanol: 2 ÷ 1367.
        "",
      ],
      // EN: <div class="worked__math">CH<sub>4</sub>: 1 ÷ 891 = 1.12 × 10<sup>−3</sup> mol kJ<sup>−1</sup></div><div class="worked__math">C<sub>8</sub>H<sub>18</sub>: 8 ÷ 5470 = 1.46 × 10<sup>−3</sup> mol kJ<sup>−1</sup></div><div class="worked__math">C: 1 ÷ 394 = 2.54 × 10<sup>−3</sup> mol kJ<sup>−1</sup></div><div class="worked__math">C<sub>2</sub>H<sub>5</sub>OH: 2 ÷ 1367 = 1.46 × 10<sup>−3</sup> mol kJ<sup>−1</sup></div><p>Methane releases the least CO<sub>2</sub> per kJ, because it has the most hydrogen per carbon atom.</p>
      solution: "",
      misconception: {
        // EN (option B): Octane has the largest Δ<i>H</i><sub>c</sub> per mole, but it also makes 8 mol of CO<sub>2</sub> per mole: 8 ÷ 5470 = 1.46 × 10<sup>−3</sup> mol kJ<sup>−1</sup>, more than methane.
        "1": "",
        // EN (option C): Carbon gives 1 mol of CO<sub>2</sub> for only 394 kJ: the <em>most</em> CO<sub>2</sub> per kJ of these fuels.
        "2": "",
        // EN (option D): Ethanol is a biofuel, but burning it still releases CO<sub>2</sub>: 2 ÷ 1367 = 1.46 × 10<sup>−3</sup> mol kJ<sup>−1</sup>, more than methane.
        "3": "",
      },
    },

    // ── r1-3-q022 · short · exam · SL · Reactivity 1.3.3 · 4 marks
    "r1-3-q022": {
      // EN: <p>A country is deciding whether to build a new power station that burns coal or one that burns natural gas.</p><p>Evaluate the two fuels for this purpose.</p>
      stem: "",
      hints: [
        // EN: Compare CO<sub>2</sub> per unit of energy, incomplete combustion, and other pollutants.
        "",
        // EN: “Evaluate” needs strengths and limitations of each, and a conclusion.
        "",
      ],
      // EN: <p>Any four points from the markscheme. A top answer uses a number (CO<sub>2</sub> per MJ or energy per gram), covers both fuels on both sides, and ends with a reasoned judgement.</p>
      solution: "",
      // EN: <p>Natural gas releases less CO<sub>2</sub> per unit of energy (about 49 g MJ<sup>−1</sup> against about 112 g MJ<sup>−1</sup> for carbon), so it adds less to the enhanced greenhouse effect. It burns more completely (less CO and soot) and contains little sulfur, so less <span class="chem">SO2</span> and acid rain. It releases more energy per gram. However, gas reserves may be smaller or must be imported; leaks of unburned methane are a strong greenhouse gas; and gas needs pipelines or liquefaction. Coal has large reserves, is cheap and easy to store, but releases the most CO<sub>2</sub> per unit of energy, plus SO<sub>2</sub>, soot and ash, and mining damages land. On balance, gas is the better choice for the environment, although it is still a non-renewable fossil fuel that releases CO<sub>2</sub>.</p>
      answer: "",
      markscheme: [
        // EN: Natural gas releases less CO₂ per unit of energy than coal (methane has more H per C).
        "",
        // EN: Coal burns incompletely more easily / produces more soot and CO; and/or coal releases SO₂ (acid rain) and ash.
        "",
        // EN: An advantage of coal: large reserves / cheap / easy to store and transport as a solid.
        "",
        // EN: A disadvantage of gas: methane leaks are a greenhouse gas / needs pipelines or liquefaction / supply security. Both non-renewable.
        "",
        // EN: A judgement (for example: gas is less harmful, but both add CO₂).
        "",
      ],
    },

    // ── r1-3-q023 · multi · exam · SL · Reactivity 1.3.3 · 1 mark
    "r1-3-q023": {
      // EN: <p>Which statements about crude oil and the fuels made from it are correct? Select <strong>all</strong> that apply.</p>
      stem: "",
      options: [
        // EN: Crude oil is a mixture of hydrocarbons.
        "",
        // EN: Crude oil is renewable, because it is still forming today.
        "",
        // EN: Liquid fuels made from it, such as petrol, are easy to transport and store.
        "",
        // EN: When its fuels burn completely, the products are carbon dioxide and water.
        "",
        // EN: Fuels from crude oil can never contain sulfur compounds.
        "",
      ],
      hints: [
        // EN: Renewable means replaced as fast as it is used.
        "",
        // EN: Crude oil formed from living things, which contain more elements than just C and H.
        "",
      ],
      // EN: <p>Crude oil is a hydrocarbon mixture; its liquid fuels are convenient to store and move; complete combustion gives CO<sub>2</sub> and H<sub>2</sub>O. It is non-renewable and can contain sulfur.</p>
      solution: "",
      misconception: {
        // EN (option B): It forms over millions of years, far slower than we use it, so it is non-renewable.
        "1": "",
        // EN (option E): Crude oil can contain sulfur compounds; burning them releases sulfur dioxide unless the sulfur is removed first.
        "4": "",
      },
    },

    // ── r1-3-q024 · numeric · exam · SL · Reactivity 1.3.3 · 2 marks
    "r1-3-q024": {
      // EN: <p>Calculate the mass of carbon dioxide, in kg, produced when 1.00 kg of octane, <span class="chem">C8H18</span>, burns completely. (<i>A</i><sub>r</sub>: C 12.01, H 1.01, O 16.00)</p>
      stem: "",
      hints: [
        // EN: Find the amount of octane in 1000 g. <i>M</i>(C<sub>8</sub>H<sub>18</sub>) = 114.26 <span class="unit">g mol-1</span>.
        "",
        // EN: Each mole of octane gives 8 mol of <span class="chem">CO2</span> (44.01 <span class="unit">g mol-1</span>).
        "",
      ],
      // EN: <div class="worked__math"><i>n</i>(C<sub>8</sub>H<sub>18</sub>) = 1000 g ÷ 114.26 <span class="unit">g mol-1</span> = 8.7520 mol</div><div class="worked__math"><i>n</i>(CO<sub>2</sub>) = 8 × 8.7520 = 70.016 mol</div><div class="worked__math"><i>m</i>(CO<sub>2</sub>) = 70.016 × 44.01 = 3081 g = <strong>3.08 kg</strong></div><p>The CO<sub>2</sub> weighs about three times as much as the fuel, because each C atom (12) picks up two O atoms (32).</p>
      solution: "",
    },

    // ── r1-3-q025 · numeric · challenge · SL · Reactivity 1.3.3 · 2 marks
    "r1-3-q025": {
      // EN: <p>Treat coal as pure carbon (<i>ΔH</i><sub>c</sub> = −394 <span class="unit">kJ mol-1</span>) and natural gas as methane (<i>ΔH</i><sub>c</sub> = −891 <span class="unit">kJ mol-1</span>).</p><p>A power station switches from coal to natural gas and keeps its energy output the same. By what factor does the mass of CO<sub>2</sub> it releases <strong>decrease</strong>? (That is, CO<sub>2</sub> from coal ÷ CO<sub>2</sub> from gas.)</p>
      stem: "",
      hints: [
        // EN: Both fuels give 1 mol of CO<sub>2</sub> per mole burned. So compare the moles of fuel needed for the same energy.
        "",
        // EN: For 1 kJ: coal needs 1/394 mol, methane needs 1/891 mol. Divide.
        "",
      ],
      // EN: <div class="worked__math">mol CO<sub>2</sub> per kJ: coal 1 ÷ 394; methane 1 ÷ 891</div><div class="worked__math">factor = (1 ÷ 394) ÷ (1 ÷ 891) = 891 ÷ 394 = <strong>2.26</strong></div><p>The CO<sub>2</sub> released falls to less than half. Named slip: 394 ÷ 891 = 0.442 is the fraction remaining, not the factor of decrease.</p>
      solution: "",
    },

    // ── r1-3-q026 · short · challenge · SL · Reactivity 1.3.3 · 3 marks
    "r1-3-q026": {
      // EN: <p>Methane releases 55.5 <span class="unit">kJ g-1</span> and octane 47.9 <span class="unit">kJ g-1</span> when they burn completely. Yet most cars run on petrol (mainly octane-like hydrocarbons), not on methane.</p><p>Suggest reasons for this, and state one environmental advantage methane would have.</p>
      stem: "",
      hints: [
        // EN: Energy per gram is not the only thing that matters in a vehicle. What about the space the fuel takes up?
        "",
        // EN: What state is each fuel in at room temperature? How does that affect energy per dm<sup>3</sup>?
        "",
      ],
      // EN: <p>Energy per volume matters for a vehicle with a limited tank. A gas has a tiny density at normal pressure, so its energy per dm<sup>3</sup> is about a thousand times smaller than a liquid’s. Methane’s advantage is environmental: less CO<sub>2</sub> per MJ (49 against 64 g MJ<sup>−1</sup>) and cleaner burning.</p>
      solution: "",
      // EN: <p>Methane is a gas at room temperature, so one dm<sup>3</sup> holds very little mass and therefore little energy (about 36 kJ dm<sup>−3</sup> at 298 K and 100 kPa, against about 34 000 kJ dm<sup>−3</sup> for liquid octane). A car would need a very large tank, or the gas must be compressed in heavy high-pressure tanks. Liquids are easy to pump, store and carry, and the supply network for petrol already exists. Advantage of methane: it releases less CO<sub>2</sub> per unit of energy (more H per C) and burns more completely, giving less CO and soot.</p>
      answer: "",
      markscheme: [
        // EN: Methane is a gas / has a low density, so little energy per unit volume.
        "",
        // EN: It would need large tanks or compression / liquefaction (heavy pressure tanks, safety); liquids are easy to store, pump and transport / existing infrastructure.
        "",
        // EN: Methane releases less CO₂ per kJ / burns more completely (less CO or soot).
        "",
      ],
    },

    // ── r1-3-q027 · order · exam · SL · Reactivity 1.3.3 · 1 mark
    "r1-3-q027": {
      // EN: <p>Given <i>ΔH</i><sub>c</sub> values (<span class="unit">kJ mol-1</span>): <span class="chem">CH4</span> −891, <span class="chem">C3H8</span> −2219, <span class="chem">C8H18</span> −5470, <span class="chem">C</span> −394.</p><p>Put the fuels in order of the mass of CO<sub>2</sub> released per kJ of energy, <strong>smallest first</strong>.</p>
      stem: "",
      options: [
        // EN: methane, <span class="chem">CH4</span>
        "",
        // EN: propane, <span class="chem">C3H8</span>
        "",
        // EN: octane, <span class="chem">C8H18</span>
        "",
        // EN: carbon (as a model of coal), <span class="chem">C</span>
        "",
      ],
      hints: [
        // EN: Work out mol CO<sub>2</sub> ÷ energy released for each fuel.
        "",
        // EN: Methane 1/891, propane 3/2219, octane 8/5470, carbon 1/394.
        "",
      ],
      // EN: <div class="worked__math">CH<sub>4</sub> 1.12, C<sub>3</sub>H<sub>8</sub> 1.35, C<sub>8</sub>H<sub>18</sub> 1.46, C 2.54 (× 10<sup>−3</sup> mol CO<sub>2</sub> kJ<sup>−1</sup>)</div><p>As the ratio of H to C falls (4, 2.67, 2.25, 0), the CO<sub>2</sub> per kJ rises.</p>
      solution: "",
    },

    // ── r1-3-q043 · numeric · foundation · SL · Reactivity 1.3.3 · 1 mark
    "r1-3-q043": {
      // EN: <p>Ethanol has <i>ΔH</i><sub>c</sub> = −1367 <span class="unit">kJ mol-1</span> and <i>M</i> = 46.08 <span class="unit">g mol-1</span>. Calculate the energy released per gram of ethanol.</p>
      stem: "",
      hints: [
        // EN: Energy per gram = energy per mole ÷ mass per mole.
        "",
        // EN: 1367 ÷ 46.08.
        "",
      ],
      // EN: <div class="worked__math">energy per gram = 1367 ÷ 46.08 = <strong>29.7 <span class="unit">kJ g-1</span></strong></div><p>Less than octane (47.9 <span class="unit">kJ g-1</span>): ethanol already contains oxygen, so it is partly oxidized before it burns.</p>
      solution: "",
    },

    // ── r1-3-q028 · mcq · foundation · SL · Reactivity 1.3.4 · 1 mark
    "r1-3-q028": {
      // EN: <p>Which is the balanced equation for photosynthesis?</p>
      stem: "",
      options: [
        // EN: <span class="chem">6CO2 + 6H2O -> C6H12O6 + 6O2</span>
        "",
        // EN: <span class="chem">6CO + 6H2O -> C6H12O6 + 3O2</span>
        "",
        // EN: <span class="chem">C6H12O6 + 6O2 -> 6CO2 + 6H2O</span>
        "",
        // EN: <span class="chem">6CO2 + 6H2O -> C6H12O6 + 3O2</span>
        "",
      ],
      hints: [
        // EN: Plants take in carbon dioxide and water and release oxygen.
        "",
        // EN: Check that the oxygen atoms balance.
        "",
      ],
      // EN: <div class="worked__math"><span class="chem">6CO2 + 6H2O -> C6H12O6 + 6O2</span></div><p>Light energy is absorbed: photosynthesis is endothermic.</p>
      solution: "",
      misconception: {
        // EN (option B): Plants fix carbon dioxide, not carbon monoxide. The reactants of photosynthesis are <span class="chem">CO2</span> and <span class="chem">H2O</span>.
        "1": "",
        // EN (option C): This is the reverse: respiration (or the combustion of glucose). Photosynthesis uses carbon dioxide and water.
        "2": "",
        // EN (option D): Count the O atoms: 12 + 6 = 18 on the left, but 6 + 6 = 12 on the right. Six <span class="chem">O2</span> are released.
        "3": "",
      },
    },

    // ── r1-3-q029 · mcq · foundation · SL · Reactivity 1.3.4 · 1 mark
    "r1-3-q029": {
      // EN: <p>What is meant by a <strong>renewable</strong> energy source?</p>
      stem: "",
      options: [
        // EN: A source that is replaced naturally at least as fast as it is used.
        "",
        // EN: A source that produces no carbon dioxide.
        "",
        // EN: Any fuel that was originally made by living things.
        "",
        // EN: A fuel whose combustion products can be collected and burned again.
        "",
      ],
      hints: [
        // EN: Think about the timescale: can it be replaced within a human lifetime?
        "",
        // EN: Coal formed from plants. Is it renewable?
        "",
      ],
      // EN: <p>A renewable source is replenished at the rate it is used (or faster). Biofuels qualify because a new crop fixes carbon in months or years; fossil fuels took millions of years.</p>
      solution: "",
      misconception: {
        // EN (option B): Renewable is about supply, not emissions. Burning a biofuel releases CO<sub>2</sub>, yet it is renewable.
        "1": "",
        // EN (option C): Coal and crude oil came from living things, but they are non-renewable: they took millions of years to form.
        "2": "",
        // EN (option D): Combustion products (<span class="chem">CO2</span>, <span class="chem">H2O</span>) cannot be burned again; they are fully oxidized.
        "3": "",
      },
    },

    // ── r1-3-q030 · multi · foundation · SL · Reactivity 1.3.4 · 1 mark
    "r1-3-q030": {
      // EN: <p>Which of these are biofuels? Select <strong>all</strong> that apply.</p>
      stem: "",
      options: [
        // EN: ethanol made by fermenting sugar from maize
        "",
        // EN: biodiesel made from used cooking oil
        "",
        // EN: methane (biogas) from rotting animal manure
        "",
        // EN: methane (natural gas) from an underground gas field
        "",
        // EN: coal
        "",
      ],
      hints: [
        // EN: A biofuel comes from carbon fixed by photosynthesis over a short time.
        "",
        // EN: Methane appears twice. Where did each sample come from?
        "",
      ],
      // EN: <p>Bioethanol, biodiesel and biogas come from recent biological material. Natural gas and coal are fossil fuels, even though natural gas is the same compound as biogas.</p>
      solution: "",
      misconception: {
        // EN (option D): The same compound can be a biofuel or a fossil fuel. Natural gas was formed over millions of years, so it is a fossil fuel.
        "3": "",
        // EN (option E): Coal formed from ancient plants over millions of years: a fossil fuel, not a biofuel.
        "4": "",
      },
    },

    // ── r1-3-q031 · short · exam · SL · Reactivity 1.3.4 · 3 marks
    "r1-3-q031": {
      // EN: <p>An advertisement says: “Our bioethanol is carbon neutral.”</p><p>Evaluate this claim.</p>
      stem: "",
      hints: [
        // EN: Where did the carbon in the ethanol come from?
        "",
        // EN: What else has to happen, and use energy, before the ethanol reaches a fuel tank?
        "",
      ],
      // EN: <p>Give both sides and conclude. The theoretical cycle balances; the real process uses fossil energy.</p>
      solution: "",
      // EN: <p>For: the carbon in bioethanol was taken from the atmosphere by photosynthesis recently, so the CO<sub>2</sub> released by fermentation and combustion (2 + 4 = 6 mol per mol of glucose) equals the CO<sub>2</sub> absorbed (6 mol). Against: growing, harvesting, fertilizing, transporting and distilling use energy, mostly from fossil fuels, so there is a net release of CO<sub>2</sub>; clearing land for crops can also release stored carbon. So the claim is not strictly true: bioethanol has lower net emissions than petrol but is not fully carbon neutral.</p>
      answer: "",
      markscheme: [
        // EN: CO₂ released on burning (and fermentation) was absorbed by photosynthesis recently / equal amounts in theory.
        "",
        // EN: Energy for farming / fertilizer / transport / distillation usually comes from fossil fuels, releasing extra CO₂ (or land clearing releases CO₂).
        "",
        // EN: Judgement: lower net CO₂ than fossil fuels but not completely carbon neutral.
        "",
      ],
    },

    // ── r1-3-q032 · numeric · exam · SL · Reactivity 1.3.4 · 1 mark
    "r1-3-q032": {
      // EN: <p>1 mol of glucose made by photosynthesis is fermented: <span class="chem">C6H12O6 -> 2C2H5OH + 2CO2</span>. All the ethanol is then burned completely.</p><p>What is the <strong>total</strong> amount of CO<sub>2</sub>, in mol, released by the fermentation and the combustion together?</p>
      stem: "",
      hints: [
        // EN: Fermentation releases 2 mol of CO<sub>2</sub>. How many moles of ethanol are there to burn?
        "",
        // EN: Each <span class="chem">C2H5OH</span> has 2 C atoms, so it gives 2 <span class="chem">CO2</span> when it burns.
        "",
      ],
      // EN: <div class="worked__math">fermentation: 2 mol CO<sub>2</sub></div><div class="worked__math">combustion: 2 mol C<sub>2</sub>H<sub>5</sub>OH × 2 = 4 mol CO<sub>2</sub></div><div class="worked__math">total = <strong>6 mol</strong></div><p>This matches the 6 mol of CO<sub>2</sub> absorbed by photosynthesis to make 1 mol of glucose: the basis of the “carbon neutral” idea.</p>
      solution: "",
    },

    // ── r1-3-q033 · mcq · exam · SL · Reactivity 1.3.4 · 1 mark
    "r1-3-q033": {
      // EN: <p>Both coal and wood come from plants. Why is wood classed as a renewable fuel but coal is not?</p>
      stem: "",
      options: [
        // EN: Wood releases no carbon dioxide when it burns.
        "",
        // EN: The carbon in wood was fixed by photosynthesis over a short time, and new trees can be grown within a human lifetime.
        "",
        // EN: Wood has a higher energy per gram than coal.
        "",
        // EN: Coal contains sulfur but wood does not.
        "",
      ],
      hints: [
        // EN: Renewable is about the timescale of replacement.
        "",
        // EN: How long does it take to grow a tree? To make coal?
        "",
      ],
      // EN: <p>The difference is time. Trees fix carbon from the air in years or decades and can be replanted; coal took millions of years to form and cannot be replaced on a human timescale.</p>
      solution: "",
      misconception: {
        // EN (option A): Wood releases CO<sub>2</sub> when it burns. “Renewable” is about how fast the source is replaced.
        "0": "",
        // EN (option C): Energy per gram has nothing to do with being renewable (and wood is in fact lower than coal).
        "2": "",
        // EN (option D): Sulfur content affects pollution, not whether a fuel is renewable.
        "3": "",
      },
    },

    // ── r1-3-q034 · multi · challenge · SL · Reactivity 1.3.4 · 1 mark
    "r1-3-q034": {
      // EN: <p>Which statements are valid <strong>disadvantages</strong> of replacing petrol with bioethanol? Select <strong>all</strong> that apply.</p>
      stem: "",
      options: [
        // EN: Land used to grow fuel crops cannot be used to grow food.
        "",
        // EN: Fertilizers, farm machinery and distillation use energy, often from fossil fuels.
        "",
        // EN: Ethanol releases less energy per gram than octane, so more fuel must be burned for the same distance.
        "",
        // EN: Burning ethanol releases about twice as much CO<sub>2</sub> per MJ as burning octane.
        "",
        // EN: Ethanol cannot be blended with petrol.
        "",
      ],
      hints: [
        // EN: Think about land, energy used in production, and energy per gram.
        "",
        // EN: Ethanol: 2 mol CO<sub>2</sub> for 1367 kJ. Octane: 8 mol CO<sub>2</sub> for 5470 kJ. Compare.
        "",
      ],
      // EN: <div class="worked__math">CO<sub>2</sub> per MJ: ethanol 2 × 44.01 × 1000 ÷ 1367 = 64.4 g; octane 8 × 44.01 × 1000 ÷ 5470 = 64.4 g</div><p>Food against fuel, fossil energy in production, and lower energy per gram (29.7 against 47.9 kJ g<sup>−1</sup>) are real disadvantages.</p>
      solution: "",
      misconception: {
        // EN (option D): Using the given data, the two are almost identical: about 64.4 g of CO<sub>2</sub> per MJ for each. The real difference is that ethanol’s carbon was recently in the air.
        "3": "",
        // EN (option E): Ethanol is commonly blended with petrol (for example 10% ethanol) and used in existing engines.
        "4": "",
      },
    },

    // ── r1-3-q035 · mcq · foundation · SL · Reactivity 1.3.5 · 1 mark
    "r1-3-q035": {
      // EN: <p>A hydrogen fuel cell has an <strong>acidic</strong> electrolyte. Which half-equation shows the reaction at the anode?</p>
      stem: "",
      options: [
        // EN: <span class="chem">H2 + 2e- -> 2H-</span>
        "",
        // EN: <span class="chem">H2 -> 2H+ + 2e-</span>
        "",
        // EN: <span class="chem">O2 + 4H+ + 4e- -> 2H2O</span>
        "",
        // EN: <span class="chem">H2 + 2OH- -> 2H2O + 2e-</span>
        "",
      ],
      hints: [
        // EN: Oxidation happens at the anode. Is the fuel or the oxygen oxidized?
        "",
        // EN: In acid, use H<sup>+</sup> ions to balance.
        "",
      ],
      // EN: <p>At the anode, hydrogen is oxidized: it loses electrons and forms H<sup>+</sup> ions in the acidic electrolyte.</p><div class="worked__math"><span class="chem">H2 -> 2H+ + 2e-</span></div>
      solution: "",
      misconception: {
        // EN (option A): Electrons on the left mean a reduction. Oxidation happens at the anode, so the fuel must lose electrons.
        "0": "",
        // EN (option C): This is the reduction of oxygen. It happens at the cathode.
        "2": "",
        // EN (option D): This is the anode reaction in an <em>alkaline</em> cell. An acidic electrolyte contains H<sup>+</sup> ions, not OH<sup>−</sup>.
        "3": "",
      },
    },

    // ── r1-3-q036 · mcq · foundation · SL · Reactivity 1.3.5 · 1 mark
    "r1-3-q036": {
      // EN: <p>What does a fuel cell do?</p>
      stem: "",
      options: [
        // EN: It burns a fuel to heat water, and the steam drives a turbine.
        "",
        // EN: It stores electrical energy and releases it later, like a rechargeable battery.
        "",
        // EN: It uses electrical energy to split water into hydrogen and oxygen.
        "",
        // EN: It converts chemical energy from a fuel directly into electrical energy.
        "",
      ],
      hints: [
        // EN: The key word in the definition is “directly”.
        "",
        // EN: Which energy goes in and which comes out?
        "",
      ],
      // EN: <p>A fuel cell converts the chemical energy of a continuously supplied fuel directly into electrical energy, without combustion and without the heat–steam–turbine steps.</p>
      solution: "",
      misconception: {
        // EN (option A): That is a thermal power station. A fuel cell does not burn the fuel; it oxidizes it at an electrode.
        "0": "",
        // EN (option B): A fuel cell is not recharged: it keeps working as long as fuel and oxygen are supplied.
        "1": "",
        // EN (option C): That is electrolysis, the reverse process. A fuel cell produces electrical energy.
        "2": "",
      },
    },

    // ── r1-3-q037 · short · exam · SL · Reactivity 1.3.5 · 2 marks
    "r1-3-q037": {
      // EN: <p>In an <strong>alkaline</strong> hydrogen fuel cell, the anode reaction is <span class="chem">H2 + 2OH- -> 2H2O + 2e-</span>.</p><p>Deduce the half-equation at the cathode, and the overall equation for the cell.</p>
      stem: "",
      hints: [
        // EN: At the cathode oxygen is reduced. In alkali, balance with <span class="chem">H2O</span> and <span class="chem">OH-</span>, not <span class="chem">H+</span>.
        "",
        // EN: Double the anode equation so both involve 4e<sup>−</sup>, add, and cancel what appears on both sides.
        "",
      ],
      // EN: <div class="worked__math"><span class="chem">O2 + 2H2O + 4e- -> 4OH-</span></div><div class="worked__math"><span class="chem">2H2 + 4OH- -> 4H2O + 4e-</span></div><p>Adding: 2H<sub>2</sub> + O<sub>2</sub> + 2H<sub>2</sub>O + 4OH<sup>−</sup> → 4H<sub>2</sub>O + 4OH<sup>−</sup>. Cancel 4OH<sup>−</sup> and 2H<sub>2</sub>O:</p><div class="worked__math"><span class="chem">2H2 + O2 -> 2H2O</span></div>
      solution: "",
      // EN: <p>Cathode: <span class="chem">O2 + 2H2O + 4e- -> 4OH-</span>. Overall: <span class="chem">2H2 + O2 -> 2H2O</span>.</p>
      answer: "",
      markscheme: [
        // EN: Cathode: O₂ + 2H₂O + 4e⁻ → 4OH⁻ (accept multiples or fractions).
        "",
        // EN: Overall: 2H₂ + O₂ → 2H₂O (accept H₂ + ½O₂ → H₂O).
        "",
      ],
    },

    // ── r1-3-q038 · numeric · exam · SL · Reactivity 1.3.5 · 1 mark
    "r1-3-q038": {
      // EN: <p>In a methanol fuel cell the anode reaction is <span class="chem">CH3OH + H2O -> CO2 + 6H+ + 6e-</span>.</p><p>Calculate the amount of electrons, in mol, that flow through the external circuit when 0.250 mol of methanol is oxidized.</p>
      stem: "",
      hints: [
        // EN: Read the ratio of electrons to methanol from the half-equation.
        "",
        // EN: Multiply 0.250 mol by 6.
        "",
      ],
      // EN: <div class="worked__math"><i>n</i>(e<sup>−</sup>) = 6 × 0.250 = <strong>1.50 mol</strong></div>
      solution: "",
    },

    // ── r1-3-q039 · order · exam · SL · Reactivity 1.3.5 · 2 marks
    "r1-3-q039": {
      // EN: <p>Put these steps in order to deduce the anode half-equation for a methanol fuel cell with an acidic electrolyte.</p>
      stem: "",
      options: [
        // EN: Write methanol going to carbon dioxide: <span class="chem">CH3OH -> CO2</span>.
        "",
        // EN: Balance oxygen by adding one <span class="chem">H2O</span> to the left.
        "",
        // EN: Balance hydrogen by adding six <span class="chem">H+</span> to the right.
        "",
        // EN: Balance charge by adding six electrons to the right.
        "",
        // EN: Check that atoms and charges balance, and that electrons are products (oxidation).
        "",
      ],
      hints: [
        // EN: Balance atoms other than O and H first, then O with water, then H with H<sup>+</sup>.
        "",
        // EN: Electrons are added last, to balance the charge.
        "",
      ],
      // EN: <div class="worked__math"><span class="chem">CH3OH + H2O -> CO2 + 6H+ + 6e-</span></div><p>The order is always: other atoms, oxygen (with H<sub>2</sub>O), hydrogen (with H<sup>+</sup> in acid), charge (with e<sup>−</sup>), check.</p>
      solution: "",
    },

    // ── r1-3-q040 · numeric · challenge · SL · Reactivity 1.3.5 · 3 marks
    "r1-3-q040": {
      // EN: <p>A methanol fuel cell with an acidic electrolyte uses 2.50 g of methanol, <span class="chem">CH3OH</span>.</p><p>Calculate the mass, in g, of oxygen consumed at the cathode. (<i>A</i><sub>r</sub>: C 12.01, H 1.01, O 16.00)</p>
      stem: "",
      hints: [
        // EN: Use the electrons: 1 mol of methanol releases 6 mol of e<sup>−</sup>; 1 mol of <span class="chem">O2</span> takes 4 mol of e<sup>−</sup>.
        "",
        // EN: So 1 mol of methanol needs 6 ÷ 4 = 1.5 mol of <span class="chem">O2</span>. <i>n</i>(CH<sub>3</sub>OH) = 2.50 ÷ 32.05.
        "",
      ],
      // EN: <div class="worked__math"><i>n</i>(CH<sub>3</sub>OH) = 2.50 g ÷ 32.05 <span class="unit">g mol-1</span> = 0.078003 mol</div><div class="worked__math"><i>n</i>(e<sup>−</sup>) = 6 × 0.078003 = 0.46802 mol</div><div class="worked__math"><i>n</i>(O<sub>2</sub>) = 0.46802 ÷ 4 = 0.11700 mol</div><div class="worked__math"><i>m</i>(O<sub>2</sub>) = 0.11700 × 32.00 = <strong>3.74 g</strong></div><p>Check with the overall equation <span class="chem">2CH3OH + 3O2 -> 2CO2 + 4H2O</span>: 3 ÷ 2 = 1.5 mol of O<sub>2</sub> per mol of methanol. Named slips: 2.50 g uses a 1 : 1 ratio; 1.66 g inverts the ratio (2 : 3 instead of 3 : 2).</p>
      solution: "",
    },

    // ── r1-3-q041 · mcq · challenge · SL · Reactivity 1.3.5 · 1 mark
    "r1-3-q041": {
      // EN: <p>Which statement about a hydrogen fuel cell with an <strong>alkaline</strong> electrolyte is correct?</p>
      stem: "",
      options: [
        // EN: Water forms at the anode, and OH<sup>−</sup> ions move through the electrolyte towards the cathode.
        "",
        // EN: Water forms at the cathode, and H<sup>+</sup> ions move through the electrolyte towards the cathode.
        "",
        // EN: Water forms at the cathode, and electrons move through the electrolyte towards the cathode.
        "",
        // EN: Water forms at the anode, and OH<sup>−</sup> ions move through the electrolyte towards the anode.
        "",
      ],
      hints: [
        // EN: Write both half-equations for the alkaline cell. Where does H<sub>2</sub>O appear as a product?
        "",
        // EN: Where are OH<sup>−</sup> ions made, and where are they used up?
        "",
      ],
      // EN: <div class="worked__math">anode: <span class="chem">H2 + 2OH- -> 2H2O + 2e-</span></div><div class="worked__math">cathode: <span class="chem">O2 + 2H2O + 4e- -> 4OH-</span></div><p>Water is a product at the anode. OH<sup>−</sup> ions form at the cathode and are consumed at the anode, so they move towards the anode.</p>
      solution: "",
      misconception: {
        // EN (option A): OH<sup>−</sup> ions are made at the cathode (<span class="chem">O2 + 2H2O + 4e- -> 4OH-</span>) and used up at the anode, so they move towards the anode.
        "0": "",
        // EN (option B): That describes the acidic cell. An alkaline electrolyte carries charge with OH<sup>−</sup> ions.
        "1": "",
        // EN (option C): Electrons travel through the external wire, not through the electrolyte. Ions carry the charge in the electrolyte.
        "2": "",
      },
    },

    // ── r1-3-q042 · short · exam · SL · Reactivity 1.3.5 · 3 marks
    "r1-3-q042": {
      // EN: <p>Compare using hydrogen in a fuel cell to power a bus with burning hydrogen in an engine. Give one advantage of the fuel cell, and discuss whether a hydrogen fuel cell bus produces no CO<sub>2</sub> at all.</p>
      stem: "",
      hints: [
        // EN: How many energy changes happen in an engine compared with a fuel cell?
        "",
        // EN: Where does the hydrogen come from?
        "",
      ],
      // EN: <p>Efficiency comes from skipping the heat step. The “zero emissions” claim holds only where the bus is used; the overall CO<sub>2</sub> depends on how the hydrogen was made.</p>
      solution: "",
      // EN: <p>The fuel cell converts chemical energy directly to electrical energy, so it is more efficient: fewer energy-transfer steps and less energy wasted as heat (it is also quiet). At the bus itself, the only product is water, so no CO<sub>2</sub> is released there. But most hydrogen is made from fossil fuels such as methane, which releases CO<sub>2</sub>; only hydrogen made by electrolysis with renewable electricity is close to zero-carbon.</p>
      answer: "",
      markscheme: [
        // EN: Fuel cell is more efficient / converts chemical energy directly to electrical energy / less waste heat.
        "",
        // EN: Only product at the bus is water / no CO₂ (or CO, soot) emitted when it is used.
        "",
        // EN: Hydrogen production (e.g. from methane / using fossil-fuel electricity) releases CO₂, so not zero overall.
        "",
      ],
    },

  }
});
