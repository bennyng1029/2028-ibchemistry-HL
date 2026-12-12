/* lab-rates — ko question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ko', 'lab-rates', {
  questions: {

    // ── lab-rates-q001 · mcq · foundation · SL · Reactivity 2.2.1 · 1 mark
    "lab-rates-q001": {
      // EN: <p>A student follows the reaction of marble chips with hydrochloric acid with a gas syringe and plots the volume of gas against time. The curve is steep at first and then flattens. Which method gives the rate of reaction at 60 s?</p>
      stem: "<p>한 학생이 대리석 조각과 염산의 반응을 기체 주사기로 따라가며 기체 부피를 시간에 대해 그렸어요. 곡선은 처음에 가파르다가 평평해져요. 60 s에서의 반응 속도를 구하는 방법은 무엇일까요?</p>",
      options: [
        // EN: Divide the final volume of gas by the total time taken.
        "기체의 최종 부피를 걸린 전체 시간으로 나눈다.",
        // EN: Draw a tangent to the curve at 60 s and find its gradient.
        "60 s에서 곡선에 접선을 그리고 그 기울기를 구한다.",
        // EN: Divide the volume at 60 s by 60 s.
        "60 s일 때의 부피를 60 s로 나눈다.",
        // EN: Find the area under the curve between 0 and 60 s.
        "0~60 s 사이의 곡선 아래 넓이를 구한다.",
      ],
      hints: [
        // EN: The rate is the change in volume per unit time. Which line on a curve has the same gradient as the curve at one point?
        "속도는 단위 시간당 부피의 변화량이에요. 곡선 위의 한 점에서 곡선과 기울기가 같은 직선은 무엇일까요?",
      ],
      // EN: <p>The rate at an instant is the gradient of the tangent to the curve at that time. Dividing a volume by a time gives an average rate over an interval, not the rate at a particular time.</p>
      solution: "<p>한 순간의 속도는 그 시간에서 곡선에 그은 접선의 기울기예요. 부피를 시간으로 나누면 구간 전체의 평균 속도가 나오며, 특정 시간의 속도는 아니에요.</p>",
      misconception: {
        // EN (option A): That gives the average rate over the whole reaction. The rate changes during the reaction, so it is not the rate at 60 s.
        "0": "이것은 반응 전체의 평균 속도예요. 반응하는 동안 속도가 변하므로 60 s에서의 속도가 아니에요.",
        // EN (option C): That is the average rate over the first 60 s. Because the reaction slows down, it is larger than the rate at 60 s.
        "2": "이것은 처음 60 s 동안의 평균 속도예요. 반응이 느려지므로 60 s에서의 속도보다 커요.",
        // EN (option D): The area under a volume–time graph has no meaning as a rate. The rate is the gradient.
        "3": "부피–시간 그래프의 곡선 아래 넓이는 속도로서 의미가 없어요. 속도는 기울기예요.",
      },
    },

    // ── lab-rates-q002 · multi · foundation · SL · Reactivity 2.2.3 · 1 mark
    "lab-rates-q002": {
      // EN: <p>A student uses the “disappearing cross” method to investigate the effect of <strong>temperature</strong> on the rate of the reaction between sodium thiosulfate solution and hydrochloric acid. Which of these must be kept constant? Select all that apply.</p>
      stem: "<p>한 학생이 “사라지는 십자 표시” 방법으로 싸이오황산 나트륨 수용액과 염산의 반응 속도에 <strong>온도</strong>가 미치는 영향을 조사해요. 다음 중 일정하게 유지해야 하는 것은 무엇일까요? 해당하는 것 모두 고르시오.</p>",
      options: [
        // EN: The volume and concentration of the sodium thiosulfate solution.
        "싸이오황산 나트륨 수용액의 부피와 농도.",
        // EN: The volume and concentration of the hydrochloric acid added.
        "넣는 염산의 부피와 농도.",
        // EN: The temperature of the mixture.
        "혼합물의 온도.",
        // EN: The same cross, the same flask and the same person judging the end point.
        "같은 십자 표시, 같은 플라스크, 끝점을 판단하는 같은 사람.",
      ],
      hints: [
        // EN: Only the independent variable is changed. Everything else that could affect the time is a controlled variable.
        "독립 변인만 바꿔요. 시간에 영향을 줄 수 있는 나머지는 모두 통제 변인이에요.",
      ],
      // EN: <p>The temperature is changed on purpose. The amounts and concentrations of both solutions, and the cross, flask and observer, must stay the same so that any change in the time is due to the temperature alone.</p>
      solution: "<p>온도는 일부러 바꾸는 값이에요. 두 용액의 양과 농도, 그리고 십자 표시, 플라스크, 관찰자는 같아야 시간의 변화가 온도 때문만이라고 할 수 있어요.</p>",
      misconception: {
        // EN (option C): Temperature is the independent variable here. It is the one thing the student changes on purpose.
        "2": "여기서는 온도가 독립 변인이에요. 학생이 일부러 바꾸는 단 하나의 값이에요.",
      },
    },

    // ── lab-rates-q003 · numeric · foundation · SL · Reactivity 2.2.1 · 1 mark
    "lab-rates-q003": {
      // EN: <p>On a graph of volume of gas (<span class="unit">cm3</span>) against time (s), a tangent drawn at 40 s passes through the points (10 s, 18 <span class="unit">cm3</span>) and (70 s, 36 <span class="unit">cm3</span>). Calculate the rate of reaction at 40 s in <span class="unit">cm3 s-1</span>.</p>
      stem: "<p>기체 부피(<span class=\"unit\">cm3</span>)를 시간(s)에 대해 그린 그래프에서, 40 s에서 그은 접선이 (10 s, 18 <span class=\"unit\">cm3</span>)과 (70 s, 36 <span class=\"unit\">cm3</span>)을 지나요. 40 s에서의 반응 속도를 <span class=\"unit\">cm3 s-1</span> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: Rate = gradient of the tangent = change in volume ÷ change in time.
        "속도 = 접선의 기울기 = 부피의 변화량 ÷ 시간의 변화량.",
      ],
      // EN: <div class="worked__math">gradient = (36 − 18) ÷ (70 − 10) = 18 ÷ 60 = 0.300 <span class="unit">cm3 s-1</span></div><p>The rate at 40 s is <strong>0.30 <span class="unit">cm3 s-1</span></strong>.</p>
      solution: "<div class=\"worked__math\">기울기 = (36 − 18) ÷ (70 − 10) = 18 ÷ 60 = 0.300 <span class=\"unit\">cm3 s-1</span></div><p>40 s에서의 속도는 <strong>0.30 <span class=\"unit\">cm3 s-1</span></strong>이에요.</p>",
    },

    // ── lab-rates-q004 · mcq · exam · SL · Reactivity 2.2.3 · 1 mark
    "lab-rates-q004": {
      // EN: <p>The same mass of calcium carbonate is reacted with excess hydrochloric acid, once as large marble chips and once as a powder. The powder reacts much faster. What is the best explanation?</p>
      stem: "<p>같은 질량의 탄산 칼슘을 과량의 염산과 반응시키는데, 한 번은 큰 대리석 조각으로, 한 번은 가루로 해요. 가루가 훨씬 빠르게 반응해요. 가장 알맞은 설명은 무엇일까요?</p>",
      options: [
        // EN: The activation energy of the reaction is lower for the powder.
        "가루일 때 반응의 활성화 에너지가 더 낮다.",
        // EN: A greater fraction of the collisions has energy of at least the activation energy.
        "활성화 에너지 이상의 에너지를 가진 충돌의 비율이 더 크다.",
        // EN: More particles of calcium carbonate are exposed to the acid, so collisions are more frequent.
        "산에 노출되는 탄산 칼슘 입자가 더 많아서 충돌이 더 자주 일어난다.",
        // EN: The particles of the powder move faster than the particles in the chips.
        "가루의 입자가 조각 속의 입자보다 더 빨리 움직인다.",
      ],
      hints: [
        // EN: Which of the factors in collision theory does a larger surface area change: the frequency of collisions, or the fraction that are successful?
        "표면적이 커지면 충돌 이론의 요인 중 어느 것이 바뀔까요? 충돌 횟수일까요, 성공하는 충돌의 비율일까요?",
      ],
      // EN: <p>Powder has a much larger surface area. More calcium carbonate particles are in contact with the acid, so there are more collisions per second and more successful collisions per second. The activation energy and the fraction of collisions with enough energy are unchanged.</p>
      solution: "<p>가루는 표면적이 훨씬 커요. 산과 접촉하는 탄산 칼슘 입자가 더 많아서 초당 충돌 횟수와 초당 성공하는 충돌 횟수가 늘어요. 활성화 에너지와 충분한 에너지를 가진 충돌의 비율은 그대로예요.</p>",
      misconception: {
        // EN (option A): The activation energy depends on the reaction, not on the size of the pieces. Only a catalyst changes it.
        "0": "활성화 에너지는 반응에 따라 정해지며 조각의 크기와는 상관없어요. 촉매만 활성화 에너지를 바꿔요.",
        // EN (option B): The fraction of collisions with enough energy depends on the temperature and the activation energy, and neither has changed.
        "1": "충분한 에너지를 가진 충돌의 비율은 온도와 활성화 에너지에 따라 정해지는데, 둘 다 바뀌지 않았어요.",
        // EN (option D): The temperature, and so the average kinetic energy, is the same. Particles inside a solid do not move around like those in a gas or solution.
        "3": "온도가 같으므로 평균 운동 에너지도 같아요. 고체 속의 입자는 기체나 용액 속의 입자처럼 돌아다니지 않아요.",
      },
    },

    // ── lab-rates-q005 · short · exam · SL · Reactivity 2.2.4 · 2 marks
    "lab-rates-q005": {
      // EN: <p>In the reaction of sodium thiosulfate with hydrochloric acid, the cross disappears after 60 s at 20 °C and after 31 s at 30 °C. Explain, using collision theory, why the reaction is faster at the higher temperature.</p>
      stem: "<p>싸이오황산 나트륨과 염산의 반응에서 십자 표시는 20 °C에서 60 s 뒤에, 30 °C에서 31 s 뒤에 사라져요. 충돌 이론을 이용해 더 높은 온도에서 반응이 더 빠른 이유를 설명하시오 (explain).</p>",
      hints: [
        // EN: One mark is about the energy of the collisions (activation energy), one is about how many successful collisions happen per second.
        "1점은 충돌의 에너지(활성화 에너지)에 관한 것이고, 1점은 초당 성공하는 충돌이 얼마나 많은지에 관한 것이에요.",
      ],
      // EN: <p>At the higher temperature the particles have a greater average kinetic energy, so a larger fraction of the collisions has energy of at least the activation energy. Collisions are also a little more frequent. So more collisions per second are successful and the rate is greater.</p>
      answer: "<p>더 높은 온도에서는 입자의 평균 운동 에너지가 더 커서, 활성화 에너지 이상의 에너지를 가진 충돌의 비율이 더 커요. 충돌도 조금 더 자주 일어나요. 따라서 초당 성공하는 충돌이 더 많아지고 속도가 커져요.</p>",
      markscheme: [
        // EN: The particles have more (average) kinetic energy / move faster, so a greater proportion (fraction) of particles or collisions has energy greater than or equal to the activation energy. Do not accept “more particles have enough energy” without “greater proportion”.
        "입자가 (평균) 운동 에너지가 더 크다 / 더 빨리 움직인다. 그래서 활성화 에너지보다 크거나 같은 에너지를 가진 입자 또는 충돌의 비율(분율)이 더 크다. “더 많은 입자가 충분한 에너지를 가진다”라고만 쓰고 “더 큰 비율”을 쓰지 않으면 인정하지 않는다.",
        // EN: There are more frequent collisions, so more successful collisions per unit time. Accept: more collisions per second that lead to a reaction.
        "충돌이 더 자주 일어나므로 단위 시간당 성공하는 충돌이 더 많다. 인정: 초당 반응으로 이어지는 충돌이 더 많다.",
      ],
    },

    // ── lab-rates-q006 · mcq · exam · SL · Reactivity 2.2.3 · 1 mark
    "lab-rates-q006": {
      // EN: <p>Two experiments each use 0.250 g of calcium carbonate and 50.0 <span class="unit">cm3</span> of hydrochloric acid at 20 °C. In experiment 1 the acid is 0.50 <span class="unit">mol dm-3</span>. In experiment 2 it is 2.00 <span class="unit">mol dm-3</span>. The acid is in excess in both. Which comparison of the gas syringe results is correct?</p>
      stem: "<p>두 실험 모두 탄산 칼슘 0.250 g과 20 °C의 염산 50.0 <span class=\"unit\">cm3</span>를 써요. 실험 1에서 산은 0.50 <span class=\"unit\">mol dm-3</span>이고, 실험 2에서는 2.00 <span class=\"unit\">mol dm-3</span>이에요. 두 실험 모두 산이 과량이에요. 기체 주사기 결과를 올바르게 비교한 것은 무엇일까요?</p>",
      options: [
        // EN: The final volumes of gas are the same, and the initial rate is greater in experiment 2.
        "기체의 최종 부피는 같고, 초기 속도는 실험 2에서 더 크다.",
        // EN: The final volume is four times greater in experiment 2, and the initial rate is the same.
        "최종 부피는 실험 2에서 4배 크고, 초기 속도는 같다.",
        // EN: The final volumes are the same, and the initial rate is the same.
        "최종 부피도 같고, 초기 속도도 같다.",
        // EN: The final volume is greater in experiment 1, because the reaction takes longer.
        "반응에 시간이 더 오래 걸리므로 최종 부피는 실험 1에서 더 크다.",
      ],
      hints: [
        // EN: Which reactant limits the amount of CO₂? Does the concentration of the other reactant change how much CO₂ is made, or only how fast?
        "CO₂의 양을 제한하는 반응물은 무엇일까요? 다른 반응물의 농도는 CO₂가 생기는 양을 바꿀까요, 아니면 속도만 바꿀까요?",
      ],
      // EN: <p>0.250 g of CaCO<sub>3</sub> is 2.50 mmol and needs 5.0 mmol of HCl. Even 25 mmol (0.50 <span class="unit">mol dm-3</span> in 50.0 <span class="unit">cm3</span>) is in excess, so CaCO<sub>3</sub> limits the CO<sub>2</sub> and the final volumes are equal. The higher concentration gives more frequent collisions, so the initial rate is greater.</p>
      solution: "<p>CaCO<sub>3</sub> 0.250 g은 2.50 mmol이고 HCl 5.0 mmol이 필요해요. 25 mmol(50.0 <span class=\"unit\">cm3</span> 속 0.50 <span class=\"unit\">mol dm-3</span>)도 과량이므로, CO<sub>2</sub>의 양은 CaCO<sub>3</sub>가 정하고 최종 부피는 같아요. 농도가 높으면 충돌이 더 자주 일어나므로 초기 속도가 더 커요.</p>",
      misconception: {
        // EN (option B): The amount of gas is set by the calcium carbonate, which is the limiting reactant and the same in both. The acid concentration changes the rate, not the final volume.
        "1": "기체의 양은 한계 반응물인 탄산 칼슘이 정하며, 두 실험에서 같아요. 산의 농도는 속도를 바꿀 뿐 최종 부피를 바꾸지 않아요.",
        // EN (option C): A higher concentration means more H⁺ ions in each cm³, so collisions with the solid are more frequent and the initial rate is greater.
        "2": "농도가 높으면 각 cm³ 속 H⁺ 이온이 더 많아서 고체와의 충돌이 더 자주 일어나고 초기 속도가 더 커요.",
        // EN (option D): Both reactions end with the same amount of CaCO₃ used up. A longer time does not produce more gas.
        "3": "두 반응 모두 같은 양의 CaCO₃가 소모되면 끝나요. 시간이 더 오래 걸린다고 기체가 더 많이 생기지는 않아요.",
      },
    },

    // ── lab-rates-q007 · numeric · exam · SL · Reactivity 2.2.1 · 1 mark
    "lab-rates-q007": {
      // EN: <p>A gas syringe is read to ±0.5 <span class="unit">cm3</span>. At 20 s the reading is 12.0 <span class="unit">cm3</span> and at 80 s it is 48.0 <span class="unit">cm3</span>. Calculate the percentage uncertainty in the volume of gas made between 20 s and 80 s.</p>
      stem: "<p>기체 주사기는 ±0.5 <span class=\"unit\">cm3</span>까지 읽어요. 20 s에서 눈금은 12.0 <span class=\"unit\">cm3</span>이고 80 s에서는 48.0 <span class=\"unit\">cm3</span>예요. 20 s와 80 s 사이에 생긴 기체 부피의 백분율 불확도를 계산하시오 (calculate).</p>",
      hints: [
        // EN: The volume made is a difference of two readings. For a difference, add the absolute uncertainties, then divide by the value.
        "생긴 부피는 두 측정값의 차이예요. 차이를 구할 때는 절대 불확도를 더한 다음 값으로 나눠요.",
      ],
      // EN: <div class="worked__math">volume made = 48.0 − 12.0 = 36.0 <span class="unit">cm3</span></div><div class="worked__math">absolute uncertainty = 0.5 + 0.5 = ±1.0 <span class="unit">cm3</span></div><div class="worked__math">percentage uncertainty = 1.0 ÷ 36.0 × 100 = 2.78 %</div><p>About <strong>2.8 %</strong>.</p>
      solution: "<div class=\"worked__math\">생긴 부피 = 48.0 − 12.0 = 36.0 <span class=\"unit\">cm3</span></div><div class=\"worked__math\">절대 불확도 = 0.5 + 0.5 = ±1.0 <span class=\"unit\">cm3</span></div><div class=\"worked__math\">백분율 불확도 = 1.0 ÷ 36.0 × 100 = 2.78 %</div><p>약 <strong>2.8 %</strong>예요.</p>",
    },

    // ── lab-rates-q008 · numeric · foundation · SL · Reactivity 2.2.1 · 2 marks
    "lab-rates-q008": {
      // EN: <p>0.250 g of calcium carbonate, <span class="chem">CaCO3</span> (<i>M</i> = 100.09 <span class="unit">g mol-1</span>), reacts completely with excess hydrochloric acid: <span class="chem">CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)</span>. Calculate the volume of carbon dioxide, in <span class="unit">cm3</span>, that should be collected at room temperature. Take the molar volume of a gas as 24.0 <span class="unit">dm3 mol-1</span>.</p>
      stem: "<p>탄산 칼슘 <span class=\"chem\">CaCO3</span> (<i>M</i> = 100.09 <span class=\"unit\">g mol-1</span>) 0.250 g이 과량의 염산과 완전히 반응해요. <span class=\"chem\">CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)</span>. 실온에서 모여야 하는 이산화 탄소의 부피를 <span class=\"unit\">cm3</span> 단위로 계산하시오 (calculate). 기체의 몰 부피는 24.0 <span class=\"unit\">dm3 mol-1</span>로 하시오.</p>",
      hints: [
        // EN: Find the amount of CaCO₃ in mol. The mole ratio CaCO₃ : CO₂ is 1 : 1.
        "CaCO₃의 양(mol)을 구하세요. CaCO₃ : CO₂의 몰비는 1 : 1이에요.",
        // EN: Volume in dm³ = n × 24.0. Then convert to cm³.
        "dm³ 단위의 부피 = n × 24.0. 그런 다음 cm³로 바꾸세요.",
      ],
      // EN: <div class="worked__math"><i>n</i>(CaCO<sub>3</sub>) = 0.250 ÷ 100.09 = 2.498 × 10<sup>−3</sup> mol</div><div class="worked__math"><i>n</i>(CO<sub>2</sub>) = 2.498 × 10<sup>−3</sup> mol (1 : 1)</div><div class="worked__math"><i>V</i> = 2.498 × 10<sup>−3</sup> × 24.0 = 0.05995 <span class="unit">dm3</span> = 59.95 <span class="unit">cm3</span></div><p>To 3 significant figures: <strong>59.9 <span class="unit">cm3</span></strong>.</p>
      solution: "<div class=\"worked__math\"><i>n</i>(CaCO<sub>3</sub>) = 0.250 ÷ 100.09 = 2.498 × 10<sup>−3</sup> mol</div><div class=\"worked__math\"><i>n</i>(CO<sub>2</sub>) = 2.498 × 10<sup>−3</sup> mol (1 : 1)</div><div class=\"worked__math\"><i>V</i> = 2.498 × 10<sup>−3</sup> × 24.0 = 0.05995 <span class=\"unit\">dm3</span> = 59.95 <span class=\"unit\">cm3</span></div><p>유효 숫자 3자리로: <strong>59.9 <span class=\"unit\">cm3</span></strong>.</p>",
    },

    // ── lab-rates-q009 · mcq · exam · SL · Reactivity 2.2.1 · 1 mark
    "lab-rates-q009": {
      // EN: <p>A student reacts 0.250 g of calcium carbonate with excess hydrochloric acid and expects 59.9 <span class="unit">cm3</span> of CO<sub>2</sub>, but the gas syringe finally reads 53 <span class="unit">cm3</span> in each of three repeats. Which explanation best fits this result?</p>
      stem: "<p>한 학생이 탄산 칼슘 0.250 g을 과량의 염산과 반응시켰고 CO<sub>2</sub> 59.9 <span class=\"unit\">cm3</span>를 예상했는데, 세 번 반복할 때마다 기체 주사기의 최종 눈금이 53 <span class=\"unit\">cm3</span>였어요. 이 결과에 가장 잘 맞는 설명은 무엇일까요?</p>",
      options: [
        // EN: The syringe was read from the side, which is a random error.
        "주사기를 옆에서 읽었는데, 이것은 우연 오차이다.",
        // EN: The stopwatch was started late in each run.
        "매 실험마다 초시계를 늦게 시작했다.",
        // EN: The acid concentration was too low, so less CO₂ formed.
        "산의 농도가 너무 낮아서 CO₂가 덜 생겼다.",
        // EN: Some CO₂ escaped before the bung was fitted and some dissolved in the liquid.
        "고무마개를 끼우기 전에 CO₂ 일부가 빠져나갔고 일부는 액체에 녹았다.",
      ],
      hints: [
        // EN: The same shortfall in every repeat points to a systematic error. Which of these removes gas from the measurement?
        "반복할 때마다 같은 만큼 모자라면 계통 오차를 뜻해요. 다음 중 측정에서 기체를 없애는 것은 어느 것일까요?",
      ],
      // EN: <p>CO<sub>2</sub> that escapes while the bung is being fitted is never collected, and CO<sub>2</sub> is moderately soluble in water, so some stays in the flask. Both make the volume low every time. Repeating the experiment does not remove a systematic error: the method must change (for example, tip in the solid after the bung is on).</p>
      solution: "<p>고무마개를 끼우는 동안 빠져나간 CO<sub>2</sub>는 모이지 않고, CO<sub>2</sub>는 물에 어느 정도 녹으므로 일부는 플라스크 안에 남아요. 둘 다 매번 부피를 낮춰요. 실험을 반복해도 계통 오차는 없어지지 않아요. 방법을 바꿔야 해요(예를 들어 마개를 끼운 뒤에 고체를 쏟아 넣어요).</p>",
      misconception: {
        // EN (option A): A reading error from the side would scatter the three repeats up and down. All three are low by about the same amount, which suggests a systematic error.
        "0": "옆에서 읽는 오차라면 세 번의 결과가 위아래로 흩어질 거예요. 세 번 모두 비슷한 양만큼 낮은 것은 계통 오차를 시사해요.",
        // EN (option B): A late start changes the times recorded, not the final volume of gas.
        "1": "늦게 시작하면 기록되는 시간이 달라질 뿐 기체의 최종 부피는 달라지지 않아요.",
        // EN (option C): The acid is in excess, so its concentration does not change how much CO₂ forms. The amount is set by the calcium carbonate.
        "2": "산이 과량이므로 산의 농도는 CO₂가 생기는 양에 영향을 주지 않아요. 양은 탄산 칼슘이 정해요.",
      },
    },

    // ── lab-rates-q010 · numeric · exam · SL · Reactivity 2.2.1 · 1 mark
    "lab-rates-q010": {
      // EN: <p>In the balance method, the mass of a flask and its contents is 128.50 g at the start and 128.39 g at the end (balance ±0.01 g). The mass lost is 0.11 g. Calculate the percentage uncertainty in the mass lost.</p>
      stem: "<p>저울 방법에서 플라스크와 내용물의 질량이 처음에 128.50 g이고 끝에 128.39 g이에요(저울 ±0.01 g). 줄어든 질량은 0.11 g이에요. 줄어든 질량의 백분율 불확도를 계산하시오 (calculate).</p>",
      hints: [
        // EN: The mass lost is a difference of two readings. Add the absolute uncertainties.
        "줄어든 질량은 두 측정값의 차이예요. 절대 불확도를 더하세요.",
      ],
      // EN: <div class="worked__math">absolute uncertainty = 0.01 + 0.01 = ±0.02 g</div><div class="worked__math">percentage uncertainty = 0.02 ÷ 0.11 × 100 = 18.2 %</div><p>About <strong>18 %</strong>. This is large because only a small mass is lost, so the gas syringe (or a balance reading to 0.001 g) is a better choice.</p>
      solution: "<div class=\"worked__math\">절대 불확도 = 0.01 + 0.01 = ±0.02 g</div><div class=\"worked__math\">백분율 불확도 = 0.02 ÷ 0.11 × 100 = 18.2 %</div><p>약 <strong>18 %</strong>예요. 줄어드는 질량이 작아서 값이 커요. 그래서 기체 주사기(또는 0.001 g까지 읽는 저울)가 더 나은 선택이에요.</p>",
    },

    // ── lab-rates-q011 · short · challenge · SL · Reactivity 2.2.1 · 2 marks
    "lab-rates-q011": {
      // EN: <p>A student repeats the thiosulfate clock reaction at 50 °C and the cross disappears after 6.2 s. Give one reason why this time is less reliable than one measured at 20 °C, and suggest one improvement that addresses your reason.</p>
      stem: "<p>한 학생이 싸이오황산 나트륨 시계 반응을 50 °C에서 반복했더니 십자 표시가 6.2 s 뒤에 사라졌어요. 이 시간이 20 °C에서 잰 시간보다 덜 믿을 만한 이유를 한 가지 들고 (give), 그 이유를 해결하는 개선 방법을 한 가지 제안하시오 (suggest).</p>",
      hints: [
        // EN: At short times a fixed error of about 0.5 s is a large percentage. What could you change so the time is longer, or measured automatically?
        "짧은 시간에서는 약 0.5 s의 일정한 오차도 큰 백분율이에요. 시간이 더 길어지거나 자동으로 측정되게 하려면 무엇을 바꿀 수 있을까요?",
      ],
      // EN: <p>Starting and stopping the stopwatch by hand, and judging when the cross vanishes, gives an error of a few tenths of a second, which is a large percentage of a short time. Use a lower concentration of thiosulfate so the time is longer, or use a light sensor and data logger.</p>
      answer: "<p>초시계를 손으로 시작하고 멈추는 것과 십자 표시가 사라지는 때를 판단하는 것은 몇 십분의 1초의 오차를 만들고, 이는 짧은 시간에서 큰 백분율이에요. 시간이 더 길어지도록 싸이오황산 나트륨의 농도를 낮추거나, 광센서와 데이터 로거를 써요.</p>",
      markscheme: [
        // EN: A valid reason, for example: the reaction time of the person (or judging the end point) is a large percentage of a short time; or the mixture cools during the run so the temperature is lower than stated. Accept either, but not just “human error”.
        "타당한 이유. 예: 사람의 반응 시간(또는 끝점 판단)이 짧은 시간에서 큰 백분율이다. 또는 실험 중에 혼합물이 식어서 온도가 적힌 값보다 낮다. 둘 중 하나를 인정하되 “사람의 실수”만 쓴 것은 인정하지 않는다.",
        // EN: An improvement that fixes that reason, for example: lower the concentration so that the time is longer; use a light sensor or data logger; insulate the flask, or use the mean of the starting and final temperatures.
        "그 이유를 해결하는 개선 방법. 예: 시간이 더 길어지도록 농도를 낮춘다. 광센서나 데이터 로거를 쓴다. 플라스크를 단열하거나 처음과 나중 온도의 평균을 쓴다.",
      ],
    },

    // ── lab-rates-q012 · mcq · exam · AHL · Reactivity 2.2.9 · 1 mark
    "lab-rates-q012": {
      // EN: <p>In a thiosulfate clock experiment the total volume is kept at 50.0 <span class="unit">cm3</span> by adding water, and the rate is taken as 1/<i>t</i>.</p><div class="table-scroll"><table class="data"><caption>Disappearing cross at 20 °C</caption><thead><tr><th scope="col" class="num">Volume of 0.100 mol dm<sup>−3</sup> Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub> / cm<sup>3</sup></th><th scope="col" class="num">Time, t / s</th></tr></thead><tbody><tr><td class="num">20.0</td><td class="num">150</td></tr><tr><td class="num">40.0</td><td class="num">75</td></tr></tbody></table></div><p>What is the order of reaction with respect to thiosulfate?</p>
      stem: "<p>싸이오황산 나트륨 시계 실험에서 물을 더해 전체 부피를 50.0 <span class=\"unit\">cm3</span>로 유지하고, 속도는 1/<i>t</i>로 해요.</p><div class=\"table-scroll\"><table class=\"data\"><caption>20 °C에서 사라지는 십자 표시</caption><thead><tr><th scope=\"col\" class=\"num\">0.100 mol dm<sup>−3</sup> Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub>의 부피 / cm<sup>3</sup></th><th scope=\"col\" class=\"num\">시간, t / s</th></tr></thead><tbody><tr><td class=\"num\">20.0</td><td class=\"num\">150</td></tr><tr><td class=\"num\">40.0</td><td class=\"num\">75</td></tr></tbody></table></div><p>싸이오황산 나트륨에 대한 반응 차수는 얼마일까요?</p>",
      options: [
        // EN: Zero
        "0차",
        // EN: Second
        "2차",
        // EN: First
        "1차",
        // EN: It cannot be deduced without the balanced equation.
        "균형 맞춘 반응식 없이는 구할 수 없다.",
      ],
      hints: [
        // EN: Doubling the volume doubles the concentration. How many times faster is the reaction if the time halves?
        "부피를 2배로 하면 농도가 2배가 돼요. 시간이 반이 되면 반응은 몇 배 빨라질까요?",
      ],
      // EN: <p>Concentration × 2 (20.0 to 40.0 <span class="unit">cm3</span> in the same total volume). Rate ∝ 1/<i>t</i>, so rate = (1 ÷ 75) ÷ (1 ÷ 150) = 2 times faster. 2<sup><i>n</i></sup> = 2, so <i>n</i> = 1: <strong>first order</strong>.</p>
      solution: "<p>농도 × 2 (전체 부피가 같을 때 20.0에서 40.0 <span class=\"unit\">cm3</span>). 속도 ∝ 1/<i>t</i>이므로 속도 = (1 ÷ 75) ÷ (1 ÷ 150) = 2배 빨라져요. 2<sup><i>n</i></sup> = 2이므로 <i>n</i> = 1: <strong>1차</strong>예요.</p>",
      misconception: {
        // EN (option A): Zero order would mean the rate does not change when the concentration doubles. Here the time halves, so the rate doubles.
        "0": "0차라면 농도를 2배로 해도 속도가 변하지 않아야 해요. 여기서는 시간이 반으로 줄었으므로 속도는 2배예요.",
        // EN (option B): Second order would give four times the rate when the concentration doubles. The time would fall to a quarter.
        "1": "2차라면 농도를 2배로 할 때 속도가 4배가 돼요. 그러면 시간은 4분의 1로 줄어요.",
        // EN (option D): Orders are found from experimental data, as here, not from the coefficients in the balanced equation.
        "3": "차수는 균형 맞춘 반응식의 계수가 아니라, 여기서처럼 실험 자료로 구해요.",
      },
    },

    // ── lab-rates-q013 · numeric · exam · AHL · Reactivity 2.2.13 · 3 marks
    "lab-rates-q013": {
      // EN: <p>A graph of ln(1/<i>t</i>) against 1/<i>T</i> for a clock reaction is a straight line. Two points on the line are (3.10 × 10<sup>−3</sup> <span class="unit">K-1</span>, −2.40) and (3.40 × 10<sup>−3</sup> <span class="unit">K-1</span>, −4.20). Calculate the activation energy, in <span class="unit">kJ mol-1</span>. <i>R</i> = 8.31 <span class="unit">J K-1 mol-1</span>.</p>
      stem: "<p>시계 반응에서 ln(1/<i>t</i>)를 1/<i>T</i>에 대해 그린 그래프는 직선이에요. 선 위의 두 점은 (3.10 × 10<sup>−3</sup> <span class=\"unit\">K-1</span>, −2.40)과 (3.40 × 10<sup>−3</sup> <span class=\"unit\">K-1</span>, −4.20)이에요. 활성화 에너지를 <span class=\"unit\">kJ mol-1</span> 단위로 계산하시오 (calculate). <i>R</i> = 8.31 <span class=\"unit\">J K-1 mol-1</span>.</p>",
      hints: [
        // EN: The gradient of a graph of ln <i>k</i> (or ln(1/<i>t</i>)) against 1/<i>T</i> is −<i>E</i><sub>a</sub>/<i>R</i>.
        "ln <i>k</i>(또는 ln(1/<i>t</i>))를 1/<i>T</i>에 대해 그린 그래프의 기울기는 −<i>E</i><sub>a</sub>/<i>R</i>이에요.",
        // EN: Gradient = Δy ÷ Δx. Then <i>E</i><sub>a</sub> = −gradient × <i>R</i>, in J mol⁻¹. Divide by 1000.
        "기울기 = Δy ÷ Δx. 그다음 <i>E</i><sub>a</sub> = −기울기 × <i>R</i>이고 단위는 J mol⁻¹이에요. 1000으로 나누세요.",
      ],
      // EN: <div class="worked__math">gradient = (−4.20 − (−2.40)) ÷ (3.40 × 10<sup>−3</sup> − 3.10 × 10<sup>−3</sup>) = −1.80 ÷ 3.0 × 10<sup>−4</sup> = −6.00 × 10<sup>3</sup> K</div><div class="worked__math"><i>E</i><sub>a</sub> = 6.00 × 10<sup>3</sup> × 8.31 = 4.99 × 10<sup>4</sup> <span class="unit">J mol-1</span> = 49.9 <span class="unit">kJ mol-1</span></div><p><strong>49.9 <span class="unit">kJ mol-1</span></strong>. The activation energy is positive.</p>
      solution: "<div class=\"worked__math\">기울기 = (−4.20 − (−2.40)) ÷ (3.40 × 10<sup>−3</sup> − 3.10 × 10<sup>−3</sup>) = −1.80 ÷ 3.0 × 10<sup>−4</sup> = −6.00 × 10<sup>3</sup> K</div><div class=\"worked__math\"><i>E</i><sub>a</sub> = 6.00 × 10<sup>3</sup> × 8.31 = 4.99 × 10<sup>4</sup> <span class=\"unit\">J mol-1</span> = 49.9 <span class=\"unit\">kJ mol-1</span></div><p><strong>49.9 <span class=\"unit\">kJ mol-1</span></strong>. 활성화 에너지는 양수예요.</p>",
    },

    // ── lab-rates-q014 · mcq · challenge · AHL · Reactivity 2.2.12 · 1 mark
    "lab-rates-q014": {
      // EN: <p>A student plots ln(1/<i>t</i>) against 1/<i>T</i> for a clock reaction and gets a straight line with a gradient of −6.0 × 10<sup>3</sup> K. Which change to the reaction would make the gradient less steep (a smaller size)?</p>
      stem: "<p>한 학생이 시계 반응에서 ln(1/<i>t</i>)를 1/<i>T</i>에 대해 그려 기울기가 −6.0 × 10<sup>3</sup> K인 직선을 얻었어요. 반응을 어떻게 바꾸면 기울기가 덜 가팔라질까요(크기가 작아질까요)?</p>",
      options: [
        // EN: Adding a catalyst that lowers the activation energy.
        "활성화 에너지를 낮추는 촉매를 넣는다.",
        // EN: Using a higher concentration of one reactant.
        "반응물 하나의 농도를 높인다.",
        // EN: Measuring the temperature in °C instead of kelvin.
        "온도를 켈빈 대신 °C로 측정한다.",
        // EN: Taking the readings over a wider range of temperature.
        "더 넓은 온도 범위에서 측정값을 얻는다.",
      ],
      hints: [
        // EN: The gradient is −Eₐ/R. Which change alters Eₐ?
        "기울기는 −Eₐ/R이에요. 어떤 변화가 Eₐ를 바꿀까요?",
      ],
      // EN: <p>The gradient is −<i>E</i><sub>a</sub>/<i>R</i>. Only a change in the activation energy changes the gradient. A catalyst provides a pathway with a lower <i>E</i><sub>a</sub>, so the size of the gradient falls. Changing a concentration shifts the line up or down (the constant term) but not its gradient.</p>
      solution: "<p>기울기는 −<i>E</i><sub>a</sub>/<i>R</i>이에요. 활성화 에너지가 바뀔 때만 기울기가 바뀌어요. 촉매는 <i>E</i><sub>a</sub>가 더 낮은 경로를 제공하므로 기울기의 크기가 작아져요. 농도를 바꾸면 직선이 위나 아래로 이동할 뿐(상수항) 기울기는 바뀌지 않아요.</p>",
      misconception: {
        // EN (option B): A higher concentration changes the rate at every temperature by the same factor. It shifts the line up, but the gradient, −Eₐ/R, is unchanged.
        "1": "농도가 높으면 모든 온도에서 속도가 같은 배수로 변해요. 직선은 위로 이동하지만 기울기 −Eₐ/R은 그대로예요.",
        // EN (option C): The Arrhenius equation needs kelvin. Using °C gives a curve, not a line, and does not change the activation energy.
        "2": "아레니우스 식에는 켈빈이 필요해요. °C를 쓰면 직선이 아니라 곡선이 나오며, 활성화 에너지는 달라지지 않아요.",
        // EN (option D): A wider range gives a more reliable gradient, but the gradient of the true line is still −Eₐ/R.
        "3": "범위가 넓으면 기울기가 더 믿을 만해지지만, 실제 직선의 기울기는 여전히 −Eₐ/R이에요.",
      },
    },

  }
});
