/* lab-hess-law — ko question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ko', 'lab-hess-law', {
  questions: {

    // ── lab-hess-law-q001 · mcq · foundation · SL · Reactivity 1.2.2 · 1 mark
    "lab-hess-law-q001": {
      // EN: <p>The enthalpy change for <span class="chem">Mg(s) + ½O2(g) -> MgO(s)</span> is found from two experiments in which Mg and MgO each react with hydrochloric acid. Which statement explains why this works?</p>
      stem: "<p><span class=\"chem\">Mg(s) + ½O2(g) -> MgO(s)</span>의 엔탈피 변화는 Mg와 MgO가 각각 염산과 반응하는 두 실험으로 구해요. 이 방법이 가능한 이유를 설명하는 것은 어느 것인가요?</p>",
      options: [
        // EN: The temperature change of the acid is the same in both experiments.
        "두 실험에서 산의 온도 변화가 같다.",
        // EN: The enthalpy change depends only on the initial and final states, so two routes between the same states have the same total.
        "엔탈피 변화는 처음 상태와 나중 상태에만 달려 있으므로, 같은 상태 사이의 두 경로는 합계가 같다.",
        // EN: Magnesium and magnesium oxide react at the same rate with the acid.
        "마그네슘과 산화 마그네슘은 산과 같은 속도로 반응한다.",
        // EN: The same mass of each solid is used in both experiments.
        "두 실험에서 같은 질량의 고체를 쓴다.",
      ],
      hints: [
        // EN: Both routes (direct, or through the acid reactions) start from the same substances and end at the same substances.
        "두 경로(직접 가는 경로, 또는 산과의 반응을 거치는 경로)는 같은 물질에서 출발해 같은 물질에서 끝나요.",
      ],
      // EN: <p>Hess’s law: the enthalpy change for a reaction is independent of the pathway between the initial and final states. Mg + ½O<sub>2</sub> + 2HCl can reach MgCl<sub>2</sub>(aq) + H<sub>2</sub>O(l) directly (through MgO) or through Mg + 2HCl, so the two routes must have the same total enthalpy change.</p>
      solution: "<p>헤스 법칙: 반응의 엔탈피 변화는 처음 상태와 나중 상태 사이의 경로와 관계없이 같아요. Mg + ½O<sub>2</sub> + 2HCl은 MgCl<sub>2</sub>(aq) + H<sub>2</sub>O(l)에 (MgO를 거쳐) 직접 도달할 수도 있고, Mg + 2HCl을 거쳐 도달할 수도 있으므로, 두 경로의 전체 엔탈피 변화는 같아야 해요.</p>",
      misconception: {
        // EN (option A): The temperature changes are different (the two reactions release different amounts of energy). It is the final solution that is the same, not the temperature change.
        "0": "온도 변화는 서로 달라요(두 반응이 내놓는 에너지가 다르기 때문이에요). 같은 것은 최종 용액이지 온도 변화가 아니에요.",
        // EN (option C): Rate has no effect on an enthalpy change. Hess’s law is about the energy difference between the start and the end.
        "2": "반응 속도는 엔탈피 변화에 영향을 주지 않아요. 헤스 법칙은 처음과 끝 사이의 에너지 차에 관한 법칙이에요.",
        // EN (option D): The masses are chosen to give a measurable temperature rise. They are not what links the two experiments; the common product, magnesium chloride solution, is.
        "3": "질량은 측정할 수 있는 온도 상승이 나오도록 고른 거예요. 두 실험을 연결하는 것은 질량이 아니라 공통 생성물인 염화 마그네슘 수용액이에요.",
      },
    },

    // ── lab-hess-law-q002 · mcq · foundation · SL · Reactivity 1.2.2 · 1 mark
    "lab-hess-law-q002": {
      // EN: <p>Magnesium ribbon is added to 1.00 mol dm<sup>−3</sup> hydrochloric acid in a polystyrene cup. Which is the most appropriate safety precaution?</p>
      stem: "<p>폴리스타이렌 컵에 든 1.00 mol dm<sup>−3</sup> 염산에 마그네슘 리본을 넣어요. 가장 적절한 안전 수칙은 어느 것인가요?</p>",
      options: [
        // EN: Warm the acid first, because the reaction is too slow when cold.
        "차가우면 반응이 너무 느리므로 먼저 산을 데운다.",
        // EN: Seal the cup tightly with a bung so that no gas escapes.
        "기체가 빠져나가지 못하도록 컵을 마개로 단단히 막는다.",
        // EN: Wear eye protection and keep naked flames away, because hydrogen gas is made.
        "수소 기체가 생기므로 보안경을 쓰고 불꽃을 멀리한다.",
        // EN: Work in a fume cupboard because the reaction gives off chlorine.
        "반응에서 염소가 나오므로 후드에서 실험한다.",
      ],
      hints: [
        // EN: Write the equation for Mg with HCl. What gas is made, and what is its hazard?
        "Mg와 HCl의 반응식을 써 보세요. 어떤 기체가 생기고, 그 기체의 위험은 무엇인가요?",
      ],
      // EN: <p><span class="chem">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span>. Hydrogen is flammable, so keep flames away and allow it to escape. The acid can irritate the eyes, so wear eye protection.</p>
      solution: "<p><span class=\"chem\">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span>. 수소는 가연성이므로 불꽃을 멀리하고 밖으로 빠져나가게 둬야 해요. 산은 눈을 자극할 수 있으므로 보안경을 써요.</p>",
      misconception: {
        // EN (option A): Warming is unnecessary and would spoil the experiment: the reaction is already exothermic, and the starting temperature must be steady.
        "0": "데울 필요가 없고, 오히려 실험을 망쳐요. 반응이 이미 발열 반응이고 처음 온도는 안정적이어야 해요.",
        // EN (option B): A sealed container would build up pressure from the hydrogen gas. The lid must have a hole so that gas can escape.
        "1": "밀폐하면 수소 기체 때문에 압력이 높아져요. 기체가 빠져나갈 수 있도록 뚜껑에 구멍이 있어야 해요.",
        // EN (option D): The gas is hydrogen, not chlorine. Dilute hydrochloric acid does not give off chlorine in this reaction.
        "3": "생기는 기체는 염소가 아니라 수소예요. 이 반응에서 묽은 염산은 염소를 내놓지 않아요.",
      },
    },

    // ── lab-hess-law-q003 · numeric · foundation · SL · Reactivity 1.1.4 · 1 mark
    "lab-hess-law-q003": {
      // EN: <p>50.0 cm<sup>3</sup> of acid solution rises in temperature by 12.4 °C when a solid reacts with it. Assume the density of the solution is 1.00 g cm<sup>−3</sup> and its specific heat capacity is 4.18 J g<sup>−1</sup> K<sup>−1</sup>. Calculate the energy transferred to the solution, in J.</p>
      stem: "<p>산 용액 50.0 cm<sup>3</sup>에 고체가 반응하자 온도가 12.4 °C 올랐어요. 용액의 밀도는 1.00 g cm<sup>−3</sup>, 비열은 4.18 J g<sup>−1</sup> K<sup>−1</sup>라고 가정해요. 용액에 전달된 에너지를 J 단위로 계산하시오.</p>",
      hints: [
        // EN: <i>q</i> = <i>mc</i>Δ<i>T</i>. The mass is 50.0 g.
        "<i>q</i> = <i>mc</i>Δ<i>T</i>. 질량은 50.0 g이에요.",
      ],
      // EN: <div class="worked__math"><i>q</i> = 50.0 × 4.18 × 12.4 = 2591.6 J</div><p>To 3 significant figures: <strong>2590 J</strong> (2.59 kJ).</p>
      solution: "<div class=\"worked__math\"><i>q</i> = 50.0 × 4.18 × 12.4 = 2591.6 J</div><p>유효 숫자 3자리로: <strong>2590 J</strong> (2.59 kJ).</p>",
    },

    // ── lab-hess-law-q004 · numeric · exam · SL · Reactivity 1.2.2 · 3 marks
    "lab-hess-law-q004": {
      // EN: <p>0.150 g of magnesium (<i>A</i><sub>r</sub> = 24.31) is added to 50.0 cm<sup>3</sup> of 1.00 mol dm<sup>−3</sup> hydrochloric acid. The extrapolated temperature rise is 13.6 °C. Calculate Δ<i>H</i> for <span class="chem">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span> in kJ mol<sup>−1</sup>. Use <i>c</i> = 4.18 J g<sup>−1</sup> K<sup>−1</sup> and 1.00 g cm<sup>−3</sup>.</p>
      stem: "<p>마그네슘 0.150 g(<i>A</i><sub>r</sub> = 24.31)을 1.00 mol dm<sup>−3</sup> 염산 50.0 cm<sup>3</sup>에 넣어요. 외삽한 온도 상승은 13.6 °C예요. <span class=\"chem\">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span>의 Δ<i>H</i>를 kJ mol<sup>−1</sup> 단위로 계산하시오. <i>c</i> = 4.18 J g<sup>−1</sup> K<sup>−1</sup>, 1.00 g cm<sup>−3</sup>를 써요.</p>",
      hints: [
        // EN: Is the acid in excess? Compare 0.0500 mol HCl with twice <i>n</i>(Mg).
        "산이 과량인가요? 0.0500 mol HCl과 <i>n</i>(Mg)의 두 배를 비교해 보세요.",
        // EN: Calculate <i>q</i> in joules, then divide by <i>n</i>(Mg) and convert to kJ. The reaction is exothermic.
        "<i>q</i>를 J 단위로 계산한 다음 <i>n</i>(Mg)로 나누고 kJ로 바꿔요. 이 반응은 발열 반응이에요.",
      ],
      // EN: <div class="worked__math"><i>n</i>(Mg) = 0.150 ÷ 24.31 = 0.006170 mol; HCl needed = 0.01234 mol &lt; 0.0500 mol (excess)</div><div class="worked__math"><i>q</i> = 50.0 × 4.18 × 13.6 = 2842 J = 2.842 kJ</div><div class="worked__math">Δ<i>H</i> = −2.842 ÷ 0.006170 = −460.7 kJ mol<sup>−1</sup></div><p>To 3 s.f.: <strong>−461 kJ mol<sup>−1</sup></strong>. The sign is negative because the temperature rose.</p>
      solution: "<div class=\"worked__math\"><i>n</i>(Mg) = 0.150 ÷ 24.31 = 0.006170 mol; 필요한 HCl = 0.01234 mol &lt; 0.0500 mol (과량)</div><div class=\"worked__math\"><i>q</i> = 50.0 × 4.18 × 13.6 = 2842 J = 2.842 kJ</div><div class=\"worked__math\">Δ<i>H</i> = −2.842 ÷ 0.006170 = −460.7 kJ mol<sup>−1</sup></div><p>유효 숫자 3자리로: <strong>−461 kJ mol<sup>−1</sup></strong>. 온도가 올랐으므로 부호는 음수예요.</p>",
    },

    // ── lab-hess-law-q005 · mcq · exam · SL · Reactivity 1.2.2 · 1 mark
    "lab-hess-law-q005": {
      // EN: <p>A student adds 0.30 g of magnesium (<i>A</i><sub>r</sub> = 24.31) to 25.0 cm<sup>3</sup> of 0.50 mol dm<sup>−3</sup> hydrochloric acid. Which statement is correct?</p>
      stem: "<p>한 학생이 마그네슘 0.30 g(<i>A</i><sub>r</sub> = 24.31)을 0.50 mol dm<sup>−3</sup> 염산 25.0 cm<sup>3</sup>에 넣어요. 옳은 설명은 어느 것인가요?</p>",
      options: [
        // EN: Magnesium is limiting, because 0.30 g is a smaller mass than 25.0 g of acid.
        "0.30 g이 산 25.0 g보다 질량이 작으므로 마그네슘이 한계 반응물이다.",
        // EN: Both reactants are used up exactly.
        "두 반응물이 정확히 모두 쓰인다.",
        // EN: Hydrochloric acid is in excess, because its volume is larger than that of the solid.
        "염산의 부피가 고체의 부피보다 크므로 염산이 과량이다.",
        // EN: Hydrochloric acid is limiting, so Δ<i>H</i> must be calculated from <i>n</i>(HCl) ÷ 2, not from the mass of magnesium weighed.
        "염산이 한계 반응물이므로, Δ<i>H</i>는 달아 놓은 마그네슘의 질량이 아니라 <i>n</i>(HCl) ÷ 2로 계산해야 한다.",
      ],
      hints: [
        // EN: Calculate <i>n</i>(Mg) and <i>n</i>(HCl), and use the 1 : 2 ratio from the equation.
        "<i>n</i>(Mg)와 <i>n</i>(HCl)를 계산하고, 반응식의 1 : 2 비를 써요.",
      ],
      // EN: <div class="worked__math"><i>n</i>(Mg) = 0.30 ÷ 24.31 = 0.01234 mol; HCl needed = 2 × 0.01234 = 0.02468 mol</div><div class="worked__math"><i>n</i>(HCl) = 0.50 × 0.0250 = 0.0125 mol &lt; 0.02468 mol</div><p>HCl is limiting. Only 0.0125 ÷ 2 = 0.00625 mol of Mg reacts, and some magnesium is left over. Δ<i>H</i> is found by dividing <i>q</i> by 0.00625 mol.</p>
      solution: "<div class=\"worked__math\"><i>n</i>(Mg) = 0.30 ÷ 24.31 = 0.01234 mol; 필요한 HCl = 2 × 0.01234 = 0.02468 mol</div><div class=\"worked__math\"><i>n</i>(HCl) = 0.50 × 0.0250 = 0.0125 mol &lt; 0.02468 mol</div><p>HCl이 한계 반응물이에요. Mg는 0.0125 ÷ 2 = 0.00625 mol만 반응하고 마그네슘 일부가 남아요. Δ<i>H</i>는 <i>q</i>를 0.00625 mol로 나눠 구해요.</p>",
      misconception: {
        // EN (option A): Limiting reagent is decided by moles and the equation ratio, not by comparing masses or volumes.
        "0": "한계 반응물은 질량이나 부피를 비교해서가 아니라, 몰수와 반응식의 비로 정해요.",
        // EN (option B): n(Mg) = 0.01234 mol needs 0.02468 mol HCl, but there is only 0.0125 mol HCl. They are not in the 1 : 2 ratio.
        "1": "n(Mg) = 0.01234 mol에는 HCl 0.02468 mol이 필요하지만, HCl은 0.0125 mol밖에 없어요. 1 : 2 비가 아니에요.",
        // EN (option C): Volume says nothing about amount on its own. n(HCl) = 0.50 × 0.0250 = 0.0125 mol, which is less than the 0.02468 mol needed.
        "2": "부피만으로는 양을 알 수 없어요. n(HCl) = 0.50 × 0.0250 = 0.0125 mol로, 필요한 0.02468 mol보다 적어요.",
      },
    },

    // ── lab-hess-law-q006 · mcq · exam · SL · Reactivity 1.1.4 · 1 mark
    "lab-hess-law-q006": {
      // EN: <p>In a calorimetry experiment the temperature is recorded every 30 s. The solid is added at 150 s. The student draws a line of best fit through the cooling readings and extends it back to 150 s. Why?</p>
      stem: "<p>열량 측정 실험에서 온도를 30 s마다 기록해요. 고체는 150 s에 넣어요. 학생은 냉각 구간의 눈금에 가장 잘 맞는 직선을 긋고 150 s까지 연장해요. 그 이유는 무엇인가요?</p>",
      options: [
        // EN: To estimate the temperature rise there would have been if the reaction were instant and no heat were lost to the surroundings.
        "반응이 순간적으로 일어나고 주위로 열 손실이 없었다면 나타났을 온도 상승을 추정하기 위해서.",
        // EN: To remove the random error in each thermometer reading.
        "온도계 눈금 하나하나의 우연 오차를 없애기 위해서.",
        // EN: To correct for a thermometer that always reads too high.
        "항상 높게 읽는 온도계를 보정하기 위해서.",
        // EN: To find the time at which the reaction stops.
        "반응이 멈추는 시각을 찾기 위해서.",
      ],
      hints: [
        // EN: What happens to the solution’s temperature after the reaction has finished?
        "반응이 끝난 뒤 용액의 온도는 어떻게 되나요?",
      ],
      // EN: <p>While the solid reacts, the solution is also losing heat to the room. The highest reading is therefore lower than the temperature that the reaction alone would have caused. Extending the cooling line back to the time of mixing estimates that temperature, so ΔT is larger and nearer the true value.</p>
      solution: "<p>고체가 반응하는 동안에도 용액은 실내로 열을 잃어요. 그래서 가장 높은 눈금은 반응만으로 생겼을 온도보다 낮아요. 냉각 직선을 섞은 시각까지 연장하면 그 온도를 추정할 수 있어서, ΔT가 더 커지고 참값에 가까워져요.</p>",
      misconception: {
        // EN (option B): Random errors are reduced by repeating and averaging, or by a line of best fit through many points. Extending the line back is a different correction.
        "1": "우연 오차는 반복해서 평균하거나 많은 점에 가장 잘 맞는 직선을 그어서 줄여요. 직선을 거꾸로 연장하는 것은 다른 종류의 보정이에요.",
        // EN (option C): A constant offset in the thermometer cancels when you subtract the starting temperature from another reading. The extrapolation corrects heat loss.
        "2": "온도계가 일정하게 어긋나 있으면, 다른 눈금에서 처음 온도를 뺄 때 상쇄돼요. 외삽은 열 손실을 보정하는 거예요.",
        // EN (option D): The end of the reaction is seen from the peak and from observations (no more bubbles). The extended line is read at the time of mixing, 150 s.
        "3": "반응이 끝났는지는 최고점과 관찰(더 이상 거품이 없음)로 알 수 있어요. 연장한 직선은 섞은 시각인 150 s에서 읽어요.",
      },
    },

    // ── lab-hess-law-q007 · short · exam · SL · Reactivity 1.1.4 · 2 marks
    "lab-hess-law-q007": {
      // EN: <p>A student does the Mg + HCl experiment in an open polystyrene cup with no lid and uses the highest temperature reached to find ΔT. State the effect of this on the calculated Δ<i>H</i>, and suggest one improvement to the method that would reduce the error.</p>
      stem: "<p>한 학생이 뚜껑 없는 열린 폴리스타이렌 컵에서 Mg + HCl 실험을 하고, 가장 높은 온도를 ΔT를 구하는 데 써요. 이것이 계산한 Δ<i>H</i>에 미치는 영향을 쓰고(state), 오차를 줄일 수 있는 방법 개선을 한 가지 제안하시오(suggest).</p>",
      hints: [
        // EN: Does heat loss make the highest temperature too high or too low? What does that do to <i>q</i>?
        "열 손실 때문에 가장 높은 온도가 너무 높아질까요, 너무 낮아질까요? 그러면 <i>q</i>는 어떻게 될까요?",
      ],
      // EN: <p>Heat is lost to the surroundings, so the highest temperature (and ΔT) is too low and the calculated Δ<i>H</i> is less negative (smaller in size) than the true value. Improvement: use a lid (more insulation), or plot temperature against time and extrapolate the cooling line back to the time of mixing.</p>
      answer: "<p>열이 주위로 손실되므로 가장 높은 온도(그리고 ΔT)가 너무 낮고, 계산한 Δ<i>H</i>는 참값보다 덜 음수예요(크기가 더 작아요). 개선: 뚜껑을 쓴다(단열을 더 좋게 한다). 또는 온도를 시간에 대해 그래프로 그리고 냉각 직선을 섞은 시각까지 외삽한다.</p>",
      markscheme: [
        // EN: ΔT is too small / the calculated enthalpy change is less exothermic (less negative, smaller in magnitude) than the true value because heat is lost. Do not accept “the results are inaccurate”.
        "열이 손실되므로 ΔT가 너무 작음 / 계산한 엔탈피 변화가 참값보다 덜 발열적임(덜 음수, 크기가 더 작음). “결과가 부정확하다”는 인정하지 않음.",
        // EN: A lid or better insulation; or extrapolation of the cooling line to the time of mixing; or a data logger to take readings more often. Accept any one.
        "뚜껑이나 더 나은 단열. 또는 냉각 직선을 섞은 시각까지 외삽. 또는 데이터 로거로 더 자주 측정. 하나만 인정함.",
      ],
    },

    // ── lab-hess-law-q008 · mcq · foundation · SL · Reactivity 1.2.2 · 1 mark
    "lab-hess-law-q008": {
      // EN: <p>Experiment 1 uses magnesium and Experiment 2 uses magnesium oxide, each with hydrochloric acid. Which variable must be controlled to compare the two experiments fairly?</p>
      stem: "<p>실험 1은 마그네슘을, 실험 2는 산화 마그네슘을 쓰고, 각각 염산과 반응시켜요. 두 실험을 공정하게 비교하려면 어느 변인을 통제해야 하나요?</p>",
      options: [
        // EN: The mass of solid, which must be 0.20 g in both.
        "고체의 질량. 두 실험 모두 0.20 g이어야 한다.",
        // EN: The volume and concentration of the acid, and its starting temperature.
        "산의 부피와 농도, 그리고 처음 온도.",
        // EN: The temperature rise.
        "온도 상승.",
        // EN: The amount of acid left over at the end.
        "끝에 남은 산의 양.",
      ],
      hints: [
        // EN: A controlled variable is one you keep the same on purpose. Which quantities would change the temperature rise for reasons unrelated to the solid?
        "통제 변인은 일부러 같게 유지하는 변인이에요. 고체와 관계없는 이유로 온도 상승을 바꿀 수 있는 양은 무엇일까요?",
      ],
      // EN: <p>The acid volume and concentration (so the same mass of solution to warm and enough acid in excess) and the starting temperature should be the same. The mass of solid is chosen for each solid separately, and the temperature rise is the measured result.</p>
      solution: "<p>산의 부피와 농도(그래야 데워지는 용액의 질량이 같고 산이 충분히 과량이에요)와 처음 온도는 같아야 해요. 고체의 질량은 고체마다 따로 정하고, 온도 상승은 측정하는 결과예요.</p>",
      misconception: {
        // EN (option A): Mg and MgO have different molar masses, so equal masses are different amounts in moles. Δ<i>H</i> is per mole, so each mass is chosen to give a good temperature rise and is then converted to moles.
        "0": "Mg와 MgO는 몰 질량이 달라서, 질량이 같아도 몰수는 달라요. Δ<i>H</i>는 1 mol당 값이므로, 각 질량은 좋은 온도 상승이 나오도록 고른 뒤 몰수로 바꿔요.",
        // EN (option C): The temperature rise is the thing you measure (the dependent variable). It is not controlled.
        "2": "온도 상승은 측정하는 값(종속 변인)이에요. 통제하는 것이 아니에요.",
        // EN (option D): That is a result of the amounts used, not something you set. What must be the same is the amount of acid you start with.
        "3": "그것은 쓴 양의 결과이지 내가 정하는 값이 아니에요. 같아야 하는 것은 처음에 넣은 산의 양이에요.",
      },
    },

    // ── lab-hess-law-q009 · numeric · exam · SL · Reactivity 1.2.2 · 2 marks
    "lab-hess-law-q009": {
      // EN: <p>A student finds Δ<i>H</i> = −466 kJ mol<sup>−1</sup> for <span class="chem">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span> and Δ<i>H</i> = −148 kJ mol<sup>−1</sup> for <span class="chem">MgO(s) + 2HCl(aq) -> MgCl2(aq) + H2O(l)</span>. The enthalpy change for <span class="chem">H2(g) + ½O2(g) -> H2O(l)</span> is −286 kJ mol<sup>−1</sup>. Calculate Δ<i>H</i> for <span class="chem">Mg(s) + ½O2(g) -> MgO(s)</span>, in kJ mol<sup>−1</sup>.</p>
      stem: "<p>한 학생이 <span class=\"chem\">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span>의 Δ<i>H</i> = −466 kJ mol<sup>−1</sup>, <span class=\"chem\">MgO(s) + 2HCl(aq) -> MgCl2(aq) + H2O(l)</span>의 Δ<i>H</i> = −148 kJ mol<sup>−1</sup>을 얻었어요. <span class=\"chem\">H2(g) + ½O2(g) -> H2O(l)</span>의 엔탈피 변화는 −286 kJ mol<sup>−1</sup>이에요. <span class=\"chem\">Mg(s) + ½O2(g) -> MgO(s)</span>의 Δ<i>H</i>를 kJ mol<sup>−1</sup> 단위로 계산하시오.</p>",
      hints: [
        // EN: Keep the first equation, reverse the second, keep the third, and add the Δ<i>H</i> values.
        "첫 번째 반응식은 그대로 두고, 두 번째는 뒤집고, 세 번째는 그대로 두고, Δ<i>H</i> 값을 더해요.",
      ],
      // EN: <div class="worked__math">Δ<i>H</i> = Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub> + Δ<i>H</i>(H<sub>2</sub>O)</div><div class="worked__math">= (−466) − (−148) + (−286) = −466 + 148 − 286 = <b>−604 kJ mol<sup>−1</sup></b></div><p>Reversing the MgO equation changes the sign of its Δ<i>H</i> from −148 to +148.</p>
      solution: "<div class=\"worked__math\">Δ<i>H</i> = Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub> + Δ<i>H</i>(H<sub>2</sub>O)</div><div class=\"worked__math\">= (−466) − (−148) + (−286) = −466 + 148 − 286 = <b>−604 kJ mol<sup>−1</sup></b></div><p>MgO 반응식을 뒤집으면 Δ<i>H</i>의 부호가 −148에서 +148로 바뀌어요.</p>",
    },

    // ── lab-hess-law-q010 · mcq · exam · SL · Reactivity 1.2.2 · 1 mark
    "lab-hess-law-q010": {
      // EN: <p>Δ<i>H</i><sub>1</sub> = −460 ± 30 kJ mol<sup>−1</sup> and Δ<i>H</i><sub>2</sub> = −150 ± 10 kJ mol<sup>−1</sup>. What is the absolute uncertainty in the value of Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub>?</p>
      stem: "<p>Δ<i>H</i><sub>1</sub> = −460 ± 30 kJ mol<sup>−1</sup>, Δ<i>H</i><sub>2</sub> = −150 ± 10 kJ mol<sup>−1</sup>이에요. Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub> 값의 절대 불확도는 얼마인가요?</p>",
      options: [
        // EN: ± 10 kJ mol<sup>−1</sup>
        "± 10 kJ mol<sup>−1</sup>",
        // EN: ± 20 kJ mol<sup>−1</sup>
        "± 20 kJ mol<sup>−1</sup>",
        // EN: ± 40 kJ mol<sup>−1</sup>
        "± 40 kJ mol<sup>−1</sup>",
        // EN: ± 300 kJ mol<sup>−1</sup>
        "± 300 kJ mol<sup>−1</sup>",
      ],
      hints: [
        // EN: For a sum or a difference, add the absolute uncertainties.
        "덧셈이나 뺄셈에서는 절대 불확도를 더해요.",
      ],
      // EN: <p>Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub> = −460 − (−150) = −310 kJ mol<sup>−1</sup>. The absolute uncertainties add: 30 + 10 = ±40 kJ mol<sup>−1</sup>.</p>
      solution: "<p>Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub> = −460 − (−150) = −310 kJ mol<sup>−1</sup>. 절대 불확도는 더해요: 30 + 10 = ±40 kJ mol<sup>−1</sup>.</p>",
      misconception: {
        // EN (option A): That is the uncertainty of Δ<i>H</i><sub>2</sub> only. Both values contribute to the uncertainty of the result.
        "0": "그것은 Δ<i>H</i><sub>2</sub>만의 불확도예요. 결과의 불확도에는 두 값이 모두 기여해요.",
        // EN (option B): Uncertainties do not subtract, even when the values do. A difference is less certain than either value, not more.
        "1": "값은 빼더라도 불확도는 빼지 않아요. 차는 어느 한 값보다도 덜 확실해요. 더 확실해지지 않아요.",
        // EN (option D): That mixes up the rules. Percentage uncertainties are added for products and quotients; for a sum or difference, add the absolute uncertainties.
        "3": "규칙을 혼동했어요. 곱셈과 나눗셈에서는 백분율 불확도를 더하고, 덧셈이나 뺄셈에서는 절대 불확도를 더해요.",
      },
    },

    // ── lab-hess-law-q011 · numeric · exam · SL · Reactivity 1.2.2 · 2 marks
    "lab-hess-law-q011": {
      // EN: <p>In an experiment, the mass of magnesium is 0.25 ± 0.01 g, the volume of acid is 50.0 ± 0.5 cm<sup>3</sup> and the temperature change is 12.5 ± 0.2 °C. Δ<i>H</i> is calculated from −<i>mc</i>Δ<i>T</i> ÷ <i>n</i>, with <i>n</i> from the mass of Mg. Calculate the percentage uncertainty in Δ<i>H</i>.</p>
      stem: "<p>어떤 실험에서 마그네슘의 질량은 0.25 ± 0.01 g, 산의 부피는 50.0 ± 0.5 cm<sup>3</sup>, 온도 변화는 12.5 ± 0.2 °C예요. Δ<i>H</i>는 −<i>mc</i>Δ<i>T</i> ÷ <i>n</i>으로 계산하고, <i>n</i>은 Mg의 질량으로 구해요. Δ<i>H</i>의 백분율 불확도를 계산하시오.</p>",
      hints: [
        // EN: Δ<i>H</i> is a product and quotient of measured quantities, so add the percentage uncertainties.
        "Δ<i>H</i>는 측정한 양들의 곱과 몫이므로, 백분율 불확도를 더해요.",
        // EN: Percentage uncertainty = absolute ÷ value × 100 for each of the three quantities.
        "세 양 각각에 대해 백분율 불확도 = 절대 불확도 ÷ 값 × 100이에요.",
      ],
      // EN: <div class="worked__math">mass: 0.01 ÷ 0.25 × 100 = 4.0 %</div><div class="worked__math">volume (mass of solution): 0.5 ÷ 50.0 × 100 = 1.0 %</div><div class="worked__math">ΔT: 0.2 ÷ 12.5 × 100 = 1.6 %</div><div class="worked__math">total = 4.0 + 1.0 + 1.6 = <b>6.6 %</b></div><p>The mass of magnesium gives the biggest contribution. A larger mass of Mg would reduce it.</p>
      solution: "<div class=\"worked__math\">질량: 0.01 ÷ 0.25 × 100 = 4.0 %</div><div class=\"worked__math\">부피(용액의 질량): 0.5 ÷ 50.0 × 100 = 1.0 %</div><div class=\"worked__math\">ΔT: 0.2 ÷ 12.5 × 100 = 1.6 %</div><div class=\"worked__math\">합계 = 4.0 + 1.0 + 1.6 = <b>6.6 %</b></div><p>마그네슘의 질량이 가장 크게 기여해요. Mg의 질량을 더 크게 하면 이를 줄일 수 있어요.</p>",
    },

    // ── lab-hess-law-q012 · numeric · exam · SL · Reactivity 1.2.2 · 1 mark
    "lab-hess-law-q012": {
      // EN: <p>A student’s result for the enthalpy change of <span class="chem">Mg(s) + ½O2(g) -> MgO(s)</span> is −595 kJ mol<sup>−1</sup>. The textbook value is −602 kJ mol<sup>−1</sup>. Calculate the percentage error.</p>
      stem: "<p>한 학생이 <span class=\"chem\">Mg(s) + ½O2(g) -> MgO(s)</span>의 엔탈피 변화로 −595 kJ mol<sup>−1</sup>을 얻었어요. 교과서 값은 −602 kJ mol<sup>−1</sup>이에요. 백분율 오차를 계산하시오.</p>",
      hints: [
        // EN: Percentage error = |experimental − textbook| ÷ |textbook| × 100.
        "백분율 오차 = |실험값 − 교과서 값| ÷ |교과서 값| × 100.",
      ],
      // EN: <div class="worked__math">% error = |−595 − (−602)| ÷ 602 × 100 = 7 ÷ 602 × 100 = 1.16 %</div><p>About <strong>1.2 %</strong>. If the percentage uncertainty of the result is larger than this, the difference can be explained by uncertainty alone.</p>
      solution: "<div class=\"worked__math\">백분율 오차 = |−595 − (−602)| ÷ 602 × 100 = 7 ÷ 602 × 100 = 1.16 %</div><p>약 <strong>1.2 %</strong>. 결과의 백분율 불확도가 이보다 크면, 그 차이는 불확도만으로 설명할 수 있어요.</p>",
    },

    // ── lab-hess-law-q013 · multi · challenge · SL · Reactivity 1.2.2 · 2 marks
    "lab-hess-law-q013": {
      // EN: <p>Which of these would make the measured Δ<i>H</i> for <span class="chem">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span> <strong>less negative</strong> than the true value? Select all that apply.</p>
      stem: "<p>다음 중 <span class=\"chem\">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span>의 측정한 Δ<i>H</i>를 참값보다 <strong>덜 음수</strong>로 만드는 것은 어느 것인가요? 해당하는 것을 모두 고르시오.</p>",
      options: [
        // EN: Some heat is lost to the room before the highest temperature is reached.
        "가장 높은 온도에 이르기 전에 일부 열이 실내로 손실된다.",
        // EN: The magnesium ribbon is covered with a layer of magnesium oxide, which is weighed as if it were magnesium.
        "마그네슘 리본이 산화 마그네슘 층으로 덮여 있는데, 이를 마그네슘으로 보고 단다.",
        // EN: The specific heat capacity of the solution is lower than the 4.18 J g<sup>−1</sup> K<sup>−1</sup> used in the calculation.
        "용액의 비열이 계산에 쓴 4.18 J g<sup>−1</sup> K<sup>−1</sup>보다 낮다.",
        // EN: The thermometer is read to the nearest half division, sometimes a little above and sometimes a little below the true reading.
        "온도계를 눈금 반 칸 단위로 읽는데, 때로는 참값보다 조금 높게, 때로는 조금 낮게 읽는다.",
      ],
      hints: [
        // EN: Decide for each whether ΔT, or the amount of magnesium that really reacted, is too small or too large in the calculation.
        "각각에 대해 계산에서 ΔT나 실제로 반응한 마그네슘의 양이 너무 작은지 큰지 판단해 보세요.",
      ],
      // EN: <p>Heat loss lowers the highest temperature, so <i>q</i> and the size of Δ<i>H</i> are too small. An oxide coat means the true amount of Mg is less than the mass suggests, and the oxide gives out less energy per gram, so Δ<i>H</i> per mole of Mg is too small in size. A lower real heat capacity makes the calculated value too negative, and reading to half a division is random.</p>
      solution: "<p>열 손실은 가장 높은 온도를 낮추므로 <i>q</i>와 Δ<i>H</i>의 크기가 너무 작아져요. 산화막이 있으면 실제 Mg의 양은 질량으로 생각한 것보다 적고, 산화물은 1 g당 내놓는 에너지가 적으므로 Mg 1 mol당 Δ<i>H</i>의 크기가 너무 작아져요. 실제 열용량이 더 낮으면 계산한 값이 너무 음수가 되고, 반 칸 단위로 읽는 것은 우연 오차예요.</p>",
      misconception: {
        // EN (option C): If the true heat capacity is lower, the real <i>q</i> is smaller than the calculated one, so the calculated Δ<i>H</i> is more negative than the true value, not less.
        "2": "실제 열용량이 더 낮으면 실제 <i>q</i>는 계산한 값보다 작으므로, 계산한 Δ<i>H</i>는 참값보다 덜 음수가 아니라 더 음수가 돼요.",
        // EN (option D): This is a random error: it scatters results both ways and does not shift the mean in one direction.
        "3": "이것은 우연 오차예요. 결과를 양쪽으로 흩어 놓을 뿐, 평균을 한쪽으로 치우치게 하지 않아요.",
      },
    },

    // ── lab-hess-law-q014 · mcq · exam · AHL · Reactivity 1.2.3 · 1 mark
    "lab-hess-law-q014": {
      // EN: <p>Which equation represents the standard enthalpy of formation of magnesium oxide?</p>
      stem: "<p>산화 마그네슘의 표준 생성 엔탈피를 나타내는 반응식은 어느 것인가요?</p>",
      options: [
        // EN: <span class="chem">Mg(s) + ½O2(g) -> MgO(s)</span>
        "<span class=\"chem\">Mg(s) + ½O2(g) -> MgO(s)</span>",
        // EN: <span class="chem">2Mg(s) + O2(g) -> 2MgO(s)</span>
        "<span class=\"chem\">2Mg(s) + O2(g) -> 2MgO(s)</span>",
        // EN: <span class="chem">Mg(g) + O(g) -> MgO(s)</span>
        "<span class=\"chem\">Mg(g) + O(g) -> MgO(s)</span>",
        // EN: <span class="chem">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span>
        "<span class=\"chem\">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span>",
      ],
      hints: [
        // EN: One mole of the compound, formed from its elements in their standard states.
        "표준 상태의 원소로부터 화합물 1 mol이 생성돼요.",
      ],
      // EN: <p>The enthalpy of formation is the enthalpy change when one mole of a compound forms from its elements in their standard states: <span class="chem">Mg(s) + ½O2(g) -> MgO(s)</span>. This is the reaction found in the lab by Hess’s law; the textbook value is about −602 kJ mol<sup>−1</sup>.</p>
      solution: "<p>생성 엔탈피는 화합물 1 mol이 표준 상태의 원소로부터 생성될 때의 엔탈피 변화예요: <span class=\"chem\">Mg(s) + ½O2(g) -> MgO(s)</span>. 이것이 실험에서 헤스 법칙으로 구한 반응이고, 교과서 값은 약 −602 kJ mol<sup>−1</sup>이에요.</p>",
      misconception: {
        // EN (option B): This forms two moles. Enthalpy of formation is for the formation of one mole of the compound.
        "1": "이 반응은 2 mol을 만들어요. 생성 엔탈피는 화합물 1 mol이 생성될 때의 값이에요.",
        // EN (option C): The elements must be in their standard states: magnesium is a solid and oxygen is a diatomic gas, not separate gaseous atoms.
        "2": "원소는 표준 상태여야 해요. 마그네슘은 고체이고 산소는 이원자 기체이지, 따로 떨어진 기체 원자가 아니에요.",
        // EN (option D): This is one of the reactions measured in the experiment. It does not form MgO from its elements.
        "3": "이것은 실험에서 측정한 반응 중 하나예요. 원소로부터 MgO를 만드는 반응이 아니에요.",
      },
    },

  }
});
