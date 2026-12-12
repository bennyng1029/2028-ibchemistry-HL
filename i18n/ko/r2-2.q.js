/* r2-2 — ko question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ko', 'r2-2', {
  questions: {

    // ── r2-2-q001 · mcq · foundation · SL · Reactivity 2.2.1 · 1 mark
    "r2-2-q001": {
      // EN: <p>Which statement defines the <strong>rate of a reaction</strong>?</p>
      stem: "<p><strong>반응 속도</strong>를 옳게 정의한 것은 어느 것인가요?</p>",
      options: [
        // EN: The change in concentration of a particular reactant or product per unit time.
        "특정 반응물 또는 생성물의 농도가 단위 시간당 변하는 양.",
        // EN: The time taken for the reaction to finish.
        "반응이 끝날 때까지 걸리는 시간.",
        // EN: The change in the amount of product formed during the reaction.
        "반응하는 동안 생성된 생성물의 양의 변화.",
        // EN: The minimum energy that colliding particles need to react.
        "충돌하는 입자가 반응하려면 필요한 최소 에너지.",
      ],
      hints: [
        // EN: A rate in everyday life is “how much per second”. What changes in a reaction?
        "일상에서 속도는 “1초에 얼마나”예요. 반응에서는 무엇이 변할까요?",
        // EN: The guide uses concentration of a reactant or product.
        "교과과정에서는 반응물이나 생성물의 농도를 써요.",
      ],
      // EN: <p>Rate of reaction = change in concentration of a reactant or product ÷ time taken. Its usual unit is <span class="unit">mol dm-3 s-1</span>.</p>
      solution: "<p>반응 속도 = 반응물 또는 생성물의 농도 변화 ÷ 걸린 시간. 보통 쓰는 단위는 <span class=\"unit\">mol dm-3 s-1</span>이에요.</p>",
      misconception: {
        // EN (option B): A time is not a rate. A longer time means a slower reaction, so time is related to 1 / rate, but the rate itself is a change per unit time.
        "1": "시간은 속도가 아니에요. 시간이 길수록 반응이 느리므로 시간은 1 / 속도와 관련이 있지만, 속도 자체는 단위 시간당 변화량이에요.",
        // EN (option C): This misses “per unit time”. The same change could happen in one second or in one week. Rate always divides by time.
        "2": "“단위 시간당”이 빠져 있어요. 같은 변화가 1초에 일어날 수도, 일주일에 일어날 수도 있어요. 속도는 항상 시간으로 나눠요.",
        // EN (option D): That is the activation energy, Ea. It helps to explain the rate but it is not the rate.
        "3": "이것은 활성화 에너지 Ea예요. 속도를 설명하는 데 도움이 되지만 속도 자체는 아니에요.",
      },
    },

    // ── r2-2-q002 · mcq · foundation · SL · Reactivity 2.2.1 · 1 mark
    "r2-2-q002": {
      // EN: <p>Concentration is measured in <span class="unit">mol dm-3</span> and time in <span class="unit">s</span>. What is the unit of rate of reaction?</p>
      stem: "<p>농도는 <span class=\"unit\">mol dm-3</span>, 시간은 <span class=\"unit\">s</span>로 재요. 반응 속도의 단위는 무엇인가요?</p>",
      options: [
        // EN: <span class="unit">mol dm-3 s-1</span>
        "<span class=\"unit\">mol dm-3 s-1</span>",
        // EN: <span class="unit">mol dm-3</span>
        "<span class=\"unit\">mol dm-3</span>",
        // EN: <span class="unit">mol-1 dm3 s</span>
        "<span class=\"unit\">mol-1 dm3 s</span>",
        // EN: <span class="unit">mol dm-3 s</span>
        "<span class=\"unit\">mol dm-3 s</span>",
      ],
      hints: [
        // EN: Rate = Δ(concentration) ÷ Δ(time).
        "속도 = Δ(농도) ÷ Δ(시간).",
        // EN: Divide the units in the same way.
        "단위도 같은 방식으로 나눠요.",
      ],
      // EN: <p>Rate = Δ[ ] / Δ<i>t</i>, so the unit is <span class="unit">mol dm-3</span> ÷ <span class="unit">s</span> = <span class="unit">mol dm-3 s-1</span>.</p>
      solution: "<p>속도 = Δ[ ] / Δ<i>t</i>이므로 단위는 <span class=\"unit\">mol dm-3</span> ÷ <span class=\"unit\">s</span> = <span class=\"unit\">mol dm-3 s-1</span>이에요.</p>",
      misconception: {
        // EN (option B): This is the unit of concentration. A rate is a concentration divided by a time, so it needs s<sup>−1</sup>.
        "1": "이것은 농도의 단위예요. 속도는 농도를 시간으로 나눈 것이므로 s<sup>−1</sup>이 필요해요.",
        // EN (option C): This is the unit of time ÷ concentration: the ratio is upside down.
        "2": "이것은 시간 ÷ 농도의 단위예요. 비가 거꾸로 되어 있어요.",
        // EN (option D): This is concentration × time. Rate divides by time, so the power of s is −1.
        "3": "이것은 농도 × 시간이에요. 속도는 시간으로 나누므로 s의 지수는 −1이에요.",
      },
    },

    // ── r2-2-q003 · numeric · foundation · SL · Reactivity 2.2.1 · 1 mark
    "r2-2-q003": {
      // EN: <p>In a reaction in solution, the concentration of a reactant falls from 0.160 <span class="unit">mol dm-3</span> to 0.112 <span class="unit">mol dm-3</span> in the first 50.0 <span class="unit">s</span>.</p><p>Calculate the average rate of reaction over this time, in <span class="unit">mol dm-3 s-1</span>.</p>
      stem: "<p>용액에서 일어나는 어떤 반응에서 처음 50.0 <span class=\"unit\">s</span> 동안 반응물의 농도가 0.160 <span class=\"unit\">mol dm-3</span>에서 0.112 <span class=\"unit\">mol dm-3</span>으로 줄어요.</p><p>이 시간 동안의 평균 반응 속도를 <span class=\"unit\">mol dm-3 s-1</span> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: Find the change in concentration first. Ignore the minus sign: a rate is given as a positive value.
        "먼저 농도의 변화를 구해요. 음의 부호는 무시해요. 속도는 양수로 나타내요.",
        // EN: Divide the change by 50.0 s.
        "변화량을 50.0 s로 나눠요.",
      ],
      // EN: <div class="worked__math">Δ[reactant] = 0.160 − 0.112 = 0.048 <span class="unit">mol dm-3</span></div><div class="worked__math">average rate = 0.048 <span class="unit">mol dm-3</span> / 50.0 <span class="unit">s</span> = <b>9.6 × 10<sup>−4</sup> <span class="unit">mol dm-3 s-1</span></b></div>
      solution: "<div class=\"worked__math\">Δ[반응물] = 0.160 − 0.112 = 0.048 <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">평균 속도 = 0.048 <span class=\"unit\">mol dm-3</span> / 50.0 <span class=\"unit\">s</span> = <b>9.6 × 10<sup>−4</sup> <span class=\"unit\">mol dm-3 s-1</span></b></div>",
    },

    // ── r2-2-q004 · multi · foundation · SL · Reactivity 2.2.1 · 1 mark
    "r2-2-q004": {
      // EN: <p>Marble chips react with dilute hydrochloric acid in an open conical flask:</p><p><span class="chem">CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)</span></p><p>Which measurements could be used to follow the rate of this reaction? Select <strong>all</strong> that apply.</p>
      stem: "<p>대리석 조각이 열린 삼각 플라스크에서 묽은 염산과 반응해요.</p><p><span class=\"chem\">CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)</span></p><p>이 반응의 속도를 추적하는 데 쓸 수 있는 측정을 <strong>모두</strong> 고르시오.</p>",
      options: [
        // EN: The mass of the flask and its contents, read on a balance at regular times.
        "저울로 일정한 시간마다 읽은, 플라스크와 내용물의 질량.",
        // EN: The volume of gas collected in a gas syringe at regular times.
        "일정한 시간마다 기체 주사기에 모인 기체의 부피.",
        // EN: The pH of the solution at regular times.
        "일정한 시간마다 잰 용액의 pH.",
        // EN: The absorbance of the solution in a colorimeter at regular times.
        "일정한 시간마다 비색계로 잰 용액의 흡광도.",
      ],
      hints: [
        // EN: A property can be used only if it changes as the reaction goes on.
        "반응이 진행되면서 변하는 성질만 쓸 수 있어요.",
        // EN: Which substances leave the flask, and which are used up? Is anything coloured?
        "플라스크에서 나가는 물질은 무엇이고 소모되는 물질은 무엇일까요? 색이 있는 물질이 있나요?",
      ],
      // EN: <p>Carbon dioxide escapes, so the mass falls (balance) and the gas can be collected (syringe). Acid is used up, so the pH rises. No species is coloured, so colorimetry does not work for this reaction.</p>
      solution: "<p>이산화 탄소가 빠져나가므로 질량이 줄고(저울), 기체를 모을 수도 있어요(주사기). 산이 소모되므로 pH가 올라가요. 색이 있는 화학종이 없으므로 이 반응에는 비색법이 맞지 않아요.</p>",
      misconception: {
        // EN (option D): A colorimeter needs a coloured reactant or product. Every substance here is colourless, so the absorbance does not change.
        "3": "비색계는 색이 있는 반응물이나 생성물이 필요해요. 여기서는 모든 물질이 무색이므로 흡광도가 변하지 않아요.",
      },
    },

    // ── r2-2-q005 · numeric · exam · SL · Reactivity 2.2.1 · 2 marks
    "r2-2-q005": {
      // EN: <p>A student plots the volume of oxygen collected against time for the decomposition of hydrogen peroxide. A tangent drawn to the curve at <i>t</i> = 40 <span class="unit">s</span> passes through the points (0 <span class="unit">s</span>, 14 <span class="unit">cm3</span>) and (100 <span class="unit">s</span>, 79 <span class="unit">cm3</span>).</p><p>Calculate the rate of reaction at 40 <span class="unit">s</span>, in <span class="unit">cm3 s-1</span>.</p>
      stem: "<p>한 학생이 과산화 수소의 분해에서 모은 산소의 부피를 시간에 대해 그려요. <i>t</i> = 40 <span class=\"unit\">s</span>에서 곡선에 그은 접선이 (0 <span class=\"unit\">s</span>, 14 <span class=\"unit\">cm3</span>)과 (100 <span class=\"unit\">s</span>, 79 <span class=\"unit\">cm3</span>)을 지나요.</p><p>40 <span class=\"unit\">s</span>에서의 반응 속도를 <span class=\"unit\">cm3 s-1</span> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: The rate at an instant is the gradient of the tangent at that time.
        "한 순간의 속도는 그 시각에서 접선의 기울기예요.",
        // EN: Gradient = change in volume ÷ change in time, using the two points on the tangent (not points on the curve).
        "기울기 = 부피 변화 ÷ 시간 변화예요. 접선 위의 두 점을 써요(곡선 위의 점이 아니에요).",
      ],
      // EN: <div class="worked__math">gradient = (79 − 14) <span class="unit">cm3</span> / (100 − 0) <span class="unit">s</span></div><div class="worked__math">rate at 40 s = 65 / 100 = <b>0.65 <span class="unit">cm3 s-1</span></b></div><p>Markschemes accept a range for a gradient read from a sketch, but the unit is required when it is asked for.</p>
      solution: "<div class=\"worked__math\">기울기 = (79 − 14) <span class=\"unit\">cm3</span> / (100 − 0) <span class=\"unit\">s</span></div><div class=\"worked__math\">40 s에서의 속도 = 65 / 100 = <b>0.65 <span class=\"unit\">cm3 s-1</span></b></div><p>스케치에서 읽은 기울기는 채점 기준에서 어느 정도 범위를 인정하지만, 단위를 물으면 단위는 꼭 써야 해요.</p>",
    },

    // ── r2-2-q006 · mcq · exam · SL · Reactivity 2.2.1 · 1 mark
    "r2-2-q006": {
      // EN: <p>A graph shows the mass lost from a flask against time during a reaction. How is the <strong>initial rate</strong> found from the graph?</p>
      stem: "<p>그래프에 반응 중 플라스크에서 줄어든 질량이 시간에 대해 나와 있어요. 그래프에서 <strong>초기 속도</strong>는 어떻게 구하나요?</p>",
      options: [
        // EN: The gradient of a tangent drawn to the curve at <i>t</i> = 0.
        "<i>t</i> = 0에서 곡선에 그은 접선의 기울기.",
        // EN: Total mass lost ÷ total time for the reaction.
        "줄어든 전체 질량 ÷ 반응의 전체 시간.",
        // EN: The mass lost when the curve becomes horizontal.
        "곡선이 수평이 될 때 줄어든 질량.",
        // EN: The mass lost at the first reading ÷ the time of the first reading.
        "첫 번째 측정값에서 줄어든 질량 ÷ 첫 번째 측정 시간.",
      ],
      hints: [
        // EN: The rate at one instant is a gradient at one point.
        "한 순간의 속도는 한 점에서의 기울기예요.",
        // EN: Which line touches the curve at exactly t = 0?
        "정확히 t = 0에서 곡선에 닿는 선은 어느 것일까요?",
      ],
      // EN: <p>Draw a tangent to the curve at <i>t</i> = 0 and calculate its gradient. That is the initial rate, here in <span class="unit">g s-1</span>.</p>
      solution: "<p><i>t</i> = 0에서 곡선에 접선을 그어 그 기울기를 계산해요. 그것이 초기 속도이고, 여기서는 <span class=\"unit\">g s-1</span> 단위예요.</p>",
      misconception: {
        // EN (option B): This is the average rate over the whole reaction. The reaction slows down, so the average is much lower than the starting rate.
        "1": "이것은 반응 전체의 평균 속도예요. 반응은 점점 느려지므로 평균은 처음 속도보다 훨씬 낮아요.",
        // EN (option C): This is the final reading. It tells you how much product formed (set by the limiting reactant), not how fast.
        "2": "이것은 마지막 측정값이에요. 얼마나 빠른지가 아니라 생성물이 얼마나 생겼는지(한계 반응물이 정해요)를 알려 줘요.",
        // EN (option D): This is an average over the first interval. The rate is already falling during that time, so it underestimates the initial rate; the tangent at t = 0 does not.
        "3": "이것은 첫 구간의 평균이에요. 그 시간 동안에도 이미 속도가 줄고 있으므로 초기 속도보다 낮게 나와요. t = 0에서의 접선은 그렇지 않아요.",
      },
    },

    // ── r2-2-q007 · numeric · exam · SL · Reactivity 2.2.1 · 2 marks
    "r2-2-q007": {
      // EN: <p>Bromate(V) ions react with bromide ions in acid:</p><p><span class="chem">BrO3^- (aq) + 5Br^- (aq) + 6H^+ (aq) -> 3Br2(aq) + 3H2O(l)</span></p><p>At one moment the concentration of <span class="chem">BrO3^-</span> is falling at 2.4 × 10<sup>−5</sup> <span class="unit">mol dm-3 s-1</span>. Calculate the rate at which the concentration of bromine is increasing, in <span class="unit">mol dm-3 s-1</span>.</p>
      stem: "<p>브로민산 이온이 산성 용액에서 브로민화 이온과 반응해요.</p><p><span class=\"chem\">BrO3^- (aq) + 5Br^- (aq) + 6H^+ (aq) -> 3Br2(aq) + 3H2O(l)</span></p><p>어느 순간 <span class=\"chem\">BrO3^-</span>의 농도가 2.4 × 10<sup>−5</sup> <span class=\"unit\">mol dm-3 s-1</span>의 속도로 줄고 있어요. 브로민의 농도가 늘어나는 속도를 <span class=\"unit\">mol dm-3 s-1</span> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: Use the mole ratio in the equation: 1 <span class="chem">BrO3^-</span> gives 3 <span class="chem">Br2</span>.
        "반응식의 몰비를 써요. <span class=\"chem\">BrO3^-</span> 1개가 <span class=\"chem\">Br2</span> 3개를 만들어요.",
        // EN: Br<sub>2</sub> forms three times as fast as <span class="chem">BrO3^-</span> is used up.
        "Br<sub>2</sub>는 <span class=\"chem\">BrO3^-</span>가 소모되는 속도의 세 배로 생겨요.",
      ],
      // EN: <div class="worked__math">rate of formation of Br<sub>2</sub> = 3 × 2.4 × 10<sup>−5</sup></div><div class="worked__math">= <b>7.2 × 10<sup>−5</sup> <span class="unit">mol dm-3 s-1</span></b></div><p>This is why a rate is always stated for a <em>particular</em> reactant or product.</p>
      solution: "<div class=\"worked__math\">Br<sub>2</sub>가 생기는 속도 = 3 × 2.4 × 10<sup>−5</sup></div><div class=\"worked__math\">= <b>7.2 × 10<sup>−5</sup> <span class=\"unit\">mol dm-3 s-1</span></b></div><p>그래서 속도는 항상 <em>특정</em> 반응물이나 생성물에 대해 말해야 해요.</p>",
    },

    // ── r2-2-q008 · order · exam · SL · Reactivity 2.2.1 · 2 marks
    "r2-2-q008": {
      // EN: <p>Put these steps in order to find the rate of reaction at a chosen time from a table of volume–time data.</p>
      stem: "<p>부피-시간 자료표에서 정한 시각의 반응 속도를 구하는 단계들을 순서대로 놓으시오.</p>",
      options: [
        // EN: Plot volume against time and draw a smooth curve of best fit.
        "부피를 시간에 대해 그리고 매끄러운 최적 곡선을 그린다.",
        // EN: Mark the point on the curve at the chosen time.
        "정한 시각에 해당하는 곡선 위의 점을 표시한다.",
        // EN: Draw a straight line that touches the curve at that point and follows its direction.
        "그 점에서 곡선에 닿고 곡선의 방향을 따르는 직선을 그린다.",
        // EN: Read the coordinates of two points far apart on the straight line.
        "직선 위에서 멀리 떨어진 두 점의 좌표를 읽는다.",
        // EN: Divide the change in volume by the change in time and give the unit.
        "부피 변화를 시간 변화로 나누고 단위를 쓴다.",
      ],
      hints: [
        // EN: You cannot draw a tangent until there is a curve.
        "곡선이 있어야 접선을 그릴 수 있어요.",
        // EN: Points far apart on the line make the gradient more precise.
        "직선 위에서 멀리 떨어진 점을 쓰면 기울기가 더 정밀해져요.",
      ],
      // EN: <p>Curve of best fit → point at the chosen time → tangent → two well-separated points on the tangent → gradient = Δ<i>V</i> / Δ<i>t</i> in <span class="unit">cm3 s-1</span>.</p>
      solution: "<p>최적 곡선 → 정한 시각의 점 → 접선 → 접선 위에서 충분히 떨어진 두 점 → 기울기 = Δ<i>V</i> / Δ<i>t</i>, 단위는 <span class=\"unit\">cm3 s-1</span>.</p>",
    },

    // ── r2-2-q009 · short · exam · SL · Reactivity 2.2.1 · 2 marks
    "r2-2-q009": {
      // EN: <p>A student adds marble chips to acid in a conical flask, then puts in the bung that leads to a gas syringe and starts the timer.</p><p>Identify one source of systematic error in this method and state its effect on the measured initial rate.</p>
      stem: "<p>한 학생이 삼각 플라스크의 산에 대리석 조각을 넣고, 기체 주사기로 이어지는 마개를 끼운 뒤 타이머를 시작해요.</p><p>이 방법에서 계통 오차의 원인 하나를 찾고 (identify), 그것이 측정한 초기 속도에 미치는 영향을 쓰시오 (state).</p>",
      hints: [
        // EN: Systematic errors push every reading the same way.
        "계통 오차는 모든 측정값을 같은 방향으로 밀어요.",
        // EN: Think about the gas made in the first few seconds.
        "처음 몇 초 동안 생기는 기체를 생각해 보세요.",
      ],
      // EN: <p>Gas made before the bung goes in is never collected, so every volume reading is too small and the initial gradient is too shallow. Improvement: put the chips in a small tube inside the flask, seal it, then tip the flask to start the reaction.</p>
      solution: "<p>마개를 끼우기 전에 생긴 기체는 모이지 않으므로 모든 부피 측정값이 너무 작고 초기 기울기가 너무 완만해져요. 개선 방법: 대리석 조각을 플라스크 안의 작은 관에 넣고 마개를 막은 뒤, 플라스크를 기울여 반응을 시작해요.</p>",
      // EN: <p>Some carbon dioxide escapes before the bung is in place (or some carbon dioxide dissolves in the water), so less gas is recorded at each time and the measured initial rate is too low.</p>
      answer: "<p>마개를 끼우기 전에 이산화 탄소 일부가 빠져나가거나(또는 이산화 탄소 일부가 물에 녹아서), 각 시각에 기록되는 기체가 더 적어지고 측정한 초기 속도가 실제보다 낮아요.</p>",
      markscheme: [
        // EN: A valid systematic error: gas lost before the bung is inserted / CO₂ dissolves in the solution / delay in starting the timer.
        "타당한 계통 오차: 마개를 끼우기 전에 기체가 손실됨 / CO₂가 용액에 녹음 / 타이머 시작이 늦음.",
        // EN: Correct direction of the effect: the volumes recorded are too small, so the measured initial rate is lower than the true value.
        "영향의 방향이 옳음: 기록된 부피가 너무 작아서 측정한 초기 속도가 참값보다 낮음.",
      ],
    },

    // ── r2-2-q010 · mcq · foundation · SL · Reactivity 2.2.2 · 1 mark
    "r2-2-q010": {
      // EN: <p>According to collision theory, which collisions between reactant particles lead to a reaction?</p>
      stem: "<p>충돌 이론에 따르면 반응물 입자 사이의 어떤 충돌이 반응으로 이어지나요?</p>",
      options: [
        // EN: Collisions with energy equal to or greater than the activation energy and the correct orientation.
        "에너지가 활성화 에너지 이상이고 방향이 알맞은 충돌.",
        // EN: Every collision.
        "모든 충돌.",
        // EN: Collisions with energy equal to or greater than the activation energy.
        "에너지가 활성화 에너지 이상인 충돌.",
        // EN: Collisions with the correct orientation.
        "방향이 알맞은 충돌.",
      ],
      hints: [
        // EN: There are two conditions.
        "조건이 두 가지 있어요.",
      ],
      // EN: <p>A successful collision has <b>both</b> energy ≥ Ea <b>and</b> the proper orientation (collision geometry).</p>
      solution: "<p>성공적인 충돌은 에너지 ≥ Ea <b>이고</b> 방향(충돌 기하)이 알맞은 충돌이에요. 두 조건을 <b>모두</b> 만족해야 해요.</p>",
      misconception: {
        // EN (option B): In a gas at room temperature there are billions of collisions per second for each particle. If all of them worked, every reaction would be over almost at once.
        "1": "실온의 기체에서는 입자 하나가 1초에 수십억 번 충돌해요. 모두 반응으로 이어진다면 모든 반응이 거의 순식간에 끝날 거예요.",
        // EN (option C): Energy is needed, but a fast collision at the wrong end of a molecule still does not break and make the right bonds.
        "2": "에너지가 필요하지만, 분자의 엉뚱한 쪽에 빠르게 부딪쳐도 알맞은 결합이 끊어지거나 만들어지지 않아요.",
        // EN (option D): Orientation is needed, but a gentle collision with the right geometry does not have enough energy to break bonds.
        "3": "방향이 알맞아야 하지만, 방향이 맞아도 약하게 부딪치면 결합을 끊을 에너지가 부족해요.",
      },
    },

    // ── r2-2-q011 · mcq · foundation · SL · Reactivity 2.2.2 · 1 mark
    "r2-2-q011": {
      // EN: <p>Which change doubles the average kinetic energy of the particles in a sample of gas?</p>
      stem: "<p>기체 시료 입자의 평균 운동 에너지를 두 배로 만드는 변화는 어느 것인가요?</p>",
      options: [
        // EN: Heating it from 20 °C to 40 °C.
        "20 °C에서 40 °C로 가열한다.",
        // EN: Doubling the pressure at constant temperature.
        "온도를 일정하게 두고 압력을 두 배로 한다.",
        // EN: Heating it from 200 K to 400 K.
        "200 K에서 400 K로 가열한다.",
        // EN: Heating it from 100 °C to 200 °C.
        "100 °C에서 200 °C로 가열한다.",
      ],
      hints: [
        // EN: Kinetic energy is proportional to absolute temperature.
        "운동 에너지는 절대 온도에 비례해요.",
        // EN: Convert each option to kelvin.
        "각 보기를 켈빈으로 바꿔 보세요.",
      ],
      // EN: <p>Average kinetic energy ∝ <i>T</i> in kelvin. Only 200 K → 400 K doubles <i>T</i>.</p>
      solution: "<p>평균 운동 에너지 ∝ 켈빈 <i>T</i>예요. 200 K → 400 K만 <i>T</i>를 두 배로 만들어요.</p>",
      misconception: {
        // EN (option A): Average kinetic energy is proportional to the temperature in kelvin. 20 °C to 40 °C is 293 K to 313 K, an increase of only about 7 %.
        "0": "평균 운동 에너지는 켈빈 온도에 비례해요. 20 °C에서 40 °C는 293 K에서 313 K로, 약 7 % 늘 뿐이에요.",
        // EN (option B): At constant temperature the average kinetic energy is unchanged. More pressure means the particles are closer together, not faster.
        "1": "온도가 일정하면 평균 운동 에너지는 변하지 않아요. 압력이 높다는 것은 입자가 더 가까이 있다는 뜻이지 더 빠르다는 뜻이 아니에요.",
        // EN (option D): In kelvin this is 373 K to 473 K, about 27 % more, not double. Always convert to kelvin.
        "3": "켈빈으로 바꾸면 373 K에서 473 K로, 약 27 % 늘어요. 두 배가 아니에요. 항상 켈빈으로 바꾸세요.",
      },
    },

    // ── r2-2-q012 · numeric · exam · SL · Reactivity 2.2.2 · 2 marks
    "r2-2-q012": {
      // EN: <p>A gas is at 25.0 °C. To what temperature, in °C, must it be heated to double the average kinetic energy of its particles?</p>
      stem: "<p>기체가 25.0 °C예요. 입자의 평균 운동 에너지를 두 배로 만들려면 몇 °C까지 가열해야 하나요?</p>",
      hints: [
        // EN: Convert 25.0 °C to kelvin by adding 273.15.
        "25.0 °C에 273.15를 더해 켈빈으로 바꿔요.",
        // EN: Double the kelvin temperature, then convert back to °C.
        "켈빈 온도를 두 배로 한 뒤 다시 °C로 바꿔요.",
      ],
      // EN: <div class="worked__math"><i>T</i> = 25.0 + 273.15 = 298.15 K</div><div class="worked__math">2 × 298.15 = 596.3 K</div><div class="worked__math">596.3 − 273.15 = <b>323 °C</b></div><p>Not 50.0 °C: doubling the Celsius number does not double the kinetic energy.</p>
      solution: "<div class=\"worked__math\"><i>T</i> = 25.0 + 273.15 = 298.15 K</div><div class=\"worked__math\">2 × 298.15 = 596.3 K</div><div class=\"worked__math\">596.3 − 273.15 = <b>323 °C</b></div><p>50.0 °C가 아니에요. 섭씨 온도의 숫자를 두 배로 해도 운동 에너지는 두 배가 되지 않아요.</p>",
    },

    // ── r2-2-q013 · mcq · exam · SL · Reactivity 2.2.2 · 1 mark
    "r2-2-q013": {
      // EN: <p>In the reaction <span class="chem">NO(g) + O3(g) -> NO2(g) + O2(g)</span>, a new bond forms between the N atom of NO and an <em>end</em> O atom of O<sub>3</sub>.</p><p>All four collisions below have energy greater than Ea. Which one is most likely to lead to reaction?</p>
      stem: "<p><span class=\"chem\">NO(g) + O3(g) -> NO2(g) + O2(g)</span> 반응에서는 NO의 N 원자와 O<sub>3</sub>의 <em>끝</em> O 원자 사이에 새 결합이 만들어져요.</p><p>아래 네 가지 충돌은 모두 에너지가 Ea보다 커요. 반응으로 이어질 가능성이 가장 높은 것은 어느 것인가요?</p>",
      options: [
        // EN: The O atom of NO strikes the central O atom of O<sub>3</sub>.
        "NO의 O 원자가 O<sub>3</sub>의 가운데 O 원자에 부딪친다.",
        // EN: The N atom of NO strikes an end O atom of O<sub>3</sub>.
        "NO의 N 원자가 O<sub>3</sub>의 끝 O 원자에 부딪친다.",
        // EN: The O atom of NO strikes an end O atom of O<sub>3</sub>.
        "NO의 O 원자가 O<sub>3</sub>의 끝 O 원자에 부딪친다.",
        // EN: The N atom of NO strikes the central O atom of O<sub>3</sub>.
        "NO의 N 원자가 O<sub>3</sub>의 가운데 O 원자에 부딪친다.",
      ],
      hints: [
        // EN: Read which two atoms form the new bond.
        "새 결합을 만드는 두 원자가 무엇인지 읽어 보세요.",
        // EN: Those two atoms must meet.
        "그 두 원자가 만나야 해요.",
      ],
      // EN: <p>The collision must bring together the atoms that form the new bond: the N atom of NO and an end O atom of O<sub>3</sub>. This is collision geometry (orientation).</p>
      solution: "<p>충돌은 새 결합을 만드는 원자들, 즉 NO의 N 원자와 O<sub>3</sub>의 끝 O 원자를 만나게 해야 해요. 이것이 충돌 기하(방향)예요.</p>",
      misconception: {
        // EN (option A): Neither of the atoms that must bond is involved. Enough energy is not enough if the geometry is wrong.
        "0": "결합해야 하는 두 원자가 모두 관여하지 않아요. 기하가 틀리면 에너지가 충분해도 소용없어요.",
        // EN (option C): The O end of NO is facing O<sub>3</sub>, so the N atom cannot form the new bond.
        "2": "NO의 O 쪽이 O<sub>3</sub>를 향하고 있으므로 N 원자는 새 결합을 만들 수 없어요.",
        // EN (option D): The central O atom of O<sub>3</sub> is not the atom that is transferred. The N atom must meet an end O atom.
        "3": "O<sub>3</sub>의 가운데 O 원자는 옮겨 가는 원자가 아니에요. N 원자는 끝 O 원자와 만나야 해요.",
      },
    },

    // ── r2-2-q014 · short · exam · SL · Reactivity 2.2.2 · 2 marks
    "r2-2-q014": {
      // EN: <p>Explain why only a small fraction of collisions between reactant molecules in a gas lead to a reaction.</p>
      stem: "<p>기체에서 반응물 분자 사이의 충돌 중 작은 비율만 반응으로 이어지는 이유를 설명하시오 (explain).</p>",
      hints: [
        // EN: There are two reasons. One is about energy and one is about geometry.
        "이유가 두 가지 있어요. 하나는 에너지에 관한 것이고 하나는 기하에 관한 것이에요.",
      ],
      // EN: <p>A successful collision needs energy ≥ Ea and the right orientation. Most collisions fail at least one of these.</p>
      solution: "<p>성공적인 충돌에는 에너지 ≥ Ea와 알맞은 방향이 필요해요. 대부분의 충돌은 이 중 적어도 하나를 만족하지 못해요.</p>",
      // EN: <p>Most collisions have less energy than the activation energy, so bonds are not broken. Many collisions also have the wrong orientation (collision geometry), so the atoms that must bond do not meet.</p>
      answer: "<p>대부분의 충돌은 에너지가 활성화 에너지보다 작아서 결합이 끊어지지 않아요. 또 많은 충돌은 방향(충돌 기하)이 맞지 않아서 결합해야 하는 원자들이 만나지 못해요.</p>",
      markscheme: [
        // EN: Most collisions have energy less than the activation energy, Ea.
        "대부분의 충돌은 에너지가 활성화 에너지 Ea보다 작음.",
        // EN: Many collisions do not have the correct orientation / collision geometry.
        "많은 충돌은 방향 / 충돌 기하가 알맞지 않음.",
      ],
    },

    // ── r2-2-q015 · mcq · foundation · SL · Reactivity 2.2.3 · 1 mark
    "r2-2-q015": {
      // EN: <p>Why does powdered calcium carbonate react faster with dilute acid than the same mass of large lumps?</p>
      stem: "<p>같은 질량일 때 가루 탄산 칼슘이 큰 덩어리보다 묽은 산과 더 빨리 반응하는 이유는 무엇인가요?</p>",
      options: [
        // EN: The powder has a larger surface area, so collisions with acid particles are more frequent.
        "가루는 표면적이 더 커서 산 입자와의 충돌이 더 잦다.",
        // EN: The particles in the powder have more kinetic energy.
        "가루의 입자는 운동 에너지가 더 크다.",
        // EN: The powder has a lower activation energy.
        "가루는 활성화 에너지가 더 낮다.",
        // EN: The powder contains more moles of calcium carbonate.
        "가루에는 탄산 칼슘이 더 많은 몰 수만큼 들어 있다.",
      ],
      hints: [
        // EN: Only particles at the surface of a solid can be hit by acid particles.
        "산 입자는 고체의 표면에 있는 입자에만 부딪칠 수 있어요.",
      ],
      // EN: <p>Grinding exposes more surface. More particles of calcium carbonate can be hit at once, so the frequency of collisions with acid particles increases.</p>
      solution: "<p>갈면 표면이 더 많이 드러나요. 한꺼번에 부딪칠 수 있는 탄산 칼슘 입자가 더 많아져서 산 입자와의 충돌 빈도가 높아져요.</p>",
      misconception: {
        // EN (option B): The temperature is the same, so the average kinetic energy is the same.
        "1": "온도가 같으므로 평균 운동 에너지도 같아요.",
        // EN (option C): Ea depends on the reaction pathway. Grinding does not change the pathway; only a catalyst does.
        "2": "Ea는 반응 경로에 따라 정해져요. 갈아도 경로는 바뀌지 않아요. 경로를 바꾸는 것은 촉매뿐이에요.",
        // EN (option D): Same mass of the same substance means the same amount in moles.
        "3": "같은 물질의 질량이 같으면 몰 수도 같아요.",
      },
    },

    // ── r2-2-q016 · mcq · foundation · SL · Reactivity 2.2.3 · 1 mark
    "r2-2-q016": {
      // EN: <p>The pressure of a mixture of reacting gases is increased by reducing its volume at constant temperature. Why does the rate increase?</p>
      stem: "<p>반응하는 기체 혼합물의 부피를 줄여서 온도는 일정하게 두고 압력을 높여요. 속도가 증가하는 이유는 무엇인가요?</p>",
      options: [
        // EN: The particles move faster.
        "입자가 더 빨리 움직인다.",
        // EN: There are more particles per unit volume, so collisions are more frequent.
        "단위 부피당 입자가 더 많아서 충돌이 더 잦다.",
        // EN: The activation energy decreases.
        "활성화 에너지가 감소한다.",
        // EN: A greater proportion of collisions have the correct orientation.
        "방향이 알맞은 충돌의 비율이 더 커진다.",
      ],
      hints: [
        // EN: Higher pressure of a gas is like higher concentration of a solution.
        "기체의 압력이 높은 것은 용액의 농도가 높은 것과 같아요.",
      ],
      // EN: <p>The same particles are in a smaller volume, so the concentration is higher and collisions happen more often.</p>
      solution: "<p>같은 입자가 더 작은 부피에 있으므로 농도가 높아지고 충돌이 더 자주 일어나요.</p>",
      misconception: {
        // EN (option A): The temperature is constant, so the particles have the same average speed.
        "0": "온도가 일정하므로 입자의 평균 속력도 같아요.",
        // EN (option C): Pressure does not change the reaction pathway, so Ea is unchanged.
        "2": "압력은 반응 경로를 바꾸지 않으므로 Ea는 그대로예요.",
        // EN (option D): The fraction of collisions with the correct orientation does not depend on how close together the particles are.
        "3": "방향이 알맞은 충돌의 비율은 입자가 얼마나 가까이 있는지와 상관없어요.",
      },
    },

    // ── r2-2-q017 · multi · foundation · SL · Reactivity 2.2.3 · 1 mark
    "r2-2-q017": {
      // EN: <p>Magnesium ribbon reacts with excess dilute hydrochloric acid. Which changes increase the initial rate? Select <strong>all</strong> that apply.</p>
      stem: "<p>마그네슘 리본이 과량의 묽은 염산과 반응해요. 초기 속도를 높이는 변화를 <strong>모두</strong> 고르시오.</p>",
      options: [
        // EN: Using acid of higher concentration.
        "농도가 더 높은 산을 쓴다.",
        // EN: Warming the acid.
        "산을 데운다.",
        // EN: Using magnesium powder instead of ribbon.
        "리본 대신 마그네슘 가루를 쓴다.",
        // EN: Using a larger volume of the same acid.
        "같은 산을 더 많은 부피로 쓴다.",
        // EN: Using a larger beaker.
        "더 큰 비커를 쓴다.",
      ],
      hints: [
        // EN: Ask for each change: is there a higher concentration, a larger surface, or higher temperature?
        "변화마다 물어보세요. 농도가 더 높은가, 표면이 더 넓은가, 온도가 더 높은가?",
      ],
      // EN: <p>Higher concentration, higher temperature and larger surface area all increase the rate. Volume of acid and beaker size do not change the concentration.</p>
      solution: "<p>농도, 온도, 표면적이 높아지면 모두 속도가 빨라져요. 산의 부피와 비커의 크기는 농도를 바꾸지 않아요.</p>",
      misconception: {
        // EN (option D): More acid of the same concentration has the same number of acid particles per unit volume, so the collision frequency at the metal surface is unchanged.
        "3": "같은 농도의 산을 더 많이 써도 단위 부피당 산 입자의 수는 같아요. 그래서 금속 표면에서의 충돌 빈도는 변하지 않아요.",
        // EN (option E): The size of the container does not change the concentration of a solution or the surface area of the metal.
        "4": "용기의 크기는 용액의 농도나 금속의 표면적을 바꾸지 않아요.",
      },
    },

    // ── r2-2-q018 · mcq · exam · SL · Reactivity 2.2.3 · 1 mark
    "r2-2-q018": {
      // EN: <p>Excess marble chips react with dilute hydrochloric acid and the gas is collected. The experiment is repeated with the same mass of marble as a powder and the same acid. How does the second volume–time curve compare with the first?</p>
      stem: "<p>과량의 대리석 조각이 묽은 염산과 반응하고 기체를 모아요. 같은 질량의 대리석을 가루로 바꾸고 같은 산으로 실험을 반복해요. 두 번째 부피-시간 곡선은 첫 번째와 어떻게 다른가요?</p>",
      options: [
        // EN: Steeper at the start; larger final volume.
        "시작이 더 가파르고, 최종 부피가 더 크다.",
        // EN: Same gradient at the start; larger final volume.
        "시작 기울기는 같고, 최종 부피가 더 크다.",
        // EN: Steeper at the start; same final volume.
        "시작이 더 가파르고, 최종 부피는 같다.",
        // EN: Less steep at the start; same final volume.
        "시작이 덜 가파르고, 최종 부피는 같다.",
      ],
      hints: [
        // EN: What sets the initial gradient? What sets the final volume?
        "처음 기울기는 무엇이 정할까요? 최종 부피는 무엇이 정할까요?",
        // EN: Which reactant is limiting?
        "어느 반응물이 한계 반응물일까요?",
      ],
      // EN: <p>Larger surface area → faster → steeper initial gradient. The acid is still limiting and its amount is unchanged → same final volume.</p>
      solution: "<p>표면적이 더 크다 → 더 빠르다 → 처음 기울기가 더 가파르다. 산이 여전히 한계 반응물이고 그 양은 그대로이다 → 최종 부피는 같다.</p>",
      misconception: {
        // EN (option A): The final volume is fixed by the limiting reactant. The acid is limiting and its amount is unchanged, so the same amount of gas forms.
        "0": "최종 부피는 한계 반응물이 정해요. 산이 한계 반응물이고 그 양이 그대로이므로 생기는 기체의 양도 같아요.",
        // EN (option B): A larger surface area makes the reaction faster, so the initial gradient must change.
        "1": "표면적이 커지면 반응이 빨라지므로 처음 기울기는 반드시 바뀌어요.",
        // EN (option D): Powder has a larger surface area, so the rate increases, not decreases.
        "3": "가루는 표면적이 더 크므로 속도가 감소하지 않고 증가해요.",
      },
    },

    // ── r2-2-q019 · mcq · exam · SL · Reactivity 2.2.3 · 1 mark
    "r2-2-q019": {
      // EN: <p>Excess zinc reacts with 50.0 <span class="unit">cm3</span> of 1.00 <span class="unit">mol dm-3</span> sulfuric acid and the hydrogen is collected. The experiment is repeated with 50.0 <span class="unit">cm3</span> of 0.500 <span class="unit">mol dm-3</span> sulfuric acid. How does the second curve compare with the first?</p>
      stem: "<p>과량의 아연이 1.00 <span class=\"unit\">mol dm-3</span> 황산 50.0 <span class=\"unit\">cm3</span>와 반응하고 수소를 모아요. 0.500 <span class=\"unit\">mol dm-3</span> 황산 50.0 <span class=\"unit\">cm3</span>로 실험을 반복해요. 두 번째 곡선은 첫 번째와 어떻게 다른가요?</p>",
      options: [
        // EN: Less steep at the start; same final volume.
        "시작이 덜 가파르고, 최종 부피는 같다.",
        // EN: Same gradient at the start; half the final volume.
        "시작 기울기는 같고, 최종 부피는 절반이다.",
        // EN: Steeper at the start; half the final volume.
        "시작이 더 가파르고, 최종 부피는 절반이다.",
        // EN: Less steep at the start; half the final volume.
        "시작이 덜 가파르고, 최종 부피는 절반이다.",
      ],
      hints: [
        // EN: Work out the amount of acid in each run with n = CV.
        "n = CV로 각 실험의 산의 양을 구해 보세요.",
        // EN: Concentration also controls the collision frequency.
        "농도는 충돌 빈도도 정해요.",
      ],
      // EN: <p>Half the concentration → fewer collisions per unit time → shallower start. Half the amount of the limiting acid → half the final volume.</p>
      solution: "<p>농도가 절반이다 → 단위 시간당 충돌이 더 적다 → 시작이 더 완만하다. 한계 반응물인 산의 양이 절반이다 → 최종 부피가 절반이다.</p>",
      misconception: {
        // EN (option A): The acid is limiting, and there is now half as much acid in moles (same volume, half the concentration). So half as much hydrogen forms.
        "0": "산이 한계 반응물이고, 이제 산의 몰 수는 절반이에요(부피는 같고 농도가 절반). 그래서 생기는 수소도 절반이에요.",
        // EN (option B): Lower concentration means less frequent collisions, so the initial gradient falls too.
        "1": "농도가 낮으면 충돌이 덜 잦아지므로 처음 기울기도 줄어요.",
        // EN (option C): Lower concentration slows the reaction; it cannot make it steeper.
        "2": "농도가 낮으면 반응이 느려져요. 더 가파르게 만들 수는 없어요.",
      },
    },

    // ── r2-2-q020 · short · exam · SL · Reactivity 2.2.3 · 3 marks
    "r2-2-q020": {
      // EN: <p>Explain, using collision theory, why the rate of a reaction increases when the temperature is increased.</p>
      stem: "<p>온도를 높이면 반응 속도가 증가하는 이유를 충돌 이론으로 설명하시오 (explain).</p>",
      hints: [
        // EN: There are two effects of temperature. Which is the bigger one?
        "온도의 효과는 두 가지예요. 어느 쪽이 더 클까요?",
        // EN: Use the words “proportion” and “activation energy”.
        "“비율”과 “활성화 에너지”라는 말을 쓰세요.",
      ],
      // EN: <p>Mention both: more frequent collisions, and a greater proportion with E ≥ Ea. “More collisions” alone, or “particles have more energy” alone, does not earn the key mark.</p>
      solution: "<p>둘 다 쓰세요. 충돌이 더 잦아진다는 것과, E ≥ Ea인 충돌의 비율이 더 커진다는 것이에요. “충돌이 더 많다”만 쓰거나 “입자의 에너지가 더 크다”만 쓰면 핵심 점수를 받지 못해요.</p>",
      // EN: <p>At a higher temperature the particles have a greater average kinetic energy. A greater proportion of collisions have energy equal to or greater than the activation energy, so there are more successful collisions per unit time; this is the main reason. The particles also move faster, so collisions are more frequent.</p>
      answer: "<p>온도가 높으면 입자의 평균 운동 에너지가 더 커요. 에너지가 활성화 에너지 이상인 충돌의 비율이 더 커져서 단위 시간당 성공적인 충돌이 더 많아지고, 이것이 주된 이유예요. 입자도 더 빨리 움직이므로 충돌이 더 잦아요.</p>",
      markscheme: [
        // EN: Particles have greater (average) kinetic energy / move faster.
        "입자의 (평균) 운동 에너지가 더 큼 / 더 빨리 움직임.",
        // EN: A greater proportion / fraction of collisions (particles) have energy ≥ Ea.
        "에너지가 Ea 이상인 충돌(입자)의 비율 / 분율이 더 큼.",
        // EN: Collisions are more frequent (more collisions per unit time); the Ea effect is the more important one.
        "충돌이 더 잦음(단위 시간당 충돌이 더 많음). Ea에 따른 효과가 더 중요함.",
      ],
    },

    // ── r2-2-q021 · short · exam · SL · Reactivity 2.2.3 · 2 marks
    "r2-2-q021": {
      // EN: <p>The gradient of a volume–time graph for a reaction decreases as time goes on. Explain why.</p>
      stem: "<p>어떤 반응의 부피-시간 그래프의 기울기가 시간이 지날수록 줄어요. 그 이유를 설명하시오 (explain).</p>",
      hints: [
        // EN: What happens to the reactants as the reaction goes on?
        "반응이 진행되면서 반응물에는 무슨 일이 일어날까요?",
        // EN: Write “frequency of collisions”, not just “fewer collisions”.
        "“충돌이 줄어든다”만 쓰지 말고 “충돌의 빈도”라고 쓰세요.",
      ],
      // EN: <p>Lower reactant concentration → fewer collisions per unit time → lower rate. The gradient is zero when the limiting reactant is used up.</p>
      solution: "<p>반응물의 농도가 낮아진다 → 단위 시간당 충돌이 줄어든다 → 속도가 낮아진다. 한계 반응물이 다 소모되면 기울기는 0이에요.</p>",
      // EN: <p>The reactants are used up, so their concentration falls. The frequency of collisions (and so of successful collisions) decreases, so the rate decreases.</p>
      answer: "<p>반응물이 소모되어 농도가 낮아져요. 충돌(그리고 성공적인 충돌)의 빈도가 줄어들어서 속도가 감소해요.</p>",
      markscheme: [
        // EN: Concentration of reactant(s) decreases as they are used up.
        "반응물이 소모되면서 반응물의 농도가 감소함.",
        // EN: Frequency of (successful) collisions decreases / fewer collisions per unit time.
        "(성공적인) 충돌의 빈도가 감소함 / 단위 시간당 충돌이 더 적음.",
      ],
    },

    // ── r2-2-q022 · numeric · exam · SL · Reactivity 2.2.3 · 3 marks
    "r2-2-q022": {
      // EN: <p>0.750 <span class="unit">g</span> of powdered calcium carbonate is added to 40.0 <span class="unit">cm3</span> of 1.00 <span class="unit">mol dm-3</span> hydrochloric acid.</p><p><span class="chem">CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)</span></p><p>Calculate the final volume of carbon dioxide, in <span class="unit">cm3</span>. Take the molar volume of a gas under the conditions of the experiment as 24.0 <span class="unit">dm3 mol-1</span>.</p>
      stem: "<p>가루 탄산 칼슘 0.750 <span class=\"unit\">g</span>을 1.00 <span class=\"unit\">mol dm-3</span> 염산 40.0 <span class=\"unit\">cm3</span>에 넣어요.</p><p><span class=\"chem\">CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)</span></p><p>발생하는 이산화 탄소의 최종 부피를 <span class=\"unit\">cm3</span> 단위로 계산하시오 (calculate). 실험 조건에서 기체의 몰 부피는 24.0 <span class=\"unit\">dm3 mol-1</span>로 해요.</p>",
      hints: [
        // EN: Find the amounts of CaCO<sub>3</sub> (<i>M</i> = 100.09 <span class="unit">g mol-1</span>) and HCl. Which is limiting?
        "CaCO<sub>3</sub>(<i>M</i> = 100.09 <span class=\"unit\">g mol-1</span>)와 HCl의 양을 구해요. 어느 쪽이 한계 반응물일까요?",
        // EN: The limiting reactant sets the amount of CO<sub>2</sub>. Then multiply by 24.0 <span class="unit">dm3 mol-1</span>.
        "한계 반응물이 CO<sub>2</sub>의 양을 정해요. 그다음 24.0 <span class=\"unit\">dm3 mol-1</span>를 곱해요.",
      ],
      // EN: <div class="worked__math"><i>n</i>(CaCO<sub>3</sub>) = 0.750 / 100.09 = 0.0074933 mol</div><div class="worked__math"><i>n</i>(HCl) = 0.0400 × 1.00 = 0.0400 mol; needed: 2 × 0.0074933 = 0.0150 mol, so HCl is in excess</div><div class="worked__math"><i>n</i>(CO<sub>2</sub>) = 0.0074933 mol</div><div class="worked__math"><i>V</i> = 0.0074933 × 24.0 = 0.17984 dm<sup>3</sup> = <b>180 <span class="unit">cm3</span></b></div>
      solution: "<div class=\"worked__math\"><i>n</i>(CaCO<sub>3</sub>) = 0.750 / 100.09 = 0.0074933 mol</div><div class=\"worked__math\"><i>n</i>(HCl) = 0.0400 × 1.00 = 0.0400 mol; 필요한 양: 2 × 0.0074933 = 0.0150 mol이므로 HCl은 과량</div><div class=\"worked__math\"><i>n</i>(CO<sub>2</sub>) = 0.0074933 mol</div><div class=\"worked__math\"><i>V</i> = 0.0074933 × 24.0 = 0.17984 dm<sup>3</sup> = <b>180 <span class=\"unit\">cm3</span></b></div>",
    },

    // ── r2-2-q023 · order · exam · SL · Reactivity 2.2.3 · 2 marks
    "r2-2-q023": {
      // EN: <p>Marble reacts with hydrochloric acid. The acid is in excess in each run. Put the runs in order of initial rate, <strong>slowest first</strong>.</p>
      stem: "<p>대리석이 염산과 반응해요. 각 실험에서 산은 과량이에요. 실험들을 초기 속도 순서대로, <strong>가장 느린 것부터</strong> 놓으시오.</p>",
      options: [
        // EN: 1.0 g of large chips, 0.50 mol dm<sup>−3</sup> acid, 20 °C
        "큰 조각 1.0 g, 0.50 mol dm<sup>−3</sup> 산, 20 °C",
        // EN: 1.0 g of large chips, 1.0 mol dm<sup>−3</sup> acid, 20 °C
        "큰 조각 1.0 g, 1.0 mol dm<sup>−3</sup> 산, 20 °C",
        // EN: 1.0 g of powder, 1.0 mol dm<sup>−3</sup> acid, 20 °C
        "가루 1.0 g, 1.0 mol dm<sup>−3</sup> 산, 20 °C",
        // EN: 1.0 g of powder, 1.0 mol dm<sup>−3</sup> acid, 40 °C
        "가루 1.0 g, 1.0 mol dm<sup>−3</sup> 산, 40 °C",
      ],
      hints: [
        // EN: Each run differs from the one before it by one change only.
        "각 실험은 바로 앞 실험과 한 가지만 달라요.",
        // EN: Each change (higher concentration, larger surface area, higher temperature) increases the rate.
        "농도 증가, 표면적 증가, 온도 증가는 각각 속도를 높여요.",
      ],
      // EN: <p>Each step changes one factor in the direction that increases the rate: concentration, then surface area, then temperature.</p>
      solution: "<p>단계마다 속도를 높이는 방향으로 한 요인씩 바뀌어요. 농도, 표면적, 온도 순이에요.</p>",
    },

    // ── r2-2-q024 · mcq · foundation · SL · Reactivity 2.2.4 · 1 mark
    "r2-2-q024": {
      // EN: <p>What is the <strong>activation energy</strong>, Ea, of a reaction?</p>
      stem: "<p>반응의 <strong>활성화 에너지</strong> Ea는 무엇인가요?</p>",
      options: [
        // EN: The average kinetic energy of the reactant particles.
        "반응물 입자의 평균 운동 에너지.",
        // EN: The energy released when the products form.
        "생성물이 만들어질 때 방출되는 에너지.",
        // EN: The minimum energy that colliding particles need for a successful collision.
        "성공적인 충돌에 필요한, 충돌하는 입자의 최소 에너지.",
        // EN: The difference in energy between the reactants and the products.
        "반응물과 생성물의 에너지 차이.",
      ],
      hints: [
        // EN: The guide’s definition has the word “minimum”.
        "교과과정의 정의에는 “최소”라는 말이 들어 있어요.",
      ],
      // EN: <p>Ea is the minimum energy that colliding particles need for a successful collision leading to a reaction.</p>
      solution: "<p>Ea는 반응으로 이어지는 성공적인 충돌에 필요한, 충돌하는 입자의 최소 에너지예요.</p>",
      misconception: {
        // EN (option A): Ea is a fixed barrier for the reaction. The average kinetic energy changes with temperature; Ea does not.
        "0": "Ea는 그 반응의 고정된 장벽이에요. 평균 운동 에너지는 온도에 따라 변하지만 Ea는 변하지 않아요.",
        // EN (option B): Energy released belongs to ΔH, not to the barrier the reactants must get over.
        "1": "방출되는 에너지는 ΔH에 해당하고, 반응물이 넘어야 하는 장벽이 아니에요.",
        // EN (option D): That is the enthalpy change, ΔH.
        "3": "그것은 엔탈피 변화 ΔH예요.",
      },
    },

    // ── r2-2-q025 · mcq · foundation · SL · Reactivity 2.2.4 · 1 mark
    "r2-2-q025": {
      // EN: <p>A sample of gas is heated. How does its Maxwell–Boltzmann distribution curve change?</p>
      stem: "<p>기체 시료를 가열해요. 맥스웰–볼츠만 분포 곡선은 어떻게 변하나요?</p>",
      options: [
        // EN: The peak becomes lower and moves to a higher energy; the area under the curve is unchanged.
        "봉우리이 낮아지고 더 높은 에너지로 옮겨 간다. 곡선 아래 넓이는 변하지 않는다.",
        // EN: The peak becomes higher and moves to a higher energy.
        "봉우리이 높아지고 더 높은 에너지로 옮겨 간다.",
        // EN: The peak stays the same height and moves to a higher energy.
        "봉우리의 높이는 그대로이고 더 높은 에너지로 옮겨 간다.",
        // EN: The peak becomes lower and moves to a higher energy; the area under the curve increases.
        "봉우리이 낮아지고 더 높은 에너지로 옮겨 간다. 곡선 아래 넓이는 늘어난다.",
      ],
      hints: [
        // EN: The area under the curve is the number of particles.
        "곡선 아래 넓이는 입자 수예요.",
      ],
      // EN: <p>Higher temperature: the peak moves to a higher energy and is lower, the curve is flatter with a longer tail, and the area is unchanged.</p>
      solution: "<p>온도가 높으면 봉우리이 더 높은 에너지로 옮겨 가고 낮아지며, 곡선은 더 납작하고 꼬리가 더 길어져요. 넓이는 변하지 않아요.</p>",
      misconception: {
        // EN (option B): The curve spreads out over a wider range of energies. With the same number of particles, a wider curve must be lower.
        "1": "곡선이 더 넓은 에너지 범위로 퍼져요. 입자 수가 같으면 더 넓은 곡선은 더 낮아야 해요.",
        // EN (option C): If the curve spreads out and the height stayed the same, the area would grow. It cannot.
        "2": "곡선이 퍼지는데 높이가 그대로이면 넓이가 늘어날 거예요. 그럴 수는 없어요.",
        // EN (option D): The area represents the total number of particles. Heating does not add particles.
        "3": "넓이는 전체 입자 수를 나타내요. 가열한다고 입자가 늘어나지는 않아요.",
      },
    },

    // ── r2-2-q026 · multi · foundation · SL · Reactivity 2.2.4 · 1 mark
    "r2-2-q026": {
      // EN: <p>Which statements about a Maxwell–Boltzmann distribution curve are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>맥스웰–볼츠만 분포 곡선에 대한 설명 중 옳은 것을 <strong>모두</strong> 고르시오.</p>",
      options: [
        // EN: The curve starts at the origin.
        "곡선은 원점에서 시작한다.",
        // EN: The area under the curve represents the total number of particles.
        "곡선 아래 넓이는 전체 입자 수를 나타낸다.",
        // EN: The curve is not symmetrical.
        "곡선은 좌우 대칭이 아니다.",
        // EN: The curve meets the energy axis at a maximum energy.
        "곡선은 최대 에너지에서 에너지 축과 만난다.",
        // EN: Most particles have energy greater than the activation energy.
        "대부분의 입자는 활성화 에너지보다 큰 에너지를 가진다.",
      ],
      hints: [
        // EN: Think about the shape near zero energy and at very high energy.
        "에너지가 0 근처일 때와 아주 높을 때의 모양을 생각해 보세요.",
      ],
      // EN: <p>The curve starts at the origin (no particle has zero energy), rises to a peak, then falls in a long tail that never touches the axis. It is not symmetrical. Its area is the number of particles.</p>
      solution: "<p>곡선은 원점에서 시작하고(에너지가 0인 입자는 없어요) 봉우리까지 올라간 뒤 축에 닿지 않는 긴 꼬리를 그리며 내려가요. 좌우 대칭이 아니에요. 곡선 아래 넓이는 입자 수예요.</p>",
      misconception: {
        // EN (option D): There is no maximum energy. The tail gets closer and closer to the axis but never reaches it.
        "3": "최대 에너지는 없어요. 꼬리는 축에 점점 가까워지지만 닿지 않아요.",
        // EN (option E): For most reactions only a small fraction of particles is beyond Ea. If most were, the reaction would be very fast.
        "4": "대부분의 반응에서 Ea보다 큰 에너지를 가진 입자는 일부뿐이에요. 대부분이 그렇다면 반응이 아주 빠를 거예요.",
      },
    },

    // ── r2-2-q027 · mcq · exam · SL · Reactivity 2.2.4 · 1 mark
    "r2-2-q027": {
      // EN: <p>On a Maxwell–Boltzmann distribution, the area under the curve to the right of the activation energy is shaded. What does the shaded area represent?</p>
      stem: "<p>맥스웰–볼츠만 분포에서 활성화 에너지 오른쪽의 곡선 아래 넓이를 색칠했어요. 색칠한 넓이는 무엇을 나타내나요?</p>",
      options: [
        // EN: The number of particles with energy equal to or greater than Ea.
        "에너지가 Ea 이상인 입자의 수.",
        // EN: The number of collisions per second.
        "초당 충돌 수.",
        // EN: The activation energy of the reaction.
        "반응의 활성화 에너지.",
        // EN: The enthalpy change of the reaction.
        "반응의 엔탈피 변화.",
      ],
      hints: [
        // EN: The area under the whole curve is the number of particles.
        "곡선 전체의 아래 넓이는 입자 수예요.",
      ],
      // EN: <p>The shaded area is the number (or fraction) of particles with E ≥ Ea: the ones that can react if they collide with the right orientation.</p>
      solution: "<p>색칠한 넓이는 E ≥ Ea인 입자의 수(또는 비율)예요. 방향이 알맞게 충돌하면 반응할 수 있는 입자들이에요.</p>",
      misconception: {
        // EN (option B): The graph shows particles and their energies, not how often they collide.
        "1": "이 그래프는 입자와 그 에너지를 보여 줄 뿐, 얼마나 자주 충돌하는지는 보여 주지 않아요.",
        // EN (option C): Ea is a position on the energy axis, not an area.
        "2": "Ea는 에너지 축 위의 위치이지 넓이가 아니에요.",
        // EN (option D): ΔH does not appear on a Maxwell–Boltzmann curve.
        "3": "ΔH는 맥스웰–볼츠만 곡선에 나타나지 않아요.",
      },
    },

    // ── r2-2-q028 · short · exam · SL · Reactivity 2.2.4 · 3 marks
    "r2-2-q028": {
      // EN: <p>Describe the Maxwell–Boltzmann curves you would sketch for a gas at temperatures <i>T</i><sub>1</sub> and <i>T</i><sub>2</sub>, where <i>T</i><sub>2</sub> &gt; <i>T</i><sub>1</sub>, and use them to explain why the rate is higher at <i>T</i><sub>2</sub>.</p>
      stem: "<p>온도 <i>T</i><sub>1</sub>과 <i>T</i><sub>2</sub>(<i>T</i><sub>2</sub> &gt; <i>T</i><sub>1</sub>)에서 기체의 맥스웰–볼츠만 곡선을 어떻게 그릴지 서술하고 (describe), 이를 이용해 <i>T</i><sub>2</sub>에서 속도가 더 높은 이유를 설명하시오 (explain).</p>",
      hints: [
        // EN: Three things earn marks: axes, the shapes of the two curves, and Ea with the areas.
        "점수는 세 가지에서 나와요. 축, 두 곡선의 모양, 그리고 Ea와 넓이예요.",
      ],
      // EN: <p>Use the Maxwell–Boltzmann widget on this page to check your sketch.</p>
      solution: "<p>이 페이지의 맥스웰–볼츠만 도구로 스케치를 확인해 보세요.</p>",
      // EN: <p>Axes: number of particles (y) against kinetic energy (x). Both curves start at the origin. The <i>T</i><sub>2</sub> curve has a lower peak at a higher energy and a longer tail; the areas are equal. With Ea marked, the area beyond Ea is larger for <i>T</i><sub>2</sub>, so a greater proportion of particles have E ≥ Ea and there are more successful collisions per unit time.</p>
      answer: "<p>축: 입자 수(y)를 운동 에너지(x)에 대해 나타내요. 두 곡선 모두 원점에서 시작해요. <i>T</i><sub>2</sub> 곡선은 봉우리이 더 낮고 더 높은 에너지에 있으며 꼬리가 더 길고, 넓이는 같아요. Ea를 표시하면 Ea 오른쪽 넓이는 <i>T</i><sub>2</sub>에서 더 커요. 그래서 E ≥ Ea인 입자의 비율이 더 크고 단위 시간당 성공적인 충돌이 더 많아요.</p>",
      markscheme: [
        // EN: Axes labelled: number (or fraction) of particles against kinetic energy.
        "축에 이름을 붙임: 운동 에너지에 대한 입자 수(또는 입자의 비율).",
        // EN: T₂ curve: lower peak, shifted to higher energy, same area (tail does not touch the axis).
        "T₂ 곡선: 봉우리이 더 낮고 더 높은 에너지 쪽으로 옮겨 감, 넓이는 같음(꼬리가 축에 닿지 않음).",
        // EN: Ea marked; larger area beyond Ea at T₂, so a greater proportion of particles / collisions have E ≥ Ea.
        "Ea를 표시함. T₂에서 Ea 오른쪽 넓이가 더 커서 E ≥ Ea인 입자 / 충돌의 비율이 더 큼.",
      ],
    },

    // ── r2-2-q029 · mcq · challenge · SL · Reactivity 2.2.4 · 1 mark
    "r2-2-q029": {
      // EN: <p>A rise of 10 K near room temperature increases the collision frequency in a gas by less than 2 %, yet the rate of many reactions roughly doubles. Which explanation is correct?</p>
      stem: "<p>실온 부근에서 온도가 10 K 올라가면 기체의 충돌 빈도는 2 % 미만으로 증가하는데도, 많은 반응의 속도는 대략 두 배가 돼요. 옳은 설명은 어느 것인가요?</p>",
      options: [
        // EN: The activation energy decreases as the temperature rises.
        "온도가 올라가면 활성화 에너지가 감소한다.",
        // EN: The collision frequency doubles for every 10 K rise.
        "10 K 오를 때마다 충돌 빈도가 두 배가 된다.",
        // EN: The orientation of collisions improves at higher temperature.
        "온도가 높으면 충돌의 방향이 더 좋아진다.",
        // EN: The number of particles with E ≥ Ea increases by a much larger proportion than the collision frequency.
        "E ≥ Ea인 입자의 수가 충돌 빈도보다 훨씬 큰 비율로 증가한다.",
      ],
      hints: [
        // EN: Look at the tail of the Maxwell–Boltzmann curve beyond Ea.
        "맥스웰–볼츠만 곡선에서 Ea 오른쪽의 꼬리를 보세요.",
      ],
      // EN: <p>Ea is far out in the tail of the distribution. A small shift of the curve to higher energy makes the small area beyond Ea much larger in proportion, so the number of successful collisions per unit time rises sharply.</p>
      solution: "<p>Ea는 분포의 꼬리 훨씬 먼 곳에 있어요. 곡선이 더 높은 에너지 쪽으로 조금만 옮겨 가도 Ea 오른쪽의 작은 넓이가 비율로는 훨씬 커져서, 단위 시간당 성공적인 충돌의 수가 급격히 늘어요.</p>",
      misconception: {
        // EN (option A): Ea is a property of the reaction pathway. Temperature changes how many particles can get over the barrier, not the height of the barrier.
        "0": "Ea는 반응 경로의 성질이에요. 온도는 장벽을 넘을 수 있는 입자의 수를 바꾸지, 장벽의 높이를 바꾸지 않아요.",
        // EN (option B): The stem says the collision frequency rises by less than 2 %.
        "1": "문제에서 충돌 빈도는 2 % 미만으로 증가한다고 했어요.",
        // EN (option C): Orientation depends on how the particles meet, not on their speed.
        "2": "방향은 입자가 어떻게 만나는지에 따라 정해지고 속력에는 상관없어요.",
      },
    },

    // ── r2-2-q030 · mcq · foundation · SL · Reactivity 2.2.5 · 1 mark
    "r2-2-q030": {
      // EN: <p>How does a catalyst increase the rate of a reaction?</p>
      stem: "<p>촉매는 어떻게 반응 속도를 높이나요?</p>",
      options: [
        // EN: It increases the kinetic energy of the reactant particles.
        "반응물 입자의 운동 에너지를 높인다.",
        // EN: It provides an alternative reaction pathway with a lower activation energy.
        "활성화 에너지가 더 낮은 다른 반응 경로를 제공한다.",
        // EN: It makes ΔH more negative.
        "ΔH를 더 작은 음수로 만든다.",
        // EN: It moves the Maxwell–Boltzmann curve to higher energy.
        "맥스웰–볼츠만 곡선을 더 높은 에너지로 옮긴다.",
      ],
      hints: [
        // EN: The guide’s wording has the words “alternative” and “pathway”.
        "교과과정의 표현에는 “다른”과 “경로”라는 말이 들어 있어요.",
      ],
      // EN: <p>A catalyst provides an alternative reaction pathway with a lower Ea. A larger proportion of collisions have E ≥ Ea, so the rate increases.</p>
      solution: "<p>촉매는 Ea가 더 낮은 다른 반응 경로를 제공해요. E ≥ Ea인 충돌의 비율이 더 커지므로 속도가 증가해요.</p>",
      misconception: {
        // EN (option A): Only heating increases the kinetic energy of the particles. A catalyst works at the same temperature.
        "0": "입자의 운동 에너지를 높이는 것은 가열뿐이에요. 촉매는 같은 온도에서 작용해요.",
        // EN (option C): The reactants and products are the same, so ΔH is the same.
        "2": "반응물과 생성물이 같으므로 ΔH도 같아요.",
        // EN (option D): At the same temperature the curve is unchanged. A catalyst moves the Ea line, not the curve.
        "3": "같은 온도에서 곡선은 변하지 않아요. 촉매는 곡선이 아니라 Ea 선을 옮겨요.",
      },
    },

    // ── r2-2-q031 · mcq · foundation · SL · Reactivity 2.2.5 · 1 mark
    "r2-2-q031": {
      // EN: <p>A catalyst is added to an exothermic reaction. What happens to ΔH?</p>
      stem: "<p>발열 반응에 촉매를 넣어요. ΔH는 어떻게 되나요?</p>",
      options: [
        // EN: It does not change.
        "변하지 않는다.",
        // EN: It becomes more negative.
        "더 작은 음수가 된다.",
        // EN: It becomes less negative.
        "더 큰 음수가 된다.",
        // EN: It becomes zero.
        "0이 된다.",
      ],
      hints: [
        // EN: ΔH is the energy of the products minus the energy of the reactants.
        "ΔH는 생성물의 에너지에서 반응물의 에너지를 뺀 값이에요.",
      ],
      // EN: <p>ΔH is unchanged. Only the height of the barrier (Ea) is lower.</p>
      solution: "<p>ΔH는 변하지 않아요. 장벽의 높이(Ea)만 낮아져요.</p>",
      misconception: {
        // EN (option B): A catalyst does not release energy. The energies of the reactants and products do not change.
        "1": "촉매는 에너지를 방출하지 않아요. 반응물과 생성물의 에너지는 변하지 않아요.",
        // EN (option C): A catalyst lowers the barrier, not the energy difference between reactants and products.
        "2": "촉매는 장벽을 낮출 뿐, 반응물과 생성물의 에너지 차이를 낮추지 않아요.",
        // EN (option D): The reactants and products are still the same, so the energy difference between them is the same.
        "3": "반응물과 생성물이 여전히 같으므로 둘 사이의 에너지 차이도 같아요.",
      },
    },

    // ── r2-2-q032 · mcq · foundation · SL · Reactivity 2.2.5 · 1 mark
    "r2-2-q032": {
      // EN: <p>What is an <strong>enzyme</strong>?</p>
      stem: "<p><strong>효소</strong>는 무엇인가요?</p>",
      options: [
        // EN: A reactant that is used up in cells.
        "세포에서 소모되는 반응물.",
        // EN: A biological catalyst.
        "생물학적 촉매.",
        // EN: A product of respiration.
        "세포 호흡의 생성물.",
        // EN: A substance that raises the activation energy of a reaction.
        "반응의 활성화 에너지를 높이는 물질.",
      ],
      hints: [
        // EN: The guide gives the name for catalysts in living things.
        "교과과정에서 생물 속 촉매를 부르는 이름이 있어요.",
      ],
      // EN: <p>Biological catalysts are called enzymes.</p>
      solution: "<p>생물학적 촉매를 효소라고 해요.</p>",
      misconception: {
        // EN (option A): An enzyme is not used up; like any catalyst it is still there at the end.
        "0": "효소는 소모되지 않아요. 모든 촉매처럼 반응이 끝난 뒤에도 그대로 있어요.",
        // EN (option C): Enzymes are proteins that speed up reactions; they are not waste products.
        "2": "효소는 반응을 빠르게 하는 단백질이에요. 노폐물이 아니에요.",
        // EN (option D): A catalyst lowers Ea by providing an alternative pathway.
        "3": "촉매는 다른 경로를 제공해서 Ea를 낮춰요.",
      },
    },

    // ── r2-2-q033 · numeric · exam · SL · Reactivity 2.2.5 · 2 marks
    "r2-2-q033": {
      // EN: <p>For a reaction, ΔH = −85 <span class="unit">kJ mol-1</span>. With a catalyst, the activation energy of the forward reaction is 48 <span class="unit">kJ mol-1</span>.</p><p>Calculate the activation energy of the <strong>reverse</strong> reaction with the catalyst, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>어떤 반응에서 ΔH = −85 <span class=\"unit\">kJ mol-1</span>이에요. 촉매가 있을 때 정반응의 활성화 에너지는 48 <span class=\"unit\">kJ mol-1</span>이에요.</p><p>촉매가 있을 때 <strong>역</strong>반응의 활성화 에너지를 <span class=\"unit\">kJ mol-1</span> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: Sketch the profile. The products are 85 kJ mol⁻¹ below the reactants.
        "프로파일을 그려 보세요. 생성물은 반응물보다 85 kJ mol⁻¹ 아래에 있어요.",
        // EN: From the products, the climb to the top of the barrier is 85 + 48.
        "생성물에서 장벽 꼭대기까지 올라가는 높이는 85 + 48이에요.",
      ],
      // EN: <div class="worked__math">Ea(reverse) = Ea(forward) − ΔH = 48 − (−85) = <b>133 <span class="unit">kJ mol-1</span></b></div>
      solution: "<div class=\"worked__math\">Ea(역반응) = Ea(정반응) − ΔH = 48 − (−85) = <b>133 <span class=\"unit\">kJ mol-1</span></b></div>",
    },

    // ── r2-2-q034 · mcq · exam · SL · Reactivity 2.2.5 · 1 mark
    "r2-2-q034": {
      // EN: <p>A catalyst is added to a reaction at constant temperature. How does the Maxwell–Boltzmann diagram change?</p>
      stem: "<p>일정한 온도에서 반응에 촉매를 넣어요. 맥스웰–볼츠만 그림은 어떻게 변하나요?</p>",
      options: [
        // EN: The curve moves to higher energy.
        "곡선이 더 높은 에너지로 옮겨 간다.",
        // EN: The curve is unchanged; the Ea line moves to a lower energy, so the area beyond it is larger.
        "곡선은 변하지 않고, Ea 선이 더 낮은 에너지로 옮겨 가서 그 오른쪽 넓이가 더 커진다.",
        // EN: The curve becomes taller and narrower.
        "곡선이 더 높고 좁아진다.",
        // EN: A second curve is drawn for the catalysed reaction.
        "촉매가 있는 반응에 두 번째 곡선을 그린다.",
      ],
      hints: [
        // EN: The temperature is the same, so the particles have the same energies.
        "온도가 같으므로 입자의 에너지도 같아요.",
      ],
      // EN: <p>One curve; two Ea lines. Ea(catalysed) is to the left, so a larger area (more particles) has E ≥ Ea(cat).</p>
      solution: "<p>곡선은 하나이고 Ea 선은 둘이에요. Ea(촉매)는 왼쪽에 있으므로 E ≥ Ea(cat)인 넓이(입자)가 더 커요.</p>",
      misconception: {
        // EN (option A): That is the effect of raising the temperature, not of a catalyst.
        "0": "그것은 촉매가 아니라 온도를 높였을 때의 효과예요.",
        // EN (option C): The curve shape depends only on temperature, which is constant.
        "2": "곡선의 모양은 온도에만 따라 정해지고, 온도는 일정해요.",
        // EN (option D): There is one sample at one temperature, so there is one curve. Only the Ea markers differ.
        "3": "온도가 하나인 시료 하나이므로 곡선은 하나예요. 달라지는 것은 Ea 표시뿐이에요.",
      },
    },

    // ── r2-2-q035 · short · exam · SL · Reactivity 2.2.5 · 3 marks
    "r2-2-q035": {
      // EN: <p>Explain, with reference to a Maxwell–Boltzmann distribution, how a catalyst increases the rate of a reaction.</p>
      stem: "<p>맥스웰–볼츠만 분포를 이용해 촉매가 반응 속도를 높이는 원리를 설명하시오 (explain).</p>",
      hints: [
        // EN: “Lowers Ea” alone is not enough: say how.
        "“Ea를 낮춘다”만으로는 부족해요. 어떻게 그런지 쓰세요.",
        // EN: Refer to the area under the curve beyond Ea.
        "Ea 오른쪽 곡선 아래 넓이를 언급하세요.",
      ],
      // EN: <p>The curve does not change (same temperature). Only the Ea line moves left.</p>
      solution: "<p>곡선은 변하지 않아요(같은 온도). Ea 선만 왼쪽으로 옮겨 가요.</p>",
      // EN: <p>The catalyst provides an alternative reaction pathway with a lower activation energy. On the Maxwell–Boltzmann distribution, Ea(cat) is at a lower energy, so a greater proportion of particles have energy ≥ Ea(cat). So there are more successful collisions per unit time.</p>
      answer: "<p>촉매는 활성화 에너지가 더 낮은 다른 반응 경로를 제공해요. 맥스웰–볼츠만 분포에서 Ea(cat)는 더 낮은 에너지에 있으므로 에너지가 Ea(cat) 이상인 입자의 비율이 더 커요. 그래서 단위 시간당 성공적인 충돌이 더 많아져요.</p>",
      markscheme: [
        // EN: Alternative reaction pathway with lower Ea.
        "Ea가 더 낮은 다른 반응 경로.",
        // EN: Greater proportion / area of particles with E ≥ Ea(cat) on the (same) distribution.
        "(같은) 분포에서 E ≥ Ea(cat)인 입자의 비율 / 넓이가 더 큼.",
        // EN: More successful collisions per unit time (collision frequency itself unchanged).
        "단위 시간당 성공적인 충돌이 더 많음(충돌 빈도 자체는 변하지 않음).",
      ],
    },

    // ── r2-2-q036 · mcq · challenge · SL · Reactivity 2.2.5 · 1 mark
    "r2-2-q036": {
      // EN: <p>A catalyst lowers the activation energy of the forward reaction of an exothermic reaction by 40 <span class="unit">kJ mol-1</span>. By how much does it lower the activation energy of the reverse reaction?</p>
      stem: "<p>촉매가 발열 반응의 정반응 활성화 에너지를 40 <span class=\"unit\">kJ mol-1</span> 낮춰요. 역반응의 활성화 에너지는 얼마나 낮아지나요?</p>",
      options: [
        // EN: Not at all.
        "전혀 낮아지지 않는다.",
        // EN: By 40 <span class="unit">kJ mol-1</span>.
        "40 <span class=\"unit\">kJ mol-1</span> 낮아진다.",
        // EN: By more than 40 <span class="unit">kJ mol-1</span>.
        "40 <span class=\"unit\">kJ mol-1</span>보다 더 많이 낮아진다.",
        // EN: By an amount that depends on ΔH.
        "ΔH에 따라 달라지는 양만큼 낮아진다.",
      ],
      hints: [
        // EN: Draw the profile. Which level moves when a catalyst is added?
        "프로파일을 그려 보세요. 촉매를 넣으면 어느 수준이 움직일까요?",
      ],
      // EN: <p>Ea(reverse) = Ea(forward) − ΔH. ΔH does not change, so both activation energies fall by 40 <span class="unit">kJ mol-1</span>.</p>
      solution: "<p>Ea(역반응) = Ea(정반응) − ΔH예요. ΔH는 변하지 않으므로 두 활성화 에너지가 모두 40 <span class=\"unit\">kJ mol-1</span> 낮아져요.</p>",
      misconception: {
        // EN (option A): Both directions pass over the same barrier. Lowering the barrier lowers it for both.
        "0": "양방향 모두 같은 장벽을 넘어요. 장벽을 낮추면 양쪽 모두 낮아져요.",
        // EN (option C): The reactant and product levels do not move, so both climbs shrink by exactly the drop in the top of the barrier.
        "2": "반응물과 생성물의 수준은 움직이지 않으므로, 오르는 높이는 둘 다 장벽 꼭대기가 내려간 만큼 정확히 줄어요.",
        // EN (option D): ΔH is the same with and without the catalyst, so it cancels out.
        "3": "ΔH는 촉매가 있든 없든 같으므로 서로 상쇄돼요.",
      },
    },

    // ── r2-2-q037 · numeric · challenge · SL · Reactivity 2.2.1 · 3 marks
    "r2-2-q037": {
      // EN: <p>Marble chips react with 50.0 <span class="unit">cm3</span> of hydrochloric acid (marble in excess). At one moment, the tangent to the volume–time graph of CO<sub>2</sub> has a gradient of 0.80 <span class="unit">cm3 s-1</span>.</p><p><span class="chem">CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)</span></p><p>Calculate the rate at which the concentration of HCl is decreasing at that moment, in <span class="unit">mol dm-3 s-1</span>. Take the molar volume of a gas as 24.0 <span class="unit">dm3 mol-1</span>.</p>
      stem: "<p>대리석 조각이 염산 50.0 <span class=\"unit\">cm3</span>와 반응해요(대리석은 과량). 어느 순간 CO<sub>2</sub>의 부피-시간 그래프의 접선 기울기가 0.80 <span class=\"unit\">cm3 s-1</span>이에요.</p><p><span class=\"chem\">CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)</span></p><p>그 순간 HCl의 농도가 줄어드는 속도를 <span class=\"unit\">mol dm-3 s-1</span> 단위로 계산하시오 (calculate). 기체의 몰 부피는 24.0 <span class=\"unit\">dm3 mol-1</span>로 해요.</p>",
      hints: [
        // EN: Convert 0.80 cm³ s⁻¹ into mol s⁻¹ of CO<sub>2</sub> (24.0 dm³ = 24 000 cm³).
        "0.80 cm³ s⁻¹을 CO<sub>2</sub>의 mol s⁻¹로 바꿔요(24.0 dm³ = 24 000 cm³).",
        // EN: Two mol of HCl are used for each mol of CO<sub>2</sub>. Then divide by the volume of the solution in dm³.
        "CO<sub>2</sub> 1 mol당 HCl 2 mol이 쓰여요. 그다음 용액의 부피(dm³)로 나눠요.",
      ],
      // EN: <div class="worked__math">CO<sub>2</sub>: 0.80 / 24 000 = 3.33 × 10<sup>−5</sup> mol s<sup>−1</sup></div><div class="worked__math">HCl: 2 × 3.33 × 10<sup>−5</sup> = 6.67 × 10<sup>−5</sup> mol s<sup>−1</sup></div><div class="worked__math">rate = 6.67 × 10<sup>−5</sup> / 0.0500 = <b>1.3 × 10<sup>−3</sup> <span class="unit">mol dm-3 s-1</span></b></div>
      solution: "<div class=\"worked__math\">CO<sub>2</sub>: 0.80 / 24 000 = 3.33 × 10<sup>−5</sup> mol s<sup>−1</sup></div><div class=\"worked__math\">HCl: 2 × 3.33 × 10<sup>−5</sup> = 6.67 × 10<sup>−5</sup> mol s<sup>−1</sup></div><div class=\"worked__math\">속도 = 6.67 × 10<sup>−5</sup> / 0.0500 = <b>1.3 × 10<sup>−3</sup> <span class=\"unit\">mol dm-3 s-1</span></b></div>",
    },

    // ── r2-2-q038 · numeric · challenge · SL · Reactivity 2.2.1 · 2 marks
    "r2-2-q038": {
      // EN: <p>A reaction gives off carbon dioxide and is followed by mass loss. A tangent to the mass lost–time curve at 30 <span class="unit">s</span> passes through (0 <span class="unit">s</span>, 0.140 <span class="unit">g</span>) and (80 <span class="unit">s</span>, 0.420 <span class="unit">g</span>).</p><p>Calculate the rate of formation of CO<sub>2</sub> at 30 <span class="unit">s</span>, in <span class="unit">mol s-1</span>.</p>
      stem: "<p>어떤 반응에서 이산화 탄소가 나오고 질량 감소로 반응을 추적해요. 줄어든 질량-시간 곡선의 30 <span class=\"unit\">s</span>에서의 접선이 (0 <span class=\"unit\">s</span>, 0.140 <span class=\"unit\">g</span>)과 (80 <span class=\"unit\">s</span>, 0.420 <span class=\"unit\">g</span>)을 지나요.</p><p>30 <span class=\"unit\">s</span>에서 CO<sub>2</sub>가 생기는 속도를 <span class=\"unit\">mol s-1</span> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: First find the gradient in g s⁻¹.
        "먼저 기울기를 g s⁻¹ 단위로 구해요.",
        // EN: Divide by the molar mass of CO<sub>2</sub>, 44.01 g mol⁻¹.
        "CO<sub>2</sub>의 몰 질량 44.01 g mol⁻¹로 나눠요.",
      ],
      // EN: <div class="worked__math">gradient = (0.420 − 0.140) / 80 = 0.00350 g s<sup>−1</sup></div><div class="worked__math">rate = 0.00350 / 44.01 = <b>7.95 × 10<sup>−5</sup> <span class="unit">mol s-1</span></b></div>
      solution: "<div class=\"worked__math\">기울기 = (0.420 − 0.140) / 80 = 0.00350 g s<sup>−1</sup></div><div class=\"worked__math\">속도 = 0.00350 / 44.01 = <b>7.95 × 10<sup>−5</sup> <span class=\"unit\">mol s-1</span></b></div>",
    },

    // ── r2-2-q039 · multi · challenge · SL · Reactivity 2.2.3 · 2 marks
    "r2-2-q039": {
      // EN: <p>Excess marble chips react with hydrochloric acid (run 1). In run 2 the final volume of CO<sub>2</sub> is the <strong>same</strong> but the initial rate is <strong>higher</strong>. Which single changes could explain run 2? Select <strong>all</strong> that apply.</p>
      stem: "<p>과량의 대리석 조각이 염산과 반응해요(실험 1). 실험 2에서는 CO<sub>2</sub>의 최종 부피가 <strong>같고</strong> 초기 속도는 <strong>더 높아요</strong>. 실험 2를 설명할 수 있는 단일 변화를 <strong>모두</strong> 고르시오.</p>",
      options: [
        // EN: The same mass of marble as smaller chips.
        "같은 질량의 대리석을 더 작은 조각으로 쓴다.",
        // EN: A higher temperature.
        "온도를 더 높인다.",
        // EN: The same amount of acid in half the volume (twice the concentration).
        "같은 양의 산을 절반의 부피로 쓴다(농도가 두 배).",
        // EN: Twice the concentration of acid, same volume.
        "산의 농도를 두 배로 하고 부피는 같게 한다.",
        // EN: A larger volume of the same acid.
        "같은 산을 더 큰 부피로 쓴다.",
      ],
      hints: [
        // EN: Final volume depends only on the amount of the limiting reactant (the acid).
        "최종 부피는 한계 반응물(산)의 양에만 따라 정해져요.",
        // EN: Rate depends on concentration, surface area and temperature.
        "속도는 농도, 표면적, 온도에 따라 정해져요.",
      ],
      // EN: <p>Any change that raises the rate while keeping the amount (mol) of acid fixed fits: larger surface area, higher temperature, or the same moles at higher concentration.</p>
      solution: "<p>산의 양(mol)을 그대로 두면서 속도를 높이는 변화는 모두 맞아요. 표면적을 늘리기, 온도를 높이기, 같은 몰 수를 더 높은 농도로 쓰기예요.</p>",
      misconception: {
        // EN (option D): This doubles the amount of the limiting acid, so the final volume doubles too.
        "3": "한계 반응물인 산의 양이 두 배가 되므로 최종 부피도 두 배가 돼요.",
        // EN (option E): More acid of the same concentration: the rate stays about the same, but there is more acid, so more gas forms.
        "4": "같은 농도의 산을 더 많이 쓰면 속도는 거의 같지만 산이 더 많으므로 기체가 더 많이 생겨요.",
      },
    },

    // ── r2-2-q040 · short · challenge · SL · Reactivity 2.2.4 · 3 marks
    "r2-2-q040": {
      // EN: <p>The combustion of methane is very exothermic, yet a mixture of methane and air does not react at room temperature until a spark is applied. Once lit, it keeps burning. Explain these observations.</p>
      stem: "<p>메테인의 연소는 매우 발열이지만, 메테인과 공기의 혼합물은 불꽃을 대기 전에는 실온에서 반응하지 않아요. 한번 불이 붙으면 계속 타요. 이 관찰을 설명하시오 (explain).</p>",
      hints: [
        // EN: ΔH tells you how much energy is released, not how fast.
        "ΔH는 에너지가 얼마나 방출되는지를 알려 줄 뿐, 얼마나 빠른지는 알려 주지 않아요.",
        // EN: Where does the energy for the next molecules come from once it is burning?
        "일단 타기 시작하면 다음 분자들에게 필요한 에너지는 어디서 올까요?",
      ],
      // EN: <p>Thermodynamics (ΔH) and kinetics (Ea) are different questions. A very exothermic reaction can be very slow if Ea is high. (Reactivity 1 link.)</p>
      solution: "<p>열역학(ΔH)과 반응 속도론(Ea)은 서로 다른 질문이에요. Ea가 높으면 매우 발열인 반응도 매우 느릴 수 있어요. (Reactivity 1과의 연결.)</p>",
      // EN: <p>The activation energy is high, so at room temperature almost no molecules have E ≥ Ea and the rate is negligible. The spark gives some molecules enough energy to react. The reaction is exothermic, so the energy released heats nearby molecules so that a large proportion have E ≥ Ea, and the reaction continues.</p>
      answer: "<p>활성화 에너지가 높아서 실온에서는 E ≥ Ea인 분자가 거의 없고 속도는 무시할 정도예요. 불꽃은 일부 분자에 반응할 만큼의 에너지를 줘요. 반응이 발열이므로 방출된 에너지가 주변 분자를 데워서 E ≥ Ea인 분자의 비율이 커지고 반응이 계속돼요.</p>",
      markscheme: [
        // EN: High activation energy: very few particles have E ≥ Ea at room temperature.
        "활성화 에너지가 높음: 실온에서 E ≥ Ea인 입자가 매우 적음.",
        // EN: The spark supplies energy so that some collisions have E ≥ Ea.
        "불꽃이 에너지를 공급해서 일부 충돌이 E ≥ Ea가 됨.",
        // EN: Energy released by the exothermic reaction raises the temperature, so more particles have E ≥ Ea and the reaction sustains itself.
        "발열 반응에서 방출된 에너지가 온도를 높여서 E ≥ Ea인 입자가 더 많아지고 반응이 스스로 지속됨.",
      ],
    },

    // ── r2-2-q041 · short · challenge · SL · Reactivity 2.2.5 · 2 marks
    "r2-2-q041": {
      // EN: <p>A student writes: “A catalyst speeds up a reaction because it gives the particles more energy, so more of them have enough energy to react.” Identify the error and correct it.</p>
      stem: "<p>한 학생이 이렇게 썼어요. “촉매는 입자에 에너지를 더 주기 때문에 반응을 빠르게 한다. 그래서 반응할 만큼 에너지가 충분한 입자가 더 많아진다.” 오류를 찾고 (identify) 바로잡으시오.</p>",
      hints: [
        // EN: What changes the energy of particles? What does a catalyst change instead?
        "무엇이 입자의 에너지를 바꿀까요? 촉매는 대신 무엇을 바꿀까요?",
      ],
      // EN: <p>Only temperature changes the particle energies. The catalyst moves the Ea line, not the curve.</p>
      solution: "<p>입자의 에너지를 바꾸는 것은 온도뿐이에요. 촉매는 곡선이 아니라 Ea 선을 옮겨요.</p>",
      // EN: <p>A catalyst does not change the energy of the particles (the distribution is the same at the same temperature). It provides an alternative pathway with a lower activation energy, so more of the existing particles have E ≥ Ea(cat).</p>
      answer: "<p>촉매는 입자의 에너지를 바꾸지 않아요(같은 온도에서 분포는 같아요). 촉매는 활성화 에너지가 더 낮은 다른 경로를 제공하므로, 이미 있는 입자 중 E ≥ Ea(cat)인 입자가 더 많아져요.</p>",
      markscheme: [
        // EN: Error: a catalyst does not increase the (kinetic) energy of the particles / the Maxwell–Boltzmann curve is unchanged.
        "오류: 촉매는 입자의 (운동) 에너지를 높이지 않음 / 맥스웰–볼츠만 곡선은 변하지 않음.",
        // EN: Correction: alternative pathway with lower Ea, so a greater proportion of particles have E ≥ Ea(cat).
        "바로잡기: Ea가 더 낮은 다른 경로가 있으므로 E ≥ Ea(cat)인 입자의 비율이 더 큼.",
      ],
    },

  }
});
