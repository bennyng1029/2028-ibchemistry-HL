/* lab-redox-titration — ko question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ko', 'lab-redox-titration', {
  questions: {

    // ── lab-redox-titration-q001 · mcq · foundation · SL · Reactivity 3.2.2 · 1 mark
    "lab-redox-titration-q001": {
      // EN: <p>Iron(II) ions are titrated with acidified potassium manganate(VII) from a burette. No indicator is added to the flask. Which statement explains why the end point can still be seen?</p>
      stem: "<p>철(II) 이온을 산성화한 망가니즈산(VII) 칼륨으로 뷰렛에서 적정해요. 플라스크에는 지시약을 넣지 않아요. 그래도 종말점을 볼 수 있는 이유를 설명하는 것은 어느 것인가요?</p>",
      options: [
        // EN: Iron(II) ions change from green to yellow when they are oxidized, and this shows the end point.
        "철(II) 이온은 산화될 때 초록색에서 노란색으로 변하고, 이것이 종말점을 알려 줘요.",
        // EN: Manganate(VII) ions are purple and the product, <span class="chem">Mn^2+</span>, is almost colourless, so the first excess drop gives a pink colour that stays.
        "망가니즈산(VII) 이온은 보라색이고 생성물 <span class=\"chem\">Mn^2+</span>는 거의 무색이므로, 처음으로 넘친 한 방울이 사라지지 않는 분홍색을 만들어요.",
        // EN: Sulfuric acid changes colour when all the iron(II) has been used up.
        "철(II)가 모두 쓰이면 황산이 색이 변해요.",
        // EN: Manganese(II) ions are purple, so the solution slowly becomes purple as the titration goes on.
        "망가니즈(II) 이온은 보라색이므로, 적정이 진행될수록 용액이 서서히 보라색이 돼요.",
      ],
      hints: [
        // EN: Which ion is deeply coloured, the reactant or the product?
        "진하게 색이 있는 이온은 반응물과 생성물 중 어느 쪽일까요?",
      ],
      // EN: <p>Each drop of purple <span class="chem">MnO4-</span> is reduced to almost colourless <span class="chem">Mn^2+</span> while iron(II) remains. When the iron(II) has all reacted, the next drop is not decolourized, so the solution turns faint pink. The titration is self-indicating.</p>
      solution: "<p>철(II)가 남아 있는 동안에는 보라색 <span class=\"chem\">MnO4-</span> 한 방울이 환원되어 거의 무색인 <span class=\"chem\">Mn^2+</span>가 돼요. 철(II)가 모두 반응하고 나면 다음 한 방울은 탈색되지 않아서 용액이 옅은 분홍색이 돼요. 이 적정은 자기 지시 적정이에요.</p>",
      misconception: {
        // EN (option A): The colour change of the iron ions is gradual and weak. It cannot be used to find the end point. The sharp change comes from the manganate(VII).
        "0": "철 이온의 색 변화는 서서히 일어나고 약해서 종말점을 찾는 데 쓸 수 없어요. 뚜렷한 변화는 망가니즈산(VII)에서 나와요.",
        // EN (option C): Sulfuric acid is in excess and does not react with the iron(II) or the manganate(VII). It does not change colour in this titration.
        "2": "황산은 과량이고 철(II)나 망가니즈산(VII)와 반응하지 않아요. 이 적정에서 황산은 색이 변하지 않아요.",
        // EN (option D): The <span class="chem">Mn^2+</span> ion is almost colourless. The purple colour belongs to the <span class="chem">MnO4-</span> ion, which is used up while iron(II) is still present.
        "3": "<span class=\"chem\">Mn^2+</span> 이온은 거의 무색이에요. 보라색은 <span class=\"chem\">MnO4-</span> 이온의 색이고, 이 이온은 철(II)가 아직 있는 동안 소모돼요.",
      },
    },

    // ── lab-redox-titration-q002 · mcq · foundation · SL · Reactivity 3.2.2 · 1 mark
    "lab-redox-titration-q002": {
      // EN: <p>Which is the half-equation for the reduction of manganate(VII) ions in acidic solution?</p>
      stem: "<p>산성 용액에서 망가니즈산(VII) 이온이 환원되는 반쪽 반응식은 어느 것인가요?</p>",
      options: [
        // EN: <span class="chem">MnO4- + 8H+ -> Mn^2+ + 4H2O</span>
        "<span class=\"chem\">MnO4- + 8H+ -> Mn^2+ + 4H2O</span>",
        // EN: <span class="chem">MnO4- + 8H+ + 3e- -> Mn^2+ + 4H2O</span>
        "<span class=\"chem\">MnO4- + 8H+ + 3e- -> Mn^2+ + 4H2O</span>",
        // EN: <span class="chem">MnO4- + 8H+ + 5e- -> Mn^2+ + 4H2O</span>
        "<span class=\"chem\">MnO4- + 8H+ + 5e- -> Mn^2+ + 4H2O</span>",
        // EN: <span class="chem">Mn^2+ + 4H2O -> MnO4- + 8H+ + 5e-</span>
        "<span class=\"chem\">Mn^2+ + 4H2O -> MnO4- + 8H+ + 5e-</span>",
      ],
      hints: [
        // EN: Balance O with water, H with H⁺, then charge with electrons.
        "O는 물로, H는 H⁺로, 전하는 전자로 맞춰요.",
        // EN: Mn changes oxidation state from +7 to +2.
        "Mn의 산화수는 +7에서 +2로 변해요.",
      ],
      // EN: <p>Balance O with 4 <span class="chem">H2O</span>, then H with 8 <span class="chem">H+</span>. The charge on the left is −1 + 8 = +7 and on the right +2, so add 5 electrons to the left.</p><div class="worked__math"><span class="chem">MnO4- + 8H+ + 5e- -> Mn^2+ + 4H2O</span></div><p>The 5 electrons match the change in oxidation state of manganese from +7 to +2.</p>
      solution: "<p>O는 4 <span class=\"chem\">H2O</span>로 맞추고, 그다음 H는 8 <span class=\"chem\">H+</span>로 맞춰요. 왼쪽의 전하는 −1 + 8 = +7이고 오른쪽은 +2이므로, 왼쪽에 전자 5개를 더해요.</p><div class=\"worked__math\"><span class=\"chem\">MnO4- + 8H+ + 5e- -> Mn^2+ + 4H2O</span></div><p>전자 5개는 망가니즈의 산화수가 +7에서 +2로 변하는 것과 맞아요.</p>",
      misconception: {
        // EN (option A): The atoms balance but the charge does not: +7 on the left and +2 on the right. Five electrons must be added to the left.
        "0": "원자 수는 맞지만 전하가 맞지 않아요. 왼쪽은 +7, 오른쪽은 +2예요. 왼쪽에 전자 5개를 더해야 해요.",
        // EN (option B): The charge on the left is −1 + 8 − 3 = +4, but on the right it is +2. Manganese goes from +7 to +2, so 5 electrons are needed.
        "1": "왼쪽의 전하는 −1 + 8 − 3 = +4인데 오른쪽은 +2예요. 망가니즈는 +7에서 +2로 변하므로 전자 5개가 필요해요.",
        // EN (option D): That is the reverse reaction, an oxidation. Manganate(VII) is reduced, so electrons are on the left.
        "3": "이것은 역반응, 즉 산화예요. 망가니즈산(VII)은 환원되므로 전자는 왼쪽에 있어요.",
      },
    },

    // ── lab-redox-titration-q003 · mcq · exam · SL · Reactivity 3.2.2 · 1 mark
    "lab-redox-titration-q003": {
      // EN: <p>A student acidifies the iron(II) solution with dilute hydrochloric acid instead of dilute sulfuric acid before titrating with manganate(VII). How, and why, does this change the result?</p>
      stem: "<p>한 학생이 망가니즈산(VII)로 적정하기 전에, 철(II) 용액을 묽은 황산 대신 묽은 염산으로 산성화했어요. 이것은 결과를 어떻게, 왜 바꾸나요?</p>",
      options: [
        // EN: The titre is too large, because chloride ions are also oxidized by manganate(VII).
        "망가니즈산(VII)이 염화 이온도 산화시키므로 적정값이 너무 커요.",
        // EN: The titre is too small, because chloride ions react with iron(II) ions.
        "염화 이온이 철(II) 이온과 반응하므로 적정값이 너무 작아요.",
        // EN: The titre is too small, because hydrochloric acid is too weak an acid to supply enough <span class="chem">H+</span>.
        "염산은 너무 약한 산이어서 <span class=\"chem\">H+</span>를 충분히 내놓지 못하므로 적정값이 너무 작아요.",
        // EN: The titre is too large, because chloride ions are reduced by manganate(VII).
        "염화 이온이 망가니즈산(VII)에 의해 환원되므로 적정값이 너무 커요.",
      ],
      hints: [
        // EN: Manganate(VII) is a strong oxidizing agent. What could the chloride ion do?
        "망가니즈산(VII)은 강한 산화제예요. 염화 이온은 어떻게 될 수 있을까요?",
      ],
      // EN: <p>Manganate(VII) oxidizes chloride ions to chlorine. The manganate(VII) used in this reaction is counted as if it had reacted with iron(II), so the titre is too large and the iron is overestimated. Sulfate ions do not react, so dilute sulfuric acid is used.</p>
      solution: "<p>망가니즈산(VII)은 염화 이온을 산화시켜 염소를 만들어요. 이 반응에 쓰인 망가니즈산(VII)도 철(II)와 반응한 것처럼 계산되므로 적정값이 너무 크고 철의 양이 과대평가돼요. 황산 이온은 반응하지 않기 때문에 묽은 황산을 써요.</p>",
      misconception: {
        // EN (option B): Chloride ions do not react with iron(II) ions. The problem is a side reaction with the manganate(VII).
        "1": "염화 이온은 철(II) 이온과 반응하지 않아요. 문제는 망가니즈산(VII)와의 부반응이에요.",
        // EN (option C): Hydrochloric acid is a strong acid and supplies plenty of <span class="chem">H+</span>. The problem is the chloride ion.
        "2": "염산은 강산이어서 <span class=\"chem\">H+</span>를 충분히 내놓아요. 문제는 염화 이온이에요.",
        // EN (option D): The titre is too large, but chloride ions are oxidized (to chlorine), not reduced. Manganate(VII) is the oxidizing agent.
        "3": "적정값이 너무 큰 것은 맞지만, 염화 이온은 환원되는 것이 아니라 (염소로) 산화돼요. 망가니즈산(VII)이 산화제예요.",
      },
    },

    // ── lab-redox-titration-q004 · numeric · foundation · SL · Reactivity 3.2.2 · 2 marks
    "lab-redox-titration-q004": {
      // EN: <p>A 25.00 <span class="unit">cm3</span> sample of an iron(II) solution is titrated with 0.0200 <span class="unit">mol dm-3</span> potassium manganate(VII) in excess acid. The titre is 22.40 <span class="unit">cm3</span>.</p><p>The equation is <span class="chem">MnO4- + 8H+ + 5Fe^2+ -> Mn^2+ + 5Fe^3+ + 4H2O</span>. Calculate the amount of <span class="chem">Fe^2+</span> in the 25.00 <span class="unit">cm3</span> sample, in mol.</p>
      stem: "<p>철(II) 용액 시료 25.00 <span class=\"unit\">cm3</span>를 과량의 산 속에서 0.0200 <span class=\"unit\">mol dm-3</span> 망가니즈산(VII) 칼륨으로 적정해요. 적정값은 22.40 <span class=\"unit\">cm3</span>예요.</p><p>반응식은 <span class=\"chem\">MnO4- + 8H+ + 5Fe^2+ -> Mn^2+ + 5Fe^3+ + 4H2O</span>예요. 25.00 <span class=\"unit\">cm3</span> 시료 속 <span class=\"chem\">Fe^2+</span>의 양을 mol 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: First find the amount of manganate(VII) used: n = CV, with V in dm³.
        "먼저 사용한 망가니즈산(VII)의 양을 구해요: n = CV, V는 dm³로 나타내요.",
        // EN: The mole ratio is 1 : 5.
        "몰비는 1 : 5예요.",
      ],
      // EN: <div class="worked__math"><i>n</i>(MnO<sub>4</sub><sup>−</sup>) = 0.0200 × 0.02240 = 4.480 × 10<sup>−4</sup> mol</div><div class="worked__math"><i>n</i>(Fe<sup>2+</sup>) = 5 × 4.480 × 10<sup>−4</sup> = <b>2.24 × 10<sup>−3</sup> mol</b></div>
      solution: "<div class=\"worked__math\"><i>n</i>(MnO<sub>4</sub><sup>−</sup>) = 0.0200 × 0.02240 = 4.480 × 10<sup>−4</sup> mol</div><div class=\"worked__math\"><i>n</i>(Fe<sup>2+</sup>) = 5 × 4.480 × 10<sup>−4</sup> = <b>2.24 × 10<sup>−3</sup> mol</b></div>",
    },

    // ── lab-redox-titration-q005 · numeric · exam · SL · Structure 1.4.5 · 3 marks
    "lab-redox-titration-q005": {
      // EN: <p>A student titrates 25.00 <span class="unit">cm3</span> portions of an iron(II) sulfate solution, acidified with excess dilute sulfuric acid, with 0.0150 <span class="unit">mol dm-3</span> potassium manganate(VII). The mean titre is 18.60 <span class="unit">cm3</span>.</p><p>Calculate the concentration of iron(II) ions in the solution, in <span class="unit">mol dm-3</span>.</p>
      stem: "<p>한 학생이 과량의 묽은 황산으로 산성화한 황산 철(II) 용액 25.00 <span class=\"unit\">cm3</span>씩을 0.0150 <span class=\"unit\">mol dm-3</span> 망가니즈산(VII) 칼륨으로 적정해요. 평균 적정값은 18.60 <span class=\"unit\">cm3</span>예요.</p><p>용액 속 철(II) 이온의 농도를 <span class=\"unit\">mol dm-3</span> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: n(MnO₄⁻) = CV, then multiply by 5 for Fe²⁺.
        "n(MnO₄⁻) = CV를 구한 다음, 5를 곱해 Fe²⁺의 양을 구해요.",
        // EN: Divide the amount of Fe²⁺ by the volume of the sample in dm³ (0.02500).
        "Fe²⁺의 양을 시료의 부피(dm³ 단위, 0.02500)로 나눠요.",
      ],
      // EN: <div class="worked__math"><i>n</i>(MnO<sub>4</sub><sup>−</sup>) = 0.0150 × 0.01860 = 2.790 × 10<sup>−4</sup> mol</div><div class="worked__math"><i>n</i>(Fe<sup>2+</sup>) = 5 × 2.790 × 10<sup>−4</sup> = 1.395 × 10<sup>−3</sup> mol</div><div class="worked__math">[Fe<sup>2+</sup>] = 1.395 × 10<sup>−3</sup> ÷ 0.02500 = <b>0.0558 mol dm<sup>−3</sup></b></div>
      solution: "<div class=\"worked__math\"><i>n</i>(MnO<sub>4</sub><sup>−</sup>) = 0.0150 × 0.01860 = 2.790 × 10<sup>−4</sup> mol</div><div class=\"worked__math\"><i>n</i>(Fe<sup>2+</sup>) = 5 × 2.790 × 10<sup>−4</sup> = 1.395 × 10<sup>−3</sup> mol</div><div class=\"worked__math\">[Fe<sup>2+</sup>] = 1.395 × 10<sup>−3</sup> ÷ 0.02500 = <b>0.0558 mol dm<sup>−3</sup></b></div>",
    },

    // ── lab-redox-titration-q006 · numeric · exam · SL · Reactivity 3.2.2 · 2 marks
    "lab-redox-titration-q006": {
      // EN: <p>A student carries out a rough titration and four accurate titrations of 25.00 <span class="unit">cm3</span> portions of an iron(II) solution. The titres are in the table.</p><div class="table-scroll"><table class="data"><caption>Titres</caption><thead><tr><th scope="col">Titration</th><th scope="col" class="num">Titre / cm³ (±0.10)</th></tr></thead><tbody><tr><th scope="row">rough</th><td class="num">24.90</td></tr><tr><th scope="row">1</th><td class="num">23.55</td></tr><tr><th scope="row">2</th><td class="num">23.50</td></tr><tr><th scope="row">3</th><td class="num">23.85</td></tr><tr><th scope="row">4</th><td class="num">23.55</td></tr></tbody></table></div><p>Calculate the mean titre that should be used in the calculation, in <span class="unit">cm3</span>.</p>
      stem: "<p>한 학생이 철(II) 용액 25.00 <span class=\"unit\">cm3</span>씩으로 예비 적정 한 번과 본 적정 네 번을 해요. 적정값은 표와 같아요.</p><div class=\"table-scroll\"><table class=\"data\"><caption>적정값</caption><thead><tr><th scope=\"col\">적정</th><th scope=\"col\" class=\"num\">적정값 / cm³ (±0.10)</th></tr></thead><tbody><tr><th scope=\"row\">예비</th><td class=\"num\">24.90</td></tr><tr><th scope=\"row\">1</th><td class=\"num\">23.55</td></tr><tr><th scope=\"row\">2</th><td class=\"num\">23.50</td></tr><tr><th scope=\"row\">3</th><td class=\"num\">23.85</td></tr><tr><th scope=\"row\">4</th><td class=\"num\">23.55</td></tr></tbody></table></div><p>계산에 사용해야 할 평균 적정값을 <span class=\"unit\">cm3</span> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: Leave out the rough titre.
        "예비 적정값은 빼요.",
        // EN: Which accurate titres are within 0.10 cm³ of each other?
        "본 적정값 중 서로 0.10 cm³ 이내인 것은 어느 것일까요?",
      ],
      // EN: <p>The rough titre is not used. Titres 1, 2 and 4 are within 0.10 cm³ of each other (23.50 to 23.55). Titre 3 is 0.30 cm³ higher than titre 2 and is left out.</p><div class="worked__math">mean = (23.55 + 23.50 + 23.55) ÷ 3 = <b>23.53 cm³</b></div>
      solution: "<p>예비 적정값은 쓰지 않아요. 적정 1, 2, 4는 서로 0.10 cm³ 이내예요(23.50~23.55). 적정 3은 적정 2보다 0.30 cm³ 크므로 제외해요.</p><div class=\"worked__math\">평균 = (23.55 + 23.50 + 23.55) ÷ 3 = <b>23.53 cm³</b></div>",
    },

    // ── lab-redox-titration-q007 · numeric · challenge · SL · Structure 1.4.5 · 4 marks
    "lab-redox-titration-q007": {
      // EN: <p>Three iron(II) sulfate tablets have a total mass of 1.02 g. They are dissolved in dilute sulfuric acid and the solution is made up to 100.0 <span class="unit">cm3</span> in a volumetric flask. A 25.00 <span class="unit">cm3</span> portion needs a mean titre of 17.70 <span class="unit">cm3</span> of 0.0100 <span class="unit">mol dm-3</span> potassium manganate(VII).</p><p>Calculate the percentage of iron by mass in the tablets. <i>A</i><sub>r</sub>(Fe) = 55.85.</p>
      stem: "<p>황산 철(II) 정제 세 개의 전체 질량은 1.02 g이에요. 이를 묽은 황산에 녹여 부피 플라스크에서 100.0 <span class=\"unit\">cm3</span>로 만들어요. 25.00 <span class=\"unit\">cm3</span>를 적정하는 데 0.0100 <span class=\"unit\">mol dm-3</span> 망가니즈산(VII) 칼륨이 평균 적정값 17.70 <span class=\"unit\">cm3</span> 필요해요.</p><p>정제 속 철의 질량 백분율을 계산하시오 (calculate). <i>A</i><sub>r</sub>(Fe) = 55.85.</p>",
      hints: [
        // EN: Find n(MnO₄⁻), then n(Fe²⁺) in the 25.00 cm³, then in the whole 100.0 cm³.
        "n(MnO₄⁻)를 구하고, 25.00 cm³ 속 n(Fe²⁺), 그다음 100.0 cm³ 전체의 n(Fe²⁺)를 구해요.",
        // EN: Convert to a mass of iron and divide by 1.02 g.
        "철의 질량으로 바꾼 뒤 1.02 g으로 나눠요.",
      ],
      // EN: <div class="worked__math"><i>n</i>(MnO<sub>4</sub><sup>−</sup>) = 0.0100 × 0.01770 = 1.770 × 10<sup>−4</sup> mol</div><div class="worked__math"><i>n</i>(Fe<sup>2+</sup>) in 25.00 cm³ = 5 × 1.770 × 10<sup>−4</sup> = 8.85 × 10<sup>−4</sup> mol</div><div class="worked__math"><i>n</i>(Fe<sup>2+</sup>) in 100.0 cm³ = 4 × 8.85 × 10<sup>−4</sup> = 3.54 × 10<sup>−3</sup> mol</div><div class="worked__math"><i>m</i>(Fe) = 3.54 × 10<sup>−3</sup> × 55.85 = 0.1977 g</div><div class="worked__math">% Fe = 0.1977 ÷ 1.02 × 100 = <b>19.4 %</b></div>
      solution: "<div class=\"worked__math\"><i>n</i>(MnO<sub>4</sub><sup>−</sup>) = 0.0100 × 0.01770 = 1.770 × 10<sup>−4</sup> mol</div><div class=\"worked__math\"><i>n</i>(Fe<sup>2+</sup>) in 25.00 cm³ = 5 × 1.770 × 10<sup>−4</sup> = 8.85 × 10<sup>−4</sup> mol</div><div class=\"worked__math\"><i>n</i>(Fe<sup>2+</sup>) in 100.0 cm³ = 4 × 8.85 × 10<sup>−4</sup> = 3.54 × 10<sup>−3</sup> mol</div><div class=\"worked__math\"><i>m</i>(Fe) = 3.54 × 10<sup>−3</sup> × 55.85 = 0.1977 g</div><div class=\"worked__math\">% Fe = 0.1977 ÷ 1.02 × 100 = <b>19.4 %</b></div>",
    },

    // ── lab-redox-titration-q008 · short · exam · SL · Reactivity 3.2.2 · 2 marks
    "lab-redox-titration-q008": {
      // EN: <p>State the colour change at the end point of a titration of iron(II) with potassium manganate(VII) added from the burette, and explain why no indicator is needed.</p>
      stem: "<p>철(II)를 뷰렛에서 넣는 망가니즈산(VII) 칼륨으로 적정할 때 종말점에서의 색 변화를 쓰고 (state), 지시약이 필요 없는 이유를 설명하시오 (explain).</p>",
      hints: [
        // EN: Think about which ion is coloured, and what happens to a drop of it before and after all the iron(II) has reacted.
        "어느 이온에 색이 있는지, 그리고 철(II)가 모두 반응하기 전과 후에 그 이온 한 방울이 어떻게 되는지 생각해 보세요.",
      ],
      // EN: <p>The solution changes from pale yellow (or colourless) to a faint pink that lasts about 30 s. Manganate(VII) is purple and is reduced to almost colourless manganese(II), so it is decolourized while iron(II) remains. At the end point all the iron(II) has reacted, so the first excess drop of purple manganate(VII) gives the pink colour. The reagent acts as its own indicator.</p>
      answer: "<p>용액이 옅은 노란색(또는 무색)에서 약 30 s 동안 유지되는 옅은 분홍색으로 변해요. 망가니즈산(VII)은 보라색이고 거의 무색인 망가니즈(II)로 환원되므로, 철(II)가 남아 있는 동안에는 탈색돼요. 종말점에서는 철(II)가 모두 반응했으므로, 처음으로 넘친 보라색 망가니즈산(VII) 한 방울이 분홍색을 만들어요. 이 시약이 스스로 지시약 역할을 해요.</p>",
      markscheme: [
        // EN: Colour change from pale yellow / colourless to (faint) pink or purple that persists. Do not accept: “purple to colourless”.
        "옅은 노란색 / 무색에서 유지되는 (옅은) 분홍색 또는 보라색으로 색이 변함. 인정하지 않음: “보라색에서 무색으로”.",
        // EN: Manganate(VII) is coloured but its product, Mn²⁺, is (almost) colourless, so excess manganate(VII) after all Fe²⁺ has reacted gives the colour. Accept: the reagent is self-indicating.
        "망가니즈산(VII)은 색이 있지만 그 생성물 Mn²⁺는 (거의) 무색이므로, Fe²⁺가 모두 반응한 뒤 넘친 망가니즈산(VII)이 색을 만듦. 인정: 시약이 자기 지시임.",
      ],
    },

    // ── lab-redox-titration-q009 · numeric · exam · SL · Reactivity 3.2.2 · 2 marks
    "lab-redox-titration-q009": {
      // EN: <p>A burette reads to ±0.05 <span class="unit">cm3</span>. In one titration the initial reading is 0.40 <span class="unit">cm3</span> and the final reading is 23.85 <span class="unit">cm3</span>. Calculate the percentage uncertainty in the titre.</p>
      stem: "<p>뷰렛은 ±0.05 <span class=\"unit\">cm3</span>까지 읽어요. 어떤 적정에서 처음 눈금은 0.40 <span class=\"unit\">cm3</span>이고 나중 눈금은 23.85 <span class=\"unit\">cm3</span>예요. 적정값의 백분율 불확도를 계산하시오 (calculate).</p>",
      hints: [
        // EN: The titre is a difference of two readings. Add their absolute uncertainties.
        "적정값은 두 눈금의 차이예요. 절대 불확도를 더해요.",
        // EN: Percentage uncertainty = absolute uncertainty ÷ value × 100.
        "백분율 불확도 = 절대 불확도 ÷ 값 × 100.",
      ],
      // EN: <div class="worked__math">titre = 23.85 − 0.40 = 23.45 cm³</div><div class="worked__math">absolute uncertainty = 0.05 + 0.05 = ±0.10 cm³</div><div class="worked__math">% uncertainty = 0.10 ÷ 23.45 × 100 = <b>0.43 %</b></div>
      solution: "<div class=\"worked__math\">적정값 = 23.85 − 0.40 = 23.45 cm³</div><div class=\"worked__math\">절대 불확도 = 0.05 + 0.05 = ±0.10 cm³</div><div class=\"worked__math\">% 불확도 = 0.10 ÷ 23.45 × 100 = <b>0.43 %</b></div>",
    },

    // ── lab-redox-titration-q010 · numeric · exam · SL · Reactivity 3.2.2 · 1 mark
    "lab-redox-titration-q010": {
      // EN: <p>An iron tablet is labelled as containing 65.0 mg of iron. A student finds 63.4 mg of iron per tablet by titration with manganate(VII). Calculate the percentage error.</p>
      stem: "<p>철분 정제의 라벨에는 철이 65.0 mg 들어 있다고 적혀 있어요. 한 학생이 망가니즈산(VII)로 적정하여 정제당 철 63.4 mg을 얻었어요. 백분율 오차를 계산하시오 (calculate).</p>",
      hints: [
        // EN: Percentage error = |experimental − accepted| ÷ accepted × 100.
        "백분율 오차 = |실험값 − 인정값| ÷ 인정값 × 100.",
      ],
      // EN: <div class="worked__math">% error = (65.0 − 63.4) ÷ 65.0 × 100 = <b>2.5 %</b></div><p>If the percentage uncertainty of the result is smaller than 2.5 %, random reading errors do not explain the difference, and a systematic error (for example, some iron(II) oxidized by air before the titration) is likely.</p>
      solution: "<div class=\"worked__math\">% 오차 = (65.0 − 63.4) ÷ 65.0 × 100 = <b>2.5 %</b></div><p>결과의 백분율 불확도가 2.5 %보다 작다면, 우연한 읽기 오차로는 이 차이를 설명할 수 없고 계통 오차(예: 적정 전에 철(II) 일부가 공기에 산화됨)가 있을 가능성이 커요.</p>",
    },

    // ── lab-redox-titration-q011 · mcq · exam · SL · Reactivity 3.2.2 · 1 mark
    "lab-redox-titration-q011": {
      // EN: <p>A student calculates a mass of iron in a tablet that is higher than the accepted value. Which error could explain this?</p>
      stem: "<p>한 학생이 계산한 정제 속 철의 질량이 인정값보다 커요. 이를 설명할 수 있는 오차는 어느 것인가요?</p>",
      options: [
        // EN: Some iron(II) was oxidized to iron(III) by air while the tablets were dissolving.
        "정제를 녹이는 동안 철(II) 일부가 공기에 의해 철(III)로 산화되었어요.",
        // EN: The conical flask was rinsed with distilled water before the iron(II) solution was added.
        "철(II) 용액을 넣기 전에 삼각 플라스크를 증류수로 헹구었어요.",
        // EN: The pipette still contained some water when the iron(II) solution was drawn up.
        "철(II) 용액을 빨아올릴 때 피펫에 물이 조금 남아 있었어요.",
        // EN: The burette was rinsed with distilled water and filled without rinsing with manganate(VII) solution.
        "뷰렛을 증류수로 헹군 뒤, 망가니즈산(VII) 용액으로 헹구지 않고 채웠어요.",
      ],
      hints: [
        // EN: Does each error make the titre larger or smaller?
        "각 오차는 적정값을 크게 할까요, 작게 할까요?",
      ],
      // EN: <p>Water left in the burette dilutes the manganate(VII), so more volume is needed to react with the same iron(II). The titre is too large, so the calculated amount of iron is too high. Errors 0 and 2 make the result too low, and error 1 has no effect.</p>
      solution: "<p>뷰렛에 남은 물이 망가니즈산(VII)을 묽게 하므로, 같은 철(II)와 반응하는 데 더 많은 부피가 필요해요. 적정값이 너무 커서 계산한 철의 양이 너무 많아요. 오차 0과 2는 결과를 너무 작게 하고, 오차 1은 영향이 없어요.</p>",
      misconception: {
        // EN (option A): Iron(III) does not react with manganate(VII), so less is titrated and the titre is too small. The calculated mass of iron would be too low.
        "0": "철(III)는 망가니즈산(VII)와 반응하지 않으므로 적정되는 양이 줄어 적정값이 너무 작아져요. 계산한 철의 질량은 너무 작을 거예요.",
        // EN (option B): Water in the flask does not change the amount of iron(II) in it, so the titre is unchanged. This is not an error.
        "1": "플라스크 속 물은 그 안의 철(II)의 양을 바꾸지 않으므로 적정값은 그대로예요. 이것은 오차가 아니에요.",
        // EN (option C): Water in the pipette dilutes the sample, so there is less iron(II) in each 25.00 cm³ and the titre is too small.
        "2": "피펫 속 물은 시료를 묽게 하므로 25.00 cm³ 속 철(II)가 줄고 적정값이 너무 작아져요.",
      },
    },

    // ── lab-redox-titration-q012 · multi · exam · SL · Reactivity 3.2.2 · 1 mark
    "lab-redox-titration-q012": {
      // EN: <p>Which of these are <strong>random</strong> errors in a titration? Select all that apply.</p>
      stem: "<p>적정에서 <strong>우연</strong> 오차는 다음 중 어느 것인가요? 해당하는 것을 모두 고르세요.</p>",
      options: [
        // EN: Judging how pale the pink must be differs slightly from one titration to the next.
        "옅은 분홍색이 얼마나 옅어야 하는지 판단하는 것이 적정마다 조금씩 달라요.",
        // EN: The manganate(VII) solution is weaker than the concentration on its label.
        "망가니즈산(VII) 용액이 라벨에 적힌 농도보다 약해요.",
        // EN: The burette scale is read slightly too high in some titrations and slightly too low in others.
        "뷰렛 눈금을 어떤 적정에서는 조금 높게, 어떤 적정에서는 조금 낮게 읽어요.",
        // EN: The pipette always delivers 24.94 <span class="unit">cm3</span> instead of 25.00 <span class="unit">cm3</span>.
        "피펫이 항상 25.00 <span class=\"unit\">cm3</span> 대신 24.94 <span class=\"unit\">cm3</span>를 내보내요.",
      ],
      hints: [
        // EN: A random error scatters results both ways. A systematic error shifts them all the same way.
        "우연 오차는 결과를 양쪽으로 흩어지게 해요. 계통 오차는 모두를 같은 쪽으로 움직여요.",
      ],
      // EN: <p>Judging the colour and reading the scale vary unpredictably, so the titres scatter above and below the true value: random. A solution that is too weak and a pipette that is consistently wrong shift every titre the same way: systematic. Repeating and averaging reduces random errors but not systematic ones.</p>
      solution: "<p>색의 판단과 눈금 읽기는 예측할 수 없이 달라지므로 적정값이 참값의 위아래로 흩어져요. 이것이 우연 오차예요. 너무 약한 용액과 일관되게 틀린 피펫은 모든 적정값을 같은 쪽으로 움직여요. 이것이 계통 오차예요. 반복하고 평균을 내면 우연 오차는 줄지만 계통 오차는 줄지 않아요.</p>",
      misconception: {
        // EN (option B): A solution that is weaker than its label affects every titration in the same way. That is a systematic error.
        "1": "라벨보다 약한 용액은 모든 적정에 똑같이 영향을 줘요. 이것은 계통 오차예요.",
        // EN (option D): A pipette that always delivers the same wrong volume shifts every result in one direction. That is a systematic error.
        "3": "항상 같은 만큼 틀린 부피를 내보내는 피펫은 모든 결과를 한 방향으로 움직여요. 이것은 계통 오차예요.",
      },
    },

    // ── lab-redox-titration-q013 · mcq · challenge · AHL · Reactivity 3.2.13 · 1 mark
    "lab-redox-titration-q013": {
      // EN: <p>Standard electrode potentials: <span class="chem">MnO4-</span> + 8H<sup>+</sup> + 5e<sup>−</sup> ⇌ Mn<sup>2+</sup> + 4H<sub>2</sub>O, <i>E</i>° = +1.51 V; <span class="chem">Cl2 + 2e- <=> 2Cl-</span>, <i>E</i>° = +1.36 V; <span class="chem">Fe^3+ + e- <=> Fe^2+</span>, <i>E</i>° = +0.77 V.</p><p>Which statement about titrating iron(II) with manganate(VII) in hydrochloric acid is correct?</p>
      stem: "<p>표준 전극 전위: <span class=\"chem\">MnO4-</span> + 8H<sup>+</sup> + 5e<sup>−</sup> ⇌ Mn<sup>2+</sup> + 4H<sub>2</sub>O, <i>E</i>° = +1.51 V; <span class=\"chem\">Cl2 + 2e- <=> 2Cl-</span>, <i>E</i>° = +1.36 V; <span class=\"chem\">Fe^3+ + e- <=> Fe^2+</span>, <i>E</i>° = +0.77 V.</p><p>염산 속에서 철(II)를 망가니즈산(VII)로 적정할 때, 옳은 설명은 어느 것인가요?</p>",
      options: [
        // EN: <i>E</i>°<sub>cell</sub> for the reaction of manganate(VII) with chloride is −0.15 V, so chloride ions do not react.
        "망가니즈산(VII)와 염화 이온의 반응의 <i>E</i>°<sub>cell</sub>은 −0.15 V이므로 염화 이온은 반응하지 않아요.",
        // EN: <i>E</i>°<sub>cell</sub> for the reaction of manganate(VII) with chloride is +0.15 V, so oxidizing chloride is feasible and would make the titre too large.
        "망가니즈산(VII)와 염화 이온의 반응의 <i>E</i>°<sub>cell</sub>은 +0.15 V이므로 염화 이온의 산화가 일어날 수 있고, 적정값이 너무 커져요.",
        // EN: <i>E</i>°<sub>cell</sub> for the reaction of manganate(VII) with chloride is +2.87 V, so it reacts with chloride before it reacts with iron(II).
        "망가니즈산(VII)와 염화 이온의 반응의 <i>E</i>°<sub>cell</sub>은 +2.87 V이므로 철(II)보다 염화 이온과 먼저 반응해요.",
        // EN: Chloride is more easily oxidized than iron(II), because the <i>E</i>° of the chlorine half-cell is more positive than that of the iron half-cell.
        "염소 반쪽 전지의 <i>E</i>°가 철 반쪽 전지보다 더 크므로, 염화 이온이 철(II)보다 더 쉽게 산화돼요.",
      ],
      hints: [
        // EN: <i>E</i>°<sub>cell</sub> = <i>E</i>°(reduction) − <i>E</i>°(oxidation).
        "<i>E</i>°<sub>cell</sub> = <i>E</i>°(환원) − <i>E</i>°(산화).",
        // EN: A positive <i>E</i>°<sub>cell</sub> means the reaction is feasible.
        "<i>E</i>°<sub>cell</sub>이 양수이면 반응이 일어날 수 있어요.",
      ],
      // EN: <p>Manganate(VII) has the most positive <i>E</i>°, so it is reduced. For chloride: <i>E</i>°<sub>cell</sub> = +1.51 − (+1.36) = +0.15 V, which is positive, so oxidizing chloride to chlorine is feasible. The manganate(VII) used this way is counted as if it had reacted with iron(II), so the titre is too large. (For iron(II): +1.51 − 0.77 = +0.74 V.) A positive <i>E</i>°<sub>cell</sub> says the reaction is feasible, not how fast it is.</p>
      solution: "<p>망가니즈산(VII)의 <i>E</i>°가 가장 큰 양의 값이므로 환원돼요. 염화 이온의 경우: <i>E</i>°<sub>cell</sub> = +1.51 − (+1.36) = +0.15 V로 양수이므로, 염화 이온이 염소로 산화되는 반응이 일어날 수 있어요. 이렇게 쓰인 망가니즈산(VII)도 철(II)와 반응한 것처럼 계산되므로 적정값이 너무 커요. (철(II)의 경우: +1.51 − 0.77 = +0.74 V.) <i>E</i>°<sub>cell</sub>이 양수라는 것은 반응이 일어날 수 있다는 뜻일 뿐, 얼마나 빠른지는 알려 주지 않아요.</p>",
      misconception: {
        // EN (option A): The sign is the wrong way round. The more positive couple (manganate(VII), +1.51 V) is reduced, so <i>E</i>°<sub>cell</sub> = +1.51 − (+1.36) = +0.15 V.
        "0": "부호가 반대예요. 더 큰 양의 값을 가지는 쪽(망가니즈산(VII), +1.51 V)이 환원되므로 <i>E</i>°<sub>cell</sub> = +1.51 − (+1.36) = +0.15 V예요.",
        // EN (option C): You subtract the electrode potentials: 1.51 − 1.36 = +0.15 V. Adding them is not correct.
        "2": "전극 전위는 빼요: 1.51 − 1.36 = +0.15 V. 더하는 것은 옳지 않아요.",
        // EN (option D): A more positive <i>E</i>° means the species on the left is a better oxidizing agent, so the right-hand species is harder to oxidize. Chloride (+1.36 V) is harder to oxidize than iron(II) (+0.77 V).
        "3": "<i>E</i>°가 더 클수록 왼쪽의 화학종이 더 좋은 산화제이므로 오른쪽의 화학종은 산화되기 더 어려워요. 염화 이온(+1.36 V)은 철(II)(+0.77 V)보다 산화되기 어려워요.",
      },
    },

    // ── lab-redox-titration-q014 · numeric · challenge · SL · Structure 1.4.5 · 3 marks
    "lab-redox-titration-q014": {
      // EN: <p>In a different redox titration, 25.00 <span class="unit">cm3</span> of an iodine solution is titrated with 0.100 <span class="unit">mol dm-3</span> sodium thiosulfate solution. Starch indicator is added when the iodine solution has faded to pale yellow, and the end point is the change from blue-black to colourless. The titre is 20.00 <span class="unit">cm3</span>.</p><p>The equation is <span class="chem">I2 + 2S2O3^2- -> 2I- + S4O6^2-</span>. Calculate the concentration of iodine in the solution, in <span class="unit">mol dm-3</span>.</p>
      stem: "<p>다른 산화 환원 적정에서, 아이오딘 용액 25.00 <span class=\"unit\">cm3</span>를 0.100 <span class=\"unit\">mol dm-3</span> 싸이오황산 나트륨 용액으로 적정해요. 아이오딘 용액이 옅은 노란색으로 옅어졌을 때 녹말 지시약을 넣고, 종말점은 청흑색에서 무색으로 변하는 때예요. 적정값은 20.00 <span class=\"unit\">cm3</span>예요.</p><p>반응식은 <span class=\"chem\">I2 + 2S2O3^2- -> 2I- + S4O6^2-</span>예요. 용액 속 아이오딘의 농도를 <span class=\"unit\">mol dm-3</span> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: Find n(S₂O₃²⁻) = CV first.
        "먼저 n(S₂O₃²⁻) = CV를 구해요.",
        // EN: The mole ratio I₂ : S₂O₃²⁻ is 1 : 2.
        "몰비 I₂ : S₂O₃²⁻는 1 : 2예요.",
      ],
      // EN: <div class="worked__math"><i>n</i>(S<sub>2</sub>O<sub>3</sub><sup>2−</sup>) = 0.100 × 0.02000 = 2.000 × 10<sup>−3</sup> mol</div><div class="worked__math"><i>n</i>(I<sub>2</sub>) = 2.000 × 10<sup>−3</sup> ÷ 2 = 1.000 × 10<sup>−3</sup> mol</div><div class="worked__math">[I<sub>2</sub>] = 1.000 × 10<sup>−3</sup> ÷ 0.02500 = <b>0.0400 mol dm<sup>−3</sup></b></div><p>The method is the same as for manganate(VII): moles from <i>CV</i>, then the mole ratio from the equation.</p>
      solution: "<div class=\"worked__math\"><i>n</i>(S<sub>2</sub>O<sub>3</sub><sup>2−</sup>) = 0.100 × 0.02000 = 2.000 × 10<sup>−3</sup> mol</div><div class=\"worked__math\"><i>n</i>(I<sub>2</sub>) = 2.000 × 10<sup>−3</sup> ÷ 2 = 1.000 × 10<sup>−3</sup> mol</div><div class=\"worked__math\">[I<sub>2</sub>] = 1.000 × 10<sup>−3</sup> ÷ 0.02500 = <b>0.0400 mol dm<sup>−3</sup></b></div><p>방법은 망가니즈산(VII)일 때와 같아요. <i>CV</i>로 몰수를 구한 뒤 반응식의 몰비를 써요.</p>",
    },

  }
});
