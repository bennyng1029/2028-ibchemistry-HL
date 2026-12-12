/* r1-2 — ko question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ko', 'r1-2', {
  questions: {

    // ── r1-2-q001 · mcq · foundation · SL · Reactivity 1.2.1 · 1 mark
    "r1-2-q001": {
      // EN: <p>Which statement about the energy changes when bonds break and form is correct?</p>
      stem: "<p>결합이 끊어질 때와 생길 때의 에너지 변화에 대한 설명으로 옳은 것은 무엇인가요?</p>",
      options: [
        // EN: Breaking a bond releases energy, and forming a bond absorbs energy.
        "결합이 끊어질 때 에너지가 방출되고, 결합이 생길 때 에너지가 흡수돼요.",
        // EN: Breaking a bond absorbs energy, and forming a bond releases energy.
        "결합이 끊어질 때 에너지가 흡수되고, 결합이 생길 때 에너지가 방출돼요.",
        // EN: Breaking and forming bonds both release energy.
        "결합이 끊어질 때와 생길 때 모두 에너지가 방출돼요.",
        // EN: Breaking a bond releases energy only if the reaction is exothermic.
        "반응이 발열 반응일 때만 결합이 끊어지면서 에너지가 방출돼요.",
      ],
      hints: [
        // EN: Think of two atoms attracted to each other. What do you have to do to separate them?
        "서로 끌어당기는 두 원자를 떠올려 보세요. 둘을 떼어 놓으려면 무엇을 해야 할까요?",
      ],
      // EN: <p>Bond breaking is always endothermic: energy is needed to overcome the attraction between the bonded atoms. Bond forming is always exothermic: the same energy is released when the attraction pulls the atoms together.</p>
      solution: "<p>결합을 끊는 과정은 항상 흡열이에요. 결합한 원자 사이의 인력을 이겨 내려면 에너지가 필요해요. 결합이 생기는 과정은 항상 발열이에요. 인력이 원자를 끌어당길 때 같은 에너지가 방출돼요.</p>",
      misconception: {
        // EN (option A): This is the reverse. Atoms held by a bond attract each other, so you must put energy in to pull them apart. The idea that "breaking bonds releases energy" comes from food and fuel releasing energy overall, which is the net result of breaking and forming.
        "0": "정반대예요. 결합으로 붙어 있는 원자는 서로 끌어당기므로, 떼어 놓으려면 에너지를 넣어야 해요. “결합을 끊으면 에너지가 나온다”는 생각은 음식이나 연료가 전체적으로 에너지를 내놓는 데서 나와요. 그것은 결합을 끊는 과정과 결합이 생기는 과정을 합친 결과예요.",
        // EN (option C): Pulling bonded atoms apart works against their attraction, so it always needs energy. Only forming bonds releases energy.
        "2": "결합한 원자를 떼어 놓는 것은 원자 사이의 인력을 거스르는 일이라 항상 에너지가 필요해요. 에너지를 방출하는 것은 결합이 생기는 과정뿐이에요.",
        // EN (option D): Breaking any bond is always endothermic. Whether the whole reaction is exothermic depends on the balance between energy absorbed in breaking and released in forming.
        "3": "결합을 끊는 과정은 어떤 결합이든 항상 흡열이에요. 반응 전체가 발열인지는 끊을 때 흡수한 에너지와 결합이 생길 때 방출한 에너지의 균형에 달려 있어요.",
      },
    },

    // ── r1-2-q002 · numeric · foundation · SL · Reactivity 1.2.1 · 2 marks
    "r1-2-q002": {
      // EN: <p>Hydrogen reacts with chlorine: <span class="chem">H2(g) + Cl2(g) -> 2HCl(g)</span></p><div class="table-scroll"><table class="data"><caption>Bond enthalpies</caption><thead><tr><th scope="col">Bond</th><th scope="col" class="num">Bond enthalpy / <span class="unit">kJ mol-1</span></th></tr></thead><tbody><tr><th scope="row">H–H</th><td class="num">436</td></tr><tr><th scope="row">Cl–Cl (given)</th><td class="num">242</td></tr><tr><th scope="row">H–Cl (given)</th><td class="num">431</td></tr></tbody></table></div><p>Calculate the enthalpy change of this reaction, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>수소가 염소와 반응해요: <span class=\"chem\">H2(g) + Cl2(g) -> 2HCl(g)</span></p><div class=\"table-scroll\"><table class=\"data\"><caption>결합 엔탈피</caption><thead><tr><th scope=\"col\">결합</th><th scope=\"col\" class=\"num\">결합 엔탈피 / <span class=\"unit\">kJ mol-1</span></th></tr></thead><tbody><tr><th scope=\"row\">H–H</th><td class=\"num\">436</td></tr><tr><th scope=\"row\">Cl–Cl (주어짐)</th><td class=\"num\">242</td></tr><tr><th scope=\"row\">H–Cl (주어짐)</th><td class=\"num\">431</td></tr></tbody></table></div><p>이 반응의 엔탈피 변화를 <span class=\"unit\">kJ mol-1</span> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: Bonds broken: one H–H and one Cl–Cl. Bonds formed: count the H–Cl bonds in 2HCl.
        "끊어지는 결합: H–H 하나와 Cl–Cl 하나. 생기는 결합: 2HCl에 있는 H–Cl 결합이 몇 개인지 세어 보세요.",
        // EN: Δ<i>H</i> = Σ(bonds broken) − Σ(bonds formed).
        "Δ<i>H</i> = Σ(끊어지는 결합) − Σ(생기는 결합).",
      ],
      // EN: <div class="worked__math">Bonds broken = 436 + 242 = +678 <span class="unit">kJ mol-1</span></div><div class="worked__math">Bonds formed = 2 × 431 = 862 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i> = 678 − 862 = <strong>−184 <span class="unit">kJ mol-1</span></strong></div><p>Two H–Cl bonds form because the equation makes 2 mol of HCl. Forgetting the 2 gives +247, which has the wrong sign as well as the wrong size.</p>
      solution: "<div class=\"worked__math\">끊어지는 결합 = 436 + 242 = +678 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">생기는 결합 = 2 × 431 = 862 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i> = 678 − 862 = <strong>−184 <span class=\"unit\">kJ mol-1</span></strong></div><p>반응식에서 HCl이 2몰 생기므로 H–Cl 결합이 2개 생겨요. 2를 빠뜨리면 +247이 나오는데, 크기뿐 아니라 부호도 틀려요.</p>",
    },

    // ── r1-2-q003 · mcq · foundation · SL · Reactivity 1.2.1 · 1 mark
    "r1-2-q003": {
      // EN: <p>Which expression gives the enthalpy change of a reaction from average bond enthalpies?</p>
      stem: "<p>평균 결합 엔탈피로 반응의 엔탈피 변화를 구하는 식은 어느 것인가요?</p>",
      options: [
        // EN: Σ(bond enthalpies of bonds broken) − Σ(bond enthalpies of bonds formed)
        "Σ(끊어지는 결합의 결합 엔탈피) − Σ(생기는 결합의 결합 엔탈피)",
        // EN: Σ(bond enthalpies of bonds formed) − Σ(bond enthalpies of bonds broken)
        "Σ(생기는 결합의 결합 엔탈피) − Σ(끊어지는 결합의 결합 엔탈피)",
        // EN: Σ(bond enthalpies of bonds broken) + Σ(bond enthalpies of bonds formed)
        "Σ(끊어지는 결합의 결합 엔탈피) + Σ(생기는 결합의 결합 엔탈피)",
        // EN: Σ(bonds broken) − Σ(bonds formed), counting the bonds in one molecule of each substance and ignoring the coefficients
        "Σ(끊어지는 결합) − Σ(생기는 결합). 각 물질의 분자 1개에 있는 결합만 세고 계수는 무시해요.",
      ],
      hints: [
        // EN: Energy in (breaking) is positive. Energy out (forming) is negative.
        "들어간 에너지(결합 끊기)는 양수예요. 나온 에너지(결합 생성)는 음수예요.",
      ],
      // EN: <p>Δ<i>H</i> = Σ(bonds broken) − Σ(bonds formed). The bonds broken are those in the reactants, the bonds formed are those in the products, and each is multiplied by the number of moles in the balanced equation.</p>
      solution: "<p>Δ<i>H</i> = Σ(끊어지는 결합) − Σ(생기는 결합). 끊어지는 결합은 반응물에 있는 결합이고, 생기는 결합은 생성물에 있는 결합이에요. 각각 균형 맞춘 반응식의 몰수를 곱해요.</p>",
      misconception: {
        // EN (option B): This is "products minus reactants" applied to bond enthalpies. It gives the right size but the wrong sign. Breaking bonds is the energy taken in, so it carries the + sign.
        "1": "결합 엔탈피에 “생성물 빼기 반응물”을 적용한 거예요. 크기는 맞지만 부호가 틀려요. 결합을 끊는 것은 들어간 에너지이므로 + 부호를 가져요.",
        // EN (option C): Adding the two treats both processes as absorbing energy. Forming bonds releases energy, so its total is subtracted.
        "2": "두 값을 더하면 두 과정 모두 에너지를 흡수하는 것으로 보는 셈이에요. 결합이 생길 때는 에너지가 방출되므로 그 합은 빼야 해요.",
        // EN (option D): The coefficients tell you how many molecules react. Two molecules of O<sub>2</sub> means two O=O bonds to break, so the coefficients must be used.
        "3": "계수는 몇 분자가 반응하는지 알려 줘요. O<sub>2</sub> 분자 2개는 끊어야 하는 O=O 결합 2개를 뜻하므로 계수를 써야 해요.",
      },
    },

    // ── r1-2-q004 · multi · foundation · SL · Reactivity 1.2.1 · 2 marks
    "r1-2-q004": {
      // EN: <p>An enthalpy of combustion calculated from average bond enthalpies is different from the value found from accurate measurements. Which reasons explain this? Select <strong>all</strong> that apply.</p>
      stem: "<p>평균 결합 엔탈피로 계산한 연소 엔탈피는 정확한 측정값과 달라요. 이 차이를 설명하는 이유는 무엇인가요? 해당하는 것을 <strong>모두</strong> 고르세요.</p>",
      options: [
        // EN: Bond enthalpies are averages taken over many different compounds.
        "결합 엔탈피는 여러 화합물에 걸쳐 평균한 값이에요.",
        // EN: Bond enthalpies apply to gases, but some substances in the reaction are liquids under standard conditions.
        "결합 엔탈피는 기체에 적용되는데, 반응에 나오는 물질 중 일부는 표준 상태에서 액체예요.",
        // EN: Heat is lost to the surroundings when bond enthalpies are used.
        "결합 엔탈피를 쓰면 열이 주위로 빠져나가요.",
        // EN: The actual strength of a bond depends a little on the rest of the molecule it is in.
        "결합의 실제 세기는 그 결합이 들어 있는 분자의 나머지 부분에 따라 조금씩 달라요.",
        // EN: Bond enthalpies can only be used for endothermic reactions.
        "결합 엔탈피는 흡열 반응에만 쓸 수 있어요.",
      ],
      hints: [
        // EN: Ask what an "average" bond enthalpy is averaged over.
        "“평균” 결합 엔탈피가 무엇에 대해 평균한 값인지 생각해 보세요.",
        // EN: Ask what state the species must be in for a bond enthalpy to apply.
        "결합 엔탈피가 적용되려면 화학종이 어떤 상태여야 하는지 생각해 보세요.",
      ],
      // EN: <p>The C–H bond in methane is not exactly as strong as a C–H bond in ethanol, so the table gives an average over many compounds. Bond enthalpies also refer to gaseous species. If water forms as a liquid, extra energy is released as it condenses, and the bond-enthalpy calculation leaves that out.</p>
      solution: "<p>methane의 C–H 결합은 ethanol의 C–H 결합과 세기가 정확히 같지 않아서, 표에는 여러 화합물에 걸친 평균값이 실려 있어요. 결합 엔탈피는 기체 상태의 화학종에 대한 값이기도 해요. 물이 액체로 생기면 액화하면서 에너지가 더 방출되는데, 결합 엔탈피 계산에는 이것이 빠져 있어요.</p>",
      misconception: {
        // EN (option C): Heat loss is a problem with a <em>measurement</em> in a calorimeter. A calculation from a table of data involves no experiment, so nothing is lost.
        "2": "열 손실은 열량계에서 <em>측정할</em> 때 생기는 문제예요. 자료표로 하는 계산에는 실험이 없으므로 잃는 것이 없어요.",
        // EN (option E): Bond enthalpies can be used for any reaction. Exothermic ones such as combustion are the most common examples.
        "4": "결합 엔탈피는 어떤 반응에든 쓸 수 있어요. 연소 같은 발열 반응이 가장 흔한 예예요.",
      },
    },

    // ── r1-2-q005 · numeric · exam · SL · Reactivity 1.2.1 · 3 marks
    "r1-2-q005": {
      // EN: <p>Methane burns in oxygen: <span class="chem">CH4(g) + 2O2(g) -> CO2(g) + 2H2O(g)</span></p><p>Use average bond enthalpies from the data booklet to calculate the enthalpy change, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>methane이 산소 속에서 타요: <span class=\"chem\">CH4(g) + 2O2(g) -> CO2(g) + 2H2O(g)</span></p><p>데이터 부클릿의 평균 결합 엔탈피를 이용해 엔탈피 변화를 <span class=\"unit\">kJ mol-1</span> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: Draw the structures. CH<sub>4</sub> has 4 C–H bonds; each O<sub>2</sub> has one O=O; CO<sub>2</sub> has 2 C=O; each H<sub>2</sub>O has 2 O–H.
        "구조를 그려 보세요. CH<sub>4</sub>에는 C–H 결합이 4개, O<sub>2</sub> 하나에는 O=O가 하나, CO<sub>2</sub>에는 C=O가 2개, H<sub>2</sub>O 하나에는 O–H가 2개 있어요.",
        // EN: Booklet values: C–H 414, O=O 498, C=O 804, O–H 463 <span class="unit">kJ mol-1</span>.
        "부클릿 값: C–H 414, O=O 498, C=O 804, O–H 463 <span class=\"unit\">kJ mol-1</span>.",
      ],
      // EN: <div class="worked__math">Bonds broken = 4(C–H) + 2(O=O) = 4(414) + 2(498) = 1656 + 996 = +2652 <span class="unit">kJ mol-1</span> &nbsp; (M1)</div><div class="worked__math">Bonds formed = 2(C=O) + 4(O–H) = 2(804) + 4(463) = 1608 + 1852 = 3460 <span class="unit">kJ mol-1</span> &nbsp; (M2)</div><div class="worked__math">Δ<i>H</i> = 2652 − 3460 = <strong>−808 <span class="unit">kJ mol-1</span></strong> &nbsp; (M3)</div><p>Common slips: counting only 2 O–H bonds (one water molecule) gives +118; using formed − broken gives +808.</p>
      solution: "<div class=\"worked__math\">끊어지는 결합 = 4(C–H) + 2(O=O) = 4(414) + 2(498) = 1656 + 996 = +2652 <span class=\"unit\">kJ mol-1</span> &nbsp; (M1)</div><div class=\"worked__math\">생기는 결합 = 2(C=O) + 4(O–H) = 2(804) + 4(463) = 1608 + 1852 = 3460 <span class=\"unit\">kJ mol-1</span> &nbsp; (M2)</div><div class=\"worked__math\">Δ<i>H</i> = 2652 − 3460 = <strong>−808 <span class=\"unit\">kJ mol-1</span></strong> &nbsp; (M3)</div><p>흔한 실수: O–H 결합을 2개만 세면(물 분자 한 개) +118이 나오고, 생긴 것 − 끊어진 것으로 계산하면 +808이 나와요.</p>",
    },

    // ── r1-2-q006 · numeric · exam · SL · Reactivity 1.2.1 · 2 marks
    "r1-2-q006": {
      // EN: <p>Ethene reacts with hydrogen in the presence of a nickel catalyst: <span class="chem">C2H4(g) + H2(g) -> C2H6(g)</span></p><p>Use average bond enthalpies from the data booklet to calculate the enthalpy change, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>ethene이 니켈 촉매 존재하에서 수소와 반응해요: <span class=\"chem\">C2H4(g) + H2(g) -> C2H6(g)</span></p><p>데이터 부클릿의 평균 결합 엔탈피를 이용해 엔탈피 변화를 <span class=\"unit\">kJ mol-1</span> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: Only some bonds change. The C=C becomes C–C, the H–H breaks, and two new C–H bonds form. The other four C–H bonds are on both sides.
        "일부 결합만 변해요. C=C는 C–C가 되고, H–H는 끊어지고, 새 C–H 결합 2개가 생겨요. 나머지 C–H 결합 4개는 양쪽에 있어요.",
        // EN: C=C 614, H–H 436, C–C 346, C–H 414.
        "C=C 614, H–H 436, C–C 346, C–H 414.",
      ],
      // EN: <div class="worked__math">Bonds broken = C=C + H–H = 614 + 436 = +1050 <span class="unit">kJ mol-1</span></div><div class="worked__math">Bonds formed = C–C + 2(C–H) = 346 + 2(414) = 1174 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i> = 1050 − 1174 = <strong>−124 <span class="unit">kJ mol-1</span></strong></div><p>Counting every bond gives the same answer: broken 614 + 4(414) + 436 = 2706, formed 346 + 6(414) = 2830, and 2706 − 2830 = −124.</p>
      solution: "<div class=\"worked__math\">끊어지는 결합 = C=C + H–H = 614 + 436 = +1050 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">생기는 결합 = C–C + 2(C–H) = 346 + 2(414) = 1174 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i> = 1050 − 1174 = <strong>−124 <span class=\"unit\">kJ mol-1</span></strong></div><p>모든 결합을 세어도 답이 같아요. 끊어지는 결합 614 + 4(414) + 436 = 2706, 생기는 결합 346 + 6(414) = 2830이고, 2706 − 2830 = −124예요.</p>",
    },

    // ── r1-2-q007 · mcq · exam · SL · Reactivity 1.2.1 · 1 mark
    "r1-2-q007": {
      // EN: <p>Hydrazine has been used as a rocket fuel: <span class="chem">N2H4(g) + O2(g) -> N2(g) + 2H2O(g)</span></p><p>Hydrazine has the structure H<sub>2</sub>N–NH<sub>2</sub>. Use the booklet values for N–N, O=O and O–H, and these given values: N–H 391 <span class="unit">kJ mol-1</span>, N≡N 945 <span class="unit">kJ mol-1</span>. What is the enthalpy change, in <span class="unit">kJ mol-1</span>?</p>
      stem: "<p>hydrazine은 로켓 연료로 쓰여 왔어요: <span class=\"chem\">N2H4(g) + O2(g) -> N2(g) + 2H2O(g)</span></p><p>Hydrazine의 구조는 H<sub>2</sub>N–NH<sub>2</sub>예요. N–N, O=O, O–H는 부클릿 값을 쓰고, 주어진 값 N–H 391 <span class=\"unit\">kJ mol-1</span>, N≡N 945 <span class=\"unit\">kJ mol-1</span>도 이용하세요. 엔탈피 변화는 <span class=\"unit\">kJ mol-1</span> 단위로 얼마인가요?</p>",
      options: [
        // EN: −577
        "−577",
        // EN: +577
        "+577",
        // EN: −735
        "−735",
        // EN: +349
        "+349",
      ],
      hints: [
        // EN: Bonds broken: 4 N–H, 1 N–N (158), 1 O=O (498).
        "끊어지는 결합: N–H 4개, N–N 1개(158), O=O 1개(498).",
        // EN: Bonds formed: 1 N≡N and 4 O–H (463).
        "생기는 결합: N≡N 1개와 O–H 4개(463).",
      ],
      // EN: <div class="worked__math">Bonds broken = 4(391) + 158 + 498 = 2220 <span class="unit">kJ mol-1</span></div><div class="worked__math">Bonds formed = 945 + 4(463) = 2797 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i> = 2220 − 2797 = <strong>−577 <span class="unit">kJ mol-1</span></strong></div>
      solution: "<div class=\"worked__math\">끊어지는 결합 = 4(391) + 158 + 498 = 2220 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">생기는 결합 = 945 + 4(463) = 2797 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i> = 2220 − 2797 = <strong>−577 <span class=\"unit\">kJ mol-1</span></strong></div>",
      misconception: {
        // EN (option B): Right size, wrong sign: you calculated bonds formed − bonds broken.
        "1": "크기는 맞지만 부호가 틀렸어요. 생기는 결합 − 끊어지는 결합으로 계산했어요.",
        // EN (option C): You left out the N–N bond in hydrazine. Bonds broken are 4(N–H) + N–N + O=O.
        "2": "Hydrazine의 N–N 결합을 빠뜨렸어요. 끊어지는 결합은 4(N–H) + N–N + O=O예요.",
        // EN (option D): You counted the O–H bonds in only one water molecule. 2H<sub>2</sub>O contains 4 O–H bonds.
        "3": "물 분자 한 개의 O–H 결합만 셌어요. 2H<sub>2</sub>O에는 O–H 결합이 4개 있어요.",
      },
    },

    // ── r1-2-q008 · short · exam · SL · Reactivity 1.2.1 · 2 marks
    "r1-2-q008": {
      // EN: <p>The enthalpy of combustion of ethanol calculated from average bond enthalpies is −1263 <span class="unit">kJ mol-1</span> (with all species as gases). An accurate value measured under standard conditions, with ethanol and water as liquids, is −1367 <span class="unit">kJ mol-1</span>.</p><p>Explain why the two values differ.</p>
      stem: "<p>평균 결합 엔탈피로 계산한 ethanol의 연소 엔탈피는 −1263 <span class=\"unit\">kJ mol-1</span>이에요(모든 화학종이 기체일 때). ethanol과 물이 액체인 표준 조건에서 정확하게 측정한 값은 −1367 <span class=\"unit\">kJ mol-1</span>이에요.</p><p>두 값이 다른 이유를 설명하시오 (explain).</p>",
      hints: [
        // EN: There are two separate reasons. One is about the word "average".
        "이유는 두 가지예요. 하나는 “평균”이라는 말과 관련 있어요.",
        // EN: The other is about the states of ethanol and water at 298 K.
        "다른 하나는 298 K에서 ethanol과 물의 상태와 관련 있어요.",
      ],
      // EN: <p>Two reasons are needed for two marks. "Heat loss" scores nothing here: no experiment was done for the bond-enthalpy value, and the measured value is described as accurate.</p>
      solution: "<p>2점을 받으려면 이유가 두 가지 필요해요. 여기서 “열 손실”은 점수가 없어요. 결합 엔탈피 값은 실험을 하지 않고 구했고, 측정값은 정확하다고 했으니까요.</p>",
      // EN: <p>Average bond enthalpies are averages over many compounds, so the bonds in ethanol, CO<sub>2</sub> and H<sub>2</sub>O do not have exactly these strengths. Bond enthalpies also apply only to gaseous species; under standard conditions water forms as a liquid (and ethanol starts as a liquid), and the energy changes for these changes of state are not included in the calculation.</p>
      answer: "<p>평균 결합 엔탈피는 여러 화합물에 걸친 평균값이므로 ethanol, CO<sub>2</sub>, H<sub>2</sub>O의 결합이 정확히 이 세기를 가지지는 않아요. 결합 엔탈피는 기체 상태의 화학종에만 적용돼요. 표준 조건에서 물은 액체로 생기고(ethanol도 액체로 시작해요), 이런 상태 변화의 에너지 변화는 계산에 들어 있지 않아요.</p>",
      markscheme: [
        // EN: Bond enthalpies are average values (from a range of compounds), not the values for the specific bonds in these molecules.
        "결합 엔탈피는 (여러 화합물에 걸친) 평균값이며, 이 분자들에 있는 그 결합의 값이 아니다.",
        // EN: Bond enthalpies refer to the gaseous state, but ethanol / water are liquids under standard conditions, so the energy of the change of state (e.g. condensing water releases energy) is not included.
        "결합 엔탈피는 기체 상태에 대한 값인데 ethanol / 물은 표준 조건에서 액체이므로, 상태 변화의 에너지(예: 물이 액화할 때 에너지가 방출됨)가 들어 있지 않다.",
      ],
    },

    // ── r1-2-q009 · numeric · exam · SL · Reactivity 1.2.1 · 2 marks
    "r1-2-q009": {
      // EN: <p>For the reaction <span class="chem">H2(g) + F2(g) -> 2HF(g)</span>, Δ<i>H</i> = −542 <span class="unit">kJ mol-1</span>.</p><p>The H–F bond enthalpy is 568 <span class="unit">kJ mol-1</span> (given). Use the booklet value for H–H to determine the F–F bond enthalpy, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>반응 <span class=\"chem\">H2(g) + F2(g) -> 2HF(g)</span>의 Δ<i>H</i> = −542 <span class=\"unit\">kJ mol-1</span>예요.</p><p>H–F 결합 엔탈피는 568 <span class=\"unit\">kJ mol-1</span>(주어진 값)예요. H–H는 부클릿 값을 이용해 F–F 결합 엔탈피를 <span class=\"unit\">kJ mol-1</span> 단위로 구하시오 (determine).</p>",
      hints: [
        // EN: Write the bond-enthalpy equation with the unknown as <i>x</i>: −542 = (436 + <i>x</i>) − 2(568).
        "모르는 값을 <i>x</i>로 놓고 결합 엔탈피 식을 쓰세요: −542 = (436 + <i>x</i>) − 2(568).",
        // EN: Solve for <i>x</i>.
        "<i>x</i>를 구하세요.",
      ],
      // EN: <div class="worked__math">−542 = (436 + <i>x</i>) − 2(568)</div><div class="worked__math">−542 = <i>x</i> − 700</div><div class="worked__math"><i>x</i> = <strong>+158 <span class="unit">kJ mol-1</span></strong></div><p>A bond enthalpy is always positive. A negative answer here would mean the bonds-broken and bonds-formed terms had been swapped.</p>
      solution: "<div class=\"worked__math\">−542 = (436 + <i>x</i>) − 2(568)</div><div class=\"worked__math\">−542 = <i>x</i> − 700</div><div class=\"worked__math\"><i>x</i> = <strong>+158 <span class=\"unit\">kJ mol-1</span></strong></div><p>결합 엔탈피는 항상 양수예요. 여기서 음수가 나왔다면 끊어지는 결합 항과 생기는 결합 항을 서로 바꿔 쓴 거예요.</p>",
    },

    // ── r1-2-q010 · order · foundation · SL · Reactivity 1.2.1 · 2 marks
    "r1-2-q010": {
      // EN: <p>Put these steps in order to calculate an enthalpy change from average bond enthalpies.</p>
      stem: "<p>평균 결합 엔탈피로 엔탈피 변화를 계산하는 단계를 순서대로 놓으세요.</p>",
      options: [
        // EN: Write the balanced equation and draw the structure of every species, so that every bond is visible.
        "균형 맞춘 반응식을 쓰고 모든 물질의 구조를 그려서 모든 결합이 보이게 해요.",
        // EN: List the bonds broken in the reactants, multiplied by the coefficients, and add their bond enthalpies.
        "반응물에서 끊어지는 결합을 계수를 곱해 나열하고 결합 엔탈피를 더해요.",
        // EN: List the bonds formed in the products, multiplied by the coefficients, and add their bond enthalpies.
        "생성물에서 생기는 결합을 계수를 곱해 나열하고 결합 엔탈피를 더해요.",
        // EN: Subtract: Δ<i>H</i> = Σ(bonds broken) − Σ(bonds formed).
        "빼요: Δ<i>H</i> = Σ(끊어지는 결합) − Σ(생기는 결합).",
        // EN: Write the answer with its sign and the unit kJ mol<sup>−1</sup>.
        "답을 부호와 단위 kJ mol<sup>−1</sup>와 함께 써요.",
      ],
      hints: [
        // EN: You cannot count bonds until you can see them.
        "결합이 보여야 셀 수 있어요.",
      ],
      // EN: <p>Structures first, then the two totals, then the subtraction, then the sign and unit. Most lost marks come from a bond that was never drawn, so the first step matters most.</p>
      solution: "<p>먼저 구조, 그다음 두 합계, 그다음 뺄셈, 마지막으로 부호와 단위예요. 점수를 잃는 대부분은 그리지 않은 결합 때문이므로 첫 단계가 가장 중요해요.</p>",
    },

    // ── r1-2-q011 · numeric · challenge · SL · Reactivity 1.2.1 · 3 marks
    "r1-2-q011": {
      // EN: <p>Use average bond enthalpies from the data booklet to estimate the energy released, in <span class="unit">kJ</span>, when 10.0 <span class="unit">g</span> of methane burns completely to form carbon dioxide and water vapour.</p><p><i>A</i><sub>r</sub>: C = 12.01, H = 1.01.</p>
      stem: "<p>데이터 부클릿의 평균 결합 엔탈피를 이용해, methane 10.0 <span class=\"unit\">g</span>이 완전 연소해서 이산화 탄소와 수증기가 될 때 방출되는 에너지를 <span class=\"unit\">kJ</span> 단위로 어림하시오 (estimate).</p><p><i>A</i><sub>r</sub>: C = 12.01, H = 1.01.</p>",
      hints: [
        // EN: First find Δ<i>H</i> per mole of CH<sub>4</sub> from bond enthalpies (break 4 C–H and 2 O=O; form 2 C=O and 4 O–H).
        "먼저 결합 엔탈피로 CH<sub>4</sub> 1몰당 Δ<i>H</i>를 구하세요(C–H 4개와 O=O 2개가 끊어지고, C=O 2개와 O–H 4개가 생겨요).",
        // EN: Then find the amount of methane in 10.0 g and scale.
        "그다음 10.0 g에 들어 있는 methane의 양을 구해 비례해 계산하세요.",
      ],
      // EN: <div class="worked__math">Δ<i>H</i> = [4(414) + 2(498)] − [2(804) + 4(463)] = 2652 − 3460 = −808 <span class="unit">kJ mol-1</span></div><div class="worked__math"><i>n</i>(CH<sub>4</sub>) = 10.0 ÷ 16.05 = 0.6231 mol</div><div class="worked__math">Energy released = 0.6231 × 808 = <strong>503 <span class="unit">kJ</span></strong></div><p>The question asks for energy <em>released</em>, so a positive number is fine here. Written as an enthalpy change it would be −503 kJ.</p>
      solution: "<div class=\"worked__math\">Δ<i>H</i> = [4(414) + 2(498)] − [2(804) + 4(463)] = 2652 − 3460 = −808 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\"><i>n</i>(CH<sub>4</sub>) = 10.0 ÷ 16.05 = 0.6231 mol</div><div class=\"worked__math\">방출되는 에너지 = 0.6231 × 808 = <strong>503 <span class=\"unit\">kJ</span></strong></div><p>문제가 <em>방출되는</em> 에너지를 물었으므로 양수로 답해도 돼요. 엔탈피 변화로 쓰면 −503 kJ이에요.</p>",
    },

    // ── r1-2-q012 · mcq · challenge · SL · Reactivity 1.2.1 · 1 mark
    "r1-2-q012": {
      // EN: <p>For which reaction would Δ<i>H</i> calculated from bond enthalpies be closest to an accurate experimental value?</p>
      stem: "<p>결합 엔탈피로 계산한 Δ<i>H</i>가 정확한 실험값에 가장 가까운 반응은 어느 것인가요?</p>",
      options: [
        // EN: <span class="chem">H2(g) + Cl2(g) -> 2HCl(g)</span>
        "<span class=\"chem\">H2(g) + Cl2(g) -> 2HCl(g)</span>",
        // EN: <span class="chem">C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)</span>
        "<span class=\"chem\">C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)</span>",
        // EN: <span class="chem">C6H12O6(s) + 6O2(g) -> 6CO2(g) + 6H2O(l)</span>
        "<span class=\"chem\">C6H12O6(s) + 6O2(g) -> 6CO2(g) + 6H2O(l)</span>",
        // EN: <span class="chem">CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)</span>
        "<span class=\"chem\">CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)</span>",
      ],
      hints: [
        // EN: Two things make bond-enthalpy answers inaccurate: averaging, and non-gaseous species.
        "결합 엔탈피로 구한 답이 부정확해지는 이유는 두 가지예요. 평균을 쓰는 것과, 기체가 아닌 화학종이 있는 것이에요.",
        // EN: For a diatomic molecule there is only one compound the value can come from.
        "이원자 분자에서는 그 값이 나올 수 있는 화합물이 하나뿐이에요.",
      ],
      // EN: <p>Every species in H<sub>2</sub> + Cl<sub>2</sub> → 2HCl is a gas, and each bond is in a diatomic molecule. The H–H, Cl–Cl and H–Cl values come from those exact molecules, not from an average, so the calculated value matches experiment closely.</p>
      solution: "<p>H<sub>2</sub> + Cl<sub>2</sub> → 2HCl의 모든 화학종은 기체이고, 각 결합은 이원자 분자 안에 있어요. H–H, Cl–Cl, H–Cl 값은 평균이 아니라 바로 그 분자에서 나온 값이므로, 계산값이 실험값과 매우 가까워요.</p>",
      misconception: {
        // EN (option B): Ethanol and water are liquids here, and bond enthalpies apply only to gases. The C–H, C–C and C–O values are also averages over many compounds.
        "1": "여기서 ethanol과 물은 액체인데, 결합 엔탈피는 기체에만 적용돼요. C–H, C–C, C–O 값도 여러 화합물에 걸친 평균이에요.",
        // EN (option C): Glucose is a solid and water a liquid, so the change-of-state energies are missing from a bond-enthalpy calculation. Many of its bond values are also averages.
        "2": "포도당은 고체이고 물은 액체이므로, 상태 변화의 에너지가 결합 엔탈피 계산에서 빠져요. 결합 값 중 많은 것도 평균값이에요.",
        // EN (option D): The water is a liquid in this equation, so the energy released when it condenses is not counted in the bond-enthalpy calculation.
        "3": "이 반응식에서 물은 액체이므로, 물이 액화할 때 방출되는 에너지가 결합 엔탈피 계산에 들어 있지 않아요.",
      },
    },

    // ── r1-2-q013 · numeric · challenge · SL · Reactivity 1.2.1 · 3 marks
    "r1-2-q013": {
      // EN: <p>Hydrogen peroxide decomposes: <span class="chem">2H2O2(g) -> 2H2O(g) + O2(g)</span>. Hydrogen peroxide has the structure H–O–O–H.</p><p>Use average bond enthalpies from the data booklet to calculate the enthalpy change <strong>per mole of hydrogen peroxide</strong>, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>과산화 수소가 분해돼요: <span class=\"chem\">2H2O2(g) -> 2H2O(g) + O2(g)</span>. 과산화 수소의 구조는 H–O–O–H예요.</p><p>데이터 부클릿의 평균 결합 엔탈피를 이용해 <strong>과산화 수소 1몰당</strong> 엔탈피 변화를 <span class=\"unit\">kJ mol-1</span> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: For the equation as written: break 4 O–H and 2 O–O; form 4 O–H and 1 O=O.
        "쓰인 그대로의 반응식에서는 O–H 4개와 O–O 2개가 끊어지고, O–H 4개와 O=O 1개가 생겨요.",
        // EN: O–O 144, O=O 498. Then divide the answer for the equation by 2.
        "O–O 144, O=O 498. 반응식에 대한 답을 2로 나누세요.",
      ],
      // EN: <div class="worked__math">Bonds broken = 4(463) + 2(144) = 2140 <span class="unit">kJ mol-1</span></div><div class="worked__math">Bonds formed = 4(463) + 498 = 2350 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i>(equation) = 2140 − 2350 = −210 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i>(per mol H<sub>2</sub>O<sub>2</sub>) = −210 ÷ 2 = <strong>−105 <span class="unit">kJ mol-1</span></strong></div><p>The O–H bonds cancel: in effect two weak O–O bonds are replaced by one strong O=O bond.</p>
      solution: "<div class=\"worked__math\">끊어지는 결합 = 4(463) + 2(144) = 2140 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">생기는 결합 = 4(463) + 498 = 2350 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i>(반응식) = 2140 − 2350 = −210 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i>(H<sub>2</sub>O<sub>2</sub> 1몰당) = −210 ÷ 2 = <strong>−105 <span class=\"unit\">kJ mol-1</span></strong></div><p>O–H 결합은 상쇄돼요. 결국 약한 O–O 결합 2개가 강한 O=O 결합 1개로 바뀐 셈이에요.</p>",
    },

    // ── r1-2-q014 · mcq · foundation · SL · Reactivity 1.2.1 · 1 mark
    "r1-2-q014": {
      // EN: <p>The combustion of propane is exothermic. Which statement explains this in terms of bonds?</p>
      stem: "<p>propane의 연소는 발열 반응이에요. 결합의 관점에서 이를 설명하는 것은 어느 것인가요?</p>",
      options: [
        // EN: More energy is absorbed when the bonds in the reactants break than is released when the bonds in the products form.
        "반응물의 결합이 끊어질 때 흡수하는 에너지가 생성물의 결합이 생길 때 방출하는 에너지보다 많아요.",
        // EN: More energy is released when the bonds in the products form than is absorbed when the bonds in the reactants break.
        "생성물의 결합이 생길 때 방출하는 에너지가 반응물의 결합이 끊어질 때 흡수하는 에너지보다 많아요.",
        // EN: Energy is released when the bonds in propane break.
        "propane의 결합이 끊어질 때 에너지가 방출돼요.",
        // EN: The products have more bonds than the reactants.
        "생성물에는 반응물보다 결합이 더 많아요.",
      ],
      hints: [
        // EN: Exothermic means more energy out than in. Where does energy come out?
        "발열은 들어간 것보다 나온 에너지가 많다는 뜻이에요. 에너지는 어디서 나올까요?",
      ],
      // EN: <p>Breaking bonds takes energy in; forming bonds gives energy out. Because Σ(bonds formed) is larger than Σ(bonds broken), there is a net release of energy, so Δ<i>H</i> is negative.</p>
      solution: "<p>결합이 끊어질 때는 에너지가 들어가고, 결합이 생길 때는 에너지가 나와요. Σ(생기는 결합)이 Σ(끊어지는 결합)보다 크므로 에너지가 알짜로 방출되고, Δ<i>H</i>는 음수예요.</p>",
      misconception: {
        // EN (option A): That describes an endothermic reaction: overall energy would be taken in.
        "0": "그것은 흡열 반응을 설명한 거예요. 그러면 전체적으로 에너지가 흡수돼요.",
        // EN (option C): Bond breaking always absorbs energy. The energy comes from forming the strong C=O and O–H bonds.
        "2": "결합이 끊어질 때는 항상 에너지가 흡수돼요. 에너지는 강한 C=O와 O–H 결합이 생기는 데서 나와요.",
        // EN (option D): Counting bonds is not enough. It is the total bond <em>enthalpy</em> that matters, and some bonds are much stronger than others.
        "3": "결합의 수만 세어서는 충분하지 않아요. 중요한 것은 결합 <em>엔탈피</em>의 합이고, 어떤 결합은 다른 결합보다 훨씬 강해요.",
      },
    },

    // ── r1-2-q015 · mcq · foundation · SL · Reactivity 1.2.2 · 1 mark
    "r1-2-q015": {
      // EN: <p>Which statement is Hess’s law?</p>
      stem: "<p>다음 중 헤스 법칙인 것은 무엇인가요?</p>",
      options: [
        // EN: The enthalpy change for a reaction depends on the number of steps it takes.
        "반응의 엔탈피 변화는 거치는 단계의 수에 따라 달라요.",
        // EN: The enthalpy change for a reaction is independent of the pathway between the initial and final states.
        "반응의 엔탈피 변화는 처음 상태와 나중 상태 사이의 경로와 관계없어요.",
        // EN: The enthalpy change of a reaction equals the activation energy of the slowest step.
        "반응의 엔탈피 변화는 가장 느린 단계의 활성화 에너지와 같아요.",
        // EN: Energy is released when bonds break and absorbed when bonds form.
        "결합이 끊어질 때는 에너지가 방출되고 결합이 생길 때는 에너지가 흡수돼요.",
      ],
      hints: [
        // EN: Think of the height difference between the bottom and the top of a hill. Does it depend on the path you climb?
        "언덕 아래와 꼭대기의 높이 차를 떠올려 보세요. 어느 길로 오르느냐에 따라 달라지나요?",
      ],
      // EN: <p>Hess’s law: the enthalpy change for a reaction is independent of the pathway between the initial and final states. It follows from the conservation of energy.</p>
      solution: "<p>헤스 법칙: 반응의 엔탈피 변화는 처음 상태와 나중 상태 사이의 경로와 관계없어요. 에너지 보존에서 나오는 결과예요.</p>",
      misconception: {
        // EN (option A): This is the opposite of Hess’s law. However many steps you take, the total enthalpy change between the same start and finish is the same.
        "0": "헤스 법칙과 정반대예요. 단계가 몇 개든 같은 출발점과 도착점 사이의 전체 엔탈피 변화는 같아요.",
        // EN (option C): Activation energy is about rate (Reactivity 2.2), not about the overall enthalpy change.
        "2": "활성화 에너지는 반응 속도와 관련 있어요(Reactivity 2.2). 반응 전체의 엔탈피 변화와는 관계없어요.",
        // EN (option D): This statement is wrong in itself (breaking absorbs, forming releases), and it is not Hess’s law.
        "3": "이 진술은 그 자체로 틀렸고(끊을 때 흡수, 생길 때 방출), 헤스 법칙도 아니에요.",
      },
    },

    // ── r1-2-q016 · mcq · foundation · SL · Reactivity 1.2.2 · 1 mark
    "r1-2-q016": {
      // EN: <p>For the reaction <span class="chem">A -> 2B</span>, Δ<i>H</i> = −120 <span class="unit">kJ mol-1</span>.</p><p>What is Δ<i>H</i> for <span class="chem">4B -> 2A</span>?</p>
      stem: "<p>반응 <span class=\"chem\">A -> 2B</span>의 Δ<i>H</i> = −120 <span class=\"unit\">kJ mol-1</span>이에요.</p><p><span class=\"chem\">4B -> 2A</span>의 Δ<i>H</i>는 얼마인가요?</p>",
      options: [
        // EN: −240 <span class="unit">kJ mol-1</span>
        "−240 <span class=\"unit\">kJ mol-1</span>",
        // EN: +120 <span class="unit">kJ mol-1</span>
        "+120 <span class=\"unit\">kJ mol-1</span>",
        // EN: +60 <span class="unit">kJ mol-1</span>
        "+60 <span class=\"unit\">kJ mol-1</span>",
        // EN: +240 <span class="unit">kJ mol-1</span>
        "+240 <span class=\"unit\">kJ mol-1</span>",
      ],
      hints: [
        // EN: The new equation is the old one reversed, and also multiplied by 2.
        "새 반응식은 원래 식을 뒤집고 2를 곱한 거예요.",
      ],
      // EN: <div class="worked__math">Reverse: <span class="chem">2B -> A</span>, Δ<i>H</i> = +120 <span class="unit">kJ mol-1</span></div><div class="worked__math">Multiply by 2: <span class="chem">4B -> 2A</span>, Δ<i>H</i> = 2 × (+120) = <strong>+240 <span class="unit">kJ mol-1</span></strong></div>
      solution: "<div class=\"worked__math\">뒤집기: <span class=\"chem\">2B -> A</span>, Δ<i>H</i> = +120 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">2를 곱하기: <span class=\"chem\">4B -> 2A</span>, Δ<i>H</i> = 2 × (+120) = <strong>+240 <span class=\"unit\">kJ mol-1</span></strong></div>",
      misconception: {
        // EN (option A): You doubled the equation but did not change the sign. Reversing a reaction changes the sign of Δ<i>H</i>.
        "0": "식을 두 배로만 하고 부호를 바꾸지 않았어요. 반응을 뒤집으면 Δ<i>H</i>의 부호가 바뀌어요.",
        // EN (option B): You reversed the equation but did not double it. The new equation uses twice as much of everything.
        "1": "식을 뒤집기만 하고 두 배로 하지 않았어요. 새 식에는 모든 물질이 두 배로 들어가요.",
        // EN (option C): You halved instead of doubling. 4B is twice 2B.
        "2": "두 배가 아니라 절반으로 했어요. 4B는 2B의 두 배예요.",
      },
    },

    // ── r1-2-q017 · numeric · foundation · SL · Reactivity 1.2.2 · 2 marks
    "r1-2-q017": {
      // EN: <p>Use these equations:</p><p><span class="chem">2Cu(s) + O2(g) -> 2CuO(s)</span> &nbsp; Δ<i>H</i> = −314 <span class="unit">kJ mol-1</span></p><p><span class="chem">2Cu2O(s) + O2(g) -> 4CuO(s)</span> &nbsp; Δ<i>H</i> = −292 <span class="unit">kJ mol-1</span></p><p>to calculate Δ<i>H</i>, in <span class="unit">kJ mol-1</span>, for <span class="chem">4Cu(s) + O2(g) -> 2Cu2O(s)</span>.</p>
      stem: "<p>다음 반응식을 이용하세요.</p><p><span class=\"chem\">2Cu(s) + O2(g) -> 2CuO(s)</span> &nbsp; Δ<i>H</i> = −314 <span class=\"unit\">kJ mol-1</span></p><p><span class=\"chem\">2Cu2O(s) + O2(g) -> 4CuO(s)</span> &nbsp; Δ<i>H</i> = −292 <span class=\"unit\">kJ mol-1</span></p><p>이 식들로 <span class=\"chem\">4Cu(s) + O2(g) -> 2Cu2O(s)</span>의 Δ<i>H</i>를 <span class=\"unit\">kJ mol-1</span> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: You need 4Cu on the left, so double the first equation.
        "왼쪽에 4Cu가 필요하므로 첫 번째 식에 2를 곱해요.",
        // EN: You need 2Cu<sub>2</sub>O on the right, so reverse the second equation. Then add.
        "오른쪽에 2Cu<sub>2</sub>O가 필요하므로 두 번째 식을 뒤집어요. 그다음 더해요.",
      ],
      // EN: <div class="worked__math">2 × first: <span class="chem">4Cu(s) + 2O2(g) -> 4CuO(s)</span> &nbsp; Δ<i>H</i> = −628 <span class="unit">kJ mol-1</span></div><div class="worked__math">reverse second: <span class="chem">4CuO(s) -> 2Cu2O(s) + O2(g)</span> &nbsp; Δ<i>H</i> = +292 <span class="unit">kJ mol-1</span></div><div class="worked__math">Add (4CuO and one O<sub>2</sub> cancel): Δ<i>H</i> = −628 + 292 = <strong>−336 <span class="unit">kJ mol-1</span></strong></div>
      solution: "<div class=\"worked__math\">2 × 첫 번째 식: <span class=\"chem\">4Cu(s) + 2O2(g) -> 4CuO(s)</span> &nbsp; Δ<i>H</i> = −628 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">두 번째 식 뒤집기: <span class=\"chem\">4CuO(s) -> 2Cu2O(s) + O2(g)</span> &nbsp; Δ<i>H</i> = +292 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">더하기(4CuO와 O<sub>2</sub> 하나가 소거돼요): Δ<i>H</i> = −628 + 292 = <strong>−336 <span class=\"unit\">kJ mol-1</span></strong></div>",
    },

    // ── r1-2-q018 · numeric · exam · SL · Reactivity 1.2.2 · 2 marks
    "r1-2-q018": {
      // EN: <p>Use these equations:</p><p><span class="chem">C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)</span> &nbsp; Δ<i>H</i> = −1367 <span class="unit">kJ mol-1</span></p><p><span class="chem">CH3CHO(l) + 5/2O2(g) -> 2CO2(g) + 2H2O(l)</span> &nbsp; Δ<i>H</i> = −1167 <span class="unit">kJ mol-1</span></p><p>to calculate Δ<i>H</i>, in <span class="unit">kJ mol-1</span>, for the oxidation of ethanol to ethanal: <span class="chem">C2H5OH(l) + ½O2(g) -> CH3CHO(l) + H2O(l)</span>.</p>
      stem: "<p>다음 반응식을 이용하세요.</p><p><span class=\"chem\">C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)</span> &nbsp; Δ<i>H</i> = −1367 <span class=\"unit\">kJ mol-1</span></p><p><span class=\"chem\">CH3CHO(l) + 5/2O2(g) -> 2CO2(g) + 2H2O(l)</span> &nbsp; Δ<i>H</i> = −1167 <span class=\"unit\">kJ mol-1</span></p><p>이 식들로 ethanol이 ethanal로 산화되는 반응 <span class=\"chem\">C2H5OH(l) + ½O2(g) -> CH3CHO(l) + H2O(l)</span>의 Δ<i>H</i>를 <span class=\"unit\">kJ mol-1</span> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: Ethanol is a reactant in the target, so keep the first equation as it is.
        "목표에서 ethanol은 반응물이므로 첫 번째 식은 그대로 둬요.",
        // EN: Ethanal is a product in the target, so reverse the second equation. Then add.
        "목표에서 ethanal은 생성물이므로 두 번째 식을 뒤집어요. 그다음 더해요.",
      ],
      // EN: <div class="worked__math">first: <span class="chem">C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)</span> &nbsp; −1367</div><div class="worked__math">reverse second: <span class="chem">2CO2(g) + 2H2O(l) -> CH3CHO(l) + 5/2O2(g)</span> &nbsp; +1167</div><div class="worked__math">Add: 2CO<sub>2</sub> cancels, 2H<sub>2</sub>O cancels leaving H<sub>2</sub>O on the right, 3O<sub>2</sub> − 5/2O<sub>2</sub> leaves ½O<sub>2</sub> on the left</div><div class="worked__math">Δ<i>H</i> = −1367 + 1167 = <strong>−200 <span class="unit">kJ mol-1</span></strong></div>
      solution: "<div class=\"worked__math\">첫 번째: <span class=\"chem\">C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)</span> &nbsp; −1367</div><div class=\"worked__math\">두 번째 식 뒤집기: <span class=\"chem\">2CO2(g) + 2H2O(l) -> CH3CHO(l) + 5/2O2(g)</span> &nbsp; +1167</div><div class=\"worked__math\">더하기: 2CO<sub>2</sub>가 소거되고, 2H<sub>2</sub>O가 소거되어 H<sub>2</sub>O가 오른쪽에 남고, 3O<sub>2</sub> − 5/2O<sub>2</sub>는 ½O<sub>2</sub>를 왼쪽에 남겨요</div><div class=\"worked__math\">Δ<i>H</i> = −1367 + 1167 = <strong>−200 <span class=\"unit\">kJ mol-1</span></strong></div>",
    },

    // ── r1-2-q019 · mcq · exam · SL · Reactivity 1.2.2 · 1 mark
    "r1-2-q019": {
      // EN: <p>In an energy cycle, reactants X can be turned into products Y directly (Δ<i>H</i><sub>x</sub>). Both X and Y can also be turned into the same substances Z: X → Z has Δ<i>H</i><sub>1</sub> and Y → Z has Δ<i>H</i><sub>2</sub>.</p><p>Which expression gives Δ<i>H</i><sub>x</sub>?</p>
      stem: "<p>에너지 순환에서 반응물 X는 생성물 Y로 직접 바뀔 수 있어요(Δ<i>H</i><sub>x</sub>). X와 Y는 둘 다 같은 물질 Z로도 바뀔 수 있어요. X → Z는 Δ<i>H</i><sub>1</sub>이고 Y → Z는 Δ<i>H</i><sub>2</sub>예요.</p><p>Δ<i>H</i><sub>x</sub>를 나타내는 식은 어느 것인가요?</p>",
      options: [
        // EN: Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub>
        "Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub>",
        // EN: Δ<i>H</i><sub>1</sub> + Δ<i>H</i><sub>2</sub>
        "Δ<i>H</i><sub>1</sub> + Δ<i>H</i><sub>2</sub>",
        // EN: Δ<i>H</i><sub>2</sub> − Δ<i>H</i><sub>1</sub>
        "Δ<i>H</i><sub>2</sub> − Δ<i>H</i><sub>1</sub>",
        // EN: −Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub>
        "−Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub>",
      ],
      hints: [
        // EN: Write the indirect route from X to Y: X → Z, then Z → Y.
        "X에서 Y로 가는 간접 경로를 써 보세요. X → Z, 그다음 Z → Y예요.",
        // EN: Going against an arrow changes the sign of its Δ<i>H</i>.
        "화살표를 거슬러 가면 그 Δ<i>H</i>의 부호가 바뀌어요.",
      ],
      // EN: <p>Route X → Z → Y: the first step is Δ<i>H</i><sub>1</sub>; the second step is the reverse of Y → Z, so it is −Δ<i>H</i><sub>2</sub>. By Hess’s law Δ<i>H</i><sub>x</sub> = Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub>. This is the shape of the cycle used with combustion data.</p>
      solution: "<p>경로 X → Z → Y에서 첫 단계는 Δ<i>H</i><sub>1</sub>이고, 두 번째 단계는 Y → Z의 반대이므로 −Δ<i>H</i><sub>2</sub>예요. 헤스 법칙에 따라 Δ<i>H</i><sub>x</sub> = Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub>예요. 연소 자료에 쓰는 순환 도식이 이런 모양이에요.</p>",
      misconception: {
        // EN (option B): The indirect route is X → Z then Z → Y. The second step goes against the Y → Z arrow, so its sign must change.
        "1": "간접 경로는 X → Z, 그다음 Z → Y예요. 두 번째 단계는 Y → Z 화살표를 거슬러 가므로 부호가 바뀌어야 해요.",
        // EN (option C): This would be the route Y → X, the reverse of the one asked for.
        "2": "그것은 Y → X 경로로, 묻는 것의 반대예요.",
        // EN (option D): Only one of the two arrows is followed backwards. Going X → Z follows Δ<i>H</i><sub>1</sub> forwards.
        "3": "두 화살표 중 하나만 거꾸로 따라가요. X → Z는 Δ<i>H</i><sub>1</sub>을 그대로 따라가요.",
      },
    },

    // ── r1-2-q020 · numeric · challenge · SL · Reactivity 1.2.2 · 4 marks
    "r1-2-q020": {
      // EN: <p>The enthalpy change for <span class="chem">CuSO4(s) + 5H2O(l) -> CuSO4.5H2O(s)</span> cannot be measured directly. A student dissolves each solid in water instead.</p><p>Experiment 1: 0.0250 mol of anhydrous <span class="chem">CuSO4</span> is added to 50.0 g of water. The temperature rises by 7.9 K.</p><p>Experiment 2: 0.0250 mol of <span class="chem">CuSO4.5H2O</span> is added to 50.0 g of water. The temperature falls by 1.3 K.</p><p>Assume the mass heated is 50.0 g and <i>c</i> = 4.18 J g<sup>−1</sup> K<sup>−1</sup>. Calculate Δ<i>H</i> for the hydration reaction, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p><span class=\"chem\">CuSO4(s) + 5H2O(l) -> CuSO4.5H2O(s)</span>의 엔탈피 변화는 직접 측정할 수 없어요. 한 학생이 대신 각 고체를 물에 녹여요.</p><p>실험 1: 무수 <span class=\"chem\">CuSO4</span> 0.0250 mol을 물 50.0 g에 넣어요. 온도가 7.9 K 올라요.</p><p>실험 2: <span class=\"chem\">CuSO4.5H2O</span> 0.0250 mol을 물 50.0 g에 넣어요. 온도가 1.3 K 내려가요.</p><p>가열된 질량은 50.0 g이고 <i>c</i> = 4.18 J g<sup>−1</sup> K<sup>−1</sup>라고 가정하세요. 수화 반응의 Δ<i>H</i>를 <span class=\"unit\">kJ mol-1</span> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: Find Δ<i>H</i> for each dissolving with <i>Q</i> = <i>mc</i>Δ<i>T</i> and Δ<i>H</i> = −<i>Q</i>/<i>n</i>. Watch the signs: one warms, one cools.
        "각 용해의 Δ<i>H</i>를 <i>Q</i> = <i>mc</i>Δ<i>T</i>와 Δ<i>H</i> = −<i>Q</i>/<i>n</i>으로 구하세요. 부호에 주의하세요. 하나는 따뜻해지고 하나는 차가워져요.",
        // EN: Both solids end as the same solution. Route: CuSO<sub>4</sub>(s) → solution, then solution → CuSO<sub>4</sub>·5H<sub>2</sub>O(s), which is the reverse of experiment 2.
        "두 고체는 같은 용액이 돼요. 경로: CuSO<sub>4</sub>(s) → 용액, 그다음 용액 → CuSO<sub>4</sub>·5H<sub>2</sub>O(s)이고, 이것은 실험 2의 반대예요.",
      ],
      // EN: <div class="worked__math">Exp 1: <i>Q</i> = 50.0 × 4.18 × 7.9 = 1651 J; Δ<i>H</i><sub>1</sub> = −1.651 kJ ÷ 0.0250 mol = −66.0 <span class="unit">kJ mol-1</span></div><div class="worked__math">Exp 2: <i>Q</i> = 50.0 × 4.18 × 1.3 = 272 J absorbed; Δ<i>H</i><sub>2</sub> = +0.272 kJ ÷ 0.0250 mol = +10.9 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i>(hydration) = Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub> = −66.0 − (+10.9) = <strong>−76.9 <span class="unit">kJ mol-1</span></strong></div><p>Hess’s law lets two reactions you <em>can</em> measure give the enthalpy change of one you cannot. The temperature changes are only given to 2 s.f., so −77 is also a fair answer.</p>
      solution: "<div class=\"worked__math\">실험 1: <i>Q</i> = 50.0 × 4.18 × 7.9 = 1651 J; Δ<i>H</i><sub>1</sub> = −1.651 kJ ÷ 0.0250 mol = −66.0 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">실험 2: <i>Q</i> = 50.0 × 4.18 × 1.3 = 272 J 흡수; Δ<i>H</i><sub>2</sub> = +0.272 kJ ÷ 0.0250 mol = +10.9 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i>(수화) = Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub> = −66.0 − (+10.9) = <strong>−76.9 <span class=\"unit\">kJ mol-1</span></strong></div><p>헤스 법칙을 쓰면 측정할 <em>수 있는</em> 두 반응으로, 측정할 수 없는 반응의 엔탈피 변화를 구할 수 있어요. 온도 변화가 유효 숫자 2자리로만 주어졌으므로 −77도 괜찮은 답이에요.</p>",
    },

    // ── r1-2-q021 · short · exam · SL · Reactivity 1.2.2 · 2 marks
    "r1-2-q021": {
      // EN: <p>State Hess’s law and explain why it must be true.</p>
      stem: "<p>헤스 법칙을 쓰시오 (state). 그리고 그 법칙이 반드시 성립하는 이유를 설명하시오 (explain).</p>",
      hints: [
        // EN: The guiding question of this topic names the law that Hess’s law depends on.
        "이 단원의 탐구 질문에 헤스 법칙이 바탕으로 하는 법칙의 이름이 나와 있어요.",
      ],
      // EN: <p>The second mark needs the idea of a cycle: out by one route, back by another, ending where you started with a net gain or loss of energy. That is impossible.</p>
      solution: "<p>두 번째 점수는 순환 도식의 아이디어가 있어야 받아요. 한 경로로 나갔다가 다른 경로로 돌아와서 출발점에 섰는데 에너지가 남거나 모자란다면, 그것은 불가능해요.</p>",
      // EN: <p>The enthalpy change for a reaction is independent of the pathway between the initial and final states. If two routes between the same states had different enthalpy changes, you could go one way and come back the other and create (or destroy) energy, which breaks the law of conservation of energy.</p>
      answer: "<p>반응의 엔탈피 변화는 처음 상태와 나중 상태 사이의 경로와 관계없어요. 같은 두 상태 사이의 두 경로의 엔탈피 변화가 다르다면, 한쪽으로 갔다가 다른 쪽으로 돌아와서 에너지를 만들거나 없앨 수 있고, 이는 에너지 보존 법칙에 어긋나요.</p>",
      markscheme: [
        // EN: Enthalpy change is independent of the route / pathway, depending only on the initial and final states.
        "엔탈피 변화는 경로와 관계없이 처음 상태와 나중 상태에만 의존한다.",
        // EN: Otherwise energy could be created or destroyed by going round a cycle; this would break the law of conservation of energy.
        "그렇지 않다면 순환 경로를 한 바퀴 돌면서 에너지를 만들거나 없앨 수 있고, 이는 에너지 보존 법칙에 어긋난다.",
      ],
    },

    // ── r1-2-q022 · multi · foundation · SL · Reactivity 1.2.2 · 2 marks
    "r1-2-q022": {
      // EN: <p>Which statements about using thermochemical equations in Hess’s law are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>헤스 법칙에서 열화학 반응식을 다루는 방법으로 옳은 것은 무엇인가요? 해당하는 것을 <strong>모두</strong> 고르세요.</p>",
      options: [
        // EN: When an equation is reversed, the sign of Δ<i>H</i> changes.
        "반응식을 뒤집으면 Δ<i>H</i>의 부호가 바뀌어요.",
        // EN: When an equation is multiplied by 2, Δ<i>H</i> is multiplied by 2.
        "반응식에 2를 곱하면 Δ<i>H</i>에도 2를 곱해요.",
        // EN: When equations are added, their Δ<i>H</i> values are added.
        "반응식을 더하면 Δ<i>H</i> 값도 더해요.",
        // EN: When an equation is reversed, Δ<i>H</i> stays the same because the same bonds are involved.
        "반응식을 뒤집어도 같은 결합이 관련되므로 Δ<i>H</i>는 그대로예요.",
        // EN: When an equation is halved, Δ<i>H</i> is unchanged because Δ<i>H</i> is "per mole".
        "반응식을 절반으로 해도 Δ<i>H</i>는 그대로예요. Δ<i>H</i>는 “몰당” 값이기 때문이에요.",
      ],
      hints: [
        // EN: Δ<i>H</i> belongs to the equation exactly as it is written.
        "Δ<i>H</i>는 쓰인 그대로의 반응식에 속해요.",
      ],
      // EN: <p>Reverse → change the sign. Multiply or divide → do the same to Δ<i>H</i>. Add equations → add Δ<i>H</i> values.</p>
      solution: "<p>뒤집기는 부호 바꾸기, 곱하기나 나누기는 Δ<i>H</i>에도 똑같이 하기, 반응식 더하기는 Δ<i>H</i> 값 더하기예요.</p>",
      misconception: {
        // EN (option D): The same bonds are involved, but the ones broken in one direction are formed in the other. So the energy flows the other way and the sign changes.
        "3": "같은 결합이 관련되지만, 한 방향에서 끊어지는 결합이 반대 방향에서는 생겨요. 그래서 에너지 흐름이 반대가 되어 부호가 바뀌어요.",
        // EN (option E): "Per mole" means per mole of the equation as written. Halving the equation halves the amounts, so Δ<i>H</i> is halved too.
        "4": "“몰당”은 쓰인 그대로의 반응식 1몰당이라는 뜻이에요. 반응식을 절반으로 하면 양이 절반이 되므로 Δ<i>H</i>도 절반이 돼요.",
      },
    },

    // ── r1-2-q023 · numeric · challenge · SL · Reactivity 1.2.2 · 3 marks
    "r1-2-q023": {
      // EN: <p>Use these equations:</p><p><span class="chem">N2(g) + 3H2(g) -> 2NH3(g)</span> &nbsp; Δ<i>H</i> = −92 <span class="unit">kJ mol-1</span></p><p><span class="chem">2H2(g) + O2(g) -> 2H2O(l)</span> &nbsp; Δ<i>H</i> = −572 <span class="unit">kJ mol-1</span></p><p>to calculate Δ<i>H</i>, in <span class="unit">kJ mol-1</span>, for <span class="chem">4NH3(g) + 3O2(g) -> 2N2(g) + 6H2O(l)</span>.</p>
      stem: "<p>다음 반응식을 이용하세요.</p><p><span class=\"chem\">N2(g) + 3H2(g) -> 2NH3(g)</span> &nbsp; Δ<i>H</i> = −92 <span class=\"unit\">kJ mol-1</span></p><p><span class=\"chem\">2H2(g) + O2(g) -> 2H2O(l)</span> &nbsp; Δ<i>H</i> = −572 <span class=\"unit\">kJ mol-1</span></p><p>이 식들로 <span class=\"chem\">4NH3(g) + 3O2(g) -> 2N2(g) + 6H2O(l)</span>의 Δ<i>H</i>를 <span class=\"unit\">kJ mol-1</span> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: NH<sub>3</sub> must be on the left with coefficient 4: reverse the first equation and multiply by 2.
        "NH<sub>3</sub>가 계수 4로 왼쪽에 있어야 해요. 첫 번째 식을 뒤집고 2를 곱해요.",
        // EN: You need 6H<sub>2</sub>O: multiply the second equation by 3. Check that the H<sub>2</sub> cancels.
        "6H<sub>2</sub>O가 필요하므로 두 번째 식에 3을 곱해요. H<sub>2</sub>가 소거되는지 확인하세요.",
      ],
      // EN: <div class="worked__math">−2 × first: <span class="chem">4NH3(g) -> 2N2(g) + 6H2(g)</span> &nbsp; Δ<i>H</i> = +184 <span class="unit">kJ mol-1</span></div><div class="worked__math">3 × second: <span class="chem">6H2(g) + 3O2(g) -> 6H2O(l)</span> &nbsp; Δ<i>H</i> = −1716 <span class="unit">kJ mol-1</span></div><div class="worked__math">Add (6H<sub>2</sub> cancels): Δ<i>H</i> = 184 − 1716 = <strong>−1532 <span class="unit">kJ mol-1</span></strong></div>
      solution: "<div class=\"worked__math\">−2 × 첫 번째 식: <span class=\"chem\">4NH3(g) -> 2N2(g) + 6H2(g)</span> &nbsp; Δ<i>H</i> = +184 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">3 × 두 번째 식: <span class=\"chem\">6H2(g) + 3O2(g) -> 6H2O(l)</span> &nbsp; Δ<i>H</i> = −1716 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">더하기(6H<sub>2</sub> 소거): Δ<i>H</i> = 184 − 1716 = <strong>−1532 <span class=\"unit\">kJ mol-1</span></strong></div>",
    },

    // ── r1-2-q024 · order · exam · SL · Reactivity 1.2.2 · 2 marks
    "r1-2-q024": {
      // EN: <p>Put these steps in order to find an enthalpy change by combining given equations.</p>
      stem: "<p>주어진 반응식을 합쳐서 엔탈피 변화를 구하는 단계를 순서대로 놓으세요.</p>",
      options: [
        // EN: Write down the target equation and note which side each substance is on.
        "목표 반응식을 쓰고 각 물질이 어느 쪽에 있는지 확인해요.",
        // EN: Reverse any given equation that has a target substance on the wrong side, changing the sign of its Δ<i>H</i>.
        "목표 물질이 반대쪽에 있는 주어진 반응식은 뒤집고, 그 Δ<i>H</i>의 부호를 바꿔요.",
        // EN: Multiply each equation so that the target substances have the right coefficients, multiplying its Δ<i>H</i> too.
        "목표 물질의 계수가 맞도록 각 반응식에 수를 곱하고, Δ<i>H</i>에도 곱해요.",
        // EN: Add the equations, cancelling substances that appear on both sides, and check the result is the target equation.
        "반응식을 더하고 양쪽에 있는 물질은 소거한 뒤, 결과가 목표 반응식인지 확인해요.",
        // EN: Add the Δ<i>H</i> values of the equations you used.
        "쓴 반응식의 Δ<i>H</i> 값을 더해요.",
      ],
      hints: [
        // EN: You cannot decide how to change an equation until you know what the target needs.
        "목표가 무엇을 필요로 하는지 알기 전에는 반응식을 어떻게 바꿀지 정할 수 없어요.",
      ],
      // EN: <p>Target first; then direction; then amounts; then add and check; then add the Δ<i>H</i> values. Checking that the sum really is the target catches most errors.</p>
      solution: "<p>목표 먼저, 그다음 방향, 그다음 양, 그다음 더하고 확인하기, 마지막으로 Δ<i>H</i> 값 더하기예요. 합이 정말 목표인지 확인하면 대부분의 실수를 잡을 수 있어요.</p>",
    },

    // ── r1-2-q025 · mcq · foundation · AHL · Reactivity 1.2.3 · 1 mark
    "r1-2-q025": {
      // EN: <p>Which equation represents the standard enthalpy of formation of ethanol?</p>
      stem: "<p>ethanol의 표준 생성 엔탈피를 나타내는 반응식은 어느 것인가요?</p>",
      options: [
        // EN: <span class="chem">4C(s) + 6H2(g) + O2(g) -> 2C2H5OH(l)</span>
        "<span class=\"chem\">4C(s) + 6H2(g) + O2(g) -> 2C2H5OH(l)</span>",
        // EN: <span class="chem">2C(s) + 3H2(g) + ½O2(g) -> C2H5OH(l)</span>
        "<span class=\"chem\">2C(s) + 3H2(g) + ½O2(g) -> C2H5OH(l)</span>",
        // EN: <span class="chem">2C(g) + 6H(g) + O(g) -> C2H5OH(l)</span>
        "<span class=\"chem\">2C(g) + 6H(g) + O(g) -> C2H5OH(l)</span>",
        // EN: <span class="chem">C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)</span>
        "<span class=\"chem\">C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)</span>",
      ],
      hints: [
        // EN: Formation: one mole of the compound, from its elements in their standard states.
        "생성: 화합물 1몰이 표준 상태의 원소에서 만들어져요.",
      ],
      // EN: <p>ΔH<sub>f</sub><sup>⦵</sup> is the enthalpy change when one mole of a compound forms from its elements in their standard states under standard conditions: <span class="chem">2C(s) + 3H2(g) + ½O2(g) -> C2H5OH(l)</span>.</p>
      solution: "<p>ΔH<sub>f</sub><sup>⦵</sup>는 표준 조건에서 화합물 1몰이 표준 상태의 원소로부터 생길 때의 엔탈피 변화예요: <span class=\"chem\">2C(s) + 3H2(g) + ½O2(g) -> C2H5OH(l)</span>.</p>",
      misconception: {
        // EN (option A): This makes 2 mol of ethanol. ΔH<sub>f</sub> is for <em>one</em> mole of the compound, so fractions such as ½O<sub>2</sub> are allowed.
        "0": "ethanol 2몰이 생겨요. ΔH<sub>f</sub>는 화합물 <em>1몰</em>에 대한 값이므로 ½O<sub>2</sub> 같은 분수도 괜찮아요.",
        // EN (option C): The elements must be in their standard states: carbon as solid graphite, hydrogen and oxygen as diatomic gases, not as gaseous atoms.
        "2": "원소는 표준 상태여야 해요. 탄소는 고체 흑연, 수소와 산소는 원자가 아니라 이원자 기체예요.",
        // EN (option D): This is the standard enthalpy of <em>combustion</em> of ethanol.
        "3": "이것은 ethanol의 표준 <em>연소</em> 엔탈피예요.",
      },
    },

    // ── r1-2-q026 · mcq · foundation · AHL · Reactivity 1.2.3 · 1 mark
    "r1-2-q026": {
      // EN: <p>Which species has a standard enthalpy of formation of zero?</p>
      stem: "<p>표준 생성 엔탈피가 0인 화학종은 어느 것인가요?</p>",
      options: [
        // EN: <span class="chem">O3(g)</span>
        "<span class=\"chem\">O3(g)</span>",
        // EN: <span class="chem">O2(g)</span>
        "<span class=\"chem\">O2(g)</span>",
        // EN: <span class="chem">O(g)</span>
        "<span class=\"chem\">O(g)</span>",
        // EN: <span class="chem">H2O(l)</span>
        "<span class=\"chem\">H2O(l)</span>",
      ],
      hints: [
        // EN: Only an element <em>in its standard state</em> has ΔH<sub>f</sub> = 0.
        "<em>표준 상태의</em> 원소만 ΔH<sub>f</sub> = 0이에요.",
      ],
      // EN: <p>An element in its standard state is formed from itself with no change, so its ΔH<sub>f</sub><sup>⦵</sup> is zero. For oxygen the standard state is O<sub>2</sub>(g).</p>
      solution: "<p>표준 상태의 원소는 자기 자신에서 아무 변화 없이 만들어지므로 ΔH<sub>f</sub><sup>⦵</sup>가 0이에요. 산소의 표준 상태는 O<sub>2</sub>(g)예요.</p>",
      misconception: {
        // EN (option A): Ozone is an element, but not in its standard state. The standard state of oxygen is O<sub>2</sub>(g), so forming O<sub>3</sub> from O<sub>2</sub> has an enthalpy change.
        "0": "오존은 원소이지만 표준 상태가 아니에요. 산소의 표준 상태는 O<sub>2</sub>(g)이므로 O<sub>2</sub>에서 O<sub>3</sub>를 만들 때는 엔탈피 변화가 있어요.",
        // EN (option C): Gaseous oxygen atoms are not the standard state. Making them from O<sub>2</sub> needs energy to break the O=O bond.
        "2": "기체 산소 원자는 표준 상태가 아니에요. O<sub>2</sub>에서 만들려면 O=O 결합을 끊어야 하므로 에너지가 필요해요.",
        // EN (option D): Water is a compound, and forming it from hydrogen and oxygen releases a lot of energy.
        "3": "물은 화합물이고, 수소와 산소에서 만들 때는 많은 에너지가 방출돼요.",
      },
    },

    // ── r1-2-q027 · mcq · exam · AHL · Reactivity 1.2.3 · 1 mark
    "r1-2-q027": {
      // EN: <p>Which equation represents the standard enthalpy of combustion of methanol?</p>
      stem: "<p>methanol의 표준 연소 엔탈피를 나타내는 반응식은 어느 것인가요?</p>",
      options: [
        // EN: <span class="chem">2CH3OH(l) + 3O2(g) -> 2CO2(g) + 4H2O(l)</span>
        "<span class=\"chem\">2CH3OH(l) + 3O2(g) -> 2CO2(g) + 4H2O(l)</span>",
        // EN: <span class="chem">CH3OH(l) + 3/2O2(g) -> CO2(g) + 2H2O(g)</span>
        "<span class=\"chem\">CH3OH(l) + 3/2O2(g) -> CO2(g) + 2H2O(g)</span>",
        // EN: <span class="chem">CH3OH(l) + 3/2O2(g) -> CO2(g) + 2H2O(l)</span>
        "<span class=\"chem\">CH3OH(l) + 3/2O2(g) -> CO2(g) + 2H2O(l)</span>",
        // EN: <span class="chem">CH3OH(l) + O2(g) -> CO(g) + 2H2O(l)</span>
        "<span class=\"chem\">CH3OH(l) + O2(g) -> CO(g) + 2H2O(l)</span>",
      ],
      hints: [
        // EN: One mole of fuel, complete combustion, standard states at 298 K.
        "연료 1몰, 완전 연소, 298 K의 표준 상태예요.",
      ],
      // EN: <p>The standard enthalpy of combustion is for one mole of the substance burned completely in oxygen under standard conditions, with products in their standard states: <span class="chem">CH3OH(l) + 3/2O2(g) -> CO2(g) + 2H2O(l)</span>.</p>
      solution: "<p>표준 연소 엔탈피는 표준 조건에서 물질 1몰이 산소 속에서 완전히 연소할 때의 값이고, 생성물은 표준 상태로 나타내요: <span class=\"chem\">CH3OH(l) + 3/2O2(g) -> CO2(g) + 2H2O(l)</span>.</p>",
      misconception: {
        // EN (option A): This is correct chemistry but for 2 mol of methanol. ΔH<sub>c</sub> is per mole of the substance burned.
        "0": "화학적으로는 맞지만 methanol 2몰에 대한 식이에요. ΔH<sub>c</sub>는 연소하는 물질 1몰당 값이에요.",
        // EN (option B): Under standard conditions (298 K) water is a liquid. Using H<sub>2</sub>O(g) gives a different, less exothermic value.
        "1": "표준 조건(298 K)에서 물은 액체예요. H<sub>2</sub>O(g)를 쓰면 발열이 더 작은 다른 값이 나와요.",
        // EN (option D): This is incomplete combustion. ΔH<sub>c</sub> is for complete combustion, with carbon ending as CO<sub>2</sub>.
        "3": "불완전 연소예요. ΔH<sub>c</sub>는 탄소가 CO<sub>2</sub>가 되는 완전 연소에 대한 값이에요.",
      },
    },

    // ── r1-2-q028 · short · exam · AHL · Reactivity 1.2.3 · 2 marks
    "r1-2-q028": {
      // EN: <p>Deduce the equation, including state symbols, for the reaction whose enthalpy change is the standard enthalpy of formation of glucose, <span class="chem">C6H12O6(s)</span>.</p>
      stem: "<p>포도당 <span class=\"chem\">C6H12O6(s)</span>의 표준 생성 엔탈피에 해당하는 반응의 반응식을 상태 기호를 포함해 추론하시오 (deduce).</p>",
      hints: [
        // EN: Start from the elements in their standard states: carbon is a solid, hydrogen and oxygen are diatomic gases.
        "표준 상태의 원소에서 시작하세요. 탄소는 고체, 수소와 산소는 이원자 기체예요.",
      ],
      // EN: <p>Count atoms in one glucose molecule: 6 C, 12 H (6 H<sub>2</sub>), 6 O (3 O<sub>2</sub>). Do not make 2 mol, and do not write H or O atoms.</p>
      solution: "<p>포도당 분자 1개의 원자를 세어 보세요. C 6개, H 12개(H<sub>2</sub> 6개), O 6개(O<sub>2</sub> 3개)예요. 2몰이 생기게 쓰지 말고, H 원자나 O 원자로 쓰지 마세요.</p>",
      // EN: <p><span class="chem">6C(s) + 6H2(g) + 3O2(g) -> C6H12O6(s)</span></p>
      answer: "<p><span class=\"chem\">6C(s) + 6H2(g) + 3O2(g) -> C6H12O6(s)</span></p>",
      markscheme: [
        // EN: Correct formulas, balanced, forming exactly one mole of C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> from C, H<sub>2</sub> and O<sub>2</sub>.
        "올바른 화학식, 균형 맞춤, C, H<sub>2</sub>, O<sub>2</sub>로부터 C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> 정확히 1몰을 만든다.",
        // EN: Correct state symbols: C(s), H<sub>2</sub>(g), O<sub>2</sub>(g), C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>(s).
        "올바른 상태 기호: C(s), H<sub>2</sub>(g), O<sub>2</sub>(g), C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>(s).",
      ],
    },

    // ── r1-2-q029 · multi · exam · AHL · Reactivity 1.2.3 · 2 marks
    "r1-2-q029": {
      // EN: <p>Which pairs of enthalpy changes are equal? Select <strong>all</strong> that apply.</p>
      stem: "<p>엔탈피 변화가 서로 같은 쌍은 어느 것인가요? 해당하는 것을 <strong>모두</strong> 고르세요.</p>",
      options: [
        // EN: ΔH<sub>c</sub><sup>⦵</sup> of H<sub>2</sub>(g) and ΔH<sub>f</sub><sup>⦵</sup> of H<sub>2</sub>O(l)
        "H<sub>2</sub>(g)의 ΔH<sub>c</sub><sup>⦵</sup>와 H<sub>2</sub>O(l)의 ΔH<sub>f</sub><sup>⦵</sup>",
        // EN: ΔH<sub>c</sub><sup>⦵</sup> of C(graphite) and ΔH<sub>f</sub><sup>⦵</sup> of CO<sub>2</sub>(g)
        "C(흑연)의 ΔH<sub>c</sub><sup>⦵</sup>와 CO<sub>2</sub>(g)의 ΔH<sub>f</sub><sup>⦵</sup>",
        // EN: ΔH<sub>c</sub><sup>⦵</sup> of CO(g) and ΔH<sub>f</sub><sup>⦵</sup> of CO<sub>2</sub>(g)
        "CO(g)의 ΔH<sub>c</sub><sup>⦵</sup>와 CO<sub>2</sub>(g)의 ΔH<sub>f</sub><sup>⦵</sup>",
        // EN: ΔH<sub>c</sub><sup>⦵</sup> of H<sub>2</sub>(g) and ΔH<sub>f</sub><sup>⦵</sup> of H<sub>2</sub>O(g)
        "H<sub>2</sub>(g)의 ΔH<sub>c</sub><sup>⦵</sup>와 H<sub>2</sub>O(g)의 ΔH<sub>f</sub><sup>⦵</sup>",
      ],
      hints: [
        // EN: Write both equations. If they are the same equation, the enthalpy changes are equal.
        "두 반응식을 모두 써 보세요. 같은 반응식이면 엔탈피 변화도 같아요.",
      ],
      // EN: <p><span class="chem">H2(g) + ½O2(g) -> H2O(l)</span> is both the combustion of H<sub>2</sub> and the formation of H<sub>2</sub>O(l). <span class="chem">C(s) + O2(g) -> CO2(g)</span> is both the combustion of graphite and the formation of CO<sub>2</sub>.</p>
      solution: "<p><span class=\"chem\">H2(g) + ½O2(g) -> H2O(l)</span>은 H<sub>2</sub>의 연소이면서 H<sub>2</sub>O(l)의 생성이에요. <span class=\"chem\">C(s) + O2(g) -> CO2(g)</span>는 흑연의 연소이면서 CO<sub>2</sub>의 생성이에요.</p>",
      misconception: {
        // EN (option C): Burning CO starts from a compound, CO, not from the elements. Its equation is CO + ½O<sub>2</sub> → CO<sub>2</sub>, which is not a formation equation.
        "2": "CO를 태우는 것은 원소가 아니라 화합물인 CO에서 시작해요. 반응식은 CO + ½O<sub>2</sub> → CO<sub>2</sub>이고, 생성 반응식이 아니에요.",
        // EN (option D): The standard combustion of hydrogen gives liquid water. Gaseous water is a different state with a different enthalpy.
        "3": "수소의 표준 연소에서는 액체 물이 생겨요. 기체 물은 상태가 달라서 엔탈피도 달라요.",
      },
    },

    // ── r1-2-q030 · short · foundation · AHL · Reactivity 1.2.3 · 2 marks
    "r1-2-q030": {
      // EN: <p>Define the <strong>standard enthalpy of combustion</strong> of a substance.</p>
      stem: "<p>물질의 <strong>표준 연소 엔탈피</strong>를 정의하시오 (define).</p>",
      hints: [
        // EN: Three ideas: how much substance, how completely it burns, and under what conditions.
        "세 가지를 생각하세요. 물질의 양, 얼마나 완전히 타는지, 어떤 조건인지예요.",
      ],
      // EN: <p>"One mole" and "completely" are the words most often missing. Standard conditions are 100 kPa and 298 K.</p>
      solution: "<p>“1몰”과 “완전히”가 가장 자주 빠지는 말이에요. 표준 조건은 100 kPa과 298 K이에요.</p>",
      // EN: <p>The enthalpy change when one mole of a substance is completely burned in (excess) oxygen under standard conditions (100 kPa, 298 K), with all substances in their standard states.</p>
      answer: "<p>표준 조건(100 kPa, 298 K)에서 물질 1몰이 (과량의) 산소 속에서 완전히 연소할 때의 엔탈피 변화예요. 이때 모든 물질은 표준 상태에 있어요.</p>",
      markscheme: [
        // EN: Enthalpy change when one mole of the substance is burned completely / in excess oxygen.
        "물질 1몰이 완전히 / 과량의 산소 속에서 연소할 때의 엔탈피 변화.",
        // EN: Under standard conditions (100 kPa and 298 K) / with reactants and products in their standard states.
        "표준 조건(100 kPa과 298 K) / 반응물과 생성물이 표준 상태.",
      ],
    },

    // ── r1-2-q031 · numeric · foundation · AHL · Reactivity 1.2.4 · 2 marks
    "r1-2-q031": {
      // EN: <p>Calcium carbonate decomposes when heated: <span class="chem">CaCO3(s) -> CaO(s) + CO2(g)</span></p><div class="table-scroll"><table class="data"><caption>Given standard enthalpies of formation</caption><thead><tr><th scope="col">Substance</th><th scope="col" class="num">Δ<i>H</i><sub>f</sub><sup>⦵</sup> / <span class="unit">kJ mol-1</span></th></tr></thead><tbody><tr><th scope="row"><span class="chem">CaCO3(s)</span></th><td class="num">−1207</td></tr><tr><th scope="row"><span class="chem">CaO(s)</span></th><td class="num">−635</td></tr><tr><th scope="row"><span class="chem">CO2(g)</span></th><td class="num">−394</td></tr></tbody></table></div><p>Calculate the standard enthalpy change of the reaction, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>탄산 칼슘은 가열하면 분해돼요: <span class=\"chem\">CaCO3(s) -> CaO(s) + CO2(g)</span></p><div class=\"table-scroll\"><table class=\"data\"><caption>주어진 표준 생성 엔탈피</caption><thead><tr><th scope=\"col\">물질</th><th scope=\"col\" class=\"num\">Δ<i>H</i><sub>f</sub><sup>⦵</sup> / <span class=\"unit\">kJ mol-1</span></th></tr></thead><tbody><tr><th scope=\"row\"><span class=\"chem\">CaCO3(s)</span></th><td class=\"num\">−1207</td></tr><tr><th scope=\"row\"><span class=\"chem\">CaO(s)</span></th><td class=\"num\">−635</td></tr><tr><th scope=\"row\"><span class=\"chem\">CO2(g)</span></th><td class=\"num\">−394</td></tr></tbody></table></div><p>이 반응의 표준 엔탈피 변화를 <span class=\"unit\">kJ mol-1</span> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: Δ<i>H</i><sup>⦵</sup> = ΣΔ<i>H</i><sub>f</sub><sup>⦵</sup>(products) − ΣΔ<i>H</i><sub>f</sub><sup>⦵</sup>(reactants).
        "Δ<i>H</i><sup>⦵</sup> = ΣΔ<i>H</i><sub>f</sub><sup>⦵</sup>(생성물) − ΣΔ<i>H</i><sub>f</sub><sup>⦵</sup>(반응물).",
      ],
      // EN: <div class="worked__math">ΣΔ<i>H</i><sub>f</sub>(products) = −635 + (−394) = −1029 <span class="unit">kJ mol-1</span></div><div class="worked__math">ΣΔ<i>H</i><sub>f</sub>(reactants) = −1207 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i> = −1029 − (−1207) = <strong>+178 <span class="unit">kJ mol-1</span></strong></div><p>The reaction is endothermic, which is why limestone has to be heated strongly to decompose.</p>
      solution: "<div class=\"worked__math\">ΣΔ<i>H</i><sub>f</sub>(생성물) = −635 + (−394) = −1029 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">ΣΔ<i>H</i><sub>f</sub>(반응물) = −1207 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i> = −1029 − (−1207) = <strong>+178 <span class=\"unit\">kJ mol-1</span></strong></div><p>이 반응은 흡열이에요. 그래서 석회석을 분해하려면 강하게 가열해야 해요.</p>",
    },

    // ── r1-2-q032 · mcq · exam · AHL · Reactivity 1.2.4 · 1 mark
    "r1-2-q032": {
      // EN: <p>Use the given data to find the standard enthalpy change for <span class="chem">C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)</span>.</p><div class="table-scroll"><table class="data"><caption>Given standard enthalpies of formation</caption><thead><tr><th scope="col">Substance</th><th scope="col" class="num">Δ<i>H</i><sub>f</sub><sup>⦵</sup> / <span class="unit">kJ mol-1</span></th></tr></thead><tbody><tr><th scope="row"><span class="chem">C2H5OH(l)</span></th><td class="num">−278</td></tr><tr><th scope="row"><span class="chem">CO2(g)</span></th><td class="num">−394</td></tr><tr><th scope="row"><span class="chem">H2O(l)</span></th><td class="num">−286</td></tr></tbody></table></div>
      stem: "<p>주어진 자료를 이용해 <span class=\"chem\">C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)</span>의 표준 엔탈피 변화를 구하시오 (determine).</p><div class=\"table-scroll\"><table class=\"data\"><caption>주어진 표준 생성 엔탈피</caption><thead><tr><th scope=\"col\">물질</th><th scope=\"col\" class=\"num\">Δ<i>H</i><sub>f</sub><sup>⦵</sup> / <span class=\"unit\">kJ mol-1</span></th></tr></thead><tbody><tr><th scope=\"row\"><span class=\"chem\">C2H5OH(l)</span></th><td class=\"num\">−278</td></tr><tr><th scope=\"row\"><span class=\"chem\">CO2(g)</span></th><td class=\"num\">−394</td></tr><tr><th scope=\"row\"><span class=\"chem\">H2O(l)</span></th><td class=\"num\">−286</td></tr></tbody></table></div>",
      options: [
        // EN: +1368 <span class="unit">kJ mol-1</span>
        "+1368 <span class=\"unit\">kJ mol-1</span>",
        // EN: −796 <span class="unit">kJ mol-1</span>
        "−796 <span class=\"unit\">kJ mol-1</span>",
        // EN: −1368 <span class="unit">kJ mol-1</span>
        "−1368 <span class=\"unit\">kJ mol-1</span>",
        // EN: −1646 <span class="unit">kJ mol-1</span>
        "−1646 <span class=\"unit\">kJ mol-1</span>",
      ],
      hints: [
        // EN: ΔH<sub>f</sub> of O<sub>2</sub>(g) is zero. Multiply each value by its coefficient.
        "O<sub>2</sub>(g)의 ΔH<sub>f</sub>는 0이에요. 값마다 계수를 곱하세요.",
      ],
      // EN: <div class="worked__math">ΣΔ<i>H</i><sub>f</sub>(products) = 2(−394) + 3(−286) = −788 − 858 = −1646 <span class="unit">kJ mol-1</span></div><div class="worked__math">ΣΔ<i>H</i><sub>f</sub>(reactants) = −278 + 3(0) = −278 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i> = −1646 − (−278) = <strong>−1368 <span class="unit">kJ mol-1</span></strong></div>
      solution: "<div class=\"worked__math\">ΣΔ<i>H</i><sub>f</sub>(생성물) = 2(−394) + 3(−286) = −788 − 858 = −1646 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">ΣΔ<i>H</i><sub>f</sub>(반응물) = −278 + 3(0) = −278 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i> = −1646 − (−278) = <strong>−1368 <span class=\"unit\">kJ mol-1</span></strong></div>",
      misconception: {
        // EN (option A): You used reactants − products. With formation data it is products − reactants.
        "0": "반응물 − 생성물을 썼어요. 생성 자료에서는 생성물 − 반응물이에요.",
        // EN (option B): You used the ΔH<sub>f</sub> of water once. The equation has 3H<sub>2</sub>O, so multiply by 3.
        "1": "물의 ΔH<sub>f</sub>를 한 번만 썼어요. 반응식에 3H<sub>2</sub>O가 있으므로 3을 곱해야 해요.",
        // EN (option D): You left out the ethanol term. ΔH<sub>f</sub>(ethanol) is not zero; only elements in their standard states, such as O<sub>2</sub>, are zero.
        "3": "ethanol 항을 빠뜨렸어요. ethanol의 ΔH<sub>f</sub>는 0이 아니에요. O<sub>2</sub>처럼 표준 상태의 원소만 0이에요.",
      },
    },

    // ── r1-2-q033 · numeric · exam · AHL · Reactivity 1.2.4 · 2 marks
    "r1-2-q033": {
      // EN: <p>Propane cannot be made directly from carbon and hydrogen in a calorimeter, but its enthalpy of formation can be found from combustion data.</p><div class="table-scroll"><table class="data"><caption>Given standard enthalpies of combustion</caption><thead><tr><th scope="col">Substance</th><th scope="col" class="num">Δ<i>H</i><sub>c</sub><sup>⦵</sup> / <span class="unit">kJ mol-1</span></th></tr></thead><tbody><tr><th scope="row"><span class="chem">C(s)</span></th><td class="num">−394</td></tr><tr><th scope="row"><span class="chem">H2(g)</span></th><td class="num">−286</td></tr><tr><th scope="row"><span class="chem">C3H8(g)</span></th><td class="num">−2219</td></tr></tbody></table></div><p>Calculate the standard enthalpy of formation of propane, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>Propane은 열량계에서 탄소와 수소로 직접 만들 수 없지만, 생성 엔탈피는 연소 자료로 구할 수 있어요.</p><div class=\"table-scroll\"><table class=\"data\"><caption>주어진 표준 연소 엔탈피</caption><thead><tr><th scope=\"col\">물질</th><th scope=\"col\" class=\"num\">Δ<i>H</i><sub>c</sub><sup>⦵</sup> / <span class=\"unit\">kJ mol-1</span></th></tr></thead><tbody><tr><th scope=\"row\"><span class=\"chem\">C(s)</span></th><td class=\"num\">−394</td></tr><tr><th scope=\"row\"><span class=\"chem\">H2(g)</span></th><td class=\"num\">−286</td></tr><tr><th scope=\"row\"><span class=\"chem\">C3H8(g)</span></th><td class=\"num\">−2219</td></tr></tbody></table></div><p>propane의 표준 생성 엔탈피를 <span class=\"unit\">kJ mol-1</span> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: Target: <span class="chem">3C(s) + 4H2(g) -> C3H8(g)</span>.
        "목표: <span class=\"chem\">3C(s) + 4H2(g) -> C3H8(g)</span>.",
        // EN: With combustion data: Δ<i>H</i> = ΣΔ<i>H</i><sub>c</sub>(reactants) − ΣΔ<i>H</i><sub>c</sub>(products).
        "연소 자료에서는 Δ<i>H</i> = ΣΔ<i>H</i><sub>c</sub>(반응물) − ΣΔ<i>H</i><sub>c</sub>(생성물)이에요.",
      ],
      // EN: <div class="worked__math">ΣΔ<i>H</i><sub>c</sub>(reactants) = 3(−394) + 4(−286) = −1182 − 1144 = −2326 <span class="unit">kJ mol-1</span></div><div class="worked__math">ΣΔ<i>H</i><sub>c</sub>(products) = −2219 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i><sub>f</sub><sup>⦵</sup>(C<sub>3</sub>H<sub>8</sub>) = −2326 − (−2219) = <strong>−107 <span class="unit">kJ mol-1</span></strong></div><p>Using products − reactants by mistake gives +107: the right size with the wrong sign. Tables list −104 or −105 kJ mol<sup>−1</sup>; small differences come from rounding of data from different sources.</p>
      solution: "<div class=\"worked__math\">ΣΔ<i>H</i><sub>c</sub>(반응물) = 3(−394) + 4(−286) = −1182 − 1144 = −2326 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">ΣΔ<i>H</i><sub>c</sub>(생성물) = −2219 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i><sub>f</sub><sup>⦵</sup>(C<sub>3</sub>H<sub>8</sub>) = −2326 − (−2219) = <strong>−107 <span class=\"unit\">kJ mol-1</span></strong></div><p>실수로 생성물 − 반응물을 쓰면 +107이 나와요. 크기는 맞고 부호가 틀려요. 표에는 −104나 −105 kJ mol<sup>−1</sup>이 실려 있어요. 출처가 다른 자료를 반올림하다 보니 작은 차이가 생겨요.</p>",
    },

    // ── r1-2-q034 · numeric · exam · AHL · Reactivity 1.2.4 · 2 marks
    "r1-2-q034": {
      // EN: <p>In the manufacture of nitric acid, ammonia is oxidized: <span class="chem">4NH3(g) + 5O2(g) -> 4NO(g) + 6H2O(g)</span></p><div class="table-scroll"><table class="data"><caption>Given standard enthalpies of formation</caption><thead><tr><th scope="col">Substance</th><th scope="col" class="num">Δ<i>H</i><sub>f</sub><sup>⦵</sup> / <span class="unit">kJ mol-1</span></th></tr></thead><tbody><tr><th scope="row"><span class="chem">NH3(g)</span></th><td class="num">−46</td></tr><tr><th scope="row"><span class="chem">NO(g)</span></th><td class="num">+90</td></tr><tr><th scope="row"><span class="chem">H2O(g)</span></th><td class="num">−242</td></tr></tbody></table></div><p>Calculate the standard enthalpy change of the reaction, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>질산을 제조할 때 암모니아가 산화돼요: <span class=\"chem\">4NH3(g) + 5O2(g) -> 4NO(g) + 6H2O(g)</span></p><div class=\"table-scroll\"><table class=\"data\"><caption>주어진 표준 생성 엔탈피</caption><thead><tr><th scope=\"col\">물질</th><th scope=\"col\" class=\"num\">Δ<i>H</i><sub>f</sub><sup>⦵</sup> / <span class=\"unit\">kJ mol-1</span></th></tr></thead><tbody><tr><th scope=\"row\"><span class=\"chem\">NH3(g)</span></th><td class=\"num\">−46</td></tr><tr><th scope=\"row\"><span class=\"chem\">NO(g)</span></th><td class=\"num\">+90</td></tr><tr><th scope=\"row\"><span class=\"chem\">H2O(g)</span></th><td class=\"num\">−242</td></tr></tbody></table></div><p>이 반응의 표준 엔탈피 변화를 <span class=\"unit\">kJ mol-1</span> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: Multiply each ΔH<sub>f</sub> by its coefficient. O<sub>2</sub> counts as zero.
        "ΔH<sub>f</sub> 값마다 계수를 곱하세요. O<sub>2</sub>는 0으로 셈해요.",
        // EN: NO has a positive ΔH<sub>f</sub>; keep its sign.
        "NO의 ΔH<sub>f</sub>는 양수예요. 부호를 그대로 쓰세요.",
      ],
      // EN: <div class="worked__math">ΣΔ<i>H</i><sub>f</sub>(products) = 4(+90) + 6(−242) = 360 − 1452 = −1092 <span class="unit">kJ mol-1</span></div><div class="worked__math">ΣΔ<i>H</i><sub>f</sub>(reactants) = 4(−46) + 5(0) = −184 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i> = −1092 − (−184) = <strong>−908 <span class="unit">kJ mol-1</span></strong></div>
      solution: "<div class=\"worked__math\">ΣΔ<i>H</i><sub>f</sub>(생성물) = 4(+90) + 6(−242) = 360 − 1452 = −1092 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">ΣΔ<i>H</i><sub>f</sub>(반응물) = 4(−46) + 5(0) = −184 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i> = −1092 − (−184) = <strong>−908 <span class=\"unit\">kJ mol-1</span></strong></div>",
    },

    // ── r1-2-q035 · mcq · foundation · AHL · Reactivity 1.2.4 · 1 mark
    "r1-2-q035": {
      // EN: <p>Which expression gives the standard enthalpy change of a reaction from standard enthalpies of <strong>combustion</strong>?</p>
      stem: "<p>표준 <strong>연소</strong> 엔탈피로 반응의 표준 엔탈피 변화를 구하는 식은 어느 것인가요?</p>",
      options: [
        // EN: ΣΔH<sub>c</sub><sup>⦵</sup>(products) − ΣΔH<sub>c</sub><sup>⦵</sup>(reactants)
        "ΣΔH<sub>c</sub><sup>⦵</sup>(생성물) − ΣΔH<sub>c</sub><sup>⦵</sup>(반응물)",
        // EN: ΣΔH<sub>c</sub><sup>⦵</sup>(reactants) + ΣΔH<sub>c</sub><sup>⦵</sup>(products)
        "ΣΔH<sub>c</sub><sup>⦵</sup>(반응물) + ΣΔH<sub>c</sub><sup>⦵</sup>(생성물)",
        // EN: ΣΔH<sub>c</sub><sup>⦵</sup>(reactants) − ΣΔH<sub>c</sub><sup>⦵</sup>(products)
        "ΣΔH<sub>c</sub><sup>⦵</sup>(반응물) − ΣΔH<sub>c</sub><sup>⦵</sup>(생성물)",
        // EN: ΣΔH<sub>c</sub><sup>⦵</sup>(products) only, because the reactants are burned
        "ΣΔH<sub>c</sub><sup>⦵</sup>(생성물)만 써요. 반응물이 연소하기 때문이에요.",
      ],
      hints: [
        // EN: Picture the cycle: reactants → combustion products → back up to products.
        "순환 도식을 그려 보세요. 반응물 → 연소 생성물 → 다시 위로 생성물.",
      ],
      // EN: <p>Δ<i>H</i><sup>⦵</sup> = ΣΔ<i>H</i><sub>c</sub><sup>⦵</sup>(reactants) − ΣΔ<i>H</i><sub>c</sub><sup>⦵</sup>(products). Both this and the formation formula are in the data booklet; the skill is choosing the right one.</p>
      solution: "<p>Δ<i>H</i><sup>⦵</sup> = ΣΔ<i>H</i><sub>c</sub><sup>⦵</sup>(반응물) − ΣΔ<i>H</i><sub>c</sub><sup>⦵</sup>(생성물). 이 식과 생성 엔탈피 식은 둘 다 데이터 부클릿에 있어요. 중요한 것은 알맞은 식을 고르는 거예요.</p>",
      misconception: {
        // EN (option A): That is the order for formation data. Combustion arrows point <em>down</em> from the reactants and products, so the order is reversed.
        "0": "그것은 생성 자료의 순서예요. 연소 화살표는 반응물과 생성물에서 <em>아래로</em> 향하므로 순서가 반대예요.",
        // EN (option B): In a cycle one arrow is followed forwards and the other backwards, so one sum is subtracted.
        "1": "순환 도식에서는 화살표 하나는 순방향으로, 다른 하나는 역방향으로 따라가므로 한 합은 빼야 해요.",
        // EN (option D): Both reactants and products can be burned to the same combustion products; both sums are needed.
        "3": "반응물과 생성물은 모두 같은 연소 생성물로 태울 수 있어요. 두 합이 모두 필요해요.",
      },
    },

    // ── r1-2-q036 · numeric · challenge · AHL · Reactivity 1.2.4 · 3 marks
    "r1-2-q036": {
      // EN: <p>The standard enthalpy of combustion of ethanol, <span class="chem">C2H5OH(l)</span>, is −1367 <span class="unit">kJ mol-1</span>. The standard enthalpies of formation of <span class="chem">CO2(g)</span> and <span class="chem">H2O(l)</span> are −394 and −286 <span class="unit">kJ mol-1</span>.</p><p>Calculate the standard enthalpy of formation of ethanol, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>Ethanol <span class=\"chem\">C2H5OH(l)</span>의 표준 연소 엔탈피는 −1367 <span class=\"unit\">kJ mol-1</span>이에요. <span class=\"chem\">CO2(g)</span>와 <span class=\"chem\">H2O(l)</span>의 표준 생성 엔탈피는 −394와 −286 <span class=\"unit\">kJ mol-1</span>이에요.</p><p>ethanol의 표준 생성 엔탈피를 <span class=\"unit\">kJ mol-1</span> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: Write the combustion equation and apply the formation formula to it, with ΔH<sub>f</sub>(ethanol) as the unknown <i>x</i>.
        "연소 반응식을 쓰고 생성 엔탈피 식을 적용하세요. ethanol의 ΔH<sub>f</sub>를 미지수 <i>x</i>로 놓아요.",
        // EN: −1367 = [2(−394) + 3(−286)] − <i>x</i>.
        "−1367 = [2(−394) + 3(−286)] − <i>x</i>.",
      ],
      // EN: <div class="worked__math"><span class="chem">C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)</span> &nbsp; Δ<i>H</i> = −1367 <span class="unit">kJ mol-1</span></div><div class="worked__math">−1367 = [2(−394) + 3(−286)] − [<i>x</i> + 3(0)]</div><div class="worked__math">−1367 = −1646 − <i>x</i></div><div class="worked__math"><i>x</i> = −1646 + 1367 = <strong>−279 <span class="unit">kJ mol-1</span></strong></div><p>The trick is to see the combustion reaction as just another reaction whose Δ<i>H</i> is known, then solve for the missing formation value. Tables list −278 kJ mol<sup>−1</sup>; the one-unit gap comes from rounding in the data.</p>
      solution: "<div class=\"worked__math\"><span class=\"chem\">C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)</span> &nbsp; Δ<i>H</i> = −1367 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">−1367 = [2(−394) + 3(−286)] − [<i>x</i> + 3(0)]</div><div class=\"worked__math\">−1367 = −1646 − <i>x</i></div><div class=\"worked__math\"><i>x</i> = −1646 + 1367 = <strong>−279 <span class=\"unit\">kJ mol-1</span></strong></div><p>요령은 연소 반응도 Δ<i>H</i>가 알려진 반응의 하나로 보고, 빠진 생성 엔탈피 값을 구하는 거예요. 표에는 −278 kJ mol<sup>−1</sup>이 실려 있어요. 한 단위 차이는 자료의 반올림 때문이에요.</p>",
    },

    // ── r1-2-q037 · numeric · challenge · AHL · Reactivity 1.2.4 · 3 marks
    "r1-2-q037": {
      // EN: <p>Yeast ferments glucose: <span class="chem">C6H12O6(s) -> 2C2H5OH(l) + 2CO2(g)</span></p><div class="table-scroll"><table class="data"><caption>Given standard enthalpies of combustion</caption><thead><tr><th scope="col">Substance</th><th scope="col" class="num">Δ<i>H</i><sub>c</sub><sup>⦵</sup> / <span class="unit">kJ mol-1</span></th></tr></thead><tbody><tr><th scope="row"><span class="chem">C6H12O6(s)</span></th><td class="num">−2803</td></tr><tr><th scope="row"><span class="chem">C2H5OH(l)</span></th><td class="num">−1367</td></tr></tbody></table></div><p>Calculate the standard enthalpy change of fermentation, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>효모가 포도당을 발효시켜요: <span class=\"chem\">C6H12O6(s) -> 2C2H5OH(l) + 2CO2(g)</span></p><div class=\"table-scroll\"><table class=\"data\"><caption>주어진 표준 연소 엔탈피</caption><thead><tr><th scope=\"col\">물질</th><th scope=\"col\" class=\"num\">Δ<i>H</i><sub>c</sub><sup>⦵</sup> / <span class=\"unit\">kJ mol-1</span></th></tr></thead><tbody><tr><th scope=\"row\"><span class=\"chem\">C6H12O6(s)</span></th><td class=\"num\">−2803</td></tr><tr><th scope=\"row\"><span class=\"chem\">C2H5OH(l)</span></th><td class=\"num\">−1367</td></tr></tbody></table></div><p>발효의 표준 엔탈피 변화를 <span class=\"unit\">kJ mol-1</span> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: What is the enthalpy of combustion of CO<sub>2</sub>? It cannot burn any further.
        "CO<sub>2</sub>의 연소 엔탈피는 얼마일까요? 더는 탈 수 없어요.",
        // EN: ΣΔH<sub>c</sub>(reactants) − ΣΔH<sub>c</sub>(products).
        "ΣΔH<sub>c</sub>(반응물) − ΣΔH<sub>c</sub>(생성물).",
      ],
      // EN: <div class="worked__math">ΣΔ<i>H</i><sub>c</sub>(reactants) = −2803 <span class="unit">kJ mol-1</span></div><div class="worked__math">ΣΔ<i>H</i><sub>c</sub>(products) = 2(−1367) + 2(0) = −2734 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i> = −2803 − (−2734) = <strong>−69 <span class="unit">kJ mol-1</span></strong></div><p>CO<sub>2</sub> is already fully oxidized, so it has no enthalpy of combustion: it counts as zero, just as an element counts as zero in a formation calculation.</p>
      solution: "<div class=\"worked__math\">ΣΔ<i>H</i><sub>c</sub>(반응물) = −2803 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">ΣΔ<i>H</i><sub>c</sub>(생성물) = 2(−1367) + 2(0) = −2734 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i> = −2803 − (−2734) = <strong>−69 <span class=\"unit\">kJ mol-1</span></strong></div><p>CO<sub>2</sub>는 이미 완전히 산화되어 연소 엔탈피가 없어요. 생성 엔탈피 계산에서 원소를 0으로 셈하듯, 0으로 셈해요.</p>",
    },

    // ── r1-2-q038 · short · challenge · AHL · Reactivity 1.2.4 · 3 marks
    "r1-2-q038": {
      // EN: <p>Two students find Δ<i>H</i> for <span class="chem">CH4(g) + 2O2(g) -> CO2(g) + 2H2O</span>. Student A uses average bond enthalpies and gets −808 <span class="unit">kJ mol-1</span>. Student B uses standard enthalpies of formation (CO<sub>2</sub> −394, H<sub>2</sub>O(l) −286, CH<sub>4</sub> −75 <span class="unit">kJ mol-1</span>) and gets −891 <span class="unit">kJ mol-1</span>.</p><p>Explain why B’s value is more exothermic, and state which value is more reliable for the standard reaction.</p>
      stem: "<p>두 학생이 <span class=\"chem\">CH4(g) + 2O2(g) -> CO2(g) + 2H2O</span>의 Δ<i>H</i>를 구해요. 학생 A는 평균 결합 엔탈피를 써서 −808 <span class=\"unit\">kJ mol-1</span>을 얻어요. 학생 B는 표준 생성 엔탈피(CO<sub>2</sub> −394, H<sub>2</sub>O(l) −286, CH<sub>4</sub> −75 <span class=\"unit\">kJ mol-1</span>)를 써서 −891 <span class=\"unit\">kJ mol-1</span>을 얻어요.</p><p>B의 값이 더 큰 발열인 이유를 설명하고 (explain), 표준 반응에는 어느 값이 더 믿을 만한지 쓰시오 (state).</p>",
      hints: [
        // EN: Compare the state of water in each method.
        "각 방법에서 물의 상태를 비교해 보세요.",
        // EN: Which data set describes the actual molecules in this reaction?
        "이 반응에 나오는 실제 분자를 나타내는 자료는 어느 쪽일까요?",
      ],
      // EN: <div class="worked__math">Check: ΔH (B) = [−394 + 2(−286)] − [−75] = −966 + 75 = −891 <span class="unit">kJ mol-1</span></div><p>Most of the 83 kJ difference is the energy released as 2 mol of water vapour condenses; the rest comes from using average bond enthalpies. Do not blame heat loss: neither value came from an experiment by these students.</p>
      solution: "<div class=\"worked__math\">확인: ΔH (B) = [−394 + 2(−286)] − [−75] = −966 + 75 = −891 <span class=\"unit\">kJ mol-1</span></div><p>83 kJ 차이의 대부분은 수증기 2몰이 액화할 때 방출되는 에너지이고, 나머지는 평균 결합 엔탈피를 쓴 데서 와요. 열 손실 탓으로 돌리지 마세요. 두 값 모두 이 학생들이 실험으로 얻은 것이 아니에요.</p>",
      // EN: <p>Student B’s calculation has water as a liquid, the standard state at 298 K; bond enthalpies refer to gaseous water. Condensing 2 mol of water vapour releases extra energy, so B’s value is more exothermic. B’s value is also built from data measured for these exact compounds, whereas A’s bond enthalpies are averages over many compounds. So B’s value (−891 kJ mol⁻¹) is more reliable for the standard reaction.</p>
      answer: "<p>학생 B의 계산에서는 물이 298 K의 표준 상태인 액체예요. 결합 엔탈피는 기체 상태의 물에 대한 값이에요. 수증기 2몰이 액화하면 에너지가 더 방출되므로 B의 값이 더 큰 발열이에요. 또 B의 값은 바로 이 화합물들에 대해 측정한 자료로 만든 것이고, A의 결합 엔탈피는 여러 화합물에 걸친 평균이에요. 그러므로 표준 반응에는 B의 값(−891 kJ mol⁻¹)이 더 믿을 만해요.</p>",
      markscheme: [
        // EN: B has H<sub>2</sub>O as a liquid (standard state) while bond enthalpies apply to gaseous H<sub>2</sub>O.
        "B는 H<sub>2</sub>O가 액체(표준 상태)인 반면 결합 엔탈피는 기체 H<sub>2</sub>O에 적용된다.",
        // EN: Condensation (gas → liquid) releases energy, so the value with liquid water is more exothermic.
        "액화(기체 → 액체)는 에너지를 방출하므로 액체 물이 있는 값이 더 큰 발열이다.",
        // EN: B’s value is more reliable: ΔH<sub>f</sub> data are specific to these compounds, while bond enthalpies are averages.
        "B의 값이 더 믿을 만하다. ΔH<sub>f</sub> 자료는 이 화합물들에 특정한 값이고, 결합 엔탈피는 평균값이다.",
      ],
    },

    // ── r1-2-q039 · numeric · exam · AHL · Reactivity 1.2.4 · 2 marks
    "r1-2-q039": {
      // EN: <p>Use the given standard enthalpies of combustion to calculate the standard enthalpy change for <span class="chem">C2H4(g) + H2(g) -> C2H6(g)</span>, in <span class="unit">kJ mol-1</span>.</p><div class="table-scroll"><table class="data"><caption>Given standard enthalpies of combustion</caption><thead><tr><th scope="col">Substance</th><th scope="col" class="num">Δ<i>H</i><sub>c</sub><sup>⦵</sup> / <span class="unit">kJ mol-1</span></th></tr></thead><tbody><tr><th scope="row"><span class="chem">C2H4(g)</span></th><td class="num">−1411</td></tr><tr><th scope="row"><span class="chem">H2(g)</span></th><td class="num">−286</td></tr><tr><th scope="row"><span class="chem">C2H6(g)</span></th><td class="num">−1560</td></tr></tbody></table></div>
      stem: "<p>주어진 표준 연소 엔탈피를 이용해 <span class=\"chem\">C2H4(g) + H2(g) -> C2H6(g)</span>의 표준 엔탈피 변화를 <span class=\"unit\">kJ mol-1</span> 단위로 계산하시오 (calculate).</p><div class=\"table-scroll\"><table class=\"data\"><caption>주어진 표준 연소 엔탈피</caption><thead><tr><th scope=\"col\">물질</th><th scope=\"col\" class=\"num\">Δ<i>H</i><sub>c</sub><sup>⦵</sup> / <span class=\"unit\">kJ mol-1</span></th></tr></thead><tbody><tr><th scope=\"row\"><span class=\"chem\">C2H4(g)</span></th><td class=\"num\">−1411</td></tr><tr><th scope=\"row\"><span class=\"chem\">H2(g)</span></th><td class=\"num\">−286</td></tr><tr><th scope=\"row\"><span class=\"chem\">C2H6(g)</span></th><td class=\"num\">−1560</td></tr></tbody></table></div>",
      hints: [
        // EN: ΣΔH<sub>c</sub>(reactants) − ΣΔH<sub>c</sub>(products).
        "ΣΔH<sub>c</sub>(반응물) − ΣΔH<sub>c</sub>(생성물).",
      ],
      // EN: <div class="worked__math">ΣΔ<i>H</i><sub>c</sub>(reactants) = −1411 + (−286) = −1697 <span class="unit">kJ mol-1</span></div><div class="worked__math">ΣΔ<i>H</i><sub>c</sub>(products) = −1560 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i> = −1697 − (−1560) = <strong>−137 <span class="unit">kJ mol-1</span></strong></div><p>Compare: average bond enthalpies give −124 <span class="unit">kJ mol-1</span> for the same reaction. The difference comes from using averages.</p>
      solution: "<div class=\"worked__math\">ΣΔ<i>H</i><sub>c</sub>(반응물) = −1411 + (−286) = −1697 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">ΣΔ<i>H</i><sub>c</sub>(생성물) = −1560 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i> = −1697 − (−1560) = <strong>−137 <span class=\"unit\">kJ mol-1</span></strong></div><p>비교: 평균 결합 엔탈피로 구하면 같은 반응에서 −124 <span class=\"unit\">kJ mol-1</span>이 나와요. 차이는 평균값을 쓰기 때문이에요.</p>",
    },

    // ── r1-2-q040 · mcq · foundation · AHL · Reactivity 1.2.5 · 1 mark
    "r1-2-q040": {
      // EN: <p>Which equation represents the lattice enthalpy of magnesium chloride, as defined in the IB data booklet?</p>
      stem: "<p>IB 데이터 부클릿에서 정의한 염화 마그네슘의 격자 엔탈피를 나타내는 반응식은 어느 것인가요?</p>",
      options: [
        // EN: <span class="chem">MgCl2(s) -> Mg^2+(g) + 2Cl-(g)</span>
        "<span class=\"chem\">MgCl2(s) -> Mg^2+(g) + 2Cl-(g)</span>",
        // EN: <span class="chem">Mg^2+(g) + 2Cl-(g) -> MgCl2(s)</span>
        "<span class=\"chem\">Mg^2+(g) + 2Cl-(g) -> MgCl2(s)</span>",
        // EN: <span class="chem">Mg(s) + Cl2(g) -> MgCl2(s)</span>
        "<span class=\"chem\">Mg(s) + Cl2(g) -> MgCl2(s)</span>",
        // EN: <span class="chem">MgCl2(s) -> Mg(g) + 2Cl(g)</span>
        "<span class=\"chem\">MgCl2(s) -> Mg(g) + 2Cl(g)</span>",
      ],
      hints: [
        // EN: Lattice enthalpy in the booklet is positive. Which process must absorb energy?
        "부클릿에서 격자 엔탈피는 양수예요. 어느 과정이 에너지를 흡수해야 할까요?",
      ],
      // EN: <p>Lattice enthalpy: one mole of a solid ionic compound separated into its gaseous ions. It is always endothermic, e.g. +2540 <span class="unit">kJ mol-1</span> for MgCl<sub>2</sub>.</p>
      solution: "<p>격자 엔탈피는 고체 이온 결합 화합물 1몰을 기체 이온으로 분리하는 과정이에요. 항상 흡열이며, 예를 들어 MgCl<sub>2</sub>는 +2540 <span class=\"unit\">kJ mol-1</span>이에요.</p>",
      misconception: {
        // EN (option B): This is the reverse process, used in some older textbooks. The booklet defines lattice enthalpy as breaking up the lattice, which is endothermic, so the values are positive.
        "1": "이것은 일부 옛 교재에서 쓰는 반대 과정이에요. 부클릿은 격자 엔탈피를 격자를 깨는 과정으로 정의하는데, 이는 흡열이므로 값이 양수예요.",
        // EN (option C): This is the enthalpy of formation of MgCl<sub>2</sub>.
        "2": "이것은 MgCl<sub>2</sub>의 생성 엔탈피예요.",
        // EN (option D): The lattice separates into gaseous <em>ions</em>, not atoms.
        "3": "격자는 원자가 아니라 기체 <em>이온</em>으로 분리돼요.",
      },
    },

    // ── r1-2-q041 · mcq · foundation · AHL · Reactivity 1.2.5 · 1 mark
    "r1-2-q041": {
      // EN: <p>In a Born–Haber cycle for sodium chloride, what is the name of the enthalpy change for <span class="chem">Na(s) -> Na(g)</span>?</p>
      stem: "<p>염화 나트륨의 보른–하버 순환에서 <span class=\"chem\">Na(s) -> Na(g)</span>의 엔탈피 변화의 이름은 무엇인가요?</p>",
      options: [
        // EN: Enthalpy of atomization of sodium
        "나트륨의 원자화 엔탈피",
        // EN: First ionization energy of sodium
        "나트륨의 제1 이온화 에너지",
        // EN: Electron affinity of sodium
        "나트륨의 전자 친화도",
        // EN: Lattice enthalpy of sodium
        "나트륨의 격자 엔탈피",
      ],
      hints: [
        // EN: Solid metal becomes gaseous atoms. What is made?
        "고체 금속이 기체 원자가 돼요. 무엇이 만들어지나요?",
      ],
      // EN: <p>Forming one mole of gaseous atoms from an element in its standard state is the enthalpy of atomization. For a metal it is the same as the enthalpy of sublimation.</p>
      solution: "<p>표준 상태의 원소로부터 기체 원자 1몰이 생기는 것이 원자화 엔탈피예요. 금속에서는 승화 엔탈피와 같아요.</p>",
      misconception: {
        // EN (option B): No electron is removed here, so it is not an ionization energy. Markschemes do not accept "ionization energy" for other steps.
        "1": "여기서는 전자가 떨어져 나가지 않으므로 이온화 에너지가 아니에요. 채점 기준에서는 다른 단계에 “ionization energy”라고 쓰면 인정하지 않아요.",
        // EN (option C): Electron affinity is about adding an electron to a gaseous atom; no electron changes hand here.
        "2": "전자 친화도는 기체 원자에 전자를 더하는 과정이에요. 여기서는 전자가 오가지 않아요.",
        // EN (option D): Lattice enthalpy belongs to an ionic compound, not to a metal.
        "3": "격자 엔탈피는 금속이 아니라 이온 결합 화합물에 속하는 값이에요.",
      },
    },

    // ── r1-2-q042 · mcq · foundation · AHL · Reactivity 1.2.5 · 1 mark
    "r1-2-q042": {
      // EN: <p>The first electron affinity of oxygen is −141 <span class="unit">kJ mol-1</span>. Which statement about the second electron affinity of oxygen, <span class="chem">O-(g) + e- -> O^2-(g)</span>, is correct?</p>
      stem: "<p>산소의 제1 전자 친화도는 −141 <span class=\"unit\">kJ mol-1</span>이에요. 산소의 제2 전자 친화도 <span class=\"chem\">O-(g) + e- -> O^2-(g)</span>에 대한 설명으로 옳은 것은 무엇인가요?</p>",
      options: [
        // EN: It is negative, because oxygen is very electronegative.
        "산소는 전기 음성도가 매우 크므로 음수예요.",
        // EN: It is negative and about twice the first electron affinity.
        "음수이고 제1 전자 친화도의 약 두 배예요.",
        // EN: It is positive, because the electron is added to a negative ion, which repels it.
        "전자가 음이온에 더해지고 음이온이 그 전자를 밀어내므로 양수예요.",
        // EN: It is zero, because O<sup>−</sup> already has a stable octet.
        "O<sup>−</sup>는 이미 안정한 옥텟을 가지므로 0이에요.",
      ],
      hints: [
        // EN: What is the charge on the species receiving the electron?
        "전자를 받는 화학종의 전하는 얼마인가요?",
      ],
      // EN: <p>Adding a second electron means pushing it onto a negative ion. The repulsion must be overcome, so the process absorbs energy: the second electron affinity of oxygen is +753 <span class="unit">kJ mol-1</span>.</p>
      solution: "<p>두 번째 전자를 더한다는 것은 음이온에 전자를 밀어 넣는 일이에요. 반발을 이겨 내야 하므로 에너지를 흡수해요. 산소의 제2 전자 친화도는 +753 <span class=\"unit\">kJ mol-1</span>이에요.</p>",
      misconception: {
        // EN (option A): Electronegativity is about attraction for a shared pair in a bond. Here an electron is being forced onto an ion that is already negative.
        "0": "전기 음성도는 결합에서 공유 전자쌍을 끌어당기는 정도예요. 여기서는 이미 음전하를 띤 이온에 전자를 억지로 넣고 있어요.",
        // EN (option B): Successive electron affinities do not simply double. The second one has the opposite sign: +753 <span class="unit">kJ mol-1</span> (a typical textbook value).
        "1": "연속 전자 친화도는 단순히 두 배가 되지 않아요. 제2 전자 친화도는 부호가 반대예요: +753 <span class=\"unit\">kJ mol-1</span>(대표적인 교과서 값)이에요.",
        // EN (option D): O<sup>−</sup> has 7 outer electrons, not 8. The O<sup>2−</sup> ion is stable in a lattice only because the lattice enthalpy repays the energy.
        "3": "O<sup>−</sup>의 바깥 전자는 8개가 아니라 7개예요. O<sup>2−</sup> 이온이 격자 속에서 안정한 것은 격자 엔탈피가 에너지를 갚아 주기 때문이에요.",
      },
    },

    // ── r1-2-q043 · numeric · exam · AHL · Reactivity 1.2.5 · 2 marks
    "r1-2-q043": {
      // EN: <p>Use the data to determine the lattice enthalpy of sodium chloride, in <span class="unit">kJ mol-1</span>.</p><div class="table-scroll"><table class="data"><caption>Data</caption><thead><tr><th scope="col">Enthalpy change</th><th scope="col" class="num">Value / <span class="unit">kJ mol-1</span></th></tr></thead><tbody><tr><th scope="row">Atomization of Na (given)</th><td class="num">+107</td></tr><tr><th scope="row">½ × Cl–Cl bond enthalpy (given)</th><td class="num">+121</td></tr><tr><th scope="row">First ionization energy of Na</th><td class="num">+496</td></tr><tr><th scope="row">First electron affinity of Cl</th><td class="num">−349</td></tr><tr><th scope="row">Enthalpy of formation of NaCl(s) (given)</th><td class="num">−411</td></tr></tbody></table></div>
      stem: "<p>주어진 자료를 이용해 염화 나트륨의 격자 엔탈피를 <span class=\"unit\">kJ mol-1</span> 단위로 구하시오 (determine).</p><div class=\"table-scroll\"><table class=\"data\"><caption>자료</caption><thead><tr><th scope=\"col\">엔탈피 변화</th><th scope=\"col\" class=\"num\">값 / <span class=\"unit\">kJ mol-1</span></th></tr></thead><tbody><tr><th scope=\"row\">Na의 원자화 (주어짐)</th><td class=\"num\">+107</td></tr><tr><th scope=\"row\">½ × Cl–Cl 결합 엔탈피 (주어짐)</th><td class=\"num\">+121</td></tr><tr><th scope=\"row\">Na의 제1 이온화 에너지</th><td class=\"num\">+496</td></tr><tr><th scope=\"row\">Cl의 제1 전자 친화도</th><td class=\"num\">−349</td></tr><tr><th scope=\"row\">NaCl(s)의 생성 엔탈피 (주어짐)</th><td class=\"num\">−411</td></tr></tbody></table></div>",
      hints: [
        // EN: Going round the cycle: ΔH<sub>f</sub> = atomizations + IE + EA − ΔH<sub>latt</sub>.
        "순환을 한 바퀴 돌면: ΔH<sub>f</sub> = 원자화 + IE + EA − ΔH<sub>latt</sub>.",
        // EN: Rearrange: ΔH<sub>latt</sub> = (107 + 121 + 496 − 349) − (−411).
        "Rearrange: ΔH<sub>latt</sub> = (107 + 121 + 496 − 349) − (−411).",
      ],
      // EN: <div class="worked__math">Sum of steps to gaseous ions = 107 + 121 + 496 + (−349) = +375 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i><sub>latt</sub> = 375 − (−411) = <strong>+786 <span class="unit">kJ mol-1</span></strong></div><p>This is close to the booklet value, +790 <span class="unit">kJ mol-1</span>. The small difference arises because the data come from different sources. A negative answer means the lattice enthalpy was treated as the formation of the lattice.</p>
      solution: "<div class=\"worked__math\">기체 이온까지 단계의 합 = 107 + 121 + 496 + (−349) = +375 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i><sub>latt</sub> = 375 − (−411) = <strong>+786 <span class=\"unit\">kJ mol-1</span></strong></div><p>부클릿 값 +790 <span class=\"unit\">kJ mol-1</span>에 가까워요. 작은 차이는 자료의 출처가 다르기 때문이에요. 답이 음수라면 격자 엔탈피를 격자가 생기는 과정으로 본 거예요.</p>",
    },

    // ── r1-2-q044 · numeric · exam · AHL · Reactivity 1.2.5 · 3 marks
    "r1-2-q044": {
      // EN: <p>Use the data to determine the lattice enthalpy of magnesium oxide, in <span class="unit">kJ mol-1</span>.</p><div class="table-scroll"><table class="data"><caption>Data</caption><thead><tr><th scope="col">Enthalpy change</th><th scope="col" class="num">Value / <span class="unit">kJ mol-1</span></th></tr></thead><tbody><tr><th scope="row">Atomization of Mg (given)</th><td class="num">+148</td></tr><tr><th scope="row">½ × O=O bond enthalpy</th><td class="num">+249</td></tr><tr><th scope="row">First ionization energy of Mg</th><td class="num">+738</td></tr><tr><th scope="row">Second ionization energy of Mg (given)</th><td class="num">+1451</td></tr><tr><th scope="row">First electron affinity of O</th><td class="num">−141</td></tr><tr><th scope="row">Second electron affinity of O</th><td class="num">+753</td></tr><tr><th scope="row">Enthalpy of formation of MgO(s) (given)</th><td class="num">−602</td></tr></tbody></table></div>
      stem: "<p>주어진 자료를 이용해 산화 마그네슘의 격자 엔탈피를 <span class=\"unit\">kJ mol-1</span> 단위로 구하시오 (determine).</p><div class=\"table-scroll\"><table class=\"data\"><caption>자료</caption><thead><tr><th scope=\"col\">엔탈피 변화</th><th scope=\"col\" class=\"num\">값 / <span class=\"unit\">kJ mol-1</span></th></tr></thead><tbody><tr><th scope=\"row\">Mg의 원자화 (주어짐)</th><td class=\"num\">+148</td></tr><tr><th scope=\"row\">½ × O=O 결합 엔탈피</th><td class=\"num\">+249</td></tr><tr><th scope=\"row\">Mg의 제1 이온화 에너지</th><td class=\"num\">+738</td></tr><tr><th scope=\"row\">Mg의 제2 이온화 에너지 (주어짐)</th><td class=\"num\">+1451</td></tr><tr><th scope=\"row\">O의 제1 전자 친화도</th><td class=\"num\">−141</td></tr><tr><th scope=\"row\">O의 제2 전자 친화도</th><td class=\"num\">+753</td></tr><tr><th scope=\"row\">MgO(s)의 생성 엔탈피 (주어짐)</th><td class=\"num\">−602</td></tr></tbody></table></div>",
      hints: [
        // EN: Both ionization energies of Mg and both electron affinities of O are needed for Mg<sup>2+</sup> and O<sup>2−</sup>.
        "Mg<sup>2+</sup>와 O<sup>2−</sup>가 되려면 Mg의 이온화 에너지 두 개와 O의 전자 친화도 두 개가 모두 필요해요.",
        // EN: ΔH<sub>latt</sub> = (sum of steps to gaseous ions) − ΔH<sub>f</sub>.
        "ΔH<sub>latt</sub> = (기체 이온까지 단계의 합) − ΔH<sub>f</sub>.",
      ],
      // EN: <div class="worked__math">Sum = 148 + 249 + 738 + 1451 + (−141) + 753 = +3198 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i><sub>latt</sub> = 3198 − (−602) = <strong>+3800 <span class="unit">kJ mol-1</span></strong></div><p>The booklet lists +3791 <span class="unit">kJ mol-1</span>. Values calculated from data of different sources usually differ by a few kJ mol<sup>−1</sup>.</p>
      solution: "<div class=\"worked__math\">합 = 148 + 249 + 738 + 1451 + (−141) + 753 = +3198 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i><sub>latt</sub> = 3198 − (−602) = <strong>+3800 <span class=\"unit\">kJ mol-1</span></strong></div><p>부클릿에는 +3791 <span class=\"unit\">kJ mol-1</span>이 실려 있어요. 출처가 다른 자료로 계산한 값은 보통 몇 kJ mol<sup>−1</sup> 차이가 나요.</p>",
    },

    // ── r1-2-q045 · numeric · exam · AHL · Reactivity 1.2.5 · 2 marks
    "r1-2-q045": {
      // EN: <p>Use the data to determine the lattice enthalpy of calcium oxide, in <span class="unit">kJ mol-1</span>.</p><div class="table-scroll"><table class="data"><caption>Data</caption><thead><tr><th scope="col">Enthalpy change</th><th scope="col" class="num">Value / <span class="unit">kJ mol-1</span></th></tr></thead><tbody><tr><th scope="row">Atomization of Ca (given)</th><td class="num">+178</td></tr><tr><th scope="row">½ × O=O bond enthalpy</th><td class="num">+249</td></tr><tr><th scope="row">First ionization energy of Ca</th><td class="num">+590</td></tr><tr><th scope="row">Second ionization energy of Ca (given)</th><td class="num">+1145</td></tr><tr><th scope="row">First electron affinity of O</th><td class="num">−141</td></tr><tr><th scope="row">Second electron affinity of O</th><td class="num">+753</td></tr><tr><th scope="row">Enthalpy of formation of CaO(s) (given)</th><td class="num">−635</td></tr></tbody></table></div>
      stem: "<p>주어진 자료를 이용해 산화 칼슘의 격자 엔탈피를 <span class=\"unit\">kJ mol-1</span> 단위로 구하시오 (determine).</p><div class=\"table-scroll\"><table class=\"data\"><caption>자료</caption><thead><tr><th scope=\"col\">엔탈피 변화</th><th scope=\"col\" class=\"num\">값 / <span class=\"unit\">kJ mol-1</span></th></tr></thead><tbody><tr><th scope=\"row\">Ca의 원자화 (주어짐)</th><td class=\"num\">+178</td></tr><tr><th scope=\"row\">½ × O=O 결합 엔탈피</th><td class=\"num\">+249</td></tr><tr><th scope=\"row\">Ca의 제1 이온화 에너지</th><td class=\"num\">+590</td></tr><tr><th scope=\"row\">Ca의 제2 이온화 에너지 (주어짐)</th><td class=\"num\">+1145</td></tr><tr><th scope=\"row\">O의 제1 전자 친화도</th><td class=\"num\">−141</td></tr><tr><th scope=\"row\">O의 제2 전자 친화도</th><td class=\"num\">+753</td></tr><tr><th scope=\"row\">CaO(s)의 생성 엔탈피 (주어짐)</th><td class=\"num\">−635</td></tr></tbody></table></div>",
      hints: [
        // EN: ΔH<sub>latt</sub> = (sum of the steps to gaseous ions) − ΔH<sub>f</sub>.
        "ΔH<sub>latt</sub> = (기체 이온까지 단계의 합) − ΔH<sub>f</sub>.",
      ],
      // EN: <div class="worked__math">Sum = 178 + 249 + 590 + 1145 + (−141) + 753 = +2774 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i><sub>latt</sub> = 2774 − (−635) = <strong>+3409 <span class="unit">kJ mol-1</span></strong></div><p>The booklet lists +3401 <span class="unit">kJ mol-1</span>; the small difference comes from combining data from different sources.</p>
      solution: "<div class=\"worked__math\">합 = 178 + 249 + 590 + 1145 + (−141) + 753 = +2774 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i><sub>latt</sub> = 2774 − (−635) = <strong>+3409 <span class=\"unit\">kJ mol-1</span></strong></div><p>부클릿에는 +3401 <span class=\"unit\">kJ mol-1</span>이 실려 있어요. 작은 차이는 출처가 다른 자료를 합쳤기 때문이에요.</p>",
    },

    // ── r1-2-q046 · mcq · exam · AHL · Reactivity 1.2.5 · 1 mark
    "r1-2-q046": {
      // EN: <p>Values in <span class="unit">kJ mol-1</span>: atomization of Mg +148 (given); first and second ionization energies of Mg +738 and +1451 (second given); Cl–Cl bond enthalpy 242 (given); first electron affinity of Cl −349; enthalpy of formation of MgCl<sub>2</sub>(s) −641 (given).</p><p>What is the lattice enthalpy of MgCl<sub>2</sub>, in <span class="unit">kJ mol-1</span>?</p>
      stem: "<p>단위는 <span class=\"unit\">kJ mol-1</span>: Mg의 원자화 +148(주어짐), Mg의 제1, 제2 이온화 에너지 +738, +1451(제2는 주어짐), Cl–Cl 결합 엔탈피 242(주어짐), Cl의 제1 전자 친화도 −349, MgCl<sub>2</sub>(s)의 생성 엔탈피 −641(주어짐).</p><p>MgCl<sub>2</sub>의 격자 엔탈피는 <span class=\"unit\">kJ mol-1</span> 단위로 얼마인가요?</p>",
      options: [
        // EN: +2522
        "+2522",
        // EN: +2750
        "+2750",
        // EN: +1071
        "+1071",
        // EN: +1240
        "+1240",
      ],
      hints: [
        // EN: Two chloride ions: two atomizations of chlorine (each ½ × 242) and two electron affinities.
        "염화 이온이 두 개예요. 염소의 원자화가 두 번(각각 ½ × 242), 전자 친화도도 두 번 필요해요.",
      ],
      // EN: <div class="worked__math">Sum = 148 + 738 + 1451 + 2(121) + 2(−349) = +1881 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i><sub>latt</sub> = 1881 − (−641) = <strong>+2522 <span class="unit">kJ mol-1</span></strong></div><p>The booklet value is +2540 <span class="unit">kJ mol-1</span>. A cycle built from data of different sources rarely closes to better than a few tens of kJ mol<sup>−1</sup> for a large lattice enthalpy.</p>
      solution: "<div class=\"worked__math\">합 = 148 + 738 + 1451 + 2(121) + 2(−349) = +1881 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i><sub>latt</sub> = 1881 − (−641) = <strong>+2522 <span class=\"unit\">kJ mol-1</span></strong></div><p>부클릿 값은 +2540 <span class=\"unit\">kJ mol-1</span>이에요. 출처가 다른 자료로 만든 순환은 큰 격자 엔탈피에서는 몇십 kJ mol<sup>−1</sup> 이내로 맞아떨어지기 어려워요.</p>",
      misconception: {
        // EN (option B): You formed only one Cl<sup>−</sup> ion. MgCl<sub>2</sub> needs 2 × ½(242) for atomization and 2 × (−349) for electron affinity.
        "1": "Cl<sup>−</sup> 이온을 하나만 만들었어요. MgCl<sub>2</sub>에는 원자화에 2 × ½(242), 전자 친화도에 2 × (−349)가 필요해요.",
        // EN (option C): You left out the second ionization energy. Mg<sup>2+</sup> needs both electrons removed.
        "2": "제2 이온화 에너지를 빠뜨렸어요. Mg<sup>2+</sup>가 되려면 전자 두 개를 모두 떼어 내야 해요.",
        // EN (option D): You subtracted the enthalpy of formation instead of adding it. ΔH<sub>latt</sub> = (sum of steps) − ΔH<sub>f</sub>, and ΔH<sub>f</sub> is negative.
        "3": "생성 엔탈피를 더하지 않고 뺐어요. ΔH<sub>latt</sub> = (단계의 합) − ΔH<sub>f</sub>이고, ΔH<sub>f</sub>는 음수예요.",
      },
    },

    // ── r1-2-q047 · order · exam · AHL · Reactivity 1.2.5 · 2 marks
    "r1-2-q047": {
      // EN: <p>Without using data, put these compounds in order of lattice enthalpy, <strong>smallest first</strong>. Use the charges and sizes of the ions.</p>
      stem: "<p>자료를 쓰지 않고, 이온의 전하와 크기를 이용해 다음 화합물을 격자 엔탈피가 <strong>작은 것부터</strong> 순서대로 놓으세요.</p>",
      options: [
        // EN: <span class="chem">KCl</span>
        "<span class=\"chem\">KCl</span>",
        // EN: <span class="chem">NaCl</span>
        "<span class=\"chem\">NaCl</span>",
        // EN: <span class="chem">NaF</span>
        "<span class=\"chem\">NaF</span>",
        // EN: <span class="chem">CaO</span>
        "<span class=\"chem\">CaO</span>",
        // EN: <span class="chem">MgO</span>
        "<span class=\"chem\">MgO</span>",
      ],
      hints: [
        // EN: Charge matters most: the 2+/2− oxides have far larger lattice enthalpies than the 1+/1− halides.
        "전하가 가장 중요해요. 2+/2− 산화물은 1+/1− 할로젠화물보다 격자 엔탈피가 훨씬 커요.",
        // EN: With the same charges, smaller ions are closer together and attract more strongly.
        "전하가 같으면 이온이 작을수록 더 가까이 있어서 더 강하게 끌어당겨요.",
      ],
      // EN: <p>Booklet values: KCl 720 &lt; NaCl 790 &lt; NaF 930 &lt; CaO 3401 &lt; MgO 3791 <span class="unit">kJ mol-1</span>.</p><p>K<sup>+</sup> is larger than Na<sup>+</sup>, and Cl<sup>−</sup> is larger than F<sup>−</sup>, so the attraction rises from KCl to NaF. The oxides have doubly charged ions, so their lattice enthalpies are about four times larger; Mg<sup>2+</sup> is smaller than Ca<sup>2+</sup>.</p>
      solution: "<p>부클릿 값: KCl 720 &lt; NaCl 790 &lt; NaF 930 &lt; CaO 3401 &lt; MgO 3791 <span class=\"unit\">kJ mol-1</span>.</p><p>K<sup>+</sup>는 Na<sup>+</sup>보다 크고, Cl<sup>−</sup>는 F<sup>−</sup>보다 크므로 KCl에서 NaF로 갈수록 인력이 커져요. 산화물은 이온이 2가 전하를 띠므로 격자 엔탈피가 약 네 배 커요. Mg<sup>2+</sup>는 Ca<sup>2+</sup>보다 작아요.</p>",
    },

    // ── r1-2-q048 · short · exam · AHL · Reactivity 1.2.5 · 2 marks
    "r1-2-q048": {
      // EN: <p>The lattice enthalpy of MgO is 3791 <span class="unit">kJ mol-1</span> and that of NaCl is 790 <span class="unit">kJ mol-1</span>. Explain the difference.</p>
      stem: "<p>MgO의 격자 엔탈피는 3791 <span class=\"unit\">kJ mol-1</span>이고 NaCl은 790 <span class=\"unit\">kJ mol-1</span>이에요. 이 차이를 설명하시오 (explain).</p>",
      hints: [
        // EN: Two factors decide the strength of the attraction between ions.
        "이온 사이 인력의 세기를 정하는 요인은 두 가지예요.",
      ],
      // EN: <p>Say <em>ionic</em> radius, not atomic radius: markschemes have insisted on this. "Charge density" is also accepted.</p>
      solution: "<p><em>이온</em> 반지름이라고 쓰고, 원자 반지름이라고 쓰지 마세요. 채점 기준에서 이를 고집했어요. “전하 밀도(charge density)”도 인정돼요.</p>",
      // EN: <p>Mg<sup>2+</sup> and O<sup>2−</sup> have twice the charges of Na<sup>+</sup> and Cl<sup>−</sup>, and the Mg<sup>2+</sup> and O<sup>2−</sup> ions are smaller (smaller ionic radii), so they are closer together. Both make the electrostatic attraction between the ions much stronger, so more energy is needed to separate them.</p>
      answer: "<p>Mg<sup>2+</sup>와 O<sup>2−</sup>는 Na<sup>+</sup>와 Cl<sup>−</sup>의 두 배 전하를 띠고, Mg<sup>2+</sup>와 O<sup>2−</sup> 이온은 더 작아서(이온 반지름이 작아서) 서로 더 가까워요. 두 가지 모두 이온 사이의 정전기적 인력을 훨씬 강하게 하므로, 이온을 떼어 놓는 데 에너지가 더 많이 들어요.</p>",
      markscheme: [
        // EN: Higher ionic charges in MgO (2+ and 2−, compared with 1+ and 1−).
        "MgO의 이온 전하가 더 크다(1+와 1−에 비해 2+와 2−).",
        // EN: Smaller ionic radii / ions closer together in MgO, so stronger electrostatic attraction (more energy to separate the ions).
        "MgO에서 이온 반지름이 더 작다 / 이온이 더 가깝다. 그래서 정전기적 인력이 더 강하다(이온을 분리하는 데 에너지가 더 많이 든다).",
      ],
    },

    // ── r1-2-q049 · multi · foundation · AHL · Reactivity 1.2.5 · 2 marks
    "r1-2-q049": {
      // EN: <p>Which enthalpy changes in the Born–Haber cycle for sodium oxide, <span class="chem">Na2O</span>, are <strong>exothermic</strong> (negative)? Select <strong>all</strong> that apply.</p>
      stem: "<p>산화 나트륨 <span class=\"chem\">Na2O</span>의 보른–하버 순환에서 <strong>발열</strong>(음수)인 엔탈피 변화는 어느 것인가요? 해당하는 것을 <strong>모두</strong> 고르세요.</p>",
      options: [
        // EN: Atomization of sodium
        "나트륨의 원자화",
        // EN: First ionization energy of sodium
        "나트륨의 제1 이온화 에너지",
        // EN: First electron affinity of oxygen
        "산소의 제1 전자 친화도",
        // EN: Second electron affinity of oxygen
        "산소의 제2 전자 친화도",
        // EN: Lattice enthalpy of Na<sub>2</sub>O (booklet convention)
        "Na<sub>2</sub>O의 격자 엔탈피(부클릿 방식)",
        // EN: Enthalpy of formation of Na<sub>2</sub>O
        "Na<sub>2</sub>O의 생성 엔탈피",
      ],
      hints: [
        // EN: Only two steps release energy: one adds an electron to a neutral atom, and one makes the stable compound from its elements.
        "에너지를 방출하는 단계는 두 가지뿐이에요. 하나는 중성 원자에 전자를 더하는 단계이고, 하나는 원소에서 안정한 화합물을 만드는 단계예요.",
      ],
      // EN: <p>Exothermic: the first electron affinity of O (−141 <span class="unit">kJ mol-1</span>) and the enthalpy of formation of Na<sub>2</sub>O. Every other step is endothermic.</p>
      solution: "<p>발열인 단계는 산소의 제1 전자 친화도(−141 <span class=\"unit\">kJ mol-1</span>)와 Na<sub>2</sub>O의 생성 엔탈피예요. 나머지는 모두 흡열이에요.</p>",
      misconception: {
        // EN (option A): Turning a solid into a gas always needs energy.
        "0": "고체를 기체로 만드는 데는 항상 에너지가 필요해요.",
        // EN (option B): Removing an electron from an atom always needs energy.
        "1": "원자에서 전자를 떼어 내는 데는 항상 에너지가 필요해요.",
        // EN (option D): The second electron is added to a negative ion and is repelled: +753 <span class="unit">kJ mol-1</span>.
        "3": "두 번째 전자는 음이온에 더해지므로 반발을 받아요: +753 <span class=\"unit\">kJ mol-1</span>.",
        // EN (option E): In the booklet convention lattice enthalpy is the separation of the lattice, which is endothermic.
        "4": "부클릿 방식에서 격자 엔탈피는 격자를 분리하는 과정이므로 흡열이에요.",
      },
    },

    // ── r1-2-q050 · numeric · challenge · AHL · Reactivity 1.2.5 · 3 marks
    "r1-2-q050": {
      // EN: <p>Use these values (<span class="unit">kJ mol-1</span>) to determine the second electron affinity of oxygen: atomization of Ca +178 (given); ½ × O=O bond enthalpy +249; first and second ionization energies of Ca +590 and +1145 (second given); first electron affinity of O −141; lattice enthalpy of CaO +3401; enthalpy of formation of CaO(s) −635 (given).</p>
      stem: "<p>다음 값(<span class=\"unit\">kJ mol-1</span>)으로 산소의 제2 전자 친화도를 구하시오 (determine): Ca의 원자화 +178(주어짐), ½ × O=O 결합 엔탈피 +249, Ca의 제1, 제2 이온화 에너지 +590, +1145(제2는 주어짐), O의 제1 전자 친화도 −141, CaO의 격자 엔탈피 +3401, CaO(s)의 생성 엔탈피 −635(주어짐).</p>",
      hints: [
        // EN: Write the cycle equation with the second electron affinity as <i>x</i>: −635 = 178 + 249 + 590 + 1145 − 141 + <i>x</i> − 3401.
        "제2 전자 친화도를 <i>x</i>로 놓고 순환 식을 쓰세요: −635 = 178 + 249 + 590 + 1145 − 141 + <i>x</i> − 3401.",
      ],
      // EN: <div class="worked__math">−635 = 178 + 249 + 590 + 1145 + (−141) + <i>x</i> − 3401</div><div class="worked__math">−635 = <i>x</i> − 1380</div><div class="worked__math"><i>x</i> = <strong>+745 <span class="unit">kJ mol-1</span></strong></div><p>Positive, as expected: the electron is added to O<sup>−</sup>, which repels it. A typical textbook value is +753 <span class="unit">kJ mol-1</span>; data from different sources do not close a cycle exactly.</p>
      solution: "<div class=\"worked__math\">−635 = 178 + 249 + 590 + 1145 + (−141) + <i>x</i> − 3401</div><div class=\"worked__math\">−635 = <i>x</i> − 1380</div><div class=\"worked__math\"><i>x</i> = <strong>+745 <span class=\"unit\">kJ mol-1</span></strong></div><p>양수가 나오는 게 맞아요. 전자가 O<sup>−</sup>에 더해지면 반발을 받기 때문이에요. 대표적인 교과서 값은 +753 <span class=\"unit\">kJ mol-1</span>이에요. 출처가 다른 자료로는 순환이 정확히 닫히지 않아요.</p>",
    },

    // ── r1-2-q051 · numeric · challenge · AHL · Reactivity 1.2.5 · 3 marks
    "r1-2-q051": {
      // EN: <p>Determine the lattice enthalpy of sodium oxide, <span class="chem">Na2O</span>, in <span class="unit">kJ mol-1</span>, from these values (<span class="unit">kJ mol-1</span>): atomization of Na +107 (given); first ionization energy of Na +496; ½ × O=O bond enthalpy +249; first and second electron affinities of O −141 and +753; enthalpy of formation of Na<sub>2</sub>O(s) −414 (given).</p>
      stem: "<p>다음 값(<span class=\"unit\">kJ mol-1</span>)으로 산화 나트륨 <span class=\"chem\">Na2O</span>의 격자 엔탈피를 <span class=\"unit\">kJ mol-1</span> 단위로 구하시오 (determine): Na의 원자화 +107(주어짐), Na의 제1 이온화 에너지 +496, ½ × O=O 결합 엔탈피 +249, O의 제1, 제2 전자 친화도 −141, +753, Na<sub>2</sub>O(s)의 생성 엔탈피 −414(주어짐).</p>",
      hints: [
        // EN: Na<sub>2</sub>O contains two Na<sup>+</sup> ions, so the sodium steps are doubled.
        "Na<sub>2</sub>O에는 Na<sup>+</sup> 이온이 두 개 있으므로 나트륨 단계에 2를 곱해요.",
      ],
      // EN: <div class="worked__math">Sum = 2(107) + 2(496) + 249 + (−141) + 753 = 214 + 992 + 249 − 141 + 753 = +2067 <span class="unit">kJ mol-1</span></div><div class="worked__math">Δ<i>H</i><sub>latt</sub> = 2067 − (−414) = <strong>+2481 <span class="unit">kJ mol-1</span></strong></div><p>Forgetting to double the sodium steps gives +1878.</p>
      solution: "<div class=\"worked__math\">합 = 2(107) + 2(496) + 249 + (−141) + 753 = 214 + 992 + 249 − 141 + 753 = +2067 <span class=\"unit\">kJ mol-1</span></div><div class=\"worked__math\">Δ<i>H</i><sub>latt</sub> = 2067 − (−414) = <strong>+2481 <span class=\"unit\">kJ mol-1</span></strong></div><p>나트륨 단계에 2를 곱하는 것을 잊으면 +1878이 나와요.</p>",
    },

    // ── r1-2-q052 · numeric · challenge · AHL · Reactivity 1.2.5 · 3 marks
    "r1-2-q052": {
      // EN: <p>Use these values (<span class="unit">kJ mol-1</span>) to determine the first electron affinity of chlorine: atomization of Mg +148 (given); first and second ionization energies of Mg +738 and +1451 (second given); Cl–Cl bond enthalpy 242 (given); lattice enthalpy of MgCl<sub>2</sub> +2540; enthalpy of formation of MgCl<sub>2</sub>(s) −641 (given).</p>
      stem: "<p>다음 값(<span class=\"unit\">kJ mol-1</span>)으로 염소의 제1 전자 친화도를 구하시오 (determine): Mg의 원자화 +148(주어짐), Mg의 제1, 제2 이온화 에너지 +738, +1451(제2는 주어짐), Cl–Cl 결합 엔탈피 242(주어짐), MgCl<sub>2</sub>의 격자 엔탈피 +2540, MgCl<sub>2</sub>(s)의 생성 엔탈피 −641(주어짐).</p>",
      hints: [
        // EN: MgCl<sub>2</sub>: two Cl atoms are made (2 × ½ × 242) and two electrons are added, so the electron affinity appears as 2<i>x</i>.
        "MgCl<sub>2</sub>에서는 Cl 원자가 두 개 만들어지고(2 × ½ × 242) 전자가 두 개 더해지므로, 전자 친화도는 2<i>x</i>로 나타나요.",
        // EN: −641 = 148 + 738 + 1451 + 242 + 2<i>x</i> − 2540.
        "−641 = 148 + 738 + 1451 + 242 + 2<i>x</i> − 2540.",
      ],
      // EN: <div class="worked__math">−641 = 148 + 738 + 1451 + 2(121) + 2<i>x</i> − 2540</div><div class="worked__math">−641 = 2<i>x</i> + 39</div><div class="worked__math">2<i>x</i> = −680, so <i>x</i> = <strong>−340 <span class="unit">kJ mol-1</span></strong></div><p>Forgetting to halve gives −680. The booklet value is −349 <span class="unit">kJ mol-1</span>; the difference comes from combining data from different sources.</p>
      solution: "<div class=\"worked__math\">−641 = 148 + 738 + 1451 + 2(121) + 2<i>x</i> − 2540</div><div class=\"worked__math\">−641 = 2<i>x</i> + 39</div><div class=\"worked__math\">2<i>x</i> = −680이므로 <i>x</i> = <strong>−340 <span class=\"unit\">kJ mol-1</span></strong></div><p>반으로 나누는 것을 잊으면 −680이 나와요. 부클릿 값은 −349 <span class=\"unit\">kJ mol-1</span>이에요. 차이는 출처가 다른 자료를 합쳤기 때문이에요.</p>",
    },

    // ── r1-2-q053 · short · challenge · AHL · Reactivity 1.2.5 · 2 marks
    "r1-2-q053": {
      // EN: <p>Forming Mg<sup>2+</sup>(g) and O<sup>2−</sup>(g) from the elements needs about +3200 <span class="unit">kJ mol-1</span>, mostly for the second ionization energy of Mg and the second electron affinity of O. Use the Born–Haber cycle to explain why MgO still forms exothermically, and why "MgO" made of Mg<sup>+</sup> and O<sup>−</sup> ions does not exist.</p>
      stem: "<p>원소에서 Mg<sup>2+</sup>(g)와 O<sup>2−</sup>(g)를 만드는 데는 약 +3200 <span class=\"unit\">kJ mol-1</span>이 필요해요. 대부분은 Mg의 제2 이온화 에너지와 O의 제2 전자 친화도예요. 보른–하버 순환을 이용해, MgO가 그래도 발열로 생기는 이유와 Mg<sup>+</sup>와 O<sup>−</sup> 이온으로 이루어진 “MgO”가 존재하지 않는 이유를 설명하시오 (explain).</p>",
      hints: [
        // EN: Compare the energy put in to make the ions with the energy given out when they come together.
        "이온을 만드는 데 넣은 에너지와 이온이 모일 때 내놓는 에너지를 비교하세요.",
        // EN: How does the attraction between ions depend on their charges?
        "이온 사이의 인력은 전하에 따라 어떻게 달라질까요?",
      ],
      // EN: <p>This links Reactivity 1.2.5 to Structure 2.1: lattice enthalpy depends strongly on ionic charge. You are not expected to calculate the lattice enthalpy of the hypothetical compound.</p>
      solution: "<p>이 문제는 Reactivity 1.2.5와 Structure 2.1을 이어 줘요. 격자 엔탈피는 이온의 전하에 크게 좌우돼요. 가상의 화합물의 격자 엔탈피를 계산하라는 문제는 나오지 않아요.</p>",
      // EN: <p>The 2+ and 2− ions attract each other very strongly, so a very large amount of energy is released when the gaseous ions form the lattice (the reverse of the lattice enthalpy, −3791 kJ mol⁻¹). This is larger than the energy needed to make the ions, so ΔH<sub>f</sub> is negative. A lattice of Mg<sup>+</sup> and O<sup>−</sup> ions would save the second IE and second EA, but with only single charges its lattice enthalpy would be far smaller (roughly a quarter), so overall it would be much less stable than Mg<sup>2+</sup>O<sup>2−</sup>.</p>
      answer: "<p>2+ 이온과 2− 이온은 서로 매우 강하게 끌어당기므로, 기체 이온이 격자를 이룰 때 아주 많은 에너지가 방출돼요(격자 엔탈피의 반대, −3791 kJ mol⁻¹). 이것은 이온을 만드는 데 필요한 에너지보다 크므로 ΔH<sub>f</sub>는 음수예요. Mg<sup>+</sup>와 O<sup>−</sup> 이온으로 된 격자는 제2 IE와 제2 EA를 아낄 수 있지만, 전하가 1뿐이므로 격자 엔탈피가 훨씬 작아서(대략 4분의 1) 전체적으로 Mg<sup>2+</sup>O<sup>2−</sup>보다 훨씬 불안정해요.</p>",
      markscheme: [
        // EN: Energy released when the gaseous 2+ and 2− ions form the lattice (−ΔH<sub>latt</sub>, about 3800 kJ mol⁻¹) is greater than the energy needed to form the ions, so ΔH<sub>f</sub> is negative.
        "기체 2+ 이온과 2− 이온이 격자를 이룰 때 방출되는 에너지(−ΔH<sub>latt</sub>, 약 3800 kJ mol⁻¹)가 이온을 만드는 데 필요한 에너지보다 크므로 ΔH<sub>f</sub>는 음수이다.",
        // EN: With 1+ and 1− charges the lattice enthalpy would be much smaller (weaker attraction), which would not make up for it; so Mg<sup>2+</sup>O<sup>2−</sup> is the more stable compound.
        "전하가 1+와 1−이면 격자 엔탈피가 훨씬 작아서(인력이 약해서) 그 에너지를 보상하지 못한다. 그래서 Mg<sup>2+</sup>O<sup>2−</sup>가 더 안정한 화합물이다.",
      ],
    },

  }
});
