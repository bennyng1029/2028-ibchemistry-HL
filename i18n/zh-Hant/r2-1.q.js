/* r2-1 — zh-Hant question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('zh-Hant', 'r2-1', {
  questions: {

    // ── r2-1-q001 · mcq · foundation · SL · Reactivity 2.1.1 · 1 mark
    "r2-1-q001": {
      // EN: <p>Ethane burns completely in oxygen:</p><p><span class="chem">__C2H6(g) + __O2(g) -> __CO2(g) + __H2O(l)</span></p><p>What is the coefficient of <span class="chem">O2</span> when the equation is balanced using the lowest whole numbers?</p>
      stem: "<p>乙烷在氧氣中完全燃燒：</p><p><span class=\"chem\">__C2H6(g) + __O2(g) -> __CO2(g) + __H2O(l)</span></p><p>用最小的整數平衡方程式後，<span class=\"chem\">O2</span> 的系數是多少？</p>",
      options: [
        // EN: 3.5
        "3.5",
        // EN: 4
        "4",
        // EN: 7
        "7",
        // EN: 14
        "14",
      ],
      hints: [
        // EN: Balance C, then H, and leave oxygen until last.
        "先平衡 C，再平衡 H，氧留到最後。",
        // EN: One <span class="chem">C2H6</span> gives 2 <span class="chem">CO2</span> and 3 <span class="chem">H2O</span>: 7 O atoms. That is 3.5 <span class="chem">O2</span>. Now clear the fraction.
        "一個 <span class=\"chem\">C2H6</span> 生成 2 個 <span class=\"chem\">CO2</span> 和 3 個 <span class=\"chem\">H2O</span>：共 7 個 O 原子，即 3.5 <span class=\"chem\">O2</span>。現在消去分數。",
      ],
      // EN: <div class="worked__math"><span class="chem">C2H6 + 3.5O2 -> 2CO2 + 3H2O</span></div><div class="worked__math">× 2: <span class="chem">2C2H6(g) + 7O2(g) -> 4CO2(g) + 6H2O(l)</span></div><p>Check: C 4 = 4, H 12 = 12, O 14 = 8 + 6. The coefficient of oxygen is <strong>7</strong>.</p>
      solution: "<div class=\"worked__math\"><span class=\"chem\">C2H6 + 3.5O2 -> 2CO2 + 3H2O</span></div><div class=\"worked__math\">× 2: <span class=\"chem\">2C2H6(g) + 7O2(g) -> 4CO2(g) + 6H2O(l)</span></div><p>檢查：C 4 = 4，H 12 = 12，O 14 = 8 + 6。氧的系數是 <strong>7</strong>。</p>",
      misconception: {
        // EN (option A): With one <span class="chem">C2H6</span> you need 3.5 <span class="chem">O2</span>, but a fraction is not a whole number. Multiply every coefficient by 2.
        "0": "一個 <span class=\"chem\">C2H6</span> 需要 3.5 個 <span class=\"chem\">O2</span>，但分數不是整數。把每個系數乘以 2。",
        // EN (option B): Four <span class="chem">O2</span> supply the 8 O atoms in 4 <span class="chem">CO2</span> only. The 6 <span class="chem">H2O</span> molecules also contain oxygen atoms.
        "1": "四個 <span class=\"chem\">O2</span> 只供給 4 個 <span class=\"chem\">CO2</span> 中的 8 個 O 原子。6 個 <span class=\"chem\">H2O</span> 分子也含有氧原子。",
        // EN (option D): This balances the atoms, but it is double the lowest whole-number ratio (4C2H6 + 14O2 …). Divide every coefficient by 2.
        "3": "這樣原子是平衡的，但它是最小整數比的兩倍（4C2H6 + 14O2 ⋯⋯）。把每個系數除以 2。",
      },
    },

    // ── r2-1-q002 · mcq · foundation · SL · Reactivity 2.1.1 · 1 mark
    "r2-1-q002": {
      // EN: <p>A student is asked to balance <span class="chem">H2(g) + O2(g) -> H2O(l)</span> and writes <span class="chem">H2(g) + O2(g) -> H2O2(l)</span>. Why is this wrong?</p>
      stem: "<p>一位學生被要求平衡 <span class=\"chem\">H2(g) + O2(g) -> H2O(l)</span>，他寫成 <span class=\"chem\">H2(g) + O2(g) -> H2O2(l)</span>。這為甚麼是錯的？</p>",
      options: [
        // EN: The atoms are still not balanced.
        "原子仍然沒有平衡。",
        // EN: Oxygen should be written as O, not <span class="chem">O2</span>.
        "氧應該寫成 O，而不是 <span class=\"chem\">O2</span>。",
        // EN: The state symbol of the product should be (g).
        "生成物的物態符號應該是 (g)。",
        // EN: Changing a subscript changes the substance: <span class="chem">H2O2</span> is hydrogen peroxide, not water.
        "更改下標會改變物質：<span class=\"chem\">H2O2</span> 是過氧化氫，不是水。",
      ],
      hints: [
        // EN: Only coefficients may be changed when balancing.
        "平衡時只可以更改系數。",
        // EN: What substance has the formula <span class="chem">H2O2</span>?
        "化學式 <span class=\"chem\">H2O2</span> 是甚麼物質？",
      ],
      // EN: <p>Subscripts are fixed by the identity of each substance. To balance, change coefficients: <span class="chem">2H2(g) + O2(g) -> 2H2O(l)</span>.</p>
      solution: "<p>下標由每種物質本身決定。要平衡方程式，應該更改系數：<span class=\"chem\">2H2(g) + O2(g) -> 2H2O(l)</span>。</p>",
      misconception: {
        // EN (option A): Count again: 2 H and 2 O on each side. The atoms do balance, which is why the trick is tempting. The problem is the product.
        "0": "再數一次：兩邊都是 2 個 H 和 2 個 O。原子其實是平衡的，這正是這個做法吸引人的地方。問題出在生成物。",
        // EN (option B): Oxygen gas is made of <span class="chem">O2</span> molecules. The formula of a reactant must not be changed.
        "1": "氧氣由 <span class=\"chem\">O2</span> 分子組成。反應物的化學式不可更改。",
        // EN (option C): The state symbol is not the issue. Water at room temperature is a liquid.
        "2": "問題不在物態符號。水在室溫下是液體。",
      },
    },

    // ── r2-1-q003 · numeric · foundation · SL · Reactivity 2.1.1 · 1 mark
    "r2-1-q003": {
      // EN: <p>Aluminium burns in oxygen to form aluminium oxide:</p><p><span class="chem">__Al(s) + __O2(g) -> __Al2O3(s)</span></p><p>Balance the equation using the lowest whole numbers. What is the <strong>sum</strong> of the coefficients?</p>
      stem: "<p>鋁在氧氣中燃燒，生成氧化鋁：</p><p><span class=\"chem\">__Al(s) + __O2(g) -> __Al2O3(s)</span></p><p>用最小的整數平衡方程式。系數的<strong>總和</strong>是多少？</p>",
      hints: [
        // EN: O<sub>2</sub> has 2 O atoms and Al<sub>2</sub>O<sub>3</sub> has 3. The lowest common multiple of 2 and 3 is 6.
        "O<sub>2</sub> 有 2 個 O 原子，Al<sub>2</sub>O<sub>3</sub> 有 3 個。2 和 3 的最小公倍數是 6。",
        // EN: You need 3 <span class="chem">O2</span> and 2 <span class="chem">Al2O3</span>. Now balance Al.
        "你需要 3 個 <span class=\"chem\">O2</span> 和 2 個 <span class=\"chem\">Al2O3</span>。現在平衡 Al。",
      ],
      // EN: <div class="worked__math"><span class="chem">4Al(s) + 3O2(g) -> 2Al2O3(s)</span></div><p>Check: Al 4 = 4, O 6 = 6. Sum = 4 + 3 + 2 = <strong>9</strong>.</p>
      solution: "<div class=\"worked__math\"><span class=\"chem\">4Al(s) + 3O2(g) -> 2Al2O3(s)</span></div><p>檢查：Al 4 = 4，O 6 = 6。總和 = 4 + 3 + 2 = <strong>9</strong>。</p>",
    },

    // ── r2-1-q004 · order · foundation · SL · Reactivity 2.1.1 · 1 mark
    "r2-1-q004": {
      // EN: <p>Put these steps in order to deduce the balanced equation for the complete combustion of a hydrocarbon.</p>
      stem: "<p>把以下步驟按次序排列，以推斷烴完全燃燒的平衡方程式。</p>",
      options: [
        // EN: Write the correct formulas of the hydrocarbon, oxygen, carbon dioxide and water.
        "寫出烴、氧、二氧化碳和水的正確化學式。",
        // EN: Balance the carbon atoms with a coefficient in front of <span class="chem">CO2</span>.
        "在 <span class=\"chem\">CO2</span> 前面加上系數，以平衡碳原子。",
        // EN: Balance the hydrogen atoms with a coefficient in front of <span class="chem">H2O</span>.
        "在 <span class=\"chem\">H2O</span> 前面加上系數，以平衡氫原子。",
        // EN: Balance the oxygen atoms with a coefficient in front of <span class="chem">O2</span>, using a fraction if necessary.
        "在 <span class=\"chem\">O2</span> 前面加上系數，以平衡氧原子，需要時可以用分數。",
        // EN: Multiply every coefficient by 2 if there is a fraction, then recount every element and add state symbols.
        "如果有分數，把每個系數乘以 2，然後重新數算每種元素，並加上物態符號。",
      ],
      hints: [
        // EN: Formulas first, then elements that are in only one substance on each side.
        "先寫化學式，然後處理在兩邊各只出現在一種物質中的元素。",
        // EN: Oxygen is on its own on the left, so it can be adjusted last without upsetting the others.
        "氧在左邊單獨出現，所以可以最後調整，不會影響其他元素。",
      ],
      // EN: <p>Formulas, carbon, hydrogen, oxygen, then clear fractions and check. Balancing the element that appears on its own last means one coefficient fixes it.</p>
      solution: "<p>化學式、碳、氫、氧，然後消去分數並檢查。把單獨出現的元素留到最後平衡，只需要一個系數就可以解決。</p>",
    },

    // ── r2-1-q005 · multi · exam · SL · Reactivity 2.1.1 · 2 marks
    "r2-1-q005": {
      // EN: <p>Which equations are balanced? Select <strong>all</strong> that apply.</p>
      stem: "<p>哪些方程式是平衡的？選出<strong>所有</strong>正確選項。</p>",
      options: [
        // EN: <span class="chem">Fe2O3 + 3CO -> 2Fe + 3CO2</span>
        "<span class=\"chem\">Fe2O3 + 3CO -> 2Fe + 3CO2</span>",
        // EN: <span class="chem">2KClO3 -> 2KCl + 3O2</span>
        "<span class=\"chem\">2KClO3 -> 2KCl + 3O2</span>",
        // EN: <span class="chem">CaCO3 + HCl -> CaCl2 + H2O + CO2</span>
        "<span class=\"chem\">CaCO3 + HCl -> CaCl2 + H2O + CO2</span>",
        // EN: <span class="chem">4NH3 + 5O2 -> 4NO + 6H2O</span>
        "<span class=\"chem\">4NH3 + 5O2 -> 4NO + 6H2O</span>",
        // EN: <span class="chem">Mg + HNO3 -> Mg(NO3)2 + H2</span>
        "<span class=\"chem\">Mg + HNO3 -> Mg(NO3)2 + H2</span>",
      ],
      hints: [
        // EN: Count each element on both sides. A subscript after a bracket multiplies everything inside it.
        "數算兩邊每種元素的原子數目。括號後面的下標乘以括號內的所有原子。",
      ],
      // EN: <p>Balanced: <span class="chem">Fe2O3 + 3CO -> 2Fe + 3CO2</span> (Fe 2, C 3, O 6), <span class="chem">2KClO3 -> 2KCl + 3O2</span> (K 2, Cl 2, O 6) and <span class="chem">4NH3 + 5O2 -> 4NO + 6H2O</span> (N 4, H 12, O 10).</p><p>Not balanced: the calcium carbonate equation needs 2HCl, and the magnesium equation needs 2HNO3.</p>
      solution: "<p>平衡的有：<span class=\"chem\">Fe2O3 + 3CO -> 2Fe + 3CO2</span>（Fe 2，C 3，O 6）、<span class=\"chem\">2KClO3 -> 2KCl + 3O2</span>（K 2，Cl 2，O 6）和 <span class=\"chem\">4NH3 + 5O2 -> 4NO + 6H2O</span>（N 4，H 12，O 10）。</p><p>未平衡的有：碳酸鈣的方程式需要 2HCl，鎂的方程式需要 2HNO3。</p>",
      misconception: {
        // EN (option C): Count Cl and H: 1 Cl and 1 H on the left, 2 Cl and 2 H on the right. It needs 2HCl.
        "2": "數算 Cl 和 H：左邊有 1 個 Cl 和 1 個 H，右邊有 2 個 Cl 和 2 個 H。它需要 2HCl。",
        // EN (option E): There are 2 nitrate groups in <span class="chem">Mg(NO3)2</span> and 2 H in <span class="chem">H2</span>. It needs 2HNO3.
        "4": "<span class=\"chem\">Mg(NO3)2</span> 中有 2 個硝酸根，<span class=\"chem\">H2</span> 中有 2 個 H。它需要 2HNO3。",
      },
    },

    // ── r2-1-q006 · short · exam · SL · Reactivity 2.1.1 · 2 marks
    "r2-1-q006": {
      // EN: <p>Solid sodium hydrogencarbonate, <span class="chem">NaHCO3</span>, reacts with dilute sulfuric acid to form sodium sulfate solution, water and carbon dioxide.</p><p>Deduce the balanced equation for this reaction, including state symbols.</p>
      stem: "<p>固體碳酸氫鈉 <span class=\"chem\">NaHCO3</span> 與稀硫酸反應，生成硫酸鈉溶液、水和二氧化碳。</p><p>推斷 (deduce) 這個反應的平衡方程式，並包括物態符號。</p>",
      hints: [
        // EN: <span class="chem">Na2SO4</span> contains 2 Na, so you need 2 <span class="chem">NaHCO3</span>.
        "<span class=\"chem\">Na2SO4</span> 含有 2 個 Na，所以需要 2 個 <span class=\"chem\">NaHCO3</span>。",
        // EN: Then count C, H and O. Each NaHCO<sub>3</sub> gives one CO<sub>2</sub>.
        "然後數算 C、H 和 O。每個 NaHCO<sub>3</sub> 生成一個 CO<sub>2</sub>。",
      ],
      // EN: <p>Balance Na first (2 <span class="chem">NaHCO3</span>), then C (2 <span class="chem">CO2</span>), then H: 2 + 2 = 4 H on the left, so 2 <span class="chem">H2O</span>. O: 6 + 4 = 10 on the left; 4 + 2 + 4 = 10 on the right.</p><div class="worked__math"><span class="chem">2NaHCO3(s) + H2SO4(aq) -> Na2SO4(aq) + 2H2O(l) + 2CO2(g)</span></div>
      solution: "<p>先平衡 Na（2 <span class=\"chem\">NaHCO3</span>），再平衡 C（2 <span class=\"chem\">CO2</span>），然後平衡 H：左邊有 2 + 2 = 4 個 H，所以是 2 <span class=\"chem\">H2O</span>。O：左邊 6 + 4 = 10；右邊 4 + 2 + 4 = 10。</p><div class=\"worked__math\"><span class=\"chem\">2NaHCO3(s) + H2SO4(aq) -> Na2SO4(aq) + 2H2O(l) + 2CO2(g)</span></div>",
      // EN: <p><span class="chem">2NaHCO3(s) + H2SO4(aq) -> Na2SO4(aq) + 2H2O(l) + 2CO2(g)</span></p>
      answer: "<p><span class=\"chem\">2NaHCO3(s) + H2SO4(aq) -> Na2SO4(aq) + 2H2O(l) + 2CO2(g)</span></p>",
      markscheme: [
        // EN: Correct formulas of all reactants and products, correctly balanced.
        "所有反應物和生成物的化學式正確，並且正確地平衡。",
        // EN: Correct state symbols: (s), (aq), (aq), (l), (g).
        "物態符號正確：(s)、(aq)、(aq)、(l)、(g)。",
      ],
    },

    // ── r2-1-q007 · mcq · exam · SL · Reactivity 2.1.1 · 1 mark
    "r2-1-q007": {
      // EN: <p>Which equation correctly represents the reaction of magnesium with dilute hydrochloric acid?</p>
      stem: "<p>哪一條方程式正確地表示鎂與稀氫氯酸的反應？</p>",
      options: [
        // EN: <span class="chem">Mg(s) + HCl(aq) -> MgCl(aq) + H(g)</span>
        "<span class=\"chem\">Mg(s) + HCl(aq) -> MgCl(aq) + H(g)</span>",
        // EN: <span class="chem">Mg(s) + 2HCl(aq) -> MgCl2(aq) + 2H(g)</span>
        "<span class=\"chem\">Mg(s) + 2HCl(aq) -> MgCl2(aq) + 2H(g)</span>",
        // EN: <span class="chem">Mg(s) + HCl(aq) -> MgCl2(aq) + H2(g)</span>
        "<span class=\"chem\">Mg(s) + HCl(aq) -> MgCl2(aq) + H2(g)</span>",
        // EN: <span class="chem">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span>
        "<span class=\"chem\">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span>",
      ],
      hints: [
        // EN: Magnesium ions are Mg<sup>2+</sup> and chloride ions are Cl<sup>−</sup>.
        "鎂離子是 Mg<sup>2+</sup>，氯離子是 Cl<sup>−</sup>。",
        // EN: Hydrogen gas is diatomic.
        "氫氣是雙原子分子。",
      ],
      // EN: <p>Magnesium chloride is <span class="chem">MgCl2</span> and hydrogen gas is <span class="chem">H2</span>. Two HCl provide the 2 Cl and 2 H: <span class="chem">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span>.</p>
      solution: "<p>氯化鎂是 <span class=\"chem\">MgCl2</span>，氫氣是 <span class=\"chem\">H2</span>。兩個 HCl 提供 2 個 Cl 和 2 個 H：<span class=\"chem\">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span>。</p>",
      misconception: {
        // EN (option A): Magnesium forms Mg<sup>2+</sup>, so its chloride is <span class="chem">MgCl2</span>. Hydrogen gas is made of <span class="chem">H2</span> molecules, not single atoms.
        "0": "鎂形成 Mg<sup>2+</sup>，所以它的氯化物是 <span class=\"chem\">MgCl2</span>。氫氣由 <span class=\"chem\">H2</span> 分子組成，而不是單個原子。",
        // EN (option B): The atoms balance, but hydrogen gas is diatomic: write <span class="chem">H2(g)</span>, not 2H(g).
        "1": "原子是平衡的，但氫氣是雙原子分子：應寫成 <span class=\"chem\">H2(g)</span>，而不是 2H(g)。",
        // EN (option C): The formulas are right, but there is 1 Cl on the left and 2 on the right. It needs 2HCl.
        "2": "化學式正確，但左邊有 1 個 Cl，右邊有 2 個。它需要 2HCl。",
      },
    },

    // ── r2-1-q008 · numeric · challenge · SL · Reactivity 2.1.1 · 2 marks
    "r2-1-q008": {
      // EN: <p>Pentan-1-ol, <span class="chem">C5H11OH</span>, burns completely in oxygen to form carbon dioxide and water.</p><p>Balance the equation using the lowest whole numbers. What is the coefficient of <span class="chem">O2</span>?</p>
      stem: "<p>戊-1-醇 <span class=\"chem\">C5H11OH</span> 在氧氣中完全燃燒，生成二氧化碳和水。</p><p>用最小的整數平衡方程式。<span class=\"chem\">O2</span> 的系數是多少？</p>",
      hints: [
        // EN: Count all the H atoms: 11 + 1 = 12, so 6 <span class="chem">H2O</span> per molecule of alcohol.
        "數算所有 H 原子：11 + 1 = 12，所以每個醇分子生成 6 個 <span class=\"chem\">H2O</span>。",
        // EN: The alcohol already contains one O atom. O needed from O<sub>2</sub> per alcohol molecule = 10 + 6 − 1 = 15 atoms.
        "醇本身已經含有一個 O 原子。每個醇分子需要由 O<sub>2</sub> 提供的 O = 10 + 6 − 1 = 15 個原子。",
      ],
      // EN: <div class="worked__math"><span class="chem">C5H11OH + 7.5O2 -> 5CO2 + 6H2O</span></div><div class="worked__math"><span class="chem">2C5H11OH(l) + 15O2(g) -> 10CO2(g) + 12H2O(l)</span></div><p>Check O: 2 + 30 = 32 on the left; 20 + 12 = 32 on the right. The coefficient is <strong>15</strong>. The common slip is to forget the O atom already in the alcohol, which gives 8 (one molecule) or 16.</p>
      solution: "<div class=\"worked__math\"><span class=\"chem\">C5H11OH + 7.5O2 -> 5CO2 + 6H2O</span></div><div class=\"worked__math\"><span class=\"chem\">2C5H11OH(l) + 15O2(g) -> 10CO2(g) + 12H2O(l)</span></div><p>檢查 O：左邊 2 + 30 = 32；右邊 20 + 12 = 32。系數是 <strong>15</strong>。常見的錯誤是忘記醇本身已有的 O 原子，結果得出 8（一個分子）或 16。</p>",
    },

    // ── r2-1-q009 · numeric · foundation · SL · Reactivity 2.1.2 · 2 marks
    "r2-1-q009": {
      // EN: <p>Magnesium burns in oxygen: <span class="chem">2Mg(s) + O2(g) -> 2MgO(s)</span>.</p><p>Calculate the mass, in g, of magnesium oxide formed from 6.00 g of magnesium.</p>
      stem: "<p>鎂在氧氣中燃燒：<span class=\"chem\">2Mg(s) + O2(g) -> 2MgO(s)</span>。</p><p>計算 6.00 g 鎂生成氧化鎂的質量，以 g 表示。</p>",
      hints: [
        // EN: Find <i>n</i>(Mg) with <i>M</i> = 24.31 g mol<sup>−1</sup>.
        "用 <i>M</i> = 24.31 g mol<sup>−1</sup> 求 <i>n</i>(Mg)。",
        // EN: Mg : MgO = 2 : 2 = 1 : 1. <i>M</i>(MgO) = 40.31 g mol<sup>−1</sup>.
        "Mg : MgO = 2 : 2 = 1 : 1。<i>M</i>(MgO) = 40.31 g mol<sup>−1</sup>。",
      ],
      // EN: <div class="worked__math"><i>n</i>(Mg) = 6.00 ÷ 24.31 = 0.24681 mol</div><div class="worked__math"><i>n</i>(MgO) = 0.24681 × <span class="frac"><span>2</span><span>2</span></span> = 0.24681 mol</div><div class="worked__math"><i>m</i>(MgO) = 0.24681 × 40.31 = 9.949 g = <strong>9.95 g</strong></div>
      solution: "<div class=\"worked__math\"><i>n</i>(Mg) = 6.00 ÷ 24.31 = 0.24681 mol</div><div class=\"worked__math\"><i>n</i>(MgO) = 0.24681 × <span class=\"frac\"><span>2</span><span>2</span></span> = 0.24681 mol</div><div class=\"worked__math\"><i>m</i>(MgO) = 0.24681 × 40.31 = 9.949 g = <strong>9.95 g</strong></div>",
    },

    // ── r2-1-q010 · mcq · foundation · SL · Reactivity 2.1.2 · 1 mark
    "r2-1-q010": {
      // EN: <p><span class="chem">2Al(s) + 3Cl2(g) -> 2AlCl3(s)</span></p><p>What amount of chlorine, in mol, reacts exactly with 0.40 mol of aluminium?</p>
      stem: "<p><span class=\"chem\">2Al(s) + 3Cl2(g) -> 2AlCl3(s)</span></p><p>與 0.40 mol 鋁剛好完全反應的氯的量是多少 mol？</p>",
      options: [
        // EN: 0.27 mol
        "0.27 mol",
        // EN: 0.40 mol
        "0.40 mol",
        // EN: 0.60 mol
        "0.60 mol",
        // EN: 1.2 mol
        "1.2 mol",
      ],
      hints: [
        // EN: <i>n</i>(wanted) = <i>n</i>(given) × coefficient of wanted ÷ coefficient of given.
        "<i>n</i>(所求) = <i>n</i>(已知) × 所求的系數 ÷ 已知的系數。",
      ],
      // EN: <div class="worked__math"><i>n</i>(Cl<sub>2</sub>) = 0.40 mol × <span class="frac"><span>3</span><span>2</span></span> = <strong>0.60 mol</strong></div>
      solution: "<div class=\"worked__math\"><i>n</i>(Cl<sub>2</sub>) = 0.40 mol × <span class=\"frac\"><span>3</span><span>2</span></span> = <strong>0.60 mol</strong></div>",
      misconception: {
        // EN (option A): The ratio is upside down: 0.40 × 2/3. Put the coefficient of the substance you want on top: 0.40 × 3/2.
        "0": "比顛倒了：0.40 × 2/3。應把你所求物質的系數放在分子：0.40 × 3/2。",
        // EN (option B): You assumed a 1 : 1 ratio. The coefficients say 2 Al react with 3 Cl<sub>2</sub>.
        "1": "你假設了比是 1 : 1。系數顯示 2 個 Al 與 3 個 Cl<sub>2</sub> 反應。",
        // EN (option D): You multiplied by 3 but did not divide by the 2 in front of Al.
        "3": "你乘了 3，但沒有除以 Al 前面的 2。",
      },
    },

    // ── r2-1-q011 · numeric · exam · SL · Reactivity 2.1.2 · 2 marks
    "r2-1-q011": {
      // EN: <p>Calcium oxide is made by heating calcium carbonate: <span class="chem">CaCO3(s) -> CaO(s) + CO2(g)</span>.</p><p>Calculate the mass of calcium carbonate that must be decomposed completely to make 2.50 g of calcium oxide.</p>
      stem: "<p>加熱碳酸鈣製造氧化鈣：<span class=\"chem\">CaCO3(s) -> CaO(s) + CO2(g)</span>。</p><p>計算要製得 2.50 g 氧化鈣，必須完全分解的碳酸鈣的質量。</p>",
      hints: [
        // EN: Start from the substance you know: <i>n</i>(CaO) = 2.50 ÷ 56.08.
        "由你知道的物質開始：<i>n</i>(CaO) = 2.50 ÷ 56.08。",
        // EN: The ratio is 1 : 1. Multiply by <i>M</i>(CaCO<sub>3</sub>) = 100.09 g mol<sup>−1</sup>.
        "比是 1 : 1。乘以 <i>M</i>(CaCO<sub>3</sub>) = 100.09 g mol<sup>−1</sup>。",
      ],
      // EN: <div class="worked__math"><i>n</i>(CaO) = 2.50 ÷ 56.08 = 0.044579 mol = <i>n</i>(CaCO<sub>3</sub>)</div><div class="worked__math"><i>m</i>(CaCO<sub>3</sub>) = 0.044579 × 100.09 = 4.462 g = <strong>4.46 g</strong></div>
      solution: "<div class=\"worked__math\"><i>n</i>(CaO) = 2.50 ÷ 56.08 = 0.044579 mol = <i>n</i>(CaCO<sub>3</sub>)</div><div class=\"worked__math\"><i>m</i>(CaCO<sub>3</sub>) = 0.044579 × 100.09 = 4.462 g = <strong>4.46 g</strong></div>",
    },

    // ── r2-1-q012 · numeric · exam · SL · Reactivity 2.1.2 · 3 marks
    "r2-1-q012": {
      // EN: <p>Iron is extracted from iron(III) oxide: <span class="chem">Fe2O3(s) + 3CO(g) -> 2Fe(l) + 3CO2(g)</span>.</p><p>Calculate the maximum mass of iron, in g, that can be made from 25.0 g of iron(III) oxide.</p>
      stem: "<p>由氧化鐵(III) 提取鐵：<span class=\"chem\">Fe2O3(s) + 3CO(g) -> 2Fe(l) + 3CO2(g)</span>。</p><p>計算由 25.0 g 氧化鐵(III) 最多可以製得鐵的質量，以 g 表示。</p>",
      hints: [
        // EN: <i>M</i>(Fe<sub>2</sub>O<sub>3</sub>) = 2(55.85) + 3(16.00) = 159.70 g mol<sup>−1</sup>.
        "<i>M</i>(Fe<sub>2</sub>O<sub>3</sub>) = 2(55.85) + 3(16.00) = 159.70 g mol<sup>−1</sup>.",
        // EN: Each Fe<sub>2</sub>O<sub>3</sub> gives 2 Fe.
        "每個 Fe<sub>2</sub>O<sub>3</sub> 生成 2 個 Fe。",
      ],
      // EN: <div class="worked__math"><i>n</i>(Fe<sub>2</sub>O<sub>3</sub>) = 25.0 ÷ 159.70 = 0.15654 mol</div><div class="worked__math"><i>n</i>(Fe) = 2 × 0.15654 = 0.31309 mol</div><div class="worked__math"><i>m</i>(Fe) = 0.31309 × 55.85 = 17.486 g = <strong>17.5 g</strong></div><p>M1 amount of Fe<sub>2</sub>O<sub>3</sub>, M2 ratio applied, M3 mass. Forgetting the 2 gives 8.74 g.</p>
      solution: "<div class=\"worked__math\"><i>n</i>(Fe<sub>2</sub>O<sub>3</sub>) = 25.0 ÷ 159.70 = 0.15654 mol</div><div class=\"worked__math\"><i>n</i>(Fe) = 2 × 0.15654 = 0.31309 mol</div><div class=\"worked__math\"><i>m</i>(Fe) = 0.31309 × 55.85 = 17.486 g = <strong>17.5 g</strong></div><p>M1 Fe<sub>2</sub>O<sub>3</sub> 的物質的量，M2 應用比，M3 質量。忘記 2 會得出 8.74 g。</p>",
    },

    // ── r2-1-q013 · numeric · foundation · SL · Reactivity 2.1.2 · 2 marks
    "r2-1-q013": {
      // EN: <p>5.00 g of calcium carbonate reacts with excess hydrochloric acid:</p><p><span class="chem">CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)</span></p><p>Calculate the volume of carbon dioxide formed, in dm<sup>3</sup> at STP.</p>
      stem: "<p>5.00 g 碳酸鈣與過量氫氯酸反應：</p><p><span class=\"chem\">CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)</span></p><p>計算生成二氧化碳在 STP 下的體積，以 dm<sup>3</sup> 表示。</p>",
      hints: [
        // EN: <i>n</i>(CaCO<sub>3</sub>) = 5.00 ÷ 100.09. The ratio CaCO<sub>3</sub> : CO<sub>2</sub> is 1 : 1.
        "<i>n</i>(CaCO<sub>3</sub>) = 5.00 ÷ 100.09。CaCO<sub>3</sub> : CO<sub>2</sub> 的比是 1 : 1。",
        // EN: At STP, <i>V</i> = <i>n</i> × 22.7 dm<sup>3</sup> mol<sup>−1</sup>.
        "在 STP 下，<i>V</i> = <i>n</i> × 22.7 dm<sup>3</sup> mol<sup>−1</sup>。",
      ],
      // EN: <div class="worked__math"><i>n</i>(CO<sub>2</sub>) = <i>n</i>(CaCO<sub>3</sub>) = 5.00 ÷ 100.09 = 0.049955 mol</div><div class="worked__math"><i>V</i> = 0.049955 × 22.7 = 1.134 dm<sup>3</sup> = <strong>1.13 dm<sup>3</sup></strong></div>
      solution: "<div class=\"worked__math\"><i>n</i>(CO<sub>2</sub>) = <i>n</i>(CaCO<sub>3</sub>) = 5.00 ÷ 100.09 = 0.049955 mol</div><div class=\"worked__math\"><i>V</i> = 0.049955 × 22.7 = 1.134 dm<sup>3</sup> = <strong>1.13 dm<sup>3</sup></strong></div>",
    },

    // ── r2-1-q014 · mcq · exam · SL · Reactivity 2.1.2 · 1 mark
    "r2-1-q014": {
      // EN: <p><span class="chem">C3H8(g) + 5O2(g) -> 3CO2(g) + 4H2O(l)</span></p><p>What volume of oxygen, at STP, is needed to burn 0.100 mol of propane completely?</p>
      stem: "<p><span class=\"chem\">C3H8(g) + 5O2(g) -> 3CO2(g) + 4H2O(l)</span></p><p>要使 0.100 mol 丙烷完全燃燒，在 STP 下需要多少體積的氧？</p>",
      options: [
        // EN: 0.454 <span class="unit">dm3</span>
        "0.454 <span class=\"unit\">dm3</span>",
        // EN: 2.27 <span class="unit">dm3</span>
        "2.27 <span class=\"unit\">dm3</span>",
        // EN: 11.2 <span class="unit">dm3</span>
        "11.2 <span class=\"unit\">dm3</span>",
        // EN: 11.4 <span class="unit">dm3</span>
        "11.4 <span class=\"unit\">dm3</span>",
      ],
      hints: [
        // EN: <i>n</i>(O<sub>2</sub>) = 5 × 0.100 mol.
        "<i>n</i>(O<sub>2</sub>) = 5 × 0.100 mol。",
        // EN: Multiply by the molar volume from the data booklet.
        "乘以數據手冊中的摩爾體積。",
      ],
      // EN: <div class="worked__math"><i>n</i>(O<sub>2</sub>) = 0.100 × 5 = 0.500 mol</div><div class="worked__math"><i>V</i> = 0.500 × 22.7 = 11.35 dm<sup>3</sup> ≈ <strong>11.4 dm<sup>3</sup></strong></div>
      solution: "<div class=\"worked__math\"><i>n</i>(O<sub>2</sub>) = 0.100 × 5 = 0.500 mol</div><div class=\"worked__math\"><i>V</i> = 0.500 × 22.7 = 11.35 dm<sup>3</sup> ≈ <strong>11.4 dm<sup>3</sup></strong></div>",
      misconception: {
        // EN (option A): You divided by 5 instead of multiplying: 0.100 ÷ 5 = 0.0200 mol. Each propane needs 5 oxygen molecules, so you need more oxygen, not less.
        "0": "你除以了 5，而不是乘以 5：0.100 ÷ 5 = 0.0200 mol。每個丙烷需要 5 個氧分子，所以需要的氧更多，而不是更少。",
        // EN (option B): This is the volume of 0.100 mol of gas. The equation needs 5 mol of O<sub>2</sub> for every mol of propane.
        "1": "這是 0.100 mol 氣體的體積。方程式要求每 1 mol 丙烷需要 5 mol 的 O<sub>2</sub>。",
        // EN (option C): You used 22.4 dm<sup>3</sup> mol<sup>−1</sup>. The data booklet value at STP (100 kPa) is 22.7.
        "2": "你用了 22.4 dm<sup>3</sup> mol<sup>−1</sup>。數據手冊中 STP（100 kPa）的數值是 22.7。",
      },
    },

    // ── r2-1-q015 · numeric · exam · SL · Reactivity 2.1.2 · 2 marks
    "r2-1-q015": {
      // EN: <p>Hydrogen is made by adding zinc to excess dilute hydrochloric acid:</p><p><span class="chem">Zn(s) + 2HCl(aq) -> ZnCl2(aq) + H2(g)</span></p><p>Calculate the mass of zinc, in g, needed to make 150 cm<sup>3</sup> of hydrogen measured at STP.</p>
      stem: "<p>把鋅加入過量稀氫氯酸製造氫：</p><p><span class=\"chem\">Zn(s) + 2HCl(aq) -> ZnCl2(aq) + H2(g)</span></p><p>計算要製得在 STP 下量度的 150 cm<sup>3</sup> 氫所需鋅的質量，以 g 表示。</p>",
      hints: [
        // EN: Convert 150 cm<sup>3</sup> to dm<sup>3</sup> before dividing by 22.7.
        "除以 22.7 之前，先把 150 cm<sup>3</sup> 換成 dm<sup>3</sup>。",
        // EN: Zn : H<sub>2</sub> = 1 : 1, and <i>A</i><sub>r</sub>(Zn) = 65.38.
        "Zn : H<sub>2</sub> = 1 : 1，<i>A</i><sub>r</sub>(Zn) = 65.38。",
      ],
      // EN: <div class="worked__math"><i>n</i>(H<sub>2</sub>) = 0.150 dm<sup>3</sup> ÷ 22.7 dm<sup>3</sup> mol<sup>−1</sup> = 6.6079 × 10<sup>−3</sup> mol = <i>n</i>(Zn)</div><div class="worked__math"><i>m</i>(Zn) = 6.6079 × 10<sup>−3</sup> × 65.38 = 0.432 g</div><p><strong>0.432 g</strong>. Using 150 instead of 0.150 gives an answer 1000 times too big.</p>
      solution: "<div class=\"worked__math\"><i>n</i>(H<sub>2</sub>) = 0.150 dm<sup>3</sup> ÷ 22.7 dm<sup>3</sup> mol<sup>−1</sup> = 6.6079 × 10<sup>−3</sup> mol = <i>n</i>(Zn)</div><div class=\"worked__math\"><i>m</i>(Zn) = 6.6079 × 10<sup>−3</sup> × 65.38 = 0.432 g</div><p><strong>0.432 g</strong>。如果用 150 而不是 0.150，答案會大 1000 倍。</p>",
    },

    // ── r2-1-q016 · numeric · foundation · SL · Reactivity 2.1.2 · 1 mark
    "r2-1-q016": {
      // EN: <p><span class="chem">2C2H6(g) + 7O2(g) -> 4CO2(g) + 6H2O(l)</span></p><p>What volume of oxygen, in cm<sup>3</sup>, reacts with 20.0 cm<sup>3</sup> of ethane? Both volumes are measured at the same temperature and pressure.</p>
      stem: "<p><span class=\"chem\">2C2H6(g) + 7O2(g) -> 4CO2(g) + 6H2O(l)</span></p><p>與 20.0 cm<sup>3</sup> 乙烷反應的氧的體積是多少 cm<sup>3</sup>？兩個體積都在相同的溫度和壓強下量度。</p>",
      hints: [
        // EN: Avogadro’s law: for gases at the same T and p, the volume ratio equals the mole ratio.
        "亞佛加德羅定律：在相同的 T 和 p 下，氣體的體積比等於摩爾比。",
        // EN: C<sub>2</sub>H<sub>6</sub> : O<sub>2</sub> = 2 : 7.
        "C<sub>2</sub>H<sub>6</sub> : O<sub>2</sub> = 2 : 7。",
      ],
      // EN: <div class="worked__math"><i>V</i>(O<sub>2</sub>) = 20.0 cm<sup>3</sup> × <span class="frac"><span>7</span><span>2</span></span> = <strong>70.0 cm<sup>3</sup></strong></div><p>No conversion to moles is needed, and the volume unit can stay as cm<sup>3</sup>.</p>
      solution: "<div class=\"worked__math\"><i>V</i>(O<sub>2</sub>) = 20.0 cm<sup>3</sup> × <span class=\"frac\"><span>7</span><span>2</span></span> = <strong>70.0 cm<sup>3</sup></strong></div><p>不需要換成摩爾，體積單位可以保持為 cm<sup>3</sup>。</p>",
    },

    // ── r2-1-q017 · numeric · foundation · SL · Reactivity 2.1.2 · 1 mark
    "r2-1-q017": {
      // EN: <p>25.0 cm<sup>3</sup> of 0.100 mol dm<sup>−3</sup> sodium hydroxide is exactly neutralized by sulfuric acid:</p><p><span class="chem">H2SO4(aq) + 2NaOH(aq) -> Na2SO4(aq) + 2H2O(l)</span></p><p>Calculate the amount, in mol, of sulfuric acid that reacted.</p>
      stem: "<p>25.0 cm<sup>3</sup> 的 0.100 mol dm<sup>−3</sup> 氫氧化鈉剛好被硫酸中和：</p><p><span class=\"chem\">H2SO4(aq) + 2NaOH(aq) -> Na2SO4(aq) + 2H2O(l)</span></p><p>計算反應的硫酸的物質的量，以 mol 表示。</p>",
      hints: [
        // EN: <i>n</i>(NaOH) = <i>C</i> × <i>V</i>, with <i>V</i> in dm<sup>3</sup>.
        "<i>n</i>(NaOH) = <i>C</i> × <i>V</i>，其中 <i>V</i> 以 dm<sup>3</sup> 表示。",
        // EN: H<sub>2</sub>SO<sub>4</sub> : NaOH = 1 : 2, so halve it.
        "H<sub>2</sub>SO<sub>4</sub> : NaOH = 1 : 2，所以取一半。",
      ],
      // EN: <div class="worked__math"><i>n</i>(NaOH) = 0.100 × 0.0250 = 2.50 × 10<sup>−3</sup> mol</div><div class="worked__math"><i>n</i>(H<sub>2</sub>SO<sub>4</sub>) = 2.50 × 10<sup>−3</sup> × <span class="frac"><span>1</span><span>2</span></span> = <strong>1.25 × 10<sup>−3</sup> mol</strong></div>
      solution: "<div class=\"worked__math\"><i>n</i>(NaOH) = 0.100 × 0.0250 = 2.50 × 10<sup>−3</sup> mol</div><div class=\"worked__math\"><i>n</i>(H<sub>2</sub>SO<sub>4</sub>) = 2.50 × 10<sup>−3</sup> × <span class=\"frac\"><span>1</span><span>2</span></span> = <strong>1.25 × 10<sup>−3</sup> mol</strong></div>",
    },

    // ── r2-1-q018 · numeric · exam · SL · Reactivity 2.1.2 · 3 marks
    "r2-1-q018": {
      // EN: <p>25.00 cm<sup>3</sup> of sodium hydroxide solution was titrated with 0.0500 mol dm<sup>−3</sup> sulfuric acid. The mean of the concordant titres was 21.60 cm<sup>3</sup>.</p><p><span class="chem">H2SO4(aq) + 2NaOH(aq) -> Na2SO4(aq) + 2H2O(l)</span></p><p>Calculate the concentration of the sodium hydroxide, in mol dm<sup>−3</sup>.</p>
      stem: "<p>用 0.0500 mol dm<sup>−3</sup> 硫酸滴定 25.00 cm<sup>3</sup> 氫氧化鈉溶液。相符的滴定體積的平均值是 21.60 cm<sup>3</sup>。</p><p><span class=\"chem\">H2SO4(aq) + 2NaOH(aq) -> Na2SO4(aq) + 2H2O(l)</span></p><p>計算氫氧化鈉的濃度，以 mol dm<sup>−3</sup> 表示。</p>",
      hints: [
        // EN: Start with the solution for which you know both <i>C</i> and <i>V</i>: the acid.
        "由 <i>C</i> 和 <i>V</i> 你都知道的溶液開始：酸。",
        // EN: NaOH : H<sub>2</sub>SO<sub>4</sub> = 2 : 1. Then divide by 0.02500 dm<sup>3</sup>.
        "NaOH : H<sub>2</sub>SO<sub>4</sub> = 2 : 1。然後除以 0.02500 dm<sup>3</sup>。",
      ],
      // EN: <div class="worked__math"><i>n</i>(H<sub>2</sub>SO<sub>4</sub>) = 0.0500 × 0.02160 = 1.080 × 10<sup>−3</sup> mol</div><div class="worked__math"><i>n</i>(NaOH) = 2 × 1.080 × 10<sup>−3</sup> = 2.160 × 10<sup>−3</sup> mol</div><div class="worked__math"><i>C</i>(NaOH) = 2.160 × 10<sup>−3</sup> ÷ 0.02500 = <strong>0.0864 mol dm<sup>−3</sup></strong></div><p>Using a 1 : 1 ratio gives 0.0432 mol dm<sup>−3</sup>, half the true value.</p>
      solution: "<div class=\"worked__math\"><i>n</i>(H<sub>2</sub>SO<sub>4</sub>) = 0.0500 × 0.02160 = 1.080 × 10<sup>−3</sup> mol</div><div class=\"worked__math\"><i>n</i>(NaOH) = 2 × 1.080 × 10<sup>−3</sup> = 2.160 × 10<sup>−3</sup> mol</div><div class=\"worked__math\"><i>C</i>(NaOH) = 2.160 × 10<sup>−3</sup> ÷ 0.02500 = <strong>0.0864 mol dm<sup>−3</sup></strong></div><p>如果用 1 : 1 的比，會得出 0.0432 mol dm<sup>−3</sup>，只有真正數值的一半。</p>",
    },

    // ── r2-1-q019 · mcq · exam · SL · Reactivity 2.1.2 · 1 mark
    "r2-1-q019": {
      // EN: <p>What volume of 0.200 mol dm<sup>−3</sup> sodium hydroxide exactly neutralizes 20.0 cm<sup>3</sup> of 0.150 mol dm<sup>−3</sup> sulfuric acid?</p><p><span class="chem">H2SO4(aq) + 2NaOH(aq) -> Na2SO4(aq) + 2H2O(l)</span></p>
      stem: "<p>多少體積的 0.200 mol dm<sup>−3</sup> 氫氧化鈉，剛好中和 20.0 cm<sup>3</sup> 的 0.150 mol dm<sup>−3</sup> 硫酸？</p><p><span class=\"chem\">H2SO4(aq) + 2NaOH(aq) -> Na2SO4(aq) + 2H2O(l)</span></p>",
      options: [
        // EN: 7.50 <span class="unit">cm3</span>
        "7.50 <span class=\"unit\">cm3</span>",
        // EN: 30.0 <span class="unit">cm3</span>
        "30.0 <span class=\"unit\">cm3</span>",
        // EN: 15.0 <span class="unit">cm3</span>
        "15.0 <span class=\"unit\">cm3</span>",
        // EN: 0.0300 <span class="unit">cm3</span>
        "0.0300 <span class=\"unit\">cm3</span>",
      ],
      hints: [
        // EN: <i>n</i>(H<sub>2</sub>SO<sub>4</sub>) = 0.150 × 0.0200. Then use the 1 : 2 ratio.
        "<i>n</i>(H<sub>2</sub>SO<sub>4</sub>) = 0.150 × 0.0200。然後用 1 : 2 的比。",
        // EN: <i>V</i> = <i>n</i> ÷ <i>C</i> gives dm<sup>3</sup>.
        "<i>V</i> = <i>n</i> ÷ <i>C</i> 得出的單位是 dm<sup>3</sup>。",
      ],
      // EN: <div class="worked__math"><i>n</i>(H<sub>2</sub>SO<sub>4</sub>) = 0.150 × 0.0200 = 3.00 × 10<sup>−3</sup> mol</div><div class="worked__math"><i>n</i>(NaOH) = 6.00 × 10<sup>−3</sup> mol</div><div class="worked__math"><i>V</i> = 6.00 × 10<sup>−3</sup> ÷ 0.200 = 0.0300 dm<sup>3</sup> = <strong>30.0 cm<sup>3</sup></strong></div>
      solution: "<div class=\"worked__math\"><i>n</i>(H<sub>2</sub>SO<sub>4</sub>) = 0.150 × 0.0200 = 3.00 × 10<sup>−3</sup> mol</div><div class=\"worked__math\"><i>n</i>(NaOH) = 6.00 × 10<sup>−3</sup> mol</div><div class=\"worked__math\"><i>V</i> = 6.00 × 10<sup>−3</sup> ÷ 0.200 = 0.0300 dm<sup>3</sup> = <strong>30.0 cm<sup>3</sup></strong></div>",
      misconception: {
        // EN (option A): The ratio is inverted: you halved the amount of acid. Two NaOH are needed for every H<sub>2</sub>SO<sub>4</sub>, so double it.
        "0": "比顛倒了：你把酸的量減半了。每個 H<sub>2</sub>SO<sub>4</sub> 需要兩個 NaOH，所以要乘以 2。",
        // EN (option C): This assumes a 1 : 1 ratio. Sulfuric acid is diprotic and reacts with 2 NaOH.
        "2": "這是假設了 1 : 1 的比。硫酸是二元酸，與 2 個 NaOH 反應。",
        // EN (option D): 0.0300 is the volume in dm<sup>3</sup>. Convert to cm<sup>3</sup> by multiplying by 1000.
        "3": "0.0300 是以 dm<sup>3</sup> 表示的體積。乘以 1000 換成 cm<sup>3</sup>。",
      },
    },

    // ── r2-1-q020 · numeric · challenge · SL · Reactivity 2.1.2 · 4 marks
    "r2-1-q020": {
      // EN: <p>A 25.00 cm<sup>3</sup> portion of sodium carbonate solution is titrated with 0.105 mol dm<sup>−3</sup> hydrochloric acid:</p><p><span class="chem">Na2CO3(aq) + 2HCl(aq) -> 2NaCl(aq) + H2O(l) + CO2(g)</span></p><div class="table-scroll"><table class="data"><caption>Titres</caption><thead><tr><th scope="col">Run</th><th scope="col" class="num">Rough</th><th scope="col" class="num">1</th><th scope="col" class="num">2</th><th scope="col" class="num">3</th></tr></thead><tbody><tr><th scope="row">Titre / cm<sup>3</sup></th><td class="num">23.10</td><td class="num">22.45</td><td class="num">22.70</td><td class="num">22.50</td></tr></tbody></table></div><p>Using only the concordant titres, calculate the concentration of the sodium carbonate solution, in mol dm<sup>−3</sup>.</p>
      stem: "<p>用 0.105 mol dm<sup>−3</sup> 氫氯酸滴定 25.00 cm<sup>3</sup> 的碳酸鈉溶液：</p><p><span class=\"chem\">Na2CO3(aq) + 2HCl(aq) -> 2NaCl(aq) + H2O(l) + CO2(g)</span></p><div class=\"table-scroll\"><table class=\"data\"><caption>滴定體積</caption><thead><tr><th scope=\"col\">次序</th><th scope=\"col\" class=\"num\">粗略</th><th scope=\"col\" class=\"num\">1</th><th scope=\"col\" class=\"num\">2</th><th scope=\"col\" class=\"num\">3</th></tr></thead><tbody><tr><th scope=\"row\">滴定體積 / cm<sup>3</sup></th><td class=\"num\">23.10</td><td class=\"num\">22.45</td><td class=\"num\">22.70</td><td class=\"num\">22.50</td></tr></tbody></table></div><p>只使用相符的滴定體積，計算碳酸鈉溶液的濃度，以 mol dm<sup>−3</sup> 表示。</p>",
      hints: [
        // EN: Concordant titres agree within 0.10 cm<sup>3</sup>. Which two are they? The rough titre is never used.
        "相符的滴定體積相差在 0.10 cm<sup>3</sup> 以內。是哪兩個？粗略滴定的結果從不使用。",
        // EN: Mean titre = (22.45 + 22.50) ÷ 2. Then n(HCl), the 1 : 2 ratio, and divide by 0.02500 dm<sup>3</sup>.
        "平均滴定體積 = (22.45 + 22.50) ÷ 2。然後求 n(HCl)，用 1 : 2 的比，再除以 0.02500 dm<sup>3</sup>。",
      ],
      // EN: <div class="worked__math">mean titre = (22.45 + 22.50) ÷ 2 = 22.475 cm<sup>3</sup></div><div class="worked__math"><i>n</i>(HCl) = 0.105 × 0.022475 = 2.3599 × 10<sup>−3</sup> mol</div><div class="worked__math"><i>n</i>(Na<sub>2</sub>CO<sub>3</sub>) = 2.3599 × 10<sup>−3</sup> ÷ 2 = 1.1799 × 10<sup>−3</sup> mol</div><div class="worked__math"><i>C</i> = 1.1799 × 10<sup>−3</sup> ÷ 0.02500 = <strong>0.0472 mol dm<sup>−3</sup></strong></div><p>Averaging runs 1 to 3 gives 0.0474 mol dm<sup>−3</sup>; including the rough titre as well makes it worse.</p>
      solution: "<div class=\"worked__math\">平均滴定體積 = (22.45 + 22.50) ÷ 2 = 22.475 cm<sup>3</sup></div><div class=\"worked__math\"><i>n</i>(HCl) = 0.105 × 0.022475 = 2.3599 × 10<sup>−3</sup> mol</div><div class=\"worked__math\"><i>n</i>(Na<sub>2</sub>CO<sub>3</sub>) = 2.3599 × 10<sup>−3</sup> ÷ 2 = 1.1799 × 10<sup>−3</sup> mol</div><div class=\"worked__math\"><i>C</i> = 1.1799 × 10<sup>−3</sup> ÷ 0.02500 = <strong>0.0472 mol dm<sup>−3</sup></strong></div><p>取第 1 至第 3 次的平均值會得出 0.0474 mol dm<sup>−3</sup>；如果連粗略滴定也計算在內，結果更差。</p>",
    },

    // ── r2-1-q021 · multi · exam · SL · Reactivity 2.1.2 · 2 marks
    "r2-1-q021": {
      // EN: <p>0.0200 mol of magnesium reacts completely with excess hydrochloric acid:</p><p><span class="chem">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span></p><p>Which statements are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>0.0200 mol 鎂與過量氫氯酸完全反應：</p><p><span class=\"chem\">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span></p><p>哪些陳述是正確的？選出<strong>所有</strong>正確選項。</p>",
      options: [
        // EN: 0.0400 mol of HCl reacts.
        "有 0.0400 mol 的 HCl 反應。",
        // EN: 0.0200 mol of HCl reacts.
        "有 0.0200 mol 的 HCl 反應。",
        // EN: The volume of hydrogen formed is 0.454 dm<sup>3</sup> at STP.
        "在 STP 下生成氫的體積是 0.454 dm<sup>3</sup>。",
        // EN: The mass of magnesium chloride formed is 1.90 g.
        "生成氯化鎂的質量是 1.90 g。",
        // EN: The volume of hydrogen formed is 0.227 dm<sup>3</sup> at STP.
        "在 STP 下生成氫的體積是 0.227 dm<sup>3</sup>。",
      ],
      hints: [
        // EN: Use the coefficients: Mg : HCl : MgCl<sub>2</sub> : H<sub>2</sub> = 1 : 2 : 1 : 1.
        "使用系數：Mg : HCl : MgCl<sub>2</sub> : H<sub>2</sub> = 1 : 2 : 1 : 1。",
        // EN: <i>M</i>(MgCl<sub>2</sub>) = 24.31 + 2(35.45) = 95.21 g mol<sup>−1</sup>.
        "<i>M</i>(MgCl<sub>2</sub>) = 24.31 + 2(35.45) = 95.21 g mol<sup>−1</sup>.",
      ],
      // EN: <div class="worked__math"><i>n</i>(HCl) = 2 × 0.0200 = 0.0400 mol</div><div class="worked__math"><i>V</i>(H<sub>2</sub>) = 0.0200 × 22.7 = 0.454 dm<sup>3</sup></div><div class="worked__math"><i>m</i>(MgCl<sub>2</sub>) = 0.0200 × 95.21 = 1.90 g</div>
      solution: "<div class=\"worked__math\"><i>n</i>(HCl) = 2 × 0.0200 = 0.0400 mol</div><div class=\"worked__math\"><i>V</i>(H<sub>2</sub>) = 0.0200 × 22.7 = 0.454 dm<sup>3</sup></div><div class=\"worked__math\"><i>m</i>(MgCl<sub>2</sub>) = 0.0200 × 95.21 = 1.90 g</div>",
      misconception: {
        // EN (option B): This assumes 1 : 1. The equation needs 2 HCl for each Mg.
        "1": "這是假設了 1 : 1。方程式要求每個 Mg 需要 2 個 HCl。",
        // EN (option E): Mg : H<sub>2</sub> is 1 : 1, so 0.0200 mol of H<sub>2</sub> forms, not 0.0100 mol.
        "4": "Mg : H<sub>2</sub> 是 1 : 1，所以生成 0.0200 mol 的 H<sub>2</sub>，而不是 0.0100 mol。",
      },
    },

    // ── r2-1-q022 · order · exam · SL · Reactivity 2.1.2 · 2 marks
    "r2-1-q022": {
      // EN: <p>A titration is used to find the concentration of an acid. Put the steps of the calculation in order.</p>
      stem: "<p>用滴定找出一種酸的濃度。把計算的步驟按次序排列。</p>",
      options: [
        // EN: Choose the concordant titres and calculate their mean.
        "選出相符的滴定體積，並計算它們的平均值。",
        // EN: Convert the mean titre from cm<sup>3</sup> to dm<sup>3</sup>.
        "把平均滴定體積由 cm<sup>3</sup> 換成 dm<sup>3</sup>。",
        // EN: Calculate the amount of the solution of known concentration with <i>n</i> = <i>CV</i>.
        "用 <i>n</i> = <i>CV</i> 計算已知濃度溶液的物質的量。",
        // EN: Use the mole ratio in the balanced equation to find the amount of acid.
        "用平衡方程式中的摩爾比求出酸的物質的量。",
        // EN: Divide the amount of acid by the volume of acid used, in dm<sup>3</sup>.
        "把酸的物質的量除以所用酸的體積，以 dm<sup>3</sup> 表示。",
      ],
      hints: [
        // EN: You cannot use <i>n</i> = <i>CV</i> until you have a single volume in dm<sup>3</sup>.
        "要得到一個以 dm<sup>3</sup> 表示的單一體積，才可以使用 <i>n</i> = <i>CV</i>。",
        // EN: The mole ratio always comes between “amount of what you know” and “amount of what you want”.
        "摩爾比永遠位於「你知道的物質的量」和「你想求的物質的量」之間。",
      ],
      // EN: <p>Mean titre → dm<sup>3</sup> → moles of the known solution → mole ratio → concentration of the unknown. It is the three-step spine with a unit conversion at the start.</p>
      solution: "<p>平均滴定體積 → dm<sup>3</sup> → 已知溶液的摩爾數 → 摩爾比 → 未知溶液的濃度。這就是三步骨幹，只是開頭多了一個單位換算。</p>",
    },

    // ── r2-1-q023 · mcq · foundation · SL · Reactivity 2.1.3 · 1 mark
    "r2-1-q023": {
      // EN: <p>Which statement describes the <strong>limiting reactant</strong>?</p>
      stem: "<p>哪一項陳述描述<strong>限量反應物</strong>？</p>",
      options: [
        // EN: The reactant with the smallest mass at the start.
        "一開始質量最小的反應物。",
        // EN: The reactant with the smallest number of moles at the start.
        "一開始摩爾數最少的反應物。",
        // EN: The reactant that is completely used up first, so it fixes the maximum amount of product.
        "最先被完全用盡的反應物，所以它決定生成物的最大量。",
        // EN: The reactant that is left over when the reaction stops.
        "反應停止時剩餘的反應物。",
      ],
      hints: [
        // EN: When the limiting reactant runs out, the reaction stops.
        "限量反應物用完時，反應便停止。",
      ],
      // EN: <p>The limiting reactant is used up first. The amount of product is calculated from it: it determines the theoretical yield.</p>
      solution: "<p>限量反應物最先用盡。生成物的量由它計算得出：它決定理論產量。</p>",
      misconception: {
        // EN (option A): Mass does not decide it. 2 g of hydrogen is more than 16 g of oxygen in moles, and in some reactions it is in excess.
        "0": "質量並不能決定。就摩爾而言，2 g 氫比 16 g 氧還要多，而且在某些反應中，它是過量的。",
        // EN (option B): The number of moles must be compared using the coefficients. A reactant with fewer moles can still be in excess if the equation needs less of it.
        "1": "比較摩爾數必須用上系數。如果方程式需要的量較少，摩爾數較少的反應物仍然可以是過量的。",
        // EN (option D): That is the excess reactant.
        "3": "那是過量反應物。",
      },
    },

    // ── r2-1-q024 · mcq · foundation · SL · Reactivity 2.1.3 · 1 mark
    "r2-1-q024": {
      // EN: <p>3.0 mol of hydrogen is mixed with 2.0 mol of oxygen and ignited: <span class="chem">2H2(g) + O2(g) -> 2H2O(l)</span>.</p><p>Which is the limiting reactant, and why?</p>
      stem: "<p>把 3.0 mol 氫與 2.0 mol 氧混合並點燃：<span class=\"chem\">2H2(g) + O2(g) -> 2H2O(l)</span>。</p><p>哪一種是限量反應物？為甚麼？</p>",
      options: [
        // EN: <span class="chem">O2</span>, because there are fewer moles of oxygen.
        "<span class=\"chem\">O2</span>，因為氧的摩爾數較少。",
        // EN: <span class="chem">H2</span>, because there are more moles of hydrogen, so it reacts faster.
        "<span class=\"chem\">H2</span>，因為氫的摩爾數較多，所以反應較快。",
        // EN: <span class="chem">O2</span>, because oxygen has the larger molar mass.
        "<span class=\"chem\">O2</span>，因為氧的摩爾質量較大。",
        // EN: <span class="chem">H2</span>, because 3.0 ÷ 2 = 1.5 is smaller than 2.0 ÷ 1 = 2.0.
        "<span class=\"chem\">H2</span>，因為 3.0 ÷ 2 = 1.5 小於 2.0 ÷ 1 = 2.0。",
      ],
      hints: [
        // EN: Divide each amount by its coefficient.
        "把每個量除以它的系數。",
      ],
      // EN: <div class="worked__math">H<sub>2</sub>: 3.0 ÷ 2 = 1.5; O<sub>2</sub>: 2.0 ÷ 1 = 2.0</div><p>1.5 is smaller, so <strong>H<sub>2</sub> is limiting</strong>. 1.5 mol of O<sub>2</sub> reacts and 0.5 mol is left over.</p>
      solution: "<div class=\"worked__math\">H<sub>2</sub>：3.0 ÷ 2 = 1.5；O<sub>2</sub>：2.0 ÷ 1 = 2.0</div><p>1.5 較小，所以 <strong>H<sub>2</sub> 是限量反應物</strong>。1.5 mol 的 O<sub>2</sub> 反應，剩餘 0.5 mol。</p>",
      misconception: {
        // EN (option A): Comparing moles without the coefficients is the classic error. Each O<sub>2</sub> needs two H<sub>2</sub>, so 2.0 mol of O<sub>2</sub> would need 4.0 mol of H<sub>2</sub>.
        "0": "不用系數而直接比較摩爾數，是典型的錯誤。每個 O<sub>2</sub> 需要兩個 H<sub>2</sub>，所以 2.0 mol 的 O<sub>2</sub> 需要 4.0 mol 的 H<sub>2</sub>。",
        // EN (option B): The answer is right but the reason is wrong. The limiting reactant is about amounts and the mole ratio, not about speed.
        "1": "答案正確，但理由錯誤。限量反應物取決於量和摩爾比，而不是速率。",
        // EN (option C): Molar mass does not decide which reactant runs out. Compare amounts in moles divided by the coefficients.
        "2": "摩爾質量並不能決定哪種反應物先用完。要比較以摩爾表示的量除以系數。",
      },
    },

    // ── r2-1-q025 · numeric · foundation · SL · Reactivity 2.1.3 · 2 marks
    "r2-1-q025": {
      // EN: <p>2.00 mol of nitrogen and 4.50 mol of hydrogen react: <span class="chem">N2(g) + 3H2(g) -> 2NH3(g)</span>. Assume the reaction goes to completion.</p><p>Calculate the theoretical yield of ammonia, in mol.</p>
      stem: "<p>2.00 mol 氮與 4.50 mol 氫反應：<span class=\"chem\">N2(g) + 3H2(g) -> 2NH3(g)</span>。假設反應進行完全。</p><p>計算氨的理論產量，以 mol 表示。</p>",
      hints: [
        // EN: N<sub>2</sub>: 2.00 ÷ 1; H<sub>2</sub>: 4.50 ÷ 3. Which is smaller?
        "N<sub>2</sub>：2.00 ÷ 1；H<sub>2</sub>：4.50 ÷ 3。哪一個較小？",
        // EN: Calculate the ammonia from the limiting reactant, H<sub>2</sub>.
        "由限量反應物 H<sub>2</sub> 計算氨的量。",
      ],
      // EN: <div class="worked__math">N<sub>2</sub>: 2.00 ÷ 1 = 2.00; H<sub>2</sub>: 4.50 ÷ 3 = 1.50, so H<sub>2</sub> is limiting</div><div class="worked__math"><i>n</i>(NH<sub>3</sub>) = 4.50 × <span class="frac"><span>2</span><span>3</span></span> = <strong>3.00 mol</strong></div><p>Working from nitrogen would give 4.00 mol, which is impossible because there is not enough hydrogen.</p>
      solution: "<div class=\"worked__math\">N<sub>2</sub>：2.00 ÷ 1 = 2.00；H<sub>2</sub>：4.50 ÷ 3 = 1.50，所以 H<sub>2</sub> 是限量反應物</div><div class=\"worked__math\"><i>n</i>(NH<sub>3</sub>) = 4.50 × <span class=\"frac\"><span>2</span><span>3</span></span> = <strong>3.00 mol</strong></div><p>由氮計算會得出 4.00 mol，這是不可能的，因為氫不足夠。</p>",
    },

    // ── r2-1-q026 · numeric · exam · SL · Reactivity 2.1.3 · 3 marks
    "r2-1-q026": {
      // EN: <p>5.00 g of aluminium is heated with 15.0 g of chlorine: <span class="chem">2Al(s) + 3Cl2(g) -> 2AlCl3(s)</span>.</p><p>Calculate the maximum mass of aluminium chloride that can form, in g.</p>
      stem: "<p>把 5.00 g 鋁與 15.0 g 氯一起加熱：<span class=\"chem\">2Al(s) + 3Cl2(g) -> 2AlCl3(s)</span>。</p><p>計算最多可以生成氯化鋁的質量，以 g 表示。</p>",
      hints: [
        // EN: <i>n</i>(Al) = 5.00 ÷ 26.98; <i>n</i>(Cl<sub>2</sub>) = 15.0 ÷ 70.90. Divide each by its coefficient.
        "<i>n</i>(Al) = 5.00 ÷ 26.98；<i>n</i>(Cl<sub>2</sub>) = 15.0 ÷ 70.90。把每個數除以它的系數。",
        // EN: Cl<sub>2</sub> is limiting. AlCl<sub>3</sub> : Cl<sub>2</sub> = 2 : 3; <i>M</i>(AlCl<sub>3</sub>) = 133.33 g mol<sup>−1</sup>.
        "Cl<sub>2</sub> 是限量反應物。AlCl<sub>3</sub> : Cl<sub>2</sub> = 2 : 3；<i>M</i>(AlCl<sub>3</sub>) = 133.33 g mol<sup>−1</sup>。",
      ],
      // EN: <div class="worked__math"><i>n</i>(Al) = 0.18532 mol; ÷ 2 = 0.092661</div><div class="worked__math"><i>n</i>(Cl<sub>2</sub>) = 0.21157 mol; ÷ 3 = 0.070522</div><p>Cl<sub>2</sub> is limiting (the smaller value), even though its mass is larger.</p><div class="worked__math"><i>n</i>(AlCl<sub>3</sub>) = 0.21157 × <span class="frac"><span>2</span><span>3</span></span> = 0.14104 mol</div><div class="worked__math"><i>m</i> = 0.14104 × 133.33 = <strong>18.8 g</strong></div>
      solution: "<div class=\"worked__math\"><i>n</i>(Al) = 0.18532 mol；÷ 2 = 0.092661</div><div class=\"worked__math\"><i>n</i>(Cl<sub>2</sub>) = 0.21157 mol；÷ 3 = 0.070522</div><p>Cl<sub>2</sub> 是限量反應物（數值較小），儘管它的質量較大。</p><div class=\"worked__math\"><i>n</i>(AlCl<sub>3</sub>) = 0.21157 × <span class=\"frac\"><span>2</span><span>3</span></span> = 0.14104 mol</div><div class=\"worked__math\"><i>m</i> = 0.14104 × 133.33 = <strong>18.8 g</strong></div>",
    },

    // ── r2-1-q027 · numeric · exam · SL · Reactivity 2.1.3 · 3 marks
    "r2-1-q027": {
      // EN: <p>4.00 g of magnesium ribbon is added to 75.0 cm<sup>3</sup> of 2.00 mol dm<sup>−3</sup> hydrochloric acid:</p><p><span class="chem">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span></p><p>Calculate the mass of the excess reactant left when the reaction stops, in g.</p>
      stem: "<p>把 4.00 g 鎂帶加入 75.0 cm<sup>3</sup> 的 2.00 mol dm<sup>−3</sup> 氫氯酸中：</p><p><span class=\"chem\">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span></p><p>計算反應停止時剩餘的過量反應物的質量，以 g 表示。</p>",
      hints: [
        // EN: <i>n</i>(Mg) = 4.00 ÷ 24.31 and <i>n</i>(HCl) = 2.00 × 0.0750. Which is limiting?
        "<i>n</i>(Mg) = 4.00 ÷ 24.31，<i>n</i>(HCl) = 2.00 × 0.0750。哪一個是限量反應物？",
        // EN: HCl is limiting. Mg reacting = 0.150 ÷ 2 mol. Subtract its mass from 4.00 g.
        "HCl 是限量反應物。反應的 Mg = 0.150 ÷ 2 mol。從 4.00 g 中減去它的質量。",
      ],
      // EN: <div class="worked__math"><i>n</i>(Mg) = 0.16454 mol (÷ 1 = 0.16454); <i>n</i>(HCl) = 0.150 mol (÷ 2 = 0.0750)</div><p>HCl is limiting; Mg is in excess.</p><div class="worked__math"><i>n</i>(Mg reacting) = 0.0750 mol; <i>m</i> = 0.0750 × 24.31 = 1.823 g</div><div class="worked__math"><i>m</i>(Mg left) = 4.00 − 1.823 = <strong>2.18 g</strong></div>
      solution: "<div class=\"worked__math\"><i>n</i>(Mg) = 0.16454 mol（÷ 1 = 0.16454）；<i>n</i>(HCl) = 0.150 mol（÷ 2 = 0.0750）</div><p>HCl 是限量反應物；Mg 過量。</p><div class=\"worked__math\"><i>n</i>(反應的 Mg) = 0.0750 mol；<i>m</i> = 0.0750 × 24.31 = 1.823 g</div><div class=\"worked__math\"><i>m</i>(剩餘的 Mg) = 4.00 − 1.823 = <strong>2.18 g</strong></div>",
    },

    // ── r2-1-q028 · short · exam · SL · Reactivity 2.1.3 · 3 marks
    "r2-1-q028": {
      // EN: <p>10.0 g of calcium carbonate is added to 45.0 cm<sup>3</sup> of 2.00 mol dm<sup>−3</sup> hydrochloric acid:</p><p><span class="chem">CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)</span></p><p>Determine the limiting reactant and calculate the volume of carbon dioxide produced at STP. Show your working.</p>
      stem: "<p>把 10.0 g 碳酸鈣加入 45.0 cm<sup>3</sup> 的 2.00 mol dm<sup>−3</sup> 氫氯酸中：</p><p><span class=\"chem\">CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)</span></p><p>確定 (determine) 限量反應物，並計算在 STP 下生成二氧化碳的體積。寫出你的計算過程。</p>",
      hints: [
        // EN: There are fewer moles of HCl, but that alone is not a justification. Use the coefficients.
        "HCl 的摩爾數較少，但單憑這一點並不構成理由。要用上系數。",
        // EN: The CO<sub>2</sub> comes from the limiting reactant: CO<sub>2</sub> : HCl = 1 : 2.
        "CO<sub>2</sub> 來自限量反應物：CO<sub>2</sub> : HCl = 1 : 2。",
      ],
      // EN: <p>Working from CaCO<sub>3</sub> (the excess reactant) would give 2.27 dm<sup>3</sup>, which is impossible because the acid runs out first.</p>
      solution: "<p>由 CaCO<sub>3</sub>（過量反應物）計算會得出 2.27 dm<sup>3</sup>，這是不可能的，因為酸先用完。</p>",
      // EN: <p><i>n</i>(CaCO<sub>3</sub>) = 10.0 ÷ 100.09 = 0.0999 mol; <i>n</i>(HCl) = 2.00 × 0.0450 = 0.0900 mol.</p><p>CaCO<sub>3</sub>: 0.0999 ÷ 1 = 0.0999; HCl: 0.0900 ÷ 2 = 0.0450. HCl is limiting.</p><p><i>n</i>(CO<sub>2</sub>) = 0.0450 mol; <i>V</i> = 0.0450 × 22.7 = 1.02 dm<sup>3</sup>.</p>
      answer: "<p><i>n</i>(CaCO<sub>3</sub>) = 10.0 ÷ 100.09 = 0.0999 mol；<i>n</i>(HCl) = 2.00 × 0.0450 = 0.0900 mol。</p><p>CaCO<sub>3</sub>：0.0999 ÷ 1 = 0.0999；HCl：0.0900 ÷ 2 = 0.0450。HCl 是限量反應物。</p><p><i>n</i>(CO<sub>2</sub>) = 0.0450 mol；<i>V</i> = 0.0450 × 22.7 = 1.02 dm<sup>3</sup>。</p>",
      markscheme: [
        // EN: M1: both amounts: n(CaCO3) = 0.0999 mol AND n(HCl) = 0.0900 mol.
        "M1：兩個量都有：n(CaCO3) = 0.0999 mol 和 n(HCl) = 0.0900 mol。",
        // EN: M2: HCl is limiting, with a comparison that uses the 1 : 2 ratio (0.0450 < 0.0999, or 0.0999 mol CaCO3 would need 0.200 mol HCl). Naming HCl without the comparison scores zero for this mark.
        "M2：HCl 是限量反應物，並附有使用 1 : 2 比的比較（0.0450 < 0.0999，或 0.0999 mol CaCO3 需要 0.200 mol HCl）。只指出 HCl 而沒有比較，這一分不得分。",
        // EN: M3: V(CO2) = 0.0450 × 22.7 = 1.02 dm3 (accept 1.0 dm3; ECF from M2).
        "M3：V(CO2) = 0.0450 × 22.7 = 1.02 dm3（接受 1.0 dm3；M2 的錯誤延續 ECF）。",
      ],
    },

    // ── r2-1-q029 · multi · exam · SL · Reactivity 2.1.3 · 2 marks
    "r2-1-q029": {
      // EN: <p>1.0 mol of nitrogen and 6.0 mol of hydrogen react completely: <span class="chem">N2(g) + 3H2(g) -> 2NH3(g)</span>.</p><p>Which statements are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>1.0 mol 氮與 6.0 mol 氫完全反應：<span class=\"chem\">N2(g) + 3H2(g) -> 2NH3(g)</span>。</p><p>哪些陳述是正確的？選出<strong>所有</strong>正確選項。</p>",
      options: [
        // EN: Nitrogen is the limiting reactant.
        "氮是限量反應物。",
        // EN: 3.0 mol of hydrogen is left over.
        "剩餘 3.0 mol 的氫。",
        // EN: 2.0 mol of ammonia forms.
        "生成 2.0 mol 的氨。",
        // EN: Hydrogen is limiting, because 6.0 ÷ 3 is larger than 1.0 ÷ 1.
        "氫是限量反應物，因為 6.0 ÷ 3 大於 1.0 ÷ 1。",
        // EN: Nitrogen is limiting because the limiting reactant always has the fewer moles.
        "氮是限量反應物，因為限量反應物的摩爾數必定較少。",
      ],
      hints: [
        // EN: N<sub>2</sub>: 1.0 ÷ 1 = 1.0; H<sub>2</sub>: 6.0 ÷ 3 = 2.0.
        "N<sub>2</sub>：1.0 ÷ 1 = 1.0；H<sub>2</sub>：6.0 ÷ 3 = 2.0。",
      ],
      // EN: <div class="worked__math">N<sub>2</sub> is limiting; H<sub>2</sub> reacting = 3 × 1.0 = 3.0 mol, so 3.0 mol is left</div><div class="worked__math"><i>n</i>(NH<sub>3</sub>) = 2 × 1.0 = 2.0 mol</div>
      solution: "<div class=\"worked__math\">N<sub>2</sub> 是限量反應物；反應的 H<sub>2</sub> = 3 × 1.0 = 3.0 mol，所以剩餘 3.0 mol</div><div class=\"worked__math\"><i>n</i>(NH<sub>3</sub>) = 2 × 1.0 = 2.0 mol</div>",
      misconception: {
        // EN (option D): The <em>smaller</em> value of amount ÷ coefficient marks the limiting reactant. 1.0 is smaller than 2.0, so nitrogen is limiting.
        "3": "物質的量 ÷ 系數的<em>較小</em>值，標示出限量反應物。1.0 小於 2.0，所以氮是限量反應物。",
        // EN (option E): Nitrogen is limiting here, but the general rule is false. You must compare amount ÷ coefficient.
        "4": "這裏氮是限量反應物，但這條一般規則是錯的。你必須比較物質的量 ÷ 系數。",
      },
    },

    // ── r2-1-q030 · mcq · foundation · SL · Reactivity 2.1.3 · 1 mark
    "r2-1-q030": {
      // EN: <p>Which statement about the <strong>theoretical yield</strong> of a reaction is correct?</p>
      stem: "<p>關於反應的<strong>理論產量</strong>，哪一項陳述是正確的？</p>",
      options: [
        // EN: It is the mass of product weighed at the end of the experiment.
        "它是實驗結束時稱量得到的生成物質量。",
        // EN: It is calculated from the amount of the reactant that is in excess.
        "它是由過量反應物的量計算出來的。",
        // EN: It is the total mass of all the reactants.
        "它是所有反應物的總質量。",
        // EN: It is calculated from the amount of the limiting reactant using the balanced equation.
        "它是利用平衡方程式，由限量反應物的量計算出來的。",
      ],
      hints: [
        // EN: Theoretical means calculated, not measured.
        "理論的意思是計算出來的，而不是量度得到的。",
      ],
      // EN: <p>The theoretical yield is the maximum amount of product, calculated from the limiting reactant with the mole ratio, assuming complete reaction and no losses. The experimental yield is what is actually obtained.</p>
      solution: "<p>理論產量是生成物的最大量，在假設反應完全、沒有損失的情況下，由限量反應物和摩爾比計算得出。實驗產量是實際得到的量。</p>",
      misconception: {
        // EN (option A): That is the experimental (actual) yield.
        "0": "那是實驗（實際）產量。",
        // EN (option B): The excess reactant is not all used, so it cannot set the maximum amount of product.
        "1": "過量反應物並沒有全部用盡，所以不能決定生成物的最大量。",
        // EN (option C): The total mass of reactants equals the total mass of <em>all</em> products, not the yield of one product.
        "2": "反應物的總質量等於<em>所有</em>生成物的總質量，而不是一種生成物的產量。",
      },
    },

    // ── r2-1-q031 · numeric · challenge · SL · Reactivity 2.1.3 · 3 marks
    "r2-1-q031": {
      // EN: <p>25.0 cm<sup>3</sup> of methane is mixed with 40.0 cm<sup>3</sup> of oxygen and ignited:</p><p><span class="chem">CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)</span></p><p>The mixture is cooled back to the original temperature and pressure, where water is a liquid. Calculate the total volume of gas remaining, in cm<sup>3</sup>.</p>
      stem: "<p>把 25.0 cm<sup>3</sup> 甲烷與 40.0 cm<sup>3</sup> 氧混合並點燃：</p><p><span class=\"chem\">CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)</span></p><p>混合物冷卻至原來的溫度和壓強，此時水是液體。計算剩餘氣體的總體積，以 cm<sup>3</sup> 表示。</p>",
      hints: [
        // EN: Volume ratio = mole ratio. CH<sub>4</sub>: 25.0 ÷ 1; O<sub>2</sub>: 40.0 ÷ 2. Which is limiting?
        "體積比 = 摩爾比。CH<sub>4</sub>：25.0 ÷ 1；O<sub>2</sub>：40.0 ÷ 2。哪一個是限量反應物？",
        // EN: O<sub>2</sub> is limiting. Find the methane left over and the CO<sub>2</sub> formed. The water is liquid.
        "O<sub>2</sub> 是限量反應物。求出剩餘的甲烷和生成的 CO<sub>2</sub>。水是液體。",
      ],
      // EN: <div class="worked__math">CH<sub>4</sub>: 25.0 ÷ 1 = 25.0; O<sub>2</sub>: 40.0 ÷ 2 = 20.0 → O<sub>2</sub> is limiting</div><div class="worked__math">CH<sub>4</sub> reacting = 20.0 cm<sup>3</sup>; CH<sub>4</sub> left = 5.0 cm<sup>3</sup></div><div class="worked__math">CO<sub>2</sub> formed = 20.0 cm<sup>3</sup></div><div class="worked__math">total gas = 5.0 + 20.0 = <strong>25.0 cm<sup>3</sup></strong></div><p>A common wrong answer assumes oxygen is in excess because there is more of it.</p>
      solution: "<div class=\"worked__math\">CH<sub>4</sub>：25.0 ÷ 1 = 25.0；O<sub>2</sub>：40.0 ÷ 2 = 20.0 → O<sub>2</sub> 是限量反應物</div><div class=\"worked__math\">反應的 CH<sub>4</sub> = 20.0 cm<sup>3</sup>；剩餘的 CH<sub>4</sub> = 5.0 cm<sup>3</sup></div><div class=\"worked__math\">生成的 CO<sub>2</sub> = 20.0 cm<sup>3</sup></div><div class=\"worked__math\">氣體總量 = 5.0 + 20.0 = <strong>25.0 cm<sup>3</sup></strong></div><p>常見的錯誤答案是因為氧的量較多，就假設氧過量。</p>",
    },

    // ── r2-1-q032 · numeric · challenge · SL · Reactivity 2.1.3 · 3 marks
    "r2-1-q032": {
      // EN: <p>50.0 cm<sup>3</sup> of 0.200 mol dm<sup>−3</sup> barium chloride is mixed with 40.0 cm<sup>3</sup> of 0.300 mol dm<sup>−3</sup> sodium sulfate. Barium sulfate precipitates:</p><p><span class="chem">BaCl2(aq) + Na2SO4(aq) -> BaSO4(s) + 2NaCl(aq)</span></p><p>Calculate the maximum mass of barium sulfate, in g.</p>
      stem: "<p>把 50.0 cm<sup>3</sup> 的 0.200 mol dm<sup>−3</sup> 氯化鋇與 40.0 cm<sup>3</sup> 的 0.300 mol dm<sup>−3</sup> 硫酸鈉混合。硫酸鋇沉澱出來：</p><p><span class=\"chem\">BaCl2(aq) + Na2SO4(aq) -> BaSO4(s) + 2NaCl(aq)</span></p><p>計算硫酸鋇的最大質量，以 g 表示。</p>",
      hints: [
        // EN: <i>n</i>(BaCl<sub>2</sub>) = 0.200 × 0.0500; <i>n</i>(Na<sub>2</sub>SO<sub>4</sub>) = 0.300 × 0.0400.
        "<i>n</i>(BaCl<sub>2</sub>) = 0.200 × 0.0500；<i>n</i>(Na<sub>2</sub>SO<sub>4</sub>) = 0.300 × 0.0400。",
        // EN: The ratio is 1 : 1, so the smaller amount is limiting. <i>M</i>(BaSO<sub>4</sub>) = 233.40 g mol<sup>−1</sup>.
        "比是 1 : 1，所以較小的量是限量反應物。<i>M</i>(BaSO<sub>4</sub>) = 233.40 g mol<sup>−1</sup>。",
      ],
      // EN: <div class="worked__math"><i>n</i>(BaCl<sub>2</sub>) = 0.0100 mol; <i>n</i>(Na<sub>2</sub>SO<sub>4</sub>) = 0.0120 mol → BaCl<sub>2</sub> is limiting</div><div class="worked__math"><i>m</i>(BaSO<sub>4</sub>) = 0.0100 × 233.40 = 2.334 g = <strong>2.33 g</strong></div><p>The larger volume and concentration of one solution do not decide it: only the amounts in moles do.</p>
      solution: "<div class=\"worked__math\"><i>n</i>(BaCl<sub>2</sub>) = 0.0100 mol；<i>n</i>(Na<sub>2</sub>SO<sub>4</sub>) = 0.0120 mol → BaCl<sub>2</sub> 是限量反應物</div><div class=\"worked__math\"><i>m</i>(BaSO<sub>4</sub>) = 0.0100 × 233.40 = 2.334 g = <strong>2.33 g</strong></div><p>某一種溶液的體積或濃度較大，並不能決定結果：只有以摩爾表示的量才可以。</p>",
    },

    // ── r2-1-q033 · numeric · foundation · SL · Reactivity 2.1.4 · 1 mark
    "r2-1-q033": {
      // EN: <p>The theoretical yield of a preparation is 12.4 g. The student obtains 9.85 g of dry product. Calculate the percentage yield.</p>
      stem: "<p>某製備反應的理論產量是 12.4 g。學生得到 9.85 g 乾燥的產物。計算百分產率。</p>",
      hints: [
        // EN: Percentage yield = experimental ÷ theoretical × 100.
        "百分產率 = 實驗產量 ÷ 理論產量 × 100。",
      ],
      // EN: <div class="worked__math">percentage yield = 9.85 ÷ 12.4 × 100 = 79.4 %</div><p><strong>79.4 %</strong>.</p>
      solution: "<div class=\"worked__math\">百分產率 = 9.85 ÷ 12.4 × 100 = 79.4 %</div><p><strong>79.4 %</strong>。</p>",
    },

    // ── r2-1-q034 · mcq · foundation · SL · Reactivity 2.1.4 · 1 mark
    "r2-1-q034": {
      // EN: <p>A reaction should give 0.250 mol of product, but only 0.180 mol is obtained. What is the percentage yield?</p>
      stem: "<p>一個反應應該生成 0.250 mol 生成物，但只得到 0.180 mol。百分產率是多少？</p>",
      options: [
        // EN: 28.0 %
        "28.0 %",
        // EN: 72.0 %
        "72.0 %",
        // EN: 139 %
        "139 %",
        // EN: 0.720 %
        "0.720 %",
      ],
      hints: [
        // EN: Experimental on top, theoretical underneath, then × 100.
        "實驗值放在分子，理論值放在分母，然後 × 100。",
      ],
      // EN: <div class="worked__math">percentage yield = 0.180 ÷ 0.250 × 100 = <strong>72.0 %</strong></div>
      solution: "<div class=\"worked__math\">百分產率 = 0.180 ÷ 0.250 × 100 = <strong>72.0 %</strong></div>",
      misconception: {
        // EN (option A): This is the percentage that was <em>not</em> obtained (100 − 72.0).
        "0": "這是<em>沒有</em>得到的百分率（100 − 72.0）。",
        // EN (option C): The ratio is upside down: theoretical ÷ experimental. The experimental yield goes on top.
        "2": "比顛倒了：理論值 ÷ 實驗值。實驗產量應該放在分子。",
        // EN (option D): 0.180 ÷ 0.250 = 0.720 is a fraction. Multiply by 100 to make it a percentage.
        "3": "0.180 ÷ 0.250 = 0.720 是一個分數。要乘以 100 才變成百分率。",
      },
    },

    // ── r2-1-q035 · numeric · exam · SL · Reactivity 2.1.4 · 3 marks
    "r2-1-q035": {
      // EN: <p>5.00 g of copper(II) carbonate is heated until it has fully decomposed: <span class="chem">CuCO3(s) -> CuO(s) + CO2(g)</span>. 3.02 g of copper(II) oxide is collected.</p><p>Calculate the percentage yield.</p>
      stem: "<p>把 5.00 g 碳酸銅(II) 加熱至完全分解：<span class=\"chem\">CuCO3(s) -> CuO(s) + CO2(g)</span>。收集到 3.02 g 氧化銅(II)。</p><p>計算百分產率。</p>",
      hints: [
        // EN: <i>M</i>(CuCO<sub>3</sub>) = 123.56 g mol<sup>−1</sup>; <i>M</i>(CuO) = 79.55 g mol<sup>−1</sup>.
        "<i>M</i>(CuCO<sub>3</sub>) = 123.56 g mol<sup>−1</sup>; <i>M</i>(CuO) = 79.55 g mol<sup>−1</sup>.",
        // EN: Find the theoretical mass of CuO first, then compare 3.02 g with it.
        "先求 CuO 的理論質量，然後把 3.02 g 與它比較。",
      ],
      // EN: <div class="worked__math"><i>n</i>(CuCO<sub>3</sub>) = 5.00 ÷ 123.56 = 0.040466 mol = <i>n</i>(CuO)</div><div class="worked__math">theoretical yield = 0.040466 × 79.55 = 3.219 g</div><div class="worked__math">percentage yield = 3.02 ÷ 3.219 × 100 = <strong>93.8 %</strong></div>
      solution: "<div class=\"worked__math\"><i>n</i>(CuCO<sub>3</sub>) = 5.00 ÷ 123.56 = 0.040466 mol = <i>n</i>(CuO)</div><div class=\"worked__math\">理論產量 = 0.040466 × 79.55 = 3.219 g</div><div class=\"worked__math\">百分產率 = 3.02 ÷ 3.219 × 100 = <strong>93.8 %</strong></div>",
    },

    // ── r2-1-q036 · numeric · exam · SL · Reactivity 2.1.4 · 3 marks
    "r2-1-q036": {
      // EN: <p>Magnesium sulfate is made by reacting magnesium oxide with excess sulfuric acid: <span class="chem">MgO(s) + H2SO4(aq) -> MgSO4(aq) + H2O(l)</span>. The percentage yield is 75.0 %.</p><p>Calculate the mass of magnesium oxide needed to obtain 20.0 g of magnesium sulfate.</p>
      stem: "<p>讓氧化鎂與過量硫酸反應，製造硫酸鎂：<span class=\"chem\">MgO(s) + H2SO4(aq) -> MgSO4(aq) + H2O(l)</span>。百分產率是 75.0 %。</p><p>計算要得到 20.0 g 硫酸鎂所需氧化鎂的質量。</p>",
      hints: [
        // EN: You must aim for a theoretical yield larger than 20.0 g: 20.0 ÷ 0.750.
        "你必須以大於 20.0 g 的理論產量為目標：20.0 ÷ 0.750。",
        // EN: Convert that mass of MgSO<sub>4</sub> (120.38 g mol<sup>−1</sup>) to moles, then use 1 : 1 and <i>M</i>(MgO) = 40.31 g mol<sup>−1</sup>.
        "把這個 MgSO<sub>4</sub> 的質量（120.38 g mol<sup>−1</sup>）換成摩爾，再用 1 : 1 和 <i>M</i>(MgO) = 40.31 g mol<sup>−1</sup>。",
      ],
      // EN: <div class="worked__math">theoretical yield needed = 20.0 ÷ 0.750 = 26.667 g of MgSO<sub>4</sub></div><div class="worked__math"><i>n</i>(MgSO<sub>4</sub>) = 26.667 ÷ 120.38 = 0.22152 mol = <i>n</i>(MgO)</div><div class="worked__math"><i>m</i>(MgO) = 0.22152 × 40.31 = <strong>8.93 g</strong></div><p>Multiplying by 0.750 instead of dividing gives 5.02 g, which would make too little product.</p>
      solution: "<div class=\"worked__math\">所需的理論產量 = 20.0 ÷ 0.750 = 26.667 g 的 MgSO<sub>4</sub></div><div class=\"worked__math\"><i>n</i>(MgSO<sub>4</sub>) = 26.667 ÷ 120.38 = 0.22152 mol = <i>n</i>(MgO)</div><div class=\"worked__math\"><i>m</i>(MgO) = 0.22152 × 40.31 = <strong>8.93 g</strong></div><p>如果乘以 0.750 而不是除以，會得出 5.02 g，這樣製得的產物會不足。</p>",
    },

    // ── r2-1-q037 · short · exam · SL · Reactivity 2.1.4 · 3 marks
    "r2-1-q037": {
      // EN: <p>A student prepares crystals of a salt by reacting a solid with an acid, filtering, evaporating some water and leaving the solution to crystallize. The crystals are filtered and weighed.</p><p>Suggest <strong>two</strong> reasons why the percentage yield was below 100 %, and one reason why another student obtained a yield above 100 %.</p>
      stem: "<p>一位學生製備某種鹽的晶體：讓一種固體與酸反應，過濾，蒸發部分水，然後把溶液放置讓它結晶。把晶體過濾並稱量。</p><p>提出 (suggest) <strong>兩個</strong>百分產率低於 100 % 的原因，以及另一位學生得到高於 100 % 產率的一個原因。</p>",
      hints: [
        // EN: Think of each step: where could product be lost?
        "想一想每個步驟：產物可能在哪裏損失？",
        // EN: A mass above the theoretical maximum means something other than the product was weighed.
        "質量高於理論最大值，表示稱量的除了產物之外還有其他東西。",
      ],
      // EN: <p>Answers must be linked to the steps described. “Human error” or “measurement error” are too vague to earn marks.</p>
      solution: "<p>答案必須與所述的步驟有關。「人為錯誤」或「量度誤差」太含糊，不會得分。</p>",
      // EN: <p>Below 100 %: some salt stays dissolved in the solution left after crystallization; crystals are left on the filter paper or in the beaker during transfer; the reaction did not go to completion.</p><p>Above 100 %: the crystals were weighed while still wet, or contained an impurity such as unreacted solid.</p>
      answer: "<p>低於 100 %：部分鹽留在結晶後剩下的溶液中；晶體在轉移時留在濾紙或燒杯中；反應沒有進行完全。</p><p>高於 100 %：晶體在仍然濕潤時稱量，或含有雜質，例如未反應的固體。</p>",
      markscheme: [
        // EN: Any one loss specific to the method: salt left in the solution after crystallizing / lost on filter paper or glassware during transfer / lost during washing.
        "任何一項與方法有關的損失：結晶後鹽留在溶液中 / 轉移時留在濾紙或玻璃儀器上 / 洗滌時損失。",
        // EN: A second, different reason: reaction incomplete (or reversible) / side reaction / another specific transfer loss.
        "第二個不同的原因：反應不完全（或可逆）/ 副反應 / 另一項具體的轉移損失。",
        // EN: Above 100 %: product still wet (contains water or solvent) OR contains an impurity, e.g. unreacted solid.
        "高於 100 %：產物仍然濕潤（含有水或溶劑）或含有雜質，例如未反應的固體。",
      ],
    },

    // ── r2-1-q038 · multi · exam · SL · Reactivity 2.1.4 · 2 marks
    "r2-1-q038": {
      // EN: <p>Which would make the measured percentage yield of a solid product <strong>higher</strong> than the true value? Select <strong>all</strong> that apply.</p>
      stem: "<p>哪些情況會使固體生成物的量度所得百分產率<strong>高於</strong>真正的數值？選出<strong>所有</strong>正確選項。</p>",
      options: [
        // EN: The product is weighed before it is completely dry.
        "生成物在完全乾燥之前就被稱量。",
        // EN: The product contains some unreacted solid reactant.
        "生成物含有一些未反應的固體反應物。",
        // EN: Some product is left on the filter paper.
        "有些生成物留在濾紙上。",
        // EN: A side reaction forms a different product.
        "副反應生成另一種產物。",
        // EN: The reaction is reversible and does not go to completion.
        "反應是可逆的，沒有進行完全。",
      ],
      hints: [
        // EN: To raise the measured mass, something extra must be weighed along with the product.
        "要使量度所得的質量增加，必須有額外的東西連同生成物一起被稱量。",
      ],
      // EN: <p>Water and impurities add to the mass weighed, so they raise the apparent yield (sometimes above 100 %). The other three lower the yield.</p>
      solution: "<p>水和雜質會增加稱量的質量，所以使表面的產率升高（有時高於 100 %）。其餘三項則會使產率降低。</p>",
      misconception: {
        // EN (option C): Product left behind is not weighed, so the measured yield is lower.
        "2": "遺留下來的生成物沒有被稱量，所以量度所得的產率較低。",
        // EN (option D): A side reaction uses up reactant, so less of the desired product forms: the yield is lower.
        "3": "副反應消耗反應物，所以生成的所需產物較少：產率較低。",
        // EN (option E): An incomplete reaction gives less product, so the yield is lower.
        "4": "反應不完全會生成較少的產物，所以產率較低。",
      },
    },

    // ── r2-1-q039 · numeric · challenge · SL · Reactivity 2.1.4 · 3 marks
    "r2-1-q039": {
      // EN: <p>Compound Z (<i>M</i> = 180.0 g mol<sup>−1</sup>) is made from compound A (<i>M</i> = 120.0 g mol<sup>−1</sup>) in three steps. Each step converts one mole of starting material into one mole of product. The step yields are 80.0 %, 75.0 % and 90.0 %.</p><p>Calculate the mass of Z obtained from 10.0 g of A.</p>
      stem: "<p>化合物 Z（<i>M</i> = 180.0 g mol<sup>−1</sup>）由化合物 A（<i>M</i> = 120.0 g mol<sup>−1</sup>）分三步製成。每一步把 1 mol 起始物質轉變成 1 mol 生成物。各步的產率是 80.0 %、75.0 % 和 90.0 %。</p><p>計算由 10.0 g 的 A 得到 Z 的質量。</p>",
      hints: [
        // EN: Overall yield = product of the step yields as decimals.
        "總產率 = 各步產率（以小數表示）的乘積。",
        // EN: Theoretical mass of Z = (10.0 ÷ 120.0) × 180.0. Multiply by the overall yield.
        "Z 的理論質量 = (10.0 ÷ 120.0) × 180.0。乘以總產率。",
      ],
      // EN: <div class="worked__math">overall yield = 0.800 × 0.750 × 0.900 = 0.540 (54.0 %)</div><div class="worked__math">theoretical: <i>n</i>(A) = 10.0 ÷ 120.0 = 0.08333 mol; <i>m</i>(Z) = 0.08333 × 180.0 = 15.0 g</div><div class="worked__math">actual <i>m</i>(Z) = 15.0 × 0.540 = <strong>8.10 g</strong></div><p>Adding the losses (100 − 20 − 25 − 10 = 45 %) is wrong: each step works on what is left from the one before.</p>
      solution: "<div class=\"worked__math\">總產率 = 0.800 × 0.750 × 0.900 = 0.540（54.0 %）</div><div class=\"worked__math\">理論值：<i>n</i>(A) = 10.0 ÷ 120.0 = 0.08333 mol；<i>m</i>(Z) = 0.08333 × 180.0 = 15.0 g</div><div class=\"worked__math\">實際 <i>m</i>(Z) = 15.0 × 0.540 = <strong>8.10 g</strong></div><p>把損失相加（100 − 20 − 25 − 10 = 45 %）是錯的：每一步都是針對上一步剩下的量。</p>",
    },

    // ── r2-1-q040 · mcq · challenge · SL · Reactivity 2.1.4 · 2 marks
    "r2-1-q040": {
      // EN: <p>2.00 g of hydrogen reacts with 16.0 g of oxygen: <span class="chem">2H2(g) + O2(g) -> 2H2O(l)</span>. 15.3 g of water is collected.</p><p>What is the percentage yield?</p>
      stem: "<p>2.00 g 氫與 16.0 g 氧反應：<span class=\"chem\">2H2(g) + O2(g) -> 2H2O(l)</span>。收集到 15.3 g 水。</p><p>百分產率是多少？</p>",
      options: [
        // EN: 84.9 %
        "84.9 %",
        // EN: 85.0 %
        "85.0 %",
        // EN: 85.8 %
        "85.8 %",
        // EN: 117 %
        "117 %",
      ],
      hints: [
        // EN: <i>n</i>(H<sub>2</sub>) = 2.00 ÷ 2.02; <i>n</i>(O<sub>2</sub>) = 16.0 ÷ 32.00. Divide by the coefficients.
        "<i>n</i>(H<sub>2</sub>) = 2.00 ÷ 2.02；<i>n</i>(O<sub>2</sub>) = 16.0 ÷ 32.00。除以系數。",
        // EN: With hydrogen limiting, <i>n</i>(H<sub>2</sub>O) = <i>n</i>(H<sub>2</sub>).
        "氫是限量反應物時，<i>n</i>(H<sub>2</sub>O) = <i>n</i>(H<sub>2</sub>)。",
      ],
      // EN: <div class="worked__math"><i>n</i>(H<sub>2</sub>) = 0.9901 mol (÷ 2 = 0.4950); <i>n</i>(O<sub>2</sub>) = 0.500 mol (÷ 1 = 0.500)</div><p>H<sub>2</sub> is limiting, only just.</p><div class="worked__math">theoretical <i>m</i>(H<sub>2</sub>O) = 0.9901 × 18.02 = 17.84 g</div><div class="worked__math">percentage yield = 15.3 ÷ 17.84 × 100 = <strong>85.8 %</strong></div>
      solution: "<div class=\"worked__math\"><i>n</i>(H<sub>2</sub>) = 0.9901 mol（÷ 2 = 0.4950）；<i>n</i>(O<sub>2</sub>) = 0.500 mol（÷ 1 = 0.500）</div><p>H<sub>2</sub> 是限量反應物，只是僅僅小一點。</p><div class=\"worked__math\">理論 <i>m</i>(H<sub>2</sub>O) = 0.9901 × 18.02 = 17.84 g</div><div class=\"worked__math\">百分產率 = 15.3 ÷ 17.84 × 100 = <strong>85.8 %</strong></div>",
      misconception: {
        // EN (option A): You took oxygen as limiting (0.500 mol O<sub>2</sub> → 1.000 mol H<sub>2</sub>O). Hydrogen: 0.990 mol ÷ 2 = 0.495, which is smaller, so hydrogen is limiting.
        "0": "你把氧當作限量反應物（0.500 mol O<sub>2</sub> → 1.000 mol H<sub>2</sub>O）。氫：0.990 mol ÷ 2 = 0.495，較小，所以氫是限量反應物。",
        // EN (option B): You compared with the total mass of reactants, 18.0 g. The theoretical yield must come from the limiting reactant and the mole ratio.
        "1": "你與反應物的總質量 18.0 g 作比較。理論產量必須由限量反應物和摩爾比得出。",
        // EN (option D): The ratio is inverted: theoretical ÷ experimental.
        "3": "比顛倒了：理論值 ÷ 實驗值。",
      },
    },

    // ── r2-1-q041 · numeric · foundation · SL · Reactivity 2.1.5 · 1 mark
    "r2-1-q041": {
      // EN: <p>Calculate the atom economy for the production of calcium oxide by heating calcium carbonate: <span class="chem">CaCO3(s) -> CaO(s) + CO2(g)</span>.</p>
      stem: "<p>計算加熱碳酸鈣製造氧化鈣的原子經濟：<span class=\"chem\">CaCO3(s) -> CaO(s) + CO2(g)</span>。</p>",
      hints: [
        // EN: Use the atom economy equation from the data booklet.
        "使用數據手冊中的原子經濟方程式。",
        // EN: <i>M</i>(CaO) = 56.08 g mol<sup>−1</sup>; <i>M</i>(CaCO<sub>3</sub>) = 100.09 g mol<sup>−1</sup>.
        "<i>M</i>(CaO) = 56.08 g mol<sup>−1</sup>; <i>M</i>(CaCO<sub>3</sub>) = 100.09 g mol<sup>−1</sup>.",
      ],
      // EN: <div class="worked__math">atom economy = 56.08 ÷ 100.09 × 100 = <strong>56.0 %</strong></div><p>The rest of the mass leaves as carbon dioxide.</p>
      solution: "<div class=\"worked__math\">原子經濟 = 56.08 ÷ 100.09 × 100 = <strong>56.0 %</strong></div><p>其餘的質量以二氧化碳的形式離開。</p>",
    },

    // ── r2-1-q042 · mcq · foundation · SL · Reactivity 2.1.5 · 1 mark
    "r2-1-q042": {
      // EN: <p>Which reaction has an atom economy of 100 % for the product shown first on the right?</p>
      stem: "<p>哪一個反應中，右邊第一個列出的生成物的原子經濟是 100 %？</p>",
      options: [
        // EN: <span class="chem">CH4 + Cl2 -> CH3Cl + HCl</span>
        "<span class=\"chem\">CH4 + Cl2 -> CH3Cl + HCl</span>",
        // EN: <span class="chem">C2H5OH -> C2H4 + H2O</span>
        "<span class=\"chem\">C2H5OH -> C2H4 + H2O</span>",
        // EN: <span class="chem">C2H4 + Br2 -> C2H4Br2</span>
        "<span class=\"chem\">C2H4 + Br2 -> C2H4Br2</span>",
        // EN: <span class="chem">NaOH + HCl -> NaCl + H2O</span>
        "<span class=\"chem\">NaOH + HCl -> NaCl + H2O</span>",
      ],
      hints: [
        // EN: 100 % means every reactant atom ends up in one product.
        "100 % 表示每個反應物原子都最終成為一種生成物。",
      ],
      // EN: <p>An addition reaction has only one product, so all the reactant mass ends up in it: <strong><span class="chem">C2H4 + Br2 -> C2H4Br2</span></strong>.</p>
      solution: "<p>加成反應只有一種生成物，所以所有反應物的質量都成為這種生成物：<strong><span class=\"chem\">C2H4 + Br2 -> C2H4Br2</span></strong>。</p>",
      misconception: {
        // EN (option A): Substitution always makes a second product (here HCl), so some reactant mass is wasted.
        "0": "取代反應必定生成第二種產物（這裏是 HCl），所以有部分反應物的質量被浪費。",
        // EN (option B): Elimination forms water as well as ethene, so the atom economy is below 100 %.
        "1": "消去反應除了生成乙烯，還生成水，所以原子經濟低於 100 %。",
        // EN (option D): Neutralization forms water as well as the salt.
        "3": "中和反應除了生成鹽，還生成水。",
      },
    },

    // ── r2-1-q043 · numeric · exam · SL · Reactivity 2.1.5 · 2 marks
    "r2-1-q043": {
      // EN: <p>Ethanol can be made by fermentation of glucose: <span class="chem">C6H12O6(aq) -> 2C2H5OH(aq) + 2CO2(g)</span>.</p><p>Calculate the atom economy for ethanol.</p>
      stem: "<p>乙醇可以由葡萄糖發酵製得：<span class=\"chem\">C6H12O6(aq) -> 2C2H5OH(aq) + 2CO2(g)</span>。</p><p>計算乙醇的原子經濟。</p>",
      hints: [
        // EN: <i>M</i>(C<sub>2</sub>H<sub>5</sub>OH) = 46.08 g mol<sup>−1</sup> and <i>M</i>(C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>) = 180.18 g mol<sup>−1</sup>.
        "<i>M</i>(C<sub>2</sub>H<sub>5</sub>OH) = 46.08 g mol<sup>−1</sup> and <i>M</i>(C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>) = 180.18 g mol<sup>−1</sup>.",
        // EN: Two moles of ethanol form: include the coefficient.
        "生成 2 mol 乙醇：要包括系數。",
      ],
      // EN: <div class="worked__math">desired product = 2 × 46.08 = 92.16 g mol<sup>−1</sup></div><div class="worked__math">atom economy = 92.16 ÷ 180.18 × 100 = <strong>51.1 %</strong></div><p>Forgetting the coefficient gives 25.6 %.</p>
      solution: "<div class=\"worked__math\">所需生成物 = 2 × 46.08 = 92.16 g mol<sup>−1</sup></div><div class=\"worked__math\">原子經濟 = 92.16 ÷ 180.18 × 100 = <strong>51.1 %</strong></div><p>忘記系數會得出 25.6 %。</p>",
    },

    // ── r2-1-q044 · mcq · exam · SL · Reactivity 2.1.5 · 1 mark
    "r2-1-q044": {
      // EN: <p>What is the atom economy for iron in <span class="chem">Fe2O3(s) + 3CO(g) -> 2Fe(l) + 3CO2(g)</span>?</p><p><i>M</i>(Fe<sub>2</sub>O<sub>3</sub>) = 159.70 g mol<sup>−1</sup>, <i>M</i>(CO) = 28.01 g mol<sup>−1</sup>, <i>A</i><sub>r</sub>(Fe) = 55.85</p>
      stem: "<p>在 <span class=\"chem\">Fe2O3(s) + 3CO(g) -> 2Fe(l) + 3CO2(g)</span> 中，鐵的原子經濟是多少？</p><p><i>M</i>(Fe<sub>2</sub>O<sub>3</sub>) = 159.70 g mol<sup>−1</sup>，<i>M</i>(CO) = 28.01 g mol<sup>−1</sup>，<i>A</i><sub>r</sub>(Fe) = 55.85</p>",
      options: [
        // EN: 22.9 %
        "22.9 %",
        // EN: 29.8 %
        "29.8 %",
        // EN: 45.8 %
        "45.8 %",
        // EN: 69.9 %
        "69.9 %",
      ],
      hints: [
        // EN: Numerator: 2 × 55.85. Denominator: 159.70 + 3 × 28.01.
        "分子：2 × 55.85。分母：159.70 + 3 × 28.01。",
      ],
      // EN: <div class="worked__math">atom economy = (2 × 55.85) ÷ (159.70 + 3 × 28.01) × 100</div><div class="worked__math">= 111.70 ÷ 243.73 × 100 = <strong>45.8 %</strong></div>
      solution: "<div class=\"worked__math\">原子經濟 = (2 × 55.85) ÷ (159.70 + 3 × 28.01) × 100</div><div class=\"worked__math\">= 111.70 ÷ 243.73 × 100 = <strong>45.8 %</strong></div>",
      misconception: {
        // EN (option A): You used one Fe in the numerator. The equation makes 2 Fe.
        "0": "你在分子中只用了一個 Fe。方程式生成 2 個 Fe。",
        // EN (option B): You ignored the coefficients (one Fe, one CO). Both sides of the fraction must use the coefficients.
        "1": "你忽略了系數（一個 Fe、一個 CO）。分數的分子和分母都必須使用系數。",
        // EN (option D): You left CO out of the denominator. Atom economy uses the mass of <em>all</em> reactants.
        "3": "你在分母中漏了 CO。原子經濟使用<em>所有</em>反應物的質量。",
      },
    },

    // ── r2-1-q045 · short · exam · SL · Reactivity 2.1.5 · 2 marks
    "r2-1-q045": {
      // EN: <p>Distinguish between the <strong>percentage yield</strong> and the <strong>atom economy</strong> of a reaction.</p>
      stem: "<p>區分 (distinguish) 反應的<strong>百分產率</strong>和<strong>原子經濟</strong>。</p>",
      hints: [
        // EN: Which one needs an experiment, and which needs only the equation?
        "哪一個需要做實驗，哪一個只需要方程式？",
      ],
      // EN: <p>A reaction can have a high yield and a low atom economy (for example decomposing CaCO<sub>3</sub>: up to 100 % yield, 56.0 % atom economy), or the reverse.</p>
      solution: "<p>一個反應可以有高產率而低原子經濟（例如分解 CaCO<sub>3</sub>：產率最高 100 %，原子經濟 56.0 %），也可以相反。</p>",
      // EN: <p>Percentage yield compares the amount of product actually obtained with the theoretical maximum from the limiting reactant; it needs an experimental result. Atom economy compares the molar mass of the desired product with the total molar mass of all reactants in the balanced equation; it is calculated from the equation alone and shows how much of the reactant mass ends up as waste products, even at 100 % yield.</p>
      answer: "<p>百分產率比較實際得到的生成物的量和由限量反應物算出的理論最大量；它需要實驗結果。原子經濟比較所需生成物的摩爾質量和平衡方程式中所有反應物的總摩爾質量；它只由方程式計算得出，顯示即使產率是 100 %，反應物質量中有多少成為廢物。</p>",
      markscheme: [
        // EN: Percentage yield: experimental (actual) yield ÷ theoretical yield × 100; depends on how well the reaction and method work.
        "百分產率：實驗（實際）產量 ÷ 理論產量 × 100；取決於反應和方法進行得多好。",
        // EN: Atom economy: molar mass of desired product ÷ total molar mass of reactants × 100; from the balanced equation only, measures the proportion of reactant atoms not wasted as by-products.
        "原子經濟：所需生成物的摩爾質量 ÷ 反應物的總摩爾質量 × 100；只由平衡方程式得出，量度沒有成為副產物而被浪費的反應物原子的比例。",
      ],
    },

    // ── r2-1-q046 · multi · exam · SL · Reactivity 2.1.5 · 2 marks
    "r2-1-q046": {
      // EN: <p>Which statements about atom economy are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>關於原子經濟，哪些陳述是正確的？選出<strong>所有</strong>正確選項。</p>",
      options: [
        // EN: A higher atom economy means less of the reactant mass ends up as unwanted products.
        "原子經濟越高，反應物質量中成為不需要的生成物的就越少。",
        // EN: Atom economy can be calculated from the balanced equation without doing the experiment.
        "不用做實驗，也可以由平衡方程式計算原子經濟。",
        // EN: A reaction with a 100 % yield must have a 100 % atom economy.
        "產率為 100 % 的反應，原子經濟必定是 100 %。",
        // EN: Using a large excess of one reactant lowers the atom economy calculated from the equation.
        "大量使用其中一種反應物，會降低由方程式計算出的原子經濟。",
        // EN: Addition polymerization has an atom economy of 100 %.
        "加成聚合的原子經濟是 100 %。",
      ],
      hints: [
        // EN: Atom economy uses only molar masses and coefficients.
        "原子經濟只用到摩爾質量和系數。",
      ],
      // EN: <p>Atom economy depends only on the balanced equation. It is 100 % when there is a single product, as in addition polymerization. It is a different measure from percentage yield.</p>
      solution: "<p>原子經濟只取決於平衡方程式。只有一種生成物時，它是 100 %，例如加成聚合。它與百分產率是不同的量度。</p>",
      misconception: {
        // EN (option C): Yield and atom economy are independent. A 100 % yield of CaO from CaCO<sub>3</sub> still has an atom economy of 56.0 %.
        "2": "產率和原子經濟互不相關。由 CaCO<sub>3</sub> 得到 100 % 產率的 CaO，原子經濟仍然是 56.0 %。",
        // EN (option D): Atom economy is calculated from the stoichiometric equation, not from the amounts actually used. (An excess does waste material, but that is not what this measure records.)
        "3": "原子經濟由化學計量方程式計算，而不是由實際使用的量計算。（過量確實會浪費物料，但這個量度並不記錄這一點。）",
      },
    },

    // ── r2-1-q047 · numeric · challenge · SL · Reactivity 2.1.5 · 2 marks
    "r2-1-q047": {
      // EN: <p>Aspirin, <span class="chem">C9H8O4</span>, is made from salicylic acid and ethanoic anhydride:</p><p><span class="chem">C7H6O3 + C4H6O3 -> C9H8O4 + C2H4O2</span></p><p>Calculate the atom economy for aspirin.</p>
      stem: "<p>阿士匹靈 <span class=\"chem\">C9H8O4</span> 由水楊酸和乙酸酐製成：</p><p><span class=\"chem\">C7H6O3 + C4H6O3 -> C9H8O4 + C2H4O2</span></p><p>計算阿士匹靈的原子經濟。</p>",
      hints: [
        // EN: Work out all three molar masses you need from the data booklet <i>A</i><sub>r</sub> values.
        "用數據手冊的 <i>A</i><sub>r</sub> 值，算出你需要的三個摩爾質量。",
        // EN: <i>M</i>(C<sub>9</sub>H<sub>8</sub>O<sub>4</sub>) = 180.17; the reactants are 138.13 and 102.10 g mol<sup>−1</sup>.
        "<i>M</i>(C<sub>9</sub>H<sub>8</sub>O<sub>4</sub>) = 180.17；反應物是 138.13 和 102.10 g mol<sup>−1</sup>。",
      ],
      // EN: <div class="worked__math"><i>M</i>(C<sub>7</sub>H<sub>6</sub>O<sub>3</sub>) = 138.13; <i>M</i>(C<sub>4</sub>H<sub>6</sub>O<sub>3</sub>) = 102.10; <i>M</i>(C<sub>9</sub>H<sub>8</sub>O<sub>4</sub>) = 180.17 g mol<sup>−1</sup></div><div class="worked__math">atom economy = 180.17 ÷ (138.13 + 102.10) × 100 = 180.17 ÷ 240.23 × 100 = <strong>75.0 %</strong></div><p>Check: the by-product, ethanoic acid (60.06), makes up the other 25.0 %. If it can be sold, less is wasted, but the atom economy as defined does not change.</p>
      solution: "<div class=\"worked__math\"><i>M</i>(C<sub>7</sub>H<sub>6</sub>O<sub>3</sub>) = 138.13；<i>M</i>(C<sub>4</sub>H<sub>6</sub>O<sub>3</sub>) = 102.10；<i>M</i>(C<sub>9</sub>H<sub>8</sub>O<sub>4</sub>) = 180.17 g mol<sup>−1</sup></div><div class=\"worked__math\">原子經濟 = 180.17 ÷ (138.13 + 102.10) × 100 = 180.17 ÷ 240.23 × 100 = <strong>75.0 %</strong></div><p>檢查：副產物乙酸（60.06）佔其餘的 25.0 %。如果它可以出售，浪費會較少，但按定義計算的原子經濟並不改變。</p>",
    },

    // ── r2-1-q048 · short · challenge · SL · Reactivity 2.1.5 · 2 marks
    "r2-1-q048": {
      // EN: <p>Chloroethane can be made by two routes:</p><p>Route 1: <span class="chem">C2H6 + Cl2 -> C2H5Cl + HCl</span> (yield about 90 %)</p><p>Route 2: <span class="chem">C2H4 + HCl -> C2H5Cl</span> (yield about 85 %)</p><p>Route 1 has the higher yield. Suggest, with a calculation, why route 2 may still be the greener choice.</p>
      stem: "<p>氯乙烷可以用兩條路線製造：</p><p>路線 1：<span class=\"chem\">C2H6 + Cl2 -> C2H5Cl + HCl</span>（產率約 90 %）</p><p>路線 2：<span class=\"chem\">C2H4 + HCl -> C2H5Cl</span>（產率約 85 %）</p><p>路線 1 的產率較高。通過計算，提出 (suggest) 為甚麼路線 2 仍然可能是較環保的選擇。</p>",
      hints: [
        // EN: Calculate the atom economy of each route.
        "計算每條路線的原子經濟。",
        // EN: Yield tells you how much product you get; atom economy tells you how much waste the reaction makes.
        "產率告訴你得到多少產物；原子經濟告訴你反應產生多少廢物。",
      ],
      // EN: <p><i>M</i>(C<sub>2</sub>H<sub>5</sub>Cl) = 64.52, <i>M</i>(C<sub>2</sub>H<sub>6</sub>) = 30.08, <i>M</i>(Cl<sub>2</sub>) = 70.90 g mol<sup>−1</sup>. Green chemistry weighs both measures, as well as energy, hazards and rate.</p>
      solution: "<p><i>M</i>(C<sub>2</sub>H<sub>5</sub>Cl) = 64.52，<i>M</i>(C<sub>2</sub>H<sub>6</sub>) = 30.08，<i>M</i>(Cl<sub>2</sub>) = 70.90 g mol<sup>−1</sup>。綠色化學兩種量度都要衡量，還要考慮能源、危害和速率。</p>",
      // EN: <p>Atom economy of route 1 = 64.52 ÷ (30.08 + 70.90) × 100 = 63.9 %; route 2 is an addition reaction, so its atom economy is 100 %. In route 1 over a third of the reactant mass becomes HCl, a by-product that must be separated and disposed of, so route 2 wastes less material even though its yield is slightly lower.</p>
      answer: "<p>路線 1 的原子經濟 = 64.52 ÷ (30.08 + 70.90) × 100 = 63.9 %；路線 2 是加成反應，所以它的原子經濟是 100 %。在路線 1 中，超過三分之一的反應物質量成為 HCl，這是必須分離和棄置的副產物，所以路線 2 雖然產率稍低，浪費的物料卻較少。</p>",
      markscheme: [
        // EN: Atom economy of route 1 calculated: 63.9 % (accept 64 %); route 2 is 100 % (addition, single product).
        "算出路線 1 的原子經濟：63.9 %（接受 64 %）；路線 2 是 100 %（加成反應，只有一種生成物）。",
        // EN: Route 2 produces no by-product / less waste per kilogram of product, which outweighs the small difference in yield (accept: route 1 also needs the HCl by-product to be separated).
        "路線 2 沒有副產物 / 每千克產物產生的廢物較少，這比產率的微小差異更重要（接受：路線 1 還需要分離 HCl 副產物）。",
      ],
    },

    // ── r2-1-q049 · numeric · challenge · SL · Reactivity 2.1.5 · 3 marks
    "r2-1-q049": {
      // EN: <p>Titanium can be extracted from titanium(IV) chloride by either of two reactions:</p><p><span class="chem">TiCl4 + 2Mg -> Ti + 2MgCl2</span></p><p><span class="chem">TiCl4 + 4Na -> Ti + 4NaCl</span></p><p>Calculate the atom economy of the route with the <strong>higher</strong> atom economy.</p>
      stem: "<p>鈦可以用以下兩個反應之一，由氯化鈦(IV) 提取：</p><p><span class=\"chem\">TiCl4 + 2Mg -> Ti + 2MgCl2</span></p><p><span class=\"chem\">TiCl4 + 4Na -> Ti + 4NaCl</span></p><p>計算原子經濟<strong>較高</strong>的那條路線的原子經濟。</p>",
      hints: [
        // EN: <i>M</i>(TiCl<sub>4</sub>) = 189.67 g mol<sup>−1</sup>; <i>A</i><sub>r</sub>: Ti 47.87, Mg 24.31, Na 22.99.
        "<i>M</i>(TiCl<sub>4</sub>) = 189.67 g mol<sup>−1</sup>；<i>A</i><sub>r</sub>：Ti 47.87，Mg 24.31，Na 22.99。",
        // EN: Denominators: 189.67 + 2(24.31) and 189.67 + 4(22.99).
        "分母：189.67 + 2(24.31) 和 189.67 + 4(22.99)。",
      ],
      // EN: <div class="worked__math">Mg route: 47.87 ÷ (189.67 + 48.62) × 100 = 47.87 ÷ 238.29 × 100 = 20.1 %</div><div class="worked__math">Na route: 47.87 ÷ (189.67 + 91.96) × 100 = 47.87 ÷ 281.63 × 100 = 17.0 %</div><p>The magnesium route is higher: <strong>20.1 %</strong>. Sodium atoms are lighter, but four are needed instead of two.</p>
      solution: "<div class=\"worked__math\">鎂路線：47.87 ÷ (189.67 + 48.62) × 100 = 47.87 ÷ 238.29 × 100 = 20.1 %</div><div class=\"worked__math\">鈉路線：47.87 ÷ (189.67 + 91.96) × 100 = 47.87 ÷ 281.63 × 100 = 17.0 %</div><p>鎂路線較高：<strong>20.1 %</strong>。鈉原子較輕，但需要四個而不是兩個。</p>",
    },

  }
});
