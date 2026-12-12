/* lab-titration — ko translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ko', 'lab-titration', {
  strings: {

    // page title (browser tab)
    "Lab 15 Acid–base titration | IB Chem Lab": "실험 15 산-염기 적정 | IB Chem Lab",

    // Acid–base titration > page header > p
    "Lab 15 · Reactivity 3.1": "실험 15 · Reactivity 3.1",

    // Acid–base titration > page header > h1
    "Acid–base titration": "산-염기 적정",

    // Acid–base titration > page header > span
    "How can careful measurements of volume tell us the concentration of an acid or a base, and how sure can we be of the answer?": "부피를 정확히 재면 산이나 염기의 농도를 어떻게 알 수 있을까요? 그리고 그 답을 얼마나 믿을 수 있을까요?",

    // What you need to be able to do > h2
    "What you need to be able to do": "할 수 있어야 하는 것",

    // What you need to be able to do > p
    "This lab practises the skills behind neutralization and titration in Reactivity 3.1 (and the amount-of-substance calculations of Reactivity 2.1). The checklist items marked HL are Additional HL, and are hidden in “SL core only” mode. Tick each item when you can do it without help.": "이 실험에서는 Reactivity 3.1의 중화 반응과 적정에 필요한 기술(그리고 Reactivity 2.1의 물질량 계산)을 연습해요. HL이라고 표시된 체크리스트 항목은 Additional HL이며, ‘SL 핵심만’ 모드에서는 숨겨져요. 도움 없이 할 수 있게 되면 항목마다 체크하세요.",

    // What you need to be able to do > checklist > span
    "Describe how to use a pipette and a burette correctly, including rinsing, filling, removing air from the tip and reading the meniscus.": "피펫과 뷰렛을 올바르게 쓰는 방법을 설명할 수 있다. 헹구기, 채우기, 끝부분의 공기 빼기, 메니스커스 읽기를 포함한다.",

    // What you need to be able to do > checklist > span
    "Name the independent, dependent and controlled variables of a titration, and give real safety precautions.": "적정의 독립변수, 종속변수, 통제변수를 말하고, 실제로 지켜야 할 안전 수칙을 쓸 수 있다.",

    // What you need to be able to do > checklist > span
    "Record burette readings to ±0.05 cm³ in a table with headings and units, and work out each titre.": "뷰렛 눈금을 ±0.05 cm³까지 읽어 머리글과 단위가 있는 표에 기록하고, 각 적정값을 구할 수 있다.",

    // What you need to be able to do > checklist > span
    "Do a rough titration, then accurate ones until two or more titres are concordant (within 0.10 cm³), and average only those.": "예비 적정을 한 뒤, 적정값 두 개 이상이 일치할 때까지(0.10 cm³ 이내) 본 적정을 하고, 일치한 값만 평균 낼 수 있다.",

    // What you need to be able to do > checklist > span
    "Use the mole ratio from the equation to calculate the concentration of the unknown in mol dm⁻³.": "반응식의 몰비를 이용해 미지 용액의 농도를 mol dm⁻³ 단위로 계산할 수 있다.",

    // What you need to be able to do > checklist > span
    "Find the uncertainty of the titre and of the pipette, add the percentage uncertainties for the result, and compare the result with a percentage error.": "적정값과 피펫의 불확도를 구하고, 백분율 불확도를 더해 결과의 불확도를 구한 뒤, 백분율 오차와 비교할 수 있다.",

    // What you need to be able to do > checklist > span
    "Say what an indicator does and describe the colour change of methyl orange and phenolphthalein.": "지시약이 하는 일을 말하고, 메틸 오렌지와 페놀프탈레인의 색 변화를 설명할 수 있다.",

    // What you need to be able to do > checklist > span
    "Identify random and systematic errors in a titration and suggest improvements that fix them.": "적정에서 우연 오차와 계통 오차를 찾아내고, 그 오차를 줄이는 개선 방법을 제안할 수 있다.",

    // What you need to be able to do > checklist > Additional HL > span
    "Take pH readings during a titration, plot the pH curve and find the equivalence point from the steepest section.": "적정하는 동안 pH를 측정하고, pH 곡선을 그려 가장 가파른 구간에서 당량점을 찾을 수 있다.",

    // What you need to be able to do > checklist > Additional HL > span
    "Tell the equivalence point from the end point, and choose an indicator whose colour-change range lies on the steep part of the curve.": "당량점과 종말점을 구별하고, 색 변화 범위가 곡선의 가파른 구간에 놓이는 지시약을 고를 수 있다.",

    // The chemistry behind it > data-toc attribute
    // The chemistry behind it > h2
    "The chemistry behind it": "화학 원리",

    // The chemistry behind it > p
    "A <dfn data-def=\"A method of finding the concentration of a solution by measuring the volume of another solution of known concentration that reacts exactly with it.\">titration</dfn> measures how much of one solution is needed to react exactly with a measured volume of another. For an acid and a base the reaction is neutralization. A strong acid and a strong base, and the weak acid ethanoic acid with a strong base, react in a 1 : 1 ratio:": "<dfn data-def=\"농도를 아는 다른 용액과 정확히 반응하는 부피를 재어서 용액의 농도를 구하는 방법.\">적정 <span class=\"en-term\">(titration)</span></dfn>은 한 용액이 다른 용액의 일정한 부피와 정확히 반응하는 데 얼마나 필요한지를 재는 방법이에요. 산과 염기라면 이 반응은 중화예요. 강산과 강염기, 그리고 약산인 ethanoic acid와 강염기는 1 : 1 비로 반응해요.",

    // The chemistry behind it > data-def attribute
    "A method of finding the concentration of a solution by measuring the volume of another solution of known concentration that reacts exactly with it.": "농도를 아는 다른 용액과 정확히 반응하는 부피를 재어서 용액의 농도를 구하는 방법.",

    // The chemistry behind it > p
    "The solution in the burette is the <dfn data-def=\"A solution whose concentration is known accurately.\">standard solution</dfn>. The solution in the flask is the one you want to find out about. The point at which exactly equal amounts have reacted (here, equal moles of H<sup>+</sup> and OH<sup>−</sup>) is the <dfn data-def=\"The point in a titration at which the amounts of the two reactants are exactly in the ratio of the balanced equation.\">equivalence point</dfn>. You cannot see it directly, so you add an indicator that changes colour near it. The point where the indicator changes colour is the <dfn data-def=\"The point in a titration at which the indicator changes colour. It is where you stop, and it should be as close as possible to the equivalence point.\">end point</dfn>.": "뷰렛에 든 용액이 <dfn data-def=\"농도를 정확히 아는 용액.\">표준 용액 <span class=\"en-term\">(standard solution)</span></dfn>이에요. 플라스크에 든 용액이 알아내려는 용액이에요. 두 물질이 정확히 같은 양만큼 반응한 지점(여기서는 H<sup>+</sup>와 OH<sup>−</sup>의 몰수가 같은 지점)이 <dfn data-def=\"적정에서 두 반응물의 양이 균형 맞춘 반응식의 비와 정확히 같아지는 지점.\">당량점 <span class=\"en-term\">(equivalence point)</span></dfn>이에요. 당량점은 눈으로 직접 볼 수 없으므로, 그 근처에서 색이 변하는 지시약을 넣어요. 지시약의 색이 변하는 지점이 <dfn data-def=\"적정에서 지시약의 색이 변하는 지점. 여기서 적정을 멈추며, 당량점에 최대한 가까워야 한다.\">종말점 <span class=\"en-term\">(end point)</span></dfn>이에요.",

    // The chemistry behind it > data-def attribute
    "A solution whose concentration is known accurately.": "농도를 정확히 아는 용액.",

    // The chemistry behind it > data-def attribute
    "The point in a titration at which the amounts of the two reactants are exactly in the ratio of the balanced equation.": "적정에서 두 반응물의 양이 균형 맞춘 반응식의 비와 정확히 같아지는 지점.",

    // The chemistry behind it > data-def attribute
    "The point in a titration at which the indicator changes colour. It is where you stop, and it should be as close as possible to the equivalence point.": "적정에서 지시약의 색이 변하는 지점. 여기서 적정을 멈추며, 당량점에 최대한 가까워야 한다.",

    // The chemistry behind it > equation > dd
    "amount of solute <span class=\"unit\">mol</span>": "용질의 양 <span class=\"unit\">mol</span>",

    // The chemistry behind it > equation > dd
    "concentration <span class=\"unit\">mol dm⁻³</span>": "농도 <span class=\"unit\">mol dm⁻³</span>",

    // The chemistry behind it > equation > dd
    "volume of solution in dm³ (cm³ ÷ 1000)": "용액의 부피(dm³ 단위, cm³ ÷ 1000)",

    // The chemistry behind it > p
    "For a 1 : 1 reaction, <i>c</i><sub>acid</sub> × <i>V</i><sub>acid</sub> = <i>c</i><sub>base</sub> × <i>V</i><sub>base</sub>, and the volumes can stay in cm³ because the 1000 cancels. For a ratio other than 1 : 1, always go through moles and the equation.": "1 : 1 반응에서는 <i>c</i><sub>acid</sub> × <i>V</i><sub>acid</sub> = <i>c</i><sub>base</sub> × <i>V</i><sub>base</sub>이고, 1000이 약분되므로 부피를 cm³ 그대로 써도 돼요. 비가 1 : 1이 아니면 항상 몰수와 반응식을 거쳐서 계산하세요.",

    // The chemistry behind it > h3
    "Two indicators": "지시약 두 가지",

    // The chemistry behind it > table > caption
    "Indicators used in this lab (textbook colour-change ranges)": "이 실험에서 쓰는 지시약(교과서의 색 변화 범위)",

    // The chemistry behind it > table > th
    "Indicator": "지시약",

    // The chemistry behind it > table > th
    "pH range of the colour change": "색이 변하는 pH 범위",

    // The chemistry behind it > table > th
    "Colour in acid": "산성에서의 색",

    // The chemistry behind it > table > th
    "Colour in alkali": "염기성에서의 색",

    // The chemistry behind it > table > th
    "methyl orange": "메틸 오렌지",

    // The chemistry behind it > table > td
    // widget string (assets/js/widgets-lab-titration.js)
    "red": "빨간색",

    // The chemistry behind it > table > td
    "yellow (orange in between)": "노란색(중간은 주황색)",

    // The chemistry behind it > table > th
    "phenolphthalein": "페놀프탈레인",

    // The chemistry behind it > table > td
    // widget string (assets/js/widgets-lab-titration.js)
    "colourless": "무색",

    // The chemistry behind it > table > td
    // widget string (assets/js/widgets-lab-titration.js)
    "pink": "분홍색",

    // The chemistry behind it > p
    "These ranges are textbook values. In the simulation, the colours in the drawing are stand-ins drawn from the site’s colour palette, and the colour name is always written beside them. For why an indicator works, and for how to choose one, see <a href=\"../topics/r3-1h.html#indicators\">indicators</a> and <a href=\"../topics/r3-1h.html#choosing\">choosing an indicator</a> (Additional HL). For the strong acid–strong base curve, see <a href=\"../topics/r3-1.html#ph-curves\">titration curves</a>.": "이 범위는 교과서 값이에요. 시뮬레이션에서 그림 속 색은 사이트의 색 팔레트에서 가져온 대용 색이고, 색 이름을 항상 옆에 써 두었어요. 지시약이 왜 작용하는지와 어떻게 고르는지는 <a href=\"../topics/r3-1h.html#indicators\">지시약</a>과 <a href=\"../topics/r3-1h.html#choosing\">지시약 고르기</a>(Additional HL)를 보세요. 강산-강염기 곡선은 <a href=\"../topics/r3-1.html#ph-curves\">적정 곡선</a>을 보세요.",

    // Aim, variables and safety > data-toc attribute
    // Aim, variables and safety > h2
    "Aim, variables and safety": "목표, 변수, 안전",

    // Aim, variables and safety > p
    "<strong>Aim:</strong> to find the concentration of an unknown acid (or base) by titration against a standard solution, to compare the result with the accepted value, and to decide whether any difference can be explained by the uncertainties of the apparatus.": "<strong>목표:</strong> 표준 용액으로 적정하여 미지 산(또는 염기)의 농도를 구하고, 결과를 인정값과 비교하며, 그 차이가 기구의 불확도로 설명되는지 판단한다.",

    // Aim, variables and safety > table > caption
    "Variables": "변수",

    // Aim, variables and safety > table > th
    "Type": "종류",

    // Aim, variables and safety > table > th
    "Variable": "변수",

    // Aim, variables and safety > table > th
    "How it is measured or kept the same": "측정하거나 같게 유지하는 방법",

    // Aim, variables and safety > table > th
    "Independent": "독립변수",

    // Aim, variables and safety > table > td
    "the solution being analysed (and, when you compare indicators, the indicator used)": "분석하는 용액(지시약을 비교할 때는 사용한 지시약도)",

    // Aim, variables and safety > table > td
    "the unknown acid or base; one indicator per set of titrations": "미지의 산 또는 염기. 적정 한 세트마다 지시약 하나",

    // Aim, variables and safety > table > th
    "Dependent": "종속변수",

    // Aim, variables and safety > table > td
    "volume of standard solution needed to reach the end point (the titre)": "종말점에 이를 때까지 필요한 표준 용액의 부피(적정값)",

    // Aim, variables and safety > table > td
    "burette, each reading ±0.05 cm³; judge the first permanent colour change, always on the same white tile": "뷰렛, 눈금 하나당 ±0.05 cm³. 처음으로 사라지지 않는 색 변화를 판단하고, 항상 같은 흰 타일 위에서 본다",

    // Aim, variables and safety > table > th
    "Controlled": "통제변수",

    // Aim, variables and safety > table > td
    "volume of the solution in the flask": "플라스크 속 용액의 부피",

    // Aim, variables and safety > table > td
    "25.00 cm³ by pipette (±0.06 cm³) every time": "매번 피펫으로 25.00 cm³(±0.06 cm³)",

    // Aim, variables and safety > table > td
    "concentration of the standard solution": "표준 용액의 농도",

    // Aim, variables and safety > table > td
    "same burette solution, kept stoppered; not diluted by rinsing water": "같은 뷰렛 용액을 쓰고 마개를 닫아 둠. 헹군 물로 묽어지지 않게 함",

    // Aim, variables and safety > table > td
    "indicator and number of drops": "지시약과 방울 수",

    // Aim, variables and safety > table > td
    "the same indicator, 3 drops, in every flask. The indicator is itself a weak acid or base and uses a tiny amount of titrant.": "모든 플라스크에 같은 지시약 3방울. 지시약 자체가 약산이나 약염기이므로 적정 용액을 아주 조금 소모해요.",

    // Aim, variables and safety > table > td
    "temperature": "온도",

    // Aim, variables and safety > table > td
    "room temperature; solutions left in the room so that glassware is not warm": "실온. 유리 기구가 따뜻하지 않도록 용액을 실험실에 두어 둠",

    // Aim, variables and safety > h3
    "Equipment": "준비물",

    // Aim, variables and safety > li
    "50 cm³ burette, a small funnel, retort stand with a clamp and a white tile": "50 cm³ 뷰렛, 작은 깔때기, 클램프가 달린 스탠드, 흰 타일",

    // Aim, variables and safety > li
    "25.00 cm³ pipette with a pipette filler (never use your mouth)": "25.00 cm³ 피펫과 피펫 필러(입으로 빨지 않기)",

    // Aim, variables and safety > li
    "250 cm³ conical flasks, wash bottle of distilled water, beakers for the solutions": "250 cm³ 삼각 플라스크, 증류수 세척병, 용액을 담을 비커",

    // Aim, variables and safety > li
    "0.1000 mol dm⁻³ standard NaOH or HCl; the unknown acid or base; methyl orange and phenolphthalein indicator solutions": "0.1000 mol dm⁻³ 표준 NaOH 또는 HCl, 미지의 산 또는 염기, 메틸 오렌지와 페놀프탈레인 지시약 용액",

    // Aim, variables and safety > p
    "Wear eye protection. At about 0.1 mol dm⁻³, sodium hydroxide can irritate the eyes and skin and hydrochloric acid is a low hazard, but keep both out of your eyes; wash off any splash with plenty of water. Take more care with any stock solution that is more concentrated. Phenolphthalein is usually supplied as a solution in ethanol, which is flammable, so keep it away from flames. Methyl orange is toxic if swallowed. Use a pipette filler and a funnel, take the funnel out of the burette before you start so a drip cannot fall in and spoil the reading, and mop up spills at once. Clamp the burette firmly, so that it cannot topple, and keep glassware away from the edge of the bench.": "보안경을 쓰세요. 약 0.1 mol dm⁻³ 농도에서 수산화 나트륨은 눈과 피부를 자극할 수 있고 염산은 위험이 낮지만, 둘 다 눈에 들어가지 않게 하세요. 튄 것은 많은 물로 씻어 내세요. 더 진한 원액은 더 조심해서 다루세요. 페놀프탈레인은 보통 ethanol 용액으로 공급되는데 ethanol은 불이 잘 붙으므로 불꽃에서 멀리 두세요. 메틸 오렌지는 삼키면 독성이 있어요. 피펫 필러와 깔때기를 쓰고, 한 방울이 떨어져 눈금 읽기를 망치지 않도록 시작하기 전에 뷰렛에서 깔때기를 빼세요. 쏟은 것은 바로 닦으세요. 뷰렛이 넘어지지 않게 단단히 고정하고, 유리 기구는 실험대 가장자리에서 멀리 두세요.",

    // Method > h2
    "Method": "방법",

    // Method > h3
    "Preparing the apparatus": "기구 준비",

    // Method > li
    "Rinse the burette with a little of the solution it will hold, running some through the tip. <em>Why:</em> water left on the wall would dilute the solution and make the titre too large.": "뷰렛에 담을 용액으로 뷰렛을 조금 헹구고, 일부는 끝부분으로 흘려보내요. <em>이유:</em> 벽에 남은 물이 용액을 묽게 해서 적정값이 너무 커져요.",

    // Method > li
    "Rinse the pipette with a little of the solution it will hold. <em>Why:</em> the same reason. Do <em>not</em> rinse the pipette or the burette with water just before use.": "피펫도 담을 용액으로 조금 헹궈요. <em>이유:</em> 같은 까닭이에요. 사용 직전에 피펫이나 뷰렛을 물로 헹구면 <em>안 돼요</em>.",

    // Method > li
    "Rinse the conical flask with distilled water only. <em>Why:</em> a damp flask is fine because it does not change the number of moles of acid or base you put in. Rinsing it with the solution would add extra moles.": "삼각 플라스크는 증류수로만 헹궈요. <em>이유:</em> 젖은 플라스크는 괜찮아요. 넣는 산이나 염기의 몰수가 바뀌지 않기 때문이에요. 용액으로 헹구면 몰수가 늘어나요.",

    // Method > li
    "Fill the burette using a funnel, then take the funnel out. Open the tap so the tip is completely filled and there is no air bubble, and set the level a little below the 0 mark. <em>Why:</em> an air bubble in the tip leaves during the titration and makes the volume read from the scale larger than the volume delivered.": "깔때기를 써서 뷰렛을 채운 뒤 깔때기를 빼요. 꼭지를 열어 끝부분이 완전히 차고 공기 방울이 없게 한 다음, 액면을 0 눈금보다 조금 아래에 맞춰요. <em>이유:</em> 끝부분에 있던 공기 방울이 적정 중에 빠져나가면, 눈금에서 읽은 부피가 실제로 나온 부피보다 커져요.",

    // Method > h3
    "Titrating": "적정하기",

    // Method > li
    "Use the pipette to put 25.00 cm³ of the solution in the flask, touching the tip against the wall for a moment, and add 3 drops of indicator. Stand the flask on a white tile. <em>Why:</em> the tile makes the colour change easy to see. Do not blow out the last drop.": "피펫으로 용액 25.00 cm³를 플라스크에 넣어요. 끝을 벽에 잠깐 대고, 지시약 3방울을 넣어요. 플라스크를 흰 타일 위에 올려요. <em>이유:</em> 타일이 있으면 색 변화가 잘 보여요. 마지막 한 방울을 불어서 내보내지 마세요.",

    // Method > li
    "Record the initial burette reading to the nearest 0.05 cm³, with your eye level with the bottom of the meniscus.": "처음 뷰렛 눈금을 0.05 cm³ 단위로 기록해요. 눈높이를 메니스커스의 아래쪽에 맞춰요.",

    // Method > li
    "<strong>Rough titration:</strong> run in the titrant about 1 cm³ at a time, swirling all the time, until the colour changes. Record the volume. <em>Why:</em> this tells you roughly where the end point is, so that you can approach it slowly next time. The rough titre is not used in the average.": "<strong>예비 적정:</strong> 계속 흔들면서 적정 용액을 약 1 cm³씩 넣어 색이 변할 때까지 가요. 부피를 기록해요. <em>이유:</em> 종말점이 대략 어디인지 알면 다음에 천천히 다가갈 수 있어요. 예비 적정값은 평균에 넣지 않아요.",

    // Method > li
    "<strong>Accurate titrations:</strong> refill to near zero and add titrant quickly until about 2 cm³ before the rough titre, then add it drop by drop. Wash the inside of the flask with distilled water from the wash bottle. <em>Why:</em> the washing water adds no moles of acid or base, and it brings drops from the wall into the solution.": "<strong>본 적정:</strong> 뷰렛을 0 가까이까지 다시 채우고, 예비 적정값보다 약 2 cm³ 앞까지는 적정 용액을 빠르게 넣은 뒤 한 방울씩 넣어요. 세척병의 증류수로 플라스크 안쪽 벽을 씻어 내요. <em>이유:</em> 씻은 물은 산이나 염기의 몰수를 늘리지 않고, 벽에 묻은 방울을 용액 속으로 들어가게 해요.",

    // Method > li
    "Stop at the first permanent colour change (it lasts 30 s). Record the final reading.": "처음으로 사라지지 않는 색 변화(30초 동안 유지됨)에서 멈춰요. 마지막 눈금을 기록해요.",

    // Method > li
    "Repeat until you have at least two accurate titres within 0.10 cm³ of each other (concordant). Take the mean of these titres only.": "서로 0.10 cm³ 이내인(일치하는) 본 적정값이 적어도 두 개 나올 때까지 반복해요. 이 적정값들만 평균을 내요.",

    // Run the experiment > data-toc attribute
    // Run the experiment > h2
    "Run the experiment": "실험하기",

    // Run the experiment > p
    "Choose an experiment and an indicator. Move the slider (or use the buttons) to add titrant from the burette, and watch the colour in the flask. About 1 drop is 0.05 cm³. When you reach the end point, press “Record rough titration” (the first time) or “Record accurate titration”. The burette is refilled to a new starting reading each time. Press “Analyse my titres” to get the mean of the concordant titres, the concentration and the percentage error. Each new run gives a different hidden concentration, a pipette whose true volume differs a little from 25.00 cm³, and a small random error when you read the burette, just as in a real lab.": "실험과 지시약을 고르세요. 슬라이더(또는 버튼)로 뷰렛에서 적정 용액을 넣으면서 플라스크의 색을 살펴보세요. 약 1방울이 0.05 cm³예요. 종말점에 이르면 처음에는 ‘예비 적정 기록’, 그다음에는 ‘본 적정 기록’을 누르세요. 뷰렛은 매번 새 시작 눈금으로 다시 채워져요. ‘내 적정값 분석’을 누르면 일치하는 적정값의 평균, 농도, 백분율 오차가 나와요. 새로 실험할 때마다 숨겨진 농도가 달라지고, 피펫의 실제 부피가 25.00 cm³에서 조금 다르고, 뷰렛을 읽을 때 작은 무작위 오차가 생겨요. 실제 실험실과 똑같아요.",

    // Run the experiment > widget > data-title attribute
    "Titration rig": "적정 장치",

    // Run the experiment > widget > figcaption
    "The drawing shows the burette (readings in cm³) and the flask. The colour name is written in the readout and beside the flask, because the colours on screen are only stand-ins for the real ones. The model solves the acid–base equilibria at every volume, so the end point of each indicator is where the real one would be.": "그림은 뷰렛(눈금은 cm³ 단위)과 플라스크를 보여 줘요. 화면의 색은 실제 색의 대용일 뿐이므로, 결과 창과 플라스크 옆에 색 이름을 적어 두었어요. 이 모델은 모든 부피에서 산-염기 평형을 풀기 때문에, 지시약마다 종말점이 실제 지시약과 같은 곳에 나타나요.",

    // Run the experiment > h3
    "Runs to try": "해 볼 실험",

    // Run the experiment > li
    "Unknown HCl with phenolphthalein. Do a rough titration, then three accurate ones, and analyse.": "미지의 HCl을 페놀프탈레인으로 적정해요. 예비 적정을 한 번, 본 적정을 세 번 한 뒤 분석해요.",

    // Run the experiment > li
    "Same experiment with methyl orange. Is the end point the same? Compare the two means.": "같은 실험을 메틸 오렌지로 해요. 종말점이 같을까요? 두 평균을 비교해 보세요.",

    // Run the experiment > li
    "Unknown ethanoic acid with phenolphthalein. Then repeat with methyl orange. What goes wrong, and how does the colour change look as you add titrant?": "미지의 ethanoic acid를 페놀프탈레인으로 적정해요. 그다음 메틸 오렌지로 다시 해 보세요. 무엇이 잘못될까요? 적정 용액을 넣을 때 색 변화는 어떻게 보일까요?",

    // Run the experiment > li
    "Standardise NaOH with HCl from the burette and methyl orange. Which way does the colour change, and what do you stop at?": "뷰렛의 HCl과 메틸 오렌지로 NaOH를 표준화해요. 색은 어느 방향으로 변하고, 어느 색에서 멈춰야 할까요?",

    // Run the experiment > li
    "Deliberately overshoot one titration by a few drops. What happens to your mean if you include it in the average?": "일부러 적정 하나를 몇 방울 지나치게 넣어 보세요. 그 값을 평균에 넣으면 평균이 어떻게 될까요?",

    // Run the experiment > key idea > p
    "The rough titration is not wasted: it tells you where to slow down. It is never included in the mean. When you average, use only the accurate titres that agree within 0.10 cm³, which is the combined uncertainty of reading a burette twice.": "예비 적정은 헛수고가 아니에요. 어디서 속도를 줄여야 하는지 알려 줘요. 단, 평균에는 절대 넣지 않아요. 평균을 낼 때는 서로 0.10 cm³ 이내로 일치하는 본 적정값만 써요. 0.10 cm³는 뷰렛 눈금을 두 번 읽을 때의 합산 불확도예요.",

    // Run the experiment > Additional HL > h3
    "AHL: measure the pH curve": "AHL: pH 곡선 측정하기",

    // Run the experiment > Additional HL > p
    "A pH meter dipped in the flask gives the pH after each addition. The graph of pH against volume is the <dfn data-def=\"A graph of pH against the volume of titrant added during a titration.\">pH curve</dfn>. Take the readings for each titration, find the equivalence point from the steepest part of the curve, and see whether the end point of each indicator falls on it. Try all three titrations with both indicators. (The data are simulated: each run has a small calibration error in the meter, and the readings include a little random noise.)": "플라스크에 pH 측정기를 담가 두면 용액을 넣을 때마다 pH를 알 수 있어요. 부피에 대한 pH 그래프가 <dfn data-def=\"적정하는 동안 넣은 적정 용액의 부피에 대한 pH 그래프.\">pH 곡선 <span class=\"en-term\">(pH curve)</span></dfn>이에요. 적정마다 측정값을 얻고, 곡선의 가장 가파른 부분에서 당량점을 찾은 다음, 각 지시약의 종말점이 그 위에 놓이는지 확인해요. 세 가지 적정을 두 지시약으로 모두 해 보세요. (자료는 모의 데이터예요. 실험마다 측정기에 작은 보정 오차가 있고, 측정값에는 약간의 무작위 잡음이 섞여 있어요.)",

    // Run the experiment > Additional HL > data-def attribute
    "A graph of pH against the volume of titrant added during a titration.": "적정하는 동안 넣은 적정 용액의 부피에 대한 pH 그래프.",

    // Run the experiment > widget > Additional HL > data-title attribute
    "pH curve and indicator match": "pH 곡선과 지시약의 일치",

    // Run the experiment > widget > Additional HL > figcaption
    "Horizontal lines mark the colour-change range of the chosen indicator; the vertical line is the equivalence point from your readings. The model uses textbook values: p<i>K</i><sub>a</sub> of ethanoic acid 4.76, p<i>K</i><sub>b</sub> of ammonia 4.75, and <i>K</i><sub>w</sub> = 1.0 × 10<sup>−14</sup> at 25 °C. “Suitable” is judged here as: the indicator’s end point is within 0.15 cm³ (3 drops) of the equivalence point.": "가로선은 고른 지시약의 색 변화 범위를 나타내고, 세로선은 측정값에서 구한 당량점이에요. 이 모델은 교과서 값을 써요. ethanoic acid의 p<i>K</i><sub>a</sub>는 4.76, 암모니아의 p<i>K</i><sub>b</sub>는 4.75이고, 25 °C에서 <i>K</i><sub>w</sub> = 1.0 × 10<sup>−14</sup>이에요. 여기서 ‘적합’은 지시약의 종말점이 당량점에서 0.15 cm³(3방울) 이내에 있는 경우를 뜻해요.",

    // Run the experiment > Additional HL > li
    "<strong>HCl with NaOH:</strong> the vertical section is long, so both methyl orange and phenolphthalein work.": "<strong>HCl과 NaOH:</strong> 수직 구간이 길어서 메틸 오렌지와 페놀프탈레인 둘 다 쓸 수 있어요.",

    // Run the experiment > Additional HL > li
    "<strong>Ethanoic acid with NaOH:</strong> the equivalence point is above pH 7 and the vertical section lies at about pH 7 to 10.3. Methyl orange changes colour in the buffer region, long before the equivalence point.": "<strong>ethanoic acid와 NaOH:</strong> 당량점이 pH 7보다 위에 있고, 수직 구간은 약 pH 7에서 10.3 사이예요. 메틸 오렌지는 당량점보다 훨씬 앞의 완충 구간에서 색이 변해요.",

    // Run the experiment > Additional HL > li
    "<strong>Ammonia with HCl:</strong> the equivalence point is below pH 7, so phenolphthalein changes colour far too early.": "<strong>암모니아와 HCl:</strong> 당량점이 pH 7보다 아래에 있어서, 페놀프탈레인은 훨씬 일찍 색이 변해요.",

    // Processing the data > data-toc attribute
    // Processing the data > h2
    "Processing the data": "자료 처리",

    // Processing the data > p
    "Find each titre as final reading − initial reading. Ignore the rough titration. Choose the accurate titres that are concordant (within 0.10 cm³ of each other), take their mean, and use the mean in your calculation. Do not average a titre that is clearly different from the others, and do not throw away a titre only because it is far from what you expected.": "각 적정값은 나중 눈금 − 처음 눈금으로 구해요. 예비 적정은 무시해요. 일치하는 본 적정값(서로 0.10 cm³ 이내)을 골라 평균을 내고, 그 평균을 계산에 써요. 다른 값과 확실히 다른 적정값은 평균에 넣지 말고, 기대한 값과 멀다는 이유만으로 적정값을 버리지도 마세요.",

    // Processing the data > table > caption
    "Titration of 25.00 cm³ of hydrochloric acid with 0.1000 mol dm⁻³ sodium hydroxide, phenolphthalein indicator (burette readings ±0.05 cm³)": "25.00 cm³ 염산을 0.1000 mol dm⁻³ 수산화 나트륨으로 적정함, 페놀프탈레인 지시약(뷰렛 눈금 ±0.05 cm³)",

    // Processing the data > table > th
    // widget string (assets/js/widgets-lab-titration.js)
    "Titration": "적정",

    // Processing the data > table > th
    // widget string (assets/js/widgets-lab-titration.js)
    "Initial reading / cm³": "처음 눈금 / cm³",

    // Processing the data > table > th
    // widget string (assets/js/widgets-lab-titration.js)
    "Final reading / cm³": "나중 눈금 / cm³",

    // Processing the data > table > th
    // widget string (assets/js/widgets-lab-titration.js)
    "Titre / cm³": "적정값 / cm³",

    // Processing the data > table > th
    // widget string (assets/js/widgets-lab-titration.js)
    "rough": "예비",

    // Processing the data > worked example > h3
    "The concentration of the hydrochloric acid": "염산의 농도",

    // Processing the data > worked example > p
    "Use the table above. Find the mean titre, the concentration of the hydrochloric acid, its uncertainty, and the percentage error. The concentration marked on the stock bottle is 0.1000 mol dm⁻³. The pipette is 25.00 ± 0.06 cm³.": "위의 표를 이용하세요. 평균 적정값, 염산의 농도, 그 불확도, 백분율 오차를 구하세요. 원액 병에 적힌 농도는 0.1000 mol dm⁻³예요. 피펫은 25.00 ± 0.06 cm³예요.",

    // Processing the data > worked example > data-title attribute
    "Choose the concordant titres": "일치하는 적정값 고르기",

    // Processing the data > worked example > p
    "The rough titre (26.40) is only a guide. Titre 1 (25.65) is 0.35 cm³ from the others: probably a drop too many. Titres 2, 3 and 4 lie within 0.10 cm³ of one another.": "예비 적정값(26.40)은 참고일 뿐이에요. 적정 1(25.65)은 다른 값들과 0.35 cm³ 차이가 나요. 아마 한 방울 더 넣은 것 같아요. 적정 2, 3, 4는 서로 0.10 cm³ 이내예요.",

    // Processing the data > worked example > maths line
    "25.30, 25.20 and 25.25 cm³ (spread 25.30 − 25.20 = 0.10 cm³)": "25.30, 25.20, 25.25 cm³(차이 25.30 − 25.20 = 0.10 cm³)",

    // Processing the data > worked example > data-title attribute
    "Take the mean": "평균 구하기",

    // Processing the data > worked example > p
    "The mean of concordant titres reduces the effect of random reading error.": "일치하는 적정값의 평균을 내면 읽기의 우연 오차 영향이 줄어요.",

    // Processing the data > worked example > maths line
    "mean titre = (25.30 + 25.20 + 25.25) ÷ 3 = 25.25 cm³": "평균 적정값 = (25.30 + 25.20 + 25.25) ÷ 3 = 25.25 cm³",

    // Processing the data > worked example > data-title attribute
    "Amount of NaOH": "NaOH의 양",

    // Processing the data > worked example > p
    "Use <i>n</i> = <i>c</i><i>V</i>, with the volume in dm³.": "<i>n</i> = <i>c</i><i>V</i>를 쓰고, 부피는 dm³ 단위로 해요.",

    // Processing the data > worked example > data-title attribute
    "Use the mole ratio": "몰비 이용하기",

    // Processing the data > worked example > p
    "HCl + NaOH → NaCl + H<sub>2</sub>O is 1 : 1, so the moles of HCl in the flask equal the moles of NaOH.": "HCl + NaOH → NaCl + H<sub>2</sub>O는 1 : 1이므로, 플라스크 속 HCl의 몰수는 NaOH의 몰수와 같아요.",

    // Processing the data > worked example > data-title attribute
    "Concentration of the acid": "산의 농도",

    // Processing the data > worked example > p
    "Divide by the volume of acid, 25.00 cm³ = 0.02500 dm³.": "산의 부피 25.00 cm³ = 0.02500 dm³로 나눠요.",

    // Processing the data > worked example > data-title attribute
    "Percentage uncertainty": "백분율 불확도",

    // Processing the data > worked example > p
    "The titre is a difference of two readings, so its absolute uncertainty is 0.05 + 0.05 = 0.10 cm³. The concentration is found by a quotient, so add the percentage uncertainties.": "적정값은 두 눈금값의 차이이므로 절대 불확도는 0.05 + 0.05 = 0.10 cm³예요. 농도는 나눗셈으로 구하므로 백분율 불확도를 더해요.",

    // Processing the data > worked example > maths line
    "titre: 0.10 ÷ 25.25 × 100 = 0.40 %; pipette: 0.06 ÷ 25.00 × 100 = 0.24 %": "적정값: 0.10 ÷ 25.25 × 100 = 0.40 %; 피펫: 0.06 ÷ 25.00 × 100 = 0.24 %",

    // Processing the data > worked example > maths line
    "total = 0.40 + 0.24 = 0.64 %, so ± 0.64 % × 0.1010 = ± 0.0006 mol dm<sup>−3</sup>": "합계 = 0.40 + 0.24 = 0.64 %, 따라서 ± 0.64 % × 0.1010 = ± 0.0006 mol dm<sup>−3</sup>",

    // Processing the data > worked example > data-title attribute
    // widget string (assets/js/widgets-lab-titration.js)
    "Percentage error": "백분율 오차",

    // Processing the data > worked example > p
    "Compare with the accepted value: |experimental − accepted| ÷ accepted × 100.": "인정값과 비교해요: |실험값 − 인정값| ÷ 인정값 × 100.",

    // Processing the data > worked example > maths line
    "% error = (0.1010 − 0.1000) ÷ 0.1000 × 100 = 1.0 %": "% 오차 = (0.1010 − 0.1000) ÷ 0.1000 × 100 = 1.0 %",

    // Processing the data > worked example > p
    "<i>c</i>(HCl) = 0.1010 ± 0.0006 mol dm<sup>−3</sup>; the percentage error is 1.0 %, which is larger than the percentage uncertainty (0.64 %).": "<i>c</i>(HCl) = 0.1010 ± 0.0006 mol dm<sup>−3</sup>. 백분율 오차는 1.0 %로, 백분율 불확도(0.64 %)보다 커요.",

    // Processing the data > common mistake > p
    "Do not average all the titres “just to use more data”. The rough titre and any titre that is not concordant carry a mistake (an overshoot, a bubble, a splash). Also take care with the volume of the burette solution: the titre is the volume run in, not the final reading.": "‘자료를 더 쓰려고’ 모든 적정값을 평균 내지 마세요. 예비 적정값과 일치하지 않는 적정값에는 실수(지나치게 넣음, 공기 방울, 튀김)가 들어 있어요. 뷰렛 용액의 부피도 조심하세요. 적정값은 넣은 부피이지, 나중 눈금이 아니에요.",

    // Processing the data > try it > p
    "A student titrates 25.00 cm³ of ethanoic acid with 0.1000 mol dm⁻³ sodium hydroxide. The concordant titres are 22.45, 22.40 and 22.50 cm³. The ethanoic acid was made up to 0.0910 mol dm⁻³. Calculate the percentage error in the student’s concentration.": "한 학생이 ethanoic acid 25.00 cm³를 0.1000 mol dm⁻³ 수산화 나트륨으로 적정해요. 일치하는 적정값은 22.45, 22.40, 22.50 cm³예요. ethanoic acid는 0.0910 mol dm⁻³로 만들었어요. 학생이 구한 농도의 백분율 오차를 계산하시오.",

    // Processing the data > try it > li
    "The mean of the concordant titres is 22.45 cm³. Use <i>c</i> = 0.1000 × 22.45 ÷ 25.00.": "일치하는 적정값의 평균은 22.45 cm³예요. <i>c</i> = 0.1000 × 22.45 ÷ 25.00을 써요.",

    // Processing the data > try it > li
    "The concentration is 0.0898 mol dm⁻³. Now use |0.0910 − 0.0898| ÷ 0.0910 × 100.": "농도는 0.0898 mol dm⁻³예요. 이제 |0.0910 − 0.0898| ÷ 0.0910 × 100을 써요.",

    // Processing the data > try it > maths line
    "mean titre = (22.45 + 22.40 + 22.50) ÷ 3 = 22.45 cm³": "평균 적정값 = (22.45 + 22.40 + 22.50) ÷ 3 = 22.45 cm³",

    // Processing the data > try it > maths line
    "% error = (0.0910 − 0.0898) ÷ 0.0910 × 100 = 1.3 %": "% 오차 = (0.0910 − 0.0898) ÷ 0.0910 × 100 = 1.3 %",

    // Processing the data > try it > p
    "The percentage uncertainty is 0.10 ÷ 22.45 × 100 + 0.06 ÷ 25.00 × 100 = 0.45 % + 0.24 % = 0.69 %, which is smaller than the error. A systematic error is likely. The value is low, which fits an end point judged a little early, or a stock solution a little weaker than its label.": "백분율 불확도는 0.10 ÷ 22.45 × 100 + 0.06 ÷ 25.00 × 100 = 0.45 % + 0.24 % = 0.69 %로, 오차보다 작아요. 계통 오차가 있을 가능성이 커요. 값이 낮게 나온 것은 종말점을 조금 일찍 판단했거나, 원액이 라벨보다 조금 묽은 경우와 들어맞아요.",

    // Processing the data > Additional HL > h3
    "AHL: from a pH curve to the equivalence point and an indicator": "AHL: pH 곡선에서 당량점과 지시약 찾기",

    // Processing the data > table > Additional HL > caption
    "pH readings for 25.00 cm³ of ethanoic acid titrated with 0.1000 mol dm⁻³ NaOH (simulated data)": "ethanoic acid 25.00 cm³를 0.1000 mol dm⁻³ NaOH로 적정한 pH 측정값(모의 데이터)",

    // Processing the data > table > Additional HL > th
    "Volume of NaOH / cm³": "NaOH의 부피 / cm³",

    // Processing the data > table > Additional HL > th
    // widget string (assets/js/widgets-lab-titration.js)
    "pH": "pH",

    // Processing the data > worked example > Additional HL > h3
    "Equivalence point, concentration, p<i>K</i><sub>a</sub> and indicator": "당량점, 농도, p<i>K</i><sub>a</sub>, 지시약",

    // Processing the data > worked example > Additional HL > p
    "Use the table. Find the equivalence volume and the concentration of the acid. Find the p<i>K</i><sub>a</sub> and <i>K</i><sub>a</sub> of ethanoic acid from the curve. Decide whether methyl orange (3.1–4.4) or phenolphthalein (8.3–10.0) is suitable.": "표를 이용하세요. 당량점의 부피와 산의 농도를 구하세요. 곡선에서 ethanoic acid의 p<i>K</i><sub>a</sub>와 <i>K</i><sub>a</sub>를 구하세요. 메틸 오렌지(3.1–4.4)와 페놀프탈레인(8.3–10.0) 중 어느 것이 적합한지 판단하세요.",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Find the steep section": "가파른 구간 찾기",

    // Processing the data > worked example > Additional HL > p
    "The equivalence point is in the middle of the vertical section of the curve. The pH changes by 3.1 units between 24.9 and 25.1 cm³, and much more slowly elsewhere.": "당량점은 곡선의 수직 구간 한가운데에 있어요. pH는 24.9 cm³와 25.1 cm³ 사이에서 3.1 단위 바뀌고, 다른 곳에서는 훨씬 천천히 바뀌어요.",

    // Processing the data > worked example > Additional HL > maths line
    "vertical section from 24.9 to 25.1 cm³, middle = 25.0 cm³ (pH 8.73)": "수직 구간 24.9 cm³에서 25.1 cm³, 가운데 = 25.0 cm³(pH 8.73)",

    // Processing the data > worked example > Additional HL > data-title attribute
    // Uncertainties > table > th
    // widget string (assets/js/widgets-lab-titration.js)
    "Concentration": "농도",

    // Processing the data > worked example > Additional HL > p
    "1 : 1 reaction, so the acid concentration follows from the equivalence volume.": "1 : 1 반응이므로 산의 농도는 당량점의 부피로 구할 수 있어요.",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Half-equivalence point": "반당량점",

    // Processing the data > worked example > Additional HL > p
    "At half the equivalence volume, half of the acid has been converted to its conjugate base, so [CH<sub>3</sub>COOH] = [CH<sub>3</sub>COO<sup>−</sup>] and pH = p<i>K</i><sub>a</sub>.": "당량점 부피의 절반에서는 산의 절반이 짝염기로 바뀐 상태이므로 [CH<sub>3</sub>COOH] = [CH<sub>3</sub>COO<sup>−</sup>]이고 pH = p<i>K</i><sub>a</sub>예요.",

    // Processing the data > worked example > Additional HL > maths line
    "half-equivalence = 12.5 cm³, pH = 4.76, so p<i>K</i><sub>a</sub> = 4.76": "반당량점 = 12.5 cm³, pH = 4.76, 따라서 p<i>K</i><sub>a</sub> = 4.76",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Choose the indicator": "지시약 고르기",

    // Processing the data > worked example > Additional HL > p
    "An indicator is suitable if its colour changes within the vertical section, which here reaches from about pH 7 to about pH 10. Methyl orange changes at pH 3.1–4.4, in the buffer region, at about 2 cm³ of NaOH, so the end point is far from 25.0 cm³.": "색이 수직 구간 안에서 변하면 그 지시약은 적합해요. 여기서 수직 구간은 약 pH 7에서 약 pH 10까지예요. 메틸 오렌지는 pH 3.1–4.4, 즉 NaOH 약 2 cm³ 부근의 완충 구간에서 색이 변하므로, 종말점이 25.0 cm³에서 한참 멀어요.",

    // Processing the data > worked example > Additional HL > maths line
    "phenolphthalein 8.3–10.0 lies on the vertical section; the equivalence pH is 8.7": "페놀프탈레인 8.3–10.0은 수직 구간에 놓임. 당량점의 pH는 8.7",

    // Processing the data > worked example > Additional HL > p
    "Equivalence point 25.0 cm³ (pH 8.7); <i>c</i> = 0.100 mol dm<sup>−3</sup>; p<i>K</i><sub>a</sub> = 4.76 (<i>K</i><sub>a</sub> = 1.7 × 10<sup>−5</sup>); phenolphthalein is suitable, methyl orange is not.": "당량점 25.0 cm³(pH 8.7), <i>c</i> = 0.100 mol dm<sup>−3</sup>, p<i>K</i><sub>a</sub> = 4.76(<i>K</i><sub>a</sub> = 1.7 × 10<sup>−5</sup>), 페놀프탈레인은 적합하고 메틸 오렌지는 적합하지 않아요.",

    // Processing the data > try it > Additional HL > p
    "A weak acid HA is titrated with NaOH. The equivalence point is at 20.0 cm³. At 10.0 cm³ the pH is 4.35. Calculate <i>K</i><sub>a</sub> for HA.": "약산 HA를 NaOH로 적정해요. 당량점은 20.0 cm³예요. 10.0 cm³에서 pH는 4.35예요. HA의 <i>K</i><sub>a</sub>를 계산하시오.",

    // Processing the data > try it > Additional HL > li
    "10.0 cm³ is half of 20.0 cm³, the half-equivalence point.": "10.0 cm³는 20.0 cm³의 절반이므로 반당량점이에요.",

    // Processing the data > try it > Additional HL > li
    "At half-equivalence, pH = p<i>K</i><sub>a</sub>, so p<i>K</i><sub>a</sub> = 4.35. Then <i>K</i><sub>a</sub> = 10<sup>−p<i>K</i><sub>a</sub></sup>.": "반당량점에서는 pH = p<i>K</i><sub>a</sub>이므로 p<i>K</i><sub>a</sub> = 4.35예요. 그러면 <i>K</i><sub>a</sub> = 10<sup>−p<i>K</i><sub>a</sub></sup>이에요.",

    // Processing the data > key idea > Additional HL > p
    "Equivalence point and end point are not the same thing. The equivalence point is a fact about the amounts (n(acid) = n(base) in a 1 : 1 reaction). The end point is where the indicator changes colour. A good choice of indicator makes them agree to within a drop or two.": "당량점과 종말점은 같은 것이 아니에요. 당량점은 양에 관한 사실이에요(1 : 1 반응에서 n(acid) = n(base)). 종말점은 지시약의 색이 변하는 지점이에요. 지시약을 잘 고르면 둘이 한두 방울 이내로 일치해요.",

    // Uncertainties > data-toc attribute
    // Uncertainties > h2
    "Uncertainties": "불확도",

    // Uncertainties > p
    "A burette with 0.1 cm³ divisions can be read to the nearest half division, so each reading is ±0.05 cm³. The titre is the difference of two readings, so its absolute uncertainty is the sum, ±0.10 cm³. A 25.00 cm³ pipette is marked with its own tolerance; ±0.06 cm³ is typical of a class B pipette and ±0.03 cm³ of a class A pipette (use the value printed on your glassware). The standard solution is taken to be exact in this lab.": "눈금이 0.1 cm³ 간격인 뷰렛은 눈금 간격의 절반까지 읽을 수 있으므로 눈금 읽기마다 ±0.05 cm³예요. 적정값은 두 눈금값의 차이이므로 절대 불확도는 합인 ±0.10 cm³예요. 25.00 cm³ 피펫에는 자체 허용 오차가 표시되어 있어요. class B 피펫은 보통 ±0.06 cm³, class A 피펫은 ±0.03 cm³예요(내가 쓰는 유리 기구에 인쇄된 값을 쓰세요). 이 실험에서 표준 용액은 정확하다고 봐요.",

    // Uncertainties > table > caption
    "Uncertainties in the worked example": "예제의 불확도",

    // Uncertainties > table > th
    "Quantity": "양",

    // Uncertainties > table > th
    "Value": "값",

    // Uncertainties > table > th
    "How the uncertainty is found": "불확도를 구하는 방법",

    // Uncertainties > table > th
    "Titre": "적정값",

    // Uncertainties > table > td
    "<span class=\"mono\">25.25 ± 0.10 cm³</span>": "<span class=\"mono\">25.25 ± 0.10 cm³</span>",

    // Uncertainties > table > td
    "two burette readings, 0.05 + 0.05 (a difference: add absolute uncertainties)": "뷰렛 눈금 읽기 두 번, 0.05 + 0.05(차이이므로 절대 불확도를 더함)",

    // Uncertainties > table > th
    "% uncertainty of titre": "적정값의 % 불확도",

    // Uncertainties > table > th
    "% uncertainty of pipette": "피펫의 % 불확도",

    // Uncertainties > table > th
    "% uncertainty of <i>c</i>": "<i>c</i>의 % 불확도",

    // Uncertainties > table > td
    "the concentration is a quotient: add the percentage uncertainties": "농도는 나눗셈으로 구하므로 백분율 불확도를 더함",

    // Uncertainties > table > td
    "<span class=\"mono\">0.1010 ± 0.0006 mol dm⁻³</span>": "<span class=\"mono\">0.1010 ± 0.0006 mol dm⁻³</span>",

    // Uncertainties > p
    "Try changing the numbers in the widget below. Notice that a bigger titre makes the percentage uncertainty of the titre smaller, so it is better to choose a concentration for which the titre is about 20–25 cm³ rather than 5 cm³.": "아래 도구에서 숫자를 바꿔 보세요. 적정값이 커지면 적정값의 백분율 불확도가 작아지므로, 적정값이 5 cm³ 정도가 되는 농도보다 20–25 cm³ 정도가 되는 농도를 고르는 편이 좋아요.",

    // Uncertainties > widget > data-title attribute
    "Uncertainty of a titration result": "적정 결과의 불확도",

    // Uncertainties > widget > figcaption
    "Set the sliders, then compare the bar for the percentage uncertainty with the bar for the percentage error.": "슬라이더를 맞춘 뒤, 백분율 불확도 막대와 백분율 오차 막대를 비교해 보세요.",

    // Uncertainties > h3
    "Is the difference from the accepted value real?": "인정값과의 차이는 진짜일까?",

    // Uncertainties > li
    "<strong>Percentage error larger than the percentage uncertainty</strong> (as in the worked example: 1.0 % against 0.64 %). Reading the burette does not explain it. Look for a systematic error such as an unsuitable indicator, a bubble in the tip, a stock bottle that is not exactly 0.1000 mol dm⁻³, or an end point judged too late.": "<strong>백분율 오차가 백분율 불확도보다 클 때</strong>(예제에서는 1.0 %와 0.64 %). 뷰렛을 읽는 것으로는 설명이 안 돼요. 부적합한 지시약, 끝부분의 공기 방울, 정확히 0.1000 mol dm⁻³이 아닌 원액 병, 너무 늦게 판단한 종말점 같은 계통 오차를 찾아보세요.",

    // Uncertainties > li
    "<strong>Percentage error smaller than the percentage uncertainty.</strong> The result agrees with the accepted value within what the apparatus can show. You cannot say that there is an error.": "<strong>백분율 오차가 백분율 불확도보다 작을 때.</strong> 결과가 기구로 알 수 있는 범위 안에서 인정값과 일치해요. 오차가 있다고 말할 수 없어요.",

    // Uncertainties > exam tip (shown in English + translation) > p
    "Give an absolute uncertainty to one significant figure and quote the value to the same decimal place: 0.1010 ± 0.0006 mol dm⁻³. Add <em>absolute</em> uncertainties for a sum or a difference (the titre); add <em>percentage</em> uncertainties for a product or a quotient (the concentration).": "절대 불확도는 유효 숫자 1자리로 쓰고, 값은 같은 소수 자릿수까지 써요: 0.1010 ± 0.0006 mol dm⁻³. 합이나 차(적정값)에서는 <em>절대</em> 불확도를 더하고, 곱이나 나눗셈(농도)에서는 <em>백분율</em> 불확도를 더해요.",

    // Evaluation: errors and improvements > data-toc attribute
    // Evaluation: errors and improvements > table > caption
    "Errors and improvements": "오차와 개선",

    // Evaluation: errors and improvements > h2
    "Evaluation: errors and improvements": "평가: 오차와 개선",

    // Evaluation: errors and improvements > p
    "<dfn data-def=\"Errors that scatter readings unpredictably above and below the true value. Repeating and averaging reduces their effect.\">Random errors</dfn> are reduced by repeating and averaging. <dfn data-def=\"Errors that shift every result in the same direction. Repeating does not reduce them.\">Systematic errors</dfn> push every result the same way, so you must change the method or the apparatus.": "<dfn data-def=\"측정값을 참값보다 높거나 낮게 예측할 수 없이 흩어지게 하는 오차. 반복하고 평균을 내면 영향이 줄어든다.\">우연 오차 <span class=\"en-term\">(random errors)</span></dfn>는 반복하고 평균을 내면 줄어요. <dfn data-def=\"모든 결과를 같은 방향으로 치우치게 하는 오차. 반복해도 줄지 않는다.\">계통 오차 <span class=\"en-term\">(systematic errors)</span></dfn>는 모든 결과를 같은 쪽으로 밀어내므로, 방법이나 기구를 바꿔야 해요.",

    // Evaluation: errors and improvements > data-def attribute
    "Errors that scatter readings unpredictably above and below the true value. Repeating and averaging reduces their effect.": "측정값을 참값보다 높거나 낮게 예측할 수 없이 흩어지게 하는 오차. 반복하고 평균을 내면 영향이 줄어든다.",

    // Evaluation: errors and improvements > data-def attribute
    "Errors that shift every result in the same direction. Repeating does not reduce them.": "모든 결과를 같은 방향으로 치우치게 하는 오차. 반복해도 줄지 않는다.",

    // Evaluation: errors and improvements > table > th
    "Source of error": "오차의 원인",

    // Evaluation: errors and improvements > table > th
    "Type and effect on the result": "오차의 종류와 결과에 미치는 영향",

    // Evaluation: errors and improvements > table > th
    "Realistic improvement": "현실적인 개선 방법",

    // Evaluation: errors and improvements > table > td
    "Burette not rinsed with the titrant, or left wet with water": "뷰렛을 적정 용액으로 헹구지 않았거나, 물에 젖은 채로 둠",

    // Evaluation: errors and improvements > table > td
    "Systematic. The titrant is diluted, so the titre is too large and the calculated concentration of the unknown is too high.": "계통 오차. 적정 용액이 묽어져서 적정값이 너무 커지고, 계산한 미지 용액의 농도가 너무 높아져요.",

    // Evaluation: errors and improvements > table > td
    "Rinse with a little of the solution it will hold.": "담을 용액으로 조금 헹궈요.",

    // Evaluation: errors and improvements > table > td
    "Air bubble in the burette tip at the start": "처음에 뷰렛 끝부분에 공기 방울이 있음",

    // Evaluation: errors and improvements > table > td
    "Systematic. The bubble leaves during the titration, so the volume read is larger than the volume delivered and the calculated concentration is too high.": "계통 오차. 공기 방울이 적정 중에 빠져나가므로 읽은 부피가 실제로 나온 부피보다 커지고, 계산한 농도가 너무 높아져요.",

    // Evaluation: errors and improvements > table > td
    "Run some titrant through the tip until it is full, and check for bubbles before the initial reading.": "끝부분이 가득 찰 때까지 적정 용액을 조금 흘려보내고, 처음 눈금을 읽기 전에 공기 방울이 없는지 확인해요.",

    // Evaluation: errors and improvements > table > td
    "Overshooting the end point": "종말점을 지나침",

    // Evaluation: errors and improvements > table > td
    "Random in size but always in one direction: the titre is too large. A pale pink that fades is not an end point; a colour that stays for 30 s is.": "크기는 우연적이지만 항상 한 방향이에요. 적정값이 너무 커져요. 옅은 분홍색이 사라지면 종말점이 아니에요. 30초 동안 유지되는 색이 종말점이에요.",

    // Evaluation: errors and improvements > table > td
    "Add drop by drop near the end, use a white tile, and use a rough titration first. Repeat until titres are concordant.": "끝부분에서는 한 방울씩 넣고, 흰 타일을 쓰고, 먼저 예비 적정을 해요. 적정값이 일치할 때까지 반복해요.",

    // Evaluation: errors and improvements > table > td
    "Unsuitable indicator (methyl orange for a weak acid with a strong base)": "부적합한 지시약(약산과 강염기의 적정에 메틸 오렌지)",

    // Evaluation: errors and improvements > table > td
    "Systematic. The colour changes before the equivalence point, so the titre is far too small.": "계통 오차. 당량점보다 앞에서 색이 변하므로 적정값이 훨씬 작아져요.",

    // Evaluation: errors and improvements > table > td
    "Choose an indicator that changes colour on the steep part of the curve; check with a pH meter.": "곡선의 가파른 구간에서 색이 변하는 지시약을 고르고, pH 측정기로 확인해요.",

    // Evaluation: errors and improvements > table > td
    "Reading the meniscus (parallax, judging half divisions)": "메니스커스 읽기(시차, 눈금 절반 판단)",

    // Evaluation: errors and improvements > table > td
    "Random. Readings scatter by about ±0.05 cm³.": "우연 오차. 측정값이 약 ±0.05 cm³ 흩어져요.",

    // Evaluation: errors and improvements > table > td
    "Read at eye level, take the bottom of the meniscus, and average concordant titres.": "눈높이에서 메니스커스의 아래쪽을 읽고, 일치하는 적정값을 평균 내요.",

    // Evaluation: errors and improvements > table > td
    "Concentration of the standard solution not exactly as marked (NaOH absorbs carbon dioxide and water from the air)": "표준 용액의 농도가 표시된 값과 정확히 같지 않음(NaOH는 공기 중의 이산화 탄소와 수분을 흡수함)",

    // Evaluation: errors and improvements > table > td
    "Systematic. Every concentration found from it is shifted by the same proportion.": "계통 오차. 그것으로 구한 모든 농도가 같은 비율로 치우쳐요.",

    // Evaluation: errors and improvements > table > td
    "Standardise the NaOH against a primary standard or a freshly made standard solution, and keep the bottle stoppered.": "일차 표준 물질이나 새로 만든 표준 용액으로 NaOH를 표준화하고, 병은 마개를 닫아 두어요.",

    // Evaluation: errors and improvements > table > td
    "Drops left on the wall of the flask or the burette tip": "플라스크 벽이나 뷰렛 끝에 방울이 남음",

    // Evaluation: errors and improvements > table > td
    "Random. Some titrant does not reach the solution, so the titre is slightly too large.": "우연 오차. 적정 용액 일부가 용액에 닿지 못해서 적정값이 조금 커져요.",

    // Evaluation: errors and improvements > table > td
    "Rinse the wall with distilled water from the wash bottle; touch the tip to the flask.": "세척병의 증류수로 벽을 씻어 내고, 끝을 플라스크에 대요.",

    // Evaluation: errors and improvements > common mistake > p
    "Washing the walls of the flask with distilled water does not change the result, because the moles of acid are the same. Adding extra indicator does: the indicator is a weak acid or base and reacts with a little of the titrant. Use only 2 or 3 drops.": "플라스크 벽을 증류수로 씻어 내도 결과는 바뀌지 않아요. 산의 몰수는 그대로이기 때문이에요. 지시약을 더 넣으면 바뀌어요. 지시약은 약산이나 약염기여서 적정 용액을 조금 소모해요. 2방울이나 3방울만 쓰세요.",

    // Exam practice > data-toc attribute
    // Exam practice > h2
    "Exam practice": "실전 연습",

    // Exam practice > p
    "These questions are in the style of Paper 1B and are built on the experiment you have just done. The last three are Additional HL. Work on paper first, then check.": "이 문제들은 Paper 1B 유형이며, 방금 한 실험을 바탕으로 해요. 마지막 세 문제는 Additional HL이에요. 먼저 종이에 풀고 나서 확인하세요.",

    // Exam practice > data-title attribute
    "Lab 15 exam practice": "실험 15 실전 연습",

    // Exam practice > not needed for IB > p
    "The indicator ranges in this lab are textbook values: use the values your teacher or the data booklet gives you. Titrations in this lab use monoprotic acids and bases only. pH curves with two equivalence points are not covered here.": "이 실험의 지시약 범위는 교과서 값이에요. 선생님이나 데이터 부클릿이 주는 값을 쓰세요. 이 실험의 적정은 1가 산과 1가 염기만 다뤄요. 당량점이 두 개인 pH 곡선은 여기서 다루지 않아요.",

    // widget string (assets/js/widgets-lab-titration.js)
    "Methyl orange": "메틸 오렌지",

    // widget string (assets/js/widgets-lab-titration.js)
    "orange-red": "주황빛 빨간색",

    // widget string (assets/js/widgets-lab-titration.js)
    "orange": "주황색",

    // widget string (assets/js/widgets-lab-titration.js)
    "yellow": "노란색",

    // widget string (assets/js/widgets-lab-titration.js)
    "Phenolphthalein": "페놀프탈레인",

    // widget string (assets/js/widgets-lab-titration.js)
    "pale pink": "옅은 분홍색",

    // widget string (assets/js/widgets-lab-titration.js)
    "Unknown HCl, titrated with 0.1000 mol dm⁻³ NaOH": "미지의 HCl, 0.1000 mol dm⁻³ NaOH로 적정함",

    // widget string (assets/js/widgets-lab-titration.js)
    "hydrochloric acid, unknown concentration": "염산, 농도를 모름",

    // widget string (assets/js/widgets-lab-titration.js)
    "NaOH": "NaOH",

    // widget string (assets/js/widgets-lab-titration.js)
    "0.1000 mol dm⁻³ sodium hydroxide": "0.1000 mol dm⁻³ 수산화 나트륨",

    // widget string (assets/js/widgets-lab-titration.js)
    "HCl": "HCl",

    // widget string (assets/js/widgets-lab-titration.js)
    "Unknown ethanoic acid, titrated with 0.1000 mol dm⁻³ NaOH": "미지의 ethanoic acid, 0.1000 mol dm⁻³ NaOH로 적정함",

    // widget string (assets/js/widgets-lab-titration.js)
    "ethanoic acid, unknown concentration": "ethanoic acid, 농도를 모름",

    // widget string (assets/js/widgets-lab-titration.js)
    "CH₃COOH": "CH₃COOH",

    // widget string (assets/js/widgets-lab-titration.js)
    "Standardise NaOH, titrated with 0.1000 mol dm⁻³ HCl": "NaOH 표준화, 0.1000 mol dm⁻³ HCl로 적정함",

    // widget string (assets/js/widgets-lab-titration.js)
    "sodium hydroxide, unknown concentration": "수산화 나트륨, 농도를 모름",

    // widget string (assets/js/widgets-lab-titration.js)
    "0.1000 mol dm⁻³ hydrochloric acid": "0.1000 mol dm⁻³ 염산",

    // widget string (assets/js/widgets-lab-titration.js)
    "Experiment": "실험",

    // widget string (assets/js/widgets-lab-titration.js)
    "Indicator (3 drops in the flask)": "지시약(플라스크에 3방울)",

    // widget string (assets/js/widgets-lab-titration.js)
    "Phenolphthalein (colour change at pH 8.3–10.0)": "페놀프탈레인(pH 8.3–10.0에서 색이 변함)",

    // widget string (assets/js/widgets-lab-titration.js)
    "Methyl orange (colour change at pH 3.1–4.4)": "메틸 오렌지(pH 3.1–4.4에서 색이 변함)",

    // widget string (assets/js/widgets-lab-titration.js)
    "Titrant added from the burette": "뷰렛에서 넣은 적정 용액",

    // widget string (assets/js/widgets-lab-titration.js)
    "cm³": "cm³",

    // widget string (assets/js/widgets-lab-titration.js)
    "Add 1.00 cm³": "1.00 cm³ 넣기",

    // widget string (assets/js/widgets-lab-titration.js)
    "Add 1 drop (0.05 cm³)": "1방울(0.05 cm³) 넣기",

    // widget string (assets/js/widgets-lab-titration.js)
    "Record rough titration": "예비 적정 기록",

    // widget string (assets/js/widgets-lab-titration.js)
    "Record accurate titration": "본 적정 기록",

    // widget string (assets/js/widgets-lab-titration.js)
    "Analyse my titres": "내 적정값 분석",

    // widget string (assets/js/widgets-lab-titration.js)
    "New run (new flask and new unknown)": "새 실험(새 플라스크와 새 미지 용액)",

    // widget string (assets/js/widgets-lab-titration.js)
    "Burette reading": "뷰렛 눈금",

    // widget string (assets/js/widgets-lab-titration.js)
    "Colour in the flask": "플라스크의 색",

    // widget string (assets/js/widgets-lab-titration.js)
    "Stop when": "멈추는 때",

    // widget string (assets/js/widgets-lab-titration.js)
    "Analysis": "분석",

    // widget string (assets/js/widgets-lab-titration.js)
    "A burette of titrant above a conical flask. The level in the burette falls as titrant is added. The flask shows the colour of the indicator, and the colour is also written beside the drawing.": "삼각 플라스크 위에 적정 용액이 든 뷰렛이 있음. 적정 용액을 넣을수록 뷰렛의 액면이 내려감. 플라스크는 지시약의 색을 보여 주며, 그 색은 그림 옆에도 글로 적혀 있음.",

    // widget string (assets/js/widgets-lab-titration.js)
    "the first pale pink that stays for 30 s": "30초 동안 유지되는 첫 옅은 분홍색",

    // widget string (assets/js/widgets-lab-titration.js)
    "the first full orange (not orange-red)": "처음으로 완전한 주황색이 될 때(주황빛 빨간색은 아님)",

    // widget string (assets/js/widgets-lab-titration.js)
    "the pink just disappears (colourless)": "분홍색이 막 사라질 때(무색)",

    // widget string (assets/js/widgets-lab-titration.js)
    "the yellow first turns orange": "노란색이 처음 주황색으로 변할 때",

    // widget string (assets/js/widgets-lab-titration.js)
    "{x} cm³": "{x} cm³",

    // widget string (assets/js/widgets-lab-titration.js)
    "(about 1 drop = 0.05 cm³; slow down near the end point)": "(약 1방울 = 0.05 cm³. 종말점 근처에서는 천천히 넣으세요)",

    // widget string (assets/js/widgets-lab-titration.js)
    "Press “Analyse my titres” when you have at least two accurate titrations.": "본 적정을 두 번 이상 했으면 ‘내 적정값 분석’을 누르세요.",

    // widget string (assets/js/widgets-lab-titration.js)
    "No titrations recorded yet. Do a rough one first, then accurate ones.": "아직 기록한 적정이 없어요. 예비 적정을 먼저 하고, 그다음에 본 적정을 하세요.",

    // widget string (assets/js/widgets-lab-titration.js)
    "Add some titrant first.": "먼저 적정 용액을 넣어 보세요.",

    // widget string (assets/js/widgets-lab-titration.js)
    "Raw data: {what} in the flask, {ind}": "원자료: 플라스크 속 {what}, {ind}",

    // widget string (assets/js/widgets-lab-titration.js)
    "Colour at the end": "마지막 색",

    // widget string (assets/js/widgets-lab-titration.js)
    "No titrations yet.": "아직 적정이 없어요.",

    // widget string (assets/js/widgets-lab-titration.js)
    "accurate {n}": "본 적정 {n}",

    // widget string (assets/js/widgets-lab-titration.js)
    "You need at least two accurate titrations.": "본 적정이 두 번 이상 필요해요.",

    // widget string (assets/js/widgets-lab-titration.js)
    "No two accurate titres agree within 0.10 cm³ yet. Repeat the titration, more slowly near the end point.": "서로 0.10 cm³ 이내로 일치하는 본 적정값이 아직 없어요. 종말점 근처에서 더 천천히 하여 적정을 다시 하세요.",

    // widget string (assets/js/widgets-lab-titration.js)
    "Concordant titres (within 0.10 cm³): {g} cm³": "일치하는 적정값(0.10 cm³ 이내): {g} cm³",

    // widget string (assets/js/widgets-lab-titration.js)
    "Mean titre = {m} cm³": "평균 적정값 = {m} cm³",

    // widget string (assets/js/widgets-lab-titration.js)
    "c({w}) = 0.1000 × {m} ÷ 25.00 = {c} mol dm⁻³": "c({w}) = 0.1000 × {m} ÷ 25.00 = {c} mol dm⁻³",

    // widget string (assets/js/widgets-lab-titration.js)
    "% uncertainty = 0.10 ÷ {m} × 100 + 0.06 ÷ 25.00 × 100 = {a} % + {b} % = {tot} %": "% 불확도 = 0.10 ÷ {m} × 100 + 0.06 ÷ 25.00 × 100 = {a} % + {b} % = {tot} %",

    // widget string (assets/js/widgets-lab-titration.js)
    "c = {c} ± {u} mol dm⁻³": "c = {c} ± {u} mol dm⁻³",

    // widget string (assets/js/widgets-lab-titration.js)
    "Prepared (accepted) value = {a} mol dm⁻³, so the % error = {e} %": "만든(인정) 값 = {a} mol dm⁻³, 따라서 % 오차 = {e} %",

    // widget string (assets/js/widgets-lab-titration.js)
    "The % error is larger than the % uncertainty, so random reading error does not explain the difference. Look for a systematic error: is the indicator suitable? Is the end point colour judged correctly?": "% 오차가 % 불확도보다 크므로, 읽기의 우연 오차로는 그 차이가 설명되지 않아요. 계통 오차를 찾아보세요. 지시약은 적합한가요? 종말점의 색을 제대로 판단했나요?",

    // widget string (assets/js/widgets-lab-titration.js)
    "The % error is smaller than the % uncertainty, so your result agrees with the accepted value within the uncertainty of the apparatus.": "% 오차가 % 불확도보다 작으므로, 결과가 기구의 불확도 범위 안에서 인정값과 일치해요.",

    // widget string (assets/js/widgets-lab-titration.js)
    "Mean titre {m} cm³, c = {c} mol dm⁻³, % error {e} %. Working shown below the table.": "평균 적정값 {m} cm³, c = {c} mol dm⁻³, % 오차 {e} %. 계산 과정은 표 아래에 있어요.",

    // widget string (assets/js/widgets-lab-titration.js)
    "burette holds": "뷰렛에 든 것",

    // widget string (assets/js/widgets-lab-titration.js)
    "burette reading": "뷰렛 눈금",

    // widget string (assets/js/widgets-lab-titration.js)
    "25.00 cm³ pipetted into the flask": "플라스크에 피펫으로 넣은 25.00 cm³",

    // widget string (assets/js/widgets-lab-titration.js)
    "colour of the flask": "플라스크의 색",

    // widget string (assets/js/widgets-lab-titration.js)
    "25.00 cm³ HCl, titrated with 0.1000 mol dm⁻³ NaOH": "25.00 cm³ HCl, 0.1000 mol dm⁻³ NaOH로 적정함",

    // widget string (assets/js/widgets-lab-titration.js)
    "25.00 cm³ ethanoic acid, titrated with 0.1000 mol dm⁻³ NaOH": "25.00 cm³ ethanoic acid, 0.1000 mol dm⁻³ NaOH로 적정함",

    // widget string (assets/js/widgets-lab-titration.js)
    "25.00 cm³ ammonia, titrated with 0.1000 mol dm⁻³ HCl": "25.00 cm³ 암모니아, 0.1000 mol dm⁻³ HCl로 적정함",

    // widget string (assets/js/widgets-lab-titration.js)
    "NH₃": "NH₃",

    // widget string (assets/js/widgets-lab-titration.js)
    "pH readings every": "pH 측정 간격",

    // widget string (assets/js/widgets-lab-titration.js)
    "2.0 cm³ throughout": "처음부터 끝까지 2.0 cm³",

    // widget string (assets/js/widgets-lab-titration.js)
    "1.0 cm³ throughout": "처음부터 끝까지 1.0 cm³",

    // widget string (assets/js/widgets-lab-titration.js)
    "2 cm³, then every 0.2 cm³ from 22.0 to 28.0 cm³": "2 cm³ 간격, 22.0에서 28.0 cm³ 사이는 0.2 cm³ 간격",

    // widget string (assets/js/widgets-lab-titration.js)
    "Indicator to compare": "비교할 지시약",

    // widget string (assets/js/widgets-lab-titration.js)
    "Methyl orange (3.1–4.4)": "메틸 오렌지(3.1–4.4)",

    // widget string (assets/js/widgets-lab-titration.js)
    "Phenolphthalein (8.3–10.0)": "페놀프탈레인(8.3–10.0)",

    // widget string (assets/js/widgets-lab-titration.js)
    "Take the pH readings": "pH 측정하기",

    // widget string (assets/js/widgets-lab-titration.js)
    "New run": "새 실험",

    // widget string (assets/js/widgets-lab-titration.js)
    "Equivalence point from your data": "측정값으로 구한 당량점",

    // widget string (assets/js/widgets-lab-titration.js)
    "pH at equivalence; steep part ±1 drop": "당량점의 pH, 가파른 구간 ±1방울",

    // widget string (assets/js/widgets-lab-titration.js)
    "End point of the indicator": "지시약의 종말점",

    // widget string (assets/js/widgets-lab-titration.js)
    "Is the indicator suitable?": "지시약이 적합한가요?",

    // widget string (assets/js/widgets-lab-titration.js)
    "{v} ± {h} cm³ (midpoint of the steepest section of the readings)": "{v} ± {h} cm³(측정값에서 가장 가파른 구간의 중간점)",

    // widget string (assets/js/widgets-lab-titration.js)
    "No readings yet. Press “Take the pH readings”.": "아직 측정값이 없어요. ‘pH 측정하기’를 누르세요.",

    // widget string (assets/js/widgets-lab-titration.js)
    "pH {e} at the equivalence point; the curve goes from pH {a} to pH {b} between one drop before and one drop after it": "당량점의 pH는 {e}이고, 곡선은 당량점 한 방울 전의 pH {a}에서 한 방울 후의 pH {b}까지 올라가요",

    // widget string (assets/js/widgets-lab-titration.js)
    "The indicator never changes colour in this titration.": "이 적정에서는 지시약의 색이 변하지 않아요.",

    // widget string (assets/js/widgets-lab-titration.js)
    "No.": "아니요.",

    // widget string (assets/js/widgets-lab-titration.js)
    "{n} changes colour at {v} cm³, which is {d} cm³ {dir} the equivalence point ({e} cm³)": "{n}은(는) {v} cm³에서 색이 변해요. 당량점({e} cm³)보다 {d} cm³ {dir}에서 일어나요",

    // widget string (assets/js/widgets-lab-titration.js)
    "before": "앞",

    // widget string (assets/js/widgets-lab-titration.js)
    "after": "뒤",

    // widget string (assets/js/widgets-lab-titration.js)
    "Yes: the end point is within 0.15 cm³ (3 drops) of the equivalence point, so the titre would be right to within the uncertainty of the burette.": "예: 종말점이 당량점에서 0.15 cm³(3방울) 이내에 있으므로, 적정값은 뷰렛의 불확도 범위 안에서 맞아요.",

    // widget string (assets/js/widgets-lab-titration.js)
    "No: the end point is {d} cm³ from the equivalence point. The indicator changes colour on a flat part of the curve, not on the vertical section.": "아니요: 종말점이 당량점에서 {d} cm³ 떨어져 있어요. 지시약이 곡선의 수직 구간이 아니라 평평한 구간에서 색이 변해요.",

    // widget string (assets/js/widgets-lab-titration.js)
    "Take the readings first.": "먼저 pH를 측정하세요.",

    // widget string (assets/js/widgets-lab-titration.js)
    "pH readings": "pH 측정값",

    // widget string (assets/js/widgets-lab-titration.js)
    "{n} range": "{n} 범위",

    // widget string (assets/js/widgets-lab-titration.js)
    "equivalence {v} cm³": "당량점 {v} cm³",

    // widget string (assets/js/widgets-lab-titration.js)
    "end point {v} cm³": "종말점 {v} cm³",

    // widget string (assets/js/widgets-lab-titration.js)
    "Graph of pH against volume of titrant added. The readings form a pH curve. Two horizontal lines mark the colour-change range of the chosen indicator, and a vertical line marks the equivalence point found from the readings.": "넣은 적정 용액의 부피에 대한 pH 그래프. 측정값이 pH 곡선을 이룸. 가로선 두 개는 고른 지시약의 색 변화 범위를 나타내고, 세로선은 측정값에서 구한 당량점을 나타냄.",

    // widget string (assets/js/widgets-lab-titration.js)
    "Volume of titrant added / cm³": "넣은 적정 용액의 부피 / cm³",

    // widget string (assets/js/widgets-lab-titration.js)
    "Mean titre": "평균 적정값",

    // widget string (assets/js/widgets-lab-titration.js)
    "Uncertainty of ONE burette reading": "뷰렛 눈금 한 번의 불확도",

    // widget string (assets/js/widgets-lab-titration.js)
    "Uncertainty of the pipette": "피펫의 불확도",

    // widget string (assets/js/widgets-lab-titration.js)
    "Your concentration": "내가 구한 농도",

    // widget string (assets/js/widgets-lab-titration.js)
    "mol dm⁻³": "mol dm⁻³",

    // widget string (assets/js/widgets-lab-titration.js)
    "Accepted concentration": "인정 농도",

    // widget string (assets/js/widgets-lab-titration.js)
    "Uncertainty of the titre (two readings)": "적정값의 불확도(눈금 두 번)",

    // widget string (assets/js/widgets-lab-titration.js)
    "Percentage uncertainties": "백분율 불확도",

    // widget string (assets/js/widgets-lab-titration.js)
    "Conclusion": "결론",

    // widget string (assets/js/widgets-lab-titration.js)
    "Two horizontal bars. The first is the percentage uncertainty of the result and the second is the percentage error of the result. Their lengths can be compared.": "가로 막대 두 개. 첫째는 결과의 백분율 불확도이고 둘째는 결과의 백분율 오차임. 두 길이를 비교할 수 있음.",

    // widget string (assets/js/widgets-lab-titration.js)
    "±{d} cm³": "±{d} cm³",

    // widget string (assets/js/widgets-lab-titration.js)
    "titre {a} % + pipette {b} % = {c} %": "적정값 {a} % + 피펫 {b} % = {c} %",

    // widget string (assets/js/widgets-lab-titration.js)
    "{c} ± {u} mol dm⁻³": "{c} ± {u} mol dm⁻³",

    // widget string (assets/js/widgets-lab-titration.js)
    "{e} %": "{e} %",

    // widget string (assets/js/widgets-lab-titration.js)
    "The percentage error is larger than the percentage uncertainty: random reading error does not explain it. Suspect a systematic error.": "백분율 오차가 백분율 불확도보다 커요. 읽기의 우연 오차로는 설명이 안 돼요. 계통 오차를 의심해 보세요.",

    // widget string (assets/js/widgets-lab-titration.js)
    "The percentage error is no larger than the percentage uncertainty: the result agrees with the accepted value within the uncertainty.": "백분율 오차가 백분율 불확도보다 크지 않아요. 결과가 불확도 범위 안에서 인정값과 일치해요.",

    // widget string (assets/js/widgets-lab-titration.js)
    "% uncertainty {x} %": "% 불확도 {x} %",

    // widget string (assets/js/widgets-lab-titration.js)
    "% error {x} %": "% 오차 {x} %",

  }
});
