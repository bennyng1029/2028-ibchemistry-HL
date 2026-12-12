/* r1-4 — ja question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'r1-4', {
  questions: {

    // ── r1-4-q001 · mcq · foundation · AHL · Reactivity 1.4.1 · 1 mark
    "r1-4-q001": {
      // EN: <p>One mole of a substance is compared in three states under the same conditions. Which statement about its entropy is correct?</p>
      stem: "<p>1 mol の物質を、同じ条件で 3 つの状態について比べます。そのエントロピーについて正しい記述はどれですか。</p>",
      options: [
        // EN: <i>S</i>(gas) &gt; <i>S</i>(liquid) &gt; <i>S</i>(solid)
        "<i>S</i>(gas) &gt; <i>S</i>(liquid) &gt; <i>S</i>(solid)",
        // EN: <i>S</i>(solid) &gt; <i>S</i>(liquid) &gt; <i>S</i>(gas)
        "<i>S</i>(solid) &gt; <i>S</i>(liquid) &gt; <i>S</i>(gas)",
        // EN: <i>S</i>(liquid) &gt; <i>S</i>(gas) &gt; <i>S</i>(solid)
        "<i>S</i>(liquid) &gt; <i>S</i>(gas) &gt; <i>S</i>(solid)",
        // EN: The entropy is the same in every state, because the amount of substance is the same.
        "物質量が同じなので、どの状態でもエントロピーは同じである。",
      ],
      hints: [
        // EN: Entropy measures how spread out matter and energy are.
        "エントロピーは、物質とエネルギーがどれだけ広がっているかを表します。",
        // EN: In which state can the particles move most freely and spread furthest?
        "粒子が最も自由に動き、最も遠くまで広がれるのはどの状態でしょうか。",
      ],
      // EN: <p>Gas particles move freely through the whole container, so a gas has the most ways to distribute its matter and energy. A liquid is next, and a solid, with particles in fixed positions, has the lowest entropy: <i>S</i>(gas) &gt; <i>S</i>(liquid) &gt; <i>S</i>(solid).</p>
      solution: "<p>気体の粒子は容器全体を自由に動くので、気体は物質とエネルギーを分配する方法が最も多くなります。次が液体で、粒子が決まった位置にある固体のエントロピーが最も小さくなります。<i>S</i>(気体) &gt; <i>S</i>(液体) &gt; <i>S</i>(固体)。</p>",
      misconception: {
        // EN (option B): This is the reverse. Particles in a solid are fixed in place, so matter and energy are least dispersed. Gas particles spread through the whole container.
        "1": "これは逆です。固体の粒子は位置が固定されているので、物質とエネルギーの分散が最も小さくなります。気体の粒子は容器全体に広がります。",
        // EN (option C): A liquid is more dispersed than a solid, but gas particles move freely and far apart, so a gas has the highest entropy.
        "2": "液体は固体より分散していますが、気体の粒子は自由に、遠く離れて動くので、エントロピーが最も大きいのは気体です。",
        // EN (option D): Entropy depends on how dispersed the particles and their energy are, not only on how many particles there are.
        "3": "エントロピーは、粒子の数だけでなく、粒子とそのエネルギーがどれだけ分散しているかで決まります。",
      },
    },

    // ── r1-4-q002 · mcq · foundation · AHL · Reactivity 1.4.1 · 1 mark
    "r1-4-q002": {
      // EN: <p>Which change has a <strong>negative</strong> entropy change, ΔS?</p>
      stem: "<p>エントロピー変化 ΔS が<strong>負</strong>になる変化はどれですか。</p>",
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
        "それぞれの式の両辺で、気体の物質量を数えましょう。",
        // EN: Look for the change where the moles of gas go down.
        "気体の物質量が減る変化を探します。",
      ],
      // EN: <p>In <span class="chem">2NO2(g) -> N2O4(g)</span>, 2 mol of gas become 1 mol of gas. Fewer gas particles means less dispersal of matter and energy, so ΔS is negative. The other three changes all increase the dispersal of matter.</p>
      solution: "<p><span class=\"chem\">2NO2(g) -> N2O4(g)</span> では、気体 2 mol が気体 1 mol になります。気体の粒子が減ると、物質とエネルギーの分散が小さくなるので、ΔS は負です。ほかの 3 つの変化は、どれも物質の分散が大きくなります。</p>",
      misconception: {
        // EN (option B): Dissolving spreads ions from a fixed lattice through the solution, so entropy usually increases.
        "1": "溶解では、固定された結晶格子から出たイオンが溶液中に広がるので、たいていエントロピーは増えます。",
        // EN (option C): Evaporation turns a liquid into a gas, which is a large increase in entropy.
        "2": "蒸発は液体が気体になる変化で、エントロピーは大きく増えます。",
        // EN (option D): A gas is produced from a solid (0 → 1 mol of gas), so entropy increases.
        "3": "固体から気体ができるので (気体は 0 → 1 mol)、エントロピーは増えます。",
      },
    },

    // ── r1-4-q003 · multi · foundation · AHL · Reactivity 1.4.1 · 1 mark
    "r1-4-q003": {
      // EN: <p>Select <strong>all</strong> the changes in which the entropy of the system increases.</p>
      stem: "<p>系のエントロピーが増える変化を<strong>すべて</strong>選びなさい。</p>",
      options: [
        // EN: Ice melting at 0 °C
        "0 °C で氷が融ける",
        // EN: <span class="chem">2H2(g) + O2(g) -> 2H2O(l)</span>
        "<span class=\"chem\">2H2(g) + O2(g) -> 2H2O(l)</span>",
        // EN: Sugar dissolving in water
        "砂糖が水に溶ける",
        // EN: <span class="chem">N2O4(g) -> 2NO2(g)</span>
        "<span class=\"chem\">N2O4(g) -> 2NO2(g)</span>",
        // EN: Steam condensing on a cold window
        "水蒸気が冷たい窓で凝縮する",
      ],
      hints: [
        // EN: Solid → liquid → gas increases entropy. Dissolving usually does too.
        "固体 → 液体 → 気体の変化では、エントロピーが増えます。溶解も、たいていそうです。",
        // EN: For reactions, compare the moles of gas on each side.
        "反応では、両辺の気体の物質量を比べましょう。",
      ],
      // EN: <p>Melting (solid → liquid), dissolving (particles spread through the solution) and <span class="chem">N2O4(g) -> 2NO2(g)</span> (1 → 2 mol of gas) all increase entropy. Forming liquid water from 3 mol of gas, and condensing steam, both decrease it.</p>
      solution: "<p>融解 (固体 → 液体)、溶解 (粒子が溶液中に広がる)、<span class=\"chem\">N2O4(g) -> 2NO2(g)</span> (気体 1 → 2 mol) では、いずれもエントロピーが増えます。気体 3 mol から液体の水ができる変化と、水蒸気の凝縮では、どちらも減ります。</p>",
      misconception: {
        // EN (option B): 3 mol of gas become a liquid, so the entropy of the system falls sharply.
        "1": "気体 3 mol が液体になるので、系のエントロピーは大きく減ります。",
        // EN (option E): Condensing turns a gas into a liquid, which decreases entropy.
        "4": "凝縮は気体が液体になる変化で、エントロピーは減ります。",
      },
    },

    // ── r1-4-q004 · short · foundation · AHL · Reactivity 1.4.1 · 2 marks
    "r1-4-q004": {
      // EN: <p>State what is meant by <strong>entropy</strong>, and explain why one mole of water vapour has a higher entropy than one mole of liquid water at the same temperature.</p>
      stem: "<p><strong>エントロピー</strong>とは何かを述べ、同じ温度で、水蒸気 1 mol の方が液体の水 1 mol よりエントロピーが大きい理由を説明しなさい。</p>",
      hints: [
        // EN: Use the guide’s key word: dispersal.
        "ガイドのキーワード「分散」を使いましょう。",
        // EN: Compare how far apart and how free the particles are in a gas and in a liquid.
        "気体と液体で、粒子がどれだけ離れていて、どれだけ自由に動くかを比べましょう。",
      ],
      // EN: <p>Entropy measures how dispersed matter and energy are. Gas molecules move freely through the whole volume, so their matter and energy are far more spread out than in a liquid. Higher dispersal means higher entropy.</p>
      solution: "<p>エントロピーは、物質とエネルギーがどれだけ分散しているかを表します。気体の分子は全体積を自由に動くので、物質とエネルギーは液体よりずっと広がっています。分散が大きいほど、エントロピーは大きくなります。</p>",
      // EN: <p>Entropy is a measure of the dispersal (or distribution) of matter and/or energy in a system. In water vapour the molecules move freely and are far apart, so there are many more ways to distribute the molecules and their energy than in the liquid, where they stay close together.</p>
      answer: "<p>エントロピーとは、系の中での物質やエネルギーの分散 (または分布) の度合いを表す量である。水蒸気では分子が自由に動き、互いに遠く離れているので、分子とそのエネルギーを分配する方法は、分子が近くにとどまっている液体よりずっと多くなる。</p>",
      markscheme: [
        // EN: Entropy: a measure of the dispersal / distribution of matter and/or energy (in a system). (“Disorder” alone is not enough.)
        "エントロピー：(系の中での) 物質やエネルギーの分散・分布の度合いを表す量。(「乱雑さ」だけでは不十分。)",
        // EN: Gas particles are further apart / move more freely, so matter and energy are more dispersed (more ways to distribute them) than in the liquid.
        "気体の粒子は互いに離れていて、より自由に動くので、液体より物質とエネルギーが分散している (分配する方法が多い)。",
      ],
    },

    // ── r1-4-q005 · mcq · exam · AHL · Reactivity 1.4.1 · 1 mark
    "r1-4-q005": {
      // EN: <p>Which reaction has the largest <strong>increase</strong> in entropy?</p>
      stem: "<p>エントロピーの<strong>増加</strong>が最も大きい反応はどれですか。</p>",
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
        "それぞれの反応で、気体の物質量の変化を求めましょう。",
        // EN: The largest increase in moles of gas gives the largest increase in entropy.
        "気体の物質量の増加が最も大きい反応が、エントロピーの増加も最も大きくなります。",
      ],
      // EN: <p>Moles of gas: A 0 → 2; B 0 → 1; C 2 → 2; D 1 → 1. Reaction A makes 2 mol of gas from a solid, so it has the largest increase in entropy.</p>
      solution: "<p>気体の物質量：A 0 → 2、B 0 → 1、C 2 → 2、D 1 → 1。反応 A は固体から気体 2 mol ができるので、エントロピーの増加が最も大きくなります。</p>",
      misconception: {
        // EN (option B): This does increase entropy, but only 1 mol of gas forms. Another reaction makes more gas from a solid.
        "1": "これもエントロピーは増えますが、できる気体は 1 mol だけです。固体からもっと多くの気体ができる反応があります。",
        // EN (option C): There are 2 mol of gas on each side, so the entropy change is small.
        "2": "両辺とも気体は 2 mol なので、エントロピー変化は小さくなります。",
        // EN (option D): 1 mol of gas becomes 1 mol of gas. The entropy change is close to zero.
        "3": "気体 1 mol が気体 1 mol になります。エントロピー変化は 0 に近くなります。",
      },
    },

    // ── r1-4-q006 · order · exam · AHL · Reactivity 1.4.1 · 2 marks
    "r1-4-q006": {
      // EN: <p>Put these reactions in order of their entropy change, ΔS, from the <strong>most negative</strong> to the <strong>most positive</strong>. Use the moles of gas; no data are needed.</p>
      stem: "<p>これらの反応を、エントロピー変化 ΔS が<strong>最も負</strong>のものから<strong>最も正</strong>のものへ並べなさい。気体の物質量を使います。データは必要ありません。</p>",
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
        "それぞれの反応で、気体の物質量の変化 Δn(気体) を書き出しましょう。",
        // EN: The values are −2, −1, 0, +1 and +2.
        "値は −2、−1、0、+1、+2 です。",
      ],
      // EN: <p>Δn(gas): <span class="chem">N2 + 3H2</span> −2; <span class="chem">2SO2 + O2</span> −1; <span class="chem">C + O2</span> 0; <span class="chem">CaCO3</span> +1; <span class="chem">NH4Cl</span> +2. The change in moles of gas sets the order of ΔS, from most negative to most positive.</p>
      solution: "<p>Δn(気体)：<span class=\"chem\">N2 + 3H2</span> は −2、<span class=\"chem\">2SO2 + O2</span> は −1、<span class=\"chem\">C + O2</span> は 0、<span class=\"chem\">CaCO3</span> は +1、<span class=\"chem\">NH4Cl</span> は +2。気体の物質量の変化で、最も負から最も正までの ΔS の順序が決まります。</p>",
    },

    // ── r1-4-q007 · short · exam · AHL · Reactivity 1.4.1 · 2 marks
    "r1-4-q007": {
      // EN: <p>Magnesium burns in oxygen: <span class="chem">2Mg(s) + O2(g) -> 2MgO(s)</span>.</p><p>Predict the sign of the entropy change of the system, and explain your answer.</p>
      stem: "<p>マグネシウムが酸素中で燃えます：<span class=\"chem\">2Mg(s) + O2(g) -> 2MgO(s)</span>。</p><p>系のエントロピー変化の符号を予測し、その理由を説明しなさい。</p>",
      hints: [
        // EN: Look at the state symbols.
        "状態記号を見ましょう。",
        // EN: What happens to the number of moles of gas?
        "気体の物質量はどうなるでしょうか。",
      ],
      // EN: <p>The only gas, <span class="chem">O2</span>, is used up and a solid forms. Moles of gas fall from 1 to 0, so the system becomes less dispersed: ΔS is negative. (Given data: ΔS<sup>⦵</sup> = −216.8 <span class="unit">J K-1 mol-1</span>.)</p>
      solution: "<p>唯一の気体である <span class=\"chem\">O2</span> が使われてなくなり、固体ができます。気体の物質量は 1 から 0 に減り、系の分散は小さくなるので、ΔS は負です。(与えられたデータ：ΔS<sup>⦵</sup> = −216.8 <span class=\"unit\">J K-1 mol-1</span>。)</p>",
      // EN: <p>ΔS is negative. One mole of gas is used up and only solids are formed (moles of gas 1 → 0), so matter and energy become less dispersed.</p>
      answer: "<p>ΔS は負である。気体 1 mol が使われ、固体だけができる (気体の物質量は 1 → 0)。したがって、物質とエネルギーの分散は小さくなる。</p>",
      markscheme: [
        // EN: Negative / entropy decreases.
        "負 / エントロピーは減る。",
        // EN: Gas (oxygen) is converted into a solid / the number of moles of gas decreases (from 1 to 0).
        "気体 (酸素) が固体に変わる / 気体の物質量が (1 から 0 に) 減る。",
      ],
    },

    // ── r1-4-q008 · mcq · challenge · AHL · Reactivity 1.4.1 · 1 mark
    "r1-4-q008": {
      // EN: <p>Why is the entropy of a perfect crystal at 0 K predicted to be zero?</p>
      stem: "<p>0 K の完全結晶のエントロピーが 0 と予測されるのはなぜですか。</p>",
      options: [
        // EN: The enthalpy of formation of every substance is zero at 0 K.
        "0 K では、どの物質の生成エンタルピーも 0 だから。",
        // EN: There is only one possible arrangement of the particles and their energy.
        "粒子とそのエネルギーの並べ方が 1 通りしかないから。",
        // EN: All the particles have turned into a gas of zero volume.
        "すべての粒子が、体積 0 の気体になっているから。",
        // EN: Entropy is only defined at 298 K, so it is taken as zero at any other temperature.
        "エントロピーは 298 K でしか定義されないので、ほかの温度では 0 とするから。",
      ],
      hints: [
        // EN: Entropy measures the number of ways matter and energy can be distributed.
        "エントロピーは、物質とエネルギーを分配する方法の数を表します。",
        // EN: In a perfect crystal at 0 K, can the particles or their energy be arranged in more than one way?
        "0 K の完全結晶では、粒子やそのエネルギーを 2 通り以上に並べることができるでしょうか。",
      ],
      // EN: <p>In a perfect crystal at 0 K every particle is in its single lattice position and has the lowest possible energy. There is only one way to arrange the particles and the energy, so nothing is dispersed and S = 0. This links to Structure 1.1.</p>
      solution: "<p>0 K の完全結晶では、すべての粒子が結晶格子の決まった 1 つの位置にあり、エネルギーは最も低くなっています。粒子とエネルギーの並べ方は 1 通りしかないので、何も分散しておらず、S = 0 です。これは Structure 1.1 につながります。</p>",
      misconception: {
        // EN (option A): Enthalpy and entropy are different quantities. A zero ΔH<sub>f</sub> is a convention for elements; it says nothing about dispersal.
        "0": "エンタルピーとエントロピーは別の量です。ΔH<sub>f</sub> が 0 というのは単体についての約束事で、分散については何も言っていません。",
        // EN (option C): At 0 K a substance is a solid with its particles fixed in place, not a gas.
        "2": "0 K では物質は粒子が固定された固体で、気体ではありません。",
        // EN (option D): Entropy has a value at every temperature. Tables use 298 K as a standard temperature, but entropy is not defined only there.
        "3": "エントロピーは、どの温度でも値をもちます。表では標準の温度として 298 K を使いますが、エントロピーがその温度でしか定義されないわけではありません。",
      },
    },

    // ── r1-4-q009 · mcq · challenge · AHL · Reactivity 1.4.1 · 1 mark
    "r1-4-q009": {
      // EN: <p>A student says: “The standard entropy of <span class="chem">O2(g)</span> is zero, because it is an element in its standard state.” Which statement correctly answers the student?</p>
      stem: "<p>ある生徒が「<span class=\"chem\">O2(g)</span> の標準エントロピーは、標準状態の単体なので 0 である」と言いました。この生徒に正しく答えているのはどの記述ですか。</p>",
      options: [
        // EN: The student is right: elements in their standard states have S<sup>⦵</sup> = 0 and ΔH<sub>f</sub><sup>⦵</sup> = 0.
        "生徒は正しい。標準状態の単体では S<sup>⦵</sup> = 0、ΔH<sub>f</sub><sup>⦵</sup> = 0 である。",
        // EN: The student is wrong: only solid elements have S<sup>⦵</sup> = 0.
        "生徒は間違い。S<sup>⦵</sup> = 0 になるのは固体の単体だけである。",
        // EN: The student is wrong: S<sup>⦵</sup> is an absolute value for the substance itself and is positive for every substance at 298 K.
        "生徒は間違い。S<sup>⦵</sup> は物質そのものの絶対的な値で、298 K ではどの物質でも正である。",
        // EN: The student is right for gases, because gas molecules are already fully dispersed.
        "生徒は気体については正しい。気体分子はすでに完全に分散しているから。",
      ],
      hints: [
        // EN: Is S<sup>⦵</sup> a change, like ΔH<sub>f</sub><sup>⦵</sup>, or a value for the substance itself?
        "S<sup>⦵</sup> は ΔH<sub>f</sub><sup>⦵</sup> のような変化でしょうか。それとも物質そのものの値でしょうか。",
        // EN: When would a substance have zero entropy?
        "物質のエントロピーが 0 になるのはどんなときでしょうか。",
      ],
      // EN: <p>S<sup>⦵</sup> is the absolute entropy of one mole of the substance. Above 0 K every substance has some dispersal of matter and energy, so S<sup>⦵</sup> is positive. For <span class="chem">O2(g)</span> it is about 205 <span class="unit">J K-1 mol-1</span>. Forgetting this is a classic error when calculating ΔS<sup>⦵</sup>.</p>
      solution: "<p>S<sup>⦵</sup> は、物質 1 mol の絶対エントロピーです。0 K より高い温度では、どの物質でも物質とエネルギーがいくらか分散しているので、S<sup>⦵</sup> は正です。<span class=\"chem\">O2(g)</span> では約 205 <span class=\"unit\">J K-1 mol-1</span> です。これを忘れるのは、ΔS<sup>⦵</sup> を計算するときの典型的なミスです。</p>",
      misconception: {
        // EN (option A): ΔH<sub>f</sub><sup>⦵</sup> is a change measured from the elements, so it is zero for them. S<sup>⦵</sup> is not a change: it measures the dispersal in the substance itself.
        "0": "ΔH<sub>f</sub><sup>⦵</sup> は単体を基準にして測る変化なので、単体では 0 になります。S<sup>⦵</sup> は変化ではなく、物質そのものの分散の度合いを表します。",
        // EN (option B): Solid elements also have positive standard entropies at 298 K (for example graphite, 5.7 <span class="unit">J K-1 mol-1</span>). Only a perfect crystal at 0 K has zero entropy.
        "1": "固体の単体も、298 K では標準エントロピーが正です (たとえば黒鉛は 5.7 <span class=\"unit\">J K-1 mol-1</span>)。エントロピーが 0 になるのは、0 K の完全結晶だけです。",
        // EN (option D): Gases have the <em>highest</em> entropies, not zero. Being dispersed means high entropy.
        "3": "気体のエントロピーは 0 ではなく、<em>最も大きい</em>値です。分散しているということは、エントロピーが大きいということです。",
      },
    },

    // ── r1-4-q010 · numeric · foundation · AHL · Reactivity 1.4.1 · 1 mark
    "r1-4-q010": {
      // EN: <p>Calculate the standard entropy change, in <span class="unit">J K-1 mol-1</span>, for the vaporization of water: <span class="chem">H2O(l) -> H2O(g)</span>.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Substance</th><th scope="col" class="num">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope="row"><span class="chem">H2O(l)</span></th><td class="num">70.0</td></tr><tr><th scope="row"><span class="chem">H2O(g)</span></th><td class="num">188.8</td></tr></tbody></table></div>
      stem: "<p>水の蒸発 <span class=\"chem\">H2O(l) -> H2O(g)</span> の標準エントロピー変化を、<span class=\"unit\">J K-1 mol-1</span> で計算しなさい。</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">物質</th><th scope=\"col\" class=\"num\">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope=\"row\"><span class=\"chem\">H2O(l)</span></th><td class=\"num\">70.0</td></tr><tr><th scope=\"row\"><span class=\"chem\">H2O(g)</span></th><td class=\"num\">188.8</td></tr></tbody></table></div>",
      hints: [
        // EN: ΔS<sup>⦵</sup> = S<sup>⦵</sup>(products) − S<sup>⦵</sup>(reactants).
        "ΔS<sup>⦵</sup> = S<sup>⦵</sup>(生成物) − S<sup>⦵</sup>(反応物)。",
        // EN: 188.8 − 70.0. Should the answer be positive or negative?
        "188.8 − 70.0。答えは正でしょうか、負でしょうか。",
      ],
      // EN: <div class="worked__math">Δ<i>S</i><sup>⦵</sup> = 188.8 − 70.0 = <strong>+118.8 <span class="unit">J K-1 mol-1</span></strong></div><p>Positive, as expected when a liquid turns into a gas.</p>
      solution: "<div class=\"worked__math\">Δ<i>S</i><sup>⦵</sup> = 188.8 − 70.0 = <strong>+118.8 <span class=\"unit\">J K-1 mol-1</span></strong></div><p>液体が気体になるときの予想どおり、正です。</p>",
    },

    // ── r1-4-q011 · mcq · foundation · AHL · Reactivity 1.4.1 · 1 mark
    "r1-4-q011": {
      // EN: <p>Which expression gives ΔS<sup>⦵</sup> for <span class="chem">N2(g) + 3H2(g) -> 2NH3(g)</span>?</p>
      stem: "<p><span class=\"chem\">N2(g) + 3H2(g) -> 2NH3(g)</span> の ΔS<sup>⦵</sup> を表す式はどれですか。</p>",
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
        "生成物から反応物を引きます。",
        // EN: Multiply each S<sup>⦵</sup> by its coefficient, and include the elements.
        "それぞれの S<sup>⦵</sup> に係数をかけ、単体も含めます。",
      ],
      // EN: <p>Δ<i>S</i><sup>⦵</sup> = ΣS<sup>⦵</sup>(products) − ΣS<sup>⦵</sup>(reactants) = 2S<sup>⦵</sup>(NH<sub>3</sub>) − [S<sup>⦵</sup>(N<sub>2</sub>) + 3S<sup>⦵</sup>(H<sub>2</sub>)]. Every term is multiplied by its coefficient, and the elements are included because their S<sup>⦵</sup> is not zero.</p>
      solution: "<p>Δ<i>S</i><sup>⦵</sup> = ΣS<sup>⦵</sup>(生成物) − ΣS<sup>⦵</sup>(反応物) = 2S<sup>⦵</sup>(NH<sub>3</sub>) − [S<sup>⦵</sup>(N<sub>2</sub>) + 3S<sup>⦵</sup>(H<sub>2</sub>)]。どの項にも係数をかけます。また、単体の S<sup>⦵</sup> は 0 ではないので、単体も含めます。</p>",
      misconception: {
        // EN (option B): The coefficients are missing. S<sup>⦵</sup> is per mole, so each value must be multiplied by the number of moles in the equation.
        "1": "係数が抜けています。S<sup>⦵</sup> は 1 mol あたりの値なので、式中の物質量をかける必要があります。",
        // EN (option C): This is reactants minus products, which gives the right size but the wrong sign.
        "2": "これは反応物から生成物を引いた式で、大きさは正しくても符号が逆になります。",
        // EN (option D): This treats the elements as having zero entropy. Elements have positive standard entropies, so they must be included.
        "3": "これは単体のエントロピーを 0 としています。単体の標準エントロピーは正なので、含める必要があります。",
      },
    },

    // ── r1-4-q012 · numeric · exam · AHL · Reactivity 1.4.1 · 2 marks
    "r1-4-q012": {
      // EN: <p>Calculate ΔS<sup>⦵</sup>, in <span class="unit">J K-1 mol-1</span>, for <span class="chem">2SO2(g) + O2(g) -> 2SO3(g)</span>.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Substance</th><th scope="col" class="num">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope="row"><span class="chem">SO2(g)</span></th><td class="num">248.2</td></tr><tr><th scope="row"><span class="chem">O2(g)</span></th><td class="num">205.2</td></tr><tr><th scope="row"><span class="chem">SO3(g)</span></th><td class="num">256.8</td></tr></tbody></table></div>
      stem: "<p><span class=\"chem\">2SO2(g) + O2(g) -> 2SO3(g)</span> の ΔS<sup>⦵</sup> を <span class=\"unit\">J K-1 mol-1</span> で計算しなさい。</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">物質</th><th scope=\"col\" class=\"num\">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope=\"row\"><span class=\"chem\">SO2(g)</span></th><td class=\"num\">248.2</td></tr><tr><th scope=\"row\"><span class=\"chem\">O2(g)</span></th><td class=\"num\">205.2</td></tr><tr><th scope=\"row\"><span class=\"chem\">SO3(g)</span></th><td class=\"num\">256.8</td></tr></tbody></table></div>",
      hints: [
        // EN: Multiply each value by its coefficient: two of SO<sub>2</sub> and two of SO<sub>3</sub>.
        "それぞれの値に係数をかけます。SO<sub>2</sub> が 2 つ、SO<sub>3</sub> が 2 つです。",
        // EN: Products: 2(256.8). Reactants: 2(248.2) + 205.2.
        "生成物：2(256.8)。反応物：2(248.2) + 205.2。",
      ],
      // EN: <div class="worked__math">ΣS<sup>⦵</sup>(products) = 2(256.8) = 513.6</div><div class="worked__math">ΣS<sup>⦵</sup>(reactants) = 2(248.2) + 205.2 = 701.6</div><div class="worked__math">Δ<i>S</i><sup>⦵</sup> = 513.6 − 701.6 = <strong>−188.0 <span class="unit">J K-1 mol-1</span></strong></div><p>Negative: 3 mol of gas become 2 mol of gas.</p>
      solution: "<div class=\"worked__math\">ΣS<sup>⦵</sup>(生成物) = 2(256.8) = 513.6</div><div class=\"worked__math\">ΣS<sup>⦵</sup>(反応物) = 2(248.2) + 205.2 = 701.6</div><div class=\"worked__math\">Δ<i>S</i><sup>⦵</sup> = 513.6 − 701.6 = <strong>−188.0 <span class=\"unit\">J K-1 mol-1</span></strong></div><p>負です。気体 3 mol が気体 2 mol になります。</p>",
    },

    // ── r1-4-q013 · numeric · exam · AHL · Reactivity 1.4.1 · 2 marks
    "r1-4-q013": {
      // EN: <p>Calculate ΔS<sup>⦵</sup>, in <span class="unit">J K-1 mol-1</span>, for the complete combustion of methane: <span class="chem">CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)</span>.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Substance</th><th scope="col" class="num">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope="row"><span class="chem">CH4(g)</span></th><td class="num">186.3</td></tr><tr><th scope="row"><span class="chem">O2(g)</span></th><td class="num">205.2</td></tr><tr><th scope="row"><span class="chem">CO2(g)</span></th><td class="num">213.8</td></tr><tr><th scope="row"><span class="chem">H2O(l)</span></th><td class="num">70.0</td></tr></tbody></table></div>
      stem: "<p>メタンの完全燃焼 <span class=\"chem\">CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)</span> の ΔS<sup>⦵</sup> を <span class=\"unit\">J K-1 mol-1</span> で計算しなさい。</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">物質</th><th scope=\"col\" class=\"num\">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope=\"row\"><span class=\"chem\">CH4(g)</span></th><td class=\"num\">186.3</td></tr><tr><th scope=\"row\"><span class=\"chem\">O2(g)</span></th><td class=\"num\">205.2</td></tr><tr><th scope=\"row\"><span class=\"chem\">CO2(g)</span></th><td class=\"num\">213.8</td></tr><tr><th scope=\"row\"><span class=\"chem\">H2O(l)</span></th><td class=\"num\">70.0</td></tr></tbody></table></div>",
      hints: [
        // EN: Check the state of water: use the value for H<sub>2</sub>O(l).
        "水の状態を確認し、H<sub>2</sub>O(l) の値を使います。",
        // EN: Products: 213.8 + 2(70.0). Reactants: 186.3 + 2(205.2).
        "生成物：213.8 + 2(70.0)。反応物：186.3 + 2(205.2)。",
      ],
      // EN: <div class="worked__math">ΣS<sup>⦵</sup>(products) = 213.8 + 2(70.0) = 353.8</div><div class="worked__math">ΣS<sup>⦵</sup>(reactants) = 186.3 + 2(205.2) = 596.7</div><div class="worked__math">Δ<i>S</i><sup>⦵</sup> = 353.8 − 596.7 = <strong>−242.9 <span class="unit">J K-1 mol-1</span></strong></div><p>Strongly negative: 3 mol of gas become 1 mol of gas and a liquid.</p>
      solution: "<div class=\"worked__math\">ΣS<sup>⦵</sup>(生成物) = 213.8 + 2(70.0) = 353.8</div><div class=\"worked__math\">ΣS<sup>⦵</sup>(反応物) = 186.3 + 2(205.2) = 596.7</div><div class=\"worked__math\">Δ<i>S</i><sup>⦵</sup> = 353.8 − 596.7 = <strong>−242.9 <span class=\"unit\">J K-1 mol-1</span></strong></div><p>大きな負の値です。気体 3 mol が気体 1 mol と液体になります。</p>",
    },

    // ── r1-4-q014 · mcq · exam · AHL · Reactivity 1.4.1 · 1 mark
    "r1-4-q014": {
      // EN: <p>What is ΔS<sup>⦵</sup>, in <span class="unit">J K-1 mol-1</span>, for <span class="chem">N2(g) + 3H2(g) -> 2NH3(g)</span>?</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Substance</th><th scope="col" class="num">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope="row"><span class="chem">N2(g)</span></th><td class="num">191.6</td></tr><tr><th scope="row"><span class="chem">H2(g)</span></th><td class="num">130.7</td></tr><tr><th scope="row"><span class="chem">NH3(g)</span></th><td class="num">192.8</td></tr></tbody></table></div>
      stem: "<p><span class=\"chem\">N2(g) + 3H2(g) -> 2NH3(g)</span> の ΔS<sup>⦵</sup> は、<span class=\"unit\">J K-1 mol-1</span> でいくらですか。</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">物質</th><th scope=\"col\" class=\"num\">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope=\"row\"><span class=\"chem\">N2(g)</span></th><td class=\"num\">191.6</td></tr><tr><th scope=\"row\"><span class=\"chem\">H2(g)</span></th><td class=\"num\">130.7</td></tr><tr><th scope=\"row\"><span class=\"chem\">NH3(g)</span></th><td class=\"num\">192.8</td></tr></tbody></table></div>",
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
        "生成物から反応物を引き、それぞれに係数をかけます。",
        // EN: Predict the sign from the moles of gas before you calculate.
        "計算する前に、気体の物質量から符号を予測しましょう。",
      ],
      // EN: <div class="worked__math">Δ<i>S</i><sup>⦵</sup> = 2(192.8) − [191.6 + 3(130.7)] = 385.6 − 583.7 = <strong>−198.1 <span class="unit">J K-1 mol-1</span></strong></div>
      solution: "<div class=\"worked__math\">Δ<i>S</i><sup>⦵</sup> = 2(192.8) − [191.6 + 3(130.7)] = 385.6 − 583.7 = <strong>−198.1 <span class=\"unit\">J K-1 mol-1</span></strong></div>",
      misconception: {
        // EN (option B): Right size, wrong sign: you subtracted products from reactants. Moles of gas fall from 4 to 2, so ΔS must be negative.
        "1": "大きさは正しいのですが、符号が逆です。生成物から反応物を引いてしまっています。気体の物質量は 4 から 2 に減るので、ΔS は負になるはずです。",
        // EN (option C): You left out the coefficients. There are 2 mol of NH<sub>3</sub> and 3 mol of H<sub>2</sub> in the equation.
        "2": "係数が抜けています。式には NH<sub>3</sub> が 2 mol、H<sub>2</sub> が 3 mol あります。",
        // EN (option D): You treated the elements N<sub>2</sub> and H<sub>2</sub> as having zero entropy. Their S<sup>⦵</sup> values are positive and must be subtracted.
        "3": "単体の N<sub>2</sub> と H<sub>2</sub> のエントロピーを 0 としています。これらの S<sup>⦵</sup> は正で、引く必要があります。",
      },
    },

    // ── r1-4-q015 · numeric · challenge · AHL · Reactivity 1.4.1 · 2 marks
    "r1-4-q015": {
      // EN: <p>For the hydrogenation of ethene, <span class="chem">C2H4(g) + H2(g) -> C2H6(g)</span>, ΔS<sup>⦵</sup> = −120.8 <span class="unit">J K-1 mol-1</span>.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Substance</th><th scope="col" class="num">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope="row"><span class="chem">C2H4(g)</span></th><td class="num">219.3</td></tr><tr><th scope="row"><span class="chem">H2(g)</span></th><td class="num">130.7</td></tr></tbody></table></div><p>Calculate the standard entropy, S<sup>⦵</sup>, of ethane, in <span class="unit">J K-1 mol-1</span>.</p>
      stem: "<p>エテンの水素化 <span class=\"chem\">C2H4(g) + H2(g) -> C2H6(g)</span> では、ΔS<sup>⦵</sup> = −120.8 <span class=\"unit\">J K-1 mol-1</span> です。</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">物質</th><th scope=\"col\" class=\"num\">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope=\"row\"><span class=\"chem\">C2H4(g)</span></th><td class=\"num\">219.3</td></tr><tr><th scope=\"row\"><span class=\"chem\">H2(g)</span></th><td class=\"num\">130.7</td></tr></tbody></table></div><p>エタンの標準エントロピー S<sup>⦵</sup> を、<span class=\"unit\">J K-1 mol-1</span> で計算しなさい。</p>",
      hints: [
        // EN: Write the usual equation: ΔS<sup>⦵</sup> = S<sup>⦵</sup>(C<sub>2</sub>H<sub>6</sub>) − [S<sup>⦵</sup>(C<sub>2</sub>H<sub>4</sub>) + S<sup>⦵</sup>(H<sub>2</sub>)].
        "いつもの式を書きます。ΔS<sup>⦵</sup> = S<sup>⦵</sup>(C<sub>2</sub>H<sub>6</sub>) − [S<sup>⦵</sup>(C<sub>2</sub>H<sub>4</sub>) + S<sup>⦵</sup>(H<sub>2</sub>)]。",
        // EN: Rearrange: S<sup>⦵</sup>(C<sub>2</sub>H<sub>6</sub>) = ΔS<sup>⦵</sup> + 219.3 + 130.7.
        "式を変形します。S<sup>⦵</sup>(C<sub>2</sub>H<sub>6</sub>) = ΔS<sup>⦵</sup> + 219.3 + 130.7。",
      ],
      // EN: <div class="worked__math">−120.8 = S<sup>⦵</sup>(C<sub>2</sub>H<sub>6</sub>) − (219.3 + 130.7)</div><div class="worked__math">S<sup>⦵</sup>(C<sub>2</sub>H<sub>6</sub>) = −120.8 + 350.0 = <strong>229.2 <span class="unit">J K-1 mol-1</span></strong></div><p>Check: a standard entropy is always positive, and a single gas has a value of a few hundred <span class="unit">J K-1 mol-1</span>.</p>
      solution: "<div class=\"worked__math\">−120.8 = S<sup>⦵</sup>(C<sub>2</sub>H<sub>6</sub>) − (219.3 + 130.7)</div><div class=\"worked__math\">S<sup>⦵</sup>(C<sub>2</sub>H<sub>6</sub>) = −120.8 + 350.0 = <strong>229.2 <span class=\"unit\">J K-1 mol-1</span></strong></div><p>確認：標準エントロピーは常に正で、気体 1 種類の値は数百 <span class=\"unit\">J K-1 mol-1</span> です。</p>",
    },

    // ── r1-4-q016 · short · challenge · AHL · Reactivity 1.4.1 · 3 marks
    "r1-4-q016": {
      // EN: <p>Consider the reaction <span class="chem">H2(g) + Cl2(g) -> 2HCl(g)</span>.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Substance</th><th scope="col" class="num">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope="row"><span class="chem">H2(g)</span></th><td class="num">130.7</td></tr><tr><th scope="row"><span class="chem">Cl2(g)</span></th><td class="num">223.1</td></tr><tr><th scope="row"><span class="chem">HCl(g)</span></th><td class="num">186.9</td></tr></tbody></table></div><p>(a) Calculate ΔS<sup>⦵</sup>. [2]</p><p>(b) Explain why the value is much smaller than for most reactions that produce gases. [1]</p>
      stem: "<p>反応 <span class=\"chem\">H2(g) + Cl2(g) -> 2HCl(g)</span> について考えます。</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">物質</th><th scope=\"col\" class=\"num\">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope=\"row\"><span class=\"chem\">H2(g)</span></th><td class=\"num\">130.7</td></tr><tr><th scope=\"row\"><span class=\"chem\">Cl2(g)</span></th><td class=\"num\">223.1</td></tr><tr><th scope=\"row\"><span class=\"chem\">HCl(g)</span></th><td class=\"num\">186.9</td></tr></tbody></table></div><p>(a) ΔS<sup>⦵</sup> を計算しなさい。[2]</p><p>(b) 気体ができるほとんどの反応に比べて、この値がはるかに小さい理由を説明しなさい。[1]</p>",
      hints: [
        // EN: Remember the 2 in front of HCl, and include both elements.
        "HCl の前の 2 を忘れずに、単体も両方含めましょう。",
        // EN: Count the moles of gas on each side for part (b).
        "(b) では、両辺の気体の物質量を数えましょう。",
      ],
      // EN: <div class="worked__math">Δ<i>S</i><sup>⦵</sup> = 2(186.9) − (130.7 + 223.1) = 373.8 − 353.8 = <strong>+20.0 <span class="unit">J K-1 mol-1</span></strong></div><p>The moles of gas stay the same (2 → 2), so ΔS<sup>⦵</sup> is small. Its sign could not have been predicted reliably without data.</p>
      solution: "<div class=\"worked__math\">Δ<i>S</i><sup>⦵</sup> = 2(186.9) − (130.7 + 223.1) = 373.8 − 353.8 = <strong>+20.0 <span class=\"unit\">J K-1 mol-1</span></strong></div><p>気体の物質量が変わらない (2 → 2) ので、ΔS<sup>⦵</sup> は小さくなります。データがなければ、その符号を確実に予測することはできません。</p>",
      // EN: <p>(a) ΔS<sup>⦵</sup> = 2(186.9) − (130.7 + 223.1) = 373.8 − 353.8 = +20.0 J K<sup>−1</sup> mol<sup>−1</sup>.</p><p>(b) There are 2 mol of gas on each side, so the number of moles of gas does not change and the dispersal of matter hardly changes.</p>
      answer: "<p>(a) ΔS<sup>⦵</sup> = 2(186.9) − (130.7 + 223.1) = 373.8 − 353.8 = +20.0 J K<sup>−1</sup> mol<sup>−1</sup>。</p><p>(b) 両辺とも気体は 2 mol なので、気体の物質量は変わらず、物質の分散もほとんど変わらない。</p>",
      markscheme: [
        // EN: M1: products 2 × 186.9 = 373.8 AND reactants 130.7 + 223.1 = 353.8 (coefficients used, elements included).
        "M1：生成物 2 × 186.9 = 373.8、かつ反応物 130.7 + 223.1 = 353.8 (係数を使い、単体を含める)。",
        // EN: M2: ΔS⦵ = +20.0 J K⁻¹ mol⁻¹ (sign needed).
        "M2：ΔS⦵ = +20.0 J K⁻¹ mol⁻¹ (符号が必要)。",
        // EN: M3: no change in the number of moles of gas (2 → 2), so little change in dispersal.
        "M3：気体の物質量が変わらない (2 → 2) ので、分散の変化が小さい。",
      ],
    },

    // ── r1-4-q017 · mcq · foundation · AHL · Reactivity 1.4.2 · 1 mark
    "r1-4-q017": {
      // EN: <p>A student is using Δ<i>G</i><sup>⦵</sup> = Δ<i>H</i><sup>⦵</sup> − <i>T</i>Δ<i>S</i><sup>⦵</sup> with ΔH<sup>⦵</sup> in <span class="unit">kJ mol-1</span> and ΔS<sup>⦵</sup> in <span class="unit">J K-1 mol-1</span>. What must the student do to get ΔG<sup>⦵</sup> in <span class="unit">kJ mol-1</span>?</p>
      stem: "<p>ある生徒が、ΔH<sup>⦵</sup> を <span class=\"unit\">kJ mol-1</span>、ΔS<sup>⦵</sup> を <span class=\"unit\">J K-1 mol-1</span> として、Δ<i>G</i><sup>⦵</sup> = Δ<i>H</i><sup>⦵</sup> − <i>T</i>Δ<i>S</i><sup>⦵</sup> を使っています。ΔG<sup>⦵</sup> を <span class=\"unit\">kJ mol-1</span> で得るには、何をしなければなりませんか。</p>",
      options: [
        // EN: Multiply ΔS<sup>⦵</sup> by 1000 before multiplying by T.
        "T をかける前に、ΔS<sup>⦵</sup> に 1000 をかける。",
        // EN: Use the temperature in °C instead of K.
        "K ではなく °C の温度を使う。",
        // EN: Nothing: the units already match.
        "何もしなくてよい。単位はすでにそろっている。",
        // EN: Divide ΔS<sup>⦵</sup> by 1000 before multiplying by T.
        "T をかける前に、ΔS<sup>⦵</sup> を 1000 で割る。",
      ],
      hints: [
        // EN: How many J are in 1 kJ?
        "1 kJ は何 J でしょうか。",
        // EN: Change the J in ΔS to kJ so that TΔS and ΔH have the same unit.
        "TΔS と ΔH の単位がそろうように、ΔS の J を kJ に換算しましょう。",
      ],
      // EN: <p>ΔS<sup>⦵</sup> in J K<sup>−1</sup> mol<sup>−1</sup> ÷ 1000 gives kJ K<sup>−1</sup> mol<sup>−1</sup>. Then TΔS<sup>⦵</sup> is in kJ mol<sup>−1</sup>, the same unit as ΔH<sup>⦵</sup>. T is always in kelvin.</p>
      solution: "<p>J K<sup>−1</sup> mol<sup>−1</sup> で表した ΔS<sup>⦵</sup> を 1000 で割ると、kJ K<sup>−1</sup> mol<sup>−1</sup> になります。すると TΔS<sup>⦵</sup> は kJ mol<sup>−1</sup> になり、ΔH<sup>⦵</sup> と単位がそろいます。T はいつもケルビンで表します。</p>",
      misconception: {
        // EN (option A): That makes the mismatch worse. 1 J = 0.001 kJ, so a value in J becomes smaller when converted to kJ.
        "0": "これでは単位のずれがさらに大きくなります。1 J = 0.001 kJ なので、J で表した値は kJ に換算すると小さくなります。",
        // EN (option B): T must be the absolute temperature in kelvin. Using °C gives a wrong value of TΔS.
        "1": "T は、ケルビンで表した絶対温度でなければなりません。°C を使うと、TΔS の値が間違ってしまいます。",
        // EN (option C): ΔH is in kJ but ΔS is in J. Without converting, TΔS is 1000 times too big.
        "2": "ΔH は kJ ですが、ΔS は J です。換算しないと、TΔS が 1000 倍大きくなってしまいます。",
      },
    },

    // ── r1-4-q018 · numeric · foundation · AHL · Reactivity 1.4.2 · 1 mark
    "r1-4-q018": {
      // EN: <p>For a reaction, ΔH<sup>⦵</sup> = −91.8 <span class="unit">kJ mol-1</span> and ΔS<sup>⦵</sup> = −198.1 <span class="unit">J K-1 mol-1</span>. Calculate ΔG<sup>⦵</sup> at 298 K, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>ある反応で、ΔH<sup>⦵</sup> = −91.8 <span class=\"unit\">kJ mol-1</span>、ΔS<sup>⦵</sup> = −198.1 <span class=\"unit\">J K-1 mol-1</span> です。298 K での ΔG<sup>⦵</sup> を <span class=\"unit\">kJ mol-1</span> で計算しなさい。</p>",
      hints: [
        // EN: Convert ΔS<sup>⦵</sup> to kJ: −0.1981 kJ K<sup>−1</sup> mol<sup>−1</sup>.
        "ΔS<sup>⦵</sup> を kJ に換算します。−0.1981 kJ K<sup>−1</sup> mol<sup>−1</sup>。",
        // EN: ΔG<sup>⦵</sup> = −91.8 − (298 × (−0.1981)).
        "ΔG<sup>⦵</sup> = −91.8 − (298 × (−0.1981))。",
      ],
      // EN: <div class="worked__math">Δ<i>G</i><sup>⦵</sup> = −91.8 − (298 × (−0.1981))</div><div class="worked__math">Δ<i>G</i><sup>⦵</sup> = −91.8 + 59.03 = <strong>−32.8 <span class="unit">kJ mol-1</span></strong></div><p>Negative, so the reaction is spontaneous at 298 K.</p>
      solution: "<div class=\"worked__math\">Δ<i>G</i><sup>⦵</sup> = −91.8 − (298 × (−0.1981))</div><div class=\"worked__math\">Δ<i>G</i><sup>⦵</sup> = −91.8 + 59.03 = <strong>−32.8 <span class=\"unit\">kJ mol-1</span></strong></div><p>負なので、反応は 298 K で自発的です。</p>",
    },

    // ── r1-4-q019 · numeric · exam · AHL · Reactivity 1.4.2 · 3 marks
    "r1-4-q019": {
      // EN: <p>Calculate ΔG<sup>⦵</sup>, in <span class="unit">kJ mol-1</span>, at 298 K for the decomposition of calcium carbonate, <span class="chem">CaCO3(s) -> CaO(s) + CO2(g)</span>.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Substance</th><th scope="col" class="num">ΔH<sub>f</sub><sup>⦵</sup> / kJ mol<sup>−1</sup></th><th scope="col" class="num">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope="row"><span class="chem">CaCO3(s)</span></th><td class="num">−1206.9</td><td class="num">92.9</td></tr><tr><th scope="row"><span class="chem">CaO(s)</span></th><td class="num">−634.9</td><td class="num">38.1</td></tr><tr><th scope="row"><span class="chem">CO2(g)</span></th><td class="num">−393.5</td><td class="num">213.8</td></tr></tbody></table></div>
      stem: "<p>炭酸カルシウムの熱分解 <span class=\"chem\">CaCO3(s) -> CaO(s) + CO2(g)</span> の 298 K での ΔG<sup>⦵</sup> を <span class=\"unit\">kJ mol-1</span> で計算しなさい。</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">物質</th><th scope=\"col\" class=\"num\">ΔH<sub>f</sub><sup>⦵</sup> / kJ mol<sup>−1</sup></th><th scope=\"col\" class=\"num\">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope=\"row\"><span class=\"chem\">CaCO3(s)</span></th><td class=\"num\">−1206.9</td><td class=\"num\">92.9</td></tr><tr><th scope=\"row\"><span class=\"chem\">CaO(s)</span></th><td class=\"num\">−634.9</td><td class=\"num\">38.1</td></tr><tr><th scope=\"row\"><span class=\"chem\">CO2(g)</span></th><td class=\"num\">−393.5</td><td class=\"num\">213.8</td></tr></tbody></table></div>",
      hints: [
        // EN: First find ΔH<sup>⦵</sup> (products − reactants of ΔH<sub>f</sub>) and ΔS<sup>⦵</sup> (products − reactants of S<sup>⦵</sup>).
        "まず ΔH<sup>⦵</sup> (ΔH<sub>f</sub> の生成物 − 反応物) と ΔS<sup>⦵</sup> (S<sup>⦵</sup> の生成物 − 反応物) を求めます。",
        // EN: ΔH<sup>⦵</sup> = +178.5 kJ mol<sup>−1</sup>, ΔS<sup>⦵</sup> = +159.0 J K<sup>−1</sup> mol<sup>−1</sup>. Now convert ΔS to kJ and use ΔG = ΔH − TΔS.
        "ΔH<sup>⦵</sup> = +178.5 kJ mol<sup>−1</sup>、ΔS<sup>⦵</sup> = +159.0 J K<sup>−1</sup> mol<sup>−1</sup>。次に ΔS を kJ に換算し、ΔG = ΔH − TΔS を使います。",
      ],
      // EN: <div class="worked__math">Δ<i>H</i><sup>⦵</sup> = (−634.9 − 393.5) − (−1206.9) = +178.5 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>S</i><sup>⦵</sup> = (38.1 + 213.8) − 92.9 = +159.0 <span class="unit">J K-1 mol-1</span> = +0.1590 <span class="unit">kJ K-1 mol-1</span></div><div class="worked__math">Δ<i>G</i><sup>⦵</sup> = 178.5 − (298 × 0.1590) = 178.5 − 47.38 = <strong>+131 <span class="unit">kJ mol-1</span></strong></div><p>Positive, so limestone does not decompose at 298 K.</p>
      solution: "<div class=\"worked__math\">Δ<i>H</i><sup>⦵</sup> = (−634.9 − 393.5) − (−1206.9) = +178.5 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>S</i><sup>⦵</sup> = (38.1 + 213.8) − 92.9 = +159.0 <span class=\"unit\">J K-1 mol-1</span> = +0.1590 <span class=\"unit\">kJ K-1 mol-1</span></div><div class=\"worked__math\">Δ<i>G</i><sup>⦵</sup> = 178.5 − (298 × 0.1590) = 178.5 − 47.38 = <strong>+131 <span class=\"unit\">kJ mol-1</span></strong></div><p>正なので、石灰石は 298 K では分解しません。</p>",
    },

    // ── r1-4-q020 · mcq · exam · AHL · Reactivity 1.4.2 · 1 mark
    "r1-4-q020": {
      // EN: <p>For <span class="chem">N2O4(g) -> 2NO2(g)</span>, ΔH<sup>⦵</sup> = +57.2 <span class="unit">kJ mol-1</span> and ΔS<sup>⦵</sup> = +175.9 <span class="unit">J K-1 mol-1</span>. What is ΔG<sup>⦵</sup> at 298 K, in <span class="unit">kJ mol-1</span>?</p>
      stem: "<p><span class=\"chem\">N2O4(g) -> 2NO2(g)</span> では、ΔH<sup>⦵</sup> = +57.2 <span class=\"unit\">kJ mol-1</span>、ΔS<sup>⦵</sup> = +175.9 <span class=\"unit\">J K-1 mol-1</span> です。298 K での ΔG<sup>⦵</sup> は、<span class=\"unit\">kJ mol-1</span> でいくらですか。</p>",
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
        "ΔS<sup>⦵</sup> を kJ K<sup>−1</sup> mol<sup>−1</sup> に換算します。",
        // EN: ΔG<sup>⦵</sup> = 57.2 − (298 × 0.1759).
        "ΔG<sup>⦵</sup> = 57.2 − (298 × 0.1759)。",
      ],
      // EN: <div class="worked__math">Δ<i>G</i><sup>⦵</sup> = 57.2 − (298 × 0.1759) = 57.2 − 52.42 = <strong>+4.8 <span class="unit">kJ mol-1</span></strong></div><p>Small and positive: at 298 K the reaction is just non-spontaneous under standard conditions, so an equilibrium mixture contains both gases (K is a little below 1).</p>
      solution: "<div class=\"worked__math\">Δ<i>G</i><sup>⦵</sup> = 57.2 − (298 × 0.1759) = 57.2 − 52.42 = <strong>+4.8 <span class=\"unit\">kJ mol-1</span></strong></div><p>小さな正の値です。298 K では、標準状態でこの反応はわずかに自発的ではなく、平衡混合物には両方の気体が含まれます (K は 1 より少し小さい)。</p>",
      misconception: {
        // EN (option B): You multiplied T by ΔS in J and subtracted it from ΔH in kJ. Divide ΔS by 1000 first.
        "1": "T に J で表した ΔS をかけて、kJ で表した ΔH から引いています。先に ΔS を 1000 で割りましょう。",
        // EN (option C): You added TΔS instead of subtracting it. The equation is ΔG = ΔH − TΔS.
        "2": "TΔS を引かずに足しています。式は ΔG = ΔH − TΔS です。",
        // EN (option D): You used 25 (°C) for T. The temperature must be in kelvin: 298 K.
        "3": "T に 25 (°C) を使っています。温度はケルビンで、298 K にしなければなりません。",
      },
    },

    // ── r1-4-q021 · numeric · exam · AHL · Reactivity 1.4.2 · 2 marks
    "r1-4-q021": {
      // EN: <p>For <span class="chem">CO(g) + H2O(g) -> CO2(g) + H2(g)</span>, ΔH<sup>⦵</sup> = −41.2 <span class="unit">kJ mol-1</span> and ΔG<sup>⦵</sup> = −28.7 <span class="unit">kJ mol-1</span> at 298 K.</p><p>Calculate ΔS<sup>⦵</sup>, in <span class="unit">J K-1 mol-1</span>.</p>
      stem: "<p><span class=\"chem\">CO(g) + H2O(g) -> CO2(g) + H2(g)</span> では、298 K で ΔH<sup>⦵</sup> = −41.2 <span class=\"unit\">kJ mol-1</span>、ΔG<sup>⦵</sup> = −28.7 <span class=\"unit\">kJ mol-1</span> です。</p><p>ΔS<sup>⦵</sup> を <span class=\"unit\">J K-1 mol-1</span> で計算しなさい。</p>",
      hints: [
        // EN: Rearrange ΔG = ΔH − TΔS to make ΔS the subject: ΔS = (ΔH − ΔG) ÷ T.
        "ΔG = ΔH − TΔS を変形して、ΔS について解きます。ΔS = (ΔH − ΔG) ÷ T。",
        // EN: The result is in kJ K<sup>−1</sup> mol<sup>−1</sup>. Multiply by 1000 for J.
        "結果は kJ K<sup>−1</sup> mol<sup>−1</sup> になります。J にするには 1000 をかけます。",
      ],
      // EN: <div class="worked__math">Δ<i>S</i><sup>⦵</sup> = (Δ<i>H</i><sup>⦵</sup> − Δ<i>G</i><sup>⦵</sup>) ÷ <i>T</i> = (−41.2 − (−28.7)) ÷ 298</div><div class="worked__math">Δ<i>S</i><sup>⦵</sup> = −12.5 ÷ 298 = −0.04195 <span class="unit">kJ K-1 mol-1</span> = <strong>−41.9 <span class="unit">J K-1 mol-1</span></strong></div><p>The moles of gas stay the same (2 → 2), so the sign of ΔS could not have been predicted. It comes from the data.</p>
      solution: "<div class=\"worked__math\">Δ<i>S</i><sup>⦵</sup> = (Δ<i>H</i><sup>⦵</sup> − Δ<i>G</i><sup>⦵</sup>) ÷ <i>T</i> = (−41.2 − (−28.7)) ÷ 298</div><div class=\"worked__math\">Δ<i>S</i><sup>⦵</sup> = −12.5 ÷ 298 = −0.04195 <span class=\"unit\">kJ K-1 mol-1</span> = <strong>−41.9 <span class=\"unit\">J K-1 mol-1</span></strong></div><p>気体の物質量が変わらない (2 → 2) ので、ΔS の符号は予測できません。データから求まります。</p>",
    },

    // ── r1-4-q022 · short · exam · AHL · Reactivity 1.4.2 · 3 marks
    "r1-4-q022": {
      // EN: <p>Ammonia is made by <span class="chem">N2(g) + 3H2(g) -> 2NH3(g)</span>, ΔH<sup>⦵</sup> = −91.8 <span class="unit">kJ mol-1</span>.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Substance</th><th scope="col" class="num">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope="row"><span class="chem">N2(g)</span></th><td class="num">191.6</td></tr><tr><th scope="row"><span class="chem">H2(g)</span></th><td class="num">130.7</td></tr><tr><th scope="row"><span class="chem">NH3(g)</span></th><td class="num">192.8</td></tr></tbody></table></div><p>(a) Calculate ΔS<sup>⦵</sup>. [1]</p><p>(b) Calculate ΔG<sup>⦵</sup> at 298 K and state whether the reaction is spontaneous at this temperature. [2]</p>
      stem: "<p>アンモニアは <span class=\"chem\">N2(g) + 3H2(g) -> 2NH3(g)</span> でつくられ、ΔH<sup>⦵</sup> = −91.8 <span class=\"unit\">kJ mol-1</span> です。</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">物質</th><th scope=\"col\" class=\"num\">S<sup>⦵</sup> / J K<sup>−1</sup> mol<sup>−1</sup></th></tr></thead><tbody><tr><th scope=\"row\"><span class=\"chem\">N2(g)</span></th><td class=\"num\">191.6</td></tr><tr><th scope=\"row\"><span class=\"chem\">H2(g)</span></th><td class=\"num\">130.7</td></tr><tr><th scope=\"row\"><span class=\"chem\">NH3(g)</span></th><td class=\"num\">192.8</td></tr></tbody></table></div><p>(a) ΔS<sup>⦵</sup> を計算しなさい。[1]</p><p>(b) 298 K での ΔG<sup>⦵</sup> を計算し、この温度で反応が自発的かどうかを述べなさい。[2]</p>",
      hints: [
        // EN: Products minus reactants, with coefficients, for ΔS<sup>⦵</sup>.
        "ΔS<sup>⦵</sup> は、係数をかけて、生成物から反応物を引きます。",
        // EN: Divide ΔS<sup>⦵</sup> by 1000 before using ΔG = ΔH − TΔS.
        "ΔG = ΔH − TΔS を使う前に、ΔS<sup>⦵</sup> を 1000 で割ります。",
      ],
      // EN: <div class="worked__math">Δ<i>S</i><sup>⦵</sup> = 385.6 − 583.7 = −198.1 <span class="unit">J K-1 mol-1</span></div><div class="worked__math">Δ<i>G</i><sup>⦵</sup> = −91.8 − (298 × (−0.1981)) = −32.8 <span class="unit">kJ mol-1</span></div><p>ΔG<sup>⦵</sup> &lt; 0, so the reaction is spontaneous at 298 K. The entropy term works against it, but at this low temperature the enthalpy term wins.</p>
      solution: "<div class=\"worked__math\">Δ<i>S</i><sup>⦵</sup> = 385.6 − 583.7 = −198.1 <span class=\"unit\">J K-1 mol-1</span></div><div class=\"worked__math\">Δ<i>G</i><sup>⦵</sup> = −91.8 − (298 × (−0.1981)) = −32.8 <span class=\"unit\">kJ mol-1</span></div><p>ΔG<sup>⦵</sup> &lt; 0 なので、反応は 298 K で自発的です。エントロピーの項は反応を妨げますが、この低い温度ではエンタルピーの項が勝ちます。</p>",
      // EN: <p>(a) ΔS<sup>⦵</sup> = 2(192.8) − [191.6 + 3(130.7)] = −198.1 J K<sup>−1</sup> mol<sup>−1</sup>.</p><p>(b) ΔG<sup>⦵</sup> = −91.8 − (298 × −0.1981) = −32.8 kJ mol<sup>−1</sup>. ΔG<sup>⦵</sup> is negative, so the reaction is spontaneous at 298 K.</p>
      answer: "<p>(a) ΔS<sup>⦵</sup> = 2(192.8) − [191.6 + 3(130.7)] = −198.1 J K<sup>−1</sup> mol<sup>−1</sup>。</p><p>(b) ΔG<sup>⦵</sup> = −91.8 − (298 × −0.1981) = −32.8 kJ mol<sup>−1</sup>。ΔG<sup>⦵</sup> は負なので、反応は 298 K で自発的である。</p>",
      markscheme: [
        // EN: M1: ΔS⦵ = −198.1 J K⁻¹ mol⁻¹.
        "M1：ΔS⦵ = −198.1 J K⁻¹ mol⁻¹。",
        // EN: M2: ΔG⦵ = −32.8 kJ mol⁻¹ (ΔS converted to kJ; accept −32 766 J mol⁻¹). Apply ECF from (a).
        "M2：ΔG⦵ = −32.8 kJ mol⁻¹ (ΔS を kJ に換算している。−32 766 J mol⁻¹ も可)。(a) からの誤りの持ち越し (ECF) を適用する。",
        // EN: M3: spontaneous, because ΔG⦵ is negative (the reason must refer to the sign of ΔG).
        "M3：ΔG⦵ が負なので自発的 (理由は ΔG の符号に触れていること)。",
      ],
    },

    // ── r1-4-q023 · numeric · challenge · AHL · Reactivity 1.4.2 · 2 marks
    "r1-4-q023": {
      // EN: <p>For <span class="chem">2SO2(g) + O2(g) -> 2SO3(g)</span>, ΔH<sup>⦵</sup> = −197.8 <span class="unit">kJ mol-1</span> and ΔS<sup>⦵</sup> = −188.0 <span class="unit">J K-1 mol-1</span>.</p><p>Calculate ΔG<sup>⦵</sup> at 700 K, in <span class="unit">kJ mol-1</span>. Assume ΔH<sup>⦵</sup> and ΔS<sup>⦵</sup> do not change with temperature.</p>
      stem: "<p><span class=\"chem\">2SO2(g) + O2(g) -> 2SO3(g)</span> では、ΔH<sup>⦵</sup> = −197.8 <span class=\"unit\">kJ mol-1</span>、ΔS<sup>⦵</sup> = −188.0 <span class=\"unit\">J K-1 mol-1</span> です。</p><p>700 K での ΔG<sup>⦵</sup> を <span class=\"unit\">kJ mol-1</span> で計算しなさい。ΔH<sup>⦵</sup> と ΔS<sup>⦵</sup> は温度で変わらないものとします。</p>",
      hints: [
        // EN: Use T = 700 K, not 298 K.
        "298 K ではなく、T = 700 K を使います。",
        // EN: ΔG<sup>⦵</sup> = −197.8 − (700 × (−0.1880)).
        "ΔG<sup>⦵</sup> = −197.8 − (700 × (−0.1880))。",
      ],
      // EN: <div class="worked__math">Δ<i>G</i><sup>⦵</sup> = −197.8 − (700 × (−0.1880)) = −197.8 + 131.6 = <strong>−66.2 <span class="unit">kJ mol-1</span></strong></div><p>Still negative at 700 K, but much less negative than at 298 K (−141.8 <span class="unit">kJ mol-1</span>). For a reaction with negative ΔS, raising the temperature makes ΔG less negative.</p>
      solution: "<div class=\"worked__math\">Δ<i>G</i><sup>⦵</sup> = −197.8 − (700 × (−0.1880)) = −197.8 + 131.6 = <strong>−66.2 <span class=\"unit\">kJ mol-1</span></strong></div><p>700 K でもまだ負ですが、298 K のとき (−141.8 <span class=\"unit\">kJ mol-1</span>) よりずっと負の度合いが小さくなっています。ΔS が負の反応では、温度を上げると ΔG は負の度合いが小さくなります。</p>",
    },

    // ── r1-4-q024 · mcq · foundation · AHL · Reactivity 1.4.3 · 1 mark
    "r1-4-q024": {
      // EN: <p>Which statement about a reaction that is spontaneous at constant pressure is always correct?</p>
      stem: "<p>定圧で自発的な反応について、常に正しい記述はどれですか。</p>",
      options: [
        // EN: Its ΔG is negative.
        "ΔG が負である。",
        // EN: It happens quickly.
        "速く進む。",
        // EN: Its ΔH is negative.
        "ΔH が負である。",
        // EN: Its ΔS is positive.
        "ΔS が正である。",
      ],
      hints: [
        // EN: Which single quantity decides spontaneity?
        "自発性を決める量は、どれ 1 つでしょうか。",
        // EN: Think of an endothermic change that happens by itself.
        "ひとりでに起こる吸熱変化を考えましょう。",
      ],
      // EN: <p>At constant pressure a change is spontaneous if ΔG is negative. ΔH and ΔS can each have either sign, and spontaneity says nothing about the rate.</p>
      solution: "<p>定圧では、ΔG が負ならその変化は自発的です。ΔH と ΔS は、どちらの符号にもなりえます。また、自発的かどうかは速さについて何も言っていません。</p>",
      misconception: {
        // EN (option B): Spontaneous does not mean fast. A spontaneous reaction with a high activation energy can be extremely slow (Reactivity 2.2).
        "1": "自発的であることは、速いことを意味しません。活性化エネルギーが大きい自発的な反応は、極めて遅いことがあります (Reactivity 2.2)。",
        // EN (option C): Some endothermic changes are spontaneous, such as ice melting above 0 °C or ammonium nitrate dissolving.
        "2": "吸熱変化にも自発的なものがあります。0 °C より高い温度での氷の融解や、硝酸アンモニウムの溶解などです。",
        // EN (option D): Some changes with negative ΔS are spontaneous, such as water freezing below 0 °C.
        "3": "ΔS が負でも自発的な変化があります。0 °C より低い温度での水の凝固などです。",
      },
    },

    // ── r1-4-q025 · mcq · foundation · AHL · Reactivity 1.4.3 · 1 mark
    "r1-4-q025": {
      // EN: <p>A reaction has a positive ΔH and a positive ΔS. When is it spontaneous?</p>
      stem: "<p>ΔH が正で、ΔS も正の反応があります。この反応が自発的になるのはいつですか。</p>",
      options: [
        // EN: Only at high temperatures
        "高温のときだけ",
        // EN: Only at low temperatures
        "低温のときだけ",
        // EN: At all temperatures
        "すべての温度で",
        // EN: At no temperature
        "どの温度でもならない",
      ],
      hints: [
        // EN: Write ΔG = ΔH − TΔS. Which term changes with temperature?
        "ΔG = ΔH − TΔS を書きましょう。温度で変わる項はどちらでしょうか。",
        // EN: With ΔS positive, −TΔS is negative and gets bigger as T rises.
        "ΔS が正なら、−TΔS は負で、T が上がると大きくなります。",
      ],
      // EN: <p>ΔH is positive (works against), and −TΔS is negative (works for) and grows with T. Above <i>T</i> = ΔH ÷ ΔS, TΔS &gt; ΔH and ΔG is negative. So the reaction is spontaneous only at high temperatures.</p>
      solution: "<p>ΔH は正で (反応を妨げる)、−TΔS は負で (反応を助ける)、T とともに大きくなります。<i>T</i> = ΔH ÷ ΔS より上では TΔS &gt; ΔH となり、ΔG は負になります。したがって、この反応は高温のときだけ自発的です。</p>",
      misconception: {
        // EN (option B): At low T the −TΔS term is small, so ΔG ≈ ΔH, which is positive. The entropy term only wins when T is large.
        "1": "低温では −TΔS の項が小さいので、ΔG ≈ ΔH となり、正になります。エントロピーの項が勝つのは、T が大きいときだけです。",
        // EN (option C): With ΔH positive, ΔG is positive whenever TΔS is smaller than ΔH, which happens at low temperatures.
        "2": "ΔH が正のとき、TΔS が ΔH より小さければ ΔG は正になります。それは低温で起こります。",
        // EN (option D): ΔS is positive, so −TΔS is negative and grows with T. At a high enough temperature it outweighs ΔH.
        "3": "ΔS が正なので、−TΔS は負で、T とともに大きくなります。十分に高い温度では ΔH を上回ります。",
      },
    },

    // ── r1-4-q026 · multi · foundation · AHL · Reactivity 1.4.3 · 1 mark
    "r1-4-q026": {
      // EN: <p>Select <strong>all</strong> the combinations of signs that allow a reaction to be spontaneous at <strong>some</strong> temperature.</p>
      stem: "<p><strong>ある</strong>温度で反応が自発的になりうる符号の組み合わせを、<strong>すべて</strong>選びなさい。</p>",
      options: [
        // EN: ΔH negative, ΔS positive
        "ΔH 負、ΔS 正",
        // EN: ΔH negative, ΔS negative
        "ΔH 負、ΔS 負",
        // EN: ΔH positive, ΔS positive
        "ΔH 正、ΔS 正",
        // EN: ΔH positive, ΔS negative
        "ΔH 正、ΔS 負",
      ],
      hints: [
        // EN: For each row, find the sign of ΔH and the sign of −TΔS.
        "それぞれについて、ΔH の符号と −TΔS の符号を求めましょう。",
        // EN: If both are positive, ΔG can never be negative.
        "両方とも正なら、ΔG が負になることはありません。",
      ],
      // EN: <p>(−, +): always spontaneous. (−, −): spontaneous at low T. (+, +): spontaneous at high T. (+, −): ΔH and −TΔS are both positive, so never spontaneous.</p>
      solution: "<p>(−, +)：常に自発的。(−, −)：低温で自発的。(+, +)：高温で自発的。(+, −)：ΔH と −TΔS がどちらも正なので、決して自発的にならない。</p>",
      misconception: {
        // EN (option D): With ΔH positive and ΔS negative, both ΔH and −TΔS are positive, so ΔG is positive at every temperature.
        "3": "ΔH が正で ΔS が負だと、ΔH も −TΔS も正になるので、どの温度でも ΔG は正です。",
      },
    },

    // ── r1-4-q027 · numeric · exam · AHL · Reactivity 1.4.3 · 2 marks
    "r1-4-q027": {
      // EN: <p>For <span class="chem">CaCO3(s) -> CaO(s) + CO2(g)</span>, ΔH<sup>⦵</sup> = +178.5 <span class="unit">kJ mol-1</span> and ΔS<sup>⦵</sup> = +159.0 <span class="unit">J K-1 mol-1</span>.</p><p>Determine the temperature, in K, above which the reaction is spontaneous.</p>
      stem: "<p><span class=\"chem\">CaCO3(s) -> CaO(s) + CO2(g)</span> では、ΔH<sup>⦵</sup> = +178.5 <span class=\"unit\">kJ mol-1</span>、ΔS<sup>⦵</sup> = +159.0 <span class=\"unit\">J K-1 mol-1</span> です。</p><p>この反応が自発的になる温度 (それより高い温度) を K で求めなさい。</p>",
      hints: [
        // EN: At the change-over temperature, ΔG = 0, so T = ΔH ÷ ΔS.
        "切り替わる温度では ΔG = 0 なので、T = ΔH ÷ ΔS です。",
        // EN: Make the units match: 178 500 J mol<sup>−1</sup> ÷ 159.0 J K<sup>−1</sup> mol<sup>−1</sup>.
        "単位をそろえます。178 500 J mol<sup>−1</sup> ÷ 159.0 J K<sup>−1</sup> mol<sup>−1</sup>。",
      ],
      // EN: <div class="worked__math">0 = Δ<i>H</i><sup>⦵</sup> − <i>T</i>Δ<i>S</i><sup>⦵</sup>, so <i>T</i> = Δ<i>H</i><sup>⦵</sup> ÷ Δ<i>S</i><sup>⦵</sup></div><div class="worked__math"><i>T</i> = 178 500 ÷ 159.0 = <strong>1123 K</strong> (1.12 × 10<sup>3</sup> K)</div><p>Both ΔH and ΔS are positive, so the reaction is spontaneous above this temperature. Assumption: ΔH and ΔS do not change with temperature.</p>
      solution: "<div class=\"worked__math\">0 = Δ<i>H</i><sup>⦵</sup> − <i>T</i>Δ<i>S</i><sup>⦵</sup> より、<i>T</i> = Δ<i>H</i><sup>⦵</sup> ÷ Δ<i>S</i><sup>⦵</sup></div><div class=\"worked__math\"><i>T</i> = 178 500 ÷ 159.0 = <strong>1123 K</strong> (1.12 × 10<sup>3</sup> K)</div><p>ΔH も ΔS も正なので、この温度より高いと反応は自発的です。仮定：ΔH と ΔS は温度で変わらない。</p>",
    },

    // ── r1-4-q028 · numeric · exam · AHL · Reactivity 1.4.3 · 2 marks
    "r1-4-q028": {
      // EN: <p>For <span class="chem">N2(g) + 3H2(g) -> 2NH3(g)</span>, ΔH<sup>⦵</sup> = −91.8 <span class="unit">kJ mol-1</span> and ΔS<sup>⦵</sup> = −198.1 <span class="unit">J K-1 mol-1</span>.</p><p>Determine the temperature, in K, at which ΔG<sup>⦵</sup> = 0. (Think about whether the reaction is spontaneous above or below it.)</p>
      stem: "<p><span class=\"chem\">N2(g) + 3H2(g) -> 2NH3(g)</span> では、ΔH<sup>⦵</sup> = −91.8 <span class=\"unit\">kJ mol-1</span>、ΔS<sup>⦵</sup> = −198.1 <span class=\"unit\">J K-1 mol-1</span> です。</p><p>ΔG<sup>⦵</sup> = 0 になる温度を K で求めなさい。(反応がその温度より高いときと低いときのどちらで自発的になるかも考えましょう。)</p>",
      hints: [
        // EN: T = ΔH ÷ ΔS with matching units.
        "単位をそろえて、T = ΔH ÷ ΔS。",
        // EN: T = −91 800 ÷ −198.1. Both signs are negative, so T is positive.
        "T = −91 800 ÷ −198.1。符号はどちらも負なので、T は正になります。",
      ],
      // EN: <div class="worked__math"><i>T</i> = −91 800 J mol<sup>−1</sup> ÷ −198.1 J K<sup>−1</sup> mol<sup>−1</sup> = <strong>463 K</strong></div><p>ΔH and ΔS are both negative, so the reaction is spontaneous <strong>below</strong> 463 K. Above this, the positive −TΔS term outweighs ΔH.</p>
      solution: "<div class=\"worked__math\"><i>T</i> = −91 800 J mol<sup>−1</sup> ÷ −198.1 J K<sup>−1</sup> mol<sup>−1</sup> = <strong>463 K</strong></div><p>ΔH と ΔS がどちらも負なので、反応は 463 K より<strong>低い</strong>と自発的です。それより高いと、正の −TΔS の項が ΔH を上回ります。</p>",
    },

    // ── r1-4-q029 · short · exam · AHL · Reactivity 1.4.3 · 3 marks
    "r1-4-q029": {
      // EN: <p>For <span class="chem">N2O4(g) -> 2NO2(g)</span>, ΔH<sup>⦵</sup> = +57.2 <span class="unit">kJ mol-1</span> and ΔS<sup>⦵</sup> = +175.9 <span class="unit">J K-1 mol-1</span>.</p><p>(a) Determine the temperature at which the reaction becomes spontaneous, and state whether it is spontaneous above or below this temperature. [2]</p><p>(b) State one assumption you made. [1]</p>
      stem: "<p><span class=\"chem\">N2O4(g) -> 2NO2(g)</span> では、ΔH<sup>⦵</sup> = +57.2 <span class=\"unit\">kJ mol-1</span>、ΔS<sup>⦵</sup> = +175.9 <span class=\"unit\">J K-1 mol-1</span> です。</p><p>(a) 反応が自発的になる温度を求め、その温度より高いときと低いときのどちらで自発的になるかを述べなさい。[2]</p><p>(b) 計算で置いた仮定を 1 つ述べなさい。[1]</p>",
      hints: [
        // EN: Set ΔG = 0 and rearrange.
        "ΔG = 0 とおいて、式を変形します。",
        // EN: Convert 57.2 kJ to J, or 175.9 J to kJ.
        "57.2 kJ を J に換算するか、175.9 J を kJ に換算します。",
      ],
      // EN: <div class="worked__math"><i>T</i> = 57 200 ÷ 175.9 = 325 K</div><p>With ΔH and ΔS both positive, −TΔS becomes more negative as T rises, so the reaction is spontaneous above 325 K. The calculation assumes that ΔH and ΔS stay constant over the temperature range.</p>
      solution: "<div class=\"worked__math\"><i>T</i> = 57 200 ÷ 175.9 = 325 K</div><p>ΔH も ΔS も正なので、T が上がると −TΔS はより負になり、反応は 325 K より高いと自発的です。この計算では、ΔH と ΔS が、この温度範囲で一定であると仮定しています。</p>",
      // EN: <p>(a) T = 57 200 ÷ 175.9 = 325 K. Both ΔH and ΔS are positive, so the reaction is spontaneous above 325 K.</p><p>(b) ΔH and ΔS do not change with temperature.</p>
      answer: "<p>(a) T = 57 200 ÷ 175.9 = 325 K。ΔH も ΔS も正なので、反応は 325 K より高いと自発的である。</p><p>(b) ΔH と ΔS は温度で変わらない。</p>",
      markscheme: [
        // EN: M1: T = ΔH ÷ ΔS with matching units = 325 K (accept 325.2 K; 52 °C).
        "M1：単位をそろえた T = ΔH ÷ ΔS = 325 K (325.2 K、52 °C も可)。",
        // EN: M2: spontaneous above this temperature (because ΔH and ΔS are both positive / TΔS > ΔH at higher T).
        "M2：この温度より高いと自発的 (ΔH と ΔS がどちらも正なので / 高い T では TΔS > ΔH なので)。",
        // EN: M3: ΔH and ΔS are independent of temperature (OWTTE).
        "M3：ΔH と ΔS は温度に依存しない (OWTTE)。",
      ],
    },

    // ── r1-4-q030 · mcq · exam · AHL · Reactivity 1.4.3 · 1 mark
    "r1-4-q030": {
      // EN: <p>Solid ammonium nitrate dissolves in water at room temperature, and the temperature of the solution falls. Which statement explains why it dissolves?</p>
      stem: "<p>固体の硝酸アンモニウムは室温で水に溶け、溶液の温度が下がります。溶ける理由を説明している記述はどれですか。</p>",
      options: [
        // EN: ΔH is negative, so the change is spontaneous.
        "ΔH が負なので、その変化は自発的である。",
        // EN: The entropy of the system decreases, so ΔG is negative.
        "系のエントロピーが減るので、ΔG は負になる。",
        // EN: ΔS is positive, and TΔS is larger than ΔH, so ΔG is negative.
        "ΔS が正で、TΔS が ΔH より大きいので、ΔG は負になる。",
        // EN: Endothermic changes are always spontaneous at room temperature.
        "吸熱変化は、室温ではいつも自発的である。",
      ],
      hints: [
        // EN: The solution cools: what is the sign of ΔH?
        "溶液が冷たくなります。ΔH の符号は何でしょうか。",
        // EN: For an endothermic change to be spontaneous, which term must be large?
        "吸熱変化が自発的になるには、どの項が大きくなければならないでしょうか。",
      ],
      // EN: <p>Cooling shows ΔH is positive. Dissolving disperses the ions, so ΔS is positive. At 298 K, TΔS &gt; ΔH, so ΔG = ΔH − TΔS is negative and the change is spontaneous.</p>
      solution: "<p>冷たくなることから、ΔH は正だとわかります。溶解ではイオンが分散するので、ΔS は正です。298 K では TΔS &gt; ΔH となるため、ΔG = ΔH − TΔS は負になり、その変化は自発的です。</p>",
      misconception: {
        // EN (option A): The solution gets colder, so the change is endothermic: ΔH is positive.
        "0": "溶液が冷たくなるので、この変化は吸熱で、ΔH は正です。",
        // EN (option B): Dissolving spreads the ions through the water, so the entropy of the system increases. A decrease would make ΔG more positive.
        "1": "溶解ではイオンが水中に広がるので、系のエントロピーは増えます。エントロピーが減るなら、ΔG はより正になってしまいます。",
        // EN (option D): Many endothermic changes are not spontaneous at room temperature (for example decomposing limestone). It depends on ΔS and T.
        "3": "吸熱変化の多くは、室温では自発的ではありません (たとえば石灰石の分解)。ΔS と T によります。",
      },
    },

    // ── r1-4-q031 · order · exam · AHL · Reactivity 1.4.3 · 2 marks
    "r1-4-q031": {
      // EN: <p>Put these steps in order to determine the minimum temperature needed for a thermal decomposition to be spontaneous, starting from tables of ΔH<sub>f</sub><sup>⦵</sup> and S<sup>⦵</sup>.</p>
      stem: "<p>ΔH<sub>f</sub><sup>⦵</sup> と S<sup>⦵</sup> の表から出発して、熱分解が自発的になる最低温度を求める手順を、順番に並べなさい。</p>",
      options: [
        // EN: Calculate ΔH<sup>⦵</sup> from the enthalpies of formation (products − reactants).
        "生成エンタルピーから ΔH<sup>⦵</sup> を計算する (生成物 − 反応物)。",
        // EN: Calculate ΔS<sup>⦵</sup> from the standard entropies (products − reactants).
        "標準エントロピーから ΔS<sup>⦵</sup> を計算する (生成物 − 反応物)。",
        // EN: Convert ΔS<sup>⦵</sup> from J K<sup>−1</sup> mol<sup>−1</sup> to kJ K<sup>−1</sup> mol<sup>−1</sup>.
        "ΔS<sup>⦵</sup> を J K<sup>−1</sup> mol<sup>−1</sup> から kJ K<sup>−1</sup> mol<sup>−1</sup> に換算する。",
        // EN: Set ΔG<sup>⦵</sup> = 0 and calculate T = ΔH<sup>⦵</sup> ÷ ΔS<sup>⦵</sup>.
        "ΔG<sup>⦵</sup> = 0 とおいて、T = ΔH<sup>⦵</sup> ÷ ΔS<sup>⦵</sup> を計算する。",
        // EN: State that the reaction is spontaneous above this temperature, because ΔH and ΔS are both positive.
        "ΔH と ΔS がどちらも正なので、この温度より高いと反応は自発的であると述べる。",
      ],
      hints: [
        // EN: You need both ΔH and ΔS before you can use them together.
        "ΔH と ΔS を一緒に使うには、両方が必要です。",
        // EN: The units must match before you divide. The conclusion comes last.
        "割る前に、単位をそろえなければなりません。結論は最後です。",
      ],
      // EN: <p>Find ΔH<sup>⦵</sup>, find ΔS<sup>⦵</sup>, make the units match, set ΔG = 0 to find T, then use the signs to say “above”. (Finding ΔH and ΔS can be done in either order, but both come before the conversion.)</p>
      solution: "<p>ΔH<sup>⦵</sup> を求め、ΔS<sup>⦵</sup> を求め、単位をそろえ、ΔG = 0 とおいて T を求め、最後に符号から「より高い」と述べます。(ΔH と ΔS を求める順序は入れ替えてもかまいませんが、どちらも換算より前です。)</p>",
    },

    // ── r1-4-q032 · mcq · challenge · AHL · Reactivity 1.4.3 · 1 mark
    "r1-4-q032": {
      // EN: <p>A graph of ΔG<sup>⦵</sup> (in <span class="unit">kJ mol-1</span>) against T (in K) for a reaction is a straight line. It meets the ΔG<sup>⦵</sup> axis at +120 <span class="unit">kJ mol-1</span> when T = 0 K, and crosses ΔG<sup>⦵</sup> = 0 at T = 800 K.</p><p>What is ΔS<sup>⦵</sup> for the reaction?</p>
      stem: "<p>ある反応の ΔG<sup>⦵</sup> (<span class=\"unit\">kJ mol-1</span>) を T (K) に対してグラフにすると、直線になります。この直線は T = 0 K で ΔG<sup>⦵</sup> の軸と +120 <span class=\"unit\">kJ mol-1</span> で交わり、T = 800 K で ΔG<sup>⦵</sup> = 0 と交わります。</p><p>この反応の ΔS<sup>⦵</sup> はいくらですか。</p>",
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
        "T = 0 のとき ΔG = ΔH なので、ΔH = +120 kJ mol<sup>−1</sup> です。",
        // EN: At the crossing, ΔH = TΔS, so ΔS = ΔH ÷ T.
        "交点では ΔH = TΔS なので、ΔS = ΔH ÷ T です。",
      ],
      // EN: <div class="worked__math">Δ<i>H</i><sup>⦵</sup> = +120 <span class="unit">kJ mol-1</span> (intercept)</div><div class="worked__math">Δ<i>S</i><sup>⦵</sup> = Δ<i>H</i><sup>⦵</sup> ÷ <i>T</i> = 120 ÷ 800 = 0.150 <span class="unit">kJ K-1 mol-1</span> = <strong>+150 <span class="unit">J K-1 mol-1</span></strong></div><p>Check with the gradient: the line falls by 120 kJ over 800 K, gradient −0.150 = −ΔS.</p>
      solution: "<div class=\"worked__math\">Δ<i>H</i><sup>⦵</sup> = +120 <span class=\"unit\">kJ mol-1</span> (切片)</div><div class=\"worked__math\">Δ<i>S</i><sup>⦵</sup> = Δ<i>H</i><sup>⦵</sup> ÷ <i>T</i> = 120 ÷ 800 = 0.150 <span class=\"unit\">kJ K-1 mol-1</span> = <strong>+150 <span class=\"unit\">J K-1 mol-1</span></strong></div><p>傾きでも確認できます。直線は 800 K で 120 kJ 下がるので、傾きは −0.150 = −ΔS です。</p>",
      misconception: {
        // EN (option A): The gradient of the line is −ΔS. The line goes down (gradient −0.150 kJ K<sup>−1</sup> mol<sup>−1</sup>), so ΔS is positive.
        "0": "直線の傾きは −ΔS です。直線は右下がり (傾き −0.150 kJ K<sup>−1</sup> mol<sup>−1</sup>) なので、ΔS は正です。",
        // EN (option B): The number is right in kJ K<sup>−1</sup> mol<sup>−1</sup>, but the unit given is J. Multiply by 1000.
        "1": "kJ K<sup>−1</sup> mol<sup>−1</sup> としては数値が合っていますが、与えられた単位は J です。1000 をかけましょう。",
        // EN (option D): You divided T by ΔH. At ΔG = 0, ΔS = ΔH ÷ T.
        "3": "T を ΔH で割っています。ΔG = 0 のとき、ΔS = ΔH ÷ T です。",
      },
    },

    // ── r1-4-q033 · short · challenge · AHL · Reactivity 1.4.3 · 3 marks
    "r1-4-q033": {
      // EN: <p>For the combustion of methane, ΔG<sup>⦵</sup> = −818 <span class="unit">kJ mol-1</span> at 298 K. Yet a mixture of methane and air can be kept at room temperature for years without reacting.</p><p>Explain these observations.</p>
      stem: "<p>メタンの燃焼では、298 K で ΔG<sup>⦵</sup> = −818 <span class=\"unit\">kJ mol-1</span> です。しかし、メタンと空気の混合物は、室温で何年も反応せずに置いておくことができます。</p><p>これらの事実を説明しなさい。</p>",
      hints: [
        // EN: What does the sign of ΔG tell you, and what does it not tell you?
        "ΔG の符号からわかることは何で、わからないことは何でしょうか。",
        // EN: Which quantity from Reactivity 2.2 controls the rate?
        "Reactivity 2.2 のどの量が速さを決めるでしょうか。",
      ],
      // EN: <p>ΔG<sup>⦵</sup> decides whether a reaction can happen by itself; activation energy decides how fast it happens. Methane combustion is spontaneous but has a high activation energy, so it is extremely slow at room temperature until a spark starts it.</p>
      solution: "<p>ΔG<sup>⦵</sup> は反応がひとりでに起こりうるかどうかを決め、活性化エネルギーはどれだけ速く起こるかを決めます。メタンの燃焼は自発的ですが、活性化エネルギーが大きいので、室温では火花で始まるまで極めて遅いのです。</p>",
      // EN: <p>The large negative ΔG<sup>⦵</sup> shows the reaction is spontaneous: the products are strongly favoured. But ΔG says nothing about rate. The reaction has a high activation energy, so at room temperature very few collisions have enough energy to react and the rate is extremely slow. A spark or flame supplies the energy to overcome the activation energy, then the heat released keeps it going.</p>
      answer: "<p>大きな負の ΔG<sup>⦵</sup> は、反応が自発的で、生成物が強く有利であることを示す。しかし、ΔG は速さについて何も示さない。この反応は活性化エネルギーが大きいので、室温では反応できるだけのエネルギーをもつ衝突がごくわずかで、反応速度は極めて小さい。火花や炎が活性化エネルギーを超えるためのエネルギーを与え、そのあとは放出される熱で反応が続く。</p>",
      markscheme: [
        // EN: Negative ΔG⦵ means the reaction is (thermodynamically) spontaneous / products favoured.
        "ΔG⦵ が負なので、反応は (熱力学的に) 自発的である / 生成物が有利である。",
        // EN: Spontaneity / ΔG does not determine the rate of reaction.
        "自発性 / ΔG は反応の速さを決めない。",
        // EN: High activation energy, so (almost) no collisions have E ≥ Ea at room temperature and the rate is negligible (until a spark supplies energy).
        "活性化エネルギーが大きいので、室温では E ≥ Ea の衝突が (ほとんど) なく、速さは無視できるほど小さい (火花がエネルギーを与えるまで)。",
      ],
    },

    // ── r1-4-q034 · numeric · challenge · AHL · Reactivity 1.4.3 · 2 marks
    "r1-4-q034": {
      // EN: <p>The reaction <span class="chem">C(s) + H2O(g) -> CO(g) + H2(g)</span> has ΔH<sup>⦵</sup> = +131.3 <span class="unit">kJ mol-1</span>. It becomes spontaneous above 981 K.</p><p>Calculate ΔS<sup>⦵</sup> for the reaction, in <span class="unit">J K-1 mol-1</span>.</p>
      stem: "<p>反応 <span class=\"chem\">C(s) + H2O(g) -> CO(g) + H2(g)</span> では、ΔH<sup>⦵</sup> = +131.3 <span class=\"unit\">kJ mol-1</span> です。この反応は 981 K より高いと自発的になります。</p><p>この反応の ΔS<sup>⦵</sup> を <span class=\"unit\">J K-1 mol-1</span> で計算しなさい。</p>",
      hints: [
        // EN: At 981 K, ΔG = 0, so ΔH = TΔS.
        "981 K では ΔG = 0 なので、ΔH = TΔS です。",
        // EN: ΔS = 131 300 J mol<sup>−1</sup> ÷ 981 K.
        "ΔS = 131 300 J mol<sup>−1</sup> ÷ 981 K。",
      ],
      // EN: <div class="worked__math">At 981 K: 0 = Δ<i>H</i><sup>⦵</sup> − <i>T</i>Δ<i>S</i><sup>⦵</sup></div><div class="worked__math">Δ<i>S</i><sup>⦵</sup> = 131 300 ÷ 981 = <strong>+134 <span class="unit">J K-1 mol-1</span></strong></div><p>Positive, as it must be for a reaction that becomes spontaneous at <em>high</em> temperature with a positive ΔH. It also fits the moles of gas: 1 → 2.</p>
      solution: "<div class=\"worked__math\">981 K では：0 = Δ<i>H</i><sup>⦵</sup> − <i>T</i>Δ<i>S</i><sup>⦵</sup></div><div class=\"worked__math\">Δ<i>S</i><sup>⦵</sup> = 131 300 ÷ 981 = <strong>+134 <span class=\"unit\">J K-1 mol-1</span></strong></div><p>ΔH が正で、<em>高</em>温で自発的になる反応なので、正になるはずです。気体の物質量が 1 → 2 になることとも合います。</p>",
    },

    // ── r1-4-q035 · mcq · foundation · AHL · Reactivity 1.4.4 · 1 mark
    "r1-4-q035": {
      // EN: <p>Which statement is correct for a reaction mixture <strong>at equilibrium</strong>?</p>
      stem: "<p><strong>平衡にある</strong>反応混合物について、正しい記述はどれですか。</p>",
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
        "反応が平衡に近づくと、ΔG は負の度合いが小さくなります。",
        // EN: What value does ΔG reach when there is no further net change?
        "それ以上の正味の変化がないとき、ΔG はどんな値になるでしょうか。",
      ],
      // EN: <p>As a reaction approaches equilibrium, ΔG becomes less negative and finally reaches zero. At equilibrium ΔG = 0 and Q = K. ΔG<sup>⦵</sup> is a constant for the reaction.</p>
      solution: "<p>反応が平衡に近づくと、ΔG は負の度合いが小さくなり、最後に 0 になります。平衡では ΔG = 0 で、Q = K です。ΔG<sup>⦵</sup> は、その反応に固有の定数です。</p>",
      misconception: {
        // EN (option A): ΔG<sup>⦵</sup> is a fixed value for the reaction at a given temperature. It is zero only if K = 1. It is ΔG for the actual mixture that becomes zero.
        "0": "ΔG<sup>⦵</sup> は、ある温度での反応に固有の一定の値です。0 になるのは K = 1 のときだけです。0 になるのは、実際の混合物の ΔG です。",
        // EN (option C): K is never zero. At equilibrium Q equals K, which can be large or small.
        "2": "K が 0 になることはありません。平衡では Q が K に等しく、K は大きいことも小さいこともあります。",
        // EN (option D): Q = 0 would mean no products at all. At equilibrium, Q = K.
        "3": "Q = 0 は、生成物がまったくないことを意味します。平衡では Q = K です。",
      },
    },

    // ── r1-4-q036 · mcq · foundation · AHL · Reactivity 1.4.4 · 1 mark
    "r1-4-q036": {
      // EN: <p>A reaction has a negative ΔG<sup>⦵</sup> at 298 K. What can be deduced about its equilibrium constant, K, at 298 K?</p>
      stem: "<p>ある反応の 298 K での ΔG<sup>⦵</sup> が負です。298 K での平衡定数 K について、何が推論できますか。</p>",
      options: [
        // EN: K &lt; 1
        "K &lt; 1",
        // EN: K = 1
        "K = 1",
        // EN: K &gt; 1
        "K &gt; 1",
        // EN: K is negative
        "K は負である",
      ],
      hints: [
        // EN: Use ΔG<sup>⦵</sup> = −RT ln K.
        "ΔG<sup>⦵</sup> = −RT ln K を使います。",
        // EN: If ΔG<sup>⦵</sup> is negative, what is the sign of ln K?
        "ΔG<sup>⦵</sup> が負のとき、ln K の符号は何でしょうか。",
      ],
      // EN: <p>ΔG<sup>⦵</sup> = −RT ln K. If ΔG<sup>⦵</sup> &lt; 0, then ln K &gt; 0, so K &gt; 1: products are favoured at equilibrium.</p>
      solution: "<p>ΔG<sup>⦵</sup> = −RT ln K です。ΔG<sup>⦵</sup> &lt; 0 なら ln K &gt; 0 なので、K &gt; 1 です。平衡では生成物が有利になります。</p>",
      misconception: {
        // EN (option A): K &lt; 1 goes with a positive ΔG<sup>⦵</sup>. With ΔG<sup>⦵</sup> = −RT ln K, a negative ΔG<sup>⦵</sup> needs a positive ln K.
        "0": "K &lt; 1 になるのは、ΔG<sup>⦵</sup> が正のときです。ΔG<sup>⦵</sup> = −RT ln K なので、ΔG<sup>⦵</sup> が負なら ln K は正でなければなりません。",
        // EN (option B): K = 1 means ln K = 0, so ΔG<sup>⦵</sup> = 0.
        "1": "K = 1 なら ln K = 0 なので、ΔG<sup>⦵</sup> = 0 です。",
        // EN (option D): K is a ratio of concentrations and is always positive. It is ln K that can be negative.
        "3": "K は濃度の比で、常に正です。負になりうるのは ln K です。",
      },
    },

    // ── r1-4-q037 · numeric · exam · AHL · Reactivity 1.4.4 · 2 marks
    "r1-4-q037": {
      // EN: <p>A reaction has ΔG<sup>⦵</sup> = −33.0 <span class="unit">kJ mol-1</span> at 298 K. Calculate the equilibrium constant, K, at 298 K.</p>
      stem: "<p>ある反応の 298 K での ΔG<sup>⦵</sup> は −33.0 <span class=\"unit\">kJ mol-1</span> です。298 K での平衡定数 K を計算しなさい。</p>",
      hints: [
        // EN: Convert ΔG<sup>⦵</sup> to J mol<sup>−1</sup>: −33 000.
        "ΔG<sup>⦵</sup> を J mol<sup>−1</sup> に換算します。−33 000。",
        // EN: ln K = −ΔG<sup>⦵</sup> ÷ RT = 33 000 ÷ (8.31 × 298). Then K = e<sup>ln K</sup>.
        "ln K = −ΔG<sup>⦵</sup> ÷ RT = 33 000 ÷ (8.31 × 298)。そのあと K = e<sup>ln K</sup>。",
      ],
      // EN: <div class="worked__math">ln <i>K</i> = −Δ<i>G</i><sup>⦵</sup> ÷ <i>RT</i> = 33 000 ÷ (8.31 × 298) = 13.33</div><div class="worked__math"><i>K</i> = e<sup>13.33</sup> = <strong>6.1 × 10<sup>5</sup></strong></div><p>A small error in ln K changes K a lot, because K is exponential. Keep all digits until the end.</p>
      solution: "<div class=\"worked__math\">ln <i>K</i> = −Δ<i>G</i><sup>⦵</sup> ÷ <i>RT</i> = 33 000 ÷ (8.31 × 298) = 13.33</div><div class=\"worked__math\"><i>K</i> = e<sup>13.33</sup> = <strong>6.1 × 10<sup>5</sup></strong></div><p>K は指数関数なので、ln K のわずかな誤差で K は大きく変わります。最後まで桁を残して計算しましょう。</p>",
    },

    // ── r1-4-q038 · numeric · exam · AHL · Reactivity 1.4.4 · 2 marks
    "r1-4-q038": {
      // EN: <p>At 700 K the equilibrium constant for a reaction is K = 4.0 × 10<sup>−3</sup>. Calculate ΔG<sup>⦵</sup> at 700 K, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>ある反応の 700 K での平衡定数は K = 4.0 × 10<sup>−3</sup> です。700 K での ΔG<sup>⦵</sup> を <span class=\"unit\">kJ mol-1</span> で計算しなさい。</p>",
      hints: [
        // EN: ΔG<sup>⦵</sup> = −RT ln K, with T = 700 K.
        "T = 700 K として、ΔG<sup>⦵</sup> = −RT ln K。",
        // EN: ln(4.0 × 10<sup>−3</sup>) is negative, so ΔG<sup>⦵</sup> will be positive.
        "ln(4.0 × 10<sup>−3</sup>) は負なので、ΔG<sup>⦵</sup> は正になります。",
      ],
      // EN: <div class="worked__math">Δ<i>G</i><sup>⦵</sup> = −8.31 × 700 × ln(4.0 × 10<sup>−3</sup>) = −8.31 × 700 × (−5.521)</div><div class="worked__math">Δ<i>G</i><sup>⦵</sup> = +32 118 J mol<sup>−1</sup> = <strong>+32.1 <span class="unit">kJ mol-1</span></strong></div><p>Positive, as expected for K &lt; 1: reactants are favoured.</p>
      solution: "<div class=\"worked__math\">Δ<i>G</i><sup>⦵</sup> = −8.31 × 700 × ln(4.0 × 10<sup>−3</sup>) = −8.31 × 700 × (−5.521)</div><div class=\"worked__math\">Δ<i>G</i><sup>⦵</sup> = +32 118 J mol<sup>−1</sup> = <strong>+32.1 <span class=\"unit\">kJ mol-1</span></strong></div><p>K &lt; 1 なので、予想どおり正です。反応物が有利です。</p>",
    },

    // ── r1-4-q039 · mcq · exam · AHL · Reactivity 1.4.4 · 1 mark
    "r1-4-q039": {
      // EN: <p>For <span class="chem">N2O4(g) <=> 2NO2(g)</span>, ΔG<sup>⦵</sup> = +4.78 <span class="unit">kJ mol-1</span> at 298 K. What is K at 298 K?</p>
      stem: "<p><span class=\"chem\">N2O4(g) <=> 2NO2(g)</span> では、298 K で ΔG<sup>⦵</sup> = +4.78 <span class=\"unit\">kJ mol-1</span> です。298 K での K はいくらですか。</p>",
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
        "ln は e<sup>x</sup> で元に戻します。",
      ],
      // EN: <div class="worked__math">ln <i>K</i> = −4780 ÷ (8.31 × 298) = −1.930</div><div class="worked__math"><i>K</i> = e<sup>−1.930</sup> = <strong>0.145</strong></div><p>K is a little below 1, so at equilibrium both gases are present, with N<sub>2</sub>O<sub>4</sub> favoured under standard conditions.</p>
      solution: "<div class=\"worked__math\">ln <i>K</i> = −4780 ÷ (8.31 × 298) = −1.930</div><div class=\"worked__math\"><i>K</i> = e<sup>−1.930</sup> = <strong>0.145</strong></div><p>K は 1 より少し小さいので、平衡には両方の気体が存在し、標準状態では N<sub>2</sub>O<sub>4</sub> が有利です。</p>",
      misconception: {
        // EN (option B): You lost the minus sign in ln K = −ΔG<sup>⦵</sup> ÷ RT. A positive ΔG<sup>⦵</sup> must give K &lt; 1.
        "1": "ln K = −ΔG<sup>⦵</sup> ÷ RT のマイナス符号が抜けています。ΔG<sup>⦵</sup> が正なら K &lt; 1 になるはずです。",
        // EN (option C): You used ΔG<sup>⦵</sup> in kJ with R in J. That makes ln K tiny, so K is almost 1 for every reaction. Use 4780 J mol<sup>−1</sup>.
        "2": "R を J で表しているのに、ΔG<sup>⦵</sup> を kJ のまま使っています。これでは ln K が非常に小さくなり、どの反応でも K がほぼ 1 になります。4780 J mol<sup>−1</sup> を使いましょう。",
        // EN (option D): You used 10<sup>x</sup> instead of e<sup>x</sup>. The equation uses the natural logarithm, ln.
        "3": "e<sup>x</sup> ではなく 10<sup>x</sup> を使っています。この式で使うのは、自然対数 ln です。",
      },
    },

    // ── r1-4-q040 · numeric · exam · AHL · Reactivity 1.4.4 · 2 marks
    "r1-4-q040": {
      // EN: <p>For <span class="chem">N2O4(g) <=> 2NO2(g)</span> at 298 K, ΔG<sup>⦵</sup> = +4.78 <span class="unit">kJ mol-1</span>. A mixture of the two gases has a reaction quotient Q = 0.010.</p><p>Calculate ΔG for this mixture, in <span class="unit">kJ mol-1</span>. Use the sign of your answer to decide the direction of net reaction.</p>
      stem: "<p>298 K での <span class=\"chem\">N2O4(g) <=> 2NO2(g)</span> では、ΔG<sup>⦵</sup> = +4.78 <span class=\"unit\">kJ mol-1</span> です。この 2 つの気体の混合物の反応商は Q = 0.010 です。</p><p>この混合物の ΔG を <span class=\"unit\">kJ mol-1</span> で計算しなさい。答えの符号から、正味の反応の向きを判断しなさい。</p>",
      hints: [
        // EN: ΔG = ΔG<sup>⦵</sup> + RT ln Q. Work in J mol<sup>−1</sup>.
        "ΔG = ΔG<sup>⦵</sup> + RT ln Q。J mol<sup>−1</sup> で計算します。",
        // EN: RT ln Q = 8.31 × 298 × ln 0.010 = −11 404 J mol<sup>−1</sup>.
        "RT ln Q = 8.31 × 298 × ln 0.010 = −11 404 J mol<sup>−1</sup>。",
      ],
      // EN: <div class="worked__math">Δ<i>G</i> = 4780 + 8.31 × 298 × ln 0.010 = 4780 − 11 404 = −6624 J mol<sup>−1</sup></div><div class="worked__math">Δ<i>G</i> = <strong>−6.6 <span class="unit">kJ mol-1</span></strong></div><p>ΔG is negative, so there is a net forward reaction: N<sub>2</sub>O<sub>4</sub> forms NO<sub>2</sub> until Q rises to K (0.145) and ΔG reaches zero.</p>
      solution: "<div class=\"worked__math\">Δ<i>G</i> = 4780 + 8.31 × 298 × ln 0.010 = 4780 − 11 404 = −6624 J mol<sup>−1</sup></div><div class=\"worked__math\">Δ<i>G</i> = <strong>−6.6 <span class=\"unit\">kJ mol-1</span></strong></div><p>ΔG は負なので、正味で正反応が進みます。N<sub>2</sub>O<sub>4</sub> から NO<sub>2</sub> ができ、Q が K (0.145) まで上がって ΔG が 0 になります。</p>",
    },

    // ── r1-4-q041 · short · challenge · AHL · Reactivity 1.4.4 · 3 marks
    "r1-4-q041": {
      // EN: <p>A reaction has ΔG<sup>⦵</sup> = +15.0 <span class="unit">kJ mol-1</span> at 298 K.</p><p>(a) Calculate K at 298 K. [2]</p><p>(b) Describe the composition of the equilibrium mixture. [1]</p>
      stem: "<p>ある反応の 298 K での ΔG<sup>⦵</sup> は +15.0 <span class=\"unit\">kJ mol-1</span> です。</p><p>(a) 298 K での K を計算しなさい。[2]</p><p>(b) 平衡混合物の組成を述べなさい。[1]</p>",
      hints: [
        // EN: Convert ΔG<sup>⦵</sup> to J before dividing by RT.
        "RT で割る前に、ΔG<sup>⦵</sup> を J に換算します。",
        // EN: K &lt; 1: which side of the equation is favoured?
        "K &lt; 1 のとき、式のどちら側が有利でしょうか。",
      ],
      // EN: <div class="worked__math">ln <i>K</i> = −15 000 ÷ (8.31 × 298) = −6.057</div><div class="worked__math"><i>K</i> = e<sup>−6.057</sup> = <strong>2.3 × 10<sup>−3</sup></strong></div><p>A positive ΔG<sup>⦵</sup> gives K &lt; 1. The equilibrium mixture is mainly reactants. This answers the linking question with Reactivity 2.3: a positive ΔG<sup>⦵</sup> does not mean “no reaction”, only that little product is present at equilibrium.</p>
      solution: "<div class=\"worked__math\">ln <i>K</i> = −15 000 ÷ (8.31 × 298) = −6.057</div><div class=\"worked__math\"><i>K</i> = e<sup>−6.057</sup> = <strong>2.3 × 10<sup>−3</sup></strong></div><p>ΔG<sup>⦵</sup> が正なら K &lt; 1 です。平衡混合物は、主に反応物からなります。これは Reactivity 2.3 とのつながりを問う質問への答えです。ΔG<sup>⦵</sup> が正でも「反応しない」という意味ではなく、平衡での生成物が少ないという意味です。</p>",
      // EN: <p>(a) ln K = −15 000 ÷ (8.31 × 298) = −6.057, so K = e<sup>−6.057</sup> = 2.3 × 10<sup>−3</sup>.</p><p>(b) K is much less than 1, so the equilibrium mixture contains mostly reactants, with a small amount of products (not zero).</p>
      answer: "<p>(a) ln K = −15 000 ÷ (8.31 × 298) = −6.057 なので、K = e<sup>−6.057</sup> = 2.3 × 10<sup>−3</sup>。</p><p>(b) K は 1 よりはるかに小さいので、平衡混合物は主に反応物を含み、生成物は少量 (0 ではない) である。</p>",
      markscheme: [
        // EN: M1: ln K = −15 000 ÷ (8.31 × 298) = −6.06 (ΔG⦵ in J).
        "M1：ln K = −15 000 ÷ (8.31 × 298) = −6.06 (ΔG⦵ を J で)。",
        // EN: M2: K = 2.3 × 10⁻³ (accept 2.34 × 10⁻³).
        "M2：K = 2.3 × 10⁻³ (2.34 × 10⁻³ も可)。",
        // EN: M3: mostly reactants / position of equilibrium lies to the left, but some products present.
        "M3：ほとんど反応物 / 平衡は左に偏っているが、生成物も多少ある。",
      ],
    },

    // ── r1-4-q042 · mcq · challenge · AHL · Reactivity 1.4.4 · 1 mark
    "r1-4-q042": {
      // EN: <p>The equation for a reaction is doubled: every coefficient is multiplied by 2. How do ΔG<sup>⦵</sup> and K change for the doubled equation?</p>
      stem: "<p>反応の式を 2 倍にします。すべての係数に 2 をかけます。2 倍した式では、ΔG<sup>⦵</sup> と K はどう変わりますか。</p>",
      options: [
        // EN: ΔG<sup>⦵</sup> doubles and K doubles.
        "ΔG<sup>⦵</sup> は 2 倍になり、K も 2 倍になる。",
        // EN: ΔG<sup>⦵</sup> stays the same and K is squared.
        "ΔG<sup>⦵</sup> は変わらず、K は 2 乗になる。",
        // EN: ΔG<sup>⦵</sup> doubles and K is squared.
        "ΔG<sup>⦵</sup> は 2 倍になり、K は 2 乗になる。",
        // EN: Both stay the same, because the chemistry has not changed.
        "化学が変わっていないので、どちらも変わらない。",
      ],
      hints: [
        // EN: ΔG<sup>⦵</sup> behaves like ΔH when you multiply an equation.
        "式を何倍かしたとき、ΔG<sup>⦵</sup> は ΔH と同じように変わります。",
        // EN: If ΔG<sup>⦵</sup> doubles, what happens to ln K? What is 2 ln K?
        "ΔG<sup>⦵</sup> が 2 倍になると、ln K はどうなるでしょうか。2 ln K は何でしょうか。",
      ],
      // EN: <p>ΔG<sup>⦵</sup> doubles, like ΔH. Then ln K doubles: 2 ln K = ln K<sup>2</sup>. So the new K is the square of the old K. This also follows from the K expression, where every power doubles.</p>
      solution: "<p>ΔG<sup>⦵</sup> は ΔH と同じように 2 倍になります。すると ln K が 2 倍になります。2 ln K = ln K<sup>2</sup> なので、新しい K は古い K の 2 乗です。これは、すべての累乗が 2 倍になる K の式からもわかります。</p>",
      misconception: {
        // EN (option A): ΔG<sup>⦵</sup> = −RT ln K. Doubling ΔG<sup>⦵</sup> doubles ln K, and 2 ln K = ln(K<sup>2</sup>), so K is squared, not doubled.
        "0": "ΔG<sup>⦵</sup> = −RT ln K です。ΔG<sup>⦵</sup> を 2 倍にすると ln K が 2 倍になり、2 ln K = ln(K<sup>2</sup>) なので、K は 2 倍ではなく 2 乗になります。",
        // EN (option B): ΔG<sup>⦵</sup> is per mole of the equation as written, like ΔH. Twice as many moles react, so it doubles.
        "1": "ΔG<sup>⦵</sup> は、ΔH と同じように、書かれた式の物質量あたりの値です。反応する物質量が 2 倍になるので、2 倍になります。",
        // EN (option D): The values are tied to the equation as written. Doubling the amounts doubles ΔG<sup>⦵</sup> and changes the K expression (every power doubles).
        "3": "値は、書かれた式と結びついています。量を 2 倍にすると、ΔG<sup>⦵</sup> は 2 倍になり、K の式も変わります (すべての累乗が 2 倍になります)。",
      },
    },

    // ── r1-4-q043 · numeric · challenge · AHL · Reactivity 1.4.4 · 3 marks
    "r1-4-q043": {
      // EN: <p>For <span class="chem">2SO2(g) + O2(g) <=> 2SO3(g)</span>, ΔH<sup>⦵</sup> = −197.8 <span class="unit">kJ mol-1</span> and ΔS<sup>⦵</sup> = −188.0 <span class="unit">J K-1 mol-1</span>.</p><p>Calculate K at 800 K. Assume ΔH<sup>⦵</sup> and ΔS<sup>⦵</sup> do not change with temperature.</p>
      stem: "<p><span class=\"chem\">2SO2(g) + O2(g) <=> 2SO3(g)</span> では、ΔH<sup>⦵</sup> = −197.8 <span class=\"unit\">kJ mol-1</span>、ΔS<sup>⦵</sup> = −188.0 <span class=\"unit\">J K-1 mol-1</span> です。</p><p>800 K での K を計算しなさい。ΔH<sup>⦵</sup> と ΔS<sup>⦵</sup> は温度で変わらないものとします。</p>",
      hints: [
        // EN: First find ΔG<sup>⦵</sup> at 800 K with ΔG = ΔH − TΔS.
        "まず、ΔG = ΔH − TΔS で 800 K での ΔG<sup>⦵</sup> を求めます。",
        // EN: ΔG<sup>⦵</sup> = −47.4 kJ mol<sup>−1</sup>. Then ln K = 47 400 ÷ (8.31 × 800).
        "ΔG<sup>⦵</sup> = −47.4 kJ mol<sup>−1</sup>。次に ln K = 47 400 ÷ (8.31 × 800)。",
      ],
      // EN: <div class="worked__math">Δ<i>G</i><sup>⦵</sup> = −197.8 − (800 × (−0.1880)) = −197.8 + 150.4 = −47.4 <span class="unit">kJ mol-1</span></div><div class="worked__math">ln <i>K</i> = 47 400 ÷ (8.31 × 800) = 7.130</div><div class="worked__math"><i>K</i> = e<sup>7.130</sup> = <strong>1.2 × 10<sup>3</sup></strong></div><p>At 298 K the same reaction has ΔG<sup>⦵</sup> = −141.8 kJ mol<sup>−1</sup> and an enormous K. Raising the temperature makes ΔG<sup>⦵</sup> less negative and K smaller, as expected for an exothermic reaction (Reactivity 2.3).</p>
      solution: "<div class=\"worked__math\">Δ<i>G</i><sup>⦵</sup> = −197.8 − (800 × (−0.1880)) = −197.8 + 150.4 = −47.4 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">ln <i>K</i> = 47 400 ÷ (8.31 × 800) = 7.130</div><div class=\"worked__math\"><i>K</i> = e<sup>7.130</sup> = <strong>1.2 × 10<sup>3</sup></strong></div><p>298 K では、同じ反応の ΔG<sup>⦵</sup> は −141.8 kJ mol<sup>−1</sup> で、K は非常に大きくなります。温度を上げると ΔG<sup>⦵</sup> は負の度合いが小さくなり、K は小さくなります。発熱反応での予想どおりです (Reactivity 2.3)。</p>",
    },

  }
});
