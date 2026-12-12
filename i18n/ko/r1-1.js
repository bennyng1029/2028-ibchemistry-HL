/* r1-1 — ko translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ko', 'r1-1', {
  strings: {

    // page title (browser tab)
    "Reactivity 1.1 Measuring enthalpy changes | IB Chem Lab": "Reactivity 1.1 엔탈피 변화 측정 | IB Chem Lab",

    // Measuring enthalpy changes > page header > p
    "Reactivity 1.1": "Reactivity 1.1",

    // Measuring enthalpy changes > page header > h1
    "Measuring enthalpy changes": "엔탈피 변화 측정",

    // Measuring enthalpy changes > page header > span
    "What can be deduced from the temperature change that accompanies chemical or physical change?": "화학 변화나 물리 변화에 따르는 온도 변화로부터 무엇을 알아낼 수 있을까요?",

    // What you need to be able to do > h2
    "What you need to be able to do": "할 수 있어야 하는 것",

    // What you need to be able to do > p
    "This topic is about reading energy changes from temperature changes. Half of it is ideas, half is one calculation that you will use for the rest of the course. Tick each item when you can do it without your notes. All of it is SL and HL core. There is no Additional HL content in Reactivity 1.1.": "이 단원은 온도 변화로 에너지 변화를 읽어 내는 방법을 다뤄요. 절반은 개념이고, 나머지 절반은 앞으로 계속 쓰게 될 계산 한 가지예요. 노트를 보지 않고 할 수 있게 되면 항목마다 체크하세요. 전부 SL과 HL 공통 내용이에요. Reactivity 1.1에는 HL 추가(AHL) 내용이 없어요.",

    // What you need to be able to do > checklist > span
    "Say what the system and the surroundings are in a reaction, and explain that energy moves between them while the total energy stays the same.": "반응에서 계와 주위가 무엇인지 말하고, 둘 사이에서 에너지가 이동하지만 전체 에너지는 일정하게 유지된다고 설명하기.",

    // What you need to be able to do > checklist > span
    "Explain the difference between heat and temperature.": "열과 온도의 차이 설명하기.",

    // What you need to be able to do > checklist > span
    "Classify a reaction as exothermic or endothermic from the temperature change of the surroundings, and give the sign of Δ<i>H</i>.": "주위의 온도 변화로 반응을 발열 반응과 흡열 반응으로 분류하고, Δ<i>H</i>의 부호 쓰기.",

    // What you need to be able to do > checklist > span
    "Sketch and interpret energy profiles for exothermic and endothermic reactions, and use them to compare the stability of reactants and products.": "발열 반응과 흡열 반응의 에너지 도표를 그리고 해석하며, 이를 이용해 반응물과 생성물의 안정성 비교하기.",

    // What you need to be able to do > checklist > span
    "State what Δ<i>H</i><sup>⦵</sup> means, including standard conditions and its unit, <span class=\"unit\">kJ mol-1</span>.": "Δ<i>H</i><sup>⦵</sup>의 의미(표준 조건과 단위 <span class=\"unit\">kJ mol-1</span> 포함) 쓰기.",

    // What you need to be able to do > checklist > span
    "Use <i>Q</i> = <i>mc</i>Δ<i>T</i> and Δ<i>H</i> = −<i>Q</i>/<i>n</i> to calculate the enthalpy change of a reaction from calorimetry data.": "<i>Q</i> = <i>mc</i>Δ<i>T</i>와 Δ<i>H</i> = −<i>Q</i>/<i>n</i>을 이용해 열량 측정 자료로부터 반응의 엔탈피 변화 계산하기.",

    // What you need to be able to do > checklist > span
    "Correct for heat loss with a temperature–time graph, and explain why measured enthalpy changes are usually smaller than literature values.": "온도–시간 그래프로 열 손실을 보정하고, 측정한 엔탈피 변화가 보통 문헌값보다 작은 이유 설명하기.",

    // System, surroundings, heat and temperature > data-toc attribute
    "System, heat and temperature": "계, 열, 온도",

    // System, surroundings, heat and temperature > h2
    // Where this topic stops > table > th
    "System, surroundings, heat and temperature": "계, 주위, 열, 온도",

    // System, surroundings, heat and temperature > p
    "When magnesium ribbon fizzes in acid, the test tube gets warm. Energy has moved out of the reacting chemicals and into the water, the glass and your hand. To talk about this clearly, chemists split the world in two.": "마그네슘 리본을 산에 넣으면 거품이 일면서 시험관이 따뜻해져요. 에너지가 반응하는 물질에서 나와 물, 유리, 그리고 손으로 옮겨 간 거예요. 이 현상을 분명하게 말하기 위해 화학자들은 세상을 둘로 나눠요.",

    // System, surroundings, heat and temperature > p
    "The <dfn data-def=\"The part being studied: in a reaction, the reacting chemicals.\">system</dfn> is the reacting chemicals. The <dfn data-def=\"Everything outside the system: the solvent water, the container, the thermometer, the air.\">surroundings</dfn> are everything else: the water the chemicals are dissolved in, the container, the thermometer and the air.": "<dfn data-def=\"연구 대상이 되는 부분. 반응에서는 반응하는 물질.\">계 <span class=\"en-term\">(system)</span></dfn>는 반응하는 물질이에요. <dfn data-def=\"계 바깥의 모든 것: 용매인 물, 용기, 온도계, 공기.\">주위 <span class=\"en-term\">(surroundings)</span></dfn>는 그 밖의 모든 것으로, 물질이 녹아 있는 물, 용기, 온도계, 공기가 여기에 속해요.",

    // System, surroundings, heat and temperature > data-def attribute
    "The part being studied: in a reaction, the reacting chemicals.": "연구 대상이 되는 부분. 반응에서는 반응하는 물질.",

    // System, surroundings, heat and temperature > data-def attribute
    "Everything outside the system: the solvent water, the container, the thermometer, the air.": "계 바깥의 모든 것: 용매인 물, 용기, 온도계, 공기.",

    // System, surroundings, heat and temperature > p
    "During a reaction, energy is transferred between the system and the surroundings. Energy is not made or destroyed. Whatever the system loses, the surroundings gain, and the other way round. This is the law of conservation of energy, and every calculation in Reactivity 1 rests on it.": "반응이 일어나는 동안 에너지는 계와 주위 사이에서 이동해요. 에너지는 새로 생기지도 없어지지도 않아요. 계가 잃은 에너지는 주위가 얻고, 그 반대도 마찬가지예요. 이것이 에너지 보존 법칙이고, Reactivity 1의 모든 계산이 이 법칙에 바탕을 두고 있어요.",

    // System, surroundings, heat and temperature > aria-label attribute
    "Two panels. Exothermic: arrows point out from the system to the surroundings, the surroundings warm up and delta H is negative. Endothermic: arrows point from the surroundings into the system, the surroundings cool down and delta H is positive.": "두 개의 패널. 발열: 화살표가 계에서 주위로 향하고, 주위의 온도가 올라가며 델타 H는 음수예요. 흡열: 화살표가 주위에서 계로 향하고, 주위의 온도가 내려가며 델타 H는 양수예요.",

    // System, surroundings, heat and temperature > figure label
    // Exothermic and endothermic reactions > figure label
    // Exothermic and endothermic reactions > table > td
    // Energy profiles and relative stability > figure label
    "Exothermic": "발열",

    // System, surroundings, heat and temperature > figure label
    "surroundings": "주위",

    // System, surroundings, heat and temperature > figure label
    "system": "계",

    // System, surroundings, heat and temperature > figure label
    "reacting chemicals": "반응하는 물질",

    // System, surroundings, heat and temperature > figure label
    "energy leaves the system": "에너지가 계에서 나감",

    // System, surroundings, heat and temperature > figure label
    "surroundings warm up": "주위의 온도 상승",

    // System, surroundings, heat and temperature > figure label
    // Exothermic and endothermic reactions > figure label
    "ΔH is negative": "ΔH는 음수",

    // System, surroundings, heat and temperature > figure label
    // Exothermic and endothermic reactions > figure label
    // Exothermic and endothermic reactions > table > td
    // Energy profiles and relative stability > figure label
    "Endothermic": "흡열",

    // System, surroundings, heat and temperature > figure label
    "energy enters the system": "에너지가 계로 들어옴",

    // System, surroundings, heat and temperature > figure label
    "surroundings cool down": "주위의 온도 하강",

    // System, surroundings, heat and temperature > figure label
    // Exothermic and endothermic reactions > figure label
    "ΔH is positive": "ΔH는 양수",

    // System, surroundings, heat and temperature > figcaption
    "The system is the reacting chemicals; everything else, including the water, the cup and the thermometer, is the surroundings. The arrows show the direction of energy transfer, and the sign of Δ<i>H</i> is written from the point of view of the system.": "계는 반응하는 물질이고, 물, 컵, 온도계를 포함한 그 밖의 모든 것은 주위예요. 화살표는 에너지가 이동하는 방향을 나타내고, Δ<i>H</i>의 부호는 계의 관점에서 써요.",

    // System, surroundings, heat and temperature > key idea > p
    "Energy lost by the system = energy gained by the surroundings. A thermometer cannot measure the system directly. It measures the surroundings, usually the water, and we work backwards to the reaction.": "계가 잃은 에너지 = 주위가 얻은 에너지. 온도계로는 계를 직접 잴 수 없어요. 온도계는 주위(보통 물)를 재고, 거기서 거꾸로 반응을 알아내요.",

    // System, surroundings, heat and temperature > h3
    "Heat is not the same as temperature": "열과 온도는 같지 않아요",

    // System, surroundings, heat and temperature > p
    "<dfn data-def=\"A measure of the average kinetic energy of the particles in a substance. Measured in K or °C.\">Temperature</dfn> is a measure of the average kinetic energy of the particles. It does not depend on how much substance there is. A drop of boiling water and a kettle of boiling water are at the same temperature.": "<dfn data-def=\"물질을 이루는 입자의 평균 운동 에너지를 나타내는 양. 단위는 K 또는 °C.\">온도 <span class=\"en-term\">(temperature)</span></dfn>는 입자의 평균 운동 에너지를 나타내는 양이에요. 물질의 양에는 의존하지 않아요. 끓는 물 한 방울과 주전자 가득 끓는 물은 온도가 같아요.",

    // System, surroundings, heat and temperature > data-def attribute
    "A measure of the average kinetic energy of the particles in a substance. Measured in K or °C.": "물질을 이루는 입자의 평균 운동 에너지를 나타내는 양. 단위는 K 또는 °C.",

    // System, surroundings, heat and temperature > p
    "<dfn data-def=\"Energy transferred from one place to another because of a temperature difference. Measured in J or kJ.\">Heat</dfn> is energy that is transferred because of a temperature difference. It always flows from the hotter object to the colder one. It is measured in joules, and the amount needed depends on how much substance there is.": "<dfn data-def=\"온도 차이 때문에 한 곳에서 다른 곳으로 이동하는 에너지. 단위는 J 또는 kJ.\">열 <span class=\"en-term\">(heat)</span></dfn>은 온도 차이 때문에 이동하는 에너지예요. 항상 뜨거운 물체에서 차가운 물체로 흘러요. 단위는 줄(J)이고, 필요한 열의 양은 물질의 양에 따라 달라져요.",

    // System, surroundings, heat and temperature > data-def attribute
    "Energy transferred from one place to another because of a temperature difference. Measured in J or kJ.": "온도 차이 때문에 한 곳에서 다른 곳으로 이동하는 에너지. 단위는 J 또는 kJ.",

    // System, surroundings, heat and temperature > table > caption
    "Heat and temperature side by side": "열과 온도 비교",

    // System, surroundings, heat and temperature > table > th
    "Heat": "열",

    // System, surroundings, heat and temperature > table > th
    // The standard enthalpy change, ΔH⦵ > table > th
    "Temperature": "온도",

    // System, surroundings, heat and temperature > table > th
    "What it is": "정의",

    // System, surroundings, heat and temperature > table > td
    "Energy transferred because of a temperature difference": "온도 차이 때문에 이동하는 에너지",

    // System, surroundings, heat and temperature > table > td
    "A measure of the average kinetic energy of the particles": "입자의 평균 운동 에너지를 나타내는 양",

    // System, surroundings, heat and temperature > table > th
    "Unit": "단위",

    // System, surroundings, heat and temperature > table > td
    "<span class=\"unit\">J</span> or <span class=\"unit\">kJ</span>": "<span class=\"unit\">J</span> 또는 <span class=\"unit\">kJ</span>",

    // System, surroundings, heat and temperature > table > td
    "<span class=\"unit\">K</span> or °C": "<span class=\"unit\">K</span> 또는 °C",

    // System, surroundings, heat and temperature > table > th
    "Depends on the amount of substance?": "물질의 양에 따라 달라지나요?",

    // System, surroundings, heat and temperature > table > td
    "Yes": "예",

    // System, surroundings, heat and temperature > table > td
    "No": "아니요",

    // System, surroundings, heat and temperature > table > th
    "Measured with": "측정 도구",

    // System, surroundings, heat and temperature > table > td
    "Not measured directly: calculated from a temperature change": "직접 재지 않고 온도 변화로 계산함",

    // System, surroundings, heat and temperature > table > td
    "A thermometer": "온도계",

    // System, surroundings, heat and temperature > p
    "So the same amount of heat raises the temperature of a small sample more than a large one. In the small sample the energy is shared among fewer particles, so each particle, on average, speeds up more.": "그래서 같은 양의 열이라도 적은 시료의 온도는 많은 시료보다 더 많이 올라가요. 적은 시료에서는 에너지를 나눠 갖는 입자가 더 적으므로, 입자 하나하나가 평균적으로 더 빨라져요.",

    // System, surroundings, heat and temperature > widget > data-title attribute
    "Heat versus temperature": "열과 온도",

    // System, surroundings, heat and temperature > widget > figcaption
    "Give two samples of water the same heat and compare their temperature rise. Then switch to “same temperature rise” and compare the heat each one needs. Heat depends on the amount; temperature does not.": "물 시료 두 개에 같은 열을 주고 온도 상승을 비교해 보세요. 그런 다음 ‘같은 온도 상승’으로 바꿔서 각각에 필요한 열을 비교해 보세요. 열은 양에 따라 달라지지만 온도는 그렇지 않아요.",

    // System, surroundings, heat and temperature > common mistake > p
    "“The heat went up” mixes the two ideas. A temperature rises or falls; heat is transferred (it flows in or out). In an answer, say “the temperature of the water increased because heat was transferred to it from the reaction”.": "“열이 올라갔다”는 말은 두 개념을 섞은 표현이에요. 온도는 오르거나 내리고, 열은 이동해요(들어오거나 나가요). 답안에는 “반응에서 물로 열이 이동했기 때문에 물의 온도가 올라갔다”라고 쓰세요.",

    // System, surroundings, heat and temperature > not needed for IB > data-title attribute
    "Met before": "이미 배운 내용",

    // System, surroundings, heat and temperature > not needed for IB > p
    "Temperature as a measure of the average kinetic energy of particles, and converting °C to K, are from Structure 1.1. You do not need a definition of internal energy or any work terms here.": "입자의 평균 운동 에너지를 나타내는 양으로서의 온도와 °C를 K로 바꾸는 방법은 Structure 1.1에서 배웠어요. 여기서는 내부 에너지의 정의나 일(work)과 관련된 용어는 몰라도 돼요.",

    // System, surroundings, heat and temperature > data-title attribute
    "Heat and temperature: quick check": "열과 온도: 간단 확인",

    // Exothermic and endothermic reactions > data-toc attribute
    "Exothermic and endothermic": "발열과 흡열",

    // Exothermic and endothermic reactions > h2
    "Exothermic and endothermic reactions": "발열 반응과 흡열 반응",

    // Exothermic and endothermic reactions > p
    "Reactions are sorted by the direction the energy moves.": "반응은 에너지가 이동하는 방향에 따라 분류해요.",

    // Exothermic and endothermic reactions > p
    "<strong>Exothermic:</strong> energy is transferred <em>from the system to the surroundings</em>. The surroundings warm up, so the thermometer reading <b>rises</b>. Δ<i>H</i> is <b>negative</b>.": "<strong>발열:</strong> 에너지가 <em>계에서 주위로</em> 이동해요. 주위의 온도가 올라가므로 온도계 눈금이 <b>올라가요</b>. Δ<i>H</i>는 <b>음수</b>예요.",

    // Exothermic and endothermic reactions > p
    "<strong>Endothermic:</strong> energy is transferred <em>from the surroundings to the system</em>. The surroundings cool down, so the thermometer reading <b>falls</b>. Δ<i>H</i> is <b>positive</b>.": "<strong>흡열:</strong> 에너지가 <em>주위에서 계로</em> 이동해요. 주위의 온도가 내려가므로 온도계 눈금이 <b>내려가요</b>. Δ<i>H</i>는 <b>양수</b>예요.",

    // Exothermic and endothermic reactions > p
    "The sign of Δ<i>H</i> is written from the point of view of the system. In an exothermic reaction the system loses energy, so its enthalpy change is negative, even though the water gets hotter.": "Δ<i>H</i>의 부호는 계의 관점에서 써요. 발열 반응에서는 계가 에너지를 잃으므로, 물이 뜨거워지더라도 계의 엔탈피 변화는 음수예요.",

    // Exothermic and endothermic reactions > aria-label attribute
    "Two chains of reasoning. Exothermic: energy leaves the system, the surroundings warm up, the thermometer reading rises, delta H is negative. Endothermic: energy enters the system, the surroundings cool down, the thermometer reading falls, delta H is positive.": "두 가지 추론 과정. 발열: 에너지가 계에서 나가고, 주위의 온도가 올라가고, 온도계 눈금이 올라가고, 델타 H는 음수예요. 흡열: 에너지가 계로 들어오고, 주위의 온도가 내려가고, 온도계 눈금이 내려가고, 델타 H는 양수예요.",

    // Exothermic and endothermic reactions > figure label
    "Energy leaves the system": "에너지가 계에서 나감",

    // Exothermic and endothermic reactions > figure label
    "Surroundings warm up": "주위의 온도 상승",

    // Exothermic and endothermic reactions > figure label
    "Thermometer reading rises": "온도계 눈금 상승",

    // Exothermic and endothermic reactions > figure label
    "Energy enters the system": "에너지가 계로 들어옴",

    // Exothermic and endothermic reactions > figure label
    "Surroundings cool down": "주위의 온도 하강",

    // Exothermic and endothermic reactions > figure label
    "Thermometer reading falls": "온도계 눈금 하강",

    // Exothermic and endothermic reactions > figcaption
    "Read down each column. The thermometer is in the surroundings, so its reading tells you which way the energy went. The sign of Δ<i>H</i> is the last step, not the first.": "각 열을 위에서 아래로 읽어 보세요. 온도계는 주위에 있으므로, 눈금을 보면 에너지가 어느 쪽으로 이동했는지 알 수 있어요. Δ<i>H</i>의 부호는 첫 단계가 아니라 마지막 단계예요.",

    // Exothermic and endothermic reactions > table > caption
    "Everyday examples": "일상 속 예",

    // Exothermic and endothermic reactions > table > th
    "Process": "과정",

    // Exothermic and endothermic reactions > table > th
    "Exothermic or endothermic": "발열 또는 흡열",

    // Exothermic and endothermic reactions > table > th
    "What you notice": "관찰되는 현상",

    // Exothermic and endothermic reactions > table > th
    "Burning a fuel (combustion)": "연료 연소(combustion)",

    // Exothermic and endothermic reactions > table > td
    "Heat and light given out": "열과 빛이 나옴",

    // Exothermic and endothermic reactions > table > th
    "Neutralizing an acid with an alkali": "산을 염기로 중화하기",

    // Exothermic and endothermic reactions > table > td
    "Solution warms up": "용액이 따뜻해짐",

    // Exothermic and endothermic reactions > table > th
    "Magnesium or zinc reacting with an acid": "마그네슘이나 아연이 산과 반응하기",

    // Exothermic and endothermic reactions > table > td
    "Tube gets warm, gas given off": "시험관이 따뜻해지고 기체가 발생함",

    // Exothermic and endothermic reactions > table > th
    "Dissolving ammonium nitrate in water": "질산 암모늄을 물에 녹이기",

    // Exothermic and endothermic reactions > table > td
    "Solution gets cold (used in instant cold packs)": "용액이 차가워짐(즉석 냉찜질 팩에 이용)",

    // Exothermic and endothermic reactions > table > th
    "Thermal decomposition of calcium carbonate": "탄산 칼슘의 열분해",

    // Exothermic and endothermic reactions > table > td
    "Needs strong, continuous heating": "강하고 지속적인 가열이 필요함",

    // Exothermic and endothermic reactions > table > th
    "Photosynthesis": "광합성",

    // Exothermic and endothermic reactions > table > td
    "Needs a continuous supply of light energy": "빛에너지를 계속 공급받아야 함",

    // Exothermic and endothermic reactions > table > th
    "Freezing or condensing (physical changes)": "응고 또는 액화(물리 변화)",

    // Exothermic and endothermic reactions > table > td
    "Energy released as particles come closer together": "입자가 서로 가까워지면서 에너지가 방출됨",

    // Exothermic and endothermic reactions > table > th
    "Melting, boiling or evaporating": "융해, 끓음 또는 증발",

    // Exothermic and endothermic reactions > table > td
    "Energy needed to separate particles": "입자를 떼어 놓는 데 에너지가 필요함",

    // Exothermic and endothermic reactions > common mistake > p
    "“An endothermic reaction gives out cold.” Cold is not a thing that moves. In an endothermic reaction the system <em>takes in</em> energy from the surroundings, so the surroundings (the water, the beaker, your hand) lose energy and their temperature falls.": "“흡열 반응은 냉기를 내보낸다.” 냉기는 이동하는 것이 아니에요. 흡열 반응에서는 계가 주위에서 에너지를 <em>흡수하므로</em>, 주위(물, 비커, 손)는 에너지를 잃고 온도가 내려가요.",

    // Exothermic and endothermic reactions > exam tip (shown in English + translation) > p
    "Always write the sign: −57 kJ mol<sup>−1</sup> for exothermic, <b>+</b>26 kJ mol<sup>−1</sup> for endothermic. A correct number with a missing or wrong sign normally loses the final mark. When you explain, name both the direction of energy transfer and what happens to the temperature of the surroundings.": "항상 부호를 쓰세요. 발열이면 −57 kJ mol<sup>−1</sup>, 흡열이면 <b>+</b>26 kJ mol<sup>−1</sup>처럼요. 수치가 맞아도 부호가 빠지거나 틀리면 보통 마지막 점수를 잃어요. 설명할 때는 에너지 이동 방향과 주위의 온도가 어떻게 되는지를 모두 쓰세요.",

    // Exothermic and endothermic reactions > data-title attribute
    "Exothermic and endothermic: quick check": "발열과 흡열: 간단 확인",

    // Energy profiles and relative stability > data-toc attribute
    "Energy profiles": "에너지 도표",

    // Energy profiles and relative stability > h2
    "Energy profiles and relative stability": "에너지 도표와 상대적 안정성",

    // Energy profiles and relative stability > p
    "Whether a reaction is exothermic or endothermic depends on the <b>relative stability</b> of the reactants and the products. Lower potential energy means more stable.": "반응이 발열인지 흡열인지는 반응물과 생성물의 <b>상대적 안정성</b>에 달려 있어요. 퍼텐셜 에너지가 낮을수록 더 안정해요.",

    // Energy profiles and relative stability > li
    "If the products are <b>more stable</b> (lower in energy) than the reactants, the difference in energy is released to the surroundings. The reaction is exothermic.": "생성물이 반응물보다 <b>더 안정하면</b>(에너지가 더 낮으면) 그 에너지 차이만큼이 주위로 방출돼요. 이 반응은 발열 반응이에요.",

    // Energy profiles and relative stability > li
    "If the products are <b>less stable</b> (higher in energy) than the reactants, energy must be absorbed from the surroundings. The reaction is endothermic.": "생성물이 반응물보다 <b>덜 안정하면</b>(에너지가 더 높으면) 주위에서 에너지를 흡수해야 해요. 이 반응은 흡열 반응이에요.",

    // Energy profiles and relative stability > p
    "An <dfn data-def=\"A diagram of potential energy (y-axis) against reaction coordinate (x-axis), showing the energy levels of reactants and products.\">energy profile</dfn> shows this as a picture. Potential energy goes up the y-axis. The x-axis is the <dfn data-def=\"The progress of the reaction from reactants to products. It is not time.\">reaction coordinate</dfn>: the progress from reactants on the left to products on the right. Δ<i>H</i> is the vertical gap between the two levels, drawn as an arrow <em>from</em> the reactants <em>to</em> the products.": "<dfn data-def=\"퍼텐셜 에너지(y축)를 반응 좌표(x축)에 대해 나타내어 반응물과 생성물의 에너지 준위를 보여 주는 도표.\">에너지 도표 <span class=\"en-term\">(energy profile)</span></dfn>는 이것을 그림으로 나타낸 거예요. y축은 퍼텐셜 에너지예요. x축은 <dfn data-def=\"반응물에서 생성물로 반응이 진행되는 정도. 시간이 아니에요.\">반응 좌표 <span class=\"en-term\">(reaction coordinate)</span></dfn>로, 왼쪽의 반응물에서 오른쪽의 생성물까지 진행되는 정도를 나타내요. Δ<i>H</i>는 두 에너지 준위 사이의 수직 간격이고, 반응물<em>에서</em> 생성물<em>로</em> 향하는 화살표로 그려요.",

    // Energy profiles and relative stability > data-def attribute
    "A diagram of potential energy (y-axis) against reaction coordinate (x-axis), showing the energy levels of reactants and products.": "퍼텐셜 에너지(y축)를 반응 좌표(x축)에 대해 나타내어 반응물과 생성물의 에너지 준위를 보여 주는 도표.",

    // Energy profiles and relative stability > data-def attribute
    "The progress of the reaction from reactants to products. It is not time.": "반응물에서 생성물로 반응이 진행되는 정도. 시간이 아니에요.",

    // Energy profiles and relative stability > widget > data-title attribute
    "Energy profile explorer": "에너지 도표 탐색",

    // Energy profiles and relative stability > widget > figcaption
    "Choose a reaction or drag the slider. Watch which way the Δ<i>H</i> arrow points and which level is labelled as more stable. The energy barrier is optional: it belongs to Reactivity 2.2.": "반응을 고르거나 슬라이더를 끌어 보세요. Δ<i>H</i> 화살표가 어느 쪽을 가리키는지, 어느 준위에 ‘더 안정’이라고 적혀 있는지 살펴보세요. 에너지 장벽은 선택 사항이에요. 이는 Reactivity 2.2에서 다뤄요.",

    // Energy profiles and relative stability > aria-label attribute
    "Two energy profiles. Exothermic: products are drawn lower than reactants and the delta H arrow points down from the reactant level to the product level. Endothermic: products are higher than reactants and the arrow points up.": "두 개의 에너지 도표. 발열: 생성물이 반응물보다 아래에 그려지고, 델타 H 화살표는 반응물 준위에서 생성물 준위로 아래를 향해요. 흡열: 생성물이 반응물보다 위에 있고 화살표는 위를 향해요.",

    // Energy profiles and relative stability > figure label
    // widget string (assets/js/widgets-r1-1.js)
    "potential energy": "퍼텐셜 에너지",

    // Energy profiles and relative stability > figure label
    // widget string (assets/js/widgets-r1-1.js)
    "reaction coordinate": "반응 좌표",

    // Energy profiles and relative stability > figure label
    // widget string (assets/js/widgets-r1-1.js)
    "reactants": "반응물",

    // Energy profiles and relative stability > figure label
    // widget string (assets/js/widgets-r1-1.js)
    "products": "생성물",

    // Energy profiles and relative stability > figure label
    "negative": "음수",

    // Energy profiles and relative stability > figure label
    "lower energy,": "에너지 낮음,",

    // Energy profiles and relative stability > figure label
    "more stable": "더 안정",

    // Energy profiles and relative stability > figure label
    "positive": "양수",

    // Energy profiles and relative stability > figcaption
    "Δ<i>H</i> is the vertical gap between the two levels, drawn from reactants to products. Lower energy means more stable: the products are the more stable side in the exothermic reaction, the reactants in the endothermic one.": "Δ<i>H</i>는 반응물에서 생성물 쪽으로 그린 두 준위 사이의 수직 간격이에요. 에너지가 낮을수록 더 안정해요. 발열 반응에서는 생성물이, 흡열 반응에서는 반응물이 더 안정한 쪽이에요.",

    // Energy profiles and relative stability > h3
    "How to sketch an energy profile": "에너지 도표 그리는 방법",

    // Energy profiles and relative stability > li
    "Draw and label the axes: potential energy (y) and reaction coordinate (x). Do not use “time” on the x-axis.": "축을 그리고 이름을 써요. y축은 퍼텐셜 에너지, x축은 반응 좌표예요. x축에 ‘시간’을 쓰면 안 돼요.",

    // Energy profiles and relative stability > li
    "Draw a short horizontal line for the reactants on the left. Label it with the formulas, or “reactants”.": "왼쪽에 반응물을 나타내는 짧은 가로선을 그려요. 화학식이나 “반응물”이라고 써 넣어요.",

    // Energy profiles and relative stability > li
    "Draw the products on the right: <em>lower</em> for exothermic, <em>higher</em> for endothermic.": "오른쪽에 생성물을 그려요. 발열이면 <em>더 낮게</em>, 흡열이면 <em>더 높게</em> 그려요.",

    // Energy profiles and relative stability > li
    "Draw a vertical arrow from the reactant level to the product level. Label it Δ<i>H</i> with its sign and value if you know it.": "반응물 준위에서 생성물 준위로 세로 화살표를 그려요. 화살표에 Δ<i>H</i>와 그 부호를 쓰고, 값을 알면 함께 써요.",

    // Energy profiles and relative stability > common mistake > p
    "Two common slips on a sketch: drawing the products <em>above</em> the reactants for an exothermic reaction, and starting the Δ<i>H</i> arrow at the top of the hump. Δ<i>H</i> only compares the reactants with the products, so the arrow goes from one level to the other.": "그림에서 자주 하는 실수가 두 가지 있어요. 발열 반응인데 생성물을 반응물보다 <em>위에</em> 그리는 것, 그리고 Δ<i>H</i> 화살표를 봉우리 꼭대기에서 시작하는 것이에요. Δ<i>H</i>는 반응물과 생성물만 비교하므로, 화살표는 한 준위에서 다른 준위로 향해야 해요.",

    // Energy profiles and relative stability > not needed for IB > data-title attribute
    "Comes later": "나중에 배워요",

    // Energy profiles and relative stability > not needed for IB > p
    "You will often see a hump between the two levels. Its height, the activation energy, the transition state and the effect of a catalyst are Reactivity 2.2. In this topic you only need the relative positions of the reactants and products and the Δ<i>H</i> arrow. A hump is not wrong on your sketch, but it is not what is being tested here.": "두 준위 사이에 봉우리가 있는 그림을 자주 보게 될 거예요. 봉우리의 높이인 활성화 에너지, 전이 상태, 촉매의 효과는 Reactivity 2.2의 내용이에요. 이 단원에서는 반응물과 생성물의 상대적 위치와 Δ<i>H</i> 화살표만 알면 돼요. 그림에 봉우리를 그려도 틀린 것은 아니지만, 여기서 평가하는 내용은 아니에요.",

    // Energy profiles and relative stability > h3
    "Stability is not the same as speed": "안정성은 속도와 같지 않아요",

    // Energy profiles and relative stability > p
    "Graphite and diamond are both pure carbon. Changing graphite into diamond is endothermic (about +1.9 kJ mol<sup>−1</sup>), so graphite is the more stable form. Diamonds still do not turn into graphite on a shelf, because that change is far too slow. “More stable” in this topic means lower in energy. How fast a reaction goes is a separate question, answered in Reactivity 2.2.": "흑연과 다이아몬드는 둘 다 순수한 탄소예요. 흑연이 다이아몬드로 바뀌는 변화는 흡열(약 +1.9 kJ mol<sup>−1</sup>)이므로, 흑연이 더 안정한 형태예요. 그래도 다이아몬드가 선반 위에서 흑연으로 변하지는 않는데, 그 변화가 너무나 느리기 때문이에요. 이 단원에서 ‘더 안정하다’는 말은 에너지가 더 낮다는 뜻이에요. 반응이 얼마나 빠른지는 별개의 문제이고, Reactivity 2.2에서 다뤄요.",

    // Energy profiles and relative stability > data-title attribute
    "Energy profiles: quick check": "에너지 도표: 간단 확인",

    // The standard enthalpy change, ΔH⦵ > data-toc attribute
    "Standard enthalpy change": "표준 엔탈피 변화",

    // The standard enthalpy change, ΔH⦵ > h2
    "The standard enthalpy change, Δ<i>H</i><sup>⦵</sup>": "표준 엔탈피 변화, Δ<i>H</i><sup>⦵</sup>",

    // The standard enthalpy change, ΔH⦵ > p
    "Most reactions in a school laboratory happen in open containers, at the constant pressure of the air. The heat transferred at constant pressure is called the <dfn data-def=\"The heat transferred between a system and its surroundings at constant pressure. Symbol ΔH.\">enthalpy change</dfn>, Δ<i>H</i>.": "학교 실험실의 반응은 대부분 공기의 압력, 즉 일정한 압력에서 열린 용기 속에서 일어나요. 일정한 압력에서 이동하는 열을 <dfn data-def=\"일정한 압력에서 계와 주위 사이에 이동하는 열. 기호는 ΔH.\">엔탈피 변화 <span class=\"en-term\">(enthalpy change)</span></dfn> Δ<i>H</i>라고 해요.",

    // The standard enthalpy change, ΔH⦵ > data-def attribute
    "The heat transferred between a system and its surroundings at constant pressure. Symbol ΔH.": "일정한 압력에서 계와 주위 사이에 이동하는 열. 기호는 ΔH.",

    // The standard enthalpy change, ΔH⦵ > p
    "The value of Δ<i>H</i> changes a little with temperature, pressure and the states of the substances. So that values can be compared, they are quoted under agreed standard conditions. The <dfn data-def=\"The heat transferred at constant pressure under standard conditions and states. Unit kJ mol-1.\">standard enthalpy change</dfn>, Δ<i>H</i><sup>⦵</sup> (said “delta H standard”), is the heat transferred at constant pressure under standard conditions and states.": "Δ<i>H</i> 값은 온도, 압력, 물질의 상태에 따라 조금씩 달라져요. 그래서 값을 비교할 수 있도록 약속한 표준 조건에서의 값을 써요. <dfn data-def=\"표준 조건과 표준 상태에서 일정한 압력으로 이동하는 열. 단위는 kJ mol-1.\">표준 엔탈피 변화 <span class=\"en-term\">(standard enthalpy change)</span></dfn> Δ<i>H</i><sup>⦵</sup>(“델타 H 표준”이라고 읽어요)는 표준 조건과 표준 상태에서 일정한 압력으로 이동하는 열이에요.",

    // The standard enthalpy change, ΔH⦵ > data-def attribute
    "The heat transferred at constant pressure under standard conditions and states. Unit kJ mol-1.": "표준 조건과 표준 상태에서 일정한 압력으로 이동하는 열. 단위는 kJ mol-1.",

    // The standard enthalpy change, ΔH⦵ > table > caption
    "Standard conditions": "표준 조건",

    // The standard enthalpy change, ΔH⦵ > table > th
    "Quantity": "양",

    // The standard enthalpy change, ΔH⦵ > table > th
    "Standard value": "표준값",

    // The standard enthalpy change, ΔH⦵ > table > th
    "Pressure": "압력",

    // The standard enthalpy change, ΔH⦵ > table > td
    "<span class=\"mono\">100 kPa</span>": "<span class=\"mono\">100 kPa</span>",

    // The standard enthalpy change, ΔH⦵ > table > td
    "<span class=\"mono\">298 K</span> (25 °C). Values are quoted at this temperature.": "<span class=\"mono\">298 K</span>(25 °C). 값은 이 온도에서 나타내요.",

    // The standard enthalpy change, ΔH⦵ > table > th
    "Solutions": "용액",

    // The standard enthalpy change, ΔH⦵ > table > td
    "Concentration of <span class=\"mono\">1 mol dm<sup>−3</sup></span>": "농도 <span class=\"mono\">1 mol dm<sup>−3</sup></span>",

    // The standard enthalpy change, ΔH⦵ > table > th
    "Substances": "물질",

    // The standard enthalpy change, ΔH⦵ > table > td
    "In their standard states: the physical state they are in at 100 kPa and 298 K": "표준 상태: 100 kPa, 298 K에서 물질이 가진 물리적 상태",

    // The standard enthalpy change, ΔH⦵ > common mistake > p
    "Older books use 101.3 kPa (1 atm) as standard pressure. The IB data booklet uses <b>100 kPa</b>. Also do not mix up standard conditions (298 K) with STP for gas volumes (273 K).": "오래된 책에서는 표준 압력으로 101.3 kPa(1 atm)을 쓰기도 해요. IB 데이터 부클릿은 <b>100 kPa</b>을 써요. 또 표준 조건(298 K)을 기체 부피를 구할 때 쓰는 STP(273 K)와 혼동하지 마세요.",

    // The standard enthalpy change, ΔH⦵ > h3
    "Units and thermochemical equations": "단위와 열화학 반응식",

    // The standard enthalpy change, ΔH⦵ > p
    "Δ<i>H</i> is given in <span class=\"unit\">kJ mol-1</span>: kilojoules per mole of reaction, for the amounts in the equation as written. An equation with its Δ<i>H</i> and state symbols is a <dfn data-def=\"A balanced equation with state symbols and the enthalpy change for the amounts shown.\">thermochemical equation</dfn>:": "Δ<i>H</i>는 <span class=\"unit\">kJ mol-1</span>로 나타내요. 쓰여 있는 반응식의 양을 기준으로 한 반응 1 mol당 킬로줄이에요. Δ<i>H</i>와 상태 기호가 함께 적힌 반응식을 <dfn data-def=\"상태 기호가 있는 균형 반응식에 그 양에 해당하는 엔탈피 변화를 덧붙인 것.\">열화학 반응식 <span class=\"en-term\">(thermochemical equation)</span></dfn>이라고 해요.",

    // The standard enthalpy change, ΔH⦵ > data-def attribute
    "A balanced equation with state symbols and the enthalpy change for the amounts shown.": "상태 기호가 있는 균형 반응식에 그 양에 해당하는 엔탈피 변화를 덧붙인 것.",

    // The standard enthalpy change, ΔH⦵ > p
    "<span class=\"chem\">H+(aq) + OH-(aq) -&gt; H2O(l)</span> &nbsp; <span class=\"nowrap\">Δ<i>H</i> ≈ −57 kJ mol<sup>−1</sup></span>": "<span class=\"chem\">H+(aq) + OH-(aq) -&gt; H2O(l)</span> &nbsp; <span class=\"nowrap\">Δ<i>H</i> ≈ −57 kJ mol<sup>−1</sup></span>",

    // The standard enthalpy change, ΔH⦵ > p
    "This says that 57 kJ is released for every mole of water formed. State symbols matter, because changing a state (for example forming steam instead of liquid water) changes the energy.": "이 식은 물 1 mol이 생성될 때마다 57 kJ이 방출된다는 뜻이에요. 상태 기호는 중요해요. 상태가 바뀌면(예를 들어 액체 물 대신 수증기가 생성되면) 에너지가 달라지기 때문이에요.",

    // The standard enthalpy change, ΔH⦵ > aria-label attribute
    "The thermochemical equation H plus aq plus OH minus aq gives H2O liquid with delta H standard equal to minus 57 kilojoules per mole, annotated: state symbols matter, amounts as written, per mole of reaction, and the standard symbol means 100 kilopascals, 298 kelvin and 1 mole per cubic decimetre.": "열화학 반응식 H 플러스 aq 더하기 OH 마이너스 aq 는 H2O 액체를 생성하고 델타 H 표준은 마이너스 57 킬로줄 매 몰이에요. 주석: 상태 기호가 중요하고, 양은 쓰인 그대로이며, 반응 1 mol당이고, 표준 기호는 100 킬로파스칼, 298 켈빈, 세제곱 데시미터당 1 몰을 뜻해요.",

    // The standard enthalpy change, ΔH⦵ > figure label
    "state symbols:": "상태 기호:",

    // The standard enthalpy change, ΔH⦵ > figure label
    "(aq) and (l) matter": "(aq)와 (l)이 중요",

    // The standard enthalpy change, ΔH⦵ > figure label
    "amounts as written:": "쓰인 그대로의 양:",

    // The standard enthalpy change, ΔH⦵ > figure label
    "1 mol of water formed": "물 1 mol 생성",

    // The standard enthalpy change, ΔH⦵ > figure label
    "per mole of reaction": "반응 1 mol당",

    // The standard enthalpy change, ΔH⦵ > figure label
    "⦵ means standard: 100 kPa, 298 K, solutions at 1 mol dm⁻³,": "⦵ 표준: 100 kPa, 298 K, 용액 1 mol dm⁻³,",

    // The standard enthalpy change, ΔH⦵ > figure label
    "substances in their standard states": "물질은 표준 상태",

    // The standard enthalpy change, ΔH⦵ > figcaption
    "What a standard enthalpy change tells you. Δ<i>H</i> goes with the equation exactly as it is written, so changing a coefficient or a state symbol changes the number.": "표준 엔탈피 변화가 알려 주는 것. Δ<i>H</i>는 쓰인 반응식 그대로에 대응하는 값이므로, 계수나 상태 기호를 바꾸면 수치도 달라져요.",

    // The standard enthalpy change, ΔH⦵ > exam tip (shown in English + translation) > p
    "Energy for one experiment is in <span class=\"unit\">kJ</span>; an enthalpy change is in <span class=\"unit\">kJ mol-1</span>. Giving Δ<i>H</i> without “per mole” is a real error, not a style point.": "실험 한 번의 에너지는 <span class=\"unit\">kJ</span>로, 엔탈피 변화는 <span class=\"unit\">kJ mol-1</span>로 나타내요. “몰당”을 빼고 Δ<i>H</i>만 쓰는 것은 형식의 문제가 아니라 실제로 틀린 답이에요.",

    // The standard enthalpy change, ΔH⦵ > data-title attribute
    "Standard enthalpy change: quick check": "표준 엔탈피 변화: 간단 확인",

    // Calorimetry: ΔH from a temperature change > data-toc attribute
    "Calorimetry": "열량 측정",

    // Calorimetry: ΔH from a temperature change > h2
    "Calorimetry: Δ<i>H</i> from a temperature change": "열량 측정: 온도 변화로 구하는 Δ<i>H</i>",

    // Calorimetry: ΔH from a temperature change > p
    "The guide says that Δ<i>H</i><sup>⦵</sup> can be determined from the change in temperature of a pure substance. In practice that substance is water, or a dilute solution that behaves like water. You carry out the reaction so that its energy goes into a known mass of water, measure the temperature change, and work back to the reaction. This is <dfn data-def=\"Measuring the heat transferred in a reaction from the temperature change of a known mass of water or solution.\">calorimetry</dfn>.": "가이드에 따르면 Δ<i>H</i><sup>⦵</sup>은 순물질의 온도 변화로 구할 수 있어요. 실제로 그 물질은 물이거나, 물처럼 행동하는 묽은 용액이에요. 반응의 에너지가 질량을 아는 물로 들어가도록 반응을 진행하고, 온도 변화를 측정한 뒤 거꾸로 반응의 값을 구해요. 이것이 <dfn data-def=\"질량을 아는 물이나 용액의 온도 변화로 반응에서 이동한 열을 측정하는 것.\">열량 측정 <span class=\"en-term\">(calorimetry)</span></dfn>이에요.",

    // Calorimetry: ΔH from a temperature change > data-def attribute
    "Measuring the heat transferred in a reaction from the temperature change of a known mass of water or solution.": "질량을 아는 물이나 용액의 온도 변화로 반응에서 이동한 열을 측정하는 것.",

    // Calorimetry: ΔH from a temperature change > aria-label attribute
    "Two pieces of calorimetry apparatus. Left, a coffee-cup calorimeter: an insulated cup holding solution, with a lid, a thermometer and a stirrer. Right, a spirit burner heating water in a metal can with a thermometer in the water; the burner is weighed before and after.": "열량 측정 장치 두 가지. 왼쪽은 커피컵 열량계로, 단열된 컵에 용액이 들어 있고 뚜껑, 온도계, 젓개가 있어요. 오른쪽은 금속 캔 속의 물을 가열하는 알코올램프로, 물에 온도계가 꽂혀 있고 램프는 가열 전후에 질량을 재요.",

    // Calorimetry: ΔH from a temperature change > figure label
    // Heat loss, the cooling-curve correction and evaluation > widget > data-title attribute
    "Coffee-cup calorimeter": "커피컵 열량계",

    // Calorimetry: ΔH from a temperature change > figure label
    // Heat loss, the cooling-curve correction and evaluation > figure label
    "thermometer": "온도계",

    // Calorimetry: ΔH from a temperature change > figure label
    "stirrer": "젓개",

    // Calorimetry: ΔH from a temperature change > figure label
    "lid": "뚜껑",

    // Calorimetry: ΔH from a temperature change > figure label
    "solution": "용액",

    // Calorimetry: ΔH from a temperature change > figure label
    "insulated cup": "단열 컵",

    // Calorimetry: ΔH from a temperature change > figure label
    "Spirit burner and can": "알코올램프와 캔",

    // Calorimetry: ΔH from a temperature change > figure label
    // Heat loss, the cooling-curve correction and evaluation > figure label
    "metal can": "금속 캔",

    // Calorimetry: ΔH from a temperature change > figure label
    // Heat loss, the cooling-curve correction and evaluation > figure label
    "water": "물",

    // Calorimetry: ΔH from a temperature change > figure label
    // Heat loss, the cooling-curve correction and evaluation > figure label
    "flame": "불꽃",

    // Calorimetry: ΔH from a temperature change > figure label
    "ethanol": "ethanol",

    // Calorimetry: ΔH from a temperature change > figure label
    "weigh before": "연소 전과",

    // Calorimetry: ΔH from a temperature change > figure label
    "and after": "후에 질량 측정",

    // Calorimetry: ΔH from a temperature change > figcaption
    "Left: for reactions in solution, the temperature rise is measured in the solution itself. Right: for a fuel, the burner heats a known mass of water and the fuel burned is found from the loss in mass.": "왼쪽: 용액 속 반응에서는 용액 자체의 온도 상승을 재요. 오른쪽: 연료의 경우 램프로 질량을 아는 물을 가열하고, 연소한 연료의 양은 질량 감소로 구해요.",

    // Calorimetry: ΔH from a temperature change > h3
    "Two equations, two steps": "식 두 개, 단계 두 개",

    // Calorimetry: ΔH from a temperature change > p
    "Step 1: the heat gained by the water.": "1단계: 물이 얻은 열.",

    // Calorimetry: ΔH from a temperature change > equation > dd
    "heat transferred to the water <span class=\"unit\">J</span>": "물에 이동한 열 <span class=\"unit\">J</span>",

    // Calorimetry: ΔH from a temperature change > equation > dd
    "mass of the water or solution that changes temperature <span class=\"unit\">g</span>": "온도가 변하는 물 또는 용액의 질량 <span class=\"unit\">g</span>",

    // Calorimetry: ΔH from a temperature change > equation > dd
    "specific heat capacity of water, 4.18 <span class=\"unit\">J g-1 K-1</span>": "물의 비열, 4.18 <span class=\"unit\">J g-1 K-1</span>",

    // Calorimetry: ΔH from a temperature change > equation > dd
    "temperature change, final − initial <span class=\"unit\">K</span>": "온도 변화, 나중 − 처음 <span class=\"unit\">K</span>",

    // Calorimetry: ΔH from a temperature change > p
    "Step 2: the enthalpy change per mole of reaction.": "2단계: 반응 1 mol당 엔탈피 변화.",

    // Calorimetry: ΔH from a temperature change > equation > dd
    "enthalpy change of the reaction <span class=\"unit\">kJ mol-1</span>": "반응의 엔탈피 변화 <span class=\"unit\">kJ mol-1</span>",

    // Calorimetry: ΔH from a temperature change > equation > dd
    "heat from step 1, converted to <span class=\"unit\">kJ</span>": "1단계에서 구한 열을 <span class=\"unit\">kJ</span>로 환산한 값",

    // Calorimetry: ΔH from a temperature change > equation > dd
    "amount of the substance that reacts completely (the limiting reactant), or of the fuel burned <span class=\"unit\">mol</span>": "완전히 반응하는 물질(한계 반응물)이나 연소한 연료의 양 <span class=\"unit\">mol</span>",

    // Calorimetry: ΔH from a temperature change > p
    "The minus sign is there because <i>Q</i> is the heat gained by the <em>surroundings</em>, and Δ<i>H</i> is about the <em>system</em>. If the water warms up, Δ<i>T</i> and <i>Q</i> are positive, so Δ<i>H</i> comes out negative: exothermic. If the water cools, Δ<i>T</i> and <i>Q</i> are negative, so Δ<i>H</i> is positive: endothermic.": "마이너스 부호가 붙는 이유는 <i>Q</i>가 <em>주위</em>가 얻은 열이고 Δ<i>H</i>는 <em>계</em>에 관한 값이기 때문이에요. 물의 온도가 올라가면 Δ<i>T</i>와 <i>Q</i>는 양수이므로 Δ<i>H</i>는 음수, 즉 발열이에요. 물의 온도가 내려가면 Δ<i>T</i>와 <i>Q</i>는 음수이므로 Δ<i>H</i>는 양수, 즉 흡열이에요.",

    // Calorimetry: ΔH from a temperature change > data booklet note > p
    "The equation <i>Q</i> = <i>mc</i>Δ<i>T</i> and the specific heat capacity of water, <span class=\"mono\">4.18 J g<sup>−1</sup> K<sup>−1</sup></span>, are in the data booklet. Use 4.18, not 4.184. Δ<i>H</i> = −<i>Q</i>/<i>n</i> is named in the guide’s learning outcome, and it is not confirmed as printed in the booklet, so learn it.": "<i>Q</i> = <i>mc</i>Δ<i>T</i>와 물의 비열 <span class=\"mono\">4.18 J g<sup>−1</sup> K<sup>−1</sup></span>은 데이터 부클릿에 있어요. 4.184가 아니라 4.18을 쓰세요. Δ<i>H</i> = −<i>Q</i>/<i>n</i>은 가이드의 학습 성과에 이름이 나오지만 부클릿에 실려 있다고 확인되지 않았으므로 외워 두세요.",

    // Calorimetry: ΔH from a temperature change > key idea > p
    "A temperature <em>change</em> is the same number in K and in °C. A rise from 20.0 °C to 30.0 °C is a rise of 10.0 K. Never add 273 to Δ<i>T</i>.": "온도 <em>변화</em>는 K로 나타내든 °C로 나타내든 수치가 같아요. 20.0 °C에서 30.0 °C로 오르면 10.0 K 오른 거예요. Δ<i>T</i>에 273을 더하면 안 돼요.",

    // Calorimetry: ΔH from a temperature change > h3
    "What goes into <i>m</i> and <i>n</i>": "<i>m</i>과 <i>n</i>에 넣는 값",

    // Calorimetry: ΔH from a temperature change > li
    "<b><i>m</i> is the mass of the liquid that is heated</b>: the water in the can for a fuel, or the whole solution in the cup. Mixing 25.0 cm<sup>3</sup> with 25.0 cm<sup>3</sup> gives 50.0 g of solution. It is not the mass of the fuel, and it is not the mass of one solution only.": "<b><i>m</i>은 가열되는 액체의 질량</b>이에요. 연료라면 캔 속의 물, 용액이라면 컵 속의 용액 전체예요. 25.0 cm<sup>3</sup>와 25.0 cm<sup>3</sup>를 섞으면 용액 50.0 g이에요. 연료의 질량이 아니고, 한쪽 용액만의 질량도 아니에요.",

    // Calorimetry: ΔH from a temperature change > li
    "<b><i>n</i> is the amount that reacts completely.</b> For a fuel, it is the mass burned (mass before − mass after) divided by its molar mass. For solutions, it is the limiting reactant, not the one in excess.": "<b><i>n</i>은 완전히 반응하는 양</b>이에요. 연료라면 연소한 질량(처음 질량 − 나중 질량)을 몰 질량으로 나눈 값이에요. 용액이라면 과량으로 넣은 물질이 아니라 한계 반응물의 양이에요.",

    // Calorimetry: ΔH from a temperature change > table > caption
    "Standard assumptions in solution calorimetry": "용액 열량 측정의 표준 가정",

    // Calorimetry: ΔH from a temperature change > table > th
    "Assumption": "가정",

    // Calorimetry: ΔH from a temperature change > table > th
    "Why it is needed": "필요한 이유",

    // Calorimetry: ΔH from a temperature change > table > th
    "Density of the solution is 1.00 g cm<sup>−3</sup>": "용액의 밀도는 1.00 g cm<sup>−3</sup>",

    // Calorimetry: ΔH from a temperature change > table > td
    "Turns a volume in cm<sup>3</sup> into a mass in g": "cm<sup>3</sup> 단위의 부피를 g 단위의 질량으로 바꿀 수 있음",

    // Calorimetry: ΔH from a temperature change > table > th
    "Specific heat capacity of the solution = that of water": "용액의 비열 = 물의 비열",

    // Calorimetry: ΔH from a temperature change > table > td
    "Lets you use 4.18 J g<sup>−1</sup> K<sup>−1</sup>": "4.18 J g<sup>−1</sup> K<sup>−1</sup>을 쓸 수 있음",

    // Calorimetry: ΔH from a temperature change > table > th
    "All the heat goes into (or comes from) the solution": "열이 모두 용액으로 들어가거나(또는 용액에서 나오거나) 함",

    // Calorimetry: ΔH from a temperature change > table > td
    "Ignores the cup, the thermometer and any heat lost to the air": "컵, 온도계, 공기로 빠져나가는 열은 무시함",

    // Calorimetry: ΔH from a temperature change > table > th
    "The reaction is complete": "반응이 완결됨",

    // Calorimetry: ΔH from a temperature change > table > td
    "So <i>n</i> is the full amount of the limiting reactant": "그래서 <i>n</i>이 한계 반응물의 전체 양이 됨",

    // Calorimetry: ΔH from a temperature change > aria-label attribute
    "Flow chart of the calorimetry calculation. The mass heated, the temperature change and the specific heat capacity give Q equals m c delta T. The amount in moles of the limiting reactant or fuel burned is divided into minus Q to give delta H.": "열량 측정 계산의 순서도. 가열되는 질량, 온도 변화, 비열로부터 Q는 m c 델타 T가 돼요. 한계 반응물 또는 연소한 연료의 몰 수로 마이너스 Q를 나누면 델타 H가 나와요.",

    // Calorimetry: ΔH from a temperature change > figure label
    "mass heated": "가열되는 질량",

    // Calorimetry: ΔH from a temperature change > figure label
    "final − initial": "나중 − 처음",

    // Calorimetry: ΔH from a temperature change > figure label
    "Q = mcΔT": "Q = mcΔT",

    // Calorimetry: ΔH from a temperature change > figure label
    "joules, then ÷ 1000 for kJ": "줄(J), 그다음 ÷ 1000으로 kJ",

    // Calorimetry: ΔH from a temperature change > figure label
    "n / mol": "n / mol",

    // Calorimetry: ΔH from a temperature change > figure label
    "limiting reactant": "한계 반응물",

    // Calorimetry: ΔH from a temperature change > figure label
    "kJ mol⁻¹, with its sign": "kJ mol⁻¹, 부호 포함",

    // Calorimetry: ΔH from a temperature change > figure label
    "Temperature rises: Q is positive, so ΔH is negative.": "온도 상승: Q는 양수, 따라서 ΔH는 음수.",

    // Calorimetry: ΔH from a temperature change > figure label
    "Temperature falls: Q is negative, so ΔH is positive.": "온도 하강: Q는 음수, 따라서 ΔH는 양수.",

    // Calorimetry: ΔH from a temperature change > figcaption
    "The two equations as a route map. Every line of working in a calorimetry question fills one of these boxes.": "두 식을 길 안내 지도처럼 나타낸 거예요. 열량 측정 문제에서 쓰는 모든 풀이 과정은 이 칸 중 하나를 채워요.",

    // Calorimetry: ΔH from a temperature change > worked example > h3
    "Enthalpy change of neutralization": "중화의 엔탈피 변화",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "40.0 cm<sup>3</sup> of 1.50 mol dm<sup>−3</sup> nitric acid is added to 40.0 cm<sup>3</sup> of 1.50 mol dm<sup>−3</sup> potassium hydroxide in a polystyrene cup. The temperature rises by 10.1 °C.": "1.50 mol dm<sup>−3</sup> 질산 40.0 cm<sup>3</sup>를 폴리스타이렌 컵에 든 1.50 mol dm<sup>−3</sup> 수산화 칼륨 40.0 cm<sup>3</sup>에 넣었어요. 온도가 10.1 °C 올랐어요.",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "<span class=\"chem\">HNO3(aq) + KOH(aq) -&gt; KNO3(aq) + H2O(l)</span>": "<span class=\"chem\">HNO3(aq) + KOH(aq) -&gt; KNO3(aq) + H2O(l)</span>",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "Calculate the enthalpy change of reaction, in kJ mol<sup>−1</sup>. Assume the solution has a density of 1.00 g cm<sup>−3</sup> and the specific heat capacity of water.": "반응의 엔탈피 변화를 kJ mol<sup>−1</sup> 단위로 계산하시오. 용액의 밀도는 1.00 g cm<sup>−3</sup>이고 비열은 물과 같다고 가정해요.",

    // Calorimetry: ΔH from a temperature change > worked example > data-title attribute
    "Find the mass that is heated": "가열되는 질량 구하기",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "Both solutions end up in the cup, so the whole 80.0 cm<sup>3</sup> warms up.": "두 용액이 모두 컵에 들어가므로 80.0 cm<sup>3</sup> 전체의 온도가 올라가요.",

    // Calorimetry: ΔH from a temperature change > worked example > data-title attribute
    "Calculate Q": "Q 계산하기",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "A rise of 10.1 °C is a rise of 10.1 K.": "10.1 °C 상승은 10.1 K 상승이에요.",

    // Calorimetry: ΔH from a temperature change > worked example > data-title attribute
    "Find the amount that reacts": "반응하는 양 구하기",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "The acid and the alkali react 1 : 1 and are present in equal amounts, so 0.0600 mol of water forms.": "산과 염기는 1 : 1로 반응하고 양이 같으므로, 물 0.0600 mol이 생성돼요.",

    // Calorimetry: ΔH from a temperature change > worked example > data-title attribute
    "Divide and add the sign": "나누고 부호 붙이기",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "The water warmed up, so the reaction is exothermic and Δ<i>H</i> is negative.": "물의 온도가 올랐으므로 발열 반응이고 Δ<i>H</i>는 음수예요.",

    // Calorimetry: ΔH from a temperature change > worked example > data-title attribute
    "Round to the data": "자료에 맞춰 반올림하기",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "The data have 3 significant figures.": "자료의 유효 숫자는 3자리예요.",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "−56.3 kJ mol<sup>−1</sup>": "−56.3 kJ mol<sup>−1</sup>",

    // Calorimetry: ΔH from a temperature change > try it > p
    "Excess zinc powder is added to 50.0 cm<sup>3</sup> of 0.200 mol dm<sup>−3</sup> copper(II) sulfate solution. The highest temperature, corrected for heat loss, is 9.8 °C above the starting temperature. <span class=\"chem\">Zn(s) + CuSO4(aq) -&gt; ZnSO4(aq) + Cu(s)</span>. Calculate Δ<i>H</i>, in kJ mol<sup>−1</sup>.": "과량의 아연 가루를 0.200 mol dm<sup>−3</sup> 황산 구리(II) 용액 50.0 cm<sup>3</sup>에 넣어요. 열 손실을 보정한 최고 온도는 처음 온도보다 9.8 °C 높아요. <span class=\"chem\">Zn(s) + CuSO4(aq) -&gt; ZnSO4(aq) + Cu(s)</span>. Δ<i>H</i>를 kJ mol<sup>−1</sup> 단위로 계산하시오.",

    // Calorimetry: ΔH from a temperature change > try it > li
    "The solution is 50.0 cm<sup>3</sup>, so <i>m</i> = 50.0 g. The zinc is in excess, so the copper(II) sulfate is the limiting reactant.": "용액이 50.0 cm<sup>3</sup>이므로 <i>m</i> = 50.0 g이에요. 아연이 과량이므로 황산 구리(II)가 한계 반응물이에요.",

    // Calorimetry: ΔH from a temperature change > try it > li
    "<i>Q</i> = 50.0 × 4.18 × 9.8 J. <i>n</i> = 0.200 × 0.0500 mol. Then Δ<i>H</i> = −<i>Q</i>/<i>n</i>, with <i>Q</i> in kJ.": "<i>Q</i> = 50.0 × 4.18 × 9.8 J. <i>n</i> = 0.200 × 0.0500 mol. 그다음 Δ<i>H</i> = −<i>Q</i>/<i>n</i>을 계산하고, 이때 <i>Q</i>는 kJ 단위로 써요.",

    // Calorimetry: ΔH from a temperature change > try it > p
    "<strong>−205 kJ mol<sup>−1</sup></strong>. The sign is negative because the solution warmed up.": "<strong>−205 kJ mol<sup>−1</sup></strong>. 용액의 온도가 올랐으므로 부호는 음수예요.",

    // Calorimetry: ΔH from a temperature change > h3
    "Combustion of a fuel": "연료의 연소",

    // Calorimetry: ΔH from a temperature change > p
    "To measure the enthalpy change of combustion of a liquid fuel, a spirit burner heats water in a metal can. You weigh the burner before and after, and record the temperature rise of the water.": "액체 연료의 연소 엔탈피 변화를 측정하려면, 알코올램프로 금속 캔 속의 물을 가열해요. 램프의 질량을 가열 전후에 재고, 물의 온도 상승을 기록해요.",

    // Calorimetry: ΔH from a temperature change > worked example > data-kicker attribute
    "Worked example 2": "예제 2",

    // Calorimetry: ΔH from a temperature change > worked example > h3
    "Enthalpy change of combustion of ethanol": "ethanol의 연소 엔탈피 변화",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "A spirit burner containing ethanol, <span class=\"chem\">C2H5OH</span>, heats 150.0 g of water. The burner loses 0.690 g and the water temperature rises by 21.4 °C. Calculate the enthalpy change of combustion of ethanol from these data.": "ethanol, <span class=\"chem\">C2H5OH</span>이 든 알코올램프로 물 150.0 g을 가열해요. 램프의 질량이 0.690 g 줄고 물의 온도가 21.4 °C 올랐어요. 이 자료로 ethanol의 연소 엔탈피 변화를 계산하시오.",

    // Calorimetry: ΔH from a temperature change > worked example > data-title attribute
    "Calculate Q for the water": "물의 Q 계산하기",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "<i>m</i> is the water, not the ethanol.": "<i>m</i>은 물의 질량이지, ethanol의 질량이 아니에요.",

    // Calorimetry: ΔH from a temperature change > worked example > data-title attribute
    "Find the amount of ethanol burned": "연소한 ethanol의 양 구하기",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "This time <i>n</i> comes from the mass of fuel used. <i>M</i>(C<sub>2</sub>H<sub>5</sub>OH) = 2(12.01) + 6(1.01) + 16.00 = 46.08 g mol<sup>−1</sup>.": "이번에는 <i>n</i>을 사용한 연료의 질량에서 구해요. <i>M</i>(C<sub>2</sub>H<sub>5</sub>OH) = 2(12.01) + 6(1.01) + 16.00 = 46.08 g mol<sup>−1</sup>.",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "Burning is exothermic, so the sign is negative.": "연소는 발열이므로 부호는 음수예요.",

    // Calorimetry: ΔH from a temperature change > worked example > data-title attribute
    "Round and compare": "반올림하고 비교하기",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "Three significant figures. A literature value is about −1367 kJ mol<sup>−1</sup>, so a lot of heat did not reach the water.": "유효 숫자 3자리로 써요. 문헌값은 약 −1367 kJ mol<sup>−1</sup>이므로, 많은 열이 물에 전달되지 않았다는 뜻이에요.",

    // Calorimetry: ΔH from a temperature change > worked example > p
    "−896 kJ mol<sup>−1</sup> (much less exothermic than the literature value, because of heat loss and incomplete combustion)": "−896 kJ mol<sup>−1</sup>(열 손실과 불완전 연소 때문에 문헌값보다 발열량이 훨씬 작음)",

    // Calorimetry: ΔH from a temperature change > try it > p
    "5.00 g of ammonium nitrate, <span class=\"chem\">NH4NO3</span> (<i>M</i> = 80.06 g mol<sup>−1</sup>), dissolves in 50.0 g of water. The temperature falls from 21.5 °C to 14.0 °C. Taking <i>m</i> as the mass of water, calculate Δ<i>H</i> for dissolving, in kJ mol<sup>−1</sup>. Include the sign.": "질산 암모늄 <span class=\"chem\">NH4NO3</span>(<i>M</i> = 80.06 g mol<sup>−1</sup>) 5.00 g이 물 50.0 g에 녹아요. 온도는 21.5 °C에서 14.0 °C로 내려가요. <i>m</i>을 물의 질량으로 하여, 용해의 Δ<i>H</i>를 kJ mol<sup>−1</sup> 단위로 계산하시오. 부호를 포함해요.",

    // Calorimetry: ΔH from a temperature change > try it > li
    "Δ<i>T</i> = final − initial is negative here, so <i>Q</i> for the water is negative.": "여기서는 Δ<i>T</i> = 나중 − 처음이 음수이므로 물의 <i>Q</i>도 음수예요.",

    // Calorimetry: ΔH from a temperature change > try it > li
    "<i>Q</i> = 50.0 × 4.18 × (−7.5) J. <i>n</i> = 5.00 ÷ 80.06 mol. Δ<i>H</i> = −<i>Q</i>/<i>n</i>: two minus signs make a positive.": "<i>Q</i> = 50.0 × 4.18 × (−7.5) J. <i>n</i> = 5.00 ÷ 80.06 mol. Δ<i>H</i> = −<i>Q</i>/<i>n</i>: 마이너스가 두 번 붙어서 양수가 돼요.",

    // Calorimetry: ΔH from a temperature change > try it > p
    "<strong>+25.1 kJ mol<sup>−1</sup></strong>: endothermic, as the temperature fall shows. (+25 is also fine, since Δ<i>T</i> has 2 significant figures.)": "<strong>+25.1 kJ mol<sup>−1</sup></strong>: 온도가 내려간 것에서 알 수 있듯이 흡열이에요. (Δ<i>T</i>의 유효 숫자가 2자리이므로 +25도 괜찮아요.)",

    // Calorimetry: ΔH from a temperature change > common mistake > p
    "The four classic slips: using the mass of the fuel or solid as <i>m</i>; dividing by the amount of the reactant in excess; forgetting to change J to kJ (an answer 1000 times too big); and leaving off the sign.": "대표적인 실수 네 가지: 연료나 고체의 질량을 <i>m</i>으로 쓰는 것, 과량인 반응물의 양으로 나누는 것, J를 kJ로 바꾸는 것을 잊는 것(답이 1000배 커져요), 부호를 빠뜨리는 것.",

    // Calorimetry: ΔH from a temperature change > h3
    "Changing the amounts: a reasoning shortcut": "양을 바꾸면: 추론으로 푸는 지름길",

    // Calorimetry: ΔH from a temperature change > p
    "For a neutralization in a cup, Δ<i>T</i> depends on the heat released <em>per gram of solution</em>.": "컵에서 일어나는 중화 반응에서 Δ<i>T</i>는 <em>용액 1 g당</em> 방출되는 열에 따라 정해져요.",

    // Calorimetry: ΔH from a temperature change > li
    "Double the volumes of both solutions, same concentrations: twice the heat, but twice the mass to warm. <b>Δ<i>T</i> stays the same.</b>": "두 용액의 부피를 모두 두 배로 하고 농도는 그대로 두면, 열은 두 배이지만 데워야 할 질량도 두 배예요. <b>Δ<i>T</i>는 그대로예요.</b>",

    // Calorimetry: ΔH from a temperature change > li
    "Double the concentrations, same volumes: twice the heat, same mass. <b>Δ<i>T</i> doubles.</b>": "부피는 그대로 두고 농도를 두 배로 하면, 열은 두 배이고 질량은 그대로예요. <b>Δ<i>T</i>는 두 배가 돼요.</b>",

    // Calorimetry: ΔH from a temperature change > li
    "In every case Δ<i>H</i>, in kJ mol<sup>−1</sup>, stays the same. It is a property of the reaction, not of the experiment.": "어느 경우에도 kJ mol<sup>−1</sup> 단위의 Δ<i>H</i>는 그대로예요. 실험이 아니라 반응 자체의 성질이기 때문이에요.",

    // Calorimetry: ΔH from a temperature change > data-title attribute
    "Calorimetry calculations: quick check": "열량 측정 계산: 간단 확인",

    // Heat loss, the cooling-curve correction and evaluation > data-toc attribute
    "Heat loss and evaluation": "열 손실과 평가",

    // Heat loss, the cooling-curve correction and evaluation > h2
    "Heat loss, the cooling-curve correction and evaluation": "열 손실, 냉각 곡선 보정, 평가",

    // Heat loss, the cooling-curve correction and evaluation > p
    "Calorimetry values are almost always smaller than literature values. The reason is heat loss: while the reaction is still releasing energy, some of it is already leaking out to the cup, the thermometer and the air. By the time the reading peaks, the mixture has lost heat it will never show you.": "열량 측정으로 얻은 값은 거의 항상 문헌값보다 작아요. 원인은 열 손실이에요. 반응이 아직 에너지를 내놓는 동안에도 일부는 이미 컵, 온도계, 공기로 새어 나가요. 눈금이 최고점에 이르렀을 때는 혼합물이 이미 열을 잃어서, 그 열은 결코 눈금에 나타나지 않아요.",

    // Heat loss, the cooling-curve correction and evaluation > p
    "For reactions in solution there is a good fix. Take readings for a few minutes <em>before</em> mixing to get a steady starting temperature. Mix, then keep reading every 30 s for several minutes. Plot temperature against time. Draw a line of best fit through the cooling part after the peak and <b>extrapolate it back to the time of mixing</b>. The extrapolated value estimates the temperature the mixture would have reached if the reaction had been instant and no heat had been lost.": "용액 속 반응에는 좋은 보정 방법이 있어요. 섞기 <em>전에</em> 몇 분 동안 온도를 읽어 안정된 처음 온도를 구해요. 섞은 뒤에는 몇 분 동안 30 s마다 계속 읽어요. 온도를 시간에 대해 그래프로 그려요. 최고점 이후의 냉각 구간에 최적선을 긋고 <b>섞은 시각까지 거꾸로 외삽</b>해요. 외삽한 값은 반응이 순간적으로 일어나고 열 손실이 전혀 없었다면 혼합물이 도달했을 온도를 추정한 값이에요.",

    // Heat loss, the cooling-curve correction and evaluation > widget > figcaption
    "Choose an experiment, the amounts and the calorimeter. Readings are taken every 30 s with a thermometer read to 0.1 °C, so each run scatters a little. Compare the open beaker with the lidded cup, and compare Δ<i>H</i> from the highest (or lowest) reading with Δ<i>H</i> from the extrapolation. The model Δ<i>H</i> values are approximate literature values.": "실험, 양, 열량계를 골라 보세요. 온도는 0.1 °C까지 읽는 온도계로 30 s마다 읽으므로 실행할 때마다 값이 조금씩 흩어져요. 뚜껑 없는 비커와 뚜껑 있는 컵을 비교하고, 최고(또는 최저) 눈금으로 구한 Δ<i>H</i>와 외삽으로 구한 Δ<i>H</i>를 비교해 보세요. 모형의 Δ<i>H</i> 값은 문헌값에 가까운 근삿값이에요.",

    // Heat loss, the cooling-curve correction and evaluation > exam tip (shown in English + translation) > p
    "On a temperature–time graph, draw a straight line through the points <em>after</em> the peak and extend it back to the time of mixing. Read Δ<i>T</i> as the extrapolated value minus the steady starting temperature. Say which value you used: markschemes credit the extrapolated Δ<i>T</i>.": "온도–시간 그래프에서 최고점 <em>이후</em>의 점들을 지나는 직선을 긋고 섞은 시각까지 연장해요. Δ<i>T</i>는 외삽한 값에서 안정된 처음 온도를 뺀 값으로 읽어요. 어느 값을 썼는지 밝히세요. 채점 기준은 외삽한 Δ<i>T</i>에 점수를 줘요.",

    // Heat loss, the cooling-curve correction and evaluation > h3
    "Endothermic reactions": "흡열 반응",

    // Heat loss, the cooling-curve correction and evaluation > p
    "The same idea works in reverse. The solution cools, then slowly warms back up as it gains heat from the room. Extrapolate the warming line back to the time of mixing to find the lowest temperature it would have reached without that heat gain.": "같은 방법이 반대 경우에도 통해요. 용액은 차가워졌다가 실내에서 열을 얻어 서서히 다시 따뜻해져요. 온도가 올라가는 구간의 직선을 섞은 시각까지 거꾸로 외삽하면, 열을 얻지 않았다면 도달했을 최저 온도를 구할 수 있어요.",

    // Heat loss, the cooling-curve correction and evaluation > aria-label attribute
    "A spirit burner heating a metal can of water. A thick solid arrow from the flame into the water is the heat counted in Q. Dashed arrows show heat lost to the air around the flame, to the air around the can, and into the can and thermometer. Two notes: soot means incomplete combustion, and evaporation of fuel overstates the amount burned.": "금속 캔 속의 물을 가열하는 알코올램프. 불꽃에서 물로 향하는 굵은 실선 화살표는 Q에 포함되는 열이에요. 점선 화살표는 불꽃 주변의 공기, 캔 주변의 공기, 그리고 캔과 온도계로 빠져나가는 열을 나타내요. 메모 두 가지: 그을음은 불완전 연소를 뜻하고, 연료가 증발하면 연소한 양이 실제보다 많게 계산돼요.",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "into the water: this is Q": "물로 들어가는 열: 이것이 Q",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "to the air": "공기로",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "around the flame": "불꽃 주변",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "around the can": "캔 주변",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "warms the can and": "캔과 온도계를 데움",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "Soot on the can: incomplete combustion, less energy released": "캔의 그을음: 불완전 연소, 방출되는 에너지가 적음",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "Fuel evaporating from the wick: mass loss overstates n": "심지에서 증발하는 연료: 질량 감소 때문에 n이 과대평가됨",

    // Heat loss, the cooling-curve correction and evaluation > figcaption
    "Only the solid arrow is counted in <i>Q</i> = <i>mc</i>Δ<i>T</i>. Everything that leaks away, and any fuel that did not burn, makes the measured |Δ<i>H</i>| too small.": "<i>Q</i> = <i>mc</i>Δ<i>T</i>에는 실선 화살표만 포함돼요. 새어 나가는 모든 열과 타지 않은 연료는 측정한 |Δ<i>H</i>|를 너무 작게 만들어요.",

    // Heat loss, the cooling-curve correction and evaluation > h3
    "Why the measured value is too small, and what to do": "측정값이 너무 작은 이유와 대처 방법",

    // Heat loss, the cooling-curve correction and evaluation > table > caption
    "Sources of error in calorimetry": "열량 측정의 오차 원인",

    // Heat loss, the cooling-curve correction and evaluation > table > th
    "Source of error": "오차 원인",

    // Heat loss, the cooling-curve correction and evaluation > table > th
    "Effect on |Δ<i>H</i>|": "|Δ<i>H</i>|에 미치는 영향",

    // Heat loss, the cooling-curve correction and evaluation > table > th
    "Improvement": "개선 방법",

    // Heat loss, the cooling-curve correction and evaluation > table > th
    "Heat lost to the air, cup and thermometer": "공기, 컵, 온도계로 빠져나간 열",

    // Heat loss, the cooling-curve correction and evaluation > table > td
    "Δ<i>T</i> too small, so |Δ<i>H</i>| too small": "Δ<i>T</i>가 너무 작아서 |Δ<i>H</i>|도 너무 작음",

    // Heat loss, the cooling-curve correction and evaluation > table > td
    "Insulated cup with a lid; extrapolate a temperature–time graph": "뚜껑이 있는 단열 컵을 쓰고, 온도–시간 그래프를 외삽함",

    // Heat loss, the cooling-curve correction and evaluation > table > th
    "Spirit burner: heat lost to the air around the flame and can": "알코올램프: 불꽃과 캔 주변의 공기로 빠져나간 열",

    // Heat loss, the cooling-curve correction and evaluation > table > td
    "Much of the heat never reaches the water, so |Δ<i>H</i>| too small": "열이 많이 물에 전달되지 않으므로 |Δ<i>H</i>|가 너무 작음",

    // Heat loss, the cooling-curve correction and evaluation > table > td
    "Draught shield; lid on the can; flame close to the can; stir the water": "바람막이를 쓰고, 캔에 뚜껑을 덮고, 불꽃을 캔에 가깝게 하고, 물을 저음",

    // Heat loss, the cooling-curve correction and evaluation > table > th
    "Incomplete combustion (soot on the can)": "불완전 연소(캔의 그을음)",

    // Heat loss, the cooling-curve correction and evaluation > table > td
    "Less energy released per mole burned, so |Δ<i>H</i>| too small": "연소한 1 mol당 방출되는 에너지가 적으므로 |Δ<i>H</i>|가 너무 작음",

    // Heat loss, the cooling-curve correction and evaluation > table > td
    "Good supply of air; a soot layer also insulates the can": "공기를 충분히 공급함. 그을음 층은 캔을 단열하는 효과도 있음",

    // Heat loss, the cooling-curve correction and evaluation > table > th
    "Fuel evaporates from the wick": "심지에서 연료가 증발함",

    // Heat loss, the cooling-curve correction and evaluation > table > td
    "Mass loss includes fuel that did not burn, so <i>n</i> too big and |Δ<i>H</i>| too small": "질량 감소에 타지 않은 연료도 포함되므로 <i>n</i>이 너무 크고 |Δ<i>H</i>|는 너무 작음",

    // Heat loss, the cooling-curve correction and evaluation > table > td
    "Put the cap on the burner as soon as it is put out; weigh straight away": "불을 끄자마자 램프에 뚜껑을 씌우고 바로 질량을 잼",

    // Heat loss, the cooling-curve correction and evaluation > table > th
    "Solution assumed to have <i>c</i> and density of water": "용액의 <i>c</i>와 밀도를 물과 같다고 가정함",

    // Heat loss, the cooling-curve correction and evaluation > table > td
    "Small error, either way": "오차가 작고, 어느 쪽으로 틀어질지는 정해져 있지 않음",

    // Heat loss, the cooling-curve correction and evaluation > table > td
    "Accepted simplification; use dilute solutions": "허용되는 단순화이며, 묽은 용액을 사용함",

    // Heat loss, the cooling-curve correction and evaluation > p
    "Heat loss is a <b>systematic</b> error: it always pushes the result the same way, so repeating the experiment does not remove it. The scatter of the thermometer readings is a <b>random</b> error: averaging repeats reduces it.": "열 손실은 <b>계통 오차</b>예요. 항상 결과를 같은 방향으로 치우치게 하므로, 실험을 반복해도 사라지지 않아요. 온도계 눈금의 흩어짐은 <b>우연 오차</b>예요. 반복 측정값을 평균하면 줄어들어요.",

    // Heat loss, the cooling-curve correction and evaluation > common mistake > p
    "“Human error” or “heat loss” on its own earns little. Say what is lost, where it goes, which way it moves the result, and give an improvement that tackles that cause.": "“인적 오차”나 “열 손실”만 쓰면 점수를 거의 받지 못해요. 무엇이 손실되는지, 어디로 가는지, 결과를 어느 쪽으로 치우치게 하는지를 쓰고, 그 원인을 해결하는 개선 방법을 함께 쓰세요.",

    // Heat loss, the cooling-curve correction and evaluation > h3
    "Uncertainty in Δ<i>T</i>": "Δ<i>T</i>의 불확도",

    // Heat loss, the cooling-curve correction and evaluation > p
    "Δ<i>T</i> is the difference of two readings, so their absolute uncertainties add. With a thermometer read to ±0.1 °C, readings of 21.3 °C and 29.8 °C give Δ<i>T</i> = 8.5 ± 0.2 K, a percentage uncertainty of 0.2 ÷ 8.5 × 100 = 2.4 %. A bigger Δ<i>T</i> (more concentrated solutions) makes this percentage smaller.": "Δ<i>T</i>는 두 눈금의 차이이므로, 두 눈금의 절대 불확도를 더해요. ±0.1 °C까지 읽는 온도계로 21.3 °C와 29.8 °C를 읽었다면 Δ<i>T</i> = 8.5 ± 0.2 K이고, 백분율 불확도는 0.2 ÷ 8.5 × 100 = 2.4 %예요. Δ<i>T</i>가 클수록(용액이 진할수록) 이 백분율은 작아져요.",

    // Heat loss, the cooling-curve correction and evaluation > aria-label attribute
    "Temperature against time graph. The temperature is steady at 20.6 degrees Celsius until mixing at 3.0 minutes, peaks at 27.9 at 4.0 minutes and then cools by 0.3 degrees per minute. A dashed line through the cooling readings is extended back to 3.0 minutes, where it reads 28.2, giving a corrected temperature change of 7.6 kelvin instead of 7.3.": "온도–시간 그래프. 온도는 3.0분에 섞기 전까지 20.6 섭씨도로 일정하다가, 4.0분에 27.9로 최고점에 이르고 그 뒤로 분당 0.3도씩 내려가요. 냉각 구간의 눈금들을 지나는 점선을 3.0분까지 거꾸로 연장하면 28.2를 가리키고, 보정한 온도 변화는 7.3이 아니라 7.6 켈빈이에요.",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "time / min": "시간 / min",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    // widget string (assets/js/widgets-r1-1.js)
    "temperature / °C": "온도 / °C",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    // widget string (assets/js/widgets-r1-1.js)
    "mixed": "섞음",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "extrapolated": "외삽",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "highest reading: 27.9": "최고 눈금: 27.9",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "(ΔT would be only 7.3 K)": "(ΔT는 7.3 K에 불과함)",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "extrapolate the cooling": "냉각 구간을 외삽하여",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "line back to the time": "섞은 시각까지",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "of mixing": "직선을 연장",

    // Heat loss, the cooling-curve correction and evaluation > figure label
    "steady start 20.6": "처음 안정 온도 20.6",

    // Heat loss, the cooling-curve correction and evaluation > figcaption
    "The data from the “Try it” below. The dashed line through the cooling readings, extended back to the time of mixing, gives the corrected Δ<i>T</i>.": "아래 “직접 해 보기”의 자료예요. 냉각 구간의 눈금들을 지나는 점선을 섞은 시각까지 연장하면 보정한 Δ<i>T</i>가 나와요.",

    // Heat loss, the cooling-curve correction and evaluation > try it > p
    "A solution is steady at 20.6 °C. The reagents are mixed at 3.0 min. Readings after mixing: 4.0 min 27.9 °C (the highest), 5.0 min 27.6 °C, 6.0 min 27.3 °C, 7.0 min 27.0 °C, 8.0 min 26.7 °C. Extrapolate the cooling back to 3.0 min and find the corrected Δ<i>T</i>.": "용액이 20.6 °C로 일정해요. 3.0 min에 시약을 섞어요. 섞은 뒤의 눈금: 4.0 min에 27.9 °C(최고), 5.0 min에 27.6 °C, 6.0 min에 27.3 °C, 7.0 min에 27.0 °C, 8.0 min에 26.7 °C. 냉각 구간을 3.0 min까지 외삽하여 보정한 Δ<i>T</i>를 구하시오.",

    // Heat loss, the cooling-curve correction and evaluation > try it > li
    "From 5.0 min onwards the temperature falls by the same amount each minute. How much?": "5.0 min부터는 온도가 매분 같은 양씩 내려가요. 얼마일까요?",

    // Heat loss, the cooling-curve correction and evaluation > try it > li
    "It falls 0.3 °C per minute. Go back from 27.6 °C at 5.0 min to 3.0 min: add 2 × 0.3 °C. Then subtract 20.6 °C.": "매분 0.3 °C씩 내려가요. 5.0 min의 27.6 °C에서 3.0 min까지 거슬러 가려면 2 × 0.3 °C를 더해요. 그런 다음 20.6 °C를 빼요.",

    // Heat loss, the cooling-curve correction and evaluation > try it > maths line
    "extrapolated temperature at 3.0 min = 27.6 + 2 × 0.3 = 28.2 °C": "3.0 min에서 외삽한 온도 = 27.6 + 2 × 0.3 = 28.2 °C",

    // Heat loss, the cooling-curve correction and evaluation > try it > p
    "<strong>7.6 K</strong>, compared with 7.3 K from the highest reading alone.": "<strong>7.6 K</strong>. 최고 눈금만 쓰면 7.3 K이에요.",

    // Heat loss, the cooling-curve correction and evaluation > not needed for IB > p
    "The heat absorbed by the calorimeter itself (a “calorimeter constant”), bomb calorimetry and the difference between Δ<i>H</i> and Δ<i>U</i> are not in the guide. In this topic <i>Q</i> = <i>mc</i>Δ<i>T</i> uses the water only. Named experiments (neutralization, displacement, dissolving, combustion) are contexts for practice, not a list to memorize.": "열량계 자체가 흡수하는 열(“열량계 상수”), 통 열량계(bomb calorimetry), Δ<i>H</i>와 Δ<i>U</i>의 차이는 가이드에 없어요. 이 단원에서 <i>Q</i> = <i>mc</i>Δ<i>T</i>는 물만 고려해요. 중화, 치환, 용해, 연소처럼 이름이 붙은 실험은 연습을 위한 상황일 뿐, 외워야 할 목록이 아니에요.",

    // Heat loss, the cooling-curve correction and evaluation > data-title attribute
    "Heat loss and evaluation: quick check": "열 손실과 평가: 간단 확인",

    // Where this topic stops > data-toc attribute
    "What is not in 1.1": "1.1에 없는 내용",

    // Where this topic stops > h2
    "Where this topic stops": "이 단원이 다루는 범위",

    // Where this topic stops > p
    "Energetics is a big area, and books often run several topics together. This table shows what is in Reactivity 1.1 and where the rest lives.": "에너지 변화는 범위가 넓고, 책에서는 여러 단원을 한데 묶어 다루는 일이 많아요. 이 표는 Reactivity 1.1에 무엇이 있고 나머지는 어디에서 다루는지 보여 줘요.",

    // Where this topic stops > table > caption
    "In, later, or not needed": "포함, 나중에 다룸, 불필요",

    // Where this topic stops > table > th
    "Idea": "개념",

    // Where this topic stops > table > th
    "Status": "상태",

    // Where this topic stops > table > td
    "In this topic (1.1.1)": "이 단원에서 다룸(1.1.1)",

    // Where this topic stops > table > th
    "Exothermic, endothermic, sign of Δ<i>H</i>, energy profiles": "발열, 흡열, Δ<i>H</i>의 부호, 에너지 도표",

    // Where this topic stops > table > td
    "In this topic (1.1.2, 1.1.3)": "이 단원에서 다룸(1.1.2, 1.1.3)",

    // Where this topic stops > table > th
    "<i>Q</i> = <i>mc</i>Δ<i>T</i>, Δ<i>H</i> = −<i>Q</i>/<i>n</i>, heat-loss correction": "<i>Q</i> = <i>mc</i>Δ<i>T</i>, Δ<i>H</i> = −<i>Q</i>/<i>n</i>, 열 손실 보정",

    // Where this topic stops > table > td
    "In this topic (1.1.4)": "이 단원에서 다룸(1.1.4)",

    // Where this topic stops > table > th
    "Bond enthalpies, Hess’s law with given equations": "결합 엔탈피, 반응식이 주어진 헤스 법칙",

    // Where this topic stops > table > td
    "Next: Reactivity 1.2": "다음 단원: Reactivity 1.2",

    // Where this topic stops > table > th
    "Calculations from tables of Δ<i>H</i><sub>f</sub><sup>⦵</sup> or Δ<i>H</i><sub>c</sub><sup>⦵</sup>, Born–Haber cycles": "Δ<i>H</i><sub>f</sub><sup>⦵</sup> 또는 Δ<i>H</i><sub>c</sub><sup>⦵</sup> 표를 이용한 계산, 보른–하버 순환 과정",

    // Where this topic stops > table > td
    "Reactivity 1.2, Additional HL": "Reactivity 1.2, HL 추가(AHL)",

    // Where this topic stops > table > th
    "Fuels, complete and incomplete combustion": "연료, 완전 연소와 불완전 연소",

    // Where this topic stops > table > td
    "Reactivity 1.3": "Reactivity 1.3",

    // Where this topic stops > table > th
    "Activation energy, catalysts on an energy profile": "활성화 에너지, 에너지 도표에서의 촉매",

    // Where this topic stops > table > td
    "Reactivity 2.2": "Reactivity 2.2",

    // Where this topic stops > table > th
    "Finding the limiting reactant": "한계 반응물 찾기",

    // Where this topic stops > table > td
    "Reactivity 2.1 (here the question usually tells you which is in excess)": "Reactivity 2.1(여기서는 보통 문제에 어느 쪽이 과량인지 알려 줘요)",

    // Where this topic stops > table > th
    "Calorimeter heat capacity, bomb calorimetry, Δ<i>U</i> and work": "열량계의 열용량, 통 열량계, Δ<i>U</i>와 일",

    // Where this topic stops > table > td
    "Not in the IB guide": "IB 가이드에 없음",

    // Where this topic stops > table > th
    "Memorizing <i>c</i> for water or <i>Q</i> = <i>mc</i>Δ<i>T</i>": "물의 <i>c</i>나 <i>Q</i> = <i>mc</i>Δ<i>T</i> 외우기",

    // Where this topic stops > table > td
    "Not needed: both are in the data booklet": "불필요: 둘 다 데이터 부클릿에 있음",

    // Linking it up > data-toc attribute
    // Linking it up > h2
    "Linking it up": "연결하기",

    // Linking it up > p
    "The guide lists linking questions that connect this topic to others. Here are short answers to two of them (in our own words), and two further connections you will use soon.": "가이드에는 이 단원을 다른 단원과 연결하는 연결 질문이 나와 있어요. 그중 두 가지에 대한 짧은 답(우리의 표현으로 쓴 것)과, 곧 쓰게 될 연결 두 가지를 소개해요.",

    // Linking it up > h3
    "How is temperature related to the kinetic energy of particles? (Structure 1.1)": "온도는 입자의 운동 에너지와 어떤 관계가 있을까요? (Structure 1.1)",

    // Linking it up > p
    "Temperature is a measure of the average kinetic energy of the particles. When the reaction transfers energy to the water, the water molecules move faster on average, and the thermometer shows that as a rise in temperature. This is why a temperature change can tell you about an energy change, but only once you know how much water shared the energy.": "온도는 입자의 평균 운동 에너지를 나타내는 양이에요. 반응에서 물로 에너지가 이동하면 물 분자는 평균적으로 더 빨리 움직이고, 온도계는 이것을 온도 상승으로 보여 줘요. 그래서 온도 변화로 에너지 변화를 알 수 있어요. 다만 그 에너지를 몇 g의 물이 나눠 가졌는지 알아야 해요.",

    // Linking it up > h3
    "Why do calorimetry experiments typically measure a smaller temperature change than expected from theoretical values? (Tool 1, Inquiry 2)": "열량 측정 실험에서 이론값으로 예상한 것보다 온도 변화가 작게 측정되는 이유는 무엇일까요? (Tool 1, Inquiry 2)",

    // Linking it up > p
    "Because energy escapes before you can measure it: to the air, the container and the thermometer, and in combustion also to the flame’s surroundings and into incomplete burning. These errors all act in the same direction, so the measured Δ<i>T</i>, and hence |Δ<i>H</i>|, is too small. Insulation and the extrapolation method reduce the error but never remove it.": "측정하기 전에 에너지가 공기, 용기, 온도계로 빠져나가고, 연소에서는 불꽃 주변으로 빠져나가거나 불완전 연소로 사라지기도 하기 때문이에요. 이런 오차는 모두 같은 방향으로 작용하므로, 측정한 Δ<i>T</i>와 그에 따른 |Δ<i>H</i>|가 너무 작아져요. 단열과 외삽법은 오차를 줄여 주지만 완전히 없애지는 못해요.",

    // Linking it up > h3
    "Connection: from calorimetry to Hess’s law (Reactivity 1.2)": "연결: 열량 측정에서 헤스 법칙으로(Reactivity 1.2)",

    // Linking it up > p
    "Some enthalpy changes cannot be measured directly, for example because the reaction is too slow. In Reactivity 1.2 you combine Δ<i>H</i> values, some of them measured by calorimetry, to find the one you cannot measure.": "어떤 엔탈피 변화는 직접 측정할 수 없어요. 예를 들어 반응이 너무 느린 경우예요. Reactivity 1.2에서는 Δ<i>H</i> 값 몇 개(일부는 열량 측정으로 구한 값)를 조합해서 직접 측정할 수 없는 값을 구해요.",

    // Linking it up > h3
    "Connection: the hump on the profile (Reactivity 2.2)": "연결: 도표의 봉우리(Reactivity 2.2)",

    // Linking it up > p
    "An exothermic reaction with very stable products can still be extremely slow, like diamond turning into graphite. The energy barrier between reactants and products, the activation energy, decides the rate. That is the subject of Reactivity 2.2.": "생성물이 아주 안정한 발열 반응도 다이아몬드가 흑연으로 바뀌는 경우처럼 매우 느릴 수 있어요. 반응물과 생성물 사이의 에너지 장벽인 활성화 에너지가 속도를 결정해요. 이것은 Reactivity 2.2에서 다뤄요.",

    // Exam-style practice > data-toc attribute
    // Exam-style practice > h2
    "Exam-style practice": "시험 대비 연습 문제",

    // Exam-style practice > p
    "Work through the three levels in order. For every calculation, write <i>m</i>, Δ<i>T</i> and <i>n</i> on paper first, then the sign. Each set draws questions you have not yet answered correctly first.": "세 단계를 순서대로 풀어 보세요. 계산 문제에서는 먼저 <i>m</i>, Δ<i>T</i>, <i>n</i>을 종이에 쓰고, 그다음 부호를 쓰세요. 각 세트는 아직 정답을 맞히지 못한 문제를 먼저 보여 줘요.",

    // Exam-style practice > h3
    "Foundation: one idea at a time": "기초: 한 번에 한 가지 개념씩",

    // Exam-style practice > data-title attribute
    "Reactivity 1.1 foundation": "Reactivity 1.1 기초",

    // Exam-style practice > h3
    "Exam standard": "시험 수준",

    // Exam-style practice > data-title attribute
    "Reactivity 1.1 exam standard": "Reactivity 1.1 시험 수준",

    // Exam-style practice > h3
    "Challenge: level 7 stretch": "도전: 7점 수준의 심화",

    // Exam-style practice > data-title attribute
    "Reactivity 1.1 challenge": "Reactivity 1.1 도전",

    // widget string (assets/js/widgets-r1-1.js)
    "Compare": "비교",

    // widget string (assets/js/widgets-r1-1.js)
    "Same heat for both": "같은 열",

    // widget string (assets/js/widgets-r1-1.js)
    "Same temperature rise for both": "같은 온도 상승",

    // widget string (assets/js/widgets-r1-1.js)
    "Mass of water in A": "A의 물의 질량",

    // widget string (assets/js/widgets-r1-1.js)
    "Mass of water in B": "B의 물의 질량",

    // widget string (assets/js/widgets-r1-1.js)
    "Heat given to each sample": "각 시료에 준 열",

    // widget string (assets/js/widgets-r1-1.js)
    "Temperature rise of each sample": "각 시료의 온도 상승",

    // widget string (assets/js/widgets-r1-1.js)
    "Two beakers of water, A and B, each with a thermometer. The water level shows the mass and the thermometer shows the final temperature.": "물이 든 비커 A와 B가 있고, 각각 온도계가 꽂혀 있어요. 수위는 질량을, 온도계는 나중 온도를 나타내요.",

    // widget string (assets/js/widgets-r1-1.js)
    "Sample A": "시료 A",

    // widget string (assets/js/widgets-r1-1.js)
    "Sample B": "시료 B",

    // widget string (assets/js/widgets-r1-1.js)
    "What it shows": "보여 주는 것",

    // widget string (assets/js/widgets-r1-1.js)
    "{Q} kJ in, ΔT = +{dT} K, final {T} °C": "{Q} kJ 공급, ΔT = +{dT} K, 나중 온도 {T} °C",

    // widget string (assets/js/widgets-r1-1.js)
    "Equal masses of water: the same heat gives the same temperature rise.": "물의 질량이 같으면 같은 열로 같은 온도 상승이 나타나요.",

    // widget string (assets/js/widgets-r1-1.js)
    "Same heat, different temperature rise. In the smaller sample the energy is shared among fewer particles, so their average kinetic energy, and the temperature, rises more.": "열은 같은데 온도 상승이 달라요. 적은 시료에서는 에너지를 나눠 갖는 입자가 더 적으므로, 입자의 평균 운동 에너지와 온도가 더 많이 올라가요.",

    // widget string (assets/js/widgets-r1-1.js)
    "Same temperature rise, different heat. The larger sample has more particles to speed up, so it needs {r} times as much energy.": "온도 상승은 같은데 열이 달라요. 큰 시료에는 빠르게 만들어야 할 입자가 더 많으므로 에너지가 {r}배 필요해요.",

    // widget string (assets/js/widgets-r1-1.js)
    "Your own value (use the slider)": "내가 정한 값(슬라이더 사용)",

    // widget string (assets/js/widgets-r1-1.js)
    "Hydrogen burns to give liquid water": "수소가 연소하여 액체 물이 생성됨",

    // widget string (assets/js/widgets-r1-1.js)
    "Zinc displaces copper from copper(II) ions": "아연이 구리(II) 이온을 치환함",

    // widget string (assets/js/widgets-r1-1.js)
    "Neutralization of a strong acid by a strong base": "강산과 강염기의 중화",

    // widget string (assets/js/widgets-r1-1.js)
    "Ammonium nitrate dissolves in water": "질산 암모늄이 물에 녹음",

    // widget string (assets/js/widgets-r1-1.js)
    "Calcium carbonate decomposes on heating": "탄산 칼슘이 가열되어 분해됨",

    // widget string (assets/js/widgets-r1-1.js)
    "Reaction": "반응",

    // widget string (assets/js/widgets-r1-1.js)
    "ΔH of the reaction": "반응의 ΔH",

    // widget string (assets/js/widgets-r1-1.js)
    "Path between reactants and products": "반응물과 생성물 사이의 경로",

    // widget string (assets/js/widgets-r1-1.js)
    "Levels and ΔH only": "준위와 ΔH만",

    // widget string (assets/js/widgets-r1-1.js)
    "Show the energy barrier too": "에너지 장벽도 표시",

    // widget string (assets/js/widgets-r1-1.js)
    "Energy profile: potential energy of reactants and products against the reaction coordinate, with an arrow for ΔH": "에너지 도표: 반응 좌표에 대한 반응물과 생성물의 퍼텐셜 에너지, ΔH를 나타내는 화살표 포함",

    // widget string (assets/js/widgets-r1-1.js)
    "ΔH": "ΔH",

    // widget string (assets/js/widgets-r1-1.js)
    "Type of reaction": "반응의 종류",

    // widget string (assets/js/widgets-r1-1.js)
    "More stable": "더 안정",

    // widget string (assets/js/widgets-r1-1.js)
    "Surroundings": "주위",

    // widget string (assets/js/widgets-r1-1.js)
    "barrier: Reactivity 2.2": "장벽: Reactivity 2.2",

    // widget string (assets/js/widgets-r1-1.js)
    "lower energy: more stable": "에너지 낮음: 더 안정",

    // widget string (assets/js/widgets-r1-1.js)
    "ΔH = 0: same energy": "ΔH = 0: 에너지가 같음",

    // widget string (assets/js/widgets-r1-1.js)
    "energy released to the surroundings": "에너지가 주위로 방출됨",

    // widget string (assets/js/widgets-r1-1.js)
    "energy absorbed from the surroundings": "에너지가 주위에서 흡수됨",

    // widget string (assets/js/widgets-r1-1.js)
    "no net energy transfer": "순수한 에너지 이동 없음",

    // widget string (assets/js/widgets-r1-1.js)
    "exothermic": "발열",

    // widget string (assets/js/widgets-r1-1.js)
    "endothermic": "흡열",

    // widget string (assets/js/widgets-r1-1.js)
    "neither": "해당 없음",

    // widget string (assets/js/widgets-r1-1.js)
    "equal": "같음",

    // widget string (assets/js/widgets-r1-1.js)
    "Energy flows from the system to the surroundings, so the surroundings warm up.": "에너지가 계에서 주위로 흘러서 주위의 온도가 올라가요.",

    // widget string (assets/js/widgets-r1-1.js)
    "Energy flows from the surroundings to the system, so the surroundings cool down.": "에너지가 주위에서 계로 흘러서 주위의 온도가 내려가요.",

    // widget string (assets/js/widgets-r1-1.js)
    "No net transfer: the temperature does not change.": "순수한 이동이 없으므로 온도가 변하지 않아요.",

    // widget string (assets/js/widgets-r1-1.js)
    "HCl(aq) + NaOH(aq): neutralization": "HCl(aq) + NaOH(aq): 중화",

    // widget string (assets/js/widgets-r1-1.js)
    "Zn(s), in excess, + CuSO₄(aq): displacement": "Zn(s)(과량) + CuSO₄(aq): 치환",

    // widget string (assets/js/widgets-r1-1.js)
    "NH₄NO₃(s) dissolving in water": "NH₄NO₃(s)가 물에 녹음",

    // widget string (assets/js/widgets-r1-1.js)
    "Experiment": "실험",

    // widget string (assets/js/widgets-r1-1.js)
    "Calorimeter": "열량계",

    // widget string (assets/js/widgets-r1-1.js)
    "Polystyrene cup with a lid": "뚜껑이 있는 폴리스타이렌 컵",

    // widget string (assets/js/widgets-r1-1.js)
    "Glass beaker, no lid": "뚜껑이 없는 유리 비커",

    // widget string (assets/js/widgets-r1-1.js)
    "Perfect insulation (imaginary)": "완전 단열(가상)",

    // widget string (assets/js/widgets-r1-1.js)
    "Volume of each solution": "각 용액의 부피",

    // widget string (assets/js/widgets-r1-1.js)
    "Concentration of each solution": "각 용액의 농도",

    // widget string (assets/js/widgets-r1-1.js)
    "Volume of CuSO₄(aq)": "CuSO₄(aq)의 부피",

    // widget string (assets/js/widgets-r1-1.js)
    "Concentration of CuSO₄(aq)": "CuSO₄(aq)의 농도",

    // widget string (assets/js/widgets-r1-1.js)
    "Mass of NH₄NO₃ added": "넣은 NH₄NO₃의 질량",

    // widget string (assets/js/widgets-r1-1.js)
    "Volume of water": "물의 부피",

    // widget string (assets/js/widgets-r1-1.js)
    "Repeat the run": "실험 반복",

    // widget string (assets/js/widgets-r1-1.js)
    "Hide the extrapolation": "외삽 숨기기",

    // widget string (assets/js/widgets-r1-1.js)
    "Show the extrapolation": "외삽 보기",

    // widget string (assets/js/widgets-r1-1.js)
    "Temperature–time graph of the readings, with the time of mixing marked and a line through the later readings extrapolated back to the time of mixing": "온도–시간 그래프. 눈금 값, 섞은 시각 표시, 이후 눈금들을 지나 섞은 시각까지 외삽한 선이 나타나요.",

    // widget string (assets/js/widgets-r1-1.js)
    "Raw data table": "원자료 표",

    // widget string (assets/js/widgets-r1-1.js)
    "Initial temperature": "처음 온도",

    // widget string (assets/js/widgets-r1-1.js)
    "Highest or lowest reading": "최고 또는 최저 눈금",

    // widget string (assets/js/widgets-r1-1.js)
    "ΔT from that reading": "그 눈금으로 구한 ΔT",

    // widget string (assets/js/widgets-r1-1.js)
    "ΔT by extrapolation": "외삽으로 구한 ΔT",

    // widget string (assets/js/widgets-r1-1.js)
    "ΔH from extrapolated ΔT": "외삽한 ΔT로 구한 ΔH",

    // widget string (assets/js/widgets-r1-1.js)
    "Value used by the model": "모형이 사용한 값",

    // widget string (assets/js/widgets-r1-1.js)
    "mass of solution: {a} cm³ + {a} cm³ = {m} cm³, so {m} g": "용액의 질량: {a} cm³ + {a} cm³ = {m} cm³, 따라서 {m} g",

    // widget string (assets/js/widgets-r1-1.js)
    "mass of solution: {m} cm³, so {m} g": "용액의 질량: {m} cm³, 따라서 {m} g",

    // widget string (assets/js/widgets-r1-1.js)
    "mass of water heated or cooled: {m} g (the solid is left out)": "가열되거나 냉각되는 물의 질량: {m} g (고체는 제외)",

    // widget string (assets/js/widgets-r1-1.js)
    "Using the highest or lowest reading instead gives ΔT = {dT} K and ΔH = {dH} kJ mol⁻¹.": "최고 또는 최저 눈금을 대신 쓰면 ΔT = {dT} K, ΔH = {dH} kJ mol⁻¹이 나와요.",

    // widget string (assets/js/widgets-r1-1.js)
    "With perfect insulation no heat is lost, so the extreme reading and the extrapolation agree (apart from the scatter of the readings) and ΔH matches the model value.": "완전 단열이면 열 손실이 없으므로 극값 눈금과 외삽값이 (눈금의 흩어짐을 제외하면) 일치하고 ΔH가 모형의 값과 맞아요.",

    // widget string (assets/js/widgets-r1-1.js)
    "Heat is exchanged with the room while the reaction is still going, so the extreme reading is never as far from the start as it would be with no heat loss. The extrapolated line estimates the temperature at the moment of mixing, which corrects most of this. Some error remains: no correction is perfect.": "반응이 진행되는 동안 실내와 열을 주고받으므로, 극값 눈금은 열 손실이 없을 때만큼 처음 값에서 멀어지지 않아요. 외삽한 선은 섞은 순간의 온도를 추정하므로 이 영향을 대부분 보정해 줘요. 오차는 조금 남아요. 완벽한 보정은 없어요.",

    // widget string (assets/js/widgets-r1-1.js)
    "Here the solution cools, so it gains heat from the room: Q for the water is negative and ΔH is positive (endothermic).": "여기서는 용액이 차가워지므로 실내에서 열을 얻어요. 물의 Q는 음수이고 ΔH는 양수(흡열)예요.",

    // widget string (assets/js/widgets-r1-1.js)
    "mixed (no reading)": "섞음(눈금 없음)",

    // widget string (assets/js/widgets-r1-1.js)
    "Readings every 30 s; thermometer ±0.1 °C": "30 s마다 눈금 읽음, 온도계 ±0.1 °C",

    // widget string (assets/js/widgets-r1-1.js)
    "time / s": "시간 / s",

    // widget string (assets/js/widgets-r1-1.js)
    "ΔT = {v} K": "ΔT = {v} K",

    // widget string (assets/js/widgets-r1-1.js)
    "highest reading": "최고 눈금",

    // widget string (assets/js/widgets-r1-1.js)
    "lowest reading": "최저 눈금",

  }
});
