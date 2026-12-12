/* r1-4 — zh-Hant question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('zh-Hant', 'r1-4', {
  questions: {

    // ── r1-4-q001 · mcq · foundation · AHL · Reactivity 1.4.1 · 1 mark
    "r1-4-q001": {
      // EN: <p>One mole of a substance is compared in three states under the same conditions. Which statement about its entropy is correct?</p>
      stem: "",
      options: [
        // EN: <i>S</i>(gas) &gt; <i>S</i>(liquid) &gt; <i>S</i>(solid)
        "",
        // EN: <i>S</i>(solid) &gt; <i>S</i>(liquid) &gt; <i>S</i>(gas)
        "",
        // EN: <i>S</i>(liquid) &gt; <i>S</i>(gas) &gt; <i>S</i>(solid)
        "",
        // EN: The entropy is the same in every state, because the amount of substance is the same.
        "",
      ],
      hints: [
        // EN: Entropy measures how spread out matter and energy are.
        "",
        // EN: In which state can the particles move most freely and spread furthest?
        "",
      ],
      // EN: <p>Gas particles move freely through the whole container, so a gas has the most ways to distribute its matter and energy. A liquid is next, and a solid, with particles in fixed positions, has the lowest entropy: <i>S</i>(gas) &gt; <i>S</i>(liquid) &gt; <i>S</i>(solid).</p>
      solution: "",
      misconception: {
        // EN (option B): This is the reverse. Particles in a solid are fixed in place, so matter and energy are least dispersed. Gas particles spread through the whole container.
        "1": "",
        // EN (option C): A liquid is more dispersed than a solid, but gas particles move freely and far apart, so a gas has the highest entropy.
        "2": "",
        // EN (option D): Entropy depends on how dispersed the particles and their energy are, not only on how many particles there are.
        "3": "",
      },
    },

    // ── r1-4-q002 · mcq · foundation · AHL · Reactivity 1.4.1 · 1 mark
    "r1-4-q002": {
      // EN: <p>Which change has a <strong>negative</strong> entropy change, ΔS?</p>
      stem: "",
      options: [
        // EN: <span class="chem">2NO2(g) -> N2O4(g)</span>
        "",
        // EN: <span class="chem">NH4Cl(s) -> NH4+(aq) + Cl-(aq)</span>
        "",
        // EN: <span class="chem">C2H5OH(l) -> C2H5OH(g)</span>
        "",
        // EN: <span class="chem">CaCO3(s) -> CaO(s) + CO2(g)</span>
        "",
      ],
      hints: [
        // EN: Count the moles of gas on each side of each equation.
        "",
        // EN: Look for the change where the moles of gas go down.
        "",
      ],
      // EN: <p>In <span class="chem">2NO2(g) -> N2O4(g)</span>, 2 mol of gas become 1 mol of gas. Fewer gas particles means less dispersal of matter and energy, so ΔS is negative. The other three changes all increase the dispersal of matter.</p>
      solution: "",
      misconception: {
        // EN (option B): Dissolving spreads ions from a fixed lattice through the solution, so entropy usually increases.
        "1": "",
        // EN (option C): Evaporation turns a liquid into a gas, which is a large increase in entropy.
        "2": "",
        // EN (option D): A gas is produced from a solid (0 → 1 mol of gas), so entropy increases.
        "3": "",
      },
    },

    // ── r1-4-q003 · multi · foundation · AHL · Reactivity 1.4.1 · 1 mark
    "r1-4-q003": {
      // EN: <p>Select <strong>all</strong> the changes in which the entropy of the system increases.</p>
      stem: "",
      options: [
        // EN: Ice melting at 0 °C
        "",
        // EN: <span class="chem">2H2(g) + O2(g) -> 2H2O(l)</span>
        "",
        // EN: Sugar dissolving in water
        "",
        // EN: <span class="chem">N2O4(g) -> 2NO2(g)</span>
        "",
        // EN: Steam condensing on a cold window
        "",
      ],
      hints: [
        // EN: Solid → liquid → gas increases entropy. Dissolving usually does too.
        "",
        // EN: For reactions, compare the moles of gas on each side.
        "",
      ],
      // EN: <p>Melting (solid → liquid), dissolving (particles spread through the solution) and <span class="chem">N2O4(g) -> 2NO2(g)</span> (1 → 2 mol of gas) all increase entropy. Forming liquid water from 3 mol of gas, and condensing steam, both decrease it.</p>
      solution: "",
      misconception: {
        // EN (option B): 3 mol of gas become a liquid, so the entropy of the system falls sharply.
        "1": "",
        // EN (option E): Condensing turns a gas into a liquid, which decreases entropy.
        "4": "",
      },
    },

    // ── r1-4-q004 · short · foundation · AHL · Reactivity 1.4.1 · 2 marks
    "r1-4-q004": {
      // EN: <p>State what is meant by <strong>entropy</strong>, and explain why one mole of water vapour has a higher entropy than one mole of liquid water at the same temperature.</p>
      stem: "",
      hints: [
        // EN: Use the guide’s key word: dispersal.
        "",
        // EN: Compare how far apart and how free the particles are in a gas and in a liquid.
        "",
      ],
      // EN: <p>Entropy measures how dispersed matter and energy are. Gas molecules move freely through the whole volume, so their matter and energy are far more spread out than in a liquid. Higher dispersal means higher entropy.</p>
      solution: "",
      // EN: <p>Entropy is a measure of the dispersal (or distribution) of matter and/or energy in a system. In water vapour the molecules move freely and are far apart, so there are many more ways to distribute the molecules and their energy than in the liquid, where they stay close together.</p>
      answer: "",
      markscheme: [
        // EN: Entropy: a measure of the dispersal / distribution of matter and/or energy (in a system). (“Disorder” alone is not enough.)
        "",
        // EN: Gas particles are further apart / move more freely, so matter and energy are more dispersed (more ways to distribute them) than in the liquid.
        "",
      ],
    },

    // ── r1-4-q005 · mcq · exam · AHL · Reactivity 1.4.1 · 1 mark
    "r1-4-q005": {
      // EN: <p>Which reaction has the largest <strong>increase</strong> in entropy?</p>
      stem: "",
      options: [
        // EN: <span class="chem">NH4Cl(s) -> NH3(g) + HCl(g)</span>
        "",
        // EN: <span class="chem">2H2O2(l) -> 2H2O(l) + O2(g)</span>
        "",
        // EN: <span class="chem">H2(g) + Cl2(g) -> 2HCl(g)</span>
        "",
        // EN: <span class="chem">C(s) + O2(g) -> CO2(g)</span>
        "",
      ],
      hints: [
        // EN: Find the change in the number of moles of gas for each reaction.
        "",
        // EN: The largest increase in moles of gas gives the largest increase in entropy.
        "",
      ],
      // EN: <p>Moles of gas: A 0 → 1; B 0 → 2; C 2 → 2; D 1 → 1. Reaction B makes 2 mol of gas from a solid, so it has the largest increase in entropy.</p>
      solution: "",
      misconception: {
        // EN (option B): This does increase entropy, but only 1 mol of gas forms. Another reaction makes more gas from a solid.
        "1": "",
        // EN (option C): There are 2 mol of gas on each side, so the entropy change is small.
        "2": "",
        // EN (option D): 1 mol of gas becomes 1 mol of gas. The entropy change is close to zero.
        "3": "",
      },
    },

    // ── r1-4-q006 · order · exam · AHL · Reactivity 1.4.1 · 2 marks
    "r1-4-q006": {
      // EN: <p>Put these reactions in order of their entropy change, ΔS, from the <strong>most negative</strong> to the <strong>most positive</strong>. Use the moles of gas; no data are needed.</p>
      stem: "",
      options: [
        // EN: <span class="chem">N2(g) + 3H2(g) -> 2NH3(g)</span>
        "",
        // EN: <span class="chem">2SO2(g) + O2(g) -> 2SO3(g)</span>
        "",
        // EN: <span class="chem">C(s) + O2(g) -> CO2(g)</span>
        "",
        // EN: <span class="chem">CaCO3(s) -> CaO(s) + CO2(g)</span>
        "",
        // EN: <span class="chem">NH4Cl(s) -> NH3(g) + HCl(g)</span>
        "",
      ],
      hints: [
        // EN: Write the change in moles of gas, Δn(gas), for each reaction.
        "",
        // EN: The values are −2, −1, 0, +1 and +2.
        "",
      ],
      // EN: <p>Δn(gas): <span class="chem">N2 + 3H2</span> −2; <span class="chem">2SO2 + O2</span> −1; <span class="chem">C + O2</span> 0; <span class="chem">CaCO3</span> +1; <span class="chem">NH4Cl</span> +2. The change in moles of gas sets the order of ΔS, from most negative to most positive.</p>
      solution: "",
    },

    // ── r1-4-q007 · short · exam · AHL · Reactivity 1.4.1 · 2 marks
    "r1-4-q007": {
      // EN: <p>Magnesium burns in oxygen: <span class="chem">2Mg(s) + O2(g) -> 2MgO(s)</span>.</p><p>Predict the sign of the entropy change of the system, and explain your answer.</p>
      stem: "",
      hints: [
        // EN: Look at the state symbols.
        "",
        // EN: What happens to the number of moles of gas?
        "",
      ],
      // EN: <p>The only gas, <span class="chem">O2</span>, is used up and a solid forms. Moles of gas fall from 1 to 0, so the system becomes less dispersed: ΔS is negative. (Given data: ΔS<sup>⦵</sup> = −216.8 <span class="unit">J K-1 mol-1</span>.)</p>
      solution: "",
      // EN: <p>ΔS is negative. One mole of gas is used up and only solids are formed (moles of gas 1 → 0), so matter and energy become less dispersed.</p>
      answer: "",
      markscheme: [
        // EN: Negative / entropy decreases.
        "",
        // EN: Gas (oxygen) is converted into a solid / the number of moles of gas decreases (from 1 to 0).
        "",
      ],
    },

    // ── r1-4-q008 · mcq · challenge · AHL · Reactivity 1.4.1 · 1 mark
    "r1-4-q008": {
      // EN: <p>Why is the entropy of a perfect crystal at 0 K predicted to be zero?</p>
      stem: "",
      options: [
        // EN: The enthalpy of formation of every substance is zero at 0 K.
        "",
        // EN: There is only one possible arrangement of the particles and their energy.
        "",
        // EN: All the particles have turned into a gas of zero volume.
        "",
        // EN: Entropy is only defined at 298 K, so it is taken as zero at any other temperature.
        "",
      ],
      hints: [
        // EN: Entropy measures the number of ways matter and energy can be distributed.
        "",
        // EN: In a perfect crystal at 0 K, can the particles or their energy be arranged in more than one way?
        "",
      ],
      // EN: <p>In a perfect crystal at 0 K every particle is in its single lattice position and has the lowest possible energy. There is only one way to arrange the particles and the energy, so nothing is dispersed and S = 0. This links to Structure 1.1.</p>
      solution: "",
      misconception: {
        // EN (option A): Enthalpy and entropy are different quantities. A zero ΔH<sub>f</sub> is a convention for elements; it says nothing about dispersal.
        "0": "",
        // EN (option C): At 0 K a substance is a solid with its particles fixed in place, not a gas.
        "2": "",
        // EN (option D): Entropy has a value at every temperature. Tables use 298 K as a standard temperature, but entropy is not defined only there.
        "3": "",
      },
    },

    // ── r1-4-q009 · mcq · challenge · AHL · Reactivity 1.4.1 · 1 mark
    "r1-4-q009": {
      // EN: <p>A student says: “The standard entropy of <span class="chem">O2(g)</span> is zero, because it is an element in its standard state.” Which statement correctly answers the student?</p>
      stem: "",
      options: [
        // EN: The student is right: elements in their standard states have S<sup>⦵</sup> = 0 and ΔH<sub>f</sub><sup>⦵</sup> = 0.
        "",
        // EN: The student is wrong: only solid elements have S<sup>⦵</sup> = 0.
        "",
        // EN: The student is wrong: S<sup>⦵</sup> is an absolute value for the substance itself and is positive for every substance at 298 K.
        "",
        // EN: The student is right for gases, because gas molecules are already fully dispersed.
        "",
      ],
      hints: [
        // EN: Is S<sup>⦵</sup> a change, like ΔH<sub>f</sub><sup>⦵</sup>, or a value for the substance itself?
        "",
        // EN: When would a substance have zero entropy?
        "",
      ],
      // EN: <p>S<sup>⦵</sup> is the absolute entropy of one mole of the substance. Above 0 K every substance has some dispersal of matter and energy, so S<sup>⦵</sup> is positive. For <span class="chem">O2(g)</span> it is about 205 <span class="unit">J K-1 mol-1</span>. Forgetting this is a classic error when calculating ΔS<sup>⦵</sup>.</p>
      solution: "",
      misconception: {
        // EN (option A): ΔH<sub>f</sub><sup>⦵</sup> is a change measured from the elements, so it is zero for them. S<sup>⦵</sup> is not a change: it measures the dispersal in the substance itself.
        "0": "",
        // EN (option B): Solid elements also have positive standard entropies at 298 K (for example graphite, 5.7 <span class="unit">J K-1 mol-1</span>). Only a perfect crystal at 0 K has zero entropy.
        "1": "",
        // EN (option D): Gases have the <em>highest</em> entropies, not zero. Being dispersed means high entropy.
        "3": "",
      },
    },

    // ── r1-4-q010 · numeric · foundation · AHL · Reactivity 1.4.1 · 1 mark
    "r1-4-q010": {
      // EN: <p>Calculate the standard entropy change, in <span class="unit">J K-1 mol-1</span>, for the vaporization of water: <span class="chem">H2O(l) -> H2O(g)</span>.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Substance</th><th scope="col" class="num">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope="row"><span class="chem">H2O(l)</span></th><td class="num">70.0</td></tr><tr><th scope="row"><span class="chem">H2O(g)</span></th><td class="num">188.8</td></tr></tbody></table></div>
      stem: "",
      hints: [
        // EN: ΔS<sup>⦵</sup> = S<sup>⦵</sup>(products) − S<sup>⦵</sup>(reactants).
        "",
        // EN: 188.8 − 70.0. Should the answer be positive or negative?
        "",
      ],
      // EN: <div class="worked__math">Δ<i>S</i><sup>⦵</sup> = 188.8 − 70.0 = <strong>+118.8 <span class="unit">J K-1 mol-1</span></strong></div><p>Positive, as expected when a liquid turns into a gas.</p>
      solution: "",
    },

    // ── r1-4-q011 · mcq · foundation · AHL · Reactivity 1.4.1 · 1 mark
    "r1-4-q011": {
      // EN: <p>Which expression gives ΔS<sup>⦵</sup> for <span class="chem">N2(g) + 3H2(g) -> 2NH3(g)</span>?</p>
      stem: "",
      options: [
        // EN: 2S<sup>⦵</sup>(NH<sub>3</sub>) − [S<sup>⦵</sup>(N<sub>2</sub>) + 3S<sup>⦵</sup>(H<sub>2</sub>)]
        "",
        // EN: S<sup>⦵</sup>(NH<sub>3</sub>) − [S<sup>⦵</sup>(N<sub>2</sub>) + S<sup>⦵</sup>(H<sub>2</sub>)]
        "",
        // EN: [S<sup>⦵</sup>(N<sub>2</sub>) + 3S<sup>⦵</sup>(H<sub>2</sub>)] − 2S<sup>⦵</sup>(NH<sub>3</sub>)
        "",
        // EN: 2S<sup>⦵</sup>(NH<sub>3</sub>)
        "",
      ],
      hints: [
        // EN: Products minus reactants.
        "",
        // EN: Multiply each S<sup>⦵</sup> by its coefficient, and include the elements.
        "",
      ],
      // EN: <p>Δ<i>S</i><sup>⦵</sup> = ΣS<sup>⦵</sup>(products) − ΣS<sup>⦵</sup>(reactants) = 2S<sup>⦵</sup>(NH<sub>3</sub>) − [S<sup>⦵</sup>(N<sub>2</sub>) + 3S<sup>⦵</sup>(H<sub>2</sub>)]. Every term is multiplied by its coefficient, and the elements are included because their S<sup>⦵</sup> is not zero.</p>
      solution: "",
      misconception: {
        // EN (option B): The coefficients are missing. S<sup>⦵</sup> is per mole, so each value must be multiplied by the number of moles in the equation.
        "1": "",
        // EN (option C): This is reactants minus products, which gives the right size but the wrong sign.
        "2": "",
        // EN (option D): This treats the elements as having zero entropy. Elements have positive standard entropies, so they must be included.
        "3": "",
      },
    },

    // ── r1-4-q012 · numeric · exam · AHL · Reactivity 1.4.1 · 2 marks
    "r1-4-q012": {
      // EN: <p>Calculate ΔS<sup>⦵</sup>, in <span class="unit">J K-1 mol-1</span>, for <span class="chem">2SO2(g) + O2(g) -> 2SO3(g)</span>.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Substance</th><th scope="col" class="num">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope="row"><span class="chem">SO2(g)</span></th><td class="num">248.2</td></tr><tr><th scope="row"><span class="chem">O2(g)</span></th><td class="num">205.2</td></tr><tr><th scope="row"><span class="chem">SO3(g)</span></th><td class="num">256.8</td></tr></tbody></table></div>
      stem: "",
      hints: [
        // EN: Multiply each value by its coefficient: two of SO<sub>2</sub> and two of SO<sub>3</sub>.
        "",
        // EN: Products: 2(256.8). Reactants: 2(248.2) + 205.2.
        "",
      ],
      // EN: <div class="worked__math">ΣS<sup>⦵</sup>(products) = 2(256.8) = 513.6</div><div class="worked__math">ΣS<sup>⦵</sup>(reactants) = 2(248.2) + 205.2 = 701.6</div><div class="worked__math">Δ<i>S</i><sup>⦵</sup> = 513.6 − 701.6 = <strong>−188.0 <span class="unit">J K-1 mol-1</span></strong></div><p>Negative: 3 mol of gas become 2 mol of gas.</p>
      solution: "",
    },

    // ── r1-4-q013 · numeric · exam · AHL · Reactivity 1.4.1 · 2 marks
    "r1-4-q013": {
      // EN: <p>Calculate ΔS<sup>⦵</sup>, in <span class="unit">J K-1 mol-1</span>, for the complete combustion of methane: <span class="chem">CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)</span>.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Substance</th><th scope="col" class="num">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope="row"><span class="chem">CH4(g)</span></th><td class="num">186.3</td></tr><tr><th scope="row"><span class="chem">O2(g)</span></th><td class="num">205.2</td></tr><tr><th scope="row"><span class="chem">CO2(g)</span></th><td class="num">213.8</td></tr><tr><th scope="row"><span class="chem">H2O(l)</span></th><td class="num">70.0</td></tr></tbody></table></div>
      stem: "",
      hints: [
        // EN: Check the state of water: use the value for H<sub>2</sub>O(l).
        "",
        // EN: Products: 213.8 + 2(70.0). Reactants: 186.3 + 2(205.2).
        "",
      ],
      // EN: <div class="worked__math">ΣS<sup>⦵</sup>(products) = 213.8 + 2(70.0) = 353.8</div><div class="worked__math">ΣS<sup>⦵</sup>(reactants) = 186.3 + 2(205.2) = 596.7</div><div class="worked__math">Δ<i>S</i><sup>⦵</sup> = 353.8 − 596.7 = <strong>−242.9 <span class="unit">J K-1 mol-1</span></strong></div><p>Strongly negative: 3 mol of gas become 1 mol of gas and a liquid.</p>
      solution: "",
    },

    // ── r1-4-q014 · mcq · exam · AHL · Reactivity 1.4.1 · 1 mark
    "r1-4-q014": {
      // EN: <p>What is ΔS<sup>⦵</sup>, in <span class="unit">J K-1 mol-1</span>, for <span class="chem">N2(g) + 3H2(g) -> 2NH3(g)</span>?</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Substance</th><th scope="col" class="num">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope="row"><span class="chem">N2(g)</span></th><td class="num">191.6</td></tr><tr><th scope="row"><span class="chem">H2(g)</span></th><td class="num">130.7</td></tr><tr><th scope="row"><span class="chem">NH3(g)</span></th><td class="num">192.8</td></tr></tbody></table></div>
      stem: "",
      options: [
        // EN: −198.1
        "",
        // EN: +198.1
        "",
        // EN: −129.5
        "",
        // EN: +385.6
        "",
      ],
      hints: [
        // EN: Products minus reactants, each multiplied by its coefficient.
        "",
        // EN: Predict the sign from the moles of gas before you calculate.
        "",
      ],
      // EN: <div class="worked__math">Δ<i>S</i><sup>⦵</sup> = 2(192.8) − [191.6 + 3(130.7)] = 385.6 − 583.7 = <strong>−198.1 <span class="unit">J K-1 mol-1</span></strong></div>
      solution: "",
      misconception: {
        // EN (option B): Right size, wrong sign: you subtracted products from reactants. Moles of gas fall from 4 to 2, so ΔS must be negative.
        "1": "",
        // EN (option C): You left out the coefficients. There are 2 mol of NH<sub>3</sub> and 3 mol of H<sub>2</sub> in the equation.
        "2": "",
        // EN (option D): You treated the elements N<sub>2</sub> and H<sub>2</sub> as having zero entropy. Their S<sup>⦵</sup> values are positive and must be subtracted.
        "3": "",
      },
    },

    // ── r1-4-q015 · numeric · challenge · AHL · Reactivity 1.4.1 · 2 marks
    "r1-4-q015": {
      // EN: <p>For the hydrogenation of ethene, <span class="chem">C2H4(g) + H2(g) -> C2H6(g)</span>, ΔS<sup>⦵</sup> = −120.8 <span class="unit">J K-1 mol-1</span>.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Substance</th><th scope="col" class="num">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope="row"><span class="chem">C2H4(g)</span></th><td class="num">219.3</td></tr><tr><th scope="row"><span class="chem">H2(g)</span></th><td class="num">130.7</td></tr></tbody></table></div><p>Calculate the standard entropy, S<sup>⦵</sup>, of ethane, in <span class="unit">J K-1 mol-1</span>.</p>
      stem: "",
      hints: [
        // EN: Write the usual equation: ΔS<sup>⦵</sup> = S<sup>⦵</sup>(C<sub>2</sub>H<sub>6</sub>) − [S<sup>⦵</sup>(C<sub>2</sub>H<sub>4</sub>) + S<sup>⦵</sup>(H<sub>2</sub>)].
        "",
        // EN: Rearrange: S<sup>⦵</sup>(C<sub>2</sub>H<sub>6</sub>) = ΔS<sup>⦵</sup> + 219.3 + 130.7.
        "",
      ],
      // EN: <div class="worked__math">−120.8 = S<sup>⦵</sup>(C<sub>2</sub>H<sub>6</sub>) − (219.3 + 130.7)</div><div class="worked__math">S<sup>⦵</sup>(C<sub>2</sub>H<sub>6</sub>) = −120.8 + 350.0 = <strong>229.2 <span class="unit">J K-1 mol-1</span></strong></div><p>Check: a standard entropy is always positive, and a single gas has a value of a few hundred <span class="unit">J K-1 mol-1</span>.</p>
      solution: "",
    },

    // ── r1-4-q016 · short · challenge · AHL · Reactivity 1.4.1 · 3 marks
    "r1-4-q016": {
      // EN: <p>Consider the reaction <span class="chem">H2(g) + Cl2(g) -> 2HCl(g)</span>.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Substance</th><th scope="col" class="num">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope="row"><span class="chem">H2(g)</span></th><td class="num">130.7</td></tr><tr><th scope="row"><span class="chem">Cl2(g)</span></th><td class="num">223.1</td></tr><tr><th scope="row"><span class="chem">HCl(g)</span></th><td class="num">186.9</td></tr></tbody></table></div><p>(a) Calculate ΔS<sup>⦵</sup>. [2]</p><p>(b) Explain why the value is much smaller than for most reactions that produce gases. [1]</p>
      stem: "",
      hints: [
        // EN: Remember the 2 in front of HCl, and include both elements.
        "",
        // EN: Count the moles of gas on each side for part (b).
        "",
      ],
      // EN: <div class="worked__math">Δ<i>S</i><sup>⦵</sup> = 2(186.9) − (130.7 + 223.1) = 373.8 − 353.8 = <strong>+20.0 <span class="unit">J K-1 mol-1</span></strong></div><p>The moles of gas stay the same (2 → 2), so ΔS<sup>⦵</sup> is small. Its sign could not have been predicted reliably without data.</p>
      solution: "",
      // EN: <p>(a) ΔS<sup>⦵</sup> = 2(186.9) − (130.7 + 223.1) = 373.8 − 353.8 = +20.0 J K<sup>−1</sup> mol<sup>−1</sup>.</p><p>(b) There are 2 mol of gas on each side, so the number of moles of gas does not change and the dispersal of matter hardly changes.</p>
      answer: "",
      markscheme: [
        // EN: M1: products 2 × 186.9 = 373.8 AND reactants 130.7 + 223.1 = 353.8 (coefficients used, elements included).
        "",
        // EN: M2: ΔS⦵ = +20.0 J K⁻¹ mol⁻¹ (sign needed).
        "",
        // EN: M3: no change in the number of moles of gas (2 → 2), so little change in dispersal.
        "",
      ],
    },

    // ── r1-4-q017 · mcq · foundation · AHL · Reactivity 1.4.2 · 1 mark
    "r1-4-q017": {
      // EN: <p>A student is using Δ<i>G</i><sup>⦵</sup> = Δ<i>H</i><sup>⦵</sup> − <i>T</i>Δ<i>S</i><sup>⦵</sup> with ΔH<sup>⦵</sup> in <span class="unit">kJ mol-1</span> and ΔS<sup>⦵</sup> in <span class="unit">J K-1 mol-1</span>. What must the student do to get ΔG<sup>⦵</sup> in <span class="unit">kJ mol-1</span>?</p>
      stem: "",
      options: [
        // EN: Multiply ΔS<sup>⦵</sup> by 1000 before multiplying by T.
        "",
        // EN: Use the temperature in °C instead of K.
        "",
        // EN: Nothing: the units already match.
        "",
        // EN: Divide ΔS<sup>⦵</sup> by 1000 before multiplying by T.
        "",
      ],
      hints: [
        // EN: How many J are in 1 kJ?
        "",
        // EN: Change the J in ΔS to kJ so that TΔS and ΔH have the same unit.
        "",
      ],
      // EN: <p>ΔS<sup>⦵</sup> in J K<sup>−1</sup> mol<sup>−1</sup> ÷ 1000 gives kJ K<sup>−1</sup> mol<sup>−1</sup>. Then TΔS<sup>⦵</sup> is in kJ mol<sup>−1</sup>, the same unit as ΔH<sup>⦵</sup>. T is always in kelvin.</p>
      solution: "",
      misconception: {
        // EN (option A): That makes the mismatch worse. 1 J = 0.001 kJ, so a value in J becomes smaller when converted to kJ.
        "0": "",
        // EN (option B): T must be the absolute temperature in kelvin. Using °C gives a wrong value of TΔS.
        "1": "",
        // EN (option C): ΔH is in kJ but ΔS is in J. Without converting, TΔS is 1000 times too big.
        "2": "",
      },
    },

    // ── r1-4-q018 · numeric · foundation · AHL · Reactivity 1.4.2 · 1 mark
    "r1-4-q018": {
      // EN: <p>For a reaction, ΔH<sup>⦵</sup> = −91.8 <span class="unit">kJ mol-1</span> and ΔS<sup>⦵</sup> = −198.1 <span class="unit">J K-1 mol-1</span>. Calculate ΔG<sup>⦵</sup> at 298 K, in <span class="unit">kJ mol-1</span>.</p>
      stem: "",
      hints: [
        // EN: Convert ΔS<sup>⦵</sup> to kJ: −0.1981 kJ K<sup>−1</sup> mol<sup>−1</sup>.
        "",
        // EN: ΔG<sup>⦵</sup> = −91.8 − (298 × (−0.1981)).
        "",
      ],
      // EN: <div class="worked__math">Δ<i>G</i><sup>⦵</sup> = −91.8 − (298 × (−0.1981))</div><div class="worked__math">Δ<i>G</i><sup>⦵</sup> = −91.8 + 59.03 = <strong>−32.8 <span class="unit">kJ mol-1</span></strong></div><p>Negative, so the reaction is spontaneous at 298 K.</p>
      solution: "",
    },

    // ── r1-4-q019 · numeric · exam · AHL · Reactivity 1.4.2 · 3 marks
    "r1-4-q019": {
      // EN: <p>Calculate ΔG<sup>⦵</sup>, in <span class="unit">kJ mol-1</span>, at 298 K for the decomposition of calcium carbonate, <span class="chem">CaCO3(s) -> CaO(s) + CO2(g)</span>.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Substance</th><th scope="col" class="num">ΔH<sub>f</sub><sup>⦵</sup> / kJ mol<sup>−1</sup></th><th scope="col" class="num">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope="row"><span class="chem">CaCO3(s)</span></th><td class="num">−1206.9</td><td class="num">92.9</td></tr><tr><th scope="row"><span class="chem">CaO(s)</span></th><td class="num">−634.9</td><td class="num">38.1</td></tr><tr><th scope="row"><span class="chem">CO2(g)</span></th><td class="num">−393.5</td><td class="num">213.8</td></tr></tbody></table></div>
      stem: "",
      hints: [
        // EN: First find ΔH<sup>⦵</sup> (products − reactants of ΔH<sub>f</sub>) and ΔS<sup>⦵</sup> (products − reactants of S<sup>⦵</sup>).
        "",
        // EN: ΔH<sup>⦵</sup> = +178.5 kJ mol<sup>−1</sup>, ΔS<sup>⦵</sup> = +159.0 J K<sup>−1</sup> mol<sup>−1</sup>. Now convert ΔS to kJ and use ΔG = ΔH − TΔS.
        "",
      ],
      // EN: <div class="worked__math">Δ<i>H</i><sup>⦵</sup> = (−634.9 − 393.5) − (−1206.9) = +178.5 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>S</i><sup>⦵</sup> = (38.1 + 213.8) − 92.9 = +159.0 <span class="unit">J K-1 mol-1</span> = +0.1590 <span class="unit">kJ K-1 mol-1</span></div><div class="worked__math">Δ<i>G</i><sup>⦵</sup> = 178.5 − (298 × 0.1590) = 178.5 − 47.38 = <strong>+131 <span class="unit">kJ mol-1</span></strong></div><p>Positive, so limestone does not decompose at 298 K.</p>
      solution: "",
    },

    // ── r1-4-q020 · mcq · exam · AHL · Reactivity 1.4.2 · 1 mark
    "r1-4-q020": {
      // EN: <p>For <span class="chem">N2O4(g) -> 2NO2(g)</span>, ΔH<sup>⦵</sup> = +57.2 <span class="unit">kJ mol-1</span> and ΔS<sup>⦵</sup> = +175.9 <span class="unit">J K-1 mol-1</span>. What is ΔG<sup>⦵</sup> at 298 K, in <span class="unit">kJ mol-1</span>?</p>
      stem: "",
      options: [
        // EN: +4.8
        "",
        // EN: −52 361
        "",
        // EN: +109.6
        "",
        // EN: +52.8
        "",
      ],
      hints: [
        // EN: Convert ΔS<sup>⦵</sup> to kJ K<sup>−1</sup> mol<sup>−1</sup>.
        "",
        // EN: ΔG<sup>⦵</sup> = 57.2 − (298 × 0.1759).
        "",
      ],
      // EN: <div class="worked__math">Δ<i>G</i><sup>⦵</sup> = 57.2 − (298 × 0.1759) = 57.2 − 52.42 = <strong>+4.8 <span class="unit">kJ mol-1</span></strong></div><p>Small and positive: at 298 K the reaction is just non-spontaneous under standard conditions, so an equilibrium mixture contains both gases (K is a little below 1).</p>
      solution: "",
      misconception: {
        // EN (option B): You multiplied T by ΔS in J and subtracted it from ΔH in kJ. Divide ΔS by 1000 first.
        "1": "",
        // EN (option C): You added TΔS instead of subtracting it. The equation is ΔG = ΔH − TΔS.
        "2": "",
        // EN (option D): You used 25 (°C) for T. The temperature must be in kelvin: 298 K.
        "3": "",
      },
    },

    // ── r1-4-q021 · numeric · exam · AHL · Reactivity 1.4.2 · 2 marks
    "r1-4-q021": {
      // EN: <p>For <span class="chem">CO(g) + H2O(g) -> CO2(g) + H2(g)</span>, ΔH<sup>⦵</sup> = −41.2 <span class="unit">kJ mol-1</span> and ΔG<sup>⦵</sup> = −28.7 <span class="unit">kJ mol-1</span> at 298 K.</p><p>Calculate ΔS<sup>⦵</sup>, in <span class="unit">J K-1 mol-1</span>.</p>
      stem: "",
      hints: [
        // EN: Rearrange ΔG = ΔH − TΔS to make ΔS the subject: ΔS = (ΔH − ΔG) ÷ T.
        "",
        // EN: The result is in kJ K<sup>−1</sup> mol<sup>−1</sup>. Multiply by 1000 for J.
        "",
      ],
      // EN: <div class="worked__math">Δ<i>S</i><sup>⦵</sup> = (Δ<i>H</i><sup>⦵</sup> − Δ<i>G</i><sup>⦵</sup>) ÷ <i>T</i> = (−41.2 − (−28.7)) ÷ 298</div><div class="worked__math">Δ<i>S</i><sup>⦵</sup> = −12.5 ÷ 298 = −0.04195 <span class="unit">kJ K-1 mol-1</span> = <strong>−41.9 <span class="unit">J K-1 mol-1</span></strong></div><p>The moles of gas stay the same (2 → 2), so the sign of ΔS could not have been predicted. It comes from the data.</p>
      solution: "",
    },

    // ── r1-4-q022 · short · exam · AHL · Reactivity 1.4.2 · 3 marks
    "r1-4-q022": {
      // EN: <p>Ammonia is made by <span class="chem">N2(g) + 3H2(g) -> 2NH3(g)</span>, ΔH<sup>⦵</sup> = −91.8 <span class="unit">kJ mol-1</span>.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Substance</th><th scope="col" class="num">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope="row"><span class="chem">N2(g)</span></th><td class="num">191.6</td></tr><tr><th scope="row"><span class="chem">H2(g)</span></th><td class="num">130.7</td></tr><tr><th scope="row"><span class="chem">NH3(g)</span></th><td class="num">192.8</td></tr></tbody></table></div><p>(a) Calculate ΔS<sup>⦵</sup>. [1]</p><p>(b) Calculate ΔG<sup>⦵</sup> at 298 K and state whether the reaction is spontaneous at this temperature. [2]</p>
      stem: "",
      hints: [
        // EN: Products minus reactants, with coefficients, for ΔS<sup>⦵</sup>.
        "",
        // EN: Divide ΔS<sup>⦵</sup> by 1000 before using ΔG = ΔH − TΔS.
        "",
      ],
      // EN: <div class="worked__math">Δ<i>S</i><sup>⦵</sup> = 385.6 − 583.7 = −198.1 <span class="unit">J K-1 mol-1</span></div><div class="worked__math">Δ<i>G</i><sup>⦵</sup> = −91.8 − (298 × (−0.1981)) = −32.8 <span class="unit">kJ mol-1</span></div><p>ΔG<sup>⦵</sup> &lt; 0, so the reaction is spontaneous at 298 K. The entropy term works against it, but at this low temperature the enthalpy term wins.</p>
      solution: "",
      // EN: <p>(a) ΔS<sup>⦵</sup> = 2(192.8) − [191.6 + 3(130.7)] = −198.1 J K<sup>−1</sup> mol<sup>−1</sup>.</p><p>(b) ΔG<sup>⦵</sup> = −91.8 − (298 × −0.1981) = −32.8 kJ mol<sup>−1</sup>. ΔG<sup>⦵</sup> is negative, so the reaction is spontaneous at 298 K.</p>
      answer: "",
      markscheme: [
        // EN: M1: ΔS⦵ = −198.1 J K⁻¹ mol⁻¹.
        "",
        // EN: M2: ΔG⦵ = −32.8 kJ mol⁻¹ (ΔS converted to kJ; accept −32 766 J mol⁻¹). Apply ECF from (a).
        "",
        // EN: M3: spontaneous, because ΔG⦵ is negative (the reason must refer to the sign of ΔG).
        "",
      ],
    },

    // ── r1-4-q023 · numeric · challenge · AHL · Reactivity 1.4.2 · 2 marks
    "r1-4-q023": {
      // EN: <p>For <span class="chem">2SO2(g) + O2(g) -> 2SO3(g)</span>, ΔH<sup>⦵</sup> = −197.8 <span class="unit">kJ mol-1</span> and ΔS<sup>⦵</sup> = −188.0 <span class="unit">J K-1 mol-1</span>.</p><p>Calculate ΔG<sup>⦵</sup> at 700 K, in <span class="unit">kJ mol-1</span>. Assume ΔH<sup>⦵</sup> and ΔS<sup>⦵</sup> do not change with temperature.</p>
      stem: "",
      hints: [
        // EN: Use T = 700 K, not 298 K.
        "",
        // EN: ΔG<sup>⦵</sup> = −197.8 − (700 × (−0.1880)).
        "",
      ],
      // EN: <div class="worked__math">Δ<i>G</i><sup>⦵</sup> = −197.8 − (700 × (−0.1880)) = −197.8 + 131.6 = <strong>−66.2 <span class="unit">kJ mol-1</span></strong></div><p>Still negative at 700 K, but much less negative than at 298 K (−141.8 <span class="unit">kJ mol-1</span>). For a reaction with negative ΔS, raising the temperature makes ΔG less negative.</p>
      solution: "",
    },

    // ── r1-4-q024 · mcq · foundation · AHL · Reactivity 1.4.3 · 1 mark
    "r1-4-q024": {
      // EN: <p>Which statement about a reaction that is spontaneous at constant pressure is always correct?</p>
      stem: "",
      options: [
        // EN: Its ΔG is negative.
        "",
        // EN: It happens quickly.
        "",
        // EN: Its ΔH is negative.
        "",
        // EN: Its ΔS is positive.
        "",
      ],
      hints: [
        // EN: Which single quantity decides spontaneity?
        "",
        // EN: Think of an endothermic change that happens by itself.
        "",
      ],
      // EN: <p>At constant pressure a change is spontaneous if ΔG is negative. ΔH and ΔS can each have either sign, and spontaneity says nothing about the rate.</p>
      solution: "",
      misconception: {
        // EN (option B): Spontaneous does not mean fast. A spontaneous reaction with a high activation energy can be extremely slow (Reactivity 2.2).
        "1": "",
        // EN (option C): Some endothermic changes are spontaneous, such as ice melting above 0 °C or ammonium nitrate dissolving.
        "2": "",
        // EN (option D): Some changes with negative ΔS are spontaneous, such as water freezing below 0 °C.
        "3": "",
      },
    },

    // ── r1-4-q025 · mcq · foundation · AHL · Reactivity 1.4.3 · 1 mark
    "r1-4-q025": {
      // EN: <p>A reaction has a positive ΔH and a positive ΔS. When is it spontaneous?</p>
      stem: "",
      options: [
        // EN: Only at high temperatures
        "",
        // EN: Only at low temperatures
        "",
        // EN: At all temperatures
        "",
        // EN: At no temperature
        "",
      ],
      hints: [
        // EN: Write ΔG = ΔH − TΔS. Which term changes with temperature?
        "",
        // EN: With ΔS positive, −TΔS is negative and gets bigger as T rises.
        "",
      ],
      // EN: <p>ΔH is positive (works against), and −TΔS is negative (works for) and grows with T. Above <i>T</i> = ΔH ÷ ΔS, TΔS &gt; ΔH and ΔG is negative. So the reaction is spontaneous only at high temperatures.</p>
      solution: "",
      misconception: {
        // EN (option B): At low T the −TΔS term is small, so ΔG ≈ ΔH, which is positive. The entropy term only wins when T is large.
        "1": "",
        // EN (option C): With ΔH positive, ΔG is positive whenever TΔS is smaller than ΔH, which happens at low temperatures.
        "2": "",
        // EN (option D): ΔS is positive, so −TΔS is negative and grows with T. At a high enough temperature it outweighs ΔH.
        "3": "",
      },
    },

    // ── r1-4-q026 · multi · foundation · AHL · Reactivity 1.4.3 · 1 mark
    "r1-4-q026": {
      // EN: <p>Select <strong>all</strong> the combinations of signs that allow a reaction to be spontaneous at <strong>some</strong> temperature.</p>
      stem: "",
      options: [
        // EN: ΔH negative, ΔS positive
        "",
        // EN: ΔH negative, ΔS negative
        "",
        // EN: ΔH positive, ΔS positive
        "",
        // EN: ΔH positive, ΔS negative
        "",
      ],
      hints: [
        // EN: For each row, find the sign of ΔH and the sign of −TΔS.
        "",
        // EN: If both are positive, ΔG can never be negative.
        "",
      ],
      // EN: <p>(−, +): always spontaneous. (−, −): spontaneous at low T. (+, +): spontaneous at high T. (+, −): ΔH and −TΔS are both positive, so never spontaneous.</p>
      solution: "",
      misconception: {
        // EN (option D): With ΔH positive and ΔS negative, both ΔH and −TΔS are positive, so ΔG is positive at every temperature.
        "3": "",
      },
    },

    // ── r1-4-q027 · numeric · exam · AHL · Reactivity 1.4.3 · 2 marks
    "r1-4-q027": {
      // EN: <p>For <span class="chem">CaCO3(s) -> CaO(s) + CO2(g)</span>, ΔH<sup>⦵</sup> = +178.5 <span class="unit">kJ mol-1</span> and ΔS<sup>⦵</sup> = +159.0 <span class="unit">J K-1 mol-1</span>.</p><p>Determine the temperature, in K, above which the reaction is spontaneous.</p>
      stem: "",
      hints: [
        // EN: At the change-over temperature, ΔG = 0, so T = ΔH ÷ ΔS.
        "",
        // EN: Make the units match: 178 500 J mol<sup>−1</sup> ÷ 159.0 J K<sup>−1</sup> mol<sup>−1</sup>.
        "",
      ],
      // EN: <div class="worked__math">0 = Δ<i>H</i><sup>⦵</sup> − <i>T</i>Δ<i>S</i><sup>⦵</sup>, so <i>T</i> = Δ<i>H</i><sup>⦵</sup> ÷ Δ<i>S</i><sup>⦵</sup></div><div class="worked__math"><i>T</i> = 178 500 ÷ 159.0 = <strong>1123 K</strong> (1.12 × 10<sup>3</sup> K)</div><p>Both ΔH and ΔS are positive, so the reaction is spontaneous above this temperature. Assumption: ΔH and ΔS do not change with temperature.</p>
      solution: "",
    },

    // ── r1-4-q028 · numeric · exam · AHL · Reactivity 1.4.3 · 2 marks
    "r1-4-q028": {
      // EN: <p>For <span class="chem">N2(g) + 3H2(g) -> 2NH3(g)</span>, ΔH<sup>⦵</sup> = −91.8 <span class="unit">kJ mol-1</span> and ΔS<sup>⦵</sup> = −198.1 <span class="unit">J K-1 mol-1</span>.</p><p>Determine the temperature, in K, at which ΔG<sup>⦵</sup> = 0. (Think about whether the reaction is spontaneous above or below it.)</p>
      stem: "",
      hints: [
        // EN: T = ΔH ÷ ΔS with matching units.
        "",
        // EN: T = −91 800 ÷ −198.1. Both signs are negative, so T is positive.
        "",
      ],
      // EN: <div class="worked__math"><i>T</i> = −91 800 J mol<sup>−1</sup> ÷ −198.1 J K<sup>−1</sup> mol<sup>−1</sup> = <strong>463 K</strong></div><p>ΔH and ΔS are both negative, so the reaction is spontaneous <strong>below</strong> 463 K. Above this, the positive −TΔS term outweighs ΔH.</p>
      solution: "",
    },

    // ── r1-4-q029 · short · exam · AHL · Reactivity 1.4.3 · 3 marks
    "r1-4-q029": {
      // EN: <p>For <span class="chem">N2O4(g) -> 2NO2(g)</span>, ΔH<sup>⦵</sup> = +57.2 <span class="unit">kJ mol-1</span> and ΔS<sup>⦵</sup> = +175.9 <span class="unit">J K-1 mol-1</span>.</p><p>(a) Determine the temperature at which the reaction becomes spontaneous, and state whether it is spontaneous above or below this temperature. [2]</p><p>(b) State one assumption you made. [1]</p>
      stem: "",
      hints: [
        // EN: Set ΔG = 0 and rearrange.
        "",
        // EN: Convert 57.2 kJ to J, or 175.9 J to kJ.
        "",
      ],
      // EN: <div class="worked__math"><i>T</i> = 57 200 ÷ 175.9 = 325 K</div><p>With ΔH and ΔS both positive, −TΔS becomes more negative as T rises, so the reaction is spontaneous above 325 K. The calculation assumes that ΔH and ΔS stay constant over the temperature range.</p>
      solution: "",
      // EN: <p>(a) T = 57 200 ÷ 175.9 = 325 K. Both ΔH and ΔS are positive, so the reaction is spontaneous above 325 K.</p><p>(b) ΔH and ΔS do not change with temperature.</p>
      answer: "",
      markscheme: [
        // EN: M1: T = ΔH ÷ ΔS with matching units = 325 K (accept 325.2 K; 52 °C).
        "",
        // EN: M2: spontaneous above this temperature (because ΔH and ΔS are both positive / TΔS > ΔH at higher T).
        "",
        // EN: M3: ΔH and ΔS are independent of temperature (OWTTE).
        "",
      ],
    },

    // ── r1-4-q030 · mcq · exam · AHL · Reactivity 1.4.3 · 1 mark
    "r1-4-q030": {
      // EN: <p>Solid ammonium nitrate dissolves in water at room temperature, and the temperature of the solution falls. Which statement explains why it dissolves?</p>
      stem: "",
      options: [
        // EN: ΔH is negative, so the change is spontaneous.
        "",
        // EN: The entropy of the system decreases, so ΔG is negative.
        "",
        // EN: ΔS is positive, and TΔS is larger than ΔH, so ΔG is negative.
        "",
        // EN: Endothermic changes are always spontaneous at room temperature.
        "",
      ],
      hints: [
        // EN: The solution cools: what is the sign of ΔH?
        "",
        // EN: For an endothermic change to be spontaneous, which term must be large?
        "",
      ],
      // EN: <p>Cooling shows ΔH is positive. Dissolving disperses the ions, so ΔS is positive. At 298 K, TΔS &gt; ΔH, so ΔG = ΔH − TΔS is negative and the change is spontaneous.</p>
      solution: "",
      misconception: {
        // EN (option A): The solution gets colder, so the change is endothermic: ΔH is positive.
        "0": "",
        // EN (option B): Dissolving spreads the ions through the water, so the entropy of the system increases. A decrease would make ΔG more positive.
        "1": "",
        // EN (option D): Many endothermic changes are not spontaneous at room temperature (for example decomposing limestone). It depends on ΔS and T.
        "3": "",
      },
    },

    // ── r1-4-q031 · order · exam · AHL · Reactivity 1.4.3 · 2 marks
    "r1-4-q031": {
      // EN: <p>Put these steps in order to determine the minimum temperature needed for a thermal decomposition to be spontaneous, starting from tables of ΔH<sub>f</sub><sup>⦵</sup> and S<sup>⦵</sup>.</p>
      stem: "",
      options: [
        // EN: Calculate ΔH<sup>⦵</sup> from the enthalpies of formation (products − reactants).
        "",
        // EN: Calculate ΔS<sup>⦵</sup> from the standard entropies (products − reactants).
        "",
        // EN: Convert ΔS<sup>⦵</sup> from J K<sup>−1</sup> mol<sup>−1</sup> to kJ K<sup>−1</sup> mol<sup>−1</sup>.
        "",
        // EN: Set ΔG<sup>⦵</sup> = 0 and calculate T = ΔH<sup>⦵</sup> ÷ ΔS<sup>⦵</sup>.
        "",
        // EN: State that the reaction is spontaneous above this temperature, because ΔH and ΔS are both positive.
        "",
      ],
      hints: [
        // EN: You need both ΔH and ΔS before you can use them together.
        "",
        // EN: The units must match before you divide. The conclusion comes last.
        "",
      ],
      // EN: <p>Find ΔH<sup>⦵</sup>, find ΔS<sup>⦵</sup>, make the units match, set ΔG = 0 to find T, then use the signs to say “above”. (Finding ΔH and ΔS can be done in either order, but both come before the conversion.)</p>
      solution: "",
    },

    // ── r1-4-q032 · mcq · challenge · AHL · Reactivity 1.4.3 · 1 mark
    "r1-4-q032": {
      // EN: <p>A graph of ΔG<sup>⦵</sup> (in <span class="unit">kJ mol-1</span>) against T (in K) for a reaction is a straight line. It meets the ΔG<sup>⦵</sup> axis at +120 <span class="unit">kJ mol-1</span> when T = 0 K, and crosses ΔG<sup>⦵</sup> = 0 at T = 800 K.</p><p>What is ΔS<sup>⦵</sup> for the reaction?</p>
      stem: "",
      options: [
        // EN: −150 <span class="unit">J K-1 mol-1</span>
        "",
        // EN: +0.150 <span class="unit">J K-1 mol-1</span>
        "",
        // EN: +150 <span class="unit">J K-1 mol-1</span>
        "",
        // EN: +6.67 <span class="unit">J K-1 mol-1</span>
        "",
      ],
      hints: [
        // EN: At T = 0, ΔG = ΔH, so ΔH = +120 kJ mol<sup>−1</sup>.
        "",
        // EN: At the crossing, ΔH = TΔS, so ΔS = ΔH ÷ T.
        "",
      ],
      // EN: <div class="worked__math">Δ<i>H</i><sup>⦵</sup> = +120 <span class="unit">kJ mol-1</span> (intercept)</div><div class="worked__math">Δ<i>S</i><sup>⦵</sup> = Δ<i>H</i><sup>⦵</sup> ÷ <i>T</i> = 120 ÷ 800 = 0.150 <span class="unit">kJ K-1 mol-1</span> = <strong>+150 <span class="unit">J K-1 mol-1</span></strong></div><p>Check with the gradient: the line falls by 120 kJ over 800 K, gradient −0.150 = −ΔS.</p>
      solution: "",
      misconception: {
        // EN (option A): The gradient of the line is −ΔS. The line goes down (gradient −0.150 kJ K<sup>−1</sup> mol<sup>−1</sup>), so ΔS is positive.
        "0": "",
        // EN (option B): The number is right in kJ K<sup>−1</sup> mol<sup>−1</sup>, but the unit given is J. Multiply by 1000.
        "1": "",
        // EN (option D): You divided T by ΔH. At ΔG = 0, ΔS = ΔH ÷ T.
        "3": "",
      },
    },

    // ── r1-4-q033 · short · challenge · AHL · Reactivity 1.4.3 · 3 marks
    "r1-4-q033": {
      // EN: <p>For the combustion of methane, ΔG<sup>⦵</sup> = −818 <span class="unit">kJ mol-1</span> at 298 K. Yet a mixture of methane and air can be kept at room temperature for years without reacting.</p><p>Explain these observations.</p>
      stem: "",
      hints: [
        // EN: What does the sign of ΔG tell you, and what does it not tell you?
        "",
        // EN: Which quantity from Reactivity 2.2 controls the rate?
        "",
      ],
      // EN: <p>ΔG<sup>⦵</sup> decides whether a reaction can happen by itself; activation energy decides how fast it happens. Methane combustion is spontaneous but has a high activation energy, so it is extremely slow at room temperature until a spark starts it.</p>
      solution: "",
      // EN: <p>The large negative ΔG<sup>⦵</sup> shows the reaction is spontaneous: the products are strongly favoured. But ΔG says nothing about rate. The reaction has a high activation energy, so at room temperature very few collisions have enough energy to react and the rate is extremely slow. A spark or flame supplies the energy to overcome the activation energy, then the heat released keeps it going.</p>
      answer: "",
      markscheme: [
        // EN: Negative ΔG⦵ means the reaction is (thermodynamically) spontaneous / products favoured.
        "",
        // EN: Spontaneity / ΔG does not determine the rate of reaction.
        "",
        // EN: High activation energy, so (almost) no collisions have E ≥ Ea at room temperature and the rate is negligible (until a spark supplies energy).
        "",
      ],
    },

    // ── r1-4-q034 · numeric · challenge · AHL · Reactivity 1.4.3 · 2 marks
    "r1-4-q034": {
      // EN: <p>The reaction <span class="chem">C(s) + H2O(g) -> CO(g) + H2(g)</span> has ΔH<sup>⦵</sup> = +131.3 <span class="unit">kJ mol-1</span>. It becomes spontaneous above 981 K.</p><p>Calculate ΔS<sup>⦵</sup> for the reaction, in <span class="unit">J K-1 mol-1</span>.</p>
      stem: "",
      hints: [
        // EN: At 981 K, ΔG = 0, so ΔH = TΔS.
        "",
        // EN: ΔS = 131 300 J mol<sup>−1</sup> ÷ 981 K.
        "",
      ],
      // EN: <div class="worked__math">At 981 K: 0 = Δ<i>H</i><sup>⦵</sup> − <i>T</i>Δ<i>S</i><sup>⦵</sup></div><div class="worked__math">Δ<i>S</i><sup>⦵</sup> = 131 300 ÷ 981 = <strong>+134 <span class="unit">J K-1 mol-1</span></strong></div><p>Positive, as it must be for a reaction that becomes spontaneous at <em>high</em> temperature with a positive ΔH. It also fits the moles of gas: 1 → 2.</p>
      solution: "",
    },

    // ── r1-4-q035 · mcq · foundation · AHL · Reactivity 1.4.4 · 1 mark
    "r1-4-q035": {
      // EN: <p>Which statement is correct for a reaction mixture <strong>at equilibrium</strong>?</p>
      stem: "",
      options: [
        // EN: ΔG<sup>⦵</sup> = 0
        "",
        // EN: ΔG = 0
        "",
        // EN: K = 0
        "",
        // EN: Q = 0
        "",
      ],
      hints: [
        // EN: As a reaction approaches equilibrium, ΔG becomes less negative.
        "",
        // EN: What value does ΔG reach when there is no further net change?
        "",
      ],
      // EN: <p>As a reaction approaches equilibrium, ΔG becomes less negative and finally reaches zero. At equilibrium ΔG = 0 and Q = K. ΔG<sup>⦵</sup> is a constant for the reaction.</p>
      solution: "",
      misconception: {
        // EN (option A): ΔG<sup>⦵</sup> is a fixed value for the reaction at a given temperature. It is zero only if K = 1. It is ΔG for the actual mixture that becomes zero.
        "0": "",
        // EN (option C): K is never zero. At equilibrium Q equals K, which can be large or small.
        "2": "",
        // EN (option D): Q = 0 would mean no products at all. At equilibrium, Q = K.
        "3": "",
      },
    },

    // ── r1-4-q036 · mcq · foundation · AHL · Reactivity 1.4.4 · 1 mark
    "r1-4-q036": {
      // EN: <p>A reaction has a negative ΔG<sup>⦵</sup> at 298 K. What can be deduced about its equilibrium constant, K, at 298 K?</p>
      stem: "",
      options: [
        // EN: K &lt; 1
        "",
        // EN: K = 1
        "",
        // EN: K &gt; 1
        "",
        // EN: K is negative
        "",
      ],
      hints: [
        // EN: Use ΔG<sup>⦵</sup> = −RT ln K.
        "",
        // EN: If ΔG<sup>⦵</sup> is negative, what is the sign of ln K?
        "",
      ],
      // EN: <p>ΔG<sup>⦵</sup> = −RT ln K. If ΔG<sup>⦵</sup> &lt; 0, then ln K &gt; 0, so K &gt; 1: products are favoured at equilibrium.</p>
      solution: "",
      misconception: {
        // EN (option A): K &lt; 1 goes with a positive ΔG<sup>⦵</sup>. With ΔG<sup>⦵</sup> = −RT ln K, a negative ΔG<sup>⦵</sup> needs a positive ln K.
        "0": "",
        // EN (option B): K = 1 means ln K = 0, so ΔG<sup>⦵</sup> = 0.
        "1": "",
        // EN (option D): K is a ratio of concentrations and is always positive. It is ln K that can be negative.
        "3": "",
      },
    },

    // ── r1-4-q037 · numeric · exam · AHL · Reactivity 1.4.4 · 2 marks
    "r1-4-q037": {
      // EN: <p>A reaction has ΔG<sup>⦵</sup> = −33.0 <span class="unit">kJ mol-1</span> at 298 K. Calculate the equilibrium constant, K, at 298 K.</p>
      stem: "",
      hints: [
        // EN: Convert ΔG<sup>⦵</sup> to J mol<sup>−1</sup>: −33 000.
        "",
        // EN: ln K = −ΔG<sup>⦵</sup> ÷ RT = 33 000 ÷ (8.31 × 298). Then K = e<sup>ln K</sup>.
        "",
      ],
      // EN: <div class="worked__math">ln <i>K</i> = −Δ<i>G</i><sup>⦵</sup> ÷ <i>RT</i> = 33 000 ÷ (8.31 × 298) = 13.33</div><div class="worked__math"><i>K</i> = e<sup>13.33</sup> = <strong>6.1 × 10<sup>5</sup></strong></div><p>A small error in ln K changes K a lot, because K is exponential. Keep all digits until the end.</p>
      solution: "",
    },

    // ── r1-4-q038 · numeric · exam · AHL · Reactivity 1.4.4 · 2 marks
    "r1-4-q038": {
      // EN: <p>At 700 K the equilibrium constant for a reaction is K = 4.0 × 10<sup>−3</sup>. Calculate ΔG<sup>⦵</sup> at 700 K, in <span class="unit">kJ mol-1</span>.</p>
      stem: "",
      hints: [
        // EN: ΔG<sup>⦵</sup> = −RT ln K, with T = 700 K.
        "",
        // EN: ln(4.0 × 10<sup>−3</sup>) is negative, so ΔG<sup>⦵</sup> will be positive.
        "",
      ],
      // EN: <div class="worked__math">Δ<i>G</i><sup>⦵</sup> = −8.31 × 700 × ln(4.0 × 10<sup>−3</sup>) = −8.31 × 700 × (−5.521)</div><div class="worked__math">Δ<i>G</i><sup>⦵</sup> = +32 118 J mol<sup>−1</sup> = <strong>+32.1 <span class="unit">kJ mol-1</span></strong></div><p>Positive, as expected for K &lt; 1: reactants are favoured.</p>
      solution: "",
    },

    // ── r1-4-q039 · mcq · exam · AHL · Reactivity 1.4.4 · 1 mark
    "r1-4-q039": {
      // EN: <p>For <span class="chem">N2O4(g) <=> 2NO2(g)</span>, ΔG<sup>⦵</sup> = +4.78 <span class="unit">kJ mol-1</span> at 298 K. What is K at 298 K?</p>
      stem: "",
      options: [
        // EN: 0.145
        "",
        // EN: 6.89
        "",
        // EN: 0.998
        "",
        // EN: 0.0117
        "",
      ],
      hints: [
        // EN: ln K = −4780 ÷ (8.31 × 298).
        "",
        // EN: Undo ln with e<sup>x</sup>.
        "",
      ],
      // EN: <div class="worked__math">ln <i>K</i> = −4780 ÷ (8.31 × 298) = −1.930</div><div class="worked__math"><i>K</i> = e<sup>−1.930</sup> = <strong>0.145</strong></div><p>K is a little below 1, so at equilibrium both gases are present, with N<sub>2</sub>O<sub>4</sub> favoured under standard conditions.</p>
      solution: "",
      misconception: {
        // EN (option B): You lost the minus sign in ln K = −ΔG<sup>⦵</sup> ÷ RT. A positive ΔG<sup>⦵</sup> must give K &lt; 1.
        "1": "",
        // EN (option C): You used ΔG<sup>⦵</sup> in kJ with R in J. That makes ln K tiny, so K is almost 1 for every reaction. Use 4780 J mol<sup>−1</sup>.
        "2": "",
        // EN (option D): You used 10<sup>x</sup> instead of e<sup>x</sup>. The equation uses the natural logarithm, ln.
        "3": "",
      },
    },

    // ── r1-4-q040 · numeric · exam · AHL · Reactivity 1.4.4 · 2 marks
    "r1-4-q040": {
      // EN: <p>For <span class="chem">N2O4(g) <=> 2NO2(g)</span> at 298 K, ΔG<sup>⦵</sup> = +4.78 <span class="unit">kJ mol-1</span>. A mixture of the two gases has a reaction quotient Q = 0.010.</p><p>Calculate ΔG for this mixture, in <span class="unit">kJ mol-1</span>. Use the sign of your answer to decide the direction of net reaction.</p>
      stem: "",
      hints: [
        // EN: ΔG = ΔG<sup>⦵</sup> + RT ln Q. Work in J mol<sup>−1</sup>.
        "",
        // EN: RT ln Q = 8.31 × 298 × ln 0.010 = −11 404 J mol<sup>−1</sup>.
        "",
      ],
      // EN: <div class="worked__math">Δ<i>G</i> = 4780 + 8.31 × 298 × ln 0.010 = 4780 − 11 404 = −6624 J mol<sup>−1</sup></div><div class="worked__math">Δ<i>G</i> = <strong>−6.6 <span class="unit">kJ mol-1</span></strong></div><p>ΔG is negative, so there is a net forward reaction: N<sub>2</sub>O<sub>4</sub> forms NO<sub>2</sub> until Q rises to K (0.145) and ΔG reaches zero.</p>
      solution: "",
    },

    // ── r1-4-q041 · short · challenge · AHL · Reactivity 1.4.4 · 3 marks
    "r1-4-q041": {
      // EN: <p>A reaction has ΔG<sup>⦵</sup> = +15.0 <span class="unit">kJ mol-1</span> at 298 K.</p><p>(a) Calculate K at 298 K. [2]</p><p>(b) Describe the composition of the equilibrium mixture. [1]</p>
      stem: "",
      hints: [
        // EN: Convert ΔG<sup>⦵</sup> to J before dividing by RT.
        "",
        // EN: K &lt; 1: which side of the equation is favoured?
        "",
      ],
      // EN: <div class="worked__math">ln <i>K</i> = −15 000 ÷ (8.31 × 298) = −6.057</div><div class="worked__math"><i>K</i> = e<sup>−6.057</sup> = <strong>2.3 × 10<sup>−3</sup></strong></div><p>A positive ΔG<sup>⦵</sup> gives K &lt; 1. The equilibrium mixture is mainly reactants. This answers the linking question with Reactivity 2.3: a positive ΔG<sup>⦵</sup> does not mean “no reaction”, only that little product is present at equilibrium.</p>
      solution: "",
      // EN: <p>(a) ln K = −15 000 ÷ (8.31 × 298) = −6.057, so K = e<sup>−6.057</sup> = 2.3 × 10<sup>−3</sup>.</p><p>(b) K is much less than 1, so the equilibrium mixture contains mostly reactants, with a small amount of products (not zero).</p>
      answer: "",
      markscheme: [
        // EN: M1: ln K = −15 000 ÷ (8.31 × 298) = −6.06 (ΔG⦵ in J).
        "",
        // EN: M2: K = 2.3 × 10⁻³ (accept 2.34 × 10⁻³).
        "",
        // EN: M3: mostly reactants / position of equilibrium lies to the left, but some products present.
        "",
      ],
    },

    // ── r1-4-q042 · mcq · challenge · AHL · Reactivity 1.4.4 · 1 mark
    "r1-4-q042": {
      // EN: <p>The equation for a reaction is doubled: every coefficient is multiplied by 2. How do ΔG<sup>⦵</sup> and K change for the doubled equation?</p>
      stem: "",
      options: [
        // EN: ΔG<sup>⦵</sup> doubles and K doubles.
        "",
        // EN: ΔG<sup>⦵</sup> stays the same and K is squared.
        "",
        // EN: ΔG<sup>⦵</sup> doubles and K is squared.
        "",
        // EN: Both stay the same, because the chemistry has not changed.
        "",
      ],
      hints: [
        // EN: ΔG<sup>⦵</sup> behaves like ΔH when you multiply an equation.
        "",
        // EN: If ΔG<sup>⦵</sup> doubles, what happens to ln K? What is 2 ln K?
        "",
      ],
      // EN: <p>ΔG<sup>⦵</sup> doubles, like ΔH. Then ln K doubles: 2 ln K = ln K<sup>2</sup>. So the new K is the square of the old K. This also follows from the K expression, where every power doubles.</p>
      solution: "",
      misconception: {
        // EN (option A): ΔG<sup>⦵</sup> = −RT ln K. Doubling ΔG<sup>⦵</sup> doubles ln K, and 2 ln K = ln(K<sup>2</sup>), so K is squared, not doubled.
        "0": "",
        // EN (option B): ΔG<sup>⦵</sup> is per mole of the equation as written, like ΔH. Twice as many moles react, so it doubles.
        "1": "",
        // EN (option D): The values are tied to the equation as written. Doubling the amounts doubles ΔG<sup>⦵</sup> and changes the K expression (every power doubles).
        "3": "",
      },
    },

    // ── r1-4-q043 · numeric · challenge · AHL · Reactivity 1.4.4 · 3 marks
    "r1-4-q043": {
      // EN: <p>For <span class="chem">2SO2(g) + O2(g) <=> 2SO3(g)</span>, ΔH<sup>⦵</sup> = −197.8 <span class="unit">kJ mol-1</span> and ΔS<sup>⦵</sup> = −188.0 <span class="unit">J K-1 mol-1</span>.</p><p>Calculate K at 800 K. Assume ΔH<sup>⦵</sup> and ΔS<sup>⦵</sup> do not change with temperature.</p>
      stem: "",
      hints: [
        // EN: First find ΔG<sup>⦵</sup> at 800 K with ΔG = ΔH − TΔS.
        "",
        // EN: ΔG<sup>⦵</sup> = −47.4 kJ mol<sup>−1</sup>. Then ln K = 47 400 ÷ (8.31 × 800).
        "",
      ],
      // EN: <div class="worked__math">Δ<i>G</i><sup>⦵</sup> = −197.8 − (800 × (−0.1880)) = −197.8 + 150.4 = −47.4 <span class="unit">kJ mol-1</span></div><div class="worked__math">ln <i>K</i> = 47 400 ÷ (8.31 × 800) = 7.130</div><div class="worked__math"><i>K</i> = e<sup>7.130</sup> = <strong>1.2 × 10<sup>3</sup></strong></div><p>At 298 K the same reaction has ΔG<sup>⦵</sup> = −141.8 kJ mol<sup>−1</sup> and an enormous K. Raising the temperature makes ΔG<sup>⦵</sup> less negative and K smaller, as expected for an exothermic reaction (Reactivity 2.3).</p>
      solution: "",
    },

  }
});
