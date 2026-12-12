/* r3-1h — ja question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'r3-1h', {
  questions: {

    // ── r3-1h-q001 · mcq · foundation · AHL · Reactivity 3.1.9 · 1 mark
    "r3-1h-q001": {
      // EN: <p>A solution at 298 K has a pH of 9.40. What is its pOH?</p>
      stem: "<p>298 K で、ある水溶液の pH は 9.40 です。この水溶液の pOH はいくつですか。</p>",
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
        "298 K では pH + pOH = 14.00 です。",
      ],
      // EN: <div class="worked__math">pOH = 14.00 − pH = 14.00 − 9.40 = <b>4.60</b></div>
      solution: "<div class=\"worked__math\">pOH = 14.00 − pH = 14.00 − 9.40 = <b>4.60</b></div>",
      misconception: {
        // EN (option A): pH and pOH are only equal in a neutral solution (both 7.00). This solution is alkaline, so its pOH is below 7.
        "0": "pH と pOH が等しいのは、中性の水溶液（どちらも 7.00）のときだけです。この水溶液はアルカリ性なので、pOH は 7 より小さくなります。",
        // EN (option B): pH and pOH add up to 14.00 at 298 K. They are not added to 14 to give pOH.
        "1": "298 K では pH と pOH の和が 14.00 になります。pOH を求めるのに 14 に足すのではありません。",
        // EN (option C): That is [H<sup>+</sup>] = 10<sup>−9.40</sup>, a concentration. pOH is a number on a log scale, like pH.
        "2": "これは [H<sup>+</sup>] = 10<sup>−9.40</sup>、つまり濃度です。pOH は、pH と同じく対数目盛の数です。",
      },
    },

    // ── r3-1h-q002 · numeric · foundation · AHL · Reactivity 3.1.9 · 1 mark
    "r3-1h-q002": {
      // EN: <p>Calculate the pOH of 0.0050 <span class="unit">mol dm-3</span> potassium hydroxide, <span class="chem">KOH</span>, at 298 K. Give your answer to 2 decimal places.</p>
      stem: "<p>298 K で、0.0050 <span class=\"unit\">mol dm-3</span> の水酸化カリウム <span class=\"chem\">KOH</span> の pOH を計算しなさい。答えは小数第 2 位まで求めなさい。</p>",
      hints: [
        // EN: KOH is a strong base: it is fully ionized, so [OH<sup>−</sup>] equals the concentration of KOH.
        "KOH は強塩基で、完全に電離するので、[OH<sup>−</sup>] は KOH の濃度に等しくなります。",
        // EN: pOH = −log[OH<sup>−</sup>].
        "pOH = −log[OH<sup>−</sup>]。",
      ],
      // EN: <div class="worked__math">[OH<sup>−</sup>] = 0.0050 <span class="unit">mol dm-3</span></div><div class="worked__math">pOH = −log(0.0050) = <b>2.30</b></div><p>The pH is then 14.00 − 2.30 = 11.70.</p>
      solution: "<div class=\"worked__math\">[OH<sup>−</sup>] = 0.0050 <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">pOH = −log(0.0050) = <b>2.30</b></div><p>pH は 14.00 − 2.30 = 11.70 になります。</p>",
    },

    // ── r3-1h-q003 · numeric · foundation · AHL · Reactivity 3.1.9 · 2 marks
    "r3-1h-q003": {
      // EN: <p>A cleaning solution has [OH<sup>−</sup>] = 2.5 × 10<sup>−4</sup> <span class="unit">mol dm-3</span> at 298 K. Calculate its pH, to 2 decimal places.</p>
      stem: "<p>ある洗浄液の 298 K での [OH<sup>−</sup>] は 2.5 × 10<sup>−4</sup> <span class=\"unit\">mol dm-3</span> です。この pH を小数第 2 位まで計算しなさい。</p>",
      hints: [
        // EN: Find pOH first, from [OH<sup>−</sup>].
        "まず [OH<sup>−</sup>] から pOH を求めます。",
        // EN: Then use pH + pOH = 14.00.
        "次に pH + pOH = 14.00 を使います。",
      ],
      // EN: <div class="worked__math">pOH = −log(2.5 × 10<sup>−4</sup>) = 3.602</div><div class="worked__math">pH = 14.00 − 3.602 = <b>10.40</b></div>
      solution: "<div class=\"worked__math\">pOH = −log(2.5 × 10<sup>−4</sup>) = 3.602</div><div class=\"worked__math\">pH = 14.00 − 3.602 = <b>10.40</b></div>",
    },

    // ── r3-1h-q031 · mcq · exam · AHL · Reactivity 3.1.9 · 1 mark
    "r3-1h-q031": {
      // EN: <p>The pH of a solution at 298 K is 2.70. What is [OH<sup>−</sup>] in the solution, in <span class="unit">mol dm-3</span>?</p>
      stem: "<p>298 K で、ある水溶液の pH は 2.70 です。この水溶液の [OH<sup>−</sup>] は <span class=\"unit\">mol dm-3</span> でいくらですか。</p>",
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
        "まず pOH を求めます。",
        // EN: [OH<sup>−</sup>] = 10<sup>−pOH</sup>.
        "[OH<sup>−</sup>] = 10<sup>−pOH</sup>。",
      ],
      // EN: <div class="worked__math">pOH = 14.00 − 2.70 = 11.30</div><div class="worked__math">[OH<sup>−</sup>] = 10<sup>−11.30</sup> = <b>5.0 × 10<sup>−12</sup> <span class="unit">mol dm-3</span></b></div><p>Check: [H<sup>+</sup>] × [OH<sup>−</sup>] = (2.0 × 10<sup>−3</sup>)(5.0 × 10<sup>−12</sup>) = 1.0 × 10<sup>−14</sup> = <i>K</i><sub>w</sub>.</p>
      solution: "<div class=\"worked__math\">pOH = 14.00 − 2.70 = 11.30</div><div class=\"worked__math\">[OH<sup>−</sup>] = 10<sup>−11.30</sup> = <b>5.0 × 10<sup>−12</sup> <span class=\"unit\">mol dm-3</span></b></div><p>確認：[H<sup>+</sup>] × [OH<sup>−</sup>] = (2.0 × 10<sup>−3</sup>)(5.0 × 10<sup>−12</sup>) = 1.0 × 10<sup>−14</sup> = <i>K</i><sub>w</sub>。</p>",
      misconception: {
        // EN (option A): That is [H<sup>+</sup>] = 10<sup>−2.70</sup>. An acidic solution has a very small [OH<sup>−</sup>].
        "0": "これは [H<sup>+</sup>] = 10<sup>−2.70</sup> です。酸性の水溶液では、[OH<sup>−</sup>] はとても小さくなります。",
        // EN (option C): Check the power of ten: pOH is 11.30, so [OH<sup>−</sup>] = 10<sup>−11.30</sup>, not 10<sup>−2.30</sup>.
        "2": "10 の指数を確かめましょう。pOH は 11.30 なので、[OH<sup>−</sup>] = 10<sup>−11.30</sup> で、10<sup>−2.30</sup> ではありません。",
        // EN (option D): 11.30 is the pOH, not the concentration. Convert it with [OH<sup>−</sup>] = 10<sup>−pOH</sup>.
        "3": "11.30 は pOH であって、濃度ではありません。[OH<sup>−</sup>] = 10<sup>−pOH</sup> で変換します。",
      },
    },

    // ── r3-1h-q004 · mcq · foundation · AHL · Reactivity 3.1.10 · 1 mark
    "r3-1h-q004": {
      // EN: <p>Data for four weak acids are given. Which is the <strong>strongest</strong> acid?</p>
      stem: "<p>4 つの弱酸のデータが与えられています。<strong>最も強い</strong>酸はどれですか。</p>",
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
        "4 つを同じ尺度にそろえます。p<i>K</i><sub>a</sub> = −log <i>K</i><sub>a</sub>。",
        // EN: Stronger acid: larger <i>K</i><sub>a</sub>, smaller p<i>K</i><sub>a</sub>.
        "強い酸ほど、<i>K</i><sub>a</sub> は大きく、p<i>K</i><sub>a</sub> は小さくなります。",
      ],
      // EN: <p>Convert: X has p<i>K</i><sub>a</sub> = −log(1.8 × 10<sup>−4</sup>) = 3.74; Z has p<i>K</i><sub>a</sub> = 5.20. The order of p<i>K</i><sub>a</sub> is X 3.74 &lt; W 4.20 &lt; Y 4.87 &lt; Z 5.20. The smallest p<i>K</i><sub>a</sub> is the strongest acid: <b>X</b>.</p>
      solution: "<p>変換します。X の p<i>K</i><sub>a</sub> = −log(1.8 × 10<sup>−4</sup>) = 3.74、Z の p<i>K</i><sub>a</sub> = 5.20 です。p<i>K</i><sub>a</sub> の順は X 3.74 &lt; W 4.20 &lt; Y 4.87 &lt; Z 5.20 です。p<i>K</i><sub>a</sub> が最も小さいものが最も強い酸なので、答えは <b>X</b> です。</p>",
      misconception: {
        // EN (option B): Convert before you compare. <i>K</i><sub>a</sub> = 1.8 × 10<sup>−4</sup> is a p<i>K</i><sub>a</sub> of 3.74, which is smaller than 4.20.
        "1": "くらべる前に変換しましょう。<i>K</i><sub>a</sub> = 1.8 × 10<sup>−4</sup> は p<i>K</i><sub>a</sub> 3.74 にあたり、4.20 より小さい値です。",
        // EN (option C): A larger p<i>K</i><sub>a</sub> means a weaker acid, not a stronger one. pKa = −log Ka, so the scale runs the other way.
        "2": "p<i>K</i><sub>a</sub> が大きいほど弱い酸で、強い酸ではありません。pKa = −log Ka なので、尺度の向きが逆です。",
        // EN (option D): Z has the smallest <i>K</i><sub>a</sub> (p<i>K</i><sub>a</sub> 5.20), so it is the weakest acid here.
        "3": "Z は <i>K</i><sub>a</sub> が最も小さい（p<i>K</i><sub>a</sub> 5.20）ので、ここでは最も弱い酸です。",
      },
    },

    // ── r3-1h-q005 · mcq · foundation · AHL · Reactivity 3.1.10 · 1 mark
    "r3-1h-q005": {
      // EN: <p>Which is the acid dissociation constant expression for methanoic acid, <span class="chem">HCOOH</span>?</p>
      stem: "<p>メタン酸 <span class=\"chem\">HCOOH</span> の酸解離定数の式として正しいものはどれですか。</p>",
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
        "まず電離の式を書きます：<span class=\"chem\">HCOOH <=> H+ + HCOO-</span>。",
      ],
      // EN: <p><span class="chem">HCOOH(aq) <=> H+(aq) + HCOO-(aq)</span></p><div class="worked__math"><i>K</i><sub>a</sub> = [H<sup>+</sup>][HCOO<sup>−</sup>] / [HCOOH]</div>
      solution: "<p><span class=\"chem\">HCOOH(aq) <=> H+(aq) + HCOO-(aq)</span></p><div class=\"worked__math\"><i>K</i><sub>a</sub> = [H<sup>+</sup>][HCOO<sup>−</sup>] / [HCOOH]</div>",
      misconception: {
        // EN (option A): This is upside down. Products of the ionization go on top: <span class="chem">HCOOH <=> H+ + HCOO-</span>.
        "0": "分母と分子が逆です。電離の生成物が上（分子）に来ます：<span class=\"chem\">HCOOH <=> H+ + HCOO-</span>。",
        // EN (option C): The concentration of the un-ionized acid must be on the bottom of the expression.
        "2": "電離していない酸の濃度が、式の下（分母）になければなりません。",
        // EN (option D): Water is the solvent. Its concentration is almost constant and is not written in the expression.
        "3": "水は溶媒です。濃度はほぼ一定で、式には書きません。",
      },
    },

    // ── r3-1h-q013 · order · foundation · AHL · Reactivity 3.1.10 · 1 mark
    "r3-1h-q013": {
      // EN: <p>Put these bases in order of strength, <strong>weakest first</strong>. The values are given.</p>
      stem: "<p>これらの塩基を、強さの順に並べなさい。<strong>最も弱いものを先に</strong>します。値は与えられています。</p>",
      options: [
        // EN: phenylamine, p<i>K</i><sub>b</sub> = 9.13
        "フェニルアミン、p<i>K</i><sub>b</sub> = 9.13",
        // EN: pyridine, <i>K</i><sub>b</sub> = 1.7 × 10<sup>−9</sup>
        "ピリジン、<i>K</i><sub>b</sub> = 1.7 × 10<sup>−9</sup>",
        // EN: ammonia, p<i>K</i><sub>b</sub> = 4.75
        "アンモニア、p<i>K</i><sub>b</sub> = 4.75",
        // EN: methylamine, <i>K</i><sub>b</sub> = 4.6 × 10<sup>−4</sup>
        "メチルアミン、<i>K</i><sub>b</sub> = 4.6 × 10<sup>−4</sup>",
      ],
      hints: [
        // EN: Convert the <i>K</i><sub>b</sub> values to p<i>K</i><sub>b</sub> = −log <i>K</i><sub>b</sub>.
        "<i>K</i><sub>b</sub> の値を p<i>K</i><sub>b</sub> = −log <i>K</i><sub>b</sub> に変換します。",
        // EN: Weaker base: smaller <i>K</i><sub>b</sub>, larger p<i>K</i><sub>b</sub>.
        "弱い塩基ほど、<i>K</i><sub>b</sub> は小さく、p<i>K</i><sub>b</sub> は大きくなります。",
      ],
      // EN: <p>p<i>K</i><sub>b</sub> values: phenylamine 9.13, pyridine 8.77, ammonia 4.75, methylamine 3.34. Weakest base has the largest p<i>K</i><sub>b</sub>: phenylamine &lt; pyridine &lt; ammonia &lt; methylamine.</p>
      solution: "<p>p<i>K</i><sub>b</sub> の値：フェニルアミン 9.13、ピリジン 8.77、アンモニア 4.75、メチルアミン 3.34。最も弱い塩基は p<i>K</i><sub>b</sub> が最大のものです。フェニルアミン &lt; ピリジン &lt; アンモニア &lt; メチルアミン。</p>",
    },

    // ── r3-1h-q014 · numeric · exam · AHL · Reactivity 3.1.10 · 3 marks
    "r3-1h-q014": {
      // EN: <p>Calculate the pH of 0.200 <span class="unit">mol dm-3</span> methanoic acid, <span class="chem">HCOOH</span>. p<i>K</i><sub>a</sub>(HCOOH) = 3.75. State one assumption you make.</p><p>Enter the pH to 2 decimal places.</p>
      stem: "<p>0.200 <span class=\"unit\">mol dm-3</span> のメタン酸 <span class=\"chem\">HCOOH</span> の pH を計算しなさい。p<i>K</i><sub>a</sub>(HCOOH) = 3.75。使った仮定を 1 つ述べなさい。</p><p>pH を小数第 2 位まで入力しなさい。</p>",
      hints: [
        // EN: <i>K</i><sub>a</sub> = 10<sup>−3.75</sup>. Write the <i>K</i><sub>a</sub> expression with [H<sup>+</sup>] = [HCOO<sup>−</sup>].
        "<i>K</i><sub>a</sub> = 10<sup>−3.75</sup>。[H<sup>+</sup>] = [HCOO<sup>−</sup>] として <i>K</i><sub>a</sub> の式を書きます。",
        // EN: Assume [HCOOH] ≈ 0.200 <span class="unit">mol dm-3</span>, so [H<sup>+</sup>]<sup>2</sup> = <i>K</i><sub>a</sub> × 0.200.
        "[HCOOH] ≈ 0.200 <span class=\"unit\">mol dm-3</span> と仮定すると、[H<sup>+</sup>]<sup>2</sup> = <i>K</i><sub>a</sub> × 0.200 です。",
      ],
      // EN: <div class="worked__math"><i>K</i><sub>a</sub> = 10<sup>−3.75</sup> = 1.778 × 10<sup>−4</sup></div><div class="worked__math">[H<sup>+</sup>]<sup>2</sup> = 1.778 × 10<sup>−4</sup> × 0.200 = 3.557 × 10<sup>−5</sup></div><div class="worked__math">[H<sup>+</sup>] = 5.964 × 10<sup>−3</sup> <span class="unit">mol dm-3</span></div><div class="worked__math">pH = −log(5.964 × 10<sup>−3</sup>) = <b>2.22</b></div><p>Assumptions: the ionization is so small that [HCOOH] at equilibrium ≈ 0.200 <span class="unit">mol dm-3</span> (here 3 % ionizes); [H<sup>+</sup>] = [HCOO<sup>−</sup>] (H<sup>+</sup> from water is negligible).</p>
      solution: "<div class=\"worked__math\"><i>K</i><sub>a</sub> = 10<sup>−3.75</sup> = 1.778 × 10<sup>−4</sup></div><div class=\"worked__math\">[H<sup>+</sup>]<sup>2</sup> = 1.778 × 10<sup>−4</sup> × 0.200 = 3.557 × 10<sup>−5</sup></div><div class=\"worked__math\">[H<sup>+</sup>] = 5.964 × 10<sup>−3</sup> <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">pH = −log(5.964 × 10<sup>−3</sup>) = <b>2.22</b></div><p>仮定：電離はごくわずかなので、平衡時の [HCOOH] ≈ 0.200 <span class=\"unit\">mol dm-3</span>（ここでは 3 % が電離）。[H<sup>+</sup>] = [HCOO<sup>−</sup>]（水から生じる H<sup>+</sup> は無視できる）。</p>",
    },

    // ── r3-1h-q015 · numeric · exam · AHL · Reactivity 3.1.10 · 2 marks
    "r3-1h-q015": {
      // EN: <p>A 0.150 <span class="unit">mol dm-3</span> solution of a weak monoprotic acid, HA, has a pH of 2.85. Calculate <i>K</i><sub>a</sub> for HA.</p>
      stem: "<p>弱い 1 価の酸 HA の 0.150 <span class=\"unit\">mol dm-3</span> 水溶液の pH は 2.85 です。HA の <i>K</i><sub>a</sub> を計算しなさい。</p>",
      hints: [
        // EN: [H<sup>+</sup>] = 10<sup>−2.85</sup>, and [A<sup>−</sup>] = [H<sup>+</sup>].
        "[H<sup>+</sup>] = 10<sup>−2.85</sup>、また [A<sup>−</sup>] = [H<sup>+</sup>] です。",
        // EN: <i>K</i><sub>a</sub> = [H<sup>+</sup>]<sup>2</sup> / 0.150. Do not forget to square.
        "<i>K</i><sub>a</sub> = [H<sup>+</sup>]<sup>2</sup> / 0.150。2 乗を忘れないようにしましょう。",
      ],
      // EN: <div class="worked__math">[H<sup>+</sup>] = 10<sup>−2.85</sup> = 1.413 × 10<sup>−3</sup> <span class="unit">mol dm-3</span></div><div class="worked__math"><i>K</i><sub>a</sub> = (1.413 × 10<sup>−3</sup>)<sup>2</sup> / 0.150 = <b>1.33 × 10<sup>−5</sup></b></div><p>[HA] is taken as 0.150 <span class="unit">mol dm-3</span>, because under 1 % of it ionizes.</p>
      solution: "<div class=\"worked__math\">[H<sup>+</sup>] = 10<sup>−2.85</sup> = 1.413 × 10<sup>−3</sup> <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\"><i>K</i><sub>a</sub> = (1.413 × 10<sup>−3</sup>)<sup>2</sup> / 0.150 = <b>1.33 × 10<sup>−5</sup></b></div><p>電離するのは 1 % 未満なので、[HA] は 0.150 <span class=\"unit\">mol dm-3</span> とします。</p>",
    },

    // ── r3-1h-q016 · numeric · exam · AHL · Reactivity 3.1.10 · 3 marks
    "r3-1h-q016": {
      // EN: <p>Calculate the pH of 0.0500 <span class="unit">mol dm-3</span> aqueous ammonia at 298 K. p<i>K</i><sub>b</sub>(<span class="chem">NH3</span>) = 4.75. Give the pH to 2 decimal places.</p>
      stem: "<p>298 K で、0.0500 <span class=\"unit\">mol dm-3</span> のアンモニア水の pH を計算しなさい。p<i>K</i><sub>b</sub>(<span class=\"chem\">NH3</span>) = 4.75。pH は小数第 2 位まで答えなさい。</p>",
      hints: [
        // EN: Use <i>K</i><sub>b</sub>: <span class="chem">NH3 + H2O <=> NH4+ + OH-</span>, with [NH<sub>4</sub><sup>+</sup>] = [OH<sup>−</sup>].
        "<i>K</i><sub>b</sub> を使います。<span class=\"chem\">NH3 + H2O <=> NH4+ + OH-</span> で、[NH<sub>4</sub><sup>+</sup>] = [OH<sup>−</sup>] です。",
        // EN: Find [OH<sup>−</sup>], then pOH, then pH = 14.00 − pOH.
        "[OH<sup>−</sup>] を求め、次に pOH、そして pH = 14.00 − pOH を求めます。",
      ],
      // EN: <div class="worked__math"><i>K</i><sub>b</sub> = 10<sup>−4.75</sup> = 1.778 × 10<sup>−5</sup></div><div class="worked__math">[OH<sup>−</sup>] = √(1.778 × 10<sup>−5</sup> × 0.0500) = 9.43 × 10<sup>−4</sup> <span class="unit">mol dm-3</span></div><div class="worked__math">pOH = 3.03</div><div class="worked__math">pH = 14.00 − 3.03 = <b>10.97</b></div><p>A common slip is to stop at the pOH, or to treat [OH<sup>−</sup>] as [H<sup>+</sup>].</p>
      solution: "<div class=\"worked__math\"><i>K</i><sub>b</sub> = 10<sup>−4.75</sup> = 1.778 × 10<sup>−5</sup></div><div class=\"worked__math\">[OH<sup>−</sup>] = √(1.778 × 10<sup>−5</sup> × 0.0500) = 9.43 × 10<sup>−4</sup> <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">pOH = 3.03</div><div class=\"worked__math\">pH = 14.00 − 3.03 = <b>10.97</b></div><p>よくあるミスは、pOH で止めてしまうことや、[OH<sup>−</sup>] を [H<sup>+</sup>] として扱ってしまうことです。</p>",
    },

    // ── r3-1h-q017 · mcq · exam · AHL · Reactivity 3.1.11 · 1 mark
    "r3-1h-q017": {
      // EN: <p>p<i>K</i><sub>a</sub>(HCOOH) = 3.75 and p<i>K</i><sub>a</sub>(CH<sub>3</sub>COOH) = 4.76. Which statement is correct?</p>
      stem: "<p>p<i>K</i><sub>a</sub>(HCOOH) = 3.75、p<i>K</i><sub>a</sub>(CH<sub>3</sub>COOH) = 4.76 です。正しい記述はどれですか。</p>",
      options: [
        // EN: Methanoate is a stronger base than ethanoate, because methanoic acid is the stronger acid.
        "メタン酸の酸としての強さが大きいので、メタン酸イオンはエタン酸イオンより強い塩基である。",
        // EN: Both conjugate bases have the same strength, because both acids are weak.
        "どちらの酸も弱酸なので、2 つの共役塩基の強さは同じである。",
        // EN: Ethanoate is a stronger base, because ethanoic acid has the larger <i>K</i><sub>a</sub>.
        "エタン酸のほうが <i>K</i><sub>a</sub> が大きいので、エタン酸イオンのほうが強い塩基である。",
        // EN: Ethanoate, <span class="chem">CH3COO-</span>, is a stronger base than methanoate, <span class="chem">HCOO-</span>.
        "エタン酸イオン <span class=\"chem\">CH3COO-</span> は、メタン酸イオン <span class=\"chem\">HCOO-</span> より強い塩基である。",
      ],
      hints: [
        // EN: p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00 for a conjugate pair.
        "共役な対では p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00 です。",
      ],
      // EN: <p>p<i>K</i><sub>b</sub>(HCOO<sup>−</sup>) = 14.00 − 3.75 = 10.25; p<i>K</i><sub>b</sub>(CH<sub>3</sub>COO<sup>−</sup>) = 14.00 − 4.76 = 9.24. The smaller p<i>K</i><sub>b</sub> belongs to ethanoate, so ethanoate is the stronger base. Ethanoic acid is the weaker acid, so its conjugate base is stronger.</p>
      solution: "<p>p<i>K</i><sub>b</sub>(HCOO<sup>−</sup>) = 14.00 − 3.75 = 10.25、p<i>K</i><sub>b</sub>(CH<sub>3</sub>COO<sup>−</sup>) = 14.00 − 4.76 = 9.24 です。p<i>K</i><sub>b</sub> が小さいのはエタン酸イオンなので、エタン酸イオンのほうが強い塩基です。エタン酸は弱いほうの酸なので、その共役塩基は強くなります。</p>",
      misconception: {
        // EN (option A): It is the other way round. The stronger the acid, the weaker its conjugate base, because <i>K</i><sub>a</sub> × <i>K</i><sub>b</sub> = <i>K</i><sub>w</sub>.
        "0": "逆です。酸が強いほど共役塩基は弱くなります。<i>K</i><sub>a</sub> × <i>K</i><sub>b</sub> = <i>K</i><sub>w</sub> だからです。",
        // EN (option B): Weak acids differ in strength, so their conjugate bases differ too. Use p<i>K</i><sub>b</sub> = 14.00 − p<i>K</i><sub>a</sub>.
        "1": "弱酸でも強さは異なるので、共役塩基の強さも異なります。p<i>K</i><sub>b</sub> = 14.00 − p<i>K</i><sub>a</sub> を使います。",
        // EN (option C): The conclusion is right but the reason is wrong: ethanoic acid has the larger p<i>K</i><sub>a</sub>, so the <em>smaller</em> <i>K</i><sub>a</sub>.
        "2": "結論は正しいですが、理由が間違っています。エタン酸は p<i>K</i><sub>a</sub> が大きいので、<i>K</i><sub>a</sub> は<em>小さい</em>のです。",
      },
    },

    // ── r3-1h-q006 · mcq · foundation · AHL · Reactivity 3.1.11 · 1 mark
    "r3-1h-q006": {
      // EN: <p>The conjugate acid of a weak base B has p<i>K</i><sub>a</sub> = 10.64 at 298 K. What is p<i>K</i><sub>b</sub> of B?</p>
      stem: "<p>弱塩基 B の共役酸の p<i>K</i><sub>a</sub> は、298 K で 10.64 です。B の p<i>K</i><sub>b</sub> はいくつですか。</p>",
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
        "298 K の共役な対では、p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00 です。",
      ],
      // EN: <div class="worked__math">p<i>K</i><sub>b</sub> = 14.00 − 10.64 = <b>3.36</b></div>
      solution: "<div class=\"worked__math\">p<i>K</i><sub>b</sub> = 14.00 − 10.64 = <b>3.36</b></div>",
      misconception: {
        // EN (option A): p<i>K</i><sub>a</sub> and p<i>K</i><sub>b</sub> of a conjugate pair are only equal if both are 7.00. Here they add up to 14.00.
        "0": "共役な対の p<i>K</i><sub>a</sub> と p<i>K</i><sub>b</sub> が等しいのは、どちらも 7.00 のときだけです。ここでは、和が 14.00 になります。",
        // EN (option B): p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00, so subtract from 14.00, do not add.
        "1": "p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00 なので、14.00 から引きます。足してはいけません。",
        // EN (option C): That is <i>K</i><sub>a</sub> = 10<sup>−10.64</sup>, not a p<i>K</i><sub>b</sub>.
        "2": "これは <i>K</i><sub>a</sub> = 10<sup>−10.64</sup> であって、p<i>K</i><sub>b</sub> ではありません。",
      },
    },

    // ── r3-1h-q018 · numeric · exam · AHL · Reactivity 3.1.11 · 2 marks
    "r3-1h-q018": {
      // EN: <p>Benzoic acid, <span class="chem">C6H5COOH</span>, has p<i>K</i><sub>a</sub> = 4.20. Calculate <i>K</i><sub>b</sub> of the benzoate ion, <span class="chem">C6H5COO-</span>, at 298 K.</p>
      stem: "<p>安息香酸 <span class=\"chem\">C6H5COOH</span> の p<i>K</i><sub>a</sub> は 4.20 です。298 K での安息香酸イオン <span class=\"chem\">C6H5COO-</span> の <i>K</i><sub>b</sub> を計算しなさい。</p>",
      hints: [
        // EN: p<i>K</i><sub>b</sub> = 14.00 − p<i>K</i><sub>a</sub>.
        "p<i>K</i><sub>b</sub> = 14.00 − p<i>K</i><sub>a</sub>。",
        // EN: <i>K</i><sub>b</sub> = 10<sup>−p<i>K</i><sub>b</sub></sup>.
        "<i>K</i><sub>b</sub> = 10<sup>−p<i>K</i><sub>b</sub></sup>。",
      ],
      // EN: <div class="worked__math">p<i>K</i><sub>b</sub> = 14.00 − 4.20 = 9.80</div><div class="worked__math"><i>K</i><sub>b</sub> = 10<sup>−9.80</sup> = <b>1.58 × 10<sup>−10</sup></b></div><p>Or: <i>K</i><sub>a</sub> = 10<sup>−4.20</sup> = 6.31 × 10<sup>−5</sup>, and <i>K</i><sub>b</sub> = <i>K</i><sub>w</sub> / <i>K</i><sub>a</sub> = 1.00 × 10<sup>−14</sup> / 6.31 × 10<sup>−5</sup> = 1.58 × 10<sup>−10</sup>.</p>
      solution: "<div class=\"worked__math\">p<i>K</i><sub>b</sub> = 14.00 − 4.20 = 9.80</div><div class=\"worked__math\"><i>K</i><sub>b</sub> = 10<sup>−9.80</sup> = <b>1.58 × 10<sup>−10</sup></b></div><p>別解：<i>K</i><sub>a</sub> = 10<sup>−4.20</sup> = 6.31 × 10<sup>−5</sup> で、<i>K</i><sub>b</sub> = <i>K</i><sub>w</sub> / <i>K</i><sub>a</sub> = 1.00 × 10<sup>−14</sup> / 6.31 × 10<sup>−5</sup> = 1.58 × 10<sup>−10</sup>。</p>",
    },

    // ── r3-1h-q007 · multi · foundation · AHL · Reactivity 3.1.12 · 2 marks
    "r3-1h-q007": {
      // EN: <p>Which of these salts give an aqueous solution with a pH <strong>greater than 7</strong> at 298 K? Select all that apply.</p>
      stem: "<p>次の塩のうち、298 K で水溶液の pH が <strong>7 より大きく</strong>なるものはどれですか。当てはまるものをすべて選びなさい。</p>",
      options: [
        // EN: sodium ethanoate, <span class="chem">CH3COONa</span>
        "エタン酸ナトリウム <span class=\"chem\">CH3COONa</span>",
        // EN: sodium carbonate, <span class="chem">Na2CO3</span>
        "炭酸ナトリウム <span class=\"chem\">Na2CO3</span>",
        // EN: ammonium chloride, <span class="chem">NH4Cl</span>
        "塩化アンモニウム <span class=\"chem\">NH4Cl</span>",
        // EN: sodium chloride, <span class="chem">NaCl</span>
        "塩化ナトリウム <span class=\"chem\">NaCl</span>",
        // EN: sodium hydrogencarbonate, <span class="chem">NaHCO3</span>
        "炭酸水素ナトリウム <span class=\"chem\">NaHCO3</span>",
      ],
      hints: [
        // EN: Ask for each ion: is it the conjugate of a weak acid or a weak base? Only those ions react with water.
        "それぞれのイオンについて、弱酸または弱塩基の共役かどうかを考えます。水と反応するのは、そのようなイオンだけです。",
        // EN: Anions of weak acids (CH<sub>3</sub>COO<sup>−</sup>, CO<sub>3</sub><sup>2−</sup>, HCO<sub>3</sub><sup>−</sup>) accept H<sup>+</sup> from water and make OH<sup>−</sup>.
        "弱酸の陰イオン（CH<sub>3</sub>COO<sup>−</sup>、CO<sub>3</sub><sup>2−</sup>、HCO<sub>3</sub><sup>−</sup>）は、水から H<sup>+</sup> を受け取って OH<sup>−</sup> をつくります。",
      ],
      // EN: <p>CH<sub>3</sub>COO<sup>−</sup>, CO<sub>3</sub><sup>2−</sup> and HCO<sub>3</sub><sup>−</sup> are conjugate bases of weak acids. Each accepts a proton from water and releases OH<sup>−</sup>, so these solutions are alkaline. NaHCO<sub>3</sub>(aq) is only weakly alkaline. NH<sub>4</sub>Cl is acidic and NaCl is neutral.</p>
      solution: "<p>CH<sub>3</sub>COO<sup>−</sup>、CO<sub>3</sub><sup>2−</sup>、HCO<sub>3</sub><sup>−</sup> は、弱酸の共役塩基です。どれも水からプロトンを受け取って OH<sup>−</sup> を生じるので、これらの水溶液はアルカリ性です。NaHCO<sub>3</sub>(aq) は弱いアルカリ性にとどまります。NH<sub>4</sub>Cl は酸性、NaCl は中性です。</p>",
      misconception: {
        // EN (option C): NH<sub>4</sub><sup>+</sup> is the conjugate acid of a weak base. It donates H<sup>+</sup> to water, so the solution is acidic.
        "2": "NH<sub>4</sub><sup>+</sup> は弱塩基の共役酸です。水に H<sup>+</sup> を与えるので、水溶液は酸性になります。",
        // EN (option D): Na<sup>+</sup> and Cl<sup>−</sup> come from a strong base and a strong acid. Neither reacts with water, so the solution is neutral.
        "3": "Na<sup>+</sup> と Cl<sup>−</sup> は、強塩基と強酸からできたイオンです。どちらも水と反応しないので、水溶液は中性です。",
      },
    },

    // ── r3-1h-q008 · mcq · foundation · AHL · Reactivity 3.1.12 · 1 mark
    "r3-1h-q008": {
      // EN: <p>Which equation shows why a solution of ammonium chloride is acidic?</p>
      stem: "<p>塩化アンモニウム水溶液が酸性になる理由を示す反応式はどれですか。</p>",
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
        "弱いものの共役にあたるイオンはどれでしょうか。そのイオンが水と反応します。",
      ],
      // EN: <p>NH<sub>4</sub><sup>+</sup> is the conjugate acid of the weak base NH<sub>3</sub>. It donates a proton to water: <span class="chem">NH4+ + H2O <=> NH3 + H3O+</span>. The H<sub>3</sub>O<sup>+</sup> lowers the pH below 7.</p>
      solution: "<p>NH<sub>4</sub><sup>+</sup> は弱塩基 NH<sub>3</sub> の共役酸です。水にプロトンを与えます：<span class=\"chem\">NH4+ + H2O <=> NH3 + H3O+</span>。H<sub>3</sub>O<sup>+</sup> が pH を 7 より小さくします。</p>",
      misconception: {
        // EN (option A): This only shows the salt dissolving into ions. It produces no H<sup>+</sup>, so it cannot explain the acidity.
        "0": "これは塩がイオンに溶けて分かれるようすを示すだけです。H<sup>+</sup> を生じないので、酸性の理由にはなりません。",
        // EN (option B): Cl<sup>−</sup> is the conjugate base of a strong acid. It is too weak a base to take a proton from water. (This equation would also make the solution alkaline.)
        "1": "Cl<sup>−</sup> は強酸の共役塩基です。塩基としては弱すぎて、水からプロトンを取れません。（この式だと、水溶液はアルカリ性になってしまいます。）",
        // EN (option C): This is ammonia acting as a base. It makes OH<sup>−</sup>, not H<sub>3</sub>O<sup>+</sup>.
        "2": "これは、アンモニアが塩基としてはたらく反応です。生じるのは H<sub>3</sub>O<sup>+</sup> ではなく OH<sup>−</sup> です。",
      },
    },

    // ── r3-1h-q019 · short · exam · AHL · Reactivity 3.1.12 · 2 marks
    "r3-1h-q019": {
      // EN: <p>A solution of sodium carbonate, <span class="chem">Na2CO3</span>, has a pH of about 11. Explain this, with an equation.</p>
      stem: "<p>炭酸ナトリウム <span class=\"chem\">Na2CO3</span> の水溶液の pH は約 11 です。これを、反応式を使って説明しなさい。</p>",
      hints: [
        // EN: Which ion comes from a weak acid?
        "弱酸からできたイオンはどちらでしょうか。",
        // EN: Show that ion taking H<sup>+</sup> from H<sub>2</sub>O.
        "そのイオンが H<sub>2</sub>O から H<sup>+</sup> を取る反応を示します。",
      ],
      // EN: <p>The carbonate ion hydrolyses: it accepts a proton from water. <span class="chem">CO3^2- + H2O <=> HCO3- + OH-</span>. The OH<sup>−</sup> produced makes the solution alkaline. Do not write H<sup>+</sup> as a product: a carbonate cannot make the solution acidic.</p>
      solution: "<p>炭酸イオンは加水分解します。水からプロトンを受け取ります。<span class=\"chem\">CO3^2- + H2O <=> HCO3- + OH-</span>。生じた OH<sup>−</sup> が水溶液をアルカリ性にします。生成物に H<sup>+</sup> を書いてはいけません。炭酸イオンは水溶液を酸性にできません。</p>",
      // EN: <p><span class="chem">CO3^2-(aq) + H2O(l) <=> HCO3-(aq) + OH-(aq)</span>. The carbonate ion is the conjugate base of a weak acid (HCO<sub>3</sub><sup>−</sup>). It accepts a proton from water, which releases OH<sup>−</sup> ions, so [OH<sup>−</sup>] &gt; [H<sup>+</sup>]. Na<sup>+</sup> does not react with water.</p>
      answer: "<p><span class=\"chem\">CO3^2-(aq) + H2O(l) <=> HCO3-(aq) + OH-(aq)</span>。炭酸イオンは、弱酸（HCO<sub>3</sub><sup>−</sup>）の共役塩基です。水からプロトンを受け取って OH<sup>−</sup> イオンを放出するので、[OH<sup>−</sup>] &gt; [H<sup>+</sup>] になります。Na<sup>+</sup> は水と反応しません。</p>",
      markscheme: [
        // EN: Equation: CO<sub>3</sub><sup>2−</sup> + H<sub>2</sub>O ⇌ HCO<sub>3</sub><sup>−</sup> + OH<sup>−</sup> (water must be a reactant; equilibrium or single arrow accepted).
        "反応式：CO<sub>3</sub><sup>2−</sup> + H<sub>2</sub>O ⇌ HCO<sub>3</sub><sup>−</sup> + OH<sup>−</sup>（水が反応物になっていること。平衡の矢印でも片矢印でもよい）。",
        // EN: CO<sub>3</sub><sup>2−</sup> is a (Brønsted–Lowry) base / conjugate base of a weak acid that accepts a proton from water, producing OH<sup>−</sup> ions (so [OH<sup>−</sup>] &gt; [H<sup>+</sup>]).
        "CO<sub>3</sub><sup>2−</sup> は（ブレンステッド・ローリーの）塩基、すなわち弱酸の共役塩基で、水からプロトンを受け取って OH<sup>−</sup> イオンを生じる（したがって [OH<sup>−</sup>] &gt; [H<sup>+</sup>]）。",
      ],
    },

    // ── r3-1h-q020 · mcq · exam · AHL · Reactivity 3.1.12 · 1 mark
    "r3-1h-q020": {
      // EN: <p>Solutions of four salts have the same concentration. Which solution has the <strong>lowest</strong> pH? (p<i>K</i><sub>a</sub> values: HCOOH 3.75, CH<sub>3</sub>COOH 4.76; p<i>K</i><sub>b</sub>(<span class="chem">NH3</span>) = 4.75)</p>
      stem: "<p>濃度が同じ 4 種類の塩の水溶液があります。pH が<strong>最も低い</strong>のはどれですか。（p<i>K</i><sub>a</sub> の値：HCOOH 3.75、CH<sub>3</sub>COOH 4.76。p<i>K</i><sub>b</sub>(<span class=\"chem\">NH3</span>) = 4.75）</p>",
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
        "それぞれの塩について、酸性、中性、アルカリ性のどれになるかを判断します。",
      ],
      // EN: <p>NH<sub>4</sub><sup>+</sup> (conjugate acid of a weak base) donates H<sup>+</sup> to water: acidic. KNO<sub>3</sub>: neutral. HCOONa and CH<sub>3</sub>COONa: alkaline. Lowest pH: <b>NH<sub>4</sub>NO<sub>3</sub></b>.</p>
      solution: "<p>NH<sub>4</sub><sup>+</sup>（弱塩基の共役酸）は水に H<sup>+</sup> を与えるので、酸性です。KNO<sub>3</sub> は中性。HCOONa と CH<sub>3</sub>COONa はアルカリ性です。pH が最も低いのは <b>NH<sub>4</sub>NO<sub>3</sub></b> です。</p>",
      misconception: {
        // EN (option B): K<sup>+</sup> and NO<sub>3</sub><sup>−</sup> come from a strong base and a strong acid, so this solution is neutral (pH 7). One of the others is acidic.
        "1": "K<sup>+</sup> と NO<sub>3</sub><sup>−</sup> は、強塩基と強酸からできたイオンなので、この水溶液は中性（pH 7）です。ほかのどれかは酸性になります。",
        // EN (option C): HCOO<sup>−</sup> is a base: it makes the solution alkaline, so its pH is above 7.
        "2": "HCOO<sup>−</sup> は塩基で、水溶液をアルカリ性にするので、pH は 7 より大きくなります。",
        // EN (option D): CH<sub>3</sub>COO<sup>−</sup> is a base, slightly stronger than HCOO<sup>−</sup>, so this solution has the highest pH of the four.
        "3": "CH<sub>3</sub>COO<sup>−</sup> は塩基で、HCOO<sup>−</sup> よりわずかに強いので、この水溶液は 4 つの中で pH が最も高くなります。",
      },
    },

    // ── r3-1h-q034 · numeric · challenge · AHL · Reactivity 3.1.12 · 3 marks
    "r3-1h-q034": {
      // EN: <p>Calculate the pH of 0.150 <span class="unit">mol dm-3</span> ammonium chloride, <span class="chem">NH4Cl</span>, at 298 K. p<i>K</i><sub>b</sub>(<span class="chem">NH3</span>) = 4.75. Give the pH to 2 decimal places.</p>
      stem: "<p>298 K で、0.150 <span class=\"unit\">mol dm-3</span> の塩化アンモニウム <span class=\"chem\">NH4Cl</span> 水溶液の pH を計算しなさい。p<i>K</i><sub>b</sub>(<span class=\"chem\">NH3</span>) = 4.75。pH は小数第 2 位まで答えなさい。</p>",
      hints: [
        // EN: NH<sub>4</sub><sup>+</sup> is a weak acid. Find its p<i>K</i><sub>a</sub> from p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00.
        "NH<sub>4</sub><sup>+</sup> は弱酸です。p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00 から p<i>K</i><sub>a</sub> を求めます。",
        // EN: Then treat it exactly like a weak acid: [H<sup>+</sup>] = √(<i>K</i><sub>a</sub> × 0.150).
        "あとは、弱酸とまったく同じように扱います：[H<sup>+</sup>] = √(<i>K</i><sub>a</sub> × 0.150)。",
      ],
      // EN: <div class="worked__math">p<i>K</i><sub>a</sub>(NH<sub>4</sub><sup>+</sup>) = 14.00 − 4.75 = 9.25</div><div class="worked__math"><i>K</i><sub>a</sub> = 10<sup>−9.25</sup> = 5.62 × 10<sup>−10</sup></div><div class="worked__math">[H<sup>+</sup>] = √(5.62 × 10<sup>−10</sup> × 0.150) = 9.18 × 10<sup>−6</sup> <span class="unit">mol dm-3</span></div><div class="worked__math">pH = <b>5.04</b></div>
      solution: "<div class=\"worked__math\">p<i>K</i><sub>a</sub>(NH<sub>4</sub><sup>+</sup>) = 14.00 − 4.75 = 9.25</div><div class=\"worked__math\"><i>K</i><sub>a</sub> = 10<sup>−9.25</sup> = 5.62 × 10<sup>−10</sup></div><div class=\"worked__math\">[H<sup>+</sup>] = √(5.62 × 10<sup>−10</sup> × 0.150) = 9.18 × 10<sup>−6</sup> <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">pH = <b>5.04</b></div>",
    },

    // ── r3-1h-q041 · numeric · challenge · AHL · Reactivity 3.1.11 · 3 marks
    "r3-1h-q041": {
      // EN: <p>A 0.100 <span class="unit">mol dm-3</span> solution of the sodium salt NaA of a weak acid HA has a pH of 8.60 at 298 K. Calculate <i>K</i><sub>a</sub> of HA.</p>
      stem: "<p>弱酸 HA のナトリウム塩 NaA の 0.100 <span class=\"unit\">mol dm-3</span> 水溶液の pH は、298 K で 8.60 です。HA の <i>K</i><sub>a</sub> を計算しなさい。</p>",
      hints: [
        // EN: A<sup>−</sup> + H<sub>2</sub>O ⇌ HA + OH<sup>−</sup>. Find [OH<sup>−</sup>] from the pH, then <i>K</i><sub>b</sub> of A<sup>−</sup>.
        "A<sup>−</sup> + H<sub>2</sub>O ⇌ HA + OH<sup>−</sup>。pH から [OH<sup>−</sup>] を求め、次に A<sup>−</sup> の <i>K</i><sub>b</sub> を求めます。",
        // EN: Finally <i>K</i><sub>a</sub> = <i>K</i><sub>w</sub> / <i>K</i><sub>b</sub>.
        "最後に <i>K</i><sub>a</sub> = <i>K</i><sub>w</sub> / <i>K</i><sub>b</sub> です。",
      ],
      // EN: <div class="worked__math">pOH = 14.00 − 8.60 = 5.40, so [OH<sup>−</sup>] = 10<sup>−5.40</sup> = 3.98 × 10<sup>−6</sup> <span class="unit">mol dm-3</span></div><div class="worked__math"><i>K</i><sub>b</sub>(A<sup>−</sup>) = (3.98 × 10<sup>−6</sup>)<sup>2</sup> / 0.100 = 1.58 × 10<sup>−10</sup></div><div class="worked__math"><i>K</i><sub>a</sub>(HA) = 1.00 × 10<sup>−14</sup> / 1.58 × 10<sup>−10</sup> = <b>6.31 × 10<sup>−5</sup></b></div><p>This is p<i>K</i><sub>a</sub> = 4.20, the value for benzoic acid.</p>
      solution: "<div class=\"worked__math\">pOH = 14.00 − 8.60 = 5.40 なので、[OH<sup>−</sup>] = 10<sup>−5.40</sup> = 3.98 × 10<sup>−6</sup> <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\"><i>K</i><sub>b</sub>(A<sup>−</sup>) = (3.98 × 10<sup>−6</sup>)<sup>2</sup> / 0.100 = 1.58 × 10<sup>−10</sup></div><div class=\"worked__math\"><i>K</i><sub>a</sub>(HA) = 1.00 × 10<sup>−14</sup> / 1.58 × 10<sup>−10</sup> = <b>6.31 × 10<sup>−5</sup></b></div><p>これは p<i>K</i><sub>a</sub> = 4.20 で、安息香酸の値です。</p>",
    },

    // ── r3-1h-q009 · mcq · foundation · AHL · Reactivity 3.1.13 · 1 mark
    "r3-1h-q009": {
      // EN: <p>Ethanoic acid is titrated with sodium hydroxide solution. What is the pH at the equivalence point?</p>
      stem: "<p>エタン酸を水酸化ナトリウム水溶液で滴定します。当量点での pH はどうなりますか。</p>",
      options: [
        // EN: greater than 7
        "7 より大きい",
        // EN: exactly 7
        "ちょうど 7",
        // EN: less than 7
        "7 より小さい",
        // EN: equal to the p<i>K</i><sub>a</sub> of ethanoic acid
        "エタン酸の p<i>K</i><sub>a</sub> に等しい",
      ],
      hints: [
        // EN: At equivalence the flask holds only the salt, CH<sub>3</sub>COONa, and water. Is that salt acidic, neutral or basic?
        "当量点では、フラスコには塩 CH<sub>3</sub>COONa と水だけがあります。その塩は酸性、中性、塩基性のどれでしょうか。",
      ],
      // EN: <p>At equivalence the solution contains CH<sub>3</sub>COO<sup>−</sup>, a weak base: <span class="chem">CH3COO- + H2O <=> CH3COOH + OH-</span>. So the pH is above 7 (about 8.7 for 0.1 <span class="unit">mol dm-3</span> solutions).</p>
      solution: "<p>当量点では、水溶液に弱塩基の CH<sub>3</sub>COO<sup>−</sup> が含まれます：<span class=\"chem\">CH3COO- + H2O <=> CH3COOH + OH-</span>。したがって pH は 7 より大きくなります（0.1 <span class=\"unit\">mol dm-3</span> の水溶液では約 8.7）。</p>",
      misconception: {
        // EN (option B): Only a strong acid–strong base titration reaches equivalence at pH 7. Here the flask then holds sodium ethanoate, which is basic.
        "1": "当量点が pH 7 になるのは、強酸と強塩基の滴定だけです。ここでは、フラスコには塩基性のエタン酸ナトリウムがあります。",
        // EN (option C): A pH below 7 at equivalence is typical of a strong acid with a weak base, where the salt contains NH<sub>4</sub><sup>+</sup>.
        "2": "当量点で pH が 7 より小さくなるのは、強酸と弱塩基の滴定に特有で、塩に NH<sub>4</sub><sup>+</sup> が含まれる場合です。",
        // EN (option D): pH = p<i>K</i><sub>a</sub> at the <em>half</em>-equivalence point, when half of the acid has been neutralized.
        "3": "pH = p<i>K</i><sub>a</sub> になるのは<em>半</em>当量点で、酸の半分が中和されたときです。",
      },
    },

    // ── r3-1h-q021 · mcq · exam · AHL · Reactivity 3.1.13 · 1 mark
    "r3-1h-q021": {
      // EN: <p>A pH curve starts at pH 1.0. The pH changes sharply from about 3 to about 7 at the equivalence point, which is at pH 5.3. After equivalence the pH levels off at about 9. Which titration does it show?</p>
      stem: "<p>pH 曲線は pH 1.0 から始まります。当量点では pH が約 3 から約 7 まで急に変化し、当量点の pH は 5.3 です。当量点のあとは、pH は約 9 で落ち着きます。これはどの滴定を示していますか。</p>",
      options: [
        // EN: A strong base added to a strong acid
        "強塩基を強酸に加える",
        // EN: A strong base added to a weak acid
        "強塩基を弱酸に加える",
        // EN: A weak base added to a strong acid
        "弱塩基を強酸に加える",
        // EN: A weak base added to a weak acid
        "弱塩基を弱酸に加える",
      ],
      hints: [
        // EN: The start tells you about the acid in the flask. The level reached at the end tells you about the base.
        "初めの pH からは、フラスコ内の酸がわかります。最後に落ち着く pH からは、塩基がわかります。",
        // EN: Equivalence below 7 means the salt formed is acidic.
        "当量点が 7 より小さいなら、できた塩は酸性です。",
      ],
      // EN: <p>Start at pH 1.0: a strong acid in the flask. Equivalence at 5.3 (below 7) and a final pH of only about 9: the base is weak (the excess NH<sub>3</sub> and NH<sub>4</sub><sup>+</sup> form a buffer). So it is a <b>weak base added to a strong acid</b>.</p>
      solution: "<p>pH 1.0 から始まるので、フラスコには強酸があります。当量点は 5.3（7 より小さい）で、最後の pH は約 9 にしかなりません。塩基は弱いのです（過剰な NH<sub>3</sub> と NH<sub>4</sub><sup>+</sup> が緩衝液になります）。したがって、<b>弱塩基を強酸に加える</b>滴定です。</p>",
      misconception: {
        // EN (option A): With a strong base the equivalence point would be at pH 7 and the final pH would be about 12–13.
        "0": "強塩基なら、当量点は pH 7 で、最後の pH は約 12〜13 になります。",
        // EN (option B): A weak acid starts near pH 3, not pH 1, and its equivalence point is above 7.
        "1": "弱酸は pH 1 ではなく、pH 3 付近から始まり、当量点は 7 より大きくなります。",
        // EN (option D): A weak acid would start near pH 3, and a weak acid–weak base curve has no sharp jump at all.
        "3": "弱酸なら pH 3 付近から始まります。また、弱酸と弱塩基の曲線には、急な変化がまったくありません。",
      },
    },

    // ── r3-1h-q022 · numeric · exam · AHL · Reactivity 3.1.13 · 2 marks
    "r3-1h-q022": {
      // EN: <p>20.0 <span class="unit">cm3</span> of a weak monoprotic acid is titrated with sodium hydroxide. The equivalence point is at 16.40 <span class="unit">cm3</span>. After 8.20 <span class="unit">cm3</span> of the alkali has been added, the pH is 4.87.</p><p>Determine <i>K</i><sub>a</sub> of the acid.</p>
      stem: "<p>弱い 1 価の酸 20.0 <span class=\"unit\">cm3</span> を水酸化ナトリウムで滴定します。当量点は 16.40 <span class=\"unit\">cm3</span> です。アルカリを 8.20 <span class=\"unit\">cm3</span> 加えたとき、pH は 4.87 でした。</p><p>この酸の <i>K</i><sub>a</sub> を求めなさい。</p>",
      hints: [
        // EN: 8.20 <span class="unit">cm3</span> is exactly half of 16.40 <span class="unit">cm3</span>. What is special about that point?
        "8.20 <span class=\"unit\">cm3</span> は、16.40 <span class=\"unit\">cm3</span> のちょうど半分です。その点にはどんな特徴があるでしょうか。",
        // EN: At half-equivalence, [HA] = [A<sup>−</sup>], so pH = p<i>K</i><sub>a</sub>.
        "半当量点では [HA] = [A<sup>−</sup>] なので、pH = p<i>K</i><sub>a</sub> です。",
      ],
      // EN: <div class="worked__math">8.20 = ½ × 16.40, so this is the half-equivalence point: p<i>K</i><sub>a</sub> = pH = 4.87</div><div class="worked__math"><i>K</i><sub>a</sub> = 10<sup>−4.87</sup> = <b>1.35 × 10<sup>−5</sup></b></div><p>Why: half of the HA has become A<sup>−</sup>, so [HA] = [A<sup>−</sup>] and <i>K</i><sub>a</sub> = [H<sup>+</sup>][A<sup>−</sup>]/[HA] = [H<sup>+</sup>].</p>
      solution: "<div class=\"worked__math\">8.20 = ½ × 16.40 なので、これは半当量点です：p<i>K</i><sub>a</sub> = pH = 4.87</div><div class=\"worked__math\"><i>K</i><sub>a</sub> = 10<sup>−4.87</sup> = <b>1.35 × 10<sup>−5</sup></b></div><p>理由：HA の半分が A<sup>−</sup> になっているので、[HA] = [A<sup>−</sup>] となり、<i>K</i><sub>a</sub> = [H<sup>+</sup>][A<sup>−</sup>]/[HA] = [H<sup>+</sup>] です。</p>",
    },

    // ── r3-1h-q023 · multi · exam · AHL · Reactivity 3.1.13 · 2 marks
    "r3-1h-q023": {
      // EN: <p>Which statements describe the pH curve when 0.10 <span class="unit">mol dm-3</span> sodium hydroxide is added to 25 <span class="unit">cm3</span> of 0.10 <span class="unit">mol dm-3</span> ethanoic acid? Select all that apply.</p>
      stem: "<p>0.10 <span class=\"unit\">mol dm-3</span> の水酸化ナトリウムを、0.10 <span class=\"unit\">mol dm-3</span> のエタン酸 25 <span class=\"unit\">cm3</span> に加えたときの pH 曲線について正しい記述はどれですか。当てはまるものをすべて選びなさい。</p>",
      options: [
        // EN: The initial pH is higher than for 0.10 <span class="unit">mol dm-3</span> hydrochloric acid.
        "初めの pH は、0.10 <span class=\"unit\">mol dm-3</span> の塩酸のときより高い。",
        // EN: There is a buffer region before the equivalence point.
        "当量点の前に緩衝領域がある。",
        // EN: The pH at the equivalence point is 7.
        "当量点での pH は 7 である。",
        // EN: The pH halfway to the equivalence point equals the p<i>K</i><sub>a</sub> of ethanoic acid.
        "当量点までの半分の点での pH は、エタン酸の p<i>K</i><sub>a</sub> に等しい。",
        // EN: The steep section at equivalence is longer than for hydrochloric acid.
        "当量点で pH が急に変化する部分は、塩酸のときより長い。",
      ],
      hints: [
        // EN: A weak acid is only slightly ionized at the start.
        "弱酸は、初めはわずかしか電離していません。",
        // EN: Think about what is in the flask halfway, and at the end.
        "途中の半分の点と、最後に、フラスコの中に何があるかを考えます。",
      ],
      // EN: <p>Correct: higher starting pH (about 2.9, weak acid); a buffer region (ethanoic acid and ethanoate both present); pH = p<i>K</i><sub>a</sub> at half-equivalence. Wrong: equivalence is above 7, and the vertical section is shorter (about pH 7 to 11) than for a strong acid (about 3 to 11).</p>
      solution: "<p>正しいもの：初めの pH が高い（約 2.9、弱酸のため）。緩衝領域がある（エタン酸とエタン酸イオンの両方がある）。半当量点で pH = p<i>K</i><sub>a</sub>。誤りのもの：当量点は 7 より大きい。垂直な部分は、強酸の場合（約 3〜11）より短い（約 pH 7〜11）。</p>",
      misconception: {
        // EN (option C): The salt formed, sodium ethanoate, is basic, so the equivalence point is above 7 (about 8.7).
        "2": "できる塩のエタン酸ナトリウムは塩基性なので、当量点は 7 より大きくなります（約 8.7）。",
        // EN (option E): The steep section is shorter: it starts higher, around pH 7, because of the buffer before it.
        "4": "急に変化する部分は短くなります。手前に緩衝領域があるため、pH 7 付近の高いところから始まります。",
      },
    },

    // ── r3-1h-q035 · short · challenge · AHL · Reactivity 3.1.13 · 4 marks
    "r3-1h-q035": {
      // EN: <p>25.0 <span class="unit">cm3</span> of 0.100 <span class="unit">mol dm-3</span> aqueous ammonia is titrated with 0.100 <span class="unit">mol dm-3</span> hydrochloric acid. p<i>K</i><sub>b</sub>(<span class="chem">NH3</span>) = 4.75.</p><p>Describe the main features of the pH curve. Include the approximate initial pH, the volume and pH region of the equivalence point, the buffer region, and the pH at half-equivalence.</p>
      stem: "<p>0.100 <span class=\"unit\">mol dm-3</span> のアンモニア水 25.0 <span class=\"unit\">cm3</span> を、0.100 <span class=\"unit\">mol dm-3</span> の塩酸で滴定します。p<i>K</i><sub>b</sub>(<span class=\"chem\">NH3</span>) = 4.75。</p><p>pH 曲線の主な特徴を記述しなさい。初めのおよその pH、当量点の体積と pH の領域、緩衝領域、半当量点での pH を含めなさい。</p>",
      hints: [
        // EN: Equal concentrations and 1:1 reaction: equivalence at the same volume as in the flask.
        "濃度が等しく、反応が 1：1 なので、当量点の体積はフラスコ内の溶液の体積と同じです。",
        // EN: At half-equivalence, [NH<sub>3</sub>] = [NH<sub>4</sub><sup>+</sup>], so pOH = p<i>K</i><sub>b</sub>.
        "半当量点では [NH<sub>3</sub>] = [NH<sub>4</sub><sup>+</sup>] なので、pOH = p<i>K</i><sub>b</sub> です。",
      ],
      // EN: <p>Initial pH: [OH<sup>−</sup>] = √(10<sup>−4.75</sup> × 0.100) = 1.33 × 10<sup>−3</sup>, pOH 2.88, pH 11.12. Half-equivalence (12.5 cm<sup>3</sup>): pH = 14.00 − 4.75 = 9.25. Equivalence (25.0 cm<sup>3</sup>): only NH<sub>4</sub>Cl, acidic, pH about 5.3. Then the curve levels off at about pH 1.5–2.</p>
      solution: "<p>初めの pH：[OH<sup>−</sup>] = √(10<sup>−4.75</sup> × 0.100) = 1.33 × 10<sup>−3</sup>、pOH 2.88、pH 11.12。半当量点（12.5 cm<sup>3</sup>）：pH = 14.00 − 4.75 = 9.25。当量点（25.0 cm<sup>3</sup>）：NH<sub>4</sub>Cl だけがあり、酸性で、pH は約 5.3。そのあと曲線は pH 約 1.5〜2 で落ち着きます。</p>",
      // EN: <p>The curve falls as acid is added. Initial pH about 11.1 (weak base). Buffer region from a few cm<sup>3</sup> to about 22 <span class="unit">cm3</span>, where NH<sub>3</sub> and NH<sub>4</sub><sup>+</sup> are both present. At 12.5 <span class="unit">cm3</span> (half-equivalence), pOH = p<i>K</i><sub>b</sub> = 4.75, so pH = 9.25. Equivalence at 25.0 <span class="unit">cm3</span>, at a pH below 7 (about 5.3), because NH<sub>4</sub><sup>+</sup> is acidic. After equivalence the pH falls towards about 1.5–2 (excess strong acid).</p>
      answer: "<p>曲線は、酸を加えるにつれて下がります。初めの pH は約 11.1（弱塩基）。緩衝領域は、数 cm<sup>3</sup> から約 22 <span class=\"unit\">cm3</span> までで、NH<sub>3</sub> と NH<sub>4</sub><sup>+</sup> の両方があります。12.5 <span class=\"unit\">cm3</span>（半当量点）で pOH = p<i>K</i><sub>b</sub> = 4.75 なので、pH = 9.25。当量点は 25.0 <span class=\"unit\">cm3</span> で、pH は 7 より小さく（約 5.3）、NH<sub>4</sub><sup>+</sup> が酸性だからです。当量点のあと、pH は約 1.5〜2 に向かって下がります（過剰な強酸）。</p>",
      markscheme: [
        // EN: Starts at about pH 11 (weak base, accept 10.5–11.5) and the pH falls.
        "約 pH 11 から始まり（弱塩基。10.5〜11.5 も可）、pH は下がる。",
        // EN: Equivalence point at 25.0 cm<sup>3</sup> with pH below 7 (accept about 5–5.5).
        "当量点は 25.0 cm<sup>3</sup> で、pH は 7 より小さい（約 5〜5.5 も可）。",
        // EN: Buffer region before equivalence (NH<sub>3</sub>/NH<sub>4</sub><sup>+</sup> both present).
        "当量点の前に緩衝領域がある（NH<sub>3</sub>/NH<sub>4</sub><sup>+</sup> の両方がある）。",
        // EN: At 12.5 cm<sup>3</sup>, pOH = p<i>K</i><sub>b</sub> = 4.75, so pH ≈ 9.25.
        "12.5 cm<sup>3</sup> で pOH = p<i>K</i><sub>b</sub> = 4.75 なので、pH ≈ 9.25。",
      ],
    },

    // ── r3-1h-q036 · numeric · challenge · AHL · Reactivity 3.1.10 · 4 marks
    "r3-1h-q036": {
      // EN: <p>25.00 <span class="unit">cm3</span> of a weak monoprotic acid needs 21.50 <span class="unit">cm3</span> of 0.120 <span class="unit">mol dm-3</span> sodium hydroxide to reach the equivalence point. The pH of the acid before any alkali was added was 2.92.</p><p>Calculate <i>K</i><sub>a</sub> of the acid.</p>
      stem: "<p>弱い 1 価の酸 25.00 <span class=\"unit\">cm3</span> が当量点に達するのに、0.120 <span class=\"unit\">mol dm-3</span> の水酸化ナトリウムが 21.50 <span class=\"unit\">cm3</span> 必要でした。アルカリを加える前の酸の pH は 2.92 でした。</p><p>この酸の <i>K</i><sub>a</sub> を計算しなさい。</p>",
      hints: [
        // EN: First find the concentration of the acid from the titration: <i>n</i>(NaOH) = <i>n</i>(HA).
        "まず、滴定から酸の濃度を求めます：<i>n</i>(NaOH) = <i>n</i>(HA)。",
        // EN: Then [H<sup>+</sup>] = 10<sup>−2.92</sup> and <i>K</i><sub>a</sub> = [H<sup>+</sup>]<sup>2</sup> / [HA].
        "次に [H<sup>+</sup>] = 10<sup>−2.92</sup>、<i>K</i><sub>a</sub> = [H<sup>+</sup>]<sup>2</sup> / [HA] です。",
      ],
      // EN: <div class="worked__math"><i>n</i>(NaOH) = 0.120 × 0.02150 = 2.58 × 10<sup>−3</sup> mol = <i>n</i>(HA)</div><div class="worked__math">[HA] = 2.58 × 10<sup>−3</sup> / 0.02500 = 0.1032 <span class="unit">mol dm-3</span></div><div class="worked__math">[H<sup>+</sup>] = 10<sup>−2.92</sup> = 1.202 × 10<sup>−3</sup> <span class="unit">mol dm-3</span></div><div class="worked__math"><i>K</i><sub>a</sub> = (1.202 × 10<sup>−3</sup>)<sup>2</sup> / 0.1032 = <b>1.40 × 10<sup>−5</sup></b></div>
      solution: "<div class=\"worked__math\"><i>n</i>(NaOH) = 0.120 × 0.02150 = 2.58 × 10<sup>−3</sup> mol = <i>n</i>(HA)</div><div class=\"worked__math\">[HA] = 2.58 × 10<sup>−3</sup> / 0.02500 = 0.1032 <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">[H<sup>+</sup>] = 10<sup>−2.92</sup> = 1.202 × 10<sup>−3</sup> <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\"><i>K</i><sub>a</sub> = (1.202 × 10<sup>−3</sup>)<sup>2</sup> / 0.1032 = <b>1.40 × 10<sup>−5</sup></b></div>",
    },

    // ── r3-1h-q010 · mcq · foundation · AHL · Reactivity 3.1.14 · 1 mark
    "r3-1h-q010": {
      // EN: <p>Which statement about an acid–base indicator, HIn, is correct?</p>
      stem: "<p>酸塩基指示薬 HIn について正しい記述はどれですか。</p>",
      options: [
        // EN: It is a strong acid that changes colour when it is neutralized.
        "強酸であり、中和されると色が変わる。",
        // EN: It is a weak acid, and HIn and In<sup>−</sup> have different colours.
        "弱酸であり、HIn と In<sup>−</sup> の色が異なる。",
        // EN: It changes colour at pH 7 in every titration.
        "どの滴定でも pH 7 で色が変わる。",
        // EN: Its colour depends on its own concentration, not on the pH.
        "色は pH ではなく、自分自身の濃度で決まる。",
      ],
      hints: [
        // EN: Write the equilibrium HIn ⇌ H<sup>+</sup> + In<sup>−</sup>.
        "平衡 HIn ⇌ H<sup>+</sup> + In<sup>−</sup> を書きます。",
      ],
      // EN: <p>An indicator is a weak acid: <span class="chem">HIn <=> H+ + In-</span>. The two forms have different colours, and the position of the equilibrium depends on [H<sup>+</sup>].</p>
      solution: "<p>指示薬は弱酸です：<span class=\"chem\">HIn <=> H+ + In-</span>。2 つの形は色が違い、平衡の位置は [H<sup>+</sup>] で決まります。</p>",
      misconception: {
        // EN (option A): An indicator must be a weak acid, so that both HIn and In<sup>−</sup> are present in an equilibrium that shifts with pH.
        "0": "指示薬は弱酸でなければなりません。そうでないと、pH に応じて移動する平衡の中に HIn と In<sup>−</sup> の両方が存在しないからです。",
        // EN (option C): Each indicator changes colour at a pH close to its own p<i>K</i><sub>a</sub>, which can be far from 7 (methyl orange about 3.7, phenolphthalein about 9.6).
        "2": "指示薬はそれぞれ、自分の p<i>K</i><sub>a</sub> に近い pH で色が変わり、それは 7 から大きく離れていることもあります（メチルオレンジは約 3.7、フェノールフタレインは約 9.6）。",
        // EN (option D): The colour depends on the ratio [In<sup>−</sup>]/[HIn], which is set by [H<sup>+</sup>].
        "3": "色は [In<sup>−</sup>]/[HIn] の比で決まり、その比は [H<sup>+</sup>] で決まります。",
      },
    },

    // ── r3-1h-q025 · short · exam · AHL · Reactivity 3.1.14 · 3 marks
    "r3-1h-q025": {
      // EN: <p>Methyl orange is a weak acid, HIn. HIn is red and In<sup>−</sup> is yellow. Explain why methyl orange is red in a solution of pH 2 and yellow in a solution of pH 6.</p>
      stem: "<p>メチルオレンジは弱酸 HIn です。HIn は赤色、In<sup>−</sup> は黄色です。メチルオレンジが pH 2 の溶液で赤く、pH 6 の溶液で黄色になる理由を説明しなさい。</p>",
      hints: [
        // EN: Write the equilibrium, then use Le Chatelier’s principle.
        "平衡を書き、ル・シャトリエの原理を使います。",
      ],
      // EN: <p>Increasing [H<sup>+</sup>] pushes the equilibrium to the left (more HIn). Decreasing [H<sup>+</sup>] pulls it to the right (more In<sup>−</sup>). The colour changes over about one pH unit either side of p<i>K</i><sub>a</sub> (3.7), where neither form dominates.</p>
      solution: "<p>[H<sup>+</sup>] が増えると、平衡は左に移動します（HIn が増える）。[H<sup>+</sup>] が減ると、右に移動します（In<sup>−</sup> が増える）。色が変わるのは、p<i>K</i><sub>a</sub>（3.7）の前後それぞれ約 1 pH 単位の範囲で、そこではどちらの形も優勢ではありません。</p>",
      // EN: <p><span class="chem">HIn <=> H+ + In-</span>. At pH 2, [H<sup>+</sup>] is high, so the equilibrium shifts to the left: HIn (red) is the main form. At pH 6, [H<sup>+</sup>] is low (or OH<sup>−</sup> removes H<sup>+</sup>), so the equilibrium shifts to the right: In<sup>−</sup> (yellow) is the main form.</p>
      answer: "<p><span class=\"chem\">HIn <=> H+ + In-</span>。pH 2 では [H<sup>+</sup>] が高いので、平衡は左に移動し、HIn（赤）が主な形になります。pH 6 では [H<sup>+</sup>] が低いので（または OH<sup>−</sup> が H<sup>+</sup> を取り除くので）、平衡は右に移動し、In<sup>−</sup>（黄）が主な形になります。</p>",
      markscheme: [
        // EN: Equilibrium: HIn ⇌ H<sup>+</sup> + In<sup>−</sup>.
        "平衡：HIn ⇌ H<sup>+</sup> + In<sup>−</sup>。",
        // EN: At low pH / high [H<sup>+</sup>] the equilibrium lies to the left, so HIn / the red form is the main species.
        "低 pH / 高 [H<sup>+</sup>] では平衡が左に偏るので、HIn / 赤色の形が主な化学種である。",
        // EN: At high pH / low [H<sup>+</sup>] the equilibrium lies to the right, so In<sup>−</sup> / the yellow form is the main species.
        "高 pH / 低 [H<sup>+</sup>] では平衡が右に偏るので、In<sup>−</sup> / 黄色の形が主な化学種である。",
      ],
    },

    // ── r3-1h-q011 · mcq · foundation · AHL · Reactivity 3.1.15 · 1 mark
    "r3-1h-q011": {
      // EN: <p>Which statement best distinguishes the <strong>end point</strong> of a titration from its <strong>equivalence point</strong>?</p>
      stem: "<p>滴定の<strong>終点</strong>と<strong>当量点</strong>を最もよく区別している記述はどれですか。</p>",
      options: [
        // EN: They are two names for the same point.
        "同じ点の 2 つの名前である。",
        // EN: The end point is where the pH is 7; the equivalence point is where the indicator changes colour.
        "終点は pH が 7 になる点で、当量点は指示薬の色が変わる点である。",
        // EN: The end point is where the indicator changes colour; the equivalence point is where the amounts of acid and base match the equation.
        "終点は指示薬の色が変わる点で、当量点は酸と塩基の物質量が反応式に合う点である。",
        // EN: The end point is reached only when excess base has been added.
        "終点は、過剰な塩基を加えたときにだけ到達する。",
      ],
      hints: [
        // EN: One point is about the indicator. The other is about the stoichiometry.
        "一方は指示薬についてのこと、もう一方は化学量論についてのことです。",
      ],
      // EN: <p>End point: the indicator changes colour (pH ≈ its p<i>K</i><sub>a</sub>). Equivalence point: stoichiometrically equivalent amounts of acid and base have reacted. A suitable indicator has its end point at the equivalence point.</p>
      solution: "<p>終点：指示薬の色が変わる点（pH ≈ その p<i>K</i><sub>a</sub>）。当量点：化学量論的に等しい物質量の酸と塩基が反応した点。適した指示薬では、終点が当量点にあります。</p>",
      misconception: {
        // EN (option A): They are different ideas. A good indicator makes them coincide, but a poor choice gives an end point far from equivalence.
        "0": "これらは別の考え方です。よい指示薬なら両者は一致しますが、選び方が悪いと、終点は当量点から大きくずれます。",
        // EN (option B): Neither point has to be at pH 7. Only a strong acid–strong base equivalence point is at pH 7.
        "1": "どちらの点も pH 7 である必要はありません。当量点が pH 7 になるのは、強酸と強塩基の場合だけです。",
        // EN (option D): With a well-chosen indicator, the end point comes within a drop of equivalence, not with a large excess.
        "3": "指示薬をうまく選べば、終点は当量点の 1 滴以内に来ます。大きく過剰になってからではありません。",
      },
    },

    // ── r3-1h-q024 · mcq · exam · AHL · Reactivity 3.1.15 · 1 mark
    "r3-1h-q024": {
      // EN: <p>Aqueous ammonia is titrated with hydrochloric acid. The equivalence point is at pH 5.3 and the steep section runs from about pH 7 to pH 3.5. Which indicator is most suitable?</p>
      stem: "<p>アンモニア水を塩酸で滴定します。当量点の pH は 5.3 で、急に変化する部分は約 pH 7 から pH 3.5 までです。最も適した指示薬はどれですか。</p>",
      options: [
        // EN: phenolphthalein, range 8.3–10.0
        "フェノールフタレイン、範囲 8.3〜10.0",
        // EN: methyl red, range 4.4–6.2
        "メチルレッド、範囲 4.4〜6.2",
        // EN: phenol red, range 6.8–8.4
        "フェノールレッド、範囲 6.8〜8.4",
        // EN: any indicator, because all of them change colour during the titration
        "どの指示薬でもよい。どれも滴定中に色が変わるから。",
      ],
      hints: [
        // EN: Find the indicator whose range lies inside the steep section and includes the equivalence pH.
        "範囲が急に変化する部分の内側にあり、当量点の pH を含む指示薬を探します。",
      ],
      // EN: <p>Methyl red changes between 4.4 and 6.2, inside the steep section (7 to 3.5) and around the equivalence pH of 5.3. So it changes colour within a drop of equivalence.</p>
      solution: "<p>メチルレッドは 4.4〜6.2 で色が変わり、急に変化する部分（7〜3.5）の内側にあり、当量点の pH 5.3 をまたいでいます。したがって、当量点の 1 滴以内で色が変わります。</p>",
      misconception: {
        // EN (option A): Phenolphthalein changes colour in the buffer region, long before equivalence. It would give a titre that is far too small.
        "0": "フェノールフタレインは、当量点よりずっと前の緩衝領域で色が変わります。滴定値がかなり小さくなってしまいます。",
        // EN (option C): Most of the phenol red range lies above the steep section, so it would change colour before the equivalence point.
        "2": "フェノールレッドの範囲の大部分は、急に変化する部分より上にあるので、当量点の前に色が変わってしまいます。",
        // EN (option D): The colour must change exactly when the pH jumps at equivalence. An indicator that changes in the buffer region changes slowly and at the wrong volume.
        "3": "色は、当量点で pH が急に変わるちょうどそのときに変わらなければなりません。緩衝領域で色が変わる指示薬は、ゆっくりと、間違った体積で変化します。",
      },
    },

    // ── r3-1h-q037 · mcq · challenge · AHL · Reactivity 3.1.15 · 1 mark
    "r3-1h-q037": {
      // EN: <p>A student titrates 25.0 <span class="unit">cm3</span> of hydrochloric acid with sodium hydroxide twice: first with both solutions at 0.100 <span class="unit">mol dm-3</span>, then with both at 0.00100 <span class="unit">mol dm-3</span>. In the dilute titration the pH changes only from about 5.4 to 8.6 within 0.2 <span class="unit">cm3</span> of equivalence. Which indicator is suitable for <strong>both</strong> titrations?</p>
      stem: "<p>ある生徒が、25.0 <span class=\"unit\">cm3</span> の塩酸を水酸化ナトリウムで 2 回滴定します。1 回目は両方の溶液が 0.100 <span class=\"unit\">mol dm-3</span>、2 回目は両方が 0.00100 <span class=\"unit\">mol dm-3</span> です。薄いほうの滴定では、当量点の前後 0.2 <span class=\"unit\">cm3</span> の間に、pH は約 5.4 から 8.6 までしか変化しません。<strong>どちらの</strong>滴定にも適した指示薬はどれですか。</p>",
      options: [
        // EN: methyl orange, p<i>K</i><sub>a</sub> 3.7, range 3.1–4.4
        "メチルオレンジ、p<i>K</i><sub>a</sub> 3.7、範囲 3.1〜4.4",
        // EN: phenolphthalein, p<i>K</i><sub>a</sub> 9.6, range 8.3–10.0
        "フェノールフタレイン、p<i>K</i><sub>a</sub> 9.6、範囲 8.3〜10.0",
        // EN: bromothymol blue, p<i>K</i><sub>a</sub> 7.0, range 6.0–7.6
        "ブロモチモールブルー、p<i>K</i><sub>a</sub> 7.0、範囲 6.0〜7.6",
        // EN: none: an indicator cannot be used with dilute solutions
        "なし：薄い溶液には指示薬は使えない。",
      ],
      hints: [
        // EN: Dilution shortens the steep section at both ends, but it stays centred on pH 7.
        "希釈すると、急に変化する部分は両端で短くなりますが、pH 7 を中心とする点は変わりません。",
        // EN: Find the p<i>K</i><sub>a</sub> that lies inside 5.4–8.6.
        "5.4〜8.6 の内側にある p<i>K</i><sub>a</sub> を探します。",
      ],
      // EN: <p>Only bromothymol blue, with p<i>K</i><sub>a</sub> 7.0 and range 6.0–7.6, lies within the dilute steep section (5.4–8.6). It also lies inside the longer steep section of the concentrated titration (about 3.4–10.6).</p>
      solution: "<p>薄い滴定で急に変化する部分（5.4〜8.6）の内側にあるのは、p<i>K</i><sub>a</sub> 7.0、範囲 6.0〜7.6 のブロモチモールブルーだけです。これは、濃い滴定のより長い急に変化する部分（約 3.4〜10.6）の内側でもあります。</p>",
      misconception: {
        // EN (option A): Methyl orange is fine for the 0.100 <span class="unit">mol dm-3</span> titration, but in the dilute one its p<i>K</i><sub>a</sub> (3.7) is below the steep section, so it changes too early.
        "0": "メチルオレンジは 0.100 <span class=\"unit\">mol dm-3</span> の滴定ならよいのですが、薄いほうでは p<i>K</i><sub>a</sub>（3.7）が急に変化する部分より下にあるので、色が変わるのが早すぎます。",
        // EN (option B): Phenolphthalein works at 0.100 <span class="unit">mol dm-3</span>, but its p<i>K</i><sub>a</sub> (9.6) is above the narrower steep section of the dilute titration.
        "1": "フェノールフタレインは 0.100 <span class=\"unit\">mol dm-3</span> でははたらきますが、その p<i>K</i><sub>a</sub>（9.6）は、薄い滴定のより狭い急に変化する部分より上にあります。",
        // EN (option D): The dilute titration still has a jump of about 3 pH units. An indicator with p<i>K</i><sub>a</sub> inside that jump works.
        "3": "薄い滴定でも、約 3 pH 単位の跳ね上がりはあります。p<i>K</i><sub>a</sub> がその跳ね上がりの内側にある指示薬なら使えます。",
      },
    },

    // ── r3-1h-q012 · mcq · foundation · AHL · Reactivity 3.1.16 · 1 mark
    "r3-1h-q012": {
      // EN: <p>Which mixture is an acidic buffer solution?</p>
      stem: "<p>酸性の緩衝液はどの混合物ですか。</p>",
      options: [
        // EN: hydrochloric acid and sodium chloride
        "塩酸と塩化ナトリウム",
        // EN: ethanoic acid and sodium chloride
        "エタン酸と塩化ナトリウム",
        // EN: ammonia and ammonium chloride
        "アンモニアと塩化アンモニウム",
        // EN: ethanoic acid and sodium ethanoate
        "エタン酸とエタン酸ナトリウム",
      ],
      hints: [
        // EN: An acidic buffer contains a weak acid and its conjugate base, both in significant amounts.
        "酸性の緩衝液には、弱酸とその共役塩基が、どちらも十分な量含まれています。",
      ],
      // EN: <p>Ethanoic acid (weak acid) with ethanoate ions (its conjugate base, from the salt) is an acidic buffer, pH around 4.8. NH<sub>3</sub>/NH<sub>4</sub>Cl is a basic buffer.</p>
      solution: "<p>エタン酸（弱酸）とエタン酸イオン（その共役塩基。塩に由来する）は、pH 約 4.8 の酸性の緩衝液です。NH<sub>3</sub>/NH<sub>4</sub>Cl は塩基性の緩衝液です。</p>",
      misconception: {
        // EN (option A): HCl is a strong acid and Cl<sup>−</sup> is too weak a base to remove added H<sup>+</sup>. A buffer needs a weak acid and its conjugate base.
        "0": "HCl は強酸で、Cl<sup>−</sup> は塩基として弱すぎて、加えた H<sup>+</sup> を取り除けません。緩衝液には、弱酸とその共役塩基が必要です。",
        // EN (option B): Cl<sup>−</sup> is not the conjugate base of ethanoic acid, and it cannot react with added H<sup>+</sup>.
        "1": "Cl<sup>−</sup> はエタン酸の共役塩基ではなく、加えた H<sup>+</sup> と反応できません。",
        // EN (option C): This is a buffer, but a basic one (pH about 9). The question asks for an acidic buffer.
        "2": "これは緩衝液ですが、塩基性（pH 約 9）のものです。問われているのは酸性の緩衝液です。",
      },
    },

    // ── r3-1h-q032 · mcq · exam · AHL · Reactivity 3.1.16 · 1 mark
    "r3-1h-q032": {
      // EN: <p>A buffer contains ammonia and ammonium chloride. A small amount of hydrochloric acid is added. Which equation shows how the buffer resists the change in pH?</p>
      stem: "<p>アンモニアと塩化アンモニウムを含む緩衝液に、少量の塩酸を加えます。緩衝液が pH の変化を抑えるしくみを示す反応式はどれですか。</p>",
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
        "緩衝液の成分のうち、塩基はどちらでしょうか。",
      ],
      // EN: <p>The base form, NH<sub>3</sub>, removes the added H<sup>+</sup>: <span class="chem">NH3 + H+ -> NH4+</span>. There is a large reservoir of NH<sub>3</sub>, so [H<sup>+</sup>] hardly changes.</p>
      solution: "<p>塩基の形の NH<sub>3</sub> が、加えた H<sup>+</sup> を取り除きます：<span class=\"chem\">NH3 + H+ -> NH4+</span>。NH<sub>3</sub> は多量にたくわえられているので、[H<sup>+</sup>] はほとんど変わりません。</p>",
      misconception: {
        // EN (option A): This is how the buffer removes added OH<sup>−</sup>, not added acid.
        "0": "これは、緩衝液が加えた OH<sup>−</sup> を取り除く反応で、加えた酸に対するものではありません。",
        // EN (option B): NH<sub>4</sub><sup>+</sup> is already the acid form. It cannot accept another proton.
        "1": "NH<sub>4</sub><sup>+</sup> はすでに酸の形です。これ以上プロトンを受け取れません。",
        // EN (option C): Cl<sup>−</sup> is the conjugate base of a strong acid. HCl does not stay un-ionized in water, so this reaction does not remove H<sup>+</sup>.
        "2": "Cl<sup>−</sup> は強酸の共役塩基です。HCl は水中では電離せずに残ることはないので、この反応では H<sup>+</sup> は取り除かれません。",
      },
    },

    // ── r3-1h-q026 · short · exam · AHL · Reactivity 3.1.16 · 3 marks
    "r3-1h-q026": {
      // EN: <p>A buffer is made from ethanoic acid, <span class="chem">CH3COOH</span>, and sodium ethanoate, <span class="chem">CH3COONa</span>. Explain, with equations, how it resists a change in pH when a small amount of acid or of alkali is added.</p>
      stem: "<p>エタン酸 <span class=\"chem\">CH3COOH</span> とエタン酸ナトリウム <span class=\"chem\">CH3COONa</span> から緩衝液をつくります。少量の酸、またはアルカリを加えたときに pH の変化を抑えるしくみを、反応式を使って説明しなさい。</p>",
      hints: [
        // EN: One component deals with added H<sup>+</sup>, the other with added OH<sup>−</sup>.
        "一方の成分は加えた H<sup>+</sup> に、もう一方は加えた OH<sup>−</sup> に対応します。",
        // EN: Why is the change in pH so small?
        "pH の変化がとても小さいのはなぜでしょうか。",
      ],
      // EN: <p>Write one equation for each addition, then say why the pH barely moves: both forms are present in large amounts, so their ratio changes little. Do not write that the pH “stays constant”: a buffer only resists change.</p>
      solution: "<p>加えるものごとに反応式を 1 つずつ書き、そのうえで、pH がほとんど動かない理由を述べます。どちらの形も多量にあるので、比がほとんど変わらないからです。pH が「一定に保たれる」と書いてはいけません。緩衝液は変化を抑えるだけです。</p>",
      // EN: <p>Added acid: <span class="chem">CH3COO- + H+ -> CH3COOH</span>. Added alkali: <span class="chem">CH3COOH + OH- -> CH3COO- + H2O</span>. Both components are present in large amounts compared with what is added, so the ratio [CH<sub>3</sub>COO<sup>−</sup>]/[CH<sub>3</sub>COOH] changes only slightly, and so does the pH.</p>
      answer: "<p>酸を加えた場合：<span class=\"chem\">CH3COO- + H+ -> CH3COOH</span>。アルカリを加えた場合：<span class=\"chem\">CH3COOH + OH- -> CH3COO- + H2O</span>。どちらの成分も、加えたものにくらべて多量にあるので、比 [CH<sub>3</sub>COO<sup>−</sup>]/[CH<sub>3</sub>COOH] はわずかしか変わらず、pH もわずかしか変わりません。</p>",
      markscheme: [
        // EN: Added H<sup>+</sup> is removed by ethanoate: CH<sub>3</sub>COO<sup>−</sup> + H<sup>+</sup> → CH<sub>3</sub>COOH.
        "加えた H<sup>+</sup> はエタン酸イオンが取り除く：CH<sub>3</sub>COO<sup>−</sup> + H<sup>+</sup> → CH<sub>3</sub>COOH。",
        // EN: Added OH<sup>−</sup> is removed by ethanoic acid: CH<sub>3</sub>COOH + OH<sup>−</sup> → CH<sub>3</sub>COO<sup>−</sup> + H<sub>2</sub>O.
        "加えた OH<sup>−</sup> はエタン酸が取り除く：CH<sub>3</sub>COOH + OH<sup>−</sup> → CH<sub>3</sub>COO<sup>−</sup> + H<sub>2</sub>O。",
        // EN: Large amounts / reservoir of both acid and conjugate base, so the ratio (and [H<sup>+</sup>] / pH) changes very little.
        "酸と共役塩基の両方が多量に（たくわえとして）あるので、比（および [H<sup>+</sup>] / pH）はほとんど変わらない。",
      ],
    },

    // ── r3-1h-q039 · multi · challenge · AHL · Reactivity 3.1.16 · 2 marks
    "r3-1h-q039": {
      // EN: <p>All solutions are 0.100 <span class="unit">mol dm-3</span>. Which mixtures form a buffer solution? Select all that apply.</p>
      stem: "<p>すべての溶液は 0.100 <span class=\"unit\">mol dm-3</span> です。緩衝液になる混合物はどれですか。当てはまるものをすべて選びなさい。</p>",
      options: [
        // EN: 50 <span class="unit">cm3</span> ethanoic acid + 25 <span class="unit">cm3</span> sodium hydroxide
        "エタン酸 50 <span class=\"unit\">cm3</span> + 水酸化ナトリウム 25 <span class=\"unit\">cm3</span>",
        // EN: 50 <span class="unit">cm3</span> ethanoic acid + 50 <span class="unit">cm3</span> sodium hydroxide
        "エタン酸 50 <span class=\"unit\">cm3</span> + 水酸化ナトリウム 50 <span class=\"unit\">cm3</span>",
        // EN: 50 <span class="unit">cm3</span> aqueous ammonia + 25 <span class="unit">cm3</span> hydrochloric acid
        "アンモニア水 50 <span class=\"unit\">cm3</span> + 塩酸 25 <span class=\"unit\">cm3</span>",
        // EN: 50 <span class="unit">cm3</span> hydrochloric acid + 25 <span class="unit">cm3</span> sodium hydroxide
        "塩酸 50 <span class=\"unit\">cm3</span> + 水酸化ナトリウム 25 <span class=\"unit\">cm3</span>",
        // EN: 50 <span class="unit">cm3</span> nitric acid + 50 <span class="unit">cm3</span> sodium nitrate
        "硝酸 50 <span class=\"unit\">cm3</span> + 硝酸ナトリウム 50 <span class=\"unit\">cm3</span>",
      ],
      hints: [
        // EN: A weak acid (or base) partly neutralized by a strong base (or acid) leaves both the weak species and its conjugate.
        "弱酸（または弱塩基）を強塩基（または強酸）で部分的に中和すると、弱い化学種とその共役の両方が残ります。",
        // EN: Work out what is left after the reaction in each mixture.
        "それぞれの混合物で、反応のあとに何が残るかを求めます。",
      ],
      // EN: <p>Mixture 1: 5.0 mmol CH<sub>3</sub>COOH + 2.5 mmol OH<sup>−</sup> → 2.5 mmol CH<sub>3</sub>COOH and 2.5 mmol CH<sub>3</sub>COO<sup>−</sup>: buffer. Mixture 3: 5.0 mmol NH<sub>3</sub> + 2.5 mmol H<sup>+</sup> → 2.5 mmol each of NH<sub>3</sub> and NH<sub>4</sub><sup>+</sup>: buffer. Mixture 2 has no acid left; mixtures 4 and 5 contain only strong species.</p>
      solution: "<p>混合物 1：CH<sub>3</sub>COOH 5.0 mmol + OH<sup>−</sup> 2.5 mmol → CH<sub>3</sub>COOH 2.5 mmol と CH<sub>3</sub>COO<sup>−</sup> 2.5 mmol：緩衝液。混合物 3：NH<sub>3</sub> 5.0 mmol + H<sup>+</sup> 2.5 mmol → NH<sub>3</sub> と NH<sub>4</sub><sup>+</sup> が各 2.5 mmol：緩衝液。混合物 2 は酸が残りません。混合物 4 と 5 には強い化学種しか含まれません。</p>",
      misconception: {
        // EN (option B): Equal amounts react completely: all the acid becomes ethanoate, so there is no weak acid left. This is the equivalence point, not a buffer.
        "1": "同じ物質量が完全に反応して、酸はすべてエタン酸イオンになるので、弱酸は残りません。これは当量点で、緩衝液ではありません。",
        // EN (option D): Both are strong. The mixture is just dilute HCl and NaCl, with no weak acid–conjugate base pair.
        "3": "どちらも強い化学種です。この混合物は希薄な HCl と NaCl にすぎず、弱酸と共役塩基の対がありません。",
        // EN (option E): HNO<sub>3</sub> is a strong acid and NO<sub>3</sub><sup>−</sup> is not a useful base, so this cannot resist added acid.
        "4": "HNO<sub>3</sub> は強酸で、NO<sub>3</sub><sup>−</sup> は塩基として役に立たないので、加えた酸の影響を抑えることはできません。",
      },
    },

    // ── r3-1h-q027 · numeric · exam · AHL · Reactivity 3.1.17 · 2 marks
    "r3-1h-q027": {
      // EN: <p>A buffer contains 0.250 <span class="unit">mol dm-3</span> ammonia and 0.400 <span class="unit">mol dm-3</span> ammonium chloride. p<i>K</i><sub>b</sub>(<span class="chem">NH3</span>) = 4.75. Calculate the pH of the buffer at 298 K.</p>
      stem: "<p>0.250 <span class=\"unit\">mol dm-3</span> のアンモニアと 0.400 <span class=\"unit\">mol dm-3</span> の塩化アンモニウムを含む緩衝液があります。p<i>K</i><sub>b</sub>(<span class=\"chem\">NH3</span>) = 4.75。298 K でのこの緩衝液の pH を計算しなさい。</p>",
      hints: [
        // EN: <i>K</i><sub>b</sub> = [NH<sub>4</sub><sup>+</sup>][OH<sup>−</sup>]/[NH<sub>3</sub>]. Rearrange for [OH<sup>−</sup>], or use pOH = p<i>K</i><sub>b</sub> + log([NH<sub>4</sub><sup>+</sup>]/[NH<sub>3</sub>]).
        "<i>K</i><sub>b</sub> = [NH<sub>4</sub><sup>+</sup>][OH<sup>−</sup>]/[NH<sub>3</sub>]。[OH<sup>−</sup>] について変形するか、pOH = p<i>K</i><sub>b</sub> + log([NH<sub>4</sub><sup>+</sup>]/[NH<sub>3</sub>]) を使います。",
        // EN: Then pH = 14.00 − pOH.
        "次に pH = 14.00 − pOH です。",
      ],
      // EN: <div class="worked__math">pOH = 4.75 + log(0.400 / 0.250) = 4.75 + 0.204 = 4.954</div><div class="worked__math">pH = 14.00 − 4.954 = <b>9.05</b></div><p>Or with p<i>K</i><sub>a</sub>(NH<sub>4</sub><sup>+</sup>) = 9.25: pH = 9.25 + log(0.250/0.400) = 9.05.</p>
      solution: "<div class=\"worked__math\">pOH = 4.75 + log(0.400 / 0.250) = 4.75 + 0.204 = 4.954</div><div class=\"worked__math\">pH = 14.00 − 4.954 = <b>9.05</b></div><p>別解：p<i>K</i><sub>a</sub>(NH<sub>4</sub><sup>+</sup>) = 9.25 を使うと、pH = 9.25 + log(0.250/0.400) = 9.05。</p>",
    },

    // ── r3-1h-q028 · numeric · exam · AHL · Reactivity 3.1.17 · 3 marks
    "r3-1h-q028": {
      // EN: <p>40.0 <span class="unit">cm3</span> of 0.150 <span class="unit">mol dm-3</span> ethanoic acid is mixed with 15.0 <span class="unit">cm3</span> of 0.200 <span class="unit">mol dm-3</span> sodium hydroxide. p<i>K</i><sub>a</sub>(<span class="chem">CH3COOH</span>) = 4.76. Calculate the pH of the mixture.</p>
      stem: "<p>0.150 <span class=\"unit\">mol dm-3</span> のエタン酸 40.0 <span class=\"unit\">cm3</span> と、0.200 <span class=\"unit\">mol dm-3</span> の水酸化ナトリウム 15.0 <span class=\"unit\">cm3</span> を混ぜます。p<i>K</i><sub>a</sub>(<span class=\"chem\">CH3COOH</span>) = 4.76。混合溶液の pH を計算しなさい。</p>",
      hints: [
        // EN: Find the amount of each reactant in mol, then what is left after <span class="chem">CH3COOH + OH- -> CH3COO- + H2O</span>.
        "それぞれの反応物の物質量を mol で求め、<span class=\"chem\">CH3COOH + OH- -> CH3COO- + H2O</span> のあとに何が残るかを求めます。",
        // EN: pH = p<i>K</i><sub>a</sub> + log(<i>n</i>(CH<sub>3</sub>COO<sup>−</sup>)/<i>n</i>(CH<sub>3</sub>COOH)). The total volume cancels.
        "pH = p<i>K</i><sub>a</sub> + log(<i>n</i>(CH<sub>3</sub>COO<sup>−</sup>)/<i>n</i>(CH<sub>3</sub>COOH))。全体の体積は約分されます。",
      ],
      // EN: <div class="worked__math"><i>n</i>(CH<sub>3</sub>COOH) = 0.150 × 0.0400 = 6.00 × 10<sup>−3</sup> mol</div><div class="worked__math"><i>n</i>(OH<sup>−</sup>) = 0.200 × 0.0150 = 3.00 × 10<sup>−3</sup> mol</div><div class="worked__math">left: CH<sub>3</sub>COOH 3.00 × 10<sup>−3</sup> mol; CH<sub>3</sub>COO<sup>−</sup> 3.00 × 10<sup>−3</sup> mol</div><div class="worked__math">pH = 4.76 + log(1) = <b>4.76</b></div><p>Exactly half of the acid was neutralized: this is the half-equivalence point, where pH = p<i>K</i><sub>a</sub>.</p>
      solution: "<div class=\"worked__math\"><i>n</i>(CH<sub>3</sub>COOH) = 0.150 × 0.0400 = 6.00 × 10<sup>−3</sup> mol</div><div class=\"worked__math\"><i>n</i>(OH<sup>−</sup>) = 0.200 × 0.0150 = 3.00 × 10<sup>−3</sup> mol</div><div class=\"worked__math\">残り：CH<sub>3</sub>COOH 3.00 × 10<sup>−3</sup> mol、CH<sub>3</sub>COO<sup>−</sup> 3.00 × 10<sup>−3</sup> mol</div><div class=\"worked__math\">pH = 4.76 + log(1) = <b>4.76</b></div><p>酸のちょうど半分が中和されました。これは半当量点で、pH = p<i>K</i><sub>a</sub> になります。</p>",
    },

    // ── r3-1h-q029 · mcq · exam · AHL · Reactivity 3.1.17 · 1 mark
    "r3-1h-q029": {
      // EN: <p>A buffer of pH 4.64 is diluted with an equal volume of distilled water. What happens to its pH?</p>
      stem: "<p>pH 4.64 の緩衝液を、同じ体積の蒸留水で希釈します。pH はどうなりますか。</p>",
      options: [
        // EN: It rises by about 0.30.
        "約 0.30 上がる。",
        // EN: It falls by about 0.30.
        "約 0.30 下がる。",
        // EN: It rises to 7.00.
        "7.00 まで上がる。",
        // EN: It stays almost the same.
        "ほとんど変わらない。",
      ],
      hints: [
        // EN: pH = p<i>K</i><sub>a</sub> + log([A<sup>−</sup>]/[HA]). What happens to the ratio when both are halved?
        "pH = p<i>K</i><sub>a</sub> + log([A<sup>−</sup>]/[HA])。両方が半分になると、比はどうなるでしょうか。",
      ],
      // EN: <p>Dilution changes both concentrations by the same factor, so [A<sup>−</sup>]/[HA] and the pH stay (almost) the same. The diluted buffer can, however, neutralize less added acid or alkali before it is used up.</p>
      solution: "<p>希釈すると、2 つの濃度が同じ倍率で変わるので、[A<sup>−</sup>]/[HA] と pH は（ほとんど）変わりません。ただし、希釈した緩衝液は、使い切られるまでに中和できる酸やアルカリの量が少なくなります。</p>",
      misconception: {
        // EN (option A): That would be true for a strong acid, where [H<sup>+</sup>] halves. In a buffer, both [HA] and [A<sup>−</sup>] halve, so their ratio is unchanged.
        "0": "それは強酸の場合で、[H<sup>+</sup>] が半分になるときのことです。緩衝液では、[HA] と [A<sup>−</sup>] の両方が半分になるので、比は変わりません。",
        // EN (option B): Adding water cannot make a solution more acidic. And the ratio of the buffer components does not change.
        "1": "水を加えても、溶液がより酸性になることはありません。また、緩衝液の成分の比は変わりません。",
        // EN (option C): Water does not neutralize the acid. The buffer keeps the ratio [A<sup>−</sup>]/[HA], which sets the pH.
        "2": "水は酸を中和しません。緩衝液は、pH を決める比 [A<sup>−</sup>]/[HA] を保ちます。",
      },
    },

    // ── r3-1h-q030 · order · exam · AHL · Reactivity 3.1.17 · 1 mark
    "r3-1h-q030": {
      // EN: <p>A buffer is made by adding sodium hydroxide solution to an excess of a weak acid HA. Put the steps for calculating its pH in order.</p>
      stem: "<p>過剰な弱酸 HA に水酸化ナトリウム水溶液を加えて、緩衝液をつくります。その pH を計算する手順を正しい順に並べなさい。</p>",
      options: [
        // EN: Calculate the amounts, in mol, of HA and of OH<sup>−</sup> mixed.
        "混ぜた HA と OH<sup>−</sup> の物質量を mol で計算する。",
        // EN: Subtract: the OH<sup>−</sup> converts the same amount of HA into A<sup>−</sup>.
        "引き算をする：OH<sup>−</sup> は、同じ物質量の HA を A<sup>−</sup> に変える。",
        // EN: Write the amounts of HA and A<sup>−</sup> left after the reaction.
        "反応のあとに残った HA と A<sup>−</sup> の物質量を書く。",
        // EN: Substitute into <i>K</i><sub>a</sub> = [H<sup>+</sup>][A<sup>−</sup>]/[HA] (the volume cancels) to find [H<sup>+</sup>].
        "<i>K</i><sub>a</sub> = [H<sup>+</sup>][A<sup>−</sup>]/[HA] に代入して（体積は約分される）[H<sup>+</sup>] を求める。",
        // EN: Calculate pH = −log[H<sup>+</sup>].
        "pH = −log[H<sup>+</sup>] を計算する。",
      ],
      hints: [
        // EN: React first, then use the equilibrium expression.
        "先に反応させ、そのあとで平衡の式を使います。",
      ],
      // EN: <p>Amounts mixed → reaction (OH<sup>−</sup> + HA → A<sup>−</sup> + H<sub>2</sub>O) → amounts left → <i>K</i><sub>a</sub> expression → pH. The most common error is to use the amounts before the reaction.</p>
      solution: "<p>混ぜた物質量 → 反応（OH<sup>−</sup> + HA → A<sup>−</sup> + H<sub>2</sub>O）→ 残った物質量 → <i>K</i><sub>a</sub> の式 → pH。最も多いミスは、反応前の物質量を使ってしまうことです。</p>",
    },

    // ── r3-1h-q033 · numeric · challenge · AHL · Reactivity 3.1.17 · 3 marks
    "r3-1h-q033": {
      // EN: <p>What mass of sodium ethanoate, <span class="chem">CH3COONa</span> (<i>M</i> = 82.04 <span class="unit">g mol-1</span>), must be dissolved in 250.0 <span class="unit">cm3</span> of 0.100 <span class="unit">mol dm-3</span> ethanoic acid to make a buffer of pH 5.00? p<i>K</i><sub>a</sub>(<span class="chem">CH3COOH</span>) = 4.76. Assume the volume does not change.</p>
      stem: "<p>0.100 <span class=\"unit\">mol dm-3</span> のエタン酸 250.0 <span class=\"unit\">cm3</span> に、エタン酸ナトリウム <span class=\"chem\">CH3COONa</span>（<i>M</i> = 82.04 <span class=\"unit\">g mol-1</span>）を何 g 溶かすと、pH 5.00 の緩衝液ができますか。p<i>K</i><sub>a</sub>(<span class=\"chem\">CH3COOH</span>) = 4.76。体積は変わらないものとします。</p>",
      hints: [
        // EN: Use pH = p<i>K</i><sub>a</sub> + log([A<sup>−</sup>]/[HA]) to find the ratio [A<sup>−</sup>]/[HA].
        "pH = p<i>K</i><sub>a</sub> + log([A<sup>−</sup>]/[HA]) を使って、比 [A<sup>−</sup>]/[HA] を求めます。",
        // EN: <i>n</i>(HA) = 0.100 × 0.2500 mol. Multiply by the ratio to get <i>n</i>(A<sup>−</sup>), then the mass.
        "<i>n</i>(HA) = 0.100 × 0.2500 mol。これに比をかけて <i>n</i>(A<sup>−</sup>) を求め、そこから質量を求めます。",
      ],
      // EN: <div class="worked__math">log([A<sup>−</sup>]/[HA]) = 5.00 − 4.76 = 0.24, so ratio = 10<sup>0.24</sup> = 1.738</div><div class="worked__math"><i>n</i>(HA) = 0.100 × 0.2500 = 0.0250 mol</div><div class="worked__math"><i>n</i>(CH<sub>3</sub>COO<sup>−</sup>) = 1.738 × 0.0250 = 0.04345 mol</div><div class="worked__math"><i>m</i> = 0.04345 × 82.04 = <b>3.56 g</b></div>
      solution: "<div class=\"worked__math\">log([A<sup>−</sup>]/[HA]) = 5.00 − 4.76 = 0.24 なので、比 = 10<sup>0.24</sup> = 1.738</div><div class=\"worked__math\"><i>n</i>(HA) = 0.100 × 0.2500 = 0.0250 mol</div><div class=\"worked__math\"><i>n</i>(CH<sub>3</sub>COO<sup>−</sup>) = 1.738 × 0.0250 = 0.04345 mol</div><div class=\"worked__math\"><i>m</i> = 0.04345 × 82.04 = <b>3.56 g</b></div>",
    },

    // ── r3-1h-q038 · numeric · challenge · AHL · Reactivity 3.1.17 · 3 marks
    "r3-1h-q038": {
      // EN: <p>100.0 <span class="unit">cm3</span> of a buffer contains 0.100 <span class="unit">mol dm-3</span> ethanoic acid and 0.100 <span class="unit">mol dm-3</span> sodium ethanoate (pH 4.76). 2.0 <span class="unit">cm3</span> of 1.00 <span class="unit">mol dm-3</span> hydrochloric acid is added. p<i>K</i><sub>a</sub> = 4.76. Calculate the new pH.</p>
      stem: "<p>0.100 <span class=\"unit\">mol dm-3</span> のエタン酸と 0.100 <span class=\"unit\">mol dm-3</span> のエタン酸ナトリウムを含む緩衝液 100.0 <span class=\"unit\">cm3</span>（pH 4.76）に、1.00 <span class=\"unit\">mol dm-3</span> の塩酸 2.0 <span class=\"unit\">cm3</span> を加えます。p<i>K</i><sub>a</sub> = 4.76。新しい pH を計算しなさい。</p>",
      hints: [
        // EN: <i>n</i>(H<sup>+</sup>) added = 0.0020 mol. It turns the same amount of CH<sub>3</sub>COO<sup>−</sup> into CH<sub>3</sub>COOH.
        "加えた <i>n</i>(H<sup>+</sup>) = 0.0020 mol です。これが、同じ物質量の CH<sub>3</sub>COO<sup>−</sup> を CH<sub>3</sub>COOH に変えます。",
        // EN: Start: 0.0100 mol of each. Then pH = p<i>K</i><sub>a</sub> + log(<i>n</i>(A<sup>−</sup>)/<i>n</i>(HA)).
        "初めはどちらも 0.0100 mol です。次に pH = p<i>K</i><sub>a</sub> + log(<i>n</i>(A<sup>−</sup>)/<i>n</i>(HA)) を使います。",
      ],
      // EN: <div class="worked__math">start: 0.0100 mol CH<sub>3</sub>COOH, 0.0100 mol CH<sub>3</sub>COO<sup>−</sup>; add 0.0020 mol H<sup>+</sup></div><div class="worked__math">after: CH<sub>3</sub>COOH 0.0120 mol; CH<sub>3</sub>COO<sup>−</sup> 0.0080 mol</div><div class="worked__math">pH = 4.76 + log(0.0080 / 0.0120) = 4.76 − 0.18 = <b>4.58</b></div><p>The same acid added to 100 <span class="unit">cm3</span> of pure water would give [H<sup>+</sup>] = 0.0020/0.102 = 0.020 <span class="unit">mol dm-3</span>, pH 1.71: a fall of more than 5 units instead of 0.18.</p>
      solution: "<div class=\"worked__math\">初め：CH<sub>3</sub>COOH 0.0100 mol、CH<sub>3</sub>COO<sup>−</sup> 0.0100 mol；H<sup>+</sup> 0.0020 mol を加える</div><div class=\"worked__math\">反応後：CH<sub>3</sub>COOH 0.0120 mol；CH<sub>3</sub>COO<sup>−</sup> 0.0080 mol</div><div class=\"worked__math\">pH = 4.76 + log(0.0080 / 0.0120) = 4.76 − 0.18 = <b>4.58</b></div><p>同じ酸を純水 100 <span class=\"unit\">cm3</span> に加えると、[H<sup>+</sup>] = 0.0020/0.102 = 0.020 <span class=\"unit\">mol dm-3</span>、pH 1.71 になります。pH の低下は 0.18 ではなく、5 以上です。</p>",
    },

    // ── r3-1h-q040 · short · challenge · AHL · Reactivity 3.1.17 · 2 marks
    "r3-1h-q040": {
      // EN: <p>A student dilutes an ammonia–ammonium chloride buffer to ten times its volume with distilled water. Explain what happens to the pH, and to the ability of the buffer to resist added acid.</p>
      stem: "<p>ある生徒が、アンモニアと塩化アンモニウムの緩衝液を、蒸留水で体積が 10 倍になるまで希釈します。pH はどうなるか、また、加えた酸に抵抗する緩衝液の能力はどうなるかを説明しなさい。</p>",
      hints: [
        // EN: What sets the pH of a buffer: the concentrations, or their ratio?
        "緩衝液の pH を決めるのは、濃度でしょうか、それとも濃度の比でしょうか。",
        // EN: What does a buffer use up when acid is added?
        "酸を加えたとき、緩衝液は何を使い果たしていくでしょうか。",
      ],
      // EN: <p>Ratio unchanged → pH unchanged (to a good approximation). Amount of base per cm<sup>3</sup> reduced → less acid can be absorbed before the buffer is overwhelmed.</p>
      solution: "<p>比は変わらない → pH は変わらない（よい近似で）。1 cm<sup>3</sup> あたりの塩基の量が減る → 緩衝液の能力を超えるまでに吸収できる酸が少なくなる。</p>",
      // EN: <p>The pH stays almost the same: [NH<sub>3</sub>] and [NH<sub>4</sub><sup>+</sup>] are both divided by ten, so their ratio, which sets the pH (pOH = p<i>K</i><sub>b</sub> + log([NH<sub>4</sub><sup>+</sup>]/[NH<sub>3</sub>])), is unchanged. But the same volume now holds a tenth of the amount of NH<sub>3</sub>, so a smaller amount of added acid uses it up: the buffer resists less well.</p>
      answer: "<p>pH はほとんど変わりません。[NH<sub>3</sub>] と [NH<sub>4</sub><sup>+</sup>] はどちらも 10 分の 1 になるので、pH を決める比（pOH = p<i>K</i><sub>b</sub> + log([NH<sub>4</sub><sup>+</sup>]/[NH<sub>3</sub>])）は変わりません。しかし、同じ体積に含まれる NH<sub>3</sub> の量は 10 分の 1 になっているので、加える酸が少なくても使い果たされます。緩衝液の抵抗力は弱くなります。</p>",
      markscheme: [
        // EN: pH (almost) unchanged, because the ratio [NH<sub>3</sub>]/[NH<sub>4</sub><sup>+</sup>] is unchanged (both diluted by the same factor).
        "pH は（ほとんど）変わらない。比 [NH<sub>3</sub>]/[NH<sub>4</sub><sup>+</sup>] が変わらないから（両方が同じ倍率で希釈される）。",
        // EN: Less NH<sub>3</sub> (and NH<sub>4</sub><sup>+</sup>) per unit volume, so a smaller amount of added acid can be neutralized before the pH changes sharply.
        "単位体積あたりの NH<sub>3</sub>（と NH<sub>4</sub><sup>+</sup>）が減るので、pH が急に変わるまでに中和できる酸の量が少なくなる。",
      ],
    },

    // ── r3-1h-q042 · mcq · foundation · AHL · Reactivity 3.1.14 · 1 mark
    "r3-1h-q042": {
      // EN: <p>Bromothymol blue is an indicator with p<i>K</i><sub>a</sub> = 7.0. Its acid form, HIn, is yellow and its conjugate base, In<sup>−</sup>, is blue. What colour does it show in a solution of pH 7.0?</p>
      stem: "<p>ブロモチモールブルーは、p<i>K</i><sub>a</sub> = 7.0 の指示薬です。酸の形 HIn は黄色、共役塩基 In<sup>−</sup> は青色です。pH 7.0 の溶液では何色を示しますか。</p>",
      options: [
        // EN: yellow
        "黄",
        // EN: blue
        "青",
        // EN: colourless
        "無色",
        // EN: green, a mixture of the two colours
        "緑、2 つの色の混合",
      ],
      hints: [
        // EN: When pH = p<i>K</i><sub>a</sub>, [H<sup>+</sup>] = <i>K</i><sub>a</sub> of the indicator. What does that say about the amounts of HIn and In<sup>−</sup>?
        "pH = p<i>K</i><sub>a</sub> のとき、[H<sup>+</sup>] は指示薬の <i>K</i><sub>a</sub> に等しくなります。それは HIn と In<sup>−</sup> の量について何を表しているでしょうか。",
      ],
      // EN: <p>At pH = p<i>K</i><sub>a</sub> the two forms are present in equal amounts, [HIn] = [In<sup>−</sup>]. You see a mixture of yellow and blue: <strong>green</strong>.</p>
      solution: "<p>pH = p<i>K</i><sub>a</sub> では、2 つの形は等量で、[HIn] = [In<sup>−</sup>] です。黄色と青色が混ざって見え、<strong>緑</strong>になります。</p>",
      misconception: {
        // EN (option A): Yellow is the colour of HIn alone. It is seen well below the p<i>K</i><sub>a</sub>, when HIn is at least ten times In<sup>−</sup>.
        "0": "黄色は HIn だけの色です。p<i>K</i><sub>a</sub> よりずっと低い pH で、HIn が In<sup>−</sup> の 10 倍以上あるときに見えます。",
        // EN (option B): Blue is the colour of In<sup>−</sup> alone. It is seen well above the p<i>K</i><sub>a</sub>.
        "1": "青色は In<sup>−</sup> だけの色です。p<i>K</i><sub>a</sub> よりずっと高い pH で見えます。",
        // EN (option C): Both forms are coloured, so the mixture is never colourless. (Phenolphthalein, whose acid form is colourless, is a different case.)
        "2": "どちらの形にも色があるので、混合物が無色になることはありません。（酸の形が無色のフェノールフタレインは別の場合です。）",
      },
    },

    // ── r3-1h-q043 · numeric · exam · AHL · Reactivity 3.1.14 · 2 marks
    "r3-1h-q043": {
      // EN: <p>Methyl red is a weak acid, HIn, with p<i>K</i><sub>a</sub> = 5.1. Calculate the ratio [In<sup>−</sup>] / [HIn] in a solution of pH 4.50. Give your answer to 2 significant figures.</p>
      stem: "<p>メチルレッドは弱酸 HIn で、p<i>K</i><sub>a</sub> = 5.1 です。pH 4.50 の溶液での比 [In<sup>−</sup>] / [HIn] を計算しなさい。答えは有効数字 2 桁で求めなさい。</p>",
      hints: [
        // EN: Rearrange <i>K</i><sub>a</sub> = [H<sup>+</sup>][In<sup>−</sup>] / [HIn] to give [In<sup>−</sup>] / [HIn] = <i>K</i><sub>a</sub> / [H<sup>+</sup>].
        "<i>K</i><sub>a</sub> = [H<sup>+</sup>][In<sup>−</sup>] / [HIn] を変形して、[In<sup>−</sup>] / [HIn] = <i>K</i><sub>a</sub> / [H<sup>+</sup>] とします。",
        // EN: Or use log([In<sup>−</sup>] / [HIn]) = pH − p<i>K</i><sub>a</sub>.
        "または、log([In<sup>−</sup>] / [HIn]) = pH − p<i>K</i><sub>a</sub> を使います。",
      ],
      // EN: <div class="worked__math">[In<sup>−</sup>] / [HIn] = <i>K</i><sub>a</sub> / [H<sup>+</sup>] = 10<sup>−5.1</sup> / 10<sup>−4.50</sup> = 10<sup>−0.60</sup> = <strong>0.25</strong></div><p>The ratio is below 1, so more of the red acid form is present than of the yellow base form: the solution looks red-orange.</p>
      solution: "<div class=\"worked__math\">[In<sup>−</sup>] / [HIn] = <i>K</i><sub>a</sub> / [H<sup>+</sup>] = 10<sup>−5.1</sup> / 10<sup>−4.50</sup> = 10<sup>−0.60</sup> = <strong>0.25</strong></div><p>比は 1 より小さいので、赤い酸の形のほうが、黄色い塩基の形より多くあります。溶液は赤みがかったオレンジ色に見えます。</p>",
    },

    // ── r3-1h-q044 · short · exam · AHL · Reactivity 3.1.14 · 2 marks
    "r3-1h-q044": {
      // EN: <p>Only two or three drops of indicator are added to the flask in a titration. Explain why a large volume of indicator should not be used.</p>
      stem: "<p>滴定では、フラスコに指示薬を 2、3 滴しか加えません。指示薬を多量に加えてはいけない理由を説明しなさい。</p>",
      hints: [
        // EN: Remember what an indicator is chemically: HIn ⇌ H<sup>+</sup> + In<sup>−</sup>.
        "指示薬が化学的に何であるかを思い出しましょう：HIn ⇌ H<sup>+</sup> + In<sup>−</sup>。",
      ],
      // EN: <p>Think of HIn as a very small extra amount of acid in the flask. A few drops contain a tiny amount, which is negligible. A large volume would not be.</p>
      solution: "<p>HIn を、フラスコの中にごく少量加わった酸と考えましょう。数滴ならごくわずかな量で、無視できます。多量なら無視できません。</p>",
      // EN: <p>An indicator is itself a weak acid (or base), so it reacts with the alkali (or acid) being added. A large amount would use up some of the titrant, so the volume at the end point would no longer match the equivalence point. A few drops contain a negligible amount.</p>
      answer: "<p>指示薬自身が弱酸（または弱塩基）なので、加えているアルカリ（または酸）と反応します。多量に加えると、滴下液の一部が消費されるので、終点の体積が当量点と合わなくなります。数滴なら、含まれる量はごくわずかで無視できます。</p>",
      markscheme: [
        // EN: The indicator is itself a weak acid / base, so it reacts with the titrant.
        "指示薬自身が弱酸 / 弱塩基なので、滴下液と反応する。",
        // EN: A large amount would change the volume of titrant needed, so the end point would not match the equivalence point (a few drops have a negligible effect).
        "多量に加えると、必要な滴下液の体積が変わるので、終点が当量点と一致しなくなる（数滴ならほとんど影響しない）。",
      ],
    },

    // ── r3-1h-q045 · multi · exam · AHL · Reactivity 3.1.14 · 1 mark
    "r3-1h-q045": {
      // EN: <p>Which statements about an indicator HIn with p<i>K</i><sub>a</sub> = 6.0 are correct? Select all that apply.</p>
      stem: "<p>p<i>K</i><sub>a</sub> = 6.0 の指示薬 HIn について、正しい記述はどれですか。当てはまるものをすべて選びなさい。</p>",
      options: [
        // EN: At pH 6.0, [HIn] = [In<sup>−</sup>].
        "pH 6.0 では、[HIn] = [In<sup>−</sup>] である。",
        // EN: At pH 7.0, [In<sup>−</sup>] is ten times [HIn].
        "pH 7.0 では、[In<sup>−</sup>] は [HIn] の 10 倍である。",
        // EN: The colour changes sharply at exactly pH 6.0, with no mixed colour.
        "色は、ちょうど pH 6.0 で、混ざった色を経ずに急に変わる。",
        // EN: A strong acid would make a better indicator, because it ionizes completely.
        "強酸は完全に電離するので、よりよい指示薬になる。",
      ],
      hints: [
        // EN: Use [In<sup>−</sup>] / [HIn] = <i>K</i><sub>a</sub> / [H<sup>+</sup>] = 10<sup>pH − p<i>K</i><sub>a</sub></sup>.
        "[In<sup>−</sup>] / [HIn] = <i>K</i><sub>a</sub> / [H<sup>+</sup>] = 10<sup>pH − p<i>K</i><sub>a</sub></sup> を使います。",
      ],
      // EN: <p>At pH = p<i>K</i><sub>a</sub> the ratio is 10<sup>0</sup> = 1, so the amounts are equal. One pH unit higher, the ratio is 10<sup>1</sup> = 10.</p>
      solution: "<p>pH = p<i>K</i><sub>a</sub> では、比は 10<sup>0</sup> = 1 なので、物質量は等しくなります。pH が 1 高いと、比は 10<sup>1</sup> = 10 になります。</p>",
      misconception: {
        // EN (option C): Near the p<i>K</i><sub>a</sub> both forms are present, so the colour passes through a mixed colour. The eye sees a change over about 2 pH units, around the p<i>K</i><sub>a</sub>.
        "2": "p<i>K</i><sub>a</sub> の近くでは、どちらの形も存在するので、色は混ざった色を経て変わります。目には、p<i>K</i><sub>a</sub> のまわりのおよそ 2 pH 単位の範囲で変化が見えます。",
        // EN (option D): A strong acid is fully ionized, so there is no equilibrium between HIn and In<sup>−</sup> to respond to [H<sup>+</sup>]. An indicator must be a weak acid.
        "3": "強酸は完全に電離しているので、[H<sup>+</sup>] に応じて動く HIn と In<sup>−</sup> の平衡がありません。指示薬は弱酸でなければなりません。",
      },
    },

  }
});
