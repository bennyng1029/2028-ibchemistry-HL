/* r2-2h — zh-Hant question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('zh-Hant', 'r2-2h', {
  questions: {

    // ── r2-2h-q001 · mcq · foundation · AHL · Reactivity 2.2.9 · 1 mark
    "r2-2h-q001": {
      // EN: <p>Why can the rate equation for a reaction <strong>not</strong> be written from its balanced equation?</p>
      stem: "<p>為甚麼<strong>不能</strong>由配平方程式寫出反應的速率方程式？</p>",
      options: [
        // EN: The balanced equation does not show the states of the reactants.
        "配平方程式沒有顯示反應物的物態。",
        // EN: The coefficients in the balanced equation change with temperature.
        "配平方程式中的係數會隨溫度改變。",
        // EN: Only reactants that are gases appear in a rate equation.
        "只有氣體反應物才會出現在速率方程式中。",
        // EN: The rate equation depends on the mechanism, which the balanced equation does not show.
        "速率方程式取決於反應機理，而配平方程式沒有顯示機理。",
      ],
      hints: [
        // EN: Think about what the orders tell you: which particles take part in the slow step.
        "想一想級數告訴你甚麼：哪些粒子參與慢步驟。",
        // EN: Does the overall equation tell you the steps by which the reaction happens?
        "總方程式有沒有告訴你反應進行的各個步驟？",
      ],
      // EN: <p>The orders in a rate equation depend on the mechanism: the series of elementary steps, and in particular the slow step. The balanced equation shows only the overall change, not the steps, so the rate equation must be found by experiment.</p>
      solution: "<p>速率方程式中的級數取決於反應機理，即一連串的基元步驟，尤其是慢步驟。配平方程式只顯示整體的變化，沒有顯示各個步驟，所以速率方程式必須由實驗求得。</p>",
      misconception: {
        // EN (option A): State symbols do not decide the orders. Two reactions with the same states can have very different rate equations.
        "0": "物態符號並不決定級數。物態相同的兩個反應，速率方程式可以非常不同。",
        // EN (option B): Coefficients are fixed by conservation of atoms. They do not change with temperature.
        "1": "係數由原子守恆決定，不會隨溫度改變。",
        // EN (option C): Reactants in solution appear in rate equations too, for example [H<sup>+</sup>] in the iodination of propanone.
        "2": "溶液中的反應物也會出現在速率方程式中，例如丙酮碘化反應中的 [H<sup>+</sup>]。",
      },
    },

    // ── r2-2h-q002 · order · foundation · AHL · Reactivity 2.2.9 · 1 mark
    "r2-2h-q002": {
      // EN: <p>Put these stages of the initial-rates method in order, to find the order with respect to reactant A.</p>
      stem: "<p>把初速率法的各個階段按次序排列，用來求對反應物 A 的級數。</p>",
      options: [
        // EN: Make up several mixtures at the same temperature, each with a different starting [A] but the same starting concentrations of the other reactants.
        "在同一溫度下配製幾份混合物，每份的起始 [A] 各不相同，但其他反應物的起始濃度相同。",
        // EN: For each mixture, follow a property such as colour or gas volume against time.
        "對每份混合物，追蹤一種性質（例如顏色或氣體體積）隨時間的變化。",
        // EN: Draw a tangent to each curve at time zero to find the initial rate.
        "在時間為零時，對每條曲線畫切線，以求初速率。",
        // EN: Compare how the initial rate changes when [A] changes, and deduce the order with respect to A.
        "比較 [A] 改變時初速率怎樣改變，然後推斷對 A 的級數。",
      ],
      hints: [
        // EN: Only one concentration may change from one experiment to the next.
        "由一個實驗到下一個實驗，只可以改變一種濃度。",
        // EN: You need the data before you can draw a tangent, and the rates before you can compare them.
        "要先有數據才可以畫切線，要先有速率才可以比較。",
      ],
      // EN: <p>Plan the mixtures (only [A] changes, same temperature), measure, find each initial rate from a tangent at t = 0, then compare the factor change in rate with the factor change in [A].</p>
      solution: "<p>先計劃各份混合物（只有 [A] 改變，溫度相同），然後量度，再由 t = 0 時的切線求每個初速率，最後比較速率的倍數變化和 [A] 的倍數變化。</p>",
    },

    // ── r2-2h-q003 · numeric · exam · AHL · Reactivity 2.2.9 · 1 mark
    "r2-2h-q003": {
      // EN: <p>A reaction has the rate equation rate = <i>k</i>[A]<sup>2</sup>[B]. At constant temperature, [A] is tripled and [B] is doubled. By what factor does the rate increase?</p>
      stem: "<p>某反應的速率方程式是速率 = <i>k</i>[A]<sup>2</sup>[B]。在恆溫下，[A] 增至三倍，[B] 增至兩倍。速率增加至多少倍？</p>",
      hints: [
        // EN: Raise each concentration factor to the power of its order.
        "把每個濃度倍數取其級數次方。",
        // EN: Multiply the two factors together.
        "把兩個倍數相乘。",
      ],
      // EN: <div class="worked__math">factor = 3<sup>2</sup> × 2<sup>1</sup> = 9 × 2 = <b>18</b></div><p>A common slip is to add the factors (9 + 2 = 11). The rate equation is a product, so the factors multiply.</p>
      solution: "<div class=\"worked__math\">倍數 = 3<sup>2</sup> × 2<sup>1</sup> = 9 × 2 = <b>18</b></div><p>常見的錯誤是把倍數相加（9 + 2 = 11）。速率方程式是乘積，所以倍數要相乘。</p>",
    },

    // ── r2-2h-q004 · mcq · exam · AHL · Reactivity 2.2.9 · 1 mark
    "r2-2h-q004": {
      // EN: <p>The reaction X + Y + Z → products was studied at constant temperature.</p><div class="table-scroll"><table class="data"><caption>Initial rates (given data)</caption><thead><tr><th scope="col">Experiment</th><th scope="col" class="num">[X] / <span class="unit">mol dm-3</span></th><th scope="col" class="num">[Y] / <span class="unit">mol dm-3</span></th><th scope="col" class="num">[Z] / <span class="unit">mol dm-3</span></th><th scope="col" class="num">Initial rate / <span class="unit">mol dm-3 s-1</span></th></tr></thead><tbody><tr><th scope="row">1</th><td class="num">0.10</td><td class="num">0.10</td><td class="num">0.10</td><td class="num">1.5 × 10<sup>−4</sup></td></tr><tr><th scope="row">2</th><td class="num">0.20</td><td class="num">0.10</td><td class="num">0.10</td><td class="num">6.0 × 10<sup>−4</sup></td></tr><tr><th scope="row">3</th><td class="num">0.10</td><td class="num">0.30</td><td class="num">0.10</td><td class="num">1.5 × 10<sup>−4</sup></td></tr><tr><th scope="row">4</th><td class="num">0.10</td><td class="num">0.10</td><td class="num">0.20</td><td class="num">3.0 × 10<sup>−4</sup></td></tr></tbody></table></div><p>What is the rate equation?</p>
      stem: "<p>在恆溫下研究反應 X + Y + Z → 產物。</p><div class=\"table-scroll\"><table class=\"data\"><caption>初速率（所給數據）</caption><thead><tr><th scope=\"col\">實驗</th><th scope=\"col\" class=\"num\">[X] / <span class=\"unit\">mol dm-3</span></th><th scope=\"col\" class=\"num\">[Y] / <span class=\"unit\">mol dm-3</span></th><th scope=\"col\" class=\"num\">[Z] / <span class=\"unit\">mol dm-3</span></th><th scope=\"col\" class=\"num\">初速率 / <span class=\"unit\">mol dm-3 s-1</span></th></tr></thead><tbody><tr><th scope=\"row\">1</th><td class=\"num\">0.10</td><td class=\"num\">0.10</td><td class=\"num\">0.10</td><td class=\"num\">1.5 × 10<sup>−4</sup></td></tr><tr><th scope=\"row\">2</th><td class=\"num\">0.20</td><td class=\"num\">0.10</td><td class=\"num\">0.10</td><td class=\"num\">6.0 × 10<sup>−4</sup></td></tr><tr><th scope=\"row\">3</th><td class=\"num\">0.10</td><td class=\"num\">0.30</td><td class=\"num\">0.10</td><td class=\"num\">1.5 × 10<sup>−4</sup></td></tr><tr><th scope=\"row\">4</th><td class=\"num\">0.10</td><td class=\"num\">0.10</td><td class=\"num\">0.20</td><td class=\"num\">3.0 × 10<sup>−4</sup></td></tr></tbody></table></div><p>速率方程式是甚麼？</p>",
      options: [
        // EN: rate = <i>k</i>[X][Y][Z]
        "速率 = <i>k</i>[X][Y][Z]",
        // EN: rate = <i>k</i>[X]<sup>2</sup>[Y][Z]
        "速率 = <i>k</i>[X]<sup>2</sup>[Y][Z]",
        // EN: rate = <i>k</i>[X][Z]<sup>2</sup>
        "速率 = <i>k</i>[X][Z]<sup>2</sup>",
        // EN: rate = <i>k</i>[X]<sup>2</sup>[Z]
        "速率 = <i>k</i>[X]<sup>2</sup>[Z]",
      ],
      hints: [
        // EN: Compare experiment 1 with each of the others in turn. Only one concentration changes each time.
        "把實驗 1 逐一與其他實驗比較。每次只有一種濃度改變。",
        // EN: A factor of 4 for a doubling means second order. No change means zero order.
        "濃度加倍而速率變為 4 倍，表示二級。速率沒有改變，表示零級。",
      ],
      // EN: <div class="worked__math">1 → 2: [X] × 2, rate × 4: second order in X</div><div class="worked__math">1 → 3: [Y] × 3, rate × 1: zero order in Y</div><div class="worked__math">1 → 4: [Z] × 2, rate × 2: first order in Z</div><p>So rate = <i>k</i>[X]<sup>2</sup>[Z], third order overall.</p>
      solution: "<div class=\"worked__math\">1 → 2：[X] × 2，速率 × 4：對 X 是二級</div><div class=\"worked__math\">1 → 3：[Y] × 3，速率 × 1：對 Y 是零級</div><div class=\"worked__math\">1 → 4：[Z] × 2，速率 × 2：對 Z 是一級</div><p>所以速率 = <i>k</i>[X]<sup>2</sup>[Z]，總級數為三級。</p>",
      misconception: {
        // EN (option A): This assumes every reactant is first order, as if the rate equation could be read from the equation. Compare the experiments.
        "0": "這是假設每種反應物都是一級，彷彿速率方程式可以從方程式直接讀出。請比較各個實驗。",
        // EN (option B): In experiments 1 and 3, [Y] triples but the rate does not change, so Y is zero order and does not appear.
        "1": "在實驗 1 和 3 中，[Y] 增至三倍而速率沒有改變，所以 Y 是零級，不會出現在速率方程式中。",
        // EN (option C): The orders are swapped. Doubling [X] makes the rate 4 times bigger (second order); doubling [Z] doubles it (first order).
        "2": "級數弄反了。[X] 加倍令速率變為 4 倍（二級）；[Z] 加倍令速率加倍（一級）。",
      },
    },

    // ── r2-2h-q005 · numeric · exam · AHL · Reactivity 2.2.9 · 2 marks
    "r2-2h-q005": {
      // EN: <p>For the reaction of X with Y at constant temperature:</p><div class="table-scroll"><table class="data"><caption>Initial rates (given data)</caption><thead><tr><th scope="col">Experiment</th><th scope="col" class="num">[X] / <span class="unit">mol dm-3</span></th><th scope="col" class="num">[Y] / <span class="unit">mol dm-3</span></th><th scope="col" class="num">Initial rate / <span class="unit">mol dm-3 s-1</span></th></tr></thead><tbody><tr><th scope="row">1</th><td class="num">0.050</td><td class="num">0.10</td><td class="num">3.20 × 10<sup>−5</sup></td></tr><tr><th scope="row">2</th><td class="num">0.10</td><td class="num">0.10</td><td class="num">6.40 × 10<sup>−5</sup></td></tr><tr><th scope="row">3</th><td class="num">0.050</td><td class="num">0.30</td><td class="num">2.88 × 10<sup>−4</sup></td></tr><tr><th scope="row">4</th><td class="num">0.20</td><td class="num">0.20</td><td class="num">?</td></tr></tbody></table></div><p>Calculate the initial rate in experiment 4, in <span class="unit">mol dm-3 s-1</span>.</p>
      stem: "<p>對於 X 與 Y 在恆溫下的反應：</p><div class=\"table-scroll\"><table class=\"data\"><caption>初速率（所給數據）</caption><thead><tr><th scope=\"col\">實驗</th><th scope=\"col\" class=\"num\">[X] / <span class=\"unit\">mol dm-3</span></th><th scope=\"col\" class=\"num\">[Y] / <span class=\"unit\">mol dm-3</span></th><th scope=\"col\" class=\"num\">初速率 / <span class=\"unit\">mol dm-3 s-1</span></th></tr></thead><tbody><tr><th scope=\"row\">1</th><td class=\"num\">0.050</td><td class=\"num\">0.10</td><td class=\"num\">3.20 × 10<sup>−5</sup></td></tr><tr><th scope=\"row\">2</th><td class=\"num\">0.10</td><td class=\"num\">0.10</td><td class=\"num\">6.40 × 10<sup>−5</sup></td></tr><tr><th scope=\"row\">3</th><td class=\"num\">0.050</td><td class=\"num\">0.30</td><td class=\"num\">2.88 × 10<sup>−4</sup></td></tr><tr><th scope=\"row\">4</th><td class=\"num\">0.20</td><td class=\"num\">0.20</td><td class=\"num\">?</td></tr></tbody></table></div><p>計算實驗 4 的初速率，以 <span class=\"unit\">mol dm-3 s-1</span> 表示。</p>",
      hints: [
        // EN: Experiments 1 and 2 give the order in X. Experiments 1 and 3 give the order in Y (the factor is 3, not 2).
        "實驗 1 和 2 得出對 X 的級數。實驗 1 和 3 得出對 Y 的級數（倍數是 3，不是 2）。",
        // EN: From experiment 1 to experiment 4, [X] × 4 and [Y] × 2. Apply each factor to the power of its order.
        "由實驗 1 到實驗 4，[X] × 4 而 [Y] × 2。把每個倍數取其級數次方。",
      ],
      // EN: <div class="worked__math">1 → 2: [X] × 2, rate × 2: first order in X</div><div class="worked__math">1 → 3: [Y] × 3, rate × 9 = 3<sup>2</sup>: second order in Y</div><div class="worked__math">rate = <i>k</i>[X][Y]<sup>2</sup></div><div class="worked__math">1 → 4: rate × 4 × 2<sup>2</sup> = × 16</div><div class="worked__math">rate = 16 × 3.20 × 10<sup>−5</sup> = <b>5.12 × 10<sup>−4</sup> mol dm<sup>−3</sup> s<sup>−1</sup></b></div><p>You can also find <i>k</i> = 3.20 × 10<sup>−5</sup> ÷ (0.050 × 0.10<sup>2</sup>) = 0.064 <span class="unit">dm6 mol-2 s-1</span> and then rate = 0.064 × 0.20 × 0.20<sup>2</sup>.</p>
      solution: "<div class=\"worked__math\">1 → 2：[X] × 2，速率 × 2：對 X 是一級</div><div class=\"worked__math\">1 → 3：[Y] × 3，速率 × 9 = 3<sup>2</sup>：對 Y 是二級</div><div class=\"worked__math\">速率 = <i>k</i>[X][Y]<sup>2</sup></div><div class=\"worked__math\">1 → 4：速率 × 4 × 2<sup>2</sup> = × 16</div><div class=\"worked__math\">速率 = 16 × 3.20 × 10<sup>−5</sup> = <b>5.12 × 10<sup>−4</sup> mol dm<sup>−3</sup> s<sup>−1</sup></b></div><p>你也可以求出 <i>k</i> = 3.20 × 10<sup>−5</sup> ÷ (0.050 × 0.10<sup>2</sup>) = 0.064 <span class=\"unit\">dm6 mol-2 s-1</span>，然後速率 = 0.064 × 0.20 × 0.20<sup>2</sup>。</p>",
    },

    // ── r2-2h-q006 · mcq · exam · AHL · Reactivity 2.2.9 · 1 mark
    "r2-2h-q006": {
      // EN: <p>A reaction between P and Q is known to be first order with respect to P. In two experiments at the same temperature, <strong>both</strong> [P] and [Q] were doubled, and the initial rate increased by a factor of 8.</p><p>What is the order with respect to Q?</p>
      stem: "<p>已知 P 與 Q 之間的反應對 P 是一級。在同一溫度下進行的兩個實驗中，[P] 和 [Q] <strong>都</strong>加倍，初速率增加至 8 倍。</p><p>對 Q 的級數是多少？</p>",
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
        "單是 [P] 加倍，速率便乘以 2<sup>1</sup> = 2。",
        // EN: The rest of the factor of 8 must come from Q: 8 ÷ 2 = 2<sup>n</sup>.
        "8 倍中其餘的倍數必定來自 Q：8 ÷ 2 = 2<sup>n</sup>。",
      ],
      // EN: <div class="worked__math">factor from P = 2<sup>1</sup> = 2</div><div class="worked__math">factor from Q = 8 ÷ 2 = 4 = 2<sup>2</sup></div><p>So the reaction is <strong>second order</strong> with respect to Q.</p>
      solution: "<div class=\"worked__math\">來自 P 的倍數 = 2<sup>1</sup> = 2</div><div class=\"worked__math\">來自 Q 的倍數 = 8 ÷ 2 = 4 = 2<sup>2</sup></div><p>所以反應對 Q 是<strong>二級</strong>。</p>",
      misconception: {
        // EN (option A): If Q were zero order, doubling both concentrations would only double the rate (from P).
        "0": "如果 Q 是零級，兩種濃度都加倍時，速率只會加倍（來自 P）。",
        // EN (option B): With first order in both, the rate would rise 2 × 2 = 4 times, not 8.
        "1": "如果對兩者都是一級，速率會上升 2 × 2 = 4 倍，而不是 8 倍。",
        // EN (option D): You may have divided 8 by 2 and then added 1, or forgotten the contribution from P. Also, only orders 0, 1 and 2 are used for a single reactant here.
        "3": "你可能把 8 除以 2 之後再加 1，或者忘了計算 P 的貢獻。此外，這裏單一反應物只會用到 0、1 和 2 級。",
      },
    },

    // ── r2-2h-q007 · short · exam · AHL · Reactivity 2.2.9 · 3 marks
    "r2-2h-q007": {
      // EN: <p>Bromate(V) ions react with bromide ions in acid. A student finds these initial rates at 25 °C:</p><div class="table-scroll"><table class="data"><caption>Initial rates (given data)</caption><thead><tr><th scope="col">Experiment</th><th scope="col" class="num">[<span class="chem">BrO3-</span>] / <span class="unit">mol dm-3</span></th><th scope="col" class="num">[<span class="chem">Br-</span>] / <span class="unit">mol dm-3</span></th><th scope="col" class="num">[<span class="chem">H+</span>] / <span class="unit">mol dm-3</span></th><th scope="col" class="num">Initial rate / <span class="unit">mol dm-3 s-1</span></th></tr></thead><tbody><tr><th scope="row">1</th><td class="num">0.010</td><td class="num">0.050</td><td class="num">0.10</td><td class="num">1.2 × 10<sup>−5</sup></td></tr><tr><th scope="row">2</th><td class="num">0.020</td><td class="num">0.050</td><td class="num">0.10</td><td class="num">2.4 × 10<sup>−5</sup></td></tr><tr><th scope="row">3</th><td class="num">0.020</td><td class="num">0.10</td><td class="num">0.10</td><td class="num">4.8 × 10<sup>−5</sup></td></tr><tr><th scope="row">4</th><td class="num">0.010</td><td class="num">0.050</td><td class="num">0.20</td><td class="num">4.8 × 10<sup>−5</sup></td></tr></tbody></table></div><p>Deduce the rate equation. Show how you used the data.</p>
      stem: "<p>溴酸根(V)離子在酸中與溴離子反應。一位學生在 25 °C 得到以下初速率：</p><div class=\"table-scroll\"><table class=\"data\"><caption>初速率（所給數據）</caption><thead><tr><th scope=\"col\">實驗</th><th scope=\"col\" class=\"num\">[<span class=\"chem\">BrO3-</span>] / <span class=\"unit\">mol dm-3</span></th><th scope=\"col\" class=\"num\">[<span class=\"chem\">Br-</span>] / <span class=\"unit\">mol dm-3</span></th><th scope=\"col\" class=\"num\">[<span class=\"chem\">H+</span>] / <span class=\"unit\">mol dm-3</span></th><th scope=\"col\" class=\"num\">初速率 / <span class=\"unit\">mol dm-3 s-1</span></th></tr></thead><tbody><tr><th scope=\"row\">1</th><td class=\"num\">0.010</td><td class=\"num\">0.050</td><td class=\"num\">0.10</td><td class=\"num\">1.2 × 10<sup>−5</sup></td></tr><tr><th scope=\"row\">2</th><td class=\"num\">0.020</td><td class=\"num\">0.050</td><td class=\"num\">0.10</td><td class=\"num\">2.4 × 10<sup>−5</sup></td></tr><tr><th scope=\"row\">3</th><td class=\"num\">0.020</td><td class=\"num\">0.10</td><td class=\"num\">0.10</td><td class=\"num\">4.8 × 10<sup>−5</sup></td></tr><tr><th scope=\"row\">4</th><td class=\"num\">0.010</td><td class=\"num\">0.050</td><td class=\"num\">0.20</td><td class=\"num\">4.8 × 10<sup>−5</sup></td></tr></tbody></table></div><p>推斷速率方程式。說明你怎樣運用數據。</p>",
      hints: [
        // EN: Find pairs of experiments in which only one concentration changes.
        "找出只有一種濃度改變的實驗配對。",
        // EN: For Br⁻, use experiments 2 and 3, not 1 and 3: in 1 and 3 two concentrations change.
        "對 Br⁻，要用實驗 2 和 3，而不是 1 和 3：在 1 和 3 之間，有兩種濃度改變。",
      ],
      // EN: <p>Experiments 1 and 3 cannot be used for Br⁻ on their own, because [<span class="chem">BrO3-</span>] also changes. Use 2 and 3.</p><div class="worked__math">1 → 2: rate × 2 when [BrO<sub>3</sub><sup>−</sup>] × 2: order 1</div><div class="worked__math">2 → 3: rate × 2 when [Br<sup>−</sup>] × 2: order 1</div><div class="worked__math">1 → 4: rate × 4 when [H<sup>+</sup>] × 2: order 2</div><p>rate = <i>k</i>[BrO<sub>3</sub><sup>−</sup>][Br<sup>−</sup>][H<sup>+</sup>]<sup>2</sup>, fourth order overall. Each order is 2 or less, as the course requires; the overall order can be larger.</p>
      solution: "<p>實驗 1 和 3 不能單獨用來求對 Br⁻ 的級數，因為 [<span class=\"chem\">BrO3-</span>] 也改變了。要用 2 和 3。</p><div class=\"worked__math\">1 → 2：[BrO<sub>3</sub><sup>−</sup>] × 2 時速率 × 2：1 級</div><div class=\"worked__math\">2 → 3：[Br<sup>−</sup>] × 2 時速率 × 2：1 級</div><div class=\"worked__math\">1 → 4：[H<sup>+</sup>] × 2 時速率 × 4：2 級</div><p>速率 = <i>k</i>[BrO<sub>3</sub><sup>−</sup>][Br<sup>−</sup>][H<sup>+</sup>]<sup>2</sup>，總級數為四級。每個級數都不大於 2，符合課程的要求；總級數可以更大。</p>",
      // EN: <p>1 → 2: [<span class="chem">BrO3-</span>] doubles and the rate doubles, so first order in <span class="chem">BrO3-</span>.</p><p>2 → 3: [<span class="chem">Br-</span>] doubles and the rate doubles, so first order in <span class="chem">Br-</span>.</p><p>1 → 4: [<span class="chem">H+</span>] doubles and the rate is 4 times bigger, so second order in <span class="chem">H+</span>.</p><p>rate = <i>k</i>[<span class="chem">BrO3-</span>][<span class="chem">Br-</span>][<span class="chem">H+</span>]<sup>2</sup></p>
      answer: "<p>1 → 2：[<span class=\"chem\">BrO3-</span>] 加倍，速率加倍，所以對 <span class=\"chem\">BrO3-</span> 是一級。</p><p>2 → 3：[<span class=\"chem\">Br-</span>] 加倍，速率加倍，所以對 <span class=\"chem\">Br-</span> 是一級。</p><p>1 → 4：[<span class=\"chem\">H+</span>] 加倍，速率變為 4 倍，所以對 <span class=\"chem\">H+</span> 是二級。</p><p>速率 = <i>k</i>[<span class=\"chem\">BrO3-</span>][<span class=\"chem\">Br-</span>][<span class=\"chem\">H+</span>]<sup>2</sup></p>",
      markscheme: [
        // EN: First order in BrO₃⁻ AND first order in Br⁻, each with the pair of experiments used (1 and 2; 2 and 3).
        "對 BrO₃⁻ 是一級，並且對 Br⁻ 是一級，每個都要寫出所用的實驗配對（1 和 2；2 和 3）。",
        // EN: Second order in H⁺, from experiments 1 and 4 (rate × 4 when [H⁺] × 2).
        "由實驗 1 和 4 得出對 H⁺ 是二級（[H⁺] × 2 時速率 × 4）。",
        // EN: rate = k[BrO₃⁻][Br⁻][H⁺]² (accept ECF from wrong orders).
        "速率 = k[BrO₃⁻][Br⁻][H⁺]²（接受由錯誤級數引致的連帶錯誤 ECF）。",
      ],
    },

    // ── r2-2h-q008 · numeric · challenge · AHL · Reactivity 2.2.9 · 2 marks
    "r2-2h-q008": {
      // EN: <p>A reaction has the rate equation rate = <i>k</i>[A][B]<sup>2</sup>, with <i>k</i> = 1.20 <span class="unit">dm6 mol-2 s-1</span> at 298 K.</p><p>In one experiment at 298 K, [A] = 0.150 <span class="unit">mol dm-3</span> and the initial rate is 2.70 × 10<sup>−4</sup> <span class="unit">mol dm-3 s-1</span>. Calculate the concentration of B, in <span class="unit">mol dm-3</span>.</p>
      stem: "<p>某反應的速率方程式是速率 = <i>k</i>[A][B]<sup>2</sup>，在 298 K 時 <i>k</i> = 1.20 <span class=\"unit\">dm6 mol-2 s-1</span>。</p><p>在 298 K 的一個實驗中，[A] = 0.150 <span class=\"unit\">mol dm-3</span>，初速率是 2.70 × 10<sup>−4</sup> <span class=\"unit\">mol dm-3 s-1</span>。計算 B 的濃度，以 <span class=\"unit\">mol dm-3</span> 表示。</p>",
      hints: [
        // EN: Rearrange: [B]<sup>2</sup> = rate ÷ (<i>k</i>[A]).
        "整理：[B]<sup>2</sup> = 速率 ÷ (<i>k</i>[A])。",
        // EN: Do not forget to take the square root at the end.
        "最後不要忘記開平方根。",
      ],
      // EN: <div class="worked__math">[B]<sup>2</sup> = 2.70 × 10<sup>−4</sup> ÷ (1.20 × 0.150) = 1.50 × 10<sup>−3</sup></div><div class="worked__math">[B] = √(1.50 × 10<sup>−3</sup>) = <b>0.0387 mol dm<sup>−3</sup></b></div>
      solution: "<div class=\"worked__math\">[B]<sup>2</sup> = 2.70 × 10<sup>−4</sup> ÷ (1.20 × 0.150) = 1.50 × 10<sup>−3</sup></div><div class=\"worked__math\">[B] = √(1.50 × 10<sup>−3</sup>) = <b>0.0387 mol dm<sup>−3</sup></b></div>",
    },

    // ── r2-2h-q009 · mcq · foundation · AHL · Reactivity 2.2.10 · 1 mark
    "r2-2h-q009": {
      // EN: <p>A graph of rate against [A] is a horizontal straight line. What is the order with respect to A?</p>
      stem: "<p>速率對 [A] 的圖是一條水平直線。對 A 的級數是多少？</p>",
      options: [
        // EN: 1
        "1",
        // EN: 0
        "0",
        // EN: 2
        "2",
        // EN: It cannot be found from this graph.
        "不能由這個圖求得。",
      ],
      hints: [
        // EN: What happens to the rate when [A] doubles, if the line is horizontal?
        "如果線是水平的，[A] 加倍時速率會怎樣？",
      ],
      // EN: <p>The rate is the same at every concentration of A, so rate = <i>k</i>[A]<sup>0</sup> = <i>k</i>. The reaction is <strong>zero order</strong> in A.</p>
      solution: "<p>在 A 的每個濃度下速率都相同，所以速率 = <i>k</i>[A]<sup>0</sup> = <i>k</i>。反應對 A 是<strong>零級</strong>。</p>",
      misconception: {
        // EN (option A): First order gives a straight line on this graph, but it slopes up from the origin: rate ∝ [A].
        "0": "一級在這個圖上也是直線，但它是由原點向上傾斜：速率 ∝ [A]。",
        // EN (option C): Second order gives an upward curve through the origin.
        "2": "二級得出通過原點、向上彎的曲線。",
        // EN (option D): The rate–[A] graph is the most direct way to see the order. A horizontal line means the rate does not change with [A].
        "3": "速率–[A] 圖是最直接看出級數的方法。水平線表示速率不隨 [A] 改變。",
      },
    },

    // ── r2-2h-q010 · mcq · foundation · AHL · Reactivity 2.2.10 · 1 mark
    "r2-2h-q010": {
      // EN: <p>A graph of [A] against time is a straight line with a negative gradient, until A is used up. What is the order with respect to A?</p>
      stem: "<p>[A] 對時間的圖是一條斜率為負的直線，直至 A 被用盡為止。對 A 的級數是多少？</p>",
      options: [
        // EN: 1
        "1",
        // EN: 0
        "0",
        // EN: 2
        "2",
        // EN: It depends on the starting concentration.
        "取決於起始濃度。",
      ],
      hints: [
        // EN: The gradient of a concentration–time graph is minus the rate.
        "濃度–時間圖的斜率是負的速率。",
        // EN: A straight line has the same gradient everywhere. What does that say about the rate as [A] falls?
        "直線各處的斜率相同。這對 [A] 下降時的速率說明了甚麼？",
      ],
      // EN: <p>A constant gradient means a constant rate, even though [A] is falling. The rate does not depend on [A], so the reaction is <strong>zero order</strong> in A.</p>
      solution: "<p>斜率恆定表示速率恆定，雖然 [A] 在下降。速率不取決於 [A]，所以反應對 A 是<strong>零級</strong>。</p>",
      misconception: {
        // EN (option A): This confuses the two graphs. A <em>rate–[A]</em> straight line through the origin means first order. On a concentration–time graph, first order gives a curve.
        "0": "這是把兩種圖弄混了。<em>速率–[A]</em> 圖上通過原點的直線表示一級。在濃度–時間圖上，一級得出曲線。",
        // EN (option C): Second order gives a curve that is steep at first and then levels off.
        "2": "二級得出開始時陡峭、之後趨於平緩的曲線。",
        // EN (option D): The shape tells you the order, whatever the starting concentration.
        "3": "不論起始濃度是多少，形狀都告訴你級數。",
      },
    },

    // ── r2-2h-q011 · numeric · foundation · AHL · Reactivity 2.2.10 · 1 mark
    "r2-2h-q011": {
      // EN: <p>What is the overall order of a reaction with the rate equation rate = <i>k</i>[X][Y]<sup>2</sup>?</p>
      stem: "<p>速率方程式為速率 = <i>k</i>[X][Y]<sup>2</sup> 的反應，總級數是多少？</p>",
      hints: [
        // EN: The overall order is the sum of the individual orders.
        "總級數是各個級數之和。",
      ],
      // EN: <div class="worked__math">overall order = 1 + 2 = <b>3</b></div>
      solution: "<div class=\"worked__math\">總級數 = 1 + 2 = <b>3</b></div>",
    },

    // ── r2-2h-q012 · multi · exam · AHL · Reactivity 2.2.10 · 1 mark
    "r2-2h-q012": {
      // EN: <p>A reaction is second order with respect to A and zero order with respect to everything else. Which statements are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>某反應對 A 是二級，對其他所有物質是零級。以下哪些陳述正確？選出<strong>所有</strong>適用的答案。</p>",
      options: [
        // EN: A graph of rate against [A] is a curve through the origin that gets steeper.
        "速率對 [A] 的圖是一條通過原點、越來越陡的曲線。",
        // EN: Halving [A] halves the rate.
        "[A] 減半，速率也減半。",
        // EN: A graph of [A] against time is a curve whose gradient becomes less steep with time.
        "[A] 對時間的圖是一條曲線，其斜率隨時間而變得較平緩。",
        // EN: The units of <i>k</i> are <span class="unit">dm3 mol-1 s-1</span>.
        "<i>k</i> 的單位是 <span class=\"unit\">dm3 mol-1 s-1</span>。",
        // EN: A graph of [A] against time is a straight line.
        "[A] 對時間的圖是一條直線。",
      ],
      hints: [
        // EN: rate = <i>k</i>[A]<sup>2</sup>. What does a factor of ½ do?
        "速率 = <i>k</i>[A]<sup>2</sup>。倍數 ½ 會有甚麼效果？",
        // EN: Work out the units from <i>k</i> = rate ÷ [A]<sup>2</sup>.
        "由 <i>k</i> = 速率 ÷ [A]<sup>2</sup> 求出單位。",
      ],
      // EN: <p>rate = <i>k</i>[A]<sup>2</sup>: the rate–[A] graph is a parabola through the origin; the [A]–time curve gets less steep as [A] falls; halving [A] quarters the rate; <i>k</i> = <span class="unit">mol dm-3 s-1</span> ÷ (<span class="unit">mol dm-3</span>)<sup>2</sup> = <span class="unit">dm3 mol-1 s-1</span>.</p>
      solution: "<p>速率 = <i>k</i>[A]<sup>2</sup>：速率–[A] 圖是通過原點的拋物線；[A]–時間曲線隨 [A] 下降而變得較平緩；[A] 減半，速率變為四分之一；<i>k</i> = <span class=\"unit\">mol dm-3 s-1</span> ÷ (<span class=\"unit\">mol dm-3</span>)<sup>2</sup> = <span class=\"unit\">dm3 mol-1 s-1</span>。</p>",
      misconception: {
        // EN (option B): Halving [A] makes the rate (½)<sup>2</sup> = ¼ as big for a second-order reaction.
        "1": "對二級反應，[A] 減半，速率變為 (½)<sup>2</sup> = ¼。",
        // EN (option E): Only a zero-order reaction gives a straight concentration–time line.
        "4": "只有零級反應才得出直線的濃度–時間圖。",
      },
    },

    // ── r2-2h-q013 · mcq · exam · AHL · Reactivity 2.2.10 · 1 mark
    "r2-2h-q013": {
      // EN: <p>In the reaction A + B → C, tripling [B] while [A] stays the same does not change the initial rate. Which statement is correct?</p>
      stem: "<p>在反應 A + B → C 中，[A] 保持不變而 [B] 增至三倍，初速率沒有改變。以下哪項陳述正確？</p>",
      options: [
        // EN: B does not take part in the reaction.
        "B 沒有參與反應。",
        // EN: B must be a catalyst.
        "B 一定是催化劑。",
        // EN: B does not take part in the rate-determining step or in any step before it.
        "B 沒有參與速率決定步驟，也沒有參與在它之前的任何步驟。",
        // EN: The reaction is zero order overall.
        "反應的總級數是零級。",
      ],
      hints: [
        // EN: Zero order means [B] does not affect the rate.
        "零級表示 [B] 不影響速率。",
        // EN: Which steps of a mechanism control the rate?
        "機理中哪些步驟控制速率？",
      ],
      // EN: <p>The reaction is zero order in B. B is consumed, but only in a fast step after the rate-determining step, so its concentration does not affect the rate.</p>
      solution: "<p>反應對 B 是零級。B 會被消耗，但只是在速率決定步驟之後的快步驟中，所以它的濃度不影響速率。</p>",
      misconception: {
        // EN (option A): B is in the equation, so it is used up. It just reacts in a fast step after the slow step.
        "0": "B 在方程式中，所以會被用去。它只是在慢步驟之後的快步驟中反應。",
        // EN (option B): A catalyst is not used up, but B appears in the overall equation as a reactant.
        "1": "催化劑不會被用盡，但 B 作為反應物出現在總方程式中。",
        // EN (option D): Only B is zero order. The rate may still depend on [A].
        "3": "只有 B 是零級。速率仍然可能取決於 [A]。",
      },
    },

    // ── r2-2h-q014 · numeric · exam · AHL · Reactivity 2.2.10 · 2 marks
    "r2-2h-q014": {
      // EN: <p>A graph of initial rate against [A] is a straight line through the origin. It passes through the point [A] = 0.400 <span class="unit">mol dm-3</span>, rate = 2.00 × 10<sup>−3</sup> <span class="unit">mol dm-3 s-1</span>.</p><p>Deduce the order with respect to A and calculate the value of <i>k</i>, in <span class="unit">s-1</span>.</p>
      stem: "<p>初速率對 [A] 的圖是一條通過原點的直線，並通過 [A] = 0.400 <span class=\"unit\">mol dm-3</span>、速率 = 2.00 × 10<sup>−3</sup> <span class=\"unit\">mol dm-3 s-1</span> 這一點。</p><p>推斷對 A 的級數，並計算 <i>k</i> 的值，以 <span class=\"unit\">s-1</span> 表示。</p>",
      hints: [
        // EN: A straight line through the origin means rate ∝ [A].
        "通過原點的直線表示速率 ∝ [A]。",
        // EN: For a first-order reaction, <i>k</i> is the gradient of the rate–[A] line.
        "對一級反應，<i>k</i> 就是速率–[A] 直線的斜率。",
      ],
      // EN: <p>Straight line through the origin: first order, rate = <i>k</i>[A].</p><div class="worked__math"><i>k</i> = gradient = 2.00 × 10<sup>−3</sup> ÷ 0.400 = <b>5.00 × 10<sup>−3</sup> s<sup>−1</sup></b></div>
      solution: "<p>通過原點的直線：一級，速率 = <i>k</i>[A]。</p><div class=\"worked__math\"><i>k</i> = 斜率 = 2.00 × 10<sup>−3</sup> ÷ 0.400 = <b>5.00 × 10<sup>−3</sup> s<sup>−1</sup></b></div>",
    },

    // ── r2-2h-q015 · mcq · challenge · AHL · Reactivity 2.2.10 · 1 mark
    "r2-2h-q015": {
      // EN: <p>The rate of a reaction was measured at three concentrations of A. All other conditions were kept the same.</p><div class="table-scroll"><table class="data"><caption>Rates at three concentrations (given data)</caption><thead><tr><th scope="col">Run</th><th scope="col" class="num">[A] / <span class="unit">mol dm-3</span></th><th scope="col" class="num">Rate / <span class="unit">mol dm-3 s-1</span></th></tr></thead><tbody><tr><th scope="row">1</th><td class="num">0.10</td><td class="num">1.2 × 10<sup>−4</sup></td></tr><tr><th scope="row">2</th><td class="num">0.20</td><td class="num">4.8 × 10<sup>−4</sup></td></tr><tr><th scope="row">3</th><td class="num">0.30</td><td class="num">1.08 × 10<sup>−3</sup></td></tr></tbody></table></div><p>Which pair of graph shapes fits this reaction?</p>
      stem: "<p>在 A 的三個濃度下量度反應的速率。所有其他條件都保持不變。</p><div class=\"table-scroll\"><table class=\"data\"><caption>三個濃度下的速率（所給數據）</caption><thead><tr><th scope=\"col\">試驗</th><th scope=\"col\" class=\"num\">[A] / <span class=\"unit\">mol dm-3</span></th><th scope=\"col\" class=\"num\">速率 / <span class=\"unit\">mol dm-3 s-1</span></th></tr></thead><tbody><tr><th scope=\"row\">1</th><td class=\"num\">0.10</td><td class=\"num\">1.2 × 10<sup>−4</sup></td></tr><tr><th scope=\"row\">2</th><td class=\"num\">0.20</td><td class=\"num\">4.8 × 10<sup>−4</sup></td></tr><tr><th scope=\"row\">3</th><td class=\"num\">0.30</td><td class=\"num\">1.08 × 10<sup>−3</sup></td></tr></tbody></table></div><p>哪一組圖形形狀符合這個反應？</p>",
      options: [
        // EN: [A]–time: curve. Rate–[A]: curve through the origin that gets steeper.
        "[A]–時間：曲線。速率–[A]：通過原點、越來越陡的曲線。",
        // EN: [A]–time: straight line sloping down. Rate–[A]: horizontal line.
        "[A]–時間：向下傾斜的直線。速率–[A]：水平線。",
        // EN: [A]–time: curve. Rate–[A]: straight line through the origin.
        "[A]–時間：曲線。速率–[A]：通過原點的直線。",
        // EN: [A]–time: straight line sloping down. Rate–[A]: curve through the origin that gets steeper.
        "[A]–時間：向下傾斜的直線。速率–[A]：通過原點、越來越陡的曲線。",
      ],
      hints: [
        // EN: Compare runs 1 and 2, then 1 and 3: [A] × 2 and × 3. What happens to the rate?
        "比較試驗 1 和 2，再比較 1 和 3：[A] × 2 和 × 3。速率有甚麼變化？",
        // EN: A rate that depends on [A] falls as A is used up, so the [A]–time graph cannot be straight.
        "取決於 [A] 的速率會隨 A 被用掉而下降，所以 [A]–時間圖不可能是直線。",
      ],
      // EN: <div class="worked__math">[A] × 2, rate × 4; [A] × 3, rate × 9: second order</div><p>Second order: the rate–[A] graph is a parabola through the origin, and the [A]–time graph is a curve that falls steeply and then levels off.</p>
      solution: "<div class=\"worked__math\">[A] × 2，速率 × 4；[A] × 3，速率 × 9：二級</div><p>二級：速率–[A] 圖是通過原點的拋物線，[A]–時間圖是一條先急劇下降、然後趨於平緩的曲線。</p>",
      misconception: {
        // EN (option B): These are the zero-order shapes, but the rate clearly changes with [A].
        "1": "這些是零級的形狀，但速率顯然隨 [A] 改變。",
        // EN (option C): For first order the rate would double from run 1 to run 2. Here it rises 4 times.
        "2": "如果是一級，由試驗 1 到試驗 2，速率會加倍。這裏卻上升 4 倍。",
        // EN (option D): A straight [A]–time line means a constant rate, which cannot happen if the rate depends on [A].
        "3": "[A]–時間圖是直線表示速率恆定，如果速率取決於 [A]，這是不可能的。",
      },
    },

    // ── r2-2h-q016 · mcq · foundation · AHL · Reactivity 2.2.11 · 1 mark
    "r2-2h-q016": {
      // EN: <p>What are the units of the rate constant for a reaction that is first order overall? Time is measured in seconds.</p>
      stem: "<p>總級數為一級的反應，速率常數的單位是甚麼？時間以秒計。</p>",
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
        "<i>k</i> = 速率 ÷ [A]。",
        // EN: Cancel <span class="unit">mol dm-3</span> from the top and bottom.
        "把分子和分母的 <span class=\"unit\">mol dm-3</span> 約去。",
      ],
      // EN: <div class="worked__math"><i>k</i> = mol dm<sup>−3</sup> s<sup>−1</sup> ÷ mol dm<sup>−3</sup> = <b>s<sup>−1</sup></b></div>
      solution: "<div class=\"worked__math\"><i>k</i> = mol dm<sup>−3</sup> s<sup>−1</sup> ÷ mol dm<sup>−3</sup> = <b>s<sup>−1</sup></b></div>",
      misconception: {
        // EN (option A): These are the units of rate itself, which is also the unit of k for a zero-order reaction.
        "0": "這是速率本身的單位，也是零級反應的 k 的單位。",
        // EN (option B): These are the units for a second-order reaction.
        "1": "這是二級反應的單位。",
        // EN (option D): This turns s<sup>−1</sup> upside down. Rate is per second, so k must contain s<sup>−1</sup>.
        "3": "這把 s<sup>−1</sup> 顛倒了。速率是每秒，所以 k 必須包含 s<sup>−1</sup>。",
      },
    },

    // ── r2-2h-q017 · mcq · foundation · AHL · Reactivity 2.2.11 · 1 mark
    "r2-2h-q017": {
      // EN: <p>Which change alters the value of the rate constant, <i>k</i>, for a reaction?</p>
      stem: "<p>哪一項改變會令反應的速率常數 <i>k</i> 的值改變？</p>",
      options: [
        // EN: Increasing the concentration of a reactant
        "增加某反應物的濃度",
        // EN: Using smaller volumes of the same solutions
        "使用較少體積的同樣溶液",
        // EN: Measuring the rate after a longer time
        "隔了較長時間才量度速率",
        // EN: Increasing the temperature
        "提高溫度",
      ],
      hints: [
        // EN: k is called a constant because it stays the same when concentrations change.
        "k 之所以稱為常數，是因為濃度改變時它保持不變。",
      ],
      // EN: <p><i>k</i> depends on temperature (and on the activation energy, so a catalyst changes it too). It does not depend on concentration. A higher temperature gives a larger <i>k</i>.</p>
      solution: "<p><i>k</i> 取決於溫度（也取決於活化能，所以催化劑也會改變它）。它不取決於濃度。溫度越高，<i>k</i> 越大。</p>",
      misconception: {
        // EN (option A): Concentration changes the rate, but k is the constant that links rate to concentration. It does not depend on concentration.
        "0": "濃度改變速率，但 k 是連繫速率與濃度的常數，不取決於濃度。",
        // EN (option B): The volume of solution used does not change the concentrations or the temperature, so k is unchanged.
        "1": "所用溶液的體積不會改變濃度或溫度，所以 k 不變。",
        // EN (option C): The rate falls as reactants are used up, but k stays the same at a fixed temperature.
        "2": "速率隨反應物被用掉而下降，但在固定溫度下 k 保持不變。",
      },
    },

    // ── r2-2h-q018 · numeric · exam · AHL · Reactivity 2.2.11 · 2 marks
    "r2-2h-q018": {
      // EN: <p>A reaction has the rate equation rate = <i>k</i>[A][B]. When [A] = 0.040 <span class="unit">mol dm-3</span> and [B] = 0.025 <span class="unit">mol dm-3</span>, the rate is 1.30 × 10<sup>−4</sup> <span class="unit">mol dm-3 s-1</span>.</p><p>Calculate the value of <i>k</i>, in <span class="unit">dm3 mol-1 s-1</span>.</p>
      stem: "<p>某反應的速率方程式是速率 = <i>k</i>[A][B]。當 [A] = 0.040 <span class=\"unit\">mol dm-3</span> 而 [B] = 0.025 <span class=\"unit\">mol dm-3</span> 時，速率是 1.30 × 10<sup>−4</sup> <span class=\"unit\">mol dm-3 s-1</span>。</p><p>計算 <i>k</i> 的值，以 <span class=\"unit\">dm3 mol-1 s-1</span> 表示。</p>",
      hints: [
        // EN: <i>k</i> = rate ÷ ([A][B]).
        "<i>k</i> = 速率 ÷ ([A][B])。",
        // EN: 0.040 × 0.025 = 1.0 × 10<sup>−3</sup>.
        "0.040 × 0.025 = 1.0 × 10<sup>−3</sup>。",
      ],
      // EN: <div class="worked__math"><i>k</i> = 1.30 × 10<sup>−4</sup> ÷ (0.040 × 0.025)</div><div class="worked__math"><i>k</i> = 1.30 × 10<sup>−4</sup> ÷ 1.0 × 10<sup>−3</sup> = <b>0.13 dm<sup>3</sup> mol<sup>−1</sup> s<sup>−1</sup></b></div>
      solution: "<div class=\"worked__math\"><i>k</i> = 1.30 × 10<sup>−4</sup> ÷ (0.040 × 0.025)</div><div class=\"worked__math\"><i>k</i> = 1.30 × 10<sup>−4</sup> ÷ 1.0 × 10<sup>−3</sup> = <b>0.13 dm<sup>3</sup> mol<sup>−1</sup> s<sup>−1</sup></b></div>",
    },

    // ── r2-2h-q019 · mcq · exam · AHL · Reactivity 2.2.11 · 1 mark
    "r2-2h-q019": {
      // EN: <p>The rate equation for a reaction is rate = <i>k</i>[NO]<sup>2</sup>[<span class="chem">O2</span>]. What are the units of <i>k</i>?</p>
      stem: "<p>某反應的速率方程式是速率 = <i>k</i>[NO]<sup>2</sup>[<span class=\"chem\">O2</span>]。<i>k</i> 的單位是甚麼？</p>",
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
        "總級數 = 2 + 1 = 3。",
        // EN: <i>k</i> = (mol dm<sup>−3</sup> s<sup>−1</sup>) ÷ (mol dm<sup>−3</sup>)<sup>3</sup>.
        "<i>k</i> = (mol dm<sup>−3</sup> s<sup>−1</sup>) ÷ (mol dm<sup>−3</sup>)<sup>3</sup>。",
      ],
      // EN: <div class="worked__math"><i>k</i> = mol dm<sup>−3</sup> s<sup>−1</sup> ÷ mol<sup>3</sup> dm<sup>−9</sup> = mol<sup>−2</sup> dm<sup>6</sup> s<sup>−1</sup></div><p>So the units are <strong>dm<sup>6</sup> mol<sup>−2</sup> s<sup>−1</sup></strong>.</p>
      solution: "<div class=\"worked__math\"><i>k</i> = mol dm<sup>−3</sup> s<sup>−1</sup> ÷ mol<sup>3</sup> dm<sup>−9</sup> = mol<sup>−2</sup> dm<sup>6</sup> s<sup>−1</sup></div><p>所以單位是 <strong>dm<sup>6</sup> mol<sup>−2</sup> s<sup>−1</sup></strong>。</p>",
      misconception: {
        // EN (option A): These are the units for second order overall. This reaction is 2 + 1 = 3rd order overall.
        "0": "這是總級數為二級的單位。這個反應的總級數是 2 + 1 = 3 級。",
        // EN (option B): This is upside down. Dividing by (mol dm<sup>−3</sup>)<sup>3</sup> gives mol<sup>−2</sup> and dm<sup>+6</sup>.
        "1": "這是顛倒了。除以 (mol dm<sup>−3</sup>)<sup>3</sup> 得出 mol<sup>−2</sup> 和 dm<sup>+6</sup>。",
        // EN (option D): These are the units for a reaction that is fourth order overall. This reaction is 2 + 1 = 3rd order: divide by (mol dm<sup>−3</sup>)<sup>3</sup>, not by the fourth power.
        "3": "這是總級數為四級的反應的單位。這個反應的總級數是 2 + 1 = 3 級：要除以 (mol dm<sup>−3</sup>)<sup>3</sup>，而不是四次方。",
      },
    },

    // ── r2-2h-q020 · short · exam · AHL · Reactivity 2.2.11 · 2 marks
    "r2-2h-q020": {
      // EN: <p>The decomposition of hydrogen iodide has the rate equation rate = <i>k</i>[HI]<sup>2</sup>. Deduce the units of <i>k</i>, showing your working. Time is in seconds.</p>
      stem: "<p>碘化氫分解的速率方程式是速率 = <i>k</i>[HI]<sup>2</sup>。推斷 <i>k</i> 的單位，並寫出你的推算過程。時間以秒計。</p>",
      hints: [
        // EN: Rearrange the rate equation for k first.
        "先把速率方程式整理成 k 的算式。",
        // EN: Cancel one mol dm<sup>−3</sup> from the top and the bottom.
        "把分子和分母各約去一個 mol dm<sup>−3</sup>。",
      ],
      // EN: <div class="worked__math"><i>k</i> = mol dm<sup>−3</sup> s<sup>−1</sup> ÷ (mol dm<sup>−3</sup>)<sup>2</sup></div><div class="worked__math">= mol<sup>−1</sup> dm<sup>3</sup> s<sup>−1</sup> = <b>dm<sup>3</sup> mol<sup>−1</sup> s<sup>−1</sup></b></div>
      solution: "<div class=\"worked__math\"><i>k</i> = mol dm<sup>−3</sup> s<sup>−1</sup> ÷ (mol dm<sup>−3</sup>)<sup>2</sup></div><div class=\"worked__math\">= mol<sup>−1</sup> dm<sup>3</sup> s<sup>−1</sup> = <b>dm<sup>3</sup> mol<sup>−1</sup> s<sup>−1</sup></b></div>",
      // EN: <p><i>k</i> = rate ÷ [HI]<sup>2</sup> = (mol dm<sup>−3</sup> s<sup>−1</sup>) ÷ (mol dm<sup>−3</sup>)<sup>2</sup> = mol<sup>−1</sup> dm<sup>3</sup> s<sup>−1</sup>, which is dm<sup>3</sup> mol<sup>−1</sup> s<sup>−1</sup>.</p>
      answer: "<p><i>k</i> = 速率 ÷ [HI]<sup>2</sup> = (mol dm<sup>−3</sup> s<sup>−1</sup>) ÷ (mol dm<sup>−3</sup>)<sup>2</sup> = mol<sup>−1</sup> dm<sup>3</sup> s<sup>−1</sup>，即 dm<sup>3</sup> mol<sup>−1</sup> s<sup>−1</sup>。</p>",
      markscheme: [
        // EN: Working: k = rate ÷ [HI]², with units (mol dm⁻³ s⁻¹) ÷ (mol dm⁻³)².
        "推算過程：k = 速率 ÷ [HI]²，單位為 (mol dm⁻³ s⁻¹) ÷ (mol dm⁻³)²。",
        // EN: dm³ mol⁻¹ s⁻¹ (accept mol⁻¹ dm³ s⁻¹).
        "dm³ mol⁻¹ s⁻¹（接受 mol⁻¹ dm³ s⁻¹）。",
      ],
    },

    // ── r2-2h-q021 · numeric · challenge · AHL · Reactivity 2.2.11 · 2 marks
    "r2-2h-q021": {
      // EN: <p>A reaction is first order in A and zero order in everything else. When [A] = 0.150 <span class="unit">mol dm-3</span>, the rate is 3.6 × 10<sup>−3</sup> <span class="unit">mol dm-3 min-1</span>.</p><p>Calculate <i>k</i> in <span class="unit">s-1</span>.</p>
      stem: "<p>某反應對 A 是一級，對其他所有物質是零級。當 [A] = 0.150 <span class=\"unit\">mol dm-3</span> 時，速率是 3.6 × 10<sup>−3</sup> <span class=\"unit\">mol dm-3 min-1</span>。</p><p>計算 <i>k</i>，以 <span class=\"unit\">s-1</span> 表示。</p>",
      hints: [
        // EN: First find <i>k</i> in <span class="unit">min-1</span>: <i>k</i> = rate ÷ [A].
        "先求以 <span class=\"unit\">min-1</span> 為單位的 <i>k</i>：<i>k</i> = 速率 ÷ [A]。",
        // EN: A rate “per minute” is 60 times bigger than the same rate “per second”, so divide by 60.
        "「每分鐘」的速率是同一個速率「每秒」的 60 倍，所以要除以 60。",
      ],
      // EN: <div class="worked__math"><i>k</i> = 3.6 × 10<sup>−3</sup> ÷ 0.150 = 0.024 min<sup>−1</sup></div><div class="worked__math"><i>k</i> = 0.024 ÷ 60 = <b>4.0 × 10<sup>−4</sup> s<sup>−1</sup></b></div><p>Multiplying by 60 instead of dividing is the usual slip. Something that happens 0.024 times per minute happens fewer times per second.</p>
      solution: "<div class=\"worked__math\"><i>k</i> = 3.6 × 10<sup>−3</sup> ÷ 0.150 = 0.024 min<sup>−1</sup></div><div class=\"worked__math\"><i>k</i> = 0.024 ÷ 60 = <b>4.0 × 10<sup>−4</sup> s<sup>−1</sup></b></div><p>常見的錯誤是乘以 60 而不是除以 60。每分鐘發生 0.024 次的事情，每秒發生的次數更少。</p>",
    },

    // ── r2-2h-q022 · multi · challenge · AHL · Reactivity 2.2.11 · 1 mark
    "r2-2h-q022": {
      // EN: <p>Which statements about rate constants are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>以下哪些關於速率常數的陳述正確？選出<strong>所有</strong>適用的答案。</p>",
      options: [
        // EN: For a zero-order reaction, <i>k</i> has the same units as the rate.
        "對零級反應，<i>k</i> 的單位與速率相同。",
        // EN: If the rate equation is rate = <i>k</i>[A], <i>k</i> is the rate when [A] = 1 <span class="unit">mol dm-3</span>.
        "如果速率方程式是速率 = <i>k</i>[A]，<i>k</i> 就是 [A] = 1 <span class=\"unit\">mol dm-3</span> 時的速率。",
        // EN: Doubling [A] in a first-order reaction doubles <i>k</i>.
        "在一級反應中，[A] 加倍會令 <i>k</i> 加倍。",
        // EN: The units of <i>k</i> tell you the overall order of the reaction.
        "<i>k</i> 的單位告訴你反應的總級數。",
        // EN: A reaction with a larger <i>k</i> is always faster, whatever its order.
        "<i>k</i> 較大的反應一定較快，不論它的級數是多少。",
      ],
      hints: [
        // EN: For zero order, rate = k.
        "對零級，速率 = k。",
        // EN: Each overall order gives a different set of units.
        "每個總級數都有不同的單位。",
      ],
      // EN: <p>Zero order: rate = <i>k</i>, so they share units. For rate = <i>k</i>[A], putting [A] = 1 gives rate = <i>k</i> numerically. The units of <i>k</i> (s<sup>−1</sup>, dm<sup>3</sup> mol<sup>−1</sup> s<sup>−1</sup> …) fix the overall order. <i>k</i> does not change with concentration, and rate constants of different orders cannot be compared.</p>
      solution: "<p>零級：速率 = <i>k</i>，所以兩者單位相同。對於速率 = <i>k</i>[A]，代入 [A] = 1，在數值上速率 = <i>k</i>。<i>k</i> 的單位（s<sup>−1</sup>、dm<sup>3</sup> mol<sup>−1</sup> s<sup>−1</sup> …）決定總級數。<i>k</i> 不隨濃度改變，而且不同級數的速率常數不能互相比較。</p>",
      misconception: {
        // EN (option C): Doubling [A] doubles the rate. k is unchanged; it changes only with temperature (or a catalyst).
        "2": "[A] 加倍令速率加倍。k 不變；它只隨溫度（或催化劑）而改變。",
        // EN (option E): Values of k for different orders have different units, so they cannot be compared directly. The rate also depends on the concentrations.
        "4": "不同級數的 k 值單位不同，所以不能直接比較。速率還取決於濃度。",
      },
    },

    // ── r2-2h-q023 · mcq · foundation · AHL · Reactivity 2.2.6 · 1 mark
    "r2-2h-q023": {
      // EN: <p>What is the rate-determining step of a reaction mechanism?</p>
      stem: "<p>反應機理的速率決定步驟是甚麼？</p>",
      options: [
        // EN: The first step of the mechanism
        "機理的第一步",
        // EN: The step with the most reacting particles
        "涉及最多反應粒子的一步",
        // EN: The slowest step of the mechanism
        "機理中最慢的一步",
        // EN: The step that releases the most energy
        "釋出最多能量的一步",
      ],
      hints: [
        // EN: The overall reaction cannot go faster than one of its steps.
        "整體反應不可能比它的其中一步更快。",
      ],
      // EN: <p>The rate-determining step is the <strong>slowest</strong> step. It limits the rate of the whole reaction, as the slowest checkout limits a queue.</p>
      solution: "<p>速率決定步驟是<strong>最慢</strong>的一步。它限制整個反應的速率，就像最慢的收銀櫃枱限制隊伍的速度一樣。</p>",
      misconception: {
        // EN (option A): The slow step is often the first step, but not always. Some mechanisms have a fast first step and a slow second step.
        "0": "慢步驟往往是第一步，但不一定。有些機理的第一步快，第二步慢。",
        // EN (option B): The number of particles is the molecularity. It does not decide which step is slowest.
        "1": "粒子的數目是分子數，它不決定哪一步最慢。",
        // EN (option D): Speed depends on the activation energy of a step, not on how much energy it releases.
        "3": "速度取決於一個步驟的活化能，而不是它釋出多少能量。",
      },
    },

    // ── r2-2h-q024 · mcq · foundation · AHL · Reactivity 2.2.6 · 1 mark
    "r2-2h-q024": {
      // EN: <p>A proposed mechanism for <span class="chem">2NO2Cl -> 2NO2 + Cl2</span> is:</p><ul><li>Step 1: <span class="chem">NO2Cl -> NO2 + Cl</span></li><li>Step 2: <span class="chem">NO2Cl + Cl -> NO2 + Cl2</span></li></ul><p>Which species is an intermediate?</p>
      stem: "<p>對於 <span class=\"chem\">2NO2Cl -> 2NO2 + Cl2</span>，所提出的機理是：</p><ul><li>步驟 1：<span class=\"chem\">NO2Cl -> NO2 + Cl</span></li><li>步驟 2：<span class=\"chem\">NO2Cl + Cl -> NO2 + Cl2</span></li></ul><p>哪一種物種是中間體？</p>",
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
        "中間體在一個步驟中生成，並在較後的步驟中用盡。",
        // EN: Which species is not in the overall equation?
        "哪一種物種不在總方程式中？",
      ],
      // EN: <p>A Cl atom is formed in step 1 and used in step 2, and Cl is not in the overall equation. So <strong>Cl</strong> is the intermediate.</p>
      solution: "<p>Cl 原子在步驟 1 生成，在步驟 2 用掉，而 Cl 不在總方程式中。所以 <strong>Cl</strong> 是中間體。</p>",
      misconception: {
        // EN (option B): NO<sub>2</sub>Cl is the reactant. It is in the overall equation.
        "1": "NO<sub>2</sub>Cl 是反應物，它在總方程式中。",
        // EN (option C): NO<sub>2</sub> is a product. It is formed in both steps and is not used up.
        "2": "NO<sub>2</sub> 是產物。它在兩個步驟中都有生成，沒有被用盡。",
        // EN (option D): Cl<sub>2</sub> is a product in the overall equation. An intermediate never appears in the overall equation.
        "3": "Cl<sub>2</sub> 是總方程式中的產物。中間體絕不會出現在總方程式中。",
      },
    },

    // ── r2-2h-q025 · multi · foundation · AHL · Reactivity 2.2.6 · 1 mark
    "r2-2h-q025": {
      // EN: <p>Which statements about an intermediate in a reaction mechanism are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>以下哪些關於反應機理中的中間體的陳述正確？選出<strong>所有</strong>適用的答案。</p>",
      options: [
        // EN: It is formed in one step and used up in a later step.
        "它在一個步驟中生成，並在較後的步驟中用盡。",
        // EN: It does not appear in the overall equation.
        "它不會出現在總方程式中。",
        // EN: It is found at a peak on the energy profile.
        "它位於能量曲線圖的峰頂。",
        // EN: It is used up in one step and formed again in a later step.
        "它在一個步驟中用盡，並在較後的步驟中再次生成。",
      ],
      hints: [
        // EN: Compare an intermediate with a catalyst: which one comes first, being made or being used?
        "把中間體與催化劑比較：哪一個先生成，哪一個先被用掉？",
      ],
      // EN: <p>An intermediate is made first and used later, so it is absent from the overall equation, and it sits in a trough on the energy profile. A species used first and regenerated later is a catalyst.</p>
      solution: "<p>中間體先生成，之後才被用掉，所以它不在總方程式中，並且位於能量曲線圖的谷中。先被用掉、之後再生成的物種是催化劑。</p>",
      misconception: {
        // EN (option C): A peak is a transition state. An intermediate sits in a trough between two peaks.
        "2": "峰是過渡態。中間體位於兩個峰之間的谷中。",
        // EN (option D): That describes a catalyst: used first, then regenerated.
        "3": "那是催化劑的描述：先被用掉，然後再生成。",
      },
    },

    // ── r2-2h-q026 · mcq · exam · AHL · Reactivity 2.2.6 · 1 mark
    "r2-2h-q026": {
      // EN: <p>For <span class="chem">2NO2Cl -> 2NO2 + Cl2</span>, the experimental rate equation is rate = <i>k</i>[<span class="chem">NO2Cl</span>]. Which mechanism is consistent with this?</p>
      stem: "<p>對於 <span class=\"chem\">2NO2Cl -> 2NO2 + Cl2</span>，實驗得出的速率方程式是速率 = <i>k</i>[<span class=\"chem\">NO2Cl</span>]。哪一個機理與此相符？</p>",
      options: [
        // EN: Step 1 (slow): <span class="chem">NO2Cl -> NO2 + Cl</span>; Step 2 (fast): <span class="chem">NO2Cl + Cl -> NO2 + Cl2</span>
        "步驟 1（慢）：<span class=\"chem\">NO2Cl -> NO2 + Cl</span>；步驟 2（快）：<span class=\"chem\">NO2Cl + Cl -> NO2 + Cl2</span>",
        // EN: Step 1 (slow): <span class="chem">NO2Cl + NO2Cl -> 2NO2 + Cl2</span>
        "步驟 1（慢）：<span class=\"chem\">NO2Cl + NO2Cl -> 2NO2 + Cl2</span>",
        // EN: Step 1 (fast): <span class="chem">NO2Cl -> NO2 + Cl</span>; Step 2 (slow): <span class="chem">NO2Cl + Cl -> NO2 + Cl2</span>
        "步驟 1（快）：<span class=\"chem\">NO2Cl -> NO2 + Cl</span>；步驟 2（慢）：<span class=\"chem\">NO2Cl + Cl -> NO2 + Cl2</span>",
        // EN: Step 1 (fast): <span class="chem">NO2Cl -> NO2 + Cl</span> (twice); Step 2 (slow): <span class="chem">Cl + Cl -> Cl2</span>
        "步驟 1（快）：<span class=\"chem\">NO2Cl -> NO2 + Cl</span>（兩次）；步驟 2（慢）：<span class=\"chem\">Cl + Cl -> Cl2</span>",
      ],
      hints: [
        // EN: Test 1: do the steps add up to the overall equation?
        "檢驗 1：各步驟加起來是否等於總方程式？",
        // EN: Test 2: the rate equation contains the reactants of the slow step and of any step before it.
        "檢驗 2：速率方程式包含慢步驟及其之前任何步驟的反應物。",
      ],
      // EN: <p>For the mechanism with a slow first step, the steps add to 2NO<sub>2</sub>Cl → 2NO<sub>2</sub> + Cl<sub>2</sub>, and the slow step has one NO<sub>2</sub>Cl only, giving rate = <i>k</i>[NO<sub>2</sub>Cl]. Both tests are passed.</p>
      solution: "<p>對於第一步為慢步驟的機理，各步驟加起來是 2NO<sub>2</sub>Cl → 2NO<sub>2</sub> + Cl<sub>2</sub>，而慢步驟只有一個 NO<sub>2</sub>Cl，得出速率 = <i>k</i>[NO<sub>2</sub>Cl]。兩項檢驗都通過。</p>",
      misconception: {
        // EN (option B): This single bimolecular step would give rate = k[NO<sub>2</sub>Cl]<sup>2</sup>, second order, not first.
        "1": "這個單一的雙分子步驟會得出速率 = k[NO<sub>2</sub>Cl]<sup>2</sup>，是二級，不是一級。",
        // EN (option C): With step 2 slow, the RDS contains NO<sub>2</sub>Cl and the intermediate Cl (made from NO<sub>2</sub>Cl), so the rate equation would be second order in NO<sub>2</sub>Cl.
        "2": "步驟 2 為慢步驟時，RDS 包含 NO<sub>2</sub>Cl 和中間體 Cl（由 NO<sub>2</sub>Cl 生成），所以速率方程式會是對 NO<sub>2</sub>Cl 的二級。",
        // EN (option D): The steps do add up, but the slow step uses two Cl atoms, and each one was made from one NO<sub>2</sub>Cl in a fast step before it. This predicts rate = k[NO<sub>2</sub>Cl]<sup>2</sup>.
        "3": "各步驟的確加起來相符，但慢步驟用到兩個 Cl 原子，而每個 Cl 原子都是在它之前的快步驟中由一個 NO<sub>2</sub>Cl 生成的。這預測速率 = k[NO<sub>2</sub>Cl]<sup>2</sup>。",
      },
    },

    // ── r2-2h-q027 · mcq · exam · AHL · Reactivity 2.2.6 · 1 mark
    "r2-2h-q027": {
      // EN: <p>In the upper atmosphere, chlorine atoms take part in this two-step mechanism:</p><ul><li>Step 1: <span class="chem">Cl + O3 -> ClO + O2</span></li><li>Step 2: <span class="chem">ClO + O -> Cl + O2</span></li></ul><p>Which row is correct?</p>
      stem: "<p>在高空大氣中，氯原子參與以下兩步機理：</p><ul><li>步驟 1：<span class=\"chem\">Cl + O3 -> ClO + O2</span></li><li>步驟 2：<span class=\"chem\">ClO + O -> Cl + O2</span></li></ul><p>哪一行是正確的？</p>",
      options: [
        // EN: Catalyst: <span class="chem">ClO</span>. Intermediate: <span class="chem">Cl</span>
        "催化劑：<span class=\"chem\">ClO</span>。中間體：<span class=\"chem\">Cl</span>",
        // EN: Catalyst: <span class="chem">O2</span>. Intermediate: <span class="chem">ClO</span>
        "催化劑：<span class=\"chem\">O2</span>。中間體：<span class=\"chem\">ClO</span>",
        // EN: Catalyst: <span class="chem">Cl</span>. Intermediate: <span class="chem">ClO</span>
        "催化劑：<span class=\"chem\">Cl</span>。中間體：<span class=\"chem\">ClO</span>",
        // EN: Catalyst: <span class="chem">Cl</span>. Intermediate: <span class="chem">O2</span>
        "催化劑：<span class=\"chem\">Cl</span>。中間體：<span class=\"chem\">O2</span>",
      ],
      hints: [
        // EN: Add the steps to get the overall equation first. Then look for what cancels.
        "先把各步驟相加得出總方程式，然後找出甚麼被抵銷。",
        // EN: Which cancelling species is used before it is made, and which is made before it is used?
        "在被抵銷的物種中，哪一種先被用掉才生成，哪一種先生成才被用掉？",
      ],
      // EN: <p>Overall: <span class="chem">O3 + O -> 2O2</span>. Cl is used in step 1 and regenerated in step 2: catalyst. ClO is formed in step 1 and used in step 2: intermediate.</p>
      solution: "<p>總方程式：<span class=\"chem\">O3 + O -> 2O2</span>。Cl 在步驟 1 用掉，在步驟 2 再生：催化劑。ClO 在步驟 1 生成，在步驟 2 用掉：中間體。</p>",
      misconception: {
        // EN (option A): Swapped. ClO is made first and then used: an intermediate. Cl is used first and then made again: a catalyst.
        "0": "弄反了。ClO 先生成，然後被用掉：中間體。Cl 先被用掉，然後再生成：催化劑。",
        // EN (option B): O<sub>2</sub> is formed in both steps and never used. It is a product of the overall reaction O<sub>3</sub> + O → 2O<sub>2</sub>.
        "1": "O<sub>2</sub> 在兩個步驟中都有生成，從不被用掉。它是總反應 O<sub>3</sub> + O → 2O<sub>2</sub> 的產物。",
        // EN (option D): O<sub>2</sub> is a product, not an intermediate: it is not used up in a later step.
        "3": "O<sub>2</sub> 是產物，不是中間體：它不會在較後的步驟中被用盡。",
      },
    },

    // ── r2-2h-q028 · short · exam · AHL · Reactivity 2.2.6 · 3 marks
    "r2-2h-q028": {
      // EN: <p>For <span class="chem">2NO + O2 -> 2NO2</span>, the experimental rate equation is rate = <i>k</i>[NO]<sup>2</sup>[<span class="chem">O2</span>]. A proposed mechanism is:</p><ul><li>Step 1 (fast): <span class="chem">NO + NO -> N2O2</span></li><li>Step 2 (slow): <span class="chem">N2O2 + O2 -> 2NO2</span></li></ul><p>Evaluate whether this mechanism is consistent with the data.</p>
      stem: "<p>對於 <span class=\"chem\">2NO + O2 -> 2NO2</span>，實驗得出的速率方程式是速率 = <i>k</i>[NO]<sup>2</sup>[<span class=\"chem\">O2</span>]。所提出的機理是：</p><ul><li>步驟 1（快）：<span class=\"chem\">NO + NO -> N2O2</span></li><li>步驟 2（慢）：<span class=\"chem\">N2O2 + O2 -> 2NO2</span></li></ul><p>評價這個機理是否與數據相符。</p>",
      hints: [
        // EN: Check the two tests: stoichiometry, then kinetics.
        "檢查兩項檢驗：先是化學計量，然後是動力學。",
        // EN: The slow step contains an intermediate. Replace it with the species that formed it.
        "慢步驟包含一個中間體。用生成它的物種來代替它。",
      ],
      // EN: <p>Stoichiometry: NO + NO + N<sub>2</sub>O<sub>2</sub> + O<sub>2</sub> → N<sub>2</sub>O<sub>2</sub> + 2NO<sub>2</sub>, which simplifies to the overall equation.</p><p>Kinetics: the RDS has N<sub>2</sub>O<sub>2</sub> + O<sub>2</sub>. N<sub>2</sub>O<sub>2</sub> comes from 2NO, so the rate depends on [NO]<sup>2</sup>[O<sub>2</sub>]. This matches the data.</p><p data-i18n="both">Exam tip: “consistent with” or “supports” earns the mark; “proves” does not.</p>
      solution: "<p>化學計量：NO + NO + N<sub>2</sub>O<sub>2</sub> + O<sub>2</sub> → N<sub>2</sub>O<sub>2</sub> + 2NO<sub>2</sub>，化簡後得出總方程式。</p><p>動力學：RDS 有 N<sub>2</sub>O<sub>2</sub> + O<sub>2</sub>。N<sub>2</sub>O<sub>2</sub> 來自 2NO，所以速率取決於 [NO]<sup>2</sup>[O<sub>2</sub>]。這與數據相符。</p><p data-i18n=\"both\">Exam tip: “consistent with” or “supports” earns the mark; “proves” does not.</p>",
      // EN: <p>The steps add up to 2NO + O<sub>2</sub> → 2NO<sub>2</sub> (N<sub>2</sub>O<sub>2</sub> cancels). The slow step involves N<sub>2</sub>O<sub>2</sub> and O<sub>2</sub>; N<sub>2</sub>O<sub>2</sub> is an intermediate made from two NO in the fast step before it, so the predicted rate equation is rate = k[NO]<sup>2</sup>[O<sub>2</sub>], which matches. The mechanism is consistent with the data, so it is possible, but this does not prove it is correct.</p>
      answer: "<p>各步驟加起來等於 2NO + O<sub>2</sub> → 2NO<sub>2</sub>（N<sub>2</sub>O<sub>2</sub> 被抵銷）。慢步驟涉及 N<sub>2</sub>O<sub>2</sub> 和 O<sub>2</sub>；N<sub>2</sub>O<sub>2</sub> 是中間體，由它之前的快步驟中的兩個 NO 生成，所以預測的速率方程式是速率 = k[NO]<sup>2</sup>[O<sub>2</sub>]，與實驗相符。這個機理與數據相符，所以是可能的，但這並不證明它正確。</p>",
      markscheme: [
        // EN: Steps add up to the overall equation (N₂O₂ cancels / is an intermediate).
        "各步驟加起來等於總方程式（N₂O₂ 被抵銷 / 是中間體）。",
        // EN: Slow step involves N₂O₂ and O₂, and N₂O₂ comes from 2NO, so predicted rate = k[NO]²[O₂], matching the experimental rate equation.
        "慢步驟涉及 N₂O₂ 和 O₂，而 N₂O₂ 來自 2NO，所以預測的速率 = k[NO]²[O₂]，與實驗得出的速率方程式相符。",
        // EN: Conclusion: consistent / a possible mechanism (but not proved; another mechanism might also fit).
        "結論：相符 / 是一個可能的機理（但沒有被證明；另一個機理也可能符合）。",
      ],
    },

    // ── r2-2h-q029 · mcq · challenge · AHL · Reactivity 2.2.6 · 1 mark
    "r2-2h-q029": {
      // EN: <p>The reaction A + 2B → AB<sub>2</sub> has this mechanism:</p><ul><li>Step 1 (fast): A + B → AB</li><li>Step 2 (slow): AB + B → AB<sub>2</sub></li></ul><p>What rate equation does this mechanism predict?</p>
      stem: "<p>反應 A + 2B → AB<sub>2</sub> 的機理如下：</p><ul><li>步驟 1（快）：A + B → AB</li><li>步驟 2（慢）：AB + B → AB<sub>2</sub></li></ul><p>這個機理預測的速率方程式是甚麼？</p>",
      options: [
        // EN: rate = <i>k</i>[AB][B]
        "速率 = <i>k</i>[AB][B]",
        // EN: rate = <i>k</i>[A][B]
        "速率 = <i>k</i>[A][B]",
        // EN: rate = <i>k</i>[A][B]<sup>2</sup>
        "速率 = <i>k</i>[A][B]<sup>2</sup>",
        // EN: rate = <i>k</i>[A]<sup>2</sup>[B]
        "速率 = <i>k</i>[A]<sup>2</sup>[B]",
      ],
      hints: [
        // EN: The rate equation includes the reactants in the slow step and in any step before it.
        "速率方程式包含慢步驟及其之前任何步驟中的反應物。",
        // EN: Replace the intermediate AB by the species that formed it.
        "用生成中間體 AB 的物種來代替它。",
      ],
      // EN: <p>The slow step needs AB and B. AB comes from A + B in the fast first step. In total, one A and two B are involved up to and including the slow step, so rate = <i>k</i>[A][B]<sup>2</sup>.</p>
      solution: "<p>慢步驟需要 AB 和 B。AB 來自快的第一步中的 A + B。直至並包括慢步驟為止，合共涉及一個 A 和兩個 B，所以速率 = <i>k</i>[A][B]<sup>2</sup>。</p>",
      misconception: {
        // EN (option A): AB is an intermediate. An intermediate cannot appear in the final rate equation: replace it with A and B, which formed it.
        "0": "AB 是中間體。中間體不可以出現在最後的速率方程式中：要用生成它的 A 和 B 來代替。",
        // EN (option B): This is the rate equation of step 1. Step 1 is fast, so it is not rate-determining on its own.
        "1": "這是步驟 1 的速率方程式。步驟 1 是快步驟，所以它本身不是速率決定步驟。",
        // EN (option D): Count again: step 1 uses one A and one B, and step 2 uses one more B. That is one A and two B.
        "3": "再數一次：步驟 1 用了一個 A 和一個 B，步驟 2 再用多一個 B。即一個 A 和兩個 B。",
      },
    },

    // ── r2-2h-q030 · multi · challenge · AHL · Reactivity 2.2.6 · 1 mark
    "r2-2h-q030": {
      // EN: <p>The reaction 2P + Q → P<sub>2</sub>Q has the experimental rate equation rate = <i>k</i>[P]<sup>2</sup>. Which proposed mechanisms are consistent with this? Select <strong>all</strong> that apply.</p>
      stem: "<p>反應 2P + Q → P<sub>2</sub>Q 實驗得出的速率方程式是速率 = <i>k</i>[P]<sup>2</sup>。哪些所提出的機理與此相符？選出<strong>所有</strong>適用的答案。</p>",
      options: [
        // EN: Step 1 (slow): P + P → P<sub>2</sub>. Step 2 (fast): P<sub>2</sub> + Q → P<sub>2</sub>Q.
        "步驟 1（慢）：P + P → P<sub>2</sub>。步驟 2（快）：P<sub>2</sub> + Q → P<sub>2</sub>Q。",
        // EN: Step 1 (slow): P + Q → PQ. Step 2 (fast): PQ + P → P<sub>2</sub>Q.
        "步驟 1（慢）：P + Q → PQ。步驟 2（快）：PQ + P → P<sub>2</sub>Q。",
        // EN: Step 1 (fast): P + P → P<sub>2</sub>. Step 2 (slow): P<sub>2</sub> + Q → P<sub>2</sub>Q.
        "步驟 1（快）：P + P → P<sub>2</sub>。步驟 2（慢）：P<sub>2</sub> + Q → P<sub>2</sub>Q。",
        // EN: Step 1 (slow): 2P + Q → P<sub>2</sub>Q.
        "步驟 1（慢）：2P + Q → P<sub>2</sub>Q。",
        // EN: Step 1 (fast): P + P → P<sub>2</sub>. Step 2 (slow): P<sub>2</sub> → P<sub>2</sub>*. Step 3 (fast): P<sub>2</sub>* + Q → P<sub>2</sub>Q.
        "步驟 1（快）：P + P → P<sub>2</sub>。步驟 2（慢）：P<sub>2</sub> → P<sub>2</sub>*。步驟 3（快）：P<sub>2</sub>* + Q → P<sub>2</sub>Q。",
      ],
      hints: [
        // EN: Q must react only after the slow step.
        "Q 必須只在慢步驟之後才反應。",
        // EN: Two P particles must be involved in or before the slow step.
        "兩個 P 粒子必須參與慢步驟或在它之前的步驟。",
      ],
      // EN: <p>The mechanism with slow P + P: Q reacts later, so rate = <i>k</i>[P]<sup>2</sup>. The three-step mechanism: the slow step uses P<sub>2</sub>, which came from 2P in a fast step before it, and Q reacts only after it: rate = <i>k</i>[P]<sup>2</sup>. Both also add up to the overall equation. The other three put Q in or before the slow step.</p>
      solution: "<p>慢步驟為 P + P 的機理：Q 較後才反應，所以速率 = <i>k</i>[P]<sup>2</sup>。三步機理：慢步驟用到的 P<sub>2</sub>，是在它之前的快步驟中由 2P 生成的，Q 只在它之後才反應：速率 = <i>k</i>[P]<sup>2</sup>。兩者的各步驟也都加起來等於總方程式。其餘三個機理都把 Q 放在慢步驟之中或之前。</p>",
      misconception: {
        // EN (option B): The slow step contains Q, so this predicts rate = k[P][Q].
        "1": "慢步驟含有 Q，所以這預測速率 = k[P][Q]。",
        // EN (option C): Q is in the slow step, so it would appear in the rate equation: rate = k[P]<sup>2</sup>[Q].
        "2": "Q 在慢步驟中，所以它會出現在速率方程式中：速率 = k[P]<sup>2</sup>[Q]。",
        // EN (option D): One termolecular step would give rate = k[P]<sup>2</sup>[Q].
        "3": "單一的三分子步驟會得出速率 = k[P]<sup>2</sup>[Q]。",
      },
    },

    // ── r2-2h-q031 · mcq · foundation · AHL · Reactivity 2.2.7 · 1 mark
    "r2-2h-q031": {
      // EN: <p>On the energy profile of a multistep reaction, where are the intermediates?</p>
      stem: "<p>在多步反應的能量曲線圖上，中間體位於哪裏？</p>",
      options: [
        // EN: In the troughs between the peaks
        "在各個峰之間的谷中",
        // EN: At the peaks
        "在峰頂",
        // EN: At the level of the reactants
        "在反應物的能量水平",
        // EN: At the level of the products
        "在產物的能量水平",
      ],
      hints: [
        // EN: An intermediate is a real species that exists for a short time between two steps.
        "中間體是真實存在的物種，在兩個步驟之間存在一段短暫的時間。",
      ],
      // EN: <p>Each intermediate sits in a <strong>trough</strong>, between the transition state of the step that makes it and the transition state of the step that uses it.</p>
      solution: "<p>每個中間體都位於<strong>谷</strong>中，介乎生成它的步驟的過渡態和用掉它的步驟的過渡態之間。</p>",
      misconception: {
        // EN (option B): The peaks are transition states: unstable arrangements with bonds partly broken and partly made.
        "1": "峰是過渡態：鍵部分斷裂、部分形成的不穩定排列。",
        // EN (option C): The reactants are on the left. An intermediate forms only after the first step.
        "2": "反應物在左邊。中間體要到第一步之後才會生成。",
        // EN (option D): The products are on the right, after the last step.
        "3": "產物在右邊，在最後一步之後。",
      },
    },

    // ── r2-2h-q032 · order · foundation · AHL · Reactivity 2.2.7 · 1 mark
    "r2-2h-q032": {
      // EN: <p>A reaction happens in two steps. Put these points on its energy profile in order along the reaction coordinate, from left to right.</p>
      stem: "<p>某反應分兩步進行。把以下各點按它們在能量曲線圖上沿反應坐標由左至右的次序排列。</p>",
      options: [
        // EN: Reactants
        "反應物",
        // EN: First transition state
        "第一個過渡態",
        // EN: Intermediate
        "中間體",
        // EN: Second transition state
        "第二個過渡態",
        // EN: Products
        "產物",
      ],
      hints: [
        // EN: Each step goes up to a transition state and down again.
        "每一步都會上升到一個過渡態，然後再下降。",
        // EN: The intermediate is between the two steps.
        "中間體在兩個步驟之間。",
      ],
      // EN: <p>Reactants → first transition state (peak) → intermediate (trough) → second transition state (peak) → products.</p>
      solution: "<p>反應物 → 第一個過渡態（峰）→ 中間體（谷）→ 第二個過渡態（峰）→ 產物。</p>",
    },

    // ── r2-2h-q033 · numeric · exam · AHL · Reactivity 2.2.7 · 2 marks
    "r2-2h-q033": {
      // EN: <p>The energy profile of a two-step reaction has these levels, relative to the reactants at 0 <span class="unit">kJ mol-1</span>: first peak +50, trough +20, second peak +75, products −30.</p><p>Deduce the activation energy of the rate-determining step, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>某兩步反應的能量曲線圖，以反應物為 0 <span class=\"unit\">kJ mol-1</span>，各能量水平如下：第一個峰 +50，谷 +20，第二個峰 +75，產物 −30。</p><p>推斷速率決定步驟的活化能，以 <span class=\"unit\">kJ mol-1</span> 表示。</p>",
      hints: [
        // EN: Measure each barrier from the level where that step starts.
        "每個能壘都由該步驟開始時的能量水平量起。",
        // EN: Step 2 starts at the trough, not at the reactants.
        "步驟 2 由谷開始，而不是由反應物開始。",
      ],
      // EN: <div class="worked__math">E<sub>a</sub>(1) = 50 − 0 = 50 kJ mol<sup>−1</sup></div><div class="worked__math">E<sub>a</sub>(2) = 75 − 20 = 55 kJ mol<sup>−1</sup></div><p>Step 2 has the larger barrier, so it is rate-determining: E<sub>a</sub> = <b>55 kJ mol<sup>−1</sup></b>. The answer 75 measures step 2 from the reactants, which is a common slip.</p>
      solution: "<div class=\"worked__math\">E<sub>a</sub>(1) = 50 − 0 = 50 kJ mol<sup>−1</sup></div><div class=\"worked__math\">E<sub>a</sub>(2) = 75 − 20 = 55 kJ mol<sup>−1</sup></div><p>步驟 2 的能壘較大，所以它是速率決定步驟：E<sub>a</sub> = <b>55 kJ mol<sup>−1</sup></b>。答案 75 是把步驟 2 由反應物量起，這是常見的錯誤。</p>",
    },

    // ── r2-2h-q034 · mcq · exam · AHL · Reactivity 2.2.7 · 1 mark
    "r2-2h-q034": {
      // EN: <p>An energy profile has three peaks between the reactants and the products. Which statement is correct?</p>
      stem: "<p>某能量曲線圖在反應物和產物之間有三個峰。以下哪項陳述正確？</p>",
      options: [
        // EN: The reaction has three steps and three intermediates.
        "反應有三個步驟和三個中間體。",
        // EN: The reaction has two steps and three transition states.
        "反應有兩個步驟和三個過渡態。",
        // EN: The reaction has three intermediates and two transition states.
        "反應有三個中間體和兩個過渡態。",
        // EN: The reaction has three steps and two intermediates.
        "反應有三個步驟和兩個中間體。",
      ],
      hints: [
        // EN: One step = one hump = one transition state.
        "一個步驟 = 一個山峰 = 一個過渡態。",
      ],
      // EN: <p>Three peaks → three transition states → three elementary steps. There are two troughs between three peaks, so two intermediates.</p>
      solution: "<p>三個峰 → 三個過渡態 → 三個基元步驟。三個峰之間有兩個谷，所以有兩個中間體。</p>",
      misconception: {
        // EN (option A): Intermediates are in the troughs between peaks. Three peaks have only two troughs between them.
        "0": "中間體在峰與峰之間的谷中。三個峰之間只有兩個谷。",
        // EN (option B): Each peak is the transition state of one step, so three peaks means three steps.
        "1": "每個峰是一個步驟的過渡態，所以三個峰表示三個步驟。",
        // EN (option C): Swapped. The peaks are the transition states (three), and the troughs between them are intermediates (two).
        "2": "弄反了。峰是過渡態（三個），峰之間的谷是中間體（兩個）。",
      },
    },

    // ── r2-2h-q035 · short · challenge · AHL · Reactivity 2.2.7 · 3 marks
    "r2-2h-q035": {
      // EN: <p>A reaction happens in two steps. Step 1 is slow and step 2 is fast. The overall reaction is exothermic.</p><p>Describe the energy profile you would sketch for this reaction. Include what you would label.</p>
      stem: "<p>某反應分兩步進行。步驟 1 是慢步驟，步驟 2 是快步驟。整體反應是放熱的。</p><p>描述你會為這個反應繪畫的能量曲線圖，包括你會標示甚麼。</p>",
      hints: [
        // EN: Each step has its own hump. Which hump must be bigger?
        "每個步驟都有自己的山峰。哪一個山峰必須較大？",
        // EN: Exothermic: where are the products compared with the reactants?
        "放熱：產物與反應物比較，位置在哪裏？",
      ],
      // EN: <p>Slow step = large barrier, fast step = small barrier, so the first hump is the larger one. The intermediate is the trough between the humps. Exothermic means the products finish lower than the reactants, and ΔH is drawn from the reactant level to the product level.</p>
      solution: "<p>慢步驟 = 能壘大，快步驟 = 能壘小，所以第一個山峰較大。中間體是兩個山峰之間的谷。放熱表示產物最終的位置比反應物低，ΔH 由反應物的水平畫到產物的水平。</p>",
      // EN: <p>Axes: potential energy (or enthalpy) against reaction coordinate. Two humps. The first hump (step 1) is the larger barrier and reaches the higher peak; it is followed by a trough (the intermediate) and a smaller second hump (step 2). The products end below the reactants. Label: the two transition states at the peaks, the intermediate in the trough, E<sub>a</sub> of the rate-determining step from the reactants to the first peak, and ΔH from reactants down to products.</p>
      answer: "<p>坐標軸：勢能（或焓）對反應坐標。兩個山峰。第一個山峰（步驟 1）的能壘較大，峰頂較高；接着是一個谷（中間體），然後是較小的第二個山峰（步驟 2）。產物最終比反應物低。標示：兩個峰頂的過渡態、谷中的中間體、由反應物到第一個峰的速率決定步驟的 E<sub>a</sub>，以及由反應物向下到產物的 ΔH。</p>",
      markscheme: [
        // EN: Two humps with a trough between them, the trough labelled intermediate and the peaks labelled transition states.
        "兩個山峰，中間有一個谷，谷標示為中間體，峰標示為過渡態。",
        // EN: First barrier larger than the second (step 1 is slow / rate-determining), with Ea for step 1 shown from the reactant level to the first peak.
        "第一個能壘大於第二個（步驟 1 是慢 / 速率決定步驟），並且顯示步驟 1 的 Ea 由反應物的水平量到第一個峰。",
        // EN: Products below reactants, with ΔH (negative) shown from reactants to products; axes labelled.
        "產物低於反應物，並顯示由反應物到產物的 ΔH（負值）；坐標軸有標示。",
      ],
    },

    // ── r2-2h-q036 · mcq · foundation · AHL · Reactivity 2.2.8 · 1 mark
    "r2-2h-q036": {
      // EN: <p>What is the molecularity of the elementary step <span class="chem">NO2 + NO2 -> NO3 + NO</span>?</p>
      stem: "<p>基元步驟 <span class=\"chem\">NO2 + NO2 -> NO3 + NO</span> 的分子數是多少？</p>",
      options: [
        // EN: unimolecular
        "單分子",
        // EN: bimolecular
        "雙分子",
        // EN: termolecular
        "三分子",
        // EN: It cannot be known without experiments.
        "沒有實驗就不能得知。",
      ],
      hints: [
        // EN: Count the particles on the left of the arrow.
        "數一數箭頭左邊的粒子。",
      ],
      // EN: <p>Two particles collide in this step, so it is <strong>bimolecular</strong>.</p>
      solution: "<p>這一步有兩個粒子碰撞，所以它是<strong>雙分子</strong>的。</p>",
      misconception: {
        // EN (option A): Unimolecular means one reacting particle. Here two NO<sub>2</sub> molecules collide.
        "0": "單分子表示只有一個反應粒子。這裏是兩個 NO<sub>2</sub> 分子碰撞。",
        // EN (option C): Count the reacting particles only, on the left-hand side: there are two.
        "2": "只數左邊的反應粒子：有兩個。",
        // EN (option D): Molecularity is read from the equation of an elementary step. It is the order of the overall reaction that needs experiments.
        "3": "分子數由基元步驟的方程式讀出。需要實驗的是整個反應的級數。",
      },
    },

    // ── r2-2h-q037 · mcq · foundation · AHL · Reactivity 2.2.8 · 1 mark
    "r2-2h-q037": {
      // EN: <p>Why are termolecular steps rare in reaction mechanisms?</p>
      stem: "<p>為甚麼三分子步驟在反應機理中很罕見？</p>",
      options: [
        // EN: Three particles cannot all have energy greater than E<sub>a</sub>.
        "三個粒子不可能全都具有大於 E<sub>a</sub> 的能量。",
        // EN: Termolecular steps are always endothermic.
        "三分子步驟必定是吸熱的。",
        // EN: The rate equation of a termolecular step would be third order, which is not allowed.
        "三分子步驟的速率方程式會是三級，這是不容許的。",
        // EN: A collision of three particles at the same moment, with enough energy and the right orientation, is very unlikely.
        "三個粒子在同一刻碰撞，而且具備足夠的能量和正確的取向，可能性極低。",
      ],
      hints: [
        // EN: Think about the chance of three particles arriving at the same point at the same instant.
        "想一想三個粒子在同一瞬間到達同一點的機會。",
      ],
      // EN: <p>Three particles must collide simultaneously, with enough energy and with the correct orientation. That is far less likely than a collision between two particles, so termolecular steps are rare.</p>
      solution: "<p>三個粒子必須同時碰撞，具備足夠的能量，而且取向正確。這遠比兩個粒子之間的碰撞不可能，所以三分子步驟很罕見。</p>",
      misconception: {
        // EN (option A): The energy is shared in the collision. The problem is getting three particles to meet at once in the right way.
        "0": "能量是在碰撞中分擔的。困難在於使三個粒子以正確的方式同時相遇。",
        // EN (option B): The number of particles does not decide whether a step is exothermic or endothermic.
        "1": "粒子的數目不決定步驟是放熱還是吸熱。",
        // EN (option C): A third-order overall rate equation is possible, for example rate = k[NO]<sup>2</sup>[O<sub>2</sub>].
        "2": "總級數為三級的速率方程式是可能的，例如速率 = k[NO]<sup>2</sup>[O<sub>2</sub>]。",
      },
    },

    // ── r2-2h-q038 · multi · exam · AHL · Reactivity 2.2.8 · 1 mark
    "r2-2h-q038": {
      // EN: <p>Which statements about molecularity and order are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>以下哪些關於分子數和級數的陳述正確？選出<strong>所有</strong>適用的答案。</p>",
      options: [
        // EN: Molecularity describes one elementary step; order describes the experimental rate equation.
        "分子數描述一個基元步驟；級數描述實驗得出的速率方程式。",
        // EN: For an elementary step, the rate equation can be written from the equation of that step.
        "對基元步驟，可以由該步驟的方程式寫出速率方程式。",
        // EN: The overall order of a reaction is always equal to the molecularity of its first step.
        "反應的總級數永遠等於其第一步的分子數。",
        // EN: Molecularity can be 0.
        "分子數可以是 0。",
        // EN: A unimolecular step involves a single particle breaking apart or rearranging.
        "單分子步驟涉及單一粒子的分裂或重新排列。",
      ],
      hints: [
        // EN: An order comes from measurement; a molecularity comes from a proposed step.
        "級數來自量度；分子數來自所提出的步驟。",
      ],
      // EN: <p>Molecularity counts the particles in one elementary step (1, 2 or 3) and only for that step can you write the rate equation from its equation. Order is found by experiment for the whole reaction; it equals the molecularity of the first step only when that step is rate-determining.</p>
      solution: "<p>分子數計算的是一個基元步驟中的粒子數目（1、2 或 3），而且只有對那一步才可以由它的方程式寫出速率方程式。級數是對整個反應由實驗求得的；只有當第一步是速率決定步驟時，它才等於第一步的分子數。</p>",
      misconception: {
        // EN (option C): Not if a later step is rate-determining, or if fast steps come before the slow step.
        "2": "如果較後的步驟是速率決定步驟，或者快步驟在慢步驟之前，就不是這樣。",
        // EN (option D): At least one particle must take part in a step, so molecularity is 1, 2 or 3. An order, on the other hand, can be 0.
        "3": "一個步驟至少要有一個粒子參與，所以分子數是 1、2 或 3。而級數則可以是 0。",
      },
    },

    // ── r2-2h-q039 · mcq · exam · AHL · Reactivity 2.2.8 · 1 mark
    "r2-2h-q039": {
      // EN: <p>Assume that <span class="chem">2NO + Cl2 -> 2NOCl</span> happens in a single elementary step. Which row is correct for this step?</p>
      stem: "<p>假設 <span class=\"chem\">2NO + Cl2 -> 2NOCl</span> 在單一基元步驟中發生。對這一步，哪一行是正確的？</p>",
      options: [
        // EN: bimolecular; rate = <i>k</i>[NO][<span class="chem">Cl2</span>]
        "雙分子；速率 = <i>k</i>[NO][<span class=\"chem\">Cl2</span>]",
        // EN: termolecular; rate = <i>k</i>[NO]<sup>2</sup>[<span class="chem">Cl2</span>]
        "三分子；速率 = <i>k</i>[NO]<sup>2</sup>[<span class=\"chem\">Cl2</span>]",
        // EN: termolecular; rate = <i>k</i>[NO][<span class="chem">Cl2</span>]
        "三分子；速率 = <i>k</i>[NO][<span class=\"chem\">Cl2</span>]",
        // EN: unimolecular; rate = <i>k</i>[NOCl]<sup>2</sup>
        "單分子；速率 = <i>k</i>[NOCl]<sup>2</sup>",
      ],
      hints: [
        // EN: Count the reacting particles.
        "數一數反應粒子。",
        // EN: For one elementary step only, coefficients become orders.
        "只有對單一基元步驟，係數才會變成級數。",
      ],
      // EN: <p>Three particles collide: termolecular. Because this is an elementary step, its rate equation follows from it: rate = <i>k</i>[NO]<sup>2</sup>[Cl<sub>2</sub>].</p>
      solution: "<p>三個粒子碰撞：三分子。因為這是基元步驟，它的速率方程式可以由它得出：速率 = <i>k</i>[NO]<sup>2</sup>[Cl<sub>2</sub>]。</p>",
      misconception: {
        // EN (option A): There are three reacting particles: two NO and one Cl<sub>2</sub>.
        "0": "有三個反應粒子：兩個 NO 和一個 Cl<sub>2</sub>。",
        // EN (option C): For an elementary step, the coefficients do give the orders: two NO molecules collide, so [NO] is squared.
        "2": "對基元步驟，係數的確給出級數：兩個 NO 分子碰撞，所以 [NO] 要平方。",
        // EN (option D): Molecularity counts the reacting particles on the left, and products never appear in the rate equation.
        "3": "分子數計算的是左邊的反應粒子，而產物永遠不會出現在速率方程式中。",
      },
    },

    // ── r2-2h-q040 · mcq · foundation · AHL · Reactivity 2.2.12 · 1 mark
    "r2-2h-q040": {
      // EN: <p>The temperature of a reaction mixture is raised. What happens to the rate constant, <i>k</i>, and the activation energy, E<sub>a</sub>?</p>
      stem: "<p>提高反應混合物的溫度。速率常數 <i>k</i> 和活化能 E<sub>a</sub> 會有甚麼變化？</p>",
      options: [
        // EN: <i>k</i> increases; E<sub>a</sub> stays the same
        "<i>k</i> 增大；E<sub>a</sub> 不變",
        // EN: <i>k</i> increases; E<sub>a</sub> decreases
        "<i>k</i> 增大；E<sub>a</sub> 減小",
        // EN: <i>k</i> stays the same; E<sub>a</sub> stays the same
        "<i>k</i> 不變；E<sub>a</sub> 不變",
        // EN: <i>k</i> stays the same; E<sub>a</sub> decreases
        "<i>k</i> 不變；E<sub>a</sub> 減小",
      ],
      hints: [
        // EN: In k = Ae<sup>−Ea/RT</sup>, which quantity are you changing?
        "在 k = Ae<sup>−Ea/RT</sup> 中，你改變的是哪一個量？",
      ],
      // EN: <p>Raising T makes −E<sub>a</sub>/RT less negative, so e<sup>−Ea/RT</sup> and <i>k</i> increase. E<sub>a</sub> is a property of the pathway and does not change.</p>
      solution: "<p>提高 T 令 −E<sub>a</sub>/RT 的負值變小，所以 e<sup>−Ea/RT</sup> 和 <i>k</i> 增大。E<sub>a</sub> 是反應途徑的特性，不會改變。</p>",
      misconception: {
        // EN (option B): Temperature does not change E<sub>a</sub>. It changes the fraction of particles with energy ≥ E<sub>a</sub>. Lowering E<sub>a</sub> is what a catalyst does.
        "1": "溫度不會改變 E<sub>a</sub>。它改變的是能量 ≥ E<sub>a</sub> 的粒子所佔的分數。降低 E<sub>a</sub> 是催化劑的作用。",
        // EN (option C): The rate constant is temperature dependent: that is what the Arrhenius equation describes.
        "2": "速率常數取決於溫度：這正是阿倫尼烏斯方程所描述的。",
        // EN (option D): Both parts are wrong: k rises with temperature and E<sub>a</sub> is unchanged.
        "3": "兩部分都錯：k 隨溫度上升而增大，E<sub>a</sub> 則不變。",
      },
    },

    // ── r2-2h-q041 · mcq · foundation · AHL · Reactivity 2.2.12 · 1 mark
    "r2-2h-q041": {
      // EN: <p>A graph of ln <i>k</i> (y-axis) against 1/<i>T</i> (x-axis) is a straight line. What is its gradient equal to?</p>
      stem: "<p>ln <i>k</i>（y 軸）對 1/<i>T</i>（x 軸）的圖是一條直線。它的斜率等於甚麼？</p>",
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
        "把 ln k = −(E<sub>a</sub>/R)(1/T) + ln A 與 y = mx + c 比較。",
      ],
      // EN: <p>ln <i>k</i> = −(E<sub>a</sub>/R) × (1/T) + ln A has the form y = mx + c, so the gradient m = <strong>−E<sub>a</sub>/R</strong> and the intercept c = ln A.</p>
      solution: "<p>ln <i>k</i> = −(E<sub>a</sub>/R) × (1/T) + ln A 的形式是 y = mx + c，所以斜率 m = <strong>−E<sub>a</sub>/R</strong>，截距 c = ln A。</p>",
      misconception: {
        // EN (option A): The sign matters: ln k falls as 1/T rises, so the gradient is negative.
        "0": "正負號很重要：1/T 上升時 ln k 下降，所以斜率是負的。",
        // EN (option C): ln A is the intercept on the y-axis, not the gradient.
        "2": "ln A 是 y 軸上的截距，不是斜率。",
        // EN (option D): T is part of the x variable (1/T). The gradient is a constant and contains no T.
        "3": "T 是 x 變量 (1/T) 的一部分。斜率是常數，不含 T。",
      },
    },

    // ── r2-2h-q042 · numeric · foundation · AHL · Reactivity 2.2.12 · 1 mark
    "r2-2h-q042": {
      // EN: <p>To plot an Arrhenius graph, a student needs 1/<i>T</i> for a reaction at 35.0 °C. Calculate 1/<i>T</i>, in <span class="unit">K-1</span>.</p>
      stem: "<p>為了繪畫阿倫尼烏斯圖，一位學生需要某反應在 35.0 °C 時的 1/<i>T</i>。計算 1/<i>T</i>，以 <span class=\"unit\">K-1</span> 表示。</p>",
      hints: [
        // EN: Convert to kelvin first: add 273.15.
        "先換算成開爾文：加 273.15。",
      ],
      // EN: <div class="worked__math"><i>T</i> = 35.0 + 273.15 = 308.15 K</div><div class="worked__math">1/<i>T</i> = 1 ÷ 308.15 = <b>3.245 × 10<sup>−3</sup> K<sup>−1</sup></b></div><p>Using 1/35.0 = 0.0286 is the classic mistake: the Arrhenius equation needs absolute temperature.</p>
      solution: "<div class=\"worked__math\"><i>T</i> = 35.0 + 273.15 = 308.15 K</div><div class=\"worked__math\">1/<i>T</i> = 1 ÷ 308.15 = <b>3.245 × 10<sup>−3</sup> K<sup>−1</sup></b></div><p>用 1/35.0 = 0.0286 是典型的錯誤：阿倫尼烏斯方程需要絕對溫度。</p>",
    },

    // ── r2-2h-q043 · numeric · exam · AHL · Reactivity 2.2.12 · 2 marks
    "r2-2h-q043": {
      // EN: <p>The best-fit line on a graph of ln <i>k</i> against 1/<i>T</i> has a gradient of −6.20 × 10<sup>3</sup> K. Calculate the activation energy, in <span class="unit">kJ mol-1</span>. Use R = 8.31 <span class="unit">J K-1 mol-1</span>.</p>
      stem: "<p>ln <i>k</i> 對 1/<i>T</i> 的圖上，最佳擬合直線的斜率是 −6.20 × 10<sup>3</sup> K。計算活化能，以 <span class=\"unit\">kJ mol-1</span> 表示。用 R = 8.31 <span class=\"unit\">J K-1 mol-1</span>。</p>",
      hints: [
        // EN: gradient = −E<sub>a</sub>/R, so E<sub>a</sub> = −gradient × R.
        "斜率 = −E<sub>a</sub>/R，所以 E<sub>a</sub> = −斜率 × R。",
        // EN: R is in joules, so divide by 1000 for kJ.
        "R 的單位用焦耳，所以要除以 1000 才得出 kJ。",
      ],
      // EN: <div class="worked__math">E<sub>a</sub> = −(−6.20 × 10<sup>3</sup> K) × 8.31 J K<sup>−1</sup> mol<sup>−1</sup> = 51 522 J mol<sup>−1</sup></div><div class="worked__math">E<sub>a</sub> = <b>51.5 kJ mol<sup>−1</sup></b></div>
      solution: "<div class=\"worked__math\">E<sub>a</sub> = −(−6.20 × 10<sup>3</sup> K) × 8.31 J K<sup>−1</sup> mol<sup>−1</sup> = 51 522 J mol<sup>−1</sup></div><div class=\"worked__math\">E<sub>a</sub> = <b>51.5 kJ mol<sup>−1</sup></b></div>",
    },

    // ── r2-2h-q044 · mcq · exam · AHL · Reactivity 2.2.12 · 1 mark
    "r2-2h-q044": {
      // EN: <p>The gradient of an Arrhenius plot (ln <i>k</i> against 1/<i>T</i>) is −4.00 × 10<sup>3</sup> K. What is the activation energy?</p>
      stem: "<p>阿倫尼烏斯圖（ln <i>k</i> 對 1/<i>T</i>）的斜率是 −4.00 × 10<sup>3</sup> K。活化能是多少？</p>",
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
        "E<sub>a</sub> = −斜率 × R。",
        // EN: Check the unit of R.
        "檢查 R 的單位。",
      ],
      // EN: <div class="worked__math">E<sub>a</sub> = 4.00 × 10<sup>3</sup> × 8.31 = 33 240 J mol<sup>−1</sup> = <b>33.2 kJ mol<sup>−1</sup></b></div>
      solution: "<div class=\"worked__math\">E<sub>a</sub> = 4.00 × 10<sup>3</sup> × 8.31 = 33 240 J mol<sup>−1</sup> = <b>33.2 kJ mol<sup>−1</sup></b></div>",
      misconception: {
        // EN (option B): The minus sign in gradient = −E<sub>a</sub>/R cancels the negative gradient. An activation energy is always positive.
        "1": "斜率 = −E<sub>a</sub>/R 中的負號與負斜率互相抵銷。活化能永遠是正數。",
        // EN (option C): You divided by R instead of multiplying: E<sub>a</sub> = −gradient × R.
        "2": "你除以了 R，而不是乘以 R：E<sub>a</sub> = −斜率 × R。",
        // EN (option D): −gradient × R = 33 200 <em>J</em> mol<sup>−1</sup>, because R is in J K<sup>−1</sup> mol<sup>−1</sup>. In kJ it is 33.2.
        "3": "−斜率 × R = 33 200 <em>J</em> mol<sup>−1</sup>，因為 R 的單位是 J K<sup>−1</sup> mol<sup>−1</sup>。以 kJ 表示是 33.2。",
      },
    },

    // ── r2-2h-q045 · numeric · exam · AHL · Reactivity 2.2.12 · 3 marks
    "r2-2h-q045": {
      // EN: <p>The rate constant of a first-order reaction is 2.15 × 10<sup>−4</sup> <span class="unit">s-1</span> at 20.0 °C and 1.38 × 10<sup>−3</sup> <span class="unit">s-1</span> at 40.0 °C.</p><p>Calculate the activation energy, in <span class="unit">kJ mol-1</span>.</p>
      stem: "<p>某一級反應的速率常數，在 20.0 °C 是 2.15 × 10<sup>−4</sup> <span class=\"unit\">s-1</span>，在 40.0 °C 是 1.38 × 10<sup>−3</sup> <span class=\"unit\">s-1</span>。</p><p>計算活化能，以 <span class=\"unit\">kJ mol-1</span> 表示。</p>",
      hints: [
        // EN: Convert to kelvin: 293.15 K and 313.15 K.
        "換算成開爾文：293.15 K 和 313.15 K。",
        // EN: ln(k<sub>2</sub>/k<sub>1</sub>) = (E<sub>a</sub>/R)(1/T<sub>1</sub> − 1/T<sub>2</sub>). Rearrange for E<sub>a</sub>.
        "ln(k<sub>2</sub>/k<sub>1</sub>) = (E<sub>a</sub>/R)(1/T<sub>1</sub> − 1/T<sub>2</sub>)。整理成 E<sub>a</sub> 的算式。",
      ],
      // EN: <div class="worked__math">ln(1.38 × 10<sup>−3</sup> ÷ 2.15 × 10<sup>−4</sup>) = ln 6.419 = 1.8592</div><div class="worked__math">1/293.15 − 1/313.15 = 2.1787 × 10<sup>−4</sup> K<sup>−1</sup></div><div class="worked__math">E<sub>a</sub> = 8.31 × 1.8592 ÷ 2.1787 × 10<sup>−4</sup> = 70 915 J mol<sup>−1</sup></div><div class="worked__math">E<sub>a</sub> = <b>70.9 kJ mol<sup>−1</sup></b></div>
      solution: "<div class=\"worked__math\">ln(1.38 × 10<sup>−3</sup> ÷ 2.15 × 10<sup>−4</sup>) = ln 6.419 = 1.8592</div><div class=\"worked__math\">1/293.15 − 1/313.15 = 2.1787 × 10<sup>−4</sup> K<sup>−1</sup></div><div class=\"worked__math\">E<sub>a</sub> = 8.31 × 1.8592 ÷ 2.1787 × 10<sup>−4</sup> = 70 915 J mol<sup>−1</sup></div><div class=\"worked__math\">E<sub>a</sub> = <b>70.9 kJ mol<sup>−1</sup></b></div>",
    },

    // ── r2-2h-q046 · short · exam · AHL · Reactivity 2.2.12 · 3 marks
    "r2-2h-q046": {
      // EN: <p>Outline how you would use measured rate constants at several temperatures to determine the activation energy of a reaction graphically.</p>
      stem: "<p>概述你會怎樣利用在幾個溫度下量得的速率常數，以作圖方式求出反應的活化能。</p>",
      hints: [
        // EN: Use the linear form of the Arrhenius equation from the data booklet.
        "使用數據手冊中阿倫尼烏斯方程的直線形式。",
        // EN: What do the gradient and the axes represent?
        "斜率和坐標軸代表甚麼？",
      ],
      // EN: <p>This is the y = mx + c form of ln k = −(E<sub>a</sub>/R)(1/T) + ln A. A straight best-fit line averages out random errors in individual points, which is why the gradient is taken from the line, not from two data points.</p>
      solution: "<p>這是 ln k = −(E<sub>a</sub>/R)(1/T) + ln A 的 y = mx + c 形式。一條最佳擬合直線可以把個別數據點的隨機誤差平均掉，所以斜率要由直線求得，而不是由兩個數據點求得。</p>",
      // EN: <p>Convert each temperature to kelvin and calculate 1/T and ln k for each one. Plot ln k (y-axis) against 1/T (x-axis) and draw the straight line of best fit. Find the gradient of the line using two points on it that are far apart. The gradient equals −E<sub>a</sub>/R, so E<sub>a</sub> = −gradient × 8.31 J K<sup>−1</sup> mol<sup>−1</sup> (then divide by 1000 for kJ mol<sup>−1</sup>).</p>
      answer: "<p>把每個溫度換算成開爾文，並為每個溫度計算 1/T 和 ln k。以 ln k（y 軸）對 1/T（x 軸）作圖，並畫出最佳擬合直線。利用直線上相距很遠的兩點求直線的斜率。斜率等於 −E<sub>a</sub>/R，所以 E<sub>a</sub> = −斜率 × 8.31 J K<sup>−1</sup> mol<sup>−1</sup>（然後除以 1000 得出 kJ mol<sup>−1</sup>）。</p>",
      markscheme: [
        // EN: Calculate 1/T (T in K) and ln k for each temperature.
        "為每個溫度計算 1/T（T 以 K 計）和 ln k。",
        // EN: Plot ln k against 1/T and draw a straight line of best fit; find its gradient.
        "以 ln k 對 1/T 作圖，並畫出最佳擬合直線；求出它的斜率。",
        // EN: Ea = −gradient × R (R = 8.31 J K⁻¹ mol⁻¹), giving Ea in J mol⁻¹.
        "Ea = −斜率 × R（R = 8.31 J K⁻¹ mol⁻¹），得出以 J mol⁻¹ 為單位的 Ea。",
      ],
    },

    // ── r2-2h-q047 · numeric · challenge · AHL · Reactivity 2.2.12 · 3 marks
    "r2-2h-q047": {
      // EN: <p>A reaction has E<sub>a</sub> = 65.0 <span class="unit">kJ mol-1</span> and <i>k</i> = 3.00 × 10<sup>−3</sup> <span class="unit">s-1</span> at 300 K. Calculate <i>k</i> at 320 K, in <span class="unit">s-1</span>.</p>
      stem: "<p>某反應的 E<sub>a</sub> = 65.0 <span class=\"unit\">kJ mol-1</span>，在 300 K 時 <i>k</i> = 3.00 × 10<sup>−3</sup> <span class=\"unit\">s-1</span>。計算在 320 K 時的 <i>k</i>，以 <span class=\"unit\">s-1</span> 表示。</p>",
      hints: [
        // EN: ln(k<sub>2</sub>/k<sub>1</sub>) = (E<sub>a</sub>/R)(1/T<sub>1</sub> − 1/T<sub>2</sub>). Use E<sub>a</sub> in J mol<sup>−1</sup>.
        "ln(k<sub>2</sub>/k<sub>1</sub>) = (E<sub>a</sub>/R)(1/T<sub>1</sub> − 1/T<sub>2</sub>)。E<sub>a</sub> 要用 J mol<sup>−1</sup>。",
        // EN: Find k<sub>2</sub>/k<sub>1</sub> = e<sup>(that number)</sup>, then multiply by k<sub>1</sub>.
        "求 k<sub>2</sub>/k<sub>1</sub> = e<sup>(that number)</sup>（即上面算出的數值），然後乘以 k<sub>1</sub>。",
      ],
      // EN: <div class="worked__math">(E<sub>a</sub>/R)(1/T<sub>1</sub> − 1/T<sub>2</sub>) = (65 000 ÷ 8.31) × (1/300 − 1/320) = 1.6296</div><div class="worked__math"><i>k</i><sub>2</sub>/<i>k</i><sub>1</sub> = e<sup>1.6296</sup> = 5.102</div><div class="worked__math"><i>k</i><sub>2</sub> = 5.102 × 3.00 × 10<sup>−3</sup> = <b>0.0153 s<sup>−1</sup></b></div><p>A 20 K rise makes this reaction about five times faster.</p>
      solution: "<div class=\"worked__math\">(E<sub>a</sub>/R)(1/T<sub>1</sub> − 1/T<sub>2</sub>) = (65 000 ÷ 8.31) × (1/300 − 1/320) = 1.6296</div><div class=\"worked__math\"><i>k</i><sub>2</sub>/<i>k</i><sub>1</sub> = e<sup>1.6296</sup> = 5.102</div><div class=\"worked__math\"><i>k</i><sub>2</sub> = 5.102 × 3.00 × 10<sup>−3</sup> = <b>0.0153 s<sup>−1</sup></b></div><p>溫度上升 20 K，這個反應快了約五倍。</p>",
    },

    // ── r2-2h-q048 · numeric · challenge · AHL · Reactivity 2.2.12 · 3 marks
    "r2-2h-q048": {
      // EN: <p>A reaction has E<sub>a</sub> = 52.0 <span class="unit">kJ mol-1</span>. At 298 K its rate constant is <i>k</i><sub>1</sub>. Calculate the temperature, in K, at which the rate constant is 2<i>k</i><sub>1</sub>.</p>
      stem: "<p>某反應的 E<sub>a</sub> = 52.0 <span class=\"unit\">kJ mol-1</span>。在 298 K 時，它的速率常數是 <i>k</i><sub>1</sub>。計算速率常數為 2<i>k</i><sub>1</sub> 時的溫度，以 K 表示。</p>",
      hints: [
        // EN: ln(k<sub>2</sub>/k<sub>1</sub>) = ln 2 = (E<sub>a</sub>/R)(1/T<sub>1</sub> − 1/T<sub>2</sub>).
        "ln(k<sub>2</sub>/k<sub>1</sub>) = ln 2 = (E<sub>a</sub>/R)(1/T<sub>1</sub> − 1/T<sub>2</sub>)。",
        // EN: Rearrange: 1/T<sub>2</sub> = 1/T<sub>1</sub> − R ln 2 / E<sub>a</sub>.
        "整理：1/T<sub>2</sub> = 1/T<sub>1</sub> − R ln 2 / E<sub>a</sub>。",
      ],
      // EN: <div class="worked__math">R ln 2 / E<sub>a</sub> = 8.31 × 0.6931 ÷ 52 000 = 1.1077 × 10<sup>−4</sup> K<sup>−1</sup></div><div class="worked__math">1/<i>T</i><sub>2</sub> = 1/298 − 1.1077 × 10<sup>−4</sup> = 3.2449 × 10<sup>−3</sup> K<sup>−1</sup></div><div class="worked__math"><i>T</i><sub>2</sub> = <b>308 K</b></div><p>This is the origin of the rough rule that a 10 K rise doubles the rate: it works only for E<sub>a</sub> near 50 kJ mol<sup>−1</sup> at room temperature.</p>
      solution: "<div class=\"worked__math\">R ln 2 / E<sub>a</sub> = 8.31 × 0.6931 ÷ 52 000 = 1.1077 × 10<sup>−4</sup> K<sup>−1</sup></div><div class=\"worked__math\">1/<i>T</i><sub>2</sub> = 1/298 − 1.1077 × 10<sup>−4</sup> = 3.2449 × 10<sup>−3</sup> K<sup>−1</sup></div><div class=\"worked__math\"><i>T</i><sub>2</sub> = <b>308 K</b></div><p>「溫度每升 10 K，速率加倍」這條粗略經驗法則就是由此而來：它只適用於室溫下 E<sub>a</sub> 接近 50 kJ mol<sup>−1</sup> 的情況。</p>",
    },

    // ── r2-2h-q049 · mcq · foundation · AHL · Reactivity 2.2.13 · 1 mark
    "r2-2h-q049": {
      // EN: <p>What does the Arrhenius factor, <i>A</i>, in <i>k</i> = <i>A</i>e<sup>−Ea/RT</sup> take into account?</p>
      stem: "<p><i>k</i> = <i>A</i>e<sup>−Ea/RT</sup> 中的阿倫尼烏斯因子 <i>A</i> 考慮了甚麼？</p>",
      options: [
        // EN: The fraction of collisions with energy equal to or greater than E<sub>a</sub>
        "能量等於或大於 E<sub>a</sub> 的碰撞所佔的分數",
        // EN: The concentrations of the reactants
        "反應物的濃度",
        // EN: The enthalpy change of the reaction
        "反應的焓變",
        // EN: The frequency of collisions with the proper orientation
        "取向正確的碰撞的頻率",
      ],
      hints: [
        // EN: Collision theory needs two things: enough energy and the right orientation. Which part of the equation handles each?
        "碰撞理論需要兩樣東西：足夠的能量和正確的取向。方程式的哪一部分各自處理其中一樣？",
      ],
      // EN: <p><i>A</i> takes into account the <strong>frequency of collisions with the proper orientation</strong>. The term e<sup>−Ea/RT</sup> takes into account the energy.</p>
      solution: "<p><i>A</i> 考慮了<strong>取向正確的碰撞的頻率</strong>。e<sup>−Ea/RT</sup> 這一項則考慮能量。</p>",
      misconception: {
        // EN (option A): That is the job of the exponential term e<sup>−Ea/RT</sup>.
        "0": "那是指數項 e<sup>−Ea/RT</sup> 的作用。",
        // EN (option B): Concentrations appear in the rate equation, not in k.
        "1": "濃度出現在速率方程式中，而不是在 k 中。",
        // EN (option C): ΔH does not appear in the Arrhenius equation. Rate depends on E<sub>a</sub>, not on ΔH.
        "2": "ΔH 不會出現在阿倫尼烏斯方程中。速率取決於 E<sub>a</sub>，而不是 ΔH。",
      },
    },

    // ── r2-2h-q050 · numeric · exam · AHL · Reactivity 2.2.13 · 1 mark
    "r2-2h-q050": {
      // EN: <p>For a first-order reaction, the best-fit line of ln (<i>k</i> / <span class="unit">s-1</span>) against 1/<i>T</i> has an intercept on the y-axis of 25.4. Calculate the Arrhenius factor, <i>A</i>, in <span class="unit">s-1</span>.</p>
      stem: "<p>對於一級反應，ln (<i>k</i> / <span class=\"unit\">s-1</span>) 對 1/<i>T</i> 的最佳擬合直線在 y 軸上的截距是 25.4。計算阿倫尼烏斯因子 <i>A</i>，以 <span class=\"unit\">s-1</span> 表示。</p>",
      hints: [
        // EN: The intercept is ln A.
        "截距是 ln A。",
        // EN: A = e<sup>intercept</sup>.
        "A = e<sup>intercept</sup>（即截距的指數）。",
      ],
      // EN: <div class="worked__math"><i>A</i> = e<sup>25.4</sup> = <b>1.07 × 10<sup>11</sup> s<sup>−1</sup></b></div><p>A has the same units as k.</p>
      solution: "<div class=\"worked__math\"><i>A</i> = e<sup>25.4</sup> = <b>1.07 × 10<sup>11</sup> s<sup>−1</sup></b></div><p>A 的單位與 k 相同。</p>",
    },

    // ── r2-2h-q051 · multi · exam · AHL · Reactivity 2.2.13 · 1 mark
    "r2-2h-q051": {
      // EN: <p>A catalyst is added to a reaction at constant temperature. Which statements are correct? Select <strong>all</strong> that apply.</p>
      stem: "<p>在恆溫下，把催化劑加入某反應。以下哪些陳述正確？選出<strong>所有</strong>適用的答案。</p>",
      options: [
        // EN: The reaction follows a pathway with a lower E<sub>a</sub>.
        "反應經由 E<sub>a</sub> 較低的途徑進行。",
        // EN: The rate constant, <i>k</i>, increases.
        "速率常數 <i>k</i> 增大。",
        // EN: The temperature at which <i>k</i> is measured increases.
        "量度 <i>k</i> 時的溫度升高。",
        // EN: The Arrhenius plot of the catalysed reaction has a less steep (less negative) gradient.
        "有催化劑的反應的阿倫尼烏斯圖，斜率較平緩（負值較小）。",
        // EN: The overall equation of the reaction changes.
        "反應的總方程式改變。",
      ],
      hints: [
        // EN: Gradient = −E<sub>a</sub>/R. What happens to it when E<sub>a</sub> is smaller?
        "斜率 = −E<sub>a</sub>/R。E<sub>a</sub> 較小時，它會怎樣？",
      ],
      // EN: <p>An alternative pathway with lower E<sub>a</sub> makes e<sup>−Ea/RT</sup>, and so <i>k</i>, larger. A smaller E<sub>a</sub> gives a gradient −E<sub>a</sub>/R closer to zero. The overall equation does not change.</p>
      solution: "<p>E<sub>a</sub> 較低的另一條途徑令 e<sup>−Ea/RT</sup> 較大，所以 <i>k</i> 也較大。較小的 E<sub>a</sub> 使斜率 −E<sub>a</sub>/R 更接近零。總方程式不變。</p>",
      misconception: {
        // EN (option C): A catalyst does not heat the mixture. It changes the pathway.
        "2": "催化劑不會加熱混合物。它改變的是反應途徑。",
        // EN (option E): The catalyst is regenerated, so the overall equation is the same.
        "4": "催化劑會再生，所以總方程式不變。",
      },
    },

    // ── r2-2h-q052 · numeric · challenge · AHL · Reactivity 2.2.13 · 3 marks
    "r2-2h-q052": {
      // EN: <p>A first-order reaction has <i>k</i> = 5.0 × 10<sup>−5</sup> <span class="unit">s-1</span> at 300 K and <i>k</i> = 8.0 × 10<sup>−4</sup> <span class="unit">s-1</span> at 340 K.</p><p>Determine the Arrhenius factor, <i>A</i>, in <span class="unit">s-1</span>.</p>
      stem: "<p>某一級反應在 300 K 時 <i>k</i> = 5.0 × 10<sup>−5</sup> <span class=\"unit\">s-1</span>，在 340 K 時 <i>k</i> = 8.0 × 10<sup>−4</sup> <span class=\"unit\">s-1</span>。</p><p>求阿倫尼烏斯因子 <i>A</i>，以 <span class=\"unit\">s-1</span> 表示。</p>",
      hints: [
        // EN: First find E<sub>a</sub> from the two rate constants.
        "先由兩個速率常數求 E<sub>a</sub>。",
        // EN: Then use ln A = ln k<sub>1</sub> + E<sub>a</sub>/(RT<sub>1</sub>).
        "然後用 ln A = ln k<sub>1</sub> + E<sub>a</sub>/(RT<sub>1</sub>)。",
      ],
      // EN: <div class="worked__math">ln(8.0 × 10<sup>−4</sup> ÷ 5.0 × 10<sup>−5</sup>) = ln 16 = 2.7726</div><div class="worked__math">1/300 − 1/340 = 3.9216 × 10<sup>−4</sup> K<sup>−1</sup></div><div class="worked__math">E<sub>a</sub> = 8.31 × 2.7726 ÷ 3.9216 × 10<sup>−4</sup> = 58 753 J mol<sup>−1</sup></div><div class="worked__math">ln <i>A</i> = ln(5.0 × 10<sup>−5</sup>) + 58 753 ÷ (8.31 × 300) = −9.9035 + 23.5670 = 13.6635</div><div class="worked__math"><i>A</i> = e<sup>13.6635</sup> = <b>8.6 × 10<sup>5</sup> s<sup>−1</sup></b></div><p>Keep all the digits of E<sub>a</sub> until the end. A small rounding in ln A becomes a large error in A.</p>
      solution: "<div class=\"worked__math\">ln(8.0 × 10<sup>−4</sup> ÷ 5.0 × 10<sup>−5</sup>) = ln 16 = 2.7726</div><div class=\"worked__math\">1/300 − 1/340 = 3.9216 × 10<sup>−4</sup> K<sup>−1</sup></div><div class=\"worked__math\">E<sub>a</sub> = 8.31 × 2.7726 ÷ 3.9216 × 10<sup>−4</sup> = 58 753 J mol<sup>−1</sup></div><div class=\"worked__math\">ln <i>A</i> = ln(5.0 × 10<sup>−5</sup>) + 58 753 ÷ (8.31 × 300) = −9.9035 + 23.5670 = 13.6635</div><div class=\"worked__math\"><i>A</i> = e<sup>13.6635</sup> = <b>8.6 × 10<sup>5</sup> s<sup>−1</sup></b></div><p>E<sub>a</sub> 的所有數字要保留到最後。ln A 的小小約化會令 A 出現很大的誤差。</p>",
    },

  }
});
