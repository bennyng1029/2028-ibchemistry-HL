/* r2-2h — ja question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'r2-2h', {
  questions: {

    // ── r2-2h-q001 · mcq · foundation · AHL · Reactivity 2.2.9 · 1 mark
    "r2-2h-q001": {
      // EN: <p>Why can the rate equation for a reaction <strong>not</strong> be written from its balanced equation?</p>
      stem: "<p>反応の速度式を、つり合った反応式から書くことが<strong>できない</strong>のはなぜですか。</p>",
      options: [
        // EN: The balanced equation does not show the states of the reactants.
        "つり合った反応式には、反応物の状態が示されていないから。",
        // EN: The coefficients in the balanced equation change with temperature.
        "つり合った反応式の係数は、温度によって変わるから。",
        // EN: Only reactants that are gases appear in a rate equation.
        "速度式に現れるのは、気体の反応物だけだから。",
        // EN: The rate equation depends on the mechanism, which the balanced equation does not show.
        "速度式は反応機構によって決まるが、つり合った反応式には反応機構が示されていないから。",
      ],
      hints: [
        // EN: Think about what the orders tell you: which particles take part in the slow step.
        "反応次数が何を表すか考えましょう。遅い段階にどの粒子が関わるかです。",
        // EN: Does the overall equation tell you the steps by which the reaction happens?
        "全体の反応式から、反応が進む段階がわかるでしょうか。",
      ],
      // EN: <p>The orders in a rate equation depend on the mechanism: the series of elementary steps, and in particular the slow step. The balanced equation shows only the overall change, not the steps, so the rate equation must be found by experiment.</p>
      solution: "<p>速度式の反応次数は、反応機構、つまり素反応の連なり、とくに遅い段階によって決まります。つり合った反応式が示すのは全体の変化だけで、段階は示しません。だから速度式は実験で求めなければなりません。</p>",
      misconception: {
        // EN (option A): State symbols do not decide the orders. Two reactions with the same states can have very different rate equations.
        "0": "状態記号は反応次数を決めません。状態が同じ 2 つの反応でも、速度式がまったく違うことがあります。",
        // EN (option B): Coefficients are fixed by conservation of atoms. They do not change with temperature.
        "1": "係数は原子の保存によって決まります。温度によって変わることはありません。",
        // EN (option C): Reactants in solution appear in rate equations too, for example [H<sup>+</sup>] in the iodination of propanone.
        "2": "溶液中の反応物も速度式に現れます。たとえば、プロパノンのヨウ素化での [H<sup>+</sup>] がそうです。",
      },
    },

    // ── r2-2h-q002 · order · foundation · AHL · Reactivity 2.2.9 · 1 mark
    "r2-2h-q002": {
      // EN: <p>Put these stages of the initial-rates method in order, to find the order with respect to reactant A.</p>
      stem: "<p>反応物 A についての反応次数を求める初速度法の段階を、順に並べなさい。</p>",
      options: [
        // EN: Make up several mixtures at the same temperature, each with a different starting [A] but the same starting concentrations of the other reactants.
        "同じ温度で、いくつかの混合物をつくる。A の初濃度はそれぞれ変え、ほかの反応物の初濃度は同じにする。",
        // EN: For each mixture, follow a property such as colour or gas volume against time.
        "各混合物について、色や気体の体積などの性質を、時間に対して追跡する。",
        // EN: Draw a tangent to each curve at time zero to find the initial rate.
        "各曲線の時間 0 での接線を引いて、初速度を求める。",
        // EN: Compare how the initial rate changes when [A] changes, and deduce the order with respect to A.
        "[A] を変えたとき初速度がどう変わるかを比べ、A についての反応次数を導く。",
      ],
      hints: [
        // EN: Only one concentration may change from one experiment to the next.
        "1 つの実験から次の実験へ移るとき、変えてよい濃度は 1 つだけです。",
        // EN: You need the data before you can draw a tangent, and the rates before you can compare them.
        "接線を引くにはデータが必要で、速度を比べるには速度が必要です。",
      ],
      // EN: <p>Plan the mixtures (only [A] changes, same temperature), measure, find each initial rate from a tangent at t = 0, then compare the factor change in rate with the factor change in [A].</p>
      solution: "<p>混合物を計画し（変えるのは [A] だけ、温度は同じ）、測定し、t = 0 での接線から各初速度を求め、そのあと、速度の倍率と [A] の倍率を比べます。</p>",
    },

    // ── r2-2h-q003 · numeric · exam · AHL · Reactivity 2.2.9 · 1 mark
    "r2-2h-q003": {
      // EN: <p>A reaction has the rate equation rate = <i>k</i>[A]<sup>2</sup>[B]. At constant temperature, [A] is tripled and [B] is doubled. By what factor does the rate increase?</p>
      stem: "<p>ある反応の速度式は rate = <i>k</i>[A]<sup>2</sup>[B] です。一定温度で、[A] を 3 倍、[B] を 2 倍にします。速度は何倍になりますか。</p>",
      hints: [
        // EN: Raise each concentration factor to the power of its order.
        "各濃度の倍率を、それぞれの反応次数乗します。",
        // EN: Multiply the two factors together.
        "2 つの倍率をかけ合わせます。",
      ],
      // EN: <div class="worked__math">factor = 3<sup>2</sup> × 2<sup>1</sup> = 9 × 2 = <b>18</b></div><p>A common slip is to add the factors (9 + 2 = 11). The rate equation is a product, so the factors multiply.</p>
      solution: "<div class=\"worked__math\">倍率 = 3<sup>2</sup> × 2<sup>1</sup> = 9 × 2 = <b>18</b></div><p>倍率を足してしまうミス（9 + 2 = 11）がよくあります。速度式は積の形なので、倍率はかけ算です。</p>",
    },

    // ── r2-2h-q004 · mcq · exam · AHL · Reactivity 2.2.9 · 1 mark
    "r2-2h-q004": {
      // EN: <p>The reaction X + Y + Z → products was studied at constant temperature.</p><div class="table-scroll"><table class="data"><caption>Initial rates (given data)</caption><thead><tr><th scope="col">Experiment</th><th scope="col" class="num">[X] / <span class="unit">mol dm-3</span></th><th scope="col" class="num">[Y] / <span class="unit">mol dm-3</span></th><th scope="col" class="num">[Z] / <span class="unit">mol dm-3</span></th><th scope="col" class="num">Initial rate / <span class="unit">mol dm-3 s-1</span></th></tr></thead><tbody><tr><th scope="row">1</th><td class="num">0.10</td><td class="num">0.10</td><td class="num">0.10</td><td class="num">1.5 × 10<sup>−4</sup></td></tr><tr><th scope="row">2</th><td class="num">0.20</td><td class="num">0.10</td><td class="num">0.10</td><td class="num">6.0 × 10<sup>−4</sup></td></tr><tr><th scope="row">3</th><td class="num">0.10</td><td class="num">0.30</td><td class="num">0.10</td><td class="num">1.5 × 10<sup>−4</sup></td></tr><tr><th scope="row">4</th><td class="num">0.10</td><td class="num">0.10</td><td class="num">0.20</td><td class="num">3.0 × 10<sup>−4</sup></td></tr></tbody></table></div><p>What is the rate equation?</p>
      stem: "<p>反応 X + Y + Z → 生成物を、一定温度で調べました。</p><div class=\"table-scroll\"><table class=\"data\"><caption>初速度（与えられたデータ）</caption><thead><tr><th scope=\"col\">実験</th><th scope=\"col\" class=\"num\">[X] / <span class=\"unit\">mol dm-3</span></th><th scope=\"col\" class=\"num\">[Y] / <span class=\"unit\">mol dm-3</span></th><th scope=\"col\" class=\"num\">[Z] / <span class=\"unit\">mol dm-3</span></th><th scope=\"col\" class=\"num\">初速度 / <span class=\"unit\">mol dm-3 s-1</span></th></tr></thead><tbody><tr><th scope=\"row\">1</th><td class=\"num\">0.10</td><td class=\"num\">0.10</td><td class=\"num\">0.10</td><td class=\"num\">1.5 × 10<sup>−4</sup></td></tr><tr><th scope=\"row\">2</th><td class=\"num\">0.20</td><td class=\"num\">0.10</td><td class=\"num\">0.10</td><td class=\"num\">6.0 × 10<sup>−4</sup></td></tr><tr><th scope=\"row\">3</th><td class=\"num\">0.10</td><td class=\"num\">0.30</td><td class=\"num\">0.10</td><td class=\"num\">1.5 × 10<sup>−4</sup></td></tr><tr><th scope=\"row\">4</th><td class=\"num\">0.10</td><td class=\"num\">0.10</td><td class=\"num\">0.20</td><td class=\"num\">3.0 × 10<sup>−4</sup></td></tr></tbody></table></div><p>速度式はどれですか。</p>",
      options: [
        // EN: rate = <i>k</i>[X][Y][Z]
        "rate = <i>k</i>[X][Y][Z]",
        // EN: rate = <i>k</i>[X]<sup>2</sup>[Y][Z]
        "rate = <i>k</i>[X]<sup>2</sup>[Y][Z]",
        // EN: rate = <i>k</i>[X][Z]<sup>2</sup>
        "rate = <i>k</i>[X][Z]<sup>2</sup>",
        // EN: rate = <i>k</i>[X]<sup>2</sup>[Z]
        "rate = <i>k</i>[X]<sup>2</sup>[Z]",
      ],
      hints: [
        // EN: Compare experiment 1 with each of the others in turn. Only one concentration changes each time.
        "実験 1 を、ほかの実験と 1 つずつ比べます。そのつど変わる濃度は 1 つだけです。",
        // EN: A factor of 4 for a doubling means second order. No change means zero order.
        "2 倍で 4 倍になれば 2 次です。変化がなければ 0 次です。",
      ],
      // EN: <div class="worked__math">1 → 2: [X] × 2, rate × 4: second order in X</div><div class="worked__math">1 → 3: [Y] × 3, rate × 1: zero order in Y</div><div class="worked__math">1 → 4: [Z] × 2, rate × 2: first order in Z</div><p>So rate = <i>k</i>[X]<sup>2</sup>[Z], third order overall.</p>
      solution: "<div class=\"worked__math\">1 → 2：[X] × 2、速度 × 4：X について 2 次</div><div class=\"worked__math\">1 → 3：[Y] × 3、速度 × 1：Y について 0 次</div><div class=\"worked__math\">1 → 4：[Z] × 2、速度 × 2：Z について 1 次</div><p>したがって rate = <i>k</i>[X]<sup>2</sup>[Z]、全体で 3 次です。</p>",
      misconception: {
        // EN (option A): This assumes every reactant is first order, as if the rate equation could be read from the equation. Compare the experiments.
        "0": "すべての反応物が 1 次だと決めつけています。反応式から速度式が読み取れるわけではありません。実験どうしを比べましょう。",
        // EN (option B): In experiments 1 and 3, [Y] triples but the rate does not change, so Y is zero order and does not appear.
        "1": "実験 1 と 3 では [Y] が 3 倍になっても速度は変わらないので、Y は 0 次で、速度式には現れません。",
        // EN (option C): The orders are swapped. Doubling [X] makes the rate 4 times bigger (second order); doubling [Z] doubles it (first order).
        "2": "次数が入れ替わっています。[X] を 2 倍にすると速度は 4 倍（2 次）、[Z] を 2 倍にすると 2 倍（1 次）です。",
      },
    },

    // ── r2-2h-q005 · numeric · exam · AHL · Reactivity 2.2.9 · 2 marks
    "r2-2h-q005": {
      // EN: <p>For the reaction of X with Y at constant temperature:</p><div class="table-scroll"><table class="data"><caption>Initial rates (given data)</caption><thead><tr><th scope="col">Experiment</th><th scope="col" class="num">[X] / <span class="unit">mol dm-3</span></th><th scope="col" class="num">[Y] / <span class="unit">mol dm-3</span></th><th scope="col" class="num">Initial rate / <span class="unit">mol dm-3 s-1</span></th></tr></thead><tbody><tr><th scope="row">1</th><td class="num">0.050</td><td class="num">0.10</td><td class="num">3.20 × 10<sup>−5</sup></td></tr><tr><th scope="row">2</th><td class="num">0.10</td><td class="num">0.10</td><td class="num">6.40 × 10<sup>−5</sup></td></tr><tr><th scope="row">3</th><td class="num">0.050</td><td class="num">0.30</td><td class="num">2.88 × 10<sup>−4</sup></td></tr><tr><th scope="row">4</th><td class="num">0.20</td><td class="num">0.20</td><td class="num">?</td></tr></tbody></table></div><p>Calculate the initial rate in experiment 4, in <span class="unit">mol dm-3 s-1</span>.</p>
      stem: "<p>一定温度での X と Y の反応について：</p><div class=\"table-scroll\"><table class=\"data\"><caption>初速度（与えられたデータ）</caption><thead><tr><th scope=\"col\">実験</th><th scope=\"col\" class=\"num\">[X] / <span class=\"unit\">mol dm-3</span></th><th scope=\"col\" class=\"num\">[Y] / <span class=\"unit\">mol dm-3</span></th><th scope=\"col\" class=\"num\">初速度 / <span class=\"unit\">mol dm-3 s-1</span></th></tr></thead><tbody><tr><th scope=\"row\">1</th><td class=\"num\">0.050</td><td class=\"num\">0.10</td><td class=\"num\">3.20 × 10<sup>−5</sup></td></tr><tr><th scope=\"row\">2</th><td class=\"num\">0.10</td><td class=\"num\">0.10</td><td class=\"num\">6.40 × 10<sup>−5</sup></td></tr><tr><th scope=\"row\">3</th><td class=\"num\">0.050</td><td class=\"num\">0.30</td><td class=\"num\">2.88 × 10<sup>−4</sup></td></tr><tr><th scope=\"row\">4</th><td class=\"num\">0.20</td><td class=\"num\">0.20</td><td class=\"num\">?</td></tr></tbody></table></div><p>実験 4 の初速度を、<span class=\"unit\">mol dm-3 s-1</span> で計算しなさい。</p>",
      hints: [
        // EN: Experiments 1 and 2 give the order in X. Experiments 1 and 3 give the order in Y (the factor is 3, not 2).
        "実験 1 と 2 から X についての反応次数がわかります。実験 1 と 3 から Y についての反応次数がわかります（倍率は 2 ではなく 3 です）。",
        // EN: From experiment 1 to experiment 4, [X] × 4 and [Y] × 2. Apply each factor to the power of its order.
        "実験 1 から実験 4 では、[X] が 4 倍、[Y] が 2 倍です。それぞれの倍率を、反応次数乗します。",
      ],
      // EN: <div class="worked__math">1 → 2: [X] × 2, rate × 2: first order in X</div><div class="worked__math">1 → 3: [Y] × 3, rate × 9 = 3<sup>2</sup>: second order in Y</div><div class="worked__math">rate = <i>k</i>[X][Y]<sup>2</sup></div><div class="worked__math">1 → 4: rate × 4 × 2<sup>2</sup> = × 16</div><div class="worked__math">rate = 16 × 3.20 × 10<sup>−5</sup> = <b>5.12 × 10<sup>−4</sup> mol dm<sup>−3</sup> s<sup>−1</sup></b></div><p>You can also find <i>k</i> = 3.20 × 10<sup>−5</sup> ÷ (0.050 × 0.10<sup>2</sup>) = 0.064 <span class="unit">dm6 mol-2 s-1</span> and then rate = 0.064 × 0.20 × 0.20<sup>2</sup>.</p>
      solution: "<div class=\"worked__math\">1 → 2：[X] × 2、速度 × 2：X について 1 次</div><div class=\"worked__math\">1 → 3：[Y] × 3、速度 × 9 = 3<sup>2</sup>：Y について 2 次</div><div class=\"worked__math\">rate = <i>k</i>[X][Y]<sup>2</sup></div><div class=\"worked__math\">1 → 4：速度 × 4 × 2<sup>2</sup> = × 16</div><div class=\"worked__math\">rate = 16 × 3.20 × 10<sup>−5</sup> = <b>5.12 × 10<sup>−4</sup> mol dm<sup>−3</sup> s<sup>−1</sup></b></div><p>先に <i>k</i> = 3.20 × 10<sup>−5</sup> ÷ (0.050 × 0.10<sup>2</sup>) = 0.064 <span class=\"unit\">dm6 mol-2 s-1</span> を求めて、rate = 0.064 × 0.20 × 0.20<sup>2</sup> としても求められます。</p>",
    },

    // ── r2-2h-q006 · mcq · exam · AHL · Reactivity 2.2.9 · 1 mark
    "r2-2h-q006": {
      // EN: <p>A reaction between P and Q is known to be first order with respect to P. In two experiments at the same temperature, <strong>both</strong> [P] and [Q] were doubled, and the initial rate increased by a factor of 8.</p><p>What is the order with respect to Q?</p>
      stem: "<p>P と Q の反応は、P について 1 次であることがわかっています。同じ温度での 2 つの実験で、[P] と [Q] を<strong>どちらも</strong> 2 倍にしたところ、初速度は 8 倍になりました。</p><p>Q についての反応次数はいくつですか。</p>",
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
        "[P] だけを 2 倍にすると、速度は 2<sup>1</sup> = 2 倍になります。",
        // EN: The rest of the factor of 8 must come from Q: 8 ÷ 2 = 2<sup>n</sup>.
        "8 倍のうち、残りは Q によるものです。8 ÷ 2 = 2<sup>n</sup>。",
      ],
      // EN: <div class="worked__math">factor from P = 2<sup>1</sup> = 2</div><div class="worked__math">factor from Q = 8 ÷ 2 = 4 = 2<sup>2</sup></div><p>So the reaction is <strong>second order</strong> with respect to Q.</p>
      solution: "<div class=\"worked__math\">P による倍率 = 2<sup>1</sup> = 2</div><div class=\"worked__math\">Q による倍率 = 8 ÷ 2 = 4 = 2<sup>2</sup></div><p>したがって、Q について<strong>2 次</strong>です。</p>",
      misconception: {
        // EN (option A): If Q were zero order, doubling both concentrations would only double the rate (from P).
        "0": "Q が 0 次なら、2 つの濃度を 2 倍にしても、速度は（P による）2 倍にしかなりません。",
        // EN (option B): With first order in both, the rate would rise 2 × 2 = 4 times, not 8.
        "1": "両方が 1 次なら、速度は 2 × 2 = 4 倍で、8 倍にはなりません。",
        // EN (option D): You may have divided 8 by 2 and then added 1, or forgotten the contribution from P. Also, only orders 0, 1 and 2 are used for a single reactant here.
        "3": "8 を 2 で割ったあとに 1 を足したか、P の寄与を忘れたのかもしれません。また、ここでは 1 つの反応物の反応次数は 0、1、2 だけを使います。",
      },
    },

    // ── r2-2h-q007 · short · exam · AHL · Reactivity 2.2.9 · 3 marks
    "r2-2h-q007": {
      // EN: <p>Bromate(V) ions react with bromide ions in acid. A student finds these initial rates at 25 °C:</p><div class="table-scroll"><table class="data"><caption>Initial rates (given data)</caption><thead><tr><th scope="col">Experiment</th><th scope="col" class="num">[<span class="chem">BrO3-</span>] / <span class="unit">mol dm-3</span></th><th scope="col" class="num">[<span class="chem">Br-</span>] / <span class="unit">mol dm-3</span></th><th scope="col" class="num">[<span class="chem">H+</span>] / <span class="unit">mol dm-3</span></th><th scope="col" class="num">Initial rate / <span class="unit">mol dm-3 s-1</span></th></tr></thead><tbody><tr><th scope="row">1</th><td class="num">0.010</td><td class="num">0.050</td><td class="num">0.10</td><td class="num">1.2 × 10<sup>−5</sup></td></tr><tr><th scope="row">2</th><td class="num">0.020</td><td class="num">0.050</td><td class="num">0.10</td><td class="num">2.4 × 10<sup>−5</sup></td></tr><tr><th scope="row">3</th><td class="num">0.020</td><td class="num">0.10</td><td class="num">0.10</td><td class="num">4.8 × 10<sup>−5</sup></td></tr><tr><th scope="row">4</th><td class="num">0.010</td><td class="num">0.050</td><td class="num">0.20</td><td class="num">4.8 × 10<sup>−5</sup></td></tr></tbody></table></div><p>Deduce the rate equation. Show how you used the data.</p>
      stem: "<p>臭素酸(V)イオンは、酸性溶液中で臭化物イオンと反応します。ある生徒が、25 °C で次の初速度を得ました。</p><div class=\"table-scroll\"><table class=\"data\"><caption>初速度（与えられたデータ）</caption><thead><tr><th scope=\"col\">実験</th><th scope=\"col\" class=\"num\">[<span class=\"chem\">BrO3-</span>] / <span class=\"unit\">mol dm-3</span></th><th scope=\"col\" class=\"num\">[<span class=\"chem\">Br-</span>] / <span class=\"unit\">mol dm-3</span></th><th scope=\"col\" class=\"num\">[<span class=\"chem\">H+</span>] / <span class=\"unit\">mol dm-3</span></th><th scope=\"col\" class=\"num\">初速度 / <span class=\"unit\">mol dm-3 s-1</span></th></tr></thead><tbody><tr><th scope=\"row\">1</th><td class=\"num\">0.010</td><td class=\"num\">0.050</td><td class=\"num\">0.10</td><td class=\"num\">1.2 × 10<sup>−5</sup></td></tr><tr><th scope=\"row\">2</th><td class=\"num\">0.020</td><td class=\"num\">0.050</td><td class=\"num\">0.10</td><td class=\"num\">2.4 × 10<sup>−5</sup></td></tr><tr><th scope=\"row\">3</th><td class=\"num\">0.020</td><td class=\"num\">0.10</td><td class=\"num\">0.10</td><td class=\"num\">4.8 × 10<sup>−5</sup></td></tr><tr><th scope=\"row\">4</th><td class=\"num\">0.010</td><td class=\"num\">0.050</td><td class=\"num\">0.20</td><td class=\"num\">4.8 × 10<sup>−5</sup></td></tr></tbody></table></div><p>速度式を導きなさい (deduce)。データをどう使ったかも示しなさい。</p>",
      hints: [
        // EN: Find pairs of experiments in which only one concentration changes.
        "濃度が 1 つだけ変わる実験の組を探します。",
        // EN: For Br⁻, use experiments 2 and 3, not 1 and 3: in 1 and 3 two concentrations change.
        "Br⁻ には、実験 1 と 3 ではなく 2 と 3 を使います。1 と 3 では、2 つの濃度が変わっています。",
      ],
      // EN: <p>Experiments 1 and 3 cannot be used for Br⁻ on their own, because [<span class="chem">BrO3-</span>] also changes. Use 2 and 3.</p><div class="worked__math">1 → 2: rate × 2 when [BrO<sub>3</sub><sup>−</sup>] × 2: order 1</div><div class="worked__math">2 → 3: rate × 2 when [Br<sup>−</sup>] × 2: order 1</div><div class="worked__math">1 → 4: rate × 4 when [H<sup>+</sup>] × 2: order 2</div><p>rate = <i>k</i>[BrO<sub>3</sub><sup>−</sup>][Br<sup>−</sup>][H<sup>+</sup>]<sup>2</sup>, fourth order overall. Each order is 2 or less, as the course requires; the overall order can be larger.</p>
      solution: "<p>実験 1 と 3 は、そのままでは Br⁻ に使えません。[<span class=\"chem\">BrO3-</span>] も変わっているからです。2 と 3 を使います。</p><div class=\"worked__math\">1 → 2：[BrO<sub>3</sub><sup>−</sup>] × 2 で速度 × 2：1 次</div><div class=\"worked__math\">2 → 3：[Br<sup>−</sup>] × 2 で速度 × 2：1 次</div><div class=\"worked__math\">1 → 4：[H<sup>+</sup>] × 2 で速度 × 4：2 次</div><p>rate = <i>k</i>[BrO<sub>3</sub><sup>−</sup>][Br<sup>−</sup>][H<sup>+</sup>]<sup>2</sup>、全体で 4 次です。各反応次数は、コースの要求どおり 2 以下です。全次数はそれより大きくなってもかまいません。</p>",
      // EN: <p>1 → 2: [<span class="chem">BrO3-</span>] doubles and the rate doubles, so first order in <span class="chem">BrO3-</span>.</p><p>2 → 3: [<span class="chem">Br-</span>] doubles and the rate doubles, so first order in <span class="chem">Br-</span>.</p><p>1 → 4: [<span class="chem">H+</span>] doubles and the rate is 4 times bigger, so second order in <span class="chem">H+</span>.</p><p>rate = <i>k</i>[<span class="chem">BrO3-</span>][<span class="chem">Br-</span>][<span class="chem">H+</span>]<sup>2</sup></p>
      answer: "<p>1 → 2：[<span class=\"chem\">BrO3-</span>] が 2 倍で速度も 2 倍なので、<span class=\"chem\">BrO3-</span> について 1 次。</p><p>2 → 3：[<span class=\"chem\">Br-</span>] が 2 倍で速度も 2 倍なので、<span class=\"chem\">Br-</span> について 1 次。</p><p>1 → 4：[<span class=\"chem\">H+</span>] が 2 倍で速度は 4 倍なので、<span class=\"chem\">H+</span> について 2 次。</p><p>rate = <i>k</i>[<span class=\"chem\">BrO3-</span>][<span class=\"chem\">Br-</span>][<span class=\"chem\">H+</span>]<sup>2</sup></p>",
      markscheme: [
        // EN: First order in BrO₃⁻ AND first order in Br⁻, each with the pair of experiments used (1 and 2; 2 and 3).
        "BrO₃⁻ について 1 次、かつ Br⁻ について 1 次。それぞれ、使った実験の組（1 と 2、2 と 3）を示している。",
        // EN: Second order in H⁺, from experiments 1 and 4 (rate × 4 when [H⁺] × 2).
        "実験 1 と 4 から、H⁺ について 2 次（[H⁺] × 2 で速度 × 4）。",
        // EN: rate = k[BrO₃⁻][Br⁻][H⁺]² (accept ECF from wrong orders).
        "rate = k[BrO₃⁻][Br⁻][H⁺]²（誤った反応次数からの誤差の持ち越し (ECF) は認める）。",
      ],
    },

    // ── r2-2h-q008 · numeric · challenge · AHL · Reactivity 2.2.9 · 2 marks
    "r2-2h-q008": {
      // EN: <p>A reaction has the rate equation rate = <i>k</i>[A][B]<sup>2</sup>, with <i>k</i> = 1.20 <span class="unit">dm6 mol-2 s-1</span> at 298 K.</p><p>In one experiment at 298 K, [A] = 0.150 <span class="unit">mol dm-3</span> and the initial rate is 2.70 × 10<sup>−4</sup> <span class="unit">mol dm-3 s-1</span>. Calculate the concentration of B, in <span class="unit">mol dm-3</span>.</p>
      stem: "<p>ある反応の速度式は rate = <i>k</i>[A][B]<sup>2</sup> で、298 K で <i>k</i> = 1.20 <span class=\"unit\">dm6 mol-2 s-1</span> です。</p><p>298 K での 1 回の実験で、[A] = 0.150 <span class=\"unit\">mol dm-3</span>、初速度は 2.70 × 10<sup>−4</sup> <span class=\"unit\">mol dm-3 s-1</span> でした。B の濃度を <span class=\"unit\">mol dm-3</span> で計算しなさい。</p>",
      hints: [
        // EN: Rearrange: [B]<sup>2</sup> = rate ÷ (<i>k</i>[A]).
        "式を変形します。[B]<sup>2</sup> = rate ÷ (<i>k</i>[A])。",
        // EN: Do not forget to take the square root at the end.
        "最後に平方根をとるのを忘れないようにしましょう。",
      ],
      // EN: <div class="worked__math">[B]<sup>2</sup> = 2.70 × 10<sup>−4</sup> ÷ (1.20 × 0.150) = 1.50 × 10<sup>−3</sup></div><div class="worked__math">[B] = √(1.50 × 10<sup>−3</sup>) = <b>0.0387 mol dm<sup>−3</sup></b></div>
      solution: "<div class=\"worked__math\">[B]<sup>2</sup> = 2.70 × 10<sup>−4</sup> ÷ (1.20 × 0.150) = 1.50 × 10<sup>−3</sup></div><div class=\"worked__math\">[B] = √(1.50 × 10<sup>−3</sup>) = <b>0.0387 mol dm<sup>−3</sup></b></div>",
    },

    // ── r2-2h-q009 · mcq · foundation · AHL · Reactivity 2.2.10 · 1 mark
    "r2-2h-q009": {
      // EN: <p>A graph of rate against [A] is a horizontal straight line. What is the order with respect to A?</p>
      stem: "<p>速度と [A] のグラフが水平な直線になりました。A についての反応次数はいくつですか。</p>",
      options: [
        // EN: 1
        "1",
        // EN: 0
        "0",
        // EN: 2
        "2",
        // EN: It cannot be found from this graph.
        "このグラフからは求められない。",
      ],
      hints: [
        // EN: What happens to the rate when [A] doubles, if the line is horizontal?
        "線が水平なら、[A] を 2 倍にしたとき、速度はどうなるでしょうか。",
      ],
      // EN: <p>The rate is the same at every concentration of A, so rate = <i>k</i>[A]<sup>0</sup> = <i>k</i>. The reaction is <strong>zero order</strong> in A.</p>
      solution: "<p>速度は A のどの濃度でも同じなので、rate = <i>k</i>[A]<sup>0</sup> = <i>k</i> です。A について<strong>0 次</strong>です。</p>",
      misconception: {
        // EN (option A): First order gives a straight line on this graph, but it slopes up from the origin: rate ∝ [A].
        "0": "1 次でもこのグラフは直線になりますが、原点から右上がりになります。rate ∝ [A] です。",
        // EN (option C): Second order gives an upward curve through the origin.
        "2": "2 次なら、原点を通る上向きの曲線になります。",
        // EN (option D): The rate–[A] graph is the most direct way to see the order. A horizontal line means the rate does not change with [A].
        "3": "速度–[A] グラフは、反応次数がいちばん直接にわかるグラフです。水平な線は、速度が [A] によって変わらないことを意味します。",
      },
    },

    // ── r2-2h-q010 · mcq · foundation · AHL · Reactivity 2.2.10 · 1 mark
    "r2-2h-q010": {
      // EN: <p>A graph of [A] against time is a straight line with a negative gradient, until A is used up. What is the order with respect to A?</p>
      stem: "<p>[A] と時間のグラフが、A が使い果たされるまで、傾きが負の直線になりました。A についての反応次数はいくつですか。</p>",
      options: [
        // EN: 1
        "1",
        // EN: 0
        "0",
        // EN: 2
        "2",
        // EN: It depends on the starting concentration.
        "初濃度による。",
      ],
      hints: [
        // EN: The gradient of a concentration–time graph is minus the rate.
        "濃度–時間グラフの傾きは、速度にマイナスをつけた値です。",
        // EN: A straight line has the same gradient everywhere. What does that say about the rate as [A] falls?
        "直線は、どこでも傾きが同じです。[A] が減るとき、速度についてそれは何を意味するでしょうか。",
      ],
      // EN: <p>A constant gradient means a constant rate, even though [A] is falling. The rate does not depend on [A], so the reaction is <strong>zero order</strong> in A.</p>
      solution: "<p>傾きが一定なら速度も一定です。[A] が減っていてもです。速度は [A] によらないので、A について<strong>0 次</strong>です。</p>",
      misconception: {
        // EN (option A): This confuses the two graphs. A <em>rate–[A]</em> straight line through the origin means first order. On a concentration–time graph, first order gives a curve.
        "0": "2 つのグラフを取り違えています。<em>速度–[A]</em> グラフで原点を通る直線なら 1 次です。濃度–時間グラフで 1 次なら、曲線になります。",
        // EN (option C): Second order gives a curve that is steep at first and then levels off.
        "2": "2 次なら、最初は急で、そのあと平らになっていく曲線になります。",
        // EN (option D): The shape tells you the order, whatever the starting concentration.
        "3": "初濃度が何であっても、グラフの形から反応次数がわかります。",
      },
    },

    // ── r2-2h-q011 · numeric · foundation · AHL · Reactivity 2.2.10 · 1 mark
    "r2-2h-q011": {
      // EN: <p>What is the overall order of a reaction with the rate equation rate = <i>k</i>[X][Y]<sup>2</sup>?</p>
      stem: "<p>速度式が rate = <i>k</i>[X][Y]<sup>2</sup> の反応の全次数はいくつですか。</p>",
      hints: [
        // EN: The overall order is the sum of the individual orders.
        "全次数は、各反応次数の和です。",
      ],
      // EN: <div class="worked__math">overall order = 1 + 2 = <b>3</b></div>
      solution: "<div class=\"worked__math\">全次数 = 1 + 2 = <b>3</b></div>",
    },

    // ── r2-2h-q012 · multi · exam · AHL · Reactivity 2.2.10 · 1 mark
    "r2-2h-q012": {
      // EN: <p>A reaction is second order with respect to A and zero order with respect to everything else. Which statements are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>ある反応は、A について 2 次で、ほかのすべてについて 0 次です。正しい記述は<strong>すべて</strong>選びなさい。</p>",
      options: [
        // EN: A graph of rate against [A] is a curve through the origin that gets steeper.
        "速度と [A] のグラフは、原点を通り、だんだん急になる曲線である。",
        // EN: Halving [A] halves the rate.
        "[A] を半分にすると、速度も半分になる。",
        // EN: A graph of [A] against time is a curve whose gradient becomes less steep with time.
        "[A] と時間のグラフは曲線で、時間がたつにつれて傾きが緩やかになる。",
        // EN: The units of <i>k</i> are <span class="unit">dm3 mol-1 s-1</span>.
        "<i>k</i> の単位は <span class=\"unit\">dm3 mol-1 s-1</span> である。",
        // EN: A graph of [A] against time is a straight line.
        "[A] と時間のグラフは直線である。",
      ],
      hints: [
        // EN: rate = <i>k</i>[A]<sup>2</sup>. What does a factor of ½ do?
        "rate = <i>k</i>[A]<sup>2</sup> です。½ 倍にすると、どうなるでしょうか。",
        // EN: Work out the units from <i>k</i> = rate ÷ [A]<sup>2</sup>.
        "<i>k</i> = rate ÷ [A]<sup>2</sup> から、単位を求めます。",
      ],
      // EN: <p>rate = <i>k</i>[A]<sup>2</sup>: the rate–[A] graph is a parabola through the origin; the [A]–time curve gets less steep as [A] falls; halving [A] quarters the rate; <i>k</i> = <span class="unit">mol dm-3 s-1</span> ÷ (<span class="unit">mol dm-3</span>)<sup>2</sup> = <span class="unit">dm3 mol-1 s-1</span>.</p>
      solution: "<p>rate = <i>k</i>[A]<sup>2</sup>：速度–[A] グラフは原点を通る放物線です。[A]–時間の曲線は、[A] が減るにつれて緩やかになります。[A] を半分にすると速度は ¼ になります。<i>k</i> = <span class=\"unit\">mol dm-3 s-1</span> ÷ (<span class=\"unit\">mol dm-3</span>)<sup>2</sup> = <span class=\"unit\">dm3 mol-1 s-1</span> です。</p>",
      misconception: {
        // EN (option B): Halving [A] makes the rate (½)<sup>2</sup> = ¼ as big for a second-order reaction.
        "1": "2 次反応では、[A] を半分にすると、速度は (½)<sup>2</sup> = ¼ になります。",
        // EN (option E): Only a zero-order reaction gives a straight concentration–time line.
        "4": "濃度–時間グラフが直線になるのは、0 次反応だけです。",
      },
    },

    // ── r2-2h-q013 · mcq · exam · AHL · Reactivity 2.2.10 · 1 mark
    "r2-2h-q013": {
      // EN: <p>In the reaction A + B → C, tripling [B] while [A] stays the same does not change the initial rate. Which statement is correct?</p>
      stem: "<p>反応 A + B → C で、[A] を変えずに [B] を 3 倍にしても、初速度は変わりません。正しい記述はどれですか。</p>",
      options: [
        // EN: B does not take part in the reaction.
        "B は反応に関わっていない。",
        // EN: B must be a catalyst.
        "B は触媒にちがいない。",
        // EN: B does not take part in the rate-determining step or in any step before it.
        "B は、律速段階にも、それより前のどの段階にも関わっていない。",
        // EN: The reaction is zero order overall.
        "この反応は全体で 0 次である。",
      ],
      hints: [
        // EN: Zero order means [B] does not affect the rate.
        "0 次とは、[B] が速度に影響しないことです。",
        // EN: Which steps of a mechanism control the rate?
        "反応機構のどの段階が速度を決めるでしょうか。",
      ],
      // EN: <p>The reaction is zero order in B. B is consumed, but only in a fast step after the rate-determining step, so its concentration does not affect the rate.</p>
      solution: "<p>この反応は B について 0 次です。B は消費されますが、それは律速段階のあとの速い段階でだけなので、B の濃度は速度に影響しません。</p>",
      misconception: {
        // EN (option A): B is in the equation, so it is used up. It just reacts in a fast step after the slow step.
        "0": "B は反応式にあるので、使われます。ただ、遅い段階のあとの速い段階で反応するだけです。",
        // EN (option B): A catalyst is not used up, but B appears in the overall equation as a reactant.
        "1": "触媒は使い果たされませんが、B は全体の反応式に反応物として現れています。",
        // EN (option D): Only B is zero order. The rate may still depend on [A].
        "3": "0 次なのは B だけです。速度はまだ [A] に依存するかもしれません。",
      },
    },

    // ── r2-2h-q014 · numeric · exam · AHL · Reactivity 2.2.10 · 2 marks
    "r2-2h-q014": {
      // EN: <p>A graph of initial rate against [A] is a straight line through the origin. It passes through the point [A] = 0.400 <span class="unit">mol dm-3</span>, rate = 2.00 × 10<sup>−3</sup> <span class="unit">mol dm-3 s-1</span>.</p><p>Deduce the order with respect to A and calculate the value of <i>k</i>, in <span class="unit">s-1</span>.</p>
      stem: "<p>初速度と [A] のグラフは、原点を通る直線で、点 [A] = 0.400 <span class=\"unit\">mol dm-3</span>、rate = 2.00 × 10<sup>−3</sup> <span class=\"unit\">mol dm-3 s-1</span> を通ります。</p><p>A についての反応次数を導き (deduce)、<i>k</i> の値を <span class=\"unit\">s-1</span> で計算しなさい (calculate)。</p>",
      hints: [
        // EN: A straight line through the origin means rate ∝ [A].
        "原点を通る直線は、rate ∝ [A] を意味します。",
        // EN: For a first-order reaction, <i>k</i> is the gradient of the rate–[A] line.
        "1 次反応では、<i>k</i> は速度–[A] 直線の傾きです。",
      ],
      // EN: <p>Straight line through the origin: first order, rate = <i>k</i>[A].</p><div class="worked__math"><i>k</i> = gradient = 2.00 × 10<sup>−3</sup> ÷ 0.400 = <b>5.00 × 10<sup>−3</sup> s<sup>−1</sup></b></div>
      solution: "<p>原点を通る直線：1 次、rate = <i>k</i>[A]。</p><div class=\"worked__math\"><i>k</i> = 傾き = 2.00 × 10<sup>−3</sup> ÷ 0.400 = <b>5.00 × 10<sup>−3</sup> s<sup>−1</sup></b></div>",
    },

    // ── r2-2h-q015 · mcq · challenge · AHL · Reactivity 2.2.10 · 1 mark
    "r2-2h-q015": {
      // EN: <p>The rate of a reaction was measured at three concentrations of A. All other conditions were kept the same.</p><div class="table-scroll"><table class="data"><caption>Rates at three concentrations (given data)</caption><thead><tr><th scope="col">Run</th><th scope="col" class="num">[A] / <span class="unit">mol dm-3</span></th><th scope="col" class="num">Rate / <span class="unit">mol dm-3 s-1</span></th></tr></thead><tbody><tr><th scope="row">1</th><td class="num">0.10</td><td class="num">1.2 × 10<sup>−4</sup></td></tr><tr><th scope="row">2</th><td class="num">0.20</td><td class="num">4.8 × 10<sup>−4</sup></td></tr><tr><th scope="row">3</th><td class="num">0.30</td><td class="num">1.08 × 10<sup>−3</sup></td></tr></tbody></table></div><p>Which pair of graph shapes fits this reaction?</p>
      stem: "<p>A の 3 つの濃度で、反応の速度を測りました。そのほかの条件はすべて同じです。</p><div class=\"table-scroll\"><table class=\"data\"><caption>3 つの濃度での速度（与えられたデータ）</caption><thead><tr><th scope=\"col\">回</th><th scope=\"col\" class=\"num\">[A] / <span class=\"unit\">mol dm-3</span></th><th scope=\"col\" class=\"num\">速度 / <span class=\"unit\">mol dm-3 s-1</span></th></tr></thead><tbody><tr><th scope=\"row\">1</th><td class=\"num\">0.10</td><td class=\"num\">1.2 × 10<sup>−4</sup></td></tr><tr><th scope=\"row\">2</th><td class=\"num\">0.20</td><td class=\"num\">4.8 × 10<sup>−4</sup></td></tr><tr><th scope=\"row\">3</th><td class=\"num\">0.30</td><td class=\"num\">1.08 × 10<sup>−3</sup></td></tr></tbody></table></div><p>この反応に合うグラフの形の組み合わせはどれですか。</p>",
      options: [
        // EN: [A]–time: curve. Rate–[A]: curve through the origin that gets steeper.
        "[A]–時間：曲線。速度–[A]：原点を通り、だんだん急になる曲線。",
        // EN: [A]–time: straight line sloping down. Rate–[A]: horizontal line.
        "[A]–時間：右下がりの直線。速度–[A]：水平な直線。",
        // EN: [A]–time: curve. Rate–[A]: straight line through the origin.
        "[A]–時間：曲線。速度–[A]：原点を通る直線。",
        // EN: [A]–time: straight line sloping down. Rate–[A]: curve through the origin that gets steeper.
        "[A]–時間：右下がりの直線。速度–[A]：原点を通り、だんだん急になる曲線。",
      ],
      hints: [
        // EN: Compare runs 1 and 2, then 1 and 3: [A] × 2 and × 3. What happens to the rate?
        "回 1 と 2、回 1 と 3 を比べます。[A] が 2 倍、3 倍になると、速度はどうなるでしょうか。",
        // EN: A rate that depends on [A] falls as A is used up, so the [A]–time graph cannot be straight.
        "速度が [A] に依存するなら、A が使われるにつれて速度は下がります。だから [A]–時間グラフは直線になりません。",
      ],
      // EN: <div class="worked__math">[A] × 2, rate × 4; [A] × 3, rate × 9: second order</div><p>Second order: the rate–[A] graph is a parabola through the origin, and the [A]–time graph is a curve that falls steeply and then levels off.</p>
      solution: "<div class=\"worked__math\">[A] × 2 で速度 × 4、[A] × 3 で速度 × 9：2 次</div><p>2 次の場合、速度–[A] グラフは原点を通る放物線で、[A]–時間グラフは、急に下がってから平らになる曲線です。</p>",
      misconception: {
        // EN (option B): These are the zero-order shapes, but the rate clearly changes with [A].
        "1": "これらは 0 次の形です。しかし、この反応では、速度が [A] によって明らかに変わっています。",
        // EN (option C): For first order the rate would double from run 1 to run 2. Here it rises 4 times.
        "2": "1 次なら、回 1 から回 2 で速度は 2 倍になるはずです。ここでは 4 倍になっています。",
        // EN (option D): A straight [A]–time line means a constant rate, which cannot happen if the rate depends on [A].
        "3": "[A]–時間グラフが直線なら速度は一定ですが、速度が [A] に依存する以上、そうはなりえません。",
      },
    },

    // ── r2-2h-q016 · mcq · foundation · AHL · Reactivity 2.2.11 · 1 mark
    "r2-2h-q016": {
      // EN: <p>What are the units of the rate constant for a reaction that is first order overall? Time is measured in seconds.</p>
      stem: "<p>全体で 1 次の反応の速度定数の単位は何ですか。時間は秒で測ります。</p>",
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
        "<i>k</i> = rate ÷ [A]。",
        // EN: Cancel <span class="unit">mol dm-3</span> from the top and bottom.
        "分子と分母の <span class=\"unit\">mol dm-3</span> を約分します。",
      ],
      // EN: <div class="worked__math"><i>k</i> = mol dm<sup>−3</sup> s<sup>−1</sup> ÷ mol dm<sup>−3</sup> = <b>s<sup>−1</sup></b></div>
      solution: "<div class=\"worked__math\"><i>k</i> = mol dm<sup>−3</sup> s<sup>−1</sup> ÷ mol dm<sup>−3</sup> = <b>s<sup>−1</sup></b></div>",
      misconception: {
        // EN (option A): These are the units of rate itself, which is also the unit of k for a zero-order reaction.
        "0": "これは速度そのものの単位で、0 次反応の k の単位でもあります。",
        // EN (option B): These are the units for a second-order reaction.
        "1": "これは 2 次反応の単位です。",
        // EN (option D): This turns s<sup>−1</sup> upside down. Rate is per second, so k must contain s<sup>−1</sup>.
        "3": "これは s<sup>−1</sup> を逆さにしています。速度は「毎秒」なので、k には s<sup>−1</sup> が含まれるはずです。",
      },
    },

    // ── r2-2h-q017 · mcq · foundation · AHL · Reactivity 2.2.11 · 1 mark
    "r2-2h-q017": {
      // EN: <p>Which change alters the value of the rate constant, <i>k</i>, for a reaction?</p>
      stem: "<p>反応の速度定数 <i>k</i> の値を変えるのは、どの変化ですか。</p>",
      options: [
        // EN: Increasing the concentration of a reactant
        "反応物の濃度を上げる",
        // EN: Using smaller volumes of the same solutions
        "同じ溶液を、より少ない体積で使う",
        // EN: Measuring the rate after a longer time
        "より長い時間がたってから速度を測る",
        // EN: Increasing the temperature
        "温度を上げる",
      ],
      hints: [
        // EN: k is called a constant because it stays the same when concentrations change.
        "濃度が変わっても同じままなので、k は「定数」と呼ばれます。",
      ],
      // EN: <p><i>k</i> depends on temperature (and on the activation energy, so a catalyst changes it too). It does not depend on concentration. A higher temperature gives a larger <i>k</i>.</p>
      solution: "<p><i>k</i> は温度によって変わります（活性化エネルギーにも依存するので、触媒でも変わります）。濃度には依存しません。温度が高いほど <i>k</i> は大きくなります。</p>",
      misconception: {
        // EN (option A): Concentration changes the rate, but k is the constant that links rate to concentration. It does not depend on concentration.
        "0": "濃度が変えるのは速度です。k は、速度を濃度に結びつける定数で、濃度には依存しません。",
        // EN (option B): The volume of solution used does not change the concentrations or the temperature, so k is unchanged.
        "1": "使う溶液の体積を変えても、濃度も温度も変わらないので、k は変わりません。",
        // EN (option C): The rate falls as reactants are used up, but k stays the same at a fixed temperature.
        "2": "反応物が使われると速度は下がりますが、温度が一定なら k は変わりません。",
      },
    },

    // ── r2-2h-q018 · numeric · exam · AHL · Reactivity 2.2.11 · 2 marks
    "r2-2h-q018": {
      // EN: <p>A reaction has the rate equation rate = <i>k</i>[A][B]. When [A] = 0.040 <span class="unit">mol dm-3</span> and [B] = 0.025 <span class="unit">mol dm-3</span>, the rate is 1.30 × 10<sup>−4</sup> <span class="unit">mol dm-3 s-1</span>.</p><p>Calculate the value of <i>k</i>, in <span class="unit">dm3 mol-1 s-1</span>.</p>
      stem: "<p>ある反応の速度式は rate = <i>k</i>[A][B] です。[A] = 0.040 <span class=\"unit\">mol dm-3</span>、[B] = 0.025 <span class=\"unit\">mol dm-3</span> のとき、速度は 1.30 × 10<sup>−4</sup> <span class=\"unit\">mol dm-3 s-1</span> です。</p><p><i>k</i> の値を <span class=\"unit\">dm3 mol-1 s-1</span> で計算しなさい。</p>",
      hints: [
        // EN: <i>k</i> = rate ÷ ([A][B]).
        "<i>k</i> = rate ÷ ([A][B])。",
        // EN: 0.040 × 0.025 = 1.0 × 10<sup>−3</sup>.
        "0.040 × 0.025 = 1.0 × 10<sup>−3</sup>。",
      ],
      // EN: <div class="worked__math"><i>k</i> = 1.30 × 10<sup>−4</sup> ÷ (0.040 × 0.025)</div><div class="worked__math"><i>k</i> = 1.30 × 10<sup>−4</sup> ÷ 1.0 × 10<sup>−3</sup> = <b>0.13 dm<sup>3</sup> mol<sup>−1</sup> s<sup>−1</sup></b></div>
      solution: "<div class=\"worked__math\"><i>k</i> = 1.30 × 10<sup>−4</sup> ÷ (0.040 × 0.025)</div><div class=\"worked__math\"><i>k</i> = 1.30 × 10<sup>−4</sup> ÷ 1.0 × 10<sup>−3</sup> = <b>0.13 dm<sup>3</sup> mol<sup>−1</sup> s<sup>−1</sup></b></div>",
    },

    // ── r2-2h-q019 · mcq · exam · AHL · Reactivity 2.2.11 · 1 mark
    "r2-2h-q019": {
      // EN: <p>The rate equation for a reaction is rate = <i>k</i>[NO]<sup>2</sup>[<span class="chem">O2</span>]. What are the units of <i>k</i>?</p>
      stem: "<p>ある反応の速度式は rate = <i>k</i>[NO]<sup>2</sup>[<span class=\"chem\">O2</span>] です。<i>k</i> の単位は何ですか。</p>",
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
        "全次数 = 2 + 1 = 3。",
        // EN: <i>k</i> = (mol dm<sup>−3</sup> s<sup>−1</sup>) ÷ (mol dm<sup>−3</sup>)<sup>3</sup>.
        "<i>k</i> = (mol dm<sup>−3</sup> s<sup>−1</sup>) ÷ (mol dm<sup>−3</sup>)<sup>3</sup>。",
      ],
      // EN: <div class="worked__math"><i>k</i> = mol dm<sup>−3</sup> s<sup>−1</sup> ÷ mol<sup>3</sup> dm<sup>−9</sup> = mol<sup>−2</sup> dm<sup>6</sup> s<sup>−1</sup></div><p>So the units are <strong>dm<sup>6</sup> mol<sup>−2</sup> s<sup>−1</sup></strong>.</p>
      solution: "<div class=\"worked__math\"><i>k</i> = mol dm<sup>−3</sup> s<sup>−1</sup> ÷ mol<sup>3</sup> dm<sup>−9</sup> = mol<sup>−2</sup> dm<sup>6</sup> s<sup>−1</sup></div><p>したがって、単位は <strong>dm<sup>6</sup> mol<sup>−2</sup> s<sup>−1</sup></strong> です。</p>",
      misconception: {
        // EN (option A): These are the units for second order overall. This reaction is 2 + 1 = 3rd order overall.
        "0": "これは全体で 2 次の反応の単位です。この反応は 2 + 1 = 3 で、全体で 3 次です。",
        // EN (option B): This is upside down. Dividing by (mol dm<sup>−3</sup>)<sup>3</sup> gives mol<sup>−2</sup> and dm<sup>+6</sup>.
        "1": "これは上下が逆です。(mol dm<sup>−3</sup>)<sup>3</sup> で割ると、mol<sup>−2</sup> と dm<sup>+6</sup> になります。",
        // EN (option D): These are the units for a reaction that is fourth order overall. This reaction is 2 + 1 = 3rd order: divide by (mol dm<sup>−3</sup>)<sup>3</sup>, not by the fourth power.
        "3": "これは全体で 4 次の反応の単位です。この反応は 2 + 1 = 3 次なので、(mol dm<sup>−3</sup>)<sup>3</sup> で割ります。4 乗では割りません。",
      },
    },

    // ── r2-2h-q020 · short · exam · AHL · Reactivity 2.2.11 · 2 marks
    "r2-2h-q020": {
      // EN: <p>The decomposition of hydrogen iodide has the rate equation rate = <i>k</i>[HI]<sup>2</sup>. Deduce the units of <i>k</i>, showing your working. Time is in seconds.</p>
      stem: "<p>ヨウ化水素の分解の速度式は rate = <i>k</i>[HI]<sup>2</sup> です。<i>k</i> の単位を、計算の過程を示して導きなさい (deduce)。時間は秒とします。</p>",
      hints: [
        // EN: Rearrange the rate equation for k first.
        "まず、速度式を k について解きます。",
        // EN: Cancel one mol dm<sup>−3</sup> from the top and the bottom.
        "分子と分母から mol dm<sup>−3</sup> を 1 つ約分します。",
      ],
      // EN: <div class="worked__math"><i>k</i> = mol dm<sup>−3</sup> s<sup>−1</sup> ÷ (mol dm<sup>−3</sup>)<sup>2</sup></div><div class="worked__math">= mol<sup>−1</sup> dm<sup>3</sup> s<sup>−1</sup> = <b>dm<sup>3</sup> mol<sup>−1</sup> s<sup>−1</sup></b></div>
      solution: "<div class=\"worked__math\"><i>k</i> = mol dm<sup>−3</sup> s<sup>−1</sup> ÷ (mol dm<sup>−3</sup>)<sup>2</sup></div><div class=\"worked__math\">= mol<sup>−1</sup> dm<sup>3</sup> s<sup>−1</sup> = <b>dm<sup>3</sup> mol<sup>−1</sup> s<sup>−1</sup></b></div>",
      // EN: <p><i>k</i> = rate ÷ [HI]<sup>2</sup> = (mol dm<sup>−3</sup> s<sup>−1</sup>) ÷ (mol dm<sup>−3</sup>)<sup>2</sup> = mol<sup>−1</sup> dm<sup>3</sup> s<sup>−1</sup>, which is dm<sup>3</sup> mol<sup>−1</sup> s<sup>−1</sup>.</p>
      answer: "<p><i>k</i> = rate ÷ [HI]<sup>2</sup> = (mol dm<sup>−3</sup> s<sup>−1</sup>) ÷ (mol dm<sup>−3</sup>)<sup>2</sup> = mol<sup>−1</sup> dm<sup>3</sup> s<sup>−1</sup>、つまり dm<sup>3</sup> mol<sup>−1</sup> s<sup>−1</sup> です。</p>",
      markscheme: [
        // EN: Working: k = rate ÷ [HI]², with units (mol dm⁻³ s⁻¹) ÷ (mol dm⁻³)².
        "計算の過程：k = rate ÷ [HI]²、単位は (mol dm⁻³ s⁻¹) ÷ (mol dm⁻³)²。",
        // EN: dm³ mol⁻¹ s⁻¹ (accept mol⁻¹ dm³ s⁻¹).
        "dm³ mol⁻¹ s⁻¹（mol⁻¹ dm³ s⁻¹ も認める）。",
      ],
    },

    // ── r2-2h-q021 · numeric · challenge · AHL · Reactivity 2.2.11 · 2 marks
    "r2-2h-q021": {
      // EN: <p>A reaction is first order in A and zero order in everything else. When [A] = 0.150 <span class="unit">mol dm-3</span>, the rate is 3.6 × 10<sup>−3</sup> <span class="unit">mol dm-3 min-1</span>.</p><p>Calculate <i>k</i> in <span class="unit">s-1</span>.</p>
      stem: "<p>ある反応は、A について 1 次で、ほかのすべてについて 0 次です。[A] = 0.150 <span class=\"unit\">mol dm-3</span> のとき、速度は 3.6 × 10<sup>−3</sup> <span class=\"unit\">mol dm-3 min-1</span> です。</p><p><i>k</i> を <span class=\"unit\">s-1</span> で計算しなさい。</p>",
      hints: [
        // EN: First find <i>k</i> in <span class="unit">min-1</span>: <i>k</i> = rate ÷ [A].
        "まず、<i>k</i> を <span class=\"unit\">min-1</span> で求めます。<i>k</i> = rate ÷ [A]。",
        // EN: A rate “per minute” is 60 times bigger than the same rate “per second”, so divide by 60.
        "「毎分」の速度は、同じ速度を「毎秒」で表したものの 60 倍の値になるので、60 で割ります。",
      ],
      // EN: <div class="worked__math"><i>k</i> = 3.6 × 10<sup>−3</sup> ÷ 0.150 = 0.024 min<sup>−1</sup></div><div class="worked__math"><i>k</i> = 0.024 ÷ 60 = <b>4.0 × 10<sup>−4</sup> s<sup>−1</sup></b></div><p>Multiplying by 60 instead of dividing is the usual slip. Something that happens 0.024 times per minute happens fewer times per second.</p>
      solution: "<div class=\"worked__math\"><i>k</i> = 3.6 × 10<sup>−3</sup> ÷ 0.150 = 0.024 min<sup>−1</sup></div><div class=\"worked__math\"><i>k</i> = 0.024 ÷ 60 = <b>4.0 × 10<sup>−4</sup> s<sup>−1</sup></b></div><p>60 で割らずにかけてしまうミスがよくあります。1 分間に 0.024 回起こることは、1 秒間にはもっと少ない回数しか起こりません。</p>",
    },

    // ── r2-2h-q022 · multi · challenge · AHL · Reactivity 2.2.11 · 1 mark
    "r2-2h-q022": {
      // EN: <p>Which statements about rate constants are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>速度定数についての正しい記述は<strong>すべて</strong>選びなさい。</p>",
      options: [
        // EN: For a zero-order reaction, <i>k</i> has the same units as the rate.
        "0 次反応では、<i>k</i> は速度と同じ単位をもつ。",
        // EN: If the rate equation is rate = <i>k</i>[A], <i>k</i> is the rate when [A] = 1 <span class="unit">mol dm-3</span>.
        "速度式が rate = <i>k</i>[A] なら、<i>k</i> は [A] = 1 <span class=\"unit\">mol dm-3</span> のときの速度である。",
        // EN: Doubling [A] in a first-order reaction doubles <i>k</i>.
        "1 次反応で [A] を 2 倍にすると、<i>k</i> も 2 倍になる。",
        // EN: The units of <i>k</i> tell you the overall order of the reaction.
        "<i>k</i> の単位から、反応の全次数がわかる。",
        // EN: A reaction with a larger <i>k</i> is always faster, whatever its order.
        "<i>k</i> が大きい反応は、反応次数にかかわらず、いつも速い。",
      ],
      hints: [
        // EN: For zero order, rate = k.
        "0 次では、rate = k です。",
        // EN: Each overall order gives a different set of units.
        "全次数ごとに、単位の組が違います。",
      ],
      // EN: <p>Zero order: rate = <i>k</i>, so they share units. For rate = <i>k</i>[A], putting [A] = 1 gives rate = <i>k</i> numerically. The units of <i>k</i> (s<sup>−1</sup>, dm<sup>3</sup> mol<sup>−1</sup> s<sup>−1</sup> …) fix the overall order. <i>k</i> does not change with concentration, and rate constants of different orders cannot be compared.</p>
      solution: "<p>0 次：rate = <i>k</i> なので、単位は同じです。rate = <i>k</i>[A] で [A] = 1 を入れると、数値の上で rate = <i>k</i> になります。<i>k</i> の単位（s<sup>−1</sup>、dm<sup>3</sup> mol<sup>−1</sup> s<sup>−1</sup> など）から、全次数が決まります。<i>k</i> は濃度によって変わりません。また、反応次数の異なる速度定数は比べられません。</p>",
      misconception: {
        // EN (option C): Doubling [A] doubles the rate. k is unchanged; it changes only with temperature (or a catalyst).
        "2": "[A] を 2 倍にすると、速度が 2 倍になります。k は変わりません。k が変わるのは、温度（または触媒）によるときだけです。",
        // EN (option E): Values of k for different orders have different units, so they cannot be compared directly. The rate also depends on the concentrations.
        "4": "反応次数が違えば k の単位も違うので、そのまま比べることはできません。また、速度は濃度にも依存します。",
      },
    },

    // ── r2-2h-q023 · mcq · foundation · AHL · Reactivity 2.2.6 · 1 mark
    "r2-2h-q023": {
      // EN: <p>What is the rate-determining step of a reaction mechanism?</p>
      stem: "",
      options: [
        // EN: The first step of the mechanism
        "",
        // EN: The step with the most reacting particles
        "",
        // EN: The slowest step of the mechanism
        "",
        // EN: The step that releases the most energy
        "",
      ],
      hints: [
        // EN: The overall reaction cannot go faster than one of its steps.
        "",
      ],
      // EN: <p>The rate-determining step is the <strong>slowest</strong> step. It limits the rate of the whole reaction, as the slowest checkout limits a queue.</p>
      solution: "",
      misconception: {
        // EN (option A): The slow step is often the first step, but not always. Some mechanisms have a fast first step and a slow second step.
        "0": "",
        // EN (option B): The number of particles is the molecularity. It does not decide which step is slowest.
        "1": "",
        // EN (option D): Speed depends on the activation energy of a step, not on how much energy it releases.
        "3": "",
      },
    },

    // ── r2-2h-q024 · mcq · foundation · AHL · Reactivity 2.2.6 · 1 mark
    "r2-2h-q024": {
      // EN: <p>A proposed mechanism for <span class="chem">2NO2Cl -> 2NO2 + Cl2</span> is:</p><ul><li>Step 1: <span class="chem">NO2Cl -> NO2 + Cl</span></li><li>Step 2: <span class="chem">NO2Cl + Cl -> NO2 + Cl2</span></li></ul><p>Which species is an intermediate?</p>
      stem: "",
      options: [
        // EN: <span class="chem">Cl</span>
        "",
        // EN: <span class="chem">NO2Cl</span>
        "",
        // EN: <span class="chem">NO2</span>
        "",
        // EN: <span class="chem">Cl2</span>
        "",
      ],
      hints: [
        // EN: An intermediate is made in one step and used up in a later step.
        "",
        // EN: Which species is not in the overall equation?
        "",
      ],
      // EN: <p>A Cl atom is formed in step 1 and used in step 2, and Cl is not in the overall equation. So <strong>Cl</strong> is the intermediate.</p>
      solution: "",
      misconception: {
        // EN (option B): NO<sub>2</sub>Cl is the reactant. It is in the overall equation.
        "1": "",
        // EN (option C): NO<sub>2</sub> is a product. It is formed in both steps and is not used up.
        "2": "",
        // EN (option D): Cl<sub>2</sub> is a product in the overall equation. An intermediate never appears in the overall equation.
        "3": "",
      },
    },

    // ── r2-2h-q025 · multi · foundation · AHL · Reactivity 2.2.6 · 1 mark
    "r2-2h-q025": {
      // EN: <p>Which statements about an intermediate in a reaction mechanism are correct? Select <strong>all</strong> that apply.</p>
      stem: "",
      options: [
        // EN: It is formed in one step and used up in a later step.
        "",
        // EN: It does not appear in the overall equation.
        "",
        // EN: It is found at a peak on the energy profile.
        "",
        // EN: It is used up in one step and formed again in a later step.
        "",
      ],
      hints: [
        // EN: Compare an intermediate with a catalyst: which one comes first, being made or being used?
        "",
      ],
      // EN: <p>An intermediate is made first and used later, so it is absent from the overall equation, and it sits in a trough on the energy profile. A species used first and regenerated later is a catalyst.</p>
      solution: "",
      misconception: {
        // EN (option C): A peak is a transition state. An intermediate sits in a trough between two peaks.
        "2": "",
        // EN (option D): That describes a catalyst: used first, then regenerated.
        "3": "",
      },
    },

    // ── r2-2h-q026 · mcq · exam · AHL · Reactivity 2.2.6 · 1 mark
    "r2-2h-q026": {
      // EN: <p>For <span class="chem">2NO2Cl -> 2NO2 + Cl2</span>, the experimental rate equation is rate = <i>k</i>[<span class="chem">NO2Cl</span>]. Which mechanism is consistent with this?</p>
      stem: "",
      options: [
        // EN: Step 1 (slow): <span class="chem">NO2Cl -> NO2 + Cl</span>; Step 2 (fast): <span class="chem">NO2Cl + Cl -> NO2 + Cl2</span>
        "",
        // EN: Step 1 (slow): <span class="chem">NO2Cl + NO2Cl -> 2NO2 + Cl2</span>
        "",
        // EN: Step 1 (fast): <span class="chem">NO2Cl -> NO2 + Cl</span>; Step 2 (slow): <span class="chem">NO2Cl + Cl -> NO2 + Cl2</span>
        "",
        // EN: Step 1 (fast): <span class="chem">NO2Cl -> NO2 + Cl</span> (twice); Step 2 (slow): <span class="chem">Cl + Cl -> Cl2</span>
        "",
      ],
      hints: [
        // EN: Test 1: do the steps add up to the overall equation?
        "",
        // EN: Test 2: the rate equation contains the reactants of the slow step and of any step before it.
        "",
      ],
      // EN: <p>For the mechanism with a slow first step, the steps add to 2NO<sub>2</sub>Cl → 2NO<sub>2</sub> + Cl<sub>2</sub>, and the slow step has one NO<sub>2</sub>Cl only, giving rate = <i>k</i>[NO<sub>2</sub>Cl]. Both tests are passed.</p>
      solution: "",
      misconception: {
        // EN (option B): This single bimolecular step would give rate = k[NO<sub>2</sub>Cl]<sup>2</sup>, second order, not first.
        "1": "",
        // EN (option C): With step 2 slow, the RDS contains NO<sub>2</sub>Cl and the intermediate Cl (made from NO<sub>2</sub>Cl), so the rate equation would be second order in NO<sub>2</sub>Cl.
        "2": "",
        // EN (option D): The steps do add up, but the slow step uses two Cl atoms, and each one was made from one NO<sub>2</sub>Cl in a fast step before it. This predicts rate = k[NO<sub>2</sub>Cl]<sup>2</sup>.
        "3": "",
      },
    },

    // ── r2-2h-q027 · mcq · exam · AHL · Reactivity 2.2.6 · 1 mark
    "r2-2h-q027": {
      // EN: <p>In the upper atmosphere, chlorine atoms take part in this two-step mechanism:</p><ul><li>Step 1: <span class="chem">Cl + O3 -> ClO + O2</span></li><li>Step 2: <span class="chem">ClO + O -> Cl + O2</span></li></ul><p>Which row is correct?</p>
      stem: "",
      options: [
        // EN: Catalyst: <span class="chem">ClO</span>. Intermediate: <span class="chem">Cl</span>
        "",
        // EN: Catalyst: <span class="chem">O2</span>. Intermediate: <span class="chem">ClO</span>
        "",
        // EN: Catalyst: <span class="chem">Cl</span>. Intermediate: <span class="chem">ClO</span>
        "",
        // EN: Catalyst: <span class="chem">Cl</span>. Intermediate: <span class="chem">O2</span>
        "",
      ],
      hints: [
        // EN: Add the steps to get the overall equation first. Then look for what cancels.
        "",
        // EN: Which cancelling species is used before it is made, and which is made before it is used?
        "",
      ],
      // EN: <p>Overall: <span class="chem">O3 + O -> 2O2</span>. Cl is used in step 1 and regenerated in step 2: catalyst. ClO is formed in step 1 and used in step 2: intermediate.</p>
      solution: "",
      misconception: {
        // EN (option A): Swapped. ClO is made first and then used: an intermediate. Cl is used first and then made again: a catalyst.
        "0": "",
        // EN (option B): O<sub>2</sub> is formed in both steps and never used. It is a product of the overall reaction O<sub>3</sub> + O → 2O<sub>2</sub>.
        "1": "",
        // EN (option D): O<sub>2</sub> is a product, not an intermediate: it is not used up in a later step.
        "3": "",
      },
    },

    // ── r2-2h-q028 · short · exam · AHL · Reactivity 2.2.6 · 3 marks
    "r2-2h-q028": {
      // EN: <p>For <span class="chem">2NO + O2 -> 2NO2</span>, the experimental rate equation is rate = <i>k</i>[NO]<sup>2</sup>[<span class="chem">O2</span>]. A proposed mechanism is:</p><ul><li>Step 1 (fast): <span class="chem">NO + NO -> N2O2</span></li><li>Step 2 (slow): <span class="chem">N2O2 + O2 -> 2NO2</span></li></ul><p>Evaluate whether this mechanism is consistent with the data.</p>
      stem: "",
      hints: [
        // EN: Check the two tests: stoichiometry, then kinetics.
        "",
        // EN: The slow step contains an intermediate. Replace it with the species that formed it.
        "",
      ],
      // EN: <p>Stoichiometry: NO + NO + N<sub>2</sub>O<sub>2</sub> + O<sub>2</sub> → N<sub>2</sub>O<sub>2</sub> + 2NO<sub>2</sub>, which simplifies to the overall equation.</p><p>Kinetics: the RDS has N<sub>2</sub>O<sub>2</sub> + O<sub>2</sub>. N<sub>2</sub>O<sub>2</sub> comes from 2NO, so the rate depends on [NO]<sup>2</sup>[O<sub>2</sub>]. This matches the data.</p><p data-i18n="both">Exam tip: “consistent with” or “supports” earns the mark; “proves” does not.</p>
      solution: "",
      // EN: <p>The steps add up to 2NO + O<sub>2</sub> → 2NO<sub>2</sub> (N<sub>2</sub>O<sub>2</sub> cancels). The slow step involves N<sub>2</sub>O<sub>2</sub> and O<sub>2</sub>; N<sub>2</sub>O<sub>2</sub> is an intermediate made from two NO in the fast step before it, so the predicted rate equation is rate = k[NO]<sup>2</sup>[O<sub>2</sub>], which matches. The mechanism is consistent with the data, so it is possible, but this does not prove it is correct.</p>
      answer: "",
      markscheme: [
        // EN: Steps add up to the overall equation (N₂O₂ cancels / is an intermediate).
        "",
        // EN: Slow step involves N₂O₂ and O₂, and N₂O₂ comes from 2NO, so predicted rate = k[NO]²[O₂], matching the experimental rate equation.
        "",
        // EN: Conclusion: consistent / a possible mechanism (but not proved; another mechanism might also fit).
        "",
      ],
    },

    // ── r2-2h-q029 · mcq · challenge · AHL · Reactivity 2.2.6 · 1 mark
    "r2-2h-q029": {
      // EN: <p>The reaction A + 2B → AB<sub>2</sub> has this mechanism:</p><ul><li>Step 1 (fast): A + B → AB</li><li>Step 2 (slow): AB + B → AB<sub>2</sub></li></ul><p>What rate equation does this mechanism predict?</p>
      stem: "",
      options: [
        // EN: rate = <i>k</i>[AB][B]
        "",
        // EN: rate = <i>k</i>[A][B]
        "",
        // EN: rate = <i>k</i>[A][B]<sup>2</sup>
        "",
        // EN: rate = <i>k</i>[A]<sup>2</sup>[B]
        "",
      ],
      hints: [
        // EN: The rate equation includes the reactants in the slow step and in any step before it.
        "",
        // EN: Replace the intermediate AB by the species that formed it.
        "",
      ],
      // EN: <p>The slow step needs AB and B. AB comes from A + B in the fast first step. In total, one A and two B are involved up to and including the slow step, so rate = <i>k</i>[A][B]<sup>2</sup>.</p>
      solution: "",
      misconception: {
        // EN (option A): AB is an intermediate. An intermediate cannot appear in the final rate equation: replace it with A and B, which formed it.
        "0": "",
        // EN (option B): This is the rate equation of step 1. Step 1 is fast, so it is not rate-determining on its own.
        "1": "",
        // EN (option D): Count again: step 1 uses one A and one B, and step 2 uses one more B. That is one A and two B.
        "3": "",
      },
    },

    // ── r2-2h-q030 · multi · challenge · AHL · Reactivity 2.2.6 · 1 mark
    "r2-2h-q030": {
      // EN: <p>The reaction 2P + Q → P<sub>2</sub>Q has the experimental rate equation rate = <i>k</i>[P]<sup>2</sup>. Which proposed mechanisms are consistent with this? Select <strong>all</strong> that apply.</p>
      stem: "",
      options: [
        // EN: Step 1 (slow): P + P → P<sub>2</sub>. Step 2 (fast): P<sub>2</sub> + Q → P<sub>2</sub>Q.
        "",
        // EN: Step 1 (slow): P + Q → PQ. Step 2 (fast): PQ + P → P<sub>2</sub>Q.
        "",
        // EN: Step 1 (fast): P + P → P<sub>2</sub>. Step 2 (slow): P<sub>2</sub> + Q → P<sub>2</sub>Q.
        "",
        // EN: Step 1 (slow): 2P + Q → P<sub>2</sub>Q.
        "",
        // EN: Step 1 (fast): P + P → P<sub>2</sub>. Step 2 (slow): P<sub>2</sub> → P<sub>2</sub>*. Step 3 (fast): P<sub>2</sub>* + Q → P<sub>2</sub>Q.
        "",
      ],
      hints: [
        // EN: Q must react only after the slow step.
        "",
        // EN: Two P particles must be involved in or before the slow step.
        "",
      ],
      // EN: <p>The mechanism with slow P + P: Q reacts later, so rate = <i>k</i>[P]<sup>2</sup>. The three-step mechanism: the slow step uses P<sub>2</sub>, which came from 2P in a fast step before it, and Q reacts only after it: rate = <i>k</i>[P]<sup>2</sup>. Both also add up to the overall equation. The other three put Q in or before the slow step.</p>
      solution: "",
      misconception: {
        // EN (option B): The slow step contains Q, so this predicts rate = k[P][Q].
        "1": "",
        // EN (option C): Q is in the slow step, so it would appear in the rate equation: rate = k[P]<sup>2</sup>[Q].
        "2": "",
        // EN (option D): One termolecular step would give rate = k[P]<sup>2</sup>[Q].
        "3": "",
      },
    },

    // ── r2-2h-q031 · mcq · foundation · AHL · Reactivity 2.2.7 · 1 mark
    "r2-2h-q031": {
      // EN: <p>On the energy profile of a multistep reaction, where are the intermediates?</p>
      stem: "",
      options: [
        // EN: In the troughs between the peaks
        "",
        // EN: At the peaks
        "",
        // EN: At the level of the reactants
        "",
        // EN: At the level of the products
        "",
      ],
      hints: [
        // EN: An intermediate is a real species that exists for a short time between two steps.
        "",
      ],
      // EN: <p>Each intermediate sits in a <strong>trough</strong>, between the transition state of the step that makes it and the transition state of the step that uses it.</p>
      solution: "",
      misconception: {
        // EN (option B): The peaks are transition states: unstable arrangements with bonds partly broken and partly made.
        "1": "",
        // EN (option C): The reactants are on the left. An intermediate forms only after the first step.
        "2": "",
        // EN (option D): The products are on the right, after the last step.
        "3": "",
      },
    },

    // ── r2-2h-q032 · order · foundation · AHL · Reactivity 2.2.7 · 1 mark
    "r2-2h-q032": {
      // EN: <p>A reaction happens in two steps. Put these points on its energy profile in order along the reaction coordinate, from left to right.</p>
      stem: "",
      options: [
        // EN: Reactants
        "",
        // EN: First transition state
        "",
        // EN: Intermediate
        "",
        // EN: Second transition state
        "",
        // EN: Products
        "",
      ],
      hints: [
        // EN: Each step goes up to a transition state and down again.
        "",
        // EN: The intermediate is between the two steps.
        "",
      ],
      // EN: <p>Reactants → first transition state (peak) → intermediate (trough) → second transition state (peak) → products.</p>
      solution: "",
    },

    // ── r2-2h-q033 · numeric · exam · AHL · Reactivity 2.2.7 · 2 marks
    "r2-2h-q033": {
      // EN: <p>The energy profile of a two-step reaction has these levels, relative to the reactants at 0 <span class="unit">kJ mol-1</span>: first peak +50, trough +20, second peak +75, products −30.</p><p>Deduce the activation energy of the rate-determining step, in <span class="unit">kJ mol-1</span>.</p>
      stem: "",
      hints: [
        // EN: Measure each barrier from the level where that step starts.
        "",
        // EN: Step 2 starts at the trough, not at the reactants.
        "",
      ],
      // EN: <div class="worked__math">E<sub>a</sub>(1) = 50 − 0 = 50 kJ mol<sup>−1</sup></div><div class="worked__math">E<sub>a</sub>(2) = 75 − 20 = 55 kJ mol<sup>−1</sup></div><p>Step 2 has the larger barrier, so it is rate-determining: E<sub>a</sub> = <b>55 kJ mol<sup>−1</sup></b>. The answer 75 measures step 2 from the reactants, which is a common slip.</p>
      solution: "",
    },

    // ── r2-2h-q034 · mcq · exam · AHL · Reactivity 2.2.7 · 1 mark
    "r2-2h-q034": {
      // EN: <p>An energy profile has three peaks between the reactants and the products. Which statement is correct?</p>
      stem: "",
      options: [
        // EN: The reaction has three steps and three intermediates.
        "",
        // EN: The reaction has two steps and three transition states.
        "",
        // EN: The reaction has three intermediates and two transition states.
        "",
        // EN: The reaction has three steps and two intermediates.
        "",
      ],
      hints: [
        // EN: One step = one hump = one transition state.
        "",
      ],
      // EN: <p>Three peaks → three transition states → three elementary steps. There are two troughs between three peaks, so two intermediates.</p>
      solution: "",
      misconception: {
        // EN (option A): Intermediates are in the troughs between peaks. Three peaks have only two troughs between them.
        "0": "",
        // EN (option B): Each peak is the transition state of one step, so three peaks means three steps.
        "1": "",
        // EN (option C): Swapped. The peaks are the transition states (three), and the troughs between them are intermediates (two).
        "2": "",
      },
    },

    // ── r2-2h-q035 · short · challenge · AHL · Reactivity 2.2.7 · 3 marks
    "r2-2h-q035": {
      // EN: <p>A reaction happens in two steps. Step 1 is slow and step 2 is fast. The overall reaction is exothermic.</p><p>Describe the energy profile you would sketch for this reaction. Include what you would label.</p>
      stem: "",
      hints: [
        // EN: Each step has its own hump. Which hump must be bigger?
        "",
        // EN: Exothermic: where are the products compared with the reactants?
        "",
      ],
      // EN: <p>Slow step = large barrier, fast step = small barrier, so the first hump is the larger one. The intermediate is the trough between the humps. Exothermic means the products finish lower than the reactants, and ΔH is drawn from the reactant level to the product level.</p>
      solution: "",
      // EN: <p>Axes: potential energy (or enthalpy) against reaction coordinate. Two humps. The first hump (step 1) is the larger barrier and reaches the higher peak; it is followed by a trough (the intermediate) and a smaller second hump (step 2). The products end below the reactants. Label: the two transition states at the peaks, the intermediate in the trough, E<sub>a</sub> of the rate-determining step from the reactants to the first peak, and ΔH from reactants down to products.</p>
      answer: "",
      markscheme: [
        // EN: Two humps with a trough between them, the trough labelled intermediate and the peaks labelled transition states.
        "",
        // EN: First barrier larger than the second (step 1 is slow / rate-determining), with Ea for step 1 shown from the reactant level to the first peak.
        "",
        // EN: Products below reactants, with ΔH (negative) shown from reactants to products; axes labelled.
        "",
      ],
    },

    // ── r2-2h-q036 · mcq · foundation · AHL · Reactivity 2.2.8 · 1 mark
    "r2-2h-q036": {
      // EN: <p>What is the molecularity of the elementary step <span class="chem">NO2 + NO2 -> NO3 + NO</span>?</p>
      stem: "",
      options: [
        // EN: unimolecular
        "",
        // EN: bimolecular
        "",
        // EN: termolecular
        "",
        // EN: It cannot be known without experiments.
        "",
      ],
      hints: [
        // EN: Count the particles on the left of the arrow.
        "",
      ],
      // EN: <p>Two particles collide in this step, so it is <strong>bimolecular</strong>.</p>
      solution: "",
      misconception: {
        // EN (option A): Unimolecular means one reacting particle. Here two NO<sub>2</sub> molecules collide.
        "0": "",
        // EN (option C): Count the reacting particles only, on the left-hand side: there are two.
        "2": "",
        // EN (option D): Molecularity is read from the equation of an elementary step. It is the order of the overall reaction that needs experiments.
        "3": "",
      },
    },

    // ── r2-2h-q037 · mcq · foundation · AHL · Reactivity 2.2.8 · 1 mark
    "r2-2h-q037": {
      // EN: <p>Why are termolecular steps rare in reaction mechanisms?</p>
      stem: "",
      options: [
        // EN: Three particles cannot all have energy greater than E<sub>a</sub>.
        "",
        // EN: Termolecular steps are always endothermic.
        "",
        // EN: The rate equation of a termolecular step would be third order, which is not allowed.
        "",
        // EN: A collision of three particles at the same moment, with enough energy and the right orientation, is very unlikely.
        "",
      ],
      hints: [
        // EN: Think about the chance of three particles arriving at the same point at the same instant.
        "",
      ],
      // EN: <p>Three particles must collide simultaneously, with enough energy and with the correct orientation. That is far less likely than a collision between two particles, so termolecular steps are rare.</p>
      solution: "",
      misconception: {
        // EN (option A): The energy is shared in the collision. The problem is getting three particles to meet at once in the right way.
        "0": "",
        // EN (option B): The number of particles does not decide whether a step is exothermic or endothermic.
        "1": "",
        // EN (option C): A third-order overall rate equation is possible, for example rate = k[NO]<sup>2</sup>[O<sub>2</sub>].
        "2": "",
      },
    },

    // ── r2-2h-q038 · multi · exam · AHL · Reactivity 2.2.8 · 1 mark
    "r2-2h-q038": {
      // EN: <p>Which statements about molecularity and order are correct? Select <strong>all</strong> that apply.</p>
      stem: "",
      options: [
        // EN: Molecularity describes one elementary step; order describes the experimental rate equation.
        "",
        // EN: For an elementary step, the rate equation can be written from the equation of that step.
        "",
        // EN: The overall order of a reaction is always equal to the molecularity of its first step.
        "",
        // EN: Molecularity can be 0.
        "",
        // EN: A unimolecular step involves a single particle breaking apart or rearranging.
        "",
      ],
      hints: [
        // EN: An order comes from measurement; a molecularity comes from a proposed step.
        "",
      ],
      // EN: <p>Molecularity counts the particles in one elementary step (1, 2 or 3) and only for that step can you write the rate equation from its equation. Order is found by experiment for the whole reaction; it equals the molecularity of the first step only when that step is rate-determining.</p>
      solution: "",
      misconception: {
        // EN (option C): Not if a later step is rate-determining, or if fast steps come before the slow step.
        "2": "",
        // EN (option D): At least one particle must take part in a step, so molecularity is 1, 2 or 3. An order, on the other hand, can be 0.
        "3": "",
      },
    },

    // ── r2-2h-q039 · mcq · exam · AHL · Reactivity 2.2.8 · 1 mark
    "r2-2h-q039": {
      // EN: <p>Assume that <span class="chem">2NO + Cl2 -> 2NOCl</span> happens in a single elementary step. Which row is correct for this step?</p>
      stem: "",
      options: [
        // EN: bimolecular; rate = <i>k</i>[NO][<span class="chem">Cl2</span>]
        "",
        // EN: termolecular; rate = <i>k</i>[NO]<sup>2</sup>[<span class="chem">Cl2</span>]
        "",
        // EN: termolecular; rate = <i>k</i>[NO][<span class="chem">Cl2</span>]
        "",
        // EN: unimolecular; rate = <i>k</i>[NOCl]<sup>2</sup>
        "",
      ],
      hints: [
        // EN: Count the reacting particles.
        "",
        // EN: For one elementary step only, coefficients become orders.
        "",
      ],
      // EN: <p>Three particles collide: termolecular. Because this is an elementary step, its rate equation follows from it: rate = <i>k</i>[NO]<sup>2</sup>[Cl<sub>2</sub>].</p>
      solution: "",
      misconception: {
        // EN (option A): There are three reacting particles: two NO and one Cl<sub>2</sub>.
        "0": "",
        // EN (option C): For an elementary step, the coefficients do give the orders: two NO molecules collide, so [NO] is squared.
        "2": "",
        // EN (option D): Molecularity counts the reacting particles on the left, and products never appear in the rate equation.
        "3": "",
      },
    },

    // ── r2-2h-q040 · mcq · foundation · AHL · Reactivity 2.2.12 · 1 mark
    "r2-2h-q040": {
      // EN: <p>The temperature of a reaction mixture is raised. What happens to the rate constant, <i>k</i>, and the activation energy, E<sub>a</sub>?</p>
      stem: "",
      options: [
        // EN: <i>k</i> increases; E<sub>a</sub> stays the same
        "",
        // EN: <i>k</i> increases; E<sub>a</sub> decreases
        "",
        // EN: <i>k</i> stays the same; E<sub>a</sub> stays the same
        "",
        // EN: <i>k</i> stays the same; E<sub>a</sub> decreases
        "",
      ],
      hints: [
        // EN: In k = Ae<sup>−Ea/RT</sup>, which quantity are you changing?
        "",
      ],
      // EN: <p>Raising T makes −E<sub>a</sub>/RT less negative, so e<sup>−Ea/RT</sup> and <i>k</i> increase. E<sub>a</sub> is a property of the pathway and does not change.</p>
      solution: "",
      misconception: {
        // EN (option B): Temperature does not change E<sub>a</sub>. It changes the fraction of particles with energy ≥ E<sub>a</sub>. Lowering E<sub>a</sub> is what a catalyst does.
        "1": "",
        // EN (option C): The rate constant is temperature dependent: that is what the Arrhenius equation describes.
        "2": "",
        // EN (option D): Both parts are wrong: k rises with temperature and E<sub>a</sub> is unchanged.
        "3": "",
      },
    },

    // ── r2-2h-q041 · mcq · foundation · AHL · Reactivity 2.2.12 · 1 mark
    "r2-2h-q041": {
      // EN: <p>A graph of ln <i>k</i> (y-axis) against 1/<i>T</i> (x-axis) is a straight line. What is its gradient equal to?</p>
      stem: "",
      options: [
        // EN: E<sub>a</sub>/<i>R</i>
        "",
        // EN: −E<sub>a</sub>/<i>R</i>
        "",
        // EN: ln <i>A</i>
        "",
        // EN: −E<sub>a</sub>/<i>RT</i>
        "",
      ],
      hints: [
        // EN: Compare ln k = −(E<sub>a</sub>/R)(1/T) + ln A with y = mx + c.
        "",
      ],
      // EN: <p>ln <i>k</i> = −(E<sub>a</sub>/R) × (1/T) + ln A has the form y = mx + c, so the gradient m = <strong>−E<sub>a</sub>/R</strong> and the intercept c = ln A.</p>
      solution: "",
      misconception: {
        // EN (option A): The sign matters: ln k falls as 1/T rises, so the gradient is negative.
        "0": "",
        // EN (option C): ln A is the intercept on the y-axis, not the gradient.
        "2": "",
        // EN (option D): T is part of the x variable (1/T). The gradient is a constant and contains no T.
        "3": "",
      },
    },

    // ── r2-2h-q042 · numeric · foundation · AHL · Reactivity 2.2.12 · 1 mark
    "r2-2h-q042": {
      // EN: <p>To plot an Arrhenius graph, a student needs 1/<i>T</i> for a reaction at 35.0 °C. Calculate 1/<i>T</i>, in <span class="unit">K-1</span>.</p>
      stem: "",
      hints: [
        // EN: Convert to kelvin first: add 273.15.
        "",
      ],
      // EN: <div class="worked__math"><i>T</i> = 35.0 + 273.15 = 308.15 K</div><div class="worked__math">1/<i>T</i> = 1 ÷ 308.15 = <b>3.245 × 10<sup>−3</sup> K<sup>−1</sup></b></div><p>Using 1/35.0 = 0.0286 is the classic mistake: the Arrhenius equation needs absolute temperature.</p>
      solution: "",
    },

    // ── r2-2h-q043 · numeric · exam · AHL · Reactivity 2.2.12 · 2 marks
    "r2-2h-q043": {
      // EN: <p>The best-fit line on a graph of ln <i>k</i> against 1/<i>T</i> has a gradient of −6.20 × 10<sup>3</sup> K. Calculate the activation energy, in <span class="unit">kJ mol-1</span>. Use R = 8.31 <span class="unit">J K-1 mol-1</span>.</p>
      stem: "",
      hints: [
        // EN: gradient = −E<sub>a</sub>/R, so E<sub>a</sub> = −gradient × R.
        "",
        // EN: R is in joules, so divide by 1000 for kJ.
        "",
      ],
      // EN: <div class="worked__math">E<sub>a</sub> = −(−6.20 × 10<sup>3</sup> K) × 8.31 J K<sup>−1</sup> mol<sup>−1</sup> = 51 522 J mol<sup>−1</sup></div><div class="worked__math">E<sub>a</sub> = <b>51.5 kJ mol<sup>−1</sup></b></div>
      solution: "",
    },

    // ── r2-2h-q044 · mcq · exam · AHL · Reactivity 2.2.12 · 1 mark
    "r2-2h-q044": {
      // EN: <p>The gradient of an Arrhenius plot (ln <i>k</i> against 1/<i>T</i>) is −4.00 × 10<sup>3</sup> K. What is the activation energy?</p>
      stem: "",
      options: [
        // EN: 33.2 <span class="unit">kJ mol-1</span>
        "",
        // EN: −33.2 <span class="unit">kJ mol-1</span>
        "",
        // EN: 0.481 <span class="unit">kJ mol-1</span>
        "",
        // EN: 33 200 <span class="unit">kJ mol-1</span>
        "",
      ],
      hints: [
        // EN: E<sub>a</sub> = −gradient × R.
        "",
        // EN: Check the unit of R.
        "",
      ],
      // EN: <div class="worked__math">E<sub>a</sub> = 4.00 × 10<sup>3</sup> × 8.31 = 33 240 J mol<sup>−1</sup> = <b>33.2 kJ mol<sup>−1</sup></b></div>
      solution: "",
      misconception: {
        // EN (option B): The minus sign in gradient = −E<sub>a</sub>/R cancels the negative gradient. An activation energy is always positive.
        "1": "",
        // EN (option C): You divided by R instead of multiplying: E<sub>a</sub> = −gradient × R.
        "2": "",
        // EN (option D): −gradient × R = 33 200 <em>J</em> mol<sup>−1</sup>, because R is in J K<sup>−1</sup> mol<sup>−1</sup>. In kJ it is 33.2.
        "3": "",
      },
    },

    // ── r2-2h-q045 · numeric · exam · AHL · Reactivity 2.2.12 · 3 marks
    "r2-2h-q045": {
      // EN: <p>The rate constant of a first-order reaction is 2.15 × 10<sup>−4</sup> <span class="unit">s-1</span> at 20.0 °C and 1.38 × 10<sup>−3</sup> <span class="unit">s-1</span> at 40.0 °C.</p><p>Calculate the activation energy, in <span class="unit">kJ mol-1</span>.</p>
      stem: "",
      hints: [
        // EN: Convert to kelvin: 293.15 K and 313.15 K.
        "",
        // EN: ln(k<sub>2</sub>/k<sub>1</sub>) = (E<sub>a</sub>/R)(1/T<sub>1</sub> − 1/T<sub>2</sub>). Rearrange for E<sub>a</sub>.
        "",
      ],
      // EN: <div class="worked__math">ln(1.38 × 10<sup>−3</sup> ÷ 2.15 × 10<sup>−4</sup>) = ln 6.419 = 1.8592</div><div class="worked__math">1/293.15 − 1/313.15 = 2.1787 × 10<sup>−4</sup> K<sup>−1</sup></div><div class="worked__math">E<sub>a</sub> = 8.31 × 1.8592 ÷ 2.1787 × 10<sup>−4</sup> = 70 915 J mol<sup>−1</sup></div><div class="worked__math">E<sub>a</sub> = <b>70.9 kJ mol<sup>−1</sup></b></div>
      solution: "",
    },

    // ── r2-2h-q046 · short · exam · AHL · Reactivity 2.2.12 · 3 marks
    "r2-2h-q046": {
      // EN: <p>Outline how you would use measured rate constants at several temperatures to determine the activation energy of a reaction graphically.</p>
      stem: "",
      hints: [
        // EN: Use the linear form of the Arrhenius equation from the data booklet.
        "",
        // EN: What do the gradient and the axes represent?
        "",
      ],
      // EN: <p>This is the y = mx + c form of ln k = −(E<sub>a</sub>/R)(1/T) + ln A. A straight best-fit line averages out random errors in individual points, which is why the gradient is taken from the line, not from two data points.</p>
      solution: "",
      // EN: <p>Convert each temperature to kelvin and calculate 1/T and ln k for each one. Plot ln k (y-axis) against 1/T (x-axis) and draw the straight line of best fit. Find the gradient of the line using two points on it that are far apart. The gradient equals −E<sub>a</sub>/R, so E<sub>a</sub> = −gradient × 8.31 J K<sup>−1</sup> mol<sup>−1</sup> (then divide by 1000 for kJ mol<sup>−1</sup>).</p>
      answer: "",
      markscheme: [
        // EN: Calculate 1/T (T in K) and ln k for each temperature.
        "",
        // EN: Plot ln k against 1/T and draw a straight line of best fit; find its gradient.
        "",
        // EN: Ea = −gradient × R (R = 8.31 J K⁻¹ mol⁻¹), giving Ea in J mol⁻¹.
        "",
      ],
    },

    // ── r2-2h-q047 · numeric · challenge · AHL · Reactivity 2.2.12 · 3 marks
    "r2-2h-q047": {
      // EN: <p>A reaction has E<sub>a</sub> = 65.0 <span class="unit">kJ mol-1</span> and <i>k</i> = 3.00 × 10<sup>−3</sup> <span class="unit">s-1</span> at 300 K. Calculate <i>k</i> at 320 K, in <span class="unit">s-1</span>.</p>
      stem: "",
      hints: [
        // EN: ln(k<sub>2</sub>/k<sub>1</sub>) = (E<sub>a</sub>/R)(1/T<sub>1</sub> − 1/T<sub>2</sub>). Use E<sub>a</sub> in J mol<sup>−1</sup>.
        "",
        // EN: Find k<sub>2</sub>/k<sub>1</sub> = e<sup>(that number)</sup>, then multiply by k<sub>1</sub>.
        "",
      ],
      // EN: <div class="worked__math">(E<sub>a</sub>/R)(1/T<sub>1</sub> − 1/T<sub>2</sub>) = (65 000 ÷ 8.31) × (1/300 − 1/320) = 1.6296</div><div class="worked__math"><i>k</i><sub>2</sub>/<i>k</i><sub>1</sub> = e<sup>1.6296</sup> = 5.102</div><div class="worked__math"><i>k</i><sub>2</sub> = 5.102 × 3.00 × 10<sup>−3</sup> = <b>0.0153 s<sup>−1</sup></b></div><p>A 20 K rise makes this reaction about five times faster.</p>
      solution: "",
    },

    // ── r2-2h-q048 · numeric · challenge · AHL · Reactivity 2.2.12 · 3 marks
    "r2-2h-q048": {
      // EN: <p>A reaction has E<sub>a</sub> = 52.0 <span class="unit">kJ mol-1</span>. At 298 K its rate constant is <i>k</i><sub>1</sub>. Calculate the temperature, in K, at which the rate constant is 2<i>k</i><sub>1</sub>.</p>
      stem: "",
      hints: [
        // EN: ln(k<sub>2</sub>/k<sub>1</sub>) = ln 2 = (E<sub>a</sub>/R)(1/T<sub>1</sub> − 1/T<sub>2</sub>).
        "",
        // EN: Rearrange: 1/T<sub>2</sub> = 1/T<sub>1</sub> − R ln 2 / E<sub>a</sub>.
        "",
      ],
      // EN: <div class="worked__math">R ln 2 / E<sub>a</sub> = 8.31 × 0.6931 ÷ 52 000 = 1.1077 × 10<sup>−4</sup> K<sup>−1</sup></div><div class="worked__math">1/<i>T</i><sub>2</sub> = 1/298 − 1.1077 × 10<sup>−4</sup> = 3.2449 × 10<sup>−3</sup> K<sup>−1</sup></div><div class="worked__math"><i>T</i><sub>2</sub> = <b>308 K</b></div><p>This is the origin of the rough rule that a 10 K rise doubles the rate: it works only for E<sub>a</sub> near 50 kJ mol<sup>−1</sup> at room temperature.</p>
      solution: "",
    },

    // ── r2-2h-q049 · mcq · foundation · AHL · Reactivity 2.2.13 · 1 mark
    "r2-2h-q049": {
      // EN: <p>What does the Arrhenius factor, <i>A</i>, in <i>k</i> = <i>A</i>e<sup>−Ea/RT</sup> take into account?</p>
      stem: "",
      options: [
        // EN: The fraction of collisions with energy equal to or greater than E<sub>a</sub>
        "",
        // EN: The concentrations of the reactants
        "",
        // EN: The enthalpy change of the reaction
        "",
        // EN: The frequency of collisions with the proper orientation
        "",
      ],
      hints: [
        // EN: Collision theory needs two things: enough energy and the right orientation. Which part of the equation handles each?
        "",
      ],
      // EN: <p><i>A</i> takes into account the <strong>frequency of collisions with the proper orientation</strong>. The term e<sup>−Ea/RT</sup> takes into account the energy.</p>
      solution: "",
      misconception: {
        // EN (option A): That is the job of the exponential term e<sup>−Ea/RT</sup>.
        "0": "",
        // EN (option B): Concentrations appear in the rate equation, not in k.
        "1": "",
        // EN (option C): ΔH does not appear in the Arrhenius equation. Rate depends on E<sub>a</sub>, not on ΔH.
        "2": "",
      },
    },

    // ── r2-2h-q050 · numeric · exam · AHL · Reactivity 2.2.13 · 1 mark
    "r2-2h-q050": {
      // EN: <p>For a first-order reaction, the best-fit line of ln (<i>k</i> / <span class="unit">s-1</span>) against 1/<i>T</i> has an intercept on the y-axis of 25.4. Calculate the Arrhenius factor, <i>A</i>, in <span class="unit">s-1</span>.</p>
      stem: "",
      hints: [
        // EN: The intercept is ln A.
        "",
        // EN: A = e<sup>intercept</sup>.
        "",
      ],
      // EN: <div class="worked__math"><i>A</i> = e<sup>25.4</sup> = <b>1.07 × 10<sup>11</sup> s<sup>−1</sup></b></div><p>A has the same units as k.</p>
      solution: "",
    },

    // ── r2-2h-q051 · multi · exam · AHL · Reactivity 2.2.13 · 1 mark
    "r2-2h-q051": {
      // EN: <p>A catalyst is added to a reaction at constant temperature. Which statements are correct? Select <strong>all</strong> that apply.</p>
      stem: "",
      options: [
        // EN: The reaction follows a pathway with a lower E<sub>a</sub>.
        "",
        // EN: The rate constant, <i>k</i>, increases.
        "",
        // EN: The temperature at which <i>k</i> is measured increases.
        "",
        // EN: The Arrhenius plot of the catalysed reaction has a less steep (less negative) gradient.
        "",
        // EN: The overall equation of the reaction changes.
        "",
      ],
      hints: [
        // EN: Gradient = −E<sub>a</sub>/R. What happens to it when E<sub>a</sub> is smaller?
        "",
      ],
      // EN: <p>An alternative pathway with lower E<sub>a</sub> makes e<sup>−Ea/RT</sup>, and so <i>k</i>, larger. A smaller E<sub>a</sub> gives a gradient −E<sub>a</sub>/R closer to zero. The overall equation does not change.</p>
      solution: "",
      misconception: {
        // EN (option C): A catalyst does not heat the mixture. It changes the pathway.
        "2": "",
        // EN (option E): The catalyst is regenerated, so the overall equation is the same.
        "4": "",
      },
    },

    // ── r2-2h-q052 · numeric · challenge · AHL · Reactivity 2.2.13 · 3 marks
    "r2-2h-q052": {
      // EN: <p>A first-order reaction has <i>k</i> = 5.0 × 10<sup>−5</sup> <span class="unit">s-1</span> at 300 K and <i>k</i> = 8.0 × 10<sup>−4</sup> <span class="unit">s-1</span> at 340 K.</p><p>Determine the Arrhenius factor, <i>A</i>, in <span class="unit">s-1</span>.</p>
      stem: "",
      hints: [
        // EN: First find E<sub>a</sub> from the two rate constants.
        "",
        // EN: Then use ln A = ln k<sub>1</sub> + E<sub>a</sub>/(RT<sub>1</sub>).
        "",
      ],
      // EN: <div class="worked__math">ln(8.0 × 10<sup>−4</sup> ÷ 5.0 × 10<sup>−5</sup>) = ln 16 = 2.7726</div><div class="worked__math">1/300 − 1/340 = 3.9216 × 10<sup>−4</sup> K<sup>−1</sup></div><div class="worked__math">E<sub>a</sub> = 8.31 × 2.7726 ÷ 3.9216 × 10<sup>−4</sup> = 58 753 J mol<sup>−1</sup></div><div class="worked__math">ln <i>A</i> = ln(5.0 × 10<sup>−5</sup>) + 58 753 ÷ (8.31 × 300) = −9.9035 + 23.5670 = 13.6635</div><div class="worked__math"><i>A</i> = e<sup>13.6635</sup> = <b>8.6 × 10<sup>5</sup> s<sup>−1</sup></b></div><p>Keep all the digits of E<sub>a</sub> until the end. A small rounding in ln A becomes a large error in A.</p>
      solution: "",
    },

  }
});
