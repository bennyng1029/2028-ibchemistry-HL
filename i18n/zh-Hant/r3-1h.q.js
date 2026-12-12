/* r3-1h — zh-Hant question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('zh-Hant', 'r3-1h', {
  questions: {

    // ── r3-1h-q001 · mcq · foundation · AHL · Reactivity 3.1.9 · 1 mark
    "r3-1h-q001": {
      // EN: <p>A solution at 298 K has a pH of 9.40. What is its pOH?</p>
      stem: "<p>某溶液在 298 K 時的 pH 為 9.40。它的 pOH 是多少？</p>",
      options: [
        // EN: 9.40
        "9.40",
        // EN: 23.40
        "23.40",
        // EN: 3.98 × 10<sup>−10</sup>
        "3.98 × 10<sup>−10</sup>",
        // EN: 4.60
        "4.60",
      ],
      hints: [
        // EN: At 298 K, pH + pOH = 14.00.
        "在 298 K，pH + pOH = 14.00。",
      ],
      // EN: <div class="worked__math">pOH = 14.00 − pH = 14.00 − 9.40 = <b>4.60</b></div>
      solution: "<div class=\"worked__math\">pOH = 14.00 − pH = 14.00 − 9.40 = <b>4.60</b></div>",
      misconception: {
        // EN (option A): pH and pOH are only equal in a neutral solution (both 7.00). This solution is alkaline, so its pOH is below 7.
        "0": "只有中性溶液的 pH 和 pOH 才相等（同為 7.00）。這個溶液是鹼性的，所以它的 pOH 低於 7。",
        // EN (option B): pH and pOH add up to 14.00 at 298 K. They are not added to 14 to give pOH.
        "1": "在 298 K，pH 和 pOH 加起來是 14.00。不是把 14 加到 pH 上來求 pOH。",
        // EN (option C): That is [H<sup>+</sup>] = 10<sup>−9.40</sup>, a concentration. pOH is a number on a log scale, like pH.
        "2": "那是 [H<sup>+</sup>] = 10<sup>−9.40</sup>，是一個濃度。pOH 和 pH 一樣，是對數標度上的數字。",
      },
    },

    // ── r3-1h-q002 · numeric · foundation · AHL · Reactivity 3.1.9 · 1 mark
    "r3-1h-q002": {
      // EN: <p>Calculate the pOH of 0.0050 <span class="unit">mol dm-3</span> potassium hydroxide, <span class="chem">KOH</span>, at 298 K. Give your answer to 2 decimal places.</p>
      stem: "<p>計算 298 K 時 0.0050 <span class=\"unit\">mol dm-3</span> 氫氧化鉀 <span class=\"chem\">KOH</span> 的 pOH (calculate)。答案寫到小數點後 2 位。</p>",
      hints: [
        // EN: KOH is a strong base: it is fully ionized, so [OH<sup>−</sup>] equals the concentration of KOH.
        "KOH 是強鹼：它完全電離，所以 [OH<sup>−</sup>] 等於 KOH 的濃度。",
        // EN: pOH = −log[OH<sup>−</sup>].
        "pOH = −log[OH<sup>−</sup>]。",
      ],
      // EN: <div class="worked__math">[OH<sup>−</sup>] = 0.0050 <span class="unit">mol dm-3</span></div><div class="worked__math">pOH = −log(0.0050) = <b>2.30</b></div><p>The pH is then 14.00 − 2.30 = 11.70.</p>
      solution: "<div class=\"worked__math\">[OH<sup>−</sup>] = 0.0050 <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">pOH = −log(0.0050) = <b>2.30</b></div><p>pH 就是 14.00 − 2.30 = 11.70。</p>",
    },

    // ── r3-1h-q003 · numeric · foundation · AHL · Reactivity 3.1.9 · 2 marks
    "r3-1h-q003": {
      // EN: <p>A cleaning solution has [OH<sup>−</sup>] = 2.5 × 10<sup>−4</sup> <span class="unit">mol dm-3</span> at 298 K. Calculate its pH, to 2 decimal places.</p>
      stem: "<p>某清潔劑溶液在 298 K 時 [OH<sup>−</sup>] = 2.5 × 10<sup>−4</sup> <span class=\"unit\">mol dm-3</span>。計算 (calculate) 它的 pH，寫到小數點後 2 位。</p>",
      hints: [
        // EN: Find pOH first, from [OH<sup>−</sup>].
        "先由 [OH<sup>−</sup>] 求 pOH。",
        // EN: Then use pH + pOH = 14.00.
        "然後使用 pH + pOH = 14.00。",
      ],
      // EN: <div class="worked__math">pOH = −log(2.5 × 10<sup>−4</sup>) = 3.602</div><div class="worked__math">pH = 14.00 − 3.602 = <b>10.40</b></div>
      solution: "<div class=\"worked__math\">pOH = −log(2.5 × 10<sup>−4</sup>) = 3.602</div><div class=\"worked__math\">pH = 14.00 − 3.602 = <b>10.40</b></div>",
    },

    // ── r3-1h-q031 · mcq · exam · AHL · Reactivity 3.1.9 · 1 mark
    "r3-1h-q031": {
      // EN: <p>The pH of a solution at 298 K is 2.70. What is [OH<sup>−</sup>] in the solution, in <span class="unit">mol dm-3</span>?</p>
      stem: "<p>某溶液在 298 K 時的 pH 是 2.70。溶液中的 [OH<sup>−</sup>] 是多少，以 <span class=\"unit\">mol dm-3</span> 表示？</p>",
      options: [
        // EN: 2.0 × 10<sup>−3</sup>
        "2.0 × 10<sup>−3</sup>",
        // EN: 5.0 × 10<sup>−12</sup>
        "5.0 × 10<sup>−12</sup>",
        // EN: 5.0 × 10<sup>−3</sup>
        "5.0 × 10<sup>−3</sup>",
        // EN: 11.30
        "11.30",
      ],
      hints: [
        // EN: First find the pOH.
        "先求 pOH。",
        // EN: [OH<sup>−</sup>] = 10<sup>−pOH</sup>.
        "[OH<sup>−</sup>] = 10<sup>−pOH</sup>.",
      ],
      // EN: <div class="worked__math">pOH = 14.00 − 2.70 = 11.30</div><div class="worked__math">[OH<sup>−</sup>] = 10<sup>−11.30</sup> = <b>5.0 × 10<sup>−12</sup> <span class="unit">mol dm-3</span></b></div><p>Check: [H<sup>+</sup>] × [OH<sup>−</sup>] = (2.0 × 10<sup>−3</sup>)(5.0 × 10<sup>−12</sup>) = 1.0 × 10<sup>−14</sup> = <i>K</i><sub>w</sub>.</p>
      solution: "<div class=\"worked__math\">pOH = 14.00 − 2.70 = 11.30</div><div class=\"worked__math\">[OH<sup>−</sup>] = 10<sup>−11.30</sup> = <b>5.0 × 10<sup>−12</sup> <span class=\"unit\">mol dm-3</span></b></div><p>檢查：[H<sup>+</sup>] × [OH<sup>−</sup>] = (2.0 × 10<sup>−3</sup>)(5.0 × 10<sup>−12</sup>) = 1.0 × 10<sup>−14</sup> = <i>K</i><sub>w</sub>。</p>",
      misconception: {
        // EN (option A): That is [H<sup>+</sup>] = 10<sup>−2.70</sup>. An acidic solution has a very small [OH<sup>−</sup>].
        "0": "那是 [H<sup>+</sup>] = 10<sup>−2.70</sup>。酸性溶液的 [OH<sup>−</sup>] 非常小。",
        // EN (option C): Check the power of ten: pOH is 11.30, so [OH<sup>−</sup>] = 10<sup>−11.30</sup>, not 10<sup>−2.30</sup>.
        "2": "檢查 10 的冪：pOH 是 11.30，所以 [OH<sup>−</sup>] = 10<sup>−11.30</sup>，不是 10<sup>−2.30</sup>。",
        // EN (option D): 11.30 is the pOH, not the concentration. Convert it with [OH<sup>−</sup>] = 10<sup>−pOH</sup>.
        "3": "11.30 是 pOH，不是濃度。要用 [OH<sup>−</sup>] = 10<sup>−pOH</sup> 換算。",
      },
    },

    // ── r3-1h-q004 · mcq · foundation · AHL · Reactivity 3.1.10 · 1 mark
    "r3-1h-q004": {
      // EN: <p>Data for four weak acids are given. Which is the <strong>strongest</strong> acid?</p>
      stem: "<p>以下給出四種弱酸的數據。哪一種是<strong>最強</strong>的酸？</p>",
      options: [
        // EN: Acid X: <i>K</i><sub>a</sub> = 1.8 × 10<sup>−4</sup>
        "酸 X：<i>K</i><sub>a</sub> = 1.8 × 10<sup>−4</sup>",
        // EN: Acid W: p<i>K</i><sub>a</sub> = 4.20
        "酸 W：p<i>K</i><sub>a</sub> = 4.20",
        // EN: Acid Y: p<i>K</i><sub>a</sub> = 4.87
        "酸 Y：p<i>K</i><sub>a</sub> = 4.87",
        // EN: Acid Z: <i>K</i><sub>a</sub> = 6.3 × 10<sup>−6</sup>
        "酸 Z：<i>K</i><sub>a</sub> = 6.3 × 10<sup>−6</sup>",
      ],
      hints: [
        // EN: Put all four on the same scale: p<i>K</i><sub>a</sub> = −log <i>K</i><sub>a</sub>.
        "把四個數據換成同一個標度：p<i>K</i><sub>a</sub> = −log <i>K</i><sub>a</sub>。",
        // EN: Stronger acid: larger <i>K</i><sub>a</sub>, smaller p<i>K</i><sub>a</sub>.
        "較強的酸：<i>K</i><sub>a</sub> 較大，p<i>K</i><sub>a</sub> 較小。",
      ],
      // EN: <p>Convert: X has p<i>K</i><sub>a</sub> = −log(1.8 × 10<sup>−4</sup>) = 3.74; Z has p<i>K</i><sub>a</sub> = 5.20. The order of p<i>K</i><sub>a</sub> is X 3.74 &lt; W 4.20 &lt; Y 4.87 &lt; Z 5.20. The smallest p<i>K</i><sub>a</sub> is the strongest acid: <b>X</b>.</p>
      solution: "<p>換算：X 的 p<i>K</i><sub>a</sub> = −log(1.8 × 10<sup>−4</sup>) = 3.74；Z 的 p<i>K</i><sub>a</sub> = 5.20。p<i>K</i><sub>a</sub> 的次序是 X 3.74 &lt; W 4.20 &lt; Y 4.87 &lt; Z 5.20。p<i>K</i><sub>a</sub> 最小的是最強的酸：<b>X</b>。</p>",
      misconception: {
        // EN (option B): Convert before you compare. <i>K</i><sub>a</sub> = 1.8 × 10<sup>−4</sup> is a p<i>K</i><sub>a</sub> of 3.74, which is smaller than 4.20.
        "1": "比較之前要先換算。<i>K</i><sub>a</sub> = 1.8 × 10<sup>−4</sup> 即 p<i>K</i><sub>a</sub> 為 3.74，比 4.20 小。",
        // EN (option C): A larger p<i>K</i><sub>a</sub> means a weaker acid, not a stronger one. pKa = −log Ka, so the scale runs the other way.
        "2": "p<i>K</i><sub>a</sub> 越大，酸越弱，不是越強。pKa = −log Ka，所以這個標度的方向是相反的。",
        // EN (option D): Z has the smallest <i>K</i><sub>a</sub> (p<i>K</i><sub>a</sub> 5.20), so it is the weakest acid here.
        "3": "Z 的 <i>K</i><sub>a</sub> 最小（p<i>K</i><sub>a</sub> 5.20），所以它是這裏最弱的酸。",
      },
    },

    // ── r3-1h-q005 · mcq · foundation · AHL · Reactivity 3.1.10 · 1 mark
    "r3-1h-q005": {
      // EN: <p>Which is the acid dissociation constant expression for methanoic acid, <span class="chem">HCOOH</span>?</p>
      stem: "<p>以下哪一個是甲酸 <span class=\"chem\">HCOOH</span> 的酸解離常數表達式？</p>",
      options: [
        // EN: <i>K</i><sub>a</sub> = [HCOOH] / [HCOO<sup>−</sup>][H<sup>+</sup>]
        "<i>K</i><sub>a</sub> = [HCOOH] / [HCOO<sup>−</sup>][H<sup>+</sup>]",
        // EN: <i>K</i><sub>a</sub> = [HCOO<sup>−</sup>][H<sup>+</sup>] / [HCOOH]
        "<i>K</i><sub>a</sub> = [HCOO<sup>−</sup>][H<sup>+</sup>] / [HCOOH]",
        // EN: <i>K</i><sub>a</sub> = [HCOO<sup>−</sup>][H<sup>+</sup>]
        "<i>K</i><sub>a</sub> = [HCOO<sup>−</sup>][H<sup>+</sup>]",
        // EN: <i>K</i><sub>a</sub> = [HCOO<sup>−</sup>][H<sup>+</sup>] / [HCOOH][H<sub>2</sub>O]
        "<i>K</i><sub>a</sub> = [HCOO<sup>−</sup>][H<sup>+</sup>] / [HCOOH][H<sub>2</sub>O]",
      ],
      hints: [
        // EN: Write the ionization first: <span class="chem">HCOOH <=> H+ + HCOO-</span>.
        "先寫出電離方程式：<span class=\"chem\">HCOOH <=> H+ + HCOO-</span>。",
      ],
      // EN: <p><span class="chem">HCOOH(aq) <=> H+(aq) + HCOO-(aq)</span></p><div class="worked__math"><i>K</i><sub>a</sub> = [H<sup>+</sup>][HCOO<sup>−</sup>] / [HCOOH]</div>
      solution: "<p><span class=\"chem\">HCOOH(aq) <=> H+(aq) + HCOO-(aq)</span></p><div class=\"worked__math\"><i>K</i><sub>a</sub> = [H<sup>+</sup>][HCOO<sup>−</sup>] / [HCOOH]</div>",
      misconception: {
        // EN (option A): This is upside down. Products of the ionization go on top: <span class="chem">HCOOH <=> H+ + HCOO-</span>.
        "0": "這個表達式上下倒轉了。電離的生成物要放在分子：<span class=\"chem\">HCOOH <=> H+ + HCOO-</span>。",
        // EN (option C): The concentration of the un-ionized acid must be on the bottom of the expression.
        "2": "未電離的酸的濃度必須放在表達式的分母。",
        // EN (option D): Water is the solvent. Its concentration is almost constant and is not written in the expression.
        "3": "水是溶劑。它的濃度幾乎是常數，不寫進表達式。",
      },
    },

    // ── r3-1h-q013 · order · foundation · AHL · Reactivity 3.1.10 · 1 mark
    "r3-1h-q013": {
      // EN: <p>Put these bases in order of strength, <strong>weakest first</strong>. The values are given.</p>
      stem: "<p>把這些鹼按強度排序，<strong>最弱的排首位</strong>。數值已經給出。</p>",
      options: [
        // EN: phenylamine, p<i>K</i><sub>b</sub> = 9.13
        "苯胺，p<i>K</i><sub>b</sub> = 9.13",
        // EN: pyridine, <i>K</i><sub>b</sub> = 1.7 × 10<sup>−9</sup>
        "吡啶，<i>K</i><sub>b</sub> = 1.7 × 10<sup>−9</sup>",
        // EN: ammonia, p<i>K</i><sub>b</sub> = 4.75
        "氨，p<i>K</i><sub>b</sub> = 4.75",
        // EN: methylamine, <i>K</i><sub>b</sub> = 4.6 × 10<sup>−4</sup>
        "甲胺，<i>K</i><sub>b</sub> = 4.6 × 10<sup>−4</sup>",
      ],
      hints: [
        // EN: Convert the <i>K</i><sub>b</sub> values to p<i>K</i><sub>b</sub> = −log <i>K</i><sub>b</sub>.
        "把 <i>K</i><sub>b</sub> 值換算成 p<i>K</i><sub>b</sub> = −log <i>K</i><sub>b</sub>。",
        // EN: Weaker base: smaller <i>K</i><sub>b</sub>, larger p<i>K</i><sub>b</sub>.
        "較弱的鹼：<i>K</i><sub>b</sub> 較小，p<i>K</i><sub>b</sub> 較大。",
      ],
      // EN: <p>p<i>K</i><sub>b</sub> values: phenylamine 9.13, pyridine 8.77, ammonia 4.75, methylamine 3.34. Weakest base has the largest p<i>K</i><sub>b</sub>: phenylamine &lt; pyridine &lt; ammonia &lt; methylamine.</p>
      solution: "<p>p<i>K</i><sub>b</sub> 值：苯胺 9.13，吡啶 8.77，氨 4.75，甲胺 3.34。最弱的鹼 p<i>K</i><sub>b</sub> 最大：苯胺 &lt; 吡啶 &lt; 氨 &lt; 甲胺。</p>",
    },

    // ── r3-1h-q014 · numeric · exam · AHL · Reactivity 3.1.10 · 3 marks
    "r3-1h-q014": {
      // EN: <p>Calculate the pH of 0.200 <span class="unit">mol dm-3</span> methanoic acid, <span class="chem">HCOOH</span>. p<i>K</i><sub>a</sub>(HCOOH) = 3.75. State one assumption you make.</p><p>Enter the pH to 2 decimal places.</p>
      stem: "<p>計算 (calculate) 0.200 <span class=\"unit\">mol dm-3</span> 甲酸 <span class=\"chem\">HCOOH</span> 的 pH。p<i>K</i><sub>a</sub>(HCOOH) = 3.75。寫出 (state) 你所作的一項假設。</p><p>pH 填寫到小數點後 2 位。</p>",
      hints: [
        // EN: <i>K</i><sub>a</sub> = 10<sup>−3.75</sup>. Write the <i>K</i><sub>a</sub> expression with [H<sup>+</sup>] = [HCOO<sup>−</sup>].
        "<i>K</i><sub>a</sub> = 10<sup>−3.75</sup>。寫出 <i>K</i><sub>a</sub> 表達式，其中 [H<sup>+</sup>] = [HCOO<sup>−</sup>]。",
        // EN: Assume [HCOOH] ≈ 0.200 <span class="unit">mol dm-3</span>, so [H<sup>+</sup>]<sup>2</sup> = <i>K</i><sub>a</sub> × 0.200.
        "假設 [HCOOH] ≈ 0.200 <span class=\"unit\">mol dm-3</span>，那麼 [H<sup>+</sup>]<sup>2</sup> = <i>K</i><sub>a</sub> × 0.200。",
      ],
      // EN: <div class="worked__math"><i>K</i><sub>a</sub> = 10<sup>−3.75</sup> = 1.778 × 10<sup>−4</sup></div><div class="worked__math">[H<sup>+</sup>]<sup>2</sup> = 1.778 × 10<sup>−4</sup> × 0.200 = 3.557 × 10<sup>−5</sup></div><div class="worked__math">[H<sup>+</sup>] = 5.964 × 10<sup>−3</sup> <span class="unit">mol dm-3</span></div><div class="worked__math">pH = −log(5.964 × 10<sup>−3</sup>) = <b>2.22</b></div><p>Assumptions: the ionization is so small that [HCOOH] at equilibrium ≈ 0.200 <span class="unit">mol dm-3</span> (here 3 % ionizes); [H<sup>+</sup>] = [HCOO<sup>−</sup>] (H<sup>+</sup> from water is negligible).</p>
      solution: "<div class=\"worked__math\"><i>K</i><sub>a</sub> = 10<sup>−3.75</sup> = 1.778 × 10<sup>−4</sup></div><div class=\"worked__math\">[H<sup>+</sup>]<sup>2</sup> = 1.778 × 10<sup>−4</sup> × 0.200 = 3.557 × 10<sup>−5</sup></div><div class=\"worked__math\">[H<sup>+</sup>] = 5.964 × 10<sup>−3</sup> <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">pH = −log(5.964 × 10<sup>−3</sup>) = <b>2.22</b></div><p>假設：電離程度非常小，所以平衡時 [HCOOH] ≈ 0.200 <span class=\"unit\">mol dm-3</span>（這裏有 3 % 電離）；[H<sup>+</sup>] = [HCOO<sup>−</sup>]（水產生的 H<sup>+</sup> 可忽略）。</p>",
    },

    // ── r3-1h-q015 · numeric · exam · AHL · Reactivity 3.1.10 · 2 marks
    "r3-1h-q015": {
      // EN: <p>A 0.150 <span class="unit">mol dm-3</span> solution of a weak monoprotic acid, HA, has a pH of 2.85. Calculate <i>K</i><sub>a</sub> for HA.</p>
      stem: "<p>0.150 <span class=\"unit\">mol dm-3</span> 的一元弱酸 HA 溶液，pH 為 2.85。計算 (calculate) HA 的 <i>K</i><sub>a</sub>。</p>",
      hints: [
        // EN: [H<sup>+</sup>] = 10<sup>−2.85</sup>, and [A<sup>−</sup>] = [H<sup>+</sup>].
        "[H<sup>+</sup>] = 10<sup>−2.85</sup>，而 [A<sup>−</sup>] = [H<sup>+</sup>]。",
        // EN: <i>K</i><sub>a</sub> = [H<sup>+</sup>]<sup>2</sup> / 0.150. Do not forget to square.
        "<i>K</i><sub>a</sub> = [H<sup>+</sup>]<sup>2</sup> / 0.150。別忘記平方。",
      ],
      // EN: <div class="worked__math">[H<sup>+</sup>] = 10<sup>−2.85</sup> = 1.413 × 10<sup>−3</sup> <span class="unit">mol dm-3</span></div><div class="worked__math"><i>K</i><sub>a</sub> = (1.413 × 10<sup>−3</sup>)<sup>2</sup> / 0.150 = <b>1.33 × 10<sup>−5</sup></b></div><p>[HA] is taken as 0.150 <span class="unit">mol dm-3</span>, because under 1 % of it ionizes.</p>
      solution: "<div class=\"worked__math\">[H<sup>+</sup>] = 10<sup>−2.85</sup> = 1.413 × 10<sup>−3</sup> <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\"><i>K</i><sub>a</sub> = (1.413 × 10<sup>−3</sup>)<sup>2</sup> / 0.150 = <b>1.33 × 10<sup>−5</sup></b></div><p>[HA] 取為 0.150 <span class=\"unit\">mol dm-3</span>，因為電離的不到 1 %。</p>",
    },

    // ── r3-1h-q016 · numeric · exam · AHL · Reactivity 3.1.10 · 3 marks
    "r3-1h-q016": {
      // EN: <p>Calculate the pH of 0.0500 <span class="unit">mol dm-3</span> aqueous ammonia at 298 K. p<i>K</i><sub>b</sub>(<span class="chem">NH3</span>) = 4.75. Give the pH to 2 decimal places.</p>
      stem: "<p>計算 (calculate) 298 K 時 0.0500 <span class=\"unit\">mol dm-3</span> 氨水的 pH。p<i>K</i><sub>b</sub>(<span class=\"chem\">NH3</span>) = 4.75。pH 寫到小數點後 2 位。</p>",
      hints: [
        // EN: Use <i>K</i><sub>b</sub>: <span class="chem">NH3 + H2O <=> NH4+ + OH-</span>, with [NH<sub>4</sub><sup>+</sup>] = [OH<sup>−</sup>].
        "使用 <i>K</i><sub>b</sub>：<span class=\"chem\">NH3 + H2O <=> NH4+ + OH-</span>，其中 [NH<sub>4</sub><sup>+</sup>] = [OH<sup>−</sup>]。",
        // EN: Find [OH<sup>−</sup>], then pOH, then pH = 14.00 − pOH.
        "先求 [OH<sup>−</sup>]，再求 pOH，然後 pH = 14.00 − pOH。",
      ],
      // EN: <div class="worked__math"><i>K</i><sub>b</sub> = 10<sup>−4.75</sup> = 1.778 × 10<sup>−5</sup></div><div class="worked__math">[OH<sup>−</sup>] = √(1.778 × 10<sup>−5</sup> × 0.0500) = 9.43 × 10<sup>−4</sup> <span class="unit">mol dm-3</span></div><div class="worked__math">pOH = 3.03</div><div class="worked__math">pH = 14.00 − 3.03 = <b>10.97</b></div><p>A common slip is to stop at the pOH, or to treat [OH<sup>−</sup>] as [H<sup>+</sup>].</p>
      solution: "<div class=\"worked__math\"><i>K</i><sub>b</sub> = 10<sup>−4.75</sup> = 1.778 × 10<sup>−5</sup></div><div class=\"worked__math\">[OH<sup>−</sup>] = √(1.778 × 10<sup>−5</sup> × 0.0500) = 9.43 × 10<sup>−4</sup> <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">pOH = 3.03</div><div class=\"worked__math\">pH = 14.00 − 3.03 = <b>10.97</b></div><p>常見的失誤是算到 pOH 就停下來，或把 [OH<sup>−</sup>] 當作 [H<sup>+</sup>]。</p>",
    },

    // ── r3-1h-q017 · mcq · exam · AHL · Reactivity 3.1.11 · 1 mark
    "r3-1h-q017": {
      // EN: <p>p<i>K</i><sub>a</sub>(HCOOH) = 3.75 and p<i>K</i><sub>a</sub>(CH<sub>3</sub>COOH) = 4.76. Which statement is correct?</p>
      stem: "<p>p<i>K</i><sub>a</sub>(HCOOH) = 3.75，p<i>K</i><sub>a</sub>(CH<sub>3</sub>COOH) = 4.76。以下哪項陳述是正確的？</p>",
      options: [
        // EN: Methanoate is a stronger base than ethanoate, because methanoic acid is the stronger acid.
        "甲酸根是比乙酸根更強的鹼，因為甲酸是較強的酸。",
        // EN: Both conjugate bases have the same strength, because both acids are weak.
        "兩種共軛鹼的強度相同，因為兩種酸都是弱酸。",
        // EN: Ethanoate is a stronger base, because ethanoic acid has the larger <i>K</i><sub>a</sub>.
        "乙酸根是較強的鹼，因為乙酸的 <i>K</i><sub>a</sub> 較大。",
        // EN: Ethanoate, <span class="chem">CH3COO-</span>, is a stronger base than methanoate, <span class="chem">HCOO-</span>.
        "乙酸根 <span class=\"chem\">CH3COO-</span> 是比甲酸根 <span class=\"chem\">HCOO-</span> 更強的鹼。",
      ],
      hints: [
        // EN: p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00 for a conjugate pair.
        "對一對共軛酸鹼，p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00。",
      ],
      // EN: <p>p<i>K</i><sub>b</sub>(HCOO<sup>−</sup>) = 14.00 − 3.75 = 10.25; p<i>K</i><sub>b</sub>(CH<sub>3</sub>COO<sup>−</sup>) = 14.00 − 4.76 = 9.24. The smaller p<i>K</i><sub>b</sub> belongs to ethanoate, so ethanoate is the stronger base. Ethanoic acid is the weaker acid, so its conjugate base is stronger.</p>
      solution: "<p>p<i>K</i><sub>b</sub>(HCOO<sup>−</sup>) = 14.00 − 3.75 = 10.25；p<i>K</i><sub>b</sub>(CH<sub>3</sub>COO<sup>−</sup>) = 14.00 − 4.76 = 9.24。較小的 p<i>K</i><sub>b</sub> 屬於乙酸根，所以乙酸根是較強的鹼。乙酸是較弱的酸，所以它的共軛鹼較強。</p>",
      misconception: {
        // EN (option A): It is the other way round. The stronger the acid, the weaker its conjugate base, because <i>K</i><sub>a</sub> × <i>K</i><sub>b</sub> = <i>K</i><sub>w</sub>.
        "0": "剛好相反。酸越強，共軛鹼越弱，因為 <i>K</i><sub>a</sub> × <i>K</i><sub>b</sub> = <i>K</i><sub>w</sub>。",
        // EN (option B): Weak acids differ in strength, so their conjugate bases differ too. Use p<i>K</i><sub>b</sub> = 14.00 − p<i>K</i><sub>a</sub>.
        "1": "弱酸的強度各不相同，所以它們的共軛鹼也不同。使用 p<i>K</i><sub>b</sub> = 14.00 − p<i>K</i><sub>a</sub>。",
        // EN (option C): The conclusion is right but the reason is wrong: ethanoic acid has the larger p<i>K</i><sub>a</sub>, so the <em>smaller</em> <i>K</i><sub>a</sub>.
        "2": "結論正確，但理由錯誤：乙酸的 p<i>K</i><sub>a</sub> 較大，所以它的 <i>K</i><sub>a</sub> <em>較小</em>。",
      },
    },

    // ── r3-1h-q006 · mcq · foundation · AHL · Reactivity 3.1.11 · 1 mark
    "r3-1h-q006": {
      // EN: <p>The conjugate acid of a weak base B has p<i>K</i><sub>a</sub> = 10.64 at 298 K. What is p<i>K</i><sub>b</sub> of B?</p>
      stem: "<p>弱鹼 B 的共軛酸在 298 K 的 p<i>K</i><sub>a</sub> 為 10.64。B 的 p<i>K</i><sub>b</sub> 是多少？</p>",
      options: [
        // EN: 10.64
        "10.64",
        // EN: 24.64
        "24.64",
        // EN: 2.3 × 10<sup>−11</sup>
        "2.3 × 10<sup>−11</sup>",
        // EN: 3.36
        "3.36",
      ],
      hints: [
        // EN: For a conjugate pair at 298 K: p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00.
        "在 298 K，一對共軛酸鹼：p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00。",
      ],
      // EN: <div class="worked__math">p<i>K</i><sub>b</sub> = 14.00 − 10.64 = <b>3.36</b></div>
      solution: "<div class=\"worked__math\">p<i>K</i><sub>b</sub> = 14.00 − 10.64 = <b>3.36</b></div>",
      misconception: {
        // EN (option A): p<i>K</i><sub>a</sub> and p<i>K</i><sub>b</sub> of a conjugate pair are only equal if both are 7.00. Here they add up to 14.00.
        "0": "一對共軛酸鹼的 p<i>K</i><sub>a</sub> 和 p<i>K</i><sub>b</sub> 只有在兩者同為 7.00 時才相等。這裏它們的和是 14.00。",
        // EN (option B): p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00, so subtract from 14.00, do not add.
        "1": "p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00，所以要從 14.00 減去，不是相加。",
        // EN (option C): That is <i>K</i><sub>a</sub> = 10<sup>−10.64</sup>, not a p<i>K</i><sub>b</sub>.
        "2": "那是 <i>K</i><sub>a</sub> = 10<sup>−10.64</sup>，不是 p<i>K</i><sub>b</sub>。",
      },
    },

    // ── r3-1h-q018 · numeric · exam · AHL · Reactivity 3.1.11 · 2 marks
    "r3-1h-q018": {
      // EN: <p>Benzoic acid, <span class="chem">C6H5COOH</span>, has p<i>K</i><sub>a</sub> = 4.20. Calculate <i>K</i><sub>b</sub> of the benzoate ion, <span class="chem">C6H5COO-</span>, at 298 K.</p>
      stem: "<p>苯甲酸 <span class=\"chem\">C6H5COOH</span> 的 p<i>K</i><sub>a</sub> = 4.20。計算 (calculate) 苯甲酸根離子 <span class=\"chem\">C6H5COO-</span> 在 298 K 的 <i>K</i><sub>b</sub>。</p>",
      hints: [
        // EN: p<i>K</i><sub>b</sub> = 14.00 − p<i>K</i><sub>a</sub>.
        "p<i>K</i><sub>b</sub> = 14.00 − p<i>K</i><sub>a</sub>。",
        // EN: <i>K</i><sub>b</sub> = 10<sup>−p<i>K</i><sub>b</sub></sup>.
        "<i>K</i><sub>b</sub> = 10<sup>−p<i>K</i><sub>b</sub></sup>.",
      ],
      // EN: <div class="worked__math">p<i>K</i><sub>b</sub> = 14.00 − 4.20 = 9.80</div><div class="worked__math"><i>K</i><sub>b</sub> = 10<sup>−9.80</sup> = <b>1.58 × 10<sup>−10</sup></b></div><p>Or: <i>K</i><sub>a</sub> = 10<sup>−4.20</sup> = 6.31 × 10<sup>−5</sup>, and <i>K</i><sub>b</sub> = <i>K</i><sub>w</sub> / <i>K</i><sub>a</sub> = 1.00 × 10<sup>−14</sup> / 6.31 × 10<sup>−5</sup> = 1.58 × 10<sup>−10</sup>.</p>
      solution: "<div class=\"worked__math\">p<i>K</i><sub>b</sub> = 14.00 − 4.20 = 9.80</div><div class=\"worked__math\"><i>K</i><sub>b</sub> = 10<sup>−9.80</sup> = <b>1.58 × 10<sup>−10</sup></b></div><p>或者：<i>K</i><sub>a</sub> = 10<sup>−4.20</sup> = 6.31 × 10<sup>−5</sup>，<i>K</i><sub>b</sub> = <i>K</i><sub>w</sub> / <i>K</i><sub>a</sub> = 1.00 × 10<sup>−14</sup> / 6.31 × 10<sup>−5</sup> = 1.58 × 10<sup>−10</sup>。</p>",
    },

    // ── r3-1h-q007 · multi · foundation · AHL · Reactivity 3.1.12 · 2 marks
    "r3-1h-q007": {
      // EN: <p>Which of these salts give an aqueous solution with a pH <strong>greater than 7</strong> at 298 K? Select all that apply.</p>
      stem: "<p>以下哪些鹽在 298 K 的水溶液 pH <strong>大於 7</strong>？選出所有適用的答案。</p>",
      options: [
        // EN: sodium ethanoate, <span class="chem">CH3COONa</span>
        "乙酸鈉 <span class=\"chem\">CH3COONa</span>",
        // EN: sodium carbonate, <span class="chem">Na2CO3</span>
        "碳酸鈉 <span class=\"chem\">Na2CO3</span>",
        // EN: ammonium chloride, <span class="chem">NH4Cl</span>
        "氯化銨 <span class=\"chem\">NH4Cl</span>",
        // EN: sodium chloride, <span class="chem">NaCl</span>
        "氯化鈉 <span class=\"chem\">NaCl</span>",
        // EN: sodium hydrogencarbonate, <span class="chem">NaHCO3</span>
        "碳酸氫鈉 <span class=\"chem\">NaHCO3</span>",
      ],
      hints: [
        // EN: Ask for each ion: is it the conjugate of a weak acid or a weak base? Only those ions react with water.
        "逐個離子問：它是弱酸或弱鹼的共軛物嗎？只有這些離子才會和水反應。",
        // EN: Anions of weak acids (CH<sub>3</sub>COO<sup>−</sup>, CO<sub>3</sub><sup>2−</sup>, HCO<sub>3</sub><sup>−</sup>) accept H<sup>+</sup> from water and make OH<sup>−</sup>.
        "弱酸的陰離子（CH<sub>3</sub>COO<sup>−</sup>、CO<sub>3</sub><sup>2−</sup>、HCO<sub>3</sub><sup>−</sup>）從水中接受 H<sup>+</sup>，產生 OH<sup>−</sup>。",
      ],
      // EN: <p>CH<sub>3</sub>COO<sup>−</sup>, CO<sub>3</sub><sup>2−</sup> and HCO<sub>3</sub><sup>−</sup> are conjugate bases of weak acids. Each accepts a proton from water and releases OH<sup>−</sup>, so these solutions are alkaline. NaHCO<sub>3</sub>(aq) is only weakly alkaline. NH<sub>4</sub>Cl is acidic and NaCl is neutral.</p>
      solution: "<p>CH<sub>3</sub>COO<sup>−</sup>、CO<sub>3</sub><sup>2−</sup> 和 HCO<sub>3</sub><sup>−</sup> 都是弱酸的共軛鹼。它們各自從水中接受質子，釋出 OH<sup>−</sup>，所以這些溶液是鹼性的。NaHCO<sub>3</sub>(aq) 只是弱鹼性。NH<sub>4</sub>Cl 是酸性，NaCl 是中性。</p>",
      misconception: {
        // EN (option C): NH<sub>4</sub><sup>+</sup> is the conjugate acid of a weak base. It donates H<sup>+</sup> to water, so the solution is acidic.
        "2": "NH<sub>4</sub><sup>+</sup> 是弱鹼的共軛酸。它把 H<sup>+</sup> 給予水，所以溶液是酸性的。",
        // EN (option D): Na<sup>+</sup> and Cl<sup>−</sup> come from a strong base and a strong acid. Neither reacts with water, so the solution is neutral.
        "3": "Na<sup>+</sup> 和 Cl<sup>−</sup> 分別來自強鹼和強酸。兩者都不會和水反應，所以溶液是中性的。",
      },
    },

    // ── r3-1h-q008 · mcq · foundation · AHL · Reactivity 3.1.12 · 1 mark
    "r3-1h-q008": {
      // EN: <p>Which equation shows why a solution of ammonium chloride is acidic?</p>
      stem: "<p>以下哪一個方程式說明為甚麼氯化銨溶液是酸性的？</p>",
      options: [
        // EN: <span class="chem">NH4Cl(aq) -> NH4+(aq) + Cl-(aq)</span>
        "<span class=\"chem\">NH4Cl(aq) -> NH4+(aq) + Cl-(aq)</span>",
        // EN: <span class="chem">Cl-(aq) + H2O(l) <=> HCl(aq) + OH-(aq)</span>
        "<span class=\"chem\">Cl-(aq) + H2O(l) <=> HCl(aq) + OH-(aq)</span>",
        // EN: <span class="chem">NH3(aq) + H2O(l) <=> NH4+(aq) + OH-(aq)</span>
        "<span class=\"chem\">NH3(aq) + H2O(l) <=> NH4+(aq) + OH-(aq)</span>",
        // EN: <span class="chem">NH4+(aq) + H2O(l) <=> NH3(aq) + H3O+(aq)</span>
        "<span class=\"chem\">NH4+(aq) + H2O(l) <=> NH3(aq) + H3O+(aq)</span>",
      ],
      hints: [
        // EN: Which ion is the conjugate of a weak species? That ion reacts with water.
        "哪一個離子是弱物質的共軛物？那個離子會和水反應。",
      ],
      // EN: <p>NH<sub>4</sub><sup>+</sup> is the conjugate acid of the weak base NH<sub>3</sub>. It donates a proton to water: <span class="chem">NH4+ + H2O <=> NH3 + H3O+</span>. The H<sub>3</sub>O<sup>+</sup> lowers the pH below 7.</p>
      solution: "<p>NH<sub>4</sub><sup>+</sup> 是弱鹼 NH<sub>3</sub> 的共軛酸。它把質子給予水：<span class=\"chem\">NH4+ + H2O <=> NH3 + H3O+</span>。H<sub>3</sub>O<sup>+</sup> 令 pH 低於 7。</p>",
      misconception: {
        // EN (option A): This only shows the salt dissolving into ions. It produces no H<sup>+</sup>, so it cannot explain the acidity.
        "0": "這只是表示鹽溶解成離子。它沒有產生 H<sup>+</sup>，所以不能解釋酸性。",
        // EN (option B): Cl<sup>−</sup> is the conjugate base of a strong acid. It is too weak a base to take a proton from water. (This equation would also make the solution alkaline.)
        "1": "Cl<sup>−</sup> 是強酸的共軛鹼。它的鹼性太弱，不能從水中取得質子。（這個方程式還會令溶液呈鹼性。）",
        // EN (option C): This is ammonia acting as a base. It makes OH<sup>−</sup>, not H<sub>3</sub>O<sup>+</sup>.
        "2": "這是氨作為鹼。它產生 OH<sup>−</sup>，不是 H<sub>3</sub>O<sup>+</sup>。",
      },
    },

    // ── r3-1h-q019 · short · exam · AHL · Reactivity 3.1.12 · 2 marks
    "r3-1h-q019": {
      // EN: <p>A solution of sodium carbonate, <span class="chem">Na2CO3</span>, has a pH of about 11. Explain this, with an equation.</p>
      stem: "<p>碳酸鈉 <span class=\"chem\">Na2CO3</span> 溶液的 pH 約為 11。用方程式解釋 (explain) 這個現象。</p>",
      hints: [
        // EN: Which ion comes from a weak acid?
        "哪一個離子來自弱酸？",
        // EN: Show that ion taking H<sup>+</sup> from H<sub>2</sub>O.
        "寫出那個離子從 H<sub>2</sub>O 取得 H<sup>+</sup>。",
      ],
      // EN: <p>The carbonate ion hydrolyses: it accepts a proton from water. <span class="chem">CO3^2- + H2O <=> HCO3- + OH-</span>. The OH<sup>−</sup> produced makes the solution alkaline. Do not write H<sup>+</sup> as a product: a carbonate cannot make the solution acidic.</p>
      solution: "<p>碳酸根離子發生水解：它從水中接受質子。<span class=\"chem\">CO3^2- + H2O <=> HCO3- + OH-</span>。產生的 OH<sup>−</sup> 令溶液呈鹼性。不要把 H<sup>+</sup> 寫成生成物：碳酸根不可能令溶液呈酸性。</p>",
      // EN: <p><span class="chem">CO3^2-(aq) + H2O(l) <=> HCO3-(aq) + OH-(aq)</span>. The carbonate ion is the conjugate base of a weak acid (HCO<sub>3</sub><sup>−</sup>). It accepts a proton from water, which releases OH<sup>−</sup> ions, so [OH<sup>−</sup>] &gt; [H<sup>+</sup>]. Na<sup>+</sup> does not react with water.</p>
      answer: "<p><span class=\"chem\">CO3^2-(aq) + H2O(l) <=> HCO3-(aq) + OH-(aq)</span>。碳酸根離子是弱酸 (HCO<sub>3</sub><sup>−</sup>) 的共軛鹼。它從水中接受質子，釋出 OH<sup>−</sup> 離子，所以 [OH<sup>−</sup>] &gt; [H<sup>+</sup>]。Na<sup>+</sup> 不會和水反應。</p>",
      markscheme: [
        // EN: Equation: CO<sub>3</sub><sup>2−</sup> + H<sub>2</sub>O ⇌ HCO<sub>3</sub><sup>−</sup> + OH<sup>−</sup> (water must be a reactant; equilibrium or single arrow accepted).
        "方程式：CO<sub>3</sub><sup>2−</sup> + H<sub>2</sub>O ⇌ HCO<sub>3</sub><sup>−</sup> + OH<sup>−</sup>（水必須是反應物；接受平衡箭號或單箭號）。",
        // EN: CO<sub>3</sub><sup>2−</sup> is a (Brønsted–Lowry) base / conjugate base of a weak acid that accepts a proton from water, producing OH<sup>−</sup> ions (so [OH<sup>−</sup>] &gt; [H<sup>+</sup>]).
        "CO<sub>3</sub><sup>2−</sup> 是（布忍斯特–勞里）鹼／弱酸的共軛鹼，從水中接受質子，產生 OH<sup>−</sup> 離子（所以 [OH<sup>−</sup>] &gt; [H<sup>+</sup>]）。",
      ],
    },

    // ── r3-1h-q020 · mcq · exam · AHL · Reactivity 3.1.12 · 1 mark
    "r3-1h-q020": {
      // EN: <p>Solutions of four salts have the same concentration. Which solution has the <strong>lowest</strong> pH? (p<i>K</i><sub>a</sub> values: HCOOH 3.75, CH<sub>3</sub>COOH 4.76; p<i>K</i><sub>b</sub>(<span class="chem">NH3</span>) = 4.75)</p>
      stem: "<p>四種鹽的溶液濃度相同。哪一個溶液的 pH <strong>最低</strong>？（p<i>K</i><sub>a</sub> 值：HCOOH 3.75，CH<sub>3</sub>COOH 4.76；p<i>K</i><sub>b</sub>(<span class=\"chem\">NH3</span>) = 4.75）</p>",
      options: [
        // EN: NH<sub>4</sub>NO<sub>3</sub>
        "NH<sub>4</sub>NO<sub>3</sub>",
        // EN: KNO<sub>3</sub>
        "KNO<sub>3</sub>",
        // EN: HCOONa
        "HCOONa",
        // EN: CH<sub>3</sub>COONa
        "CH<sub>3</sub>COONa",
      ],
      hints: [
        // EN: Decide for each salt: acidic, neutral or alkaline?
        "逐一判斷每種鹽：酸性、中性還是鹼性？",
      ],
      // EN: <p>NH<sub>4</sub><sup>+</sup> (conjugate acid of a weak base) donates H<sup>+</sup> to water: acidic. KNO<sub>3</sub>: neutral. HCOONa and CH<sub>3</sub>COONa: alkaline. Lowest pH: <b>NH<sub>4</sub>NO<sub>3</sub></b>.</p>
      solution: "<p>NH<sub>4</sub><sup>+</sup>（弱鹼的共軛酸）把 H<sup>+</sup> 給予水：酸性。KNO<sub>3</sub>：中性。HCOONa 和 CH<sub>3</sub>COONa：鹼性。pH 最低的是 <b>NH<sub>4</sub>NO<sub>3</sub></b>。</p>",
      misconception: {
        // EN (option B): K<sup>+</sup> and NO<sub>3</sub><sup>−</sup> come from a strong base and a strong acid, so this solution is neutral (pH 7). One of the others is acidic.
        "1": "K<sup>+</sup> 和 NO<sub>3</sub><sup>−</sup> 分別來自強鹼和強酸，所以這個溶液是中性的 (pH 7)。其他選項中有一個是酸性的。",
        // EN (option C): HCOO<sup>−</sup> is a base: it makes the solution alkaline, so its pH is above 7.
        "2": "HCOO<sup>−</sup> 是鹼：它令溶液呈鹼性，所以 pH 高於 7。",
        // EN (option D): CH<sub>3</sub>COO<sup>−</sup> is a base, slightly stronger than HCOO<sup>−</sup>, so this solution has the highest pH of the four.
        "3": "CH<sub>3</sub>COO<sup>−</sup> 是鹼，比 HCOO<sup>−</sup> 稍強，所以這個溶液是四個之中 pH 最高的。",
      },
    },

    // ── r3-1h-q034 · numeric · challenge · AHL · Reactivity 3.1.12 · 3 marks
    "r3-1h-q034": {
      // EN: <p>Calculate the pH of 0.150 <span class="unit">mol dm-3</span> ammonium chloride, <span class="chem">NH4Cl</span>, at 298 K. p<i>K</i><sub>b</sub>(<span class="chem">NH3</span>) = 4.75. Give the pH to 2 decimal places.</p>
      stem: "<p>計算 (calculate) 298 K 時 0.150 <span class=\"unit\">mol dm-3</span> 氯化銨 <span class=\"chem\">NH4Cl</span> 的 pH。p<i>K</i><sub>b</sub>(<span class=\"chem\">NH3</span>) = 4.75。pH 寫到小數點後 2 位。</p>",
      hints: [
        // EN: NH<sub>4</sub><sup>+</sup> is a weak acid. Find its p<i>K</i><sub>a</sub> from p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00.
        "NH<sub>4</sub><sup>+</sup> 是弱酸。由 p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00 求它的 p<i>K</i><sub>a</sub>。",
        // EN: Then treat it exactly like a weak acid: [H<sup>+</sup>] = √(<i>K</i><sub>a</sub> × 0.150).
        "然後完全像弱酸那樣處理：[H<sup>+</sup>] = √(<i>K</i><sub>a</sub> × 0.150)。",
      ],
      // EN: <div class="worked__math">p<i>K</i><sub>a</sub>(NH<sub>4</sub><sup>+</sup>) = 14.00 − 4.75 = 9.25</div><div class="worked__math"><i>K</i><sub>a</sub> = 10<sup>−9.25</sup> = 5.62 × 10<sup>−10</sup></div><div class="worked__math">[H<sup>+</sup>] = √(5.62 × 10<sup>−10</sup> × 0.150) = 9.18 × 10<sup>−6</sup> <span class="unit">mol dm-3</span></div><div class="worked__math">pH = <b>5.04</b></div>
      solution: "<div class=\"worked__math\">p<i>K</i><sub>a</sub>(NH<sub>4</sub><sup>+</sup>) = 14.00 − 4.75 = 9.25</div><div class=\"worked__math\"><i>K</i><sub>a</sub> = 10<sup>−9.25</sup> = 5.62 × 10<sup>−10</sup></div><div class=\"worked__math\">[H<sup>+</sup>] = √(5.62 × 10<sup>−10</sup> × 0.150) = 9.18 × 10<sup>−6</sup> <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">pH = <b>5.04</b></div>",
    },

    // ── r3-1h-q041 · numeric · challenge · AHL · Reactivity 3.1.11 · 3 marks
    "r3-1h-q041": {
      // EN: <p>A 0.100 <span class="unit">mol dm-3</span> solution of the sodium salt NaA of a weak acid HA has a pH of 8.60 at 298 K. Calculate <i>K</i><sub>a</sub> of HA.</p>
      stem: "<p>弱酸 HA 的鈉鹽 NaA 的 0.100 <span class=\"unit\">mol dm-3</span> 溶液，在 298 K 的 pH 為 8.60。計算 (calculate) HA 的 <i>K</i><sub>a</sub>。</p>",
      hints: [
        // EN: A<sup>−</sup> + H<sub>2</sub>O ⇌ HA + OH<sup>−</sup>. Find [OH<sup>−</sup>] from the pH, then <i>K</i><sub>b</sub> of A<sup>−</sup>.
        "A<sup>−</sup> + H<sub>2</sub>O ⇌ HA + OH<sup>−</sup>。由 pH 求 [OH<sup>−</sup>]，再求 A<sup>−</sup> 的 <i>K</i><sub>b</sub>。",
        // EN: Finally <i>K</i><sub>a</sub> = <i>K</i><sub>w</sub> / <i>K</i><sub>b</sub>.
        "最後 <i>K</i><sub>a</sub> = <i>K</i><sub>w</sub> / <i>K</i><sub>b</sub>。",
      ],
      // EN: <div class="worked__math">pOH = 14.00 − 8.60 = 5.40, so [OH<sup>−</sup>] = 10<sup>−5.40</sup> = 3.98 × 10<sup>−6</sup> <span class="unit">mol dm-3</span></div><div class="worked__math"><i>K</i><sub>b</sub>(A<sup>−</sup>) = (3.98 × 10<sup>−6</sup>)<sup>2</sup> / 0.100 = 1.58 × 10<sup>−10</sup></div><div class="worked__math"><i>K</i><sub>a</sub>(HA) = 1.00 × 10<sup>−14</sup> / 1.58 × 10<sup>−10</sup> = <b>6.31 × 10<sup>−5</sup></b></div><p>This is p<i>K</i><sub>a</sub> = 4.20, the value for benzoic acid.</p>
      solution: "<div class=\"worked__math\">pOH = 14.00 − 8.60 = 5.40，所以 [OH<sup>−</sup>] = 10<sup>−5.40</sup> = 3.98 × 10<sup>−6</sup> <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\"><i>K</i><sub>b</sub>(A<sup>−</sup>) = (3.98 × 10<sup>−6</sup>)<sup>2</sup> / 0.100 = 1.58 × 10<sup>−10</sup></div><div class=\"worked__math\"><i>K</i><sub>a</sub>(HA) = 1.00 × 10<sup>−14</sup> / 1.58 × 10<sup>−10</sup> = <b>6.31 × 10<sup>−5</sup></b></div><p>這相當於 p<i>K</i><sub>a</sub> = 4.20，即苯甲酸的數值。</p>",
    },

    // ── r3-1h-q009 · mcq · foundation · AHL · Reactivity 3.1.13 · 1 mark
    "r3-1h-q009": {
      // EN: <p>Ethanoic acid is titrated with sodium hydroxide solution. What is the pH at the equivalence point?</p>
      stem: "<p>乙酸被氫氧化鈉溶液滴定。當量點的 pH 是多少？</p>",
      options: [
        // EN: greater than 7
        "大於 7",
        // EN: exactly 7
        "剛好是 7",
        // EN: less than 7
        "小於 7",
        // EN: equal to the p<i>K</i><sub>a</sub> of ethanoic acid
        "等於乙酸的 p<i>K</i><sub>a</sub>",
      ],
      hints: [
        // EN: At equivalence the flask holds only the salt, CH<sub>3</sub>COONa, and water. Is that salt acidic, neutral or basic?
        "在當量點，錐形瓶中只有鹽 CH<sub>3</sub>COONa 和水。那種鹽是酸性、中性還是鹼性？",
      ],
      // EN: <p>At equivalence the solution contains CH<sub>3</sub>COO<sup>−</sup>, a weak base: <span class="chem">CH3COO- + H2O <=> CH3COOH + OH-</span>. So the pH is above 7 (about 8.7 for 0.1 <span class="unit">mol dm-3</span> solutions).</p>
      solution: "<p>在當量點，溶液含有 CH<sub>3</sub>COO<sup>−</sup>，它是弱鹼：<span class=\"chem\">CH3COO- + H2O <=> CH3COOH + OH-</span>。所以 pH 高於 7（0.1 <span class=\"unit\">mol dm-3</span> 的溶液約為 8.7）。</p>",
      misconception: {
        // EN (option B): Only a strong acid–strong base titration reaches equivalence at pH 7. Here the flask then holds sodium ethanoate, which is basic.
        "1": "只有強酸與強鹼的滴定，當量點才在 pH 7。這裏錐形瓶中是乙酸鈉，它是鹼性的。",
        // EN (option C): A pH below 7 at equivalence is typical of a strong acid with a weak base, where the salt contains NH<sub>4</sub><sup>+</sup>.
        "2": "當量點 pH 低於 7，是強酸與弱鹼的典型情況，那裏的鹽含有 NH<sub>4</sub><sup>+</sup>。",
        // EN (option D): pH = p<i>K</i><sub>a</sub> at the <em>half</em>-equivalence point, when half of the acid has been neutralized.
        "3": "pH = p<i>K</i><sub>a</sub> 發生在<em>半</em>當量點，即一半的酸已被中和的時候。",
      },
    },

    // ── r3-1h-q021 · mcq · exam · AHL · Reactivity 3.1.13 · 1 mark
    "r3-1h-q021": {
      // EN: <p>A pH curve starts at pH 1.0. The pH changes sharply from about 3 to about 7 at the equivalence point, which is at pH 5.3. After equivalence the pH levels off at about 9. Which titration does it show?</p>
      stem: "<p>某條 pH 曲線由 pH 1.0 開始。在當量點（pH 5.3）處，pH 由約 3 急升至約 7。當量點之後，pH 趨於平穩，約為 9。它顯示的是哪一個滴定？</p>",
      options: [
        // EN: A strong base added to a strong acid
        "把強鹼加入強酸",
        // EN: A strong base added to a weak acid
        "把強鹼加入弱酸",
        // EN: A weak base added to a strong acid
        "把弱鹼加入強酸",
        // EN: A weak base added to a weak acid
        "把弱鹼加入弱酸",
      ],
      hints: [
        // EN: The start tells you about the acid in the flask. The level reached at the end tells you about the base.
        "起點告訴你錐形瓶中的酸是甚麼。最後到達的水平告訴你鹼是甚麼。",
        // EN: Equivalence below 7 means the salt formed is acidic.
        "當量點低於 7，表示生成的鹽是酸性的。",
      ],
      // EN: <p>Start at pH 1.0: a strong acid in the flask. Equivalence at 5.3 (below 7) and a final pH of only about 9: the base is weak (the excess NH<sub>3</sub> and NH<sub>4</sub><sup>+</sup> form a buffer). So it is a <b>weak base added to a strong acid</b>.</p>
      solution: "<p>由 pH 1.0 開始：錐形瓶中是強酸。當量點在 5.3（低於 7），而最後 pH 只有約 9：鹼是弱鹼（過量的 NH<sub>3</sub> 和 NH<sub>4</sub><sup>+</sup> 形成緩衝溶液）。所以這是<b>把弱鹼加入強酸</b>。</p>",
      misconception: {
        // EN (option A): With a strong base the equivalence point would be at pH 7 and the final pH would be about 12–13.
        "0": "如果是強鹼，當量點會在 pH 7，最後 pH 會約為 12–13。",
        // EN (option B): A weak acid starts near pH 3, not pH 1, and its equivalence point is above 7.
        "1": "弱酸的起始 pH 約為 3，不是 1，而且它的當量點高於 7。",
        // EN (option D): A weak acid would start near pH 3, and a weak acid–weak base curve has no sharp jump at all.
        "3": "弱酸的起始 pH 約為 3，而弱酸與弱鹼的曲線完全沒有急升部分。",
      },
    },

    // ── r3-1h-q022 · numeric · exam · AHL · Reactivity 3.1.13 · 2 marks
    "r3-1h-q022": {
      // EN: <p>20.0 <span class="unit">cm3</span> of a weak monoprotic acid is titrated with sodium hydroxide. The equivalence point is at 16.40 <span class="unit">cm3</span>. After 8.20 <span class="unit">cm3</span> of the alkali has been added, the pH is 4.87.</p><p>Determine <i>K</i><sub>a</sub> of the acid.</p>
      stem: "<p>20.0 <span class=\"unit\">cm3</span> 的一元弱酸被氫氧化鈉滴定。當量點在 16.40 <span class=\"unit\">cm3</span>。加入 8.20 <span class=\"unit\">cm3</span> 鹼之後，pH 是 4.87。</p><p>求出 (determine) 這種酸的 <i>K</i><sub>a</sub>。</p>",
      hints: [
        // EN: 8.20 <span class="unit">cm3</span> is exactly half of 16.40 <span class="unit">cm3</span>. What is special about that point?
        "8.20 <span class=\"unit\">cm3</span> 剛好是 16.40 <span class=\"unit\">cm3</span> 的一半。那一點有甚麼特別？",
        // EN: At half-equivalence, [HA] = [A<sup>−</sup>], so pH = p<i>K</i><sub>a</sub>.
        "在半當量點，[HA] = [A<sup>−</sup>]，所以 pH = p<i>K</i><sub>a</sub>。",
      ],
      // EN: <div class="worked__math">8.20 = ½ × 16.40, so this is the half-equivalence point: p<i>K</i><sub>a</sub> = pH = 4.87</div><div class="worked__math"><i>K</i><sub>a</sub> = 10<sup>−4.87</sup> = <b>1.35 × 10<sup>−5</sup></b></div><p>Why: half of the HA has become A<sup>−</sup>, so [HA] = [A<sup>−</sup>] and <i>K</i><sub>a</sub> = [H<sup>+</sup>][A<sup>−</sup>]/[HA] = [H<sup>+</sup>].</p>
      solution: "<div class=\"worked__math\">8.20 = ½ × 16.40，所以這是半當量點：p<i>K</i><sub>a</sub> = pH = 4.87</div><div class=\"worked__math\"><i>K</i><sub>a</sub> = 10<sup>−4.87</sup> = <b>1.35 × 10<sup>−5</sup></b></div><p>原因：一半的 HA 已變成 A<sup>−</sup>，所以 [HA] = [A<sup>−</sup>]，<i>K</i><sub>a</sub> = [H<sup>+</sup>][A<sup>−</sup>]/[HA] = [H<sup>+</sup>]。</p>",
    },

    // ── r3-1h-q023 · multi · exam · AHL · Reactivity 3.1.13 · 2 marks
    "r3-1h-q023": {
      // EN: <p>Which statements describe the pH curve when 0.10 <span class="unit">mol dm-3</span> sodium hydroxide is added to 25 <span class="unit">cm3</span> of 0.10 <span class="unit">mol dm-3</span> ethanoic acid? Select all that apply.</p>
      stem: "<p>把 0.10 <span class=\"unit\">mol dm-3</span> 氫氧化鈉加入 25 <span class=\"unit\">cm3</span> 的 0.10 <span class=\"unit\">mol dm-3</span> 乙酸中，以下哪些陳述描述 (describe) 這條 pH 曲線？選出所有適用的答案。</p>",
      options: [
        // EN: The initial pH is higher than for 0.10 <span class="unit">mol dm-3</span> hydrochloric acid.
        "起始 pH 比 0.10 <span class=\"unit\">mol dm-3</span> 氫氯酸的高。",
        // EN: There is a buffer region before the equivalence point.
        "當量點之前有緩衝區。",
        // EN: The pH at the equivalence point is 7.
        "當量點的 pH 是 7。",
        // EN: The pH halfway to the equivalence point equals the p<i>K</i><sub>a</sub> of ethanoic acid.
        "到達當量點一半時的 pH，等於乙酸的 p<i>K</i><sub>a</sub>。",
        // EN: The steep section at equivalence is longer than for hydrochloric acid.
        "當量點處的陡峭部分比氫氯酸的長。",
      ],
      hints: [
        // EN: A weak acid is only slightly ionized at the start.
        "弱酸在起始時只有輕微電離。",
        // EN: Think about what is in the flask halfway, and at the end.
        "想想錐形瓶中途和最後有甚麼。",
      ],
      // EN: <p>Correct: higher starting pH (about 2.9, weak acid); a buffer region (ethanoic acid and ethanoate both present); pH = p<i>K</i><sub>a</sub> at half-equivalence. Wrong: equivalence is above 7, and the vertical section is shorter (about pH 7 to 11) than for a strong acid (about 3 to 11).</p>
      solution: "<p>正確：起始 pH 較高（約 2.9，弱酸）；有緩衝區（乙酸和乙酸根同時存在）；在半當量點 pH = p<i>K</i><sub>a</sub>。錯誤：當量點高於 7，而且垂直部分較短（約 pH 7 至 11），比強酸的（約 3 至 11）短。</p>",
      misconception: {
        // EN (option C): The salt formed, sodium ethanoate, is basic, so the equivalence point is above 7 (about 8.7).
        "2": "生成的鹽乙酸鈉是鹼性的，所以當量點高於 7（約 8.7）。",
        // EN (option E): The steep section is shorter: it starts higher, around pH 7, because of the buffer before it.
        "4": "陡峭部分較短：因為前面有緩衝區，它由較高的位置（約 pH 7）開始。",
      },
    },

    // ── r3-1h-q035 · short · challenge · AHL · Reactivity 3.1.13 · 4 marks
    "r3-1h-q035": {
      // EN: <p>25.0 <span class="unit">cm3</span> of 0.100 <span class="unit">mol dm-3</span> aqueous ammonia is titrated with 0.100 <span class="unit">mol dm-3</span> hydrochloric acid. p<i>K</i><sub>b</sub>(<span class="chem">NH3</span>) = 4.75.</p><p>Describe the main features of the pH curve. Include the approximate initial pH, the volume and pH region of the equivalence point, the buffer region, and the pH at half-equivalence.</p>
      stem: "<p>用 0.100 <span class=\"unit\">mol dm-3</span> 氫氯酸滴定 25.0 <span class=\"unit\">cm3</span> 的 0.100 <span class=\"unit\">mol dm-3</span> 氨水。p<i>K</i><sub>b</sub>(<span class=\"chem\">NH3</span>) = 4.75。</p><p>描述 (describe) 這條 pH 曲線的主要特徵。要包括大約的起始 pH、當量點的體積和 pH 範圍、緩衝區，以及半當量點的 pH。</p>",
      hints: [
        // EN: Equal concentrations and 1:1 reaction: equivalence at the same volume as in the flask.
        "濃度相同，反應比例是 1:1：當量點的體積與錐形瓶中溶液的體積相同。",
        // EN: At half-equivalence, [NH<sub>3</sub>] = [NH<sub>4</sub><sup>+</sup>], so pOH = p<i>K</i><sub>b</sub>.
        "在半當量點，[NH<sub>3</sub>] = [NH<sub>4</sub><sup>+</sup>]，所以 pOH = p<i>K</i><sub>b</sub>。",
      ],
      // EN: <p>Initial pH: [OH<sup>−</sup>] = √(10<sup>−4.75</sup> × 0.100) = 1.33 × 10<sup>−3</sup>, pOH 2.88, pH 11.12. Half-equivalence (12.5 cm<sup>3</sup>): pH = 14.00 − 4.75 = 9.25. Equivalence (25.0 cm<sup>3</sup>): only NH<sub>4</sub>Cl, acidic, pH about 5.3. Then the curve levels off at about pH 1.5–2.</p>
      solution: "<p>起始 pH：[OH<sup>−</sup>] = √(10<sup>−4.75</sup> × 0.100) = 1.33 × 10<sup>−3</sup>，pOH 2.88，pH 11.12。半當量點 (12.5 cm<sup>3</sup>)：pH = 14.00 − 4.75 = 9.25。當量點 (25.0 cm<sup>3</sup>)：只有 NH<sub>4</sub>Cl，酸性，pH 約為 5.3。之後曲線趨於平穩，pH 約為 1.5–2。</p>",
      // EN: <p>The curve falls as acid is added. Initial pH about 11.1 (weak base). Buffer region from a few cm<sup>3</sup> to about 22 <span class="unit">cm3</span>, where NH<sub>3</sub> and NH<sub>4</sub><sup>+</sup> are both present. At 12.5 <span class="unit">cm3</span> (half-equivalence), pOH = p<i>K</i><sub>b</sub> = 4.75, so pH = 9.25. Equivalence at 25.0 <span class="unit">cm3</span>, at a pH below 7 (about 5.3), because NH<sub>4</sub><sup>+</sup> is acidic. After equivalence the pH falls towards about 1.5–2 (excess strong acid).</p>
      answer: "<p>曲線隨着酸的加入而下降。起始 pH 約為 11.1（弱鹼）。緩衝區由加入數 cm<sup>3</sup> 起，到約 22 <span class=\"unit\">cm3</span>，這時 NH<sub>3</sub> 和 NH<sub>4</sub><sup>+</sup> 同時存在。在 12.5 <span class=\"unit\">cm3</span>（半當量點），pOH = p<i>K</i><sub>b</sub> = 4.75，所以 pH = 9.25。當量點在 25.0 <span class=\"unit\">cm3</span>，pH 低於 7（約 5.3），因為 NH<sub>4</sub><sup>+</sup> 是酸性的。當量點之後，pH 下降至約 1.5–2（過量的強酸）。</p>",
      markscheme: [
        // EN: Starts at about pH 11 (weak base, accept 10.5–11.5) and the pH falls.
        "由約 pH 11 開始（弱鹼，接受 10.5–11.5），pH 下降。",
        // EN: Equivalence point at 25.0 cm<sup>3</sup> with pH below 7 (accept about 5–5.5).
        "當量點在 25.0 cm<sup>3</sup>，pH 低於 7（接受約 5–5.5）。",
        // EN: Buffer region before equivalence (NH<sub>3</sub>/NH<sub>4</sub><sup>+</sup> both present).
        "當量點之前有緩衝區（NH<sub>3</sub>/NH<sub>4</sub><sup>+</sup> 同時存在）。",
        // EN: At 12.5 cm<sup>3</sup>, pOH = p<i>K</i><sub>b</sub> = 4.75, so pH ≈ 9.25.
        "在 12.5 cm<sup>3</sup>，pOH = p<i>K</i><sub>b</sub> = 4.75，所以 pH ≈ 9.25。",
      ],
    },

    // ── r3-1h-q036 · numeric · challenge · AHL · Reactivity 3.1.10 · 4 marks
    "r3-1h-q036": {
      // EN: <p>25.00 <span class="unit">cm3</span> of a weak monoprotic acid needs 21.50 <span class="unit">cm3</span> of 0.120 <span class="unit">mol dm-3</span> sodium hydroxide to reach the equivalence point. The pH of the acid before any alkali was added was 2.92.</p><p>Calculate <i>K</i><sub>a</sub> of the acid.</p>
      stem: "<p>25.00 <span class=\"unit\">cm3</span> 的一元弱酸，需要 21.50 <span class=\"unit\">cm3</span> 的 0.120 <span class=\"unit\">mol dm-3</span> 氫氧化鈉才到達當量點。在未加入任何鹼之前，這種酸的 pH 是 2.92。</p><p>計算 (calculate) 這種酸的 <i>K</i><sub>a</sub>。</p>",
      hints: [
        // EN: First find the concentration of the acid from the titration: <i>n</i>(NaOH) = <i>n</i>(HA).
        "先由滴定求出酸的濃度：<i>n</i>(NaOH) = <i>n</i>(HA)。",
        // EN: Then [H<sup>+</sup>] = 10<sup>−2.92</sup> and <i>K</i><sub>a</sub> = [H<sup>+</sup>]<sup>2</sup> / [HA].
        "然後 [H<sup>+</sup>] = 10<sup>−2.92</sup>，<i>K</i><sub>a</sub> = [H<sup>+</sup>]<sup>2</sup> / [HA]。",
      ],
      // EN: <div class="worked__math"><i>n</i>(NaOH) = 0.120 × 0.02150 = 2.58 × 10<sup>−3</sup> mol = <i>n</i>(HA)</div><div class="worked__math">[HA] = 2.58 × 10<sup>−3</sup> / 0.02500 = 0.1032 <span class="unit">mol dm-3</span></div><div class="worked__math">[H<sup>+</sup>] = 10<sup>−2.92</sup> = 1.202 × 10<sup>−3</sup> <span class="unit">mol dm-3</span></div><div class="worked__math"><i>K</i><sub>a</sub> = (1.202 × 10<sup>−3</sup>)<sup>2</sup> / 0.1032 = <b>1.40 × 10<sup>−5</sup></b></div>
      solution: "<div class=\"worked__math\"><i>n</i>(NaOH) = 0.120 × 0.02150 = 2.58 × 10<sup>−3</sup> mol = <i>n</i>(HA)</div><div class=\"worked__math\">[HA] = 2.58 × 10<sup>−3</sup> / 0.02500 = 0.1032 <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">[H<sup>+</sup>] = 10<sup>−2.92</sup> = 1.202 × 10<sup>−3</sup> <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\"><i>K</i><sub>a</sub> = (1.202 × 10<sup>−3</sup>)<sup>2</sup> / 0.1032 = <b>1.40 × 10<sup>−5</sup></b></div>",
    },

    // ── r3-1h-q010 · mcq · foundation · AHL · Reactivity 3.1.14 · 1 mark
    "r3-1h-q010": {
      // EN: <p>Which statement about an acid–base indicator, HIn, is correct?</p>
      stem: "<p>關於酸鹼指示劑 HIn，以下哪項陳述是正確的？</p>",
      options: [
        // EN: It is a strong acid that changes colour when it is neutralized.
        "它是強酸，在被中和時變色。",
        // EN: It is a weak acid, and HIn and In<sup>−</sup> have different colours.
        "它是弱酸，HIn 和 In<sup>−</sup> 的顏色不同。",
        // EN: It changes colour at pH 7 in every titration.
        "在每個滴定中，它都在 pH 7 變色。",
        // EN: Its colour depends on its own concentration, not on the pH.
        "它的顏色取決於它自己的濃度，而不是 pH。",
      ],
      hints: [
        // EN: Write the equilibrium HIn ⇌ H<sup>+</sup> + In<sup>−</sup>.
        "寫出平衡 HIn ⇌ H<sup>+</sup> + In<sup>−</sup>。",
      ],
      // EN: <p>An indicator is a weak acid: <span class="chem">HIn <=> H+ + In-</span>. The two forms have different colours, and the position of the equilibrium depends on [H<sup>+</sup>].</p>
      solution: "<p>指示劑是弱酸：<span class=\"chem\">HIn <=> H+ + In-</span>。兩種形式的顏色不同，平衡的位置取決於 [H<sup>+</sup>]。</p>",
      misconception: {
        // EN (option A): An indicator must be a weak acid, so that both HIn and In<sup>−</sup> are present in an equilibrium that shifts with pH.
        "0": "指示劑必須是弱酸，這樣 HIn 和 In<sup>−</sup> 才會同時存在於一個隨 pH 移動的平衡中。",
        // EN (option C): Each indicator changes colour at a pH close to its own p<i>K</i><sub>a</sub>, which can be far from 7 (methyl orange about 3.7, phenolphthalein about 9.6).
        "2": "每種指示劑都在接近它自己 p<i>K</i><sub>a</sub> 的 pH 變色，這可以離 7 很遠（甲基橙約 3.7，酚酞約 9.6）。",
        // EN (option D): The colour depends on the ratio [In<sup>−</sup>]/[HIn], which is set by [H<sup>+</sup>].
        "3": "顏色取決於比例 [In<sup>−</sup>]/[HIn]，而這個比例由 [H<sup>+</sup>] 決定。",
      },
    },

    // ── r3-1h-q025 · short · exam · AHL · Reactivity 3.1.14 · 3 marks
    "r3-1h-q025": {
      // EN: <p>Methyl orange is a weak acid, HIn. HIn is red and In<sup>−</sup> is yellow. Explain why methyl orange is red in a solution of pH 2 and yellow in a solution of pH 6.</p>
      stem: "<p>甲基橙是弱酸 HIn。HIn 是紅色，In<sup>−</sup> 是黃色。解釋 (explain) 為甚麼甲基橙在 pH 2 的溶液中是紅色，在 pH 6 的溶液中是黃色。</p>",
      hints: [
        // EN: Write the equilibrium, then use Le Chatelier’s principle.
        "寫出平衡，然後使用勒沙特列原理。",
      ],
      // EN: <p>Increasing [H<sup>+</sup>] pushes the equilibrium to the left (more HIn). Decreasing [H<sup>+</sup>] pulls it to the right (more In<sup>−</sup>). The colour changes over about one pH unit either side of p<i>K</i><sub>a</sub> (3.7), where neither form dominates.</p>
      solution: "<p>增加 [H<sup>+</sup>] 令平衡向左移（HIn 增多）。減少 [H<sup>+</sup>] 令平衡向右移（In<sup>−</sup> 增多）。顏色在 p<i>K</i><sub>a</sub> (3.7) 上下各約一個 pH 單位的範圍內變化，在這個範圍內，兩種形式都不佔優。</p>",
      // EN: <p><span class="chem">HIn <=> H+ + In-</span>. At pH 2, [H<sup>+</sup>] is high, so the equilibrium shifts to the left: HIn (red) is the main form. At pH 6, [H<sup>+</sup>] is low (or OH<sup>−</sup> removes H<sup>+</sup>), so the equilibrium shifts to the right: In<sup>−</sup> (yellow) is the main form.</p>
      answer: "<p><span class=\"chem\">HIn <=> H+ + In-</span>。在 pH 2，[H<sup>+</sup>] 高，所以平衡向左移：HIn（紅色）是主要形式。在 pH 6，[H<sup>+</sup>] 低（或 OH<sup>−</sup> 移除 H<sup>+</sup>），所以平衡向右移：In<sup>−</sup>（黃色）是主要形式。</p>",
      markscheme: [
        // EN: Equilibrium: HIn ⇌ H<sup>+</sup> + In<sup>−</sup>.
        "平衡：HIn ⇌ H<sup>+</sup> + In<sup>−</sup>。",
        // EN: At low pH / high [H<sup>+</sup>] the equilibrium lies to the left, so HIn / the red form is the main species.
        "在低 pH／高 [H<sup>+</sup>] 時，平衡位置偏左，所以 HIn／紅色的形式是主要物種。",
        // EN: At high pH / low [H<sup>+</sup>] the equilibrium lies to the right, so In<sup>−</sup> / the yellow form is the main species.
        "在高 pH／低 [H<sup>+</sup>] 時，平衡位置偏右，所以 In<sup>−</sup>／黃色的形式是主要物種。",
      ],
    },

    // ── r3-1h-q011 · mcq · foundation · AHL · Reactivity 3.1.15 · 1 mark
    "r3-1h-q011": {
      // EN: <p>Which statement best distinguishes the <strong>end point</strong> of a titration from its <strong>equivalence point</strong>?</p>
      stem: "<p>以下哪項陳述最能分辨滴定的<strong>終點</strong>和<strong>當量點</strong>？</p>",
      options: [
        // EN: They are two names for the same point.
        "它們是同一點的兩個名稱。",
        // EN: The end point is where the pH is 7; the equivalence point is where the indicator changes colour.
        "終點是 pH 為 7 的一點；當量點是指示劑變色的一點。",
        // EN: The end point is where the indicator changes colour; the equivalence point is where the amounts of acid and base match the equation.
        "終點是指示劑變色的一點；當量點是酸和鹼的量符合化學方程式的一點。",
        // EN: The end point is reached only when excess base has been added.
        "只有加入過量的鹼之後，才會到達終點。",
      ],
      hints: [
        // EN: One point is about the indicator. The other is about the stoichiometry.
        "其中一點與指示劑有關，另一點與化學計量關係有關。",
      ],
      // EN: <p>End point: the indicator changes colour (pH ≈ its p<i>K</i><sub>a</sub>). Equivalence point: stoichiometrically equivalent amounts of acid and base have reacted. A suitable indicator has its end point at the equivalence point.</p>
      solution: "<p>終點：指示劑變色（pH ≈ 它的 p<i>K</i><sub>a</sub>）。當量點：酸和鹼按化學計量剛好等量反應。合適的指示劑，其終點就在當量點。</p>",
      misconception: {
        // EN (option A): They are different ideas. A good indicator makes them coincide, but a poor choice gives an end point far from equivalence.
        "0": "它們是不同的概念。好的指示劑令兩者重合，但選擇不當會令終點遠離當量點。",
        // EN (option B): Neither point has to be at pH 7. Only a strong acid–strong base equivalence point is at pH 7.
        "1": "兩個點都不一定在 pH 7。只有強酸與強鹼的當量點才在 pH 7。",
        // EN (option D): With a well-chosen indicator, the end point comes within a drop of equivalence, not with a large excess.
        "3": "如果指示劑選得好，終點出現在當量點的一滴之內，而不是在大量過量之後。",
      },
    },

    // ── r3-1h-q024 · mcq · exam · AHL · Reactivity 3.1.15 · 1 mark
    "r3-1h-q024": {
      // EN: <p>Aqueous ammonia is titrated with hydrochloric acid. The equivalence point is at pH 5.3 and the steep section runs from about pH 7 to pH 3.5. Which indicator is most suitable?</p>
      stem: "<p>氨水被氫氯酸滴定。當量點在 pH 5.3，陡峭部分由約 pH 7 到 pH 3.5。哪一種指示劑最合適？</p>",
      options: [
        // EN: phenolphthalein, range 8.3–10.0
        "酚酞，範圍 8.3–10.0",
        // EN: methyl red, range 4.4–6.2
        "甲基紅，範圍 4.4–6.2",
        // EN: phenol red, range 6.8–8.4
        "酚紅，範圍 6.8–8.4",
        // EN: any indicator, because all of them change colour during the titration
        "任何指示劑，因為它們全都在滴定期間變色",
      ],
      hints: [
        // EN: Find the indicator whose range lies inside the steep section and includes the equivalence pH.
        "找出範圍落在陡峭部分之內，並包含當量點 pH 的指示劑。",
      ],
      // EN: <p>Methyl red changes between 4.4 and 6.2, inside the steep section (7 to 3.5) and around the equivalence pH of 5.3. So it changes colour within a drop of equivalence.</p>
      solution: "<p>甲基紅在 4.4 至 6.2 之間變色，落在陡峭部分（7 至 3.5）之內，並圍繞當量點 pH 5.3。所以它在當量點的一滴之內變色。</p>",
      misconception: {
        // EN (option A): Phenolphthalein changes colour in the buffer region, long before equivalence. It would give a titre that is far too small.
        "0": "酚酞在緩衝區變色，遠在當量點之前。得到的滴定體積會太小。",
        // EN (option C): Most of the phenol red range lies above the steep section, so it would change colour before the equivalence point.
        "2": "酚紅範圍的大部分在陡峭部分之上，所以它會在當量點之前變色。",
        // EN (option D): The colour must change exactly when the pH jumps at equivalence. An indicator that changes in the buffer region changes slowly and at the wrong volume.
        "3": "顏色必須在 pH 於當量點急升的那一刻變色。在緩衝區變色的指示劑，變色緩慢，而且在錯誤的體積發生。",
      },
    },

    // ── r3-1h-q037 · mcq · challenge · AHL · Reactivity 3.1.15 · 1 mark
    "r3-1h-q037": {
      // EN: <p>A student titrates 25.0 <span class="unit">cm3</span> of hydrochloric acid with sodium hydroxide twice: first with both solutions at 0.100 <span class="unit">mol dm-3</span>, then with both at 0.00100 <span class="unit">mol dm-3</span>. In the dilute titration the pH changes only from about 5.4 to 8.6 within 0.2 <span class="unit">cm3</span> of equivalence. Which indicator is suitable for <strong>both</strong> titrations?</p>
      stem: "<p>一位同學用氫氧化鈉滴定 25.0 <span class=\"unit\">cm3</span> 氫氯酸兩次：第一次兩種溶液的濃度都是 0.100 <span class=\"unit\">mol dm-3</span>，第二次兩種溶液的濃度都是 0.00100 <span class=\"unit\">mol dm-3</span>。在稀溶液的滴定中，在當量點前後 0.2 <span class=\"unit\">cm3</span> 之內，pH 只由約 5.4 變到 8.6。哪一種指示劑<strong>在兩個滴定中都</strong>合適？</p>",
      options: [
        // EN: methyl orange, p<i>K</i><sub>a</sub> 3.7, range 3.1–4.4
        "甲基橙，p<i>K</i><sub>a</sub> 3.7，範圍 3.1–4.4",
        // EN: phenolphthalein, p<i>K</i><sub>a</sub> 9.6, range 8.3–10.0
        "酚酞，p<i>K</i><sub>a</sub> 9.6，範圍 8.3–10.0",
        // EN: bromothymol blue, p<i>K</i><sub>a</sub> 7.0, range 6.0–7.6
        "溴百里酚藍，p<i>K</i><sub>a</sub> 7.0，範圍 6.0–7.6",
        // EN: none: an indicator cannot be used with dilute solutions
        "都不合適：指示劑不能用於稀溶液",
      ],
      hints: [
        // EN: Dilution shortens the steep section at both ends, but it stays centred on pH 7.
        "稀釋令陡峭部分的兩端都縮短，但它仍以 pH 7 為中心。",
        // EN: Find the p<i>K</i><sub>a</sub> that lies inside 5.4–8.6.
        "找出 p<i>K</i><sub>a</sub> 落在 5.4–8.6 之內的指示劑。",
      ],
      // EN: <p>Only bromothymol blue, with p<i>K</i><sub>a</sub> 7.0 and range 6.0–7.6, lies within the dilute steep section (5.4–8.6). It also lies inside the longer steep section of the concentrated titration (about 3.4–10.6).</p>
      solution: "<p>只有溴百里酚藍，p<i>K</i><sub>a</sub> 7.0，範圍 6.0–7.6，落在稀溶液的陡峭部分 (5.4–8.6) 之內。它也落在濃溶液滴定較長的陡峭部分（約 3.4–10.6）之內。</p>",
      misconception: {
        // EN (option A): Methyl orange is fine for the 0.100 <span class="unit">mol dm-3</span> titration, but in the dilute one its p<i>K</i><sub>a</sub> (3.7) is below the steep section, so it changes too early.
        "0": "甲基橙適用於 0.100 <span class=\"unit\">mol dm-3</span> 的滴定，但在稀溶液的滴定中，它的 p<i>K</i><sub>a</sub> (3.7) 低於陡峭部分，所以變色太早。",
        // EN (option B): Phenolphthalein works at 0.100 <span class="unit">mol dm-3</span>, but its p<i>K</i><sub>a</sub> (9.6) is above the narrower steep section of the dilute titration.
        "1": "酚酞適用於 0.100 <span class=\"unit\">mol dm-3</span>，但它的 p<i>K</i><sub>a</sub> (9.6) 高於稀溶液滴定中較窄的陡峭部分。",
        // EN (option D): The dilute titration still has a jump of about 3 pH units. An indicator with p<i>K</i><sub>a</sub> inside that jump works.
        "3": "稀溶液的滴定仍有約 3 個 pH 單位的急升。p<i>K</i><sub>a</sub> 落在這個急升範圍內的指示劑就可以使用。",
      },
    },

    // ── r3-1h-q012 · mcq · foundation · AHL · Reactivity 3.1.16 · 1 mark
    "r3-1h-q012": {
      // EN: <p>Which mixture is an acidic buffer solution?</p>
      stem: "<p>以下哪一種混合物是酸性緩衝溶液？</p>",
      options: [
        // EN: hydrochloric acid and sodium chloride
        "氫氯酸和氯化鈉",
        // EN: ethanoic acid and sodium chloride
        "乙酸和氯化鈉",
        // EN: ammonia and ammonium chloride
        "氨和氯化銨",
        // EN: ethanoic acid and sodium ethanoate
        "乙酸和乙酸鈉",
      ],
      hints: [
        // EN: An acidic buffer contains a weak acid and its conjugate base, both in significant amounts.
        "酸性緩衝溶液含有弱酸和它的共軛鹼，而且兩者都有可觀的量。",
      ],
      // EN: <p>Ethanoic acid (weak acid) with ethanoate ions (its conjugate base, from the salt) is an acidic buffer, pH around 4.8. NH<sub>3</sub>/NH<sub>4</sub>Cl is a basic buffer.</p>
      solution: "<p>乙酸（弱酸）和乙酸根離子（它的共軛鹼，來自那種鹽）是酸性緩衝溶液，pH 約為 4.8。NH<sub>3</sub>/NH<sub>4</sub>Cl 是鹼性緩衝溶液。</p>",
      misconception: {
        // EN (option A): HCl is a strong acid and Cl<sup>−</sup> is too weak a base to remove added H<sup>+</sup>. A buffer needs a weak acid and its conjugate base.
        "0": "HCl 是強酸，而 Cl<sup>−</sup> 的鹼性太弱，不能移除加入的 H<sup>+</sup>。緩衝溶液需要弱酸和它的共軛鹼。",
        // EN (option B): Cl<sup>−</sup> is not the conjugate base of ethanoic acid, and it cannot react with added H<sup>+</sup>.
        "1": "Cl<sup>−</sup> 不是乙酸的共軛鹼，它不能和加入的 H<sup>+</sup> 反應。",
        // EN (option C): This is a buffer, but a basic one (pH about 9). The question asks for an acidic buffer.
        "2": "這是緩衝溶液，但是鹼性的（pH 約 9）。題目問的是酸性緩衝溶液。",
      },
    },

    // ── r3-1h-q032 · mcq · exam · AHL · Reactivity 3.1.16 · 1 mark
    "r3-1h-q032": {
      // EN: <p>A buffer contains ammonia and ammonium chloride. A small amount of hydrochloric acid is added. Which equation shows how the buffer resists the change in pH?</p>
      stem: "<p>某緩衝溶液含有氨和氯化銨。加入少量氫氯酸。哪一個方程式顯示緩衝溶液怎樣抵抗 pH 的變化？</p>",
      options: [
        // EN: <span class="chem">NH4+ + OH- -> NH3 + H2O</span>
        "<span class=\"chem\">NH4+ + OH- -> NH3 + H2O</span>",
        // EN: <span class="chem">NH4+ + H+ -> NH5^2+</span>
        "<span class=\"chem\">NH4+ + H+ -> NH5^2+</span>",
        // EN: <span class="chem">Cl- + H+ -> HCl</span>
        "<span class=\"chem\">Cl- + H+ -> HCl</span>",
        // EN: <span class="chem">NH3 + H+ -> NH4+</span>
        "<span class=\"chem\">NH3 + H+ -> NH4+</span>",
      ],
      hints: [
        // EN: Which component of the buffer is a base?
        "緩衝溶液的哪一個成分是鹼？",
      ],
      // EN: <p>The base form, NH<sub>3</sub>, removes the added H<sup>+</sup>: <span class="chem">NH3 + H+ -> NH4+</span>. There is a large reservoir of NH<sub>3</sub>, so [H<sup>+</sup>] hardly changes.</p>
      solution: "<p>鹼的形式 NH<sub>3</sub> 移除加入的 H<sup>+</sup>：<span class=\"chem\">NH3 + H+ -> NH4+</span>。NH<sub>3</sub> 有大量儲備，所以 [H<sup>+</sup>] 幾乎不變。</p>",
      misconception: {
        // EN (option A): This is how the buffer removes added OH<sup>−</sup>, not added acid.
        "0": "這是緩衝溶液移除加入的 OH<sup>−</sup> 的方式，不是移除加入的酸。",
        // EN (option B): NH<sub>4</sub><sup>+</sup> is already the acid form. It cannot accept another proton.
        "1": "NH<sub>4</sub><sup>+</sup> 已經是酸的形式。它不能再接受另一個質子。",
        // EN (option C): Cl<sup>−</sup> is the conjugate base of a strong acid. HCl does not stay un-ionized in water, so this reaction does not remove H<sup>+</sup>.
        "2": "Cl<sup>−</sup> 是強酸的共軛鹼。HCl 在水中不會保持未電離，所以這個反應不會移除 H<sup>+</sup>。",
      },
    },

    // ── r3-1h-q026 · short · exam · AHL · Reactivity 3.1.16 · 3 marks
    "r3-1h-q026": {
      // EN: <p>A buffer is made from ethanoic acid, <span class="chem">CH3COOH</span>, and sodium ethanoate, <span class="chem">CH3COONa</span>. Explain, with equations, how it resists a change in pH when a small amount of acid or of alkali is added.</p>
      stem: "<p>某緩衝溶液由乙酸 <span class=\"chem\">CH3COOH</span> 和乙酸鈉 <span class=\"chem\">CH3COONa</span> 配製而成。用方程式解釋 (explain) 加入少量酸或鹼時，它怎樣抵抗 pH 的變化。</p>",
      hints: [
        // EN: One component deals with added H<sup>+</sup>, the other with added OH<sup>−</sup>.
        "一個成分處理加入的 H<sup>+</sup>，另一個處理加入的 OH<sup>−</sup>。",
        // EN: Why is the change in pH so small?
        "為甚麼 pH 的變化這麼小？",
      ],
      // EN: <p>Write one equation for each addition, then say why the pH barely moves: both forms are present in large amounts, so their ratio changes little. Do not write that the pH “stays constant”: a buffer only resists change.</p>
      solution: "<p>為每一種加入的物質各寫一個方程式，然後說明為甚麼 pH 幾乎不動：兩種形式都有大量，所以它們的比例變化很小。不要寫 pH「保持不變」：緩衝溶液只是抵抗變化。</p>",
      // EN: <p>Added acid: <span class="chem">CH3COO- + H+ -> CH3COOH</span>. Added alkali: <span class="chem">CH3COOH + OH- -> CH3COO- + H2O</span>. Both components are present in large amounts compared with what is added, so the ratio [CH<sub>3</sub>COO<sup>−</sup>]/[CH<sub>3</sub>COOH] changes only slightly, and so does the pH.</p>
      answer: "<p>加入酸：<span class=\"chem\">CH3COO- + H+ -> CH3COOH</span>。加入鹼：<span class=\"chem\">CH3COOH + OH- -> CH3COO- + H2O</span>。與加入的量相比，兩個成分都有大量，所以比例 [CH<sub>3</sub>COO<sup>−</sup>]/[CH<sub>3</sub>COOH] 只有輕微改變，pH 也是。</p>",
      markscheme: [
        // EN: Added H<sup>+</sup> is removed by ethanoate: CH<sub>3</sub>COO<sup>−</sup> + H<sup>+</sup> → CH<sub>3</sub>COOH.
        "加入的 H<sup>+</sup> 被乙酸根移除：CH<sub>3</sub>COO<sup>−</sup> + H<sup>+</sup> → CH<sub>3</sub>COOH。",
        // EN: Added OH<sup>−</sup> is removed by ethanoic acid: CH<sub>3</sub>COOH + OH<sup>−</sup> → CH<sub>3</sub>COO<sup>−</sup> + H<sub>2</sub>O.
        "加入的 OH<sup>−</sup> 被乙酸移除：CH<sub>3</sub>COOH + OH<sup>−</sup> → CH<sub>3</sub>COO<sup>−</sup> + H<sub>2</sub>O。",
        // EN: Large amounts / reservoir of both acid and conjugate base, so the ratio (and [H<sup>+</sup>] / pH) changes very little.
        "酸和共軛鹼都有大量／儲備，所以比例（以及 [H<sup>+</sup>] / pH）變化很小。",
      ],
    },

    // ── r3-1h-q039 · multi · challenge · AHL · Reactivity 3.1.16 · 2 marks
    "r3-1h-q039": {
      // EN: <p>All solutions are 0.100 <span class="unit">mol dm-3</span>. Which mixtures form a buffer solution? Select all that apply.</p>
      stem: "<p>所有溶液的濃度都是 0.100 <span class=\"unit\">mol dm-3</span>。哪些混合物形成緩衝溶液？選出所有適用的答案。</p>",
      options: [
        // EN: 50 <span class="unit">cm3</span> ethanoic acid + 25 <span class="unit">cm3</span> sodium hydroxide
        "50 <span class=\"unit\">cm3</span> 乙酸 + 25 <span class=\"unit\">cm3</span> 氫氧化鈉",
        // EN: 50 <span class="unit">cm3</span> ethanoic acid + 50 <span class="unit">cm3</span> sodium hydroxide
        "50 <span class=\"unit\">cm3</span> 乙酸 + 50 <span class=\"unit\">cm3</span> 氫氧化鈉",
        // EN: 50 <span class="unit">cm3</span> aqueous ammonia + 25 <span class="unit">cm3</span> hydrochloric acid
        "50 <span class=\"unit\">cm3</span> 氨水 + 25 <span class=\"unit\">cm3</span> 氫氯酸",
        // EN: 50 <span class="unit">cm3</span> hydrochloric acid + 25 <span class="unit">cm3</span> sodium hydroxide
        "50 <span class=\"unit\">cm3</span> 氫氯酸 + 25 <span class=\"unit\">cm3</span> 氫氧化鈉",
        // EN: 50 <span class="unit">cm3</span> nitric acid + 50 <span class="unit">cm3</span> sodium nitrate
        "50 <span class=\"unit\">cm3</span> 硝酸 + 50 <span class=\"unit\">cm3</span> 硝酸鈉",
      ],
      hints: [
        // EN: A weak acid (or base) partly neutralized by a strong base (or acid) leaves both the weak species and its conjugate.
        "弱酸（或弱鹼）被強鹼（或強酸）部分中和後，會剩下弱物質和它的共軛物。",
        // EN: Work out what is left after the reaction in each mixture.
        "算出每個混合物反應後剩下甚麼。",
      ],
      // EN: <p>Mixture 1: 5.0 mmol CH<sub>3</sub>COOH + 2.5 mmol OH<sup>−</sup> → 2.5 mmol CH<sub>3</sub>COOH and 2.5 mmol CH<sub>3</sub>COO<sup>−</sup>: buffer. Mixture 3: 5.0 mmol NH<sub>3</sub> + 2.5 mmol H<sup>+</sup> → 2.5 mmol each of NH<sub>3</sub> and NH<sub>4</sub><sup>+</sup>: buffer. Mixture 2 has no acid left; mixtures 4 and 5 contain only strong species.</p>
      solution: "<p>混合物 1：5.0 mmol CH<sub>3</sub>COOH + 2.5 mmol OH<sup>−</sup> → 2.5 mmol CH<sub>3</sub>COOH 和 2.5 mmol CH<sub>3</sub>COO<sup>−</sup>：緩衝溶液。混合物 3：5.0 mmol NH<sub>3</sub> + 2.5 mmol H<sup>+</sup> → NH<sub>3</sub> 和 NH<sub>4</sub><sup>+</sup> 各 2.5 mmol：緩衝溶液。混合物 2 沒有剩下酸；混合物 4 和 5 只含有強物質。</p>",
      misconception: {
        // EN (option B): Equal amounts react completely: all the acid becomes ethanoate, so there is no weak acid left. This is the equivalence point, not a buffer.
        "1": "等量的物質完全反應：所有酸都變成乙酸根，所以沒有剩下弱酸。這是當量點，不是緩衝溶液。",
        // EN (option D): Both are strong. The mixture is just dilute HCl and NaCl, with no weak acid–conjugate base pair.
        "3": "兩者都是強的。混合物只是稀的 HCl 和 NaCl，沒有弱酸與共軛鹼的一對。",
        // EN (option E): HNO<sub>3</sub> is a strong acid and NO<sub>3</sub><sup>−</sup> is not a useful base, so this cannot resist added acid.
        "4": "HNO<sub>3</sub> 是強酸，NO<sub>3</sub><sup>−</sup> 不是有用的鹼，所以它不能抵抗加入的酸。",
      },
    },

    // ── r3-1h-q027 · numeric · exam · AHL · Reactivity 3.1.17 · 2 marks
    "r3-1h-q027": {
      // EN: <p>A buffer contains 0.250 <span class="unit">mol dm-3</span> ammonia and 0.400 <span class="unit">mol dm-3</span> ammonium chloride. p<i>K</i><sub>b</sub>(<span class="chem">NH3</span>) = 4.75. Calculate the pH of the buffer at 298 K.</p>
      stem: "<p>某緩衝溶液含有 0.250 <span class=\"unit\">mol dm-3</span> 氨和 0.400 <span class=\"unit\">mol dm-3</span> 氯化銨。p<i>K</i><sub>b</sub>(<span class=\"chem\">NH3</span>) = 4.75。計算 (calculate) 這個緩衝溶液在 298 K 的 pH。</p>",
      hints: [
        // EN: <i>K</i><sub>b</sub> = [NH<sub>4</sub><sup>+</sup>][OH<sup>−</sup>]/[NH<sub>3</sub>]. Rearrange for [OH<sup>−</sup>], or use pOH = p<i>K</i><sub>b</sub> + log([NH<sub>4</sub><sup>+</sup>]/[NH<sub>3</sub>]).
        "<i>K</i><sub>b</sub> = [NH<sub>4</sub><sup>+</sup>][OH<sup>−</sup>]/[NH<sub>3</sub>]。重新整理求 [OH<sup>−</sup>]，或使用 pOH = p<i>K</i><sub>b</sub> + log([NH<sub>4</sub><sup>+</sup>]/[NH<sub>3</sub>])。",
        // EN: Then pH = 14.00 − pOH.
        "然後 pH = 14.00 − pOH。",
      ],
      // EN: <div class="worked__math">pOH = 4.75 + log(0.400 / 0.250) = 4.75 + 0.204 = 4.954</div><div class="worked__math">pH = 14.00 − 4.954 = <b>9.05</b></div><p>Or with p<i>K</i><sub>a</sub>(NH<sub>4</sub><sup>+</sup>) = 9.25: pH = 9.25 + log(0.250/0.400) = 9.05.</p>
      solution: "<div class=\"worked__math\">pOH = 4.75 + log(0.400 / 0.250) = 4.75 + 0.204 = 4.954</div><div class=\"worked__math\">pH = 14.00 − 4.954 = <b>9.05</b></div><p>或使用 p<i>K</i><sub>a</sub>(NH<sub>4</sub><sup>+</sup>) = 9.25：pH = 9.25 + log(0.250/0.400) = 9.05。</p>",
    },

    // ── r3-1h-q028 · numeric · exam · AHL · Reactivity 3.1.17 · 3 marks
    "r3-1h-q028": {
      // EN: <p>40.0 <span class="unit">cm3</span> of 0.150 <span class="unit">mol dm-3</span> ethanoic acid is mixed with 15.0 <span class="unit">cm3</span> of 0.200 <span class="unit">mol dm-3</span> sodium hydroxide. p<i>K</i><sub>a</sub>(<span class="chem">CH3COOH</span>) = 4.76. Calculate the pH of the mixture.</p>
      stem: "<p>把 40.0 <span class=\"unit\">cm3</span> 的 0.150 <span class=\"unit\">mol dm-3</span> 乙酸和 15.0 <span class=\"unit\">cm3</span> 的 0.200 <span class=\"unit\">mol dm-3</span> 氫氧化鈉混合。p<i>K</i><sub>a</sub>(<span class=\"chem\">CH3COOH</span>) = 4.76。計算 (calculate) 混合物的 pH。</p>",
      hints: [
        // EN: Find the amount of each reactant in mol, then what is left after <span class="chem">CH3COOH + OH- -> CH3COO- + H2O</span>.
        "求出每種反應物的量（mol），再求 <span class=\"chem\">CH3COOH + OH- -> CH3COO- + H2O</span> 之後剩下的量。",
        // EN: pH = p<i>K</i><sub>a</sub> + log(<i>n</i>(CH<sub>3</sub>COO<sup>−</sup>)/<i>n</i>(CH<sub>3</sub>COOH)). The total volume cancels.
        "pH = p<i>K</i><sub>a</sub> + log(<i>n</i>(CH<sub>3</sub>COO<sup>−</sup>)/<i>n</i>(CH<sub>3</sub>COOH))。總體積會約去。",
      ],
      // EN: <div class="worked__math"><i>n</i>(CH<sub>3</sub>COOH) = 0.150 × 0.0400 = 6.00 × 10<sup>−3</sup> mol</div><div class="worked__math"><i>n</i>(OH<sup>−</sup>) = 0.200 × 0.0150 = 3.00 × 10<sup>−3</sup> mol</div><div class="worked__math">left: CH<sub>3</sub>COOH 3.00 × 10<sup>−3</sup> mol; CH<sub>3</sub>COO<sup>−</sup> 3.00 × 10<sup>−3</sup> mol</div><div class="worked__math">pH = 4.76 + log(1) = <b>4.76</b></div><p>Exactly half of the acid was neutralized: this is the half-equivalence point, where pH = p<i>K</i><sub>a</sub>.</p>
      solution: "<div class=\"worked__math\"><i>n</i>(CH<sub>3</sub>COOH) = 0.150 × 0.0400 = 6.00 × 10<sup>−3</sup> mol</div><div class=\"worked__math\"><i>n</i>(OH<sup>−</sup>) = 0.200 × 0.0150 = 3.00 × 10<sup>−3</sup> mol</div><div class=\"worked__math\">剩餘：CH<sub>3</sub>COOH 3.00 × 10<sup>−3</sup> mol；CH<sub>3</sub>COO<sup>−</sup> 3.00 × 10<sup>−3</sup> mol</div><div class=\"worked__math\">pH = 4.76 + log(1) = <b>4.76</b></div><p>剛好一半的酸被中和：這是半當量點，那裏 pH = p<i>K</i><sub>a</sub>。</p>",
    },

    // ── r3-1h-q029 · mcq · exam · AHL · Reactivity 3.1.17 · 1 mark
    "r3-1h-q029": {
      // EN: <p>A buffer of pH 4.64 is diluted with an equal volume of distilled water. What happens to its pH?</p>
      stem: "<p>pH 為 4.64 的緩衝溶液，用同體積的蒸餾水稀釋。它的 pH 會怎樣？</p>",
      options: [
        // EN: It rises by about 0.30.
        "上升約 0.30。",
        // EN: It falls by about 0.30.
        "下降約 0.30。",
        // EN: It rises to 7.00.
        "上升至 7.00。",
        // EN: It stays almost the same.
        "幾乎保持不變。",
      ],
      hints: [
        // EN: pH = p<i>K</i><sub>a</sub> + log([A<sup>−</sup>]/[HA]). What happens to the ratio when both are halved?
        "pH = p<i>K</i><sub>a</sub> + log([A<sup>−</sup>]/[HA])。兩者都減半時，比例會怎樣？",
      ],
      // EN: <p>Dilution changes both concentrations by the same factor, so [A<sup>−</sup>]/[HA] and the pH stay (almost) the same. The diluted buffer can, however, neutralize less added acid or alkali before it is used up.</p>
      solution: "<p>稀釋令兩個濃度都按相同倍數改變，所以 [A<sup>−</sup>]/[HA] 和 pH（幾乎）保持不變。不過，稀釋後的緩衝溶液在被用完之前，能中和的酸或鹼會較少。</p>",
      misconception: {
        // EN (option A): That would be true for a strong acid, where [H<sup>+</sup>] halves. In a buffer, both [HA] and [A<sup>−</sup>] halve, so their ratio is unchanged.
        "0": "這只適用於強酸，那裏 [H<sup>+</sup>] 會減半。在緩衝溶液中，[HA] 和 [A<sup>−</sup>] 都減半，所以它們的比例不變。",
        // EN (option B): Adding water cannot make a solution more acidic. And the ratio of the buffer components does not change.
        "1": "加水不可能令溶液變得更酸。而且緩衝溶液各成分的比例並沒有改變。",
        // EN (option C): Water does not neutralize the acid. The buffer keeps the ratio [A<sup>−</sup>]/[HA], which sets the pH.
        "2": "水不會中和酸。緩衝溶液保持着比例 [A<sup>−</sup>]/[HA]，而這個比例決定 pH。",
      },
    },

    // ── r3-1h-q030 · order · exam · AHL · Reactivity 3.1.17 · 1 mark
    "r3-1h-q030": {
      // EN: <p>A buffer is made by adding sodium hydroxide solution to an excess of a weak acid HA. Put the steps for calculating its pH in order.</p>
      stem: "<p>把氫氧化鈉溶液加入過量的弱酸 HA 中，製成緩衝溶液。把計算它的 pH 的各個步驟按正確次序排列。</p>",
      options: [
        // EN: Calculate the amounts, in mol, of HA and of OH<sup>−</sup> mixed.
        "計算混合的 HA 和 OH<sup>−</sup> 的量（mol）。",
        // EN: Subtract: the OH<sup>−</sup> converts the same amount of HA into A<sup>−</sup>.
        "相減：OH<sup>−</sup> 把等量的 HA 轉變成 A<sup>−</sup>。",
        // EN: Write the amounts of HA and A<sup>−</sup> left after the reaction.
        "寫出反應後剩下的 HA 和 A<sup>−</sup> 的量。",
        // EN: Substitute into <i>K</i><sub>a</sub> = [H<sup>+</sup>][A<sup>−</sup>]/[HA] (the volume cancels) to find [H<sup>+</sup>].
        "代入 <i>K</i><sub>a</sub> = [H<sup>+</sup>][A<sup>−</sup>]/[HA]（體積會約去），求出 [H<sup>+</sup>]。",
        // EN: Calculate pH = −log[H<sup>+</sup>].
        "計算 pH = −log[H<sup>+</sup>]。",
      ],
      hints: [
        // EN: React first, then use the equilibrium expression.
        "先反應，再使用平衡表達式。",
      ],
      // EN: <p>Amounts mixed → reaction (OH<sup>−</sup> + HA → A<sup>−</sup> + H<sub>2</sub>O) → amounts left → <i>K</i><sub>a</sub> expression → pH. The most common error is to use the amounts before the reaction.</p>
      solution: "<p>混合的量 → 反應 (OH<sup>−</sup> + HA → A<sup>−</sup> + H<sub>2</sub>O) → 剩下的量 → <i>K</i><sub>a</sub> 表達式 → pH。最常見的錯誤是使用反應前的量。</p>",
    },

    // ── r3-1h-q033 · numeric · challenge · AHL · Reactivity 3.1.17 · 3 marks
    "r3-1h-q033": {
      // EN: <p>What mass of sodium ethanoate, <span class="chem">CH3COONa</span> (<i>M</i> = 82.04 <span class="unit">g mol-1</span>), must be dissolved in 250.0 <span class="unit">cm3</span> of 0.100 <span class="unit">mol dm-3</span> ethanoic acid to make a buffer of pH 5.00? p<i>K</i><sub>a</sub>(<span class="chem">CH3COOH</span>) = 4.76. Assume the volume does not change.</p>
      stem: "<p>要在 250.0 <span class=\"unit\">cm3</span> 的 0.100 <span class=\"unit\">mol dm-3</span> 乙酸中溶解多少質量的乙酸鈉 <span class=\"chem\">CH3COONa</span>（<i>M</i> = 82.04 <span class=\"unit\">g mol-1</span>），才能配製 pH 為 5.00 的緩衝溶液？p<i>K</i><sub>a</sub>(<span class=\"chem\">CH3COOH</span>) = 4.76。假設體積不變。</p>",
      hints: [
        // EN: Use pH = p<i>K</i><sub>a</sub> + log([A<sup>−</sup>]/[HA]) to find the ratio [A<sup>−</sup>]/[HA].
        "使用 pH = p<i>K</i><sub>a</sub> + log([A<sup>−</sup>]/[HA]) 求比例 [A<sup>−</sup>]/[HA]。",
        // EN: <i>n</i>(HA) = 0.100 × 0.2500 mol. Multiply by the ratio to get <i>n</i>(A<sup>−</sup>), then the mass.
        "<i>n</i>(HA) = 0.100 × 0.2500 mol。乘以比例得 <i>n</i>(A<sup>−</sup>)，再求質量。",
      ],
      // EN: <div class="worked__math">log([A<sup>−</sup>]/[HA]) = 5.00 − 4.76 = 0.24, so ratio = 10<sup>0.24</sup> = 1.738</div><div class="worked__math"><i>n</i>(HA) = 0.100 × 0.2500 = 0.0250 mol</div><div class="worked__math"><i>n</i>(CH<sub>3</sub>COO<sup>−</sup>) = 1.738 × 0.0250 = 0.04345 mol</div><div class="worked__math"><i>m</i> = 0.04345 × 82.04 = <b>3.56 g</b></div>
      solution: "<div class=\"worked__math\">log([A<sup>−</sup>]/[HA]) = 5.00 − 4.76 = 0.24，所以比例 = 10<sup>0.24</sup> = 1.738</div><div class=\"worked__math\"><i>n</i>(HA) = 0.100 × 0.2500 = 0.0250 mol</div><div class=\"worked__math\"><i>n</i>(CH<sub>3</sub>COO<sup>−</sup>) = 1.738 × 0.0250 = 0.04345 mol</div><div class=\"worked__math\"><i>m</i> = 0.04345 × 82.04 = <b>3.56 g</b></div>",
    },

    // ── r3-1h-q038 · numeric · challenge · AHL · Reactivity 3.1.17 · 3 marks
    "r3-1h-q038": {
      // EN: <p>100.0 <span class="unit">cm3</span> of a buffer contains 0.100 <span class="unit">mol dm-3</span> ethanoic acid and 0.100 <span class="unit">mol dm-3</span> sodium ethanoate (pH 4.76). 2.0 <span class="unit">cm3</span> of 1.00 <span class="unit">mol dm-3</span> hydrochloric acid is added. p<i>K</i><sub>a</sub> = 4.76. Calculate the new pH.</p>
      stem: "<p>100.0 <span class=\"unit\">cm3</span> 的緩衝溶液含有 0.100 <span class=\"unit\">mol dm-3</span> 乙酸和 0.100 <span class=\"unit\">mol dm-3</span> 乙酸鈉（pH 4.76）。加入 2.0 <span class=\"unit\">cm3</span> 的 1.00 <span class=\"unit\">mol dm-3</span> 氫氯酸。p<i>K</i><sub>a</sub> = 4.76。計算 (calculate) 新的 pH。</p>",
      hints: [
        // EN: <i>n</i>(H<sup>+</sup>) added = 0.0020 mol. It turns the same amount of CH<sub>3</sub>COO<sup>−</sup> into CH<sub>3</sub>COOH.
        "加入的 <i>n</i>(H<sup>+</sup>) = 0.0020 mol。它把等量的 CH<sub>3</sub>COO<sup>−</sup> 變成 CH<sub>3</sub>COOH。",
        // EN: Start: 0.0100 mol of each. Then pH = p<i>K</i><sub>a</sub> + log(<i>n</i>(A<sup>−</sup>)/<i>n</i>(HA)).
        "起初：兩者各 0.0100 mol。然後 pH = p<i>K</i><sub>a</sub> + log(<i>n</i>(A<sup>−</sup>)/<i>n</i>(HA))。",
      ],
      // EN: <div class="worked__math">start: 0.0100 mol CH<sub>3</sub>COOH, 0.0100 mol CH<sub>3</sub>COO<sup>−</sup>; add 0.0020 mol H<sup>+</sup></div><div class="worked__math">after: CH<sub>3</sub>COOH 0.0120 mol; CH<sub>3</sub>COO<sup>−</sup> 0.0080 mol</div><div class="worked__math">pH = 4.76 + log(0.0080 / 0.0120) = 4.76 − 0.18 = <b>4.58</b></div><p>The same acid added to 100 <span class="unit">cm3</span> of pure water would give [H<sup>+</sup>] = 0.0020/0.102 = 0.020 <span class="unit">mol dm-3</span>, pH 1.71: a fall of more than 5 units instead of 0.18.</p>
      solution: "<div class=\"worked__math\">起初：0.0100 mol CH<sub>3</sub>COOH，0.0100 mol CH<sub>3</sub>COO<sup>−</sup>；加入 0.0020 mol H<sup>+</sup></div><div class=\"worked__math\">之後：CH<sub>3</sub>COOH 0.0120 mol；CH<sub>3</sub>COO<sup>−</sup> 0.0080 mol</div><div class=\"worked__math\">pH = 4.76 + log(0.0080 / 0.0120) = 4.76 − 0.18 = <b>4.58</b></div><p>把同樣的酸加入 100 <span class=\"unit\">cm3</span> 純水，會得到 [H<sup>+</sup>] = 0.0020/0.102 = 0.020 <span class=\"unit\">mol dm-3</span>，pH 1.71：下降超過 5 個單位，而不是 0.18。</p>",
    },

    // ── r3-1h-q040 · short · challenge · AHL · Reactivity 3.1.17 · 2 marks
    "r3-1h-q040": {
      // EN: <p>A student dilutes an ammonia–ammonium chloride buffer to ten times its volume with distilled water. Explain what happens to the pH, and to the ability of the buffer to resist added acid.</p>
      stem: "<p>一位同學把氨與氯化銨的緩衝溶液用蒸餾水稀釋至十倍體積。解釋 (explain) pH 會怎樣，以及緩衝溶液抵抗加入的酸的能力會怎樣。</p>",
      hints: [
        // EN: What sets the pH of a buffer: the concentrations, or their ratio?
        "是甚麼決定緩衝溶液的 pH：濃度，還是它們的比例？",
        // EN: What does a buffer use up when acid is added?
        "加酸時，緩衝溶液用掉了甚麼？",
      ],
      // EN: <p>Ratio unchanged → pH unchanged (to a good approximation). Amount of base per cm<sup>3</sup> reduced → less acid can be absorbed before the buffer is overwhelmed.</p>
      solution: "<p>比例不變 → pH 不變（在良好的近似下）。每 cm<sup>3</sup> 的鹼的量減少 → 在緩衝溶液被耗盡之前，能吸收的酸較少。</p>",
      // EN: <p>The pH stays almost the same: [NH<sub>3</sub>] and [NH<sub>4</sub><sup>+</sup>] are both divided by ten, so their ratio, which sets the pH (pOH = p<i>K</i><sub>b</sub> + log([NH<sub>4</sub><sup>+</sup>]/[NH<sub>3</sub>])), is unchanged. But the same volume now holds a tenth of the amount of NH<sub>3</sub>, so a smaller amount of added acid uses it up: the buffer resists less well.</p>
      answer: "<p>pH 幾乎保持不變：[NH<sub>3</sub>] 和 [NH<sub>4</sub><sup>+</sup>] 都被除以十，所以決定 pH 的比例（pOH = p<i>K</i><sub>b</sub> + log([NH<sub>4</sub><sup>+</sup>]/[NH<sub>3</sub>])）不變。但是，同樣的體積現在只含有十分之一的 NH<sub>3</sub>，所以較少量的加入的酸就會把它用完：緩衝溶液的抵抗能力較差。</p>",
      markscheme: [
        // EN: pH (almost) unchanged, because the ratio [NH<sub>3</sub>]/[NH<sub>4</sub><sup>+</sup>] is unchanged (both diluted by the same factor).
        "pH（幾乎）不變，因為比例 [NH<sub>3</sub>]/[NH<sub>4</sub><sup>+</sup>] 不變（兩者按相同倍數稀釋）。",
        // EN: Less NH<sub>3</sub> (and NH<sub>4</sub><sup>+</sup>) per unit volume, so a smaller amount of added acid can be neutralized before the pH changes sharply.
        "每單位體積的 NH<sub>3</sub>（和 NH<sub>4</sub><sup>+</sup>）較少，所以在 pH 急劇改變之前，能被中和的加入的酸的量較小。",
      ],
    },

    // ── r3-1h-q042 · mcq · foundation · AHL · Reactivity 3.1.14 · 1 mark
    "r3-1h-q042": {
      // EN: <p>Bromothymol blue is an indicator with p<i>K</i><sub>a</sub> = 7.0. Its acid form, HIn, is yellow and its conjugate base, In<sup>−</sup>, is blue. What colour does it show in a solution of pH 7.0?</p>
      stem: "<p>溴百里酚藍是 p<i>K</i><sub>a</sub> = 7.0 的指示劑。它的酸的形式 HIn 是黃色，共軛鹼 In<sup>−</sup> 是藍色。在 pH 7.0 的溶液中，它顯示甚麼顏色？</p>",
      options: [
        // EN: yellow
        "黃色",
        // EN: blue
        "藍色",
        // EN: colourless
        "無色",
        // EN: green, a mixture of the two colours
        "綠色，是兩種顏色的混合",
      ],
      hints: [
        // EN: When pH = p<i>K</i><sub>a</sub>, [H<sup>+</sup>] = <i>K</i><sub>a</sub> of the indicator. What does that say about the amounts of HIn and In<sup>−</sup>?
        "當 pH = p<i>K</i><sub>a</sub> 時，[H<sup>+</sup>] = 指示劑的 <i>K</i><sub>a</sub>。這說明了 HIn 和 In<sup>−</sup> 的量有甚麼關係？",
      ],
      // EN: <p>At pH = p<i>K</i><sub>a</sub> the two forms are present in equal amounts, [HIn] = [In<sup>−</sup>]. You see a mixture of yellow and blue: <strong>green</strong>.</p>
      solution: "<p>在 pH = p<i>K</i><sub>a</sub> 時，兩種形式的量相等，[HIn] = [In<sup>−</sup>]。你看到黃色和藍色的混合：<strong>綠色</strong>。</p>",
      misconception: {
        // EN (option A): Yellow is the colour of HIn alone. It is seen well below the p<i>K</i><sub>a</sub>, when HIn is at least ten times In<sup>−</sup>.
        "0": "黃色是單獨 HIn 的顏色。要在遠低於 p<i>K</i><sub>a</sub> 時，即 HIn 至少是 In<sup>−</sup> 的十倍時，才會清楚看到。",
        // EN (option B): Blue is the colour of In<sup>−</sup> alone. It is seen well above the p<i>K</i><sub>a</sub>.
        "1": "藍色是單獨 In<sup>−</sup> 的顏色。要在遠高於 p<i>K</i><sub>a</sub> 時才會清楚看到。",
        // EN (option C): Both forms are coloured, so the mixture is never colourless. (Phenolphthalein, whose acid form is colourless, is a different case.)
        "2": "兩種形式都有顏色，所以混合物不會是無色的。（酚酞的酸的形式是無色的，那是另一種情況。）",
      },
    },

    // ── r3-1h-q043 · numeric · exam · AHL · Reactivity 3.1.14 · 2 marks
    "r3-1h-q043": {
      // EN: <p>Methyl red is a weak acid, HIn, with p<i>K</i><sub>a</sub> = 5.1. Calculate the ratio [In<sup>−</sup>] / [HIn] in a solution of pH 4.50. Give your answer to 2 significant figures.</p>
      stem: "<p>甲基紅是弱酸 HIn，p<i>K</i><sub>a</sub> = 5.1。計算 (calculate) 在 pH 4.50 的溶液中，比例 [In<sup>−</sup>] / [HIn]。答案寫到 2 位有效數字。</p>",
      hints: [
        // EN: Rearrange <i>K</i><sub>a</sub> = [H<sup>+</sup>][In<sup>−</sup>] / [HIn] to give [In<sup>−</sup>] / [HIn] = <i>K</i><sub>a</sub> / [H<sup>+</sup>].
        "把 <i>K</i><sub>a</sub> = [H<sup>+</sup>][In<sup>−</sup>] / [HIn] 重新整理，得到 [In<sup>−</sup>] / [HIn] = <i>K</i><sub>a</sub> / [H<sup>+</sup>]。",
        // EN: Or use log([In<sup>−</sup>] / [HIn]) = pH − p<i>K</i><sub>a</sub>.
        "或者使用 log([In<sup>−</sup>] / [HIn]) = pH − p<i>K</i><sub>a</sub>。",
      ],
      // EN: <div class="worked__math">[In<sup>−</sup>] / [HIn] = <i>K</i><sub>a</sub> / [H<sup>+</sup>] = 10<sup>−5.1</sup> / 10<sup>−4.50</sup> = 10<sup>−0.60</sup> = <strong>0.25</strong></div><p>The ratio is below 1, so more of the red acid form is present than of the yellow base form: the solution looks red-orange.</p>
      solution: "<div class=\"worked__math\">[In<sup>−</sup>] / [HIn] = <i>K</i><sub>a</sub> / [H<sup>+</sup>] = 10<sup>−5.1</sup> / 10<sup>−4.50</sup> = 10<sup>−0.60</sup> = <strong>0.25</strong></div><p>比例小於 1，所以紅色的酸的形式比黃色的鹼的形式多：溶液看來是紅橙色。</p>",
    },

    // ── r3-1h-q044 · short · exam · AHL · Reactivity 3.1.14 · 2 marks
    "r3-1h-q044": {
      // EN: <p>Only two or three drops of indicator are added to the flask in a titration. Explain why a large volume of indicator should not be used.</p>
      stem: "<p>在滴定中，只需向錐形瓶加入兩三滴指示劑。解釋 (explain) 為甚麼不應該使用大量的指示劑。</p>",
      hints: [
        // EN: Remember what an indicator is chemically: HIn ⇌ H<sup>+</sup> + In<sup>−</sup>.
        "記住指示劑在化學上是甚麼：HIn ⇌ H<sup>+</sup> + In<sup>−</sup>。",
      ],
      // EN: <p>Think of HIn as a very small extra amount of acid in the flask. A few drops contain a tiny amount, which is negligible. A large volume would not be.</p>
      solution: "<p>可以把 HIn 想成錐形瓶中很少量的額外的酸。幾滴所含的量極少，可以忽略。大量的話就不能忽略。</p>",
      // EN: <p>An indicator is itself a weak acid (or base), so it reacts with the alkali (or acid) being added. A large amount would use up some of the titrant, so the volume at the end point would no longer match the equivalence point. A few drops contain a negligible amount.</p>
      answer: "<p>指示劑本身是弱酸（或弱鹼），所以它會和加入的鹼（或酸）反應。大量的指示劑會用掉部分滴定劑，所以終點的體積就不再與當量點相符。幾滴所含的量可以忽略。</p>",
      markscheme: [
        // EN: The indicator is itself a weak acid / base, so it reacts with the titrant.
        "指示劑本身是弱酸／弱鹼，所以它會和滴定劑反應。",
        // EN: A large amount would change the volume of titrant needed, so the end point would not match the equivalence point (a few drops have a negligible effect).
        "大量的指示劑會改變所需的滴定劑體積，所以終點不會與當量點相符（幾滴的影響可以忽略）。",
      ],
    },

    // ── r3-1h-q045 · multi · exam · AHL · Reactivity 3.1.14 · 1 mark
    "r3-1h-q045": {
      // EN: <p>Which statements about an indicator HIn with p<i>K</i><sub>a</sub> = 6.0 are correct? Select all that apply.</p>
      stem: "<p>關於 p<i>K</i><sub>a</sub> = 6.0 的指示劑 HIn，以下哪些陳述是正確的？選出所有適用的答案。</p>",
      options: [
        // EN: At pH 6.0, [HIn] = [In<sup>−</sup>].
        "在 pH 6.0，[HIn] = [In<sup>−</sup>]。",
        // EN: At pH 7.0, [In<sup>−</sup>] is ten times [HIn].
        "在 pH 7.0，[In<sup>−</sup>] 是 [HIn] 的十倍。",
        // EN: The colour changes sharply at exactly pH 6.0, with no mixed colour.
        "顏色剛好在 pH 6.0 急劇改變，沒有混合的顏色。",
        // EN: A strong acid would make a better indicator, because it ionizes completely.
        "強酸會是較好的指示劑，因為它完全電離。",
      ],
      hints: [
        // EN: Use [In<sup>−</sup>] / [HIn] = <i>K</i><sub>a</sub> / [H<sup>+</sup>] = 10<sup>pH − p<i>K</i><sub>a</sub></sup>.
        "使用 [In<sup>−</sup>] / [HIn] = <i>K</i><sub>a</sub> / [H<sup>+</sup>] = 10<sup>pH − p<i>K</i><sub>a</sub></sup>。",
      ],
      // EN: <p>At pH = p<i>K</i><sub>a</sub> the ratio is 10<sup>0</sup> = 1, so the amounts are equal. One pH unit higher, the ratio is 10<sup>1</sup> = 10.</p>
      solution: "<p>在 pH = p<i>K</i><sub>a</sub> 時，比例是 10<sup>0</sup> = 1，所以兩者的量相等。pH 高一個單位，比例是 10<sup>1</sup> = 10。</p>",
      misconception: {
        // EN (option C): Near the p<i>K</i><sub>a</sub> both forms are present, so the colour passes through a mixed colour. The eye sees a change over about 2 pH units, around the p<i>K</i><sub>a</sub>.
        "2": "在 p<i>K</i><sub>a</sub> 附近，兩種形式都存在，所以顏色會經過混合的顏色。眼睛看到的變化，是在 p<i>K</i><sub>a</sub> 前後約 2 個 pH 單位的範圍內發生。",
        // EN (option D): A strong acid is fully ionized, so there is no equilibrium between HIn and In<sup>−</sup> to respond to [H<sup>+</sup>]. An indicator must be a weak acid.
        "3": "強酸完全電離，所以 HIn 和 In<sup>−</sup> 之間沒有可以回應 [H<sup>+</sup>] 的平衡。指示劑必須是弱酸。",
      },
    },

  }
});
