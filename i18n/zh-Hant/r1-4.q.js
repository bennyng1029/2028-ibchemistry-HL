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
      stem: "<p>在相同條件下比較 1 mol 某物質的三種物態。以下哪項關於熵的敘述正確？</p>",
      options: [
        // EN: <i>S</i>(gas) &gt; <i>S</i>(liquid) &gt; <i>S</i>(solid)
        "<i>S</i>(gas) &gt; <i>S</i>(liquid) &gt; <i>S</i>(solid)",
        // EN: <i>S</i>(solid) &gt; <i>S</i>(liquid) &gt; <i>S</i>(gas)
        "<i>S</i>(solid) &gt; <i>S</i>(liquid) &gt; <i>S</i>(gas)",
        // EN: <i>S</i>(liquid) &gt; <i>S</i>(gas) &gt; <i>S</i>(solid)
        "<i>S</i>(liquid) &gt; <i>S</i>(gas) &gt; <i>S</i>(solid)",
        // EN: The entropy is the same in every state, because the amount of substance is the same.
        "熵在每種物態下都相同，因為物質的量相同。",
      ],
      hints: [
        // EN: Entropy measures how spread out matter and energy are.
        "熵量度物質和能量分散的程度。",
        // EN: In which state can the particles move most freely and spread furthest?
        "哪種物態的粒子最能自由移動、散得最開？",
      ],
      // EN: <p>Gas particles move freely through the whole container, so a gas has the most ways to distribute its matter and energy. A liquid is next, and a solid, with particles in fixed positions, has the lowest entropy: <i>S</i>(gas) &gt; <i>S</i>(liquid) &gt; <i>S</i>(solid).</p>
      solution: "<p>氣體粒子在整個容器內自由移動，所以氣體分配物質和能量的方式最多。液體次之，固體的粒子在固定位置，熵最低：<i>S</i>(氣體) &gt; <i>S</i>(液體) &gt; <i>S</i>(固體)。</p>",
      misconception: {
        // EN (option B): This is the reverse. Particles in a solid are fixed in place, so matter and energy are least dispersed. Gas particles spread through the whole container.
        "1": "這剛好相反。固體的粒子固定在原位，物質和能量最不分散。氣體粒子則散佈在整個容器內。",
        // EN (option C): A liquid is more dispersed than a solid, but gas particles move freely and far apart, so a gas has the highest entropy.
        "2": "液體比固體分散，但氣體粒子運動自由、相距很遠，所以氣體的熵最高。",
        // EN (option D): Entropy depends on how dispersed the particles and their energy are, not only on how many particles there are.
        "3": "熵取決於粒子及其能量有多分散，而不單是粒子有多少。",
      },
    },

    // ── r1-4-q002 · mcq · foundation · AHL · Reactivity 1.4.1 · 1 mark
    "r1-4-q002": {
      // EN: <p>Which change has a <strong>negative</strong> entropy change, ΔS?</p>
      stem: "<p>哪個變化的熵變 ΔS 為<strong>負</strong>？</p>",
      options: [
        // EN: <span class="chem">2NO2(g) -> N2O4(g)</span>
        "<span class=\"chem\">2NO2(g) -> N2O4(g)</span>",
        // EN: <span class="chem">NH4Cl(s) -> NH4+(aq) + Cl-(aq)</span>
        "<span class=\"chem\">NH4Cl(s) -> NH4+(aq) + Cl-(aq)</span>",
        // EN: <span class="chem">C2H5OH(l) -> C2H5OH(g)</span>
        "<span class=\"chem\">C2H5OH(l) -> C2H5OH(g)</span>",
        // EN: <span class="chem">CaCO3(s) -> CaO(s) + CO2(g)</span>
        "<span class=\"chem\">CaCO3(s) -> CaO(s) + CO2(g)</span>",
      ],
      hints: [
        // EN: Count the moles of gas on each side of each equation.
        "數一數每條方程式兩邊氣體的摩爾數。",
        // EN: Look for the change where the moles of gas go down.
        "找出氣體的摩爾數減少的變化。",
      ],
      // EN: <p>In <span class="chem">2NO2(g) -> N2O4(g)</span>, 2 mol of gas become 1 mol of gas. Fewer gas particles means less dispersal of matter and energy, so ΔS is negative. The other three changes all increase the dispersal of matter.</p>
      solution: "<p><span class=\"chem\">2NO2(g) -> N2O4(g)</span> 中，2 mol 氣體變成 1 mol 氣體。氣體粒子減少，物質和能量的分散程度下降，所以 ΔS 為負。其餘三個變化都令物質更分散。</p>",
      misconception: {
        // EN (option B): Dissolving spreads ions from a fixed lattice through the solution, so entropy usually increases.
        "1": "溶解令離子由固定的晶格散佈到溶液中，所以熵通常增加。",
        // EN (option C): Evaporation turns a liquid into a gas, which is a large increase in entropy.
        "2": "蒸發是液體變成氣體，熵大幅增加。",
        // EN (option D): A gas is produced from a solid (0 → 1 mol of gas), so entropy increases.
        "3": "由固體生成氣體（氣體由 0 增至 1 mol），所以熵增加。",
      },
    },

    // ── r1-4-q003 · multi · foundation · AHL · Reactivity 1.4.1 · 1 mark
    "r1-4-q003": {
      // EN: <p>Select <strong>all</strong> the changes in which the entropy of the system increases.</p>
      stem: "<p>選出系統的熵增加的<strong>所有</strong>變化。</p>",
      options: [
        // EN: Ice melting at 0 °C
        "冰在 0 °C 熔化",
        // EN: <span class="chem">2H2(g) + O2(g) -> 2H2O(l)</span>
        "<span class=\"chem\">2H2(g) + O2(g) -> 2H2O(l)</span>",
        // EN: Sugar dissolving in water
        "糖溶於水",
        // EN: <span class="chem">N2O4(g) -> 2NO2(g)</span>
        "<span class=\"chem\">N2O4(g) -> 2NO2(g)</span>",
        // EN: Steam condensing on a cold window
        "蒸氣在冷窗上凝結",
      ],
      hints: [
        // EN: Solid → liquid → gas increases entropy. Dissolving usually does too.
        "固體 → 液體 → 氣體，熵增加。溶解通常也令熵增加。",
        // EN: For reactions, compare the moles of gas on each side.
        "對於反應，比較兩邊氣體的摩爾數。",
      ],
      // EN: <p>Melting (solid → liquid), dissolving (particles spread through the solution) and <span class="chem">N2O4(g) -> 2NO2(g)</span> (1 → 2 mol of gas) all increase entropy. Forming liquid water from 3 mol of gas, and condensing steam, both decrease it.</p>
      solution: "<p>熔化（固體 → 液體）、溶解（粒子散佈到溶液中）和 <span class=\"chem\">N2O4(g) -> 2NO2(g)</span>（氣體由 1 mol 增至 2 mol）都令熵增加。由 3 mol 氣體生成液態水，以及蒸氣凝結，都令熵減少。</p>",
      misconception: {
        // EN (option B): 3 mol of gas become a liquid, so the entropy of the system falls sharply.
        "1": "3 mol 氣體變成液體，所以系統的熵大幅下降。",
        // EN (option E): Condensing turns a gas into a liquid, which decreases entropy.
        "4": "凝結是氣體變成液體，熵減少。",
      },
    },

    // ── r1-4-q004 · short · foundation · AHL · Reactivity 1.4.1 · 2 marks
    "r1-4-q004": {
      // EN: <p>State what is meant by <strong>entropy</strong>, and explain why one mole of water vapour has a higher entropy than one mole of liquid water at the same temperature.</p>
      stem: "<p>寫出<strong>熵</strong> (entropy) 的意思，並解釋 (explain) 為何在相同溫度下，1 mol 水蒸氣的熵比 1 mol 液態水高。</p>",
      hints: [
        // EN: Use the guide’s key word: dispersal.
        "用本指南的關鍵詞：分散。",
        // EN: Compare how far apart and how free the particles are in a gas and in a liquid.
        "比較氣體和液體中粒子相距多遠、運動多自由。",
      ],
      // EN: <p>Entropy measures how dispersed matter and energy are. Gas molecules move freely through the whole volume, so their matter and energy are far more spread out than in a liquid. Higher dispersal means higher entropy.</p>
      solution: "<p>熵量度物質和能量有多分散。氣體分子在整個體積內自由運動，所以物質和能量比液體分散得多。分散程度越高，熵越高。</p>",
      // EN: <p>Entropy is a measure of the dispersal (or distribution) of matter and/or energy in a system. In water vapour the molecules move freely and are far apart, so there are many more ways to distribute the molecules and their energy than in the liquid, where they stay close together.</p>
      answer: "<p>熵是系統中物質和／或能量分散（或分佈）程度的量度。水蒸氣中的分子運動自由、相距很遠，所以分配分子及其能量的方式，比分子靠得很近的液體多得多。</p>",
      markscheme: [
        // EN: Entropy: a measure of the dispersal / distribution of matter and/or energy (in a system). (“Disorder” alone is not enough.)
        "熵：（系統中）物質和／或能量分散／分佈程度的量度。（只寫「混亂」並不足夠。）",
        // EN: Gas particles are further apart / move more freely, so matter and energy are more dispersed (more ways to distribute them) than in the liquid.
        "氣體粒子相距較遠／運動較自由，所以物質和能量比液體更分散（分配的方式更多）。",
      ],
    },

    // ── r1-4-q005 · mcq · exam · AHL · Reactivity 1.4.1 · 1 mark
    "r1-4-q005": {
      // EN: <p>Which reaction has the largest <strong>increase</strong> in entropy?</p>
      stem: "<p>哪個反應的熵<strong>增幅</strong>最大？</p>",
      options: [
        // EN: <span class="chem">NH4Cl(s) -> NH3(g) + HCl(g)</span>
        "<span class=\"chem\">NH4Cl(s) -> NH3(g) + HCl(g)</span>",
        // EN: <span class="chem">2H2O2(l) -> 2H2O(l) + O2(g)</span>
        "<span class=\"chem\">2H2O2(l) -> 2H2O(l) + O2(g)</span>",
        // EN: <span class="chem">H2(g) + Cl2(g) -> 2HCl(g)</span>
        "<span class=\"chem\">H2(g) + Cl2(g) -> 2HCl(g)</span>",
        // EN: <span class="chem">C(s) + O2(g) -> CO2(g)</span>
        "<span class=\"chem\">C(s) + O2(g) -> CO2(g)</span>",
      ],
      hints: [
        // EN: Find the change in the number of moles of gas for each reaction.
        "求出每個反應中氣體摩爾數的變化。",
        // EN: The largest increase in moles of gas gives the largest increase in entropy.
        "氣體摩爾數增加最多的，熵增幅最大。",
      ],
      // EN: <p>Moles of gas: A 0 → 1; B 0 → 2; C 2 → 2; D 1 → 1. Reaction B makes 2 mol of gas from a solid, so it has the largest increase in entropy.</p>
      solution: "<p>氣體的摩爾數：A 0 → 1；B 0 → 2；C 2 → 2；D 1 → 1。反應 B 由固體生成 2 mol 氣體，所以熵增幅最大。</p>",
      misconception: {
        // EN (option B): This does increase entropy, but only 1 mol of gas forms. Another reaction makes more gas from a solid.
        "1": "這確實令熵增加，但只生成 1 mol 氣體。另一個反應由固體生成更多氣體。",
        // EN (option C): There are 2 mol of gas on each side, so the entropy change is small.
        "2": "兩邊各有 2 mol 氣體，所以熵變很小。",
        // EN (option D): 1 mol of gas becomes 1 mol of gas. The entropy change is close to zero.
        "3": "1 mol 氣體變成 1 mol 氣體，熵變接近零。",
      },
    },

    // ── r1-4-q006 · order · exam · AHL · Reactivity 1.4.1 · 2 marks
    "r1-4-q006": {
      // EN: <p>Put these reactions in order of their entropy change, ΔS, from the <strong>most negative</strong> to the <strong>most positive</strong>. Use the moles of gas; no data are needed.</p>
      stem: "<p>把這些反應按熵變 ΔS 由<strong>最負</strong>到<strong>最正</strong>排列。使用氣體的摩爾數，不需要數據。</p>",
      options: [
        // EN: <span class="chem">N2(g) + 3H2(g) -> 2NH3(g)</span>
        "<span class=\"chem\">N2(g) + 3H2(g) -> 2NH3(g)</span>",
        // EN: <span class="chem">2SO2(g) + O2(g) -> 2SO3(g)</span>
        "<span class=\"chem\">2SO2(g) + O2(g) -> 2SO3(g)</span>",
        // EN: <span class="chem">C(s) + O2(g) -> CO2(g)</span>
        "<span class=\"chem\">C(s) + O2(g) -> CO2(g)</span>",
        // EN: <span class="chem">CaCO3(s) -> CaO(s) + CO2(g)</span>
        "<span class=\"chem\">CaCO3(s) -> CaO(s) + CO2(g)</span>",
        // EN: <span class="chem">NH4Cl(s) -> NH3(g) + HCl(g)</span>
        "<span class=\"chem\">NH4Cl(s) -> NH3(g) + HCl(g)</span>",
      ],
      hints: [
        // EN: Write the change in moles of gas, Δn(gas), for each reaction.
        "寫出每個反應中氣體摩爾數的變化 Δn(氣體)。",
        // EN: The values are −2, −1, 0, +1 and +2.
        "數值是 −2、−1、0、+1 和 +2。",
      ],
      // EN: <p>Δn(gas): <span class="chem">N2 + 3H2</span> −2; <span class="chem">2SO2 + O2</span> −1; <span class="chem">C + O2</span> 0; <span class="chem">CaCO3</span> +1; <span class="chem">NH4Cl</span> +2. The change in moles of gas sets the order of ΔS, from most negative to most positive.</p>
      solution: "<p>Δn(氣體)：<span class=\"chem\">N2 + 3H2</span> −2；<span class=\"chem\">2SO2 + O2</span> −1；<span class=\"chem\">C + O2</span> 0；<span class=\"chem\">CaCO3</span> +1；<span class=\"chem\">NH4Cl</span> +2。氣體摩爾數的變化，決定 ΔS 由最負到最正的次序。</p>",
    },

    // ── r1-4-q007 · short · exam · AHL · Reactivity 1.4.1 · 2 marks
    "r1-4-q007": {
      // EN: <p>Magnesium burns in oxygen: <span class="chem">2Mg(s) + O2(g) -> 2MgO(s)</span>.</p><p>Predict the sign of the entropy change of the system, and explain your answer.</p>
      stem: "<p>鎂在氧氣中燃燒：<span class=\"chem\">2Mg(s) + O2(g) -> 2MgO(s)</span>。</p><p>預測 (predict) 系統熵變的正負號，並解釋你的答案。</p>",
      hints: [
        // EN: Look at the state symbols.
        "看看狀態符號。",
        // EN: What happens to the number of moles of gas?
        "氣體的摩爾數有甚麼變化？",
      ],
      // EN: <p>The only gas, <span class="chem">O2</span>, is used up and a solid forms. Moles of gas fall from 1 to 0, so the system becomes less dispersed: ΔS is negative. (Given data: ΔS<sup>⦵</sup> = −216.8 <span class="unit">J K-1 mol-1</span>.)</p>
      solution: "<p>唯一的氣體 <span class=\"chem\">O2</span> 被用完，生成固體。氣體的摩爾數由 1 減至 0，系統變得較不分散：ΔS 為負。（給定數據：ΔS<sup>⦵</sup> = −216.8 <span class=\"unit\">J K-1 mol-1</span>。）</p>",
      // EN: <p>ΔS is negative. One mole of gas is used up and only solids are formed (moles of gas 1 → 0), so matter and energy become less dispersed.</p>
      answer: "<p>ΔS 為負。1 mol 氣體被用完，只生成固體（氣體的摩爾數 1 → 0），所以物質和能量變得較不分散。</p>",
      markscheme: [
        // EN: Negative / entropy decreases.
        "為負／熵減少。",
        // EN: Gas (oxygen) is converted into a solid / the number of moles of gas decreases (from 1 to 0).
        "氣體（氧）轉變成固體／氣體的摩爾數減少（由 1 減至 0）。",
      ],
    },

    // ── r1-4-q008 · mcq · challenge · AHL · Reactivity 1.4.1 · 1 mark
    "r1-4-q008": {
      // EN: <p>Why is the entropy of a perfect crystal at 0 K predicted to be zero?</p>
      stem: "<p>為何預測 0 K 時完美晶體的熵是零？</p>",
      options: [
        // EN: The enthalpy of formation of every substance is zero at 0 K.
        "每種物質在 0 K 時的生成焓都是零。",
        // EN: There is only one possible arrangement of the particles and their energy.
        "粒子及其能量只有一種可能的排列方式。",
        // EN: All the particles have turned into a gas of zero volume.
        "所有粒子都變成了體積為零的氣體。",
        // EN: Entropy is only defined at 298 K, so it is taken as zero at any other temperature.
        "熵只在 298 K 才有定義，所以在其他溫度下當作零。",
      ],
      hints: [
        // EN: Entropy measures the number of ways matter and energy can be distributed.
        "熵量度物質和能量可以有多少種分配方式。",
        // EN: In a perfect crystal at 0 K, can the particles or their energy be arranged in more than one way?
        "在 0 K 的完美晶體中，粒子或它們的能量可以有多於一種的排列方式嗎？",
      ],
      // EN: <p>In a perfect crystal at 0 K every particle is in its single lattice position and has the lowest possible energy. There is only one way to arrange the particles and the energy, so nothing is dispersed and S = 0. This links to Structure 1.1.</p>
      solution: "<p>在 0 K 的完美晶體中，每個粒子都在唯一的晶格位置，能量處於最低。粒子和能量只有一種排列方式，所以沒有任何分散，S = 0。這和 Structure 1.1 有關。</p>",
      misconception: {
        // EN (option A): Enthalpy and entropy are different quantities. A zero ΔH<sub>f</sub> is a convention for elements; it says nothing about dispersal.
        "0": "焓和熵是不同的量。元素的 ΔH<sub>f</sub> 為零只是一個約定，與分散程度無關。",
        // EN (option C): At 0 K a substance is a solid with its particles fixed in place, not a gas.
        "2": "在 0 K 時，物質是粒子固定在原位的固體，不是氣體。",
        // EN (option D): Entropy has a value at every temperature. Tables use 298 K as a standard temperature, but entropy is not defined only there.
        "3": "熵在每個溫度下都有數值。數據表用 298 K 作標準溫度，但熵並不是只在該溫度才有定義。",
      },
    },

    // ── r1-4-q009 · mcq · challenge · AHL · Reactivity 1.4.1 · 1 mark
    "r1-4-q009": {
      // EN: <p>A student says: “The standard entropy of <span class="chem">O2(g)</span> is zero, because it is an element in its standard state.” Which statement correctly answers the student?</p>
      stem: "<p>有同學說：「<span class=\"chem\">O2(g)</span> 的標準熵是零，因為它是處於標準狀態的元素。」以下哪項敘述正確地回應了這位同學？</p>",
      options: [
        // EN: The student is right: elements in their standard states have S<sup>⦵</sup> = 0 and ΔH<sub>f</sub><sup>⦵</sup> = 0.
        "這位同學是對的：處於標準狀態的元素，S<sup>⦵</sup> = 0，ΔH<sub>f</sub><sup>⦵</sup> = 0。",
        // EN: The student is wrong: only solid elements have S<sup>⦵</sup> = 0.
        "這位同學是錯的：只有固態元素的 S<sup>⦵</sup> = 0。",
        // EN: The student is wrong: S<sup>⦵</sup> is an absolute value for the substance itself and is positive for every substance at 298 K.
        "這位同學是錯的：S<sup>⦵</sup> 是物質本身的絕對值，在 298 K 時每種物質的 S<sup>⦵</sup> 都是正值。",
        // EN: The student is right for gases, because gas molecules are already fully dispersed.
        "這位同學對氣體來說是對的，因為氣體分子已經完全分散。",
      ],
      hints: [
        // EN: Is S<sup>⦵</sup> a change, like ΔH<sub>f</sub><sup>⦵</sup>, or a value for the substance itself?
        "S<sup>⦵</sup> 像 ΔH<sub>f</sub><sup>⦵</sup> 一樣是一個變化，還是物質本身的數值？",
        // EN: When would a substance have zero entropy?
        "物質在甚麼情況下熵為零？",
      ],
      // EN: <p>S<sup>⦵</sup> is the absolute entropy of one mole of the substance. Above 0 K every substance has some dispersal of matter and energy, so S<sup>⦵</sup> is positive. For <span class="chem">O2(g)</span> it is about 205 <span class="unit">J K-1 mol-1</span>. Forgetting this is a classic error when calculating ΔS<sup>⦵</sup>.</p>
      solution: "<p>S<sup>⦵</sup> 是 1 mol 該物質的絕對熵。在 0 K 以上，每種物質的物質和能量都有一定程度的分散，所以 S<sup>⦵</sup> 為正。<span class=\"chem\">O2(g)</span> 的 S<sup>⦵</sup> 約為 205 <span class=\"unit\">J K-1 mol-1</span>。計算 ΔS<sup>⦵</sup> 時忘記這點，是典型的錯誤。</p>",
      misconception: {
        // EN (option A): ΔH<sub>f</sub><sup>⦵</sup> is a change measured from the elements, so it is zero for them. S<sup>⦵</sup> is not a change: it measures the dispersal in the substance itself.
        "0": "ΔH<sub>f</sub><sup>⦵</sup> 是由元素量度起的變化，所以元素的 ΔH<sub>f</sub><sup>⦵</sup> 為零。S<sup>⦵</sup> 不是變化：它量度物質本身的分散程度。",
        // EN (option B): Solid elements also have positive standard entropies at 298 K (for example graphite, 5.7 <span class="unit">J K-1 mol-1</span>). Only a perfect crystal at 0 K has zero entropy.
        "1": "固態元素在 298 K 時的標準熵同樣是正值（例如石墨是 5.7 <span class=\"unit\">J K-1 mol-1</span>）。只有 0 K 的完美晶體，熵才是零。",
        // EN (option D): Gases have the <em>highest</em> entropies, not zero. Being dispersed means high entropy.
        "3": "氣體的熵是<em>最高</em>的，而不是零。分散就表示熵高。",
      },
    },

    // ── r1-4-q010 · numeric · foundation · AHL · Reactivity 1.4.1 · 1 mark
    "r1-4-q010": {
      // EN: <p>Calculate the standard entropy change, in <span class="unit">J K-1 mol-1</span>, for the vaporization of water: <span class="chem">H2O(l) -> H2O(g)</span>.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Substance</th><th scope="col" class="num">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope="row"><span class="chem">H2O(l)</span></th><td class="num">70.0</td></tr><tr><th scope="row"><span class="chem">H2O(g)</span></th><td class="num">188.8</td></tr></tbody></table></div>
      stem: "<p>計算 (calculate) 水氣化 <span class=\"chem\">H2O(l) -> H2O(g)</span> 的標準熵變，單位 <span class=\"unit\">J K-1 mol-1</span>。</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">物質</th><th scope=\"col\" class=\"num\">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope=\"row\"><span class=\"chem\">H2O(l)</span></th><td class=\"num\">70.0</td></tr><tr><th scope=\"row\"><span class=\"chem\">H2O(g)</span></th><td class=\"num\">188.8</td></tr></tbody></table></div>",
      hints: [
        // EN: ΔS<sup>⦵</sup> = S<sup>⦵</sup>(products) − S<sup>⦵</sup>(reactants).
        "ΔS<sup>⦵</sup> = S<sup>⦵</sup>(products) − S<sup>⦵</sup>(reactants).",
        // EN: 188.8 − 70.0. Should the answer be positive or negative?
        "188.8 − 70.0。答案應該是正還是負？",
      ],
      // EN: <div class="worked__math">Δ<i>S</i><sup>⦵</sup> = 188.8 − 70.0 = <strong>+118.8 <span class="unit">J K-1 mol-1</span></strong></div><p>Positive, as expected when a liquid turns into a gas.</p>
      solution: "<div class=\"worked__math\">Δ<i>S</i><sup>⦵</sup> = 188.8 − 70.0 = <strong>+118.8 <span class=\"unit\">J K-1 mol-1</span></strong></div><p>為正，液體變成氣體時正是如此。</p>",
    },

    // ── r1-4-q011 · mcq · foundation · AHL · Reactivity 1.4.1 · 1 mark
    "r1-4-q011": {
      // EN: <p>Which expression gives ΔS<sup>⦵</sup> for <span class="chem">N2(g) + 3H2(g) -> 2NH3(g)</span>?</p>
      stem: "<p>哪個表示式給出 <span class=\"chem\">N2(g) + 3H2(g) -> 2NH3(g)</span> 的 ΔS<sup>⦵</sup>？</p>",
      options: [
        // EN: 2S<sup>⦵</sup>(NH<sub>3</sub>) − [S<sup>⦵</sup>(N<sub>2</sub>) + 3S<sup>⦵</sup>(H<sub>2</sub>)]
        "2S<sup>⦵</sup>(NH<sub>3</sub>) − [S<sup>⦵</sup>(N<sub>2</sub>) + 3S<sup>⦵</sup>(H<sub>2</sub>)]",
        // EN: S<sup>⦵</sup>(NH<sub>3</sub>) − [S<sup>⦵</sup>(N<sub>2</sub>) + S<sup>⦵</sup>(H<sub>2</sub>)]
        "S<sup>⦵</sup>(NH<sub>3</sub>) − [S<sup>⦵</sup>(N<sub>2</sub>) + S<sup>⦵</sup>(H<sub>2</sub>)]",
        // EN: [S<sup>⦵</sup>(N<sub>2</sub>) + 3S<sup>⦵</sup>(H<sub>2</sub>)] − 2S<sup>⦵</sup>(NH<sub>3</sub>)
        "[S<sup>⦵</sup>(N<sub>2</sub>) + 3S<sup>⦵</sup>(H<sub>2</sub>)] − 2S<sup>⦵</sup>(NH<sub>3</sub>)",
        // EN: 2S<sup>⦵</sup>(NH<sub>3</sub>)
        "2S<sup>⦵</sup>(NH<sub>3</sub>)",
      ],
      hints: [
        // EN: Products minus reactants.
        "產物減反應物。",
        // EN: Multiply each S<sup>⦵</sup> by its coefficient, and include the elements.
        "每個 S<sup>⦵</sup> 乘以它的係數，並且要包括元素。",
      ],
      // EN: <p>Δ<i>S</i><sup>⦵</sup> = ΣS<sup>⦵</sup>(products) − ΣS<sup>⦵</sup>(reactants) = 2S<sup>⦵</sup>(NH<sub>3</sub>) − [S<sup>⦵</sup>(N<sub>2</sub>) + 3S<sup>⦵</sup>(H<sub>2</sub>)]. Every term is multiplied by its coefficient, and the elements are included because their S<sup>⦵</sup> is not zero.</p>
      solution: "<p>Δ<i>S</i><sup>⦵</sup> = ΣS<sup>⦵</sup>(產物) − ΣS<sup>⦵</sup>(反應物) = 2S<sup>⦵</sup>(NH<sub>3</sub>) − [S<sup>⦵</sup>(N<sub>2</sub>) + 3S<sup>⦵</sup>(H<sub>2</sub>)]。每一項都要乘以它的係數，而且要包括元素，因為它們的 S<sup>⦵</sup> 不是零。</p>",
      misconception: {
        // EN (option B): The coefficients are missing. S<sup>⦵</sup> is per mole, so each value must be multiplied by the number of moles in the equation.
        "1": "漏了係數。S<sup>⦵</sup> 是每摩爾的數值，所以每個數值都要乘以方程式中的摩爾數。",
        // EN (option C): This is reactants minus products, which gives the right size but the wrong sign.
        "2": "這是反應物減產物，大小正確但正負號錯誤。",
        // EN (option D): This treats the elements as having zero entropy. Elements have positive standard entropies, so they must be included.
        "3": "這把元素的熵當作零。元素的標準熵是正值，所以必須計算在內。",
      },
    },

    // ── r1-4-q012 · numeric · exam · AHL · Reactivity 1.4.1 · 2 marks
    "r1-4-q012": {
      // EN: <p>Calculate ΔS<sup>⦵</sup>, in <span class="unit">J K-1 mol-1</span>, for <span class="chem">2SO2(g) + O2(g) -> 2SO3(g)</span>.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Substance</th><th scope="col" class="num">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope="row"><span class="chem">SO2(g)</span></th><td class="num">248.2</td></tr><tr><th scope="row"><span class="chem">O2(g)</span></th><td class="num">205.2</td></tr><tr><th scope="row"><span class="chem">SO3(g)</span></th><td class="num">256.8</td></tr></tbody></table></div>
      stem: "<p>計算 <span class=\"chem\">2SO2(g) + O2(g) -> 2SO3(g)</span> 的 ΔS<sup>⦵</sup>，單位 <span class=\"unit\">J K-1 mol-1</span>。</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">物質</th><th scope=\"col\" class=\"num\">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope=\"row\"><span class=\"chem\">SO2(g)</span></th><td class=\"num\">248.2</td></tr><tr><th scope=\"row\"><span class=\"chem\">O2(g)</span></th><td class=\"num\">205.2</td></tr><tr><th scope=\"row\"><span class=\"chem\">SO3(g)</span></th><td class=\"num\">256.8</td></tr></tbody></table></div>",
      hints: [
        // EN: Multiply each value by its coefficient: two of SO<sub>2</sub> and two of SO<sub>3</sub>.
        "每個數值乘以它的係數：2 個 SO<sub>2</sub> 和 2 個 SO<sub>3</sub>。",
        // EN: Products: 2(256.8). Reactants: 2(248.2) + 205.2.
        "產物：2(256.8)。反應物：2(248.2) + 205.2。",
      ],
      // EN: <div class="worked__math">ΣS<sup>⦵</sup>(products) = 2(256.8) = 513.6</div><div class="worked__math">ΣS<sup>⦵</sup>(reactants) = 2(248.2) + 205.2 = 701.6</div><div class="worked__math">Δ<i>S</i><sup>⦵</sup> = 513.6 − 701.6 = <strong>−188.0 <span class="unit">J K-1 mol-1</span></strong></div><p>Negative: 3 mol of gas become 2 mol of gas.</p>
      solution: "<div class=\"worked__math\">ΣS<sup>⦵</sup>(產物) = 2(256.8) = 513.6</div><div class=\"worked__math\">ΣS<sup>⦵</sup>(反應物) = 2(248.2) + 205.2 = 701.6</div><div class=\"worked__math\">Δ<i>S</i><sup>⦵</sup> = 513.6 − 701.6 = <strong>−188.0 <span class=\"unit\">J K-1 mol-1</span></strong></div><p>為負：3 mol 氣體變成 2 mol 氣體。</p>",
    },

    // ── r1-4-q013 · numeric · exam · AHL · Reactivity 1.4.1 · 2 marks
    "r1-4-q013": {
      // EN: <p>Calculate ΔS<sup>⦵</sup>, in <span class="unit">J K-1 mol-1</span>, for the complete combustion of methane: <span class="chem">CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)</span>.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Substance</th><th scope="col" class="num">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope="row"><span class="chem">CH4(g)</span></th><td class="num">186.3</td></tr><tr><th scope="row"><span class="chem">O2(g)</span></th><td class="num">205.2</td></tr><tr><th scope="row"><span class="chem">CO2(g)</span></th><td class="num">213.8</td></tr><tr><th scope="row"><span class="chem">H2O(l)</span></th><td class="num">70.0</td></tr></tbody></table></div>
      stem: "<p>計算甲烷完全燃燒 <span class=\"chem\">CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)</span> 的 ΔS<sup>⦵</sup>，單位 <span class=\"unit\">J K-1 mol-1</span>。</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">物質</th><th scope=\"col\" class=\"num\">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope=\"row\"><span class=\"chem\">CH4(g)</span></th><td class=\"num\">186.3</td></tr><tr><th scope=\"row\"><span class=\"chem\">O2(g)</span></th><td class=\"num\">205.2</td></tr><tr><th scope=\"row\"><span class=\"chem\">CO2(g)</span></th><td class=\"num\">213.8</td></tr><tr><th scope=\"row\"><span class=\"chem\">H2O(l)</span></th><td class=\"num\">70.0</td></tr></tbody></table></div>",
      hints: [
        // EN: Check the state of water: use the value for H<sub>2</sub>O(l).
        "檢查水的狀態：使用 H<sub>2</sub>O(l) 的數值。",
        // EN: Products: 213.8 + 2(70.0). Reactants: 186.3 + 2(205.2).
        "產物：213.8 + 2(70.0)。反應物：186.3 + 2(205.2)。",
      ],
      // EN: <div class="worked__math">ΣS<sup>⦵</sup>(products) = 213.8 + 2(70.0) = 353.8</div><div class="worked__math">ΣS<sup>⦵</sup>(reactants) = 186.3 + 2(205.2) = 596.7</div><div class="worked__math">Δ<i>S</i><sup>⦵</sup> = 353.8 − 596.7 = <strong>−242.9 <span class="unit">J K-1 mol-1</span></strong></div><p>Strongly negative: 3 mol of gas become 1 mol of gas and a liquid.</p>
      solution: "<div class=\"worked__math\">ΣS<sup>⦵</sup>(產物) = 213.8 + 2(70.0) = 353.8</div><div class=\"worked__math\">ΣS<sup>⦵</sup>(反應物) = 186.3 + 2(205.2) = 596.7</div><div class=\"worked__math\">Δ<i>S</i><sup>⦵</sup> = 353.8 − 596.7 = <strong>−242.9 <span class=\"unit\">J K-1 mol-1</span></strong></div><p>是很大的負值：3 mol 氣體變成 1 mol 氣體和一種液體。</p>",
    },

    // ── r1-4-q014 · mcq · exam · AHL · Reactivity 1.4.1 · 1 mark
    "r1-4-q014": {
      // EN: <p>What is ΔS<sup>⦵</sup>, in <span class="unit">J K-1 mol-1</span>, for <span class="chem">N2(g) + 3H2(g) -> 2NH3(g)</span>?</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Substance</th><th scope="col" class="num">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope="row"><span class="chem">N2(g)</span></th><td class="num">191.6</td></tr><tr><th scope="row"><span class="chem">H2(g)</span></th><td class="num">130.7</td></tr><tr><th scope="row"><span class="chem">NH3(g)</span></th><td class="num">192.8</td></tr></tbody></table></div>
      stem: "<p><span class=\"chem\">N2(g) + 3H2(g) -> 2NH3(g)</span> 的 ΔS<sup>⦵</sup> 是多少，單位 <span class=\"unit\">J K-1 mol-1</span>？</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">物質</th><th scope=\"col\" class=\"num\">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope=\"row\"><span class=\"chem\">N2(g)</span></th><td class=\"num\">191.6</td></tr><tr><th scope=\"row\"><span class=\"chem\">H2(g)</span></th><td class=\"num\">130.7</td></tr><tr><th scope=\"row\"><span class=\"chem\">NH3(g)</span></th><td class=\"num\">192.8</td></tr></tbody></table></div>",
      options: [
        // EN: −198.1
        "−198.1",
        // EN: +198.1
        "+198.1",
        // EN: −129.5
        "−129.5",
        // EN: +385.6
        "+385.6",
      ],
      hints: [
        // EN: Products minus reactants, each multiplied by its coefficient.
        "產物減反應物，每項乘以它的係數。",
        // EN: Predict the sign from the moles of gas before you calculate.
        "計算前，先由氣體的摩爾數預測正負號。",
      ],
      // EN: <div class="worked__math">Δ<i>S</i><sup>⦵</sup> = 2(192.8) − [191.6 + 3(130.7)] = 385.6 − 583.7 = <strong>−198.1 <span class="unit">J K-1 mol-1</span></strong></div>
      solution: "<div class=\"worked__math\">Δ<i>S</i><sup>⦵</sup> = 2(192.8) − [191.6 + 3(130.7)] = 385.6 − 583.7 = <strong>−198.1 <span class=\"unit\">J K-1 mol-1</span></strong></div>",
      misconception: {
        // EN (option B): Right size, wrong sign: you subtracted products from reactants. Moles of gas fall from 4 to 2, so ΔS must be negative.
        "1": "大小正確，正負號錯誤：你用了反應物減產物。氣體的摩爾數由 4 減至 2，所以 ΔS 必須為負。",
        // EN (option C): You left out the coefficients. There are 2 mol of NH<sub>3</sub> and 3 mol of H<sub>2</sub> in the equation.
        "2": "你漏了係數。方程式中有 2 mol NH<sub>3</sub> 和 3 mol H<sub>2</sub>。",
        // EN (option D): You treated the elements N<sub>2</sub> and H<sub>2</sub> as having zero entropy. Their S<sup>⦵</sup> values are positive and must be subtracted.
        "3": "你把元素 N<sub>2</sub> 和 H<sub>2</sub> 當作熵為零。它們的 S<sup>⦵</sup> 是正值，必須減去。",
      },
    },

    // ── r1-4-q015 · numeric · challenge · AHL · Reactivity 1.4.1 · 2 marks
    "r1-4-q015": {
      // EN: <p>For the hydrogenation of ethene, <span class="chem">C2H4(g) + H2(g) -> C2H6(g)</span>, ΔS<sup>⦵</sup> = −120.8 <span class="unit">J K-1 mol-1</span>.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Substance</th><th scope="col" class="num">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope="row"><span class="chem">C2H4(g)</span></th><td class="num">219.3</td></tr><tr><th scope="row"><span class="chem">H2(g)</span></th><td class="num">130.7</td></tr></tbody></table></div><p>Calculate the standard entropy, S<sup>⦵</sup>, of ethane, in <span class="unit">J K-1 mol-1</span>.</p>
      stem: "<p>乙烯加氫 <span class=\"chem\">C2H4(g) + H2(g) -> C2H6(g)</span> 的 ΔS<sup>⦵</sup> = −120.8 <span class=\"unit\">J K-1 mol-1</span>。</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">物質</th><th scope=\"col\" class=\"num\">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope=\"row\"><span class=\"chem\">C2H4(g)</span></th><td class=\"num\">219.3</td></tr><tr><th scope=\"row\"><span class=\"chem\">H2(g)</span></th><td class=\"num\">130.7</td></tr></tbody></table></div><p>計算乙烷的標準熵 S<sup>⦵</sup>，單位 <span class=\"unit\">J K-1 mol-1</span>。</p>",
      hints: [
        // EN: Write the usual equation: ΔS<sup>⦵</sup> = S<sup>⦵</sup>(C<sub>2</sub>H<sub>6</sub>) − [S<sup>⦵</sup>(C<sub>2</sub>H<sub>4</sub>) + S<sup>⦵</sup>(H<sub>2</sub>)].
        "寫出一般的公式：ΔS<sup>⦵</sup> = S<sup>⦵</sup>(C<sub>2</sub>H<sub>6</sub>) − [S<sup>⦵</sup>(C<sub>2</sub>H<sub>4</sub>) + S<sup>⦵</sup>(H<sub>2</sub>)]。",
        // EN: Rearrange: S<sup>⦵</sup>(C<sub>2</sub>H<sub>6</sub>) = ΔS<sup>⦵</sup> + 219.3 + 130.7.
        "整理：S<sup>⦵</sup>(C<sub>2</sub>H<sub>6</sub>) = ΔS<sup>⦵</sup> + 219.3 + 130.7。",
      ],
      // EN: <div class="worked__math">−120.8 = S<sup>⦵</sup>(C<sub>2</sub>H<sub>6</sub>) − (219.3 + 130.7)</div><div class="worked__math">S<sup>⦵</sup>(C<sub>2</sub>H<sub>6</sub>) = −120.8 + 350.0 = <strong>229.2 <span class="unit">J K-1 mol-1</span></strong></div><p>Check: a standard entropy is always positive, and a single gas has a value of a few hundred <span class="unit">J K-1 mol-1</span>.</p>
      solution: "<div class=\"worked__math\">−120.8 = S<sup>⦵</sup>(C<sub>2</sub>H<sub>6</sub>) − (219.3 + 130.7)</div><div class=\"worked__math\">S<sup>⦵</sup>(C<sub>2</sub>H<sub>6</sub>) = −120.8 + 350.0 = <strong>229.2 <span class=\"unit\">J K-1 mol-1</span></strong></div><p>檢查：標準熵永遠為正，而單一種氣體的數值是幾百 <span class=\"unit\">J K-1 mol-1</span>。</p>",
    },

    // ── r1-4-q016 · short · challenge · AHL · Reactivity 1.4.1 · 3 marks
    "r1-4-q016": {
      // EN: <p>Consider the reaction <span class="chem">H2(g) + Cl2(g) -> 2HCl(g)</span>.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Substance</th><th scope="col" class="num">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope="row"><span class="chem">H2(g)</span></th><td class="num">130.7</td></tr><tr><th scope="row"><span class="chem">Cl2(g)</span></th><td class="num">223.1</td></tr><tr><th scope="row"><span class="chem">HCl(g)</span></th><td class="num">186.9</td></tr></tbody></table></div><p>(a) Calculate ΔS<sup>⦵</sup>. [2]</p><p>(b) Explain why the value is much smaller than for most reactions that produce gases. [1]</p>
      stem: "<p>考慮反應 <span class=\"chem\">H2(g) + Cl2(g) -> 2HCl(g)</span>。</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">物質</th><th scope=\"col\" class=\"num\">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope=\"row\"><span class=\"chem\">H2(g)</span></th><td class=\"num\">130.7</td></tr><tr><th scope=\"row\"><span class=\"chem\">Cl2(g)</span></th><td class=\"num\">223.1</td></tr><tr><th scope=\"row\"><span class=\"chem\">HCl(g)</span></th><td class=\"num\">186.9</td></tr></tbody></table></div><p>(a) 計算 (calculate) ΔS<sup>⦵</sup>。[2]</p><p>(b) 解釋 (explain) 為何這個數值遠小於大多數生成氣體的反應。[1]</p>",
      hints: [
        // EN: Remember the 2 in front of HCl, and include both elements.
        "記得 HCl 前面的 2，並且包括兩種元素。",
        // EN: Count the moles of gas on each side for part (b).
        "(b) 部分要數一數兩邊氣體的摩爾數。",
      ],
      // EN: <div class="worked__math">Δ<i>S</i><sup>⦵</sup> = 2(186.9) − (130.7 + 223.1) = 373.8 − 353.8 = <strong>+20.0 <span class="unit">J K-1 mol-1</span></strong></div><p>The moles of gas stay the same (2 → 2), so ΔS<sup>⦵</sup> is small. Its sign could not have been predicted reliably without data.</p>
      solution: "<div class=\"worked__math\">Δ<i>S</i><sup>⦵</sup> = 2(186.9) − (130.7 + 223.1) = 373.8 − 353.8 = <strong>+20.0 <span class=\"unit\">J K-1 mol-1</span></strong></div><p>氣體的摩爾數不變（2 → 2），所以 ΔS<sup>⦵</sup> 很小。沒有數據的話，不能可靠地預測它的正負號。</p>",
      // EN: <p>(a) ΔS<sup>⦵</sup> = 2(186.9) − (130.7 + 223.1) = 373.8 − 353.8 = +20.0 J K<sup>−1</sup> mol<sup>−1</sup>.</p><p>(b) There are 2 mol of gas on each side, so the number of moles of gas does not change and the dispersal of matter hardly changes.</p>
      answer: "<p>(a) ΔS<sup>⦵</sup> = 2(186.9) − (130.7 + 223.1) = 373.8 − 353.8 = +20.0 J K<sup>−1</sup> mol<sup>−1</sup>。</p><p>(b) 兩邊各有 2 mol 氣體，所以氣體的摩爾數沒有改變，物質的分散程度幾乎沒有改變。</p>",
      markscheme: [
        // EN: M1: products 2 × 186.9 = 373.8 AND reactants 130.7 + 223.1 = 353.8 (coefficients used, elements included).
        "M1：產物 2 × 186.9 = 373.8 以及反應物 130.7 + 223.1 = 353.8（使用了係數，包括元素）。",
        // EN: M2: ΔS⦵ = +20.0 J K⁻¹ mol⁻¹ (sign needed).
        "M2：ΔS⦵ = +20.0 J K⁻¹ mol⁻¹（必須有正負號）。",
        // EN: M3: no change in the number of moles of gas (2 → 2), so little change in dispersal.
        "M3：氣體的摩爾數沒有改變（2 → 2），所以分散程度的變化很小。",
      ],
    },

    // ── r1-4-q017 · mcq · foundation · AHL · Reactivity 1.4.2 · 1 mark
    "r1-4-q017": {
      // EN: <p>A student is using Δ<i>G</i><sup>⦵</sup> = Δ<i>H</i><sup>⦵</sup> − <i>T</i>Δ<i>S</i><sup>⦵</sup> with ΔH<sup>⦵</sup> in <span class="unit">kJ mol-1</span> and ΔS<sup>⦵</sup> in <span class="unit">J K-1 mol-1</span>. What must the student do to get ΔG<sup>⦵</sup> in <span class="unit">kJ mol-1</span>?</p>
      stem: "<p>某同學使用 Δ<i>G</i><sup>⦵</sup> = Δ<i>H</i><sup>⦵</sup> − <i>T</i>Δ<i>S</i><sup>⦵</sup>，其中 ΔH<sup>⦵</sup> 的單位是 <span class=\"unit\">kJ mol-1</span>，ΔS<sup>⦵</sup> 的單位是 <span class=\"unit\">J K-1 mol-1</span>。要得到單位為 <span class=\"unit\">kJ mol-1</span> 的 ΔG<sup>⦵</sup>，這位同學必須怎樣做？</p>",
      options: [
        // EN: Multiply ΔS<sup>⦵</sup> by 1000 before multiplying by T.
        "乘以 T 之前，先把 ΔS<sup>⦵</sup> 乘以 1000。",
        // EN: Use the temperature in °C instead of K.
        "溫度用 °C 而不是 K。",
        // EN: Nothing: the units already match.
        "不用做甚麼：單位已經配合。",
        // EN: Divide ΔS<sup>⦵</sup> by 1000 before multiplying by T.
        "乘以 T 之前，先把 ΔS<sup>⦵</sup> 除以 1000。",
      ],
      hints: [
        // EN: How many J are in 1 kJ?
        "1 kJ 有多少 J？",
        // EN: Change the J in ΔS to kJ so that TΔS and ΔH have the same unit.
        "把 ΔS 中的 J 換成 kJ，使 TΔS 和 ΔH 的單位相同。",
      ],
      // EN: <p>ΔS<sup>⦵</sup> in J K<sup>−1</sup> mol<sup>−1</sup> ÷ 1000 gives kJ K<sup>−1</sup> mol<sup>−1</sup>. Then TΔS<sup>⦵</sup> is in kJ mol<sup>−1</sup>, the same unit as ΔH<sup>⦵</sup>. T is always in kelvin.</p>
      solution: "<p>以 J K<sup>−1</sup> mol<sup>−1</sup> 為單位的 ΔS<sup>⦵</sup> 除以 1000，得出 kJ K<sup>−1</sup> mol<sup>−1</sup>。這樣 TΔS<sup>⦵</sup> 的單位是 kJ mol<sup>−1</sup>，和 ΔH<sup>⦵</sup> 一樣。T 永遠用開爾文。</p>",
      misconception: {
        // EN (option A): That makes the mismatch worse. 1 J = 0.001 kJ, so a value in J becomes smaller when converted to kJ.
        "0": "這樣只會令單位更不配合。1 J = 0.001 kJ，所以以 J 為單位的數值換成 kJ 後會變小。",
        // EN (option B): T must be the absolute temperature in kelvin. Using °C gives a wrong value of TΔS.
        "1": "T 必須是以開爾文為單位的絕對溫度。用 °C 會令 TΔS 的數值錯誤。",
        // EN (option C): ΔH is in kJ but ΔS is in J. Without converting, TΔS is 1000 times too big.
        "2": "ΔH 的單位是 kJ，但 ΔS 的單位是 J。不換算的話，TΔS 會大 1000 倍。",
      },
    },

    // ── r1-4-q018 · numeric · foundation · AHL · Reactivity 1.4.2 · 1 mark
    "r1-4-q018": {
      // EN: <p>For a reaction, ΔH<sup>⦵</sup> = −91.8 <span class="unit">kJ mol-1</span> and ΔS<sup>⦵</sup> = −198.1 <span class="unit">J K-1 mol-1</span>. Calculate ΔG<sup>⦵</sup> at 298 K, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>某反應的 ΔH<sup>⦵</sup> = −91.8 <span class=\"unit\">kJ mol-1</span>，ΔS<sup>⦵</sup> = −198.1 <span class=\"unit\">J K-1 mol-1</span>。計算 298 K 時的 ΔG<sup>⦵</sup>，單位 <span class=\"unit\">kJ mol-1</span>。</p>",
      hints: [
        // EN: Convert ΔS<sup>⦵</sup> to kJ: −0.1981 kJ K<sup>−1</sup> mol<sup>−1</sup>.
        "把 ΔS<sup>⦵</sup> 換算成 kJ：−0.1981 kJ K<sup>−1</sup> mol<sup>−1</sup>。",
        // EN: ΔG<sup>⦵</sup> = −91.8 − (298 × (−0.1981)).
        "ΔG<sup>⦵</sup> = −91.8 − (298 × (−0.1981)).",
      ],
      // EN: <div class="worked__math">Δ<i>G</i><sup>⦵</sup> = −91.8 − (298 × (−0.1981))</div><div class="worked__math">Δ<i>G</i><sup>⦵</sup> = −91.8 + 59.03 = <strong>−32.8 <span class="unit">kJ mol-1</span></strong></div><p>Negative, so the reaction is spontaneous at 298 K.</p>
      solution: "<div class=\"worked__math\">Δ<i>G</i><sup>⦵</sup> = −91.8 − (298 × (−0.1981))</div><div class=\"worked__math\">Δ<i>G</i><sup>⦵</sup> = −91.8 + 59.03 = <strong>−32.8 <span class=\"unit\">kJ mol-1</span></strong></div><p>為負，所以反應在 298 K 時是自發的。</p>",
    },

    // ── r1-4-q019 · numeric · exam · AHL · Reactivity 1.4.2 · 3 marks
    "r1-4-q019": {
      // EN: <p>Calculate ΔG<sup>⦵</sup>, in <span class="unit">kJ mol-1</span>, at 298 K for the decomposition of calcium carbonate, <span class="chem">CaCO3(s) -> CaO(s) + CO2(g)</span>.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Substance</th><th scope="col" class="num">ΔH<sub>f</sub><sup>⦵</sup> / kJ mol<sup>−1</sup></th><th scope="col" class="num">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope="row"><span class="chem">CaCO3(s)</span></th><td class="num">−1206.9</td><td class="num">92.9</td></tr><tr><th scope="row"><span class="chem">CaO(s)</span></th><td class="num">−634.9</td><td class="num">38.1</td></tr><tr><th scope="row"><span class="chem">CO2(g)</span></th><td class="num">−393.5</td><td class="num">213.8</td></tr></tbody></table></div>
      stem: "<p>計算碳酸鈣分解 <span class=\"chem\">CaCO3(s) -> CaO(s) + CO2(g)</span> 在 298 K 時的 ΔG<sup>⦵</sup>，單位 <span class=\"unit\">kJ mol-1</span>。</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">物質</th><th scope=\"col\" class=\"num\">ΔH<sub>f</sub><sup>⦵</sup> / kJ mol<sup>−1</sup></th><th scope=\"col\" class=\"num\">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope=\"row\"><span class=\"chem\">CaCO3(s)</span></th><td class=\"num\">−1206.9</td><td class=\"num\">92.9</td></tr><tr><th scope=\"row\"><span class=\"chem\">CaO(s)</span></th><td class=\"num\">−634.9</td><td class=\"num\">38.1</td></tr><tr><th scope=\"row\"><span class=\"chem\">CO2(g)</span></th><td class=\"num\">−393.5</td><td class=\"num\">213.8</td></tr></tbody></table></div>",
      hints: [
        // EN: First find ΔH<sup>⦵</sup> (products − reactants of ΔH<sub>f</sub>) and ΔS<sup>⦵</sup> (products − reactants of S<sup>⦵</sup>).
        "先求 ΔH<sup>⦵</sup>（ΔH<sub>f</sub> 的產物減反應物）和 ΔS<sup>⦵</sup>（S<sup>⦵</sup> 的產物減反應物）。",
        // EN: ΔH<sup>⦵</sup> = +178.5 kJ mol<sup>−1</sup>, ΔS<sup>⦵</sup> = +159.0 J K<sup>−1</sup> mol<sup>−1</sup>. Now convert ΔS to kJ and use ΔG = ΔH − TΔS.
        "ΔH<sup>⦵</sup> = +178.5 kJ mol<sup>−1</sup>，ΔS<sup>⦵</sup> = +159.0 J K<sup>−1</sup> mol<sup>−1</sup>。現在把 ΔS 換算成 kJ，並使用 ΔG = ΔH − TΔS。",
      ],
      // EN: <div class="worked__math">Δ<i>H</i><sup>⦵</sup> = (−634.9 − 393.5) − (−1206.9) = +178.5 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>S</i><sup>⦵</sup> = (38.1 + 213.8) − 92.9 = +159.0 <span class="unit">J K-1 mol-1</span> = +0.1590 <span class="unit">kJ K-1 mol-1</span></div><div class="worked__math">Δ<i>G</i><sup>⦵</sup> = 178.5 − (298 × 0.1590) = 178.5 − 47.38 = <strong>+131 <span class="unit">kJ mol-1</span></strong></div><p>Positive, so limestone does not decompose at 298 K.</p>
      solution: "<div class=\"worked__math\">Δ<i>H</i><sup>⦵</sup> = (−634.9 − 393.5) − (−1206.9) = +178.5 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>S</i><sup>⦵</sup> = (38.1 + 213.8) − 92.9 = +159.0 <span class=\"unit\">J K-1 mol-1</span> = +0.1590 <span class=\"unit\">kJ K-1 mol-1</span></div><div class=\"worked__math\">Δ<i>G</i><sup>⦵</sup> = 178.5 − (298 × 0.1590) = 178.5 − 47.38 = <strong>+131 <span class=\"unit\">kJ mol-1</span></strong></div><p>為正，所以石灰石在 298 K 時不會分解。</p>",
    },

    // ── r1-4-q020 · mcq · exam · AHL · Reactivity 1.4.2 · 1 mark
    "r1-4-q020": {
      // EN: <p>For <span class="chem">N2O4(g) -> 2NO2(g)</span>, ΔH<sup>⦵</sup> = +57.2 <span class="unit">kJ mol-1</span> and ΔS<sup>⦵</sup> = +175.9 <span class="unit">J K-1 mol-1</span>. What is ΔG<sup>⦵</sup> at 298 K, in <span class="unit">kJ mol-1</span>?</p>
      stem: "<p><span class=\"chem\">N2O4(g) -> 2NO2(g)</span> 的 ΔH<sup>⦵</sup> = +57.2 <span class=\"unit\">kJ mol-1</span>，ΔS<sup>⦵</sup> = +175.9 <span class=\"unit\">J K-1 mol-1</span>。298 K 時的 ΔG<sup>⦵</sup> 是多少，單位 <span class=\"unit\">kJ mol-1</span>？</p>",
      options: [
        // EN: +4.8
        "+4.8",
        // EN: −52 361
        "−52 361",
        // EN: +109.6
        "+109.6",
        // EN: +52.8
        "+52.8",
      ],
      hints: [
        // EN: Convert ΔS<sup>⦵</sup> to kJ K<sup>−1</sup> mol<sup>−1</sup>.
        "把 ΔS<sup>⦵</sup> 換算成 kJ K<sup>−1</sup> mol<sup>−1</sup>。",
        // EN: ΔG<sup>⦵</sup> = 57.2 − (298 × 0.1759).
        "ΔG<sup>⦵</sup> = 57.2 − (298 × 0.1759).",
      ],
      // EN: <div class="worked__math">Δ<i>G</i><sup>⦵</sup> = 57.2 − (298 × 0.1759) = 57.2 − 52.42 = <strong>+4.8 <span class="unit">kJ mol-1</span></strong></div><p>Small and positive: at 298 K the reaction is just non-spontaneous under standard conditions, so an equilibrium mixture contains both gases (K is a little below 1).</p>
      solution: "<div class=\"worked__math\">Δ<i>G</i><sup>⦵</sup> = 57.2 − (298 × 0.1759) = 57.2 − 52.42 = <strong>+4.8 <span class=\"unit\">kJ mol-1</span></strong></div><p>數值小而且為正：在 298 K 時，反應在標準條件下剛好是非自發的，所以平衡混合物中兩種氣體都有（K 略小於 1）。</p>",
      misconception: {
        // EN (option B): You multiplied T by ΔS in J and subtracted it from ΔH in kJ. Divide ΔS by 1000 first.
        "1": "你把 T 乘以以 J 為單位的 ΔS，再從以 kJ 為單位的 ΔH 減去。要先把 ΔS 除以 1000。",
        // EN (option C): You added TΔS instead of subtracting it. The equation is ΔG = ΔH − TΔS.
        "2": "你把 TΔS 加上，而不是減去。公式是 ΔG = ΔH − TΔS。",
        // EN (option D): You used 25 (°C) for T. The temperature must be in kelvin: 298 K.
        "3": "你用了 25 (°C) 作 T。溫度必須用開爾文：298 K。",
      },
    },

    // ── r1-4-q021 · numeric · exam · AHL · Reactivity 1.4.2 · 2 marks
    "r1-4-q021": {
      // EN: <p>For <span class="chem">CO(g) + H2O(g) -> CO2(g) + H2(g)</span>, ΔH<sup>⦵</sup> = −41.2 <span class="unit">kJ mol-1</span> and ΔG<sup>⦵</sup> = −28.7 <span class="unit">kJ mol-1</span> at 298 K.</p><p>Calculate ΔS<sup>⦵</sup>, in <span class="unit">J K-1 mol-1</span>.</p>
      stem: "<p><span class=\"chem\">CO(g) + H2O(g) -> CO2(g) + H2(g)</span> 在 298 K 時的 ΔH<sup>⦵</sup> = −41.2 <span class=\"unit\">kJ mol-1</span>，ΔG<sup>⦵</sup> = −28.7 <span class=\"unit\">kJ mol-1</span>。</p><p>計算 ΔS<sup>⦵</sup>，單位 <span class=\"unit\">J K-1 mol-1</span>。</p>",
      hints: [
        // EN: Rearrange ΔG = ΔH − TΔS to make ΔS the subject: ΔS = (ΔH − ΔG) ÷ T.
        "把 ΔG = ΔH − TΔS 整理成以 ΔS 為主項：ΔS = (ΔH − ΔG) ÷ T。",
        // EN: The result is in kJ K<sup>−1</sup> mol<sup>−1</sup>. Multiply by 1000 for J.
        "結果的單位是 kJ K<sup>−1</sup> mol<sup>−1</sup>。乘以 1000 化為 J。",
      ],
      // EN: <div class="worked__math">Δ<i>S</i><sup>⦵</sup> = (Δ<i>H</i><sup>⦵</sup> − Δ<i>G</i><sup>⦵</sup>) ÷ <i>T</i> = (−41.2 − (−28.7)) ÷ 298</div><div class="worked__math">Δ<i>S</i><sup>⦵</sup> = −12.5 ÷ 298 = −0.04195 <span class="unit">kJ K-1 mol-1</span> = <strong>−41.9 <span class="unit">J K-1 mol-1</span></strong></div><p>The moles of gas stay the same (2 → 2), so the sign of ΔS could not have been predicted. It comes from the data.</p>
      solution: "<div class=\"worked__math\">Δ<i>S</i><sup>⦵</sup> = (Δ<i>H</i><sup>⦵</sup> − Δ<i>G</i><sup>⦵</sup>) ÷ <i>T</i> = (−41.2 − (−28.7)) ÷ 298</div><div class=\"worked__math\">Δ<i>S</i><sup>⦵</sup> = −12.5 ÷ 298 = −0.04195 <span class=\"unit\">kJ K-1 mol-1</span> = <strong>−41.9 <span class=\"unit\">J K-1 mol-1</span></strong></div><p>氣體的摩爾數不變（2 → 2），所以無法預測 ΔS 的正負號。它要由數據得出。</p>",
    },

    // ── r1-4-q022 · short · exam · AHL · Reactivity 1.4.2 · 3 marks
    "r1-4-q022": {
      // EN: <p>Ammonia is made by <span class="chem">N2(g) + 3H2(g) -> 2NH3(g)</span>, ΔH<sup>⦵</sup> = −91.8 <span class="unit">kJ mol-1</span>.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Substance</th><th scope="col" class="num">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope="row"><span class="chem">N2(g)</span></th><td class="num">191.6</td></tr><tr><th scope="row"><span class="chem">H2(g)</span></th><td class="num">130.7</td></tr><tr><th scope="row"><span class="chem">NH3(g)</span></th><td class="num">192.8</td></tr></tbody></table></div><p>(a) Calculate ΔS<sup>⦵</sup>. [1]</p><p>(b) Calculate ΔG<sup>⦵</sup> at 298 K and state whether the reaction is spontaneous at this temperature. [2]</p>
      stem: "<p>氨由 <span class=\"chem\">N2(g) + 3H2(g) -> 2NH3(g)</span> 製成，ΔH<sup>⦵</sup> = −91.8 <span class=\"unit\">kJ mol-1</span>。</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">物質</th><th scope=\"col\" class=\"num\">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope=\"row\"><span class=\"chem\">N2(g)</span></th><td class=\"num\">191.6</td></tr><tr><th scope=\"row\"><span class=\"chem\">H2(g)</span></th><td class=\"num\">130.7</td></tr><tr><th scope=\"row\"><span class=\"chem\">NH3(g)</span></th><td class=\"num\">192.8</td></tr></tbody></table></div><p>(a) 計算 (calculate) ΔS<sup>⦵</sup>。[1]</p><p>(b) 計算 298 K 時的 ΔG<sup>⦵</sup>，並指出 (state) 反應在這個溫度下是否自發。[2]</p>",
      hints: [
        // EN: Products minus reactants, with coefficients, for ΔS<sup>⦵</sup>.
        "計算 ΔS<sup>⦵</sup>：帶係數的產物減反應物。",
        // EN: Divide ΔS<sup>⦵</sup> by 1000 before using ΔG = ΔH − TΔS.
        "使用 ΔG = ΔH − TΔS 之前，先把 ΔS<sup>⦵</sup> 除以 1000。",
      ],
      // EN: <div class="worked__math">Δ<i>S</i><sup>⦵</sup> = 385.6 − 583.7 = −198.1 <span class="unit">J K-1 mol-1</span></div><div class="worked__math">Δ<i>G</i><sup>⦵</sup> = −91.8 − (298 × (−0.1981)) = −32.8 <span class="unit">kJ mol-1</span></div><p>ΔG<sup>⦵</sup> &lt; 0, so the reaction is spontaneous at 298 K. The entropy term works against it, but at this low temperature the enthalpy term wins.</p>
      solution: "<div class=\"worked__math\">Δ<i>S</i><sup>⦵</sup> = 385.6 − 583.7 = −198.1 <span class=\"unit\">J K-1 mol-1</span></div><div class=\"worked__math\">Δ<i>G</i><sup>⦵</sup> = −91.8 − (298 × (−0.1981)) = −32.8 <span class=\"unit\">kJ mol-1</span></div><p>ΔG<sup>⦵</sup> &lt; 0，所以反應在 298 K 時是自發的。熵的一項不利於反應，但在這個較低的溫度下，焓的一項佔上風。</p>",
      // EN: <p>(a) ΔS<sup>⦵</sup> = 2(192.8) − [191.6 + 3(130.7)] = −198.1 J K<sup>−1</sup> mol<sup>−1</sup>.</p><p>(b) ΔG<sup>⦵</sup> = −91.8 − (298 × −0.1981) = −32.8 kJ mol<sup>−1</sup>. ΔG<sup>⦵</sup> is negative, so the reaction is spontaneous at 298 K.</p>
      answer: "<p>(a) ΔS<sup>⦵</sup> = 2(192.8) − [191.6 + 3(130.7)] = −198.1 J K<sup>−1</sup> mol<sup>−1</sup>。</p><p>(b) ΔG<sup>⦵</sup> = −91.8 − (298 × −0.1981) = −32.8 kJ mol<sup>−1</sup>。ΔG<sup>⦵</sup> 為負，所以反應在 298 K 時是自發的。</p>",
      markscheme: [
        // EN: M1: ΔS⦵ = −198.1 J K⁻¹ mol⁻¹.
        "M1：ΔS⦵ = −198.1 J K⁻¹ mol⁻¹。",
        // EN: M2: ΔG⦵ = −32.8 kJ mol⁻¹ (ΔS converted to kJ; accept −32 766 J mol⁻¹). Apply ECF from (a).
        "M2：ΔG⦵ = −32.8 kJ mol⁻¹（ΔS 已換算成 kJ；接受 −32 766 J mol⁻¹）。由 (a) 帶下來的錯誤按 ECF 處理。",
        // EN: M3: spontaneous, because ΔG⦵ is negative (the reason must refer to the sign of ΔG).
        "M3：自發，因為 ΔG⦵ 為負（理由必須提到 ΔG 的正負號）。",
      ],
    },

    // ── r1-4-q023 · numeric · challenge · AHL · Reactivity 1.4.2 · 2 marks
    "r1-4-q023": {
      // EN: <p>For <span class="chem">2SO2(g) + O2(g) -> 2SO3(g)</span>, ΔH<sup>⦵</sup> = −197.8 <span class="unit">kJ mol-1</span> and ΔS<sup>⦵</sup> = −188.0 <span class="unit">J K-1 mol-1</span>.</p><p>Calculate ΔG<sup>⦵</sup> at 700 K, in <span class="unit">kJ mol-1</span>. Assume ΔH<sup>⦵</sup> and ΔS<sup>⦵</sup> do not change with temperature.</p>
      stem: "<p><span class=\"chem\">2SO2(g) + O2(g) -> 2SO3(g)</span> 的 ΔH<sup>⦵</sup> = −197.8 <span class=\"unit\">kJ mol-1</span>，ΔS<sup>⦵</sup> = −188.0 <span class=\"unit\">J K-1 mol-1</span>。</p><p>計算 700 K 時的 ΔG<sup>⦵</sup>，單位 <span class=\"unit\">kJ mol-1</span>。假設 ΔH<sup>⦵</sup> 和 ΔS<sup>⦵</sup> 不隨溫度改變。</p>",
      hints: [
        // EN: Use T = 700 K, not 298 K.
        "使用 T = 700 K，不是 298 K。",
        // EN: ΔG<sup>⦵</sup> = −197.8 − (700 × (−0.1880)).
        "ΔG<sup>⦵</sup> = −197.8 − (700 × (−0.1880)).",
      ],
      // EN: <div class="worked__math">Δ<i>G</i><sup>⦵</sup> = −197.8 − (700 × (−0.1880)) = −197.8 + 131.6 = <strong>−66.2 <span class="unit">kJ mol-1</span></strong></div><p>Still negative at 700 K, but much less negative than at 298 K (−141.8 <span class="unit">kJ mol-1</span>). For a reaction with negative ΔS, raising the temperature makes ΔG less negative.</p>
      solution: "<div class=\"worked__math\">Δ<i>G</i><sup>⦵</sup> = −197.8 − (700 × (−0.1880)) = −197.8 + 131.6 = <strong>−66.2 <span class=\"unit\">kJ mol-1</span></strong></div><p>在 700 K 時仍然為負，但比 298 K 時（−141.8 <span class=\"unit\">kJ mol-1</span>）的負值小得多。對於 ΔS 為負的反應，升高溫度會令 ΔG 的負值變小。</p>",
    },

    // ── r1-4-q024 · mcq · foundation · AHL · Reactivity 1.4.3 · 1 mark
    "r1-4-q024": {
      // EN: <p>Which statement about a reaction that is spontaneous at constant pressure is always correct?</p>
      stem: "<p>在恆壓下自發的反應，以下哪項敘述一定正確？</p>",
      options: [
        // EN: Its ΔG is negative.
        "它的 ΔG 為負。",
        // EN: It happens quickly.
        "它進行得很快。",
        // EN: Its ΔH is negative.
        "它的 ΔH 為負。",
        // EN: Its ΔS is positive.
        "它的 ΔS 為正。",
      ],
      hints: [
        // EN: Which single quantity decides spontaneity?
        "哪一個量單獨決定自發性？",
        // EN: Think of an endothermic change that happens by itself.
        "想想自行發生的吸熱變化。",
      ],
      // EN: <p>At constant pressure a change is spontaneous if ΔG is negative. ΔH and ΔS can each have either sign, and spontaneity says nothing about the rate.</p>
      solution: "<p>在恆壓下，ΔG 為負的變化就是自發的。ΔH 和 ΔS 可以是正也可以是負，而自發性並沒有說明速率。</p>",
      misconception: {
        // EN (option B): Spontaneous does not mean fast. A spontaneous reaction with a high activation energy can be extremely slow (Reactivity 2.2).
        "1": "自發不等於快。活化能很高的自發反應，可以慢得極其厲害（Reactivity 2.2）。",
        // EN (option C): Some endothermic changes are spontaneous, such as ice melting above 0 °C or ammonium nitrate dissolving.
        "2": "有些吸熱變化是自發的，例如冰在 0 °C 以上熔化，或硝酸銨溶解。",
        // EN (option D): Some changes with negative ΔS are spontaneous, such as water freezing below 0 °C.
        "3": "有些 ΔS 為負的變化是自發的，例如水在 0 °C 以下結冰。",
      },
    },

    // ── r1-4-q025 · mcq · foundation · AHL · Reactivity 1.4.3 · 1 mark
    "r1-4-q025": {
      // EN: <p>A reaction has a positive ΔH and a positive ΔS. When is it spontaneous?</p>
      stem: "<p>某反應的 ΔH 為正，ΔS 也為正。它在甚麼時候是自發的？</p>",
      options: [
        // EN: Only at high temperatures
        "只在高溫下",
        // EN: Only at low temperatures
        "只在低溫下",
        // EN: At all temperatures
        "在所有溫度下",
        // EN: At no temperature
        "在任何溫度下都不是",
      ],
      hints: [
        // EN: Write ΔG = ΔH − TΔS. Which term changes with temperature?
        "寫出 ΔG = ΔH − TΔS。哪一項隨溫度改變？",
        // EN: With ΔS positive, −TΔS is negative and gets bigger as T rises.
        "ΔS 為正時，−TΔS 為負，並且隨 T 上升而變大。",
      ],
      // EN: <p>ΔH is positive (works against), and −TΔS is negative (works for) and grows with T. Above <i>T</i> = ΔH ÷ ΔS, TΔS &gt; ΔH and ΔG is negative. So the reaction is spontaneous only at high temperatures.</p>
      solution: "<p>ΔH 為正（不利於反應），−TΔS 為負（有利於反應），並隨 T 增大。高於 <i>T</i> = ΔH ÷ ΔS 時，TΔS &gt; ΔH，ΔG 為負。所以反應只在高溫下是自發的。</p>",
      misconception: {
        // EN (option B): At low T the −TΔS term is small, so ΔG ≈ ΔH, which is positive. The entropy term only wins when T is large.
        "1": "在低 T 時，−TΔS 一項很小，所以 ΔG ≈ ΔH，為正。熵的一項要在 T 很大時才佔上風。",
        // EN (option C): With ΔH positive, ΔG is positive whenever TΔS is smaller than ΔH, which happens at low temperatures.
        "2": "ΔH 為正時，只要 TΔS 小於 ΔH，ΔG 就為正，而這在低溫時發生。",
        // EN (option D): ΔS is positive, so −TΔS is negative and grows with T. At a high enough temperature it outweighs ΔH.
        "3": "ΔS 為正，所以 −TΔS 為負，並隨 T 增大。在足夠高的溫度下，它會大於 ΔH。",
      },
    },

    // ── r1-4-q026 · multi · foundation · AHL · Reactivity 1.4.3 · 1 mark
    "r1-4-q026": {
      // EN: <p>Select <strong>all</strong> the combinations of signs that allow a reaction to be spontaneous at <strong>some</strong> temperature.</p>
      stem: "<p>選出令反應在<strong>某些</strong>溫度下可以是自發的<strong>所有</strong>正負號組合。</p>",
      options: [
        // EN: ΔH negative, ΔS positive
        "ΔH 為負，ΔS 為正",
        // EN: ΔH negative, ΔS negative
        "ΔH 為負，ΔS 為負",
        // EN: ΔH positive, ΔS positive
        "ΔH 為正，ΔS 為正",
        // EN: ΔH positive, ΔS negative
        "ΔH 為正，ΔS 為負",
      ],
      hints: [
        // EN: For each row, find the sign of ΔH and the sign of −TΔS.
        "對每一行，找出 ΔH 的正負號和 −TΔS 的正負號。",
        // EN: If both are positive, ΔG can never be negative.
        "如果兩者都為正，ΔG 就永遠不會是負。",
      ],
      // EN: <p>(−, +): always spontaneous. (−, −): spontaneous at low T. (+, +): spontaneous at high T. (+, −): ΔH and −TΔS are both positive, so never spontaneous.</p>
      solution: "<p>(−, +)：總是自發。(−, −)：在低 T 時自發。(+, +)：在高 T 時自發。(+, −)：ΔH 和 −TΔS 都為正，所以永不自發。</p>",
      misconception: {
        // EN (option D): With ΔH positive and ΔS negative, both ΔH and −TΔS are positive, so ΔG is positive at every temperature.
        "3": "ΔH 為正而 ΔS 為負時，ΔH 和 −TΔS 都為正，所以在每個溫度下 ΔG 都為正。",
      },
    },

    // ── r1-4-q027 · numeric · exam · AHL · Reactivity 1.4.3 · 2 marks
    "r1-4-q027": {
      // EN: <p>For <span class="chem">CaCO3(s) -> CaO(s) + CO2(g)</span>, ΔH<sup>⦵</sup> = +178.5 <span class="unit">kJ mol-1</span> and ΔS<sup>⦵</sup> = +159.0 <span class="unit">J K-1 mol-1</span>.</p><p>Determine the temperature, in K, above which the reaction is spontaneous.</p>
      stem: "<p><span class=\"chem\">CaCO3(s) -> CaO(s) + CO2(g)</span> 的 ΔH<sup>⦵</sup> = +178.5 <span class=\"unit\">kJ mol-1</span>，ΔS<sup>⦵</sup> = +159.0 <span class=\"unit\">J K-1 mol-1</span>。</p><p>求 (determine) 反應在多少 K 以上是自發的。</p>",
      hints: [
        // EN: At the change-over temperature, ΔG = 0, so T = ΔH ÷ ΔS.
        "在轉折溫度，ΔG = 0，所以 T = ΔH ÷ ΔS。",
        // EN: Make the units match: 178 500 J mol<sup>−1</sup> ÷ 159.0 J K<sup>−1</sup> mol<sup>−1</sup>.
        "使單位配合：178 500 J mol<sup>−1</sup> ÷ 159.0 J K<sup>−1</sup> mol<sup>−1</sup>。",
      ],
      // EN: <div class="worked__math">0 = Δ<i>H</i><sup>⦵</sup> − <i>T</i>Δ<i>S</i><sup>⦵</sup>, so <i>T</i> = Δ<i>H</i><sup>⦵</sup> ÷ Δ<i>S</i><sup>⦵</sup></div><div class="worked__math"><i>T</i> = 178 500 ÷ 159.0 = <strong>1123 K</strong> (1.12 × 10<sup>3</sup> K)</div><p>Both ΔH and ΔS are positive, so the reaction is spontaneous above this temperature. Assumption: ΔH and ΔS do not change with temperature.</p>
      solution: "<div class=\"worked__math\">0 = Δ<i>H</i><sup>⦵</sup> − <i>T</i>Δ<i>S</i><sup>⦵</sup>，所以 <i>T</i> = Δ<i>H</i><sup>⦵</sup> ÷ Δ<i>S</i><sup>⦵</sup></div><div class=\"worked__math\"><i>T</i> = 178 500 ÷ 159.0 = <strong>1123 K</strong> (1.12 × 10<sup>3</sup> K)</div><p>ΔH 和 ΔS 都為正，所以反應在這個溫度以上是自發的。假設：ΔH 和 ΔS 不隨溫度改變。</p>",
    },

    // ── r1-4-q028 · numeric · exam · AHL · Reactivity 1.4.3 · 2 marks
    "r1-4-q028": {
      // EN: <p>For <span class="chem">N2(g) + 3H2(g) -> 2NH3(g)</span>, ΔH<sup>⦵</sup> = −91.8 <span class="unit">kJ mol-1</span> and ΔS<sup>⦵</sup> = −198.1 <span class="unit">J K-1 mol-1</span>.</p><p>Determine the temperature, in K, at which ΔG<sup>⦵</sup> = 0. (Think about whether the reaction is spontaneous above or below it.)</p>
      stem: "<p><span class=\"chem\">N2(g) + 3H2(g) -> 2NH3(g)</span> 的 ΔH<sup>⦵</sup> = −91.8 <span class=\"unit\">kJ mol-1</span>，ΔS<sup>⦵</sup> = −198.1 <span class=\"unit\">J K-1 mol-1</span>。</p><p>求 ΔG<sup>⦵</sup> = 0 時的溫度，單位 K。（想一想反應在這個溫度以上還是以下是自發的。）</p>",
      hints: [
        // EN: T = ΔH ÷ ΔS with matching units.
        "T = ΔH ÷ ΔS，單位要配合。",
        // EN: T = −91 800 ÷ −198.1. Both signs are negative, so T is positive.
        "T = −91 800 ÷ −198.1。兩個正負號都是負，所以 T 為正。",
      ],
      // EN: <div class="worked__math"><i>T</i> = −91 800 J mol<sup>−1</sup> ÷ −198.1 J K<sup>−1</sup> mol<sup>−1</sup> = <strong>463 K</strong></div><p>ΔH and ΔS are both negative, so the reaction is spontaneous <strong>below</strong> 463 K. Above this, the positive −TΔS term outweighs ΔH.</p>
      solution: "<div class=\"worked__math\"><i>T</i> = −91 800 J mol<sup>−1</sup> ÷ −198.1 J K<sup>−1</sup> mol<sup>−1</sup> = <strong>463 K</strong></div><p>ΔH 和 ΔS 都為負，所以反應在 463 K <strong>以下</strong>是自發的。高於這個溫度，為正的 −TΔS 一項大於 ΔH。</p>",
    },

    // ── r1-4-q029 · short · exam · AHL · Reactivity 1.4.3 · 3 marks
    "r1-4-q029": {
      // EN: <p>For <span class="chem">N2O4(g) -> 2NO2(g)</span>, ΔH<sup>⦵</sup> = +57.2 <span class="unit">kJ mol-1</span> and ΔS<sup>⦵</sup> = +175.9 <span class="unit">J K-1 mol-1</span>.</p><p>(a) Determine the temperature at which the reaction becomes spontaneous, and state whether it is spontaneous above or below this temperature. [2]</p><p>(b) State one assumption you made. [1]</p>
      stem: "<p><span class=\"chem\">N2O4(g) -> 2NO2(g)</span> 的 ΔH<sup>⦵</sup> = +57.2 <span class=\"unit\">kJ mol-1</span>，ΔS<sup>⦵</sup> = +175.9 <span class=\"unit\">J K-1 mol-1</span>。</p><p>(a) 求 (determine) 反應變成自發的溫度，並指出 (state) 反應在這個溫度以上還是以下是自發的。[2]</p><p>(b) 指出你作出的一項假設。[1]</p>",
      hints: [
        // EN: Set ΔG = 0 and rearrange.
        "令 ΔG = 0 並整理。",
        // EN: Convert 57.2 kJ to J, or 175.9 J to kJ.
        "把 57.2 kJ 換算成 J，或把 175.9 J 換算成 kJ。",
      ],
      // EN: <div class="worked__math"><i>T</i> = 57 200 ÷ 175.9 = 325 K</div><p>With ΔH and ΔS both positive, −TΔS becomes more negative as T rises, so the reaction is spontaneous above 325 K. The calculation assumes that ΔH and ΔS stay constant over the temperature range.</p>
      solution: "<div class=\"worked__math\"><i>T</i> = 57 200 ÷ 175.9 = 325 K</div><p>ΔH 和 ΔS 都為正，T 上升時 −TΔS 變得更負，所以反應在 325 K 以上是自發的。計算假設 ΔH 和 ΔS 在這個溫度範圍內保持不變。</p>",
      // EN: <p>(a) T = 57 200 ÷ 175.9 = 325 K. Both ΔH and ΔS are positive, so the reaction is spontaneous above 325 K.</p><p>(b) ΔH and ΔS do not change with temperature.</p>
      answer: "<p>(a) T = 57 200 ÷ 175.9 = 325 K。ΔH 和 ΔS 都為正，所以反應在 325 K 以上是自發的。</p><p>(b) ΔH 和 ΔS 不隨溫度改變。</p>",
      markscheme: [
        // EN: M1: T = ΔH ÷ ΔS with matching units = 325 K (accept 325.2 K; 52 °C).
        "M1：T = ΔH ÷ ΔS，單位配合 = 325 K（接受 325.2 K；52 °C）。",
        // EN: M2: spontaneous above this temperature (because ΔH and ΔS are both positive / TΔS > ΔH at higher T).
        "M2：在這個溫度以上是自發的（因為 ΔH 和 ΔS 都為正／在較高 T 時 TΔS > ΔH）。",
        // EN: M3: ΔH and ΔS are independent of temperature (OWTTE).
        "M3：ΔH 和 ΔS 與溫度無關（OWTTE）。",
      ],
    },

    // ── r1-4-q030 · mcq · exam · AHL · Reactivity 1.4.3 · 1 mark
    "r1-4-q030": {
      // EN: <p>Solid ammonium nitrate dissolves in water at room temperature, and the temperature of the solution falls. Which statement explains why it dissolves?</p>
      stem: "<p>固體硝酸銨在室溫下溶於水，溶液的溫度下降。以下哪項敘述解釋了它為何會溶解？</p>",
      options: [
        // EN: ΔH is negative, so the change is spontaneous.
        "ΔH 為負，所以變化是自發的。",
        // EN: The entropy of the system decreases, so ΔG is negative.
        "系統的熵減少，所以 ΔG 為負。",
        // EN: ΔS is positive, and TΔS is larger than ΔH, so ΔG is negative.
        "ΔS 為正，而且 TΔS 大於 ΔH，所以 ΔG 為負。",
        // EN: Endothermic changes are always spontaneous at room temperature.
        "吸熱變化在室溫下總是自發的。",
      ],
      hints: [
        // EN: The solution cools: what is the sign of ΔH?
        "溶液變冷：ΔH 的正負號是甚麼？",
        // EN: For an endothermic change to be spontaneous, which term must be large?
        "吸熱變化要成為自發的，哪一項必須很大？",
      ],
      // EN: <p>Cooling shows ΔH is positive. Dissolving disperses the ions, so ΔS is positive. At 298 K, TΔS &gt; ΔH, so ΔG = ΔH − TΔS is negative and the change is spontaneous.</p>
      solution: "<p>溫度下降顯示 ΔH 為正。溶解令離子分散，所以 ΔS 為正。在 298 K 時，TΔS &gt; ΔH，所以 ΔG = ΔH − TΔS 為負，變化是自發的。</p>",
      misconception: {
        // EN (option A): The solution gets colder, so the change is endothermic: ΔH is positive.
        "0": "溶液變冷，所以變化是吸熱的：ΔH 為正。",
        // EN (option B): Dissolving spreads the ions through the water, so the entropy of the system increases. A decrease would make ΔG more positive.
        "1": "溶解令離子散佈在水中，所以系統的熵增加。熵減少會令 ΔG 更正。",
        // EN (option D): Many endothermic changes are not spontaneous at room temperature (for example decomposing limestone). It depends on ΔS and T.
        "3": "許多吸熱變化在室溫下不是自發的（例如石灰石分解）。這取決於 ΔS 和 T。",
      },
    },

    // ── r1-4-q031 · order · exam · AHL · Reactivity 1.4.3 · 2 marks
    "r1-4-q031": {
      // EN: <p>Put these steps in order to determine the minimum temperature needed for a thermal decomposition to be spontaneous, starting from tables of ΔH<sub>f</sub><sup>⦵</sup> and S<sup>⦵</sup>.</p>
      stem: "<p>把這些步驟排成正確次序，以求出熱分解成為自發所需的最低溫度，由 ΔH<sub>f</sub><sup>⦵</sup> 和 S<sup>⦵</sup> 的數據表開始。</p>",
      options: [
        // EN: Calculate ΔH<sup>⦵</sup> from the enthalpies of formation (products − reactants).
        "由生成焓計算 Δ<i>H</i><sup>⦵</sup>（產物減反應物）。",
        // EN: Calculate ΔS<sup>⦵</sup> from the standard entropies (products − reactants).
        "由標準熵計算 ΔS<sup>⦵</sup>（產物減反應物）。",
        // EN: Convert ΔS<sup>⦵</sup> from J K<sup>−1</sup> mol<sup>−1</sup> to kJ K<sup>−1</sup> mol<sup>−1</sup>.
        "把 ΔS<sup>⦵</sup> 由 J K<sup>−1</sup> mol<sup>−1</sup> 換算成 kJ K<sup>−1</sup> mol<sup>−1</sup>。",
        // EN: Set ΔG<sup>⦵</sup> = 0 and calculate T = ΔH<sup>⦵</sup> ÷ ΔS<sup>⦵</sup>.
        "令 ΔG<sup>⦵</sup> = 0，並計算 T = ΔH<sup>⦵</sup> ÷ ΔS<sup>⦵</sup>。",
        // EN: State that the reaction is spontaneous above this temperature, because ΔH and ΔS are both positive.
        "指出反應在這個溫度以上是自發的，因為 ΔH 和 ΔS 都為正。",
      ],
      hints: [
        // EN: You need both ΔH and ΔS before you can use them together.
        "要把 ΔH 和 ΔS 一起使用，就要先有這兩個值。",
        // EN: The units must match before you divide. The conclusion comes last.
        "相除之前，單位必須配合。結論放在最後。",
      ],
      // EN: <p>Find ΔH<sup>⦵</sup>, find ΔS<sup>⦵</sup>, make the units match, set ΔG = 0 to find T, then use the signs to say “above”. (Finding ΔH and ΔS can be done in either order, but both come before the conversion.)</p>
      solution: "<p>求出 ΔH<sup>⦵</sup>，求出 ΔS<sup>⦵</sup>，使單位配合，令 ΔG = 0 求 T，再由正負號說出「以上」。（求 ΔH 和 ΔS 的先後次序可以對調，但兩者都在換算之前。）</p>",
    },

    // ── r1-4-q032 · mcq · challenge · AHL · Reactivity 1.4.3 · 1 mark
    "r1-4-q032": {
      // EN: <p>A graph of ΔG<sup>⦵</sup> (in <span class="unit">kJ mol-1</span>) against T (in K) for a reaction is a straight line. It meets the ΔG<sup>⦵</sup> axis at +120 <span class="unit">kJ mol-1</span> when T = 0 K, and crosses ΔG<sup>⦵</sup> = 0 at T = 800 K.</p><p>What is ΔS<sup>⦵</sup> for the reaction?</p>
      stem: "<p>某反應的 ΔG<sup>⦵</sup>（單位 <span class=\"unit\">kJ mol-1</span>）對 T（單位 K）的圖是一條直線。T = 0 K 時，它與 ΔG<sup>⦵</sup> 軸相交於 +120 <span class=\"unit\">kJ mol-1</span>，並在 T = 800 K 時越過 ΔG<sup>⦵</sup> = 0。</p><p>這個反應的 ΔS<sup>⦵</sup> 是多少？</p>",
      options: [
        // EN: −150 <span class="unit">J K-1 mol-1</span>
        "−150 <span class=\"unit\">J K-1 mol-1</span>",
        // EN: +0.150 <span class="unit">J K-1 mol-1</span>
        "+0.150 <span class=\"unit\">J K-1 mol-1</span>",
        // EN: +150 <span class="unit">J K-1 mol-1</span>
        "+150 <span class=\"unit\">J K-1 mol-1</span>",
        // EN: +6.67 <span class="unit">J K-1 mol-1</span>
        "+6.67 <span class=\"unit\">J K-1 mol-1</span>",
      ],
      hints: [
        // EN: At T = 0, ΔG = ΔH, so ΔH = +120 kJ mol<sup>−1</sup>.
        "T = 0 時，ΔG = ΔH，所以 ΔH = +120 kJ mol<sup>−1</sup>。",
        // EN: At the crossing, ΔH = TΔS, so ΔS = ΔH ÷ T.
        "在相交點，ΔH = TΔS，所以 ΔS = ΔH ÷ T。",
      ],
      // EN: <div class="worked__math">Δ<i>H</i><sup>⦵</sup> = +120 <span class="unit">kJ mol-1</span> (intercept)</div><div class="worked__math">Δ<i>S</i><sup>⦵</sup> = Δ<i>H</i><sup>⦵</sup> ÷ <i>T</i> = 120 ÷ 800 = 0.150 <span class="unit">kJ K-1 mol-1</span> = <strong>+150 <span class="unit">J K-1 mol-1</span></strong></div><p>Check with the gradient: the line falls by 120 kJ over 800 K, gradient −0.150 = −ΔS.</p>
      solution: "<div class=\"worked__math\">Δ<i>H</i><sup>⦵</sup> = +120 <span class=\"unit\">kJ mol-1</span>（截距）</div><div class=\"worked__math\">Δ<i>S</i><sup>⦵</sup> = Δ<i>H</i><sup>⦵</sup> ÷ <i>T</i> = 120 ÷ 800 = 0.150 <span class=\"unit\">kJ K-1 mol-1</span> = <strong>+150 <span class=\"unit\">J K-1 mol-1</span></strong></div><p>用斜率驗算：直線在 800 K 內下降 120 kJ，斜率 −0.150 = −ΔS。</p>",
      misconception: {
        // EN (option A): The gradient of the line is −ΔS. The line goes down (gradient −0.150 kJ K<sup>−1</sup> mol<sup>−1</sup>), so ΔS is positive.
        "0": "直線的斜率是 −ΔS。直線向下（斜率 −0.150 kJ K<sup>−1</sup> mol<sup>−1</sup>），所以 ΔS 為正。",
        // EN (option B): The number is right in kJ K<sup>−1</sup> mol<sup>−1</sup>, but the unit given is J. Multiply by 1000.
        "1": "數值以 kJ K<sup>−1</sup> mol<sup>−1</sup> 計是對的，但給出的單位是 J。要乘以 1000。",
        // EN (option D): You divided T by ΔH. At ΔG = 0, ΔS = ΔH ÷ T.
        "3": "你把 T 除以 ΔH。在 ΔG = 0 時，ΔS = ΔH ÷ T。",
      },
    },

    // ── r1-4-q033 · short · challenge · AHL · Reactivity 1.4.3 · 3 marks
    "r1-4-q033": {
      // EN: <p>For the combustion of methane, ΔG<sup>⦵</sup> = −818 <span class="unit">kJ mol-1</span> at 298 K. Yet a mixture of methane and air can be kept at room temperature for years without reacting.</p><p>Explain these observations.</p>
      stem: "<p>甲烷燃燒在 298 K 時的 ΔG<sup>⦵</sup> = −818 <span class=\"unit\">kJ mol-1</span>。然而，甲烷和空氣的混合物可以在室溫下放置多年而不反應。</p><p>解釋 (explain) 這些觀察。</p>",
      hints: [
        // EN: What does the sign of ΔG tell you, and what does it not tell you?
        "ΔG 的正負號告訴你甚麼？又沒有告訴你甚麼？",
        // EN: Which quantity from Reactivity 2.2 controls the rate?
        "Reactivity 2.2 中的哪個量控制速率？",
      ],
      // EN: <p>ΔG<sup>⦵</sup> decides whether a reaction can happen by itself; activation energy decides how fast it happens. Methane combustion is spontaneous but has a high activation energy, so it is extremely slow at room temperature until a spark starts it.</p>
      solution: "<p>ΔG<sup>⦵</sup> 決定反應能否自行發生；活化能決定它發生得多快。甲烷燃燒是自發的，但活化能很高，所以在室溫下極其緩慢，直到有火花引發。</p>",
      // EN: <p>The large negative ΔG<sup>⦵</sup> shows the reaction is spontaneous: the products are strongly favoured. But ΔG says nothing about rate. The reaction has a high activation energy, so at room temperature very few collisions have enough energy to react and the rate is extremely slow. A spark or flame supplies the energy to overcome the activation energy, then the heat released keeps it going.</p>
      answer: "<p>很大的負值 ΔG<sup>⦵</sup> 顯示反應是自發的：非常有利於產物。但 ΔG 並沒有說明速率。反應的活化能很高，所以在室溫下，很少碰撞有足夠的能量引起反應，速率極慢。火花或火焰提供能量去克服活化能，之後釋出的熱令反應持續下去。</p>",
      markscheme: [
        // EN: Negative ΔG⦵ means the reaction is (thermodynamically) spontaneous / products favoured.
        "ΔG⦵ 為負，表示反應（在熱力學上）是自發的／有利於產物。",
        // EN: Spontaneity / ΔG does not determine the rate of reaction.
        "自發性／ΔG 並不決定反應速率。",
        // EN: High activation energy, so (almost) no collisions have E ≥ Ea at room temperature and the rate is negligible (until a spark supplies energy).
        "活化能很高，所以在室溫下（幾乎）沒有碰撞的 E ≥ Ea，速率可以忽略（直到火花提供能量）。",
      ],
    },

    // ── r1-4-q034 · numeric · challenge · AHL · Reactivity 1.4.3 · 2 marks
    "r1-4-q034": {
      // EN: <p>The reaction <span class="chem">C(s) + H2O(g) -> CO(g) + H2(g)</span> has ΔH<sup>⦵</sup> = +131.3 <span class="unit">kJ mol-1</span>. It becomes spontaneous above 981 K.</p><p>Calculate ΔS<sup>⦵</sup> for the reaction, in <span class="unit">J K-1 mol-1</span>.</p>
      stem: "<p>反應 <span class=\"chem\">C(s) + H2O(g) -> CO(g) + H2(g)</span> 的 ΔH<sup>⦵</sup> = +131.3 <span class=\"unit\">kJ mol-1</span>。它在 981 K 以上變成自發。</p><p>計算反應的 ΔS<sup>⦵</sup>，單位 <span class=\"unit\">J K-1 mol-1</span>。</p>",
      hints: [
        // EN: At 981 K, ΔG = 0, so ΔH = TΔS.
        "在 981 K 時，ΔG = 0，所以 ΔH = TΔS。",
        // EN: ΔS = 131 300 J mol<sup>−1</sup> ÷ 981 K.
        "ΔS = 131 300 J mol<sup>−1</sup> ÷ 981 K。",
      ],
      // EN: <div class="worked__math">At 981 K: 0 = Δ<i>H</i><sup>⦵</sup> − <i>T</i>Δ<i>S</i><sup>⦵</sup></div><div class="worked__math">Δ<i>S</i><sup>⦵</sup> = 131 300 ÷ 981 = <strong>+134 <span class="unit">J K-1 mol-1</span></strong></div><p>Positive, as it must be for a reaction that becomes spontaneous at <em>high</em> temperature with a positive ΔH. It also fits the moles of gas: 1 → 2.</p>
      solution: "<div class=\"worked__math\">在 981 K：0 = Δ<i>H</i><sup>⦵</sup> − <i>T</i>Δ<i>S</i><sup>⦵</sup></div><div class=\"worked__math\">Δ<i>S</i><sup>⦵</sup> = 131 300 ÷ 981 = <strong>+134 <span class=\"unit\">J K-1 mol-1</span></strong></div><p>為正，ΔH 為正而在<em>高</em>溫下變成自發的反應，必然如此。這也符合氣體的摩爾數：1 → 2。</p>",
    },

    // ── r1-4-q035 · mcq · foundation · AHL · Reactivity 1.4.4 · 1 mark
    "r1-4-q035": {
      // EN: <p>Which statement is correct for a reaction mixture <strong>at equilibrium</strong>?</p>
      stem: "<p>對<strong>處於平衡</strong>的反應混合物，以下哪項敘述正確？</p>",
      options: [
        // EN: ΔG<sup>⦵</sup> = 0
        "ΔG<sup>⦵</sup> = 0",
        // EN: ΔG = 0
        "ΔG = 0",
        // EN: K = 0
        "K = 0",
        // EN: Q = 0
        "Q = 0",
      ],
      hints: [
        // EN: As a reaction approaches equilibrium, ΔG becomes less negative.
        "反應趨向平衡時，ΔG 的負值會變小。",
        // EN: What value does ΔG reach when there is no further net change?
        "沒有進一步的淨變化時，ΔG 達到甚麼數值？",
      ],
      // EN: <p>As a reaction approaches equilibrium, ΔG becomes less negative and finally reaches zero. At equilibrium ΔG = 0 and Q = K. ΔG<sup>⦵</sup> is a constant for the reaction.</p>
      solution: "<p>反應趨向平衡時，ΔG 的負值變小，最後達到零。平衡時 ΔG = 0 而且 Q = K。ΔG<sup>⦵</sup> 則是反應的常數。</p>",
      misconception: {
        // EN (option A): ΔG<sup>⦵</sup> is a fixed value for the reaction at a given temperature. It is zero only if K = 1. It is ΔG for the actual mixture that becomes zero.
        "0": "ΔG<sup>⦵</sup> 在指定溫度下是反應的固定值。只有 K = 1 時它才是零。變成零的是實際混合物的 ΔG。",
        // EN (option C): K is never zero. At equilibrium Q equals K, which can be large or small.
        "2": "K 永遠不是零。平衡時 Q 等於 K，K 可以很大，也可以很小。",
        // EN (option D): Q = 0 would mean no products at all. At equilibrium, Q = K.
        "3": "Q = 0 表示完全沒有產物。平衡時，Q = K。",
      },
    },

    // ── r1-4-q036 · mcq · foundation · AHL · Reactivity 1.4.4 · 1 mark
    "r1-4-q036": {
      // EN: <p>A reaction has a negative ΔG<sup>⦵</sup> at 298 K. What can be deduced about its equilibrium constant, K, at 298 K?</p>
      stem: "<p>某反應在 298 K 時的 ΔG<sup>⦵</sup> 為負。關於它在 298 K 時的平衡常數 K，可以推斷 (deduce) 甚麼？</p>",
      options: [
        // EN: K &lt; 1
        "K &lt; 1",
        // EN: K = 1
        "K = 1",
        // EN: K &gt; 1
        "K &gt; 1",
        // EN: K is negative
        "K 是負數",
      ],
      hints: [
        // EN: Use ΔG<sup>⦵</sup> = −RT ln K.
        "使用 ΔG<sup>⦵</sup> = −RT ln K。",
        // EN: If ΔG<sup>⦵</sup> is negative, what is the sign of ln K?
        "如果 ΔG<sup>⦵</sup> 為負，ln K 的正負號是甚麼？",
      ],
      // EN: <p>ΔG<sup>⦵</sup> = −RT ln K. If ΔG<sup>⦵</sup> &lt; 0, then ln K &gt; 0, so K &gt; 1: products are favoured at equilibrium.</p>
      solution: "<p>ΔG<sup>⦵</sup> = −RT ln K。如果 ΔG<sup>⦵</sup> &lt; 0，則 ln K &gt; 0，所以 K &gt; 1：平衡時有利於產物。</p>",
      misconception: {
        // EN (option A): K &lt; 1 goes with a positive ΔG<sup>⦵</sup>. With ΔG<sup>⦵</sup> = −RT ln K, a negative ΔG<sup>⦵</sup> needs a positive ln K.
        "0": "K &lt; 1 對應的是正的 ΔG<sup>⦵</sup>。由 ΔG<sup>⦵</sup> = −RT ln K，負的 ΔG<sup>⦵</sup> 需要正的 ln K。",
        // EN (option B): K = 1 means ln K = 0, so ΔG<sup>⦵</sup> = 0.
        "1": "K = 1 表示 ln K = 0，所以 ΔG<sup>⦵</sup> = 0。",
        // EN (option D): K is a ratio of concentrations and is always positive. It is ln K that can be negative.
        "3": "K 是濃度的比值，永遠為正。可以是負數的是 ln K。",
      },
    },

    // ── r1-4-q037 · numeric · exam · AHL · Reactivity 1.4.4 · 2 marks
    "r1-4-q037": {
      // EN: <p>A reaction has ΔG<sup>⦵</sup> = −33.0 <span class="unit">kJ mol-1</span> at 298 K. Calculate the equilibrium constant, K, at 298 K.</p>
      stem: "<p>某反應在 298 K 時的 ΔG<sup>⦵</sup> = −33.0 <span class=\"unit\">kJ mol-1</span>。計算 298 K 時的平衡常數 K。</p>",
      hints: [
        // EN: Convert ΔG<sup>⦵</sup> to J mol<sup>−1</sup>: −33 000.
        "把 ΔG<sup>⦵</sup> 換算成 J mol<sup>−1</sup>：−33 000。",
        // EN: ln K = −ΔG<sup>⦵</sup> ÷ RT = 33 000 ÷ (8.31 × 298). Then K = e<sup>ln K</sup>.
        "ln K = −ΔG<sup>⦵</sup> ÷ RT = 33 000 ÷ (8.31 × 298)。然後 K = e<sup>ln K</sup>。",
      ],
      // EN: <div class="worked__math">ln <i>K</i> = −Δ<i>G</i><sup>⦵</sup> ÷ <i>RT</i> = 33 000 ÷ (8.31 × 298) = 13.33</div><div class="worked__math"><i>K</i> = e<sup>13.33</sup> = <strong>6.1 × 10<sup>5</sup></strong></div><p>A small error in ln K changes K a lot, because K is exponential. Keep all digits until the end.</p>
      solution: "<div class=\"worked__math\">ln <i>K</i> = −Δ<i>G</i><sup>⦵</sup> ÷ <i>RT</i> = 33 000 ÷ (8.31 × 298) = 13.33</div><div class=\"worked__math\"><i>K</i> = e<sup>13.33</sup> = <strong>6.1 × 10<sup>5</sup></strong></div><p>ln K 的小誤差會令 K 大幅改變，因為 K 是指數式的。保留所有位數，到最後才湊整。</p>",
    },

    // ── r1-4-q038 · numeric · exam · AHL · Reactivity 1.4.4 · 2 marks
    "r1-4-q038": {
      // EN: <p>At 700 K the equilibrium constant for a reaction is K = 4.0 × 10<sup>−3</sup>. Calculate ΔG<sup>⦵</sup> at 700 K, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>某反應在 700 K 時的平衡常數 K = 4.0 × 10<sup>−3</sup>。計算 700 K 時的 ΔG<sup>⦵</sup>，單位 <span class=\"unit\">kJ mol-1</span>。</p>",
      hints: [
        // EN: ΔG<sup>⦵</sup> = −RT ln K, with T = 700 K.
        "ΔG<sup>⦵</sup> = −RT ln K，T = 700 K。",
        // EN: ln(4.0 × 10<sup>−3</sup>) is negative, so ΔG<sup>⦵</sup> will be positive.
        "ln(4.0 × 10<sup>−3</sup>) 為負，所以 ΔG<sup>⦵</sup> 會是正的。",
      ],
      // EN: <div class="worked__math">Δ<i>G</i><sup>⦵</sup> = −8.31 × 700 × ln(4.0 × 10<sup>−3</sup>) = −8.31 × 700 × (−5.521)</div><div class="worked__math">Δ<i>G</i><sup>⦵</sup> = +32 118 J mol<sup>−1</sup> = <strong>+32.1 <span class="unit">kJ mol-1</span></strong></div><p>Positive, as expected for K &lt; 1: reactants are favoured.</p>
      solution: "<div class=\"worked__math\">Δ<i>G</i><sup>⦵</sup> = −8.31 × 700 × ln(4.0 × 10<sup>−3</sup>) = −8.31 × 700 × (−5.521)</div><div class=\"worked__math\">Δ<i>G</i><sup>⦵</sup> = +32 118 J mol<sup>−1</sup> = <strong>+32.1 <span class=\"unit\">kJ mol-1</span></strong></div><p>為正，K &lt; 1 時正是如此：有利於反應物。</p>",
    },

    // ── r1-4-q039 · mcq · exam · AHL · Reactivity 1.4.4 · 1 mark
    "r1-4-q039": {
      // EN: <p>For <span class="chem">N2O4(g) <=> 2NO2(g)</span>, ΔG<sup>⦵</sup> = +4.78 <span class="unit">kJ mol-1</span> at 298 K. What is K at 298 K?</p>
      stem: "<p><span class=\"chem\">N2O4(g) <=> 2NO2(g)</span> 在 298 K 時的 ΔG<sup>⦵</sup> = +4.78 <span class=\"unit\">kJ mol-1</span>。298 K 時的 K 是多少？</p>",
      options: [
        // EN: 0.145
        "0.145",
        // EN: 6.89
        "6.89",
        // EN: 0.998
        "0.998",
        // EN: 0.0117
        "0.0117",
      ],
      hints: [
        // EN: ln K = −4780 ÷ (8.31 × 298).
        "ln K = −4780 ÷ (8.31 × 298)。",
        // EN: Undo ln with e<sup>x</sup>.
        "用 e<sup>x</sup> 還原 ln。",
      ],
      // EN: <div class="worked__math">ln <i>K</i> = −4780 ÷ (8.31 × 298) = −1.930</div><div class="worked__math"><i>K</i> = e<sup>−1.930</sup> = <strong>0.145</strong></div><p>K is a little below 1, so at equilibrium both gases are present, with N<sub>2</sub>O<sub>4</sub> favoured under standard conditions.</p>
      solution: "<div class=\"worked__math\">ln <i>K</i> = −4780 ÷ (8.31 × 298) = −1.930</div><div class=\"worked__math\"><i>K</i> = e<sup>−1.930</sup> = <strong>0.145</strong></div><p>K 略小於 1，所以平衡時兩種氣體都有，而在標準條件下 N<sub>2</sub>O<sub>4</sub> 較佔優。</p>",
      misconception: {
        // EN (option B): You lost the minus sign in ln K = −ΔG<sup>⦵</sup> ÷ RT. A positive ΔG<sup>⦵</sup> must give K &lt; 1.
        "1": "你在 ln K = −ΔG<sup>⦵</sup> ÷ RT 中漏了負號。ΔG<sup>⦵</sup> 為正，必定得出 K &lt; 1。",
        // EN (option C): You used ΔG<sup>⦵</sup> in kJ with R in J. That makes ln K tiny, so K is almost 1 for every reaction. Use 4780 J mol<sup>−1</sup>.
        "2": "你把 ΔG<sup>⦵</sup> 用 kJ 而 R 用 J。這會令 ln K 極小，所以每個反應的 K 都幾乎是 1。要使用 4780 J mol<sup>−1</sup>。",
        // EN (option D): You used 10<sup>x</sup> instead of e<sup>x</sup>. The equation uses the natural logarithm, ln.
        "3": "你用了 10<sup>x</sup> 而不是 e<sup>x</sup>。公式使用自然對數 ln。",
      },
    },

    // ── r1-4-q040 · numeric · exam · AHL · Reactivity 1.4.4 · 2 marks
    "r1-4-q040": {
      // EN: <p>For <span class="chem">N2O4(g) <=> 2NO2(g)</span> at 298 K, ΔG<sup>⦵</sup> = +4.78 <span class="unit">kJ mol-1</span>. A mixture of the two gases has a reaction quotient Q = 0.010.</p><p>Calculate ΔG for this mixture, in <span class="unit">kJ mol-1</span>. Use the sign of your answer to decide the direction of net reaction.</p>
      stem: "<p><span class=\"chem\">N2O4(g) <=> 2NO2(g)</span> 在 298 K 時的 ΔG<sup>⦵</sup> = +4.78 <span class=\"unit\">kJ mol-1</span>。兩種氣體的某混合物，反應商 Q = 0.010。</p><p>計算這個混合物的 ΔG，單位 <span class=\"unit\">kJ mol-1</span>。由你答案的正負號，推斷 (deduce) 淨反應的方向。</p>",
      hints: [
        // EN: ΔG = ΔG<sup>⦵</sup> + RT ln Q. Work in J mol<sup>−1</sup>.
        "ΔG = ΔG<sup>⦵</sup> + RT ln Q。用 J mol<sup>−1</sup> 計算。",
        // EN: RT ln Q = 8.31 × 298 × ln 0.010 = −11 404 J mol<sup>−1</sup>.
        "RT ln Q = 8.31 × 298 × ln 0.010 = −11 404 J mol<sup>−1</sup>.",
      ],
      // EN: <div class="worked__math">Δ<i>G</i> = 4780 + 8.31 × 298 × ln 0.010 = 4780 − 11 404 = −6624 J mol<sup>−1</sup></div><div class="worked__math">Δ<i>G</i> = <strong>−6.6 <span class="unit">kJ mol-1</span></strong></div><p>ΔG is negative, so there is a net forward reaction: N<sub>2</sub>O<sub>4</sub> forms NO<sub>2</sub> until Q rises to K (0.145) and ΔG reaches zero.</p>
      solution: "<div class=\"worked__math\">Δ<i>G</i> = 4780 + 8.31 × 298 × ln 0.010 = 4780 − 11 404 = −6624 J mol<sup>−1</sup></div><div class=\"worked__math\">Δ<i>G</i> = <strong>−6.6 <span class=\"unit\">kJ mol-1</span></strong></div><p>ΔG 為負，所以有淨正向反應：N<sub>2</sub>O<sub>4</sub> 生成 NO<sub>2</sub>，直至 Q 升至 K (0.145) 而 ΔG 達到零。</p>",
    },

    // ── r1-4-q041 · short · challenge · AHL · Reactivity 1.4.4 · 3 marks
    "r1-4-q041": {
      // EN: <p>A reaction has ΔG<sup>⦵</sup> = +15.0 <span class="unit">kJ mol-1</span> at 298 K.</p><p>(a) Calculate K at 298 K. [2]</p><p>(b) Describe the composition of the equilibrium mixture. [1]</p>
      stem: "<p>某反應在 298 K 時的 ΔG<sup>⦵</sup> = +15.0 <span class=\"unit\">kJ mol-1</span>。</p><p>(a) 計算 298 K 時的 K。[2]</p><p>(b) 描述 (describe) 平衡混合物的組成。[1]</p>",
      hints: [
        // EN: Convert ΔG<sup>⦵</sup> to J before dividing by RT.
        "除以 RT 之前，先把 ΔG<sup>⦵</sup> 換算成 J。",
        // EN: K &lt; 1: which side of the equation is favoured?
        "K &lt; 1：方程式的哪一邊較佔優？",
      ],
      // EN: <div class="worked__math">ln <i>K</i> = −15 000 ÷ (8.31 × 298) = −6.057</div><div class="worked__math"><i>K</i> = e<sup>−6.057</sup> = <strong>2.3 × 10<sup>−3</sup></strong></div><p>A positive ΔG<sup>⦵</sup> gives K &lt; 1. The equilibrium mixture is mainly reactants. This answers the linking question with Reactivity 2.3: a positive ΔG<sup>⦵</sup> does not mean “no reaction”, only that little product is present at equilibrium.</p>
      solution: "<div class=\"worked__math\">ln <i>K</i> = −15 000 ÷ (8.31 × 298) = −6.057</div><div class=\"worked__math\"><i>K</i> = e<sup>−6.057</sup> = <strong>2.3 × 10<sup>−3</sup></strong></div><p>ΔG<sup>⦵</sup> 為正，K &lt; 1。平衡混合物主要是反應物。這回答了與 Reactivity 2.3 的連繫問題：ΔG<sup>⦵</sup> 為正，並不表示「沒有反應」，只是表示平衡時的產物很少。</p>",
      // EN: <p>(a) ln K = −15 000 ÷ (8.31 × 298) = −6.057, so K = e<sup>−6.057</sup> = 2.3 × 10<sup>−3</sup>.</p><p>(b) K is much less than 1, so the equilibrium mixture contains mostly reactants, with a small amount of products (not zero).</p>
      answer: "<p>(a) ln K = −15 000 ÷ (8.31 × 298) = −6.057，所以 K = e<sup>−6.057</sup> = 2.3 × 10<sup>−3</sup>。</p><p>(b) K 遠小於 1，所以平衡混合物大部分是反應物，只有少量產物（並非零）。</p>",
      markscheme: [
        // EN: M1: ln K = −15 000 ÷ (8.31 × 298) = −6.06 (ΔG⦵ in J).
        "M1：ln K = −15 000 ÷ (8.31 × 298) = −6.06（ΔG⦵ 用 J）。",
        // EN: M2: K = 2.3 × 10⁻³ (accept 2.34 × 10⁻³).
        "M2：K = 2.3 × 10⁻³（接受 2.34 × 10⁻³）。",
        // EN: M3: mostly reactants / position of equilibrium lies to the left, but some products present.
        "M3：大部分是反應物／平衡位置偏左，但有一些產物。",
      ],
    },

    // ── r1-4-q042 · mcq · challenge · AHL · Reactivity 1.4.4 · 1 mark
    "r1-4-q042": {
      // EN: <p>The equation for a reaction is doubled: every coefficient is multiplied by 2. How do ΔG<sup>⦵</sup> and K change for the doubled equation?</p>
      stem: "<p>某反應的方程式乘以 2：每個係數都乘以 2。加倍後的方程式，ΔG<sup>⦵</sup> 和 K 怎樣改變？</p>",
      options: [
        // EN: ΔG<sup>⦵</sup> doubles and K doubles.
        "ΔG<sup>⦵</sup> 加倍，K 也加倍。",
        // EN: ΔG<sup>⦵</sup> stays the same and K is squared.
        "ΔG<sup>⦵</sup> 不變，K 變成平方。",
        // EN: ΔG<sup>⦵</sup> doubles and K is squared.
        "ΔG<sup>⦵</sup> 加倍，K 變成平方。",
        // EN: Both stay the same, because the chemistry has not changed.
        "兩者都不變，因為化學沒有改變。",
      ],
      hints: [
        // EN: ΔG<sup>⦵</sup> behaves like ΔH when you multiply an equation.
        "方程式乘以某數時，ΔG<sup>⦵</sup> 的變化和 ΔH 一樣。",
        // EN: If ΔG<sup>⦵</sup> doubles, what happens to ln K? What is 2 ln K?
        "如果 ΔG<sup>⦵</sup> 加倍，ln K 會怎樣？2 ln K 是甚麼？",
      ],
      // EN: <p>ΔG<sup>⦵</sup> doubles, like ΔH. Then ln K doubles: 2 ln K = ln K<sup>2</sup>. So the new K is the square of the old K. This also follows from the K expression, where every power doubles.</p>
      solution: "<p>ΔG<sup>⦵</sup> 加倍，和 ΔH 一樣。於是 ln K 加倍：2 ln K = ln K<sup>2</sup>。所以新的 K 是舊 K 的平方。這也可以由 K 的表示式得出，因為每個指數都加倍。</p>",
      misconception: {
        // EN (option A): ΔG<sup>⦵</sup> = −RT ln K. Doubling ΔG<sup>⦵</sup> doubles ln K, and 2 ln K = ln(K<sup>2</sup>), so K is squared, not doubled.
        "0": "ΔG<sup>⦵</sup> = −RT ln K。ΔG<sup>⦵</sup> 加倍，ln K 加倍，而 2 ln K = ln(K<sup>2</sup>)，所以 K 是變成平方，不是加倍。",
        // EN (option B): ΔG<sup>⦵</sup> is per mole of the equation as written, like ΔH. Twice as many moles react, so it doubles.
        "1": "ΔG<sup>⦵</sup> 和 ΔH 一樣，是按所寫方程式的每摩爾計算的。反應的摩爾數是兩倍，所以它加倍。",
        // EN (option D): The values are tied to the equation as written. Doubling the amounts doubles ΔG<sup>⦵</sup> and changes the K expression (every power doubles).
        "3": "這些數值和所寫的方程式掛鈎。用量加倍會令 ΔG<sup>⦵</sup> 加倍，並改變 K 的表示式（每個指數都加倍）。",
      },
    },

    // ── r1-4-q043 · numeric · challenge · AHL · Reactivity 1.4.4 · 3 marks
    "r1-4-q043": {
      // EN: <p>For <span class="chem">2SO2(g) + O2(g) <=> 2SO3(g)</span>, ΔH<sup>⦵</sup> = −197.8 <span class="unit">kJ mol-1</span> and ΔS<sup>⦵</sup> = −188.0 <span class="unit">J K-1 mol-1</span>.</p><p>Calculate K at 800 K. Assume ΔH<sup>⦵</sup> and ΔS<sup>⦵</sup> do not change with temperature.</p>
      stem: "<p><span class=\"chem\">2SO2(g) + O2(g) <=> 2SO3(g)</span> 的 ΔH<sup>⦵</sup> = −197.8 <span class=\"unit\">kJ mol-1</span>，ΔS<sup>⦵</sup> = −188.0 <span class=\"unit\">J K-1 mol-1</span>。</p><p>計算 800 K 時的 K。假設 ΔH<sup>⦵</sup> 和 ΔS<sup>⦵</sup> 不隨溫度改變。</p>",
      hints: [
        // EN: First find ΔG<sup>⦵</sup> at 800 K with ΔG = ΔH − TΔS.
        "先用 ΔG = ΔH − TΔS 求 800 K 時的 ΔG<sup>⦵</sup>。",
        // EN: ΔG<sup>⦵</sup> = −47.4 kJ mol<sup>−1</sup>. Then ln K = 47 400 ÷ (8.31 × 800).
        "ΔG<sup>⦵</sup> = −47.4 kJ mol<sup>−1</sup>。然後 ln K = 47 400 ÷ (8.31 × 800)。",
      ],
      // EN: <div class="worked__math">Δ<i>G</i><sup>⦵</sup> = −197.8 − (800 × (−0.1880)) = −197.8 + 150.4 = −47.4 <span class="unit">kJ mol-1</span></div><div class="worked__math">ln <i>K</i> = 47 400 ÷ (8.31 × 800) = 7.130</div><div class="worked__math"><i>K</i> = e<sup>7.130</sup> = <strong>1.2 × 10<sup>3</sup></strong></div><p>At 298 K the same reaction has ΔG<sup>⦵</sup> = −141.8 kJ mol<sup>−1</sup> and an enormous K. Raising the temperature makes ΔG<sup>⦵</sup> less negative and K smaller, as expected for an exothermic reaction (Reactivity 2.3).</p>
      solution: "<div class=\"worked__math\">Δ<i>G</i><sup>⦵</sup> = −197.8 − (800 × (−0.1880)) = −197.8 + 150.4 = −47.4 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">ln <i>K</i> = 47 400 ÷ (8.31 × 800) = 7.130</div><div class=\"worked__math\"><i>K</i> = e<sup>7.130</sup> = <strong>1.2 × 10<sup>3</sup></strong></div><p>在 298 K 時，同一個反應的 ΔG<sup>⦵</sup> = −141.8 kJ mol<sup>−1</sup>，K 極大。升高溫度令 ΔG<sup>⦵</sup> 的負值變小，K 也變小，放熱反應正是如此（Reactivity 2.3）。</p>",
    },

  }
});
