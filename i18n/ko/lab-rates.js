/* lab-rates — ko translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ko', 'lab-rates', {
  strings: {

    // page title (browser tab)
    "Lab 13 Investigating rates of reaction | IB Chem Lab": "실험 13 반응 속도 조사하기 | IB Chem Lab",

    // Investigating rates of reaction > page header > p
    "Lab 13 · Reactivity 2.2": "실험 13 · Reactivity 2.2",

    // Investigating rates of reaction > page header > h1
    "Investigating rates of reaction": "반응 속도 조사하기",

    // Investigating rates of reaction > page header > span
    "How can we measure how fast a reaction goes, and what do changes in the rate tell us about the collisions between particles?": "반응이 얼마나 빠르게 일어나는지 어떻게 측정할 수 있을까요? 그리고 속도가 변하는 것은 입자 사이의 충돌에 대해 무엇을 알려 줄까요?",

    // What you need to be able to do > h2
    "What you need to be able to do": "할 수 있어야 하는 것",

    // What you need to be able to do > p
    "This lab practises the skills behind Reactivity 2.2.1 to 2.2.4. That part is SL and HL core. The parts marked Additional HL (orders from initial rates, and the Arrhenius plot, Reactivity 2.2.9 to 2.2.13) are hidden in “SL core only” mode. Tick each item when you can do it without help.": "이 실험은 Reactivity 2.2.1~2.2.4의 기능을 연습해요. 이 부분은 SL과 HL 공통 핵심이에요. HL 추가로 표시된 부분(초기 속도로 차수 구하기, 아레니우스 그래프, Reactivity 2.2.9~2.2.13)은 “SL 핵심 내용만” 모드에서는 숨겨져요. 도움 없이 할 수 있게 되면 항목마다 체크하세요.",

    // What you need to be able to do > checklist > span
    "Plan a rate investigation: name the independent, dependent and controlled variables, and give real safety precautions.": "반응 속도 조사 계획 세우기: 독립 변인, 종속 변인, 통제 변인을 말하고 현실적인 안전 수칙을 쓸 수 있어요.",

    // What you need to be able to do > checklist > span
    "Choose a property to follow (gas volume, mass lost, time for a cross to disappear) and say why it works for that reaction.": "따라갈 성질(기체 부피, 줄어든 질량, 십자 표시가 사라질 때까지의 시간)을 고르고, 그 성질이 그 반응에 알맞은 이유를 말할 수 있어요.",

    // What you need to be able to do > checklist > span
    "Record readings in a table with headings, units and the uncertainty of each instrument.": "표에 머리글, 단위, 각 기구의 불확도와 함께 측정값을 기록할 수 있어요.",

    // What you need to be able to do > checklist > span
    "Plot volume (or mass lost) against time and draw a smooth curve of best fit.": "부피(또는 줄어든 질량)를 시간에 대해 그리고 매끄러운 가장 잘 맞는 곡선을 그릴 수 있어요.",

    // What you need to be able to do > checklist > span
    "Find the rate at a given time, and the initial rate, from the gradient of a tangent, and give its unit.": "접선의 기울기로 특정 시간의 속도와 초기 속도를 구하고 단위를 쓸 수 있어요.",

    // What you need to be able to do > checklist > span
    "Compare runs that differ in concentration, temperature or surface area, and explain each result with collision theory.": "농도, 온도, 표면적이 다른 실험을 비교하고, 각 결과를 충돌 이론으로 설명할 수 있어요.",

    // What you need to be able to do > checklist > span
    "Work out percentage uncertainties and a percentage error, and say whether random error can explain a difference.": "백분율 불확도와 백분율 오차를 구하고, 우연 오차로 차이를 설명할 수 있는지 말할 수 있어요.",

    // What you need to be able to do > checklist > span
    "Identify random and systematic errors in a rate experiment, say which way each moves the result, and suggest improvements.": "속도 실험에서 우연 오차와 계통 오차를 찾아내고, 각각이 결과를 어느 쪽으로 움직이는지 말하고, 개선 방법을 제안할 수 있어요.",

    // What you need to be able to do > checklist > Additional HL > span
    "Use initial rates from experiments that change one concentration at a time to find an order of reaction.": "한 번에 농도 하나씩만 바꾼 실험의 초기 속도로 반응 차수를 구할 수 있어요.",

    // What you need to be able to do > checklist > Additional HL > span
    "Plot ln(1/<i>t</i>) (or ln <i>k</i>) against 1/<i>T</i> and use the gradient, −<i>E</i><sub>a</sub>/<i>R</i>, to find the activation energy.": "ln(1/<i>t</i>) (또는 ln <i>k</i>)를 1/<i>T</i>에 대해 그리고, 기울기 −<i>E</i><sub>a</sub>/<i>R</i>로 활성화 에너지를 구할 수 있어요.",

    // The chemistry behind it > data-toc attribute
    // The chemistry behind it > h2
    "The chemistry behind it": "바탕이 되는 화학",

    // The chemistry behind it > p
    "The <dfn data-def=\"The change in concentration of a particular reactant or product per unit time.\">rate of reaction</dfn> is the change in concentration of a reactant or product per unit time. You rarely measure concentration directly. Instead you follow a property that changes as the reaction goes on, and use it as a measure of the rate. This lab uses three.": "<dfn data-def=\"특정 반응물 또는 생성물의 농도가 단위 시간 동안 변하는 양.\">반응 속도 <span class=\"en-term\">(rate of reaction)</span></dfn>는 반응물 또는 생성물의 농도가 단위 시간당 변하는 양이에요. 농도를 직접 측정하는 경우는 드물어요. 대신 반응이 진행되면서 변하는 성질을 따라가며, 그 성질을 속도의 척도로 써요. 이 실험에서는 세 가지를 써요.",

    // The chemistry behind it > data-def attribute
    "The change in concentration of a particular reactant or product per unit time.": "특정 반응물 또는 생성물의 농도가 단위 시간 동안 변하는 양.",

    // The chemistry behind it > table > caption
    "Two reactions and what is measured": "두 가지 반응과 측정하는 것",

    // The chemistry behind it > table > th
    "Reaction": "반응",

    // The chemistry behind it > table > th
    "Property followed": "따라가는 성질",

    // The chemistry behind it > table > th
    "Why it works": "알맞은 이유",

    // The chemistry behind it > table > td
    "<span class=\"chem\">CaCO3(s) + 2HCl(aq) -&gt; CaCl2(aq) + H2O(l) + CO2(g)</span>": "<span class=\"chem\">CaCO3(s) + 2HCl(aq) -&gt; CaCl2(aq) + H2O(l) + CO2(g)</span>",

    // The chemistry behind it > table > td
    "volume of CO<sub>2</sub> in a gas syringe": "기체 주사기에 모인 CO<sub>2</sub>의 부피",

    // The chemistry behind it > table > td
    "one gas is made, and it is not very soluble, so the volume grows as the reaction goes": "기체가 한 가지만 생기고 물에 잘 녹지 않아서, 반응이 진행될수록 부피가 늘어요",

    // The chemistry behind it > table > td
    "(same reaction)": "(같은 반응)",

    // The chemistry behind it > table > td
    "mass lost from an open flask on a balance": "열린 플라스크의 질량을 저울로 측정해 줄어든 질량",

    // The chemistry behind it > table > td
    "CO<sub>2</sub> escapes, so the mass falls (a cotton wool plug stops acid spray escaping)": "CO<sub>2</sub>가 빠져나가므로 질량이 줄어요 (솜 마개는 산이 튀어 나가는 것을 막아 줘요)",

    // The chemistry behind it > table > td
    "<span class=\"chem\">Na2S2O3(aq) + 2HCl(aq) -&gt; 2NaCl(aq) + S(s) + SO2(g) + H2O(l)</span>": "<span class=\"chem\">Na2S2O3(aq) + 2HCl(aq) -&gt; 2NaCl(aq) + S(s) + SO2(g) + H2O(l)</span>",

    // The chemistry behind it > table > td
    "time for a cross under the flask to disappear": "플라스크 아래의 십자 표시가 사라질 때까지 걸리는 시간",

    // The chemistry behind it > table > td
    "fine sulfur makes the mixture cloudy; the same amount of sulfur hides the cross each time": "고운 황이 생겨 혼합물이 뿌옇게 흐려져요. 십자 표시를 가리는 황의 양은 매번 같아요",

    // The chemistry behind it > p
    "A rate from gas volume is in <span class=\"unit\">cm3 s-1</span> and from mass loss in <span class=\"unit\">g s-1</span>. These are proportional to the rate in <span class=\"unit\">mol dm-3 s-1</span>, so they are fine for comparing runs. In the clock reaction the same amount of reaction (the same cloudiness) has happened when the cross vanishes, so the average rate is proportional to 1/<i>t</i>. This is only a measure of the rate, not a rate in mol dm<sup>−3</sup> s<sup>−1</sup>.": "기체 부피로 구한 속도의 단위는 <span class=\"unit\">cm3 s-1</span>이고, 질량 감소로 구한 속도의 단위는 <span class=\"unit\">g s-1</span>이에요. 이 값들은 <span class=\"unit\">mol dm-3 s-1</span> 단위의 속도에 비례하므로 실험끼리 비교하기에는 충분해요. 시계 반응에서는 십자 표시가 사라질 때 같은 양의 반응(같은 정도의 흐림)이 일어난 상태이므로, 평균 속도는 1/<i>t</i>에 비례해요. 이것은 속도의 척도일 뿐, mol dm<sup>−3</sup> s<sup>−1</sup> 단위의 속도는 아니에요.",

    // The chemistry behind it > h3
    "Average rate, rate at an instant, initial rate": "평균 속도, 순간 속도, 초기 속도",

    // The chemistry behind it > li
    "The <b>average rate</b> over an interval is the change in the measured property divided by the time: the gradient of a chord joining two points on the curve.": "어떤 구간의 <b>평균 속도</b>는 측정한 성질의 변화량을 시간으로 나눈 값이에요. 곡선 위의 두 점을 잇는 현의 기울기예요.",

    // The chemistry behind it > li
    "The <b>rate at time <i>t</i></b> is the gradient of the <dfn data-def=\"A straight line that touches a curve at one point and has the same direction as the curve there.\">tangent</dfn> to the curve at that time.": "<b>시간 <i>t</i>에서의 속도</b>는 그 시간에서 곡선에 그은 <dfn data-def=\"곡선과 한 점에서만 닿고, 그 점에서 곡선과 같은 방향을 향하는 직선.\">접선 <span class=\"en-term\">(tangent)</span></dfn>의 기울기예요.",

    // The chemistry behind it > data-def attribute
    "A straight line that touches a curve at one point and has the same direction as the curve there.": "곡선과 한 점에서만 닿고, 그 점에서 곡선과 같은 방향을 향하는 직선.",

    // The chemistry behind it > li
    "The <b>initial rate</b> is the gradient of the tangent at <i>t</i> = 0, when every concentration is known exactly. It is what you use to compare experiments.": "<b>초기 속도</b>는 <i>t</i> = 0에서 그은 접선의 기울기예요. 이때는 모든 농도를 정확히 알고 있어요. 실험끼리 비교할 때는 이 값을 써요.",

    // The chemistry behind it > h3
    "Collision theory in this lab": "이 실험에서의 충돌 이론",

    // The chemistry behind it > p
    "Particles react when they collide with enough energy (at least the <dfn data-def=\"The minimum energy that colliding particles must have for the collision to lead to a reaction.\">activation energy</dfn>, <i>E</i><sub>a</sub>) and with a suitable orientation. Each factor you change affects either how often particles collide or what fraction of the collisions are successful.": "입자는 충분한 에너지(적어도 <dfn data-def=\"충돌하는 입자가 그 충돌로 반응이 일어나려면 가지고 있어야 하는 최소 에너지.\">활성화 에너지 <span class=\"en-term\">(activation energy)</span></dfn>, <i>E</i><sub>a</sub>)를 가지고 알맞은 방향으로 충돌할 때 반응해요. 바꾸는 요인마다 입자가 충돌하는 횟수에 영향을 주거나, 충돌 중 성공하는 비율에 영향을 줘요.",

    // The chemistry behind it > data-def attribute
    "The minimum energy that colliding particles must have for the collision to lead to a reaction.": "충돌하는 입자가 그 충돌로 반응이 일어나려면 가지고 있어야 하는 최소 에너지.",

    // The chemistry behind it > table > caption
    "Factors, collision theory and what you will see": "요인, 충돌 이론, 그래프에서 보게 될 모습",

    // The chemistry behind it > table > th
    "You change": "바꾸는 것",

    // The chemistry behind it > table > th
    "Effect on the particles": "입자에 미치는 영향",

    // The chemistry behind it > table > th
    "In the graph": "그래프에서",

    // The chemistry behind it > table > th
    "Concentration of HCl": "HCl의 농도",

    // The chemistry behind it > table > td
    "More H<sup>+</sup> ions in each cm<sup>3</sup>, so more frequent collisions with the surface of the solid. The fraction of collisions with energy of at least <i>E</i><sub>a</sub> is unchanged.": "각 cm<sup>3</sup> 속 H<sup>+</sup> 이온이 더 많아서 고체 표면과 더 자주 충돌해요. <i>E</i><sub>a</sub> 이상의 에너지를 가진 충돌의 비율은 그대로예요.",

    // The chemistry behind it > table > td
    "Steeper at the start. Same final volume (CaCO<sub>3</sub> is limiting).": "처음에 더 가팔라요. 최종 부피는 같아요 (CaCO<sub>3</sub>가 한계 반응물이에요).",

    // The chemistry behind it > table > th
    "Surface area of CaCO<sub>3</sub>": "CaCO<sub>3</sub>의 표면적",

    // The chemistry behind it > table > td
    "More CaCO<sub>3</sub> particles exposed to the acid, so more collisions per second. Same fraction successful.": "산에 노출되는 CaCO<sub>3</sub> 입자가 더 많아서 초당 충돌 횟수가 늘어요. 성공하는 비율은 같아요.",

    // The chemistry behind it > table > td
    "Much steeper at the start. Same final volume.": "처음에 훨씬 더 가팔라요. 최종 부피는 같아요.",

    // The chemistry behind it > table > th
    "Temperature": "온도",

    // The chemistry behind it > table > td
    "Particles move faster, so collisions are a little more frequent. The main effect is that a much larger fraction of collisions have energy of at least <i>E</i><sub>a</sub>.": "입자가 더 빨리 움직여서 충돌이 조금 더 자주 일어나요. 주된 효과는 <i>E</i><sub>a</sub> 이상의 에너지를 가진 충돌의 비율이 훨씬 커진다는 것이에요.",

    // The chemistry behind it > table > td
    "Steeper at the start. Same final volume.": "처음에 더 가팔라요. 최종 부피는 같아요.",

    // The chemistry behind it > p
    "The full story is on the topic page: <a href=\"../topics/r2-2.html#rate\">rate and tangents</a>, <a href=\"../topics/r2-2.html#collisions\">collision theory</a>, <a href=\"../topics/r2-2.html#factors\">factors that change the rate</a> and <a href=\"../topics/r2-2.html#maxwell-boltzmann\">activation energy and the Maxwell–Boltzmann distribution</a>.": "자세한 내용은 단원 페이지에 있어요. <a href=\"../topics/r2-2.html#rate\">속도와 접선</a>, <a href=\"../topics/r2-2.html#collisions\">충돌 이론</a>, <a href=\"../topics/r2-2.html#factors\">속도에 영향을 주는 요인</a>, <a href=\"../topics/r2-2.html#maxwell-boltzmann\">활성화 에너지와 맥스웰–볼츠만 분포</a>를 보세요.",

    // The chemistry behind it > Additional HL > h3
    "Additional HL: rate equations and the Arrhenius equation": "HL 추가: 속도 식과 아레니우스 식",

    // The chemistry behind it > Additional HL > p
    "The <dfn data-def=\"The exponent to which the concentration of a reactant is raised in the rate equation.\">order</dfn> with respect to a reactant is found from experiments, not from the balanced equation. In the initial-rates method you change one starting concentration at a time and compare the initial rates. If doubling a concentration doubles the rate, the order is 1. If it multiplies the rate by 4, the order is 2. If it does nothing, the order is 0.": "반응물에 대한 <dfn data-def=\"속도 식에서 반응물의 농도에 붙는 지수.\">차수 <span class=\"en-term\">(order)</span></dfn>는 균형 맞춘 반응식이 아니라 실험으로 구해요. 초기 속도법에서는 처음 농도를 한 번에 하나씩만 바꾸고 초기 속도를 비교해요. 농도를 2배로 했을 때 속도가 2배가 되면 차수는 1이에요. 속도가 4배가 되면 차수는 2예요. 속도에 아무 영향이 없으면 차수는 0이에요.",

    // The chemistry behind it > Additional HL > data-def attribute
    "The exponent to which the concentration of a reactant is raised in the rate equation.": "속도 식에서 반응물의 농도에 붙는 지수.",

    // The chemistry behind it > Additional HL > p
    "The rate constant <i>k</i> depends on temperature. The Arrhenius equation, <i>k</i> = <i>A</i>e<sup>−<i>E</i><sub>a</sub>/<i>RT</i></sup>, has a straight-line form that you plot.": "속도 상수 <i>k</i>는 온도에 따라 달라져요. 아레니우스 식 <i>k</i> = <i>A</i>e<sup>−<i>E</i><sub>a</sub>/<i>RT</i></sup>는 직선 형태로 바꾸어 그래프로 그릴 수 있어요.",

    // The chemistry behind it > equation > Additional HL > maths line
    "ln <i>k</i> = −<span class=\"frac\"><span><i>E</i><sub>a</sub></span><span><i>R</i></span></span> × <span class=\"frac\"><span>1</span><span><i>T</i></span></span> + ln <i>A</i>": "ln <i>k</i> = −<span class=\"frac\"><span><i>E</i><sub>a</sub></span><span><i>R</i></span></span> × <span class=\"frac\"><span>1</span><span><i>T</i></span></span> + ln <i>A</i>",

    // The chemistry behind it > equation > Additional HL > dt
    "gradient": "기울기",

    // The chemistry behind it > equation > Additional HL > dd
    "−<i>E</i><sub>a</sub>/<i>R</i> <span class=\"unit\">K</span> (a graph of ln <i>k</i> against 1/<i>T</i>)": "−<i>E</i><sub>a</sub>/<i>R</i> <span class=\"unit\">K</span> (ln <i>k</i>를 1/<i>T</i>에 대해 그린 그래프)",

    // The chemistry behind it > equation > Additional HL > dd
    "gas constant, 8.31 <span class=\"unit\">J K-1 mol-1</span>": "기체 상수, 8.31 <span class=\"unit\">J K-1 mol-1</span>",

    // The chemistry behind it > equation > Additional HL > dd
    "temperature <span class=\"unit\">K</span>": "온도 <span class=\"unit\">K</span>",

    // The chemistry behind it > data booklet note > Additional HL > p
    "The data booklet gives the Arrhenius equation and its logarithmic (straight-line) form, and the gas constant <i>R</i> = 8.31 <span class=\"unit\">J K-1 mol-1</span>. Check your own copy. You need to know how to use them, not to memorize them.": "데이터 소책자에는 아레니우스 식과 그 로그 형태(직선 형태), 기체 상수 <i>R</i> = 8.31 <span class=\"unit\">J K-1 mol-1</span>이 나와 있어요. 가지고 있는 소책자로 확인해 보세요. 외울 필요는 없고, 사용할 줄 알아야 해요.",

    // The chemistry behind it > Additional HL > p
    "In the clock reaction the same amount of reaction happens in the time <i>t</i>, so the rate constant is proportional to 1/<i>t</i>. A graph of ln(1/<i>t</i>) against 1/<i>T</i> therefore has the same gradient, −<i>E</i><sub>a</sub>/<i>R</i>, as a graph of ln <i>k</i>. See <a href=\"../topics/r2-2h.html#rate-equations\">rate equations</a>, <a href=\"../topics/r2-2h.html#orders\">orders</a> and <a href=\"../topics/r2-2h.html#arrhenius\">the Arrhenius equation</a>.": "시계 반응에서는 시간 <i>t</i> 동안 같은 양의 반응이 일어나므로 속도 상수는 1/<i>t</i>에 비례해요. 따라서 ln(1/<i>t</i>)를 1/<i>T</i>에 대해 그린 그래프는 ln <i>k</i> 그래프와 같은 기울기 −<i>E</i><sub>a</sub>/<i>R</i>을 가져요. <a href=\"../topics/r2-2h.html#rate-equations\">속도 식</a>, <a href=\"../topics/r2-2h.html#orders\">차수</a>, <a href=\"../topics/r2-2h.html#arrhenius\">아레니우스 식</a>을 보세요.",

    // Aim, variables and safety > data-toc attribute
    // Aim, variables and safety > h2
    "Aim, variables and safety": "목표, 변인, 안전",

    // Aim, variables and safety > p
    "<strong>Aim:</strong> to measure how the rate of a reaction depends on the concentration of a reactant, the temperature and the surface area of a solid, and to explain the results with collision theory. These are typical school practicals; your teacher may use a different set.": "<strong>목표:</strong> 반응 속도가 반응물의 농도, 온도, 고체의 표면적에 따라 어떻게 달라지는지 측정하고, 그 결과를 충돌 이론으로 설명하는 것이에요. 학교에서 흔히 하는 실험이며, 선생님이 다른 실험을 쓸 수도 있어요.",

    // Aim, variables and safety > table > caption
    "Variables: marble chips and hydrochloric acid": "변인: 대리석 조각과 염산",

    // Aim, variables and safety > table > th
    "Type": "종류",

    // Aim, variables and safety > table > th
    "Variable": "변인",

    // Aim, variables and safety > table > th
    "How it is measured or kept the same": "측정하는 방법 또는 같게 유지하는 방법",

    // Aim, variables and safety > table > th
    "Independent": "독립 변인",

    // Aim, variables and safety > table > td
    "one of: [HCl], temperature, form of CaCO<sub>3</sub>": "다음 중 하나: [HCl], 온도, CaCO<sub>3</sub>의 형태",

    // Aim, variables and safety > table > td
    "change one at a time: 0.50 to 2.00 <span class=\"unit\">mol dm-3</span>; 20 to 50 °C; large chips, small chips, powder": "한 번에 하나씩 바꿔요: 0.50~2.00 <span class=\"unit\">mol dm-3</span>, 20~50 °C, 큰 조각·작은 조각·가루",

    // Aim, variables and safety > table > th
    "Dependent": "종속 변인",

    // Aim, variables and safety > table > td
    "volume of CO<sub>2</sub> (or mass lost) against time": "시간에 따른 CO<sub>2</sub>의 부피(또는 줄어든 질량)",

    // Aim, variables and safety > table > td
    "gas syringe (±0.5 <span class=\"unit\">cm3</span>) or balance (±0.01 g), and a stopwatch": "기체 주사기 (±0.5 <span class=\"unit\">cm3</span>) 또는 저울 (±0.01 g), 그리고 초시계",

    // Aim, variables and safety > table > th
    "Controlled": "통제 변인",

    // Aim, variables and safety > table > td
    "mass of CaCO<sub>3</sub>": "CaCO<sub>3</sub>의 질량",

    // Aim, variables and safety > table > td
    "0.250 g each time, on the same balance": "매번 0.250 g, 같은 저울 사용",

    // Aim, variables and safety > table > td
    "volume of acid": "산의 부피",

    // Aim, variables and safety > table > td
    "50.0 <span class=\"unit\">cm3</span> in a measuring cylinder; acid is in excess, so the final volume is the same": "눈금실린더로 잰 50.0 <span class=\"unit\">cm3</span>. 산이 과량이므로 최종 부피는 같아요",

    // Aim, variables and safety > table > td
    "the other two factors": "나머지 두 요인",

    // Aim, variables and safety > table > td
    "for example, when changing [HCl], keep 20 °C and the same chips": "예를 들어 [HCl]을 바꿀 때는 20 °C와 같은 조각을 유지해요",

    // Aim, variables and safety > table > td
    "same apparatus and same observer": "같은 장치, 같은 관찰자",

    // Aim, variables and safety > table > td
    "same flask, syringe and bung; the same person reads and times": "같은 플라스크, 주사기, 고무마개를 쓰고, 같은 사람이 읽고 시간을 재요",

    // Aim, variables and safety > table > caption
    "Variables: sodium thiosulfate and hydrochloric acid": "변인: 싸이오황산 나트륨과 염산",

    // Aim, variables and safety > table > td
    "volume (so concentration) of thiosulfate, or temperature": "싸이오황산 나트륨의 부피(곧 농도) 또는 온도",

    // Aim, variables and safety > table > td
    "10 to 50 <span class=\"unit\">cm3</span> of 0.100 <span class=\"unit\">mol dm-3</span> Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub>, made up to 50.0 <span class=\"unit\">cm3</span> with water; 20 to 50 °C": "0.100 <span class=\"unit\">mol dm-3</span> Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub> 10~50 <span class=\"unit\">cm3</span>를 물로 50.0 <span class=\"unit\">cm3</span>가 되게 맞춰요. 20~50 °C",

    // Aim, variables and safety > table > td
    "time, <i>t</i>, for the cross to disappear": "십자 표시가 사라질 때까지 걸리는 시간 <i>t</i>",

    // Aim, variables and safety > table > td
    "stopwatch; the rate is judged from 1/<i>t</i>": "초시계. 속도는 1/<i>t</i>로 판단해요",

    // Aim, variables and safety > table > td
    "total volume, and the acid added": "전체 부피와 넣는 산",

    // Aim, variables and safety > table > td
    "always 50.0 <span class=\"unit\">cm3</span> of solution and 5.0 <span class=\"unit\">cm3</span> of 1.0 <span class=\"unit\">mol dm-3</span> HCl": "항상 용액 50.0 <span class=\"unit\">cm3</span>와 1.0 <span class=\"unit\">mol dm-3</span> HCl 5.0 <span class=\"unit\">cm3</span>",

    // Aim, variables and safety > table > td
    "the cross, the flask and the observer": "십자 표시, 플라스크, 관찰자",

    // Aim, variables and safety > table > td
    "same paper, same flask, same person, same lighting, looking from directly above": "같은 종이, 같은 플라스크, 같은 사람, 같은 조명, 바로 위에서 내려다보기",

    // Aim, variables and safety > h3
    "Equipment": "기구",

    // Aim, variables and safety > li
    "Conical flask (100 or 250 <span class=\"unit\">cm3</span>), one-hole bung and 100 <span class=\"unit\">cm3</span> gas syringe (or a balance reading to 0.01 g and cotton wool), and a balance reading to 0.001 g to weigh the CaCO<sub>3</sub>": "삼각 플라스크 (100 또는 250 <span class=\"unit\">cm3</span>), 구멍이 하나인 고무마개와 100 <span class=\"unit\">cm3</span> 기체 주사기 (또는 0.01 g까지 읽는 저울과 솜), 그리고 CaCO<sub>3</sub>를 달기 위해 0.001 g까지 읽는 저울",

    // Aim, variables and safety > li
    "Marble chips (large and small) and powdered CaCO<sub>3</sub>; hydrochloric acid, 0.50 to 2.00 <span class=\"unit\">mol dm-3</span>": "대리석 조각(큰 것과 작은 것)과 가루 CaCO<sub>3</sub>, 염산 0.50~2.00 <span class=\"unit\">mol dm-3</span>",

    // Aim, variables and safety > li
    "0.100 <span class=\"unit\">mol dm-3</span> sodium thiosulfate solution, 1.0 <span class=\"unit\">mol dm-3</span> hydrochloric acid, paper with a black cross": "0.100 <span class=\"unit\">mol dm-3</span> 싸이오황산 나트륨 수용액, 1.0 <span class=\"unit\">mol dm-3</span> 염산, 검은 십자 표시가 있는 종이",

    // Aim, variables and safety > li
    "Measuring cylinders, water bath, thermometer (±0.5 °C) or temperature probe, stopwatch": "눈금실린더, 수조, 온도계(±0.5 °C) 또는 온도 프로브, 초시계",

    // Aim, variables and safety > p
    "Wear eye protection. Hydrochloric acid at 1 to 2 <span class=\"unit\">mol dm-3</span> irritates the skin and eyes: wipe up spills at once and rinse splashes with plenty of water. The reaction of thiosulfate with acid gives off sulfur dioxide, a toxic gas that can trigger asthma. Use only the small volumes in the method, work in a well-ventilated room or fume cupboard, keep your face away from the flask, and put the finished mixtures in the waste container your teacher gives you (the sulfur does not dissolve and can block a sink). Fit the bung quickly and keep the gas syringe plunger moving freely; a stuck plunger can pop the bung out or crack the glass. Warm water baths (up to 50 °C here) can scald, so hold flasks with a cloth or tongs, and never heat the acid directly in a flame.": "보안경을 쓰세요. 1~2 <span class=\"unit\">mol dm-3</span> 염산은 피부와 눈을 자극해요. 흘리면 바로 닦고, 튀었으면 물로 충분히 씻어 내세요. 싸이오황산 나트륨과 산이 반응하면 이산화 황이 나오는데, 이것은 독성 기체이고 천식을 일으킬 수 있어요. 방법에 적힌 적은 부피만 쓰고, 환기가 잘되는 방이나 흄 후드에서 실험하고, 얼굴을 플라스크에서 멀리 두고, 다 쓴 혼합물은 선생님이 주신 폐액 용기에 넣으세요(황은 녹지 않아서 싱크대를 막을 수 있어요). 고무마개는 재빨리 끼우고, 기체 주사기 피스톤이 자유롭게 움직이는지 확인하세요. 피스톤이 걸리면 마개가 튀어 나가거나 유리가 깨질 수 있어요. 따뜻한 물 중탕(여기서는 최대 50 °C)은 화상을 입을 수 있으니 플라스크는 천이나 집게로 잡고, 산을 불꽃으로 직접 가열하지 마세요.",

    // Method > h2
    // widget string (assets/js/widgets-lab-rates.js)
    "Method": "방법",

    // Method > h3
    "A. Gas syringe: marble chips and hydrochloric acid": "A. 기체 주사기: 대리석 조각과 염산",

    // Method > li
    "Set up the flask, bung and gas syringe. Check for leaks: seal the flask, push the plunger in a little and release it. It should spring back. <em>Why:</em> gas that leaks is never measured.": "플라스크, 고무마개, 기체 주사기를 설치해요. 새는 곳이 없는지 확인해요. 플라스크를 막고 피스톤을 조금 밀어 넣었다가 놓으면 되돌아와야 해요. <em>이유:</em> 새어 나간 기체는 측정할 수 없어요.",

    // Method > li
    "Weigh 0.250 g of CaCO<sub>3</sub> on a balance that reads to 0.001 g. <em>Why:</em> the same mass gives the same total volume of gas, so differences are due to the rate.": "0.001 g까지 읽는 저울로 CaCO<sub>3</sub> 0.250 g을 달아요. <em>이유:</em> 질량이 같으면 기체의 전체 부피가 같으므로, 차이는 속도 때문이에요.",

    // Method > li
    "Measure 50.0 <span class=\"unit\">cm3</span> of hydrochloric acid into the flask. For the temperature runs, warm the acid in a water bath and check it with a thermometer before you start. <em>Why:</em> the starting temperature must be known and steady.": "염산 50.0 <span class=\"unit\">cm3</span>를 플라스크에 넣어요. 온도를 바꾸는 실험에서는 산을 수조에서 데우고, 시작 전에 온도계로 확인해요. <em>이유:</em> 처음 온도를 알고 있고 일정해야 해요.",

    // Method > li
    "Add the CaCO<sub>3</sub>, fit the bung at once and start the stopwatch. <em>Why:</em> the reaction starts on contact, so every second spent fitting the bung is gas not measured.": "CaCO<sub>3</sub>를 넣고 바로 고무마개를 끼운 다음 초시계를 시작해요. <em>이유:</em> 반응은 닿는 순간 시작되므로, 마개를 끼우는 데 쓴 시간만큼 기체는 측정되지 않아요.",

    // Method > li
    "Read the syringe every 10 s (every 5 s or less for powder) until the volume stops rising. <em>Why:</em> the curve must have enough points to show its shape and where it flattens.": "부피가 더 이상 늘지 않을 때까지 10 s마다(가루는 5 s 이하마다) 주사기를 읽어요. <em>이유:</em> 곡선의 모양과 평평해지는 지점이 보이려면 측정점이 충분해야 해요.",

    // Method > li
    "Repeat, changing one thing: the acid concentration (0.50, 1.00, 1.50, 2.00 <span class=\"unit\">mol dm-3</span>), the temperature, or the form of CaCO<sub>3</sub>.": "한 가지만 바꿔서 반복해요. 산의 농도(0.50, 1.00, 1.50, 2.00 <span class=\"unit\">mol dm-3</span>), 온도, 또는 CaCO<sub>3</sub>의 형태예요.",

    // Method > h3
    "B. Balance: mass lost": "B. 저울: 줄어든 질량",

    // Method > li
    "Place the flask with the acid on the balance with a loose cotton wool plug in the neck. Add the CaCO<sub>3</sub> and plug the flask. <em>Why:</em> cotton wool lets CO<sub>2</sub> out but keeps acid spray in.": "산이 든 플라스크를 목에 솜 마개를 느슨하게 끼워 저울 위에 올려요. CaCO<sub>3</sub>를 넣고 플라스크를 막아요. <em>이유:</em> 솜은 CO<sub>2</sub>는 내보내고 산이 튀는 것은 막아 줘요.",

    // Method > li
    "Press the balance to zero (or note the reading), start the stopwatch and record the mass at fixed intervals. The mass lost is the first reading minus the later ones.": "저울을 영점으로 맞추고(또는 눈금을 적어 두고), 초시계를 시작해서 일정한 간격으로 질량을 기록해요. 줄어든 질량은 처음 측정값에서 나중 측정값을 뺀 값이에요.",

    // Method > h3
    "C. Disappearing cross: sodium thiosulfate and hydrochloric acid": "C. 사라지는 십자 표시: 싸이오황산 나트륨과 염산",

    // Method > li
    "Put the flask on the paper cross. Measure <i>V</i> <span class=\"unit\">cm3</span> of 0.100 <span class=\"unit\">mol dm-3</span> sodium thiosulfate into it and add water to make 50.0 <span class=\"unit\">cm3</span>. <em>Why:</em> the total volume is fixed, so the volume of thiosulfate stands for its concentration.": "플라스크를 종이의 십자 표시 위에 놓아요. 0.100 <span class=\"unit\">mol dm-3</span> 싸이오황산 나트륨 <i>V</i> <span class=\"unit\">cm3</span>를 넣고 물을 더해 50.0 <span class=\"unit\">cm3</span>가 되게 해요. <em>이유:</em> 전체 부피가 고정되어 있으므로 싸이오황산 나트륨의 부피가 곧 농도를 나타내요.",

    // Method > li
    "For temperature runs, bring the flask to the chosen temperature in a water bath and record it.": "온도를 바꾸는 실험에서는 플라스크를 수조에서 정해 둔 온도로 맞추고 그 온도를 기록해요.",

    // Method > li
    "Add 5.0 <span class=\"unit\">cm3</span> of 1.0 <span class=\"unit\">mol dm-3</span> hydrochloric acid, swirl once and start the stopwatch together.": "1.0 <span class=\"unit\">mol dm-3</span> 염산 5.0 <span class=\"unit\">cm3</span>를 넣고, 한 번 흔들면서 동시에 초시계를 시작해요.",

    // Method > li
    "Look straight down through the mixture. Stop the stopwatch when the cross can no longer be seen. <em>Why:</em> by then the same amount of sulfur has formed each time, so 1/<i>t</i> is a measure of the rate.": "혼합물을 바로 위에서 내려다봐요. 십자 표시가 더 이상 보이지 않으면 초시계를 멈춰요. <em>이유:</em> 그때는 매번 같은 양의 황이 생긴 상태이므로, 1/<i>t</i>가 속도의 척도가 돼요.",

    // Method > li
    "Repeat each condition, and take a mean of the times that agree.": "각 조건을 반복하고, 서로 가까운 시간들의 평균을 구해요.",

    // Run the experiment > data-toc attribute
    // Run the experiment > h2
    "Run the experiment": "실험 해 보기",

    // Run the experiment > p
    "Choose the conditions, then press Start. The stopwatch runs faster than real time. Readings go into the table and the graph. Every new run gives slightly different data, just as in a real lab: the model has a different small random error and some systematic effects each time.": "조건을 고르고 시작을 누르세요. 초시계는 실제 시간보다 빠르게 흘러가요. 측정값은 표와 그래프에 들어가요. 실제 실험실처럼 새로 실행할 때마다 자료가 조금씩 달라요. 모형에는 매번 다른 작은 우연 오차와 몇 가지 계통 효과가 들어 있어요.",

    // Run the experiment > widget > data-title attribute
    "Marble chips and hydrochloric acid": "대리석 조각과 염산",

    // Run the experiment > widget > figcaption
    "Choose a method, the acid concentration, the temperature and the form of CaCO₃, then Start. Use “Show best-fit curve” and “Show tangent”, and move the slider: the gradient is worked out from the triangle on the graph. “Log the initial rate” stores the tangent at 0 s, and the lower graph plots the logged runs. The model hides its true initial rate until you press the reveal button. In the model the gas is read at room temperature, and some of it is lost before the bung is on and some stays dissolved, as in a real syringe.": "방법, 산의 농도, 온도, CaCO₃의 형태를 고른 다음 시작을 누르세요. “가장 잘 맞는 곡선 보기”와 “접선 보기”를 쓰고 슬라이더를 움직여 보세요. 기울기는 그래프 위의 삼각형에서 계산해요. “초기 속도 기록”은 0 s에서의 접선을 저장하고, 아래 그래프는 기록한 실험들을 그려 줘요. 모형의 참 초기 속도는 공개 버튼을 누르기 전까지 숨겨져 있어요. 모형에서는 기체를 실온에서 읽고, 실제 주사기처럼 일부는 마개를 끼우기 전에 사라지고 일부는 녹아 있어요.",

    // Run the experiment > h3
    "Runs to try": "해 볼 실험",

    // Run the experiment > li
    "1.00 <span class=\"unit\">mol dm-3</span>, 20 °C, large chips, gas syringe. Draw the best-fit curve and a tangent at 0 s and at 100 s. Why are the two gradients different?": "1.00 <span class=\"unit\">mol dm-3</span>, 20 °C, 큰 조각, 기체 주사기. 가장 잘 맞는 곡선을 그리고, 0 s와 100 s에서 접선을 그려 보세요. 두 기울기는 왜 다를까요?",

    // Run the experiment > li
    "Repeat at 0.50, 1.50 and 2.00 <span class=\"unit\">mol dm-3</span>, logging each initial rate. Compare the final volumes, then compare the initial rates with the concentrations. How many times faster is 2.00 than 0.50?": "0.50, 1.50, 2.00 <span class=\"unit\">mol dm-3</span>에서 반복하며 초기 속도를 각각 기록하세요. 최종 부피를 비교한 다음, 초기 속도를 농도와 비교해 보세요. 2.00은 0.50보다 몇 배 빠를까요?",

    // Run the experiment > li
    "Change to small chips, then powder (use a shorter reading interval). What happens to the shape of the curve and to the final volume?": "작은 조각으로 바꾼 다음 가루로 바꿔 보세요(측정 간격은 더 짧게). 곡선 모양과 최종 부피는 어떻게 될까요?",

    // Run the experiment > li
    "Change the temperature to 30, 40 and 50 °C. Does a rise of 10 °C always change the rate by the same factor?": "온도를 30, 40, 50 °C로 바꿔 보세요. 10 °C 오를 때마다 속도는 항상 같은 배수로 변할까요?",

    // Run the experiment > li
    "Switch to the balance. How many different values does the mass lost take? Why is the gradient less certain than with the syringe?": "저울로 바꿔 보세요. 줄어든 질량은 서로 다른 값을 몇 가지나 가질까요? 주사기를 쓸 때보다 기울기가 덜 확실한 이유는 무엇일까요?",

    // Run the experiment > widget > data-title attribute
    "Sodium thiosulfate and hydrochloric acid: disappearing cross": "싸이오황산 나트륨과 염산: 사라지는 십자 표시",

    // Run the experiment > widget > figcaption
    "Choose the volume of thiosulfate and the temperature, then add the acid. When the cross vanishes the time goes into the table. Plot 1/<i>t</i> against concentration for one temperature and add the line of best fit. Each new batch has a slightly different set of hidden constants. The model judges the end point with about 4 % random scatter and lets the mixture cool a little during the run.": "싸이오황산 나트륨의 부피와 온도를 고른 다음 산을 넣으세요. 십자 표시가 사라지면 그 시간이 표에 들어가요. 한 온도에서 1/<i>t</i>를 농도에 대해 그리고 가장 잘 맞는 직선을 더해 보세요. 새 묶음마다 숨은 상수가 조금씩 달라요. 모형은 끝점을 약 4 %의 우연 흩어짐으로 판단하고, 실험 중에 혼합물이 조금 식도록 해요.",

    // Run the experiment > key idea > p
    "Rate and time are inverse: a faster reaction takes a shorter time. In a clock experiment plot 1/<i>t</i> (or compare ratios of 1/<i>t</i>), not <i>t</i>. A straight line through the origin for 1/<i>t</i> against concentration shows the rate is proportional to the concentration.": "속도와 시간은 반비례해요. 반응이 빠를수록 걸리는 시간은 짧아요. 시계 실험에서는 <i>t</i>가 아니라 1/<i>t</i>를 그려요(또는 1/<i>t</i>의 비를 비교해요). 1/<i>t</i>를 농도에 대해 그렸을 때 원점을 지나는 직선이 나오면 속도가 농도에 비례한다는 뜻이에요.",

    // Run the experiment > Additional HL > h3
    "Additional HL: a temperature series": "HL 추가: 온도 변화 실험",

    // Run the experiment > widget > Additional HL > data-title attribute
    "Arrhenius plot from the clock reaction": "시계 반응으로 그리는 아레니우스 그래프",

    // Run the experiment > widget > Additional HL > figcaption
    "Each run gives a time at a different temperature. The table converts it to 1/<i>T</i> and ln(1/<i>t</i>). Add the line of best fit, then calculate <i>E</i><sub>a</sub> = −gradient × <i>R</i> before you compare with the model. Try the narrow temperature range: why is the result less reliable?": "각 실험은 서로 다른 온도에서의 시간을 줘요. 표가 이를 1/<i>T</i>와 ln(1/<i>t</i>)로 바꿔 줘요. 가장 잘 맞는 직선을 더한 다음, 모형과 비교하기 전에 <i>E</i><sub>a</sub> = −기울기 × <i>R</i>을 계산해 보세요. 좁은 온도 범위도 해 보세요. 결과가 덜 믿을 만한 이유는 무엇일까요?",

    // Processing the data > data-toc attribute
    // Processing the data > h2
    "Processing the data": "자료 처리",

    // Processing the data > p
    "On a volume–time graph the curve is steepest at the start and becomes flat when the limiting reactant (here CaCO<sub>3</sub>) is used up. Draw a smooth curve through the points, not a join-the-dots line. To find a rate at one time, draw a tangent, make it long, pick two points <em>on the line</em> that are far apart, and divide the change in <i>y</i> by the change in <i>x</i>.": "부피–시간 그래프에서 곡선은 처음에 가장 가파르고, 한계 반응물(여기서는 CaCO<sub>3</sub>)이 다 쓰이면 평평해져요. 점들을 이은 꺾은선이 아니라 점들을 지나는 매끄러운 곡선을 그리세요. 한 시간에서의 속도를 구하려면 접선을 그리되 길게 그리고, <em>선 위에서</em> 멀리 떨어진 두 점을 골라 <i>y</i>의 변화량을 <i>x</i>의 변화량으로 나누세요.",

    // Processing the data > table > caption
    "CO<sub>2</sub> from 0.250 g of large marble chips and 50.0 cm<sup>3</sup> of 1.00 mol dm<sup>−3</sup> HCl at 20 °C (syringe ±0.5 cm<sup>3</sup>)": "20 °C에서 큰 대리석 조각 0.250 g과 1.00 mol dm<sup>−3</sup> HCl 50.0 cm<sup>3</sup>로 얻은 CO<sub>2</sub> (주사기 ±0.5 cm<sup>3</sup>)",

    // Processing the data > table > th
    // widget string (assets/js/widgets-lab-rates.js)
    "Time / s": "시간 / s",

    // Processing the data > table > th
    "Volume / cm<sup>3</sup>": "부피 / cm<sup>3</sup>",

    // Processing the data > worked example > h3
    "Rate at 60 s from a tangent": "접선으로 구하는 60 s에서의 속도",

    // Processing the data > worked example > p
    "Use the table above. A smooth curve is drawn through the points. The tangent to the curve at 60 s passes through (20 s, 13 <span class=\"unit\">cm3</span>) and (100 s, 44 <span class=\"unit\">cm3</span>). (a) Find the rate of formation of CO<sub>2</sub> at 60 s in <span class=\"unit\">cm3 s-1</span>. (b) Compare it with the average rate over the first 60 s. (c) Express (a) as a rate of loss of HCl in <span class=\"unit\">mol dm-3 s-1</span>, using 24.0 <span class=\"unit\">dm3 mol-1</span> for the molar volume of a gas at room temperature (a textbook value).": "위 표를 이용하세요. 점들을 지나는 매끄러운 곡선을 그렸어요. 60 s에서 곡선에 그은 접선은 (20 s, 13 <span class=\"unit\">cm3</span>)과 (100 s, 44 <span class=\"unit\">cm3</span>)을 지나요. (a) 60 s에서 CO<sub>2</sub>의 생성 속도를 <span class=\"unit\">cm3 s-1</span> 단위로 구하시오 (find). (b) 처음 60 s 동안의 평균 속도와 비교하시오 (compare). (c) 실온에서 기체의 몰 부피를 24.0 <span class=\"unit\">dm3 mol-1</span>(교과서 값)로 하여, (a)를 HCl의 소모 속도로 <span class=\"unit\">mol dm-3 s-1</span> 단위로 나타내시오 (express).",

    // Processing the data > worked example > data-title attribute
    "Take the gradient of the tangent": "접선의 기울기 구하기",

    // Processing the data > worked example > p
    "The rate at an instant is the gradient of the tangent there. Use two points far apart on the tangent, not two data points.": "한 순간의 속도는 그 지점에서 그은 접선의 기울기예요. 자료의 두 점이 아니라, 접선 위에서 멀리 떨어진 두 점을 쓰세요.",

    // Processing the data > worked example > maths line
    "gradient = Δ<i>V</i> ÷ Δ<i>t</i> = (44 − 13) ÷ (100 − 20) = 31 ÷ 80 = 0.3875 <span class=\"unit\">cm3 s-1</span>": "기울기 = Δ<i>V</i> ÷ Δ<i>t</i> = (44 − 13) ÷ (100 − 20) = 31 ÷ 80 = 0.3875 <span class=\"unit\">cm3 s-1</span>",

    // Processing the data > worked example > data-title attribute
    "Round to the data": "자료에 맞춰 반올림하기",

    // Processing the data > worked example > p
    "The points are read from a graph to about 2 significant figures.": "점들은 그래프에서 유효 숫자 약 2자리로 읽었어요.",

    // Processing the data > worked example > maths line
    "rate at 60 s = <b>0.39 <span class=\"unit\">cm3 s-1</span></b>": "60 s에서의 속도 = <b>0.39 <span class=\"unit\">cm3 s-1</span></b>",

    // Processing the data > worked example > data-title attribute
    "Find the average rate for 0 to 60 s": "0~60 s의 평균 속도 구하기",

    // Processing the data > worked example > p
    "The average rate is the gradient of the chord from the start to 60 s.": "평균 속도는 시작점에서 60 s까지 이은 현의 기울기예요.",

    // Processing the data > worked example > maths line
    "average rate = (29 − 0) ÷ (60 − 0) = 0.483 → <b>0.48 <span class=\"unit\">cm3 s-1</span></b>": "평균 속도 = (29 − 0) ÷ (60 − 0) = 0.483 → <b>0.48 <span class=\"unit\">cm3 s-1</span></b>",

    // Processing the data > worked example > p
    "The average over the first minute is higher than the rate at 60 s, because the rate keeps falling as acid and CaCO<sub>3</sub> are used up and the surface of the chips shrinks.": "처음 1분 동안의 평균은 60 s에서의 속도보다 높아요. 산과 CaCO<sub>3</sub>가 소모되고 조각의 표면이 줄어들면서 속도가 계속 떨어지기 때문이에요.",

    // Processing the data > worked example > data-title attribute
    "Change cm³ of gas into moles of HCl": "기체 cm³를 HCl의 몰로 바꾸기",

    // Processing the data > worked example > p
    "The equation gives 1 mol of CO<sub>2</sub> for every 2 mol of HCl, so HCl is used twice as fast as CO<sub>2</sub> is made.": "반응식에서 HCl 2 mol마다 CO<sub>2</sub> 1 mol이 생기므로, HCl은 CO<sub>2</sub>가 생기는 속도의 2배로 소모돼요.",

    // Processing the data > worked example > maths line
    "<i>n</i>(CO<sub>2</sub>) per second = 0.3875 × 10<sup>−3</sup> <span class=\"unit\">dm3 s-1</span> ÷ 24.0 <span class=\"unit\">dm3 mol-1</span> = 1.615 × 10<sup>−5</sup> <span class=\"unit\">mol s-1</span>": "초당 <i>n</i>(CO<sub>2</sub>) = 0.3875 × 10<sup>−3</sup> <span class=\"unit\">dm3 s-1</span> ÷ 24.0 <span class=\"unit\">dm3 mol-1</span> = 1.615 × 10<sup>−5</sup> <span class=\"unit\">mol s-1</span>",

    // Processing the data > worked example > maths line
    "<i>n</i>(HCl) used per second = 2 × 1.615 × 10<sup>−5</sup> = 3.229 × 10<sup>−5</sup> <span class=\"unit\">mol s-1</span>": "초당 소모된 <i>n</i>(HCl) = 2 × 1.615 × 10<sup>−5</sup> = 3.229 × 10<sup>−5</sup> <span class=\"unit\">mol s-1</span>",

    // Processing the data > worked example > data-title attribute
    "Divide by the volume of acid": "산의 부피로 나누기",

    // Processing the data > worked example > p
    "Rate in <span class=\"unit\">mol dm-3 s-1</span> is the change in concentration per second. The acid volume is 50.0 <span class=\"unit\">cm3</span> = 0.0500 <span class=\"unit\">dm3</span>.": "<span class=\"unit\">mol dm-3 s-1</span> 단위의 속도는 초당 농도 변화량이에요. 산의 부피는 50.0 <span class=\"unit\">cm3</span> = 0.0500 <span class=\"unit\">dm3</span>예요.",

    // Processing the data > worked example > maths line
    "rate = 3.229 × 10<sup>−5</sup> ÷ 0.0500 = 6.458 × 10<sup>−4</sup> → <b>6.5 × 10<sup>−4</sup> <span class=\"unit\">mol dm-3 s-1</span></b>": "속도 = 3.229 × 10<sup>−5</sup> ÷ 0.0500 = 6.458 × 10<sup>−4</sup> → <b>6.5 × 10<sup>−4</sup> <span class=\"unit\">mol dm-3 s-1</span></b>",

    // Processing the data > worked example > p
    "(a) 0.39 <span class=\"unit\">cm3 s-1</span>; (b) the average rate for 0 to 60 s is 0.48 <span class=\"unit\">cm3 s-1</span>, which is higher; (c) 6.5 × 10<sup>−4</sup> <span class=\"unit\">mol dm-3 s-1</span> (rate of loss of HCl).": "(a) 0.39 <span class=\"unit\">cm3 s-1</span>, (b) 0~60 s의 평균 속도는 0.48 <span class=\"unit\">cm3 s-1</span>로 더 높아요, (c) 6.5 × 10<sup>−4</sup> <span class=\"unit\">mol dm-3 s-1</span> (HCl의 소모 속도).",

    // Processing the data > common mistake > p
    "Two common slips: using the average rate (total volume ÷ total time) when the question asks for the rate at a time, and drawing a tangent that cuts the curve instead of just touching it. Make the tangent long and read two points on the line.": "흔한 실수 두 가지가 있어요. 특정 시간에서의 속도를 묻는데 평균 속도(전체 부피 ÷ 전체 시간)를 쓰는 것, 그리고 곡선에 닿기만 하지 않고 곡선을 가로지르는 접선을 그리는 것이에요. 접선은 길게 그리고, 선 위의 두 점을 읽으세요.",

    // Processing the data > try it > p
    "On a volume–time graph for CaCO<sub>3</sub> and hydrochloric acid, the tangent at 0 s passes through (0 s, 0 <span class=\"unit\">cm3</span>) and (24 s, 17 <span class=\"unit\">cm3</span>). Calculate the initial rate of formation of CO<sub>2</sub> in <span class=\"unit\">mol s-1</span>. Use 24.0 <span class=\"unit\">dm3 mol-1</span> for the molar volume of the gas.": "CaCO<sub>3</sub>와 염산의 부피–시간 그래프에서 0 s의 접선은 (0 s, 0 <span class=\"unit\">cm3</span>)과 (24 s, 17 <span class=\"unit\">cm3</span>)을 지나요. CO<sub>2</sub>의 초기 생성 속도를 <span class=\"unit\">mol s-1</span> 단위로 계산하시오 (calculate). 기체의 몰 부피는 24.0 <span class=\"unit\">dm3 mol-1</span>를 쓰시오.",

    // Processing the data > try it > li
    "First find the gradient in <span class=\"unit\">cm3 s-1</span>.": "먼저 <span class=\"unit\">cm3 s-1</span> 단위로 기울기를 구하세요.",

    // Processing the data > try it > li
    "The gradient is 17 ÷ 24 = 0.708 <span class=\"unit\">cm3 s-1</span>. Convert cm<sup>3</sup> to dm<sup>3</sup>, then divide by 24.0.": "기울기는 17 ÷ 24 = 0.708 <span class=\"unit\">cm3 s-1</span>예요. cm<sup>3</sup>를 dm<sup>3</sup>로 바꾼 다음 24.0으로 나누세요.",

    // Processing the data > try it > maths line
    "gradient = 17 ÷ 24 = 0.7083 <span class=\"unit\">cm3 s-1</span> = 7.083 × 10<sup>−4</sup> <span class=\"unit\">dm3 s-1</span>": "기울기 = 17 ÷ 24 = 0.7083 <span class=\"unit\">cm3 s-1</span> = 7.083 × 10<sup>−4</sup> <span class=\"unit\">dm3 s-1</span>",

    // Processing the data > try it > maths line
    "<i>n</i> per second = 7.083 × 10<sup>−4</sup> ÷ 24.0 = 2.95 × 10<sup>−5</sup> <span class=\"unit\">mol s-1</span>": "초당 <i>n</i> = 7.083 × 10<sup>−4</sup> ÷ 24.0 = 2.95 × 10<sup>−5</sup> <span class=\"unit\">mol s-1</span>",

    // Processing the data > h3
    "The clock reaction": "시계 반응",

    // Processing the data > p
    "In the clock experiment the rate is compared as 1/<i>t</i>. Use ratios: if <i>t</i> halves, the rate doubles.": "시계 실험에서는 속도를 1/<i>t</i>로 비교해요. 비를 이용하세요. <i>t</i>가 반이 되면 속도는 2배가 돼요.",

    // Processing the data > try it > p
    "In a thiosulfate clock experiment the cross disappears after 74 s at 30 °C and after 38 s at 40 °C. By what factor does the rate increase when the temperature rises from 30 °C to 40 °C?": "싸이오황산 나트륨 시계 실험에서 십자 표시는 30 °C에서 74 s 뒤에, 40 °C에서 38 s 뒤에 사라졌어요. 온도가 30 °C에서 40 °C로 오르면 속도는 몇 배가 될까요?",

    // Processing the data > try it > li
    "The rate is proportional to 1/<i>t</i>.": "속도는 1/<i>t</i>에 비례해요.",

    // Processing the data > try it > li
    "rate at 40 °C ÷ rate at 30 °C = (1/38) ÷ (1/74) = 74 ÷ 38.": "40 °C에서의 속도 ÷ 30 °C에서의 속도 = (1/38) ÷ (1/74) = 74 ÷ 38.",

    // Processing the data > try it > maths line
    "rate ratio = (1 ÷ 38) ÷ (1 ÷ 74) = 74 ÷ 38 = 1.95": "속도비 = (1 ÷ 38) ÷ (1 ÷ 74) = 74 ÷ 38 = 1.95",

    // Processing the data > try it > p
    "The rate is about 1.9 times faster. Notice it is not exactly 2: the “doubles every 10 K” rule is only a rough guide.": "속도는 약 1.9배 빨라요. 정확히 2배는 아니라는 점에 주의하세요. “10 K마다 2배”라는 규칙은 대략적인 길잡이일 뿐이에요.",

    // Processing the data > Additional HL > h3
    "Additional HL: the order from initial rates": "HL 추가: 초기 속도로 구하는 차수",

    // Processing the data > Additional HL > p
    "Compare two experiments in which <em>only one</em> concentration differs. Here are initial rates for CaCO<sub>3</sub> and hydrochloric acid at 20 °C with the same chips.": "농도가 <em>하나만</em> 다른 두 실험을 비교해요. 같은 조각을 쓴 20 °C의 CaCO<sub>3</sub>와 염산의 초기 속도예요.",

    // Processing the data > table > Additional HL > caption
    "Initial rates, large chips, 20 °C": "초기 속도, 큰 조각, 20 °C",

    // Processing the data > table > Additional HL > th
    "[HCl] / mol dm<sup>−3</sup>": "[HCl] / mol dm<sup>−3</sup>",

    // Processing the data > table > Additional HL > th
    "Initial rate / cm<sup>3</sup> s<sup>−1</sup>": "초기 속도 / cm<sup>3</sup> s<sup>−1</sup>",

    // Processing the data > worked example > Additional HL > h3
    "Order with respect to HCl": "HCl에 대한 차수",

    // Processing the data > worked example > Additional HL > p
    "Use the table to deduce the order with respect to HCl, and write the rate equation. The unit of the rate is <span class=\"unit\">cm3 s-1</span>.": "표를 이용해 HCl에 대한 차수를 추론하고 (deduce) 속도 식을 쓰시오. 속도의 단위는 <span class=\"unit\">cm3 s-1</span>예요.",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Pick two experiments": "실험 두 개 고르기",

    // Processing the data > worked example > Additional HL > p
    "Only [HCl] changes, and the chips, temperature and acid volume are the same.": "[HCl]만 바뀌고, 조각, 온도, 산의 부피는 같아요.",

    // Processing the data > worked example > Additional HL > maths line
    "0.50 and 2.00 <span class=\"unit\">mol dm-3</span> (the biggest change gives the clearest ratio)": "0.50과 2.00 <span class=\"unit\">mol dm-3</span> (변화가 가장 큰 쪽이 비를 가장 분명하게 보여 줘요)",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Find the two factors": "두 배수 구하기",

    // Processing the data > worked example > Additional HL > p
    "Compare how many times the concentration and the rate have increased.": "농도와 속도가 각각 몇 배가 되었는지 비교해요.",

    // Processing the data > worked example > Additional HL > maths line
    "concentration: 2.00 ÷ 0.50 = 4.0; rate: 1.15 ÷ 0.29 = 3.97 ≈ 4.0": "농도: 2.00 ÷ 0.50 = 4.0, 속도: 1.15 ÷ 0.29 = 3.97 ≈ 4.0",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Deduce the order": "차수 구하기",

    // Processing the data > worked example > Additional HL > p
    "If concentration × 4 gives rate × 4, then 4<sup>order</sup> = 4.": "농도 × 4가 속도 × 4를 주면, 4<sup>order</sup> = 4예요.",

    // Processing the data > worked example > Additional HL > maths line
    "4<sup><i>n</i></sup> = 4, so <i>n</i> = <b>1</b>: first order with respect to HCl": "4<sup><i>n</i></sup> = 4이므로 <i>n</i> = <b>1</b>: HCl에 대해 일차",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Write the rate equation": "속도 식 쓰기",

    // Processing the data > worked example > Additional HL > p
    "Only the reactants whose order is not 0 appear. The surface area of the solid is kept the same in every run, so it is included in <i>k</i>.": "차수가 0이 아닌 반응물만 나타나요. 고체의 표면적은 모든 실험에서 같게 유지했으므로 <i>k</i>에 포함돼요.",

    // Processing the data > worked example > Additional HL > maths line
    "rate = <i>k</i>[HCl] (for this surface area of CaCO<sub>3</sub>)": "속도 = <i>k</i>[HCl] (이 CaCO<sub>3</sub> 표면적에서)",

    // Processing the data > worked example > Additional HL > p
    "First order with respect to HCl: rate = <i>k</i>[HCl]. The rate constant <i>k</i> includes the surface area of the chips, so it changes if the chips change.": "HCl에 대해 일차예요. 속도 = <i>k</i>[HCl]. 속도 상수 <i>k</i>에는 조각의 표면적이 포함되므로, 조각이 달라지면 값도 달라져요.",

    // Processing the data > Additional HL > h3
    "Additional HL: activation energy from a temperature series": "HL 추가: 온도 변화 실험으로 구하는 활성화 에너지",

    // Processing the data > Additional HL > p
    "In the thiosulfate clock, 50.0 <span class=\"unit\">cm3</span> of 0.100 <span class=\"unit\">mol dm-3</span> thiosulfate was timed at four temperatures. Rate ∝ 1/<i>t</i>.": "싸이오황산 나트륨 시계에서 0.100 <span class=\"unit\">mol dm-3</span> 싸이오황산 나트륨 50.0 <span class=\"unit\">cm3</span>의 시간을 네 가지 온도에서 쟀어요. 속도 ∝ 1/<i>t</i>.",

    // Processing the data > table > Additional HL > caption
    "Temperature series (thermometer ±0.5 °C, times ±1 s)": "온도 변화 실험 (온도계 ±0.5 °C, 시간 ±1 s)",

    // Processing the data > table > Additional HL > th
    // widget string (assets/js/widgets-lab-rates.js)
    "Temperature / °C": "온도 / °C",

    // Processing the data > table > Additional HL > th
    "ln(1/<i>t</i>)": "ln(1/<i>t</i>)",

    // Processing the data > worked example > Additional HL > h3
    "Activation energy from the gradient": "기울기로 구하는 활성화 에너지",

    // Processing the data > worked example > Additional HL > p
    "A graph of ln(1/<i>t</i>) against 1/<i>T</i> for the data above has a straight line of best fit. Two points on the line, far apart, are (3.10 × 10<sup>−3</sup> <span class=\"unit\">K-1</span>, −2.24) and (3.40 × 10<sup>−3</sup> <span class=\"unit\">K-1</span>, −4.05). Determine the activation energy in <span class=\"unit\">kJ mol-1</span>.": "위 자료로 ln(1/<i>t</i>)를 1/<i>T</i>에 대해 그린 그래프에는 직선 형태의 최적선이 있어요. 선 위에서 멀리 떨어진 두 점은 (3.10 × 10<sup>−3</sup> <span class=\"unit\">K-1</span>, −2.24)와 (3.40 × 10<sup>−3</sup> <span class=\"unit\">K-1</span>, −4.05)예요. 활성화 에너지를 <span class=\"unit\">kJ mol-1</span> 단위로 구하시오 (determine).",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Link the graph to the equation": "그래프와 식 연결하기",

    // Processing the data > worked example > Additional HL > p
    "The rate constant is proportional to 1/<i>t</i>, so ln(1/<i>t</i>) = −(<i>E</i><sub>a</sub>/<i>R</i>)(1/<i>T</i>) + a constant. The gradient is −<i>E</i><sub>a</sub>/<i>R</i>.": "속도 상수는 1/<i>t</i>에 비례하므로 ln(1/<i>t</i>) = −(<i>E</i><sub>a</sub>/<i>R</i>)(1/<i>T</i>) + 상수예요. 기울기는 −<i>E</i><sub>a</sub>/<i>R</i>이에요.",

    // Processing the data > worked example > Additional HL > maths line
    "gradient = −<i>E</i><sub>a</sub> ÷ <i>R</i>": "기울기 = −<i>E</i><sub>a</sub> ÷ <i>R</i>",

    // Processing the data > worked example > Additional HL > p
    "Take ln of the number of seconds: there is no unit inside a logarithm.": "초 단위의 수에 ln을 취해요. 로그 안에는 단위가 없어요.",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Calculate the gradient": "기울기 계산하기",

    // Processing the data > worked example > Additional HL > p
    "Use two points on the line, in the order (second − first) for both <i>y</i> and <i>x</i>.": "선 위의 두 점을 쓰되, <i>y</i>와 <i>x</i> 모두 (두 번째 − 첫 번째) 순서로 계산하세요.",

    // Processing the data > worked example > Additional HL > maths line
    "gradient = (−4.05 − (−2.24)) ÷ (3.40 × 10<sup>−3</sup> − 3.10 × 10<sup>−3</sup>) = −1.81 ÷ 3.0 × 10<sup>−4</sup> = −6.03 × 10<sup>3</sup> K": "기울기 = (−4.05 − (−2.24)) ÷ (3.40 × 10<sup>−3</sup> − 3.10 × 10<sup>−3</sup>) = −1.81 ÷ 3.0 × 10<sup>−4</sup> = −6.03 × 10<sup>3</sup> K",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Find E_a": "E_a 구하기",

    // Processing the data > worked example > Additional HL > p
    "<i>E</i><sub>a</sub> = −gradient × <i>R</i>, with <i>R</i> = 8.31 <span class=\"unit\">J K-1 mol-1</span>. The answer is in <span class=\"unit\">J mol-1</span>.": "<i>E</i><sub>a</sub> = −기울기 × <i>R</i>, <i>R</i> = 8.31 <span class=\"unit\">J K-1 mol-1</span>. 답의 단위는 <span class=\"unit\">J mol-1</span>이에요.",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Convert and round": "단위 바꾸고 반올림하기",

    // Processing the data > worked example > Additional HL > p
    "The question asks for <span class=\"unit\">kJ mol-1</span>. Divide by 1000 and give 3 significant figures, as the gradient has.": "문제는 <span class=\"unit\">kJ mol-1</span> 단위를 요구해요. 1000으로 나누고, 기울기와 같이 유효 숫자 3자리로 쓰세요.",

    // Processing the data > worked example > Additional HL > p
    "<i>E</i><sub>a</sub> ≈ 50.1 <span class=\"unit\">kJ mol-1</span>. It is positive: the gradient is negative, and the minus sign in −<i>E</i><sub>a</sub>/<i>R</i> cancels it.": "<i>E</i><sub>a</sub> ≈ 50.1 <span class=\"unit\">kJ mol-1</span>. 양수예요. 기울기가 음수인데, −<i>E</i><sub>a</sub>/<i>R</i>의 빼기 부호가 이를 상쇄해요.",

    // Processing the data > try it > Additional HL > p
    "Another clock experiment gives <i>t</i> = 62 s at 20.0 °C and <i>t</i> = 9.0 s at 50.0 °C. Rate ∝ 1/<i>t</i>. Use ln(<i>k</i><sub>2</sub>/<i>k</i><sub>1</sub>) = (<i>E</i><sub>a</sub>/<i>R</i>)(1/<i>T</i><sub>1</sub> − 1/<i>T</i><sub>2</sub>) to calculate <i>E</i><sub>a</sub> in <span class=\"unit\">kJ mol-1</span>.": "다른 시계 실험에서 20.0 °C일 때 <i>t</i> = 62 s, 50.0 °C일 때 <i>t</i> = 9.0 s였어요. 속도 ∝ 1/<i>t</i>. ln(<i>k</i><sub>2</sub>/<i>k</i><sub>1</sub>) = (<i>E</i><sub>a</sub>/<i>R</i>)(1/<i>T</i><sub>1</sub> − 1/<i>T</i><sub>2</sub>)를 써서 <i>E</i><sub>a</sub>를 <span class=\"unit\">kJ mol-1</span> 단위로 계산하시오 (calculate).",

    // Processing the data > try it > Additional HL > li
    "Convert both temperatures to kelvin. <i>k</i><sub>2</sub>/<i>k</i><sub>1</sub> = <i>t</i><sub>1</sub>/<i>t</i><sub>2</sub> = 62 ÷ 9.0.": "두 온도를 모두 켈빈으로 바꾸세요. <i>k</i><sub>2</sub>/<i>k</i><sub>1</sub> = <i>t</i><sub>1</sub>/<i>t</i><sub>2</sub> = 62 ÷ 9.0.",

    // Processing the data > try it > Additional HL > li
    "<i>E</i><sub>a</sub> = <i>R</i> × ln(<i>k</i><sub>2</sub>/<i>k</i><sub>1</sub>) ÷ (1/<i>T</i><sub>1</sub> − 1/<i>T</i><sub>2</sub>). Divide by 1000 at the end.": "<i>E</i><sub>a</sub> = <i>R</i> × ln(<i>k</i><sub>2</sub>/<i>k</i><sub>1</sub>) ÷ (1/<i>T</i><sub>1</sub> − 1/<i>T</i><sub>2</sub>). 마지막에 1000으로 나누세요.",

    // Processing the data > try it > Additional HL > maths line
    "ln(62 ÷ 9.0) = ln 6.889 = 1.930; 1/293.15 − 1/323.15 = 3.167 × 10<sup>−4</sup> <span class=\"unit\">K-1</span>": "ln(62 ÷ 9.0) = ln 6.889 = 1.930, 1/293.15 − 1/323.15 = 3.167 × 10<sup>−4</sup> <span class=\"unit\">K-1</span>",

    // Uncertainties > data-toc attribute
    // Uncertainties > h2
    "Uncertainties": "불확도",

    // Uncertainties > p
    "A gas syringe with 1 <span class=\"unit\">cm3</span> divisions is read to ±0.5 <span class=\"unit\">cm3</span>. A balance that shows two decimal places is ±0.01 g. A glass thermometer with 1 °C divisions is ±0.5 °C. A stopwatch reads to 0.01 s, but starting and stopping it by hand adds about a few tenths of a second, so ±1 s is a fair uncertainty for the readings above.": "눈금이 1 <span class=\"unit\">cm3</span> 간격인 기체 주사기는 ±0.5 <span class=\"unit\">cm3</span>까지 읽어요. 소수점 아래 둘째 자리까지 보여 주는 저울은 ±0.01 g이에요. 눈금이 1 °C 간격인 유리 온도계는 ±0.5 °C예요. 초시계는 0.01 s까지 읽지만, 손으로 시작하고 멈추면 몇 십분의 1초가 더해지므로, 위의 측정값에는 ±1 s가 알맞은 불확도예요.",

    // Uncertainties > table > caption
    "Uncertainties for the gas syringe experiment": "기체 주사기 실험의 불확도",

    // Uncertainties > table > th
    "Quantity": "양",

    // Uncertainties > table > th
    "Value": "값",

    // Uncertainties > table > th
    "How the uncertainty is found": "불확도를 구하는 방법",

    // Uncertainties > table > th
    "Final volume of gas": "기체의 최종 부피",

    // Uncertainties > table > td
    "<span class=\"mono\">56 ± 0.5 cm³</span>": "<span class=\"mono\">56 ± 0.5 cm³</span>",

    // Uncertainties > table > td
    "one syringe reading; percentage uncertainty 0.5 ÷ 56 × 100 = 0.9 %": "주사기 눈금 한 번 읽기. 백분율 불확도 0.5 ÷ 56 × 100 = 0.9 %",

    // Uncertainties > table > th
    "Volume made between two readings": "두 측정 사이에 생긴 부피",

    // Uncertainties > table > td
    "<span class=\"mono\">36 ± 1.0 cm³</span>": "<span class=\"mono\">36 ± 1.0 cm³</span>",

    // Uncertainties > table > td
    "a difference of two readings: add the absolute uncertainties, 0.5 + 0.5": "두 측정값의 차이. 절대 불확도를 더해요, 0.5 + 0.5",

    // Uncertainties > table > th
    "Mass of CaCO<sub>3</sub>": "CaCO<sub>3</sub>의 질량",

    // Uncertainties > table > td
    "balance reading to 0.001 g; percentage uncertainty 0.001 ÷ 0.250 × 100 = 0.4 %": "0.001 g까지 읽는 저울. 백분율 불확도 0.001 ÷ 0.250 × 100 = 0.4 %",

    // Uncertainties > table > th
    "Mass lost, balance method": "줄어든 질량, 저울 방법",

    // Uncertainties > table > td
    "two balance readings subtracted: 0.01 + 0.01; percentage uncertainty 0.02 ÷ 0.11 × 100 = 18 %": "저울 측정값 두 개를 뺌: 0.01 + 0.01. 백분율 불확도 0.02 ÷ 0.11 × 100 = 18 %",

    // Uncertainties > p
    "The last row shows why the gas syringe is better here: the total mass lost is only about 0.11 g, so a balance reading to 0.01 g gives a large percentage uncertainty. A balance reading to 0.001 g would help.": "마지막 행은 이 실험에서 기체 주사기가 더 나은 이유를 보여 줘요. 줄어든 전체 질량이 약 0.11 g뿐이라서, 0.01 g까지 읽는 저울은 백분율 불확도가 커요. 0.001 g까지 읽는 저울이라면 도움이 될 거예요.",

    // Uncertainties > h3
    "Is the difference from the theoretical value real?": "이론값과의 차이는 진짜일까요?",

    // Uncertainties > p
    "0.250 g of CaCO<sub>3</sub> (<i>M</i> = 100.09 <span class=\"unit\">g mol-1</span>) is 2.498 × 10<sup>−3</sup> mol. At 24.0 <span class=\"unit\">dm3 mol-1</span> it should give 2.498 × 10<sup>−3</sup> × 24 000 = 59.9 <span class=\"unit\">cm3</span> of CO<sub>2</sub>. A student collects 56 <span class=\"unit\">cm3</span>.": "CaCO<sub>3</sub> 0.250 g (<i>M</i> = 100.09 <span class=\"unit\">g mol-1</span>)은 2.498 × 10<sup>−3</sup> mol이에요. 24.0 <span class=\"unit\">dm3 mol-1</span>에서는 CO<sub>2</sub> 2.498 × 10<sup>−3</sup> × 24 000 = 59.9 <span class=\"unit\">cm3</span>가 나와야 해요. 한 학생은 56 <span class=\"unit\">cm3</span>를 모았어요.",

    // Uncertainties > li
    "<strong>Percentage error:</strong> (59.9 − 56) ÷ 59.9 × 100 = 6.5 %.": "<strong>백분율 오차:</strong> (59.9 − 56) ÷ 59.9 × 100 = 6.5 %.",

    // Uncertainties > li
    "<strong>Percentage uncertainty (mass + volume):</strong> 0.4 % + 0.9 % = 1.3 %. This is smaller than the percentage error, so random error in the measurements does not explain all of the shortfall.": "<strong>백분율 불확도 (질량 + 부피):</strong> 0.4 % + 0.9 % = 1.3 %. 이 값은 백분율 오차보다 작으므로, 측정의 우연 오차만으로는 모자란 양이 다 설명되지 않아요.",

    // Uncertainties > li
    "<strong>Conclusion:</strong> a systematic error is likely. CO<sub>2</sub> is lost before the bung goes in, and some dissolves in the water in the flask. Both make the volume low.": "<strong>결론:</strong> 계통 오차일 가능성이 높아요. 고무마개를 끼우기 전에 CO<sub>2</sub>가 사라지고, 일부는 플라스크 속 물에 녹아요. 둘 다 부피를 낮춰요.",

    // Uncertainties > h3
    "Uncertainty in a rate": "속도의 불확도",

    // Uncertainties > p
    "The uncertainty in a rate from a tangent is mainly the uncertainty in where you draw the line. Draw the steepest and the shallowest tangent that still look reasonable; half the difference of the gradients is the absolute uncertainty. For example, tangents of 0.62 and 0.54 <span class=\"unit\">cm3 s-1</span> give a rate of 0.58 ± 0.04 <span class=\"unit\">cm3 s-1</span>, which is 7 %.": "접선으로 구한 속도의 불확도는 주로 선을 어디에 그리느냐에서 생겨요. 그럴듯해 보이는 가장 가파른 접선과 가장 완만한 접선을 그리고, 두 기울기 차이의 절반을 절대 불확도로 해요. 예를 들어 접선의 기울기가 0.62와 0.54 <span class=\"unit\">cm3 s-1</span>이면 속도는 0.58 ± 0.04 <span class=\"unit\">cm3 s-1</span>이고, 이는 7 %예요.",

    // Uncertainties > Additional HL > h3
    "Additional HL: uncertainty in <i>E</i><sub>a</sub>": "HL 추가: <i>E</i><sub>a</sub>의 불확도",

    // Uncertainties > Additional HL > p
    "The same method works for the Arrhenius plot: draw the steepest and shallowest lines that pass through the points (or their error bars), find both gradients, and take half the difference. Because <i>E</i><sub>a</sub> = −gradient × <i>R</i> and <i>R</i> is a constant, the percentage uncertainty in <i>E</i><sub>a</sub> equals the percentage uncertainty in the gradient. A narrow temperature range gives a short line, so the gradient is much less certain. In kelvin the 0.5 K uncertainty is only about 0.2 % of 1/<i>T</i>, but over a 10 K range the whole change in 1/<i>T</i> is only about 3 %, so random scatter in <i>t</i> matters a lot.": "아레니우스 그래프에도 같은 방법을 써요. 점들(또는 오차 막대)을 지나는 가장 가파른 선과 가장 완만한 선을 그리고, 두 기울기를 구해서 차이의 절반을 취해요. <i>E</i><sub>a</sub> = −기울기 × <i>R</i>이고 <i>R</i>은 상수이므로, <i>E</i><sub>a</sub>의 백분율 불확도는 기울기의 백분율 불확도와 같아요. 온도 범위가 좁으면 선이 짧아서 기울기가 훨씬 덜 확실해져요. 켈빈으로 0.5 K의 불확도는 1/<i>T</i>의 약 0.2 %에 불과하지만, 10 K 범위에서는 1/<i>T</i>의 전체 변화가 약 3 %뿐이므로 <i>t</i>의 우연 흩어짐이 크게 영향을 줘요.",

    // Uncertainties > exam tip (shown in English + translation) > p
    "Give an absolute uncertainty to one significant figure, and the value to the same number of decimal places. When asked whether random error can explain a difference, compare the percentage error with the percentage uncertainty, and say which is larger.": "절대 불확도는 유효 숫자 1자리로 쓰고, 값은 같은 소수 자릿수로 쓰세요. 우연 오차로 차이를 설명할 수 있는지 물으면, 백분율 오차와 백분율 불확도를 비교하고 어느 쪽이 더 큰지 말하세요.",

    // Evaluation: errors and improvements > data-toc attribute
    // Evaluation: errors and improvements > table > caption
    "Errors and improvements": "오차와 개선",

    // Evaluation: errors and improvements > h2
    "Evaluation: errors and improvements": "평가: 오차와 개선",

    // Evaluation: errors and improvements > p
    "<dfn data-def=\"Errors that scatter readings unpredictably above and below the true value. Repeating and averaging reduces their effect.\">Random errors</dfn> scatter readings both ways, so repeats and means reduce them. <dfn data-def=\"Errors that shift every reading in the same direction. Repeating does not reduce them.\">Systematic errors</dfn> push every result the same way, so you must change the method or the apparatus.": "<dfn data-def=\"읽은 값을 참값보다 높게도 낮게도 예측할 수 없게 흩어 놓는 오차. 반복하고 평균을 내면 영향이 줄어요.\">우연 오차 <span class=\"en-term\">(random errors)</span></dfn>는 측정값을 양쪽으로 흩어 놓으므로 반복하고 평균을 내면 줄어요. <dfn data-def=\"모든 측정값을 같은 방향으로 옮기는 오차. 반복해도 줄어들지 않아요.\">계통 오차 <span class=\"en-term\">(systematic errors)</span></dfn>는 모든 결과를 같은 쪽으로 밀므로 방법이나 장치를 바꿔야 해요.",

    // Evaluation: errors and improvements > data-def attribute
    "Errors that scatter readings unpredictably above and below the true value. Repeating and averaging reduces their effect.": "읽은 값을 참값보다 높게도 낮게도 예측할 수 없게 흩어 놓는 오차. 반복하고 평균을 내면 영향이 줄어요.",

    // Evaluation: errors and improvements > data-def attribute
    "Errors that shift every reading in the same direction. Repeating does not reduce them.": "모든 측정값을 같은 방향으로 옮기는 오차. 반복해도 줄어들지 않아요.",

    // Evaluation: errors and improvements > table > th
    "Source of error": "오차 원인",

    // Evaluation: errors and improvements > table > th
    "Type and effect on the result": "종류와 결과에 미치는 영향",

    // Evaluation: errors and improvements > table > th
    "Realistic improvement": "현실적인 개선 방법",

    // Evaluation: errors and improvements > table > td
    "Gas escapes while the bung is fitted": "마개를 끼우는 동안 기체가 빠져나감",

    // Evaluation: errors and improvements > table > td
    "Systematic. The first part of the curve is missing, so the initial rate is too low and the final volume too small.": "계통 오차. 곡선의 첫 부분이 빠지므로 초기 속도는 너무 낮고 최종 부피는 너무 작아요.",

    // Evaluation: errors and improvements > table > td
    "Hold the CaCO<sub>3</sub> in a small tube inside the flask and tip it into the acid after the bung is on, or use a flask with a side arm.": "CaCO<sub>3</sub>를 플라스크 안의 작은 관에 넣어 두었다가 마개를 끼운 뒤 산에 쏟거나, 곁가지가 있는 플라스크를 써요.",

    // Evaluation: errors and improvements > table > td
    "CO<sub>2</sub> dissolves in the water": "CO<sub>2</sub>가 물에 녹음",

    // Evaluation: errors and improvements > table > td
    "Systematic. The volume (and the rate) are too low; more is lost when the solution is cooler.": "계통 오차. 부피(와 속도)가 너무 낮아요. 용액이 차가울수록 더 많이 녹아요.",

    // Evaluation: errors and improvements > table > td
    "Use warm acid only if that is the variable being tested; reduce the volume of liquid; compare the final volume with the theoretical value and say so.": "온도가 검증할 변인일 때만 따뜻한 산을 써요. 액체의 부피를 줄여요. 최종 부피를 이론값과 비교하고 그렇게 했다고 밝혀요.",

    // Evaluation: errors and improvements > table > td
    "Syringe plunger sticks or leaks": "주사기 피스톤이 걸리거나 샘",

    // Evaluation: errors and improvements > table > td
    "Systematic or random. The readings jump, or the volume is low.": "계통 오차 또는 우연 오차. 측정값이 튀거나 부피가 낮아요.",

    // Evaluation: errors and improvements > table > td
    "Lubricate and tap the syringe, check the seal before every run, or use a pressure sensor.": "주사기에 윤활하고 가볍게 두드리거나, 실험마다 밀폐를 확인하거나, 압력 센서를 써요.",

    // Evaluation: errors and improvements > table > td
    "Starting temperature not controlled, or the acid cools or warms during the run": "처음 온도를 통제하지 않았거나, 실험 중에 산이 식거나 데워짐",

    // Evaluation: errors and improvements > table > td
    "Systematic for the temperature runs. The true temperature is lower than stated, so the rate is lower than expected at high temperature.": "온도를 바꾸는 실험에서는 계통 오차. 실제 온도가 적힌 온도보다 낮아서, 높은 온도에서 속도가 기대보다 낮아요.",

    // Evaluation: errors and improvements > table > td
    "Keep the flask in a water bath, record the temperature at the start and the end, and use the mean.": "플라스크를 수조에 넣어 두고, 처음과 끝의 온도를 기록해서 평균을 써요.",

    // Evaluation: errors and improvements > table > td
    "Chips differ in size and shape between runs": "실험마다 조각의 크기와 모양이 다름",

    // Evaluation: errors and improvements > table > td
    "Random (between runs). The surface area is not the same, so the rate changes by an unwanted factor.": "실험 사이의 우연 오차. 표면적이 같지 않아서 속도가 원치 않는 배수로 달라져요.",

    // Evaluation: errors and improvements > table > td
    "Use chips from one batch of similar size, or weigh the same mass and repeat; use powder for a reproducible surface area.": "같은 묶음에서 비슷한 크기의 조각을 쓰거나, 같은 질량을 달아 반복해요. 표면적을 재현하려면 가루를 써요.",

    // Evaluation: errors and improvements > table > td
    "Readings too far apart": "측정 간격이 너무 넓음",

    // Evaluation: errors and improvements > table > td
    "The start of the curve and the initial rate are poorly defined, especially for powder.": "곡선의 시작과 초기 속도가 분명하지 않아요. 특히 가루에서 그래요.",

    // Evaluation: errors and improvements > table > td
    "Read every 2 to 5 s at the start, or use a gas pressure sensor and data logger.": "처음에는 2~5 s마다 읽거나, 기체 압력 센서와 데이터 로거를 써요.",

    // Evaluation: errors and improvements > table > td
    "Balance with 0.01 g resolution": "분해능이 0.01 g인 저울",

    // Evaluation: errors and improvements > table > td
    "Random. The mass lost is only about 0.11 g, so each reading is about 9 % uncertain and the graph is a staircase.": "우연 오차. 줄어든 질량이 약 0.11 g뿐이라서 측정값마다 약 9 %의 불확도가 있고, 그래프가 계단 모양이 돼요.",

    // Evaluation: errors and improvements > table > td
    "Use a balance to 0.001 g, or a larger mass of CaCO<sub>3</sub> and acid.": "0.001 g까지 읽는 저울을 쓰거나, CaCO<sub>3</sub>와 산을 더 많이 써요.",

    // Evaluation: errors and improvements > table > td
    "Mass method: acid spray or water vapour leaves the flask": "질량 방법: 산이 튀거나 수증기가 플라스크에서 빠져나감",

    // Evaluation: errors and improvements > table > td
    "Systematic. The mass loss is too large, more so at high temperature.": "계통 오차. 질량 감소가 너무 크고, 높은 온도에서 더 심해요.",

    // Evaluation: errors and improvements > table > td
    "Use a cotton wool plug and a narrow-necked flask.": "솜 마개와 목이 좁은 플라스크를 써요.",

    // Evaluation: errors and improvements > table > td
    "Clock: judging when the cross disappears": "시계: 십자 표시가 사라지는 때를 판단함",

    // Evaluation: errors and improvements > table > td
    "Random. Different observers choose different moments, giving about ±5 % scatter in <i>t</i>.": "우연 오차. 관찰자마다 다른 순간을 골라서 <i>t</i>에 약 ±5 %의 흩어짐이 생겨요.",

    // Evaluation: errors and improvements > table > td
    "Use the same observer and lighting, repeat, or use a light sensor and data logger.": "같은 관찰자와 같은 조명을 쓰고 반복하거나, 광센서와 데이터 로거를 써요.",

    // Evaluation: errors and improvements > table > td
    "Clock: the mixture cools (or warms) during the run": "시계: 실험 중에 혼합물이 식거나 데워짐",

    // Evaluation: errors and improvements > table > td
    "Systematic. At high temperature the mixture is cooler than the starting value, so <i>t</i> is too long and the rate too low.": "계통 오차. 높은 온도에서는 혼합물이 처음 값보다 차가워지므로 <i>t</i>가 너무 길고 속도가 너무 낮아요.",

    // Evaluation: errors and improvements > table > td
    "Use an insulated or smaller container, take the temperature at the start and the end and use the mean.": "단열 용기나 더 작은 용기를 쓰고, 처음과 끝의 온도를 재서 평균을 써요.",

    // Evaluation: errors and improvements > table > td
    "Clock: times under about 10 s": "시계: 약 10 s 미만의 시간",

    // Evaluation: errors and improvements > table > td
    "The reaction time of the observer is a large percentage of <i>t</i>.": "관찰자의 반응 시간이 <i>t</i>에서 큰 비율을 차지해요.",

    // Evaluation: errors and improvements > table > td
    "Use lower concentrations so that times are longer, or an automatic timer.": "시간이 더 길어지도록 농도를 낮추거나, 자동 타이머를 써요.",

    // Evaluation: errors and improvements > common mistake > p
    "“Human error” earns no marks. Name the error, say which way it moves the result, and give an improvement that fixes that error, not just “be more careful”.": "“사람의 실수”는 점수를 받지 못해요. 오차를 구체적으로 밝히고, 결과를 어느 쪽으로 움직이는지 말하고, 그 오차를 바로잡는 개선 방법을 쓰세요. 그냥 “더 조심한다”는 안 돼요.",

    // Exam practice > data-toc attribute
    // Exam practice > h2
    "Exam practice": "시험 문제 연습",

    // Exam practice > p
    "These questions are in the style of Paper 1B: they are built on the experiments you have just done. Work on paper first, then check. The last three questions are Additional HL.": "이 문제들은 Paper 1B 스타일이에요. 방금 한 실험을 바탕으로 만들었어요. 먼저 종이에 풀고 나서 확인하세요. 마지막 세 문제는 HL 추가 내용이에요.",

    // Exam practice > data-title attribute
    "Lab 13 exam practice": "실험 13 시험 문제 연습",

    // Exam practice > not needed for IB > p
    "Half-lives, integrated rate equations and ln[A] against time plots are not in the course. At HL only whole-number orders are assessed. The mechanisms of heterogeneous catalysis are not assessed, and this lab does not use a catalyst.": "반감기, 적분 속도식, ln[A]를 시간에 대해 그린 그래프는 이 과정에 없어요. HL에서는 정수 차수만 평가해요. 불균일 촉매의 메커니즘은 평가하지 않으며, 이 실험에는 촉매를 쓰지 않아요.",

    // widget string (assets/js/widgets-lab-rates.js)
    "Gas syringe, 100 cm³ (±0.5 cm³)": "기체 주사기, 100 cm³ (±0.5 cm³)",

    // widget string (assets/js/widgets-lab-rates.js)
    "Balance, mass lost (±0.01 g)": "저울, 줄어든 질량 (±0.01 g)",

    // widget string (assets/js/widgets-lab-rates.js)
    "HCl(aq), 50.0 cm³, concentration": "HCl(aq), 50.0 cm³, 농도",

    // widget string (assets/js/widgets-lab-rates.js)
    "0.50 mol dm⁻³": "0.50 mol dm⁻³",

    // widget string (assets/js/widgets-lab-rates.js)
    "1.00 mol dm⁻³": "1.00 mol dm⁻³",

    // widget string (assets/js/widgets-lab-rates.js)
    "1.50 mol dm⁻³": "1.50 mol dm⁻³",

    // widget string (assets/js/widgets-lab-rates.js)
    "2.00 mol dm⁻³": "2.00 mol dm⁻³",

    // widget string (assets/js/widgets-lab-rates.js)
    "Temperature of the acid": "산의 온도",

    // widget string (assets/js/widgets-lab-rates.js)
    "20 °C (room temperature)": "20 °C (실온)",

    // widget string (assets/js/widgets-lab-rates.js)
    "30 °C": "30 °C",

    // widget string (assets/js/widgets-lab-rates.js)
    "40 °C": "40 °C",

    // widget string (assets/js/widgets-lab-rates.js)
    "50 °C": "50 °C",

    // widget string (assets/js/widgets-lab-rates.js)
    "0.250 g of CaCO₃ as": "0.250 g의 CaCO₃ 형태",

    // widget string (assets/js/widgets-lab-rates.js)
    "large marble chips": "큰 대리석 조각",

    // widget string (assets/js/widgets-lab-rates.js)
    "small marble chips": "작은 대리석 조각",

    // widget string (assets/js/widgets-lab-rates.js)
    "powder": "가루",

    // widget string (assets/js/widgets-lab-rates.js)
    "Reading every": "측정 간격",

    // widget string (assets/js/widgets-lab-rates.js)
    "2 s": "2 s",

    // widget string (assets/js/widgets-lab-rates.js)
    "5 s": "5 s",

    // widget string (assets/js/widgets-lab-rates.js)
    "10 s": "10 s",

    // widget string (assets/js/widgets-lab-rates.js)
    "30 s": "30 s",

    // widget string (assets/js/widgets-lab-rates.js)
    "Clock speed": "시계 속도",

    // widget string (assets/js/widgets-lab-rates.js)
    "10 × real time": "실제 시간의 10배",

    // widget string (assets/js/widgets-lab-rates.js)
    "30 × real time": "실제 시간의 30배",

    // widget string (assets/js/widgets-lab-rates.js)
    "100 × real time": "실제 시간의 100배",

    // widget string (assets/js/widgets-lab-rates.js)
    "Start": "시작",

    // widget string (assets/js/widgets-lab-rates.js)
    "Run to the end": "끝까지 실행",

    // widget string (assets/js/widgets-lab-rates.js)
    "New run": "새 실험",

    // widget string (assets/js/widgets-lab-rates.js)
    "Show best-fit curve": "가장 잘 맞는 곡선 보기",

    // widget string (assets/js/widgets-lab-rates.js)
    "Show tangent": "접선 보기",

    // widget string (assets/js/widgets-lab-rates.js)
    "Tangent at time t": "시간 t에서의 접선",

    // widget string (assets/js/widgets-lab-rates.js)
    "Log the initial rate": "초기 속도 기록",

    // widget string (assets/js/widgets-lab-rates.js)
    "Reveal the model’s initial rate": "모형의 초기 속도 공개",

    // widget string (assets/js/widgets-lab-rates.js)
    "Clear the log": "기록 지우기",

    // widget string (assets/js/widgets-lab-rates.js)
    "Time": "시간",

    // widget string (assets/js/widgets-lab-rates.js)
    "Reading": "측정값",

    // widget string (assets/js/widgets-lab-rates.js)
    "Readings": "측정값",

    // widget string (assets/js/widgets-lab-rates.js)
    "Tangent": "접선",

    // widget string (assets/js/widgets-lab-rates.js)
    "Model check": "모형 확인",

    // widget string (assets/js/widgets-lab-rates.js)
    "From the log": "기록에서",

    // widget string (assets/js/widgets-lab-rates.js)
    "Apparatus: a conical flask containing hydrochloric acid and calcium carbonate. The gas goes to a gas syringe whose plunger moves out as carbon dioxide collects, or, in the other method, the open flask stands on a balance.": "장치: 염산과 탄산 칼슘이 든 삼각 플라스크. 기체는 기체 주사기로 가고, 이산화 탄소가 모이면 주사기 피스톤이 밀려 나와요. 다른 방법에서는 열린 플라스크를 저울 위에 올려 둬요.",

    // widget string (assets/js/widgets-lab-rates.js)
    "Run finished": "실행 끝",

    // widget string (assets/js/widgets-lab-rates.js)
    "Pause": "일시 정지",

    // widget string (assets/js/widgets-lab-rates.js)
    "Continue": "계속",

    // widget string (assets/js/widgets-lab-rates.js)
    "cm³": "cm³",

    // widget string (assets/js/widgets-lab-rates.js)
    "g": "g",

    // widget string (assets/js/widgets-lab-rates.js)
    "cm³ s⁻¹": "cm³ s⁻¹",

    // widget string (assets/js/widgets-lab-rates.js)
    "g s⁻¹": "g s⁻¹",

    // widget string (assets/js/widgets-lab-rates.js)
    "Not enough readings yet. Run the experiment first (at least 5 readings).": "측정값이 아직 부족해요. 먼저 실험을 실행하세요(측정값 5개 이상).",

    // widget string (assets/js/widgets-lab-rates.js)
    "large chips": "큰 조각",

    // widget string (assets/js/widgets-lab-rates.js)
    "small chips": "작은 조각",

    // widget string (assets/js/widgets-lab-rates.js)
    "{s} s": "{s} s",

    // widget string (assets/js/widgets-lab-rates.js)
    "{v} cm³ of gas": "기체 {v} cm³",

    // widget string (assets/js/widgets-lab-rates.js)
    "{v} g lost": "{v} g 줄어듦",

    // widget string (assets/js/widgets-lab-rates.js)
    "Hide best-fit curve": "가장 잘 맞는 곡선 숨기기",

    // widget string (assets/js/widgets-lab-rates.js)
    "Hide tangent": "접선 숨기기",

    // widget string (assets/js/widgets-lab-rates.js)
    "Hide the model’s initial rate": "모형의 초기 속도 숨기기",

    // widget string (assets/js/widgets-lab-rates.js)
    "Press “Show tangent”, then move the slider.": "“접선 보기”를 누른 다음 슬라이더를 움직이세요.",

    // widget string (assets/js/widgets-lab-rates.js)
    "Not enough readings for a tangent (at least 5 are needed).": "접선을 그리기에는 측정값이 부족해요(5개 이상 필요해요).",

    // widget string (assets/js/widgets-lab-rates.js)
    "at t = {t0} s the gradient is {m} {u}, from Δ{y} / Δ{x} = {dy} / {dx} s": "t = {t0} s에서 기울기는 {m} {u}이고, Δ{y} / Δ{x} = {dy} / {dx} s로 구해요",

    // widget string (assets/js/widgets-lab-rates.js)
    "Hidden. Log your initial rate first, then compare.": "숨겨져 있어요. 먼저 자신의 초기 속도를 기록한 다음 비교하세요.",

    // widget string (assets/js/widgets-lab-rates.js)
    "model’s initial rate of CO₂ formation {a} {u}; yours (tangent at 0 s) {b} {u}; difference {p} %": "모형의 CO₂ 초기 생성 속도 {a} {u}, 내 값(0 s에서의 접선) {b} {u}, 차이 {p} %",

    // widget string (assets/js/widgets-lab-rates.js)
    "model’s initial rate of CO₂ formation {a} {u}": "모형의 CO₂ 초기 생성 속도 {a} {u}",

    // widget string (assets/js/widgets-lab-rates.js)
    "Raw data: {c} mol dm⁻³ HCl at {T} °C, {f}": "원자료: {c} mol dm⁻³ HCl, {T} °C, {f}",

    // widget string (assets/js/widgets-lab-rates.js)
    "±1 s": "±1 s",

    // widget string (assets/js/widgets-lab-rates.js)
    "Volume of gas / cm³": "기체 부피 / cm³",

    // widget string (assets/js/widgets-lab-rates.js)
    "±0.5 cm³": "±0.5 cm³",

    // widget string (assets/js/widgets-lab-rates.js)
    "Balance reading / g": "저울 눈금 / g",

    // widget string (assets/js/widgets-lab-rates.js)
    "±0.01 g": "±0.01 g",

    // widget string (assets/js/widgets-lab-rates.js)
    "Mass lost / g": "줄어든 질량 / g",

    // widget string (assets/js/widgets-lab-rates.js)
    "±0.02 g": "±0.02 g",

    // widget string (assets/js/widgets-lab-rates.js)
    "No readings yet. Press Start.": "아직 측정값이 없어요. 시작을 누르세요.",

    // widget string (assets/js/widgets-lab-rates.js)
    "Results log: initial rates (gradient of the tangent at t = 0)": "결과 기록: 초기 속도 (t = 0에서 접선의 기울기)",

    // widget string (assets/js/widgets-lab-rates.js)
    "Run": "실험",

    // widget string (assets/js/widgets-lab-rates.js)
    "[HCl] / mol dm⁻³": "[HCl] / mol dm⁻³",

    // widget string (assets/js/widgets-lab-rates.js)
    "CaCO₃": "CaCO₃",

    // widget string (assets/js/widgets-lab-rates.js)
    "Initial rate": "초기 속도",

    // widget string (assets/js/widgets-lab-rates.js)
    "Empty. Run an experiment, then press “Log the initial rate”.": "비어 있어요. 실험을 실행한 다음 “초기 속도 기록”을 누르세요.",

    // widget string (assets/js/widgets-lab-rates.js)
    "readings": "측정값",

    // widget string (assets/js/widgets-lab-rates.js)
    "best-fit curve": "가장 잘 맞는 곡선",

    // widget string (assets/js/widgets-lab-rates.js)
    "tangent and triangle": "접선과 삼각형",

    // widget string (assets/js/widgets-lab-rates.js)
    "Δx = {v} s": "Δx = {v} s",

    // widget string (assets/js/widgets-lab-rates.js)
    "Δy = {v}": "Δy = {v}",

    // widget string (assets/js/widgets-lab-rates.js)
    "Graph of the volume of gas against time for the readings in the table": "표의 측정값으로 그린 시간에 따른 기체 부피 그래프",

    // widget string (assets/js/widgets-lab-rates.js)
    "Graph of the mass lost against time for the readings in the table": "표의 측정값으로 그린 시간에 따른 줄어든 질량 그래프",

    // widget string (assets/js/widgets-lab-rates.js)
    "Graph of the initial rate against the concentration of hydrochloric acid, for the logged runs with the same temperature and form of calcium carbonate as the current run": "현재 실험과 온도 및 탄산 칼슘의 형태가 같은 기록된 실험들의 염산 농도에 따른 초기 속도 그래프",

    // widget string (assets/js/widgets-lab-rates.js)
    "Initial rate / {u}": "초기 속도 / {u}",

    // widget string (assets/js/widgets-lab-rates.js)
    "logged initial rates": "기록한 초기 속도",

    // widget string (assets/js/widgets-lab-rates.js)
    "concentration × {c}, initial rate × {r} (runs at {T} °C, {f})": "농도 × {c}, 초기 속도 × {r} ({T} °C, {f}에서의 실험)",

    // widget string (assets/js/widgets-lab-rates.js)
    "Log runs at different concentrations (same temperature and form).": "농도가 다른 실험을 기록하세요(온도와 형태는 같게).",

    // widget string (assets/js/widgets-lab-rates.js)
    "Log runs at two or more concentrations (same temperature and form) to compare.": "비교하려면 농도가 둘 이상인 실험을 기록하세요(온도와 형태는 같게).",

    // widget string (assets/js/widgets-lab-rates.js)
    "gas syringe": "기체 주사기",

    // widget string (assets/js/widgets-lab-rates.js)
    "{v} cm³": "{v} cm³",

    // widget string (assets/js/widgets-lab-rates.js)
    "cotton wool plug": "솜 마개",

    // widget string (assets/js/widgets-lab-rates.js)
    "balance reading": "저울 눈금",

    // widget string (assets/js/widgets-lab-rates.js)
    "mass lost": "줄어든 질량",

    // widget string (assets/js/widgets-lab-rates.js)
    "{c} mol dm⁻³ HCl, {T} °C, {f}": "{c} mol dm⁻³ HCl, {T} °C, {f}",

    // widget string (assets/js/widgets-lab-rates.js)
    "Volume of 0.100 mol dm⁻³ Na₂S₂O₃(aq), made up to 50.0 cm³ with water": "물로 50.0 cm³가 되게 맞춘 0.100 mol dm⁻³ Na₂S₂O₃(aq)의 부피",

    // widget string (assets/js/widgets-lab-rates.js)
    "10.0 cm³": "10.0 cm³",

    // widget string (assets/js/widgets-lab-rates.js)
    "20.0 cm³": "20.0 cm³",

    // widget string (assets/js/widgets-lab-rates.js)
    "30.0 cm³": "30.0 cm³",

    // widget string (assets/js/widgets-lab-rates.js)
    "40.0 cm³": "40.0 cm³",

    // widget string (assets/js/widgets-lab-rates.js)
    "50.0 cm³": "50.0 cm³",

    // widget string (assets/js/widgets-lab-rates.js)
    "Starting temperature": "처음 온도",

    // widget string (assets/js/widgets-lab-rates.js)
    "{x} °C": "{x} °C",

    // widget string (assets/js/widgets-lab-rates.js)
    "20 × real time": "실제 시간의 20배",

    // widget string (assets/js/widgets-lab-rates.js)
    "60 × real time": "실제 시간의 60배",

    // widget string (assets/js/widgets-lab-rates.js)
    "200 × real time": "실제 시간의 200배",

    // widget string (assets/js/widgets-lab-rates.js)
    "Add 5.0 cm³ of HCl and start timing": "HCl 5.0 cm³ 넣고 시간 재기 시작",

    // widget string (assets/js/widgets-lab-rates.js)
    "Skip to the end": "끝으로 건너뛰기",

    // widget string (assets/js/widgets-lab-rates.js)
    "Add line of best fit": "가장 잘 맞는 직선 더하기",

    // widget string (assets/js/widgets-lab-rates.js)
    "New batch (clear the table)": "새 묶음 (표 지우기)",

    // widget string (assets/js/widgets-lab-rates.js)
    "Stopwatch": "초시계",

    // widget string (assets/js/widgets-lab-rates.js)
    "[S₂O₃²⁻] in the mixture": "혼합물 속 [S₂O₃²⁻]",

    // widget string (assets/js/widgets-lab-rates.js)
    "Best-fit line": "가장 잘 맞는 직선",

    // widget string (assets/js/widgets-lab-rates.js)
    "A conical flask seen from above, standing on a paper with a black cross. As sulfur forms the mixture turns cloudy and the cross fades. The stopwatch stops when the cross can no longer be seen.": "검은 십자 표시가 있는 종이 위에 놓인 삼각 플라스크를 위에서 본 모습. 황이 생기면 혼합물이 뿌예지고 십자 표시가 흐려져요. 십자 표시가 더 이상 보이지 않으면 초시계가 멈춰요.",

    // widget string (assets/js/widgets-lab-rates.js)
    "0.0 s": "0.0 s",

    // widget string (assets/js/widgets-lab-rates.js)
    "{c} mol dm⁻³": "{c} mol dm⁻³",

    // widget string (assets/js/widgets-lab-rates.js)
    "Hide line of best fit": "가장 잘 맞는 직선 숨기기",

    // widget string (assets/js/widgets-lab-rates.js)
    "Raw data and processing: disappearing cross": "원자료와 자료 처리: 사라지는 십자 표시",

    // widget string (assets/js/widgets-lab-rates.js)
    "V(Na₂S₂O₃) / cm³": "V(Na₂S₂O₃) / cm³",

    // widget string (assets/js/widgets-lab-rates.js)
    "[S₂O₃²⁻] / mol dm⁻³": "[S₂O₃²⁻] / mol dm⁻³",

    // widget string (assets/js/widgets-lab-rates.js)
    "±0.5 °C": "±0.5 °C",

    // widget string (assets/js/widgets-lab-rates.js)
    "Time, t / s": "시간, t / s",

    // widget string (assets/js/widgets-lab-rates.js)
    "1/t / s⁻¹": "1/t / s⁻¹",

    // widget string (assets/js/widgets-lab-rates.js)
    "No runs yet. Press the first button.": "아직 실험이 없어요. 첫 번째 버튼을 누르세요.",

    // widget string (assets/js/widgets-lab-rates.js)
    "runs at {T} °C": "{T} °C에서의 실험",

    // widget string (assets/js/widgets-lab-rates.js)
    "line of best fit": "가장 잘 맞는 직선",

    // widget string (assets/js/widgets-lab-rates.js)
    "1/t = {m} × [S₂O₃²⁻] {s} {c} (intercept close to 0 means 1/t is proportional to concentration)": "1/t = {m} × [S₂O₃²⁻] {s} {c} (절편이 0에 가까우면 1/t가 농도에 비례한다는 뜻이에요)",

    // widget string (assets/js/widgets-lab-rates.js)
    "Needs at least 3 runs at the temperature shown, and the line switched on.": "표시된 온도에서의 실험이 3회 이상 필요하고 직선을 켜야 해요.",

    // widget string (assets/js/widgets-lab-rates.js)
    "Graph of 1/t against the concentration of sodium thiosulfate for the runs at the chosen starting temperature": "선택한 처음 온도에서의 실험으로 그린 싸이오황산 나트륨의 농도에 따른 1/t 그래프",

    // widget string (assets/js/widgets-lab-rates.js)
    "view from above": "위에서 본 모습",

    // widget string (assets/js/widgets-lab-rates.js)
    "mixture": "혼합물",

    // widget string (assets/js/widgets-lab-rates.js)
    "cross gone": "십자 표시가 사라짐",

    // widget string (assets/js/widgets-lab-rates.js)
    "cross fading": "십자 표시가 흐려지는 중",

    // widget string (assets/js/widgets-lab-rates.js)
    "clear, cross visible": "맑음, 십자 표시가 보임",

    // widget string (assets/js/widgets-lab-rates.js)
    "{v} cm³ Na₂S₂O₃, {T} °C": "Na₂S₂O₃ {v} cm³, {T} °C",

    // widget string (assets/js/widgets-lab-rates.js)
    "Temperatures": "온도",

    // widget string (assets/js/widgets-lab-rates.js)
    "20 to 50 °C, seven runs": "20~50 °C, 실험 7번",

    // widget string (assets/js/widgets-lab-rates.js)
    "20 to 30 °C, six runs": "20~30 °C, 실험 6번",

    // widget string (assets/js/widgets-lab-rates.js)
    "Run a new series": "새 실험 묶음 하기",

    // widget string (assets/js/widgets-lab-rates.js)
    "Compare with the model’s Eₐ": "모형의 Eₐ와 비교",

    // widget string (assets/js/widgets-lab-rates.js)
    "Gradient": "기울기",

    // widget string (assets/js/widgets-lab-rates.js)
    "Eₐ from the gradient": "기울기로 구한 Eₐ",

    // widget string (assets/js/widgets-lab-rates.js)
    "Hide the model’s Eₐ": "모형의 Eₐ 숨기기",

    // widget string (assets/js/widgets-lab-rates.js)
    "{g} K": "{g} K",

    // widget string (assets/js/widgets-lab-rates.js)
    "{e} kJ mol⁻¹": "{e} kJ mol⁻¹",

    // widget string (assets/js/widgets-lab-rates.js)
    "model’s Eₐ {a} kJ mol⁻¹; yours {b} kJ mol⁻¹; difference {p} %": "모형의 Eₐ {a} kJ mol⁻¹, 내 값 {b} kJ mol⁻¹, 차이 {p} %",

    // widget string (assets/js/widgets-lab-rates.js)
    "model’s Eₐ {a} kJ mol⁻¹ (add the line to compare)": "모형의 Eₐ {a} kJ mol⁻¹ (비교하려면 직선을 더하세요)",

    // widget string (assets/js/widgets-lab-rates.js)
    "Hidden. Find Eₐ first, then compare.": "숨겨져 있어요. 먼저 Eₐ를 구한 다음 비교하세요.",

    // widget string (assets/js/widgets-lab-rates.js)
    "Graph of ln(1/t) against 1000/T for the temperature series. The points fall close to a straight line with a negative gradient.": "온도 변화 실험에서 1000/T에 대한 ln(1/t) 그래프. 점들이 기울기가 음수인 직선에 가깝게 놓여요.",

    // widget string (assets/js/widgets-lab-rates.js)
    "1/T / 10⁻³ K⁻¹": "1/T / 10⁻³ K⁻¹",

    // widget string (assets/js/widgets-lab-rates.js)
    "ln(1/t)": "ln(1/t)",

    // widget string (assets/js/widgets-lab-rates.js)
    "Temperature series: 50.0 cm³ of 0.100 mol dm⁻³ Na₂S₂O₃ each time": "온도 변화 실험: 매번 0.100 mol dm⁻³ Na₂S₂O₃ 50.0 cm³",

    // widget string (assets/js/widgets-lab-rates.js)
    "T / K": "T / K",

  }
});
