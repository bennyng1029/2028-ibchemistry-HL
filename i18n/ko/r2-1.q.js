/* r2-1 — ko question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ko', 'r2-1', {
  questions: {

    // ── r2-1-q001 · mcq · foundation · SL · Reactivity 2.1.1 · 1 mark
    "r2-1-q001": {
      // EN: <p>Ethane burns completely in oxygen:</p><p><span class="chem">__C2H6(g) + __O2(g) -> __CO2(g) + __H2O(l)</span></p><p>What is the coefficient of <span class="chem">O2</span> when the equation is balanced using the lowest whole numbers?</p>
      stem: "<p>ethane이 산소에서 완전 연소해요:</p><p><span class=\"chem\">__C2H6(g) + __O2(g) -> __CO2(g) + __H2O(l)</span></p><p>가장 작은 정수로 반응식을 맞출 때 <span class=\"chem\">O2</span>의 계수는 얼마인가요?</p>",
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
        "C를 맞추고, 그다음 H를 맞추고, 산소는 마지막에 맞추세요.",
        // EN: One <span class="chem">C2H6</span> gives 2 <span class="chem">CO2</span> and 3 <span class="chem">H2O</span>: 7 O atoms. That is 3.5 <span class="chem">O2</span>. Now clear the fraction.
        "<span class=\"chem\">C2H6</span> 1개에서 <span class=\"chem\">CO2</span> 2개와 <span class=\"chem\">H2O</span> 3개가 생겨요. O 원자는 7개이므로 <span class=\"chem\">O2</span>는 3.5개예요. 이제 분수를 없애세요.",
      ],
      // EN: <div class="worked__math"><span class="chem">C2H6 + 3.5O2 -> 2CO2 + 3H2O</span></div><div class="worked__math">× 2: <span class="chem">2C2H6(g) + 7O2(g) -> 4CO2(g) + 6H2O(l)</span></div><p>Check: C 4 = 4, H 12 = 12, O 14 = 8 + 6. The coefficient of oxygen is <strong>7</strong>.</p>
      solution: "<div class=\"worked__math\"><span class=\"chem\">C2H6 + 3.5O2 -> 2CO2 + 3H2O</span></div><div class=\"worked__math\">× 2: <span class=\"chem\">2C2H6(g) + 7O2(g) -> 4CO2(g) + 6H2O(l)</span></div><p>확인: C 4 = 4, H 12 = 12, O 14 = 8 + 6. 산소의 계수는 <strong>7</strong>이에요.</p>",
      misconception: {
        // EN (option A): With one <span class="chem">C2H6</span> you need 3.5 <span class="chem">O2</span>, but a fraction is not a whole number. Multiply every coefficient by 2.
        "0": "<span class=\"chem\">C2H6</span> 1개에는 <span class=\"chem\">O2</span> 3.5개가 필요하지만, 분수는 정수가 아니에요. 모든 계수에 2를 곱하세요.",
        // EN (option B): Four <span class="chem">O2</span> supply the 8 O atoms in 4 <span class="chem">CO2</span> only. The 6 <span class="chem">H2O</span> molecules also contain oxygen atoms.
        "1": "<span class=\"chem\">O2</span> 4개는 <span class=\"chem\">CO2</span> 4개에 든 O 원자 8개만 채워 줘요. <span class=\"chem\">H2O</span> 6개에도 산소 원자가 들어 있어요.",
        // EN (option D): This balances the atoms, but it is double the lowest whole-number ratio (4C2H6 + 14O2 …). Divide every coefficient by 2.
        "3": "원자 수는 맞지만 가장 작은 정수비의 두 배예요(4C2H6 + 14O2 …). 모든 계수를 2로 나누세요.",
      },
    },

    // ── r2-1-q002 · mcq · foundation · SL · Reactivity 2.1.1 · 1 mark
    "r2-1-q002": {
      // EN: <p>A student is asked to balance <span class="chem">H2(g) + O2(g) -> H2O(l)</span> and writes <span class="chem">H2(g) + O2(g) -> H2O2(l)</span>. Why is this wrong?</p>
      stem: "<p>한 학생이 <span class=\"chem\">H2(g) + O2(g) -> H2O(l)</span>의 반응식을 맞추라는 문제를 받고 <span class=\"chem\">H2(g) + O2(g) -> H2O2(l)</span>이라고 썼어요. 이것이 틀린 까닭은 무엇인가요?</p>",
      options: [
        // EN: The atoms are still not balanced.
        "원자 수가 여전히 맞지 않아요.",
        // EN: Oxygen should be written as O, not <span class="chem">O2</span>.
        "산소는 <span class=\"chem\">O2</span>가 아니라 O로 써야 해요.",
        // EN: The state symbol of the product should be (g).
        "생성물의 상태 기호는 (g)여야 해요.",
        // EN: Changing a subscript changes the substance: <span class="chem">H2O2</span> is hydrogen peroxide, not water.
        "아래 첨자를 바꾸면 다른 물질이 돼요. <span class=\"chem\">H2O2</span>는 과산화 수소이지 물이 아니에요.",
      ],
      hints: [
        // EN: Only coefficients may be changed when balancing.
        "반응식을 맞출 때는 계수만 바꿀 수 있어요.",
        // EN: What substance has the formula <span class="chem">H2O2</span>?
        "화학식이 <span class=\"chem\">H2O2</span>인 물질은 무엇일까요?",
      ],
      // EN: <p>Subscripts are fixed by the identity of each substance. To balance, change coefficients: <span class="chem">2H2(g) + O2(g) -> 2H2O(l)</span>.</p>
      solution: "<p>아래 첨자는 각 물질이 무엇인지에 따라 정해져 있어요. 반응식을 맞추려면 계수를 바꾸세요: <span class=\"chem\">2H2(g) + O2(g) -> 2H2O(l)</span>.</p>",
      misconception: {
        // EN (option A): Count again: 2 H and 2 O on each side. The atoms do balance, which is why the trick is tempting. The problem is the product.
        "0": "다시 세어 보세요. 양쪽에 H 2개와 O 2개가 있어요. 원자 수는 맞아요. 그래서 이 방법이 솔깃한 거예요. 문제는 생성물이에요.",
        // EN (option B): Oxygen gas is made of <span class="chem">O2</span> molecules. The formula of a reactant must not be changed.
        "1": "산소 기체는 <span class=\"chem\">O2</span> 분자로 이루어져 있어요. 반응물의 화학식을 바꾸면 안 돼요.",
        // EN (option C): The state symbol is not the issue. Water at room temperature is a liquid.
        "2": "상태 기호가 문제가 아니에요. 실온에서 물은 액체예요.",
      },
    },

    // ── r2-1-q003 · numeric · foundation · SL · Reactivity 2.1.1 · 1 mark
    "r2-1-q003": {
      // EN: <p>Aluminium burns in oxygen to form aluminium oxide:</p><p><span class="chem">__Al(s) + __O2(g) -> __Al2O3(s)</span></p><p>Balance the equation using the lowest whole numbers. What is the <strong>sum</strong> of the coefficients?</p>
      stem: "<p>알루미늄이 산소에서 연소해 산화 알루미늄이 돼요:</p><p><span class=\"chem\">__Al(s) + __O2(g) -> __Al2O3(s)</span></p><p>가장 작은 정수로 반응식을 맞추세요. 계수의 <strong>합</strong>은 얼마인가요?</p>",
      hints: [
        // EN: O<sub>2</sub> has 2 O atoms and Al<sub>2</sub>O<sub>3</sub> has 3. The lowest common multiple of 2 and 3 is 6.
        "O<sub>2</sub>에는 O 원자가 2개, Al<sub>2</sub>O<sub>3</sub>에는 3개 있어요. 2와 3의 최소공배수는 6이에요.",
        // EN: You need 3 <span class="chem">O2</span> and 2 <span class="chem">Al2O3</span>. Now balance Al.
        "<span class=\"chem\">O2</span> 3개와 <span class=\"chem\">Al2O3</span> 2개가 필요해요. 이제 Al을 맞추세요.",
      ],
      // EN: <div class="worked__math"><span class="chem">4Al(s) + 3O2(g) -> 2Al2O3(s)</span></div><p>Check: Al 4 = 4, O 6 = 6. Sum = 4 + 3 + 2 = <strong>9</strong>.</p>
      solution: "<div class=\"worked__math\"><span class=\"chem\">4Al(s) + 3O2(g) -> 2Al2O3(s)</span></div><p>확인: Al 4 = 4, O 6 = 6. 합 = 4 + 3 + 2 = <strong>9</strong>.</p>",
    },

    // ── r2-1-q004 · order · foundation · SL · Reactivity 2.1.1 · 1 mark
    "r2-1-q004": {
      // EN: <p>Put these steps in order to deduce the balanced equation for the complete combustion of a hydrocarbon.</p>
      stem: "<p>탄화수소의 완전 연소에서 균형 맞춘 반응식을 추론하는 단계를 순서대로 놓으세요.</p>",
      options: [
        // EN: Write the correct formulas of the hydrocarbon, oxygen, carbon dioxide and water.
        "탄화수소, 산소, 이산화 탄소, 물의 올바른 화학식을 써요.",
        // EN: Balance the carbon atoms with a coefficient in front of <span class="chem">CO2</span>.
        "<span class=\"chem\">CO2</span> 앞의 계수로 탄소 원자 수를 맞춰요.",
        // EN: Balance the hydrogen atoms with a coefficient in front of <span class="chem">H2O</span>.
        "<span class=\"chem\">H2O</span> 앞의 계수로 수소 원자 수를 맞춰요.",
        // EN: Balance the oxygen atoms with a coefficient in front of <span class="chem">O2</span>, using a fraction if necessary.
        "<span class=\"chem\">O2</span> 앞의 계수로 산소 원자 수를 맞춰요. 필요하면 분수를 써요.",
        // EN: Multiply every coefficient by 2 if there is a fraction, then recount every element and add state symbols.
        "분수가 있으면 모든 계수에 2를 곱하고, 모든 원소를 다시 세고, 상태 기호를 붙여요.",
      ],
      hints: [
        // EN: Formulas first, then elements that are in only one substance on each side.
        "먼저 화학식을 쓰고, 그다음 양쪽에서 한 물질에만 들어 있는 원소를 맞춰요.",
        // EN: Oxygen is on its own on the left, so it can be adjusted last without upsetting the others.
        "산소는 왼쪽에서 홑원소 물질로 나오므로 다른 원소에 영향을 주지 않고 마지막에 조절할 수 있어요.",
      ],
      // EN: <p>Formulas, carbon, hydrogen, oxygen, then clear fractions and check. Balancing the element that appears on its own last means one coefficient fixes it.</p>
      solution: "<p>화학식, 탄소, 수소, 산소, 그다음 분수 없애기와 확인이에요. 홑원소 물질로 나오는 원소를 마지막에 맞추면 계수 하나로 해결돼요.</p>",
    },

    // ── r2-1-q005 · multi · exam · SL · Reactivity 2.1.1 · 2 marks
    "r2-1-q005": {
      // EN: <p>Which equations are balanced? Select <strong>all</strong> that apply.</p>
      stem: "<p>균형이 맞는 반응식은 어느 것인가요? 해당하는 것을 <strong>모두</strong> 고르세요.</p>",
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
        "양쪽에서 각 원소의 수를 세세요. 괄호 뒤의 아래 첨자는 괄호 안의 모든 것에 곱해져요.",
      ],
      // EN: <p>Balanced: <span class="chem">Fe2O3 + 3CO -> 2Fe + 3CO2</span> (Fe 2, C 3, O 6), <span class="chem">2KClO3 -> 2KCl + 3O2</span> (K 2, Cl 2, O 6) and <span class="chem">4NH3 + 5O2 -> 4NO + 6H2O</span> (N 4, H 12, O 10).</p><p>Not balanced: the calcium carbonate equation needs 2HCl, and the magnesium equation needs 2HNO3.</p>
      solution: "<p>균형이 맞는 것: <span class=\"chem\">Fe2O3 + 3CO -> 2Fe + 3CO2</span>(Fe 2, C 3, O 6), <span class=\"chem\">2KClO3 -> 2KCl + 3O2</span>(K 2, Cl 2, O 6), <span class=\"chem\">4NH3 + 5O2 -> 4NO + 6H2O</span>(N 4, H 12, O 10).</p><p>균형이 맞지 않는 것: 탄산 칼슘 반응식에는 2HCl이 필요하고, 마그네슘 반응식에는 2HNO3가 필요해요.</p>",
      misconception: {
        // EN (option C): Count Cl and H: 1 Cl and 1 H on the left, 2 Cl and 2 H on the right. It needs 2HCl.
        "2": "Cl과 H를 세어 보세요. 왼쪽은 Cl 1개와 H 1개, 오른쪽은 Cl 2개와 H 2개예요. 2HCl이 필요해요.",
        // EN (option E): There are 2 nitrate groups in <span class="chem">Mg(NO3)2</span> and 2 H in <span class="chem">H2</span>. It needs 2HNO3.
        "4": "<span class=\"chem\">Mg(NO3)2</span>에는 질산기가 2개 있고 <span class=\"chem\">H2</span>에는 H가 2개 있어요. 2HNO3가 필요해요.",
      },
    },

    // ── r2-1-q006 · short · exam · SL · Reactivity 2.1.1 · 2 marks
    "r2-1-q006": {
      // EN: <p>Solid sodium hydrogencarbonate, <span class="chem">NaHCO3</span>, reacts with dilute sulfuric acid to form sodium sulfate solution, water and carbon dioxide.</p><p>Deduce the balanced equation for this reaction, including state symbols.</p>
      stem: "<p>고체 탄산수소 나트륨 <span class=\"chem\">NaHCO3</span>이 묽은 황산과 반응해 황산 나트륨 용액, 물, 이산화 탄소가 생겨요.</p><p>이 반응의 균형 맞춘 반응식을 상태 기호와 함께 추론하시오 (deduce).</p>",
      hints: [
        // EN: <span class="chem">Na2SO4</span> contains 2 Na, so you need 2 <span class="chem">NaHCO3</span>.
        "<span class=\"chem\">Na2SO4</span>에는 Na가 2개 있으므로 <span class=\"chem\">NaHCO3</span>가 2개 필요해요.",
        // EN: Then count C, H and O. Each NaHCO<sub>3</sub> gives one CO<sub>2</sub>.
        "그다음 C, H, O를 세세요. NaHCO<sub>3</sub> 하나에서 CO<sub>2</sub> 하나가 생겨요.",
      ],
      // EN: <p>Balance Na first (2 <span class="chem">NaHCO3</span>), then C (2 <span class="chem">CO2</span>), then H: 2 + 2 = 4 H on the left, so 2 <span class="chem">H2O</span>. O: 6 + 4 = 10 on the left; 4 + 2 + 4 = 10 on the right.</p><div class="worked__math"><span class="chem">2NaHCO3(s) + H2SO4(aq) -> Na2SO4(aq) + 2H2O(l) + 2CO2(g)</span></div>
      solution: "<p>먼저 Na를 맞추고(<span class=\"chem\">NaHCO3</span> 2개), 그다음 C(<span class=\"chem\">CO2</span> 2개), 그다음 H를 맞춰요. 왼쪽에 2 + 2 = 4 H가 있으므로 <span class=\"chem\">H2O</span>는 2개예요. O: 왼쪽 6 + 4 = 10, 오른쪽 4 + 2 + 4 = 10.</p><div class=\"worked__math\"><span class=\"chem\">2NaHCO3(s) + H2SO4(aq) -> Na2SO4(aq) + 2H2O(l) + 2CO2(g)</span></div>",
      // EN: <p><span class="chem">2NaHCO3(s) + H2SO4(aq) -> Na2SO4(aq) + 2H2O(l) + 2CO2(g)</span></p>
      answer: "<p><span class=\"chem\">2NaHCO3(s) + H2SO4(aq) -> Na2SO4(aq) + 2H2O(l) + 2CO2(g)</span></p>",
      markscheme: [
        // EN: Correct formulas of all reactants and products, correctly balanced.
        "모든 반응물과 생성물의 화학식이 올바르고 계수가 맞음.",
        // EN: Correct state symbols: (s), (aq), (aq), (l), (g).
        "상태 기호가 올바름: (s), (aq), (aq), (l), (g).",
      ],
    },

    // ── r2-1-q007 · mcq · exam · SL · Reactivity 2.1.1 · 1 mark
    "r2-1-q007": {
      // EN: <p>Which equation correctly represents the reaction of magnesium with dilute hydrochloric acid?</p>
      stem: "<p>마그네슘과 묽은 염산의 반응을 올바르게 나타낸 반응식은 어느 것인가요?</p>",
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
        "마그네슘 이온은 Mg<sup>2+</sup>이고 염화 이온은 Cl<sup>−</sup>이에요.",
        // EN: Hydrogen gas is diatomic.
        "수소 기체는 2원자 분자예요.",
      ],
      // EN: <p>Magnesium chloride is <span class="chem">MgCl2</span> and hydrogen gas is <span class="chem">H2</span>. Two HCl provide the 2 Cl and 2 H: <span class="chem">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span>.</p>
      solution: "<p>염화 마그네슘은 <span class=\"chem\">MgCl2</span>이고 수소 기체는 <span class=\"chem\">H2</span>예요. HCl 2개가 Cl 2개와 H 2개를 공급해요: <span class=\"chem\">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span>.</p>",
      misconception: {
        // EN (option A): Magnesium forms Mg<sup>2+</sup>, so its chloride is <span class="chem">MgCl2</span>. Hydrogen gas is made of <span class="chem">H2</span> molecules, not single atoms.
        "0": "마그네슘은 Mg<sup>2+</sup>이 되므로 염화물은 <span class=\"chem\">MgCl2</span>예요. 수소 기체는 낱개의 원자가 아니라 <span class=\"chem\">H2</span> 분자로 이루어져 있어요.",
        // EN (option B): The atoms balance, but hydrogen gas is diatomic: write <span class="chem">H2(g)</span>, not 2H(g).
        "1": "원자 수는 맞지만 수소 기체는 2원자 분자예요. 2H(g)가 아니라 <span class=\"chem\">H2(g)</span>로 쓰세요.",
        // EN (option C): The formulas are right, but there is 1 Cl on the left and 2 on the right. It needs 2HCl.
        "2": "화학식은 맞지만 Cl이 왼쪽에는 1개, 오른쪽에는 2개예요. 2HCl이 필요해요.",
      },
    },

    // ── r2-1-q008 · numeric · challenge · SL · Reactivity 2.1.1 · 2 marks
    "r2-1-q008": {
      // EN: <p>Pentan-1-ol, <span class="chem">C5H11OH</span>, burns completely in oxygen to form carbon dioxide and water.</p><p>Balance the equation using the lowest whole numbers. What is the coefficient of <span class="chem">O2</span>?</p>
      stem: "<p>Pentan-1-ol <span class=\"chem\">C5H11OH</span>이 산소에서 완전 연소해 이산화 탄소와 물이 돼요.</p><p>가장 작은 정수로 반응식을 맞추세요. <span class=\"chem\">O2</span>의 계수는 얼마인가요?</p>",
      hints: [
        // EN: Count all the H atoms: 11 + 1 = 12, so 6 <span class="chem">H2O</span> per molecule of alcohol.
        "H 원자를 모두 세세요. 11 + 1 = 12이므로 알코올 분자 하나당 <span class=\"chem\">H2O</span> 6개예요.",
        // EN: The alcohol already contains one O atom. O needed from O<sub>2</sub> per alcohol molecule = 10 + 6 − 1 = 15 atoms.
        "알코올에는 이미 O 원자가 하나 들어 있어요. 알코올 분자 하나당 O<sub>2</sub>에서 필요한 O = 10 + 6 − 1 = 15개예요.",
      ],
      // EN: <div class="worked__math"><span class="chem">C5H11OH + 7.5O2 -> 5CO2 + 6H2O</span></div><div class="worked__math"><span class="chem">2C5H11OH(l) + 15O2(g) -> 10CO2(g) + 12H2O(l)</span></div><p>Check O: 2 + 30 = 32 on the left; 20 + 12 = 32 on the right. The coefficient is <strong>15</strong>. The common slip is to forget the O atom already in the alcohol, which gives 8 (one molecule) or 16.</p>
      solution: "<div class=\"worked__math\"><span class=\"chem\">C5H11OH + 7.5O2 -> 5CO2 + 6H2O</span></div><div class=\"worked__math\"><span class=\"chem\">2C5H11OH(l) + 15O2(g) -> 10CO2(g) + 12H2O(l)</span></div><p>O 확인: 왼쪽 2 + 30 = 32, 오른쪽 20 + 12 = 32. 계수는 <strong>15</strong>예요. 흔한 실수는 알코올에 이미 들어 있는 O 원자를 잊는 것인데, 그러면 8(분자 하나일 때)이나 16이 나와요.</p>",
    },

    // ── r2-1-q009 · numeric · foundation · SL · Reactivity 2.1.2 · 2 marks
    "r2-1-q009": {
      // EN: <p>Magnesium burns in oxygen: <span class="chem">2Mg(s) + O2(g) -> 2MgO(s)</span>.</p><p>Calculate the mass, in g, of magnesium oxide formed from 6.00 g of magnesium.</p>
      stem: "<p>마그네슘이 산소에서 연소해요: <span class=\"chem\">2Mg(s) + O2(g) -> 2MgO(s)</span>.</p><p>마그네슘 6.00 g에서 생기는 산화 마그네슘의 질량을 g 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: Find <i>n</i>(Mg) with <i>M</i> = 24.31 g mol<sup>−1</sup>.
        "<i>M</i> = 24.31 g mol<sup>−1</sup>로 <i>n</i>(Mg)를 구하세요.",
        // EN: Mg : MgO = 2 : 2 = 1 : 1. <i>M</i>(MgO) = 40.31 g mol<sup>−1</sup>.
        "Mg : MgO = 2 : 2 = 1 : 1. <i>M</i>(MgO) = 40.31 g mol<sup>−1</sup>.",
      ],
      // EN: <div class="worked__math"><i>n</i>(Mg) = 6.00 ÷ 24.31 = 0.24681 mol</div><div class="worked__math"><i>n</i>(MgO) = 0.24681 × <span class="frac"><span>2</span><span>2</span></span> = 0.24681 mol</div><div class="worked__math"><i>m</i>(MgO) = 0.24681 × 40.31 = 9.949 g = <strong>9.95 g</strong></div>
      solution: "<div class=\"worked__math\"><i>n</i>(Mg) = 6.00 ÷ 24.31 = 0.24681 mol</div><div class=\"worked__math\"><i>n</i>(MgO) = 0.24681 × <span class=\"frac\"><span>2</span><span>2</span></span> = 0.24681 mol</div><div class=\"worked__math\"><i>m</i>(MgO) = 0.24681 × 40.31 = 9.949 g = <strong>9.95 g</strong></div>",
    },

    // ── r2-1-q010 · mcq · foundation · SL · Reactivity 2.1.2 · 1 mark
    "r2-1-q010": {
      // EN: <p><span class="chem">2Al(s) + 3Cl2(g) -> 2AlCl3(s)</span></p><p>What amount of chlorine, in mol, reacts exactly with 0.40 mol of aluminium?</p>
      stem: "<p><span class=\"chem\">2Al(s) + 3Cl2(g) -> 2AlCl3(s)</span></p><p>알루미늄 0.40 mol과 정확히 반응하는 염소는 몇 mol인가요?</p>",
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
        "<i>n</i>(구하려는 물질) = <i>n</i>(주어진 물질) × 구하려는 물질의 계수 ÷ 주어진 물질의 계수.",
      ],
      // EN: <div class="worked__math"><i>n</i>(Cl<sub>2</sub>) = 0.40 mol × <span class="frac"><span>3</span><span>2</span></span> = <strong>0.60 mol</strong></div>
      solution: "<div class=\"worked__math\"><i>n</i>(Cl<sub>2</sub>) = 0.40 mol × <span class=\"frac\"><span>3</span><span>2</span></span> = <strong>0.60 mol</strong></div>",
      misconception: {
        // EN (option A): The ratio is upside down: 0.40 × 2/3. Put the coefficient of the substance you want on top: 0.40 × 3/2.
        "0": "비를 거꾸로 썼어요. 0.40 × 2/3이 아니에요. 구하려는 물질의 계수를 위에 놓으세요. 0.40 × 3/2.",
        // EN (option B): You assumed a 1 : 1 ratio. The coefficients say 2 Al react with 3 Cl<sub>2</sub>.
        "1": "1 : 1의 비라고 가정했어요. 계수는 Al 2개가 Cl<sub>2</sub> 3개와 반응한다고 말해 줘요.",
        // EN (option D): You multiplied by 3 but did not divide by the 2 in front of Al.
        "3": "3은 곱했지만 Al 앞의 2로 나누지 않았어요.",
      },
    },

    // ── r2-1-q011 · numeric · exam · SL · Reactivity 2.1.2 · 2 marks
    "r2-1-q011": {
      // EN: <p>Calcium oxide is made by heating calcium carbonate: <span class="chem">CaCO3(s) -> CaO(s) + CO2(g)</span>.</p><p>Calculate the mass of calcium carbonate that must be decomposed completely to make 2.50 g of calcium oxide.</p>
      stem: "<p>산화 칼슘은 탄산 칼슘을 가열해 만들어요: <span class=\"chem\">CaCO3(s) -> CaO(s) + CO2(g)</span>.</p><p>산화 칼슘 2.50 g을 만들기 위해 완전히 분해해야 하는 탄산 칼슘의 질량을 계산하시오 (calculate).</p>",
      hints: [
        // EN: Start from the substance you know: <i>n</i>(CaO) = 2.50 ÷ 56.08.
        "아는 물질에서 시작하세요: <i>n</i>(CaO) = 2.50 ÷ 56.08.",
        // EN: The ratio is 1 : 1. Multiply by <i>M</i>(CaCO<sub>3</sub>) = 100.09 g mol<sup>−1</sup>.
        "비는 1 : 1이에요. <i>M</i>(CaCO<sub>3</sub>) = 100.09 g mol<sup>−1</sup>를 곱하세요.",
      ],
      // EN: <div class="worked__math"><i>n</i>(CaO) = 2.50 ÷ 56.08 = 0.044579 mol = <i>n</i>(CaCO<sub>3</sub>)</div><div class="worked__math"><i>m</i>(CaCO<sub>3</sub>) = 0.044579 × 100.09 = 4.462 g = <strong>4.46 g</strong></div>
      solution: "<div class=\"worked__math\"><i>n</i>(CaO) = 2.50 ÷ 56.08 = 0.044579 mol = <i>n</i>(CaCO<sub>3</sub>)</div><div class=\"worked__math\"><i>m</i>(CaCO<sub>3</sub>) = 0.044579 × 100.09 = 4.462 g = <strong>4.46 g</strong></div>",
    },

    // ── r2-1-q012 · numeric · exam · SL · Reactivity 2.1.2 · 3 marks
    "r2-1-q012": {
      // EN: <p>Iron is extracted from iron(III) oxide: <span class="chem">Fe2O3(s) + 3CO(g) -> 2Fe(l) + 3CO2(g)</span>.</p><p>Calculate the maximum mass of iron, in g, that can be made from 25.0 g of iron(III) oxide.</p>
      stem: "<p>철은 산화 철(III)에서 얻어요: <span class=\"chem\">Fe2O3(s) + 3CO(g) -> 2Fe(l) + 3CO2(g)</span>.</p><p>산화 철(III) 25.0 g에서 만들 수 있는 철의 최대 질량을 g 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: <i>M</i>(Fe<sub>2</sub>O<sub>3</sub>) = 2(55.85) + 3(16.00) = 159.70 g mol<sup>−1</sup>.
        "<i>M</i>(Fe<sub>2</sub>O<sub>3</sub>) = 2(55.85) + 3(16.00) = 159.70 g mol<sup>−1</sup>.",
        // EN: Each Fe<sub>2</sub>O<sub>3</sub> gives 2 Fe.
        "Fe<sub>2</sub>O<sub>3</sub> 하나에서 Fe 2개가 생겨요.",
      ],
      // EN: <div class="worked__math"><i>n</i>(Fe<sub>2</sub>O<sub>3</sub>) = 25.0 ÷ 159.70 = 0.15654 mol</div><div class="worked__math"><i>n</i>(Fe) = 2 × 0.15654 = 0.31309 mol</div><div class="worked__math"><i>m</i>(Fe) = 0.31309 × 55.85 = 17.486 g = <strong>17.5 g</strong></div><p>M1 amount of Fe<sub>2</sub>O<sub>3</sub>, M2 ratio applied, M3 mass. Forgetting the 2 gives 8.74 g.</p>
      solution: "<div class=\"worked__math\"><i>n</i>(Fe<sub>2</sub>O<sub>3</sub>) = 25.0 ÷ 159.70 = 0.15654 mol</div><div class=\"worked__math\"><i>n</i>(Fe) = 2 × 0.15654 = 0.31309 mol</div><div class=\"worked__math\"><i>m</i>(Fe) = 0.31309 × 55.85 = 17.486 g = <strong>17.5 g</strong></div><p>M1 Fe<sub>2</sub>O<sub>3</sub>의 양, M2 몰비 적용, M3 질량. 2를 잊으면 8.74 g이 나와요.</p>",
    },

    // ── r2-1-q013 · numeric · foundation · SL · Reactivity 2.1.2 · 2 marks
    "r2-1-q013": {
      // EN: <p>5.00 g of calcium carbonate reacts with excess hydrochloric acid:</p><p><span class="chem">CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)</span></p><p>Calculate the volume of carbon dioxide formed, in dm<sup>3</sup> at STP.</p>
      stem: "<p>탄산 칼슘 5.00 g이 과량의 염산과 반응해요:</p><p><span class=\"chem\">CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)</span></p><p>생기는 이산화 탄소의 부피를 STP에서 dm<sup>3</sup> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: <i>n</i>(CaCO<sub>3</sub>) = 5.00 ÷ 100.09. The ratio CaCO<sub>3</sub> : CO<sub>2</sub> is 1 : 1.
        "<i>n</i>(CaCO<sub>3</sub>) = 5.00 ÷ 100.09. CaCO<sub>3</sub> : CO<sub>2</sub>의 비는 1 : 1이에요.",
        // EN: At STP, <i>V</i> = <i>n</i> × 22.7 dm<sup>3</sup> mol<sup>−1</sup>.
        "STP에서 <i>V</i> = <i>n</i> × 22.7 dm<sup>3</sup> mol<sup>−1</sup>.",
      ],
      // EN: <div class="worked__math"><i>n</i>(CO<sub>2</sub>) = <i>n</i>(CaCO<sub>3</sub>) = 5.00 ÷ 100.09 = 0.049955 mol</div><div class="worked__math"><i>V</i> = 0.049955 × 22.7 = 1.134 dm<sup>3</sup> = <strong>1.13 dm<sup>3</sup></strong></div>
      solution: "<div class=\"worked__math\"><i>n</i>(CO<sub>2</sub>) = <i>n</i>(CaCO<sub>3</sub>) = 5.00 ÷ 100.09 = 0.049955 mol</div><div class=\"worked__math\"><i>V</i> = 0.049955 × 22.7 = 1.134 dm<sup>3</sup> = <strong>1.13 dm<sup>3</sup></strong></div>",
    },

    // ── r2-1-q014 · mcq · exam · SL · Reactivity 2.1.2 · 1 mark
    "r2-1-q014": {
      // EN: <p><span class="chem">C3H8(g) + 5O2(g) -> 3CO2(g) + 4H2O(l)</span></p><p>What volume of oxygen, at STP, is needed to burn 0.100 mol of propane completely?</p>
      stem: "<p><span class=\"chem\">C3H8(g) + 5O2(g) -> 3CO2(g) + 4H2O(l)</span></p><p>propane 0.100 mol을 완전 연소시키는 데 필요한 산소의 부피는 STP에서 얼마인가요?</p>",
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
        "<i>n</i>(O<sub>2</sub>) = 5 × 0.100 mol.",
        // EN: Multiply by the molar volume from the data booklet.
        "데이터 부클릿의 몰 부피를 곱하세요.",
      ],
      // EN: <div class="worked__math"><i>n</i>(O<sub>2</sub>) = 0.100 × 5 = 0.500 mol</div><div class="worked__math"><i>V</i> = 0.500 × 22.7 = 11.35 dm<sup>3</sup> ≈ <strong>11.4 dm<sup>3</sup></strong></div>
      solution: "<div class=\"worked__math\"><i>n</i>(O<sub>2</sub>) = 0.100 × 5 = 0.500 mol</div><div class=\"worked__math\"><i>V</i> = 0.500 × 22.7 = 11.35 dm<sup>3</sup> ≈ <strong>11.4 dm<sup>3</sup></strong></div>",
      misconception: {
        // EN (option A): You divided by 5 instead of multiplying: 0.100 ÷ 5 = 0.0200 mol. Each propane needs 5 oxygen molecules, so you need more oxygen, not less.
        "0": "5로 곱하지 않고 나눴어요: 0.100 ÷ 5 = 0.0200 mol. propane 하나에 산소 분자 5개가 필요하므로 산소가 더 적은 게 아니라 더 많이 필요해요.",
        // EN (option B): This is the volume of 0.100 mol of gas. The equation needs 5 mol of O<sub>2</sub> for every mol of propane.
        "1": "이것은 기체 0.100 mol의 부피예요. 반응식은 propane 1 mol마다 O<sub>2</sub> 5 mol이 필요하다고 해요.",
        // EN (option C): You used 22.4 dm<sup>3</sup> mol<sup>−1</sup>. The data booklet value at STP (100 kPa) is 22.7.
        "2": "22.4 dm<sup>3</sup> mol<sup>−1</sup>를 썼어요. STP(100 kPa)에서 데이터 부클릿의 값은 22.7이에요.",
      },
    },

    // ── r2-1-q015 · numeric · exam · SL · Reactivity 2.1.2 · 2 marks
    "r2-1-q015": {
      // EN: <p>Hydrogen is made by adding zinc to excess dilute hydrochloric acid:</p><p><span class="chem">Zn(s) + 2HCl(aq) -> ZnCl2(aq) + H2(g)</span></p><p>Calculate the mass of zinc, in g, needed to make 150 cm<sup>3</sup> of hydrogen measured at STP.</p>
      stem: "<p>묽은 염산을 과량으로 넣고 아연을 넣어 수소를 만들어요:</p><p><span class=\"chem\">Zn(s) + 2HCl(aq) -> ZnCl2(aq) + H2(g)</span></p><p>STP에서 잰 수소 150 cm<sup>3</sup>를 만드는 데 필요한 아연의 질량을 g 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: Convert 150 cm<sup>3</sup> to dm<sup>3</sup> before dividing by 22.7.
        "22.7로 나누기 전에 150 cm<sup>3</sup>를 dm<sup>3</sup>로 바꾸세요.",
        // EN: Zn : H<sub>2</sub> = 1 : 1, and <i>A</i><sub>r</sub>(Zn) = 65.38.
        "Zn : H<sub>2</sub> = 1 : 1이고 <i>A</i><sub>r</sub>(Zn) = 65.38이에요.",
      ],
      // EN: <div class="worked__math"><i>n</i>(H<sub>2</sub>) = 0.150 dm<sup>3</sup> ÷ 22.7 dm<sup>3</sup> mol<sup>−1</sup> = 6.6079 × 10<sup>−3</sup> mol = <i>n</i>(Zn)</div><div class="worked__math"><i>m</i>(Zn) = 6.6079 × 10<sup>−3</sup> × 65.38 = 0.432 g</div><p><strong>0.432 g</strong>. Using 150 instead of 0.150 gives an answer 1000 times too big.</p>
      solution: "<div class=\"worked__math\"><i>n</i>(H<sub>2</sub>) = 0.150 dm<sup>3</sup> ÷ 22.7 dm<sup>3</sup> mol<sup>−1</sup> = 6.6079 × 10<sup>−3</sup> mol = <i>n</i>(Zn)</div><div class=\"worked__math\"><i>m</i>(Zn) = 6.6079 × 10<sup>−3</sup> × 65.38 = 0.432 g</div><p><strong>0.432 g</strong>. 0.150 대신 150을 쓰면 답이 1000배 커져요.</p>",
    },

    // ── r2-1-q016 · numeric · foundation · SL · Reactivity 2.1.2 · 1 mark
    "r2-1-q016": {
      // EN: <p><span class="chem">2C2H6(g) + 7O2(g) -> 4CO2(g) + 6H2O(l)</span></p><p>What volume of oxygen, in cm<sup>3</sup>, reacts with 20.0 cm<sup>3</sup> of ethane? Both volumes are measured at the same temperature and pressure.</p>
      stem: "<p><span class=\"chem\">2C2H6(g) + 7O2(g) -> 4CO2(g) + 6H2O(l)</span></p><p>ethane 20.0 cm<sup>3</sup>와 반응하는 산소의 부피는 몇 cm<sup>3</sup>인가요? 두 부피는 같은 온도와 압력에서 쟀어요.</p>",
      hints: [
        // EN: Avogadro’s law: for gases at the same T and p, the volume ratio equals the mole ratio.
        "아보가드로 법칙: 같은 T와 p의 기체에서 부피비는 몰비와 같아요.",
        // EN: C<sub>2</sub>H<sub>6</sub> : O<sub>2</sub> = 2 : 7.
        "C<sub>2</sub>H<sub>6</sub> : O<sub>2</sub> = 2 : 7.",
      ],
      // EN: <div class="worked__math"><i>V</i>(O<sub>2</sub>) = 20.0 cm<sup>3</sup> × <span class="frac"><span>7</span><span>2</span></span> = <strong>70.0 cm<sup>3</sup></strong></div><p>No conversion to moles is needed, and the volume unit can stay as cm<sup>3</sup>.</p>
      solution: "<div class=\"worked__math\"><i>V</i>(O<sub>2</sub>) = 20.0 cm<sup>3</sup> × <span class=\"frac\"><span>7</span><span>2</span></span> = <strong>70.0 cm<sup>3</sup></strong></div><p>몰로 바꿀 필요가 없고, 부피 단위도 cm<sup>3</sup> 그대로 둘 수 있어요.</p>",
    },

    // ── r2-1-q017 · numeric · foundation · SL · Reactivity 2.1.2 · 1 mark
    "r2-1-q017": {
      // EN: <p>25.0 cm<sup>3</sup> of 0.100 mol dm<sup>−3</sup> sodium hydroxide is exactly neutralized by sulfuric acid:</p><p><span class="chem">H2SO4(aq) + 2NaOH(aq) -> Na2SO4(aq) + 2H2O(l)</span></p><p>Calculate the amount, in mol, of sulfuric acid that reacted.</p>
      stem: "<p>0.100 mol dm<sup>−3</sup> 수산화 나트륨 25.0 cm<sup>3</sup>가 황산에 의해 정확히 중화돼요:</p><p><span class=\"chem\">H2SO4(aq) + 2NaOH(aq) -> Na2SO4(aq) + 2H2O(l)</span></p><p>반응한 황산의 양을 mol 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: <i>n</i>(NaOH) = <i>C</i> × <i>V</i>, with <i>V</i> in dm<sup>3</sup>.
        "<i>n</i>(NaOH) = <i>C</i> × <i>V</i>. 이때 <i>V</i>는 dm<sup>3</sup> 단위예요.",
        // EN: H<sub>2</sub>SO<sub>4</sub> : NaOH = 1 : 2, so halve it.
        "H<sub>2</sub>SO<sub>4</sub> : NaOH = 1 : 2이므로 반으로 나누세요.",
      ],
      // EN: <div class="worked__math"><i>n</i>(NaOH) = 0.100 × 0.0250 = 2.50 × 10<sup>−3</sup> mol</div><div class="worked__math"><i>n</i>(H<sub>2</sub>SO<sub>4</sub>) = 2.50 × 10<sup>−3</sup> × <span class="frac"><span>1</span><span>2</span></span> = <strong>1.25 × 10<sup>−3</sup> mol</strong></div>
      solution: "<div class=\"worked__math\"><i>n</i>(NaOH) = 0.100 × 0.0250 = 2.50 × 10<sup>−3</sup> mol</div><div class=\"worked__math\"><i>n</i>(H<sub>2</sub>SO<sub>4</sub>) = 2.50 × 10<sup>−3</sup> × <span class=\"frac\"><span>1</span><span>2</span></span> = <strong>1.25 × 10<sup>−3</sup> mol</strong></div>",
    },

    // ── r2-1-q018 · numeric · exam · SL · Reactivity 2.1.2 · 3 marks
    "r2-1-q018": {
      // EN: <p>25.00 cm<sup>3</sup> of sodium hydroxide solution was titrated with 0.0500 mol dm<sup>−3</sup> sulfuric acid. The mean of the concordant titres was 21.60 cm<sup>3</sup>.</p><p><span class="chem">H2SO4(aq) + 2NaOH(aq) -> Na2SO4(aq) + 2H2O(l)</span></p><p>Calculate the concentration of the sodium hydroxide, in mol dm<sup>−3</sup>.</p>
      stem: "<p>수산화 나트륨 용액 25.00 cm<sup>3</sup>를 0.0500 mol dm<sup>−3</sup> 황산으로 적정했어요. 일치하는 적정량의 평균은 21.60 cm<sup>3</sup>였어요.</p><p><span class=\"chem\">H2SO4(aq) + 2NaOH(aq) -> Na2SO4(aq) + 2H2O(l)</span></p><p>수산화 나트륨의 농도를 mol dm<sup>−3</sup> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: Start with the solution for which you know both <i>C</i> and <i>V</i>: the acid.
        "<i>C</i>와 <i>V</i>를 모두 아는 용액, 즉 산에서 시작하세요.",
        // EN: NaOH : H<sub>2</sub>SO<sub>4</sub> = 2 : 1. Then divide by 0.02500 dm<sup>3</sup>.
        "NaOH : H<sub>2</sub>SO<sub>4</sub> = 2 : 1. 그다음 0.02500 dm<sup>3</sup>로 나누세요.",
      ],
      // EN: <div class="worked__math"><i>n</i>(H<sub>2</sub>SO<sub>4</sub>) = 0.0500 × 0.02160 = 1.080 × 10<sup>−3</sup> mol</div><div class="worked__math"><i>n</i>(NaOH) = 2 × 1.080 × 10<sup>−3</sup> = 2.160 × 10<sup>−3</sup> mol</div><div class="worked__math"><i>C</i>(NaOH) = 2.160 × 10<sup>−3</sup> ÷ 0.02500 = <strong>0.0864 mol dm<sup>−3</sup></strong></div><p>Using a 1 : 1 ratio gives 0.0432 mol dm<sup>−3</sup>, half the true value.</p>
      solution: "<div class=\"worked__math\"><i>n</i>(H<sub>2</sub>SO<sub>4</sub>) = 0.0500 × 0.02160 = 1.080 × 10<sup>−3</sup> mol</div><div class=\"worked__math\"><i>n</i>(NaOH) = 2 × 1.080 × 10<sup>−3</sup> = 2.160 × 10<sup>−3</sup> mol</div><div class=\"worked__math\"><i>C</i>(NaOH) = 2.160 × 10<sup>−3</sup> ÷ 0.02500 = <strong>0.0864 mol dm<sup>−3</sup></strong></div><p>Using a 1 : 1 ratio gives 0.0432 mol dm<sup>−3</sup>, half the true value.</p>",
    },

    // ── r2-1-q019 · mcq · exam · SL · Reactivity 2.1.2 · 1 mark
    "r2-1-q019": {
      // EN: <p>What volume of 0.200 mol dm<sup>−3</sup> sodium hydroxide exactly neutralizes 20.0 cm<sup>3</sup> of 0.150 mol dm<sup>−3</sup> sulfuric acid?</p><p><span class="chem">H2SO4(aq) + 2NaOH(aq) -> Na2SO4(aq) + 2H2O(l)</span></p>
      stem: "<p>0.150 mol dm<sup>−3</sup> 황산 20.0 cm<sup>3</sup>를 정확히 중화하는 0.200 mol dm<sup>−3</sup> 수산화 나트륨의 부피는 얼마인가요?</p><p><span class=\"chem\">H2SO4(aq) + 2NaOH(aq) -> Na2SO4(aq) + 2H2O(l)</span></p>",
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
        "<i>n</i>(H<sub>2</sub>SO<sub>4</sub>) = 0.150 × 0.0200. 그다음 1 : 2의 비를 쓰세요.",
        // EN: <i>V</i> = <i>n</i> ÷ <i>C</i> gives dm<sup>3</sup>.
        "<i>V</i> = <i>n</i> ÷ <i>C</i>는 dm<sup>3</sup> 단위로 나와요.",
      ],
      // EN: <div class="worked__math"><i>n</i>(H<sub>2</sub>SO<sub>4</sub>) = 0.150 × 0.0200 = 3.00 × 10<sup>−3</sup> mol</div><div class="worked__math"><i>n</i>(NaOH) = 6.00 × 10<sup>−3</sup> mol</div><div class="worked__math"><i>V</i> = 6.00 × 10<sup>−3</sup> ÷ 0.200 = 0.0300 dm<sup>3</sup> = <strong>30.0 cm<sup>3</sup></strong></div>
      solution: "<div class=\"worked__math\"><i>n</i>(H<sub>2</sub>SO<sub>4</sub>) = 0.150 × 0.0200 = 3.00 × 10<sup>−3</sup> mol</div><div class=\"worked__math\"><i>n</i>(NaOH) = 6.00 × 10<sup>−3</sup> mol</div><div class=\"worked__math\"><i>V</i> = 6.00 × 10<sup>−3</sup> ÷ 0.200 = 0.0300 dm<sup>3</sup> = <strong>30.0 cm<sup>3</sup></strong></div>",
      misconception: {
        // EN (option A): The ratio is inverted: you halved the amount of acid. Two NaOH are needed for every H<sub>2</sub>SO<sub>4</sub>, so double it.
        "0": "비를 거꾸로 썼어요. 산의 양을 반으로 나눴어요. H<sub>2</sub>SO<sub>4</sub> 하나마다 NaOH가 두 개 필요하므로 두 배로 하세요.",
        // EN (option C): This assumes a 1 : 1 ratio. Sulfuric acid is diprotic and reacts with 2 NaOH.
        "2": "1 : 1의 비라고 가정했어요. 황산은 2가 산이어서 NaOH 2개와 반응해요.",
        // EN (option D): 0.0300 is the volume in dm<sup>3</sup>. Convert to cm<sup>3</sup> by multiplying by 1000.
        "3": "0.0300은 dm<sup>3</sup> 단위의 부피예요. 1000을 곱해 cm<sup>3</sup>로 바꾸세요.",
      },
    },

    // ── r2-1-q020 · numeric · challenge · SL · Reactivity 2.1.2 · 4 marks
    "r2-1-q020": {
      // EN: <p>A 25.00 cm<sup>3</sup> portion of sodium carbonate solution is titrated with 0.105 mol dm<sup>−3</sup> hydrochloric acid:</p><p><span class="chem">Na2CO3(aq) + 2HCl(aq) -> 2NaCl(aq) + H2O(l) + CO2(g)</span></p><div class="table-scroll"><table class="data"><caption>Titres</caption><thead><tr><th scope="col">Run</th><th scope="col" class="num">Rough</th><th scope="col" class="num">1</th><th scope="col" class="num">2</th><th scope="col" class="num">3</th></tr></thead><tbody><tr><th scope="row">Titre / cm<sup>3</sup></th><td class="num">23.10</td><td class="num">22.45</td><td class="num">22.70</td><td class="num">22.50</td></tr></tbody></table></div><p>Using only the concordant titres, calculate the concentration of the sodium carbonate solution, in mol dm<sup>−3</sup>.</p>
      stem: "<p>탄산 나트륨 용액 25.00 cm<sup>3</sup>를 0.105 mol dm<sup>−3</sup> 염산으로 적정해요:</p><p><span class=\"chem\">Na2CO3(aq) + 2HCl(aq) -> 2NaCl(aq) + H2O(l) + CO2(g)</span></p><div class=\"table-scroll\"><table class=\"data\"><caption>적정량</caption><thead><tr><th scope=\"col\">실험</th><th scope=\"col\" class=\"num\">예비</th><th scope=\"col\" class=\"num\">1</th><th scope=\"col\" class=\"num\">2</th><th scope=\"col\" class=\"num\">3</th></tr></thead><tbody><tr><th scope=\"row\">적정량 / cm<sup>3</sup></th><td class=\"num\">23.10</td><td class=\"num\">22.45</td><td class=\"num\">22.70</td><td class=\"num\">22.50</td></tr></tbody></table></div><p>일치하는 적정량만 사용해 탄산 나트륨 용액의 농도를 mol dm<sup>−3</sup> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: Concordant titres agree within 0.10 cm<sup>3</sup>. Which two are they? The rough titre is never used.
        "일치하는 적정량은 0.10 cm<sup>3</sup> 이내로 일치해요. 어느 두 값일까요? 예비 적정량은 절대 쓰지 않아요.",
        // EN: Mean titre = (22.45 + 22.50) ÷ 2. Then n(HCl), the 1 : 2 ratio, and divide by 0.02500 dm<sup>3</sup>.
        "평균 적정량 = (22.45 + 22.50) ÷ 2. 그다음 n(HCl), 1 : 2의 비, 그리고 0.02500 dm<sup>3</sup>로 나누기를 해요.",
      ],
      // EN: <div class="worked__math">mean titre = (22.45 + 22.50) ÷ 2 = 22.475 cm<sup>3</sup></div><div class="worked__math"><i>n</i>(HCl) = 0.105 × 0.022475 = 2.3599 × 10<sup>−3</sup> mol</div><div class="worked__math"><i>n</i>(Na<sub>2</sub>CO<sub>3</sub>) = 2.3599 × 10<sup>−3</sup> ÷ 2 = 1.1799 × 10<sup>−3</sup> mol</div><div class="worked__math"><i>C</i> = 1.1799 × 10<sup>−3</sup> ÷ 0.02500 = <strong>0.0472 mol dm<sup>−3</sup></strong></div><p>Averaging runs 1 to 3 gives 0.0474 mol dm<sup>−3</sup>; including the rough titre as well makes it worse.</p>
      solution: "<div class=\"worked__math\">평균 적정량 = (22.45 + 22.50) ÷ 2 = 22.475 cm<sup>3</sup></div><div class=\"worked__math\"><i>n</i>(HCl) = 0.105 × 0.022475 = 2.3599 × 10<sup>−3</sup> mol</div><div class=\"worked__math\"><i>n</i>(Na<sub>2</sub>CO<sub>3</sub>) = 2.3599 × 10<sup>−3</sup> ÷ 2 = 1.1799 × 10<sup>−3</sup> mol</div><div class=\"worked__math\"><i>C</i> = 1.1799 × 10<sup>−3</sup> ÷ 0.02500 = <strong>0.0472 mol dm<sup>−3</sup></strong></div><p>실험 1~3의 평균을 내면 0.0474 mol dm<sup>−3</sup>이 나와요. 예비 적정량까지 포함하면 더 나빠져요.</p>",
    },

    // ── r2-1-q021 · multi · exam · SL · Reactivity 2.1.2 · 2 marks
    "r2-1-q021": {
      // EN: <p>0.0200 mol of magnesium reacts completely with excess hydrochloric acid:</p><p><span class="chem">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span></p><p>Which statements are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>마그네슘 0.0200 mol이 과량의 염산과 완전히 반응해요:</p><p><span class=\"chem\">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span></p><p>옳은 설명은 어느 것인가요? 해당하는 것을 <strong>모두</strong> 고르세요.</p>",
      options: [
        // EN: 0.0400 mol of HCl reacts.
        "HCl 0.0400 mol이 반응해요.",
        // EN: 0.0200 mol of HCl reacts.
        "HCl 0.0200 mol이 반응해요.",
        // EN: The volume of hydrogen formed is 0.454 dm<sup>3</sup> at STP.
        "STP에서 생기는 수소의 부피는 0.454 dm<sup>3</sup>예요.",
        // EN: The mass of magnesium chloride formed is 1.90 g.
        "생기는 염화 마그네슘의 질량은 1.90 g이에요.",
        // EN: The volume of hydrogen formed is 0.227 dm<sup>3</sup> at STP.
        "STP에서 생기는 수소의 부피는 0.227 dm<sup>3</sup>예요.",
      ],
      hints: [
        // EN: Use the coefficients: Mg : HCl : MgCl<sub>2</sub> : H<sub>2</sub> = 1 : 2 : 1 : 1.
        "계수를 이용하세요: Mg : HCl : MgCl<sub>2</sub> : H<sub>2</sub> = 1 : 2 : 1 : 1.",
        // EN: <i>M</i>(MgCl<sub>2</sub>) = 24.31 + 2(35.45) = 95.21 g mol<sup>−1</sup>.
        "<i>M</i>(MgCl<sub>2</sub>) = 24.31 + 2(35.45) = 95.21 g mol<sup>−1</sup>.",
      ],
      // EN: <div class="worked__math"><i>n</i>(HCl) = 2 × 0.0200 = 0.0400 mol</div><div class="worked__math"><i>V</i>(H<sub>2</sub>) = 0.0200 × 22.7 = 0.454 dm<sup>3</sup></div><div class="worked__math"><i>m</i>(MgCl<sub>2</sub>) = 0.0200 × 95.21 = 1.90 g</div>
      solution: "<div class=\"worked__math\"><i>n</i>(HCl) = 2 × 0.0200 = 0.0400 mol</div><div class=\"worked__math\"><i>V</i>(H<sub>2</sub>) = 0.0200 × 22.7 = 0.454 dm<sup>3</sup></div><div class=\"worked__math\"><i>m</i>(MgCl<sub>2</sub>) = 0.0200 × 95.21 = 1.90 g</div>",
      misconception: {
        // EN (option B): This assumes 1 : 1. The equation needs 2 HCl for each Mg.
        "1": "1 : 1이라고 가정했어요. 반응식은 Mg 하나마다 HCl 2개가 필요하다고 해요.",
        // EN (option E): Mg : H<sub>2</sub> is 1 : 1, so 0.0200 mol of H<sub>2</sub> forms, not 0.0100 mol.
        "4": "Mg : H<sub>2</sub>는 1 : 1이므로 H<sub>2</sub>는 0.0100 mol이 아니라 0.0200 mol이 생겨요.",
      },
    },

    // ── r2-1-q022 · order · exam · SL · Reactivity 2.1.2 · 2 marks
    "r2-1-q022": {
      // EN: <p>A titration is used to find the concentration of an acid. Put the steps of the calculation in order.</p>
      stem: "<p>적정으로 산의 농도를 구해요. 계산 단계를 순서대로 놓으세요.</p>",
      options: [
        // EN: Choose the concordant titres and calculate their mean.
        "일치하는 적정량을 골라 그 평균을 구해요.",
        // EN: Convert the mean titre from cm<sup>3</sup> to dm<sup>3</sup>.
        "평균 적정량을 cm<sup>3</sup>에서 dm<sup>3</sup>로 바꿔요.",
        // EN: Calculate the amount of the solution of known concentration with <i>n</i> = <i>CV</i>.
        "<i>n</i> = <i>CV</i>로 농도를 아는 용액의 양을 계산해요.",
        // EN: Use the mole ratio in the balanced equation to find the amount of acid.
        "균형 맞춘 반응식의 몰비를 써서 산의 양을 구해요.",
        // EN: Divide the amount of acid by the volume of acid used, in dm<sup>3</sup>.
        "산의 양을 사용한 산의 부피(dm<sup>3</sup>)로 나눠요.",
      ],
      hints: [
        // EN: You cannot use <i>n</i> = <i>CV</i> until you have a single volume in dm<sup>3</sup>.
        "부피 하나를 dm<sup>3</sup>로 정하기 전에는 <i>n</i> = <i>CV</i>를 쓸 수 없어요.",
        // EN: The mole ratio always comes between “amount of what you know” and “amount of what you want”.
        "몰비는 항상 “아는 것의 양”과 “구하려는 것의 양” 사이에 와요.",
      ],
      // EN: <p>Mean titre → dm<sup>3</sup> → moles of the known solution → mole ratio → concentration of the unknown. It is the three-step spine with a unit conversion at the start.</p>
      solution: "<p>평균 적정량 → dm<sup>3</sup> → 아는 용액의 몰 → 몰비 → 모르는 용액의 농도. 시작할 때 단위 변환이 하나 더 들어갈 뿐, 세 단계 뼈대는 그대로예요.</p>",
    },

    // ── r2-1-q023 · mcq · foundation · SL · Reactivity 2.1.3 · 1 mark
    "r2-1-q023": {
      // EN: <p>Which statement describes the <strong>limiting reactant</strong>?</p>
      stem: "<p><strong>한계 반응물</strong>을 설명하는 것은 어느 것인가요?</p>",
      options: [
        // EN: The reactant with the smallest mass at the start.
        "처음에 질량이 가장 작은 반응물.",
        // EN: The reactant with the smallest number of moles at the start.
        "처음에 몰이 가장 작은 반응물.",
        // EN: The reactant that is completely used up first, so it fixes the maximum amount of product.
        "먼저 완전히 소모되어 생성물의 최대량을 정하는 반응물.",
        // EN: The reactant that is left over when the reaction stops.
        "반응이 멈췄을 때 남아 있는 반응물.",
      ],
      hints: [
        // EN: When the limiting reactant runs out, the reaction stops.
        "한계 반응물이 바닥나면 반응이 멈춰요.",
      ],
      // EN: <p>The limiting reactant is used up first. The amount of product is calculated from it: it determines the theoretical yield.</p>
      solution: "<p>한계 반응물이 먼저 소모돼요. 생성물의 양은 이것으로 계산해요. 이것이 이론적 수득량을 정해요.</p>",
      misconception: {
        // EN (option A): Mass does not decide it. 2 g of hydrogen is more than 16 g of oxygen in moles, and in some reactions it is in excess.
        "0": "질량으로는 정해지지 않아요. 수소 2 g은 몰로 따지면 산소 16 g보다 많고, 어떤 반응에서는 과량이에요.",
        // EN (option B): The number of moles must be compared using the coefficients. A reactant with fewer moles can still be in excess if the equation needs less of it.
        "1": "몰은 계수를 써서 비교해야 해요. 반응식에서 필요한 양이 더 적으면, 몰이 더 적은 반응물도 과량일 수 있어요.",
        // EN (option D): That is the excess reactant.
        "3": "그것은 과량 반응물이에요.",
      },
    },

    // ── r2-1-q024 · mcq · foundation · SL · Reactivity 2.1.3 · 1 mark
    "r2-1-q024": {
      // EN: <p>3.0 mol of hydrogen is mixed with 2.0 mol of oxygen and ignited: <span class="chem">2H2(g) + O2(g) -> 2H2O(l)</span>.</p><p>Which is the limiting reactant, and why?</p>
      stem: "<p>수소 3.0 mol과 산소 2.0 mol을 섞어 점화해요: <span class=\"chem\">2H2(g) + O2(g) -> 2H2O(l)</span>.</p><p>한계 반응물은 무엇이고, 그 까닭은 무엇인가요?</p>",
      options: [
        // EN: <span class="chem">O2</span>, because there are fewer moles of oxygen.
        "<span class=\"chem\">O2</span>. 산소의 몰이 더 적기 때문이에요.",
        // EN: <span class="chem">H2</span>, because there are more moles of hydrogen, so it reacts faster.
        "<span class=\"chem\">H2</span>. 수소의 몰이 더 많아서 더 빨리 반응하기 때문이에요.",
        // EN: <span class="chem">O2</span>, because oxygen has the larger molar mass.
        "<span class=\"chem\">O2</span>. 산소의 몰 질량이 더 크기 때문이에요.",
        // EN: <span class="chem">H2</span>, because 3.0 ÷ 2 = 1.5 is smaller than 2.0 ÷ 1 = 2.0.
        "<span class=\"chem\">H2</span>. 3.0 ÷ 2 = 1.5가 2.0 ÷ 1 = 2.0보다 작기 때문이에요.",
      ],
      hints: [
        // EN: Divide each amount by its coefficient.
        "각 양을 계수로 나누세요.",
      ],
      // EN: <div class="worked__math">H<sub>2</sub>: 3.0 ÷ 2 = 1.5; O<sub>2</sub>: 2.0 ÷ 1 = 2.0</div><p>1.5 is smaller, so <strong>H<sub>2</sub> is limiting</strong>. 1.5 mol of O<sub>2</sub> reacts and 0.5 mol is left over.</p>
      solution: "<div class=\"worked__math\">H<sub>2</sub>: 3.0 ÷ 2 = 1.5; O<sub>2</sub>: 2.0 ÷ 1 = 2.0</div><p>1.5가 더 작으므로 <strong>H<sub>2</sub>가 한계 반응물</strong>이에요. O<sub>2</sub> 1.5 mol이 반응하고 0.5 mol이 남아요.</p>",
      misconception: {
        // EN (option A): Comparing moles without the coefficients is the classic error. Each O<sub>2</sub> needs two H<sub>2</sub>, so 2.0 mol of O<sub>2</sub> would need 4.0 mol of H<sub>2</sub>.
        "0": "계수 없이 몰을 비교하는 것은 대표적인 실수예요. O<sub>2</sub> 하나마다 H<sub>2</sub>가 두 개 필요하므로, O<sub>2</sub> 2.0 mol에는 H<sub>2</sub> 4.0 mol이 필요해요.",
        // EN (option B): The answer is right but the reason is wrong. The limiting reactant is about amounts and the mole ratio, not about speed.
        "1": "답은 맞지만 이유가 틀렸어요. 한계 반응물은 양과 몰비에 관한 것이고, 속도와는 관계없어요.",
        // EN (option C): Molar mass does not decide which reactant runs out. Compare amounts in moles divided by the coefficients.
        "2": "어느 반응물이 바닥나는지는 몰 질량으로 정해지지 않아요. 몰을 계수로 나눈 값을 비교하세요.",
      },
    },

    // ── r2-1-q025 · numeric · foundation · SL · Reactivity 2.1.3 · 2 marks
    "r2-1-q025": {
      // EN: <p>2.00 mol of nitrogen and 4.50 mol of hydrogen react: <span class="chem">N2(g) + 3H2(g) -> 2NH3(g)</span>. Assume the reaction goes to completion.</p><p>Calculate the theoretical yield of ammonia, in mol.</p>
      stem: "<p>질소 2.00 mol과 수소 4.50 mol이 반응해요: <span class=\"chem\">N2(g) + 3H2(g) -> 2NH3(g)</span>. 반응이 완결된다고 가정해요.</p><p>암모니아의 이론적 수득량을 mol 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: N<sub>2</sub>: 2.00 ÷ 1; H<sub>2</sub>: 4.50 ÷ 3. Which is smaller?
        "N<sub>2</sub>: 2.00 ÷ 1; H<sub>2</sub>: 4.50 ÷ 3. 어느 쪽이 더 작은가요?",
        // EN: Calculate the ammonia from the limiting reactant, H<sub>2</sub>.
        "암모니아는 한계 반응물인 H<sub>2</sub>로 계산하세요.",
      ],
      // EN: <div class="worked__math">N<sub>2</sub>: 2.00 ÷ 1 = 2.00; H<sub>2</sub>: 4.50 ÷ 3 = 1.50, so H<sub>2</sub> is limiting</div><div class="worked__math"><i>n</i>(NH<sub>3</sub>) = 4.50 × <span class="frac"><span>2</span><span>3</span></span> = <strong>3.00 mol</strong></div><p>Working from nitrogen would give 4.00 mol, which is impossible because there is not enough hydrogen.</p>
      solution: "<div class=\"worked__math\">N<sub>2</sub>: 2.00 ÷ 1 = 2.00; H<sub>2</sub>: 4.50 ÷ 3 = 1.50이므로 H<sub>2</sub>가 한계</div><div class=\"worked__math\"><i>n</i>(NH<sub>3</sub>) = 4.50 × <span class=\"frac\"><span>2</span><span>3</span></span> = <strong>3.00 mol</strong></div><p>질소로 계산하면 4.00 mol이 나오는데, 수소가 부족해서 불가능한 값이에요.</p>",
    },

    // ── r2-1-q026 · numeric · exam · SL · Reactivity 2.1.3 · 3 marks
    "r2-1-q026": {
      // EN: <p>5.00 g of aluminium is heated with 15.0 g of chlorine: <span class="chem">2Al(s) + 3Cl2(g) -> 2AlCl3(s)</span>.</p><p>Calculate the maximum mass of aluminium chloride that can form, in g.</p>
      stem: "<p>알루미늄 5.00 g을 염소 15.0 g과 함께 가열해요: <span class=\"chem\">2Al(s) + 3Cl2(g) -> 2AlCl3(s)</span>.</p><p>생길 수 있는 염화 알루미늄의 최대 질량을 g 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: <i>n</i>(Al) = 5.00 ÷ 26.98; <i>n</i>(Cl<sub>2</sub>) = 15.0 ÷ 70.90. Divide each by its coefficient.
        "<i>n</i>(Al) = 5.00 ÷ 26.98; <i>n</i>(Cl<sub>2</sub>) = 15.0 ÷ 70.90. 각각을 계수로 나누세요.",
        // EN: Cl<sub>2</sub> is limiting. AlCl<sub>3</sub> : Cl<sub>2</sub> = 2 : 3; <i>M</i>(AlCl<sub>3</sub>) = 133.33 g mol<sup>−1</sup>.
        "Cl<sub>2</sub>가 한계예요. AlCl<sub>3</sub> : Cl<sub>2</sub> = 2 : 3; <i>M</i>(AlCl<sub>3</sub>) = 133.33 g mol<sup>−1</sup>.",
      ],
      // EN: <div class="worked__math"><i>n</i>(Al) = 0.18532 mol; ÷ 2 = 0.092661</div><div class="worked__math"><i>n</i>(Cl<sub>2</sub>) = 0.21157 mol; ÷ 3 = 0.070522</div><p>Cl<sub>2</sub> is limiting (the smaller value), even though its mass is larger.</p><div class="worked__math"><i>n</i>(AlCl<sub>3</sub>) = 0.21157 × <span class="frac"><span>2</span><span>3</span></span> = 0.14104 mol</div><div class="worked__math"><i>m</i> = 0.14104 × 133.33 = <strong>18.8 g</strong></div>
      solution: "<div class=\"worked__math\"><i>n</i>(Al) = 0.18532 mol; ÷ 2 = 0.092661</div><div class=\"worked__math\"><i>n</i>(Cl<sub>2</sub>) = 0.21157 mol; ÷ 3 = 0.070522</div><p>Cl<sub>2</sub>는 질량이 더 크지만 한계 반응물이에요(값이 더 작아요).</p><div class=\"worked__math\"><i>n</i>(AlCl<sub>3</sub>) = 0.21157 × <span class=\"frac\"><span>2</span><span>3</span></span> = 0.14104 mol</div><div class=\"worked__math\"><i>m</i> = 0.14104 × 133.33 = <strong>18.8 g</strong></div>",
    },

    // ── r2-1-q027 · numeric · exam · SL · Reactivity 2.1.3 · 3 marks
    "r2-1-q027": {
      // EN: <p>4.00 g of magnesium ribbon is added to 75.0 cm<sup>3</sup> of 2.00 mol dm<sup>−3</sup> hydrochloric acid:</p><p><span class="chem">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span></p><p>Calculate the mass of the excess reactant left when the reaction stops, in g.</p>
      stem: "<p>마그네슘 리본 4.00 g을 2.00 mol dm<sup>−3</sup> 염산 75.0 cm<sup>3</sup>에 넣어요:</p><p><span class=\"chem\">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span></p><p>반응이 멈췄을 때 남은 과량 반응물의 질량을 g 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: <i>n</i>(Mg) = 4.00 ÷ 24.31 and <i>n</i>(HCl) = 2.00 × 0.0750. Which is limiting?
        "<i>n</i>(Mg) = 4.00 ÷ 24.31, <i>n</i>(HCl) = 2.00 × 0.0750. 어느 쪽이 한계인가요?",
        // EN: HCl is limiting. Mg reacting = 0.150 ÷ 2 mol. Subtract its mass from 4.00 g.
        "HCl이 한계예요. 반응하는 Mg = 0.150 ÷ 2 mol. 그 질량을 4.00 g에서 빼세요.",
      ],
      // EN: <div class="worked__math"><i>n</i>(Mg) = 0.16454 mol (÷ 1 = 0.16454); <i>n</i>(HCl) = 0.150 mol (÷ 2 = 0.0750)</div><p>HCl is limiting; Mg is in excess.</p><div class="worked__math"><i>n</i>(Mg reacting) = 0.0750 mol; <i>m</i> = 0.0750 × 24.31 = 1.823 g</div><div class="worked__math"><i>m</i>(Mg left) = 4.00 − 1.823 = <strong>2.18 g</strong></div>
      solution: "<div class=\"worked__math\"><i>n</i>(Mg) = 0.16454 mol (÷ 1 = 0.16454); <i>n</i>(HCl) = 0.150 mol (÷ 2 = 0.0750)</div><p>HCl이 한계이고 Mg이 과량이에요.</p><div class=\"worked__math\"><i>n</i>(반응하는 Mg) = 0.0750 mol; <i>m</i> = 0.0750 × 24.31 = 1.823 g</div><div class=\"worked__math\"><i>m</i>(남은 Mg) = 4.00 − 1.823 = <strong>2.18 g</strong></div>",
    },

    // ── r2-1-q028 · short · exam · SL · Reactivity 2.1.3 · 3 marks
    "r2-1-q028": {
      // EN: <p>10.0 g of calcium carbonate is added to 45.0 cm<sup>3</sup> of 2.00 mol dm<sup>−3</sup> hydrochloric acid:</p><p><span class="chem">CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)</span></p><p>Determine the limiting reactant and calculate the volume of carbon dioxide produced at STP. Show your working.</p>
      stem: "<p>탄산 칼슘 10.0 g을 2.00 mol dm<sup>−3</sup> 염산 45.0 cm<sup>3</sup>에 넣어요:</p><p><span class=\"chem\">CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)</span></p><p>한계 반응물을 구하고 (determine), STP에서 생기는 이산화 탄소의 부피를 계산하시오 (calculate). 풀이 과정을 보이시오.</p>",
      hints: [
        // EN: There are fewer moles of HCl, but that alone is not a justification. Use the coefficients.
        "HCl의 몰이 더 적지만, 그것만으로는 근거가 되지 않아요. 계수를 쓰세요.",
        // EN: The CO<sub>2</sub> comes from the limiting reactant: CO<sub>2</sub> : HCl = 1 : 2.
        "CO<sub>2</sub>는 한계 반응물에서 나와요: CO<sub>2</sub> : HCl = 1 : 2.",
      ],
      // EN: <p>Working from CaCO<sub>3</sub> (the excess reactant) would give 2.27 dm<sup>3</sup>, which is impossible because the acid runs out first.</p>
      solution: "<p>CaCO<sub>3</sub>(과량 반응물)로 계산하면 2.27 dm<sup>3</sup>가 나오는데, 산이 먼저 바닥나므로 불가능한 값이에요.</p>",
      // EN: <p><i>n</i>(CaCO<sub>3</sub>) = 10.0 ÷ 100.09 = 0.0999 mol; <i>n</i>(HCl) = 2.00 × 0.0450 = 0.0900 mol.</p><p>CaCO<sub>3</sub>: 0.0999 ÷ 1 = 0.0999; HCl: 0.0900 ÷ 2 = 0.0450. HCl is limiting.</p><p><i>n</i>(CO<sub>2</sub>) = 0.0450 mol; <i>V</i> = 0.0450 × 22.7 = 1.02 dm<sup>3</sup>.</p>
      answer: "<p><i>n</i>(CaCO<sub>3</sub>) = 10.0 ÷ 100.09 = 0.0999 mol; <i>n</i>(HCl) = 2.00 × 0.0450 = 0.0900 mol.</p><p>CaCO<sub>3</sub>: 0.0999 ÷ 1 = 0.0999; HCl: 0.0900 ÷ 2 = 0.0450. HCl이 한계예요.</p><p><i>n</i>(CO<sub>2</sub>) = 0.0450 mol; <i>V</i> = 0.0450 × 22.7 = 1.02 dm<sup>3</sup>.</p>",
      markscheme: [
        // EN: M1: both amounts: n(CaCO3) = 0.0999 mol AND n(HCl) = 0.0900 mol.
        "M1: 두 양: n(CaCO3) = 0.0999 mol 그리고 n(HCl) = 0.0900 mol.",
        // EN: M2: HCl is limiting, with a comparison that uses the 1 : 2 ratio (0.0450 < 0.0999, or 0.0999 mol CaCO3 would need 0.200 mol HCl). Naming HCl without the comparison scores zero for this mark.
        "M2: HCl이 한계이고, 1 : 2의 비를 사용한 비교가 있음(0.0450 < 0.0999, 또는 CaCO3 0.0999 mol에는 HCl 0.200 mol이 필요함). 비교 없이 HCl이라고만 쓰면 이 점수는 0점.",
        // EN: M3: V(CO2) = 0.0450 × 22.7 = 1.02 dm3 (accept 1.0 dm3; ECF from M2).
        "M3: V(CO2) = 0.0450 × 22.7 = 1.02 dm3 (1.0 dm3도 인정; M2에서 오류 이어 인정).",
      ],
    },

    // ── r2-1-q029 · multi · exam · SL · Reactivity 2.1.3 · 2 marks
    "r2-1-q029": {
      // EN: <p>1.0 mol of nitrogen and 6.0 mol of hydrogen react completely: <span class="chem">N2(g) + 3H2(g) -> 2NH3(g)</span>.</p><p>Which statements are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>질소 1.0 mol과 수소 6.0 mol이 완전히 반응해요: <span class=\"chem\">N2(g) + 3H2(g) -> 2NH3(g)</span>.</p><p>옳은 설명은 어느 것인가요? 해당하는 것을 <strong>모두</strong> 고르세요.</p>",
      options: [
        // EN: Nitrogen is the limiting reactant.
        "질소가 한계 반응물이에요.",
        // EN: 3.0 mol of hydrogen is left over.
        "수소 3.0 mol이 남아요.",
        // EN: 2.0 mol of ammonia forms.
        "암모니아 2.0 mol이 생겨요.",
        // EN: Hydrogen is limiting, because 6.0 ÷ 3 is larger than 1.0 ÷ 1.
        "수소가 한계예요. 6.0 ÷ 3이 1.0 ÷ 1보다 크기 때문이에요.",
        // EN: Nitrogen is limiting because the limiting reactant always has the fewer moles.
        "질소가 한계예요. 한계 반응물은 항상 몰이 더 적기 때문이에요.",
      ],
      hints: [
        // EN: N<sub>2</sub>: 1.0 ÷ 1 = 1.0; H<sub>2</sub>: 6.0 ÷ 3 = 2.0.
        "N<sub>2</sub>: 1.0 ÷ 1 = 1.0; H<sub>2</sub>: 6.0 ÷ 3 = 2.0.",
      ],
      // EN: <div class="worked__math">N<sub>2</sub> is limiting; H<sub>2</sub> reacting = 3 × 1.0 = 3.0 mol, so 3.0 mol is left</div><div class="worked__math"><i>n</i>(NH<sub>3</sub>) = 2 × 1.0 = 2.0 mol</div>
      solution: "<div class=\"worked__math\">N<sub>2</sub>가 한계; 반응하는 H<sub>2</sub> = 3 × 1.0 = 3.0 mol이므로 3.0 mol이 남음</div><div class=\"worked__math\"><i>n</i>(NH<sub>3</sub>) = 2 × 1.0 = 2.0 mol</div>",
      misconception: {
        // EN (option D): The <em>smaller</em> value of amount ÷ coefficient marks the limiting reactant. 1.0 is smaller than 2.0, so nitrogen is limiting.
        "3": "양 ÷ 계수의 값이 <em>더 작은</em> 쪽이 한계 반응물이에요. 1.0이 2.0보다 작으므로 질소가 한계예요.",
        // EN (option E): Nitrogen is limiting here, but the general rule is false. You must compare amount ÷ coefficient.
        "4": "여기서는 질소가 한계이지만, 일반적인 규칙은 틀렸어요. 양 ÷ 계수를 비교해야 해요.",
      },
    },

    // ── r2-1-q030 · mcq · foundation · SL · Reactivity 2.1.3 · 1 mark
    "r2-1-q030": {
      // EN: <p>Which statement about the <strong>theoretical yield</strong> of a reaction is correct?</p>
      stem: "<p>반응의 <strong>이론적 수득량</strong>에 대한 설명 중 옳은 것은 어느 것인가요?</p>",
      options: [
        // EN: It is the mass of product weighed at the end of the experiment.
        "실험 마지막에 잰 생성물의 질량이에요.",
        // EN: It is calculated from the amount of the reactant that is in excess.
        "과량인 반응물의 양으로 계산해요.",
        // EN: It is the total mass of all the reactants.
        "모든 반응물의 전체 질량이에요.",
        // EN: It is calculated from the amount of the limiting reactant using the balanced equation.
        "균형 맞춘 반응식을 써서 한계 반응물의 양으로 계산해요.",
      ],
      hints: [
        // EN: Theoretical means calculated, not measured.
        "이론적이라는 것은 측정한 것이 아니라 계산한 것이라는 뜻이에요.",
      ],
      // EN: <p>The theoretical yield is the maximum amount of product, calculated from the limiting reactant with the mole ratio, assuming complete reaction and no losses. The experimental yield is what is actually obtained.</p>
      solution: "<p>이론적 수득량은 완전히 반응하고 손실이 없다고 가정할 때 한계 반응물에서 몰비로 계산한 생성물의 최대량이에요. 실험적 수득량은 실제로 얻은 양이에요.</p>",
      misconception: {
        // EN (option A): That is the experimental (actual) yield.
        "0": "그것은 실험적(실제) 수득량이에요.",
        // EN (option B): The excess reactant is not all used, so it cannot set the maximum amount of product.
        "1": "과량 반응물은 모두 쓰이지 않으므로 생성물의 최대량을 정할 수 없어요.",
        // EN (option C): The total mass of reactants equals the total mass of <em>all</em> products, not the yield of one product.
        "2": "반응물의 전체 질량은 생성물 하나의 수득량이 아니라 <em>모든</em> 생성물의 전체 질량과 같아요.",
      },
    },

    // ── r2-1-q031 · numeric · challenge · SL · Reactivity 2.1.3 · 3 marks
    "r2-1-q031": {
      // EN: <p>25.0 cm<sup>3</sup> of methane is mixed with 40.0 cm<sup>3</sup> of oxygen and ignited:</p><p><span class="chem">CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)</span></p><p>The mixture is cooled back to the original temperature and pressure, where water is a liquid. Calculate the total volume of gas remaining, in cm<sup>3</sup>.</p>
      stem: "<p>methane 25.0 cm<sup>3</sup>를 산소 40.0 cm<sup>3</sup>와 섞어 점화해요:</p><p><span class=\"chem\">CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)</span></p><p>혼합물을 처음 온도와 압력으로 식히면 물은 액체예요. 남은 기체의 전체 부피를 cm<sup>3</sup> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: Volume ratio = mole ratio. CH<sub>4</sub>: 25.0 ÷ 1; O<sub>2</sub>: 40.0 ÷ 2. Which is limiting?
        "부피비 = 몰비. CH<sub>4</sub>: 25.0 ÷ 1; O<sub>2</sub>: 40.0 ÷ 2. 어느 쪽이 한계인가요?",
        // EN: O<sub>2</sub> is limiting. Find the methane left over and the CO<sub>2</sub> formed. The water is liquid.
        "O<sub>2</sub>가 한계예요. 남은 methane과 생긴 CO<sub>2</sub>를 구하세요. 물은 액체예요.",
      ],
      // EN: <div class="worked__math">CH<sub>4</sub>: 25.0 ÷ 1 = 25.0; O<sub>2</sub>: 40.0 ÷ 2 = 20.0 → O<sub>2</sub> is limiting</div><div class="worked__math">CH<sub>4</sub> reacting = 20.0 cm<sup>3</sup>; CH<sub>4</sub> left = 5.0 cm<sup>3</sup></div><div class="worked__math">CO<sub>2</sub> formed = 20.0 cm<sup>3</sup></div><div class="worked__math">total gas = 5.0 + 20.0 = <strong>25.0 cm<sup>3</sup></strong></div><p>A common wrong answer assumes oxygen is in excess because there is more of it.</p>
      solution: "<div class=\"worked__math\">CH<sub>4</sub>: 25.0 ÷ 1 = 25.0; O<sub>2</sub>: 40.0 ÷ 2 = 20.0 → O<sub>2</sub>가 한계</div><div class=\"worked__math\">반응하는 CH<sub>4</sub> = 20.0 cm<sup>3</sup>; 남은 CH<sub>4</sub> = 5.0 cm<sup>3</sup></div><div class=\"worked__math\">생긴 CO<sub>2</sub> = 20.0 cm<sup>3</sup></div><div class=\"worked__math\">기체 전체 = 5.0 + 20.0 = <strong>25.0 cm<sup>3</sup></strong></div><p>산소가 더 많다고 해서 산소가 과량이라고 가정하는 것이 흔한 오답이에요.</p>",
    },

    // ── r2-1-q032 · numeric · challenge · SL · Reactivity 2.1.3 · 3 marks
    "r2-1-q032": {
      // EN: <p>50.0 cm<sup>3</sup> of 0.200 mol dm<sup>−3</sup> barium chloride is mixed with 40.0 cm<sup>3</sup> of 0.300 mol dm<sup>−3</sup> sodium sulfate. Barium sulfate precipitates:</p><p><span class="chem">BaCl2(aq) + Na2SO4(aq) -> BaSO4(s) + 2NaCl(aq)</span></p><p>Calculate the maximum mass of barium sulfate, in g.</p>
      stem: "<p>0.200 mol dm<sup>−3</sup> 염화 바륨 50.0 cm<sup>3</sup>를 0.300 mol dm<sup>−3</sup> 황산 나트륨 40.0 cm<sup>3</sup>와 섞어요. 황산 바륨이 침전돼요:</p><p><span class=\"chem\">BaCl2(aq) + Na2SO4(aq) -> BaSO4(s) + 2NaCl(aq)</span></p><p>황산 바륨의 최대 질량을 g 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: <i>n</i>(BaCl<sub>2</sub>) = 0.200 × 0.0500; <i>n</i>(Na<sub>2</sub>SO<sub>4</sub>) = 0.300 × 0.0400.
        "<i>n</i>(BaCl<sub>2</sub>) = 0.200 × 0.0500; <i>n</i>(Na<sub>2</sub>SO<sub>4</sub>) = 0.300 × 0.0400.",
        // EN: The ratio is 1 : 1, so the smaller amount is limiting. <i>M</i>(BaSO<sub>4</sub>) = 233.40 g mol<sup>−1</sup>.
        "비는 1 : 1이므로 더 작은 양이 한계예요. <i>M</i>(BaSO<sub>4</sub>) = 233.40 g mol<sup>−1</sup>.",
      ],
      // EN: <div class="worked__math"><i>n</i>(BaCl<sub>2</sub>) = 0.0100 mol; <i>n</i>(Na<sub>2</sub>SO<sub>4</sub>) = 0.0120 mol → BaCl<sub>2</sub> is limiting</div><div class="worked__math"><i>m</i>(BaSO<sub>4</sub>) = 0.0100 × 233.40 = 2.334 g = <strong>2.33 g</strong></div><p>The larger volume and concentration of one solution do not decide it: only the amounts in moles do.</p>
      solution: "<div class=\"worked__math\"><i>n</i>(BaCl<sub>2</sub>) = 0.0100 mol; <i>n</i>(Na<sub>2</sub>SO<sub>4</sub>) = 0.0120 mol → BaCl<sub>2</sub>가 한계</div><div class=\"worked__math\"><i>m</i>(BaSO<sub>4</sub>) = 0.0100 × 233.40 = 2.334 g = <strong>2.33 g</strong></div><p>한 용액의 부피나 농도가 더 크다고 해서 정해지는 것이 아니에요. 몰로 나타낸 양만이 결정해요.</p>",
    },

    // ── r2-1-q033 · numeric · foundation · SL · Reactivity 2.1.4 · 1 mark
    "r2-1-q033": {
      // EN: <p>The theoretical yield of a preparation is 12.4 g. The student obtains 9.85 g of dry product. Calculate the percentage yield.</p>
      stem: "<p>어떤 합성의 이론적 수득량은 12.4 g이에요. 학생은 마른 생성물 9.85 g을 얻었어요. 수득률을 계산하시오 (calculate).</p>",
      hints: [
        // EN: Percentage yield = experimental ÷ theoretical × 100.
        "수득률 = 실험적 수득량 ÷ 이론적 수득량 × 100.",
      ],
      // EN: <div class="worked__math">percentage yield = 9.85 ÷ 12.4 × 100 = 79.4 %</div><p><strong>79.4 %</strong>.</p>
      solution: "<div class=\"worked__math\">수득률 = 9.85 ÷ 12.4 × 100 = 79.4 %</div><p><strong>79.4 %</strong>.</p>",
    },

    // ── r2-1-q034 · mcq · foundation · SL · Reactivity 2.1.4 · 1 mark
    "r2-1-q034": {
      // EN: <p>A reaction should give 0.250 mol of product, but only 0.180 mol is obtained. What is the percentage yield?</p>
      stem: "<p>어떤 반응에서 생성물 0.250 mol이 나와야 하는데 0.180 mol만 얻었어요. 수득률은 얼마인가요?</p>",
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
        "실험적 수득량이 위, 이론적 수득량이 아래이고, 그다음 × 100.",
      ],
      // EN: <div class="worked__math">percentage yield = 0.180 ÷ 0.250 × 100 = <strong>72.0 %</strong></div>
      solution: "<div class=\"worked__math\">수득률 = 0.180 ÷ 0.250 × 100 = <strong>72.0 %</strong></div>",
      misconception: {
        // EN (option A): This is the percentage that was <em>not</em> obtained (100 − 72.0).
        "0": "이것은 얻지 <em>못한</em> 비율이에요(100 − 72.0).",
        // EN (option C): The ratio is upside down: theoretical ÷ experimental. The experimental yield goes on top.
        "2": "비를 거꾸로 썼어요. 이론적 수득량 ÷ 실험적 수득량이에요. 실험적 수득량이 위에 와야 해요.",
        // EN (option D): 0.180 ÷ 0.250 = 0.720 is a fraction. Multiply by 100 to make it a percentage.
        "3": "0.180 ÷ 0.250 = 0.720은 분수 값이에요. 100을 곱해 백분율로 만드세요.",
      },
    },

    // ── r2-1-q035 · numeric · exam · SL · Reactivity 2.1.4 · 3 marks
    "r2-1-q035": {
      // EN: <p>5.00 g of copper(II) carbonate is heated until it has fully decomposed: <span class="chem">CuCO3(s) -> CuO(s) + CO2(g)</span>. 3.02 g of copper(II) oxide is collected.</p><p>Calculate the percentage yield.</p>
      stem: "<p>탄산 구리(II) 5.00 g을 완전히 분해될 때까지 가열해요: <span class=\"chem\">CuCO3(s) -> CuO(s) + CO2(g)</span>. 산화 구리(II) 3.02 g을 얻어요.</p><p>수득률을 계산하시오 (calculate).</p>",
      hints: [
        // EN: <i>M</i>(CuCO<sub>3</sub>) = 123.56 g mol<sup>−1</sup>; <i>M</i>(CuO) = 79.55 g mol<sup>−1</sup>.
        "<i>M</i>(CuCO<sub>3</sub>) = 123.56 g mol<sup>−1</sup>; <i>M</i>(CuO) = 79.55 g mol<sup>−1</sup>.",
        // EN: Find the theoretical mass of CuO first, then compare 3.02 g with it.
        "먼저 CuO의 이론적 질량을 구한 다음, 3.02 g을 그것과 비교하세요.",
      ],
      // EN: <div class="worked__math"><i>n</i>(CuCO<sub>3</sub>) = 5.00 ÷ 123.56 = 0.040466 mol = <i>n</i>(CuO)</div><div class="worked__math">theoretical yield = 0.040466 × 79.55 = 3.219 g</div><div class="worked__math">percentage yield = 3.02 ÷ 3.219 × 100 = <strong>93.8 %</strong></div>
      solution: "<div class=\"worked__math\"><i>n</i>(CuCO<sub>3</sub>) = 5.00 ÷ 123.56 = 0.040466 mol = <i>n</i>(CuO)</div><div class=\"worked__math\">이론적 수득량 = 0.040466 × 79.55 = 3.219 g</div><div class=\"worked__math\">수득률 = 3.02 ÷ 3.219 × 100 = <strong>93.8 %</strong></div>",
    },

    // ── r2-1-q036 · numeric · exam · SL · Reactivity 2.1.4 · 3 marks
    "r2-1-q036": {
      // EN: <p>Magnesium sulfate is made by reacting magnesium oxide with excess sulfuric acid: <span class="chem">MgO(s) + H2SO4(aq) -> MgSO4(aq) + H2O(l)</span>. The percentage yield is 75.0 %.</p><p>Calculate the mass of magnesium oxide needed to obtain 20.0 g of magnesium sulfate.</p>
      stem: "<p>황산 마그네슘은 산화 마그네슘을 과량의 황산과 반응시켜 만들어요: <span class=\"chem\">MgO(s) + H2SO4(aq) -> MgSO4(aq) + H2O(l)</span>. 수득률은 75.0 %예요.</p><p>황산 마그네슘 20.0 g을 얻는 데 필요한 산화 마그네슘의 질량을 계산하시오 (calculate).</p>",
      hints: [
        // EN: You must aim for a theoretical yield larger than 20.0 g: 20.0 ÷ 0.750.
        "20.0 g보다 큰 이론적 수득량을 목표로 해야 해요: 20.0 ÷ 0.750.",
        // EN: Convert that mass of MgSO<sub>4</sub> (120.38 g mol<sup>−1</sup>) to moles, then use 1 : 1 and <i>M</i>(MgO) = 40.31 g mol<sup>−1</sup>.
        "그 MgSO<sub>4</sub>의 질량(120.38 g mol<sup>−1</sup>)을 몰로 바꾼 다음, 1 : 1과 <i>M</i>(MgO) = 40.31 g mol<sup>−1</sup>를 쓰세요.",
      ],
      // EN: <div class="worked__math">theoretical yield needed = 20.0 ÷ 0.750 = 26.667 g of MgSO<sub>4</sub></div><div class="worked__math"><i>n</i>(MgSO<sub>4</sub>) = 26.667 ÷ 120.38 = 0.22152 mol = <i>n</i>(MgO)</div><div class="worked__math"><i>m</i>(MgO) = 0.22152 × 40.31 = <strong>8.93 g</strong></div><p>Multiplying by 0.750 instead of dividing gives 5.02 g, which would make too little product.</p>
      solution: "<div class=\"worked__math\">필요한 이론적 수득량 = 20.0 ÷ 0.750 = 26.667 g (MgSO<sub>4</sub>)</div><div class=\"worked__math\"><i>n</i>(MgSO<sub>4</sub>) = 26.667 ÷ 120.38 = 0.22152 mol = <i>n</i>(MgO)</div><div class=\"worked__math\"><i>m</i>(MgO) = 0.22152 × 40.31 = <strong>8.93 g</strong></div><p>나누지 않고 0.750을 곱하면 5.02 g이 나오는데, 이렇게 하면 생성물이 너무 적게 만들어져요.</p>",
    },

    // ── r2-1-q037 · short · exam · SL · Reactivity 2.1.4 · 3 marks
    "r2-1-q037": {
      // EN: <p>A student prepares crystals of a salt by reacting a solid with an acid, filtering, evaporating some water and leaving the solution to crystallize. The crystals are filtered and weighed.</p><p>Suggest <strong>two</strong> reasons why the percentage yield was below 100 %, and one reason why another student obtained a yield above 100 %.</p>
      stem: "<p>한 학생이 고체를 산과 반응시키고, 거르고, 물을 조금 증발시키고, 용액을 결정화되도록 두어 염의 결정을 만들어요. 결정을 거르고 질량을 재요.</p><p>수득률이 100 %보다 작았던 이유 <strong>두 가지</strong>와, 다른 학생이 100 %가 넘는 수득률을 얻은 이유 한 가지를 제안하시오 (suggest).</p>",
      hints: [
        // EN: Think of each step: where could product be lost?
        "각 단계를 생각해 보세요. 생성물을 어디서 잃을 수 있을까요?",
        // EN: A mass above the theoretical maximum means something other than the product was weighed.
        "이론적 최댓값보다 큰 질량은 생성물이 아닌 다른 것도 함께 쟀다는 뜻이에요.",
      ],
      // EN: <p>Answers must be linked to the steps described. “Human error” or “measurement error” are too vague to earn marks.</p>
      solution: "<p>답은 설명된 단계와 연결되어야 해요. “사람의 실수”나 “측정 오차”는 너무 모호해서 점수를 받지 못해요.</p>",
      // EN: <p>Below 100 %: some salt stays dissolved in the solution left after crystallization; crystals are left on the filter paper or in the beaker during transfer; the reaction did not go to completion.</p><p>Above 100 %: the crystals were weighed while still wet, or contained an impurity such as unreacted solid.</p>
      answer: "<p>100 %보다 작은 경우: 결정화한 뒤 남은 용액에 염이 일부 녹아 있어요. 옮기는 동안 결정이 거름종이나 비커에 남아요. 반응이 완결되지 않았어요.</p><p>100 %보다 큰 경우: 결정이 아직 젖은 채로 질량을 쟀거나, 반응하지 않은 고체 같은 불순물이 들어 있었어요.</p>",
      markscheme: [
        // EN: Any one loss specific to the method: salt left in the solution after crystallizing / lost on filter paper or glassware during transfer / lost during washing.
        "실험 방법에 구체적인 손실 중 하나: 결정화한 뒤 용액에 염이 남음 / 옮기는 동안 거름종이나 유리 기구에 손실 / 씻는 동안 손실.",
        // EN: A second, different reason: reaction incomplete (or reversible) / side reaction / another specific transfer loss.
        "다른 두 번째 이유: 반응이 불완전함(또는 가역적) / 부반응 / 옮기는 과정의 다른 구체적인 손실.",
        // EN: Above 100 %: product still wet (contains water or solvent) OR contains an impurity, e.g. unreacted solid.
        "100 %보다 큰 경우: 생성물이 아직 젖어 있음(물이나 용매를 포함) 또는 반응하지 않은 고체 같은 불순물이 들어 있음.",
      ],
    },

    // ── r2-1-q038 · multi · exam · SL · Reactivity 2.1.4 · 2 marks
    "r2-1-q038": {
      // EN: <p>Which would make the measured percentage yield of a solid product <strong>higher</strong> than the true value? Select <strong>all</strong> that apply.</p>
      stem: "<p>고체 생성물의 측정한 수득률이 실제 값보다 <strong>높게</strong> 나오게 하는 것은 어느 것인가요? 해당하는 것을 <strong>모두</strong> 고르세요.</p>",
      options: [
        // EN: The product is weighed before it is completely dry.
        "생성물이 완전히 마르기 전에 질량을 재요.",
        // EN: The product contains some unreacted solid reactant.
        "생성물에 반응하지 않은 고체 반응물이 조금 섞여 있어요.",
        // EN: Some product is left on the filter paper.
        "생성물 일부가 거름종이에 남아요.",
        // EN: A side reaction forms a different product.
        "부반응으로 다른 생성물이 생겨요.",
        // EN: The reaction is reversible and does not go to completion.
        "반응이 가역적이어서 완결되지 않아요.",
      ],
      hints: [
        // EN: To raise the measured mass, something extra must be weighed along with the product.
        "잰 질량을 높이려면 생성물과 함께 다른 무언가가 같이 재어져야 해요.",
      ],
      // EN: <p>Water and impurities add to the mass weighed, so they raise the apparent yield (sometimes above 100 %). The other three lower the yield.</p>
      solution: "<p>물과 불순물은 잰 질량에 더해지므로 겉보기 수득률을 높여요(때로는 100 %를 넘어요). 나머지 세 가지는 수득률을 낮춰요.</p>",
      misconception: {
        // EN (option C): Product left behind is not weighed, so the measured yield is lower.
        "2": "남은 생성물은 질량을 재지 않으므로 잰 수득률이 낮아져요.",
        // EN (option D): A side reaction uses up reactant, so less of the desired product forms: the yield is lower.
        "3": "부반응은 반응물을 소모해서 원하는 생성물이 덜 생겨요. 수득률이 낮아져요.",
        // EN (option E): An incomplete reaction gives less product, so the yield is lower.
        "4": "반응이 불완전하면 생성물이 덜 생겨요. 수득률이 낮아져요.",
      },
    },

    // ── r2-1-q039 · numeric · challenge · SL · Reactivity 2.1.4 · 3 marks
    "r2-1-q039": {
      // EN: <p>Compound Z (<i>M</i> = 180.0 g mol<sup>−1</sup>) is made from compound A (<i>M</i> = 120.0 g mol<sup>−1</sup>) in three steps. Each step converts one mole of starting material into one mole of product. The step yields are 80.0 %, 75.0 % and 90.0 %.</p><p>Calculate the mass of Z obtained from 10.0 g of A.</p>
      stem: "<p>화합물 Z(<i>M</i> = 180.0 g mol<sup>−1</sup>)를 화합물 A(<i>M</i> = 120.0 g mol<sup>−1</sup>)로부터 세 단계에 걸쳐 만들어요. 각 단계에서 출발 물질 1 mol이 생성물 1 mol이 돼요. 단계별 수득률은 80.0 %, 75.0 %, 90.0 %예요.</p><p>A 10.0 g에서 얻는 Z의 질량을 계산하시오 (calculate).</p>",
      hints: [
        // EN: Overall yield = product of the step yields as decimals.
        "전체 수득률 = 단계별 수득률을 소수로 나타내 곱한 값.",
        // EN: Theoretical mass of Z = (10.0 ÷ 120.0) × 180.0. Multiply by the overall yield.
        "Z의 이론적 질량 = (10.0 ÷ 120.0) × 180.0. 여기에 전체 수득률을 곱하세요.",
      ],
      // EN: <div class="worked__math">overall yield = 0.800 × 0.750 × 0.900 = 0.540 (54.0 %)</div><div class="worked__math">theoretical: <i>n</i>(A) = 10.0 ÷ 120.0 = 0.08333 mol; <i>m</i>(Z) = 0.08333 × 180.0 = 15.0 g</div><div class="worked__math">actual <i>m</i>(Z) = 15.0 × 0.540 = <strong>8.10 g</strong></div><p>Adding the losses (100 − 20 − 25 − 10 = 45 %) is wrong: each step works on what is left from the one before.</p>
      solution: "<div class=\"worked__math\">전체 수득률 = 0.800 × 0.750 × 0.900 = 0.540 (54.0 %)</div><div class=\"worked__math\">이론적: <i>n</i>(A) = 10.0 ÷ 120.0 = 0.08333 mol; <i>m</i>(Z) = 0.08333 × 180.0 = 15.0 g</div><div class=\"worked__math\">실제 <i>m</i>(Z) = 15.0 × 0.540 = <strong>8.10 g</strong></div><p>손실을 더하면(100 − 20 − 25 − 10 = 45 %) 틀려요. 각 단계는 앞 단계에서 남은 양에서 시작하기 때문이에요.</p>",
    },

    // ── r2-1-q040 · mcq · challenge · SL · Reactivity 2.1.4 · 2 marks
    "r2-1-q040": {
      // EN: <p>2.00 g of hydrogen reacts with 16.0 g of oxygen: <span class="chem">2H2(g) + O2(g) -> 2H2O(l)</span>. 15.3 g of water is collected.</p><p>What is the percentage yield?</p>
      stem: "<p>수소 2.00 g이 산소 16.0 g과 반응해요: <span class=\"chem\">2H2(g) + O2(g) -> 2H2O(l)</span>. 물 15.3 g을 얻어요.</p><p>수득률은 얼마인가요?</p>",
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
        "<i>n</i>(H<sub>2</sub>) = 2.00 ÷ 2.02; <i>n</i>(O<sub>2</sub>) = 16.0 ÷ 32.00. 계수로 나누세요.",
        // EN: With hydrogen limiting, <i>n</i>(H<sub>2</sub>O) = <i>n</i>(H<sub>2</sub>).
        "수소가 한계이면 <i>n</i>(H<sub>2</sub>O) = <i>n</i>(H<sub>2</sub>)예요.",
      ],
      // EN: <div class="worked__math"><i>n</i>(H<sub>2</sub>) = 0.9901 mol (÷ 2 = 0.4950); <i>n</i>(O<sub>2</sub>) = 0.500 mol (÷ 1 = 0.500)</div><p>H<sub>2</sub> is limiting, only just.</p><div class="worked__math">theoretical <i>m</i>(H<sub>2</sub>O) = 0.9901 × 18.02 = 17.84 g</div><div class="worked__math">percentage yield = 15.3 ÷ 17.84 × 100 = <strong>85.8 %</strong></div>
      solution: "<div class=\"worked__math\"><i>n</i>(H<sub>2</sub>) = 0.9901 mol (÷ 2 = 0.4950); <i>n</i>(O<sub>2</sub>) = 0.500 mol (÷ 1 = 0.500)</div><p>H<sub>2</sub>가 한계예요. 아슬아슬하게요.</p><div class=\"worked__math\">이론적 <i>m</i>(H<sub>2</sub>O) = 0.9901 × 18.02 = 17.84 g</div><div class=\"worked__math\">수득률 = 15.3 ÷ 17.84 × 100 = <strong>85.8 %</strong></div>",
      misconception: {
        // EN (option A): You took oxygen as limiting (0.500 mol O<sub>2</sub> → 1.000 mol H<sub>2</sub>O). Hydrogen: 0.990 mol ÷ 2 = 0.495, which is smaller, so hydrogen is limiting.
        "0": "산소를 한계로 잡았어요(0.500 mol O<sub>2</sub> → 1.000 mol H<sub>2</sub>O). 수소: 0.990 mol ÷ 2 = 0.495로 더 작으므로 수소가 한계예요.",
        // EN (option B): You compared with the total mass of reactants, 18.0 g. The theoretical yield must come from the limiting reactant and the mole ratio.
        "1": "반응물의 전체 질량 18.0 g과 비교했어요. 이론적 수득량은 한계 반응물과 몰비로 구해야 해요.",
        // EN (option D): The ratio is inverted: theoretical ÷ experimental.
        "3": "비를 거꾸로 썼어요: 이론적 ÷ 실험적.",
      },
    },

    // ── r2-1-q041 · numeric · foundation · SL · Reactivity 2.1.5 · 1 mark
    "r2-1-q041": {
      // EN: <p>Calculate the atom economy for the production of calcium oxide by heating calcium carbonate: <span class="chem">CaCO3(s) -> CaO(s) + CO2(g)</span>.</p>
      stem: "<p>탄산 칼슘을 가열해 산화 칼슘을 만드는 반응 <span class=\"chem\">CaCO3(s) -> CaO(s) + CO2(g)</span>의 원자 경제성을 계산하시오 (calculate).</p>",
      hints: [
        // EN: Use the atom economy equation from the data booklet.
        "데이터 부클릿의 원자 경제성 식을 쓰세요.",
        // EN: <i>M</i>(CaO) = 56.08 g mol<sup>−1</sup>; <i>M</i>(CaCO<sub>3</sub>) = 100.09 g mol<sup>−1</sup>.
        "<i>M</i>(CaO) = 56.08 g mol<sup>−1</sup>; <i>M</i>(CaCO<sub>3</sub>) = 100.09 g mol<sup>−1</sup>.",
      ],
      // EN: <div class="worked__math">atom economy = 56.08 ÷ 100.09 × 100 = <strong>56.0 %</strong></div><p>The rest of the mass leaves as carbon dioxide.</p>
      solution: "<div class=\"worked__math\">원자 경제성 = 56.08 ÷ 100.09 × 100 = <strong>56.0 %</strong></div><p>나머지 질량은 이산화 탄소로 빠져나가요.</p>",
    },

    // ── r2-1-q042 · mcq · foundation · SL · Reactivity 2.1.5 · 1 mark
    "r2-1-q042": {
      // EN: <p>Which reaction has an atom economy of 100 % for the product shown first on the right?</p>
      stem: "<p>오른쪽에 처음 쓰인 생성물에 대한 원자 경제성이 100 %인 반응은 어느 것인가요?</p>",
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
        "100 %는 모든 반응물 원자가 하나의 생성물이 된다는 뜻이에요.",
      ],
      // EN: <p>An addition reaction has only one product, so all the reactant mass ends up in it: <strong><span class="chem">C2H4 + Br2 -> C2H4Br2</span></strong>.</p>
      solution: "<p>첨가 반응은 생성물이 하나뿐이므로 반응물 질량이 모두 그 생성물이 돼요: <strong><span class=\"chem\">C2H4 + Br2 -> C2H4Br2</span></strong>.</p>",
      misconception: {
        // EN (option A): Substitution always makes a second product (here HCl), so some reactant mass is wasted.
        "0": "치환 반응은 항상 두 번째 생성물(여기서는 HCl)이 생기므로 반응물 질량 일부가 낭비돼요.",
        // EN (option B): Elimination forms water as well as ethene, so the atom economy is below 100 %.
        "1": "제거 반응은 ethene과 함께 물도 생기므로 원자 경제성이 100 %보다 낮아요.",
        // EN (option D): Neutralization forms water as well as the salt.
        "3": "중화 반응은 염과 함께 물도 생겨요.",
      },
    },

    // ── r2-1-q043 · numeric · exam · SL · Reactivity 2.1.5 · 2 marks
    "r2-1-q043": {
      // EN: <p>Ethanol can be made by fermentation of glucose: <span class="chem">C6H12O6(aq) -> 2C2H5OH(aq) + 2CO2(g)</span>.</p><p>Calculate the atom economy for ethanol.</p>
      stem: "<p>ethanol은 glucose의 발효로 만들 수 있어요: <span class=\"chem\">C6H12O6(aq) -> 2C2H5OH(aq) + 2CO2(g)</span>.</p><p>ethanol의 원자 경제성을 계산하시오 (calculate).</p>",
      hints: [
        // EN: <i>M</i>(C<sub>2</sub>H<sub>5</sub>OH) = 46.08 g mol<sup>−1</sup> and <i>M</i>(C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>) = 180.18 g mol<sup>−1</sup>.
        "<i>M</i>(C<sub>2</sub>H<sub>5</sub>OH) = 46.08 g mol<sup>−1</sup> and <i>M</i>(C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>) = 180.18 g mol<sup>−1</sup>.",
        // EN: Two moles of ethanol form: include the coefficient.
        "ethanol이 2 mol 생겨요. 계수를 포함하세요.",
      ],
      // EN: <div class="worked__math">desired product = 2 × 46.08 = 92.16 g mol<sup>−1</sup></div><div class="worked__math">atom economy = 92.16 ÷ 180.18 × 100 = <strong>51.1 %</strong></div><p>Forgetting the coefficient gives 25.6 %.</p>
      solution: "<div class=\"worked__math\">원하는 생성물 = 2 × 46.08 = 92.16 g mol<sup>−1</sup></div><div class=\"worked__math\">원자 경제성 = 92.16 ÷ 180.18 × 100 = <strong>51.1 %</strong></div><p>계수를 잊으면 25.6 %가 나와요.</p>",
    },

    // ── r2-1-q044 · mcq · exam · SL · Reactivity 2.1.5 · 1 mark
    "r2-1-q044": {
      // EN: <p>What is the atom economy for iron in <span class="chem">Fe2O3(s) + 3CO(g) -> 2Fe(l) + 3CO2(g)</span>?</p><p><i>M</i>(Fe<sub>2</sub>O<sub>3</sub>) = 159.70 g mol<sup>−1</sup>, <i>M</i>(CO) = 28.01 g mol<sup>−1</sup>, <i>A</i><sub>r</sub>(Fe) = 55.85</p>
      stem: "<p><span class=\"chem\">Fe2O3(s) + 3CO(g) -> 2Fe(l) + 3CO2(g)</span>에서 철의 원자 경제성은 얼마인가요?</p><p><i>M</i>(Fe<sub>2</sub>O<sub>3</sub>) = 159.70 g mol<sup>−1</sup>, <i>M</i>(CO) = 28.01 g mol<sup>−1</sup>, <i>A</i><sub>r</sub>(Fe) = 55.85</p>",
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
        "분자: 2 × 55.85. 분모: 159.70 + 3 × 28.01.",
      ],
      // EN: <div class="worked__math">atom economy = (2 × 55.85) ÷ (159.70 + 3 × 28.01) × 100</div><div class="worked__math">= 111.70 ÷ 243.73 × 100 = <strong>45.8 %</strong></div>
      solution: "<div class=\"worked__math\">원자 경제성 = (2 × 55.85) ÷ (159.70 + 3 × 28.01) × 100</div><div class=\"worked__math\">= 111.70 ÷ 243.73 × 100 = <strong>45.8 %</strong></div>",
      misconception: {
        // EN (option A): You used one Fe in the numerator. The equation makes 2 Fe.
        "0": "분자에 Fe를 하나만 썼어요. 반응식에서는 Fe가 2개 생겨요.",
        // EN (option B): You ignored the coefficients (one Fe, one CO). Both sides of the fraction must use the coefficients.
        "1": "계수를 무시했어요(Fe 하나, CO 하나). 분수의 위와 아래 모두 계수를 써야 해요.",
        // EN (option D): You left CO out of the denominator. Atom economy uses the mass of <em>all</em> reactants.
        "3": "분모에서 CO를 빠뜨렸어요. 원자 경제성에는 <em>모든</em> 반응물의 질량을 써요.",
      },
    },

    // ── r2-1-q045 · short · exam · SL · Reactivity 2.1.5 · 2 marks
    "r2-1-q045": {
      // EN: <p>Distinguish between the <strong>percentage yield</strong> and the <strong>atom economy</strong> of a reaction.</p>
      stem: "<p>반응의 <strong>수득률</strong>과 <strong>원자 경제성</strong>을 구별하시오 (distinguish).</p>",
      hints: [
        // EN: Which one needs an experiment, and which needs only the equation?
        "어느 것에 실험이 필요하고, 어느 것은 반응식만 필요할까요?",
      ],
      // EN: <p>A reaction can have a high yield and a low atom economy (for example decomposing CaCO<sub>3</sub>: up to 100 % yield, 56.0 % atom economy), or the reverse.</p>
      solution: "<p>반응은 수득률이 높고 원자 경제성이 낮을 수도 있고(예: CaCO<sub>3</sub>의 분해는 수득률이 최대 100 %, 원자 경제성은 56.0 %), 그 반대일 수도 있어요.</p>",
      // EN: <p>Percentage yield compares the amount of product actually obtained with the theoretical maximum from the limiting reactant; it needs an experimental result. Atom economy compares the molar mass of the desired product with the total molar mass of all reactants in the balanced equation; it is calculated from the equation alone and shows how much of the reactant mass ends up as waste products, even at 100 % yield.</p>
      answer: "<p>수득률은 실제로 얻은 생성물의 양을 한계 반응물에서 구한 이론적 최댓값과 비교해요. 실험 결과가 필요해요. 원자 경제성은 원하는 생성물의 몰 질량을 균형 맞춘 반응식의 모든 반응물의 전체 몰 질량과 비교해요. 반응식만으로 계산하고, 수득률이 100 %여도 반응물 질량 중 얼마가 폐기 생성물이 되는지를 보여 줘요.</p>",
      markscheme: [
        // EN: Percentage yield: experimental (actual) yield ÷ theoretical yield × 100; depends on how well the reaction and method work.
        "수득률: 실험적(실제) 수득량 ÷ 이론적 수득량 × 100; 반응과 실험 방법이 얼마나 잘 작동하는지에 따라 달라짐.",
        // EN: Atom economy: molar mass of desired product ÷ total molar mass of reactants × 100; from the balanced equation only, measures the proportion of reactant atoms not wasted as by-products.
        "원자 경제성: 원하는 생성물의 몰 질량 ÷ 반응물의 전체 몰 질량 × 100; 균형 맞춘 반응식만으로 구함; 반응물 원자 중 부산물로 낭비되지 않는 비율을 나타냄.",
      ],
    },

    // ── r2-1-q046 · multi · exam · SL · Reactivity 2.1.5 · 2 marks
    "r2-1-q046": {
      // EN: <p>Which statements about atom economy are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>원자 경제성에 대한 설명 중 옳은 것은 어느 것인가요? 해당하는 것을 <strong>모두</strong> 고르세요.</p>",
      options: [
        // EN: A higher atom economy means less of the reactant mass ends up as unwanted products.
        "원자 경제성이 높을수록 반응물 질량 중 원하지 않는 생성물이 되는 몫이 적어요.",
        // EN: Atom economy can be calculated from the balanced equation without doing the experiment.
        "원자 경제성은 실험하지 않고도 균형 맞춘 반응식으로 계산할 수 있어요.",
        // EN: A reaction with a 100 % yield must have a 100 % atom economy.
        "수득률이 100 %인 반응은 반드시 원자 경제성도 100 %예요.",
        // EN: Using a large excess of one reactant lowers the atom economy calculated from the equation.
        "한 반응물을 많이 과량으로 쓰면 반응식으로 계산한 원자 경제성이 낮아져요.",
        // EN: Addition polymerization has an atom economy of 100 %.
        "첨가 중합의 원자 경제성은 100 %예요.",
      ],
      hints: [
        // EN: Atom economy uses only molar masses and coefficients.
        "원자 경제성에는 몰 질량과 계수만 써요.",
      ],
      // EN: <p>Atom economy depends only on the balanced equation. It is 100 % when there is a single product, as in addition polymerization. It is a different measure from percentage yield.</p>
      solution: "<p>원자 경제성은 균형 맞춘 반응식에만 달려 있어요. 첨가 중합처럼 생성물이 하나뿐이면 100 %예요. 수득률과는 다른 척도예요.</p>",
      misconception: {
        // EN (option C): Yield and atom economy are independent. A 100 % yield of CaO from CaCO<sub>3</sub> still has an atom economy of 56.0 %.
        "2": "수득률과 원자 경제성은 서로 독립이에요. CaCO<sub>3</sub>에서 CaO를 100 % 수득률로 얻어도 원자 경제성은 56.0 %예요.",
        // EN (option D): Atom economy is calculated from the stoichiometric equation, not from the amounts actually used. (An excess does waste material, but that is not what this measure records.)
        "3": "원자 경제성은 실제로 사용한 양이 아니라 화학량론적 반응식으로 계산해요. (과량은 물질을 낭비하지만, 이 척도가 기록하는 것은 그것이 아니에요.)",
      },
    },

    // ── r2-1-q047 · numeric · challenge · SL · Reactivity 2.1.5 · 2 marks
    "r2-1-q047": {
      // EN: <p>Aspirin, <span class="chem">C9H8O4</span>, is made from salicylic acid and ethanoic anhydride:</p><p><span class="chem">C7H6O3 + C4H6O3 -> C9H8O4 + C2H4O2</span></p><p>Calculate the atom economy for aspirin.</p>
      stem: "<p>aspirin <span class=\"chem\">C9H8O4</span>은 salicylic acid와 ethanoic anhydride로 만들어요:</p><p><span class=\"chem\">C7H6O3 + C4H6O3 -> C9H8O4 + C2H4O2</span></p><p>aspirin의 원자 경제성을 계산하시오 (calculate).</p>",
      hints: [
        // EN: Work out all three molar masses you need from the data booklet <i>A</i><sub>r</sub> values.
        "필요한 몰 질량 세 개를 모두 데이터 부클릿의 <i>A</i><sub>r</sub> 값으로 구하세요.",
        // EN: <i>M</i>(C<sub>9</sub>H<sub>8</sub>O<sub>4</sub>) = 180.17; the reactants are 138.13 and 102.10 g mol<sup>−1</sup>.
        "<i>M</i>(C<sub>9</sub>H<sub>8</sub>O<sub>4</sub>) = 180.17; 반응물은 138.13과 102.10 g mol<sup>−1</sup>이에요.",
      ],
      // EN: <div class="worked__math"><i>M</i>(C<sub>7</sub>H<sub>6</sub>O<sub>3</sub>) = 138.13; <i>M</i>(C<sub>4</sub>H<sub>6</sub>O<sub>3</sub>) = 102.10; <i>M</i>(C<sub>9</sub>H<sub>8</sub>O<sub>4</sub>) = 180.17 g mol<sup>−1</sup></div><div class="worked__math">atom economy = 180.17 ÷ (138.13 + 102.10) × 100 = 180.17 ÷ 240.23 × 100 = <strong>75.0 %</strong></div><p>Check: the by-product, ethanoic acid (60.06), makes up the other 25.0 %. If it can be sold, less is wasted, but the atom economy as defined does not change.</p>
      solution: "<div class=\"worked__math\"><i>M</i>(C<sub>7</sub>H<sub>6</sub>O<sub>3</sub>) = 138.13; <i>M</i>(C<sub>4</sub>H<sub>6</sub>O<sub>3</sub>) = 102.10; <i>M</i>(C<sub>9</sub>H<sub>8</sub>O<sub>4</sub>) = 180.17 g mol<sup>−1</sup></div><div class=\"worked__math\">원자 경제성 = 180.17 ÷ (138.13 + 102.10) × 100 = 180.17 ÷ 240.23 × 100 = <strong>75.0 %</strong></div><p>확인: 부산물인 ethanoic acid(60.06)가 나머지 25.0 %예요. 이것을 팔 수 있으면 낭비는 줄지만, 정의된 원자 경제성은 변하지 않아요.</p>",
    },

    // ── r2-1-q048 · short · challenge · SL · Reactivity 2.1.5 · 2 marks
    "r2-1-q048": {
      // EN: <p>Chloroethane can be made by two routes:</p><p>Route 1: <span class="chem">C2H6 + Cl2 -> C2H5Cl + HCl</span> (yield about 90 %)</p><p>Route 2: <span class="chem">C2H4 + HCl -> C2H5Cl</span> (yield about 85 %)</p><p>Route 1 has the higher yield. Suggest, with a calculation, why route 2 may still be the greener choice.</p>
      stem: "<p>chloroethane은 두 가지 경로로 만들 수 있어요:</p><p>경로 1: <span class=\"chem\">C2H6 + Cl2 -> C2H5Cl + HCl</span> (수득률 약 90 %)</p><p>경로 2: <span class=\"chem\">C2H4 + HCl -> C2H5Cl</span> (수득률 약 85 %)</p><p>경로 1의 수득률이 더 높아요. 그런데도 경로 2가 더 친환경적인 선택일 수 있는 이유를 계산과 함께 제안하시오 (suggest).</p>",
      hints: [
        // EN: Calculate the atom economy of each route.
        "각 경로의 원자 경제성을 계산하세요.",
        // EN: Yield tells you how much product you get; atom economy tells you how much waste the reaction makes.
        "수득률은 생성물을 얼마나 얻는지를, 원자 경제성은 반응이 폐기물을 얼마나 만드는지를 알려 줘요.",
      ],
      // EN: <p><i>M</i>(C<sub>2</sub>H<sub>5</sub>Cl) = 64.52, <i>M</i>(C<sub>2</sub>H<sub>6</sub>) = 30.08, <i>M</i>(Cl<sub>2</sub>) = 70.90 g mol<sup>−1</sup>. Green chemistry weighs both measures, as well as energy, hazards and rate.</p>
      solution: "<p><i>M</i>(C<sub>2</sub>H<sub>5</sub>Cl) = 64.52, <i>M</i>(C<sub>2</sub>H<sub>6</sub>) = 30.08, <i>M</i>(Cl<sub>2</sub>) = 70.90 g mol<sup>−1</sup>. 녹색 화학은 두 척도와 함께 에너지, 위험성, 속도도 따져요.</p>",
      // EN: <p>Atom economy of route 1 = 64.52 ÷ (30.08 + 70.90) × 100 = 63.9 %; route 2 is an addition reaction, so its atom economy is 100 %. In route 1 over a third of the reactant mass becomes HCl, a by-product that must be separated and disposed of, so route 2 wastes less material even though its yield is slightly lower.</p>
      answer: "<p>경로 1의 원자 경제성 = 64.52 ÷ (30.08 + 70.90) × 100 = 63.9 %. 경로 2는 첨가 반응이므로 원자 경제성이 100 %예요. 경로 1에서는 반응물 질량의 3분의 1 넘게 HCl이 되는데, 이것은 분리해서 처리해야 하는 부산물이에요. 그래서 경로 2는 수득률이 조금 낮아도 낭비하는 물질이 더 적어요.</p>",
      markscheme: [
        // EN: Atom economy of route 1 calculated: 63.9 % (accept 64 %); route 2 is 100 % (addition, single product).
        "경로 1의 원자 경제성을 계산함: 63.9 % (64 %도 인정); 경로 2는 100 %(첨가 반응, 생성물 하나).",
        // EN: Route 2 produces no by-product / less waste per kilogram of product, which outweighs the small difference in yield (accept: route 1 also needs the HCl by-product to be separated).
        "경로 2는 부산물이 없음 / 생성물 1 kg당 폐기물이 더 적음. 이것이 수득률의 작은 차이보다 더 큼(경로 1은 부산물 HCl을 분리해야 한다는 설명도 인정).",
      ],
    },

    // ── r2-1-q049 · numeric · challenge · SL · Reactivity 2.1.5 · 3 marks
    "r2-1-q049": {
      // EN: <p>Titanium can be extracted from titanium(IV) chloride by either of two reactions:</p><p><span class="chem">TiCl4 + 2Mg -> Ti + 2MgCl2</span></p><p><span class="chem">TiCl4 + 4Na -> Ti + 4NaCl</span></p><p>Calculate the atom economy of the route with the <strong>higher</strong> atom economy.</p>
      stem: "<p>타이타늄은 염화 타이타늄(IV)에서 두 가지 반응 중 하나로 얻을 수 있어요:</p><p><span class=\"chem\">TiCl4 + 2Mg -> Ti + 2MgCl2</span></p><p><span class=\"chem\">TiCl4 + 4Na -> Ti + 4NaCl</span></p><p>원자 경제성이 <strong>더 높은</strong> 경로의 원자 경제성을 계산하시오 (calculate).</p>",
      hints: [
        // EN: <i>M</i>(TiCl<sub>4</sub>) = 189.67 g mol<sup>−1</sup>; <i>A</i><sub>r</sub>: Ti 47.87, Mg 24.31, Na 22.99.
        "<i>M</i>(TiCl<sub>4</sub>) = 189.67 g mol<sup>−1</sup>; <i>A</i><sub>r</sub>: Ti 47.87, Mg 24.31, Na 22.99.",
        // EN: Denominators: 189.67 + 2(24.31) and 189.67 + 4(22.99).
        "분모: 189.67 + 2(24.31)와 189.67 + 4(22.99).",
      ],
      // EN: <div class="worked__math">Mg route: 47.87 ÷ (189.67 + 48.62) × 100 = 47.87 ÷ 238.29 × 100 = 20.1 %</div><div class="worked__math">Na route: 47.87 ÷ (189.67 + 91.96) × 100 = 47.87 ÷ 281.63 × 100 = 17.0 %</div><p>The magnesium route is higher: <strong>20.1 %</strong>. Sodium atoms are lighter, but four are needed instead of two.</p>
      solution: "<div class=\"worked__math\">Mg 경로: 47.87 ÷ (189.67 + 48.62) × 100 = 47.87 ÷ 238.29 × 100 = 20.1 %</div><div class=\"worked__math\">Na 경로: 47.87 ÷ (189.67 + 91.96) × 100 = 47.87 ÷ 281.63 × 100 = 17.0 %</div><p>마그네슘 경로가 더 높아요: <strong>20.1 %</strong>. 나트륨 원자는 더 가볍지만 2개가 아니라 4개가 필요해요.</p>",
    },

  }
});
