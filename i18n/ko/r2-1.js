/* r2-1 — ko translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ko', 'r2-1', {
  strings: {

    // page title (browser tab)
    "2.1 How much? The amount of chemical change | IB Chem Lab": "2.1 얼마나? 화학 변화의 양 | IB Chem Lab",

    // How much? The amount of chemical change > page header > p
    "Reactivity 2.1": "Reactivity 2.1",

    // How much? The amount of chemical change > page header > h1
    "How much? The amount of chemical change": "얼마나? 화학 변화의 양",

    // How much? The amount of chemical change > page header > span
    "How are chemical equations used to calculate reacting ratios?": "화학 반응식은 반응하는 양의 비를 계산하는 데 어떻게 쓰일까요?",

    // What you need to be able to do > h2
    "What you need to be able to do": "할 수 있어야 하는 것",

    // What you need to be able to do > p
    "Structure 1.4 taught you to turn a mass, a gas volume or a solution into moles. This topic adds the chemical equation: it tells you how the moles of one substance are linked to the moles of another. All of Reactivity 2.1 is SL and HL core. There is no Additional HL content here.": "Structure 1.4에서는 질량, 기체의 부피, 용액을 몰로 바꾸는 방법을 배웠어요. 이 단원에서는 화학 반응식을 더해요. 반응식은 한 물질의 몰과 다른 물질의 몰이 어떻게 이어지는지 알려 줘요. Reactivity 2.1은 모두 SL과 HL 핵심 내용이에요. HL 추가 내용은 없어요.",

    // What you need to be able to do > checklist > span
    "Deduce a balanced equation, with state symbols, when the reactants and products are given.": "반응물과 생성물이 주어졌을 때 상태 기호를 포함한 균형 맞춘 반응식을 추론하기.",

    // What you need to be able to do > checklist > span
    "Use the mole ratio of an equation to calculate reacting masses.": "반응식의 몰비를 이용해 반응하는 질량 계산하기.",

    // What you need to be able to do > checklist > span
    "Calculate reacting gas volumes, at STP with 22.7 dm<sup>3</sup> mol<sup>−1</sup> and from volume ratios.": "반응하는 기체의 부피 계산하기. STP에서 22.7 dm<sup>3</sup> mol<sup>−1</sup>를 쓰는 경우와 부피비를 쓰는 경우를 다뤄요.",

    // What you need to be able to do > checklist > span
    "Calculate reacting volumes and concentrations of solutions, including the result of a titration.": "반응하는 용액의 부피와 농도 계산하기. 적정 결과도 포함해요.",

    // What you need to be able to do > checklist > span
    "Identify the limiting and the excess reactant from given data, and show the working.": "주어진 자료에서 한계 반응물과 과량 반응물을 찾고 풀이 과정 보이기.",

    // What you need to be able to do > checklist > span
    "Calculate how much of the excess reactant is left over.": "남은 과량 반응물의 양 계산하기.",

    // What you need to be able to do > checklist > span
    "Distinguish between theoretical yield and experimental yield.": "이론적 수득량과 실험적 수득량 구별하기.",

    // What you need to be able to do > checklist > span
    "Calculate percentage yield, and work backwards from a yield to the mass of reactant needed.": "수득률을 계산하고, 수득률에서 거꾸로 필요한 반응물의 질량 구하기.",

    // What you need to be able to do > checklist > span
    "Calculate the atom economy of a reaction from its balanced equation and compare two routes.": "균형 맞춘 반응식으로 반응의 원자 경제성을 계산하고 두 반응 경로 비교하기.",

    // What you need to be able to do > checklist > span
    "Explain the difference between percentage yield and atom economy, and link atom economy to waste in green chemistry.": "수득률과 원자 경제성의 차이를 설명하고, 원자 경제성을 녹색 화학의 폐기물과 연결하기.",

    // What you need to be able to do > key idea > p
    "Every calculation on this page has the same three-step spine: <strong>convert what you know to moles, use the mole ratio from the equation, convert moles to what you want</strong>. The first and last steps are Structure 1.4 and 1.5. The middle step is new.": "이 페이지의 모든 계산에는 같은 세 단계 뼈대가 있어요. <strong>아는 값을 몰로 바꾸고, 반응식의 몰비를 쓰고, 몰을 구하려는 값으로 바꿔요</strong>. 첫 단계와 마지막 단계는 Structure 1.4와 1.5에서 배웠어요. 가운데 단계가 새로운 내용이에요.",

    // Balanced equations > data-toc attribute
    // Balanced equations > h2
    "Balanced equations": "균형 맞춘 반응식",

    // Balanced equations > p
    "In a chemical reaction, atoms are rearranged. None are made and none are destroyed. So every atom on the left of an equation must appear on the right. That is why mass is conserved: the same atoms, joined differently, have the same total mass.": "화학 반응에서는 원자가 재배열돼요. 새로 생기거나 사라지는 원자는 없어요. 그래서 반응식의 왼쪽에 있는 원자는 모두 오른쪽에도 있어야 해요. 질량이 보존되는 까닭이 이것이에요. 같은 원자가 다르게 결합했을 뿐이니 전체 질량도 같아요.",

    // Balanced equations > p
    "A <dfn data-def=\"An equation with the same number of atoms of each element on both sides. The coefficients give the mole ratio of the reaction.\">balanced equation</dfn> shows this by putting a <dfn data-def=\"The number in front of a formula in an equation. It multiplies the whole formula. An unwritten coefficient is 1.\">coefficient</dfn> in front of each formula. The coefficients give the ratio in which particles react, and so the ratio in moles.": "<dfn data-def=\"양쪽에 각 원소의 원자 수가 같은 반응식. 계수는 반응의 몰비를 나타낸다.\">균형 맞춘 반응식 <span class=\"en-term\">(balanced equation)</span></dfn>은 각 화학식 앞에 <dfn data-def=\"반응식에서 화학식 앞에 쓰는 수. 화학식 전체에 곱해진다. 쓰지 않은 계수는 1이다.\">계수 <span class=\"en-term\">(coefficient)</span></dfn>를 붙여서 이것을 나타내요. 계수는 입자가 반응하는 비를 나타내고, 그래서 몰의 비도 나타내요.",

    // Balanced equations > data-def attribute
    "An equation with the same number of atoms of each element on both sides. The coefficients give the mole ratio of the reaction.": "양쪽에 각 원소의 원자 수가 같은 반응식. 계수는 반응의 몰비를 나타낸다.",

    // Balanced equations > data-def attribute
    "The number in front of a formula in an equation. It multiplies the whole formula. An unwritten coefficient is 1.": "반응식에서 화학식 앞에 쓰는 수. 화학식 전체에 곱해진다. 쓰지 않은 계수는 1이다.",

    // Balanced equations > p
    "<span class=\"chem\">2H2(g) + O2(g) -&gt; 2H2O(l)</span> means 2 molecules of hydrogen react with 1 molecule of oxygen to make 2 molecules of water. Scale it up by <i>N</i><sub>A</sub>: 2 mol of <span class=\"chem\">H2</span> react with 1 mol of <span class=\"chem\">O2</span> to make 2 mol of <span class=\"chem\">H2O</span>.": "<span class=\"chem\">2H2(g) + O2(g) -&gt; 2H2O(l)</span>는 수소 분자 2개가 산소 분자 1개와 반응해 물 분자 2개가 만들어진다는 뜻이에요. 여기에 <i>N</i><sub>A</sub>를 곱해 규모를 키우면, <span class=\"chem\">H2</span> 2 mol이 <span class=\"chem\">O2</span> 1 mol과 반응해 <span class=\"chem\">H2O</span> 2 mol이 만들어져요.",

    // Balanced equations > aria-label attribute
    "Particle picture of 2H2 + O2 giving 2H2O. Before: two hydrogen molecules and one oxygen molecule. After: two water molecules. Both sides have 4 hydrogen atoms and 2 oxygen atoms.": "2H2 + O2가 2H2O가 되는 입자 그림. 반응 전: 수소 분자 두 개와 산소 분자 한 개. 반응 후: 물 분자 두 개. 양쪽 모두 수소 원자 4개와 산소 원자 2개가 있다.",

    // Balanced equations > figure label
    "react": "반응",

    // Balanced equations > figure label
    "4 H atoms, 2 O atoms": "H 원자 4개, O 원자 2개",

    // Balanced equations > figure label
    "hydrogen atom": "수소 원자",

    // Balanced equations > figure label
    "oxygen atom": "산소 원자",

    // Balanced equations > figcaption
    "The reaction 2H<sub>2</sub> + O<sub>2</sub> → 2H<sub>2</sub>O as particles. The atoms are rearranged, none are made or lost: 4 H and 2 O on each side. The coefficient 2 means two whole molecules, so the ratio of molecules (and of moles) is 2 : 1 : 2.": "반응 2H<sub>2</sub> + O<sub>2</sub> → 2H<sub>2</sub>O를 입자로 나타냈어요. 원자는 재배열될 뿐 새로 생기거나 사라지지 않아요. 양쪽 모두 H 4개와 O 2개예요. 계수 2는 분자가 온전히 두 개라는 뜻이어서, 분자의 비(그리고 몰의 비)는 2 : 1 : 2예요.",

    // Balanced equations > h3
    "Method in words": "방법을 말로 정리하면",

    // Balanced equations > li
    "<strong>Write the correct formula of every substance</strong><span>Use the formulas you are given, or work them out from the ion charges. Never change a formula afterwards.</span>": "<strong>모든 물질의 올바른 화학식 쓰기</strong><span>주어진 화학식을 쓰거나, 이온의 전하로 화학식을 구해요. 그 뒤에는 화학식을 절대 바꾸지 마세요.</span>",

    // Balanced equations > li
    "<strong>Count the atoms of each element on each side</strong><span>A coefficient multiplies everything in the formula, including atoms inside brackets.</span>": "<strong>양쪽에서 각 원소의 원자 수 세기</strong><span>계수는 화학식 안의 모든 것에 곱해져요. 괄호 안의 원자도 마찬가지예요.</span>",

    // Balanced equations > li
    "<strong>Balance one element at a time with coefficients</strong><span>Start with an element that is in only one substance on each side. Leave an element that appears on its own, such as <span class=\"chem\">O2</span> or <span class=\"chem\">Fe</span>, until last.</span>": "<strong>계수로 원소를 하나씩 맞추기</strong><span>양쪽에서 각각 한 물질에만 들어 있는 원소부터 시작해요. <span class=\"chem\">O2</span>나 <span class=\"chem\">Fe</span>처럼 홑원소 물질로 나오는 원소는 마지막에 맞춰요.</span>",

    // Balanced equations > li
    "<strong>Clear fractions and check</strong><span>If you used ½, multiply every coefficient by 2. Recount every element. Give the lowest whole-number ratio.</span>": "<strong>분수를 없애고 확인하기</strong><span>½을 썼다면 모든 계수에 2를 곱해요. 모든 원소를 다시 세어요. 가장 간단한 정수비로 쓰세요.</span>",

    // Balanced equations > li
    "<strong>Add state symbols</strong><span>(s), (l), (g) and (aq) for aqueous, meaning dissolved in water.</span>": "<strong>상태 기호 붙이기</strong><span>(s), (l), (g), (aq). (aq)는 물에 녹아 있다는 뜻이에요.</span>",

    // Balanced equations > common mistake > p
    "Changing a subscript to balance an equation changes the substance. Writing <span class=\"chem\">H2O2</span> instead of <span class=\"chem\">2H2O</span> “balances” the oxygen, but hydrogen peroxide is not water. Only change the coefficients.": "반응식을 맞추려고 아래 첨자를 바꾸면 다른 물질이 돼요. <span class=\"chem\">2H2O</span> 대신 <span class=\"chem\">H2O2</span>라고 쓰면 산소 수는 “맞지만”, 과산화 수소는 물이 아니에요. 바꿀 수 있는 것은 계수뿐이에요.",

    // Balanced equations > widget > data-title attribute
    "Equation balancer": "반응식 맞추기 도구",

    // Balanced equations > widget > figcaption
    "Pick a reaction and change the coefficients with the − and + buttons. The table counts the atoms of each element on each side. The readout also adds up the molar masses on each side: when the equation balances, the masses are equal, because mass is conserved.": "반응을 하나 고르고 − 버튼과 + 버튼으로 계수를 바꿔 보세요. 표는 양쪽에서 각 원소의 원자 수를 세어 줘요. 표시창은 양쪽의 몰 질량 합도 더해요. 반응식이 맞으면 양쪽의 질량이 같아요. 질량이 보존되기 때문이에요.",

    // Balanced equations > worked example > h3
    "Combustion of butane": "butane의 연소",

    // Balanced equations > worked example > p
    "Deduce the balanced equation, with state symbols, for the complete combustion of butane gas, <span class=\"chem\">C4H10</span>, to give carbon dioxide and liquid water.": "기체 butane <span class=\"chem\">C4H10</span>이 완전 연소해 이산화 탄소와 액체 물이 생기는 반응의 균형 맞춘 반응식을 상태 기호와 함께 추론하세요.",

    // Balanced equations > worked example > data-title attribute
    "Write the formulas": "화학식 쓰기",

    // Balanced equations > worked example > p
    "Complete combustion of a hydrocarbon gives only carbon dioxide and water.": "탄화수소가 완전 연소하면 이산화 탄소와 물만 생겨요.",

    // Balanced equations > worked example > data-title attribute
    "Balance carbon, then hydrogen": "탄소를 맞추고, 그다음 수소 맞추기",

    // Balanced equations > worked example > p
    "Carbon and hydrogen are each in only one substance on each side, so they are easy to fix first.": "탄소와 수소는 각각 양쪽에서 한 물질에만 들어 있어서 먼저 맞추기 쉬워요.",

    // Balanced equations > worked example > data-title attribute
    "Balance oxygen last": "산소는 마지막에 맞추기",

    // Balanced equations > worked example > p
    "There are 4 × 2 + 5 × 1 = 13 O atoms on the right. Oxygen is on its own on the left, so a fraction is allowed for now.": "오른쪽에는 O 원자가 4 × 2 + 5 × 1 = 13개 있어요. 왼쪽에서 산소는 홑원소 물질로 나오니, 지금은 분수를 써도 돼요.",

    // Balanced equations > worked example > data-title attribute
    "Clear the fraction and add states": "분수를 없애고 상태 기호 붙이기",

    // Balanced equations > worked example > p
    "Multiply every coefficient by 2. Then recount: C 8 = 8, H 20 = 20, O 26 = 26.": "모든 계수에 2를 곱해요. 그리고 다시 세어요. C 8 = 8, H 20 = 20, O 26 = 26.",

    // Balanced equations > worked example > p
    "<span class=\"chem\">2C4H10(g) + 13O2(g) -&gt; 8CO2(g) + 10H2O(l)</span>": "<span class=\"chem\">2C4H10(g) + 13O2(g) -&gt; 8CO2(g) + 10H2O(l)</span>",

    // Balanced equations > try it > data-label attribute
    "Coefficient of O2": "O2의 계수",

    // Balanced equations > try it > p
    "Balance the equation for the complete combustion of pentane, <span class=\"chem\">C5H12</span>, using the lowest whole numbers. What is the coefficient of oxygen?": "pentane <span class=\"chem\">C5H12</span>의 완전 연소 반응식을 가장 작은 정수로 맞추세요. 산소의 계수는 얼마인가요?",

    // Balanced equations > try it > li
    "Balance C first (5 CO<sub>2</sub>), then H (12 H atoms make 6 H<sub>2</sub>O).": "먼저 C를 맞추고(5 CO<sub>2</sub>), 그다음 H를 맞춰요(H 원자 12개로 6 H<sub>2</sub>O).",

    // Balanced equations > try it > li
    "Count the O atoms on the right: 5 × 2 + 6 × 1. Halve it for the number of O<sub>2</sub>.": "오른쪽의 O 원자 수를 세어요. 5 × 2 + 6 × 1. 그 수의 절반이 O<sub>2</sub>의 수예요.",

    // Balanced equations > try it > p
    "O on the right: 10 + 6 = 16 atoms, so 8 <span class=\"chem\">O2</span>. No fraction, so <strong>8</strong> is already the lowest whole number.": "오른쪽의 O: 10 + 6 = 16개이므로 <span class=\"chem\">O2</span>는 8개예요. 분수가 없으니 <strong>8</strong>이 이미 가장 작은 정수예요.",

    // Balanced equations > exam tip (shown in English + translation) > p
    "When a question asks for an equation “with state symbols”, a missing or wrong state symbol can cost the mark. A mark for “correct formulas” and a separate mark for “correct coefficients” is common, so write the formulas carefully even if you cannot balance it.": "“상태 기호를 포함한” 반응식을 요구하는 문제에서는 상태 기호가 빠지거나 틀리면 점수를 잃을 수 있어요. “올바른 화학식”에 1점, “올바른 계수”에 따로 1점이 주어지는 경우가 흔해요. 반응식을 맞추지 못하더라도 화학식은 신중하게 쓰세요.",

    // Balanced equations > not needed for IB > p
    "You do not need to balance redox equations with half-equations here: that is Reactivity 3.2. Ionic equations for precipitation and neutralization appear in Reactivity 3, but the counting rule is the same.": "여기서는 반쪽 반응식으로 산화·환원 반응식을 맞출 필요가 없어요. 그것은 Reactivity 3.2에서 배워요. 침전과 중화의 이온 반응식은 Reactivity 3에 나오지만, 세는 규칙은 같아요.",

    // Balanced equations > data-title attribute
    "Balanced equations: quick check": "균형 맞춘 반응식: 빠른 확인",

    // Reacting masses from the mole ratio > data-toc attribute
    "Reacting masses": "반응하는 질량",

    // Reacting masses from the mole ratio > h2
    "Reacting masses from the mole ratio": "몰비로 구하는 반응하는 질량",

    // Reacting masses from the mole ratio > p
    "A balance measures grams, but an equation counts moles. To get from the mass of one substance to the mass of another, you have to pass through moles twice: once for the substance you know and once for the substance you want. The coefficients join the two.": "저울은 그램을 재지만, 반응식은 몰을 세요. 한 물질의 질량에서 다른 물질의 질량으로 가려면 몰을 두 번 거쳐야 해요. 아는 물질에서 한 번, 구하려는 물질에서 한 번이에요. 둘을 이어 주는 것이 계수예요.",

    // Reacting masses from the mole ratio > equation > maths line
    "<i>n</i>(wanted) = <i>n</i>(given) × <span class=\"frac\"><span>coefficient of wanted</span><span>coefficient of given</span></span>": "<i>n</i>(구하려는 물질) = <i>n</i>(주어진 물질) × <span class=\"frac\"><span>구하려는 물질의 계수</span><span>주어진 물질의 계수</span></span>",

    // Reacting masses from the mole ratio > equation > dd
    "amount of substance <span class=\"unit\">mol</span>": "물질의 양 <span class=\"unit\">mol</span>",

    // Reacting masses from the mole ratio > equation > dt
    "coefficients": "계수",

    // Reacting masses from the mole ratio > equation > dd
    "from the balanced equation (exact numbers)": "균형 맞춘 반응식에서 가져와요(정확한 수)",

    // Reacting masses from the mole ratio > p
    "If you need to review <i>n</i> = <i>m</i> / <i>M</i> or molar mass, go back to <a href=\"s1-4.html#molar-mass\">Structure 1.4: molar mass</a>.": "<i>n</i> = <i>m</i> / <i>M</i>이나 몰 질량을 복습하려면 <a href=\"s1-4.html#molar-mass\">Structure 1.4: 몰 질량</a>으로 돌아가세요.",

    // Reacting masses from the mole ratio > aria-label attribute
    "Mole map. Mass, gas volume at STP or solution concentration and volume of the given substance are converted to moles of the given substance. The amount is multiplied by coefficient of wanted over coefficient of given to get moles of the wanted substance, which is converted to mass, gas volume or solution volume.": "몰 지도. 주어진 물질의 질량, STP에서의 기체 부피, 또는 용액의 농도와 부피를 주어진 물질의 몰로 바꾼다. 이 양에 구하려는 물질의 계수를 주어진 물질의 계수로 나눈 값을 곱해 구하려는 물질의 몰을 얻고, 이를 질량, 기체 부피, 용액 부피로 바꾼다.",

    // Reacting masses from the mole ratio > figure label
    "given substance": "주어진 물질",

    // Reacting masses from the mole ratio > figure label
    "mass": "질량",

    // Reacting masses from the mole ratio > figure label
    "gas volume": "기체 부피",

    // Reacting masses from the mole ratio > figure label
    "dm³ at STP": "STP에서 dm³",

    // Reacting masses from the mole ratio > figure label
    "solution": "용액",

    // Reacting masses from the mole ratio > figure label
    "C and V": "C와 V",

    // Reacting masses from the mole ratio > figure label
    "n(given)": "n(주어진)",

    // Reacting masses from the mole ratio > figure label
    "mol": "mol",

    // Reacting masses from the mole ratio > figure label
    "× coefficient of wanted": "× 구하는 쪽 계수",

    // Reacting masses from the mole ratio > figure label
    "÷ coefficient of given": "÷ 주어진 쪽 계수",

    // Reacting masses from the mole ratio > figure label
    "n(wanted)": "n(구하는)",

    // Reacting masses from the mole ratio > figure label
    "÷ C gives V": "÷ C로 V 구함",

    // Reacting masses from the mole ratio > figure label
    "V or C": "V 또는 C",

    // Reacting masses from the mole ratio > figure label
    "wanted substance": "구하려는 물질",

    // Reacting masses from the mole ratio > figcaption
    "The route for every reacting-quantity question. Always go through moles, and cross from one substance to the other only with the coefficient ratio of the balanced equation. The shaded boxes are the two amounts in moles; the middle step is the only one that uses the equation.": "반응하는 양을 묻는 모든 문제의 경로예요. 항상 몰을 거치고, 한 물질에서 다른 물질로 건너갈 때는 균형 맞춘 반응식의 계수비만 써요. 색칠한 상자 두 개는 몰로 나타낸 두 양이에요. 반응식을 쓰는 단계는 가운데 단계뿐이에요.",

    // Reacting masses from the mole ratio > widget > data-title attribute
    "Reacting quantities: the equation route": "반응하는 양: 반응식 경로",

    // Reacting masses from the mole ratio > widget > figcaption
    "Pick a reaction, the substance you know and the substance you want. The strip shows the three steps: to moles, across with the mole ratio, out of moles. You can give a mass, a gas volume at STP, or a solution's concentration and volume. The working appears line by line, with molar masses from the data booklet.": "반응을 하나 고르고, 아는 물질과 구하려는 물질을 고르세요. 띠는 세 단계를 보여 줘요. 몰로 바꾸기, 몰비로 건너가기, 몰에서 꺼내기예요. 질량, STP에서의 기체 부피, 또는 용액의 농도와 부피를 줄 수 있어요. 풀이 과정이 한 줄씩 나타나고, 몰 질량은 데이터 부클릿 값을 써요.",

    // Reacting masses from the mole ratio > worked example > h3
    "Mass of product from mass of reactant": "반응물의 질량으로 생성물의 질량 구하기",

    // Reacting masses from the mole ratio > worked example > p
    "Calculate the mass of carbon dioxide formed when 10.0 g of propane burns completely.": "propane 10.0 g이 완전 연소할 때 생기는 이산화 탄소의 질량을 계산하세요.",

    // Reacting masses from the mole ratio > worked example > p
    "<span class=\"chem\">C3H8(g) + 5O2(g) -&gt; 3CO2(g) + 4H2O(l)</span>": "<span class=\"chem\">C3H8(g) + 5O2(g) -&gt; 3CO2(g) + 4H2O(l)</span>",

    // Reacting masses from the mole ratio > worked example > data-title attribute
    "Convert the given mass to moles": "주어진 질량을 몰로 바꾸기",

    // Reacting masses from the mole ratio > worked example > p
    "The equation works in moles, so this is always step 1.": "반응식은 몰로 작동하므로 이 단계가 항상 1단계예요.",

    // Reacting masses from the mole ratio > worked example > data-title attribute
    "Use the mole ratio": "몰비 사용하기",

    // Reacting masses from the mole ratio > worked example > p
    "1 mol of propane gives 3 mol of carbon dioxide.": "propane 1 mol에서 이산화 탄소 3 mol이 생겨요.",

    // Reacting masses from the mole ratio > worked example > data-title attribute
    "Convert moles to mass": "몰을 질량으로 바꾸기",

    // Reacting masses from the mole ratio > worked example > p
    "Use the molar mass of the substance you want, not the one you started with.": "처음 시작한 물질이 아니라 구하려는 물질의 몰 질량을 쓰세요.",

    // Reacting masses from the mole ratio > worked example > data-title attribute
    // Reacting gas volumes > worked example > data-title attribute
    // Reacting solutions and titration calculations > worked example > data-title attribute
    // Percentage yield > worked example > data-title attribute
    "Round to the data": "자료에 맞춰 반올림하기",

    // Reacting masses from the mole ratio > worked example > p
    "10.0 g has 3 significant figures. The coefficients are exact.": "10.0 g은 유효 숫자가 3자리예요. 계수는 정확한 수예요.",

    // Reacting masses from the mole ratio > worked example > p
    "29.9 g of CO<sub>2</sub>": "CO<sub>2</sub> 29.9 g",

    // Reacting masses from the mole ratio > common mistake > p
    "The masses in an equation are not in the ratio of the coefficients. 10.0 g of propane does not make 30.0 g of carbon dioxide. Only <em>moles</em> follow the coefficients, so never skip the conversion to moles.": "반응식에서 질량의 비는 계수의 비와 같지 않아요. propane 10.0 g으로 이산화 탄소 30.0 g이 만들어지지는 않아요. 계수를 따르는 것은 <em>몰</em>뿐이니, 몰로 바꾸는 단계를 절대 건너뛰지 마세요.",

    // Reacting masses from the mole ratio > try it > p
    "Copper(II) oxide is reduced by hydrogen: <span class=\"chem\">CuO(s) + H2(g) -&gt; Cu(s) + H2O(l)</span>. Calculate the mass of copper formed from 12.0 g of copper(II) oxide.": "산화 구리(II)가 수소에 의해 환원돼요: <span class=\"chem\">CuO(s) + H2(g) -&gt; Cu(s) + H2O(l)</span>. 산화 구리(II) 12.0 g에서 생기는 구리의 질량을 계산하세요.",

    // Reacting masses from the mole ratio > try it > li
    "Find <i>n</i>(CuO) with <i>M</i>(CuO) = 63.55 + 16.00 = 79.55 g mol<sup>−1</sup>.": "<i>M</i>(CuO) = 63.55 + 16.00 = 79.55 g mol<sup>−1</sup>로 <i>n</i>(CuO)를 구하세요.",

    // Reacting masses from the mole ratio > try it > li
    "The ratio CuO : Cu is 1 : 1. Multiply the moles of Cu by 63.55 g mol<sup>−1</sup>.": "CuO : Cu의 비는 1 : 1이에요. Cu의 몰에 63.55 g mol<sup>−1</sup>를 곱하세요.",

    // Reacting masses from the mole ratio > try it > p
    "To 3 significant figures: <strong>9.59 g</strong>.": "유효 숫자 3자리로: <strong>9.59 g</strong>.",

    // Reacting masses from the mole ratio > try it > p
    "In the thermite reaction, <span class=\"chem\">Fe2O3(s) + 2Al(s) -&gt; 2Fe(l) + Al2O3(s)</span>. Calculate the mass of aluminium needed to make 50.0 g of iron.": "테르밋 반응에서 <span class=\"chem\">Fe2O3(s) + 2Al(s) -&gt; 2Fe(l) + Al2O3(s)</span>예요. 철 50.0 g을 만드는 데 필요한 알루미늄의 질량을 계산하세요.",

    // Reacting masses from the mole ratio > try it > li
    "Here you know the product and want a reactant. The method is the same: product mass → moles first.": "이번에는 생성물을 알고 반응물을 구해요. 방법은 같아요. 먼저 생성물의 질량을 몰로 바꿔요.",

    // Reacting masses from the mole ratio > try it > li
    "<i>n</i>(Fe) = 50.0 ÷ 55.85. The ratio Al : Fe is 2 : 2, which is 1 : 1.": "<i>n</i>(Fe) = 50.0 ÷ 55.85. Al : Fe의 비는 2 : 2, 즉 1 : 1이에요.",

    // Reacting masses from the mole ratio > try it > p
    "To 3 significant figures: <strong>24.2 g</strong>.": "유효 숫자 3자리로: <strong>24.2 g</strong>.",

    // Reacting masses from the mole ratio > data booklet note > p
    "Use the relative atomic masses to two decimal places from the periodic table in the data booklet (H 1.01, C 12.01, O 16.00 …). <i>n</i> = <i>m</i> / <i>M</i> is printed there too.": "상대 원자 질량은 데이터 부클릿의 주기율표에서 소수점 아래 2자리까지 쓰세요(H 1.01, C 12.01, O 16.00 …). <i>n</i> = <i>m</i> / <i>M</i>도 거기에 실려 있어요.",

    // Reacting masses from the mole ratio > data-title attribute
    "Reacting masses: quick check": "반응하는 질량: 빠른 확인",

    // Reacting gas volumes > data-toc attribute
    // Reacting gas volumes > h2
    "Reacting gas volumes": "반응하는 기체의 부피",

    // Reacting gas volumes > p
    "Gases are usually measured by volume, not mass. There are two ways in, depending on what the question gives you.": "기체는 보통 질량이 아니라 부피로 재요. 문제가 무엇을 주느냐에 따라 접근하는 길이 두 가지 있어요.",

    // Reacting gas volumes > li
    "<strong>Gas volume at STP.</strong> One mole of any ideal gas at STP (273.15 K and 100 kPa) takes up 22.7 dm<sup>3</sup>. So <i>n</i> = <i>V</i> ÷ 22.7 dm<sup>3</sup> mol<sup>−1</sup>, and <i>V</i> = <i>n</i> × 22.7. See <a href=\"s1-5.html#molar-volume\">Structure 1.5: molar volume</a>. At other conditions, use <i>PV</i> = <i>nRT</i> (<a href=\"s1-5.html#pvnrt\">Structure 1.5</a>).": "<strong>STP에서의 기체 부피.</strong> STP(273.15 K, 100 kPa)에서 이상 기체 1 mol의 부피는 22.7 dm<sup>3</sup>예요. 그래서 <i>n</i> = <i>V</i> ÷ 22.7 dm<sup>3</sup> mol<sup>−1</sup>이고, <i>V</i> = <i>n</i> × 22.7이에요. <a href=\"s1-5.html#molar-volume\">Structure 1.5: 몰 부피</a>를 보세요. 다른 조건에서는 <i>PV</i> = <i>nRT</i>를 써요(<a href=\"s1-5.html#pvnrt\">Structure 1.5</a>).",

    // Reacting gas volumes > li
    "<strong>Gas to gas at the same temperature and pressure.</strong> By Avogadro’s law, the volume ratio equals the mole ratio, so you never need moles at all. See <a href=\"s1-4.html#avogadro\">Structure 1.4: Avogadro’s law</a>.": "<strong>같은 온도와 압력에서 기체끼리의 반응.</strong> 아보가드로 법칙에 따라 부피비가 몰비와 같으므로, 몰을 구할 필요가 전혀 없어요. <a href=\"s1-4.html#avogadro\">Structure 1.4: 아보가드로 법칙</a>을 보세요.",

    // Reacting gas volumes > aria-label attribute
    "Gas volumes in N2 plus 3H2 giving 2NH3 at constant temperature and pressure. 10 cm3 of nitrogen reacts with 30 cm3 of hydrogen to give 20 cm3 of ammonia. Each unit box holds the same number of molecules.": "온도와 압력이 일정할 때 N2 + 3H2가 2NH3가 되는 반응의 기체 부피. 질소 10 cm3가 수소 30 cm3와 반응해 암모니아 20 cm3가 생긴다. 단위 상자 하나에는 같은 수의 분자가 들어 있다.",

    // Reacting gas volumes > figure label
    "10 cm³": "10 cm³",

    // Reacting gas volumes > figure label
    "30 cm³": "30 cm³",

    // Reacting gas volumes > figure label
    "20 cm³": "20 cm³",

    // Reacting gas volumes > figure label
    "NH₃": "NH₃",

    // Reacting gas volumes > figure label
    "N₂ + 3H₂ → 2NH₃, all gases at the same T and P": "N₂ + 3H₂ → 2NH₃, 모두 같은 T와 P의 기체",

    // Reacting gas volumes > figure label
    "volume ratio 1 : 3 : 2 is the mole ratio": "부피비 1 : 3 : 2가 곧 몰비",

    // Reacting gas volumes > figcaption
    "At the same temperature and pressure, equal volumes hold equal numbers of molecules (Avogadro’s law). Each box is 10 cm<sup>3</sup> and holds the same number of molecules, so 10 cm<sup>3</sup> of N<sub>2</sub> reacts with 30 cm<sup>3</sup> of H<sub>2</sub> to give 20 cm<sup>3</sup> of NH<sub>3</sub>. The total volume falls from 40 cm<sup>3</sup> to 20 cm<sup>3</sup>.": "같은 온도와 압력에서 부피가 같으면 분자 수도 같아요(아보가드로 법칙). 상자 하나는 10 cm<sup>3</sup>이고 같은 수의 분자가 들어 있어요. 그래서 N<sub>2</sub> 10 cm<sup>3</sup>가 H<sub>2</sub> 30 cm<sup>3</sup>와 반응해 NH<sub>3</sub> 20 cm<sup>3</sup>가 생겨요. 전체 부피는 40 cm<sup>3</sup>에서 20 cm<sup>3</sup>로 줄어요.",

    // Reacting gas volumes > data booklet note > p
    "Molar volume of an ideal gas at STP: <span class=\"mono\">22.7 dm<sup>3</sup> mol<sup>−1</sup></span> (2.27 × 10<sup>−2</sup> m<sup>3</sup> mol<sup>−1</sup>). STP is 273.15 K and 100 kPa. The ideal gas equation <i>PV</i> = <i>nRT</i> and <i>R</i> = 8.31 J K<sup>−1</sup> mol<sup>−1</sup> are also in the booklet.": "STP에서 이상 기체의 몰 부피: <span class=\"mono\">22.7 dm<sup>3</sup> mol<sup>−1</sup></span> (2.27 × 10<sup>−2</sup> m<sup>3</sup> mol<sup>−1</sup>). STP는 273.15 K, 100 kPa예요. 이상 기체 방정식 <i>PV</i> = <i>nRT</i>와 <i>R</i> = 8.31 J K<sup>−1</sup> mol<sup>−1</sup>도 데이터 부클릿에 있어요.",

    // Reacting gas volumes > worked example > h3
    "Mass to gas volume at STP": "질량에서 STP의 기체 부피 구하기",

    // Reacting gas volumes > worked example > p
    "Potassium chlorate decomposes on heating: <span class=\"chem\">2KClO3(s) -&gt; 2KCl(s) + 3O2(g)</span>. Calculate the volume of oxygen, measured at STP, produced from 2.45 g of potassium chlorate.": "염소산 포타슘은 가열하면 분해돼요: <span class=\"chem\">2KClO3(s) -&gt; 2KCl(s) + 3O2(g)</span>. 염소산 포타슘 2.45 g에서 생기는 산소의 부피를 STP 기준으로 계산하세요.",

    // Reacting gas volumes > worked example > data-title attribute
    "Moles of the given substance": "주어진 물질의 몰",

    // Reacting gas volumes > worked example > data-title attribute
    // Reacting solutions and titration calculations > worked example > data-title attribute
    "Mole ratio": "몰비",

    // Reacting gas volumes > worked example > p
    "2 mol of KClO<sub>3</sub> give 3 mol of O<sub>2</sub>.": "KClO<sub>3</sub> 2 mol에서 O<sub>2</sub> 3 mol이 생겨요.",

    // Reacting gas volumes > worked example > data-title attribute
    "Moles to volume at STP": "몰에서 STP의 부피로",

    // Reacting gas volumes > worked example > p
    "The question says STP, so the molar volume applies.": "문제에서 STP라고 했으니 몰 부피를 쓸 수 있어요.",

    // Reacting gas volumes > worked example > p
    "0.681 dm<sup>3</sup> of O<sub>2</sub> at STP": "STP에서 O<sub>2</sub> 0.681 dm<sup>3</sup>",

    // Reacting gas volumes > common mistake > p
    "22.4 dm<sup>3</sup> mol<sup>−1</sup> is the old value for 101.3 kPa. The IB data booklet uses <strong>22.7</strong>. And 22.7 is only for gases at STP: never use it for a liquid such as water, or for a gas at 25 °C.": "22.4 dm<sup>3</sup> mol<sup>−1</sup>는 101.3 kPa일 때의 옛 값이에요. IB 데이터 부클릿은 <strong>22.7</strong>을 써요. 그리고 22.7은 STP의 기체에만 쓰는 값이에요. 물 같은 액체나 25 °C의 기체에는 절대 쓰지 마세요.",

    // Reacting gas volumes > try it > p
    "Calcium carbonate reacts with excess hydrochloric acid: <span class=\"chem\">CaCO3(s) + 2HCl(aq) -&gt; CaCl2(aq) + H2O(l) + CO2(g)</span>. Calculate the mass of calcium carbonate needed to produce 0.500 dm<sup>3</sup> of carbon dioxide at STP.": "탄산 칼슘이 과량의 염산과 반응해요: <span class=\"chem\">CaCO3(s) + 2HCl(aq) -&gt; CaCl2(aq) + H2O(l) + CO2(g)</span>. STP에서 이산화 탄소 0.500 dm<sup>3</sup>를 얻는 데 필요한 탄산 칼슘의 질량을 계산하세요.",

    // Reacting gas volumes > try it > li
    "Start from what you know: the gas volume. <i>n</i>(CO<sub>2</sub>) = 0.500 ÷ 22.7.": "아는 것에서 시작해요. 기체의 부피예요. <i>n</i>(CO<sub>2</sub>) = 0.500 ÷ 22.7.",

    // Reacting gas volumes > try it > li
    "CaCO<sub>3</sub> : CO<sub>2</sub> = 1 : 1. Then <i>m</i> = <i>n</i> × 100.09 g mol<sup>−1</sup>.": "CaCO<sub>3</sub> : CO<sub>2</sub> = 1 : 1. 그다음 <i>m</i> = <i>n</i> × 100.09 g mol<sup>−1</sup>.",

    // Reacting gas volumes > try it > p
    "To 3 significant figures: <strong>2.20 g</strong>.": "유효 숫자 3자리로: <strong>2.20 g</strong>.",

    // Reacting gas volumes > try it > p
    "0.500 g of magnesium reacts with excess dilute hydrochloric acid: <span class=\"chem\">Mg(s) + 2HCl(aq) -&gt; MgCl2(aq) + H2(g)</span>. Calculate the volume of hydrogen at 298 K and 100 kPa, in dm<sup>3</sup>.": "마그네슘 0.500 g이 과량의 묽은 염산과 반응해요: <span class=\"chem\">Mg(s) + 2HCl(aq) -&gt; MgCl2(aq) + H2(g)</span>. 298 K, 100 kPa에서 수소의 부피를 dm<sup>3</sup> 단위로 계산하세요.",

    // Reacting gas volumes > try it > li
    "These are not STP conditions, so 22.7 does not apply. Find <i>n</i>(H<sub>2</sub>), then use <i>PV</i> = <i>nRT</i>.": "STP 조건이 아니므로 22.7은 쓸 수 없어요. <i>n</i>(H<sub>2</sub>)를 구한 다음 <i>PV</i> = <i>nRT</i>를 쓰세요.",

    // Reacting gas volumes > try it > li
    "<i>V</i> = <i>nRT</i> ÷ <i>P</i>. With <i>P</i> in kPa, the volume comes out in dm<sup>3</sup>.": "<i>V</i> = <i>nRT</i> ÷ <i>P</i>. <i>P</i>를 kPa로 쓰면 부피가 dm<sup>3</sup> 단위로 나와요.",

    // Reacting gas volumes > try it > p
    "To 3 significant figures: <strong>0.509 dm<sup>3</sup></strong>.": "유효 숫자 3자리로: <strong>0.509 dm<sup>3</sup></strong>.",

    // Reacting gas volumes > exam tip (shown in English + translation) > p
    "In a gas question, write the conditions next to the volume (“at STP”). If water is a product, check its state symbol: <span class=\"chem\">H2O(l)</span> has no gas volume.": "기체 문제에서는 부피 옆에 조건(“STP에서”)을 함께 쓰세요. 물이 생성물이면 상태 기호를 확인하세요. <span class=\"chem\">H2O(l)</span>에는 기체 부피가 없어요.",

    // Reacting gas volumes > data-title attribute
    "Reacting gas volumes: quick check": "반응하는 기체의 부피: 빠른 확인",

    // Reacting solutions and titration calculations > data-toc attribute
    "Solutions and titrations": "용액과 적정",

    // Reacting solutions and titration calculations > h2
    "Reacting solutions and titration calculations": "반응하는 용액과 적정 계산",

    // Reacting solutions and titration calculations > p
    "For a solution, the amount comes from <i>n</i> = <i>CV</i>, with <i>V</i> in dm<sup>3</sup> (see <a href=\"s1-4.html#concentration\">Structure 1.4: concentration</a>). Once you have moles, the mole ratio works exactly as before.": "용액에서는 <i>n</i> = <i>CV</i>로 양을 구해요. 이때 <i>V</i>는 dm<sup>3</sup> 단위예요(<a href=\"s1-4.html#concentration\">Structure 1.4: 농도</a>를 보세요). 몰을 구하고 나면 몰비는 앞에서와 똑같이 작동해요.",

    // Reacting solutions and titration calculations > p
    "A <dfn data-def=\"A method in which a solution of known concentration is added from a burette to a measured volume of another solution until the reaction is just complete (the end point).\">titration</dfn> is the practical use of this. A pipette delivers an exact volume of one solution. A burette adds the second solution until an indicator changes colour at the <dfn data-def=\"The point in a titration at which the indicator changes colour, showing that the reactants have been added in the mole ratio of the equation.\">end point</dfn>. The volume added is the <dfn data-def=\"The volume of solution added from the burette to reach the end point.\">titre</dfn>.": "<dfn data-def=\"농도를 아는 용액을 뷰렛으로 다른 용액의 정해진 부피에 반응이 막 끝날 때(종말점)까지 넣는 방법.\">적정 <span class=\"en-term\">(titration)</span></dfn>은 이것을 실제로 활용하는 실험이에요. 피펫은 한 용액의 정확한 부피를 넣어 줘요. 뷰렛은 <dfn data-def=\"적정에서 지시약의 색이 변하는 지점. 반응물이 반응식의 몰비대로 가해졌음을 나타낸다.\">종말점 <span class=\"en-term\">(end point)</span></dfn>에서 지시약의 색이 변할 때까지 두 번째 용액을 넣어요. 넣은 부피가 <dfn data-def=\"종말점에 이르기까지 뷰렛에서 넣은 용액의 부피.\">적정량 <span class=\"en-term\">(titre)</span></dfn>이에요.",

    // Reacting solutions and titration calculations > data-def attribute
    "A method in which a solution of known concentration is added from a burette to a measured volume of another solution until the reaction is just complete (the end point).": "농도를 아는 용액을 뷰렛으로 다른 용액의 정해진 부피에 반응이 막 끝날 때(종말점)까지 넣는 방법.",

    // Reacting solutions and titration calculations > data-def attribute
    "The point in a titration at which the indicator changes colour, showing that the reactants have been added in the mole ratio of the equation.": "적정에서 지시약의 색이 변하는 지점. 반응물이 반응식의 몰비대로 가해졌음을 나타낸다.",

    // Reacting solutions and titration calculations > data-def attribute
    "The volume of solution added from the burette to reach the end point.": "종말점에 이르기까지 뷰렛에서 넣은 용액의 부피.",

    // Reacting solutions and titration calculations > h3
    "Which titres to use": "어떤 적정량을 쓸까요",

    // Reacting solutions and titration calculations > p
    "The first run is a rough one, to find roughly where the end point is. Accurate runs are repeated until two or more are <dfn data-def=\"Titres that agree closely, usually within 0.10 cm³ of each other.\">concordant</dfn>, which usually means within 0.10 cm<sup>3</sup>. Average only the concordant titres.": "첫 번째 실험은 종말점이 대략 어디쯤인지 찾는 예비 실험이에요. 정밀 실험은 <dfn data-def=\"서로 매우 가깝게 일치하는 적정량. 보통 0.10 cm³ 이내.\">일치하는 적정량 <span class=\"en-term\">(concordant)</span></dfn>이 두 번 이상 나올 때까지 반복해요. 보통 0.10 cm<sup>3</sup> 이내를 뜻해요. 일치하는 적정량만 평균을 내세요.",

    // Reacting solutions and titration calculations > data-def attribute
    "Titres that agree closely, usually within 0.10 cm³ of each other.": "서로 매우 가깝게 일치하는 적정량. 보통 0.10 cm³ 이내.",

    // Reacting solutions and titration calculations > table > caption
    "Titration results (burette readings in cm<sup>3</sup>)": "적정 결과(뷰렛 눈금, cm<sup>3</sup>)",

    // Reacting solutions and titration calculations > table > th
    "Run": "실험",

    // Reacting solutions and titration calculations > table > th
    "Rough": "예비",

    // Reacting solutions and titration calculations > table > th
    "Titre / cm<sup>3</sup>": "적정량 / cm<sup>3</sup>",

    // Reacting solutions and titration calculations > p
    "Runs 2 and 3 agree within 0.10 cm<sup>3</sup>. Run 1 does not, and the rough run is never used. Mean titre = (23.40 + 23.50) ÷ 2 = <span class=\"mono\">23.45 cm<sup>3</sup></span>.": "실험 2와 3은 0.10 cm<sup>3</sup> 이내로 일치해요. 실험 1은 그렇지 않고, 예비 실험은 절대 쓰지 않아요. 평균 적정량 = (23.40 + 23.50) ÷ 2 = <span class=\"mono\">23.45 cm<sup>3</sup></span>.",

    // Reacting solutions and titration calculations > aria-label attribute
    "Titration apparatus. A burette holding a solution of known concentration sits above a conical flask on a white tile. The flask holds a measured volume of the other solution plus indicator. Example readings: start 0.20, end 23.60, titre 23.40 cubic centimetres.": "적정 장치. 농도를 아는 용액이 든 뷰렛이 흰 타일 위의 삼각 플라스크 위에 있다. 플라스크에는 다른 용액의 정해진 부피와 지시약이 들어 있다. 눈금 예시: 처음 0.20, 나중 23.60, 적정량 23.40 세제곱센티미터.",

    // Reacting solutions and titration calculations > figure label
    "burette": "뷰렛",

    // Reacting solutions and titration calculations > figure label
    "solution of known concentration;": "농도를 아는 용액;",

    // Reacting solutions and titration calculations > figure label
    "read the bottom of the meniscus": "메니스커스의 아랫부분을 읽기",

    // Reacting solutions and titration calculations > figure label
    "start reading": "처음 눈금",

    // Reacting solutions and titration calculations > figure label
    "end reading": "나중 눈금",

    // Reacting solutions and titration calculations > figure label
    "titre = end − start": "적정량 = 나중 − 처음",

    // Reacting solutions and titration calculations > figure label
    "tap": "꼭지",

    // Reacting solutions and titration calculations > figure label
    "drop by drop near the": "종말점 근처에서는",

    // Reacting solutions and titration calculations > figure label
    "end point": "한 방울씩",

    // Reacting solutions and titration calculations > figure label
    "conical flask": "삼각 플라스크",

    // Reacting solutions and titration calculations > figure label
    "measured volume of the other": "다른 용액의 정해진 부피",

    // Reacting solutions and titration calculations > figure label
    "solution, plus indicator": "와 지시약",

    // Reacting solutions and titration calculations > figure label
    "white tile: makes the colour change easy to see": "흰 타일: 색 변화를 쉽게 볼 수 있어요",

    // Reacting solutions and titration calculations > aria-label attribute
    "Titre results on a number line. Rough 24.10, run 1 23.65, run 2 23.40 and run 3 23.50 cubic centimetres. Runs 2 and 3 are within 0.10 and are averaged to 23.45.": "수직선 위의 적정량 결과. 예비 24.10, 실험 1 23.65, 실험 2 23.40, 실험 3 23.50 세제곱센티미터. 실험 2와 3은 0.10 이내여서 평균 23.45를 구한다.",

    // Reacting solutions and titration calculations > figure label
    "concordant: within 0.10 cm³, so use these": "일치함: 0.10 cm³ 이내, 이 값들을 써요",

    // Reacting solutions and titration calculations > figure label
    "rough": "예비",

    // Reacting solutions and titration calculations > figure label
    "run 1": "실험 1",

    // Reacting solutions and titration calculations > figure label
    "run 2": "실험 2",

    // Reacting solutions and titration calculations > figure label
    "run 3": "실험 3",

    // Reacting solutions and titration calculations > figure label
    "mean of runs 2 and 3 = 23.45 cm³": "실험 2, 3의 평균 = 23.45 cm³",

    // Reacting solutions and titration calculations > figure label
    "titre / cm³": "적정량 / cm³",

    // Reacting solutions and titration calculations > figcaption
    "A titration set-up and its results. Top: the burette delivers the known solution until the indicator changes colour; the titre is the end reading minus the start reading. Bottom: the four titres from the table above on a line. Only runs 2 and 3 agree within 0.10 cm<sup>3</sup>, so only they are averaged. The rough run and run 1 (open circles) are not used.": "적정 장치와 결과. 위: 뷰렛이 지시약의 색이 변할 때까지 농도를 아는 용액을 넣는다. 적정량은 나중 눈금에서 처음 눈금을 뺀 값이다. 아래: 위 표의 적정량 네 개를 직선 위에 나타냈다. 실험 2와 3만 0.10 cm<sup>3</sup> 이내로 일치하므로 이 둘만 평균을 낸다. 예비 실험과 실험 1(빈 원)은 쓰지 않는다.",

    // Reacting solutions and titration calculations > worked example > h3
    "Concentration from a titration": "적정으로 농도 구하기",

    // Reacting solutions and titration calculations > worked example > p
    "25.00 cm<sup>3</sup> of sulfuric acid is titrated with 0.100 mol dm<sup>−3</sup> sodium hydroxide. The mean titre is 23.45 cm<sup>3</sup>. Calculate the concentration of the sulfuric acid.": "황산 25.00 cm<sup>3</sup>를 0.100 mol dm<sup>−3</sup> 수산화 나트륨으로 적정해요. 평균 적정량은 23.45 cm<sup>3</sup>예요. 황산의 농도를 계산하세요.",

    // Reacting solutions and titration calculations > worked example > p
    "<span class=\"chem\">H2SO4(aq) + 2NaOH(aq) -&gt; Na2SO4(aq) + 2H2O(l)</span>": "<span class=\"chem\">H2SO4(aq) + 2NaOH(aq) -&gt; Na2SO4(aq) + 2H2O(l)</span>",

    // Reacting solutions and titration calculations > worked example > data-title attribute
    "Moles of the solution you know fully": "값을 모두 아는 용액의 몰",

    // Reacting solutions and titration calculations > worked example > p
    "You know both <i>C</i> and <i>V</i> for the sodium hydroxide. Convert cm<sup>3</sup> to dm<sup>3</sup>.": "수산화 나트륨의 <i>C</i>와 <i>V</i>를 모두 알아요. cm<sup>3</sup>를 dm<sup>3</sup>로 바꾸세요.",

    // Reacting solutions and titration calculations > worked example > p
    "Sulfuric acid is diprotic: 1 mol reacts with 2 mol of NaOH.": "황산은 2가 산이에요. 1 mol이 NaOH 2 mol과 반응해요.",

    // Reacting solutions and titration calculations > worked example > data-title attribute
    "Concentration": "농도",

    // Reacting solutions and titration calculations > worked example > p
    "Divide by the volume of acid in the flask, in dm<sup>3</sup>.": "플라스크에 든 산의 부피(dm<sup>3</sup>)로 나누세요.",

    // Reacting solutions and titration calculations > worked example > p
    "0.0469 mol dm<sup>−3</sup>": "0.0469 mol dm<sup>−3</sup>",

    // Reacting solutions and titration calculations > common mistake > p
    "Two classic slips: assuming a 1 : 1 ratio when the acid is diprotic (such as <span class=\"chem\">H2SO4</span>) or the base is a carbonate (<span class=\"chem\">Na2CO3</span> needs 2 <span class=\"chem\">HCl</span>), and putting cm<sup>3</sup> straight into <i>n</i> = <i>CV</i>.": "전형적인 실수가 두 가지 있어요. 하나는 산이 2가 산(<span class=\"chem\">H2SO4</span> 등)이거나 염기가 탄산염(<span class=\"chem\">Na2CO3</span>은 <span class=\"chem\">HCl</span> 2개가 필요해요)인데도 1 : 1의 비라고 가정하는 것이고, 다른 하나는 cm<sup>3</sup>를 그대로 <i>n</i> = <i>CV</i>에 넣는 것이에요.",

    // Reacting solutions and titration calculations > try it > p
    "What volume of 0.120 mol dm<sup>−3</sup> hydrochloric acid exactly reacts with 25.00 cm<sup>3</sup> of 0.0500 mol dm<sup>−3</sup> sodium carbonate? <span class=\"chem\">Na2CO3(aq) + 2HCl(aq) -&gt; 2NaCl(aq) + H2O(l) + CO2(g)</span>": "0.0500 mol dm<sup>−3</sup> 탄산 나트륨 25.00 cm<sup>3</sup>와 정확히 반응하는 0.120 mol dm<sup>−3</sup> 염산의 부피는 얼마일까요? <span class=\"chem\">Na2CO3(aq) + 2HCl(aq) -&gt; 2NaCl(aq) + H2O(l) + CO2(g)</span>",

    // Reacting solutions and titration calculations > try it > li
    "<i>n</i>(Na<sub>2</sub>CO<sub>3</sub>) = 0.0500 × 0.02500. Then use the ratio 1 : 2.": "<i>n</i>(Na<sub>2</sub>CO<sub>3</sub>) = 0.0500 × 0.02500. 그다음 1 : 2의 비를 쓰세요.",

    // Reacting solutions and titration calculations > try it > li
    "<i>V</i>(HCl) = <i>n</i>(HCl) ÷ 0.120 gives dm<sup>3</sup>. Multiply by 1000 for cm<sup>3</sup>.": "<i>V</i>(HCl) = <i>n</i>(HCl) ÷ 0.120은 dm<sup>3</sup> 단위예요. cm<sup>3</sup>로 바꾸려면 1000을 곱하세요.",

    // Reacting solutions and titration calculations > try it > p
    "<strong>20.8 cm<sup>3</sup></strong>.": "<strong>20.8 cm<sup>3</sup></strong>.",

    // Reacting solutions and titration calculations > not needed for IB > p
    "Back titrations are not named in the guide, and the acid–base theory behind indicators belongs to Reactivity 3.1. Here you only need the calculation: amounts from <i>n</i> = <i>CV</i>, the mole ratio, and a concentration or volume at the end.": "역적정은 교수요목에 이름이 나오지 않고, 지시약 뒤에 있는 산-염기 이론은 Reactivity 3.1에서 배워요. 여기서는 계산만 알면 돼요. <i>n</i> = <i>CV</i>로 구하는 양, 몰비, 그리고 마지막에 구하는 농도나 부피예요.",

    // Reacting solutions and titration calculations > data-title attribute
    "Solutions and titrations: quick check": "용액과 적정: 빠른 확인",

    // Limiting and excess reactants > data-toc attribute
    // widget string (assets/js/widgets-r2-1.js)
    "Limiting reactant": "한계 반응물",

    // Limiting and excess reactants > h2
    "Limiting and excess reactants": "한계 반응물과 과량 반응물",

    // Limiting and excess reactants > p
    "Reactants are rarely mixed in exactly the ratio of the equation. Usually one runs out first. That reactant is the <dfn data-def=\"The reactant that is completely used up first. It determines the maximum amount of product (the theoretical yield).\">limiting reactant</dfn>: when it is gone, the reaction stops. Some of the other reactant, the <dfn data-def=\"A reactant present in more than the amount needed to react with the limiting reactant. Some of it is left over at the end.\">excess reactant</dfn>, is left over.": "반응물을 반응식의 비율 그대로 섞는 일은 드물어요. 대개 한쪽이 먼저 바닥나요. 그 반응물이 <dfn data-def=\"먼저 완전히 소모되는 반응물. 생성물의 최대량(이론적 수득량)을 결정한다.\">한계 반응물 <span class=\"en-term\">(limiting reactant)</span></dfn>이에요. 이것이 없어지면 반응이 멈춰요. 다른 반응물은 일부가 남는데, 이것이 <dfn data-def=\"한계 반응물과 반응하는 데 필요한 양보다 많이 들어 있는 반응물. 일부가 마지막에 남는다.\">과량 반응물 <span class=\"en-term\">(excess reactant)</span></dfn>이에요.",

    // Limiting and excess reactants > data-def attribute
    "The reactant that is completely used up first. It determines the maximum amount of product (the theoretical yield).": "먼저 완전히 소모되는 반응물. 생성물의 최대량(이론적 수득량)을 결정한다.",

    // Limiting and excess reactants > data-def attribute
    "A reactant present in more than the amount needed to react with the limiting reactant. Some of it is left over at the end.": "한계 반응물과 반응하는 데 필요한 양보다 많이 들어 있는 반응물. 일부가 마지막에 남는다.",

    // Limiting and excess reactants > p
    "Think of making sandwiches with 2 slices of bread and 1 slice of cheese each. With 10 slices of bread and 7 of cheese, you make 5 sandwiches. Bread limits you, even though you have more bread than cheese, because each sandwich needs twice as much bread.": "빵 2장과 치즈 1장으로 샌드위치를 하나 만든다고 생각해 보세요. 빵이 10장, 치즈가 7장 있으면 샌드위치를 5개 만들 수 있어요. 빵이 치즈보다 많아도, 샌드위치마다 빵이 두 배 필요하니까 빵이 한계예요.",

    // Limiting and excess reactants > key idea > p
    "To find the limiting reactant, <strong>divide the amount in moles of each reactant by its coefficient</strong>. The smallest result is the limiting reactant. Comparing masses, or comparing moles without the coefficients, does not work.": "한계 반응물을 찾으려면 <strong>각 반응물의 몰을 그 계수로 나누세요</strong>. 가장 작은 값이 한계 반응물이에요. 질량을 비교하거나, 계수 없이 몰만 비교하면 안 돼요.",

    // Limiting and excess reactants > aria-label attribute
    "Bar model for 3.00 g of magnesium and 50.0 cm3 of 0.800 mol per dm3 hydrochloric acid. Moles divided by coefficient: Mg 0.1234, HCl 0.0200, so HCl is limiting. All 0.0400 mol of HCl is used, along with 0.0200 mol of Mg, leaving 0.1034 mol of Mg.": "마그네슘 3.00 g과 0.800 mol per dm3 염산 50.0 cm3에 대한 막대 모형. 몰을 계수로 나눈 값: Mg 0.1234, HCl 0.0200이므로 HCl이 한계 반응물이다. HCl 0.0400 mol이 모두 소모되고 Mg 0.0200 mol이 함께 쓰여서 Mg 0.1034 mol이 남는다.",

    // Limiting and excess reactants > figure label
    "Test: n ÷ coefficient, in mol": "검사: n ÷ 계수, 단위 mol",

    // Limiting and excess reactants > figure label
    "0.1234 excess": "0.1234 과량",

    // Limiting and excess reactants > figure label
    "HCl": "HCl",

    // Limiting and excess reactants > figure label
    "0.0200 limiting": "0.0200 한계",

    // Limiting and excess reactants > figure label
    "Amounts in mol: used up and left over": "양(mol): 소모된 양과 남은 양",

    // Limiting and excess reactants > figure label
    "0.1034 mol left over": "0.1034 mol 남음",

    // Limiting and excess reactants > figure label
    "0.0400 mol, all used": "0.0400 mol, 모두 소모",

    // Limiting and excess reactants > figure label
    "used up": "소모됨",

    // Limiting and excess reactants > figure label
    // widget string (assets/js/widgets-r2-1.js)
    "left over": "남음",

    // Limiting and excess reactants > figure label
    "Mg + 2HCl: 0.0400 mol HCl reacts with 0.0200 mol Mg": "Mg + 2HCl: HCl 0.0400 mol이 Mg 0.0200 mol과 반응",

    // Limiting and excess reactants > figcaption
    "The worked example below as bars. The top panel is the test: the smaller number is the limiting reactant. The bottom panel follows the amounts: the limiting reactant is used up completely; the excess reactant is only partly used, and what is left is the amount present minus the amount that reacts (0.1234 − 0.0200 = 0.1034 mol, which is 2.51 g).": "아래 예제를 막대로 나타냈어요. 위 그림이 검사예요. 더 작은 수가 한계 반응물이에요. 아래 그림은 양의 변화를 따라가요. 한계 반응물은 완전히 소모되고, 과량 반응물은 일부만 소모돼요. 남은 양은 처음 있던 양에서 반응한 양을 뺀 값이에요(0.1234 − 0.0200 = 0.1034 mol, 즉 2.51 g).",

    // Limiting and excess reactants > widget > data-title attribute
    "Which reactant runs out?": "어느 반응물이 바닥날까요?",

    // Limiting and excess reactants > widget > figcaption
    "Choose a reaction and set the number of molecules of each reactant. The sliders move in steps of the coefficient so that whole molecules react. The “after” box shows the product and the left-over excess reactant in a dashed frame. Each letter marks an atom. The same reasoning works with moles, which are just very large numbers of molecules.": "반응을 고르고 각 반응물의 분자 수를 정하세요. 슬라이더는 계수 단위로 움직여서, 분자가 온전한 개수로 반응해요. “반응 후” 상자에는 생성물과 남은 과량 반응물이 점선 틀 안에 나타나요. 글자 하나가 원자 하나예요. 몰도 똑같이 생각할 수 있어요. 몰은 아주 많은 분자의 수일 뿐이에요.",

    // Limiting and excess reactants > worked example > h3
    "Limiting reactant, theoretical yield and excess left over": "한계 반응물, 이론적 수득량, 남은 과량 반응물",

    // Limiting and excess reactants > worked example > p
    "3.00 g of magnesium is added to 50.0 cm<sup>3</sup> of 0.800 mol dm<sup>−3</sup> hydrochloric acid.": "마그네슘 3.00 g을 0.800 mol dm<sup>−3</sup> 염산 50.0 cm<sup>3</sup>에 넣어요.",

    // Limiting and excess reactants > worked example > p
    "<span class=\"chem\">Mg(s) + 2HCl(aq) -&gt; MgCl2(aq) + H2(g)</span>": "<span class=\"chem\">Mg(s) + 2HCl(aq) -&gt; MgCl2(aq) + H2(g)</span>",

    // Limiting and excess reactants > worked example > p
    "Identify the limiting reactant, calculate the maximum mass of magnesium chloride, and the mass of the excess reactant left over.": "한계 반응물을 찾고, 염화 마그네슘의 최대 질량과 남은 과량 반응물의 질량을 계산하세요.",

    // Limiting and excess reactants > worked example > data-title attribute
    "Moles of each reactant": "각 반응물의 몰",

    // Limiting and excess reactants > worked example > data-title attribute
    "Divide by the coefficients and compare": "계수로 나누고 비교하기",

    // Limiting and excess reactants > worked example > p
    "This puts both reactants on the same scale: “how many times could the equation run?”": "이렇게 하면 두 반응물을 같은 기준에 놓을 수 있어요. “반응식이 몇 번 일어날 수 있을까?”",

    // Limiting and excess reactants > worked example > maths line
    "0.0200 is smaller, so <b>HCl is limiting</b> and Mg is in excess": "0.0200이 더 작으므로 <b>HCl이 한계</b>이고 Mg이 과량이에요",

    // Limiting and excess reactants > worked example > data-title attribute
    "Theoretical yield from the limiting reactant": "한계 반응물로 구하는 이론적 수득량",

    // Limiting and excess reactants > worked example > p
    "Always calculate the product from the limiting reactant.": "생성물은 항상 한계 반응물로 계산하세요.",

    // Limiting and excess reactants > worked example > data-title attribute
    "Excess left over": "남은 과량 반응물",

    // Limiting and excess reactants > worked example > p
    "Amount present minus amount that reacts.": "처음 있던 양에서 반응하는 양을 빼요.",

    // Limiting and excess reactants > worked example > maths line
    "<i>n</i>(Mg reacting) = 0.0200 mol; <i>m</i> = 0.0200 × 24.31 = 0.4862 g": "<i>n</i>(반응하는 Mg) = 0.0200 mol; <i>m</i> = 0.0200 × 24.31 = 0.4862 g",

    // Limiting and excess reactants > worked example > maths line
    "<i>m</i>(Mg left) = 3.00 − 0.4862 = <b>2.51 g</b>": "<i>m</i>(남은 Mg) = 3.00 − 0.4862 = <b>2.51 g</b>",

    // Limiting and excess reactants > worked example > p
    "HCl is limiting; 1.90 g of MgCl<sub>2</sub> at most; 2.51 g of Mg left over": "HCl이 한계 반응물; MgCl<sub>2</sub> 최대 1.90 g; Mg 2.51 g 남음",

    // Limiting and excess reactants > common mistake > p
    "Here Mg also has more moles than HCl, but that is not the reason HCl is limiting. With 0.050 mol of each, HCl would still be limiting because the equation needs twice as much HCl. Always divide by the coefficients first.": "여기서는 Mg의 몰도 HCl보다 많지만, 그 때문에 HCl이 한계인 것은 아니에요. 각각 0.050 mol이어도 반응식에는 HCl이 두 배 필요하니 HCl이 여전히 한계예요. 항상 먼저 계수로 나누세요.",

    // Limiting and excess reactants > p
    "The <dfn data-def=\"The maximum amount or mass of product that could form from the limiting reactant, assuming complete reaction and no losses.\">theoretical yield</dfn> is the maximum amount of product that the limiting reactant can give, calculated from the equation. The <dfn data-def=\"The amount or mass of product actually obtained in an experiment.\">experimental yield</dfn> is what you actually collect and weigh. They are rarely the same: see the next section.": "<dfn data-def=\"완전히 반응하고 손실이 없다고 가정할 때, 한계 반응물에서 만들어질 수 있는 생성물의 최대량 또는 최대 질량.\">이론적 수득량 <span class=\"en-term\">(theoretical yield)</span></dfn>은 한계 반응물로 얻을 수 있는 생성물의 최대량으로, 반응식에서 계산해요. <dfn data-def=\"실험에서 실제로 얻은 생성물의 양 또는 질량.\">실험적 수득량 <span class=\"en-term\">(experimental yield)</span></dfn>은 실제로 모아서 잰 양이에요. 둘이 같은 경우는 드물어요. 다음 절을 보세요.",

    // Limiting and excess reactants > data-def attribute
    "The maximum amount or mass of product that could form from the limiting reactant, assuming complete reaction and no losses.": "완전히 반응하고 손실이 없다고 가정할 때, 한계 반응물에서 만들어질 수 있는 생성물의 최대량 또는 최대 질량.",

    // Limiting and excess reactants > data-def attribute
    "The amount or mass of product actually obtained in an experiment.": "실험에서 실제로 얻은 생성물의 양 또는 질량.",

    // Limiting and excess reactants > try it > p
    "10.0 g of hydrogen and 64.0 g of oxygen react: <span class=\"chem\">2H2(g) + O2(g) -&gt; 2H2O(l)</span>. Calculate the theoretical yield of water, in g.": "수소 10.0 g과 산소 64.0 g이 반응해요: <span class=\"chem\">2H2(g) + O2(g) -&gt; 2H2O(l)</span>. 물의 이론적 수득량을 g 단위로 계산하세요.",

    // Limiting and excess reactants > try it > li
    "<i>n</i>(H<sub>2</sub>) = 10.0 ÷ 2.02 and <i>n</i>(O<sub>2</sub>) = 64.0 ÷ 32.00. Divide each by its coefficient.": "<i>n</i>(H<sub>2</sub>) = 10.0 ÷ 2.02이고 <i>n</i>(O<sub>2</sub>) = 64.0 ÷ 32.00이에요. 각각을 계수로 나누세요.",

    // Limiting and excess reactants > try it > li
    "H<sub>2</sub>: 4.950 ÷ 2 = 2.475; O<sub>2</sub>: 2.000 ÷ 1 = 2.000. The smaller one is limiting.": "H<sub>2</sub>: 4.950 ÷ 2 = 2.475; O<sub>2</sub>: 2.000 ÷ 1 = 2.000. 더 작은 쪽이 한계예요.",

    // Limiting and excess reactants > try it > maths line
    "O<sub>2</sub> is limiting. <i>n</i>(H<sub>2</sub>O) = 2.000 × 2 = 4.000 mol": "O<sub>2</sub>가 한계예요. <i>n</i>(H<sub>2</sub>O) = 2.000 × 2 = 4.000 mol",

    // Limiting and excess reactants > try it > p
    "To 3 significant figures: <strong>72.1 g</strong>. Notice that the reactant with the smaller mass, hydrogen, is the one in excess.": "유효 숫자 3자리로: <strong>72.1 g</strong>. 질량이 더 작은 반응물인 수소가 과량이라는 점에 주목하세요.",

    // Limiting and excess reactants > try it > p
    "For the same mixture, calculate the mass of the excess reactant left over at the end.": "같은 혼합물에서 마지막에 남는 과량 반응물의 질량을 계산하세요.",

    // Limiting and excess reactants > try it > li
    "Hydrogen is in excess. How many moles of H<sub>2</sub> react with 2.000 mol of O<sub>2</sub>?": "수소가 과량이에요. O<sub>2</sub> 2.000 mol과 반응하는 H<sub>2</sub>는 몇 mol일까요?",

    // Limiting and excess reactants > try it > li
    "4.000 mol of H<sub>2</sub> react. Subtract from the 4.950 mol present and convert to grams.": "H<sub>2</sub> 4.000 mol이 반응해요. 처음 있던 4.950 mol에서 빼고 그램으로 바꾸세요.",

    // Limiting and excess reactants > try it > maths line
    "<i>n</i>(H<sub>2</sub> left) = 4.9505 − 4.000 = 0.9505 mol": "<i>n</i>(남은 H<sub>2</sub>) = 4.9505 − 4.000 = 0.9505 mol",

    // Limiting and excess reactants > try it > maths line
    "<i>m</i>(H<sub>2</sub> left) = 0.9505 × 2.02 = 1.92 g": "<i>m</i>(남은 H<sub>2</sub>) = 0.9505 × 2.02 = 1.92 g",

    // Limiting and excess reactants > try it > p
    "<strong>1.92 g</strong> of hydrogen is left over.": "수소 <strong>1.92 g</strong>이 남아요.",

    // Limiting and excess reactants > exam tip (shown in English + translation) > p
    "“Identify the limiting reactant” earns no mark for the name alone. Show both amounts in moles and compare them using the mole ratio, then name it.": "“한계 반응물을 찾으시오 (identify)”라는 문제에서 이름만 쓰면 점수를 받지 못해요. 두 양을 몰로 나타내고 몰비를 이용해 비교한 다음, 이름을 쓰세요.",

    // Limiting and excess reactants > data-title attribute
    "Limiting reactant: quick check": "한계 반응물: 빠른 확인",

    // Percentage yield > data-toc attribute
    // Percentage yield > h2
    // Percentage yield > worked example > data-title attribute
    // Atom economy and green chemistry > table > th
    "Percentage yield": "수득률",

    // Percentage yield > p
    "The percentage yield compares what you got with what you could have got.": "수득률은 실제로 얻은 양을 얻을 수 있었던 최대량과 비교해요.",

    // Percentage yield > equation > maths line
    "percentage yield = <span class=\"frac\"><span>experimental yield</span><span>theoretical yield</span></span> × 100": "수득률 = <span class=\"frac\"><span>실험적 수득량</span><span>이론적 수득량</span></span> × 100",

    // Percentage yield > equation > dt
    "experimental yield": "실험적 수득량",

    // Percentage yield > equation > dd
    "amount or mass actually obtained <span class=\"unit\">g</span> or <span class=\"unit\">mol</span>": "실제로 얻은 양 또는 질량 <span class=\"unit\">g</span> 또는 <span class=\"unit\">mol</span>",

    // Percentage yield > equation > dt
    "theoretical yield": "이론적 수득량",

    // Percentage yield > equation > dd
    "maximum from the limiting reactant, in the same unit": "한계 반응물에서 구한 최댓값, 같은 단위",

    // Percentage yield > key idea > p
    "This equation is not printed in the data booklet, so learn it. Both yields must be in the same unit: both in grams or both in moles.": "이 식은 데이터 부클릿에 실려 있지 않으니 외워 두세요. 두 수득량은 단위가 같아야 해요. 둘 다 그램이거나 둘 다 몰이어야 해요.",

    // Percentage yield > h3
    "Why the yield is less than 100 %": "수득률이 100 %보다 작은 까닭",

    // Percentage yield > li
    "The reaction does not go to completion, for example because it is reversible (Reactivity 2.3) or too slow.": "반응이 끝까지 진행되지 않아요. 예를 들어 가역 반응이거나(Reactivity 2.3) 너무 느려요.",

    // Percentage yield > li
    "Side reactions make other products from the same reactants.": "부반응이 같은 반응물에서 다른 생성물을 만들어요.",

    // Percentage yield > li
    "Product is lost during transfer, filtration or purification, for example left on the filter paper or dissolved in the washings.": "옮기거나 거르거나 정제하는 동안 생성물을 잃어요. 예를 들어 거름종이에 남거나 씻은 액에 녹아 버려요.",

    // Percentage yield > p
    "A yield above 100 % does not mean extra product was made. It means the product weighed is not pure: it is still wet with solvent, or it contains an impurity such as unreacted solid.": "수득률이 100 %를 넘는다고 해서 생성물이 더 만들어졌다는 뜻은 아니에요. 잰 생성물이 순수하지 않다는 뜻이에요. 용매로 아직 젖어 있거나, 반응하지 않은 고체 같은 불순물이 들어 있는 거예요.",

    // Percentage yield > worked example > h3
    "Yield of a preparation": "합성 실험의 수득률",

    // Percentage yield > worked example > p
    "4.00 g of copper(II) oxide is reacted with excess sulfuric acid. The solution is crystallized and 10.2 g of hydrated copper(II) sulfate, <span class=\"chem\">CuSO4.5H2O</span>, is collected. Each mole of CuO gives one mole of the hydrated salt. Calculate the percentage yield.": "산화 구리(II) 4.00 g을 과량의 황산과 반응시켜요. 용액을 결정화해 수화된 황산 구리(II) <span class=\"chem\">CuSO4.5H2O</span> 10.2 g을 얻었어요. CuO 1 mol에서 수화된 염 1 mol이 생겨요. 수득률을 계산하세요.",

    // Percentage yield > worked example > data-title attribute
    "Moles of the limiting reactant": "한계 반응물의 몰",

    // Percentage yield > worked example > p
    "The acid is in excess, so CuO is limiting.": "산이 과량이므로 CuO가 한계예요.",

    // Percentage yield > worked example > data-title attribute
    "Theoretical yield": "이론적 수득량",

    // Percentage yield > worked example > p
    "1 : 1 ratio. Include the water of crystallization in the molar mass, because that is what you weigh.": "1 : 1의 비예요. 저울에 올려 재는 것이 결정수를 포함한 물질이니, 몰 질량에도 결정수를 포함하세요.",

    // Percentage yield > worked example > maths line
    "theoretical yield = 0.050283 × 249.72 = 12.557 g": "이론적 수득량 = 0.050283 × 249.72 = 12.557 g",

    // Percentage yield > worked example > maths line
    "percentage yield = 10.2 ÷ 12.557 × 100 = 81.23 %": "수득률 = 10.2 ÷ 12.557 × 100 = 81.23 %",

    // Percentage yield > worked example > maths line
    "percentage yield = <b>81.2 %</b>": "수득률 = <b>81.2 %</b>",

    // Percentage yield > aria-label attribute
    "Stacked bar. The theoretical yield of copper sulfate pentahydrate is 12.557 g. 10.2 g was collected, which is 81.2 percent, and 2.36 g was not collected.": "쌓은 막대. 황산 구리 오수화물의 이론적 수득량은 12.557 g이다. 10.2 g을 얻었으며 이는 81.2 퍼센트이고, 2.36 g은 얻지 못했다.",

    // Percentage yield > figure label
    "theoretical yield 12.557 g": "이론적 수득량 12.557 g",

    // Percentage yield > figure label
    "collected 10.2 g": "얻은 양 10.2 g",

    // Percentage yield > figure label
    "not collected": "얻지 못함",

    // Percentage yield > figure label
    "percentage yield = 81.2 %": "수득률 = 81.2 %",

    // Percentage yield > figure label
    "Where the missing 2.36 g can go:": "사라진 2.36 g의 행방:",

    // Percentage yield > figure label
    "• reaction incomplete or reversible": "• 반응이 불완전하거나 가역적",

    // Percentage yield > figure label
    "• side reactions make other products": "• 부반응으로 다른 생성물 생성",

    // Percentage yield > figure label
    "• lost on filter paper, in washings, in transfers": "• 거름종이, 씻은 액, 옮기는 과정에서 손실",

    // Percentage yield > figcaption
    "The 81.2 % worked example as one bar. The yield is the filled part divided by the whole bar, so it can only exceed 100 % if the product is impure.": "81.2 %의 예제를 막대 하나로 나타냈어요. 수득률은 색칠한 부분을 전체 막대로 나눈 값이어서, 생성물이 순수하지 않을 때만 100 %를 넘을 수 있어요.",

    // Percentage yield > common mistake > p
    "Dividing the theoretical yield by the experimental yield gives a value above 100 % for a normal experiment. Check: the experimental yield goes on top, and the answer is normally below 100 %.": "이론적 수득량을 실험적 수득량으로 나누면, 보통의 실험에서는 100 %가 넘는 값이 나와요. 이렇게 하면 안 돼요. 위에 오는 것은 실험적 수득량이고, 답은 보통 100 %보다 작아요.",

    // Percentage yield > h3
    "Working backwards": "거꾸로 계산하기",

    // Percentage yield > p
    "Industry and exam questions often reverse the problem: “how much reactant do I need to make a given mass of product, if the yield is only 85 %?” First find the theoretical yield you must aim for: theoretical = wanted ÷ (percentage yield ÷ 100). It is bigger than what you want. Then work back to the reactant.": "산업 현장과 시험 문제는 문제를 거꾸로 내기도 해요. “수득률이 85 %뿐이라면, 일정한 질량의 생성물을 만들려면 반응물이 얼마나 필요할까?” 먼저 목표로 삼아야 하는 이론적 수득량을 구하세요. 이론적 수득량 = 원하는 양 ÷ (수득률 ÷ 100)이에요. 원하는 양보다 커요. 그다음 반응물까지 거꾸로 계산해요.",

    // Percentage yield > try it > p
    "Calcium oxide is made by heating calcium carbonate: <span class=\"chem\">CaCO3(s) -&gt; CaO(s) + CO2(g)</span>. The percentage yield is 85.0 %. Calculate the mass of calcium carbonate needed to obtain 5.00 g of calcium oxide.": "산화 칼슘은 탄산 칼슘을 가열해 만들어요: <span class=\"chem\">CaCO3(s) -&gt; CaO(s) + CO2(g)</span>. 수득률은 85.0 %예요. 산화 칼슘 5.00 g을 얻는 데 필요한 탄산 칼슘의 질량을 계산하세요.",

    // Percentage yield > try it > li
    "The theoretical yield must be larger than 5.00 g: 5.00 ÷ 0.850.": "이론적 수득량은 5.00 g보다 커야 해요: 5.00 ÷ 0.850.",

    // Percentage yield > try it > li
    "Convert that mass of CaO (56.08 g mol<sup>−1</sup>) to moles, use the 1 : 1 ratio, then multiply by 100.09 g mol<sup>−1</sup>.": "그 CaO의 질량(56.08 g mol<sup>−1</sup>)을 몰로 바꾸고, 1 : 1의 비를 쓰고, 100.09 g mol<sup>−1</sup>를 곱하세요.",

    // Percentage yield > try it > maths line
    "theoretical yield of CaO = 5.00 ÷ 0.850 = 5.8824 g": "CaO의 이론적 수득량 = 5.00 ÷ 0.850 = 5.8824 g",

    // Percentage yield > try it > p
    "To 3 significant figures: <strong>10.5 g</strong>.": "유효 숫자 3자리로: <strong>10.5 g</strong>.",

    // Percentage yield > try it > p
    "A product is made in two steps. Step 1 has a yield of 70.0 % and step 2 has a yield of 85.0 %. Calculate the overall percentage yield.": "어떤 생성물을 두 단계로 만들어요. 1단계의 수득률은 70.0 %, 2단계의 수득률은 85.0 %예요. 전체 수득률을 계산하세요.",

    // Percentage yield > try it > li
    "Step 2 only gets 70.0 % of the material to start with. It then keeps 85.0 % of that.": "2단계는 처음에 물질의 70.0 %만 받아요. 그중 85.0 %를 얻어요.",

    // Percentage yield > try it > li
    "Multiply the yields as decimals: 0.700 × 0.850.": "수득률을 소수로 바꿔 곱하세요: 0.700 × 0.850.",

    // Percentage yield > try it > maths line
    "overall yield = 0.700 × 0.850 × 100 = 59.5 %": "전체 수득률 = 0.700 × 0.850 × 100 = 59.5 %",

    // Percentage yield > try it > p
    "<strong>59.5 %</strong>. Yields of steps multiply, so long syntheses lose a lot of material.": "<strong>59.5 %</strong>. 단계별 수득률은 곱해지므로, 긴 합성 과정에서는 많은 물질을 잃어요.",

    // Percentage yield > aria-label attribute
    "Bars of material remaining through a two-step synthesis. 100 percent at the start, 70.0 percent after step 1, 59.5 percent after step 2.": "2단계 합성에서 남은 물질의 양을 나타낸 막대. 처음 100 퍼센트, 1단계 후 70.0 퍼센트, 2단계 후 59.5 퍼센트.",

    // Percentage yield > figure label
    "start: theoretical yield": "처음: 이론적 수득량",

    // Percentage yield > figure label
    "step 1 keeps 70.0 %: × 0.700": "1단계에서 70.0 % 유지: × 0.700",

    // Percentage yield > figure label
    "after step 1": "1단계 후",

    // Percentage yield > figure label
    "step 2 keeps 85.0 % of that: × 0.850": "2단계에서 그중 85.0 % 유지: × 0.850",

    // Percentage yield > figure label
    "after step 2 (overall)": "2단계 후(전체)",

    // Percentage yield > figcaption
    "Yields of successive steps multiply: 0.700 × 0.850 = 0.595. Each step starts from what the last step delivered, so the bars shrink faster than the individual yields suggest.": "연속된 단계의 수득률은 곱해져요. 0.700 × 0.850 = 0.595. 각 단계는 앞 단계가 내놓은 양에서 시작하므로, 막대는 개별 수득률에서 짐작하는 것보다 더 빨리 줄어요.",

    // Percentage yield > exam tip (shown in English + translation) > p
    "“Suggest why the yield is less than 100 %” wants a reason that fits the method described: name the step where product is lost or the reason the reaction is incomplete. A general phrase such as “human error” earns nothing.": "“수득률이 100 %보다 작은 이유를 제안하시오 (suggest)”는 설명된 실험 방법에 맞는 이유를 요구해요. 생성물이 손실되는 단계나 반응이 불완전한 이유를 구체적으로 쓰세요. “사람의 실수” 같은 일반적인 말은 점수를 받지 못해요.",

    // Percentage yield > data-title attribute
    "Percentage yield: quick check": "수득률: 빠른 확인",

    // Atom economy and green chemistry > data-toc attribute
    // Atom economy and green chemistry > table > th
    "Atom economy": "원자 경제성",

    // Atom economy and green chemistry > h2
    "Atom economy and green chemistry": "원자 경제성과 녹색 화학",

    // Atom economy and green chemistry > p
    "A reaction can have a 100 % yield and still make a lot of waste. In <span class=\"chem\">CaCO3 -&gt; CaO + CO2</span>, even a perfect yield of lime releases 44 g of carbon dioxide for every 56 g of calcium oxide. <dfn data-def=\"The molar mass of the desired product divided by the total molar mass of all reactants in the balanced equation, as a percentage. It measures how much of the reactant mass ends up in the desired product.\">Atom economy</dfn> measures this: what percentage of the mass of the reactants ends up in the product you want.": "수득률이 100 %여도 폐기물이 많이 생기는 반응이 있어요. <span class=\"chem\">CaCO3 -&gt; CaO + CO2</span>에서는 석회를 완벽한 수득률로 얻어도 산화 칼슘 56 g마다 이산화 탄소 44 g이 나와요. <dfn data-def=\"원하는 생성물의 몰 질량을 균형 맞춘 반응식에 있는 모든 반응물의 몰 질량의 합으로 나눈 값을 백분율로 나타낸 것. 반응물 질량 중 얼마가 원하는 생성물이 되는지를 나타낸다.\">원자 경제성 <span class=\"en-term\">(atom economy)</span></dfn>은 이것을 재요. 반응물 질량 중 몇 퍼센트가 내가 원하는 생성물이 되느냐예요.",

    // Atom economy and green chemistry > data-def attribute
    "The molar mass of the desired product divided by the total molar mass of all reactants in the balanced equation, as a percentage. It measures how much of the reactant mass ends up in the desired product.": "원하는 생성물의 몰 질량을 균형 맞춘 반응식에 있는 모든 반응물의 몰 질량의 합으로 나눈 값을 백분율로 나타낸 것. 반응물 질량 중 얼마가 원하는 생성물이 되는지를 나타낸다.",

    // Atom economy and green chemistry > equation > maths line
    "% atom economy = <span class=\"frac\"><span>molar mass of desired product</span><span>molar mass of all reactants</span></span> × 100": "원자 경제성 % = <span class=\"frac\"><span>원하는 생성물의 몰 질량</span><span>모든 반응물의 몰 질량</span></span> × 100",

    // Atom economy and green chemistry > equation > dt
    "desired product": "원하는 생성물",

    // Atom economy and green chemistry > equation > dd
    "coefficient × <i>M</i> of the product you want <span class=\"unit\">g mol-1</span>": "원하는 생성물의 계수 × <i>M</i> <span class=\"unit\">g mol-1</span>",

    // Atom economy and green chemistry > equation > dt
    "all reactants": "모든 반응물",

    // Atom economy and green chemistry > equation > dd
    "sum of coefficient × <i>M</i> for every reactant in the balanced equation <span class=\"unit\">g mol-1</span>": "균형 맞춘 반응식의 모든 반응물에 대한 계수 × <i>M</i>의 합 <span class=\"unit\">g mol-1</span>",

    // Atom economy and green chemistry > data booklet note > p
    "The atom economy equation is given in the data booklet. Percentage yield is not.": "원자 경제성 식은 데이터 부클릿에 있어요. 수득률 식은 없어요.",

    // Atom economy and green chemistry > p
    "Atom economy is a key idea of <dfn data-def=\"Designing chemical products and processes that reduce or remove the use and production of hazardous substances and waste.\">green chemistry</dfn>. The higher the atom economy, the less of the reactant atoms end up as by-products, so there is less waste to treat or dispose of, and fewer raw materials are used. <strong>Addition reactions</strong>, including addition polymerization (<a href=\"s2-4.html\">Structure 2.4</a>), have an atom economy of 100 %: there is only one product.": "원자 경제성은 <dfn data-def=\"위험한 물질과 폐기물의 사용과 생성을 줄이거나 없애도록 화학 제품과 공정을 설계하는 것.\">녹색 화학 <span class=\"en-term\">(green chemistry)</span></dfn>의 핵심 개념이에요. 원자 경제성이 높을수록 반응물 원자가 부산물이 되는 몫이 적어서, 처리하거나 버려야 할 폐기물이 적고 원료도 덜 써요. 첨가 중합(<a href=\"s2-4.html\">Structure 2.4</a>)을 포함한 <strong>첨가 반응</strong>은 원자 경제성이 100 %예요. 생성물이 하나뿐이기 때문이에요.",

    // Atom economy and green chemistry > data-def attribute
    "Designing chemical products and processes that reduce or remove the use and production of hazardous substances and waste.": "위험한 물질과 폐기물의 사용과 생성을 줄이거나 없애도록 화학 제품과 공정을 설계하는 것.",

    // Atom economy and green chemistry > aria-label attribute
    "Comparison of percentage yield and atom economy. Heating calcium carbonate at 100 percent yield still has an atom economy of 56.0 percent, since 44.0 percent of the reactant mass is carbon dioxide. Hydration of ethene to ethanol has an atom economy of 100 percent even if the yield is only 70 percent.": "수득률과 원자 경제성의 비교. 탄산 칼슘을 가열하는 반응은 수득률이 100 퍼센트여도 원자 경제성이 56.0 퍼센트이다. 반응물 질량의 44.0 퍼센트가 이산화 탄소이기 때문이다. ethene에 물을 첨가해 ethanol을 만드는 반응은 수득률이 70 퍼센트뿐이어도 원자 경제성이 100 퍼센트이다.",

    // Atom economy and green chemistry > figure label
    "CaCO₃ → CaO + CO₂": "CaCO₃ → CaO + CO₂",

    // Atom economy and green chemistry > figure label
    "percentage yield (all possible CaO collected)": "수득률(가능한 CaO를 모두 얻음)",

    // Atom economy and green chemistry > figure label
    "atom economy": "원자 경제성",

    // Atom economy and green chemistry > figure label
    "CaO 56.0 %": "CaO 56.0 %",

    // Atom economy and green chemistry > figure label
    "CO₂ 44.0 %": "CO₂ 44.0 %",

    // Atom economy and green chemistry > figure label
    "C₂H₄ + H₂O → C₂H₅OH": "C₂H₄ + H₂O → C₂H₅OH",

    // Atom economy and green chemistry > figure label
    "percentage yield (example: 70 % collected)": "수득률(예: 70 % 얻음)",

    // Atom economy and green chemistry > figure label
    "C₂H₅OH 100 %": "C₂H₅OH 100 %",

    // Atom economy and green chemistry > figure label
    "Yield and atom economy are independent.": "수득률과 원자 경제성은 서로 독립이에요.",

    // Atom economy and green chemistry > figcaption
    "Yield measures how much of the possible product you collect. Atom economy measures how much of the reactant mass could ever end up in the wanted product, and is fixed by the balanced equation (56.08 ÷ 100.09 = 56.0 % for CaO; 46.08 ÷ 46.08 = 100 % for ethanol from ethene). A good route needs both a high yield and a high atom economy.": "수득률은 가능한 생성물 중 얼마를 얻었는지를 재요. 원자 경제성은 반응물 질량 중 얼마가 원하는 생성물이 될 수 있는지를 재고, 균형 맞춘 반응식으로 정해져요(CaO는 56.08 ÷ 100.09 = 56.0 %; ethene에서 ethanol을 만들면 46.08 ÷ 46.08 = 100 %). 좋은 합성 경로는 수득률도 높고 원자 경제성도 높아야 해요.",

    // Atom economy and green chemistry > worked example > h3
    "Atom economy of steam reforming": "수증기 개질의 원자 경제성",

    // Atom economy and green chemistry > worked example > p
    "Hydrogen is made from methane: <span class=\"chem\">CH4(g) + H2O(g) -&gt; CO(g) + 3H2(g)</span>. Calculate the atom economy for hydrogen.": "수소는 methane으로 만들어요: <span class=\"chem\">CH4(g) + H2O(g) -&gt; CO(g) + 3H2(g)</span>. 수소의 원자 경제성을 계산하세요.",

    // Atom economy and green chemistry > worked example > data-title attribute
    "Desired product, with its coefficient": "원하는 생성물과 그 계수",

    // Atom economy and green chemistry > worked example > p
    "Three moles of hydrogen form per mole of equation.": "반응식 1몫당 수소 3 mol이 생겨요.",

    // Atom economy and green chemistry > worked example > data-title attribute
    "All the reactants, with coefficients": "모든 반응물과 그 계수",

    // Atom economy and green chemistry > worked example > data-title attribute
    "Divide and multiply by 100": "나누고 100을 곱하기",

    // Atom economy and green chemistry > worked example > maths line
    "atom economy = 6.06 ÷ 34.07 × 100 = 17.787 %": "원자 경제성 = 6.06 ÷ 34.07 × 100 = 17.787 %",

    // Atom economy and green chemistry > worked example > maths line
    "atom economy = <b>17.8 %</b>": "원자 경제성 = <b>17.8 %</b>",

    // Atom economy and green chemistry > worked example > p
    "17.8 %. Most of the mass ends up as carbon monoxide, which can still be used in a further step.": "17.8 %. 질량 대부분은 일산화 탄소가 되지만, 이것은 다음 단계에서 쓸 수 있어요.",

    // Atom economy and green chemistry > widget > data-title attribute
    "Compare two routes": "두 경로 비교",

    // Atom economy and green chemistry > widget > figcaption
    "Choose a product to compare two ways of making it, or type your own balanced equation and choose the desired product. The bar shows how the reactant mass is shared between the desired product (filled part) and the other products (empty part). The working uses molar masses from the data booklet.": "생성물을 하나 고르면 그것을 만드는 두 가지 방법을 비교해요. 직접 균형 맞춘 반응식을 입력하고 원하는 생성물을 고를 수도 있어요. 막대는 반응물 질량이 원하는 생성물(색칠한 부분)과 다른 생성물(빈 부분)에 어떻게 나뉘는지 보여 줘요. 풀이 과정에는 데이터 부클릿의 몰 질량을 써요.",

    // Atom economy and green chemistry > common mistake > p
    "Three slips: forgetting the coefficients (in <span class=\"chem\">2C2H5OH</span> the product mass is 2 × 46.08), putting the desired product in the denominator, and using the masses actually weighed out in an experiment. Atom economy comes from the balanced equation only.": "실수가 세 가지 있어요. 계수를 잊는 것(<span class=\"chem\">2C2H5OH</span>에서 생성물의 질량은 2 × 46.08이에요), 원하는 생성물을 분모에 넣는 것, 그리고 실험에서 실제로 단 질량을 쓰는 것이에요. 원자 경제성은 균형 맞춘 반응식만으로 구해요.",

    // Atom economy and green chemistry > table > caption
    "Percentage yield and atom economy are different measures": "수득률과 원자 경제성은 서로 다른 척도예요",

    // Atom economy and green chemistry > table > th
    "Compares": "비교하는 것",

    // Atom economy and green chemistry > table > td
    "product obtained with the maximum possible": "얻은 생성물과 가능한 최대량",

    // Atom economy and green chemistry > table > td
    "mass of desired product with mass of all reactants": "원하는 생성물의 질량과 모든 반응물의 질량",

    // Atom economy and green chemistry > table > th
    "Needs": "필요한 것",

    // Atom economy and green chemistry > table > td
    "an experiment (a measured mass)": "실험(측정한 질량)",

    // Atom economy and green chemistry > table > td
    "only the balanced equation": "균형 맞춘 반응식뿐",

    // Atom economy and green chemistry > table > th
    "Tells you": "알려 주는 것",

    // Atom economy and green chemistry > table > td
    "how well the reaction and method worked": "반응과 실험 방법이 얼마나 잘 작동했는지",

    // Atom economy and green chemistry > table > td
    "how much waste the reaction makes even if it works perfectly": "반응이 완벽하게 일어나더라도 폐기물이 얼마나 생기는지",

    // Atom economy and green chemistry > table > th
    "Improved by": "개선하는 방법",

    // Atom economy and green chemistry > table > td
    "better technique, conditions, less loss": "더 나은 기술과 조건, 적은 손실",

    // Atom economy and green chemistry > table > td
    "choosing a different reaction": "다른 반응을 고르기",

    // Atom economy and green chemistry > try it > p
    "Ethene can be made by dehydrating ethanol: <span class=\"chem\">C2H5OH(g) -&gt; C2H4(g) + H2O(g)</span>. Calculate the atom economy for ethene.": "ethanol을 탈수하면 ethene을 만들 수 있어요: <span class=\"chem\">C2H5OH(g) -&gt; C2H4(g) + H2O(g)</span>. ethene의 원자 경제성을 계산하세요.",

    // Atom economy and green chemistry > try it > li
    "<i>M</i>(C<sub>2</sub>H<sub>4</sub>) = 28.06 g mol<sup>−1</sup> and <i>M</i>(C<sub>2</sub>H<sub>5</sub>OH) = 46.08 g mol<sup>−1</sup>.": "<i>M</i>(C<sub>2</sub>H<sub>4</sub>) = 28.06 g mol<sup>−1</sup>이고 <i>M</i>(C<sub>2</sub>H<sub>5</sub>OH) = 46.08 g mol<sup>−1</sup>이에요.",

    // Atom economy and green chemistry > try it > li
    "There is only one reactant, so the denominator is 46.08.": "반응물이 하나뿐이므로 분모는 46.08이에요.",

    // Atom economy and green chemistry > try it > maths line
    "atom economy = 28.06 ÷ 46.08 × 100 = 60.894 %": "원자 경제성 = 28.06 ÷ 46.08 × 100 = 60.894 %",

    // Atom economy and green chemistry > try it > p
    "To 3 significant figures: <strong>60.9 %</strong>.": "유효 숫자 3자리로: <strong>60.9 %</strong>.",

    // Atom economy and green chemistry > not needed for IB > p
    "The twelve principles of green chemistry and other green metrics, such as the E-factor, are not required. Atom economy is the only quantitative green measure in the guide.": "녹색 화학의 12가지 원칙과 E-인자 같은 다른 녹색 지표는 필요하지 않아요. 교수요목에서 정량적인 녹색 척도는 원자 경제성뿐이에요.",

    // Atom economy and green chemistry > data-title attribute
    "Atom economy: quick check": "원자 경제성: 빠른 확인",

    // Where this topic stops > data-toc attribute
    "What is not in 2.1": "2.1에 없는 내용",

    // Where this topic stops > h2
    "Where this topic stops": "이 단원이 다루지 않는 내용",

    // Where this topic stops > table > caption
    "In, elsewhere, or not needed": "여기에 있는 내용, 다른 곳에 있는 내용, 필요 없는 내용",

    // Where this topic stops > table > th
    "Idea": "개념",

    // Where this topic stops > table > th
    // widget string (assets/js/widgets-r2-1.js)
    "Status": "위치",

    // Where this topic stops > table > th
    "Balancing, mole ratios, limiting reactant, yields, atom economy": "반응식 맞추기, 몰비, 한계 반응물, 수득률, 원자 경제성",

    // Where this topic stops > table > td
    "In this topic (2.1.1–2.1.5)": "이 단원(2.1.1–2.1.5)",

    // Where this topic stops > table > th
    "<i>n</i> = <i>m</i>/<i>M</i>, <i>n</i> = <i>CV</i>, Avogadro’s law, empirical formulas": "<i>n</i> = <i>m</i>/<i>M</i>, <i>n</i> = <i>CV</i>, 아보가드로 법칙, 실험식",

    // Where this topic stops > table > td
    "Structure 1.4": "Structure 1.4",

    // Where this topic stops > table > th
    "Molar volume at STP, <i>PV</i> = <i>nRT</i>": "STP에서의 몰 부피, <i>PV</i> = <i>nRT</i>",

    // Where this topic stops > table > td
    "Structure 1.5": "Structure 1.5",

    // Where this topic stops > table > th
    "Acid–base theory, indicators, pH curves": "산-염기 이론, 지시약, pH 곡선",

    // Where this topic stops > table > td
    "Reactivity 3.1": "Reactivity 3.1",

    // Where this topic stops > table > th
    "Redox titrations and half-equations": "산화·환원 적정과 반쪽 반응식",

    // Where this topic stops > table > td
    "Reactivity 3.2": "Reactivity 3.2",

    // Where this topic stops > table > th
    "Yield of reversible reactions at equilibrium": "평형에 있는 가역 반응의 수득률",

    // Where this topic stops > table > td
    "Reactivity 2.3": "Reactivity 2.3",

    // Where this topic stops > table > th
    "Back titration, ppm, E-factor, the twelve green-chemistry principles": "역적정, ppm, E-인자, 녹색 화학의 12가지 원칙",

    // Where this topic stops > table > td
    "Not named in the IB guide": "IB 교수요목에 명시되지 않음",

    // Linking it up > data-toc attribute
    // Linking it up > h2
    "Linking it up": "연결하기",

    // Linking it up > p
    "Some connections between this topic and others in the course, answered briefly.": "이 단원과 이 과정의 다른 단원 사이의 연결을 짧게 답해 봐요.",

    // Linking it up > h3
    "How does the law of conservation of mass underlie balancing equations?": "질량 보존 법칙은 반응식 맞추기의 바탕이 어떻게 될까요?",

    // Linking it up > p
    "Atoms are not created or destroyed in a chemical reaction, only rearranged. Balancing makes the number of atoms of each element the same on both sides, and because the same atoms have the same total mass, the total mass of reactants equals the total mass of products. The balancer widget shows this: when the atoms balance, the molar masses on each side add up to the same value.": "화학 반응에서 원자는 새로 생기거나 사라지지 않고 재배열될 뿐이에요. 반응식을 맞추면 양쪽에서 각 원소의 원자 수가 같아져요. 같은 원자는 전체 질량도 같으므로 반응물의 전체 질량이 생성물의 전체 질량과 같아요. 반응식 맞추기 도구에서 이것을 볼 수 있어요. 원자 수가 맞으면 양쪽의 몰 질량 합이 같은 값이 돼요.",

    // Linking it up > h3
    "How can titrations be used to find an unknown concentration?": "적정으로 모르는 농도를 어떻게 구할 수 있을까요?",

    // Linking it up > p
    "If you know the concentration and volume of one solution, you know its amount in moles. The titration tells you when the second solution has been added in exactly the mole ratio of the equation, so the equation gives the amount of the second substance. Dividing by its volume gives its concentration. The same logic works for acid–base (Reactivity 3.1) and redox (Reactivity 3.2) titrations.": "한 용액의 농도와 부피를 알면 그 용액의 몰을 알 수 있어요. 적정은 두 번째 용액이 반응식의 몰비대로 정확히 들어간 때를 알려 줘요. 그러면 반응식에서 두 번째 물질의 양을 알 수 있어요. 이것을 그 부피로 나누면 농도가 나와요. 같은 논리가 산-염기 적정(Reactivity 3.1)과 산화·환원 적정(Reactivity 3.2)에도 통해요.",

    // Linking it up > h3
    "Why do experimental yields fall short of, or sometimes exceed, the theoretical yield?": "실험적 수득량이 이론적 수득량에 못 미치거나 때로는 넘는 까닭은 무엇일까요?",

    // Linking it up > p
    "They fall short because reactions may be incomplete or reversible, side reactions use up reactants, and product is lost in transfers and purification. A measured yield above 100 % shows the product was impure, usually still wet or mixed with unreacted solid. These are systematic errors, so repeating the experiment does not remove them.": "반응이 불완전하거나 가역적일 수 있고, 부반응이 반응물을 소모하고, 옮기고 정제하는 동안 생성물을 잃기 때문에 못 미쳐요. 잰 수득률이 100 %를 넘으면 생성물이 순수하지 않다는 뜻이에요. 보통 아직 젖어 있거나 반응하지 않은 고체가 섞여 있어요. 이런 것은 계통 오차여서, 실험을 반복해도 없어지지 않아요.",

    // Linking it up > h3
    "Why is the atom economy of addition polymerization 100 %?": "첨가 중합의 원자 경제성이 100 %인 까닭은 무엇일까요?",

    // Linking it up > p
    "All the monomer molecules join together into one product, the polymer, and nothing else is formed. So the mass of the desired product equals the mass of all the reactants (Structure 2.4). The same is true of any addition reaction, which is why addition routes score highly in green chemistry, while substitution and elimination always make a second product.": "모든 단위체 분자가 하나로 결합해 생성물인 중합체가 되고, 다른 것은 생기지 않아요. 그래서 원하는 생성물의 질량이 모든 반응물의 질량과 같아요(Structure 2.4). 모든 첨가 반응이 마찬가지여서, 첨가 반응 경로가 녹색 화학에서 높은 점수를 받아요. 반면 치환 반응과 제거 반응은 항상 두 번째 생성물이 생겨요.",

    // Exam-style practice > data-toc attribute
    // Exam-style practice > h2
    "Exam-style practice": "시험형 연습",

    // Exam-style practice > p
    "Work through the three levels in order. Write every calculation on paper with units before you type an answer. Each set draws questions you have not yet answered correctly first.": "세 단계를 순서대로 풀어 보세요. 답을 입력하기 전에 모든 계산을 단위와 함께 종이에 쓰세요. 각 세트에서는 아직 맞히지 못한 문제가 먼저 나와요.",

    // Exam-style practice > h3
    "Foundation: one idea at a time": "기초: 한 번에 한 가지 개념씩",

    // Exam-style practice > data-title attribute
    "2.1 foundation": "2.1 기초",

    // Exam-style practice > h3
    "Exam standard": "시험 수준",

    // Exam-style practice > data-title attribute
    "2.1 exam standard": "2.1 시험 수준",

    // Exam-style practice > h3
    "Challenge: level 7 stretch": "도전: 7등급을 향한 심화",

    // Exam-style practice > data-title attribute
    "2.1 challenge": "2.1 도전",

    // widget string (assets/js/widgets-r2-1.js)
    "Reaction": "반응",

    // widget string (assets/js/widgets-r2-1.js)
    "Set all to 1": "모두 1로 맞추기",

    // widget string (assets/js/widgets-r2-1.js)
    "Show a balanced version": "균형 맞춘 반응식 보기",

    // widget string (assets/js/widgets-r2-1.js)
    "Equation with a coefficient control in front of each formula": "화학식마다 앞에 계수 조절 버튼이 있는 반응식",

    // widget string (assets/js/widgets-r2-1.js)
    "Mass of reactants": "반응물의 질량",

    // widget string (assets/js/widgets-r2-1.js)
    "Mass of products": "생성물의 질량",

    // widget string (assets/js/widgets-r2-1.js)
    "Decrease the coefficient of {f}": "{f}의 계수 줄이기",

    // widget string (assets/js/widgets-r2-1.js)
    "Increase the coefficient of {f}": "{f}의 계수 늘리기",

    // widget string (assets/js/widgets-r2-1.js)
    "Atoms of each element on each side": "양쪽에서 각 원소의 원자 수",

    // widget string (assets/js/widgets-r2-1.js)
    "Element": "원소",

    // widget string (assets/js/widgets-r2-1.js)
    "Left": "왼쪽",

    // widget string (assets/js/widgets-r2-1.js)
    "Right": "오른쪽",

    // widget string (assets/js/widgets-r2-1.js)
    "Equal?": "같은가?",

    // widget string (assets/js/widgets-r2-1.js)
    "{el}: {a} on the left, {b} on the right": "{el}: 왼쪽 {a}, 오른쪽 {b}",

    // widget string (assets/js/widgets-r2-1.js)
    "yes": "예",

    // widget string (assets/js/widgets-r2-1.js)
    "no": "아니요",

    // widget string (assets/js/widgets-r2-1.js)
    "Not balanced yet. {list}.": "아직 맞지 않아요. {list}.",

    // widget string (assets/js/widgets-r2-1.js)
    "Change only the coefficients, the big numbers in front. The subscripts are fixed by the formula of each substance. Balance elements that appear in only one formula on each side first, and leave an element that appears on its own (such as O<sub>2</sub>) until last.": "앞에 있는 큰 수인 계수만 바꾸세요. 아래 첨자는 각 물질의 화학식으로 정해져요. 양쪽에서 각각 한 화학식에만 나오는 원소를 먼저 맞추고, 홑원소 물질로 나오는 원소(O<sub>2</sub> 등)는 마지막에 맞추세요.",

    // widget string (assets/js/widgets-r2-1.js)
    "Balanced, but not in the lowest whole-number ratio. Divide every coefficient by {g}.": "맞지만 가장 간단한 정수비가 아니에요. 모든 계수를 {g}로 나누세요.",

    // widget string (assets/js/widgets-r2-1.js)
    "Atoms are conserved, so the equation is balanced. IB answers use the smallest whole numbers, so simplify it.": "원자가 보존되므로 반응식이 맞아요. IB 답안은 가장 작은 정수를 쓰므로 간단히 만드세요.",

    // widget string (assets/js/widgets-r2-1.js)
    "Balanced. Every element has the same number of atoms on both sides.": "맞아요. 모든 원소의 원자 수가 양쪽에서 같아요.",

    // widget string (assets/js/widgets-r2-1.js)
    "Balanced equation: {eq}. The coefficients give the mole ratio of the reaction.": "균형 맞춘 반응식: {eq}. 계수는 반응의 몰비를 나타내요.",

    // widget string (assets/js/widgets-r2-1.js)
    "Mass": "질량",

    // widget string (assets/js/widgets-r2-1.js)
    "Gas volume at STP": "STP에서의 기체 부피",

    // widget string (assets/js/widgets-r2-1.js)
    "Solution (concentration and volume)": "용액(농도와 부피)",

    // widget string (assets/js/widgets-r2-1.js)
    "Amount (mol)": "양(mol)",

    // widget string (assets/js/widgets-r2-1.js)
    "Mass (g)": "질량(g)",

    // widget string (assets/js/widgets-r2-1.js)
    "Gas volume at STP (dm³)": "STP에서의 기체 부피(dm³)",

    // widget string (assets/js/widgets-r2-1.js)
    "Volume of a solution of known concentration": "농도를 아는 용액의 부피",

    // widget string (assets/js/widgets-r2-1.js)
    "Concentration of a known volume of solution": "부피를 아는 용액의 농도",

    // widget string (assets/js/widgets-r2-1.js)
    "Given substance": "주어진 물질",

    // widget string (assets/js/widgets-r2-1.js)
    "Given as": "주어진 형태",

    // widget string (assets/js/widgets-r2-1.js)
    "Volume of solution / cm<sup>3</sup>": "용액의 부피 / cm<sup>3</sup>",

    // widget string (assets/js/widgets-r2-1.js)
    "Wanted substance": "구하려는 물질",

    // widget string (assets/js/widgets-r2-1.js)
    "Find": "구하는 것",

    // widget string (assets/js/widgets-r2-1.js)
    "Route of the calculation: given quantity, amount of given substance, amount of wanted substance, wanted quantity": "계산 경로: 주어진 양, 주어진 물질의 양, 구하려는 물질의 양, 구하려는 양",

    // widget string (assets/js/widgets-r2-1.js)
    "Mole ratio (wanted : given)": "몰비(구하려는 물질 : 주어진 물질)",

    // widget string (assets/js/widgets-r2-1.js)
    "Answer": "답",

    // widget string (assets/js/widgets-r2-1.js)
    "Mass of {f} / g": "{f}의 질량 / g",

    // widget string (assets/js/widgets-r2-1.js)
    "Volume of {f} at STP / dm<sup>3</sup>": "STP에서 {f}의 부피 / dm<sup>3</sup>",

    // widget string (assets/js/widgets-r2-1.js)
    "Concentration of {f} / mol dm<sup>−3</sup>": "{f}의 농도 / mol dm<sup>−3</sup>",

    // widget string (assets/js/widgets-r2-1.js)
    "Volume of {f} solution / cm<sup>3</sup>": "{f} 용액의 부피 / cm<sup>3</sup>",

    // widget string (assets/js/widgets-r2-1.js)
    "Concentration of the {f} solution / mol dm<sup>−3</sup>": "{f} 용액의 농도 / mol dm<sup>−3</sup>",

    // widget string (assets/js/widgets-r2-1.js)
    "Volume of the {f} solution / cm<sup>3</sup>": "{f} 용액의 부피 / cm<sup>3</sup>",

    // widget string (assets/js/widgets-r2-1.js)
    "Choose two different substances. The equation links one substance to another.": "서로 다른 두 물질을 고르세요. 반응식은 한 물질을 다른 물질과 이어 줘요.",

    // widget string (assets/js/widgets-r2-1.js)
    "Type a positive number for the quantity you are given.": "주어진 양으로 양수를 입력하세요.",

    // widget string (assets/js/widgets-r2-1.js)
    "Type the volume of the solution in cm<sup>3</sup>.": "용액의 부피를 cm<sup>3</sup> 단위로 입력하세요.",

    // widget string (assets/js/widgets-r2-1.js)
    "Mole ratio from the equation: {w} : {g} = {cw} : {cg}": "반응식의 몰비: {w} : {g} = {cw} : {cg}",

    // widget string (assets/js/widgets-r2-1.js)
    "({sf} s.f.)": "(유효 숫자 {sf}자리)",

    // widget string (assets/js/widgets-r2-1.js)
    "Type the concentration of the solution of the wanted substance.": "구하려는 물질 용액의 농도를 입력하세요.",

    // widget string (assets/js/widgets-r2-1.js)
    "Type the volume of the solution of the wanted substance, in cm<sup>3</sup>.": "구하려는 물질 용액의 부피를 cm<sup>3</sup> 단위로 입력하세요.",

    // widget string (assets/js/widgets-r2-1.js)
    "Given: {f}": "주어진 물질: {f}",

    // widget string (assets/js/widgets-r2-1.js)
    "Amount of {f}": "{f}의 양",

    // widget string (assets/js/widgets-r2-1.js)
    "Wanted: {f}": "구하려는 물질: {f}",

    // widget string (assets/js/widgets-r2-1.js)
    "22.7 dm<sup>3</sup> mol<sup>−1</sup> is the molar volume of an ideal gas at STP (273.15 K, 100 kPa), from the data booklet. Use it only for gases at STP.": "22.7 dm<sup>3</sup> mol<sup>−1</sup>는 STP(273.15 K, 100 kPa)에서 이상 기체의 몰 부피로, 데이터 부클릿에 실려 있어요. STP의 기체에만 쓰세요.",

    // widget string (assets/js/widgets-r2-1.js)
    "Water is a liquid here, so it has no gas volume. Its amount still follows the mole ratio.": "여기서 물은 액체여서 기체 부피가 없어요. 물의 양은 여전히 몰비를 따라요.",

    // widget string (assets/js/widgets-r2-1.js)
    "Rounded to {sf} significant figures, the fewest in the data you typed. The working keeps extra digits until the end.": "입력한 자료에서 가장 적은 유효 숫자인 {sf}자리로 반올림했어요. 풀이 과정에서는 마지막까지 여분의 자릿수를 유지해요.",

    // widget string (assets/js/widgets-r2-1.js)
    "Molecules of reactant A": "반응물 A의 분자 수",

    // widget string (assets/js/widgets-r2-1.js)
    "Molecules of reactant B": "반응물 B의 분자 수",

    // widget string (assets/js/widgets-r2-1.js)
    "Particle picture of the reaction mixture before and after the reaction, with the limiting reactant used up and the excess reactant left over": "반응 전과 후의 반응 혼합물의 입자 그림. 한계 반응물은 모두 소모되고 과량 반응물이 남는다.",

    // widget string (assets/js/widgets-r2-1.js)
    "Product formed": "생성된 생성물",

    // widget string (assets/js/widgets-r2-1.js)
    "Left over": "남음",

    // widget string (assets/js/widgets-r2-1.js)
    "Molecules of {f} (steps of {c})": "{f}의 분자 수({c}개 단위)",

    // widget string (assets/js/widgets-r2-1.js)
    "Divide each amount by its coefficient in the equation:": "각 양을 반응식의 계수로 나누세요.",

    // widget string (assets/js/widgets-r2-1.js)
    "The two numbers are equal, so the reactants are in the exact mole ratio of the equation. Both are used up and nothing is left over.": "두 수가 같으므로 반응물이 반응식의 몰비 그대로예요. 둘 다 모두 소모되어 남는 것이 없어요.",

    // widget string (assets/js/widgets-r2-1.js)
    "The smaller number belongs to {f}, so {f} runs out first: it is the limiting reactant. {g} is in excess.": "더 작은 수는 {f}의 것이므로 {f}가 먼저 바닥나요. 이것이 한계 반응물이에요. {g}는 과량이에요.",

    // widget string (assets/js/widgets-r2-1.js)
    "{f} that reacts = {n}; left over = {l}": "반응하는 {f} = {n}; 남는 양 = {l}",

    // widget string (assets/js/widgets-r2-1.js)
    "formed": "생성",

    // widget string (assets/js/widgets-r2-1.js)
    "neither (exact ratio)": "없음(정확한 비)",

    // widget string (assets/js/widgets-r2-1.js)
    "nothing": "없음",

    // widget string (assets/js/widgets-r2-1.js)
    "Before the reaction": "반응 전",

    // widget string (assets/js/widgets-r2-1.js)
    "After the reaction": "반응 후",

    // widget string (assets/js/widgets-r2-1.js)
    "Write one arrow, as in C2H5OH -> C2H4 + H2O.": "C2H5OH -> C2H4 + H2O처럼 화살표를 하나만 쓰세요.",

    // widget string (assets/js/widgets-r2-1.js)
    "Check the terms on each side. Separate them with +.": "양쪽의 항을 확인하세요. 항은 +로 구분하세요.",

    // widget string (assets/js/widgets-r2-1.js)
    "“{f}” is not a formula this tool can read. Use capital letters for element symbols.": "“{f}”는 이 도구가 읽을 수 있는 화학식이 아니에요. 원소 기호는 대문자로 쓰세요.",

    // widget string (assets/js/widgets-r2-1.js)
    "The equation is not balanced. {el}: {a} on the left, {b} on the right. Atom economy needs a balanced equation.": "반응식이 맞지 않아요. {el}: 왼쪽 {a}, 오른쪽 {b}. 원자 경제성을 구하려면 균형 맞춘 반응식이 필요해요.",

    // widget string (assets/js/widgets-r2-1.js)
    "Ethanol": "Ethanol",

    // widget string (assets/js/widgets-r2-1.js)
    "Hydration of ethene (addition)": "ethene의 수화(첨가)",

    // widget string (assets/js/widgets-r2-1.js)
    "Fermentation of glucose": "glucose의 발효",

    // widget string (assets/js/widgets-r2-1.js)
    "Chloroethane": "Chloroethane",

    // widget string (assets/js/widgets-r2-1.js)
    "Ethene + hydrogen chloride (addition)": "Ethene + 염화 수소(첨가)",

    // widget string (assets/js/widgets-r2-1.js)
    "Ethane + chlorine (substitution)": "Ethane + 염소(치환)",

    // widget string (assets/js/widgets-r2-1.js)
    "Ethene": "Ethene",

    // widget string (assets/js/widgets-r2-1.js)
    "Dehydration of ethanol (elimination)": "ethanol의 탈수(제거)",

    // widget string (assets/js/widgets-r2-1.js)
    "Cracking of decane": "decane의 크래킹",

    // widget string (assets/js/widgets-r2-1.js)
    "Hydrogen": "수소",

    // widget string (assets/js/widgets-r2-1.js)
    "Steam reforming of methane": "methane의 수증기 개질",

    // widget string (assets/js/widgets-r2-1.js)
    "Electrolysis of water": "물의 전기 분해",

    // widget string (assets/js/widgets-r2-1.js)
    "Iron": "철",

    // widget string (assets/js/widgets-r2-1.js)
    "Reduction by carbon monoxide": "일산화 탄소에 의한 환원",

    // widget string (assets/js/widgets-r2-1.js)
    "Reduction by aluminium (thermite)": "알루미늄에 의한 환원(테르밋)",

    // widget string (assets/js/widgets-r2-1.js)
    "Titanium": "타이타늄",

    // widget string (assets/js/widgets-r2-1.js)
    "Reduction by magnesium": "마그네슘에 의한 환원",

    // widget string (assets/js/widgets-r2-1.js)
    "Reduction by sodium": "나트륨에 의한 환원",

    // widget string (assets/js/widgets-r2-1.js)
    "My own equation": "내가 쓴 반응식",

    // widget string (assets/js/widgets-r2-1.js)
    "Desired product": "원하는 생성물",

    // widget string (assets/js/widgets-r2-1.js)
    "Balanced equation": "균형 맞춘 반응식",

    // widget string (assets/js/widgets-r2-1.js)
    "Desired product in your equation": "내 반응식에서 원하는 생성물",

    // widget string (assets/js/widgets-r2-1.js)
    "Route 1 atom economy": "경로 1의 원자 경제성",

    // widget string (assets/js/widgets-r2-1.js)
    "Route 2 atom economy": "경로 2의 원자 경제성",

    // widget string (assets/js/widgets-r2-1.js)
    "Verdict": "판정",

    // widget string (assets/js/widgets-r2-1.js)
    "Desired product:": "원하는 생성물:",

    // widget string (assets/js/widgets-r2-1.js)
    "All reactants:": "모든 반응물:",

    // widget string (assets/js/widgets-r2-1.js)
    "atom economy = {a} ÷ {b} × 100 = <b>{ae} %</b>": "원자 경제성 = {a} ÷ {b} × 100 = <b>{ae} %</b>",

    // widget string (assets/js/widgets-r2-1.js)
    "{p} % of the reactant mass ends up in the desired product and {q} % in other products": "반응물 질량의 {p} %가 원하는 생성물이 되고 {q} %가 다른 생성물이 돼요",

    // widget string (assets/js/widgets-r2-1.js)
    "Filled part: desired product, {p} %. Empty part: other products (waste unless they can be used), {q} %.": "색칠한 부분: 원하는 생성물, {p} %. 빈 부분: 다른 생성물(쓸 수 없으면 폐기물), {q} %.",

    // widget string (assets/js/widgets-r2-1.js)
    "Your equation": "내 반응식",

    // widget string (assets/js/widgets-r2-1.js)
    "100 %: every reactant atom ends up in the desired product, as in an addition reaction.": "100 %: 첨가 반응처럼 모든 반응물 원자가 원하는 생성물이 돼요.",

    // widget string (assets/js/widgets-r2-1.js)
    "{q} % of the reactant mass ends up in other products.": "반응물 질량의 {q} %가 다른 생성물이 돼요.",

    // widget string (assets/js/widgets-r2-1.js)
    "Route {n}: {name}": "경로 {n}: {name}",

    // widget string (assets/js/widgets-r2-1.js)
    "The two routes have the same atom economy.": "두 경로의 원자 경제성이 같아요.",

    // widget string (assets/js/widgets-r2-1.js)
    "Route {n} has the higher atom economy, so less of the reactant mass is wasted. Yield, energy use, rate and the value of any by-product also matter.": "경로 {n}의 원자 경제성이 더 높아서 낭비되는 반응물 질량이 더 적어요. 수득률, 에너지 사용, 속도, 그리고 부산물의 가치도 중요해요.",

  }
});
