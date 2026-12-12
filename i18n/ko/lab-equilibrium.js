/* lab-equilibrium — ko translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ko', 'lab-equilibrium', {
  strings: {

    // page title (browser tab)
    "Lab 14 Le Chatelier's principle and K | IB Chem Lab": "실험 14 르샤틀리에 원리와 K | IB Chem Lab",

    // Le Chatelier’s principle and the equilibrium constant > page header > p
    "Lab 14 · Reactivity 2.3": "실험 14 · Reactivity 2.3",

    // Le Chatelier’s principle and the equilibrium constant > page header > h1
    "Le Chatelier’s principle and the equilibrium constant": "르샤틀리에 원리와 평형 상수",

    // Le Chatelier’s principle and the equilibrium constant > page header > span
    "How can the extent of a reversible reaction be influenced, and how can we measure the equilibrium constant from a colour?": "가역 반응이 진행되는 정도는 어떻게 바꿀 수 있고, 색깔로 평형 상수를 어떻게 측정할 수 있을까요?",

    // What you need to be able to do > h2
    "What you need to be able to do": "할 수 있어야 하는 것",

    // What you need to be able to do > p
    "The qualitative investigation (Parts A and B) is SL and HL core: Reactivity 2.3.4. The reaction quotient <i>Q</i>, the ICE table and the colorimetry in Part C are Additional HL (Reactivity 2.3.5 and 2.3.6) and are marked. Tick each item when you can do it without help.": "정성 조사(A, B 부분)는 SL과 HL 핵심 내용이에요(Reactivity 2.3.4). C 부분의 반응 지수 <i>Q</i>, ICE 표, 비색법은 HL 추가 내용이고(Reactivity 2.3.5, 2.3.6) 따로 표시되어 있어요. 도움 없이 할 수 있게 되면 항목마다 체크하세요.",

    // What you need to be able to do > checklist > span
    "Plan a qualitative investigation of an equilibrium: name the independent, dependent and controlled variables, and give real safety precautions.": "평형의 정성 조사 계획하기: 독립 변인, 종속 변인, 통제 변인을 말하고, 실제로 필요한 안전 수칙 쓰기.",

    // What you need to be able to do > checklist > span
    "Predict how the position of equilibrium shifts when a concentration or the temperature changes, and say what happens to the colour.": "농도나 온도가 변할 때 평형 위치가 어떻게 이동하는지 예측하고, 색깔이 어떻게 되는지 말하기.",

    // What you need to be able to do > checklist > span
    "Explain each shift with Le Châtelier’s principle, including the effect of a precipitate that removes an ion.": "앙금이 이온을 제거하는 효과를 포함해, 각 이동을 르샤틀리에 원리로 설명하기.",

    // What you need to be able to do > checklist > span
    "State which change alters the value of <i>K</i> (temperature only) and use the colour change to decide whether the forward reaction is exothermic or endothermic.": "어떤 변화가 <i>K</i>의 값을 바꾸는지(온도뿐) 쓰고, 색깔 변화로 정반응이 발열인지 흡열인지 판단하기.",

    // What you need to be able to do > checklist > span
    "Record observations as a table of the change made, the colour before and after, and the shift.": "관찰 결과를 가한 변화, 전후의 색깔, 이동 방향의 표로 기록하기.",

    // What you need to be able to do > checklist > Additional HL > span
    "Calculate <i>Q</i> just after a disturbance and compare it with <i>K</i> to give the direction of net reaction.": "교란 직후의 <i>Q</i>를 계산하고 <i>K</i>와 비교해 알짜 반응의 방향 말하기.",

    // What you need to be able to do > checklist > Additional HL > span
    "Make a calibration graph for a coloured complex, using a large excess of one reagent so that the other is used up.": "한 시약을 크게 과량으로 넣어 다른 시약이 모두 쓰이게 하여, 착이온 용액의 검량선 그래프 만들기.",

    // What you need to be able to do > checklist > Additional HL > span
    "Use an ICE table with the absorbance data to find the equilibrium concentrations and <i>K</i><sub>c</sub>.": "흡광도 자료와 ICE 표로 평형 농도와 <i>K</i><sub>c</sub> 구하기.",

    // What you need to be able to do > checklist > Additional HL > span
    "Propagate the uncertainties into <i>K</i><sub>c</sub>, and decide whether the percentage error is larger than the percentage uncertainty.": "불확도를 <i>K</i><sub>c</sub>까지 전파하고, 백분율 오차가 백분율 불확도보다 큰지 판단하기.",

    // What you need to be able to do > checklist > span
    "Identify systematic and random errors in these methods and suggest realistic improvements.": "이 방법들에서 계통 오차와 우연 오차를 찾고, 현실적인 개선 방법 제안하기.",

    // The chemistry behind it > data-toc attribute
    // The chemistry behind it > h2
    "The chemistry behind it": "배경 화학",

    // The chemistry behind it > p
    "Two reversible reactions give colour changes that you can see. In the first, the pale yellow hexaaqua iron(III) ion and thiocyanate ions make a deep red complex ion.": "눈으로 볼 수 있는 색 변화를 보이는 가역 반응이 두 가지 있어요. 첫 번째 반응에서는 옅은 노란색의 헥사아쿠아철(III) 이온과 싸이오사이안산 이온이 진한 붉은색의 착이온을 만들어요.",

    // The chemistry behind it > equation > dt
    "Fe<sup>3+</sup>": "Fe<sup>3+</sup>",

    // The chemistry behind it > equation > dd
    "pale yellow in dilute solution": "묽은 용액에서는 옅은 노란색",

    // The chemistry behind it > equation > dt
    "[Fe(SCN)]<sup>2+</sup>": "[Fe(SCN)]<sup>2+</sup>",

    // The chemistry behind it > equation > dd
    // widget string (assets/js/widgets-lab-equilibrium.js)
    "red": "붉은색",

    // The chemistry behind it > p
    "In the second, the pink hexaaquacobalt(II) ion changes into a blue chloride complex when there is plenty of chloride ion. This is the same system as on the <a href=\"../topics/r2-3.html#le-chatelier\">topic page</a>.": "두 번째 반응에서는 분홍색의 헥사아쿠아코발트(II) 이온이, 염화 이온이 충분히 많으면 파란색 염화 착이온으로 바뀌어요. 이 반응계는 <a href=\"../topics/r2-3.html#le-chatelier\">단원 페이지</a>에 나온 것과 같아요.",

    // The chemistry behind it > equation > dt
    "[Co(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup>": "[Co(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup>",

    // The chemistry behind it > equation > dd
    // widget string (assets/js/widgets-lab-equilibrium.js)
    "pink": "분홍색",

    // The chemistry behind it > equation > dt
    "[CoCl<sub>4</sub>]<sup>2−</sup>": "[CoCl<sub>4</sub>]<sup>2−</sup>",

    // The chemistry behind it > equation > dd
    // widget string (assets/js/widgets-lab-equilibrium.js)
    "blue": "파란색",

    // The chemistry behind it > p
    "Because the colours are so different, a change in the <em>position of equilibrium</em> can be seen as a change of colour. A tube that deepens in red has more of the complex; a tube that fades has less.": "색깔이 이렇게 크게 다르기 때문에, <em>평형 위치</em>의 변화를 색깔 변화로 볼 수 있어요. 붉은색이 더 진해진 시험관에는 착이온이 더 많고, 옅어진 시험관에는 더 적어요.",

    // The chemistry behind it > key idea > p
    "<dfn data-def=\"If a system at equilibrium is subjected to a change, the position of equilibrium shifts in the direction that partially counteracts the change.\">Le Châtelier’s principle</dfn>: when a change is made to a system at equilibrium, the position of equilibrium shifts so as to partly oppose the change. Only a change of temperature alters the value of <i>K</i>.": "<dfn data-def=\"평형에 있는 계에 변화를 주면, 평형 위치는 그 변화를 부분적으로 상쇄하는 방향으로 이동한다.\">르샤틀리에 원리 <span class=\"en-term\">(Le Châtelier’s principle)</span></dfn>: 평형에 있는 계에 변화를 주면, 평형 위치는 그 변화를 일부 거스르는 쪽으로 이동해요. <i>K</i>의 값을 바꾸는 것은 온도 변화뿐이에요.",

    // The chemistry behind it > key idea > data-def attribute
    "If a system at equilibrium is subjected to a change, the position of equilibrium shifts in the direction that partially counteracts the change.": "평형에 있는 계에 변화를 주면, 평형 위치는 그 변화를 부분적으로 상쇄하는 방향으로 이동한다.",

    // The chemistry behind it > li
    "<strong>Adding a reactant</strong> (or removing a product) shifts the position to the right. Removing a reactant, for example by precipitating it, shifts the position to the left.": "<strong>반응물을 더하면</strong>(또는 생성물을 제거하면) 평형 위치가 오른쪽으로 이동해요. 반응물을 제거하면, 예를 들어 앙금으로 만들어 없애면 왼쪽으로 이동해요.",

    // The chemistry behind it > li
    "<strong>Raising the temperature</strong> favours the endothermic direction; lowering it favours the exothermic direction. <i>K</i> changes, because it depends on temperature.": "<strong>온도를 높이면</strong> 흡열 방향이 유리해지고, 낮추면 발열 방향이 유리해져요. <i>K</i>는 온도에 따라 달라지므로 값이 변해요.",

    // The chemistry behind it > li
    "<strong>Diluting</strong> lowers all the concentrations. The side with more dissolved particles is favoured.": "<strong>묽히면</strong> 모든 농도가 낮아져요. 용해된 입자 수가 더 많은 쪽이 유리해져요.",

    // The chemistry behind it > p
    "The full story is in <a href=\"../topics/r2-3.html#le-chatelier\">Le Châtelier’s principle</a> and, for the equilibrium law, <a href=\"../topics/r2-3.html\">Reactivity 2.3</a>.": "자세한 내용은 <a href=\"../topics/r2-3.html#le-chatelier\">르샤틀리에 원리</a>와, 평형 법칙은 <a href=\"../topics/r2-3.html\">Reactivity 2.3</a>에서 볼 수 있어요.",

    // The chemistry behind it > Additional HL > h3
    "Q and K": "Q와 K",

    // The chemistry behind it > Additional HL > p
    "Straight after a disturbance the mixture is no longer at equilibrium. The <dfn data-def=\"The equilibrium expression evaluated with the concentrations at any moment, not only at equilibrium.\">reaction quotient</dfn>, <i>Q</i>, uses the same expression as <i>K</i> with the concentrations at that moment.": "교란을 준 직후의 혼합물은 더 이상 평형이 아니에요. <dfn data-def=\"평형 상수식을 평형일 때만이 아니라 어느 한순간의 농도로 계산한 값.\">반응 지수 <span class=\"en-term\">(reaction quotient)</span></dfn> <i>Q</i>는 <i>K</i>와 같은 식에 그 순간의 농도를 넣은 값이에요.",

    // The chemistry behind it > Additional HL > data-def attribute
    "The equilibrium expression evaluated with the concentrations at any moment, not only at equilibrium.": "평형 상수식을 평형일 때만이 아니라 어느 한순간의 농도로 계산한 값.",

    // The chemistry behind it > equation > Additional HL > dd
    "net reaction goes to the right (forward)": "알짜 반응이 오른쪽(정반응)으로 진행해요",

    // The chemistry behind it > equation > Additional HL > dd
    "the system is at equilibrium": "계가 평형 상태예요",

    // The chemistry behind it > equation > Additional HL > dd
    "net reaction goes to the left (reverse)": "알짜 반응이 왼쪽(역반응)으로 진행해요",

    // The chemistry behind it > Additional HL > p
    "Adding Fe<sup>3+</sup> makes the denominator bigger, so <i>Q</i> &lt; <i>K</i> and the forward reaction runs. Removing SCN<sup>−</sup> makes the denominator smaller, so <i>Q</i> &gt; <i>K</i> and the reverse reaction runs. Le Châtelier’s principle gives the same answers: <i>Q</i> against <i>K</i> is the quantitative version.": "Fe<sup>3+</sup>를 더하면 분모가 커지므로 <i>Q</i> &lt; <i>K</i>가 되어 정반응이 일어나요. SCN<sup>−</sup>를 제거하면 분모가 작아지므로 <i>Q</i> &gt; <i>K</i>가 되어 역반응이 일어나요. 르샤틀리에 원리도 같은 답을 줘요. <i>Q</i>와 <i>K</i>의 비교는 이를 정량적으로 나타낸 것이에요.",

    // The chemistry behind it > Additional HL > p
    "The equilibrium constant can also be found from experiment. The complex is the only coloured species that matters, so its concentration at equilibrium can be read from the absorbance of the solution in a colorimeter. An ICE table then gives the other concentrations and <i>K</i><sub>c</sub>.": "평형 상수는 실험으로도 구할 수 있어요. 여기서는 착이온만 색깔에 영향을 주는 화학종이므로, 평형에서의 착이온 농도를 비색계로 잰 용액의 흡광도에서 읽을 수 있어요. 그런 다음 ICE 표로 나머지 농도와 <i>K</i><sub>c</sub>를 구해요.",

    // Aim, variables and safety > data-toc attribute
    // Aim, variables and safety > h2
    "Aim, variables and safety": "목표, 변인, 안전",

    // Aim, variables and safety > p
    "<strong>Aim:</strong> to investigate how changes in concentration and temperature shift the position of two equilibria, to explain the observations with Le Châtelier’s principle, and (HL) to determine <i>K</i><sub>c</sub> for the iron(III) thiocyanate equilibrium from absorbance measurements.": "<strong>목표:</strong> 농도와 온도의 변화가 두 평형의 평형 위치를 어떻게 이동시키는지 조사하고, 관찰 결과를 르샤틀리에 원리로 설명하며, (HL) 흡광도 측정으로 싸이오사이안산 철(III) 평형의 <i>K</i><sub>c</sub>를 구하는 것이에요.",

    // Aim, variables and safety > table > caption
    "Variables": "변인",

    // Aim, variables and safety > table > th
    "Type": "종류",

    // Aim, variables and safety > table > th
    "Parts A and B: qualitative tests": "A, B 부분: 정성 시험",

    // Aim, variables and safety > table > Additional HL > th
    "Part C (HL): colorimetry": "C 부분(HL): 비색법",

    // Aim, variables and safety > table > th
    "Independent": "독립 변인",

    // Aim, variables and safety > table > td
    "the disturbance made to the tube (reagent added, or temperature)": "시험관에 준 교란(넣은 시약 또는 온도)",

    // Aim, variables and safety > table > Additional HL > td
    "the starting concentration of SCN<sup>−</sup> (calibration) and of Fe<sup>3+</sup> (mixtures)": "SCN<sup>−</sup>의 처음 농도(검량선)와 Fe<sup>3+</sup>의 처음 농도(혼합물)",

    // Aim, variables and safety > table > th
    "Dependent": "종속 변인",

    // Aim, variables and safety > table > td
    "the colour of the solution, and so the position of equilibrium": "용액의 색깔, 즉 평형 위치",

    // Aim, variables and safety > table > Additional HL > td
    "the absorbance of the solution at one wavelength": "한 파장에서 잰 용액의 흡광도",

    // Aim, variables and safety > table > th
    "Controlled": "통제 변인",

    // Aim, variables and safety > table > td
    "the volume and composition of the starting mixture; the same volume of each reagent; a white background and the same lighting; the same time left to reach equilibrium": "처음 혼합물의 부피와 조성, 각 시약의 같은 부피, 흰 배경과 같은 조명, 평형에 도달하도록 둔 같은 시간",

    // Aim, variables and safety > table > Additional HL > td
    "the same filter and cuvette; the temperature (25 °C); the total volume (10.00 cm<sup>3</sup>) and acid concentration; zeroing with the right blank each time": "같은 필터와 큐벳, 온도(25 °C), 전체 부피(10.00 cm<sup>3</sup>)와 산의 농도, 매번 알맞은 블랭크로 영점 맞추기",

    // Aim, variables and safety > h3
    "Equipment": "장비",

    // Aim, variables and safety > li
    "Test tubes in a rack, a white tile or sheet of paper as background, droppers or 1 cm<sup>3</sup> graduated pipettes, a thermometer": "시험관대에 꽂은 시험관, 배경으로 쓸 흰 타일이나 종이, 점적기 또는 눈금 1 cm<sup>3</sup> 피펫, 온도계",

    // Aim, variables and safety > li
    "Water baths at about 50 °C and 80 °C (a kettle and beakers), and an ice–water bath": "약 50 °C와 80 °C의 수조(전기 주전자와 비커), 얼음물 수조",

    // Aim, variables and safety > li
    "Iron(III) nitrate solution, 0.0200 mol dm<sup>−3</sup> (in 0.1 mol dm<sup>−3</sup> nitric acid), and a stronger one, 0.100 mol dm<sup>−3</sup>; potassium thiocyanate solutions, 0.00200 and 0.0100 mol dm<sup>−3</sup>; silver nitrate, 0.00500 mol dm<sup>−3</sup>; sodium hydroxide, 1.00 mol dm<sup>−3</sup>": "질산 철(III) 용액 0.0200 mol dm<sup>−3</sup>(0.1 mol dm<sup>−3</sup> 질산에 녹임)과 더 진한 용액 0.100 mol dm<sup>−3</sup>, 싸이오사이안산 칼륨 용액 0.00200과 0.0100 mol dm<sup>−3</sup>, 질산 은 0.00500 mol dm<sup>−3</sup>, 수산화 나트륨 1.00 mol dm<sup>−3</sup>",

    // Aim, variables and safety > li
    "A violet solution of cobalt(II) chloride (about 0.02 mol dm<sup>−3</sup>) in 2 mol dm<sup>−3</sup> chloride; concentrated hydrochloric acid; silver nitrate, 2.0 mol dm<sup>−3</sup> (all dispensed by your teacher)": "2 mol dm<sup>−3</sup> 염화 이온 속의 염화 코발트(II) 보라색 용액(약 0.02 mol dm<sup>−3</sup>), 진한 염산, 질산 은 2.0 mol dm<sup>−3</sup>(모두 선생님이 나눠 줌)",

    // Aim, variables and safety > li
    "<span data-level=\"ahl\" data-no-badge=\"\">HL: colorimeter with a blue filter (about 450 nm) and 1.00 cm cuvettes, a burette, a 1 cm<sup>3</sup> graduated pipette, 10.00 cm<sup>3</sup> volumetric flasks, 0.100 mol dm<sup>−3</sup> nitric acid</span>": "<span data-level=\"ahl\" data-no-badge=\"\">HL: 파란색 필터(약 450 nm)가 있는 비색계와 1.00 cm 큐벳, 뷰렛, 눈금 1 cm<sup>3</sup> 피펫, 10.00 cm<sup>3</sup> 부피 플라스크, 0.100 mol dm<sup>−3</sup> 질산</span>",

    // Aim, variables and safety > p
    "Wear eye protection throughout. <b>Concentrated hydrochloric acid</b> is corrosive and its fumes irritate the lungs: use it only in a fume cupboard, one or two drops at a time, and wear gloves.": "실험 내내 보안경을 쓰세요. <b>진한 염산</b>은 부식성이 있고 증기가 폐를 자극해요. 반드시 흄 후드 안에서 한두 방울씩만 쓰고, 장갑을 끼세요.",

    // Aim, variables and safety > p
    "<b>Cobalt(II) chloride</b> is toxic if swallowed, can cause an allergic skin reaction and may cause cancer if inhaled. Use only the solution, avoid skin contact, and wash your hands afterwards. <b>Silver nitrate</b> stains skin black; the 0.00500 mol dm<sup>−3</sup> solution irritates the eyes and skin, but the 2.0 mol dm<sup>−3</sup> solution is corrosive and oxidising, so wear gloves. <b>Sodium hydroxide</b> solution (1.00 mol dm<sup>−3</sup>) is corrosive to the eyes and skin: wear gloves. <b>Potassium thiocyanate</b> is harmful if swallowed, and it gives off toxic gases with strong acid: never pour thiocyanate waste into a container that holds acid.": "<b>염화 코발트(II)</b>는 삼키면 독성이 있고, 알레르기성 피부 반응을 일으킬 수 있으며, 들이마시면 암을 일으킬 수 있어요. 용액만 쓰고, 피부에 닿지 않게 하고, 끝난 뒤에는 손을 씻으세요. <b>질산 은</b>은 피부를 검게 물들여요. 0.00500 mol dm<sup>−3</sup> 용액은 눈과 피부를 자극하지만, 2.0 mol dm<sup>−3</sup> 용액은 부식성이 있고 산화성이므로 장갑을 끼세요. <b>수산화 나트륨</b> 용액(1.00 mol dm<sup>−3</sup>)은 눈과 피부를 부식시켜요. 장갑을 끼세요. <b>싸이오사이안산 칼륨</b>은 삼키면 해롭고, 강한 산과 만나면 독성 기체를 내놓아요. 싸이오사이안산염 폐액을 산이 든 용기에 절대 버리지 마세요.",

    // Aim, variables and safety > p
    "Hot water baths (up to 80 °C) can scald. Warm tubes in the bath in a rack or with a holder; do not heat the tubes over a flame. Put cobalt and silver waste in the labelled waste container, not down the sink.": "뜨거운 수조(최대 80 °C)는 화상을 입힐 수 있어요. 시험관은 시험관대에 꽂거나 집게로 잡고 수조에서 데우고, 불꽃 위에서 직접 가열하지 마세요. 코발트와 은이 든 폐액은 개수대가 아니라 이름표가 붙은 폐액 용기에 버리세요.",

    // Method > data-toc attribute
    // Method > h2
    "Method": "방법",

    // Method > h3
    "Part A: iron(III) thiocyanate": "A 부분: 싸이오사이안산 철(III)",

    // Method > li
    "Mix 5.0 cm<sup>3</sup> of 0.0200 mol dm<sup>−3</sup> Fe<sup>3+</sup> with 5.0 cm<sup>3</sup> of 0.00200 mol dm<sup>−3</sup> SCN<sup>−</sup> in a test tube. Record the colour against a white background. <em>Why:</em> this is the control tube you compare everything with.": "시험관에 0.0200 mol dm<sup>−3</sup> Fe<sup>3+</sup> 5.0 cm<sup>3</sup>와 0.00200 mol dm<sup>−3</sup> SCN<sup>−</sup> 5.0 cm<sup>3</sup>를 섞어요. 흰 배경 앞에서 색깔을 기록해요. <em>이유:</em> 이것이 모든 시험관을 비교할 기준이 되는 대조 시험관이에요.",

    // Method > li
    "Make the same 10 cm<sup>3</sup> mixture in eight tubes in all. Keep one unchanged as a colour reference.": "같은 10 cm<sup>3</sup> 혼합물을 모두 여덟 개의 시험관에 만들어요. 하나는 색깔 기준으로 그대로 둬요.",

    // Method > li
    "Add, one change per tube, 1 cm<sup>3</sup> of Fe<sup>3+</sup> (0.100 mol dm<sup>−3</sup>); 1 cm<sup>3</sup> of SCN<sup>−</sup> (0.0100 mol dm<sup>−3</sup>); 1 cm<sup>3</sup> of Ag<sup>+</sup> (0.00500 mol dm<sup>−3</sup>); 1 cm<sup>3</sup> of OH<sup>−</sup> (1.00 mol dm<sup>−3</sup>); and 4 cm<sup>3</sup> of water. <em>Why:</em> one change at a time. The four reagent tubes each get the same volume (1 cm<sup>3</sup>); the 4 cm<sup>3</sup> of water shows how much fading is only dilution.": "시험관마다 한 가지씩 변화를 줘요. Fe<sup>3+</sup>(0.100 mol dm<sup>−3</sup>) 1 cm<sup>3</sup>, SCN<sup>−</sup>(0.0100 mol dm<sup>−3</sup>) 1 cm<sup>3</sup>, Ag<sup>+</sup>(0.00500 mol dm<sup>−3</sup>) 1 cm<sup>3</sup>, OH<sup>−</sup>(1.00 mol dm<sup>−3</sup>) 1 cm<sup>3</sup>, 물 4 cm<sup>3</sup>를 각각 넣어요. <em>이유:</em> 한 번에 한 가지만 바꿔요. 시약을 넣는 네 시험관에는 모두 같은 부피(1 cm<sup>3</sup>)를 넣어요. 물 4 cm<sup>3</sup>를 넣은 시험관은 색이 옅어지는 정도 중 묽힘만의 효과가 얼마인지 보여 줘요.",

    // Method > li
    "Mix gently, wait about 30 s, and compare each tube with the reference. Record the colour and any precipitate.": "살살 섞고 약 30 s 기다린 뒤 각 시험관을 기준 시험관과 비교해요. 색깔과 앙금이 생겼는지 기록해요.",

    // Method > li
    "Warm one tube in the 50 °C bath and cool another in the ice bath, for 2 min each. Compare with the reference at room temperature.": "시험관 하나는 50 °C 수조에서 데우고 다른 하나는 얼음 수조에서 식혀요. 각각 2 min 동안 해요. 실온의 기준 시험관과 비교해요.",

    // Method > h3
    "Part B: cobalt(II) chloride": "B 부분: 염화 코발트(II)",

    // Method > li
    "Pour 10 cm<sup>3</sup> of the violet cobalt solution into each of four tubes. Keep one as a reference.": "보라색 코발트 용액 10 cm<sup>3</sup>를 시험관 네 개에 각각 따라요. 하나는 기준으로 남겨 둬요.",

    // Method > li
    "In a fume cupboard add 1 cm<sup>3</sup> of concentrated hydrochloric acid to one tube; add 1 cm<sup>3</sup> of 2.0 mol dm<sup>−3</sup> silver nitrate to another; add 4 cm<sup>3</sup> of water to a third. Mix and compare each with the reference.": "흄 후드 안에서 한 시험관에는 진한 염산 1 cm<sup>3</sup>를, 다른 시험관에는 2.0 mol dm<sup>−3</sup> 질산 은 1 cm<sup>3</sup>를, 세 번째 시험관에는 물 4 cm<sup>3</sup>를 넣어요. 섞은 뒤 각각을 기준 시험관과 비교해요.",

    // Method > li
    "Warm a further tube in the 80 °C bath and cool another in ice, for 2 min each. <em>Why:</em> the temperature is changed without adding anything, so the concentrations do not change and any colour change is a change of <i>K</i>.": "시험관 하나는 80 °C 수조에서 데우고 다른 하나는 얼음에서 식혀요. 각각 2 min 동안 해요. <em>이유:</em> 아무것도 넣지 않고 온도만 바꾸므로 농도는 변하지 않아요. 따라서 색깔 변화가 있다면 <i>K</i>가 변한 거예요.",

    // Method > Additional HL > h3
    "Part C (HL): finding <i>K</i><sub>c</sub> by colorimetry": "C 부분(HL): 비색법으로 <i>K</i><sub>c</sub> 구하기",

    // Method > Additional HL > li
    "<strong>Calibration.</strong> Make five standards. Each contains 5.00 cm<sup>3</sup> of 0.400 mol dm<sup>−3</sup> Fe<sup>3+</sup> (in 0.1 mol dm<sup>−3</sup> HNO<sub>3</sub>) and 0.20, 0.40, 0.60, 0.80 or 1.00 cm<sup>3</sup> of 2.00 × 10<sup>−3</sup> mol dm<sup>−3</sup> SCN<sup>−</sup>, made up to 10.00 cm<sup>3</sup> with the acid. <em>Why:</em> with such a large excess of Fe<sup>3+</sup> almost all the SCN<sup>−</sup> is converted, so [[Fe(SCN)]<sup>2+</sup>] is very close to the starting [SCN<sup>−</sup>].": "<strong>검량.</strong> 표준 용액 다섯 개를 만들어요. 각각 0.400 mol dm<sup>−3</sup> Fe<sup>3+</sup>(0.1 mol dm<sup>−3</sup> HNO<sub>3</sub> 속) 5.00 cm<sup>3</sup>와 2.00 × 10<sup>−3</sup> mol dm<sup>−3</sup> SCN<sup>−</sup> 0.20, 0.40, 0.60, 0.80 또는 1.00 cm<sup>3</sup>를 넣고, 산으로 10.00 cm<sup>3</sup>가 되게 맞춰요. <em>이유:</em> Fe<sup>3+</sup>가 이렇게 크게 과량이면 SCN<sup>−</sup>가 거의 모두 착이온이 되므로, [[Fe(SCN)]<sup>2+</sup>]가 처음 [SCN<sup>−</sup>]에 아주 가까워요.",

    // Method > Additional HL > li
    "Zero the colorimeter with a blank that has the same Fe<sup>3+</sup> and acid but no SCN<sup>−</sup>. Measure the absorbance of each standard and plot absorbance against starting [SCN<sup>−</sup>].": "Fe<sup>3+</sup>와 산은 같지만 SCN<sup>−</sup>는 없는 블랭크로 비색계의 영점을 맞춰요. 표준 용액마다 흡광도를 재고, 흡광도를 처음 [SCN<sup>−</sup>]에 대해 그래프로 그려요.",

    // Method > Additional HL > li
    "<strong>Mixtures.</strong> Make five more tubes, each with 1.00 cm<sup>3</sup> of 2.00 × 10<sup>−3</sup> mol dm<sup>−3</sup> SCN<sup>−</sup> and 1.00, 2.00, 3.00, 4.00 or 5.00 cm<sup>3</sup> of 0.0200 mol dm<sup>−3</sup> Fe<sup>3+</sup>, made up to 10.00 cm<sup>3</sup> with the acid. Leave them at 25 °C for 10 min, zero with a matching blank for each, and read the absorbance. <em>Why:</em> here Fe<sup>3+</sup> is not in huge excess, so there is a real equilibrium mixture.": "<strong>혼합물.</strong> 시험관 다섯 개를 더 만들어요. 각각 2.00 × 10<sup>−3</sup> mol dm<sup>−3</sup> SCN<sup>−</sup> 1.00 cm<sup>3</sup>와 0.0200 mol dm<sup>−3</sup> Fe<sup>3+</sup> 1.00, 2.00, 3.00, 4.00 또는 5.00 cm<sup>3</sup>를 넣고, 산으로 10.00 cm<sup>3</sup>가 되게 맞춰요. 25 °C에서 10 min 동안 두고, 시험관마다 맞는 블랭크로 영점을 맞춘 뒤 흡광도를 읽어요. <em>이유:</em> 이번에는 Fe<sup>3+</sup>가 아주 많은 과량이 아니므로 진짜 평형 혼합물이 만들어져요.",

    // Method > Additional HL > li
    "Use the calibration line to turn each absorbance into the equilibrium [[Fe(SCN)]<sup>2+</sup>], then use an ICE table to find the other two concentrations and <i>K</i><sub>c</sub>.": "검량선으로 흡광도를 평형 [[Fe(SCN)]<sup>2+</sup>]로 바꾼 다음, ICE 표로 나머지 두 농도와 <i>K</i><sub>c</sub>를 구해요.",

    // Run the experiment > data-toc attribute
    // Run the experiment > h2
    "Run the experiment": "실험 해 보기",

    // Run the experiment > h3
    "Parts A and B: disturb the equilibrium": "A, B 부분: 평형에 교란 주기",

    // Run the experiment > p
    "Choose a system, a disturbance and an amount. Say what you expect, then press “Apply the change”. The three tubes show the mixture before the change, just after the change (before it has had time to shift) and at the new equilibrium. The colour is also written in words and the graph shows the concentrations against time. Change the tube again to build up a log.": "계, 교란, 양을 고르세요. 어떻게 될지 예상한 뒤 “변화 주기”를 누르세요. 시험관 세 개는 변화 전의 혼합물, 변화 직후(아직 이동할 시간이 없을 때)의 혼합물, 새 평형의 혼합물을 보여 줘요. 색깔은 글로도 쓰여 있고, 그래프는 시간에 따른 농도를 보여 줘요. 같은 시험관에 변화를 계속 주면서 기록을 쌓아 보세요.",

    // Run the experiment > widget > data-title attribute
    "Disturbing an equilibrium": "평형에 교란 주기",

    // Run the experiment > widget > figcaption
    "The solution colours in the drawing are computed from the concentrations in the tube, with made-up absorptivities that give the familiar hues; they are an approximation of what you would see. Each run gives a slightly different value of <i>K</i>, as in a real sample. The graph’s sloping part is drawn with an illustrative time constant: both equilibria in real tubes settle in seconds. The model uses illustrative enthalpy changes of −20 kJ mol<sup>−1</sup> (iron) and +50 kJ mol<sup>−1</sup> (cobalt); they are not data-booklet values.": "그림 속 용액의 색깔은 시험관의 농도로 계산한 것이며, 익숙한 색조가 나오도록 만든 가상의 흡광 계수를 썼어요. 실제로 보이는 색깔을 근사한 거예요. 실제 시료처럼 실행할 때마다 <i>K</i> 값이 조금씩 달라져요. 그래프에서 기울어진 부분은 예시용 시간 상수로 그렸어요. 실제 시험관에서는 두 평형 모두 몇 초 안에 자리를 잡아요. 이 모형은 예시용 엔탈피 변화 −20 kJ mol<sup>−1</sup>(철)과 +50 kJ mol<sup>−1</sup>(코발트)를 써요. 데이터 부클릿의 값이 아니에요.",

    // Run the experiment > h3
    "Runs to try": "해 볼 실험",

    // Run the experiment > li
    "Iron system. Predict, then add Fe<sup>3+</sup>. Repeat with SCN<sup>−</sup>. Both shift the same way. Why?": "철 계. 예상한 뒤 Fe<sup>3+</sup>를 더해 보세요. SCN<sup>−</sup>로도 반복하세요. 두 경우 모두 같은 쪽으로 이동해요. 그 이유는 무엇일까요?",

    // Run the experiment > li
    "Add Ag<sup>+</sup>, then OH<sup>−</sup>. Neither is in the equation, yet the red colour fades. Which species does each remove?": "Ag<sup>+</sup>를 넣고, 다음에 OH<sup>−</sup>를 넣어 보세요. 둘 다 반응식에 없는데도 붉은색이 옅어져요. 각각 어떤 화학종을 제거할까요?",

    // Run the experiment > li
    "Add water. The colour fades. How much of that is only dilution? Compare with the “much paler” or “paler” wording and with the sloping part of the graph.": "물을 넣어 보세요. 색깔이 옅어져요. 그중 묽힘만의 효과는 얼마일까요? “이전보다 훨씬 옅음”, “이전보다 옅음”이라는 표현과 그래프의 기울어진 부분을 비교해 보세요.",

    // Run the experiment > li
    "Warm to 75 °C, then cool to 5 °C. Does <i>K</i> change? Is the forward reaction exothermic or endothermic?": "75 °C까지 데웠다가 5 °C까지 식혀 보세요. <i>K</i>가 변하나요? 정반응은 발열일까요, 흡열일까요?",

    // Run the experiment > li
    "Cobalt system. Add Cl<sup>−</sup>, Ag<sup>+</sup> and water to a fresh tube, one at a time. Then heat and cool a fresh tube. Which direction is endothermic?": "코발트 계. 새 시험관에 Cl<sup>−</sup>, Ag<sup>+</sup>, 물을 한 번에 하나씩 넣어 보세요. 그런 다음 새 시험관을 가열하고 식혀 보세요. 어느 방향이 흡열일까요?",

    // Run the experiment > key idea > p
    "Adding a reagent can change the colour in two ways: by shifting the equilibrium and by diluting the mixture. The shift is what Le Châtelier’s principle predicts. The final colour of a diluted mixture is paler than it was before even when the shift is to the right. Look at the direction, not only at the depth of colour.": "시약을 더하면 색깔이 두 가지 방식으로 변할 수 있어요. 평형이 이동하는 것과 혼합물이 묽어지는 것이에요. 이동 방향은 르샤틀리에 원리가 예측하는 것이에요. 묽어진 혼합물의 최종 색깔은 평형이 오른쪽으로 이동하더라도 이전보다 옅어요. 색깔의 진하기만 보지 말고 방향을 보세요.",

    // Run the experiment > Additional HL > h3
    "Q against K": "Q와 K 비교",

    // Run the experiment > Additional HL > p
    "Set concentrations and a temperature and see which way the net reaction goes. Start with the equilibrium values from the rig, then change one slider as if a reagent had just been added.": "농도와 온도를 정해서 알짜 반응이 어느 쪽으로 진행하는지 확인해 보세요. 먼저 장치에서 가져온 평형 값으로 시작한 다음, 시약을 방금 넣은 것처럼 슬라이더 하나를 바꿔 보세요.",

    // Run the experiment > widget > Additional HL > data-title attribute
    "Q against K for the iron(III) thiocyanate system": "싸이오사이안산 철(III) 계의 Q와 K 비교",

    // Run the experiment > widget > Additional HL > figcaption
    "K is 1.4 × 10<sup>2</sup> at 25 °C (a textbook value) and changes with temperature using an illustrative enthalpy change of −20 kJ mol<sup>−1</sup>. The scale is logarithmic.": "K는 25 °C에서 1.4 × 10<sup>2</sup>(교과서 값)이고, 예시용 엔탈피 변화 −20 kJ mol<sup>−1</sup>에 따라 온도에 따라 변해요. 눈금은 로그 눈금이에요.",

    // Run the experiment > Additional HL > h3
    "Part C: colorimetry and <i>K</i><sub>c</sub>": "C 부분: 비색법과 <i>K</i><sub>c</sub>",

    // Run the experiment > Additional HL > p
    "Measure the calibration standards, then the five mixtures. Draw the best-fit line and show the working. Try the other filters, and try zeroing with distilled water to see what goes wrong. A reading above 1.0 is marked, because colorimeters are not reliable there.": "검량용 표준 용액을 재고, 다음에 혼합물 다섯 개를 재세요. 가장 잘 맞는 직선을 그리고 풀이 과정을 보여 주세요. 다른 필터도 써 보고, 증류수로 영점을 맞추면 무엇이 잘못되는지도 확인해 보세요. 비색계는 1.0이 넘는 값에서는 믿을 수 없으므로 그런 값에는 표시가 붙어요.",

    // Run the experiment > widget > Additional HL > data-title attribute
    "Calibration and Kc by colorimetry": "비색법으로 검량선과 Kc 구하기",

    // Run the experiment > widget > Additional HL > figcaption
    "The colorimeter model gives absorbance proportional to the concentration of the complex, at a path length of 1.00 cm, with random noise and a small contribution from the Fe<sup>3+</sup> itself. The molar absorptivity at 447 nm is 4.7 × 10<sup>3</sup> dm<sup>3</sup> mol<sup>−1</sup> cm<sup>−1</sup> (a textbook-level value); at the other filters the values are model values. Each run uses a slightly different true <i>K</i>, and the pipettes deliver slightly different volumes.": "비색계 모형은 광로 길이 1.00 cm에서 착이온의 농도에 비례하는 흡광도를 주며, 무작위 잡음과 Fe<sup>3+</sup> 자체의 작은 기여가 들어 있어요. 447 nm에서의 몰 흡광 계수는 4.7 × 10<sup>3</sup> dm<sup>3</sup> mol<sup>−1</sup> cm<sup>−1</sup>(교과서 수준의 값)이고, 다른 필터의 값은 모형 값이에요. 실행할 때마다 참값 <i>K</i>가 조금씩 다르고, 피펫이 내보내는 부피도 조금씩 달라요.",

    // Processing the data > data-toc attribute
    // Processing the data > h2
    "Processing the data": "자료 처리하기",

    // Processing the data > worked example > h3
    "Predicting and explaining a shift": "이동 예측하고 설명하기",

    // Processing the data > worked example > p
    "A student adds a few drops of silver nitrate to a red equilibrium mixture of Fe<sup>3+</sup>, SCN<sup>−</sup> and [Fe(SCN)]<sup>2+</sup>. A white precipitate forms and the solution turns pale orange. Explain the observations.": "한 학생이 Fe<sup>3+</sup>, SCN<sup>−</sup>, [Fe(SCN)]<sup>2+</sup>가 든 붉은색 평형 혼합물에 질산 은을 몇 방울 넣어요. 흰색 앙금이 생기고 용액이 옅은 주황색으로 변해요. 관찰 결과를 설명하시오 (explain).",

    // Processing the data > worked example > data-title attribute
    "Say what the added ion does": "넣은 이온이 하는 일 말하기",

    // Processing the data > worked example > p
    "Silver ions are not in the equilibrium, so look for a reaction with one of the species that is.": "은 이온은 평형에 들어 있지 않으므로, 평형에 있는 화학종 중 하나와 하는 반응을 찾아보세요.",

    // Processing the data > worked example > data-title attribute
    "State the change to the equilibrium": "평형에 생기는 변화 쓰기",

    // Processing the data > worked example > p
    "The precipitate is the white solid you see, and it removes one reactant from the solution.": "앙금이 눈에 보이는 흰색 고체이고, 이것이 용액에서 반응물 하나를 제거해요.",

    // Processing the data > worked example > maths line
    "[SCN<sup>−</sup>] decreases": "[SCN<sup>−</sup>] 감소",

    // Processing the data > worked example > data-title attribute
    "Apply Le Châtelier": "르샤틀리에 원리 적용하기",

    // Processing the data > worked example > p
    "The system opposes the change by making more of what was removed. That is the reverse reaction.": "계는 제거된 물질을 더 만들어서 그 변화를 거슬러요. 그것은 역반응이에요.",

    // Processing the data > worked example > maths line
    "position shifts to the left: [Fe(SCN)]<sup>2+</sup> → Fe<sup>3+</sup> + SCN<sup>−</sup>": "평형 위치가 왼쪽으로 이동: [Fe(SCN)]<sup>2+</sup> → Fe<sup>3+</sup> + SCN<sup>−</sup>",

    // Processing the data > worked example > data-title attribute
    "Link to the observation and to K": "관찰 결과와 K에 연결하기",

    // Processing the data > worked example > p
    "Less red complex means a paler colour. Only temperature changes <i>K</i>.": "붉은 착이온이 줄면 색깔이 옅어져요. <i>K</i>를 바꾸는 것은 온도뿐이에요.",

    // Processing the data > worked example > maths line
    "colour fades to pale orange; <i>K</i> unchanged": "색깔이 옅은 주황색으로 옅어짐, <i>K</i>는 변하지 않음",

    // Processing the data > worked example > p
    "Ag<sup>+</sup> removes SCN<sup>−</sup> as AgSCN. The position shifts to the left, so there is less [Fe(SCN)]<sup>2+</sup> and the colour fades. <i>K</i> is unchanged because the temperature is the same.": "Ag<sup>+</sup>가 SCN<sup>−</sup>를 AgSCN으로 제거해요. 평형 위치가 왼쪽으로 이동하므로 [Fe(SCN)]<sup>2+</sup>가 줄고 색깔이 옅어져요. 온도가 같으므로 <i>K</i>는 변하지 않아요.",

    // Processing the data > try it > p
    "For Fe<sup>3+</sup>(aq) + SCN<sup>−</sup>(aq) ⇌ [Fe(SCN)]<sup>2+</sup>(aq), <i>K</i> = 1.4 × 10<sup>2</sup> at 25 °C. Calculate <i>K</i> for [Fe(SCN)]<sup>2+</sup>(aq) ⇌ Fe<sup>3+</sup>(aq) + SCN<sup>−</sup>(aq) at the same temperature.": "Fe<sup>3+</sup>(aq) + SCN<sup>−</sup>(aq) ⇌ [Fe(SCN)]<sup>2+</sup>(aq)에서 25 °C일 때 <i>K</i> = 1.4 × 10<sup>2</sup>이에요. 같은 온도에서 [Fe(SCN)]<sup>2+</sup>(aq) ⇌ Fe<sup>3+</sup>(aq) + SCN<sup>−</sup>(aq)의 <i>K</i>를 계산하시오 (calculate).",

    // Processing the data > try it > li
    "The reverse reaction has the reciprocal expression for <i>K</i>.": "역반응의 <i>K</i> 식은 정반응의 역수예요.",

    // Processing the data > try it > p
    "A value much smaller than 1: the complex dissociates only a little, which agrees with a forward <i>K</i> much larger than 1.": "1보다 훨씬 작은 값이에요. 착이온은 조금만 해리되는데, 이는 1보다 훨씬 큰 정반응의 <i>K</i>와 일치해요.",

    // Processing the data > Additional HL > h3
    "Worked example: <i>K</i><sub>c</sub> from absorbance": "예제: 흡광도로 <i>K</i><sub>c</sub> 구하기",

    // Processing the data > table > Additional HL > caption
    "Calibration standards (Fe<sup>3+</sup> 0.200 mol dm<sup>−3</sup> in each; blue filter; absorbance ±0.005)": "검량용 표준 용액(각각 Fe<sup>3+</sup> 0.200 mol dm<sup>−3</sup>, 파란색 필터, 흡광도 ±0.005)",

    // Processing the data > table > Additional HL > th
    "[SCN<sup>−</sup>] / 10<sup>−5</sup> mol dm<sup>−3</sup>": "[SCN<sup>−</sup>] / 10<sup>−5</sup> mol dm<sup>−3</sup>",

    // Processing the data > table > Additional HL > th
    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Absorbance": "흡광도",

    // Processing the data > worked example > Additional HL > h3
    "The equilibrium constant of Fe<sup>3+</sup> + SCN<sup>−</sup> ⇌ [Fe(SCN)]<sup>2+</sup>": "Fe<sup>3+</sup> + SCN<sup>−</sup> ⇌ [Fe(SCN)]<sup>2+</sup>의 평형 상수",

    // Processing the data > worked example > Additional HL > p
    "The line of best fit through the calibration data passes through the origin and has a gradient of 4.53 × 10<sup>3</sup> dm<sup>3</sup> mol<sup>−1</sup>. A mixture is made from 2.00 cm<sup>3</sup> of 0.0200 mol dm<sup>−3</sup> Fe<sup>3+</sup> and 1.00 cm<sup>3</sup> of 2.00 × 10<sup>−3</sup> mol dm<sup>−3</sup> SCN<sup>−</sup>, made up to 10.00 cm<sup>3</sup>. Its absorbance is 0.333. Calculate <i>K</i><sub>c</sub>, and the percentage error if the textbook value is 1.4 × 10<sup>2</sup>.": "검량 자료를 지나는 가장 잘 맞는 직선은 원점을 지나고 기울기가 4.53 × 10<sup>3</sup> dm<sup>3</sup> mol<sup>−1</sup>이에요. 0.0200 mol dm<sup>−3</sup> Fe<sup>3+</sup> 2.00 cm<sup>3</sup>와 2.00 × 10<sup>−3</sup> mol dm<sup>−3</sup> SCN<sup>−</sup> 1.00 cm<sup>3</sup>를 섞고 10.00 cm<sup>3</sup>가 되게 맞춰 혼합물을 만들어요. 이 혼합물의 흡광도는 0.333이에요. <i>K</i><sub>c</sub>를 계산하고, 교과서 값이 1.4 × 10<sup>2</sup>일 때의 백분율 오차도 계산하시오 (calculate).",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Starting concentrations": "처음 농도",

    // Processing the data > worked example > Additional HL > p
    "Dilution into 10.00 cm<sup>3</sup>: <i>c</i> = <i>c</i><sub>stock</sub> × <i>V</i> ÷ 10.00.": "10.00 cm<sup>3</sup>로 묽힘: <i>c</i> = <i>c</i><sub>stock</sub> × <i>V</i> ÷ 10.00.",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Equilibrium [Fe(SCN)²⁺] from the line": "직선에서 구한 평형 [Fe(SCN)²⁺]",

    // Processing the data > worked example > Additional HL > p
    "The calibration line gives concentration = absorbance ÷ gradient.": "검량선에서 농도 = 흡광도 ÷ 기울기예요.",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Fill in the ICE table": "ICE 표 채우기",

    // Processing the data > worked example > Additional HL > p
    "One mole of complex uses up one mole each of Fe<sup>3+</sup> and SCN<sup>−</sup>.": "착이온 1 mol이 생길 때 Fe<sup>3+</sup>와 SCN<sup>−</sup>는 각각 1 mol씩 쓰여요.",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Substitute into the expression": "식에 대입하기",

    // Processing the data > worked example > Additional HL > p
    "Use the equilibrium concentrations, in mol dm<sup>−3</sup>. The units work out as dm<sup>3</sup> mol<sup>−1</sup>, but equilibrium constants are normally quoted without units at this level.": "평형 농도를 mol dm<sup>−3</sup> 단위로 써요. 단위는 dm<sup>3</sup> mol<sup>−1</sup>이 되지만, 이 수준에서는 평형 상수를 보통 단위 없이 써요.",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Percentage error and rounding": "백분율 오차와 반올림",

    // Processing the data > worked example > Additional HL > p
    "The textbook value has two significant figures and the method is less precise than the data, so quote <i>K</i><sub>c</sub> to two.": "교과서 값은 유효 숫자가 2자리이고 이 방법은 자료보다 정밀도가 낮으므로, <i>K</i><sub>c</sub>도 2자리로 쓰세요.",

    // Processing the data > worked example > Additional HL > maths line
    "% error = (148 − 140) ÷ 140 × 100 = 5.7 %": "백분율 오차 = (148 − 140) ÷ 140 × 100 = 5.7 %",

    // Processing the data > worked example > Additional HL > maths line
    "<i>K</i><sub>c</sub> = <b>1.5 × 10<sup>2</sup></b>, 5.7 % above the textbook value": "<i>K</i><sub>c</sub> = <b>1.5 × 10<sup>2</sup></b>, 교과서 값보다 5.7 % 커요",

    // Processing the data > worked example > Additional HL > p
    "<i>K</i><sub>c</sub> ≈ 1.5 × 10<sup>2</sup> (148), 5.7 % higher than 1.4 × 10<sup>2</sup>.": "<i>K</i><sub>c</sub> ≈ 1.5 × 10<sup>2</sup>(148)이며, 1.4 × 10<sup>2</sup>보다 5.7 % 높아요.",

    // Processing the data > try it > Additional HL > p
    "Another mixture has [Fe<sup>3+</sup>]<sub>0</sub> = 2.00 × 10<sup>−3</sup> mol dm<sup>−3</sup> and [SCN<sup>−</sup>]<sub>0</sub> = 2.00 × 10<sup>−4</sup> mol dm<sup>−3</sup>. Its absorbance is 0.205. Use the same calibration gradient, 4.53 × 10<sup>3</sup> dm<sup>3</sup> mol<sup>−1</sup>, to calculate <i>K</i><sub>c</sub>.": "다른 혼합물은 [Fe<sup>3+</sup>]<sub>0</sub> = 2.00 × 10<sup>−3</sup> mol dm<sup>−3</sup>, [SCN<sup>−</sup>]<sub>0</sub> = 2.00 × 10<sup>−4</sup> mol dm<sup>−3</sup>이고 흡광도는 0.205예요. 같은 검량선 기울기 4.53 × 10<sup>3</sup> dm<sup>3</sup> mol<sup>−1</sup>을 써서 <i>K</i><sub>c</sub>를 계산하시오 (calculate).",

    // Processing the data > try it > Additional HL > li
    "Find the equilibrium concentration of the complex first: absorbance ÷ gradient.": "먼저 착이온의 평형 농도를 구해요: 흡광도 ÷ 기울기.",

    // Processing the data > try it > Additional HL > li
    "<i>x</i> = 4.53 × 10<sup>−5</sup> mol dm<sup>−3</sup>. Subtract it from both initial concentrations.": "<i>x</i> = 4.53 × 10<sup>−5</sup> mol dm<sup>−3</sup>. 이것을 두 처음 농도에서 각각 빼요.",

    // Processing the data > common mistake > p
    "Do not use the starting concentrations in the expression for <i>K</i><sub>c</sub>. The expression needs the concentrations <em>at equilibrium</em>, which come from the ICE table.": "<i>K</i><sub>c</sub> 식에 처음 농도를 쓰면 안 돼요. 식에는 ICE 표에서 얻는 <em>평형에서의</em> 농도가 필요해요.",

    // Uncertainties > data-toc attribute
    // Uncertainties > h2
    "Uncertainties": "불확도",

    // Uncertainties > p
    "Parts A and B are qualitative. They have no numerical result, so there is nothing to propagate. The uncertainty is in the judgement of a colour. Reduce it by comparing every tube with an unchanged reference tube against a white background, and by warming and cooling to temperatures read from a thermometer (±0.5 °C).": "A, B 부분은 정성 실험이에요. 수치 결과가 없으므로 전파할 것이 없어요. 불확도는 색깔을 판단하는 데 있어요. 모든 시험관을 흰 배경 앞에서 변화를 주지 않은 기준 시험관과 비교하고, 온도계로 읽은 온도(±0.5 °C)로 데우고 식히면 불확도를 줄일 수 있어요.",

    // Uncertainties > Additional HL > p
    "For Part C, work out the percentage uncertainty of each quantity in the worked example and add them. This is the rule for a quotient: add percentage uncertainties.": "C 부분에서는 예제에서 각 양의 백분율 불확도를 구해 더해요. 이것이 나눗셈에 대한 규칙이에요: 백분율 불확도를 더해요.",

    // Uncertainties > table > Additional HL > caption
    "Percentage uncertainties for the worked example": "예제의 백분율 불확도",

    // Uncertainties > table > Additional HL > th
    "Quantity": "양",

    // Uncertainties > table > Additional HL > th
    "Absolute uncertainty": "절대 불확도",

    // Uncertainties > table > Additional HL > th
    "Percentage uncertainty": "백분율 불확도",

    // Uncertainties > table > Additional HL > th
    "[Fe<sup>3+</sup>]<sub>0</sub>: 2.00 cm<sup>3</sup> from a burette, flask 10.00 cm<sup>3</sup>": "[Fe<sup>3+</sup>]<sub>0</sub>: 뷰렛으로 잰 2.00 cm<sup>3</sup>, 플라스크 10.00 cm<sup>3</sup>",

    // Uncertainties > table > Additional HL > td
    "±0.05 cm<sup>3</sup>, ±0.02 cm<sup>3</sup>": "±0.05 cm<sup>3</sup>, ±0.02 cm<sup>3</sup>",

    // Uncertainties > table > Additional HL > th
    "[SCN<sup>−</sup>]<sub>0</sub>: 1.00 cm<sup>3</sup> pipette, flask 10.00 cm<sup>3</sup>": "[SCN<sup>−</sup>]<sub>0</sub>: 피펫으로 잰 1.00 cm<sup>3</sup>, 플라스크 10.00 cm<sup>3</sup>",

    // Uncertainties > table > Additional HL > td
    "±0.01 cm<sup>3</sup>, ±0.02 cm<sup>3</sup>": "±0.01 cm<sup>3</sup>, ±0.02 cm<sup>3</sup>",

    // Uncertainties > table > Additional HL > th
    "Absorbance 0.333": "흡광도 0.333",

    // Uncertainties > table > Additional HL > th
    "[SCN<sup>−</sup>]<sub>eq</sub> = 1.27 × 10<sup>−4</sup>": "[SCN<sup>−</sup>]<sub>eq</sub> = 1.27 × 10<sup>−4</sup>",

    // Uncertainties > table > Additional HL > td
    "±2.4 × 10<sup>−6</sup> from [SCN<sup>−</sup>]<sub>0</sub> and ±1.1 × 10<sup>−6</sup> from <i>x</i> (the two add): ±3.5 × 10<sup>−6</sup>": "[SCN<sup>−</sup>]<sub>0</sub>에서 ±2.4 × 10<sup>−6</sup>, <i>x</i>에서 ±1.1 × 10<sup>−6</sup>(두 값을 더함): ±3.5 × 10<sup>−6</sup>",

    // Uncertainties > table > Additional HL > th
    "[Fe<sup>3+</sup>]<sub>eq</sub> = 3.93 × 10<sup>−3</sup>": "[Fe<sup>3+</sup>]<sub>eq</sub> = 3.93 × 10<sup>−3</sup>",

    // Uncertainties > table > Additional HL > td
    "almost the same as [Fe<sup>3+</sup>]<sub>0</sub>": "[Fe<sup>3+</sup>]<sub>0</sub>와 거의 같음",

    // Uncertainties > table > Additional HL > th
    "<i>K</i><sub>c</sub> = <i>x</i> ÷ ([Fe<sup>3+</sup>][SCN<sup>−</sup>])": "<i>K</i><sub>c</sub> = <i>x</i> ÷ ([Fe<sup>3+</sup>][SCN<sup>−</sup>])",

    // Uncertainties > Additional HL > p
    "So <i>K</i><sub>c</sub> = 148 ± 10, or 1.5 × 10<sup>2</sup> ± 7 %. The percentage error (5.7 %) is smaller than the percentage uncertainty (7.0 %), so the result agrees with the textbook value within the uncertainty of the method. The calibration gradient has its own uncertainty, which this simple treatment leaves out, and the textbook value itself depends on the acid concentration and the ionic strength of the solution.": "따라서 <i>K</i><sub>c</sub> = 148 ± 10, 즉 1.5 × 10<sup>2</sup> ± 7 %예요. 백분율 오차(5.7 %)가 백분율 불확도(7.0 %)보다 작으므로, 이 결과는 방법의 불확도 범위 안에서 교과서 값과 일치해요. 검량선 기울기에도 불확도가 있지만 이 간단한 처리에서는 생략했고, 교과서 값 자체도 산의 농도와 용액의 이온 세기에 따라 달라져요.",

    // Uncertainties > Additional HL > p
    "The set of five values of <i>K</i><sub>c</sub> from the five tubes also shows the random error directly: half the range gives an uncertainty in the mean. A single tube with a small [Fe<sup>3+</sup>]<sub>0</sub> has a small absorbance and so a large percentage uncertainty.": "시험관 다섯 개에서 얻은 <i>K</i><sub>c</sub> 값 다섯 개로도 우연 오차를 바로 볼 수 있어요. 범위의 절반이 평균의 불확도예요. [Fe<sup>3+</sup>]<sub>0</sub>가 작은 시험관은 흡광도가 작아서 백분율 불확도가 커요.",

    // Uncertainties > exam tip (shown in English + translation) > Additional HL > p
    "Give the final answer with a number of significant figures that matches the least precise data (usually 2 or 3 here). Compare the percentage error with the percentage uncertainty and say which is larger, and what that suggests: if the error is larger, there is a systematic error.": "최종 답은 가장 정밀도가 낮은 자료에 맞는 유효 숫자(여기서는 보통 2자리나 3자리)로 쓰세요. 백분율 오차와 백분율 불확도를 비교해 어느 쪽이 더 큰지, 그것이 무엇을 뜻하는지 말하세요. 오차가 더 크면 계통 오차가 있는 거예요.",

    // Evaluation: errors and improvements > data-toc attribute
    // Evaluation: errors and improvements > table > caption
    "Errors and improvements": "오차와 개선",

    // Evaluation: errors and improvements > h2
    "Evaluation: errors and improvements": "평가: 오차와 개선",

    // Evaluation: errors and improvements > p
    "<dfn data-def=\"Errors that scatter readings unpredictably above and below the true value. Repeating and averaging reduces their effect.\">Random errors</dfn> are reduced by repeating and averaging. <dfn data-def=\"Errors that shift every reading in the same direction. Repeating does not reduce them: the method or apparatus must change.\">Systematic errors</dfn> need a change of method.": "<dfn data-def=\"읽은 값을 참값 위아래로 예측할 수 없게 흩뜨리는 오차. 반복해서 평균을 내면 영향을 줄일 수 있다.\">우연 오차 <span class=\"en-term\">(random errors)</span></dfn>는 반복해서 평균을 내면 줄어요. <dfn data-def=\"모든 읽은 값을 같은 방향으로 치우치게 하는 오차. 반복해도 줄지 않으며, 방법이나 장치를 바꿔야 한다.\">계통 오차 <span class=\"en-term\">(systematic errors)</span></dfn>는 방법을 바꿔야 해요.",

    // Evaluation: errors and improvements > data-def attribute
    "Errors that scatter readings unpredictably above and below the true value. Repeating and averaging reduces their effect.": "읽은 값을 참값 위아래로 예측할 수 없게 흩뜨리는 오차. 반복해서 평균을 내면 영향을 줄일 수 있다.",

    // Evaluation: errors and improvements > data-def attribute
    "Errors that shift every reading in the same direction. Repeating does not reduce them: the method or apparatus must change.": "모든 읽은 값을 같은 방향으로 치우치게 하는 오차. 반복해도 줄지 않으며, 방법이나 장치를 바꿔야 한다.",

    // Evaluation: errors and improvements > table > th
    "Source of error": "오차 원인",

    // Evaluation: errors and improvements > table > th
    "Type and effect on the result": "종류와 결과에 미치는 영향",

    // Evaluation: errors and improvements > table > th
    "Realistic improvement": "현실적인 개선 방법",

    // Evaluation: errors and improvements > table > td
    "Judging colour by eye (Parts A and B)": "눈으로 색깔 판단하기(A, B 부분)",

    // Evaluation: errors and improvements > table > td
    "Random and subjective. A small shift may not be seen, and two people may disagree.": "우연 오차이고 주관적이에요. 작은 이동은 눈에 띄지 않을 수 있고, 사람마다 판단이 다를 수 있어요.",

    // Evaluation: errors and improvements > table > td
    "Compare with an unchanged reference tube on a white background; use a colorimeter to put a number on the change.": "변화를 주지 않은 기준 시험관을 흰 배경 앞에서 비교하세요. 비색계로 변화를 수치로 나타내세요.",

    // Evaluation: errors and improvements > table > td
    "Adding a large volume of a reagent": "시약을 많은 부피로 넣기",

    // Evaluation: errors and improvements > table > td
    "The dilution also makes the solution paler, which can be mistaken for a shift to the left.": "묽어지면서 용액도 옅어지므로, 왼쪽으로 이동한 것으로 착각할 수 있어요.",

    // Evaluation: errors and improvements > table > td
    "Add the same small volume of water to the reference tube, so that the dilution is the same.": "기준 시험관에도 같은 소량의 물을 넣어 묽힘의 정도를 똑같이 맞추세요.",

    // Evaluation: errors and improvements > table > td
    "Thiocyanate has not reached equilibrium, or the temperature has drifted": "싸이오사이안산 이온이 평형에 도달하지 못했거나 온도가 변함",

    // Evaluation: errors and improvements > table > td
    "Systematic. The complex concentration is off, and so is <i>K</i><sub>c</sub>.": "계통 오차예요. 착이온 농도가 틀리고, <i>K</i><sub>c</sub>도 틀려요.",

    // Evaluation: errors and improvements > table > td
    "Leave the tubes for 10 min in a water bath at a fixed temperature, read the bath with a thermometer.": "온도를 일정하게 맞춘 수조에 시험관을 10 min 동안 두고, 수조의 온도를 온도계로 읽으세요.",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Calibration assumes all the SCN<sup>−</sup> becomes complex": "검량할 때 SCN<sup>−</sup>가 모두 착이온이 된다고 가정함",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Systematic. With 0.200 mol dm<sup>−3</sup> Fe<sup>3+</sup>, about 3 % of the SCN<sup>−</sup> is left over, so each concentration found from the line is about 3 % too large and <i>K</i><sub>c</sub> comes out high.": "계통 오차예요. Fe<sup>3+</sup> 0.200 mol dm<sup>−3</sup>에서는 SCN<sup>−</sup>의 약 3 %가 남으므로, 검량선에서 구한 농도는 각각 약 3 % 너무 크고 <i>K</i><sub>c</sub>는 높게 나와요.",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Use a larger excess of Fe<sup>3+</sup>, or correct the calibration for the fraction converted, using a first estimate of <i>K</i><sub>c</sub>.": "Fe<sup>3+</sup>를 더 크게 과량으로 쓰거나, <i>K</i><sub>c</sub>의 첫 추정값을 이용해 착이온이 된 비율만큼 검량선을 보정하세요.",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Colorimeter zeroed with water instead of a blank": "물로 영점을 맞춘 비색계(블랭크를 쓰지 않음)",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Systematic. Fe<sup>3+</sup> itself absorbs a little light, so every absorbance is raised, and by different amounts in different tubes.": "계통 오차예요. Fe<sup>3+</sup> 자체가 빛을 조금 흡수하므로 모든 흡광도가 높아지고, 시험관마다 높아지는 정도도 달라요.",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Zero with a blank that has the same Fe<sup>3+</sup> and acid but no SCN<sup>−</sup>.": "Fe<sup>3+</sup>와 산은 같지만 SCN<sup>−</sup>는 없는 블랭크로 영점을 맞추세요.",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Small volumes of stock solution (0.20 cm<sup>3</sup>)": "소량의 원액(0.20 cm<sup>3</sup>) 사용",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Random. ±0.01 cm<sup>3</sup> is a 5 % uncertainty in that standard.": "우연 오차예요. ±0.01 cm<sup>3</sup>는 그 표준 용액에서 5 %의 불확도예요.",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Use a more dilute stock solution so that larger volumes are measured, or a more precise pipette.": "더 묽은 원액을 써서 더 큰 부피를 재거나, 더 정밀한 피펫을 쓰세요.",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Absorbance above 1.0, or the wrong filter": "1.0이 넘는 흡광도, 또는 잘못 고른 필터",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Readings become unreliable, or the sensitivity is low, so the percentage uncertainty is large.": "읽은 값을 믿을 수 없거나 감도가 낮아서 백분율 불확도가 커져요.",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Choose the filter that the solution absorbs most (blue for this red complex) and dilute any tube that reads above 1.0.": "용액이 가장 많이 흡수하는 필터(이 붉은 착이온은 파란색)를 고르고, 1.0이 넘게 읽히는 시험관은 묽히세요.",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Textbook <i>K</i><sub>c</sub> measured under different conditions": "다른 조건에서 측정한 교과서 <i>K</i><sub>c</sub>",

    // Evaluation: errors and improvements > table > Additional HL > td
    "The acid concentration and ionic strength change the value, so a difference is not necessarily an error in the experiment.": "산의 농도와 이온 세기에 따라 값이 달라지므로, 차이가 있다고 해서 반드시 실험의 오차인 것은 아니에요.",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Say what conditions the literature value applies to, and keep the acid concentration the same in all tubes.": "문헌값이 어떤 조건에서 구한 값인지 밝히고, 모든 시험관에서 산의 농도를 같게 하세요.",

    // Evaluation: errors and improvements > common mistake > p
    "“The reaction went to completion” is wrong for an equilibrium. The position shifts, but there is always some of each species. And “K increased” is wrong for a change of concentration: only temperature changes K.": "“반응이 완결까지 진행됐다”는 평형에서는 틀린 말이에요. 평형 위치는 이동하지만 각 화학종이 항상 조금은 남아 있어요. 또 농도를 바꿨을 때 “K가 커졌다”고 하는 것도 틀려요. K를 바꾸는 것은 온도뿐이에요.",

    // Exam practice > data-toc attribute
    // Exam practice > h2
    "Exam practice": "시험 문제 연습",

    // Exam practice > p
    "These questions are in the style of Paper 1B: they are built on the experiments you have just done. Work on paper first, then check. Questions marked Additional HL need <i>Q</i> or the ICE table.": "이 문제들은 Paper 1B 유형으로, 방금 한 실험을 바탕으로 만든 거예요. 먼저 종이에 풀고 나서 확인하세요. HL 추가 내용으로 표시된 문제에는 <i>Q</i>나 ICE 표가 필요해요.",

    // Exam practice > data-title attribute
    "Lab 14 exam practice": "실험 14 시험 문제 연습",

    // Exam practice > not needed for IB > p
    "The guide asks you to apply Le Châtelier’s principle to concentration, pressure and temperature, and to know that a catalyst does not change the position or <i>K</i>. It does not ask you to know the colours of these particular complexes or their <i>K</i> values: in an exam they are given. The equilibrium constants in this lab are illustrative. Quadratic equations are not assessed in equilibrium calculations; the approximation for a very small <i>K</i> is.": "교수요목은 농도, 압력, 온도에 르샤틀리에 원리를 적용하고, 촉매가 평형 위치와 <i>K</i>를 바꾸지 않는다는 것을 알도록 요구해요. 이 특정 착이온의 색깔이나 <i>K</i> 값을 알도록 요구하지는 않아요. 시험에서는 이런 값이 주어져요. 이 실험의 평형 상수는 예시용이에요. 평형 계산에서 이차 방정식은 평가하지 않지만, <i>K</i>가 매우 작을 때의 근사는 평가해요.",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "10⁻⁴ mol dm⁻³": "10⁻⁴ mol dm⁻³",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "[Fe(SCN)²⁺]": "[Fe(SCN)²⁺]",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "[SCN⁻]": "[SCN⁻]",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "10⁻³ mol dm⁻³": "10⁻³ mol dm⁻³",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "[CoCl₄²⁻]": "[CoCl₄²⁻]",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "[Co(H₂O)₆²⁺]": "[Co(H₂O)₆²⁺]",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "very pale yellow": "아주 옅은 노란색",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "pale orange": "옅은 주황색",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "orange-red": "주황빛 붉은색",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "deep red": "진한 붉은색",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "very deep red (blood-red)": "아주 진한 붉은색(핏빛)",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "pink-violet": "분홍빛 보라색",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "violet": "보라색",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "blue-violet": "푸른빛 보라색",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Add Fe³⁺: iron(III) nitrate solution, 0.100 mol dm⁻³": "Fe³⁺ 넣기: 질산 철(III) 용액, 0.100 mol dm⁻³",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Add SCN⁻: potassium thiocyanate solution, 0.0100 mol dm⁻³": "SCN⁻ 넣기: 싸이오사이안산 칼륨 용액, 0.0100 mol dm⁻³",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Add Ag⁺: silver nitrate solution, 0.00500 mol dm⁻³": "Ag⁺ 넣기: 질산 은 용액, 0.00500 mol dm⁻³",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Add OH⁻: sodium hydroxide solution, 1.00 mol dm⁻³": "OH⁻ 넣기: 수산화 나트륨 용액, 1.00 mol dm⁻³",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Add distilled water (dilute the mixture)": "증류수 넣기(혼합물 묽히기)",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Warm the tube in a water bath at 50 °C": "시험관을 50 °C 수조에서 데우기",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Warm the tube in a water bath at 75 °C": "시험관을 75 °C 수조에서 데우기",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Cool the tube in an ice–water bath at 5 °C": "시험관을 5 °C 얼음물 수조에서 식히기",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Return the tube to room temperature (25 °C)": "시험관을 실온(25 °C)으로 되돌리기",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Add Cl⁻: concentrated hydrochloric acid, 12 mol dm⁻³": "Cl⁻ 넣기: 진한 염산, 12 mol dm⁻³",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Add Ag⁺: silver nitrate solution, 2.0 mol dm⁻³": "Ag⁺ 넣기: 질산 은 용액, 2.0 mol dm⁻³",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Warm the tube in a water bath at 80 °C": "시험관을 80 °C 수조에서 데우기",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Cool the tube in an ice–water bath at 0 °C": "시험관을 0 °C 얼음물 수조에서 식히기",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Equilibrium system": "평형계",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Iron(III) and thiocyanate (red complex)": "철(III)과 싸이오사이안산 이온(붉은 착이온)",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Cobalt(II) and chloride (pink and blue complexes)": "코발트(II)와 염화 이온(분홍색과 파란색 착이온)",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Disturbance": "교란",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Amount of reagent or water": "시약 또는 물의 양",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "small (0.5 cm³; water 2 cm³)": "적음(0.5 cm³, 물은 2 cm³)",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "medium (1.0 cm³; water 4 cm³)": "보통(1.0 cm³, 물은 4 cm³)",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "large (2.0 cm³; water 8 cm³)": "많음(2.0 cm³, 물은 8 cm³)",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Your prediction (optional)": "내 예상(선택)",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "no prediction": "예상 안 함",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "shifts to the right": "오른쪽으로 이동",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "shifts to the left": "왼쪽으로 이동",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "no shift": "이동 없음",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Apply the change": "변화 주기",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "New tube": "새 시험관",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Colour before": "변화 전 색깔",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Colour at new equilibrium": "새 평형의 색깔",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Position of equilibrium": "평형 위치",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "K": "K",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Your prediction": "내 예상",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Three test tubes drawn side by side: the mixture before the change, just after the change, and at the new equilibrium. The colour of each solution is also given in words below the tubes.": "시험관 세 개를 나란히 그린 그림이에요: 변화 전의 혼합물, 변화 직후, 새 평형. 각 용액의 색깔은 시험관 아래에 글로도 쓰여 있어요.",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Choose a disturbance, say what you expect to happen, then press “Apply the change”. The first tube shows the mixture you start with.": "교란을 고르고, 어떻게 될지 예상한 뒤 “변화 주기”를 누르세요. 첫 번째 시험관은 처음 혼합물을 보여 줘요.",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "{K} at {T} °C (model value)": "{T} °C에서 {K}(모형 값)",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "much paler than before": "이전보다 훨씬 옅음",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "paler than before": "이전보다 옅음",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "about the same as before": "이전과 거의 같음",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "deeper than before": "이전보다 진함",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "much deeper than before": "이전보다 훨씬 진함",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "{w} ({r})": "{w} ({r})",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "shifts to the right: more {p}": "오른쪽으로 이동: {p} 증가",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "shifts to the left: less {p}": "왼쪽으로 이동: {p} 감소",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "K unchanged: {K} (model value)": "K 변화 없음: {K}(모형 값)",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "K changed from {a} to {b} (model values)": "K가 {a}에서 {b}로 변함(모형 값)",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "none made": "변화 없음",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "correct": "맞아요",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "not correct: the shift is {d}": "틀렸어요: 실제 이동 방향은 {d}으로예요",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "none": "없음",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "to the right": "오른쪽",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "to the left": "왼쪽",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Q just after the change = {Q}. K = {K}. Q {c} K, so the net reaction goes {d} until Q = K.": "변화 직후의 Q = {Q}. K = {K}. Q {c} K이므로 알짜 반응은 Q = K가 될 때까지 {d}으로 진행해요.",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "very large (almost no free reactant left)": "매우 큼(남은 자유 반응물이 거의 없음)",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "in the forward direction": "정반응 방향",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "in the reverse direction": "역반응 방향",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "neither way": "어느 쪽도 아님",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "The value of K does not change.": "K의 값은 변하지 않아요.",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "K changes because the temperature changed.": "온도가 변했으므로 K가 변해요.",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "More Fe³⁺ is added. The system opposes this by using up some of it, so the position shifts to the right and more [Fe(SCN)]²⁺ forms.": "Fe³⁺를 더했어요. 계는 이 변화를 거스르려고 일부를 써서 없애므로, 평형 위치가 오른쪽으로 이동해 [Fe(SCN)]²⁺가 더 많이 생겨요.",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "More SCN⁻ is added. The system uses up some of it, so the position shifts to the right and more [Fe(SCN)]²⁺ forms.": "SCN⁻를 더했어요. 계가 일부를 써서 없애므로, 평형 위치가 오른쪽으로 이동해 [Fe(SCN)]²⁺가 더 많이 생겨요.",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Ag⁺ reacts with SCN⁻ to form a white precipitate of silver thiocyanate, AgSCN. This removes SCN⁻, so the system replaces some of it: the position shifts to the left, some [Fe(SCN)]²⁺ dissociates and the red colour fades.": "Ag⁺가 SCN⁻와 반응해 싸이오사이안산 은 AgSCN의 흰색 앙금을 만들어요. 이 때문에 SCN⁻가 제거되고, 계는 그중 일부를 다시 채우려고 해요. 평형 위치가 왼쪽으로 이동하고, [Fe(SCN)]²⁺가 일부 해리되어 붉은색이 옅어져요.",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "OH⁻ reacts with Fe³⁺ to form a brown precipitate of iron(III) hydroxide, Fe(OH)₃. This removes Fe³⁺, so the position shifts to the left, some [Fe(SCN)]²⁺ dissociates and the red colour fades.": "OH⁻가 Fe³⁺와 반응해 수산화 철(III) Fe(OH)₃의 갈색 앙금을 만들어요. 이 때문에 Fe³⁺가 제거되므로 평형 위치가 왼쪽으로 이동하고, [Fe(SCN)]²⁺가 일부 해리되어 붉은색이 옅어져요.",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Water lowers every concentration. The side with more dissolved particles is favoured (two particles on the left, one on the right), so the position shifts to the left. The paler colour is partly simple dilution and partly this shift.": "물은 모든 농도를 낮춰요. 용해된 입자 수가 더 많은 쪽(왼쪽 두 입자, 오른쪽 한 입자)이 유리해지므로 평형 위치가 왼쪽으로 이동해요. 색이 옅어지는 것은 일부는 단순한 묽힘 때문이고, 일부는 이 이동 때문이에요.",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "The forward reaction is exothermic. Raising the temperature favours the endothermic direction, the reverse reaction, so the position shifts to the left and K decreases. The red colour fades.": "정반응은 발열이에요. 온도를 높이면 흡열 방향인 역반응이 유리해지므로, 평형 위치가 왼쪽으로 이동하고 K가 감소해요. 붉은색이 옅어져요.",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "The forward reaction is exothermic. Lowering the temperature favours the exothermic direction, the forward reaction, so the position shifts to the right and K increases. The red colour deepens.": "정반응은 발열이에요. 온도를 낮추면 발열 방향인 정반응이 유리해지므로, 평형 위치가 오른쪽으로 이동하고 K가 증가해요. 붉은색이 진해져요.",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "The tube is already at 25 °C, so nothing changes.": "시험관은 이미 25 °C이므로 아무 변화도 없어요.",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "More Cl⁻ is added. The system uses up some of it, so the position shifts to the right and more of the blue [CoCl₄]²⁻ forms.": "Cl⁻를 더했어요. 계가 일부를 써서 없애므로 평형 위치가 오른쪽으로 이동해, 파란색 [CoCl₄]²⁻가 더 많이 생겨요.",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Ag⁺ reacts with Cl⁻ to form a white precipitate of silver chloride, AgCl. This removes Cl⁻, so the position shifts to the left and the solution becomes pinker.": "Ag⁺가 Cl⁻와 반응해 염화 은 AgCl의 흰색 앙금을 만들어요. 이 때문에 Cl⁻가 제거되므로 평형 위치가 왼쪽으로 이동하고, 용액이 더 분홍색이 돼요.",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Water lowers every concentration. The left side has five dissolved particles (one Co²⁺ complex and four Cl⁻), the right side only one, so dilution favours the left: the position shifts to the left and the solution becomes pinker.": "물은 모든 농도를 낮춰요. 왼쪽에는 용해된 입자가 다섯 개(Co²⁺ 착이온 하나와 Cl⁻ 네 개), 오른쪽에는 한 개뿐이므로 묽히면 왼쪽이 유리해져요. 평형 위치가 왼쪽으로 이동하고 용액이 더 분홍색이 돼요.",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "The forward reaction is endothermic (Δ𝐻 > 0). Raising the temperature favours the endothermic direction, so the position shifts to the right and K increases. The solution turns bluer.": "정반응은 흡열이에요(Δ𝐻 > 0). 온도를 높이면 흡열 방향이 유리해지므로 평형 위치가 오른쪽으로 이동하고 K가 증가해요. 용액이 더 파래져요.",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "The forward reaction is endothermic (Δ𝐻 > 0). Lowering the temperature favours the exothermic direction, the reverse reaction, so the position shifts to the left and K decreases. The solution turns pinker.": "정반응은 흡열이에요(Δ𝐻 > 0). 온도를 낮추면 발열 방향인 역반응이 유리해지므로 평형 위치가 왼쪽으로 이동하고 K가 감소해요. 용액이 더 분홍색이 돼요.",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Log of the changes": "변화 기록",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "No.": "번호",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Change made": "가한 변화",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Colour before → after": "색깔 변화(전 → 후)",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Shift": "이동",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "No changes yet.": "아직 변화가 없어요.",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "right": "오른쪽",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "left": "왼쪽",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "not correct": "틀림",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "{l} ({v} cm³)": "{l} ({v} cm³)",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Graph of the concentrations of the coloured complex and of one reactant against time, with a jump at each change and a gradual shift to the new equilibrium": "시간에 따른 착이온과 반응물 하나의 농도 그래프. 변화를 줄 때마다 값이 갑자기 바뀌고, 이어서 새 평형으로 서서히 이동해요",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Time / s": "시간 / s",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Concentration / {u}": "농도 / {u}",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "before": "변화 전",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "just after the change": "변화 직후",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "new equilibrium": "새 평형",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "{T} °C": "{T} °C",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "(no change made yet)": "(아직 변화를 주지 않았어요)",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Colorimeter filter": "비색계 필터",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Blue (447 nm)": "파란색(447 nm)",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Green (530 nm)": "초록색(530 nm)",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Red (630 nm)": "빨간색(630 nm)",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Zero the colorimeter with": "비색계의 영점을 맞출 용액",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "a blank with the same Fe³⁺ and acid, but no SCN⁻": "Fe³⁺와 산은 같지만 SCN⁻는 없는 블랭크",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "distilled water": "증류수",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Measure the calibration standards": "검량용 표준 용액 측정하기",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Measure the five mixtures": "혼합물 다섯 개 측정하기",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Draw the best-fit line": "가장 잘 맞는 직선 그리기",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Show the K working (ICE)": "K 풀이 보기(ICE)",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "ICE table for tube": "시험관의 ICE 표",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "New run": "새로 실행",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Best-fit line": "가장 잘 맞는 직선",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Mean K": "K 평균",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Percentage error": "백분율 오차",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Measure the calibration standards first. The nominal volumes are in the tables; every pipette and burette delivers a slightly different volume each time.": "먼저 검량용 표준 용액을 측정하세요. 표의 부피는 이론적인 값이고, 피펫과 뷰렛은 쓸 때마다 조금씩 다른 부피를 내보내요.",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Calibration standards measured. Each has 5.00 cm³ of 0.400 mol dm⁻³ Fe³⁺, so Fe³⁺ is in huge excess. Plot absorbance against the starting [SCN⁻] and draw the best-fit line.": "검량용 표준 용액을 측정했어요. 각각 0.400 mol dm⁻³ Fe³⁺ 5.00 cm³가 들어 있으므로 Fe³⁺가 크게 과량이에요. 흡광도를 처음 [SCN⁻]에 대해 그래프로 그리고 가장 잘 맞는 직선을 그리세요.",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Mixtures measured. Each has 1.00 cm³ of 2.00 × 10⁻³ mol dm⁻³ SCN⁻ made up to 10.00 cm³, with the volume of 0.0200 mol dm⁻³ Fe³⁺ shown.": "혼합물을 측정했어요. 각각 2.00 × 10⁻³ mol dm⁻³ SCN⁻ 1.00 cm³를 10.00 cm³가 되게 맞춘 것이고, 넣은 0.0200 mol dm⁻³ Fe³⁺의 부피가 표시되어 있어요.",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Calibration standards (colorimeter {nm} nm, absorbance ±0.005)": "검량용 표준 용액(비색계 {nm} nm, 흡광도 ±0.005)",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Tube": "시험관",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "V(KSCN) / cm³": "V(KSCN) / cm³",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "±0.01 cm³": "±0.01 cm³",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "[SCN⁻] / 10⁻⁵ mol dm⁻³": "[SCN⁻] / 10⁻⁵ mol dm⁻³",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "No readings yet.": "아직 측정값이 없어요.",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "* A reading above 1.0 is outside the range where a colorimeter is reliable.": "* 1.0이 넘는 값은 비색계를 믿을 수 있는 범위 밖이에요.",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Equilibrium mixtures (same filter, absorbance ±0.005)": "평형 혼합물(같은 필터, 흡광도 ±0.005)",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "V(Fe³⁺) / cm³": "V(Fe³⁺) / cm³",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "±0.05 cm³": "±0.05 cm³",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "[Fe³⁺]₀ / 10⁻³ mol dm⁻³": "[Fe³⁺]₀ / 10⁻³ mol dm⁻³",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "[SCN⁻]₀ / 10⁻⁴ mol dm⁻³": "[SCN⁻]₀ / 10⁻⁴ mol dm⁻³",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "A = {m} × [Fe(SCN)²⁺] + ({b}); slope {m} dm³ mol⁻¹, R² = {r}": "A = {m} × [Fe(SCN)²⁺] + ({b}); slope {m} dm³ mol⁻¹, R² = {r}",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "not drawn yet": "아직 그리지 않았어요",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Measure both the calibration standards and the five mixtures first.": "먼저 검량용 표준 용액과 혼합물 다섯 개를 모두 측정하세요.",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "{k} (mean of five; individual values {lo} to {hi})": "{k}(다섯 개의 평균, 각각의 값은 {lo}에서 {hi})",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "{e} % compared with the textbook value of {k}": "교과서 값 {k}와 비교해 {e} %",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "ICE table for tube {n} (concentrations in mol dm⁻³)": "시험관 {n}의 ICE 표(농도 단위는 mol dm⁻³)",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Initial": "처음",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Change": "변화",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Equilibrium": "평형",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "<i>x</i> = ({A} − ({b})) ÷ {m} = {x} mol dm⁻³, which is not a sensible concentration. Check the blank used to zero the colorimeter.": "<i>x</i> = ({A} − ({b})) ÷ {m} = {x} mol dm⁻³로, 알맞은 농도가 아니에요. 비색계의 영점을 맞추는 데 쓴 블랭크를 확인하세요.",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "<i>x</i> = [Fe(SCN)²⁺] = (A − intercept) ÷ slope = ({A} − ({b})) ÷ {m} = {x} mol dm⁻³": "<i>x</i> = [Fe(SCN)²⁺] = (A − 절편) ÷ 기울기 = ({A} − ({b})) ÷ {m} = {x} mol dm⁻³",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "<i>K</i><sub>c</sub> = [Fe(SCN)²⁺] ÷ ([Fe³⁺][SCN⁻]) = {x} ÷ ({a} × {b}) = {K}": "<i>K</i><sub>c</sub> = [Fe(SCN)²⁺] ÷ ([Fe³⁺][SCN⁻]) = {x} ÷ ({a} × {b}) = {K}",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "K for each tube": "시험관별 K",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "[Fe(SCN)²⁺] / 10⁻⁵": "[Fe(SCN)²⁺] / 10⁻⁵",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "[Fe³⁺]eq / 10⁻³": "[Fe³⁺]eq / 10⁻³",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "[SCN⁻]eq / 10⁻⁵": "[SCN⁻]eq / 10⁻⁵",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "standards": "표준 용액",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "best fit": "가장 잘 맞는 직선",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Calibration graph: absorbance of the standards against the starting concentration of thiocyanate, with the line of best fit once it has been drawn": "검량선 그래프: 표준 용액의 흡광도를 싸이오사이안산 이온의 처음 농도에 대해 나타낸 그래프로, 그린 뒤에는 가장 잘 맞는 직선이 함께 표시돼요",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "[SCN⁻] in the standard / 10⁻⁵ mol dm⁻³": "표준 용액의 [SCN⁻] / 10⁻⁵ mol dm⁻³",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Q": "Q",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Net reaction": "알짜 반응",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "[Fe³⁺] / 10⁻³ mol dm⁻³": "[Fe³⁺] / 10⁻³ mol dm⁻³",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "[SCN⁻] / 10⁻⁴ mol dm⁻³": "[SCN⁻] / 10⁻⁴ mol dm⁻³",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "[Fe(SCN)²⁺] / 10⁻⁴ mol dm⁻³": "[Fe(SCN)²⁺] / 10⁻⁴ mol dm⁻³",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Temperature / °C": "온도 / °C",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "A logarithmic scale of Q and K. The marker for Q is to the left of the marker for K when the forward reaction is favoured, and to the right when the reverse reaction is favoured.": "Q와 K의 로그 눈금이에요. 정반응이 유리하면 Q의 표시가 K의 표시보다 왼쪽에 있고, 역반응이 유리하면 오른쪽에 있어요.",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Q ≈ K: at equilibrium, no net change": "Q ≈ K: 평형, 알짜 변화 없음",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Q < K: net reaction to the right (forward) until Q = K": "Q < K: Q = K가 될 때까지 알짜 반응이 오른쪽(정반응)으로 진행",

    // widget string (assets/js/widgets-lab-equilibrium.js)
    "Q > K: net reaction to the left (reverse) until Q = K": "Q > K: Q = K가 될 때까지 알짜 반응이 왼쪽(역반응)으로 진행",

  }
});
