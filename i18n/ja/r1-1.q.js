/* r1-1.q — ja question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'r1-1.q', {
  questions: {

    // ── r1-1-q001 · mcq · foundation · SL · Reactivity 1.1.1 · 1 mark
    "r1-1-q001": {
      // EN: <p>Which statement about heat and temperature is correct?</p>
      stem: "",
      options: [
        // EN: Heat and temperature are both measured in joules.
        "",
        // EN: A large mass of water at 30 °C has a higher temperature than a small mass of water at 30 °C, because it holds more energy.
        "",
        // EN: Temperature is the total kinetic energy of all the particles in a sample.
        "",
        // EN: Heat is energy transferred because of a temperature difference; temperature is a measure of the average kinetic energy of the particles.
        "",
      ],
      hints: [
        // EN: One of the two quantities depends on how much substance there is. The other does not.
        "",
        // EN: Which one does a thermometer read?
        "",
      ],
      // EN: <p>Heat is energy that flows because of a temperature difference (unit J). Temperature measures the average kinetic energy of the particles (unit K or °C) and does not depend on the amount of substance.</p>
      solution: "",
      misconception: {
        // EN (option A): Heat is energy, so it is in joules. Temperature is measured in kelvin or degrees Celsius.
        "0": "",
        // EN (option B): Both samples are at 30 °C, so they have the same temperature. The large one holds more energy in total, but temperature depends on the <em>average</em> kinetic energy, not the total.
        "1": "",
        // EN (option C): If temperature were the total, a bath would be “hotter” than a cup of boiling water. Temperature measures the <em>average</em> kinetic energy per particle.
        "2": "",
      },
    },

    // ── r1-1-q002 · mcq · foundation · SL · Reactivity 1.1.1 · 1 mark
    "r1-1-q002": {
      // EN: <p>Sodium hydroxide solution is neutralized by hydrochloric acid in a polystyrene cup. A thermometer in the cup shows a rise in temperature.</p><p>What is the <strong>system</strong> in this experiment?</p>
      stem: "",
      options: [
        // EN: The thermometer, because it measures the change
        "",
        // EN: The reacting substances: the acid and the alkali
        "",
        // EN: The water and the cup, because their temperature changes
        "",
        // EN: The whole laboratory, because energy is conserved
        "",
      ],
      hints: [
        // EN: The system is what you are studying. The surroundings are everything else.
        "",
      ],
      // EN: <p>The system is the reacting chemicals. The water they are dissolved in, the cup, the thermometer and the air are the surroundings. The thermometer shows that energy left the system and entered the surroundings.</p>
      solution: "",
      misconception: {
        // EN (option A): The thermometer is part of the surroundings. It measures the surroundings, not the system.
        "0": "",
        // EN (option C): The water and the cup warm up because energy is transferred <em>to</em> them. That makes them the surroundings.
        "2": "",
        // EN (option D): Energy is conserved in the system and surroundings together, but the system is only the part you are studying: the reaction.
        "3": "",
      },
    },

    // ── r1-1-q003 · multi · foundation · SL · Reactivity 1.1.1 · 1 mark
    "r1-1-q003": {
      // EN: <p>Sample X is 100 g of water and sample Y is 400 g of water, both at 20 °C. Each sample is given exactly 2.0 kJ of heat.</p><p>Select <strong>all</strong> the correct statements.</p>
      stem: "",
      options: [
        // EN: Both samples received the same amount of heat.
        "",
        // EN: X has a larger temperature rise than Y.
        "",
        // EN: Both samples end at the same temperature, because they received the same heat.
        "",
        // EN: The average kinetic energy of the particles increases more in X than in Y.
        "",
      ],
      hints: [
        // EN: The heat is the same. The number of particles sharing it is not.
        "",
        // EN: Temperature follows the average kinetic energy per particle.
        "",
      ],
      // EN: <p>Both received 2.0 kJ. X has a quarter of the mass, so its temperature rise is four times larger: 2000 ÷ (100 × 4.18) = 4.8 K for X and 2000 ÷ (400 × 4.18) = 1.2 K for Y. The larger temperature rise means the average kinetic energy of the particles in X rose more.</p>
      solution: "",
      misconception: {
        // EN (option C): The same heat is shared among four times as many particles in Y, so Y warms by only a quarter as much. Equal heat does not mean equal temperature.
        "2": "",
      },
    },

    // ── r1-1-q004 · mcq · exam · SL · Reactivity 1.1.1 · 1 mark
    "r1-1-q004": {
      // EN: <p>Which statement is true for <strong>any</strong> chemical reaction carried out in an insulated, closed container?</p>
      stem: "",
      options: [
        // EN: Energy is created when bonds form.
        "",
        // EN: The total energy of the system and surroundings decreases in an exothermic reaction.
        "",
        // EN: The energy lost by the system equals the energy gained by the surroundings.
        "",
        // EN: Energy can only move from the surroundings to the system.
        "",
      ],
      hints: [
        // EN: Think about the law of conservation of energy.
        "",
      ],
      // EN: <p>Energy is conserved. Whatever energy leaves the system enters the surroundings (exothermic), or whatever leaves the surroundings enters the system (endothermic). The total energy does not change.</p>
      solution: "",
      misconception: {
        // EN (option A): Energy is never created or destroyed. Forming bonds releases energy that was already stored in the system.
        "0": "",
        // EN (option B): The system loses energy in an exothermic reaction, but the surroundings gain exactly that amount. The total stays the same.
        "1": "",
        // EN (option D): That describes only endothermic reactions. In exothermic reactions energy moves the other way.
        "3": "",
      },
    },

    // ── r1-1-q005 · short · exam · SL · Reactivity 1.1.1 · 2 marks
    "r1-1-q005": {
      // EN: <p>A spark from a sparkler is at a temperature of over 1000 °C, yet a spark landing on your hand rarely burns it. A cup of water at 70 °C spilled on your hand can cause a serious burn.</p><p>Explain this difference in terms of heat and temperature.</p>
      stem: "",
      hints: [
        // EN: Which quantity burns you: the temperature of the object, or the energy it transfers to your skin?
        "",
        // EN: Think about how much substance there is in each case.
        "",
      ],
      // EN: <p>Temperature tells you the average kinetic energy of the particles. Heat is the energy actually transferred, and it depends on the mass as well as the temperature change (<i>Q</i> = <i>mc</i>Δ<i>T</i>). A tiny spark has few particles, so it transfers little heat. A cupful of water transfers much more.</p>
      solution: "",
      // EN: <p>The spark is at a very high temperature, so its particles have a high average kinetic energy, but its mass is tiny, so it holds little energy and transfers very little heat to the skin. The water is at a lower temperature but has a much larger mass, so it transfers far more heat as it cools.</p>
      answer: "",
      markscheme: [
        // EN: High temperature of the spark means a high average kinetic energy of its particles, BUT its mass is very small, so the heat transferred is small.
        "",
        // EN: The water has a much larger mass, so much more heat (energy) is transferred to the skin, even though its temperature is lower. (Accept reference to Q = mcΔT: Q depends on mass as well as on ΔT.)
        "",
      ],
    },

    // ── r1-1-q006 · mcq · foundation · SL · Reactivity 1.1.2 · 1 mark
    "r1-1-q006": {
      // EN: <p>When solid ammonium chloride dissolves in water, the temperature of the water falls.</p><p>Which row describes this process?</p>
      stem: "",
      options: [
        // EN: exothermic; Δ<i>H</i> negative, because the water loses heat
        "",
        // EN: endothermic; Δ<i>H</i> negative
        "",
        // EN: endothermic; Δ<i>H</i> positive
        "",
        // EN: exothermic; Δ<i>H</i> positive
        "",
      ],
      hints: [
        // EN: The thermometer is in the surroundings. If they get colder, which way did energy move?
        "",
      ],
      // EN: <p>The temperature of the surroundings falls, so energy moved from the surroundings into the system. The process is endothermic and Δ<i>H</i> is positive.</p>
      solution: "",
      misconception: {
        // EN (option A): The water (the surroundings) loses heat, but it loses it <em>to</em> the system. The system gains energy, so the process is endothermic.
        "0": "",
        // EN (option B): Endothermic is right, but the system gains energy, so its enthalpy change is positive.
        "1": "",
        // EN (option D): A fall in temperature of the surroundings means energy went into the system: endothermic. And exothermic changes always have a negative ΔH.
        "3": "",
      },
    },

    // ── r1-1-q007 · multi · foundation · SL · Reactivity 1.1.2 · 1 mark
    "r1-1-q007": {
      // EN: <p>Select <strong>all</strong> the processes that are exothermic.</p>
      stem: "",
      options: [
        // EN: Combustion of methane
        "",
        // EN: Water freezing to ice
        "",
        // EN: Ethanol evaporating from your skin
        "",
        // EN: Thermal decomposition of calcium carbonate
        "",
        // EN: Neutralization of nitric acid by sodium hydroxide
        "",
      ],
      hints: [
        // EN: Physical changes count too. Particles coming closer together release energy.
        "",
        // EN: A reaction that only keeps going while you heat it is taking energy in.
        "",
      ],
      // EN: <p>Exothermic: combustion, freezing (particles come together and release energy) and neutralization. Endothermic: evaporation and thermal decomposition, which both need energy to be supplied.</p>
      solution: "",
      misconception: {
        // EN (option C): Evaporation needs energy to separate the molecules. It takes that energy from your skin, which is why it feels cold: endothermic.
        "2": "",
        // EN (option D): Calcium carbonate only decomposes while it is strongly heated. It needs a continuous supply of energy: endothermic.
        "3": "",
      },
    },

    // ── r1-1-q008 · mcq · foundation · SL · Reactivity 1.1.2 · 1 mark
    "r1-1-q008": {
      // EN: <p>Magnesium ribbon is added to dilute hydrochloric acid in a test tube. The tube feels warm.</p><p>Which statement is correct?</p>
      stem: "",
      options: [
        // EN: Energy is transferred from the surroundings to the system, and Δ<i>H</i> is positive.
        "",
        // EN: Energy is transferred from the system to the surroundings, and Δ<i>H</i> is positive.
        "",
        // EN: No energy is transferred; the tube is warm because gas is produced.
        "",
        // EN: Energy is transferred from the system to the surroundings, and Δ<i>H</i> is negative.
        "",
      ],
      hints: [
        // EN: The tube and your hand are the surroundings. They gained energy.
        "",
      ],
      // EN: <p>The surroundings warm up, so energy moved from the system to the surroundings. The reaction is exothermic and Δ<i>H</i> is negative.</p>
      solution: "",
      misconception: {
        // EN (option A): That would make the tube feel cold. A warm tube means the surroundings gained energy.
        "0": "",
        // EN (option B): The direction is right, but the system lost energy, so its enthalpy change is negative.
        "1": "",
        // EN (option C): Making a gas does not warm anything by itself. The warmth is energy released by the reaction.
        "2": "",
      },
    },

    // ── r1-1-q009 · short · exam · SL · Reactivity 1.1.2 · 2 marks
    "r1-1-q009": {
      // EN: <p>A student writes: “An instant cold pack is endothermic, so it gives out cold to your skin.”</p><p>Explain what really happens, in terms of energy transfer between the system and the surroundings.</p>
      stem: "",
      hints: [
        // EN: Heat always flows from hotter to colder. Which is hotter, your skin or the pack?
        "",
      ],
      // EN: <p>In an endothermic process energy is transferred from the surroundings to the system. Your skin is part of the surroundings, so it loses energy to the pack and its temperature drops. That is what “feels cold” means.</p>
      solution: "",
      // EN: <p>The dissolving in the pack is endothermic: the system absorbs energy from its surroundings, which include your skin. Your skin loses energy (heat flows from the skin into the pack), so its temperature falls. “Cold” is not transferred; energy is transferred the other way.</p>
      answer: "",
      markscheme: [
        // EN: The system (the reaction or dissolving in the pack) absorbs energy / heat from the surroundings.
        "",
        // EN: Energy (heat) flows from the skin to the pack, so the temperature of the skin (surroundings) decreases. (Do not accept “cold is transferred”.)
        "",
      ],
    },

    // ── r1-1-q010 · mcq · exam · SL · Reactivity 1.1.2 · 1 mark
    "r1-1-q010": {
      // EN: <p>Barium hydroxide crystals are mixed with solid ammonium chloride in a beaker standing on a wet wooden block. After a minute, the water under the beaker freezes.</p><p>Which statement explains this observation?</p>
      stem: "",
      options: [
        // EN: The reaction releases energy, which turns the water into ice.
        "",
        // EN: The products are more stable than the reactants, so the surroundings cool.
        "",
        // EN: The reaction absorbs energy from its surroundings, including the water, so the water cools until it freezes.
        "",
        // EN: The reaction gives out cold, which passes through the glass into the water.
        "",
      ],
      hints: [
        // EN: For water to freeze, it must lose energy. Where does that energy go?
        "",
      ],
      // EN: <p>The reaction is strongly endothermic. It takes energy from its surroundings: the beaker and the water underneath. The water loses so much energy that it freezes.</p>
      solution: "",
      misconception: {
        // EN (option A): Water freezes when it <em>loses</em> energy. A reaction that released energy would warm the water.
        "0": "",
        // EN (option B): If the products were more stable (lower in energy), energy would be released and the surroundings would warm.
        "1": "",
        // EN (option D): Cold is not a form of energy that moves. Energy moves from the warmer water into the reaction.
        "3": "",
      },
    },

    // ── r1-1-q011 · mcq · foundation · SL · Reactivity 1.1.3 · 1 mark
    "r1-1-q011": {
      // EN: <p>Which description matches the energy profile of an <strong>exothermic</strong> reaction?</p>
      stem: "",
      options: [
        // EN: Products drawn above the reactants; Δ<i>H</i> arrow pointing up.
        "",
        // EN: Products drawn below the reactants; Δ<i>H</i> arrow pointing down from the reactant level to the product level.
        "",
        // EN: Products drawn below the reactants; Δ<i>H</i> arrow drawn from the top of the hump down to the products.
        "",
        // EN: Products drawn below the reactants; Δ<i>H</i> arrow pointing up from the products to the reactants.
        "",
      ],
      hints: [
        // EN: In an exothermic reaction energy is released. Do the products end up with more or less energy?
        "",
      ],
      // EN: <p>Exothermic: the products are lower in energy than the reactants. The Δ<i>H</i> arrow starts at the reactant level and points down to the product level, and Δ<i>H</i> is negative.</p>
      solution: "",
      misconception: {
        // EN (option A): That is an endothermic profile: the products have more energy than the reactants.
        "0": "",
        // EN (option C): The levels are right, but Δ<i>H</i> compares reactants with products only. An arrow from the top of the hump is a different quantity.
        "2": "",
        // EN (option D): The levels are right, but Δ<i>H</i> always goes <em>from</em> reactants <em>to</em> products, so the arrow points down here.
        "3": "",
      },
    },

    // ── r1-1-q012 · mcq · foundation · SL · Reactivity 1.1.3 · 1 mark
    "r1-1-q012": {
      // EN: <p>Which pair of axis labels is correct for an energy profile?</p>
      stem: "",
      options: [
        // EN: y-axis: temperature; x-axis: time
        "",
        // EN: y-axis: potential energy; x-axis: reaction coordinate
        "",
        // EN: y-axis: potential energy; x-axis: time
        "",
        // EN: y-axis: Δ<i>H</i>; x-axis: temperature
        "",
      ],
      hints: [
        // EN: The profile compares the stored energy of reactants and products as the reaction proceeds.
        "",
      ],
      // EN: <p>Potential energy (or enthalpy) on the y-axis and reaction coordinate (progress of reaction) on the x-axis.</p>
      solution: "",
      misconception: {
        // EN (option A): Those are the axes of a temperature–time graph from a calorimetry experiment, not an energy profile.
        "0": "",
        // EN (option C): The x-axis shows the progress from reactants to products, not time. A reaction does not move along the profile at a steady pace.
        "2": "",
        // EN (option D): Δ<i>H</i> is shown as an arrow <em>on</em> the profile, not as an axis.
        "3": "",
      },
    },

    // ── r1-1-q013 · mcq · foundation · SL · Reactivity 1.1.3 · 1 mark
    "r1-1-q013": {
      // EN: <p>For the reaction A → B, Δ<i>H</i> = +45 <span class="unit">kJ mol-1</span>.</p><p>Which statement is correct?</p>
      stem: "",
      options: [
        // EN: B is more stable than A, because Δ<i>H</i> is positive.
        "",
        // EN: A is more stable than B, because A is lower in energy.
        "",
        // EN: A and B are equally stable, because energy is conserved.
        "",
        // EN: The stability cannot be compared without the activation energy.
        "",
      ],
      hints: [
        // EN: Positive Δ<i>H</i>: are the products above or below the reactants on a profile?
        "",
      ],
      // EN: <p>Δ<i>H</i> is positive, so B is 45 kJ mol<sup>−1</sup> higher in energy than A. The lower-energy substance, A, is more stable.</p>
      solution: "",
      misconception: {
        // EN (option A): A positive Δ<i>H</i> means B has <em>more</em> energy than A. Higher energy means less stable.
        "0": "",
        // EN (option C): Energy is conserved overall, but 45 kJ mol<sup>−1</sup> moves from the surroundings into the system, so B ends up higher in energy than A.
        "2": "",
        // EN (option D): Relative stability depends only on the energy of A compared with B. The activation energy affects how fast the reaction goes.
        "3": "",
      },
    },

    // ── r1-1-q014 · mcq · exam · SL · Reactivity 1.1.3 · 1 mark
    "r1-1-q014": {
      // EN: <p>For C(graphite) → C(diamond), Δ<i>H</i> = +1.9 <span class="unit">kJ mol-1</span>.</p><p>Which statement is correct?</p>
      stem: "",
      options: [
        // EN: Diamond is more stable than graphite, because diamond is harder.
        "",
        // EN: The conversion of graphite into diamond is exothermic.
        "",
        // EN: Diamond turns into graphite quickly at room temperature, because graphite is more stable.
        "",
        // EN: Graphite is more stable than diamond, because graphite has lower enthalpy.
        "",
      ],
      hints: [
        // EN: Use the sign of Δ<i>H</i> to place the two forms on an energy profile.
        "",
      ],
      // EN: <p>Δ<i>H</i> is positive, so diamond is higher in energy than graphite. Graphite, the lower-energy form, is more stable. The reverse change is exothermic but very slow, which is a question of rate (Reactivity 2.2), not stability.</p>
      solution: "",
      misconception: {
        // EN (option A): Hardness is a physical property of the structure. Energetic stability is about enthalpy, and diamond is higher in enthalpy.
        "0": "",
        // EN (option B): Δ<i>H</i> is positive, so the change is endothermic.
        "1": "",
        // EN (option C): Graphite is more stable, but stability says nothing about rate. The change is extremely slow, so diamonds last.
        "2": "",
      },
    },

    // ── r1-1-q015 · multi · exam · SL · Reactivity 1.1.3 · 2 marks
    "r1-1-q015": {
      // EN: <p>On an energy profile, the reactants are at 120 <span class="unit">kJ mol-1</span>, the top of the hump is at 200 <span class="unit">kJ mol-1</span> and the products are at 40 <span class="unit">kJ mol-1</span> (all on the same arbitrary scale).</p><p>Select <strong>all</strong> the correct statements.</p>
      stem: "",
      options: [
        // EN: Δ<i>H</i> = −80 <span class="unit">kJ mol-1</span>
        "",
        // EN: Δ<i>H</i> = −160 <span class="unit">kJ mol-1</span>
        "",
        // EN: The reaction is exothermic.
        "",
        // EN: The reactants are more stable than the products.
        "",
        // EN: The temperature of the surroundings rises as the reaction occurs.
        "",
      ],
      hints: [
        // EN: Δ<i>H</i> = energy of products − energy of reactants. The hump is not used.
        "",
      ],
      // EN: <div class="worked__math">Δ<i>H</i> = 40 − 120 = −80 <span class="unit">kJ mol-1</span></div><p>Negative, so exothermic: energy is released to the surroundings, which warm up. The products are lower in energy and so more stable. The hump (200) does not affect Δ<i>H</i>.</p>
      solution: "",
      misconception: {
        // EN (option B): −160 is the drop from the top of the hump to the products. Δ<i>H</i> is products − reactants: 40 − 120.
        "1": "",
        // EN (option D): The products are 80 kJ mol<sup>−1</sup> lower in energy, so the products are more stable.
        "3": "",
      },
    },

    // ── r1-1-q016 · short · exam · SL · Reactivity 1.1.3 · 3 marks
    "r1-1-q016": {
      // EN: <p>Calcium carbonate decomposes when heated strongly:</p><p><span class="chem">CaCO3(s) -> CaO(s) + CO2(g)</span> &nbsp; Δ<i>H</i> = +178 <span class="unit">kJ mol-1</span></p><p>Sketch, on paper, the energy profile for this reaction. Then tick the marking points your sketch includes.</p>
      stem: "",
      hints: [
        // EN: Positive Δ<i>H</i>: the products have more energy than the reactants.
        "",
        // EN: The arrow starts at the reactants and ends at the products.
        "",
      ],
      // EN: <p>The reaction is endothermic, so the products sit above the reactant. The Δ<i>H</i> arrow points up from the reactant level to the product level. Label everything: the axes, the two levels, and the arrow with its sign.</p>
      solution: "",
      // EN: <p>Axes labelled potential energy (y) and reaction coordinate (x). A reactant level labelled <span class="chem">CaCO3(s)</span> on the left and a product level labelled <span class="chem">CaO(s) + CO2(g)</span> on the right, <em>higher</em> than the reactants. A vertical arrow from the reactant level up to the product level, labelled Δ<i>H</i> = +178 kJ mol<sup>−1</sup>. (A hump between the levels may be drawn but is not needed.)</p>
      answer: "",
      markscheme: [
        // EN: Both axes labelled: potential energy (or enthalpy) and reaction coordinate (or progress of reaction). Not “time”.
        "",
        // EN: Products (CaO + CO₂) drawn higher than the reactant (CaCO₃), both levels labelled.
        "",
        // EN: ΔH arrow from the reactant level to the product level, pointing up, labelled +178 kJ mol⁻¹ (or ΔH positive).
        "",
      ],
    },

    // ── r1-1-q017 · order · challenge · SL · Reactivity 1.1.3 · 2 marks
    "r1-1-q017": {
      // EN: <p>Three isomers X, Y and Z can be converted into each other:</p><p>X → Y &nbsp; Δ<i>H</i> = −12 <span class="unit">kJ mol-1</span><br>Y → Z &nbsp; Δ<i>H</i> = +30 <span class="unit">kJ mol-1</span></p><p>Put the isomers in order from <strong>most stable</strong> to <strong>least stable</strong>.</p>
      stem: "",
      options: [
        // EN: Y
        "",
        // EN: X
        "",
        // EN: Z
        "",
      ],
      hints: [
        // EN: Give X an energy of 0. Where are Y and Z on the same scale?
        "",
        // EN: Y is at −12. Z is 30 above Y.
        "",
      ],
      // EN: <div class="worked__math">X = 0; &nbsp; Y = 0 − 12 = −12; &nbsp; Z = −12 + 30 = +18 (<span class="unit">kJ mol-1</span>, relative)</div><p>Lowest energy is most stable: Y, then X, then Z.</p>
      solution: "",
    },

    // ── r1-1-q018 · mcq · foundation · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q018": {
      // EN: <p>Which conditions are used for standard enthalpy changes, Δ<i>H</i><sup>⦵</sup>, in the IB data booklet?</p>
      stem: "",
      options: [
        // EN: 101.3 kPa and 273 K
        "",
        // EN: 100 kPa and 273 K
        "",
        // EN: 100 kPa and 298 K
        "",
        // EN: 101.3 kPa and 298 K
        "",
      ],
      hints: [
        // EN: Standard temperature for thermochemistry is room temperature, 25 °C.
        "",
      ],
      // EN: <p>Standard conditions are 100 kPa and 298 K (25 °C), with solutions at 1 mol dm<sup>−3</sup> and substances in their standard states.</p>
      solution: "",
      misconception: {
        // EN (option A): Both values are wrong for enthalpy data: 101.3 kPa is the older standard pressure, and 273 K is the temperature for STP gas volumes.
        "0": "",
        // EN (option B): 100 kPa and 273 K are the STP conditions used for molar gas volumes. Enthalpy changes are quoted at 298 K.
        "1": "",
        // EN (option D): 298 K is right, but 101.3 kPa (1 atm) is the older standard pressure. The IB data booklet uses 100 kPa.
        "3": "",
      },
    },

    // ── r1-1-q019 · mcq · foundation · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q019": {
      // EN: <p>What is the unit of the standard enthalpy change of a reaction, Δ<i>H</i><sup>⦵</sup>?</p>
      stem: "",
      options: [
        // EN: <span class="unit">kJ mol-1</span>
        "",
        // EN: <span class="unit">kJ</span>
        "",
        // EN: <span class="unit">J g-1 K-1</span>
        "",
        // EN: <span class="unit">kJ K-1</span>
        "",
      ],
      hints: [
        // EN: Δ<i>H</i> = −<i>Q</i>/<i>n</i>: what are the units of <i>Q</i> and <i>n</i>?
        "",
      ],
      // EN: <p>Δ<i>H</i> is energy per mole: kJ mol<sup>−1</sup>.</p>
      solution: "",
      misconception: {
        // EN (option B): kJ is the unit of an amount of heat, <i>Q</i>, in one experiment. Δ<i>H</i> is per mole of reaction.
        "1": "",
        // EN (option C): This is the unit of specific heat capacity, <i>c</i>.
        "2": "",
        // EN (option D): Energy per kelvin is a heat capacity, not an enthalpy change.
        "3": "",
      },
    },

    // ── r1-1-q020 · numeric · foundation · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q020": {
      // EN: <p>250 g of water is warmed from 18.2 °C to 30.6 °C. Calculate the heat absorbed by the water, in <span class="unit">kJ</span>.</p><p><i>c</i> = 4.18 <span class="unit">J g-1 K-1</span></p>
      stem: "",
      hints: [
        // EN: Δ<i>T</i> = 30.6 − 18.2. A change in °C is the same number in K.
        "",
        // EN: <i>Q</i> = <i>mc</i>Δ<i>T</i> gives joules. Divide by 1000 for kJ.
        "",
      ],
      // EN: <div class="worked__math">Δ<i>T</i> = 30.6 − 18.2 = 12.4 K</div><div class="worked__math"><i>Q</i> = 250 g × 4.18 <span class="unit">J g-1 K-1</span> × 12.4 K = 12 958 J</div><div class="worked__math"><i>Q</i> = <strong>13.0 kJ</strong></div>
      solution: "",
    },

    // ── r1-1-q021 · numeric · foundation · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q021": {
      // EN: <p>2.09 <span class="unit">kJ</span> of heat is transferred to 125 g of water. Calculate the temperature rise of the water, in K.</p><p><i>c</i> = 4.18 <span class="unit">J g-1 K-1</span></p>
      stem: "",
      hints: [
        // EN: Rearrange: Δ<i>T</i> = <i>Q</i> ÷ (<i>mc</i>).
        "",
        // EN: Use <i>Q</i> in joules: 2090 J.
        "",
      ],
      // EN: <div class="worked__math">Δ<i>T</i> = <span class="frac"><span><i>Q</i></span><span><i>mc</i></span></span> = <span class="frac"><span>2090 J</span><span>125 g × 4.18 <span class="unit">J g-1 K-1</span></span></span> = <strong>4.00 K</strong></div>
      solution: "",
    },

    // ── r1-1-q022 · mcq · foundation · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q022": {
      // EN: <p>A spirit burner containing propan-1-ol heats 200.0 g of water in a copper can. The burner loses 0.512 g.</p><p>In <i>Q</i> = <i>mc</i>Δ<i>T</i>, what is <i>m</i>?</p>
      stem: "",
      options: [
        // EN: 0.512 g
        "",
        // EN: 200.512 g
        "",
        // EN: 200.0 g
        "",
        // EN: the mass of the copper can
        "",
      ],
      hints: [
        // EN: Which substance does the thermometer measure, and which has <i>c</i> = 4.18 J g<sup>−1</sup> K<sup>−1</sup>?
        "",
      ],
      // EN: <p><i>m</i> is the mass of water that is heated, 200.0 g. The mass of fuel burned is used for the amount, <i>n</i>.</p>
      solution: "",
      misconception: {
        // EN (option A): 0.512 g is the mass of fuel burned. You need it to find <i>n</i>, but <i>Q</i> is the heat taken in by the water.
        "0": "",
        // EN (option B): The fuel is not heated by the flame in the can; only the water is. Do not add the two masses.
        "1": "",
        // EN (option D): In this topic the heat absorbed by the can is ignored. <i>Q</i> = <i>mc</i>Δ<i>T</i> uses the water and c for water.
        "3": "",
      },
    },

    // ── r1-1-q023 · mcq · foundation · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q023": {
      // EN: <p>The temperature of a solution rises from 19.5 °C to 27.0 °C. What is Δ<i>T</i> for use in <i>Q</i> = <i>mc</i>Δ<i>T</i>?</p>
      stem: "",
      options: [
        // EN: 7.5 K
        "",
        // EN: 280.5 K
        "",
        // EN: 300.0 K
        "",
        // EN: −7.5 K
        "",
      ],
      hints: [
        // EN: Δ<i>T</i> = final − initial. Does converting to kelvin change a difference?
        "",
      ],
      // EN: <p>Δ<i>T</i> = 27.0 − 19.5 = 7.5 °C = 7.5 K. Adding 273 to both temperatures leaves the difference unchanged.</p>
      solution: "",
      misconception: {
        // EN (option B): You added 273 to the difference. A temperature <em>change</em> is the same size in K and in °C.
        "1": "",
        // EN (option C): That is the final temperature in kelvin, not the change.
        "2": "",
        // EN (option D): Δ<i>T</i> is final − initial. The temperature rose, so Δ<i>T</i> is positive.
        "3": "",
      },
    },

    // ── r1-1-q024 · numeric · foundation · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q024": {
      // EN: <p>In a neutralization, the solution gains 2.85 <span class="unit">kJ</span> of heat when 0.0500 <span class="unit">mol</span> of water is formed. Calculate Δ<i>H</i>, in <span class="unit">kJ mol-1</span>. Include the sign.</p>
      stem: "",
      hints: [
        // EN: Δ<i>H</i> = −<i>Q</i>/<i>n</i>.
        "",
        // EN: The solution gained heat, so the reaction released it.
        "",
      ],
      // EN: <div class="worked__math">Δ<i>H</i> = −<span class="frac"><span>2.85 kJ</span><span>0.0500 mol</span></span> = <strong>−57.0 <span class="unit">kJ mol-1</span></strong></div><p>Negative: exothermic.</p>
      solution: "",
    },

    // ── r1-1-q025 · numeric · exam · SL · Reactivity 1.1.4 · 3 marks
    "r1-1-q025": {
      // EN: <p>30.0 <span class="unit">cm3</span> of 2.00 <span class="unit">mol dm-3</span> hydrochloric acid is mixed with 30.0 <span class="unit">cm3</span> of 2.00 <span class="unit">mol dm-3</span> sodium hydroxide in a polystyrene cup. The temperature rises by 13.4 °C.</p><p><span class="chem">HCl(aq) + NaOH(aq) -> NaCl(aq) + H2O(l)</span></p><p>Calculate the enthalpy change of neutralization, in <span class="unit">kJ mol-1</span>. Assume the density of the solution is 1.00 <span class="unit">g cm-3</span> and <i>c</i> = 4.18 <span class="unit">J g-1 K-1</span>.</p>
      stem: "",
      hints: [
        // EN: The mass is that of both solutions together.
        "",
        // EN: <i>n</i>(H<sub>2</sub>O) = 2.00 × 0.0300 mol. Remember the sign.
        "",
      ],
      // EN: <div class="worked__math"><i>m</i> = 30.0 + 30.0 = 60.0 g</div><div class="worked__math"><i>Q</i> = 60.0 g × 4.18 <span class="unit">J g-1 K-1</span> × 13.4 K = 3361 J = 3.361 kJ</div><div class="worked__math"><i>n</i> = 2.00 <span class="unit">mol dm-3</span> × 0.0300 <span class="unit">dm3</span> = 0.0600 mol</div><div class="worked__math">Δ<i>H</i> = −3.361 kJ ÷ 0.0600 mol = <strong>−56.0 <span class="unit">kJ mol-1</span></strong></div><p>Common wrong answers: −28.0 (mass of one solution only), −56 000 (J not converted), +56.0 (sign).</p>
      solution: "",
    },

    // ── r1-1-q026 · numeric · exam · SL · Reactivity 1.1.4 · 3 marks
    "r1-1-q026": {
      // EN: <p>A spirit burner containing propan-1-ol, <span class="chem">C3H7OH</span>, heats 200.0 g of water. The burner loses 0.512 g and the water temperature rises by 14.6 °C.</p><p>Calculate the enthalpy change of combustion of propan-1-ol from these results, in <span class="unit">kJ mol-1</span>. <i>A</i><sub>r</sub>: C = 12.01, H = 1.01, O = 16.00.</p>
      stem: "",
      hints: [
        // EN: <i>Q</i> uses the 200.0 g of water. <i>n</i> uses the 0.512 g of fuel.
        "",
        // EN: <i>M</i>(C<sub>3</sub>H<sub>7</sub>OH) = 3(12.01) + 8(1.01) + 16.00.
        "",
      ],
      // EN: <div class="worked__math"><i>Q</i> = 200.0 g × 4.18 <span class="unit">J g-1 K-1</span> × 14.6 K = 12 206 J = 12.206 kJ</div><div class="worked__math"><i>M</i> = 3(12.01) + 8(1.01) + 16.00 = 60.11 <span class="unit">g mol-1</span></div><div class="worked__math"><i>n</i> = 0.512 g ÷ 60.11 <span class="unit">g mol-1</span> = 0.008518 mol</div><div class="worked__math">Δ<i>H</i> = −12.206 kJ ÷ 0.008518 mol = <strong>−1430 <span class="unit">kJ mol-1</span></strong> (−1433)</div><p>This is much less exothermic than the literature value (about −2020 kJ mol<sup>−1</sup>) because of heat loss and incomplete combustion.</p>
      solution: "",
    },

    // ── r1-1-q027 · mcq · exam · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q027": {
      // EN: <p>2.00 g of zinc powder (an excess) is added to 50.0 <span class="unit">cm3</span> of 0.400 <span class="unit">mol dm-3</span> copper(II) sulfate solution. The corrected temperature rise is 19.8 K.</p><p><span class="chem">Zn(s) + CuSO4(aq) -> ZnSO4(aq) + Cu(s)</span></p><p>What is Δ<i>H</i>, in <span class="unit">kJ mol-1</span>? (<i>c</i> = 4.18 <span class="unit">J g-1 K-1</span>, density of solution 1.00 <span class="unit">g cm-3</span>, <i>A</i><sub>r</sub>(Zn) = 65.38)</p>
      stem: "",
      options: [
        // EN: −207
        "",
        // EN: −135
        "",
        // EN: +207
        "",
        // EN: −4.14
        "",
      ],
      hints: [
        // EN: Which reactant is used up completely?
        "",
        // EN: <i>n</i>(CuSO<sub>4</sub>) = 0.400 × 0.0500 mol.
        "",
      ],
      // EN: <div class="worked__math"><i>Q</i> = 50.0 g × 4.18 <span class="unit">J g-1 K-1</span> × 19.8 K = 4138 J = 4.138 kJ</div><div class="worked__math"><i>n</i>(CuSO<sub>4</sub>) = 0.400 × 0.0500 = 0.0200 mol (Zn: 2.00 ÷ 65.38 = 0.0306 mol, in excess)</div><div class="worked__math">Δ<i>H</i> = −4.138 kJ ÷ 0.0200 mol = <strong>−207 <span class="unit">kJ mol-1</span></strong></div>
      solution: "",
      misconception: {
        // EN (option B): You divided by the amount of zinc (0.0306 mol). Zinc is in excess, so not all of it reacts. Use the limiting reactant, copper(II) sulfate.
        "1": "",
        // EN (option C): The solution warmed up, so the reaction is exothermic and Δ<i>H</i> must be negative.
        "2": "",
        // EN (option D): This is <i>Q</i> in kJ for this experiment. Δ<i>H</i> is per mole: divide by <i>n</i>.
        "3": "",
      },
    },

    // ── r1-1-q028 · numeric · exam · SL · Reactivity 1.1.4 · 3 marks
    "r1-1-q028": {
      // EN: <p>4.04 g of potassium nitrate, <span class="chem">KNO3</span>, is dissolved in 40.0 g of water. The temperature falls from 22.4 °C to 14.3 °C.</p><p>Calculate the enthalpy change of solution of potassium nitrate, in <span class="unit">kJ mol-1</span>. Use the mass of water as <i>m</i>, and include the sign. <i>A</i><sub>r</sub>: K = 39.10, N = 14.01, O = 16.00.</p>
      stem: "",
      hints: [
        // EN: Δ<i>T</i> = 14.3 − 22.4 is negative, so <i>Q</i> for the water is negative.
        "",
        // EN: <i>M</i>(KNO<sub>3</sub>) = 101.11 g mol<sup>−1</sup>. Δ<i>H</i> = −<i>Q</i>/<i>n</i> then comes out positive.
        "",
      ],
      // EN: <div class="worked__math">Δ<i>T</i> = 14.3 − 22.4 = −8.1 K</div><div class="worked__math"><i>Q</i> = 40.0 g × 4.18 <span class="unit">J g-1 K-1</span> × (−8.1 K) = −1354 J = −1.354 kJ</div><div class="worked__math"><i>n</i> = 4.04 g ÷ 101.11 <span class="unit">g mol-1</span> = 0.03996 mol</div><div class="worked__math">Δ<i>H</i> = −(−1.354 kJ) ÷ 0.03996 mol = <strong>+33.9 <span class="unit">kJ mol-1</span></strong></div><p>Positive: endothermic, as the fall in temperature shows.</p>
      solution: "",
    },

    // ── r1-1-q029 · short · exam · SL · Reactivity 1.1.4 · 2 marks
    "r1-1-q029": {
      // EN: <p>A student calculates the enthalpy change of a reaction between two aqueous solutions from the temperature rise in a polystyrene cup.</p><p>State <strong>two</strong> assumptions the student makes in the calculation.</p>
      stem: "",
      hints: [
        // EN: How does the student turn a volume into a mass, and which value of <i>c</i> do they use?
        "",
        // EN: Where does the student assume all the energy goes?
        "",
      ],
      // EN: <p>Each assumption lets the student use a simple equation: density 1.00 g cm<sup>−3</sup> turns cm<sup>3</sup> into g; <i>c</i> of water lets them use 4.18; no heat loss means the water’s <i>Q</i> equals the reaction’s energy.</p>
      solution: "",
      // EN: <p>Any two of: the density of the solution is 1.00 g cm<sup>−3</sup> (so 1 cm<sup>3</sup> has a mass of 1 g); the specific heat capacity of the solution is the same as that of water, 4.18 J g<sup>−1</sup> K<sup>−1</sup>; all the heat released goes into the solution (none is lost to the cup, thermometer or air); the reaction goes to completion.</p>
      answer: "",
      markscheme: [
        // EN: One assumption: density of solution = 1.00 g cm⁻³ OR specific heat capacity of solution = that of water (4.18 J g⁻¹ K⁻¹).
        "",
        // EN: A second, different assumption: no heat lost to the surroundings / cup absorbs no heat OR the reaction is complete.
        "",
      ],
    },

    // ── r1-1-q030 · short · exam · SL · Reactivity 1.1.4 · 3 marks
    "r1-1-q030": {
      // EN: <p>A student uses a spirit burner under a metal can of water to find the enthalpy change of combustion of methanol. The result is −430 <span class="unit">kJ mol-1</span>, but the literature value is about −726 <span class="unit">kJ mol-1</span>.</p><p>Suggest <strong>two</strong> reasons for the difference and <strong>one</strong> improvement to the method.</p>
      stem: "",
      hints: [
        // EN: Where can the energy from the flame go, other than into the water?
        "",
        // EN: Does all the fuel lost from the burner burn completely?
        "",
      ],
      // EN: <p>All the main errors make the measured value less exothermic. The best answers say where the energy goes and pair each improvement with the error it reduces. Repeating the experiment does not help, because these are systematic errors.</p>
      solution: "",
      // EN: <p>Reasons: heat is lost to the surroundings (air around the flame and can, the can itself) instead of reaching the water; incomplete combustion (soot) releases less energy; some methanol evaporates from the wick, so the mass loss is larger than the mass burned. Improvement: use a draught shield and a lid on the can (or insulate the can), keep the flame close to the can, cap the burner as soon as it is put out.</p>
      answer: "",
      markscheme: [
        // EN: Heat lost to the surroundings / air / can, so less heat reaches the water and ΔT is smaller.
        "",
        // EN: A second reason: incomplete combustion (soot / CO) OR evaporation of the fuel from the wick, so n is overestimated.
        "",
        // EN: An improvement that matches a stated reason: draught shield / lid / insulation / flame closer to the can / cap the burner and weigh straight away. (Do not accept “be more careful” or “repeat”.)
        "",
      ],
    },

    // ── r1-1-q031 · mcq · exam · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q031": {
      // EN: <p>Mixing 25 <span class="unit">cm3</span> of 1.0 <span class="unit">mol dm-3</span> acid with 25 <span class="unit">cm3</span> of 1.0 <span class="unit">mol dm-3</span> alkali gives a temperature rise of Δ<i>T</i>.</p><p>What is the temperature rise when 50 <span class="unit">cm3</span> of each solution, at the same concentrations, are mixed?</p>
      stem: "",
      options: [
        // EN: 2Δ<i>T</i>
        "",
        // EN: ½Δ<i>T</i>
        "",
        // EN: 4Δ<i>T</i>
        "",
        // EN: Δ<i>T</i>
        "",
      ],
      hints: [
        // EN: What happens to <i>n</i>, and to <i>m</i> in <i>Q</i> = <i>mc</i>Δ<i>T</i>?
        "",
      ],
      // EN: <p>Doubling both volumes doubles the amount reacting (so the heat released doubles) and doubles the mass of solution. Δ<i>T</i> = <i>Q</i>/(<i>mc</i>) stays the same.</p>
      solution: "",
      misconception: {
        // EN (option A): Twice as much heat is released, but it is shared by twice the mass of solution, so the temperature rise is the same.
        "0": "",
        // EN (option B): The larger volume does not dilute the heat: the heat released doubles as well.
        "1": "",
        // EN (option C): Only the amounts double, not anything else. The heat doubles and the mass doubles.
        "2": "",
      },
    },

    // ── r1-1-q032 · mcq · exam · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q032": {
      // EN: <p>Mixing 25 <span class="unit">cm3</span> of 1.0 <span class="unit">mol dm-3</span> acid with 25 <span class="unit">cm3</span> of 1.0 <span class="unit">mol dm-3</span> alkali gives a temperature rise of Δ<i>T</i> and an enthalpy change Δ<i>H</i>.</p><p>The experiment is repeated with 25 <span class="unit">cm3</span> of each solution at 2.0 <span class="unit">mol dm-3</span>. What are the new temperature rise and enthalpy change?</p>
      stem: "",
      options: [
        // EN: 2Δ<i>T</i> and Δ<i>H</i>
        "",
        // EN: 2Δ<i>T</i> and 2Δ<i>H</i>
        "",
        // EN: Δ<i>T</i> and 2Δ<i>H</i>
        "",
        // EN: Δ<i>T</i> and Δ<i>H</i>
        "",
      ],
      hints: [
        // EN: Which changes: the amount reacting, the mass of solution, or both?
        "",
      ],
      // EN: <p>Twice as many moles react in the same 50 g of solution, so twice the heat warms the same mass: Δ<i>T</i> doubles. Δ<i>H</i> = −<i>Q</i>/<i>n</i>: both <i>Q</i> and <i>n</i> double, so Δ<i>H</i> is unchanged.</p>
      solution: "",
      misconception: {
        // EN (option B): Δ<i>T</i> doubles, but Δ<i>H</i> is per mole. Twice the heat divided by twice the moles gives the same Δ<i>H</i>.
        "1": "",
        // EN (option C): The mass of solution is unchanged while the heat released doubles, so Δ<i>T</i> must change. Δ<i>H</i> per mole does not.
        "2": "",
        // EN (option D): Twice the amount reacts in the same mass of solution, so the solution warms twice as much.
        "3": "",
      },
    },

    // ── r1-1-q033 · order · exam · SL · Reactivity 1.1.4 · 2 marks
    "r1-1-q033": {
      // EN: <p>Put these steps for processing solution-calorimetry data in order.</p>
      stem: "",
      options: [
        // EN: Plot temperature against time and extrapolate the cooling line back to the time of mixing to find Δ<i>T</i>.
        "",
        // EN: Calculate the heat gained by the solution with <i>Q</i> = <i>mc</i>Δ<i>T</i>.
        "",
        // EN: Calculate the amount, in mol, of the limiting reactant.
        "",
        // EN: Divide <i>Q</i>, in kJ, by the amount to find Δ<i>H</i> = −<i>Q</i>/<i>n</i>.
        "",
        // EN: Write the answer with its sign and the unit kJ mol<sup>−1</sup>.
        "",
      ],
      hints: [
        // EN: You need Δ<i>T</i> before you can find <i>Q</i>.
        "",
      ],
      // EN: <p>Δ<i>T</i> from the graph → <i>Q</i> = <i>mc</i>Δ<i>T</i> → <i>n</i> of the limiting reactant → Δ<i>H</i> = −<i>Q</i>/<i>n</i> → sign and unit. (Finding <i>n</i> could come before <i>Q</i>; it only has to come before the division.)</p>
      solution: "",
    },

    // ── r1-1-q034 · numeric · exam · SL · Reactivity 1.1.4 · 2 marks
    "r1-1-q034": {
      // EN: <p>A solution is steady at 19.8 °C. Two solutions are mixed at 3.0 min and the temperature is read every minute:</p><div class="table-scroll"><table class="data"><caption>Temperature readings after mixing</caption><thead><tr><th scope="col" class="num">time / min</th><th scope="col" class="num">temperature / °C</th></tr></thead><tbody><tr><td class="num">4.0</td><td class="num">26.1</td></tr><tr><td class="num">5.0</td><td class="num">25.9</td></tr><tr><td class="num">6.0</td><td class="num">25.7</td></tr><tr><td class="num">7.0</td><td class="num">25.5</td></tr><tr><td class="num">8.0</td><td class="num">25.3</td></tr></tbody></table></div><p>Extrapolate the cooling line back to the time of mixing and determine the corrected temperature change, in K.</p>
      stem: "",
      hints: [
        // EN: After the peak the temperature falls by the same amount every minute. How much?
        "",
        // EN: Go back from 25.9 °C at 5.0 min to 3.0 min: that is 2 minutes of cooling to add back.
        "",
      ],
      // EN: <div class="worked__math">cooling rate = 0.2 °C per minute</div><div class="worked__math">temperature at 3.0 min = 25.9 + 2 × 0.2 = 26.3 °C</div><div class="worked__math">Δ<i>T</i> = 26.3 − 19.8 = <strong>6.5 K</strong></div><p>Using the highest reading alone gives 26.1 − 19.8 = 6.3 K, which is too small because heat was already being lost before the peak.</p>
      solution: "",
    },

    // ── r1-1-q035 · mcq · exam · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q035": {
      // EN: <p>A thermometer is read to ±0.1 °C. The initial temperature is 21.3 °C and the final temperature is 29.8 °C.</p><p>What is the absolute uncertainty in Δ<i>T</i>?</p>
      stem: "",
      options: [
        // EN: ±0.2 °C
        "",
        // EN: ±0.1 °C
        "",
        // EN: ±0.05 °C
        "",
        // EN: ±2.4 °C
        "",
      ],
      hints: [
        // EN: Δ<i>T</i> = final − initial. What happens to absolute uncertainties when you add or subtract?
        "",
      ],
      // EN: <p>Δ<i>T</i> = 29.8 − 21.3 = 8.5 °C. For a difference, add the absolute uncertainties: ±0.1 + ±0.1 = ±0.2 °C. As a percentage, 0.2 ÷ 8.5 × 100 = 2.4 %.</p>
      solution: "",
      misconception: {
        // EN (option B): Δ<i>T</i> comes from two readings, each with its own uncertainty. When you subtract, the absolute uncertainties add.
        "1": "",
        // EN (option C): Halving the uncertainty is not a rule for differences. The absolute uncertainties of the two readings add.
        "2": "",
        // EN (option D): 2.4 is the <em>percentage</em> uncertainty (0.2 ÷ 8.5 × 100), not the absolute uncertainty.
        "3": "",
      },
    },

    // ── r1-1-q036 · short · exam · SL · Reactivity 1.1.4 · 2 marks
    "r1-1-q036": {
      // EN: <p>State what is meant by the <strong>standard enthalpy change of a reaction</strong>, Δ<i>H</i><sup>⦵</sup>, including the conditions.</p>
      stem: "",
      hints: [
        // EN: Two parts: what Δ<i>H</i> is, and what “standard” adds.
        "",
      ],
      // EN: <p>Δ<i>H</i> is the heat transferred at constant pressure. The ⦵ symbol adds the standard conditions: 100 kPa, 298 K and standard states. The unit is kJ mol<sup>−1</sup>.</p>
      solution: "",
      // EN: <p>The heat transferred (energy change) at constant pressure for the reaction, per mole as written, under standard conditions: 100 kPa and 298 K, with all substances in their standard states (solutions at 1 mol dm<sup>−3</sup>).</p>
      answer: "",
      markscheme: [
        // EN: Heat transferred / energy change at constant pressure (per mole of reaction).
        "",
        // EN: Under standard conditions: 100 kPa and 298 K (25 °C), with substances in their standard states.
        "",
      ],
    },

    // ── r1-1-q037 · numeric · challenge · SL · Reactivity 1.1.4 · 3 marks
    "r1-1-q037": {
      // EN: <p>The enthalpy change of combustion of ethanol, <span class="chem">C2H5OH</span>, is −1367 <span class="unit">kJ mol-1</span> (given). In a spirit burner experiment, only 45.0 % of the heat released reaches the water.</p><p>Calculate the mass of ethanol, in g, that must be burned to raise the temperature of 250 g of water by 40.0 K. <i>A</i><sub>r</sub>: C = 12.01, H = 1.01, O = 16.00.</p>
      stem: "",
      hints: [
        // EN: First find the heat the water must gain with <i>Q</i> = <i>mc</i>Δ<i>T</i>.
        "",
        // EN: The fuel must release more than this: divide by 0.450. Then use 1367 kJ per mole to find the moles of ethanol.
        "",
      ],
      // EN: <div class="worked__math"><i>Q</i>(water) = 250 g × 4.18 <span class="unit">J g-1 K-1</span> × 40.0 K = 41 800 J = 41.8 kJ</div><div class="worked__math">heat released by the fuel = 41.8 kJ ÷ 0.450 = 92.89 kJ</div><div class="worked__math"><i>n</i>(ethanol) = 92.89 kJ ÷ 1367 <span class="unit">kJ mol-1</span> = 0.06795 mol</div><div class="worked__math"><i>m</i> = 0.06795 mol × 46.08 <span class="unit">g mol-1</span> = <strong>3.13 g</strong></div><p>If you forgot the efficiency you would get 1.41 g; multiplying by 0.450 instead of dividing gives 0.634 g. Less heat reaching the water means <em>more</em> fuel is needed.</p>
      solution: "",
    },

    // ── r1-1-q038 · numeric · challenge · SL · Reactivity 1.1.4 · 3 marks
    "r1-1-q038": {
      // EN: <p>25.0 <span class="unit">cm3</span> of 1.00 <span class="unit">mol dm-3</span> hydrochloric acid is mixed with 35.0 <span class="unit">cm3</span> of 1.00 <span class="unit">mol dm-3</span> sodium hydroxide. The corrected temperature rise is 5.6 K.</p><p>Calculate the enthalpy change of neutralization, in <span class="unit">kJ mol-1</span>. Assume density 1.00 <span class="unit">g cm-3</span> and <i>c</i> = 4.18 <span class="unit">J g-1 K-1</span>.</p>
      stem: "",
      hints: [
        // EN: The amounts of acid and alkali are not equal. Which one runs out first?
        "",
        // EN: Mass = total volume. <i>n</i> = amount of the limiting reactant, the acid.
        "",
      ],
      // EN: <div class="worked__math"><i>n</i>(HCl) = 0.0250 mol; <i>n</i>(NaOH) = 0.0350 mol; 1 : 1, so HCl is limiting and 0.0250 mol H<sub>2</sub>O forms</div><div class="worked__math"><i>Q</i> = 60.0 g × 4.18 <span class="unit">J g-1 K-1</span> × 5.6 K = 1404 J = 1.404 kJ</div><div class="worked__math">Δ<i>H</i> = −1.404 kJ ÷ 0.0250 mol = <strong>−56.2 <span class="unit">kJ mol-1</span></strong></div><p>Dividing by the amount of NaOH (the excess) gives −40.1 <span class="unit">kJ mol-1</span>, which is wrong: only 0.0250 mol of reaction happened.</p>
      solution: "",
    },

    // ── r1-1-q039 · mcq · challenge · SL · Reactivity 1.1.4 · 1 mark
    "r1-1-q039": {
      // EN: <p>Experiment 1: 50 <span class="unit">cm3</span> of 1.0 <span class="unit">mol dm-3</span> acid + 50 <span class="unit">cm3</span> of 1.0 <span class="unit">mol dm-3</span> alkali (reacting 1 : 1) gives a temperature rise Δ<i>T</i>.</p><p>Experiment 2: 100 <span class="unit">cm3</span> of the same acid + 50 <span class="unit">cm3</span> of the same alkali.</p><p>What is the temperature rise in experiment 2?</p>
      stem: "",
      options: [
        // EN: Δ<i>T</i>
        "",
        // EN: ⅔Δ<i>T</i>
        "",
        // EN: 1½Δ<i>T</i>
        "",
        // EN: 2Δ<i>T</i>
        "",
      ],
      hints: [
        // EN: Which reactant is limiting in experiment 2? Does the heat released change?
        "",
        // EN: Compare the masses of solution: 100 g and 150 g.
        "",
      ],
      // EN: <p>The alkali is limiting in both, so the same 0.050 mol reacts and the same heat is released. In experiment 2 it is shared by 150 g instead of 100 g, so Δ<i>T</i> is 100/150 = ⅔ of the original.</p>
      solution: "",
      misconception: {
        // EN (option A): The amount reacting is the same, so the heat released is the same, but it now warms 150 g instead of 100 g.
        "0": "",
        // EN (option C): The extra acid has nothing to react with: the alkali is limiting in both experiments. More acid does not release more heat.
        "2": "",
        // EN (option D): Doubling the acid does not double the reaction, because the alkali runs out. It only adds mass to warm.
        "3": "",
      },
    },

    // ── r1-1-q040 · short · challenge · SL · Reactivity 1.1.4 · 3 marks
    "r1-1-q040": {
      // EN: <p>A student finds Δ<i>H</i> = −190 <span class="unit">kJ mol-1</span> for the reaction of excess zinc with copper(II) sulfate solution in an open beaker. A literature value is −218 <span class="unit">kJ mol-1</span> (given).</p><p>(a) Calculate the percentage error. (b) State whether the main error is random or systematic, with a reason. (c) Suggest one improvement.</p>
      stem: "",
      hints: [
        // EN: % error = |experimental − literature| ÷ |literature| × 100.
        "",
        // EN: Does heat loss make the answer too big sometimes and too small at other times?
        "",
      ],
      // EN: <div class="worked__math">% error = <span class="frac"><span>218 − 190</span><span>218</span></span> × 100 = 12.8 %</div><p>Heat loss always pushes the result the same way, so it is systematic. A random error would scatter results on both sides of the true value, and averaging repeats would reduce it.</p>
      solution: "",
      // EN: <p>(a) % error = |−190 − (−218)| ÷ 218 × 100 = 12.8 % (13 %). (b) Systematic: heat loss to the surroundings always makes the measured temperature rise, and so |Δ<i>H</i>|, smaller, so repeating would not remove it. (c) Use an insulated (polystyrene) cup with a lid, and/or plot a temperature–time graph and extrapolate back to the time of mixing.</p>
      answer: "",
      markscheme: [
        // EN: (a) 12.8 % (accept 13 %).
        "",
        // EN: (b) Systematic, because heat loss always acts in the same direction (the result is always too small in magnitude).
        "",
        // EN: (c) Insulated cup / lid / extrapolation of a temperature–time graph to the time of mixing. (Do not accept “repeat the experiment”.)
        "",
      ],
    },

    // ── r1-1-q041 · multi · challenge · SL · Reactivity 1.1.4 · 2 marks
    "r1-1-q041": {
      // EN: <p>A student burns a fuel in a spirit burner under a metal can of water. Select <strong>all</strong> the changes that would bring the measured enthalpy change of combustion closer to the literature value.</p>
      stem: "",
      options: [
        // EN: Surround the burner and can with a draught shield.
        "",
        // EN: Stir the water during heating.
        "",
        // EN: Raise the can higher above the flame.
        "",
        // EN: Use a thermometer that reads to 0.01 °C instead of 0.1 °C.
        "",
        // EN: Put a lid on the can.
        "",
      ],
      hints: [
        // EN: The main error is heat loss. Which changes reduce it or spread the heat through the water better?
        "",
      ],
      // EN: <p>A draught shield and a lid reduce heat loss to the air. Stirring spreads the heat evenly so the thermometer reads the true average temperature of the water. A more precise thermometer improves precision, not accuracy, and a higher can loses more heat.</p>
      solution: "",
      misconception: {
        // EN (option C): Raising the can lets more of the hot gas escape around it, so even less heat reaches the water.
        "2": "",
        // EN (option D): A more precise thermometer reduces the random uncertainty in Δ<i>T</i>, but it does nothing about heat loss, which is the main (systematic) error.
        "3": "",
      },
    },

    // ── r1-1-q042 · numeric · challenge · SL · Reactivity 1.1.4 · 3 marks
    "r1-1-q042": {
      // EN: <p>The enthalpy change for dissolving ammonium nitrate, <span class="chem">NH4NO3</span> (<i>M</i> = 80.06 <span class="unit">g mol-1</span>), is +25.7 <span class="unit">kJ mol-1</span> (given).</p><p>6.00 g of ammonium nitrate is dissolved in 60.0 g of water at 21.0 °C in a perfectly insulated cup. Predict the final temperature, in °C. Use the mass of water as <i>m</i>.</p>
      stem: "",
      hints: [
        // EN: Find <i>n</i>, then the energy absorbed by the dissolving: 25.7 kJ per mole.
        "",
        // EN: That energy is taken from the water. Δ<i>T</i> = <i>Q</i>/(<i>mc</i>), and the temperature goes down.
        "",
      ],
      // EN: <div class="worked__math"><i>n</i> = 6.00 ÷ 80.06 = 0.07494 mol</div><div class="worked__math">energy absorbed = 0.07494 mol × 25.7 <span class="unit">kJ mol-1</span> = 1.926 kJ = 1926 J</div><div class="worked__math">fall in temperature = <span class="frac"><span>1926 J</span><span>60.0 g × 4.18 <span class="unit">J g-1 K-1</span></span></span> = 7.68 K</div><div class="worked__math">final temperature = 21.0 − 7.68 = <strong>13.3 °C</strong></div><p>A positive Δ<i>H</i> means the water is cooled. If you added 7.68 you got the direction wrong.</p>
      solution: "",
    },

    // ── r1-1-q043 · numeric · challenge · SL · Reactivity 1.1.4 · 4 marks
    "r1-1-q043": {
      // EN: <p>5.00 g of ammonium chloride, <span class="chem">NH4Cl</span>, is added at 2.0 min to 50.0 g of water that has been steady at 22.0 °C. Readings:</p><div class="table-scroll"><table class="data"><caption>Temperature readings after adding the solid</caption><thead><tr><th scope="col" class="num">time / min</th><th scope="col" class="num">temperature / °C</th></tr></thead><tbody><tr><td class="num">3.0</td><td class="num">16.4</td></tr><tr><td class="num">4.0</td><td class="num">16.6</td></tr><tr><td class="num">5.0</td><td class="num">16.8</td></tr><tr><td class="num">6.0</td><td class="num">17.0</td></tr><tr><td class="num">7.0</td><td class="num">17.2</td></tr></tbody></table></div><p>By extrapolating to the time of mixing, calculate the enthalpy change of solution of ammonium chloride, in <span class="unit">kJ mol-1</span>. Use the mass of water as <i>m</i>. <i>A</i><sub>r</sub>: N = 14.01, H = 1.01, Cl = 35.45.</p>
      stem: "",
      hints: [
        // EN: After the lowest point the solution warms by 0.2 °C per minute as it gains heat from the room. Extrapolate this line back to 2.0 min.
        "",
        // EN: At 2.0 min the line reads 16.2 °C, so Δ<i>T</i> = 16.2 − 22.0. Then <i>Q</i>, <i>n</i> and Δ<i>H</i> = −<i>Q</i>/<i>n</i>.
        "",
      ],
      // EN: <div class="worked__math">extrapolated temperature at 2.0 min = 16.4 − 0.2 = 16.2 °C</div><div class="worked__math">Δ<i>T</i> = 16.2 − 22.0 = −5.8 K</div><div class="worked__math"><i>Q</i> = 50.0 g × 4.18 <span class="unit">J g-1 K-1</span> × (−5.8 K) = −1212 J = −1.212 kJ</div><div class="worked__math"><i>M</i>(NH<sub>4</sub>Cl) = 14.01 + 4(1.01) + 35.45 = 53.50 <span class="unit">g mol-1</span>; <i>n</i> = 5.00 ÷ 53.50 = 0.09346 mol</div><div class="worked__math">Δ<i>H</i> = −(−1.212 kJ) ÷ 0.09346 mol = <strong>+13.0 <span class="unit">kJ mol-1</span></strong></div><p>Using the lowest reading only (Δ<i>T</i> = −5.6 K) gives +12.5 <span class="unit">kJ mol-1</span>. The extrapolation corrects for heat gained from the room while the solid was still dissolving.</p>
      solution: "",
    },

  }
});
