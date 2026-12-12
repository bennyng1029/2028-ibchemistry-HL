/* r1-2 — ko translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ko', 'r1-2', {
  strings: {

    // page title (browser tab)
    "Reactivity 1.2 Energy cycles in reactions | IB Chem Lab": "Reactivity 1.2 반응에서의 에너지 순환 | IB Chem Lab",

    // Energy cycles in reactions > page header > p
    "Reactivity 1.2": "Reactivity 1.2",

    // Energy cycles in reactions > page header > h1
    "Energy cycles in reactions": "반응에서의 에너지 순환",

    // Energy cycles in reactions > page header > span
    "How does application of the law of conservation of energy help us to predict energy changes during reactions?": "에너지 보존 법칙을 적용하면 반응 중의 에너지 변화를 예측하는 데 어떤 도움이 될까요?",

    // What you need to be able to do > h2
    "What you need to be able to do": "할 수 있어야 할 것",

    // What you need to be able to do > p
    "Energy cannot be created or destroyed. This whole topic uses that one law to work out enthalpy changes you cannot measure directly. Bond enthalpies and Hess’s law with given equations are SL and HL core. Formation and combustion data and Born–Haber cycles are Additional HL. Tick each item when you can do it without notes.": "에너지는 만들어지거나 없어지지 않아요. 이 단원 전체는 이 법칙 하나로, 직접 측정할 수 없는 엔탈피 변화를 구해요. 결합 엔탈피와, 주어진 반응식을 이용하는 헤스 법칙은 SL과 HL 공통 내용이에요. 생성 엔탈피와 연소 엔탈피 자료, 보른–하버 순환은 HL 추가(Additional HL) 내용이에요. 노트를 보지 않고 할 수 있으면 항목마다 체크하세요.",

    // What you need to be able to do > checklist > span
    "Explain that bond breaking absorbs energy and bond forming releases energy, and use this to say why a reaction is exothermic or endothermic.": "결합이 끊어질 때는 에너지를 흡수하고 결합이 생길 때는 에너지를 방출한다고 설명하고, 이를 이용해 반응이 발열 반응인지 흡열 반응인지 말할 수 있어요.",

    // What you need to be able to do > checklist > span
    "Calculate Δ<i>H</i> of a reaction from average bond enthalpies, counting every bond broken and formed.": "평균 결합 엔탈피로 반응의 Δ<i>H</i>를 계산할 수 있어요. 끊어지는 결합과 생기는 결합을 빠짐없이 세요.",

    // What you need to be able to do > checklist > span
    "Explain why bond enthalpy values are averages, and why a Δ<i>H</i> found from them can differ from a measured value.": "결합 엔탈피 값이 평균값인 이유와, 이 값으로 구한 Δ<i>H</i>가 측정값과 다를 수 있는 이유를 설명할 수 있어요.",

    // What you need to be able to do > checklist > span
    "State Hess’s law and link it to the conservation of energy.": "헤스 법칙을 쓰고, 에너지 보존과 연결할 수 있어요.",

    // What you need to be able to do > checklist > span
    "Reverse, multiply and add given thermochemical equations to find an unknown Δ<i>H</i>.": "주어진 열화학 반응식을 뒤집고, 곱하고, 더해서 모르는 Δ<i>H</i>를 구할 수 있어요.",

    // What you need to be able to do > checklist > Additional HL > span
    "Define the standard enthalpies of formation and combustion, and write their equations with state symbols.": "표준 생성 엔탈피와 표준 연소 엔탈피를 정의하고, 상태 기호를 붙여 반응식을 쓸 수 있어요.",

    // What you need to be able to do > checklist > Additional HL > span
    "Calculate Δ<i>H</i><sup>⦵</sup> of a reaction from enthalpies of formation.": "생성 엔탈피로 반응의 Δ<i>H</i><sup>⦵</sup>를 계산할 수 있어요.",

    // What you need to be able to do > checklist > Additional HL > span
    "Calculate Δ<i>H</i><sup>⦵</sup> of a reaction from enthalpies of combustion.": "연소 엔탈피로 반응의 Δ<i>H</i><sup>⦵</sup>를 계산할 수 있어요.",

    // What you need to be able to do > checklist > Additional HL > span
    "Name each step of a Born–Haber cycle and read its sign and value from a diagram.": "보른–하버 순환의 각 단계 이름을 말하고, 도표에서 그 부호와 값을 읽을 수 있어요.",

    // What you need to be able to do > checklist > Additional HL > span
    "Determine a lattice enthalpy, an enthalpy of formation or another missing value from a Born–Haber cycle for univalent and divalent ions.": "1가 이온과 2가 이온의 보른–하버 순환에서 격자 엔탈피, 생성 엔탈피 같은 빠진 값을 구할 수 있어요.",

    // Bond breaking absorbs energy, bond forming releases it > data-toc attribute
    "Bond enthalpies": "결합 엔탈피",

    // Bond breaking absorbs energy, bond forming releases it > h2
    "Bond breaking absorbs energy, bond forming releases it": "결합이 끊어질 때는 에너지를 흡수하고, 결합이 생길 때는 에너지를 방출해요",

    // Bond breaking absorbs energy, bond forming releases it > p
    "Two bonded atoms attract each other. To pull them apart you have to put energy in, so <strong>breaking a bond is always endothermic</strong>. When the bond forms again, the same energy comes out, so <strong>forming a bond is always exothermic</strong>.": "결합한 두 원자는 서로 끌어당겨요. 둘을 떼어 놓으려면 에너지를 넣어야 하므로 <strong>결합을 끊는 과정은 항상 흡열 과정</strong>이에요. 결합이 다시 생길 때는 같은 에너지가 나오므로 <strong>결합이 생기는 과정은 항상 발열 과정</strong>이에요.",

    // Bond breaking absorbs energy, bond forming releases it > p
    "A chemical reaction does both. The bonds in the reactants break, and the bonds in the products form. Whether the whole reaction is exothermic depends on which is bigger.": "화학 반응에서는 두 가지가 모두 일어나요. 반응물의 결합은 끊어지고, 생성물의 결합이 생겨요. 반응 전체가 발열인지는 어느 쪽이 더 큰지에 달려 있어요.",

    // Bond breaking absorbs energy, bond forming releases it > li
    "More energy released forming bonds than absorbed breaking them: <b>exothermic</b>, Δ<i>H</i> negative.": "결합이 생길 때 방출하는 에너지가 결합을 끊을 때 흡수하는 에너지보다 많으면 <b>발열 반응</b>이고, Δ<i>H</i>는 음수예요.",

    // Bond breaking absorbs energy, bond forming releases it > li
    "More energy absorbed breaking bonds than released forming them: <b>endothermic</b>, Δ<i>H</i> positive.": "결합을 끊을 때 흡수하는 에너지가 결합이 생길 때 방출하는 에너지보다 많으면 <b>흡열 반응</b>이고, Δ<i>H</i>는 양수예요.",

    // Bond breaking absorbs energy, bond forming releases it > common mistake > p
    "“Burning fuel releases energy, so breaking the bonds in the fuel releases energy.” No. Breaking bonds always takes energy in. The energy from a fuel comes from forming the strong C=O and O–H bonds in the products.": "“연료가 타면 에너지가 나오니까, 연료의 결합을 끊을 때 에너지가 나와요.” 아니에요. 결합을 끊을 때는 항상 에너지가 들어가요. 연료에서 나오는 에너지는 생성물에서 강한 C=O 결합과 O–H 결합이 생기는 데서 나와요.",

    // Bond breaking absorbs energy, bond forming releases it > h3
    "Average bond enthalpy": "평균 결합 엔탈피",

    // Bond breaking absorbs energy, bond forming releases it > p
    "The <dfn data-def=\"The energy needed to break one mole of a given bond in gaseous molecules, averaged over a range of similar compounds.\">average bond enthalpy</dfn> is the energy needed to break one mole of a given bond in gaseous molecules, averaged over many compounds. A C–H bond in methane is not quite the same as a C–H bond in ethanol, so the table gives one average value for all of them.": "<dfn data-def=\"비슷한 여러 화합물에 대해 평균한, 기체 분자 속의 특정 결합 1몰을 끊는 데 필요한 에너지.\">평균 결합 엔탈피 <span class=\"en-term\">(average bond enthalpy)</span></dfn>는 기체 분자 속의 특정 결합 1몰을 끊는 데 필요한 에너지를 여러 화합물에 대해 평균한 값이에요. methane의 C–H 결합과 ethanol의 C–H 결합은 똑같지 않아요. 그래서 표에는 모두를 대표하는 평균값 하나가 실려 있어요.",

    // Bond breaking absorbs energy, bond forming releases it > data-def attribute
    "The energy needed to break one mole of a given bond in gaseous molecules, averaged over a range of similar compounds.": "비슷한 여러 화합물에 대해 평균한, 기체 분자 속의 특정 결합 1몰을 끊는 데 필요한 에너지.",

    // Bond breaking absorbs energy, bond forming releases it > table > caption
    "Average bond enthalpies used on this page (kJ mol<sup>−1</sup>)": "이 페이지에서 쓰는 평균 결합 엔탈피 (kJ mol<sup>−1</sup>)",

    // Bond breaking absorbs energy, bond forming releases it > table > th
    "Bond": "결합",

    // Bond breaking absorbs energy, bond forming releases it > table > th
    // Born–Haber cycles > table > Additional HL > th
    "kJ mol<sup>−1</sup>": "kJ mol<sup>−1</sup>",

    // Bond breaking absorbs energy, bond forming releases it > data booklet note > p
    "Average bond enthalpies are in the data booklet. Use the booklet values, not older tables (for example C–H 412 or O=O 496): the final answer must match the booklet. The booklet lists more bonds than the table above (Cl–Cl and N≡N among them). Where a question here needs one that is not in the table, it prints the value as given data.": "평균 결합 엔탈피는 데이터 부클릿에 있어요. 예전 표의 값(예: C–H 412, O=O 496)이 아니라 부클릿의 값을 쓰세요. 최종 답이 부클릿과 맞아야 해요. 부클릿에는 위 표보다 더 많은 결합(Cl–Cl, N≡N 등)이 실려 있어요. 이 페이지의 문제에서 표에 없는 결합이 필요하면 값을 주어진 자료로 알려 줘요.",

    // Bond breaking absorbs energy, bond forming releases it > equation > maths line
    "Δ<i>H</i> = Σ(bonds broken) − Σ(bonds formed)": "Δ<i>H</i> = Σ(끊어지는 결합) − Σ(생기는 결합)",

    // Bond breaking absorbs energy, bond forming releases it > equation > dd
    "enthalpy change of the reaction as written <span class=\"unit\">kJ mol-1</span>": "반응식대로의 반응의 엔탈피 변화 <span class=\"unit\">kJ mol-1</span>",

    // Bond breaking absorbs energy, bond forming releases it > equation > dt
    "Σ(bonds broken)": "Σ(끊어지는 결합)",

    // Bond breaking absorbs energy, bond forming releases it > equation > dd
    "total of the bond enthalpies of all bonds in the reactants <span class=\"unit\">kJ mol-1</span>": "반응물에 있는 모든 결합의 결합 엔탈피의 합 <span class=\"unit\">kJ mol-1</span>",

    // Bond breaking absorbs energy, bond forming releases it > equation > dt
    "Σ(bonds formed)": "Σ(생기는 결합)",

    // Bond breaking absorbs energy, bond forming releases it > equation > dd
    "total of the bond enthalpies of all bonds in the products <span class=\"unit\">kJ mol-1</span>": "생성물에 있는 모든 결합의 결합 엔탈피의 합 <span class=\"unit\">kJ mol-1</span>",

    // Bond breaking absorbs energy, bond forming releases it > p
    "This relationship is not one of the data booklet equations (the booklet gives the bond enthalpy values, not this rule), so learn it. It reads “energy in minus energy out”. Every species must be a gas for it to apply.": "이 관계식은 데이터 부클릿에 있는 식이 아니에요(부클릿에는 결합 엔탈피 값만 있고 이 규칙은 없어요). 그러니 외워 두세요. “들어간 에너지 빼기 나온 에너지”라고 읽어요. 모든 화학종이 기체일 때만 쓸 수 있어요.",

    // Bond breaking absorbs energy, bond forming releases it > widget > data-title attribute
    "Bond-enthalpy calculator": "결합 엔탈피 계산기",

    // Bond breaking absorbs energy, bond forming releases it > widget > figcaption
    "Choose a reaction to see every bond broken and formed, and the energy-level diagram: up to separated atoms, then down to the products. Switch to “Only bonds that change” to see that bonds on both sides cancel.": "반응을 고르면 끊어지는 결합과 생기는 결합이 모두 나오고, 에너지 준위 그림도 볼 수 있어요. 위로는 떨어져 있는 원자까지 올라갔다가, 아래로는 생성물까지 내려가요. “변하는 결합만”으로 바꾸면 양쪽에 있는 결합이 상쇄되는 것을 볼 수 있어요.",

    // Bond breaking absorbs energy, bond forming releases it > worked example > h3
    "Combustion of propane from bond enthalpies": "결합 엔탈피로 구하는 propane의 연소",

    // Bond breaking absorbs energy, bond forming releases it > worked example > p
    "Use average bond enthalpies to calculate the enthalpy change for <span class=\"chem\">C3H8(g) + 5O2(g) -&gt; 3CO2(g) + 4H2O(g)</span>.": "평균 결합 엔탈피를 이용해 <span class=\"chem\">C3H8(g) + 5O2(g) -&gt; 3CO2(g) + 4H2O(g)</span>의 엔탈피 변화를 계산하세요.",

    // Bond breaking absorbs energy, bond forming releases it > worked example > data-title attribute
    "Draw every structure": "구조를 모두 그리기",

    // Bond breaking absorbs energy, bond forming releases it > worked example > p
    "You cannot count bonds you cannot see. Propane is CH<sub>3</sub>–CH<sub>2</sub>–CH<sub>3</sub>.": "보이지 않는 결합은 셀 수 없어요. propane은 CH<sub>3</sub>–CH<sub>2</sub>–CH<sub>3</sub>예요.",

    // Bond breaking absorbs energy, bond forming releases it > worked example > data-title attribute
    "Total the bonds broken": "끊어지는 결합 모두 더하기",

    // Bond breaking absorbs energy, bond forming releases it > worked example > p
    "Multiply by the coefficients: 5 molecules of O<sub>2</sub> means 5 O=O bonds.": "계수를 곱해요. O<sub>2</sub> 분자 5개는 O=O 결합 5개를 뜻해요.",

    // Bond breaking absorbs energy, bond forming releases it > worked example > maths line
    "broken = 2(346) + 8(414) + 5(498) = 692 + 3312 + 2490 = +6494 kJ mol<sup>−1</sup>": "끊어지는 결합 = 2(346) + 8(414) + 5(498) = 692 + 3312 + 2490 = +6494 kJ mol<sup>−1</sup>",

    // Bond breaking absorbs energy, bond forming releases it > worked example > data-title attribute
    "Total the bonds formed": "생기는 결합 모두 더하기",

    // Bond breaking absorbs energy, bond forming releases it > worked example > p
    "3CO<sub>2</sub> has 6 C=O bonds; 4H<sub>2</sub>O has 8 O–H bonds.": "3CO<sub>2</sub>에는 C=O 결합이 6개, 4H<sub>2</sub>O에는 O–H 결합이 8개 있어요.",

    // Bond breaking absorbs energy, bond forming releases it > worked example > maths line
    "formed = 6(804) + 8(463) = 4824 + 3704 = 8528 kJ mol<sup>−1</sup>": "생기는 결합 = 6(804) + 8(463) = 4824 + 3704 = 8528 kJ mol<sup>−1</sup>",

    // Bond breaking absorbs energy, bond forming releases it > worked example > data-title attribute
    "Subtract, and give the sign": "빼고, 부호 붙이기",

    // Bond breaking absorbs energy, bond forming releases it > worked example > p
    "Energy in minus energy out. The answer is negative, so the reaction is exothermic, as a combustion must be.": "들어간 에너지 빼기 나온 에너지예요. 답이 음수이므로 이 반응은 발열 반응이에요. 연소 반응이라면 당연한 결과예요.",

    // Bond breaking absorbs energy, bond forming releases it > worked example > p
    "Δ<i>H</i> = −2034 kJ mol<sup>−1</sup>": "Δ<i>H</i> = −2034 kJ mol<sup>−1</sup>",

    // Bond breaking absorbs energy, bond forming releases it > aria-label attribute
    "Bar-by-bar energy diagram for the combustion of propane, drawn to scale. Bonds broken, two C–C, eight C–H and five O=O, lift the energy by 6494 kilojoules per mole to separated atoms. Bonds formed, six C=O and eight O–H, release 8528. The net change, delta H, is minus 2034.": "propane 연소의 막대 에너지 도표(실제 비율로 그림). 끊어지는 결합인 C–C 2개, C–H 8개, O=O 5개는 에너지를 1몰당 6494킬로줄 올려서 떨어진 원자 상태로 만들어요. 생기는 결합인 C=O 6개와 O–H 8개는 8528을 방출해요. 알짜 변화인 델타 H는 마이너스 2034예요.",

    // Bond breaking absorbs energy, bond forming releases it > figure label
    // Hess’s law with formation and combustion data > Additional HL > figure label
    // widget string (assets/js/widgets-r1-2.js)
    "reactants": "반응물",

    // Bond breaking absorbs energy, bond forming releases it > figure label
    "separated atoms": "떨어진 원자",

    // Bond breaking absorbs energy, bond forming releases it > figure label
    // Hess’s law with formation and combustion data > Additional HL > figure label
    // widget string (assets/js/widgets-r1-2.js)
    "products": "생성물",

    // Bond breaking absorbs energy, bond forming releases it > figcaption
    "The worked example above, drawn to scale. Each bar is one kind of bond, as long as its total bond enthalpy: the three bars up are the energy you pay, the two bars down are the energy you get back. The second set is bigger, so Δ<i>H</i> is negative.": "위의 예제를 실제 비율로 그린 거예요. 막대 하나는 결합 한 종류이고, 길이는 그 결합들의 결합 엔탈피 합이에요. 위로 가는 막대 세 개는 치러야 하는 에너지이고, 아래로 가는 막대 두 개는 돌려받는 에너지예요. 돌려받는 쪽이 더 크므로 Δ<i>H</i>는 음수예요.",

    // Bond breaking absorbs energy, bond forming releases it > try it > p
    "Use average bond enthalpies to calculate Δ<i>H</i> for the combustion of gaseous ethanol: <span class=\"chem\">C2H5OH(g) + 3O2(g) -&gt; 2CO2(g) + 3H2O(g)</span>. Ethanol is CH<sub>3</sub>–CH<sub>2</sub>–O–H.": "평균 결합 엔탈피를 이용해 기체 ethanol의 연소 반응 <span class=\"chem\">C2H5OH(g) + 3O2(g) -&gt; 2CO2(g) + 3H2O(g)</span>의 Δ<i>H</i>를 계산하세요. Ethanol은 CH<sub>3</sub>–CH<sub>2</sub>–O–H예요.",

    // Bond breaking absorbs energy, bond forming releases it > try it > li
    "Ethanol has 1 C–C, 5 C–H, 1 C–O and 1 O–H bond. Do not forget the three O=O.": "Ethanol에는 C–C 결합 1개, C–H 결합 5개, C–O 결합 1개, O–H 결합 1개가 있어요. O=O 결합 3개를 잊지 마세요.",

    // Bond breaking absorbs energy, bond forming releases it > try it > li
    "Broken = 346 + 5(414) + 358 + 463 + 3(498). Formed = 4(804) + 6(463).": "끊어지는 결합 = 346 + 5(414) + 358 + 463 + 3(498). 생기는 결합 = 4(804) + 6(463).",

    // Bond breaking absorbs energy, bond forming releases it > try it > maths line
    "broken = 346 + 2070 + 358 + 463 + 1494 = 4731 kJ mol<sup>−1</sup>": "끊어지는 결합 = 346 + 2070 + 358 + 463 + 1494 = 4731 kJ mol<sup>−1</sup>",

    // Bond breaking absorbs energy, bond forming releases it > try it > maths line
    "formed = 3216 + 2778 = 5994 kJ mol<sup>−1</sup>": "생기는 결합 = 3216 + 2778 = 5994 kJ mol<sup>−1</sup>",

    // Bond breaking absorbs energy, bond forming releases it > h3
    "Why bond-enthalpy answers are only estimates": "결합 엔탈피로 구한 답이 추정값일 뿐인 이유",

    // Bond breaking absorbs energy, bond forming releases it > p
    "An accurate measured value for burning liquid ethanol to liquid water is about −1367 kJ mol<sup>−1</sup>, but bond enthalpies give −1263 kJ mol<sup>−1</sup>. There are two reasons, and you need both.": "액체 ethanol이 타서 액체 물이 될 때의 정확한 측정값은 약 −1367 kJ mol<sup>−1</sup>이지만, 결합 엔탈피로 구하면 −1263 kJ mol<sup>−1</sup>이 나와요. 이유는 두 가지이고, 둘 다 알아야 해요.",

    // Bond breaking absorbs energy, bond forming releases it > li
    "<b>They are averages.</b> The real strength of a bond depends a little on the rest of the molecule, so the average is never exactly right for one particular compound.": "<b>평균값이에요.</b> 결합의 실제 세기는 분자의 나머지 부분에 따라 조금씩 달라요. 그래서 평균값은 특정한 화합물 하나에는 정확히 맞지 않아요.",

    // Bond breaking absorbs energy, bond forming releases it > li
    "<b>They apply to gases.</b> Under standard conditions ethanol and water are liquids. When water vapour condenses, extra energy is released, and a bond-enthalpy calculation leaves it out.": "<b>기체에만 적용돼요.</b> 표준 상태에서 ethanol과 물은 액체예요. 수증기가 액화하면 에너지가 더 방출되는데, 결합 엔탈피 계산에는 이것이 빠져 있어요.",

    // Bond breaking absorbs energy, bond forming releases it > exam tip (shown in English + translation) > p
    "Markschemes give one mark for each step: Σ(bonds broken), Σ(bonds formed), then Δ<i>H</i> with its sign. Show both totals, so a slip in one still lets the others score. When asked why the value differs from experiment, write “average values” and “bond enthalpies refer to the gaseous state”. “Heat loss” does not score: no experiment was done.": "채점 기준은 단계마다 1점을 줘요. Σ(끊어지는 결합), Σ(생기는 결합), 그리고 부호를 붙인 Δ<i>H</i>예요. 두 합계를 모두 보여 주세요. 한쪽에서 실수해도 나머지는 점수를 받을 수 있어요. 값이 실험과 왜 다른지 물으면 “average values(평균값)”와 “bond enthalpies refer to the gaseous state(결합 엔탈피는 기체 상태에 대한 값)”라고 쓰세요. “Heat loss(열 손실)”는 점수가 없어요. 실험을 한 적이 없으니까요.",

    // Bond breaking absorbs energy, bond forming releases it > not needed for IB > p
    "You do not need to learn any bond enthalpy values; they are in the data booklet. You also do not need the difference between a bond dissociation enthalpy for one particular molecule and an average bond enthalpy, beyond knowing that the booklet values are averages.": "결합 엔탈피 값은 외울 필요가 없어요. 데이터 부클릿에 있어요. 부클릿의 값이 평균값이라는 것 말고, 특정한 한 분자의 결합 해리 엔탈피와 평균 결합 엔탈피의 차이도 알 필요가 없어요.",

    // Bond breaking absorbs energy, bond forming releases it > data-title attribute
    "Bond enthalpies: quick check": "결합 엔탈피: 간단 점검",

    // Hess’s law: the route does not matter > data-toc attribute
    // Hess’s law with formation and combustion data > Additional HL > figure label
    "Hess’s law": "헤스 법칙",

    // Hess’s law: the route does not matter > h2
    "Hess’s law: the route does not matter": "헤스 법칙: 경로는 중요하지 않아요",

    // Hess’s law: the route does not matter > p
    "<dfn data-def=\"The enthalpy change for a reaction is independent of the pathway between the initial and final states.\">Hess’s law</dfn>: the enthalpy change for a reaction is independent of the pathway between the initial and final states.": "<dfn data-def=\"반응의 엔탈피 변화는 처음 상태와 나중 상태 사이의 경로와 관계없이 같다.\">헤스 법칙 <span class=\"en-term\">(Hess’s law)</span></dfn>: 반응의 엔탈피 변화는 처음 상태와 나중 상태 사이의 경로와 관계없어요.",

    // Hess’s law: the route does not matter > data-def attribute
    "The enthalpy change for a reaction is independent of the pathway between the initial and final states.": "반응의 엔탈피 변화는 처음 상태와 나중 상태 사이의 경로와 관계없이 같다.",

    // Hess’s law: the route does not matter > p
    "It has to be true. If one route from A to B gave out more energy than another, you could go from A to B by the first route and back by the second, and end up where you started with energy to spare. That would create energy, and energy is conserved.": "당연히 그래야 해요. A에서 B로 가는 길 중 하나가 다른 길보다 에너지를 더 많이 내놓는다면, 첫 번째 길로 갔다가 두 번째 길로 돌아와서 제자리로 오고도 에너지가 남게 될 거예요. 그러면 에너지가 만들어지는 셈인데, 에너지는 보존돼요.",

    // Hess’s law: the route does not matter > key idea > p
    "Hess’s law lets you find an enthalpy change that is hard or impossible to measure, from other enthalpy changes that you can measure. You build a cycle: two routes between the same start and finish must have the same total Δ<i>H</i>.": "헤스 법칙을 쓰면 측정하기 어렵거나 불가능한 엔탈피 변화를, 측정할 수 있는 다른 엔탈피 변화로 구할 수 있어요. 순환 도식(cycle)을 만들어요. 같은 출발점과 도착점을 잇는 두 경로는 Δ<i>H</i>의 합이 같아야 해요.",

    // Hess’s law: the route does not matter > aria-label attribute
    "Hess cycle. Carbon and oxygen at top left, carbon monoxide and half an oxygen at top right, carbon dioxide at the bottom. Direct arrow along the top: delta H wanted. Arrow from top left down to carbon dioxide: minus 394. Arrow from top right down to carbon dioxide: minus 283.": "헤스 순환. 왼쪽 위에 탄소와 산소, 오른쪽 위에 일산화 탄소와 산소 반 분자, 아래에 이산화 탄소. 위쪽의 직접 화살표는 구하려는 델타 H. 왼쪽 위에서 이산화 탄소로 내려가는 화살표는 마이너스 394. 오른쪽 위에서 이산화 탄소로 내려가는 화살표는 마이너스 283.",

    // Hess’s law: the route does not matter > figcaption
    "Two routes from carbon and oxygen to carbon dioxide. Direct: −394 kJ mol<sup>−1</sup>. Indirect: through carbon monoxide. So Δ<i>H</i> + (−283) = −394.": "탄소와 산소에서 이산화 탄소로 가는 두 경로. 직접 경로: −394 kJ mol<sup>−1</sup>. 간접 경로: 일산화 탄소를 거쳐요. 그래서 Δ<i>H</i> + (−283) = −394.",

    // Hess’s law: the route does not matter > h3
    "Three rules for combining equations": "반응식을 합치는 세 가지 규칙",

    // Hess’s law: the route does not matter > p
    "A Δ<i>H</i> value belongs to its equation exactly as written. So when you change the equation, change Δ<i>H</i> in the same way.": "Δ<i>H</i> 값은 쓰인 그대로의 반응식에 속해요. 그래서 반응식을 바꾸면 Δ<i>H</i>도 같은 방식으로 바꿔야 해요.",

    // Hess’s law: the route does not matter > table > caption
    "What happens to Δ<i>H</i>": "Δ<i>H</i>에는 어떤 일이 일어날까",

    // Hess’s law: the route does not matter > table > th
    "You do this to the equation": "반응식에 하는 것",

    // Hess’s law: the route does not matter > table > th
    "Do this to Δ<i>H</i>": "Δ<i>H</i>에 하는 것",

    // Hess’s law: the route does not matter > table > th
    "Reverse it (swap sides)": "뒤집기(양변 맞바꾸기)",

    // Hess’s law: the route does not matter > table > td
    "Change the sign": "부호를 바꿔요",

    // Hess’s law: the route does not matter > table > th
    "Multiply it by a number (for example 2 or ½)": "어떤 수를 곱하기(예: 2 또는 ½)",

    // Hess’s law: the route does not matter > table > td
    "Multiply by the same number": "같은 수를 곱해요",

    // Hess’s law: the route does not matter > table > th
    "Add it to another equation": "다른 반응식에 더하기",

    // Hess’s law: the route does not matter > table > td
    "Add the two Δ<i>H</i> values": "두 Δ<i>H</i> 값을 더해요",

    // Hess’s law: the route does not matter > aria-label attribute
    "Three panels. Reverse: an arrow from A to B with delta H minus 100 becomes an arrow from B to A with plus 100. Multiply: doubling the amount doubles the arrow, from minus 100 to minus 200. Add: two steps of minus 100 and minus 50 add to a single arrow of minus 150.": "패널 세 개. 뒤집기: 델타 H가 마이너스 100인 A에서 B로의 화살표는 플러스 100인 B에서 A로의 화살표가 돼요. 곱하기: 양을 두 배로 하면 화살표도 두 배가 되어 마이너스 100에서 마이너스 200이 돼요. 더하기: 마이너스 100과 마이너스 50의 두 단계는 마이너스 150의 화살표 하나로 합쳐져요.",

    // Hess’s law: the route does not matter > figure label
    // widget string (assets/js/widgets-r1-2.js)
    "Reverse": "뒤집기",

    // Hess’s law: the route does not matter > figure label
    "change the sign": "부호 바꾸기",

    // Hess’s law: the route does not matter > figure label
    "Multiply": "곱하기",

    // Hess’s law: the route does not matter > figure label
    "scale ΔH the same way": "ΔH도 같게 조정",

    // Hess’s law: the route does not matter > figure label
    "twice the amount": "양이 두 배",

    // Hess’s law: the route does not matter > figure label
    "Add": "더하기",

    // Hess’s law: the route does not matter > figure label
    "add the ΔH values": "ΔH 값 더하기",

    // Hess’s law: the route does not matter > figure label
    "two steps = one route": "두 단계 = 한 경로",

    // Hess’s law: the route does not matter > figcaption
    "The three rules as arrows. The length of an arrow is its Δ<i>H</i>: reverse it and it points the other way, double the amounts and it doubles, join two steps and the lengths add.": "화살표로 나타낸 세 가지 규칙. 화살표의 길이가 그 Δ<i>H</i>예요. 뒤집으면 반대쪽을 가리키고, 양을 두 배로 하면 길이도 두 배가 되고, 두 단계를 이으면 길이가 더해져요.",

    // Hess’s law: the route does not matter > p
    "The method: write the target equation; reverse any given equation that has a target substance on the wrong side; multiply so that the amounts match; add, cancel anything that appears on both sides, and check you have the target.": "방법은 이래요. 목표 반응식을 쓰고, 목표 물질이 반대쪽에 있는 주어진 반응식은 뒤집고, 양이 맞도록 곱하고, 더한 다음 양쪽에 있는 것을 소거한 뒤 목표 반응식이 됐는지 확인해요.",

    // Hess’s law: the route does not matter > worked example > h3
    "The enthalpy change for making carbon monoxide": "일산화 탄소가 생기는 엔탈피 변화",

    // Hess’s law: the route does not matter > worked example > p
    "Carbon always burns partly to CO<sub>2</sub>, so Δ<i>H</i> for <span class=\"chem\">C(s) + ½O2(g) -&gt; CO(g)</span> cannot be measured directly. Find it from:": "탄소는 늘 일부가 CO<sub>2</sub>까지 타 버려서 <span class=\"chem\">C(s) + ½O2(g) -&gt; CO(g)</span>의 Δ<i>H</i>는 직접 측정할 수 없어요. 다음 식에서 구해요.",

    // Hess’s law: the route does not matter > worked example > p
    "<span class=\"chem\">C(s) + O2(g) -&gt; CO2(g)</span> &nbsp; Δ<i>H</i><sub>1</sub> = −394 kJ mol<sup>−1</sup>": "<span class=\"chem\">C(s) + O2(g) -&gt; CO2(g)</span> &nbsp; Δ<i>H</i><sub>1</sub> = −394 kJ mol<sup>−1</sup>",

    // Hess’s law: the route does not matter > worked example > p
    "<span class=\"chem\">CO(g) + ½O2(g) -&gt; CO2(g)</span> &nbsp; Δ<i>H</i><sub>2</sub> = −283 kJ mol<sup>−1</sup>": "<span class=\"chem\">CO(g) + ½O2(g) -&gt; CO2(g)</span> &nbsp; Δ<i>H</i><sub>2</sub> = −283 kJ mol<sup>−1</sup>",

    // Hess’s law: the route does not matter > worked example > data-title attribute
    "Check which side each target substance is on": "목표 물질이 각각 어느 쪽에 있는지 확인하기",

    // Hess’s law: the route does not matter > worked example > p
    "C is a reactant in the target and in equation 1, so keep equation 1. CO is a product in the target but a reactant in equation 2, so reverse equation 2.": "목표 반응식과 반응식 1에서 C는 반응물이므로 반응식 1은 그대로 둬요. CO는 목표에서는 생성물인데 반응식 2에서는 반응물이므로 반응식 2는 뒤집어요.",

    // Hess’s law: the route does not matter > worked example > maths line
    "reverse 2: CO<sub>2</sub>(g) → CO(g) + ½O<sub>2</sub>(g) &nbsp; Δ<i>H</i> = +283 kJ mol<sup>−1</sup>": "반응식 2 뒤집기: CO<sub>2</sub>(g) → CO(g) + ½O<sub>2</sub>(g) &nbsp; Δ<i>H</i> = +283 kJ mol<sup>−1</sup>",

    // Hess’s law: the route does not matter > worked example > data-title attribute
    "Add and cancel": "더하고 소거하기",

    // Hess’s law: the route does not matter > worked example > p
    "CO<sub>2</sub> appears on both sides and cancels. O<sub>2</sub> on the left minus ½O<sub>2</sub> on the right leaves ½O<sub>2</sub> on the left.": "CO<sub>2</sub>는 양쪽에 있어서 소거돼요. 왼쪽의 O<sub>2</sub>에서 오른쪽의 ½O<sub>2</sub>를 빼면 왼쪽에 ½O<sub>2</sub>가 남아요.",

    // Hess’s law: the route does not matter > worked example > maths line
    "C(s) + ½O<sub>2</sub>(g) → CO(g) &nbsp; (the target)": "C(s) + ½O<sub>2</sub>(g) → CO(g) &nbsp; (목표)",

    // Hess’s law: the route does not matter > worked example > data-title attribute
    "Add the ΔH values": "ΔH 값 더하기",

    // Hess’s law: the route does not matter > worked example > p
    "The same operations apply to Δ<i>H</i>.": "같은 조작을 Δ<i>H</i>에도 해요.",

    // Hess’s law: the route does not matter > worked example > p
    "Δ<i>H</i> = −111 kJ mol<sup>−1</sup>": "Δ<i>H</i> = −111 kJ mol<sup>−1</sup>",

    // Hess’s law: the route does not matter > aria-label attribute
    "Energy-level diagram to scale. Carbon plus oxygen is at zero, carbon monoxide plus half an oxygen is at minus 111, and carbon dioxide is at minus 394. The direct route is minus 394. The indirect route is delta H, unknown, then minus 283. So delta H is minus 111.": "실제 비율로 그린 에너지 준위 도표. 탄소 + 산소는 0, 일산화 탄소 + 산소 반 분자는 −111, 이산화 탄소는 −394에 있어요. 직접 경로는 −394예요. 간접 경로는 모르는 델타 H와 그다음 −283이에요. 그래서 델타 H는 −111이에요.",

    // Hess’s law: the route does not matter > figure label
    "−394 = ΔH + (−283), so ΔH = −111 kJ mol⁻¹": "−394 = ΔH + (−283)이므로 ΔH = −111 kJ mol⁻¹",

    // Hess’s law: the route does not matter > figcaption
    "The worked example as an energy ladder, drawn to scale. Both routes start and finish at the same levels, so the two routes drop by the same total.": "예제를 에너지 사다리로 그린 거예요(실제 비율). 두 경로는 출발점과 도착점의 준위가 같으므로, 내려가는 총량도 같아요.",

    // Hess’s law: the route does not matter > widget > data-title attribute
    "Hess’s law builder": "헤스 법칙 조립기",

    // Hess’s law: the route does not matter > widget > figcaption
    "Pick a problem. For each given equation, choose whether to reverse it and what to multiply it by. The widget adds your equations, cancels what appears on both sides and tells you when the result is the target.": "문제를 고르세요. 주어진 반응식마다 뒤집을지, 무엇을 곱할지 고르세요. 위젯이 반응식을 더하고, 양쪽에 있는 것을 소거하고, 결과가 목표가 되면 알려 줘요.",

    // Hess’s law: the route does not matter > try it > p
    "Use <span class=\"chem\">S(s) + O2(g) -&gt; SO2(g)</span>, Δ<i>H</i> = −297 kJ mol<sup>−1</sup>, and <span class=\"chem\">2SO2(g) + O2(g) -&gt; 2SO3(g)</span>, Δ<i>H</i> = −198 kJ mol<sup>−1</sup>, to find Δ<i>H</i> for <span class=\"chem\">S(s) + 3/2O2(g) -&gt; SO3(g)</span>.": "다음을 이용해 <span class=\"chem\">S(s) + 3/2O2(g) -&gt; SO3(g)</span>의 Δ<i>H</i>를 구하세요. <span class=\"chem\">S(s) + O2(g) -&gt; SO2(g)</span>, Δ<i>H</i> = −297 kJ mol<sup>−1</sup>; <span class=\"chem\">2SO2(g) + O2(g) -&gt; 2SO3(g)</span>, Δ<i>H</i> = −198 kJ mol<sup>−1</sup>.",

    // Hess’s law: the route does not matter > try it > li
    "The target makes one SO<sub>3</sub>, but the second equation makes two. What do you multiply it by?": "목표에서는 SO<sub>3</sub>가 1개 생기는데, 두 번째 반응식에서는 2개 생겨요. 무엇을 곱해야 할까요?",

    // Hess’s law: the route does not matter > try it > li
    "Keep the first equation; halve the second. Δ<i>H</i> = −297 + ½(−198).": "첫 번째 식은 그대로 두고, 두 번째 식은 반으로 나눠요. Δ<i>H</i> = −297 + ½(−198).",

    // Hess’s law: the route does not matter > try it > maths line
    "½ × second: SO<sub>2</sub>(g) + ½O<sub>2</sub>(g) → SO<sub>3</sub>(g) &nbsp; Δ<i>H</i> = −99 kJ mol<sup>−1</sup>": "½ × 두 번째 식: SO<sub>2</sub>(g) + ½O<sub>2</sub>(g) → SO<sub>3</sub>(g) &nbsp; Δ<i>H</i> = −99 kJ mol<sup>−1</sup>",

    // Hess’s law: the route does not matter > h3
    "Hess’s law in the laboratory": "실험실에서의 헤스 법칙",

    // Hess’s law: the route does not matter > p
    "Some reactions cannot be done in a calorimeter. The reaction of anhydrous copper(II) sulfate with water to form the blue hydrated solid is an example: you cannot add exactly five water molecules to each formula unit. But you can dissolve each solid in water separately and measure both temperature changes (Reactivity 1.1). Both routes end in the same solution, so the difference between the two enthalpy changes is the one you want.": "열량계에서 할 수 없는 반응도 있어요. 무수 황산 구리(II)가 물과 반응해 푸른 수화물 고체가 되는 반응이 그 예예요. 화학식 단위마다 물 분자를 정확히 5개씩 넣을 수는 없거든요. 하지만 두 고체를 각각 물에 녹여서 두 온도 변화를 측정할 수 있어요(Reactivity 1.1). 두 경로는 같은 용액에서 끝나므로, 두 엔탈피 변화의 차가 구하려는 값이에요.",

    // Hess’s law: the route does not matter > common mistake > p
    "The two slips that cost the most marks: reversing an equation but keeping the sign of Δ<i>H</i>, and multiplying an equation by 2 but not its Δ<i>H</i>. Write the new Δ<i>H</i> next to every equation you change, before you add anything.": "가장 많이 점수를 잃는 실수 두 가지는 반응식을 뒤집고도 Δ<i>H</i>의 부호를 그대로 두는 것과, 반응식에 2를 곱하고 Δ<i>H</i>에는 곱하지 않는 것이에요. 반응식을 바꿀 때마다 더하기 전에 새 Δ<i>H</i>를 옆에 써 두세요.",

    // Hess’s law: the route does not matter > exam tip (shown in English + translation) > p
    "Show each manipulated equation with its new Δ<i>H</i>. Markschemes usually give one mark for the correct manipulation (right signs and multiples) and one for the answer with its sign and unit.": "바꾼 반응식마다 새 Δ<i>H</i>를 함께 보이세요. 채점 기준은 보통 올바른 조작(부호와 배수)에 1점, 부호와 단위를 갖춘 답에 1점을 줘요.",

    // Hess’s law: the route does not matter > not needed for IB > p
    "At SL the Hess’s law skill is combining given equations, as here. Calculating Δ<i>H</i> from tables of enthalpies of formation or combustion with the booklet formulas is Additional HL.": "SL에서 헤스 법칙은 이 페이지처럼 주어진 반응식을 합치는 기술이에요. 데이터 부클릿의 식으로 생성 엔탈피나 연소 엔탈피 표에서 Δ<i>H</i>를 계산하는 것은 HL 추가(Additional HL) 내용이에요.",

    // Hess’s law: the route does not matter > data-title attribute
    "Hess’s law: quick check": "헤스 법칙: 간단 점검",

    // Standard enthalpies of formation and combustion > Additional HL > data-toc attribute
    "Formation and combustion": "생성과 연소",

    // Standard enthalpies of formation and combustion > Additional HL > h2
    "Standard enthalpies of formation and combustion": "표준 생성 엔탈피와 표준 연소 엔탈피",

    // Standard enthalpies of formation and combustion > Additional HL > p
    "Instead of listing an enthalpy change for every possible reaction, chemists list two kinds of enthalpy change for each substance. Any other reaction can then be built from these with Hess’s law.": "반응마다 엔탈피 변화를 모두 나열하는 대신, 화학자들은 물질마다 두 종류의 엔탈피 변화를 나열해요. 그러면 다른 모든 반응을 헤스 법칙으로 이 값들에서 만들어 낼 수 있어요.",

    // Standard enthalpies of formation and combustion > Additional HL > p
    "“Standard” (the symbol <sup>⦵</sup>) means standard conditions, 100 kPa and 298 K, with every substance in its <dfn data-def=\"The pure form of a substance that is most stable at 100 kPa and 298 K, for example O2(g), C(s, graphite), H2O(l).\">standard state</dfn>: its most stable form under those conditions.": "“표준”(기호 <sup>⦵</sup>)은 표준 조건, 즉 100 kPa과 298 K에서 모든 물질이 <dfn data-def=\"100 kPa과 298 K에서 가장 안정한 물질의 순수한 형태. 예: O2(g), C(s, 흑연), H2O(l).\">표준 상태 <span class=\"en-term\">(standard state)</span></dfn>에 있다는 뜻이에요. 표준 상태는 그 조건에서 가장 안정한 형태예요.",

    // Standard enthalpies of formation and combustion > Additional HL > data-def attribute
    "The pure form of a substance that is most stable at 100 kPa and 298 K, for example O2(g), C(s, graphite), H2O(l).": "100 kPa과 298 K에서 가장 안정한 물질의 순수한 형태. 예: O2(g), C(s, 흑연), H2O(l).",

    // Standard enthalpies of formation and combustion > Additional HL > h3
    "Formation": "생성",

    // Standard enthalpies of formation and combustion > Additional HL > p
    "The <dfn data-def=\"The enthalpy change when one mole of a compound is formed from its elements in their standard states under standard conditions.\">standard enthalpy of formation</dfn>, Δ<i>H</i><sub>f</sub><sup>⦵</sup>, is the enthalpy change when one mole of a compound is formed from its elements in their standard states under standard conditions.": "<dfn data-def=\"표준 조건에서 표준 상태의 원소로부터 화합물 1몰이 생길 때의 엔탈피 변화.\">표준 생성 엔탈피 <span class=\"en-term\">(standard enthalpy of formation)</span></dfn>, Δ<i>H</i><sub>f</sub><sup>⦵</sup>는 표준 조건에서 표준 상태의 원소로부터 화합물 1몰이 생길 때의 엔탈피 변화예요.",

    // Standard enthalpies of formation and combustion > Additional HL > data-def attribute
    "The enthalpy change when one mole of a compound is formed from its elements in their standard states under standard conditions.": "표준 조건에서 표준 상태의 원소로부터 화합물 1몰이 생길 때의 엔탈피 변화.",

    // Standard enthalpies of formation and combustion > equation > Additional HL > dd
    "carbon in its standard state, graphite": "탄소는 표준 상태인 흑연",

    // Standard enthalpies of formation and combustion > equation > Additional HL > dd
    "diatomic gases, not atoms": "원자가 아니라 이원자 기체",

    // Standard enthalpies of formation and combustion > equation > Additional HL > dt
    "C<sub>2</sub>H<sub>5</sub>OH(l)": "C<sub>2</sub>H<sub>5</sub>OH(l)",

    // Standard enthalpies of formation and combustion > equation > Additional HL > dd
    "exactly one mole of product, so fractions such as ½O<sub>2</sub> are fine": "생성물은 정확히 1몰이므로 ½O<sub>2</sub> 같은 분수 계수도 괜찮아요",

    // Standard enthalpies of formation and combustion > key idea > Additional HL > p
    "The enthalpy of formation of an element in its standard state is zero: forming O<sub>2</sub>(g) from O<sub>2</sub>(g) is no change at all. This is why O<sub>2</sub> drops out of formation calculations. It is not zero for an element in another form, such as O<sub>3</sub>(g) or O(g).": "표준 상태에 있는 원소의 생성 엔탈피는 0이에요. O<sub>2</sub>(g)에서 O<sub>2</sub>(g)를 만드는 것은 아무 변화도 아니니까요. 그래서 생성 엔탈피 계산에서 O<sub>2</sub>는 빠져요. O<sub>3</sub>(g)나 O(g)처럼 다른 형태의 원소는 0이 아니에요.",

    // Standard enthalpies of formation and combustion > Additional HL > h3
    "Combustion": "연소",

    // Standard enthalpies of formation and combustion > Additional HL > p
    "The <dfn data-def=\"The enthalpy change when one mole of a substance is completely burned in oxygen under standard conditions.\">standard enthalpy of combustion</dfn>, Δ<i>H</i><sub>c</sub><sup>⦵</sup>, is the enthalpy change when one mole of a substance is completely burned in oxygen under standard conditions. It is always negative.": "<dfn data-def=\"표준 조건에서 물질 1몰이 산소 속에서 완전히 연소할 때의 엔탈피 변화.\">표준 연소 엔탈피 <span class=\"en-term\">(standard enthalpy of combustion)</span></dfn>, Δ<i>H</i><sub>c</sub><sup>⦵</sup>는 표준 조건에서 물질 1몰이 산소 속에서 완전히 연소할 때의 엔탈피 변화예요. 항상 음수예요.",

    // Standard enthalpies of formation and combustion > Additional HL > data-def attribute
    "The enthalpy change when one mole of a substance is completely burned in oxygen under standard conditions.": "표준 조건에서 물질 1몰이 산소 속에서 완전히 연소할 때의 엔탈피 변화.",

    // Standard enthalpies of formation and combustion > equation > Additional HL > dt
    "CH<sub>3</sub>OH(l)": "CH<sub>3</sub>OH(l)",

    // Standard enthalpies of formation and combustion > equation > Additional HL > dd
    "one mole of the substance burned": "연소하는 물질 1몰",

    // Standard enthalpies of formation and combustion > equation > Additional HL > dt
    "CO<sub>2</sub>(g)": "CO<sub>2</sub>(g)",

    // Standard enthalpies of formation and combustion > equation > Additional HL > dd
    "complete combustion: carbon ends as CO<sub>2</sub>, not CO or C": "완전 연소: 탄소는 CO나 C가 아니라 CO<sub>2</sub>가 돼요",

    // Standard enthalpies of formation and combustion > equation > Additional HL > dd
    "water is a liquid at 298 K": "물은 298 K에서 액체예요",

    // Standard enthalpies of formation and combustion > Additional HL > p
    "Some equations do two jobs. <span class=\"chem\">H2(g) + ½O2(g) -&gt; H2O(l)</span> is both the combustion of hydrogen and the formation of water, so the two values are equal. The same is true for graphite and carbon dioxide.": "한 반응식이 두 가지 역할을 하는 경우가 있어요. <span class=\"chem\">H2(g) + ½O2(g) -&gt; H2O(l)</span>은 수소의 연소이면서 물의 생성이므로 두 값이 같아요. 흑연과 이산화 탄소도 마찬가지예요.",

    // Standard enthalpies of formation and combustion > Additional HL > aria-label attribute
    "Energy-level diagram to scale for ethanol. The elements are at zero. Ethanol plus oxygen is 278 kilojoules per mole lower, the standard enthalpy of formation. Carbon dioxide plus water is at minus 1646. The step from ethanol down to the products is the enthalpy of combustion, minus 1368.": "ethanol의 에너지 준위 도표(실제 비율). 원소는 0에 있어요. Ethanol + 산소는 1몰당 278킬로줄 낮은데, 이것이 표준 생성 엔탈피예요. 이산화 탄소 + 물은 마이너스 1646에 있어요. Ethanol에서 생성물로 내려가는 단계가 연소 엔탈피 마이너스 1368이에요.",

    // Standard enthalpies of formation and combustion > Additional HL > figure label
    // Born–Haber cycles > Additional HL > figure label
    "ΔHf": "ΔHf",

    // Standard enthalpies of formation and combustion > Additional HL > figure label
    "ΔHc": "ΔHc",

    // Standard enthalpies of formation and combustion > Additional HL > figure label
    "2ΔHf(CO₂)": "2ΔHf(CO₂)",

    // Standard enthalpies of formation and combustion > Additional HL > figure label
    "+ 3ΔHf(H₂O)": "+ 3ΔHf(H₂O)",

    // Standard enthalpies of formation and combustion > Additional HL > figcaption
    "Formation and combustion on one ladder, to scale. Δ<i>H</i><sub>f</sub> climbs from the elements to the compound; Δ<i>H</i><sub>c</sub> burns the compound to CO<sub>2</sub> and H<sub>2</sub>O. The data give −1368; tables list −1367.": "생성과 연소를 한 사다리에 나타낸 도표(실제 비율). Δ<i>H</i><sub>f</sub>는 원소에서 화합물로 올라가고, Δ<i>H</i><sub>c</sub>는 화합물을 태워 CO<sub>2</sub>와 H<sub>2</sub>O로 만들어요. 주어진 자료로는 −1368이 나오고, 표에는 −1367이 실려 있어요.",

    // Standard enthalpies of formation and combustion > common mistake > Additional HL > p
    "Four ways to lose the mark for a formation or combustion equation: making 2 mol instead of 1; writing H<sub>2</sub>O(g) instead of H<sub>2</sub>O(l); starting from atoms such as O(g) instead of O<sub>2</sub>(g); and, for combustion, making CO instead of CO<sub>2</sub>.": "생성 반응식이나 연소 반응식에서 점수를 잃는 네 가지 경우예요. 1몰이 아니라 2몰이 생기게 쓰기, H<sub>2</sub>O(l) 대신 H<sub>2</sub>O(g) 쓰기, O<sub>2</sub>(g) 대신 O(g) 같은 원자에서 출발하기, 그리고 연소에서 CO<sub>2</sub> 대신 CO가 생기게 쓰기.",

    // Standard enthalpies of formation and combustion > data booklet note > Additional HL > p
    "Tables of Δ<i>H</i><sub>f</sub><sup>⦵</sup> and Δ<i>H</i><sub>c</sub><sup>⦵</sup> values are in the data booklet, so you do not learn the numbers. On this page they are given with each question; your booklet may differ by a few kJ mol<sup>−1</sup>.": "Δ<i>H</i><sub>f</sub><sup>⦵</sup> 값과 Δ<i>H</i><sub>c</sub><sup>⦵</sup> 값의 표는 데이터 부클릿에 있으니 숫자를 외울 필요는 없어요. 이 페이지에서는 문제마다 값이 주어져요. 부클릿의 값은 몇 kJ mol<sup>−1</sup>쯤 다를 수 있어요.",

    // Standard enthalpies of formation and combustion > Additional HL > data-title attribute
    "Formation and combustion: quick check": "생성과 연소: 간단 점검",

    // Hess’s law with formation and combustion data > Additional HL > data-toc attribute
    "Hess’s law with data": "자료를 이용한 헤스 법칙",

    // Hess’s law with formation and combustion data > Additional HL > h2
    "Hess’s law with formation and combustion data": "생성 엔탈피와 연소 엔탈피 자료를 이용한 헤스 법칙",

    // Hess’s law with formation and combustion data > Additional HL > p
    "Every reaction can go “through the elements”: break the reactants down into their elements, then build the products from them. Every reaction of compounds of C, H and O can also go “through the combustion products”: burn the reactants, and compare with burning the products. These two cycles give the two formulas in the data booklet.": "모든 반응은 “원소를 거쳐서” 갈 수 있어요. 반응물을 원소로 분해한 다음, 그 원소로 생성물을 만들어요. C, H, O 화합물의 반응은 “연소 생성물을 거쳐서”도 갈 수 있어요. 반응물을 태우고, 생성물을 태운 것과 비교해요. 이 두 순환 도식이 데이터 부클릿의 두 식이 돼요.",

    // Hess’s law with formation and combustion data > equation > Additional HL > maths line
    "Δ<i>H</i><sup>⦵</sup> = ΣΔ<i>H</i><sub>f</sub><sup>⦵</sup>(products) − ΣΔ<i>H</i><sub>f</sub><sup>⦵</sup>(reactants)": "Δ<i>H</i><sup>⦵</sup> = ΣΔ<i>H</i><sub>f</sub><sup>⦵</sup>(생성물) − ΣΔ<i>H</i><sub>f</sub><sup>⦵</sup>(반응물)",

    // Hess’s law with formation and combustion data > equation > Additional HL > dt
    "ΣΔ<i>H</i><sub>f</sub><sup>⦵</sup>": "ΣΔ<i>H</i><sub>f</sub><sup>⦵</sup>",

    // Hess’s law with formation and combustion data > equation > Additional HL > dd
    "sum of the enthalpies of formation, each multiplied by its coefficient <span class=\"unit\">kJ mol-1</span>": "각각 계수를 곱한 생성 엔탈피의 합 <span class=\"unit\">kJ mol-1</span>",

    // Hess’s law with formation and combustion data > equation > Additional HL > maths line
    "Δ<i>H</i><sup>⦵</sup> = ΣΔ<i>H</i><sub>c</sub><sup>⦵</sup>(reactants) − ΣΔ<i>H</i><sub>c</sub><sup>⦵</sup>(products)": "Δ<i>H</i><sup>⦵</sup> = ΣΔ<i>H</i><sub>c</sub><sup>⦵</sup>(반응물) − ΣΔ<i>H</i><sub>c</sub><sup>⦵</sup>(생성물)",

    // Hess’s law with formation and combustion data > equation > Additional HL > dt
    "ΣΔ<i>H</i><sub>c</sub><sup>⦵</sup>": "ΣΔ<i>H</i><sub>c</sub><sup>⦵</sup>",

    // Hess’s law with formation and combustion data > equation > Additional HL > dd
    "sum of the enthalpies of combustion, each multiplied by its coefficient <span class=\"unit\">kJ mol-1</span>": "각각 계수를 곱한 연소 엔탈피의 합 <span class=\"unit\">kJ mol-1</span>",

    // Hess’s law with formation and combustion data > data booklet note > Additional HL > p
    "Both formulas are in the data booklet. The skill is to pick the one that matches the data you are given, and to multiply every value by its coefficient.": "두 식 모두 데이터 부클릿에 있어요. 중요한 것은 주어진 자료에 맞는 식을 고르고, 모든 값에 계수를 곱하는 거예요.",

    // Hess’s law with formation and combustion data > Additional HL > p
    "Why are they opposite ways round? In the formation cycle the arrows point <em>up</em> from the elements to both reactants and products. In the combustion cycle the arrows point <em>down</em> from both reactants and products to CO<sub>2</sub> and H<sub>2</sub>O. Going against an arrow changes its sign, so the order flips.": "왜 서로 순서가 반대일까요? 생성 순환에서는 화살표가 원소에서 반응물과 생성물 둘 다로 <em>올라가요</em>. 연소 순환에서는 화살표가 반응물과 생성물 둘 다에서 CO<sub>2</sub>와 H<sub>2</sub>O로 <em>내려가요</em>. 화살표를 거슬러 가면 부호가 바뀌므로 순서가 뒤집혀요.",

    // Hess’s law with formation and combustion data > Additional HL > aria-label attribute
    "Decision map for choosing a method to find an enthalpy change. Average bond enthalpies lead to delta H equals bonds broken minus bonds formed. Other equations with delta H values lead to Hess law: reverse, multiply, add. A table of enthalpies of formation leads to products minus reactants. A table of enthalpies of combustion leads to reactants minus products. The last two are Additional HL, drawn with dashed boxes.": "엔탈피 변화를 구하는 방법을 고르는 판단 도표. 평균 결합 엔탈피는 델타 H = 끊어지는 결합 − 생기는 결합으로 이어져요. 델타 H 값이 있는 다른 반응식은 헤스 법칙(뒤집기, 곱하기, 더하기)으로 이어져요. 생성 엔탈피 표는 생성물 빼기 반응물로 이어져요. 연소 엔탈피 표는 반응물 빼기 생성물로 이어져요. 마지막 두 가지는 HL 추가 내용이며 점선 상자로 그렸어요.",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "Which route?": "어떤 경로?",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "You are given…": "주어진 것…",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "Use…": "쓸 방법…",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "Average bond enthalpies": "평균 결합 엔탈피",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "all species gaseous": "모든 화학종이 기체",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "ΔH = Σ(broken) − Σ(formed)": "ΔH = Σ(끊김) − Σ(생김)",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "SL and HL": "SL과 HL",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "Equations with ΔH values": "ΔH 값이 있는 반응식",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "a cycle you can build": "만들 수 있는 순환 도식",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "reverse, multiply, add": "뒤집기, 곱하기, 더하기",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "A table of ΔHf values": "ΔHf 값의 표",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "elements count as zero": "원소는 0으로 셈",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "Σ(products) − Σ(reactants)": "Σ(생성물) − Σ(반응물)",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "Additional HL": "HL 추가",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "A table of ΔHc values": "ΔHc 값의 표",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "CO₂ and H₂O count as zero": "CO₂와 H₂O는 0으로 셈",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "Σ(reactants) − Σ(products)": "Σ(반응물) − Σ(생성물)",

    // Hess’s law with formation and combustion data > Additional HL > figcaption
    "Look at the data first; the data choose the method. Dashed boxes are Additional HL. If the question gives ionization energies and electron affinities for an ionic solid, the route is a Born–Haber cycle.": "먼저 자료를 보세요. 자료가 방법을 정해 줘요. 점선 상자는 HL 추가 내용이에요. 이온 결합 고체의 이온화 에너지와 전자 친화도가 주어지면 보른–하버 순환을 써요.",

    // Hess’s law with formation and combustion data > widget > Additional HL > data-title attribute
    "Formation or combustion: which way round?": "생성과 연소: 어느 쪽이 먼저일까요?",

    // Hess’s law with formation and combustion data > widget > Additional HL > figcaption
    "Choose a reaction and the kind of data. The cycle shows which way the arrows point. Then try “Swapped order” to see the most common slip: the sign flips.": "반응과 자료의 종류를 고르세요. 순환 도식에서 화살표가 어느 쪽을 향하는지 볼 수 있어요. 그다음 “순서 바꿈”을 눌러 가장 흔한 실수를 보세요. 부호가 뒤집혀요.",

    // Hess’s law with formation and combustion data > worked example > Additional HL > h3
    "From enthalpies of formation": "생성 엔탈피로 구하기",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "Calculate Δ<i>H</i><sup>⦵</sup> for <span class=\"chem\">C2H5OH(l) + 3O2(g) -&gt; 2CO2(g) + 3H2O(l)</span>.": "<span class=\"chem\">C2H5OH(l) + 3O2(g) -&gt; 2CO2(g) + 3H2O(l)</span>의 Δ<i>H</i><sup>⦵</sup>를 계산하세요.",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "Given Δ<i>H</i><sub>f</sub><sup>⦵</sup> / kJ mol<sup>−1</sup>: C<sub>2</sub>H<sub>5</sub>OH(l) −278, CO<sub>2</sub>(g) −394, H<sub>2</sub>O(l) −286.": "주어진 Δ<i>H</i><sub>f</sub><sup>⦵</sup> / kJ mol<sup>−1</sup>: C<sub>2</sub>H<sub>5</sub>OH(l) −278, CO<sub>2</sub>(g) −394, H<sub>2</sub>O(l) −286.",

    // Hess’s law with formation and combustion data > worked example > Additional HL > data-title attribute
    "Sum for the products": "생성물의 합",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "Multiply each value by its coefficient.": "값마다 계수를 곱해요.",

    // Hess’s law with formation and combustion data > worked example > Additional HL > maths line
    "ΣΔ<i>H</i><sub>f</sub>(products) = 2(−394) + 3(−286) = −788 − 858 = −1646 kJ mol<sup>−1</sup>": "ΣΔ<i>H</i><sub>f</sub>(생성물) = 2(−394) + 3(−286) = −788 − 858 = −1646 kJ mol<sup>−1</sup>",

    // Hess’s law with formation and combustion data > worked example > Additional HL > data-title attribute
    "Sum for the reactants": "반응물의 합",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "O<sub>2</sub>(g) is an element in its standard state, so it counts as zero.": "O<sub>2</sub>(g)는 표준 상태의 원소이므로 0으로 셈해요.",

    // Hess’s law with formation and combustion data > worked example > Additional HL > maths line
    "ΣΔ<i>H</i><sub>f</sub>(reactants) = −278 + 3(0) = −278 kJ mol<sup>−1</sup>": "ΣΔ<i>H</i><sub>f</sub>(반응물) = −278 + 3(0) = −278 kJ mol<sup>−1</sup>",

    // Hess’s law with formation and combustion data > worked example > Additional HL > data-title attribute
    "Products minus reactants": "생성물 빼기 반응물",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "Write the bracket round the negative number so the two minus signs are not lost.": "음수에는 괄호를 쳐서 마이너스 부호 두 개를 놓치지 않게 해요.",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "Δ<i>H</i><sup>⦵</sup> = −1368 kJ mol<sup>−1</sup>. This is the enthalpy of combustion of ethanol; tables give −1367, the same within rounding.": "Δ<i>H</i><sup>⦵</sup> = −1368 kJ mol<sup>−1</sup>. 이것은 ethanol의 연소 엔탈피예요. 표에는 −1367이 실려 있고, 반올림 범위에서 같아요.",

    // Hess’s law with formation and combustion data > Additional HL > aria-label attribute
    "Hess cycle for the formation-data worked example. Reactants ethanol and oxygen top left, products carbon dioxide and water top right, elements in their standard states at the bottom. Arrows up from the elements to the reactants, minus 278, and to the products, minus 1646. The top arrow, delta H, is minus 1646 minus minus 278, which is minus 1368.": "생성 자료 예제의 헤스 순환. 왼쪽 위에 반응물 ethanol과 산소, 오른쪽 위에 생성물 이산화 탄소와 물, 아래에 표준 상태의 원소. 원소에서 반응물로 올라가는 화살표는 마이너스 278, 생성물로 올라가는 화살표는 마이너스 1646. 위쪽 화살표인 델타 H는 마이너스 1646 빼기 마이너스 278이고, 이것은 마이너스 1368이에요.",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "elements in standard states": "표준 상태의 원소",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "ΣΔHf = −278": "ΣΔHf = −278",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "ΣΔHf = −1646": "ΣΔHf = −1646",

    // Hess’s law with formation and combustion data > Additional HL > figcaption
    "Formation data: both arrows start at the elements, so Δ<i>H</i> = Σ products − Σ reactants.": "생성 자료: 두 화살표가 모두 원소에서 시작하므로 Δ<i>H</i> = Σ 생성물 − Σ 반응물.",

    // Hess’s law with formation and combustion data > worked example > Additional HL > h3
    "From enthalpies of combustion": "연소 엔탈피로 구하기",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "Carbon and hydrogen do not react cleanly to give methane, so its enthalpy of formation is found from combustion data. Calculate Δ<i>H</i><sub>f</sub><sup>⦵</sup> of CH<sub>4</sub>(g).": "탄소와 수소는 깨끗하게 반응해 methane이 되지 않아서, methane의 생성 엔탈피는 연소 자료로 구해요. CH<sub>4</sub>(g)의 Δ<i>H</i><sub>f</sub><sup>⦵</sup>를 계산하세요.",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "Given Δ<i>H</i><sub>c</sub><sup>⦵</sup> / kJ mol<sup>−1</sup>: C(s) −394, H<sub>2</sub>(g) −286, CH<sub>4</sub>(g) −891.": "주어진 Δ<i>H</i><sub>c</sub><sup>⦵</sup> / kJ mol<sup>−1</sup>: C(s) −394, H<sub>2</sub>(g) −286, CH<sub>4</sub>(g) −891.",

    // Hess’s law with formation and combustion data > worked example > Additional HL > data-title attribute
    "Write the target equation": "목표 반응식 쓰기",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "An enthalpy of formation: one mole of methane from its elements.": "생성 엔탈피이므로, 원소에서 methane 1몰이 생기는 반응이에요.",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "Both elements burn, so both have a value. Multiply by the coefficients.": "두 원소 모두 타므로 둘 다 값이 있어요. 계수를 곱해요.",

    // Hess’s law with formation and combustion data > worked example > Additional HL > maths line
    "ΣΔ<i>H</i><sub>c</sub>(reactants) = −394 + 2(−286) = −966 kJ mol<sup>−1</sup>": "ΣΔ<i>H</i><sub>c</sub>(반응물) = −394 + 2(−286) = −966 kJ mol<sup>−1</sup>",

    // Hess’s law with formation and combustion data > worked example > Additional HL > data-title attribute
    "Reactants minus products": "반응물 빼기 생성물",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "With combustion data the order is reversed compared with formation data.": "연소 자료에서는 생성 자료와 순서가 반대예요.",

    // Hess’s law with formation and combustion data > worked example > Additional HL > p
    "Δ<i>H</i><sub>f</sub><sup>⦵</sup>(CH<sub>4</sub>) = −75 kJ mol<sup>−1</sup>": "Δ<i>H</i><sub>f</sub><sup>⦵</sup>(CH<sub>4</sub>) = −75 kJ mol<sup>−1</sup>",

    // Hess’s law with formation and combustion data > Additional HL > aria-label attribute
    "Hess cycle for the combustion-data worked example. Reactants carbon and hydrogen top left, product methane top right, carbon dioxide and water at the bottom. Arrows down from the reactants, minus 966, and from methane, minus 891. The enthalpy of formation of methane is minus 966 minus minus 891, which is minus 75.": "연소 자료 예제의 헤스 순환. 왼쪽 위에 반응물 탄소와 수소, 오른쪽 위에 생성물 methane, 아래에 이산화 탄소와 물. 반응물에서 내려가는 화살표는 마이너스 966, methane에서 내려가는 화살표는 마이너스 891. Methane의 생성 엔탈피는 마이너스 966 빼기 마이너스 891이고, 이것은 마이너스 75예요.",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "ΣΔHc = −966": "ΣΔHc = −966",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "ΣΔHc = −891": "ΣΔHc = −891",

    // Hess’s law with formation and combustion data > Additional HL > figure label
    "ΔHf = −966 − (−891)": "ΔHf = −966 − (−891)",

    // Hess’s law with formation and combustion data > Additional HL > figcaption
    "Combustion data: both arrows end at CO<sub>2</sub> and H<sub>2</sub>O, so Δ<i>H</i> = Σ reactants − Σ products.": "연소 자료: 두 화살표가 모두 CO<sub>2</sub>와 H<sub>2</sub>O에서 끝나므로 Δ<i>H</i> = Σ 반응물 − Σ 생성물.",

    // Hess’s law with formation and combustion data > try it > Additional HL > p
    "Calculate the standard enthalpy of combustion of propane, <span class=\"chem\">C3H8(g) + 5O2(g) -&gt; 3CO2(g) + 4H2O(l)</span>, from these given Δ<i>H</i><sub>f</sub><sup>⦵</sup> values in kJ mol<sup>−1</sup>: C<sub>3</sub>H<sub>8</sub>(g) −104, CO<sub>2</sub>(g) −394, H<sub>2</sub>O(l) −286.": "propane의 표준 연소 엔탈피(<span class=\"chem\">C3H8(g) + 5O2(g) -&gt; 3CO2(g) + 4H2O(l)</span>)를 주어진 Δ<i>H</i><sub>f</sub><sup>⦵</sup> 값(단위 kJ mol<sup>−1</sup>)으로 계산하세요: C<sub>3</sub>H<sub>8</sub>(g) −104, CO<sub>2</sub>(g) −394, H<sub>2</sub>O(l) −286.",

    // Hess’s law with formation and combustion data > try it > Additional HL > li
    "Formation data: products minus reactants. O<sub>2</sub> counts as zero.": "생성 자료: 생성물 빼기 반응물. O<sub>2</sub>는 0으로 셈해요.",

    // Hess’s law with formation and combustion data > try it > Additional HL > li
    "Products: 3(−394) + 4(−286). Reactants: −104.": "생성물: 3(−394) + 4(−286). 반응물: −104.",

    // Hess’s law with formation and combustion data > try it > Additional HL > maths line
    "ΣΔ<i>H</i><sub>f</sub>(products) = −1182 − 1144 = −2326 kJ mol<sup>−1</sup>": "ΣΔ<i>H</i><sub>f</sub>(생성물) = −1182 − 1144 = −2326 kJ mol<sup>−1</sup>",

    // Hess’s law with formation and combustion data > try it > Additional HL > p
    "Tables of combustion data give −2219 kJ mol<sup>−1</sup>; the small difference is rounding in the data.": "연소 엔탈피 표에는 −2219 kJ mol<sup>−1</sup>이 실려 있어요. 작은 차이는 자료의 반올림 때문이에요.",

    // Hess’s law with formation and combustion data > common mistake > Additional HL > p
    "The two commonest slips: using “products − reactants” with combustion data, which flips the sign; and giving O<sub>2</sub> a non-zero enthalpy of formation. O<sub>2</sub>, H<sub>2</sub>, N<sub>2</sub> and C(graphite) are elements in their standard states, so their Δ<i>H</i><sub>f</sub><sup>⦵</sup> is zero. In combustion data, CO<sub>2</sub> and H<sub>2</sub>O cannot burn further, so they count as zero too.": "가장 흔한 실수 두 가지는 연소 자료에 “생성물 − 반응물”을 써서 부호가 뒤집히는 것과, O<sub>2</sub>의 생성 엔탈피를 0이 아닌 값으로 쓰는 것이에요. O<sub>2</sub>, H<sub>2</sub>, N<sub>2</sub>, C(흑연)은 표준 상태의 원소이므로 Δ<i>H</i><sub>f</sub><sup>⦵</sup>가 0이에요. 연소 자료에서는 CO<sub>2</sub>와 H<sub>2</sub>O가 더는 탈 수 없으므로 이것도 0으로 셈해요.",

    // Hess’s law with formation and combustion data > exam tip (shown in English + translation) > Additional HL > p
    "Write the formula you are using before you substitute. Markschemes usually say “Award [2] for correct final answer”, but if the answer is wrong, a correctly written sum with coefficients can still earn the first mark.": "값을 대입하기 전에 쓰려는 식을 먼저 쓰세요. 채점 기준에는 보통 “Award [2] for correct final answer(정답이면 [2]점)”라고 되어 있지만, 답이 틀려도 계수를 포함해 올바르게 쓴 합은 첫 번째 점수를 받을 수 있어요.",

    // Hess’s law with formation and combustion data > Additional HL > data-title attribute
    "Formation and combustion data: quick check": "생성과 연소 자료: 간단 점검",

    // Born–Haber cycles > Additional HL > data-toc attribute
    // Born–Haber cycles > Additional HL > h2
    "Born–Haber cycles": "보른–하버 순환",

    // Born–Haber cycles > Additional HL > p
    "The lattice enthalpy of an ionic compound cannot be measured directly: you cannot pull a crystal apart into separate gaseous ions in a calorimeter. A <dfn data-def=\"An energy cycle, an application of Hess’s law, that links the enthalpy of formation of an ionic compound to the steps that turn its elements into gaseous ions.\">Born–Haber cycle</dfn> is a Hess’s law cycle that finds it from values that can be measured.": "이온 결합 화합물의 격자 엔탈피는 직접 측정할 수 없어요. 열량계에서 결정을 떼어 내어 기체 이온으로 만들 수는 없으니까요. <dfn data-def=\"헤스 법칙을 적용한 에너지 순환으로, 이온 결합 화합물의 생성 엔탈피를 그 원소가 기체 이온이 되는 단계들과 연결한다.\">보른–하버 순환 <span class=\"en-term\">(Born–Haber cycle)</span></dfn>은 측정할 수 있는 값으로 격자 엔탈피를 구하는 헤스 법칙의 순환 도식이에요.",

    // Born–Haber cycles > Additional HL > data-def attribute
    "An energy cycle, an application of Hess’s law, that links the enthalpy of formation of an ionic compound to the steps that turn its elements into gaseous ions.": "헤스 법칙을 적용한 에너지 순환으로, 이온 결합 화합물의 생성 엔탈피를 그 원소가 기체 이온이 되는 단계들과 연결한다.",

    // Born–Haber cycles > Additional HL > p
    "The idea: there are two routes from the elements to the solid ionic compound.": "아이디어는 이래요. 원소에서 고체 이온 결합 화합물까지 가는 경로가 두 가지 있어요.",

    // Born–Haber cycles > Additional HL > li
    "<b>Direct:</b> the enthalpy of formation, Δ<i>H</i><sub>f</sub>.": "<b>직접 경로:</b> 생성 엔탈피 Δ<i>H</i><sub>f</sub>.",

    // Born–Haber cycles > Additional HL > li
    "<b>Indirect:</b> turn the elements into gaseous atoms, turn the atoms into gaseous ions, then let the ions come together into the lattice.": "<b>간접 경로:</b> 원소를 기체 원자로 만들고, 원자를 기체 이온으로 만든 다음, 이온이 모여 격자를 이루게 해요.",

    // Born–Haber cycles > Additional HL > h3
    "The steps and their names": "단계와 그 이름",

    // Born–Haber cycles > table > Additional HL > caption
    "Steps in the Born–Haber cycle for sodium chloride": "염화 나트륨의 보른–하버 순환 단계",

    // Born–Haber cycles > table > Additional HL > th
    "Name": "이름",

    // Born–Haber cycles > table > Additional HL > th
    "Equation": "반응식",

    // Born–Haber cycles > table > Additional HL > th
    "Enthalpy of atomization of Na (given)": "Na의 원자화 엔탈피(주어짐)",

    // Born–Haber cycles > table > Additional HL > td
    "<span class=\"chem\">Na(s) -&gt; Na(g)</span>": "<span class=\"chem\">Na(s) -&gt; Na(g)</span>",

    // Born–Haber cycles > table > Additional HL > th
    "Enthalpy of atomization of Cl: ½ × Cl–Cl bond enthalpy (given 242)": "Cl의 원자화 엔탈피: ½ × Cl–Cl 결합 엔탈피(주어진 값 242)",

    // Born–Haber cycles > table > Additional HL > td
    "<span class=\"chem\">½Cl2(g) -&gt; Cl(g)</span>": "<span class=\"chem\">½Cl2(g) -&gt; Cl(g)</span>",

    // Born–Haber cycles > table > Additional HL > th
    "First ionization energy of Na": "Na의 제1 이온화 에너지",

    // Born–Haber cycles > table > Additional HL > td
    "<span class=\"chem\">Na(g) -&gt; Na+(g) + e-</span>": "<span class=\"chem\">Na(g) -&gt; Na+(g) + e-</span>",

    // Born–Haber cycles > table > Additional HL > th
    "First electron affinity of Cl": "Cl의 제1 전자 친화도",

    // Born–Haber cycles > table > Additional HL > td
    "<span class=\"chem\">Cl(g) + e- -&gt; Cl-(g)</span>": "<span class=\"chem\">Cl(g) + e- -&gt; Cl-(g)</span>",

    // Born–Haber cycles > table > Additional HL > th
    "Enthalpy of formation of NaCl (given)": "NaCl의 생성 엔탈피(주어짐)",

    // Born–Haber cycles > table > Additional HL > td
    "<span class=\"chem\">Na(s) + ½Cl2(g) -&gt; NaCl(s)</span>": "<span class=\"chem\">Na(s) + ½Cl2(g) -&gt; NaCl(s)</span>",

    // Born–Haber cycles > table > Additional HL > th
    "Lattice enthalpy of NaCl (data booklet)": "NaCl의 격자 엔탈피(데이터 부클릿)",

    // Born–Haber cycles > table > Additional HL > td
    "<span class=\"chem\">NaCl(s) -&gt; Na+(g) + Cl-(g)</span>": "<span class=\"chem\">NaCl(s) -&gt; Na+(g) + Cl-(g)</span>",

    // Born–Haber cycles > Additional HL > p
    "The <dfn data-def=\"The enthalpy change when one mole of gaseous atoms is formed from an element in its standard state.\">enthalpy of atomization</dfn> makes one mole of gaseous atoms from an element in its standard state. For a metal it is the same as sublimation. For a diatomic gas such as Cl<sub>2</sub> or O<sub>2</sub> it is half the bond enthalpy, because one mole of bonds gives two moles of atoms.": "<dfn data-def=\"표준 상태의 원소로부터 기체 원자 1몰이 생길 때의 엔탈피 변화.\">원자화 엔탈피 <span class=\"en-term\">(enthalpy of atomization)</span></dfn>는 표준 상태의 원소로부터 기체 원자 1몰을 만드는 엔탈피 변화예요. 금속에서는 승화 엔탈피와 같아요. Cl<sub>2</sub>나 O<sub>2</sub> 같은 이원자 기체에서는 결합 엔탈피의 절반이에요. 결합 1몰에서 원자 2몰이 생기기 때문이에요.",

    // Born–Haber cycles > Additional HL > data-def attribute
    "The enthalpy change when one mole of gaseous atoms is formed from an element in its standard state.": "표준 상태의 원소로부터 기체 원자 1몰이 생길 때의 엔탈피 변화.",

    // Born–Haber cycles > Additional HL > p
    "The <dfn data-def=\"The enthalpy change when one mole of a solid ionic compound is separated into its gaseous ions. Always positive in the IB data booklet.\">lattice enthalpy</dfn>, Δ<i>H</i><sub>latt</sub>, is the enthalpy change when one mole of a solid ionic compound is separated into its gaseous ions. It is always endothermic, because the ions attract each other.": "<dfn data-def=\"고체 이온 결합 화합물 1몰을 기체 이온으로 분리할 때의 엔탈피 변화. IB 데이터 부클릿에서는 항상 양수이다.\">격자 엔탈피 <span class=\"en-term\">(lattice enthalpy)</span></dfn>, Δ<i>H</i><sub>latt</sub>은 고체 이온 결합 화합물 1몰을 기체 이온으로 분리할 때의 엔탈피 변화예요. 이온끼리 끌어당기므로 항상 흡열 과정이에요.",

    // Born–Haber cycles > Additional HL > data-def attribute
    "The enthalpy change when one mole of a solid ionic compound is separated into its gaseous ions. Always positive in the IB data booklet.": "고체 이온 결합 화합물 1몰을 기체 이온으로 분리할 때의 엔탈피 변화. IB 데이터 부클릿에서는 항상 양수이다.",

    // Born–Haber cycles > data booklet note > Additional HL > p
    "First ionization energies and electron affinities are in the data booklet, and so are lattice enthalpies, listed as positive values: NaCl 790, MgO 3791 kJ mol<sup>−1</sup>. The second electron affinity of oxygen (+753 kJ mol<sup>−1</sup> on this page) is a textbook value that sources quote slightly differently (about +744 to +800), so treat it as a value you are given. Other values, such as atomization enthalpies of metals and second ionization energies, are given in the question.": "제1 이온화 에너지와 전자 친화도는 데이터 부클릿에 있어요. 격자 엔탈피도 양수 값으로 실려 있어요: NaCl 790, MgO 3791 kJ mol<sup>−1</sup>. 산소의 제2 전자 친화도(이 페이지에서는 +753 kJ mol<sup>−1</sup>)는 교과서 값이고, 출처마다 값이 조금씩 달라요(약 +744에서 +800). 그러니 주어진 값으로 받아들이세요. 금속의 원자화 엔탈피나 제2 이온화 에너지 같은 다른 값은 문제에서 주어져요.",

    // Born–Haber cycles > common mistake > Additional HL > p
    "Some textbooks define lattice enthalpy the other way round, as ions forming the lattice (−790 kJ mol<sup>−1</sup>). The IB booklet uses the separation of the lattice, so it is positive. Mixing the two conventions flips the sign in your cycle algebra.": "교재에 따라서는 격자 엔탈피를 반대로, 이온이 격자를 이룰 때의 값(−790 kJ mol<sup>−1</sup>)으로 정의해요. IB 부클릿은 격자를 분리하는 쪽으로 정의하므로 양수예요. 두 약속을 섞으면 순환 계산에서 부호가 뒤집혀요.",

    // Born–Haber cycles > Additional HL > h3
    "Reading the cycle": "순환 읽기",

    // Born–Haber cycles > Additional HL > p
    "Going round the cycle and back to the start, the total enthalpy change is zero. That gives one equation to solve for whichever value is missing:": "순환을 한 바퀴 돌아 출발점으로 돌아오면 엔탈피 변화의 합은 0이에요. 그래서 빠진 값 하나를 구할 수 있는 식이 하나 나와요.",

    // Born–Haber cycles > equation > Additional HL > maths line
    "Δ<i>H</i><sub>f</sub> = Δ<i>H</i><sub>at</sub>(metal) + IE + Δ<i>H</i><sub>at</sub>(non-metal) + EA − Δ<i>H</i><sub>latt</sub>": "Δ<i>H</i><sub>f</sub> = Δ<i>H</i><sub>at</sub>(금속) + IE + Δ<i>H</i><sub>at</sub>(비금속) + EA − Δ<i>H</i><sub>latt</sub>",

    // Born–Haber cycles > equation > Additional HL > dt
    "Δ<i>H</i><sub>f</sub>": "Δ<i>H</i><sub>f</sub>",

    // Born–Haber cycles > equation > Additional HL > dd
    "enthalpy of formation of the solid compound <span class=\"unit\">kJ mol-1</span>": "고체 화합물의 생성 엔탈피 <span class=\"unit\">kJ mol-1</span>",

    // Born–Haber cycles > equation > Additional HL > dt
    "Δ<i>H</i><sub>at</sub>": "Δ<i>H</i><sub>at</sub>",

    // Born–Haber cycles > equation > Additional HL > dd
    "enthalpies of atomization, multiplied by the number of atoms in the formula <span class=\"unit\">kJ mol-1</span>": "원자화 엔탈피에 화학식 속 원자 수를 곱한 값 <span class=\"unit\">kJ mol-1</span>",

    // Born–Haber cycles > equation > Additional HL > dt
    "IE": "IE",

    // Born–Haber cycles > equation > Additional HL > dd
    "ionization energies of the metal (first, and second for a 2+ ion) <span class=\"unit\">kJ mol-1</span>": "금속의 이온화 에너지(제1, 2+ 이온이면 제2도) <span class=\"unit\">kJ mol-1</span>",

    // Born–Haber cycles > equation > Additional HL > dt
    "EA": "EA",

    // Born–Haber cycles > equation > Additional HL > dd
    "electron affinities of the non-metal (first, and second for a 2− ion) <span class=\"unit\">kJ mol-1</span>": "비금속의 전자 친화도(제1, 2− 이온이면 제2도) <span class=\"unit\">kJ mol-1</span>",

    // Born–Haber cycles > equation > Additional HL > dt
    "Δ<i>H</i><sub>latt</sub>": "Δ<i>H</i><sub>latt</sub>",

    // Born–Haber cycles > equation > Additional HL > dd
    "lattice enthalpy, positive <span class=\"unit\">kJ mol-1</span>": "격자 엔탈피, 양수 <span class=\"unit\">kJ mol-1</span>",

    // Born–Haber cycles > Additional HL > p
    "The lattice enthalpy is subtracted because its arrow points up from the solid to the ions, against the direction of travel from elements to compound.": "격자 엔탈피를 빼는 이유는 화살표가 고체에서 이온 쪽, 즉 위를 향해 있어서 원소에서 화합물로 가는 진행 방향과 반대이기 때문이에요.",

    // Born–Haber cycles > widget > Additional HL > data-title attribute
    "Born–Haber cycle explorer": "보른–하버 순환 탐색기",

    // Born–Haber cycles > widget > Additional HL > figcaption
    "Build a cycle one step at a time, or switch to “Find the unknown”: one value is hidden and you work it out from the rest. Compare NaCl with MgCl<sub>2</sub> and MgO to see the extra steps for 2+ and 2− ions.": "순환을 한 단계씩 만들어 보거나 “미지수 구하기”로 바꿔 보세요. 값 하나가 가려져 있고, 나머지 값으로 그것을 구해요. NaCl을 MgCl<sub>2</sub>, MgO와 비교하면 2+ 이온과 2− 이온에서 단계가 늘어나는 것을 볼 수 있어요.",

    // Born–Haber cycles > worked example > Additional HL > h3
    "Lattice enthalpy of sodium chloride": "염화 나트륨의 격자 엔탈피",

    // Born–Haber cycles > worked example > Additional HL > p
    "Use the values in the table above, without the booklet lattice enthalpy, to determine the lattice enthalpy of NaCl.": "위 표의 값을 쓰되 부클릿의 격자 엔탈피는 쓰지 않고, NaCl의 격자 엔탈피를 구하세요.",

    // Born–Haber cycles > worked example > Additional HL > data-title attribute
    "Add the steps from elements to gaseous ions": "원소에서 기체 이온까지 단계 더하기",

    // Born–Haber cycles > worked example > Additional HL > p
    "Up arrows are positive, down arrows negative.": "위로 가는 화살표는 양수, 아래로 가는 화살표는 음수예요.",

    // Born–Haber cycles > worked example > Additional HL > data-title attribute
    "Use the cycle equation": "순환 식 쓰기",

    // Born–Haber cycles > worked example > Additional HL > p
    "The two routes from the elements to NaCl(s) must have the same total.": "원소에서 NaCl(s)까지 가는 두 경로의 합은 같아야 해요.",

    // Born–Haber cycles > worked example > Additional HL > data-title attribute
    "Solve, and check the sign": "풀고, 부호 확인하기",

    // Born–Haber cycles > worked example > Additional HL > p
    "A lattice enthalpy in the booklet convention must be positive.": "부클릿 방식의 격자 엔탈피는 양수여야 해요.",

    // Born–Haber cycles > worked example > Additional HL > p
    "Δ<i>H</i><sub>latt</sub>(NaCl) = +786 kJ mol<sup>−1</sup>. The booklet gives +790: the values in a cycle come from different measurements, so they rarely close exactly.": "Δ<i>H</i><sub>latt</sub>(NaCl) = +786 kJ mol<sup>−1</sup>. 부클릿에는 +790이 실려 있어요. 순환에 쓰는 값은 서로 다른 측정에서 나온 것이라 정확히 맞아떨어지는 일이 드물어요.",

    // Born–Haber cycles > Additional HL > aria-label attribute
    "Waterfall energy diagram for sodium chloride, drawn to scale. From the elements at zero: atomize sodium plus 107, atomize chlorine plus 121, first ionization energy of sodium plus 496, first electron affinity of chlorine minus 349, then the gaseous ions fall by 786 into the solid lattice. The total from the elements to NaCl solid is the enthalpy of formation, minus 411.": "염화 나트륨의 폭포형 에너지 도표(실제 비율). 0에 있는 원소에서 시작해 나트륨 원자화 플러스 107, 염소 원자화 플러스 121, 나트륨의 제1 이온화 에너지 플러스 496, 염소의 제1 전자 친화도 마이너스 349가 이어지고, 그다음 기체 이온이 786 내려가 고체 격자가 돼요. 원소에서 고체 NaCl까지의 합계가 생성 엔탈피 마이너스 411이에요.",

    // Born–Haber cycles > Additional HL > figure label
    "atomize": "원자화",

    // Born–Haber cycles > Additional HL > figure label
    "first IE": "제1 IE",

    // Born–Haber cycles > Additional HL > figure label
    "first EA": "제1 EA",

    // Born–Haber cycles > Additional HL > figure label
    "ions →": "이온 →",

    // Born–Haber cycles > Additional HL > figure label
    "lattice": "격자",

    // Born–Haber cycles > Additional HL > figure label
    "elements: 0": "원소: 0",

    // Born–Haber cycles > Additional HL > figcaption
    "The sodium chloride cycle drawn to scale. Bars up cost energy, bars down release it. The fifth bar is the reverse of lattice enthalpy: the cycle gives +786 kJ mol<sup>−1</sup> for the separation (booklet value +790, for comparison only).": "염화 나트륨 순환을 실제 비율로 그렸어요. 위로 가는 막대는 에너지를 쓰고, 아래로 가는 막대는 에너지를 내놓아요. 다섯 번째 막대는 격자 엔탈피의 반대 과정이에요. 순환에서는 분리 과정이 +786 kJ mol<sup>−1</sup>로 나와요(부클릿 값 +790은 비교용이에요).",

    // Born–Haber cycles > Additional HL > h3
    "Divalent ions: count every step": "2가 이온: 모든 단계 세기",

    // Born–Haber cycles > Additional HL > p
    "For a 2+ metal ion the cycle needs the first <em>and</em> second ionization energies. For an oxide ion it needs the first electron affinity of oxygen, which is negative, and the second, which is <b>positive</b>: the second electron is pushed onto a negative ion and repelled. For a formula such as MgCl<sub>2</sub>, everything about chlorine happens twice.": "2+ 금속 이온에는 제1 이온화 에너지 <em>와</em> 제2 이온화 에너지가 필요해요. 산화 이온에는 산소의 제1 전자 친화도(음수)와 제2 전자 친화도(<b>양수</b>)가 필요해요. 이미 음전하를 띤 이온에 전자를 밀어 넣으니 반발이 생기기 때문이에요. MgCl<sub>2</sub> 같은 화학식에서는 염소와 관련된 모든 단계가 두 번씩 일어나요.",

    // Born–Haber cycles > worked example > Additional HL > h3
    "Lattice enthalpy of magnesium oxide": "산화 마그네슘의 격자 엔탈피",

    // Born–Haber cycles > worked example > Additional HL > p
    "Values in kJ mol<sup>−1</sup>: atomization of Mg +148 (given); ½ × O=O bond enthalpy +249; first and second ionization energies of Mg +738 and +1451 (second given); first and second electron affinities of O −141 and +753; Δ<i>H</i><sub>f</sub>(MgO) −602 (given). Determine the lattice enthalpy of MgO.": "단위는 kJ mol<sup>−1</sup>: Mg의 원자화 +148(주어짐), ½ × O=O 결합 엔탈피 +249, Mg의 제1, 제2 이온화 에너지 +738, +1451(제2는 주어짐), O의 제1, 제2 전자 친화도 −141, +753, Δ<i>H</i><sub>f</sub>(MgO) −602(주어짐). MgO의 격자 엔탈피를 구하세요.",

    // Born–Haber cycles > worked example > Additional HL > data-title attribute
    "Make the gaseous atoms": "기체 원자 만들기",

    // Born–Haber cycles > worked example > Additional HL > p
    "One Mg atom and one O atom: half a mole of O<sub>2</sub> bonds.": "Mg 원자 1개와 O 원자 1개: O<sub>2</sub> 결합 ½몰이에요.",

    // Born–Haber cycles > worked example > Additional HL > data-title attribute
    "Make the gaseous ions": "기체 이온 만들기",

    // Born–Haber cycles > worked example > Additional HL > p
    "Mg<sup>2+</sup> needs two ionization energies; O<sup>2−</sup> needs two electron affinities.": "Mg<sup>2+</sup>에는 이온화 에너지 두 개, O<sup>2−</sup>에는 전자 친화도 두 개가 필요해요.",

    // Born–Haber cycles > worked example > Additional HL > maths line
    "total to Mg<sup>2+</sup>(g) + O<sup>2−</sup>(g) = 397 + 2801 = +3198 kJ mol<sup>−1</sup>": "Mg<sup>2+</sup>(g) + O<sup>2−</sup>(g)까지의 합계 = 397 + 2801 = +3198 kJ mol<sup>−1</sup>",

    // Born–Haber cycles > worked example > Additional HL > data-title attribute
    "Close the cycle": "순환 닫기",

    // Born–Haber cycles > worked example > Additional HL > p
    "Δ<i>H</i><sub>f</sub> = (sum of steps) − Δ<i>H</i><sub>latt</sub>.": "Δ<i>H</i><sub>f</sub> = (단계의 합) − Δ<i>H</i><sub>latt</sub>.",

    // Born–Haber cycles > worked example > Additional HL > p
    "Δ<i>H</i><sub>latt</sub>(MgO) = +3800 kJ mol<sup>−1</sup> (booklet: +3791), almost five times that of NaCl.": "Δ<i>H</i><sub>latt</sub>(MgO) = +3800 kJ mol<sup>−1</sup>(부클릿: +3791)로, NaCl의 거의 다섯 배예요.",

    // Born–Haber cycles > try it > Additional HL > p
    "Determine the lattice enthalpy of calcium chloride, CaCl<sub>2</sub>. Values in kJ mol<sup>−1</sup>: atomization of Ca +178 (given); Cl–Cl bond enthalpy 242 (given); first and second ionization energies of Ca +590 and +1145 (second given); first electron affinity of Cl −349; Δ<i>H</i><sub>f</sub>(CaCl<sub>2</sub>) −796 (given).": "염화 칼슘 CaCl<sub>2</sub>의 격자 엔탈피를 구하세요. 단위는 kJ mol<sup>−1</sup>: Ca의 원자화 +178(주어짐), Cl–Cl 결합 엔탈피 242(주어짐), Ca의 제1, 제2 이온화 에너지 +590, +1145(제2는 주어짐), Cl의 제1 전자 친화도 −349, Δ<i>H</i><sub>f</sub>(CaCl<sub>2</sub>) −796(주어짐).",

    // Born–Haber cycles > try it > Additional HL > li
    "Two chloride ions: atomize two Cl atoms (2 × ½ × 242) and add two electron affinities (2 × −349).": "염화 이온이 두 개예요. Cl 원자 2개를 원자화하고(2 × ½ × 242) 전자 친화도 2개를 더해요(2 × −349).",

    // Born–Haber cycles > try it > Additional HL > li
    "Sum of steps = 178 + 242 + 590 + 1145 − 698. Then Δ<i>H</i><sub>latt</sub> = sum − Δ<i>H</i><sub>f</sub>.": "단계의 합 = 178 + 242 + 590 + 1145 − 698. 그다음 Δ<i>H</i><sub>latt</sub> = 합 − Δ<i>H</i><sub>f</sub>.",

    // Born–Haber cycles > try it > Additional HL > maths line
    "sum = 178 + 2(121) + 590 + 1145 + 2(−349) = +1457 kJ mol<sup>−1</sup>": "합 = 178 + 2(121) + 590 + 1145 + 2(−349) = +1457 kJ mol<sup>−1</sup>",

    // Born–Haber cycles > try it > Additional HL > p
    "The booklet lists +2271 kJ mol<sup>−1</sup>; the difference comes from combining data from different sources.": "부클릿에는 +2271 kJ mol<sup>−1</sup>이 실려 있어요. 차이는 출처가 다른 자료를 합쳤기 때문이에요.",

    // Born–Haber cycles > Additional HL > h3
    "What the numbers tell you": "숫자가 말해 주는 것",

    // Born–Haber cycles > Additional HL > p
    "Lattice enthalpy measures the strength of the ionic bonding (Structure 2.1). It is larger when the ions have <b>higher charges</b> and <b>smaller ionic radii</b>, because the ions attract each other more strongly. Compare KCl 720, NaCl 790 and NaF 930 with CaO 3401 and MgO 3791 kJ mol<sup>−1</sup>. The cycle also shows why MgO exists at all: making Mg<sup>2+</sup> and O<sup>2−</sup> costs over 3000 kJ mol<sup>−1</sup>, but the huge lattice enthalpy more than repays it.": "격자 엔탈피는 이온 결합의 세기를 나타내요(Structure 2.1). 이온의 <b>전하가 클수록</b>, <b>이온 반지름이 작을수록</b> 이온끼리 더 강하게 끌어당기므로 격자 엔탈피가 커요. KCl 720, NaCl 790, NaF 930을 CaO 3401, MgO 3791 kJ mol<sup>−1</sup>과 비교해 보세요. 이 순환은 MgO가 왜 존재하는지도 보여 줘요. Mg<sup>2+</sup>와 O<sup>2−</sup>를 만드는 데 3000 kJ mol<sup>−1</sup>이 넘게 들지만, 엄청나게 큰 격자 엔탈피가 그것을 다 갚고도 남아요.",

    // Born–Haber cycles > Additional HL > aria-label attribute
    "Horizontal bar chart of booklet lattice enthalpies: potassium chloride 720, sodium chloride 790, sodium fluoride 930, calcium oxide 3401 and magnesium oxide 3791 kilojoules per mole. The two oxides, with 2 plus and 2 minus ions, have bars about four times longer than the three 1 plus 1 minus halides.": "부클릿 격자 엔탈피의 가로 막대 그래프: 염화 칼륨 720, 염화 나트륨 790, 플루오린화 나트륨 930, 산화 칼슘 3401, 산화 마그네슘 3791 킬로줄/몰. 2+와 2− 이온으로 된 두 산화물의 막대는 1+와 1− 이온으로 된 세 할로젠화물의 막대보다 약 네 배 길어요.",

    // Born–Haber cycles > Additional HL > figure label
    "Lattice enthalpy / kJ mol⁻¹": "격자 엔탈피 / kJ mol⁻¹",

    // Born–Haber cycles > Additional HL > figure label
    "ion charges shown beside each formula": "각 화학식 옆에 이온의 전하 표시",

    // Born–Haber cycles > Additional HL > figcaption
    "Lattice enthalpy (data booklet values) against the ions in the compound. Doubling both charges gives about four times the lattice enthalpy; among the 1+, 1− compounds, smaller ions give larger values.": "화합물 속 이온에 따른 격자 엔탈피(데이터 부클릿 값). 두 전하를 모두 두 배로 하면 격자 엔탈피는 약 네 배가 돼요. 1+, 1− 화합물 중에서는 이온이 작을수록 값이 커요.",

    // Born–Haber cycles > common mistake > Additional HL > p
    "The Born–Haber slips markschemes see most: one atomization and one electron affinity of chlorine for MgCl<sub>2</sub> instead of two; the first ionization energy only for Mg<sup>2+</sup>; the whole Cl–Cl bond enthalpy instead of half for one Cl atom; a negative second electron affinity for oxygen; and calling a step “ionization energy” when it is an atomization or an electron affinity.": "채점에서 가장 자주 보는 보른–하버 실수는 이래요. MgCl<sub>2</sub>인데 염소의 원자화와 전자 친화도를 두 번이 아니라 한 번만 쓰기, Mg<sup>2+</sup>인데 제1 이온화 에너지만 쓰기, Cl 원자 하나에 Cl–Cl 결합 엔탈피의 절반이 아니라 전부 쓰기, 산소의 제2 전자 친화도를 음수로 쓰기, 그리고 원자화나 전자 친화도인 단계를 “이온화 에너지”라고 부르기.",

    // Born–Haber cycles > exam tip (shown in English + translation) > Additional HL > p
    "Name steps exactly: “enthalpy of atomization”, “first ionization energy”, “first electron affinity”, “lattice enthalpy”, “enthalpy of formation”. When comparing lattice enthalpies, say <em>ionic</em> radius and ionic charge; markschemes have refused “atomic radius” and plain “size”.": "단계 이름은 정확히 쓰세요. “enthalpy of atomization”, “first ionization energy”, “first electron affinity”, “lattice enthalpy”, “enthalpy of formation”. 격자 엔탈피를 비교할 때는 <em>이온</em> 반지름과 이온 전하라고 쓰세요. 채점 기준에서는 “atomic radius”나 그냥 “size”를 인정하지 않았어요.",

    // Born–Haber cycles > not needed for IB > Additional HL > p
    "You will not be asked to construct a complete Born–Haber cycle from nothing: you interpret one and determine values from it. Only univalent and divalent ions are included, so no Al<sup>3+</sup> or N<sup>3−</sup>. Enthalpies of solution and hydration cycles, and calculated (theoretical) lattice enthalpies such as Born–Landé, are not in the course.": "보른–하버 순환을 처음부터 혼자 완전히 작성하라는 문제는 나오지 않아요. 순환을 해석하고 거기서 값을 구해요. 1가 이온과 2가 이온만 나오므로 Al<sup>3+</sup>나 N<sup>3−</sup>는 없어요. 용해 엔탈피와 수화 순환, 그리고 보른–란데 식 같은 계산(이론) 격자 엔탈피는 교육과정에 없어요.",

    // Born–Haber cycles > Additional HL > data-title attribute
    "Born–Haber cycles: quick check": "보른–하버 순환: 간단 점검",

    // Where this topic stops > data-toc attribute
    "What is not in 1.2": "1.2에 없는 것",

    // Where this topic stops > h2
    "Where this topic stops": "이 단원이 끝나는 곳",

    // Where this topic stops > p
    "Energy cycles attract a lot of extra material. This table shows what is in Reactivity 1.2, what is elsewhere, and what you can leave alone.": "에너지 순환에는 덧붙는 내용이 많아요. 이 표는 Reactivity 1.2에 있는 것, 다른 곳에 있는 것, 건드리지 않아도 되는 것을 보여 줘요.",

    // Where this topic stops > table > caption
    "In, elsewhere, or not needed": "있는 것, 다른 곳에 있는 것, 필요 없는 것",

    // Where this topic stops > table > th
    "Idea": "내용",

    // Where this topic stops > table > th
    // widget string (assets/js/widgets-r1-2.js)
    "Status": "구분",

    // Where this topic stops > table > th
    "Δ<i>H</i> from average bond enthalpies; why they are averages": "평균 결합 엔탈피로 구하는 Δ<i>H</i>와 평균값인 이유",

    // Where this topic stops > table > td
    "SL and HL (1.2.1)": "SL과 HL (1.2.1)",

    // Where this topic stops > table > th
    "Hess’s law with given equations": "주어진 반응식을 이용한 헤스 법칙",

    // Where this topic stops > table > td
    "SL and HL (1.2.2)": "SL과 HL (1.2.2)",

    // Where this topic stops > table > th
    "Δ<i>H</i><sub>f</sub><sup>⦵</sup> and Δ<i>H</i><sub>c</sub><sup>⦵</sup>: definitions, equations, calculations with the booklet formulas": "Δ<i>H</i><sub>f</sub><sup>⦵</sup>와 Δ<i>H</i><sub>c</sub><sup>⦵</sup>: 정의, 반응식, 부클릿 식으로 하는 계산",

    // Where this topic stops > table > td
    "Additional HL (1.2.3, 1.2.4)": "HL 추가 (1.2.3, 1.2.4)",

    // Where this topic stops > table > th
    "Born–Haber cycles for univalent and divalent ions": "1가 이온과 2가 이온의 보른–하버 순환",

    // Where this topic stops > table > td
    "Additional HL (1.2.5)": "HL 추가 (1.2.5)",

    // Where this topic stops > table > th
    "Measuring Δ<i>H</i> by calorimetry, <i>Q</i> = <i>mc</i>Δ<i>T</i>": "열량계로 구하는 Δ<i>H</i>, <i>Q</i> = <i>mc</i>Δ<i>T</i>",

    // Where this topic stops > table > td
    "Reactivity 1.1": "Reactivity 1.1",

    // Where this topic stops > table > th
    "Lattice enthalpy as a measure of ionic bond strength (charge and radius)": "이온 결합 세기의 척도로서의 격자 엔탈피(전하와 반지름)",

    // Where this topic stops > table > td
    "Structure 2.1": "Structure 2.1",

    // Where this topic stops > table > th
    "Entropy and Gibbs energy": "엔트로피와 깁스 에너지",

    // Where this topic stops > table > td
    "Reactivity 1.4 (Additional HL)": "Reactivity 1.4 (HL 추가)",

    // Where this topic stops > table > th
    "Constructing a whole Born–Haber cycle unaided; ions with charge 3+ or 3−": "보른–하버 순환 전체를 도움 없이 작성하기, 전하가 3+ 또는 3−인 이온",

    // Where this topic stops > table > td
    "Not assessed": "평가하지 않음",

    // Where this topic stops > table > th
    "Enthalpy of solution and hydration cycles; Born–Landé or Kapustinskii lattice energies": "용해 엔탈피와 수화 순환, 보른–란데 식이나 카푸신스키 식의 격자 에너지",

    // Where this topic stops > table > td
    "Not in the IB guide": "IB 가이드에 없음",

    // Where this topic stops > table > th
    "Memorizing bond enthalpies, Δ<i>H</i><sub>f</sub>, Δ<i>H</i><sub>c</sub> or lattice enthalpy values": "결합 엔탈피, Δ<i>H</i><sub>f</sub>, Δ<i>H</i><sub>c</sub>, 격자 엔탈피 값 외우기",

    // Where this topic stops > table > td
    "Not needed: they are in the data booklet": "필요 없음: 데이터 부클릿에 있어요",

    // Linking it up > data-toc attribute
    // Linking it up > h2
    "Linking it up": "연결해 보기",

    // Linking it up > p
    "The guide asks questions that connect this topic to others. Here are short answers.": "가이드에는 이 단원을 다른 단원과 연결하는 질문이 있어요. 짧은 답을 실었어요.",

    // Linking it up > h3
    "How would you expect bond enthalpy data to relate to bond length and polarity?": "결합 엔탈피 자료는 결합 길이, 극성과 어떤 관계가 있을 것으로 예상하나요?",

    // Linking it up > p
    "Shorter bonds are usually stronger: the shared electrons are closer to both nuclei. That is why C≡C is stronger than C=C, which is stronger than C–C (Structure 2.2). A polar bond often has some extra strength from the attraction between the partial charges, so the very polar H–F bond is much stronger than the non-polar F–F bond.": "짧은 결합이 보통 더 강해요. 공유 전자가 두 원자핵에 더 가깝기 때문이에요. 그래서 C≡C가 C=C보다 강하고, C=C가 C–C보다 강해요(Structure 2.2). 극성 결합은 부분 전하 사이의 인력 덕분에 힘이 더 세지는 경우가 많아요. 그래서 극성이 아주 큰 H–F 결합이 무극성 F–F 결합보다 훨씬 강해요.",

    // Linking it up > h3
    "How does the strength of a carbon–halogen bond affect the rate of nucleophilic substitution?": "탄소–할로젠 결합의 세기는 친핵성 치환 반응의 속도에 어떤 영향을 줄까요?",

    // Linking it up > p
    "To substitute a halogenoalkane, the C–halogen bond must break. The C–I bond is the weakest and C–F the strongest, so iodoalkanes react fastest and fluoroalkanes hardly react at all. Bond enthalpy, not bond polarity, decides the order here. You will meet this in Reactivity 3.4.": "할로젠화 알케인(halogenoalkane)을 치환하려면 C–할로젠 결합이 끊어져야 해요. C–I 결합이 가장 약하고 C–F 결합이 가장 강해서, 아이오딘화 알케인이 가장 빨리 반응하고 플루오린화 알케인은 거의 반응하지 않아요. 여기서는 결합의 극성이 아니라 결합 엔탈피가 순서를 정해요. Reactivity 3.4에서 다시 만나요.",

    // Linking it up > h3
    "Why do CFCs in the atmosphere release chlorine radicals but not fluorine radicals?": "대기 중의 CFC는 왜 염소 라디칼은 내놓고 플루오린 라디칼은 내놓지 않을까요?",

    // Linking it up > p
    "Ultraviolet light high in the atmosphere has enough energy to break the weaker C–Cl bond but not the much stronger C–F bond. So the chlorine atoms come off as radicals and destroy ozone (Reactivity 3.3).": "높은 하늘의 자외선은 약한 C–Cl 결합은 끊을 만큼 에너지가 크지만, 훨씬 강한 C–F 결합은 끊지 못해요. 그래서 염소 원자가 라디칼로 떨어져 나와 오존을 파괴해요(Reactivity 3.3).",

    // Linking it up > Additional HL > h3
    "What factors influence the strength of lattice enthalpy in an ionic compound?": "이온 결합 화합물의 격자 엔탈피의 크기에는 어떤 요인이 영향을 줄까요?",

    // Linking it up > Additional HL > p
    "The charges on the ions and their ionic radii. Higher charges and smaller ions give a stronger electrostatic attraction, so a larger lattice enthalpy. Charge has the bigger effect: MgO (2+, 2−) has nearly five times the lattice enthalpy of NaCl (1+, 1−). This links the Born–Haber values here to melting points in Structure 2.1.": "이온의 전하와 이온 반지름이에요. 전하가 클수록, 이온이 작을수록 정전기적 인력이 강해져서 격자 엔탈피가 커요. 전하의 영향이 더 커요. MgO(2+, 2−)의 격자 엔탈피는 NaCl(1+, 1−)의 거의 다섯 배예요. 여기서 본 보른–하버 값이 Structure 2.1의 녹는점과 이어져요.",

    // Exam-style practice > data-toc attribute
    // Exam-style practice > h2
    "Exam-style practice": "시험 유형 연습",

    // Exam-style practice > p
    "Work through the three levels in order. Write your working on paper with every sign, then type the answer. Each set draws questions you have not yet answered correctly first. In “SL core only” mode the Additional HL questions are left out.": "세 단계를 순서대로 풀어 보세요. 종이에 부호를 모두 넣어 풀이를 쓴 다음 답을 입력하세요. 각 세트는 아직 맞히지 못한 문제를 먼저 내요. “SL 핵심만” 모드에서는 HL 추가 문제가 빠져요.",

    // Exam-style practice > h3
    "Foundation: one idea at a time": "기초: 한 번에 한 가지 개념",

    // Exam-style practice > data-title attribute
    "1.2 foundation": "1.2 기초",

    // Exam-style practice > h3
    "Exam standard": "시험 수준",

    // Exam-style practice > data-title attribute
    "1.2 exam standard": "1.2 시험 수준",

    // Exam-style practice > h3
    "Challenge: level 7 stretch": "도전: 레벨 7을 향한 문제",

    // Exam-style practice > data-title attribute
    "1.2 challenge": "1.2 도전",

    // Exam-style practice > Additional HL > data-title attribute
    "1.2 Additional HL only: formation, combustion and Born–Haber": "1.2 HL 추가 전용: 생성, 연소, 보른–하버",

    // widget string (assets/js/widgets-r1-2.js)
    "Combustion of methane": "methane의 연소",

    // widget string (assets/js/widgets-r1-2.js)
    "Hydrogenation of ethene": "ethene의 수소 첨가",

    // widget string (assets/js/widgets-r1-2.js)
    "Hydrogen and chlorine": "수소와 염소",

    // widget string (assets/js/widgets-r1-2.js)
    "Combustion of hydrogen": "수소의 연소",

    // widget string (assets/js/widgets-r1-2.js)
    "Combustion of ethanol (gas)": "ethanol(기체)의 연소",

    // widget string (assets/js/widgets-r1-2.js)
    "Hydration of ethene": "ethene의 수화",

    // widget string (assets/js/widgets-r1-2.js)
    "Hydrazine burning in oxygen": "산소 속에서 타는 hydrazine",

    // widget string (assets/js/widgets-r1-2.js)
    "Reaction": "반응",

    // widget string (assets/js/widgets-r1-2.js)
    "Bonds to count": "세어야 할 결합",

    // widget string (assets/js/widgets-r1-2.js)
    "Every bond": "모든 결합",

    // widget string (assets/js/widgets-r1-2.js)
    "Only bonds that change": "변하는 결합만",

    // widget string (assets/js/widgets-r1-2.js)
    "Energy-level diagram: reactants, an upward arrow for the energy absorbed to break bonds, a higher level of separated atoms, a downward arrow for the energy released when new bonds form, and the products; a third arrow shows ΔH from reactants to products": "에너지 준위 도표: 반응물, 결합을 끊으려고 흡수한 에너지를 나타내는 위쪽 화살표, 더 높은 준위인 떨어진 원자, 새 결합이 생길 때 방출한 에너지를 나타내는 아래쪽 화살표, 그리고 생성물. 세 번째 화살표는 반응물에서 생성물까지의 ΔH를 나타내요",

    // widget string (assets/js/widgets-r1-2.js)
    "Bonds broken (absorbed)": "끊어지는 결합(흡수)",

    // widget string (assets/js/widgets-r1-2.js)
    "Bonds formed (released)": "생기는 결합(방출)",

    // widget string (assets/js/widgets-r1-2.js)
    "So": "따라서",

    // widget string (assets/js/widgets-r1-2.js)
    "Bonds": "결합",

    // widget string (assets/js/widgets-r1-2.js)
    "Working": "계산 과정",

    // widget string (assets/js/widgets-r1-2.js)
    "Total": "합계",

    // widget string (assets/js/widgets-r1-2.js)
    "enthalpy": "엔탈피",

    // widget string (assets/js/widgets-r1-2.js)
    "gaseous atoms": "기체 원자",

    // widget string (assets/js/widgets-r1-2.js)
    "after breaking only these bonds": "이 결합만 끊은 뒤",

    // widget string (assets/js/widgets-r1-2.js)
    "Bonds broken: energy absorbed (+)": "끊어지는 결합: 흡수하는 에너지(+)",

    // widget string (assets/js/widgets-r1-2.js)
    "Bonds formed: energy released (−)": "생기는 결합: 방출하는 에너지(−)",

    // widget string (assets/js/widgets-r1-2.js)
    "More energy is released forming bonds than is absorbed breaking them: exothermic.": "결합이 생길 때 방출하는 에너지가 결합을 끊을 때 흡수하는 에너지보다 많아요: 발열.",

    // widget string (assets/js/widgets-r1-2.js)
    "More energy is absorbed breaking bonds than is released forming them: endothermic.": "결합을 끊을 때 흡수하는 에너지가 결합이 생길 때 방출하는 에너지보다 많아요: 흡열.",

    // widget string (assets/js/widgets-r1-2.js)
    "* Value given here, not one of the booklet values quoted on this page.": "* 이 페이지에 실린 부클릿 값이 아니라 여기서 주어진 값이에요.",

    // widget string (assets/js/widgets-r1-2.js)
    "Bonds that appear on both sides cancel. The answer is the same as counting every bond, with less arithmetic.": "양쪽에 모두 있는 결합은 상쇄돼요. 모든 결합을 센 것과 답이 같고, 계산은 더 적어요.",

    // widget string (assets/js/widgets-r1-2.js)
    "Every species is a gas, so these average bond enthalpies apply. ΔH = Σ(bonds broken) − Σ(bonds formed).": "모든 화학종이 기체이므로 이 평균 결합 엔탈피를 쓸 수 있어요. ΔH = Σ(끊어지는 결합) − Σ(생기는 결합).",

    // widget string (assets/js/widgets-r1-2.js)
    "Enthalpy of formation of carbon monoxide": "일산화 탄소의 생성 엔탈피",

    // widget string (assets/js/widgets-r1-2.js)
    "Sulfur to sulfur trioxide": "황에서 삼산화 황까지",

    // widget string (assets/js/widgets-r1-2.js)
    "Nitrogen to nitrogen dioxide": "질소에서 이산화 질소까지",

    // widget string (assets/js/widgets-r1-2.js)
    "Methane from its elements": "원소에서 methane까지",

    // widget string (assets/js/widgets-r1-2.js)
    "Problem": "문제",

    // widget string (assets/js/widgets-r1-2.js)
    "Reset": "초기화",

    // widget string (assets/js/widgets-r1-2.js)
    "Show a solution": "풀이 보기",

    // widget string (assets/js/widgets-r1-2.js)
    "ΔH of your combination": "조합한 식의 ΔH",

    // widget string (assets/js/widgets-r1-2.js)
    "(nothing: everything cancels)": "(없음: 모두 소거돼요)",

    // widget string (assets/js/widgets-r1-2.js)
    "Target equation": "목표 반응식",

    // widget string (assets/js/widgets-r1-2.js)
    "Equation {n} as given": "주어진 반응식 {n}",

    // widget string (assets/js/widgets-r1-2.js)
    "0 (do not use)": "0 (쓰지 않음)",

    // widget string (assets/js/widgets-r1-2.js)
    "Multiply by": "곱하는 수",

    // widget string (assets/js/widgets-r1-2.js)
    "Used as": "사용 방식",

    // widget string (assets/js/widgets-r1-2.js)
    "Add the equations you used and cancel what appears on both sides": "쓴 반응식을 더하고 양쪽에 있는 것은 소거하기",

    // widget string (assets/js/widgets-r1-2.js)
    "(no equations used)": "(쓴 반응식 없음)",

    // widget string (assets/js/widgets-r1-2.js)
    "This is the target equation, so by Hess’s law ΔH = {h} kJ mol<sup>−1</sup>.": "이것이 목표 반응식이므로 헤스 법칙에 따라 ΔH = {h} kJ mol<sup>−1</sup>이에요.",

    // widget string (assets/js/widgets-r1-2.js)
    "Choose how to use each given equation.": "주어진 반응식을 어떻게 쓸지 고르세요.",

    // widget string (assets/js/widgets-r1-2.js)
    "{c} on the left": "왼쪽에 {c}",

    // widget string (assets/js/widgets-r1-2.js)
    "{c} on the right": "오른쪽에 {c}",

    // widget string (assets/js/widgets-r1-2.js)
    "none": "없음",

    // widget string (assets/js/widgets-r1-2.js)
    "{sp}: you have {have}, the target has {want}.": "{sp}: 지금은 {have}, 목표는 {want}예요.",

    // widget string (assets/js/widgets-r1-2.js)
    "Not the target yet.": "아직 목표가 아니에요.",

    // widget string (assets/js/widgets-r1-2.js)
    "Matches the target equation.": "목표 반응식과 같아요.",

    // widget string (assets/js/widgets-r1-2.js)
    "Does not match the target yet.": "아직 목표 반응식과 달라요.",

    // widget string (assets/js/widgets-r1-2.js)
    "No equations used.": "쓴 반응식이 없어요.",

    // widget string (assets/js/widgets-r1-2.js)
    "Formation of methane": "methane의 생성",

    // widget string (assets/js/widgets-r1-2.js)
    "Formation of propane": "propane의 생성",

    // widget string (assets/js/widgets-r1-2.js)
    "Combustion of methanol": "methanol의 연소",

    // widget string (assets/js/widgets-r1-2.js)
    "Combustion of ethanol": "ethanol의 연소",

    // widget string (assets/js/widgets-r1-2.js)
    "Data you are given": "주어진 자료",

    // widget string (assets/js/widgets-r1-2.js)
    "Enthalpies of formation, ΔHf": "생성 엔탈피, ΔHf",

    // widget string (assets/js/widgets-r1-2.js)
    "Enthalpies of combustion, ΔHc": "연소 엔탈피, ΔHc",

    // widget string (assets/js/widgets-r1-2.js)
    "Formula": "식",

    // widget string (assets/js/widgets-r1-2.js)
    "Booklet order": "부클릿 순서",

    // widget string (assets/js/widgets-r1-2.js)
    "Swapped order (a common slip)": "순서 바꿈(흔한 실수)",

    // widget string (assets/js/widgets-r1-2.js)
    "Hess cycle. Top left: reactants. Top right: products. A horizontal arrow between them is the ΔH wanted. With formation data, arrows go up from the elements at the bottom to the reactants and to the products. With combustion data, arrows go down from the reactants and from the products to the combustion products at the bottom.": "헤스 순환. 왼쪽 위: 반응물. 오른쪽 위: 생성물. 둘 사이의 가로 화살표가 구하려는 ΔH예요. 생성 자료에서는 아래쪽의 원소에서 반응물과 생성물로 화살표가 올라가요. 연소 자료에서는 반응물과 생성물에서 아래쪽의 연소 생성물로 화살표가 내려가요.",

    // widget string (assets/js/widgets-r1-2.js)
    "Σ reactants": "Σ 반응물",

    // widget string (assets/js/widgets-r1-2.js)
    "Σ products": "Σ 생성물",

    // widget string (assets/js/widgets-r1-2.js)
    "Check": "확인",

    // widget string (assets/js/widgets-r1-2.js)
    "elements in their standard states": "표준 상태의 원소",

    // widget string (assets/js/widgets-r1-2.js)
    "combustion products": "연소 생성물",

    // widget string (assets/js/widgets-r1-2.js)
    "0 (does not burn)": "0 (타지 않음)",

    // widget string (assets/js/widgets-r1-2.js)
    "0 (already fully burned)": "0 (이미 완전히 탔음)",

    // widget string (assets/js/widgets-r1-2.js)
    "0 (element)": "0 (원소)",

    // widget string (assets/js/widgets-r1-2.js)
    "Given ΔHf values": "주어진 ΔHf 값",

    // widget string (assets/js/widgets-r1-2.js)
    "Given ΔHc values": "주어진 ΔHc 값",

    // widget string (assets/js/widgets-r1-2.js)
    "Substance": "물질",

    // widget string (assets/js/widgets-r1-2.js)
    "Amount": "양",

    // widget string (assets/js/widgets-r1-2.js)
    "Wrong order: the sign is flipped. The correct answer is {h} kJ mol<sup>−1</sup>.": "순서가 틀렸어요. 부호가 뒤집혔어요. 올바른 답은 {h} kJ mol<sup>−1</sup>이에요.",

    // widget string (assets/js/widgets-r1-2.js)
    "Formation: products minus reactants. Elements in their standard states count as zero.": "생성: 생성물 빼기 반응물. 표준 상태의 원소는 0으로 셈해요.",

    // widget string (assets/js/widgets-r1-2.js)
    "Combustion: reactants minus products. Anything that cannot burn further counts as zero.": "연소: 반응물 빼기 생성물. 더는 탈 수 없는 것은 0으로 셈해요.",

    // widget string (assets/js/widgets-r1-2.js)
    "Sign flipped by the slip.": "실수 때문에 부호가 뒤집혔어요.",

    // widget string (assets/js/widgets-r1-2.js)
    "The other data set gives the same ΔH: {h} kJ mol<sup>−1</sup>.": "다른 자료로 구해도 ΔH가 같아요: {h} kJ mol<sup>−1</sup>.",

    // widget string (assets/js/widgets-r1-2.js)
    "The other data set gives {h} kJ mol<sup>−1</sup>: the same within the rounding of the given data.": "다른 자료로 구하면 {h} kJ mol<sup>−1</sup>이에요. 주어진 자료의 반올림 범위에서 같아요.",

    // widget string (assets/js/widgets-r1-2.js)
    "Enthalpy of atomization of {el}": "{el}의 원자화 엔탈피",

    // widget string (assets/js/widgets-r1-2.js)
    "½ × {bond} bond enthalpy ({v})": "½ × {bond} 결합 엔탈피({v})",

    // widget string (assets/js/widgets-r1-2.js)
    "First ionization energy of {el}": "{el}의 제1 이온화 에너지",

    // widget string (assets/js/widgets-r1-2.js)
    "Second ionization energy of {el}": "{el}의 제2 이온화 에너지",

    // widget string (assets/js/widgets-r1-2.js)
    "First electron affinity of {el}": "{el}의 제1 전자 친화도",

    // widget string (assets/js/widgets-r1-2.js)
    "Second electron affinity of {el}": "{el}의 제2 전자 친화도",

    // widget string (assets/js/widgets-r1-2.js)
    "Compound": "화합물",

    // widget string (assets/js/widgets-r1-2.js)
    "Mode": "모드",

    // widget string (assets/js/widgets-r1-2.js)
    "Build it step by step": "단계별로 만들기",

    // widget string (assets/js/widgets-r1-2.js)
    "Find the unknown": "미지수 구하기",

    // widget string (assets/js/widgets-r1-2.js)
    "Unknown": "미지수",

    // widget string (assets/js/widgets-r1-2.js)
    "Lattice enthalpy": "격자 엔탈피",

    // widget string (assets/js/widgets-r1-2.js)
    "Back": "이전",

    // widget string (assets/js/widgets-r1-2.js)
    "Next step": "다음 단계",

    // widget string (assets/js/widgets-r1-2.js)
    "Show all": "모두 보기",

    // widget string (assets/js/widgets-r1-2.js)
    "Show working": "풀이 보기",

    // widget string (assets/js/widgets-r1-2.js)
    "Your value / kJ mol<sup>−1</sup> (with its sign)": "내 값 / kJ mol<sup>−1</sup> (부호 포함)",

    // widget string (assets/js/widgets-r1-2.js)
    "Born–Haber cycle drawn as energy levels. The elements are at zero. Numbered arrows go up for atomization and ionization, and down for a negative electron affinity. The lattice enthalpy arrow goes up from the solid compound to the gaseous ions, and the enthalpy of formation arrow goes down from the elements to the compound. Not to scale.": "에너지 준위로 그린 보른–하버 순환. 원소가 0에 있어요. 번호가 붙은 화살표는 원자화와 이온화는 위로, 음수인 전자 친화도는 아래로 가요. 격자 엔탈피 화살표는 고체 화합물에서 기체 이온으로 올라가고, 생성 엔탈피 화살표는 원소에서 화합물로 내려가요. 실제 비율은 아니에요.",

    // widget string (assets/js/widgets-r1-2.js)
    "Step": "단계",

    // widget string (assets/js/widgets-r1-2.js)
    "Enthalpy change": "엔탈피 변화",

    // widget string (assets/js/widgets-r1-2.js)
    "Lattice enthalpy from this cycle": "이 순환으로 구한 격자 엔탈피",

    // widget string (assets/js/widgets-r1-2.js)
    "Enthalpy of formation": "생성 엔탈피",

    // widget string (assets/js/widgets-r1-2.js)
    "given": "주어짐",

    // widget string (assets/js/widgets-r1-2.js)
    "Lattice enthalpy from this cycle (booklet value: {v})": "이 순환으로 구한 격자 엔탈피(부클릿 값: {v})",

    // widget string (assets/js/widgets-r1-2.js)
    "Steps in the cycle for {f}": "{f}의 순환 단계",

    // widget string (assets/js/widgets-r1-2.js)
    "Elements in their standard states: the zero of the cycle.": "표준 상태의 원소: 순환의 기준점(0)이에요.",

    // widget string (assets/js/widgets-r1-2.js)
    "Lattice enthalpy from this cycle: solid to gaseous ions": "이 순환으로 구한 격자 엔탈피: 고체에서 기체 이온으로",

    // widget string (assets/js/widgets-r1-2.js)
    "Enthalpy of formation: elements to solid": "생성 엔탈피: 원소에서 고체로",

    // widget string (assets/js/widgets-r1-2.js)
    "Find: {name}": "구할 값: {name}",

    // widget string (assets/js/widgets-r1-2.js)
    "Booklet values: first ionization energies, electron affinities and the O=O bond enthalpy. Atomization enthalpies of the metals, second ionization energies and ΔH<sub>f</sub> are given data.": "부클릿 값: 제1 이온화 에너지, 전자 친화도, O=O 결합 엔탈피. 금속의 원자화 엔탈피, 제2 이온화 에너지, ΔH<sub>f</sub>는 주어진 자료예요.",

    // widget string (assets/js/widgets-r1-2.js)
    "Booklet values: first ionization energies, electron affinities and the O=O bond enthalpy. Atomization enthalpies of the metals, second ionization energies and ΔH<sub>f</sub> are given data. The lattice enthalpy shown is the one this cycle gives; the booklet value ({v} kJ mol<sup>−1</sup>) differs slightly because the data come from different sources.": "부클릿 값: 제1 이온화 에너지, 전자 친화도, O=O 결합 엔탈피. 금속의 원자화 엔탈피, 제2 이온화 에너지, ΔH<sub>f</sub>는 주어진 자료예요. 화면의 격자 엔탈피는 이 순환으로 구한 값이에요. 부클릿 값({v} kJ mol<sup>−1</sup>)은 자료의 출처가 달라서 조금 달라요.",

    // widget string (assets/js/widgets-r1-2.js)
    "Hess’s law: going round the cycle, the total enthalpy change is zero.": "헤스 법칙: 순환을 한 바퀴 돌면 엔탈피 변화의 합은 0이에요.",

    // widget string (assets/js/widgets-r1-2.js)
    "sum of steps 1 to {n}": "1단계부터 {n}단계까지의 합",

    // widget string (assets/js/widgets-r1-2.js)
    "sum of steps": "단계의 합",

    // widget string (assets/js/widgets-r1-2.js)
    "Type a number, with a minus sign if it is negative.": "숫자를 입력하세요. 음수면 마이너스 부호를 붙여요.",

    // widget string (assets/js/widgets-r1-2.js)
    "Correct: {v} kJ mol<sup>−1</sup>.": "정답: {v} kJ mol<sup>−1</sup>.",

    // widget string (assets/js/widgets-r1-2.js)
    "Right size, wrong sign. Look at the direction of that arrow in the cycle.": "크기는 맞지만 부호가 틀렸어요. 순환에서 그 화살표의 방향을 보세요.",

    // widget string (assets/js/widgets-r1-2.js)
    "That is the value for {n} mol. The question wants the value per mole of atoms or ions: divide by {n}.": "그것은 {n}몰에 대한 값이에요. 문제는 원자 또는 이온 1몰당 값을 물어요. {n}으로 나누세요.",

    // widget string (assets/js/widgets-r1-2.js)
    "Not yet. Go round the cycle: every step up is +, every step down is −, and the total must equal ΔH<sub>f</sub>.": "아직이에요. 순환을 따라가세요. 위로 가는 단계는 +, 아래로 가는 단계는 −이고, 합이 ΔH<sub>f</sub>와 같아야 해요.",

    // widget string (assets/js/widgets-r1-2.js)
    "not to scale": "실제 비율 아님",

  }
});
