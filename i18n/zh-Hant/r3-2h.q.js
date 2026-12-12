/* r3-2h — zh-Hant question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('zh-Hant', 'r3-2h', {
  questions: {

    // ── r3-2h-q001 · mcq · foundation · AHL · Reactivity 3.2.12 · 1 mark
    "r3-2h-q001": {
      // EN: <p>What is the standard electrode potential of the standard hydrogen electrode?</p>
      stem: "<p>標準氫電極的標準電極電勢是多少？</p>",
      options: [
        // EN: +1.00 V, because the H<sup>+</sup> concentration is 1.00 <span class="unit">mol dm-3</span>
        "+1.00 V，因為 H<sup>+</sup> 的濃度是 1.00 <span class=\"unit\">mol dm-3</span>",
        // EN: +1.23 V
        "+1.23 V",
        // EN: It depends on the half-cell it is connected to.
        "視乎它所連接的半電池而定。",
        // EN: 0.00 V, by convention
        "0.00 V，按約定而定",
      ],
      hints: [
        // EN: The potential of a single half-cell cannot be measured, so one half-cell is chosen as the reference.
        "單獨一個半電池的電勢是量度不到的，所以要選定一個半電池作為參考。",
      ],
      // EN: <p>The standard hydrogen electrode is the reference half-cell. Its potential is set at 0.00 V by convention. Every other <i>E</i><sup>⦵</sup> value is measured relative to it.</p>
      solution: "<p>標準氫電極是參考半電池。按約定，它的電勢定為 0.00 V。其他每個 <i>E</i><sup>⦵</sup> 值都是相對於它而量度的。</p>",
      misconception: {
        // EN (option A): The 1.00 <span class="unit">mol dm-3</span> is a standard condition, not a voltage. The value of the reference is chosen, not measured.
        "0": "1.00 <span class=\"unit\">mol dm-3</span> 是標準條件，不是電壓。參考電極的數值是選定的，不是量度所得的。",
        // EN (option B): +1.23 V is the value for the oxygen half-cell, O<sub>2</sub> / H<sub>2</sub>O. It is a different half-equation.
        "1": "+1.23 V 是氧半電池 O<sub>2</sub> / H<sub>2</sub>O 的數值。那是另一條半方程式。",
        // EN (option C): The voltmeter reading depends on the other half-cell. The value given to the hydrogen electrode itself is fixed.
        "2": "伏特計的讀數視乎另一個半電池而定，但賦予氫電極本身的數值是固定的。",
      },
    },

    // ── r3-2h-q002 · mcq · foundation · AHL · Reactivity 3.2.12 · 1 mark
    "r3-2h-q002": {
      // EN: <p>Which conditions are used for measuring standard electrode potentials?</p>
      stem: "<p>量度標準電極電勢時採用哪些條件？</p>",
      options: [
        // EN: 273 K, 100 kPa, solutions of 1.00 <span class="unit">mol dm-3</span>
        "273 K、100 kPa、1.00 <span class=\"unit\">mol dm-3</span> 的溶液",
        // EN: 298 K, 100 kPa, solutions of 0.100 <span class="unit">mol dm-3</span>
        "298 K、100 kPa、0.100 <span class=\"unit\">mol dm-3</span> 的溶液",
        // EN: 298 K, any pressure, any concentration
        "298 K、任何壓強、任何濃度",
        // EN: 298 K, 100 kPa, solutions of 1.00 <span class="unit">mol dm-3</span>
        "298 K、100 kPa、1.00 <span class=\"unit\">mol dm-3</span> 的溶液",
      ],
      hints: [
        // EN: They are the same standard conditions as for ΔH<sup>⦵</sup> and Δ<i>G</i><sup>⦵</sup>, plus a fixed concentration.
        "它們與 ΔH<sup>⦵</sup> 和 Δ<i>G</i><sup>⦵</sup> 的標準條件相同，另外再加上固定的濃度。",
      ],
      // EN: <p>Standard conditions: 298 K, 100 kPa (for any gas, such as H<sub>2</sub>) and 1.00 <span class="unit">mol dm-3</span> for the ions in solution.</p>
      solution: "<p>標準條件：298 K；任何氣體（例如 H<sub>2</sub>）為 100 kPa；溶液中的離子為 1.00 <span class=\"unit\">mol dm-3</span>。</p>",
      misconception: {
        // EN (option A): 273 K is the temperature used for STP in gas calculations. Standard thermodynamic conditions use 298 K.
        "0": "273 K 是氣體計算中 STP 所用的溫度。標準熱力學條件用 298 K。",
        // EN (option B): Standard concentration is 1.00 <span class="unit">mol dm-3</span> for every ion in solution.
        "1": "溶液中每種離子的標準濃度都是 1.00 <span class=\"unit\">mol dm-3</span>。",
        // EN (option C): Electrode potentials change with concentration and gas pressure, so these must be fixed for the values to be comparable.
        "2": "電極電勢會隨濃度和氣體壓強而改變，所以必須固定這些條件，數值才可以互相比較。",
      },
    },

    // ── r3-2h-q003 · mcq · foundation · AHL · Reactivity 3.2.12 · 1 mark
    "r3-2h-q003": {
      // EN: <p>Use these data booklet values.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Half-equation</th><th scope="col" class="num"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class="chem">Zn^2+ + 2e- <=> Zn</span></td><td class="num">−0.76</td></tr><tr><td><span class="chem">Cu^2+ + 2e- <=> Cu</span></td><td class="num">+0.34</td></tr><tr><td><span class="chem">Ag^+ + e- <=> Ag</span></td><td class="num">+0.80</td></tr><tr><td><span class="chem">Br2 + 2e- <=> 2Br^-</span></td><td class="num">+1.07</td></tr></tbody></table></div><p>Which species is the strongest oxidizing agent?</p>
      stem: "<p>利用以下數據手冊的數值。</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">半方程式</th><th scope=\"col\" class=\"num\"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class=\"chem\">Zn^2+ + 2e- <=> Zn</span></td><td class=\"num\">−0.76</td></tr><tr><td><span class=\"chem\">Cu^2+ + 2e- <=> Cu</span></td><td class=\"num\">+0.34</td></tr><tr><td><span class=\"chem\">Ag^+ + e- <=> Ag</span></td><td class=\"num\">+0.80</td></tr><tr><td><span class=\"chem\">Br2 + 2e- <=> 2Br^-</span></td><td class=\"num\">+1.07</td></tr></tbody></table></div><p>哪一個物種是最強的氧化劑？</p>",
      options: [
        // EN: <span class="chem">Zn^2+</span>
        "<span class=\"chem\">Zn^2+</span>",
        // EN: <span class="chem">Br2</span>
        "<span class=\"chem\">Br2</span>",
        // EN: <span class="chem">Cu^2+</span>
        "<span class=\"chem\">Cu^2+</span>",
        // EN: <span class="chem">Ag</span>
        "<span class=\"chem\">Ag</span>",
      ],
      hints: [
        // EN: Oxidizing agents are on the left of the half-equations.
        "氧化劑在半方程式的左邊。",
        // EN: The more positive <i>E</i><sup>⦵</sup>, the more readily the left-hand species is reduced.
        "<i>E</i><sup>⦵</sup> 越正，左邊的物種越容易被還原。",
      ],
      // EN: <p>Oxidizing agents are on the left. The most positive <i>E</i><sup>⦵</sup> is +1.07 V, so <span class="chem">Br2</span> is the most easily reduced: it is the strongest oxidizing agent.</p>
      solution: "<p>氧化劑在左邊。最正的 <i>E</i><sup>⦵</sup> 是 +1.07 V，所以 <span class=\"chem\">Br2</span> 最容易被還原：它是最強的氧化劑。</p>",
      misconception: {
        // EN (option A): <span class="chem">Zn^2+</span> has the most negative value, so it is the <em>weakest</em> oxidizing agent here. A negative <i>E</i><sup>⦵</sup> means the oxidized form is hard to reduce.
        "0": "<span class=\"chem\">Zn^2+</span> 的數值最負，所以它是這裏<em>最弱</em>的氧化劑。負的 <i>E</i><sup>⦵</sup> 表示氧化型難以被還原。",
        // EN (option C): <span class="chem">Cu^2+</span> is an oxidizing agent, but its <i>E</i><sup>⦵</sup> is less positive than that of bromine.
        "2": "<span class=\"chem\">Cu^2+</span> 是氧化劑，但它的 <i>E</i><sup>⦵</sup> 不及溴那麼正。",
        // EN (option D): <span class="chem">Ag</span> is on the right-hand side of its half-equation. It is a reducing agent, not an oxidizing agent.
        "3": "<span class=\"chem\">Ag</span> 在它的半方程式的右邊。它是還原劑，不是氧化劑。",
      },
    },

    // ── r3-2h-q004 · mcq · foundation · AHL · Reactivity 3.2.12 · 1 mark
    "r3-2h-q004": {
      // EN: <p>Use these data booklet values.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Half-equation</th><th scope="col" class="num"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class="chem">Mg^2+ + 2e- <=> Mg</span></td><td class="num">−2.37</td></tr><tr><td><span class="chem">Fe^2+ + 2e- <=> Fe</span></td><td class="num">−0.45</td></tr><tr><td><span class="chem">Ag^+ + e- <=> Ag</span></td><td class="num">+0.80</td></tr></tbody></table></div><p>Which species is the strongest reducing agent?</p>
      stem: "<p>利用以下數據手冊的數值。</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">半方程式</th><th scope=\"col\" class=\"num\"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class=\"chem\">Mg^2+ + 2e- <=> Mg</span></td><td class=\"num\">−2.37</td></tr><tr><td><span class=\"chem\">Fe^2+ + 2e- <=> Fe</span></td><td class=\"num\">−0.45</td></tr><tr><td><span class=\"chem\">Ag^+ + e- <=> Ag</span></td><td class=\"num\">+0.80</td></tr></tbody></table></div><p>哪一個物種是最強的還原劑？</p>",
      options: [
        // EN: <span class="chem">Mg^2+</span>
        "<span class=\"chem\">Mg^2+</span>",
        // EN: <span class="chem">Ag</span>
        "<span class=\"chem\">Ag</span>",
        // EN: <span class="chem">Ag^+</span>
        "<span class=\"chem\">Ag^+</span>",
        // EN: <span class="chem">Mg</span>
        "<span class=\"chem\">Mg</span>",
      ],
      hints: [
        // EN: Reducing agents are on the right of the half-equations.
        "還原劑在半方程式的右邊。",
        // EN: The more negative <i>E</i><sup>⦵</sup>, the more readily the right-hand species gives away electrons.
        "<i>E</i><sup>⦵</sup> 越負，右邊的物種越容易放出電子。",
      ],
      // EN: <p>Reducing agents are on the right. The most negative <i>E</i><sup>⦵</sup> is −2.37 V, so <span class="chem">Mg</span> loses electrons most readily: it is the strongest reducing agent.</p>
      solution: "<p>還原劑在右邊。最負的 <i>E</i><sup>⦵</sup> 是 −2.37 V，所以 <span class=\"chem\">Mg</span> 最容易失去電子：它是最強的還原劑。</p>",
      misconception: {
        // EN (option A): <span class="chem">Mg^2+</span> is on the left of its half-equation. It can only gain electrons, so it is an (extremely weak) oxidizing agent.
        "0": "<span class=\"chem\">Mg^2+</span> 在它的半方程式的左邊，只能得到電子，所以它是（極弱的）氧化劑。",
        // EN (option B): Silver is the reduced form with the most positive <i>E</i><sup>⦵</sup>, so it is the weakest reducing agent of the three metals.
        "1": "銀是 <i>E</i><sup>⦵</sup> 最正的還原型，所以它是三種金屬中最弱的還原劑。",
        // EN (option C): <span class="chem">Ag^+</span> is the strongest oxidizing agent here, not a reducing agent.
        "2": "<span class=\"chem\">Ag^+</span> 是這裏最強的氧化劑，不是還原劑。",
      },
    },

    // ── r3-2h-q005 · numeric · exam · AHL · Reactivity 3.2.12 · 1 mark
    "r3-2h-q005": {
      // EN: <p>A nickel half-cell, <span class="chem">Ni^2+(aq) | Ni(s)</span>, is connected to a standard hydrogen electrode under standard conditions. The voltmeter reads 0.26 V, and the nickel electrode is the negative electrode.</p><p>Deduce the standard electrode potential of the nickel half-cell, in V.</p>
      stem: "<p>把鎳半電池 <span class=\"chem\">Ni^2+(aq) | Ni(s)</span> 連接到標準條件下的標準氫電極。伏特計讀數為 0.26 V，鎳電極是負極。</p><p>推斷鎳半電池的標準電極電勢，以 V 表示。</p>",
      hints: [
        // EN: The hydrogen electrode is 0.00 V, so the reading is the size of <i>E</i><sup>⦵</sup>.
        "氫電極是 0.00 V，所以讀數就是 <i>E</i><sup>⦵</sup> 的大小。",
        // EN: If the metal electrode is negative, electrons leave it: it is oxidized more readily than H<sub>2</sub>. What sign does that give?
        "如果金屬電極是負極，電子就離開它：它比 H<sub>2</sub> 更容易被氧化。這會給出甚麼正負號？",
      ],
      // EN: <div class="worked__math"><i>E</i><sup>⦵</sup><sub>cell</sub> = 0.26 V; the nickel electrode is negative, so it is the anode.</div><div class="worked__math"><i>E</i><sup>⦵</sup>(Ni<sup>2+</sup>/Ni) = 0.00 − 0.26 = <b>−0.26 V</b></div><p>A half-cell that is negative against the hydrogen electrode has a negative <i>E</i><sup>⦵</sup>.</p>
      solution: "<div class=\"worked__math\"><i>E</i><sup>⦵</sup><sub>cell</sub> = 0.26 V；鎳電極是負極，所以它是陽極。</div><div class=\"worked__math\"><i>E</i><sup>⦵</sup>(Ni<sup>2+</sup>/Ni) = 0.00 − 0.26 = <b>−0.26 V</b></div><p>相對於氫電極為負的半電池，其 <i>E</i><sup>⦵</sup> 為負。</p>",
    },

    // ── r3-2h-q006 · order · exam · AHL · Reactivity 3.2.12 · 1 mark
    "r3-2h-q006": {
      // EN: <p>Use the data booklet values: <span class="chem">Zn^2+</span> −0.76 V, <span class="chem">Fe^2+</span> (to Fe) −0.45 V, <span class="chem">Cu^2+</span> +0.34 V, <span class="chem">Ag^+</span> +0.80 V, <span class="chem">Cl2</span> +1.36 V.</p><p>Put these species in order of strength as oxidizing agents, <strong>weakest first</strong>.</p>
      stem: "<p>利用數據手冊的數值：<span class=\"chem\">Zn^2+</span> −0.76 V、<span class=\"chem\">Fe^2+</span>（還原成 Fe）−0.45 V、<span class=\"chem\">Cu^2+</span> +0.34 V、<span class=\"chem\">Ag^+</span> +0.80 V、<span class=\"chem\">Cl2</span> +1.36 V。</p><p>把這些物種按氧化劑的強弱排序，<strong>最弱的排在最前</strong>。</p>",
      options: [
        // EN: <span class="chem">Zn^2+</span>
        "<span class=\"chem\">Zn^2+</span>",
        // EN: <span class="chem">Fe^2+</span>
        "<span class=\"chem\">Fe^2+</span>",
        // EN: <span class="chem">Cu^2+</span>
        "<span class=\"chem\">Cu^2+</span>",
        // EN: <span class="chem">Ag^+</span>
        "<span class=\"chem\">Ag^+</span>",
        // EN: <span class="chem">Cl2</span>
        "<span class=\"chem\">Cl2</span>",
      ],
      hints: [
        // EN: All five are on the left of their half-equations, so all are oxidizing agents.
        "五個物種都在各自半方程式的左邊，所以都是氧化劑。",
        // EN: The more positive <i>E</i><sup>⦵</sup>, the stronger the oxidizing agent.
        "<i>E</i><sup>⦵</sup> 越正，氧化劑越強。",
      ],
      // EN: <p>Order of <i>E</i><sup>⦵</sup> from most negative to most positive: <span class="chem">Zn^2+</span> (−0.76) &lt; <span class="chem">Fe^2+</span> (−0.45) &lt; <span class="chem">Cu^2+</span> (+0.34) &lt; <span class="chem">Ag^+</span> (+0.80) &lt; <span class="chem">Cl2</span> (+1.36).</p>
      solution: "<p><i>E</i><sup>⦵</sup> 由最負到最正的次序：<span class=\"chem\">Zn^2+</span> (−0.76) &lt; <span class=\"chem\">Fe^2+</span> (−0.45) &lt; <span class=\"chem\">Cu^2+</span> (+0.34) &lt; <span class=\"chem\">Ag^+</span> (+0.80) &lt; <span class=\"chem\">Cl2</span> (+1.36)。</p>",
    },

    // ── r3-2h-q007 · short · exam · AHL · Reactivity 3.2.12 · 2 marks
    "r3-2h-q007": {
      // EN: <p>Explain why standard electrode potentials are measured against a standard hydrogen electrode, rather than measured for each half-cell on its own.</p>
      stem: "<p>解釋 (explain) 為甚麼標準電極電勢要以標準氫電極為參考來量度，而不是單獨量度每個半電池。</p>",
      hints: [
        // EN: What does a voltmeter actually measure?
        "伏特計實際上量度的是甚麼？",
        // EN: Why does every value need the same partner?
        "為甚麼每個數值都需要相同的配對電極？",
      ],
      // EN: <p>Only a difference in potential between two electrodes can be measured. Choosing one reference half-cell and calling it 0.00 V lets every other half-cell be given a value on the same scale.</p>
      solution: "<p>只有兩個電極之間的電勢差才可以量度。選定一個參考半電池並把它定為 0.00 V，就可以在同一個標度上給每個其他半電池一個數值。</p>",
      // EN: <p>A voltmeter can only measure a potential <em>difference</em>, which needs a complete circuit of two half-cells. The potential of one half-cell alone cannot be measured. So a reference half-cell, the standard hydrogen electrode, is given a potential of 0.00 V, and every other half-cell is measured against it under standard conditions.</p>
      answer: "<p>伏特計只能量度電勢<em>差</em>，這需要由兩個半電池組成完整的電路。單獨一個半電池的電勢是量度不到的。所以把參考半電池，即標準氫電極，定為 0.00 V，其他每個半電池都在標準條件下以它為標準來量度。</p>",
      markscheme: [
        // EN: The potential of a single half-cell cannot be measured / only a potential difference between two half-cells can be measured.
        "單獨一個半電池的電勢是量度不到的 / 只能量度兩個半電池之間的電勢差。",
        // EN: The hydrogen electrode is a reference assigned 0.00 V, so all values are measured relative to it (and can be compared).
        "氫電極是定為 0.00 V 的參考，所以所有數值都是相對於它量度的（因此可以互相比較）。",
      ],
    },

    // ── r3-2h-q008 · multi · exam · AHL · Reactivity 3.2.12 · 2 marks
    "r3-2h-q008": {
      // EN: <p>Half-cell X has a more positive standard electrode potential than half-cell Y. Which statements are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>半電池 X 的標準電極電勢比半電池 Y 的更正。以下哪些陳述是正確的？選出<strong>所有</strong>適用的。</p>",
      options: [
        // EN: The oxidized form in X is a stronger oxidizing agent than the oxidized form in Y.
        "X 中的氧化型是比 Y 中的氧化型更強的氧化劑。",
        // EN: The reduced form in X is a weaker reducing agent than the reduced form in Y.
        "X 中的還原型是比 Y 中的還原型更弱的還原劑。",
        // EN: In a cell made from X and Y, X is the positive electrode.
        "在由 X 和 Y 組成的電池中，X 是正極。",
        // EN: The reaction at X is faster than the reaction at Y.
        "X 上的反應比 Y 上的反應更快。",
        // EN: If the half-equation of X is doubled, its <i>E</i><sup>⦵</sup> is doubled.
        "如果把 X 的半方程式加倍，它的 <i>E</i><sup>⦵</sup> 也加倍。",
      ],
      hints: [
        // EN: A more positive <i>E</i><sup>⦵</sup> means the left-hand species is more easily reduced.
        "<i>E</i><sup>⦵</sup> 越正，表示左邊的物種越容易被還原。",
        // EN: One of the wrong statements is about kinetics, the other about stoichiometry.
        "錯誤的陳述中，一個與動力學有關，另一個與化學計量有關。",
      ],
      // EN: <p>More positive <i>E</i><sup>⦵</sup>: the oxidized form is more easily reduced (stronger oxidizing agent), so the reduced form gives up electrons less readily (weaker reducing agent). In a cell, reduction happens at X, the positive electrode. <i>E</i><sup>⦵</sup> says nothing about rate, and it is not multiplied by coefficients.</p>
      solution: "<p><i>E</i><sup>⦵</sup> 越正：氧化型越容易被還原（是越強的氧化劑），所以還原型越不容易放出電子（是越弱的還原劑）。在電池中，還原在 X 發生，X 是正極。<i>E</i><sup>⦵</sup> 與速率無關，也不會乘以係數。</p>",
      misconception: {
        // EN (option D): <i>E</i><sup>⦵</sup> values tell you about the position of equilibrium and spontaneity. They say nothing about rate.
        "3": "<i>E</i><sup>⦵</sup> 值告訴你平衡的位置和自發性，與速率無關。",
        // EN (option E): <i>E</i><sup>⦵</sup> does not depend on the amount: it is the same however the half-equation is multiplied.
        "4": "<i>E</i><sup>⦵</sup> 不取決於物質的量：無論半方程式乘以多少，它都是相同的。",
      },
    },

    // ── r3-2h-q009 · numeric · foundation · AHL · Reactivity 3.2.13 · 1 mark
    "r3-2h-q009": {
      // EN: <p>A voltaic cell is made from a zinc half-cell and a silver half-cell under standard conditions.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Half-equation</th><th scope="col" class="num"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class="chem">Zn^2+ + 2e- <=> Zn</span></td><td class="num">−0.76</td></tr><tr><td><span class="chem">Ag^+ + e- <=> Ag</span></td><td class="num">+0.80</td></tr></tbody></table></div><p>Calculate the standard cell potential, <i>E</i><sup>⦵</sup><sub>cell</sub>, in V.</p>
      stem: "<p>在標準條件下，用鋅半電池和銀半電池組成伏打電池。</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">半方程式</th><th scope=\"col\" class=\"num\"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class=\"chem\">Zn^2+ + 2e- <=> Zn</span></td><td class=\"num\">−0.76</td></tr><tr><td><span class=\"chem\">Ag^+ + e- <=> Ag</span></td><td class=\"num\">+0.80</td></tr></tbody></table></div><p>計算標準電池電勢 <i>E</i><sup>⦵</sup><sub>cell</sub>，以 V 表示。</p>",
      hints: [
        // EN: The half-cell with the more positive <i>E</i><sup>⦵</sup> is the cathode.
        "<i>E</i><sup>⦵</sup> 較正的半電池是陰極。",
        // EN: <i>E</i><sup>⦵</sup><sub>cell</sub> = <i>E</i><sup>⦵</sup>(cathode) − <i>E</i><sup>⦵</sup>(anode).
        "<i>E</i><sup>⦵</sup><sub>cell</sub> = <i>E</i><sup>⦵</sup>(陰極) − <i>E</i><sup>⦵</sup>(陽極)。",
      ],
      // EN: <div class="worked__math">Cathode: Ag (+0.80 V). Anode: Zn (−0.76 V).</div><div class="worked__math"><i>E</i><sup>⦵</sup><sub>cell</sub> = +0.80 − (−0.76) = <b>+1.56 V</b></div>
      solution: "<div class=\"worked__math\">陰極：Ag (+0.80 V)。陽極：Zn (−0.76 V)。</div><div class=\"worked__math\"><i>E</i><sup>⦵</sup><sub>cell</sub> = +0.80 − (−0.76) = <b>+1.56 V</b></div>",
    },

    // ── r3-2h-q010 · mcq · foundation · AHL · Reactivity 3.2.13 · 1 mark
    "r3-2h-q010": {
      // EN: <p>A voltaic cell is made from a magnesium half-cell (<i>E</i><sup>⦵</sup> = −2.37 V) and a copper half-cell (<i>E</i><sup>⦵</sup> = +0.34 V). Which row is correct?</p>
      stem: "<p>用鎂半電池（<i>E</i><sup>⦵</sup> = −2.37 V）和銅半電池（<i>E</i><sup>⦵</sup> = +0.34 V）組成伏打電池。哪一行是正確的？</p>",
      options: [
        // EN: Copper electrode: positive, cathode
        "銅電極：正極，陰極",
        // EN: Copper electrode: negative, anode
        "銅電極：負極，陽極",
        // EN: Magnesium electrode: positive, cathode
        "鎂電極：正極，陰極",
        // EN: Magnesium electrode: positive, anode
        "鎂電極：正極，陽極",
      ],
      hints: [
        // EN: The more positive <i>E</i><sup>⦵</sup> is reduced.
        "<i>E</i><sup>⦵</sup> 較正的被還原。",
        // EN: In a voltaic cell: cathode positive, anode negative.
        "在伏打電池中：陰極是正極，陽極是負極。",
      ],
      // EN: <p><span class="chem">Cu^2+</span> has the more positive <i>E</i><sup>⦵</sup>, so it is reduced at the copper electrode. Reduction happens at the cathode, which is the positive electrode of a voltaic cell. Magnesium is oxidized at the negative anode.</p>
      solution: "<p><span class=\"chem\">Cu^2+</span> 的 <i>E</i><sup>⦵</sup> 較正，所以它在銅電極上被還原。還原發生在陰極，即伏打電池的正極。鎂在負極的陽極被氧化。</p>",
      misconception: {
        // EN (option B): Copper has the more positive <i>E</i><sup>⦵</sup>, so <span class="chem">Cu^2+</span> is reduced there. Reduction happens at the cathode.
        "1": "銅的 <i>E</i><sup>⦵</sup> 較正，所以 <span class=\"chem\">Cu^2+</span> 在那裏被還原。還原發生在陰極。",
        // EN (option C): Magnesium has the more negative <i>E</i><sup>⦵</sup>, so it is oxidized. Oxidation happens at the anode.
        "2": "鎂的 <i>E</i><sup>⦵</sup> 較負，所以它被氧化。氧化發生在陽極。",
        // EN (option D): In a voltaic cell the anode is the negative electrode. (In an electrolytic cell it is positive.)
        "3": "在伏打電池中，陽極是負極。（在電解池中，陽極是正極。）",
      },
    },

    // ── r3-2h-q011 · mcq · foundation · AHL · Reactivity 3.2.13 · 1 mark
    "r3-2h-q011": {
      // EN: <p>In a voltaic cell made from a lead half-cell (<i>E</i><sup>⦵</sup> = −0.13 V) and a silver half-cell (<i>E</i><sup>⦵</sup> = +0.80 V), how do electrons move?</p>
      stem: "<p>在由鉛半電池（<i>E</i><sup>⦵</sup> = −0.13 V）和銀半電池（<i>E</i><sup>⦵</sup> = +0.80 V）組成的伏打電池中，電子怎樣移動？</p>",
      options: [
        // EN: From silver to lead, through the external wire
        "經外部導線，由銀到鉛",
        // EN: From lead to silver, through the external wire
        "經外部導線，由鉛到銀",
        // EN: From lead to silver, through the salt bridge
        "經鹽橋，由鉛到銀",
        // EN: From silver to lead, through the salt bridge
        "經鹽橋，由銀到鉛",
      ],
      hints: [
        // EN: Which metal is oxidized? It gives away the electrons.
        "哪種金屬被氧化？它放出電子。",
        // EN: What carries the current in the salt bridge?
        "鹽橋中是甚麼在傳送電流？",
      ],
      // EN: <p>Lead (−0.13 V) is oxidized: <span class="chem">Pb -> Pb^2+ + 2e-</span>. The electrons travel through the external wire to the silver electrode, where <span class="chem">Ag^+</span> is reduced. Ions, not electrons, move through the salt bridge.</p>
      solution: "<p>鉛（−0.13 V）被氧化：<span class=\"chem\">Pb -> Pb^2+ + 2e-</span>。電子經外部導線流向銀電極，<span class=\"chem\">Ag^+</span> 在那裏被還原。在鹽橋中移動的是離子，不是電子。</p>",
      misconception: {
        // EN (option A): Electrons leave the anode, where oxidation happens. Lead has the more negative <i>E</i><sup>⦵</sup>, so lead is the anode.
        "0": "電子離開發生氧化的陽極。鉛的 <i>E</i><sup>⦵</sup> 較負，所以鉛是陽極。",
        // EN (option C): Electrons never travel through the salt bridge. Ions move in the salt bridge; electrons move in the wire.
        "2": "電子永遠不會經過鹽橋。在鹽橋中移動的是離子；在導線中移動的是電子。",
        // EN (option D): Electrons do not move through the salt bridge, and they flow from the anode (lead), not from silver.
        "3": "電子不會經過鹽橋，而且它們是由陽極（鉛）流出，不是由銀流出。",
      },
    },

    // ── r3-2h-q012 · mcq · exam · AHL · Reactivity 3.2.13 · 1 mark
    "r3-2h-q012": {
      // EN: <p>Calculate <i>E</i><sup>⦵</sup><sub>cell</sub> for this reaction under standard conditions.</p><p><span class="chem">Al(s) + 3Ag^+(aq) -> Al^3+(aq) + 3Ag(s)</span></p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Half-equation</th><th scope="col" class="num"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class="chem">Al^3+ + 3e- <=> Al</span></td><td class="num">−1.66</td></tr><tr><td><span class="chem">Ag^+ + e- <=> Ag</span></td><td class="num">+0.80</td></tr></tbody></table></div>
      stem: "<p>計算這個反應在標準條件下的 <i>E</i><sup>⦵</sup><sub>cell</sub>。</p><p><span class=\"chem\">Al(s) + 3Ag^+(aq) -> Al^3+(aq) + 3Ag(s)</span></p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">半方程式</th><th scope=\"col\" class=\"num\"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class=\"chem\">Al^3+ + 3e- <=> Al</span></td><td class=\"num\">−1.66</td></tr><tr><td><span class=\"chem\">Ag^+ + e- <=> Ag</span></td><td class=\"num\">+0.80</td></tr></tbody></table></div>",
      options: [
        // EN: −0.86 V
        "−0.86 V",
        // EN: +0.86 V
        "+0.86 V",
        // EN: +2.46 V
        "+2.46 V",
        // EN: +4.06 V
        "+4.06 V",
      ],
      hints: [
        // EN: Silver ions are reduced (cathode); aluminium is oxidized (anode).
        "銀離子被還原（陰極）；鋁被氧化（陽極）。",
        // EN: Do not multiply by 3.
        "不要乘以 3。",
      ],
      // EN: <div class="worked__math"><i>E</i><sup>⦵</sup><sub>cell</sub> = <i>E</i><sup>⦵</sup>(cathode) − <i>E</i><sup>⦵</sup>(anode)</div><div class="worked__math">= +0.80 − (−1.66) = <b>+2.46 V</b></div><p>The coefficient 3 balances the electrons. It does not change <i>E</i><sup>⦵</sup>.</p>
      solution: "<div class=\"worked__math\"><i>E</i><sup>⦵</sup><sub>cell</sub> = <i>E</i><sup>⦵</sup>(陰極) − <i>E</i><sup>⦵</sup>(陽極)</div><div class=\"worked__math\">= +0.80 − (−1.66) = <b>+2.46 V</b></div><p>係數 3 是用來使電子數平衡的，不會改變 <i>E</i><sup>⦵</sup>。</p>",
      misconception: {
        // EN (option A): This adds the two values as written: +0.80 + (−1.66). Subtract the anode value from the cathode value instead.
        "0": "這是把兩個數值照寫出來的樣子相加：+0.80 + (−1.66)。應該用陰極的數值減去陽極的數值。",
        // EN (option B): The sign of the aluminium value has been lost. +0.80 − (−1.66) is +0.80 + 1.66.
        "1": "鋁的數值的正負號丟失了。+0.80 − (−1.66) 等於 +0.80 + 1.66。",
        // EN (option D): This multiplies the silver value by 3. <i>E</i><sup>⦵</sup> values are never multiplied by the coefficients.
        "3": "這是把銀的數值乘以 3。<i>E</i><sup>⦵</sup> 值永遠不會乘以係數。",
      },
    },

    // ── r3-2h-q013 · mcq · exam · AHL · Reactivity 3.2.13 · 1 mark
    "r3-2h-q013": {
      // EN: <p>Use the data booklet values below. Which reaction is spontaneous under standard conditions?</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Half-equation</th><th scope="col" class="num"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class="chem">Cu^2+ + 2e- <=> Cu</span></td><td class="num">+0.34</td></tr><tr><td><span class="chem">2H^+ + 2e- <=> H2</span></td><td class="num">0.00</td></tr><tr><td><span class="chem">I2 + 2e- <=> 2I^-</span></td><td class="num">+0.54</td></tr><tr><td><span class="chem">Br2 + 2e- <=> 2Br^-</span></td><td class="num">+1.07</td></tr><tr><td><span class="chem">Cl2 + 2e- <=> 2Cl^-</span></td><td class="num">+1.36</td></tr></tbody></table></div>
      stem: "<p>利用以下數據手冊的數值。哪一個反應在標準條件下是自發的？</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">半方程式</th><th scope=\"col\" class=\"num\"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class=\"chem\">Cu^2+ + 2e- <=> Cu</span></td><td class=\"num\">+0.34</td></tr><tr><td><span class=\"chem\">2H^+ + 2e- <=> H2</span></td><td class=\"num\">0.00</td></tr><tr><td><span class=\"chem\">I2 + 2e- <=> 2I^-</span></td><td class=\"num\">+0.54</td></tr><tr><td><span class=\"chem\">Br2 + 2e- <=> 2Br^-</span></td><td class=\"num\">+1.07</td></tr><tr><td><span class=\"chem\">Cl2 + 2e- <=> 2Cl^-</span></td><td class=\"num\">+1.36</td></tr></tbody></table></div>",
      options: [
        // EN: <span class="chem">Br2 + 2I^- -> 2Br^- + I2</span>
        "<span class=\"chem\">Br2 + 2I^- -> 2Br^- + I2</span>",
        // EN: <span class="chem">I2 + 2Cl^- -> 2I^- + Cl2</span>
        "<span class=\"chem\">I2 + 2Cl^- -> 2I^- + Cl2</span>",
        // EN: <span class="chem">Cu + 2H^+ -> Cu^2+ + H2</span>
        "<span class=\"chem\">Cu + 2H^+ -> Cu^2+ + H2</span>",
        // EN: <span class="chem">I2 + 2Br^- -> 2I^- + Br2</span>
        "<span class=\"chem\">I2 + 2Br^- -> 2I^- + Br2</span>",
      ],
      hints: [
        // EN: For each equation, find the species that is reduced and the species that is oxidized.
        "對每條方程式，找出被還原的物種和被氧化的物種。",
        // EN: <i>E</i><sup>⦵</sup><sub>cell</sub> = <i>E</i><sup>⦵</sup>(species reduced) − <i>E</i><sup>⦵</sup>(species oxidized). Spontaneous if positive.
        "<i>E</i><sup>⦵</sup><sub>cell</sub> = <i>E</i><sup>⦵</sup>(被還原的物種) − <i>E</i><sup>⦵</sup>(被氧化的物種)。為正就是自發。",
      ],
      // EN: <div class="worked__math">Br<sub>2</sub> is reduced (+1.07 V); I<sup>−</sup> is oxidized (+0.54 V).</div><div class="worked__math"><i>E</i><sup>⦵</sup><sub>cell</sub> = +1.07 − (+0.54) = +0.53 V, positive, so spontaneous.</div><p>The other three all give a negative <i>E</i><sup>⦵</sup><sub>cell</sub>.</p>
      solution: "<div class=\"worked__math\">Br<sub>2</sub> 被還原 (+1.07 V)；I<sup>−</sup> 被氧化 (+0.54 V)。</div><div class=\"worked__math\"><i>E</i><sup>⦵</sup><sub>cell</sub> = +1.07 − (+0.54) = +0.53 V，為正，所以是自發的。</div><p>其餘三個都給出負的 <i>E</i><sup>⦵</sup><sub>cell</sub>。</p>",
      misconception: {
        // EN (option B): Here <span class="chem">I2</span> would oxidize <span class="chem">Cl^-</span>. <i>E</i><sup>⦵</sup><sub>cell</sub> = +0.54 − (+1.36) = −0.82 V, so it does not happen. The reverse is spontaneous.
        "1": "這裏是 <span class=\"chem\">I2</span> 要氧化 <span class=\"chem\">Cl^-</span>。<i>E</i><sup>⦵</sup><sub>cell</sub> = +0.54 − (+1.36) = −0.82 V，所以不會發生。自發的是逆反應。",
        // EN (option C): Here <span class="chem">H^+</span> would oxidize copper. <i>E</i><sup>⦵</sup><sub>cell</sub> = 0.00 − (+0.34) = −0.34 V. Copper does not react with dilute acids.
        "2": "這裏是 <span class=\"chem\">H^+</span> 要氧化銅。<i>E</i><sup>⦵</sup><sub>cell</sub> = 0.00 − (+0.34) = −0.34 V。銅不會與稀酸反應。",
        // EN (option D): Here <span class="chem">I2</span> would oxidize <span class="chem">Br^-</span>. <i>E</i><sup>⦵</sup><sub>cell</sub> = +0.54 − (+1.07) = −0.53 V, so it is not spontaneous.
        "3": "這裏是 <span class=\"chem\">I2</span> 要氧化 <span class=\"chem\">Br^-</span>。<i>E</i><sup>⦵</sup><sub>cell</sub> = +0.54 − (+1.07) = −0.53 V，所以不是自發的。",
      },
    },

    // ── r3-2h-q014 · numeric · exam · AHL · Reactivity 3.2.13 · 1 mark
    "r3-2h-q014": {
      // EN: <p>Chlorine oxidizes iron(II) ions:</p><p><span class="chem">Cl2(aq) + 2Fe^2+(aq) -> 2Cl^-(aq) + 2Fe^3+(aq)</span></p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Half-equation</th><th scope="col" class="num"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class="chem">Fe^3+ + e- <=> Fe^2+</span></td><td class="num">+0.77</td></tr><tr><td><span class="chem">Cl2 + 2e- <=> 2Cl^-</span></td><td class="num">+1.36</td></tr></tbody></table></div><p>Calculate <i>E</i><sup>⦵</sup><sub>cell</sub> for this reaction, in V.</p>
      stem: "<p>氯氧化鐵(II)離子：</p><p><span class=\"chem\">Cl2(aq) + 2Fe^2+(aq) -> 2Cl^-(aq) + 2Fe^3+(aq)</span></p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">半方程式</th><th scope=\"col\" class=\"num\"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class=\"chem\">Fe^3+ + e- <=> Fe^2+</span></td><td class=\"num\">+0.77</td></tr><tr><td><span class=\"chem\">Cl2 + 2e- <=> 2Cl^-</span></td><td class=\"num\">+1.36</td></tr></tbody></table></div><p>計算這個反應的 <i>E</i><sup>⦵</sup><sub>cell</sub>，以 V 表示。</p>",
      hints: [
        // EN: Chlorine is reduced. Which half-equation is reversed?
        "氯被還原。哪一條半方程式要反轉？",
        // EN: Do not multiply the iron value by 2.
        "不要把鐵的數值乘以 2。",
      ],
      // EN: <div class="worked__math"><i>E</i><sup>⦵</sup><sub>cell</sub> = <i>E</i><sup>⦵</sup>(Cl<sub>2</sub>/Cl<sup>−</sup>) − <i>E</i><sup>⦵</sup>(Fe<sup>3+</sup>/Fe<sup>2+</sup>)</div><div class="worked__math">= +1.36 − (+0.77) = <b>+0.59 V</b></div>
      solution: "<div class=\"worked__math\"><i>E</i><sup>⦵</sup><sub>cell</sub> = <i>E</i><sup>⦵</sup>(Cl<sub>2</sub>/Cl<sup>−</sup>) − <i>E</i><sup>⦵</sup>(Fe<sup>3+</sup>/Fe<sup>2+</sup>)</div><div class=\"worked__math\">= +1.36 − (+0.77) = <b>+0.59 V</b></div>",
    },

    // ── r3-2h-q015 · short · exam · AHL · Reactivity 3.2.13 · 3 marks
    "r3-2h-q015": {
      // EN: <p>A student wants to know whether acidified potassium manganate(VII) can oxidize chloride ions to chlorine under standard conditions.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Half-equation</th><th scope="col" class="num"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class="chem">Cl2 + 2e- <=> 2Cl^-</span></td><td class="num">+1.36</td></tr><tr><td><span class="chem">MnO4^- + 8H^+ + 5e- <=> Mn^2+ + 4H2O</span></td><td class="num">+1.51</td></tr></tbody></table></div><p>Deduce whether the reaction is spontaneous. Include the overall equation and <i>E</i><sup>⦵</sup><sub>cell</sub>.</p>
      stem: "<p>一名學生想知道，在標準條件下，酸化的錳(VII)酸鉀能否把氯離子氧化成氯。</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">半方程式</th><th scope=\"col\" class=\"num\"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class=\"chem\">Cl2 + 2e- <=> 2Cl^-</span></td><td class=\"num\">+1.36</td></tr><tr><td><span class=\"chem\">MnO4^- + 8H^+ + 5e- <=> Mn^2+ + 4H2O</span></td><td class=\"num\">+1.51</td></tr></tbody></table></div><p>推斷 (deduce) 這個反應是否自發。答案要包括總方程式和 <i>E</i><sup>⦵</sup><sub>cell</sub>。</p>",
      hints: [
        // EN: Manganate(VII) has the more positive <i>E</i><sup>⦵</sup>, so it is the one that is reduced.
        "錳(VII)酸根的 <i>E</i><sup>⦵</sup> 較正，所以被還原的是它。",
        // EN: To balance: the manganese half-equation uses 5 electrons, the chlorine one 2. Find the lowest common multiple.
        "配平方法：錳的半方程式有 5 個電子，氯的有 2 個。找出最小公倍數。",
      ],
      // EN: <div class="worked__math"><i>E</i><sup>⦵</sup><sub>cell</sub> = +1.51 − (+1.36) = +0.15 V → spontaneous</div><div class="worked__math">×2: <span class="chem">2MnO4^- + 16H^+ + 10e- -> 2Mn^2+ + 8H2O</span></div><div class="worked__math">×5: <span class="chem">10Cl^- -> 5Cl2 + 10e-</span></div><div class="worked__math"><span class="chem">2MnO4^- + 16H^+ + 10Cl^- -> 2Mn^2+ + 8H2O + 5Cl2</span></div>
      solution: "<div class=\"worked__math\"><i>E</i><sup>⦵</sup><sub>cell</sub> = +1.51 − (+1.36) = +0.15 V → 自發</div><div class=\"worked__math\">×2：<span class=\"chem\">2MnO4^- + 16H^+ + 10e- -> 2Mn^2+ + 8H2O</span></div><div class=\"worked__math\">×5：<span class=\"chem\">10Cl^- -> 5Cl2 + 10e-</span></div><div class=\"worked__math\"><span class=\"chem\">2MnO4^- + 16H^+ + 10Cl^- -> 2Mn^2+ + 8H2O + 5Cl2</span></div>",
      // EN: <p><span class="chem">MnO4^-</span> is reduced and <span class="chem">Cl^-</span> is oxidized. <i>E</i><sup>⦵</sup><sub>cell</sub> = +1.51 − (+1.36) = +0.15 V. This is positive, so the reaction is spontaneous under standard conditions.</p><p><span class="chem">2MnO4^- + 16H^+ + 10Cl^- -> 2Mn^2+ + 8H2O + 5Cl2</span></p>
      answer: "<p><span class=\"chem\">MnO4^-</span> 被還原，<span class=\"chem\">Cl^-</span> 被氧化。<i>E</i><sup>⦵</sup><sub>cell</sub> = +1.51 − (+1.36) = +0.15 V。這是正數，所以反應在標準條件下是自發的。</p><p><span class=\"chem\">2MnO4^- + 16H^+ + 10Cl^- -> 2Mn^2+ + 8H2O + 5Cl2</span></p>",
      markscheme: [
        // EN: <span class="chem">MnO4^-</span> is reduced / is the oxidizing agent AND <i>E</i><sup>⦵</sup><sub>cell</sub> = +0.15 V.
        "<span class=\"chem\">MnO4^-</span> 被還原 / 是氧化劑，並且 <i>E</i><sup>⦵</sup><sub>cell</sub> = +0.15 V。",
        // EN: <i>E</i><sup>⦵</sup><sub>cell</sub> is positive, so the reaction is spontaneous (under standard conditions).
        "<i>E</i><sup>⦵</sup><sub>cell</sub> 為正，所以反應是自發的（在標準條件下）。",
        // EN: Balanced equation: <span class="chem">2MnO4^- + 16H^+ + 10Cl^- -> 2Mn^2+ + 8H2O + 5Cl2</span>.
        "配平的方程式：<span class=\"chem\">2MnO4^- + 16H^+ + 10Cl^- -> 2Mn^2+ + 8H2O + 5Cl2</span>。",
      ],
    },

    // ── r3-2h-q016 · numeric · challenge · AHL · Reactivity 3.2.13 · 2 marks
    "r3-2h-q016": {
      // EN: <p>A half-cell of an unknown metal M in a 1.00 <span class="unit">mol dm-3</span> solution of <span class="chem">M^2+</span> is connected to a standard copper half-cell (<i>E</i><sup>⦵</sup> = +0.34 V). The cell potential is 1.52 V, and the copper electrode is positive.</p><p>Determine the standard electrode potential of the <span class="chem">M^2+</span> / M half-cell, in V.</p>
      stem: "<p>把一個未知金屬 M 的半電池（浸在 1.00 <span class=\"unit\">mol dm-3</span> 的 <span class=\"chem\">M^2+</span> 溶液中）連接到標準銅半電池（<i>E</i><sup>⦵</sup> = +0.34 V）。電池電勢為 1.52 V，銅電極是正極。</p><p>求 <span class=\"chem\">M^2+</span> / M 半電池的標準電極電勢，以 V 表示。</p>",
      hints: [
        // EN: Copper is the cathode, so M is the anode.
        "銅是陰極，所以 M 是陽極。",
        // EN: Rearrange <i>E</i><sup>⦵</sup><sub>cell</sub> = <i>E</i><sup>⦵</sup>(cathode) − <i>E</i><sup>⦵</sup>(anode).
        "重新整理 <i>E</i><sup>⦵</sup><sub>cell</sub> = <i>E</i><sup>⦵</sup>(陰極) − <i>E</i><sup>⦵</sup>(陽極)。",
      ],
      // EN: <div class="worked__math">1.52 = +0.34 − <i>E</i><sup>⦵</sup>(M<sup>2+</sup>/M)</div><div class="worked__math"><i>E</i><sup>⦵</sup>(M<sup>2+</sup>/M) = 0.34 − 1.52 = <b>−1.18 V</b></div><p>This matches manganese in the data booklet.</p>
      solution: "<div class=\"worked__math\">1.52 = +0.34 − <i>E</i><sup>⦵</sup>(M<sup>2+</sup>/M)</div><div class=\"worked__math\"><i>E</i><sup>⦵</sup>(M<sup>2+</sup>/M) = 0.34 − 1.52 = <b>−1.18 V</b></div><p>這與數據手冊中的錳相符。</p>",
    },

    // ── r3-2h-q017 · multi · challenge · AHL · Reactivity 3.2.13 · 2 marks
    "r3-2h-q017": {
      // EN: <p>Use the data booklet values below.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Half-equation</th><th scope="col" class="num"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class="chem">Zn^2+ + 2e- <=> Zn</span></td><td class="num">−0.76</td></tr><tr><td><span class="chem">Fe^2+ + 2e- <=> Fe</span></td><td class="num">−0.45</td></tr><tr><td><span class="chem">Ni^2+ + 2e- <=> Ni</span></td><td class="num">−0.26</td></tr><tr><td><span class="chem">2H^+ + 2e- <=> H2</span></td><td class="num">0.00</td></tr><tr><td><span class="chem">Cu^2+ + 2e- <=> Cu</span></td><td class="num">+0.34</td></tr><tr><td><span class="chem">I2 + 2e- <=> 2I^-</span></td><td class="num">+0.54</td></tr><tr><td><span class="chem">Fe^3+ + e- <=> Fe^2+</span></td><td class="num">+0.77</td></tr><tr><td><span class="chem">Br2 + 2e- <=> 2Br^-</span></td><td class="num">+1.07</td></tr></tbody></table></div><p>Which species can reduce <span class="chem">I2</span> to <span class="chem">I^-</span> but <strong>cannot</strong> reduce <span class="chem">Fe^2+</span> to <span class="chem">Fe</span>, under standard conditions? Select <strong>all</strong> that apply.</p>
      stem: "<p>利用以下數據手冊的數值。</p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">半方程式</th><th scope=\"col\" class=\"num\"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class=\"chem\">Zn^2+ + 2e- <=> Zn</span></td><td class=\"num\">−0.76</td></tr><tr><td><span class=\"chem\">Fe^2+ + 2e- <=> Fe</span></td><td class=\"num\">−0.45</td></tr><tr><td><span class=\"chem\">Ni^2+ + 2e- <=> Ni</span></td><td class=\"num\">−0.26</td></tr><tr><td><span class=\"chem\">2H^+ + 2e- <=> H2</span></td><td class=\"num\">0.00</td></tr><tr><td><span class=\"chem\">Cu^2+ + 2e- <=> Cu</span></td><td class=\"num\">+0.34</td></tr><tr><td><span class=\"chem\">I2 + 2e- <=> 2I^-</span></td><td class=\"num\">+0.54</td></tr><tr><td><span class=\"chem\">Fe^3+ + e- <=> Fe^2+</span></td><td class=\"num\">+0.77</td></tr><tr><td><span class=\"chem\">Br2 + 2e- <=> 2Br^-</span></td><td class=\"num\">+1.07</td></tr></tbody></table></div><p>在標準條件下，哪些物種能把 <span class=\"chem\">I2</span> 還原成 <span class=\"chem\">I^-</span>，但<strong>不能</strong>把 <span class=\"chem\">Fe^2+</span> 還原成 <span class=\"chem\">Fe</span>？選出<strong>所有</strong>適用的。</p>",
      options: [
        // EN: <span class="chem">Zn</span>
        "<span class=\"chem\">Zn</span>",
        // EN: <span class="chem">Ni</span>
        "<span class=\"chem\">Ni</span>",
        // EN: <span class="chem">H2</span>
        "<span class=\"chem\">H2</span>",
        // EN: <span class="chem">Cu</span>
        "<span class=\"chem\">Cu</span>",
        // EN: <span class="chem">Fe^2+</span>
        "<span class=\"chem\">Fe^2+</span>",
        // EN: <span class="chem">Br^-</span>
        "<span class=\"chem\">Br^-</span>",
      ],
      hints: [
        // EN: To reduce <span class="chem">I2</span>, the reducing agent's half-equation must have <i>E</i><sup>⦵</sup> less positive than +0.54 V.
        "要還原 <span class=\"chem\">I2</span>，還原劑的半方程式的 <i>E</i><sup>⦵</sup> 必須比 +0.54 V 較不正。",
        // EN: To be unable to reduce <span class="chem">Fe^2+</span>, its <i>E</i><sup>⦵</sup> must be more positive than −0.45 V.
        "要不能還原 <span class=\"chem\">Fe^2+</span>，它的 <i>E</i><sup>⦵</sup> 必須比 −0.45 V 更正。",
      ],
      // EN: <p>The reducing agent must come from a half-equation with <i>E</i><sup>⦵</sup> between −0.45 V and +0.54 V. These are Ni (−0.26 V), H<sub>2</sub> (0.00 V) and Cu (+0.34 V). Zn is too strong; <span class="chem">Fe^2+</span> and <span class="chem">Br^-</span> are too weak.</p>
      solution: "<p>還原劑所屬半方程式的 <i>E</i><sup>⦵</sup> 必須介乎 −0.45 V 和 +0.54 V 之間。這些是 Ni (−0.26 V)、H<sub>2</sub> (0.00 V) 和 Cu (+0.34 V)。Zn 太強；<span class=\"chem\">Fe^2+</span> 和 <span class=\"chem\">Br^-</span> 太弱。</p>",
      misconception: {
        // EN (option A): Zinc (−0.76 V) is below iron on the ladder, so it is a strong enough reducing agent to reduce <span class="chem">Fe^2+</span> as well.
        "0": "鋅（−0.76 V）在階梯上位於鐵之下，所以它是足夠強的還原劑，連 <span class=\"chem\">Fe^2+</span> 也可以還原。",
        // EN (option E): <span class="chem">Fe^2+</span> as a reducing agent belongs to the +0.77 V half-equation. That is above iodine, so it cannot reduce <span class="chem">I2</span>.
        "4": "<span class=\"chem\">Fe^2+</span> 作為還原劑，屬於 +0.77 V 的半方程式。那比碘高，所以它不能還原 <span class=\"chem\">I2</span>。",
        // EN (option F): <span class="chem">Br^-</span> belongs to the +1.07 V half-equation, above iodine, so it cannot reduce <span class="chem">I2</span>.
        "5": "<span class=\"chem\">Br^-</span> 屬於 +1.07 V 的半方程式，比碘高，所以它不能還原 <span class=\"chem\">I2</span>。",
      },
    },

    // ── r3-2h-q018 · short · challenge · AHL · Reactivity 3.2.13 · 2 marks
    "r3-2h-q018": {
      // EN: <p><i>E</i><sup>⦵</sup><sub>cell</sub> for the reaction between magnesium and water is large and positive. Yet a piece of magnesium ribbon in cold water shows almost no visible reaction.</p><p>Suggest two reasons why a positive <i>E</i><sup>⦵</sup><sub>cell</sub> does not guarantee that a reaction will be seen.</p>
      stem: "<p>鎂和水反應的 <i>E</i><sup>⦵</sup><sub>cell</sub> 是很大的正數。可是，把鎂帶放進冷水中，幾乎看不到反應。</p><p>提出 (suggest) 兩個原因，說明為甚麼正的 <i>E</i><sup>⦵</sup><sub>cell</sub> 並不保證可以看到反應。</p>",
      hints: [
        // EN: Think about kinetics (Reactivity 2.2).
        "想一想動力學（Reactivity 2.2）。",
        // EN: What conditions does a "standard" value assume?
        "「標準」數值假設了甚麼條件？",
      ],
      // EN: <p>Spontaneous does not mean fast. A high activation energy or a protective surface layer can make a favourable reaction too slow to see. And <i>E</i><sup>⦵</sup><sub>cell</sub> is calculated for standard conditions, which may not apply.</p>
      solution: "<p>自發不等於快。很高的活化能或保護性的表面層，可以令有利的反應慢得看不到。此外，<i>E</i><sup>⦵</sup><sub>cell</sub> 是按標準條件計算的，實際情況可能並非如此。</p>",
      // EN: <p><i>E</i><sup>⦵</sup><sub>cell</sub> shows that a reaction is thermodynamically favourable, but says nothing about its rate: the activation energy may be high, so the reaction is very slow (here a surface oxide layer also protects the metal). Also, <i>E</i><sup>⦵</sup><sub>cell</sub> applies to standard conditions; real concentrations, pressures or temperature may differ.</p>
      answer: "<p><i>E</i><sup>⦵</sup><sub>cell</sub> 顯示反應在熱力學上是有利的，但沒有說明它的速率：活化能可能很高，所以反應非常慢（這裏表面的氧化物層也保護着金屬）。此外，<i>E</i><sup>⦵</sup><sub>cell</sub> 適用於標準條件；實際的濃度、壓強或溫度可能不同。</p>",
      markscheme: [
        // EN: <i>E</i><sup>⦵</sup> / <i>E</i><sup>⦵</sup><sub>cell</sub> gives no information about rate / the activation energy may be high / the reaction may be very slow (accept: a protective oxide layer).
        "<i>E</i><sup>⦵</sup> / <i>E</i><sup>⦵</sup><sub>cell</sub> 沒有提供有關速率的資訊 / 活化能可能很高 / 反應可能非常慢（接受：保護性的氧化物層）。",
        // EN: Conditions are not standard (concentration, pressure or temperature differ from standard values).
        "條件不是標準條件（濃度、壓強或溫度與標準值不同）。",
      ],
    },

    // ── r3-2h-q019 · mcq · foundation · AHL · Reactivity 3.2.14 · 1 mark
    "r3-2h-q019": {
      // EN: <p>A redox reaction has a positive <i>E</i><sup>⦵</sup><sub>cell</sub>. What can be deduced about Δ<i>G</i><sup>⦵</sup> for the reaction?</p>
      stem: "<p>某氧化還原反應的 <i>E</i><sup>⦵</sup><sub>cell</sub> 為正。關於這個反應的 Δ<i>G</i><sup>⦵</sup>，可以推斷出甚麼？</p>",
      options: [
        // EN: Δ<i>G</i><sup>⦵</sup> is positive, so the reaction is spontaneous.
        "Δ<i>G</i><sup>⦵</sup> 為正，所以反應是自發的。",
        // EN: Δ<i>G</i><sup>⦵</sup> is negative, so the reaction is spontaneous.
        "Δ<i>G</i><sup>⦵</sup> 為負，所以反應是自發的。",
        // EN: Δ<i>G</i><sup>⦵</sup> is positive, so the reaction is not spontaneous.
        "Δ<i>G</i><sup>⦵</sup> 為正，所以反應不是自發的。",
        // EN: Δ<i>G</i><sup>⦵</sup> is zero.
        "Δ<i>G</i><sup>⦵</sup> 為零。",
      ],
      hints: [
        // EN: Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup>. <i>n</i> and <i>F</i> are always positive.
        "Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup>。<i>n</i> 和 <i>F</i> 永遠是正數。",
      ],
      // EN: <p>Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup>. With <i>n</i> and <i>F</i> positive, a positive <i>E</i><sup>⦵</sup><sub>cell</sub> gives a negative Δ<i>G</i><sup>⦵</sup>: the reaction is spontaneous.</p>
      solution: "<p>Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup>。<i>n</i> 和 <i>F</i> 為正，所以正的 <i>E</i><sup>⦵</sup><sub>cell</sub> 給出負的 Δ<i>G</i><sup>⦵</sup>：反應是自發的。</p>",
      misconception: {
        // EN (option A): A spontaneous reaction has a negative Δ<i>G</i><sup>⦵</sup> (Reactivity 1.4). The two signs are linked by the minus sign in Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup>.
        "0": "自發反應的 Δ<i>G</i><sup>⦵</sup> 為負（Reactivity 1.4）。兩個正負號由 Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup> 中的負號連繫起來。",
        // EN (option C): Because of the minus sign in Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup>, a positive <i>E</i><sup>⦵</sup><sub>cell</sub> gives a negative Δ<i>G</i><sup>⦵</sup>.
        "2": "由於 Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup> 中有負號，正的 <i>E</i><sup>⦵</sup><sub>cell</sub> 給出負的 Δ<i>G</i><sup>⦵</sup>。",
        // EN (option D): Δ<i>G</i><sup>⦵</sup> is zero only when <i>E</i><sup>⦵</sup><sub>cell</sub> is zero.
        "3": "只有當 <i>E</i><sup>⦵</sup><sub>cell</sub> 為零時，Δ<i>G</i><sup>⦵</sup> 才為零。",
      },
    },

    // ── r3-2h-q020 · numeric · foundation · AHL · Reactivity 3.2.14 · 2 marks
    "r3-2h-q020": {
      // EN: <p>For the reaction <span class="chem">Mg(s) + Cu^2+(aq) -> Mg^2+(aq) + Cu(s)</span>, <i>E</i><sup>⦵</sup><sub>cell</sub> = +2.71 V.</p><p>Calculate Δ<i>G</i><sup>⦵</sup>, in <span class="unit">kJ mol-1</span>. Use <i>F</i> = 9.65 × 10<sup>4</sup> <span class="unit">C mol-1</span>.</p>
      stem: "<p>對於反應 <span class=\"chem\">Mg(s) + Cu^2+(aq) -> Mg^2+(aq) + Cu(s)</span>，<i>E</i><sup>⦵</sup><sub>cell</sub> = +2.71 V。</p><p>計算 Δ<i>G</i><sup>⦵</sup>，以 <span class=\"unit\">kJ mol-1</span> 表示。使用 <i>F</i> = 9.65 × 10<sup>4</sup> <span class=\"unit\">C mol-1</span>。</p>",
      hints: [
        // EN: How many electrons are transferred in the equation as written?
        "按所寫的方程式，轉移了多少個電子？",
        // EN: Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup> gives J mol<sup>−1</sup>. Divide by 1000 for kJ.
        "Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup> 得出 J mol<sup>−1</sup>。除以 1000 得出 kJ。",
      ],
      // EN: <div class="worked__math"><i>n</i> = 2 (each Mg gives two electrons to one Cu<sup>2+</sup>)</div><div class="worked__math">Δ<i>G</i><sup>⦵</sup> = −2 × 96 500 × 2.71 = −523 030 J mol<sup>−1</sup></div><div class="worked__math">= <b>−523 kJ mol<sup>−1</sup></b></div>
      solution: "<div class=\"worked__math\"><i>n</i> = 2（每個 Mg 給一個 Cu<sup>2+</sup> 兩個電子）</div><div class=\"worked__math\">Δ<i>G</i><sup>⦵</sup> = −2 × 96 500 × 2.71 = −523 030 J mol<sup>−1</sup></div><div class=\"worked__math\">= <b>−523 kJ mol<sup>−1</sup></b></div>",
    },

    // ── r3-2h-q021 · numeric · exam · AHL · Reactivity 3.2.14 · 2 marks
    "r3-2h-q021": {
      // EN: <p>Chlorine reacts with bromide ions: <span class="chem">Cl2 + 2Br^- -> 2Cl^- + Br2</span></p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Half-equation</th><th scope="col" class="num"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class="chem">Br2 + 2e- <=> 2Br^-</span></td><td class="num">+1.07</td></tr><tr><td><span class="chem">Cl2 + 2e- <=> 2Cl^-</span></td><td class="num">+1.36</td></tr></tbody></table></div><p>Calculate Δ<i>G</i><sup>⦵</sup> for this reaction, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>氯與溴離子反應：<span class=\"chem\">Cl2 + 2Br^- -> 2Cl^- + Br2</span></p><div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\">半方程式</th><th scope=\"col\" class=\"num\"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class=\"chem\">Br2 + 2e- <=> 2Br^-</span></td><td class=\"num\">+1.07</td></tr><tr><td><span class=\"chem\">Cl2 + 2e- <=> 2Cl^-</span></td><td class=\"num\">+1.36</td></tr></tbody></table></div><p>計算這個反應的 Δ<i>G</i><sup>⦵</sup>，以 <span class=\"unit\">kJ mol-1</span> 表示。</p>",
      hints: [
        // EN: <i>E</i><sup>⦵</sup><sub>cell</sub> = +1.36 − (+1.07). Then find <i>n</i> from the equation.
        "<i>E</i><sup>⦵</sup><sub>cell</sub> = +1.36 − (+1.07)。然後由方程式求 <i>n</i>。",
        // EN: Two electrons pass from 2Br<sup>−</sup> to Cl<sub>2</sub>.
        "有兩個電子由 2Br<sup>−</sup> 轉移到 Cl<sub>2</sub>。",
      ],
      // EN: <div class="worked__math"><i>E</i><sup>⦵</sup><sub>cell</sub> = +1.36 − 1.07 = +0.29 V</div><div class="worked__math">Δ<i>G</i><sup>⦵</sup> = −2 × 96 500 × 0.29 = −55 970 J mol<sup>−1</sup></div><div class="worked__math">= <b>−56.0 kJ mol<sup>−1</sup></b></div>
      solution: "<div class=\"worked__math\"><i>E</i><sup>⦵</sup><sub>cell</sub> = +1.36 − 1.07 = +0.29 V</div><div class=\"worked__math\">Δ<i>G</i><sup>⦵</sup> = −2 × 96 500 × 0.29 = −55 970 J mol<sup>−1</sup></div><div class=\"worked__math\">= <b>−56.0 kJ mol<sup>−1</sup></b></div>",
    },

    // ── r3-2h-q022 · mcq · exam · AHL · Reactivity 3.2.14 · 1 mark
    "r3-2h-q022": {
      // EN: <p>For <span class="chem">Al(s) + 3Ag^+(aq) -> Al^3+(aq) + 3Ag(s)</span>, <i>E</i><sup>⦵</sup><sub>cell</sub> = +2.46 V. What is Δ<i>G</i><sup>⦵</sup>?</p>
      stem: "",
      options: [
        // EN: −237 <span class="unit">kJ mol-1</span>
        "",
        // EN: −712 <span class="unit">kJ mol-1</span>
        "",
        // EN: +712 <span class="unit">kJ mol-1</span>
        "",
        // EN: −2140 <span class="unit">kJ mol-1</span>
        "",
      ],
      hints: [
        // EN: <i>n</i> is the number of electrons transferred in the equation as written.
        "",
      ],
      // EN: <div class="worked__math"><i>n</i> = 3</div><div class="worked__math">Δ<i>G</i><sup>⦵</sup> = −3 × 96 500 × 2.46 = −712 170 J mol<sup>−1</sup> = <b>−712 kJ mol<sup>−1</sup></b></div>
      solution: "",
      misconception: {
        // EN (option A): This uses <i>n</i> = 1. Each aluminium atom loses three electrons, one to each of three silver ions, so <i>n</i> = 3.
        "0": "",
        // EN (option C): The minus sign has been lost. A positive <i>E</i><sup>⦵</sup><sub>cell</sub> always gives a negative Δ<i>G</i><sup>⦵</sup>.
        "2": "",
        // EN (option D): This multiplies by 3 twice: once in <i>n</i> and once more by tripling <i>E</i><sup>⦵</sup><sub>cell</sub>. <i>E</i><sup>⦵</sup><sub>cell</sub> is never multiplied.
        "3": "",
      },
    },

    // ── r3-2h-q023 · numeric · exam · AHL · Reactivity 3.2.14 · 3 marks
    "r3-2h-q023": {
      // EN: <p>Iron(III) ions oxidize iodide ions:</p><p><span class="chem">2Fe^3+(aq) + 2I^-(aq) -> 2Fe^2+(aq) + I2(aq)</span></p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Half-equation</th><th scope="col" class="num"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class="chem">I2 + 2e- <=> 2I^-</span></td><td class="num">+0.54</td></tr><tr><td><span class="chem">Fe^3+ + e- <=> Fe^2+</span></td><td class="num">+0.77</td></tr></tbody></table></div><p>Determine Δ<i>G</i><sup>⦵</sup> for this reaction, in <span class="unit">kJ mol-1</span>.</p>
      stem: "",
      hints: [
        // EN: First find <i>E</i><sup>⦵</sup><sub>cell</sub>. Which species is reduced?
        "",
        // EN: Two electrons are transferred in the equation as written.
        "",
      ],
      // EN: <div class="worked__math"><i>E</i><sup>⦵</sup><sub>cell</sub> = +0.77 − (+0.54) = +0.23 V</div><div class="worked__math"><i>n</i> = 2</div><div class="worked__math">Δ<i>G</i><sup>⦵</sup> = −2 × 96 500 × 0.23 = −44 390 J mol<sup>−1</sup> = <b>−44.4 kJ mol<sup>−1</sup></b></div>
      solution: "",
    },

    // ── r3-2h-q024 · short · challenge · AHL · Reactivity 3.2.14 · 2 marks
    "r3-2h-q024": {
      // EN: <p>Two equations describe the same reaction:</p><p>(1) <span class="chem">Cu + 2Ag^+ -> Cu^2+ + 2Ag</span></p><p>(2) <span class="chem">2Cu + 4Ag^+ -> 2Cu^2+ + 4Ag</span></p><p>Compare <i>E</i><sup>⦵</sup><sub>cell</sub> and Δ<i>G</i><sup>⦵</sup> for equations (1) and (2). Explain your answer.</p>
      stem: "",
      hints: [
        // EN: Does a voltage depend on how much of the reaction there is?
        "",
        // EN: Count <i>n</i> in each equation.
        "",
      ],
      // EN: <div class="worked__math"><i>E</i><sup>⦵</sup><sub>cell</sub> = +0.80 − (+0.34) = +0.46 V for both</div><div class="worked__math">(1): Δ<i>G</i><sup>⦵</sup> = −2 × 96 500 × 0.46 = −88.8 kJ mol<sup>−1</sup></div><div class="worked__math">(2): Δ<i>G</i><sup>⦵</sup> = −4 × 96 500 × 0.46 = −178 kJ mol<sup>−1</sup></div>
      solution: "",
      // EN: <p><i>E</i><sup>⦵</sup><sub>cell</sub> is the same for both (+0.46 V), because a potential does not depend on the amount of substance. Δ<i>G</i><sup>⦵</sup> for (2) is twice that for (1), because <i>n</i> doubles from 2 to 4: Δ<i>G</i><sup>⦵</sup> is per mole of reaction <em>as written</em>.</p>
      answer: "",
      markscheme: [
        // EN: <i>E</i><sup>⦵</sup><sub>cell</sub> is the same for both equations (it does not depend on the amount / coefficients).
        "",
        // EN: Δ<i>G</i><sup>⦵</sup>(2) = 2 × Δ<i>G</i><sup>⦵</sup>(1), because <i>n</i> is 4 instead of 2 (Δ<i>G</i><sup>⦵</sup> refers to the equation as written).
        "",
      ],
    },

    // ── r3-2h-q025 · numeric · challenge · AHL · Reactivity 3.2.14 · 2 marks
    "r3-2h-q025": {
      // EN: <p>For a redox reaction in which two electrons are transferred, Δ<i>G</i><sup>⦵</sup> = −409 <span class="unit">kJ mol-1</span>.</p><p>Calculate <i>E</i><sup>⦵</sup><sub>cell</sub>, in V.</p>
      stem: "",
      hints: [
        // EN: Rearrange: <i>E</i><sup>⦵</sup><sub>cell</sub> = −Δ<i>G</i><sup>⦵</sup> / (<i>nF</i>).
        "",
        // EN: Convert Δ<i>G</i><sup>⦵</sup> to J mol<sup>−1</sup> first.
        "",
      ],
      // EN: <div class="worked__math"><i>E</i><sup>⦵</sup><sub>cell</sub> = −Δ<i>G</i><sup>⦵</sup> / (<i>nF</i>)</div><div class="worked__math">= −(−409 000) / (2 × 96 500) = <b>+2.12 V</b></div>
      solution: "",
    },

    // ── r3-2h-q026 · numeric · challenge · AHL · Reactivity 3.2.14 · 3 marks
    "r3-2h-q026": {
      // EN: <p>For <span class="chem">Cu(s) + 2Ag^+(aq) <=> Cu^2+(aq) + 2Ag(s)</span>, <i>E</i><sup>⦵</sup><sub>cell</sub> = +0.46 V.</p><p>Calculate the equilibrium constant, <i>K</i>, at 298 K. Use Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup> and Δ<i>G</i><sup>⦵</sup> = −<i>RT</i> ln <i>K</i> (Reactivity 1.4), with <i>R</i> = 8.31 <span class="unit">J K-1 mol-1</span>.</p>
      stem: "",
      hints: [
        // EN: First find Δ<i>G</i><sup>⦵</sup> in J mol<sup>−1</sup>, with <i>n</i> = 2.
        "",
        // EN: ln <i>K</i> = −Δ<i>G</i><sup>⦵</sup> / (<i>RT</i>). Then <i>K</i> = e<sup>ln <i>K</i></sup>.
        "",
      ],
      // EN: <div class="worked__math">Δ<i>G</i><sup>⦵</sup> = −2 × 96 500 × 0.46 = −88 780 J mol<sup>−1</sup></div><div class="worked__math">ln <i>K</i> = 88 780 / (8.31 × 298) = 35.85</div><div class="worked__math"><i>K</i> = e<sup>35.85</sup> = <b>3.7 × 10<sup>15</sup></b></div><p>A very large <i>K</i>: the reaction goes essentially to completion.</p>
      solution: "",
    },

    // ── r3-2h-q027 · multi · exam · AHL · Reactivity 3.2.14 · 2 marks
    "r3-2h-q027": {
      // EN: <p>Which statements about Δ<i>G</i><sup>⦵</sup> = −<i>nFE</i><sup>⦵</sup> are correct? Select <strong>all</strong> that apply.</p>
      stem: "",
      options: [
        // EN: <i>n</i> is the number of moles of electrons transferred in the equation as written.
        "",
        // EN: Using <i>F</i> in <span class="unit">C mol-1</span> and <i>E</i><sup>⦵</sup> in V gives Δ<i>G</i><sup>⦵</sup> in J mol<sup>−1</sup>.
        "",
        // EN: A negative <i>E</i><sup>⦵</sup><sub>cell</sub> gives a positive Δ<i>G</i><sup>⦵</sup>: the reaction is not spontaneous as written.
        "",
        // EN: <i>n</i> is the number of moles of ions in the equation.
        "",
        // EN: The equation gives Δ<i>G</i><sup>⦵</sup> directly in kJ mol<sup>−1</sup>.
        "",
      ],
      hints: [
        // EN: 1 C × 1 V = 1 J.
        "",
      ],
      // EN: <p><i>n</i> is the amount of electrons transferred. Coulombs × volts = joules, so the result is in J mol<sup>−1</sup>; divide by 1000 for kJ mol<sup>−1</sup>. The minus sign means negative <i>E</i><sup>⦵</sup><sub>cell</sub> ↔ positive Δ<i>G</i><sup>⦵</sup>.</p>
      solution: "",
      misconception: {
        // EN (option D): <i>n</i> counts electrons, not ions. Find it from the balanced half-equations.
        "3": "",
        // EN (option E): C mol<sup>−1</sup> × V = J mol<sup>−1</sup>. You must divide by 1000 to get kJ mol<sup>−1</sup>.
        "4": "",
      },
    },

    // ── r3-2h-q028 · mcq · foundation · AHL · Reactivity 3.2.15 · 1 mark
    "r3-2h-q028": {
      // EN: <p>Aqueous sodium chloride is electrolysed with inert electrodes. What is formed at the cathode?</p>
      stem: "",
      options: [
        // EN: sodium
        "",
        // EN: hydrogen
        "",
        // EN: chlorine
        "",
        // EN: oxygen
        "",
      ],
      hints: [
        // EN: Compare <i>E</i><sup>⦵</sup> for <span class="chem">Na^+</span> (−2.71 V) with water (−0.83 V).
        "",
      ],
      // EN: <p>At the cathode the species with the more positive <i>E</i><sup>⦵</sup> is reduced. Water (−0.83 V) beats <span class="chem">Na^+</span> (−2.71 V): <span class="chem">2H2O + 2e- -> H2 + 2OH^-</span>.</p>
      solution: "",
      misconception: {
        // EN (option A): Sodium forms only from <em>molten</em> sodium chloride. In water, <span class="chem">H2O</span> (−0.83 V) is reduced much more readily than <span class="chem">Na^+</span> (−2.71 V).
        "0": "",
        // EN (option C): Chlorine forms by oxidation of chloride ions. Oxidation happens at the anode.
        "2": "",
        // EN (option D): Oxygen forms by oxidation of water. Oxidation happens at the anode.
        "3": "",
      },
    },

    // ── r3-2h-q029 · mcq · foundation · AHL · Reactivity 3.2.15 · 1 mark
    "r3-2h-q029": {
      // EN: <p>Aqueous copper(II) sulfate is electrolysed with inert electrodes. What is formed at the anode?</p>
      stem: "",
      options: [
        // EN: copper
        "",
        // EN: sulfur dioxide
        "",
        // EN: oxygen
        "",
        // EN: hydrogen
        "",
      ],
      hints: [
        // EN: Which species can be oxidized at the anode: sulfate ions or water?
        "",
      ],
      // EN: <p>Sulfate ions are not oxidized, so water is: <span class="chem">2H2O -> O2 + 4H^+ + 4e-</span>. Oxygen forms at the anode.</p>
      solution: "",
      misconception: {
        // EN (option A): Copper forms by reduction of <span class="chem">Cu^2+</span>, at the cathode.
        "0": "",
        // EN (option B): Sulfate ions are very hard to oxidize, so they are not discharged. Water is oxidized instead.
        "1": "",
        // EN (option D): Hydrogen would come from reduction, at the cathode. Here <span class="chem">Cu^2+</span> is reduced there instead.
        "3": "",
      },
    },

    // ── r3-2h-q030 · mcq · exam · AHL · Reactivity 3.2.15 · 1 mark
    "r3-2h-q030": {
      // EN: <p>Aqueous sodium chloride is electrolysed with inert electrodes, first as a concentrated solution and then as a very dilute solution. What is the main product at the anode in each case?</p>
      stem: "",
      options: [
        // EN: concentrated: chlorine; dilute: chlorine
        "",
        // EN: concentrated: oxygen; dilute: chlorine
        "",
        // EN: concentrated: sodium; dilute: hydrogen
        "",
        // EN: concentrated: chlorine; dilute: oxygen
        "",
      ],
      hints: [
        // EN: The <i>E</i><sup>⦵</sup> values for water (+1.23 V) and chloride (+1.36 V) are close.
        "",
        // EN: Which ion is present in large amounts in the concentrated solution?
        "",
      ],
      // EN: <p><i>E</i><sup>⦵</sup> values favour oxidation of water slightly. In concentrated solution, the high <span class="chem">Cl^-</span> concentration makes chlorine the main product. In dilute solution, mainly oxygen forms.</p>
      solution: "",
      misconception: {
        // EN (option A): In a very dilute solution there are few chloride ions, and <i>E</i><sup>⦵</sup> favours water (+1.23 V against +1.36 V). Mainly oxygen forms.
        "0": "",
        // EN (option B): This is the wrong way round. A high chloride concentration makes chlorine the main product.
        "1": "",
        // EN (option C): Sodium and hydrogen would both come from reduction, which happens at the cathode, not the anode.
        "2": "",
      },
    },

    // ── r3-2h-q031 · short · exam · AHL · Reactivity 3.2.15 · 3 marks
    "r3-2h-q031": {
      // EN: <p>Concentrated aqueous potassium chloride is electrolysed with inert electrodes. Hydrogen, not potassium, forms at the cathode.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Half-equation</th><th scope="col" class="num"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class="chem">K^+ + e- <=> K</span></td><td class="num">−2.93</td></tr><tr><td><span class="chem">2H2O + 2e- <=> H2 + 2OH^-</span></td><td class="num">−0.83</td></tr></tbody></table></div><p>Explain this, and write the half-equation for the reaction at the cathode.</p>
      stem: "",
      hints: [
        // EN: Reduction happens at the cathode. Which two species could be reduced?
        "",
        // EN: The more positive <i>E</i><sup>⦵</sup> wins.
        "",
      ],
      // EN: <p>Compare: <span class="chem">K^+</span> −2.93 V; water −0.83 V. Water is reduced: <span class="chem">2H2O + 2e- -> H2 + 2OH^-</span>. The <span class="chem">OH^-</span> ions formed make the solution alkaline.</p>
      solution: "",
      // EN: <p>At the cathode, the species that is most easily reduced is discharged: the one with the more positive <i>E</i><sup>⦵</sup>. Water (−0.83 V) has a much more positive <i>E</i><sup>⦵</sup> than <span class="chem">K^+</span> (−2.93 V), so water is reduced: <span class="chem">2H2O + 2e- -> H2 + 2OH^-</span>.</p>
      answer: "",
      markscheme: [
        // EN: Water and <span class="chem">K^+</span> both compete to be reduced at the cathode.
        "",
        // EN: <i>E</i><sup>⦵</sup> for water (−0.83 V) is more positive / less negative than for <span class="chem">K^+</span> (−2.93 V), so water is more easily reduced.
        "",
        // EN: <span class="chem">2H2O + 2e- -> H2 + 2OH^-</span> (accept <span class="chem">2H^+ + 2e- -> H2</span>).
        "",
      ],
    },

    // ── r3-2h-q032 · order · exam · AHL · Reactivity 3.2.15 · 1 mark
    "r3-2h-q032": {
      // EN: <p>Use these values: <span class="chem">Ag^+</span> +0.80 V, <span class="chem">Cu^2+</span> +0.34 V, <span class="chem">H2O</span> (to <span class="chem">H2</span>) −0.83 V, <span class="chem">Na^+</span> −2.71 V.</p><p>Put these species in order of how readily they are reduced at the cathode in aqueous electrolysis, <strong>most readily reduced first</strong>.</p>
      stem: "",
      options: [
        // EN: <span class="chem">Ag^+</span>
        "",
        // EN: <span class="chem">Cu^2+</span>
        "",
        // EN: <span class="chem">H2O</span>
        "",
        // EN: <span class="chem">Na^+</span>
        "",
      ],
      hints: [
        // EN: The more positive <i>E</i><sup>⦵</sup>, the more readily the species is reduced.
        "",
      ],
      // EN: <p><span class="chem">Ag^+</span> (+0.80) &gt; <span class="chem">Cu^2+</span> (+0.34) &gt; <span class="chem">H2O</span> (−0.83) &gt; <span class="chem">Na^+</span> (−2.71). So silver and copper are deposited from their solutions, but sodium never is: water is reduced first.</p>
      solution: "",
    },

    // ── r3-2h-q033 · multi · exam · AHL · Reactivity 3.2.15 · 2 marks
    "r3-2h-q033": {
      // EN: <p>Aqueous copper(II) sulfate is electrolysed using two <strong>copper</strong> electrodes. Which observations are expected? Select <strong>all</strong> that apply.</p>
      stem: "",
      options: [
        // EN: The cathode gains mass.
        "",
        // EN: The anode loses mass.
        "",
        // EN: The blue colour of the solution stays the same.
        "",
        // EN: Bubbles of oxygen form at the anode.
        "",
        // EN: The solution becomes acidic.
        "",
      ],
      hints: [
        // EN: Which is more easily oxidized at the anode: copper metal (+0.34 V) or water (+1.23 V)?
        "",
        // EN: Copper enters the solution at one electrode and leaves it at the other.
        "",
      ],
      // EN: <p>Anode: <span class="chem">Cu -> Cu^2+ + 2e-</span> (it dissolves). Cathode: <span class="chem">Cu^2+ + 2e- -> Cu</span> (it gains mass). Copper ions are added and removed at the same rate, so the concentration and colour do not change.</p>
      solution: "",
      misconception: {
        // EN (option D): With a copper anode, copper (+0.34 V) is oxidized much more readily than water (+1.23 V), so the anode dissolves instead of making oxygen.
        "3": "",
        // EN (option E): Acid forms only when water is oxidized at the anode. Here the copper anode is oxidized instead.
        "4": "",
      },
    },

    // ── r3-2h-q034 · short · challenge · AHL · Reactivity 3.2.15 · 4 marks
    "r3-2h-q034": {
      // EN: <p>Aqueous potassium iodide is electrolysed with inert electrodes.</p><div class="table-scroll"><table class="data"><thead><tr><th scope="col">Half-equation</th><th scope="col" class="num"><i>E</i><sup>⦵</sup> / V</th></tr></thead><tbody><tr><td><span class="chem">K^+ + e- <=> K</span></td><td class="num">−2.93</td></tr><tr><td><span class="chem">2H2O + 2e- <=> H2 + 2OH^-</span></td><td class="num">−0.83</td></tr><tr><td><span class="chem">I2 + 2e- <=> 2I^-</span></td><td class="num">+0.54</td></tr><tr><td><span class="chem">O2 + 4H^+ + 4e- <=> 2H2O</span></td><td class="num">+1.23</td></tr></tbody></table></div><p>Deduce the product at each electrode, with half-equations, and state what happens to the pH of the solution.</p>
      stem: "",
      hints: [
        // EN: At the anode, the half-equation with the less positive <i>E</i><sup>⦵</sup> runs backwards (oxidation).
        "",
        // EN: Which ions are left in solution at the end?
        "",
      ],
      // EN: <div class="worked__math">Cathode: <span class="chem">2H2O + 2e- -> H2 + 2OH^-</span></div><div class="worked__math">Anode: <span class="chem">2I^- -> I2 + 2e-</span></div><p><span class="chem">K^+</span> and <span class="chem">OH^-</span> remain, so the solution becomes alkaline. Iodine colours the solution near the anode brown.</p>
      solution: "",
      // EN: <p>Cathode: water (−0.83 V) is reduced rather than <span class="chem">K^+</span> (−2.93 V): <span class="chem">2H2O + 2e- -> H2 + 2OH^-</span>. Anode: <span class="chem">I^-</span> (+0.54 V) is oxidized rather than water (+1.23 V): <span class="chem">2I^- -> I2 + 2e-</span>. The pH rises: <span class="chem">OH^-</span> ions build up, so the solution becomes alkaline (KOH forms).</p>
      answer: "",
      markscheme: [
        // EN: Cathode: hydrogen, because water has the more positive <i>E</i><sup>⦵</sup> than <span class="chem">K^+</span>.
        "",
        // EN: <span class="chem">2H2O + 2e- -> H2 + 2OH^-</span>.
        "",
        // EN: Anode: iodine, <span class="chem">2I^- -> I2 + 2e-</span>, because <span class="chem">I^-</span> (+0.54 V) is more easily oxidized than water (+1.23 V).
        "",
        // EN: pH increases / the solution becomes alkaline (OH<sup>−</sup> forms).
        "",
      ],
    },

    // ── r3-2h-q035 · mcq · challenge · AHL · Reactivity 3.2.15 · 1 mark
    "r3-2h-q035": {
      // EN: <p>Aqueous copper(II) sulfate is electrolysed with inert electrodes for a long time. What happens to the solution?</p>
      stem: "",
      options: [
        // EN: The blue colour fades and the pH rises.
        "",
        // EN: The blue colour stays the same and the pH stays the same.
        "",
        // EN: The blue colour fades and the pH falls.
        "",
        // EN: The blue colour stays the same and the pH falls.
        "",
      ],
      hints: [
        // EN: What happens to <span class="chem">Cu^2+</span> at the cathode? Is it replaced?
        "",
        // EN: Write the anode half-equation. What ion does it produce?
        "",
      ],
      // EN: <p>Cathode: <span class="chem">Cu^2+</span> is deposited, so the blue fades. Anode: <span class="chem">2H2O -> O2 + 4H^+ + 4e-</span>, so <span class="chem">H^+</span> builds up (with the sulfate ions, sulfuric acid forms) and the pH falls.</p>
      solution: "",
      misconception: {
        // EN (option A): The anode makes <span class="chem">H^+</span>, not <span class="chem">OH^-</span>: <span class="chem">2H2O -> O2 + 4H^+ + 4e-</span>. <span class="chem">OH^-</span> would form only if water were reduced at the cathode.
        "0": "",
        // EN (option B): That is what happens with <em>copper</em> electrodes. With inert electrodes, copper ions are removed and not replaced.
        "1": "",
        // EN (option D): Copper ions are deposited on the cathode and not replaced, so the blue colour must fade.
        "3": "",
      },
    },

    // ── r3-2h-q036 · numeric · foundation · AHL · Reactivity 3.2.15 · 1 mark
    "r3-2h-q036": {
      // EN: <p>Water acidified with dilute sulfuric acid is electrolysed with inert electrodes. 36.0 <span class="unit">cm3</span> of hydrogen is collected at the cathode.</p><p>Calculate the volume of oxygen collected at the anode at the same temperature and pressure, in <span class="unit">cm3</span>.</p>
      stem: "",
      hints: [
        // EN: Overall: <span class="chem">2H2O -> 2H2 + O2</span>.
        "",
        // EN: Equal amounts of gas have equal volumes at the same temperature and pressure.
        "",
      ],
      // EN: <div class="worked__math">Cathode: <span class="chem">4H^+ + 4e- -> 2H2</span>; anode: <span class="chem">2H2O -> O2 + 4H^+ + 4e-</span></div><div class="worked__math">For 4 electrons: 2 mol H<sub>2</sub> and 1 mol O<sub>2</sub></div><div class="worked__math"><i>V</i>(O<sub>2</sub>) = 36.0 / 2 = <b>18.0 cm<sup>3</sup></b></div>
      solution: "",
    },

    // ── r3-2h-q037 · mcq · foundation · AHL · Reactivity 3.2.16 · 1 mark
    "r3-2h-q037": {
      // EN: <p>A steel spoon is to be electroplated with silver. Which electrode should the spoon be?</p>
      stem: "",
      options: [
        // EN: The anode, connected to the positive terminal
        "",
        // EN: The cathode, connected to the positive terminal
        "",
        // EN: Either electrode: it makes no difference
        "",
        // EN: The cathode, connected to the negative terminal
        "",
      ],
      hints: [
        // EN: <span class="chem">Ag^+ + e- -> Ag</span> is a reduction.
        "",
      ],
      // EN: <p>The silver must be deposited by reduction, <span class="chem">Ag^+ + e- -> Ag</span>, which happens at the cathode. In electrolysis the cathode is connected to the negative terminal.</p>
      solution: "",
      misconception: {
        // EN (option A): Metal ions gain electrons to form metal. That is reduction, which happens at the cathode. As the anode, the spoon would be oxidized and would corrode.
        "0": "",
        // EN (option B): In an electrolytic cell the cathode is the <em>negative</em> electrode.
        "1": "",
        // EN (option C): Only the cathode receives the deposit, because only there are metal ions reduced.
        "2": "",
      },
    },

    // ── r3-2h-q038 · multi · foundation · AHL · Reactivity 3.2.16 · 2 marks
    "r3-2h-q038": {
      // EN: <p>A brass key is to be nickel-plated. Which features of the set-up are correct? Select <strong>all</strong> that apply.</p>
      stem: "",
      options: [
        // EN: The key is the cathode.
        "",
        // EN: The anode is a bar of nickel.
        "",
        // EN: The electrolyte is an aqueous solution of a nickel(II) salt.
        "",
        // EN: The key is connected to the positive terminal.
        "",
        // EN: The electrolyte is aqueous sodium chloride.
        "",
      ],
      hints: [
        // EN: Where does the nickel come from? Where is it deposited?
        "",
      ],
      // EN: <p>Object = cathode (negative). Anode = nickel bar, which dissolves: <span class="chem">Ni -> Ni^2+ + 2e-</span>. Electrolyte contains <span class="chem">Ni^2+</span>, which is deposited on the key: <span class="chem">Ni^2+ + 2e- -> Ni</span>.</p>
      solution: "",
      misconception: {
        // EN (option D): The positive electrode is the anode, where oxidation happens. The key would corrode, not be plated.
        "3": "",
        // EN (option E): There are no nickel ions to deposit. At the cathode, water would be reduced to hydrogen.
        "4": "",
      },
    },

    // ── r3-2h-q039 · short · exam · AHL · Reactivity 3.2.16 · 3 marks
    "r3-2h-q039": {
      // EN: <p>Describe how a copper ring could be electroplated with silver. Include the half-equations at both electrodes.</p>
      stem: "",
      hints: [
        // EN: Three things to choose: the electrode the ring is, the other electrode, the electrolyte.
        "",
      ],
      // EN: <p>Ring = cathode (−); silver bar = anode (+); electrolyte = silver nitrate solution. Silver dissolves at the anode and is deposited on the ring, so the concentration of <span class="chem">Ag^+</span> stays constant.</p>
      solution: "",
      // EN: <p>Connect the ring to the negative terminal of a DC supply, so it is the cathode, and a bar of silver to the positive terminal as the anode. Dip both into a solution of a silver salt, such as aqueous silver nitrate. Anode: <span class="chem">Ag -> Ag^+ + e-</span>. Cathode (ring): <span class="chem">Ag^+ + e- -> Ag</span>.</p>
      answer: "",
      markscheme: [
        // EN: The ring is the cathode / connected to the negative terminal, AND the anode is silver.
        "",
        // EN: The electrolyte contains <span class="chem">Ag^+</span> ions (e.g. AgNO<sub>3</sub>(aq)).
        "",
        // EN: Both half-equations: anode <span class="chem">Ag -> Ag^+ + e-</span>; cathode <span class="chem">Ag^+ + e- -> Ag</span>.
        "",
      ],
    },

    // ── r3-2h-q040 · mcq · exam · AHL · Reactivity 3.2.16 · 1 mark
    "r3-2h-q040": {
      // EN: <p>An iron nail is copper-plated, with a copper anode in aqueous copper(II) sulfate. Which half-equation shows the reaction at the anode?</p>
      stem: "",
      options: [
        // EN: <span class="chem">Cu^2+ + 2e- -> Cu</span>
        "",
        // EN: <span class="chem">2H2O -> O2 + 4H^+ + 4e-</span>
        "",
        // EN: <span class="chem">Cu -> Cu^2+ + 2e-</span>
        "",
        // EN: <span class="chem">Fe -> Fe^2+ + 2e-</span>
        "",
      ],
      hints: [
        // EN: The anode is made of copper. Oxidation happens at the anode.
        "",
      ],
      // EN: <p>At the copper anode, copper atoms are oxidized and dissolve: <span class="chem">Cu -> Cu^2+ + 2e-</span>. These ions replace the <span class="chem">Cu^2+</span> deposited on the nail.</p>
      solution: "",
      misconception: {
        // EN (option A): This is reduction, the reaction on the nail at the cathode.
        "0": "",
        // EN (option B): Water is oxidized only when the anode is inert. Copper (+0.34 V) is oxidized more readily than water (+1.23 V).
        "1": "",
        // EN (option D): The iron nail is the cathode, so it is not oxidized. This would happen only if it were wrongly connected as the anode.
        "3": "",
      },
    },

    // ── r3-2h-q041 · mcq · challenge · AHL · Reactivity 3.2.16 · 1 mark
    "r3-2h-q041": {
      // EN: <p>A student copper-plates a key in aqueous copper(II) sulfate, but uses a graphite rod as the anode instead of a copper bar. How does this change the process?</p>
      stem: "",
      options: [
        // EN: Nothing changes: copper is still deposited and the <span class="chem">Cu^2+</span> concentration stays constant.
        "",
        // EN: Oxygen forms at the anode and the concentration of <span class="chem">Cu^2+</span> falls, so the plating slows down.
        "",
        // EN: No copper is deposited, because there is no copper anode to supply it.
        "",
        // EN: The graphite anode dissolves and carbon is deposited on the key.
        "",
      ],
      hints: [
        // EN: What is oxidized at an inert anode in copper(II) sulfate solution?
        "",
        // EN: Is anything replacing the copper ions deposited on the key?
        "",
      ],
      // EN: <p>At an inert anode water is oxidized: <span class="chem">2H2O -> O2 + 4H^+ + 4e-</span>. Copper ions are still deposited on the key, but nothing replaces them, so their concentration (and the blue colour) falls and the solution becomes acidic.</p>
      solution: "",
      misconception: {
        // EN (option A): A copper anode replaces the copper ions that are deposited. Graphite cannot do this, so the solution is gradually used up.
        "0": "",
        // EN (option C): The copper ions already in the solution are deposited on the key at first. The anode is not the direct source of the deposit.
        "2": "",
        // EN (option D): Graphite is inert in this cell. Water is oxidized at its surface instead.
        "3": "",
      },
    },

    // ── r3-2h-q042 · order · exam · AHL · Reactivity 3.2.16 · 1 mark
    "r3-2h-q042": {
      // EN: <p>Put these steps for silver-plating a metal spoon in a sensible order.</p>
      stem: "",
      options: [
        // EN: Clean and degrease the spoon so the coating will stick.
        "",
        // EN: Connect the spoon to the negative terminal and a silver bar to the positive terminal.
        "",
        // EN: Dip both electrodes into aqueous silver nitrate.
        "",
        // EN: Pass a small direct current for a measured time.
        "",
        // EN: Remove the spoon, rinse it with water and dry it.
        "",
      ],
      hints: [
        // EN: The surface must be ready before any metal is deposited.
        "",
        // EN: Current flows only once the circuit is complete through the electrolyte.
        "",
      ],
      // EN: <p>Clean → connect (spoon = cathode, silver = anode) → immerse in silver nitrate solution → pass a small current → rinse and dry. A small current gives an even coating that sticks well.</p>
      solution: "",
    },

  }
});
