/* r2-2h — ko question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ko', 'r2-2h', {
  questions: {

    // ── r2-2h-q001 · mcq · foundation · AHL · Reactivity 2.2.9 · 1 mark
    "r2-2h-q001": {
      // EN: <p>Why can the rate equation for a reaction <strong>not</strong> be written from its balanced equation?</p>
      stem: "<p>반응의 속도 식을 균형 맞춘 반응식으로부터 쓸 수 <strong>없는</strong> 이유는 무엇일까요?</p>",
      options: [
        // EN: The balanced equation does not show the states of the reactants.
        "균형 맞춘 반응식에는 반응물의 상태가 나타나 있지 않아요.",
        // EN: The coefficients in the balanced equation change with temperature.
        "균형 맞춘 반응식의 계수는 온도에 따라 달라져요.",
        // EN: Only reactants that are gases appear in a rate equation.
        "기체인 반응물만 속도 식에 나타나요.",
        // EN: The rate equation depends on the mechanism, which the balanced equation does not show.
        "속도 식은 메커니즘에 따라 정해지는데, 균형 맞춘 반응식에는 메커니즘이 나타나 있지 않아요.",
      ],
      hints: [
        // EN: Think about what the orders tell you: which particles take part in the slow step.
        "차수가 무엇을 알려 주는지 생각해 보세요. 느린 단계에 어떤 입자가 참여하는지예요.",
        // EN: Does the overall equation tell you the steps by which the reaction happens?
        "전체 반응식이 반응이 일어나는 단계를 알려 주나요?",
      ],
      // EN: <p>The orders in a rate equation depend on the mechanism: the series of elementary steps, and in particular the slow step. The balanced equation shows only the overall change, not the steps, so the rate equation must be found by experiment.</p>
      solution: "<p>속도 식의 차수는 메커니즘, 즉 일련의 기본 단계, 특히 느린 단계에 따라 정해져요. 균형 맞춘 반응식은 단계가 아니라 전체 변화만 보여 주므로, 속도 식은 실험으로 구해야 해요.</p>",
      misconception: {
        // EN (option A): State symbols do not decide the orders. Two reactions with the same states can have very different rate equations.
        "0": "상태 기호가 차수를 정하지는 않아요. 상태가 같은 두 반응도 속도 식이 아주 다를 수 있어요.",
        // EN (option B): Coefficients are fixed by conservation of atoms. They do not change with temperature.
        "1": "계수는 원자 수 보존으로 정해져요. 온도에 따라 달라지지 않아요.",
        // EN (option C): Reactants in solution appear in rate equations too, for example [H<sup>+</sup>] in the iodination of propanone.
        "2": "용액 속의 반응물도 속도 식에 나타나요. 예를 들어 프로판온의 아이오딘화 반응에서 [H<sup>+</sup>]가 그래요.",
      },
    },

    // ── r2-2h-q002 · order · foundation · AHL · Reactivity 2.2.9 · 1 mark
    "r2-2h-q002": {
      // EN: <p>Put these stages of the initial-rates method in order, to find the order with respect to reactant A.</p>
      stem: "<p>반응물 A에 대한 차수를 구하는 초기 속도법의 단계를 순서대로 나열하세요.</p>",
      options: [
        // EN: Make up several mixtures at the same temperature, each with a different starting [A] but the same starting concentrations of the other reactants.
        "같은 온도에서 여러 혼합물을 만들되, 각각 처음 [A]는 다르게 하고 다른 반응물의 처음 농도는 같게 해요.",
        // EN: For each mixture, follow a property such as colour or gas volume against time.
        "각 혼합물에서 색이나 기체 부피 같은 성질을 시간에 따라 추적해요.",
        // EN: Draw a tangent to each curve at time zero to find the initial rate.
        "각 곡선의 시간 0에서 접선을 그어 초기 속도를 구해요.",
        // EN: Compare how the initial rate changes when [A] changes, and deduce the order with respect to A.
        "[A]가 바뀔 때 초기 속도가 어떻게 바뀌는지 비교하고, A에 대한 차수를 추론해요.",
      ],
      hints: [
        // EN: Only one concentration may change from one experiment to the next.
        "한 실험에서 다음 실험으로 갈 때 농도는 하나만 바뀌어야 해요.",
        // EN: You need the data before you can draw a tangent, and the rates before you can compare them.
        "접선을 그리려면 먼저 자료가 있어야 하고, 비교하려면 먼저 속도가 있어야 해요.",
      ],
      // EN: <p>Plan the mixtures (only [A] changes, same temperature), measure, find each initial rate from a tangent at t = 0, then compare the factor change in rate with the factor change in [A].</p>
      solution: "<p>혼합물을 계획하고([A]만 바꾸고 온도는 같게), 측정하고, t = 0에서의 접선으로 각 초기 속도를 구한 다음, 속도의 배수 변화를 [A]의 배수 변화와 비교해요.</p>",
    },

    // ── r2-2h-q003 · numeric · exam · AHL · Reactivity 2.2.9 · 1 mark
    "r2-2h-q003": {
      // EN: <p>A reaction has the rate equation rate = <i>k</i>[A]<sup>2</sup>[B]. At constant temperature, [A] is tripled and [B] is doubled. By what factor does the rate increase?</p>
      stem: "<p>어떤 반응의 속도 식이 속도 = <i>k</i>[A]<sup>2</sup>[B]예요. 일정한 온도에서 [A]를 3배로, [B]를 2배로 하면 속도는 몇 배가 될까요?</p>",
      hints: [
        // EN: Raise each concentration factor to the power of its order.
        "각 농도의 배수를 그 차수만큼 거듭제곱하세요.",
        // EN: Multiply the two factors together.
        "두 배수를 곱하세요.",
      ],
      // EN: <div class="worked__math">factor = 3<sup>2</sup> × 2<sup>1</sup> = 9 × 2 = <b>18</b></div><p>A common slip is to add the factors (9 + 2 = 11). The rate equation is a product, so the factors multiply.</p>
      solution: "<div class=\"worked__math\">배수 = 3<sup>2</sup> × 2<sup>1</sup> = 9 × 2 = <b>18</b></div><p>흔한 실수는 배수를 더하는 거예요(9 + 2 = 11). 속도 식은 곱이므로 배수도 곱해요.</p>",
    },

    // ── r2-2h-q004 · mcq · exam · AHL · Reactivity 2.2.9 · 1 mark
    "r2-2h-q004": {
      // EN: <p>The reaction X + Y + Z → products was studied at constant temperature.</p><div class="table-scroll"><table class="data"><caption>Initial rates (given data)</caption><thead><tr><th scope="col">Experiment</th><th scope="col" class="num">[X] / <span class="unit">mol dm-3</span></th><th scope="col" class="num">[Y] / <span class="unit">mol dm-3</span></th><th scope="col" class="num">[Z] / <span class="unit">mol dm-3</span></th><th scope="col" class="num">Initial rate / <span class="unit">mol dm-3 s-1</span></th></tr></thead><tbody><tr><th scope="row">1</th><td class="num">0.10</td><td class="num">0.10</td><td class="num">0.10</td><td class="num">1.5 × 10<sup>−4</sup></td></tr><tr><th scope="row">2</th><td class="num">0.20</td><td class="num">0.10</td><td class="num">0.10</td><td class="num">6.0 × 10<sup>−4</sup></td></tr><tr><th scope="row">3</th><td class="num">0.10</td><td class="num">0.30</td><td class="num">0.10</td><td class="num">1.5 × 10<sup>−4</sup></td></tr><tr><th scope="row">4</th><td class="num">0.10</td><td class="num">0.10</td><td class="num">0.20</td><td class="num">3.0 × 10<sup>−4</sup></td></tr></tbody></table></div><p>What is the rate equation?</p>
      stem: "<p>반응 X + Y + Z → 생성물을 일정한 온도에서 연구했어요.</p><div class=\"table-scroll\"><table class=\"data\"><caption>초기 속도(주어진 자료)</caption><thead><tr><th scope=\"col\">실험</th><th scope=\"col\" class=\"num\">[X] / <span class=\"unit\">mol dm-3</span></th><th scope=\"col\" class=\"num\">[Y] / <span class=\"unit\">mol dm-3</span></th><th scope=\"col\" class=\"num\">[Z] / <span class=\"unit\">mol dm-3</span></th><th scope=\"col\" class=\"num\">초기 속도 / <span class=\"unit\">mol dm-3 s-1</span></th></tr></thead><tbody><tr><th scope=\"row\">1</th><td class=\"num\">0.10</td><td class=\"num\">0.10</td><td class=\"num\">0.10</td><td class=\"num\">1.5 × 10<sup>−4</sup></td></tr><tr><th scope=\"row\">2</th><td class=\"num\">0.20</td><td class=\"num\">0.10</td><td class=\"num\">0.10</td><td class=\"num\">6.0 × 10<sup>−4</sup></td></tr><tr><th scope=\"row\">3</th><td class=\"num\">0.10</td><td class=\"num\">0.30</td><td class=\"num\">0.10</td><td class=\"num\">1.5 × 10<sup>−4</sup></td></tr><tr><th scope=\"row\">4</th><td class=\"num\">0.10</td><td class=\"num\">0.10</td><td class=\"num\">0.20</td><td class=\"num\">3.0 × 10<sup>−4</sup></td></tr></tbody></table></div><p>속도 식은 무엇일까요?</p>",
      options: [
        // EN: rate = <i>k</i>[X][Y][Z]
        "속도 = <i>k</i>[X][Y][Z]",
        // EN: rate = <i>k</i>[X]<sup>2</sup>[Y][Z]
        "속도 = <i>k</i>[X]<sup>2</sup>[Y][Z]",
        // EN: rate = <i>k</i>[X][Z]<sup>2</sup>
        "속도 = <i>k</i>[X][Z]<sup>2</sup>",
        // EN: rate = <i>k</i>[X]<sup>2</sup>[Z]
        "속도 = <i>k</i>[X]<sup>2</sup>[Z]",
      ],
      hints: [
        // EN: Compare experiment 1 with each of the others in turn. Only one concentration changes each time.
        "실험 1을 나머지 실험과 차례로 비교하세요. 매번 농도 하나만 달라져요.",
        // EN: A factor of 4 for a doubling means second order. No change means zero order.
        "농도를 2배로 했을 때 속도가 4배면 2차예요. 변화가 없으면 0차예요.",
      ],
      // EN: <div class="worked__math">1 → 2: [X] × 2, rate × 4: second order in X</div><div class="worked__math">1 → 3: [Y] × 3, rate × 1: zero order in Y</div><div class="worked__math">1 → 4: [Z] × 2, rate × 2: first order in Z</div><p>So rate = <i>k</i>[X]<sup>2</sup>[Z], third order overall.</p>
      solution: "<div class=\"worked__math\">1 → 2: [X] × 2, 속도 × 4: X에 대해 2차</div><div class=\"worked__math\">1 → 3: [Y] × 3, 속도 × 1: Y에 대해 0차</div><div class=\"worked__math\">1 → 4: [Z] × 2, 속도 × 2: Z에 대해 1차</div><p>따라서 속도 = <i>k</i>[X]<sup>2</sup>[Z], 전체 3차예요.</p>",
      misconception: {
        // EN (option A): This assumes every reactant is first order, as if the rate equation could be read from the equation. Compare the experiments.
        "0": "모든 반응물이 1차라고 가정한 거예요. 반응식에서 속도 식을 읽을 수는 없어요. 실험을 비교하세요.",
        // EN (option B): In experiments 1 and 3, [Y] triples but the rate does not change, so Y is zero order and does not appear.
        "1": "실험 1과 3에서 [Y]가 3배가 되어도 속도가 변하지 않으므로 Y는 0차이고 속도 식에 나타나지 않아요.",
        // EN (option C): The orders are swapped. Doubling [X] makes the rate 4 times bigger (second order); doubling [Z] doubles it (first order).
        "2": "차수가 서로 바뀌었어요. [X]를 2배로 하면 속도가 4배가 되고(2차), [Z]를 2배로 하면 속도가 2배가 돼요(1차).",
      },
    },

    // ── r2-2h-q005 · numeric · exam · AHL · Reactivity 2.2.9 · 2 marks
    "r2-2h-q005": {
      // EN: <p>For the reaction of X with Y at constant temperature:</p><div class="table-scroll"><table class="data"><caption>Initial rates (given data)</caption><thead><tr><th scope="col">Experiment</th><th scope="col" class="num">[X] / <span class="unit">mol dm-3</span></th><th scope="col" class="num">[Y] / <span class="unit">mol dm-3</span></th><th scope="col" class="num">Initial rate / <span class="unit">mol dm-3 s-1</span></th></tr></thead><tbody><tr><th scope="row">1</th><td class="num">0.050</td><td class="num">0.10</td><td class="num">3.20 × 10<sup>−5</sup></td></tr><tr><th scope="row">2</th><td class="num">0.10</td><td class="num">0.10</td><td class="num">6.40 × 10<sup>−5</sup></td></tr><tr><th scope="row">3</th><td class="num">0.050</td><td class="num">0.30</td><td class="num">2.88 × 10<sup>−4</sup></td></tr><tr><th scope="row">4</th><td class="num">0.20</td><td class="num">0.20</td><td class="num">?</td></tr></tbody></table></div><p>Calculate the initial rate in experiment 4, in <span class="unit">mol dm-3 s-1</span>.</p>
      stem: "<p>일정한 온도에서 X와 Y의 반응이에요.</p><div class=\"table-scroll\"><table class=\"data\"><caption>초기 속도(주어진 자료)</caption><thead><tr><th scope=\"col\">실험</th><th scope=\"col\" class=\"num\">[X] / <span class=\"unit\">mol dm-3</span></th><th scope=\"col\" class=\"num\">[Y] / <span class=\"unit\">mol dm-3</span></th><th scope=\"col\" class=\"num\">초기 속도 / <span class=\"unit\">mol dm-3 s-1</span></th></tr></thead><tbody><tr><th scope=\"row\">1</th><td class=\"num\">0.050</td><td class=\"num\">0.10</td><td class=\"num\">3.20 × 10<sup>−5</sup></td></tr><tr><th scope=\"row\">2</th><td class=\"num\">0.10</td><td class=\"num\">0.10</td><td class=\"num\">6.40 × 10<sup>−5</sup></td></tr><tr><th scope=\"row\">3</th><td class=\"num\">0.050</td><td class=\"num\">0.30</td><td class=\"num\">2.88 × 10<sup>−4</sup></td></tr><tr><th scope=\"row\">4</th><td class=\"num\">0.20</td><td class=\"num\">0.20</td><td class=\"num\">?</td></tr></tbody></table></div><p>실험 4의 초기 속도를 <span class=\"unit\">mol dm-3 s-1</span> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: Experiments 1 and 2 give the order in X. Experiments 1 and 3 give the order in Y (the factor is 3, not 2).
        "실험 1과 2에서 X에 대한 차수를, 실험 1과 3에서 Y에 대한 차수를 구해요(배수는 2가 아니라 3이에요).",
        // EN: From experiment 1 to experiment 4, [X] × 4 and [Y] × 2. Apply each factor to the power of its order.
        "실험 1에서 실험 4로 가면 [X] × 4, [Y] × 2예요. 각 배수를 그 차수만큼 거듭제곱하세요.",
      ],
      // EN: <div class="worked__math">1 → 2: [X] × 2, rate × 2: first order in X</div><div class="worked__math">1 → 3: [Y] × 3, rate × 9 = 3<sup>2</sup>: second order in Y</div><div class="worked__math">rate = <i>k</i>[X][Y]<sup>2</sup></div><div class="worked__math">1 → 4: rate × 4 × 2<sup>2</sup> = × 16</div><div class="worked__math">rate = 16 × 3.20 × 10<sup>−5</sup> = <b>5.12 × 10<sup>−4</sup> mol dm<sup>−3</sup> s<sup>−1</sup></b></div><p>You can also find <i>k</i> = 3.20 × 10<sup>−5</sup> ÷ (0.050 × 0.10<sup>2</sup>) = 0.064 <span class="unit">dm6 mol-2 s-1</span> and then rate = 0.064 × 0.20 × 0.20<sup>2</sup>.</p>
      solution: "<div class=\"worked__math\">1 → 2: [X] × 2, 속도 × 2: X에 대해 1차</div><div class=\"worked__math\">1 → 3: [Y] × 3, 속도 × 9 = 3<sup>2</sup>: Y에 대해 2차</div><div class=\"worked__math\">속도 = <i>k</i>[X][Y]<sup>2</sup></div><div class=\"worked__math\">1 → 4: 속도 × 4 × 2<sup>2</sup> = × 16</div><div class=\"worked__math\">속도 = 16 × 3.20 × 10<sup>−5</sup> = <b>5.12 × 10<sup>−4</sup> mol dm<sup>−3</sup> s<sup>−1</sup></b></div><p><i>k</i> = 3.20 × 10<sup>−5</sup> ÷ (0.050 × 0.10<sup>2</sup>) = 0.064 <span class=\"unit\">dm6 mol-2 s-1</span>을 구한 다음 속도 = 0.064 × 0.20 × 0.20<sup>2</sup>으로 구해도 돼요.</p>",
    },

    // ── r2-2h-q006 · mcq · exam · AHL · Reactivity 2.2.9 · 1 mark
    "r2-2h-q006": {
      // EN: <p>A reaction between P and Q is known to be first order with respect to P. In two experiments at the same temperature, <strong>both</strong> [P] and [Q] were doubled, and the initial rate increased by a factor of 8.</p><p>What is the order with respect to Q?</p>
      stem: "<p>P와 Q의 반응이 P에 대해 1차인 것으로 알려져 있어요. 같은 온도에서 한 실험에서 [P]와 [Q]를 <strong>둘 다</strong> 2배로 했더니 초기 속도가 8배가 되었어요.</p><p>Q에 대한 차수는 얼마일까요?</p>",
      options: [
        // EN: 0
        "0",
        // EN: 1
        "1",
        // EN: 2
        "2",
        // EN: 3
        "3",
      ],
      hints: [
        // EN: Doubling [P] alone multiplies the rate by 2<sup>1</sup> = 2.
        "[P]만 2배로 하면 속도는 2<sup>1</sup> = 2배가 돼요.",
        // EN: The rest of the factor of 8 must come from Q: 8 ÷ 2 = 2<sup>n</sup>.
        "배수 8의 나머지는 Q에서 나와야 해요. 8 ÷ 2 = 2<sup>n</sup>.",
      ],
      // EN: <div class="worked__math">factor from P = 2<sup>1</sup> = 2</div><div class="worked__math">factor from Q = 8 ÷ 2 = 4 = 2<sup>2</sup></div><p>So the reaction is <strong>second order</strong> with respect to Q.</p>
      solution: "<div class=\"worked__math\">P에 의한 배수 = 2<sup>1</sup> = 2</div><div class=\"worked__math\">Q에 의한 배수 = 8 ÷ 2 = 4 = 2<sup>2</sup></div><p>따라서 이 반응은 Q에 대해 <strong>2차</strong>예요.</p>",
      misconception: {
        // EN (option A): If Q were zero order, doubling both concentrations would only double the rate (from P).
        "0": "Q가 0차이면 두 농도를 모두 2배로 해도 속도는 (P 때문에) 2배만 돼요.",
        // EN (option B): With first order in both, the rate would rise 2 × 2 = 4 times, not 8.
        "1": "둘 다 1차이면 속도는 2 × 2 = 4배가 되지, 8배가 되지 않아요.",
        // EN (option D): You may have divided 8 by 2 and then added 1, or forgotten the contribution from P. Also, only orders 0, 1 and 2 are used for a single reactant here.
        "3": "8을 2로 나눈 다음 1을 더했거나 P의 영향을 잊은 것일 수 있어요. 또 여기서는 한 반응물의 차수로 0, 1, 2만 써요.",
      },
    },

    // ── r2-2h-q007 · short · exam · AHL · Reactivity 2.2.9 · 3 marks
    "r2-2h-q007": {
      // EN: <p>Bromate(V) ions react with bromide ions in acid. A student finds these initial rates at 25 °C:</p><div class="table-scroll"><table class="data"><caption>Initial rates (given data)</caption><thead><tr><th scope="col">Experiment</th><th scope="col" class="num">[<span class="chem">BrO3-</span>] / <span class="unit">mol dm-3</span></th><th scope="col" class="num">[<span class="chem">Br-</span>] / <span class="unit">mol dm-3</span></th><th scope="col" class="num">[<span class="chem">H+</span>] / <span class="unit">mol dm-3</span></th><th scope="col" class="num">Initial rate / <span class="unit">mol dm-3 s-1</span></th></tr></thead><tbody><tr><th scope="row">1</th><td class="num">0.010</td><td class="num">0.050</td><td class="num">0.10</td><td class="num">1.2 × 10<sup>−5</sup></td></tr><tr><th scope="row">2</th><td class="num">0.020</td><td class="num">0.050</td><td class="num">0.10</td><td class="num">2.4 × 10<sup>−5</sup></td></tr><tr><th scope="row">3</th><td class="num">0.020</td><td class="num">0.10</td><td class="num">0.10</td><td class="num">4.8 × 10<sup>−5</sup></td></tr><tr><th scope="row">4</th><td class="num">0.010</td><td class="num">0.050</td><td class="num">0.20</td><td class="num">4.8 × 10<sup>−5</sup></td></tr></tbody></table></div><p>Deduce the rate equation. Show how you used the data.</p>
      stem: "<p>브로민산(V) 이온이 산성 용액에서 브로민화 이온과 반응해요. 한 학생이 25 °C에서 다음 초기 속도를 얻었어요.</p><div class=\"table-scroll\"><table class=\"data\"><caption>초기 속도(주어진 자료)</caption><thead><tr><th scope=\"col\">실험</th><th scope=\"col\" class=\"num\">[<span class=\"chem\">BrO3-</span>] / <span class=\"unit\">mol dm-3</span></th><th scope=\"col\" class=\"num\">[<span class=\"chem\">Br-</span>] / <span class=\"unit\">mol dm-3</span></th><th scope=\"col\" class=\"num\">[<span class=\"chem\">H+</span>] / <span class=\"unit\">mol dm-3</span></th><th scope=\"col\" class=\"num\">초기 속도 / <span class=\"unit\">mol dm-3 s-1</span></th></tr></thead><tbody><tr><th scope=\"row\">1</th><td class=\"num\">0.010</td><td class=\"num\">0.050</td><td class=\"num\">0.10</td><td class=\"num\">1.2 × 10<sup>−5</sup></td></tr><tr><th scope=\"row\">2</th><td class=\"num\">0.020</td><td class=\"num\">0.050</td><td class=\"num\">0.10</td><td class=\"num\">2.4 × 10<sup>−5</sup></td></tr><tr><th scope=\"row\">3</th><td class=\"num\">0.020</td><td class=\"num\">0.10</td><td class=\"num\">0.10</td><td class=\"num\">4.8 × 10<sup>−5</sup></td></tr><tr><th scope=\"row\">4</th><td class=\"num\">0.010</td><td class=\"num\">0.050</td><td class=\"num\">0.20</td><td class=\"num\">4.8 × 10<sup>−5</sup></td></tr></tbody></table></div><p>속도 식을 추론하시오 (deduce). 자료를 어떻게 이용했는지 보이시오.</p>",
      hints: [
        // EN: Find pairs of experiments in which only one concentration changes.
        "농도 하나만 달라지는 실험 쌍을 찾으세요.",
        // EN: For Br⁻, use experiments 2 and 3, not 1 and 3: in 1 and 3 two concentrations change.
        "Br⁻에는 실험 1과 3이 아니라 2와 3을 쓰세요. 1과 3에서는 농도 두 개가 달라져요.",
      ],
      // EN: <p>Experiments 1 and 3 cannot be used for Br⁻ on their own, because [<span class="chem">BrO3-</span>] also changes. Use 2 and 3.</p><div class="worked__math">1 → 2: rate × 2 when [BrO<sub>3</sub><sup>−</sup>] × 2: order 1</div><div class="worked__math">2 → 3: rate × 2 when [Br<sup>−</sup>] × 2: order 1</div><div class="worked__math">1 → 4: rate × 4 when [H<sup>+</sup>] × 2: order 2</div><p>rate = <i>k</i>[BrO<sub>3</sub><sup>−</sup>][Br<sup>−</sup>][H<sup>+</sup>]<sup>2</sup>, fourth order overall. Each order is 2 or less, as the course requires; the overall order can be larger.</p>
      solution: "<p>실험 1과 3은 [<span class=\"chem\">BrO3-</span>]도 달라지므로 Br⁻에는 단독으로 쓸 수 없어요. 2와 3을 쓰세요.</p><div class=\"worked__math\">1 → 2: [BrO<sub>3</sub><sup>−</sup>] × 2일 때 속도 × 2: 1차</div><div class=\"worked__math\">2 → 3: [Br<sup>−</sup>] × 2일 때 속도 × 2: 1차</div><div class=\"worked__math\">1 → 4: [H<sup>+</sup>] × 2일 때 속도 × 4: 2차</div><p>속도 = <i>k</i>[BrO<sub>3</sub><sup>−</sup>][Br<sup>−</sup>][H<sup>+</sup>]<sup>2</sup>, 전체 4차예요. 한 반응물의 차수는 교육과정대로 2 이하이고, 전체 차수는 더 커질 수 있어요.</p>",
      // EN: <p>1 → 2: [<span class="chem">BrO3-</span>] doubles and the rate doubles, so first order in <span class="chem">BrO3-</span>.</p><p>2 → 3: [<span class="chem">Br-</span>] doubles and the rate doubles, so first order in <span class="chem">Br-</span>.</p><p>1 → 4: [<span class="chem">H+</span>] doubles and the rate is 4 times bigger, so second order in <span class="chem">H+</span>.</p><p>rate = <i>k</i>[<span class="chem">BrO3-</span>][<span class="chem">Br-</span>][<span class="chem">H+</span>]<sup>2</sup></p>
      answer: "<p>1 → 2: [<span class=\"chem\">BrO3-</span>]가 2배가 되고 속도도 2배가 되므로 <span class=\"chem\">BrO3-</span>에 대해 1차.</p><p>2 → 3: [<span class=\"chem\">Br-</span>]가 2배가 되고 속도도 2배가 되므로 <span class=\"chem\">Br-</span>에 대해 1차.</p><p>1 → 4: [<span class=\"chem\">H+</span>]가 2배가 되고 속도가 4배가 되므로 <span class=\"chem\">H+</span>에 대해 2차.</p><p>속도 = <i>k</i>[<span class=\"chem\">BrO3-</span>][<span class=\"chem\">Br-</span>][<span class=\"chem\">H+</span>]<sup>2</sup></p>",
      markscheme: [
        // EN: First order in BrO₃⁻ AND first order in Br⁻, each with the pair of experiments used (1 and 2; 2 and 3).
        "BrO₃⁻에 대해 1차이고 Br⁻에 대해 1차이며, 각각 사용한 실험 쌍을 밝힘(1과 2, 2와 3).",
        // EN: Second order in H⁺, from experiments 1 and 4 (rate × 4 when [H⁺] × 2).
        "실험 1과 4에서 H⁺에 대해 2차([H⁺] × 2일 때 속도 × 4).",
        // EN: rate = k[BrO₃⁻][Br⁻][H⁺]² (accept ECF from wrong orders).
        "속도 = k[BrO₃⁻][Br⁻][H⁺]² (틀린 차수에서 이어진 경우 ECF 인정).",
      ],
    },

    // ── r2-2h-q008 · numeric · challenge · AHL · Reactivity 2.2.9 · 2 marks
    "r2-2h-q008": {
      // EN: <p>A reaction has the rate equation rate = <i>k</i>[A][B]<sup>2</sup>, with <i>k</i> = 1.20 <span class="unit">dm6 mol-2 s-1</span> at 298 K.</p><p>In one experiment at 298 K, [A] = 0.150 <span class="unit">mol dm-3</span> and the initial rate is 2.70 × 10<sup>−4</sup> <span class="unit">mol dm-3 s-1</span>. Calculate the concentration of B, in <span class="unit">mol dm-3</span>.</p>
      stem: "<p>어떤 반응의 속도 식이 속도 = <i>k</i>[A][B]<sup>2</sup>이고, 298 K에서 <i>k</i> = 1.20 <span class=\"unit\">dm6 mol-2 s-1</span>이에요.</p><p>298 K에서의 한 실험에서 [A] = 0.150 <span class=\"unit\">mol dm-3</span>이고 초기 속도는 2.70 × 10<sup>−4</sup> <span class=\"unit\">mol dm-3 s-1</span>이에요. B의 농도를 <span class=\"unit\">mol dm-3</span> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: Rearrange: [B]<sup>2</sup> = rate ÷ (<i>k</i>[A]).
        "정리하면 [B]<sup>2</sup> = 속도 ÷ (<i>k</i>[A])예요.",
        // EN: Do not forget to take the square root at the end.
        "마지막에 제곱근을 취하는 것을 잊지 마세요.",
      ],
      // EN: <div class="worked__math">[B]<sup>2</sup> = 2.70 × 10<sup>−4</sup> ÷ (1.20 × 0.150) = 1.50 × 10<sup>−3</sup></div><div class="worked__math">[B] = √(1.50 × 10<sup>−3</sup>) = <b>0.0387 mol dm<sup>−3</sup></b></div>
      solution: "<div class=\"worked__math\">[B]<sup>2</sup> = 2.70 × 10<sup>−4</sup> ÷ (1.20 × 0.150) = 1.50 × 10<sup>−3</sup></div><div class=\"worked__math\">[B] = √(1.50 × 10<sup>−3</sup>) = <b>0.0387 mol dm<sup>−3</sup></b></div>",
    },

    // ── r2-2h-q009 · mcq · foundation · AHL · Reactivity 2.2.10 · 1 mark
    "r2-2h-q009": {
      // EN: <p>A graph of rate against [A] is a horizontal straight line. What is the order with respect to A?</p>
      stem: "<p>속도–[A] 그래프가 수평 직선이에요. A에 대한 차수는 얼마일까요?</p>",
      options: [
        // EN: 1
        "1",
        // EN: 0
        "0",
        // EN: 2
        "2",
        // EN: It cannot be found from this graph.
        "이 그래프로는 알 수 없다.",
      ],
      hints: [
        // EN: What happens to the rate when [A] doubles, if the line is horizontal?
        "선이 수평이라면 [A]를 2배로 할 때 속도는 어떻게 될까요?",
      ],
      // EN: <p>The rate is the same at every concentration of A, so rate = <i>k</i>[A]<sup>0</sup> = <i>k</i>. The reaction is <strong>zero order</strong> in A.</p>
      solution: "<p>A의 어느 농도에서나 속도가 같으므로 속도 = <i>k</i>[A]<sup>0</sup> = <i>k</i>예요. 이 반응은 A에 대해 <strong>0차</strong>예요.</p>",
      misconception: {
        // EN (option A): First order gives a straight line on this graph, but it slopes up from the origin: rate ∝ [A].
        "0": "1차는 이 그래프에서 직선이지만, 원점에서 위로 올라가는 직선이에요. 속도 ∝ [A].",
        // EN (option C): Second order gives an upward curve through the origin.
        "2": "2차는 원점을 지나는 위로 휜 곡선이에요.",
        // EN (option D): The rate–[A] graph is the most direct way to see the order. A horizontal line means the rate does not change with [A].
        "3": "속도–[A] 그래프는 차수를 가장 바로 알 수 있는 그래프예요. 수평선은 속도가 [A]에 따라 변하지 않는다는 뜻이에요.",
      },
    },

    // ── r2-2h-q010 · mcq · foundation · AHL · Reactivity 2.2.10 · 1 mark
    "r2-2h-q010": {
      // EN: <p>A graph of [A] against time is a straight line with a negative gradient, until A is used up. What is the order with respect to A?</p>
      stem: "<p>[A]–시간 그래프가 A가 다 소모될 때까지 기울기가 음수인 직선이에요. A에 대한 차수는 얼마일까요?</p>",
      options: [
        // EN: 1
        "1",
        // EN: 0
        "0",
        // EN: 2
        "2",
        // EN: It depends on the starting concentration.
        "처음 농도에 따라 다르다.",
      ],
      hints: [
        // EN: The gradient of a concentration–time graph is minus the rate.
        "농도–시간 그래프의 기울기는 속도에 마이너스를 붙인 값이에요.",
        // EN: A straight line has the same gradient everywhere. What does that say about the rate as [A] falls?
        "직선은 어디서나 기울기가 같아요. [A]가 줄 때 속도가 어떻다는 뜻일까요?",
      ],
      // EN: <p>A constant gradient means a constant rate, even though [A] is falling. The rate does not depend on [A], so the reaction is <strong>zero order</strong> in A.</p>
      solution: "<p>기울기가 일정하면 [A]가 줄어도 속도가 일정하다는 뜻이에요. 속도가 [A]에 따라 달라지지 않으므로 이 반응은 A에 대해 <strong>0차</strong>예요.</p>",
      misconception: {
        // EN (option A): This confuses the two graphs. A <em>rate–[A]</em> straight line through the origin means first order. On a concentration–time graph, first order gives a curve.
        "0": "두 그래프를 헷갈린 거예요. <em>속도–[A]</em> 그래프에서 원점을 지나는 직선이 1차예요. 농도–시간 그래프에서는 1차가 곡선이에요.",
        // EN (option C): Second order gives a curve that is steep at first and then levels off.
        "2": "2차는 처음에는 가파르다가 나중에 평평해지는 곡선이에요.",
        // EN (option D): The shape tells you the order, whatever the starting concentration.
        "3": "처음 농도와 상관없이 그래프의 모양이 차수를 알려 줘요.",
      },
    },

    // ── r2-2h-q011 · numeric · foundation · AHL · Reactivity 2.2.10 · 1 mark
    "r2-2h-q011": {
      // EN: <p>What is the overall order of a reaction with the rate equation rate = <i>k</i>[X][Y]<sup>2</sup>?</p>
      stem: "<p>속도 식이 속도 = <i>k</i>[X][Y]<sup>2</sup>인 반응의 전체 차수는 얼마일까요?</p>",
      hints: [
        // EN: The overall order is the sum of the individual orders.
        "전체 차수는 각 차수의 합이에요.",
      ],
      // EN: <div class="worked__math">overall order = 1 + 2 = <b>3</b></div>
      solution: "<div class=\"worked__math\">전체 차수 = 1 + 2 = <b>3</b></div>",
    },

    // ── r2-2h-q012 · multi · exam · AHL · Reactivity 2.2.10 · 1 mark
    "r2-2h-q012": {
      // EN: <p>A reaction is second order with respect to A and zero order with respect to everything else. Which statements are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>어떤 반응이 A에 대해 2차이고 나머지 모든 것에 대해 0차예요. 옳은 설명은 무엇일까요? <strong>해당하는 것을 모두</strong> 고르세요.</p>",
      options: [
        // EN: A graph of rate against [A] is a curve through the origin that gets steeper.
        "속도–[A] 그래프는 원점을 지나며 점점 가팔라지는 곡선이다.",
        // EN: Halving [A] halves the rate.
        "[A]를 절반으로 하면 속도도 절반이 된다.",
        // EN: A graph of [A] against time is a curve whose gradient becomes less steep with time.
        "[A]–시간 그래프는 시간이 지날수록 기울기가 완만해지는 곡선이다.",
        // EN: The units of <i>k</i> are <span class="unit">dm3 mol-1 s-1</span>.
        "<i>k</i>의 단위는 <span class=\"unit\">dm3 mol-1 s-1</span>이다.",
        // EN: A graph of [A] against time is a straight line.
        "[A]–시간 그래프는 직선이다.",
      ],
      hints: [
        // EN: rate = <i>k</i>[A]<sup>2</sup>. What does a factor of ½ do?
        "속도 = <i>k</i>[A]<sup>2</sup>이에요. ½배를 하면 어떻게 될까요?",
        // EN: Work out the units from <i>k</i> = rate ÷ [A]<sup>2</sup>.
        "<i>k</i> = 속도 ÷ [A]<sup>2</sup>에서 단위를 구하세요.",
      ],
      // EN: <p>rate = <i>k</i>[A]<sup>2</sup>: the rate–[A] graph is a parabola through the origin; the [A]–time curve gets less steep as [A] falls; halving [A] quarters the rate; <i>k</i> = <span class="unit">mol dm-3 s-1</span> ÷ (<span class="unit">mol dm-3</span>)<sup>2</sup> = <span class="unit">dm3 mol-1 s-1</span>.</p>
      solution: "<p>속도 = <i>k</i>[A]<sup>2</sup>이므로 속도–[A] 그래프는 원점을 지나는 포물선이에요. [A]–시간 곡선은 [A]가 줄면 기울기가 완만해져요. [A]를 절반으로 하면 속도는 4분의 1이 돼요. <i>k</i> = <span class=\"unit\">mol dm-3 s-1</span> ÷ (<span class=\"unit\">mol dm-3</span>)<sup>2</sup> = <span class=\"unit\">dm3 mol-1 s-1</span>이에요.</p>",
      misconception: {
        // EN (option B): Halving [A] makes the rate (½)<sup>2</sup> = ¼ as big for a second-order reaction.
        "1": "2차 반응에서 [A]를 절반으로 하면 속도는 (½)<sup>2</sup> = ¼배가 돼요.",
        // EN (option E): Only a zero-order reaction gives a straight concentration–time line.
        "4": "0차 반응만 농도–시간 그래프가 직선이에요.",
      },
    },

    // ── r2-2h-q013 · mcq · exam · AHL · Reactivity 2.2.10 · 1 mark
    "r2-2h-q013": {
      // EN: <p>In the reaction A + B → C, tripling [B] while [A] stays the same does not change the initial rate. Which statement is correct?</p>
      stem: "<p>반응 A + B → C에서 [A]는 그대로 두고 [B]를 3배로 해도 초기 속도가 변하지 않아요. 옳은 설명은 무엇일까요?</p>",
      options: [
        // EN: B does not take part in the reaction.
        "B는 반응에 참여하지 않는다.",
        // EN: B must be a catalyst.
        "B는 촉매일 수밖에 없다.",
        // EN: B does not take part in the rate-determining step or in any step before it.
        "B는 속도 결정 단계와 그 앞의 어느 단계에도 참여하지 않는다.",
        // EN: The reaction is zero order overall.
        "이 반응은 전체 0차이다.",
      ],
      hints: [
        // EN: Zero order means [B] does not affect the rate.
        "0차는 [B]가 속도에 영향을 주지 않는다는 뜻이에요.",
        // EN: Which steps of a mechanism control the rate?
        "메커니즘의 어느 단계가 속도를 정할까요?",
      ],
      // EN: <p>The reaction is zero order in B. B is consumed, but only in a fast step after the rate-determining step, so its concentration does not affect the rate.</p>
      solution: "<p>이 반응은 B에 대해 0차예요. B는 소모되지만 속도 결정 단계 뒤의 빠른 단계에서만 소모되므로, B의 농도는 속도에 영향을 주지 않아요.</p>",
      misconception: {
        // EN (option A): B is in the equation, so it is used up. It just reacts in a fast step after the slow step.
        "0": "B는 반응식에 있으므로 소모돼요. 느린 단계 뒤의 빠른 단계에서 반응할 뿐이에요.",
        // EN (option B): A catalyst is not used up, but B appears in the overall equation as a reactant.
        "1": "촉매는 소모되지 않지만, B는 전체 반응식에 반응물로 나타나 있어요.",
        // EN (option D): Only B is zero order. The rate may still depend on [A].
        "3": "B만 0차예요. 속도는 여전히 [A]에 따라 달라질 수 있어요.",
      },
    },

    // ── r2-2h-q014 · numeric · exam · AHL · Reactivity 2.2.10 · 2 marks
    "r2-2h-q014": {
      // EN: <p>A graph of initial rate against [A] is a straight line through the origin. It passes through the point [A] = 0.400 <span class="unit">mol dm-3</span>, rate = 2.00 × 10<sup>−3</sup> <span class="unit">mol dm-3 s-1</span>.</p><p>Deduce the order with respect to A and calculate the value of <i>k</i>, in <span class="unit">s-1</span>.</p>
      stem: "<p>초기 속도–[A] 그래프가 원점을 지나는 직선이에요. 이 직선은 [A] = 0.400 <span class=\"unit\">mol dm-3</span>, 속도 = 2.00 × 10<sup>−3</sup> <span class=\"unit\">mol dm-3 s-1</span>인 점을 지나요.</p><p>A에 대한 차수를 추론하고 (deduce), <i>k</i>의 값을 <span class=\"unit\">s-1</span> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: A straight line through the origin means rate ∝ [A].
        "원점을 지나는 직선은 속도 ∝ [A]를 뜻해요.",
        // EN: For a first-order reaction, <i>k</i> is the gradient of the rate–[A] line.
        "1차 반응에서 <i>k</i>는 속도–[A] 직선의 기울기예요.",
      ],
      // EN: <p>Straight line through the origin: first order, rate = <i>k</i>[A].</p><div class="worked__math"><i>k</i> = gradient = 2.00 × 10<sup>−3</sup> ÷ 0.400 = <b>5.00 × 10<sup>−3</sup> s<sup>−1</sup></b></div>
      solution: "<p>원점을 지나는 직선이므로 1차이고, 속도 = <i>k</i>[A]예요.</p><div class=\"worked__math\"><i>k</i> = 기울기 = 2.00 × 10<sup>−3</sup> ÷ 0.400 = <b>5.00 × 10<sup>−3</sup> s<sup>−1</sup></b></div>",
    },

    // ── r2-2h-q015 · mcq · challenge · AHL · Reactivity 2.2.10 · 1 mark
    "r2-2h-q015": {
      // EN: <p>The rate of a reaction was measured at three concentrations of A. All other conditions were kept the same.</p><div class="table-scroll"><table class="data"><caption>Rates at three concentrations (given data)</caption><thead><tr><th scope="col">Run</th><th scope="col" class="num">[A] / <span class="unit">mol dm-3</span></th><th scope="col" class="num">Rate / <span class="unit">mol dm-3 s-1</span></th></tr></thead><tbody><tr><th scope="row">1</th><td class="num">0.10</td><td class="num">1.2 × 10<sup>−4</sup></td></tr><tr><th scope="row">2</th><td class="num">0.20</td><td class="num">4.8 × 10<sup>−4</sup></td></tr><tr><th scope="row">3</th><td class="num">0.30</td><td class="num">1.08 × 10<sup>−3</sup></td></tr></tbody></table></div><p>Which pair of graph shapes fits this reaction?</p>
      stem: "<p>A의 농도 세 가지에서 반응 속도를 측정했어요. 다른 조건은 모두 같게 했어요.</p><div class=\"table-scroll\"><table class=\"data\"><caption>세 농도에서의 속도(주어진 자료)</caption><thead><tr><th scope=\"col\">실행</th><th scope=\"col\" class=\"num\">[A] / <span class=\"unit\">mol dm-3</span></th><th scope=\"col\" class=\"num\">속도 / <span class=\"unit\">mol dm-3 s-1</span></th></tr></thead><tbody><tr><th scope=\"row\">1</th><td class=\"num\">0.10</td><td class=\"num\">1.2 × 10<sup>−4</sup></td></tr><tr><th scope=\"row\">2</th><td class=\"num\">0.20</td><td class=\"num\">4.8 × 10<sup>−4</sup></td></tr><tr><th scope=\"row\">3</th><td class=\"num\">0.30</td><td class=\"num\">1.08 × 10<sup>−3</sup></td></tr></tbody></table></div><p>이 반응에 맞는 그래프 모양의 쌍은 무엇일까요?</p>",
      options: [
        // EN: [A]–time: curve. Rate–[A]: curve through the origin that gets steeper.
        "[A]–시간: 곡선. 속도–[A]: 원점을 지나며 점점 가팔라지는 곡선.",
        // EN: [A]–time: straight line sloping down. Rate–[A]: horizontal line.
        "[A]–시간: 아래로 기울어진 직선. 속도–[A]: 수평선.",
        // EN: [A]–time: curve. Rate–[A]: straight line through the origin.
        "[A]–시간: 곡선. 속도–[A]: 원점을 지나는 직선.",
        // EN: [A]–time: straight line sloping down. Rate–[A]: curve through the origin that gets steeper.
        "[A]–시간: 아래로 기울어진 직선. 속도–[A]: 원점을 지나며 점점 가팔라지는 곡선.",
      ],
      hints: [
        // EN: Compare runs 1 and 2, then 1 and 3: [A] × 2 and × 3. What happens to the rate?
        "실행 1과 2, 그리고 1과 3을 비교하세요. [A] × 2와 × 3일 때 속도는 어떻게 될까요?",
        // EN: A rate that depends on [A] falls as A is used up, so the [A]–time graph cannot be straight.
        "[A]에 따라 달라지는 속도는 A가 소모되면 줄어들므로 [A]–시간 그래프는 직선일 수 없어요.",
      ],
      // EN: <div class="worked__math">[A] × 2, rate × 4; [A] × 3, rate × 9: second order</div><p>Second order: the rate–[A] graph is a parabola through the origin, and the [A]–time graph is a curve that falls steeply and then levels off.</p>
      solution: "<div class=\"worked__math\">[A] × 2, 속도 × 4. [A] × 3, 속도 × 9: 2차</div><p>2차: 속도–[A] 그래프는 원점을 지나는 포물선이고, [A]–시간 그래프는 가파르게 내려가다가 평평해지는 곡선이에요.</p>",
      misconception: {
        // EN (option B): These are the zero-order shapes, but the rate clearly changes with [A].
        "1": "0차의 모양이지만, 속도는 분명히 [A]에 따라 달라지고 있어요.",
        // EN (option C): For first order the rate would double from run 1 to run 2. Here it rises 4 times.
        "2": "1차라면 실행 1에서 2로 갈 때 속도가 2배가 돼요. 여기서는 4배가 돼요.",
        // EN (option D): A straight [A]–time line means a constant rate, which cannot happen if the rate depends on [A].
        "3": "[A]–시간 직선은 속도가 일정하다는 뜻인데, 속도가 [A]에 따라 달라진다면 그럴 수 없어요.",
      },
    },

    // ── r2-2h-q016 · mcq · foundation · AHL · Reactivity 2.2.11 · 1 mark
    "r2-2h-q016": {
      // EN: <p>What are the units of the rate constant for a reaction that is first order overall? Time is measured in seconds.</p>
      stem: "<p>전체 1차인 반응의 속도 상수의 단위는 무엇일까요? 시간은 초 단위로 재요.</p>",
      options: [
        // EN: <span class="unit">mol dm-3 s-1</span>
        "<span class=\"unit\">mol dm-3 s-1</span>",
        // EN: <span class="unit">dm3 mol-1 s-1</span>
        "<span class=\"unit\">dm3 mol-1 s-1</span>",
        // EN: <span class="unit">s-1</span>
        "<span class=\"unit\">s-1</span>",
        // EN: <span class="unit">mol dm-3 s</span>
        "<span class=\"unit\">mol dm-3 s</span>",
      ],
      hints: [
        // EN: <i>k</i> = rate ÷ [A].
        "<i>k</i> = 속도 ÷ [A].",
        // EN: Cancel <span class="unit">mol dm-3</span> from the top and bottom.
        "분자와 분모의 <span class=\"unit\">mol dm-3</span>을 약분하세요.",
      ],
      // EN: <div class="worked__math"><i>k</i> = mol dm<sup>−3</sup> s<sup>−1</sup> ÷ mol dm<sup>−3</sup> = <b>s<sup>−1</sup></b></div>
      solution: "<div class=\"worked__math\"><i>k</i> = mol dm<sup>−3</sup> s<sup>−1</sup> ÷ mol dm<sup>−3</sup> = <b>s<sup>−1</sup></b></div>",
      misconception: {
        // EN (option A): These are the units of rate itself, which is also the unit of k for a zero-order reaction.
        "0": "속도 자체의 단위예요. 0차 반응의 k의 단위이기도 해요.",
        // EN (option B): These are the units for a second-order reaction.
        "1": "2차 반응의 단위예요.",
        // EN (option D): This turns s<sup>−1</sup> upside down. Rate is per second, so k must contain s<sup>−1</sup>.
        "3": "s<sup>−1</sup>을 거꾸로 쓴 거예요. 속도는 초당이므로 k에는 s<sup>−1</sup>이 들어 있어야 해요.",
      },
    },

    // ── r2-2h-q017 · mcq · foundation · AHL · Reactivity 2.2.11 · 1 mark
    "r2-2h-q017": {
      // EN: <p>Which change alters the value of the rate constant, <i>k</i>, for a reaction?</p>
      stem: "<p>반응의 속도 상수 <i>k</i>의 값을 바꾸는 것은 무엇일까요?</p>",
      options: [
        // EN: Increasing the concentration of a reactant
        "반응물의 농도를 높인다",
        // EN: Using smaller volumes of the same solutions
        "같은 용액을 더 적은 부피로 쓴다",
        // EN: Measuring the rate after a longer time
        "더 오랜 시간이 지난 뒤에 속도를 측정한다",
        // EN: Increasing the temperature
        "온도를 높인다",
      ],
      hints: [
        // EN: k is called a constant because it stays the same when concentrations change.
        "k를 상수라고 부르는 것은 농도가 바뀌어도 그대로이기 때문이에요.",
      ],
      // EN: <p><i>k</i> depends on temperature (and on the activation energy, so a catalyst changes it too). It does not depend on concentration. A higher temperature gives a larger <i>k</i>.</p>
      solution: "<p><i>k</i>는 온도에 따라 달라져요(활성화 에너지에도 따라 달라지므로 촉매도 k를 바꿔요). 농도에는 따라 달라지지 않아요. 온도가 높을수록 <i>k</i>가 커요.</p>",
      misconception: {
        // EN (option A): Concentration changes the rate, but k is the constant that links rate to concentration. It does not depend on concentration.
        "0": "농도는 속도를 바꾸지만, k는 속도와 농도를 연결하는 상수예요. 농도에 따라 달라지지 않아요.",
        // EN (option B): The volume of solution used does not change the concentrations or the temperature, so k is unchanged.
        "1": "쓰는 용액의 부피는 농도나 온도를 바꾸지 않으므로 k는 그대로예요.",
        // EN (option C): The rate falls as reactants are used up, but k stays the same at a fixed temperature.
        "2": "반응물이 소모되면 속도는 줄지만, 온도가 일정하면 k는 그대로예요.",
      },
    },

    // ── r2-2h-q018 · numeric · exam · AHL · Reactivity 2.2.11 · 2 marks
    "r2-2h-q018": {
      // EN: <p>A reaction has the rate equation rate = <i>k</i>[A][B]. When [A] = 0.040 <span class="unit">mol dm-3</span> and [B] = 0.025 <span class="unit">mol dm-3</span>, the rate is 1.30 × 10<sup>−4</sup> <span class="unit">mol dm-3 s-1</span>.</p><p>Calculate the value of <i>k</i>, in <span class="unit">dm3 mol-1 s-1</span>.</p>
      stem: "<p>어떤 반응의 속도 식이 속도 = <i>k</i>[A][B]예요. [A] = 0.040 <span class=\"unit\">mol dm-3</span>, [B] = 0.025 <span class=\"unit\">mol dm-3</span>일 때 속도는 1.30 × 10<sup>−4</sup> <span class=\"unit\">mol dm-3 s-1</span>이에요.</p><p><i>k</i>의 값을 <span class=\"unit\">dm3 mol-1 s-1</span> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: <i>k</i> = rate ÷ ([A][B]).
        "<i>k</i> = 속도 ÷ ([A][B]).",
        // EN: 0.040 × 0.025 = 1.0 × 10<sup>−3</sup>.
        "0.040 × 0.025 = 1.0 × 10<sup>−3</sup>.",
      ],
      // EN: <div class="worked__math"><i>k</i> = 1.30 × 10<sup>−4</sup> ÷ (0.040 × 0.025)</div><div class="worked__math"><i>k</i> = 1.30 × 10<sup>−4</sup> ÷ 1.0 × 10<sup>−3</sup> = <b>0.13 dm<sup>3</sup> mol<sup>−1</sup> s<sup>−1</sup></b></div>
      solution: "<div class=\"worked__math\"><i>k</i> = 1.30 × 10<sup>−4</sup> ÷ (0.040 × 0.025)</div><div class=\"worked__math\"><i>k</i> = 1.30 × 10<sup>−4</sup> ÷ 1.0 × 10<sup>−3</sup> = <b>0.13 dm<sup>3</sup> mol<sup>−1</sup> s<sup>−1</sup></b></div>",
    },

    // ── r2-2h-q019 · mcq · exam · AHL · Reactivity 2.2.11 · 1 mark
    "r2-2h-q019": {
      // EN: <p>The rate equation for a reaction is rate = <i>k</i>[NO]<sup>2</sup>[<span class="chem">O2</span>]. What are the units of <i>k</i>?</p>
      stem: "<p>어떤 반응의 속도 식이 속도 = <i>k</i>[NO]<sup>2</sup>[<span class=\"chem\">O2</span>]예요. <i>k</i>의 단위는 무엇일까요?</p>",
      options: [
        // EN: <span class="unit">dm3 mol-1 s-1</span>
        "<span class=\"unit\">dm3 mol-1 s-1</span>",
        // EN: <span class="unit">mol2 dm-6 s-1</span>
        "<span class=\"unit\">mol2 dm-6 s-1</span>",
        // EN: <span class="unit">dm6 mol-2 s-1</span>
        "<span class=\"unit\">dm6 mol-2 s-1</span>",
        // EN: <span class="unit">dm9 mol-3 s-1</span>
        "<span class=\"unit\">dm9 mol-3 s-1</span>",
      ],
      hints: [
        // EN: Overall order = 2 + 1 = 3.
        "전체 차수 = 2 + 1 = 3.",
        // EN: <i>k</i> = (mol dm<sup>−3</sup> s<sup>−1</sup>) ÷ (mol dm<sup>−3</sup>)<sup>3</sup>.
        "<i>k</i> = (mol dm<sup>−3</sup> s<sup>−1</sup>) ÷ (mol dm<sup>−3</sup>)<sup>3</sup>.",
      ],
      // EN: <div class="worked__math"><i>k</i> = mol dm<sup>−3</sup> s<sup>−1</sup> ÷ mol<sup>3</sup> dm<sup>−9</sup> = mol<sup>−2</sup> dm<sup>6</sup> s<sup>−1</sup></div><p>So the units are <strong>dm<sup>6</sup> mol<sup>−2</sup> s<sup>−1</sup></strong>.</p>
      solution: "<div class=\"worked__math\"><i>k</i> = mol dm<sup>−3</sup> s<sup>−1</sup> ÷ mol<sup>3</sup> dm<sup>−9</sup> = mol<sup>−2</sup> dm<sup>6</sup> s<sup>−1</sup></div><p>따라서 단위는 <strong>dm<sup>6</sup> mol<sup>−2</sup> s<sup>−1</sup></strong>이에요.</p>",
      misconception: {
        // EN (option A): These are the units for second order overall. This reaction is 2 + 1 = 3rd order overall.
        "0": "전체 2차 반응의 단위예요. 이 반응은 2 + 1 = 전체 3차예요.",
        // EN (option B): This is upside down. Dividing by (mol dm<sup>−3</sup>)<sup>3</sup> gives mol<sup>−2</sup> and dm<sup>+6</sup>.
        "1": "거꾸로 쓴 거예요. (mol dm<sup>−3</sup>)<sup>3</sup>으로 나누면 mol<sup>−2</sup>과 dm<sup>+6</sup>이 나와요.",
        // EN (option D): These are the units for a reaction that is fourth order overall. This reaction is 2 + 1 = 3rd order: divide by (mol dm<sup>−3</sup>)<sup>3</sup>, not by the fourth power.
        "3": "전체 4차 반응의 단위예요. 이 반응은 2 + 1 = 3차이므로 (mol dm<sup>−3</sup>)<sup>3</sup>으로 나누어야 하고, 4제곱으로 나누면 안 돼요.",
      },
    },

    // ── r2-2h-q020 · short · exam · AHL · Reactivity 2.2.11 · 2 marks
    "r2-2h-q020": {
      // EN: <p>The decomposition of hydrogen iodide has the rate equation rate = <i>k</i>[HI]<sup>2</sup>. Deduce the units of <i>k</i>, showing your working. Time is in seconds.</p>
      stem: "<p>아이오딘화 수소의 분해 반응의 속도 식은 속도 = <i>k</i>[HI]<sup>2</sup>이에요. <i>k</i>의 단위를 풀이 과정과 함께 추론하시오 (deduce). 시간은 초 단위예요.</p>",
      hints: [
        // EN: Rearrange the rate equation for k first.
        "먼저 속도 식을 k에 대해 정리하세요.",
        // EN: Cancel one mol dm<sup>−3</sup> from the top and the bottom.
        "분자와 분모에서 mol dm<sup>−3</sup> 하나를 약분하세요.",
      ],
      // EN: <div class="worked__math"><i>k</i> = mol dm<sup>−3</sup> s<sup>−1</sup> ÷ (mol dm<sup>−3</sup>)<sup>2</sup></div><div class="worked__math">= mol<sup>−1</sup> dm<sup>3</sup> s<sup>−1</sup> = <b>dm<sup>3</sup> mol<sup>−1</sup> s<sup>−1</sup></b></div>
      solution: "<div class=\"worked__math\"><i>k</i> = mol dm<sup>−3</sup> s<sup>−1</sup> ÷ (mol dm<sup>−3</sup>)<sup>2</sup></div><div class=\"worked__math\">= mol<sup>−1</sup> dm<sup>3</sup> s<sup>−1</sup> = <b>dm<sup>3</sup> mol<sup>−1</sup> s<sup>−1</sup></b></div>",
      // EN: <p><i>k</i> = rate ÷ [HI]<sup>2</sup> = (mol dm<sup>−3</sup> s<sup>−1</sup>) ÷ (mol dm<sup>−3</sup>)<sup>2</sup> = mol<sup>−1</sup> dm<sup>3</sup> s<sup>−1</sup>, which is dm<sup>3</sup> mol<sup>−1</sup> s<sup>−1</sup>.</p>
      answer: "<p><i>k</i> = 속도 ÷ [HI]<sup>2</sup> = (mol dm<sup>−3</sup> s<sup>−1</sup>) ÷ (mol dm<sup>−3</sup>)<sup>2</sup> = mol<sup>−1</sup> dm<sup>3</sup> s<sup>−1</sup>, 즉 dm<sup>3</sup> mol<sup>−1</sup> s<sup>−1</sup>이에요.</p>",
      markscheme: [
        // EN: Working: k = rate ÷ [HI]², with units (mol dm⁻³ s⁻¹) ÷ (mol dm⁻³)².
        "풀이 과정: k = 속도 ÷ [HI]², 단위는 (mol dm⁻³ s⁻¹) ÷ (mol dm⁻³)².",
        // EN: dm³ mol⁻¹ s⁻¹ (accept mol⁻¹ dm³ s⁻¹).
        "dm³ mol⁻¹ s⁻¹ (mol⁻¹ dm³ s⁻¹도 인정).",
      ],
    },

    // ── r2-2h-q021 · numeric · challenge · AHL · Reactivity 2.2.11 · 2 marks
    "r2-2h-q021": {
      // EN: <p>A reaction is first order in A and zero order in everything else. When [A] = 0.150 <span class="unit">mol dm-3</span>, the rate is 3.6 × 10<sup>−3</sup> <span class="unit">mol dm-3 min-1</span>.</p><p>Calculate <i>k</i> in <span class="unit">s-1</span>.</p>
      stem: "<p>어떤 반응이 A에 대해 1차이고 나머지 모든 것에 대해 0차예요. [A] = 0.150 <span class=\"unit\">mol dm-3</span>일 때 속도는 3.6 × 10<sup>−3</sup> <span class=\"unit\">mol dm-3 min-1</span>이에요.</p><p><i>k</i>를 <span class=\"unit\">s-1</span> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: First find <i>k</i> in <span class="unit">min-1</span>: <i>k</i> = rate ÷ [A].
        "먼저 <i>k</i>를 <span class=\"unit\">min-1</span> 단위로 구하세요. <i>k</i> = 속도 ÷ [A].",
        // EN: A rate “per minute” is 60 times bigger than the same rate “per second”, so divide by 60.
        "“분당” 속도는 같은 “초당” 속도보다 60배 커요. 그러니 60으로 나누세요.",
      ],
      // EN: <div class="worked__math"><i>k</i> = 3.6 × 10<sup>−3</sup> ÷ 0.150 = 0.024 min<sup>−1</sup></div><div class="worked__math"><i>k</i> = 0.024 ÷ 60 = <b>4.0 × 10<sup>−4</sup> s<sup>−1</sup></b></div><p>Multiplying by 60 instead of dividing is the usual slip. Something that happens 0.024 times per minute happens fewer times per second.</p>
      solution: "<div class=\"worked__math\"><i>k</i> = 3.6 × 10<sup>−3</sup> ÷ 0.150 = 0.024 min<sup>−1</sup></div><div class=\"worked__math\"><i>k</i> = 0.024 ÷ 60 = <b>4.0 × 10<sup>−4</sup> s<sup>−1</sup></b></div><p>60으로 나누지 않고 곱하는 것이 흔한 실수예요. 1분에 0.024번 일어나는 일은 1초에는 그보다 적게 일어나요.</p>",
    },

    // ── r2-2h-q022 · multi · challenge · AHL · Reactivity 2.2.11 · 1 mark
    "r2-2h-q022": {
      // EN: <p>Which statements about rate constants are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>속도 상수에 관한 설명 중 옳은 것은 무엇일까요? <strong>해당하는 것을 모두</strong> 고르세요.</p>",
      options: [
        // EN: For a zero-order reaction, <i>k</i> has the same units as the rate.
        "0차 반응에서 <i>k</i>는 속도와 단위가 같다.",
        // EN: If the rate equation is rate = <i>k</i>[A], <i>k</i> is the rate when [A] = 1 <span class="unit">mol dm-3</span>.
        "속도 식이 속도 = <i>k</i>[A]이면, <i>k</i>는 [A] = 1 <span class=\"unit\">mol dm-3</span>일 때의 속도이다.",
        // EN: Doubling [A] in a first-order reaction doubles <i>k</i>.
        "1차 반응에서 [A]를 2배로 하면 <i>k</i>도 2배가 된다.",
        // EN: The units of <i>k</i> tell you the overall order of the reaction.
        "<i>k</i>의 단위로 반응의 전체 차수를 알 수 있다.",
        // EN: A reaction with a larger <i>k</i> is always faster, whatever its order.
        "<i>k</i>가 더 큰 반응은 차수에 상관없이 항상 더 빠르다.",
      ],
      hints: [
        // EN: For zero order, rate = k.
        "0차에서는 속도 = k예요.",
        // EN: Each overall order gives a different set of units.
        "전체 차수마다 단위가 달라요.",
      ],
      // EN: <p>Zero order: rate = <i>k</i>, so they share units. For rate = <i>k</i>[A], putting [A] = 1 gives rate = <i>k</i> numerically. The units of <i>k</i> (s<sup>−1</sup>, dm<sup>3</sup> mol<sup>−1</sup> s<sup>−1</sup> …) fix the overall order. <i>k</i> does not change with concentration, and rate constants of different orders cannot be compared.</p>
      solution: "<p>0차: 속도 = <i>k</i>이므로 단위가 같아요. 속도 = <i>k</i>[A]에서 [A] = 1을 넣으면 수치상 속도 = <i>k</i>예요. <i>k</i>의 단위(s<sup>−1</sup>, dm<sup>3</sup> mol<sup>−1</sup> s<sup>−1</sup> …)가 전체 차수를 정해요. <i>k</i>는 농도에 따라 변하지 않고, 차수가 다른 반응의 속도 상수는 서로 비교할 수 없어요.</p>",
      misconception: {
        // EN (option C): Doubling [A] doubles the rate. k is unchanged; it changes only with temperature (or a catalyst).
        "2": "[A]를 2배로 하면 속도가 2배가 돼요. k는 그대로예요. k는 온도(또는 촉매)에 따라서만 달라져요.",
        // EN (option E): Values of k for different orders have different units, so they cannot be compared directly. The rate also depends on the concentrations.
        "4": "차수가 다른 반응의 k는 단위가 달라서 직접 비교할 수 없어요. 속도는 농도에도 따라 달라져요.",
      },
    },

    // ── r2-2h-q023 · mcq · foundation · AHL · Reactivity 2.2.6 · 1 mark
    "r2-2h-q023": {
      // EN: <p>What is the rate-determining step of a reaction mechanism?</p>
      stem: "<p>반응 메커니즘의 속도 결정 단계란 무엇일까요?</p>",
      options: [
        // EN: The first step of the mechanism
        "메커니즘의 첫 단계",
        // EN: The step with the most reacting particles
        "반응하는 입자가 가장 많은 단계",
        // EN: The slowest step of the mechanism
        "메커니즘에서 가장 느린 단계",
        // EN: The step that releases the most energy
        "에너지를 가장 많이 내놓는 단계",
      ],
      hints: [
        // EN: The overall reaction cannot go faster than one of its steps.
        "전체 반응은 어느 한 단계보다 빠를 수 없어요.",
      ],
      // EN: <p>The rate-determining step is the <strong>slowest</strong> step. It limits the rate of the whole reaction, as the slowest checkout limits a queue.</p>
      solution: "<p>속도 결정 단계는 <strong>가장 느린</strong> 단계예요. 가장 느린 계산대가 줄의 속도를 제한하듯이, 전체 반응의 속도를 제한해요.</p>",
      misconception: {
        // EN (option A): The slow step is often the first step, but not always. Some mechanisms have a fast first step and a slow second step.
        "0": "느린 단계가 첫 단계인 경우가 많지만 항상 그렇지는 않아요. 첫 단계가 빠르고 둘째 단계가 느린 메커니즘도 있어요.",
        // EN (option B): The number of particles is the molecularity. It does not decide which step is slowest.
        "1": "입자의 수는 분자도예요. 어느 단계가 가장 느린지를 정하지 않아요.",
        // EN (option D): Speed depends on the activation energy of a step, not on how much energy it releases.
        "3": "속도는 그 단계가 내놓는 에너지가 아니라 그 단계의 활성화 에너지에 따라 달라져요.",
      },
    },

    // ── r2-2h-q024 · mcq · foundation · AHL · Reactivity 2.2.6 · 1 mark
    "r2-2h-q024": {
      // EN: <p>A proposed mechanism for <span class="chem">2NO2Cl -> 2NO2 + Cl2</span> is:</p><ul><li>Step 1: <span class="chem">NO2Cl -> NO2 + Cl</span></li><li>Step 2: <span class="chem">NO2Cl + Cl -> NO2 + Cl2</span></li></ul><p>Which species is an intermediate?</p>
      stem: "<p><span class=\"chem\">2NO2Cl -> 2NO2 + Cl2</span>의 제안된 메커니즘은 다음과 같아요.</p><ul><li>1단계: <span class=\"chem\">NO2Cl -> NO2 + Cl</span></li><li>2단계: <span class=\"chem\">NO2Cl + Cl -> NO2 + Cl2</span></li></ul><p>중간체인 화학종은 무엇일까요?</p>",
      options: [
        // EN: <span class="chem">Cl</span>
        "<span class=\"chem\">Cl</span>",
        // EN: <span class="chem">NO2Cl</span>
        "<span class=\"chem\">NO2Cl</span>",
        // EN: <span class="chem">NO2</span>
        "<span class=\"chem\">NO2</span>",
        // EN: <span class="chem">Cl2</span>
        "<span class=\"chem\">Cl2</span>",
      ],
      hints: [
        // EN: An intermediate is made in one step and used up in a later step.
        "중간체는 한 단계에서 만들어져 나중 단계에서 소모돼요.",
        // EN: Which species is not in the overall equation?
        "전체 반응식에 없는 화학종은 무엇일까요?",
      ],
      // EN: <p>A Cl atom is formed in step 1 and used in step 2, and Cl is not in the overall equation. So <strong>Cl</strong> is the intermediate.</p>
      solution: "<p>Cl 원자는 1단계에서 생기고 2단계에서 쓰이며, 전체 반응식에는 Cl이 없어요. 따라서 <strong>Cl</strong>이 중간체예요.</p>",
      misconception: {
        // EN (option B): NO<sub>2</sub>Cl is the reactant. It is in the overall equation.
        "1": "NO<sub>2</sub>Cl은 반응물이에요. 전체 반응식에 들어 있어요.",
        // EN (option C): NO<sub>2</sub> is a product. It is formed in both steps and is not used up.
        "2": "NO<sub>2</sub>는 생성물이에요. 두 단계에서 모두 생기고 소모되지 않아요.",
        // EN (option D): Cl<sub>2</sub> is a product in the overall equation. An intermediate never appears in the overall equation.
        "3": "Cl<sub>2</sub>는 전체 반응식의 생성물이에요. 중간체는 전체 반응식에 나타나지 않아요.",
      },
    },

    // ── r2-2h-q025 · multi · foundation · AHL · Reactivity 2.2.6 · 1 mark
    "r2-2h-q025": {
      // EN: <p>Which statements about an intermediate in a reaction mechanism are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>반응 메커니즘의 중간체에 관한 설명 중 옳은 것은 무엇일까요? <strong>해당하는 것을 모두</strong> 고르세요.</p>",
      options: [
        // EN: It is formed in one step and used up in a later step.
        "한 단계에서 생기고 나중 단계에서 소모된다.",
        // EN: It does not appear in the overall equation.
        "전체 반응식에 나타나지 않는다.",
        // EN: It is found at a peak on the energy profile.
        "에너지 프로파일의 봉우리에 있다.",
        // EN: It is used up in one step and formed again in a later step.
        "한 단계에서 소모되고 나중 단계에서 다시 생긴다.",
      ],
      hints: [
        // EN: Compare an intermediate with a catalyst: which one comes first, being made or being used?
        "중간체와 촉매를 비교해 보세요. 어느 쪽이 먼저 만들어지고, 어느 쪽이 먼저 쓰이나요?",
      ],
      // EN: <p>An intermediate is made first and used later, so it is absent from the overall equation, and it sits in a trough on the energy profile. A species used first and regenerated later is a catalyst.</p>
      solution: "<p>중간체는 먼저 만들어지고 나중에 쓰이므로 전체 반응식에 없고, 에너지 프로파일에서는 골짜기에 있어요. 먼저 쓰이고 나중에 재생되는 화학종은 촉매예요.</p>",
      misconception: {
        // EN (option C): A peak is a transition state. An intermediate sits in a trough between two peaks.
        "2": "봉우리는 전이 상태예요. 중간체는 두 봉우리 사이의 골짜기에 있어요.",
        // EN (option D): That describes a catalyst: used first, then regenerated.
        "3": "촉매에 대한 설명이에요. 먼저 쓰이고 나중에 재생돼요.",
      },
    },

    // ── r2-2h-q026 · mcq · exam · AHL · Reactivity 2.2.6 · 1 mark
    "r2-2h-q026": {
      // EN: <p>For <span class="chem">2NO2Cl -> 2NO2 + Cl2</span>, the experimental rate equation is rate = <i>k</i>[<span class="chem">NO2Cl</span>]. Which mechanism is consistent with this?</p>
      stem: "<p><span class=\"chem\">2NO2Cl -> 2NO2 + Cl2</span>의 실험으로 구한 속도 식은 속도 = <i>k</i>[<span class=\"chem\">NO2Cl</span>]이에요. 이와 일치하는 메커니즘은 무엇일까요?</p>",
      options: [
        // EN: Step 1 (slow): <span class="chem">NO2Cl -> NO2 + Cl</span>; Step 2 (fast): <span class="chem">NO2Cl + Cl -> NO2 + Cl2</span>
        "1단계(느림): <span class=\"chem\">NO2Cl -> NO2 + Cl</span>, 2단계(빠름): <span class=\"chem\">NO2Cl + Cl -> NO2 + Cl2</span>",
        // EN: Step 1 (slow): <span class="chem">NO2Cl + NO2Cl -> 2NO2 + Cl2</span>
        "1단계(느림): <span class=\"chem\">NO2Cl + NO2Cl -> 2NO2 + Cl2</span>",
        // EN: Step 1 (fast): <span class="chem">NO2Cl -> NO2 + Cl</span>; Step 2 (slow): <span class="chem">NO2Cl + Cl -> NO2 + Cl2</span>
        "1단계(빠름): <span class=\"chem\">NO2Cl -> NO2 + Cl</span>, 2단계(느림): <span class=\"chem\">NO2Cl + Cl -> NO2 + Cl2</span>",
        // EN: Step 1 (fast): <span class="chem">NO2Cl -> NO2 + Cl</span> (twice); Step 2 (slow): <span class="chem">Cl + Cl -> Cl2</span>
        "1단계(빠름): <span class=\"chem\">NO2Cl -> NO2 + Cl</span> (2번), 2단계(느림): <span class=\"chem\">Cl + Cl -> Cl2</span>",
      ],
      hints: [
        // EN: Test 1: do the steps add up to the overall equation?
        "검증 1: 단계를 더하면 전체 반응식이 될까요?",
        // EN: Test 2: the rate equation contains the reactants of the slow step and of any step before it.
        "검증 2: 속도 식에는 느린 단계와 그 앞의 모든 단계의 반응물이 들어 있어요.",
      ],
      // EN: <p>For the mechanism with a slow first step, the steps add to 2NO<sub>2</sub>Cl → 2NO<sub>2</sub> + Cl<sub>2</sub>, and the slow step has one NO<sub>2</sub>Cl only, giving rate = <i>k</i>[NO<sub>2</sub>Cl]. Both tests are passed.</p>
      solution: "<p>첫 단계가 느린 메커니즘은 단계를 더하면 2NO<sub>2</sub>Cl → 2NO<sub>2</sub> + Cl<sub>2</sub>가 되고, 느린 단계에는 NO<sub>2</sub>Cl이 하나뿐이어서 속도 = <i>k</i>[NO<sub>2</sub>Cl]이 나와요. 두 검증을 모두 통과해요.</p>",
      misconception: {
        // EN (option B): This single bimolecular step would give rate = k[NO<sub>2</sub>Cl]<sup>2</sup>, second order, not first.
        "1": "이 이분자 단계 하나는 속도 = k[NO<sub>2</sub>Cl]<sup>2</sup>, 즉 1차가 아니라 2차가 돼요.",
        // EN (option C): With step 2 slow, the RDS contains NO<sub>2</sub>Cl and the intermediate Cl (made from NO<sub>2</sub>Cl), so the rate equation would be second order in NO<sub>2</sub>Cl.
        "2": "2단계가 느리면 RDS에 NO<sub>2</sub>Cl과 중간체 Cl(NO<sub>2</sub>Cl에서 만들어짐)이 들어 있으므로, 속도 식은 NO<sub>2</sub>Cl에 대해 2차가 돼요.",
        // EN (option D): The steps do add up, but the slow step uses two Cl atoms, and each one was made from one NO<sub>2</sub>Cl in a fast step before it. This predicts rate = k[NO<sub>2</sub>Cl]<sup>2</sup>.
        "3": "단계를 더하면 맞지만, 느린 단계에 Cl 원자가 2개 쓰이고 각각은 그 앞의 빠른 단계에서 NO<sub>2</sub>Cl 하나로부터 만들어졌어요. 그러면 속도 = k[NO<sub>2</sub>Cl]<sup>2</sup>이 예측돼요.",
      },
    },

    // ── r2-2h-q027 · mcq · exam · AHL · Reactivity 2.2.6 · 1 mark
    "r2-2h-q027": {
      // EN: <p>In the upper atmosphere, chlorine atoms take part in this two-step mechanism:</p><ul><li>Step 1: <span class="chem">Cl + O3 -> ClO + O2</span></li><li>Step 2: <span class="chem">ClO + O -> Cl + O2</span></li></ul><p>Which row is correct?</p>
      stem: "<p>대기 상층부에서 염소 원자는 다음 두 단계 메커니즘에 참여해요.</p><ul><li>1단계: <span class=\"chem\">Cl + O3 -> ClO + O2</span></li><li>2단계: <span class=\"chem\">ClO + O -> Cl + O2</span></li></ul><p>옳은 행은 무엇일까요?</p>",
      options: [
        // EN: Catalyst: <span class="chem">ClO</span>. Intermediate: <span class="chem">Cl</span>
        "촉매: <span class=\"chem\">ClO</span>. 중간체: <span class=\"chem\">Cl</span>",
        // EN: Catalyst: <span class="chem">O2</span>. Intermediate: <span class="chem">ClO</span>
        "촉매: <span class=\"chem\">O2</span>. 중간체: <span class=\"chem\">ClO</span>",
        // EN: Catalyst: <span class="chem">Cl</span>. Intermediate: <span class="chem">ClO</span>
        "촉매: <span class=\"chem\">Cl</span>. 중간체: <span class=\"chem\">ClO</span>",
        // EN: Catalyst: <span class="chem">Cl</span>. Intermediate: <span class="chem">O2</span>
        "촉매: <span class=\"chem\">Cl</span>. 중간체: <span class=\"chem\">O2</span>",
      ],
      hints: [
        // EN: Add the steps to get the overall equation first. Then look for what cancels.
        "먼저 단계를 더해 전체 반응식을 구하세요. 그다음 무엇이 약분되는지 보세요.",
        // EN: Which cancelling species is used before it is made, and which is made before it is used?
        "약분되는 화학종 중 어느 것이 만들어지기 전에 쓰이고, 어느 것이 쓰이기 전에 만들어지나요?",
      ],
      // EN: <p>Overall: <span class="chem">O3 + O -> 2O2</span>. Cl is used in step 1 and regenerated in step 2: catalyst. ClO is formed in step 1 and used in step 2: intermediate.</p>
      solution: "<p>전체: <span class=\"chem\">O3 + O -> 2O2</span>. Cl은 1단계에서 쓰이고 2단계에서 재생되므로 촉매예요. ClO는 1단계에서 생기고 2단계에서 쓰이므로 중간체예요.</p>",
      misconception: {
        // EN (option A): Swapped. ClO is made first and then used: an intermediate. Cl is used first and then made again: a catalyst.
        "0": "서로 바뀌었어요. ClO는 먼저 만들어지고 나중에 쓰이므로 중간체이고, Cl은 먼저 쓰이고 나중에 다시 만들어지므로 촉매예요.",
        // EN (option B): O<sub>2</sub> is formed in both steps and never used. It is a product of the overall reaction O<sub>3</sub> + O → 2O<sub>2</sub>.
        "1": "O<sub>2</sub>는 두 단계에서 모두 생기고 쓰이지 않아요. 전체 반응 O<sub>3</sub> + O → 2O<sub>2</sub>의 생성물이에요.",
        // EN (option D): O<sub>2</sub> is a product, not an intermediate: it is not used up in a later step.
        "3": "O<sub>2</sub>는 생성물이지 중간체가 아니에요. 나중 단계에서 소모되지 않아요.",
      },
    },

    // ── r2-2h-q028 · short · exam · AHL · Reactivity 2.2.6 · 3 marks
    "r2-2h-q028": {
      // EN: <p>For <span class="chem">2NO + O2 -> 2NO2</span>, the experimental rate equation is rate = <i>k</i>[NO]<sup>2</sup>[<span class="chem">O2</span>]. A proposed mechanism is:</p><ul><li>Step 1 (fast): <span class="chem">NO + NO -> N2O2</span></li><li>Step 2 (slow): <span class="chem">N2O2 + O2 -> 2NO2</span></li></ul><p>Evaluate whether this mechanism is consistent with the data.</p>
      stem: "<p><span class=\"chem\">2NO + O2 -> 2NO2</span>의 실험으로 구한 속도 식은 속도 = <i>k</i>[NO]<sup>2</sup>[<span class=\"chem\">O2</span>]이에요. 제안된 메커니즘은 다음과 같아요.</p><ul><li>1단계(빠름): <span class=\"chem\">NO + NO -> N2O2</span></li><li>2단계(느림): <span class=\"chem\">N2O2 + O2 -> 2NO2</span></li></ul><p>이 메커니즘이 자료와 일치하는지 평가하시오 (evaluate).</p>",
      hints: [
        // EN: Check the two tests: stoichiometry, then kinetics.
        "두 가지 검증을 확인하세요. 화학량론, 그다음 반응 속도론이에요.",
        // EN: The slow step contains an intermediate. Replace it with the species that formed it.
        "느린 단계에 중간체가 들어 있어요. 그것을 만든 화학종으로 바꿔 쓰세요.",
      ],
      // EN: <p>Stoichiometry: NO + NO + N<sub>2</sub>O<sub>2</sub> + O<sub>2</sub> → N<sub>2</sub>O<sub>2</sub> + 2NO<sub>2</sub>, which simplifies to the overall equation.</p><p>Kinetics: the RDS has N<sub>2</sub>O<sub>2</sub> + O<sub>2</sub>. N<sub>2</sub>O<sub>2</sub> comes from 2NO, so the rate depends on [NO]<sup>2</sup>[O<sub>2</sub>]. This matches the data.</p><p data-i18n="both">Exam tip: “consistent with” or “supports” earns the mark; “proves” does not.</p>
      solution: "<p>화학량론: NO + NO + N<sub>2</sub>O<sub>2</sub> + O<sub>2</sub> → N<sub>2</sub>O<sub>2</sub> + 2NO<sub>2</sub>이고, 정리하면 전체 반응식이 돼요.</p><p>반응 속도론: RDS에는 N<sub>2</sub>O<sub>2</sub> + O<sub>2</sub>가 있어요. N<sub>2</sub>O<sub>2</sub>는 2NO에서 만들어지므로 속도는 [NO]<sup>2</sup>[O<sub>2</sub>]에 따라 달라져요. 자료와 일치해요.</p><p data-i18n=\"both\">시험 팁: “consistent with(일치한다)”나 “supports(뒷받침한다)”는 점수를 받지만, “proves(증명한다)”는 받지 못해요.</p>",
      // EN: <p>The steps add up to 2NO + O<sub>2</sub> → 2NO<sub>2</sub> (N<sub>2</sub>O<sub>2</sub> cancels). The slow step involves N<sub>2</sub>O<sub>2</sub> and O<sub>2</sub>; N<sub>2</sub>O<sub>2</sub> is an intermediate made from two NO in the fast step before it, so the predicted rate equation is rate = k[NO]<sup>2</sup>[O<sub>2</sub>], which matches. The mechanism is consistent with the data, so it is possible, but this does not prove it is correct.</p>
      answer: "<p>단계를 더하면 2NO + O<sub>2</sub> → 2NO<sub>2</sub>가 돼요(N<sub>2</sub>O<sub>2</sub>는 약분돼요). 느린 단계에는 N<sub>2</sub>O<sub>2</sub>와 O<sub>2</sub>가 관여해요. N<sub>2</sub>O<sub>2</sub>는 그 앞의 빠른 단계에서 NO 두 개로부터 만들어진 중간체이므로, 예측한 속도 식은 속도 = k[NO]<sup>2</sup>[O<sub>2</sub>]이고 이는 실험값과 일치해요. 이 메커니즘은 자료와 일치하므로 가능한 메커니즘이지만, 이것이 옳다는 것을 증명하지는 않아요.</p>",
      markscheme: [
        // EN: Steps add up to the overall equation (N₂O₂ cancels / is an intermediate).
        "단계를 더하면 전체 반응식이 된다(N₂O₂는 약분됨 / 중간체이다).",
        // EN: Slow step involves N₂O₂ and O₂, and N₂O₂ comes from 2NO, so predicted rate = k[NO]²[O₂], matching the experimental rate equation.
        "느린 단계에 N₂O₂와 O₂가 관여하고 N₂O₂는 2NO에서 만들어지므로, 예측한 속도 = k[NO]²[O₂]이며 실험으로 구한 속도 식과 일치한다.",
        // EN: Conclusion: consistent / a possible mechanism (but not proved; another mechanism might also fit).
        "결론: 일치한다 / 가능한 메커니즘이다(그러나 증명된 것은 아니며, 다른 메커니즘도 맞을 수 있다).",
      ],
    },

    // ── r2-2h-q029 · mcq · challenge · AHL · Reactivity 2.2.6 · 1 mark
    "r2-2h-q029": {
      // EN: <p>The reaction A + 2B → AB<sub>2</sub> has this mechanism:</p><ul><li>Step 1 (fast): A + B → AB</li><li>Step 2 (slow): AB + B → AB<sub>2</sub></li></ul><p>What rate equation does this mechanism predict?</p>
      stem: "<p>반응 A + 2B → AB<sub>2</sub>의 메커니즘은 다음과 같아요.</p><ul><li>1단계(빠름): A + B → AB</li><li>2단계(느림): AB + B → AB<sub>2</sub></li></ul><p>이 메커니즘이 예측하는 속도 식은 무엇일까요?</p>",
      options: [
        // EN: rate = <i>k</i>[AB][B]
        "속도 = <i>k</i>[AB][B]",
        // EN: rate = <i>k</i>[A][B]
        "속도 = <i>k</i>[A][B]",
        // EN: rate = <i>k</i>[A][B]<sup>2</sup>
        "속도 = <i>k</i>[A][B]<sup>2</sup>",
        // EN: rate = <i>k</i>[A]<sup>2</sup>[B]
        "속도 = <i>k</i>[A]<sup>2</sup>[B]",
      ],
      hints: [
        // EN: The rate equation includes the reactants in the slow step and in any step before it.
        "속도 식에는 느린 단계와 그 앞의 모든 단계의 반응물이 들어 있어요.",
        // EN: Replace the intermediate AB by the species that formed it.
        "중간체 AB를 그것을 만든 화학종으로 바꿔 쓰세요.",
      ],
      // EN: <p>The slow step needs AB and B. AB comes from A + B in the fast first step. In total, one A and two B are involved up to and including the slow step, so rate = <i>k</i>[A][B]<sup>2</sup>.</p>
      solution: "<p>느린 단계에는 AB와 B가 필요해요. AB는 빠른 첫 단계에서 A + B로부터 만들어져요. 느린 단계까지 모두 합하면 A 하나와 B 두 개가 관여하므로 속도 = <i>k</i>[A][B]<sup>2</sup>이에요.</p>",
      misconception: {
        // EN (option A): AB is an intermediate. An intermediate cannot appear in the final rate equation: replace it with A and B, which formed it.
        "0": "AB는 중간체예요. 중간체는 최종 속도 식에 나타날 수 없으므로, 그것을 만든 A와 B로 바꿔 쓰세요.",
        // EN (option B): This is the rate equation of step 1. Step 1 is fast, so it is not rate-determining on its own.
        "1": "1단계의 속도 식이에요. 1단계는 빠르므로 단독으로는 속도 결정 단계가 아니에요.",
        // EN (option D): Count again: step 1 uses one A and one B, and step 2 uses one more B. That is one A and two B.
        "3": "다시 세어 보세요. 1단계에서 A 하나와 B 하나가 쓰이고, 2단계에서 B 하나가 더 쓰여요. 즉 A 하나와 B 두 개예요.",
      },
    },

    // ── r2-2h-q030 · multi · challenge · AHL · Reactivity 2.2.6 · 1 mark
    "r2-2h-q030": {
      // EN: <p>The reaction 2P + Q → P<sub>2</sub>Q has the experimental rate equation rate = <i>k</i>[P]<sup>2</sup>. Which proposed mechanisms are consistent with this? Select <strong>all</strong> that apply.</p>
      stem: "<p>반응 2P + Q → P<sub>2</sub>Q의 실험으로 구한 속도 식은 속도 = <i>k</i>[P]<sup>2</sup>이에요. 이와 일치하는 제안된 메커니즘은 무엇일까요? <strong>해당하는 것을 모두</strong> 고르세요.</p>",
      options: [
        // EN: Step 1 (slow): P + P → P<sub>2</sub>. Step 2 (fast): P<sub>2</sub> + Q → P<sub>2</sub>Q.
        "1단계(느림): P + P → P<sub>2</sub>. 2단계(빠름): P<sub>2</sub> + Q → P<sub>2</sub>Q.",
        // EN: Step 1 (slow): P + Q → PQ. Step 2 (fast): PQ + P → P<sub>2</sub>Q.
        "1단계(느림): P + Q → PQ. 2단계(빠름): PQ + P → P<sub>2</sub>Q.",
        // EN: Step 1 (fast): P + P → P<sub>2</sub>. Step 2 (slow): P<sub>2</sub> + Q → P<sub>2</sub>Q.
        "1단계(빠름): P + P → P<sub>2</sub>. 2단계(느림): P<sub>2</sub> + Q → P<sub>2</sub>Q.",
        // EN: Step 1 (slow): 2P + Q → P<sub>2</sub>Q.
        "1단계(느림): 2P + Q → P<sub>2</sub>Q.",
        // EN: Step 1 (fast): P + P → P<sub>2</sub>. Step 2 (slow): P<sub>2</sub> → P<sub>2</sub>*. Step 3 (fast): P<sub>2</sub>* + Q → P<sub>2</sub>Q.
        "1단계(빠름): P + P → P<sub>2</sub>. 2단계(느림): P<sub>2</sub> → P<sub>2</sub>*. 3단계(빠름): P<sub>2</sub>* + Q → P<sub>2</sub>Q.",
      ],
      hints: [
        // EN: Q must react only after the slow step.
        "Q는 느린 단계 뒤에서만 반응해야 해요.",
        // EN: Two P particles must be involved in or before the slow step.
        "P 입자 두 개가 느린 단계에, 또는 그 앞 단계에 관여해야 해요.",
      ],
      // EN: <p>The mechanism with slow P + P: Q reacts later, so rate = <i>k</i>[P]<sup>2</sup>. The three-step mechanism: the slow step uses P<sub>2</sub>, which came from 2P in a fast step before it, and Q reacts only after it: rate = <i>k</i>[P]<sup>2</sup>. Both also add up to the overall equation. The other three put Q in or before the slow step.</p>
      solution: "<p>느린 단계가 P + P인 메커니즘: Q는 나중에 반응하므로 속도 = <i>k</i>[P]<sup>2</sup>이에요. 3단계 메커니즘: 느린 단계에 P<sub>2</sub>가 쓰이고 이는 그 앞의 빠른 단계에서 2P로부터 만들어졌으며, Q는 그 뒤에만 반응하므로 속도 = <i>k</i>[P]<sup>2</sup>이에요. 둘 다 단계를 더하면 전체 반응식이 돼요. 나머지 셋은 Q가 느린 단계에 있거나 그 앞에 있어요.</p>",
      misconception: {
        // EN (option B): The slow step contains Q, so this predicts rate = k[P][Q].
        "1": "느린 단계에 Q가 들어 있으므로 속도 = k[P][Q]가 예측돼요.",
        // EN (option C): Q is in the slow step, so it would appear in the rate equation: rate = k[P]<sup>2</sup>[Q].
        "2": "Q가 느린 단계에 있으므로 속도 식에 나타나요. 속도 = k[P]<sup>2</sup>[Q].",
        // EN (option D): One termolecular step would give rate = k[P]<sup>2</sup>[Q].
        "3": "삼분자 단계 하나이면 속도 = k[P]<sup>2</sup>[Q]가 돼요.",
      },
    },

    // ── r2-2h-q031 · mcq · foundation · AHL · Reactivity 2.2.7 · 1 mark
    "r2-2h-q031": {
      // EN: <p>On the energy profile of a multistep reaction, where are the intermediates?</p>
      stem: "<p>다단계 반응의 에너지 프로파일에서 중간체는 어디에 있을까요?</p>",
      options: [
        // EN: In the troughs between the peaks
        "봉우리 사이의 골짜기",
        // EN: At the peaks
        "봉우리",
        // EN: At the level of the reactants
        "반응물의 에너지 수준",
        // EN: At the level of the products
        "생성물의 에너지 수준",
      ],
      hints: [
        // EN: An intermediate is a real species that exists for a short time between two steps.
        "중간체는 두 단계 사이에 잠시 존재하는 실제 화학종이에요.",
      ],
      // EN: <p>Each intermediate sits in a <strong>trough</strong>, between the transition state of the step that makes it and the transition state of the step that uses it.</p>
      solution: "<p>중간체는 각각 <strong>골짜기</strong>에 있어요. 그것을 만드는 단계의 전이 상태와 그것을 쓰는 단계의 전이 상태 사이예요.</p>",
      misconception: {
        // EN (option B): The peaks are transition states: unstable arrangements with bonds partly broken and partly made.
        "1": "봉우리는 전이 상태예요. 결합이 일부는 끊어지고 일부는 만들어진 불안정한 배열이에요.",
        // EN (option C): The reactants are on the left. An intermediate forms only after the first step.
        "2": "반응물은 왼쪽에 있어요. 중간체는 첫 단계 뒤에야 생겨요.",
        // EN (option D): The products are on the right, after the last step.
        "3": "생성물은 마지막 단계 뒤인 오른쪽에 있어요.",
      },
    },

    // ── r2-2h-q032 · order · foundation · AHL · Reactivity 2.2.7 · 1 mark
    "r2-2h-q032": {
      // EN: <p>A reaction happens in two steps. Put these points on its energy profile in order along the reaction coordinate, from left to right.</p>
      stem: "<p>어떤 반응이 두 단계로 일어나요. 반응 좌표를 따라 왼쪽에서 오른쪽으로, 에너지 프로파일의 다음 지점들을 순서대로 나열하세요.</p>",
      options: [
        // EN: Reactants
        "반응물",
        // EN: First transition state
        "첫 번째 전이 상태",
        // EN: Intermediate
        "중간체",
        // EN: Second transition state
        "두 번째 전이 상태",
        // EN: Products
        "생성물",
      ],
      hints: [
        // EN: Each step goes up to a transition state and down again.
        "각 단계는 전이 상태까지 올라갔다가 다시 내려와요.",
        // EN: The intermediate is between the two steps.
        "중간체는 두 단계 사이에 있어요.",
      ],
      // EN: <p>Reactants → first transition state (peak) → intermediate (trough) → second transition state (peak) → products.</p>
      solution: "<p>반응물 → 첫 번째 전이 상태(봉우리) → 중간체(골짜기) → 두 번째 전이 상태(봉우리) → 생성물.</p>",
    },

    // ── r2-2h-q033 · numeric · exam · AHL · Reactivity 2.2.7 · 2 marks
    "r2-2h-q033": {
      // EN: <p>The energy profile of a two-step reaction has these levels, relative to the reactants at 0 <span class="unit">kJ mol-1</span>: first peak +50, trough +20, second peak +75, products −30.</p><p>Deduce the activation energy of the rate-determining step, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>2단계 반응의 에너지 프로파일에서 반응물을 0 <span class=\"unit\">kJ mol-1</span>으로 할 때 에너지 수준은 첫 봉우리 +50, 골짜기 +20, 둘째 봉우리 +75, 생성물 −30이에요.</p><p>속도 결정 단계의 활성화 에너지를 <span class=\"unit\">kJ mol-1</span> 단위로 추론하시오 (deduce).</p>",
      hints: [
        // EN: Measure each barrier from the level where that step starts.
        "각 장벽을 그 단계가 시작하는 수준에서부터 재세요.",
        // EN: Step 2 starts at the trough, not at the reactants.
        "2단계는 반응물이 아니라 골짜기에서 시작해요.",
      ],
      // EN: <div class="worked__math">E<sub>a</sub>(1) = 50 − 0 = 50 kJ mol<sup>−1</sup></div><div class="worked__math">E<sub>a</sub>(2) = 75 − 20 = 55 kJ mol<sup>−1</sup></div><p>Step 2 has the larger barrier, so it is rate-determining: E<sub>a</sub> = <b>55 kJ mol<sup>−1</sup></b>. The answer 75 measures step 2 from the reactants, which is a common slip.</p>
      solution: "<div class=\"worked__math\">E<sub>a</sub>(1) = 50 − 0 = 50 kJ mol<sup>−1</sup></div><div class=\"worked__math\">E<sub>a</sub>(2) = 75 − 20 = 55 kJ mol<sup>−1</sup></div><p>2단계의 장벽이 더 크므로 속도 결정 단계예요. E<sub>a</sub> = <b>55 kJ mol<sup>−1</sup></b>. 75라고 답하는 것은 2단계를 반응물에서부터 잰 것으로, 흔한 실수예요.</p>",
    },

    // ── r2-2h-q034 · mcq · exam · AHL · Reactivity 2.2.7 · 1 mark
    "r2-2h-q034": {
      // EN: <p>An energy profile has three peaks between the reactants and the products. Which statement is correct?</p>
      stem: "<p>에너지 프로파일에서 반응물과 생성물 사이에 봉우리가 3개 있어요. 옳은 설명은 무엇일까요?</p>",
      options: [
        // EN: The reaction has three steps and three intermediates.
        "반응은 3단계이고 중간체는 3개이다.",
        // EN: The reaction has two steps and three transition states.
        "반응은 2단계이고 전이 상태는 3개이다.",
        // EN: The reaction has three intermediates and two transition states.
        "중간체는 3개이고 전이 상태는 2개이다.",
        // EN: The reaction has three steps and two intermediates.
        "반응은 3단계이고 중간체는 2개이다.",
      ],
      hints: [
        // EN: One step = one hump = one transition state.
        "한 단계 = 봉우리 하나 = 전이 상태 하나.",
      ],
      // EN: <p>Three peaks → three transition states → three elementary steps. There are two troughs between three peaks, so two intermediates.</p>
      solution: "<p>봉우리 3개 → 전이 상태 3개 → 기본 단계 3개예요. 봉우리 3개 사이에는 골짜기가 2개이므로 중간체는 2개예요.</p>",
      misconception: {
        // EN (option A): Intermediates are in the troughs between peaks. Three peaks have only two troughs between them.
        "0": "중간체는 봉우리 사이의 골짜기에 있어요. 봉우리 3개 사이에는 골짜기가 2개뿐이에요.",
        // EN (option B): Each peak is the transition state of one step, so three peaks means three steps.
        "1": "각 봉우리는 한 단계의 전이 상태이므로 봉우리 3개는 3단계예요.",
        // EN (option C): Swapped. The peaks are the transition states (three), and the troughs between them are intermediates (two).
        "2": "서로 바뀌었어요. 봉우리가 전이 상태(3개)이고, 그 사이의 골짜기가 중간체(2개)예요.",
      },
    },

    // ── r2-2h-q035 · short · challenge · AHL · Reactivity 2.2.7 · 3 marks
    "r2-2h-q035": {
      // EN: <p>A reaction happens in two steps. Step 1 is slow and step 2 is fast. The overall reaction is exothermic.</p><p>Describe the energy profile you would sketch for this reaction. Include what you would label.</p>
      stem: "<p>어떤 반응이 두 단계로 일어나요. 1단계는 느리고 2단계는 빨라요. 전체 반응은 발열 반응이에요.</p><p>이 반응에 대해 그릴 에너지 프로파일을 서술하시오 (describe). 무엇에 이름을 붙일지도 포함하세요.</p>",
      hints: [
        // EN: Each step has its own hump. Which hump must be bigger?
        "단계마다 자기 봉우리가 있어요. 어느 봉우리가 더 커야 할까요?",
        // EN: Exothermic: where are the products compared with the reactants?
        "발열: 반응물과 비교해 생성물은 어디에 있을까요?",
      ],
      // EN: <p>Slow step = large barrier, fast step = small barrier, so the first hump is the larger one. The intermediate is the trough between the humps. Exothermic means the products finish lower than the reactants, and ΔH is drawn from the reactant level to the product level.</p>
      solution: "<p>느린 단계 = 큰 장벽, 빠른 단계 = 작은 장벽이므로 첫 번째 봉우리가 더 커요. 중간체는 봉우리 사이의 골짜기예요. 발열은 생성물이 반응물보다 낮은 곳에서 끝난다는 뜻이고, ΔH는 반응물 수준에서 생성물 수준까지 그려요.</p>",
      // EN: <p>Axes: potential energy (or enthalpy) against reaction coordinate. Two humps. The first hump (step 1) is the larger barrier and reaches the higher peak; it is followed by a trough (the intermediate) and a smaller second hump (step 2). The products end below the reactants. Label: the two transition states at the peaks, the intermediate in the trough, E<sub>a</sub> of the rate-determining step from the reactants to the first peak, and ΔH from reactants down to products.</p>
      answer: "<p>축: 퍼텐셜 에너지(또는 엔탈피) 대 반응 좌표. 봉우리가 2개. 첫 번째 봉우리(1단계)는 장벽이 더 크고 더 높은 꼭대기에 이르며, 그다음에 골짜기(중간체)와 더 작은 두 번째 봉우리(2단계)가 와요. 생성물은 반응물보다 아래에서 끝나요. 이름 붙일 것: 봉우리의 두 전이 상태, 골짜기의 중간체, 반응물에서 첫 봉우리까지 잰 속도 결정 단계의 E<sub>a</sub>, 반응물에서 생성물로 내려가는 ΔH.</p>",
      markscheme: [
        // EN: Two humps with a trough between them, the trough labelled intermediate and the peaks labelled transition states.
        "봉우리 두 개와 그 사이의 골짜기가 있고, 골짜기에는 중간체, 봉우리에는 전이 상태라고 이름을 붙인다.",
        // EN: First barrier larger than the second (step 1 is slow / rate-determining), with Ea for step 1 shown from the reactant level to the first peak.
        "첫 번째 장벽이 두 번째보다 크고(1단계가 느림 / 속도 결정), 1단계의 Ea를 반응물 수준에서 첫 봉우리까지 나타낸다.",
        // EN: Products below reactants, with ΔH (negative) shown from reactants to products; axes labelled.
        "생성물이 반응물보다 아래에 있고, 반응물에서 생성물까지 ΔH(음수)를 나타내며, 축에 이름을 붙인다.",
      ],
    },

    // ── r2-2h-q036 · mcq · foundation · AHL · Reactivity 2.2.8 · 1 mark
    "r2-2h-q036": {
      // EN: <p>What is the molecularity of the elementary step <span class="chem">NO2 + NO2 -> NO3 + NO</span>?</p>
      stem: "<p>기본 단계 <span class=\"chem\">NO2 + NO2 -> NO3 + NO</span>의 분자도는 무엇일까요?</p>",
      options: [
        // EN: unimolecular
        "단분자",
        // EN: bimolecular
        "이분자",
        // EN: termolecular
        "삼분자",
        // EN: It cannot be known without experiments.
        "실험 없이는 알 수 없다.",
      ],
      hints: [
        // EN: Count the particles on the left of the arrow.
        "화살표 왼쪽의 입자를 세어 보세요.",
      ],
      // EN: <p>Two particles collide in this step, so it is <strong>bimolecular</strong>.</p>
      solution: "<p>이 단계에서는 입자 두 개가 충돌하므로 <strong>이분자</strong>예요.</p>",
      misconception: {
        // EN (option A): Unimolecular means one reacting particle. Here two NO<sub>2</sub> molecules collide.
        "0": "단분자는 반응하는 입자가 하나라는 뜻이에요. 여기서는 NO<sub>2</sub> 분자 두 개가 충돌해요.",
        // EN (option C): Count the reacting particles only, on the left-hand side: there are two.
        "2": "왼쪽에 있는 반응하는 입자만 세세요. 두 개예요.",
        // EN (option D): Molecularity is read from the equation of an elementary step. It is the order of the overall reaction that needs experiments.
        "3": "분자도는 기본 단계의 반응식에서 읽어요. 실험이 필요한 것은 전체 반응의 차수예요.",
      },
    },

    // ── r2-2h-q037 · mcq · foundation · AHL · Reactivity 2.2.8 · 1 mark
    "r2-2h-q037": {
      // EN: <p>Why are termolecular steps rare in reaction mechanisms?</p>
      stem: "<p>반응 메커니즘에서 삼분자 단계는 왜 드물까요?</p>",
      options: [
        // EN: Three particles cannot all have energy greater than E<sub>a</sub>.
        "입자 세 개가 모두 E<sub>a</sub>보다 큰 에너지를 가질 수는 없다.",
        // EN: Termolecular steps are always endothermic.
        "삼분자 단계는 항상 흡열이다.",
        // EN: The rate equation of a termolecular step would be third order, which is not allowed.
        "삼분자 단계의 속도 식은 3차가 되는데, 이는 허용되지 않는다.",
        // EN: A collision of three particles at the same moment, with enough energy and the right orientation, is very unlikely.
        "입자 세 개가 같은 순간에, 충분한 에너지와 알맞은 방향으로 충돌하는 것은 가능성이 매우 낮다.",
      ],
      hints: [
        // EN: Think about the chance of three particles arriving at the same point at the same instant.
        "입자 세 개가 같은 순간에 같은 지점에 도착할 확률을 생각해 보세요.",
      ],
      // EN: <p>Three particles must collide simultaneously, with enough energy and with the correct orientation. That is far less likely than a collision between two particles, so termolecular steps are rare.</p>
      solution: "<p>입자 세 개가 충분한 에너지와 올바른 방향으로 동시에 충돌해야 해요. 이것은 입자 두 개의 충돌보다 훨씬 일어나기 어려우므로 삼분자 단계는 드물어요.</p>",
      misconception: {
        // EN (option A): The energy is shared in the collision. The problem is getting three particles to meet at once in the right way.
        "0": "에너지는 충돌에서 나누어 가져요. 문제는 입자 세 개가 한꺼번에 알맞은 방식으로 만나는 거예요.",
        // EN (option B): The number of particles does not decide whether a step is exothermic or endothermic.
        "1": "입자의 수가 그 단계가 발열인지 흡열인지를 정하지는 않아요.",
        // EN (option C): A third-order overall rate equation is possible, for example rate = k[NO]<sup>2</sup>[O<sub>2</sub>].
        "2": "전체 3차 속도 식도 가능해요. 예를 들어 속도 = k[NO]<sup>2</sup>[O<sub>2</sub>]예요.",
      },
    },

    // ── r2-2h-q038 · multi · exam · AHL · Reactivity 2.2.8 · 1 mark
    "r2-2h-q038": {
      // EN: <p>Which statements about molecularity and order are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>분자도와 차수에 관한 설명 중 옳은 것은 무엇일까요? <strong>해당하는 것을 모두</strong> 고르세요.</p>",
      options: [
        // EN: Molecularity describes one elementary step; order describes the experimental rate equation.
        "분자도는 기본 단계 하나를 나타내고, 차수는 실험으로 구한 속도 식을 나타낸다.",
        // EN: For an elementary step, the rate equation can be written from the equation of that step.
        "기본 단계에서는 그 단계의 반응식으로 속도 식을 쓸 수 있다.",
        // EN: The overall order of a reaction is always equal to the molecularity of its first step.
        "반응의 전체 차수는 항상 첫 단계의 분자도와 같다.",
        // EN: Molecularity can be 0.
        "분자도는 0일 수 있다.",
        // EN: A unimolecular step involves a single particle breaking apart or rearranging.
        "단분자 단계는 입자 하나가 쪼개지거나 재배열되는 것이다.",
      ],
      hints: [
        // EN: An order comes from measurement; a molecularity comes from a proposed step.
        "차수는 측정에서, 분자도는 제안된 단계에서 나와요.",
      ],
      // EN: <p>Molecularity counts the particles in one elementary step (1, 2 or 3) and only for that step can you write the rate equation from its equation. Order is found by experiment for the whole reaction; it equals the molecularity of the first step only when that step is rate-determining.</p>
      solution: "<p>분자도는 기본 단계 하나에 참여하는 입자의 수(1, 2 또는 3)이고, 그 단계에 대해서만 반응식으로 속도 식을 쓸 수 있어요. 차수는 반응 전체에 대해 실험으로 구해요. 첫 단계가 속도 결정 단계일 때만 첫 단계의 분자도와 같아요.</p>",
      misconception: {
        // EN (option C): Not if a later step is rate-determining, or if fast steps come before the slow step.
        "2": "나중 단계가 속도 결정 단계이거나, 느린 단계 앞에 빠른 단계가 있으면 그렇지 않아요.",
        // EN (option D): At least one particle must take part in a step, so molecularity is 1, 2 or 3. An order, on the other hand, can be 0.
        "3": "한 단계에는 입자가 적어도 하나는 참여해야 하므로 분자도는 1, 2 또는 3이에요. 반면 차수는 0일 수 있어요.",
      },
    },

    // ── r2-2h-q039 · mcq · exam · AHL · Reactivity 2.2.8 · 1 mark
    "r2-2h-q039": {
      // EN: <p>Assume that <span class="chem">2NO + Cl2 -> 2NOCl</span> happens in a single elementary step. Which row is correct for this step?</p>
      stem: "<p><span class=\"chem\">2NO + Cl2 -> 2NOCl</span>이 기본 단계 하나로 일어난다고 가정해요. 이 단계에 대해 옳은 행은 무엇일까요?</p>",
      options: [
        // EN: bimolecular; rate = <i>k</i>[NO][<span class="chem">Cl2</span>]
        "이분자, 속도 = <i>k</i>[NO][<span class=\"chem\">Cl2</span>]",
        // EN: termolecular; rate = <i>k</i>[NO]<sup>2</sup>[<span class="chem">Cl2</span>]
        "삼분자, 속도 = <i>k</i>[NO]<sup>2</sup>[<span class=\"chem\">Cl2</span>]",
        // EN: termolecular; rate = <i>k</i>[NO][<span class="chem">Cl2</span>]
        "삼분자, 속도 = <i>k</i>[NO][<span class=\"chem\">Cl2</span>]",
        // EN: unimolecular; rate = <i>k</i>[NOCl]<sup>2</sup>
        "단분자, 속도 = <i>k</i>[NOCl]<sup>2</sup>",
      ],
      hints: [
        // EN: Count the reacting particles.
        "반응하는 입자를 세어 보세요.",
        // EN: For one elementary step only, coefficients become orders.
        "기본 단계 하나에 한해서만 계수가 차수가 돼요.",
      ],
      // EN: <p>Three particles collide: termolecular. Because this is an elementary step, its rate equation follows from it: rate = <i>k</i>[NO]<sup>2</sup>[Cl<sub>2</sub>].</p>
      solution: "<p>입자 세 개가 충돌하므로 삼분자예요. 이것은 기본 단계이므로 속도 식을 그대로 쓸 수 있어요. 속도 = <i>k</i>[NO]<sup>2</sup>[Cl<sub>2</sub>].</p>",
      misconception: {
        // EN (option A): There are three reacting particles: two NO and one Cl<sub>2</sub>.
        "0": "반응하는 입자는 NO 두 개와 Cl<sub>2</sub> 한 개, 모두 세 개예요.",
        // EN (option C): For an elementary step, the coefficients do give the orders: two NO molecules collide, so [NO] is squared.
        "2": "기본 단계에서는 계수가 차수가 돼요. NO 분자 두 개가 충돌하므로 [NO]를 제곱해요.",
        // EN (option D): Molecularity counts the reacting particles on the left, and products never appear in the rate equation.
        "3": "분자도는 왼쪽의 반응하는 입자를 세고, 생성물은 속도 식에 나타나지 않아요.",
      },
    },

    // ── r2-2h-q040 · mcq · foundation · AHL · Reactivity 2.2.12 · 1 mark
    "r2-2h-q040": {
      // EN: <p>The temperature of a reaction mixture is raised. What happens to the rate constant, <i>k</i>, and the activation energy, E<sub>a</sub>?</p>
      stem: "<p>반응 혼합물의 온도를 높여요. 속도 상수 <i>k</i>와 활성화 에너지 E<sub>a</sub>는 어떻게 될까요?</p>",
      options: [
        // EN: <i>k</i> increases; E<sub>a</sub> stays the same
        "<i>k</i>는 커지고, E<sub>a</sub>는 그대로이다",
        // EN: <i>k</i> increases; E<sub>a</sub> decreases
        "<i>k</i>는 커지고, E<sub>a</sub>는 작아진다",
        // EN: <i>k</i> stays the same; E<sub>a</sub> stays the same
        "<i>k</i>는 그대로이고, E<sub>a</sub>도 그대로이다",
        // EN: <i>k</i> stays the same; E<sub>a</sub> decreases
        "<i>k</i>는 그대로이고, E<sub>a</sub>는 작아진다",
      ],
      hints: [
        // EN: In k = Ae<sup>−Ea/RT</sup>, which quantity are you changing?
        "k = Ae<sup>−Ea/RT</sup>에서 바꾸는 양은 무엇일까요?",
      ],
      // EN: <p>Raising T makes −E<sub>a</sub>/RT less negative, so e<sup>−Ea/RT</sup> and <i>k</i> increase. E<sub>a</sub> is a property of the pathway and does not change.</p>
      solution: "<p>T를 높이면 −E<sub>a</sub>/RT가 덜 음수가 되므로 e<sup>−Ea/RT</sup>과 <i>k</i>가 커져요. E<sub>a</sub>는 반응 경로의 성질이므로 변하지 않아요.</p>",
      misconception: {
        // EN (option B): Temperature does not change E<sub>a</sub>. It changes the fraction of particles with energy ≥ E<sub>a</sub>. Lowering E<sub>a</sub> is what a catalyst does.
        "1": "온도는 E<sub>a</sub>를 바꾸지 않아요. 에너지가 E<sub>a</sub> 이상인 입자의 비율을 바꿀 뿐이에요. E<sub>a</sub>를 낮추는 것은 촉매가 하는 일이에요.",
        // EN (option C): The rate constant is temperature dependent: that is what the Arrhenius equation describes.
        "2": "속도 상수는 온도에 따라 달라져요. 아레니우스 식이 바로 그것을 나타내요.",
        // EN (option D): Both parts are wrong: k rises with temperature and E<sub>a</sub> is unchanged.
        "3": "둘 다 틀렸어요. k는 온도가 오르면 커지고 E<sub>a</sub>는 그대로예요.",
      },
    },

    // ── r2-2h-q041 · mcq · foundation · AHL · Reactivity 2.2.12 · 1 mark
    "r2-2h-q041": {
      // EN: <p>A graph of ln <i>k</i> (y-axis) against 1/<i>T</i> (x-axis) is a straight line. What is its gradient equal to?</p>
      stem: "<p>ln <i>k</i>(y축)를 1/<i>T</i>(x축)에 대해 나타낸 그래프는 직선이에요. 기울기는 무엇과 같을까요?</p>",
      options: [
        // EN: E<sub>a</sub>/<i>R</i>
        "E<sub>a</sub>/<i>R</i>",
        // EN: −E<sub>a</sub>/<i>R</i>
        "−E<sub>a</sub>/<i>R</i>",
        // EN: ln <i>A</i>
        "ln <i>A</i>",
        // EN: −E<sub>a</sub>/<i>RT</i>
        "−E<sub>a</sub>/<i>RT</i>",
      ],
      hints: [
        // EN: Compare ln k = −(E<sub>a</sub>/R)(1/T) + ln A with y = mx + c.
        "ln k = −(E<sub>a</sub>/R)(1/T) + ln A를 y = mx + c와 비교해 보세요.",
      ],
      // EN: <p>ln <i>k</i> = −(E<sub>a</sub>/R) × (1/T) + ln A has the form y = mx + c, so the gradient m = <strong>−E<sub>a</sub>/R</strong> and the intercept c = ln A.</p>
      solution: "<p>ln <i>k</i> = −(E<sub>a</sub>/R) × (1/T) + ln A는 y = mx + c의 꼴이므로 기울기 m = <strong>−E<sub>a</sub>/R</strong>이고 절편 c = ln A예요.</p>",
      misconception: {
        // EN (option A): The sign matters: ln k falls as 1/T rises, so the gradient is negative.
        "0": "부호가 중요해요. 1/T가 커지면 ln k는 작아지므로 기울기는 음수예요.",
        // EN (option C): ln A is the intercept on the y-axis, not the gradient.
        "2": "ln A는 y축 절편이지 기울기가 아니에요.",
        // EN (option D): T is part of the x variable (1/T). The gradient is a constant and contains no T.
        "3": "T는 x 변수(1/T)의 일부예요. 기울기는 상수이고 T를 포함하지 않아요.",
      },
    },

    // ── r2-2h-q042 · numeric · foundation · AHL · Reactivity 2.2.12 · 1 mark
    "r2-2h-q042": {
      // EN: <p>To plot an Arrhenius graph, a student needs 1/<i>T</i> for a reaction at 35.0 °C. Calculate 1/<i>T</i>, in <span class="unit">K-1</span>.</p>
      stem: "<p>아레니우스 그래프를 그리려고, 한 학생이 35.0 °C에서의 반응에 대한 1/<i>T</i>가 필요해요. 1/<i>T</i>를 <span class=\"unit\">K-1</span> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: Convert to kelvin first: add 273.15.
        "먼저 켈빈으로 바꾸세요. 273.15를 더해요.",
      ],
      // EN: <div class="worked__math"><i>T</i> = 35.0 + 273.15 = 308.15 K</div><div class="worked__math">1/<i>T</i> = 1 ÷ 308.15 = <b>3.245 × 10<sup>−3</sup> K<sup>−1</sup></b></div><p>Using 1/35.0 = 0.0286 is the classic mistake: the Arrhenius equation needs absolute temperature.</p>
      solution: "<div class=\"worked__math\"><i>T</i> = 35.0 + 273.15 = 308.15 K</div><div class=\"worked__math\">1/<i>T</i> = 1 ÷ 308.15 = <b>3.245 × 10<sup>−3</sup> K<sup>−1</sup></b></div><p>1/35.0 = 0.0286을 쓰는 것이 대표적인 실수예요. 아레니우스 식에는 절대 온도가 필요해요.</p>",
    },

    // ── r2-2h-q043 · numeric · exam · AHL · Reactivity 2.2.12 · 2 marks
    "r2-2h-q043": {
      // EN: <p>The best-fit line on a graph of ln <i>k</i> against 1/<i>T</i> has a gradient of −6.20 × 10<sup>3</sup> K. Calculate the activation energy, in <span class="unit">kJ mol-1</span>. Use R = 8.31 <span class="unit">J K-1 mol-1</span>.</p>
      stem: "<p>ln <i>k</i>–1/<i>T</i> 그래프의 최적 직선의 기울기가 −6.20 × 10<sup>3</sup> K예요. 활성화 에너지를 <span class=\"unit\">kJ mol-1</span> 단위로 계산하시오 (calculate). R = 8.31 <span class=\"unit\">J K-1 mol-1</span>을 쓰세요.</p>",
      hints: [
        // EN: gradient = −E<sub>a</sub>/R, so E<sub>a</sub> = −gradient × R.
        "기울기 = −E<sub>a</sub>/R이므로 E<sub>a</sub> = −기울기 × R.",
        // EN: R is in joules, so divide by 1000 for kJ.
        "R이 줄 단위이므로 kJ로 바꾸려면 1000으로 나누세요.",
      ],
      // EN: <div class="worked__math">E<sub>a</sub> = −(−6.20 × 10<sup>3</sup> K) × 8.31 J K<sup>−1</sup> mol<sup>−1</sup> = 51 522 J mol<sup>−1</sup></div><div class="worked__math">E<sub>a</sub> = <b>51.5 kJ mol<sup>−1</sup></b></div>
      solution: "<div class=\"worked__math\">E<sub>a</sub> = −(−6.20 × 10<sup>3</sup> K) × 8.31 J K<sup>−1</sup> mol<sup>−1</sup> = 51 522 J mol<sup>−1</sup></div><div class=\"worked__math\">E<sub>a</sub> = <b>51.5 kJ mol<sup>−1</sup></b></div>",
    },

    // ── r2-2h-q044 · mcq · exam · AHL · Reactivity 2.2.12 · 1 mark
    "r2-2h-q044": {
      // EN: <p>The gradient of an Arrhenius plot (ln <i>k</i> against 1/<i>T</i>) is −4.00 × 10<sup>3</sup> K. What is the activation energy?</p>
      stem: "<p>아레니우스 그래프(ln <i>k</i>–1/<i>T</i>)의 기울기가 −4.00 × 10<sup>3</sup> K예요. 활성화 에너지는 얼마일까요?</p>",
      options: [
        // EN: 33.2 <span class="unit">kJ mol-1</span>
        "33.2 <span class=\"unit\">kJ mol-1</span>",
        // EN: −33.2 <span class="unit">kJ mol-1</span>
        "−33.2 <span class=\"unit\">kJ mol-1</span>",
        // EN: 0.481 <span class="unit">kJ mol-1</span>
        "0.481 <span class=\"unit\">kJ mol-1</span>",
        // EN: 33 200 <span class="unit">kJ mol-1</span>
        "33 200 <span class=\"unit\">kJ mol-1</span>",
      ],
      hints: [
        // EN: E<sub>a</sub> = −gradient × R.
        "E<sub>a</sub> = −기울기 × R.",
        // EN: Check the unit of R.
        "R의 단위를 확인하세요.",
      ],
      // EN: <div class="worked__math">E<sub>a</sub> = 4.00 × 10<sup>3</sup> × 8.31 = 33 240 J mol<sup>−1</sup> = <b>33.2 kJ mol<sup>−1</sup></b></div>
      solution: "<div class=\"worked__math\">E<sub>a</sub> = 4.00 × 10<sup>3</sup> × 8.31 = 33 240 J mol<sup>−1</sup> = <b>33.2 kJ mol<sup>−1</sup></b></div>",
      misconception: {
        // EN (option B): The minus sign in gradient = −E<sub>a</sub>/R cancels the negative gradient. An activation energy is always positive.
        "1": "기울기 = −E<sub>a</sub>/R의 마이너스 부호가 음수인 기울기와 상쇄돼요. 활성화 에너지는 항상 양수예요.",
        // EN (option C): You divided by R instead of multiplying: E<sub>a</sub> = −gradient × R.
        "2": "R을 곱하지 않고 나눴어요. E<sub>a</sub> = −기울기 × R이에요.",
        // EN (option D): −gradient × R = 33 200 <em>J</em> mol<sup>−1</sup>, because R is in J K<sup>−1</sup> mol<sup>−1</sup>. In kJ it is 33.2.
        "3": "R의 단위가 J K<sup>−1</sup> mol<sup>−1</sup>이므로 −기울기 × R = 33 200 <em>J</em> mol<sup>−1</sup>이에요. kJ로는 33.2예요.",
      },
    },

    // ── r2-2h-q045 · numeric · exam · AHL · Reactivity 2.2.12 · 3 marks
    "r2-2h-q045": {
      // EN: <p>The rate constant of a first-order reaction is 2.15 × 10<sup>−4</sup> <span class="unit">s-1</span> at 20.0 °C and 1.38 × 10<sup>−3</sup> <span class="unit">s-1</span> at 40.0 °C.</p><p>Calculate the activation energy, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>1차 반응의 속도 상수가 20.0 °C에서 2.15 × 10<sup>−4</sup> <span class=\"unit\">s-1</span>, 40.0 °C에서 1.38 × 10<sup>−3</sup> <span class=\"unit\">s-1</span>이에요.</p><p>활성화 에너지를 <span class=\"unit\">kJ mol-1</span> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: Convert to kelvin: 293.15 K and 313.15 K.
        "켈빈으로 바꾸세요. 293.15 K와 313.15 K예요.",
        // EN: ln(k<sub>2</sub>/k<sub>1</sub>) = (E<sub>a</sub>/R)(1/T<sub>1</sub> − 1/T<sub>2</sub>). Rearrange for E<sub>a</sub>.
        "ln(k<sub>2</sub>/k<sub>1</sub>) = (E<sub>a</sub>/R)(1/T<sub>1</sub> − 1/T<sub>2</sub>). E<sub>a</sub>에 대해 정리하세요.",
      ],
      // EN: <div class="worked__math">ln(1.38 × 10<sup>−3</sup> ÷ 2.15 × 10<sup>−4</sup>) = ln 6.419 = 1.8592</div><div class="worked__math">1/293.15 − 1/313.15 = 2.1787 × 10<sup>−4</sup> K<sup>−1</sup></div><div class="worked__math">E<sub>a</sub> = 8.31 × 1.8592 ÷ 2.1787 × 10<sup>−4</sup> = 70 915 J mol<sup>−1</sup></div><div class="worked__math">E<sub>a</sub> = <b>70.9 kJ mol<sup>−1</sup></b></div>
      solution: "<div class=\"worked__math\">ln(1.38 × 10<sup>−3</sup> ÷ 2.15 × 10<sup>−4</sup>) = ln 6.419 = 1.8592</div><div class=\"worked__math\">1/293.15 − 1/313.15 = 2.1787 × 10<sup>−4</sup> K<sup>−1</sup></div><div class=\"worked__math\">E<sub>a</sub> = 8.31 × 1.8592 ÷ 2.1787 × 10<sup>−4</sup> = 70 915 J mol<sup>−1</sup></div><div class=\"worked__math\">E<sub>a</sub> = <b>70.9 kJ mol<sup>−1</sup></b></div>",
    },

    // ── r2-2h-q046 · short · exam · AHL · Reactivity 2.2.12 · 3 marks
    "r2-2h-q046": {
      // EN: <p>Outline how you would use measured rate constants at several temperatures to determine the activation energy of a reaction graphically.</p>
      stem: "<p>여러 온도에서 측정한 속도 상수로 반응의 활성화 에너지를 그래프로 구하는 방법을 간단히 설명하시오 (outline).</p>",
      hints: [
        // EN: Use the linear form of the Arrhenius equation from the data booklet.
        "데이터 부클릿에 있는 아레니우스 식의 직선 꼴을 쓰세요.",
        // EN: What do the gradient and the axes represent?
        "기울기와 축은 무엇을 나타낼까요?",
      ],
      // EN: <p>This is the y = mx + c form of ln k = −(E<sub>a</sub>/R)(1/T) + ln A. A straight best-fit line averages out random errors in individual points, which is why the gradient is taken from the line, not from two data points.</p>
      solution: "<p>ln k = −(E<sub>a</sub>/R)(1/T) + ln A를 y = mx + c 꼴로 본 거예요. 직선으로 최적화하면 각 점의 무작위 오차가 평균되므로, 기울기는 자료의 두 점이 아니라 직선에서 구해요.</p>",
      // EN: <p>Convert each temperature to kelvin and calculate 1/T and ln k for each one. Plot ln k (y-axis) against 1/T (x-axis) and draw the straight line of best fit. Find the gradient of the line using two points on it that are far apart. The gradient equals −E<sub>a</sub>/R, so E<sub>a</sub> = −gradient × 8.31 J K<sup>−1</sup> mol<sup>−1</sup> (then divide by 1000 for kJ mol<sup>−1</sup>).</p>
      answer: "<p>각 온도를 켈빈으로 바꾸고 각각 1/T와 ln k를 계산해요. ln k(y축)를 1/T(x축)에 대해 그리고 최적 직선을 그어요. 직선 위의 서로 멀리 떨어진 두 점으로 직선의 기울기를 구해요. 기울기는 −E<sub>a</sub>/R과 같으므로 E<sub>a</sub> = −기울기 × 8.31 J K<sup>−1</sup> mol<sup>−1</sup>이에요(kJ mol<sup>−1</sup>로 바꾸려면 1000으로 나눠요).</p>",
      markscheme: [
        // EN: Calculate 1/T (T in K) and ln k for each temperature.
        "각 온도에서 1/T(T는 K)와 ln k를 계산한다.",
        // EN: Plot ln k against 1/T and draw a straight line of best fit; find its gradient.
        "ln k를 1/T에 대해 그리고 최적 직선을 그은 다음, 그 기울기를 구한다.",
        // EN: Ea = −gradient × R (R = 8.31 J K⁻¹ mol⁻¹), giving Ea in J mol⁻¹.
        "Ea = −기울기 × R (R = 8.31 J K⁻¹ mol⁻¹)로 Ea를 J mol⁻¹ 단위로 구한다.",
      ],
    },

    // ── r2-2h-q047 · numeric · challenge · AHL · Reactivity 2.2.12 · 3 marks
    "r2-2h-q047": {
      // EN: <p>A reaction has E<sub>a</sub> = 65.0 <span class="unit">kJ mol-1</span> and <i>k</i> = 3.00 × 10<sup>−3</sup> <span class="unit">s-1</span> at 300 K. Calculate <i>k</i> at 320 K, in <span class="unit">s-1</span>.</p>
      stem: "<p>어떤 반응의 E<sub>a</sub> = 65.0 <span class=\"unit\">kJ mol-1</span>이고 300 K에서 <i>k</i> = 3.00 × 10<sup>−3</sup> <span class=\"unit\">s-1</span>이에요. 320 K에서의 <i>k</i>를 <span class=\"unit\">s-1</span> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: ln(k<sub>2</sub>/k<sub>1</sub>) = (E<sub>a</sub>/R)(1/T<sub>1</sub> − 1/T<sub>2</sub>). Use E<sub>a</sub> in J mol<sup>−1</sup>.
        "ln(k<sub>2</sub>/k<sub>1</sub>) = (E<sub>a</sub>/R)(1/T<sub>1</sub> − 1/T<sub>2</sub>). E<sub>a</sub>는 J mol<sup>−1</sup> 단위로 쓰세요.",
        // EN: Find k<sub>2</sub>/k<sub>1</sub> = e<sup>(that number)</sup>, then multiply by k<sub>1</sub>.
        "k<sub>2</sub>/k<sub>1</sub> = e<sup>(that number)</sup>을 구한 다음 k<sub>1</sub>을 곱하세요.",
      ],
      // EN: <div class="worked__math">(E<sub>a</sub>/R)(1/T<sub>1</sub> − 1/T<sub>2</sub>) = (65 000 ÷ 8.31) × (1/300 − 1/320) = 1.6296</div><div class="worked__math"><i>k</i><sub>2</sub>/<i>k</i><sub>1</sub> = e<sup>1.6296</sup> = 5.102</div><div class="worked__math"><i>k</i><sub>2</sub> = 5.102 × 3.00 × 10<sup>−3</sup> = <b>0.0153 s<sup>−1</sup></b></div><p>A 20 K rise makes this reaction about five times faster.</p>
      solution: "<div class=\"worked__math\">(E<sub>a</sub>/R)(1/T<sub>1</sub> − 1/T<sub>2</sub>) = (65 000 ÷ 8.31) × (1/300 − 1/320) = 1.6296</div><div class=\"worked__math\"><i>k</i><sub>2</sub>/<i>k</i><sub>1</sub> = e<sup>1.6296</sup> = 5.102</div><div class=\"worked__math\"><i>k</i><sub>2</sub> = 5.102 × 3.00 × 10<sup>−3</sup> = <b>0.0153 s<sup>−1</sup></b></div><p>20 K 올리면 이 반응은 약 5배 빨라져요.</p>",
    },

    // ── r2-2h-q048 · numeric · challenge · AHL · Reactivity 2.2.12 · 3 marks
    "r2-2h-q048": {
      // EN: <p>A reaction has E<sub>a</sub> = 52.0 <span class="unit">kJ mol-1</span>. At 298 K its rate constant is <i>k</i><sub>1</sub>. Calculate the temperature, in K, at which the rate constant is 2<i>k</i><sub>1</sub>.</p>
      stem: "<p>어떤 반응의 E<sub>a</sub> = 52.0 <span class=\"unit\">kJ mol-1</span>이에요. 298 K에서의 속도 상수가 <i>k</i><sub>1</sub>이에요. 속도 상수가 2<i>k</i><sub>1</sub>이 되는 온도를 K 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: ln(k<sub>2</sub>/k<sub>1</sub>) = ln 2 = (E<sub>a</sub>/R)(1/T<sub>1</sub> − 1/T<sub>2</sub>).
        "ln(k<sub>2</sub>/k<sub>1</sub>) = ln 2 = (E<sub>a</sub>/R)(1/T<sub>1</sub> − 1/T<sub>2</sub>).",
        // EN: Rearrange: 1/T<sub>2</sub> = 1/T<sub>1</sub> − R ln 2 / E<sub>a</sub>.
        "정리하면 1/T<sub>2</sub> = 1/T<sub>1</sub> − R ln 2 / E<sub>a</sub>.",
      ],
      // EN: <div class="worked__math">R ln 2 / E<sub>a</sub> = 8.31 × 0.6931 ÷ 52 000 = 1.1077 × 10<sup>−4</sup> K<sup>−1</sup></div><div class="worked__math">1/<i>T</i><sub>2</sub> = 1/298 − 1.1077 × 10<sup>−4</sup> = 3.2449 × 10<sup>−3</sup> K<sup>−1</sup></div><div class="worked__math"><i>T</i><sub>2</sub> = <b>308 K</b></div><p>This is the origin of the rough rule that a 10 K rise doubles the rate: it works only for E<sub>a</sub> near 50 kJ mol<sup>−1</sup> at room temperature.</p>
      solution: "<div class=\"worked__math\">R ln 2 / E<sub>a</sub> = 8.31 × 0.6931 ÷ 52 000 = 1.1077 × 10<sup>−4</sup> K<sup>−1</sup></div><div class=\"worked__math\">1/<i>T</i><sub>2</sub> = 1/298 − 1.1077 × 10<sup>−4</sup> = 3.2449 × 10<sup>−3</sup> K<sup>−1</sup></div><div class=\"worked__math\"><i>T</i><sub>2</sub> = <b>308 K</b></div><p>“10 K 오르면 속도가 2배”라는 대략적인 규칙은 여기서 나왔어요. 실온에서 E<sub>a</sub>가 50 kJ mol<sup>−1</sup> 근처일 때만 맞아요.</p>",
    },

    // ── r2-2h-q049 · mcq · foundation · AHL · Reactivity 2.2.13 · 1 mark
    "r2-2h-q049": {
      // EN: <p>What does the Arrhenius factor, <i>A</i>, in <i>k</i> = <i>A</i>e<sup>−Ea/RT</sup> take into account?</p>
      stem: "<p><i>k</i> = <i>A</i>e<sup>−Ea/RT</sup>의 아레니우스 인자 <i>A</i>는 무엇을 반영할까요?</p>",
      options: [
        // EN: The fraction of collisions with energy equal to or greater than E<sub>a</sub>
        "에너지가 E<sub>a</sub> 이상인 충돌의 비율",
        // EN: The concentrations of the reactants
        "반응물의 농도",
        // EN: The enthalpy change of the reaction
        "반응의 엔탈피 변화",
        // EN: The frequency of collisions with the proper orientation
        "알맞은 방향으로 일어나는 충돌의 빈도",
      ],
      hints: [
        // EN: Collision theory needs two things: enough energy and the right orientation. Which part of the equation handles each?
        "충돌 이론에는 충분한 에너지와 알맞은 방향, 두 가지가 필요해요. 식의 어느 부분이 각각을 담당할까요?",
      ],
      // EN: <p><i>A</i> takes into account the <strong>frequency of collisions with the proper orientation</strong>. The term e<sup>−Ea/RT</sup> takes into account the energy.</p>
      solution: "<p><i>A</i>는 <strong>알맞은 방향으로 일어나는 충돌의 빈도</strong>를 반영해요. e<sup>−Ea/RT</sup> 항이 에너지를 반영해요.</p>",
      misconception: {
        // EN (option A): That is the job of the exponential term e<sup>−Ea/RT</sup>.
        "0": "그것은 지수 항 e<sup>−Ea/RT</sup>이 하는 일이에요.",
        // EN (option B): Concentrations appear in the rate equation, not in k.
        "1": "농도는 k가 아니라 속도 식에 나타나요.",
        // EN (option C): ΔH does not appear in the Arrhenius equation. Rate depends on E<sub>a</sub>, not on ΔH.
        "2": "ΔH는 아레니우스 식에 나타나지 않아요. 속도는 ΔH가 아니라 E<sub>a</sub>에 따라 달라져요.",
      },
    },

    // ── r2-2h-q050 · numeric · exam · AHL · Reactivity 2.2.13 · 1 mark
    "r2-2h-q050": {
      // EN: <p>For a first-order reaction, the best-fit line of ln (<i>k</i> / <span class="unit">s-1</span>) against 1/<i>T</i> has an intercept on the y-axis of 25.4. Calculate the Arrhenius factor, <i>A</i>, in <span class="unit">s-1</span>.</p>
      stem: "<p>1차 반응에서 ln (<i>k</i> / <span class=\"unit\">s-1</span>)을 1/<i>T</i>에 대해 나타낸 최적 직선의 y축 절편이 25.4예요. 아레니우스 인자 <i>A</i>를 <span class=\"unit\">s-1</span> 단위로 계산하시오 (calculate).</p>",
      hints: [
        // EN: The intercept is ln A.
        "절편은 ln A예요.",
        // EN: A = e<sup>intercept</sup>.
        "A = e<sup>intercept</sup>.",
      ],
      // EN: <div class="worked__math"><i>A</i> = e<sup>25.4</sup> = <b>1.07 × 10<sup>11</sup> s<sup>−1</sup></b></div><p>A has the same units as k.</p>
      solution: "<div class=\"worked__math\"><i>A</i> = e<sup>25.4</sup> = <b>1.07 × 10<sup>11</sup> s<sup>−1</sup></b></div><p>A는 k와 단위가 같아요.</p>",
    },

    // ── r2-2h-q051 · multi · exam · AHL · Reactivity 2.2.13 · 1 mark
    "r2-2h-q051": {
      // EN: <p>A catalyst is added to a reaction at constant temperature. Which statements are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>일정한 온도에서 반응에 촉매를 넣어요. 옳은 설명은 무엇일까요? <strong>해당하는 것을 모두</strong> 고르세요.</p>",
      options: [
        // EN: The reaction follows a pathway with a lower E<sub>a</sub>.
        "반응은 E<sub>a</sub>가 더 낮은 경로로 진행된다.",
        // EN: The rate constant, <i>k</i>, increases.
        "속도 상수 <i>k</i>가 커진다.",
        // EN: The temperature at which <i>k</i> is measured increases.
        "<i>k</i>를 측정하는 온도가 높아진다.",
        // EN: The Arrhenius plot of the catalysed reaction has a less steep (less negative) gradient.
        "촉매를 넣은 반응의 아레니우스 그래프는 기울기가 더 완만하다(덜 음수이다).",
        // EN: The overall equation of the reaction changes.
        "반응의 전체 반응식이 바뀐다.",
      ],
      hints: [
        // EN: Gradient = −E<sub>a</sub>/R. What happens to it when E<sub>a</sub> is smaller?
        "기울기 = −E<sub>a</sub>/R. E<sub>a</sub>가 작아지면 기울기는 어떻게 될까요?",
      ],
      // EN: <p>An alternative pathway with lower E<sub>a</sub> makes e<sup>−Ea/RT</sup>, and so <i>k</i>, larger. A smaller E<sub>a</sub> gives a gradient −E<sub>a</sub>/R closer to zero. The overall equation does not change.</p>
      solution: "<p>E<sub>a</sub>가 더 낮은 다른 경로는 e<sup>−Ea/RT</sup>과 <i>k</i>를 크게 해요. E<sub>a</sub>가 작아지면 기울기 −E<sub>a</sub>/R은 0에 가까워져요. 전체 반응식은 바뀌지 않아요.</p>",
      misconception: {
        // EN (option C): A catalyst does not heat the mixture. It changes the pathway.
        "2": "촉매는 혼합물을 가열하지 않아요. 경로를 바꿔요.",
        // EN (option E): The catalyst is regenerated, so the overall equation is the same.
        "4": "촉매는 재생되므로 전체 반응식은 같아요.",
      },
    },

    // ── r2-2h-q052 · numeric · challenge · AHL · Reactivity 2.2.13 · 3 marks
    "r2-2h-q052": {
      // EN: <p>A first-order reaction has <i>k</i> = 5.0 × 10<sup>−5</sup> <span class="unit">s-1</span> at 300 K and <i>k</i> = 8.0 × 10<sup>−4</sup> <span class="unit">s-1</span> at 340 K.</p><p>Determine the Arrhenius factor, <i>A</i>, in <span class="unit">s-1</span>.</p>
      stem: "<p>1차 반응에서 300 K일 때 <i>k</i> = 5.0 × 10<sup>−5</sup> <span class=\"unit\">s-1</span>, 340 K일 때 <i>k</i> = 8.0 × 10<sup>−4</sup> <span class=\"unit\">s-1</span>이에요.</p><p>아레니우스 인자 <i>A</i>를 <span class=\"unit\">s-1</span> 단위로 구하시오 (determine).</p>",
      hints: [
        // EN: First find E<sub>a</sub> from the two rate constants.
        "먼저 두 속도 상수에서 E<sub>a</sub>를 구하세요.",
        // EN: Then use ln A = ln k<sub>1</sub> + E<sub>a</sub>/(RT<sub>1</sub>).
        "그다음 ln A = ln k<sub>1</sub> + E<sub>a</sub>/(RT<sub>1</sub>)을 쓰세요.",
      ],
      // EN: <div class="worked__math">ln(8.0 × 10<sup>−4</sup> ÷ 5.0 × 10<sup>−5</sup>) = ln 16 = 2.7726</div><div class="worked__math">1/300 − 1/340 = 3.9216 × 10<sup>−4</sup> K<sup>−1</sup></div><div class="worked__math">E<sub>a</sub> = 8.31 × 2.7726 ÷ 3.9216 × 10<sup>−4</sup> = 58 753 J mol<sup>−1</sup></div><div class="worked__math">ln <i>A</i> = ln(5.0 × 10<sup>−5</sup>) + 58 753 ÷ (8.31 × 300) = −9.9035 + 23.5670 = 13.6635</div><div class="worked__math"><i>A</i> = e<sup>13.6635</sup> = <b>8.6 × 10<sup>5</sup> s<sup>−1</sup></b></div><p>Keep all the digits of E<sub>a</sub> until the end. A small rounding in ln A becomes a large error in A.</p>
      solution: "<div class=\"worked__math\">ln(8.0 × 10<sup>−4</sup> ÷ 5.0 × 10<sup>−5</sup>) = ln 16 = 2.7726</div><div class=\"worked__math\">1/300 − 1/340 = 3.9216 × 10<sup>−4</sup> K<sup>−1</sup></div><div class=\"worked__math\">E<sub>a</sub> = 8.31 × 2.7726 ÷ 3.9216 × 10<sup>−4</sup> = 58 753 J mol<sup>−1</sup></div><div class=\"worked__math\">ln <i>A</i> = ln(5.0 × 10<sup>−5</sup>) + 58 753 ÷ (8.31 × 300) = −9.9035 + 23.5670 = 13.6635</div><div class=\"worked__math\"><i>A</i> = e<sup>13.6635</sup> = <b>8.6 × 10<sup>5</sup> s<sup>−1</sup></b></div><p>E<sub>a</sub>의 자릿수는 끝까지 모두 남기세요. ln A의 작은 반올림이 A에서는 큰 오차가 돼요.</p>",
    },

  }
});
