/* lab-titration — ko question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ko', 'lab-titration', {
  questions: {

    // ── lab-titration-q001 · mcq · foundation · SL · Reactivity 3.1.8 · 1 mark
    "lab-titration-q001": {
      // EN: <p>In a titration the initial burette reading is 0.35 cm<sup>3</sup> and the final reading is 25.65 cm<sup>3</sup>. Each reading is uncertain by ±0.05 cm<sup>3</sup>. What is the titre, with its absolute uncertainty?</p>
      stem: "<p>적정에서 처음 뷰렛 눈금은 0.35 cm<sup>3</sup>이고 나중 눈금은 25.65 cm<sup>3</sup>예요. 눈금 하나의 불확도는 ±0.05 cm<sup>3</sup>예요. 절대 불확도를 포함한 적정값은 얼마일까요?</p>",
      options: [
        // EN: 25.30 ± 0.05 cm³
        "25.30 ± 0.05 cm³",
        // EN: 25.30 ± 0.10 cm³
        "25.30 ± 0.10 cm³",
        // EN: 26.00 ± 0.10 cm³
        "26.00 ± 0.10 cm³",
        // EN: 25.30 ± 0.00 cm³
        "25.30 ± 0.00 cm³",
      ],
      hints: [
        // EN: The titre is a difference of two readings. What is the rule for the uncertainty of a difference?
        "적정값은 두 눈금값의 차이예요. 차이의 불확도는 어떤 규칙으로 구할까요?",
      ],
      // EN: <p>Titre = 25.65 − 0.35 = 25.30 cm<sup>3</sup>. The titre is a difference of two readings, so the absolute uncertainties add: 0.05 + 0.05 = 0.10 cm<sup>3</sup>. The titre is 25.30 ± 0.10 cm<sup>3</sup>.</p>
      solution: "<p>적정값 = 25.65 − 0.35 = 25.30 cm<sup>3</sup>. 적정값은 두 눈금값의 차이이므로 절대 불확도를 더해요: 0.05 + 0.05 = 0.10 cm<sup>3</sup>. 적정값은 25.30 ± 0.10 cm<sup>3</sup>예요.</p>",
      misconception: {
        // EN (option A): The titre is found from two readings, and each has an uncertainty. For a difference, the absolute uncertainties are added: 0.05 + 0.05.
        "0": "적정값은 두 눈금값으로 구하고, 눈금마다 불확도가 있어요. 차이에서는 절대 불확도를 더해요: 0.05 + 0.05.",
        // EN (option C): The titre is final − initial, not the sum of the two readings.
        "2": "적정값은 나중 눈금 − 처음 눈금이에요. 두 눈금의 합이 아니에요.",
        // EN (option D): Subtracting does not cancel the uncertainties. Each reading is uncertain, so the difference is uncertain too.
        "3": "뺀다고 불확도가 사라지지 않아요. 눈금마다 불확도가 있으므로 차이에도 불확도가 있어요.",
      },
    },

    // ── lab-titration-q002 · mcq · foundation · SL · Reactivity 3.1.8 · 1 mark
    "lab-titration-q002": {
      // EN: <p>A student titrates 25.00 cm<sup>3</sup> samples of hydrochloric acid with sodium hydroxide from a burette. Which preparation would make the calculated concentration of the acid <strong>too high</strong>?</p>
      stem: "<p>한 학생이 25.00 cm<sup>3</sup>의 염산을 뷰렛의 수산화 나트륨으로 적정해요. 어떤 준비를 하면 계산한 산의 농도가 <strong>너무 높게</strong> 나올까요?</p>",
      options: [
        // EN: Rinsing the conical flask with distilled water and leaving it wet.
        "삼각 플라스크를 증류수로 헹구고 젖은 채로 둔다.",
        // EN: Rinsing the pipette with distilled water only, then filling it with the acid.
        "피펫을 증류수로만 헹구고 나서 산을 채운다.",
        // EN: Rinsing the burette with a little of the sodium hydroxide solution before filling it.
        "뷰렛을 채우기 전에 수산화 나트륨 용액으로 조금 헹군다.",
        // EN: Rinsing the burette with distilled water only, then filling it with the sodium hydroxide solution.
        "뷰렛을 증류수로만 헹구고 나서 수산화 나트륨 용액을 채운다.",
      ],
      hints: [
        // EN: Which preparation changes the amount of acid or the concentration of the titrant? Decide which way each one moves the titre.
        "어떤 준비가 산의 양이나 적정 용액의 농도를 바꿀까요? 각각 적정값을 어느 쪽으로 움직이는지 생각해 보세요.",
      ],
      // EN: <p>Water left in the burette dilutes the sodium hydroxide, so more volume is needed to supply the same moles of OH<sup>−</sup>. The titre is too large, and since <i>c</i>(acid) = <i>c</i>(NaOH) × titre ÷ 25.00, the calculated concentration of the acid is too high. The burette and the pipette are rinsed with the solution they will hold; the conical flask is rinsed with water only.</p>
      solution: "<p>뷰렛에 남은 물은 수산화 나트륨을 묽게 하므로, 같은 몰수의 OH<sup>−</sup>를 공급하려면 부피가 더 필요해요. 적정값이 너무 커지고, <i>c</i>(acid) = <i>c</i>(NaOH) × 적정값 ÷ 25.00이므로 계산한 산의 농도는 너무 높아요. 뷰렛과 피펫은 담을 용액으로 헹구고, 삼각 플라스크는 물로만 헹궈요.</p>",
      misconception: {
        // EN (option A): A wet flask does not change the amount (in mol) of acid that is put into it, so the titre is unchanged.
        "0": "젖은 플라스크는 넣은 산의 양(mol)을 바꾸지 않으므로 적정값은 변하지 않아요.",
        // EN (option B): Water left in the pipette dilutes the acid, so fewer moles are delivered, the titre is too small, and the calculated concentration is too low.
        "1": "피펫에 남은 물은 산을 묽게 하므로 들어가는 몰수가 줄고, 적정값이 너무 작아지며, 계산한 농도는 너무 낮아요.",
        // EN (option C): This is the correct way to prepare the burette. It does not affect the result.
        "2": "이것이 뷰렛을 준비하는 올바른 방법이에요. 결과에 영향이 없어요.",
      },
    },

    // ── lab-titration-q003 · numeric · exam · SL · Reactivity 3.1.8 · 2 marks
    "lab-titration-q003": {
      // EN: <p>A student titrates 25.00 cm<sup>3</sup> of an acid with sodium hydroxide solution. Concordant titres are within 0.10 cm<sup>3</sup> of each other.</p><div class="table-scroll"><table class="data"><caption>Titres</caption><thead><tr><th scope="col">Titration</th><th scope="col" class="num">Titre / cm³</th></tr></thead><tbody><tr><td>rough</td><td class="num">24.80</td></tr><tr><td>1</td><td class="num">23.95</td></tr><tr><td>2</td><td class="num">23.60</td></tr><tr><td>3</td><td class="num">23.70</td></tr><tr><td>4</td><td class="num">23.65</td></tr></tbody></table></div><p>Calculate the mean titre, in cm<sup>3</sup>, that should be used in the calculation.</p>
      stem: "<p>한 학생이 25.00 cm<sup>3</sup>의 산을 수산화 나트륨 용액으로 적정해요. 일치하는 적정값은 서로 0.10 cm<sup>3</sup> 이내예요.</p><div class=\"table-scroll\"><table class=\"data\"><caption>적정값</caption><thead><tr><th scope=\"col\">적정</th><th scope=\"col\" class=\"num\">적정값 / cm³</th></tr></thead><tbody><tr><td>예비</td><td class=\"num\">24.80</td></tr><tr><td>1</td><td class=\"num\">23.95</td></tr><tr><td>2</td><td class=\"num\">23.60</td></tr><tr><td>3</td><td class=\"num\">23.70</td></tr><tr><td>4</td><td class=\"num\">23.65</td></tr></tbody></table></div><p>계산에 써야 하는 평균 적정값을 cm<sup>3</sup> 단위로 계산하시오.</p>",
      hints: [
        // EN: Ignore the rough titre. Then pick the accurate titres that agree within 0.10 cm³.
        "예비 적정값은 무시해요. 그다음 서로 0.10 cm³ 이내로 일치하는 본 적정값을 고르세요.",
      ],
      // EN: <p>The rough titre is only a guide. Titre 1 (23.95) is 0.25 cm<sup>3</sup> or more from the others, so it is not concordant. Titres 2, 3 and 4 lie within 0.10 cm<sup>3</sup> of each other.</p><div class="worked__math">mean = (23.60 + 23.70 + 23.65) ÷ 3 = 23.65 cm³</div>
      solution: "<p>예비 적정값은 참고일 뿐이에요. 적정 1(23.95)은 다른 값들과 0.25 cm<sup>3</sup> 이상 차이가 나므로 일치하지 않아요. 적정 2, 3, 4는 서로 0.10 cm<sup>3</sup> 이내예요.</p><div class=\"worked__math\">평균 = (23.60 + 23.70 + 23.65) ÷ 3 = 23.65 cm³</div>",
    },

    // ── lab-titration-q004 · short · exam · SL · Reactivity 3.1.8 · 2 marks
    "lab-titration-q004": {
      // EN: <p>Describe two procedures a student should follow <strong>near the end point</strong> of an accurate titration so that the titre is as precise as possible.</p>
      stem: "<p>본 적정(accurate titration)의 <strong>종말점 근처에서</strong> 적정값을 가능한 한 정밀하게 얻으려면 학생이 따라야 할 절차 두 가지를 서술하시오 (describe).</p>",
      hints: [
        // EN: One mark is for how the titrant is added. The other is for any other good practice that helps you see or collect the end point.
        "1점은 적정 용액을 넣는 방법이에요. 나머지 1점은 종말점을 보거나 모으는 데 도움이 되는 다른 좋은 습관이에요.",
      ],
      // EN: <p>Add the titrant drop by drop near the end point (after a rough titration has shown where it is), swirling the flask all the time. Rinse the inside wall of the flask with distilled water so that no drops are left out of the solution. A white tile under the flask makes the first permanent colour change easier to see.</p>
      answer: "<p>종말점 근처에서는(예비 적정으로 위치를 알아낸 뒤) 플라스크를 계속 흔들면서 적정 용액을 한 방울씩 넣어요. 방울이 용액 밖에 남지 않도록 증류수로 플라스크 안쪽 벽을 씻어 내요. 플라스크 아래에 흰 타일을 두면 처음으로 사라지지 않는 색 변화를 보기 쉬워요.</p>",
      markscheme: [
        // EN: Add the titrant drop by drop (slowly) near the end point, swirling. Accept: use a rough titration first so that you know when to slow down.
        "종말점 근처에서 적정 용액을 한 방울씩(천천히) 넣으며 흔든다. 인정: 언제 속도를 줄일지 알도록 먼저 예비 적정을 한다.",
        // EN: Any one of: wash down the wall of the flask with distilled water; place the flask on a white tile; read the burette at eye level; stop at the first colour that lasts about 30 s. Do not accept: “be careful” or “use more accurate equipment”.
        "다음 중 하나: 증류수로 플라스크 안쪽 벽을 씻어 내린다. 플라스크를 흰 타일 위에 둔다. 눈높이에서 뷰렛을 읽는다. 약 30초 동안 유지되는 첫 색에서 멈춘다. 인정하지 않음: “조심한다”, “더 정확한 기구를 쓴다”.",
      ],
    },

    // ── lab-titration-q005 · multi · foundation · SL · Reactivity 3.1.8 · 1 mark
    "lab-titration-q005": {
      // EN: <p>A student repeats a titration of the same acid three times. Which of these are <strong>controlled</strong> variables? Select all that apply.</p>
      stem: "<p>한 학생이 같은 산의 적정을 세 번 반복해요. 다음 중 <strong>통제</strong> 변수는 어느 것일까요? 해당하는 것을 모두 고르세요.</p>",
      options: [
        // EN: The volume of acid pipetted into each flask.
        "플라스크마다 피펫으로 넣은 산의 부피.",
        // EN: The titre.
        "적정값.",
        // EN: The concentration of the sodium hydroxide in the burette.
        "뷰렛에 든 수산화 나트륨의 농도.",
        // EN: The indicator used and the number of drops added.
        "사용한 지시약과 넣은 방울 수.",
      ],
      hints: [
        // EN: A controlled variable is one the student deliberately keeps the same in every titration.
        "통제변수는 학생이 모든 적정에서 일부러 똑같이 유지하는 변수예요.",
      ],
      // EN: <p>The volume of acid (25.00 cm<sup>3</sup> by pipette), the concentration of the sodium hydroxide, and the indicator with the same number of drops are all kept the same. The titre is what is measured.</p>
      solution: "<p>산의 부피(피펫으로 25.00 cm<sup>3</sup>), 수산화 나트륨의 농도, 지시약과 같은 방울 수는 모두 똑같이 유지해요. 적정값은 측정하는 값이에요.</p>",
      misconception: {
        // EN (option B): The titre is what is measured (the dependent variable). It is the result of the titration, not something that is kept the same.
        "1": "적정값은 측정하는 값(종속변수)이에요. 적정의 결과이지 똑같이 유지하는 것이 아니에요.",
      },
    },

    // ── lab-titration-q006 · mcq · foundation · SL · Reactivity 3.1.8 · 1 mark
    "lab-titration-q006": {
      // EN: <p>Sodium hydroxide solution is added from a burette to hydrochloric acid in a flask. Phenolphthalein is the indicator. Which observation marks the end point?</p>
      stem: "<p>수산화 나트륨 용액을 뷰렛에서 플라스크의 염산에 넣어요. 지시약은 페놀프탈레인이에요. 어떤 관찰이 종말점일까요?</p>",
      options: [
        // EN: The solution changes from colourless to pale pink, and the pink lasts for 30 s after swirling.
        "용액이 무색에서 옅은 분홍색으로 변하고, 흔든 뒤에도 분홍색이 30초 동안 유지된다.",
        // EN: The solution changes from pink to colourless.
        "용액이 분홍색에서 무색으로 변한다.",
        // EN: The solution changes from red to yellow.
        "용액이 빨간색에서 노란색으로 변한다.",
        // EN: A pink colour appears where the drops enter, but it disappears when the flask is swirled.
        "방울이 들어가는 곳에 분홍색이 나타나지만, 플라스크를 흔들면 사라진다.",
      ],
      hints: [
        // EN: Phenolphthalein is colourless in acid and pink in alkali. Which way is the pH moving here?
        "페놀프탈레인은 산성에서는 무색이고 염기성에서는 분홍색이에요. 여기서 pH는 어느 쪽으로 움직일까요?",
      ],
      // EN: <p>In acid the flask is colourless. When the acid has just been neutralized, one more drop of base makes the solution slightly alkaline and the indicator turns pale pink. The end point is the first pale pink that lasts (about 30 s).</p>
      solution: "<p>산성에서 플라스크는 무색이에요. 산이 막 중화되었을 때 염기 한 방울을 더 넣으면 용액이 약한 염기성이 되어 지시약이 옅은 분홍색으로 변해요. 종말점은 처음으로 유지되는 옅은 분홍색(약 30초)이에요.</p>",
      misconception: {
        // EN (option B): Phenolphthalein is colourless in acid and pink in alkali. This colour change would be seen if acid were added to alkali.
        "1": "페놀프탈레인은 산성에서 무색이고 염기성에서 분홍색이에요. 이 색 변화는 염기에 산을 넣을 때 보이는 거예요.",
        // EN (option C): Red to yellow is the change for methyl orange, not phenolphthalein.
        "2": "빨간색에서 노란색으로의 변화는 페놀프탈레인이 아니라 메틸 오렌지의 색 변화예요.",
        // EN (option D): This shows that the end point is near but not reached: the base is still being used up. The end point is the first colour that lasts.
        "3": "이것은 종말점이 가깝지만 아직 오지 않았다는 뜻이에요. 염기가 아직 소모되고 있어요. 종말점은 처음으로 유지되는 색이에요.",
      },
    },

    // ── lab-titration-q007 · numeric · challenge · SL · Reactivity 3.1.8 · 3 marks
    "lab-titration-q007": {
      // EN: <p>A student dilutes 10.00 cm<sup>3</sup> of vinegar to 100.0 cm<sup>3</sup> in a volumetric flask. A 25.00 cm<sup>3</sup> portion of the diluted vinegar needs a mean titre of 20.40 cm<sup>3</sup> of 0.1000 <span class="unit">mol dm-3</span> NaOH. The only acid that reacts is ethanoic acid, <span class="chem">CH3COOH</span>. Calculate the concentration of ethanoic acid in the undiluted vinegar.</p>
      stem: "<p>한 학생이 식초 10.00 cm<sup>3</sup>를 부피 플라스크에서 100.0 cm<sup>3</sup>로 묽혀요. 묽힌 식초 25.00 cm<sup>3</sup>를 적정하는 데 0.1000 <span class=\"unit\">mol dm-3</span> NaOH의 평균 적정값이 20.40 cm<sup>3</sup> 필요해요. 반응하는 산은 ethanoic acid, <span class=\"chem\">CH3COOH</span>뿐이에요. 묽히지 않은 식초에 든 ethanoic acid의 농도를 계산하시오.</p>",
      hints: [
        // EN: First find the concentration of the diluted vinegar from the titration (1 : 1 reaction).
        "먼저 적정으로 묽힌 식초의 농도를 구하세요(1 : 1 반응).",
        // EN: Then multiply by the dilution factor, 100.0 ÷ 10.00.
        "그다음 묽힌 배수 100.0 ÷ 10.00을 곱해요.",
      ],
      // EN: <div class="worked__math"><i>n</i>(NaOH) = 0.1000 × 20.40 ÷ 1000 = 2.040 × 10<sup>−3</sup> mol = <i>n</i>(CH<sub>3</sub>COOH)</div><div class="worked__math"><i>c</i>(diluted) = 2.040 × 10<sup>−3</sup> ÷ 0.02500 = 0.0816 mol dm<sup>−3</sup></div><div class="worked__math"><i>c</i>(vinegar) = 0.0816 × 100.0 ÷ 10.00 = 0.816 mol dm<sup>−3</sup></div><p>Forgetting the dilution factor gives 0.0816, which is ten times too small.</p>
      solution: "<div class=\"worked__math\"><i>n</i>(NaOH) = 0.1000 × 20.40 ÷ 1000 = 2.040 × 10<sup>−3</sup> mol = <i>n</i>(CH<sub>3</sub>COOH)</div><div class=\"worked__math\"><i>c</i>(diluted) = 2.040 × 10<sup>−3</sup> ÷ 0.02500 = 0.0816 mol dm<sup>−3</sup></div><div class=\"worked__math\"><i>c</i>(vinegar) = 0.0816 × 100.0 ÷ 10.00 = 0.816 mol dm<sup>−3</sup></div><p>묽힌 배수를 잊으면 0.0816이 나오는데, 열 배 작은 값이에요.</p>",
    },

    // ── lab-titration-q008 · numeric · exam · SL · Reactivity 3.1.8 · 2 marks
    "lab-titration-q008": {
      // EN: <p>In a titration the mean titre is 24.80 cm<sup>3</sup>. Each burette reading has an uncertainty of ±0.05 cm<sup>3</sup>. The 25.00 cm<sup>3</sup> pipette has an uncertainty of ±0.06 cm<sup>3</sup>. The concentration of the standard solution is taken as exact. Calculate the percentage uncertainty in the calculated concentration of the unknown solution.</p>
      stem: "<p>어떤 적정에서 평균 적정값은 24.80 cm<sup>3</sup>예요. 뷰렛 눈금 하나의 불확도는 ±0.05 cm<sup>3</sup>이고, 25.00 cm<sup>3</sup> 피펫의 불확도는 ±0.06 cm<sup>3</sup>예요. 표준 용액의 농도는 정확하다고 봐요. 미지 용액의 계산한 농도의 백분율 불확도를 계산하시오.</p>",
      hints: [
        // EN: The titre is a difference of two readings, so its absolute uncertainty is 0.10 cm³.
        "적정값은 두 눈금값의 차이이므로 절대 불확도는 0.10 cm³예요.",
        // EN: The concentration comes from a quotient, so add the percentage uncertainties of the titre and the pipette.
        "농도는 나눗셈으로 구하므로 적정값과 피펫의 백분율 불확도를 더해요.",
      ],
      // EN: <div class="worked__math">titre: 0.10 ÷ 24.80 × 100 = 0.403 %</div><div class="worked__math">pipette: 0.06 ÷ 25.00 × 100 = 0.240 %</div><div class="worked__math">total = 0.403 + 0.240 = 0.643 %</div><p>About <strong>0.64 %</strong>. A common error is to use 0.05 for the titre, which forgets that two readings were taken.</p>
      solution: "<div class=\"worked__math\">적정값: 0.10 ÷ 24.80 × 100 = 0.403 %</div><div class=\"worked__math\">피펫: 0.06 ÷ 25.00 × 100 = 0.240 %</div><div class=\"worked__math\">합계 = 0.403 + 0.240 = 0.643 %</div><p>약 <strong>0.64 %</strong>예요. 흔한 실수는 적정값에 0.05를 쓰는 건데, 눈금을 두 번 읽었다는 점을 잊은 거예요.</p>",
    },

    // ── lab-titration-q009 · numeric · foundation · SL · Reactivity 3.1.8 · 1 mark
    "lab-titration-q009": {
      // EN: <p>A student finds the concentration of a standard solution of hydrochloric acid as 0.0987 <span class="unit">mol dm-3</span>. The value on the bottle is 0.1000 <span class="unit">mol dm-3</span>. Calculate the percentage error.</p>
      stem: "<p>한 학생이 염산 표준 용액의 농도를 0.0987 <span class=\"unit\">mol dm-3</span>로 구했어요. 병에 적힌 값은 0.1000 <span class=\"unit\">mol dm-3</span>예요. 백분율 오차를 계산하시오.</p>",
      hints: [
        // EN: Percentage error = |experimental − accepted| ÷ accepted × 100.
        "백분율 오차 = |실험값 − 인정값| ÷ 인정값 × 100.",
      ],
      // EN: <div class="worked__math">% error = (0.1000 − 0.0987) ÷ 0.1000 × 100 = 1.3 %</div><p>For a titre of about 25 cm³ and a 25.00 cm³ pipette, the percentage uncertainty is about 0.6 %. A percentage error larger than this cannot be explained by reading the burette alone: look for a systematic error.</p>
      solution: "<div class=\"worked__math\">% 오차 = (0.1000 − 0.0987) ÷ 0.1000 × 100 = 1.3 %</div><p>적정값이 약 25 cm³이고 피펫이 25.00 cm³일 때 백분율 불확도는 약 0.6 %예요. 이보다 큰 백분율 오차는 뷰렛을 읽는 것만으로는 설명할 수 없어요. 계통 오차를 찾아보세요.</p>",
    },

    // ── lab-titration-q010 · mcq · exam · SL · Reactivity 3.1.8 · 1 mark
    "lab-titration-q010": {
      // EN: <p>A student titrates hydrochloric acid in the flask with sodium hydroxide from a burette. At the start, an air bubble is trapped in the burette tip. It leaves during the titration. What is the effect on the calculated concentration of the acid?</p>
      stem: "<p>한 학생이 뷰렛의 수산화 나트륨으로 플라스크의 염산을 적정해요. 처음에 뷰렛 끝부분에 공기 방울이 갇혀 있었고, 적정하는 동안 빠져나가요. 계산한 산의 농도에는 어떤 영향이 있을까요?</p>",
      options: [
        // EN: The titre is too small, so the concentration is too low.
        "적정값이 너무 작으므로 농도가 너무 낮다.",
        // EN: There is no effect, because the burette readings are still correct.
        "뷰렛 눈금은 여전히 맞으므로 영향이 없다.",
        // EN: The titre is too large, so the concentration is too high.
        "적정값이 너무 크므로 농도가 너무 높다.",
        // EN: It is a random error, so repeating the titration will remove it.
        "우연 오차이므로 적정을 반복하면 없어진다.",
      ],
      hints: [
        // EN: When the bubble leaves, the liquid level drops. Does all of that volume go into the flask as solution?
        "공기 방울이 빠져나가면 액면이 내려가요. 그만큼의 부피가 모두 용액으로 플라스크에 들어갈까요?",
      ],
      // EN: <p>When the bubble is expelled, liquid moves down to take its place, so the level falls by more than the volume of liquid that went into the flask. The titre read from the scale is too large. Because <i>c</i>(acid) is proportional to the titre, the calculated concentration is too high. This is a systematic error, removed by filling the tip before the first reading.</p>
      solution: "<p>공기 방울이 빠져나가면 그 자리를 채우려고 액체가 내려오므로, 액면은 플라스크에 들어간 액체의 부피보다 더 많이 내려가요. 눈금에서 읽은 적정값이 너무 커요. <i>c</i>(acid)는 적정값에 비례하므로 계산한 농도는 너무 높아요. 이것은 계통 오차이고, 처음 눈금을 읽기 전에 끝부분을 채워 없애요.</p>",
      misconception: {
        // EN (option A): The level in the burette falls by the volume of air that leaves as well as by the volume of liquid delivered, so the titre is too large, not too small.
        "0": "뷰렛의 액면은 나온 액체의 부피뿐 아니라 빠져나간 공기의 부피만큼도 내려가므로, 적정값은 너무 작은 것이 아니라 너무 커요.",
        // EN (option B): The readings are correct, but not all of the volume that the scale shows has been delivered as solution into the flask.
        "1": "눈금 읽기는 맞지만, 눈금이 보여 주는 부피 전부가 용액으로 플라스크에 들어간 것은 아니에요.",
        // EN (option D): A bubble that is there every time gives the same error each time: it is systematic. Repeating does not remove it; filling the tip before the first reading does.
        "3": "매번 있는 공기 방울은 매번 같은 오차를 만들므로 계통 오차예요. 반복해도 없어지지 않아요. 처음 눈금을 읽기 전에 끝부분을 채우면 없어져요.",
      },
    },

    // ── lab-titration-q011 · mcq · foundation · SL · Reactivity 3.1.8 · 1 mark
    "lab-titration-q011": {
      // EN: <p>A technician makes a sodium hydroxide solution by dissolving a weighed mass of the solid, but then standardises it by titration instead of relying on the mass. Why?</p>
      stem: "<p>한 기술자가 고체를 달아 녹여서 수산화 나트륨 용액을 만들었지만, 질량만 믿지 않고 적정으로 표준화해요. 왜 그럴까요?</p>",
      options: [
        // EN: Sodium hydroxide is not soluble enough to make a solution of known concentration.
        "수산화 나트륨은 잘 녹지 않아서 농도를 아는 용액을 만들 수 없다.",
        // EN: Solid sodium hydroxide absorbs water and carbon dioxide from the air, so the mass weighed is not all NaOH.
        "고체 수산화 나트륨은 공기 중의 수분과 이산화 탄소를 흡수하므로, 단 질량이 전부 NaOH는 아니다.",
        // EN: Sodium hydroxide is such a strong base that it cannot be used in a titration.
        "수산화 나트륨은 너무 강한 염기여서 적정에 쓸 수 없다.",
        // EN: Sodium hydroxide reacts with the water used as the solvent.
        "수산화 나트륨은 용매인 물과 반응한다.",
      ],
      hints: [
        // EN: What happens to solid sodium hydroxide that is left in the open air? Is the mass you weigh equal to the mass of NaOH?
        "고체 수산화 나트륨을 공기 중에 두면 어떻게 될까요? 단 질량이 NaOH의 질량과 같을까요?",
      ],
      // EN: <p>Solid NaOH takes up water vapour and reacts with carbon dioxide, so the weighed mass is partly water and sodium carbonate. The solution is therefore less concentrated than calculated, and its concentration has to be found by titration against a standard solution.</p>
      solution: "<p>고체 NaOH는 수증기를 흡수하고 이산화 탄소와 반응하므로, 단 질량의 일부는 물과 탄산 나트륨이에요. 그래서 용액이 계산한 것보다 묽고, 농도는 표준 용액에 대한 적정으로 구해야 해요.</p>",
      misconception: {
        // EN (option A): Sodium hydroxide is very soluble in water. The problem is its purity, not its solubility.
        "0": "수산화 나트륨은 물에 아주 잘 녹아요. 문제는 용해도가 아니라 순도예요.",
        // EN (option C): Strong bases are used in titrations all the time: they give the sharp pH change you need.
        "2": "강염기는 적정에 늘 쓰여요. 필요한 급격한 pH 변화를 만들어 주기 때문이에요.",
        // EN (option D): Sodium hydroxide dissolves and ionizes in water. It does not react with it in a way that changes the amount of OH⁻.
        "3": "수산화 나트륨은 물에 녹아서 이온화해요. OH⁻의 양을 바꾸는 방식으로 물과 반응하지 않아요.",
      },
    },

    // ── lab-titration-q012 · mcq · exam · AHL · Reactivity 3.1.15 · 1 mark
    "lab-titration-q012": {
      // EN: <p>A pH meter is used when 25.00 cm<sup>3</sup> of ethanoic acid is titrated with 0.100 <span class="unit">mol dm-3</span> sodium hydroxide.</p><div class="table-scroll"><table class="data"><caption>pH readings</caption><thead><tr><th scope="col">Volume of NaOH / cm³</th><th scope="col" class="num">pH</th></tr></thead><tbody><tr><td>0.0</td><td class="num">2.88</td></tr><tr><td>12.5</td><td class="num">4.76</td></tr><tr><td>24.9</td><td class="num">7.16</td></tr><tr><td>25.0</td><td class="num">8.73</td></tr><tr><td>25.1</td><td class="num">10.30</td></tr><tr><td>30.0</td><td class="num">11.96</td></tr></tbody></table></div><p>Which indicator should be used? Methyl orange changes colour at pH 3.1–4.4 and phenolphthalein at pH 8.3–10.0.</p>
      stem: "<p>ethanoic acid 25.00 cm<sup>3</sup>를 0.100 <span class=\"unit\">mol dm-3</span> 수산화 나트륨으로 적정할 때 pH 측정기를 써요.</p><div class=\"table-scroll\"><table class=\"data\"><caption>pH 측정값</caption><thead><tr><th scope=\"col\">NaOH의 부피 / cm³</th><th scope=\"col\" class=\"num\">pH</th></tr></thead><tbody><tr><td>0.0</td><td class=\"num\">2.88</td></tr><tr><td>12.5</td><td class=\"num\">4.76</td></tr><tr><td>24.9</td><td class=\"num\">7.16</td></tr><tr><td>25.0</td><td class=\"num\">8.73</td></tr><tr><td>25.1</td><td class=\"num\">10.30</td></tr><tr><td>30.0</td><td class=\"num\">11.96</td></tr></tbody></table></div><p>어떤 지시약을 써야 할까요? 메틸 오렌지는 pH 3.1–4.4에서, 페놀프탈레인은 pH 8.3–10.0에서 색이 변해요.</p>",
      options: [
        // EN: Methyl orange, because the pH at the start of the titration is close to its colour-change range.
        "메틸 오렌지. 적정을 시작할 때의 pH가 색 변화 범위에 가깝기 때문이다.",
        // EN: Methyl orange, because the pH at the half-equivalence point is 4.76.
        "메틸 오렌지. 반당량점의 pH가 4.76이기 때문이다.",
        // EN: Neither, because the vertical section of the curve is too short for any indicator.
        "둘 다 아니다. 곡선의 수직 구간이 너무 짧아서 어떤 지시약도 쓸 수 없기 때문이다.",
        // EN: Phenolphthalein, because its colour-change range lies on the vertical section of the curve, near the equivalence pH of 8.7.
        "페놀프탈레인. 색 변화 범위가 곡선의 수직 구간에 있고, 당량점의 pH 8.7 근처이기 때문이다.",
      ],
      hints: [
        // EN: Find the equivalence point (the middle of the vertical section) and its pH. Which indicator changes colour at that pH?
        "당량점(수직 구간의 가운데)과 그 pH를 찾으세요. 그 pH에서 색이 변하는 지시약은 무엇일까요?",
      ],
      // EN: <p>The vertical section is at 25.0 cm<sup>3</sup>, where the pH rises from about 7 to about 10. The equivalence point is at pH 8.7. Phenolphthalein (8.3–10.0) changes colour on this vertical section, so its end point matches the equivalence point. Methyl orange (3.1–4.4) would change colour in the buffer region, near the beginning of the titration.</p>
      solution: "<p>수직 구간은 25.0 cm<sup>3</sup>에 있고, 여기서 pH가 약 7에서 약 10까지 올라가요. 당량점의 pH는 8.7이에요. 페놀프탈레인(8.3–10.0)은 이 수직 구간에서 색이 변하므로 종말점이 당량점과 일치해요. 메틸 오렌지(3.1–4.4)는 적정 초반의 완충 구간에서 색이 변할 거예요.</p>",
      misconception: {
        // EN (option A): The starting pH is not what matters. The indicator must change colour where the pH changes sharply, at the equivalence point.
        "0": "처음 pH는 중요하지 않아요. 지시약은 pH가 급격히 변하는 곳, 즉 당량점에서 색이 변해야 해요.",
        // EN (option B): At half-equivalence the solution is a buffer and the pH is changing slowly. An indicator that changes in this region would give a gradual colour change far too early (within the first 8 cm³ or so of NaOH).
        "1": "반당량점에서 용액은 완충 용액이어서 pH가 천천히 변해요. 이 구간에서 색이 변하는 지시약은 NaOH를 처음 약 8 cm³ 넣는 동안 훨씬 일찍 서서히 색이 변할 거예요.",
        // EN (option C): The vertical section, from about pH 7 to about pH 10, is short but it is wide enough to contain the range of phenolphthalein.
        "2": "약 pH 7에서 약 pH 10까지의 수직 구간은 짧지만, 페놀프탈레인의 범위를 담을 만큼은 넓어요.",
      },
    },

    // ── lab-titration-q013 · short · challenge · AHL · Reactivity 3.1.15 · 3 marks
    "lab-titration-q013": {
      // EN: <p>Ethanoic acid is titrated with sodium hydroxide solution. The equivalence point is at pH 8.7. Distinguish between the equivalence point and the end point of a titration, and explain why methyl orange (colour change at pH 3.1–4.4) is not suitable for this titration.</p>
      stem: "<p>ethanoic acid를 수산화 나트륨 용액으로 적정해요. 당량점은 pH 8.7이에요. 적정의 당량점과 종말점을 구별하고 (distinguish), 메틸 오렌지(pH 3.1–4.4에서 색이 변함)가 이 적정에 적합하지 않은 이유를 설명하시오 (explain).</p>",
      hints: [
        // EN: One mark for each of the two definitions, and one for the explanation using the pH values.
        "두 정의에 각각 1점, pH 값을 이용한 설명에 1점이에요.",
      ],
      // EN: <p>The equivalence point is where the amounts of acid and base are exactly in the ratio of the equation (here 1 : 1). The end point is where the indicator changes colour. Methyl orange changes colour at pH 3.1–4.4, which is in the buffer region, well before the equivalence point at pH 8.7. The end point would be reached after only a small volume of NaOH, so the titre would be much too small.</p>
      answer: "<p>당량점은 산과 염기의 양이 반응식의 비(여기서는 1 : 1)와 정확히 같아지는 지점이에요. 종말점은 지시약의 색이 변하는 지점이에요. 메틸 오렌지는 pH 3.1–4.4, 즉 완충 구간에서 색이 변하므로 pH 8.7의 당량점보다 훨씬 앞이에요. NaOH를 조금만 넣어도 종말점에 이르므로 적정값이 훨씬 작아져요.</p>",
      markscheme: [
        // EN: Equivalence point: the amount of acid and base are in the exact stoichiometric ratio (n(acid) = n(base) for a 1 : 1 reaction).
        "당량점: 산과 염기의 양이 정확한 화학량론 비를 이룬다(1 : 1 반응에서 n(acid) = n(base)).",
        // EN: End point: the point where the indicator changes colour (its colour-change range is reached).
        "종말점: 지시약의 색이 변하는 지점(색 변화 범위에 이른 지점).",
        // EN: Methyl orange changes at a pH well below the equivalence pH (3.1–4.4 against 8.7), in the buffer region, so the end point is reached long before the equivalence point and the titre is too small. Accept: the pH range of methyl orange is not on the vertical section of the curve.
        "메틸 오렌지는 당량점의 pH보다 훨씬 낮은 pH에서 변하므로(3.1–4.4 대 8.7) 완충 구간에 있고, 종말점이 당량점보다 훨씬 앞에서 나타나 적정값이 너무 작다. 인정: 메틸 오렌지의 pH 범위가 곡선의 수직 구간에 있지 않다.",
      ],
    },

    // ── lab-titration-q014 · numeric · exam · AHL · Reactivity 3.1.13 · 2 marks
    "lab-titration-q014": {
      // EN: <p>A pH curve for 25.00 cm<sup>3</sup> of a weak monoprotic acid HA titrated with NaOH has its equivalence point at 24.0 cm<sup>3</sup>. At 12.0 cm<sup>3</sup> the pH is 4.60. Calculate <i>K</i><sub>a</sub> for the acid.</p>
      stem: "<p>약한 1가 산 HA 25.00 cm<sup>3</sup>를 NaOH로 적정한 pH 곡선에서 당량점은 24.0 cm<sup>3</sup>예요. 12.0 cm<sup>3</sup>에서 pH는 4.60이에요. 이 산의 <i>K</i><sub>a</sub>를 계산하시오.</p>",
      hints: [
        // EN: 12.0 cm³ is half of 24.0 cm³: the half-equivalence point.
        "12.0 cm³는 24.0 cm³의 절반이에요. 반당량점이에요.",
        // EN: At that point [HA] = [A⁻], so pH = pKa.
        "이 지점에서 [HA] = [A⁻]이므로 pH = pKa예요.",
      ],
      // EN: <div class="worked__math">half-equivalence: 12.0 cm³ = ½ × 24.0 cm³, so pH = p<i>K</i><sub>a</sub> = 4.60</div><div class="worked__math"><i>K</i><sub>a</sub> = 10<sup>−4.60</sup> = 2.5 × 10<sup>−5</sup> mol dm<sup>−3</sup></div><p>Check: at half-equivalence half the HA has been converted to A<sup>−</sup>, so the two are equal and <i>K</i><sub>a</sub> = [H<sup>+</sup>].</p>
      solution: "<div class=\"worked__math\">반당량점: 12.0 cm³ = ½ × 24.0 cm³, 따라서 pH = p<i>K</i><sub>a</sub> = 4.60</div><div class=\"worked__math\"><i>K</i><sub>a</sub> = 10<sup>−4.60</sup> = 2.5 × 10<sup>−5</sup> mol dm<sup>−3</sup></div><p>확인: 반당량점에서는 HA의 절반이 A<sup>−</sup>로 바뀌어 둘이 같으므로 <i>K</i><sub>a</sub> = [H<sup>+</sup>]예요.</p>",
    },

  }
});
