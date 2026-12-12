/* ==========================================================================
   Question bank: Reactivity 1.1 — Measuring enthalpy changes
   43 original questions. All SL (Reactivity 1.1 has no Additional HL content).
   Schema and rules: docs/AUTHORING.md. Blueprint: docs/research/exam-style-reactivity1.md.
   Values: c(water) = 4.18 J g-1 K-1 (data booklet), Ar to 2 d.p.
   Enthalpy values that are not calorimetry results (ethanol ΔHc, dissolving
   ΔH, displacement ΔH) are given in the stem as "given" data.
   Every number was recomputed in node by the writer before hand-in.
   Load order on a page: chem.js, core.js, quiz.js, then this file.
   ========================================================================== */
(function () {
  'use strict';

  function M(line) { return '<div class="worked__math">' + line + '</div>'; }
  function P(text) { return '<p>' + text + '</p>'; }
  function C(f) { return '<span class="chem">' + f + '</span>'; }
  function U(u) { return '<span class="unit">' + u + '</span>'; }
  var KJ = U('kJ mol-1'), CW = '4.18 ' + U('J g-1 K-1');
  function frac(a, b) { return '<span class="frac"><span>' + a + '</span><span>' + b + '</span></span>'; }
  function table(caption, head, rows) {
    return '<div class="table-scroll"><table class="data"><caption>' + caption + '</caption><thead><tr>' +
      head.map(function (h) { return '<th scope="col" class="num">' + h + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td class="num">' + c + '</td>'; }).join('') + '</tr>'; }).join('') +
      '</tbody></table></div>';
  }

  S1.questions.register('r1-1', [

    /* ====================================================================
       Reactivity 1.1.1 — system and surroundings, heat and temperature
       ==================================================================== */
    {
      id: 'r1-1-q001', topic: 'r1-1', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.1.1',
      stem: '<p>Which statement about heat and temperature is correct?</p>',
      options: [
        'Heat and temperature are both measured in joules.',
        'Heat is energy transferred because of a temperature difference; temperature is a measure of the average kinetic energy of the particles.',
        'A large mass of water at 30 °C has a higher temperature than a small mass of water at 30 °C, because it holds more energy.',
        'Temperature is the total kinetic energy of all the particles in a sample.'
      ],
      answer: 1,
      misconception: {
        0: 'Heat is energy, so it is in joules. Temperature is measured in kelvin or degrees Celsius.',
        2: 'Both samples are at 30 °C, so they have the same temperature. The large one holds more energy in total, but temperature depends on the <em>average</em> kinetic energy, not the total.',
        3: 'If temperature were the total, a bath would be “hotter” than a cup of boiling water. Temperature measures the <em>average</em> kinetic energy per particle.'
      },
      hints: ['One of the two quantities depends on how much substance there is. The other does not.', 'Which one does a thermometer read?'],
      solution: '<p>Heat is energy that flows because of a temperature difference (unit J). Temperature measures the average kinetic energy of the particles (unit K or °C) and does not depend on the amount of substance.</p>'
    },
    {
      id: 'r1-1-q002', topic: 'r1-1', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.1.1',
      stem: '<p>Sodium hydroxide solution is neutralized by hydrochloric acid in a polystyrene cup. A thermometer in the cup shows a rise in temperature.</p><p>What is the <strong>system</strong> in this experiment?</p>',
      options: [
        'The thermometer, because it measures the change',
        'The reacting substances: the acid and the alkali',
        'The water and the cup, because their temperature changes',
        'The whole laboratory, because energy is conserved'
      ],
      answer: 1,
      misconception: {
        0: 'The thermometer is part of the surroundings. It measures the surroundings, not the system.',
        2: 'The water and the cup warm up because energy is transferred <em>to</em> them. That makes them the surroundings.',
        3: 'Energy is conserved in the system and surroundings together, but the system is only the part you are studying: the reaction.'
      },
      hints: ['The system is what you are studying. The surroundings are everything else.'],
      solution: '<p>The system is the reacting chemicals. The water they are dissolved in, the cup, the thermometer and the air are the surroundings. The thermometer shows that energy left the system and entered the surroundings.</p>'
    },
    {
      id: 'r1-1-q003', topic: 'r1-1', level: 'sl', tier: 'foundation', type: 'multi', marks: 1,
      syllabus: 'Reactivity 1.1.1',
      stem: '<p>Sample X is 100 g of water and sample Y is 400 g of water, both at 20 °C. Each sample is given exactly 2.0 kJ of heat.</p><p>Select <strong>all</strong> the correct statements.</p>',
      options: [
        'Both samples received the same amount of heat.',
        'X has a larger temperature rise than Y.',
        'Both samples end at the same temperature, because they received the same heat.',
        'The average kinetic energy of the particles increases more in X than in Y.'
      ],
      answer: [0, 1, 3],
      misconception: {
        2: 'The same heat is shared among four times as many particles in Y, so Y warms by only a quarter as much. Equal heat does not mean equal temperature.'
      },
      hints: ['The heat is the same. The number of particles sharing it is not.', 'Temperature follows the average kinetic energy per particle.'],
      solution: '<p>Both received 2.0 kJ. X has a quarter of the mass, so its temperature rise is four times larger: 2000 ÷ (100 × 4.18) = 4.8 K for X and 2000 ÷ (400 × 4.18) = 1.2 K for Y. The larger temperature rise means the average kinetic energy of the particles in X rose more.</p>'
    },
    {
      id: 'r1-1-q004', topic: 'r1-1', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.1.1',
      stem: '<p>Which statement is true for <strong>any</strong> chemical reaction carried out in an insulated, closed container?</p>',
      options: [
        'Energy is created when bonds form.',
        'The energy lost by the system equals the energy gained by the surroundings.',
        'The total energy of the system and surroundings decreases in an exothermic reaction.',
        'Energy can only move from the surroundings to the system.'
      ],
      answer: 1,
      misconception: {
        0: 'Energy is never created or destroyed. Forming bonds releases energy that was already stored in the system.',
        2: 'The system loses energy in an exothermic reaction, but the surroundings gain exactly that amount. The total stays the same.',
        3: 'That describes only endothermic reactions. In exothermic reactions energy moves the other way.'
      },
      hints: ['Think about the law of conservation of energy.'],
      solution: '<p>Energy is conserved. Whatever energy leaves the system enters the surroundings (exothermic), or whatever leaves the surroundings enters the system (endothermic). The total energy does not change.</p>'
    },
    {
      id: 'r1-1-q005', topic: 'r1-1', level: 'sl', tier: 'exam', type: 'short', marks: 2,
      syllabus: 'Reactivity 1.1.1',
      stem: '<p>A spark from a sparkler is at a temperature of over 1000 °C, yet a spark landing on your hand rarely burns it. A cup of water at 70 °C spilled on your hand can cause a serious burn.</p><p>Explain this difference in terms of heat and temperature.</p>',
      answer: '<p>The spark is at a very high temperature, so its particles have a high average kinetic energy, but its mass is tiny, so it holds little energy and transfers very little heat to the skin. The water is at a lower temperature but has a much larger mass, so it transfers far more heat as it cools.</p>',
      markscheme: [
        'High temperature of the spark means a high average kinetic energy of its particles, BUT its mass is very small, so the heat transferred is small.',
        'The water has a much larger mass, so much more heat (energy) is transferred to the skin, even though its temperature is lower. (Accept reference to Q = mcΔT: Q depends on mass as well as on ΔT.)'
      ],
      hints: ['Which quantity burns you: the temperature of the object, or the energy it transfers to your skin?', 'Think about how much substance there is in each case.'],
      solution: '<p>Temperature tells you the average kinetic energy of the particles. Heat is the energy actually transferred, and it depends on the mass as well as the temperature change (<i>Q</i> = <i>mc</i>Δ<i>T</i>). A tiny spark has few particles, so it transfers little heat. A cupful of water transfers much more.</p>'
    },

    /* ====================================================================
       Reactivity 1.1.2 — exothermic and endothermic
       ==================================================================== */
    {
      id: 'r1-1-q006', topic: 'r1-1', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.1.2',
      stem: '<p>When solid ammonium chloride dissolves in water, the temperature of the water falls.</p><p>Which row describes this process?</p>',
      options: [
        'endothermic; Δ<i>H</i> positive',
        'exothermic; Δ<i>H</i> negative, because the water loses heat',
        'endothermic; Δ<i>H</i> negative',
        'exothermic; Δ<i>H</i> positive'
      ],
      answer: 0,
      misconception: {
        1: 'The water (the surroundings) loses heat, but it loses it <em>to</em> the system. The system gains energy, so the process is endothermic.',
        2: 'Endothermic is right, but the system gains energy, so its enthalpy change is positive.',
        3: 'A fall in temperature of the surroundings means energy went into the system: endothermic. And exothermic changes always have a negative ΔH.'
      },
      hints: ['The thermometer is in the surroundings. If they get colder, which way did energy move?'],
      solution: '<p>The temperature of the surroundings falls, so energy moved from the surroundings into the system. The process is endothermic and Δ<i>H</i> is positive.</p>'
    },
    {
      id: 'r1-1-q007', topic: 'r1-1', level: 'sl', tier: 'foundation', type: 'multi', marks: 1,
      syllabus: 'Reactivity 1.1.2',
      stem: '<p>Select <strong>all</strong> the processes that are exothermic.</p>',
      options: [
        'Combustion of methane',
        'Water freezing to ice',
        'Ethanol evaporating from your skin',
        'Thermal decomposition of calcium carbonate',
        'Neutralization of nitric acid by sodium hydroxide'
      ],
      answer: [0, 1, 4],
      misconception: {
        2: 'Evaporation needs energy to separate the molecules. It takes that energy from your skin, which is why it feels cold: endothermic.',
        3: 'Calcium carbonate only decomposes while it is strongly heated. It needs a continuous supply of energy: endothermic.'
      },
      hints: ['Physical changes count too. Particles coming closer together release energy.', 'A reaction that only keeps going while you heat it is taking energy in.'],
      solution: '<p>Exothermic: combustion, freezing (particles come together and release energy) and neutralization. Endothermic: evaporation and thermal decomposition, which both need energy to be supplied.</p>'
    },
    {
      id: 'r1-1-q008', topic: 'r1-1', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.1.2',
      stem: '<p>Magnesium ribbon is added to dilute hydrochloric acid in a test tube. The tube feels warm.</p><p>Which statement is correct?</p>',
      options: [
        'Energy is transferred from the surroundings to the system, and Δ<i>H</i> is positive.',
        'Energy is transferred from the system to the surroundings, and Δ<i>H</i> is negative.',
        'Energy is transferred from the system to the surroundings, and Δ<i>H</i> is positive.',
        'No energy is transferred; the tube is warm because gas is produced.'
      ],
      answer: 1,
      misconception: {
        0: 'That would make the tube feel cold. A warm tube means the surroundings gained energy.',
        2: 'The direction is right, but the system lost energy, so its enthalpy change is negative.',
        3: 'Making a gas does not warm anything by itself. The warmth is energy released by the reaction.'
      },
      hints: ['The tube and your hand are the surroundings. They gained energy.'],
      solution: '<p>The surroundings warm up, so energy moved from the system to the surroundings. The reaction is exothermic and Δ<i>H</i> is negative.</p>'
    },
    {
      id: 'r1-1-q009', topic: 'r1-1', level: 'sl', tier: 'exam', type: 'short', marks: 2,
      syllabus: 'Reactivity 1.1.2',
      stem: '<p>A student writes: “An instant cold pack is endothermic, so it gives out cold to your skin.”</p><p>Explain what really happens, in terms of energy transfer between the system and the surroundings.</p>',
      answer: '<p>The dissolving in the pack is endothermic: the system absorbs energy from its surroundings, which include your skin. Your skin loses energy (heat flows from the skin into the pack), so its temperature falls. “Cold” is not transferred; energy is transferred the other way.</p>',
      markscheme: [
        'The system (the reaction or dissolving in the pack) absorbs energy / heat from the surroundings.',
        'Energy (heat) flows from the skin to the pack, so the temperature of the skin (surroundings) decreases. (Do not accept “cold is transferred”.)'
      ],
      hints: ['Heat always flows from hotter to colder. Which is hotter, your skin or the pack?'],
      solution: '<p>In an endothermic process energy is transferred from the surroundings to the system. Your skin is part of the surroundings, so it loses energy to the pack and its temperature drops. That is what “feels cold” means.</p>'
    },
    {
      id: 'r1-1-q010', topic: 'r1-1', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.1.2',
      stem: '<p>Barium hydroxide crystals are mixed with solid ammonium chloride in a beaker standing on a wet wooden block. After a minute, the water under the beaker freezes.</p><p>Which statement explains this observation?</p>',
      options: [
        'The reaction releases energy, which turns the water into ice.',
        'The reaction absorbs energy from its surroundings, including the water, so the water cools until it freezes.',
        'The products are more stable than the reactants, so the surroundings cool.',
        'The reaction gives out cold, which passes through the glass into the water.'
      ],
      answer: 1,
      misconception: {
        0: 'Water freezes when it <em>loses</em> energy. A reaction that released energy would warm the water.',
        2: 'If the products were more stable (lower in energy), energy would be released and the surroundings would warm.',
        3: 'Cold is not a form of energy that moves. Energy moves from the warmer water into the reaction.'
      },
      hints: ['For water to freeze, it must lose energy. Where does that energy go?'],
      solution: '<p>The reaction is strongly endothermic. It takes energy from its surroundings: the beaker and the water underneath. The water loses so much energy that it freezes.</p>'
    },

    /* ====================================================================
       Reactivity 1.1.3 — energy profiles and relative stability
       ==================================================================== */
    {
      id: 'r1-1-q011', topic: 'r1-1', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.1.3',
      stem: '<p>Which description matches the energy profile of an <strong>exothermic</strong> reaction?</p>',
      options: [
        'Products drawn above the reactants; Δ<i>H</i> arrow pointing up.',
        'Products drawn below the reactants; Δ<i>H</i> arrow pointing down from the reactant level to the product level.',
        'Products drawn below the reactants; Δ<i>H</i> arrow drawn from the top of the hump down to the products.',
        'Products drawn below the reactants; Δ<i>H</i> arrow pointing up from the products to the reactants.'
      ],
      answer: 1,
      misconception: {
        0: 'That is an endothermic profile: the products have more energy than the reactants.',
        2: 'The levels are right, but Δ<i>H</i> compares reactants with products only. An arrow from the top of the hump is a different quantity.',
        3: 'The levels are right, but Δ<i>H</i> always goes <em>from</em> reactants <em>to</em> products, so the arrow points down here.'
      },
      hints: ['In an exothermic reaction energy is released. Do the products end up with more or less energy?'],
      solution: '<p>Exothermic: the products are lower in energy than the reactants. The Δ<i>H</i> arrow starts at the reactant level and points down to the product level, and Δ<i>H</i> is negative.</p>'
    },
    {
      id: 'r1-1-q012', topic: 'r1-1', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.1.3',
      stem: '<p>Which pair of axis labels is correct for an energy profile?</p>',
      options: [
        'y-axis: potential energy; x-axis: reaction coordinate',
        'y-axis: temperature; x-axis: time',
        'y-axis: potential energy; x-axis: time',
        'y-axis: Δ<i>H</i>; x-axis: temperature'
      ],
      answer: 0,
      misconception: {
        1: 'Those are the axes of a temperature–time graph from a calorimetry experiment, not an energy profile.',
        2: 'The x-axis shows the progress from reactants to products, not time. A reaction does not move along the profile at a steady pace.',
        3: 'Δ<i>H</i> is shown as an arrow <em>on</em> the profile, not as an axis.'
      },
      hints: ['The profile compares the stored energy of reactants and products as the reaction proceeds.'],
      solution: '<p>Potential energy (or enthalpy) on the y-axis and reaction coordinate (progress of reaction) on the x-axis.</p>'
    },
    {
      id: 'r1-1-q013', topic: 'r1-1', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.1.3',
      stem: '<p>For the reaction A → B, Δ<i>H</i> = +45 ' + KJ + '.</p><p>Which statement is correct?</p>',
      options: [
        'B is more stable than A, because Δ<i>H</i> is positive.',
        'A is more stable than B, because A is lower in energy.',
        'A and B are equally stable, because energy is conserved.',
        'The stability cannot be compared without the activation energy.'
      ],
      answer: 1,
      misconception: {
        0: 'A positive Δ<i>H</i> means B has <em>more</em> energy than A. Higher energy means less stable.',
        2: 'Energy is conserved overall, but 45 kJ mol<sup>−1</sup> moves from the surroundings into the system, so B ends up higher in energy than A.',
        3: 'Relative stability depends only on the energy of A compared with B. The activation energy affects how fast the reaction goes.'
      },
      hints: ['Positive Δ<i>H</i>: are the products above or below the reactants on a profile?'],
      solution: '<p>Δ<i>H</i> is positive, so B is 45 kJ mol<sup>−1</sup> higher in energy than A. The lower-energy substance, A, is more stable.</p>'
    },
    {
      id: 'r1-1-q014', topic: 'r1-1', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.1.3',
      stem: '<p>For C(graphite) → C(diamond), Δ<i>H</i> = +1.9 ' + KJ + '.</p><p>Which statement is correct?</p>',
      options: [
        'Diamond is more stable than graphite, because diamond is harder.',
        'Graphite is more stable than diamond, because graphite has lower enthalpy.',
        'The conversion of graphite into diamond is exothermic.',
        'Diamond turns into graphite quickly at room temperature, because graphite is more stable.'
      ],
      answer: 1,
      misconception: {
        0: 'Hardness is a physical property of the structure. Energetic stability is about enthalpy, and diamond is higher in enthalpy.',
        2: 'Δ<i>H</i> is positive, so the change is endothermic.',
        3: 'Graphite is more stable, but stability says nothing about rate. The change is extremely slow, so diamonds last.'
      },
      hints: ['Use the sign of Δ<i>H</i> to place the two forms on an energy profile.'],
      solution: '<p>Δ<i>H</i> is positive, so diamond is higher in energy than graphite. Graphite, the lower-energy form, is more stable. The reverse change is exothermic but very slow, which is a question of rate (Reactivity 2.2), not stability.</p>'
    },
    {
      id: 'r1-1-q015', topic: 'r1-1', level: 'sl', tier: 'exam', type: 'multi', marks: 2,
      syllabus: 'Reactivity 1.1.3',
      stem: '<p>On an energy profile, the reactants are at 120 ' + KJ + ', the top of the hump is at 200 ' + KJ + ' and the products are at 40 ' + KJ + ' (all on the same arbitrary scale).</p><p>Select <strong>all</strong> the correct statements.</p>',
      options: [
        'Δ<i>H</i> = −80 ' + KJ,
        'Δ<i>H</i> = −160 ' + KJ,
        'The reaction is exothermic.',
        'The reactants are more stable than the products.',
        'The temperature of the surroundings rises as the reaction occurs.'
      ],
      answer: [0, 2, 4],
      misconception: {
        1: '−160 is the drop from the top of the hump to the products. Δ<i>H</i> is products − reactants: 40 − 120.',
        3: 'The products are 80 kJ mol<sup>−1</sup> lower in energy, so the products are more stable.'
      },
      hints: ['Δ<i>H</i> = energy of products − energy of reactants. The hump is not used.'],
      solution: M('Δ<i>H</i> = 40 − 120 = −80 ' + KJ) + P('Negative, so exothermic: energy is released to the surroundings, which warm up. The products are lower in energy and so more stable. The hump (200) does not affect Δ<i>H</i>.')
    },
    {
      id: 'r1-1-q016', topic: 'r1-1', level: 'sl', tier: 'exam', type: 'short', marks: 3,
      syllabus: 'Reactivity 1.1.3',
      stem: '<p>Calcium carbonate decomposes when heated strongly:</p><p>' + C('CaCO3(s) -> CaO(s) + CO2(g)') + ' &nbsp; Δ<i>H</i> = +178 ' + KJ + '</p><p>Sketch, on paper, the energy profile for this reaction. Then tick the marking points your sketch includes.</p>',
      answer: '<p>Axes labelled potential energy (y) and reaction coordinate (x). A reactant level labelled ' + C('CaCO3(s)') + ' on the left and a product level labelled ' + C('CaO(s) + CO2(g)') + ' on the right, <em>higher</em> than the reactants. A vertical arrow from the reactant level up to the product level, labelled Δ<i>H</i> = +178 kJ mol<sup>−1</sup>. (A hump between the levels may be drawn but is not needed.)</p>',
      markscheme: [
        'Both axes labelled: potential energy (or enthalpy) and reaction coordinate (or progress of reaction). Not “time”.',
        'Products (CaO + CO₂) drawn higher than the reactant (CaCO₃), both levels labelled.',
        'ΔH arrow from the reactant level to the product level, pointing up, labelled +178 kJ mol⁻¹ (or ΔH positive).'
      ],
      hints: ['Positive Δ<i>H</i>: the products have more energy than the reactants.', 'The arrow starts at the reactants and ends at the products.'],
      solution: '<p>The reaction is endothermic, so the products sit above the reactant. The Δ<i>H</i> arrow points up from the reactant level to the product level. Label everything: the axes, the two levels, and the arrow with its sign.</p>'
    },
    {
      id: 'r1-1-q017', topic: 'r1-1', level: 'sl', tier: 'challenge', type: 'order', marks: 2,
      syllabus: 'Reactivity 1.1.3',
      stem: '<p>Three isomers X, Y and Z can be converted into each other:</p><p>X → Y &nbsp; Δ<i>H</i> = −12 ' + KJ + '<br>Y → Z &nbsp; Δ<i>H</i> = +30 ' + KJ + '</p><p>Put the isomers in order from <strong>most stable</strong> to <strong>least stable</strong>.</p>',
      options: ['Y', 'X', 'Z'],
      hints: ['Give X an energy of 0. Where are Y and Z on the same scale?', 'Y is at −12. Z is 30 above Y.'],
      solution: M('X = 0; &nbsp; Y = 0 − 12 = −12; &nbsp; Z = −12 + 30 = +18 (' + KJ + ', relative)') + P('Lowest energy is most stable: Y, then X, then Z.')
    },

    /* ====================================================================
       Reactivity 1.1.4 — standard enthalpy change and calorimetry
       ==================================================================== */
    {
      id: 'r1-1-q018', topic: 'r1-1', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>Which conditions are used for standard enthalpy changes, Δ<i>H</i><sup>⦵</sup>, in the IB data booklet?</p>',
      options: ['100 kPa and 298 K', '101.3 kPa and 273 K', '100 kPa and 273 K', '101.3 kPa and 298 K'],
      answer: 0,
      misconception: {
        1: 'Both values are wrong for enthalpy data: 101.3 kPa is the older standard pressure, and 273 K is the temperature for STP gas volumes.',
        2: '100 kPa and 273 K are the STP conditions used for molar gas volumes. Enthalpy changes are quoted at 298 K.',
        3: '298 K is right, but 101.3 kPa (1 atm) is the older standard pressure. The IB data booklet uses 100 kPa.'
      },
      hints: ['Standard temperature for thermochemistry is room temperature, 25 °C.'],
      solution: '<p>Standard conditions are 100 kPa and 298 K (25 °C), with solutions at 1 mol dm<sup>−3</sup> and substances in their standard states.</p>'
    },
    {
      id: 'r1-1-q019', topic: 'r1-1', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>What is the unit of the standard enthalpy change of a reaction, Δ<i>H</i><sup>⦵</sup>?</p>',
      options: [U('kJ'), U('kJ mol-1'), U('J g-1 K-1'), U('kJ K-1')],
      answer: 1,
      misconception: {
        0: 'kJ is the unit of an amount of heat, <i>Q</i>, in one experiment. Δ<i>H</i> is per mole of reaction.',
        2: 'This is the unit of specific heat capacity, <i>c</i>.',
        3: 'Energy per kelvin is a heat capacity, not an enthalpy change.'
      },
      hints: ['Δ<i>H</i> = −<i>Q</i>/<i>n</i>: what are the units of <i>Q</i> and <i>n</i>?'],
      solution: '<p>Δ<i>H</i> is energy per mole: kJ mol<sup>−1</sup>.</p>'
    },
    {
      id: 'r1-1-q020', topic: 'r1-1', level: 'sl', tier: 'foundation', type: 'numeric', marks: 1,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>250 g of water is warmed from 18.2 °C to 30.6 °C. Calculate the heat absorbed by the water, in ' + U('kJ') + '.</p><p><i>c</i> = ' + CW + '</p>',
      answer: 12.958, tolerance: '1%', sigfigs: 3, unit: 'kJ',
      hints: ['Δ<i>T</i> = 30.6 − 18.2. A change in °C is the same number in K.', '<i>Q</i> = <i>mc</i>Δ<i>T</i> gives joules. Divide by 1000 for kJ.'],
      solution: M('Δ<i>T</i> = 30.6 − 18.2 = 12.4 K') + M('<i>Q</i> = 250 g × ' + CW + ' × 12.4 K = 12 958 J') + M('<i>Q</i> = <strong>13.0 kJ</strong>')
    },
    {
      id: 'r1-1-q021', topic: 'r1-1', level: 'sl', tier: 'foundation', type: 'numeric', marks: 1,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>2.09 ' + U('kJ') + ' of heat is transferred to 125 g of water. Calculate the temperature rise of the water, in K.</p><p><i>c</i> = ' + CW + '</p>',
      answer: 4.0, tolerance: '1%', sigfigs: [2, 3], unit: 'K',
      hints: ['Rearrange: Δ<i>T</i> = <i>Q</i> ÷ (<i>mc</i>).', 'Use <i>Q</i> in joules: 2090 J.'],
      solution: M('Δ<i>T</i> = ' + frac('<i>Q</i>', '<i>mc</i>') + ' = ' + frac('2090 J', '125 g × ' + CW) + ' = <strong>4.00 K</strong>')
    },
    {
      id: 'r1-1-q022', topic: 'r1-1', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>A spirit burner containing propan-1-ol heats 200.0 g of water in a copper can. The burner loses 0.512 g.</p><p>In <i>Q</i> = <i>mc</i>Δ<i>T</i>, what is <i>m</i>?</p>',
      options: ['0.512 g', '200.0 g', '200.512 g', 'the mass of the copper can'],
      answer: 1,
      misconception: {
        0: '0.512 g is the mass of fuel burned. You need it to find <i>n</i>, but <i>Q</i> is the heat taken in by the water.',
        2: 'The fuel is not heated by the flame in the can; only the water is. Do not add the two masses.',
        3: 'In this topic the heat absorbed by the can is ignored. <i>Q</i> = <i>mc</i>Δ<i>T</i> uses the water and c for water.'
      },
      hints: ['Which substance does the thermometer measure, and which has <i>c</i> = 4.18 J g<sup>−1</sup> K<sup>−1</sup>?'],
      solution: '<p><i>m</i> is the mass of water that is heated, 200.0 g. The mass of fuel burned is used for the amount, <i>n</i>.</p>'
    },
    {
      id: 'r1-1-q023', topic: 'r1-1', level: 'sl', tier: 'foundation', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>The temperature of a solution rises from 19.5 °C to 27.0 °C. What is Δ<i>T</i> for use in <i>Q</i> = <i>mc</i>Δ<i>T</i>?</p>',
      options: ['7.5 K', '280.5 K', '300.0 K', '−7.5 K'],
      answer: 0,
      misconception: {
        1: 'You added 273 to the difference. A temperature <em>change</em> is the same size in K and in °C.',
        2: 'That is the final temperature in kelvin, not the change.',
        3: 'Δ<i>T</i> is final − initial. The temperature rose, so Δ<i>T</i> is positive.'
      },
      hints: ['Δ<i>T</i> = final − initial. Does converting to kelvin change a difference?'],
      solution: '<p>Δ<i>T</i> = 27.0 − 19.5 = 7.5 °C = 7.5 K. Adding 273 to both temperatures leaves the difference unchanged.</p>'
    },
    {
      id: 'r1-1-q024', topic: 'r1-1', level: 'sl', tier: 'foundation', type: 'numeric', marks: 1,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>In a neutralization, the solution gains 2.85 ' + U('kJ') + ' of heat when 0.0500 ' + U('mol') + ' of water is formed. Calculate Δ<i>H</i>, in ' + KJ + '. Include the sign.</p>',
      answer: -57.0, tolerance: '1%', sigfigs: 3, unit: 'kJ mol-1',
      hints: ['Δ<i>H</i> = −<i>Q</i>/<i>n</i>.', 'The solution gained heat, so the reaction released it.'],
      solution: M('Δ<i>H</i> = −' + frac('2.85 kJ', '0.0500 mol') + ' = <strong>−57.0 ' + KJ + '</strong>') + P('Negative: exothermic.')
    },
    {
      id: 'r1-1-q025', topic: 'r1-1', level: 'sl', tier: 'exam', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>30.0 ' + U('cm3') + ' of 2.00 ' + U('mol dm-3') + ' hydrochloric acid is mixed with 30.0 ' + U('cm3') + ' of 2.00 ' + U('mol dm-3') + ' sodium hydroxide in a polystyrene cup. The temperature rises by 13.4 °C.</p><p>' + C('HCl(aq) + NaOH(aq) -> NaCl(aq) + H2O(l)') + '</p><p>Calculate the enthalpy change of neutralization, in ' + KJ + '. Assume the density of the solution is 1.00 ' + U('g cm-3') + ' and <i>c</i> = ' + CW + '.</p>',
      answer: -56.012, tolerance: '1%', sigfigs: 3, unit: 'kJ mol-1',
      hints: ['The mass is that of both solutions together.', '<i>n</i>(H<sub>2</sub>O) = 2.00 × 0.0300 mol. Remember the sign.'],
      solution: M('<i>m</i> = 30.0 + 30.0 = 60.0 g') + M('<i>Q</i> = 60.0 g × ' + CW + ' × 13.4 K = 3361 J = 3.361 kJ') +
        M('<i>n</i> = 2.00 ' + U('mol dm-3') + ' × 0.0300 ' + U('dm3') + ' = 0.0600 mol') +
        M('Δ<i>H</i> = −3.361 kJ ÷ 0.0600 mol = <strong>−56.0 ' + KJ + '</strong>') +
        P('Common wrong answers: −28.0 (mass of one solution only), −56 000 (J not converted), +56.0 (sign).')
    },
    {
      id: 'r1-1-q026', topic: 'r1-1', level: 'sl', tier: 'exam', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>A spirit burner containing propan-1-ol, ' + C('C3H7OH') + ', heats 200.0 g of water. The burner loses 0.512 g and the water temperature rises by 14.6 °C.</p><p>Calculate the enthalpy change of combustion of propan-1-ol from these results, in ' + KJ + '. <i>A</i><sub>r</sub>: C = 12.01, H = 1.01, O = 16.00.</p>',
      answer: -1432.97, tolerance: '1%', sigfigs: 3, unit: 'kJ mol-1',
      hints: ['<i>Q</i> uses the 200.0 g of water. <i>n</i> uses the 0.512 g of fuel.', '<i>M</i>(C<sub>3</sub>H<sub>7</sub>OH) = 3(12.01) + 8(1.01) + 16.00.'],
      solution: M('<i>Q</i> = 200.0 g × ' + CW + ' × 14.6 K = 12 206 J = 12.206 kJ') +
        M('<i>M</i> = 3(12.01) + 8(1.01) + 16.00 = 60.11 ' + U('g mol-1')) +
        M('<i>n</i> = 0.512 g ÷ 60.11 ' + U('g mol-1') + ' = 0.008518 mol') +
        M('Δ<i>H</i> = −12.206 kJ ÷ 0.008518 mol = <strong>−1430 ' + KJ + '</strong> (−1433)') +
        P('This is much less exothermic than the literature value (about −2020 kJ mol<sup>−1</sup>) because of heat loss and incomplete combustion.')
    },
    {
      id: 'r1-1-q027', topic: 'r1-1', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>2.00 g of zinc powder (an excess) is added to 50.0 ' + U('cm3') + ' of 0.400 ' + U('mol dm-3') + ' copper(II) sulfate solution. The corrected temperature rise is 19.8 K.</p><p>' + C('Zn(s) + CuSO4(aq) -> ZnSO4(aq) + Cu(s)') + '</p><p>What is Δ<i>H</i>, in ' + KJ + '? (<i>c</i> = ' + CW + ', density of solution 1.00 ' + U('g cm-3') + ', <i>A</i><sub>r</sub>(Zn) = 65.38)</p>',
      options: ['−207', '−135', '+207', '−4.14'],
      answer: 0,
      misconception: {
        1: 'You divided by the amount of zinc (0.0306 mol). Zinc is in excess, so not all of it reacts. Use the limiting reactant, copper(II) sulfate.',
        2: 'The solution warmed up, so the reaction is exothermic and Δ<i>H</i> must be negative.',
        3: 'This is <i>Q</i> in kJ for this experiment. Δ<i>H</i> is per mole: divide by <i>n</i>.'
      },
      hints: ['Which reactant is used up completely?', '<i>n</i>(CuSO<sub>4</sub>) = 0.400 × 0.0500 mol.'],
      solution: M('<i>Q</i> = 50.0 g × ' + CW + ' × 19.8 K = 4138 J = 4.138 kJ') + M('<i>n</i>(CuSO<sub>4</sub>) = 0.400 × 0.0500 = 0.0200 mol (Zn: 2.00 ÷ 65.38 = 0.0306 mol, in excess)') +
        M('Δ<i>H</i> = −4.138 kJ ÷ 0.0200 mol = <strong>−207 ' + KJ + '</strong>')
    },
    {
      id: 'r1-1-q028', topic: 'r1-1', level: 'sl', tier: 'exam', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>4.04 g of potassium nitrate, ' + C('KNO3') + ', is dissolved in 40.0 g of water. The temperature falls from 22.4 °C to 14.3 °C.</p><p>Calculate the enthalpy change of solution of potassium nitrate, in ' + KJ + '. Use the mass of water as <i>m</i>, and include the sign. <i>A</i><sub>r</sub>: K = 39.10, N = 14.01, O = 16.00.</p>',
      answer: 33.895, tolerance: '1%', sigfigs: [2, 3], unit: 'kJ mol-1',
      hints: ['Δ<i>T</i> = 14.3 − 22.4 is negative, so <i>Q</i> for the water is negative.', '<i>M</i>(KNO<sub>3</sub>) = 101.11 g mol<sup>−1</sup>. Δ<i>H</i> = −<i>Q</i>/<i>n</i> then comes out positive.'],
      solution: M('Δ<i>T</i> = 14.3 − 22.4 = −8.1 K') + M('<i>Q</i> = 40.0 g × ' + CW + ' × (−8.1 K) = −1354 J = −1.354 kJ') +
        M('<i>n</i> = 4.04 g ÷ 101.11 ' + U('g mol-1') + ' = 0.03996 mol') +
        M('Δ<i>H</i> = −(−1.354 kJ) ÷ 0.03996 mol = <strong>+33.9 ' + KJ + '</strong>') + P('Positive: endothermic, as the fall in temperature shows.')
    },
    {
      id: 'r1-1-q029', topic: 'r1-1', level: 'sl', tier: 'exam', type: 'short', marks: 2,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>A student calculates the enthalpy change of a reaction between two aqueous solutions from the temperature rise in a polystyrene cup.</p><p>State <strong>two</strong> assumptions the student makes in the calculation.</p>',
      answer: '<p>Any two of: the density of the solution is 1.00 g cm<sup>−3</sup> (so 1 cm<sup>3</sup> has a mass of 1 g); the specific heat capacity of the solution is the same as that of water, 4.18 J g<sup>−1</sup> K<sup>−1</sup>; all the heat released goes into the solution (none is lost to the cup, thermometer or air); the reaction goes to completion.</p>',
      markscheme: [
        'One assumption: density of solution = 1.00 g cm⁻³ OR specific heat capacity of solution = that of water (4.18 J g⁻¹ K⁻¹).',
        'A second, different assumption: no heat lost to the surroundings / cup absorbs no heat OR the reaction is complete.'
      ],
      hints: ['How does the student turn a volume into a mass, and which value of <i>c</i> do they use?', 'Where does the student assume all the energy goes?'],
      solution: '<p>Each assumption lets the student use a simple equation: density 1.00 g cm<sup>−3</sup> turns cm<sup>3</sup> into g; <i>c</i> of water lets them use 4.18; no heat loss means the water’s <i>Q</i> equals the reaction’s energy.</p>'
    },
    {
      id: 'r1-1-q030', topic: 'r1-1', level: 'sl', tier: 'exam', type: 'short', marks: 3,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>A student uses a spirit burner under a metal can of water to find the enthalpy change of combustion of methanol. The result is −430 ' + KJ + ', but the literature value is about −726 ' + KJ + '.</p><p>Suggest <strong>two</strong> reasons for the difference and <strong>one</strong> improvement to the method.</p>',
      answer: '<p>Reasons: heat is lost to the surroundings (air around the flame and can, the can itself) instead of reaching the water; incomplete combustion (soot) releases less energy; some methanol evaporates from the wick, so the mass loss is larger than the mass burned. Improvement: use a draught shield and a lid on the can (or insulate the can), keep the flame close to the can, cap the burner as soon as it is put out.</p>',
      markscheme: [
        'Heat lost to the surroundings / air / can, so less heat reaches the water and ΔT is smaller.',
        'A second reason: incomplete combustion (soot / CO) OR evaporation of the fuel from the wick, so n is overestimated.',
        'An improvement that matches a stated reason: draught shield / lid / insulation / flame closer to the can / cap the burner and weigh straight away. (Do not accept “be more careful” or “repeat”.)'
      ],
      hints: ['Where can the energy from the flame go, other than into the water?', 'Does all the fuel lost from the burner burn completely?'],
      solution: '<p>All the main errors make the measured value less exothermic. The best answers say where the energy goes and pair each improvement with the error it reduces. Repeating the experiment does not help, because these are systematic errors.</p>'
    },
    {
      id: 'r1-1-q031', topic: 'r1-1', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>Mixing 25 ' + U('cm3') + ' of 1.0 ' + U('mol dm-3') + ' acid with 25 ' + U('cm3') + ' of 1.0 ' + U('mol dm-3') + ' alkali gives a temperature rise of Δ<i>T</i>.</p><p>What is the temperature rise when 50 ' + U('cm3') + ' of each solution, at the same concentrations, are mixed?</p>',
      options: ['Δ<i>T</i>', '2Δ<i>T</i>', '½Δ<i>T</i>', '4Δ<i>T</i>'],
      answer: 0,
      misconception: {
        1: 'Twice as much heat is released, but it is shared by twice the mass of solution, so the temperature rise is the same.',
        2: 'The larger volume does not dilute the heat: the heat released doubles as well.',
        3: 'Only the amounts double, not anything else. The heat doubles and the mass doubles.'
      },
      hints: ['What happens to <i>n</i>, and to <i>m</i> in <i>Q</i> = <i>mc</i>Δ<i>T</i>?'],
      solution: '<p>Doubling both volumes doubles the amount reacting (so the heat released doubles) and doubles the mass of solution. Δ<i>T</i> = <i>Q</i>/(<i>mc</i>) stays the same.</p>'
    },
    {
      id: 'r1-1-q032', topic: 'r1-1', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>Mixing 25 ' + U('cm3') + ' of 1.0 ' + U('mol dm-3') + ' acid with 25 ' + U('cm3') + ' of 1.0 ' + U('mol dm-3') + ' alkali gives a temperature rise of Δ<i>T</i> and an enthalpy change Δ<i>H</i>.</p><p>The experiment is repeated with 25 ' + U('cm3') + ' of each solution at 2.0 ' + U('mol dm-3') + '. What are the new temperature rise and enthalpy change?</p>',
      options: ['2Δ<i>T</i> and Δ<i>H</i>', '2Δ<i>T</i> and 2Δ<i>H</i>', 'Δ<i>T</i> and 2Δ<i>H</i>', 'Δ<i>T</i> and Δ<i>H</i>'],
      answer: 0,
      misconception: {
        1: 'Δ<i>T</i> doubles, but Δ<i>H</i> is per mole. Twice the heat divided by twice the moles gives the same Δ<i>H</i>.',
        2: 'The mass of solution is unchanged while the heat released doubles, so Δ<i>T</i> must change. Δ<i>H</i> per mole does not.',
        3: 'Twice the amount reacts in the same mass of solution, so the solution warms twice as much.'
      },
      hints: ['Which changes: the amount reacting, the mass of solution, or both?'],
      solution: '<p>Twice as many moles react in the same 50 g of solution, so twice the heat warms the same mass: Δ<i>T</i> doubles. Δ<i>H</i> = −<i>Q</i>/<i>n</i>: both <i>Q</i> and <i>n</i> double, so Δ<i>H</i> is unchanged.</p>'
    },
    {
      id: 'r1-1-q033', topic: 'r1-1', level: 'sl', tier: 'exam', type: 'order', marks: 2,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>Put these steps for processing solution-calorimetry data in order.</p>',
      options: [
        'Plot temperature against time and extrapolate the cooling line back to the time of mixing to find Δ<i>T</i>.',
        'Calculate the heat gained by the solution with <i>Q</i> = <i>mc</i>Δ<i>T</i>.',
        'Calculate the amount, in mol, of the limiting reactant.',
        'Divide <i>Q</i>, in kJ, by the amount to find Δ<i>H</i> = −<i>Q</i>/<i>n</i>.',
        'Write the answer with its sign and the unit kJ mol<sup>−1</sup>.'
      ],
      hints: ['You need Δ<i>T</i> before you can find <i>Q</i>.'],
      solution: '<p>Δ<i>T</i> from the graph → <i>Q</i> = <i>mc</i>Δ<i>T</i> → <i>n</i> of the limiting reactant → Δ<i>H</i> = −<i>Q</i>/<i>n</i> → sign and unit. (Finding <i>n</i> could come before <i>Q</i>; it only has to come before the division.)</p>'
    },
    {
      id: 'r1-1-q034', topic: 'r1-1', level: 'sl', tier: 'exam', type: 'numeric', marks: 2,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>A solution is steady at 19.8 °C. Two solutions are mixed at 3.0 min and the temperature is read every minute:</p>' +
        table('Temperature readings after mixing', ['time / min', 'temperature / °C'], [['4.0', '26.1'], ['5.0', '25.9'], ['6.0', '25.7'], ['7.0', '25.5'], ['8.0', '25.3']]) +
        '<p>Extrapolate the cooling line back to the time of mixing and determine the corrected temperature change, in K.</p>',
      answer: 6.5, tolerance: 0.05, sigfigs: [2, 3], unit: 'K',
      hints: ['After the peak the temperature falls by the same amount every minute. How much?', 'Go back from 25.9 °C at 5.0 min to 3.0 min: that is 2 minutes of cooling to add back.'],
      solution: M('cooling rate = 0.2 °C per minute') + M('temperature at 3.0 min = 25.9 + 2 × 0.2 = 26.3 °C') + M('Δ<i>T</i> = 26.3 − 19.8 = <strong>6.5 K</strong>') +
        P('Using the highest reading alone gives 26.1 − 19.8 = 6.3 K, which is too small because heat was already being lost before the peak.')
    },
    {
      id: 'r1-1-q035', topic: 'r1-1', level: 'sl', tier: 'exam', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>A thermometer is read to ±0.1 °C. The initial temperature is 21.3 °C and the final temperature is 29.8 °C.</p><p>What is the absolute uncertainty in Δ<i>T</i>?</p>',
      options: ['±0.1 °C', '±0.2 °C', '±0.05 °C', '±2.4 °C'],
      answer: 1,
      misconception: {
        0: 'Δ<i>T</i> comes from two readings, each with its own uncertainty. When you subtract, the absolute uncertainties add.',
        2: 'Halving the uncertainty is not a rule for differences. The absolute uncertainties of the two readings add.',
        3: '2.4 is the <em>percentage</em> uncertainty (0.2 ÷ 8.5 × 100), not the absolute uncertainty.'
      },
      hints: ['Δ<i>T</i> = final − initial. What happens to absolute uncertainties when you add or subtract?'],
      solution: '<p>Δ<i>T</i> = 29.8 − 21.3 = 8.5 °C. For a difference, add the absolute uncertainties: ±0.1 + ±0.1 = ±0.2 °C. As a percentage, 0.2 ÷ 8.5 × 100 = 2.4 %.</p>'
    },
    {
      id: 'r1-1-q036', topic: 'r1-1', level: 'sl', tier: 'exam', type: 'short', marks: 2,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>State what is meant by the <strong>standard enthalpy change of a reaction</strong>, Δ<i>H</i><sup>⦵</sup>, including the conditions.</p>',
      answer: '<p>The heat transferred (energy change) at constant pressure for the reaction, per mole as written, under standard conditions: 100 kPa and 298 K, with all substances in their standard states (solutions at 1 mol dm<sup>−3</sup>).</p>',
      markscheme: [
        'Heat transferred / energy change at constant pressure (per mole of reaction).',
        'Under standard conditions: 100 kPa and 298 K (25 °C), with substances in their standard states.'
      ],
      hints: ['Two parts: what Δ<i>H</i> is, and what “standard” adds.'],
      solution: '<p>Δ<i>H</i> is the heat transferred at constant pressure. The ⦵ symbol adds the standard conditions: 100 kPa, 298 K and standard states. The unit is kJ mol<sup>−1</sup>.</p>'
    },

    /* ====================================================================
       Challenge
       ==================================================================== */
    {
      id: 'r1-1-q037', topic: 'r1-1', level: 'sl', tier: 'challenge', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>The enthalpy change of combustion of ethanol, ' + C('C2H5OH') + ', is −1367 ' + KJ + ' (given). In a spirit burner experiment, only 45.0 % of the heat released reaches the water.</p><p>Calculate the mass of ethanol, in g, that must be burned to raise the temperature of 250 g of water by 40.0 K. <i>A</i><sub>r</sub>: C = 12.01, H = 1.01, O = 16.00.</p>',
      answer: 3.1312, tolerance: '1%', sigfigs: 3, unit: 'g',
      hints: ['First find the heat the water must gain with <i>Q</i> = <i>mc</i>Δ<i>T</i>.', 'The fuel must release more than this: divide by 0.450. Then use 1367 kJ per mole to find the moles of ethanol.'],
      solution: M('<i>Q</i>(water) = 250 g × ' + CW + ' × 40.0 K = 41 800 J = 41.8 kJ') +
        M('heat released by the fuel = 41.8 kJ ÷ 0.450 = 92.89 kJ') +
        M('<i>n</i>(ethanol) = 92.89 kJ ÷ 1367 ' + KJ + ' = 0.06795 mol') +
        M('<i>m</i> = 0.06795 mol × 46.08 ' + U('g mol-1') + ' = <strong>3.13 g</strong>') +
        P('If you forgot the efficiency you would get 1.41 g; multiplying by 0.450 instead of dividing gives 0.634 g. Less heat reaching the water means <em>more</em> fuel is needed.')
    },
    {
      id: 'r1-1-q038', topic: 'r1-1', level: 'sl', tier: 'challenge', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>25.0 ' + U('cm3') + ' of 1.00 ' + U('mol dm-3') + ' hydrochloric acid is mixed with 35.0 ' + U('cm3') + ' of 1.00 ' + U('mol dm-3') + ' sodium hydroxide. The corrected temperature rise is 5.6 K.</p><p>Calculate the enthalpy change of neutralization, in ' + KJ + '. Assume density 1.00 ' + U('g cm-3') + ' and <i>c</i> = ' + CW + '.</p>',
      answer: -56.179, tolerance: '1%', sigfigs: [2, 3], unit: 'kJ mol-1',
      hints: ['The amounts of acid and alkali are not equal. Which one runs out first?', 'Mass = total volume. <i>n</i> = amount of the limiting reactant, the acid.'],
      solution: M('<i>n</i>(HCl) = 0.0250 mol; <i>n</i>(NaOH) = 0.0350 mol; 1 : 1, so HCl is limiting and 0.0250 mol H<sub>2</sub>O forms') +
        M('<i>Q</i> = 60.0 g × ' + CW + ' × 5.6 K = 1404 J = 1.404 kJ') +
        M('Δ<i>H</i> = −1.404 kJ ÷ 0.0250 mol = <strong>−56.2 ' + KJ + '</strong>') +
        P('Dividing by the amount of NaOH (the excess) gives −40.1 ' + KJ + ', which is wrong: only 0.0250 mol of reaction happened.')
    },
    {
      id: 'r1-1-q039', topic: 'r1-1', level: 'sl', tier: 'challenge', type: 'mcq', marks: 1,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>Experiment 1: 50 ' + U('cm3') + ' of 1.0 ' + U('mol dm-3') + ' acid + 50 ' + U('cm3') + ' of 1.0 ' + U('mol dm-3') + ' alkali (reacting 1 : 1) gives a temperature rise Δ<i>T</i>.</p><p>Experiment 2: 100 ' + U('cm3') + ' of the same acid + 50 ' + U('cm3') + ' of the same alkali.</p><p>What is the temperature rise in experiment 2?</p>',
      options: ['⅔Δ<i>T</i>', 'Δ<i>T</i>', '1½Δ<i>T</i>', '2Δ<i>T</i>'],
      answer: 0,
      misconception: {
        1: 'The amount reacting is the same, so the heat released is the same, but it now warms 150 g instead of 100 g.',
        2: 'The extra acid has nothing to react with: the alkali is limiting in both experiments. More acid does not release more heat.',
        3: 'Doubling the acid does not double the reaction, because the alkali runs out. It only adds mass to warm.'
      },
      hints: ['Which reactant is limiting in experiment 2? Does the heat released change?', 'Compare the masses of solution: 100 g and 150 g.'],
      solution: '<p>The alkali is limiting in both, so the same 0.050 mol reacts and the same heat is released. In experiment 2 it is shared by 150 g instead of 100 g, so Δ<i>T</i> is 100/150 = ⅔ of the original.</p>'
    },
    {
      id: 'r1-1-q040', topic: 'r1-1', level: 'sl', tier: 'challenge', type: 'short', marks: 3,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>A student finds Δ<i>H</i> = −190 ' + KJ + ' for the reaction of excess zinc with copper(II) sulfate solution in an open beaker. A literature value is −218 ' + KJ + ' (given).</p><p>(a) Calculate the percentage error. (b) State whether the main error is random or systematic, with a reason. (c) Suggest one improvement.</p>',
      answer: '<p>(a) % error = |−190 − (−218)| ÷ 218 × 100 = 12.8 % (13 %). (b) Systematic: heat loss to the surroundings always makes the measured temperature rise, and so |Δ<i>H</i>|, smaller, so repeating would not remove it. (c) Use an insulated (polystyrene) cup with a lid, and/or plot a temperature–time graph and extrapolate back to the time of mixing.</p>',
      markscheme: [
        '(a) 12.8 % (accept 13 %).',
        '(b) Systematic, because heat loss always acts in the same direction (the result is always too small in magnitude).',
        '(c) Insulated cup / lid / extrapolation of a temperature–time graph to the time of mixing. (Do not accept “repeat the experiment”.)'
      ],
      hints: ['% error = |experimental − literature| ÷ |literature| × 100.', 'Does heat loss make the answer too big sometimes and too small at other times?'],
      solution: M('% error = ' + frac('218 − 190', '218') + ' × 100 = 12.8 %') + P('Heat loss always pushes the result the same way, so it is systematic. A random error would scatter results on both sides of the true value, and averaging repeats would reduce it.')
    },
    {
      id: 'r1-1-q041', topic: 'r1-1', level: 'sl', tier: 'challenge', type: 'multi', marks: 2,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>A student burns a fuel in a spirit burner under a metal can of water. Select <strong>all</strong> the changes that would bring the measured enthalpy change of combustion closer to the literature value.</p>',
      options: [
        'Surround the burner and can with a draught shield.',
        'Stir the water during heating.',
        'Raise the can higher above the flame.',
        'Use a thermometer that reads to 0.01 °C instead of 0.1 °C.',
        'Put a lid on the can.'
      ],
      answer: [0, 1, 4],
      misconception: {
        2: 'Raising the can lets more of the hot gas escape around it, so even less heat reaches the water.',
        3: 'A more precise thermometer reduces the random uncertainty in Δ<i>T</i>, but it does nothing about heat loss, which is the main (systematic) error.'
      },
      hints: ['The main error is heat loss. Which changes reduce it or spread the heat through the water better?'],
      solution: '<p>A draught shield and a lid reduce heat loss to the air. Stirring spreads the heat evenly so the thermometer reads the true average temperature of the water. A more precise thermometer improves precision, not accuracy, and a higher can loses more heat.</p>'
    },
    {
      id: 'r1-1-q042', topic: 'r1-1', level: 'sl', tier: 'challenge', type: 'numeric', marks: 3,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>The enthalpy change for dissolving ammonium nitrate, ' + C('NH4NO3') + ' (<i>M</i> = 80.06 ' + U('g mol-1') + '), is +25.7 ' + KJ + ' (given).</p><p>6.00 g of ammonium nitrate is dissolved in 60.0 g of water at 21.0 °C in a perfectly insulated cup. Predict the final temperature, in °C. Use the mass of water as <i>m</i>.</p>',
      answer: 13.32, tolerance: 0.1, sigfigs: [3, 4], unit: '°C',
      hints: ['Find <i>n</i>, then the energy absorbed by the dissolving: 25.7 kJ per mole.', 'That energy is taken from the water. Δ<i>T</i> = <i>Q</i>/(<i>mc</i>), and the temperature goes down.'],
      solution: M('<i>n</i> = 6.00 ÷ 80.06 = 0.07494 mol') + M('energy absorbed = 0.07494 mol × 25.7 ' + KJ + ' = 1.926 kJ = 1926 J') +
        M('fall in temperature = ' + frac('1926 J', '60.0 g × ' + CW) + ' = 7.68 K') +
        M('final temperature = 21.0 − 7.68 = <strong>13.3 °C</strong>') + P('A positive Δ<i>H</i> means the water is cooled. If you added 7.68 you got the direction wrong.')
    },
    {
      id: 'r1-1-q043', topic: 'r1-1', level: 'sl', tier: 'challenge', type: 'numeric', marks: 4,
      syllabus: 'Reactivity 1.1.4',
      stem: '<p>5.00 g of ammonium chloride, ' + C('NH4Cl') + ', is added at 2.0 min to 50.0 g of water that has been steady at 22.0 °C. Readings:</p>' +
        table('Temperature readings after adding the solid', ['time / min', 'temperature / °C'], [['3.0', '16.4'], ['4.0', '16.6'], ['5.0', '16.8'], ['6.0', '17.0'], ['7.0', '17.2']]) +
        '<p>By extrapolating to the time of mixing, calculate the enthalpy change of solution of ammonium chloride, in ' + KJ + '. Use the mass of water as <i>m</i>. <i>A</i><sub>r</sub>: N = 14.01, H = 1.01, Cl = 35.45.</p>',
      answer: 12.9705, tolerance: '1.5%', sigfigs: [2, 3], unit: 'kJ mol-1',
      hints: ['After the lowest point the solution warms by 0.2 °C per minute as it gains heat from the room. Extrapolate this line back to 2.0 min.', 'At 2.0 min the line reads 16.2 °C, so Δ<i>T</i> = 16.2 − 22.0. Then <i>Q</i>, <i>n</i> and Δ<i>H</i> = −<i>Q</i>/<i>n</i>.'],
      solution: M('extrapolated temperature at 2.0 min = 16.4 − 0.2 = 16.2 °C') + M('Δ<i>T</i> = 16.2 − 22.0 = −5.8 K') +
        M('<i>Q</i> = 50.0 g × ' + CW + ' × (−5.8 K) = −1212 J = −1.212 kJ') +
        M('<i>M</i>(NH<sub>4</sub>Cl) = 14.01 + 4(1.01) + 35.45 = 53.50 ' + U('g mol-1') + '; <i>n</i> = 5.00 ÷ 53.50 = 0.09346 mol') +
        M('Δ<i>H</i> = −(−1.212 kJ) ÷ 0.09346 mol = <strong>+13.0 ' + KJ + '</strong>') +
        P('Using the lowest reading only (Δ<i>T</i> = −5.6 K) gives +12.5 ' + KJ + '. The extrapolation corrects for heat gained from the room while the solid was still dissolving.')
    }
  ]);
})();
