/* r2-1 — ja question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'r2-1', {
  questions: {

    // ── r2-1-q001 · mcq · foundation · SL · Reactivity 2.1.1 · 1 mark
    "r2-1-q001": {
      // EN: <p>Ethane burns completely in oxygen:</p><p><span class="chem">__C2H6(g) + __O2(g) -> __CO2(g) + __H2O(l)</span></p><p>What is the coefficient of <span class="chem">O2</span> when the equation is balanced using the lowest whole numbers?</p>
      stem: "<p>エタンが酸素中で完全燃焼します。</p><p><span class=\"chem\">__C2H6(g) + __O2(g) -> __CO2(g) + __H2O(l)</span></p><p>最も小さい整数で化学反応式を釣り合わせたとき、<span class=\"chem\">O2</span> の係数はいくつですか。</p>",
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
        "C を合わせ、次に H を合わせ、酸素は最後にします。",
        // EN: One <span class="chem">C2H6</span> gives 2 <span class="chem">CO2</span> and 3 <span class="chem">H2O</span>: 7 O atoms. That is 3.5 <span class="chem">O2</span>. Now clear the fraction.
        "<span class=\"chem\">C2H6</span> 1 個から <span class=\"chem\">CO2</span> 2 個と <span class=\"chem\">H2O</span> 3 個ができるので、O 原子は 7 個です。つまり <span class=\"chem\">O2</span> は 3.5 個です。次に分数をなくします。",
      ],
      // EN: <div class="worked__math"><span class="chem">C2H6 + 3.5O2 -> 2CO2 + 3H2O</span></div><div class="worked__math">× 2: <span class="chem">2C2H6(g) + 7O2(g) -> 4CO2(g) + 6H2O(l)</span></div><p>Check: C 4 = 4, H 12 = 12, O 14 = 8 + 6. The coefficient of oxygen is <strong>7</strong>.</p>
      solution: "<div class=\"worked__math\"><span class=\"chem\">C2H6 + 3.5O2 -> 2CO2 + 3H2O</span></div><div class=\"worked__math\">× 2：<span class=\"chem\">2C2H6(g) + 7O2(g) -> 4CO2(g) + 6H2O(l)</span></div><p>確認：C 4 = 4、H 12 = 12、O 14 = 8 + 6。酸素の係数は <strong>7</strong> です。</p>",
      misconception: {
        // EN (option A): With one <span class="chem">C2H6</span> you need 3.5 <span class="chem">O2</span>, but a fraction is not a whole number. Multiply every coefficient by 2.
        "0": "<span class=\"chem\">C2H6</span> 1 個には <span class=\"chem\">O2</span> が 3.5 個必要ですが、分数は整数ではありません。すべての係数を 2 倍します。",
        // EN (option B): Four <span class="chem">O2</span> supply the 8 O atoms in 4 <span class="chem">CO2</span> only. The 6 <span class="chem">H2O</span> molecules also contain oxygen atoms.
        "1": "<span class=\"chem\">O2</span> 4 個では、<span class=\"chem\">CO2</span> 4 個の O 原子 8 個しかまかなえません。<span class=\"chem\">H2O</span> 6 個の分子にも酸素原子が含まれています。",
        // EN (option D): This balances the atoms, but it is double the lowest whole-number ratio (4C2H6 + 14O2 …). Divide every coefficient by 2.
        "3": "これは原子の数は釣り合いますが、最も小さい整数比 (4C2H6 + 14O2 …) の 2 倍です。すべての係数を 2 で割ります。",
      },
    },

    // ── r2-1-q002 · mcq · foundation · SL · Reactivity 2.1.1 · 1 mark
    "r2-1-q002": {
      // EN: <p>A student is asked to balance <span class="chem">H2(g) + O2(g) -> H2O(l)</span> and writes <span class="chem">H2(g) + O2(g) -> H2O2(l)</span>. Why is this wrong?</p>
      stem: "<p>ある生徒が <span class=\"chem\">H2(g) + O2(g) -> H2O(l)</span> を釣り合わせるように言われ、<span class=\"chem\">H2(g) + O2(g) -> H2O2(l)</span> と書きました。これが間違いなのはなぜですか。</p>",
      options: [
        // EN: The atoms are still not balanced.
        "それでも原子の数が釣り合っていないから。",
        // EN: Oxygen should be written as O, not <span class="chem">O2</span>.
        "酸素は <span class=\"chem\">O2</span> ではなく O と書くべきだから。",
        // EN: The state symbol of the product should be (g).
        "生成物の状態記号は (g) にすべきだから。",
        // EN: Changing a subscript changes the substance: <span class="chem">H2O2</span> is hydrogen peroxide, not water.
        "添え字を変えると物質が変わってしまうから。<span class=\"chem\">H2O2</span> は過酸化水素であり、水ではない。",
      ],
      hints: [
        // EN: Only coefficients may be changed when balancing.
        "釣り合わせるときに変えてよいのは係数だけです。",
        // EN: What substance has the formula <span class="chem">H2O2</span>?
        "化学式が <span class=\"chem\">H2O2</span> の物質は何でしょうか。",
      ],
      // EN: <p>Subscripts are fixed by the identity of each substance. To balance, change coefficients: <span class="chem">2H2(g) + O2(g) -> 2H2O(l)</span>.</p>
      solution: "<p>添え字は、各物質が何であるかによって決まっています。釣り合わせるには係数を変えます。<span class=\"chem\">2H2(g) + O2(g) -> 2H2O(l)</span>。</p>",
      misconception: {
        // EN (option A): Count again: 2 H and 2 O on each side. The atoms do balance, which is why the trick is tempting. The problem is the product.
        "0": "もう一度数えましょう。両辺とも H 2 個と O 2 個です。原子の数は釣り合っています。だからこのごまかしはつい使いたくなります。問題は生成物のほうです。",
        // EN (option B): Oxygen gas is made of <span class="chem">O2</span> molecules. The formula of a reactant must not be changed.
        "1": "酸素の気体は <span class=\"chem\">O2</span> 分子でできています。反応物の化学式を変えてはいけません。",
        // EN (option C): The state symbol is not the issue. Water at room temperature is a liquid.
        "2": "状態記号は問題ではありません。室温の水は液体です。",
      },
    },

    // ── r2-1-q003 · numeric · foundation · SL · Reactivity 2.1.1 · 1 mark
    "r2-1-q003": {
      // EN: <p>Aluminium burns in oxygen to form aluminium oxide:</p><p><span class="chem">__Al(s) + __O2(g) -> __Al2O3(s)</span></p><p>Balance the equation using the lowest whole numbers. What is the <strong>sum</strong> of the coefficients?</p>
      stem: "<p>アルミニウムが酸素中で燃えて、酸化アルミニウムができます。</p><p><span class=\"chem\">__Al(s) + __O2(g) -> __Al2O3(s)</span></p><p>最も小さい整数で化学反応式を釣り合わせなさい。係数の<strong>和</strong>はいくつですか。</p>",
      hints: [
        // EN: O<sub>2</sub> has 2 O atoms and Al<sub>2</sub>O<sub>3</sub> has 3. The lowest common multiple of 2 and 3 is 6.
        "O<sub>2</sub> には O 原子が 2 個、Al<sub>2</sub>O<sub>3</sub> には 3 個あります。2 と 3 の最小公倍数は 6 です。",
        // EN: You need 3 <span class="chem">O2</span> and 2 <span class="chem">Al2O3</span>. Now balance Al.
        "<span class=\"chem\">O2</span> が 3 個、<span class=\"chem\">Al2O3</span> が 2 個必要です。次に Al を合わせます。",
      ],
      // EN: <div class="worked__math"><span class="chem">4Al(s) + 3O2(g) -> 2Al2O3(s)</span></div><p>Check: Al 4 = 4, O 6 = 6. Sum = 4 + 3 + 2 = <strong>9</strong>.</p>
      solution: "<div class=\"worked__math\"><span class=\"chem\">4Al(s) + 3O2(g) -> 2Al2O3(s)</span></div><p>確認：Al 4 = 4、O 6 = 6。和 = 4 + 3 + 2 = <strong>9</strong>。</p>",
    },

    // ── r2-1-q004 · order · foundation · SL · Reactivity 2.1.1 · 1 mark
    "r2-1-q004": {
      // EN: <p>Put these steps in order to deduce the balanced equation for the complete combustion of a hydrocarbon.</p>
      stem: "<p>炭化水素の完全燃焼について、釣り合った化学反応式を導く (deduce) 手順を、正しい順に並べなさい。</p>",
      options: [
        // EN: Write the correct formulas of the hydrocarbon, oxygen, carbon dioxide and water.
        "炭化水素、酸素、二酸化炭素、水の正しい化学式を書く。",
        // EN: Balance the carbon atoms with a coefficient in front of <span class="chem">CO2</span>.
        "<span class=\"chem\">CO2</span> の前に係数を付けて、炭素原子の数を合わせる。",
        // EN: Balance the hydrogen atoms with a coefficient in front of <span class="chem">H2O</span>.
        "<span class=\"chem\">H2O</span> の前に係数を付けて、水素原子の数を合わせる。",
        // EN: Balance the oxygen atoms with a coefficient in front of <span class="chem">O2</span>, using a fraction if necessary.
        "<span class=\"chem\">O2</span> の前に係数を付けて、酸素原子の数を合わせる。必要なら分数を使う。",
        // EN: Multiply every coefficient by 2 if there is a fraction, then recount every element and add state symbols.
        "分数があるときはすべての係数を 2 倍し、すべての元素を数え直して、状態記号を付ける。",
      ],
      hints: [
        // EN: Formulas first, then elements that are in only one substance on each side.
        "まず化学式、次に両辺とも 1 つの物質にだけ含まれる元素です。",
        // EN: Oxygen is on its own on the left, so it can be adjusted last without upsetting the others.
        "酸素は左辺で単体として現れるので、最後に調整すれば、ほかの元素を乱しません。",
      ],
      // EN: <p>Formulas, carbon, hydrogen, oxygen, then clear fractions and check. Balancing the element that appears on its own last means one coefficient fixes it.</p>
      solution: "<p>化学式、炭素、水素、酸素、そして分数をなくして確かめる、の順です。単体で現れる元素を最後に合わせれば、係数 1 つで決まります。</p>",
    },

    // ── r2-1-q005 · multi · exam · SL · Reactivity 2.1.1 · 2 marks
    "r2-1-q005": {
      // EN: <p>Which equations are balanced? Select <strong>all</strong> that apply.</p>
      stem: "<p>釣り合っている化学反応式はどれですか。当てはまるものを<strong>すべて</strong>選びなさい。</p>",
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
        "各元素を両辺で数えます。括弧のあとの添え字は、括弧の中のすべてにかかります。",
      ],
      // EN: <p>Balanced: <span class="chem">Fe2O3 + 3CO -> 2Fe + 3CO2</span> (Fe 2, C 3, O 6), <span class="chem">2KClO3 -> 2KCl + 3O2</span> (K 2, Cl 2, O 6) and <span class="chem">4NH3 + 5O2 -> 4NO + 6H2O</span> (N 4, H 12, O 10).</p><p>Not balanced: the calcium carbonate equation needs 2HCl, and the magnesium equation needs 2HNO3.</p>
      solution: "<p>釣り合っているのは、<span class=\"chem\">Fe2O3 + 3CO -> 2Fe + 3CO2</span> (Fe 2、C 3、O 6)、<span class=\"chem\">2KClO3 -> 2KCl + 3O2</span> (K 2、Cl 2、O 6)、<span class=\"chem\">4NH3 + 5O2 -> 4NO + 6H2O</span> (N 4、H 12、O 10) です。</p><p>釣り合っていないもの：炭酸カルシウムの反応式には 2HCl が必要で、マグネシウムの反応式には 2HNO3 が必要です。</p>",
      misconception: {
        // EN (option C): Count Cl and H: 1 Cl and 1 H on the left, 2 Cl and 2 H on the right. It needs 2HCl.
        "2": "Cl と H を数えましょう。左辺は Cl 1 個と H 1 個、右辺は Cl 2 個と H 2 個です。2HCl が必要です。",
        // EN (option E): There are 2 nitrate groups in <span class="chem">Mg(NO3)2</span> and 2 H in <span class="chem">H2</span>. It needs 2HNO3.
        "4": "<span class=\"chem\">Mg(NO3)2</span> には硝酸基が 2 個あり、<span class=\"chem\">H2</span> には H が 2 個あります。2HNO3 が必要です。",
      },
    },

    // ── r2-1-q006 · short · exam · SL · Reactivity 2.1.1 · 2 marks
    "r2-1-q006": {
      // EN: <p>Solid sodium hydrogencarbonate, <span class="chem">NaHCO3</span>, reacts with dilute sulfuric acid to form sodium sulfate solution, water and carbon dioxide.</p><p>Deduce the balanced equation for this reaction, including state symbols.</p>
      stem: "<p>固体の炭酸水素ナトリウム <span class=\"chem\">NaHCO3</span> が希硫酸と反応して、硫酸ナトリウム水溶液、水、二酸化炭素ができます。</p><p>この反応の、状態記号を含む釣り合った化学反応式を導きなさい (deduce)。</p>",
      hints: [
        // EN: <span class="chem">Na2SO4</span> contains 2 Na, so you need 2 <span class="chem">NaHCO3</span>.
        "<span class=\"chem\">Na2SO4</span> には Na が 2 個あるので、<span class=\"chem\">NaHCO3</span> が 2 個必要です。",
        // EN: Then count C, H and O. Each NaHCO<sub>3</sub> gives one CO<sub>2</sub>.
        "次に C、H、O を数えます。NaHCO<sub>3</sub> 1 個から CO<sub>2</sub> が 1 個できます。",
      ],
      // EN: <p>Balance Na first (2 <span class="chem">NaHCO3</span>), then C (2 <span class="chem">CO2</span>), then H: 2 + 2 = 4 H on the left, so 2 <span class="chem">H2O</span>. O: 6 + 4 = 10 on the left; 4 + 2 + 4 = 10 on the right.</p><div class="worked__math"><span class="chem">2NaHCO3(s) + H2SO4(aq) -> Na2SO4(aq) + 2H2O(l) + 2CO2(g)</span></div>
      solution: "<p>まず Na を合わせ (<span class=\"chem\">NaHCO3</span> 2 個)、次に C (<span class=\"chem\">CO2</span> 2 個)、次に H です。左辺は 2 + 2 = 4 個の H なので、<span class=\"chem\">H2O</span> は 2 個です。O は、左辺が 6 + 4 = 10 個、右辺が 4 + 2 + 4 = 10 個です。</p><div class=\"worked__math\"><span class=\"chem\">2NaHCO3(s) + H2SO4(aq) -> Na2SO4(aq) + 2H2O(l) + 2CO2(g)</span></div>",
      // EN: <p><span class="chem">2NaHCO3(s) + H2SO4(aq) -> Na2SO4(aq) + 2H2O(l) + 2CO2(g)</span></p>
      answer: "<p><span class=\"chem\">2NaHCO3(s) + H2SO4(aq) -> Na2SO4(aq) + 2H2O(l) + 2CO2(g)</span></p>",
      markscheme: [
        // EN: Correct formulas of all reactants and products, correctly balanced.
        "すべての反応物と生成物の化学式が正しく、正しく釣り合っている。",
        // EN: Correct state symbols: (s), (aq), (aq), (l), (g).
        "状態記号が正しい：(s)、(aq)、(aq)、(l)、(g)。",
      ],
    },

    // ── r2-1-q007 · mcq · exam · SL · Reactivity 2.1.1 · 1 mark
    "r2-1-q007": {
      // EN: <p>Which equation correctly represents the reaction of magnesium with dilute hydrochloric acid?</p>
      stem: "<p>マグネシウムと希塩酸の反応を正しく表している化学反応式はどれですか。</p>",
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
        "マグネシウムイオンは Mg<sup>2+</sup>、塩化物イオンは Cl<sup>−</sup> です。",
        // EN: Hydrogen gas is diatomic.
        "水素の気体は二原子分子です。",
      ],
      // EN: <p>Magnesium chloride is <span class="chem">MgCl2</span> and hydrogen gas is <span class="chem">H2</span>. Two HCl provide the 2 Cl and 2 H: <span class="chem">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span>.</p>
      solution: "<p>塩化マグネシウムは <span class=\"chem\">MgCl2</span>、水素の気体は <span class=\"chem\">H2</span> です。HCl 2 個が Cl 2 個と H 2 個を与えます。<span class=\"chem\">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span>。</p>",
      misconception: {
        // EN (option A): Magnesium forms Mg<sup>2+</sup>, so its chloride is <span class="chem">MgCl2</span>. Hydrogen gas is made of <span class="chem">H2</span> molecules, not single atoms.
        "0": "マグネシウムは Mg<sup>2+</sup> になるので、その塩化物は <span class=\"chem\">MgCl2</span> です。水素の気体は、原子 1 個ではなく <span class=\"chem\">H2</span> 分子でできています。",
        // EN (option B): The atoms balance, but hydrogen gas is diatomic: write <span class="chem">H2(g)</span>, not 2H(g).
        "1": "原子の数は釣り合いますが、水素の気体は二原子分子です。2H(g) ではなく <span class=\"chem\">H2(g)</span> と書きます。",
        // EN (option C): The formulas are right, but there is 1 Cl on the left and 2 on the right. It needs 2HCl.
        "2": "化学式は正しいですが、Cl は左辺が 1 個、右辺が 2 個です。2HCl が必要です。",
      },
    },

    // ── r2-1-q008 · numeric · challenge · SL · Reactivity 2.1.1 · 2 marks
    "r2-1-q008": {
      // EN: <p>Pentan-1-ol, <span class="chem">C5H11OH</span>, burns completely in oxygen to form carbon dioxide and water.</p><p>Balance the equation using the lowest whole numbers. What is the coefficient of <span class="chem">O2</span>?</p>
      stem: "<p>ペンタン-1-オール <span class=\"chem\">C5H11OH</span> が酸素中で完全燃焼して、二酸化炭素と水ができます。</p><p>最も小さい整数で化学反応式を釣り合わせなさい。<span class=\"chem\">O2</span> の係数はいくつですか。</p>",
      hints: [
        // EN: Count all the H atoms: 11 + 1 = 12, so 6 <span class="chem">H2O</span> per molecule of alcohol.
        "H 原子をすべて数えます。11 + 1 = 12 なので、アルコール分子 1 個あたり <span class=\"chem\">H2O</span> は 6 個です。",
        // EN: The alcohol already contains one O atom. O needed from O<sub>2</sub> per alcohol molecule = 10 + 6 − 1 = 15 atoms.
        "アルコールにはすでに O 原子が 1 個あります。アルコール分子 1 個あたりに O<sub>2</sub> から必要な O = 10 + 6 − 1 = 15 個です。",
      ],
      // EN: <div class="worked__math"><span class="chem">C5H11OH + 7.5O2 -> 5CO2 + 6H2O</span></div><div class="worked__math"><span class="chem">2C5H11OH(l) + 15O2(g) -> 10CO2(g) + 12H2O(l)</span></div><p>Check O: 2 + 30 = 32 on the left; 20 + 12 = 32 on the right. The coefficient is <strong>15</strong>. The common slip is to forget the O atom already in the alcohol, which gives 8 (one molecule) or 16.</p>
      solution: "<div class=\"worked__math\"><span class=\"chem\">C5H11OH + 7.5O2 -> 5CO2 + 6H2O</span></div><div class=\"worked__math\"><span class=\"chem\">2C5H11OH(l) + 15O2(g) -> 10CO2(g) + 12H2O(l)</span></div><p>O を確認：左辺は 2 + 30 = 32、右辺は 20 + 12 = 32。係数は <strong>15</strong> です。よくある間違いは、アルコールにすでにある O 原子を忘れることで、すると 8 (分子 1 個の場合) または 16 になります。</p>",
    },

    // ── r2-1-q009 · numeric · foundation · SL · Reactivity 2.1.2 · 2 marks
    "r2-1-q009": {
      // EN: <p>Magnesium burns in oxygen: <span class="chem">2Mg(s) + O2(g) -> 2MgO(s)</span>.</p><p>Calculate the mass, in g, of magnesium oxide formed from 6.00 g of magnesium.</p>
      stem: "<p>マグネシウムが酸素中で燃えます。<span class=\"chem\">2Mg(s) + O2(g) -> 2MgO(s)</span>。</p><p>マグネシウム 6.00 g からできる酸化マグネシウムの質量を g で計算しなさい (calculate)。</p>",
      hints: [
        // EN: Find <i>n</i>(Mg) with <i>M</i> = 24.31 g mol<sup>−1</sup>.
        "<i>M</i> = 24.31 g mol<sup>−1</sup> で <i>n</i>(Mg) を求めます。",
        // EN: Mg : MgO = 2 : 2 = 1 : 1. <i>M</i>(MgO) = 40.31 g mol<sup>−1</sup>.
        "Mg : MgO = 2 : 2 = 1 : 1。<i>M</i>(MgO) = 40.31 g mol<sup>−1</sup>。",
      ],
      // EN: <div class="worked__math"><i>n</i>(Mg) = 6.00 ÷ 24.31 = 0.24681 mol</div><div class="worked__math"><i>n</i>(MgO) = 0.24681 × <span class="frac"><span>2</span><span>2</span></span> = 0.24681 mol</div><div class="worked__math"><i>m</i>(MgO) = 0.24681 × 40.31 = 9.949 g = <strong>9.95 g</strong></div>
      solution: "<div class=\"worked__math\"><i>n</i>(Mg) = 6.00 ÷ 24.31 = 0.24681 mol</div><div class=\"worked__math\"><i>n</i>(MgO) = 0.24681 × <span class=\"frac\"><span>2</span><span>2</span></span> = 0.24681 mol</div><div class=\"worked__math\"><i>m</i>(MgO) = 0.24681 × 40.31 = 9.949 g = <strong>9.95 g</strong></div>",
    },

    // ── r2-1-q010 · mcq · foundation · SL · Reactivity 2.1.2 · 1 mark
    "r2-1-q010": {
      // EN: <p><span class="chem">2Al(s) + 3Cl2(g) -> 2AlCl3(s)</span></p><p>What amount of chlorine, in mol, reacts exactly with 0.40 mol of aluminium?</p>
      stem: "<p><span class=\"chem\">2Al(s) + 3Cl2(g) -> 2AlCl3(s)</span></p><p>アルミニウム 0.40 mol とちょうど反応する塩素の物質量は何 mol ですか。</p>",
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
        "<i>n</i>(求める物質) = <i>n</i>(与えられた物質) × 求める物質の係数 ÷ 与えられた物質の係数。",
      ],
      // EN: <div class="worked__math"><i>n</i>(Cl<sub>2</sub>) = 0.40 mol × <span class="frac"><span>3</span><span>2</span></span> = <strong>0.60 mol</strong></div>
      solution: "<div class=\"worked__math\"><i>n</i>(Cl<sub>2</sub>) = 0.40 mol × <span class=\"frac\"><span>3</span><span>2</span></span> = <strong>0.60 mol</strong></div>",
      misconception: {
        // EN (option A): The ratio is upside down: 0.40 × 2/3. Put the coefficient of the substance you want on top: 0.40 × 3/2.
        "0": "比が逆になっています。0.40 × 2/3 ではありません。求める物質の係数を上に置きます。0.40 × 3/2 です。",
        // EN (option B): You assumed a 1 : 1 ratio. The coefficients say 2 Al react with 3 Cl<sub>2</sub>.
        "1": "1 : 1 の比だと思い込んでいます。係数は、2 Al が 3 Cl<sub>2</sub> と反応することを表しています。",
        // EN (option D): You multiplied by 3 but did not divide by the 2 in front of Al.
        "3": "3 を掛けましたが、Al の前の 2 で割っていません。",
      },
    },

    // ── r2-1-q011 · numeric · exam · SL · Reactivity 2.1.2 · 2 marks
    "r2-1-q011": {
      // EN: <p>Calcium oxide is made by heating calcium carbonate: <span class="chem">CaCO3(s) -> CaO(s) + CO2(g)</span>.</p><p>Calculate the mass of calcium carbonate that must be decomposed completely to make 2.50 g of calcium oxide.</p>
      stem: "<p>酸化カルシウムは、炭酸カルシウムを加熱してつくります。<span class=\"chem\">CaCO3(s) -> CaO(s) + CO2(g)</span>。</p><p>酸化カルシウム 2.50 g をつくるために、完全に分解しなければならない炭酸カルシウムの質量を計算しなさい (calculate)。</p>",
      hints: [
        // EN: Start from the substance you know: <i>n</i>(CaO) = 2.50 ÷ 56.08.
        "わかっている物質から始めます。<i>n</i>(CaO) = 2.50 ÷ 56.08。",
        // EN: The ratio is 1 : 1. Multiply by <i>M</i>(CaCO<sub>3</sub>) = 100.09 g mol<sup>−1</sup>.
        "比は 1 : 1 です。<i>M</i>(CaCO<sub>3</sub>) = 100.09 g mol<sup>−1</sup> を掛けます。",
      ],
      // EN: <div class="worked__math"><i>n</i>(CaO) = 2.50 ÷ 56.08 = 0.044579 mol = <i>n</i>(CaCO<sub>3</sub>)</div><div class="worked__math"><i>m</i>(CaCO<sub>3</sub>) = 0.044579 × 100.09 = 4.462 g = <strong>4.46 g</strong></div>
      solution: "<div class=\"worked__math\"><i>n</i>(CaO) = 2.50 ÷ 56.08 = 0.044579 mol = <i>n</i>(CaCO<sub>3</sub>)</div><div class=\"worked__math\"><i>m</i>(CaCO<sub>3</sub>) = 0.044579 × 100.09 = 4.462 g = <strong>4.46 g</strong></div>",
    },

    // ── r2-1-q012 · numeric · exam · SL · Reactivity 2.1.2 · 3 marks
    "r2-1-q012": {
      // EN: <p>Iron is extracted from iron(III) oxide: <span class="chem">Fe2O3(s) + 3CO(g) -> 2Fe(l) + 3CO2(g)</span>.</p><p>Calculate the maximum mass of iron, in g, that can be made from 25.0 g of iron(III) oxide.</p>
      stem: "<p>鉄は酸化鉄(III)から取り出します。<span class=\"chem\">Fe2O3(s) + 3CO(g) -> 2Fe(l) + 3CO2(g)</span>。</p><p>酸化鉄(III) 25.0 g からつくれる鉄の最大の質量を g で計算しなさい (calculate)。</p>",
      hints: [
        // EN: <i>M</i>(Fe<sub>2</sub>O<sub>3</sub>) = 2(55.85) + 3(16.00) = 159.70 g mol<sup>−1</sup>.
        "<i>M</i>(Fe<sub>2</sub>O<sub>3</sub>) = 2(55.85) + 3(16.00) = 159.70 g mol<sup>−1</sup>。",
        // EN: Each Fe<sub>2</sub>O<sub>3</sub> gives 2 Fe.
        "Fe<sub>2</sub>O<sub>3</sub> 1 個から Fe が 2 個できます。",
      ],
      // EN: <div class="worked__math"><i>n</i>(Fe<sub>2</sub>O<sub>3</sub>) = 25.0 ÷ 159.70 = 0.15654 mol</div><div class="worked__math"><i>n</i>(Fe) = 2 × 0.15654 = 0.31309 mol</div><div class="worked__math"><i>m</i>(Fe) = 0.31309 × 55.85 = 17.486 g = <strong>17.5 g</strong></div><p>M1 amount of Fe<sub>2</sub>O<sub>3</sub>, M2 ratio applied, M3 mass. Forgetting the 2 gives 8.74 g.</p>
      solution: "<div class=\"worked__math\"><i>n</i>(Fe<sub>2</sub>O<sub>3</sub>) = 25.0 ÷ 159.70 = 0.15654 mol</div><div class=\"worked__math\"><i>n</i>(Fe) = 2 × 0.15654 = 0.31309 mol</div><div class=\"worked__math\"><i>m</i>(Fe) = 0.31309 × 55.85 = 17.486 g = <strong>17.5 g</strong></div><p>M1 Fe<sub>2</sub>O<sub>3</sub> の物質量、M2 物質量の比の適用、M3 質量。2 を忘れると 8.74 g になります。</p>",
    },

    // ── r2-1-q013 · numeric · foundation · SL · Reactivity 2.1.2 · 2 marks
    "r2-1-q013": {
      // EN: <p>5.00 g of calcium carbonate reacts with excess hydrochloric acid:</p><p><span class="chem">CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)</span></p><p>Calculate the volume of carbon dioxide formed, in dm<sup>3</sup> at STP.</p>
      stem: "<p>炭酸カルシウム 5.00 g が過剰な塩酸と反応します。</p><p><span class=\"chem\">CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)</span></p><p>できる二酸化炭素の STP での体積を dm<sup>3</sup> で計算しなさい (calculate)。</p>",
      hints: [
        // EN: <i>n</i>(CaCO<sub>3</sub>) = 5.00 ÷ 100.09. The ratio CaCO<sub>3</sub> : CO<sub>2</sub> is 1 : 1.
        "<i>n</i>(CaCO<sub>3</sub>) = 5.00 ÷ 100.09。CaCO<sub>3</sub> : CO<sub>2</sub> の比は 1 : 1 です。",
        // EN: At STP, <i>V</i> = <i>n</i> × 22.7 dm<sup>3</sup> mol<sup>−1</sup>.
        "STP では <i>V</i> = <i>n</i> × 22.7 dm<sup>3</sup> mol<sup>−1</sup> です。",
      ],
      // EN: <div class="worked__math"><i>n</i>(CO<sub>2</sub>) = <i>n</i>(CaCO<sub>3</sub>) = 5.00 ÷ 100.09 = 0.049955 mol</div><div class="worked__math"><i>V</i> = 0.049955 × 22.7 = 1.134 dm<sup>3</sup> = <strong>1.13 dm<sup>3</sup></strong></div>
      solution: "<div class=\"worked__math\"><i>n</i>(CO<sub>2</sub>) = <i>n</i>(CaCO<sub>3</sub>) = 5.00 ÷ 100.09 = 0.049955 mol</div><div class=\"worked__math\"><i>V</i> = 0.049955 × 22.7 = 1.134 dm<sup>3</sup> = <strong>1.13 dm<sup>3</sup></strong></div>",
    },

    // ── r2-1-q014 · mcq · exam · SL · Reactivity 2.1.2 · 1 mark
    "r2-1-q014": {
      // EN: <p><span class="chem">C3H8(g) + 5O2(g) -> 3CO2(g) + 4H2O(l)</span></p><p>What volume of oxygen, at STP, is needed to burn 0.100 mol of propane completely?</p>
      stem: "<p><span class=\"chem\">C3H8(g) + 5O2(g) -> 3CO2(g) + 4H2O(l)</span></p><p>プロパン 0.100 mol を完全燃焼させるのに必要な酸素の、STP での体積はどれですか。</p>",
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
        "データブックレットのモル体積を掛けます。",
      ],
      // EN: <div class="worked__math"><i>n</i>(O<sub>2</sub>) = 0.100 × 5 = 0.500 mol</div><div class="worked__math"><i>V</i> = 0.500 × 22.7 = 11.35 dm<sup>3</sup> ≈ <strong>11.4 dm<sup>3</sup></strong></div>
      solution: "<div class=\"worked__math\"><i>n</i>(O<sub>2</sub>) = 0.100 × 5 = 0.500 mol</div><div class=\"worked__math\"><i>V</i> = 0.500 × 22.7 = 11.35 dm<sup>3</sup> ≈ <strong>11.4 dm<sup>3</sup></strong></div>",
      misconception: {
        // EN (option A): You divided by 5 instead of multiplying: 0.100 ÷ 5 = 0.0200 mol. Each propane needs 5 oxygen molecules, so you need more oxygen, not less.
        "0": "掛けるべきところを 5 で割っています。0.100 ÷ 5 = 0.0200 mol です。プロパン 1 個に酸素分子が 5 個必要なので、酸素は少なくではなく多く必要です。",
        // EN (option B): This is the volume of 0.100 mol of gas. The equation needs 5 mol of O<sub>2</sub> for every mol of propane.
        "1": "これは気体 0.100 mol の体積です。化学反応式では、プロパン 1 mol あたり O<sub>2</sub> が 5 mol 必要です。",
        // EN (option C): You used 22.4 dm<sup>3</sup> mol<sup>−1</sup>. The data booklet value at STP (100 kPa) is 22.7.
        "2": "22.4 dm<sup>3</sup> mol<sup>−1</sup> を使っています。データブックレットの STP (100 kPa) の値は 22.7 です。",
      },
    },

    // ── r2-1-q015 · numeric · exam · SL · Reactivity 2.1.2 · 2 marks
    "r2-1-q015": {
      // EN: <p>Hydrogen is made by adding zinc to excess dilute hydrochloric acid:</p><p><span class="chem">Zn(s) + 2HCl(aq) -> ZnCl2(aq) + H2(g)</span></p><p>Calculate the mass of zinc, in g, needed to make 150 cm<sup>3</sup> of hydrogen measured at STP.</p>
      stem: "<p>水素は、亜鉛を過剰な希塩酸に加えてつくります。</p><p><span class=\"chem\">Zn(s) + 2HCl(aq) -> ZnCl2(aq) + H2(g)</span></p><p>STP で測って水素 150 cm<sup>3</sup> をつくるのに必要な亜鉛の質量を g で計算しなさい (calculate)。</p>",
      hints: [
        // EN: Convert 150 cm<sup>3</sup> to dm<sup>3</sup> before dividing by 22.7.
        "22.7 で割る前に、150 cm<sup>3</sup> を dm<sup>3</sup> に直します。",
        // EN: Zn : H<sub>2</sub> = 1 : 1, and <i>A</i><sub>r</sub>(Zn) = 65.38.
        "Zn : H<sub>2</sub> = 1 : 1 で、<i>A</i><sub>r</sub>(Zn) = 65.38 です。",
      ],
      // EN: <div class="worked__math"><i>n</i>(H<sub>2</sub>) = 0.150 dm<sup>3</sup> ÷ 22.7 dm<sup>3</sup> mol<sup>−1</sup> = 6.6079 × 10<sup>−3</sup> mol = <i>n</i>(Zn)</div><div class="worked__math"><i>m</i>(Zn) = 6.6079 × 10<sup>−3</sup> × 65.38 = 0.432 g</div><p><strong>0.432 g</strong>. Using 150 instead of 0.150 gives an answer 1000 times too big.</p>
      solution: "<div class=\"worked__math\"><i>n</i>(H<sub>2</sub>) = 0.150 dm<sup>3</sup> ÷ 22.7 dm<sup>3</sup> mol<sup>−1</sup> = 6.6079 × 10<sup>−3</sup> mol = <i>n</i>(Zn)</div><div class=\"worked__math\"><i>m</i>(Zn) = 6.6079 × 10<sup>−3</sup> × 65.38 = 0.432 g</div><p><strong>0.432 g</strong> です。0.150 ではなく 150 を使うと、答えが 1000 倍大きくなります。</p>",
    },

    // ── r2-1-q016 · numeric · foundation · SL · Reactivity 2.1.2 · 1 mark
    "r2-1-q016": {
      // EN: <p><span class="chem">2C2H6(g) + 7O2(g) -> 4CO2(g) + 6H2O(l)</span></p><p>What volume of oxygen, in cm<sup>3</sup>, reacts with 20.0 cm<sup>3</sup> of ethane? Both volumes are measured at the same temperature and pressure.</p>
      stem: "<p><span class=\"chem\">2C2H6(g) + 7O2(g) -> 4CO2(g) + 6H2O(l)</span></p><p>エタン 20.0 cm<sup>3</sup> と反応する酸素の体積は何 cm<sup>3</sup> ですか。どちらの体積も同じ温度・圧力で測っています。</p>",
      hints: [
        // EN: Avogadro’s law: for gases at the same T and p, the volume ratio equals the mole ratio.
        "アボガドロの法則：同じ T と p の気体では、体積比は物質量の比に等しくなります。",
        // EN: C<sub>2</sub>H<sub>6</sub> : O<sub>2</sub> = 2 : 7.
        "C<sub>2</sub>H<sub>6</sub> : O<sub>2</sub> = 2 : 7。",
      ],
      // EN: <div class="worked__math"><i>V</i>(O<sub>2</sub>) = 20.0 cm<sup>3</sup> × <span class="frac"><span>7</span><span>2</span></span> = <strong>70.0 cm<sup>3</sup></strong></div><p>No conversion to moles is needed, and the volume unit can stay as cm<sup>3</sup>.</p>
      solution: "<div class=\"worked__math\"><i>V</i>(O<sub>2</sub>) = 20.0 cm<sup>3</sup> × <span class=\"frac\"><span>7</span><span>2</span></span> = <strong>70.0 cm<sup>3</sup></strong></div><p>物質量に直す必要はなく、体積の単位は cm<sup>3</sup> のままでかまいません。</p>",
    },

    // ── r2-1-q017 · numeric · foundation · SL · Reactivity 2.1.2 · 1 mark
    "r2-1-q017": {
      // EN: <p>25.0 cm<sup>3</sup> of 0.100 mol dm<sup>−3</sup> sodium hydroxide is exactly neutralized by sulfuric acid:</p><p><span class="chem">H2SO4(aq) + 2NaOH(aq) -> Na2SO4(aq) + 2H2O(l)</span></p><p>Calculate the amount, in mol, of sulfuric acid that reacted.</p>
      stem: "<p>0.100 mol dm<sup>−3</sup> の水酸化ナトリウム 25.0 cm<sup>3</sup> が、硫酸でちょうど中和されます。</p><p><span class=\"chem\">H2SO4(aq) + 2NaOH(aq) -> Na2SO4(aq) + 2H2O(l)</span></p><p>反応した硫酸の物質量を mol で計算しなさい (calculate)。</p>",
      hints: [
        // EN: <i>n</i>(NaOH) = <i>C</i> × <i>V</i>, with <i>V</i> in dm<sup>3</sup>.
        "<i>n</i>(NaOH) = <i>C</i> × <i>V</i>。<i>V</i> は dm<sup>3</sup> で表します。",
        // EN: H<sub>2</sub>SO<sub>4</sub> : NaOH = 1 : 2, so halve it.
        "H<sub>2</sub>SO<sub>4</sub> : NaOH = 1 : 2 なので、半分にします。",
      ],
      // EN: <div class="worked__math"><i>n</i>(NaOH) = 0.100 × 0.0250 = 2.50 × 10<sup>−3</sup> mol</div><div class="worked__math"><i>n</i>(H<sub>2</sub>SO<sub>4</sub>) = 2.50 × 10<sup>−3</sup> × <span class="frac"><span>1</span><span>2</span></span> = <strong>1.25 × 10<sup>−3</sup> mol</strong></div>
      solution: "<div class=\"worked__math\"><i>n</i>(NaOH) = 0.100 × 0.0250 = 2.50 × 10<sup>−3</sup> mol</div><div class=\"worked__math\"><i>n</i>(H<sub>2</sub>SO<sub>4</sub>) = 2.50 × 10<sup>−3</sup> × <span class=\"frac\"><span>1</span><span>2</span></span> = <strong>1.25 × 10<sup>−3</sup> mol</strong></div>",
    },

    // ── r2-1-q018 · numeric · exam · SL · Reactivity 2.1.2 · 3 marks
    "r2-1-q018": {
      // EN: <p>25.00 cm<sup>3</sup> of sodium hydroxide solution was titrated with 0.0500 mol dm<sup>−3</sup> sulfuric acid. The mean of the concordant titres was 21.60 cm<sup>3</sup>.</p><p><span class="chem">H2SO4(aq) + 2NaOH(aq) -> Na2SO4(aq) + 2H2O(l)</span></p><p>Calculate the concentration of the sodium hydroxide, in mol dm<sup>−3</sup>.</p>
      stem: "<p>水酸化ナトリウム水溶液 25.00 cm<sup>3</sup> を、0.0500 mol dm<sup>−3</sup> の硫酸で滴定しました。一致した滴定値の平均は 21.60 cm<sup>3</sup> でした。</p><p><span class=\"chem\">H2SO4(aq) + 2NaOH(aq) -> Na2SO4(aq) + 2H2O(l)</span></p><p>水酸化ナトリウムの濃度を mol dm<sup>−3</sup> で計算しなさい (calculate)。</p>",
      hints: [
        // EN: Start with the solution for which you know both <i>C</i> and <i>V</i>: the acid.
        "<i>C</i> と <i>V</i> の両方がわかっている溶液、つまり酸から始めます。",
        // EN: NaOH : H<sub>2</sub>SO<sub>4</sub> = 2 : 1. Then divide by 0.02500 dm<sup>3</sup>.
        "NaOH : H<sub>2</sub>SO<sub>4</sub> = 2 : 1。そのあと 0.02500 dm<sup>3</sup> で割ります。",
      ],
      // EN: <div class="worked__math"><i>n</i>(H<sub>2</sub>SO<sub>4</sub>) = 0.0500 × 0.02160 = 1.080 × 10<sup>−3</sup> mol</div><div class="worked__math"><i>n</i>(NaOH) = 2 × 1.080 × 10<sup>−3</sup> = 2.160 × 10<sup>−3</sup> mol</div><div class="worked__math"><i>C</i>(NaOH) = 2.160 × 10<sup>−3</sup> ÷ 0.02500 = <strong>0.0864 mol dm<sup>−3</sup></strong></div><p>Using a 1 : 1 ratio gives 0.0432 mol dm<sup>−3</sup>, half the true value.</p>
      solution: "<div class=\"worked__math\"><i>n</i>(H<sub>2</sub>SO<sub>4</sub>) = 0.0500 × 0.02160 = 1.080 × 10<sup>−3</sup> mol</div><div class=\"worked__math\"><i>n</i>(NaOH) = 2 × 1.080 × 10<sup>−3</sup> = 2.160 × 10<sup>−3</sup> mol</div><div class=\"worked__math\"><i>C</i>(NaOH) = 2.160 × 10<sup>−3</sup> ÷ 0.02500 = <strong>0.0864 mol dm<sup>−3</sup></strong></div><p>1 : 1 の比を使うと 0.0432 mol dm<sup>−3</sup> になり、本当の値の半分です。</p>",
    },

    // ── r2-1-q019 · mcq · exam · SL · Reactivity 2.1.2 · 1 mark
    "r2-1-q019": {
      // EN: <p>What volume of 0.200 mol dm<sup>−3</sup> sodium hydroxide exactly neutralizes 20.0 cm<sup>3</sup> of 0.150 mol dm<sup>−3</sup> sulfuric acid?</p><p><span class="chem">H2SO4(aq) + 2NaOH(aq) -> Na2SO4(aq) + 2H2O(l)</span></p>
      stem: "<p>0.150 mol dm<sup>−3</sup> の硫酸 20.0 cm<sup>3</sup> をちょうど中和する、0.200 mol dm<sup>−3</sup> の水酸化ナトリウムの体積はどれですか。</p><p><span class=\"chem\">H2SO4(aq) + 2NaOH(aq) -> Na2SO4(aq) + 2H2O(l)</span></p>",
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
        "<i>n</i>(H<sub>2</sub>SO<sub>4</sub>) = 0.150 × 0.0200。そのあと 1 : 2 の比を使います。",
        // EN: <i>V</i> = <i>n</i> ÷ <i>C</i> gives dm<sup>3</sup>.
        "<i>V</i> = <i>n</i> ÷ <i>C</i> で dm<sup>3</sup> が出ます。",
      ],
      // EN: <div class="worked__math"><i>n</i>(H<sub>2</sub>SO<sub>4</sub>) = 0.150 × 0.0200 = 3.00 × 10<sup>−3</sup> mol</div><div class="worked__math"><i>n</i>(NaOH) = 6.00 × 10<sup>−3</sup> mol</div><div class="worked__math"><i>V</i> = 6.00 × 10<sup>−3</sup> ÷ 0.200 = 0.0300 dm<sup>3</sup> = <strong>30.0 cm<sup>3</sup></strong></div>
      solution: "<div class=\"worked__math\"><i>n</i>(H<sub>2</sub>SO<sub>4</sub>) = 0.150 × 0.0200 = 3.00 × 10<sup>−3</sup> mol</div><div class=\"worked__math\"><i>n</i>(NaOH) = 6.00 × 10<sup>−3</sup> mol</div><div class=\"worked__math\"><i>V</i> = 6.00 × 10<sup>−3</sup> ÷ 0.200 = 0.0300 dm<sup>3</sup> = <strong>30.0 cm<sup>3</sup></strong></div>",
      misconception: {
        // EN (option A): The ratio is inverted: you halved the amount of acid. Two NaOH are needed for every H<sub>2</sub>SO<sub>4</sub>, so double it.
        "0": "比が逆になっています。酸の物質量を半分にしていますが、H<sub>2</sub>SO<sub>4</sub> 1 個につき NaOH が 2 個必要なので、2 倍にします。",
        // EN (option C): This assumes a 1 : 1 ratio. Sulfuric acid is diprotic and reacts with 2 NaOH.
        "2": "1 : 1 の比だと思い込んでいます。硫酸は 2 価の酸で、NaOH 2 個と反応します。",
        // EN (option D): 0.0300 is the volume in dm<sup>3</sup>. Convert to cm<sup>3</sup> by multiplying by 1000.
        "3": "0.0300 は dm<sup>3</sup> で表した体積です。1000 を掛けて cm<sup>3</sup> に直します。",
      },
    },

    // ── r2-1-q020 · numeric · challenge · SL · Reactivity 2.1.2 · 4 marks
    "r2-1-q020": {
      // EN: <p>A 25.00 cm<sup>3</sup> portion of sodium carbonate solution is titrated with 0.105 mol dm<sup>−3</sup> hydrochloric acid:</p><p><span class="chem">Na2CO3(aq) + 2HCl(aq) -> 2NaCl(aq) + H2O(l) + CO2(g)</span></p><div class="table-scroll"><table class="data"><caption>Titres</caption><thead><tr><th scope="col">Run</th><th scope="col" class="num">Rough</th><th scope="col" class="num">1</th><th scope="col" class="num">2</th><th scope="col" class="num">3</th></tr></thead><tbody><tr><th scope="row">Titre / cm<sup>3</sup></th><td class="num">23.10</td><td class="num">22.45</td><td class="num">22.70</td><td class="num">22.50</td></tr></tbody></table></div><p>Using only the concordant titres, calculate the concentration of the sodium carbonate solution, in mol dm<sup>−3</sup>.</p>
      stem: "<p>炭酸ナトリウム水溶液 25.00 cm<sup>3</sup> を、0.105 mol dm<sup>−3</sup> の塩酸で滴定します。</p><p><span class=\"chem\">Na2CO3(aq) + 2HCl(aq) -> 2NaCl(aq) + H2O(l) + CO2(g)</span></p><div class=\"table-scroll\"><table class=\"data\"><caption>滴定値</caption><thead><tr><th scope=\"col\">回</th><th scope=\"col\" class=\"num\">予備</th><th scope=\"col\" class=\"num\">1</th><th scope=\"col\" class=\"num\">2</th><th scope=\"col\" class=\"num\">3</th></tr></thead><tbody><tr><th scope=\"row\">滴定値 / cm<sup>3</sup></th><td class=\"num\">23.10</td><td class=\"num\">22.45</td><td class=\"num\">22.70</td><td class=\"num\">22.50</td></tr></tbody></table></div><p>一致した滴定値だけを使って、炭酸ナトリウム水溶液の濃度を mol dm<sup>−3</sup> で計算しなさい (calculate)。</p>",
      hints: [
        // EN: Concordant titres agree within 0.10 cm<sup>3</sup>. Which two are they? The rough titre is never used.
        "一致した滴定値は、0.10 cm<sup>3</sup> 以内で一致します。どの 2 つでしょうか。予備の滴定値は使いません。",
        // EN: Mean titre = (22.45 + 22.50) ÷ 2. Then n(HCl), the 1 : 2 ratio, and divide by 0.02500 dm<sup>3</sup>.
        "平均の滴定値 = (22.45 + 22.50) ÷ 2。次に n(HCl)、1 : 2 の比を使い、0.02500 dm<sup>3</sup> で割ります。",
      ],
      // EN: <div class="worked__math">mean titre = (22.45 + 22.50) ÷ 2 = 22.475 cm<sup>3</sup></div><div class="worked__math"><i>n</i>(HCl) = 0.105 × 0.022475 = 2.3599 × 10<sup>−3</sup> mol</div><div class="worked__math"><i>n</i>(Na<sub>2</sub>CO<sub>3</sub>) = 2.3599 × 10<sup>−3</sup> ÷ 2 = 1.1799 × 10<sup>−3</sup> mol</div><div class="worked__math"><i>C</i> = 1.1799 × 10<sup>−3</sup> ÷ 0.02500 = <strong>0.0472 mol dm<sup>−3</sup></strong></div><p>Averaging runs 1 to 3 gives 0.0474 mol dm<sup>−3</sup>; including the rough titre as well makes it worse.</p>
      solution: "<div class=\"worked__math\">平均の滴定値 = (22.45 + 22.50) ÷ 2 = 22.475 cm<sup>3</sup></div><div class=\"worked__math\"><i>n</i>(HCl) = 0.105 × 0.022475 = 2.3599 × 10<sup>−3</sup> mol</div><div class=\"worked__math\"><i>n</i>(Na<sub>2</sub>CO<sub>3</sub>) = 2.3599 × 10<sup>−3</sup> ÷ 2 = 1.1799 × 10<sup>−3</sup> mol</div><div class=\"worked__math\"><i>C</i> = 1.1799 × 10<sup>−3</sup> ÷ 0.02500 = <strong>0.0472 mol dm<sup>−3</sup></strong></div><p>1 回目から 3 回目までを平均すると 0.0474 mol dm<sup>−3</sup> になります。予備の滴定値も含めると、さらに悪くなります。</p>",
    },

    // ── r2-1-q021 · multi · exam · SL · Reactivity 2.1.2 · 2 marks
    "r2-1-q021": {
      // EN: <p>0.0200 mol of magnesium reacts completely with excess hydrochloric acid:</p><p><span class="chem">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span></p><p>Which statements are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>マグネシウム 0.0200 mol が、過剰な塩酸と完全に反応します。</p><p><span class=\"chem\">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span></p><p>正しい記述はどれですか。当てはまるものを<strong>すべて</strong>選びなさい。</p>",
      options: [
        // EN: 0.0400 mol of HCl reacts.
        "HCl 0.0400 mol が反応する。",
        // EN: 0.0200 mol of HCl reacts.
        "HCl 0.0200 mol が反応する。",
        // EN: The volume of hydrogen formed is 0.454 dm<sup>3</sup> at STP.
        "できる水素の体積は STP で 0.454 dm<sup>3</sup> である。",
        // EN: The mass of magnesium chloride formed is 1.90 g.
        "できる塩化マグネシウムの質量は 1.90 g である。",
        // EN: The volume of hydrogen formed is 0.227 dm<sup>3</sup> at STP.
        "できる水素の体積は STP で 0.227 dm<sup>3</sup> である。",
      ],
      hints: [
        // EN: Use the coefficients: Mg : HCl : MgCl<sub>2</sub> : H<sub>2</sub> = 1 : 2 : 1 : 1.
        "係数を使います。Mg : HCl : MgCl<sub>2</sub> : H<sub>2</sub> = 1 : 2 : 1 : 1。",
        // EN: <i>M</i>(MgCl<sub>2</sub>) = 24.31 + 2(35.45) = 95.21 g mol<sup>−1</sup>.
        "<i>M</i>(MgCl<sub>2</sub>) = 24.31 + 2(35.45) = 95.21 g mol<sup>−1</sup>。",
      ],
      // EN: <div class="worked__math"><i>n</i>(HCl) = 2 × 0.0200 = 0.0400 mol</div><div class="worked__math"><i>V</i>(H<sub>2</sub>) = 0.0200 × 22.7 = 0.454 dm<sup>3</sup></div><div class="worked__math"><i>m</i>(MgCl<sub>2</sub>) = 0.0200 × 95.21 = 1.90 g</div>
      solution: "<div class=\"worked__math\"><i>n</i>(HCl) = 2 × 0.0200 = 0.0400 mol</div><div class=\"worked__math\"><i>V</i>(H<sub>2</sub>) = 0.0200 × 22.7 = 0.454 dm<sup>3</sup></div><div class=\"worked__math\"><i>m</i>(MgCl<sub>2</sub>) = 0.0200 × 95.21 = 1.90 g</div>",
      misconception: {
        // EN (option B): This assumes 1 : 1. The equation needs 2 HCl for each Mg.
        "1": "1 : 1 だと思い込んでいます。化学反応式では、Mg 1 個につき HCl が 2 個必要です。",
        // EN (option E): Mg : H<sub>2</sub> is 1 : 1, so 0.0200 mol of H<sub>2</sub> forms, not 0.0100 mol.
        "4": "Mg : H<sub>2</sub> は 1 : 1 なので、できる H<sub>2</sub> は 0.0100 mol ではなく 0.0200 mol です。",
      },
    },

    // ── r2-1-q022 · order · exam · SL · Reactivity 2.1.2 · 2 marks
    "r2-1-q022": {
      // EN: <p>A titration is used to find the concentration of an acid. Put the steps of the calculation in order.</p>
      stem: "<p>滴定を使って、酸の濃度を求めます。計算の手順を正しい順に並べなさい。</p>",
      options: [
        // EN: Choose the concordant titres and calculate their mean.
        "一致した滴定値を選び、その平均を計算する。",
        // EN: Convert the mean titre from cm<sup>3</sup> to dm<sup>3</sup>.
        "平均の滴定値を cm<sup>3</sup> から dm<sup>3</sup> に直す。",
        // EN: Calculate the amount of the solution of known concentration with <i>n</i> = <i>CV</i>.
        "濃度のわかっている溶液の物質量を、<i>n</i> = <i>CV</i> で計算する。",
        // EN: Use the mole ratio in the balanced equation to find the amount of acid.
        "釣り合った化学反応式の物質量の比を使って、酸の物質量を求める。",
        // EN: Divide the amount of acid by the volume of acid used, in dm<sup>3</sup>.
        "酸の物質量を、使った酸の体積 (dm<sup>3</sup>) で割る。",
      ],
      hints: [
        // EN: You cannot use <i>n</i> = <i>CV</i> until you have a single volume in dm<sup>3</sup>.
        "dm<sup>3</sup> で表した 1 つの体積が得られるまで、<i>n</i> = <i>CV</i> は使えません。",
        // EN: The mole ratio always comes between “amount of what you know” and “amount of what you want”.
        "物質量の比は、いつも「わかっているものの物質量」と「求めたいものの物質量」の間に入ります。",
      ],
      // EN: <p>Mean titre → dm<sup>3</sup> → moles of the known solution → mole ratio → concentration of the unknown. It is the three-step spine with a unit conversion at the start.</p>
      solution: "<p>平均の滴定値 → dm<sup>3</sup> → 濃度既知の溶液の物質量 → 物質量の比 → 未知の濃度、の順です。最初に単位の換算が加わった、3 ステップの流れです。</p>",
    },

    // ── r2-1-q023 · mcq · foundation · SL · Reactivity 2.1.3 · 1 mark
    "r2-1-q023": {
      // EN: <p>Which statement describes the <strong>limiting reactant</strong>?</p>
      stem: "<p><strong>制限反応物</strong>を説明している記述はどれですか。</p>",
      options: [
        // EN: The reactant with the smallest mass at the start.
        "最初の質量が最も小さい反応物。",
        // EN: The reactant with the smallest number of moles at the start.
        "最初の物質量が最も小さい反応物。",
        // EN: The reactant that is completely used up first, so it fixes the maximum amount of product.
        "最初にすべて使い切られ、生成物の最大量を決める反応物。",
        // EN: The reactant that is left over when the reaction stops.
        "反応が止まったときに余っている反応物。",
      ],
      hints: [
        // EN: When the limiting reactant runs out, the reaction stops.
        "制限反応物がなくなると、反応は止まります。",
      ],
      // EN: <p>The limiting reactant is used up first. The amount of product is calculated from it: it determines the theoretical yield.</p>
      solution: "<p>制限反応物は最初に使い切られます。生成物の量はそれから計算します。つまり、理論収量を決めるのは制限反応物です。</p>",
      misconception: {
        // EN (option A): Mass does not decide it. 2 g of hydrogen is more than 16 g of oxygen in moles, and in some reactions it is in excess.
        "0": "質量では決まりません。水素 2 g は、物質量では酸素 16 g より多く、反応によっては過剰になります。",
        // EN (option B): The number of moles must be compared using the coefficients. A reactant with fewer moles can still be in excess if the equation needs less of it.
        "1": "物質量は、係数を使って比べなければなりません。物質量が少ない反応物でも、化学反応式での必要量が少なければ、過剰になることがあります。",
        // EN (option D): That is the excess reactant.
        "3": "それは過剰な反応物です。",
      },
    },

    // ── r2-1-q024 · mcq · foundation · SL · Reactivity 2.1.3 · 1 mark
    "r2-1-q024": {
      // EN: <p>3.0 mol of hydrogen is mixed with 2.0 mol of oxygen and ignited: <span class="chem">2H2(g) + O2(g) -> 2H2O(l)</span>.</p><p>Which is the limiting reactant, and why?</p>
      stem: "<p>水素 3.0 mol と酸素 2.0 mol を混ぜて点火します。<span class=\"chem\">2H2(g) + O2(g) -> 2H2O(l)</span>。</p><p>制限反応物はどちらで、それはなぜですか。</p>",
      options: [
        // EN: <span class="chem">O2</span>, because there are fewer moles of oxygen.
        "<span class=\"chem\">O2</span>。酸素の物質量が少ないから。",
        // EN: <span class="chem">H2</span>, because there are more moles of hydrogen, so it reacts faster.
        "<span class=\"chem\">H2</span>。水素の物質量が多いので、速く反応するから。",
        // EN: <span class="chem">O2</span>, because oxygen has the larger molar mass.
        "<span class=\"chem\">O2</span>。酸素のモル質量が大きいから。",
        // EN: <span class="chem">H2</span>, because 3.0 ÷ 2 = 1.5 is smaller than 2.0 ÷ 1 = 2.0.
        "<span class=\"chem\">H2</span>。3.0 ÷ 2 = 1.5 が、2.0 ÷ 1 = 2.0 より小さいから。",
      ],
      hints: [
        // EN: Divide each amount by its coefficient.
        "それぞれの物質量を係数で割ります。",
      ],
      // EN: <div class="worked__math">H<sub>2</sub>: 3.0 ÷ 2 = 1.5; O<sub>2</sub>: 2.0 ÷ 1 = 2.0</div><p>1.5 is smaller, so <strong>H<sub>2</sub> is limiting</strong>. 1.5 mol of O<sub>2</sub> reacts and 0.5 mol is left over.</p>
      solution: "<div class=\"worked__math\">H<sub>2</sub>：3.0 ÷ 2 = 1.5、O<sub>2</sub>：2.0 ÷ 1 = 2.0</div><p>1.5 のほうが小さいので、<strong>H<sub>2</sub> が制限反応物</strong>です。O<sub>2</sub> 1.5 mol が反応し、0.5 mol が余ります。</p>",
      misconception: {
        // EN (option A): Comparing moles without the coefficients is the classic error. Each O<sub>2</sub> needs two H<sub>2</sub>, so 2.0 mol of O<sub>2</sub> would need 4.0 mol of H<sub>2</sub>.
        "0": "係数を使わずに物質量を比べるのは、典型的な間違いです。O<sub>2</sub> 1 個には H<sub>2</sub> が 2 個必要なので、O<sub>2</sub> 2.0 mol には H<sub>2</sub> 4.0 mol が必要です。",
        // EN (option B): The answer is right but the reason is wrong. The limiting reactant is about amounts and the mole ratio, not about speed.
        "1": "答えは合っていますが、理由が間違っています。制限反応物は、量と物質量の比で決まるもので、速さで決まるものではありません。",
        // EN (option C): Molar mass does not decide which reactant runs out. Compare amounts in moles divided by the coefficients.
        "2": "どの反応物がなくなるかは、モル質量では決まりません。物質量を係数で割った値を比べましょう。",
      },
    },

    // ── r2-1-q025 · numeric · foundation · SL · Reactivity 2.1.3 · 2 marks
    "r2-1-q025": {
      // EN: <p>2.00 mol of nitrogen and 4.50 mol of hydrogen react: <span class="chem">N2(g) + 3H2(g) -> 2NH3(g)</span>. Assume the reaction goes to completion.</p><p>Calculate the theoretical yield of ammonia, in mol.</p>
      stem: "<p>窒素 2.00 mol と水素 4.50 mol が反応します。<span class=\"chem\">N2(g) + 3H2(g) -> 2NH3(g)</span>。反応は完全に進むものとします。</p><p>アンモニアの理論収量を mol で計算しなさい (calculate)。</p>",
      hints: [
        // EN: N<sub>2</sub>: 2.00 ÷ 1; H<sub>2</sub>: 4.50 ÷ 3. Which is smaller?
        "N<sub>2</sub>：2.00 ÷ 1、H<sub>2</sub>：4.50 ÷ 3。小さいのはどちらでしょうか。",
        // EN: Calculate the ammonia from the limiting reactant, H<sub>2</sub>.
        "アンモニアは、制限反応物の H<sub>2</sub> から計算します。",
      ],
      // EN: <div class="worked__math">N<sub>2</sub>: 2.00 ÷ 1 = 2.00; H<sub>2</sub>: 4.50 ÷ 3 = 1.50, so H<sub>2</sub> is limiting</div><div class="worked__math"><i>n</i>(NH<sub>3</sub>) = 4.50 × <span class="frac"><span>2</span><span>3</span></span> = <strong>3.00 mol</strong></div><p>Working from nitrogen would give 4.00 mol, which is impossible because there is not enough hydrogen.</p>
      solution: "<div class=\"worked__math\">N<sub>2</sub>：2.00 ÷ 1 = 2.00、H<sub>2</sub>：4.50 ÷ 3 = 1.50 なので、H<sub>2</sub> が制限反応物</div><div class=\"worked__math\"><i>n</i>(NH<sub>3</sub>) = 4.50 × <span class=\"frac\"><span>2</span><span>3</span></span> = <strong>3.00 mol</strong></div><p>窒素から計算すると 4.00 mol になりますが、水素が足りないので不可能です。</p>",
    },

    // ── r2-1-q026 · numeric · exam · SL · Reactivity 2.1.3 · 3 marks
    "r2-1-q026": {
      // EN: <p>5.00 g of aluminium is heated with 15.0 g of chlorine: <span class="chem">2Al(s) + 3Cl2(g) -> 2AlCl3(s)</span>.</p><p>Calculate the maximum mass of aluminium chloride that can form, in g.</p>
      stem: "<p>アルミニウム 5.00 g を塩素 15.0 g と加熱します。<span class=\"chem\">2Al(s) + 3Cl2(g) -> 2AlCl3(s)</span>。</p><p>できる塩化アルミニウムの最大の質量を g で計算しなさい (calculate)。</p>",
      hints: [
        // EN: <i>n</i>(Al) = 5.00 ÷ 26.98; <i>n</i>(Cl<sub>2</sub>) = 15.0 ÷ 70.90. Divide each by its coefficient.
        "<i>n</i>(Al) = 5.00 ÷ 26.98、<i>n</i>(Cl<sub>2</sub>) = 15.0 ÷ 70.90。それぞれを係数で割ります。",
        // EN: Cl<sub>2</sub> is limiting. AlCl<sub>3</sub> : Cl<sub>2</sub> = 2 : 3; <i>M</i>(AlCl<sub>3</sub>) = 133.33 g mol<sup>−1</sup>.
        "Cl<sub>2</sub> が制限反応物です。AlCl<sub>3</sub> : Cl<sub>2</sub> = 2 : 3、<i>M</i>(AlCl<sub>3</sub>) = 133.33 g mol<sup>−1</sup>。",
      ],
      // EN: <div class="worked__math"><i>n</i>(Al) = 0.18532 mol; ÷ 2 = 0.092661</div><div class="worked__math"><i>n</i>(Cl<sub>2</sub>) = 0.21157 mol; ÷ 3 = 0.070522</div><p>Cl<sub>2</sub> is limiting (the smaller value), even though its mass is larger.</p><div class="worked__math"><i>n</i>(AlCl<sub>3</sub>) = 0.21157 × <span class="frac"><span>2</span><span>3</span></span> = 0.14104 mol</div><div class="worked__math"><i>m</i> = 0.14104 × 133.33 = <strong>18.8 g</strong></div>
      solution: "<div class=\"worked__math\"><i>n</i>(Al) = 0.18532 mol；÷ 2 = 0.092661</div><div class=\"worked__math\"><i>n</i>(Cl<sub>2</sub>) = 0.21157 mol；÷ 3 = 0.070522</div><p>Cl<sub>2</sub> は質量が大きくても、値が小さいほう (制限反応物) です。</p><div class=\"worked__math\"><i>n</i>(AlCl<sub>3</sub>) = 0.21157 × <span class=\"frac\"><span>2</span><span>3</span></span> = 0.14104 mol</div><div class=\"worked__math\"><i>m</i> = 0.14104 × 133.33 = <strong>18.8 g</strong></div>",
    },

    // ── r2-1-q027 · numeric · exam · SL · Reactivity 2.1.3 · 3 marks
    "r2-1-q027": {
      // EN: <p>4.00 g of magnesium ribbon is added to 75.0 cm<sup>3</sup> of 2.00 mol dm<sup>−3</sup> hydrochloric acid:</p><p><span class="chem">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span></p><p>Calculate the mass of the excess reactant left when the reaction stops, in g.</p>
      stem: "<p>マグネシウムのリボン 4.00 g を、2.00 mol dm<sup>−3</sup> の塩酸 75.0 cm<sup>3</sup> に加えます。</p><p><span class=\"chem\">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span></p><p>反応が止まったときに余る過剰な反応物の質量を g で計算しなさい (calculate)。</p>",
      hints: [
        // EN: <i>n</i>(Mg) = 4.00 ÷ 24.31 and <i>n</i>(HCl) = 2.00 × 0.0750. Which is limiting?
        "<i>n</i>(Mg) = 4.00 ÷ 24.31、<i>n</i>(HCl) = 2.00 × 0.0750。どちらが制限反応物でしょうか。",
        // EN: HCl is limiting. Mg reacting = 0.150 ÷ 2 mol. Subtract its mass from 4.00 g.
        "HCl が制限反応物です。反応する Mg = 0.150 ÷ 2 mol。その質量を 4.00 g から引きます。",
      ],
      // EN: <div class="worked__math"><i>n</i>(Mg) = 0.16454 mol (÷ 1 = 0.16454); <i>n</i>(HCl) = 0.150 mol (÷ 2 = 0.0750)</div><p>HCl is limiting; Mg is in excess.</p><div class="worked__math"><i>n</i>(Mg reacting) = 0.0750 mol; <i>m</i> = 0.0750 × 24.31 = 1.823 g</div><div class="worked__math"><i>m</i>(Mg left) = 4.00 − 1.823 = <strong>2.18 g</strong></div>
      solution: "<div class=\"worked__math\"><i>n</i>(Mg) = 0.16454 mol (÷ 1 = 0.16454)；<i>n</i>(HCl) = 0.150 mol (÷ 2 = 0.0750)</div><p>HCl が制限反応物で、Mg が過剰です。</p><div class=\"worked__math\"><i>n</i>(反応する Mg) = 0.0750 mol；<i>m</i> = 0.0750 × 24.31 = 1.823 g</div><div class=\"worked__math\"><i>m</i>(余る Mg) = 4.00 − 1.823 = <strong>2.18 g</strong></div>",
    },

    // ── r2-1-q028 · short · exam · SL · Reactivity 2.1.3 · 3 marks
    "r2-1-q028": {
      // EN: <p>10.0 g of calcium carbonate is added to 45.0 cm<sup>3</sup> of 2.00 mol dm<sup>−3</sup> hydrochloric acid:</p><p><span class="chem">CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)</span></p><p>Determine the limiting reactant and calculate the volume of carbon dioxide produced at STP. Show your working.</p>
      stem: "<p>炭酸カルシウム 10.0 g を、2.00 mol dm<sup>−3</sup> の塩酸 45.0 cm<sup>3</sup> に加えます。</p><p><span class=\"chem\">CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)</span></p><p>制限反応物を求め (determine)、STP でできる二酸化炭素の体積を計算しなさい (calculate)。計算過程を示しなさい。</p>",
      hints: [
        // EN: There are fewer moles of HCl, but that alone is not a justification. Use the coefficients.
        "HCl の物質量のほうが少ないですが、それだけでは根拠になりません。係数を使います。",
        // EN: The CO<sub>2</sub> comes from the limiting reactant: CO<sub>2</sub> : HCl = 1 : 2.
        "CO<sub>2</sub> は制限反応物からできます。CO<sub>2</sub> : HCl = 1 : 2。",
      ],
      // EN: <p>Working from CaCO<sub>3</sub> (the excess reactant) would give 2.27 dm<sup>3</sup>, which is impossible because the acid runs out first.</p>
      solution: "<p>CaCO<sub>3</sub> (過剰な反応物) から計算すると 2.27 dm<sup>3</sup> になりますが、酸のほうが先になくなるので不可能です。</p>",
      // EN: <p><i>n</i>(CaCO<sub>3</sub>) = 10.0 ÷ 100.09 = 0.0999 mol; <i>n</i>(HCl) = 2.00 × 0.0450 = 0.0900 mol.</p><p>CaCO<sub>3</sub>: 0.0999 ÷ 1 = 0.0999; HCl: 0.0900 ÷ 2 = 0.0450. HCl is limiting.</p><p><i>n</i>(CO<sub>2</sub>) = 0.0450 mol; <i>V</i> = 0.0450 × 22.7 = 1.02 dm<sup>3</sup>.</p>
      answer: "<p><i>n</i>(CaCO<sub>3</sub>) = 10.0 ÷ 100.09 = 0.0999 mol、<i>n</i>(HCl) = 2.00 × 0.0450 = 0.0900 mol。</p><p>CaCO<sub>3</sub>：0.0999 ÷ 1 = 0.0999、HCl：0.0900 ÷ 2 = 0.0450。HCl が制限反応物。</p><p><i>n</i>(CO<sub>2</sub>) = 0.0450 mol、<i>V</i> = 0.0450 × 22.7 = 1.02 dm<sup>3</sup>。</p>",
      markscheme: [
        // EN: M1: both amounts: n(CaCO3) = 0.0999 mol AND n(HCl) = 0.0900 mol.
        "M1：両方の物質量：n(CaCO3) = 0.0999 mol かつ n(HCl) = 0.0900 mol。",
        // EN: M2: HCl is limiting, with a comparison that uses the 1 : 2 ratio (0.0450 < 0.0999, or 0.0999 mol CaCO3 would need 0.200 mol HCl). Naming HCl without the comparison scores zero for this mark.
        "M2：HCl が制限反応物であることを、1 : 2 の比を使った比較で示す (0.0450 < 0.0999、または CaCO3 0.0999 mol には HCl 0.200 mol が必要)。比較なしで HCl と答えるだけでは、この点は 0 点。",
        // EN: M3: V(CO2) = 0.0450 × 22.7 = 1.02 dm3 (accept 1.0 dm3; ECF from M2).
        "M3：V(CO2) = 0.0450 × 22.7 = 1.02 dm3 (1.0 dm3 も可。M2 からの誤り伝播 (ECF) を認める)。",
      ],
    },

    // ── r2-1-q029 · multi · exam · SL · Reactivity 2.1.3 · 2 marks
    "r2-1-q029": {
      // EN: <p>1.0 mol of nitrogen and 6.0 mol of hydrogen react completely: <span class="chem">N2(g) + 3H2(g) -> 2NH3(g)</span>.</p><p>Which statements are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>窒素 1.0 mol と水素 6.0 mol が完全に反応します。<span class=\"chem\">N2(g) + 3H2(g) -> 2NH3(g)</span>。</p><p>正しい記述はどれですか。当てはまるものを<strong>すべて</strong>選びなさい。</p>",
      options: [
        // EN: Nitrogen is the limiting reactant.
        "窒素が制限反応物である。",
        // EN: 3.0 mol of hydrogen is left over.
        "水素 3.0 mol が余る。",
        // EN: 2.0 mol of ammonia forms.
        "アンモニア 2.0 mol ができる。",
        // EN: Hydrogen is limiting, because 6.0 ÷ 3 is larger than 1.0 ÷ 1.
        "6.0 ÷ 3 が 1.0 ÷ 1 より大きいので、水素が制限反応物である。",
        // EN: Nitrogen is limiting because the limiting reactant always has the fewer moles.
        "制限反応物は必ず物質量が少ないほうなので、窒素が制限反応物である。",
      ],
      hints: [
        // EN: N<sub>2</sub>: 1.0 ÷ 1 = 1.0; H<sub>2</sub>: 6.0 ÷ 3 = 2.0.
        "N<sub>2</sub>：1.0 ÷ 1 = 1.0、H<sub>2</sub>：6.0 ÷ 3 = 2.0。",
      ],
      // EN: <div class="worked__math">N<sub>2</sub> is limiting; H<sub>2</sub> reacting = 3 × 1.0 = 3.0 mol, so 3.0 mol is left</div><div class="worked__math"><i>n</i>(NH<sub>3</sub>) = 2 × 1.0 = 2.0 mol</div>
      solution: "<div class=\"worked__math\">N<sub>2</sub> が制限反応物。反応する H<sub>2</sub> = 3 × 1.0 = 3.0 mol なので、3.0 mol が余る</div><div class=\"worked__math\"><i>n</i>(NH<sub>3</sub>) = 2 × 1.0 = 2.0 mol</div>",
      misconception: {
        // EN (option D): The <em>smaller</em> value of amount ÷ coefficient marks the limiting reactant. 1.0 is smaller than 2.0, so nitrogen is limiting.
        "3": "制限反応物になるのは、物質量 ÷ 係数の<em>小さいほう</em>です。1.0 は 2.0 より小さいので、窒素が制限反応物です。",
        // EN (option E): Nitrogen is limiting here, but the general rule is false. You must compare amount ÷ coefficient.
        "4": "ここでは窒素が制限反応物ですが、一般的な規則としては誤りです。物質量 ÷ 係数を比べなければなりません。",
      },
    },

    // ── r2-1-q030 · mcq · foundation · SL · Reactivity 2.1.3 · 1 mark
    "r2-1-q030": {
      // EN: <p>Which statement about the <strong>theoretical yield</strong> of a reaction is correct?</p>
      stem: "<p>反応の<strong>理論収量</strong>について、正しい記述はどれですか。</p>",
      options: [
        // EN: It is the mass of product weighed at the end of the experiment.
        "実験の最後に量った生成物の質量である。",
        // EN: It is calculated from the amount of the reactant that is in excess.
        "過剰な反応物の物質量から計算する。",
        // EN: It is the total mass of all the reactants.
        "すべての反応物の質量の合計である。",
        // EN: It is calculated from the amount of the limiting reactant using the balanced equation.
        "釣り合った化学反応式を使って、制限反応物の物質量から計算する。",
      ],
      hints: [
        // EN: Theoretical means calculated, not measured.
        "理論とは、測定ではなく計算で求めるという意味です。",
      ],
      // EN: <p>The theoretical yield is the maximum amount of product, calculated from the limiting reactant with the mole ratio, assuming complete reaction and no losses. The experimental yield is what is actually obtained.</p>
      solution: "<p>理論収量は、反応が完全に進み、損失がないとして、制限反応物から物質量の比を使って計算した、生成物の最大量です。実験収量は、実際に得られた量です。</p>",
      misconception: {
        // EN (option A): That is the experimental (actual) yield.
        "0": "それは実験収量 (実際の収量) です。",
        // EN (option B): The excess reactant is not all used, so it cannot set the maximum amount of product.
        "1": "過剰な反応物はすべて使われるわけではないので、生成物の最大量を決めることはできません。",
        // EN (option C): The total mass of reactants equals the total mass of <em>all</em> products, not the yield of one product.
        "2": "反応物の質量の合計は、1 つの生成物の収量ではなく、<em>すべての</em>生成物の質量の合計に等しくなります。",
      },
    },

    // ── r2-1-q031 · numeric · challenge · SL · Reactivity 2.1.3 · 3 marks
    "r2-1-q031": {
      // EN: <p>25.0 cm<sup>3</sup> of methane is mixed with 40.0 cm<sup>3</sup> of oxygen and ignited:</p><p><span class="chem">CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)</span></p><p>The mixture is cooled back to the original temperature and pressure, where water is a liquid. Calculate the total volume of gas remaining, in cm<sup>3</sup>.</p>
      stem: "<p>メタン 25.0 cm<sup>3</sup> を酸素 40.0 cm<sup>3</sup> と混ぜて点火します。</p><p><span class=\"chem\">CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)</span></p><p>混合気体を、水が液体になる元の温度・圧力まで冷やします。残った気体の全体積を cm<sup>3</sup> で計算しなさい (calculate)。</p>",
      hints: [
        // EN: Volume ratio = mole ratio. CH<sub>4</sub>: 25.0 ÷ 1; O<sub>2</sub>: 40.0 ÷ 2. Which is limiting?
        "体積比 = 物質量の比。CH<sub>4</sub>：25.0 ÷ 1、O<sub>2</sub>：40.0 ÷ 2。どちらが制限反応物でしょうか。",
        // EN: O<sub>2</sub> is limiting. Find the methane left over and the CO<sub>2</sub> formed. The water is liquid.
        "O<sub>2</sub> が制限反応物です。余るメタンと、できる CO<sub>2</sub> を求めます。水は液体です。",
      ],
      // EN: <div class="worked__math">CH<sub>4</sub>: 25.0 ÷ 1 = 25.0; O<sub>2</sub>: 40.0 ÷ 2 = 20.0 → O<sub>2</sub> is limiting</div><div class="worked__math">CH<sub>4</sub> reacting = 20.0 cm<sup>3</sup>; CH<sub>4</sub> left = 5.0 cm<sup>3</sup></div><div class="worked__math">CO<sub>2</sub> formed = 20.0 cm<sup>3</sup></div><div class="worked__math">total gas = 5.0 + 20.0 = <strong>25.0 cm<sup>3</sup></strong></div><p>A common wrong answer assumes oxygen is in excess because there is more of it.</p>
      solution: "<div class=\"worked__math\">CH<sub>4</sub>：25.0 ÷ 1 = 25.0、O<sub>2</sub>：40.0 ÷ 2 = 20.0 → O<sub>2</sub> が制限反応物</div><div class=\"worked__math\">反応する CH<sub>4</sub> = 20.0 cm<sup>3</sup>、余る CH<sub>4</sub> = 5.0 cm<sup>3</sup></div><div class=\"worked__math\">できる CO<sub>2</sub> = 20.0 cm<sup>3</sup></div><div class=\"worked__math\">気体の合計 = 5.0 + 20.0 = <strong>25.0 cm<sup>3</sup></strong></div><p>よくある間違いは、酸素のほうが多いからといって、酸素が過剰だと決めつけることです。</p>",
    },

    // ── r2-1-q032 · numeric · challenge · SL · Reactivity 2.1.3 · 3 marks
    "r2-1-q032": {
      // EN: <p>50.0 cm<sup>3</sup> of 0.200 mol dm<sup>−3</sup> barium chloride is mixed with 40.0 cm<sup>3</sup> of 0.300 mol dm<sup>−3</sup> sodium sulfate. Barium sulfate precipitates:</p><p><span class="chem">BaCl2(aq) + Na2SO4(aq) -> BaSO4(s) + 2NaCl(aq)</span></p><p>Calculate the maximum mass of barium sulfate, in g.</p>
      stem: "<p>0.200 mol dm<sup>−3</sup> の塩化バリウム 50.0 cm<sup>3</sup> を、0.300 mol dm<sup>−3</sup> の硫酸ナトリウム 40.0 cm<sup>3</sup> と混ぜます。硫酸バリウムが沈殿します。</p><p><span class=\"chem\">BaCl2(aq) + Na2SO4(aq) -> BaSO4(s) + 2NaCl(aq)</span></p><p>硫酸バリウムの最大の質量を g で計算しなさい (calculate)。</p>",
      hints: [
        // EN: <i>n</i>(BaCl<sub>2</sub>) = 0.200 × 0.0500; <i>n</i>(Na<sub>2</sub>SO<sub>4</sub>) = 0.300 × 0.0400.
        "<i>n</i>(BaCl<sub>2</sub>) = 0.200 × 0.0500、<i>n</i>(Na<sub>2</sub>SO<sub>4</sub>) = 0.300 × 0.0400。",
        // EN: The ratio is 1 : 1, so the smaller amount is limiting. <i>M</i>(BaSO<sub>4</sub>) = 233.40 g mol<sup>−1</sup>.
        "比は 1 : 1 なので、物質量が小さいほうが制限反応物です。<i>M</i>(BaSO<sub>4</sub>) = 233.40 g mol<sup>−1</sup>。",
      ],
      // EN: <div class="worked__math"><i>n</i>(BaCl<sub>2</sub>) = 0.0100 mol; <i>n</i>(Na<sub>2</sub>SO<sub>4</sub>) = 0.0120 mol → BaCl<sub>2</sub> is limiting</div><div class="worked__math"><i>m</i>(BaSO<sub>4</sub>) = 0.0100 × 233.40 = 2.334 g = <strong>2.33 g</strong></div><p>The larger volume and concentration of one solution do not decide it: only the amounts in moles do.</p>
      solution: "<div class=\"worked__math\"><i>n</i>(BaCl<sub>2</sub>) = 0.0100 mol、<i>n</i>(Na<sub>2</sub>SO<sub>4</sub>) = 0.0120 mol → BaCl<sub>2</sub> が制限反応物</div><div class=\"worked__math\"><i>m</i>(BaSO<sub>4</sub>) = 0.0100 × 233.40 = 2.334 g = <strong>2.33 g</strong></div><p>一方の溶液の体積や濃度が大きくても、それでは決まりません。決めるのは物質量だけです。</p>",
    },

    // ── r2-1-q033 · numeric · foundation · SL · Reactivity 2.1.4 · 1 mark
    "r2-1-q033": {
      // EN: <p>The theoretical yield of a preparation is 12.4 g. The student obtains 9.85 g of dry product. Calculate the percentage yield.</p>
      stem: "<p>ある合成の理論収量は 12.4 g です。生徒は乾いた生成物 9.85 g を得ました。収率 (%) を計算しなさい (calculate)。</p>",
      hints: [
        // EN: Percentage yield = experimental ÷ theoretical × 100.
        "収率 (%) = 実験収量 ÷ 理論収量 × 100。",
      ],
      // EN: <div class="worked__math">percentage yield = 9.85 ÷ 12.4 × 100 = 79.4 %</div><p><strong>79.4 %</strong>.</p>
      solution: "<div class=\"worked__math\">収率 (%) = 9.85 ÷ 12.4 × 100 = 79.4 %</div><p><strong>79.4 %</strong> です。</p>",
    },

    // ── r2-1-q034 · mcq · foundation · SL · Reactivity 2.1.4 · 1 mark
    "r2-1-q034": {
      // EN: <p>A reaction should give 0.250 mol of product, but only 0.180 mol is obtained. What is the percentage yield?</p>
      stem: "<p>ある反応では生成物 0.250 mol が得られるはずですが、0.180 mol しか得られませんでした。収率 (%) はいくつですか。</p>",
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
        "分子が実験収量、分母が理論収量で、そのあと × 100 です。",
      ],
      // EN: <div class="worked__math">percentage yield = 0.180 ÷ 0.250 × 100 = <strong>72.0 %</strong></div>
      solution: "<div class=\"worked__math\">収率 (%) = 0.180 ÷ 0.250 × 100 = <strong>72.0 %</strong></div>",
      misconception: {
        // EN (option A): This is the percentage that was <em>not</em> obtained (100 − 72.0).
        "0": "これは得られ<em>なかった</em>割合 (100 − 72.0) です。",
        // EN (option C): The ratio is upside down: theoretical ÷ experimental. The experimental yield goes on top.
        "2": "比が逆になっています。理論収量 ÷ 実験収量ではありません。実験収量が分子です。",
        // EN (option D): 0.180 ÷ 0.250 = 0.720 is a fraction. Multiply by 100 to make it a percentage.
        "3": "0.180 ÷ 0.250 = 0.720 は分数 (小数) です。100 を掛けて百分率にします。",
      },
    },

    // ── r2-1-q035 · numeric · exam · SL · Reactivity 2.1.4 · 3 marks
    "r2-1-q035": {
      // EN: <p>5.00 g of copper(II) carbonate is heated until it has fully decomposed: <span class="chem">CuCO3(s) -> CuO(s) + CO2(g)</span>. 3.02 g of copper(II) oxide is collected.</p><p>Calculate the percentage yield.</p>
      stem: "<p>炭酸銅(II) 5.00 g を、完全に分解するまで加熱します。<span class=\"chem\">CuCO3(s) -> CuO(s) + CO2(g)</span>。酸化銅(II) 3.02 g が得られました。</p><p>収率 (%) を計算しなさい (calculate)。</p>",
      hints: [
        // EN: <i>M</i>(CuCO<sub>3</sub>) = 123.56 g mol<sup>−1</sup>; <i>M</i>(CuO) = 79.55 g mol<sup>−1</sup>.
        "<i>M</i>(CuCO<sub>3</sub>) = 123.56 g mol<sup>−1</sup>、<i>M</i>(CuO) = 79.55 g mol<sup>−1</sup>。",
        // EN: Find the theoretical mass of CuO first, then compare 3.02 g with it.
        "まず CuO の理論上の質量を求め、それと 3.02 g を比べます。",
      ],
      // EN: <div class="worked__math"><i>n</i>(CuCO<sub>3</sub>) = 5.00 ÷ 123.56 = 0.040466 mol = <i>n</i>(CuO)</div><div class="worked__math">theoretical yield = 0.040466 × 79.55 = 3.219 g</div><div class="worked__math">percentage yield = 3.02 ÷ 3.219 × 100 = <strong>93.8 %</strong></div>
      solution: "<div class=\"worked__math\"><i>n</i>(CuCO<sub>3</sub>) = 5.00 ÷ 123.56 = 0.040466 mol = <i>n</i>(CuO)</div><div class=\"worked__math\">理論収量 = 0.040466 × 79.55 = 3.219 g</div><div class=\"worked__math\">収率 (%) = 3.02 ÷ 3.219 × 100 = <strong>93.8 %</strong></div>",
    },

    // ── r2-1-q036 · numeric · exam · SL · Reactivity 2.1.4 · 3 marks
    "r2-1-q036": {
      // EN: <p>Magnesium sulfate is made by reacting magnesium oxide with excess sulfuric acid: <span class="chem">MgO(s) + H2SO4(aq) -> MgSO4(aq) + H2O(l)</span>. The percentage yield is 75.0 %.</p><p>Calculate the mass of magnesium oxide needed to obtain 20.0 g of magnesium sulfate.</p>
      stem: "<p>硫酸マグネシウムは、酸化マグネシウムを過剰な硫酸と反応させてつくります。<span class=\"chem\">MgO(s) + H2SO4(aq) -> MgSO4(aq) + H2O(l)</span>。収率は 75.0 % です。</p><p>硫酸マグネシウム 20.0 g を得るのに必要な酸化マグネシウムの質量を計算しなさい (calculate)。</p>",
      hints: [
        // EN: You must aim for a theoretical yield larger than 20.0 g: 20.0 ÷ 0.750.
        "めざす理論収量は 20.0 g より大きくなければなりません。20.0 ÷ 0.750。",
        // EN: Convert that mass of MgSO<sub>4</sub> (120.38 g mol<sup>−1</sup>) to moles, then use 1 : 1 and <i>M</i>(MgO) = 40.31 g mol<sup>−1</sup>.
        "その MgSO<sub>4</sub> の質量 (120.38 g mol<sup>−1</sup>) を物質量に直し、1 : 1 の比と <i>M</i>(MgO) = 40.31 g mol<sup>−1</sup> を使います。",
      ],
      // EN: <div class="worked__math">theoretical yield needed = 20.0 ÷ 0.750 = 26.667 g of MgSO<sub>4</sub></div><div class="worked__math"><i>n</i>(MgSO<sub>4</sub>) = 26.667 ÷ 120.38 = 0.22152 mol = <i>n</i>(MgO)</div><div class="worked__math"><i>m</i>(MgO) = 0.22152 × 40.31 = <strong>8.93 g</strong></div><p>Multiplying by 0.750 instead of dividing gives 5.02 g, which would make too little product.</p>
      solution: "<div class=\"worked__math\">必要な理論収量 = 20.0 ÷ 0.750 = 26.667 g の MgSO<sub>4</sub></div><div class=\"worked__math\"><i>n</i>(MgSO<sub>4</sub>) = 26.667 ÷ 120.38 = 0.22152 mol = <i>n</i>(MgO)</div><div class=\"worked__math\"><i>m</i>(MgO) = 0.22152 × 40.31 = <strong>8.93 g</strong></div><p>割らずに 0.750 を掛けると 5.02 g になり、生成物が足りなくなります。</p>",
    },

    // ── r2-1-q037 · short · exam · SL · Reactivity 2.1.4 · 3 marks
    "r2-1-q037": {
      // EN: <p>A student prepares crystals of a salt by reacting a solid with an acid, filtering, evaporating some water and leaving the solution to crystallize. The crystals are filtered and weighed.</p><p>Suggest <strong>two</strong> reasons why the percentage yield was below 100 %, and one reason why another student obtained a yield above 100 %.</p>
      stem: "<p>ある生徒が、固体を酸と反応させ、ろ過し、水を少し蒸発させ、溶液を放置して結晶化させることで、塩の結晶をつくります。結晶をろ過して質量を量ります。</p><p>収率 (%) が 100 % より低かった理由を<strong>2 つ</strong>、別の生徒の収率が 100 % より高かった理由を 1 つ、示しなさい (suggest)。</p>",
      hints: [
        // EN: Think of each step: where could product be lost?
        "それぞれのステップを考えましょう。どこで生成物が失われる可能性があるでしょうか。",
        // EN: A mass above the theoretical maximum means something other than the product was weighed.
        "理論上の最大値を超える質量は、生成物以外のものを量ったことを意味します。",
      ],
      // EN: <p>Answers must be linked to the steps described. “Human error” or “measurement error” are too vague to earn marks.</p>
      solution: "<p>答えは、書かれた手順に結びつけなければなりません。「人為的ミス」や「測定ミス」は、あいまいすぎて点になりません。</p>",
      // EN: <p>Below 100 %: some salt stays dissolved in the solution left after crystallization; crystals are left on the filter paper or in the beaker during transfer; the reaction did not go to completion.</p><p>Above 100 %: the crystals were weighed while still wet, or contained an impurity such as unreacted solid.</p>
      answer: "<p>100 % より低い理由：結晶化のあとに残った溶液に、塩の一部が溶けたままになる。移し替えのときに、結晶がろ紙やビーカーに残る。反応が最後まで進まなかった。</p><p>100 % より高い理由：結晶がまだ湿った状態で量られた、または未反応の固体のような不純物を含んでいた。</p>",
      markscheme: [
        // EN: Any one loss specific to the method: salt left in the solution after crystallizing / lost on filter paper or glassware during transfer / lost during washing.
        "この方法に特有の損失のどれか 1 つ：結晶化のあとの溶液に塩が残る / 移し替えのときにろ紙やガラス器具に失われる / 洗浄のときに失われる。",
        // EN: A second, different reason: reaction incomplete (or reversible) / side reaction / another specific transfer loss.
        "2 つ目の、別の理由：反応が不完全 (または可逆) / 副反応 / 移し替えでの別の具体的な損失。",
        // EN: Above 100 %: product still wet (contains water or solvent) OR contains an impurity, e.g. unreacted solid.
        "100 % より高い理由：生成物がまだ湿っている (水や溶媒を含む)、または不純物 (例：未反応の固体) を含む。",
      ],
    },

    // ── r2-1-q038 · multi · exam · SL · Reactivity 2.1.4 · 2 marks
    "r2-1-q038": {
      // EN: <p>Which would make the measured percentage yield of a solid product <strong>higher</strong> than the true value? Select <strong>all</strong> that apply.</p>
      stem: "<p>固体の生成物の収率 (%) の測定値を、真の値よりも<strong>高く</strong>するのはどれですか。当てはまるものを<strong>すべて</strong>選びなさい。</p>",
      options: [
        // EN: The product is weighed before it is completely dry.
        "生成物が完全に乾く前に質量を量る。",
        // EN: The product contains some unreacted solid reactant.
        "生成物に未反応の固体の反応物が混ざっている。",
        // EN: Some product is left on the filter paper.
        "生成物の一部がろ紙に残る。",
        // EN: A side reaction forms a different product.
        "副反応で別の生成物ができる。",
        // EN: The reaction is reversible and does not go to completion.
        "反応が可逆で、最後まで進まない。",
      ],
      hints: [
        // EN: To raise the measured mass, something extra must be weighed along with the product.
        "測定した質量を増やすには、生成物と一緒に何か余分なものを量ることになります。",
      ],
      // EN: <p>Water and impurities add to the mass weighed, so they raise the apparent yield (sometimes above 100 %). The other three lower the yield.</p>
      solution: "<p>水や不純物は、量る質量を増やすので、見かけの収率が高くなります (100 % を超えることもあります)。ほかの 3 つは収率を下げます。</p>",
      misconception: {
        // EN (option C): Product left behind is not weighed, so the measured yield is lower.
        "2": "残った生成物は量られないので、測定した収率は低くなります。",
        // EN (option D): A side reaction uses up reactant, so less of the desired product forms: the yield is lower.
        "3": "副反応は反応物を使うので、目的の生成物は少なくなり、収率は低くなります。",
        // EN (option E): An incomplete reaction gives less product, so the yield is lower.
        "4": "反応が不完全だと生成物が少なくなるので、収率は低くなります。",
      },
    },

    // ── r2-1-q039 · numeric · challenge · SL · Reactivity 2.1.4 · 3 marks
    "r2-1-q039": {
      // EN: <p>Compound Z (<i>M</i> = 180.0 g mol<sup>−1</sup>) is made from compound A (<i>M</i> = 120.0 g mol<sup>−1</sup>) in three steps. Each step converts one mole of starting material into one mole of product. The step yields are 80.0 %, 75.0 % and 90.0 %.</p><p>Calculate the mass of Z obtained from 10.0 g of A.</p>
      stem: "<p>化合物 Z (<i>M</i> = 180.0 g mol<sup>−1</sup>) は、化合物 A (<i>M</i> = 120.0 g mol<sup>−1</sup>) から 3 ステップでつくります。どのステップでも、出発物質 1 mol から生成物 1 mol ができます。各ステップの収率は 80.0 %、75.0 %、90.0 % です。</p><p>A 10.0 g から得られる Z の質量を計算しなさい (calculate)。</p>",
      hints: [
        // EN: Overall yield = product of the step yields as decimals.
        "全体の収率 = 各ステップの収率を小数にして掛けたもの。",
        // EN: Theoretical mass of Z = (10.0 ÷ 120.0) × 180.0. Multiply by the overall yield.
        "Z の理論上の質量 = (10.0 ÷ 120.0) × 180.0。これに全体の収率を掛けます。",
      ],
      // EN: <div class="worked__math">overall yield = 0.800 × 0.750 × 0.900 = 0.540 (54.0 %)</div><div class="worked__math">theoretical: <i>n</i>(A) = 10.0 ÷ 120.0 = 0.08333 mol; <i>m</i>(Z) = 0.08333 × 180.0 = 15.0 g</div><div class="worked__math">actual <i>m</i>(Z) = 15.0 × 0.540 = <strong>8.10 g</strong></div><p>Adding the losses (100 − 20 − 25 − 10 = 45 %) is wrong: each step works on what is left from the one before.</p>
      solution: "<div class=\"worked__math\">全体の収率 = 0.800 × 0.750 × 0.900 = 0.540 (54.0 %)</div><div class=\"worked__math\">理論値：<i>n</i>(A) = 10.0 ÷ 120.0 = 0.08333 mol；<i>m</i>(Z) = 0.08333 × 180.0 = 15.0 g</div><div class=\"worked__math\">実際の <i>m</i>(Z) = 15.0 × 0.540 = <strong>8.10 g</strong></div><p>損失を足し合わせる (100 − 20 − 25 − 10 = 45 %) のは間違いです。各ステップは、前のステップの残りに対して働きます。</p>",
    },

    // ── r2-1-q040 · mcq · challenge · SL · Reactivity 2.1.4 · 2 marks
    "r2-1-q040": {
      // EN: <p>2.00 g of hydrogen reacts with 16.0 g of oxygen: <span class="chem">2H2(g) + O2(g) -> 2H2O(l)</span>. 15.3 g of water is collected.</p><p>What is the percentage yield?</p>
      stem: "<p>水素 2.00 g が酸素 16.0 g と反応します。<span class=\"chem\">2H2(g) + O2(g) -> 2H2O(l)</span>。水 15.3 g が得られました。</p><p>収率 (%) はいくつですか。</p>",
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
        "<i>n</i>(H<sub>2</sub>) = 2.00 ÷ 2.02、<i>n</i>(O<sub>2</sub>) = 16.0 ÷ 32.00。係数で割ります。",
        // EN: With hydrogen limiting, <i>n</i>(H<sub>2</sub>O) = <i>n</i>(H<sub>2</sub>).
        "水素が制限反応物なら、<i>n</i>(H<sub>2</sub>O) = <i>n</i>(H<sub>2</sub>) です。",
      ],
      // EN: <div class="worked__math"><i>n</i>(H<sub>2</sub>) = 0.9901 mol (÷ 2 = 0.4950); <i>n</i>(O<sub>2</sub>) = 0.500 mol (÷ 1 = 0.500)</div><p>H<sub>2</sub> is limiting, only just.</p><div class="worked__math">theoretical <i>m</i>(H<sub>2</sub>O) = 0.9901 × 18.02 = 17.84 g</div><div class="worked__math">percentage yield = 15.3 ÷ 17.84 × 100 = <strong>85.8 %</strong></div>
      solution: "<div class=\"worked__math\"><i>n</i>(H<sub>2</sub>) = 0.9901 mol (÷ 2 = 0.4950)；<i>n</i>(O<sub>2</sub>) = 0.500 mol (÷ 1 = 0.500)</div><p>H<sub>2</sub> が制限反応物です。ただし、わずかな差です。</p><div class=\"worked__math\">理論上の <i>m</i>(H<sub>2</sub>O) = 0.9901 × 18.02 = 17.84 g</div><div class=\"worked__math\">収率 (%) = 15.3 ÷ 17.84 × 100 = <strong>85.8 %</strong></div>",
      misconception: {
        // EN (option A): You took oxygen as limiting (0.500 mol O<sub>2</sub> → 1.000 mol H<sub>2</sub>O). Hydrogen: 0.990 mol ÷ 2 = 0.495, which is smaller, so hydrogen is limiting.
        "0": "酸素を制限反応物にしています (O<sub>2</sub> 0.500 mol → H<sub>2</sub>O 1.000 mol)。水素は 0.990 mol ÷ 2 = 0.495 でこちらのほうが小さいので、水素が制限反応物です。",
        // EN (option B): You compared with the total mass of reactants, 18.0 g. The theoretical yield must come from the limiting reactant and the mole ratio.
        "1": "反応物の質量の合計 18.0 g と比べています。理論収量は、制限反応物と物質量の比から求めなければなりません。",
        // EN (option D): The ratio is inverted: theoretical ÷ experimental.
        "3": "比が逆になっています。理論収量 ÷ 実験収量ではありません。",
      },
    },

    // ── r2-1-q041 · numeric · foundation · SL · Reactivity 2.1.5 · 1 mark
    "r2-1-q041": {
      // EN: <p>Calculate the atom economy for the production of calcium oxide by heating calcium carbonate: <span class="chem">CaCO3(s) -> CaO(s) + CO2(g)</span>.</p>
      stem: "<p>炭酸カルシウムの加熱による酸化カルシウムの製造のアトムエコノミーを計算しなさい (calculate)。<span class=\"chem\">CaCO3(s) -> CaO(s) + CO2(g)</span>。</p>",
      hints: [
        // EN: Use the atom economy equation from the data booklet.
        "データブックレットのアトムエコノミーの式を使います。",
        // EN: <i>M</i>(CaO) = 56.08 g mol<sup>−1</sup>; <i>M</i>(CaCO<sub>3</sub>) = 100.09 g mol<sup>−1</sup>.
        "<i>M</i>(CaO) = 56.08 g mol<sup>−1</sup>、<i>M</i>(CaCO<sub>3</sub>) = 100.09 g mol<sup>−1</sup>。",
      ],
      // EN: <div class="worked__math">atom economy = 56.08 ÷ 100.09 × 100 = <strong>56.0 %</strong></div><p>The rest of the mass leaves as carbon dioxide.</p>
      solution: "<div class=\"worked__math\">アトムエコノミー = 56.08 ÷ 100.09 × 100 = <strong>56.0 %</strong></div><p>残りの質量は二酸化炭素として出ていきます。</p>",
    },

    // ── r2-1-q042 · mcq · foundation · SL · Reactivity 2.1.5 · 1 mark
    "r2-1-q042": {
      // EN: <p>Which reaction has an atom economy of 100 % for the product shown first on the right?</p>
      stem: "<p>右辺の最初に示された生成物について、アトムエコノミーが 100 % になる反応はどれですか。</p>",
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
        "100 % とは、反応物の原子がすべて 1 つの生成物になるということです。",
      ],
      // EN: <p>An addition reaction has only one product, so all the reactant mass ends up in it: <strong><span class="chem">C2H4 + Br2 -> C2H4Br2</span></strong>.</p>
      solution: "<p>付加反応は生成物が 1 つしかないので、反応物の質量はすべてその生成物になります。<strong><span class=\"chem\">C2H4 + Br2 -> C2H4Br2</span></strong>。</p>",
      misconception: {
        // EN (option A): Substitution always makes a second product (here HCl), so some reactant mass is wasted.
        "0": "置換反応では、必ずもう 1 つ生成物 (ここでは HCl) ができるので、反応物の質量の一部が無駄になります。",
        // EN (option B): Elimination forms water as well as ethene, so the atom economy is below 100 %.
        "1": "脱離反応では、エテンのほかに水もできるので、アトムエコノミーは 100 % より小さくなります。",
        // EN (option D): Neutralization forms water as well as the salt.
        "3": "中和では、塩のほかに水もできます。",
      },
    },

    // ── r2-1-q043 · numeric · exam · SL · Reactivity 2.1.5 · 2 marks
    "r2-1-q043": {
      // EN: <p>Ethanol can be made by fermentation of glucose: <span class="chem">C6H12O6(aq) -> 2C2H5OH(aq) + 2CO2(g)</span>.</p><p>Calculate the atom economy for ethanol.</p>
      stem: "<p>エタノールは、グルコースの発酵でつくれます。<span class=\"chem\">C6H12O6(aq) -> 2C2H5OH(aq) + 2CO2(g)</span>。</p><p>エタノールについてのアトムエコノミーを計算しなさい (calculate)。</p>",
      hints: [
        // EN: <i>M</i>(C<sub>2</sub>H<sub>5</sub>OH) = 46.08 g mol<sup>−1</sup> and <i>M</i>(C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>) = 180.18 g mol<sup>−1</sup>.
        "<i>M</i>(C<sub>2</sub>H<sub>5</sub>OH) = 46.08 g mol<sup>−1</sup>、<i>M</i>(C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>) = 180.18 g mol<sup>−1</sup>。",
        // EN: Two moles of ethanol form: include the coefficient.
        "エタノールは 2 mol できます。係数を含めましょう。",
      ],
      // EN: <div class="worked__math">desired product = 2 × 46.08 = 92.16 g mol<sup>−1</sup></div><div class="worked__math">atom economy = 92.16 ÷ 180.18 × 100 = <strong>51.1 %</strong></div><p>Forgetting the coefficient gives 25.6 %.</p>
      solution: "<div class=\"worked__math\">目的の生成物 = 2 × 46.08 = 92.16 g mol<sup>−1</sup></div><div class=\"worked__math\">アトムエコノミー = 92.16 ÷ 180.18 × 100 = <strong>51.1 %</strong></div><p>係数を忘れると 25.6 % になります。</p>",
    },

    // ── r2-1-q044 · mcq · exam · SL · Reactivity 2.1.5 · 1 mark
    "r2-1-q044": {
      // EN: <p>What is the atom economy for iron in <span class="chem">Fe2O3(s) + 3CO(g) -> 2Fe(l) + 3CO2(g)</span>?</p><p><i>M</i>(Fe<sub>2</sub>O<sub>3</sub>) = 159.70 g mol<sup>−1</sup>, <i>M</i>(CO) = 28.01 g mol<sup>−1</sup>, <i>A</i><sub>r</sub>(Fe) = 55.85</p>
      stem: "<p><span class=\"chem\">Fe2O3(s) + 3CO(g) -> 2Fe(l) + 3CO2(g)</span> で、鉄についてのアトムエコノミーはいくつですか。</p><p><i>M</i>(Fe<sub>2</sub>O<sub>3</sub>) = 159.70 g mol<sup>−1</sup>、<i>M</i>(CO) = 28.01 g mol<sup>−1</sup>、<i>A</i><sub>r</sub>(Fe) = 55.85</p>",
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
      solution: "<div class=\"worked__math\">アトムエコノミー = (2 × 55.85) ÷ (159.70 + 3 × 28.01) × 100</div><div class=\"worked__math\">= 111.70 ÷ 243.73 × 100 = <strong>45.8 %</strong></div>",
      misconception: {
        // EN (option A): You used one Fe in the numerator. The equation makes 2 Fe.
        "0": "分子に Fe 1 個分を使っています。化学反応式では Fe が 2 個できます。",
        // EN (option B): You ignored the coefficients (one Fe, one CO). Both sides of the fraction must use the coefficients.
        "1": "係数を無視しています (Fe 1 個、CO 1 個)。分数の分子も分母も、係数を使わなければなりません。",
        // EN (option D): You left CO out of the denominator. Atom economy uses the mass of <em>all</em> reactants.
        "3": "分母に CO を入れ忘れています。アトムエコノミーには<em>すべての</em>反応物の質量を使います。",
      },
    },

    // ── r2-1-q045 · short · exam · SL · Reactivity 2.1.5 · 2 marks
    "r2-1-q045": {
      // EN: <p>Distinguish between the <strong>percentage yield</strong> and the <strong>atom economy</strong> of a reaction.</p>
      stem: "<p>反応の<strong>収率</strong>と<strong>アトムエコノミー</strong>を区別しなさい (distinguish)。</p>",
      hints: [
        // EN: Which one needs an experiment, and which needs only the equation?
        "実験が必要なのはどちらで、化学反応式だけで足りるのはどちらでしょうか。",
      ],
      // EN: <p>A reaction can have a high yield and a low atom economy (for example decomposing CaCO<sub>3</sub>: up to 100 % yield, 56.0 % atom economy), or the reverse.</p>
      solution: "<p>反応は、収率が高くてアトムエコノミーが低いこと (たとえば CaCO<sub>3</sub> の分解は、収率は最大 100 %、アトムエコノミーは 56.0 %)、またはその逆になることがあります。</p>",
      // EN: <p>Percentage yield compares the amount of product actually obtained with the theoretical maximum from the limiting reactant; it needs an experimental result. Atom economy compares the molar mass of the desired product with the total molar mass of all reactants in the balanced equation; it is calculated from the equation alone and shows how much of the reactant mass ends up as waste products, even at 100 % yield.</p>
      answer: "<p>収率 (%) は、実際に得られた生成物の量を、制限反応物から求めた理論上の最大量と比べたもので、実験の結果が必要です。アトムエコノミーは、目的の生成物のモル質量を、釣り合った化学反応式のすべての反応物のモル質量の合計と比べたもので、化学反応式だけから計算できます。収率が 100 % でも、反応物の質量のどれだけが廃棄物としての生成物になるかを示します。</p>",
      markscheme: [
        // EN: Percentage yield: experimental (actual) yield ÷ theoretical yield × 100; depends on how well the reaction and method work.
        "収率 (%)：実験収量 (実際の収量) ÷ 理論収量 × 100。反応と方法がどれだけうまくいったかによる。",
        // EN: Atom economy: molar mass of desired product ÷ total molar mass of reactants × 100; from the balanced equation only, measures the proportion of reactant atoms not wasted as by-products.
        "アトムエコノミー：目的の生成物のモル質量 ÷ 反応物のモル質量の合計 × 100。釣り合った化学反応式だけから求め、副生成物として無駄にならない反応物の原子の割合を測る。",
      ],
    },

    // ── r2-1-q046 · multi · exam · SL · Reactivity 2.1.5 · 2 marks
    "r2-1-q046": {
      // EN: <p>Which statements about atom economy are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>アトムエコノミーについて、正しい記述はどれですか。当てはまるものを<strong>すべて</strong>選びなさい。</p>",
      options: [
        // EN: A higher atom economy means less of the reactant mass ends up as unwanted products.
        "アトムエコノミーが高いほど、反応物の質量のうち不要な生成物になる分が少ない。",
        // EN: Atom economy can be calculated from the balanced equation without doing the experiment.
        "アトムエコノミーは、実験をしなくても釣り合った化学反応式から計算できる。",
        // EN: A reaction with a 100 % yield must have a 100 % atom economy.
        "収率が 100 % の反応は、アトムエコノミーも必ず 100 % になる。",
        // EN: Using a large excess of one reactant lowers the atom economy calculated from the equation.
        "一方の反応物を大量の過剰にすると、化学反応式から計算するアトムエコノミーは低くなる。",
        // EN: Addition polymerization has an atom economy of 100 %.
        "付加重合のアトムエコノミーは 100 % である。",
      ],
      hints: [
        // EN: Atom economy uses only molar masses and coefficients.
        "アトムエコノミーに使うのは、モル質量と係数だけです。",
      ],
      // EN: <p>Atom economy depends only on the balanced equation. It is 100 % when there is a single product, as in addition polymerization. It is a different measure from percentage yield.</p>
      solution: "<p>アトムエコノミーは、釣り合った化学反応式だけで決まります。付加重合のように生成物が 1 つだけのときは 100 % になります。収率とは別の尺度です。</p>",
      misconception: {
        // EN (option C): Yield and atom economy are independent. A 100 % yield of CaO from CaCO<sub>3</sub> still has an atom economy of 56.0 %.
        "2": "収率とアトムエコノミーは別のものです。CaCO<sub>3</sub> から CaO が 100 % の収率でできても、アトムエコノミーは 56.0 % のままです。",
        // EN (option D): Atom economy is calculated from the stoichiometric equation, not from the amounts actually used. (An excess does waste material, but that is not what this measure records.)
        "3": "アトムエコノミーは、実際に使った量ではなく、化学量論どおりの化学反応式から計算します。(過剰にすると材料は無駄になりますが、この尺度が記録するものではありません。)",
      },
    },

    // ── r2-1-q047 · numeric · challenge · SL · Reactivity 2.1.5 · 2 marks
    "r2-1-q047": {
      // EN: <p>Aspirin, <span class="chem">C9H8O4</span>, is made from salicylic acid and ethanoic anhydride:</p><p><span class="chem">C7H6O3 + C4H6O3 -> C9H8O4 + C2H4O2</span></p><p>Calculate the atom economy for aspirin.</p>
      stem: "<p>アスピリン <span class=\"chem\">C9H8O4</span> は、サリチル酸と無水酢酸 (ethanoic anhydride) からつくります。</p><p><span class=\"chem\">C7H6O3 + C4H6O3 -> C9H8O4 + C2H4O2</span></p><p>アスピリンについてのアトムエコノミーを計算しなさい (calculate)。</p>",
      hints: [
        // EN: Work out all three molar masses you need from the data booklet <i>A</i><sub>r</sub> values.
        "データブックレットの <i>A</i><sub>r</sub> の値から、必要な 3 つのモル質量をすべて求めます。",
        // EN: <i>M</i>(C<sub>9</sub>H<sub>8</sub>O<sub>4</sub>) = 180.17; the reactants are 138.13 and 102.10 g mol<sup>−1</sup>.
        "<i>M</i>(C<sub>9</sub>H<sub>8</sub>O<sub>4</sub>) = 180.17。反応物は 138.13 と 102.10 g mol<sup>−1</sup> です。",
      ],
      // EN: <div class="worked__math"><i>M</i>(C<sub>7</sub>H<sub>6</sub>O<sub>3</sub>) = 138.13; <i>M</i>(C<sub>4</sub>H<sub>6</sub>O<sub>3</sub>) = 102.10; <i>M</i>(C<sub>9</sub>H<sub>8</sub>O<sub>4</sub>) = 180.17 g mol<sup>−1</sup></div><div class="worked__math">atom economy = 180.17 ÷ (138.13 + 102.10) × 100 = 180.17 ÷ 240.23 × 100 = <strong>75.0 %</strong></div><p>Check: the by-product, ethanoic acid (60.06), makes up the other 25.0 %. If it can be sold, less is wasted, but the atom economy as defined does not change.</p>
      solution: "<div class=\"worked__math\"><i>M</i>(C<sub>7</sub>H<sub>6</sub>O<sub>3</sub>) = 138.13；<i>M</i>(C<sub>4</sub>H<sub>6</sub>O<sub>3</sub>) = 102.10；<i>M</i>(C<sub>9</sub>H<sub>8</sub>O<sub>4</sub>) = 180.17 g mol<sup>−1</sup></div><div class=\"worked__math\">アトムエコノミー = 180.17 ÷ (138.13 + 102.10) × 100 = 180.17 ÷ 240.23 × 100 = <strong>75.0 %</strong></div><p>確認：副生成物のエタン酸 (60.06) が、残りの 25.0 % を占めます。これを売ることができれば無駄は減りますが、定義どおりのアトムエコノミーは変わりません。</p>",
    },

    // ── r2-1-q048 · short · challenge · SL · Reactivity 2.1.5 · 2 marks
    "r2-1-q048": {
      // EN: <p>Chloroethane can be made by two routes:</p><p>Route 1: <span class="chem">C2H6 + Cl2 -> C2H5Cl + HCl</span> (yield about 90 %)</p><p>Route 2: <span class="chem">C2H4 + HCl -> C2H5Cl</span> (yield about 85 %)</p><p>Route 1 has the higher yield. Suggest, with a calculation, why route 2 may still be the greener choice.</p>
      stem: "<p>クロロエタンは、2 つの経路でつくれます。</p><p>経路 1：<span class=\"chem\">C2H6 + Cl2 -> C2H5Cl + HCl</span> (収率は約 90 %)</p><p>経路 2：<span class=\"chem\">C2H4 + HCl -> C2H5Cl</span> (収率は約 85 %)</p><p>経路 1 のほうが収率は高くなります。それでも経路 2 のほうがグリーンな選択である可能性があることを、計算を使って示しなさい (suggest)。</p>",
      hints: [
        // EN: Calculate the atom economy of each route.
        "それぞれの経路のアトムエコノミーを計算します。",
        // EN: Yield tells you how much product you get; atom economy tells you how much waste the reaction makes.
        "収率は得られる生成物の量を、アトムエコノミーは反応が出す廃棄物の量を示します。",
      ],
      // EN: <p><i>M</i>(C<sub>2</sub>H<sub>5</sub>Cl) = 64.52, <i>M</i>(C<sub>2</sub>H<sub>6</sub>) = 30.08, <i>M</i>(Cl<sub>2</sub>) = 70.90 g mol<sup>−1</sup>. Green chemistry weighs both measures, as well as energy, hazards and rate.</p>
      solution: "<p><i>M</i>(C<sub>2</sub>H<sub>5</sub>Cl) = 64.52、<i>M</i>(C<sub>2</sub>H<sub>6</sub>) = 30.08、<i>M</i>(Cl<sub>2</sub>) = 70.90 g mol<sup>−1</sup>。グリーンケミストリーは、エネルギー、危険性、反応速度に加えて、この 2 つの尺度の両方を考えます。</p>",
      // EN: <p>Atom economy of route 1 = 64.52 ÷ (30.08 + 70.90) × 100 = 63.9 %; route 2 is an addition reaction, so its atom economy is 100 %. In route 1 over a third of the reactant mass becomes HCl, a by-product that must be separated and disposed of, so route 2 wastes less material even though its yield is slightly lower.</p>
      answer: "<p>経路 1 のアトムエコノミー = 64.52 ÷ (30.08 + 70.90) × 100 = 63.9 %。経路 2 は付加反応なので、アトムエコノミーは 100 % です。経路 1 では、反応物の質量の 3 分の 1 以上が HCl になります。HCl は、分離して廃棄しなければならない副生成物です。したがって、経路 2 は収率がやや低くても、無駄になる物質が少なくなります。</p>",
      markscheme: [
        // EN: Atom economy of route 1 calculated: 63.9 % (accept 64 %); route 2 is 100 % (addition, single product).
        "経路 1 のアトムエコノミーを計算している：63.9 % (64 % も可)。経路 2 は 100 % (付加反応、生成物は 1 つ)。",
        // EN: Route 2 produces no by-product / less waste per kilogram of product, which outweighs the small difference in yield (accept: route 1 also needs the HCl by-product to be separated).
        "経路 2 は副生成物が出ない / 生成物 1 kg あたりの廃棄物が少なく、それが収率のわずかな差を上回る (経路 1 は副生成物の HCl を分離する必要もある、も可)。",
      ],
    },

    // ── r2-1-q049 · numeric · challenge · SL · Reactivity 2.1.5 · 3 marks
    "r2-1-q049": {
      // EN: <p>Titanium can be extracted from titanium(IV) chloride by either of two reactions:</p><p><span class="chem">TiCl4 + 2Mg -> Ti + 2MgCl2</span></p><p><span class="chem">TiCl4 + 4Na -> Ti + 4NaCl</span></p><p>Calculate the atom economy of the route with the <strong>higher</strong> atom economy.</p>
      stem: "<p>チタンは、塩化チタン(IV) から次の 2 つの反応のどちらかで取り出せます。</p><p><span class=\"chem\">TiCl4 + 2Mg -> Ti + 2MgCl2</span></p><p><span class=\"chem\">TiCl4 + 4Na -> Ti + 4NaCl</span></p><p>アトムエコノミーが<strong>高いほう</strong>の経路のアトムエコノミーを計算しなさい (calculate)。</p>",
      hints: [
        // EN: <i>M</i>(TiCl<sub>4</sub>) = 189.67 g mol<sup>−1</sup>; <i>A</i><sub>r</sub>: Ti 47.87, Mg 24.31, Na 22.99.
        "<i>M</i>(TiCl<sub>4</sub>) = 189.67 g mol<sup>−1</sup>。<i>A</i><sub>r</sub>：Ti 47.87、Mg 24.31、Na 22.99。",
        // EN: Denominators: 189.67 + 2(24.31) and 189.67 + 4(22.99).
        "分母：189.67 + 2(24.31) と 189.67 + 4(22.99)。",
      ],
      // EN: <div class="worked__math">Mg route: 47.87 ÷ (189.67 + 48.62) × 100 = 47.87 ÷ 238.29 × 100 = 20.1 %</div><div class="worked__math">Na route: 47.87 ÷ (189.67 + 91.96) × 100 = 47.87 ÷ 281.63 × 100 = 17.0 %</div><p>The magnesium route is higher: <strong>20.1 %</strong>. Sodium atoms are lighter, but four are needed instead of two.</p>
      solution: "<div class=\"worked__math\">Mg の経路：47.87 ÷ (189.67 + 48.62) × 100 = 47.87 ÷ 238.29 × 100 = 20.1 %</div><div class=\"worked__math\">Na の経路：47.87 ÷ (189.67 + 91.96) × 100 = 47.87 ÷ 281.63 × 100 = 17.0 %</div><p>高いのはマグネシウムの経路で、<strong>20.1 %</strong> です。ナトリウム原子のほうが軽いですが、2 個ではなく 4 個必要です。</p>",
    },

  }
});
