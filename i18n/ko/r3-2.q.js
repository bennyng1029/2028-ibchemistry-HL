/* r3-2 — ko question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ko', 'r3-2', {
  questions: {

    // ── r3-2-q001 · mcq · foundation · SL · Reactivity 3.2.1 · 1 mark
    "r3-2-q001": {
      // EN: <p>What is the oxidation state of chromium in potassium dichromate, <span class="chem">K2Cr2O7</span>?</p>
      stem: "<p>다이크로뮴산 포타슘 <span class=\"chem\">K2Cr2O7</span>에서 크로뮴의 산화수는 얼마인가요?</p>",
      options: [
        // EN: +3
        "+3",
        // EN: +6
        "+6",
        // EN: +7
        "+7",
        // EN: +12
        "+12",
      ],
      hints: [
        // EN: The oxidation states in a neutral compound add up to 0.
        "중성 화합물에서 산화수의 합은 0이에요.",
        // EN: K is +1 and O is −2. Let each Cr be x: 2(+1) + 2x + 7(−2) = 0.
        "K는 +1이고 O는 −2예요. Cr 하나의 산화수를 x라고 해요: 2(+1) + 2x + 7(−2) = 0.",
      ],
      // EN: <div class="worked__math">2(+1) + 2<i>x</i> + 7(−2) = 0</div><div class="worked__math">2<i>x</i> = +12</div><div class="worked__math"><i>x</i> = <b>+6</b></div><p>The name potassium dichromate(VI) shows this.</p>
      solution: "<div class=\"worked__math\">2(+1) + 2<i>x</i> + 7(−2) = 0</div><div class=\"worked__math\">2<i>x</i> = +12</div><div class=\"worked__math\"><i>x</i> = <b>+6</b></div><p>potassium dichromate(VI)라는 이름에도 이 값이 나타나 있어요.</p>",
      misconception: {
        // EN (option A): +3 is chromium in Cr<sup>3+</sup>, the product when dichromate is reduced. Work it out from the formula: K is +1 and O is −2.
        "0": "+3은 Cr<sup>3+</sup>에서의 크로뮴이에요. 다이크로뮴산 이온이 환원될 때 생기는 생성물이에요. 화학식으로 구하세요. K는 +1이고 O는 −2예요.",
        // EN (option C): This leaves out the two potassium atoms. K is +1, so the two K atoms contribute +2 to the total.
        "2": "칼륨 원자 2개를 빠뜨렸어요. K는 +1이므로 K 원자 2개가 합에 +2를 더해요.",
        // EN (option D): +12 is the total for both chromium atoms. Divide by 2 to get the oxidation state of one atom.
        "3": "+12는 크로뮴 원자 2개를 합한 값이에요. 2로 나눠야 원자 하나의 산화수가 돼요.",
      },
    },

    // ── r3-2-q002 · numeric · foundation · SL · Reactivity 3.2.1 · 1 mark
    "r3-2-q002": {
      // EN: <p>Deduce the oxidation state of chlorine in the chlorate ion, <span class="chem">ClO3-</span>. Type the sign first, for example +2 or −2.</p>
      stem: "<p>염소산 이온 <span class=\"chem\">ClO3-</span>에서 염소의 산화수를 추론하시오 (deduce). 부호를 먼저 쓰세요. 예: +2 또는 −2.</p>",
      hints: [
        // EN: The oxidation states in an ion add up to the charge on the ion.
        "이온에서 산화수의 합은 그 이온의 전하와 같아요.",
        // EN: x + 3(−2) = −1.
        "x + 3(−2) = −1.",
      ],
      // EN: <div class="worked__math"><i>x</i> + 3(−2) = −1</div><div class="worked__math"><i>x</i> = −1 + 6 = <b>+5</b></div><p>The systematic name is chlorate(V).</p>
      solution: "<div class=\"worked__math\"><i>x</i> + 3(−2) = −1</div><div class=\"worked__math\"><i>x</i> = −1 + 6 = <b>+5</b></div><p>계통 이름은 chlorate(V)예요.</p>",
    },

    // ── r3-2-q003 · mcq · foundation · SL · Reactivity 3.2.1 · 1 mark
    "r3-2-q003": {
      // EN: <p>Which statement describes an oxidizing agent?</p>
      stem: "<p>산화제를 설명하는 것은 어느 것인가요?</p>",
      options: [
        // EN: It loses electrons and is oxidized.
        "전자를 잃고 산화된다.",
        // EN: It gains electrons and is oxidized.
        "전자를 얻고 산화된다.",
        // EN: It gains electrons and is reduced.
        "전자를 얻고 환원된다.",
        // EN: It always contains oxygen.
        "항상 산소를 포함한다.",
      ],
      hints: [
        // EN: An oxidizing agent oxidizes something else. What does it take from that species?
        "산화제는 다른 화학종을 산화시켜요. 그 화학종에서 무엇을 빼앗을까요?",
      ],
      // EN: <p>An oxidizing agent oxidizes another species by taking electrons from it. So the oxidizing agent <strong>gains electrons and is itself reduced</strong>; its oxidation state decreases.</p>
      solution: "<p>산화제는 다른 화학종에서 전자를 빼앗아 그 화학종을 산화시켜요. 그래서 산화제는 <strong>전자를 얻고 자신은 환원돼요</strong>. 산화수는 감소해요.</p>",
      misconception: {
        // EN (option A): That describes a reducing agent. An oxidizing agent takes electrons from another species.
        "0": "그것은 환원제를 설명한 거예요. 산화제는 다른 화학종에서 전자를 빼앗아요.",
        // EN (option B): Gaining electrons is reduction, not oxidation (OIL RIG: oxidation is loss, reduction is gain).
        "1": "전자를 얻는 것은 산화가 아니라 환원이에요(OIL RIG: 산화는 전자를 잃는 것, 환원은 전자를 얻는 것).",
        // EN (option D): Many oxidizing agents contain oxygen, but not all: chlorine and Fe<sup>3+</sup> are oxidizing agents too. The definition is about electrons.
        "3": "산소를 포함한 산화제가 많지만 모두는 아니에요. 염소와 Fe<sup>3+</sup>도 산화제예요. 정의는 전자에 관한 거예요.",
      },
    },

    // ── r3-2-q004 · mcq · foundation · SL · Reactivity 3.2.1 · 1 mark
    "r3-2-q004": {
      // EN: <p>Iron is extracted in a blast furnace by this reaction:</p><p><span class="chem">Fe2O3 + 3CO -> 2Fe + 3CO2</span></p><p>Which species is the reducing agent?</p>
      stem: "<p>용광로에서는 다음 반응으로 철을 얻어요.</p><p><span class=\"chem\">Fe2O3 + 3CO -> 2Fe + 3CO2</span></p><p>환원제인 화학종은 무엇인가요?</p>",
      options: [
        // EN: <span class="chem">Fe2O3</span>
        "<span class=\"chem\">Fe2O3</span>",
        // EN: <span class="chem">Fe</span>
        "<span class=\"chem\">Fe</span>",
        // EN: <span class="chem">CO</span>
        "<span class=\"chem\">CO</span>",
        // EN: <span class="chem">CO2</span>
        "<span class=\"chem\">CO2</span>",
      ],
      hints: [
        // EN: Find the oxidation state of C in CO and in CO<sub>2</sub>.
        "CO와 CO<sub>2</sub>에서 C의 산화수를 구해 보세요.",
        // EN: The reducing agent is the reactant that is oxidized.
        "환원제는 산화되는 반응물이에요.",
      ],
      // EN: <p>C goes from +2 in CO to +4 in CO<sub>2</sub>: it is oxidized. Fe goes from +3 to 0: it is reduced. The species that is oxidized is the reducing agent, so the reducing agent is <strong>CO</strong>.</p>
      solution: "<p>C는 CO에서 +2, CO<sub>2</sub>에서 +4로 변해요. 산화돼요. Fe는 +3에서 0으로 변해요. 환원돼요. 산화되는 화학종이 환원제이므로 환원제는 <strong>CO</strong>예요.</p>",
      misconception: {
        // EN (option A): Iron in Fe<sub>2</sub>O<sub>3</sub> goes from +3 to 0. It is reduced, so Fe<sub>2</sub>O<sub>3</sub> is the oxidizing agent.
        "0": "Fe<sub>2</sub>O<sub>3</sub> 속의 철은 +3에서 0으로 변해요. 환원되므로 Fe<sub>2</sub>O<sub>3</sub>은 산화제예요.",
        // EN (option B): Fe is a product. The agents are the reactants that cause the change.
        "1": "Fe는 생성물이에요. 산화제나 환원제는 변화를 일으키는 반응물이에요.",
        // EN (option D): CO<sub>2</sub> is a product. Look at what the carbon was before the reaction.
        "3": "CO<sub>2</sub>는 생성물이에요. 반응 전에 탄소가 어떤 상태였는지 보세요.",
      },
    },

    // ── r3-2-q005 · mcq · foundation · SL · Reactivity 3.2.1 · 1 mark
    "r3-2-q005": {
      // EN: <p>What is the name of <span class="chem">CuCl</span>?</p>
      stem: "<p><span class=\"chem\">CuCl</span>의 이름은 무엇인가요?</p>",
      options: [
        // EN: copper(II) chloride
        "염화 구리(II) (copper(II) chloride)",
        // EN: copper chloride
        "염화 구리 (copper chloride)",
        // EN: copper(I) chloride
        "염화 구리(I) (copper(I) chloride)",
        // EN: copper(I) chlorine
        "염소 구리(I) (copper(I) chlorine)",
      ],
      hints: [
        // EN: Chloride is −1. What must copper be for the total to be 0?
        "염화 이온은 −1이에요. 합이 0이 되려면 구리는 얼마여야 할까요?",
      ],
      // EN: <p>Cl is −1, so Cu is +1. Copper has variable oxidation states, so the Roman numeral is needed: <strong>copper(I) chloride</strong>.</p>
      solution: "<p>Cl은 −1이므로 Cu는 +1이에요. 구리는 여러 가지 산화수를 가지므로 로마 숫자가 필요해요: <strong>염화 구리(I) (copper(I) chloride)</strong>.</p>",
      misconception: {
        // EN (option A): Copper(II) chloride is CuCl<sub>2</sub>. Here Cl is −1 and there is one Cl, so Cu is +1.
        "0": "염화 구리(II)는 CuCl<sub>2</sub>예요. 여기서는 Cl이 −1이고 Cl이 하나뿐이므로 Cu는 +1이에요.",
        // EN (option B): Copper has more than one common oxidation state, so the name must show which one with a Roman numeral.
        "1": "구리는 흔한 산화수가 둘 이상이므로, 이름에 로마 숫자로 어느 것인지 나타내야 해요.",
        // EN (option D): The negative ion is chloride, not chlorine. Chlorine is the element, Cl<sub>2</sub>.
        "3": "음이온은 염화 이온(chloride)이지 염소(chlorine)가 아니에요. 염소는 홑원소 물질 Cl<sub>2</sub>예요.",
      },
    },

    // ── r3-2-q006 · mcq · foundation · SL · Reactivity 3.2.2 · 1 mark
    "r3-2-q006": {
      // EN: <p>Which half-equation is correctly balanced?</p>
      stem: "<p>균형이 올바르게 맞춰진 반쪽 반응식은 어느 것인가요?</p>",
      options: [
        // EN: <span class="chem">Fe^3+ + e- -> Fe^2+</span>
        "<span class=\"chem\">Fe^3+ + e- -> Fe^2+</span>",
        // EN: <span class="chem">Cl2 -> 2Cl- + 2e-</span>
        "<span class=\"chem\">Cl2 -> 2Cl- + 2e-</span>",
        // EN: <span class="chem">Zn + 2e- -> Zn^2+</span>
        "<span class=\"chem\">Zn + 2e- -> Zn^2+</span>",
        // EN: <span class="chem">I2 + e- -> 2I-</span>
        "<span class=\"chem\">I2 + e- -> 2I-</span>",
      ],
      hints: [
        // EN: Check atoms first, then add up the charge on each side.
        "먼저 원자 수를 확인하고, 그다음 양쪽의 전하를 더해 보세요.",
      ],
      // EN: <p>For <span class="chem">Fe^3+ + e- -> Fe^2+</span>: one Fe on each side; charge +3 − 1 = +2 on the left and +2 on the right. It balances.</p>
      solution: "<p><span class=\"chem\">Fe^3+ + e- -> Fe^2+</span>에서는 양쪽에 Fe가 하나씩 있고, 전하는 왼쪽이 +3 − 1 = +2, 오른쪽이 +2예요. 균형이 맞아요.</p>",
      misconception: {
        // EN (option B): The atoms balance, but the charge does not: 0 on the left and −4 on the right. Chlorine gains electrons, so they go on the left.
        "1": "원자 수는 맞지만 전하가 맞지 않아요. 왼쪽은 0이고 오른쪽은 −4예요. 염소는 전자를 얻으므로 전자가 왼쪽에 와요.",
        // EN (option C): The charge on the left is −2 and on the right +2. Zinc loses electrons, so the electrons belong on the right.
        "2": "전하가 왼쪽은 −2이고 오른쪽은 +2예요. 아연은 전자를 잃으므로 전자는 오른쪽에 있어야 해요.",
        // EN (option D): The atoms balance, but the charge is −1 on the left and −2 on the right. Two electrons are needed.
        "3": "원자 수는 맞지만 전하가 왼쪽은 −1, 오른쪽은 −2예요. 전자가 2개 필요해요.",
      },
    },

    // ── r3-2-q007 · mcq · foundation · SL · Reactivity 3.2.3 · 1 mark
    "r3-2-q007": {
      // EN: <p>Which of these halogens is the strongest oxidizing agent?</p>
      stem: "<p>다음 할로젠 중 가장 강한 산화제는 어느 것인가요?</p>",
      options: [
        // EN: bromine
        "브로민",
        // EN: iodine
        "아이오딘",
        // EN: chlorine
        "염소",
        // EN: They are all equally strong, because they are in the same group.
        "같은 족에 있으므로 모두 세기가 같다.",
      ],
      hints: [
        // EN: An oxidizing agent gains electrons. Which atom attracts an extra electron most strongly?
        "산화제는 전자를 얻어요. 어느 원자가 여분의 전자를 가장 세게 끌어당길까요?",
      ],
      // EN: <p>Down group 17 the atoms get larger and the incoming electron is further from the nucleus and more shielded. The ease of reduction decreases, so <strong>chlorine</strong> is the strongest oxidizing agent of the three.</p>
      solution: "<p>17족에서 아래로 갈수록 원자가 커지고 들어오는 전자가 원자핵에서 더 멀고 더 많이 가려져요. 환원되기 쉬운 정도가 줄어들므로, 세 가지 중 <strong>염소</strong>가 가장 강한 산화제예요.</p>",
      misconception: {
        // EN (option A): Bromine is below chlorine in group 17. Its atoms are larger, so they attract an extra electron less strongly.
        "0": "브로민은 17족에서 염소보다 아래에 있어요. 원자가 더 커서 여분의 전자를 덜 세게 끌어당겨요.",
        // EN (option B): Iodine is the weakest of the three: the largest atom, with the incoming electron furthest from the nucleus.
        "1": "아이오딘은 세 가지 중 가장 약해요. 원자가 가장 크고 들어오는 전자가 원자핵에서 가장 멀어요.",
        // EN (option D): Elements in a group react in a similar way, but the strength changes steadily down the group.
        "3": "같은 족의 원소는 비슷하게 반응하지만, 세기는 족을 따라 내려가면서 점차 변해요.",
      },
    },

    // ── r3-2-q008 · mcq · foundation · SL · Reactivity 3.2.3 · 1 mark
    "r3-2-q008": {
      // EN: <p>Which group 1 metal is oxidized most easily?</p>
      stem: "<p>가장 쉽게 산화되는 1족 금속은 어느 것인가요?</p>",
      options: [
        // EN: caesium
        "세슘",
        // EN: lithium
        "리튬",
        // EN: sodium
        "나트륨",
        // EN: potassium
        "칼륨",
      ],
      hints: [
        // EN: Oxidation of a group 1 metal: M → M<sup>+</sup> + e<sup>−</sup>. Where in the group is the outer electron held least strongly?
        "1족 금속의 산화: M → M<sup>+</sup> + e<sup>−</sup>. 족에서 바깥 전자를 가장 약하게 붙잡고 있는 곳은 어디일까요?",
      ],
      // EN: <p>Down group 1 the outer electron is further from the nucleus and more shielded, so it is lost more easily. <strong>Caesium</strong> is the lowest in the group of those listed, so it is oxidized most easily.</p>
      solution: "<p>1족에서 아래로 갈수록 바깥 전자가 원자핵에서 더 멀고 더 많이 가려지므로 더 쉽게 떨어져 나가요. 제시된 것 중 <strong>세슘</strong>이 족에서 가장 아래에 있으므로 가장 쉽게 산화돼요.</p>",
      misconception: {
        // EN (option B): Lithium has the smallest atom in the group. Its outer electron is held most strongly, so it is the hardest to oxidize.
        "1": "리튬은 이 족에서 원자가 가장 작아요. 바깥 전자를 가장 세게 붙잡고 있으므로 산화되기 가장 어려워요.",
        // EN (option C): Sodium is easier to oxidize than lithium, but there are larger atoms further down the group.
        "2": "나트륨은 리튬보다 산화되기 쉽지만, 족의 더 아래에는 더 큰 원자가 있어요.",
        // EN (option D): Potassium is not at the bottom of this list. Ease of oxidation keeps increasing down the group.
        "3": "칼륨은 이 목록에서 가장 아래가 아니에요. 산화되기 쉬운 정도는 족을 따라 내려가면서 계속 커져요.",
      },
    },

    // ── r3-2-q009 · multi · foundation · SL · Reactivity 3.2.4 · 1 mark
    "r3-2-q009": {
      // EN: <p>Which metals release hydrogen gas when added to dilute hydrochloric acid? Select all that apply.</p>
      stem: "<p>묽은 염산에 넣었을 때 수소 기체를 내는 금속은 어느 것인가요? 해당하는 것을 모두 고르세요.</p>",
      options: [
        // EN: magnesium
        "마그네슘",
        // EN: zinc
        "아연",
        // EN: copper
        "구리",
        // EN: iron
        "철",
        // EN: silver
        "은",
      ],
      hints: [
        // EN: Find hydrogen in the activity series. Only metals above it react.
        "반응성 계열에서 수소를 찾아보세요. 수소보다 위에 있는 금속만 반응해요.",
      ],
      // EN: <p>Metals above hydrogen in the activity series reduce H<sup>+</sup> ions to H<sub>2</sub>: <strong>magnesium, zinc and iron</strong>. Copper and silver are below hydrogen and do not react.</p>
      solution: "<p>반응성 계열에서 수소보다 위에 있는 금속은 H<sup>+</sup> 이온을 H<sub>2</sub>로 환원시켜요. <strong>마그네슘, 아연, 철</strong>이에요. 구리와 은은 수소보다 아래에 있어 반응하지 않아요.</p>",
      misconception: {
        // EN (option C): Copper is below hydrogen in the activity series. It cannot reduce H<sup>+</sup> ions, so it does not react with dilute acids.
        "2": "구리는 반응성 계열에서 수소보다 아래에 있어요. H<sup>+</sup> 이온을 환원시킬 수 없으므로 묽은 산과 반응하지 않아요.",
        // EN (option E): Silver is below hydrogen in the activity series, so it does not release hydrogen from dilute acids.
        "4": "은은 반응성 계열에서 수소보다 아래에 있으므로 묽은 산에서 수소를 내놓지 않아요.",
      },
    },

    // ── r3-2-q010 · mcq · foundation · SL · Reactivity 3.2.5 · 1 mark
    "r3-2-q010": {
      // EN: <p>In any electrochemical cell, voltaic or electrolytic, what happens at the anode?</p>
      stem: "<p>볼타 전지든 전해 전지든 모든 전기 화학 전지에서 애노드에서는 무슨 일이 일어나나요?</p>",
      options: [
        // EN: reduction
        "환원",
        // EN: oxidation
        "산화",
        // EN: It is always the negative electrode.
        "항상 음극이다.",
        // EN: It is always the positive electrode.
        "항상 양극이다.",
      ],
      hints: [
        // EN: The anode and the cathode are named by the process at each one, not by the sign.
        "애노드와 캐소드는 부호가 아니라 각 전극에서 일어나는 과정으로 이름이 정해져요.",
      ],
      // EN: <p><strong>Oxidation</strong> always happens at the anode, and reduction at the cathode. The signs differ between voltaic and electrolytic cells.</p>
      solution: "<p>애노드에서는 항상 <strong>산화</strong>가, 캐소드에서는 환원이 일어나요. 부호는 볼타 전지와 전해 전지에서 달라요.</p>",
      misconception: {
        // EN (option A): Reduction happens at the cathode.
        "0": "환원은 캐소드에서 일어나요.",
        // EN (option C): The anode is negative in a voltaic cell but positive in an electrolytic cell. The sign changes; the process does not.
        "2": "애노드는 볼타 전지에서는 음극이지만 전해 전지에서는 양극이에요. 부호는 바뀌어도 과정은 바뀌지 않아요.",
        // EN (option D): The anode is positive in an electrolytic cell, but negative in a voltaic cell.
        "3": "애노드는 전해 전지에서는 양극이지만 볼타 전지에서는 음극이에요.",
      },
    },

    // ── r3-2-q011 · mcq · foundation · SL · Reactivity 3.2.8 · 1 mark
    "r3-2-q011": {
      // EN: <p>Molten potassium bromide is electrolysed with inert electrodes. What is formed at each electrode?</p>
      stem: "<p>용융 브로민화 칼륨을 비활성 전극으로 전기 분해해요. 각 전극에서 무엇이 생기나요?</p>",
      options: [
        // EN: cathode: bromine; anode: potassium
        "캐소드: 브로민, 애노드: 칼륨",
        // EN: cathode: hydrogen; anode: bromine
        "캐소드: 수소, 애노드: 브로민",
        // EN: cathode: potassium; anode: oxygen
        "캐소드: 칼륨, 애노드: 산소",
        // EN: cathode: potassium; anode: bromine
        "캐소드: 칼륨, 애노드: 브로민",
      ],
      hints: [
        // EN: A molten salt contains only its own ions. Which ion goes to the negative electrode?
        "용융 염에는 자신의 이온만 들어 있어요. 어느 이온이 음극으로 갈까요?",
      ],
      // EN: <p>K<sup>+</sup> ions move to the cathode (−) and are reduced: <span class="chem">K+ + e- -> K</span>. Br<sup>−</sup> ions move to the anode (+) and are oxidized: <span class="chem">2Br- -> Br2 + 2e-</span>. So <strong>potassium at the cathode and bromine at the anode</strong>.</p>
      solution: "<p>K<sup>+</sup> 이온은 캐소드(−)로 이동해 환원돼요: <span class=\"chem\">K+ + e- -> K</span>. Br<sup>−</sup> 이온은 애노드(+)로 이동해 산화돼요: <span class=\"chem\">2Br- -> Br2 + 2e-</span>. 따라서 <strong>캐소드에서는 칼륨, 애노드에서는 브로민</strong>이 생겨요.</p>",
      misconception: {
        // EN (option A): The cathode is negative, so it attracts the positive K<sup>+</sup> ions, which gain electrons there.
        "0": "캐소드는 음극이므로 양이온인 K<sup>+</sup>를 끌어당기고, 이 이온은 그곳에서 전자를 얻어요.",
        // EN (option B): There is no water in a molten salt, so there is nothing to form hydrogen. Only K<sup>+</sup> and Br<sup>−</sup> are present.
        "1": "용융 염에는 물이 없으므로 수소가 생길 수 없어요. K<sup>+</sup>과 Br<sup>−</sup>만 있어요.",
        // EN (option C): A molten salt has no water, so oxygen cannot form. The only anions are Br<sup>−</sup>.
        "2": "용융 염에는 물이 없으므로 산소가 생길 수 없어요. 음이온은 Br<sup>−</sup>뿐이에요.",
      },
    },

    // ── r3-2-q012 · mcq · foundation · SL · Reactivity 3.2.9 · 1 mark
    "r3-2-q012": {
      // EN: <p>Propan-2-ol is heated with acidified potassium dichromate(VI). What is the organic product?</p>
      stem: "<p>Propan-2-ol을 산성화한 다이크로뮴산 포타슘(VI)과 함께 가열해요. 유기 생성물은 무엇인가요?</p>",
      options: [
        // EN: propanal
        "propanal",
        // EN: propanone
        "propanone",
        // EN: propanoic acid
        "propanoic acid",
        // EN: No reaction: propan-2-ol is not oxidized.
        "반응하지 않는다: propan-2-ol은 산화되지 않는다.",
      ],
      hints: [
        // EN: Is propan-2-ol primary, secondary or tertiary?
        "Propan-2-ol은 1차, 2차, 3차 알코올 중 무엇일까요?",
      ],
      // EN: <p>Propan-2-ol is a secondary alcohol, so it is oxidized to a ketone: <span class="chem">CH3CH(OH)CH3 + [O] -> CH3COCH3 + H2O</span>. The product is <strong>propanone</strong>.</p>
      solution: "<p>Propan-2-ol은 2차 알코올이므로 케톤으로 산화돼요: <span class=\"chem\">CH3CH(OH)CH3 + [O] -> CH3COCH3 + H2O</span>. 생성물은 <strong>propanone</strong>이에요.</p>",
      misconception: {
        // EN (option A): An aldehyde comes from a primary alcohol. Propan-2-ol is secondary: its OH is on the middle carbon.
        "0": "알데하이드는 1차 알코올에서 얻어요. Propan-2-ol은 2차 알코올이에요. OH가 가운데 탄소에 붙어 있어요.",
        // EN (option C): A carboxylic acid comes from a primary alcohol heated under reflux. A secondary alcohol stops at the ketone.
        "2": "카복실산은 1차 알코올을 환류 가열할 때 얻어요. 2차 알코올은 케톤에서 멈춰요.",
        // EN (option D): Tertiary alcohols are not oxidized. Propan-2-ol is secondary: its C–OH carbon has one H atom, so it can be oxidized.
        "3": "3차 알코올은 산화되지 않아요. Propan-2-ol은 2차 알코올이에요. C–OH 탄소에 H 원자가 하나 있으므로 산화될 수 있어요.",
      },
    },

    // ── r3-2-q013 · mcq · foundation · SL · Reactivity 3.2.11 · 1 mark
    "r3-2-q013": {
      // EN: <p>Ethene and hydrogen are passed over a heated nickel catalyst. What is the product?</p>
      stem: "<p>Ethene과 수소를 가열한 니켈 촉매 위로 통과시켜요. 생성물은 무엇인가요?</p>",
      options: [
        // EN: ethanol
        "ethanol",
        // EN: ethane
        "ethane",
        // EN: ethyne
        "ethyne",
        // EN: poly(ethene)
        "poly(ethene)",
      ],
      hints: [
        // EN: Hydrogen adds across the C=C double bond.
        "수소는 C=C 이중 결합에 첨가돼요.",
      ],
      // EN: <p><span class="chem">CH2=CH2 + H2 -> CH3CH3</span>. Hydrogen adds across the double bond and the product is <strong>ethane</strong>. Ethene has been reduced.</p>
      solution: "<p><span class=\"chem\">CH2=CH2 + H2 -> CH3CH3</span>. 수소가 이중 결합에 첨가되어 생성물은 <strong>ethane</strong>이에요. Ethene은 환원된 거예요.</p>",
      misconception: {
        // EN (option A): Ethanol forms when ethene reacts with water (steam), not with hydrogen.
        "0": "Ethanol은 ethene이 수소가 아니라 물(수증기)과 반응할 때 생겨요.",
        // EN (option C): Ethyne has a triple bond: it is more unsaturated than ethene. Adding hydrogen lowers the degree of unsaturation.
        "2": "Ethyne은 삼중 결합이 있어 ethene보다 더 불포화되어 있어요. 수소를 첨가하면 불포화도가 낮아져요.",
        // EN (option D): Poly(ethene) forms when ethene molecules add to each other. With hydrogen, H<sub>2</sub> adds across the double bond.
        "3": "Poly(ethene)은 ethene 분자끼리 서로 첨가될 때 생겨요. 수소와는 H<sub>2</sub>가 이중 결합에 첨가돼요.",
      },
    },

    // ── r3-2-q014 · mcq · foundation · SL · Reactivity 3.2.10 · 1 mark
    "r3-2-q014": {
      // EN: <p>Propanone is reduced by a source of hydride ions. What is the product?</p>
      stem: "<p>Propanone을 수소화물 이온 공급원으로 환원해요. 생성물은 무엇인가요?</p>",
      options: [
        // EN: propan-2-ol
        "propan-2-ol",
        // EN: propan-1-ol
        "propan-1-ol",
        // EN: propanal
        "propanal",
        // EN: propanoic acid
        "propanoic acid",
      ],
      hints: [
        // EN: A ketone is reduced to which type of alcohol?
        "케톤은 환원되면 어떤 종류의 알코올이 될까요?",
      ],
      // EN: <p>A ketone is reduced to a secondary alcohol: <span class="chem">CH3COCH3 + 2[H] -> CH3CH(OH)CH3</span>. The product is <strong>propan-2-ol</strong>.</p>
      solution: "<p>케톤은 2차 알코올로 환원돼요: <span class=\"chem\">CH3COCH3 + 2[H] -> CH3CH(OH)CH3</span>. 생성물은 <strong>propan-2-ol</strong>이에요.</p>",
      misconception: {
        // EN (option B): The C=O group in propanone is on the middle carbon. The OH ends up on that same carbon.
        "1": "Propanone의 C=O 기는 가운데 탄소에 있어요. OH도 그 같은 탄소에 붙어요.",
        // EN (option C): Propanal is an isomer of propanone, not a reduction product. Reduction adds hydrogen.
        "2": "Propanal은 propanone의 이성질체이지 환원 생성물이 아니에요. 환원하면 수소가 더해져요.",
        // EN (option D): Propanoic acid would be an oxidation product, and propanone cannot give it anyway.
        "3": "Propanoic acid는 산화 생성물일 텐데, propanone으로는 어차피 만들 수 없어요.",
      },
    },

    // ── r3-2-q015 · mcq · foundation · SL · Reactivity 3.2.6 · 1 mark
    "r3-2-q015": {
      // EN: <p>How do electrons move in a working voltaic cell?</p>
      stem: "<p>작동하는 볼타 전지에서 전자는 어떻게 이동하나요?</p>",
      options: [
        // EN: from the anode to the cathode through the external wire
        "외부 도선을 통해 애노드에서 캐소드로",
        // EN: from the cathode to the anode through the external wire
        "외부 도선을 통해 캐소드에서 애노드로",
        // EN: from the anode to the cathode through the salt bridge
        "염다리를 통해 애노드에서 캐소드로",
        // EN: through the solutions from one electrode to the other
        "용액을 통해 한 전극에서 다른 전극으로",
      ],
      hints: [
        // EN: Where are electrons released, and what can carry electrons?
        "전자는 어디에서 나오고, 전자를 운반할 수 있는 것은 무엇일까요?",
      ],
      // EN: <p>Oxidation at the anode releases electrons. They flow <strong>through the external wire to the cathode</strong>, where they are used in reduction. Ions, not electrons, move in the solutions and in the salt bridge.</p>
      solution: "<p>애노드에서 일어나는 산화가 전자를 내놓아요. 전자는 <strong>외부 도선을 통해 캐소드로</strong> 흘러가 환원에 쓰여요. 용액과 염다리에서 움직이는 것은 전자가 아니라 이온이에요.</p>",
      misconception: {
        // EN (option B): Electrons are released by oxidation at the anode, so they leave from the anode.
        "1": "전자는 애노드에서 일어나는 산화로 나오므로 애노드에서 출발해요.",
        // EN (option C): Electrons never travel through the salt bridge. Ions move in the salt bridge.
        "2": "전자는 염다리를 지나가지 않아요. 염다리에서는 이온이 움직여요.",
        // EN (option D): Electrons cannot travel through a solution. In the solutions the charge is carried by ions.
        "3": "전자는 용액을 통과할 수 없어요. 용액에서는 이온이 전하를 운반해요.",
      },
    },

    // ── r3-2-q016 · order · foundation · SL · Reactivity 3.2.2 · 1 mark
    "r3-2-q016": {
      // EN: <p>Put these steps for writing a half-equation in acidic solution in the correct order.</p>
      stem: "<p>산성 용액에서 반쪽 반응식을 쓰는 단계를 올바른 순서로 놓으세요.</p>",
      options: [
        // EN: Write the species that changes and what it becomes.
        "변하는 화학종과 변해서 되는 화학종을 쓴다.",
        // EN: Balance the atoms other than oxygen and hydrogen.
        "산소와 수소가 아닌 원자의 수를 맞춘다.",
        // EN: Balance oxygen by adding H<sub>2</sub>O.
        "H<sub>2</sub>O를 더해 산소의 수를 맞춘다.",
        // EN: Balance hydrogen by adding H<sup>+</sup>.
        "H<sup>+</sup>를 더해 수소의 수를 맞춘다.",
        // EN: Balance the charge by adding electrons.
        "전자를 더해 전하를 맞춘다.",
      ],
      hints: [
        // EN: Adding H<sub>2</sub>O brings in hydrogen atoms too. So which comes first, the water or the H<sup>+</sup>?
        "H<sub>2</sub>O를 더하면 수소 원자도 함께 들어와요. 그러면 물과 H<sup>+</sup> 중 무엇이 먼저일까요?",
      ],
      // EN: <p>Species → other atoms → O with H<sub>2</sub>O → H with H<sup>+</sup> → charge with e<sup>−</sup>. Water must be added before H<sup>+</sup>, because water adds hydrogen atoms that the H<sup>+</sup> step then balances. Electrons always come last.</p>
      solution: "<p>화학종 → 다른 원자 → H<sub>2</sub>O로 O → H<sup>+</sup>로 H → e<sup>−</sup>로 전하. 물이 수소 원자를 가져오고 H<sup>+</sup> 단계가 그것을 맞추므로 물을 H<sup>+</sup>보다 먼저 더해야 해요. 전자는 항상 마지막이에요.</p>",
    },

    // ── r3-2-q017 · mcq · exam · SL · Reactivity 3.2.1 · 1 mark
    "r3-2-q017": {
      // EN: <p>Which reaction is <strong>not</strong> a redox reaction?</p>
      stem: "<p>산화 환원 반응이 <strong>아닌</strong> 것은 어느 것인가요?</p>",
      options: [
        // EN: <span class="chem">2Mg + O2 -> 2MgO</span>
        "<span class=\"chem\">2Mg + O2 -> 2MgO</span>",
        // EN: <span class="chem">Cl2 + 2KI -> 2KCl + I2</span>
        "<span class=\"chem\">Cl2 + 2KI -> 2KCl + I2</span>",
        // EN: <span class="chem">CaCO3 -> CaO + CO2</span>
        "<span class=\"chem\">CaCO3 -> CaO + CO2</span>",
        // EN: <span class="chem">Zn + CuSO4 -> ZnSO4 + Cu</span>
        "<span class=\"chem\">Zn + CuSO4 -> ZnSO4 + Cu</span>",
      ],
      hints: [
        // EN: Assign oxidation states on both sides of each equation.
        "각 반응식의 양쪽에서 산화수를 구해 보세요.",
        // EN: Look for the one in which no oxidation state changes.
        "산화수가 변하지 않는 것을 찾으세요.",
      ],
      // EN: <p>In <span class="chem">CaCO3 -> CaO + CO2</span>, Ca stays +2, C stays +4 and O stays −2. No oxidation state changes, so it is <strong>not redox</strong> (it is a thermal decomposition). In each of the other reactions an element becomes part of a compound or the reverse, so oxidation states change.</p>
      solution: "<p><span class=\"chem\">CaCO3 -> CaO + CO2</span>에서는 Ca는 +2, C는 +4, O는 −2 그대로예요. 산화수가 변하지 않으므로 <strong>산화 환원 반응이 아니에요</strong>(열분해예요). 나머지 반응에서는 원소가 화합물의 일부가 되거나 그 반대이므로 산화수가 변해요.</p>",
      misconception: {
        // EN (option A): Mg goes from 0 to +2 and O from 0 to −2: this is redox. Any reaction of an element that ends up in a compound is redox.
        "0": "Mg는 0에서 +2로, O는 0에서 −2로 변해요. 산화 환원 반응이에요. 홑원소 물질이 화합물이 되는 반응은 모두 산화 환원 반응이에요.",
        // EN (option B): Cl goes from 0 to −1 and I from −1 to 0: this is redox.
        "1": "Cl은 0에서 −1로, I는 −1에서 0으로 변해요. 산화 환원 반응이에요.",
        // EN (option D): Zn goes from 0 to +2 and Cu from +2 to 0: this is redox.
        "3": "Zn은 0에서 +2로, Cu는 +2에서 0으로 변해요. 산화 환원 반응이에요.",
      },
    },

    // ── r3-2-q018 · numeric · exam · SL · Reactivity 3.2.2 · 1 mark
    "r3-2-q018": {
      // EN: <p>Dichromate(VI) ions are reduced to chromium(III) ions in acidic solution. Deduce the balanced half-equation. How many H<sup>+</sup> ions appear in it?</p>
      stem: "<p>산성 용액에서 다이크로뮴산(VI) 이온이 크로뮴(III) 이온으로 환원돼요. 균형 잡힌 반쪽 반응식을 추론하시오. 이 식에 H<sup>+</sup> 이온은 몇 개 나타나나요?</p>",
      hints: [
        // EN: Two Cr atoms on the left means 2Cr<sup>3+</sup> on the right. Then balance 7 O atoms with water.
        "왼쪽에 Cr 원자가 2개 있으므로 오른쪽은 2Cr<sup>3+</sup>이에요. 그다음 물로 O 원자 7개를 맞춰요.",
        // EN: 7H<sub>2</sub>O on the right contains 14 H atoms.
        "오른쪽의 7H<sub>2</sub>O에는 H 원자가 14개 들어 있어요.",
      ],
      // EN: <div class="worked__math">Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> → 2Cr<sup>3+</sup></div><div class="worked__math">Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> → 2Cr<sup>3+</sup> + 7H<sub>2</sub>O</div><div class="worked__math">Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> + 14H<sup>+</sup> → 2Cr<sup>3+</sup> + 7H<sub>2</sub>O</div><div class="worked__math">Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> + 14H<sup>+</sup> + 6e<sup>−</sup> → 2Cr<sup>3+</sup> + 7H<sub>2</sub>O</div><p>There are <strong>14</strong> H<sup>+</sup> ions. Charge check: −2 + 14 − 6 = +6 on the left, and 2(+3) = +6 on the right.</p>
      solution: "<div class=\"worked__math\">Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> → 2Cr<sup>3+</sup></div><div class=\"worked__math\">Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> → 2Cr<sup>3+</sup> + 7H<sub>2</sub>O</div><div class=\"worked__math\">Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> + 14H<sup>+</sup> → 2Cr<sup>3+</sup> + 7H<sub>2</sub>O</div><div class=\"worked__math\">Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> + 14H<sup>+</sup> + 6e<sup>−</sup> → 2Cr<sup>3+</sup> + 7H<sub>2</sub>O</div><p>H<sup>+</sup> 이온은 <strong>14</strong>개예요. 전하 확인: 왼쪽은 −2 + 14 − 6 = +6, 오른쪽은 2(+3) = +6이에요.</p>",
    },

    // ── r3-2-q019 · short · exam · SL · Reactivity 3.2.2 · 3 marks
    "r3-2-q019": {
      // EN: <p>Acidified manganate(VII) ions, <span class="chem">MnO4-</span>, oxidize ethanedioate ions, <span class="chem">C2O4^2-</span>, to carbon dioxide. The manganese is reduced to <span class="chem">Mn^2+</span>.</p><p>Deduce the two half-equations and the overall ionic equation.</p>
      stem: "<p>산성화한 과망가니즈산(VII) 이온 <span class=\"chem\">MnO4-</span>이 에탄다이오산 이온(ethanedioate) <span class=\"chem\">C2O4^2-</span>을 이산화 탄소로 산화시켜요. 망가니즈는 <span class=\"chem\">Mn^2+</span>으로 환원돼요.</p><p>두 반쪽 반응식과 전체 이온 반응식을 추론하시오 (deduce).</p>",
      hints: [
        // EN: Balance each half-equation separately: atoms, O with H<sub>2</sub>O, H with H<sup>+</sup>, charge with e<sup>−</sup>.
        "각 반쪽 반응식을 따로 균형을 맞춰요. 원자, H<sub>2</sub>O로 O, H<sup>+</sup>로 H, e<sup>−</sup>로 전하 순서예요.",
        // EN: The reduction uses 5e<sup>−</sup> and the oxidation releases 2e<sup>−</sup>. The lowest common multiple is 10.
        "환원은 5e<sup>−</sup>를 쓰고 산화는 2e<sup>−</sup>를 내놓아요. 최소공배수는 10이에요.",
      ],
      // EN: <p>Multiply the reduction by 2 and the oxidation by 5, so both involve 10 electrons. Add and cancel the electrons:</p><div class="worked__math">2MnO<sub>4</sub><sup>−</sup> + 16H<sup>+</sup> + 10e<sup>−</sup> → 2Mn<sup>2+</sup> + 8H<sub>2</sub>O</div><div class="worked__math">5C<sub>2</sub>O<sub>4</sub><sup>2−</sup> → 10CO<sub>2</sub> + 10e<sup>−</sup></div><div class="worked__math">2MnO<sub>4</sub><sup>−</sup> + 16H<sup>+</sup> + 5C<sub>2</sub>O<sub>4</sub><sup>2−</sup> → 2Mn<sup>2+</sup> + 10CO<sub>2</sub> + 8H<sub>2</sub>O</div><p>Check the charge: 2(−1) + 16 + 5(−2) = +4 on the left; 2(+2) = +4 on the right.</p>
      solution: "<p>환원에 2를, 산화에 5를 곱해 둘 다 전자 10개가 관여하게 해요. 더해서 전자를 지워요.</p><div class=\"worked__math\">2MnO<sub>4</sub><sup>−</sup> + 16H<sup>+</sup> + 10e<sup>−</sup> → 2Mn<sup>2+</sup> + 8H<sub>2</sub>O</div><div class=\"worked__math\">5C<sub>2</sub>O<sub>4</sub><sup>2−</sup> → 10CO<sub>2</sub> + 10e<sup>−</sup></div><div class=\"worked__math\">2MnO<sub>4</sub><sup>−</sup> + 16H<sup>+</sup> + 5C<sub>2</sub>O<sub>4</sub><sup>2−</sup> → 2Mn<sup>2+</sup> + 10CO<sub>2</sub> + 8H<sub>2</sub>O</div><p>전하 확인: 왼쪽은 2(−1) + 16 + 5(−2) = +4, 오른쪽은 2(+2) = +4예요.</p>",
      // EN: <p>Reduction: <span class="chem">MnO4- + 8H+ + 5e- -> Mn^2+ + 4H2O</span></p><p>Oxidation: <span class="chem">C2O4^2- -> 2CO2 + 2e-</span></p><p>Overall (×2 and ×5, 10 electrons): <span class="chem">2MnO4- + 16H+ + 5C2O4^2- -> 2Mn^2+ + 10CO2 + 8H2O</span></p>
      answer: "<p>환원: <span class=\"chem\">MnO4- + 8H+ + 5e- -> Mn^2+ + 4H2O</span></p><p>산화: <span class=\"chem\">C2O4^2- -> 2CO2 + 2e-</span></p><p>전체(×2와 ×5, 전자 10개): <span class=\"chem\">2MnO4- + 16H+ + 5C2O4^2- -> 2Mn^2+ + 10CO2 + 8H2O</span></p>",
      markscheme: [
        // EN: Reduction half-equation correct, with 8H<sup>+</sup>, 5e<sup>−</sup> and 4H<sub>2</sub>O.
        "8H<sup>+</sup>, 5e<sup>−</sup>, 4H<sub>2</sub>O를 포함한 환원 반쪽 반응식이 맞다.",
        // EN: Oxidation half-equation correct: C<sub>2</sub>O<sub>4</sub><sup>2−</sup> → 2CO<sub>2</sub> + 2e<sup>−</sup>.
        "산화 반쪽 반응식이 맞다: C<sub>2</sub>O<sub>4</sub><sup>2−</sup> → 2CO<sub>2</sub> + 2e<sup>−</sup>.",
        // EN: Overall equation with the electrons cancelled: 2 : 16 : 5 → 2 : 10 : 8.
        "전자를 지운 전체 반응식: 2 : 16 : 5 → 2 : 10 : 8.",
      ],
    },

    // ── r3-2-q020 · mcq · exam · SL · Reactivity 3.2.2 · 1 mark
    "r3-2-q020": {
      // EN: <p>Which half-equation shows the oxidation of sulfur dioxide to sulfate ions in acidic solution?</p>
      stem: "<p>산성 용액에서 이산화 황이 황산 이온으로 산화되는 것을 나타낸 반쪽 반응식은 어느 것인가요?</p>",
      options: [
        // EN: <span class="chem">SO2 + 2H2O + 2e- -> SO4^2- + 4H+</span>
        "<span class=\"chem\">SO2 + 2H2O + 2e- -> SO4^2- + 4H+</span>",
        // EN: <span class="chem">SO2 + 2H2O -> SO4^2- + 4H+ + 2e-</span>
        "<span class=\"chem\">SO2 + 2H2O -> SO4^2- + 4H+ + 2e-</span>",
        // EN: <span class="chem">SO2 + 2H2O -> SO4^2- + 4H+ + 4e-</span>
        "<span class=\"chem\">SO2 + 2H2O -> SO4^2- + 4H+ + 4e-</span>",
        // EN: <span class="chem">SO2 + 4OH- -> SO4^2- + 2H2O + 2e-</span>
        "<span class=\"chem\">SO2 + 4OH- -> SO4^2- + 2H2O + 2e-</span>",
      ],
      hints: [
        // EN: S goes from +4 to +6. How many electrons is that?
        "S는 +4에서 +6으로 변해요. 전자는 몇 개일까요?",
        // EN: Check the total charge on each side.
        "양쪽의 전체 전하를 확인해 보세요.",
      ],
      // EN: <p>S goes from +4 in SO<sub>2</sub> to +6 in SO<sub>4</sub><sup>2−</sup>, so 2 electrons are lost. Add 2H<sub>2</sub>O for oxygen and 4H<sup>+</sup> for hydrogen. Charge: 0 on the left; −2 + 4 − 2 = 0 on the right. The answer is <span class="chem">SO2 + 2H2O -> SO4^2- + 4H+ + 2e-</span>.</p>
      solution: "<p>S는 SO<sub>2</sub>의 +4에서 SO<sub>4</sub><sup>2−</sup>의 +6으로 변하므로 전자 2개를 잃어요. 산소를 맞추려고 2H<sub>2</sub>O를, 수소를 맞추려고 4H<sup>+</sup>를 더해요. 전하는 왼쪽이 0이고 오른쪽이 −2 + 4 − 2 = 0이에요. 답은 <span class=\"chem\">SO2 + 2H2O -> SO4^2- + 4H+ + 2e-</span>이에요.</p>",
      misconception: {
        // EN (option A): In an oxidation, electrons are lost, so they appear on the product side. Here the charge does not balance either: −2 on the left, +2 on the right.
        "0": "산화에서는 전자를 잃으므로 전자는 생성물 쪽에 나타나요. 여기서는 전하도 맞지 않아요. 왼쪽이 −2이고 오른쪽이 +2예요.",
        // EN (option C): Count the charge: 0 on the left, but −2 + 4 − 4 = −2 on the right. Only 2 electrons are needed.
        "2": "전하를 세어 보세요. 왼쪽은 0인데 오른쪽은 −2 + 4 − 4 = −2예요. 전자는 2개만 필요해요.",
        // EN (option D): This is balanced for alkaline solution, using OH<sup>−</sup>. The question says acidic solution, so use H<sub>2</sub>O and H<sup>+</sup>.
        "3": "이것은 OH<sup>−</sup>를 쓴 염기성 용액에서의 균형이에요. 문제는 산성 용액이므로 H<sub>2</sub>O와 H<sup>+</sup>를 써야 해요.",
      },
    },

    // ── r3-2-q021 · mcq · exam · SL · Reactivity 3.2.3 · 1 mark
    "r3-2-q021": {
      // EN: <p>Four metals, W, X, Y and Z, were each added to solutions of the nitrates of the other three metals. The results were:</p><ul><li>Y reacted with all three solutions.</li><li>X reacted with the solutions of W and of Z.</li><li>W reacted only with the solution of Z.</li><li>Z did not react with any solution.</li></ul><p>What is the order of reactivity, most reactive first?</p>
      stem: "<p>네 가지 금속 W, X, Y, Z를 각각 나머지 세 금속의 질산염 용액에 넣었어요. 결과는 다음과 같아요.</p><ul><li>Y는 세 용액 모두와 반응했다.</li><li>X는 W와 Z의 용액과 반응했다.</li><li>W는 Z의 용액과만 반응했다.</li><li>Z는 어느 용액과도 반응하지 않았다.</li></ul><p>반응성이 큰 것부터 순서대로 나열하면 어느 것인가요?</p>",
      options: [
        // EN: Z &gt; W &gt; X &gt; Y
        "Z &gt; W &gt; X &gt; Y",
        // EN: Y &gt; X &gt; W &gt; Z
        "Y &gt; X &gt; W &gt; Z",
        // EN: Y &gt; W &gt; X &gt; Z
        "Y &gt; W &gt; X &gt; Z",
        // EN: X &gt; Y &gt; W &gt; Z
        "X &gt; Y &gt; W &gt; Z",
      ],
      hints: [
        // EN: A metal displaces another metal from a solution of its ions only if it is more reactive.
        "금속은 반응성이 더 클 때만 다른 금속을 그 이온 용액에서 치환해요.",
        // EN: Count how many solutions each metal reacts with.
        "각 금속이 몇 개의 용액과 반응하는지 세어 보세요.",
      ],
      // EN: <p>Y reacts with 3 solutions, X with 2, W with 1 and Z with none. So the activity series is <strong>Y &gt; X &gt; W &gt; Z</strong>.</p>
      solution: "<p>Y는 3개의 용액과, X는 2개와, W는 1개와 반응하고 Z는 하나도 반응하지 않아요. 그러므로 반응성 계열은 <strong>Y &gt; X &gt; W &gt; Z</strong>예요.</p>",
      misconception: {
        // EN (option A): This is the right sequence backwards. A metal that displaces many others is the most reactive, not the least.
        "0": "올바른 순서를 거꾸로 쓴 거예요. 다른 금속을 많이 치환하는 금속이 가장 반응성이 커요.",
        // EN (option C): X displaces W, so X must be more reactive than W.
        "2": "X가 W를 치환하므로 X가 W보다 반응성이 커야 해요.",
        // EN (option D): Y displaces X from its solution, so Y is more reactive than X.
        "3": "Y가 X를 용액에서 치환하므로 Y가 X보다 반응성이 커요.",
      },
    },

    // ── r3-2-q022 · mcq · exam · SL · Reactivity 3.2.3 · 1 mark
    "r3-2-q022": {
      // EN: <p>Which mixture reacts?</p>
      stem: "<p>반응이 일어나는 혼합물은 어느 것인가요?</p>",
      options: [
        // EN: iodine solution and potassium bromide solution
        "아이오딘 용액과 브로민화 칼륨 용액",
        // EN: bromine water and potassium iodide solution
        "브로민수와 아이오딘화 칼륨 용액",
        // EN: bromine water and potassium chloride solution
        "브로민수와 염화 칼륨 용액",
        // EN: copper and zinc sulfate solution
        "구리와 황산 아연 용액",
      ],
      hints: [
        // EN: A halogen oxidizes the halide ions of halogens below it in group 17.
        "할로젠은 17족에서 자신보다 아래에 있는 할로젠의 할라이드 이온을 산화시켜요.",
        // EN: A metal displaces only metals below it in the activity series.
        "금속은 반응성 계열에서 자신보다 아래에 있는 금속만 치환해요.",
      ],
      // EN: <p>Bromine is above iodine in group 17, so it oxidizes iodide ions: <span class="chem">Br2 + 2I- -> 2Br- + I2</span>. The solution turns brown as iodine forms. None of the other mixtures reacts.</p>
      solution: "<p>브로민은 17족에서 아이오딘보다 위에 있으므로 아이오딘화 이온을 산화시켜요: <span class=\"chem\">Br2 + 2I- -> 2Br- + I2</span>. 아이오딘이 생기면서 용액이 갈색으로 변해요. 나머지 혼합물은 반응하지 않아요.</p>",
      misconception: {
        // EN (option A): Iodine is lower in group 17 than bromine. It is the weaker oxidizing agent, so it cannot oxidize Br<sup>−</sup> ions.
        "0": "아이오딘은 17족에서 브로민보다 아래에 있어요. 더 약한 산화제이므로 Br<sup>−</sup> 이온을 산화시킬 수 없어요.",
        // EN (option C): Bromine is lower in group 17 than chlorine, so it cannot oxidize Cl<sup>−</sup> ions.
        "2": "브로민은 17족에서 염소보다 아래에 있으므로 Cl<sup>−</sup> 이온을 산화시킬 수 없어요.",
        // EN (option D): Copper is less reactive than zinc, so it cannot displace zinc from its solution.
        "3": "구리는 아연보다 반응성이 작으므로 아연을 그 용액에서 치환할 수 없어요.",
      },
    },

    // ── r3-2-q023 · short · exam · SL · Reactivity 3.2.3 · 2 marks
    "r3-2-q023": {
      // EN: <p>Explain why chlorine is a stronger oxidizing agent than iodine.</p>
      stem: "<p>염소가 아이오딘보다 더 강한 산화제인 이유를 설명하시오 (explain).</p>",
      hints: [
        // EN: An oxidizing agent gains electrons.
        "산화제는 전자를 얻어요.",
        // EN: Compare the size of the two atoms and the distance of the incoming electron from the nucleus.
        "두 원자의 크기와, 들어오는 전자가 원자핵에서 떨어진 거리를 비교해 보세요.",
      ],
      // EN: <p>Being a strong oxidizing agent means gaining electrons easily. Chlorine has fewer occupied shells than iodine, so the incoming electron is closer to the nucleus and less shielded. The attraction is stronger, so chlorine is reduced more easily.</p>
      solution: "<p>강한 산화제라는 것은 전자를 쉽게 얻는다는 뜻이에요. 염소는 아이오딘보다 전자가 들어 있는 껍질이 적어서 들어오는 전자가 원자핵에 더 가깝고 가려막기가 덜해요. 끌어당기는 힘이 더 세므로 염소가 더 쉽게 환원돼요.</p>",
      // EN: <p>A chlorine atom is smaller than an iodine atom: it has fewer occupied electron shells. An electron gained by chlorine goes into a shell closer to the nucleus, with less shielding, so it is attracted more strongly. Chlorine therefore gains electrons (is reduced) more readily.</p>
      answer: "<p>염소 원자는 아이오딘 원자보다 작아요. 전자가 들어 있는 껍질이 더 적기 때문이에요. 염소가 얻는 전자는 원자핵에 더 가깝고 가려막기가 덜한 껍질로 들어가므로 더 세게 끌려요. 그래서 염소는 전자를 더 쉽게 얻어요(환원돼요).</p>",
      markscheme: [
        // EN: Chlorine atoms are smaller / have fewer shells, so the electron gained is closer to the nucleus (or less shielded).
        "염소 원자가 더 작다 / 껍질이 더 적다. 그래서 얻은 전자가 원자핵에 더 가깝다(또는 가려막기가 덜하다).",
        // EN: So there is a stronger attraction for the electron, and chlorine is reduced (gains electrons) more easily.
        "따라서 전자를 끌어당기는 힘이 더 세고, 염소가 더 쉽게 환원된다(전자를 얻는다).",
      ],
    },

    // ── r3-2-q024 · numeric · exam · SL · Reactivity 3.2.4 · 2 marks
    "r3-2-q024": {
      // EN: <p>0.486 g of magnesium ribbon reacts completely with excess dilute hydrochloric acid:</p><p><span class="chem">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span></p><p>Calculate the volume of hydrogen produced, in dm<sup>3</sup>, measured at STP.</p>
      stem: "<p>마그네슘 리본 0.486 g이 과량의 묽은 염산과 완전히 반응해요.</p><p><span class=\"chem\">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span></p><p>STP에서 측정한, 생기는 수소의 부피를 dm<sup>3</sup> 단위로 계산하시오.</p>",
      hints: [
        // EN: Find the amount of Mg using M = 24.31 g mol<sup>−1</sup>.
        "M = 24.31 g mol<sup>−1</sup>을 써서 Mg의 양을 구하세요.",
        // EN: 1 mol of Mg gives 1 mol of H<sub>2</sub>. The molar volume at STP is 22.7 dm<sup>3</sup> mol<sup>−1</sup>.
        "Mg 1 mol에서 H<sub>2</sub> 1 mol이 생겨요. STP에서 몰 부피는 22.7 dm<sup>3</sup> mol<sup>−1</sup>이에요.",
      ],
      // EN: <div class="worked__math"><i>n</i>(Mg) = 0.486 g / 24.31 g mol<sup>−1</sup> = 0.019992 mol</div><div class="worked__math"><i>n</i>(H<sub>2</sub>) = <i>n</i>(Mg) = 0.019992 mol</div><div class="worked__math"><i>V</i> = 0.019992 mol × 22.7 dm<sup>3</sup> mol<sup>−1</sup> = <b>0.454 dm<sup>3</sup></b></div>
      solution: "<div class=\"worked__math\"><i>n</i>(Mg) = 0.486 g / 24.31 g mol<sup>−1</sup> = 0.019992 mol</div><div class=\"worked__math\"><i>n</i>(H<sub>2</sub>) = <i>n</i>(Mg) = 0.019992 mol</div><div class=\"worked__math\"><i>V</i> = 0.019992 mol × 22.7 dm<sup>3</sup> mol<sup>−1</sup> = <b>0.454 dm<sup>3</sup></b></div>",
    },

    // ── r3-2-q025 · mcq · exam · SL · Reactivity 3.2.4 · 1 mark
    "r3-2-q025": {
      // EN: <p>Which is the ionic equation for the reaction of aluminium with dilute hydrochloric acid?</p>
      stem: "<p>알루미늄과 묽은 염산의 반응을 나타낸 이온 반응식은 어느 것인가요?</p>",
      options: [
        // EN: <span class="chem">Al + 3H+ -> Al^3+ + 3H</span>
        "<span class=\"chem\">Al + 3H+ -> Al^3+ + 3H</span>",
        // EN: <span class="chem">Al + 2H+ -> Al^2+ + H2</span>
        "<span class=\"chem\">Al + 2H+ -> Al^2+ + H2</span>",
        // EN: <span class="chem">2Al + 6H+ -> 2Al^3+ + 3H2</span>
        "<span class=\"chem\">2Al + 6H+ -> 2Al^3+ + 3H2</span>",
        // EN: <span class="chem">2Al + 6HCl -> 2AlCl3 + 3H2</span>
        "<span class=\"chem\">2Al + 6HCl -> 2AlCl3 + 3H2</span>",
      ],
      hints: [
        // EN: Aluminium forms Al<sup>3+</sup>. Chloride ions do not change, so leave them out.
        "알루미늄은 Al<sup>3+</sup>을 만들어요. 염화 이온은 변하지 않으므로 빼세요.",
      ],
      // EN: <p>Each Al loses 3 electrons and each H<sub>2</sub> needs 2. So 2Al (6 e<sup>−</sup>) reduce 6H<sup>+</sup> to 3H<sub>2</sub>: <span class="chem">2Al + 6H+ -> 2Al^3+ + 3H2</span>. Cl<sup>−</sup> is a spectator ion.</p>
      solution: "<p>Al 하나는 전자 3개를 잃고, H<sub>2</sub> 하나에는 전자 2개가 필요해요. 그래서 2Al(6 e<sup>−</sup>)이 6H<sup>+</sup>를 3H<sub>2</sub>로 환원시켜요: <span class=\"chem\">2Al + 6H+ -> 2Al^3+ + 3H2</span>. Cl<sup>−</sup>는 구경꾼 이온이에요.</p>",
      misconception: {
        // EN (option A): Hydrogen is released as H<sub>2</sub> molecules, not as separate atoms.
        "0": "수소는 낱개의 원자가 아니라 H<sub>2</sub> 분자로 나와요.",
        // EN (option B): Aluminium is in group 13 and forms Al<sup>3+</sup> ions, not Al<sup>2+</sup>.
        "1": "알루미늄은 13족이고 Al<sup>2+</sup>이 아니라 Al<sup>3+</sup> 이온을 만들어요.",
        // EN (option D): This is balanced, but it is the full equation. An ionic equation leaves out the spectator Cl<sup>−</sup> ions.
        "3": "균형은 맞지만 전체 반응식이에요. 이온 반응식에서는 구경꾼 이온인 Cl<sup>−</sup> 이온을 빼요.",
      },
    },

    // ── r3-2-q026 · mcq · exam · SL · Reactivity 3.2.5 · 1 mark
    "r3-2-q026": {
      // EN: <p>What are the signs of the anode in a voltaic cell and in an electrolytic cell?</p>
      stem: "<p>볼타 전지와 전해 전지에서 애노드의 부호는 각각 무엇인가요?</p>",
      options: [
        // EN: voltaic: positive; electrolytic: negative
        "볼타 전지: 양극, 전해 전지: 음극",
        // EN: voltaic: negative; electrolytic: positive
        "볼타 전지: 음극, 전해 전지: 양극",
        // EN: negative in both
        "둘 다 음극",
        // EN: positive in both
        "둘 다 양극",
      ],
      hints: [
        // EN: In both cells the anode is where oxidation happens. In which cell does the anode push electrons out, and in which is electron removal forced by the power supply?
        "두 전지에서 모두 애노드는 산화가 일어나는 곳이에요. 어느 전지에서 애노드가 전자를 밀어내고, 어느 전지에서 전원 장치가 억지로 전자를 빼앗을까요?",
      ],
      // EN: <p>Voltaic: oxidation at the anode releases electrons into the wire, so it is <strong>negative</strong>. Electrolytic: the power supply pulls electrons away from the anode, which is connected to the positive terminal, so it is <strong>positive</strong>.</p>
      solution: "<p>볼타 전지: 애노드에서 일어나는 산화가 도선으로 전자를 내놓으므로 <strong>음극</strong>이에요. 전해 전지: 전원 장치가 애노드에서 전자를 끌어내며, 애노드가 전원의 양극 단자에 연결되므로 <strong>양극</strong>이에요.</p>",
      misconception: {
        // EN (option A): This is the wrong way round. In a voltaic cell the anode releases electrons into the wire, so it is negative.
        "0": "반대로 알고 있어요. 볼타 전지에서 애노드는 도선으로 전자를 내놓으므로 음극이에요.",
        // EN (option C): In an electrolytic cell the anode is connected to the positive terminal of the supply, to pull electrons from the anions.
        "2": "전해 전지에서 애노드는 음이온에서 전자를 끌어내기 위해 전원의 양극 단자에 연결돼요.",
        // EN (option D): In a voltaic cell, oxidation at the anode pushes electrons out into the wire, making it the negative electrode.
        "3": "볼타 전지에서는 애노드의 산화가 전자를 도선으로 밀어내므로 음극이에요.",
      },
    },

    // ── r3-2-q027 · multi · exam · SL · Reactivity 3.2.6 · 2 marks
    "r3-2-q027": {
      // EN: <p>A voltaic cell is made from a nickel electrode in <span class="chem">Ni^2+(aq)</span> and a silver electrode in <span class="chem">Ag+(aq)</span>, joined by a wire and a salt bridge of <span class="chem">KNO3(aq)</span>. Nickel is above silver in the activity series. Which statements are correct? Select all that apply.</p>
      stem: "<p><span class=\"chem\">Ni^2+(aq)</span> 속의 니켈 전극과 <span class=\"chem\">Ag+(aq)</span> 속의 은 전극을 도선과 <span class=\"chem\">KNO3(aq)</span> 염다리로 연결해 볼타 전지를 만들었어요. 니켈은 반응성 계열에서 은보다 위에 있어요. 옳은 설명은 어느 것인가요? 해당하는 것을 모두 고르세요.</p>",
      options: [
        // EN: Nickel is the anode.
        "니켈이 애노드이다.",
        // EN: Electrons flow from the silver electrode to the nickel electrode in the wire.
        "도선에서 전자는 은 전극에서 니켈 전극으로 흐른다.",
        // EN: The mass of the silver electrode increases.
        "은 전극의 질량이 증가한다.",
        // EN: Nitrate ions in the salt bridge move towards the nickel half-cell.
        "염다리의 질산 이온은 니켈 반쪽 전지 쪽으로 이동한다.",
        // EN: Silver ions are oxidized.
        "은 이온이 산화된다.",
      ],
      hints: [
        // EN: The more reactive metal is oxidized and is the anode.
        "반응성이 더 큰 금속이 산화되며 애노드예요.",
        // EN: Positive Ni<sup>2+</sup> ions build up in the anode compartment. Which ions from the salt bridge balance them?
        "애노드 쪽에는 양(+)전하를 띤 Ni<sup>2+</sup> 이온이 쌓여요. 염다리의 어떤 이온이 이를 상쇄할까요?",
      ],
      // EN: <p>Ni is more reactive, so it is oxidized at the anode: <span class="chem">Ni -> Ni^2+ + 2e-</span>. Electrons flow through the wire to silver, where <span class="chem">Ag+ + e- -> Ag</span> deposits silver, so its mass increases. NO<sub>3</sub><sup>−</sup> ions move towards the nickel half-cell to balance the new Ni<sup>2+</sup> ions.</p>
      solution: "<p>Ni이 더 반응성이 크므로 애노드에서 산화돼요: <span class=\"chem\">Ni -> Ni^2+ + 2e-</span>. 전자는 도선을 통해 은으로 흐르고, 은에서 <span class=\"chem\">Ag+ + e- -> Ag</span>로 은이 석출되므로 질량이 증가해요. NO<sub>3</sub><sup>−</sup> 이온은 새로 생긴 Ni<sup>2+</sup> 이온의 전하를 상쇄하려고 니켈 반쪽 전지 쪽으로 이동해요.</p>",
      misconception: {
        // EN (option B): Nickel is oxidized and releases electrons, so electrons flow from nickel to silver.
        "1": "니켈이 산화되어 전자를 내놓으므로 전자는 니켈에서 은으로 흘러요.",
        // EN (option E): Silver ions gain electrons: Ag<sup>+</sup> + e<sup>−</sup> → Ag. That is reduction.
        "4": "은 이온은 전자를 얻어요: Ag<sup>+</sup> + e<sup>−</sup> → Ag. 이것은 환원이에요.",
      },
    },

    // ── r3-2-q028 · short · exam · SL · Reactivity 3.2.6 · 4 marks
    "r3-2-q028": {
      // EN: <p>A voltaic cell is made from a zinc electrode in zinc sulfate solution and a copper electrode in copper(II) sulfate solution, joined by a wire and a salt bridge.</p><p>(a) Write the half-equation at each electrode. [2]</p><p>(b) State the direction of electron flow in the wire. [1]</p><p>(c) State the purpose of the salt bridge. [1]</p>
      stem: "<p>황산 아연 용액 속의 아연 전극과 황산 구리(II) 용액 속의 구리 전극을 도선과 염다리로 연결해 볼타 전지를 만들었어요.</p><p>(a) 각 전극에서의 반쪽 반응식을 쓰시오 (write). [2]</p><p>(b) 도선에서 전자가 흐르는 방향을 쓰시오 (state). [1]</p><p>(c) 염다리의 역할을 쓰시오 (state). [1]</p>",
      hints: [
        // EN: Zinc is above copper in the activity series.
        "아연은 반응성 계열에서 구리보다 위에 있어요.",
        // EN: Electrons cannot pass through solutions. So what moves in the salt bridge?
        "전자는 용액을 지나갈 수 없어요. 그러면 염다리에서는 무엇이 움직일까요?",
      ],
      // EN: <p>Zinc is more reactive, so it is oxidized (anode, negative). Copper(II) ions are reduced at the copper cathode. Electrons travel in the wire from zinc to copper. The salt bridge allows ions (not electrons) to move, completing the circuit and balancing the charges in the two solutions.</p>
      solution: "<p>아연이 더 반응성이 크므로 산화돼요(애노드, 음극). 구리(II) 이온은 구리 캐소드에서 환원돼요. 전자는 도선을 따라 아연에서 구리로 이동해요. 염다리는 (전자가 아니라) 이온이 움직이게 해서 회로를 완성하고 두 용액의 전하를 상쇄해요.</p>",
      // EN: <p>(a) Anode (zinc): <span class="chem">Zn -> Zn^2+ + 2e-</span>. Cathode (copper): <span class="chem">Cu^2+ + 2e- -> Cu</span>.</p><p>(b) From the zinc electrode to the copper electrode.</p><p>(c) It lets ions move between the half-cells, which completes the circuit and keeps each solution electrically neutral.</p>
      answer: "<p>(a) 애노드(아연): <span class=\"chem\">Zn -> Zn^2+ + 2e-</span>. 캐소드(구리): <span class=\"chem\">Cu^2+ + 2e- -> Cu</span>.</p><p>(b) 아연 전극에서 구리 전극으로.</p><p>(c) 반쪽 전지 사이에서 이온이 움직이게 해서 회로를 완성하고 각 용액을 전기적으로 중성으로 유지해요.</p>",
      markscheme: [
        // EN: Zn → Zn<sup>2+</sup> + 2e<sup>−</sup> at the zinc electrode (anode).
        "아연 전극(애노드)에서 Zn → Zn<sup>2+</sup> + 2e<sup>−</sup>.",
        // EN: Cu<sup>2+</sup> + 2e<sup>−</sup> → Cu at the copper electrode (cathode).
        "구리 전극(캐소드)에서 Cu<sup>2+</sup> + 2e<sup>−</sup> → Cu.",
        // EN: Electrons flow from Zn to Cu through the wire.
        "전자는 도선을 통해 Zn에서 Cu로 흐른다.",
        // EN: Salt bridge: allows ions to flow / completes the circuit / maintains electrical neutrality of the solutions.
        "염다리: 이온이 흐르게 한다 / 회로를 완성한다 / 용액의 전기적 중성을 유지한다.",
      ],
    },

    // ── r3-2-q029 · short · exam · SL · Reactivity 3.2.7 · 2 marks
    "r3-2-q029": {
      // EN: <p>In a lead–acid battery, one electrode reaction during discharge is:</p><p><span class="chem">Pb(s) + SO4^2-(aq) -> PbSO4(s) + 2e-</span></p><p>Deduce the equation for the reaction at this electrode when the battery is being charged, and state whether it is now the anode or the cathode.</p>
      stem: "<p>납축전지에서 방전할 때 한 전극의 반응은 다음과 같아요.</p><p><span class=\"chem\">Pb(s) + SO4^2-(aq) -> PbSO4(s) + 2e-</span></p><p>배터리를 충전할 때 이 전극에서의 반응식을 추론하고 (deduce), 이 전극이 이제 애노드인지 캐소드인지 쓰시오 (state).</p>",
      hints: [
        // EN: Charging reverses each electrode reaction.
        "충전하면 각 전극 반응이 거꾸로 일어나요.",
        // EN: Electrons are now gained at this electrode. What is that process called?
        "이제 이 전극에서는 전자를 얻어요. 그 과정을 무엇이라고 할까요?",
      ],
      // EN: <p>Charging forces the discharge reactions to run backwards using electrical energy. The oxidation of Pb becomes the reduction of PbSO<sub>4</sub>: <span class="chem">PbSO4 + 2e- -> Pb + SO4^2-</span>. Reduction happens at the cathode, so this electrode, the anode during discharge, is the cathode during charging.</p>
      solution: "<p>충전은 전기 에너지를 이용해 방전 반응이 거꾸로 일어나게 해요. Pb의 산화가 PbSO<sub>4</sub>의 환원이 돼요: <span class=\"chem\">PbSO4 + 2e- -> Pb + SO4^2-</span>. 환원은 캐소드에서 일어나므로, 방전할 때 애노드였던 이 전극은 충전할 때 캐소드예요.</p>",
      // EN: <p><span class="chem">PbSO4(s) + 2e- -> Pb(s) + SO4^2-(aq)</span>. This is a reduction, so during charging this electrode is the <strong>cathode</strong>.</p>
      answer: "<p><span class=\"chem\">PbSO4(s) + 2e- -> Pb(s) + SO4^2-(aq)</span>. 환원이므로 충전할 때 이 전극은 <strong>캐소드</strong>예요.</p>",
      markscheme: [
        // EN: The equation reversed: PbSO<sub>4</sub> + 2e<sup>−</sup> → Pb + SO<sub>4</sub><sup>2−</sup>.
        "반응식을 거꾸로 쓴다: PbSO<sub>4</sub> + 2e<sup>−</sup> → Pb + SO<sub>4</sub><sup>2−</sup>.",
        // EN: Cathode, because reduction now takes place there.
        "캐소드. 이제 그곳에서 환원이 일어나기 때문이다.",
      ],
    },

    // ── r3-2-q030 · mcq · exam · SL · Reactivity 3.2.7 · 1 mark
    "r3-2-q030": {
      // EN: <p>What is an advantage of a secondary (rechargeable) cell compared with a primary cell?</p>
      stem: "<p>1차 전지와 비교할 때 2차 전지(충전식 전지)의 장점은 무엇인가요?</p>",
      options: [
        // EN: It produces electricity without a chemical reaction.
        "화학 반응 없이 전기를 만든다.",
        // EN: It never needs to be replaced.
        "교체할 필요가 전혀 없다.",
        // EN: It can be recharged and used many times, so fewer cells are thrown away.
        "충전해서 여러 번 쓸 수 있어, 버려지는 전지가 적다.",
        // EN: It runs for as long as fuel is supplied to it.
        "연료를 공급하는 동안 계속 작동한다.",
      ],
      hints: [
        // EN: What does "rechargeable" let you do?
        "“충전식”이면 무엇을 할 수 있을까요?",
      ],
      // EN: <p>A secondary cell’s reactions can be reversed by applying electrical energy, so it is <strong>recharged and reused</strong>. That means less waste and lower long-term cost, although it usually costs more to buy and its capacity falls with use.</p>
      solution: "<p>2차 전지의 반응은 전기 에너지를 가해 거꾸로 되돌릴 수 있으므로 <strong>충전해서 다시 쓸 수 있어요</strong>. 그래서 쓰레기가 적고 장기적인 비용이 낮아요. 다만 보통 구입 가격이 더 비싸고 사용할수록 용량이 줄어요.</p>",
      misconception: {
        // EN (option A): Every cell, primary or secondary, produces electricity from a redox reaction.
        "0": "1차 전지든 2차 전지든 모든 전지는 산화 환원 반응으로 전기를 만들어요.",
        // EN (option B): A secondary cell can be recharged many times, but its performance falls over many cycles and it is eventually replaced.
        "1": "2차 전지는 여러 번 충전할 수 있지만 여러 번 반복하면 성능이 떨어지고 결국 교체해야 해요.",
        // EN (option D): That describes a fuel cell, which uses a continuous supply of fuel.
        "3": "그것은 연료를 계속 공급받는 연료 전지에 대한 설명이에요.",
      },
    },

    // ── r3-2-q031 · mcq · exam · SL · Reactivity 3.2.8 · 1 mark
    "r3-2-q031": {
      // EN: <p>Why does molten sodium chloride conduct electricity although solid sodium chloride does not?</p>
      stem: "<p>고체 염화 나트륨은 전기가 통하지 않는데 용융 염화 나트륨은 왜 전기가 통하나요?</p>",
      options: [
        // EN: In the molten salt the electrons are free to move.
        "용융 상태에서는 전자가 자유롭게 움직일 수 있다.",
        // EN: Melting breaks the molecules into ions.
        "녹으면 분자가 이온으로 나뉜다.",
        // EN: The solid contains no ions.
        "고체에는 이온이 들어 있지 않다.",
        // EN: In the molten salt the ions are free to move.
        "용융 상태에서는 이온이 자유롭게 움직일 수 있다.",
      ],
      hints: [
        // EN: What carries the charge in the melt? What stops it moving in the solid?
        "녹은 상태에서는 무엇이 전하를 운반할까요? 고체에서는 무엇이 그것을 막을까요?",
      ],
      // EN: <p>Both the solid and the melt are made of Na<sup>+</sup> and Cl<sup>−</sup> ions. In the solid they are fixed in the lattice. In the melt the <strong>ions are mobile</strong>, so they move to the electrodes and carry the current.</p>
      solution: "<p>고체와 용융 상태 모두 Na<sup>+</sup> 이온과 Cl<sup>−</sup> 이온으로 이루어져 있어요. 고체에서는 이온이 격자에 고정돼 있어요. 용융 상태에서는 <strong>이온이 움직일 수 있어서</strong> 전극으로 이동해 전류를 운반해요.</p>",
      misconception: {
        // EN (option A): Electrons do not travel through the melt. The current in a molten salt is carried by moving ions.
        "0": "전자는 용융 상태의 염 속을 지나가지 않아요. 용융 염에서 전류는 움직이는 이온이 운반해요.",
        // EN (option B): Sodium chloride is ionic in the solid too. It has no molecules; melting only lets the ions move.
        "1": "염화 나트륨은 고체에서도 이온 결합 물질이에요. 분자가 없어요. 녹으면 이온이 움직일 수 있게 될 뿐이에요.",
        // EN (option C): Solid sodium chloride is made of ions, but they are held in fixed positions in the lattice.
        "2": "고체 염화 나트륨도 이온으로 이루어져 있지만, 이온이 격자의 고정된 자리에 붙잡혀 있어요.",
      },
    },

    // ── r3-2-q032 · short · exam · SL · Reactivity 3.2.8 · 3 marks
    "r3-2-q032": {
      // EN: <p>Molten lead(II) bromide is electrolysed using graphite electrodes.</p><p>Write the half-equation at each electrode and state which electrode is connected to the negative terminal of the power supply.</p>
      stem: "<p>용융 브로민화 납(II)을 흑연 전극으로 전기 분해해요.</p><p>각 전극에서의 반쪽 반응식을 쓰고, 전원 장치의 음극 단자에 연결된 전극이 어느 것인지 쓰시오 (state).</p>",
      hints: [
        // EN: Positive ions go to the negative electrode.
        "양이온은 음극으로 가요.",
        // EN: Bromine is diatomic.
        "브로민은 이원자 분자예요.",
      ],
      // EN: <p>Pb<sup>2+</sup> ions move to the negative electrode (cathode) and are reduced to molten lead. Br<sup>−</sup> ions move to the positive electrode (anode) and are oxidized to bromine, seen as brown vapour.</p>
      solution: "<p>Pb<sup>2+</sup> 이온은 음극(캐소드)으로 이동해 용융 납으로 환원돼요. Br<sup>−</sup> 이온은 양극(애노드)으로 이동해 브로민으로 산화되고, 갈색 증기로 보여요.</p>",
      // EN: <p>Cathode: <span class="chem">Pb^2+ + 2e- -> Pb</span>. Anode: <span class="chem">2Br- -> Br2 + 2e-</span>. The cathode is connected to the negative terminal.</p>
      answer: "<p>캐소드: <span class=\"chem\">Pb^2+ + 2e- -> Pb</span>. 애노드: <span class=\"chem\">2Br- -> Br2 + 2e-</span>. 캐소드가 음극 단자에 연결돼요.</p>",
      markscheme: [
        // EN: Cathode: Pb<sup>2+</sup> + 2e<sup>−</sup> → Pb.
        "캐소드: Pb<sup>2+</sup> + 2e<sup>−</sup> → Pb.",
        // EN: Anode: 2Br<sup>−</sup> → Br<sub>2</sub> + 2e<sup>−</sup> (accept Br<sup>−</sup> → ½Br<sub>2</sub> + e<sup>−</sup>).
        "애노드: 2Br<sup>−</sup> → Br<sub>2</sub> + 2e<sup>−</sup> (Br<sup>−</sup> → ½Br<sub>2</sub> + e<sup>−</sup>도 인정).",
        // EN: The cathode (where lead forms) is negative.
        "캐소드(납이 생기는 곳)가 음극이다.",
      ],
    },

    // ── r3-2-q033 · mcq · exam · SL · Reactivity 3.2.9 · 1 mark
    "r3-2-q033": {
      // EN: <p>Which method gives the best yield of ethanal from ethanol?</p>
      stem: "<p>ethanol에서 ethanal을 가장 많이 얻을 수 있는 방법은 어느 것인가요?</p>",
      options: [
        // EN: Warm with acidified potassium dichromate(VI) and distil off the product as it forms.
        "산성화한 다이크로뮴산 포타슘(VI)과 함께 약하게 가열하고, 생성물을 생기는 대로 증류해 낸다.",
        // EN: Heat with acidified potassium dichromate(VI) under reflux.
        "산성화한 다이크로뮴산 포타슘(VI)과 함께 환류 가열한다.",
        // EN: Heat with hydrogen and a nickel catalyst.
        "수소와 니켈 촉매와 함께 가열한다.",
        // EN: Heat under reflux with excess oxidizing agent, then distil.
        "과량의 산화제와 함께 환류 가열한 다음 증류한다.",
      ],
      hints: [
        // EN: Ethanal can be oxidized further. How do you stop that from happening?
        "Ethanal은 더 산화될 수 있어요. 이를 어떻게 막을 수 있을까요?",
      ],
      // EN: <p>Ethanal (boiling point 20 °C) is more volatile than ethanol. If it is <strong>distilled off as soon as it forms</strong>, it leaves the oxidizing mixture before it can be oxidized to ethanoic acid.</p>
      solution: "<p>Ethanal(끓는점 20 °C)은 ethanol보다 휘발성이 커요. <strong>생기자마자 증류해 내면</strong> 산화 혼합물에서 빠져나가므로 ethanoic acid로 산화되지 않아요.</p>",
      misconception: {
        // EN (option B): Under reflux the ethanal stays in the flask and is oxidized further to ethanoic acid.
        "1": "환류하면 ethanal이 플라스크에 남아 ethanoic acid로 더 산화돼요.",
        // EN (option C): Hydrogen and nickel bring about reduction (hydrogenation), not oxidation.
        "2": "수소와 니켈은 산화가 아니라 환원(수소 첨가 반응)을 일으켜요.",
        // EN (option D): Reflux with excess oxidizing agent converts ethanol all the way to ethanoic acid before you distil.
        "3": "과량의 산화제와 환류하면 증류하기 전에 ethanol이 ethanoic acid까지 완전히 산화돼요.",
      },
    },

    // ── r3-2-q034 · short · exam · SL · Reactivity 3.2.9 · 3 marks
    "r3-2-q034": {
      // EN: <p>Butan-1-ol is heated under reflux with excess acidified potassium dichromate(VI).</p><p>Write equations, using [O] for the oxidizing agent, for the two steps of the oxidation, and name the final organic product.</p>
      stem: "<p>Butan-1-ol을 과량의 산성화한 다이크로뮴산 포타슘(VI)과 함께 환류 가열해요.</p><p>산화제를 [O]로 써서 산화의 두 단계 반응식을 쓰고, 최종 유기 생성물의 이름을 쓰시오.</p>",
      hints: [
        // EN: A primary alcohol is oxidized first to an aldehyde, then to a carboxylic acid.
        "1차 알코올은 먼저 알데하이드로, 그다음 카복실산으로 산화돼요.",
        // EN: The first step removes two H atoms, which end up in water. The second adds one O atom.
        "1단계에서는 H 원자 2개가 떨어져 나와 물이 돼요. 2단계에서는 O 원자 하나가 더해져요.",
      ],
      // EN: <p>Butan-1-ol is primary. Under reflux the intermediate butanal stays in the flask and is oxidized further. The final product is <strong>butanoic acid</strong>. Overall: <span class="chem">CH3CH2CH2CH2OH + 2[O] -> CH3CH2CH2COOH + H2O</span>. The orange dichromate turns green.</p>
      solution: "<p>Butan-1-ol은 1차 알코올이에요. 환류하면 중간 생성물인 butanal이 플라스크에 남아 더 산화돼요. 최종 생성물은 <strong>butanoic acid</strong>예요. 전체: <span class=\"chem\">CH3CH2CH2CH2OH + 2[O] -> CH3CH2CH2COOH + H2O</span>. 주황색 다이크로뮴산 이온이 초록색으로 변해요.</p>",
      // EN: <p><span class="chem">CH3CH2CH2CH2OH + [O] -> CH3CH2CH2CHO + H2O</span></p><p><span class="chem">CH3CH2CH2CHO + [O] -> CH3CH2CH2COOH</span></p><p>Final product: butanoic acid.</p>
      answer: "<p><span class=\"chem\">CH3CH2CH2CH2OH + [O] -> CH3CH2CH2CHO + H2O</span></p><p><span class=\"chem\">CH3CH2CH2CHO + [O] -> CH3CH2CH2COOH</span></p><p>최종 생성물: butanoic acid.</p>",
      markscheme: [
        // EN: Step 1: butan-1-ol + [O] → butanal + H<sub>2</sub>O, balanced.
        "1단계: butan-1-ol + [O] → butanal + H<sub>2</sub>O, 균형이 맞다.",
        // EN: Step 2: butanal + [O] → butanoic acid, balanced.
        "2단계: butanal + [O] → butanoic acid, 균형이 맞다.",
        // EN: Final product named: butanoic acid.
        "최종 생성물의 이름을 쓴다: butanoic acid.",
      ],
    },

    // ── r3-2-q035 · numeric · exam · SL · Reactivity 3.2.11 · 2 marks
    "r3-2-q035": {
      // EN: <p>0.150 mol of propyne, <span class="chem">CH3C≡CH</span>, is completely hydrogenated to propane. Calculate the volume of hydrogen needed, in dm<sup>3</sup>, at STP.</p>
      stem: "<p>프로파인 <span class=\"chem\">CH3C≡CH</span> 0.150 mol을 완전히 수소 첨가해 propane으로 만들어요. STP에서 필요한 수소의 부피를 dm<sup>3</sup> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: A triple bond contains two π bonds. How many moles of H<sub>2</sub> does one mole of an alkyne need to become an alkane?
        "삼중 결합에는 π 결합이 2개 있어요. 알카인 1 mol이 알케인이 되려면 H<sub>2</sub>가 몇 mol 필요할까요?",
        // EN: Use V = n × 22.7 dm<sup>3</sup> mol<sup>−1</sup>.
        "V = n × 22.7 dm<sup>3</sup> mol<sup>−1</sup>을 이용하세요.",
      ],
      // EN: <div class="worked__math">CH<sub>3</sub>C≡CH + 2H<sub>2</sub> → CH<sub>3</sub>CH<sub>2</sub>CH<sub>3</sub></div><div class="worked__math"><i>n</i>(H<sub>2</sub>) = 2 × 0.150 mol = 0.300 mol</div><div class="worked__math"><i>V</i> = 0.300 mol × 22.7 dm<sup>3</sup> mol<sup>−1</sup> = <b>6.81 dm<sup>3</sup></b></div>
      solution: "<div class=\"worked__math\">CH<sub>3</sub>C≡CH + 2H<sub>2</sub> → CH<sub>3</sub>CH<sub>2</sub>CH<sub>3</sub></div><div class=\"worked__math\"><i>n</i>(H<sub>2</sub>) = 2 × 0.150 mol = 0.300 mol</div><div class=\"worked__math\"><i>V</i> = 0.300 mol × 22.7 dm<sup>3</sup> mol<sup>−1</sup> = <b>6.81 dm<sup>3</sup></b></div>",
    },

    // ── r3-2-q036 · order · exam · SL · Reactivity 3.2.3 · 2 marks
    "r3-2-q036": {
      // EN: <p>A student tested four metals, P, Q, R and S, with solutions of each other’s ions:</p><ul><li>R displaced P from a solution of P ions.</li><li>P displaced Q from a solution of Q ions.</li><li>Q displaced S from a solution of S ions.</li><li>S did not displace any of the others.</li></ul><p>Put the metals in order of reactivity, most reactive first.</p>
      stem: "<p>한 학생이 금속 네 가지 P, Q, R, S를 서로의 이온 용액으로 실험했어요.</p><ul><li>R이 P 이온 용액에서 P를 치환했다.</li><li>P가 Q 이온 용액에서 Q를 치환했다.</li><li>Q가 S 이온 용액에서 S를 치환했다.</li><li>S는 다른 금속을 하나도 치환하지 못했다.</li></ul><p>금속을 반응성이 큰 것부터 순서대로 놓으세요.</p>",
      options: [
        // EN: R
        "R",
        // EN: P
        "P",
        // EN: Q
        "Q",
        // EN: S
        "S",
      ],
      hints: [
        // EN: A metal that displaces another is more reactive than it.
        "다른 금속을 치환하는 금속은 그 금속보다 반응성이 커요.",
        // EN: Chain the results: R &gt; P, P &gt; Q, Q &gt; S.
        "결과를 이어 보세요: R &gt; P, P &gt; Q, Q &gt; S.",
      ],
      // EN: <p>R &gt; P (R displaces P), P &gt; Q and Q &gt; S. So the order is <strong>R, P, Q, S</strong>.</p>
      solution: "<p>R &gt; P (R이 P를 치환), P &gt; Q, Q &gt; S. 그러므로 순서는 <strong>R, P, Q, S</strong>예요.</p>",
    },

    // ── r3-2-q037 · numeric · challenge · SL · Reactivity 3.2.1 · 1 mark
    "r3-2-q037": {
      // EN: <p>Iodine oxidizes thiosulfate ions, <span class="chem">S2O3^2-</span>, to tetrathionate ions, <span class="chem">S4O6^2-</span>. Deduce the average oxidation state of sulfur in <span class="chem">S4O6^2-</span>. Give the answer as a decimal number with its sign.</p>
      stem: "<p>아이오딘이 싸이오황산 이온 <span class=\"chem\">S2O3^2-</span>을 테트라싸이오네이트 이온 <span class=\"chem\">S4O6^2-</span>으로 산화시켜요. <span class=\"chem\">S4O6^2-</span>에서 황의 평균 산화수를 추론하시오 (deduce). 부호를 붙인 소수로 답하세요.</p>",
      hints: [
        // EN: The oxidation states add up to the charge, −2.
        "산화수의 합은 전하인 −2와 같아요.",
        // EN: 4x + 6(−2) = −2.
        "4x + 6(−2) = −2.",
      ],
      // EN: <div class="worked__math">4<i>x</i> + 6(−2) = −2</div><div class="worked__math">4<i>x</i> = +10</div><div class="worked__math"><i>x</i> = <b>+2.5</b></div><p>A non-integer value is an average: the four sulfur atoms are not all in the same environment. In <span class="chem">S2O3^2-</span> the average is +2, so sulfur is oxidized from +2 to +2.5.</p>
      solution: "<div class=\"worked__math\">4<i>x</i> + 6(−2) = −2</div><div class=\"worked__math\">4<i>x</i> = +10</div><div class=\"worked__math\"><i>x</i> = <b>+2.5</b></div><p>정수가 아닌 값은 평균이에요. 황 원자 4개가 모두 같은 환경에 있지는 않아요. <span class=\"chem\">S2O3^2-</span>에서 평균은 +2이므로 황은 +2에서 +2.5로 산화돼요.</p>",
    },

    // ── r3-2-q038 · order · challenge · SL · Reactivity 3.2.9 · 2 marks
    "r3-2-q038": {
      // EN: <p>Put these one-carbon compounds in order of the oxidation state of the carbon atom, lowest first. (Each step is an oxidation.)</p>
      stem: "<p>탄소가 하나인 다음 화합물을 탄소 원자의 산화수가 낮은 것부터 순서대로 놓으세요. (각 단계는 산화예요.)</p>",
      options: [
        // EN: methane, <span class="chem">CH4</span>
        "methane, <span class=\"chem\">CH4</span>",
        // EN: methanol, <span class="chem">CH3OH</span>
        "methanol, <span class=\"chem\">CH3OH</span>",
        // EN: methanal, <span class="chem">HCHO</span>
        "methanal, <span class=\"chem\">HCHO</span>",
        // EN: methanoic acid, <span class="chem">HCOOH</span>
        "methanoic acid, <span class=\"chem\">HCOOH</span>",
        // EN: carbon dioxide, <span class="chem">CO2</span>
        "이산화 탄소, <span class=\"chem\">CO2</span>",
      ],
      hints: [
        // EN: Use H = +1 and O = −2 and solve for C in each.
        "H = +1, O = −2를 써서 각 화합물에서 C의 산화수를 구하세요.",
        // EN: Each extra O, or each two H atoms removed, raises the carbon by 2.
        "O가 하나 더해지거나 H 원자 2개가 떨어질 때마다 탄소의 산화수가 2씩 올라가요.",
      ],
      // EN: <div class="worked__math">CH<sub>4</sub>: <i>x</i> + 4 = 0, <i>x</i> = −4</div><div class="worked__math">CH<sub>3</sub>OH: <i>x</i> + 4 − 2 = 0, <i>x</i> = −2</div><div class="worked__math">HCHO: <i>x</i> + 2 − 2 = 0, <i>x</i> = 0</div><div class="worked__math">HCOOH: <i>x</i> + 2 − 4 = 0, <i>x</i> = +2</div><div class="worked__math">CO<sub>2</sub>: <i>x</i> − 4 = 0, <i>x</i> = +4</div><p>Alcohol → aldehyde → carboxylic acid is a series of oxidations, which is why these reactions use an oxidizing agent such as acidified dichromate.</p>
      solution: "<div class=\"worked__math\">CH<sub>4</sub>: <i>x</i> + 4 = 0, <i>x</i> = −4</div><div class=\"worked__math\">CH<sub>3</sub>OH: <i>x</i> + 4 − 2 = 0, <i>x</i> = −2</div><div class=\"worked__math\">HCHO: <i>x</i> + 2 − 2 = 0, <i>x</i> = 0</div><div class=\"worked__math\">HCOOH: <i>x</i> + 2 − 4 = 0, <i>x</i> = +2</div><div class=\"worked__math\">CO<sub>2</sub>: <i>x</i> − 4 = 0, <i>x</i> = +4</div><p>알코올 → 알데하이드 → 카복실산은 연속된 산화예요. 그래서 이 반응에는 산성화한 다이크로뮴산 이온 같은 산화제를 써요.</p>",
    },

    // ── r3-2-q039 · short · challenge · SL · Reactivity 3.2.2 · 3 marks
    "r3-2-q039": {
      // EN: <p>In acidic solution, bromate(V) ions, <span class="chem">BrO3-</span>, oxidize iodide ions to iodine and are themselves reduced to bromide ions.</p><p>Deduce the two half-equations and the overall ionic equation.</p>
      stem: "<p>산성 용액에서 브로민산(V) 이온 <span class=\"chem\">BrO3-</span>이 아이오딘화 이온을 아이오딘으로 산화시키고, 자신은 브로민화 이온으로 환원돼요.</p><p>두 반쪽 반응식과 전체 이온 반응식을 추론하시오 (deduce).</p>",
      hints: [
        // EN: Br goes from +5 to −1: that is 6 electrons.
        "Br은 +5에서 −1로 변해요. 전자 6개예요.",
        // EN: Multiply the iodide half-equation by 3.
        "아이오딘화 이온의 반쪽 반응식에 3을 곱하세요.",
      ],
      // EN: <p>Bromate: one Br each side; 3 O need 3H<sub>2</sub>O on the right; 6H<sup>+</sup> on the left; charge −1 + 6 = +5 on the left and −1 on the right, so add 6e<sup>−</sup> to the left. Iodide releases 2e<sup>−</sup> per I<sub>2</sub>, so multiply by 3 and add. Charge check: −1 + 6 − 6 = −1 on the left and −1 on the right.</p>
      solution: "<p>브로민산 이온: 양쪽에 Br이 하나씩 있어요. O 3개에는 오른쪽에 3H<sub>2</sub>O가 필요하고, 왼쪽에 6H<sup>+</sup>가 필요해요. 전하는 왼쪽이 −1 + 6 = +5, 오른쪽이 −1이므로 왼쪽에 6e<sup>−</sup>를 더해요. 아이오딘화 이온은 I<sub>2</sub> 하나당 2e<sup>−</sup>를 내놓으므로 3을 곱해서 더해요. 전하 확인: 왼쪽은 −1 + 6 − 6 = −1, 오른쪽은 −1이에요.</p>",
      // EN: <p>Reduction: <span class="chem">BrO3- + 6H+ + 6e- -> Br- + 3H2O</span></p><p>Oxidation: <span class="chem">2I- -> I2 + 2e-</span></p><p>Overall: <span class="chem">BrO3- + 6H+ + 6I- -> Br- + 3I2 + 3H2O</span></p>
      answer: "<p>환원: <span class=\"chem\">BrO3- + 6H+ + 6e- -> Br- + 3H2O</span></p><p>산화: <span class=\"chem\">2I- -> I2 + 2e-</span></p><p>전체: <span class=\"chem\">BrO3- + 6H+ + 6I- -> Br- + 3I2 + 3H2O</span></p>",
      markscheme: [
        // EN: BrO<sub>3</sub><sup>−</sup> + 6H<sup>+</sup> + 6e<sup>−</sup> → Br<sup>−</sup> + 3H<sub>2</sub>O.
        "BrO<sub>3</sub><sup>−</sup> + 6H<sup>+</sup> + 6e<sup>−</sup> → Br<sup>−</sup> + 3H<sub>2</sub>O.",
        // EN: 2I<sup>−</sup> → I<sub>2</sub> + 2e<sup>−</sup>.
        "2I<sup>−</sup> → I<sub>2</sub> + 2e<sup>−</sup>.",
        // EN: Overall: BrO<sub>3</sub><sup>−</sup> + 6H<sup>+</sup> + 6I<sup>−</sup> → Br<sup>−</sup> + 3I<sub>2</sub> + 3H<sub>2</sub>O.
        "전체: BrO<sub>3</sub><sup>−</sup> + 6H<sup>+</sup> + 6I<sup>−</sup> → Br<sup>−</sup> + 3I<sub>2</sub> + 3H<sub>2</sub>O.",
      ],
    },

    // ── r3-2-q040 · mcq · challenge · SL · Reactivity 3.2.9 · 1 mark
    "r3-2-q040": {
      // EN: <p>Ethanol is oxidized to ethanoic acid by acidified dichromate(VI), which is reduced to <span class="chem">Cr^3+</span>. The half-equations are:</p><p><span class="chem">Cr2O7^2- + 14H+ + 6e- -> 2Cr^3+ + 7H2O</span></p><p><span class="chem">CH3CH2OH + H2O -> CH3COOH + 4H+ + 4e-</span></p><p>What is the mole ratio of dichromate(VI) ions to ethanol in the overall equation?</p>
      stem: "<p>Ethanol은 산성화한 다이크로뮴산(VI)에 의해 ethanoic acid로 산화되고, 다이크로뮴산 이온은 <span class=\"chem\">Cr^3+</span>로 환원돼요. 반쪽 반응식은 다음과 같아요.</p><p><span class=\"chem\">Cr2O7^2- + 14H+ + 6e- -> 2Cr^3+ + 7H2O</span></p><p><span class=\"chem\">CH3CH2OH + H2O -> CH3COOH + 4H+ + 4e-</span></p><p>전체 반응식에서 다이크로뮴산(VI) 이온과 ethanol의 몰비는 얼마인가요?</p>",
      options: [
        // EN: 3 : 2
        "3 : 2",
        // EN: 2 : 3
        "2 : 3",
        // EN: 1 : 1
        "1 : 1",
        // EN: 1 : 3
        "1 : 3",
      ],
      hints: [
        // EN: Find the lowest common multiple of 6 and 4.
        "6과 4의 최소공배수를 구하세요.",
      ],
      // EN: <p>The lowest common multiple of 6 and 4 is 12. So 2Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> accept 12e<sup>−</sup>, and 3CH<sub>3</sub>CH<sub>2</sub>OH release 12e<sup>−</sup>. The ratio is <strong>2 : 3</strong>: <span class="chem">2Cr2O7^2- + 3CH3CH2OH + 16H+ -> 4Cr^3+ + 3CH3COOH + 11H2O</span>.</p>
      solution: "<p>6과 4의 최소공배수는 12예요. 그래서 2Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup>가 12e<sup>−</sup>를 받고 3CH<sub>3</sub>CH<sub>2</sub>OH가 12e<sup>−</sup>를 내놓아요. 비는 <strong>2 : 3</strong>이에요: <span class=\"chem\">2Cr2O7^2- + 3CH3CH2OH + 16H+ -> 4Cr^3+ + 3CH3COOH + 11H2O</span>.</p>",
      misconception: {
        // EN (option A): This is the right pair of numbers the wrong way round. Dichromate takes 6 electrons each and ethanol gives 4, so fewer dichromate ions are needed.
        "0": "알맞은 두 수를 거꾸로 쓴 거예요. 다이크로뮴산 이온은 하나당 전자 6개를 받고 ethanol은 4개를 내놓으므로 다이크로뮴산 이온이 더 적게 필요해요.",
        // EN (option C): The two half-equations transfer different numbers of electrons, 6 and 4, so they cannot combine 1 : 1.
        "2": "두 반쪽 반응식은 이동하는 전자 수가 6개와 4개로 달라서 1 : 1로 합칠 수 없어요.",
        // EN (option D): This is the ratio for an oxidation to ethanal (2 electrons per ethanol). Here ethanol releases 4 electrons.
        "3": "이것은 ethanal로 산화될 때의 비예요(ethanol 하나당 전자 2개). 여기서는 ethanol이 전자 4개를 내놓아요.",
      },
    },

    // ── r3-2-q041 · numeric · challenge · SL · Reactivity 3.2.4 · 3 marks
    "r3-2-q041": {
      // EN: <p>A 2.00 g sample of a powder of zinc and copper is added to excess dilute hydrochloric acid. When the reaction stops, 0.512 dm<sup>3</sup> of hydrogen has been collected, measured at STP. Calculate the percentage by mass of zinc in the powder.</p>
      stem: "<p>아연과 구리의 가루 혼합물 2.00 g을 과량의 묽은 염산에 넣었어요. 반응이 멈췄을 때 STP에서 측정한 수소 0.512 dm<sup>3</sup>가 모였어요. 가루에 든 아연의 질량 백분율을 계산하시오 (calculate).</p>",
      hints: [
        // EN: Only one of the two metals reacts with the acid. Which one?
        "두 금속 중 하나만 산과 반응해요. 어느 것일까요?",
        // EN: Find n(H<sub>2</sub>) using 22.7 dm<sup>3</sup> mol<sup>−1</sup>. Each Zn gives one H<sub>2</sub>.
        "22.7 dm<sup>3</sup> mol<sup>−1</sup>을 써서 n(H<sub>2</sub>)를 구하세요. Zn 하나에서 H<sub>2</sub> 하나가 생겨요.",
      ],
      // EN: <div class="worked__math">Zn + 2HCl → ZnCl<sub>2</sub> + H<sub>2</sub>; copper does not react</div><div class="worked__math"><i>n</i>(H<sub>2</sub>) = 0.512 dm<sup>3</sup> / 22.7 dm<sup>3</sup> mol<sup>−1</sup> = 0.022555 mol = <i>n</i>(Zn)</div><div class="worked__math"><i>m</i>(Zn) = 0.022555 mol × 65.38 g mol<sup>−1</sup> = 1.4747 g</div><div class="worked__math">% Zn = 1.4747 g / 2.00 g × 100 = <b>73.7 %</b></div>
      solution: "<div class=\"worked__math\">Zn + 2HCl → ZnCl<sub>2</sub> + H<sub>2</sub>, 구리는 반응하지 않아요</div><div class=\"worked__math\"><i>n</i>(H<sub>2</sub>) = 0.512 dm<sup>3</sup> / 22.7 dm<sup>3</sup> mol<sup>−1</sup> = 0.022555 mol = <i>n</i>(Zn)</div><div class=\"worked__math\"><i>m</i>(Zn) = 0.022555 mol × 65.38 g mol<sup>−1</sup> = 1.4747 g</div><div class=\"worked__math\">% Zn = 1.4747 g / 2.00 g × 100 = <b>73.7 %</b></div>",
    },

    // ── r3-2-q042 · multi · challenge · SL · Reactivity 3.2.7 · 2 marks
    "r3-2-q042": {
      // EN: <p>Which statements about charging a secondary cell are correct? Select all that apply.</p>
      stem: "<p>2차 전지의 충전에 대한 설명으로 옳은 것은 어느 것인가요? 해당하는 것을 모두 고르세요.</p>",
      options: [
        // EN: The electrode that was the anode during discharge becomes the cathode.
        "방전할 때 애노드였던 전극이 캐소드가 된다.",
        // EN: Charging is non-spontaneous, so it needs an external source of electrical energy.
        "충전은 자발적이지 않으므로 외부 전기 에너지원이 필요하다.",
        // EN: Each electrode reaction runs in the reverse direction to discharge.
        "각 전극 반응이 방전과 반대 방향으로 일어난다.",
        // EN: Charging converts chemical energy into electrical energy.
        "충전은 화학 에너지를 전기 에너지로 바꾼다.",
        // EN: Oxidation still happens at the same electrode as during discharge.
        "산화는 방전할 때와 같은 전극에서 그대로 일어난다.",
      ],
      hints: [
        // EN: During charging, the cell behaves as an electrolytic cell.
        "충전하는 동안 전지는 전해 전지처럼 작동해요.",
      ],
      // EN: <p>Charging reverses both electrode reactions using electrical energy from outside. The electrode that was oxidized during discharge is now reduced, so it becomes the cathode. Electrical energy is stored as chemical energy.</p>
      solution: "<p>충전하면 외부에서 오는 전기 에너지로 두 전극 반응이 모두 거꾸로 일어나요. 방전할 때 산화되던 전극이 이제 환원되므로 캐소드가 돼요. 전기 에너지가 화학 에너지로 저장돼요.</p>",
      misconception: {
        // EN (option D): That describes discharge. Charging stores energy: electrical energy is converted into chemical energy.
        "3": "그것은 방전에 대한 설명이에요. 충전은 에너지를 저장해요. 전기 에너지가 화학 에너지로 바뀌어요.",
        // EN (option E): Every electrode reaction is reversed, so the electrode where oxidation happened now has reduction.
        "4": "모든 전극 반응이 거꾸로 되므로, 산화가 일어나던 전극에서 이제는 환원이 일어나요.",
      },
    },

    // ── r3-2-q043 · short · challenge · SL · Reactivity 3.2.10 · 3 marks
    "r3-2-q043": {
      // EN: <p>X, Y and Z are three isomers with the formula <span class="chem">C4H10O</span>. They are all alcohols.</p><ul><li>X is oxidized by hot acidified dichromate(VI) to <span class="chem">C4H8O</span>, which is not oxidized further, even under reflux. Reducing this product gives back X.</li><li>Y, heated under reflux with the same reagent, gives a carboxylic acid with an unbranched chain.</li><li>Z does not change the colour of the reagent.</li></ul><p>Identify X, Y and Z.</p>
      stem: "<p>X, Y, Z는 화학식이 <span class=\"chem\">C4H10O</span>인 세 가지 이성질체예요. 모두 알코올이에요.</p><ul><li>X는 뜨거운 산성화한 다이크로뮴산(VI)에 의해 <span class=\"chem\">C4H8O</span>으로 산화되고, 이 물질은 환류해도 더 이상 산화되지 않는다. 이 생성물을 환원하면 X가 다시 얻어진다.</li><li>Y는 같은 시약과 함께 환류 가열하면 가지 없는 사슬의 카복실산이 된다.</li><li>Z는 시약의 색을 바꾸지 않는다.</li></ul><p>X, Y, Z를 찾으시오 (identify).</p>",
      hints: [
        // EN: A product that cannot be oxidized further, and that is reduced back to a secondary alcohol, is a ketone.
        "더 이상 산화되지 않고, 환원하면 2차 알코올로 되돌아가는 생성물은 케톤이에요.",
        // EN: Which C<sub>4</sub>H<sub>10</sub>O alcohol has no H atom on the carbon bonded to OH?
        "C<sub>4</sub>H<sub>10</sub>O 알코올 중 OH가 붙은 탄소에 H 원자가 없는 것은 어느 것일까요?",
      ],
      // EN: <p>X gives a ketone (C<sub>4</sub>H<sub>8</sub>O) that cannot be oxidized further, so X is secondary: butan-2-ol. Y gives an unbranched carboxylic acid, so it is the unbranched primary alcohol butan-1-ol. Z does not react, so it is tertiary: 2-methylpropan-2-ol. (The fourth isomer, 2-methylpropan-1-ol, is primary but branched.)</p>
      solution: "<p>X는 더 이상 산화되지 않는 케톤(C<sub>4</sub>H<sub>8</sub>O)을 만들므로 2차 알코올인 butan-2-ol이에요. Y는 가지 없는 카복실산을 만들므로 가지 없는 1차 알코올인 butan-1-ol이에요. Z는 반응하지 않으므로 3차 알코올인 2-methylpropan-2-ol이에요. (네 번째 이성질체인 2-methylpropan-1-ol은 1차 알코올이지만 가지가 있어요.)</p>",
      // EN: <p>X: butan-2-ol, <span class="chem">CH3CH(OH)CH2CH3</span> (a secondary alcohol, oxidized to butanone).</p><p>Y: butan-1-ol, <span class="chem">CH3CH2CH2CH2OH</span> (primary, oxidized to butanoic acid).</p><p>Z: 2-methylpropan-2-ol, <span class="chem">(CH3)3COH</span> (tertiary, not oxidized).</p>
      answer: "<p>X: butan-2-ol, <span class=\"chem\">CH3CH(OH)CH2CH3</span> (2차 알코올, butanone으로 산화돼요).</p><p>Y: butan-1-ol, <span class=\"chem\">CH3CH2CH2CH2OH</span> (1차 알코올, butanoic acid로 산화돼요).</p><p>Z: 2-methylpropan-2-ol, <span class=\"chem\">(CH3)3COH</span> (3차 알코올, 산화되지 않아요).</p>",
      markscheme: [
        // EN: X is butan-2-ol (secondary, gives the ketone butanone).
        "X는 butan-2-ol이다(2차 알코올, 케톤인 butanone이 생긴다).",
        // EN: Y is butan-1-ol (primary, unbranched chain, gives butanoic acid).
        "Y는 butan-1-ol이다(1차 알코올, 가지 없는 사슬, butanoic acid가 생긴다).",
        // EN: Z is 2-methylpropan-2-ol (tertiary: the dichromate stays orange).
        "Z는 2-methylpropan-2-ol이다(3차 알코올: 다이크로뮴산 이온이 주황색 그대로이다).",
      ],
    },

    // ── r3-2-q044 · numeric · challenge · SL · Reactivity 3.2.11 · 2 marks
    "r3-2-q044": {
      // EN: <p>1.00 mol of a mixture of propene and propyne needs exactly 1.35 mol of hydrogen to convert it completely to propane. Calculate the amount, in mol, of propyne in the mixture.</p>
      stem: "<p>propene과 propyne의 혼합물 1.00 mol을 propane으로 완전히 바꾸는 데 수소가 정확히 1.35 mol 필요해요. 혼합물 속 propyne의 양을 mol 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: Propene takes 1 mol of H<sub>2</sub> per mole; propyne takes 2.
        "Propene은 1 mol당 H<sub>2</sub> 1 mol을, propyne은 2 mol을 필요로 해요.",
        // EN: Let the amount of propyne be y. Then 2y + 1(1.00 − y) = 1.35.
        "Propyne의 양을 y라고 해요. 그러면 2y + 1(1.00 − y) = 1.35예요.",
      ],
      // EN: <div class="worked__math">2<i>y</i> + (1.00 − <i>y</i>) = 1.35</div><div class="worked__math"><i>y</i> + 1.00 = 1.35</div><div class="worked__math"><i>y</i> = <b>0.350 mol</b> of propyne</div><p>The mixture contains 0.350 mol of propyne and 0.650 mol of propene.</p>
      solution: "<div class=\"worked__math\">2<i>y</i> + (1.00 − <i>y</i>) = 1.35</div><div class=\"worked__math\"><i>y</i> + 1.00 = 1.35</div><div class=\"worked__math\"><i>y</i> = <b>0.350 mol</b> (propyne)</div><p>혼합물에는 propyne 0.350 mol과 propene 0.650 mol이 들어 있어요.</p>",
    },

    // ── r3-2-q045 · mcq · challenge · SL · Reactivity 3.2.6 · 1 mark
    "r3-2-q045": {
      // EN: <p>A voltaic cell is made from copper in <span class="chem">Cu^2+(aq)</span> and an unknown metal M in a solution of its ions. Electrons flow through the wire from the copper electrode to M. What can be deduced?</p>
      stem: "<p><span class=\"chem\">Cu^2+(aq)</span> 속의 구리와, 자기 이온 용액 속의 미지의 금속 M으로 볼타 전지를 만들었어요. 전자는 도선을 통해 구리 전극에서 M으로 흘러요. 무엇을 추론할 수 있나요?</p>",
      options: [
        // EN: M is more reactive than copper and is the anode.
        "M이 구리보다 반응성이 크고 애노드이다.",
        // EN: M is less reactive than copper and is the cathode.
        "M이 구리보다 반응성이 작고 캐소드이다.",
        // EN: M is the anode, because electrons flow towards it.
        "전자가 M으로 흘러가므로 M이 애노드이다.",
        // EN: Cu<sup>2+</sup> ions are reduced at the copper electrode.
        "구리 전극에서 Cu<sup>2+</sup> 이온이 환원된다.",
      ],
      hints: [
        // EN: Electrons leave the electrode where oxidation happens.
        "전자는 산화가 일어나는 전극에서 나와요.",
      ],
      // EN: <p>Electrons leave copper, so copper is oxidized: copper is the anode and the more reactive metal of the pair. M ions are reduced at M, the cathode. So <strong>M is less reactive than copper</strong>; silver would behave like this.</p>
      solution: "<p>전자가 구리에서 나오므로 구리가 산화돼요. 구리가 애노드이고 둘 중 더 반응성이 큰 금속이에요. M 이온은 캐소드인 M에서 환원돼요. 그러므로 <strong>M은 구리보다 반응성이 작아요</strong>. 은이 이렇게 행동할 거예요.</p>",
      misconception: {
        // EN (option A): Electrons leave the anode. They leave copper here, so copper is the anode and is the more reactive metal.
        "0": "전자는 애노드에서 나와요. 여기서는 구리에서 나오므로 구리가 애노드이고 더 반응성이 큰 금속이에요.",
        // EN (option C): Electrons flow towards the cathode, where they are used in reduction.
        "2": "전자는 환원에 쓰이는 캐소드 쪽으로 흘러요.",
        // EN (option D): Electrons leave the copper electrode, so copper is oxidized there: Cu → Cu<sup>2+</sup> + 2e<sup>−</sup>.
        "3": "전자가 구리 전극에서 나오므로 그곳에서 구리가 산화돼요: Cu → Cu<sup>2+</sup> + 2e<sup>−</sup>.",
      },
    },

    // ── r3-2-q046 · short · challenge · SL · Reactivity 3.2.7 · 3 marks
    "r3-2-q046": {
      // EN: <p>Discuss one advantage and one disadvantage of a hydrogen fuel cell compared with a lithium-ion secondary cell for powering a car, and give one advantage of the secondary cell.</p>
      stem: "<p>자동차의 동력원으로서 수소 연료 전지가 리튬 이온 2차 전지와 비교해 갖는 장점 한 가지와 단점 한 가지를 논의하고 (discuss), 2차 전지의 장점 한 가지를 쓰시오.</p>",
      hints: [
        // EN: A fuel cell uses a continuous supply of fuel. A secondary cell stores its reactants inside and is recharged.
        "연료 전지는 연료를 계속 공급받아요. 2차 전지는 반응물을 안에 저장하고 충전해요.",
      ],
      // EN: <p>Good answers weigh both sides: the fuel cell refuels fast and emits only water, but hydrogen is difficult to store and is mainly made from fossil fuels at present. The secondary cell is recharged from the grid, but recharging is slow and the cell slowly loses capacity.</p>
      solution: "<p>좋은 답은 양쪽을 따져 봐요. 연료 전지는 연료를 빨리 채울 수 있고 물만 내놓지만, 수소는 저장하기 어렵고 현재는 주로 화석 연료로 만들어요. 2차 전지는 전력망에서 충전하지만 충전이 느리고 전지의 용량이 서서히 줄어요.</p>",
      // EN: <p>Fuel cell advantage: it can be refuelled quickly and runs for as long as hydrogen is supplied; its only product is water. Fuel cell disadvantage: hydrogen is hard to store and transport (a flammable gas needing high pressure), and most hydrogen is made from fossil fuels; the catalysts are expensive. Secondary cell advantage: it can be recharged from the electricity grid, with no fuel to store, and the infrastructure already exists.</p>
      answer: "<p>연료 전지의 장점: 연료를 빠르게 채울 수 있고 수소가 공급되는 동안 계속 작동하며, 생성물이 물뿐이에요. 연료 전지의 단점: 수소는 저장하고 운반하기 어렵고(높은 압력이 필요한 가연성 기체예요), 수소 대부분이 화석 연료로 만들어지며, 촉매가 비싸요. 2차 전지의 장점: 전력망의 전기로 충전할 수 있어 연료를 저장할 필요가 없고 기반 시설이 이미 있어요.</p>",
      markscheme: [
        // EN: Fuel cell advantage, e.g. continuous supply / fast refuelling / only water is produced.
        "연료 전지의 장점. 예: 연료를 계속 공급한다 / 빠르게 연료를 채운다 / 물만 생성된다.",
        // EN: Fuel cell disadvantage, e.g. hydrogen storage or transport is difficult / hydrogen often made from fossil fuels / expensive catalyst.
        "연료 전지의 단점. 예: 수소 저장이나 운반이 어렵다 / 수소를 흔히 화석 연료로 만든다 / 촉매가 비싸다.",
        // EN: Secondary cell advantage, e.g. recharged from mains electricity / no fuel storage / widely available charging.
        "2차 전지의 장점. 예: 가정용 전기로 충전한다 / 연료를 저장할 필요가 없다 / 충전소가 널리 있다.",
      ],
    },

    // ── r3-2-q047 · mcq · foundation · SL · Reactivity 3.2.5 · 1 mark
    "r3-2-q047": {
      // EN: <p>A cell is made from a zinc electrode in <span class="chem">Zn^2+(aq)</span> and a copper electrode in <span class="chem">Cu^2+(aq)</span>, joined by a wire and a salt bridge. In which direction do electrons flow?</p>
      stem: "<p><span class=\"chem\">Zn^2+(aq)</span> 속의 아연 전극과 <span class=\"chem\">Cu^2+(aq)</span> 속의 구리 전극을 도선과 염다리로 연결해 전지를 만들었어요. 전자는 어느 방향으로 흐르나요?</p>",
      options: [
        // EN: through the wire, from the copper electrode to the zinc electrode
        "도선을 통해 구리 전극에서 아연 전극으로",
        // EN: through the wire, from the zinc electrode to the copper electrode
        "도선을 통해 아연 전극에서 구리 전극으로",
        // EN: through the salt bridge, from the zinc half-cell to the copper half-cell
        "염다리를 통해 아연 반쪽 전지에서 구리 반쪽 전지로",
        // EN: through the solutions, from the copper half-cell to the zinc half-cell
        "용액을 통해 구리 반쪽 전지에서 아연 반쪽 전지로",
      ],
      hints: [
        // EN: Which metal is higher in the activity series, and so is oxidized?
        "반응성 계열에서 더 위에 있어 산화되는 금속은 어느 것일까요?",
        // EN: Electrons flow in the wire from the anode to the cathode.
        "도선에서 전자는 애노드에서 캐소드로 흘러요.",
      ],
      // EN: <p>Zinc is oxidized: <span class="chem">Zn -> Zn^2+ + 2e-</span>, so zinc is the anode. The electrons travel <strong>through the wire from zinc to copper</strong>, where <span class="chem">Cu^2+ + 2e- -> Cu</span> takes place.</p>
      solution: "<p>아연이 산화돼요: <span class=\"chem\">Zn -> Zn^2+ + 2e-</span>. 그러므로 아연이 애노드예요. 전자는 <strong>도선을 통해 아연에서 구리로</strong> 이동하고, 구리에서 <span class=\"chem\">Cu^2+ + 2e- -> Cu</span>가 일어나요.</p>",
      misconception: {
        // EN (option A): Zinc is the more reactive metal, so it is oxidized: it releases electrons. They leave the zinc electrode.
        "0": "아연이 더 반응성이 큰 금속이므로 산화돼요. 전자를 내놓아요. 전자는 아연 전극에서 나와요.",
        // EN (option C): Electrons do not travel through the salt bridge. Ions carry the current there, and electrons only move in the metal wire.
        "2": "전자는 염다리를 지나가지 않아요. 염다리에서는 이온이 전류를 운반하고, 전자는 금속 도선에서만 움직여요.",
        // EN (option D): Electrons do not travel through solutions. They move in the wire, and the direction is from the metal that is oxidized.
        "3": "전자는 용액을 지나가지 않아요. 전자는 도선에서 움직이고, 방향은 산화되는 금속에서 나가는 쪽이에요.",
      },
    },

    // ── r3-2-q048 · multi · exam · SL · Reactivity 3.2.5 · 1 mark
    "r3-2-q048": {
      // EN: <p>Which statements are true for <strong>both</strong> a voltaic cell and an electrolytic cell? Select all that apply.</p>
      stem: "<p>볼타 전지와 전해 전지 <strong>둘 다</strong>에 해당하는 설명은 어느 것인가요? 해당하는 것을 모두 고르세요.</p>",
      options: [
        // EN: Oxidation takes place at the anode.
        "산화는 애노드에서 일어난다.",
        // EN: Reduction takes place at the cathode.
        "환원은 캐소드에서 일어난다.",
        // EN: In the external circuit, electrons flow from the anode towards the cathode.
        "외부 회로에서 전자는 애노드에서 캐소드 쪽으로 흐른다.",
        // EN: The anode is the negative electrode.
        "애노드는 음극이다.",
        // EN: The overall reaction is spontaneous.
        "전체 반응은 자발적이다.",
      ],
      hints: [
        // EN: The names anode and cathode depend on the process at the electrode. The signs depend on the kind of cell.
        "애노드와 캐소드라는 이름은 전극에서 일어나는 과정에 따라 정해져요. 부호는 전지의 종류에 따라 달라요.",
      ],
      // EN: <p>The anode is always where oxidation happens and the cathode is where reduction happens. In both kinds of cell the electrons leave the anode and arrive at the cathode through the external circuit. The signs of the electrodes and whether the reaction is spontaneous are different.</p>
      solution: "<p>애노드는 항상 산화가 일어나는 곳이고 캐소드는 환원이 일어나는 곳이에요. 두 종류의 전지 모두에서 전자는 외부 회로를 통해 애노드에서 나와 캐소드에 도착해요. 전극의 부호와 반응이 자발적인지 여부는 서로 달라요.</p>",
      misconception: {
        // EN (option D): The anode is negative in a voltaic cell but positive in an electrolytic cell, because it is joined to the positive terminal of the power supply.
        "3": "애노드는 볼타 전지에서는 음극이지만 전해 전지에서는 전원 장치의 양극 단자에 연결되므로 양극이에요.",
        // EN (option E): A voltaic cell uses a spontaneous reaction. An electrolytic cell is driven by a power supply because its reaction is not spontaneous.
        "4": "볼타 전지는 자발적인 반응을 이용해요. 전해 전지는 반응이 자발적이지 않으므로 전원 장치가 반응을 일으켜요.",
      },
    },

    // ── r3-2-q049 · short · exam · SL · Reactivity 3.2.5 · 2 marks
    "r3-2-q049": {
      // EN: <p>A voltaic cell is built from a magnesium electrode in <span class="chem">Mg^2+(aq)</span> and a silver electrode in <span class="chem">Ag+(aq)</span>. Identify the electrode at which reduction takes place, give its sign, and state the direction of electron flow in the external circuit.</p>
      stem: "<p><span class=\"chem\">Mg^2+(aq)</span> 속의 마그네슘 전극과 <span class=\"chem\">Ag+(aq)</span> 속의 은 전극으로 볼타 전지를 만들었어요. 환원이 일어나는 전극을 찾고 (identify), 그 전극의 부호와 외부 회로에서 전자가 흐르는 방향을 쓰시오 (state).</p>",
      hints: [
        // EN: Which metal is more reactive? That one is oxidized, so it is the anode.
        "어느 금속이 더 반응성이 클까요? 그 금속이 산화되므로 애노드예요.",
      ],
      // EN: <p>Magnesium is above silver in the activity series, so Mg is oxidized (anode, negative). Silver ions are reduced at the other electrode (cathode, positive).</p>
      solution: "<p>마그네슘은 반응성 계열에서 은보다 위에 있으므로 Mg이 산화돼요(애노드, 음극). 은 이온은 다른 전극(캐소드, 양극)에서 환원돼요.</p>",
      // EN: <p>Reduction takes place at the silver electrode, <span class="chem">Ag+ + e- -> Ag</span>. It is the cathode and is positive (+). Electrons flow through the external wire from the magnesium electrode (the anode) to the silver electrode.</p>
      answer: "<p>환원은 은 전극에서 일어나요: <span class=\"chem\">Ag+ + e- -> Ag</span>. 이 전극은 캐소드이고 양극(+)이에요. 전자는 외부 도선을 통해 마그네슘 전극(애노드)에서 은 전극으로 흘러요.</p>",
      markscheme: [
        // EN: Silver electrode is where reduction occurs (the cathode), and it is positive.
        "환원이 일어나는 곳(캐소드)은 은 전극이고, 양극이다.",
        // EN: Electrons flow from the magnesium electrode (anode) to the silver electrode (cathode) through the external circuit.
        "전자는 외부 회로를 통해 마그네슘 전극(애노드)에서 은 전극(캐소드)으로 흐른다.",
      ],
    },

    // ── r3-2-q050 · mcq · foundation · SL · Reactivity 3.2.10 · 1 mark
    "r3-2-q050": {
      // EN: <p>Lithium aluminium hydride, <span class="chem">LiAlH4</span>, reduces carbonyl compounds. Which species attacks the partly positive carbon atom of the C=O group?</p>
      stem: "<p>수소화 알루미늄 리튬(lithium aluminium hydride) <span class=\"chem\">LiAlH4</span>은 카보닐 화합물을 환원시켜요. C=O 기의 부분적으로 양(+)전하를 띤 탄소 원자를 공격하는 화학종은 무엇인가요?</p>",
      options: [
        // EN: the hydrogen ion, <span class="chem">H+</span>
        "수소 이온 <span class=\"chem\">H+</span>",
        // EN: the hydroxide ion, <span class="chem">OH-</span>
        "수산화 이온 <span class=\"chem\">OH-</span>",
        // EN: a hydrogen radical, <span class="chem">H•</span>
        "수소 라디칼 <span class=\"chem\">H•</span>",
        // EN: the hydride ion, <span class="chem">H-</span>
        "수소화물 이온 <span class=\"chem\">H-</span>",
      ],
      hints: [
        // EN: The carbon of C=O is δ+. What kind of species is attracted to it?
        "C=O의 탄소는 δ+예요. 어떤 종류의 화학종이 그곳에 끌릴까요?",
      ],
      // EN: <p>The hydride ion, <span class="chem">H-</span>, has a pair of electrons and is attracted to the δ+ carbon. It bonds to carbon. The oxygen then gains an H<sup>+</sup> to form the O–H bond of the alcohol.</p>
      solution: "<p>수소화물 이온 <span class=\"chem\">H-</span>은 전자쌍을 가지고 있어 δ+ 탄소에 끌려요. 탄소와 결합해요. 그다음 산소가 H<sup>+</sup>를 얻어 알코올의 O–H 결합을 이뤄요.</p>",
      misconception: {
        // EN (option A): A positive ion is repelled by the partly positive carbon. The attacking species has a pair of electrons to donate.
        "0": "양이온은 부분적으로 양전하를 띤 탄소와 서로 밀어내요. 공격하는 화학종은 내줄 전자쌍을 가지고 있어야 해요.",
        // EN (option B): Hydroxide would add an OH group, which is not what a reducing agent does. Reduction adds hydrogen.
        "1": "수산화 이온은 OH기를 더하는데, 그것은 환원제가 하는 일이 아니에요. 환원은 수소를 더해요.",
        // EN (option C): Radicals are not involved. The reducing agent donates an electron pair, as the hydride ion does.
        "2": "라디칼은 관여하지 않아요. 환원제는 수소화물 이온처럼 전자쌍을 내줘요.",
      },
    },

    // ── r3-2-q051 · short · exam · SL · Reactivity 3.2.10 · 2 marks
    "r3-2-q051": {
      // EN: <p>Butanal, <span class="chem">CH3CH2CH2CHO</span>, is reduced by a hydride reducing agent. Write an equation for the reaction, using [H] for the reducing agent, and name the product. State whether the product is a primary, secondary or tertiary alcohol.</p>
      stem: "<p>Butanal <span class=\"chem\">CH3CH2CH2CHO</span>을 수소화물 환원제로 환원해요. 환원제를 [H]로 써서 이 반응의 반응식을 쓰고 (write), 생성물의 이름을 쓰시오. 생성물이 1차, 2차, 3차 알코올 중 어느 것인지 쓰시오 (state).</p>",
      hints: [
        // EN: An aldehyde is reduced to the primary alcohol with the same carbon chain.
        "알데하이드는 같은 탄소 사슬을 가진 1차 알코올로 환원돼요.",
      ],
      // EN: <p>The C=O of the aldehyde becomes a C–OH. Two hydrogen atoms are added: one to carbon and one to oxygen. The OH carbon is bonded to one other carbon, so it is primary.</p>
      solution: "<p>알데하이드의 C=O가 C–OH가 돼요. 수소 원자 2개가 더해져요. 탄소에 하나, 산소에 하나예요. OH가 붙은 탄소는 다른 탄소 하나와 결합하므로 1차 알코올이에요.</p>",
      // EN: <p><span class="chem">CH3CH2CH2CHO + 2[H] -> CH3CH2CH2CH2OH</span>. The product is butan-1-ol, a primary alcohol.</p>
      answer: "<p><span class=\"chem\">CH3CH2CH2CHO + 2[H] -> CH3CH2CH2CH2OH</span>. 생성물은 butan-1-ol이고 1차 알코올이에요.</p>",
      markscheme: [
        // EN: CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CHO + 2[H] → CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CH<sub>2</sub>OH (balanced, with 2[H]).
        "CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CHO + 2[H] → CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CH<sub>2</sub>OH (2[H]를 써서 균형이 맞다).",
        // EN: Butan-1-ol, a primary alcohol.
        "Butan-1-ol, 1차 알코올.",
      ],
    },

    // ── r3-2-q052 · multi · exam · SL · Reactivity 3.2.10 · 1 mark
    "r3-2-q052": {
      // EN: <p>Which compounds give propan-1-ol when reduced with a suitable hydride reducing agent? Select all that apply.</p>
      stem: "<p>알맞은 수소화물 환원제로 환원했을 때 propan-1-ol이 생기는 화합물은 어느 것인가요? 해당하는 것을 모두 고르세요.</p>",
      options: [
        // EN: propanal, <span class="chem">CH3CH2CHO</span>
        "propanal, <span class=\"chem\">CH3CH2CHO</span>",
        // EN: propanoic acid, <span class="chem">CH3CH2COOH</span>
        "propanoic acid, <span class=\"chem\">CH3CH2COOH</span>",
        // EN: propanone, <span class="chem">CH3COCH3</span>
        "propanone, <span class=\"chem\">CH3COCH3</span>",
        // EN: propene, <span class="chem">CH3CH=CH2</span>
        "propene, <span class=\"chem\">CH3CH=CH2</span>",
      ],
      hints: [
        // EN: The OH carbon of propan-1-ol is at the end of the chain. Which carbonyl groups sit at the end of a chain?
        "Propan-1-ol의 OH가 붙은 탄소는 사슬 끝에 있어요. 사슬 끝에 있는 카보닐기는 어느 것일까요?",
      ],
      // EN: <p>An aldehyde is reduced to a primary alcohol, and so is a carboxylic acid (the aldehyde formed on the way reacts further). A ketone gives a secondary alcohol, and an alkene gives an alkane.</p>
      solution: "<p>알데하이드는 1차 알코올로 환원되고, 카복실산도 그래요(중간에 생긴 알데하이드가 더 반응해요). 케톤은 2차 알코올이 되고, 알켄은 알케인이 돼요.</p>",
      misconception: {
        // EN (option C): A ketone is reduced to a <em>secondary</em> alcohol: propanone gives propan-2-ol.
        "2": "케톤은 <em>2차</em> 알코올로 환원돼요. Propanone에서는 propan-2-ol이 생겨요.",
        // EN (option D): Hydrogen adds across a C=C bond (hydrogenation) to give propane, not an alcohol.
        "3": "수소는 C=C 결합에 첨가되어(수소 첨가 반응) 알코올이 아니라 propane을 만들어요.",
      },
    },

  }
});
