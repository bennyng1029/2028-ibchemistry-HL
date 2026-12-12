/* lab-organic — ko question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ko', 'lab-organic', {
  questions: {

    // ── lab-organic-q001 · mcq · foundation · SL · Reactivity 3.2.9 · 1 mark
    "lab-organic-q001": {
      // EN: <p>Four alcohols are each heated with acidified potassium dichromate(VI). In which case does the orange solution stay orange?</p>
      stem: "<p>알코올 네 가지를 각각 산성화한 다이크로뮴산 포타슘(VI)과 함께 가열해요. 어느 경우에 주황색 용액이 주황색 그대로 남을까요?</p>",
      options: [
        // EN: butan-1-ol
        "butan-1-ol",
        // EN: butan-2-ol
        "butan-2-ol",
        // EN: 2-methylpropan-1-ol
        "2-methylpropan-1-ol",
        // EN: 2-methylpropan-2-ol
        "2-methylpropan-2-ol",
      ],
      hints: [
        // EN: Count the carbon atoms bonded to the carbon that carries the OH group.
        "OH기가 붙은 탄소에 결합한 탄소 원자가 몇 개인지 세어 보세요.",
      ],
      // EN: <p>2-Methylpropan-2-ol, <span class="chem">(CH3)3COH</span>, is a tertiary alcohol: the C–OH carbon is bonded to three other carbons and has no hydrogen atom. Oxidation needs an H atom on that carbon, so there is no reaction and the solution stays orange.</p>
      solution: "<p>2-Methylpropan-2-ol, <span class=\"chem\">(CH3)3COH</span>은 3차 알코올이에요. C–OH 탄소가 다른 탄소 세 개와 결합해 있고 수소 원자가 없어요. 산화되려면 그 탄소에 H 원자가 있어야 하므로 반응이 일어나지 않고 용액은 주황색 그대로예요.</p>",
      misconception: {
        // EN (option A): Butan-1-ol is a primary alcohol. It has two hydrogen atoms on the C–OH carbon, so it is oxidized and the solution turns green.
        "0": "Butan-1-ol은 1차 알코올이에요. C–OH 탄소에 수소 원자가 두 개 있으므로 산화되고, 용액은 초록색으로 변해요.",
        // EN (option B): Butan-2-ol is a secondary alcohol. It has one hydrogen atom on the C–OH carbon, so it is oxidized to a ketone and the solution turns green.
        "1": "Butan-2-ol은 2차 알코올이에요. C–OH 탄소에 수소 원자가 하나 있으므로 케톤으로 산화되고, 용액은 초록색으로 변해요.",
        // EN (option C): Despite the branch, 2-methylpropan-1-ol is a primary alcohol: the C–OH carbon is bonded to only one other carbon. It is oxidized.
        "2": "가지가 있어도 2-methylpropan-1-ol은 1차 알코올이에요. C–OH 탄소가 다른 탄소 하나와만 결합해 있어요. 이 알코올은 산화돼요.",
      },
    },

    // ── lab-organic-q002 · mcq · foundation · SL · Reactivity 3.2.9 · 1 mark
    "lab-organic-q002": {
      // EN: <p>A student wants to make ethanal from ethanol using acidified potassium dichromate(VI). Which method is best?</p>
      stem: "<p>한 학생이 산성화한 다이크로뮴산 포타슘(VI)으로 ethanol에서 ethanal을 만들려고 해요. 어느 방법이 가장 좋을까요?</p>",
      options: [
        // EN: Heat under reflux with an excess of the oxidizing agent.
        "산화제를 과량으로 넣고 환류 가열한다.",
        // EN: Heat, and distil the ethanal off as it forms.
        "가열하면서 ethanal이 생기는 대로 증류해 낸다.",
        // EN: Heat in an open beaker so the ethanal can escape.
        "ethanal이 빠져나가도록 열린 비커에서 가열한다.",
        // EN: Heat under reflux for a short time, then let the mixture cool.
        "잠깐 환류 가열한 다음 혼합물을 식힌다.",
      ],
      hints: [
        // EN: Ethanal boils at about 20 °C; ethanol boils at about 78 °C. How can you use that?
        "Ethanal은 약 20 °C에서, ethanol은 약 78 °C에서 끓어요. 이 차이를 어떻게 이용할 수 있을까요?",
      ],
      // EN: <p>Ethanal has the lowest boiling point of the compounds present (it cannot hydrogen-bond to itself). If the apparatus is set up for <strong>distillation</strong>, the ethanal vapour leaves the flask as it forms, passes through the condenser and is collected in a receiver kept in ice, so it does not meet the oxidizing agent again.</p>
      solution: "<p>Ethanal은 들어 있는 물질 중 끓는점이 가장 낮아요(자기 자신끼리 수소 결합을 만들 수 없어요). 장치를 <strong>증류</strong>용으로 설치하면 ethanal 증기가 생기는 대로 플라스크를 떠나 냉각기를 지나 얼음에 담근 받는 용기에 모이므로, 산화제와 다시 만나지 않아요.</p>",
      misconception: {
        // EN (option A): Reflux returns the ethanal to the hot mixture, where excess oxidizing agent turns it into ethanoic acid.
        "0": "환류하면 ethanal이 뜨거운 혼합물로 되돌아가고, 과량의 산화제가 그것을 ethanoic acid로 바꿔요.",
        // EN (option C): Ethanal and ethanol are flammable and volatile: an open beaker is a fire risk and loses most of the product. The product must be condensed and collected.
        "2": "Ethanal과 ethanol은 불이 잘 붙고 휘발성이 커요. 열린 비커는 화재 위험이 있고 생성물 대부분을 잃어요. 생성물은 응축해서 모아야 해요.",
        // EN (option D): A short reflux gives a mixture of ethanal and ethanoic acid. It does not give a way of collecting the ethanal, which still sits in the flask with the oxidizing agent.
        "3": "짧게 환류하면 ethanal과 ethanoic acid의 혼합물이 돼요. 이 방법은 ethanal을 모으는 방법이 아니에요. ethanal은 여전히 산화제와 함께 플라스크 안에 있어요.",
      },
    },

    // ── lab-organic-q003 · mcq · foundation · SL · Reactivity 3.2.9 · 1 mark
    "lab-organic-q003": {
      // EN: <p>Ethanol is heated under reflux with an excess of acidified potassium dichromate(VI). What are the colour change and the final organic product?</p>
      stem: "<p>Ethanol을 과량의 산성화한 다이크로뮴산 포타슘(VI)과 함께 환류 가열해요. 색 변화와 최종 유기 생성물은 무엇일까요?</p>",
      options: [
        // EN: orange to green; ethanoic acid
        "주황색에서 초록색으로; ethanoic acid",
        // EN: green to orange; ethanal
        "초록색에서 주황색으로; ethanal",
        // EN: orange to colourless; ethanoic acid
        "주황색에서 무색으로; ethanoic acid",
        // EN: no colour change; ethanol
        "색 변화 없음; ethanol",
      ],
      hints: [
        // EN: Under reflux the aldehyde is not removed. What happens to it?
        "환류하면 알데하이드가 제거되지 않아요. 알데하이드는 어떻게 될까요?",
      ],
      // EN: <p>Ethanol is oxidized first to ethanal and then, because reflux keeps the ethanal in the flask, to ethanoic acid. The dichromate(VI) is reduced to chromium(III), so the mixture turns from orange to green.</p><div class="worked__math"><span class="chem">CH3CH2OH + 2[O] -> CH3COOH + H2O</span></div>
      solution: "<p>Ethanol은 먼저 ethanal로 산화되고, 환류하면 ethanal이 플라스크에 남아 있으므로 ethanoic acid까지 산화돼요. 다이크로뮴산(VI)은 크로뮴(III)으로 환원되므로 혼합물은 주황색에서 초록색으로 변해요.</p><div class=\"worked__math\"><span class=\"chem\">CH3CH2OH + 2[O] -> CH3COOH + H2O</span></div>",
      misconception: {
        // EN (option B): The colour change is in the opposite direction. Dichromate(VI) is orange; it is reduced to chromium(III), which is green. And reflux does not stop at ethanal.
        "1": "색 변화의 방향이 반대예요. 다이크로뮴산(VI)은 주황색이고, 환원되어 초록색인 크로뮴(III)이 돼요. 그리고 환류하면 ethanal에서 멈추지 않아요.",
        // EN (option C): Chromium(III) in solution is green, not colourless. (Orange to colourless is the bromine water test.) The product is correct.
        "2": "용액 속 크로뮴(III)은 무색이 아니라 초록색이에요. (주황색에서 무색으로 변하는 것은 브로민수 시험이에요.) 생성물은 맞아요.",
        // EN (option D): Ethanol is a primary alcohol, so it is oxidized. The orange dichromate(VI) is reduced and turns green.
        "3": "Ethanol은 1차 알코올이므로 산화돼요. 주황색 다이크로뮴산(VI)이 환원되어 초록색이 돼요.",
      },
    },

    // ── lab-organic-q004 · short · exam · SL · Reactivity 3.2.9 · 3 marks
    "lab-organic-q004": {
      // EN: <p>A class oxidizes ethanol with acidified potassium dichromate(VI) under reflux. Give <strong>three</strong> safety precautions, and say what each one prevents.</p>
      stem: "<p>어느 반에서 ethanol을 산성화한 다이크로뮴산 포타슘(VI)으로 환류 가열해 산화해요. 안전 수칙을 <strong>세 가지</strong> 쓰고, 각각이 무엇을 막는지 말하시오.</p>",
      hints: [
        // EN: Think about fire, boiling and the chemicals themselves.
        "불, 끓음, 그리고 화학 물질 자체를 생각해 보세요.",
      ],
      // EN: <p>Each precaution needs a named hazard. For example: granules, because without them the liquid can bump and throw hot acidic dichromate out; an electric mantle or water bath, because ethanol vapour is flammable; goggles and gloves, because acidified dichromate(VI) is corrosive and toxic.</p>
      solution: "<p>각 안전 수칙에는 위험 요소가 하나씩 있어야 해요. 예를 들어 끓임쪽은 없으면 액체가 갑자기 끓어올라 뜨거운 산성 다이크로뮴산 용액이 튈 수 있으므로 쓰고, 전기 맨틀이나 물 중탕은 ethanol 증기가 불이 잘 붙기 때문에 쓰며, 보안경과 장갑은 산성화한 다이크로뮴산(VI)이 부식성이고 독성이 있기 때문에 써요.</p>",
      // EN: <p>Add anti-bumping granules (prevents sudden boiling that throws out hot acid); heat with an electric mantle or a hot water bath, not a flame (ethanol vapour is flammable); never close the top of the condenser (prevents pressure build-up); wear goggles and gloves (dichromate(VI) is toxic and acidic); keep chromium waste in a labelled container.</p>
      answer: "<p>끓임쪽을 넣는다(뜨거운 산이 튀는 갑작스러운 끓어오름을 막는다). 불꽃이 아니라 전기 맨틀이나 뜨거운 물 중탕으로 가열한다(ethanol 증기는 불이 잘 붙는다). 냉각기 위쪽을 절대 막지 않는다(압력이 쌓이는 것을 막는다). 보안경과 장갑을 착용한다(다이크로뮴산(VI)은 독성이 있고 산성이다). 크로뮴 폐기물은 이름표를 붙인 용기에 모은다.</p>",
      markscheme: [
        // EN: Anti-bumping granules, to stop the liquid boiling suddenly and spraying out.
        "끓임쪽: 액체가 갑자기 끓어올라 튀는 것을 막기 위해.",
        // EN: No naked flame: use a heating mantle or water bath, because ethanol (and its vapour) is flammable.
        "불꽃 없음: ethanol(과 그 증기)은 불이 잘 붙으므로 가열 맨틀이나 물 중탕을 쓴다.",
        // EN: Any one of: apparatus open at the top (no pressure build-up); goggles and gloves (corrosive, toxic chromium(VI)); chromium waste kept separate; cold water in at the bottom of the condenser.
        "다음 중 하나: 장치의 위쪽이 열려 있음(압력이 쌓이지 않음), 보안경과 장갑(부식성이고 독성이 있는 크로뮴(VI)), 크로뮴 폐기물을 따로 모음, 냉각기 아래쪽으로 찬물을 넣음.",
      ],
    },

    // ── lab-organic-q005 · mcq · foundation · SL · Reactivity 3.4.5 · 1 mark
    "lab-organic-q005": {
      // EN: <p>Bromine water (2 cm<sup>3</sup>) is added to 2 cm<sup>3</sup> of an unknown hydrocarbon, and the tube is stoppered, shaken and kept in the dark. Which observation shows that the hydrocarbon is an alkene?</p>
      stem: "<p>알 수 없는 탄화수소 2 cm<sup>3</sup>에 브로민수(2 cm<sup>3</sup>)를 넣고, 시험관에 마개를 막아 흔든 뒤 어두운 곳에 둬요. 어느 관찰 결과가 이 탄화수소가 알켄임을 보여 줄까요?</p>",
      options: [
        // EN: The mixture stays orange.
        "혼합물이 주황색 그대로이다.",
        // EN: The upper layer is orange-brown and the lower layer is pale yellow.
        "위층은 주황빛 갈색이고 아래층은 옅은 노란색이다.",
        // EN: The mixture changes from orange to colourless.
        "혼합물이 주황색에서 무색으로 변한다.",
        // EN: The mixture turns from orange to green.
        "혼합물이 주황색에서 초록색으로 변한다.",
      ],
      hints: [
        // EN: Bromine adds across the C=C bond, so the bromine is used up.
        "브로민은 C=C 결합에 첨가되므로 브로민이 소모돼요.",
      ],
      // EN: <p>An alkene reacts with bromine by electrophilic addition, so the bromine is used up and the mixture goes from <strong>orange to colourless</strong> (not just “clear”). An alkane does not react in the dark, so the bromine stays and the organic layer becomes orange-brown.</p>
      solution: "<p>알켄은 브로민과 친전자 첨가 반응을 하므로 브로민이 소모되어 혼합물이 <strong>주황색에서 무색으로</strong> 변해요(단지 “맑아졌다”가 아니에요). 알케인은 어두운 곳에서 반응하지 않으므로 브로민이 그대로 남고 유기층이 주황빛 갈색이 돼요.</p>",
      misconception: {
        // EN (option A): If nothing happens the hydrocarbon is saturated (or the tube was not shaken). An alkene uses up the bromine.
        "0": "아무 일도 일어나지 않으면 그 탄화수소는 포화 탄화수소예요(또는 시험관을 흔들지 않았어요). 알켄은 브로민을 소모해요.",
        // EN (option B): This is what an alkane does: the bromine is not used up but dissolves in the organic layer, which is on top because it is less dense than water.
        "1": "이것은 알케인의 결과예요. 브로민은 소모되지 않고 유기층에 녹으며, 유기층은 물보다 밀도가 작아서 위에 있어요.",
        // EN (option D): Orange to green is the dichromate(VI) test for oxidizable alcohols. Bromine water has no green product here.
        "3": "주황색에서 초록색으로의 변화는 산화될 수 있는 알코올에 대한 다이크로뮴산(VI) 시험이에요. 브로민수에는 여기서 초록색 생성물이 없어요.",
      },
    },

    // ── lab-organic-q006 · short · exam · SL · Reactivity 3.4.5 · 3 marks
    "lab-organic-q006": {
      // EN: <p>A student tests cyclohexane with bromine water. In the dark the upper layer turns orange-brown and the lower layer is pale yellow after shaking. When the tube is left in strong sunlight, the colour fades slowly and misty fumes form.</p><p>(a) Explain why the colour does not fade in the dark. (b) Explain what happens in sunlight. (c) State one change to the method so that the test gives a clear result.</p>
      stem: "<p>한 학생이 cyclohexane을 브로민수로 시험해요. 어두운 곳에서는 흔든 뒤 위층이 주황빛 갈색이 되고 아래층은 옅은 노란색이에요. 시험관을 강한 햇빛에 두면 색이 천천히 옅어지고 하얀 연기가 생겨요.</p><p>(a) 어두운 곳에서 색이 옅어지지 않는 이유를 설명하시오. (b) 햇빛에서 일어나는 일을 설명하시오. (c) 시험이 분명한 결과를 주도록 방법을 한 가지 바꿔 말하시오.</p>",
      hints: [
        // EN: Compare the electron density in a C=C bond with that in a C–C bond. What does light do to the Br–Br bond?
        "C=C 결합과 C–C 결합의 전자 밀도를 비교해 보세요. 빛은 Br–Br 결합에 어떤 작용을 할까요?",
      ],
      // EN: <p>(a) A saturated hydrocarbon has no region of high electron density, so bromine does not react by addition. (b) Light breaks the Br–Br bond homolytically into radicals, which start a slow radical substitution (Reactivity 3.3): <span class="chem">C6H12 + Br2 -> C6H11Br + HBr</span>. The HBr gives misty fumes in moist air. (c) The test is done in the dark so that only an alkene gives a positive result.</p>
      solution: "<p>(a) 포화 탄화수소에는 전자 밀도가 높은 부분이 없으므로 브로민이 첨가 반응을 하지 않는다. (b) 빛이 Br–Br 결합을 균일 분해해 라디칼이 되고, 이것이 느린 라디칼 치환 반응(Reactivity 3.3)을 일으킨다: <span class=\"chem\">C6H12 + Br2 -> C6H11Br + HBr</span>. HBr은 습한 공기 중에서 흰 연기를 만든다. (c) 알켄만 양성 결과를 주도록 시험을 어두운 곳에서 한다.</p>",
      // EN: <p>(a) Cyclohexane has no C=C bond, so bromine does not add to it. The bromine only dissolves in the organic layer. (b) In light, a slow radical substitution forms bromocyclohexane and hydrogen bromide (misty fumes). (c) Keep the tube in the dark, or compare it with a control.</p>
      answer: "<p>(a) Cyclohexane에는 C=C 결합이 없으므로 브로민이 첨가되지 않는다. 브로민은 유기층에 녹기만 한다. (b) 빛에서는 느린 라디칼 치환 반응으로 bromocyclohexane과 브로민화 수소(흰 연기)가 생긴다. (c) 시험관을 어두운 곳에 두거나, 대조군과 비교한다.</p>",
      markscheme: [
        // EN: Cyclohexane is saturated: no C=C bond, so no addition reaction (bromine is just more soluble in the organic layer).
        "Cyclohexane은 포화 탄화수소이다: C=C 결합이 없으므로 첨가 반응이 일어나지 않는다(브로민은 유기층에 더 잘 녹을 뿐이다).",
        // EN: In sunlight, radical substitution occurs, making a bromoalkane and HBr (misty fumes).
        "햇빛에서는 라디칼 치환 반응이 일어나 브로모알케인과 HBr(흰 연기)이 생긴다.",
        // EN: Do the test in the dark (or in dim light).
        "시험을 어두운 곳(또는 어스름한 빛)에서 한다.",
      ],
    },

    // ── lab-organic-q007 · numeric · exam · SL · Reactivity 2.1.4 · 2 marks
    "lab-organic-q007": {
      // EN: <p>A student reacts 6.0 cm<sup>3</sup> of ethanol (density 0.789 g cm<sup>−3</sup>) with 4.0 cm<sup>3</sup> of glacial ethanoic acid (density 1.05 g cm<sup>−3</sup>) and a few drops of concentrated sulfuric acid. After reflux and purification, 3.15 g of ethyl ethanoate is obtained. <i>M</i>: ethanol 46.07, ethanoic acid 60.05, ethyl ethanoate 88.11 g mol<sup>−1</sup>.</p><p>Calculate the percentage yield.</p>
      stem: "<p>한 학생이 ethanol 6.0 cm<sup>3</sup>(밀도 0.789 g cm<sup>−3</sup>)와 빙초산 4.0 cm<sup>3</sup>(밀도 1.05 g cm<sup>−3</sup>), 진한 황산 몇 방울을 반응시켜요. 환류하고 정제한 뒤 ethyl ethanoate 3.15 g을 얻어요. <i>M</i>: ethanol 46.07, ethanoic acid 60.05, ethyl ethanoate 88.11 g mol<sup>−1</sup>.</p><p>수득률을 계산하시오.</p>",
      hints: [
        // EN: Find <i>n</i> of each reagent from volume × density ÷ molar mass, and decide which is limiting.
        "부피 × 밀도 ÷ 몰 질량으로 각 시약의 <i>n</i>을 구하고, 어느 쪽이 한계 반응물인지 정하세요.",
        // EN: The acid is limiting: 0.0699 mol. The theoretical yield is 0.0699 × 88.11.
        "산이 한계 반응물이에요: 0.0699 mol. 이론적 수득량은 0.0699 × 88.11이에요.",
      ],
      // EN: <div class="worked__math"><i>n</i>(ethanol) = 6.0 × 0.789 ÷ 46.07 = 0.1028 mol</div><div class="worked__math"><i>n</i>(acid) = 4.0 × 1.05 ÷ 60.05 = 0.06994 mol (limiting)</div><div class="worked__math">theoretical mass = 0.06994 × 88.11 = 6.16 g</div><div class="worked__math">% yield = 3.15 ÷ 6.16 × 100 = 51.1 %</div><p>The acid is limiting because its amount (0.0699 mol) is smaller than that of ethanol (0.103 mol). Always compare amounts in mol, not volumes.</p>
      solution: "<div class=\"worked__math\"><i>n</i>(ethanol) = 6.0 × 0.789 ÷ 46.07 = 0.1028 mol</div><div class=\"worked__math\"><i>n</i>(acid) = 4.0 × 1.05 ÷ 60.05 = 0.06994 mol (한계 반응물)</div><div class=\"worked__math\">이론적 질량 = 0.06994 × 88.11 = 6.16 g</div><div class=\"worked__math\">수득률 = 3.15 ÷ 6.16 × 100 = 51.1 %</div><p>산의 양(0.0699 mol)이 ethanol의 양(0.103 mol)보다 적으므로 산이 한계 반응물이에요. 항상 부피가 아니라 mol 단위의 양을 비교하세요.</p>",
    },

    // ── lab-organic-q008 · numeric · exam · SL · Tool 3 · 2 marks
    "lab-organic-q008": {
      // EN: <p>A student finds the mass of ester by difference. The empty flask is 49.59 g and the flask with the product is 52.34 g. The balance reads to ±0.01 g.</p><p>Calculate the percentage uncertainty in the mass of the product.</p>
      stem: "<p>한 학생이 에스터의 질량을 차이로 구해요. 빈 플라스크는 49.59 g이고 생성물이 든 플라스크는 52.34 g이에요. 저울은 ±0.01 g까지 읽어요.</p><p>생성물의 질량의 백분율 불확도를 계산하시오.</p>",
      hints: [
        // EN: The mass is a difference of two readings: add their absolute uncertainties.
        "질량은 두 눈금의 차이예요. 절대 불확도를 더하세요.",
        // EN: Mass = 2.75 g, uncertainty = ±0.02 g.
        "질량 = 2.75 g, 불확도 = ±0.02 g.",
      ],
      // EN: <div class="worked__math">mass = 52.34 − 49.59 = 2.75 g</div><div class="worked__math">absolute uncertainty = 0.01 + 0.01 = ±0.02 g</div><div class="worked__math">% uncertainty = 0.02 ÷ 2.75 × 100 = 0.73 %</div><p>A common slip is to use ±0.01 g, which gives 0.36 %. Both readings carry an uncertainty, and they add.</p>
      solution: "<div class=\"worked__math\">질량 = 52.34 − 49.59 = 2.75 g</div><div class=\"worked__math\">절대 불확도 = 0.01 + 0.01 = ±0.02 g</div><div class=\"worked__math\">백분율 불확도 = 0.02 ÷ 2.75 × 100 = 0.73 %</div><p>흔한 실수는 ±0.01 g을 쓰는 것이고, 그러면 0.36 %가 나와요. 두 눈금 모두 불확도가 있고, 그 값을 더해야 해요.</p>",
    },

    // ── lab-organic-q009 · mcq · foundation · SL · Reactivity 2.3.4 · 1 mark
    "lab-organic-q009": {
      // EN: <p>Ethanol reacts with ethanoic acid to form ethyl ethanoate and water, with a concentrated sulfuric acid catalyst. The reaction is reversible. A student uses 5.0 cm<sup>3</sup> of ethanol with 5.0 cm<sup>3</sup> of ethanoic acid. Which change would <strong>increase</strong> the equilibrium yield?</p>
      stem: "<p>Ethanol이 ethanoic acid와 반응해 ethyl ethanoate와 물이 생기고, 진한 황산이 촉매예요. 이 반응은 가역 반응이에요. 한 학생이 ethanol 5.0 cm<sup>3</sup>와 ethanoic acid 5.0 cm<sup>3</sup>를 써요. 어느 변화가 평형에서의 수득량을 <strong>늘릴</strong>까요?</p>",
      options: [
        // EN: Use 10.0 cm³ of ethanoic acid with 5.0 cm³ of ethanol.
        "Ethanol 5.0 cm³에 ethanoic acid 10.0 cm³를 쓴다.",
        // EN: Use more catalyst.
        "촉매를 더 많이 쓴다.",
        // EN: Reflux for twice as long once equilibrium is reached.
        "평형에 도달한 뒤 두 배 더 오래 환류한다.",
        // EN: Add water to the mixture.
        "혼합물에 물을 넣는다.",
      ],
      hints: [
        // EN: Use Le Châtelier’s principle: which change makes the reaction to the right more favourable?
        "르샤틀리에 원리를 써 보세요. 어떤 변화가 오른쪽으로의 반응을 더 유리하게 할까요?",
      ],
      // EN: <p>An excess of one reactant shifts the equilibrium to the right, giving more ester per mole of the other (limiting) reactant. A catalyst does not change the position of equilibrium, extra time makes no difference once equilibrium has been reached, and added water shifts the equilibrium to the left.</p>
      solution: "<p>한 반응물을 과량으로 쓰면 평형이 오른쪽으로 이동해, 다른(한계) 반응물 1 mol당 더 많은 에스터가 생겨요. 촉매는 평형의 위치를 바꾸지 않고, 평형에 도달한 뒤에는 시간을 늘려도 달라지지 않으며, 물을 넣으면 평형이 왼쪽으로 이동해요.</p>",
      misconception: {
        // EN (option B): A catalyst speeds up the approach to equilibrium but does not change the position of equilibrium or the yield at equilibrium.
        "1": "촉매는 평형에 도달하는 속도를 높이지만, 평형의 위치나 평형에서의 수득량을 바꾸지 않아요.",
        // EN (option C): Once equilibrium is reached, the composition no longer changes, so more time does not increase the yield.
        "2": "평형에 도달한 뒤에는 조성이 더 이상 변하지 않으므로 시간을 늘려도 수득량이 늘지 않아요.",
        // EN (option D): Water is a product. Adding it shifts the equilibrium to the left and lowers the yield of ester.
        "3": "물은 생성물이에요. 물을 넣으면 평형이 왼쪽으로 이동해 에스터의 수득량이 줄어요.",
      },
    },

    // ── lab-organic-q010 · mcq · exam · SL · Reactivity 2.1.4 · 1 mark
    "lab-organic-q010": {
      // EN: <p>A student prepares ethyl ethanoate. The crude product is not washed with sodium hydrogencarbonate solution, and is only dried and distilled. The percentage yield is calculated as 103 %. What is the most likely explanation?</p>
      stem: "<p>한 학생이 ethyl ethanoate를 만들어요. 조생성물을 탄산수소 나트륨 용액으로 씻지 않고, 건조와 증류만 해요. 계산한 수득률이 103 %예요. 가장 가능성이 높은 설명은 무엇일까요?</p>",
      options: [
        // EN: The reaction made more ester than the equation allows.
        "반응이 반응식에서 허용하는 것보다 더 많은 에스터를 만들었다.",
        // EN: The balance had a negative systematic error.
        "저울에 음의 계통 오차가 있었다.",
        // EN: The ester was decomposed during distillation.
        "증류하는 동안 에스터가 분해되었다.",
        // EN: The product still contains ethanol and other impurities that add to its mass.
        "생성물에 ethanol과 다른 불순물이 남아 있어 질량이 늘어났다.",
      ],
      hints: [
        // EN: What does washing remove that distillation alone does not?
        "증류만으로는 없앨 수 없지만 씻으면 없어지는 것은 무엇일까요?",
      ],
      // EN: <p>Ethanol boils at about 78 °C and the ester at about 77 °C, so distillation cannot separate them. Without a wash, ethanol (and some water) distils over with the ester, and their mass is counted as ester, which makes the yield look too high. The yield cannot exceed 100 %; a value above it signals an impure or wet product.</p>
      solution: "<p>Ethanol은 약 78 °C에서, 에스터는 약 77 °C에서 끓으므로 증류로는 둘을 분리할 수 없어요. 씻지 않으면 ethanol(과 약간의 물)이 에스터와 함께 증류되어 나오고, 그 질량이 에스터로 계산되어 수득률이 너무 높아 보여요. 수득률은 100 %를 넘을 수 없어요. 그보다 큰 값은 생성물이 불순하거나 물기가 있다는 신호예요.</p>",
      misconception: {
        // EN (option A): The equation sets the maximum. A reaction cannot make more product than the limiting reagent allows; a yield above 100 % means the product is not pure.
        "0": "반응식이 최댓값을 정해요. 반응은 한계 반응물이 허용하는 양보다 더 많은 생성물을 만들 수 없어요. 수득률이 100 %를 넘는다는 것은 생성물이 순수하지 않다는 뜻이에요.",
        // EN (option B): A balance that reads low would give a smaller mass and a lower yield. Also, two readings are subtracted, so a constant offset cancels out.
        "1": "눈금이 낮게 읽히는 저울이라면 질량이 더 작고 수득률도 더 낮아요. 또 두 눈금을 빼므로 일정한 어긋남은 서로 상쇄돼요.",
        // EN (option C): Decomposition would reduce the mass of ester and the yield would be lower.
        "2": "분해되었다면 에스터의 질량이 줄고 수득률은 더 낮아졌을 거예요.",
      },
    },

    // ── lab-organic-q011 · order · exam · SL · Tool 1 · 2 marks
    "lab-organic-q011": {
      // EN: <p>Put the steps for purifying the crude ethyl ethanoate after reflux in the correct order.</p>
      stem: "<p>환류한 뒤 ethyl ethanoate 조생성물을 정제하는 단계를 올바른 순서로 놓으시오.</p>",
      options: [
        // EN: Cool the mixture and pour it into a separating funnel.
        "혼합물을 식혀 분별 깔때기에 붓는다.",
        // EN: Wash with sodium hydrogencarbonate solution, releasing the pressure, and run off the lower layer.
        "탄산수소 나트륨 용액으로 씻으며 압력을 빼 주고, 아래층을 빼낸다.",
        // EN: Dry the upper layer with anhydrous sodium sulfate.
        "위층을 무수 황산 나트륨으로 건조한다.",
        // EN: Decant the liquid into a dry flask with granules.
        "액체를 끓임쪽이 든 마른 플라스크에 따라낸다.",
        // EN: Distil and collect the liquid that boils close to 77 °C.
        "증류하여 77 °C 가까이에서 끓는 액체를 모은다.",
      ],
      hints: [
        // EN: Remove the acids and ethanol first, water next, and finish with a distillation.
        "산과 ethanol을 먼저 없애고, 그다음 물을 없애고, 마지막에 증류해요.",
      ],
      // EN: <p>Cool, separate and wash first (the hydrogencarbonate neutralizes the acids and the water layer takes most of the ethanol). Then dry (the drying agent removes water). Then decant away from the solid and distil, so that the ester is separated from the last traces of non-volatile material.</p>
      solution: "<p>먼저 식히고, 분리하고, 씻어요(탄산수소염은 산을 중화하고, 물층이 ethanol 대부분을 가져가요). 그다음 건조해요(건조제가 물을 없애요). 그다음 고체에서 따라내어 증류하면, 에스터가 휘발하지 않는 마지막 잔류물에서 분리돼요.</p>",
    },

    // ── lab-organic-q012 · mcq · exam · AHL · Reactivity 3.4.11 · 1 mark
    "lab-organic-q012": {
      // EN: <p>Ethene reacts with bromine by electrophilic addition. Which statement about the mechanism is correct?</p>
      stem: "<p>Ethene이 브로민과 친전자 첨가 반응을 해요. 이 메커니즘에 대한 설명 중 옳은 것은 무엇일까요?</p>",
      options: [
        // EN: A bromine radical attacks the C=C bond and a free radical chain forms.
        "브로민 라디칼이 C=C 결합을 공격하고, 라디칼 연쇄 반응이 일어난다.",
        // EN: The C=C bond acts as a nucleophile, and a carbocation intermediate forms.
        "C=C 결합이 친핵체로 작용하고, 탄소 양이온 중간체가 생긴다.",
        // EN: A bromide ion attacks first, and the double bond then breaks.
        "브로마이드 이온이 먼저 공격하고, 그다음 이중 결합이 끊어진다.",
        // EN: The reaction is a single step with no intermediate, like SN2.
        "SN2처럼 중간체 없이 한 단계로 일어나는 반응이다.",
      ],
      hints: [
        // EN: What is the nucleophile in this reaction, and what is the electrophile?
        "이 반응에서 친핵체는 무엇이고 친전자체는 무엇일까요?",
      ],
      // EN: <p>The π electrons of C=C induce a dipole in Br<sub>2</sub>. The nearer Br is δ+, so the alkene acts as a nucleophile, using its π electrons to form a bond to this Br while the Br–Br bond breaks heterolytically. This gives a carbocation and Br<sup>−</sup>. In step 2 the bromide ion uses a lone pair to attack the carbocation, giving <span class="chem">CH2BrCH2Br</span>.</p>
      solution: "<p>C=C의 π 전자가 Br<sub>2</sub>에 쌍극자를 유발해요. 가까운 Br이 δ+이므로, 알켄이 친핵체로 작용해 π 전자로 이 Br과 결합을 만들고 Br–Br 결합은 불균일 분해로 끊어져요. 그 결과 탄소 양이온과 Br<sup>−</sup>가 생겨요. 2단계에서 브로마이드 이온이 비공유 전자쌍으로 탄소 양이온을 공격해 <span class=\"chem\">CH2BrCH2Br</span>이 생겨요.</p>",
      misconception: {
        // EN (option A): A radical mechanism needs light or heat to make radicals by homolytic fission. In the dark bromine reacts with an alkene by heterolytic fission, via a polarized Br–Br bond.
        "0": "라디칼 메커니즘에서는 균일 분해로 라디칼을 만들기 위해 빛이나 열이 필요해요. 어두운 곳에서 브로민은 분극된 Br–Br 결합을 통한 불균일 분해로 알켄과 반응해요.",
        // EN (option C): The C=C bond is electron-rich and repels anions. The alkene attacks first, using its π electrons, and the bromide attacks the intermediate second.
        "2": "C=C 결합은 전자가 풍부해서 음이온을 밀어내요. 알켄이 π 전자로 먼저 공격하고, 브로마이드가 중간체를 두 번째로 공격해요.",
        // EN (option D): The mechanism has two steps, with a carbocation intermediate (the slow step is the first one).
        "3": "이 메커니즘은 탄소 양이온 중간체를 거치는 두 단계예요(느린 단계는 첫 번째 단계예요).",
      },
    },

    // ── lab-organic-q013 · short · challenge · AHL · Reactivity 3.4.11 · 4 marks
    "lab-organic-q013": {
      // EN: <p>Explain, with reference to the mechanism, why ethene decolourizes bromine water but ethane does not, in the dark. Include the role of the π bond and what happens to the Br–Br bond.</p>
      stem: "<p>메커니즘을 바탕으로, 어두운 곳에서 ethene은 브로민수를 탈색시키지만 ethane은 탈색시키지 않는 이유를 설명하시오. π 결합의 역할과 Br–Br 결합에 일어나는 일을 포함하시오.</p>",
      hints: [
        // EN: Describe what induces the dipole. Then describe each of the two steps in order.
        "무엇이 쌍극자를 유발하는지 설명하세요. 그다음 두 단계를 순서대로 설명하세요.",
      ],
      // EN: <p>See the model answer: four points are awarded for the induced dipole, the nucleophilic attack by the π bond, the carbocation and bromide ion, and the lack of reaction in an alkane because it has no electron-rich region.</p>
      solution: "<p>모범 답안을 보세요. 유발 쌍극자, π 결합의 친핵성 공격, 탄소 양이온과 브로마이드 이온, 그리고 전자가 풍부한 부분이 없어서 알케인은 반응하지 않는다는 점에 각각 점수를 줘서 모두 4점이에요.</p>",
      // EN: <p>Ethene has a region of high electron density (π bond). It repels the electrons in Br–Br, which induces a dipole: the nearer Br is δ+. The π electrons form a bond to the δ+ Br (nucleophilic attack by the alkene) while the Br–Br bond breaks heterolytically, giving Br<sup>−</sup> and a carbocation. Br<sup>−</sup> attacks the carbocation to give 1,2-dibromoethane. Ethane has no π bond and no region of high electron density, so Br<sub>2</sub> is not polarized and no reaction occurs in the dark.</p>
      answer: "<p>Ethene에는 전자 밀도가 높은 부분(π 결합)이 있다. 이것이 Br–Br의 전자를 밀어내어 쌍극자를 유발하고, 가까운 Br이 δ+가 된다. π 전자가 δ+ Br과 결합을 만들고(알켄의 친핵성 공격) 동시에 Br–Br 결합이 불균일 분해로 끊어져 Br<sup>−</sup>와 탄소 양이온이 생긴다. Br<sup>−</sup>가 탄소 양이온을 공격해 1,2-dibromoethane이 된다. Ethane에는 π 결합도, 전자 밀도가 높은 부분도 없으므로 Br<sub>2</sub>가 분극되지 않고, 어두운 곳에서는 반응이 일어나지 않는다.</p>",
      markscheme: [
        // EN: The C=C bond has a high electron density (π electrons) that repels the Br–Br bond electrons, inducing a dipole in Br<sub>2</sub>.
        "C=C 결합은 전자 밀도가 높고(π 전자) Br–Br 결합의 전자를 밀어내어, Br<sub>2</sub>에 쌍극자를 유발한다.",
        // EN: The π electrons attack the δ+ bromine atom (the alkene is the nucleophile, bromine the electrophile).
        "π 전자가 δ+ 브로민 원자를 공격한다(알켄이 친핵체이고 브로민이 친전자체이다).",
        // EN: The Br–Br bond breaks heterolytically, giving a carbocation intermediate and a bromide ion, which then attacks the carbocation (product 1,2-dibromoethane).
        "Br–Br 결합이 불균일 분해로 끊어져 탄소 양이온 중간체와 브로마이드 이온이 생기고, 브로마이드 이온이 탄소 양이온을 공격한다(생성물은 1,2-dibromoethane).",
        // EN: Ethane has only σ bonds and no region of high electron density, so Br<sub>2</sub> is not polarized and it does not react in the dark.
        "Ethane에는 σ 결합만 있고 전자 밀도가 높은 부분이 없으므로 Br<sub>2</sub>가 분극되지 않고, 어두운 곳에서 반응하지 않는다.",
      ],
    },

    // ── lab-organic-q014 · numeric · challenge · AHL · Reactivity 2.3.6 · 3 marks
    "lab-organic-q014": {
      // EN: <p>For <span class="chem">CH3CH2OH + CH3COOH &lt;=&gt; CH3COOCH2CH3 + H2O</span>, the equilibrium constant is about 4 (a textbook value, with no units). A mixture of 0.200 mol of ethanol and 0.400 mol of ethanoic acid reaches equilibrium. All species are in the same solution, so the volume cancels from <i>K</i><sub>c</sub>.</p><p>Calculate the mass of ethyl ethanoate at equilibrium (<i>M</i> = 88.11 g mol<sup>−1</sup>).</p>
      stem: "<p><span class=\"chem\">CH3CH2OH + CH3COOH &lt;=&gt; CH3COOCH2CH3 + H2O</span>에서 평형 상수는 약 4예요(교과서 값, 단위 없음). Ethanol 0.200 mol과 ethanoic acid 0.400 mol의 혼합물이 평형에 도달해요. 모든 화학종이 같은 용액에 있으므로 부피는 <i>K</i><sub>c</sub>에서 약분돼요.</p><p>평형에서 ethyl ethanoate의 질량을 계산하시오(<i>M</i> = 88.11 g mol<sup>−1</sup>).</p>",
      hints: [
        // EN: Let <i>x</i> mol of ester form. Then <i>K</i> = <i>x</i><sup>2</sup> ÷ ((0.200 − <i>x</i>)(0.400 − <i>x</i>)).
        "에스터가 <i>x</i> mol 생긴다고 해 보세요. 그러면 <i>K</i> = <i>x</i><sup>2</sup> ÷ ((0.200 − <i>x</i>)(0.400 − <i>x</i>))예요.",
        // EN: This gives 3<i>x</i><sup>2</sup> − 2.4<i>x</i> + 0.32 = 0. Solve the quadratic and take the root below 0.200.
        "정리하면 3<i>x</i><sup>2</sup> − 2.4<i>x</i> + 0.32 = 0이에요. 이차 방정식을 풀고 0.200보다 작은 근을 택하세요.",
      ],
      // EN: <div class="worked__math">4 = <i>x</i><sup>2</sup> ÷ ((0.200 − <i>x</i>)(0.400 − <i>x</i>))</div><div class="worked__math">3<i>x</i><sup>2</sup> − 2.4<i>x</i> + 0.32 = 0</div><div class="worked__math"><i>x</i> = (2.4 − √(5.76 − 3.84)) ÷ 6 = 0.169 mol (the other root, 0.631 mol, is more than 0.200 mol)</div><div class="worked__math">mass = 0.169 × 88.11 = 14.9 g</div><p>The ethanol is 84.5 % converted, compared with 66.7 % with equal amounts of each reactant: the excess of ethanoic acid pushes the equilibrium to the right.</p>
      solution: "<div class=\"worked__math\">4 = <i>x</i><sup>2</sup> ÷ ((0.200 − <i>x</i>)(0.400 − <i>x</i>))</div><div class=\"worked__math\">3<i>x</i><sup>2</sup> − 2.4<i>x</i> + 0.32 = 0</div><div class=\"worked__math\"><i>x</i> = (2.4 − √(5.76 − 3.84)) ÷ 6 = 0.169 mol (다른 근 0.631 mol은 0.200 mol보다 크다)</div><div class=\"worked__math\">질량 = 0.169 × 88.11 = 14.9 g</div><p>Ethanol의 84.5 %가 전환돼요. 두 반응물을 같은 양씩 쓴 경우의 66.7 %와 비교해 보세요. 과량의 ethanoic acid가 평형을 오른쪽으로 밀어요.</p>",
    },

  }
});
