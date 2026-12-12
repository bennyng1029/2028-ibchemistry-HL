/* lab-calorimetry — ko translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ko', 'lab-calorimetry', {
  strings: {

    // page title (browser tab)
    "Lab 11 Measuring enthalpy changes with a calorimeter | IB Chem Lab": "실험 11 열량계로 엔탈피 변화 측정하기 | IB Chem Lab",

    // Measuring enthalpy changes with a calorimeter > page header > p
    "Lab 11 · Reactivity 1.1": "실험 11 · Reactivity 1.1",

    // Measuring enthalpy changes with a calorimeter > page header > h1
    "Measuring enthalpy changes with a calorimeter": "열량계로 엔탈피 변화 측정하기",

    // Measuring enthalpy changes with a calorimeter > page header > span
    "What can be deduced from the temperature change that accompanies a chemical change?": "화학 변화에 따르는 온도 변화로부터 무엇을 알 수 있을까요?",

    // What you need to be able to do > h2
    "What you need to be able to do": "할 수 있어야 하는 것",

    // What you need to be able to do > p
    "This lab practises the skills behind Reactivity 1.1.4. All of it is SL and HL core. Tick each item when you can do it without help.": "이 실험은 Reactivity 1.1.4의 바탕이 되는 기능을 연습해요. 모두 SL과 HL 핵심 내용이에요. 도움 없이 할 수 있으면 각 항목에 체크하세요.",

    // What you need to be able to do > checklist > span
    "Plan a calorimetry experiment (neutralization or combustion): name the independent, dependent and controlled variables, and give real safety precautions.": "열량 측정 실험(중화 또는 연소) 계획하기: 독립 변인, 종속 변인, 통제 변인을 말하고, 실제로 필요한 안전 수칙 쓰기.",

    // What you need to be able to do > checklist > span
    "Record temperature and time in a table with headings, units and uncertainties, including readings <em>before</em> the reaction starts.": "온도와 시간을 머리글, 단위, 불확도와 함께 표에 기록하기. 반응이 시작되기 <em>전</em>의 눈금도 포함하기.",

    // What you need to be able to do > checklist > span
    "Plot temperature against time, draw a line of best fit through the cooling readings and extrapolate it back to the time of mixing (or of flame-out).": "온도를 시간에 대해 그래프로 그리고, 냉각 구간의 눈금에 가장 잘 맞는 직선을 그어 섞은 시각(또는 불을 끈 시각)까지 외삽하기.",

    // What you need to be able to do > checklist > span
    "Read the corrected temperature change, Δ<i>T</i>, from the extrapolated line and the steady starting temperature.": "외삽한 직선과 안정된 처음 온도로부터 보정한 온도 변화 Δ<i>T</i> 읽기.",

    // What you need to be able to do > checklist > span
    "Use <i>Q</i> = <i>mc</i>Δ<i>T</i> and Δ<i>H</i> = −<i>Q</i>/<i>n</i> to find Δ<i>H</i> in <span class=\"unit\">kJ mol-1</span> with the correct sign, choosing <i>m</i> and <i>n</i> correctly.": "<i>Q</i> = <i>mc</i>Δ<i>T</i>와 Δ<i>H</i> = −<i>Q</i>/<i>n</i>을 이용해, <i>m</i>과 <i>n</i>을 올바르게 골라 Δ<i>H</i>를 부호까지 맞게 <span class=\"unit\">kJ mol-1</span> 단위로 구하기.",

    // What you need to be able to do > checklist > span
    "Calculate a percentage error against a literature value and a percentage uncertainty for Δ<i>T</i> and Δ<i>H</i>, and compare the two.": "문헌값에 대한 백분율 오차와 Δ<i>T</i>, Δ<i>H</i>의 백분율 불확도를 계산하고, 둘을 비교하기.",

    // What you need to be able to do > checklist > span
    "Explain why a measured enthalpy change is smaller in size than the literature value (especially for combustion), say whether each error is random or systematic, and suggest realistic improvements.": "측정한 엔탈피 변화의 크기가 문헌값보다 작은 이유(특히 연소)를 설명하고, 각 오차가 우연 오차인지 계통 오차인지 말하고, 현실적인 개선 방법 제안하기.",

    // The chemistry behind it > data-toc attribute
    // The chemistry behind it > h2
    "The chemistry behind it": "원리 알아보기",

    // The chemistry behind it > p
    "An exothermic reaction transfers energy from the system to the surroundings, so the surroundings get warmer. If the surroundings are a known mass of water, the temperature rise tells us how much energy was transferred. Divide by the amount of reactant that reacted and you have the enthalpy change per mole.": "발열 반응은 계에서 주변으로 에너지를 내보내므로 주변이 따뜻해져요. 주변이 질량을 아는 물이라면, 온도가 얼마나 올랐는지로 이동한 에너지의 양을 알 수 있어요. 이를 반응한 물질의 양으로 나누면 몰당 엔탈피 변화가 돼요.",

    // The chemistry behind it > equation > dd
    "heat gained by the water or solution <span class=\"unit\">J</span> (divide by 1000 for kJ)": "물이나 용액이 얻은 열 <span class=\"unit\">J</span> (kJ로 나타내려면 1000으로 나눔)",

    // The chemistry behind it > equation > dd
    "mass of the water or solution that is heated <span class=\"unit\">g</span>": "가열되는 물이나 용액의 질량 <span class=\"unit\">g</span>",

    // The chemistry behind it > equation > dd
    "specific heat capacity of water, 4.18 <span class=\"unit\">J g-1 K-1</span>": "물의 비열, 4.18 <span class=\"unit\">J g-1 K-1</span>",

    // The chemistry behind it > equation > dd
    "temperature change <span class=\"unit\">K</span> (the same number as in °C)": "온도 변화 <span class=\"unit\">K</span> (°C로 나타낸 값과 같은 수)",

    // The chemistry behind it > equation > dd
    "amount of the limiting reactant, or of the fuel burned <span class=\"unit\">mol</span>": "한계 반응물 또는 연소한 연료의 양 <span class=\"unit\">mol</span>",

    // The chemistry behind it > p
    "The minus sign matters. If the water warms up, <i>Q</i> is positive and Δ<i>H</i> is negative: the reaction is exothermic.": "마이너스 부호가 중요해요. 물의 온도가 오르면 <i>Q</i>는 양수이고 Δ<i>H</i>는 음수예요. 이 반응은 발열 반응이에요.",

    // The chemistry behind it > p
    "Two typical school practicals use this idea. In a <strong>neutralization</strong>, a strong acid and a strong base react in solution. The reaction is essentially <span class=\"chem\">H+(aq) + OH-(aq) -&gt; H2O(l)</span>, so any strong acid with any strong base gives nearly the same Δ<i>H</i>, about −57 <span class=\"unit\">kJ mol-1</span> (textbook value). In a <strong>combustion</strong>, a spirit burner heats water in a metal can, and the fuel burned is found from the loss in mass.": "학교에서 하는 대표적인 실험 두 가지가 이 원리를 써요. <strong>중화</strong>에서는 강산과 강염기가 용액 속에서 반응해요. 이 반응은 본질적으로 <span class=\"chem\">H+(aq) + OH-(aq) -&gt; H2O(l)</span>이므로, 어떤 강산과 어떤 강염기를 섞어도 Δ<i>H</i>는 거의 같고 약 −57 <span class=\"unit\">kJ mol-1</span>이에요(교과서 값). <strong>연소</strong>에서는 알코올램프로 금속 캔 속의 물을 가열하고, 탄 연료의 양은 질량 감소로 구해요.",

    // The chemistry behind it > p
    "For the full story, see <a href=\"../topics/r1-1.html#calorimetry\">calorimetry</a> and <a href=\"../topics/r1-1.html#heat-loss\">heat loss and the cooling-curve correction</a> in Reactivity 1.1.": "자세한 내용은 Reactivity 1.1의 <a href=\"../topics/r1-1.html#calorimetry\">열량 측정</a>과 <a href=\"../topics/r1-1.html#heat-loss\">열 손실과 냉각 곡선 보정</a>을 보세요.",

    // Aim, variables and safety > data-toc attribute
    // Aim, variables and safety > h2
    "Aim, variables and safety": "목표, 변인, 안전",

    // Aim, variables and safety > p
    "<strong>Aim:</strong> to determine the enthalpy change of neutralization of hydrochloric acid with sodium hydroxide, and the enthalpy change of combustion of an alcohol, from temperature changes, and to find how much heat loss affects each result.": "<strong>목표:</strong> 온도 변화로부터 염산과 수산화 나트륨 용액의 중화 엔탈피 변화와 알코올의 연소 엔탈피 변화를 구하고, 열 손실이 각 결과에 얼마나 영향을 주는지 알아보기.",

    // Aim, variables and safety > table > caption
    "Variables: neutralization in a polystyrene cup": "변인: 폴리스타이렌 컵에서의 중화",

    // Aim, variables and safety > table > th
    "Type": "종류",

    // Aim, variables and safety > table > th
    "Variable": "변인",

    // Aim, variables and safety > table > th
    "How it is measured or kept the same": "측정하거나 같게 유지하는 방법",

    // Aim, variables and safety > table > th
    "Independent": "독립 변인",

    // Aim, variables and safety > table > td
    "time": "시간",

    // Aim, variables and safety > table > td
    "stopwatch, reading every 30 s; the alkali is added at a fixed time": "초시계로 30 s마다 읽기. 알칼리는 정해진 시각에 넣음",

    // Aim, variables and safety > table > th
    "Dependent": "종속 변인",

    // Aim, variables and safety > table > td
    "temperature of the solution": "용액의 온도",

    // Aim, variables and safety > table > td
    "thermometer or probe in the solution, stirred": "용액에 넣은 온도계나 탐침으로 저으면서 측정",

    // Aim, variables and safety > table > th
    "Controlled": "통제 변인",

    // Aim, variables and safety > table > td
    "volumes and concentrations": "부피와 농도",

    // Aim, variables and safety > table > td
    "the same measuring cylinders (±0.5 cm<sup>3</sup>); solutions from the same bottles": "같은 눈금실린더(±0.5 cm<sup>3</sup>) 사용. 같은 병에서 덜어 낸 용액 사용",

    // Aim, variables and safety > table > td
    "starting temperatures": "처음 온도",

    // Aim, variables and safety > table > td
    "both solutions left in the room together, so they start at the same temperature": "두 용액을 한 실내에 함께 두어 같은 온도에서 시작",

    // Aim, variables and safety > table > td
    "container, lid and stirring": "용기, 뚜껑, 젓기",

    // Aim, variables and safety > table > td
    "same cup, lid on, stir continuously": "같은 컵, 뚜껑 덮기, 계속 젓기",

    // Aim, variables and safety > table > caption
    "Variables: combustion of an alcohol": "변인: 알코올의 연소",

    // Aim, variables and safety > table > td
    "time (or, when comparing, the alcohol)": "시간(비교할 때는 알코올의 종류)",

    // Aim, variables and safety > table > td
    "stopwatch; burn for a fixed time": "초시계. 정해진 시간 동안 태움",

    // Aim, variables and safety > table > td
    "temperature of the water, and mass of fuel burned": "물의 온도와 탄 연료의 질량",

    // Aim, variables and safety > table > td
    "thermometer; burner weighed before and after (balance ±0.01 g)": "온도계. 램프의 질량을 가열 전후에 잼(저울 ±0.01 g)",

    // Aim, variables and safety > table > td
    "mass of water": "물의 질량",

    // Aim, variables and safety > table > td
    "weigh about 100 g into the can each time": "매번 캔에 약 100 g의 물을 달아 넣기",

    // Aim, variables and safety > table > td
    "distance from flame to can; draught shield; same can": "불꽃에서 캔까지의 거리, 바람막이, 같은 캔",

    // Aim, variables and safety > table > td
    "clamp the can at a fixed height; same shield each run": "캔을 정해진 높이에 고정하기. 실행마다 같은 바람막이 사용",

    // Aim, variables and safety > table > td
    "stirring; starting temperature": "젓기, 처음 온도",

    // Aim, variables and safety > table > td
    "stir throughout; start each run with water at room temperature": "내내 젓기. 매번 실온의 물로 시작",

    // Aim, variables and safety > h3
    "Equipment": "장비",

    // Aim, variables and safety > li
    "Neutralization: polystyrene cup in a beaker for support, lid with holes, two 50 cm<sup>3</sup> measuring cylinders, 1.00 mol dm<sup>-3</sup> <span class=\"chem\">HCl(aq)</span> and <span class=\"chem\">NaOH(aq)</span>, digital temperature probe (±0.1 °C) or thermometer, stirrer, stopwatch": "중화: 받침용 비커에 끼운 폴리스타이렌 컵, 구멍 뚫린 뚜껑, 50 cm<sup>3</sup> 눈금실린더 2개, 1.00 mol dm<sup>-3</sup> <span class=\"chem\">HCl(aq)</span>과 <span class=\"chem\">NaOH(aq)</span>, 디지털 온도 탐침(±0.1 °C) 또는 온도계, 젓개, 초시계",

    // Aim, variables and safety > li
    "Combustion: spirit burner with an alcohol, copper (or metal) can, clamp and stand, about 100 g of water, draught shield, thermometer, stirrer, balance (±0.01 g), stopwatch": "연소: 알코올이 든 알코올램프, 구리(또는 금속) 캔, 클램프와 스탠드, 약 100 g의 물, 바람막이, 온도계, 젓개, 저울(±0.01 g), 초시계",

    // Aim, variables and safety > p
    "Wear eye protection. Sodium hydroxide solution at 1 mol dm<sup>-3</sup> is corrosive and can damage the eyes and skin, and hydrochloric acid at this concentration is low hazard but should still be kept out of the eyes: wash any splashes off with plenty of water and tell your teacher. The alcohols are flammable, and their vapour can ignite: keep the fuel bottle capped and away from the flame, never refill a burner that is lit or still hot, and put the flame out by putting the cap on the burner. Tie back long hair, clear the bench, and have a damp cloth or fire blanket available. The can, the clamp and the water become hot, so let them cool before you touch them. Do not use the alcohols near other flames, and never taste or smell the solutions or fuels.": "보안경을 쓰세요. 1 mol dm<sup>-3</sup> 수산화 나트륨 용액은 부식성이 있어 눈과 피부를 다치게 할 수 있어요. 이 농도의 염산은 위험이 낮지만 그래도 눈에 들어가지 않게 해야 해요. 튀었다면 물로 충분히 씻고 선생님께 알리세요. 알코올은 인화성이고 증기에 불이 붙을 수 있어요. 연료 병은 뚜껑을 닫아 불꽃에서 멀리 두고, 불이 켜져 있거나 아직 뜨거운 램프에는 절대 연료를 다시 채우지 마세요. 불은 램프에 뚜껑을 덮어서 꺼요. 긴 머리는 묶고, 실험대를 치우고, 젖은 천이나 방화포를 준비하세요. 캔, 클램프, 물은 뜨거워지므로 식힌 뒤에 만지세요. 알코올을 다른 불꽃 가까이에서 쓰지 말고, 용액이나 연료를 맛보거나 냄새 맡지 마세요.",

    // Method > data-toc attribute
    // Method > h2
    "Method": "방법",

    // Method > h3
    "Neutralization (temperature–time graph)": "중화(온도–시간 그래프)",

    // Method > li
    "Measure 50.0 cm<sup>3</sup> of the hydrochloric acid into the polystyrene cup, put on the lid and put in the probe and stirrer. Leave the sodium hydroxide solution beside it. <em>Why:</em> both solutions reach the same temperature, so there is a single starting temperature.": "염산 50.0 cm<sup>3</sup>를 폴리스타이렌 컵에 재어 넣고 뚜껑을 덮은 뒤 탐침과 젓개를 넣어요. 수산화 나트륨 용액은 옆에 둬요. <em>이유:</em> 두 용액이 같은 온도가 되어 처음 온도가 하나로 정해져요.",

    // Method > li
    "Start the stopwatch and record the temperature every 30 s for 2.5 min, stirring gently. <em>Why:</em> a run of steady readings before mixing gives a reliable starting temperature and shows that nothing is drifting.": "초시계를 시작하고 살살 저으면서 2.5 min 동안 30 s마다 온도를 기록해요. <em>이유:</em> 섞기 전에 안정된 눈금이 이어지면 믿을 수 있는 처음 온도를 얻고, 온도가 계속 변하고 있지 않다는 것도 확인할 수 있어요.",

    // Method > li
    "At 150 s, add 50.0 cm<sup>3</sup> of the sodium hydroxide solution quickly and replace the lid. Do not record a reading at this moment. <em>Why:</em> the time of mixing is the point you will extrapolate back to, so it must be known.": "150 s에 수산화 나트륨 용액 50.0 cm<sup>3</sup>를 빠르게 넣고 뚜껑을 다시 덮어요. 이 순간에는 눈금을 기록하지 마세요. <em>이유:</em> 섞은 시각은 거꾸로 외삽해 갈 기준점이므로 정확히 알아야 해요.",

    // Method > li
    "Keep stirring and record the temperature every 30 s until 10 min. <em>Why:</em> you need several readings on the cooling part of the graph to draw a good line.": "계속 저으면서 10 min까지 30 s마다 온도를 기록해요. <em>이유:</em> 그래프의 냉각 구간에 좋은 직선을 그으려면 눈금이 여러 개 필요해요.",

    // Method > li
    "Plot temperature (y-axis) against time (x-axis). Draw a line of best fit through the cooling readings and extend it back to the time of mixing. Read the extrapolated temperature there.": "온도(y축)를 시간(x축)에 대해 그래프로 그려요. 냉각 구간의 눈금에 가장 잘 맞는 직선을 긋고 섞은 시각까지 연장해요. 그 시각에서 외삽한 온도를 읽어요.",

    // Method > li
    "Calculate Δ<i>T</i>, then <i>Q</i>, then Δ<i>H</i>. Repeat the whole experiment and compare.": "Δ<i>T</i>, <i>Q</i>, Δ<i>H</i> 순서로 계산해요. 실험 전체를 반복하고 결과를 비교해요.",

    // Method > h3
    "Combustion of an alcohol": "알코올의 연소",

    // Method > li
    "Weigh about 100 g of water into the can (record the mass to 0.1 g). Clamp the can above the burner with the draught shield in place. Weigh the burner and its fuel and record the mass to 0.01 g. <em>Why:</em> the mass lost is the fuel burned, and the mass of water is the <i>m</i> in <i>Q</i> = <i>mc</i>Δ<i>T</i>.": "캔에 물 약 100 g을 달아 넣어요(질량은 0.1 g까지 기록). 바람막이를 세우고 캔을 램프 위에 클램프로 고정해요. 램프와 연료의 질량을 재어 0.01 g까지 기록해요. <em>이유:</em> 줄어든 질량이 탄 연료의 질량이고, 물의 질량은 <i>Q</i> = <i>mc</i>Δ<i>T</i>의 <i>m</i>이에요.",

    // Method > li
    "Stir and record the water temperature every 30 s for 1 min. <em>Why:</em> this gives the starting temperature.": "저으면서 1 min 동안 30 s마다 물의 온도를 기록해요. <em>이유:</em> 처음 온도를 얻기 위해서예요.",

    // Method > li
    "Light the burner and note the time. Stir all the time and keep recording. Put out the flame after the chosen time by putting the cap on the burner, and note that time too. <em>Why:</em> capping stops further burning and stops fuel evaporating.": "램프에 불을 붙이고 시각을 적어요. 내내 저으면서 계속 기록해요. 정한 시간이 지나면 램프에 뚜껑을 덮어 불을 끄고 그 시각도 적어요. <em>이유:</em> 뚜껑을 덮으면 더 타지 않고 연료도 증발하지 않아요.",

    // Method > li
    "Weigh the burner and fuel straight away. Keep stirring and record the temperature for another 5 min while the water cools slowly.": "바로 램프와 연료의 질량을 재요. 계속 저으면서 물이 천천히 식는 동안 5 min 더 온도를 기록해요.",

    // Method > li
    "Plot temperature against time. Draw a line of best fit through the cooling readings and extend it back to the time the flame was put out. <em>Why:</em> this estimates the temperature rise with no heat loss after the burner was capped.": "온도를 시간에 대해 그래프로 그려요. 냉각 구간의 눈금에 가장 잘 맞는 직선을 긋고 불을 끈 시각까지 연장해요. <em>이유:</em> 램프에 뚜껑을 덮은 뒤의 열 손실이 없다고 했을 때의 온도 상승을 추정할 수 있어요.",

    // Method > li
    "Calculate Δ<i>T</i>, <i>Q</i>, the amount of fuel <i>n</i> = mass burned ÷ <i>M</i>, and Δ<sub>c</sub><i>H</i>.": "Δ<i>T</i>, <i>Q</i>, 연료의 양 <i>n</i> = 탄 질량 ÷ <i>M</i>, Δ<sub>c</sub><i>H</i>를 계산해요.",

    // Run the experiment > data-toc attribute
    // Run the experiment > h2
    "Run the experiment": "실험 해 보기",

    // Run the experiment > p
    "Choose an experiment and the apparatus, then press Start. The stopwatch runs faster than real time. Readings are logged at the interval you choose and go into the table and onto the graph. Every new run gives slightly different results, just as in a real lab. When the run has finished, the analysis tool in the next section uses your data.": "실험과 장치를 고르고 시작을 누르세요. 초시계는 실제보다 빠르게 흘러요. 눈금은 고른 간격으로 기록되어 표와 그래프에 들어가요. 실제 실험실처럼 실행할 때마다 결과가 조금씩 달라요. 실행이 끝나면 다음 부분의 분석 도구가 내 자료를 사용해요.",

    // Run the experiment > widget > data-title attribute
    "Calorimetry rig": "열량 측정 장치",

    // Run the experiment > widget > figcaption
    "The drawing shows the thermometer level and, for combustion, whether the flame is lit. The model is simplified: each run has random scatter in the readings and small differences in the volumes, concentrations and masses, and the heat loss depends on the apparatus you choose.": "그림은 온도계의 눈금과, 연소의 경우 불꽃이 켜져 있는지를 보여 줘요. 이 모형은 단순화한 거예요. 실행마다 눈금에 무작위 흩어짐이 있고 부피, 농도, 질량도 조금씩 달라요. 열 손실은 고른 장치에 따라 달라져요.",

    // Run the experiment > h3
    "Runs to try": "해 볼 실험",

    // Run the experiment > li
    "Neutralization, polystyrene cup with a lid, digital probe, readings every 30 s. Run to the end and look at the graph.": "중화, 뚜껑이 있는 폴리스타이렌 컵, 디지털 탐침, 30 s마다 읽기. 끝까지 실행하고 그래프를 보세요.",

    // Run the experiment > li
    "Repeat with the glass beaker. How does the cooling part of the graph change? What happens to the extrapolated Δ<i>T</i>?": "유리 비커로 반복해 보세요. 그래프의 냉각 구간은 어떻게 달라질까요? 외삽한 Δ<i>T</i>는 어떻게 될까요?",

    // Run the experiment > li
    "Change to the glass thermometer (±0.5 °C). Do the points scatter more? How does this change the percentage uncertainty?": "유리 온도계(±0.5 °C)로 바꿔 보세요. 점이 더 흩어지나요? 백분율 불확도는 어떻게 달라질까요?",

    // Run the experiment > li
    "Combustion of ethanol with the draught shield, burning for 180 s. Compare the highest temperature with the extrapolated one.": "바람막이를 세우고 ethanol을 180 s 동안 태워요. 가장 높은 온도와 외삽한 온도를 비교하세요.",

    // Run the experiment > li
    "Repeat without the draught shield, and then with propan-1-ol and butan-1-ol. Which alcohol gives Δ<sub>c</sub><i>H</i> closest to the literature value, and why is every result so far from it?": "바람막이 없이 반복하고, propan-1-ol과 butan-1-ol로도 반복해 보세요. 어느 알코올이 문헌값에 가장 가까운 Δ<sub>c</sub><i>H</i>를 줄까요? 지금까지의 결과가 모두 문헌값에서 그렇게 먼 이유는 무엇일까요?",

    // Run the experiment > key idea > p
    "For the neutralization, the highest reading is lower than the temperature the solution would have reached with no heat loss, because heat starts leaking away the moment the reaction begins. The cooling line, extended back to the time of mixing, estimates that no-loss temperature. For the combustion, the extrapolation corrects only for loss <em>after</em> the flame is out. The energy that escaped to the air while the flame was burning is not recovered.": "중화에서는 가장 높은 눈금이, 열 손실이 없었다면 용액이 도달했을 온도보다 낮아요. 반응이 시작되는 순간부터 열이 새어 나가기 때문이에요. 냉각 직선을 섞은 시각까지 연장하면 열 손실이 없을 때의 온도를 추정할 수 있어요. 연소에서는 외삽이 불이 꺼진 <em>뒤</em>의 손실만 보정해요. 불이 타는 동안 공기로 빠져나간 에너지는 되찾을 수 없어요.",

    // Processing the data > data-toc attribute
    // Processing the data > h2
    "Processing the data": "자료 처리",

    // Processing the data > p
    "Use the analysis tool below on a finished run: choose the part of the cooling curve to fit, and the tool draws the line of best fit, extends it back to the time of mixing (or flame-out), and works out Δ<i>T</i>, <i>Q</i> and Δ<i>H</i> both ways. Do the calculation yourself first, then use the tool to check it.": "끝난 실행에 아래 분석 도구를 쓰세요. 냉각 곡선에서 직선을 맞출 구간을 고르면, 도구가 가장 잘 맞는 직선을 그어 섞은 시각(또는 불을 끈 시각)까지 연장하고 Δ<i>T</i>, <i>Q</i>, Δ<i>H</i>를 두 방식으로 계산해요. 먼저 직접 계산해 본 다음 도구로 확인하세요.",

    // Processing the data > widget > data-title attribute
    "Graph analysis: extrapolating to the time of mixing": "그래프 분석: 섞은 시각까지 외삽하기",

    // Processing the data > widget > figcaption
    "Fit the line only to the cooling readings after the temperature has peaked and settled into a steady fall. Readings taken just after mixing or just after the flame goes out are still affected by the thermometer lag and the hot apparatus, and are not on the straight part.": "온도가 최고점에 이른 뒤 일정하게 내려가기 시작한 냉각 구간의 눈금에만 직선을 맞추세요. 섞은 직후나 불이 꺼진 직후의 눈금은 온도계의 반응 지연과 뜨거운 장치의 영향이 남아 있어서 직선 부분에 있지 않아요.",

    // Processing the data > table > caption
    "Neutralization: 50.0 cm<sup>3</sup> of 1.00 mol dm<sup>-3</sup> HCl + 50.0 cm<sup>3</sup> of 1.00 mol dm<sup>-3</sup> NaOH (digital probe, ±0.1 °C)": "중화: 50.0 cm<sup>3</sup>의 1.00 mol dm<sup>-3</sup> HCl + 50.0 cm<sup>3</sup>의 1.00 mol dm<sup>-3</sup> NaOH (디지털 탐침, ±0.1 °C)",

    // Processing the data > table > th
    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Time / s": "시간 / s",

    // Processing the data > table > th
    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Temperature / °C": "온도 / °C",

    // Processing the data > table > th
    "Note": "비고",

    // Processing the data > table > td
    "acid in the cup": "컵 속의 산",

    // Processing the data > table > td
    "NaOH added, no reading": "NaOH 넣음, 눈금 없음",

    // Processing the data > table > td
    "still rising": "아직 오르는 중",

    // Processing the data > table > td
    "highest reading": "가장 높은 눈금",

    // Processing the data > table > td
    "cooling": "냉각",

    // Processing the data > worked example > h3
    "Δ<i>H</i> of neutralization from a temperature–time graph": "온도–시간 그래프로 구한 중화 Δ<i>H</i>",

    // Processing the data > worked example > p
    "Use the table above. Find the enthalpy change of neutralization, in <span class=\"unit\">kJ mol-1</span>, using the extrapolated temperature rise. The textbook value is −57 <span class=\"unit\">kJ mol-1</span>. Calculate the percentage error. Assume the solutions have density 1.00 g cm<sup>-3</sup> and the specific heat capacity of water.": "위 표를 이용하세요. 외삽한 온도 상승으로 중화 엔탈피 변화를 <span class=\"unit\">kJ mol-1</span> 단위로 구하시오. 교과서 값은 −57 <span class=\"unit\">kJ mol-1</span>이에요. 백분율 오차를 계산하시오. 용액의 밀도는 1.00 g cm<sup>-3</sup>이고 비열은 물과 같다고 가정해요.",

    // Processing the data > worked example > data-title attribute
    "Find the starting temperature": "처음 온도 구하기",

    // Processing the data > worked example > p
    "The readings before 150 s are steady, so their mean is the temperature at the moment of mixing.": "150 s 이전의 눈금은 일정하므로, 그 평균이 섞는 순간의 온도예요.",

    // Processing the data > worked example > maths line
    "mean = (21.2 + 21.2 + 21.3 + 21.2 + 21.2) ÷ 5 = 21.22, so <i>T</i><sub>start</sub> = 21.2 °C": "평균 = (21.2 + 21.2 + 21.3 + 21.2 + 21.2) ÷ 5 = 21.22, 따라서 <i>T</i><sub>start</sub> = 21.2 °C",

    // Processing the data > worked example > data-title attribute
    "Extrapolate the cooling line": "냉각 직선 외삽하기",

    // Processing the data > worked example > p
    "From 240 s the readings fall by 0.1 °C every 30 s, a straight line. Extend it back 90 s to the time of mixing, 150 s.": "240 s부터 눈금은 30 s마다 0.1 °C씩 내려가 직선을 이뤄요. 이 직선을 90 s 거꾸로 연장해 섞은 시각 150 s까지 가요.",

    // Processing the data > worked example > maths line
    "fall in 90 s = 3 × 0.1 = 0.3 °C, so <i>T</i> at 150 s = 27.5 + 0.3 = 27.8 °C": "90 s 동안 내려간 양 = 3 × 0.1 = 0.3 °C, 따라서 150 s에서의 <i>T</i> = 27.5 + 0.3 = 27.8 °C",

    // Processing the data > worked example > data-title attribute
    "Find the temperature change": "온도 변화 구하기",

    // Processing the data > worked example > p
    "Corrected Δ<i>T</i> is the extrapolated temperature minus the starting temperature.": "보정한 Δ<i>T</i>는 외삽한 온도에서 처음 온도를 뺀 값이에요.",

    // Processing the data > worked example > data-title attribute
    "Calculate the heat gained, Q": "얻은 열 Q 계산하기",

    // Processing the data > worked example > p
    "The whole solution is heated: 50.0 cm<sup>3</sup> + 50.0 cm<sup>3</sup> = 100.0 cm<sup>3</sup>, which is 100.0 g. It is not the mass of the acid alone.": "용액 전체가 가열돼요. 50.0 cm<sup>3</sup> + 50.0 cm<sup>3</sup> = 100.0 cm<sup>3</sup>이고, 이는 100.0 g이에요. 산만의 질량이 아니에요.",

    // Processing the data > worked example > data-title attribute
    "Find the amount that reacted": "반응한 양 구하기",

    // Processing the data > worked example > p
    "The equation is 1 : 1 and both solutions have the same amount, so either one gives <i>n</i>.": "반응식의 계수비는 1 : 1이고 두 용액의 양이 같으므로, 어느 쪽으로 구해도 <i>n</i>이 같아요.",

    // Processing the data > worked example > data-title attribute
    "Calculate ΔH, with its sign, and the error": "부호를 포함한 ΔH와 오차 계산하기",

    // Processing the data > worked example > p
    "Δ<i>H</i> = −<i>Q</i>/<i>n</i>. The solution warmed, so the reaction was exothermic and Δ<i>H</i> is negative. Give 3 significant figures, as for the data.": "Δ<i>H</i> = −<i>Q</i>/<i>n</i>. 용액이 따뜻해졌으므로 반응은 발열 반응이고 Δ<i>H</i>는 음수예요. 자료처럼 유효 숫자 3자리로 쓰세요.",

    // Processing the data > worked example > maths line
    "% error = (57 − 55.2) ÷ 57 × 100 = <b>3.2 %</b>": "% 오차 = (57 − 55.2) ÷ 57 × 100 = <b>3.2 %</b>",

    // Processing the data > worked example > p
    "Δ<i>H</i> = −55.2 <span class=\"unit\">kJ mol-1</span>, 3.2 % less exothermic than the textbook value.": "Δ<i>H</i> = −55.2 <span class=\"unit\">kJ mol-1</span>로, 교과서 값보다 3.2 % 덜 발열이에요.",

    // Processing the data > common mistake > p
    "Using the highest reading (27.6 °C) gives Δ<i>T</i> = 6.4 K and Δ<i>H</i> = −53.5 kJ mol<sup>-1</sup>, an error of 6.1 %. The extrapolation roughly halves the error here because it puts back the heat that leaked out while the temperature was still rising.": "가장 높은 눈금(27.6 °C)을 쓰면 Δ<i>T</i> = 6.4 K, Δ<i>H</i> = −53.5 kJ mol<sup>-1</sup>이고 오차는 6.1 %예요. 외삽은 온도가 아직 오르는 동안 새어 나간 열을 되돌려 놓으므로, 여기서는 오차가 거의 반으로 줄어요.",

    // Processing the data > try it > p
    "A student burns ethanol, <span class=\"chem\">C2H5OH</span> (<i>M</i> = 46.08 g mol<sup>-1</sup>), in a spirit burner to heat 100.0 g of water in a can. The extrapolated temperature rise is 20.7 K. The burner and ethanol have a mass of 120.50 g before and 119.64 g after. Calculate the enthalpy change of combustion of ethanol, in <span class=\"unit\">kJ mol-1</span>, with its sign.": "한 학생이 알코올램프로 ethanol, <span class=\"chem\">C2H5OH</span> (<i>M</i> = 46.08 g mol<sup>-1</sup>)을 태워 캔 속의 물 100.0 g을 가열해요. 외삽한 온도 상승은 20.7 K이에요. 램프와 ethanol의 질량은 태우기 전 120.50 g, 태운 뒤 119.64 g이에요. ethanol의 연소 엔탈피 변화를 부호를 포함해 <span class=\"unit\">kJ mol-1</span> 단위로 계산하시오.",

    // Processing the data > try it > li
    "First find <i>Q</i> for the water, in kJ, and the amount of ethanol burned from the loss in mass.": "먼저 물의 <i>Q</i>를 kJ 단위로 구하고, 질량 감소로부터 탄 ethanol의 양을 구하세요.",

    // Processing the data > try it > li
    "<i>Q</i> = 100.0 × 4.18 × 20.7 = 8653 J. The mass burned is 0.86 g, so <i>n</i> = 0.86 ÷ 46.08. Then Δ<i>H</i> = −<i>Q</i>/<i>n</i>.": "<i>Q</i> = 100.0 × 4.18 × 20.7 = 8653 J. 탄 질량은 0.86 g이므로 <i>n</i> = 0.86 ÷ 46.08. 그 다음 Δ<i>H</i> = −<i>Q</i>/<i>n</i>.",

    // Processing the data > try it > p
    "The textbook value is −1367 <span class=\"unit\">kJ mol-1</span>, so the percentage error is (1367 − 464) ÷ 1367 × 100 = 66 %. Only about a third of the energy released reached the water. That is typical for a spirit burner.": "교과서 값은 −1367 <span class=\"unit\">kJ mol-1</span>이므로 백분율 오차는 (1367 − 464) ÷ 1367 × 100 = 66 %예요. 방출된 에너지의 약 3분의 1만 물에 전달됐어요. 알코올램프에서는 흔한 결과예요.",

    // Uncertainties > data-toc attribute
    // Uncertainties > h2
    "Uncertainties": "불확도",

    // Uncertainties > p
    "Every measuring instrument has an uncertainty. Typical values for this lab are a digital probe ±0.1 °C, a glass thermometer with 1 °C divisions ±0.5 °C, a 50 cm<sup>3</sup> measuring cylinder ±0.5 cm<sup>3</sup>, and a balance ±0.01 g.": "모든 측정 기구에는 불확도가 있어요. 이 실험의 대표적인 값은 디지털 탐침 ±0.1 °C, 1 °C 눈금의 유리 온도계 ±0.5 °C, 50 cm<sup>3</sup> 눈금실린더 ±0.5 cm<sup>3</sup>, 저울 ±0.01 g이에요.",

    // Uncertainties > h3
    "Uncertainty in ΔT": "ΔT의 불확도",

    // Uncertainties > p
    "Δ<i>T</i> is a difference of two temperatures, so the absolute uncertainties add. With the digital probe: Δ<i>T</i> = 6.6 ± 0.2 K, which is 0.2 ÷ 6.6 × 100 = 3.0 %. With a glass thermometer, Δ<i>T</i> = 6.6 ± 1.0 K, which is 15 %. The temperature rise is small, so the thermometer matters.": "Δ<i>T</i>는 두 온도의 차이이므로 절대 불확도를 더해요. 디지털 탐침으로는 Δ<i>T</i> = 6.6 ± 0.2 K이고, 이는 0.2 ÷ 6.6 × 100 = 3.0 %예요. 유리 온도계로는 Δ<i>T</i> = 6.6 ± 1.0 K이고, 이는 15 %예요. 온도 상승이 작으므로 온도계의 선택이 중요해요.",

    // Uncertainties > h3
    "Uncertainty in the final answer": "최종 답의 불확도",

    // Uncertainties > p
    "Δ<i>H</i> = −<i>mc</i>Δ<i>T</i>/<i>n</i> is a product and a quotient, so the percentage uncertainties add. Take <i>c</i> as exact.": "Δ<i>H</i> = −<i>mc</i>Δ<i>T</i>/<i>n</i>은 곱셈과 나눗셈으로 이루어져 있으므로 백분율 불확도를 더해요. <i>c</i>는 정확한 값으로 봐요.",

    // Uncertainties > table > caption
    "Percentage uncertainty in ΔH of neutralization (digital probe)": "중화 ΔH의 백분율 불확도(디지털 탐침)",

    // Uncertainties > table > th
    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Quantity": "양",

    // Uncertainties > table > th
    "Value ± absolute uncertainty": "값 ± 절대 불확도",

    // Uncertainties > table > th
    "Percentage uncertainty": "백분율 불확도",

    // Uncertainties > table > td
    "<span class=\"mono\">6.6 ± 0.2 K</span> (two temperatures, 0.1 + 0.1)": "<span class=\"mono\">6.6 ± 0.2 K</span> (온도 2개, 0.1 + 0.1)",

    // Uncertainties > table > th
    "<i>m</i> (total volume)": "<i>m</i>(전체 부피)",

    // Uncertainties > table > td
    "<span class=\"mono\">100.0 ± 1.0 g</span> (two cylinders, 0.5 + 0.5)": "<span class=\"mono\">100.0 ± 1.0 g</span> (눈금실린더 2개, 0.5 + 0.5)",

    // Uncertainties > table > th
    "<i>n</i> (from one volume)": "<i>n</i>(부피 하나로부터)",

    // Uncertainties > table > td
    "<span class=\"mono\">0.0500 mol</span>, volume 50.0 ± 0.5 cm<sup>3</sup>": "<span class=\"mono\">0.0500 mol</span>, 부피 50.0 ± 0.5 cm<sup>3</sup>",

    // Uncertainties > table > td
    "<span class=\"mono\">−55 ± 3 kJ mol<sup>-1</sup></span>": "<span class=\"mono\">−55 ± 3 kJ mol<sup>-1</sup></span>",

    // Uncertainties > p
    "Percentage uncertainty in Δ<i>H</i> = 3.0 + 1.0 + 1.0 = 5.0 %, and 5.0 % of 55.2 is 2.8, which is 3 to one significant figure, so Δ<i>H</i> = −55 ± 3 kJ mol<sup>-1</sup>. The percentage error against −57 was 3.2 %. That is <em>smaller</em> than the percentage uncertainty (5.0 %), so the result agrees with the textbook value within its uncertainty.": "Δ<i>H</i>의 백분율 불확도 = 3.0 + 1.0 + 1.0 = 5.0 %이고, 55.2의 5.0 %는 2.8이며 유효 숫자 1자리로 3이므로 Δ<i>H</i> = −55 ± 3 kJ mol<sup>-1</sup>이에요. −57에 대한 백분율 오차는 3.2 %였어요. 이는 백분율 불확도(5.0 %)보다 <em>작으므로</em>, 이 결과는 불확도 범위 안에서 교과서 값과 일치해요.",

    // Uncertainties > try it > p
    "A student repeats the neutralization with a glass thermometer (±0.5 °C). The temperature rise is again 6.6 K, and the volumes are 50.0 ± 0.5 cm<sup>3</sup> as above. Calculate the percentage uncertainty in Δ<i>H</i>.": "한 학생이 유리 온도계(±0.5 °C)로 중화 실험을 반복해요. 온도 상승은 이번에도 6.6 K이고, 부피는 위와 같이 50.0 ± 0.5 cm<sup>3</sup>예요. Δ<i>H</i>의 백분율 불확도를 계산하시오.",

    // Uncertainties > try it > li
    "Δ<i>T</i> is the difference of two readings, so add two uncertainties of ±0.5 °C.": "Δ<i>T</i>는 두 눈금의 차이이므로, ±0.5 °C 불확도 두 개를 더해요.",

    // Uncertainties > try it > li
    "Percentage uncertainty of Δ<i>T</i> = 1.0 ÷ 6.6 × 100. Then add the 1.0 % for <i>m</i> and the 1.0 % for <i>n</i>.": "Δ<i>T</i>의 백분율 불확도 = 1.0 ÷ 6.6 × 100. 그 다음 <i>m</i>의 1.0 %와 <i>n</i>의 1.0 %를 더해요.",

    // Uncertainties > try it > maths line
    "Δ<i>T</i> = 6.6 ± 1.0 K, which is 1.0 ÷ 6.6 × 100 = 15.2 %": "Δ<i>T</i> = 6.6 ± 1.0 K이고, 이는 1.0 ÷ 6.6 × 100 = 15.2 %",

    // Uncertainties > try it > maths line
    "total = 15.2 + 1.0 + 1.0 = 17.2 %": "합계 = 15.2 + 1.0 + 1.0 = 17.2 %",

    // Uncertainties > try it > p
    "About 17 %: far larger than with the digital probe. The choice of thermometer dominates the uncertainty.": "약 17 %로, 디지털 탐침을 쓸 때보다 훨씬 커요. 불확도는 온도계의 선택이 좌우해요.",

    // Uncertainties > h3
    "Percentage error compared with percentage uncertainty": "백분율 오차와 백분율 불확도 비교",

    // Uncertainties > li
    "<strong>Neutralization:</strong> percentage error 3.2 % is smaller than the percentage uncertainty 5.0 %, so random error in the readings could explain it. The extrapolation has done its job.": "<strong>중화:</strong> 백분율 오차 3.2 %가 백분율 불확도 5.0 %보다 작으므로, 눈금의 우연 오차로 설명할 수 있어요. 외삽이 제 역할을 했어요.",

    // Uncertainties > li
    "<strong>Combustion (Try it):</strong> percentage error 66 % is far larger than the percentage uncertainty (with a digital probe: Δ<i>T</i> 1.0 %, mass of water 0.1 %, mass of fuel 0.02 ÷ 0.86 × 100 = 2.3 %, a total of 3.4 %). The difference is a <strong>systematic</strong> error: most of the heat never reached the water.": "<strong>연소(해 보기):</strong> 백분율 오차 66 %는 백분율 불확도보다 훨씬 커요(디지털 탐침으로: Δ<i>T</i> 1.0 %, 물의 질량 0.1 %, 연료의 질량 0.02 ÷ 0.86 × 100 = 2.3 %, 합계 3.4 %). 이 차이는 <strong>계통</strong> 오차 때문이에요. 열 대부분이 물에 전달되지 않았어요.",

    // Uncertainties > exam tip (shown in English + translation) > p
    "Give an absolute uncertainty to one significant figure, with the value to the same decimal place. When asked whether the difference from the literature value is explained by uncertainty, compare the percentage error with the percentage uncertainty and say which is larger. If the error is larger, name a systematic error and say which way it moves the result.": "절대 불확도는 유효 숫자 1자리로 쓰고, 값도 같은 자리까지 써요. 문헌값과의 차이가 불확도로 설명되는지 물으면, 백분율 오차와 백분율 불확도를 비교해서 어느 쪽이 더 큰지 말하세요. 오차가 더 크다면 계통 오차를 하나 들고 그것이 결과를 어느 쪽으로 움직이는지 말하세요.",

    // Evaluation: errors and improvements > data-toc attribute
    // Evaluation: errors and improvements > table > caption
    "Errors and improvements": "오차와 개선",

    // Evaluation: errors and improvements > h2
    "Evaluation: errors and improvements": "평가: 오차와 개선",

    // Evaluation: errors and improvements > p
    "<dfn data-def=\"Errors that scatter readings unpredictably above and below the true value. Repeating and averaging reduces their effect.\">Random errors</dfn> scatter readings both ways, so repeating and averaging reduces them. <dfn data-def=\"Errors that shift every result in the same direction, for example heat lost to the air. Repeating does not reduce them.\">Systematic errors</dfn> push every result the same way, so you must change the method or the apparatus. Heat loss is the big one in calorimetry, and the reason that measured values of Δ<i>H</i> are usually smaller in size than literature values.": "<dfn data-def=\"측정값을 참값의 위아래로 예측할 수 없게 흩어 놓는 오차. 반복해서 평균하면 영향이 줄어듦.\">우연 오차 <span class=\"en-term\">(random errors)</span></dfn>는 눈금을 양쪽으로 흩어 놓으므로, 반복해서 평균하면 줄어요. <dfn data-def=\"모든 결과를 같은 방향으로 치우치게 하는 오차. 예를 들어 공기로 빠져나간 열. 반복해도 줄어들지 않음.\">계통 오차 <span class=\"en-term\">(systematic errors)</span></dfn>는 모든 결과를 같은 쪽으로 밀어내므로 방법이나 장치를 바꿔야 해요. 열 손실은 열량 측정에서 가장 큰 오차 원인이며, 측정한 Δ<i>H</i>의 크기가 보통 문헌값보다 작은 이유예요.",

    // Evaluation: errors and improvements > data-def attribute
    "Errors that scatter readings unpredictably above and below the true value. Repeating and averaging reduces their effect.": "측정값을 참값의 위아래로 예측할 수 없게 흩어 놓는 오차. 반복해서 평균하면 영향이 줄어듦.",

    // Evaluation: errors and improvements > data-def attribute
    "Errors that shift every result in the same direction, for example heat lost to the air. Repeating does not reduce them.": "모든 결과를 같은 방향으로 치우치게 하는 오차. 예를 들어 공기로 빠져나간 열. 반복해도 줄어들지 않음.",

    // Evaluation: errors and improvements > table > th
    "Source of error": "오차 원인",

    // Evaluation: errors and improvements > table > th
    "Type and effect on |ΔH|": "종류와 |ΔH|에 미치는 영향",

    // Evaluation: errors and improvements > table > th
    "Realistic improvement": "현실적인 개선 방법",

    // Evaluation: errors and improvements > table > td
    "Neutralization: heat lost from the solution to the cup and the air after mixing": "중화: 섞은 뒤 용액의 열이 컵과 공기로 빠져나감",

    // Evaluation: errors and improvements > table > td
    "Systematic. Highest reading is too low, so Δ<i>T</i> and |Δ<i>H</i>| are too small.": "계통 오차. 가장 높은 눈금이 너무 낮아서 Δ<i>T</i>와 |Δ<i>H</i>|가 너무 작아짐.",

    // Evaluation: errors and improvements > table > td
    "Polystyrene cup with a lid; extrapolate the cooling line back to the time of mixing": "뚜껑이 있는 폴리스타이렌 컵을 쓰고, 냉각 직선을 섞은 시각까지 외삽함",

    // Evaluation: errors and improvements > table > td
    "The cup and thermometer absorb some energy, which is ignored in <i>mc</i>Δ<i>T</i>": "컵과 온도계가 에너지를 일부 흡수하는데, <i>mc</i>Δ<i>T</i>에서는 이를 무시함",

    // Evaluation: errors and improvements > table > td
    "Systematic. Δ<i>T</i> too small; larger with a glass beaker than with polystyrene.": "계통 오차. Δ<i>T</i>가 너무 작아짐. 폴리스타이렌보다 유리 비커에서 더 큼.",

    // Evaluation: errors and improvements > table > td
    "Use polystyrene, which has a small heat capacity and is a good insulator": "열용량이 작고 단열이 잘 되는 폴리스타이렌을 씀",

    // Evaluation: errors and improvements > table > td
    "Assuming density 1.00 g cm<sup>-3</sup> and <i>c</i> = 4.18 J g<sup>-1</sup> K<sup>-1</sup> for the solution": "용액의 밀도를 1.00 g cm<sup>-3</sup>, <i>c</i>를 4.18 J g<sup>-1</sup> K<sup>-1</sup>로 가정함",

    // Evaluation: errors and improvements > table > td
    "Small, either way (the true <i>c</i> of the solution is a little lower)": "작고, 어느 쪽으로든 갈 수 있음(용액의 실제 <i>c</i>는 조금 더 낮음)",

    // Evaluation: errors and improvements > table > td
    "Accepted simplification; keep solutions dilute": "허용되는 단순화. 용액을 묽게 유지함",

    // Evaluation: errors and improvements > table > td
    "Measuring cylinder volumes (±0.5 cm<sup>3</sup>) and the stated concentrations": "눈금실린더의 부피(±0.5 cm<sup>3</sup>)와 표시된 농도",

    // Evaluation: errors and improvements > table > td
    "Random and systematic. <i>n</i> and <i>m</i> are not exactly as assumed, so |Δ<i>H</i>| can come out too high or too low.": "우연 오차이자 계통 오차. <i>n</i>과 <i>m</i>이 가정한 값과 정확히 같지 않으므로 |Δ<i>H</i>|가 너무 높게도 낮게도 나올 수 있음.",

    // Evaluation: errors and improvements > table > td
    "Use a pipette or burette; standardise the solutions": "피펫이나 뷰렛을 쓰고, 용액을 표준화함",

    // Evaluation: errors and improvements > table > td
    "Glass thermometer read to ±0.5 °C, so Δ<i>T</i> has a large percentage uncertainty": "±0.5 °C까지 읽는 유리 온도계라서 Δ<i>T</i>의 백분율 불확도가 큼",

    // Evaluation: errors and improvements > table > td
    "Random. Scatter in Δ<i>T</i> in either direction.": "우연 오차. Δ<i>T</i>가 어느 쪽으로든 흩어짐.",

    // Evaluation: errors and improvements > table > td
    "Digital probe (±0.1 °C) or a data logger; a bigger Δ<i>T</i> from more concentrated solutions": "디지털 탐침(±0.1 °C)이나 데이터 로거를 쓰고, 용액을 더 진하게 해서 Δ<i>T</i>를 키움",

    // Evaluation: errors and improvements > table > td
    "Combustion: most of the heat from the flame goes into the air, not the water": "연소: 불꽃의 열 대부분이 물이 아니라 공기로 들어감",

    // Evaluation: errors and improvements > table > td
    "Systematic and large. Δ<i>T</i> far too small, so |Δ<sub>c</sub><i>H</i>| much too low (often a third to a half of the literature value).": "계통 오차이며 큼. Δ<i>T</i>가 훨씬 작아져서 |Δ<sub>c</sub><i>H</i>|가 훨씬 낮아짐(문헌값의 3분의 1에서 절반 정도인 경우가 많음).",

    // Evaluation: errors and improvements > table > td
    "Draught shield; clamp the can close to the flame; lid on the can; stir; use a copper can": "바람막이를 쓰고, 캔을 불꽃 가까이에 고정하고, 캔에 뚜껑을 덮고, 저으며, 구리 캔을 씀",

    // Evaluation: errors and improvements > table > td
    "Incomplete combustion (soot on the can)": "불완전 연소(캔에 그을음)",

    // Evaluation: errors and improvements > table > td
    "Systematic. Less energy released per mole, and soot insulates the can. |Δ<sub>c</sub><i>H</i>| too low.": "계통 오차. 몰당 방출되는 에너지가 줄고, 그을음이 캔을 단열함. |Δ<sub>c</sub><i>H</i>|가 너무 낮아짐.",

    // Evaluation: errors and improvements > table > td
    "Adjust the wick; ensure a good air supply; clean the can between runs": "심지를 조절하고, 공기가 잘 통하게 하고, 실행마다 캔을 닦음",

    // Evaluation: errors and improvements > table > td
    "Fuel evaporates from the wick after the flame is out": "불이 꺼진 뒤 심지에서 연료가 증발함",

    // Evaluation: errors and improvements > table > td
    "Systematic. Mass lost is more than mass burned, so <i>n</i> too big and |Δ<sub>c</sub><i>H</i>| too low.": "계통 오차. 줄어든 질량이 탄 질량보다 커서 <i>n</i>이 너무 크고 |Δ<sub>c</sub><i>H</i>|가 너무 낮아짐.",

    // Evaluation: errors and improvements > table > td
    "Cap the burner at once and weigh immediately": "바로 램프에 뚜껑을 덮고 즉시 질량을 잼",

    // Evaluation: errors and improvements > table > td
    "Water formed leaves as vapour, so the energy released as it condenses is not collected": "생성된 물이 수증기로 빠져나가므로, 응축될 때 방출되는 에너지가 모이지 않음",

    // Evaluation: errors and improvements > table > td
    "Systematic. The literature value is for liquid water, so |Δ<sub>c</sub><i>H</i>| too low.": "계통 오차. 문헌값은 액체 상태의 물 기준이므로 |Δ<sub>c</sub><i>H</i>|가 너무 낮아짐.",

    // Evaluation: errors and improvements > table > td
    "Cannot be fixed with a burner; state it as a limitation": "알코올램프로는 고칠 수 없으므로 한계로 언급함",

    // Evaluation: errors and improvements > table > td
    "Heat absorbed by the metal can, not included in <i>mc</i>Δ<i>T</i> of the water": "금속 캔이 흡수한 열. 물의 <i>mc</i>Δ<i>T</i>에 포함되지 않음",

    // Evaluation: errors and improvements > table > td
    "Systematic. |Δ<sub>c</sub><i>H</i>| too low, but small by comparison with the heat lost to the air.": "계통 오차. |Δ<sub>c</sub><i>H</i>|가 너무 낮아지지만, 공기로 잃는 열에 비하면 작음.",

    // Evaluation: errors and improvements > table > td
    "Use a thin can; or find the can’s heat capacity separately (beyond the course)": "얇은 캔을 쓰거나 캔의 열용량을 따로 구함(교육과정 범위 밖)",

    // Evaluation: errors and improvements > common mistake > p
    "“Human error” earns no marks, and “heat loss” on its own earns little. Say what is lost and where it goes, which way it moves the result, and give an improvement that tackles that cause. Remember too that repeating the experiment does not reduce heat loss.": "“사람의 실수”는 점수를 받지 못하고, “열 손실”만 쓰면 점수를 거의 받지 못해요. 무엇이 어디로 새는지, 결과를 어느 쪽으로 움직이는지 말하고, 그 원인을 해결하는 개선 방법을 쓰세요. 또 실험을 반복해도 열 손실은 줄지 않는다는 것을 기억하세요.",

    // Exam practice > data-toc attribute
    // Exam practice > h2
    "Exam practice": "시험 문제 연습",

    // Exam practice > p
    "These questions are in the style of Paper 1B: they are built on the experiments you have just done. Work on paper first, then check.": "이 문제들은 Paper 1B 스타일로, 방금 한 실험을 바탕으로 만들었어요. 먼저 종이에 풀고 나서 확인하세요.",

    // Exam practice > data-title attribute
    "Lab 11 exam practice": "실험 11 시험 문제 연습",

    // Exam practice > not needed for IB > p
    "The heat capacity of the calorimeter itself (a calorimeter constant), bomb calorimetry and the difference between Δ<i>H</i> and Δ<i>U</i> are not in the course. In this lab <i>Q</i> = <i>mc</i>Δ<i>T</i> uses the water or solution only. The two experiments here are typical school practicals, not a required list. Calculations of enthalpy changes from enthalpies of formation or combustion tables are Additional HL, in Reactivity 1.2.": "열량계 자체의 열용량(열량계 상수), 통 열량계, Δ<i>H</i>와 Δ<i>U</i>의 차이는 교육과정에 없어요. 이 실험에서 <i>Q</i> = <i>mc</i>Δ<i>T</i>는 물이나 용액만 고려해요. 여기서 하는 두 실험은 학교에서 흔히 하는 실험일 뿐, 꼭 해야 하는 목록이 아니에요. 생성 엔탈피나 연소 엔탈피 표로 엔탈피 변화를 계산하는 것은 Reactivity 1.2의 HL 추가 내용이에요.",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Polystyrene cup with a lid": "뚜껑이 있는 폴리스타이렌 컵",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Polystyrene cup, no lid": "뚜껑이 없는 폴리스타이렌 컵",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Glass beaker, no lid": "뚜껑이 없는 유리 비커",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Ethanol, C₂H₅OH": "Ethanol, C₂H₅OH",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "ethanol": "ethanol",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Propan-1-ol, C₃H₇OH": "Propan-1-ol, C₃H₇OH",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "propan-1-ol": "propan-1-ol",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Butan-1-ol, C₄H₉OH": "Butan-1-ol, C₄H₉OH",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "butan-1-ol": "butan-1-ol",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Experiment": "실험",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Neutralization: HCl(aq) + NaOH(aq)": "중화: HCl(aq) + NaOH(aq)",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Combustion: alcohol in a spirit burner": "연소: 알코올램프의 알코올",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Container": "용기",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Amounts": "양",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Timing": "시간",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Thermometer": "온도계",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Digital probe (±0.1 °C)": "디지털 탐침(±0.1 °C)",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Glass, 1 °C divisions (±0.5 °C)": "유리, 1 °C 눈금(±0.5 °C)",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Log a reading every": "눈금을 기록하는 간격",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "15 s": "15 s",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "30 s": "30 s",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "60 s": "60 s",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Clock speed": "시계 속도",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "10 × real time": "실제 시간의 10배",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "30 × real time": "실제 시간의 30배",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "60 × real time": "실제 시간의 60배",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Start": "시작",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Run to the end": "끝까지 실행",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "New run": "새로 실행",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "50.0 cm³ + 50.0 cm³, both 1.00 mol dm⁻³": "50.0 cm³ + 50.0 cm³, 둘 다 1.00 mol dm⁻³",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "25.0 cm³ + 25.0 cm³, both 1.00 mol dm⁻³": "25.0 cm³ + 25.0 cm³, 둘 다 1.00 mol dm⁻³",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Add the NaOH at 150 s": "150 s에 NaOH 넣기",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "With a draught shield": "바람막이 있음",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "No draught shield": "바람막이 없음",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Burn for 120 s": "120 s 동안 태우기",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Burn for 180 s": "180 s 동안 태우기",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Time": "시간",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Stage": "단계",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Readings": "눈금",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Apparatus. Neutralization: an insulated cup of solution with a thermometer and a stirrer. Combustion: a spirit burner under a metal can of water with a thermometer and a stirrer. The drawing shows the thermometer level and whether the flame is lit.": "장치. 중화: 온도계와 젓개를 꽂은, 용액이 든 단열 컵. 연소: 온도계와 젓개를 꽂은 금속 캔 속의 물 아래에 있는 알코올램프. 그림은 온도계의 눈금과 불꽃이 켜져 있는지를 보여 줘요.",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Run finished": "실행 완료",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Pause": "일시 정지",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Continue": "계속",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "NaOH added; stirring starts": "NaOH 넣음. 젓기 시작",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "mixture, stirring": "혼합물, 젓는 중",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "acid in the cup, stirring": "컵 속의 산, 젓는 중",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "flame out, stirring": "불 꺼짐, 젓는 중",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "flame lit; soot on the can": "불 켜짐. 캔에 그을음",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "flame lit, stirring": "불 켜짐, 젓는 중",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "water in the can, stirring": "캔 속의 물, 젓는 중",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "burner lit": "램프 점화",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "flame out; burner capped": "불 꺼짐. 램프에 뚜껑 덮음",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "{s} s": "{s} s",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "{T} °C": "{T} °C",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Measurements for this run": "이번 실행의 측정값",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Hydrochloric acid, HCl(aq)": "염산, HCl(aq)",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "{V} cm³ (±0.5 cm³), 1.00 mol dm⁻³": "{V} cm³ (±0.5 cm³), 1.00 mol dm⁻³",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Sodium hydroxide, NaOH(aq)": "수산화 나트륨, NaOH(aq)",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Assume for the solution": "용액에 대한 가정",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "density 1.00 g cm⁻³, c = 4.18 J g⁻¹ K⁻¹": "밀도 1.00 g cm⁻³, c = 4.18 J g⁻¹ K⁻¹",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Mass of water in the can": "캔 속 물의 질량",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "{m} g (±0.1 g)": "{m} g (±0.1 g)",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Fuel": "연료",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "{name}, M = {M} g mol⁻¹": "{name}, M = {M} g mol⁻¹",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Burner and fuel before": "가열 전 램프와 연료",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "{m} g (±0.01 g)": "{m} g (±0.01 g)",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Burner and fuel after": "가열 후 램프와 연료",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "not weighed yet": "아직 재지 않음",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Draught shield": "바람막이",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "yes": "있음",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "no": "없음",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Raw data: {what}": "원자료: {what}",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "neutralization": "중화",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "combustion": "연소",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "±1 s": "±1 s",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "±0.5 °C": "±0.5 °C",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "±0.1 °C": "±0.1 °C",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "What you see": "보이는 것",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "No readings yet.": "아직 눈금이 없어요.",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Graph of temperature against time for the readings in the table": "표의 눈금으로 그린 온도–시간 그래프",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "readings": "눈금",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "draught shield": "바람막이",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "no draught shield": "바람막이 없음",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "stopwatch": "초시계",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "thermometer": "온도계",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "state": "상태",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Starting temperature": "처음 온도",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Extrapolated temperature": "외삽한 온도",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "ΔT, extrapolated": "ΔT, 외삽",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "ΔH, extrapolated": "ΔH, 외삽",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Fit the line from": "직선을 맞출 시작 시각",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Fit the line to": "직선을 맞출 끝 시각",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Choose a sensible part of the curve": "곡선에서 알맞은 구간을 고르세요",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Empty graph: no finished run yet": "빈 그래프: 끝난 실행이 아직 없어요",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "The run is not finished. Press “Run to the end” in the experiment above, then come back here.": "실행이 끝나지 않았어요. 위 실험에서 “끝까지 실행”을 누른 다음 이곳으로 돌아오세요.",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Run the experiment above first. Press “Run to the end”, then come back here.": "먼저 위 실험을 실행하세요. “끝까지 실행”을 누른 다음 이곳으로 돌아오세요.",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Choose at least two readings after the event for the line of best fit.": "가장 잘 맞는 직선을 그으려면 섞은 시각(또는 불을 끈 시각) 이후의 눈금을 두 개 이상 고르세요.",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "mixing": "섞은 시각",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "flame out": "불을 끈 시각",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "{T} K": "{T} K",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "{H} kJ mol⁻¹": "{H} kJ mol⁻¹",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Graph of temperature against time. The line of best fit through the chosen cooling readings is extended back to the time of {ev}.": "온도–시간 그래프. 고른 냉각 구간의 눈금에 맞춘 가장 잘 맞는 직선을 {ev}까지 거꾸로 연장했어요.",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "line of best fit, extrapolated": "가장 잘 맞는 직선, 외삽",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "{T} °C at {s} s": "{s} s에서 {T} °C",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Worked out from the line you drew (check your own working first)": "그은 직선으로 계산한 값(먼저 직접 푼 풀이를 확인하세요)",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "From the highest reading": "가장 높은 눈금으로 구한 값",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "From the extrapolated line": "외삽한 직선으로 구한 값",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Temperature after": "이후 온도",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "{n} mol ({what})": "{n} mol ({what})",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "limiting reactant, from c × V": "한계 반응물, c × V로 구함",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "fuel burned, from the loss in mass ÷ M": "탄 연료, 질량 감소 ÷ M으로 구함",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "kJ mol⁻¹": "kJ mol⁻¹",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Literature (textbook) value": "문헌값(교과서 값)",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Percentage error": "백분율 오차",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Percentage uncertainty in ΔH": "ΔH의 백분율 불확도",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Slope of the line: {s} K per minute. Percentage uncertainties added: ΔT {a} %, mass {b} %, amount {c} %.": "직선의 기울기: 분당 {s} K. 더한 백분율 불확도: ΔT {a} %, 질량 {b} %, 양 {c} %.",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "The percentage error is no bigger than the percentage uncertainty: the result agrees with the textbook value within its uncertainty.": "백분율 오차가 백분율 불확도보다 크지 않아요. 결과는 불확도 범위 안에서 교과서 값과 일치해요.",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "The percentage error is bigger than the percentage uncertainty: look for a systematic error such as heat loss or heat absorbed by the container.": "백분율 오차가 백분율 불확도보다 커요. 열 손실이나 용기가 흡수한 열 같은 계통 오차를 찾아보세요.",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Only about {p} % of the literature energy per mole shows up in the water. The rest went to the air and the apparatus, or the fuel did not burn completely. That is a systematic error, far bigger than the percentage uncertainty.": "문헌값에 해당하는 몰당 에너지의 약 {p} %만 물에 나타나요. 나머지는 공기와 장치로 빠져나갔거나 연료가 완전히 타지 않았어요. 이것은 백분율 불확도보다 훨씬 큰 계통 오차예요.",

  }
});
