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
      stem: "<p>下列哪一條方程式表示丙烷的<strong>完全</strong>燃燒？</p>",
      options: [
        // EN: <span class="chem">C3H8 + 10O2 -> 3CO2 + 4H2O</span>
        "<span class=\"chem\">C3H8 + 10O2 -> 3CO2 + 4H2O</span>",
        // EN: <span class="chem">C3H8 + 3O2 -> 3CO2 + 4H2</span>
        "<span class=\"chem\">C3H8 + 3O2 -> 3CO2 + 4H2</span>",
        // EN: <span class="chem">2C3H8 + 7O2 -> 6CO + 8H2O</span>
        "<span class=\"chem\">2C3H8 + 7O2 -> 6CO + 8H2O</span>",
        // EN: <span class="chem">C3H8 + 5O2 -> 3CO2 + 4H2O</span>
        "<span class=\"chem\">C3H8 + 5O2 -> 3CO2 + 4H2O</span>",
      ],
      hints: [
        // EN: Complete combustion gives only carbon dioxide and water.
        "完全燃燒只生成二氧化碳和水。",
        // EN: Balance C, then H, then count the O atoms needed on the right and halve.
        "先配平 C，再配平 H，然後數出右邊所需的 O 原子數，再除以 2。",
      ],
      // EN: <p>3 C atoms give 3 <span class="chem">CO2</span>; 8 H atoms give 4 <span class="chem">H2O</span>.</p><div class="worked__math">O atoms on the right = 3 × 2 + 4 = 10, so 5 <span class="chem">O2</span></div><div class="worked__math"><span class="chem">C3H8 + 5O2 -> 3CO2 + 4H2O</span></div>
      solution: "<p>3 個 C 原子生成 3 <span class=\"chem\">CO2</span>；8 個 H 原子生成 4 <span class=\"chem\">H2O</span>。</p><div class=\"worked__math\">右邊的 O 原子數 = 3 × 2 + 4 = 10，所以是 5 <span class=\"chem\">O2</span></div><div class=\"worked__math\"><span class=\"chem\">C3H8 + 5O2 -> 3CO2 + 4H2O</span></div>",
      misconception: {
        // EN (option A): You counted oxygen <em>atoms</em> (10) and wrote that as the number of <span class="chem">O2</span> molecules. Each <span class="chem">O2</span> supplies two O atoms, so halve it.
        "0": "你數的是氧<em>原子</em>（10 個），並把它當作 <span class=\"chem\">O2</span> 分子的數目。每個 <span class=\"chem\">O2</span> 提供兩個 O 原子，所以要除以 2。",
        // EN (option B): The hydrogen in a fuel is oxidized to water, never released as hydrogen gas. Burning means reacting with oxygen.
        "1": "燃料中的氫會被氧化成水，絕不會變成氫氣釋出。燃燒就是與氧氣反應。",
        // EN (option C): This equation is balanced, but the carbon product is carbon monoxide. That is incomplete combustion.
        "2": "這條方程式是配平的，但含碳生成物是一氧化碳，那是不完全燃燒。",
      },
    },

    // ── r1-3-q002 · numeric · foundation · SL · Reactivity 1.3.1 · 1 mark
    "r1-3-q002": {
      // EN: <p>Pentane, <span class="chem">C5H12</span>, burns completely in oxygen. In the balanced equation with whole-number coefficients and 1 <span class="chem">C5H12</span>, what is the coefficient of <span class="chem">O2</span>?</p>
      stem: "<p>戊烷 <span class=\"chem\">C5H12</span> 在氧氣中完全燃燒。在以整數系數配平、且 <span class=\"chem\">C5H12</span> 的系數為 1 的方程式中，<span class=\"chem\">O2</span> 的系數是多少？</p>",
      hints: [
        // EN: Products: 5 <span class="chem">CO2</span> and 6 <span class="chem">H2O</span>.
        "生成物：5 <span class=\"chem\">CO2</span> 和 6 <span class=\"chem\">H2O</span>。",
        // EN: Count the O atoms on the right (5 × 2 + 6) and halve.
        "數出右邊的 O 原子數 (5 × 2 + 6)，再除以 2。",
      ],
      // EN: <div class="worked__math"><span class="chem">C5H12 + 8O2 -> 5CO2 + 6H2O</span></div><p>O atoms on the right: 10 + 6 = 16, so 8 <span class="chem">O2</span>.</p>
      solution: "<div class=\"worked__math\"><span class=\"chem\">C5H12 + 8O2 -> 5CO2 + 6H2O</span></div><p>右邊的 O 原子：10 + 6 = 16，所以是 8 <span class=\"chem\">O2</span>。</p>",
    },

    // ── r1-3-q003 · mcq · foundation · SL · Reactivity 1.3.1 · 1 mark
    "r1-3-q003": {
      // EN: <p>Which is the balanced equation for magnesium burning in oxygen?</p>
      stem: "<p>下列哪一項是鎂在氧氣中燃燒的平衡方程式？</p>",
      options: [
        // EN: <span class="chem">Mg + O2 -> MgO2</span>
        "<span class=\"chem\">Mg + O2 -> MgO2</span>",
        // EN: <span class="chem">Mg + O -> MgO</span>
        "<span class=\"chem\">Mg + O -> MgO</span>",
        // EN: <span class="chem">4Mg + O2 -> 2Mg2O</span>
        "<span class=\"chem\">4Mg + O2 -> 2Mg2O</span>",
        // EN: <span class="chem">2Mg + O2 -> 2MgO</span>
        "<span class=\"chem\">2Mg + O2 -> 2MgO</span>",
      ],
      hints: [
        // EN: Work out the formula of the oxide from the ion charges first.
        "先由離子的電荷找出氧化物的化學式。",
        // EN: <span class="chem">Mg^2+</span> and <span class="chem">O^2-</span> combine 1 : 1. Then balance the oxygen molecule.
        "<span class=\"chem\">Mg^2+</span> 和 <span class=\"chem\">O^2-</span> 以 1 : 1 結合。然後配平氧分子。",
      ],
      // EN: <p>The oxide is <span class="chem">MgO</span>. One <span class="chem">O2</span> molecule gives two oxide ions, so two Mg are needed.</p><div class="worked__math"><span class="chem">2Mg + O2 -> 2MgO</span></div>
      solution: "<p>氧化物是 <span class=\"chem\">MgO</span>。一個 <span class=\"chem\">O2</span> 分子提供兩個氧離子，所以需要兩個 Mg。</p><div class=\"worked__math\"><span class=\"chem\">2Mg + O2 -> 2MgO</span></div>",
      misconception: {
        // EN (option A): You balanced by changing the formula of the product. Magnesium oxide is <span class="chem">MgO</span> (<span class="chem">Mg^2+</span> and <span class="chem">O^2-</span>). Balance with coefficients instead.
        "0": "你改變了生成物的化學式來配平。氧化鎂是 <span class=\"chem\">MgO</span>（<span class=\"chem\">Mg^2+</span> 和 <span class=\"chem\">O^2-</span>）。應該用系數來配平。",
        // EN (option B): Oxygen exists as diatomic molecules, <span class="chem">O2</span>, not as single atoms.
        "1": "氧以雙原子分子 <span class=\"chem\">O2</span> 的形式存在，不是單個原子。",
        // EN (option C): Magnesium forms <span class="chem">Mg^2+</span> ions, so its oxide is <span class="chem">MgO</span>, not <span class="chem">Mg2O</span>. <span class="chem">Na2O</span> has this pattern because sodium forms 1+ ions.
        "2": "鎂形成 <span class=\"chem\">Mg^2+</span> 離子，所以它的氧化物是 <span class=\"chem\">MgO</span>，不是 <span class=\"chem\">Mg2O</span>。<span class=\"chem\">Na2O</span> 屬於這個模式，是因為鈉形成 1+ 離子。",
      },
    },

    // ── r1-3-q004 · mcq · exam · SL · Reactivity 1.3.1 · 1 mark
    "r1-3-q004": {
      // EN: <p>Sulfur is burned in a jar of oxygen. Which statement about the main product is correct?</p>
      stem: "<p>把硫放在一瓶氧氣中燃燒。下列哪項關於主要生成物的陳述正確？</p>",
      options: [
        // EN: It is <span class="chem">SO4^2-</span>, because sulfur forms sulfate when it burns.
        "是 <span class=\"chem\">SO4^2-</span>，因為硫燃燒時形成硫酸根。",
        // EN: It is <span class="chem">SO2</span>, a basic oxide.
        "是 <span class=\"chem\">SO2</span>，一種鹼性氧化物。",
        // EN: It is <span class="chem">H2S</span>, because sulfur reacts with water vapour in the air.
        "是 <span class=\"chem\">H2S</span>，因為硫與空氣中的水蒸氣反應。",
        // EN: It is <span class="chem">SO2</span>, an acidic oxide.
        "是 <span class=\"chem\">SO2</span>，一種酸性氧化物。",
      ],
      hints: [
        // EN: Burning an element gives its oxide.
        "元素燃燒會生成它的氧化物。",
        // EN: Is sulfur a metal or a non-metal? What kind of oxide does that give?
        "硫是金屬還是非金屬？這會生成哪一類氧化物？",
      ],
      // EN: <div class="worked__math"><span class="chem">S + O2 -> SO2</span></div><p>Sulfur dioxide is a non-metal oxide, so it is acidic. It is one cause of acid rain (Structure 3.1).</p>
      solution: "<div class=\"worked__math\"><span class=\"chem\">S + O2 -> SO2</span></div><p>二氧化硫是非金屬氧化物，所以是酸性的。它是酸雨的成因之一（Structure 3.1）。</p>",
      misconception: {
        // EN (option A): <span class="chem">SO4^2-</span> is an ion found in solutions and salts. Burning sulfur gives a covalent gas, not an ion.
        "0": "<span class=\"chem\">SO4^2-</span> 是存在於溶液和鹽中的離子。硫燃燒生成的是共價氣體，不是離子。",
        // EN (option B): Non-metal oxides are acidic; it is metal oxides that are basic. <span class="chem">SO2</span> dissolves in water to give an acidic solution.
        "1": "非金屬氧化物是酸性的，鹼性的是金屬氧化物。<span class=\"chem\">SO2</span> 溶於水會生成酸性溶液。",
        // EN (option C): Combustion is reaction with oxygen. <span class="chem">H2S</span> contains no oxygen and is not formed by burning.
        "2": "燃燒就是與氧氣反應。<span class=\"chem\">H2S</span> 不含氧，也不是燃燒生成的。",
      },
    },

    // ── r1-3-q005 · numeric · exam · SL · Reactivity 1.3.1 · 1 mark
    "r1-3-q005": {
      // EN: <p>Propan-1-ol, <span class="chem">C3H7OH</span>, burns completely. What is the <strong>sum of all the coefficients</strong> in the balanced equation written with the smallest whole numbers?</p>
      stem: "<p>丙-1-醇 <span class=\"chem\">C3H7OH</span> 完全燃燒。把方程式配平並寫成最小的整數系數時，<strong>所有系數的總和</strong>是多少？</p>",
      hints: [
        // EN: Per mole of propan-1-ol: 3 <span class="chem">CO2</span> and 4 <span class="chem">H2O</span>. The fuel brings one O atom.
        "每 mol 丙-1-醇生成 3 <span class=\"chem\">CO2</span> 和 4 <span class=\"chem\">H2O</span>。燃料本身帶有 1 個 O 原子。",
        // EN: O atoms from <span class="chem">O2</span> = 6 + 4 − 1 = 9, which is 4.5 <span class="chem">O2</span>. Double everything to clear the half.
        "由 <span class=\"chem\">O2</span> 提供的 O 原子 = 6 + 4 − 1 = 9，即 4.5 <span class=\"chem\">O2</span>。把全部系數乘以 2，去掉小數。",
      ],
      // EN: <div class="worked__math"><span class="chem">C3H7OH + 4.5O2 -> 3CO2 + 4H2O</span></div><div class="worked__math"><span class="chem">2C3H7OH + 9O2 -> 6CO2 + 8H2O</span></div><div class="worked__math">sum = 2 + 9 + 6 + 8 = <strong>25</strong></div><p>If you forget the O atom already in the fuel, you get 5 <span class="chem">O2</span> per mole, and the oxygen no longer balances (11 O atoms on the left, 10 on the right).</p>
      solution: "<div class=\"worked__math\"><span class=\"chem\">C3H7OH + 4.5O2 -> 3CO2 + 4H2O</span></div><div class=\"worked__math\"><span class=\"chem\">2C3H7OH + 9O2 -> 6CO2 + 8H2O</span></div><div class=\"worked__math\">總和 = 2 + 9 + 6 + 8 = <strong>25</strong></div><p>如果忘記燃料中本來已有的 O 原子，會得出每 mol 需要 5 <span class=\"chem\">O2</span>，而氧就不能配平（左邊 11 個 O 原子，右邊 10 個）。</p>",
    },

    // ── r1-3-q006 · order · exam · SL · Reactivity 1.3.1 · 2 marks
    "r1-3-q006": {
      // EN: <p>Put these steps in order to balance the equation for the complete combustion of an alcohol.</p>
      stem: "<p>把以下步驟按次序排列，以配平醇完全燃燒的方程式。</p>",
      options: [
        // EN: Write the formulas: alcohol + <span class="chem">O2</span> → <span class="chem">CO2</span> + <span class="chem">H2O</span>.
        "寫出化學式：醇 + <span class=\"chem\">O2</span> → <span class=\"chem\">CO2</span> + <span class=\"chem\">H2O</span>。",
        // EN: Balance carbon: one <span class="chem">CO2</span> for each C atom in the alcohol.
        "配平碳：醇中每個 C 原子對應一個 <span class=\"chem\">CO2</span>。",
        // EN: Balance hydrogen: one <span class="chem">H2O</span> for every two H atoms, including the H of the OH group.
        "配平氫：每兩個 H 原子對應一個 <span class=\"chem\">H2O</span>，包括 OH 基中的 H。",
        // EN: Count the O atoms on the right and subtract the O atom already in the alcohol.
        "數出右邊的 O 原子數，並減去醇本身已有的 O 原子。",
        // EN: Halve the remaining number of O atoms to get the coefficient of <span class="chem">O2</span>, and double everything if it is not a whole number.
        "把餘下的 O 原子數除以 2，得出 <span class=\"chem\">O2</span> 的系數；如果不是整數，就把全部系數乘以 2。",
      ],
      hints: [
        // EN: Oxygen appears in more than one place, so it is balanced last.
        "氧出現在不只一個地方，所以最後才配平。",
        // EN: You cannot work out the oxygen needed until you know how many <span class="chem">CO2</span> and <span class="chem">H2O</span> form.
        "在未知道生成多少 <span class=\"chem\">CO2</span> 和 <span class=\"chem\">H2O</span> 之前，你不能算出所需的氧。",
      ],
      // EN: <p>Formulas, then C, then H, then O (remembering the O in the fuel), then tidy the coefficients. Balancing oxygen last means you only adjust one coefficient, the one for <span class="chem">O2</span>, at the end.</p>
      solution: "<p>先寫化學式，然後配平 C，再配平 H，再配平 O（記得燃料中的 O），最後整理系數。最後才配平氧，意味着你只需在最後調整一個系數，即 <span class=\"chem\">O2</span> 的系數。</p>",
    },

    // ── r1-3-q007 · multi · exam · SL · Reactivity 1.3.1 · 1 mark
    "r1-3-q007": {
      // EN: <p>Which of these combustion equations are correctly balanced? Select <strong>all</strong> that apply.</p>
      stem: "<p>下列哪些燃燒方程式配平正確？選出<strong>所有</strong>適用的答案。</p>",
      options: [
        // EN: <span class="chem">4Na + O2 -> 2Na2O</span>
        "<span class=\"chem\">4Na + O2 -> 2Na2O</span>",
        // EN: <span class="chem">C2H5OH + 3O2 -> 2CO2 + 3H2O</span>
        "<span class=\"chem\">C2H5OH + 3O2 -> 2CO2 + 3H2O</span>",
        // EN: <span class="chem">C2H4 + 2O2 -> 2CO2 + 2H2O</span>
        "<span class=\"chem\">C2H4 + 2O2 -> 2CO2 + 2H2O</span>",
        // EN: <span class="chem">2CH3OH + 3O2 -> 2CO2 + 4H2O</span>
        "<span class=\"chem\">2CH3OH + 3O2 -> 2CO2 + 4H2O</span>",
        // EN: <span class="chem">H2 + O2 -> H2O</span>
        "<span class=\"chem\">H2 + O2 -> H2O</span>",
      ],
      hints: [
        // EN: Count every atom of each element on both sides, including the O inside the alcohols.
        "數出兩邊每種元素的所有原子，包括醇中的 O。",
        // EN: For <span class="chem">C2H4</span>: how many O atoms are in 2 <span class="chem">CO2</span> and 2 <span class="chem">H2O</span>?
        "對於 <span class=\"chem\">C2H4</span>：2 <span class=\"chem\">CO2</span> 和 2 <span class=\"chem\">H2O</span> 中有多少個 O 原子？",
      ],
      // EN: <p>Sodium: 4 Na and 2 O on each side. Ethanol: 1 + 6 = 7 O on the left, 4 + 3 = 7 on the right. Methanol: 2 + 6 = 8 O on the left, 4 + 4 = 8 on the right.</p><p>Ethene needs <span class="chem">C2H4 + 3O2 -> 2CO2 + 2H2O</span>. Hydrogen needs <span class="chem">2H2 + O2 -> 2H2O</span>.</p>
      solution: "<p>鈉：兩邊都是 4 Na 和 2 O。乙醇：左邊 1 + 6 = 7 個 O，右邊 4 + 3 = 7 個。甲醇：左邊 2 + 6 = 8 個 O，右邊 4 + 4 = 8 個。</p><p>乙烯需要 <span class=\"chem\">C2H4 + 3O2 -> 2CO2 + 2H2O</span>。氫需要 <span class=\"chem\">2H2 + O2 -> 2H2O</span>。</p>",
      misconception: {
        // EN (option C): Count the O atoms on the right: 2 × 2 + 2 = 6. That needs 3 <span class="chem">O2</span>, not 2.
        "2": "數出右邊的 O 原子：2 × 2 + 2 = 6。這需要 3 <span class=\"chem\">O2</span>，不是 2。",
        // EN (option E): The left has 2 O atoms and the right has 1. The correct equation is <span class="chem">2H2 + O2 -> 2H2O</span>.
        "4": "左邊有 2 個 O 原子，右邊有 1 個。正確的方程式是 <span class=\"chem\">2H2 + O2 -> 2H2O</span>。",
      },
    },

    // ── r1-3-q008 · short · foundation · SL · Reactivity 1.3.1 · 2 marks
    "r1-3-q008": {
      // EN: <p>Hexane, <span class="chem">C6H14</span>, is a component of petrol. Deduce the equation for its complete combustion.</p>
      stem: "<p>己烷 <span class=\"chem\">C6H14</span> 是汽油的成分之一。推斷它完全燃燒的方程式。</p>",
      hints: [
        // EN: 6 C atoms and 14 H atoms: how many <span class="chem">CO2</span> and <span class="chem">H2O</span>?
        "6 個 C 原子和 14 個 H 原子：分別生成多少個 <span class=\"chem\">CO2</span> 和 <span class=\"chem\">H2O</span>？",
        // EN: O atoms on the right = 12 + 7 = 19. Half of 19 is not a whole number; that is allowed, or double everything.
        "右邊的 O 原子 = 12 + 7 = 19。19 的一半不是整數，這是容許的，或者把全部系數乘以 2。",
      ],
      // EN: <div class="worked__math"><span class="chem">C6H14 + 9.5O2 -> 6CO2 + 7H2O</span></div><div class="worked__math"><span class="chem">2C6H14 + 19O2 -> 12CO2 + 14H2O</span></div>
      solution: "<div class=\"worked__math\"><span class=\"chem\">C6H14 + 9.5O2 -> 6CO2 + 7H2O</span></div><div class=\"worked__math\"><span class=\"chem\">2C6H14 + 19O2 -> 12CO2 + 14H2O</span></div>",
      // EN: <p><span class="chem">C6H14 + 9.5O2 -> 6CO2 + 7H2O</span>, or <span class="chem">2C6H14 + 19O2 -> 12CO2 + 14H2O</span>.</p>
      answer: "<p><span class=\"chem\">C6H14 + 9.5O2 -> 6CO2 + 7H2O</span>，或 <span class=\"chem\">2C6H14 + 19O2 -> 12CO2 + 14H2O</span>。</p>",
      markscheme: [
        // EN: Correct formulas of reactants and products: <span class="chem">C6H14</span>, <span class="chem">O2</span>, <span class="chem">CO2</span>, <span class="chem">H2O</span>.
        "反應物和生成物的化學式正確：<span class=\"chem\">C6H14</span>、<span class=\"chem\">O2</span>、<span class=\"chem\">CO2</span>、<span class=\"chem\">H2O</span>。",
        // EN: Correctly balanced (19/2 or 9.5 <span class="chem">O2</span> per <span class="chem">C6H14</span>, or doubled).
        "配平正確（每 <span class=\"chem\">C6H14</span> 對應 19/2 或 9.5 <span class=\"chem\">O2</span>，或乘以 2 後的整數系數）。",
      ],
    },

    // ── r1-3-q009 · mcq · foundation · SL · Reactivity 1.3.2 · 1 mark
    "r1-3-q009": {
      // EN: <p>A hydrocarbon burns in a <strong>limited</strong> supply of oxygen. Which list contains only substances that can be products?</p>
      stem: "<p>一種烴在<strong>有限</strong>的氧氣供應下燃燒。下列哪一列只包含可能的生成物？</p>",
      options: [
        // EN: <span class="chem">CO2</span> and <span class="chem">H2</span> only
        "只有 <span class=\"chem\">CO2</span> 和 <span class=\"chem\">H2</span>",
        // EN: <span class="chem">CO</span>, <span class="chem">C</span> and <span class="chem">H2O</span>
        "<span class=\"chem\">CO</span>、<span class=\"chem\">C</span> 和 <span class=\"chem\">H2O</span>",
        // EN: <span class="chem">CO</span>, <span class="chem">C</span> and <span class="chem">H2</span>
        "<span class=\"chem\">CO</span>、<span class=\"chem\">C</span> 和 <span class=\"chem\">H2</span>",
        // EN: <span class="chem">CO</span>, <span class="chem">H2O</span> and <span class="chem">O3</span>
        "<span class=\"chem\">CO</span>、<span class=\"chem\">H2O</span> 和 <span class=\"chem\">O3</span>",
      ],
      hints: [
        // EN: With too little oxygen, carbon is only partly oxidized. What can it become?
        "氧太少時，碳只被部分氧化。它會變成甚麼？",
        // EN: What always happens to the hydrogen atoms in a fuel?
        "燃料中的氫原子總會發生甚麼變化？",
      ],
      // EN: <p>Carbon can end up as <span class="chem">CO2</span>, <span class="chem">CO</span> or <span class="chem">C</span> (soot), depending on the oxygen available. The hydrogen always forms <span class="chem">H2O</span>.</p>
      solution: "<p>視乎可用的氧，碳可以變成 <span class=\"chem\">CO2</span>、<span class=\"chem\">CO</span> 或 <span class=\"chem\">C</span>（煙炱）。氫總會生成 <span class=\"chem\">H2O</span>。</p>",
      misconception: {
        // EN (option A): Hydrogen gas is not a combustion product. With limited oxygen, some carbon forms CO or C rather than <span class="chem">CO2</span>.
        "0": "氫氣不是燃燒生成物。氧有限時，部分碳會生成 CO 或 C，而不是 <span class=\"chem\">CO2</span>。",
        // EN (option C): Hydrogen in the fuel still forms water. Hydrogen is more easily oxidized than carbon, so it is the carbon that runs short of oxygen.
        "2": "燃料中的氫仍然生成水。氫比碳更容易被氧化，所以缺氧的是碳。",
        // EN (option D): Ozone is not made by burning fuels. You may be mixing up incomplete combustion with ozone in the upper atmosphere.
        "3": "燃燒燃料不會產生臭氧。你可能把不完全燃燒和高層大氣中的臭氧混淆了。",
      },
    },

    // ── r1-3-q010 · mcq · foundation · SL · Reactivity 1.3.2 · 1 mark
    "r1-3-q010": {
      // EN: <p>Why is carbon monoxide from a faulty gas heater dangerous to people in the room?</p>
      stem: "<p>有故障的煤氣暖爐產生的一氧化碳，為何對房間內的人有危險？</p>",
      options: [
        // EN: It binds to haemoglobin and reduces the amount of oxygen the blood can carry.
        "它與血紅蛋白結合，減少血液能運載的氧。",
        // EN: It dissolves in rain to form an acid.
        "它溶於雨水形成酸。",
        // EN: It absorbs infrared radiation and warms the room.
        "它吸收紅外輻射，使房間變暖。",
        // EN: It destroys ozone and lets ultraviolet radiation in.
        "它破壞臭氧，使紫外輻射進入。",
      ],
      hints: [
        // EN: Think about what carries oxygen around the body.
        "想想是甚麼把氧運送到全身。",
        // EN: CO is toxic because of what it does in the blood, not because of anything it does to the air.
        "CO 有毒，是因為它在血液中的作用，而不是因為它對空氣做了甚麼。",
      ],
      // EN: <p>Carbon monoxide combines with haemoglobin more strongly than oxygen does, so less oxygen is carried to the body’s cells. It is colourless and odourless, so people do not notice it.</p>
      solution: "<p>一氧化碳與血紅蛋白的結合比氧更牢固，所以運送到身體細胞的氧減少。它無色無味，所以人們察覺不到。</p>",
      misconception: {
        // EN (option B): Carbon monoxide is not an acidic oxide in this sense, and acid rain does not harm people indoors. The danger is to the blood.
        "1": "一氧化碳在這個意義上不是酸性氧化物，而且酸雨不會傷害室內的人。危險在於它對血液的影響。",
        // EN (option C): Absorbing infrared is a property of greenhouse gases. It does not explain why CO is poisonous.
        "2": "吸收紅外輻射是溫室氣體的性質，不能解釋 CO 為何有毒。",
        // EN (option D): Ozone depletion is caused by CFCs high in the atmosphere. It has nothing to do with CO in a room.
        "3": "臭氧層耗減是由高空的氯氟烴引起的，與房間內的 CO 無關。",
      },
    },

    // ── r1-3-q011 · numeric · exam · SL · Reactivity 1.3.2 · 1 mark
    "r1-3-q011": {
      // EN: <p>Butane, <span class="chem">C4H10</span>, burns in a limited supply of air, and the only carbon product is carbon monoxide. How many moles of <span class="chem">O2</span> react with 1 mol of butane?</p>
      stem: "<p>丁烷 <span class=\"chem\">C4H10</span> 在有限的空氣供應下燃燒，唯一的含碳生成物是一氧化碳。1 mol 丁烷與多少 mol 的 <span class=\"chem\">O2</span> 反應？</p>",
      hints: [
        // EN: Products: 4 CO and 5 <span class="chem">H2O</span>.
        "生成物：4 CO 和 5 <span class=\"chem\">H2O</span>。",
        // EN: Count the O atoms in the products and halve.
        "數出生成物中的 O 原子數，再除以 2。",
      ],
      // EN: <div class="worked__math"><span class="chem">C4H10 + 4.5O2 -> 4CO + 5H2O</span></div><p>O atoms on the right: 4 + 5 = 9, so 4.5 mol of <span class="chem">O2</span> (or <span class="chem">2C4H10 + 9O2 -> 8CO + 10H2O</span>). Complete combustion would need 6.5 mol.</p>
      solution: "<div class=\"worked__math\"><span class=\"chem\">C4H10 + 4.5O2 -> 4CO + 5H2O</span></div><p>右邊的 O 原子：4 + 5 = 9，所以是 4.5 mol 的 <span class=\"chem\">O2</span>（或 <span class=\"chem\">2C4H10 + 9O2 -> 8CO + 10H2O</span>）。完全燃燒需要 6.5 mol。</p>",
    },

    // ── r1-3-q012 · mcq · exam · SL · Reactivity 1.3.2 · 1 mark
    "r1-3-q012": {
      // EN: <p>Which equation shows the incomplete combustion of ethanol in which the only carbon product is carbon (soot)?</p>
      stem: "<p>下列哪一條方程式表示乙醇的不完全燃燒，而且唯一的含碳生成物是碳（煙炱）？</p>",
      options: [
        // EN: <span class="chem">C2H5OH + 2O2 -> 2CO + 3H2O</span>
        "<span class=\"chem\">C2H5OH + 2O2 -> 2CO + 3H2O</span>",
        // EN: <span class="chem">C2H5OH + O2 -> 2C + 3H2O</span>
        "<span class=\"chem\">C2H5OH + O2 -> 2C + 3H2O</span>",
        // EN: <span class="chem">C2H5OH + 1.5O2 -> 2C + 3H2O</span>
        "<span class=\"chem\">C2H5OH + 1.5O2 -> 2C + 3H2O</span>",
        // EN: <span class="chem">C2H5OH -> 2C + 2H2 + H2O</span>
        "<span class=\"chem\">C2H5OH -> 2C + 2H2 + H2O</span>",
      ],
      hints: [
        // EN: 2 C and 3 <span class="chem">H2O</span> on the right. How many O atoms is that?
        "右邊有 2 C 和 3 <span class=\"chem\">H2O</span>。那是多少個 O 原子？",
        // EN: Subtract the O atom in <span class="chem">C2H5OH</span> before you work out the <span class="chem">O2</span>.
        "在求 <span class=\"chem\">O2</span> 之前，先減去 <span class=\"chem\">C2H5OH</span> 中的 O 原子。",
      ],
      // EN: <div class="worked__math">O atoms on the right = 3; O in ethanol = 1; needed from <span class="chem">O2</span> = 2</div><div class="worked__math"><span class="chem">C2H5OH + O2 -> 2C + 3H2O</span></div>
      solution: "<div class=\"worked__math\">右邊的 O 原子數 = 3；乙醇中的 O = 1；需要由 <span class=\"chem\">O2</span> 提供 = 2</div><div class=\"worked__math\"><span class=\"chem\">C2H5OH + O2 -> 2C + 3H2O</span></div>",
      misconception: {
        // EN (option A): This is balanced, but the carbon product is carbon monoxide, not carbon.
        "0": "這條方程式是配平的，但含碳生成物是一氧化碳，不是碳。",
        // EN (option C): You forgot the O atom already in the ethanol. The right side has 3 O atoms; the fuel brings 1, so only 2 O atoms (one <span class="chem">O2</span>) are needed.
        "2": "你忘記了乙醇中本來已有的 O 原子。右邊有 3 個 O 原子；燃料提供 1 個，所以只需要 2 個 O 原子（一個 <span class=\"chem\">O2</span>）。",
        // EN (option D): With no oxygen this is not combustion at all, and hydrogen gas is not a product of burning.
        "3": "沒有氧的話，這根本不是燃燒，而且氫氣也不是燃燒的生成物。",
      },
    },

    // ── r1-3-q013 · short · exam · SL · Reactivity 1.3.2 · 2 marks
    "r1-3-q013": {
      // EN: <p>Outline <strong>two</strong> harmful effects of the incomplete combustion of a fuel in a home heating boiler.</p>
      stem: "<p>概述家居暖氣鍋爐中燃料不完全燃燒的<strong>兩種</strong>有害影響。</p>",
      hints: [
        // EN: Name the two products that form instead of <span class="chem">CO2</span>.
        "寫出取代 <span class=\"chem\">CO2</span> 而生成的兩種生成物。",
        // EN: For each, say what harm it does. Be specific: “toxic because …”.
        "對每一種，說明它造成甚麼傷害。要具體：「有毒，因為……」。",
      ],
      // EN: <p>Any two of: carbon monoxide poisoning (binds haemoglobin); soot particles harming the lungs or blocking and blackening the boiler; less energy released, so more fuel used. “It pollutes” alone does not score.</p>
      solution: "<p>以下任何兩項：一氧化碳中毒（與血紅蛋白結合）；煙炱粒子損害肺部，或堵塞並弄黑鍋爐；釋出的能量較少，所以用掉更多燃料。只寫「污染」不得分。</p>",
      // EN: <p>Carbon monoxide is produced, which is toxic: it binds to haemoglobin and reduces the oxygen carried in the blood. Soot (carbon particles) is produced, which can be breathed in and damage the lungs, and which blackens and blocks the boiler. Less energy is released per gram of fuel, so fuel is wasted.</p>
      answer: "<p>會產生一氧化碳，它有毒：它與血紅蛋白結合，減少血液運載的氧。會產生煙炱（碳粒），可被吸入並損害肺部，也會弄黑並堵塞鍋爐。每克燃料釋出的能量較少，所以浪費燃料。</p>",
      markscheme: [
        // EN: CO is toxic / binds to haemoglobin / reduces oxygen transport in the blood.
        "CO 有毒／與血紅蛋白結合／減少血液中氧的運送。",
        // EN: Soot / carbon particulates cause respiratory problems / blacken surfaces / reduce efficiency of the boiler.
        "煙炱／碳微粒引致呼吸問題／弄黑表面／降低鍋爐的效率。",
        // EN: Less energy released per unit of fuel / fuel wasted (accept as one of the two effects).
        "每單位燃料釋出的能量較少／浪費燃料（可接受作為兩項影響之一）。",
      ],
    },

    // ── r1-3-q014 · multi · exam · SL · Reactivity 1.3.2 · 1 mark
    "r1-3-q014": {
      // EN: <p>Which conditions make incomplete combustion <strong>more</strong> likely? Select <strong>all</strong> that apply.</p>
      stem: "<p>哪些情況會令不完全燃燒<strong>更</strong>可能發生？選出<strong>所有</strong>適用的答案。</p>",
      options: [
        // EN: Closing the air hole of a Bunsen burner.
        "關閉本生燈的空氣孔。",
        // EN: Burning a fuel whose molecules contain a high proportion of carbon compared with hydrogen.
        "燃燒碳與氫的比例很高的燃料。",
        // EN: Burning methane with a large excess of air.
        "在大量過剩空氣下燃燒甲烷。",
        // EN: Burning a solid fuel such as coal in a closed stove with little ventilation.
        "在通風很差的密閉爐中燃燒煤等固體燃料。",
        // EN: Burning hydrogen gas in a limited supply of air.
        "在有限的空氣供應下燃燒氫氣。",
      ],
      hints: [
        // EN: Incomplete combustion happens when the carbon in a fuel does not get enough oxygen.
        "燃料中的碳得不到足夠的氧時，就會發生不完全燃燒。",
        // EN: Think about the oxygen supply, and about how much carbon the fuel has to oxidize.
        "想想氧氣的供應量，以及燃料有多少碳要氧化。",
      ],
      // EN: <p>Less oxygen (closed air hole, poor ventilation) and more carbon to oxidize (fuels rich in carbon, such as coal or long-chain hydrocarbons) both favour CO and soot. Hydrogen has no carbon, so it cannot burn “incompletely” in this sense.</p>
      solution: "<p>氧較少（空氣孔關閉、通風差）和要氧化的碳較多（富含碳的燃料，例如煤或長鏈烴），都有利於生成 CO 和煙炱。氫不含碳，所以在這個意義上不會「不完全」燃燒。</p>",
      misconception: {
        // EN (option C): Excess air supplies more than enough oxygen, which favours complete combustion.
        "2": "過量空氣提供的氧綽綽有餘，這有利於完全燃燒。",
        // EN (option E): Hydrogen contains no carbon, so it cannot form CO or soot. Its only combustion product is water.
        "4": "氫不含碳，所以不會生成 CO 或煙炱。它唯一的燃燒生成物是水。",
      },
    },

    // ── r1-3-q015 · numeric · challenge · SL · Reactivity 1.3.2 · 2 marks
    "r1-3-q015": {
      // EN: <p>Use these given enthalpy changes:</p><p><span class="chem">C3H8(g) + 5O2(g) -> 3CO2(g) + 4H2O(l)</span> &nbsp; Δ<i>H</i> = −2219 <span class="unit">kJ mol-1</span></p><p><span class="chem">CO(g) + 0.5O2(g) -> CO2(g)</span> &nbsp; Δ<i>H</i> = −283 <span class="unit">kJ mol-1</span></p><p>Calculate Δ<i>H</i>, in <span class="unit">kJ mol-1</span>, for the incomplete combustion <span class="chem">C3H8(g) + 3.5O2(g) -> 3CO(g) + 4H2O(l)</span>.</p>
      stem: "<p>使用以下已知的焓變：</p><p><span class=\"chem\">C3H8(g) + 5O2(g) -> 3CO2(g) + 4H2O(l)</span> &nbsp; Δ<i>H</i> = −2219 <span class=\"unit\">kJ mol-1</span></p><p><span class=\"chem\">CO(g) + 0.5O2(g) -> CO2(g)</span> &nbsp; Δ<i>H</i> = −283 <span class=\"unit\">kJ mol-1</span></p><p>計算不完全燃燒 <span class=\"chem\">C3H8(g) + 3.5O2(g) -> 3CO(g) + 4H2O(l)</span> 的 Δ<i>H</i>，單位為 <span class=\"unit\">kJ mol-1</span>。</p>",
      hints: [
        // EN: Hess’s law: go from propane to <span class="chem">CO2</span> (first equation), then turn 3 <span class="chem">CO2</span> back into 3 CO.
        "赫斯定律：由丙烷變成 <span class=\"chem\">CO2</span>（第一條方程式），再把 3 <span class=\"chem\">CO2</span> 變回 3 CO。",
        // EN: Reverse the second equation and multiply it by 3: Δ<i>H</i> = 3 × (+283).
        "把第二條方程式反轉並乘以 3：Δ<i>H</i> = 3 × (+283)。",
      ],
      // EN: <div class="worked__math">Δ<i>H</i> = −2219 + 3 × (+283)</div><div class="worked__math">Δ<i>H</i> = −2219 + 849 = <strong>−1370 <span class="unit">kJ mol-1</span></strong></div><p>So burning propane only to CO releases 1370 kJ instead of 2219 kJ per mole: about 38% of the energy is wasted. Named slips: −3068 (added 3 × −283 instead of reversing), −1936 (did not multiply by 3).</p>
      solution: "<div class=\"worked__math\">Δ<i>H</i> = −2219 + 3 × (+283)</div><div class=\"worked__math\">Δ<i>H</i> = −2219 + 849 = <strong>−1370 <span class=\"unit\">kJ mol-1</span></strong></div><p>所以丙烷只燃燒成 CO，每 mol 釋出 1370 kJ，而不是 2219 kJ：約 38% 的能量被浪費。常見的錯誤：−3068（加上 3 × −283，而沒有反轉）、−1936（沒有乘以 3）。</p>",
    },

    // ── r1-3-q016 · short · challenge · SL · Reactivity 1.3.2 · 3 marks
    "r1-3-q016": {
      // EN: <p>A student measures the enthalpy of combustion of hexane with a spirit burner under a copper can of water. The flame is yellow and a black deposit forms on the bottom of the can.</p><p>Explain how these observations help to account for the measured value being much less exothermic than the data booklet value.</p>
      stem: "<p>一名學生用銅罐裝水，在酒精燈下量度己烷的燃燒焓。火焰呈黃色，罐底出現黑色沉積物。</p><p>解釋這些觀察如何有助說明量度值為何比數據手冊的數值少放熱得多。</p>",
      hints: [
        // EN: What is the black deposit, and what does it tell you about the oxygen supply?
        "黑色沉積物是甚麼？它顯示氧氣的供應情況如何？",
        // EN: Which process is the booklet value for? And what does a layer of soot do to heat flowing into the can?
        "手冊的數值是針對哪個過程？而一層煙炱對流入罐中的熱量有甚麼影響？",
      ],
      // EN: <p>Link each observation to the energy. Incomplete combustion releases less energy than complete combustion (the definition of Δ<i>H</i><sub>c</sub> assumes complete combustion), and soot is a poor conductor of heat. The other usual reason, heat lost to the surroundings, is not what these observations show.</p>
      solution: "<p>把每項觀察與能量連繫起來。不完全燃燒釋出的能量比完全燃燒少（Δ<i>H</i><sub>c</sub> 的定義假設為完全燃燒），而煙炱是不良的熱導體。另一個常見原因，即熱量散失到周圍，並不是這些觀察所顯示的。</p>",
      // EN: <p>The yellow flame and black deposit (soot, carbon) show that combustion is incomplete. Some carbon forms C or CO instead of CO<sub>2</sub>, so less energy is released per mole of hexane than in complete combustion, which the booklet value refers to. The soot layer also insulates the can, so less of the heat that is released reaches the water. Both make the temperature rise, and so the calculated |Δ<i>H</i>|, too small.</p>
      answer: "<p>黃色火焰和黑色沉積物（煙炱，即碳）顯示燃燒不完全。部分碳變成 C 或 CO，而不是 CO<sub>2</sub>，所以每 mol 己烷釋出的能量比手冊數值所指的完全燃燒少。煙炱層還使罐子隔熱，令釋出的熱量只有較少部分到達水。兩者都使溫度上升幅度偏小，因而令計算所得的 |Δ<i>H</i>| 偏小。</p>",
      markscheme: [
        // EN: Black deposit / yellow flame shows incomplete combustion (carbon / soot, and probably CO, formed).
        "黑色沉積物／黃色火焰顯示燃燒不完全（生成碳／煙炱，可能還有 CO）。",
        // EN: Less energy released per mole of fuel than for complete combustion, which the booklet ΔHc refers to.
        "每 mol 燃料釋出的能量比完全燃燒少，而手冊的 ΔHc 是指完全燃燒。",
        // EN: Soot on the can reduces heat transfer to the water / so ΔT and calculated ΔH are smaller in magnitude.
        "罐上的煙炱減少傳到水的熱量／所以 ΔT 和計算所得的 ΔH 的數值較小。",
      ],
    },

    // ── r1-3-q017 · mcq · foundation · SL · Reactivity 1.3.3 · 1 mark
    "r1-3-q017": {
      // EN: <p>Which of these is <strong>not</strong> a fossil fuel?</p>
      stem: "<p>下列哪一項<strong>不是</strong>化石燃料？</p>",
      options: [
        // EN: coal
        "煤",
        // EN: natural gas
        "天然氣",
        // EN: crude oil
        "原油",
        // EN: ethanol made by fermenting sugar cane
        "由甘蔗發酵製成的乙醇",
      ],
      hints: [
        // EN: The three fossil fuels named in the guide are coal, crude oil and natural gas.
        "課程指引提到的三種化石燃料是煤、原油和天然氣。",
        // EN: How long ago was the carbon in each fuel taken from the air?
        "每種燃料中的碳是多久以前從空氣中取得的？",
      ],
      // EN: <p>Ethanol from sugar cane is a biofuel: the carbon was fixed by photosynthesis within the last year or so. Fossil fuels formed over millions of years.</p>
      solution: "<p>由甘蔗製成的乙醇是生物燃料：其中的碳是在大約最近一年內經光合作用固定的。化石燃料則是經數百萬年形成的。</p>",
      misconception: {
        // EN (option A): Coal formed from plant remains over millions of years, so it is a fossil fuel.
        "0": "煤是由植物遺骸經數百萬年形成的，所以是化石燃料。",
        // EN (option B): Natural gas (mostly methane) formed underground over millions of years, so it is a fossil fuel.
        "1": "天然氣（主要是甲烷）在地下經數百萬年形成，所以是化石燃料。",
        // EN (option C): Crude oil formed from marine organisms over millions of years, so it is a fossil fuel.
        "2": "原油是由海洋生物經數百萬年形成的，所以是化石燃料。",
      },
    },

    // ── r1-3-q018 · numeric · foundation · SL · Reactivity 1.3.3 · 1 mark
    "r1-3-q018": {
      // EN: <p>Methane has <i>ΔH</i><sub>c</sub> = −891 <span class="unit">kJ mol-1</span>. Calculate the energy released, in <span class="unit">kJ g-1</span>, when 1 g of methane burns completely. (<i>A</i><sub>r</sub>: C 12.01, H 1.01)</p>
      stem: "<p>甲烷的 <i>ΔH</i><sub>c</sub> = −891 <span class=\"unit\">kJ mol-1</span>。計算 1 g 甲烷完全燃燒時釋出的能量，單位為 <span class=\"unit\">kJ g-1</span>。(<i>A</i><sub>r</sub>：C 12.01，H 1.01)</p>",
      hints: [
        // EN: Find the molar mass of <span class="chem">CH4</span>.
        "求 <span class=\"chem\">CH4</span> 的摩爾質量。",
        // EN: Divide the energy per mole by the mass per mole: 891 ÷ 16.05.
        "把每摩爾的能量除以每摩爾的質量：891 ÷ 16.05。",
      ],
      // EN: <div class="worked__math"><i>M</i>(CH<sub>4</sub>) = 12.01 + 4(1.01) = 16.05 <span class="unit">g mol-1</span></div><div class="worked__math">energy per gram = 891 ÷ 16.05 = <strong>55.5 <span class="unit">kJ g-1</span></strong></div><p>Named slip: 891 × 16.05 = 14 300 has units kJ g mol<sup>−2</sup>, which makes no sense. Check the units cancel to kJ g<sup>−1</sup>.</p>
      solution: "<div class=\"worked__math\"><i>M</i>(CH<sub>4</sub>) = 12.01 + 4(1.01) = 16.05 <span class=\"unit\">g mol-1</span></div><div class=\"worked__math\">每克能量 = 891 ÷ 16.05 = <strong>55.5 <span class=\"unit\">kJ g-1</span></strong></div><p>常見的錯誤：891 × 16.05 = 14 300，單位是 kJ g mol<sup>−2</sup>，毫無意義。要檢查單位能否約簡為 kJ g<sup>−1</sup>。</p>",
    },

    // ── r1-3-q019 · mcq · foundation · SL · Reactivity 1.3.3 · 1 mark
    "r1-3-q019": {
      // EN: <p>Which statement best describes how carbon dioxide contributes to the greenhouse effect?</p>
      stem: "<p>下列哪項陳述最能描述二氧化碳如何造成溫室效應？</p>",
      options: [
        // EN: It absorbs ultraviolet radiation from the Sun before it reaches the Earth.
        "它在太陽的紫外輻射到達地球之前把它吸收。",
        // EN: It absorbs infrared radiation emitted by the Earth’s surface and re-emits some of it back towards the surface.
        "它吸收地球表面放出的紅外輻射，並把其中一部分重新射回地表。",
        // EN: It destroys ozone, so more radiation reaches the surface.
        "它破壞臭氧，使更多輻射到達地表。",
        // EN: It reflects visible sunlight back down to the Earth.
        "它把可見的陽光反射回地球。",
      ],
      hints: [
        // EN: The Sun’s light warms the surface. In what form does the warm surface give off energy?
        "太陽光使地表變暖。溫暖的地表以哪種形式放出能量？",
        // EN: Greenhouse gases absorb that radiation on its way out.
        "溫室氣體會在這種輻射向外傳播時把它吸收。",
      ],
      // EN: <p>The surface emits infrared radiation. CO<sub>2</sub> absorbs some of it and re-emits it in all directions, including back to the surface, so the lower atmosphere is warmer. More CO<sub>2</sub> means more infrared absorbed.</p>
      solution: "<p>地表放出紅外輻射。CO<sub>2</sub> 吸收其中一部分，並向四面八方重新發射，包括射回地表，所以低層大氣較暖。CO<sub>2</sub> 越多，吸收的紅外輻射就越多。</p>",
      misconception: {
        // EN (option A): Absorbing UV on the way in is what ozone does. The greenhouse effect is about infrared radiation leaving the warm surface.
        "0": "在紫外輻射進入時把它吸收的是臭氧。溫室效應講的是溫暖地表放出的紅外輻射。",
        // EN (option C): That is ozone depletion, caused by CFCs. It is a different problem from the greenhouse effect.
        "2": "那是臭氧層耗減，由氯氟烴引起，與溫室效應是不同的問題。",
        // EN (option D): Visible sunlight passes through CO<sub>2</sub>. What CO<sub>2</sub> absorbs is the infrared given off by the surface.
        "3": "可見的陽光會穿過 CO<sub>2</sub>。CO<sub>2</sub> 吸收的是地表放出的紅外輻射。",
      },
    },

    // ── r1-3-q020 · numeric · exam · SL · Reactivity 1.3.3 · 2 marks
    "r1-3-q020": {
      // EN: <p>Propane, <span class="chem">C3H8</span>, has <i>ΔH</i><sub>c</sub> = −2219 <span class="unit">kJ mol-1</span>. Calculate the mass of <span class="chem">CO2</span>, in g, released for every 1000 kJ of energy when propane burns completely. (<i>M</i>(CO<sub>2</sub>) = 44.01 <span class="unit">g mol-1</span>)</p>
      stem: "<p>丙烷 <span class=\"chem\">C3H8</span> 的 <i>ΔH</i><sub>c</sub> = −2219 <span class=\"unit\">kJ mol-1</span>。計算丙烷完全燃燒時，每釋出 1000 kJ 能量所釋出的 <span class=\"chem\">CO2</span> 質量，單位為 g。(<i>M</i>(CO<sub>2</sub>) = 44.01 <span class=\"unit\">g mol-1</span>)</p>",
      hints: [
        // EN: Write the complete combustion equation. How many moles of <span class="chem">CO2</span> come from 1 mol of propane?
        "寫出完全燃燒的方程式。1 mol 丙烷生成多少 mol 的 <span class=\"chem\">CO2</span>？",
        // EN: 3 × 44.01 g of CO<sub>2</sub> come with 2219 kJ. Scale to 1000 kJ.
        "3 × 44.01 g 的 CO<sub>2</sub> 伴隨着 2219 kJ。按比例換算至 1000 kJ。",
      ],
      // EN: <div class="worked__math"><span class="chem">C3H8 + 5O2 -> 3CO2 + 4H2O</span></div><div class="worked__math">mass of CO<sub>2</sub> per mol of propane = 3 × 44.01 = 132.03 g</div><div class="worked__math">per 1000 kJ = 132.03 × 1000 ÷ 2219 = <strong>59.5 g</strong></div><p>Named slip: 19.8 g uses 1 mol of CO<sub>2</sub> per mole of propane instead of 3.</p>
      solution: "<div class=\"worked__math\"><span class=\"chem\">C3H8 + 5O2 -> 3CO2 + 4H2O</span></div><div class=\"worked__math\">每 mol 丙烷生成的 CO<sub>2</sub> 質量 = 3 × 44.01 = 132.03 g</div><div class=\"worked__math\">每 1000 kJ = 132.03 × 1000 ÷ 2219 = <strong>59.5 g</strong></div><p>常見的錯誤：19.8 g 是把每 mol 丙烷生成 CO<sub>2</sub> 的量當作 1 mol，而不是 3 mol。</p>",
    },

    // ── r1-3-q021 · mcq · exam · SL · Reactivity 1.3.3 · 1 mark
    "r1-3-q021": {
      // EN: <p>Given enthalpies of combustion (<span class="unit">kJ mol-1</span>): methane <span class="chem">CH4</span> −891; octane <span class="chem">C8H18</span> −5470; carbon <span class="chem">C</span> −394; ethanol <span class="chem">C2H5OH</span> −1367.</p><p>Which fuel releases the <strong>least</strong> carbon dioxide for each kJ of energy released?</p>
      stem: "<p>已知燃燒焓（<span class=\"unit\">kJ mol-1</span>）：甲烷 <span class=\"chem\">CH4</span> −891；辛烷 <span class=\"chem\">C8H18</span> −5470；碳 <span class=\"chem\">C</span> −394；乙醇 <span class=\"chem\">C2H5OH</span> −1367。</p><p>哪一種燃料每釋出 1 kJ 能量，釋出的二氧化碳<strong>最少</strong>？</p>",
      options: [
        // EN: methane
        "甲烷",
        // EN: octane
        "辛烷",
        // EN: carbon
        "碳",
        // EN: ethanol
        "乙醇",
      ],
      hints: [
        // EN: For each fuel, divide the moles of CO<sub>2</sub> formed per mole of fuel by the energy released per mole.
        "對每種燃料，把每 mol 燃料生成的 CO<sub>2</sub> 的物質的量，除以每 mol 釋出的能量。",
        // EN: Methane: 1 ÷ 891. Octane: 8 ÷ 5470. Carbon: 1 ÷ 394. Ethanol: 2 ÷ 1367.
        "甲烷：1 ÷ 891。辛烷：8 ÷ 5470。碳：1 ÷ 394。乙醇：2 ÷ 1367。",
      ],
      // EN: <div class="worked__math">CH<sub>4</sub>: 1 ÷ 891 = 1.12 × 10<sup>−3</sup> mol kJ<sup>−1</sup></div><div class="worked__math">C<sub>8</sub>H<sub>18</sub>: 8 ÷ 5470 = 1.46 × 10<sup>−3</sup> mol kJ<sup>−1</sup></div><div class="worked__math">C: 1 ÷ 394 = 2.54 × 10<sup>−3</sup> mol kJ<sup>−1</sup></div><div class="worked__math">C<sub>2</sub>H<sub>5</sub>OH: 2 ÷ 1367 = 1.46 × 10<sup>−3</sup> mol kJ<sup>−1</sup></div><p>Methane releases the least CO<sub>2</sub> per kJ, because it has the most hydrogen per carbon atom.</p>
      solution: "<div class=\"worked__math\">CH<sub>4</sub>：1 ÷ 891 = 1.12 × 10<sup>−3</sup> mol kJ<sup>−1</sup></div><div class=\"worked__math\">C<sub>8</sub>H<sub>18</sub>：8 ÷ 5470 = 1.46 × 10<sup>−3</sup> mol kJ<sup>−1</sup></div><div class=\"worked__math\">C：1 ÷ 394 = 2.54 × 10<sup>−3</sup> mol kJ<sup>−1</sup></div><div class=\"worked__math\">C<sub>2</sub>H<sub>5</sub>OH：2 ÷ 1367 = 1.46 × 10<sup>−3</sup> mol kJ<sup>−1</sup></div><p>甲烷每 kJ 釋出的 CO<sub>2</sub> 最少，因為它每個碳原子配的氫最多。</p>",
      misconception: {
        // EN (option B): Octane has the largest Δ<i>H</i><sub>c</sub> per mole, but it also makes 8 mol of CO<sub>2</sub> per mole: 8 ÷ 5470 = 1.46 × 10<sup>−3</sup> mol kJ<sup>−1</sup>, more than methane.
        "1": "辛烷每 mol 的 Δ<i>H</i><sub>c</sub> 最大，但它每 mol 也生成 8 mol CO<sub>2</sub>：8 ÷ 5470 = 1.46 × 10<sup>−3</sup> mol kJ<sup>−1</sup>，比甲烷多。",
        // EN (option C): Carbon gives 1 mol of CO<sub>2</sub> for only 394 kJ: the <em>most</em> CO<sub>2</sub> per kJ of these fuels.
        "2": "碳每 394 kJ 就生成 1 mol CO<sub>2</sub>：是這些燃料中每 kJ 釋出 CO<sub>2</sub> <em>最多</em>的。",
        // EN (option D): Ethanol is a biofuel, but burning it still releases CO<sub>2</sub>: 2 ÷ 1367 = 1.46 × 10<sup>−3</sup> mol kJ<sup>−1</sup>, more than methane.
        "3": "乙醇是生物燃料，但燃燒時仍會釋出 CO<sub>2</sub>：2 ÷ 1367 = 1.46 × 10<sup>−3</sup> mol kJ<sup>−1</sup>，比甲烷多。",
      },
    },

    // ── r1-3-q022 · short · exam · SL · Reactivity 1.3.3 · 4 marks
    "r1-3-q022": {
      // EN: <p>A country is deciding whether to build a new power station that burns coal or one that burns natural gas.</p><p>Evaluate the two fuels for this purpose.</p>
      stem: "<p>一個國家正在決定新建的發電廠應該燃燒煤還是燃燒天然氣。</p><p>就這個用途評價這兩種燃料。</p>",
      hints: [
        // EN: Compare CO<sub>2</sub> per unit of energy, incomplete combustion, and other pollutants.
        "比較單位能量的 CO<sub>2</sub>、不完全燃燒，以及其他污染物。",
        // EN: “Evaluate” needs strengths and limitations of each, and a conclusion.
        "「評價」需要寫出每種燃料的長處和限制，以及一個結論。",
      ],
      // EN: <p>Any four points from the markscheme. A top answer uses a number (CO<sub>2</sub> per MJ or energy per gram), covers both fuels on both sides, and ends with a reasoned judgement.</p>
      solution: "<p>評分標準中任何四點。優秀的答案會用到數值（每 MJ 的 CO<sub>2</sub> 或每克能量），兩種燃料的正反兩面都涵蓋，並以有理據的判斷作結。</p>",
      // EN: <p>Natural gas releases less CO<sub>2</sub> per unit of energy (about 49 g MJ<sup>−1</sup> against about 112 g MJ<sup>−1</sup> for carbon), so it adds less to the enhanced greenhouse effect. It burns more completely (less CO and soot) and contains little sulfur, so less <span class="chem">SO2</span> and acid rain. It releases more energy per gram. However, gas reserves may be smaller or must be imported; leaks of unburned methane are a strong greenhouse gas; and gas needs pipelines or liquefaction. Coal has large reserves, is cheap and easy to store, but releases the most CO<sub>2</sub> per unit of energy, plus SO<sub>2</sub>, soot and ash, and mining damages land. On balance, gas is the better choice for the environment, although it is still a non-renewable fossil fuel that releases CO<sub>2</sub>.</p>
      answer: "<p>天然氣每單位能量釋出的 CO<sub>2</sub> 較少（約 49 g MJ<sup>−1</sup>，而碳約為 112 g MJ<sup>−1</sup>），所以對增強溫室效應的影響較小。它燃燒得較完全（CO 和煙炱較少），含硫也很少，所以 <span class=\"chem\">SO2</span> 和酸雨較少。它每克釋出的能量也較多。不過，天然氣的儲量可能較少，或要靠進口；未燃燒就洩漏的甲烷是強力溫室氣體；而且天然氣需要管道或液化。煤的儲量大、價格便宜、容易儲存，但每單位能量釋出的 CO<sub>2</sub> 最多，還有 SO<sub>2</sub>、煙炱和灰燼，而且採煤會破壞土地。整體而言，就環境而言天然氣是較好的選擇，雖然它仍是會釋出 CO<sub>2</sub> 的不可再生化石燃料。</p>",
      markscheme: [
        // EN: Natural gas releases less CO₂ per unit of energy than coal (methane has more H per C).
        "天然氣每單位能量釋出的 CO₂ 比煤少（甲烷每個 C 配的 H 較多）。",
        // EN: Coal burns incompletely more easily / produces more soot and CO; and/or coal releases SO₂ (acid rain) and ash.
        "煤較容易不完全燃燒／產生較多煙炱和 CO；及／或煤釋出 SO₂（酸雨）和灰燼。",
        // EN: An advantage of coal: large reserves / cheap / easy to store and transport as a solid.
        "煤的一項優點：儲量大／便宜／固體，容易儲存和運輸。",
        // EN: A disadvantage of gas: methane leaks are a greenhouse gas / needs pipelines or liquefaction / supply security. Both non-renewable.
        "天然氣的一項缺點：甲烷洩漏是溫室氣體／需要管道或液化／供應保障。兩者都是不可再生的。",
        // EN: A judgement (for example: gas is less harmful, but both add CO₂).
        "一個判斷（例如：天然氣的危害較小，但兩者都增加 CO₂）。",
      ],
    },

    // ── r1-3-q023 · multi · exam · SL · Reactivity 1.3.3 · 1 mark
    "r1-3-q023": {
      // EN: <p>Which statements about crude oil and the fuels made from it are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>下列哪些關於原油及由它製成的燃料的陳述正確？選出<strong>所有</strong>適用的答案。</p>",
      options: [
        // EN: Crude oil is a mixture of hydrocarbons.
        "原油是烴的混合物。",
        // EN: Crude oil is renewable, because it is still forming today.
        "原油是可再生的，因為今天仍在形成。",
        // EN: Liquid fuels made from it, such as petrol, are easy to transport and store.
        "由它製成的液體燃料（例如汽油）容易運輸和儲存。",
        // EN: When its fuels burn completely, the products are carbon dioxide and water.
        "它的燃料完全燃燒時，生成物是二氧化碳和水。",
        // EN: Fuels from crude oil can never contain sulfur compounds.
        "由原油製成的燃料絕不會含有硫化合物。",
      ],
      hints: [
        // EN: Renewable means replaced as fast as it is used.
        "可再生是指補充的速度和使用的速度一樣快。",
        // EN: Crude oil formed from living things, which contain more elements than just C and H.
        "原油由生物形成，而生物所含的元素不只有 C 和 H。",
      ],
      // EN: <p>Crude oil is a hydrocarbon mixture; its liquid fuels are convenient to store and move; complete combustion gives CO<sub>2</sub> and H<sub>2</sub>O. It is non-renewable and can contain sulfur.</p>
      solution: "<p>原油是烴的混合物；它的液體燃料便於儲存和運送；完全燃燒生成 CO<sub>2</sub> 和 H<sub>2</sub>O。它是不可再生的，而且可以含有硫。</p>",
      misconception: {
        // EN (option B): It forms over millions of years, far slower than we use it, so it is non-renewable.
        "1": "它經數百萬年形成，速度遠比我們使用的速度慢，所以是不可再生的。",
        // EN (option E): Crude oil can contain sulfur compounds; burning them releases sulfur dioxide unless the sulfur is removed first.
        "4": "原油可以含有硫化合物；除非先除去硫，否則燃燒時會釋出二氧化硫。",
      },
    },

    // ── r1-3-q024 · numeric · exam · SL · Reactivity 1.3.3 · 2 marks
    "r1-3-q024": {
      // EN: <p>Calculate the mass of carbon dioxide, in kg, produced when 1.00 kg of octane, <span class="chem">C8H18</span>, burns completely. (<i>A</i><sub>r</sub>: C 12.01, H 1.01, O 16.00)</p>
      stem: "<p>計算 1.00 kg 辛烷 <span class=\"chem\">C8H18</span> 完全燃燒時產生的二氧化碳質量，單位為 kg。(<i>A</i><sub>r</sub>：C 12.01，H 1.01，O 16.00)</p>",
      hints: [
        // EN: Find the amount of octane in 1000 g. <i>M</i>(C<sub>8</sub>H<sub>18</sub>) = 114.26 <span class="unit">g mol-1</span>.
        "求 1000 g 中辛烷的物質的量。<i>M</i>(C<sub>8</sub>H<sub>18</sub>) = 114.26 <span class=\"unit\">g mol-1</span>。",
        // EN: Each mole of octane gives 8 mol of <span class="chem">CO2</span> (44.01 <span class="unit">g mol-1</span>).
        "每 mol 辛烷生成 8 mol 的 <span class=\"chem\">CO2</span>（44.01 <span class=\"unit\">g mol-1</span>）。",
      ],
      // EN: <div class="worked__math"><i>n</i>(C<sub>8</sub>H<sub>18</sub>) = 1000 g ÷ 114.26 <span class="unit">g mol-1</span> = 8.7520 mol</div><div class="worked__math"><i>n</i>(CO<sub>2</sub>) = 8 × 8.7520 = 70.016 mol</div><div class="worked__math"><i>m</i>(CO<sub>2</sub>) = 70.016 × 44.01 = 3081 g = <strong>3.08 kg</strong></div><p>The CO<sub>2</sub> weighs about three times as much as the fuel, because each C atom (12) picks up two O atoms (32).</p>
      solution: "<div class=\"worked__math\"><i>n</i>(C<sub>8</sub>H<sub>18</sub>) = 1000 g ÷ 114.26 <span class=\"unit\">g mol-1</span> = 8.7520 mol</div><div class=\"worked__math\"><i>n</i>(CO<sub>2</sub>) = 8 × 8.7520 = 70.016 mol</div><div class=\"worked__math\"><i>m</i>(CO<sub>2</sub>) = 70.016 × 44.01 = 3081 g = <strong>3.08 kg</strong></div><p>CO<sub>2</sub> 的質量約是燃料的三倍，因為每個 C 原子 (12) 結合了兩個 O 原子 (32)。</p>",
    },

    // ── r1-3-q025 · numeric · challenge · SL · Reactivity 1.3.3 · 2 marks
    "r1-3-q025": {
      // EN: <p>Treat coal as pure carbon (<i>ΔH</i><sub>c</sub> = −394 <span class="unit">kJ mol-1</span>) and natural gas as methane (<i>ΔH</i><sub>c</sub> = −891 <span class="unit">kJ mol-1</span>).</p><p>A power station switches from coal to natural gas and keeps its energy output the same. By what factor does the mass of CO<sub>2</sub> it releases <strong>decrease</strong>? (That is, CO<sub>2</sub> from coal ÷ CO<sub>2</sub> from gas.)</p>
      stem: "<p>把煤當作純碳（<i>ΔH</i><sub>c</sub> = −394 <span class=\"unit\">kJ mol-1</span>），把天然氣當作甲烷（<i>ΔH</i><sub>c</sub> = −891 <span class=\"unit\">kJ mol-1</span>）。</p><p>一座發電廠由用煤改為用天然氣，而能量輸出保持不變。它釋出的 CO<sub>2</sub> 質量<strong>減少</strong>為原來的多少分之一？（即燃煤的 CO<sub>2</sub> ÷ 燃氣的 CO<sub>2</sub>。）</p>",
      hints: [
        // EN: Both fuels give 1 mol of CO<sub>2</sub> per mole burned. So compare the moles of fuel needed for the same energy.
        "兩種燃料每燃燒 1 mol 都生成 1 mol CO<sub>2</sub>。所以比較在相同能量下所需燃料的物質的量。",
        // EN: For 1 kJ: coal needs 1/394 mol, methane needs 1/891 mol. Divide.
        "每 1 kJ：煤需要 1/394 mol，甲烷需要 1/891 mol。相除。",
      ],
      // EN: <div class="worked__math">mol CO<sub>2</sub> per kJ: coal 1 ÷ 394; methane 1 ÷ 891</div><div class="worked__math">factor = (1 ÷ 394) ÷ (1 ÷ 891) = 891 ÷ 394 = <strong>2.26</strong></div><p>The CO<sub>2</sub> released falls to less than half. Named slip: 394 ÷ 891 = 0.442 is the fraction remaining, not the factor of decrease.</p>
      solution: "<div class=\"worked__math\">每 kJ 的 CO<sub>2</sub> mol 數：煤 1 ÷ 394；甲烷 1 ÷ 891</div><div class=\"worked__math\">倍數 = (1 ÷ 394) ÷ (1 ÷ 891) = 891 ÷ 394 = <strong>2.26</strong></div><p>釋出的 CO<sub>2</sub> 減至不到一半。常見的錯誤：394 ÷ 891 = 0.442 是剩下的分數，不是減少的倍數。</p>",
    },

    // ── r1-3-q026 · short · challenge · SL · Reactivity 1.3.3 · 3 marks
    "r1-3-q026": {
      // EN: <p>Methane releases 55.5 <span class="unit">kJ g-1</span> and octane 47.9 <span class="unit">kJ g-1</span> when they burn completely. Yet most cars run on petrol (mainly octane-like hydrocarbons), not on methane.</p><p>Suggest reasons for this, and state one environmental advantage methane would have.</p>
      stem: "<p>甲烷完全燃燒時釋出 55.5 <span class=\"unit\">kJ g-1</span>，辛烷則釋出 47.9 <span class=\"unit\">kJ g-1</span>。但大部分汽車使用汽油（主要是與辛烷類似的烴），而不是甲烷。</p><p>提出這樣做的原因，並指出甲烷的一項環境優點。</p>",
      hints: [
        // EN: Energy per gram is not the only thing that matters in a vehicle. What about the space the fuel takes up?
        "在車輛上，每克能量不是唯一重要的因素。燃料佔用的空間又如何？",
        // EN: What state is each fuel in at room temperature? How does that affect energy per dm<sup>3</sup>?
        "兩種燃料在室溫下各是甚麼狀態？這對每 dm<sup>3</sup> 的能量有何影響？",
      ],
      // EN: <p>Energy per volume matters for a vehicle with a limited tank. A gas has a tiny density at normal pressure, so its energy per dm<sup>3</sup> is about a thousand times smaller than a liquid’s. Methane’s advantage is environmental: less CO<sub>2</sub> per MJ (49 against 64 g MJ<sup>−1</sup>) and cleaner burning.</p>
      solution: "<p>對油箱容量有限的車輛來說，每單位體積的能量很重要。氣體在常壓下的密度很低，所以每 dm<sup>3</sup> 的能量比液體少約一千倍。甲烷的優點在於環境方面：每 MJ 的 CO<sub>2</sub> 較少（49 對 64 g MJ<sup>−1</sup>），燃燒也較清潔。</p>",
      // EN: <p>Methane is a gas at room temperature, so one dm<sup>3</sup> holds very little mass and therefore little energy (about 36 kJ dm<sup>−3</sup> at 298 K and 100 kPa, against about 34 000 kJ dm<sup>−3</sup> for liquid octane). A car would need a very large tank, or the gas must be compressed in heavy high-pressure tanks. Liquids are easy to pump, store and carry, and the supply network for petrol already exists. Advantage of methane: it releases less CO<sub>2</sub> per unit of energy (more H per C) and burns more completely, giving less CO and soot.</p>
      answer: "<p>甲烷在室溫下是氣體，所以每 dm<sup>3</sup> 的質量很小，能量也很少（在 298 K 和 100 kPa 下約為 36 kJ dm<sup>−3</sup>，而液態辛烷約為 34 000 kJ dm<sup>−3</sup>）。汽車需要非常大的油箱，或者要把氣體壓縮在笨重的高壓罐中。液體容易泵送、儲存和運載，而且汽油的供應網絡已經存在。甲烷的優點：它每單位能量釋出的 CO<sub>2</sub> 較少（每個 C 配的 H 較多），燃燒也較完全，產生的 CO 和煙炱較少。</p>",
      markscheme: [
        // EN: Methane is a gas / has a low density, so little energy per unit volume.
        "甲烷是氣體／密度低，所以每單位體積的能量少。",
        // EN: It would need large tanks or compression / liquefaction (heavy pressure tanks, safety); liquids are easy to store, pump and transport / existing infrastructure.
        "需要大油箱或要壓縮／液化（笨重的壓力罐、安全問題）；液體容易儲存、泵送和運輸／已有現成的基建。",
        // EN: Methane releases less CO₂ per kJ / burns more completely (less CO or soot).
        "甲烷每 kJ 釋出的 CO₂ 較少／燃燒較完全（CO 或煙炱較少）。",
      ],
    },

    // ── r1-3-q027 · order · exam · SL · Reactivity 1.3.3 · 1 mark
    "r1-3-q027": {
      // EN: <p>Given <i>ΔH</i><sub>c</sub> values (<span class="unit">kJ mol-1</span>): <span class="chem">CH4</span> −891, <span class="chem">C3H8</span> −2219, <span class="chem">C8H18</span> −5470, <span class="chem">C</span> −394.</p><p>Put the fuels in order of the mass of CO<sub>2</sub> released per kJ of energy, <strong>smallest first</strong>.</p>
      stem: "<p>已知 <i>ΔH</i><sub>c</sub> 值（<span class=\"unit\">kJ mol-1</span>）：<span class=\"chem\">CH4</span> −891，<span class=\"chem\">C3H8</span> −2219，<span class=\"chem\">C8H18</span> −5470，<span class=\"chem\">C</span> −394。</p><p>把這些燃料按每 kJ 能量釋出的 CO<sub>2</sub> 質量排列，<strong>由小至大</strong>。</p>",
      options: [
        // EN: methane, <span class="chem">CH4</span>
        "甲烷 <span class=\"chem\">CH4</span>",
        // EN: propane, <span class="chem">C3H8</span>
        "丙烷 <span class=\"chem\">C3H8</span>",
        // EN: octane, <span class="chem">C8H18</span>
        "辛烷 <span class=\"chem\">C8H18</span>",
        // EN: carbon (as a model of coal), <span class="chem">C</span>
        "碳（作為煤的模型） <span class=\"chem\">C</span>",
      ],
      hints: [
        // EN: Work out mol CO<sub>2</sub> ÷ energy released for each fuel.
        "對每種燃料，算出 CO<sub>2</sub> 的 mol 數 ÷ 釋出的能量。",
        // EN: Methane 1/891, propane 3/2219, octane 8/5470, carbon 1/394.
        "甲烷 1/891，丙烷 3/2219，辛烷 8/5470，碳 1/394。",
      ],
      // EN: <div class="worked__math">CH<sub>4</sub> 1.12, C<sub>3</sub>H<sub>8</sub> 1.35, C<sub>8</sub>H<sub>18</sub> 1.46, C 2.54 (× 10<sup>−3</sup> mol CO<sub>2</sub> kJ<sup>−1</sup>)</div><p>As the ratio of H to C falls (4, 2.67, 2.25, 0), the CO<sub>2</sub> per kJ rises.</p>
      solution: "<div class=\"worked__math\">CH<sub>4</sub> 1.12，C<sub>3</sub>H<sub>8</sub> 1.35，C<sub>8</sub>H<sub>18</sub> 1.46，C 2.54 (× 10<sup>−3</sup> mol CO<sub>2</sub> kJ<sup>−1</sup>)</div><p>隨着 H 與 C 的比值下降 (4、2.67、2.25、0)，每 kJ 的 CO<sub>2</sub> 就上升。</p>",
    },

    // ── r1-3-q043 · numeric · foundation · SL · Reactivity 1.3.3 · 1 mark
    "r1-3-q043": {
      // EN: <p>Ethanol has <i>ΔH</i><sub>c</sub> = −1367 <span class="unit">kJ mol-1</span> and <i>M</i> = 46.08 <span class="unit">g mol-1</span>. Calculate the energy released per gram of ethanol.</p>
      stem: "<p>乙醇的 <i>ΔH</i><sub>c</sub> = −1367 <span class=\"unit\">kJ mol-1</span>，<i>M</i> = 46.08 <span class=\"unit\">g mol-1</span>。計算每克乙醇釋出的能量。</p>",
      hints: [
        // EN: Energy per gram = energy per mole ÷ mass per mole.
        "每克能量 = 每摩爾能量 ÷ 每摩爾質量。",
        // EN: 1367 ÷ 46.08.
        "1367 ÷ 46.08。",
      ],
      // EN: <div class="worked__math">energy per gram = 1367 ÷ 46.08 = <strong>29.7 <span class="unit">kJ g-1</span></strong></div><p>Less than octane (47.9 <span class="unit">kJ g-1</span>): ethanol already contains oxygen, so it is partly oxidized before it burns.</p>
      solution: "<div class=\"worked__math\">每克能量 = 1367 ÷ 46.08 = <strong>29.7 <span class=\"unit\">kJ g-1</span></strong></div><p>比辛烷 (47.9 <span class=\"unit\">kJ g-1</span>) 少：乙醇本身已含有氧，所以燃燒前已經部分氧化。</p>",
    },

    // ── r1-3-q028 · mcq · foundation · SL · Reactivity 1.3.4 · 1 mark
    "r1-3-q028": {
      // EN: <p>Which is the balanced equation for photosynthesis?</p>
      stem: "<p>下列哪一項是光合作用的平衡方程式？</p>",
      options: [
        // EN: <span class="chem">6CO2 + 6H2O -> C6H12O6 + 6O2</span>
        "<span class=\"chem\">6CO2 + 6H2O -> C6H12O6 + 6O2</span>",
        // EN: <span class="chem">6CO + 6H2O -> C6H12O6 + 3O2</span>
        "<span class=\"chem\">6CO + 6H2O -> C6H12O6 + 3O2</span>",
        // EN: <span class="chem">C6H12O6 + 6O2 -> 6CO2 + 6H2O</span>
        "<span class=\"chem\">C6H12O6 + 6O2 -> 6CO2 + 6H2O</span>",
        // EN: <span class="chem">6CO2 + 6H2O -> C6H12O6 + 3O2</span>
        "<span class=\"chem\">6CO2 + 6H2O -> C6H12O6 + 3O2</span>",
      ],
      hints: [
        // EN: Plants take in carbon dioxide and water and release oxygen.
        "植物吸入二氧化碳和水，並釋出氧。",
        // EN: Check that the oxygen atoms balance.
        "檢查氧原子是否配平。",
      ],
      // EN: <div class="worked__math"><span class="chem">6CO2 + 6H2O -> C6H12O6 + 6O2</span></div><p>Light energy is absorbed: photosynthesis is endothermic.</p>
      solution: "<div class=\"worked__math\"><span class=\"chem\">6CO2 + 6H2O -> C6H12O6 + 6O2</span></div><p>吸收了光能：光合作用是吸熱的。</p>",
      misconception: {
        // EN (option B): Plants fix carbon dioxide, not carbon monoxide. The reactants of photosynthesis are <span class="chem">CO2</span> and <span class="chem">H2O</span>.
        "1": "植物固定的是二氧化碳，不是一氧化碳。光合作用的反應物是 <span class=\"chem\">CO2</span> 和 <span class=\"chem\">H2O</span>。",
        // EN (option C): This is the reverse: respiration (or the combustion of glucose). Photosynthesis uses carbon dioxide and water.
        "2": "這是逆反應：呼吸作用（或葡萄糖的燃燒）。光合作用使用二氧化碳和水。",
        // EN (option D): Count the O atoms: 12 + 6 = 18 on the left, but 6 + 6 = 12 on the right. Six <span class="chem">O2</span> are released.
        "3": "數一數 O 原子：左邊有 12 + 6 = 18 個，右邊只有 6 + 6 = 12 個。釋出的是六個 <span class=\"chem\">O2</span>。",
      },
    },

    // ── r1-3-q029 · mcq · foundation · SL · Reactivity 1.3.4 · 1 mark
    "r1-3-q029": {
      // EN: <p>What is meant by a <strong>renewable</strong> energy source?</p>
      stem: "<p><strong>可再生</strong>能源是甚麼意思？</p>",
      options: [
        // EN: A source that is replaced naturally at least as fast as it is used.
        "天然補充的速度至少與使用速度一樣快的能源。",
        // EN: A source that produces no carbon dioxide.
        "不產生二氧化碳的能源。",
        // EN: Any fuel that was originally made by living things.
        "任何原本由生物製成的燃料。",
        // EN: A fuel whose combustion products can be collected and burned again.
        "燃燒生成物可以收集起來再次燃燒的燃料。",
      ],
      hints: [
        // EN: Think about the timescale: can it be replaced within a human lifetime?
        "想想時間尺度：能在人的一生之內補充嗎？",
        // EN: Coal formed from plants. Is it renewable?
        "煤由植物形成。它是可再生的嗎？",
      ],
      // EN: <p>A renewable source is replenished at the rate it is used (or faster). Biofuels qualify because a new crop fixes carbon in months or years; fossil fuels took millions of years.</p>
      solution: "<p>可再生能源以與使用相同（或更快）的速度得到補充。生物燃料符合條件，因為新的農作物在數個月或數年內就能固定碳；化石燃料則花了數百萬年。</p>",
      misconception: {
        // EN (option B): Renewable is about supply, not emissions. Burning a biofuel releases CO<sub>2</sub>, yet it is renewable.
        "1": "可再生與供應有關，與排放無關。燃燒生物燃料會釋出 CO<sub>2</sub>，但它是可再生的。",
        // EN (option C): Coal and crude oil came from living things, but they are non-renewable: they took millions of years to form.
        "2": "煤和原油來自生物，但它們是不可再生的：它們花了數百萬年才形成。",
        // EN (option D): Combustion products (<span class="chem">CO2</span>, <span class="chem">H2O</span>) cannot be burned again; they are fully oxidized.
        "3": "燃燒生成物 (<span class=\"chem\">CO2</span>、<span class=\"chem\">H2O</span>) 不能再次燃燒，它們已完全氧化。",
      },
    },

    // ── r1-3-q030 · multi · foundation · SL · Reactivity 1.3.4 · 1 mark
    "r1-3-q030": {
      // EN: <p>Which of these are biofuels? Select <strong>all</strong> that apply.</p>
      stem: "<p>下列哪些是生物燃料？選出<strong>所有</strong>適用的答案。</p>",
      options: [
        // EN: ethanol made by fermenting sugar from maize
        "由玉米的糖發酵製成的乙醇",
        // EN: biodiesel made from used cooking oil
        "由廢食油製成的生物柴油",
        // EN: methane (biogas) from rotting animal manure
        "由腐爛的動物糞便產生的甲烷（沼氣）",
        // EN: methane (natural gas) from an underground gas field
        "來自地下氣田的甲烷（天然氣）",
        // EN: coal
        "煤",
      ],
      hints: [
        // EN: A biofuel comes from carbon fixed by photosynthesis over a short time.
        "生物燃料來自在短時間內經光合作用固定的碳。",
        // EN: Methane appears twice. Where did each sample come from?
        "甲烷出現了兩次。每個樣本來自哪裏？",
      ],
      // EN: <p>Bioethanol, biodiesel and biogas come from recent biological material. Natural gas and coal are fossil fuels, even though natural gas is the same compound as biogas.</p>
      solution: "<p>生物乙醇、生物柴油和沼氣來自近期的生物物質。天然氣和煤是化石燃料，儘管天然氣與沼氣是同一種化合物。</p>",
      misconception: {
        // EN (option D): The same compound can be a biofuel or a fossil fuel. Natural gas was formed over millions of years, so it is a fossil fuel.
        "3": "同一種化合物既可以是生物燃料，也可以是化石燃料。天然氣經數百萬年形成，所以是化石燃料。",
        // EN (option E): Coal formed from ancient plants over millions of years: a fossil fuel, not a biofuel.
        "4": "煤由遠古植物經數百萬年形成：是化石燃料，不是生物燃料。",
      },
    },

    // ── r1-3-q031 · short · exam · SL · Reactivity 1.3.4 · 3 marks
    "r1-3-q031": {
      // EN: <p>An advertisement says: “Our bioethanol is carbon neutral.”</p><p>Evaluate this claim.</p>
      stem: "<p>一則廣告說：「我們的生物乙醇是碳中和的。」</p><p>評價這個說法。</p>",
      hints: [
        // EN: Where did the carbon in the ethanol come from?
        "乙醇中的碳來自哪裏？",
        // EN: What else has to happen, and use energy, before the ethanol reaches a fuel tank?
        "乙醇進入油箱之前，還要經過哪些使用能量的步驟？",
      ],
      // EN: <p>Give both sides and conclude. The theoretical cycle balances; the real process uses fossil energy.</p>
      solution: "<p>兩面都寫，然後下結論。理論上的循環是平衡的；實際的過程卻使用化石能源。</p>",
      // EN: <p>For: the carbon in bioethanol was taken from the atmosphere by photosynthesis recently, so the CO<sub>2</sub> released by fermentation and combustion (2 + 4 = 6 mol per mol of glucose) equals the CO<sub>2</sub> absorbed (6 mol). Against: growing, harvesting, fertilizing, transporting and distilling use energy, mostly from fossil fuels, so there is a net release of CO<sub>2</sub>; clearing land for crops can also release stored carbon. So the claim is not strictly true: bioethanol has lower net emissions than petrol but is not fully carbon neutral.</p>
      answer: "<p>支持：生物乙醇中的碳是不久前經光合作用從大氣中取得的，所以發酵和燃燒釋出的 CO<sub>2</sub>（每 mol 葡萄糖 2 + 4 = 6 mol）等於吸收的 CO<sub>2</sub>（6 mol）。反對：種植、收割、施肥、運輸和蒸餾都要使用能量，而這些能量大多來自化石燃料，所以有 CO<sub>2</sub> 淨釋出；為種植農作物而開墾土地，也可能釋出儲存的碳。因此這個說法並不嚴格正確：生物乙醇的淨排放量比汽油低，但並不完全是碳中和。</p>",
      markscheme: [
        // EN: CO₂ released on burning (and fermentation) was absorbed by photosynthesis recently / equal amounts in theory.
        "燃燒（和發酵）時釋出的 CO₂ 是不久前經光合作用吸收的／理論上兩者相等。",
        // EN: Energy for farming / fertilizer / transport / distillation usually comes from fossil fuels, releasing extra CO₂ (or land clearing releases CO₂).
        "耕作／肥料／運輸／蒸餾所用的能量通常來自化石燃料，釋出額外的 CO₂（或開墾土地釋出 CO₂）。",
        // EN: Judgement: lower net CO₂ than fossil fuels but not completely carbon neutral.
        "判斷：淨 CO₂ 比化石燃料低，但並非完全碳中和。",
      ],
    },

    // ── r1-3-q032 · numeric · exam · SL · Reactivity 1.3.4 · 1 mark
    "r1-3-q032": {
      // EN: <p>1 mol of glucose made by photosynthesis is fermented: <span class="chem">C6H12O6 -> 2C2H5OH + 2CO2</span>. All the ethanol is then burned completely.</p><p>What is the <strong>total</strong> amount of CO<sub>2</sub>, in mol, released by the fermentation and the combustion together?</p>
      stem: "<p>1 mol 由光合作用製成的葡萄糖進行發酵：<span class=\"chem\">C6H12O6 -> 2C2H5OH + 2CO2</span>。然後所有乙醇都完全燃燒。</p><p>發酵和燃燒合計釋出的 CO<sub>2</sub> <strong>總</strong>物質的量是多少 mol？</p>",
      hints: [
        // EN: Fermentation releases 2 mol of CO<sub>2</sub>. How many moles of ethanol are there to burn?
        "發酵釋出 2 mol CO<sub>2</sub>。有多少 mol 乙醇要燃燒？",
        // EN: Each <span class="chem">C2H5OH</span> has 2 C atoms, so it gives 2 <span class="chem">CO2</span> when it burns.
        "每個 <span class=\"chem\">C2H5OH</span> 有 2 個 C 原子，所以燃燒時生成 2 <span class=\"chem\">CO2</span>。",
      ],
      // EN: <div class="worked__math">fermentation: 2 mol CO<sub>2</sub></div><div class="worked__math">combustion: 2 mol C<sub>2</sub>H<sub>5</sub>OH × 2 = 4 mol CO<sub>2</sub></div><div class="worked__math">total = <strong>6 mol</strong></div><p>This matches the 6 mol of CO<sub>2</sub> absorbed by photosynthesis to make 1 mol of glucose: the basis of the “carbon neutral” idea.</p>
      solution: "<div class=\"worked__math\">發酵：2 mol CO<sub>2</sub></div><div class=\"worked__math\">燃燒：2 mol C<sub>2</sub>H<sub>5</sub>OH × 2 = 4 mol CO<sub>2</sub></div><div class=\"worked__math\">合計 = <strong>6 mol</strong></div><p>這與光合作用製成 1 mol 葡萄糖所吸收的 6 mol CO<sub>2</sub> 相符：這就是「碳中和」概念的基礎。</p>",
    },

    // ── r1-3-q033 · mcq · exam · SL · Reactivity 1.3.4 · 1 mark
    "r1-3-q033": {
      // EN: <p>Both coal and wood come from plants. Why is wood classed as a renewable fuel but coal is not?</p>
      stem: "<p>煤和木材都來自植物。為甚麼木材被歸類為可再生燃料，而煤不是？</p>",
      options: [
        // EN: Wood releases no carbon dioxide when it burns.
        "木材燃燒時不釋出二氧化碳。",
        // EN: The carbon in wood was fixed by photosynthesis over a short time, and new trees can be grown within a human lifetime.
        "木材中的碳是在短時間內經光合作用固定的，而且新的樹木可以在人的一生之內長成。",
        // EN: Wood has a higher energy per gram than coal.
        "木材每克的能量比煤高。",
        // EN: Coal contains sulfur but wood does not.
        "煤含有硫，木材則沒有。",
      ],
      hints: [
        // EN: Renewable is about the timescale of replacement.
        "可再生與補充所需的時間尺度有關。",
        // EN: How long does it take to grow a tree? To make coal?
        "種一棵樹要多久？形成煤要多久？",
      ],
      // EN: <p>The difference is time. Trees fix carbon from the air in years or decades and can be replanted; coal took millions of years to form and cannot be replaced on a human timescale.</p>
      solution: "<p>分別在於時間。樹木在數年或數十年內從空氣中固定碳，而且可以重新種植；煤要經數百萬年才能形成，在人的時間尺度上不能補充。</p>",
      misconception: {
        // EN (option A): Wood releases CO<sub>2</sub> when it burns. “Renewable” is about how fast the source is replaced.
        "0": "木材燃燒時會釋出 CO<sub>2</sub>。「可再生」是指能源補充的速度有多快。",
        // EN (option C): Energy per gram has nothing to do with being renewable (and wood is in fact lower than coal).
        "2": "每克能量與是否可再生無關（而且木材其實比煤低）。",
        // EN (option D): Sulfur content affects pollution, not whether a fuel is renewable.
        "3": "含硫量影響的是污染，不是燃料是否可再生。",
      },
    },

    // ── r1-3-q034 · multi · challenge · SL · Reactivity 1.3.4 · 1 mark
    "r1-3-q034": {
      // EN: <p>Which statements are valid <strong>disadvantages</strong> of replacing petrol with bioethanol? Select <strong>all</strong> that apply.</p>
      stem: "<p>下列哪些是以生物乙醇代替汽油的有效<strong>缺點</strong>？選出<strong>所有</strong>適用的答案。</p>",
      options: [
        // EN: Land used to grow fuel crops cannot be used to grow food.
        "用來種植燃料作物的土地不能用來種糧食。",
        // EN: Fertilizers, farm machinery and distillation use energy, often from fossil fuels.
        "肥料、農業機械和蒸餾都要使用能量，而這些能量往往來自化石燃料。",
        // EN: Ethanol releases less energy per gram than octane, so more fuel must be burned for the same distance.
        "乙醇每克釋出的能量比辛烷少，所以行駛相同距離要燃燒更多燃料。",
        // EN: Burning ethanol releases about twice as much CO<sub>2</sub> per MJ as burning octane.
        "乙醇燃燒時每 MJ 釋出的 CO<sub>2</sub> 約是辛烷的兩倍。",
        // EN: Ethanol cannot be blended with petrol.
        "乙醇不能與汽油混合。",
      ],
      hints: [
        // EN: Think about land, energy used in production, and energy per gram.
        "想想土地、生產過程所用的能量，以及每克能量。",
        // EN: Ethanol: 2 mol CO<sub>2</sub> for 1367 kJ. Octane: 8 mol CO<sub>2</sub> for 5470 kJ. Compare.
        "乙醇：1367 kJ 生成 2 mol CO<sub>2</sub>。辛烷：5470 kJ 生成 8 mol CO<sub>2</sub>。比較一下。",
      ],
      // EN: <div class="worked__math">CO<sub>2</sub> per MJ: ethanol 2 × 44.01 × 1000 ÷ 1367 = 64.4 g; octane 8 × 44.01 × 1000 ÷ 5470 = 64.4 g</div><p>Food against fuel, fossil energy in production, and lower energy per gram (29.7 against 47.9 kJ g<sup>−1</sup>) are real disadvantages.</p>
      solution: "<div class=\"worked__math\">每 MJ 的 CO<sub>2</sub>：乙醇 2 × 44.01 × 1000 ÷ 1367 = 64.4 g；辛烷 8 × 44.01 × 1000 ÷ 5470 = 64.4 g</div><p>糧食與燃料之爭、生產中使用化石能源，以及每克能量較低（29.7 對 47.9 kJ g<sup>−1</sup>），都是真正的缺點。</p>",
      misconception: {
        // EN (option D): Using the given data, the two are almost identical: about 64.4 g of CO<sub>2</sub> per MJ for each. The real difference is that ethanol’s carbon was recently in the air.
        "3": "根據所給的數據，兩者幾乎相同：每 MJ 各約 64.4 g CO<sub>2</sub>。真正的分別是乙醇中的碳不久前還在空氣中。",
        // EN (option E): Ethanol is commonly blended with petrol (for example 10% ethanol) and used in existing engines.
        "4": "乙醇通常與汽油混合（例如 10% 乙醇），並用於現有的引擎。",
      },
    },

    // ── r1-3-q035 · mcq · foundation · SL · Reactivity 1.3.5 · 1 mark
    "r1-3-q035": {
      // EN: <p>A hydrogen fuel cell has an <strong>acidic</strong> electrolyte. Which half-equation shows the reaction at the anode?</p>
      stem: "<p>氫燃料電池使用<strong>酸性</strong>電解質。下列哪一條半方程式表示陽極的反應？</p>",
      options: [
        // EN: <span class="chem">H2 + 2e- -> 2H-</span>
        "<span class=\"chem\">H2 + 2e- -> 2H-</span>",
        // EN: <span class="chem">H2 -> 2H+ + 2e-</span>
        "<span class=\"chem\">H2 -> 2H+ + 2e-</span>",
        // EN: <span class="chem">O2 + 4H+ + 4e- -> 2H2O</span>
        "<span class=\"chem\">O2 + 4H+ + 4e- -> 2H2O</span>",
        // EN: <span class="chem">H2 + 2OH- -> 2H2O + 2e-</span>
        "<span class=\"chem\">H2 + 2OH- -> 2H2O + 2e-</span>",
      ],
      hints: [
        // EN: Oxidation happens at the anode. Is the fuel or the oxygen oxidized?
        "氧化發生在陽極。被氧化的是燃料還是氧？",
        // EN: In acid, use H<sup>+</sup> ions to balance.
        "在酸性條件下，用 H<sup>+</sup> 離子來配平。",
      ],
      // EN: <p>At the anode, hydrogen is oxidized: it loses electrons and forms H<sup>+</sup> ions in the acidic electrolyte.</p><div class="worked__math"><span class="chem">H2 -> 2H+ + 2e-</span></div>
      solution: "<p>在陽極，氫被氧化：它失去電子，並在酸性電解質中形成 H<sup>+</sup> 離子。</p><div class=\"worked__math\"><span class=\"chem\">H2 -> 2H+ + 2e-</span></div>",
      misconception: {
        // EN (option A): Electrons on the left mean a reduction. Oxidation happens at the anode, so the fuel must lose electrons.
        "0": "電子在左邊表示還原。氧化發生在陽極，所以燃料必須失去電子。",
        // EN (option C): This is the reduction of oxygen. It happens at the cathode.
        "2": "這是氧的還原，發生在陰極。",
        // EN (option D): This is the anode reaction in an <em>alkaline</em> cell. An acidic electrolyte contains H<sup>+</sup> ions, not OH<sup>−</sup>.
        "3": "這是<em>鹼性</em>電池的陽極反應。酸性電解質含有 H<sup>+</sup> 離子，不是 OH<sup>−</sup>。",
      },
    },

    // ── r1-3-q036 · mcq · foundation · SL · Reactivity 1.3.5 · 1 mark
    "r1-3-q036": {
      // EN: <p>What does a fuel cell do?</p>
      stem: "<p>燃料電池有甚麼作用？</p>",
      options: [
        // EN: It burns a fuel to heat water, and the steam drives a turbine.
        "它燃燒燃料來加熱水，蒸汽推動渦輪機。",
        // EN: It stores electrical energy and releases it later, like a rechargeable battery.
        "它儲存電能，之後再釋出，像可充電電池那樣。",
        // EN: It uses electrical energy to split water into hydrogen and oxygen.
        "它利用電能把水分解成氫和氧。",
        // EN: It converts chemical energy from a fuel directly into electrical energy.
        "它把燃料的化學能直接轉化為電能。",
      ],
      hints: [
        // EN: The key word in the definition is “directly”.
        "定義中的關鍵詞是「直接」。",
        // EN: Which energy goes in and which comes out?
        "輸入的是哪種能量？輸出的是哪種？",
      ],
      // EN: <p>A fuel cell converts the chemical energy of a continuously supplied fuel directly into electrical energy, without combustion and without the heat–steam–turbine steps.</p>
      solution: "<p>燃料電池把持續供應的燃料的化學能直接轉化為電能，不需要燃燒，也沒有加熱、蒸汽和渦輪機這些步驟。</p>",
      misconception: {
        // EN (option A): That is a thermal power station. A fuel cell does not burn the fuel; it oxidizes it at an electrode.
        "0": "那是火力發電廠。燃料電池不燃燒燃料，而是在電極上把它氧化。",
        // EN (option B): A fuel cell is not recharged: it keeps working as long as fuel and oxygen are supplied.
        "1": "燃料電池不用充電：只要持續供應燃料和氧氣，它就會一直運作。",
        // EN (option C): That is electrolysis, the reverse process. A fuel cell produces electrical energy.
        "2": "那是電解，即逆過程。燃料電池產生電能。",
      },
    },

    // ── r1-3-q037 · short · exam · SL · Reactivity 1.3.5 · 2 marks
    "r1-3-q037": {
      // EN: <p>In an <strong>alkaline</strong> hydrogen fuel cell, the anode reaction is <span class="chem">H2 + 2OH- -> 2H2O + 2e-</span>.</p><p>Deduce the half-equation at the cathode, and the overall equation for the cell.</p>
      stem: "<p>在<strong>鹼性</strong>氫燃料電池中，陽極反應是 <span class=\"chem\">H2 + 2OH- -> 2H2O + 2e-</span>。</p><p>推斷陰極的半方程式，以及該電池的總方程式。</p>",
      hints: [
        // EN: At the cathode oxygen is reduced. In alkali, balance with <span class="chem">H2O</span> and <span class="chem">OH-</span>, not <span class="chem">H+</span>.
        "在陰極，氧被還原。在鹼性條件下，用 <span class=\"chem\">H2O</span> 和 <span class=\"chem\">OH-</span> 來配平，不用 <span class=\"chem\">H+</span>。",
        // EN: Double the anode equation so both involve 4e<sup>−</sup>, add, and cancel what appears on both sides.
        "把陽極方程式乘以 2，使兩者都涉及 4e<sup>−</sup>，然後相加，並約去兩邊都有的物質。",
      ],
      // EN: <div class="worked__math"><span class="chem">O2 + 2H2O + 4e- -> 4OH-</span></div><div class="worked__math"><span class="chem">2H2 + 4OH- -> 4H2O + 4e-</span></div><p>Adding: 2H<sub>2</sub> + O<sub>2</sub> + 2H<sub>2</sub>O + 4OH<sup>−</sup> → 4H<sub>2</sub>O + 4OH<sup>−</sup>. Cancel 4OH<sup>−</sup> and 2H<sub>2</sub>O:</p><div class="worked__math"><span class="chem">2H2 + O2 -> 2H2O</span></div>
      solution: "<div class=\"worked__math\"><span class=\"chem\">O2 + 2H2O + 4e- -> 4OH-</span></div><div class=\"worked__math\"><span class=\"chem\">2H2 + 4OH- -> 4H2O + 4e-</span></div><p>相加：2H<sub>2</sub> + O<sub>2</sub> + 2H<sub>2</sub>O + 4OH<sup>−</sup> → 4H<sub>2</sub>O + 4OH<sup>−</sup>。約去 4OH<sup>−</sup> 和 2H<sub>2</sub>O：</p><div class=\"worked__math\"><span class=\"chem\">2H2 + O2 -> 2H2O</span></div>",
      // EN: <p>Cathode: <span class="chem">O2 + 2H2O + 4e- -> 4OH-</span>. Overall: <span class="chem">2H2 + O2 -> 2H2O</span>.</p>
      answer: "<p>陰極：<span class=\"chem\">O2 + 2H2O + 4e- -> 4OH-</span>。總反應：<span class=\"chem\">2H2 + O2 -> 2H2O</span>。</p>",
      markscheme: [
        // EN: Cathode: O₂ + 2H₂O + 4e⁻ → 4OH⁻ (accept multiples or fractions).
        "陰極：O₂ + 2H₂O + 4e⁻ → 4OH⁻（接受倍數或分數系數）。",
        // EN: Overall: 2H₂ + O₂ → 2H₂O (accept H₂ + ½O₂ → H₂O).
        "總反應：2H₂ + O₂ → 2H₂O（接受 H₂ + ½O₂ → H₂O）。",
      ],
    },

    // ── r1-3-q038 · numeric · exam · SL · Reactivity 1.3.5 · 1 mark
    "r1-3-q038": {
      // EN: <p>In a methanol fuel cell the anode reaction is <span class="chem">CH3OH + H2O -> CO2 + 6H+ + 6e-</span>.</p><p>Calculate the amount of electrons, in mol, that flow through the external circuit when 0.250 mol of methanol is oxidized.</p>
      stem: "<p>在甲醇燃料電池中，陽極反應是 <span class=\"chem\">CH3OH + H2O -> CO2 + 6H+ + 6e-</span>。</p><p>計算 0.250 mol 甲醇被氧化時，流經外電路的電子的物質的量，單位為 mol。</p>",
      hints: [
        // EN: Read the ratio of electrons to methanol from the half-equation.
        "由半方程式讀出電子與甲醇的比例。",
        // EN: Multiply 0.250 mol by 6.
        "把 0.250 mol 乘以 6。",
      ],
      // EN: <div class="worked__math"><i>n</i>(e<sup>−</sup>) = 6 × 0.250 = <strong>1.50 mol</strong></div>
      solution: "<div class=\"worked__math\"><i>n</i>(e<sup>−</sup>) = 6 × 0.250 = <strong>1.50 mol</strong></div>",
    },

    // ── r1-3-q039 · order · exam · SL · Reactivity 1.3.5 · 2 marks
    "r1-3-q039": {
      // EN: <p>Put these steps in order to deduce the anode half-equation for a methanol fuel cell with an acidic electrolyte.</p>
      stem: "<p>把以下步驟按次序排列，以推斷酸性電解質的甲醇燃料電池的陽極半方程式。</p>",
      options: [
        // EN: Write methanol going to carbon dioxide: <span class="chem">CH3OH -> CO2</span>.
        "寫出甲醇變成二氧化碳：<span class=\"chem\">CH3OH -> CO2</span>。",
        // EN: Balance oxygen by adding one <span class="chem">H2O</span> to the left.
        "在左邊加一個 <span class=\"chem\">H2O</span> 來配平氧。",
        // EN: Balance hydrogen by adding six <span class="chem">H+</span> to the right.
        "在右邊加六個 <span class=\"chem\">H+</span> 來配平氫。",
        // EN: Balance charge by adding six electrons to the right.
        "在右邊加六個電子來配平電荷。",
        // EN: Check that atoms and charges balance, and that electrons are products (oxidation).
        "檢查原子和電荷是否配平，以及電子是否為生成物（氧化）。",
      ],
      hints: [
        // EN: Balance atoms other than O and H first, then O with water, then H with H<sup>+</sup>.
        "先配平 O 和 H 以外的原子，再用水配平 O，然後用 H<sup>+</sup> 配平 H。",
        // EN: Electrons are added last, to balance the charge.
        "電子最後才加，用來配平電荷。",
      ],
      // EN: <div class="worked__math"><span class="chem">CH3OH + H2O -> CO2 + 6H+ + 6e-</span></div><p>The order is always: other atoms, oxygen (with H<sub>2</sub>O), hydrogen (with H<sup>+</sup> in acid), charge (with e<sup>−</sup>), check.</p>
      solution: "<div class=\"worked__math\"><span class=\"chem\">CH3OH + H2O -> CO2 + 6H+ + 6e-</span></div><p>次序始終如一：其他原子、氧（用 H<sub>2</sub>O）、氫（在酸性條件下用 H<sup>+</sup>）、電荷（用 e<sup>−</sup>），最後檢查。</p>",
    },

    // ── r1-3-q040 · numeric · challenge · SL · Reactivity 1.3.5 · 3 marks
    "r1-3-q040": {
      // EN: <p>A methanol fuel cell with an acidic electrolyte uses 2.50 g of methanol, <span class="chem">CH3OH</span>.</p><p>Calculate the mass, in g, of oxygen consumed at the cathode. (<i>A</i><sub>r</sub>: C 12.01, H 1.01, O 16.00)</p>
      stem: "<p>酸性電解質的甲醇燃料電池使用了 2.50 g 甲醇 <span class=\"chem\">CH3OH</span>。</p><p>計算陰極消耗的氧的質量，單位為 g。(<i>A</i><sub>r</sub>：C 12.01，H 1.01，O 16.00)</p>",
      hints: [
        // EN: Use the electrons: 1 mol of methanol releases 6 mol of e<sup>−</sup>; 1 mol of <span class="chem">O2</span> takes 4 mol of e<sup>−</sup>.
        "用電子來計算：1 mol 甲醇釋出 6 mol e<sup>−</sup>；1 mol <span class=\"chem\">O2</span> 接受 4 mol e<sup>−</sup>。",
        // EN: So 1 mol of methanol needs 6 ÷ 4 = 1.5 mol of <span class="chem">O2</span>. <i>n</i>(CH<sub>3</sub>OH) = 2.50 ÷ 32.05.
        "所以 1 mol 甲醇需要 6 ÷ 4 = 1.5 mol <span class=\"chem\">O2</span>。<i>n</i>(CH<sub>3</sub>OH) = 2.50 ÷ 32.05。",
      ],
      // EN: <div class="worked__math"><i>n</i>(CH<sub>3</sub>OH) = 2.50 g ÷ 32.05 <span class="unit">g mol-1</span> = 0.078003 mol</div><div class="worked__math"><i>n</i>(e<sup>−</sup>) = 6 × 0.078003 = 0.46802 mol</div><div class="worked__math"><i>n</i>(O<sub>2</sub>) = 0.46802 ÷ 4 = 0.11700 mol</div><div class="worked__math"><i>m</i>(O<sub>2</sub>) = 0.11700 × 32.00 = <strong>3.74 g</strong></div><p>Check with the overall equation <span class="chem">2CH3OH + 3O2 -> 2CO2 + 4H2O</span>: 3 ÷ 2 = 1.5 mol of O<sub>2</sub> per mol of methanol. Named slips: 2.50 g uses a 1 : 1 ratio; 1.66 g inverts the ratio (2 : 3 instead of 3 : 2).</p>
      solution: "<div class=\"worked__math\"><i>n</i>(CH<sub>3</sub>OH) = 2.50 g ÷ 32.05 <span class=\"unit\">g mol-1</span> = 0.078003 mol</div><div class=\"worked__math\"><i>n</i>(e<sup>−</sup>) = 6 × 0.078003 = 0.46802 mol</div><div class=\"worked__math\"><i>n</i>(O<sub>2</sub>) = 0.46802 ÷ 4 = 0.11700 mol</div><div class=\"worked__math\"><i>m</i>(O<sub>2</sub>) = 0.11700 × 32.00 = <strong>3.74 g</strong></div><p>用總方程式 <span class=\"chem\">2CH3OH + 3O2 -> 2CO2 + 4H2O</span> 核對：每 mol 甲醇需要 3 ÷ 2 = 1.5 mol O<sub>2</sub>。常見的錯誤：2.50 g 是用了 1 : 1 的比例；1.66 g 是把比例倒轉了（2 : 3，而不是 3 : 2）。</p>",
    },

    // ── r1-3-q041 · mcq · challenge · SL · Reactivity 1.3.5 · 1 mark
    "r1-3-q041": {
      // EN: <p>Which statement about a hydrogen fuel cell with an <strong>alkaline</strong> electrolyte is correct?</p>
      stem: "<p>下列哪項關於<strong>鹼性</strong>電解質的氫燃料電池的陳述正確？</p>",
      options: [
        // EN: Water forms at the anode, and OH<sup>−</sup> ions move through the electrolyte towards the cathode.
        "水在陽極生成，OH<sup>−</sup> 離子經電解質移向陰極。",
        // EN: Water forms at the cathode, and H<sup>+</sup> ions move through the electrolyte towards the cathode.
        "水在陰極生成，H<sup>+</sup> 離子經電解質移向陰極。",
        // EN: Water forms at the cathode, and electrons move through the electrolyte towards the cathode.
        "水在陰極生成，電子經電解質移向陰極。",
        // EN: Water forms at the anode, and OH<sup>−</sup> ions move through the electrolyte towards the anode.
        "水在陽極生成，OH<sup>−</sup> 離子經電解質移向陽極。",
      ],
      hints: [
        // EN: Write both half-equations for the alkaline cell. Where does H<sub>2</sub>O appear as a product?
        "寫出鹼性電池的兩條半方程式。H<sub>2</sub>O 在哪裏作為生成物出現？",
        // EN: Where are OH<sup>−</sup> ions made, and where are they used up?
        "OH<sup>−</sup> 離子在哪裏生成，又在哪裏被消耗？",
      ],
      // EN: <div class="worked__math">anode: <span class="chem">H2 + 2OH- -> 2H2O + 2e-</span></div><div class="worked__math">cathode: <span class="chem">O2 + 2H2O + 4e- -> 4OH-</span></div><p>Water is a product at the anode. OH<sup>−</sup> ions form at the cathode and are consumed at the anode, so they move towards the anode.</p>
      solution: "<div class=\"worked__math\">陽極：<span class=\"chem\">H2 + 2OH- -> 2H2O + 2e-</span></div><div class=\"worked__math\">陰極：<span class=\"chem\">O2 + 2H2O + 4e- -> 4OH-</span></div><p>水在陽極是生成物。OH<sup>−</sup> 離子在陰極生成，在陽極被消耗，所以移向陽極。</p>",
      misconception: {
        // EN (option A): OH<sup>−</sup> ions are made at the cathode (<span class="chem">O2 + 2H2O + 4e- -> 4OH-</span>) and used up at the anode, so they move towards the anode.
        "0": "OH<sup>−</sup> 離子在陰極生成 (<span class=\"chem\">O2 + 2H2O + 4e- -> 4OH-</span>)，在陽極被消耗，所以移向陽極。",
        // EN (option B): That describes the acidic cell. An alkaline electrolyte carries charge with OH<sup>−</sup> ions.
        "1": "那是酸性電池的描述。鹼性電解質靠 OH<sup>−</sup> 離子傳送電荷。",
        // EN (option C): Electrons travel through the external wire, not through the electrolyte. Ions carry the charge in the electrolyte.
        "2": "電子經外導線流動，不經電解質。電解質中是由離子攜帶電荷。",
      },
    },

    // ── r1-3-q042 · short · exam · SL · Reactivity 1.3.5 · 3 marks
    "r1-3-q042": {
      // EN: <p>Compare using hydrogen in a fuel cell to power a bus with burning hydrogen in an engine. Give one advantage of the fuel cell, and discuss whether a hydrogen fuel cell bus produces no CO<sub>2</sub> at all.</p>
      stem: "<p>比較用燃料電池中的氫為巴士提供動力，與在引擎中燃燒氫。寫出燃料電池的一項優點，並討論氫燃料電池巴士是否完全不產生 CO<sub>2</sub>。</p>",
      hints: [
        // EN: How many energy changes happen in an engine compared with a fuel cell?
        "引擎中發生多少次能量轉換？燃料電池中又有多少次？",
        // EN: Where does the hydrogen come from?
        "氫從哪裏來？",
      ],
      // EN: <p>Efficiency comes from skipping the heat step. The “zero emissions” claim holds only where the bus is used; the overall CO<sub>2</sub> depends on how the hydrogen was made.</p>
      solution: "<p>效率較高，是因為省去了生熱的步驟。「零排放」的說法只適用於巴士使用的地點；整體的 CO<sub>2</sub> 取決於氫是怎樣製造的。</p>",
      // EN: <p>The fuel cell converts chemical energy directly to electrical energy, so it is more efficient: fewer energy-transfer steps and less energy wasted as heat (it is also quiet). At the bus itself, the only product is water, so no CO<sub>2</sub> is released there. But most hydrogen is made from fossil fuels such as methane, which releases CO<sub>2</sub>; only hydrogen made by electrolysis with renewable electricity is close to zero-carbon.</p>
      answer: "<p>燃料電池把化學能直接轉化為電能，所以效率較高：能量轉移的步驟較少，以熱的形式浪費的能量也較少（而且很安靜）。在巴士本身，唯一的生成物是水，所以那裏不釋出 CO<sub>2</sub>。但大部分氫是由甲烷等化石燃料製成的，過程會釋出 CO<sub>2</sub>；只有用可再生電力電解製成的氫，才接近零碳。</p>",
      markscheme: [
        // EN: Fuel cell is more efficient / converts chemical energy directly to electrical energy / less waste heat.
        "燃料電池效率較高／把化學能直接轉化為電能／廢熱較少。",
        // EN: Only product at the bus is water / no CO₂ (or CO, soot) emitted when it is used.
        "在巴士處唯一的生成物是水／使用時不排放 CO₂（或 CO、煙炱）。",
        // EN: Hydrogen production (e.g. from methane / using fossil-fuel electricity) releases CO₂, so not zero overall.
        "製氫（例如由甲烷製成／使用化石燃料發電）會釋出 CO₂，所以整體不是零排放。",
      ],
    },

  }
});
