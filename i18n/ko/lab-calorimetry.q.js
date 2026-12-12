/* lab-calorimetry — ko question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ko', 'lab-calorimetry', {
  questions: {

    // ── lab-calorimetry-q001 · mcq · foundation · SL · Reactivity 1.1.4 · 1 mark
    "lab-calorimetry-q001": {
      // EN: <p>In a neutralization experiment, a student records the temperature of the acid in the cup every 30 s for 2.5 min before adding the alkali. What is the main reason for doing this?</p>
      stem: "<p>중화 실험에서 한 학생이 알칼리를 넣기 전 2.5 min 동안 30 s마다 컵 속 산의 온도를 기록해요. 이렇게 하는 가장 중요한 이유는 무엇일까요?</p>",
      options: [
        // EN: To warm the acid so that the reaction is faster.
        "반응이 더 빨라지도록 산을 데우기 위해서.",
        // EN: To obtain a reliable starting temperature and check that it is steady before the reaction.
        "믿을 수 있는 처음 온도를 얻고, 반응 전에 온도가 안정되어 있는지 확인하기 위해서.",
        // EN: To allow the thermometer to be calibrated against the alkali.
        "알칼리를 기준으로 온도계를 보정하기 위해서.",
        // EN: To measure how quickly the acid loses heat to the cup.
        "산이 컵으로 열을 얼마나 빨리 잃는지 측정하기 위해서.",
      ],
      hints: [
        // EN: Δ<i>T</i> is a final temperature minus a starting temperature. How do you know the starting temperature is reliable?
        "Δ<i>T</i>는 나중 온도에서 처음 온도를 뺀 값이에요. 처음 온도가 믿을 만하다는 것을 어떻게 알 수 있을까요?",
      ],
      // EN: <p>Several steady readings before mixing give a reliable starting temperature (their mean) and show that the temperature is not drifting. Δ<i>T</i> is then the extrapolated temperature minus this value.</p>
      solution: "<p>섞기 전에 안정된 눈금이 여러 개 있으면 믿을 수 있는 처음 온도(그 평균)를 얻고, 온도가 계속 변하고 있지 않다는 것도 확인할 수 있어요. 그러면 Δ<i>T</i>는 외삽한 온도에서 이 값을 뺀 값이에요.</p>",
      misconception: {
        // EN (option A): The reaction between a strong acid and a strong base is very fast already. Warming the acid would also make the final temperature higher and spoil Δ<i>T</i>.
        "0": "강산과 강염기의 반응은 이미 매우 빨라요. 산을 데우면 나중 온도도 높아져서 Δ<i>T</i>를 망쳐요.",
        // EN (option C): The readings come from the acid alone and do not calibrate anything. Calibration needs a known fixed point such as ice and water.
        "2": "눈금은 산만 읽은 것이어서 아무것도 보정하지 않아요. 보정에는 얼음물 같은 알려진 기준점이 필요해요.",
        // EN (option D): Before mixing there is almost no temperature difference between the acid and the room, so very little heat is lost. The readings are for the starting temperature.
        "3": "섞기 전에는 산과 실온의 온도 차이가 거의 없으므로 잃는 열도 아주 적어요. 이 눈금은 처음 온도를 얻기 위한 거예요.",
      },
    },

    // ── lab-calorimetry-q002 · mcq · foundation · SL · Reactivity 1.1.4 · 1 mark
    "lab-calorimetry-q002": {
      // EN: <p>25.0 cm<sup>3</sup> of 1.00 mol dm<sup>-3</sup> hydrochloric acid is mixed with 25.0 cm<sup>3</sup> of 1.00 mol dm<sup>-3</sup> sodium hydroxide solution in an insulated cup. Assume both solutions have a density of 1.00 g cm<sup>-3</sup>. What value of <i>m</i> should be used in <i>Q</i> = <i>mc</i>Δ<i>T</i>?</p>
      stem: "<p>1.00 mol dm<sup>-3</sup> 염산 25.0 cm<sup>3</sup>를 1.00 mol dm<sup>-3</sup> 수산화 나트륨 용액 25.0 cm<sup>3</sup>와 단열 컵에서 섞어요. 두 용액의 밀도는 모두 1.00 g cm<sup>-3</sup>이라고 가정해요. <i>Q</i> = <i>mc</i>Δ<i>T</i>에서 <i>m</i>으로 어떤 값을 써야 할까요?</p>",
      options: [
        // EN: 25.0 g, the mass of the acid.
        "25.0 g, 산의 질량.",
        // EN: 1.91 g, the mass of the HCl and NaOH that react.
        "1.91 g, 반응하는 HCl과 NaOH의 질량.",
        // EN: 50.0 g, the mass of the whole solution.
        "50.0 g, 용액 전체의 질량.",
        // EN: 50.0 g plus the mass of the cup.
        "50.0 g에 컵의 질량을 더한 값.",
      ],
      hints: [
        // EN: <i>m</i> is the mass of the liquid whose temperature changes.
        "<i>m</i>은 온도가 변하는 액체의 질량이에요.",
      ],
      // EN: <p>The solution that is heated has a volume of 25.0 + 25.0 = 50.0 cm<sup>3</sup>, which is 50.0 g at 1.00 g cm<sup>-3</sup>. It is the mass of the whole mixture, not of one reactant and not of the solutes.</p>
      solution: "<p>가열되는 용액의 부피는 25.0 + 25.0 = 50.0 cm<sup>3</sup>이고, 1.00 g cm<sup>-3</sup>에서 50.0 g이에요. 반응물 하나나 용질의 질량이 아니라 혼합물 전체의 질량이에요.</p>",
      misconception: {
        // EN (option A): The energy warms all of the liquid in the cup, including the added alkali. Using only the acid would make <i>Q</i> too small.
        "0": "에너지는 넣어 준 알칼리를 포함해 컵 속의 모든 액체를 데워요. 산만 쓰면 <i>Q</i>가 너무 작아져요.",
        // EN (option B): The mass of dissolved chemicals is tiny. The energy warms the water in the solution, so <i>m</i> is the mass of the whole solution.
        "1": "녹아 있는 화학 물질의 질량은 아주 작아요. 에너지는 용액 속의 물을 데우므로 <i>m</i>은 용액 전체의 질량이에요.",
        // EN (option D): In the course, <i>Q</i> = <i>mc</i>Δ<i>T</i> is applied to the solution only. A polystyrene cup absorbs very little energy and its heat capacity is not included.
        "3": "교육과정에서 <i>Q</i> = <i>mc</i>Δ<i>T</i>는 용액에만 적용해요. 폴리스타이렌 컵이 흡수하는 에너지는 아주 적고, 컵의 열용량은 포함하지 않아요.",
      },
    },

    // ── lab-calorimetry-q003 · mcq · foundation · SL · Reactivity 1.1.4 · 1 mark
    "lab-calorimetry-q003": {
      // EN: <p>A student burns ethanol in a spirit burner under a can of water. Which action is the safest way to put the flame out and handle the apparatus?</p>
      stem: "<p>한 학생이 물이 든 캔 아래에서 알코올램프로 ethanol을 태워요. 불을 끄고 장치를 다루는 가장 안전한 방법은 무엇일까요?</p>",
      options: [
        // EN: Put the cap on the burner, and let the can and water cool before touching them.
        "램프에 뚜껑을 덮고, 캔과 물이 식은 뒤에 만진다.",
        // EN: Blow the flame out, then move the burner away from the can with bare fingers.
        "불을 불어서 끈 다음, 맨손가락으로 램프를 캔에서 치운다.",
        // EN: Pour more ethanol into the burner while it is still alight, to keep the experiment going.
        "실험을 계속하려고 불이 켜져 있는 램프에 ethanol을 더 붓는다.",
        // EN: Wet a cloth in ethanol and cover the burner.
        "ethanol에 적신 천으로 램프를 덮는다.",
      ],
      hints: [
        // EN: Alcohols are flammable. How do you stop the fuel burning without adding to the hazard?
        "알코올은 인화성이에요. 위험을 늘리지 않고 연료가 타는 것을 멈추려면 어떻게 해야 할까요?",
      ],
      // EN: <p>The flame is put out by putting the cap on the burner, which also stops the fuel evaporating. The can, clamp and water are hot, so they must cool before being handled.</p>
      solution: "<p>불은 램프에 뚜껑을 덮어서 끄고, 이렇게 하면 연료가 증발하는 것도 막을 수 있어요. 캔, 클램프, 물은 뜨거우므로 식은 뒤에 다뤄야 해요.</p>",
      misconception: {
        // EN (option B): Blowing can spread burning vapour or scatter the fuel. The burner and the can are also hot. Use the cap, and do not touch hot apparatus.
        "1": "입으로 불면 타는 증기가 퍼지거나 연료가 튈 수 있어요. 램프와 캔도 뜨거워요. 뚜껑을 쓰고, 뜨거운 장치는 만지지 마세요.",
        // EN (option C): Never refill a burner that is alight or hot: the vapour can ignite and the burner can flash back. Put the flame out and let it cool first.
        "2": "불이 켜져 있거나 뜨거운 램프에는 절대 연료를 다시 채우지 마세요. 증기에 불이 붙고 불길이 역류할 수 있어요. 먼저 불을 끄고 식히세요.",
        // EN (option D): Ethanol is flammable and would add fuel to the fire. Use the cap, or a damp cloth that has no fuel on it.
        "3": "ethanol은 인화성이라 불에 연료를 더하는 셈이에요. 뚜껑을 쓰거나 연료가 묻지 않은 젖은 천을 쓰세요.",
      },
    },

    // ── lab-calorimetry-q004 · numeric · exam · SL · Reactivity 1.1.4 · 3 marks
    "lab-calorimetry-q004": {
      // EN: <p>50.0 cm<sup>3</sup> of 2.00 mol dm<sup>-3</sup> hydrochloric acid is added to 50.0 cm<sup>3</sup> of 1.00 mol dm<sup>-3</sup> sodium hydroxide solution in an insulated cup. The corrected temperature rise is 6.7 K. Assume a density of 1.00 g cm<sup>-3</sup> and <i>c</i> = 4.18 J g<sup>-1</sup> K<sup>-1</sup> for the solution. Calculate the enthalpy change of neutralization, in kJ mol<sup>-1</sup>, with its sign.</p>
      stem: "<p>2.00 mol dm<sup>-3</sup> 염산 50.0 cm<sup>3</sup>를 1.00 mol dm<sup>-3</sup> 수산화 나트륨 용액 50.0 cm<sup>3</sup>가 든 단열 컵에 넣어요. 보정한 온도 상승은 6.7 K이에요. 용액의 밀도는 1.00 g cm<sup>-3</sup>이고 <i>c</i> = 4.18 J g<sup>-1</sup> K<sup>-1</sup>이라고 가정해요. 중화 엔탈피 변화를 부호를 포함해 kJ mol<sup>-1</sup> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: Which reactant is limiting? <i>n</i> = <i>c</i> × <i>V</i> for each, and the equation is 1 : 1.
        "어느 반응물이 한계 반응물일까요? 각각 <i>n</i> = <i>c</i> × <i>V</i>이고, 반응식은 1 : 1이에요.",
        // EN: Δ<i>H</i> = −<i>Q</i> ÷ <i>n</i>, with <i>Q</i> in kJ.
        "Δ<i>H</i> = −<i>Q</i> ÷ <i>n</i>이고, <i>Q</i>는 kJ 단위예요.",
      ],
      // EN: <div class="worked__math"><i>m</i> = 50.0 + 50.0 = 100.0 g</div><div class="worked__math"><i>Q</i> = 100.0 × 4.18 × 6.7 = 2801 J = 2.801 kJ</div><div class="worked__math"><i>n</i>(HCl) = 2.00 × 0.0500 = 0.100 mol; <i>n</i>(NaOH) = 1.00 × 0.0500 = 0.0500 mol (limiting)</div><div class="worked__math">Δ<i>H</i> = −2.801 ÷ 0.0500 = −56.0 kJ mol<sup>-1</sup></div><p>The negative sign shows the reaction is exothermic. If you used the amount of the acid in excess (0.100 mol) you would get −28.0 kJ mol<sup>-1</sup>, which is wrong.</p>
      solution: "<div class=\"worked__math\"><i>m</i> = 50.0 + 50.0 = 100.0 g</div><div class=\"worked__math\"><i>Q</i> = 100.0 × 4.18 × 6.7 = 2801 J = 2.801 kJ</div><div class=\"worked__math\"><i>n</i>(HCl) = 2.00 × 0.0500 = 0.100 mol; <i>n</i>(NaOH) = 1.00 × 0.0500 = 0.0500 mol (한계 반응물)</div><div class=\"worked__math\">Δ<i>H</i> = −2.801 ÷ 0.0500 = −56.0 kJ mol<sup>-1</sup></div><p>음수 부호는 반응이 발열 반응임을 나타내요. 남는 산의 양(0.100 mol)을 쓰면 −28.0 kJ mol<sup>-1</sup>이 되는데, 이것은 틀린 값이에요.</p>",
    },

    // ── lab-calorimetry-q005 · mcq · foundation · SL · Reactivity 1.1.4 · 1 mark
    "lab-calorimetry-q005": {
      // EN: <p>On a graph of temperature against time for a neutralization, a line of best fit is drawn through the cooling readings and extended back to the time of mixing. What is the purpose of this?</p>
      stem: "<p>중화 반응의 온도–시간 그래프에서 냉각 구간의 눈금에 가장 잘 맞는 직선을 긋고 섞은 시각까지 거꾸로 연장해요. 이렇게 하는 목적은 무엇일까요?</p>",
      options: [
        // EN: To remove random errors from the thermometer readings.
        "온도계 눈금의 우연 오차를 없애기 위해서.",
        // EN: To correct for the heat absorbed by the cup.
        "컵이 흡수한 열을 보정하기 위해서.",
        // EN: To find the time at which the reaction finishes.
        "반응이 끝나는 시각을 찾기 위해서.",
        // EN: To estimate the temperature the solution would have reached if no heat had been lost after mixing.
        "섞은 뒤 열 손실이 없었다면 용액이 도달했을 온도를 추정하기 위해서.",
      ],
      hints: [
        // EN: What happens to the temperature of the solution as soon as it is warmer than the room?
        "용액이 실온보다 따뜻해지는 순간 온도는 어떻게 될까요?",
      ],
      // EN: <p>The solution starts to lose heat the moment the reaction starts, so the highest reading is lower than the temperature reached by the reaction. Extending the cooling line back to the time of mixing estimates the temperature with no heat loss, and so gives a larger, more accurate Δ<i>T</i>.</p>
      solution: "<p>용액은 반응이 시작되는 순간부터 열을 잃기 시작하므로, 가장 높은 눈금은 반응이 실제로 도달한 온도보다 낮아요. 냉각 직선을 섞은 시각까지 연장하면 열 손실이 없을 때의 온도를 추정할 수 있고, 그래서 더 크고 더 정확한 Δ<i>T</i>를 얻어요.</p>",
      misconception: {
        // EN (option A): A line of best fit does reduce the effect of scatter, but that is not why it is extended back. The extension estimates the temperature at the moment of mixing.
        "0": "가장 잘 맞는 직선은 흩어짐의 영향을 줄이긴 하지만, 거꾸로 연장하는 이유는 그게 아니에요. 연장은 섞은 순간의 온도를 추정하기 위한 거예요.",
        // EN (option B): Heat absorbed by the cup is not corrected by extrapolation, and is not part of the course. The extension deals with heat lost to the surroundings.
        "1": "컵이 흡수한 열은 외삽으로 보정되지 않고, 교육과정에도 없어요. 연장은 주변으로 빠져나간 열을 다뤄요.",
        // EN (option C): A reaction between a strong acid and a strong base is complete almost at once, at the time of mixing. The time at which the line meets the mixing time is not the end of the reaction.
        "2": "강산과 강염기의 반응은 섞는 순간 거의 곧바로 끝나요. 직선이 섞은 시각과 만나는 시각은 반응이 끝나는 시각이 아니에요.",
      },
    },

    // ── lab-calorimetry-q006 · numeric · exam · SL · Reactivity 1.1.4 · 2 marks
    "lab-calorimetry-q006": {
      // EN: <p>A solution is steady at 19.8 °C until two reagents are mixed at 3.0 min. After mixing, the temperature reaches a maximum and then falls in a straight line. The readings are 26.1 °C at 5.0 min, 25.8 °C at 6.0 min and 25.5 °C at 7.0 min. Extrapolate the cooling line back to 3.0 min and find the corrected temperature change, in K.</p>
      stem: "<p>두 시약을 3.0 min에 섞기 전까지 용액은 19.8 °C로 일정해요. 섞은 뒤 온도는 최고점에 이르고 나서 직선으로 내려가요. 눈금은 5.0 min에 26.1 °C, 6.0 min에 25.8 °C, 7.0 min에 25.5 °C예요. 냉각 직선을 3.0 min까지 외삽 (extrapolate)해 보정한 온도 변화를 K 단위로 구하시오.</p>",
      hints: [
        // EN: The line falls by the same amount every minute. How much?
        "직선은 1 min마다 같은 양만큼 내려가요. 얼마일까요?",
        // EN: Go back from 5.0 min to 3.0 min: 2 minutes of cooling to add back.
        "5.0 min에서 3.0 min으로 거슬러 가요. 2 min만큼의 냉각을 더해 줘야 해요.",
      ],
      // EN: <div class="worked__math">fall per minute = 26.1 − 25.8 = 0.3 °C</div><div class="worked__math"><i>T</i> at 3.0 min = 26.1 + 2 × 0.3 = 26.7 °C</div><div class="worked__math">Δ<i>T</i> = 26.7 − 19.8 = 6.9 K</div><p>The highest reading alone would give a smaller Δ<i>T</i>, because it does not allow for the heat lost before the maximum.</p>
      solution: "<div class=\"worked__math\">1 min당 내려간 양 = 26.1 − 25.8 = 0.3 °C</div><div class=\"worked__math\">3.0 min에서의 <i>T</i> = 26.1 + 2 × 0.3 = 26.7 °C</div><div class=\"worked__math\">Δ<i>T</i> = 26.7 − 19.8 = 6.9 K</div><p>가장 높은 눈금만 쓰면 최고점에 이르기 전에 잃은 열을 고려하지 못하므로 더 작은 Δ<i>T</i>가 나와요.</p>",
    },

    // ── lab-calorimetry-q007 · mcq · exam · SL · Reactivity 1.1.4 · 1 mark
    "lab-calorimetry-q007": {
      // EN: <p>A student burns ethanol in a spirit burner to heat water in a can, and calculates an enthalpy change of combustion of −690 kJ mol<sup>-1</sup>. The textbook value is −1367 kJ mol<sup>-1</sup>. Which is the main reason for the large difference?</p>
      stem: "<p>한 학생이 알코올램프로 ethanol을 태워 캔 속의 물을 가열하고, 연소 엔탈피 변화를 −690 kJ mol<sup>-1</sup>로 계산했어요. 교과서 값은 −1367 kJ mol<sup>-1</sup>이에요. 이렇게 크게 차이 나는 가장 큰 이유는 무엇일까요?</p>",
      options: [
        // EN: The ethanol was not all used up, so the amount burned was too large.
        "ethanol이 다 쓰이지 않아서 탄 양이 너무 크게 나왔다.",
        // EN: Most of the energy released by the flame heated the air and the apparatus instead of the water, so Δ<i>T</i> was too small.
        "불꽃이 낸 에너지 대부분이 물이 아니라 공기와 장치를 데워서 Δ<i>T</i>가 너무 작았다.",
        // EN: The combustion of ethanol is less exothermic at lower temperatures.
        "ethanol의 연소는 낮은 온도에서 발열이 더 작다.",
        // EN: The water absorbed energy to change state, so its temperature did not rise as much.
        "물이 상태 변화에 에너지를 흡수해서 온도가 덜 올랐다.",
      ],
      hints: [
        // EN: In an open spirit burner, where does the energy go besides the water?
        "뚜껑 없는 알코올램프에서 에너지는 물 말고 어디로 갈까요?",
      ],
      // EN: <p>Only a fraction of the energy from the flame reaches the water in the can. The rest warms the air and the burner and can, and is lost. Δ<i>T</i> is too small, so <i>Q</i> and |Δ<sub>c</sub><i>H</i>| are too small. Incomplete combustion and evaporation of fuel also contribute, but the heat lost to the air is the main cause.</p>
      solution: "<p>불꽃이 낸 에너지 중 일부만 캔 속의 물에 전달돼요. 나머지는 공기, 램프, 캔을 데우고 사라져요. Δ<i>T</i>가 너무 작으므로 <i>Q</i>와 |Δ<sub>c</sub><i>H</i>|도 너무 작아요. 불완전 연소와 연료의 증발도 영향을 주지만, 가장 큰 원인은 공기로 잃은 열이에요.</p>",
      misconception: {
        // EN (option A): The amount burned comes from the loss in mass of the burner, so it is measured. An unburnt remainder does not explain a result that is about half the true value.
        "0": "탄 양은 램프의 질량 감소로 구하므로 측정된 값이에요. 타지 않고 남은 양으로는 참값의 약 절반인 결과를 설명할 수 없어요.",
        // EN (option C): The textbook value is for standard conditions and the difference in Δ<i>H</i> between room temperature and flame temperature is small. It cannot explain a 50 % error.
        "2": "교과서 값은 표준 조건에서의 값이고, 실온과 불꽃 온도 사이의 Δ<i>H</i> 차이는 작아요. 50 % 오차를 설명할 수 없어요.",
        // EN (option D): The water in the can stays liquid at about 20–50 °C: there is no change of state, so no energy is used that way.
        "3": "캔 속의 물은 약 20–50 °C에서 액체 상태로 있어요. 상태 변화가 없으므로 그런 데 쓰이는 에너지도 없어요.",
      },
    },

    // ── lab-calorimetry-q008 · numeric · exam · SL · Reactivity 1.1.4 · 3 marks
    "lab-calorimetry-q008": {
      // EN: <p>A spirit burner containing propan-1-ol, <span class="chem">C3H7OH</span> (<i>M</i> = 60.11 g mol<sup>-1</sup>), heats 200.0 g of water. The corrected temperature rise of the water is 11.5 K. The mass of the burner and fuel falls by 0.78 g. Calculate the enthalpy change of combustion of propan-1-ol, in kJ mol<sup>-1</sup>, with its sign. Use <i>c</i> = 4.18 J g<sup>-1</sup> K<sup>-1</sup>.</p>
      stem: "<p>propan-1-ol, <span class=\"chem\">C3H7OH</span> (<i>M</i> = 60.11 g mol<sup>-1</sup>)이 든 알코올램프로 물 200.0 g을 가열해요. 물의 보정한 온도 상승은 11.5 K이에요. 램프와 연료의 질량은 0.78 g 줄어요. propan-1-ol의 연소 엔탈피 변화를 부호를 포함해 kJ mol<sup>-1</sup> 단위로 계산하시오 (calculate). <i>c</i> = 4.18 J g<sup>-1</sup> K<sup>-1</sup>을 쓰세요.</p>",
      hints: [
        // EN: <i>m</i> in <i>Q</i> = <i>mc</i>Δ<i>T</i> is the mass of water, not of the fuel.
        "<i>Q</i> = <i>mc</i>Δ<i>T</i>의 <i>m</i>은 연료가 아니라 물의 질량이에요.",
        // EN: <i>n</i> is the mass of fuel burned divided by its molar mass.
        "<i>n</i>은 탄 연료의 질량을 몰 질량으로 나눈 값이에요.",
      ],
      // EN: <div class="worked__math"><i>Q</i> = 200.0 × 4.18 × 11.5 = 9614 J = 9.614 kJ</div><div class="worked__math"><i>n</i> = 0.78 ÷ 60.11 = 0.01298 mol</div><div class="worked__math">Δ<sub>c</sub><i>H</i> = −9.614 ÷ 0.01298 = −741 kJ mol<sup>-1</sup></div><p>This is only about 37 % of the textbook value (−2021 kJ mol<sup>-1</sup>), which is typical of a spirit burner because of heat loss.</p>
      solution: "<div class=\"worked__math\"><i>Q</i> = 200.0 × 4.18 × 11.5 = 9614 J = 9.614 kJ</div><div class=\"worked__math\"><i>n</i> = 0.78 ÷ 60.11 = 0.01298 mol</div><div class=\"worked__math\">Δ<sub>c</sub><i>H</i> = −9.614 ÷ 0.01298 = −741 kJ mol<sup>-1</sup></div><p>이는 교과서 값(−2021 kJ mol<sup>-1</sup>)의 약 37 %에 불과한데, 열 손실 때문에 알코올램프에서는 흔한 결과예요.</p>",
    },

    // ── lab-calorimetry-q009 · short · exam · SL · Reactivity 1.1.4 · 2 marks
    "lab-calorimetry-q009": {
      // EN: <p>Spirit-burner experiments give enthalpy changes of combustion of alcohols that are much smaller in size than the literature values. State <strong>two</strong> different reasons for this, and for each say how it affects the calculated value.</p>
      stem: "<p>알코올램프 실험으로 구한 알코올의 연소 엔탈피 변화는 문헌값보다 크기가 훨씬 작아요. 그 이유를 서로 다른 <strong>두 가지</strong> 들고 (state), 각각이 계산값에 어떤 영향을 주는지 말하시오.</p>",
      hints: [
        // EN: Think about where the energy from the flame can go other than into the water, and about whether the fuel burns completely.
        "불꽃의 에너지가 물 말고 어디로 갈 수 있는지, 연료가 완전히 타는지 생각해 보세요.",
      ],
      // EN: <p>Heat is lost to the surroundings (the air, the apparatus), so not all the energy reaches the water: Δ<i>T</i> and |Δ<i>H</i>| are too small. Also, the combustion is incomplete (soot forms), so less energy is released per mole of fuel: |Δ<i>H</i>| is too small. (Evaporation of fuel making the mass loss too big, or the water formed leaving as vapour, are also accepted.)</p>
      answer: "<p>열이 주변(공기, 장치)으로 빠져나가므로 에너지 전부가 물에 전달되지 않아요. Δ<i>T</i>와 |Δ<i>H</i>|가 너무 작아져요. 또 연소가 불완전해서(그을음이 생겨) 연료 몰당 방출되는 에너지가 줄어요. |Δ<i>H</i>|가 너무 작아져요. (연료가 증발해서 질량 감소가 너무 크게 나오는 것, 또는 생성된 물이 수증기로 빠져나가는 것도 인정돼요.)</p>",
      markscheme: [
        // EN: Heat loss to the surroundings / not all the energy from the flame heats the water, so Δ<i>T</i> (and the calculated |Δ<i>H</i>|) is too small.
        "열이 주변으로 빠져나감 / 불꽃의 에너지 전부가 물을 데우지는 않으므로 Δ<i>T</i>(그리고 계산한 |Δ<i>H</i>|)가 너무 작음.",
        // EN: A second, different reason with its effect: incomplete combustion (less energy per mole); fuel evaporating (n too big); heat absorbed by the can; water formed as vapour not liquid. Do not accept “human error” or “inaccurate apparatus”.
        "효과와 함께 쓴, 서로 다른 두 번째 이유: 불완전 연소(몰당 에너지가 줄어듦), 연료의 증발(n이 너무 큼), 캔이 흡수한 열, 생성된 물이 액체가 아니라 수증기로 존재함. “사람의 실수”나 “부정확한 장치”는 인정하지 않음.",
      ],
    },

    // ── lab-calorimetry-q010 · numeric · exam · SL · Reactivity 1.1.4 · 2 marks
    "lab-calorimetry-q010": {
      // EN: <p>A thermometer is read to ±0.5 °C. The starting temperature of a solution is 21.0 °C and the extrapolated final temperature is 28.0 °C. Calculate the percentage uncertainty in the temperature change.</p>
      stem: "<p>온도계는 ±0.5 °C까지 읽어요. 용액의 처음 온도는 21.0 °C이고 외삽한 나중 온도는 28.0 °C예요. 온도 변화의 백분율 불확도를 계산하시오 (calculate).</p>",
      hints: [
        // EN: Δ<i>T</i> is a difference, so add the absolute uncertainties of the two readings.
        "Δ<i>T</i>는 차이이므로 두 눈금의 절대 불확도를 더해요.",
        // EN: Percentage uncertainty = absolute uncertainty ÷ Δ<i>T</i> × 100.
        "백분율 불확도 = 절대 불확도 ÷ Δ<i>T</i> × 100.",
      ],
      // EN: <div class="worked__math">Δ<i>T</i> = 28.0 − 21.0 = 7.0 K</div><div class="worked__math">absolute uncertainty = 0.5 + 0.5 = ±1.0 K</div><div class="worked__math">% uncertainty = 1.0 ÷ 7.0 × 100 = 14 %</div><p>A temperature rise of only 7 K with a ±0.5 °C thermometer gives a large percentage uncertainty. A digital probe (±0.1 °C) would reduce it to 2.9 %.</p>
      solution: "<div class=\"worked__math\">Δ<i>T</i> = 28.0 − 21.0 = 7.0 K</div><div class=\"worked__math\">절대 불확도 = 0.5 + 0.5 = ±1.0 K</div><div class=\"worked__math\">% 불확도 = 1.0 ÷ 7.0 × 100 = 14 %</div><p>온도 상승이 7 K밖에 안 되는데 ±0.5 °C 온도계를 쓰면 백분율 불확도가 커져요. 디지털 탐침(±0.1 °C)을 쓰면 2.9 %로 줄어요.</p>",
    },

    // ── lab-calorimetry-q011 · mcq · exam · SL · Reactivity 1.1.4 · 1 mark
    "lab-calorimetry-q011": {
      // EN: <p>A student finds an enthalpy change of neutralization of −54.0 kJ mol<sup>-1</sup> with an overall uncertainty of ±4.5 kJ mol<sup>-1</sup>. The textbook value is −57 kJ mol<sup>-1</sup>. Which conclusion is best supported by these data?</p>
      stem: "<p>한 학생이 중화 엔탈피 변화를 −54.0 kJ mol<sup>-1</sup>으로 구했고, 전체 불확도는 ±4.5 kJ mol<sup>-1</sup>이에요. 교과서 값은 −57 kJ mol<sup>-1</sup>이에요. 이 자료가 가장 잘 뒷받침하는 결론은 무엇일까요?</p>",
      options: [
        // EN: The result is wrong, because it is not equal to −57 kJ mol<sup>-1</sup>.
        "결과는 −57 kJ mol<sup>-1</sup>과 같지 않으므로 틀렸다.",
        // EN: The result must be affected by heat loss, because it is less negative than the textbook value.
        "교과서 값보다 덜 음수이므로 결과는 열 손실의 영향을 받았을 것이 틀림없다.",
        // EN: The textbook value lies within the range −58.5 to −49.5 kJ mol<sup>-1</sup>, so the result agrees with it within the uncertainty.
        "교과서 값이 −58.5에서 −49.5 kJ mol<sup>-1</sup>의 범위 안에 있으므로, 결과는 불확도 범위 안에서 교과서 값과 일치한다.",
        // EN: The result is precise because the uncertainty is small.
        "불확도가 작으므로 결과는 정밀하다.",
      ],
      hints: [
        // EN: Write the range of the result: value ± uncertainty. Is the textbook value inside it?
        "결과의 범위를 값 ± 불확도로 써 보세요. 교과서 값이 그 안에 있나요?",
      ],
      // EN: <div class="worked__math">range: −54.0 ± 4.5 = −58.5 to −49.5 kJ mol<sup>-1</sup></div><div class="worked__math">percentage error = 3.0 ÷ 57 × 100 = 5.3 %; percentage uncertainty = 4.5 ÷ 54.0 × 100 = 8.3 %</div><p>The percentage error is smaller than the percentage uncertainty, so the result agrees with the textbook value within its uncertainty. A systematic error cannot be ruled out, but there is no evidence for one.</p>
      solution: "<div class=\"worked__math\">범위: −54.0 ± 4.5 = −58.5 ~ −49.5 kJ mol<sup>-1</sup></div><div class=\"worked__math\">백분율 오차 = 3.0 ÷ 57 × 100 = 5.3 %; 백분율 불확도 = 4.5 ÷ 54.0 × 100 = 8.3 %</div><p>백분율 오차가 백분율 불확도보다 작으므로, 결과는 불확도 범위 안에서 교과서 값과 일치해요. 계통 오차가 없다고 단정할 수는 없지만, 있다는 증거도 없어요.</p>",
      misconception: {
        // EN (option A): No experimental value is exactly equal to the literature value. The question is whether the difference is bigger than the uncertainty. Here the difference is 3.0 and the uncertainty is 4.5.
        "0": "어떤 실험값도 문헌값과 정확히 같지는 않아요. 중요한 것은 차이가 불확도보다 큰지예요. 여기서는 차이가 3.0이고 불확도는 4.5예요.",
        // EN (option B): Heat loss is likely, but these data cannot prove it: the difference (3.0 kJ mol<sup>-1</sup>) is smaller than the uncertainty (4.5), so random error could explain it.
        "1": "열 손실이 있었을 가능성은 크지만 이 자료로 증명할 수는 없어요. 차이(3.0 kJ mol<sup>-1</sup>)가 불확도(4.5)보다 작으므로 우연 오차로도 설명될 수 있어요.",
        // EN (option D): An uncertainty of ±4.5 kJ mol<sup>-1</sup> (8 %) is not small. And precision describes how close repeated results are, not how close they are to the true value.
        "3": "±4.5 kJ mol<sup>-1</sup>(8 %)의 불확도는 작지 않아요. 그리고 정밀도는 반복한 결과끼리 얼마나 가까운지를 나타내는 것이지, 참값에 얼마나 가까운지를 나타내는 것이 아니에요.",
      },
    },

    // ── lab-calorimetry-q012 · multi · challenge · SL · Reactivity 1.1.4 · 1 mark
    "lab-calorimetry-q012": {
      // EN: <p>A neutralization experiment gives a value of Δ<i>H</i> that is less exothermic than expected, because of heat loss. Which <strong>two</strong> changes would reduce the effect of heat loss on the result? Select both.</p>
      stem: "<p>중화 실험에서 열 손실 때문에 Δ<i>H</i>가 예상보다 덜 발열인 값이 나와요. 열 손실이 결과에 주는 영향을 줄이는 변경은 어느 <strong>두 가지</strong>일까요? 두 개를 모두 고르세요.</p>",
      options: [
        // EN: Put a lid on the polystyrene cup.
        "폴리스타이렌 컵에 뚜껑을 덮는다.",
        // EN: Extrapolate the cooling line on the temperature–time graph back to the time of mixing.
        "온도–시간 그래프의 냉각 직선을 섞은 시각까지 거꾸로 외삽한다.",
        // EN: Repeat the experiment three times and calculate the mean of Δ<i>H</i>.
        "실험을 세 번 반복해 Δ<i>H</i>의 평균을 계산한다.",
        // EN: Use a glass thermometer with 0.2 °C divisions.
        "0.2 °C 눈금의 유리 온도계를 쓴다.",
      ],
      hints: [
        // EN: Heat loss is a systematic error. Which changes reduce the loss itself, or correct for it?
        "열 손실은 계통 오차예요. 손실 자체를 줄이거나 보정하는 변경은 무엇일까요?",
      ],
      // EN: <p>A lid reduces the heat lost by evaporation and convection, so there is less loss. Extrapolating the cooling line to the time of mixing corrects the temperature for the heat already lost. Repeating the experiment reduces random error, and a finer thermometer reduces the uncertainty in each reading, but neither deals with heat loss.</p>
      solution: "<p>뚜껑은 증발과 대류로 빠져나가는 열을 줄이므로 손실이 줄어요. 냉각 직선을 섞은 시각까지 외삽하면 이미 잃은 열에 대해 온도를 보정해요. 실험을 반복하면 우연 오차가 줄고, 더 촘촘한 온도계는 각 눈금의 불확도를 줄이지만, 둘 다 열 손실을 해결하지는 못해요.</p>",
      misconception: {
        // EN (option C): Heat loss pushes every run the same way (a systematic error). The mean of several runs has just as much heat loss as each run.
        "2": "열 손실은 모든 실행을 같은 방향으로 치우치게 해요(계통 오차). 여러 번 실행한 평균에도 각 실행만큼의 열 손실이 있어요.",
        // EN (option D): Finer divisions reduce the uncertainty of each reading, but the solution still loses heat and every Δ<i>T</i> is still too small.
        "3": "눈금이 촘촘하면 각 눈금의 불확도는 줄지만, 용액은 여전히 열을 잃고 모든 Δ<i>T</i>는 여전히 너무 작아요.",
      },
    },

    // ── lab-calorimetry-q013 · mcq · exam · SL · Reactivity 1.1.4 · 1 mark
    "lab-calorimetry-q013": {
      // EN: <p>A student compares the enthalpy changes of combustion of methanol, ethanol and propan-1-ol using the same spirit burner, can and balance. Which quantity must be kept the same for a fair comparison?</p>
      stem: "<p>한 학생이 같은 알코올램프, 캔, 저울로 methanol, ethanol, propan-1-ol의 연소 엔탈피 변화를 비교해요. 공정한 비교를 위해 같게 유지해야 하는 양은 무엇일까요?</p>",
      options: [
        // EN: The mass of water in the can and the distance between the flame and the can.
        "캔 속 물의 질량과 불꽃에서 캔까지의 거리.",
        // EN: The mass of fuel burned in each experiment.
        "각 실험에서 탄 연료의 질량.",
        // EN: The final temperature of the water.
        "물의 나중 온도.",
        // EN: The molar mass of the fuel.
        "연료의 몰 질량.",
      ],
      hints: [
        // EN: A controlled variable is something that could change the result if it were different but is not being studied.
        "통제 변인은 달라지면 결과가 바뀔 수 있지만 연구 대상은 아닌 것이에요.",
      ],
      // EN: <p>The mass of water and the flame-to-can distance both affect the temperature rise and the heat lost, so they must be controlled. The mass of fuel burned and the final temperature are measured results, and the molar mass is a property of the fuel.</p>
      solution: "<p>물의 질량과 불꽃에서 캔까지의 거리는 모두 온도 상승과 열 손실에 영향을 주므로 통제해야 해요. 탄 연료의 질량과 나중 온도는 측정하는 결과이고, 몰 질량은 연료의 성질이에요.</p>",
      misconception: {
        // EN (option B): The mass burned depends on the fuel and the time. It is measured, and is used to find <i>n</i>. It does not need to be the same: ΔH is per mole.
        "1": "탄 질량은 연료와 시간에 따라 달라져요. 측정하는 값이고 <i>n</i>을 구하는 데 쓰여요. ΔH는 몰당 값이므로 같을 필요가 없어요.",
        // EN (option C): The final temperature is the dependent variable, not a control. It is measured.
        "2": "나중 온도는 통제 변인이 아니라 종속 변인이에요. 측정하는 값이에요.",
        // EN (option D): The molar mass is a property of the fuel, so it is different for each alcohol. It cannot be controlled.
        "3": "몰 질량은 연료의 성질이므로 알코올마다 달라요. 통제할 수 없어요.",
      },
    },

    // ── lab-calorimetry-q014 · short · challenge · SL · Reactivity 1.1.4 · 2 marks
    "lab-calorimetry-q014": {
      // EN: <p>A student repeats a neutralization experiment in an open glass beaker instead of a polystyrene cup with a lid. Predict the effect on the temperature rise and on the calculated value of Δ<i>H</i>, and explain your prediction.</p>
      stem: "<p>한 학생이 뚜껑 있는 폴리스타이렌 컵 대신 뚜껑 없는 유리 비커로 중화 실험을 반복해요. 온도 상승과 계산한 Δ<i>H</i> 값에 미치는 영향을 예측하고 (predict), 그 예측을 설명하시오 (explain).</p>",
      hints: [
        // EN: What does a poorer insulator do to Δ<i>T</i>? Then what does a smaller Δ<i>T</i> do to <i>Q</i> and Δ<i>H</i>?
        "단열이 나쁘면 Δ<i>T</i>는 어떻게 될까요? 그리고 Δ<i>T</i>가 작아지면 <i>Q</i>와 Δ<i>H</i>는 어떻게 될까요?",
      ],
      // EN: <p>The temperature rise is smaller, because more energy is lost from the open glass beaker to the surroundings (glass conducts heat better than polystyrene, and the open top loses heat by evaporation and convection), and the glass also absorbs some energy. The calculated Δ<i>H</i> is therefore less exothermic (smaller in size, less negative) than before.</p>
      answer: "<p>온도 상승이 더 작아요. 뚜껑 없는 유리 비커에서 주변으로 에너지가 더 많이 빠져나가기 때문이에요(유리는 폴리스타이렌보다 열을 잘 전하고, 열린 윗면에서는 증발과 대류로 열이 빠져나가요). 유리도 에너지를 일부 흡수해요. 그래서 계산한 Δ<i>H</i>는 이전보다 덜 발열이에요(크기가 작고 덜 음수예요).</p>",
      markscheme: [
        // EN: The temperature rise (Δ<i>T</i>) is smaller / the maximum temperature is lower, because more heat is lost to the surroundings (glass is a poorer insulator, open top). Accept: the beaker absorbs some energy.
        "온도 상승(Δ<i>T</i>)이 더 작음 / 최고 온도가 더 낮음. 주변으로 열이 더 많이 빠져나가기 때문임(유리는 단열이 더 나쁘고 윗면이 열려 있음). 인정: 비커가 에너지를 일부 흡수함.",
        // EN: The calculated Δ<i>H</i> is less exothermic / less negative / smaller in magnitude, because <i>Q</i> = <i>mc</i>Δ<i>T</i> is smaller while <i>n</i> is unchanged.
        "계산한 Δ<i>H</i>가 덜 발열 / 덜 음수 / 크기가 더 작음. <i>n</i>은 그대로인데 <i>Q</i> = <i>mc</i>Δ<i>T</i>가 더 작기 때문임.",
      ],
    },

  }
});
