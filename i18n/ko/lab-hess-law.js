/* lab-hess-law — ko translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ko', 'lab-hess-law', {
  strings: {

    // page title (browser tab)
    "Lab 12 Verifying Hess’s law by experiment | IB Chem Lab": "실험 12 실험으로 헤스 법칙 확인하기 | IB Chem Lab",

    // Verifying Hess’s law by experiment > page header > p
    "Lab 12 · Reactivity 1.2": "실험 12 · Reactivity 1.2",

    // Verifying Hess’s law by experiment > page header > h1
    "Verifying Hess’s law by experiment": "실험으로 헤스 법칙 확인하기",

    // Verifying Hess’s law by experiment > page header > span
    "How can two reactions you can measure be combined to give the enthalpy change of a reaction you cannot?": "직접 측정할 수 있는 두 반응을 어떻게 조합하면, 측정할 수 없는 반응의 엔탈피 변화를 구할 수 있을까요?",

    // What you need to be able to do > h2
    "What you need to be able to do": "할 수 있어야 하는 것",

    // What you need to be able to do > p
    "This lab practises the skills behind Reactivity 1.2.2 (Hess’s law), using the calorimetry from Reactivity 1.1. All of it is SL and HL core, apart from the one block marked Additional HL. Tick each item when you can do it without help.": "이 실험에서는 Reactivity 1.1의 열량 측정을 이용해 Reactivity 1.2.2(헤스 법칙)의 기술을 연습해요. HL 추가(Additional HL)로 표시한 한 부분을 빼면 모두 SL과 HL 공통 내용이에요. 도움 없이 할 수 있으면 항목마다 체크하세요.",

    // What you need to be able to do > checklist > span
    "Plan a calorimetry experiment: name the independent, dependent and controlled variables, and give real safety precautions.": "열량 측정 실험을 계획하기: 독립 변인, 종속 변인, 통제 변인을 쓰고, 실제로 필요한 안전 수칙을 제시하기.",

    // What you need to be able to do > checklist > span
    "Show by calculation which reactant is limiting, and use the amount of that reactant to find ΔH per mole.": "어느 반응물이 한계 반응물인지 계산으로 보이고, 그 반응물의 양으로 1 mol당 ΔH 구하기.",

    // What you need to be able to do > checklist > span
    "Plot temperature against time, and extrapolate the cooling line back to the time of mixing to find the temperature change.": "온도를 시간에 대해 그래프로 그리고, 냉각 직선을 섞은 시각까지 외삽해 온도 변화 구하기.",

    // What you need to be able to do > checklist > span
    "Calculate q = mcΔT and then ΔH = −q ÷ n, with the correct sign, units and significant figures.": "q = mcΔT를 계산한 뒤 ΔH = −q ÷ n을 올바른 부호, 단위, 유효 숫자로 계산하기.",

    // What you need to be able to do > checklist > span
    "Combine three equations in an energy cycle, reversing and adding the ΔH values, to find an enthalpy change that cannot be measured directly.": "에너지 순환에서 세 반응식을 조합하여, ΔH 값을 반대로 바꾸거나 더해 직접 측정할 수 없는 엔탈피 변화 구하기.",

    // What you need to be able to do > checklist > span
    "Propagate uncertainties: add percentage uncertainties for a quotient, add absolute uncertainties for a sum or difference.": "불확도 전파하기: 나눗셈(몫)에서는 백분율 불확도를 더하고, 덧셈·뺄셈에서는 절대 불확도를 더하기.",

    // What you need to be able to do > checklist > span
    "Calculate a percentage error against a literature value and compare it with the percentage uncertainty.": "문헌값에 대한 백분율 오차를 계산하고 백분율 불확도와 비교하기.",

    // What you need to be able to do > checklist > span
    "Identify random and systematic errors (heat loss, heat absorbed by the cup, impure solids) and say which way each moves the result.": "우연 오차와 계통 오차(열 손실, 컵이 흡수한 열, 순수하지 않은 고체)를 찾아내고, 각각이 결과를 어느 쪽으로 움직이는지 말하기.",

    // The chemistry behind it > data-toc attribute
    // The chemistry behind it > h2
    "The chemistry behind it": "바탕이 되는 화학",

    // The chemistry behind it > p
    "Burning magnesium in oxygen to make magnesium oxide releases a lot of energy, but you cannot measure it in a school calorimeter: the reaction is far too hot and fast, and some of the product is lost as smoke. <dfn data-def=\"The enthalpy change for a reaction is independent of the pathway between the initial and final states.\">Hess’s law</dfn> gets round this. Both magnesium and magnesium oxide react with hydrochloric acid, gently enough to measure the temperature rise. Each reaction ends in the same solution, magnesium chloride in water, so the two can be joined in a cycle.": "마그네슘을 산소에서 태워 산화 마그네슘을 만들면 에너지가 많이 나오지만, 학교 열량계로는 측정할 수 없어요. 반응이 너무 뜨겁고 빠르며, 생성물 일부가 연기로 사라지기 때문이에요. <dfn data-def=\"반응의 엔탈피 변화는 처음 상태와 나중 상태 사이의 경로와 관계없이 같다.\">헤스 법칙 <span class=\"en-term\">(Hess’s law)</span></dfn>이 이 문제를 풀어 줘요. 마그네슘과 산화 마그네슘은 둘 다 염산과 반응하는데, 온도 상승을 측정할 수 있을 만큼 천천히 일어나요. 두 반응은 모두 염화 마그네슘 수용액이라는 같은 용액에서 끝나므로, 순환으로 연결할 수 있어요.",

    // The chemistry behind it > data-def attribute
    "The enthalpy change for a reaction is independent of the pathway between the initial and final states.": "반응의 엔탈피 변화는 처음 상태와 나중 상태 사이의 경로와 관계없이 같다.",

    // The chemistry behind it > equation > dd
    "mass of the solution (volume × 1.00 g cm<sup>−3</sup>) <span class=\"unit\">g</span>": "용액의 질량(부피 × 1.00 g cm<sup>−3</sup>) <span class=\"unit\">g</span>",

    // The chemistry behind it > equation > dd
    "specific heat capacity of water, 4.18 <span class=\"unit\">J g<sup>−1</sup> K<sup>−1</sup></span>": "물의 비열, 4.18 <span class=\"unit\">J g<sup>−1</sup> K<sup>−1</sup></span>",

    // The chemistry behind it > equation > dd
    "temperature rise <span class=\"unit\">K</span> (the same number in °C)": "온도 상승 <span class=\"unit\">K</span> (°C로 나타낸 값과 같은 수)",

    // The chemistry behind it > equation > dd
    "amount of the limiting reactant <span class=\"unit\">mol</span>": "한계 반응물의 양 <span class=\"unit\">mol</span>",

    // The chemistry behind it > p
    "Divide <i>q</i> in joules by 1000 to get kilojoules. The temperature rises, so the reaction releases energy to the solution: it is exothermic, and Δ<i>H</i> is negative.": "줄(J) 단위의 <i>q</i>를 1000으로 나누면 킬로줄(kJ)이 돼요. 온도가 올랐으므로 반응이 용액으로 에너지를 내놓은 거예요. 발열 반응이고 Δ<i>H</i>는 음수예요.",

    // The chemistry behind it > h3
    "The three equations": "세 반응식",

    // The chemistry behind it > li
    "<span class=\"chem\">Mg(s) + 2HCl(aq) -&gt; MgCl2(aq) + H2(g)</span><br>Δ<i>H</i><sub>1</sub>, measured in Experiment 1": "<span class=\"chem\">Mg(s) + 2HCl(aq) -&gt; MgCl2(aq) + H2(g)</span><br>Δ<i>H</i><sub>1</sub>, 실험 1에서 측정",

    // The chemistry behind it > li
    "<span class=\"chem\">MgO(s) + 2HCl(aq) -&gt; MgCl2(aq) + H2O(l)</span><br>Δ<i>H</i><sub>2</sub>, measured in Experiment 2": "<span class=\"chem\">MgO(s) + 2HCl(aq) -&gt; MgCl2(aq) + H2O(l)</span><br>Δ<i>H</i><sub>2</sub>, 실험 2에서 측정",

    // The chemistry behind it > li
    "<span class=\"chem\">H2(g) + ½O2(g) -&gt; H2O(l)</span><br>Δ<i>H</i> = −286 kJ mol<sup>−1</sup>, a textbook value, not measured here": "<span class=\"chem\">H2(g) + ½O2(g) -&gt; H2O(l)</span><br>Δ<i>H</i> = −286 kJ mol<sup>−1</sup>, 교과서 값이며 여기서 측정하지 않아요",

    // The chemistry behind it > p
    "Target: <span class=\"chem\">Mg(s) + ½O2(g) -&gt; MgO(s)</span>, Δ<i>H</i> = ?, which is equation (1) − (2) + (3).": "목표: <span class=\"chem\">Mg(s) + ½O2(g) -&gt; MgO(s)</span>, Δ<i>H</i> = ?, 이것은 반응식 (1) − (2) + (3)이에요.",

    // The chemistry behind it > p
    "To build the target, keep (1) because Mg is a reactant. Reverse (2), because MgO is a product in the target but a reactant in (2), so its Δ<i>H</i> changes sign. Keep (3) to put ½O<sub>2</sub> on the left. Add them, and <span class=\"chem\">MgCl2(aq)</span>, <span class=\"chem\">H2(g)</span>, <span class=\"chem\">H2O(l)</span> and <span class=\"chem\">2HCl(aq)</span> all cancel:": "목표 반응식을 만들려면 Mg가 반응물이므로 (1)은 그대로 둬요. MgO는 목표에서는 생성물이지만 (2)에서는 반응물이므로 (2)는 반대로 뒤집고, 그래서 Δ<i>H</i>의 부호가 바뀌어요. ½O<sub>2</sub>를 왼쪽에 놓기 위해 (3)은 그대로 둬요. 이들을 더하면 <span class=\"chem\">MgCl2(aq)</span>, <span class=\"chem\">H2(g)</span>, <span class=\"chem\">H2O(l)</span>, <span class=\"chem\">2HCl(aq)</span>가 모두 소거돼요.",

    // The chemistry behind it > aria-label attribute
    "Energy cycle. Top left: magnesium, half an oxygen and hydrochloric acid. Top right: magnesium oxide and hydrochloric acid. The arrow along the top is the unknown enthalpy change of formation of magnesium oxide. Below left: magnesium chloride solution, hydrogen and half an oxygen, reached by delta H 1. Bottom: magnesium chloride solution and water, reached from the left box by minus 286 and from the top right box by delta H 2.": "에너지 순환. 왼쪽 위: 마그네슘, 산소 반 분자, 염산. 오른쪽 위: 산화 마그네슘과 염산. 위쪽 화살표는 알 수 없는 산화 마그네슘의 생성 엔탈피 변화. 왼쪽 아래: 염화 마그네슘 수용액, 수소, 산소 반 분자이며, 델타 H 1로 도달함. 아래쪽: 염화 마그네슘 수용액과 물이며, 왼쪽 상자에서는 −286으로, 오른쪽 위 상자에서는 델타 H 2로 도달함.",

    // The chemistry behind it > figcaption
    "The cycle. Route one, the direct route: Mg and O<sub>2</sub> make MgO (the unknown Δ<i>H</i>), then MgO reacts with acid (Δ<i>H</i><sub>2</sub>). Route two: Mg reacts with acid (Δ<i>H</i><sub>1</sub>), then the hydrogen burns to water (−286). Both routes start and end at the same place, so Δ<i>H</i> + Δ<i>H</i><sub>2</sub> = Δ<i>H</i><sub>1</sub> + (−286). The distances here are not to scale; the widget in the processing section draws them to scale.": "순환. 경로 1, 직접 경로: Mg와 O<sub>2</sub>가 MgO를 만들고(알 수 없는 Δ<i>H</i>), 이어서 MgO가 산과 반응해요(Δ<i>H</i><sub>2</sub>). 경로 2: Mg가 산과 반응하고(Δ<i>H</i><sub>1</sub>), 이어서 수소가 타서 물이 돼요(−286). 두 경로는 같은 곳에서 출발해 같은 곳에서 끝나므로 Δ<i>H</i> + Δ<i>H</i><sub>2</sub> = Δ<i>H</i><sub>1</sub> + (−286)이에요. 여기서 거리는 실제 비율이 아니에요. 자료 처리 부분의 위젯은 실제 비율대로 그려요.",

    // The chemistry behind it > p
    "For the full story see <a href=\"../topics/r1-2.html#hess\">Hess’s law</a> in Reactivity 1.2, and <a href=\"../topics/r1-1.html\">measuring energy changes</a> in Reactivity 1.1.": "자세한 내용은 Reactivity 1.2의 <a href=\"../topics/r1-2.html#hess\">헤스 법칙</a>과 Reactivity 1.1의 <a href=\"../topics/r1-1.html\">에너지 변화 측정</a>을 보세요.",

    // The chemistry behind it > key idea > Additional HL > p
    "The target equation, <span class=\"chem\">Mg(s) + ½O2(g) -&gt; MgO(s)</span>, makes one mole of the compound from its elements in their standard states. Its Δ<i>H</i> is therefore the standard enthalpy of formation of magnesium oxide, and equation (3) is the enthalpy of formation of liquid water. At HL you use data like these in Reactivity 1.2.3 and 1.2.4. In this lab the textbook values are about −602 kJ mol<sup>−1</sup> for MgO and −286 kJ mol<sup>−1</sup> for H<sub>2</sub>O(l). At SL you only need to treat (3) as a given equation.": "목표 반응식 <span class=\"chem\">Mg(s) + ½O2(g) -&gt; MgO(s)</span>은 화합물 1 mol을 표준 상태의 원소로부터 만들어요. 따라서 이 반응의 Δ<i>H</i>는 산화 마그네슘의 표준 생성 엔탈피이고, 반응식 (3)은 액체 물의 생성 엔탈피예요. HL에서는 Reactivity 1.2.3과 1.2.4에서 이런 자료를 이용해요. 이 실험에서 교과서 값은 MgO가 약 −602 kJ mol<sup>−1</sup>, H<sub>2</sub>O(l)가 약 −286 kJ mol<sup>−1</sup>이에요. SL에서는 (3)을 주어진 반응식으로만 다루면 돼요.",

    // Aim, variables and safety > data-toc attribute
    // Aim, variables and safety > h2
    "Aim, variables and safety": "목적, 변인, 안전",

    // Aim, variables and safety > p
    "<strong>Aim:</strong> to find the enthalpy change for <span class=\"chem\">Mg(s) + ½O2(g) -&gt; MgO(s)</span> by measuring the enthalpy changes of magnesium and of magnesium oxide with hydrochloric acid, and combining them with the textbook enthalpy of formation of water, and to compare it with the textbook value of about −602 kJ mol<sup>−1</sup>.": "<strong>목적:</strong> 마그네슘과 산화 마그네슘이 염산과 반응할 때의 엔탈피 변화를 측정하고, 이를 물의 생성 엔탈피 교과서 값과 조합하여 <span class=\"chem\">Mg(s) + ½O2(g) -&gt; MgO(s)</span>의 엔탈피 변화를 구하고, 교과서 값 약 −602 kJ mol<sup>−1</sup>과 비교하기.",

    // Aim, variables and safety > table > caption
    "Variables (for each of the two experiments)": "변인 (두 실험 각각에서)",

    // Aim, variables and safety > table > th
    "Type": "종류",

    // Aim, variables and safety > table > th
    "Variable": "변인",

    // Aim, variables and safety > table > th
    "How it is measured or kept the same": "측정하거나 같게 유지하는 방법",

    // Aim, variables and safety > table > th
    "Independent": "독립 변인",

    // Aim, variables and safety > table > td
    "time (and which solid is added)": "시간 (그리고 넣는 고체)",

    // Aim, variables and safety > table > td
    "stopwatch, reading every 30 s; Experiment 1 uses Mg, Experiment 2 uses MgO": "초시계, 30 s마다 눈금 읽기. 실험 1은 Mg, 실험 2는 MgO 사용",

    // Aim, variables and safety > table > th
    "Dependent": "종속 변인",

    // Aim, variables and safety > table > td
    "temperature of the solution": "용액의 온도",

    // Aim, variables and safety > table > td
    "digital probe or thermometer with the bulb in the solution, not touching the cup": "디지털 탐침이나 온도계의 구부를 용액 속에 두되 컵에 닿지 않게 함",

    // Aim, variables and safety > table > th
    "Controlled": "통제 변인",

    // Aim, variables and safety > table > td
    "volume and concentration of acid": "산의 부피와 농도",

    // Aim, variables and safety > table > td
    "the same measuring cylinder; acid from the same stock bottle": "같은 눈금 실린더 사용, 같은 시약병의 산 사용",

    // Aim, variables and safety > table > td
    "starting temperature": "처음 온도",

    // Aim, variables and safety > table > td
    "acid at room temperature; the same time (150 s) before adding the solid": "산은 실온으로 하고, 고체를 넣기 전에 같은 시간(150 s) 동안 둠",

    // Aim, variables and safety > table > td
    "the vessel": "반응 용기",

    // Aim, variables and safety > table > td
    "the same polystyrene cup and lid, stirring in the same way": "같은 폴리스타이렌 컵과 뚜껑, 같은 방식으로 젓기",

    // Aim, variables and safety > table > td
    "form of the solid": "고체의 형태",

    // Aim, variables and safety > table > td
    "Mg ribbon cleaned and cut in short pieces; MgO as a fresh fine powder": "Mg 리본은 닦아서 짧게 자르고, MgO는 새 고운 가루 사용",

    // Aim, variables and safety > p
    "The mass of solid is not a variable to keep fixed between the two experiments, because the two solids have different molar masses. What matters is that each is <em>weighed</em> accurately and that the acid is in excess.": "두 고체의 몰 질량이 다르므로, 고체의 질량은 두 실험에서 같게 유지할 변인이 아니에요. 중요한 것은 각 고체를 정확히 <em>달아</em> 쓰는 것과 산이 과량인 것이에요.",

    // Aim, variables and safety > h3
    "Equipment": "기구",

    // Aim, variables and safety > li
    "Polystyrene cup in a 250 cm<sup>3</sup> beaker (for support), with a lid with a hole for the thermometer": "250 cm<sup>3</sup> 비커에 받친 폴리스타이렌 컵, 온도계를 꽂을 구멍이 있는 뚜껑",

    // Aim, variables and safety > li
    "Digital temperature probe (±0.1 °C) or a thermometer with 1 °C divisions (±0.5 °C), stopwatch": "디지털 온도 탐침(±0.1 °C) 또는 1 °C 눈금의 온도계(±0.5 °C), 초시계",

    // Aim, variables and safety > li
    "50 cm<sup>3</sup> measuring cylinder, balance (±0.01 g), weighing boat": "50 cm<sup>3</sup> 눈금 실린더, 저울(±0.01 g), 약포지 또는 시약 접시",

    // Aim, variables and safety > li
    "1.00 mol dm<sup>−3</sup> hydrochloric acid, magnesium ribbon (and fine sandpaper), magnesium oxide powder": "1.00 mol dm<sup>−3</sup> 염산, 마그네슘 리본(과 고운 사포), 산화 마그네슘 가루",

    // Aim, variables and safety > p
    "Wear eye protection throughout. Dilute hydrochloric acid at these concentrations is a low hazard but can irritate the eyes and skin: rinse any splash with plenty of water. The reaction of magnesium with the acid makes hydrogen, which is flammable, so keep naked flames away and work in a ventilated room. Magnesium ribbon is a flammable solid: do not hold it near a flame. Magnesium oxide powder is an irritant if the dust gets in the eyes or is breathed in, so pour it gently and do not blow it. The solution warms by up to about 30 °C with the amounts in the method (more with larger masses or stronger acid) and can splash while it fizzes, so keep the lid on and do not lean over the cup.": "실험하는 내내 보안경을 쓰세요. 이 농도의 묽은 염산은 위험이 낮지만 눈과 피부를 자극할 수 있어요. 튀면 물로 충분히 씻어 내세요. 마그네슘과 산의 반응은 가연성인 수소를 만들므로 불꽃을 멀리하고 환기가 되는 곳에서 실험하세요. 마그네슘 리본은 가연성 고체이므로 불꽃 가까이에 들지 마세요. 산화 마그네슘 가루는 먼지가 눈에 들어가거나 들이마시면 자극적이므로 조심스럽게 붓고 불지 마세요. 방법에 나온 양에서는 용액이 최대 약 30 °C까지 따뜻해지고(질량이 더 크거나 산이 더 진하면 더 높아져요), 거품이 일 때 튈 수 있으므로 뚜껑을 덮고 컵 위로 몸을 숙이지 마세요.",

    // Method > data-toc attribute
    // Method > h2
    "Method": "방법",

    // Method > h3
    "For each experiment (do Experiment 1 and Experiment 2 the same way)": "각 실험마다 (실험 1과 실험 2를 똑같이 해요)",

    // Method > li
    "Measure 50.0 cm<sup>3</sup> of 1.00 mol dm<sup>−3</sup> hydrochloric acid in the measuring cylinder and pour it into the polystyrene cup, standing in a beaker. <em>Why:</em> polystyrene is a good insulator and the beaker stops the cup tipping over.": "눈금 실린더로 1.00 mol dm<sup>−3</sup> 염산 50.0 cm<sup>3</sup>를 재어, 비커에 받쳐 둔 폴리스타이렌 컵에 부어요. <em>이유:</em> 폴리스타이렌은 단열이 잘 되고, 비커는 컵이 넘어지지 않게 해 줘요.",

    // Method > li
    "Weigh the solid in a boat: about 0.20 g of cleaned magnesium ribbon (cut in short pieces) or about 0.60 g of magnesium oxide powder. Record the mass to ±0.01 g. <em>Why:</em> these amounts give a temperature rise of about 10–20 °C, so the uncertainty of the thermometer is small compared with it. The acid must be in excess (check this by calculation).": "약포지에 고체를 달아요. 닦은 마그네슘 리본(짧게 자른 것) 약 0.20 g 또는 산화 마그네슘 가루 약 0.60 g을 써요. 질량은 ±0.01 g까지 기록해요. <em>이유:</em> 이 양이면 온도가 약 10–20 °C 오르므로, 온도계의 불확도가 온도 상승에 비해 작아져요. 산은 과량이어야 해요(계산으로 확인하세요).",

    // Method > li
    "Put on the lid, place the thermometer in the acid and stir gently. Record the temperature every 30 s for 2 minutes (0, 30, 60, 90, 120 s). <em>Why:</em> this gives the starting temperature, and shows whether it is steady.": "뚜껑을 덮고 온도계를 산에 넣은 뒤 가볍게 저어요. 2분 동안 30 s마다 온도를 기록해요(0, 30, 60, 90, 120 s). <em>이유:</em> 처음 온도를 알 수 있고, 온도가 안정적인지 확인할 수 있어요.",

    // Method > li
    "At 150 s, tip the solid into the cup, replace the lid at once and stir gently. Do not record a reading at 150 s. <em>Why:</em> the temperature is changing too fast to read, and you will find the temperature change from the graph instead.": "150 s에 고체를 컵에 쏟고 바로 뚜껑을 덮은 뒤 가볍게 저어요. 150 s에는 눈금을 기록하지 마세요. <em>이유:</em> 온도가 너무 빠르게 변해 읽을 수 없고, 온도 변화는 대신 그래프에서 구하기 때문이에요.",

    // Method > li
    "Keep stirring and record the temperature every 30 s until 600 s. Note what you see: bubbles, any solid left at the end. <em>Why:</em> leftover solid shows which reactant ran out.": "계속 저으면서 600 s까지 30 s마다 온도를 기록해요. 보이는 것을 적어 두세요. 거품, 끝에 남은 고체 등이에요. <em>이유:</em> 고체가 남으면 어느 반응물이 먼저 다 쓰였는지 알 수 있어요.",

    // Method > li
    "Plot temperature (y-axis) against time (x-axis). Draw a straight line of best fit through the cooling readings after the peak and extend it back to 150 s. The difference between that temperature and the starting temperature is ΔT. <em>Why:</em> the solution was losing heat to the room while it warmed up, and the extended line estimates the temperature it would have reached if the reaction had been instant and there had been no heat loss.": "온도(y축)를 시간(x축)에 대해 그래프로 그려요. 최고점 뒤의 냉각 구간 눈금을 지나는 가장 잘 맞는 직선을 긋고 150 s까지 연장해요. 그 시각의 온도와 처음 온도의 차이가 ΔT예요. <em>이유:</em> 용액은 따뜻해지는 동안에도 실내로 열을 잃고 있었어요. 연장한 직선은 반응이 순간적으로 일어나고 열 손실이 없었다면 도달했을 온도를 추정해 줘요.",

    // Method > li
    "Calculate <i>q</i> = <i>mc</i>Δ<i>T</i>, the amount of the limiting reactant, and Δ<i>H</i> = −<i>q</i> ÷ <i>n</i>.": "<i>q</i> = <i>mc</i>Δ<i>T</i>, 한계 반응물의 양, Δ<i>H</i> = −<i>q</i> ÷ <i>n</i>을 계산해요.",

    // Run the experiment > data-toc attribute
    // Run the experiment > h2
    "Run the experiment": "실험 실행",

    // Run the experiment > p
    "Choose the reaction, the amount of acid, the mass of solid, the vessel and the thermometer, then press Start. The stopwatch runs faster than real time. The solid is added at 150 s. Readings go into the table and the graph. Every new run gives slightly different results, just as in a real lab: the starting temperature, the heat loss, the purity of the solid and the thermometer readings all change.": "반응, 산의 양, 고체의 질량, 반응 용기, 온도계를 고르고 시작(Start)을 누르세요. 초시계는 실제 시간보다 빠르게 가요. 고체는 150 s에 들어가요. 눈금은 표와 그래프에 기록돼요. 실제 실험실처럼 실행할 때마다 결과가 조금씩 달라요. 처음 온도, 열 손실, 고체의 순도, 온도계 눈금이 모두 바뀌기 때문이에요.",

    // Run the experiment > widget > data-title attribute
    "Calorimetry rig": "열량 측정 장치",

    // Run the experiment > widget > figcaption
    "The drawing shows the cup, the thermometer, the bubbles of hydrogen (for Mg) and any solid that is left. After the run, “Process the data” fits a straight line through the cooling readings from the time you choose, extends it back to 150 s and works through the calculation, including the limiting reagent. Try your own calculation first, and then check it. “Keep this result” stores the answer for the energy cycle further down the page. The model is simplified: heat loss, heat taken up by the vessel, the real heat capacity of the solution and the purity of the solid are all built in, but you are not told their values.": "그림에는 컵, 온도계, 수소 거품(Mg일 때), 남은 고체가 나타나요. 실험이 끝나면 “자료 처리(Process the data)”가 선택한 시각부터의 냉각 눈금에 직선을 맞추고, 그 직선을 150 s까지 연장해 한계 반응물을 포함한 계산 과정을 보여 줘요. 먼저 직접 계산해 본 다음 확인해 보세요. “이 결과 저장(Keep this result)”은 아래 에너지 순환에 쓸 답을 저장해요. 이 모형은 단순화한 것이에요. 열 손실, 용기가 흡수하는 열, 용액의 실제 열용량, 고체의 순도가 모두 들어 있지만, 그 값은 알려 주지 않아요.",

    // Run the experiment > h3
    "Runs to try": "해 볼 실험",

    // Run the experiment > li
    "Experiment 1, defaults (0.20 g Mg, 50.0 cm<sup>3</sup> of 1.00 mol dm<sup>−3</sup> acid, cup with lid). Process the data and note the temperature change and Δ<i>H</i><sub>1</sub>.": "실험 1, 기본값(Mg 0.20 g, 1.00 mol dm<sup>−3</sup> 산 50.0 cm<sup>3</sup>, 뚜껑 있는 컵). 자료를 처리하고 온도 변화와 Δ<i>H</i><sub>1</sub>을 적어 두세요.",

    // Run the experiment > li
    "Repeat with 25.0 cm<sup>3</sup> of 0.50 mol dm<sup>−3</sup> acid and 0.20 g of Mg. Which reactant is limiting now? What do you see at the end of the run, and which amount must you use for <i>n</i>?": "0.50 mol dm<sup>−3</sup> 산 25.0 cm<sup>3</sup>와 Mg 0.20 g으로 반복해 보세요. 이번에는 어느 반응물이 한계 반응물일까요? 실험이 끝날 때 무엇이 보이고, <i>n</i>에는 어느 양을 써야 할까요?",

    // Run the experiment > li
    "Change the vessel to a glass beaker. Compare the simple ΔT (highest reading minus start) with the extrapolated ΔT, and the Δ<i>H</i> you get.": "용기를 유리 비커로 바꿔 보세요. 단순한 ΔT(가장 높은 눈금에서 처음 온도를 뺀 값)와 외삽한 ΔT를 비교하고, 구한 Δ<i>H</i>도 비교하세요.",

    // Run the experiment > li
    "Experiment 2 with the defaults (0.60 g MgO). Process the data and keep both results.": "실험 2를 기본값(MgO 0.60 g)으로 해 보세요. 자료를 처리하고 두 결과를 모두 저장하세요.",

    // Run the experiment > li
    "Switch to old MgO powder, or uncleaned Mg ribbon. Which way does each move your Δ<i>H</i>, and why?": "오래된 MgO 가루나 닦지 않은 Mg 리본으로 바꿔 보세요. 각각 Δ<i>H</i>를 어느 쪽으로 움직이고, 그 이유는 무엇일까요?",

    // Run the experiment > li
    "Use the glass thermometer and compare the total percentage uncertainty with the digital probe.": "유리 온도계를 쓰고, 전체 백분율 불확도를 디지털 탐침일 때와 비교해 보세요.",

    // Run the experiment > key idea > p
    "Put the acid in excess. If the acid runs out, solid is left over at the end and only part of it has reacted. The enthalpy change is per mole of the reactant that is used up, so you must work from the amount of the limiting reactant, not from the mass you weighed.": "산을 과량으로 넣으세요. 산이 먼저 떨어지면 끝에 고체가 남고 일부만 반응한 거예요. 엔탈피 변화는 다 쓰인 반응물 1 mol당 값이므로, 달아 놓은 질량이 아니라 한계 반응물의 양으로 계산해야 해요.",

    // Processing the data > data-toc attribute
    // Processing the data > h2
    "Processing the data": "자료 처리",

    // Processing the data > p
    "Here is a full set of data for Experiment 1. A student measured 50.0 cm<sup>3</sup> of 1.00 mol dm<sup>−3</sup> hydrochloric acid with a measuring cylinder (±0.5 cm<sup>3</sup>), and weighed 0.20 g of cleaned magnesium ribbon on a balance (±0.01 g). A digital probe (±0.1 °C) recorded the temperature. The magnesium was added at 150 s.": "다음은 실험 1의 전체 자료예요. 한 학생이 눈금 실린더(±0.5 cm<sup>3</sup>)로 1.00 mol dm<sup>−3</sup> 염산 50.0 cm<sup>3</sup>를 재고, 저울(±0.01 g)로 닦은 마그네슘 리본 0.20 g을 달았어요. 디지털 탐침(±0.1 °C)으로 온도를 기록했어요. 마그네슘은 150 s에 넣었어요.",

    // Processing the data > table > caption
    "Experiment 1: magnesium with hydrochloric acid (readings every 30 s, probe ±0.1 °C)": "실험 1: 마그네슘과 염산 (30 s마다 눈금 읽기, 탐침 ±0.1 °C)",

    // Processing the data > table > th
    // widget string (assets/js/widgets-lab-hess-law.js)
    "Time / s": "시간 / s",

    // Processing the data > table > th
    // widget string (assets/js/widgets-lab-hess-law.js)
    "Temperature / °C": "온도 / °C",

    // Processing the data > table > th
    // widget string (assets/js/widgets-lab-hess-law.js)
    "What you see": "보이는 것",

    // Processing the data > table > td
    // widget string (assets/js/widgets-lab-hess-law.js)
    "acid only": "산만 있음",

    // Processing the data > table > td
    "magnesium added; no reading": "마그네슘을 넣음, 눈금 읽지 않음",

    // Processing the data > table > td
    "vigorous bubbles": "거품이 세게 일어남",

    // Processing the data > table > td
    // widget string (assets/js/widgets-lab-hess-law.js)
    "bubbles slowing": "거품이 줄어듦",

    // Processing the data > table > td
    "no bubbles, no solid left": "거품 없음, 남은 고체 없음",

    // Processing the data > worked example > h3
    "Δ<i>H</i><sub>1</sub> for magnesium and hydrochloric acid": "마그네슘과 염산 반응의 Δ<i>H</i><sub>1</sub>",

    // Processing the data > worked example > p
    "Use the table above to find the enthalpy change, in kJ mol<sup>−1</sup>, for <span class=\"chem\">Mg(s) + 2HCl(aq) -&gt; MgCl2(aq) + H2(g)</span>. <i>A</i><sub>r</sub>(Mg) = 24.31. Take <i>c</i> = 4.18 J g<sup>−1</sup> K<sup>−1</sup> and a solution density of 1.00 g cm<sup>−3</sup>.": "위의 표를 이용해 <span class=\"chem\">Mg(s) + 2HCl(aq) -&gt; MgCl2(aq) + H2(g)</span>의 엔탈피 변화를 kJ mol<sup>−1</sup> 단위로 구하시오. <i>A</i><sub>r</sub>(Mg) = 24.31. <i>c</i> = 4.18 J g<sup>−1</sup> K<sup>−1</sup>, 용액의 밀도는 1.00 g cm<sup>−3</sup>로 해요.",

    // Processing the data > worked example > data-title attribute
    "Check the limiting reagent": "한계 반응물 확인하기",

    // Processing the data > worked example > p
    "The enthalpy change is per mole of the reactant that is used up. From the equation, 1 mol Mg needs 2 mol HCl.": "엔탈피 변화는 다 쓰인 반응물 1 mol당 값이에요. 반응식에서 Mg 1 mol에는 HCl 2 mol이 필요해요.",

    // Processing the data > worked example > maths line
    "<i>n</i>(HCl) = 1.00 × 0.0500 = 0.0500 mol; needed = 2 × 0.008227 = 0.01645 mol": "<i>n</i>(HCl) = 1.00 × 0.0500 = 0.0500 mol; 필요한 양 = 2 × 0.008227 = 0.01645 mol",

    // Processing the data > worked example > maths line
    "0.0500 &gt; 0.01645, so HCl is in excess and Mg is limiting. This agrees with “no solid left”.": "0.0500 &gt; 0.01645이므로 HCl은 과량이고 Mg이 한계 반응물이에요. “남은 고체 없음”과 일치해요.",

    // Processing the data > worked example > data-title attribute
    "Find the starting temperature": "처음 온도 구하기",

    // Processing the data > worked example > p
    "Use the mean of the readings before the solid was added, not a single reading.": "눈금 하나가 아니라, 고체를 넣기 전 눈금들의 평균을 써요.",

    // Processing the data > worked example > data-title attribute
    "Extrapolate the cooling line": "냉각 직선 외삽하기",

    // Processing the data > worked example > p
    "Plot all the readings. The solution warms for about 100 s, then cools slowly as it loses heat. Fit a straight line to the cooling readings from 300 s to 600 s and extend it back to 150 s, the time of mixing.": "눈금을 모두 그래프에 찍어요. 용액은 약 100 s 동안 따뜻해지다가 열을 잃으며 천천히 식어요. 300 s부터 600 s까지의 냉각 눈금에 직선을 맞추고, 섞은 시각인 150 s까지 연장해요.",

    // Processing the data > worked example > maths line
    "line of best fit (11 points): <i>T</i> = 39.75 − 0.00467 <i>t</i>": "가장 잘 맞는 직선(점 11개): <i>T</i> = 39.75 − 0.00467 <i>t</i>",

    // Processing the data > worked example > maths line
    "at <i>t</i> = 150 s: <i>T</i> = 39.75 − 0.70 = 39.05 °C": "<i>t</i> = 150 s에서: <i>T</i> = 39.75 − 0.70 = 39.05 °C",

    // Processing the data > worked example > data-title attribute
    "Find ΔT": "ΔT 구하기",

    // Processing the data > worked example > p
    "Subtract the starting temperature from the extrapolated temperature. A change of 1 °C is a change of 1 K.": "외삽한 온도에서 처음 온도를 빼요. 1 °C의 변화는 1 K의 변화예요.",

    // Processing the data > worked example > maths line
    "(The highest reading, 38.4 °C, would give only 17.4 K: it ignores the heat lost before the peak.)": "(가장 높은 눈금 38.4 °C를 쓰면 17.4 K밖에 안 돼요. 최고점 전에 잃은 열을 무시하기 때문이에요.)",

    // Processing the data > worked example > data-title attribute
    "Calculate q and n": "q와 n 계산하기",

    // Processing the data > worked example > p
    "The mass of solution is 50.0 cm<sup>3</sup> × 1.00 g cm<sup>−3</sup> = 50.0 g. Use the limiting reactant for <i>n</i>.": "용액의 질량은 50.0 cm<sup>3</sup> × 1.00 g cm<sup>−3</sup> = 50.0 g이에요. <i>n</i>에는 한계 반응물을 써요.",

    // Processing the data > worked example > data-title attribute
    "Calculate ΔH and round": "ΔH를 계산하고 반올림하기",

    // Processing the data > worked example > p
    "Energy is released, so the sign is negative. Give 3 significant figures, as in the data.": "에너지가 방출되므로 부호는 음수예요. 자료와 같이 유효 숫자 3자리로 써요.",

    // Processing the data > worked example > p
    "Δ<i>H</i><sub>1</sub> = −457 kJ mol<sup>−1</sup>. Magnesium is limiting; ΔT = 18.0 K.": "Δ<i>H</i><sub>1</sub> = −457 kJ mol<sup>−1</sup>. 마그네슘이 한계 반응물이고 ΔT = 18.0 K예요.",

    // Processing the data > common mistake > p
    "Using the highest temperature minus the starting temperature gives a ΔT that is too small, because some heat has already been lost to the room. In the worked example that error is 0.6 K, which is 3 %. Extrapolating the cooling line back to the time of mixing corrects for it. Do not extrapolate from the first few readings after mixing, when the solution is still warming.": "가장 높은 온도에서 처음 온도를 뺀 값을 ΔT로 쓰면 너무 작아요. 이미 일부 열이 실내로 빠져나갔기 때문이에요. 이 풀이 예에서 그 오차는 0.6 K, 즉 3 %예요. 냉각 직선을 섞은 시각까지 외삽하면 이를 보정할 수 있어요. 섞은 직후, 용액이 아직 따뜻해지고 있는 처음 몇 개의 눈금으로 외삽하면 안 돼요.",

    // Processing the data > try it > p
    "In Experiment 2, 0.600 g of magnesium oxide (<i>M</i> = 40.30 g mol<sup>−1</sup>) is added to 50.0 cm<sup>3</sup> of 1.00 mol dm<sup>−3</sup> hydrochloric acid. The extrapolated temperature change is 10.6 °C. Calculate Δ<i>H</i><sub>2</sub> for <span class=\"chem\">MgO(s) + 2HCl(aq) -&gt; MgCl2(aq) + H2O(l)</span>, in kJ mol<sup>−1</sup>. Take <i>c</i> = 4.18 J g<sup>−1</sup> K<sup>−1</sup> and 1.00 g cm<sup>−3</sup>.": "실험 2에서 산화 마그네슘 0.600 g(<i>M</i> = 40.30 g mol<sup>−1</sup>)을 1.00 mol dm<sup>−3</sup> 염산 50.0 cm<sup>3</sup>에 넣었어요. 외삽한 온도 변화는 10.6 °C예요. <span class=\"chem\">MgO(s) + 2HCl(aq) -&gt; MgCl2(aq) + H2O(l)</span>의 Δ<i>H</i><sub>2</sub>를 kJ mol<sup>−1</sup> 단위로 계산하시오. <i>c</i> = 4.18 J g<sup>−1</sup> K<sup>−1</sup>, 1.00 g cm<sup>−3</sup>로 해요.",

    // Processing the data > try it > li
    "Check the limiting reagent first: <i>n</i>(MgO) = 0.600 ÷ 40.30, and the acid needed is twice that.": "먼저 한계 반응물을 확인해요. <i>n</i>(MgO) = 0.600 ÷ 40.30이고, 필요한 산은 그 두 배예요.",

    // Processing the data > try it > li
    "<i>q</i> = 50.0 × 4.18 × 10.6 in joules; then Δ<i>H</i> = −<i>q</i> ÷ <i>n</i>(MgO), converted to kJ.": "<i>q</i> = 50.0 × 4.18 × 10.6을 J 단위로 구한 다음, Δ<i>H</i> = −<i>q</i> ÷ <i>n</i>(MgO)를 kJ로 바꿔요.",

    // Processing the data > try it > maths line
    "<i>n</i>(MgO) = 0.600 ÷ 40.30 = 0.01489 mol; HCl needed = 0.02978 mol &lt; 0.0500 mol, so MgO is limiting": "<i>n</i>(MgO) = 0.600 ÷ 40.30 = 0.01489 mol; 필요한 HCl = 0.02978 mol &lt; 0.0500 mol이므로 MgO가 한계 반응물",

    // Processing the data > widget > data-title attribute
    "Energy cycle for MgO": "MgO의 에너지 순환",

    // Processing the data > widget > figcaption
    "The cycle is drawn to scale for the numbers you choose: the vertical distance between levels is proportional to the enthalpy change. Move the sliders, or load the results you kept from the rig. The result, its uncertainty and the percentage error against the textbook value update as you go. The value for water, −286 kJ mol<sup>−1</sup>, is a textbook value and is taken as exact here.": "순환은 고른 수치에 맞춰 실제 비율로 그려져요. 에너지 준위 사이의 세로 거리는 엔탈피 변화에 비례해요. 슬라이더를 움직이거나 위 장치에서 저장한 결과를 불러오세요. 결과, 그 불확도, 교과서 값에 대한 백분율 오차가 바로 갱신돼요. 물의 값 −286 kJ mol<sup>−1</sup>은 교과서 값이며 여기서는 정확한 값으로 봐요.",

    // Uncertainties and percentage error > data-toc attribute
    "Uncertainties": "불확도",

    // Uncertainties and percentage error > h2
    "Uncertainties and percentage error": "불확도와 백분율 오차",

    // Uncertainties and percentage error > p
    "Every measurement in a ΔH calculation has an uncertainty. For Experiment 1 in the worked example:": "ΔH 계산에 쓰는 모든 측정값에는 불확도가 있어요. 풀이 예의 실험 1에서는 다음과 같아요.",

    // Uncertainties and percentage error > table > caption
    "Percentage uncertainties for Δ<i>H</i><sub>1</sub>": "Δ<i>H</i><sub>1</sub>의 백분율 불확도",

    // Uncertainties and percentage error > table > th
    "Quantity": "양",

    // Uncertainties and percentage error > table > th
    "Value and uncertainty": "값과 불확도",

    // Uncertainties and percentage error > table > th
    "Percentage uncertainty": "백분율 불확도",

    // Uncertainties and percentage error > table > th
    "Temperature change ΔT (a difference of two readings)": "온도 변화 ΔT (두 눈금의 차)",

    // Uncertainties and percentage error > table > th
    "Volume of acid (mass of solution)": "산의 부피 (용액의 질량)",

    // Uncertainties and percentage error > table > td
    "<span class=\"mono\">50.0 ± 0.5 cm³</span>": "<span class=\"mono\">50.0 ± 0.5 cm³</span>",

    // Uncertainties and percentage error > table > th
    "Mass of Mg (so the amount, <i>n</i>)": "Mg의 질량 (따라서 양 <i>n</i>)",

    // Uncertainties and percentage error > table > th
    "Δ<i>H</i><sub>1</sub> = −<i>mc</i>Δ<i>T</i> ÷ <i>n</i> (product and quotient: add the percentages; <i>c</i> is taken as exact)": "Δ<i>H</i><sub>1</sub> = −<i>mc</i>Δ<i>T</i> ÷ <i>n</i> (곱셈과 나눗셈: 백분율을 더함. <i>c</i>는 정확한 값으로 봄)",

    // Uncertainties and percentage error > table > td
    "<span class=\"mono\">−457 ± 32 kJ mol⁻¹</span>": "<span class=\"mono\">−457 ± 32 kJ mol⁻¹</span>",

    // Uncertainties and percentage error > p
    "The mass of magnesium dominates: 0.20 g on a balance reading to 0.01 g is a 5 % uncertainty. Using 0.40 g would halve it. A larger mass also gives a larger ΔT, which reduces its percentage uncertainty too. The limit is the acid: it must stay in excess, and the solution must not get too hot.": "마그네슘의 질량이 가장 크게 작용해요. 0.01 g까지 읽는 저울로 잰 0.20 g은 불확도가 5 %예요. 0.40 g을 쓰면 절반이 돼요. 질량이 클수록 ΔT도 커져서 ΔT의 백분율 불확도도 줄어들어요. 한계는 산이에요. 산은 과량이어야 하고 용액이 너무 뜨거워지면 안 돼요.",

    // Uncertainties and percentage error > worked example > h3
    "Combining the results: ΔH for Mg + ½O<sub>2</sub> → MgO": "결과 조합하기: Mg + ½O<sub>2</sub> → MgO의 ΔH",

    // Uncertainties and percentage error > worked example > p
    "Use Δ<i>H</i><sub>1</sub> = −457 ± 32 kJ mol<sup>−1</sup> (worked example) and Δ<i>H</i><sub>2</sub> = −149 ± 7 kJ mol<sup>−1</sup> (Try it), with Δ<i>H</i> for <span class=\"chem\">H2(g) + ½O2(g) -&gt; H2O(l)</span> = −286 kJ mol<sup>−1</sup> (textbook value). Find Δ<i>H</i> for <span class=\"chem\">Mg(s) + ½O2(g) -&gt; MgO(s)</span>, its uncertainty, and the percentage error against the textbook value of −602 kJ mol<sup>−1</sup>.": "Δ<i>H</i><sub>1</sub> = −457 ± 32 kJ mol<sup>−1</sup>(풀이 예)과 Δ<i>H</i><sub>2</sub> = −149 ± 7 kJ mol<sup>−1</sup>(직접 해 보기)을 쓰고, <span class=\"chem\">H2(g) + ½O2(g) -&gt; H2O(l)</span>의 Δ<i>H</i> = −286 kJ mol<sup>−1</sup>(교과서 값)을 써요. <span class=\"chem\">Mg(s) + ½O2(g) -&gt; MgO(s)</span>의 Δ<i>H</i>와 그 불확도, 그리고 교과서 값 −602 kJ mol<sup>−1</sup>에 대한 백분율 오차를 구하시오.",

    // Uncertainties and percentage error > worked example > data-title attribute
    "Combine the equations": "반응식 조합하기",

    // Uncertainties and percentage error > worked example > p
    "Keep (1); reverse (2), which changes the sign of its Δ<i>H</i>; keep (3). Then add.": "(1)은 그대로 두고, (2)는 뒤집어 Δ<i>H</i>의 부호를 바꾸고, (3)은 그대로 둬요. 그런 다음 더해요.",

    // Uncertainties and percentage error > worked example > data-title attribute
    "Add the absolute uncertainties": "절대 불확도 더하기",

    // Uncertainties and percentage error > worked example > p
    "This is a sum and a difference, so the absolute uncertainties add, even for the term that is subtracted. The value for water is a textbook value, which we treat as exact.": "이것은 덧셈과 뺄셈이므로, 빼는 항도 절대 불확도를 더해요. 물의 값은 교과서 값이므로 정확한 값으로 봐요.",

    // Uncertainties and percentage error > worked example > maths line
    "uncertainty = 32 + 7 = ±39 kJ mol<sup>−1</sup>": "불확도 = 32 + 7 = ±39 kJ mol<sup>−1</sup>",

    // Uncertainties and percentage error > worked example > maths line
    "percentage uncertainty = 39 ÷ 594 × 100 = 6.6 %": "백분율 불확도 = 39 ÷ 594 × 100 = 6.6 %",

    // Uncertainties and percentage error > worked example > data-title attribute
    // widget string (assets/js/widgets-lab-hess-law.js)
    "Percentage error": "백분율 오차",

    // Uncertainties and percentage error > worked example > p
    "Compare with the textbook value: |experimental − textbook| ÷ |textbook| × 100.": "교과서 값과 비교해요: |실험값 − 교과서 값| ÷ |교과서 값| × 100.",

    // Uncertainties and percentage error > worked example > maths line
    "% error = |−594 − (−602)| ÷ 602 × 100 = 8 ÷ 602 × 100 = 1.3 %": "백분율 오차 = |−594 − (−602)| ÷ 602 × 100 = 8 ÷ 602 × 100 = 1.3 %",

    // Uncertainties and percentage error > worked example > data-title attribute
    "Compare the error with the uncertainty": "오차와 불확도 비교하기",

    // Uncertainties and percentage error > worked example > p
    "If the percentage error is smaller than the percentage uncertainty, random uncertainty can explain the difference.": "백분율 오차가 백분율 불확도보다 작으면, 우연 불확도로 그 차이를 설명할 수 있어요.",

    // Uncertainties and percentage error > worked example > maths line
    "1.3 % &lt; 6.6 %, so the result agrees with the textbook value within the uncertainty.": "1.3 % &lt; 6.6 %이므로 결과는 불확도 범위 안에서 교과서 값과 일치해요.",

    // Uncertainties and percentage error > worked example > maths line
    "Result: Δ<i>H</i> = <b>−590 ± 40 kJ mol<sup>−1</sup></b> (uncertainty to 1 s.f., value to the same place)": "결과: Δ<i>H</i> = <b>−590 ± 40 kJ mol<sup>−1</sup></b> (불확도는 유효 숫자 1자리, 값은 같은 자리까지)",

    // Uncertainties and percentage error > worked example > p
    "Δ<i>H</i> = −594 kJ mol<sup>−1</sup> (reported as −590 ± 40); percentage error 1.3 %, smaller than the 6.6 % uncertainty.": "Δ<i>H</i> = −594 kJ mol<sup>−1</sup> (−590 ± 40으로 나타냄). 백분율 오차 1.3 %는 불확도 6.6 %보다 작아요.",

    // Uncertainties and percentage error > try it > p
    "Another student finds Δ<i>H</i><sub>1</sub> = −462 kJ mol<sup>−1</sup> and Δ<i>H</i><sub>2</sub> = −155 kJ mol<sup>−1</sup>. Use −286 kJ mol<sup>−1</sup> for the enthalpy change of H<sub>2</sub> + ½O<sub>2</sub> → H<sub>2</sub>O(l). Calculate Δ<i>H</i> for Mg + ½O<sub>2</sub> → MgO, then its percentage error against −602 kJ mol<sup>−1</sup>.": "다른 학생은 Δ<i>H</i><sub>1</sub> = −462 kJ mol<sup>−1</sup>, Δ<i>H</i><sub>2</sub> = −155 kJ mol<sup>−1</sup>을 얻었어요. H<sub>2</sub> + ½O<sub>2</sub> → H<sub>2</sub>O(l)의 엔탈피 변화로 −286 kJ mol<sup>−1</sup>을 쓰세요. Mg + ½O<sub>2</sub> → MgO의 Δ<i>H</i>를 계산하고, −602 kJ mol<sup>−1</sup>에 대한 백분율 오차를 구하시오.",

    // Uncertainties and percentage error > try it > li
    "Δ<i>H</i> = −462 + 155 − 286 = −593. Now use |−593 − (−602)| ÷ 602 × 100.": "Δ<i>H</i> = −462 + 155 − 286 = −593. 이제 |−593 − (−602)| ÷ 602 × 100을 계산해요.",

    // Uncertainties and percentage error > try it > maths line
    "% error = |−593 − (−602)| ÷ 602 × 100 = 9 ÷ 602 × 100 = 1.5 %": "백분율 오차 = |−593 − (−602)| ÷ 602 × 100 = 9 ÷ 602 × 100 = 1.5 %",

    // Uncertainties and percentage error > try it > p
    "About 1.5 %. Note that a −593 that looks close hides two measurements, each with its own uncertainty: the two uncertainties add.": "약 1.5 %예요. 가까워 보이는 −593에는 각자 불확도를 가진 측정 두 개가 숨어 있고, 두 불확도는 더해진다는 점에 주의하세요.",

    // Uncertainties and percentage error > exam tip (shown in English + translation) > p
    "Give the absolute uncertainty to one significant figure and the value to the same decimal place. For a sum or difference add the <em>absolute</em> uncertainties; for a product or quotient add the <em>percentage</em> uncertainties. When asked whether the result is consistent with the literature value, compare the percentage error with the percentage uncertainty, and say which is larger.": "절대 불확도는 유효 숫자 1자리로, 값은 같은 소수 자리까지 써요. 덧셈이나 뺄셈에서는 <em>절대</em> 불확도를 더하고, 곱셈이나 나눗셈에서는 <em>백분율</em> 불확도를 더해요. 결과가 문헌값과 일치하는지 물으면 백분율 오차를 백분율 불확도와 비교하고, 어느 쪽이 더 큰지 말하세요.",

    // Evaluation: errors and improvements > data-toc attribute
    // Evaluation: errors and improvements > table > caption
    "Errors and improvements": "오차와 개선",

    // Evaluation: errors and improvements > h2
    "Evaluation: errors and improvements": "평가: 오차와 개선",

    // Evaluation: errors and improvements > p
    "<dfn data-def=\"Errors that scatter readings unpredictably above and below the true value. Repeating and averaging reduces their effect.\">Random errors</dfn> scatter readings both ways, so repeating and taking a mean reduces them. <dfn data-def=\"Errors that shift every reading in the same direction, for example a thermometer that always reads 0.5 °C low. Repeating does not reduce them.\">Systematic errors</dfn> push every result the same way, so repeats do not help. In this lab several systematic errors push Δ<i>H</i><sub>1</sub> and Δ<i>H</i><sub>2</sub> towards zero (the size of each is too small), and one pushes them the other way. Because Δ<i>H</i><sub>2</sub> is subtracted, errors in the two experiments partly cancel in the final answer.": "<dfn data-def=\"측정값을 참값의 위아래로 예측할 수 없게 흩어 놓는 오차. 반복해서 평균하면 영향이 줄어듦.\">우연 오차 <span class=\"en-term\">(random errors)</span></dfn>는 측정값을 양쪽으로 흩어 놓으므로, 반복해서 평균하면 줄어요. <dfn data-def=\"모든 측정값을 같은 방향으로 치우치게 하는 오차. 예를 들어 항상 0.5 °C 낮게 읽는 온도계. 반복해도 줄어들지 않음.\">계통 오차 <span class=\"en-term\">(systematic errors)</span></dfn>는 모든 결과를 같은 쪽으로 밀어내므로 반복해도 소용없어요. 이 실험에서는 계통 오차 여러 가지가 Δ<i>H</i><sub>1</sub>과 Δ<i>H</i><sub>2</sub>를 0 쪽으로 밀고(각각의 크기가 너무 작아짐), 하나는 반대쪽으로 밀어요. Δ<i>H</i><sub>2</sub>는 빼기 때문에, 두 실험의 오차는 최종 답에서 일부 상쇄돼요.",

    // Evaluation: errors and improvements > data-def attribute
    "Errors that scatter readings unpredictably above and below the true value. Repeating and averaging reduces their effect.": "측정값을 참값의 위아래로 예측할 수 없게 흩어 놓는 오차. 반복해서 평균하면 영향이 줄어듦.",

    // Evaluation: errors and improvements > data-def attribute
    "Errors that shift every reading in the same direction, for example a thermometer that always reads 0.5 °C low. Repeating does not reduce them.": "모든 측정값을 같은 방향으로 치우치게 하는 오차. 예를 들어 항상 0.5 °C 낮게 읽는 온도계. 반복해도 줄어들지 않음.",

    // Evaluation: errors and improvements > table > th
    "Source of error": "오차 원인",

    // Evaluation: errors and improvements > table > th
    "Type and effect on the result": "종류와 결과에 미치는 영향",

    // Evaluation: errors and improvements > table > th
    "Realistic improvement": "현실적인 개선 방법",

    // Evaluation: errors and improvements > table > td
    "Heat lost to the room while the solution warms and afterwards": "용액이 따뜻해지는 동안과 그 뒤에 실내로 빠져나가는 열",

    // Evaluation: errors and improvements > table > td
    "Systematic. The highest temperature is too low, so ΔT and the size of Δ<i>H</i> are too small. Larger with no lid or a glass beaker.": "계통 오차. 가장 높은 온도가 너무 낮으므로 ΔT와 Δ<i>H</i>의 크기가 너무 작아짐. 뚜껑이 없거나 유리 비커이면 더 커짐.",

    // Evaluation: errors and improvements > table > td
    "Use a polystyrene cup with a lid, stir, and extrapolate the cooling line back to 150 s (or use a data logger to get more points).": "뚜껑이 있는 폴리스타이렌 컵을 쓰고, 저으며, 냉각 직선을 150 s까지 외삽함(또는 데이터 로거로 점을 더 많이 얻음).",

    // Evaluation: errors and improvements > table > td
    "Heat absorbed by the cup and the thermometer, which the calculation ignores": "컵과 온도계가 흡수하는 열(계산에서 무시함)",

    // Evaluation: errors and improvements > table > td
    "Systematic. Some energy warms the cup, so ΔT is too small and the size of Δ<i>H</i> is too small. Much worse for a glass beaker.": "계통 오차. 에너지 일부가 컵을 데우므로 ΔT가 너무 작고 Δ<i>H</i>의 크기도 너무 작아짐. 유리 비커에서는 훨씬 더 심함.",

    // Evaluation: errors and improvements > table > td
    "Use a polystyrene cup (small heat capacity), or find the heat capacity of the calorimeter in a separate experiment and include it.": "폴리스타이렌 컵(열용량이 작음)을 쓰거나, 열량계의 열용량을 따로 실험으로 구해 계산에 포함함.",

    // Evaluation: errors and improvements > table > td
    "The solution’s specific heat capacity is a little below 4.18 J g<sup>−1</sup> K<sup>−1</sup>, and its density is not exactly 1.00 g cm<sup>−3</sup>": "용액의 비열은 4.18 J g<sup>−1</sup> K<sup>−1</sup>보다 조금 작고, 밀도도 정확히 1.00 g cm<sup>−3</sup>가 아님",

    // Evaluation: errors and improvements > table > td
    "Systematic. The value of <i>mc</i> is not exactly right, so the calculated <i>q</i> is slightly off (here too large).": "계통 오차. <i>mc</i> 값이 정확하지 않아서 계산한 <i>q</i>가 조금 틀림(여기서는 너무 큼).",

    // Evaluation: errors and improvements > table > td
    "Use data for the actual solution, or accept this as a limit of the method and state it.": "실제 용액의 자료를 쓰거나, 이것을 방법의 한계로 받아들이고 그렇다고 밝힘.",

    // Evaluation: errors and improvements > table > td
    "Magnesium ribbon with an oxide coat": "산화막이 덮인 마그네슘 리본",

    // Evaluation: errors and improvements > table > td
    "Systematic. Some of the weighed mass is MgO, not Mg, so <i>n</i>(Mg) is too large and less heat is released per gram: the size of Δ<i>H</i><sub>1</sub> is too small.": "계통 오차. 단 질량 일부가 Mg가 아니라 MgO이므로 <i>n</i>(Mg)가 너무 크고, 1 g당 방출되는 열이 적음. Δ<i>H</i><sub>1</sub>의 크기가 너무 작아짐.",

    // Evaluation: errors and improvements > table > td
    "Clean the ribbon with fine sandpaper just before weighing.": "달기 직전에 고운 사포로 리본을 닦음.",

    // Evaluation: errors and improvements > table > td
    "Magnesium oxide powder that has taken up water and carbon dioxide from the air": "공기 중의 물과 이산화 탄소를 흡수한 산화 마그네슘 가루",

    // Evaluation: errors and improvements > table > td
    "Systematic. Part of the sample is magnesium hydroxide or carbonate, so less heat per gram: the size of Δ<i>H</i><sub>2</sub> is too small.": "계통 오차. 시료 일부가 수산화 마그네슘이나 탄산염이므로 1 g당 열이 적음. Δ<i>H</i><sub>2</sub>의 크기가 너무 작아짐.",

    // Evaluation: errors and improvements > table > td
    "Use a fresh sample from a sealed bottle, kept closed.": "밀봉한 병에서 꺼낸 새 시료를 쓰고 병을 닫아 둠.",

    // Evaluation: errors and improvements > table > td
    "MgO does not all react in the time (lumps, slow dissolving)": "MgO가 그 시간 안에 모두 반응하지 않음(덩어리, 느리게 녹음)",

    // Evaluation: errors and improvements > table > td
    "Systematic. The temperature rise is too small and still creeping up at the end.": "계통 오차. 온도 상승이 너무 작고 끝에서도 여전히 조금씩 오르고 있음.",

    // Evaluation: errors and improvements > table > td
    "Use a fine powder, stir well, and wait until the temperature has clearly peaked.": "고운 가루를 쓰고 잘 저으며, 온도가 확실히 최고점에 이를 때까지 기다림.",

    // Evaluation: errors and improvements > table > td
    "Acid not in excess": "산이 과량이 아님",

    // Evaluation: errors and improvements > table > td
    "Systematic if you use the mass of solid for <i>n</i>: too much <i>n</i>, so the size of Δ<i>H</i> is too small. Solid is left at the end.": "<i>n</i>에 고체의 질량을 쓰면 계통 오차. <i>n</i>이 너무 커져서 Δ<i>H</i>의 크기가 너무 작아짐. 끝에 고체가 남음.",

    // Evaluation: errors and improvements > table > td
    "Calculate the amounts before starting; use the limiting reactant for <i>n</i>.": "시작 전에 양을 계산하고, <i>n</i>에는 한계 반응물을 씀.",

    // Evaluation: errors and improvements > table > td
    "Reading the cylinder, the thermometer and the balance; the balance reads only to ±0.01 g": "실린더, 온도계, 저울 읽기. 저울은 ±0.01 g까지만 읽음",

    // Evaluation: errors and improvements > table > td
    "Random. The largest percentage uncertainty is usually the mass of Mg (5 % for 0.20 g).": "우연 오차. 백분율 불확도가 가장 큰 것은 보통 Mg의 질량(0.20 g일 때 5 %).",

    // Evaluation: errors and improvements > table > td
    "Use a larger mass of solid, or a balance reading to 0.001 g; repeat and take a mean.": "고체의 질량을 더 크게 하거나 0.001 g까지 읽는 저울을 쓰고, 반복해서 평균함.",

    // Evaluation: errors and improvements > table > td
    "Hydrogen gas leaving carries a little energy away; some spray escapes": "빠져나가는 수소 기체가 에너지를 조금 가져가고, 물보라가 일부 달아남",

    // Evaluation: errors and improvements > table > td
    "Small and systematic. The size of Δ<i>H</i><sub>1</sub> is slightly too small.": "작은 계통 오차. Δ<i>H</i><sub>1</sub>의 크기가 약간 작아짐.",

    // Evaluation: errors and improvements > table > td
    "Keep the lid on and add the solid in small pieces.": "뚜껑을 덮어 두고 고체를 작은 조각으로 나누어 넣음.",

    // Evaluation: errors and improvements > p
    "Notice that the final answer depends on <em>two</em> measurements, each with its own random and systematic errors. A result that is within about 1 to 2 % of −602 kJ mol<sup>−1</sup> can still have a total uncertainty of 5 % to 7 %, so an agreement can be partly luck, and a disagreement of a few percent is not a surprise. Δ<i>H</i><sub>1</sub> (about −460) matters more than Δ<i>H</i><sub>2</sub> (about −150) because its absolute uncertainty is larger.": "최종 답은 각자 우연 오차와 계통 오차를 가진 <em>두 개의</em> 측정에 달려 있다는 점에 주목하세요. −602 kJ mol<sup>−1</sup>에서 약 1~2 % 안에 있는 결과도 전체 불확도는 5 %~7 %일 수 있어요. 그래서 일치는 일부 우연일 수 있고, 몇 % 정도 어긋나는 것은 놀랄 일이 아니에요. 절대 불확도가 더 크기 때문에 Δ<i>H</i><sub>1</sub>(약 −460)이 Δ<i>H</i><sub>2</sub>(약 −150)보다 더 중요해요.",

    // Evaluation: errors and improvements > common mistake > p
    "“Heat loss” on its own is not enough. Say which way it moves the result: the temperature rise is too small, so the size of Δ<i>H</i> is too small (the value is less negative). Then give an improvement that deals with that error, such as an insulating lid or extrapolating the cooling line.": "“열 손실”만 쓰면 충분하지 않아요. 결과를 어느 쪽으로 움직이는지 말하세요. 온도 상승이 너무 작으므로 Δ<i>H</i>의 크기가 너무 작아요(값이 덜 음수). 그런 다음 단열 뚜껑을 쓰거나 냉각 직선을 외삽하는 것처럼 그 오차를 다루는 개선 방법을 제시하세요.",

    // Exam practice > data-toc attribute
    // Exam practice > h2
    "Exam practice": "시험 대비 연습",

    // Exam practice > p
    "These questions are in the style of Paper 1B: they are built on the experiment you have just done. Work on paper first, then check.": "이 문제들은 Paper 1B 스타일로, 방금 한 실험을 바탕으로 만들었어요. 먼저 종이에 풀고 나서 확인하세요.",

    // Exam practice > data-title attribute
    "Lab 12 exam practice": "실험 12 시험 대비 연습",

    // Exam practice > not needed for IB > p
    "In this lab the energy is assumed to go into the solution only, and the heat absorbed by the cup is discussed as an error, not corrected for. Using enthalpies of formation and combustion in calculations, and Born–Haber cycles, are Additional HL topics (Reactivity 1.2.3 to 1.2.5). The values of about −286 and −602 kJ mol<sup>−1</sup> used here are textbook values for the enthalpies of formation of water and magnesium oxide; the enthalpy changes of the two acid reactions in the virtual rig are model values for this lab. None of them is for memorizing.": "이 실험에서는 에너지가 용액으로만 간다고 가정하고, 컵이 흡수하는 열은 보정하지 않고 오차로 논의해요. 생성 엔탈피와 연소 엔탈피를 계산에 쓰는 것과 보른–하버 순환은 HL 추가(Additional HL) 내용이에요(Reactivity 1.2.3~1.2.5). 여기서 쓴 약 −286과 −602 kJ mol<sup>−1</sup>은 물과 산화 마그네슘의 생성 엔탈피 교과서 값이고, 가상 장치에 있는 두 산 반응의 엔탈피 변화는 이 실험용 모형 값이에요. 어느 것도 외울 필요는 없어요.",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Magnesium + hydrochloric acid": "마그네슘 + 염산",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "magnesium ribbon": "마그네슘 리본",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Magnesium oxide + hydrochloric acid": "산화 마그네슘 + 염산",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "magnesium oxide powder": "산화 마그네슘 가루",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Reaction": "반응",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Experiment 1: Mg + HCl": "실험 1: Mg + HCl",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Experiment 2: MgO + HCl": "실험 2: MgO + HCl",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Hydrochloric acid concentration": "염산 농도",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "0.50 mol dm⁻³": "0.50 mol dm⁻³",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "1.00 mol dm⁻³": "1.00 mol dm⁻³",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "2.00 mol dm⁻³": "2.00 mol dm⁻³",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Volume of acid (measuring cylinder, ±0.5 cm³)": "산의 부피 (눈금 실린더, ±0.5 cm³)",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "25.0 cm³": "25.0 cm³",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "50.0 cm³": "50.0 cm³",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Mass of solid (balance, ±0.01 g)": "고체의 질량 (저울, ±0.01 g)",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Sample": "시료",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Vessel": "반응 용기",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Polystyrene cup with a lid": "뚜껑이 있는 폴리스타이렌 컵",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Polystyrene cup, no lid": "뚜껑이 없는 폴리스타이렌 컵",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Glass beaker": "유리 비커",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Thermometer": "온도계",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Digital probe (±0.1 °C)": "디지털 탐침(±0.1 °C)",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Glass, 1 °C divisions (±0.5 °C)": "유리, 1 °C 눈금(±0.5 °C)",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Clock speed": "시계 속도",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "10 × real time": "실제 시간의 10배",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "30 × real time": "실제 시간의 30배",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "60 × real time": "실제 시간의 60배",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Cooling line starts at": "냉각 직선 시작 시각",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Start": "시작",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Run to the end": "끝까지 실행",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "New run": "새 실험",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Process the data": "자료 처리",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Keep this result for the energy cycle": "에너지 순환에 쓸 결과 저장",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Ribbon cleaned with sandpaper": "사포로 닦은 리본",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Ribbon not cleaned": "닦지 않은 리본",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Fresh, dry powder": "새 마른 가루",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Old powder left open to the air": "공기 중에 열어 둔 오래된 가루",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Time": "시간",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Readings": "측정값",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Apparatus: a cup of hydrochloric acid with a thermometer. The solid is added after 150 seconds. Bubbles show hydrogen gas being made; a pile at the bottom shows solid that has not yet reacted.": "장치: 온도계를 꽂은 염산 컵. 고체는 150초 뒤에 들어가요. 거품은 수소 기체가 생기는 것을 나타내고, 바닥에 쌓인 것은 아직 반응하지 않은 고체예요.",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Run finished": "실행 완료",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Pause": "일시 정지",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Continue": "계속",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "solid added": "고체 넣음",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "vigorous bubbles of gas": "기체 거품이 세게 일어남",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "bubbles stopped; magnesium left over": "거품이 멈춤, 마그네슘이 남음",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "no more bubbles; no solid left": "더 이상 거품 없음, 남은 고체 없음",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "white powder dissolving": "흰 가루가 녹는 중",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "white solid left over": "흰 고체가 남음",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "clear solution; no solid left": "맑은 용액, 남은 고체 없음",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "solid added; no reading": "고체 넣음, 눈금 읽지 않음",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Finish the run and press “Process the data” first.": "먼저 실행을 끝내고 “자료 처리(Process the data)”를 누르세요.",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Kept: ΔH = {h} ± {u} kJ mol⁻¹ for {name}. Open the energy cycle below to use it.": "저장함: {name}의 ΔH = {h} ± {u} kJ mol⁻¹. 아래 에너지 순환을 열어 사용하세요.",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Finish the run (press Start or “Run to the end”), then process the data.": "실행을 끝낸 다음(시작 또는 “끝까지 실행”을 누르세요) 자료를 처리하세요.",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Not enough readings on the cooling line. Move “Cooling line starts at” earlier, so that at least three readings are used.": "냉각 직선의 눈금이 부족해요. “냉각 직선 시작 시각”을 더 앞으로 옮겨 눈금을 3개 이상 쓰세요.",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Your calculation, checked: {name}": "내 계산 확인: {name}",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Mean temperature before the solid is added": "고체를 넣기 전 평균 온도",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "{T} °C": "{T} °C",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Cooling line: temperature at 150 s (extrapolated)": "냉각 직선: 150 s의 온도 (외삽)",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Temperature change ΔT (extrapolated)": "온도 변화 ΔT (외삽)",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "{a} ± {b} °C": "{a} ± {b} °C",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "For comparison: highest reading minus starting mean": "비교: 가장 높은 눈금 − 처음 평균 온도",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "{a} °C (too small: heat was lost)": "{a} °C (너무 작음: 열이 손실됨)",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Amount of solid, n = m ÷ M": "고체의 양, n = m ÷ M",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "{n} mol": "{n} mol",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Amount of HCl, n = cV; needed = 2 × n(solid)": "HCl의 양, n = cV; 필요한 양 = 2 × n(고체)",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "{a} mol; {b} mol": "{a} mol; {b} mol",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Limiting reagent": "한계 반응물",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "HCl: the acid runs out, so use n(HCl) ÷ 2 for the amount that reacted": "HCl: 산이 먼저 떨어지므로, 반응한 양으로 n(HCl) ÷ 2를 써요",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "the solid (HCl is in excess)": "고체 (HCl은 과량)",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Energy transferred, q = mcΔT (m = volume × 1.00 g cm⁻³)": "전달된 에너지, q = mcΔT (m = 부피 × 1.00 g cm⁻³)",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "{q} J": "{q} J",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Enthalpy change, ΔH = −q ÷ n": "엔탈피 변화, ΔH = −q ÷ n",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "{h} kJ mol⁻¹": "{h} kJ mol⁻¹",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Percentage uncertainty: ΔT, volume, amount of limiting reagent": "백분율 불확도: ΔT, 부피, 한계 반응물의 양",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "{a} % + {b} % + {c} %": "{a} % + {b} % + {c} %",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Total uncertainty": "전체 불확도",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "{p} % = ± {u} kJ mol⁻¹": "{p} % = ± {u} kJ mol⁻¹",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Using n(solid) instead would give {h} kJ mol⁻¹, which is far too small in size. Always check which reactant is limiting.": "n(고체)를 대신 쓰면 {h} kJ mol⁻¹이 되어, 크기가 너무 작아져요. 어느 반응물이 한계 반응물인지 항상 확인하세요.",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "{s} s": "{s} s",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Hide the processing": "처리 과정 숨기기",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Raw data: {name}": "원자료: {name}",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "±1 s": "±1 s",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "±0.1 °C": "±0.1 °C",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "±0.5 °C": "±0.5 °C",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "No readings yet. Press Start.": "아직 눈금이 없어요. 시작을 누르세요.",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "readings": "눈금",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "cooling line, extended back": "냉각 직선, 거꾸로 연장",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "ΔT = {a} °C": "ΔT = {a} °C",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Graph of temperature against time for the readings in the table": "표의 눈금으로 그린 온도–시간 그래프",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "{v} cm³ HCl(aq), {c} mol dm⁻³": "{v} cm³ HCl(aq), {c} mol dm⁻³",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "stopwatch": "초시계",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "thermometer": "온도계",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "contents": "내용물",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "ΔH₁ for Mg + 2HCl, kJ mol⁻¹": "Mg + 2HCl의 ΔH₁, kJ mol⁻¹",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Uncertainty in ΔH₁": "ΔH₁의 불확도",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "ΔH₂ for MgO + 2HCl, kJ mol⁻¹": "MgO + 2HCl의 ΔH₂, kJ mol⁻¹",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Uncertainty in ΔH₂": "ΔH₂의 불확도",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Load the results I kept from the experiment": "실험에서 저장한 내 결과 불러오기",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Loaded both of your results.": "두 결과를 모두 불러왔어요.",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Loaded your result for experiment {n} only. Keep a result for the other experiment in the rig above.": "실험 {n}의 결과만 불러왔어요. 위 장치에서 다른 실험의 결과도 저장하세요.",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "You have not kept a result yet. In the rig above, finish a run, press “Process the data”, then “Keep this result for the energy cycle”.": "아직 저장한 결과가 없어요. 위 장치에서 실행을 끝내고 “자료 처리”를 누른 다음 “에너지 순환에 쓸 결과 저장”을 누르세요.",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Reset to example values": "예시 값으로 되돌리기",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "ΔH for Mg + ½O₂ → MgO": "Mg + ½O₂ → MgO의 ΔH",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Uncertainty": "불확도",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Textbook value": "교과서 값",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Compare": "비교",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Energy cycle drawn to scale. The top level is magnesium, oxygen and hydrochloric acid. Below it are the levels for magnesium chloride solution with hydrogen and oxygen, for magnesium oxide with hydrochloric acid, and for magnesium chloride solution with water at the bottom.": "실제 비율로 그린 에너지 순환. 맨 위 준위는 마그네슘, 산소, 염산이에요. 그 아래에는 염화 마그네슘 수용액과 수소, 산소의 준위, 산화 마그네슘과 염산의 준위, 맨 아래 염화 마그네슘 수용액과 물의 준위가 있어요.",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "± {u} kJ mol⁻¹ ({p} %)": "± {u} kJ mol⁻¹ ({p} %)",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "{e} %": "{e} %",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "The percentage error is smaller than the percentage uncertainty, so the result agrees with the textbook value within the uncertainty.": "백분율 오차가 백분율 불확도보다 작으므로, 결과는 불확도 범위 안에서 교과서 값과 일치해요.",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "The percentage error is larger than the percentage uncertainty, so a systematic error is likely (heat loss, an impure sample, the heat capacity assumed).": "백분율 오차가 백분율 불확도보다 크므로 계통 오차가 있을 가능성이 높아요(열 손실, 순수하지 않은 시료, 가정한 열용량).",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Two routes from the top level to the bottom level": "맨 위 준위에서 맨 아래 준위까지 가는 두 경로",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "kJ mol⁻¹, drawn to scale": "kJ mol⁻¹, 실제 비율로 그림",

  }
});
