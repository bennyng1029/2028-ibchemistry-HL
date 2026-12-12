/* r3-2.q — ja question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'r3-2.q', {
  questions: {

    // ── r3-2-q001 · mcq · foundation · SL · Reactivity 3.2.1 · 1 mark
    "r3-2-q001": {
      // EN: <p>What is the oxidation state of chromium in potassium dichromate, <span class="chem">K2Cr2O7</span>?</p>
      stem: "",
      options: [
        // EN: +3
        "",
        // EN: +6
        "",
        // EN: +7
        "",
        // EN: +12
        "",
      ],
      hints: [
        // EN: The oxidation states in a neutral compound add up to 0.
        "",
        // EN: K is +1 and O is −2. Let each Cr be x: 2(+1) + 2x + 7(−2) = 0.
        "",
      ],
      // EN: <div class="worked__math">2(+1) + 2<i>x</i> + 7(−2) = 0</div><div class="worked__math">2<i>x</i> = +12</div><div class="worked__math"><i>x</i> = <b>+6</b></div><p>The name potassium dichromate(VI) shows this.</p>
      solution: "",
      misconception: {
        // EN (option A): +3 is chromium in Cr<sup>3+</sup>, the product when dichromate is reduced. Work it out from the formula: K is +1 and O is −2.
        "0": "",
        // EN (option C): This leaves out the two potassium atoms. K is +1, so the two K atoms contribute +2 to the total.
        "2": "",
        // EN (option D): +12 is the total for both chromium atoms. Divide by 2 to get the oxidation state of one atom.
        "3": "",
      },
    },

    // ── r3-2-q002 · numeric · foundation · SL · Reactivity 3.2.1 · 1 mark
    "r3-2-q002": {
      // EN: <p>Deduce the oxidation state of chlorine in the chlorate ion, <span class="chem">ClO3-</span>. Type the sign first, for example +2 or −2.</p>
      stem: "",
      hints: [
        // EN: The oxidation states in an ion add up to the charge on the ion.
        "",
        // EN: x + 3(−2) = −1.
        "",
      ],
      // EN: <div class="worked__math"><i>x</i> + 3(−2) = −1</div><div class="worked__math"><i>x</i> = −1 + 6 = <b>+5</b></div><p>The systematic name is chlorate(V).</p>
      solution: "",
    },

    // ── r3-2-q003 · mcq · foundation · SL · Reactivity 3.2.1 · 1 mark
    "r3-2-q003": {
      // EN: <p>Which statement describes an oxidizing agent?</p>
      stem: "",
      options: [
        // EN: It loses electrons and is oxidized.
        "",
        // EN: It gains electrons and is oxidized.
        "",
        // EN: It gains electrons and is reduced.
        "",
        // EN: It always contains oxygen.
        "",
      ],
      hints: [
        // EN: An oxidizing agent oxidizes something else. What does it take from that species?
        "",
      ],
      // EN: <p>An oxidizing agent oxidizes another species by taking electrons from it. So the oxidizing agent <strong>gains electrons and is itself reduced</strong>; its oxidation state decreases.</p>
      solution: "",
      misconception: {
        // EN (option A): That describes a reducing agent. An oxidizing agent takes electrons from another species.
        "0": "",
        // EN (option B): Gaining electrons is reduction, not oxidation (OIL RIG: oxidation is loss, reduction is gain).
        "1": "",
        // EN (option D): Many oxidizing agents contain oxygen, but not all: chlorine and Fe<sup>3+</sup> are oxidizing agents too. The definition is about electrons.
        "3": "",
      },
    },

    // ── r3-2-q004 · mcq · foundation · SL · Reactivity 3.2.1 · 1 mark
    "r3-2-q004": {
      // EN: <p>Iron is extracted in a blast furnace by this reaction:</p><p><span class="chem">Fe2O3 + 3CO -> 2Fe + 3CO2</span></p><p>Which species is the reducing agent?</p>
      stem: "",
      options: [
        // EN: <span class="chem">Fe2O3</span>
        "",
        // EN: <span class="chem">Fe</span>
        "",
        // EN: <span class="chem">CO</span>
        "",
        // EN: <span class="chem">CO2</span>
        "",
      ],
      hints: [
        // EN: Find the oxidation state of C in CO and in CO<sub>2</sub>.
        "",
        // EN: The reducing agent is the reactant that is oxidized.
        "",
      ],
      // EN: <p>C goes from +2 in CO to +4 in CO<sub>2</sub>: it is oxidized. Fe goes from +3 to 0: it is reduced. The species that is oxidized is the reducing agent, so the reducing agent is <strong>CO</strong>.</p>
      solution: "",
      misconception: {
        // EN (option A): Iron in Fe<sub>2</sub>O<sub>3</sub> goes from +3 to 0. It is reduced, so Fe<sub>2</sub>O<sub>3</sub> is the oxidizing agent.
        "0": "",
        // EN (option B): Fe is a product. The agents are the reactants that cause the change.
        "1": "",
        // EN (option D): CO<sub>2</sub> is a product. Look at what the carbon was before the reaction.
        "3": "",
      },
    },

    // ── r3-2-q005 · mcq · foundation · SL · Reactivity 3.2.1 · 1 mark
    "r3-2-q005": {
      // EN: <p>What is the name of <span class="chem">CuCl</span>?</p>
      stem: "",
      options: [
        // EN: copper(II) chloride
        "",
        // EN: copper chloride
        "",
        // EN: copper(I) chloride
        "",
        // EN: copper(I) chlorine
        "",
      ],
      hints: [
        // EN: Chloride is −1. What must copper be for the total to be 0?
        "",
      ],
      // EN: <p>Cl is −1, so Cu is +1. Copper has variable oxidation states, so the Roman numeral is needed: <strong>copper(I) chloride</strong>.</p>
      solution: "",
      misconception: {
        // EN (option A): Copper(II) chloride is CuCl<sub>2</sub>. Here Cl is −1 and there is one Cl, so Cu is +1.
        "0": "",
        // EN (option B): Copper has more than one common oxidation state, so the name must show which one with a Roman numeral.
        "1": "",
        // EN (option D): The negative ion is chloride, not chlorine. Chlorine is the element, Cl<sub>2</sub>.
        "3": "",
      },
    },

    // ── r3-2-q006 · mcq · foundation · SL · Reactivity 3.2.2 · 1 mark
    "r3-2-q006": {
      // EN: <p>Which half-equation is correctly balanced?</p>
      stem: "",
      options: [
        // EN: <span class="chem">Fe^3+ + e- -> Fe^2+</span>
        "",
        // EN: <span class="chem">Cl2 -> 2Cl- + 2e-</span>
        "",
        // EN: <span class="chem">Zn + 2e- -> Zn^2+</span>
        "",
        // EN: <span class="chem">I2 + e- -> 2I-</span>
        "",
      ],
      hints: [
        // EN: Check atoms first, then add up the charge on each side.
        "",
      ],
      // EN: <p>For <span class="chem">Fe^3+ + e- -> Fe^2+</span>: one Fe on each side; charge +3 − 1 = +2 on the left and +2 on the right. It balances.</p>
      solution: "",
      misconception: {
        // EN (option B): The atoms balance, but the charge does not: 0 on the left and −4 on the right. Chlorine gains electrons, so they go on the left.
        "1": "",
        // EN (option C): The charge on the left is −2 and on the right +2. Zinc loses electrons, so the electrons belong on the right.
        "2": "",
        // EN (option D): The atoms balance, but the charge is −1 on the left and −2 on the right. Two electrons are needed.
        "3": "",
      },
    },

    // ── r3-2-q007 · mcq · foundation · SL · Reactivity 3.2.3 · 1 mark
    "r3-2-q007": {
      // EN: <p>Which of these halogens is the strongest oxidizing agent?</p>
      stem: "",
      options: [
        // EN: bromine
        "",
        // EN: iodine
        "",
        // EN: chlorine
        "",
        // EN: They are all equally strong, because they are in the same group.
        "",
      ],
      hints: [
        // EN: An oxidizing agent gains electrons. Which atom attracts an extra electron most strongly?
        "",
      ],
      // EN: <p>Down group 17 the atoms get larger and the incoming electron is further from the nucleus and more shielded. The ease of reduction decreases, so <strong>chlorine</strong> is the strongest oxidizing agent of the three.</p>
      solution: "",
      misconception: {
        // EN (option A): Bromine is below chlorine in group 17. Its atoms are larger, so they attract an extra electron less strongly.
        "0": "",
        // EN (option B): Iodine is the weakest of the three: the largest atom, with the incoming electron furthest from the nucleus.
        "1": "",
        // EN (option D): Elements in a group react in a similar way, but the strength changes steadily down the group.
        "3": "",
      },
    },

    // ── r3-2-q008 · mcq · foundation · SL · Reactivity 3.2.3 · 1 mark
    "r3-2-q008": {
      // EN: <p>Which group 1 metal is oxidized most easily?</p>
      stem: "",
      options: [
        // EN: caesium
        "",
        // EN: lithium
        "",
        // EN: sodium
        "",
        // EN: potassium
        "",
      ],
      hints: [
        // EN: Oxidation of a group 1 metal: M → M<sup>+</sup> + e<sup>−</sup>. Where in the group is the outer electron held least strongly?
        "",
      ],
      // EN: <p>Down group 1 the outer electron is further from the nucleus and more shielded, so it is lost more easily. <strong>Caesium</strong> is the lowest in the group of those listed, so it is oxidized most easily.</p>
      solution: "",
      misconception: {
        // EN (option B): Lithium has the smallest atom in the group. Its outer electron is held most strongly, so it is the hardest to oxidize.
        "1": "",
        // EN (option C): Sodium is easier to oxidize than lithium, but there are larger atoms further down the group.
        "2": "",
        // EN (option D): Potassium is not at the bottom of this list. Ease of oxidation keeps increasing down the group.
        "3": "",
      },
    },

    // ── r3-2-q009 · multi · foundation · SL · Reactivity 3.2.4 · 1 mark
    "r3-2-q009": {
      // EN: <p>Which metals release hydrogen gas when added to dilute hydrochloric acid? Select all that apply.</p>
      stem: "",
      options: [
        // EN: magnesium
        "",
        // EN: zinc
        "",
        // EN: copper
        "",
        // EN: iron
        "",
        // EN: silver
        "",
      ],
      hints: [
        // EN: Find hydrogen in the activity series. Only metals above it react.
        "",
      ],
      // EN: <p>Metals above hydrogen in the activity series reduce H<sup>+</sup> ions to H<sub>2</sub>: <strong>magnesium, zinc and iron</strong>. Copper and silver are below hydrogen and do not react.</p>
      solution: "",
      misconception: {
        // EN (option C): Copper is below hydrogen in the activity series. It cannot reduce H<sup>+</sup> ions, so it does not react with dilute acids.
        "2": "",
        // EN (option E): Silver is below hydrogen in the activity series, so it does not release hydrogen from dilute acids.
        "4": "",
      },
    },

    // ── r3-2-q010 · mcq · foundation · SL · Reactivity 3.2.5 · 1 mark
    "r3-2-q010": {
      // EN: <p>In any electrochemical cell, voltaic or electrolytic, what happens at the anode?</p>
      stem: "",
      options: [
        // EN: reduction
        "",
        // EN: oxidation
        "",
        // EN: It is always the negative electrode.
        "",
        // EN: It is always the positive electrode.
        "",
      ],
      hints: [
        // EN: The anode and the cathode are named by the process at each one, not by the sign.
        "",
      ],
      // EN: <p><strong>Oxidation</strong> always happens at the anode, and reduction at the cathode. The signs differ between voltaic and electrolytic cells.</p>
      solution: "",
      misconception: {
        // EN (option A): Reduction happens at the cathode.
        "0": "",
        // EN (option C): The anode is negative in a voltaic cell but positive in an electrolytic cell. The sign changes; the process does not.
        "2": "",
        // EN (option D): The anode is positive in an electrolytic cell, but negative in a voltaic cell.
        "3": "",
      },
    },

    // ── r3-2-q011 · mcq · foundation · SL · Reactivity 3.2.8 · 1 mark
    "r3-2-q011": {
      // EN: <p>Molten potassium bromide is electrolysed with inert electrodes. What is formed at each electrode?</p>
      stem: "",
      options: [
        // EN: cathode: bromine; anode: potassium
        "",
        // EN: cathode: hydrogen; anode: bromine
        "",
        // EN: cathode: potassium; anode: oxygen
        "",
        // EN: cathode: potassium; anode: bromine
        "",
      ],
      hints: [
        // EN: A molten salt contains only its own ions. Which ion goes to the negative electrode?
        "",
      ],
      // EN: <p>K<sup>+</sup> ions move to the cathode (−) and are reduced: <span class="chem">K+ + e- -> K</span>. Br<sup>−</sup> ions move to the anode (+) and are oxidized: <span class="chem">2Br- -> Br2 + 2e-</span>. So <strong>potassium at the cathode and bromine at the anode</strong>.</p>
      solution: "",
      misconception: {
        // EN (option A): The cathode is negative, so it attracts the positive K<sup>+</sup> ions, which gain electrons there.
        "0": "",
        // EN (option B): There is no water in a molten salt, so there is nothing to form hydrogen. Only K<sup>+</sup> and Br<sup>−</sup> are present.
        "1": "",
        // EN (option C): A molten salt has no water, so oxygen cannot form. The only anions are Br<sup>−</sup>.
        "2": "",
      },
    },

    // ── r3-2-q012 · mcq · foundation · SL · Reactivity 3.2.9 · 1 mark
    "r3-2-q012": {
      // EN: <p>Propan-2-ol is heated with acidified potassium dichromate(VI). What is the organic product?</p>
      stem: "",
      options: [
        // EN: propanal
        "",
        // EN: propanone
        "",
        // EN: propanoic acid
        "",
        // EN: No reaction: propan-2-ol is not oxidized.
        "",
      ],
      hints: [
        // EN: Is propan-2-ol primary, secondary or tertiary?
        "",
      ],
      // EN: <p>Propan-2-ol is a secondary alcohol, so it is oxidized to a ketone: <span class="chem">CH3CH(OH)CH3 + [O] -> CH3COCH3 + H2O</span>. The product is <strong>propanone</strong>.</p>
      solution: "",
      misconception: {
        // EN (option A): An aldehyde comes from a primary alcohol. Propan-2-ol is secondary: its OH is on the middle carbon.
        "0": "",
        // EN (option C): A carboxylic acid comes from a primary alcohol heated under reflux. A secondary alcohol stops at the ketone.
        "2": "",
        // EN (option D): Tertiary alcohols are not oxidized. Propan-2-ol is secondary: its C–OH carbon has one H atom, so it can be oxidized.
        "3": "",
      },
    },

    // ── r3-2-q013 · mcq · foundation · SL · Reactivity 3.2.11 · 1 mark
    "r3-2-q013": {
      // EN: <p>Ethene and hydrogen are passed over a heated nickel catalyst. What is the product?</p>
      stem: "",
      options: [
        // EN: ethanol
        "",
        // EN: ethane
        "",
        // EN: ethyne
        "",
        // EN: poly(ethene)
        "",
      ],
      hints: [
        // EN: Hydrogen adds across the C=C double bond.
        "",
      ],
      // EN: <p><span class="chem">CH2=CH2 + H2 -> CH3CH3</span>. Hydrogen adds across the double bond and the product is <strong>ethane</strong>. Ethene has been reduced.</p>
      solution: "",
      misconception: {
        // EN (option A): Ethanol forms when ethene reacts with water (steam), not with hydrogen.
        "0": "",
        // EN (option C): Ethyne has a triple bond: it is more unsaturated than ethene. Adding hydrogen lowers the degree of unsaturation.
        "2": "",
        // EN (option D): Poly(ethene) forms when ethene molecules add to each other. With hydrogen, H<sub>2</sub> adds across the double bond.
        "3": "",
      },
    },

    // ── r3-2-q014 · mcq · foundation · SL · Reactivity 3.2.10 · 1 mark
    "r3-2-q014": {
      // EN: <p>Propanone is reduced by a source of hydride ions. What is the product?</p>
      stem: "",
      options: [
        // EN: propan-2-ol
        "",
        // EN: propan-1-ol
        "",
        // EN: propanal
        "",
        // EN: propanoic acid
        "",
      ],
      hints: [
        // EN: A ketone is reduced to which type of alcohol?
        "",
      ],
      // EN: <p>A ketone is reduced to a secondary alcohol: <span class="chem">CH3COCH3 + 2[H] -> CH3CH(OH)CH3</span>. The product is <strong>propan-2-ol</strong>.</p>
      solution: "",
      misconception: {
        // EN (option B): The C=O group in propanone is on the middle carbon. The OH ends up on that same carbon.
        "1": "",
        // EN (option C): Propanal is an isomer of propanone, not a reduction product. Reduction adds hydrogen.
        "2": "",
        // EN (option D): Propanoic acid would be an oxidation product, and propanone cannot give it anyway.
        "3": "",
      },
    },

    // ── r3-2-q015 · mcq · foundation · SL · Reactivity 3.2.6 · 1 mark
    "r3-2-q015": {
      // EN: <p>How do electrons move in a working voltaic cell?</p>
      stem: "",
      options: [
        // EN: from the anode to the cathode through the external wire
        "",
        // EN: from the cathode to the anode through the external wire
        "",
        // EN: from the anode to the cathode through the salt bridge
        "",
        // EN: through the solutions from one electrode to the other
        "",
      ],
      hints: [
        // EN: Where are electrons released, and what can carry electrons?
        "",
      ],
      // EN: <p>Oxidation at the anode releases electrons. They flow <strong>through the external wire to the cathode</strong>, where they are used in reduction. Ions, not electrons, move in the solutions and in the salt bridge.</p>
      solution: "",
      misconception: {
        // EN (option B): Electrons are released by oxidation at the anode, so they leave from the anode.
        "1": "",
        // EN (option C): Electrons never travel through the salt bridge. Ions move in the salt bridge.
        "2": "",
        // EN (option D): Electrons cannot travel through a solution. In the solutions the charge is carried by ions.
        "3": "",
      },
    },

    // ── r3-2-q016 · order · foundation · SL · Reactivity 3.2.2 · 1 mark
    "r3-2-q016": {
      // EN: <p>Put these steps for writing a half-equation in acidic solution in the correct order.</p>
      stem: "",
      options: [
        // EN: Write the species that changes and what it becomes.
        "",
        // EN: Balance the atoms other than oxygen and hydrogen.
        "",
        // EN: Balance oxygen by adding H<sub>2</sub>O.
        "",
        // EN: Balance hydrogen by adding H<sup>+</sup>.
        "",
        // EN: Balance the charge by adding electrons.
        "",
      ],
      hints: [
        // EN: Adding H<sub>2</sub>O brings in hydrogen atoms too. So which comes first, the water or the H<sup>+</sup>?
        "",
      ],
      // EN: <p>Species → other atoms → O with H<sub>2</sub>O → H with H<sup>+</sup> → charge with e<sup>−</sup>. Water must be added before H<sup>+</sup>, because water adds hydrogen atoms that the H<sup>+</sup> step then balances. Electrons always come last.</p>
      solution: "",
    },

    // ── r3-2-q017 · mcq · exam · SL · Reactivity 3.2.1 · 1 mark
    "r3-2-q017": {
      // EN: <p>Which reaction is <strong>not</strong> a redox reaction?</p>
      stem: "",
      options: [
        // EN: <span class="chem">2Mg + O2 -> 2MgO</span>
        "",
        // EN: <span class="chem">Cl2 + 2KI -> 2KCl + I2</span>
        "",
        // EN: <span class="chem">CaCO3 -> CaO + CO2</span>
        "",
        // EN: <span class="chem">Zn + CuSO4 -> ZnSO4 + Cu</span>
        "",
      ],
      hints: [
        // EN: Assign oxidation states on both sides of each equation.
        "",
        // EN: Look for the one in which no oxidation state changes.
        "",
      ],
      // EN: <p>In <span class="chem">CaCO3 -> CaO + CO2</span>, Ca stays +2, C stays +4 and O stays −2. No oxidation state changes, so it is <strong>not redox</strong> (it is a thermal decomposition). In each of the other reactions an element becomes part of a compound or the reverse, so oxidation states change.</p>
      solution: "",
      misconception: {
        // EN (option A): Mg goes from 0 to +2 and O from 0 to −2: this is redox. Any reaction of an element that ends up in a compound is redox.
        "0": "",
        // EN (option B): Cl goes from 0 to −1 and I from −1 to 0: this is redox.
        "1": "",
        // EN (option D): Zn goes from 0 to +2 and Cu from +2 to 0: this is redox.
        "3": "",
      },
    },

    // ── r3-2-q018 · numeric · exam · SL · Reactivity 3.2.2 · 1 mark
    "r3-2-q018": {
      // EN: <p>Dichromate(VI) ions are reduced to chromium(III) ions in acidic solution. Deduce the balanced half-equation. How many H<sup>+</sup> ions appear in it?</p>
      stem: "",
      hints: [
        // EN: Two Cr atoms on the left means 2Cr<sup>3+</sup> on the right. Then balance 7 O atoms with water.
        "",
        // EN: 7H<sub>2</sub>O on the right contains 14 H atoms.
        "",
      ],
      // EN: <div class="worked__math">Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> → 2Cr<sup>3+</sup></div><div class="worked__math">Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> → 2Cr<sup>3+</sup> + 7H<sub>2</sub>O</div><div class="worked__math">Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> + 14H<sup>+</sup> → 2Cr<sup>3+</sup> + 7H<sub>2</sub>O</div><div class="worked__math">Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> + 14H<sup>+</sup> + 6e<sup>−</sup> → 2Cr<sup>3+</sup> + 7H<sub>2</sub>O</div><p>There are <strong>14</strong> H<sup>+</sup> ions. Charge check: −2 + 14 − 6 = +6 on the left, and 2(+3) = +6 on the right.</p>
      solution: "",
    },

    // ── r3-2-q019 · short · exam · SL · Reactivity 3.2.2 · 3 marks
    "r3-2-q019": {
      // EN: <p>Acidified manganate(VII) ions, <span class="chem">MnO4-</span>, oxidize ethanedioate ions, <span class="chem">C2O4^2-</span>, to carbon dioxide. The manganese is reduced to <span class="chem">Mn^2+</span>.</p><p>Deduce the two half-equations and the overall ionic equation.</p>
      stem: "",
      hints: [
        // EN: Balance each half-equation separately: atoms, O with H<sub>2</sub>O, H with H<sup>+</sup>, charge with e<sup>−</sup>.
        "",
        // EN: The reduction uses 5e<sup>−</sup> and the oxidation releases 2e<sup>−</sup>. The lowest common multiple is 10.
        "",
      ],
      // EN: <p>Multiply the reduction by 2 and the oxidation by 5, so both involve 10 electrons. Add and cancel the electrons:</p><div class="worked__math">2MnO<sub>4</sub><sup>−</sup> + 16H<sup>+</sup> + 10e<sup>−</sup> → 2Mn<sup>2+</sup> + 8H<sub>2</sub>O</div><div class="worked__math">5C<sub>2</sub>O<sub>4</sub><sup>2−</sup> → 10CO<sub>2</sub> + 10e<sup>−</sup></div><div class="worked__math">2MnO<sub>4</sub><sup>−</sup> + 16H<sup>+</sup> + 5C<sub>2</sub>O<sub>4</sub><sup>2−</sup> → 2Mn<sup>2+</sup> + 10CO<sub>2</sub> + 8H<sub>2</sub>O</div><p>Check the charge: 2(−1) + 16 + 5(−2) = +4 on the left; 2(+2) = +4 on the right.</p>
      solution: "",
      // EN: <p>Reduction: <span class="chem">MnO4- + 8H+ + 5e- -> Mn^2+ + 4H2O</span></p><p>Oxidation: <span class="chem">C2O4^2- -> 2CO2 + 2e-</span></p><p>Overall (×2 and ×5, 10 electrons): <span class="chem">2MnO4- + 16H+ + 5C2O4^2- -> 2Mn^2+ + 10CO2 + 8H2O</span></p>
      answer: "",
      markscheme: [
        // EN: Reduction half-equation correct, with 8H<sup>+</sup>, 5e<sup>−</sup> and 4H<sub>2</sub>O.
        "",
        // EN: Oxidation half-equation correct: C<sub>2</sub>O<sub>4</sub><sup>2−</sup> → 2CO<sub>2</sub> + 2e<sup>−</sup>.
        "",
        // EN: Overall equation with the electrons cancelled: 2 : 16 : 5 → 2 : 10 : 8.
        "",
      ],
    },

    // ── r3-2-q020 · mcq · exam · SL · Reactivity 3.2.2 · 1 mark
    "r3-2-q020": {
      // EN: <p>Which half-equation shows the oxidation of sulfur dioxide to sulfate ions in acidic solution?</p>
      stem: "",
      options: [
        // EN: <span class="chem">SO2 + 2H2O + 2e- -> SO4^2- + 4H+</span>
        "",
        // EN: <span class="chem">SO2 + 2H2O -> SO4^2- + 4H+ + 2e-</span>
        "",
        // EN: <span class="chem">SO2 + 2H2O -> SO4^2- + 4H+ + 4e-</span>
        "",
        // EN: <span class="chem">SO2 + 4OH- -> SO4^2- + 2H2O + 2e-</span>
        "",
      ],
      hints: [
        // EN: S goes from +4 to +6. How many electrons is that?
        "",
        // EN: Check the total charge on each side.
        "",
      ],
      // EN: <p>S goes from +4 in SO<sub>2</sub> to +6 in SO<sub>4</sub><sup>2−</sup>, so 2 electrons are lost. Add 2H<sub>2</sub>O for oxygen and 4H<sup>+</sup> for hydrogen. Charge: 0 on the left; −2 + 4 − 2 = 0 on the right. The answer is <span class="chem">SO2 + 2H2O -> SO4^2- + 4H+ + 2e-</span>.</p>
      solution: "",
      misconception: {
        // EN (option A): In an oxidation, electrons are lost, so they appear on the product side. Here the charge does not balance either: −2 on the left, +2 on the right.
        "0": "",
        // EN (option C): Count the charge: 0 on the left, but −2 + 4 − 4 = −2 on the right. Only 2 electrons are needed.
        "2": "",
        // EN (option D): This is balanced for alkaline solution, using OH<sup>−</sup>. The question says acidic solution, so use H<sub>2</sub>O and H<sup>+</sup>.
        "3": "",
      },
    },

    // ── r3-2-q021 · mcq · exam · SL · Reactivity 3.2.3 · 1 mark
    "r3-2-q021": {
      // EN: <p>Four metals, W, X, Y and Z, were each added to solutions of the nitrates of the other three metals. The results were:</p><ul><li>Y reacted with all three solutions.</li><li>X reacted with the solutions of W and of Z.</li><li>W reacted only with the solution of Z.</li><li>Z did not react with any solution.</li></ul><p>What is the order of reactivity, most reactive first?</p>
      stem: "",
      options: [
        // EN: Z &gt; W &gt; X &gt; Y
        "",
        // EN: Y &gt; X &gt; W &gt; Z
        "",
        // EN: Y &gt; W &gt; X &gt; Z
        "",
        // EN: X &gt; Y &gt; W &gt; Z
        "",
      ],
      hints: [
        // EN: A metal displaces another metal from a solution of its ions only if it is more reactive.
        "",
        // EN: Count how many solutions each metal reacts with.
        "",
      ],
      // EN: <p>Y reacts with 3 solutions, X with 2, W with 1 and Z with none. So the activity series is <strong>Y &gt; X &gt; W &gt; Z</strong>.</p>
      solution: "",
      misconception: {
        // EN (option A): This is the right sequence backwards. A metal that displaces many others is the most reactive, not the least.
        "0": "",
        // EN (option C): X displaces W, so X must be more reactive than W.
        "2": "",
        // EN (option D): Y displaces X from its solution, so Y is more reactive than X.
        "3": "",
      },
    },

    // ── r3-2-q022 · mcq · exam · SL · Reactivity 3.2.3 · 1 mark
    "r3-2-q022": {
      // EN: <p>Which mixture reacts?</p>
      stem: "",
      options: [
        // EN: iodine solution and potassium bromide solution
        "",
        // EN: bromine water and potassium iodide solution
        "",
        // EN: bromine water and potassium chloride solution
        "",
        // EN: copper and zinc sulfate solution
        "",
      ],
      hints: [
        // EN: A halogen oxidizes the halide ions of halogens below it in group 17.
        "",
        // EN: A metal displaces only metals below it in the activity series.
        "",
      ],
      // EN: <p>Bromine is above iodine in group 17, so it oxidizes iodide ions: <span class="chem">Br2 + 2I- -> 2Br- + I2</span>. The solution turns brown as iodine forms. None of the other mixtures reacts.</p>
      solution: "",
      misconception: {
        // EN (option A): Iodine is lower in group 17 than bromine. It is the weaker oxidizing agent, so it cannot oxidize Br<sup>−</sup> ions.
        "0": "",
        // EN (option C): Bromine is lower in group 17 than chlorine, so it cannot oxidize Cl<sup>−</sup> ions.
        "2": "",
        // EN (option D): Copper is less reactive than zinc, so it cannot displace zinc from its solution.
        "3": "",
      },
    },

    // ── r3-2-q023 · short · exam · SL · Reactivity 3.2.3 · 2 marks
    "r3-2-q023": {
      // EN: <p>Explain why chlorine is a stronger oxidizing agent than iodine.</p>
      stem: "",
      hints: [
        // EN: An oxidizing agent gains electrons.
        "",
        // EN: Compare the size of the two atoms and the distance of the incoming electron from the nucleus.
        "",
      ],
      // EN: <p>Being a strong oxidizing agent means gaining electrons easily. Chlorine has fewer occupied shells than iodine, so the incoming electron is closer to the nucleus and less shielded. The attraction is stronger, so chlorine is reduced more easily.</p>
      solution: "",
      // EN: <p>A chlorine atom is smaller than an iodine atom: it has fewer occupied electron shells. An electron gained by chlorine goes into a shell closer to the nucleus, with less shielding, so it is attracted more strongly. Chlorine therefore gains electrons (is reduced) more readily.</p>
      answer: "",
      markscheme: [
        // EN: Chlorine atoms are smaller / have fewer shells, so the electron gained is closer to the nucleus (or less shielded).
        "",
        // EN: So there is a stronger attraction for the electron, and chlorine is reduced (gains electrons) more easily.
        "",
      ],
    },

    // ── r3-2-q024 · numeric · exam · SL · Reactivity 3.2.4 · 2 marks
    "r3-2-q024": {
      // EN: <p>0.486 g of magnesium ribbon reacts completely with excess dilute hydrochloric acid:</p><p><span class="chem">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span></p><p>Calculate the volume of hydrogen produced, in dm<sup>3</sup>, measured at STP.</p>
      stem: "",
      hints: [
        // EN: Find the amount of Mg using M = 24.31 g mol<sup>−1</sup>.
        "",
        // EN: 1 mol of Mg gives 1 mol of H<sub>2</sub>. The molar volume at STP is 22.7 dm<sup>3</sup> mol<sup>−1</sup>.
        "",
      ],
      // EN: <div class="worked__math"><i>n</i>(Mg) = 0.486 g / 24.31 g mol<sup>−1</sup> = 0.019992 mol</div><div class="worked__math"><i>n</i>(H<sub>2</sub>) = <i>n</i>(Mg) = 0.019992 mol</div><div class="worked__math"><i>V</i> = 0.019992 mol × 22.7 dm<sup>3</sup> mol<sup>−1</sup> = <b>0.454 dm<sup>3</sup></b></div>
      solution: "",
    },

    // ── r3-2-q025 · mcq · exam · SL · Reactivity 3.2.4 · 1 mark
    "r3-2-q025": {
      // EN: <p>Which is the ionic equation for the reaction of aluminium with dilute hydrochloric acid?</p>
      stem: "",
      options: [
        // EN: <span class="chem">Al + 3H+ -> Al^3+ + 3H</span>
        "",
        // EN: <span class="chem">Al + 2H+ -> Al^2+ + H2</span>
        "",
        // EN: <span class="chem">2Al + 6H+ -> 2Al^3+ + 3H2</span>
        "",
        // EN: <span class="chem">2Al + 6HCl -> 2AlCl3 + 3H2</span>
        "",
      ],
      hints: [
        // EN: Aluminium forms Al<sup>3+</sup>. Chloride ions do not change, so leave them out.
        "",
      ],
      // EN: <p>Each Al loses 3 electrons and each H<sub>2</sub> needs 2. So 2Al (6 e<sup>−</sup>) reduce 6H<sup>+</sup> to 3H<sub>2</sub>: <span class="chem">2Al + 6H+ -> 2Al^3+ + 3H2</span>. Cl<sup>−</sup> is a spectator ion.</p>
      solution: "",
      misconception: {
        // EN (option A): Hydrogen is released as H<sub>2</sub> molecules, not as separate atoms.
        "0": "",
        // EN (option B): Aluminium is in group 13 and forms Al<sup>3+</sup> ions, not Al<sup>2+</sup>.
        "1": "",
        // EN (option D): This is balanced, but it is the full equation. An ionic equation leaves out the spectator Cl<sup>−</sup> ions.
        "3": "",
      },
    },

    // ── r3-2-q026 · mcq · exam · SL · Reactivity 3.2.5 · 1 mark
    "r3-2-q026": {
      // EN: <p>What are the signs of the anode in a voltaic cell and in an electrolytic cell?</p>
      stem: "",
      options: [
        // EN: voltaic: positive; electrolytic: negative
        "",
        // EN: voltaic: negative; electrolytic: positive
        "",
        // EN: negative in both
        "",
        // EN: positive in both
        "",
      ],
      hints: [
        // EN: In both cells the anode is where oxidation happens. In which cell does the anode push electrons out, and in which is electron removal forced by the power supply?
        "",
      ],
      // EN: <p>Voltaic: oxidation at the anode releases electrons into the wire, so it is <strong>negative</strong>. Electrolytic: the power supply pulls electrons away from the anode, which is connected to the positive terminal, so it is <strong>positive</strong>.</p>
      solution: "",
      misconception: {
        // EN (option A): This is the wrong way round. In a voltaic cell the anode releases electrons into the wire, so it is negative.
        "0": "",
        // EN (option C): In an electrolytic cell the anode is connected to the positive terminal of the supply, to pull electrons from the anions.
        "2": "",
        // EN (option D): In a voltaic cell, oxidation at the anode pushes electrons out into the wire, making it the negative electrode.
        "3": "",
      },
    },

    // ── r3-2-q027 · multi · exam · SL · Reactivity 3.2.6 · 2 marks
    "r3-2-q027": {
      // EN: <p>A voltaic cell is made from a nickel electrode in <span class="chem">Ni^2+(aq)</span> and a silver electrode in <span class="chem">Ag+(aq)</span>, joined by a wire and a salt bridge of <span class="chem">KNO3(aq)</span>. Nickel is above silver in the activity series. Which statements are correct? Select all that apply.</p>
      stem: "",
      options: [
        // EN: Nickel is the anode.
        "",
        // EN: Electrons flow from the silver electrode to the nickel electrode in the wire.
        "",
        // EN: The mass of the silver electrode increases.
        "",
        // EN: Nitrate ions in the salt bridge move towards the nickel half-cell.
        "",
        // EN: Silver ions are oxidized.
        "",
      ],
      hints: [
        // EN: The more reactive metal is oxidized and is the anode.
        "",
        // EN: Positive Ni<sup>2+</sup> ions build up in the anode compartment. Which ions from the salt bridge balance them?
        "",
      ],
      // EN: <p>Ni is more reactive, so it is oxidized at the anode: <span class="chem">Ni -> Ni^2+ + 2e-</span>. Electrons flow through the wire to silver, where <span class="chem">Ag+ + e- -> Ag</span> deposits silver, so its mass increases. NO<sub>3</sub><sup>−</sup> ions move towards the nickel half-cell to balance the new Ni<sup>2+</sup> ions.</p>
      solution: "",
      misconception: {
        // EN (option B): Nickel is oxidized and releases electrons, so electrons flow from nickel to silver.
        "1": "",
        // EN (option E): Silver ions gain electrons: Ag<sup>+</sup> + e<sup>−</sup> → Ag. That is reduction.
        "4": "",
      },
    },

    // ── r3-2-q028 · short · exam · SL · Reactivity 3.2.6 · 4 marks
    "r3-2-q028": {
      // EN: <p>A voltaic cell is made from a zinc electrode in zinc sulfate solution and a copper electrode in copper(II) sulfate solution, joined by a wire and a salt bridge.</p><p>(a) Write the half-equation at each electrode. [2]</p><p>(b) State the direction of electron flow in the wire. [1]</p><p>(c) State the purpose of the salt bridge. [1]</p>
      stem: "",
      hints: [
        // EN: Zinc is above copper in the activity series.
        "",
        // EN: Electrons cannot pass through solutions. So what moves in the salt bridge?
        "",
      ],
      // EN: <p>Zinc is more reactive, so it is oxidized (anode, negative). Copper(II) ions are reduced at the copper cathode. Electrons travel in the wire from zinc to copper. The salt bridge allows ions (not electrons) to move, completing the circuit and balancing the charges in the two solutions.</p>
      solution: "",
      // EN: <p>(a) Anode (zinc): <span class="chem">Zn -> Zn^2+ + 2e-</span>. Cathode (copper): <span class="chem">Cu^2+ + 2e- -> Cu</span>.</p><p>(b) From the zinc electrode to the copper electrode.</p><p>(c) It lets ions move between the half-cells, which completes the circuit and keeps each solution electrically neutral.</p>
      answer: "",
      markscheme: [
        // EN: Zn → Zn<sup>2+</sup> + 2e<sup>−</sup> at the zinc electrode (anode).
        "",
        // EN: Cu<sup>2+</sup> + 2e<sup>−</sup> → Cu at the copper electrode (cathode).
        "",
        // EN: Electrons flow from Zn to Cu through the wire.
        "",
        // EN: Salt bridge: allows ions to flow / completes the circuit / maintains electrical neutrality of the solutions.
        "",
      ],
    },

    // ── r3-2-q029 · short · exam · SL · Reactivity 3.2.7 · 2 marks
    "r3-2-q029": {
      // EN: <p>In a lead–acid battery, one electrode reaction during discharge is:</p><p><span class="chem">Pb(s) + SO4^2-(aq) -> PbSO4(s) + 2e-</span></p><p>Deduce the equation for the reaction at this electrode when the battery is being charged, and state whether it is now the anode or the cathode.</p>
      stem: "",
      hints: [
        // EN: Charging reverses each electrode reaction.
        "",
        // EN: Electrons are now gained at this electrode. What is that process called?
        "",
      ],
      // EN: <p>Charging forces the discharge reactions to run backwards using electrical energy. The oxidation of Pb becomes the reduction of PbSO<sub>4</sub>: <span class="chem">PbSO4 + 2e- -> Pb + SO4^2-</span>. Reduction happens at the cathode, so this electrode, the anode during discharge, is the cathode during charging.</p>
      solution: "",
      // EN: <p><span class="chem">PbSO4(s) + 2e- -> Pb(s) + SO4^2-(aq)</span>. This is a reduction, so during charging this electrode is the <strong>cathode</strong>.</p>
      answer: "",
      markscheme: [
        // EN: The equation reversed: PbSO<sub>4</sub> + 2e<sup>−</sup> → Pb + SO<sub>4</sub><sup>2−</sup>.
        "",
        // EN: Cathode, because reduction now takes place there.
        "",
      ],
    },

    // ── r3-2-q030 · mcq · exam · SL · Reactivity 3.2.7 · 1 mark
    "r3-2-q030": {
      // EN: <p>What is an advantage of a secondary (rechargeable) cell compared with a primary cell?</p>
      stem: "",
      options: [
        // EN: It produces electricity without a chemical reaction.
        "",
        // EN: It never needs to be replaced.
        "",
        // EN: It can be recharged and used many times, so fewer cells are thrown away.
        "",
        // EN: It runs for as long as fuel is supplied to it.
        "",
      ],
      hints: [
        // EN: What does "rechargeable" let you do?
        "",
      ],
      // EN: <p>A secondary cell’s reactions can be reversed by applying electrical energy, so it is <strong>recharged and reused</strong>. That means less waste and lower long-term cost, although it usually costs more to buy and its capacity falls with use.</p>
      solution: "",
      misconception: {
        // EN (option A): Every cell, primary or secondary, produces electricity from a redox reaction.
        "0": "",
        // EN (option B): A secondary cell can be recharged many times, but its performance falls over many cycles and it is eventually replaced.
        "1": "",
        // EN (option D): That describes a fuel cell, which uses a continuous supply of fuel.
        "3": "",
      },
    },

    // ── r3-2-q031 · mcq · exam · SL · Reactivity 3.2.8 · 1 mark
    "r3-2-q031": {
      // EN: <p>Why does molten sodium chloride conduct electricity although solid sodium chloride does not?</p>
      stem: "",
      options: [
        // EN: In the molten salt the electrons are free to move.
        "",
        // EN: Melting breaks the molecules into ions.
        "",
        // EN: The solid contains no ions.
        "",
        // EN: In the molten salt the ions are free to move.
        "",
      ],
      hints: [
        // EN: What carries the charge in the melt? What stops it moving in the solid?
        "",
      ],
      // EN: <p>Both the solid and the melt are made of Na<sup>+</sup> and Cl<sup>−</sup> ions. In the solid they are fixed in the lattice. In the melt the <strong>ions are mobile</strong>, so they move to the electrodes and carry the current.</p>
      solution: "",
      misconception: {
        // EN (option A): Electrons do not travel through the melt. The current in a molten salt is carried by moving ions.
        "0": "",
        // EN (option B): Sodium chloride is ionic in the solid too. It has no molecules; melting only lets the ions move.
        "1": "",
        // EN (option C): Solid sodium chloride is made of ions, but they are held in fixed positions in the lattice.
        "2": "",
      },
    },

    // ── r3-2-q032 · short · exam · SL · Reactivity 3.2.8 · 3 marks
    "r3-2-q032": {
      // EN: <p>Molten lead(II) bromide is electrolysed using graphite electrodes.</p><p>Write the half-equation at each electrode and state which electrode is connected to the negative terminal of the power supply.</p>
      stem: "",
      hints: [
        // EN: Positive ions go to the negative electrode.
        "",
        // EN: Bromine is diatomic.
        "",
      ],
      // EN: <p>Pb<sup>2+</sup> ions move to the negative electrode (cathode) and are reduced to molten lead. Br<sup>−</sup> ions move to the positive electrode (anode) and are oxidized to bromine, seen as brown vapour.</p>
      solution: "",
      // EN: <p>Cathode: <span class="chem">Pb^2+ + 2e- -> Pb</span>. Anode: <span class="chem">2Br- -> Br2 + 2e-</span>. The cathode is connected to the negative terminal.</p>
      answer: "",
      markscheme: [
        // EN: Cathode: Pb<sup>2+</sup> + 2e<sup>−</sup> → Pb.
        "",
        // EN: Anode: 2Br<sup>−</sup> → Br<sub>2</sub> + 2e<sup>−</sup> (accept Br<sup>−</sup> → ½Br<sub>2</sub> + e<sup>−</sup>).
        "",
        // EN: The cathode (where lead forms) is negative.
        "",
      ],
    },

    // ── r3-2-q033 · mcq · exam · SL · Reactivity 3.2.9 · 1 mark
    "r3-2-q033": {
      // EN: <p>Which method gives the best yield of ethanal from ethanol?</p>
      stem: "",
      options: [
        // EN: Warm with acidified potassium dichromate(VI) and distil off the product as it forms.
        "",
        // EN: Heat with acidified potassium dichromate(VI) under reflux.
        "",
        // EN: Heat with hydrogen and a nickel catalyst.
        "",
        // EN: Heat under reflux with excess oxidizing agent, then distil.
        "",
      ],
      hints: [
        // EN: Ethanal can be oxidized further. How do you stop that from happening?
        "",
      ],
      // EN: <p>Ethanal (boiling point 20 °C) is more volatile than ethanol. If it is <strong>distilled off as soon as it forms</strong>, it leaves the oxidizing mixture before it can be oxidized to ethanoic acid.</p>
      solution: "",
      misconception: {
        // EN (option B): Under reflux the ethanal stays in the flask and is oxidized further to ethanoic acid.
        "1": "",
        // EN (option C): Hydrogen and nickel bring about reduction (hydrogenation), not oxidation.
        "2": "",
        // EN (option D): Reflux with excess oxidizing agent converts ethanol all the way to ethanoic acid before you distil.
        "3": "",
      },
    },

    // ── r3-2-q034 · short · exam · SL · Reactivity 3.2.9 · 3 marks
    "r3-2-q034": {
      // EN: <p>Butan-1-ol is heated under reflux with excess acidified potassium dichromate(VI).</p><p>Write equations, using [O] for the oxidizing agent, for the two steps of the oxidation, and name the final organic product.</p>
      stem: "",
      hints: [
        // EN: A primary alcohol is oxidized first to an aldehyde, then to a carboxylic acid.
        "",
        // EN: The first step removes two H atoms, which end up in water. The second adds one O atom.
        "",
      ],
      // EN: <p>Butan-1-ol is primary. Under reflux the intermediate butanal stays in the flask and is oxidized further. The final product is <strong>butanoic acid</strong>. Overall: <span class="chem">CH3CH2CH2CH2OH + 2[O] -> CH3CH2CH2COOH + H2O</span>. The orange dichromate turns green.</p>
      solution: "",
      // EN: <p><span class="chem">CH3CH2CH2CH2OH + [O] -> CH3CH2CH2CHO + H2O</span></p><p><span class="chem">CH3CH2CH2CHO + [O] -> CH3CH2CH2COOH</span></p><p>Final product: butanoic acid.</p>
      answer: "",
      markscheme: [
        // EN: Step 1: butan-1-ol + [O] → butanal + H<sub>2</sub>O, balanced.
        "",
        // EN: Step 2: butanal + [O] → butanoic acid, balanced.
        "",
        // EN: Final product named: butanoic acid.
        "",
      ],
    },

    // ── r3-2-q035 · numeric · exam · SL · Reactivity 3.2.11 · 2 marks
    "r3-2-q035": {
      // EN: <p>0.150 mol of propyne, <span class="chem">CH3C≡CH</span>, is completely hydrogenated to propane. Calculate the volume of hydrogen needed, in dm<sup>3</sup>, at STP.</p>
      stem: "",
      hints: [
        // EN: A triple bond contains two π bonds. How many moles of H<sub>2</sub> does one mole of an alkyne need to become an alkane?
        "",
        // EN: Use V = n × 22.7 dm<sup>3</sup> mol<sup>−1</sup>.
        "",
      ],
      // EN: <div class="worked__math">CH<sub>3</sub>C≡CH + 2H<sub>2</sub> → CH<sub>3</sub>CH<sub>2</sub>CH<sub>3</sub></div><div class="worked__math"><i>n</i>(H<sub>2</sub>) = 2 × 0.150 mol = 0.300 mol</div><div class="worked__math"><i>V</i> = 0.300 mol × 22.7 dm<sup>3</sup> mol<sup>−1</sup> = <b>6.81 dm<sup>3</sup></b></div>
      solution: "",
    },

    // ── r3-2-q036 · order · exam · SL · Reactivity 3.2.3 · 2 marks
    "r3-2-q036": {
      // EN: <p>A student tested four metals, P, Q, R and S, with solutions of each other’s ions:</p><ul><li>R displaced P from a solution of P ions.</li><li>P displaced Q from a solution of Q ions.</li><li>Q displaced S from a solution of S ions.</li><li>S did not displace any of the others.</li></ul><p>Put the metals in order of reactivity, most reactive first.</p>
      stem: "",
      options: [
        // EN: R
        "",
        // EN: P
        "",
        // EN: Q
        "",
        // EN: S
        "",
      ],
      hints: [
        // EN: A metal that displaces another is more reactive than it.
        "",
        // EN: Chain the results: R &gt; P, P &gt; Q, Q &gt; S.
        "",
      ],
      // EN: <p>R &gt; P (R displaces P), P &gt; Q and Q &gt; S. So the order is <strong>R, P, Q, S</strong>.</p>
      solution: "",
    },

    // ── r3-2-q037 · numeric · challenge · SL · Reactivity 3.2.1 · 1 mark
    "r3-2-q037": {
      // EN: <p>Iodine oxidizes thiosulfate ions, <span class="chem">S2O3^2-</span>, to tetrathionate ions, <span class="chem">S4O6^2-</span>. Deduce the average oxidation state of sulfur in <span class="chem">S4O6^2-</span>. Give the answer as a decimal number with its sign.</p>
      stem: "",
      hints: [
        // EN: The oxidation states add up to the charge, −2.
        "",
        // EN: 4x + 6(−2) = −2.
        "",
      ],
      // EN: <div class="worked__math">4<i>x</i> + 6(−2) = −2</div><div class="worked__math">4<i>x</i> = +10</div><div class="worked__math"><i>x</i> = <b>+2.5</b></div><p>A non-integer value is an average: the four sulfur atoms are not all in the same environment. In <span class="chem">S2O3^2-</span> the average is +2, so sulfur is oxidized from +2 to +2.5.</p>
      solution: "",
    },

    // ── r3-2-q038 · order · challenge · SL · Reactivity 3.2.9 · 2 marks
    "r3-2-q038": {
      // EN: <p>Put these one-carbon compounds in order of the oxidation state of the carbon atom, lowest first. (Each step is an oxidation.)</p>
      stem: "",
      options: [
        // EN: methane, <span class="chem">CH4</span>
        "",
        // EN: methanol, <span class="chem">CH3OH</span>
        "",
        // EN: methanal, <span class="chem">HCHO</span>
        "",
        // EN: methanoic acid, <span class="chem">HCOOH</span>
        "",
        // EN: carbon dioxide, <span class="chem">CO2</span>
        "",
      ],
      hints: [
        // EN: Use H = +1 and O = −2 and solve for C in each.
        "",
        // EN: Each extra O, or each two H atoms removed, raises the carbon by 2.
        "",
      ],
      // EN: <div class="worked__math">CH<sub>4</sub>: <i>x</i> + 4 = 0, <i>x</i> = −4</div><div class="worked__math">CH<sub>3</sub>OH: <i>x</i> + 4 − 2 = 0, <i>x</i> = −2</div><div class="worked__math">HCHO: <i>x</i> + 2 − 2 = 0, <i>x</i> = 0</div><div class="worked__math">HCOOH: <i>x</i> + 2 − 4 = 0, <i>x</i> = +2</div><div class="worked__math">CO<sub>2</sub>: <i>x</i> − 4 = 0, <i>x</i> = +4</div><p>Alcohol → aldehyde → carboxylic acid is a series of oxidations, which is why these reactions use an oxidizing agent such as acidified dichromate.</p>
      solution: "",
    },

    // ── r3-2-q039 · short · challenge · SL · Reactivity 3.2.2 · 3 marks
    "r3-2-q039": {
      // EN: <p>In acidic solution, bromate(V) ions, <span class="chem">BrO3-</span>, oxidize iodide ions to iodine and are themselves reduced to bromide ions.</p><p>Deduce the two half-equations and the overall ionic equation.</p>
      stem: "",
      hints: [
        // EN: Br goes from +5 to −1: that is 6 electrons.
        "",
        // EN: Multiply the iodide half-equation by 3.
        "",
      ],
      // EN: <p>Bromate: one Br each side; 3 O need 3H<sub>2</sub>O on the right; 6H<sup>+</sup> on the left; charge −1 + 6 = +5 on the left and −1 on the right, so add 6e<sup>−</sup> to the left. Iodide releases 2e<sup>−</sup> per I<sub>2</sub>, so multiply by 3 and add. Charge check: −1 + 6 − 6 = −1 on the left and −1 on the right.</p>
      solution: "",
      // EN: <p>Reduction: <span class="chem">BrO3- + 6H+ + 6e- -> Br- + 3H2O</span></p><p>Oxidation: <span class="chem">2I- -> I2 + 2e-</span></p><p>Overall: <span class="chem">BrO3- + 6H+ + 6I- -> Br- + 3I2 + 3H2O</span></p>
      answer: "",
      markscheme: [
        // EN: BrO<sub>3</sub><sup>−</sup> + 6H<sup>+</sup> + 6e<sup>−</sup> → Br<sup>−</sup> + 3H<sub>2</sub>O.
        "",
        // EN: 2I<sup>−</sup> → I<sub>2</sub> + 2e<sup>−</sup>.
        "",
        // EN: Overall: BrO<sub>3</sub><sup>−</sup> + 6H<sup>+</sup> + 6I<sup>−</sup> → Br<sup>−</sup> + 3I<sub>2</sub> + 3H<sub>2</sub>O.
        "",
      ],
    },

    // ── r3-2-q040 · mcq · challenge · SL · Reactivity 3.2.9 · 1 mark
    "r3-2-q040": {
      // EN: <p>Ethanol is oxidized to ethanoic acid by acidified dichromate(VI), which is reduced to <span class="chem">Cr^3+</span>. The half-equations are:</p><p><span class="chem">Cr2O7^2- + 14H+ + 6e- -> 2Cr^3+ + 7H2O</span></p><p><span class="chem">CH3CH2OH + H2O -> CH3COOH + 4H+ + 4e-</span></p><p>What is the mole ratio of dichromate(VI) ions to ethanol in the overall equation?</p>
      stem: "",
      options: [
        // EN: 3 : 2
        "",
        // EN: 2 : 3
        "",
        // EN: 1 : 1
        "",
        // EN: 1 : 3
        "",
      ],
      hints: [
        // EN: Find the lowest common multiple of 6 and 4.
        "",
      ],
      // EN: <p>The lowest common multiple of 6 and 4 is 12. So 2Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> accept 12e<sup>−</sup>, and 3CH<sub>3</sub>CH<sub>2</sub>OH release 12e<sup>−</sup>. The ratio is <strong>2 : 3</strong>: <span class="chem">2Cr2O7^2- + 3CH3CH2OH + 16H+ -> 4Cr^3+ + 3CH3COOH + 11H2O</span>.</p>
      solution: "",
      misconception: {
        // EN (option A): This is the right pair of numbers the wrong way round. Dichromate takes 6 electrons each and ethanol gives 4, so fewer dichromate ions are needed.
        "0": "",
        // EN (option C): The two half-equations transfer different numbers of electrons, 6 and 4, so they cannot combine 1 : 1.
        "2": "",
        // EN (option D): This is the ratio for an oxidation to ethanal (2 electrons per ethanol). Here ethanol releases 4 electrons.
        "3": "",
      },
    },

    // ── r3-2-q041 · numeric · challenge · SL · Reactivity 3.2.4 · 3 marks
    "r3-2-q041": {
      // EN: <p>A 2.00 g sample of a powder of zinc and copper is added to excess dilute hydrochloric acid. When the reaction stops, 0.512 dm<sup>3</sup> of hydrogen has been collected, measured at STP. Calculate the percentage by mass of zinc in the powder.</p>
      stem: "",
      hints: [
        // EN: Only one of the two metals reacts with the acid. Which one?
        "",
        // EN: Find n(H<sub>2</sub>) using 22.7 dm<sup>3</sup> mol<sup>−1</sup>. Each Zn gives one H<sub>2</sub>.
        "",
      ],
      // EN: <div class="worked__math">Zn + 2HCl → ZnCl<sub>2</sub> + H<sub>2</sub>; copper does not react</div><div class="worked__math"><i>n</i>(H<sub>2</sub>) = 0.512 dm<sup>3</sup> / 22.7 dm<sup>3</sup> mol<sup>−1</sup> = 0.022555 mol = <i>n</i>(Zn)</div><div class="worked__math"><i>m</i>(Zn) = 0.022555 mol × 65.38 g mol<sup>−1</sup> = 1.4747 g</div><div class="worked__math">% Zn = 1.4747 g / 2.00 g × 100 = <b>73.7 %</b></div>
      solution: "",
    },

    // ── r3-2-q042 · multi · challenge · SL · Reactivity 3.2.7 · 2 marks
    "r3-2-q042": {
      // EN: <p>Which statements about charging a secondary cell are correct? Select all that apply.</p>
      stem: "",
      options: [
        // EN: The electrode that was the anode during discharge becomes the cathode.
        "",
        // EN: Charging is non-spontaneous, so it needs an external source of electrical energy.
        "",
        // EN: Each electrode reaction runs in the reverse direction to discharge.
        "",
        // EN: Charging converts chemical energy into electrical energy.
        "",
        // EN: Oxidation still happens at the same electrode as during discharge.
        "",
      ],
      hints: [
        // EN: During charging, the cell behaves as an electrolytic cell.
        "",
      ],
      // EN: <p>Charging reverses both electrode reactions using electrical energy from outside. The electrode that was oxidized during discharge is now reduced, so it becomes the cathode. Electrical energy is stored as chemical energy.</p>
      solution: "",
      misconception: {
        // EN (option D): That describes discharge. Charging stores energy: electrical energy is converted into chemical energy.
        "3": "",
        // EN (option E): Every electrode reaction is reversed, so the electrode where oxidation happened now has reduction.
        "4": "",
      },
    },

    // ── r3-2-q043 · short · challenge · SL · Reactivity 3.2.10 · 3 marks
    "r3-2-q043": {
      // EN: <p>X, Y and Z are three isomers with the formula <span class="chem">C4H10O</span>. They are all alcohols.</p><ul><li>X is oxidized by hot acidified dichromate(VI) to <span class="chem">C4H8O</span>, which is not oxidized further, even under reflux. Reducing this product gives back X.</li><li>Y, heated under reflux with the same reagent, gives a carboxylic acid with an unbranched chain.</li><li>Z does not change the colour of the reagent.</li></ul><p>Identify X, Y and Z.</p>
      stem: "",
      hints: [
        // EN: A product that cannot be oxidized further, and that is reduced back to a secondary alcohol, is a ketone.
        "",
        // EN: Which C<sub>4</sub>H<sub>10</sub>O alcohol has no H atom on the carbon bonded to OH?
        "",
      ],
      // EN: <p>X gives a ketone (C<sub>4</sub>H<sub>8</sub>O) that cannot be oxidized further, so X is secondary: butan-2-ol. Y gives an unbranched carboxylic acid, so it is the unbranched primary alcohol butan-1-ol. Z does not react, so it is tertiary: 2-methylpropan-2-ol. (The fourth isomer, 2-methylpropan-1-ol, is primary but branched.)</p>
      solution: "",
      // EN: <p>X: butan-2-ol, <span class="chem">CH3CH(OH)CH2CH3</span> (a secondary alcohol, oxidized to butanone).</p><p>Y: butan-1-ol, <span class="chem">CH3CH2CH2CH2OH</span> (primary, oxidized to butanoic acid).</p><p>Z: 2-methylpropan-2-ol, <span class="chem">(CH3)3COH</span> (tertiary, not oxidized).</p>
      answer: "",
      markscheme: [
        // EN: X is butan-2-ol (secondary, gives the ketone butanone).
        "",
        // EN: Y is butan-1-ol (primary, unbranched chain, gives butanoic acid).
        "",
        // EN: Z is 2-methylpropan-2-ol (tertiary: the dichromate stays orange).
        "",
      ],
    },

    // ── r3-2-q044 · numeric · challenge · SL · Reactivity 3.2.11 · 2 marks
    "r3-2-q044": {
      // EN: <p>1.00 mol of a mixture of propene and propyne needs exactly 1.35 mol of hydrogen to convert it completely to propane. Calculate the amount, in mol, of propyne in the mixture.</p>
      stem: "",
      hints: [
        // EN: Propene takes 1 mol of H<sub>2</sub> per mole; propyne takes 2.
        "",
        // EN: Let the amount of propyne be y. Then 2y + 1(1.00 − y) = 1.35.
        "",
      ],
      // EN: <div class="worked__math">2<i>y</i> + (1.00 − <i>y</i>) = 1.35</div><div class="worked__math"><i>y</i> + 1.00 = 1.35</div><div class="worked__math"><i>y</i> = <b>0.350 mol</b> of propyne</div><p>The mixture contains 0.350 mol of propyne and 0.650 mol of propene.</p>
      solution: "",
    },

    // ── r3-2-q045 · mcq · challenge · SL · Reactivity 3.2.6 · 1 mark
    "r3-2-q045": {
      // EN: <p>A voltaic cell is made from copper in <span class="chem">Cu^2+(aq)</span> and an unknown metal M in a solution of its ions. Electrons flow through the wire from the copper electrode to M. What can be deduced?</p>
      stem: "",
      options: [
        // EN: M is more reactive than copper and is the anode.
        "",
        // EN: M is less reactive than copper and is the cathode.
        "",
        // EN: M is the anode, because electrons flow towards it.
        "",
        // EN: Cu<sup>2+</sup> ions are reduced at the copper electrode.
        "",
      ],
      hints: [
        // EN: Electrons leave the electrode where oxidation happens.
        "",
      ],
      // EN: <p>Electrons leave copper, so copper is oxidized: copper is the anode and the more reactive metal of the pair. M ions are reduced at M, the cathode. So <strong>M is less reactive than copper</strong>; silver would behave like this.</p>
      solution: "",
      misconception: {
        // EN (option A): Electrons leave the anode. They leave copper here, so copper is the anode and is the more reactive metal.
        "0": "",
        // EN (option C): Electrons flow towards the cathode, where they are used in reduction.
        "2": "",
        // EN (option D): Electrons leave the copper electrode, so copper is oxidized there: Cu → Cu<sup>2+</sup> + 2e<sup>−</sup>.
        "3": "",
      },
    },

    // ── r3-2-q046 · short · challenge · SL · Reactivity 3.2.7 · 3 marks
    "r3-2-q046": {
      // EN: <p>Discuss one advantage and one disadvantage of a hydrogen fuel cell compared with a lithium-ion secondary cell for powering a car, and give one advantage of the secondary cell.</p>
      stem: "",
      hints: [
        // EN: A fuel cell uses a continuous supply of fuel. A secondary cell stores its reactants inside and is recharged.
        "",
      ],
      // EN: <p>Good answers weigh both sides: the fuel cell refuels fast and emits only water, but hydrogen is difficult to store and is mainly made from fossil fuels at present. The secondary cell is recharged from the grid, but recharging is slow and the cell slowly loses capacity.</p>
      solution: "",
      // EN: <p>Fuel cell advantage: it can be refuelled quickly and runs for as long as hydrogen is supplied; its only product is water. Fuel cell disadvantage: hydrogen is hard to store and transport (a flammable gas needing high pressure), and most hydrogen is made from fossil fuels; the catalysts are expensive. Secondary cell advantage: it can be recharged from the electricity grid, with no fuel to store, and the infrastructure already exists.</p>
      answer: "",
      markscheme: [
        // EN: Fuel cell advantage, e.g. continuous supply / fast refuelling / only water is produced.
        "",
        // EN: Fuel cell disadvantage, e.g. hydrogen storage or transport is difficult / hydrogen often made from fossil fuels / expensive catalyst.
        "",
        // EN: Secondary cell advantage, e.g. recharged from mains electricity / no fuel storage / widely available charging.
        "",
      ],
    },

    // ── r3-2-q047 · mcq · foundation · SL · Reactivity 3.2.5 · 1 mark
    "r3-2-q047": {
      // EN: <p>A cell is made from a zinc electrode in <span class="chem">Zn^2+(aq)</span> and a copper electrode in <span class="chem">Cu^2+(aq)</span>, joined by a wire and a salt bridge. In which direction do electrons flow?</p>
      stem: "",
      options: [
        // EN: through the wire, from the copper electrode to the zinc electrode
        "",
        // EN: through the wire, from the zinc electrode to the copper electrode
        "",
        // EN: through the salt bridge, from the zinc half-cell to the copper half-cell
        "",
        // EN: through the solutions, from the copper half-cell to the zinc half-cell
        "",
      ],
      hints: [
        // EN: Which metal is higher in the activity series, and so is oxidized?
        "",
        // EN: Electrons flow in the wire from the anode to the cathode.
        "",
      ],
      // EN: <p>Zinc is oxidized: <span class="chem">Zn -> Zn^2+ + 2e-</span>, so zinc is the anode. The electrons travel <strong>through the wire from zinc to copper</strong>, where <span class="chem">Cu^2+ + 2e- -> Cu</span> takes place.</p>
      solution: "",
      misconception: {
        // EN (option A): Zinc is the more reactive metal, so it is oxidized: it releases electrons. They leave the zinc electrode.
        "0": "",
        // EN (option C): Electrons do not travel through the salt bridge. Ions carry the current there, and electrons only move in the metal wire.
        "2": "",
        // EN (option D): Electrons do not travel through solutions. They move in the wire, and the direction is from the metal that is oxidized.
        "3": "",
      },
    },

    // ── r3-2-q048 · multi · exam · SL · Reactivity 3.2.5 · 1 mark
    "r3-2-q048": {
      // EN: <p>Which statements are true for <strong>both</strong> a voltaic cell and an electrolytic cell? Select all that apply.</p>
      stem: "",
      options: [
        // EN: Oxidation takes place at the anode.
        "",
        // EN: Reduction takes place at the cathode.
        "",
        // EN: In the external circuit, electrons flow from the anode towards the cathode.
        "",
        // EN: The anode is the negative electrode.
        "",
        // EN: The overall reaction is spontaneous.
        "",
      ],
      hints: [
        // EN: The names anode and cathode depend on the process at the electrode. The signs depend on the kind of cell.
        "",
      ],
      // EN: <p>The anode is always where oxidation happens and the cathode is where reduction happens. In both kinds of cell the electrons leave the anode and arrive at the cathode through the external circuit. The signs of the electrodes and whether the reaction is spontaneous are different.</p>
      solution: "",
      misconception: {
        // EN (option D): The anode is negative in a voltaic cell but positive in an electrolytic cell, because it is joined to the positive terminal of the power supply.
        "3": "",
        // EN (option E): A voltaic cell uses a spontaneous reaction. An electrolytic cell is driven by a power supply because its reaction is not spontaneous.
        "4": "",
      },
    },

    // ── r3-2-q049 · short · exam · SL · Reactivity 3.2.5 · 2 marks
    "r3-2-q049": {
      // EN: <p>A voltaic cell is built from a magnesium electrode in <span class="chem">Mg^2+(aq)</span> and a silver electrode in <span class="chem">Ag+(aq)</span>. Identify the electrode at which reduction takes place, give its sign, and state the direction of electron flow in the external circuit.</p>
      stem: "",
      hints: [
        // EN: Which metal is more reactive? That one is oxidized, so it is the anode.
        "",
      ],
      // EN: <p>Magnesium is above silver in the activity series, so Mg is oxidized (anode, negative). Silver ions are reduced at the other electrode (cathode, positive).</p>
      solution: "",
      // EN: <p>Reduction takes place at the silver electrode, <span class="chem">Ag+ + e- -> Ag</span>. It is the cathode and is positive (+). Electrons flow through the external wire from the magnesium electrode (the anode) to the silver electrode.</p>
      answer: "",
      markscheme: [
        // EN: Silver electrode is where reduction occurs (the cathode), and it is positive.
        "",
        // EN: Electrons flow from the magnesium electrode (anode) to the silver electrode (cathode) through the external circuit.
        "",
      ],
    },

    // ── r3-2-q050 · mcq · foundation · SL · Reactivity 3.2.10 · 1 mark
    "r3-2-q050": {
      // EN: <p>Lithium aluminium hydride, <span class="chem">LiAlH4</span>, reduces carbonyl compounds. Which species attacks the partly positive carbon atom of the C=O group?</p>
      stem: "",
      options: [
        // EN: the hydrogen ion, <span class="chem">H+</span>
        "",
        // EN: the hydroxide ion, <span class="chem">OH-</span>
        "",
        // EN: a hydrogen radical, <span class="chem">H•</span>
        "",
        // EN: the hydride ion, <span class="chem">H-</span>
        "",
      ],
      hints: [
        // EN: The carbon of C=O is δ+. What kind of species is attracted to it?
        "",
      ],
      // EN: <p>The hydride ion, <span class="chem">H-</span>, has a pair of electrons and is attracted to the δ+ carbon. It bonds to carbon. The oxygen then gains an H<sup>+</sup> to form the O–H bond of the alcohol.</p>
      solution: "",
      misconception: {
        // EN (option A): A positive ion is repelled by the partly positive carbon. The attacking species has a pair of electrons to donate.
        "0": "",
        // EN (option B): Hydroxide would add an OH group, which is not what a reducing agent does. Reduction adds hydrogen.
        "1": "",
        // EN (option C): Radicals are not involved. The reducing agent donates an electron pair, as the hydride ion does.
        "2": "",
      },
    },

    // ── r3-2-q051 · short · exam · SL · Reactivity 3.2.10 · 2 marks
    "r3-2-q051": {
      // EN: <p>Butanal, <span class="chem">CH3CH2CH2CHO</span>, is reduced by a hydride reducing agent. Write an equation for the reaction, using [H] for the reducing agent, and name the product. State whether the product is a primary, secondary or tertiary alcohol.</p>
      stem: "",
      hints: [
        // EN: An aldehyde is reduced to the primary alcohol with the same carbon chain.
        "",
      ],
      // EN: <p>The C=O of the aldehyde becomes a C–OH. Two hydrogen atoms are added: one to carbon and one to oxygen. The OH carbon is bonded to one other carbon, so it is primary.</p>
      solution: "",
      // EN: <p><span class="chem">CH3CH2CH2CHO + 2[H] -> CH3CH2CH2CH2OH</span>. The product is butan-1-ol, a primary alcohol.</p>
      answer: "",
      markscheme: [
        // EN: CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CHO + 2[H] → CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CH<sub>2</sub>OH (balanced, with 2[H]).
        "",
        // EN: Butan-1-ol, a primary alcohol.
        "",
      ],
    },

    // ── r3-2-q052 · multi · exam · SL · Reactivity 3.2.10 · 1 mark
    "r3-2-q052": {
      // EN: <p>Which compounds give propan-1-ol when reduced with a suitable hydride reducing agent? Select all that apply.</p>
      stem: "",
      options: [
        // EN: propanal, <span class="chem">CH3CH2CHO</span>
        "",
        // EN: propanoic acid, <span class="chem">CH3CH2COOH</span>
        "",
        // EN: propanone, <span class="chem">CH3COCH3</span>
        "",
        // EN: propene, <span class="chem">CH3CH=CH2</span>
        "",
      ],
      hints: [
        // EN: The OH carbon of propan-1-ol is at the end of the chain. Which carbonyl groups sit at the end of a chain?
        "",
      ],
      // EN: <p>An aldehyde is reduced to a primary alcohol, and so is a carboxylic acid (the aldehyde formed on the way reacts further). A ketone gives a secondary alcohol, and an alkene gives an alkane.</p>
      solution: "",
      misconception: {
        // EN (option C): A ketone is reduced to a <em>secondary</em> alcohol: propanone gives propan-2-ol.
        "2": "",
        // EN (option D): Hydrogen adds across a C=C bond (hydrogenation) to give propane, not an alcohol.
        "3": "",
      },
    },

  }
});
