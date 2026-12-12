/* r2-3 — ko question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ko', 'r2-3', {
  questions: {

    // ── r2-3-q001 · mcq · foundation · SL · Reactivity 2.3.1 · 1 mark
    "r2-3-q001": {
      // EN: <p>Which statement is correct for a reversible reaction at dynamic equilibrium in a closed system?</p>
      stem: "<p>닫힌계에서 가역 반응이 동적 평형에 있을 때, 옳은 설명은 어느 것인가요?</p>",
      options: [
        // EN: The concentrations of the reactants and the products are equal.
        "반응물과 생성물의 농도가 같다.",
        // EN: The forward and backward reactions have both stopped.
        "정반응과 역반응이 모두 멈췄다.",
        // EN: The rate of the forward reaction is greater than the rate of the backward reaction.
        "정반응 속도가 역반응 속도보다 크다.",
        // EN: The rate of the forward reaction equals the rate of the backward reaction.
        "정반응 속도와 역반응 속도가 같다.",
      ],
      hints: [
        // EN: “Dynamic” tells you that something is still happening.
        "“동적”이라는 말은 무언가가 아직 일어나고 있다는 뜻이에요.",
        // EN: Ask what has to be true for the concentrations to stop changing while both reactions continue.
        "두 반응이 모두 계속되는데도 농도가 더 이상 변하지 않으려면 무엇이 성립해야 하는지 생각해 보세요.",
      ],
      // EN: <p>At dynamic equilibrium both reactions continue at the same rate. Every product particle that forms is balanced by one that turns back, so the concentrations stay constant. They are usually not equal.</p>
      solution: "<p>동적 평형에서는 두 반응이 같은 속도로 계속 일어나요. 생성물 입자가 하나 만들어질 때마다 하나가 되돌아가므로 농도가 일정하게 유지돼요. 농도가 같은 것은 보통 아니에요.</p>",
      misconception: {
        // EN (option A): At equilibrium the concentrations are <em>constant</em>, not equal. A mixture can be 95 % products and still be at equilibrium.
        "0": "평형에서 농도는 같은 것이 아니라 <em>일정한</em> 거예요. 혼합물의 95 %가 생성물이어도 평형일 수 있어요.",
        // EN (option B): Both reactions continue. That is what “dynamic” means. They go at the same rate, so there is no overall change.
        "1": "두 반응은 모두 계속돼요. 그것이 “동적”이라는 뜻이에요. 속도가 같아서 전체적으로는 변화가 없는 거예요.",
        // EN (option C): If the forward rate were greater, products would keep building up and the concentrations would still be changing.
        "2": "정반응 속도가 더 크다면 생성물이 계속 쌓여서 농도가 여전히 변하고 있을 거예요.",
      },
    },

    // ── r2-3-q002 · multi · foundation · SL · Reactivity 2.3.1 · 1 mark
    "r2-3-q002": {
      // EN: <p>Which are characteristics of a system at dynamic equilibrium? Select <strong>all</strong> that apply.</p>
      stem: "<p>동적 평형에 있는 계의 특징은 어느 것인가요? 해당하는 것을 <strong>모두</strong> 고르세요.</p>",
      options: [
        // EN: It is a closed system: no matter enters or leaves.
        "닫힌계이다: 물질이 들어오거나 나가지 않는다.",
        // EN: Macroscopic properties such as colour and pressure are constant.
        "색과 압력 같은 거시적 성질이 일정하다.",
        // EN: The amount of product is equal to the amount of reactant.
        "생성물의 양이 반응물의 양과 같다.",
        // EN: Reactant particles are still turning into product particles.
        "반응물 입자가 계속 생성물 입자로 바뀌고 있다.",
        // EN: No more collisions take place between reactant particles.
        "반응물 입자 사이의 충돌이 더 이상 일어나지 않는다.",
      ],
      hints: [
        // EN: There are three correct statements.
        "옳은 설명은 세 개예요.",
        // EN: Think about what you can measure (colour, pressure) and what is happening to the particles.
        "측정할 수 있는 것(색, 압력)과 입자에서 일어나는 일을 생각해 보세요.",
      ],
      // EN: <p>Correct: closed system; constant macroscopic properties (colour, pressure, concentration); both reactions continue at equal rates. The amounts of reactants and products are constant but not equal, and collisions never stop.</p>
      solution: "<p>옳은 것: 닫힌계, 일정한 거시적 성질(색, 압력, 농도), 같은 속도로 계속 일어나는 두 반응. 반응물과 생성물의 양은 일정하지만 같지는 않고, 충돌은 멈추지 않아요.</p>",
      misconception: {
        // EN (option C): The amounts are constant, but almost never equal. Their ratio depends on the value of K.
        "2": "양은 일정하지만 같은 경우는 거의 없어요. 그 비는 K의 값에 따라 달라져요.",
        // EN (option E): Particles keep colliding and reacting in both directions. The two rates are simply equal.
        "4": "입자는 계속 충돌하고 양방향으로 반응해요. 두 속도가 같을 뿐이에요.",
      },
    },

    // ── r2-3-q003 · mcq · foundation · SL · Reactivity 2.3.1 · 1 mark
    "r2-3-q003": {
      // EN: <p>Some water is sealed in a flask and kept at 30 °C. After a while the pressure of water vapour in the flask stops changing. Which statement explains this?</p>
      stem: "<p>물을 플라스크에 넣고 밀폐해 30 °C로 유지해요. 얼마 후 플라스크 안의 수증기 압력이 더 이상 변하지 않아요. 이를 설명하는 것은 어느 것인가요?</p>",
      options: [
        // EN: Evaporation has stopped because the air in the flask is saturated.
        "플라스크 안의 공기가 포화되어 증발이 멈췄다.",
        // EN: All the liquid water has evaporated.
        "액체 물이 모두 증발했다.",
        // EN: The rate of evaporation equals the rate of condensation.
        "증발 속도가 응축 속도와 같다.",
        // EN: The rate of condensation is greater than the rate of evaporation.
        "응축 속도가 증발 속도보다 크다.",
      ],
      hints: [
        // EN: This is a physical equilibrium: <span class="chem">H2O(l) <=> H2O(g)</span>.
        "이것은 물리적 평형이에요: <span class=\"chem\">H2O(l) <=> H2O(g)</span>.",
        // EN: What two processes are happening at the surface of the liquid?
        "액체 표면에서 어떤 두 과정이 일어나고 있나요?",
      ],
      // EN: <p>In the sealed flask, <span class="chem">H2O(l) <=> H2O(g)</span> reaches dynamic equilibrium. Molecules still evaporate and condense, but at equal rates, so the amount of vapour, and so its pressure, stays constant.</p>
      solution: "<p>밀폐된 플라스크에서 <span class=\"chem\">H2O(l) <=> H2O(g)</span>가 동적 평형에 도달해요. 분자는 여전히 증발하고 응축하지만 속도가 같아서, 증기의 양과 그에 따른 압력이 일정하게 유지돼요.</p>",
      misconception: {
        // EN (option A): Molecules at the surface keep escaping. Evaporation never stops while there is liquid present.
        "0": "표면의 분자는 계속 빠져나가요. 액체가 있는 한 증발은 멈추지 않아요.",
        // EN (option B): Liquid is still present: the vapour pressure is constant because a balance has been reached, not because the liquid has gone.
        "1": "액체는 아직 남아 있어요. 증기압이 일정한 것은 액체가 없어져서가 아니라 균형에 도달했기 때문이에요.",
        // EN (option D): If condensation were faster, the amount of vapour would fall and the pressure would keep dropping.
        "3": "응축이 더 빠르다면 증기의 양이 줄어서 압력이 계속 내려갈 거예요.",
      },
    },

    // ── r2-3-q004 · short · exam · SL · Reactivity 2.3.1 · 2 marks
    "r2-3-q004": {
      // EN: <p>A little liquid bromine is placed in a stoppered gas jar at constant temperature. The orange-brown colour of the vapour above the liquid becomes darker and then stops changing.</p><p>Describe <strong>two</strong> characteristics of the system once the colour stops changing. [2]</p>
      stem: "<p>액체 브로민을 조금 마개로 막은 기체 병에 넣고 온도를 일정하게 유지해요. 액체 위 증기의 주황빛 갈색이 점점 진해지다가 더 이상 변하지 않아요.</p><p>색이 더 이상 변하지 않을 때 이 계의 특징을 <strong>두 가지</strong> 서술하시오 (describe). [2]</p>",
      hints: [
        // EN: “Describe” means say what is true of the system, not why the colour got darker.
        "“서술하라”는 색이 왜 진해졌는지가 아니라 이 계에 대해 무엇이 참인지를 말하라는 뜻이에요.",
        // EN: One point about rates, one about what stays the same.
        "하나는 속도에 관한 것, 하나는 변하지 않는 것에 관한 것이에요.",
      ],
      // EN: <p>M1: evaporation and condensation happen at equal rates.</p><p>M2: the amount of bromine vapour, and so the colour, stays constant even though both processes continue.</p><p data-i18n="both">Exam tip: write “rates are equal”, never “concentrations are equal”.</p>
      solution: "<p>M1: 증발과 응축이 같은 속도로 일어난다.</p><p>M2: 두 과정이 모두 계속되는데도 브로민 증기의 양, 곧 색이 일정하게 유지된다.</p><p data-i18n=\"both\">시험 팁: “속도가 같다”라고 쓰고, “농도가 같다”라고는 절대 쓰지 마세요.</p>",
      // EN: <p>The system has reached dynamic equilibrium, <span class="chem">Br2(l) <=> Br2(g)</span>. The rate of evaporation equals the rate of condensation. The concentration of bromine vapour (the colour, the pressure) stays constant, although molecules are still moving between liquid and vapour.</p>
      answer: "<p>이 계는 동적 평형 <span class=\"chem\">Br2(l) <=> Br2(g)</span>에 도달했다. 증발 속도와 응축 속도가 같다. 분자가 액체와 기체 사이를 계속 오가는데도 브로민 증기의 농도(색, 압력)는 일정하게 유지된다.</p>",
      markscheme: [
        // EN: Rate of evaporation = rate of condensation (rates of the forward and backward processes are equal).
        "증발 속도 = 응축 속도(정반응 과정과 역반응 과정의 속도가 같다).",
        // EN: Concentration / amount of vapour (or colour, or vapour pressure) remains constant; both processes continue (it is dynamic). Accept “closed system” as an alternative second point.
        "증기의 농도/양(또는 색, 증기압)이 일정하게 유지된다. 두 과정은 모두 계속된다(동적이다). 두 번째 요점으로 “닫힌계”도 인정한다.",
      ],
    },

    // ── r2-3-q005 · mcq · exam · SL · Reactivity 2.3.1 · 1 mark
    "r2-3-q005": {
      // EN: <p>Hydrogen and iodine are sealed in a flask at 700 K and react: <span class="chem">H2(g) + I2(g) <=> 2HI(g)</span>. No HI is present at the start. Which describes the rates as the system approaches equilibrium?</p>
      stem: "<p>수소와 아이오딘을 플라스크에 넣고 밀폐해 700 K에서 반응시켜요: <span class=\"chem\">H2(g) + I2(g) <=> 2HI(g)</span>. 처음에는 HI가 없어요. 계가 평형에 가까워질 때의 속도를 옳게 나타낸 것은 어느 것인가요?</p>",
      options: [
        // EN: The forward rate increases and the backward rate decreases until they are equal.
        "정반응 속도는 증가하고 역반응 속도는 감소해서 서로 같아진다.",
        // EN: The forward rate decreases and the backward rate increases until they are equal.
        "정반응 속도는 감소하고 역반응 속도는 증가해서 서로 같아진다.",
        // EN: Both rates decrease until they reach zero.
        "두 속도가 모두 감소해서 0이 된다.",
        // EN: The forward rate stays constant while the backward rate rises to meet it.
        "정반응 속도는 일정하게 유지되고 역반응 속도가 올라가 그 값에 이른다.",
      ],
      hints: [
        // EN: At the start, which reaction is fastest, and which has a rate of zero?
        "처음에 어느 반응이 가장 빠르고, 어느 반응의 속도가 0일까요?",
        // EN: How do the concentrations of the reactants and of HI change with time?
        "반응물과 HI의 농도는 시간에 따라 어떻게 변하나요?",
      ],
      // EN: <p>At the start there is no HI, so the backward rate is zero and the forward rate is at its highest. As H<sub>2</sub> and I<sub>2</sub> are used up, the forward rate falls. As HI builds up, the backward rate rises. When the two rates meet, equilibrium is reached.</p>
      solution: "<p>처음에는 HI가 없으므로 역반응 속도는 0이고 정반응 속도는 가장 커요. H<sub>2</sub>와 I<sub>2</sub>가 소모되면서 정반응 속도가 줄어요. HI가 쌓이면서 역반응 속도는 커져요. 두 속도가 만나면 평형에 도달해요.</p>",
      misconception: {
        // EN (option A): The forward rate depends on the concentrations of H<sub>2</sub> and I<sub>2</sub>, which fall as they are used up. So the forward rate falls, it does not rise.
        "0": "정반응 속도는 H<sub>2</sub>와 I<sub>2</sub>의 농도에 따라 정해지고, 그 농도는 소모되면서 줄어들어요. 그래서 정반응 속도는 증가하지 않고 감소해요.",
        // EN (option C): The rates become equal, not zero. At equilibrium both reactions still go on.
        "2": "속도는 0이 아니라 같아져요. 평형에서도 두 반응은 계속 일어나요.",
        // EN (option D): As H<sub>2</sub> and I<sub>2</sub> are used up their concentrations fall, so the forward rate cannot stay constant.
        "3": "H<sub>2</sub>와 I<sub>2</sub>가 소모되면 농도가 줄어드므로 정반응 속도가 일정할 수 없어요.",
      },
    },

    // ── r2-3-q006 · order · foundation · SL · Reactivity 2.3.1 · 1 mark
    "r2-3-q006": {
      // EN: <p>Colourless <span class="chem">N2O4</span> is sealed in a flask. It slowly forms brown <span class="chem">NO2</span>: <span class="chem">N2O4(g) <=> 2NO2(g)</span>. Put the stages in order, starting when the flask is sealed.</p>
      stem: "<p>무색의 <span class=\"chem\">N2O4</span>를 플라스크에 넣고 밀폐해요. 이것이 천천히 갈색 <span class=\"chem\">NO2</span>가 돼요: <span class=\"chem\">N2O4(g) <=> 2NO2(g)</span>. 플라스크를 밀폐한 때부터 시작해서 단계를 순서대로 놓으시오.</p>",
      options: [
        // EN: Only N<sub>2</sub>O<sub>4</sub> is present: the forward rate is highest and the backward rate is zero.
        "N<sub>2</sub>O<sub>4</sub>만 있다: 정반응 속도가 가장 크고 역반응 속도는 0이다.",
        // EN: NO<sub>2</sub> forms and the colour darkens: the forward rate falls and the backward rate rises.
        "NO<sub>2</sub>가 생기고 색이 진해진다: 정반응 속도는 줄고 역반응 속도는 커진다.",
        // EN: The forward and backward rates become equal.
        "정반응 속도와 역반응 속도가 같아진다.",
        // EN: The colour stays constant although both reactions continue.
        "두 반응이 계속되는데도 색이 일정하게 유지된다.",
      ],
      hints: [
        // EN: Start where there is no product at all.
        "생성물이 전혀 없는 상태에서 시작하세요.",
        // EN: The last stage is what you would observe once equilibrium has been reached.
        "마지막 단계는 평형에 도달한 뒤에 관찰되는 모습이에요.",
      ],
      // EN: <p>Only reactant at first, so only the forward reaction happens. As product forms, the forward rate falls and the backward rate rises. When the rates are equal the system is at equilibrium, and the colour stays constant even though both reactions are still going.</p>
      solution: "<p>처음에는 반응물만 있으므로 정반응만 일어나요. 생성물이 생기면서 정반응 속도는 줄고 역반응 속도는 커져요. 두 속도가 같아지면 계는 평형이고, 두 반응이 계속되는데도 색은 일정하게 유지돼요.</p>",
    },

    // ── r2-3-q007 · short · challenge · SL · Reactivity 2.3.1 · 2 marks
    "r2-3-q007": {
      // EN: <p>A mixture of <span class="chem">H2</span>, <span class="chem">I2</span> and <span class="chem">HI</span> is at equilibrium in a sealed flask. A small amount of iodine made of a radioactive isotope is added, and the flask is kept at the same temperature. After some time the radioactivity is found in the <span class="chem">HI</span> molecules as well as in the <span class="chem">I2</span>.</p><p>Explain how this shows that the equilibrium is dynamic. [2]</p>
      stem: "<p><span class=\"chem\">H2</span>, <span class=\"chem\">I2</span>, <span class=\"chem\">HI</span>의 혼합물이 밀폐된 플라스크에서 평형을 이루고 있어요. 방사성 동위 원소로 이루어진 아이오딘을 소량 넣고 플라스크를 같은 온도로 유지해요. 얼마 후 방사능이 <span class=\"chem\">I2</span>뿐 아니라 <span class=\"chem\">HI</span> 분자에서도 발견돼요.</p><p>이것이 평형이 동적임을 어떻게 보여 주는지 설명하시오 (explain). [2]</p>",
      hints: [
        // EN: If the reactions had stopped, where would the radioactive atoms stay?
        "반응이 멈췄다면 방사성 원자는 어디에 남아 있을까요?",
        // EN: The concentrations did not change. What does that tell you about the two rates?
        "농도는 변하지 않았어요. 이것은 두 속도에 대해 무엇을 알려 주나요?",
      ],
      // EN: <p>If the reactions had stopped, the radioactive atoms would stay in the I<sub>2</sub> molecules they were added as. Finding them in HI shows that I<sub>2</sub> is still turning into HI (and HI back into I<sub>2</sub>). Because the total concentrations stay constant, the two opposite reactions must have equal rates: the equilibrium is dynamic.</p>
      solution: "<p>반응이 멈췄다면 방사성 원자는 처음 넣은 I<sub>2</sub> 분자에 그대로 있을 거예요. HI에서 발견된다는 것은 I<sub>2</sub>가 계속 HI로 바뀌고 있다는 것(그리고 HI가 다시 I<sub>2</sub>로 바뀌고 있다는 것)을 보여 줘요. 전체 농도가 일정하게 유지되므로 서로 반대인 두 반응의 속도가 같아야 해요. 그래서 평형은 동적이에요.</p>",
      // EN: <p>The radioactive iodine atoms can only end up in HI if the forward reaction is still happening, turning I<sub>2</sub> into HI. Over time the labelled atoms spread among I<sub>2</sub> and HI because both the forward and the backward reactions continue. Yet the overall concentrations stay the same, so the two reactions must be going at equal rates.</p>
      answer: "<p>방사성 아이오딘 원자가 HI에서 나타나려면 I<sub>2</sub>를 HI로 바꾸는 정반응이 계속 일어나고 있어야 한다. 정반응과 역반응이 모두 계속되므로 시간이 지나면서 표지된 원자가 I<sub>2</sub>와 HI에 퍼진다. 그런데도 전체 농도는 그대로이므로 두 반응의 속도가 같아야 한다.</p>",
      markscheme: [
        // EN: Labelled iodine appearing in HI shows that the forward reaction (I<sub>2</sub> → HI) is still happening at equilibrium / the reactions have not stopped.
        "표지된 아이오딘이 HI에서 나타난다는 것은 평형에서도 정반응(I<sub>2</sub> → HI)이 계속 일어나고 있음을/반응이 멈추지 않았음을 보여 준다.",
        // EN: Labelled atoms are exchanged in both directions while the overall concentrations stay constant, so the forward and backward rates are equal.
        "표지된 원자가 양방향으로 교환되면서 전체 농도는 일정하게 유지되므로 정반응 속도와 역반응 속도가 같다.",
      ],
    },

    // ── r2-3-q008 · mcq · foundation · SL · Reactivity 2.3.2 · 1 mark
    "r2-3-q008": {
      // EN: <p>What is the equilibrium constant expression for <span class="chem">N2(g) + 3H2(g) <=> 2NH3(g)</span>?</p>
      stem: "<p><span class=\"chem\">N2(g) + 3H2(g) <=> 2NH3(g)</span>의 평형 상수식은 무엇인가요?</p>",
      options: [
        // EN: <i>K</i> = <span class="frac"><span>[N<sub>2</sub>][H<sub>2</sub>]<sup>3</sup></span><span>[NH<sub>3</sub>]<sup>2</sup></span></span>
        "<i>K</i> = <span class=\"frac\"><span>[N<sub>2</sub>][H<sub>2</sub>]<sup>3</sup></span><span>[NH<sub>3</sub>]<sup>2</sup></span></span>",
        // EN: <i>K</i> = <span class="frac"><span>2[NH<sub>3</sub>]</span><span>[N<sub>2</sub>] × 3[H<sub>2</sub>]</span></span>
        "<i>K</i> = <span class=\"frac\"><span>2[NH<sub>3</sub>]</span><span>[N<sub>2</sub>] × 3[H<sub>2</sub>]</span></span>",
        // EN: <i>K</i> = <span class="frac"><span>[NH<sub>3</sub>]<sup>2</sup></span><span>[N<sub>2</sub>][H<sub>2</sub>]<sup>3</sup></span></span>
        "<i>K</i> = <span class=\"frac\"><span>[NH<sub>3</sub>]<sup>2</sup></span><span>[N<sub>2</sub>][H<sub>2</sub>]<sup>3</sup></span></span>",
        // EN: <i>K</i> = <span class="frac"><span>[NH<sub>3</sub>]<sup>2</sup></span><span>[N<sub>2</sub>] + [H<sub>2</sub>]<sup>3</sup></span></span>
        "<i>K</i> = <span class=\"frac\"><span>[NH<sub>3</sub>]<sup>2</sup></span><span>[N<sub>2</sub>] + [H<sub>2</sub>]<sup>3</sup></span></span>",
      ],
      hints: [
        // EN: Products over reactants.
        "생성물을 반응물로 나눠요.",
        // EN: Each coefficient in the equation becomes a power.
        "반응식의 각 계수가 지수가 돼요.",
      ],
      // EN: <div class="worked__math"><i>K</i> = <span class="frac"><span>[NH<sub>3</sub>]<sup>2</sup></span><span>[N<sub>2</sub>][H<sub>2</sub>]<sup>3</sup></span></span></div><p>Products on top, reactants underneath, terms multiplied, and each coefficient becomes the power of its concentration.</p>
      solution: "<div class=\"worked__math\"><i>K</i> = <span class=\"frac\"><span>[NH<sub>3</sub>]<sup>2</sup></span><span>[N<sub>2</sub>][H<sub>2</sub>]<sup>3</sup></span></span></div><p>생성물은 위, 반응물은 아래에 쓰고, 항은 곱하며, 각 계수는 그 농도의 지수가 돼요.</p>",
      misconception: {
        // EN (option A): This is upside down. Products go on top and reactants underneath.
        "0": "위아래가 뒤집혔어요. 생성물이 위, 반응물이 아래예요.",
        // EN (option B): The coefficients become <em>powers</em>, not multipliers.
        "1": "계수는 곱하는 수가 아니라 <em>지수</em>가 돼요.",
        // EN (option D): The concentration terms are multiplied together, not added.
        "3": "농도 항은 더하는 것이 아니라 곱해요.",
      },
    },

    // ── r2-3-q009 · mcq · foundation · SL · Reactivity 2.3.2 · 1 mark
    "r2-3-q009": {
      // EN: <p>What is the equilibrium constant expression for <span class="chem">2SO2(g) + O2(g) <=> 2SO3(g)</span>?</p>
      stem: "<p><span class=\"chem\">2SO2(g) + O2(g) <=> 2SO3(g)</span>의 평형 상수식은 무엇인가요?</p>",
      options: [
        // EN: <i>K</i> = <span class="frac"><span>[SO<sub>3</sub>]</span><span>[SO<sub>2</sub>][O<sub>2</sub>]</span></span>
        "<i>K</i> = <span class=\"frac\"><span>[SO<sub>3</sub>]</span><span>[SO<sub>2</sub>][O<sub>2</sub>]</span></span>",
        // EN: <i>K</i> = <span class="frac"><span>[SO<sub>3</sub>]<sup>2</sup></span><span>[SO<sub>2</sub>]<sup>2</sup>[O<sub>2</sub>]</span></span>
        "<i>K</i> = <span class=\"frac\"><span>[SO<sub>3</sub>]<sup>2</sup></span><span>[SO<sub>2</sub>]<sup>2</sup>[O<sub>2</sub>]</span></span>",
        // EN: <i>K</i> = <span class="frac"><span>[SO<sub>2</sub>]<sup>2</sup>[O<sub>2</sub>]</span><span>[SO<sub>3</sub>]<sup>2</sup></span></span>
        "<i>K</i> = <span class=\"frac\"><span>[SO<sub>2</sub>]<sup>2</sup>[O<sub>2</sub>]</span><span>[SO<sub>3</sub>]<sup>2</sup></span></span>",
        // EN: <i>K</i> = <span class="frac"><span>[2SO<sub>3</sub>]</span><span>[2SO<sub>2</sub>][O<sub>2</sub>]</span></span>
        "<i>K</i> = <span class=\"frac\"><span>[2SO<sub>3</sub>]</span><span>[2SO<sub>2</sub>][O<sub>2</sub>]</span></span>",
      ],
      hints: [
        // EN: Which species is the product?
        "어느 화학종이 생성물인가요?",
        // EN: Where do the 2s go?
        "2는 어디에 들어갈까요?",
      ],
      // EN: <div class="worked__math"><i>K</i> = <span class="frac"><span>[SO<sub>3</sub>]<sup>2</sup></span><span>[SO<sub>2</sub>]<sup>2</sup>[O<sub>2</sub>]</span></span></div>
      solution: "<div class=\"worked__math\"><i>K</i> = <span class=\"frac\"><span>[SO<sub>3</sub>]<sup>2</sup></span><span>[SO<sub>2</sub>]<sup>2</sup>[O<sub>2</sub>]</span></span></div>",
      misconception: {
        // EN (option A): The coefficients are missing. The 2s in the equation must appear as powers.
        "0": "계수가 빠졌어요. 반응식의 2는 지수로 나타나야 해요.",
        // EN (option C): This is the expression for the reverse reaction. For the equation as written, SO<sub>3</sub> is the product and goes on top.
        "2": "이것은 역반응의 식이에요. 쓰인 반응식에서는 SO<sub>3</sub>가 생성물이므로 위에 와요.",
        // EN (option D): A coefficient is not written inside the bracket. It becomes a power outside it.
        "3": "계수는 대괄호 안에 쓰지 않아요. 대괄호 바깥의 지수가 돼요.",
      },
    },

    // ── r2-3-q010 · mcq · exam · SL · Reactivity 2.3.2 · 1 mark
    "r2-3-q010": {
      // EN: <p>Ammonia reacts with oxygen at high temperature: <span class="chem">4NH3(g) + 5O2(g) <=> 4NO(g) + 6H2O(g)</span>. What is the equilibrium constant expression?</p>
      stem: "<p>암모니아가 높은 온도에서 산소와 반응해요: <span class=\"chem\">4NH3(g) + 5O2(g) <=> 4NO(g) + 6H2O(g)</span>. 평형 상수식은 무엇인가요?</p>",
      options: [
        // EN: <i>K</i> = <span class="frac"><span>[NO]<sup>4</sup></span><span>[NH<sub>3</sub>]<sup>4</sup>[O<sub>2</sub>]<sup>5</sup></span></span>
        "<i>K</i> = <span class=\"frac\"><span>[NO]<sup>4</sup></span><span>[NH<sub>3</sub>]<sup>4</sup>[O<sub>2</sub>]<sup>5</sup></span></span>",
        // EN: <i>K</i> = <span class="frac"><span>[NO]<sup>4</sup>[H<sub>2</sub>O]<sup>6</sup></span><span>[NH<sub>3</sub>]<sup>4</sup>[O<sub>2</sub>]<sup>5</sup></span></span>
        "<i>K</i> = <span class=\"frac\"><span>[NO]<sup>4</sup>[H<sub>2</sub>O]<sup>6</sup></span><span>[NH<sub>3</sub>]<sup>4</sup>[O<sub>2</sub>]<sup>5</sup></span></span>",
        // EN: <i>K</i> = <span class="frac"><span>[NO][H<sub>2</sub>O]</span><span>[NH<sub>3</sub>][O<sub>2</sub>]</span></span>
        "<i>K</i> = <span class=\"frac\"><span>[NO][H<sub>2</sub>O]</span><span>[NH<sub>3</sub>][O<sub>2</sub>]</span></span>",
        // EN: <i>K</i> = <span class="frac"><span>4[NO] + 6[H<sub>2</sub>O]</span><span>4[NH<sub>3</sub>] + 5[O<sub>2</sub>]</span></span>
        "<i>K</i> = <span class=\"frac\"><span>4[NO] + 6[H<sub>2</sub>O]</span><span>4[NH<sub>3</sub>] + 5[O<sub>2</sub>]</span></span>",
      ],
      hints: [
        // EN: Check the state symbol of water.
        "물의 상태 기호를 확인하세요.",
        // EN: Every gaseous species in a gas-phase equilibrium appears in K.
        "기체상 평형에서는 모든 기체 화학종이 K에 들어가요.",
      ],
      // EN: <div class="worked__math"><i>K</i> = <span class="frac"><span>[NO]<sup>4</sup>[H<sub>2</sub>O]<sup>6</sup></span><span>[NH<sub>3</sub>]<sup>4</sup>[O<sub>2</sub>]<sup>5</sup></span></span></div><p>All four species are gases, so this is a homogeneous equilibrium and every one of them appears, each raised to the power of its coefficient.</p>
      solution: "<div class=\"worked__math\"><i>K</i> = <span class=\"frac\"><span>[NO]<sup>4</sup>[H<sub>2</sub>O]<sup>6</sup></span><span>[NH<sub>3</sub>]<sup>4</sup>[O<sub>2</sub>]<sup>5</sup></span></span></div><p>네 화학종이 모두 기체이므로 균일 평형이에요. 따라서 모두 식에 들어가고, 각각 계수만큼 거듭제곱해요.</p>",
      misconception: {
        // EN (option A): Water is a gas here, at the same temperature as everything else, so it is part of this homogeneous mixture and must appear in K.
        "0": "여기서 물은 다른 물질과 같은 온도의 기체이므로 이 균일 혼합물의 일부예요. 그래서 K에 들어가야 해요.",
        // EN (option C): The coefficients have been left out. They must become powers.
        "2": "계수가 빠졌어요. 계수는 지수가 되어야 해요.",
        // EN (option D): Concentrations are multiplied and coefficients are powers. Nothing is added in a K expression.
        "3": "농도는 곱하고 계수는 지수예요. K식에는 더하는 것이 없어요.",
      },
    },

    // ── r2-3-q011 · mcq · exam · SL · Reactivity 2.3.2 · 1 mark
    "r2-3-q011": {
      // EN: <p>The equilibrium constant expression for a gas-phase reaction is</p><div class="worked__math"><i>K</i> = <span class="frac"><span>[NO<sub>2</sub>]<sup>2</sup></span><span>[NO]<sup>2</sup>[O<sub>2</sub>]</span></span></div><p>Which equation does it describe?</p>
      stem: "<p>어떤 기체 반응의 평형 상수식이 다음과 같아요.</p><div class=\"worked__math\"><i>K</i> = <span class=\"frac\"><span>[NO<sub>2</sub>]<sup>2</sup></span><span>[NO]<sup>2</sup>[O<sub>2</sub>]</span></span></div><p>이 식이 나타내는 반응식은 어느 것인가요?</p>",
      options: [
        // EN: <span class="chem">2NO2(g) <=> 2NO(g) + O2(g)</span>
        "<span class=\"chem\">2NO2(g) <=> 2NO(g) + O2(g)</span>",
        // EN: <span class="chem">NO(g) + O2(g) <=> NO2(g)</span>
        "<span class=\"chem\">NO(g) + O2(g) <=> NO2(g)</span>",
        // EN: <span class="chem">2NO(g) + O2(g) <=> 2NO2(g)</span>
        "<span class=\"chem\">2NO(g) + O2(g) <=> 2NO2(g)</span>",
        // EN: <span class="chem">2NO(g) + O2(g) <=> NO2(g)</span>
        "<span class=\"chem\">2NO(g) + O2(g) <=> NO2(g)</span>",
      ],
      hints: [
        // EN: Species on top are products, species underneath are reactants.
        "위에 있는 화학종은 생성물이고, 아래에 있는 화학종은 반응물이에요.",
        // EN: Each power is a coefficient.
        "각 지수가 계수예요.",
      ],
      // EN: <p>NO<sub>2</sub> is on top, so it is the product, with coefficient 2. NO (power 2) and O<sub>2</sub> (power 1) are underneath, so they are the reactants: <span class="chem">2NO(g) + O2(g) <=> 2NO2(g)</span>. The equation is balanced, as it must be.</p>
      solution: "<p>NO<sub>2</sub>가 위에 있으므로 생성물이고 계수는 2예요. NO(지수 2)와 O<sub>2</sub>(지수 1)는 아래에 있으므로 반응물이에요: <span class=\"chem\">2NO(g) + O2(g) <=> 2NO2(g)</span>. 이 반응식은 균형이 맞아 있어요. 당연히 그래야 해요.</p>",
      misconception: {
        // EN (option A): This is the reverse reaction. Its K would have NO<sub>2</sub> on the bottom.
        "0": "이것은 역반응이에요. 역반응의 K에서는 NO<sub>2</sub>가 아래에 와요.",
        // EN (option B): The powers tell you the coefficients: NO and NO<sub>2</sub> both have a power of 2. This equation is not balanced either.
        "1": "지수가 계수를 알려 줘요: NO와 NO<sub>2</sub>의 지수가 모두 2예요. 이 반응식은 균형도 맞지 않아요.",
        // EN (option D): NO<sub>2</sub> has a power of 2 in the expression, so its coefficient is 2. This equation is not balanced.
        "3": "식에서 NO<sub>2</sub>의 지수가 2이므로 계수는 2예요. 이 반응식은 균형이 맞지 않아요.",
      },
    },

    // ── r2-3-q012 · short · foundation · SL · Reactivity 2.3.2 · 1 mark
    "r2-3-q012": {
      // EN: <p>Ethanoic acid and ethanol are mixed and react to form ethyl ethanoate and water. All four substances are in the same liquid phase.</p><div class="worked__math"><span class="chem">CH3COOH(l) + C2H5OH(l) <=> CH3COOC2H5(l) + H2O(l)</span></div><p>Deduce the equilibrium constant expression. [1]</p>
      stem: "<p>ethanoic acid와 ethanol을 섞으면 반응해서 ethyl ethanoate와 물이 생겨요. 네 물질은 모두 같은 액체 상에 있어요.</p><div class=\"worked__math\"><span class=\"chem\">CH3COOH(l) + C2H5OH(l) <=> CH3COOC2H5(l) + H2O(l)</span></div><p>평형 상수식을 추론하시오 (deduce). [1]</p>",
      hints: [
        // EN: All coefficients are 1, so there are no powers to write.
        "계수가 모두 1이므로 쓸 지수가 없어요.",
        // EN: Water is a product here, made in the reaction. It is not the solvent.
        "여기서 물은 반응에서 만들어지는 생성물이에요. 용매가 아니에요.",
      ],
      // EN: <div class="worked__math"><i>K</i> = <span class="frac"><span>[CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub>][H<sub>2</sub>O]</span><span>[CH<sub>3</sub>COOH][C<sub>2</sub>H<sub>5</sub>OH]</span></span></div><p>This is a homogeneous equilibrium: everything is in one liquid phase. Water is formed in the reaction, so it appears in K like any other product.</p>
      solution: "<div class=\"worked__math\"><i>K</i> = <span class=\"frac\"><span>[CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub>][H<sub>2</sub>O]</span><span>[CH<sub>3</sub>COOH][C<sub>2</sub>H<sub>5</sub>OH]</span></span></div><p>이것은 균일 평형이에요. 모든 물질이 하나의 액체 상에 있어요. 물은 반응에서 만들어지므로 다른 생성물처럼 K에 들어가요.</p>",
      // EN: <div class="worked__math"><i>K</i> = <span class="frac"><span>[CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub>][H<sub>2</sub>O]</span><span>[CH<sub>3</sub>COOH][C<sub>2</sub>H<sub>5</sub>OH]</span></span></div>
      answer: "<div class=\"worked__math\"><i>K</i> = <span class=\"frac\"><span>[CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub>][H<sub>2</sub>O]</span><span>[CH<sub>3</sub>COOH][C<sub>2</sub>H<sub>5</sub>OH]</span></span></div>",
      markscheme: [
        // EN: Correct expression with both products on top and both reactants underneath, including [H<sub>2</sub>O].
        "올바른 식: 두 생성물이 위, 두 반응물이 아래이며 [H<sub>2</sub>O]를 포함한다.",
      ],
    },

    // ── r2-3-q013 · multi · exam · SL · Reactivity 2.3.2 · 1 mark
    "r2-3-q013": {
      // EN: <p>Which statements about the equilibrium constant, <i>K</i>, for a homogeneous reaction are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>균일 반응의 평형 상수 <i>K</i>에 대한 설명으로 옳은 것은 어느 것인가요? 해당하는 것을 <strong>모두</strong> 고르세요.</p>",
      options: [
        // EN: It is calculated from the concentrations at equilibrium.
        "평형에서의 농도로 계산한다.",
        // EN: Its value changes if the initial concentrations of the reactants are changed.
        "반응물의 처음 농도를 바꾸면 값이 변한다.",
        // EN: The coefficients in the balanced equation appear as powers.
        "균형 잡힌 반응식의 계수가 지수로 나타난다.",
        // EN: Its value depends on the temperature.
        "값이 온도에 따라 달라진다.",
        // EN: Its value increases when a catalyst is added.
        "촉매를 넣으면 값이 커진다.",
      ],
      hints: [
        // EN: Only one thing changes the value of K.
        "K의 값을 바꾸는 것은 한 가지뿐이에요.",
        // EN: K is built from the equation and from equilibrium concentrations.
        "K는 반응식과 평형 농도로 만들어요.",
      ],
      // EN: <p>K uses equilibrium concentrations, with coefficients as powers, and depends only on temperature. Starting concentrations and catalysts do not change it.</p>
      solution: "<p>K는 평형 농도를 쓰고, 계수를 지수로 쓰며, 온도에만 달라져요. 처음 농도나 촉매는 K를 바꾸지 않아요.</p>",
      misconception: {
        // EN (option B): Different starting mixtures reach different equilibrium concentrations, but they always give the same value of K at that temperature.
        "1": "처음 혼합물이 다르면 평형 농도도 다르지만, 같은 온도에서는 언제나 같은 K 값이 나와요.",
        // EN (option E): A catalyst speeds up the forward and backward reactions equally. It does not change K or the equilibrium mixture.
        "4": "촉매는 정반응과 역반응을 똑같이 빠르게 해요. K도 평형 혼합물도 바꾸지 않아요.",
      },
    },

    // ── r2-3-q014 · mcq · foundation · SL · Reactivity 2.3.3 · 1 mark
    "r2-3-q014": {
      // EN: <p>At 298 K, an equilibrium has <i>K</i> = 2 × 10<sup>−9</sup>. What does this tell you about the equilibrium mixture?</p>
      stem: "<p>298 K에서 어떤 평형의 <i>K</i> = 2 × 10<sup>−9</sup>이에요. 이것은 평형 혼합물에 대해 무엇을 알려 주나요?</p>",
      options: [
        // EN: It contains mostly reactants.
        "대부분 반응물이다.",
        // EN: It contains mostly products.
        "대부분 생성물이다.",
        // EN: It contains equal amounts of reactants and products.
        "반응물과 생성물의 양이 같다.",
        // EN: The reaction reaches equilibrium very slowly.
        "반응이 평형에 아주 느리게 도달한다.",
      ],
      hints: [
        // EN: K = [products] ÷ [reactants], roughly. Is the top bigger or smaller than the bottom?
        "K는 대략 [생성물] ÷ [반응물]이에요. 위쪽이 아래쪽보다 클까요, 작을까요?",
      ],
      // EN: <p>K ≪ 1, so the products term is far smaller than the reactants term. The equilibrium lies well to the left: the mixture is mostly reactants and the reaction hardly happens.</p>
      solution: "<p>K ≪ 1이므로 생성물 항이 반응물 항보다 훨씬 작아요. 평형은 왼쪽으로 크게 치우쳐 있어요. 혼합물은 대부분 반응물이고 반응이 거의 일어나지 않아요.</p>",
      misconception: {
        // EN (option B): Products are on top of the K expression. A very small K means the top is tiny compared with the bottom: very little product.
        "1": "생성물은 K식의 위에 있어요. K가 매우 작으면 위쪽이 아래쪽에 비해 아주 작다는 뜻이에요. 생성물이 아주 적어요.",
        // EN (option C): Similar amounts of both would give K close to 1, not 2 × 10<sup>−9</sup>.
        "2": "둘의 양이 비슷하면 K는 2 × 10<sup>−9</sup>이 아니라 1에 가까워요.",
        // EN (option D): K tells you how far a reaction goes, not how fast. A tiny K says nothing about the rate.
        "3": "K는 반응이 얼마나 멀리 가는지를 알려 줄 뿐, 얼마나 빠른지는 알려 주지 않아요. 아주 작은 K는 속도에 대해 아무것도 말해 주지 않아요.",
      },
    },

    // ── r2-3-q015 · numeric · foundation · SL · Reactivity 2.3.3 · 1 mark
    "r2-3-q015": {
      // EN: <p>For <span class="chem">A(g) + B(g) <=> C(g)</span>, <i>K</i> = 25 at a certain temperature. Calculate <i>K</i> for <span class="chem">C(g) <=> A(g) + B(g)</span> at the same temperature.</p>
      stem: "<p><span class=\"chem\">A(g) + B(g) <=> C(g)</span>의 <i>K</i>는 어떤 온도에서 25예요. 같은 온도에서 <span class=\"chem\">C(g) <=> A(g) + B(g)</span>의 <i>K</i>를 계산하시오 (calculate).</p>",
      hints: [
        // EN: Write both expressions. How is one related to the other?
        "두 식을 모두 써 보세요. 한 식은 다른 식과 어떤 관계인가요?",
        // EN: Reversing the equation turns the expression upside down: <i>K</i>′ = 1 / <i>K</i>.
        "반응식을 거꾸로 하면 식이 뒤집혀요: <i>K</i>′ = 1 / <i>K</i>.",
      ],
      // EN: <div class="worked__math"><i>K</i>′ = <span class="frac"><span>1</span><span><i>K</i></span></span> = <span class="frac"><span>1</span><span>25</span></span> = <strong>0.040</strong></div><p>The products of one reaction are the reactants of the other, so the expression is inverted.</p>
      solution: "<div class=\"worked__math\"><i>K</i>′ = <span class=\"frac\"><span>1</span><span><i>K</i></span></span> = <span class=\"frac\"><span>1</span><span>25</span></span> = <strong>0.040</strong></div><p>한 반응의 생성물은 다른 반응의 반응물이므로 식이 뒤집혀요.</p>",
    },

    // ── r2-3-q016 · numeric · exam · SL · Reactivity 2.3.3 · 1 mark
    "r2-3-q016": {
      // EN: <p>At 500 K the equilibrium constant for <span class="chem">2NOBr(g) <=> 2NO(g) + Br2(g)</span> is 4.0 × 10<sup>−3</sup>. Calculate the equilibrium constant for <span class="chem">2NO(g) + Br2(g) <=> 2NOBr(g)</span> at 500 K.</p>
      stem: "<p>500 K에서 <span class=\"chem\">2NOBr(g) <=> 2NO(g) + Br2(g)</span>의 평형 상수는 4.0 × 10<sup>−3</sup>이에요. 500 K에서 <span class=\"chem\">2NO(g) + Br2(g) <=> 2NOBr(g)</span>의 평형 상수를 계산하시오 (calculate).</p>",
      hints: [
        // EN: Is the second equation the reverse of the first, with the same coefficients?
        "두 번째 반응식은 계수는 같고 첫 번째 반응식을 거꾸로 한 것인가요?",
        // EN: <i>K</i>′ = 1 / <i>K</i>.
        "<i>K</i>′ = 1 / <i>K</i>.",
      ],
      // EN: <div class="worked__math"><i>K</i>′ = <span class="frac"><span>1</span><span>4.0 × 10<sup>−3</sup></span></span> = <strong>250</strong></div><p>The coefficients are the same, so only the inversion applies. A small K for one direction means a large K for the other.</p>
      solution: "<div class=\"worked__math\"><i>K</i>′ = <span class=\"frac\"><span>1</span><span>4.0 × 10<sup>−3</sup></span></span> = <strong>250</strong></div><p>계수가 같으므로 뒤집기만 적용돼요. 한 방향의 K가 작으면 반대 방향의 K는 커요.</p>",
    },

    // ── r2-3-q017 · mcq · exam · SL · Reactivity 2.3.3 · 1 mark
    "r2-3-q017": {
      // EN: <p>At a certain temperature, <i>K</i> = 0.020 for <span class="chem">2HI(g) <=> H2(g) + I2(g)</span>. What is <i>K</i> for <span class="chem">H2(g) + I2(g) <=> 2HI(g)</span> at the same temperature?</p>
      stem: "<p>어떤 온도에서 <span class=\"chem\">2HI(g) <=> H2(g) + I2(g)</span>의 <i>K</i> = 0.020이에요. 같은 온도에서 <span class=\"chem\">H2(g) + I2(g) <=> 2HI(g)</span>의 <i>K</i>는 얼마인가요?</p>",
      options: [
        // EN: −0.020
        "−0.020",
        // EN: 0.020
        "0.020",
        // EN: 50
        "50",
        // EN: 0.010
        "0.010",
      ],
      hints: [
        // EN: Write the K expression for each reaction.
        "각 반응의 K식을 써 보세요.",
        // EN: One expression is the other turned upside down.
        "한 식은 다른 식을 뒤집은 것이에요.",
      ],
      // EN: <div class="worked__math"><i>K</i>′ = <span class="frac"><span>1</span><span>0.020</span></span> = <strong>50</strong></div>
      solution: "<div class=\"worked__math\"><i>K</i>′ = <span class=\"frac\"><span>1</span><span>0.020</span></span> = <strong>50</strong></div>",
      misconception: {
        // EN (option A): K is a ratio of concentrations, so it is always positive. Reversing a reaction inverts K; it does not change its sign.
        "0": "K는 농도의 비이므로 언제나 양수예요. 반응을 거꾸로 하면 K가 뒤집히는 것이지 부호가 바뀌는 것이 아니에요.",
        // EN (option B): The two equations are different. Reversing the reaction swaps top and bottom of the expression, so K changes.
        "1": "두 반응식은 서로 달라요. 반응을 거꾸로 하면 식의 위아래가 바뀌므로 K가 변해요.",
        // EN (option D): You halved K. Reversing an equation gives the reciprocal, 1 ÷ K.
        "3": "K를 절반으로 했어요. 반응식을 거꾸로 하면 역수인 1 ÷ K가 돼요.",
      },
    },

    // ── r2-3-q018 · numeric · challenge · SL · Reactivity 2.3.3 · 2 marks
    "r2-3-q018": {
      // EN: <p>At a certain temperature <i>K</i> = 0.50 for <span class="chem">N2(g) + 3H2(g) <=> 2NH3(g)</span>.</p><p>Calculate <i>K</i> for <span class="chem">NH3(g) <=> ½N2(g) + 3/2H2(g)</span> at the same temperature.</p>
      stem: "<p>어떤 온도에서 <span class=\"chem\">N2(g) + 3H2(g) <=> 2NH3(g)</span>의 <i>K</i> = 0.50이에요.</p><p>같은 온도에서 <span class=\"chem\">NH3(g) <=> ½N2(g) + 3/2H2(g)</span>의 <i>K</i>를 계산하시오 (calculate).</p>",
      hints: [
        // EN: Two changes have been made to the equation: it has been reversed and halved.
        "반응식에 두 가지 변화가 있어요. 거꾸로 했고, 절반으로 했어요.",
        // EN: Reversing gives 1/<i>K</i>. Halving the coefficients halves every power, which is a square root.
        "거꾸로 하면 1/<i>K</i>가 돼요. 계수를 절반으로 하면 모든 지수가 절반이 되므로 제곱근이 돼요.",
      ],
      // EN: <p>Write the new expression and compare it with the original:</p><div class="worked__math"><i>K</i>′ = <span class="frac"><span>[N<sub>2</sub>]<sup>1/2</sup>[H<sub>2</sub>]<sup>3/2</sup></span><span>[NH<sub>3</sub>]</span></span> = <span class="frac"><span>1</span><span><i>K</i><sup>1/2</sup></span></span></div><div class="worked__math"><i>K</i>′ = <span class="frac"><span>1</span><span>√0.50</span></span> = <strong>1.4</strong></div><p>The guide asks you to handle reversed equations. Scaling an equation is the same idea applied to the powers, and is a good check that you understand where the powers come from.</p>
      solution: "<p>새 식을 쓰고 원래 식과 비교해 보세요.</p><div class=\"worked__math\"><i>K</i>′ = <span class=\"frac\"><span>[N<sub>2</sub>]<sup>1/2</sup>[H<sub>2</sub>]<sup>3/2</sup></span><span>[NH<sub>3</sub>]</span></span> = <span class=\"frac\"><span>1</span><span><i>K</i><sup>1/2</sup></span></span></div><div class=\"worked__math\"><i>K</i>′ = <span class=\"frac\"><span>1</span><span>√0.50</span></span> = <strong>1.4</strong></div><p>교육과정 안내서는 거꾸로 한 반응식을 다루도록 요구해요. 반응식에 수를 곱하는 것은 같은 생각을 지수에 적용한 것이고, 지수가 어디서 나오는지 이해했는지 확인하는 좋은 방법이에요.</p>",
    },

    // ── r2-3-q019 · mcq · foundation · SL · Reactivity 2.3.3 · 1 mark
    "r2-3-q019": {
      // EN: <p>For which value of <i>K</i> would the equilibrium mixture contain significant amounts of both reactants and products?</p>
      stem: "<p>평형 혼합물에 반응물과 생성물이 모두 상당한 양 들어 있으려면 <i>K</i>가 어느 값이어야 하나요?</p>",
      options: [
        // EN: 5 × 10<sup>−12</sup>
        "5 × 10<sup>−12</sup>",
        // EN: 3 × 10<sup>15</sup>
        "3 × 10<sup>15</sup>",
        // EN: 1 × 10<sup>−6</sup>
        "1 × 10<sup>−6</sup>",
        // EN: 0.8
        "0.8",
      ],
      hints: [
        // EN: Products ÷ reactants ≈ 1 when there is a similar amount of each.
        "각각의 양이 비슷하면 생성물 ÷ 반응물 ≈ 1이에요.",
      ],
      // EN: <p>A value of K near 1 means the top and the bottom of the expression are of similar size, so there are significant amounts of both. Very small K: mostly reactants. Very large K: mostly products.</p>
      solution: "<p>K가 1에 가까우면 식의 위쪽과 아래쪽이 비슷한 크기이므로 둘 다 상당한 양 있어요. K가 아주 작으면 대부분 반응물이고, K가 아주 크면 대부분 생성물이에요.</p>",
      misconception: {
        // EN (option A): This K is extremely small. The mixture is almost all reactants.
        "0": "이 K는 매우 작아요. 혼합물은 거의 전부 반응물이에요.",
        // EN (option B): This K is extremely large. The reaction goes almost to completion and very little reactant is left.
        "1": "이 K는 매우 커요. 반응이 거의 완결까지 진행되어 반응물이 거의 남지 않아요.",
        // EN (option C): K ≪ 1 here. The mixture is mostly reactants.
        "2": "여기서는 K ≪ 1이에요. 혼합물은 대부분 반응물이에요.",
      },
    },

    // ── r2-3-q033 · mcq · foundation · SL · Reactivity 2.3.3 · 1 mark
    "r2-3-q033": {
      // EN: <p>A gaseous equilibrium mixture is in a sealed container. Which change alters the value of <i>K</i>?</p>
      stem: "<p>기체 평형 혼합물이 밀폐된 용기에 들어 있어요. 어떤 변화가 <i>K</i>의 값을 바꾸나요?</p>",
      options: [
        // EN: Adding more of one of the reactants
        "반응물 중 하나를 더 넣는다",
        // EN: Increasing the pressure by reducing the volume
        "부피를 줄여 압력을 높인다",
        // EN: Changing the temperature
        "온도를 바꾼다",
        // EN: Adding a catalyst
        "촉매를 넣는다",
      ],
      hints: [
        // EN: K is a constant only at a fixed …?
        "K는 무엇이 고정되어 있을 때만 일정할까요?",
      ],
      // EN: <p>K depends only on temperature. Changes in concentration or pressure move the position of equilibrium until the mixture fits the same K again. A catalyst changes neither.</p>
      solution: "<p>K는 온도에만 달라져요. 농도나 압력의 변화는 혼합물이 다시 같은 K에 맞을 때까지 평형 위치를 이동시켜요. 촉매는 둘 다 바꾸지 않아요.</p>",
      misconception: {
        // EN (option A): Adding a reactant shifts the position of equilibrium, but the new mixture has the same value of K.
        "0": "반응물을 넣으면 평형 위치가 이동하지만, 새 혼합물의 K는 같은 값이에요.",
        // EN (option B): Pressure can change the equilibrium composition, but not K.
        "1": "압력은 평형 조성을 바꿀 수 있지만 K는 바꾸지 못해요.",
        // EN (option D): A catalyst changes neither the position of equilibrium nor K. It only makes equilibrium arrive sooner.
        "3": "촉매는 평형 위치도 K도 바꾸지 않아요. 평형에 더 빨리 도달하게 할 뿐이에요.",
      },
    },

    // ── r2-3-q020 · mcq · exam · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q020": {
      // EN: <p>The equilibrium constant for a reaction is 1.6 × 10<sup>3</sup> at 300 K and 2.5 at 500 K. What can be deduced?</p>
      stem: "<p>어떤 반응의 평형 상수가 300 K에서 1.6 × 10<sup>3</sup>이고 500 K에서 2.5예요. 무엇을 추론할 수 있나요?</p>",
      options: [
        // EN: The forward reaction is endothermic.
        "정반응은 흡열이다.",
        // EN: The forward reaction is faster at 300 K than at 500 K.
        "정반응은 500 K보다 300 K에서 더 빠르다.",
        // EN: Nothing can be deduced about ΔH, because K depends only on concentrations.
        "K는 농도에만 달라지므로 ΔH에 대해 아무것도 추론할 수 없다.",
        // EN: The forward reaction is exothermic.
        "정반응은 발열이다.",
      ],
      hints: [
        // EN: Heating favours the endothermic direction.
        "가열하면 흡열 방향이 유리해져요.",
        // EN: K falls as T rises. Which direction is being favoured by heating?
        "T가 오르면 K가 줄어요. 가열로 어느 방향이 유리해지고 있나요?",
      ],
      // EN: <p>K falls when the temperature rises, so heating favours the backward reaction. Heating favours the endothermic direction, so the backward reaction is endothermic and the forward reaction is <strong>exothermic</strong>.</p>
      solution: "<p>온도가 오르면 K가 작아지므로 가열은 역반응을 유리하게 해요. 가열은 흡열 방향을 유리하게 하므로 역반응이 흡열이고, 정반응은 <strong>발열</strong>이에요.</p>",
      misconception: {
        // EN (option A): If the forward reaction were endothermic, heating would favour it and K would get bigger. Here K gets smaller as T rises.
        "0": "정반응이 흡열이라면 가열이 그 반응을 유리하게 해서 K가 커질 거예요. 여기서는 T가 오르면 K가 작아져요.",
        // EN (option B): K says how far a reaction goes, not how fast. Rates almost always increase with temperature.
        "1": "K는 반응이 얼마나 멀리 가는지를 알려 줄 뿐, 얼마나 빠른지는 알려 주지 않아요. 속도는 거의 언제나 온도가 오르면 증가해요.",
        // EN (option C): K does change with temperature, and the direction of that change tells you the sign of ΔH.
        "2": "K는 온도에 따라 달라지고, 그 변화의 방향이 ΔH의 부호를 알려 줘요.",
      },
    },

    // ── r2-3-q021 · mcq · foundation · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q021": {
      // EN: <p><span class="chem">N2(g) + 3H2(g) <=> 2NH3(g)</span></p><p>What happens to the position of equilibrium when the pressure is increased at constant temperature?</p>
      stem: "<p><span class=\"chem\">N2(g) + 3H2(g) <=> 2NH3(g)</span></p><p>온도를 일정하게 유지하고 압력을 높이면 평형 위치는 어떻게 되나요?</p>",
      options: [
        // EN: It shifts to the left, because the forward reaction is exothermic.
        "정반응이 발열이므로 왼쪽으로 이동한다.",
        // EN: It does not change, because only temperature affects an equilibrium.
        "평형에는 온도만 영향을 주므로 변하지 않는다.",
        // EN: It shifts to the left, because there are more gas molecules on the left.
        "왼쪽에 기체 분자가 더 많으므로 왼쪽으로 이동한다.",
        // EN: It shifts to the right, because there are fewer gas molecules on the right.
        "오른쪽에 기체 분자가 더 적으므로 오른쪽으로 이동한다.",
      ],
      hints: [
        // EN: Count the moles of gas on each side.
        "양쪽의 기체 몰 수를 세어 보세요.",
        // EN: The system responds by reducing the pressure. Which direction makes fewer gas molecules?
        "계는 압력을 줄이는 쪽으로 반응해요. 어느 방향이 기체 분자 수를 줄이나요?",
      ],
      // EN: <p>4 mol of gas on the left, 2 mol on the right. Increasing the pressure favours the side with fewer gas molecules, so the position shifts to the right and more ammonia forms. K does not change.</p>
      solution: "<p>왼쪽은 기체 4 mol, 오른쪽은 2 mol이에요. 압력을 높이면 기체 분자 수가 적은 쪽이 유리하므로 평형 위치가 오른쪽으로 이동하고 암모니아가 더 생겨요. K는 변하지 않아요.</p>",
      misconception: {
        // EN (option A): The sign of ΔH tells you about a temperature change, not a pressure change.
        "0": "ΔH의 부호는 온도 변화에 대해 알려 주는 것이지 압력 변화에 대해 알려 주는 것이 아니에요.",
        // EN (option B): Only temperature changes <em>K</em>. Pressure can still change the position of equilibrium when the numbers of gas molecules differ.
        "1": "<em>K</em>를 바꾸는 것은 온도뿐이에요. 기체 분자 수가 다르면 압력은 평형 위치를 바꿀 수 있어요.",
        // EN (option C): Higher pressure favours the side with <em>fewer</em> gas molecules, because moving that way reduces the pressure.
        "2": "압력이 높으면 기체 분자 수가 <em>더 적은</em> 쪽이 유리해요. 그쪽으로 가면 압력이 줄어들기 때문이에요.",
      },
    },

    // ── r2-3-q022 · mcq · foundation · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q022": {
      // EN: <p>What is the effect of adding a catalyst to a reversible reaction?</p>
      stem: "<p>가역 반응에 촉매를 넣으면 어떤 효과가 있나요?</p>",
      options: [
        // EN: The position of equilibrium shifts to the right and the yield increases.
        "평형 위치가 오른쪽으로 이동하고 수득량이 늘어난다.",
        // EN: Equilibrium is reached more quickly, with the same composition.
        "같은 조성으로 평형에 더 빨리 도달한다.",
        // EN: The value of K increases.
        "K의 값이 커진다.",
        // EN: Only the rate of the forward reaction increases.
        "정반응 속도만 증가한다.",
      ],
      hints: [
        // EN: A catalyst lowers the activation energy for both directions by the same amount.
        "촉매는 두 방향의 활성화 에너지를 같은 양만큼 낮춰요.",
      ],
      // EN: <p>A catalyst speeds up the forward and backward reactions equally. Equilibrium is reached sooner, but the equilibrium composition and K are unchanged.</p>
      solution: "<p>촉매는 정반응과 역반응을 똑같이 빠르게 해요. 평형에 더 빨리 도달하지만 평형 조성과 K는 변하지 않아요.</p>",
      misconception: {
        // EN (option A): A catalyst does not change how much product there is at equilibrium. It only gets you there sooner.
        "0": "촉매는 평형에서의 생성물의 양을 바꾸지 않아요. 평형에 더 빨리 도달하게 할 뿐이에요.",
        // EN (option C): Only temperature changes K.
        "2": "K를 바꾸는 것은 온도뿐이에요.",
        // EN (option D): The catalyst provides an alternative pathway for both directions, so both rates increase by the same factor.
        "3": "촉매는 두 방향 모두에 다른 경로를 제공하므로 두 속도가 같은 배수로 빨라져요.",
      },
    },

    // ── r2-3-q023 · mcq · exam · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q023": {
      // EN: <p><span class="chem">H2(g) + I2(g) <=> 2HI(g)</span> &nbsp; Δ<i>H</i> &lt; 0</p><p>The volume of the container is halved at constant temperature. What happens?</p>
      stem: "<p><span class=\"chem\">H2(g) + I2(g) <=> 2HI(g)</span> &nbsp; Δ<i>H</i> &lt; 0</p><p>온도를 일정하게 유지하고 용기의 부피를 절반으로 줄여요. 어떻게 되나요?</p>",
      options: [
        // EN: The position shifts to the right; K is unchanged.
        "평형 위치가 오른쪽으로 이동하고, K는 변하지 않는다.",
        // EN: The position does not change; K increases.
        "평형 위치는 변하지 않고, K는 커진다.",
        // EN: The position does not change; K is unchanged.
        "평형 위치는 변하지 않고, K도 변하지 않는다.",
        // EN: The position shifts to the left; K decreases.
        "평형 위치가 왼쪽으로 이동하고, K는 작아진다.",
      ],
      hints: [
        // EN: Count the gas moles on each side.
        "양쪽의 기체 몰 수를 세어 보세요.",
        // EN: Does a change of volume alter K?
        "부피를 바꾸면 K가 달라지나요?",
      ],
      // EN: <p>2 mol of gas on the left, 2 mol on the right. Changing the pressure cannot be opposed by shifting either way, so the position does not change. Every concentration doubles, but their ratio, K, stays the same.</p>
      solution: "<p>왼쪽은 기체 2 mol, 오른쪽도 2 mol이에요. 압력 변화는 어느 쪽으로 이동해도 거스를 수 없으므로 평형 위치는 변하지 않아요. 모든 농도가 두 배가 되지만 그 비인 K는 그대로예요.</p>",
      misconception: {
        // EN (option A): There are 2 mol of gas on each side, so neither direction lowers the pressure. There is nothing for the system to oppose.
        "0": "양쪽에 기체가 각각 2 mol씩 있으므로 어느 방향도 압력을 낮추지 못해요. 계가 거스를 것이 없어요.",
        // EN (option B): Only a change of temperature changes K. Halving the volume does not.
        "1": "K를 바꾸는 것은 온도 변화뿐이에요. 부피를 절반으로 줄여도 K는 변하지 않아요.",
        // EN (option D): The negative ΔH matters only for a temperature change. Here the temperature is constant.
        "3": "ΔH가 음수라는 것은 온도 변화에만 관계가 있어요. 여기서는 온도가 일정해요.",
      },
    },

    // ── r2-3-q024 · mcq · exam · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q024": {
      // EN: <p><span class="chem">2SO2(g) + O2(g) <=> 2SO3(g)</span> &nbsp; Δ<i>H</i> = −196 <span class="unit">kJ mol-1</span></p><p>What is the effect of raising the temperature?</p>
      stem: "<p><span class=\"chem\">2SO2(g) + O2(g) <=> 2SO3(g)</span> &nbsp; Δ<i>H</i> = −196 <span class=\"unit\">kJ mol-1</span></p><p>온도를 높이면 어떤 효과가 있나요?</p>",
      options: [
        // EN: Position shifts to the right; K increases.
        "평형 위치가 오른쪽으로 이동하고, K가 커진다.",
        // EN: Position shifts to the left; K increases.
        "평형 위치가 왼쪽으로 이동하고, K가 커진다.",
        // EN: Position shifts to the left; K decreases.
        "평형 위치가 왼쪽으로 이동하고, K가 작아진다.",
        // EN: Position does not change; K decreases.
        "평형 위치는 변하지 않고, K가 작아진다.",
      ],
      hints: [
        // EN: Which direction is endothermic?
        "어느 방향이 흡열인가요?",
        // EN: If the position moves towards reactants, what happens to K?
        "평형 위치가 반응물 쪽으로 움직이면 K는 어떻게 되나요?",
      ],
      // EN: <p>The forward reaction is exothermic, so the backward reaction is endothermic. Raising the temperature favours the endothermic direction, absorbing some of the added heat. The position shifts left, there is less SO<sub>3</sub>, and K decreases.</p>
      solution: "<p>정반응은 발열이므로 역반응이 흡열이에요. 온도를 높이면 더해 준 열 일부를 흡수하는 흡열 방향이 유리해져요. 평형 위치가 왼쪽으로 이동하고 SO<sub>3</sub>가 줄어들며 K는 작아져요.</p>",
      misconception: {
        // EN (option A): Heating favours the endothermic direction. With ΔH negative, that is the backward reaction.
        "0": "가열하면 흡열 방향이 유리해져요. ΔH가 음수이므로 그것은 역반응이에요.",
        // EN (option B): Heating an exothermic reaction shifts the position to the left, so there is less product and K gets smaller, not larger.
        "1": "발열 반응을 가열하면 평형 위치가 왼쪽으로 이동해 생성물이 줄어들므로 K는 커지는 것이 아니라 작아져요.",
        // EN (option D): A temperature change always moves the position of equilibrium; that is why K changes.
        "3": "온도 변화는 언제나 평형 위치를 이동시켜요. 그래서 K가 변하는 거예요.",
      },
    },

    // ── r2-3-q025 · mcq · exam · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q025": {
      // EN: <p><span class="chem">N2O4(g) <=> 2NO2(g)</span> &nbsp; Δ<i>H</i> = +57 <span class="unit">kJ mol-1</span></p><p>N<sub>2</sub>O<sub>4</sub> is colourless and NO<sub>2</sub> is brown. A sealed syringe of the equilibrium mixture is put into ice-cold water. What is observed, and what happens to K?</p>
      stem: "<p><span class=\"chem\">N2O4(g) <=> 2NO2(g)</span> &nbsp; Δ<i>H</i> = +57 <span class=\"unit\">kJ mol-1</span></p><p>N<sub>2</sub>O<sub>4</sub>는 무색이고 NO<sub>2</sub>는 갈색이에요. 평형 혼합물이 든 밀폐된 주사기를 얼음물에 넣어요. 무엇이 관찰되고 K는 어떻게 되나요?</p>",
      options: [
        // EN: The mixture becomes paler; K decreases.
        "혼합물이 더 옅어지고, K는 작아진다.",
        // EN: The mixture becomes darker brown; K increases.
        "혼합물이 더 진한 갈색이 되고, K는 커진다.",
        // EN: The mixture becomes paler; K is unchanged.
        "혼합물이 더 옅어지고, K는 변하지 않는다.",
        // EN: The colour does not change; K decreases.
        "색은 변하지 않고, K는 작아진다.",
      ],
      hints: [
        // EN: Cooling favours the exothermic direction.
        "냉각하면 발열 방향이 유리해져요.",
        // EN: The forward reaction is endothermic, so which way is exothermic?
        "정반응이 흡열이라면 어느 쪽이 발열인가요?",
      ],
      // EN: <p>Cooling favours the exothermic direction, the backward reaction, which releases heat. The position shifts left: less brown NO<sub>2</sub>, so the gas becomes paler. Less product means K decreases.</p>
      solution: "<p>냉각하면 열을 내놓는 발열 방향, 곧 역반응이 유리해져요. 평형 위치가 왼쪽으로 이동해 갈색 NO<sub>2</sub>가 줄어들므로 기체가 더 옅어져요. 생성물이 줄어들므로 K는 작아져요.</p>",
      misconception: {
        // EN (option B): Cooling favours the exothermic direction, which here is the backward reaction. Less NO<sub>2</sub> means a paler colour.
        "1": "냉각하면 발열 방향이 유리해지고, 여기서는 그것이 역반응이에요. NO<sub>2</sub>가 줄면 색이 더 옅어져요.",
        // EN (option C): This is a temperature change, so K does change. With less NO<sub>2</sub> on top of the expression, K is smaller.
        "2": "이것은 온도 변화이므로 K가 변해요. 식의 위쪽에 있는 NO<sub>2</sub>가 줄어드므로 K는 작아져요.",
        // EN (option D): A temperature change shifts the position, so the amount of brown NO<sub>2</sub>, and the colour, must change.
        "3": "온도가 바뀌면 평형 위치가 이동하므로 갈색 NO<sub>2</sub>의 양, 곧 색이 달라져야 해요.",
      },
    },

    // ── r2-3-q026 · short · exam · SL · Reactivity 2.3.4 · 2 marks
    "r2-3-q026": {
      // EN: <p>Methanol is made from carbon monoxide and hydrogen:</p><div class="worked__math"><span class="chem">CO(g) + 2H2(g) <=> CH3OH(g)</span></div><p>Predict and explain the effect of increasing the pressure on the equilibrium yield of methanol. [2]</p>
      stem: "<p>methanol은 일산화 탄소와 수소로 만들어요.</p><div class=\"worked__math\"><span class=\"chem\">CO(g) + 2H2(g) <=> CH3OH(g)</span></div><p>압력을 높일 때 methanol의 평형 수득량에 미치는 영향을 예측하고 설명하시오 (predict, explain). [2]</p>",
      hints: [
        // EN: Count the moles of gas on each side.
        "양쪽의 기체 몰 수를 세어 보세요.",
        // EN: One mark for the direction, one for the reason. “To oppose the change” alone is not a reason.
        "방향에 1점, 이유에 1점이에요. “변화를 거스르기 위해서”만으로는 이유가 아니에요.",
      ],
      // EN: <p>M1: the position shifts right, so the yield of methanol increases.</p><p>M2: the right-hand side has fewer gas molecules (1 mol against 3 mol), so shifting right lowers the pressure, partly opposing the increase.</p><p data-i18n="both">Exam tip: give the gas-mole count. “The equilibrium shifts to oppose the change” does not earn the reason mark on its own.</p>
      solution: "<p>M1: 평형 위치가 오른쪽으로 이동하므로 methanol의 수득량이 늘어난다.</p><p>M2: 오른쪽은 기체 분자 수가 더 적으므로(1 mol 대 3 mol) 오른쪽으로 이동하면 압력이 낮아져서 압력 증가를 부분적으로 거스른다.</p><p data-i18n=\"both\">시험 팁: 기체의 몰 수를 쓰세요. “평형이 변화를 거스르는 쪽으로 이동한다”만으로는 이유 점수를 받지 못해요.</p>",
      // EN: <p>The yield of methanol increases (the position shifts to the right). There are 3 mol of gas on the left and only 1 mol on the right, so the forward reaction reduces the number of gas molecules and so opposes the increase in pressure.</p>
      answer: "<p>methanol의 수득량이 늘어난다(평형 위치가 오른쪽으로 이동한다). 왼쪽은 기체 3 mol, 오른쪽은 1 mol뿐이므로, 정반응은 기체 분자 수를 줄여서 압력 증가를 거스른다.</p>",
      markscheme: [
        // EN: Yield increases / position of equilibrium shifts to the right (towards methanol).
        "수득량이 늘어난다/평형 위치가 오른쪽(methanol 쪽)으로 이동한다.",
        // EN: Fewer moles (molecules) of gas on the right (1 compared with 3), so the shift reduces the pressure / opposes the change.
        "오른쪽에 기체 몰 수(분자 수)가 더 적으므로(1 대 3) 이동하면 압력이 낮아진다/변화를 거스른다.",
      ],
    },

    // ── r2-3-q027 · multi · exam · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q027": {
      // EN: <p><span class="chem">2SO2(g) + O2(g) <=> 2SO3(g)</span> &nbsp; Δ<i>H</i> = −196 <span class="unit">kJ mol-1</span></p><p>Which changes would increase the amount of SO<sub>3</sub> in the equilibrium mixture? Select <strong>all</strong> that apply.</p>
      stem: "<p><span class=\"chem\">2SO2(g) + O2(g) <=> 2SO3(g)</span> &nbsp; Δ<i>H</i> = −196 <span class=\"unit\">kJ mol-1</span></p><p>평형 혼합물에서 SO<sub>3</sub>의 양을 늘리는 변화는 어느 것인가요? 해당하는 것을 <strong>모두</strong> 고르세요.</p>",
      options: [
        // EN: Lowering the temperature
        "온도를 낮춘다",
        // EN: Increasing the pressure
        "압력을 높인다",
        // EN: Adding a catalyst
        "촉매를 넣는다",
        // EN: Adding more oxygen
        "산소를 더 넣는다",
        // EN: Raising the temperature
        "온도를 높인다",
      ],
      hints: [
        // EN: Check each change separately: temperature (ΔH), pressure (gas moles), concentration, catalyst.
        "변화를 하나씩 따로 확인하세요: 온도(ΔH), 압력(기체 몰 수), 농도, 촉매.",
      ],
      // EN: <p>Lower temperature favours the exothermic forward reaction. Higher pressure favours the side with fewer gas molecules (2 mol against 3 mol). Adding O<sub>2</sub> shifts the position right to use some of it up. A catalyst does not change the equilibrium amount, and heating shifts it left.</p>
      solution: "<p>온도를 낮추면 발열인 정반응이 유리해져요. 압력을 높이면 기체 분자 수가 적은 쪽(2 mol 대 3 mol)이 유리해져요. O<sub>2</sub>를 넣으면 일부를 소모하는 쪽인 오른쪽으로 평형 위치가 이동해요. 촉매는 평형에서의 양을 바꾸지 않고, 가열하면 왼쪽으로 이동해요.</p>",
      misconception: {
        // EN (option C): A catalyst helps the system reach equilibrium sooner, but the amount of SO<sub>3</sub> at equilibrium is the same.
        "2": "촉매는 계가 평형에 더 빨리 도달하게 도와주지만, 평형에서의 SO<sub>3</sub>의 양은 같아요.",
        // EN (option E): Raising the temperature favours the endothermic, backward reaction. It lowers the equilibrium amount of SO<sub>3</sub> (it does increase the rate).
        "4": "온도를 높이면 흡열인 역반응이 유리해져요. 평형에서의 SO<sub>3</sub>의 양은 줄어들어요(속도는 실제로 빨라지지만요).",
      },
    },

    // ── r2-3-q028 · mcq · foundation · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q028": {
      // EN: <p>In aqueous solution:</p><div class="worked__math"><span class="chem">[Co(H2O)6]^2+(aq) + 4Cl-(aq) <=> [CoCl4]^2-(aq) + 6H2O(l)</span></div><p>[Co(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup> is pink and [CoCl<sub>4</sub>]<sup>2−</sup> is blue. Concentrated hydrochloric acid, a source of Cl<sup>−</sup> ions, is added to a violet equilibrium mixture. What is seen?</p>
      stem: "<p>수용액에서는 다음 평형이 있어요.</p><div class=\"worked__math\"><span class=\"chem\">[Co(H2O)6]^2+(aq) + 4Cl-(aq) <=> [CoCl4]^2-(aq) + 6H2O(l)</span></div><p>[Co(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup>는 분홍색이고 [CoCl<sub>4</sub>]<sup>2−</sup>는 파란색이에요. 보라색 평형 혼합물에 Cl<sup>−</sup> 이온의 공급원인 진한 염산을 넣어요. 무엇이 관찰되나요?</p>",
      options: [
        // EN: The solution becomes more pink.
        "용액이 더 분홍색이 된다.",
        // EN: There is no change, because K is unchanged.
        "K가 변하지 않으므로 아무 변화가 없다.",
        // EN: The solution becomes colourless.
        "용액이 무색이 된다.",
        // EN: The solution becomes more blue.
        "용액이 더 파란색이 된다.",
      ],
      hints: [
        // EN: Cl<sup>−</sup> is a reactant. Which way will the system shift to remove some of it?
        "Cl<sup>−</sup>는 반응물이에요. 그중 일부를 없애려면 계는 어느 쪽으로 이동할까요?",
      ],
      // EN: <p>Adding Cl<sup>−</sup> increases the concentration of a reactant. The position shifts right to use some of it up, making more blue [CoCl<sub>4</sub>]<sup>2−</sup>, so the solution becomes more blue.</p>
      solution: "<p>Cl<sup>−</sup>를 넣으면 반응물의 농도가 커져요. 그중 일부를 소모하는 쪽인 오른쪽으로 평형 위치가 이동해 파란색 [CoCl<sub>4</sub>]<sup>2−</sup>가 더 생기므로 용액이 더 파래져요.</p>",
      misconception: {
        // EN (option A): Adding a reactant moves the position towards the products, to use up some of the added Cl<sup>−</sup>. The product is blue.
        "0": "반응물을 넣으면 넣은 Cl<sup>−</sup> 일부를 소모하기 위해 평형 위치가 생성물 쪽으로 이동해요. 생성물은 파란색이에요.",
        // EN (option B): K is unchanged, but the position still moves. The new mixture has a different composition that fits the same K.
        "1": "K는 변하지 않지만 평형 위치는 그래도 이동해요. 새 혼합물은 같은 K에 맞는, 조성이 다른 혼합물이에요.",
        // EN (option C): Both cobalt complexes are coloured, so the solution cannot become colourless.
        "2": "두 코발트 착이온이 모두 색이 있으므로 용액이 무색이 될 수는 없어요.",
      },
    },

    // ── r2-3-q029 · mcq · exam · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q029": {
      // EN: <p>A concentration–time graph is recorded for <span class="chem">N2(g) + 3H2(g) <=> 2NH3(g)</span> at equilibrium. At one moment the concentrations of <strong>all three</strong> gases suddenly double. After that, [NH<sub>3</sub>] slowly rises while [N<sub>2</sub>] and [H<sub>2</sub>] slowly fall, until they level off again. What change was made?</p>
      stem: "<p>평형에 있는 <span class=\"chem\">N2(g) + 3H2(g) <=> 2NH3(g)</span>의 농도-시간 그래프를 기록했어요. 어느 순간 <strong>세 기체 모두</strong>의 농도가 갑자기 두 배가 돼요. 그 뒤 [NH<sub>3</sub>]는 서서히 오르고 [N<sub>2</sub>]와 [H<sub>2</sub>]는 서서히 줄다가 다시 일정해져요. 어떤 변화를 준 것일까요?</p>",
      options: [
        // EN: More nitrogen was added.
        "질소를 더 넣었다.",
        // EN: The temperature was lowered.
        "온도를 낮췄다.",
        // EN: A catalyst was added.
        "촉매를 넣었다.",
        // EN: The volume of the container was halved.
        "용기의 부피를 절반으로 줄였다.",
      ],
      hints: [
        // EN: Which single change makes every gas concentration jump by the same factor at the same moment?
        "모든 기체의 농도가 같은 순간에 같은 배수로 점프하게 하는 변화는 무엇일까요?",
      ],
      // EN: <p>Halving the volume doubles every concentration instantly (the pressure doubles). The system then shifts right, towards fewer gas molecules: [NH<sub>3</sub>] rises while [N<sub>2</sub>] and [H<sub>2</sub>] fall, until the mixture fits K again.</p>
      solution: "<p>부피를 절반으로 줄이면 모든 농도가 즉시 두 배가 돼요(압력이 두 배가 돼요). 그러면 계는 기체 분자 수가 적은 오른쪽으로 이동해요. [NH<sub>3</sub>]는 오르고 [N<sub>2</sub>]와 [H<sub>2</sub>]는 줄어들어, 혼합물이 다시 K에 맞을 때까지 계속돼요.</p>",
      misconception: {
        // EN (option A): Adding nitrogen makes only [N<sub>2</sub>] jump. The other two concentrations would not change at that moment.
        "0": "질소를 넣으면 [N<sub>2</sub>]만 점프해요. 나머지 두 농도는 그 순간에는 변하지 않아요.",
        // EN (option B): A temperature change causes no sudden jump: the concentrations start changing gradually from the moment the temperature changes.
        "1": "온도가 바뀌어도 갑작스러운 점프는 없어요. 온도가 바뀌는 순간부터 농도가 서서히 변하기 시작해요.",
        // EN (option C): A catalyst changes no concentration at all once the system is at equilibrium.
        "2": "평형에 있는 계에 촉매를 넣으면 어떤 농도도 변하지 않아요.",
      },
    },

    // ── r2-3-q030 · short · challenge · SL · Reactivity 2.3.4 · 3 marks
    "r2-3-q030": {
      // EN: <p>In one ammonia plant the reaction <span class="chem">N2(g) + 3H2(g) <=> 2NH3(g)</span> (Δ<i>H</i> = −92 <span class="unit">kJ mol-1</span>) is run at about 700 K with an iron catalyst. A lower temperature would give a higher equilibrium yield.</p><p>Discuss why this temperature is chosen. [3]</p>
      stem: "<p>어느 암모니아 공장에서는 반응 <span class=\"chem\">N2(g) + 3H2(g) <=> 2NH3(g)</span>(Δ<i>H</i> = −92 <span class=\"unit\">kJ mol-1</span>)을 철 촉매를 써서 약 700 K에서 진행해요. 더 낮은 온도에서는 평형 수득량이 더 높아져요.</p><p>이 온도를 선택하는 이유를 논의하시오 (discuss). [3]</p>",
      hints: [
        // EN: Think about yield (equilibrium) and rate (kinetics) separately.
        "수득량(평형)과 속도(반응 속도론)를 따로 생각해 보세요.",
        // EN: What does the catalyst change, and what does it not change?
        "촉매는 무엇을 바꾸고, 무엇을 바꾸지 않나요?",
      ],
      // EN: <p>M1: the forward reaction is exothermic, so a lower temperature would shift the equilibrium right and increase the yield.</p><p>M2: but the rate would be too slow, because a smaller proportion of collisions would have energy ≥ <i>E</i><sub>a</sub>.</p><p>M3: 700 K is a compromise between an acceptable rate and an acceptable yield. The catalyst raises the rate but does not alter the equilibrium yield.</p>
      solution: "<p>M1: 정반응이 발열이므로 온도를 낮추면 평형이 오른쪽으로 이동해 수득량이 늘어난다.</p><p>M2: 하지만 에너지가 <i>E</i><sub>a</sub> 이상인 충돌의 비율이 줄어들므로 속도가 너무 느려진다.</p><p>M3: 700 K는 받아들일 만한 속도와 받아들일 만한 수득량 사이의 절충이다. 촉매는 속도를 높이지만 평형 수득량은 바꾸지 않는다.</p>",
      // EN: <p>Because the forward reaction is exothermic, a lower temperature would shift the position of equilibrium to the right and give a higher equilibrium yield (K is larger at lower temperature). But at a low temperature the rate is very slow, so equilibrium would take far too long to reach. About 700 K is a compromise: the yield is lower, but ammonia forms fast enough to be economic. The catalyst increases the rate further but does not change the yield.</p>
      answer: "<p>정반응이 발열이므로 온도를 낮추면 평형 위치가 오른쪽으로 이동해 평형 수득량이 높아진다(낮은 온도에서 K가 더 크다). 그러나 낮은 온도에서는 속도가 매우 느려 평형에 도달하는 데 너무 오랜 시간이 걸린다. 약 700 K는 절충한 온도다. 수득량은 더 낮지만 암모니아가 경제적일 만큼 충분히 빠르게 만들어진다. 촉매는 속도를 더 높이지만 수득량은 바꾸지 않는다.</p>",
      markscheme: [
        // EN: Lower temperature favours the exothermic forward reaction / gives a larger K and a higher equilibrium yield.
        "낮은 온도는 발열인 정반응을 유리하게 한다/K가 더 커지고 평형 수득량이 더 높아진다.",
        // EN: But at lower temperature the rate is too slow (fewer particles have E ≥ Ea), so equilibrium is reached too slowly.
        "그러나 낮은 온도에서는 속도가 너무 느려서(E ≥ Ea인 입자가 더 적다) 평형에 너무 느리게 도달한다.",
        // EN: The temperature is a compromise between rate and yield; the catalyst increases the rate but does not change the yield.
        "온도는 속도와 수득량 사이의 절충이다. 촉매는 속도를 높이지만 수득량은 바꾸지 않는다.",
      ],
    },

    // ── r2-3-q031 · multi · challenge · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q031": {
      // EN: <p>Extra nitrogen is added to an equilibrium mixture of <span class="chem">N2(g) + 3H2(g) <=> 2NH3(g)</span> at constant temperature and volume. A new equilibrium is reached. Compared with the original equilibrium, which statements are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>온도와 부피가 일정한 상태에서 <span class=\"chem\">N2(g) + 3H2(g) <=> 2NH3(g)</span>의 평형 혼합물에 질소를 더 넣어요. 새로운 평형에 도달해요. 처음 평형과 비교했을 때 옳은 설명은 어느 것인가요? 해당하는 것을 <strong>모두</strong> 고르세요.</p>",
      options: [
        // EN: K has the same value.
        "K의 값이 같다.",
        // EN: [NH<sub>3</sub>] is higher.
        "[NH<sub>3</sub>]가 더 높다.",
        // EN: [H<sub>2</sub>] is lower.
        "[H<sub>2</sub>]가 더 낮다.",
        // EN: [N<sub>2</sub>] is back to its original value.
        "[N<sub>2</sub>]가 처음 값으로 돌아왔다.",
        // EN: [N<sub>2</sub>] is lower than it was before the extra nitrogen was added.
        "[N<sub>2</sub>]가 질소를 더 넣기 전보다 낮다.",
      ],
      hints: [
        // EN: Le Châtelier: the shift <em>partially</em> counteracts the change.
        "르샤틀리에: 이동은 변화를 <em>부분적으로</em> 상쇄해요.",
        // EN: Some H<sub>2</sub> reacts with the extra N<sub>2</sub>. What happens to [H<sub>2</sub>] and [NH<sub>3</sub>]?
        "H<sub>2</sub> 일부가 넣은 N<sub>2</sub>와 반응해요. [H<sub>2</sub>]와 [NH<sub>3</sub>]는 어떻게 되나요?",
      ],
      // EN: <p>The temperature is constant, so K is unchanged. The position shifts right: N<sub>2</sub> and H<sub>2</sub> react to make more NH<sub>3</sub>, so [NH<sub>3</sub>] rises and [H<sub>2</sub>] falls. Only part of the added N<sub>2</sub> is used, so [N<sub>2</sub>] ends higher than at the start, though lower than just after the addition.</p>
      solution: "<p>온도가 일정하므로 K는 변하지 않아요. 평형 위치가 오른쪽으로 이동해요. N<sub>2</sub>와 H<sub>2</sub>가 반응해 NH<sub>3</sub>가 더 생기므로 [NH<sub>3</sub>]는 오르고 [H<sub>2</sub>]는 내려가요. 넣은 N<sub>2</sub> 중 일부만 소모되므로 [N<sub>2</sub>]는 처음보다는 높고, 넣은 직후보다는 낮아요.</p>",
      misconception: {
        // EN (option D): The shift only partly opposes the change. Some of the added N<sub>2</sub> is used up, but [N<sub>2</sub>] stays higher than it was originally.
        "3": "이동은 변화를 부분적으로만 거슬러요. 넣은 N<sub>2</sub> 일부는 소모되지만 [N<sub>2</sub>]는 원래보다 높게 유지돼요.",
        // EN (option E): The system cannot use up more nitrogen than was added: the shift partly, not fully, opposes the change.
        "4": "계는 넣은 양보다 더 많은 질소를 소모할 수 없어요. 이동은 변화를 완전히가 아니라 부분적으로 거슬러요.",
      },
    },

    // ── r2-3-q032 · mcq · challenge · SL · Reactivity 2.3.4 · 1 mark
    "r2-3-q032": {
      // EN: <p><span class="chem">CO2(g) + H2(g) <=> CO(g) + H2O(g)</span> &nbsp; Δ<i>H</i> = +41 <span class="unit">kJ mol-1</span></p><p>Which change increases the amount of CO in the equilibrium mixture?</p>
      stem: "<p><span class=\"chem\">CO2(g) + H2(g) <=> CO(g) + H2O(g)</span> &nbsp; Δ<i>H</i> = +41 <span class=\"unit\">kJ mol-1</span></p><p>평형 혼합물에서 CO의 양을 늘리는 변화는 어느 것인가요?</p>",
      options: [
        // EN: Increasing the pressure
        "압력을 높인다",
        // EN: Raising the temperature
        "온도를 높인다",
        // EN: Adding a catalyst
        "촉매를 넣는다",
        // EN: Removing some of the hydrogen
        "수소 일부를 제거한다",
      ],
      hints: [
        // EN: Check the gas moles first, then the sign of ΔH.
        "먼저 기체 몰 수를 확인하고, 그다음 ΔH의 부호를 확인하세요.",
      ],
      // EN: <p>The forward reaction is endothermic, so raising the temperature shifts the position right and makes more CO (K increases). Pressure has no effect here because the gas moles are equal (2 = 2).</p>
      solution: "<p>정반응이 흡열이므로 온도를 높이면 평형 위치가 오른쪽으로 이동해 CO가 더 생겨요(K 증가). 기체 몰 수가 같으므로(2 = 2) 여기서는 압력이 영향을 주지 않아요.</p>",
      misconception: {
        // EN (option A): There are 2 mol of gas on each side, so pressure does not move this equilibrium.
        "0": "양쪽에 기체가 각각 2 mol씩 있으므로 압력은 이 평형을 이동시키지 못해요.",
        // EN (option C): A catalyst does not change the equilibrium amounts.
        "2": "촉매는 평형에서의 양을 바꾸지 않아요.",
        // EN (option D): Removing a reactant shifts the position to the left, which <em>reduces</em> the amount of CO.
        "3": "반응물을 제거하면 평형 위치가 왼쪽으로 이동하므로 CO의 양이 <em>줄어들어요</em>.",
      },
    },

    // ── r2-3-q034 · mcq · foundation · AHL · Reactivity 2.3.5 · 1 mark
    "r2-3-q034": {
      // EN: <p>For a reaction mixture at constant temperature, the reaction quotient <i>Q</i> is smaller than <i>K</i>. What happens next?</p>
      stem: "<p>온도가 일정한 반응 혼합물에서 반응 지수 <i>Q</i>가 <i>K</i>보다 작아요. 다음에는 어떻게 되나요?</p>",
      options: [
        // EN: There is a net forward reaction until Q = K.
        "Q = K가 될 때까지 알짜 정반응이 일어난다.",
        // EN: There is a net backward reaction until Q = K.
        "Q = K가 될 때까지 알짜 역반응이 일어난다.",
        // EN: Nothing: the mixture is at equilibrium.
        "아무 일도 일어나지 않는다: 혼합물은 평형이다.",
        // EN: K decreases until it equals Q.
        "K가 Q와 같아질 때까지 줄어든다.",
      ],
      hints: [
        // EN: Q has products on top. To make Q bigger, what must happen?
        "Q는 생성물이 위에 있어요. Q가 커지려면 무엇이 일어나야 할까요?",
      ],
      // EN: <p>Q &lt; K means the products term is too small. A net forward reaction makes products and uses reactants, so Q rises until it equals K.</p>
      solution: "<p>Q &lt; K는 생성물 항이 너무 작다는 뜻이에요. 알짜 정반응은 생성물을 만들고 반응물을 소모하므로 Q가 K와 같아질 때까지 커져요.</p>",
      misconception: {
        // EN (option B): This is the comparison reversed. With Q &lt; K there are too few products, so more must form.
        "1": "비교를 거꾸로 했어요. Q &lt; K이면 생성물이 너무 적으므로 더 생겨야 해요.",
        // EN (option C): The mixture is at equilibrium only when Q = K.
        "2": "혼합물이 평형인 것은 Q = K일 때뿐이에요.",
        // EN (option D): K is fixed at a given temperature. It is Q that changes as the mixture reacts.
        "3": "K는 주어진 온도에서 고정돼 있어요. 혼합물이 반응하면서 변하는 것은 Q예요.",
      },
    },

    // ── r2-3-q035 · numeric · exam · AHL · Reactivity 2.3.5 · 1 mark
    "r2-3-q035": {
      // EN: <p>For <span class="chem">H2(g) + I2(g) <=> 2HI(g)</span>, <i>K</i> = 50.0 at a certain temperature. A mixture at this temperature contains [H<sub>2</sub>] = 0.200 <span class="unit">mol dm-3</span>, [I<sub>2</sub>] = 0.100 <span class="unit">mol dm-3</span> and [HI] = 0.500 <span class="unit">mol dm-3</span>.</p><p>Calculate the reaction quotient, <i>Q</i>.</p>
      stem: "<p>어떤 온도에서 <span class=\"chem\">H2(g) + I2(g) <=> 2HI(g)</span>의 <i>K</i> = 50.0이에요. 이 온도의 혼합물에 [H<sub>2</sub>] = 0.200 <span class=\"unit\">mol dm-3</span>, [I<sub>2</sub>] = 0.100 <span class=\"unit\">mol dm-3</span>, [HI] = 0.500 <span class=\"unit\">mol dm-3</span>이 들어 있어요.</p><p>반응 지수 <i>Q</i>를 계산하시오 (calculate).</p>",
      hints: [
        // EN: Q has the same form as K, but uses the concentrations you are given.
        "Q는 K와 같은 형태이지만 주어진 농도를 써요.",
        // EN: <i>Q</i> = [HI]<sup>2</sup> ÷ ([H<sub>2</sub>][I<sub>2</sub>]).
        "<i>Q</i> = [HI]<sup>2</sup> ÷ ([H<sub>2</sub>][I<sub>2</sub>]).",
      ],
      // EN: <div class="worked__math"><i>Q</i> = <span class="frac"><span>[HI]<sup>2</sup></span><span>[H<sub>2</sub>][I<sub>2</sub>]</span></span> = <span class="frac"><span>(0.500)<sup>2</sup></span><span>0.200 × 0.100</span></span> = <strong>12.5</strong></div><p>Q = 12.5 &lt; K = 50.0, so there will be a net forward reaction: more HI forms.</p>
      solution: "<div class=\"worked__math\"><i>Q</i> = <span class=\"frac\"><span>[HI]<sup>2</sup></span><span>[H<sub>2</sub>][I<sub>2</sub>]</span></span> = <span class=\"frac\"><span>(0.500)<sup>2</sup></span><span>0.200 × 0.100</span></span> = <strong>12.5</strong></div><p>Q = 12.5 &lt; K = 50.0이므로 알짜 정반응이 일어나요. HI가 더 생겨요.</p>",
    },

    // ── r2-3-q036 · mcq · exam · AHL · Reactivity 2.3.5 · 1 mark
    "r2-3-q036": {
      // EN: <p>For <span class="chem">2SO2(g) + O2(g) <=> 2SO3(g)</span>, <i>K</i> = 85 at a certain temperature. A mixture has [SO<sub>2</sub>] = 0.40 <span class="unit">mol dm-3</span>, [O<sub>2</sub>] = 0.10 <span class="unit">mol dm-3</span> and [SO<sub>3</sub>] = 1.20 <span class="unit">mol dm-3</span>. Which statement is correct?</p>
      stem: "<p>어떤 온도에서 <span class=\"chem\">2SO2(g) + O2(g) <=> 2SO3(g)</span>의 <i>K</i> = 85예요. 혼합물에 [SO<sub>2</sub>] = 0.40 <span class=\"unit\">mol dm-3</span>, [O<sub>2</sub>] = 0.10 <span class=\"unit\">mol dm-3</span>, [SO<sub>3</sub>] = 1.20 <span class=\"unit\">mol dm-3</span>이 들어 있어요. 옳은 설명은 어느 것인가요?</p>",
      options: [
        // EN: Q = 90; there is a net forward reaction.
        "Q = 90이다. 알짜 정반응이 일어난다.",
        // EN: Q = 30; there is a net forward reaction.
        "Q = 30이다. 알짜 정반응이 일어난다.",
        // EN: Q = 0.011; there is a net forward reaction.
        "Q = 0.011이다. 알짜 정반응이 일어난다.",
        // EN: Q = 90; there is a net backward reaction.
        "Q = 90이다. 알짜 역반응이 일어난다.",
      ],
      hints: [
        // EN: <i>Q</i> = [SO<sub>3</sub>]<sup>2</sup> ÷ ([SO<sub>2</sub>]<sup>2</sup>[O<sub>2</sub>]).
        "<i>Q</i> = [SO<sub>3</sub>]<sup>2</sup> ÷ ([SO<sub>2</sub>]<sup>2</sup>[O<sub>2</sub>]).",
        // EN: Compare Q with K. Which is bigger?
        "Q를 K와 비교하세요. 어느 쪽이 더 큰가요?",
      ],
      // EN: <div class="worked__math"><i>Q</i> = <span class="frac"><span>(1.20)<sup>2</sup></span><span>(0.40)<sup>2</sup> × 0.10</span></span> = <span class="frac"><span>1.44</span><span>0.016</span></span> = 90</div><p>Q = 90 &gt; K = 85, so the mixture has slightly too much product. There is a net backward reaction until Q falls to 85.</p>
      solution: "<div class=\"worked__math\"><i>Q</i> = <span class=\"frac\"><span>(1.20)<sup>2</sup></span><span>(0.40)<sup>2</sup> × 0.10</span></span> = <span class=\"frac\"><span>1.44</span><span>0.016</span></span> = 90</div><p>Q = 90 &gt; K = 85이므로 혼합물에 생성물이 조금 너무 많아요. Q가 85로 내려갈 때까지 알짜 역반응이 일어나요.</p>",
      misconception: {
        // EN (option A): Q is right, but the comparison is reversed. Q &gt; K means there is too much product, so the backward reaction is favoured.
        "0": "Q는 맞지만 비교를 거꾸로 했어요. Q &gt; K이면 생성물이 너무 많으므로 역반응이 유리해요.",
        // EN (option B): You did not square the concentrations. Both [SO<sub>3</sub>] and [SO<sub>2</sub>] have a power of 2.
        "1": "농도를 제곱하지 않았어요. [SO<sub>3</sub>]와 [SO<sub>2</sub>]는 둘 다 지수가 2예요.",
        // EN (option C): This is 1/Q: the expression has been written upside down.
        "2": "이것은 1/Q예요. 식을 뒤집어 썼어요.",
      },
    },

    // ── r2-3-q037 · numeric · challenge · AHL · Reactivity 2.3.5 · 2 marks
    "r2-3-q037": {
      // EN: <p>A 2.00 <span class="unit">dm3</span> sealed vessel contains 0.500 mol N<sub>2</sub>, 1.50 mol H<sub>2</sub> and 0.200 mol NH<sub>3</sub> at a temperature where <i>K</i> = 0.105 for <span class="chem">N2(g) + 3H2(g) <=> 2NH3(g)</span>.</p><p>Calculate <i>Q</i> for this mixture.</p>
      stem: "<p>2.00 <span class=\"unit\">dm3</span> 밀폐 용기에 N<sub>2</sub> 0.500 mol, H<sub>2</sub> 1.50 mol, NH<sub>3</sub> 0.200 mol이 들어 있어요. 이 온도에서 <span class=\"chem\">N2(g) + 3H2(g) <=> 2NH3(g)</span>의 <i>K</i> = 0.105예요.</p><p>이 혼합물의 <i>Q</i>를 계산하시오 (calculate).</p>",
      hints: [
        // EN: Q needs concentrations, not amounts. Divide each amount by 2.00 dm<sup>3</sup> first.
        "Q에는 양이 아니라 농도가 필요해요. 먼저 각 양을 2.00 dm<sup>3</sup>로 나누세요.",
        // EN: [N<sub>2</sub>] = 0.250, [H<sub>2</sub>] = 0.750, [NH<sub>3</sub>] = 0.100 mol dm<sup>−3</sup>.
        "[N<sub>2</sub>] = 0.250, [H<sub>2</sub>] = 0.750, [NH<sub>3</sub>] = 0.100 mol dm<sup>−3</sup>.",
      ],
      // EN: <div class="worked__math">[N<sub>2</sub>] = 0.500 ÷ 2.00 = 0.250; [H<sub>2</sub>] = 0.750; [NH<sub>3</sub>] = 0.100 <span class="unit">mol dm-3</span></div><div class="worked__math"><i>Q</i> = <span class="frac"><span>(0.100)<sup>2</sup></span><span>0.250 × (0.750)<sup>3</sup></span></span> = <span class="frac"><span>0.0100</span><span>0.10547</span></span> = <strong>0.0948</strong></div><p>Using the amounts in mol directly gives 0.0237, which is wrong: the volume does not cancel here because the two sides have different numbers of moles. Q (0.0948) &lt; K (0.105), so a little more ammonia will form.</p>
      solution: "<div class=\"worked__math\">[N<sub>2</sub>] = 0.500 ÷ 2.00 = 0.250; [H<sub>2</sub>] = 0.750; [NH<sub>3</sub>] = 0.100 <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\"><i>Q</i> = <span class=\"frac\"><span>(0.100)<sup>2</sup></span><span>0.250 × (0.750)<sup>3</sup></span></span> = <span class=\"frac\"><span>0.0100</span><span>0.10547</span></span> = <strong>0.0948</strong></div><p>mol 단위의 양을 그대로 쓰면 0.0237이 되어 틀려요. 양쪽의 몰 수가 달라서 여기서는 부피가 약분되지 않아요. Q (0.0948) &lt; K (0.105)이므로 암모니아가 조금 더 생겨요.</p>",
    },

    // ── r2-3-q038 · mcq · foundation · AHL · Reactivity 2.3.6 · 1 mark
    "r2-3-q038": {
      // EN: <p>In an ICE table for <span class="chem">H2(g) + I2(g) <=> 2HI(g)</span>, <i>x</i> mol of H<sub>2</sub> reacts on the way to equilibrium. What is the change in the amount of HI?</p>
      stem: "<p><span class=\"chem\">H2(g) + I2(g) <=> 2HI(g)</span>의 ICE 표에서 평형에 이르는 동안 H<sub>2</sub> <i>x</i> mol이 반응해요. HI의 양의 변화는 얼마인가요?</p>",
      options: [
        // EN: +2<i>x</i>
        "+2<i>x</i>",
        // EN: +<i>x</i>
        "+<i>x</i>",
        // EN: −2<i>x</i>
        "−2<i>x</i>",
        // EN: +<i>x</i><sup>2</sup>
        "+<i>x</i><sup>2</sup>",
      ],
      hints: [
        // EN: Use the coefficients in the equation as the mole ratio.
        "반응식의 계수를 몰비로 쓰세요.",
      ],
      // EN: <p>1 mol of H<sub>2</sub> makes 2 mol of HI. So if <i>x</i> mol of H<sub>2</sub> reacts, the amount of HI increases by 2<i>x</i> mol.</p>
      solution: "<p>H<sub>2</sub> 1 mol이 HI 2 mol을 만들어요. 그러므로 H<sub>2</sub> <i>x</i> mol이 반응하면 HI의 양은 2<i>x</i> mol 늘어나요.</p>",
      misconception: {
        // EN (option B): The mole ratio H<sub>2</sub> : HI is 1 : 2, so twice as much HI forms as H<sub>2</sub> reacts.
        "1": "H<sub>2</sub> : HI의 몰비는 1 : 2이므로 반응하는 H<sub>2</sub>의 두 배만큼 HI가 생겨요.",
        // EN (option C): HI is a product, so its amount increases.
        "2": "HI는 생성물이므로 그 양은 늘어나요.",
        // EN (option D): The change follows the coefficient, as a multiplier. Powers belong only in the K expression.
        "3": "변화는 계수를 곱하는 수로 따라가요. 지수는 K식에만 써요.",
      },
    },

    // ── r2-3-q039 · numeric · exam · AHL · Reactivity 2.3.6 · 3 marks
    "r2-3-q039": {
      // EN: <p>1.00 mol of H<sub>2</sub> and 1.00 mol of I<sub>2</sub> are sealed in a 2.00 <span class="unit">dm3</span> flask and heated. At equilibrium the flask contains 1.56 mol of HI.</p><div class="worked__math"><span class="chem">H2(g) + I2(g) <=> 2HI(g)</span></div><p>Calculate <i>K</i> at this temperature.</p>
      stem: "<p>H<sub>2</sub> 1.00 mol과 I<sub>2</sub> 1.00 mol을 2.00 <span class=\"unit\">dm3</span> 플라스크에 넣고 밀폐해 가열해요. 평형에서 플라스크에는 HI 1.56 mol이 들어 있어요.</p><div class=\"worked__math\"><span class=\"chem\">H2(g) + I2(g) <=> 2HI(g)</span></div><p>이 온도에서의 <i>K</i>를 계산하시오 (calculate).</p>",
      hints: [
        // EN: 1.56 mol of HI formed, so how much H<sub>2</sub> and I<sub>2</sub> reacted? Use the 1 : 2 ratio.
        "HI 1.56 mol이 생겼으므로 H<sub>2</sub>와 I<sub>2</sub>는 각각 얼마나 반응했을까요? 1 : 2의 비를 쓰세요.",
        // EN: 0.78 mol of each reacted, leaving 0.22 mol of each. Convert all amounts to concentrations.
        "각각 0.78 mol이 반응해서 각각 0.22 mol이 남아요. 모든 양을 농도로 바꾸세요.",
      ],
      // EN: <div class="table-scroll"><table class="data"><thead><tr><th scope="col"></th><th scope="col" class="num">H<sub>2</sub></th><th scope="col" class="num">I<sub>2</sub></th><th scope="col" class="num">HI</th></tr></thead><tbody><tr><th scope="row">Initial / mol</th><td class="num">1.00</td><td class="num">1.00</td><td class="num">0</td></tr><tr><th scope="row">Change / mol</th><td class="num">−0.78</td><td class="num">−0.78</td><td class="num">+1.56</td></tr><tr><th scope="row">Equilibrium / mol</th><td class="num">0.22</td><td class="num">0.22</td><td class="num">1.56</td></tr><tr><th scope="row">Equilibrium / mol dm<sup>−3</sup></th><td class="num">0.110</td><td class="num">0.110</td><td class="num">0.780</td></tr></tbody></table></div><div class="worked__math"><i>K</i> = <span class="frac"><span>(0.780)<sup>2</sup></span><span>0.110 × 0.110</span></span> = <strong>50.3</strong></div><p>Here the gas moles are equal on both sides, so the volume cancels and the amounts would give the same answer. Always convert anyway: it is a marking point when the moles differ.</p>
      solution: "<div class=\"table-scroll\"><table class=\"data\"><thead><tr><th scope=\"col\"></th><th scope=\"col\" class=\"num\">H<sub>2</sub></th><th scope=\"col\" class=\"num\">I<sub>2</sub></th><th scope=\"col\" class=\"num\">HI</th></tr></thead><tbody><tr><th scope=\"row\">처음 / mol</th><td class=\"num\">1.00</td><td class=\"num\">1.00</td><td class=\"num\">0</td></tr><tr><th scope=\"row\">변화 / mol</th><td class=\"num\">−0.78</td><td class=\"num\">−0.78</td><td class=\"num\">+1.56</td></tr><tr><th scope=\"row\">평형 / mol</th><td class=\"num\">0.22</td><td class=\"num\">0.22</td><td class=\"num\">1.56</td></tr><tr><th scope=\"row\">평형 / mol dm<sup>−3</sup></th><td class=\"num\">0.110</td><td class=\"num\">0.110</td><td class=\"num\">0.780</td></tr></tbody></table></div><div class=\"worked__math\"><i>K</i> = <span class=\"frac\"><span>(0.780)<sup>2</sup></span><span>0.110 × 0.110</span></span> = <strong>50.3</strong></div><p>여기서는 양쪽의 기체 몰 수가 같아서 부피가 약분되므로 양으로 계산해도 같은 답이 나와요. 그래도 항상 농도로 바꾸세요. 몰 수가 다른 경우에는 채점 요소예요.</p>",
    },

    // ── r2-3-q040 · numeric · exam · AHL · Reactivity 2.3.6 · 3 marks
    "r2-3-q040": {
      // EN: <p>0.400 mol of N<sub>2</sub>O<sub>4</sub> is placed in an empty 2.00 <span class="unit">dm3</span> vessel at a fixed temperature. At equilibrium the vessel contains 0.120 mol of NO<sub>2</sub>.</p><div class="worked__math"><span class="chem">N2O4(g) <=> 2NO2(g)</span></div><p>Calculate <i>K</i>.</p>
      stem: "<p>고정된 온도에서 빈 2.00 <span class=\"unit\">dm3</span> 용기에 N<sub>2</sub>O<sub>4</sub> 0.400 mol을 넣어요. 평형에서 용기에는 NO<sub>2</sub> 0.120 mol이 들어 있어요.</p><div class=\"worked__math\"><span class=\"chem\">N2O4(g) <=> 2NO2(g)</span></div><p><i>K</i>를 계산하시오 (calculate).</p>",
      hints: [
        // EN: 0.120 mol NO<sub>2</sub> formed. By the 1 : 2 ratio, 0.060 mol N<sub>2</sub>O<sub>4</sub> reacted.
        "NO<sub>2</sub> 0.120 mol이 생겼어요. 1 : 2의 비에 따라 N<sub>2</sub>O<sub>4</sub> 0.060 mol이 반응했어요.",
        // EN: Equilibrium amounts: 0.340 mol N<sub>2</sub>O<sub>4</sub> and 0.120 mol NO<sub>2</sub>. Divide by 2.00 dm<sup>3</sup> before you substitute.
        "평형 양: N<sub>2</sub>O<sub>4</sub> 0.340 mol, NO<sub>2</sub> 0.120 mol. 대입하기 전에 2.00 dm<sup>3</sup>로 나누세요.",
      ],
      // EN: <div class="worked__math">N<sub>2</sub>O<sub>4</sub> reacted = 0.120 ÷ 2 = 0.060 mol; left = 0.400 − 0.060 = 0.340 mol</div><div class="worked__math">[N<sub>2</sub>O<sub>4</sub>] = 0.340 ÷ 2.00 = 0.170 <span class="unit">mol dm-3</span>; [NO<sub>2</sub>] = 0.120 ÷ 2.00 = 0.0600 <span class="unit">mol dm-3</span></div><div class="worked__math"><i>K</i> = <span class="frac"><span>(0.0600)<sup>2</sup></span><span>0.170</span></span> = <strong>0.0212</strong></div><p>If you used amounts instead of concentrations you would get 0.0424, twice too big: there are 2 mol of gas on the right and 1 on the left, so the volume does not cancel.</p>
      solution: "<div class=\"worked__math\">반응한 N<sub>2</sub>O<sub>4</sub> = 0.120 ÷ 2 = 0.060 mol; 남은 양 = 0.400 − 0.060 = 0.340 mol</div><div class=\"worked__math\">[N<sub>2</sub>O<sub>4</sub>] = 0.340 ÷ 2.00 = 0.170 <span class=\"unit\">mol dm-3</span>; [NO<sub>2</sub>] = 0.120 ÷ 2.00 = 0.0600 <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\"><i>K</i> = <span class=\"frac\"><span>(0.0600)<sup>2</sup></span><span>0.170</span></span> = <strong>0.0212</strong></div><p>농도 대신 양을 쓰면 0.0424가 되어 두 배 틀려요. 오른쪽은 기체 2 mol, 왼쪽은 1 mol이라서 부피가 약분되지 않아요.</p>",
    },

    // ── r2-3-q041 · numeric · challenge · AHL · Reactivity 2.3.6 · 3 marks
    "r2-3-q041": {
      // EN: <p>0.400 mol of SO<sub>2</sub> and 0.300 mol of O<sub>2</sub> are put in a 4.00 <span class="unit">dm3</span> vessel with a catalyst. At equilibrium 0.320 mol of SO<sub>3</sub> is present.</p><div class="worked__math"><span class="chem">2SO2(g) + O2(g) <=> 2SO3(g)</span></div><p>Calculate <i>K</i> at this temperature.</p>
      stem: "<p>SO<sub>2</sub> 0.400 mol과 O<sub>2</sub> 0.300 mol을 촉매와 함께 4.00 <span class=\"unit\">dm3</span> 용기에 넣어요. 평형에서 SO<sub>3</sub> 0.320 mol이 있어요.</p><div class=\"worked__math\"><span class=\"chem\">2SO2(g) + O2(g) <=> 2SO3(g)</span></div><p>이 온도에서의 <i>K</i>를 계산하시오 (calculate).</p>",
      hints: [
        // EN: SO<sub>2</sub> : O<sub>2</sub> : SO<sub>3</sub> = 2 : 1 : 2. So 0.320 mol SO<sub>2</sub> and 0.160 mol O<sub>2</sub> reacted.
        "SO<sub>2</sub> : O<sub>2</sub> : SO<sub>3</sub> = 2 : 1 : 2예요. 그러므로 SO<sub>2</sub> 0.320 mol과 O<sub>2</sub> 0.160 mol이 반응했어요.",
        // EN: Equilibrium: 0.080 mol SO<sub>2</sub>, 0.140 mol O<sub>2</sub>, 0.320 mol SO<sub>3</sub>. Now divide by 4.00 dm<sup>3</sup>.
        "평형: SO<sub>2</sub> 0.080 mol, O<sub>2</sub> 0.140 mol, SO<sub>3</sub> 0.320 mol. 이제 4.00 dm<sup>3</sup>로 나누세요.",
      ],
      // EN: <div class="worked__math">Equilibrium amounts: SO<sub>2</sub> 0.400 − 0.320 = 0.080 mol; O<sub>2</sub> 0.300 − 0.160 = 0.140 mol; SO<sub>3</sub> 0.320 mol</div><div class="worked__math">Concentrations: [SO<sub>2</sub>] = 0.0200, [O<sub>2</sub>] = 0.0350, [SO<sub>3</sub>] = 0.0800 <span class="unit">mol dm-3</span></div><div class="worked__math"><i>K</i> = <span class="frac"><span>(0.0800)<sup>2</sup></span><span>(0.0200)<sup>2</sup> × 0.0350</span></span> = <span class="frac"><span>0.00640</span><span>1.40 × 10<sup>−5</sup></span></span> = <strong>457</strong></div><p>The catalyst does not affect the answer: it changes only how quickly equilibrium is reached.</p>
      solution: "<div class=\"worked__math\">평형 양: SO<sub>2</sub> 0.400 − 0.320 = 0.080 mol; O<sub>2</sub> 0.300 − 0.160 = 0.140 mol; SO<sub>3</sub> 0.320 mol</div><div class=\"worked__math\">농도: [SO<sub>2</sub>] = 0.0200, [O<sub>2</sub>] = 0.0350, [SO<sub>3</sub>] = 0.0800 <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\"><i>K</i> = <span class=\"frac\"><span>(0.0800)<sup>2</sup></span><span>(0.0200)<sup>2</sup> × 0.0350</span></span> = <span class=\"frac\"><span>0.00640</span><span>1.40 × 10<sup>−5</sup></span></span> = <strong>457</strong></div><p>촉매는 답에 영향을 주지 않아요. 평형에 얼마나 빨리 도달하는지만 바꿔요.</p>",
    },

    // ── r2-3-q042 · numeric · exam · AHL · Reactivity 2.3.6 · 2 marks
    "r2-3-q042": {
      // EN: <p>At a high temperature, <i>K</i> = 4.0 × 10<sup>−6</sup> for <span class="chem">N2(g) + O2(g) <=> 2NO(g)</span>. A mixture starts with [N<sub>2</sub>] = 0.80 <span class="unit">mol dm-3</span> and [O<sub>2</sub>] = 0.20 <span class="unit">mol dm-3</span> and no NO.</p><p>Calculate [NO] at equilibrium, stating the approximation you make. Give your answer in <span class="unit">mol dm-3</span>.</p>
      stem: "<p>높은 온도에서 <span class=\"chem\">N2(g) + O2(g) <=> 2NO(g)</span>의 <i>K</i> = 4.0 × 10<sup>−6</sup>이에요. 혼합물은 [N<sub>2</sub>] = 0.80 <span class=\"unit\">mol dm-3</span>, [O<sub>2</sub>] = 0.20 <span class=\"unit\">mol dm-3</span>, NO는 없는 상태에서 시작해요.</p><p>사용하는 근사를 밝히면서 평형에서의 [NO]를 계산하시오 (calculate). 답은 <span class=\"unit\">mol dm-3</span> 단위로 쓰세요.</p>",
      hints: [
        // EN: K is very small, so very little N<sub>2</sub> and O<sub>2</sub> react. Take their equilibrium concentrations as 0.80 and 0.20.
        "K가 매우 작으므로 N<sub>2</sub>와 O<sub>2</sub>는 아주 조금만 반응해요. 평형 농도를 0.80과 0.20으로 보세요.",
        // EN: [NO]<sup>2</sup> = <i>K</i> × 0.80 × 0.20.
        "[NO]<sup>2</sup> = <i>K</i> × 0.80 × 0.20.",
      ],
      // EN: <p>Approximation: K is very small, so [N<sub>2</sub>] and [O<sub>2</sub>] at equilibrium ≈ their initial values.</p><div class="worked__math">4.0 × 10<sup>−6</sup> = <span class="frac"><span>[NO]<sup>2</sup></span><span>0.80 × 0.20</span></span></div><div class="worked__math">[NO]<sup>2</sup> = 6.4 × 10<sup>−7</sup>; [NO] = <strong>8.0 × 10<sup>−4</sup> <span class="unit">mol dm-3</span></strong></div><p>Check: only 4.0 × 10<sup>−4</sup> <span class="unit">mol dm-3</span> of each reactant is used, 0.2 % of the O<sub>2</sub>. The approximation is justified.</p>
      solution: "<p>근사: K가 매우 작으므로 평형에서의 [N<sub>2</sub>]와 [O<sub>2</sub>] ≈ 처음 값.</p><div class=\"worked__math\">4.0 × 10<sup>−6</sup> = <span class=\"frac\"><span>[NO]<sup>2</sup></span><span>0.80 × 0.20</span></span></div><div class=\"worked__math\">[NO]<sup>2</sup> = 6.4 × 10<sup>−7</sup>; [NO] = <strong>8.0 × 10<sup>−4</sup> <span class=\"unit\">mol dm-3</span></strong></div><p>확인: 각 반응물은 4.0 × 10<sup>−4</sup> <span class=\"unit\">mol dm-3</span>만 소모되며, 이는 O<sub>2</sub>의 0.2 %예요. 근사는 타당해요.</p>",
    },

    // ── r2-3-q043 · numeric · challenge · AHL · Reactivity 2.3.6 · 3 marks
    "r2-3-q043": {
      // EN: <p>Carbonyl chloride decomposes: <span class="chem">COCl2(g) <=> CO(g) + Cl2(g)</span>. At 373 K, <i>K</i> = 2.2 × 10<sup>−10</sup>. A sample of COCl<sub>2</sub> with an initial concentration of 0.500 <span class="unit">mol dm-3</span> is allowed to reach equilibrium at 373 K.</p><p>Calculate the equilibrium concentration of CO, in <span class="unit">mol dm-3</span>.</p>
      stem: "<p>염화 카보닐이 분해돼요: <span class=\"chem\">COCl2(g) <=> CO(g) + Cl2(g)</span>. 373 K에서 <i>K</i> = 2.2 × 10<sup>−10</sup>이에요. 처음 농도가 0.500 <span class=\"unit\">mol dm-3</span>인 COCl<sub>2</sub> 시료가 373 K에서 평형에 도달해요.</p><p>CO의 평형 농도를 <span class=\"unit\">mol dm-3</span> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: Let [CO] = [Cl<sub>2</sub>] = <i>x</i>. Then [COCl<sub>2</sub>] = 0.500 − <i>x</i>.
        "[CO] = [Cl<sub>2</sub>] = <i>x</i>라고 하세요. 그러면 [COCl<sub>2</sub>] = 0.500 − <i>x</i>예요.",
        // EN: K is tiny, so take 0.500 − <i>x</i> ≈ 0.500. Then <i>x</i><sup>2</sup> = <i>K</i> × 0.500.
        "K가 아주 작으므로 0.500 − <i>x</i> ≈ 0.500으로 보세요. 그러면 <i>x</i><sup>2</sup> = <i>K</i> × 0.500이에요.",
      ],
      // EN: <div class="worked__math"><i>K</i> = <span class="frac"><span><i>x</i> × <i>x</i></span><span>0.500 − <i>x</i></span></span> ≈ <span class="frac"><span><i>x</i><sup>2</sup></span><span>0.500</span></span></div><div class="worked__math"><i>x</i><sup>2</sup> = 2.2 × 10<sup>−10</sup> × 0.500 = 1.1 × 10<sup>−10</sup></div><div class="worked__math"><i>x</i> = [CO] = <strong>1.0 × 10<sup>−5</sup> <span class="unit">mol dm-3</span></strong> (1.05 × 10<sup>−5</sup>)</div><p>The change is about 0.002 % of 0.500, so treating [COCl<sub>2</sub>] as constant is fully justified. You never need the quadratic formula in this topic.</p>
      solution: "<div class=\"worked__math\"><i>K</i> = <span class=\"frac\"><span><i>x</i> × <i>x</i></span><span>0.500 − <i>x</i></span></span> ≈ <span class=\"frac\"><span><i>x</i><sup>2</sup></span><span>0.500</span></span></div><div class=\"worked__math\"><i>x</i><sup>2</sup> = 2.2 × 10<sup>−10</sup> × 0.500 = 1.1 × 10<sup>−10</sup></div><div class=\"worked__math\"><i>x</i> = [CO] = <strong>1.0 × 10<sup>−5</sup> <span class=\"unit\">mol dm-3</span></strong> (1.05 × 10<sup>−5</sup>)</div><p>변화량은 0.500의 약 0.002 %이므로 [COCl<sub>2</sub>]를 일정하다고 보는 것은 충분히 타당해요. 이 단원에서는 근의 공식이 필요한 경우가 없어요.</p>",
    },

    // ── r2-3-q044 · short · exam · AHL · Reactivity 2.3.6 · 2 marks
    "r2-3-q044": {
      // EN: <p>When K is very small, equilibrium concentrations are often found with an approximation. State the approximation and explain why it is justified. [2]</p>
      stem: "<p>K가 매우 작을 때는 흔히 근사를 써서 평형 농도를 구해요. 그 근사를 쓰고(state), 그것이 타당한 이유를 설명하시오 (explain). [2]</p>",
      hints: [
        // EN: What do you replace (c − x) with?
        "(c − x)를 무엇으로 바꾸나요?",
        // EN: Link it to what a very small K says about the extent of reaction.
        "K가 매우 작다는 것이 반응이 진행되는 정도에 대해 무엇을 알려 주는지와 연결해 보세요.",
      ],
      // EN: <p>M1: assume [reactant]<sub>eqm</sub> ≈ [reactant]<sub>initial</sub>, that is, c − <i>x</i> ≈ c.</p><p>M2: with K very small, very little reacts, so <i>x</i> is tiny compared with c. This also avoids a quadratic equation, which you are not expected to solve.</p>
      solution: "<p>M1: [반응물]<sub>eqm</sub> ≈ [반응물]<sub>initial</sub>이라고 가정한다. 즉 c − <i>x</i> ≈ c이다.</p><p>M2: K가 매우 작으면 반응하는 양이 아주 적으므로 <i>x</i>는 c에 비해 매우 작다. 이렇게 하면 풀 필요가 없는 이차방정식도 피할 수 있다.</p>",
      // EN: <p>The equilibrium concentration of each reactant is taken to be equal to its initial concentration. This is justified because, when K is very small, the position of equilibrium lies far to the left: so little reactant is used up that the change, <i>x</i>, is negligible compared with the initial concentration.</p>
      answer: "<p>각 반응물의 평형 농도를 처음 농도와 같다고 본다. K가 매우 작으면 평형 위치가 왼쪽으로 크게 치우쳐 있어서, 소모되는 반응물이 아주 적으므로 변화량 <i>x</i>가 처음 농도에 비해 무시할 만하기 때문에 타당하다.</p>",
      markscheme: [
        // EN: [reactant] at equilibrium ≈ [reactant] initially / the change <i>x</i> is ignored in (initial − <i>x</i>).
        "평형에서의 [반응물] ≈ 처음의 [반응물]/(처음 − <i>x</i>)에서 변화량 <i>x</i>를 무시한다.",
        // EN: Because K is very small the reaction hardly proceeds, so <i>x</i> is negligible compared with the initial value (for example less than 5 %).
        "K가 매우 작아 반응이 거의 진행되지 않으므로, <i>x</i>는 처음 값에 비해 무시할 만하다(예를 들어 5 % 미만).",
      ],
    },

    // ── r2-3-q045 · order · exam · AHL · Reactivity 2.3.6 · 1 mark
    "r2-3-q045": {
      // EN: <p>You are given the initial amounts of all species, the volume of the vessel and the equilibrium amount of one product. Put the steps for calculating K in order.</p>
      stem: "<p>모든 화학종의 처음 양, 용기의 부피, 생성물 하나의 평형 양이 주어져 있어요. K를 계산하는 단계를 순서대로 놓으시오.</p>",
      options: [
        // EN: Write the balanced equation and the K expression.
        "균형 잡힌 반응식과 K식을 쓴다.",
        // EN: Enter the initial amount of every species.
        "모든 화학종의 처음 양을 적는다.",
        // EN: Use the known equilibrium amount and the mole ratio to find the change for every species.
        "아는 평형 양과 몰비로 모든 화학종의 변화를 구한다.",
        // EN: Find each equilibrium amount: initial amount + change.
        "각 평형 양을 구한다: 처음 양 + 변화.",
        // EN: Divide each equilibrium amount by the volume to get concentrations.
        "각 평형 양을 부피로 나눠 농도를 구한다.",
        // EN: Substitute the equilibrium concentrations into the K expression.
        "평형 농도를 K식에 대입한다.",
      ],
      hints: [
        // EN: You cannot fill in the “Change” row until you know the initial row and one equilibrium value.
        "처음 행과 평형 값 하나를 알기 전에는 “변화” 행을 채울 수 없어요.",
        // EN: Concentrations come last, just before you substitute.
        "농도는 마지막에, 대입하기 바로 전에 구해요.",
      ],
      // EN: <p>Equation and expression → Initial row → Change row (from the known value and the ratio) → Equilibrium row → divide by volume → substitute into K.</p>
      solution: "<p>반응식과 식 → 처음 행 → 변화 행(아는 값과 비로) → 평형 행 → 부피로 나누기 → K에 대입.</p>",
    },

    // ── r2-3-q046 · mcq · foundation · AHL · Reactivity 2.3.7 · 1 mark
    "r2-3-q046": {
      // EN: <p>For a reaction at 298 K, Δ<i>G</i>° is negative. What can be deduced about <i>K</i> at 298 K?</p>
      stem: "<p>298 K에서 어떤 반응의 Δ<i>G</i>°가 음수예요. 298 K에서의 <i>K</i>에 대해 무엇을 추론할 수 있나요?</p>",
      options: [
        // EN: K &gt; 1
        "K &gt; 1",
        // EN: K &lt; 0
        "K &lt; 0",
        // EN: K = 0
        "K = 0",
        // EN: 0 &lt; K &lt; 1
        "0 &lt; K &lt; 1",
      ],
      hints: [
        // EN: Rearrange: ln K = −ΔG° ÷ RT. If ΔG° is negative, what is the sign of ln K?
        "정리하면 ln K = −ΔG° ÷ RT예요. ΔG°가 음수이면 ln K의 부호는 무엇인가요?",
      ],
      // EN: <div class="worked__math">ln <i>K</i> = <span class="frac"><span>−Δ<i>G</i>°</span><span><i>RT</i></span></span></div><p>With ΔG° negative, ln K is positive, so K &gt; 1: products are favoured at equilibrium.</p>
      solution: "<div class=\"worked__math\">ln <i>K</i> = <span class=\"frac\"><span>−Δ<i>G</i>°</span><span><i>RT</i></span></span></div><p>ΔG°가 음수이면 ln K는 양수이므로 K &gt; 1이에요. 평형에서 생성물이 유리해요.</p>",
      misconception: {
        // EN (option B): K is a ratio of concentrations, so it can never be negative. The sign of ΔG° decides whether K is bigger or smaller than 1.
        "1": "K는 농도의 비이므로 음수가 될 수 없어요. K가 1보다 큰지 작은지는 ΔG°의 부호로 정해져요.",
        // EN (option C): K = 0 would mean no product at all. In ΔG° = −RT ln K, K = 1 corresponds to ΔG° = 0.
        "2": "K = 0이면 생성물이 전혀 없다는 뜻이에요. ΔG° = −RT ln K에서 K = 1은 ΔG° = 0에 해당해요.",
        // EN (option D): This is the case for a positive ΔG°: then ln K is negative.
        "3": "이것은 ΔG°가 양수인 경우예요. 그때는 ln K가 음수예요.",
      },
    },

    // ── r2-3-q047 · numeric · exam · AHL · Reactivity 2.3.7 · 2 marks
    "r2-3-q047": {
      // EN: <p>For a reaction, Δ<i>G</i>° = −20.0 <span class="unit">kJ mol-1</span> at 298 K. Calculate the equilibrium constant, <i>K</i>, at 298 K. (Use the data booklet.)</p>
      stem: "<p>어떤 반응의 298 K에서 Δ<i>G</i>° = −20.0 <span class=\"unit\">kJ mol-1</span>이에요. 298 K에서의 평형 상수 <i>K</i>를 계산하시오 (calculate). (데이터 부클릿을 이용하세요.)</p>",
      hints: [
        // EN: ΔG° = −RT ln K, with R = 8.31 J K<sup>−1</sup> mol<sup>−1</sup>. So ΔG° must be in J mol<sup>−1</sup>.
        "ΔG° = −RT ln K이고 R = 8.31 J K<sup>−1</sup> mol<sup>−1</sup>이에요. 그러므로 ΔG°는 J mol<sup>−1</sup> 단위여야 해요.",
        // EN: ln K = 20 000 ÷ (8.31 × 298) = 8.08. Then K = e<sup>8.08</sup>.
        "ln K = 20 000 ÷ (8.31 × 298) = 8.08. 그다음 K = e<sup>8.08</sup>.",
      ],
      // EN: <div class="worked__math">ln <i>K</i> = <span class="frac"><span>−Δ<i>G</i>°</span><span><i>RT</i></span></span> = <span class="frac"><span>−(−20 000)</span><span>8.31 × 298</span></span> = 8.076</div><div class="worked__math"><i>K</i> = e<sup>8.076</sup> = <strong>3.22 × 10<sup>3</sup></strong></div><p data-i18n="both">Exam tip: convert kJ to J before you substitute. Using −20.0 with R = 8.31 gives K ≈ 1.01, which is wrong.</p>
      solution: "<div class=\"worked__math\">ln <i>K</i> = <span class=\"frac\"><span>−Δ<i>G</i>°</span><span><i>RT</i></span></span> = <span class=\"frac\"><span>−(−20 000)</span><span>8.31 × 298</span></span> = 8.076</div><div class=\"worked__math\"><i>K</i> = e<sup>8.076</sup> = <strong>3.22 × 10<sup>3</sup></strong></div><p data-i18n=\"both\">시험 팁: 대입하기 전에 kJ를 J로 바꾸세요. −20.0을 R = 8.31과 함께 쓰면 K ≈ 1.01이 되어 틀려요.</p>",
    },

    // ── r2-3-q048 · numeric · exam · AHL · Reactivity 2.3.7 · 2 marks
    "r2-3-q048": {
      // EN: <p>An equilibrium has <i>K</i> = 1.8 × 10<sup>−5</sup> at 298 K. Calculate Δ<i>G</i>° for the reaction at 298 K, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>어떤 평형의 298 K에서 <i>K</i> = 1.8 × 10<sup>−5</sup>이에요. 298 K에서 이 반응의 Δ<i>G</i>°를 <span class=\"unit\">kJ mol-1</span> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: ΔG° = −RT ln K. ln(1.8 × 10<sup>−5</sup>) is negative.
        "ΔG° = −RT ln K예요. ln(1.8 × 10<sup>−5</sup>)은 음수예요.",
        // EN: −8.31 × 298 × ln(1.8 × 10<sup>−5</sup>) gives an answer in J mol<sup>−1</sup>. Divide by 1000.
        "−8.31 × 298 × ln(1.8 × 10<sup>−5</sup>)의 단위는 J mol<sup>−1</sup>이에요. 1000으로 나누세요.",
      ],
      // EN: <div class="worked__math">ln(1.8 × 10<sup>−5</sup>) = −10.925</div><div class="worked__math">Δ<i>G</i>° = −8.31 × 298 × (−10.925) = +27 055 J mol<sup>−1</sup></div><div class="worked__math">Δ<i>G</i>° = <strong>+27.1 <span class="unit">kJ mol-1</span></strong></div><p>K &lt; 1, so ΔG° must be positive: a useful check on the sign.</p>
      solution: "<div class=\"worked__math\">ln(1.8 × 10<sup>−5</sup>) = −10.925</div><div class=\"worked__math\">Δ<i>G</i>° = −8.31 × 298 × (−10.925) = +27 055 J mol<sup>−1</sup></div><div class=\"worked__math\">Δ<i>G</i>° = <strong>+27.1 <span class=\"unit\">kJ mol-1</span></strong></div><p>K &lt; 1이므로 ΔG°는 양수여야 해요. 부호를 확인하는 유용한 방법이에요.</p>",
    },

    // ── r2-3-q049 · numeric · challenge · AHL · Reactivity 2.3.7 · 3 marks
    "r2-3-q049": {
      // EN: <p>For a gas-phase reaction, Δ<i>H</i>° = −45.0 <span class="unit">kJ mol-1</span> and Δ<i>S</i>° = −120 <span class="unit">J K-1 mol-1</span>. Assume these do not change with temperature. Calculate <i>K</i> at 400 K.</p>
      stem: "<p>어떤 기체 반응의 Δ<i>H</i>° = −45.0 <span class=\"unit\">kJ mol-1</span>, Δ<i>S</i>° = −120 <span class=\"unit\">J K-1 mol-1</span>이에요. 이 값들이 온도에 따라 변하지 않는다고 가정해요. 400 K에서의 <i>K</i>를 계산하시오 (calculate).</p>",
      hints: [
        // EN: First find ΔG° at 400 K with ΔG° = ΔH° − TΔS° (Reactivity 1.4). Watch the units of ΔS°.
        "먼저 ΔG° = ΔH° − TΔS°(Reactivity 1.4)로 400 K에서의 ΔG°를 구하세요. ΔS°의 단위에 주의하세요.",
        // EN: ΔG° = −45 000 − 400 × (−120) = +3000 J mol<sup>−1</sup>. Then ln K = −3000 ÷ (8.31 × 400).
        "ΔG° = −45 000 − 400 × (−120) = +3000 J mol<sup>−1</sup>. 그다음 ln K = −3000 ÷ (8.31 × 400).",
      ],
      // EN: <div class="worked__math">Δ<i>G</i>° = Δ<i>H</i>° − <i>T</i>Δ<i>S</i>° = −45 000 − 400 × (−120) = +3000 J mol<sup>−1</sup></div><div class="worked__math">ln <i>K</i> = <span class="frac"><span>−3000</span><span>8.31 × 400</span></span> = −0.9025</div><div class="worked__math"><i>K</i> = e<sup>−0.9025</sup> = <strong>0.41</strong></div><p>Although the reaction is exothermic, the entropy decrease makes ΔG° positive at 400 K, so K &lt; 1.</p>
      solution: "<div class=\"worked__math\">Δ<i>G</i>° = Δ<i>H</i>° − <i>T</i>Δ<i>S</i>° = −45 000 − 400 × (−120) = +3000 J mol<sup>−1</sup></div><div class=\"worked__math\">ln <i>K</i> = <span class=\"frac\"><span>−3000</span><span>8.31 × 400</span></span> = −0.9025</div><div class=\"worked__math\"><i>K</i> = e<sup>−0.9025</sup> = <strong>0.41</strong></div><p>이 반응은 발열이지만 엔트로피가 감소하므로 400 K에서 ΔG°가 양수이고, 그래서 K &lt; 1이에요.</p>",
    },

    // ── r2-3-q050 · mcq · exam · AHL · Reactivity 2.3.7 · 1 mark
    "r2-3-q050": {
      // EN: <p>For a reaction at 298 K, Δ<i>G</i>° = +10.0 <span class="unit">kJ mol-1</span>. What is the value of <i>K</i>?</p>
      stem: "<p>298 K에서 어떤 반응의 Δ<i>G</i>° = +10.0 <span class=\"unit\">kJ mol-1</span>이에요. <i>K</i>의 값은 얼마인가요?</p>",
      options: [
        // EN: 0.996
        "0.996",
        // EN: 9.16 × 10<sup>−5</sup>
        "9.16 × 10<sup>−5</sup>",
        // EN: 56.7
        "56.7",
        // EN: 0.0176
        "0.0176",
      ],
      hints: [
        // EN: ln K = −ΔG° ÷ RT, with ΔG° in J mol<sup>−1</sup>.
        "ln K = −ΔG° ÷ RT이고, ΔG°는 J mol<sup>−1</sup> 단위로 써요.",
        // EN: ln K = −10 000 ÷ (8.31 × 298) = −4.04.
        "ln K = −10 000 ÷ (8.31 × 298) = −4.04.",
      ],
      // EN: <div class="worked__math">ln <i>K</i> = <span class="frac"><span>−10 000</span><span>8.31 × 298</span></span> = −4.038</div><div class="worked__math"><i>K</i> = e<sup>−4.038</sup> = <strong>0.0176</strong></div>
      solution: "<div class=\"worked__math\">ln <i>K</i> = <span class=\"frac\"><span>−10 000</span><span>8.31 × 298</span></span> = −4.038</div><div class=\"worked__math\"><i>K</i> = e<sup>−4.038</sup> = <strong>0.0176</strong></div>",
      misconception: {
        // EN (option A): You used ΔG° in kJ with R in J. Convert +10.0 kJ mol<sup>−1</sup> to +10 000 J mol<sup>−1</sup> first.
        "0": "ΔG°는 kJ 단위로, R은 J 단위로 썼어요. 먼저 +10.0 kJ mol<sup>−1</sup>을 +10 000 J mol<sup>−1</sup>으로 바꾸세요.",
        // EN (option B): You used 10<sup><i>x</i></sup> instead of e<sup><i>x</i></sup>. The equation uses the natural logarithm, ln.
        "1": "e<sup><i>x</i></sup> 대신 10<sup><i>x</i></sup>을 썼어요. 이 식은 자연로그 ln을 써요.",
        // EN (option C): This is the value for ΔG° = −10.0 kJ mol<sup>−1</sup>. A positive ΔG° must give K &lt; 1.
        "2": "이것은 ΔG° = −10.0 kJ mol<sup>−1</sup>일 때의 값이에요. ΔG°가 양수이면 K &lt; 1이어야 해요.",
      },
    },

    // ── r2-3-q051 · short · challenge · AHL · Reactivity 2.3.7 · 2 marks
    "r2-3-q051": {
      // EN: <p>For the reaction of hydrogen with oxygen to form water vapour at 298 K, Δ<i>G</i>° is very negative and <i>K</i> is enormous. Yet a mixture of the two gases can be kept at room temperature for years without any noticeable change.</p><p>Explain this observation. [2]</p>
      stem: "<p>298 K에서 수소와 산소가 반응해 수증기가 되는 반응의 Δ<i>G</i>°는 절댓값이 큰 음수이고 <i>K</i>는 엄청나게 커요. 그런데도 두 기체의 혼합물을 실온에서 몇 년 동안 두어도 눈에 띄는 변화가 없어요.</p><p>이 관찰을 설명하시오 (explain). [2]</p>",
      hints: [
        // EN: Is K about “how far” or “how fast”?
        "K는 “얼마나 멀리”에 관한 것일까요, “얼마나 빠르게”에 관한 것일까요?",
        // EN: Link to Reactivity 2.2: what controls the rate?
        "Reactivity 2.2와 연결해 보세요. 속도를 정하는 것은 무엇인가요?",
      ],
      // EN: <p>M1: a very negative ΔG° (very large K) tells you the products are strongly favoured at equilibrium, not how fast equilibrium is reached.</p><p>M2: the activation energy is large, so hardly any collisions at 298 K have enough energy. The rate is effectively zero until a spark or a catalyst is used.</p>
      solution: "<p>M1: ΔG°가 절댓값이 큰 음수(K가 매우 큼)라는 것은 평형에서 생성물이 크게 유리하다는 뜻이지, 평형에 얼마나 빨리 도달하는지를 알려 주는 것이 아니다.</p><p>M2: 활성화 에너지가 커서 298 K에서는 충돌이 거의 모두 충분한 에너지를 갖지 못한다. 불꽃이나 촉매를 쓰기 전까지는 속도가 사실상 0이다.</p>",
      // EN: <p>ΔG° and K describe the position of equilibrium: they show that the products are hugely favoured. They say nothing about the rate. The activation energy is high, so at room temperature almost no collisions have enough energy to react, and the reaction is extremely slow. A spark or a catalyst provides the energy or an alternative pathway.</p>
      answer: "<p>ΔG°와 K는 평형 위치를 나타낸다. 생성물이 엄청나게 유리하다는 것을 보여 준다. 속도에 대해서는 아무것도 알려 주지 않는다. 활성화 에너지가 높아서 실온에서는 반응할 만큼 에너지를 가진 충돌이 거의 없고, 그래서 반응이 매우 느리다. 불꽃이나 촉매는 에너지 또는 다른 경로를 제공한다.</p>",
      markscheme: [
        // EN: ΔG° / K tell you the position (extent) of equilibrium, not the rate / how fast it is reached.
        "ΔG°/K는 평형 위치(진행 정도)를 알려 주며, 속도/평형에 얼마나 빨리 도달하는지는 알려 주지 않는다.",
        // EN: The activation energy is high, so very few collisions at room temperature have E ≥ Ea: the rate is negligible.
        "활성화 에너지가 높아서 실온에서 E ≥ Ea인 충돌이 거의 없다. 그래서 속도가 무시할 만하다.",
      ],
    },

  }
});
