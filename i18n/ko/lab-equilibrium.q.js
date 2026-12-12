/* lab-equilibrium — ko question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ko', 'lab-equilibrium', {
  questions: {

    // ── lab-equilibrium-q001 · mcq · foundation · SL · Reactivity 2.3.4 · 1 mark
    "lab-equilibrium-q001": {
      // EN: <p>A red equilibrium mixture contains <span class="chem">Fe^3+(aq)</span>, <span class="chem">SCN-(aq)</span> and <span class="chem">[Fe(SCN)]^2+(aq)</span>. A student adds a few drops of concentrated iron(III) nitrate solution at constant temperature. What is observed and why?</p>
      stem: "<p>붉은색 평형 혼합물에 <span class=\"chem\">Fe^3+(aq)</span>, <span class=\"chem\">SCN-(aq)</span>, <span class=\"chem\">[Fe(SCN)]^2+(aq)</span>가 들어 있어요. 한 학생이 일정한 온도에서 진한 질산 철(III) 용액을 몇 방울 넣어요. 무엇이 관찰되며, 그 이유는 무엇인가요?</p>",
      options: [
        // EN: The colour becomes deeper red, because the position of equilibrium shifts right and <i>K</i> increases.
        "평형 위치가 오른쪽으로 이동하고 <i>K</i>가 증가하므로 색깔이 더 진한 붉은색이 된다.",
        // EN: The colour becomes deeper red, because the position of equilibrium shifts right and <i>K</i> is unchanged.
        "평형 위치가 오른쪽으로 이동하고 <i>K</i>는 변하지 않으므로 색깔이 더 진한 붉은색이 된다.",
        // EN: The colour fades, because the position of equilibrium shifts left to use up the added iron(III) ions.
        "평형 위치가 왼쪽으로 이동해 넣은 철(III) 이온을 소모하므로 색깔이 옅어진다.",
        // EN: The colour is unchanged, because iron(III) ions are not coloured.
        "철(III) 이온은 색깔이 없으므로 색깔이 변하지 않는다.",
      ],
      hints: [
        // EN: Added reactant: which direction uses it up?
        "반응물을 더했어요. 어느 방향으로 반응하면 그것이 소모될까요?",
        // EN: Does K change when the temperature has not changed?
        "온도가 변하지 않았는데 K가 변할까요?",
      ],
      // EN: <p>Adding Fe<sup>3+</sup> increases the concentration of a reactant. The system partly opposes the change by using some of it up: the position shifts to the right, more [Fe(SCN)]<sup>2+</sup> forms and the colour deepens. The temperature is constant, so <i>K</i> is unchanged.</p>
      solution: "<p>Fe<sup>3+</sup>를 더하면 반응물의 농도가 증가해요. 계는 그중 일부를 소모해 변화를 부분적으로 거슬러요. 평형 위치가 오른쪽으로 이동해 [Fe(SCN)]<sup>2+</sup>가 더 많이 생기고 색깔이 진해져요. 온도가 일정하므로 <i>K</i>는 변하지 않아요.</p>",
      misconception: {
        // EN (option A): The shift is correct, but <i>K</i> only changes with temperature. Adding a reactant changes the concentrations, and they settle at a new equilibrium with the same <i>K</i>.
        "0": "이동 방향은 맞지만, <i>K</i>는 온도에 따라서만 변해요. 반응물을 더하면 농도가 변하고, 농도들은 같은 <i>K</i>를 갖는 새 평형에 자리 잡아요.",
        // EN (option C): The system opposes the change. Adding a reactant is opposed by using some of it up, which is the forward reaction, so the position shifts right.
        "2": "계는 변화를 거슬러요. 반응물을 더한 것은 그 일부를 소모하는 정반응으로 거스르므로, 평형 위치는 오른쪽으로 이동해요.",
        // EN (option D): Iron(III) ions are a reactant. Adding more of a reactant shifts the position, and the complex it forms is red.
        "3": "철(III) 이온은 반응물이에요. 반응물을 더 넣으면 평형 위치가 이동하고, 그때 생기는 착이온은 붉은색이에요.",
      },
    },

    // ── lab-equilibrium-q002 · mcq · foundation · SL · Reactivity 2.3.4 · 1 mark
    "lab-equilibrium-q002": {
      // EN: <p>Silver nitrate solution is added to the red equilibrium mixture of <span class="chem">Fe^3+(aq) + SCN-(aq) &lt;=&gt; [Fe(SCN)]^2+(aq)</span>. A white precipitate forms and the red colour fades. Which is the best explanation?</p>
      stem: "<p>붉은색 평형 혼합물 <span class=\"chem\">Fe^3+(aq) + SCN-(aq) &lt;=&gt; [Fe(SCN)]^2+(aq)</span>에 질산 은 용액을 넣어요. 흰색 앙금이 생기고 붉은색이 옅어져요. 가장 알맞은 설명은 어느 것인가요?</p>",
      options: [
        // EN: Silver ions are a catalyst, so the reverse reaction becomes faster than the forward reaction.
        "은 이온이 촉매이므로 역반응이 정반응보다 빨라진다.",
        // EN: Silver ions dilute the mixture, and dilution alone makes the colour fade.
        "은 이온이 혼합물을 묽히고, 묽힘만으로도 색깔이 옅어진다.",
        // EN: Silver ions react with the red complex and destroy it.
        "은 이온이 붉은색 착이온과 반응해 그것을 없앤다.",
        // EN: Silver ions remove thiocyanate ions as a precipitate, so the position of equilibrium shifts to the left.
        "은 이온이 싸이오사이안산 이온을 앙금으로 제거하므로 평형 위치가 왼쪽으로 이동한다.",
      ],
      hints: [
        // EN: Which ion in the equilibrium forms an insoluble salt with silver?
        "평형에 있는 이온 중 어느 것이 은과 녹지 않는 염을 만들까요?",
      ],
      // EN: <p>Ag<sup>+</sup>(aq) + SCN<sup>−</sup>(aq) → AgSCN(s). Removing SCN<sup>−</sup> lowers a reactant concentration, so the position shifts to the left (the direction that makes more SCN<sup>−</sup>). [Fe(SCN)]<sup>2+</sup> dissociates and the red colour fades.</p>
      solution: "<p>Ag<sup>+</sup>(aq) + SCN<sup>−</sup>(aq) → AgSCN(s). SCN<sup>−</sup>가 제거되면 반응물의 농도가 낮아지므로, 평형 위치는 왼쪽(SCN<sup>−</sup>를 더 만드는 방향)으로 이동해요. [Fe(SCN)]<sup>2+</sup>가 해리되어 붉은색이 옅어져요.</p>",
      misconception: {
        // EN (option A): A catalyst speeds up the forward and reverse reactions equally and does not change the position of equilibrium. Also, silver is not a catalyst here: it is consumed in the precipitate.
        "0": "촉매는 정반응과 역반응을 똑같이 빠르게 하며 평형 위치를 바꾸지 않아요. 또 여기서 은은 촉매가 아니에요. 앙금에 소모돼요.",
        // EN (option B): A few drops barely dilute the mixture. The fading is a chemical effect of removing an ion, not just dilution.
        "1": "몇 방울로는 혼합물이 거의 묽어지지 않아요. 색이 옅어지는 것은 단순한 묽힘이 아니라 이온을 제거하는 화학적 효과예요.",
        // EN (option C): The silver ions react with free SCN<sup>−</sup>, not with the complex. The complex then dissociates to replace the SCN<sup>−</sup> that was removed.
        "2": "은 이온은 착이온이 아니라 자유로운 SCN<sup>−</sup>와 반응해요. 그러면 착이온이 해리되어 제거된 SCN<sup>−</sup>를 보충해요.",
      },
    },

    // ── lab-equilibrium-q003 · mcq · exam · SL · Reactivity 2.3.4 · 1 mark
    "lab-equilibrium-q003": {
      // EN: <p>A test tube containing the red equilibrium mixture of <span class="chem">Fe^3+(aq) + SCN-(aq) &lt;=&gt; [Fe(SCN)]^2+(aq)</span> is placed in a hot water bath. The colour fades. What can be deduced?</p>
      stem: "<p>붉은색 평형 혼합물 <span class=\"chem\">Fe^3+(aq) + SCN-(aq) &lt;=&gt; [Fe(SCN)]^2+(aq)</span>이 든 시험관을 뜨거운 수조에 넣어요. 색깔이 옅어져요. 무엇을 추론할 수 있나요?</p>",
      options: [
        // EN: The forward reaction is exothermic and <i>K</i> decreases.
        "정반응은 발열이고 <i>K</i>는 감소한다.",
        // EN: The forward reaction is exothermic and <i>K</i> increases.
        "정반응은 발열이고 <i>K</i>는 증가한다.",
        // EN: The forward reaction is endothermic and <i>K</i> decreases.
        "정반응은 흡열이고 <i>K</i>는 감소한다.",
        // EN: The forward reaction is endothermic and <i>K</i> is unchanged.
        "정반응은 흡열이고 <i>K</i>는 변하지 않는다.",
      ],
      hints: [
        // EN: Raising the temperature favours the endothermic direction. Which direction did the position shift?
        "온도를 높이면 흡열 방향이 유리해져요. 평형 위치는 어느 쪽으로 이동했나요?",
      ],
      // EN: <p>The colour fades, so the position shifts left, towards the reactants. Raising the temperature favours the endothermic direction, so the reverse reaction is endothermic and the forward reaction is exothermic. Less product at equilibrium means <i>K</i> has decreased.</p>
      solution: "<p>색깔이 옅어졌으므로 평형 위치가 반응물 쪽인 왼쪽으로 이동했어요. 온도를 높이면 흡열 방향이 유리해지므로 역반응이 흡열이고, 정반응은 발열이에요. 평형에서 생성물이 줄었다는 것은 <i>K</i>가 감소했다는 뜻이에요.</p>",
      misconception: {
        // EN (option B): If <i>K</i> increased, more complex would form and the red would deepen. The colour faded, so <i>K</i> decreased.
        "1": "<i>K</i>가 증가했다면 착이온이 더 많이 생겨 붉은색이 진해졌을 거예요. 색깔이 옅어졌으므로 <i>K</i>는 감소했어요.",
        // EN (option C): Heating favours the endothermic direction. The reverse reaction is favoured here, so the reverse reaction is the endothermic one, and the forward reaction is exothermic.
        "2": "가열하면 흡열 방향이 유리해져요. 여기서는 역반응이 유리해졌으므로 역반응이 흡열이고, 정반응은 발열이에요.",
        // EN (option D): The temperature has changed, and temperature is the one change that alters <i>K</i>.
        "3": "온도가 변했고, <i>K</i>를 바꾸는 변화는 온도뿐이에요.",
      },
    },

    // ── lab-equilibrium-q004 · mcq · exam · SL · Reactivity 2.3.4 · 1 mark
    "lab-equilibrium-q004": {
      // EN: <p>A pink solution of cobalt(II) chloride in chloride ions turns blue when warmed and returns to pink when cooled in ice.</p><p class="chem">[Co(H2O)6]^2+(aq) + 4Cl-(aq) &lt;=&gt; [CoCl4]^2-(aq) + 6H2O(l)&nbsp;&nbsp;&nbsp;pink → blue</p><p>Which statement is correct?</p>
      stem: "<p>염화 이온이 든 염화 코발트(II)의 분홍색 용액은 데우면 파란색이 되고, 얼음에서 식히면 다시 분홍색이 돼요.</p><p class=\"chem\">[Co(H2O)6]^2+(aq) + 4Cl-(aq) &lt;=&gt; [CoCl4]^2-(aq) + 6H2O(l)&nbsp;&nbsp;&nbsp;pink → blue</p><p>옳은 설명은 어느 것인가요?</p>",
      options: [
        // EN: The forward reaction is exothermic and <i>K</i> is larger at the higher temperature.
        "정반응은 발열이고 높은 온도에서 <i>K</i>가 더 크다.",
        // EN: The forward reaction is exothermic and <i>K</i> is smaller at the higher temperature.
        "정반응은 발열이고 높은 온도에서 <i>K</i>가 더 작다.",
        // EN: The forward reaction is endothermic and <i>K</i> is larger at the higher temperature.
        "정반응은 흡열이고 높은 온도에서 <i>K</i>가 더 크다.",
        // EN: The forward reaction is endothermic and <i>K</i> is the same at both temperatures.
        "정반응은 흡열이고 두 온도에서 <i>K</i>가 같다.",
      ],
      hints: [
        // EN: Warming gives more of the blue product. Which kind of reaction does heat favour?
        "데우면 파란색 생성물이 더 많아져요. 열은 어떤 종류의 반응을 유리하게 할까요?",
      ],
      // EN: <p>Warming gives more [CoCl<sub>4</sub>]<sup>2−</sup>: the forward reaction is favoured by a higher temperature, so it is endothermic. More product at equilibrium at the higher temperature means <i>K</i> is larger there. No reagent was added, so the change of concentrations must come from a change of <i>K</i>.</p>
      solution: "<p>데우면 [CoCl<sub>4</sub>]<sup>2−</sup>가 더 많아져요. 정반응이 높은 온도에서 유리해지므로 흡열이에요. 높은 온도에서 평형의 생성물이 더 많다는 것은 그 온도에서 <i>K</i>가 더 크다는 뜻이에요. 시약을 넣지 않았으므로 농도 변화는 <i>K</i>의 변화에서 생긴 거예요.</p>",
      misconception: {
        // EN (option A): Warming shifts the position towards the endothermic direction. If the forward reaction were exothermic, warming would favour the reactants and the solution would turn pinker.
        "0": "데우면 평형 위치가 흡열 방향으로 이동해요. 정반응이 발열이라면 데울 때 반응물이 유리해져서 용액이 더 분홍색이 될 거예요.",
        // EN (option B): Warming made more blue complex, so the forward reaction is favoured by heat, which means it is endothermic.
        "1": "데우자 파란색 착이온이 더 많이 생겼어요. 그러므로 정반응이 열에 의해 유리해지고, 이는 정반응이 흡열이라는 뜻이에요.",
        // EN (option D): The concentrations changed with temperature while nothing was added: that is only possible if <i>K</i> has changed.
        "3": "아무것도 넣지 않았는데 온도에 따라 농도가 변했어요. 이는 <i>K</i>가 변했을 때만 가능해요.",
      },
    },

    // ── lab-equilibrium-q005 · short · exam · SL · Reactivity 2.3.4 · 2 marks
    "lab-equilibrium-q005": {
      // EN: <p>Concentrated hydrochloric acid is added to a violet solution of cobalt(II) chloride, and the solution turns blue.</p><p class="chem">[Co(H2O)6]^2+(aq) + 4Cl-(aq) &lt;=&gt; [CoCl4]^2-(aq) + 6H2O(l)</p><p>Explain the colour change, and state what happens to the value of <i>K</i>.</p>
      stem: "<p>보라색 염화 코발트(II) 용액에 진한 염산을 넣었더니 용액이 파란색으로 변해요.</p><p class=\"chem\">[Co(H2O)6]^2+(aq) + 4Cl-(aq) &lt;=&gt; [CoCl4]^2-(aq) + 6H2O(l)</p><p>색깔 변화를 설명하시오 (explain). 그리고 <i>K</i>의 값이 어떻게 되는지 쓰시오 (state).</p>",
      hints: [
        // EN: Which species in the equilibrium does hydrochloric acid supply?
        "염산은 평형에 있는 화학종 중 어느 것을 공급할까요?",
      ],
      // EN: <p>Adding the acid increases the concentration of chloride ions, so the position of equilibrium shifts to the right to use up some of the added chloride (more blue [CoCl<sub>4</sub>]<sup>2−</sup> forms). <i>K</i> is unchanged, because it depends only on temperature.</p>
      answer: "<p>산을 넣으면 염화 이온의 농도가 증가하므로, 넣은 염화 이온의 일부를 소모하는 쪽인 오른쪽으로 평형 위치가 이동해요(파란색 [CoCl<sub>4</sub>]<sup>2−</sup>가 더 많이 생김). <i>K</i>는 온도에만 의존하므로 변하지 않아요.</p>",
      markscheme: [
        // EN: Chloride ion concentration increases, so the position of equilibrium shifts to the right (forward) and more of the blue [CoCl<sub>4</sub>]<sup>2−</sup> forms.
        "염화 이온의 농도가 증가하므로 평형 위치가 오른쪽(정반응)으로 이동하고, 파란색 [CoCl<sub>4</sub>]<sup>2−</sup>가 더 많이 생긴다.",
        // EN: <i>K</i> is unchanged because the temperature is constant (only temperature changes <i>K</i>).
        "온도가 일정하므로 <i>K</i>는 변하지 않는다(<i>K</i>를 바꾸는 것은 온도뿐이다).",
      ],
    },

    // ── lab-equilibrium-q006 · mcq · foundation · SL · Tool 1 · 1 mark
    "lab-equilibrium-q006": {
      // EN: <p>In an experiment, 1 cm<sup>3</sup> of concentrated hydrochloric acid is added to a cobalt(II) chloride solution. Which precaution is the most appropriate?</p>
      stem: "<p>한 실험에서 염화 코발트(II) 용액에 진한 염산 1 cm<sup>3</sup>를 넣어요. 가장 알맞은 안전 수칙은 어느 것인가요?</p>",
      options: [
        // EN: Work on an open bench and wear a lab coat only.
        "트인 실험대에서 실험복만 입고 작업한다.",
        // EN: Work in a fume cupboard and wear eye protection and gloves.
        "흄 후드 안에서 작업하고 보안경과 장갑을 착용한다.",
        // EN: Warm the acid first so that it mixes more quickly.
        "더 빨리 섞이도록 산을 먼저 데운다.",
        // EN: Pour any leftover acid and cobalt solution down the sink with a lot of water.
        "남은 산과 코발트 용액을 물을 많이 흘리며 개수대에 버린다.",
      ],
      hints: [
        // EN: What are the hazards of concentrated hydrochloric acid, and of cobalt(II) chloride?
        "진한 염산과 염화 코발트(II)에는 각각 어떤 위험이 있나요?",
      ],
      // EN: <p>Concentrated HCl is corrosive and gives off irritating fumes, so it is used in a fume cupboard with eye protection and gloves. Cobalt solutions are toxic, so the waste is collected, not poured away.</p>
      solution: "<p>진한 HCl은 부식성이 있고 자극적인 증기를 내므로, 보안경과 장갑을 끼고 흄 후드 안에서 써요. 코발트 용액은 독성이 있으므로 폐액은 버리지 않고 따로 모아요.</p>",
      misconception: {
        // EN (option A): Concentrated hydrochloric acid is corrosive and its fumes irritate the lungs. Eye protection is needed too, and a fume cupboard.
        "0": "진한 염산은 부식성이 있고 증기가 폐를 자극해요. 보안경도 필요하고 흄 후드도 필요해요.",
        // EN (option C): Warming concentrated acid increases the fumes and makes the hazard worse.
        "2": "진한 산을 데우면 증기가 더 많이 나와서 위험이 커져요.",
        // EN (option D): Cobalt compounds are toxic and harmful to the environment; they go in a labelled waste container.
        "3": "코발트 화합물은 독성이 있고 환경에도 해로워요. 이름표가 붙은 폐액 용기에 버려요.",
      },
    },

    // ── lab-equilibrium-q007 · multi · exam · SL · Tool 1 · 1 mark
    "lab-equilibrium-q007": {
      // EN: <p>A student investigates the effect of temperature on a cobalt(II) chloride equilibrium mixture by placing identical tubes in water baths at different temperatures and recording the colour. Which are <strong>controlled</strong> variables? Select all that apply.</p>
      stem: "<p>한 학생이 같은 시험관을 온도가 다른 수조에 넣고 색깔을 기록해서, 염화 코발트(II) 평형 혼합물에 온도가 미치는 영향을 조사해요. <strong>통제 변인</strong>은 어느 것인가요? 해당하는 것을 모두 고르세요.</p>",
      options: [
        // EN: The volume of the cobalt solution in each tube.
        "각 시험관에 든 코발트 용액의 부피.",
        // EN: The temperature of the water bath.
        "수조의 온도.",
        // EN: The time each tube is left in its bath.
        "각 시험관을 수조에 둔 시간.",
        // EN: The colour of the solution.
        "용액의 색깔.",
      ],
      hints: [
        // EN: A controlled variable is kept the same in every tube. Which quantity is changed on purpose, and which is observed?
        "통제 변인은 모든 시험관에서 같게 유지하는 변인이에요. 일부러 바꾸는 양은 무엇이고, 관찰하는 양은 무엇인가요?",
      ],
      // EN: <p>The temperature is the independent variable and the colour is the dependent variable. The volume of solution and the time in the bath are kept the same, so they are controlled.</p>
      solution: "<p>온도는 독립 변인이고 색깔은 종속 변인이에요. 용액의 부피와 수조에 둔 시간은 같게 유지하므로 통제 변인이에요.</p>",
      misconception: {
        // EN (option B): The temperature is the variable the student changes on purpose: it is the independent variable.
        "1": "온도는 학생이 일부러 바꾸는 변인이므로 독립 변인이에요.",
        // EN (option D): The colour is what is observed in response: it is the dependent variable.
        "3": "색깔은 그에 대한 반응으로 관찰하는 것이므로 종속 변인이에요.",
      },
    },

    // ── lab-equilibrium-q008 · numeric · exam · SL · Reactivity 2.3.3 · 1 mark
    "lab-equilibrium-q008": {
      // EN: <p>At a certain temperature, <i>K</i> = 0.050 for <span class="chem">[Co(H2O)6]^2+(aq) + 4Cl-(aq) &lt;=&gt; [CoCl4]^2-(aq) + 6H2O(l)</span> (water omitted from the expression). Calculate <i>K</i> for the reverse reaction at the same temperature.</p>
      stem: "<p>어떤 온도에서 <span class=\"chem\">[Co(H2O)6]^2+(aq) + 4Cl-(aq) &lt;=&gt; [CoCl4]^2-(aq) + 6H2O(l)</span>의 <i>K</i> = 0.050이에요(물은 식에서 생략). 같은 온도에서 역반응의 <i>K</i>를 계산하시오 (calculate).</p>",
      hints: [
        // EN: The expression for the reverse reaction is the reciprocal of the forward one.
        "역반응의 식은 정반응 식의 역수예요.",
      ],
      // EN: <div class="worked__math"><i>K</i>′ = 1 ÷ <i>K</i> = 1 ÷ 0.050 = 20</div><p>A forward <i>K</i> below 1 means reactants are favoured; the reverse reaction has <i>K</i> above 1 and is favoured.</p>
      solution: "<div class=\"worked__math\"><i>K</i>′ = 1 ÷ <i>K</i> = 1 ÷ 0.050 = 20</div><p>정반응의 <i>K</i>가 1보다 작으면 반응물이 유리해요. 역반응은 <i>K</i>가 1보다 크고 유리해요.</p>",
    },

    // ── lab-equilibrium-q009 · numeric · exam · AHL · Reactivity 2.3.5 · 1 mark
    "lab-equilibrium-q009": {
      // EN: <p>For <span class="chem">Fe^3+(aq) + SCN-(aq) &lt;=&gt; [Fe(SCN)]^2+(aq)</span>, a mixture has [Fe<sup>3+</sup>] = 3.0 × 10<sup>−3</sup> mol dm<sup>−3</sup>, [SCN<sup>−</sup>] = 2.0 × 10<sup>−4</sup> mol dm<sup>−3</sup> and [[Fe(SCN)]<sup>2+</sup>] = 1.2 × 10<sup>−4</sup> mol dm<sup>−3</sup>. Calculate the reaction quotient, <i>Q</i>.</p>
      stem: "<p><span class=\"chem\">Fe^3+(aq) + SCN-(aq) &lt;=&gt; [Fe(SCN)]^2+(aq)</span>에서 어떤 혼합물의 [Fe<sup>3+</sup>] = 3.0 × 10<sup>−3</sup> mol dm<sup>−3</sup>, [SCN<sup>−</sup>] = 2.0 × 10<sup>−4</sup> mol dm<sup>−3</sup>, [[Fe(SCN)]<sup>2+</sup>] = 1.2 × 10<sup>−4</sup> mol dm<sup>−3</sup>이에요. 반응 지수 <i>Q</i>를 계산하시오 (calculate).</p>",
      hints: [
        // EN: <i>Q</i> has the same expression as <i>K</i>, using the concentrations now.
        "<i>Q</i>는 <i>K</i>와 같은 식이며, 지금의 농도를 써요.",
      ],
      // EN: <div class="worked__math"><i>Q</i> = [[Fe(SCN)]<sup>2+</sup>] ÷ ([Fe<sup>3+</sup>][SCN<sup>−</sup>])</div><div class="worked__math">= 1.2 × 10<sup>−4</sup> ÷ (3.0 × 10<sup>−3</sup> × 2.0 × 10<sup>−4</sup>) = 200</div><p>With <i>K</i> = 1.4 × 10<sup>2</sup>, <i>Q</i> &gt; <i>K</i>: the net reaction goes to the left.</p>
      solution: "<div class=\"worked__math\"><i>Q</i> = [[Fe(SCN)]<sup>2+</sup>] ÷ ([Fe<sup>3+</sup>][SCN<sup>−</sup>])</div><div class=\"worked__math\">= 1.2 × 10<sup>−4</sup> ÷ (3.0 × 10<sup>−3</sup> × 2.0 × 10<sup>−4</sup>) = 200</div><p><i>K</i> = 1.4 × 10<sup>2</sup>이면 <i>Q</i> &gt; <i>K</i>예요. 알짜 반응은 왼쪽으로 진행해요.</p>",
    },

    // ── lab-equilibrium-q010 · mcq · challenge · AHL · Reactivity 2.3.5 · 1 mark
    "lab-equilibrium-q010": {
      // EN: <p>An equilibrium mixture of <span class="chem">Fe^3+(aq) + SCN-(aq) &lt;=&gt; [Fe(SCN)]^2+(aq)</span> is diluted by adding an equal volume of water at constant temperature. Which statement about the mixture immediately after dilution is correct?</p>
      stem: "<p><span class=\"chem\">Fe^3+(aq) + SCN-(aq) &lt;=&gt; [Fe(SCN)]^2+(aq)</span>의 평형 혼합물에 일정한 온도에서 같은 부피의 물을 넣어 묽혀요. 묽힌 직후의 혼합물에 대한 설명으로 옳은 것은 어느 것인가요?</p>",
      options: [
        // EN: <i>Q</i> = <i>K</i> ÷ 2, so the net reaction goes to the right.
        "<i>Q</i> = <i>K</i> ÷ 2이므로 알짜 반응은 오른쪽으로 진행한다.",
        // EN: <i>Q</i> = <i>K</i>, because the temperature has not changed.
        "온도가 변하지 않았으므로 <i>Q</i> = <i>K</i>이다.",
        // EN: <i>Q</i> = 2<i>K</i>, so the net reaction goes to the left.
        "<i>Q</i> = 2<i>K</i>이므로 알짜 반응은 왼쪽으로 진행한다.",
        // EN: <i>Q</i> = 4<i>K</i>, so the net reaction goes to the left.
        "<i>Q</i> = 4<i>K</i>이므로 알짜 반응은 왼쪽으로 진행한다.",
      ],
      hints: [
        // EN: Halve each of the three concentrations in the expression for <i>Q</i>. How does the ratio change?
        "<i>Q</i>의 식에서 세 농도를 각각 절반으로 줄여 보세요. 비는 어떻게 달라지나요?",
      ],
      // EN: <div class="worked__math"><i>Q</i> = (<i>c</i> ÷ 2) ÷ [(<i>a</i> ÷ 2)(<i>b</i> ÷ 2)] = 2 × <i>c</i> ÷ (<i>a</i><i>b</i>) = 2<i>K</i></div><p><i>Q</i> &gt; <i>K</i>, so the net reaction goes to the left: more of the side with more dissolved particles (two against one). This agrees with Le Châtelier’s principle.</p>
      solution: "<div class=\"worked__math\"><i>Q</i> = (<i>c</i> ÷ 2) ÷ [(<i>a</i> ÷ 2)(<i>b</i> ÷ 2)] = 2 × <i>c</i> ÷ (<i>a</i><i>b</i>) = 2<i>K</i></div><p><i>Q</i> &gt; <i>K</i>이므로 알짜 반응은 왼쪽으로 진행해요. 용해된 입자가 더 많은 쪽(둘 대 하나)이 더 많아져요. 이는 르샤틀리에 원리와 일치해요.</p>",
      misconception: {
        // EN (option A): Halving each concentration halves the numerator but divides the denominator by four. Work out the ratio carefully.
        "0": "각 농도를 절반으로 하면 분자는 절반이 되지만 분모는 4로 나뉘어요. 비를 꼼꼼히 계산해 보세요.",
        // EN (option B): <i>K</i> is unchanged, but <i>Q</i> uses concentrations at that moment, and they have all changed.
        "1": "<i>K</i>는 변하지 않지만, <i>Q</i>는 그 순간의 농도를 쓰고 농도가 모두 변했어요.",
        // EN (option D): The numerator is halved and the denominator is quartered, so <i>Q</i> doubles, not quadruples.
        "3": "분자는 절반이 되고 분모는 4분의 1이 되므로 <i>Q</i>는 4배가 아니라 2배가 돼요.",
      },
    },

    // ── lab-equilibrium-q011 · numeric · challenge · AHL · Reactivity 2.3.6 · 2 marks
    "lab-equilibrium-q011": {
      // EN: <p>A mixture is made with [Fe<sup>3+</sup>]<sub>0</sub> = 6.00 × 10<sup>−3</sup> mol dm<sup>−3</sup> and [SCN<sup>−</sup>]<sub>0</sub> = 2.00 × 10<sup>−4</sup> mol dm<sup>−3</sup>. Its absorbance in a colorimeter is 0.395. A calibration graph for [Fe(SCN)]<sup>2+</sup> is a straight line through the origin with gradient 4.53 × 10<sup>3</sup> dm<sup>3</sup> mol<sup>−1</sup>. Calculate <i>K</i><sub>c</sub> for <span class="chem">Fe^3+(aq) + SCN-(aq) &lt;=&gt; [Fe(SCN)]^2+(aq)</span>.</p>
      stem: "<p>[Fe<sup>3+</sup>]<sub>0</sub> = 6.00 × 10<sup>−3</sup> mol dm<sup>−3</sup>, [SCN<sup>−</sup>]<sub>0</sub> = 2.00 × 10<sup>−4</sup> mol dm<sup>−3</sup>로 혼합물을 만들어요. 이 혼합물의 비색계 흡광도는 0.395예요. [Fe(SCN)]<sup>2+</sup>의 검량선 그래프는 원점을 지나는 직선이고 기울기는 4.53 × 10<sup>3</sup> dm<sup>3</sup> mol<sup>−1</sup>이에요. <span class=\"chem\">Fe^3+(aq) + SCN-(aq) &lt;=&gt; [Fe(SCN)]^2+(aq)</span>의 <i>K</i><sub>c</sub>를 계산하시오 (calculate).</p>",
      hints: [
        // EN: Find [[Fe(SCN)]<sup>2+</sup>] at equilibrium from absorbance ÷ gradient.
        "흡광도 ÷ 기울기로 평형에서의 [[Fe(SCN)]<sup>2+</sup>]를 구해요.",
        // EN: Subtract that from both starting concentrations (ICE table), then use <i>K</i><sub>c</sub> = [complex] ÷ ([Fe<sup>3+</sup>][SCN<sup>−</sup>]).
        "그 값을 두 처음 농도에서 각각 빼고(ICE 표), <i>K</i><sub>c</sub> = [착이온] ÷ ([Fe<sup>3+</sup>][SCN<sup>−</sup>])를 써요.",
      ],
      // EN: <div class="worked__math"><i>x</i> = 0.395 ÷ 4.53 × 10<sup>3</sup> = 8.72 × 10<sup>−5</sup> mol dm<sup>−3</sup></div><div class="worked__math">[Fe<sup>3+</sup>]<sub>eq</sub> = 6.00 × 10<sup>−3</sup> − 8.72 × 10<sup>−5</sup> = 5.91 × 10<sup>−3</sup></div><div class="worked__math">[SCN<sup>−</sup>]<sub>eq</sub> = 2.00 × 10<sup>−4</sup> − 8.72 × 10<sup>−5</sup> = 1.13 × 10<sup>−4</sup></div><div class="worked__math"><i>K</i><sub>c</sub> = 8.72 × 10<sup>−5</sup> ÷ (5.91 × 10<sup>−3</sup> × 1.13 × 10<sup>−4</sup>) = 131 (about 1.3 × 10<sup>2</sup>)</div>
      solution: "<div class=\"worked__math\"><i>x</i> = 0.395 ÷ 4.53 × 10<sup>3</sup> = 8.72 × 10<sup>−5</sup> mol dm<sup>−3</sup></div><div class=\"worked__math\">[Fe<sup>3+</sup>]<sub>eq</sub> = 6.00 × 10<sup>−3</sup> − 8.72 × 10<sup>−5</sup> = 5.91 × 10<sup>−3</sup></div><div class=\"worked__math\">[SCN<sup>−</sup>]<sub>eq</sub> = 2.00 × 10<sup>−4</sup> − 8.72 × 10<sup>−5</sup> = 1.13 × 10<sup>−4</sup></div><div class=\"worked__math\"><i>K</i><sub>c</sub> = 8.72 × 10<sup>−5</sup> ÷ (5.91 × 10<sup>−3</sup> × 1.13 × 10<sup>−4</sup>) = 131 (약 1.3 × 10<sup>2</sup>)</div>",
    },

    // ── lab-equilibrium-q012 · mcq · exam · AHL · Reactivity 2.3.6 · 1 mark
    "lab-equilibrium-q012": {
      // EN: <p>To calibrate a colorimeter for [Fe(SCN)]<sup>2+</sup>, standards are made with a large excess of Fe<sup>3+</sup> and different small amounts of SCN<sup>−</sup>. Why is the large excess of Fe<sup>3+</sup> used?</p>
      stem: "<p>[Fe(SCN)]<sup>2+</sup>에 대해 비색계를 검량하려고, Fe<sup>3+</sup>를 크게 과량으로, SCN<sup>−</sup>를 서로 다른 소량으로 넣어 표준 용액을 만들어요. Fe<sup>3+</sup>를 크게 과량으로 쓰는 이유는 무엇인가요?</p>",
      options: [
        // EN: Almost all the SCN<sup>−</sup> is converted to the complex, so [[Fe(SCN)]<sup>2+</sup>] is very nearly equal to the starting [SCN<sup>−</sup>].
        "SCN<sup>−</sup>가 거의 모두 착이온이 되므로, [[Fe(SCN)]<sup>2+</sup>]가 처음 [SCN<sup>−</sup>]와 거의 같아진다.",
        // EN: It increases the value of <i>K</i>, so that the complex is more stable.
        "<i>K</i>의 값이 커져서 착이온이 더 안정해진다.",
        // EN: It acts as a catalyst, so the standards reach equilibrium sooner.
        "촉매로 작용해서 표준 용액이 더 빨리 평형에 도달한다.",
        // EN: It makes the solution colourless, so the colorimeter reads zero for the blank.
        "용액을 무색으로 만들어서 비색계가 블랭크에서 0을 읽는다.",
      ],
      hints: [
        // EN: What does a large excess of one reactant do to the position of equilibrium?
        "한 반응물을 크게 과량으로 넣으면 평형 위치는 어떻게 될까요?",
      ],
      // EN: <p>With a large excess of Fe<sup>3+</sup> the position is pushed so far to the right that nearly all the SCN<sup>−</sup> is converted. The concentration of the complex in each standard is then almost exactly the starting concentration of SCN<sup>−</sup>, which is known from the volumes used. This gives the calibration line.</p>
      solution: "<p>Fe<sup>3+</sup>를 크게 과량으로 넣으면 평형 위치가 오른쪽으로 아주 많이 치우쳐서 SCN<sup>−</sup>가 거의 모두 착이온이 돼요. 그러면 각 표준 용액의 착이온 농도는 처음 SCN<sup>−</sup> 농도와 거의 정확히 같아지고, 이 값은 쓴 부피로 알 수 있어요. 이것이 검량선을 줘요.</p>",
      misconception: {
        // EN (option B): <i>K</i> depends only on temperature. Adding more reactant shifts the position, not <i>K</i>.
        "1": "<i>K</i>는 온도에만 의존해요. 반응물을 더 넣으면 평형 위치가 이동하지 <i>K</i>가 변하지는 않아요.",
        // EN (option C): Fe<sup>3+</sup> is a reactant, not a catalyst, and a catalyst would not change the position of equilibrium.
        "2": "Fe<sup>3+</sup>는 촉매가 아니라 반응물이고, 촉매는 평형 위치를 바꾸지 않아요.",
        // EN (option D): The blank is a separate solution with no SCN<sup>−</sup>. Fe<sup>3+</sup> is pale yellow and absorbs a little light, which is why the blank must contain it.
        "3": "블랭크는 SCN<sup>−</sup>가 없는 별도의 용액이에요. Fe<sup>3+</sup>는 옅은 노란색이고 빛을 조금 흡수하므로, 블랭크에도 이 이온이 들어 있어야 해요.",
      },
    },

    // ── lab-equilibrium-q013 · short · challenge · AHL · Reactivity 2.3.6 · 2 marks
    "lab-equilibrium-q013": {
      // EN: <p>A student zeroes the colorimeter with distilled water instead of a blank containing Fe<sup>3+</sup> and nitric acid. Fe<sup>3+</sup> absorbs a little light at the wavelength used. State the effect of this error on the calibration line and on the values of <i>K</i><sub>c</sub>, and suggest an improvement.</p>
      stem: "<p>한 학생이 Fe<sup>3+</sup>와 질산이 든 블랭크 대신 증류수로 비색계의 영점을 맞춰요. 사용한 파장에서 Fe<sup>3+</sup>는 빛을 조금 흡수해요. 이 오차가 검량선과 <i>K</i><sub>c</sub> 값에 미치는 영향을 쓰고 (state), 개선 방법을 제안하시오 (suggest).</p>",
      hints: [
        // EN: Does repeating the measurement remove this error? Is it random or systematic?
        "측정을 반복하면 이 오차가 없어질까요? 우연 오차일까요, 계통 오차일까요?",
      ],
      // EN: <p>Every absorbance reading is too high (the calibration line has a positive intercept, and the amount of the shift differs between tubes with different [Fe<sup>3+</sup>]). The concentrations of the complex found from the line are therefore wrong, so the values of <i>K</i><sub>c</sub> are systematically wrong. Zero the colorimeter with a blank that has the same Fe<sup>3+</sup> and acid but no thiocyanate.</p>
      answer: "<p>모든 흡광도 값이 너무 높아요(검량선이 양의 절편을 가지며, 높아지는 정도는 [Fe<sup>3+</sup>]가 다른 시험관마다 달라요). 따라서 검량선에서 구한 착이온 농도가 틀리고, <i>K</i><sub>c</sub> 값도 계통적으로 틀려요. Fe<sup>3+</sup>와 산은 같지만 싸이오사이안산 이온은 없는 블랭크로 비색계의 영점을 맞추세요.</p>",
      markscheme: [
        // EN: Systematic error: all the absorbances are raised (positive intercept), by an amount that depends on [Fe<sup>3+</sup>], so [Fe(SCN)<sup>2+</sup>] and <i>K</i><sub>c</sub> are wrong (the direction depends on how the line is used).
        "계통 오차: 모든 흡광도가 [Fe<sup>3+</sup>]에 따라 달라지는 양만큼 높아지므로(양의 절편), [Fe(SCN)<sup>2+</sup>]와 <i>K</i><sub>c</sub>가 틀린다(어느 쪽으로 틀리는지는 직선을 어떻게 쓰느냐에 따라 달라진다).",
        // EN: Use a blank containing the same Fe<sup>3+</sup> and acid concentration but no SCN<sup>−</sup> to zero the colorimeter. Accept: subtract the absorbance of Fe<sup>3+</sup> alone.
        "Fe<sup>3+</sup>와 산의 농도는 같지만 SCN<sup>−</sup>는 없는 블랭크로 비색계의 영점을 맞춘다. 인정: Fe<sup>3+</sup>만의 흡광도를 뺀다.",
      ],
    },

    // ── lab-equilibrium-q014 · numeric · exam · AHL · Reactivity 2.3.6 · 1 mark
    "lab-equilibrium-q014": {
      // EN: <p>A student finds the mean <i>K</i><sub>c</sub> of the iron(III) thiocyanate equilibrium to be 1.52 × 10<sup>2</sup>. The textbook value is 1.40 × 10<sup>2</sup>. Calculate the percentage error.</p>
      stem: "<p>한 학생이 싸이오사이안산 철(III) 평형의 평균 <i>K</i><sub>c</sub>를 1.52 × 10<sup>2</sup>로 구해요. 교과서 값은 1.40 × 10<sup>2</sup>이에요. 백분율 오차를 계산하시오 (calculate).</p>",
      hints: [
        // EN: Percentage error = |experimental − literature| ÷ literature × 100.
        "백분율 오차 = |실험값 − 문헌값| ÷ 문헌값 × 100.",
      ],
      // EN: <div class="worked__math">% error = (152 − 140) ÷ 140 × 100 = 8.6 %</div><p>If the percentage uncertainty of the method is larger than this (about 7 % in the worked example in the lab), the difference is within the uncertainty; if it is smaller, a systematic error is likely.</p>
      solution: "<div class=\"worked__math\">백분율 오차 = (152 − 140) ÷ 140 × 100 = 8.6 %</div><p>방법의 백분율 불확도가 이보다 크면(실험의 예제에서는 약 7 %) 차이는 불확도 범위 안이에요. 이보다 작으면 계통 오차가 있을 가능성이 커요.</p>",
    },

  }
});
