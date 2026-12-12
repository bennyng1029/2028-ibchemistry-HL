/* r1-3 — ko question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ko', 'r1-3', {
  questions: {

    // ── r1-3-q001 · mcq · foundation · SL · Reactivity 1.3.1 · 1 mark
    "r1-3-q001": {
      // EN: <p>Which equation shows the <strong>complete</strong> combustion of propane?</p>
      stem: "<p>propane의 <strong>완전</strong> 연소를 나타내는 반응식은 어느 것일까요?</p>",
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
        "완전 연소에서는 이산화 탄소와 물만 생겨요.",
        // EN: Balance C, then H, then count the O atoms needed on the right and halve.
        "C, H 순서로 균형을 맞추고, 오른쪽에 필요한 O 원자 수를 센 뒤 반으로 나누세요.",
      ],
      // EN: <p>3 C atoms give 3 <span class="chem">CO2</span>; 8 H atoms give 4 <span class="chem">H2O</span>.</p><div class="worked__math">O atoms on the right = 3 × 2 + 4 = 10, so 5 <span class="chem">O2</span></div><div class="worked__math"><span class="chem">C3H8 + 5O2 -> 3CO2 + 4H2O</span></div>
      solution: "<p>C 원자 3개는 3 <span class=\"chem\">CO2</span>가 되고, H 원자 8개는 4 <span class=\"chem\">H2O</span>가 돼요.</p><div class=\"worked__math\">오른쪽의 O 원자 수 = 3 × 2 + 4 = 10, 그러므로 5 <span class=\"chem\">O2</span></div><div class=\"worked__math\"><span class=\"chem\">C3H8 + 5O2 -> 3CO2 + 4H2O</span></div>",
      misconception: {
        // EN (option A): You counted oxygen <em>atoms</em> (10) and wrote that as the number of <span class="chem">O2</span> molecules. Each <span class="chem">O2</span> supplies two O atoms, so halve it.
        "0": "산소 <em>원자</em>의 수(10)를 세어서 그대로 <span class=\"chem\">O2</span> 분자 수로 썼어요. <span class=\"chem\">O2</span> 하나는 O 원자 두 개를 내놓으니 반으로 나눠야 해요.",
        // EN (option B): The hydrogen in a fuel is oxidized to water, never released as hydrogen gas. Burning means reacting with oxygen.
        "1": "연료의 수소는 물로 산화되고, 수소 기체로 나오지 않아요. 연소는 산소와 반응하는 거예요.",
        // EN (option C): This equation is balanced, but the carbon product is carbon monoxide. That is incomplete combustion.
        "2": "이 반응식은 균형이 맞지만 탄소 생성물이 일산화 탄소예요. 그것은 불완전 연소예요.",
      },
    },

    // ── r1-3-q002 · numeric · foundation · SL · Reactivity 1.3.1 · 1 mark
    "r1-3-q002": {
      // EN: <p>Pentane, <span class="chem">C5H12</span>, burns completely in oxygen. In the balanced equation with whole-number coefficients and 1 <span class="chem">C5H12</span>, what is the coefficient of <span class="chem">O2</span>?</p>
      stem: "<p>pentane <span class=\"chem\">C5H12</span>이 산소 속에서 완전 연소해요. <span class=\"chem\">C5H12</span> 1개를 기준으로 정수 계수로 균형을 맞춘 반응식에서 <span class=\"chem\">O2</span>의 계수는 얼마일까요?</p>",
      hints: [
        // EN: Products: 5 <span class="chem">CO2</span> and 6 <span class="chem">H2O</span>.
        "생성물: 5 <span class=\"chem\">CO2</span>와 6 <span class=\"chem\">H2O</span>.",
        // EN: Count the O atoms on the right (5 × 2 + 6) and halve.
        "오른쪽의 O 원자 수(5 × 2 + 6)를 세어서 반으로 나누세요.",
      ],
      // EN: <div class="worked__math"><span class="chem">C5H12 + 8O2 -> 5CO2 + 6H2O</span></div><p>O atoms on the right: 10 + 6 = 16, so 8 <span class="chem">O2</span>.</p>
      solution: "<div class=\"worked__math\"><span class=\"chem\">C5H12 + 8O2 -> 5CO2 + 6H2O</span></div><p>오른쪽의 O 원자: 10 + 6 = 16, 그러므로 8 <span class=\"chem\">O2</span>.</p>",
    },

    // ── r1-3-q003 · mcq · foundation · SL · Reactivity 1.3.1 · 1 mark
    "r1-3-q003": {
      // EN: <p>Which is the balanced equation for magnesium burning in oxygen?</p>
      stem: "<p>마그네슘이 산소 속에서 타는 반응의 균형 맞춘 반응식은 어느 것일까요?</p>",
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
        "먼저 이온의 전하로 산화물의 화학식을 구하세요.",
        // EN: <span class="chem">Mg^2+</span> and <span class="chem">O^2-</span> combine 1 : 1. Then balance the oxygen molecule.
        "<span class=\"chem\">Mg^2+</span>와 <span class=\"chem\">O^2-</span>는 1 : 1로 결합해요. 그다음에 산소 분자의 균형을 맞추세요.",
      ],
      // EN: <p>The oxide is <span class="chem">MgO</span>. One <span class="chem">O2</span> molecule gives two oxide ions, so two Mg are needed.</p><div class="worked__math"><span class="chem">2Mg + O2 -> 2MgO</span></div>
      solution: "<p>산화물은 <span class=\"chem\">MgO</span>예요. <span class=\"chem\">O2</span> 분자 하나가 산화 이온 두 개를 만드니까 Mg가 두 개 필요해요.</p><div class=\"worked__math\"><span class=\"chem\">2Mg + O2 -> 2MgO</span></div>",
      misconception: {
        // EN (option A): You balanced by changing the formula of the product. Magnesium oxide is <span class="chem">MgO</span> (<span class="chem">Mg^2+</span> and <span class="chem">O^2-</span>). Balance with coefficients instead.
        "0": "생성물의 화학식을 바꿔서 균형을 맞췄어요. 산화 마그네슘은 <span class=\"chem\">MgO</span>(<span class=\"chem\">Mg^2+</span>와 <span class=\"chem\">O^2-</span>)예요. 화학식 대신 계수로 균형을 맞추세요.",
        // EN (option B): Oxygen exists as diatomic molecules, <span class="chem">O2</span>, not as single atoms.
        "1": "산소는 단원자가 아니라 이원자 분자 <span class=\"chem\">O2</span>로 존재해요.",
        // EN (option C): Magnesium forms <span class="chem">Mg^2+</span> ions, so its oxide is <span class="chem">MgO</span>, not <span class="chem">Mg2O</span>. <span class="chem">Na2O</span> has this pattern because sodium forms 1+ ions.
        "2": "마그네슘은 <span class=\"chem\">Mg^2+</span> 이온을 만드니까 산화물은 <span class=\"chem\">Mg2O</span>가 아니라 <span class=\"chem\">MgO</span>예요. <span class=\"chem\">Na2O</span>가 그런 꼴인 것은 나트륨이 1+ 이온을 만들기 때문이에요.",
      },
    },

    // ── r1-3-q004 · mcq · exam · SL · Reactivity 1.3.1 · 1 mark
    "r1-3-q004": {
      // EN: <p>Sulfur is burned in a jar of oxygen. Which statement about the main product is correct?</p>
      stem: "<p>황을 산소가 든 병 속에서 태워요. 주된 생성물에 대한 설명으로 옳은 것은 어느 것일까요?</p>",
      options: [
        // EN: It is <span class="chem">SO4^2-</span>, because sulfur forms sulfate when it burns.
        "<span class=\"chem\">SO4^2-</span>이에요. 황이 타면 황산 이온이 되기 때문이에요.",
        // EN: It is <span class="chem">SO2</span>, a basic oxide.
        "염기성 산화물인 <span class=\"chem\">SO2</span>예요.",
        // EN: It is <span class="chem">H2S</span>, because sulfur reacts with water vapour in the air.
        "<span class=\"chem\">H2S</span>예요. 황이 공기 중의 수증기와 반응하기 때문이에요.",
        // EN: It is <span class="chem">SO2</span>, an acidic oxide.
        "산성 산화물인 <span class=\"chem\">SO2</span>예요.",
      ],
      hints: [
        // EN: Burning an element gives its oxide.
        "원소가 타면 그 원소의 산화물이 생겨요.",
        // EN: Is sulfur a metal or a non-metal? What kind of oxide does that give?
        "황은 금속일까요, 비금속일까요? 그러면 어떤 종류의 산화물이 생길까요?",
      ],
      // EN: <div class="worked__math"><span class="chem">S + O2 -> SO2</span></div><p>Sulfur dioxide is a non-metal oxide, so it is acidic. It is one cause of acid rain (Structure 3.1).</p>
      solution: "<div class=\"worked__math\"><span class=\"chem\">S + O2 -> SO2</span></div><p>이산화 황은 비금속 산화물이므로 산성이에요. 산성비의 원인 중 하나예요(Structure 3.1).</p>",
      misconception: {
        // EN (option A): <span class="chem">SO4^2-</span> is an ion found in solutions and salts. Burning sulfur gives a covalent gas, not an ion.
        "0": "<span class=\"chem\">SO4^2-</span>은 용액과 염에서 볼 수 있는 이온이에요. 황이 타면 이온이 아니라 공유 결합성 기체가 생겨요.",
        // EN (option B): Non-metal oxides are acidic; it is metal oxides that are basic. <span class="chem">SO2</span> dissolves in water to give an acidic solution.
        "1": "비금속 산화물은 산성이고, 염기성인 것은 금속 산화물이에요. <span class=\"chem\">SO2</span>는 물에 녹아 산성 용액이 돼요.",
        // EN (option C): Combustion is reaction with oxygen. <span class="chem">H2S</span> contains no oxygen and is not formed by burning.
        "2": "연소는 산소와의 반응이에요. <span class=\"chem\">H2S</span>에는 산소가 없으니 연소로 생기지 않아요.",
      },
    },

    // ── r1-3-q005 · numeric · exam · SL · Reactivity 1.3.1 · 1 mark
    "r1-3-q005": {
      // EN: <p>Propan-1-ol, <span class="chem">C3H7OH</span>, burns completely. What is the <strong>sum of all the coefficients</strong> in the balanced equation written with the smallest whole numbers?</p>
      stem: "<p>propan-1-ol <span class=\"chem\">C3H7OH</span>이 완전 연소해요. 가장 작은 정수로 쓴 균형 맞춘 반응식에서 <strong>모든 계수의 합</strong>은 얼마일까요?</p>",
      hints: [
        // EN: Per mole of propan-1-ol: 3 <span class="chem">CO2</span> and 4 <span class="chem">H2O</span>. The fuel brings one O atom.
        "propan-1-ol 1 mol당 3 <span class=\"chem\">CO2</span>와 4 <span class=\"chem\">H2O</span>가 생겨요. 연료가 O 원자 하나를 가져와요.",
        // EN: O atoms from <span class="chem">O2</span> = 6 + 4 − 1 = 9, which is 4.5 <span class="chem">O2</span>. Double everything to clear the half.
        "<span class=\"chem\">O2</span>가 내놓을 O 원자 = 6 + 4 − 1 = 9이므로 4.5 <span class=\"chem\">O2</span>예요. 소수를 없애려면 전체를 두 배 하세요.",
      ],
      // EN: <div class="worked__math"><span class="chem">C3H7OH + 4.5O2 -> 3CO2 + 4H2O</span></div><div class="worked__math"><span class="chem">2C3H7OH + 9O2 -> 6CO2 + 8H2O</span></div><div class="worked__math">sum = 2 + 9 + 6 + 8 = <strong>25</strong></div><p>If you forget the O atom already in the fuel, you get 5 <span class="chem">O2</span> per mole, and the oxygen no longer balances (11 O atoms on the left, 10 on the right).</p>
      solution: "<div class=\"worked__math\"><span class=\"chem\">C3H7OH + 4.5O2 -> 3CO2 + 4H2O</span></div><div class=\"worked__math\"><span class=\"chem\">2C3H7OH + 9O2 -> 6CO2 + 8H2O</span></div><div class=\"worked__math\">합 = 2 + 9 + 6 + 8 = <strong>25</strong></div><p>연료에 이미 들어 있는 O 원자를 잊으면 1 mol당 5 <span class=\"chem\">O2</span>가 되고, 산소의 균형이 맞지 않아요(왼쪽 O 원자 11개, 오른쪽 10개).</p>",
    },

    // ── r1-3-q006 · order · exam · SL · Reactivity 1.3.1 · 2 marks
    "r1-3-q006": {
      // EN: <p>Put these steps in order to balance the equation for the complete combustion of an alcohol.</p>
      stem: "<p>알코올의 완전 연소 반응식의 균형을 맞추는 단계를 순서대로 놓으세요.</p>",
      options: [
        // EN: Write the formulas: alcohol + <span class="chem">O2</span> → <span class="chem">CO2</span> + <span class="chem">H2O</span>.
        "화학식 쓰기: 알코올 + <span class=\"chem\">O2</span> → <span class=\"chem\">CO2</span> + <span class=\"chem\">H2O</span>.",
        // EN: Balance carbon: one <span class="chem">CO2</span> for each C atom in the alcohol.
        "탄소 균형 맞추기: 알코올의 C 원자 하나당 <span class=\"chem\">CO2</span> 하나.",
        // EN: Balance hydrogen: one <span class="chem">H2O</span> for every two H atoms, including the H of the OH group.
        "수소 균형 맞추기: OH기의 H까지 포함해 H 원자 두 개당 <span class=\"chem\">H2O</span> 하나.",
        // EN: Count the O atoms on the right and subtract the O atom already in the alcohol.
        "오른쪽의 O 원자 수를 세고, 알코올에 이미 들어 있는 O 원자를 뺀다.",
        // EN: Halve the remaining number of O atoms to get the coefficient of <span class="chem">O2</span>, and double everything if it is not a whole number.
        "남은 O 원자 수를 반으로 나누어 <span class=\"chem\">O2</span>의 계수를 구하고, 정수가 아니면 전체를 두 배 한다.",
      ],
      hints: [
        // EN: Oxygen appears in more than one place, so it is balanced last.
        "산소는 여러 곳에 나타나므로 마지막에 균형을 맞춰요.",
        // EN: You cannot work out the oxygen needed until you know how many <span class="chem">CO2</span> and <span class="chem">H2O</span> form.
        "<span class=\"chem\">CO2</span>와 <span class=\"chem\">H2O</span>가 각각 몇 개 생기는지 알기 전에는 필요한 산소를 구할 수 없어요.",
      ],
      // EN: <p>Formulas, then C, then H, then O (remembering the O in the fuel), then tidy the coefficients. Balancing oxygen last means you only adjust one coefficient, the one for <span class="chem">O2</span>, at the end.</p>
      solution: "<p>화학식, 그다음 C, H, O(연료 속의 O도 잊지 말고), 마지막으로 계수 정리예요. 산소를 마지막에 맞추면 <span class=\"chem\">O2</span>의 계수 하나만 마지막에 조정하면 돼요.</p>",
    },

    // ── r1-3-q007 · multi · exam · SL · Reactivity 1.3.1 · 1 mark
    "r1-3-q007": {
      // EN: <p>Which of these combustion equations are correctly balanced? Select <strong>all</strong> that apply.</p>
      stem: "<p>다음 연소 반응식 중 균형이 올바르게 맞춰진 것은 어느 것일까요? 해당하는 것을 <strong>모두</strong> 고르세요.</p>",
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
        "알코올 속의 O까지 포함해 양쪽의 모든 원소의 원자 수를 세세요.",
        // EN: For <span class="chem">C2H4</span>: how many O atoms are in 2 <span class="chem">CO2</span> and 2 <span class="chem">H2O</span>?
        "<span class=\"chem\">C2H4</span>의 경우: 2 <span class=\"chem\">CO2</span>와 2 <span class=\"chem\">H2O</span>에는 O 원자가 몇 개 있을까요?",
      ],
      // EN: <p>Sodium: 4 Na and 2 O on each side. Ethanol: 1 + 6 = 7 O on the left, 4 + 3 = 7 on the right. Methanol: 2 + 6 = 8 O on the left, 4 + 4 = 8 on the right.</p><p>Ethene needs <span class="chem">C2H4 + 3O2 -> 2CO2 + 2H2O</span>. Hydrogen needs <span class="chem">2H2 + O2 -> 2H2O</span>.</p>
      solution: "<p>나트륨: 양쪽에 Na 4개와 O 2개. ethanol: 왼쪽 1 + 6 = 7개의 O, 오른쪽 4 + 3 = 7개. methanol: 왼쪽 2 + 6 = 8개의 O, 오른쪽 4 + 4 = 8개.</p><p>ethene은 <span class=\"chem\">C2H4 + 3O2 -> 2CO2 + 2H2O</span>이어야 해요. 수소는 <span class=\"chem\">2H2 + O2 -> 2H2O</span>이어야 해요.</p>",
      misconception: {
        // EN (option C): Count the O atoms on the right: 2 × 2 + 2 = 6. That needs 3 <span class="chem">O2</span>, not 2.
        "2": "오른쪽의 O 원자를 세세요: 2 × 2 + 2 = 6. 그러면 <span class=\"chem\">O2</span>가 2가 아니라 3 필요해요.",
        // EN (option E): The left has 2 O atoms and the right has 1. The correct equation is <span class="chem">2H2 + O2 -> 2H2O</span>.
        "4": "왼쪽에는 O 원자가 2개, 오른쪽에는 1개예요. 올바른 반응식은 <span class=\"chem\">2H2 + O2 -> 2H2O</span>예요.",
      },
    },

    // ── r1-3-q008 · short · foundation · SL · Reactivity 1.3.1 · 2 marks
    "r1-3-q008": {
      // EN: <p>Hexane, <span class="chem">C6H14</span>, is a component of petrol. Deduce the equation for its complete combustion.</p>
      stem: "<p>hexane <span class=\"chem\">C6H14</span>은 휘발유의 성분이에요. hexane의 완전 연소 반응식을 추론하시오 (deduce).</p>",
      hints: [
        // EN: 6 C atoms and 14 H atoms: how many <span class="chem">CO2</span> and <span class="chem">H2O</span>?
        "C 원자 6개와 H 원자 14개이니 <span class=\"chem\">CO2</span>와 <span class=\"chem\">H2O</span>는 각각 몇 개일까요?",
        // EN: O atoms on the right = 12 + 7 = 19. Half of 19 is not a whole number; that is allowed, or double everything.
        "오른쪽의 O 원자 = 12 + 7 = 19. 19의 절반은 정수가 아니지만 그대로 써도 되고, 전체를 두 배 해도 돼요.",
      ],
      // EN: <div class="worked__math"><span class="chem">C6H14 + 9.5O2 -> 6CO2 + 7H2O</span></div><div class="worked__math"><span class="chem">2C6H14 + 19O2 -> 12CO2 + 14H2O</span></div>
      solution: "<div class=\"worked__math\"><span class=\"chem\">C6H14 + 9.5O2 -> 6CO2 + 7H2O</span></div><div class=\"worked__math\"><span class=\"chem\">2C6H14 + 19O2 -> 12CO2 + 14H2O</span></div>",
      // EN: <p><span class="chem">C6H14 + 9.5O2 -> 6CO2 + 7H2O</span>, or <span class="chem">2C6H14 + 19O2 -> 12CO2 + 14H2O</span>.</p>
      answer: "<p><span class=\"chem\">C6H14 + 9.5O2 -> 6CO2 + 7H2O</span> 또는 <span class=\"chem\">2C6H14 + 19O2 -> 12CO2 + 14H2O</span>.</p>",
      markscheme: [
        // EN: Correct formulas of reactants and products: <span class="chem">C6H14</span>, <span class="chem">O2</span>, <span class="chem">CO2</span>, <span class="chem">H2O</span>.
        "반응물과 생성물의 화학식이 올바르다: <span class=\"chem\">C6H14</span>, <span class=\"chem\">O2</span>, <span class=\"chem\">CO2</span>, <span class=\"chem\">H2O</span>.",
        // EN: Correctly balanced (19/2 or 9.5 <span class="chem">O2</span> per <span class="chem">C6H14</span>, or doubled).
        "균형이 올바르게 맞춰져 있다(<span class=\"chem\">C6H14</span> 1개당 <span class=\"chem\">O2</span> 19/2 또는 9.5, 또는 두 배 한 형태).",
      ],
    },

    // ── r1-3-q009 · mcq · foundation · SL · Reactivity 1.3.2 · 1 mark
    "r1-3-q009": {
      // EN: <p>A hydrocarbon burns in a <strong>limited</strong> supply of oxygen. Which list contains only substances that can be products?</p>
      stem: "<p>탄화수소가 <strong>한정된</strong> 산소 속에서 타요. 생성물이 될 수 있는 물질만 들어 있는 목록은 어느 것일까요?</p>",
      options: [
        // EN: <span class="chem">CO2</span> and <span class="chem">H2</span> only
        "<span class=\"chem\">CO2</span>와 <span class=\"chem\">H2</span>만",
        // EN: <span class="chem">CO</span>, <span class="chem">C</span> and <span class="chem">H2O</span>
        "<span class=\"chem\">CO</span>, <span class=\"chem\">C</span>, <span class=\"chem\">H2O</span>",
        // EN: <span class="chem">CO</span>, <span class="chem">C</span> and <span class="chem">H2</span>
        "<span class=\"chem\">CO</span>, <span class=\"chem\">C</span>, <span class=\"chem\">H2</span>",
        // EN: <span class="chem">CO</span>, <span class="chem">H2O</span> and <span class="chem">O3</span>
        "<span class=\"chem\">CO</span>, <span class=\"chem\">H2O</span>, <span class=\"chem\">O3</span>",
      ],
      hints: [
        // EN: With too little oxygen, carbon is only partly oxidized. What can it become?
        "산소가 너무 적으면 탄소는 일부만 산화돼요. 무엇이 될 수 있을까요?",
        // EN: What always happens to the hydrogen atoms in a fuel?
        "연료의 수소 원자는 언제나 어떻게 될까요?",
      ],
      // EN: <p>Carbon can end up as <span class="chem">CO2</span>, <span class="chem">CO</span> or <span class="chem">C</span> (soot), depending on the oxygen available. The hydrogen always forms <span class="chem">H2O</span>.</p>
      solution: "<p>탄소는 산소량에 따라 <span class=\"chem\">CO2</span>, <span class=\"chem\">CO</span>, <span class=\"chem\">C</span>(그을음)가 될 수 있어요. 수소는 언제나 <span class=\"chem\">H2O</span>가 돼요.</p>",
      misconception: {
        // EN (option A): Hydrogen gas is not a combustion product. With limited oxygen, some carbon forms CO or C rather than <span class="chem">CO2</span>.
        "0": "수소 기체는 연소 생성물이 아니에요. 산소가 한정되면 일부 탄소가 <span class=\"chem\">CO2</span> 대신 CO나 C가 돼요.",
        // EN (option C): Hydrogen in the fuel still forms water. Hydrogen is more easily oxidized than carbon, so it is the carbon that runs short of oxygen.
        "2": "연료의 수소는 여전히 물이 돼요. 수소가 탄소보다 더 쉽게 산화되기 때문에, 산소가 모자라는 쪽은 탄소예요.",
        // EN (option D): Ozone is not made by burning fuels. You may be mixing up incomplete combustion with ozone in the upper atmosphere.
        "3": "연료를 태워서 오존이 생기지는 않아요. 불완전 연소를 상층 대기의 오존과 헷갈린 것 같아요.",
      },
    },

    // ── r1-3-q010 · mcq · foundation · SL · Reactivity 1.3.2 · 1 mark
    "r1-3-q010": {
      // EN: <p>Why is carbon monoxide from a faulty gas heater dangerous to people in the room?</p>
      stem: "<p>고장 난 가스 난방기에서 나오는 일산화 탄소는 왜 방 안에 있는 사람에게 위험할까요?</p>",
      options: [
        // EN: It binds to haemoglobin and reduces the amount of oxygen the blood can carry.
        "헤모글로빈과 결합해서 혈액이 운반할 수 있는 산소의 양을 줄여요.",
        // EN: It dissolves in rain to form an acid.
        "빗물에 녹아 산이 돼요.",
        // EN: It absorbs infrared radiation and warms the room.
        "적외선을 흡수해서 방을 따뜻하게 해요.",
        // EN: It destroys ozone and lets ultraviolet radiation in.
        "오존을 파괴해서 자외선이 들어오게 해요.",
      ],
      hints: [
        // EN: Think about what carries oxygen around the body.
        "몸속에서 산소를 나르는 것이 무엇인지 생각해 보세요.",
        // EN: CO is toxic because of what it does in the blood, not because of anything it does to the air.
        "CO가 독성인 것은 혈액 속에서 하는 일 때문이지, 공기에 하는 일 때문이 아니에요.",
      ],
      // EN: <p>Carbon monoxide combines with haemoglobin more strongly than oxygen does, so less oxygen is carried to the body’s cells. It is colourless and odourless, so people do not notice it.</p>
      solution: "<p>일산화 탄소는 산소보다 헤모글로빈과 더 강하게 결합해서 몸의 세포로 운반되는 산소가 줄어요. 색도 냄새도 없어서 사람들이 알아채지 못해요.</p>",
      misconception: {
        // EN (option B): Carbon monoxide is not an acidic oxide in this sense, and acid rain does not harm people indoors. The danger is to the blood.
        "1": "일산화 탄소는 이런 뜻에서의 산성 산화물이 아니고, 산성비는 실내에 있는 사람을 해치지 않아요. 위험은 혈액에 있어요.",
        // EN (option C): Absorbing infrared is a property of greenhouse gases. It does not explain why CO is poisonous.
        "2": "적외선 흡수는 온실 기체의 성질이에요. CO가 왜 독성인지는 설명하지 못해요.",
        // EN (option D): Ozone depletion is caused by CFCs high in the atmosphere. It has nothing to do with CO in a room.
        "3": "오존층 파괴는 높은 대기 중의 CFC가 원인이에요. 방 안의 CO와는 관계가 없어요.",
      },
    },

    // ── r1-3-q011 · numeric · exam · SL · Reactivity 1.3.2 · 1 mark
    "r1-3-q011": {
      // EN: <p>Butane, <span class="chem">C4H10</span>, burns in a limited supply of air, and the only carbon product is carbon monoxide. How many moles of <span class="chem">O2</span> react with 1 mol of butane?</p>
      stem: "<p>butane <span class=\"chem\">C4H10</span>이 한정된 공기 속에서 타고 탄소 생성물은 일산화 탄소뿐이에요. butane 1 mol과 반응하는 <span class=\"chem\">O2</span>는 몇 mol일까요?</p>",
      hints: [
        // EN: Products: 4 CO and 5 <span class="chem">H2O</span>.
        "생성물: 4 CO와 5 <span class=\"chem\">H2O</span>.",
        // EN: Count the O atoms in the products and halve.
        "생성물의 O 원자 수를 세어서 반으로 나누세요.",
      ],
      // EN: <div class="worked__math"><span class="chem">C4H10 + 4.5O2 -> 4CO + 5H2O</span></div><p>O atoms on the right: 4 + 5 = 9, so 4.5 mol of <span class="chem">O2</span> (or <span class="chem">2C4H10 + 9O2 -> 8CO + 10H2O</span>). Complete combustion would need 6.5 mol.</p>
      solution: "<div class=\"worked__math\"><span class=\"chem\">C4H10 + 4.5O2 -> 4CO + 5H2O</span></div><p>오른쪽의 O 원자: 4 + 5 = 9, 그러므로 <span class=\"chem\">O2</span> 4.5 mol이에요(또는 <span class=\"chem\">2C4H10 + 9O2 -> 8CO + 10H2O</span>). 완전 연소라면 6.5 mol이 필요해요.</p>",
    },

    // ── r1-3-q012 · mcq · exam · SL · Reactivity 1.3.2 · 1 mark
    "r1-3-q012": {
      // EN: <p>Which equation shows the incomplete combustion of ethanol in which the only carbon product is carbon (soot)?</p>
      stem: "<p>탄소 생성물이 탄소(그을음)뿐인 ethanol의 불완전 연소를 나타내는 반응식은 어느 것일까요?</p>",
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
        "오른쪽에 2 C와 3 <span class=\"chem\">H2O</span>가 있어요. O 원자는 몇 개일까요?",
        // EN: Subtract the O atom in <span class="chem">C2H5OH</span> before you work out the <span class="chem">O2</span>.
        "<span class=\"chem\">O2</span>를 구하기 전에 <span class=\"chem\">C2H5OH</span>에 들어 있는 O 원자를 빼세요.",
      ],
      // EN: <div class="worked__math">O atoms on the right = 3; O in ethanol = 1; needed from <span class="chem">O2</span> = 2</div><div class="worked__math"><span class="chem">C2H5OH + O2 -> 2C + 3H2O</span></div>
      solution: "<div class=\"worked__math\">오른쪽의 O 원자 = 3, ethanol의 O = 1, <span class=\"chem\">O2</span>가 내놓아야 할 O = 2</div><div class=\"worked__math\"><span class=\"chem\">C2H5OH + O2 -> 2C + 3H2O</span></div>",
      misconception: {
        // EN (option A): This is balanced, but the carbon product is carbon monoxide, not carbon.
        "0": "균형은 맞지만 탄소 생성물이 탄소가 아니라 일산화 탄소예요.",
        // EN (option C): You forgot the O atom already in the ethanol. The right side has 3 O atoms; the fuel brings 1, so only 2 O atoms (one <span class="chem">O2</span>) are needed.
        "2": "ethanol에 이미 들어 있는 O 원자를 잊었어요. 오른쪽에 O 원자가 3개 있고 연료가 1개를 가져오니, 필요한 것은 O 원자 2개(<span class=\"chem\">O2</span> 하나)뿐이에요.",
        // EN (option D): With no oxygen this is not combustion at all, and hydrogen gas is not a product of burning.
        "3": "산소가 없으면 연소가 아니에요. 그리고 수소 기체는 연소 생성물이 아니에요.",
      },
    },

    // ── r1-3-q013 · short · exam · SL · Reactivity 1.3.2 · 2 marks
    "r1-3-q013": {
      // EN: <p>Outline <strong>two</strong> harmful effects of the incomplete combustion of a fuel in a home heating boiler.</p>
      stem: "<p>가정용 난방 보일러에서 연료가 불완전 연소할 때의 해로운 영향 <strong>두 가지</strong>를 간단히 설명하시오 (outline).</p>",
      hints: [
        // EN: Name the two products that form instead of <span class="chem">CO2</span>.
        "<span class=\"chem\">CO2</span> 대신 생기는 두 가지 생성물의 이름을 쓰세요.",
        // EN: For each, say what harm it does. Be specific: “toxic because …”.
        "각각이 어떤 해를 끼치는지 쓰세요. 구체적으로 써야 해요. “…때문에 독성이다”처럼요.",
      ],
      // EN: <p>Any two of: carbon monoxide poisoning (binds haemoglobin); soot particles harming the lungs or blocking and blackening the boiler; less energy released, so more fuel used. “It pollutes” alone does not score.</p>
      solution: "<p>다음 중 두 가지: 일산화 탄소 중독(헤모글로빈과 결합함), 폐를 해치거나 보일러를 막고 검게 만드는 그을음 입자, 방출되는 에너지가 줄어서 연료가 더 많이 쓰임. “오염시킨다”만 쓰면 점수가 없어요.</p>",
      // EN: <p>Carbon monoxide is produced, which is toxic: it binds to haemoglobin and reduces the oxygen carried in the blood. Soot (carbon particles) is produced, which can be breathed in and damage the lungs, and which blackens and blocks the boiler. Less energy is released per gram of fuel, so fuel is wasted.</p>
      answer: "<p>일산화 탄소가 생기는데, 독성이 있어요. 헤모글로빈과 결합해서 혈액이 운반하는 산소를 줄여요. 그을음(탄소 입자)이 생기는데, 들이마시면 폐를 해칠 수 있고 보일러를 검게 만들고 막아요. 연료 1 g당 방출되는 에너지가 줄어서 연료가 낭비돼요.</p>",
      markscheme: [
        // EN: CO is toxic / binds to haemoglobin / reduces oxygen transport in the blood.
        "CO는 독성이다 / 헤모글로빈과 결합한다 / 혈액의 산소 운반을 줄인다.",
        // EN: Soot / carbon particulates cause respiratory problems / blacken surfaces / reduce efficiency of the boiler.
        "그을음 / 탄소 입자는 호흡기 문제를 일으킨다 / 표면을 검게 만든다 / 보일러의 효율을 떨어뜨린다.",
        // EN: Less energy released per unit of fuel / fuel wasted (accept as one of the two effects).
        "연료 단위당 방출되는 에너지가 줄어든다 / 연료가 낭비된다(두 가지 영향 중 하나로 인정).",
      ],
    },

    // ── r1-3-q014 · multi · exam · SL · Reactivity 1.3.2 · 1 mark
    "r1-3-q014": {
      // EN: <p>Which conditions make incomplete combustion <strong>more</strong> likely? Select <strong>all</strong> that apply.</p>
      stem: "<p>불완전 연소가 <strong>더 잘</strong> 일어나게 하는 조건은 어느 것일까요? 해당하는 것을 <strong>모두</strong> 고르세요.</p>",
      options: [
        // EN: Closing the air hole of a Bunsen burner.
        "분젠 버너의 공기 구멍을 닫는다.",
        // EN: Burning a fuel whose molecules contain a high proportion of carbon compared with hydrogen.
        "분자에서 수소에 비해 탄소의 비율이 높은 연료를 태운다.",
        // EN: Burning methane with a large excess of air.
        "methane을 아주 많은 공기와 함께 태운다.",
        // EN: Burning a solid fuel such as coal in a closed stove with little ventilation.
        "석탄 같은 고체 연료를 환기가 거의 안 되는 닫힌 난로에서 태운다.",
        // EN: Burning hydrogen gas in a limited supply of air.
        "수소 기체를 한정된 공기 속에서 태운다.",
      ],
      hints: [
        // EN: Incomplete combustion happens when the carbon in a fuel does not get enough oxygen.
        "불완전 연소는 연료의 탄소가 산소를 충분히 얻지 못할 때 일어나요.",
        // EN: Think about the oxygen supply, and about how much carbon the fuel has to oxidize.
        "산소 공급과, 연료가 산화해야 하는 탄소의 양을 생각해 보세요.",
      ],
      // EN: <p>Less oxygen (closed air hole, poor ventilation) and more carbon to oxidize (fuels rich in carbon, such as coal or long-chain hydrocarbons) both favour CO and soot. Hydrogen has no carbon, so it cannot burn “incompletely” in this sense.</p>
      solution: "<p>산소가 적을수록(닫힌 공기 구멍, 나쁜 환기), 산화해야 할 탄소가 많을수록(석탄이나 긴 사슬 탄화수소처럼 탄소가 많은 연료) CO와 그을음이 생기기 쉬워요. 수소에는 탄소가 없으니 이런 뜻으로 “불완전하게” 탈 수 없어요.</p>",
      misconception: {
        // EN (option C): Excess air supplies more than enough oxygen, which favours complete combustion.
        "2": "공기가 과량이면 산소가 충분하고도 남아서 완전 연소가 유리해져요.",
        // EN (option E): Hydrogen contains no carbon, so it cannot form CO or soot. Its only combustion product is water.
        "4": "수소에는 탄소가 없어서 CO나 그을음이 생기지 않아요. 연소 생성물은 물뿐이에요.",
      },
    },

    // ── r1-3-q015 · numeric · challenge · SL · Reactivity 1.3.2 · 2 marks
    "r1-3-q015": {
      // EN: <p>Use these given enthalpy changes:</p><p><span class="chem">C3H8(g) + 5O2(g) -> 3CO2(g) + 4H2O(l)</span> &nbsp; Δ<i>H</i> = −2219 <span class="unit">kJ mol-1</span></p><p><span class="chem">CO(g) + 0.5O2(g) -> CO2(g)</span> &nbsp; Δ<i>H</i> = −283 <span class="unit">kJ mol-1</span></p><p>Calculate Δ<i>H</i>, in <span class="unit">kJ mol-1</span>, for the incomplete combustion <span class="chem">C3H8(g) + 3.5O2(g) -> 3CO(g) + 4H2O(l)</span>.</p>
      stem: "<p>다음 주어진 엔탈피 변화를 이용하세요.</p><p><span class=\"chem\">C3H8(g) + 5O2(g) -> 3CO2(g) + 4H2O(l)</span> &nbsp; Δ<i>H</i> = −2219 <span class=\"unit\">kJ mol-1</span></p><p><span class=\"chem\">CO(g) + 0.5O2(g) -> CO2(g)</span> &nbsp; Δ<i>H</i> = −283 <span class=\"unit\">kJ mol-1</span></p><p>불완전 연소 <span class=\"chem\">C3H8(g) + 3.5O2(g) -> 3CO(g) + 4H2O(l)</span>의 Δ<i>H</i>를 <span class=\"unit\">kJ mol-1</span> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: Hess’s law: go from propane to <span class="chem">CO2</span> (first equation), then turn 3 <span class="chem">CO2</span> back into 3 CO.
        "헤스 법칙: propane에서 <span class=\"chem\">CO2</span>까지 가고(첫 번째 반응식), 3 <span class=\"chem\">CO2</span>를 다시 3 CO로 되돌리세요.",
        // EN: Reverse the second equation and multiply it by 3: Δ<i>H</i> = 3 × (+283).
        "두 번째 반응식을 뒤집고 3을 곱하세요: Δ<i>H</i> = 3 × (+283).",
      ],
      // EN: <div class="worked__math">Δ<i>H</i> = −2219 + 3 × (+283)</div><div class="worked__math">Δ<i>H</i> = −2219 + 849 = <strong>−1370 <span class="unit">kJ mol-1</span></strong></div><p>So burning propane only to CO releases 1370 kJ instead of 2219 kJ per mole: about 38% of the energy is wasted. Named slips: −3068 (added 3 × −283 instead of reversing), −1936 (did not multiply by 3).</p>
      solution: "<div class=\"worked__math\">Δ<i>H</i> = −2219 + 3 × (+283)</div><div class=\"worked__math\">Δ<i>H</i> = −2219 + 849 = <strong>−1370 <span class=\"unit\">kJ mol-1</span></strong></div><p>따라서 propane을 CO까지만 태우면 1 mol당 2219 kJ 대신 1370 kJ이 방출돼요. 에너지의 약 38%가 낭비되는 거예요. 흔한 실수: −3068(뒤집지 않고 3 × −283을 더함), −1936(3을 곱하지 않음).</p>",
    },

    // ── r1-3-q016 · short · challenge · SL · Reactivity 1.3.2 · 3 marks
    "r1-3-q016": {
      // EN: <p>A student measures the enthalpy of combustion of hexane with a spirit burner under a copper can of water. The flame is yellow and a black deposit forms on the bottom of the can.</p><p>Explain how these observations help to account for the measured value being much less exothermic than the data booklet value.</p>
      stem: "<p>한 학생이 구리 깡통에 든 물 밑에서 알코올 램프로 hexane의 연소 엔탈피를 측정해요. 불꽃은 노랗고 깡통 바닥에 검은 침전물이 생겨요.</p><p>이 관찰 결과가 측정값이 데이터 부클릿 값보다 훨씬 덜 발열적으로 나온 이유를 설명하는 데 어떻게 도움이 되는지 설명하시오 (explain).</p>",
      hints: [
        // EN: What is the black deposit, and what does it tell you about the oxygen supply?
        "검은 침전물은 무엇이고, 산소 공급에 대해 무엇을 알려 줄까요?",
        // EN: Which process is the booklet value for? And what does a layer of soot do to heat flowing into the can?
        "부클릿 값은 어떤 과정에 대한 값일까요? 그을음 층은 깡통으로 들어가는 열에 어떤 영향을 줄까요?",
      ],
      // EN: <p>Link each observation to the energy. Incomplete combustion releases less energy than complete combustion (the definition of Δ<i>H</i><sub>c</sub> assumes complete combustion), and soot is a poor conductor of heat. The other usual reason, heat lost to the surroundings, is not what these observations show.</p>
      solution: "<p>각 관찰 결과를 에너지와 연결하세요. 불완전 연소는 완전 연소보다 에너지를 적게 방출하고(Δ<i>H</i><sub>c</sub>의 정의는 완전 연소를 전제해요), 그을음은 열을 잘 전달하지 못해요. 흔히 드는 다른 이유인 주위로 빠져나가는 열은 이 관찰 결과가 보여 주는 이유가 아니에요.</p>",
      // EN: <p>The yellow flame and black deposit (soot, carbon) show that combustion is incomplete. Some carbon forms C or CO instead of CO<sub>2</sub>, so less energy is released per mole of hexane than in complete combustion, which the booklet value refers to. The soot layer also insulates the can, so less of the heat that is released reaches the water. Both make the temperature rise, and so the calculated |Δ<i>H</i>|, too small.</p>
      answer: "<p>노란 불꽃과 검은 침전물(그을음, 탄소)은 불완전 연소가 일어났다는 것을 보여 준다. 일부 탄소가 CO<sub>2</sub> 대신 C나 CO가 되므로, 부클릿 값이 가리키는 완전 연소보다 hexane 1 mol당 방출되는 에너지가 적다. 또 그을음 층이 깡통을 단열해서 방출된 열 중 물에 닿는 열이 줄어든다. 두 가지 모두 온도 상승을 작게 만들고, 따라서 계산된 |Δ<i>H</i>|도 너무 작게 만든다.</p>",
      markscheme: [
        // EN: Black deposit / yellow flame shows incomplete combustion (carbon / soot, and probably CO, formed).
        "검은 침전물 / 노란 불꽃은 불완전 연소를 보여 준다(탄소 / 그을음이 생기고, 아마 CO도 생겼다).",
        // EN: Less energy released per mole of fuel than for complete combustion, which the booklet ΔHc refers to.
        "완전 연소보다 연료 1 mol당 방출되는 에너지가 적다. 부클릿의 ΔHc는 완전 연소 값이다.",
        // EN: Soot on the can reduces heat transfer to the water / so ΔT and calculated ΔH are smaller in magnitude.
        "깡통의 그을음이 물로의 열 전달을 줄인다 / 그래서 ΔT와 계산된 ΔH의 크기가 작아진다.",
      ],
    },

    // ── r1-3-q017 · mcq · foundation · SL · Reactivity 1.3.3 · 1 mark
    "r1-3-q017": {
      // EN: <p>Which of these is <strong>not</strong> a fossil fuel?</p>
      stem: "<p>다음 중 화석 연료가 <strong>아닌</strong> 것은 어느 것일까요?</p>",
      options: [
        // EN: coal
        "석탄",
        // EN: natural gas
        "천연가스",
        // EN: crude oil
        "원유",
        // EN: ethanol made by fermenting sugar cane
        "사탕수수를 발효시켜 만든 ethanol",
      ],
      hints: [
        // EN: The three fossil fuels named in the guide are coal, crude oil and natural gas.
        "IB 가이드가 말하는 화석 연료 세 가지는 석탄, 원유, 천연가스예요.",
        // EN: How long ago was the carbon in each fuel taken from the air?
        "각 연료의 탄소는 얼마나 오래전에 공기에서 가져온 걸까요?",
      ],
      // EN: <p>Ethanol from sugar cane is a biofuel: the carbon was fixed by photosynthesis within the last year or so. Fossil fuels formed over millions of years.</p>
      solution: "<p>사탕수수로 만든 ethanol은 바이오 연료예요. 탄소가 최근 1년 안팎에 광합성으로 고정됐어요. 화석 연료는 수백만 년에 걸쳐 만들어졌어요.</p>",
      misconception: {
        // EN (option A): Coal formed from plant remains over millions of years, so it is a fossil fuel.
        "0": "석탄은 식물의 유해가 수백만 년에 걸쳐 만들어졌으므로 화석 연료예요.",
        // EN (option B): Natural gas (mostly methane) formed underground over millions of years, so it is a fossil fuel.
        "1": "천연가스(주성분 methane)는 땅속에서 수백만 년에 걸쳐 만들어졌으므로 화석 연료예요.",
        // EN (option C): Crude oil formed from marine organisms over millions of years, so it is a fossil fuel.
        "2": "원유는 해양 생물이 수백만 년에 걸쳐 만들어졌으므로 화석 연료예요.",
      },
    },

    // ── r1-3-q018 · numeric · foundation · SL · Reactivity 1.3.3 · 1 mark
    "r1-3-q018": {
      // EN: <p>Methane has <i>ΔH</i><sub>c</sub> = −891 <span class="unit">kJ mol-1</span>. Calculate the energy released, in <span class="unit">kJ g-1</span>, when 1 g of methane burns completely. (<i>A</i><sub>r</sub>: C 12.01, H 1.01)</p>
      stem: "<p>methane의 <i>ΔH</i><sub>c</sub> = −891 <span class=\"unit\">kJ mol-1</span>이에요. methane 1 g이 완전 연소할 때 방출되는 에너지를 <span class=\"unit\">kJ g-1</span> 단위로 계산하시오 (calculate). (<i>A</i><sub>r</sub>: C 12.01, H 1.01)</p>",
      hints: [
        // EN: Find the molar mass of <span class="chem">CH4</span>.
        "<span class=\"chem\">CH4</span>의 몰 질량을 구하세요.",
        // EN: Divide the energy per mole by the mass per mole: 891 ÷ 16.05.
        "몰당 에너지를 몰당 질량으로 나누세요: 891 ÷ 16.05.",
      ],
      // EN: <div class="worked__math"><i>M</i>(CH<sub>4</sub>) = 12.01 + 4(1.01) = 16.05 <span class="unit">g mol-1</span></div><div class="worked__math">energy per gram = 891 ÷ 16.05 = <strong>55.5 <span class="unit">kJ g-1</span></strong></div><p>Named slip: 891 × 16.05 = 14 300 has units kJ g mol<sup>−2</sup>, which makes no sense. Check the units cancel to kJ g<sup>−1</sup>.</p>
      solution: "<div class=\"worked__math\"><i>M</i>(CH<sub>4</sub>) = 12.01 + 4(1.01) = 16.05 <span class=\"unit\">g mol-1</span></div><div class=\"worked__math\">1 g당 에너지 = 891 ÷ 16.05 = <strong>55.5 <span class=\"unit\">kJ g-1</span></strong></div><p>흔한 실수: 891 × 16.05 = 14 300은 단위가 kJ g mol<sup>−2</sup>이라 말이 안 돼요. 단위가 약분되어 kJ g<sup>−1</sup>이 되는지 확인하세요.</p>",
    },

    // ── r1-3-q019 · mcq · foundation · SL · Reactivity 1.3.3 · 1 mark
    "r1-3-q019": {
      // EN: <p>Which statement best describes how carbon dioxide contributes to the greenhouse effect?</p>
      stem: "<p>이산화 탄소가 온실 효과에 기여하는 방식을 가장 잘 설명한 것은 어느 것일까요?</p>",
      options: [
        // EN: It absorbs ultraviolet radiation from the Sun before it reaches the Earth.
        "태양의 자외선이 지구에 닿기 전에 흡수한다.",
        // EN: It absorbs infrared radiation emitted by the Earth’s surface and re-emits some of it back towards the surface.
        "지구 표면이 내보내는 적외선을 흡수하고 그중 일부를 다시 표면 쪽으로 내보낸다.",
        // EN: It destroys ozone, so more radiation reaches the surface.
        "오존을 파괴해서 더 많은 복사가 표면에 닿게 한다.",
        // EN: It reflects visible sunlight back down to the Earth.
        "가시광선인 햇빛을 지구 쪽으로 반사한다.",
      ],
      hints: [
        // EN: The Sun’s light warms the surface. In what form does the warm surface give off energy?
        "태양빛이 표면을 데워요. 따뜻해진 표면은 어떤 형태로 에너지를 내보낼까요?",
        // EN: Greenhouse gases absorb that radiation on its way out.
        "온실 기체는 그 복사가 빠져나가는 길에 흡수해요.",
      ],
      // EN: <p>The surface emits infrared radiation. CO<sub>2</sub> absorbs some of it and re-emits it in all directions, including back to the surface, so the lower atmosphere is warmer. More CO<sub>2</sub> means more infrared absorbed.</p>
      solution: "<p>표면은 적외선을 내보내요. CO<sub>2</sub>는 그 일부를 흡수하고 표면 쪽을 포함한 사방으로 다시 내보내서 대기 아랫부분이 더 따뜻해져요. CO<sub>2</sub>가 많아지면 흡수되는 적외선이 많아져요.</p>",
      misconception: {
        // EN (option A): Absorbing UV on the way in is what ozone does. The greenhouse effect is about infrared radiation leaving the warm surface.
        "0": "들어오는 길에 자외선을 흡수하는 것은 오존이 하는 일이에요. 온실 효과는 따뜻한 표면에서 나가는 적외선에 관한 거예요.",
        // EN (option C): That is ozone depletion, caused by CFCs. It is a different problem from the greenhouse effect.
        "2": "그것은 CFC가 일으키는 오존층 파괴예요. 온실 효과와는 다른 문제예요.",
        // EN (option D): Visible sunlight passes through CO<sub>2</sub>. What CO<sub>2</sub> absorbs is the infrared given off by the surface.
        "3": "가시광선인 햇빛은 CO<sub>2</sub>를 통과해요. CO<sub>2</sub>가 흡수하는 것은 표면이 내보내는 적외선이에요.",
      },
    },

    // ── r1-3-q020 · numeric · exam · SL · Reactivity 1.3.3 · 2 marks
    "r1-3-q020": {
      // EN: <p>Propane, <span class="chem">C3H8</span>, has <i>ΔH</i><sub>c</sub> = −2219 <span class="unit">kJ mol-1</span>. Calculate the mass of <span class="chem">CO2</span>, in g, released for every 1000 kJ of energy when propane burns completely. (<i>M</i>(CO<sub>2</sub>) = 44.01 <span class="unit">g mol-1</span>)</p>
      stem: "<p>propane <span class=\"chem\">C3H8</span>의 <i>ΔH</i><sub>c</sub> = −2219 <span class=\"unit\">kJ mol-1</span>이에요. propane이 완전 연소할 때 에너지 1000 kJ당 방출되는 <span class=\"chem\">CO2</span>의 질량을 g 단위로 계산하시오 (calculate). (<i>M</i>(CO<sub>2</sub>) = 44.01 <span class=\"unit\">g mol-1</span>)</p>",
      hints: [
        // EN: Write the complete combustion equation. How many moles of <span class="chem">CO2</span> come from 1 mol of propane?
        "완전 연소 반응식을 쓰세요. propane 1 mol에서 <span class=\"chem\">CO2</span>는 몇 mol이 나올까요?",
        // EN: 3 × 44.01 g of CO<sub>2</sub> come with 2219 kJ. Scale to 1000 kJ.
        "CO<sub>2</sub> 3 × 44.01 g이 2219 kJ과 함께 나와요. 1000 kJ로 환산하세요.",
      ],
      // EN: <div class="worked__math"><span class="chem">C3H8 + 5O2 -> 3CO2 + 4H2O</span></div><div class="worked__math">mass of CO<sub>2</sub> per mol of propane = 3 × 44.01 = 132.03 g</div><div class="worked__math">per 1000 kJ = 132.03 × 1000 ÷ 2219 = <strong>59.5 g</strong></div><p>Named slip: 19.8 g uses 1 mol of CO<sub>2</sub> per mole of propane instead of 3.</p>
      solution: "<div class=\"worked__math\"><span class=\"chem\">C3H8 + 5O2 -> 3CO2 + 4H2O</span></div><div class=\"worked__math\">propane 1 mol당 CO<sub>2</sub>의 질량 = 3 × 44.01 = 132.03 g</div><div class=\"worked__math\">1000 kJ당 = 132.03 × 1000 ÷ 2219 = <strong>59.5 g</strong></div><p>흔한 실수: 19.8 g은 propane 1 mol당 CO<sub>2</sub>를 3 mol이 아니라 1 mol로 계산한 값이에요.</p>",
    },

    // ── r1-3-q021 · mcq · exam · SL · Reactivity 1.3.3 · 1 mark
    "r1-3-q021": {
      // EN: <p>Given enthalpies of combustion (<span class="unit">kJ mol-1</span>): methane <span class="chem">CH4</span> −891; octane <span class="chem">C8H18</span> −5470; carbon <span class="chem">C</span> −394; ethanol <span class="chem">C2H5OH</span> −1367.</p><p>Which fuel releases the <strong>least</strong> carbon dioxide for each kJ of energy released?</p>
      stem: "<p>주어진 연소 엔탈피(<span class=\"unit\">kJ mol-1</span>): methane <span class=\"chem\">CH4</span> −891, octane <span class=\"chem\">C8H18</span> −5470, 탄소 <span class=\"chem\">C</span> −394, ethanol <span class=\"chem\">C2H5OH</span> −1367.</p><p>방출되는 에너지 1 kJ당 이산화 탄소를 <strong>가장 적게</strong> 방출하는 연료는 어느 것일까요?</p>",
      options: [
        // EN: methane
        "methane",
        // EN: octane
        "octane",
        // EN: carbon
        "탄소",
        // EN: ethanol
        "ethanol",
      ],
      hints: [
        // EN: For each fuel, divide the moles of CO<sub>2</sub> formed per mole of fuel by the energy released per mole.
        "연료마다 연료 1 mol당 생기는 CO<sub>2</sub>의 mol 수를 1 mol당 방출되는 에너지로 나누세요.",
        // EN: Methane: 1 ÷ 891. Octane: 8 ÷ 5470. Carbon: 1 ÷ 394. Ethanol: 2 ÷ 1367.
        "methane: 1 ÷ 891. octane: 8 ÷ 5470. 탄소: 1 ÷ 394. ethanol: 2 ÷ 1367.",
      ],
      // EN: <div class="worked__math">CH<sub>4</sub>: 1 ÷ 891 = 1.12 × 10<sup>−3</sup> mol kJ<sup>−1</sup></div><div class="worked__math">C<sub>8</sub>H<sub>18</sub>: 8 ÷ 5470 = 1.46 × 10<sup>−3</sup> mol kJ<sup>−1</sup></div><div class="worked__math">C: 1 ÷ 394 = 2.54 × 10<sup>−3</sup> mol kJ<sup>−1</sup></div><div class="worked__math">C<sub>2</sub>H<sub>5</sub>OH: 2 ÷ 1367 = 1.46 × 10<sup>−3</sup> mol kJ<sup>−1</sup></div><p>Methane releases the least CO<sub>2</sub> per kJ, because it has the most hydrogen per carbon atom.</p>
      solution: "<div class=\"worked__math\">CH<sub>4</sub>: 1 ÷ 891 = 1.12 × 10<sup>−3</sup> mol kJ<sup>−1</sup></div><div class=\"worked__math\">C<sub>8</sub>H<sub>18</sub>: 8 ÷ 5470 = 1.46 × 10<sup>−3</sup> mol kJ<sup>−1</sup></div><div class=\"worked__math\">C: 1 ÷ 394 = 2.54 × 10<sup>−3</sup> mol kJ<sup>−1</sup></div><div class=\"worked__math\">C<sub>2</sub>H<sub>5</sub>OH: 2 ÷ 1367 = 1.46 × 10<sup>−3</sup> mol kJ<sup>−1</sup></div><p>methane은 탄소 원자 하나당 수소가 가장 많아서 kJ당 CO<sub>2</sub>를 가장 적게 방출해요.</p>",
      misconception: {
        // EN (option B): Octane has the largest Δ<i>H</i><sub>c</sub> per mole, but it also makes 8 mol of CO<sub>2</sub> per mole: 8 ÷ 5470 = 1.46 × 10<sup>−3</sup> mol kJ<sup>−1</sup>, more than methane.
        "1": "octane은 1 mol당 Δ<i>H</i><sub>c</sub>가 가장 크지만 1 mol당 CO<sub>2</sub>도 8 mol 만들어요. 8 ÷ 5470 = 1.46 × 10<sup>−3</sup> mol kJ<sup>−1</sup>으로 methane보다 많아요.",
        // EN (option C): Carbon gives 1 mol of CO<sub>2</sub> for only 394 kJ: the <em>most</em> CO<sub>2</sub> per kJ of these fuels.
        "2": "탄소는 394 kJ당 CO<sub>2</sub> 1 mol을 내놓아요. 이 연료들 중 kJ당 CO<sub>2</sub>가 <em>가장 많아요</em>.",
        // EN (option D): Ethanol is a biofuel, but burning it still releases CO<sub>2</sub>: 2 ÷ 1367 = 1.46 × 10<sup>−3</sup> mol kJ<sup>−1</sup>, more than methane.
        "3": "ethanol은 바이오 연료이지만 태우면 여전히 CO<sub>2</sub>를 방출해요. 2 ÷ 1367 = 1.46 × 10<sup>−3</sup> mol kJ<sup>−1</sup>으로 methane보다 많아요.",
      },
    },

    // ── r1-3-q022 · short · exam · SL · Reactivity 1.3.3 · 4 marks
    "r1-3-q022": {
      // EN: <p>A country is deciding whether to build a new power station that burns coal or one that burns natural gas.</p><p>Evaluate the two fuels for this purpose.</p>
      stem: "<p>한 나라가 석탄을 태우는 새 발전소를 지을지, 천연가스를 태우는 발전소를 지을지 정하려고 해요.</p><p>이 목적에 맞게 두 연료를 평가하시오 (evaluate).</p>",
      hints: [
        // EN: Compare CO<sub>2</sub> per unit of energy, incomplete combustion, and other pollutants.
        "에너지 단위당 CO<sub>2</sub>, 불완전 연소, 그 밖의 오염 물질을 비교하세요.",
        // EN: “Evaluate” needs strengths and limitations of each, and a conclusion.
        "“평가하시오”는 각 연료의 강점과 한계, 그리고 결론이 필요해요.",
      ],
      // EN: <p>Any four points from the markscheme. A top answer uses a number (CO<sub>2</sub> per MJ or energy per gram), covers both fuels on both sides, and ends with a reasoned judgement.</p>
      solution: "<p>채점 기준에서 네 가지를 쓰면 돼요. 최고 점수의 답안은 수치(MJ당 CO<sub>2</sub> 또는 1 g당 에너지)를 쓰고, 두 연료를 양쪽 면에서 모두 다루고, 근거 있는 판단으로 끝내요.</p>",
      // EN: <p>Natural gas releases less CO<sub>2</sub> per unit of energy (about 49 g MJ<sup>−1</sup> against about 112 g MJ<sup>−1</sup> for carbon), so it adds less to the enhanced greenhouse effect. It burns more completely (less CO and soot) and contains little sulfur, so less <span class="chem">SO2</span> and acid rain. It releases more energy per gram. However, gas reserves may be smaller or must be imported; leaks of unburned methane are a strong greenhouse gas; and gas needs pipelines or liquefaction. Coal has large reserves, is cheap and easy to store, but releases the most CO<sub>2</sub> per unit of energy, plus SO<sub>2</sub>, soot and ash, and mining damages land. On balance, gas is the better choice for the environment, although it is still a non-renewable fossil fuel that releases CO<sub>2</sub>.</p>
      answer: "<p>천연가스는 에너지 단위당 CO<sub>2</sub>를 더 적게 방출해서(탄소의 약 112 g MJ<sup>−1</sup>에 비해 약 49 g MJ<sup>−1</sup>) 강화된 온실 효과에 더하는 양이 적다. 더 완전하게 타서(CO와 그을음이 적다) 황이 거의 없으므로 <span class=\"chem\">SO2</span>와 산성비도 적다. 1 g당 방출하는 에너지도 더 많다. 하지만 가스 매장량이 더 적거나 수입해야 할 수 있고, 타지 않고 새어 나온 methane은 강한 온실 기체이며, 가스는 파이프라인이나 액화가 필요하다. 석탄은 매장량이 많고 값이 싸며 저장하기 쉽지만, 에너지 단위당 CO<sub>2</sub>를 가장 많이 방출하고 SO<sub>2</sub>, 그을음, 재도 내놓으며 채굴이 땅을 훼손한다. 종합하면 환경에는 가스가 더 나은 선택이지만, 가스도 여전히 CO<sub>2</sub>를 방출하는 재생 불가능한 화석 연료이다.</p>",
      markscheme: [
        // EN: Natural gas releases less CO₂ per unit of energy than coal (methane has more H per C).
        "천연가스는 석탄보다 에너지 단위당 CO₂를 적게 방출한다(methane은 C당 H가 더 많다).",
        // EN: Coal burns incompletely more easily / produces more soot and CO; and/or coal releases SO₂ (acid rain) and ash.
        "석탄은 불완전 연소가 더 쉽게 일어난다 / 그을음과 CO가 더 많이 생긴다. 그리고/또는 석탄은 SO₂(산성비)와 재를 내놓는다.",
        // EN: An advantage of coal: large reserves / cheap / easy to store and transport as a solid.
        "석탄의 장점: 매장량이 많다 / 값이 싸다 / 고체여서 저장하고 운반하기 쉽다.",
        // EN: A disadvantage of gas: methane leaks are a greenhouse gas / needs pipelines or liquefaction / supply security. Both non-renewable.
        "가스의 단점: methane 누출은 온실 기체이다 / 파이프라인이나 액화가 필요하다 / 공급 안정성. 둘 다 재생 불가능하다.",
        // EN: A judgement (for example: gas is less harmful, but both add CO₂).
        "판단(예: 가스가 덜 해롭지만 둘 다 CO₂를 더한다).",
      ],
    },

    // ── r1-3-q023 · multi · exam · SL · Reactivity 1.3.3 · 1 mark
    "r1-3-q023": {
      // EN: <p>Which statements about crude oil and the fuels made from it are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>원유와 원유로 만든 연료에 대한 설명으로 옳은 것은 어느 것일까요? 해당하는 것을 <strong>모두</strong> 고르세요.</p>",
      options: [
        // EN: Crude oil is a mixture of hydrocarbons.
        "원유는 탄화수소의 혼합물이다.",
        // EN: Crude oil is renewable, because it is still forming today.
        "원유는 오늘날에도 계속 만들어지고 있으므로 재생 가능하다.",
        // EN: Liquid fuels made from it, such as petrol, are easy to transport and store.
        "휘발유 같은 원유로 만든 액체 연료는 운반하고 저장하기 쉽다.",
        // EN: When its fuels burn completely, the products are carbon dioxide and water.
        "원유로 만든 연료가 완전 연소하면 생성물은 이산화 탄소와 물이다.",
        // EN: Fuels from crude oil can never contain sulfur compounds.
        "원유로 만든 연료에는 황 화합물이 절대 들어 있지 않다.",
      ],
      hints: [
        // EN: Renewable means replaced as fast as it is used.
        "재생 가능이란 쓰는 속도만큼 빠르게 다시 채워지는 것을 뜻해요.",
        // EN: Crude oil formed from living things, which contain more elements than just C and H.
        "원유는 생물에서 만들어졌고, 생물에는 C와 H 말고도 더 많은 원소가 들어 있어요.",
      ],
      // EN: <p>Crude oil is a hydrocarbon mixture; its liquid fuels are convenient to store and move; complete combustion gives CO<sub>2</sub> and H<sub>2</sub>O. It is non-renewable and can contain sulfur.</p>
      solution: "<p>원유는 탄화수소 혼합물이고, 원유로 만든 액체 연료는 저장하고 옮기기 편리하고, 완전 연소하면 CO<sub>2</sub>와 H<sub>2</sub>O가 생겨요. 원유는 재생 불가능하고 황이 들어 있을 수 있어요.</p>",
      misconception: {
        // EN (option B): It forms over millions of years, far slower than we use it, so it is non-renewable.
        "1": "원유는 수백만 년에 걸쳐 만들어지는데, 이는 우리가 쓰는 속도보다 훨씬 느리므로 재생 불가능해요.",
        // EN (option E): Crude oil can contain sulfur compounds; burning them releases sulfur dioxide unless the sulfur is removed first.
        "4": "원유에는 황 화합물이 들어 있을 수 있어요. 황을 먼저 제거하지 않으면 태울 때 이산화 황이 방출돼요.",
      },
    },

    // ── r1-3-q024 · numeric · exam · SL · Reactivity 1.3.3 · 2 marks
    "r1-3-q024": {
      // EN: <p>Calculate the mass of carbon dioxide, in kg, produced when 1.00 kg of octane, <span class="chem">C8H18</span>, burns completely. (<i>A</i><sub>r</sub>: C 12.01, H 1.01, O 16.00)</p>
      stem: "<p>octane <span class=\"chem\">C8H18</span> 1.00 kg이 완전 연소할 때 생기는 이산화 탄소의 질량을 kg 단위로 계산하시오 (calculate). (<i>A</i><sub>r</sub>: C 12.01, H 1.01, O 16.00)</p>",
      hints: [
        // EN: Find the amount of octane in 1000 g. <i>M</i>(C<sub>8</sub>H<sub>18</sub>) = 114.26 <span class="unit">g mol-1</span>.
        "octane 1000 g의 양(mol)을 구하세요. <i>M</i>(C<sub>8</sub>H<sub>18</sub>) = 114.26 <span class=\"unit\">g mol-1</span>.",
        // EN: Each mole of octane gives 8 mol of <span class="chem">CO2</span> (44.01 <span class="unit">g mol-1</span>).
        "octane 1 mol에서 <span class=\"chem\">CO2</span>(44.01 <span class=\"unit\">g mol-1</span>)가 8 mol 나와요.",
      ],
      // EN: <div class="worked__math"><i>n</i>(C<sub>8</sub>H<sub>18</sub>) = 1000 g ÷ 114.26 <span class="unit">g mol-1</span> = 8.7520 mol</div><div class="worked__math"><i>n</i>(CO<sub>2</sub>) = 8 × 8.7520 = 70.016 mol</div><div class="worked__math"><i>m</i>(CO<sub>2</sub>) = 70.016 × 44.01 = 3081 g = <strong>3.08 kg</strong></div><p>The CO<sub>2</sub> weighs about three times as much as the fuel, because each C atom (12) picks up two O atoms (32).</p>
      solution: "<div class=\"worked__math\"><i>n</i>(C<sub>8</sub>H<sub>18</sub>) = 1000 g ÷ 114.26 <span class=\"unit\">g mol-1</span> = 8.7520 mol</div><div class=\"worked__math\"><i>n</i>(CO<sub>2</sub>) = 8 × 8.7520 = 70.016 mol</div><div class=\"worked__math\"><i>m</i>(CO<sub>2</sub>) = 70.016 × 44.01 = 3081 g = <strong>3.08 kg</strong></div><p>CO<sub>2</sub>의 무게는 연료의 약 세 배예요. C 원자 하나(12)가 O 원자 두 개(32)를 얻기 때문이에요.</p>",
    },

    // ── r1-3-q025 · numeric · challenge · SL · Reactivity 1.3.3 · 2 marks
    "r1-3-q025": {
      // EN: <p>Treat coal as pure carbon (<i>ΔH</i><sub>c</sub> = −394 <span class="unit">kJ mol-1</span>) and natural gas as methane (<i>ΔH</i><sub>c</sub> = −891 <span class="unit">kJ mol-1</span>).</p><p>A power station switches from coal to natural gas and keeps its energy output the same. By what factor does the mass of CO<sub>2</sub> it releases <strong>decrease</strong>? (That is, CO<sub>2</sub> from coal ÷ CO<sub>2</sub> from gas.)</p>
      stem: "<p>석탄을 순수한 탄소(<i>ΔH</i><sub>c</sub> = −394 <span class=\"unit\">kJ mol-1</span>)로, 천연가스를 methane(<i>ΔH</i><sub>c</sub> = −891 <span class=\"unit\">kJ mol-1</span>)으로 간주해요.</p><p>발전소가 석탄에서 천연가스로 바꾸면서 에너지 출력은 그대로예요. 방출되는 CO<sub>2</sub>의 질량은 몇 배로 <strong>줄어들까요</strong>? (즉, 석탄의 CO<sub>2</sub> ÷ 가스의 CO<sub>2</sub>.)</p>",
      hints: [
        // EN: Both fuels give 1 mol of CO<sub>2</sub> per mole burned. So compare the moles of fuel needed for the same energy.
        "두 연료 모두 1 mol을 태울 때 CO<sub>2</sub> 1 mol이 나와요. 그러니 같은 에너지에 필요한 연료의 mol 수를 비교하세요.",
        // EN: For 1 kJ: coal needs 1/394 mol, methane needs 1/891 mol. Divide.
        "1 kJ에 대해: 석탄은 1/394 mol, methane은 1/891 mol이 필요해요. 나누어 보세요.",
      ],
      // EN: <div class="worked__math">mol CO<sub>2</sub> per kJ: coal 1 ÷ 394; methane 1 ÷ 891</div><div class="worked__math">factor = (1 ÷ 394) ÷ (1 ÷ 891) = 891 ÷ 394 = <strong>2.26</strong></div><p>The CO<sub>2</sub> released falls to less than half. Named slip: 394 ÷ 891 = 0.442 is the fraction remaining, not the factor of decrease.</p>
      solution: "<div class=\"worked__math\">kJ당 CO<sub>2</sub>의 mol 수: 석탄 1 ÷ 394, methane 1 ÷ 891</div><div class=\"worked__math\">배수 = (1 ÷ 394) ÷ (1 ÷ 891) = 891 ÷ 394 = <strong>2.26</strong></div><p>방출되는 CO<sub>2</sub>가 절반 미만으로 줄어요. 흔한 실수: 394 ÷ 891 = 0.442는 남는 비율이지 줄어든 배수가 아니에요.</p>",
    },

    // ── r1-3-q026 · short · challenge · SL · Reactivity 1.3.3 · 3 marks
    "r1-3-q026": {
      // EN: <p>Methane releases 55.5 <span class="unit">kJ g-1</span> and octane 47.9 <span class="unit">kJ g-1</span> when they burn completely. Yet most cars run on petrol (mainly octane-like hydrocarbons), not on methane.</p><p>Suggest reasons for this, and state one environmental advantage methane would have.</p>
      stem: "<p>methane은 완전 연소할 때 55.5 <span class=\"unit\">kJ g-1</span>을, octane은 47.9 <span class=\"unit\">kJ g-1</span>을 방출해요. 그런데도 대부분의 자동차는 methane이 아니라 휘발유(주로 octane 같은 탄화수소)로 달려요.</p><p>그 이유를 제안하고 (suggest), methane이 가질 환경적 장점 한 가지를 쓰시오 (state).</p>",
      hints: [
        // EN: Energy per gram is not the only thing that matters in a vehicle. What about the space the fuel takes up?
        "자동차에서는 1 g당 에너지만 중요한 게 아니에요. 연료가 차지하는 공간은 어떨까요?",
        // EN: What state is each fuel in at room temperature? How does that affect energy per dm<sup>3</sup>?
        "실온에서 각 연료는 어떤 상태일까요? 그것이 1 dm<sup>3</sup>당 에너지에 어떤 영향을 줄까요?",
      ],
      // EN: <p>Energy per volume matters for a vehicle with a limited tank. A gas has a tiny density at normal pressure, so its energy per dm<sup>3</sup> is about a thousand times smaller than a liquid’s. Methane’s advantage is environmental: less CO<sub>2</sub> per MJ (49 against 64 g MJ<sup>−1</sup>) and cleaner burning.</p>
      solution: "<p>탱크가 한정된 자동차에서는 부피당 에너지가 중요해요. 기체는 보통 압력에서 밀도가 아주 작아서 1 dm<sup>3</sup>당 에너지가 액체의 약 천 분의 일이에요. methane의 장점은 환경적인 거예요. MJ당 CO<sub>2</sub>가 더 적고(64 대신 49 g MJ<sup>−1</sup>) 더 깨끗하게 타요.</p>",
      // EN: <p>Methane is a gas at room temperature, so one dm<sup>3</sup> holds very little mass and therefore little energy (about 36 kJ dm<sup>−3</sup> at 298 K and 100 kPa, against about 34 000 kJ dm<sup>−3</sup> for liquid octane). A car would need a very large tank, or the gas must be compressed in heavy high-pressure tanks. Liquids are easy to pump, store and carry, and the supply network for petrol already exists. Advantage of methane: it releases less CO<sub>2</sub> per unit of energy (more H per C) and burns more completely, giving less CO and soot.</p>
      answer: "<p>methane은 실온에서 기체여서 1 dm<sup>3</sup>에 든 질량이 아주 작고, 따라서 에너지도 적다(298 K, 100 kPa에서 약 36 kJ dm<sup>−3</sup>, 액체 octane은 약 34 000 kJ dm<sup>−3</sup>). 자동차에는 아주 큰 탱크가 필요하거나, 무거운 고압 탱크에 기체를 압축해야 한다. 액체는 퍼 올리고 저장하고 운반하기 쉽고, 휘발유의 공급망은 이미 갖춰져 있다. methane의 장점: 에너지 단위당 CO<sub>2</sub>를 더 적게 방출하고(C당 H가 더 많다) 더 완전하게 타서 CO와 그을음이 적다.</p>",
      markscheme: [
        // EN: Methane is a gas / has a low density, so little energy per unit volume.
        "methane은 기체이다 / 밀도가 낮아서 부피당 에너지가 적다.",
        // EN: It would need large tanks or compression / liquefaction (heavy pressure tanks, safety); liquids are easy to store, pump and transport / existing infrastructure.
        "큰 탱크나 압축 / 액화가 필요하다(무거운 압력 탱크, 안전성). 액체는 저장, 주입, 운반이 쉽다 / 기존 기반 시설이 있다.",
        // EN: Methane releases less CO₂ per kJ / burns more completely (less CO or soot).
        "methane은 kJ당 CO₂를 적게 방출한다 / 더 완전하게 탄다(CO나 그을음이 적다).",
      ],
    },

    // ── r1-3-q027 · order · exam · SL · Reactivity 1.3.3 · 1 mark
    "r1-3-q027": {
      // EN: <p>Given <i>ΔH</i><sub>c</sub> values (<span class="unit">kJ mol-1</span>): <span class="chem">CH4</span> −891, <span class="chem">C3H8</span> −2219, <span class="chem">C8H18</span> −5470, <span class="chem">C</span> −394.</p><p>Put the fuels in order of the mass of CO<sub>2</sub> released per kJ of energy, <strong>smallest first</strong>.</p>
      stem: "<p>주어진 <i>ΔH</i><sub>c</sub> 값(<span class=\"unit\">kJ mol-1</span>): <span class=\"chem\">CH4</span> −891, <span class=\"chem\">C3H8</span> −2219, <span class=\"chem\">C8H18</span> −5470, <span class=\"chem\">C</span> −394.</p><p>에너지 1 kJ당 방출되는 CO<sub>2</sub>의 질량이 <strong>작은 것부터</strong> 연료를 순서대로 놓으세요.</p>",
      options: [
        // EN: methane, <span class="chem">CH4</span>
        "methane <span class=\"chem\">CH4</span>",
        // EN: propane, <span class="chem">C3H8</span>
        "propane <span class=\"chem\">C3H8</span>",
        // EN: octane, <span class="chem">C8H18</span>
        "octane <span class=\"chem\">C8H18</span>",
        // EN: carbon (as a model of coal), <span class="chem">C</span>
        "탄소(석탄의 모형) <span class=\"chem\">C</span>",
      ],
      hints: [
        // EN: Work out mol CO<sub>2</sub> ÷ energy released for each fuel.
        "연료마다 CO<sub>2</sub>의 mol 수 ÷ 방출되는 에너지를 구하세요.",
        // EN: Methane 1/891, propane 3/2219, octane 8/5470, carbon 1/394.
        "methane 1/891, propane 3/2219, octane 8/5470, 탄소 1/394.",
      ],
      // EN: <div class="worked__math">CH<sub>4</sub> 1.12, C<sub>3</sub>H<sub>8</sub> 1.35, C<sub>8</sub>H<sub>18</sub> 1.46, C 2.54 (× 10<sup>−3</sup> mol CO<sub>2</sub> kJ<sup>−1</sup>)</div><p>As the ratio of H to C falls (4, 2.67, 2.25, 0), the CO<sub>2</sub> per kJ rises.</p>
      solution: "<div class=\"worked__math\">CH<sub>4</sub> 1.12, C<sub>3</sub>H<sub>8</sub> 1.35, C<sub>8</sub>H<sub>18</sub> 1.46, C 2.54 (× 10<sup>−3</sup> mol CO<sub>2</sub> kJ<sup>−1</sup>)</div><p>C에 대한 H의 비(4, 2.67, 2.25, 0)가 작아질수록 kJ당 CO<sub>2</sub>가 늘어요.</p>",
    },

    // ── r1-3-q043 · numeric · foundation · SL · Reactivity 1.3.3 · 1 mark
    "r1-3-q043": {
      // EN: <p>Ethanol has <i>ΔH</i><sub>c</sub> = −1367 <span class="unit">kJ mol-1</span> and <i>M</i> = 46.08 <span class="unit">g mol-1</span>. Calculate the energy released per gram of ethanol.</p>
      stem: "<p>ethanol의 <i>ΔH</i><sub>c</sub> = −1367 <span class=\"unit\">kJ mol-1</span>이고 <i>M</i> = 46.08 <span class=\"unit\">g mol-1</span>이에요. ethanol 1 g당 방출되는 에너지를 계산하시오 (calculate).</p>",
      hints: [
        // EN: Energy per gram = energy per mole ÷ mass per mole.
        "1 g당 에너지 = 몰당 에너지 ÷ 몰당 질량.",
        // EN: 1367 ÷ 46.08.
        "1367 ÷ 46.08.",
      ],
      // EN: <div class="worked__math">energy per gram = 1367 ÷ 46.08 = <strong>29.7 <span class="unit">kJ g-1</span></strong></div><p>Less than octane (47.9 <span class="unit">kJ g-1</span>): ethanol already contains oxygen, so it is partly oxidized before it burns.</p>
      solution: "<div class=\"worked__math\">1 g당 에너지 = 1367 ÷ 46.08 = <strong>29.7 <span class=\"unit\">kJ g-1</span></strong></div><p>octane(47.9 <span class=\"unit\">kJ g-1</span>)보다 적어요. ethanol에는 이미 산소가 들어 있어서 타기 전에 이미 일부가 산화된 상태이기 때문이에요.</p>",
    },

    // ── r1-3-q028 · mcq · foundation · SL · Reactivity 1.3.4 · 1 mark
    "r1-3-q028": {
      // EN: <p>Which is the balanced equation for photosynthesis?</p>
      stem: "<p>광합성의 균형 맞춘 반응식은 어느 것일까요?</p>",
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
        "식물은 이산화 탄소와 물을 흡수하고 산소를 내보내요.",
        // EN: Check that the oxygen atoms balance.
        "산소 원자의 균형이 맞는지 확인하세요.",
      ],
      // EN: <div class="worked__math"><span class="chem">6CO2 + 6H2O -> C6H12O6 + 6O2</span></div><p>Light energy is absorbed: photosynthesis is endothermic.</p>
      solution: "<div class=\"worked__math\"><span class=\"chem\">6CO2 + 6H2O -> C6H12O6 + 6O2</span></div><p>빛에너지를 흡수해요. 광합성은 흡열 반응이에요.</p>",
      misconception: {
        // EN (option B): Plants fix carbon dioxide, not carbon monoxide. The reactants of photosynthesis are <span class="chem">CO2</span> and <span class="chem">H2O</span>.
        "1": "식물이 고정하는 것은 일산화 탄소가 아니라 이산화 탄소예요. 광합성의 반응물은 <span class=\"chem\">CO2</span>와 <span class=\"chem\">H2O</span>예요.",
        // EN (option C): This is the reverse: respiration (or the combustion of glucose). Photosynthesis uses carbon dioxide and water.
        "2": "이것은 반대 반응인 호흡(또는 포도당의 연소)이에요. 광합성은 이산화 탄소와 물을 써요.",
        // EN (option D): Count the O atoms: 12 + 6 = 18 on the left, but 6 + 6 = 12 on the right. Six <span class="chem">O2</span> are released.
        "3": "O 원자를 세어 보세요. 왼쪽은 12 + 6 = 18개인데 오른쪽은 6 + 6 = 12개예요. 방출되는 <span class=\"chem\">O2</span>는 6개예요.",
      },
    },

    // ── r1-3-q029 · mcq · foundation · SL · Reactivity 1.3.4 · 1 mark
    "r1-3-q029": {
      // EN: <p>What is meant by a <strong>renewable</strong> energy source?</p>
      stem: "<p><strong>재생 가능한</strong> 에너지원이란 무슨 뜻일까요?</p>",
      options: [
        // EN: A source that is replaced naturally at least as fast as it is used.
        "쓰는 속도와 적어도 같은 속도로 자연적으로 다시 채워지는 에너지원.",
        // EN: A source that produces no carbon dioxide.
        "이산화 탄소를 만들지 않는 에너지원.",
        // EN: Any fuel that was originally made by living things.
        "원래 생물이 만든 모든 연료.",
        // EN: A fuel whose combustion products can be collected and burned again.
        "연소 생성물을 모아서 다시 태울 수 있는 연료.",
      ],
      hints: [
        // EN: Think about the timescale: can it be replaced within a human lifetime?
        "시간 규모를 생각해 보세요. 사람의 평생 안에 다시 채워질 수 있을까요?",
        // EN: Coal formed from plants. Is it renewable?
        "석탄은 식물로 만들어졌어요. 재생 가능할까요?",
      ],
      // EN: <p>A renewable source is replenished at the rate it is used (or faster). Biofuels qualify because a new crop fixes carbon in months or years; fossil fuels took millions of years.</p>
      solution: "<p>재생 가능한 에너지원은 쓰는 속도로(또는 더 빠르게) 다시 채워져요. 새 작물이 몇 달이나 몇 년 안에 탄소를 고정하니까 바이오 연료는 해당돼요. 화석 연료는 수백만 년이 걸렸어요.</p>",
      misconception: {
        // EN (option B): Renewable is about supply, not emissions. Burning a biofuel releases CO<sub>2</sub>, yet it is renewable.
        "1": "재생 가능은 공급에 관한 말이지 배출에 관한 말이 아니에요. 바이오 연료를 태우면 CO<sub>2</sub>가 방출되지만 재생 가능해요.",
        // EN (option C): Coal and crude oil came from living things, but they are non-renewable: they took millions of years to form.
        "2": "석탄과 원유는 생물에서 왔지만 만들어지는 데 수백만 년이 걸리므로 재생 불가능해요.",
        // EN (option D): Combustion products (<span class="chem">CO2</span>, <span class="chem">H2O</span>) cannot be burned again; they are fully oxidized.
        "3": "연소 생성물(<span class=\"chem\">CO2</span>, <span class=\"chem\">H2O</span>)은 이미 완전히 산화되어서 다시 태울 수 없어요.",
      },
    },

    // ── r1-3-q030 · multi · foundation · SL · Reactivity 1.3.4 · 1 mark
    "r1-3-q030": {
      // EN: <p>Which of these are biofuels? Select <strong>all</strong> that apply.</p>
      stem: "<p>다음 중 바이오 연료는 어느 것일까요? 해당하는 것을 <strong>모두</strong> 고르세요.</p>",
      options: [
        // EN: ethanol made by fermenting sugar from maize
        "옥수수의 당을 발효시켜 만든 ethanol",
        // EN: biodiesel made from used cooking oil
        "쓰고 난 식용유로 만든 바이오디젤",
        // EN: methane (biogas) from rotting animal manure
        "썩는 동물 분뇨에서 나온 methane(바이오가스)",
        // EN: methane (natural gas) from an underground gas field
        "땅속 가스전에서 나온 methane(천연가스)",
        // EN: coal
        "석탄",
      ],
      hints: [
        // EN: A biofuel comes from carbon fixed by photosynthesis over a short time.
        "바이오 연료는 짧은 기간에 광합성으로 고정된 탄소에서 나와요.",
        // EN: Methane appears twice. Where did each sample come from?
        "methane이 두 번 나와요. 각각 어디서 왔을까요?",
      ],
      // EN: <p>Bioethanol, biodiesel and biogas come from recent biological material. Natural gas and coal are fossil fuels, even though natural gas is the same compound as biogas.</p>
      solution: "<p>바이오 에탄올, 바이오디젤, 바이오가스는 최근의 생물 재료에서 나와요. 천연가스는 바이오가스와 같은 화합물이어도 화석 연료이고, 석탄도 화석 연료예요.</p>",
      misconception: {
        // EN (option D): The same compound can be a biofuel or a fossil fuel. Natural gas was formed over millions of years, so it is a fossil fuel.
        "3": "같은 화합물이 바이오 연료일 수도, 화석 연료일 수도 있어요. 천연가스는 수백만 년에 걸쳐 만들어졌으므로 화석 연료예요.",
        // EN (option E): Coal formed from ancient plants over millions of years: a fossil fuel, not a biofuel.
        "4": "석탄은 고대 식물이 수백만 년에 걸쳐 만들어졌어요. 바이오 연료가 아니라 화석 연료예요.",
      },
    },

    // ── r1-3-q031 · short · exam · SL · Reactivity 1.3.4 · 3 marks
    "r1-3-q031": {
      // EN: <p>An advertisement says: “Our bioethanol is carbon neutral.”</p><p>Evaluate this claim.</p>
      stem: "<p>한 광고가 말해요. “우리의 바이오 에탄올은 탄소 중립입니다.”</p><p>이 주장을 평가하시오 (evaluate).</p>",
      hints: [
        // EN: Where did the carbon in the ethanol come from?
        "ethanol 속 탄소는 어디서 왔을까요?",
        // EN: What else has to happen, and use energy, before the ethanol reaches a fuel tank?
        "ethanol이 연료 탱크에 닿기 전에 또 어떤 일이 일어나야 하고, 그 일에 에너지가 쓰일까요?",
      ],
      // EN: <p>Give both sides and conclude. The theoretical cycle balances; the real process uses fossil energy.</p>
      solution: "<p>양쪽을 모두 쓰고 결론을 내세요. 이론상의 순환은 균형이 맞지만, 실제 과정에는 화석 에너지가 쓰여요.</p>",
      // EN: <p>For: the carbon in bioethanol was taken from the atmosphere by photosynthesis recently, so the CO<sub>2</sub> released by fermentation and combustion (2 + 4 = 6 mol per mol of glucose) equals the CO<sub>2</sub> absorbed (6 mol). Against: growing, harvesting, fertilizing, transporting and distilling use energy, mostly from fossil fuels, so there is a net release of CO<sub>2</sub>; clearing land for crops can also release stored carbon. So the claim is not strictly true: bioethanol has lower net emissions than petrol but is not fully carbon neutral.</p>
      answer: "<p>찬성: 바이오 에탄올의 탄소는 최근 광합성으로 대기에서 가져온 것이므로, 발효와 연소로 방출되는 CO<sub>2</sub>(포도당 1 mol당 2 + 4 = 6 mol)는 흡수된 CO<sub>2</sub>(6 mol)와 같다. 반대: 재배, 수확, 비료 주기, 운송, 증류에 에너지가 쓰이고 대부분 화석 연료에서 나오므로 CO<sub>2</sub>가 순수하게 방출된다. 또 작물을 키우려고 땅을 개간하면 저장된 탄소가 방출될 수 있다. 따라서 이 주장은 엄밀히는 사실이 아니다. 바이오 에탄올은 휘발유보다 순 배출량이 적지만 완전한 탄소 중립은 아니다.</p>",
      markscheme: [
        // EN: CO₂ released on burning (and fermentation) was absorbed by photosynthesis recently / equal amounts in theory.
        "연소(와 발효)에서 방출된 CO₂는 최근 광합성으로 흡수된 것이다 / 이론상 양이 같다.",
        // EN: Energy for farming / fertilizer / transport / distillation usually comes from fossil fuels, releasing extra CO₂ (or land clearing releases CO₂).
        "농사 / 비료 / 운송 / 증류에 쓰이는 에너지는 대개 화석 연료에서 나와 CO₂를 추가로 방출한다(또는 토지 개간이 CO₂를 방출한다).",
        // EN: Judgement: lower net CO₂ than fossil fuels but not completely carbon neutral.
        "판단: 화석 연료보다 순 CO₂가 적지만 완전히 탄소 중립은 아니다.",
      ],
    },

    // ── r1-3-q032 · numeric · exam · SL · Reactivity 1.3.4 · 1 mark
    "r1-3-q032": {
      // EN: <p>1 mol of glucose made by photosynthesis is fermented: <span class="chem">C6H12O6 -> 2C2H5OH + 2CO2</span>. All the ethanol is then burned completely.</p><p>What is the <strong>total</strong> amount of CO<sub>2</sub>, in mol, released by the fermentation and the combustion together?</p>
      stem: "<p>광합성으로 만들어진 포도당 1 mol을 발효시켜요: <span class=\"chem\">C6H12O6 -> 2C2H5OH + 2CO2</span>. 그런 다음 ethanol을 모두 완전 연소시켜요.</p><p>발효와 연소에서 방출되는 CO<sub>2</sub>의 <strong>총</strong>량은 몇 mol일까요?</p>",
      hints: [
        // EN: Fermentation releases 2 mol of CO<sub>2</sub>. How many moles of ethanol are there to burn?
        "발효에서는 CO<sub>2</sub>가 2 mol 방출돼요. 태울 ethanol은 몇 mol일까요?",
        // EN: Each <span class="chem">C2H5OH</span> has 2 C atoms, so it gives 2 <span class="chem">CO2</span> when it burns.
        "<span class=\"chem\">C2H5OH</span> 하나에는 C 원자가 2개 있으니 타면 2 <span class=\"chem\">CO2</span>가 나와요.",
      ],
      // EN: <div class="worked__math">fermentation: 2 mol CO<sub>2</sub></div><div class="worked__math">combustion: 2 mol C<sub>2</sub>H<sub>5</sub>OH × 2 = 4 mol CO<sub>2</sub></div><div class="worked__math">total = <strong>6 mol</strong></div><p>This matches the 6 mol of CO<sub>2</sub> absorbed by photosynthesis to make 1 mol of glucose: the basis of the “carbon neutral” idea.</p>
      solution: "<div class=\"worked__math\">발효: CO<sub>2</sub> 2 mol</div><div class=\"worked__math\">연소: C<sub>2</sub>H<sub>5</sub>OH 2 mol × 2 = CO<sub>2</sub> 4 mol</div><div class=\"worked__math\">총 = <strong>6 mol</strong></div><p>이것은 포도당 1 mol을 만들 때 광합성이 흡수하는 CO<sub>2</sub> 6 mol과 같아요. “탄소 중립”이라는 생각의 바탕이에요.</p>",
    },

    // ── r1-3-q033 · mcq · exam · SL · Reactivity 1.3.4 · 1 mark
    "r1-3-q033": {
      // EN: <p>Both coal and wood come from plants. Why is wood classed as a renewable fuel but coal is not?</p>
      stem: "<p>석탄과 목재는 둘 다 식물에서 왔어요. 그런데 왜 목재는 재생 가능한 연료로 분류되고 석탄은 그렇지 않을까요?</p>",
      options: [
        // EN: Wood releases no carbon dioxide when it burns.
        "목재는 탈 때 이산화 탄소를 내놓지 않는다.",
        // EN: The carbon in wood was fixed by photosynthesis over a short time, and new trees can be grown within a human lifetime.
        "목재의 탄소는 짧은 기간에 광합성으로 고정되었고, 새 나무는 사람의 평생 안에 키울 수 있다.",
        // EN: Wood has a higher energy per gram than coal.
        "목재는 석탄보다 1 g당 에너지가 더 크다.",
        // EN: Coal contains sulfur but wood does not.
        "석탄에는 황이 있지만 목재에는 없다.",
      ],
      hints: [
        // EN: Renewable is about the timescale of replacement.
        "재생 가능은 다시 채워지는 시간 규모에 관한 거예요.",
        // EN: How long does it take to grow a tree? To make coal?
        "나무를 키우는 데 얼마나 걸릴까요? 석탄이 만들어지는 데는요?",
      ],
      // EN: <p>The difference is time. Trees fix carbon from the air in years or decades and can be replanted; coal took millions of years to form and cannot be replaced on a human timescale.</p>
      solution: "<p>차이는 시간이에요. 나무는 몇 년 또는 몇십 년 만에 공기에서 탄소를 고정하고 다시 심을 수 있어요. 석탄은 만들어지는 데 수백만 년이 걸려서 사람의 시간 규모로는 대체할 수 없어요.</p>",
      misconception: {
        // EN (option A): Wood releases CO<sub>2</sub> when it burns. “Renewable” is about how fast the source is replaced.
        "0": "목재도 탈 때 CO<sub>2</sub>를 방출해요. “재생 가능”은 에너지원이 얼마나 빨리 대체되느냐에 관한 말이에요.",
        // EN (option C): Energy per gram has nothing to do with being renewable (and wood is in fact lower than coal).
        "2": "1 g당 에너지는 재생 가능한지와 관계가 없어요(게다가 목재는 실제로 석탄보다 낮아요).",
        // EN (option D): Sulfur content affects pollution, not whether a fuel is renewable.
        "3": "황 함량은 오염에 영향을 주지만 연료가 재생 가능한지와는 관계가 없어요.",
      },
    },

    // ── r1-3-q034 · multi · challenge · SL · Reactivity 1.3.4 · 1 mark
    "r1-3-q034": {
      // EN: <p>Which statements are valid <strong>disadvantages</strong> of replacing petrol with bioethanol? Select <strong>all</strong> that apply.</p>
      stem: "<p>휘발유를 바이오 에탄올로 바꿀 때의 타당한 <strong>단점</strong>은 어느 것일까요? 해당하는 것을 <strong>모두</strong> 고르세요.</p>",
      options: [
        // EN: Land used to grow fuel crops cannot be used to grow food.
        "연료 작물을 키우는 땅에서는 식량을 키울 수 없다.",
        // EN: Fertilizers, farm machinery and distillation use energy, often from fossil fuels.
        "비료, 농기계, 증류에 에너지가 쓰이고 그것은 흔히 화석 연료에서 나온다.",
        // EN: Ethanol releases less energy per gram than octane, so more fuel must be burned for the same distance.
        "ethanol은 octane보다 1 g당 에너지가 적어서 같은 거리를 가려면 연료를 더 많이 태워야 한다.",
        // EN: Burning ethanol releases about twice as much CO<sub>2</sub> per MJ as burning octane.
        "ethanol을 태우면 octane을 태울 때보다 MJ당 CO<sub>2</sub>가 약 두 배 방출된다.",
        // EN: Ethanol cannot be blended with petrol.
        "ethanol은 휘발유와 섞을 수 없다.",
      ],
      hints: [
        // EN: Think about land, energy used in production, and energy per gram.
        "땅, 생산에 쓰이는 에너지, 1 g당 에너지를 생각해 보세요.",
        // EN: Ethanol: 2 mol CO<sub>2</sub> for 1367 kJ. Octane: 8 mol CO<sub>2</sub> for 5470 kJ. Compare.
        "ethanol: 1367 kJ당 CO<sub>2</sub> 2 mol. octane: 5470 kJ당 CO<sub>2</sub> 8 mol. 비교해 보세요.",
      ],
      // EN: <div class="worked__math">CO<sub>2</sub> per MJ: ethanol 2 × 44.01 × 1000 ÷ 1367 = 64.4 g; octane 8 × 44.01 × 1000 ÷ 5470 = 64.4 g</div><p>Food against fuel, fossil energy in production, and lower energy per gram (29.7 against 47.9 kJ g<sup>−1</sup>) are real disadvantages.</p>
      solution: "<div class=\"worked__math\">MJ당 CO<sub>2</sub>: ethanol 2 × 44.01 × 1000 ÷ 1367 = 64.4 g, octane 8 × 44.01 × 1000 ÷ 5470 = 64.4 g</div><p>식량 대 연료, 생산에 쓰이는 화석 에너지, 더 낮은 1 g당 에너지(47.9에 비해 29.7 kJ g<sup>−1</sup>)는 실제 단점이에요.</p>",
      misconception: {
        // EN (option D): Using the given data, the two are almost identical: about 64.4 g of CO<sub>2</sub> per MJ for each. The real difference is that ethanol’s carbon was recently in the air.
        "3": "주어진 자료를 쓰면 둘은 거의 같아요. 각각 MJ당 CO<sub>2</sub> 약 64.4 g이에요. 진짜 차이는 ethanol의 탄소가 얼마 전까지 공기 중에 있었다는 점이에요.",
        // EN (option E): Ethanol is commonly blended with petrol (for example 10% ethanol) and used in existing engines.
        "4": "ethanol은 휘발유에 흔히 섞어서(예: 10% ethanol) 기존 엔진에 써요.",
      },
    },

    // ── r1-3-q035 · mcq · foundation · SL · Reactivity 1.3.5 · 1 mark
    "r1-3-q035": {
      // EN: <p>A hydrogen fuel cell has an <strong>acidic</strong> electrolyte. Which half-equation shows the reaction at the anode?</p>
      stem: "<p>수소 연료 전지의 전해질이 <strong>산성</strong>이에요. 산화 전극(anode)에서의 반응을 나타내는 반쪽 반응식은 어느 것일까요?</p>",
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
        "산화는 산화 전극에서 일어나요. 산화되는 것은 연료일까요, 산소일까요?",
        // EN: In acid, use H<sup>+</sup> ions to balance.
        "산성에서는 H<sup>+</sup> 이온으로 균형을 맞추세요.",
      ],
      // EN: <p>At the anode, hydrogen is oxidized: it loses electrons and forms H<sup>+</sup> ions in the acidic electrolyte.</p><div class="worked__math"><span class="chem">H2 -> 2H+ + 2e-</span></div>
      solution: "<p>산화 전극에서는 수소가 산화돼요. 전자를 잃고 산성 전해질 속에서 H<sup>+</sup> 이온이 돼요.</p><div class=\"worked__math\"><span class=\"chem\">H2 -> 2H+ + 2e-</span></div>",
      misconception: {
        // EN (option A): Electrons on the left mean a reduction. Oxidation happens at the anode, so the fuel must lose electrons.
        "0": "전자가 왼쪽에 있으면 환원이에요. 산화는 산화 전극에서 일어나니까 연료가 전자를 잃어야 해요.",
        // EN (option C): This is the reduction of oxygen. It happens at the cathode.
        "2": "이것은 산소의 환원이에요. 환원 전극에서 일어나요.",
        // EN (option D): This is the anode reaction in an <em>alkaline</em> cell. An acidic electrolyte contains H<sup>+</sup> ions, not OH<sup>−</sup>.
        "3": "이것은 <em>염기성</em> 전지의 산화 전극 반응이에요. 산성 전해질에는 OH<sup>−</sup>가 아니라 H<sup>+</sup> 이온이 있어요.",
      },
    },

    // ── r1-3-q036 · mcq · foundation · SL · Reactivity 1.3.5 · 1 mark
    "r1-3-q036": {
      // EN: <p>What does a fuel cell do?</p>
      stem: "<p>연료 전지는 어떤 일을 할까요?</p>",
      options: [
        // EN: It burns a fuel to heat water, and the steam drives a turbine.
        "연료를 태워 물을 데우고, 그 증기가 터빈을 돌린다.",
        // EN: It stores electrical energy and releases it later, like a rechargeable battery.
        "충전식 건전지처럼 전기 에너지를 저장했다가 나중에 방출한다.",
        // EN: It uses electrical energy to split water into hydrogen and oxygen.
        "전기 에너지로 물을 수소와 산소로 분해한다.",
        // EN: It converts chemical energy from a fuel directly into electrical energy.
        "연료의 화학 에너지를 전기 에너지로 직접 바꾼다.",
      ],
      hints: [
        // EN: The key word in the definition is “directly”.
        "정의에서 핵심어는 “직접”이에요.",
        // EN: Which energy goes in and which comes out?
        "어떤 에너지가 들어가고 어떤 에너지가 나올까요?",
      ],
      // EN: <p>A fuel cell converts the chemical energy of a continuously supplied fuel directly into electrical energy, without combustion and without the heat–steam–turbine steps.</p>
      solution: "<p>연료 전지는 계속 공급되는 연료의 화학 에너지를 연소 없이, 열-증기-터빈 단계 없이 전기 에너지로 직접 바꿔요.</p>",
      misconception: {
        // EN (option A): That is a thermal power station. A fuel cell does not burn the fuel; it oxidizes it at an electrode.
        "0": "그것은 화력 발전소예요. 연료 전지는 연료를 태우지 않고 전극에서 산화시켜요.",
        // EN (option B): A fuel cell is not recharged: it keeps working as long as fuel and oxygen are supplied.
        "1": "연료 전지는 충전하지 않아요. 연료와 산소가 공급되는 동안 계속 작동해요.",
        // EN (option C): That is electrolysis, the reverse process. A fuel cell produces electrical energy.
        "2": "그것은 반대 과정인 전기 분해예요. 연료 전지는 전기 에너지를 만들어 내요.",
      },
    },

    // ── r1-3-q037 · short · exam · SL · Reactivity 1.3.5 · 2 marks
    "r1-3-q037": {
      // EN: <p>In an <strong>alkaline</strong> hydrogen fuel cell, the anode reaction is <span class="chem">H2 + 2OH- -> 2H2O + 2e-</span>.</p><p>Deduce the half-equation at the cathode, and the overall equation for the cell.</p>
      stem: "<p><strong>염기성</strong> 수소 연료 전지에서 산화 전극 반응은 <span class=\"chem\">H2 + 2OH- -> 2H2O + 2e-</span>예요.</p><p>환원 전극의 반쪽 반응식과 전지의 전체 반응식을 추론하시오 (deduce).</p>",
      hints: [
        // EN: At the cathode oxygen is reduced. In alkali, balance with <span class="chem">H2O</span> and <span class="chem">OH-</span>, not <span class="chem">H+</span>.
        "환원 전극에서는 산소가 환원돼요. 염기성에서는 <span class=\"chem\">H+</span>가 아니라 <span class=\"chem\">H2O</span>와 <span class=\"chem\">OH-</span>로 균형을 맞추세요.",
        // EN: Double the anode equation so both involve 4e<sup>−</sup>, add, and cancel what appears on both sides.
        "산화 전극 식을 두 배 해서 양쪽 모두 4e<sup>−</sup>가 되게 하고, 더한 다음 양쪽에 나타나는 것을 소거하세요.",
      ],
      // EN: <div class="worked__math"><span class="chem">O2 + 2H2O + 4e- -> 4OH-</span></div><div class="worked__math"><span class="chem">2H2 + 4OH- -> 4H2O + 4e-</span></div><p>Adding: 2H<sub>2</sub> + O<sub>2</sub> + 2H<sub>2</sub>O + 4OH<sup>−</sup> → 4H<sub>2</sub>O + 4OH<sup>−</sup>. Cancel 4OH<sup>−</sup> and 2H<sub>2</sub>O:</p><div class="worked__math"><span class="chem">2H2 + O2 -> 2H2O</span></div>
      solution: "<div class=\"worked__math\"><span class=\"chem\">O2 + 2H2O + 4e- -> 4OH-</span></div><div class=\"worked__math\"><span class=\"chem\">2H2 + 4OH- -> 4H2O + 4e-</span></div><p>더하면: 2H<sub>2</sub> + O<sub>2</sub> + 2H<sub>2</sub>O + 4OH<sup>−</sup> → 4H<sub>2</sub>O + 4OH<sup>−</sup>. 4OH<sup>−</sup>와 2H<sub>2</sub>O를 소거하면:</p><div class=\"worked__math\"><span class=\"chem\">2H2 + O2 -> 2H2O</span></div>",
      // EN: <p>Cathode: <span class="chem">O2 + 2H2O + 4e- -> 4OH-</span>. Overall: <span class="chem">2H2 + O2 -> 2H2O</span>.</p>
      answer: "<p>환원 전극: <span class=\"chem\">O2 + 2H2O + 4e- -> 4OH-</span>. 전체: <span class=\"chem\">2H2 + O2 -> 2H2O</span>.</p>",
      markscheme: [
        // EN: Cathode: O₂ + 2H₂O + 4e⁻ → 4OH⁻ (accept multiples or fractions).
        "환원 전극: O₂ + 2H₂O + 4e⁻ → 4OH⁻ (정수배나 분수배 인정).",
        // EN: Overall: 2H₂ + O₂ → 2H₂O (accept H₂ + ½O₂ → H₂O).
        "전체: 2H₂ + O₂ → 2H₂O (H₂ + ½O₂ → H₂O 인정).",
      ],
    },

    // ── r1-3-q038 · numeric · exam · SL · Reactivity 1.3.5 · 1 mark
    "r1-3-q038": {
      // EN: <p>In a methanol fuel cell the anode reaction is <span class="chem">CH3OH + H2O -> CO2 + 6H+ + 6e-</span>.</p><p>Calculate the amount of electrons, in mol, that flow through the external circuit when 0.250 mol of methanol is oxidized.</p>
      stem: "<p>methanol 연료 전지에서 산화 전극 반응은 <span class=\"chem\">CH3OH + H2O -> CO2 + 6H+ + 6e-</span>예요.</p><p>methanol 0.250 mol이 산화될 때 외부 회로로 흐르는 전자의 양을 mol 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: Read the ratio of electrons to methanol from the half-equation.
        "반쪽 반응식에서 전자와 methanol의 비를 읽으세요.",
        // EN: Multiply 0.250 mol by 6.
        "0.250 mol에 6을 곱하세요.",
      ],
      // EN: <div class="worked__math"><i>n</i>(e<sup>−</sup>) = 6 × 0.250 = <strong>1.50 mol</strong></div>
      solution: "<div class=\"worked__math\"><i>n</i>(e<sup>−</sup>) = 6 × 0.250 = <strong>1.50 mol</strong></div>",
    },

    // ── r1-3-q039 · order · exam · SL · Reactivity 1.3.5 · 2 marks
    "r1-3-q039": {
      // EN: <p>Put these steps in order to deduce the anode half-equation for a methanol fuel cell with an acidic electrolyte.</p>
      stem: "<p>산성 전해질을 쓰는 methanol 연료 전지의 산화 전극 반쪽 반응식을 추론하는 (deduce) 단계를 순서대로 놓으세요.</p>",
      options: [
        // EN: Write methanol going to carbon dioxide: <span class="chem">CH3OH -> CO2</span>.
        "methanol이 이산화 탄소가 되는 식을 쓴다: <span class=\"chem\">CH3OH -> CO2</span>.",
        // EN: Balance oxygen by adding one <span class="chem">H2O</span> to the left.
        "왼쪽에 <span class=\"chem\">H2O</span> 하나를 더해서 산소의 균형을 맞춘다.",
        // EN: Balance hydrogen by adding six <span class="chem">H+</span> to the right.
        "오른쪽에 <span class=\"chem\">H+</span> 여섯 개를 더해서 수소의 균형을 맞춘다.",
        // EN: Balance charge by adding six electrons to the right.
        "오른쪽에 전자 여섯 개를 더해서 전하의 균형을 맞춘다.",
        // EN: Check that atoms and charges balance, and that electrons are products (oxidation).
        "원자와 전하의 균형이 맞는지, 전자가 생성물 쪽에 있는지(산화) 확인한다.",
      ],
      hints: [
        // EN: Balance atoms other than O and H first, then O with water, then H with H<sup>+</sup>.
        "O와 H가 아닌 원자의 균형을 먼저 맞추고, 그다음 O는 물로, H는 H<sup>+</sup>로 맞추세요.",
        // EN: Electrons are added last, to balance the charge.
        "전자는 전하의 균형을 맞추려고 마지막에 더해요.",
      ],
      // EN: <div class="worked__math"><span class="chem">CH3OH + H2O -> CO2 + 6H+ + 6e-</span></div><p>The order is always: other atoms, oxygen (with H<sub>2</sub>O), hydrogen (with H<sup>+</sup> in acid), charge (with e<sup>−</sup>), check.</p>
      solution: "<div class=\"worked__math\"><span class=\"chem\">CH3OH + H2O -> CO2 + 6H+ + 6e-</span></div><p>순서는 언제나 같아요. 다른 원자, 산소(H<sub>2</sub>O로), 수소(산성에서는 H<sup>+</sup>로), 전하(e<sup>−</sup>로), 확인이에요.</p>",
    },

    // ── r1-3-q040 · numeric · challenge · SL · Reactivity 1.3.5 · 3 marks
    "r1-3-q040": {
      // EN: <p>A methanol fuel cell with an acidic electrolyte uses 2.50 g of methanol, <span class="chem">CH3OH</span>.</p><p>Calculate the mass, in g, of oxygen consumed at the cathode. (<i>A</i><sub>r</sub>: C 12.01, H 1.01, O 16.00)</p>
      stem: "<p>산성 전해질을 쓰는 methanol 연료 전지가 methanol <span class=\"chem\">CH3OH</span> 2.50 g을 써요.</p><p>환원 전극에서 소비되는 산소의 질량을 g 단위로 계산하시오 (calculate). (<i>A</i><sub>r</sub>: C 12.01, H 1.01, O 16.00)</p>",
      hints: [
        // EN: Use the electrons: 1 mol of methanol releases 6 mol of e<sup>−</sup>; 1 mol of <span class="chem">O2</span> takes 4 mol of e<sup>−</sup>.
        "전자를 이용하세요. methanol 1 mol은 e<sup>−</sup> 6 mol을 내놓고, <span class=\"chem\">O2</span> 1 mol은 e<sup>−</sup> 4 mol을 받아요.",
        // EN: So 1 mol of methanol needs 6 ÷ 4 = 1.5 mol of <span class="chem">O2</span>. <i>n</i>(CH<sub>3</sub>OH) = 2.50 ÷ 32.05.
        "따라서 methanol 1 mol에는 <span class=\"chem\">O2</span> 6 ÷ 4 = 1.5 mol이 필요해요. <i>n</i>(CH<sub>3</sub>OH) = 2.50 ÷ 32.05.",
      ],
      // EN: <div class="worked__math"><i>n</i>(CH<sub>3</sub>OH) = 2.50 g ÷ 32.05 <span class="unit">g mol-1</span> = 0.078003 mol</div><div class="worked__math"><i>n</i>(e<sup>−</sup>) = 6 × 0.078003 = 0.46802 mol</div><div class="worked__math"><i>n</i>(O<sub>2</sub>) = 0.46802 ÷ 4 = 0.11700 mol</div><div class="worked__math"><i>m</i>(O<sub>2</sub>) = 0.11700 × 32.00 = <strong>3.74 g</strong></div><p>Check with the overall equation <span class="chem">2CH3OH + 3O2 -> 2CO2 + 4H2O</span>: 3 ÷ 2 = 1.5 mol of O<sub>2</sub> per mol of methanol. Named slips: 2.50 g uses a 1 : 1 ratio; 1.66 g inverts the ratio (2 : 3 instead of 3 : 2).</p>
      solution: "<div class=\"worked__math\"><i>n</i>(CH<sub>3</sub>OH) = 2.50 g ÷ 32.05 <span class=\"unit\">g mol-1</span> = 0.078003 mol</div><div class=\"worked__math\"><i>n</i>(e<sup>−</sup>) = 6 × 0.078003 = 0.46802 mol</div><div class=\"worked__math\"><i>n</i>(O<sub>2</sub>) = 0.46802 ÷ 4 = 0.11700 mol</div><div class=\"worked__math\"><i>m</i>(O<sub>2</sub>) = 0.11700 × 32.00 = <strong>3.74 g</strong></div><p>전체 반응식 <span class=\"chem\">2CH3OH + 3O2 -> 2CO2 + 4H2O</span>로 확인해요. methanol 1 mol당 O<sub>2</sub>는 3 ÷ 2 = 1.5 mol이에요. 흔한 실수: 2.50 g은 1 : 1 비를 쓴 것이고, 1.66 g은 비를 거꾸로 쓴 것(3 : 2 대신 2 : 3)이에요.</p>",
    },

    // ── r1-3-q041 · mcq · challenge · SL · Reactivity 1.3.5 · 1 mark
    "r1-3-q041": {
      // EN: <p>Which statement about a hydrogen fuel cell with an <strong>alkaline</strong> electrolyte is correct?</p>
      stem: "<p><strong>염기성</strong> 전해질을 쓰는 수소 연료 전지에 대한 설명으로 옳은 것은 어느 것일까요?</p>",
      options: [
        // EN: Water forms at the anode, and OH<sup>−</sup> ions move through the electrolyte towards the cathode.
        "물은 산화 전극에서 생기고, OH<sup>−</sup> 이온은 전해질 속에서 환원 전극 쪽으로 이동한다.",
        // EN: Water forms at the cathode, and H<sup>+</sup> ions move through the electrolyte towards the cathode.
        "물은 환원 전극에서 생기고, H<sup>+</sup> 이온은 전해질 속에서 환원 전극 쪽으로 이동한다.",
        // EN: Water forms at the cathode, and electrons move through the electrolyte towards the cathode.
        "물은 환원 전극에서 생기고, 전자는 전해질 속에서 환원 전극 쪽으로 이동한다.",
        // EN: Water forms at the anode, and OH<sup>−</sup> ions move through the electrolyte towards the anode.
        "물은 산화 전극에서 생기고, OH<sup>−</sup> 이온은 전해질 속에서 산화 전극 쪽으로 이동한다.",
      ],
      hints: [
        // EN: Write both half-equations for the alkaline cell. Where does H<sub>2</sub>O appear as a product?
        "염기성 전지의 두 반쪽 반응식을 쓰세요. H<sub>2</sub>O가 생성물로 나타나는 곳은 어디일까요?",
        // EN: Where are OH<sup>−</sup> ions made, and where are they used up?
        "OH<sup>−</sup> 이온은 어디서 만들어지고 어디서 소비될까요?",
      ],
      // EN: <div class="worked__math">anode: <span class="chem">H2 + 2OH- -> 2H2O + 2e-</span></div><div class="worked__math">cathode: <span class="chem">O2 + 2H2O + 4e- -> 4OH-</span></div><p>Water is a product at the anode. OH<sup>−</sup> ions form at the cathode and are consumed at the anode, so they move towards the anode.</p>
      solution: "<div class=\"worked__math\">산화 전극: <span class=\"chem\">H2 + 2OH- -> 2H2O + 2e-</span></div><div class=\"worked__math\">환원 전극: <span class=\"chem\">O2 + 2H2O + 4e- -> 4OH-</span></div><p>물은 산화 전극에서 생성물이에요. OH<sup>−</sup> 이온은 환원 전극에서 만들어지고 산화 전극에서 소비되므로 산화 전극 쪽으로 이동해요.</p>",
      misconception: {
        // EN (option A): OH<sup>−</sup> ions are made at the cathode (<span class="chem">O2 + 2H2O + 4e- -> 4OH-</span>) and used up at the anode, so they move towards the anode.
        "0": "OH<sup>−</sup> 이온은 환원 전극에서 만들어지고(<span class=\"chem\">O2 + 2H2O + 4e- -> 4OH-</span>) 산화 전극에서 소비되므로 산화 전극 쪽으로 이동해요.",
        // EN (option B): That describes the acidic cell. An alkaline electrolyte carries charge with OH<sup>−</sup> ions.
        "1": "그것은 산성 전지에 대한 설명이에요. 염기성 전해질에서는 OH<sup>−</sup> 이온이 전하를 날라요.",
        // EN (option C): Electrons travel through the external wire, not through the electrolyte. Ions carry the charge in the electrolyte.
        "2": "전자는 전해질이 아니라 외부 도선을 통해 이동해요. 전해질에서는 이온이 전하를 날라요.",
      },
    },

    // ── r1-3-q042 · short · exam · SL · Reactivity 1.3.5 · 3 marks
    "r1-3-q042": {
      // EN: <p>Compare using hydrogen in a fuel cell to power a bus with burning hydrogen in an engine. Give one advantage of the fuel cell, and discuss whether a hydrogen fuel cell bus produces no CO<sub>2</sub> at all.</p>
      stem: "<p>수소를 연료 전지에 써서 버스를 움직이는 것과 엔진에서 수소를 태우는 것을 비교하시오 (compare). 연료 전지의 장점 한 가지를 쓰고, 수소 연료 전지 버스가 CO<sub>2</sub>를 전혀 만들지 않는지 논의하시오 (discuss).</p>",
      hints: [
        // EN: How many energy changes happen in an engine compared with a fuel cell?
        "엔진과 연료 전지에서 각각 에너지 변환이 몇 번 일어날까요?",
        // EN: Where does the hydrogen come from?
        "수소는 어디서 올까요?",
      ],
      // EN: <p>Efficiency comes from skipping the heat step. The “zero emissions” claim holds only where the bus is used; the overall CO<sub>2</sub> depends on how the hydrogen was made.</p>
      solution: "<p>효율은 열 단계를 건너뛰는 데서 나와요. “배출 없음”이라는 주장은 버스를 쓰는 곳에서만 맞아요. 전체 CO<sub>2</sub>는 수소를 어떻게 만들었는지에 달려 있어요.</p>",
      // EN: <p>The fuel cell converts chemical energy directly to electrical energy, so it is more efficient: fewer energy-transfer steps and less energy wasted as heat (it is also quiet). At the bus itself, the only product is water, so no CO<sub>2</sub> is released there. But most hydrogen is made from fossil fuels such as methane, which releases CO<sub>2</sub>; only hydrogen made by electrolysis with renewable electricity is close to zero-carbon.</p>
      answer: "<p>연료 전지는 화학 에너지를 전기 에너지로 직접 바꾸므로 효율이 더 높다. 에너지 전달 단계가 적고 열로 낭비되는 에너지가 적다(조용하기도 하다). 버스 자체에서는 생성물이 물뿐이므로 CO<sub>2</sub>가 방출되지 않는다. 하지만 수소의 대부분은 methane 같은 화석 연료로 만들고 이때 CO<sub>2</sub>가 방출된다. 재생 가능 전기로 전기 분해해서 만든 수소만이 탄소 배출이 거의 없다.</p>",
      markscheme: [
        // EN: Fuel cell is more efficient / converts chemical energy directly to electrical energy / less waste heat.
        "연료 전지가 더 효율적이다 / 화학 에너지를 전기 에너지로 직접 바꾼다 / 버려지는 열이 적다.",
        // EN: Only product at the bus is water / no CO₂ (or CO, soot) emitted when it is used.
        "버스에서의 생성물은 물뿐이다 / 사용할 때 CO₂(또는 CO, 그을음)가 나오지 않는다.",
        // EN: Hydrogen production (e.g. from methane / using fossil-fuel electricity) releases CO₂, so not zero overall.
        "수소 생산(예: methane으로, 화석 연료 전기로)은 CO₂를 방출하므로 전체로는 0이 아니다.",
      ],
    },

  }
});
