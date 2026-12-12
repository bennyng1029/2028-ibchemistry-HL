/* r3-1h — ko question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ko', 'r3-1h', {
  questions: {

    // ── r3-1h-q001 · mcq · foundation · AHL · Reactivity 3.1.9 · 1 mark
    "r3-1h-q001": {
      // EN: <p>A solution at 298 K has a pH of 9.40. What is its pOH?</p>
      stem: "<p>298 K에서 어떤 용액의 pH가 9.40이에요. 이 용액의 pOH는 얼마인가요?</p>",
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
        "298 K에서 pH + pOH = 14.00이에요.",
      ],
      // EN: <div class="worked__math">pOH = 14.00 − pH = 14.00 − 9.40 = <b>4.60</b></div>
      solution: "<div class=\"worked__math\">pOH = 14.00 − pH = 14.00 − 9.40 = <b>4.60</b></div>",
      misconception: {
        // EN (option A): pH and pOH are only equal in a neutral solution (both 7.00). This solution is alkaline, so its pOH is below 7.
        "0": "pH와 pOH가 같은 것은 중성 용액(둘 다 7.00)일 때뿐이에요. 이 용액은 염기성이므로 pOH는 7보다 작아요.",
        // EN (option B): pH and pOH add up to 14.00 at 298 K. They are not added to 14 to give pOH.
        "1": "298 K에서 pH와 pOH의 합이 14.00이에요. 둘을 더한 값이 14가 되어 pOH가 되는 것이 아니에요.",
        // EN (option C): That is [H<sup>+</sup>] = 10<sup>−9.40</sup>, a concentration. pOH is a number on a log scale, like pH.
        "2": "그것은 [H<sup>+</sup>] = 10<sup>−9.40</sup>, 즉 농도예요. pOH는 pH처럼 로그 척도의 수예요.",
      },
    },

    // ── r3-1h-q002 · numeric · foundation · AHL · Reactivity 3.1.9 · 1 mark
    "r3-1h-q002": {
      // EN: <p>Calculate the pOH of 0.0050 <span class="unit">mol dm-3</span> potassium hydroxide, <span class="chem">KOH</span>, at 298 K. Give your answer to 2 decimal places.</p>
      stem: "<p>298 K에서 0.0050 <span class=\"unit\">mol dm-3</span> 수산화 칼륨 <span class=\"chem\">KOH</span>의 pOH를 계산하시오 (calculate). 답은 소수점 아래 2자리까지 쓰시오.</p>",
      hints: [
        // EN: KOH is a strong base: it is fully ionized, so [OH<sup>−</sup>] equals the concentration of KOH.
        "KOH는 강염기예요. 완전히 이온화하므로 [OH<sup>−</sup>]는 KOH의 농도와 같아요.",
        // EN: pOH = −log[OH<sup>−</sup>].
        "pOH = −log[OH<sup>−</sup>]이에요.",
      ],
      // EN: <div class="worked__math">[OH<sup>−</sup>] = 0.0050 <span class="unit">mol dm-3</span></div><div class="worked__math">pOH = −log(0.0050) = <b>2.30</b></div><p>The pH is then 14.00 − 2.30 = 11.70.</p>
      solution: "<div class=\"worked__math\">[OH<sup>−</sup>] = 0.0050 <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">pOH = −log(0.0050) = <b>2.30</b></div><p>그러면 pH는 14.00 − 2.30 = 11.70이에요.</p>",
    },

    // ── r3-1h-q003 · numeric · foundation · AHL · Reactivity 3.1.9 · 2 marks
    "r3-1h-q003": {
      // EN: <p>A cleaning solution has [OH<sup>−</sup>] = 2.5 × 10<sup>−4</sup> <span class="unit">mol dm-3</span> at 298 K. Calculate its pH, to 2 decimal places.</p>
      stem: "<p>298 K에서 어떤 세정액의 [OH<sup>−</sup>] = 2.5 × 10<sup>−4</sup> <span class=\"unit\">mol dm-3</span>이에요. 이 용액의 pH를 소수점 아래 2자리까지 계산하시오 (calculate).</p>",
      hints: [
        // EN: Find pOH first, from [OH<sup>−</sup>].
        "먼저 [OH<sup>−</sup>]로 pOH를 구해요.",
        // EN: Then use pH + pOH = 14.00.
        "그다음 pH + pOH = 14.00을 써요.",
      ],
      // EN: <div class="worked__math">pOH = −log(2.5 × 10<sup>−4</sup>) = 3.602</div><div class="worked__math">pH = 14.00 − 3.602 = <b>10.40</b></div>
      solution: "<div class=\"worked__math\">pOH = −log(2.5 × 10<sup>−4</sup>) = 3.602</div><div class=\"worked__math\">pH = 14.00 − 3.602 = <b>10.40</b></div>",
    },

    // ── r3-1h-q031 · mcq · exam · AHL · Reactivity 3.1.9 · 1 mark
    "r3-1h-q031": {
      // EN: <p>The pH of a solution at 298 K is 2.70. What is [OH<sup>−</sup>] in the solution, in <span class="unit">mol dm-3</span>?</p>
      stem: "<p>298 K에서 어떤 용액의 pH가 2.70이에요. 이 용액의 [OH<sup>−</sup>]는 <span class=\"unit\">mol dm-3</span> 단위로 얼마인가요?</p>",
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
        "먼저 pOH를 구해요.",
        // EN: [OH<sup>−</sup>] = 10<sup>−pOH</sup>.
        "[OH<sup>−</sup>] = 10<sup>−pOH</sup>예요.",
      ],
      // EN: <div class="worked__math">pOH = 14.00 − 2.70 = 11.30</div><div class="worked__math">[OH<sup>−</sup>] = 10<sup>−11.30</sup> = <b>5.0 × 10<sup>−12</sup> <span class="unit">mol dm-3</span></b></div><p>Check: [H<sup>+</sup>] × [OH<sup>−</sup>] = (2.0 × 10<sup>−3</sup>)(5.0 × 10<sup>−12</sup>) = 1.0 × 10<sup>−14</sup> = <i>K</i><sub>w</sub>.</p>
      solution: "<div class=\"worked__math\">pOH = 14.00 − 2.70 = 11.30</div><div class=\"worked__math\">[OH<sup>−</sup>] = 10<sup>−11.30</sup> = <b>5.0 × 10<sup>−12</sup> <span class=\"unit\">mol dm-3</span></b></div><p>확인: [H<sup>+</sup>] × [OH<sup>−</sup>] = (2.0 × 10<sup>−3</sup>)(5.0 × 10<sup>−12</sup>) = 1.0 × 10<sup>−14</sup> = <i>K</i><sub>w</sub>.</p>",
      misconception: {
        // EN (option A): That is [H<sup>+</sup>] = 10<sup>−2.70</sup>. An acidic solution has a very small [OH<sup>−</sup>].
        "0": "그것은 [H<sup>+</sup>] = 10<sup>−2.70</sup>이에요. 산성 용액의 [OH<sup>−</sup>]는 아주 작아요.",
        // EN (option C): Check the power of ten: pOH is 11.30, so [OH<sup>−</sup>] = 10<sup>−11.30</sup>, not 10<sup>−2.30</sup>.
        "2": "10의 거듭제곱을 확인해요. pOH는 11.30이므로 [OH<sup>−</sup>] = 10<sup>−11.30</sup>이지 10<sup>−2.30</sup>이 아니에요.",
        // EN (option D): 11.30 is the pOH, not the concentration. Convert it with [OH<sup>−</sup>] = 10<sup>−pOH</sup>.
        "3": "11.30은 pOH이지 농도가 아니에요. [OH<sup>−</sup>] = 10<sup>−pOH</sup>로 바꿔요.",
      },
    },

    // ── r3-1h-q004 · mcq · foundation · AHL · Reactivity 3.1.10 · 1 mark
    "r3-1h-q004": {
      // EN: <p>Data for four weak acids are given. Which is the <strong>strongest</strong> acid?</p>
      stem: "<p>약산 네 가지의 자료가 주어져 있어요. 가장 <strong>센</strong> 산은 어느 것인가요?</p>",
      options: [
        // EN: Acid X: <i>K</i><sub>a</sub> = 1.8 × 10<sup>−4</sup>
        "산 X: <i>K</i><sub>a</sub> = 1.8 × 10<sup>−4</sup>",
        // EN: Acid W: p<i>K</i><sub>a</sub> = 4.20
        "산 W: p<i>K</i><sub>a</sub> = 4.20",
        // EN: Acid Y: p<i>K</i><sub>a</sub> = 4.87
        "산 Y: p<i>K</i><sub>a</sub> = 4.87",
        // EN: Acid Z: <i>K</i><sub>a</sub> = 6.3 × 10<sup>−6</sup>
        "산 Z: <i>K</i><sub>a</sub> = 6.3 × 10<sup>−6</sup>",
      ],
      hints: [
        // EN: Put all four on the same scale: p<i>K</i><sub>a</sub> = −log <i>K</i><sub>a</sub>.
        "네 가지를 같은 척도로 바꿔요. p<i>K</i><sub>a</sub> = −log <i>K</i><sub>a</sub>예요.",
        // EN: Stronger acid: larger <i>K</i><sub>a</sub>, smaller p<i>K</i><sub>a</sub>.
        "더 센 산은 <i>K</i><sub>a</sub>가 크고 p<i>K</i><sub>a</sub>가 작아요.",
      ],
      // EN: <p>Convert: X has p<i>K</i><sub>a</sub> = −log(1.8 × 10<sup>−4</sup>) = 3.74; Z has p<i>K</i><sub>a</sub> = 5.20. The order of p<i>K</i><sub>a</sub> is X 3.74 &lt; W 4.20 &lt; Y 4.87 &lt; Z 5.20. The smallest p<i>K</i><sub>a</sub> is the strongest acid: <b>X</b>.</p>
      solution: "<p>바꿔 봐요. X의 p<i>K</i><sub>a</sub> = −log(1.8 × 10<sup>−4</sup>) = 3.74이고, Z의 p<i>K</i><sub>a</sub>는 5.20이에요. p<i>K</i><sub>a</sub>의 순서는 X 3.74 &lt; W 4.20 &lt; Y 4.87 &lt; Z 5.20이에요. p<i>K</i><sub>a</sub>가 가장 작은 것이 가장 센 산이에요. <b>X</b>예요.</p>",
      misconception: {
        // EN (option B): Convert before you compare. <i>K</i><sub>a</sub> = 1.8 × 10<sup>−4</sup> is a p<i>K</i><sub>a</sub> of 3.74, which is smaller than 4.20.
        "1": "비교하기 전에 같은 형태로 바꿔요. <i>K</i><sub>a</sub> = 1.8 × 10<sup>−4</sup>은 p<i>K</i><sub>a</sub> 3.74이고, 이것은 4.20보다 작아요.",
        // EN (option C): A larger p<i>K</i><sub>a</sub> means a weaker acid, not a stronger one. pKa = −log Ka, so the scale runs the other way.
        "2": "p<i>K</i><sub>a</sub>가 클수록 약한 산이에요. 센 산이 아니에요. pKa = −log Ka이므로 척도의 방향이 반대예요.",
        // EN (option D): Z has the smallest <i>K</i><sub>a</sub> (p<i>K</i><sub>a</sub> 5.20), so it is the weakest acid here.
        "3": "Z는 <i>K</i><sub>a</sub>가 가장 작아서(p<i>K</i><sub>a</sub> 5.20) 여기서 가장 약한 산이에요.",
      },
    },

    // ── r3-1h-q005 · mcq · foundation · AHL · Reactivity 3.1.10 · 1 mark
    "r3-1h-q005": {
      // EN: <p>Which is the acid dissociation constant expression for methanoic acid, <span class="chem">HCOOH</span>?</p>
      stem: "<p>methanoic acid <span class=\"chem\">HCOOH</span>의 산 이온화 상수 식은 어느 것인가요?</p>",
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
        "먼저 이온화 반응식을 써요. <span class=\"chem\">HCOOH <=> H+ + HCOO-</span>.",
      ],
      // EN: <p><span class="chem">HCOOH(aq) <=> H+(aq) + HCOO-(aq)</span></p><div class="worked__math"><i>K</i><sub>a</sub> = [H<sup>+</sup>][HCOO<sup>−</sup>] / [HCOOH]</div>
      solution: "<p><span class=\"chem\">HCOOH(aq) <=> H+(aq) + HCOO-(aq)</span></p><div class=\"worked__math\"><i>K</i><sub>a</sub> = [H<sup>+</sup>][HCOO<sup>−</sup>] / [HCOOH]</div>",
      misconception: {
        // EN (option A): This is upside down. Products of the ionization go on top: <span class="chem">HCOOH <=> H+ + HCOO-</span>.
        "0": "위아래가 거꾸로예요. 이온화의 생성물이 분수의 위쪽에 와요. <span class=\"chem\">HCOOH <=> H+ + HCOO-</span>.",
        // EN (option C): The concentration of the un-ionized acid must be on the bottom of the expression.
        "2": "이온화하지 않은 산의 농도가 식의 분모에 있어야 해요.",
        // EN (option D): Water is the solvent. Its concentration is almost constant and is not written in the expression.
        "3": "물은 용매예요. 물의 농도는 거의 일정해서 식에 쓰지 않아요.",
      },
    },

    // ── r3-1h-q013 · order · foundation · AHL · Reactivity 3.1.10 · 1 mark
    "r3-1h-q013": {
      // EN: <p>Put these bases in order of strength, <strong>weakest first</strong>. The values are given.</p>
      stem: "<p>다음 염기를 세기 순으로, <strong>가장 약한 것부터</strong> 놓으시오. 값은 주어져 있어요.</p>",
      options: [
        // EN: phenylamine, p<i>K</i><sub>b</sub> = 9.13
        "phenylamine, p<i>K</i><sub>b</sub> = 9.13",
        // EN: pyridine, <i>K</i><sub>b</sub> = 1.7 × 10<sup>−9</sup>
        "pyridine, <i>K</i><sub>b</sub> = 1.7 × 10<sup>−9</sup>",
        // EN: ammonia, p<i>K</i><sub>b</sub> = 4.75
        "암모니아, p<i>K</i><sub>b</sub> = 4.75",
        // EN: methylamine, <i>K</i><sub>b</sub> = 4.6 × 10<sup>−4</sup>
        "methylamine, <i>K</i><sub>b</sub> = 4.6 × 10<sup>−4</sup>",
      ],
      hints: [
        // EN: Convert the <i>K</i><sub>b</sub> values to p<i>K</i><sub>b</sub> = −log <i>K</i><sub>b</sub>.
        "<i>K</i><sub>b</sub> 값을 p<i>K</i><sub>b</sub> = −log <i>K</i><sub>b</sub>로 바꿔요.",
        // EN: Weaker base: smaller <i>K</i><sub>b</sub>, larger p<i>K</i><sub>b</sub>.
        "더 약한 염기는 <i>K</i><sub>b</sub>가 작고 p<i>K</i><sub>b</sub>가 커요.",
      ],
      // EN: <p>p<i>K</i><sub>b</sub> values: phenylamine 9.13, pyridine 8.77, ammonia 4.75, methylamine 3.34. Weakest base has the largest p<i>K</i><sub>b</sub>: phenylamine &lt; pyridine &lt; ammonia &lt; methylamine.</p>
      solution: "<p>p<i>K</i><sub>b</sub> 값: phenylamine 9.13, pyridine 8.77, 암모니아 4.75, methylamine 3.34. 가장 약한 염기는 p<i>K</i><sub>b</sub>가 가장 커요: phenylamine &lt; pyridine &lt; 암모니아 &lt; methylamine.</p>",
    },

    // ── r3-1h-q014 · numeric · exam · AHL · Reactivity 3.1.10 · 3 marks
    "r3-1h-q014": {
      // EN: <p>Calculate the pH of 0.200 <span class="unit">mol dm-3</span> methanoic acid, <span class="chem">HCOOH</span>. p<i>K</i><sub>a</sub>(HCOOH) = 3.75. State one assumption you make.</p><p>Enter the pH to 2 decimal places.</p>
      stem: "<p>0.200 <span class=\"unit\">mol dm-3</span> methanoic acid <span class=\"chem\">HCOOH</span>의 pH를 계산하시오 (calculate). p<i>K</i><sub>a</sub>(HCOOH) = 3.75. 사용한 가정 한 가지를 쓰시오 (state).</p><p>pH를 소수점 아래 2자리까지 입력해요.</p>",
      hints: [
        // EN: <i>K</i><sub>a</sub> = 10<sup>−3.75</sup>. Write the <i>K</i><sub>a</sub> expression with [H<sup>+</sup>] = [HCOO<sup>−</sup>].
        "<i>K</i><sub>a</sub> = 10<sup>−3.75</sup>이에요. [H<sup>+</sup>] = [HCOO<sup>−</sup>]로 놓고 <i>K</i><sub>a</sub> 식을 써요.",
        // EN: Assume [HCOOH] ≈ 0.200 <span class="unit">mol dm-3</span>, so [H<sup>+</sup>]<sup>2</sup> = <i>K</i><sub>a</sub> × 0.200.
        "[HCOOH] ≈ 0.200 <span class=\"unit\">mol dm-3</span>이라고 가정하면 [H<sup>+</sup>]<sup>2</sup> = <i>K</i><sub>a</sub> × 0.200이에요.",
      ],
      // EN: <div class="worked__math"><i>K</i><sub>a</sub> = 10<sup>−3.75</sup> = 1.778 × 10<sup>−4</sup></div><div class="worked__math">[H<sup>+</sup>]<sup>2</sup> = 1.778 × 10<sup>−4</sup> × 0.200 = 3.557 × 10<sup>−5</sup></div><div class="worked__math">[H<sup>+</sup>] = 5.964 × 10<sup>−3</sup> <span class="unit">mol dm-3</span></div><div class="worked__math">pH = −log(5.964 × 10<sup>−3</sup>) = <b>2.22</b></div><p>Assumptions: the ionization is so small that [HCOOH] at equilibrium ≈ 0.200 <span class="unit">mol dm-3</span> (here 3 % ionizes); [H<sup>+</sup>] = [HCOO<sup>−</sup>] (H<sup>+</sup> from water is negligible).</p>
      solution: "<div class=\"worked__math\"><i>K</i><sub>a</sub> = 10<sup>−3.75</sup> = 1.778 × 10<sup>−4</sup></div><div class=\"worked__math\">[H<sup>+</sup>]<sup>2</sup> = 1.778 × 10<sup>−4</sup> × 0.200 = 3.557 × 10<sup>−5</sup></div><div class=\"worked__math\">[H<sup>+</sup>] = 5.964 × 10<sup>−3</sup> <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">pH = −log(5.964 × 10<sup>−3</sup>) = <b>2.22</b></div><p>가정: 이온화가 아주 적어서 평형에서 [HCOOH] ≈ 0.200 <span class=\"unit\">mol dm-3</span>이에요(여기서는 3 %가 이온화해요). [H<sup>+</sup>] = [HCOO<sup>−</sup>]이에요(물에서 나오는 H<sup>+</sup>는 무시할 수 있어요).</p>",
    },

    // ── r3-1h-q015 · numeric · exam · AHL · Reactivity 3.1.10 · 2 marks
    "r3-1h-q015": {
      // EN: <p>A 0.150 <span class="unit">mol dm-3</span> solution of a weak monoprotic acid, HA, has a pH of 2.85. Calculate <i>K</i><sub>a</sub> for HA.</p>
      stem: "<p>약한 일양성자 산 HA의 0.150 <span class=\"unit\">mol dm-3</span> 용액의 pH가 2.85예요. HA의 <i>K</i><sub>a</sub>를 계산하시오 (calculate).</p>",
      hints: [
        // EN: [H<sup>+</sup>] = 10<sup>−2.85</sup>, and [A<sup>−</sup>] = [H<sup>+</sup>].
        "[H<sup>+</sup>] = 10<sup>−2.85</sup>이고, [A<sup>−</sup>] = [H<sup>+</sup>]예요.",
        // EN: <i>K</i><sub>a</sub> = [H<sup>+</sup>]<sup>2</sup> / 0.150. Do not forget to square.
        "<i>K</i><sub>a</sub> = [H<sup>+</sup>]<sup>2</sup> / 0.150이에요. 제곱하는 것을 잊지 마요.",
      ],
      // EN: <div class="worked__math">[H<sup>+</sup>] = 10<sup>−2.85</sup> = 1.413 × 10<sup>−3</sup> <span class="unit">mol dm-3</span></div><div class="worked__math"><i>K</i><sub>a</sub> = (1.413 × 10<sup>−3</sup>)<sup>2</sup> / 0.150 = <b>1.33 × 10<sup>−5</sup></b></div><p>[HA] is taken as 0.150 <span class="unit">mol dm-3</span>, because under 1 % of it ionizes.</p>
      solution: "<div class=\"worked__math\">[H<sup>+</sup>] = 10<sup>−2.85</sup> = 1.413 × 10<sup>−3</sup> <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\"><i>K</i><sub>a</sub> = (1.413 × 10<sup>−3</sup>)<sup>2</sup> / 0.150 = <b>1.33 × 10<sup>−5</sup></b></div><p>1 % 미만만 이온화하므로 [HA]는 0.150 <span class=\"unit\">mol dm-3</span>으로 놓아요.</p>",
    },

    // ── r3-1h-q016 · numeric · exam · AHL · Reactivity 3.1.10 · 3 marks
    "r3-1h-q016": {
      // EN: <p>Calculate the pH of 0.0500 <span class="unit">mol dm-3</span> aqueous ammonia at 298 K. p<i>K</i><sub>b</sub>(<span class="chem">NH3</span>) = 4.75. Give the pH to 2 decimal places.</p>
      stem: "<p>298 K에서 0.0500 <span class=\"unit\">mol dm-3</span> 암모니아수의 pH를 계산하시오 (calculate). p<i>K</i><sub>b</sub>(<span class=\"chem\">NH3</span>) = 4.75. pH는 소수점 아래 2자리까지 쓰시오.</p>",
      hints: [
        // EN: Use <i>K</i><sub>b</sub>: <span class="chem">NH3 + H2O <=> NH4+ + OH-</span>, with [NH<sub>4</sub><sup>+</sup>] = [OH<sup>−</sup>].
        "<i>K</i><sub>b</sub>를 써요: <span class=\"chem\">NH3 + H2O <=> NH4+ + OH-</span>. [NH<sub>4</sub><sup>+</sup>] = [OH<sup>−</sup>]이에요.",
        // EN: Find [OH<sup>−</sup>], then pOH, then pH = 14.00 − pOH.
        "[OH<sup>−</sup>]를 구하고, pOH를 구한 다음 pH = 14.00 − pOH예요.",
      ],
      // EN: <div class="worked__math"><i>K</i><sub>b</sub> = 10<sup>−4.75</sup> = 1.778 × 10<sup>−5</sup></div><div class="worked__math">[OH<sup>−</sup>] = √(1.778 × 10<sup>−5</sup> × 0.0500) = 9.43 × 10<sup>−4</sup> <span class="unit">mol dm-3</span></div><div class="worked__math">pOH = 3.03</div><div class="worked__math">pH = 14.00 − 3.03 = <b>10.97</b></div><p>A common slip is to stop at the pOH, or to treat [OH<sup>−</sup>] as [H<sup>+</sup>].</p>
      solution: "<div class=\"worked__math\"><i>K</i><sub>b</sub> = 10<sup>−4.75</sup> = 1.778 × 10<sup>−5</sup></div><div class=\"worked__math\">[OH<sup>−</sup>] = √(1.778 × 10<sup>−5</sup> × 0.0500) = 9.43 × 10<sup>−4</sup> <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">pOH = 3.03</div><div class=\"worked__math\">pH = 14.00 − 3.03 = <b>10.97</b></div><p>흔한 실수는 pOH에서 멈추는 것, 또는 [OH<sup>−</sup>]를 [H<sup>+</sup>]로 취급하는 것이에요.</p>",
    },

    // ── r3-1h-q017 · mcq · exam · AHL · Reactivity 3.1.11 · 1 mark
    "r3-1h-q017": {
      // EN: <p>p<i>K</i><sub>a</sub>(HCOOH) = 3.75 and p<i>K</i><sub>a</sub>(CH<sub>3</sub>COOH) = 4.76. Which statement is correct?</p>
      stem: "<p>p<i>K</i><sub>a</sub>(HCOOH) = 3.75이고 p<i>K</i><sub>a</sub>(CH<sub>3</sub>COOH) = 4.76이에요. 옳은 설명은 어느 것인가요?</p>",
      options: [
        // EN: Methanoate is a stronger base than ethanoate, because methanoic acid is the stronger acid.
        "methanoic acid가 더 센 산이므로 methanoate가 ethanoate보다 센 염기예요.",
        // EN: Both conjugate bases have the same strength, because both acids are weak.
        "두 산이 모두 약산이므로 두 짝염기의 세기는 같아요.",
        // EN: Ethanoate is a stronger base, because ethanoic acid has the larger <i>K</i><sub>a</sub>.
        "ethanoic acid의 <i>K</i><sub>a</sub>가 더 크므로 ethanoate가 더 센 염기예요.",
        // EN: Ethanoate, <span class="chem">CH3COO-</span>, is a stronger base than methanoate, <span class="chem">HCOO-</span>.
        "ethanoate <span class=\"chem\">CH3COO-</span>는 methanoate <span class=\"chem\">HCOO-</span>보다 센 염기예요.",
      ],
      hints: [
        // EN: p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00 for a conjugate pair.
        "짝산-짝염기 쌍에서 p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00이에요.",
      ],
      // EN: <p>p<i>K</i><sub>b</sub>(HCOO<sup>−</sup>) = 14.00 − 3.75 = 10.25; p<i>K</i><sub>b</sub>(CH<sub>3</sub>COO<sup>−</sup>) = 14.00 − 4.76 = 9.24. The smaller p<i>K</i><sub>b</sub> belongs to ethanoate, so ethanoate is the stronger base. Ethanoic acid is the weaker acid, so its conjugate base is stronger.</p>
      solution: "<p>p<i>K</i><sub>b</sub>(HCOO<sup>−</sup>) = 14.00 − 3.75 = 10.25이고, p<i>K</i><sub>b</sub>(CH<sub>3</sub>COO<sup>−</sup>) = 14.00 − 4.76 = 9.24예요. p<i>K</i><sub>b</sub>가 더 작은 쪽이 ethanoate이므로 ethanoate가 더 센 염기예요. ethanoic acid가 더 약한 산이므로 그 짝염기가 더 세요.</p>",
      misconception: {
        // EN (option A): It is the other way round. The stronger the acid, the weaker its conjugate base, because <i>K</i><sub>a</sub> × <i>K</i><sub>b</sub> = <i>K</i><sub>w</sub>.
        "0": "반대예요. 산이 셀수록 그 짝염기는 약해요. <i>K</i><sub>a</sub> × <i>K</i><sub>b</sub> = <i>K</i><sub>w</sub>이기 때문이에요.",
        // EN (option B): Weak acids differ in strength, so their conjugate bases differ too. Use p<i>K</i><sub>b</sub> = 14.00 − p<i>K</i><sub>a</sub>.
        "1": "약산도 세기가 서로 다르므로 짝염기도 서로 달라요. p<i>K</i><sub>b</sub> = 14.00 − p<i>K</i><sub>a</sub>를 써요.",
        // EN (option C): The conclusion is right but the reason is wrong: ethanoic acid has the larger p<i>K</i><sub>a</sub>, so the <em>smaller</em> <i>K</i><sub>a</sub>.
        "2": "결론은 맞지만 이유가 틀렸어요. ethanoic acid는 p<i>K</i><sub>a</sub>가 더 크므로 <i>K</i><sub>a</sub>는 <em>더 작아요</em>.",
      },
    },

    // ── r3-1h-q006 · mcq · foundation · AHL · Reactivity 3.1.11 · 1 mark
    "r3-1h-q006": {
      // EN: <p>The conjugate acid of a weak base B has p<i>K</i><sub>a</sub> = 10.64 at 298 K. What is p<i>K</i><sub>b</sub> of B?</p>
      stem: "<p>약염기 B의 짝산의 p<i>K</i><sub>a</sub>는 298 K에서 10.64예요. B의 p<i>K</i><sub>b</sub>는 얼마인가요?</p>",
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
        "298 K에서 짝산-짝염기 쌍은 p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00이에요.",
      ],
      // EN: <div class="worked__math">p<i>K</i><sub>b</sub> = 14.00 − 10.64 = <b>3.36</b></div>
      solution: "<div class=\"worked__math\">p<i>K</i><sub>b</sub> = 14.00 − 10.64 = <b>3.36</b></div>",
      misconception: {
        // EN (option A): p<i>K</i><sub>a</sub> and p<i>K</i><sub>b</sub> of a conjugate pair are only equal if both are 7.00. Here they add up to 14.00.
        "0": "짝산-짝염기 쌍의 p<i>K</i><sub>a</sub>와 p<i>K</i><sub>b</sub>는 둘 다 7.00일 때만 같아요. 여기서는 합이 14.00이에요.",
        // EN (option B): p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00, so subtract from 14.00, do not add.
        "1": "p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00이므로 더하지 말고 14.00에서 빼요.",
        // EN (option C): That is <i>K</i><sub>a</sub> = 10<sup>−10.64</sup>, not a p<i>K</i><sub>b</sub>.
        "2": "그것은 <i>K</i><sub>a</sub> = 10<sup>−10.64</sup>이지 p<i>K</i><sub>b</sub>가 아니에요.",
      },
    },

    // ── r3-1h-q018 · numeric · exam · AHL · Reactivity 3.1.11 · 2 marks
    "r3-1h-q018": {
      // EN: <p>Benzoic acid, <span class="chem">C6H5COOH</span>, has p<i>K</i><sub>a</sub> = 4.20. Calculate <i>K</i><sub>b</sub> of the benzoate ion, <span class="chem">C6H5COO-</span>, at 298 K.</p>
      stem: "<p>benzoic acid <span class=\"chem\">C6H5COOH</span>의 p<i>K</i><sub>a</sub>는 4.20이에요. 298 K에서 benzoate 이온 <span class=\"chem\">C6H5COO-</span>의 <i>K</i><sub>b</sub>를 계산하시오 (calculate).</p>",
      hints: [
        // EN: p<i>K</i><sub>b</sub> = 14.00 − p<i>K</i><sub>a</sub>.
        "p<i>K</i><sub>b</sub> = 14.00 − p<i>K</i><sub>a</sub>예요.",
        // EN: <i>K</i><sub>b</sub> = 10<sup>−p<i>K</i><sub>b</sub></sup>.
        "<i>K</i><sub>b</sub> = 10<sup>−p<i>K</i><sub>b</sub></sup>예요.",
      ],
      // EN: <div class="worked__math">p<i>K</i><sub>b</sub> = 14.00 − 4.20 = 9.80</div><div class="worked__math"><i>K</i><sub>b</sub> = 10<sup>−9.80</sup> = <b>1.58 × 10<sup>−10</sup></b></div><p>Or: <i>K</i><sub>a</sub> = 10<sup>−4.20</sup> = 6.31 × 10<sup>−5</sup>, and <i>K</i><sub>b</sub> = <i>K</i><sub>w</sub> / <i>K</i><sub>a</sub> = 1.00 × 10<sup>−14</sup> / 6.31 × 10<sup>−5</sup> = 1.58 × 10<sup>−10</sup>.</p>
      solution: "<div class=\"worked__math\">p<i>K</i><sub>b</sub> = 14.00 − 4.20 = 9.80</div><div class=\"worked__math\"><i>K</i><sub>b</sub> = 10<sup>−9.80</sup> = <b>1.58 × 10<sup>−10</sup></b></div><p>다른 방법: <i>K</i><sub>a</sub> = 10<sup>−4.20</sup> = 6.31 × 10<sup>−5</sup>이고, <i>K</i><sub>b</sub> = <i>K</i><sub>w</sub> / <i>K</i><sub>a</sub> = 1.00 × 10<sup>−14</sup> / 6.31 × 10<sup>−5</sup> = 1.58 × 10<sup>−10</sup>이에요.</p>",
    },

    // ── r3-1h-q007 · multi · foundation · AHL · Reactivity 3.1.12 · 2 marks
    "r3-1h-q007": {
      // EN: <p>Which of these salts give an aqueous solution with a pH <strong>greater than 7</strong> at 298 K? Select all that apply.</p>
      stem: "<p>다음 염 중 298 K에서 수용액의 pH가 <strong>7보다 큰</strong> 것은 어느 것인가요? 해당하는 것을 모두 고르시오.</p>",
      options: [
        // EN: sodium ethanoate, <span class="chem">CH3COONa</span>
        "sodium ethanoate <span class=\"chem\">CH3COONa</span>",
        // EN: sodium carbonate, <span class="chem">Na2CO3</span>
        "탄산 나트륨 <span class=\"chem\">Na2CO3</span>",
        // EN: ammonium chloride, <span class="chem">NH4Cl</span>
        "염화 암모늄 <span class=\"chem\">NH4Cl</span>",
        // EN: sodium chloride, <span class="chem">NaCl</span>
        "염화 나트륨 <span class=\"chem\">NaCl</span>",
        // EN: sodium hydrogencarbonate, <span class="chem">NaHCO3</span>
        "탄산수소 나트륨 <span class=\"chem\">NaHCO3</span>",
      ],
      hints: [
        // EN: Ask for each ion: is it the conjugate of a weak acid or a weak base? Only those ions react with water.
        "각 이온마다 약산이나 약염기의 짝인지 물어봐요. 그런 이온만 물과 반응해요.",
        // EN: Anions of weak acids (CH<sub>3</sub>COO<sup>−</sup>, CO<sub>3</sub><sup>2−</sup>, HCO<sub>3</sub><sup>−</sup>) accept H<sup>+</sup> from water and make OH<sup>−</sup>.
        "약산의 음이온(CH<sub>3</sub>COO<sup>−</sup>, CO<sub>3</sub><sup>2−</sup>, HCO<sub>3</sub><sup>−</sup>)은 물에서 H<sup>+</sup>를 받아 OH<sup>−</sup>를 만들어요.",
      ],
      // EN: <p>CH<sub>3</sub>COO<sup>−</sup>, CO<sub>3</sub><sup>2−</sup> and HCO<sub>3</sub><sup>−</sup> are conjugate bases of weak acids. Each accepts a proton from water and releases OH<sup>−</sup>, so these solutions are alkaline. NaHCO<sub>3</sub>(aq) is only weakly alkaline. NH<sub>4</sub>Cl is acidic and NaCl is neutral.</p>
      solution: "<p>CH<sub>3</sub>COO<sup>−</sup>, CO<sub>3</sub><sup>2−</sup>, HCO<sub>3</sub><sup>−</sup>는 약산의 짝염기예요. 각각 물에서 양성자를 받아 OH<sup>−</sup>를 내놓으므로 이 용액들은 알칼리성이에요. NaHCO<sub>3</sub>(aq)는 약한 알칼리성이에요. NH<sub>4</sub>Cl은 산성이고 NaCl은 중성이에요.</p>",
      misconception: {
        // EN (option C): NH<sub>4</sub><sup>+</sup> is the conjugate acid of a weak base. It donates H<sup>+</sup> to water, so the solution is acidic.
        "2": "NH<sub>4</sub><sup>+</sup>는 약염기의 짝산이에요. 물에 H<sup>+</sup>를 주므로 용액은 산성이에요.",
        // EN (option D): Na<sup>+</sup> and Cl<sup>−</sup> come from a strong base and a strong acid. Neither reacts with water, so the solution is neutral.
        "3": "Na<sup>+</sup>와 Cl<sup>−</sup>는 강염기와 강산에서 나왔어요. 둘 다 물과 반응하지 않으므로 용액은 중성이에요.",
      },
    },

    // ── r3-1h-q008 · mcq · foundation · AHL · Reactivity 3.1.12 · 1 mark
    "r3-1h-q008": {
      // EN: <p>Which equation shows why a solution of ammonium chloride is acidic?</p>
      stem: "<p>염화 암모늄 용액이 산성인 까닭을 보여 주는 반응식은 어느 것인가요?</p>",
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
        "어느 이온이 약한 화학종의 짝일까요? 그 이온이 물과 반응해요.",
      ],
      // EN: <p>NH<sub>4</sub><sup>+</sup> is the conjugate acid of the weak base NH<sub>3</sub>. It donates a proton to water: <span class="chem">NH4+ + H2O <=> NH3 + H3O+</span>. The H<sub>3</sub>O<sup>+</sup> lowers the pH below 7.</p>
      solution: "<p>NH<sub>4</sub><sup>+</sup>는 약염기 NH<sub>3</sub>의 짝산이에요. 물에 양성자를 줘요: <span class=\"chem\">NH4+ + H2O <=> NH3 + H3O+</span>. H<sub>3</sub>O<sup>+</sup>가 pH를 7 아래로 낮춰요.</p>",
      misconception: {
        // EN (option A): This only shows the salt dissolving into ions. It produces no H<sup>+</sup>, so it cannot explain the acidity.
        "0": "이것은 염이 이온으로 녹는 것만 보여 줘요. H<sup>+</sup>가 생기지 않으므로 산성을 설명할 수 없어요.",
        // EN (option B): Cl<sup>−</sup> is the conjugate base of a strong acid. It is too weak a base to take a proton from water. (This equation would also make the solution alkaline.)
        "1": "Cl<sup>−</sup>는 강산의 짝염기예요. 물에서 양성자를 받기에는 너무 약한 염기예요. (이 반응식대로라면 용액이 알칼리성이 될 거예요.)",
        // EN (option C): This is ammonia acting as a base. It makes OH<sup>−</sup>, not H<sub>3</sub>O<sup>+</sup>.
        "2": "이것은 암모니아가 염기로 작용하는 반응이에요. H<sub>3</sub>O<sup>+</sup>가 아니라 OH<sup>−</sup>를 만들어요.",
      },
    },

    // ── r3-1h-q019 · short · exam · AHL · Reactivity 3.1.12 · 2 marks
    "r3-1h-q019": {
      // EN: <p>A solution of sodium carbonate, <span class="chem">Na2CO3</span>, has a pH of about 11. Explain this, with an equation.</p>
      stem: "<p>탄산 나트륨 <span class=\"chem\">Na2CO3</span> 용액의 pH는 약 11이에요. 반응식을 써서 이를 설명하시오 (explain).</p>",
      hints: [
        // EN: Which ion comes from a weak acid?
        "어느 이온이 약산에서 나왔을까요?",
        // EN: Show that ion taking H<sup>+</sup> from H<sub>2</sub>O.
        "그 이온이 H<sub>2</sub>O에서 H<sup>+</sup>를 받는 것을 보여 줘요.",
      ],
      // EN: <p>The carbonate ion hydrolyses: it accepts a proton from water. <span class="chem">CO3^2- + H2O <=> HCO3- + OH-</span>. The OH<sup>−</sup> produced makes the solution alkaline. Do not write H<sup>+</sup> as a product: a carbonate cannot make the solution acidic.</p>
      solution: "<p>탄산 이온은 가수 분해해요. 물에서 양성자를 받아요. <span class=\"chem\">CO3^2- + H2O <=> HCO3- + OH-</span>. 생긴 OH<sup>−</sup>가 용액을 알칼리성으로 만들어요. H<sup>+</sup>를 생성물로 쓰지 마요. 탄산 이온은 용액을 산성으로 만들 수 없어요.</p>",
      // EN: <p><span class="chem">CO3^2-(aq) + H2O(l) <=> HCO3-(aq) + OH-(aq)</span>. The carbonate ion is the conjugate base of a weak acid (HCO<sub>3</sub><sup>−</sup>). It accepts a proton from water, which releases OH<sup>−</sup> ions, so [OH<sup>−</sup>] &gt; [H<sup>+</sup>]. Na<sup>+</sup> does not react with water.</p>
      answer: "<p><span class=\"chem\">CO3^2-(aq) + H2O(l) <=> HCO3-(aq) + OH-(aq)</span>. 탄산 이온은 약산(HCO<sub>3</sub><sup>−</sup>)의 짝염기예요. 물에서 양성자를 받아 OH<sup>−</sup> 이온을 내놓으므로 [OH<sup>−</sup>] &gt; [H<sup>+</sup>]예요. Na<sup>+</sup>는 물과 반응하지 않아요.</p>",
      markscheme: [
        // EN: Equation: CO<sub>3</sub><sup>2−</sup> + H<sub>2</sub>O ⇌ HCO<sub>3</sub><sup>−</sup> + OH<sup>−</sup> (water must be a reactant; equilibrium or single arrow accepted).
        "반응식: CO<sub>3</sub><sup>2−</sup> + H<sub>2</sub>O ⇌ HCO<sub>3</sub><sup>−</sup> + OH<sup>−</sup> (물이 반응물이어야 함. 평형 화살표든 단일 화살표든 인정).",
        // EN: CO<sub>3</sub><sup>2−</sup> is a (Brønsted–Lowry) base / conjugate base of a weak acid that accepts a proton from water, producing OH<sup>−</sup> ions (so [OH<sup>−</sup>] &gt; [H<sup>+</sup>]).
        "CO<sub>3</sub><sup>2−</sup>는 (브뢴스테드-로리) 염기 / 약산의 짝염기로서 물에서 양성자를 받아 OH<sup>−</sup> 이온을 만든다 (그래서 [OH<sup>−</sup>] &gt; [H<sup>+</sup>]).",
      ],
    },

    // ── r3-1h-q020 · mcq · exam · AHL · Reactivity 3.1.12 · 1 mark
    "r3-1h-q020": {
      // EN: <p>Solutions of four salts have the same concentration. Which solution has the <strong>lowest</strong> pH? (p<i>K</i><sub>a</sub> values: HCOOH 3.75, CH<sub>3</sub>COOH 4.76; p<i>K</i><sub>b</sub>(<span class="chem">NH3</span>) = 4.75)</p>
      stem: "<p>농도가 같은 네 가지 염 용액이 있어요. pH가 <strong>가장 낮은</strong> 용액은 어느 것인가요? (p<i>K</i><sub>a</sub> 값: HCOOH 3.75, CH<sub>3</sub>COOH 4.76. p<i>K</i><sub>b</sub>(<span class=\"chem\">NH3</span>) = 4.75)</p>",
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
        "각 염이 산성인지 중성인지 알칼리성인지 정해 봐요.",
      ],
      // EN: <p>NH<sub>4</sub><sup>+</sup> (conjugate acid of a weak base) donates H<sup>+</sup> to water: acidic. KNO<sub>3</sub>: neutral. HCOONa and CH<sub>3</sub>COONa: alkaline. Lowest pH: <b>NH<sub>4</sub>NO<sub>3</sub></b>.</p>
      solution: "<p>NH<sub>4</sub><sup>+</sup>(약염기의 짝산)는 물에 H<sup>+</sup>를 줘서 산성이에요. KNO<sub>3</sub>는 중성이에요. HCOONa와 CH<sub>3</sub>COONa는 알칼리성이에요. pH가 가장 낮은 것은 <b>NH<sub>4</sub>NO<sub>3</sub></b>예요.</p>",
      misconception: {
        // EN (option B): K<sup>+</sup> and NO<sub>3</sub><sup>−</sup> come from a strong base and a strong acid, so this solution is neutral (pH 7). One of the others is acidic.
        "1": "K<sup>+</sup>와 NO<sub>3</sub><sup>−</sup>는 강염기와 강산에서 나왔으므로 이 용액은 중성(pH 7)이에요. 나머지 중 하나가 산성이에요.",
        // EN (option C): HCOO<sup>−</sup> is a base: it makes the solution alkaline, so its pH is above 7.
        "2": "HCOO<sup>−</sup>는 염기예요. 용액을 알칼리성으로 만들므로 pH가 7보다 커요.",
        // EN (option D): CH<sub>3</sub>COO<sup>−</sup> is a base, slightly stronger than HCOO<sup>−</sup>, so this solution has the highest pH of the four.
        "3": "CH<sub>3</sub>COO<sup>−</sup>는 HCOO<sup>−</sup>보다 약간 더 센 염기이므로 이 용액의 pH는 네 가지 중 가장 높아요.",
      },
    },

    // ── r3-1h-q034 · numeric · challenge · AHL · Reactivity 3.1.12 · 3 marks
    "r3-1h-q034": {
      // EN: <p>Calculate the pH of 0.150 <span class="unit">mol dm-3</span> ammonium chloride, <span class="chem">NH4Cl</span>, at 298 K. p<i>K</i><sub>b</sub>(<span class="chem">NH3</span>) = 4.75. Give the pH to 2 decimal places.</p>
      stem: "<p>298 K에서 0.150 <span class=\"unit\">mol dm-3</span> 염화 암모늄 <span class=\"chem\">NH4Cl</span>의 pH를 계산하시오 (calculate). p<i>K</i><sub>b</sub>(<span class=\"chem\">NH3</span>) = 4.75. pH는 소수점 아래 2자리까지 쓰시오.</p>",
      hints: [
        // EN: NH<sub>4</sub><sup>+</sup> is a weak acid. Find its p<i>K</i><sub>a</sub> from p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00.
        "NH<sub>4</sub><sup>+</sup>는 약산이에요. p<i>K</i><sub>a</sub> + p<i>K</i><sub>b</sub> = 14.00에서 p<i>K</i><sub>a</sub>를 구해요.",
        // EN: Then treat it exactly like a weak acid: [H<sup>+</sup>] = √(<i>K</i><sub>a</sub> × 0.150).
        "그다음 약산과 똑같이 다뤄요. [H<sup>+</sup>] = √(<i>K</i><sub>a</sub> × 0.150)이에요.",
      ],
      // EN: <div class="worked__math">p<i>K</i><sub>a</sub>(NH<sub>4</sub><sup>+</sup>) = 14.00 − 4.75 = 9.25</div><div class="worked__math"><i>K</i><sub>a</sub> = 10<sup>−9.25</sup> = 5.62 × 10<sup>−10</sup></div><div class="worked__math">[H<sup>+</sup>] = √(5.62 × 10<sup>−10</sup> × 0.150) = 9.18 × 10<sup>−6</sup> <span class="unit">mol dm-3</span></div><div class="worked__math">pH = <b>5.04</b></div>
      solution: "<div class=\"worked__math\">p<i>K</i><sub>a</sub>(NH<sub>4</sub><sup>+</sup>) = 14.00 − 4.75 = 9.25</div><div class=\"worked__math\"><i>K</i><sub>a</sub> = 10<sup>−9.25</sup> = 5.62 × 10<sup>−10</sup></div><div class=\"worked__math\">[H<sup>+</sup>] = √(5.62 × 10<sup>−10</sup> × 0.150) = 9.18 × 10<sup>−6</sup> <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">pH = <b>5.04</b></div>",
    },

    // ── r3-1h-q041 · numeric · challenge · AHL · Reactivity 3.1.11 · 3 marks
    "r3-1h-q041": {
      // EN: <p>A 0.100 <span class="unit">mol dm-3</span> solution of the sodium salt NaA of a weak acid HA has a pH of 8.60 at 298 K. Calculate <i>K</i><sub>a</sub> of HA.</p>
      stem: "<p>약산 HA의 나트륨 염 NaA의 0.100 <span class=\"unit\">mol dm-3</span> 용액의 pH가 298 K에서 8.60이에요. HA의 <i>K</i><sub>a</sub>를 계산하시오 (calculate).</p>",
      hints: [
        // EN: A<sup>−</sup> + H<sub>2</sub>O ⇌ HA + OH<sup>−</sup>. Find [OH<sup>−</sup>] from the pH, then <i>K</i><sub>b</sub> of A<sup>−</sup>.
        "A<sup>−</sup> + H<sub>2</sub>O ⇌ HA + OH<sup>−</sup>예요. pH에서 [OH<sup>−</sup>]를 구하고, 이어서 A<sup>−</sup>의 <i>K</i><sub>b</sub>를 구해요.",
        // EN: Finally <i>K</i><sub>a</sub> = <i>K</i><sub>w</sub> / <i>K</i><sub>b</sub>.
        "마지막으로 <i>K</i><sub>a</sub> = <i>K</i><sub>w</sub> / <i>K</i><sub>b</sub>예요.",
      ],
      // EN: <div class="worked__math">pOH = 14.00 − 8.60 = 5.40, so [OH<sup>−</sup>] = 10<sup>−5.40</sup> = 3.98 × 10<sup>−6</sup> <span class="unit">mol dm-3</span></div><div class="worked__math"><i>K</i><sub>b</sub>(A<sup>−</sup>) = (3.98 × 10<sup>−6</sup>)<sup>2</sup> / 0.100 = 1.58 × 10<sup>−10</sup></div><div class="worked__math"><i>K</i><sub>a</sub>(HA) = 1.00 × 10<sup>−14</sup> / 1.58 × 10<sup>−10</sup> = <b>6.31 × 10<sup>−5</sup></b></div><p>This is p<i>K</i><sub>a</sub> = 4.20, the value for benzoic acid.</p>
      solution: "<div class=\"worked__math\">pOH = 14.00 − 8.60 = 5.40, 그러므로 [OH<sup>−</sup>] = 10<sup>−5.40</sup> = 3.98 × 10<sup>−6</sup> <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\"><i>K</i><sub>b</sub>(A<sup>−</sup>) = (3.98 × 10<sup>−6</sup>)<sup>2</sup> / 0.100 = 1.58 × 10<sup>−10</sup></div><div class=\"worked__math\"><i>K</i><sub>a</sub>(HA) = 1.00 × 10<sup>−14</sup> / 1.58 × 10<sup>−10</sup> = <b>6.31 × 10<sup>−5</sup></b></div><p>이것은 p<i>K</i><sub>a</sub> = 4.20으로, benzoic acid의 값이에요.</p>",
    },

    // ── r3-1h-q009 · mcq · foundation · AHL · Reactivity 3.1.13 · 1 mark
    "r3-1h-q009": {
      // EN: <p>Ethanoic acid is titrated with sodium hydroxide solution. What is the pH at the equivalence point?</p>
      stem: "<p>ethanoic acid를 수산화 나트륨 용액으로 적정해요. 당량점에서의 pH는 얼마인가요?</p>",
      options: [
        // EN: greater than 7
        "7보다 커요",
        // EN: exactly 7
        "정확히 7이에요",
        // EN: less than 7
        "7보다 작아요",
        // EN: equal to the p<i>K</i><sub>a</sub> of ethanoic acid
        "ethanoic acid의 p<i>K</i><sub>a</sub>와 같아요",
      ],
      hints: [
        // EN: At equivalence the flask holds only the salt, CH<sub>3</sub>COONa, and water. Is that salt acidic, neutral or basic?
        "당량점에서 플라스크에는 염 CH<sub>3</sub>COONa와 물만 있어요. 그 염은 산성일까요, 중성일까요, 염기성일까요?",
      ],
      // EN: <p>At equivalence the solution contains CH<sub>3</sub>COO<sup>−</sup>, a weak base: <span class="chem">CH3COO- + H2O <=> CH3COOH + OH-</span>. So the pH is above 7 (about 8.7 for 0.1 <span class="unit">mol dm-3</span> solutions).</p>
      solution: "<p>당량점에서 용액에는 약염기인 CH<sub>3</sub>COO<sup>−</sup>가 들어 있어요. <span class=\"chem\">CH3COO- + H2O <=> CH3COOH + OH-</span>. 그래서 pH는 7보다 커요(0.1 <span class=\"unit\">mol dm-3</span> 용액에서는 약 8.7).</p>",
      misconception: {
        // EN (option B): Only a strong acid–strong base titration reaches equivalence at pH 7. Here the flask then holds sodium ethanoate, which is basic.
        "1": "당량점이 pH 7인 것은 강산-강염기 적정뿐이에요. 여기서는 플라스크에 sodium ethanoate가 있고, 이 염은 염기성이에요.",
        // EN (option C): A pH below 7 at equivalence is typical of a strong acid with a weak base, where the salt contains NH<sub>4</sub><sup>+</sup>.
        "2": "당량점에서 pH가 7보다 작은 것은 강산과 약염기의 전형적인 경우예요. 그때 염에 NH<sub>4</sub><sup>+</sup>가 들어 있어요.",
        // EN (option D): pH = p<i>K</i><sub>a</sub> at the <em>half</em>-equivalence point, when half of the acid has been neutralized.
        "3": "pH = p<i>K</i><sub>a</sub>가 되는 곳은 산의 절반이 중화된 <em>반</em>당량점이에요.",
      },
    },

    // ── r3-1h-q021 · mcq · exam · AHL · Reactivity 3.1.13 · 1 mark
    "r3-1h-q021": {
      // EN: <p>A pH curve starts at pH 1.0. The pH changes sharply from about 3 to about 7 at the equivalence point, which is at pH 5.3. After equivalence the pH levels off at about 9. Which titration does it show?</p>
      stem: "<p>pH 곡선이 pH 1.0에서 시작해요. 당량점에서 pH가 약 3에서 약 7까지 급격히 변하고, 당량점은 pH 5.3이에요. 당량점 뒤에는 pH가 약 9에서 완만해져요. 어떤 적정을 나타낸 것인가요?</p>",
      options: [
        // EN: A strong base added to a strong acid
        "강산에 강염기를 넣음",
        // EN: A strong base added to a weak acid
        "약산에 강염기를 넣음",
        // EN: A weak base added to a strong acid
        "강산에 약염기를 넣음",
        // EN: A weak base added to a weak acid
        "약산에 약염기를 넣음",
      ],
      hints: [
        // EN: The start tells you about the acid in the flask. The level reached at the end tells you about the base.
        "시작 부분은 플라스크 속 산에 대해 알려 줘요. 끝에서 도달한 수준은 염기에 대해 알려 줘요.",
        // EN: Equivalence below 7 means the salt formed is acidic.
        "당량점이 7보다 작으면 생긴 염이 산성이라는 뜻이에요.",
      ],
      // EN: <p>Start at pH 1.0: a strong acid in the flask. Equivalence at 5.3 (below 7) and a final pH of only about 9: the base is weak (the excess NH<sub>3</sub> and NH<sub>4</sub><sup>+</sup> form a buffer). So it is a <b>weak base added to a strong acid</b>.</p>
      solution: "<p>pH 1.0에서 시작: 플라스크에 강산이 있어요. 당량점이 5.3(7보다 작음)이고 마지막 pH가 약 9뿐이에요. 염기가 약해요(남은 NH<sub>3</sub>와 NH<sub>4</sub><sup>+</sup>가 완충 용액을 이뤄요). 그러므로 <b>강산에 약염기를 넣은</b> 적정이에요.</p>",
      misconception: {
        // EN (option A): With a strong base the equivalence point would be at pH 7 and the final pH would be about 12–13.
        "0": "강염기라면 당량점은 pH 7이고 마지막 pH는 약 12~13이 될 거예요.",
        // EN (option B): A weak acid starts near pH 3, not pH 1, and its equivalence point is above 7.
        "1": "약산은 pH 1이 아니라 pH 3 근처에서 시작하고, 당량점은 7보다 커요.",
        // EN (option D): A weak acid would start near pH 3, and a weak acid–weak base curve has no sharp jump at all.
        "3": "약산이라면 pH 3 근처에서 시작하고, 약산-약염기 곡선에는 급격한 변화가 전혀 없어요.",
      },
    },

    // ── r3-1h-q022 · numeric · exam · AHL · Reactivity 3.1.13 · 2 marks
    "r3-1h-q022": {
      // EN: <p>20.0 <span class="unit">cm3</span> of a weak monoprotic acid is titrated with sodium hydroxide. The equivalence point is at 16.40 <span class="unit">cm3</span>. After 8.20 <span class="unit">cm3</span> of the alkali has been added, the pH is 4.87.</p><p>Determine <i>K</i><sub>a</sub> of the acid.</p>
      stem: "<p>약한 일양성자 산 20.0 <span class=\"unit\">cm3</span>를 수산화 나트륨으로 적정해요. 당량점은 16.40 <span class=\"unit\">cm3</span>에 있어요. 알칼리를 8.20 <span class=\"unit\">cm3</span> 넣었을 때 pH는 4.87이에요.</p><p>이 산의 <i>K</i><sub>a</sub>를 구하시오 (determine).</p>",
      hints: [
        // EN: 8.20 <span class="unit">cm3</span> is exactly half of 16.40 <span class="unit">cm3</span>. What is special about that point?
        "8.20 <span class=\"unit\">cm3</span>는 16.40 <span class=\"unit\">cm3</span>의 정확히 절반이에요. 그 지점은 무엇이 특별할까요?",
        // EN: At half-equivalence, [HA] = [A<sup>−</sup>], so pH = p<i>K</i><sub>a</sub>.
        "반당량점에서 [HA] = [A<sup>−</sup>]이므로 pH = p<i>K</i><sub>a</sub>예요.",
      ],
      // EN: <div class="worked__math">8.20 = ½ × 16.40, so this is the half-equivalence point: p<i>K</i><sub>a</sub> = pH = 4.87</div><div class="worked__math"><i>K</i><sub>a</sub> = 10<sup>−4.87</sup> = <b>1.35 × 10<sup>−5</sup></b></div><p>Why: half of the HA has become A<sup>−</sup>, so [HA] = [A<sup>−</sup>] and <i>K</i><sub>a</sub> = [H<sup>+</sup>][A<sup>−</sup>]/[HA] = [H<sup>+</sup>].</p>
      solution: "<div class=\"worked__math\">8.20 = ½ × 16.40, 그러므로 이 지점은 반당량점이에요: p<i>K</i><sub>a</sub> = pH = 4.87</div><div class=\"worked__math\"><i>K</i><sub>a</sub> = 10<sup>−4.87</sup> = <b>1.35 × 10<sup>−5</sup></b></div><p>이유: HA의 절반이 A<sup>−</sup>가 되었으므로 [HA] = [A<sup>−</sup>]이고, <i>K</i><sub>a</sub> = [H<sup>+</sup>][A<sup>−</sup>]/[HA] = [H<sup>+</sup>]예요.</p>",
    },

    // ── r3-1h-q023 · multi · exam · AHL · Reactivity 3.1.13 · 2 marks
    "r3-1h-q023": {
      // EN: <p>Which statements describe the pH curve when 0.10 <span class="unit">mol dm-3</span> sodium hydroxide is added to 25 <span class="unit">cm3</span> of 0.10 <span class="unit">mol dm-3</span> ethanoic acid? Select all that apply.</p>
      stem: "<p>0.10 <span class=\"unit\">mol dm-3</span> 수산화 나트륨을 0.10 <span class=\"unit\">mol dm-3</span> ethanoic acid 25 <span class=\"unit\">cm3</span>에 넣을 때의 pH 곡선을 옳게 설명한 것은 어느 것인가요? 해당하는 것을 모두 고르시오.</p>",
      options: [
        // EN: The initial pH is higher than for 0.10 <span class="unit">mol dm-3</span> hydrochloric acid.
        "처음 pH가 0.10 <span class=\"unit\">mol dm-3</span> 염산보다 높아요.",
        // EN: There is a buffer region before the equivalence point.
        "당량점 전에 완충 구간이 있어요.",
        // EN: The pH at the equivalence point is 7.
        "당량점의 pH는 7이에요.",
        // EN: The pH halfway to the equivalence point equals the p<i>K</i><sub>a</sub> of ethanoic acid.
        "당량점까지 절반쯤 갔을 때의 pH는 ethanoic acid의 p<i>K</i><sub>a</sub>와 같아요.",
        // EN: The steep section at equivalence is longer than for hydrochloric acid.
        "당량점의 가파른 구간이 염산일 때보다 길어요.",
      ],
      hints: [
        // EN: A weak acid is only slightly ionized at the start.
        "약산은 처음에 조금만 이온화해 있어요.",
        // EN: Think about what is in the flask halfway, and at the end.
        "중간 지점과 마지막 지점에 플라스크에 무엇이 있는지 생각해 봐요.",
      ],
      // EN: <p>Correct: higher starting pH (about 2.9, weak acid); a buffer region (ethanoic acid and ethanoate both present); pH = p<i>K</i><sub>a</sub> at half-equivalence. Wrong: equivalence is above 7, and the vertical section is shorter (about pH 7 to 11) than for a strong acid (about 3 to 11).</p>
      solution: "<p>옳은 것: 처음 pH가 더 높아요(약 2.9, 약산). 완충 구간이 있어요(ethanoic acid와 ethanoate가 둘 다 있어요). 반당량점에서 pH = p<i>K</i><sub>a</sub>예요. 틀린 것: 당량점은 7보다 크고, 수직 구간은 강산(약 3~11)보다 짧아요(약 pH 7~11).</p>",
      misconception: {
        // EN (option C): The salt formed, sodium ethanoate, is basic, so the equivalence point is above 7 (about 8.7).
        "2": "생긴 염 sodium ethanoate가 염기성이므로 당량점은 7보다 커요(약 8.7).",
        // EN (option E): The steep section is shorter: it starts higher, around pH 7, because of the buffer before it.
        "4": "가파른 구간은 더 짧아요. 앞에 완충 구간이 있기 때문에 pH 7 정도의 더 높은 곳에서 시작해요.",
      },
    },

    // ── r3-1h-q035 · short · challenge · AHL · Reactivity 3.1.13 · 4 marks
    "r3-1h-q035": {
      // EN: <p>25.0 <span class="unit">cm3</span> of 0.100 <span class="unit">mol dm-3</span> aqueous ammonia is titrated with 0.100 <span class="unit">mol dm-3</span> hydrochloric acid. p<i>K</i><sub>b</sub>(<span class="chem">NH3</span>) = 4.75.</p><p>Describe the main features of the pH curve. Include the approximate initial pH, the volume and pH region of the equivalence point, the buffer region, and the pH at half-equivalence.</p>
      stem: "<p>0.100 <span class=\"unit\">mol dm-3</span> 암모니아수 25.0 <span class=\"unit\">cm3</span>를 0.100 <span class=\"unit\">mol dm-3</span> 염산으로 적정해요. p<i>K</i><sub>b</sub>(<span class=\"chem\">NH3</span>) = 4.75.</p><p>pH 곡선의 주요 특징을 서술하시오 (describe). 대략적인 처음 pH, 당량점의 부피와 pH 영역, 완충 구간, 반당량점의 pH를 포함하시오.</p>",
      hints: [
        // EN: Equal concentrations and 1:1 reaction: equivalence at the same volume as in the flask.
        "농도가 같고 1:1 반응이므로 당량점은 플라스크 속 용액과 같은 부피에서 나와요.",
        // EN: At half-equivalence, [NH<sub>3</sub>] = [NH<sub>4</sub><sup>+</sup>], so pOH = p<i>K</i><sub>b</sub>.
        "반당량점에서 [NH<sub>3</sub>] = [NH<sub>4</sub><sup>+</sup>]이므로 pOH = p<i>K</i><sub>b</sub>예요.",
      ],
      // EN: <p>Initial pH: [OH<sup>−</sup>] = √(10<sup>−4.75</sup> × 0.100) = 1.33 × 10<sup>−3</sup>, pOH 2.88, pH 11.12. Half-equivalence (12.5 cm<sup>3</sup>): pH = 14.00 − 4.75 = 9.25. Equivalence (25.0 cm<sup>3</sup>): only NH<sub>4</sub>Cl, acidic, pH about 5.3. Then the curve levels off at about pH 1.5–2.</p>
      solution: "<p>처음 pH: [OH<sup>−</sup>] = √(10<sup>−4.75</sup> × 0.100) = 1.33 × 10<sup>−3</sup>, pOH 2.88, pH 11.12. 반당량점(12.5 cm<sup>3</sup>): pH = 14.00 − 4.75 = 9.25. 당량점(25.0 cm<sup>3</sup>): NH<sub>4</sub>Cl만 있어 산성이고 pH는 약 5.3. 그 뒤 곡선은 pH 약 1.5~2에서 완만해져요.</p>",
      // EN: <p>The curve falls as acid is added. Initial pH about 11.1 (weak base). Buffer region from a few cm<sup>3</sup> to about 22 <span class="unit">cm3</span>, where NH<sub>3</sub> and NH<sub>4</sub><sup>+</sup> are both present. At 12.5 <span class="unit">cm3</span> (half-equivalence), pOH = p<i>K</i><sub>b</sub> = 4.75, so pH = 9.25. Equivalence at 25.0 <span class="unit">cm3</span>, at a pH below 7 (about 5.3), because NH<sub>4</sub><sup>+</sup> is acidic. After equivalence the pH falls towards about 1.5–2 (excess strong acid).</p>
      answer: "<p>산을 넣을수록 곡선이 내려가요. 처음 pH는 약 11.1(약염기)이에요. 완충 구간은 몇 cm<sup>3</sup>부터 약 22 <span class=\"unit\">cm3</span>까지이고, 이 구간에는 NH<sub>3</sub>와 NH<sub>4</sub><sup>+</sup>가 모두 있어요. 12.5 <span class=\"unit\">cm3</span>(반당량점)에서 pOH = p<i>K</i><sub>b</sub> = 4.75이므로 pH = 9.25예요. 당량점은 25.0 <span class=\"unit\">cm3</span>이고, NH<sub>4</sub><sup>+</sup>가 산성이므로 pH가 7보다 낮아요(약 5.3). 당량점 뒤에는 남은 강산 때문에 pH가 약 1.5~2를 향해 내려가요.</p>",
      markscheme: [
        // EN: Starts at about pH 11 (weak base, accept 10.5–11.5) and the pH falls.
        "약 pH 11에서 시작하고(약염기, 10.5~11.5 인정) pH가 내려간다.",
        // EN: Equivalence point at 25.0 cm<sup>3</sup> with pH below 7 (accept about 5–5.5).
        "당량점은 25.0 cm<sup>3</sup>에 있고 pH가 7보다 낮다 (약 5~5.5 인정).",
        // EN: Buffer region before equivalence (NH<sub>3</sub>/NH<sub>4</sub><sup>+</sup> both present).
        "당량점 전에 완충 구간이 있다 (NH<sub>3</sub>/NH<sub>4</sub><sup>+</sup>가 모두 존재).",
        // EN: At 12.5 cm<sup>3</sup>, pOH = p<i>K</i><sub>b</sub> = 4.75, so pH ≈ 9.25.
        "12.5 cm<sup>3</sup>에서 pOH = p<i>K</i><sub>b</sub> = 4.75이므로 pH ≈ 9.25.",
      ],
    },

    // ── r3-1h-q036 · numeric · challenge · AHL · Reactivity 3.1.10 · 4 marks
    "r3-1h-q036": {
      // EN: <p>25.00 <span class="unit">cm3</span> of a weak monoprotic acid needs 21.50 <span class="unit">cm3</span> of 0.120 <span class="unit">mol dm-3</span> sodium hydroxide to reach the equivalence point. The pH of the acid before any alkali was added was 2.92.</p><p>Calculate <i>K</i><sub>a</sub> of the acid.</p>
      stem: "<p>약한 일양성자 산 25.00 <span class=\"unit\">cm3</span>가 당량점에 이르려면 0.120 <span class=\"unit\">mol dm-3</span> 수산화 나트륨 21.50 <span class=\"unit\">cm3</span>가 필요해요. 알칼리를 넣기 전 산의 pH는 2.92였어요.</p><p>이 산의 <i>K</i><sub>a</sub>를 계산하시오 (calculate).</p>",
      hints: [
        // EN: First find the concentration of the acid from the titration: <i>n</i>(NaOH) = <i>n</i>(HA).
        "먼저 적정으로 산의 농도를 구해요. <i>n</i>(NaOH) = <i>n</i>(HA)예요.",
        // EN: Then [H<sup>+</sup>] = 10<sup>−2.92</sup> and <i>K</i><sub>a</sub> = [H<sup>+</sup>]<sup>2</sup> / [HA].
        "그다음 [H<sup>+</sup>] = 10<sup>−2.92</sup>이고 <i>K</i><sub>a</sub> = [H<sup>+</sup>]<sup>2</sup> / [HA]예요.",
      ],
      // EN: <div class="worked__math"><i>n</i>(NaOH) = 0.120 × 0.02150 = 2.58 × 10<sup>−3</sup> mol = <i>n</i>(HA)</div><div class="worked__math">[HA] = 2.58 × 10<sup>−3</sup> / 0.02500 = 0.1032 <span class="unit">mol dm-3</span></div><div class="worked__math">[H<sup>+</sup>] = 10<sup>−2.92</sup> = 1.202 × 10<sup>−3</sup> <span class="unit">mol dm-3</span></div><div class="worked__math"><i>K</i><sub>a</sub> = (1.202 × 10<sup>−3</sup>)<sup>2</sup> / 0.1032 = <b>1.40 × 10<sup>−5</sup></b></div>
      solution: "<div class=\"worked__math\"><i>n</i>(NaOH) = 0.120 × 0.02150 = 2.58 × 10<sup>−3</sup> mol = <i>n</i>(HA)</div><div class=\"worked__math\">[HA] = 2.58 × 10<sup>−3</sup> / 0.02500 = 0.1032 <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\">[H<sup>+</sup>] = 10<sup>−2.92</sup> = 1.202 × 10<sup>−3</sup> <span class=\"unit\">mol dm-3</span></div><div class=\"worked__math\"><i>K</i><sub>a</sub> = (1.202 × 10<sup>−3</sup>)<sup>2</sup> / 0.1032 = <b>1.40 × 10<sup>−5</sup></b></div>",
    },

    // ── r3-1h-q010 · mcq · foundation · AHL · Reactivity 3.1.14 · 1 mark
    "r3-1h-q010": {
      // EN: <p>Which statement about an acid–base indicator, HIn, is correct?</p>
      stem: "<p>산-염기 지시약 HIn에 대한 설명으로 옳은 것은 어느 것인가요?</p>",
      options: [
        // EN: It is a strong acid that changes colour when it is neutralized.
        "중화될 때 색이 변하는 강산이에요.",
        // EN: It is a weak acid, and HIn and In<sup>−</sup> have different colours.
        "약산이고, HIn과 In<sup>−</sup>의 색이 달라요.",
        // EN: It changes colour at pH 7 in every titration.
        "모든 적정에서 pH 7에서 색이 변해요.",
        // EN: Its colour depends on its own concentration, not on the pH.
        "색은 pH가 아니라 지시약 자신의 농도에 따라 달라요.",
      ],
      hints: [
        // EN: Write the equilibrium HIn ⇌ H<sup>+</sup> + In<sup>−</sup>.
        "평형 HIn ⇌ H<sup>+</sup> + In<sup>−</sup>를 써 봐요.",
      ],
      // EN: <p>An indicator is a weak acid: <span class="chem">HIn <=> H+ + In-</span>. The two forms have different colours, and the position of the equilibrium depends on [H<sup>+</sup>].</p>
      solution: "<p>지시약은 약산이에요: <span class=\"chem\">HIn <=> H+ + In-</span>. 두 형태는 색이 다르고, 평형의 위치는 [H<sup>+</sup>]에 따라 달라져요.</p>",
      misconception: {
        // EN (option A): An indicator must be a weak acid, so that both HIn and In<sup>−</sup> are present in an equilibrium that shifts with pH.
        "0": "지시약은 약산이어야 해요. 그래야 HIn과 In<sup>−</sup>가 모두 있고, 평형이 pH에 따라 이동할 수 있어요.",
        // EN (option C): Each indicator changes colour at a pH close to its own p<i>K</i><sub>a</sub>, which can be far from 7 (methyl orange about 3.7, phenolphthalein about 9.6).
        "2": "지시약은 저마다 자신의 p<i>K</i><sub>a</sub>에 가까운 pH에서 색이 변해요. 그 값은 7과 많이 다를 수 있어요(methyl orange 약 3.7, phenolphthalein 약 9.6).",
        // EN (option D): The colour depends on the ratio [In<sup>−</sup>]/[HIn], which is set by [H<sup>+</sup>].
        "3": "색은 [In<sup>−</sup>]/[HIn]의 비에 따라 달라지고, 그 비는 [H<sup>+</sup>]로 정해져요.",
      },
    },

    // ── r3-1h-q025 · short · exam · AHL · Reactivity 3.1.14 · 3 marks
    "r3-1h-q025": {
      // EN: <p>Methyl orange is a weak acid, HIn. HIn is red and In<sup>−</sup> is yellow. Explain why methyl orange is red in a solution of pH 2 and yellow in a solution of pH 6.</p>
      stem: "<p>methyl orange는 약산 HIn이에요. HIn은 빨간색이고 In<sup>−</sup>는 노란색이에요. methyl orange가 pH 2 용액에서는 빨갛고 pH 6 용액에서는 노란 까닭을 설명하시오 (explain).</p>",
      hints: [
        // EN: Write the equilibrium, then use Le Chatelier’s principle.
        "평형을 쓰고 르 샤틀리에 원리를 써요.",
      ],
      // EN: <p>Increasing [H<sup>+</sup>] pushes the equilibrium to the left (more HIn). Decreasing [H<sup>+</sup>] pulls it to the right (more In<sup>−</sup>). The colour changes over about one pH unit either side of p<i>K</i><sub>a</sub> (3.7), where neither form dominates.</p>
      solution: "<p>[H<sup>+</sup>]가 커지면 평형이 왼쪽으로 밀려요(HIn이 늘어요). [H<sup>+</sup>]가 작아지면 오른쪽으로 끌려가요(In<sup>−</sup>가 늘어요). 색은 p<i>K</i><sub>a</sub>(3.7) 양쪽으로 pH 1 단위쯤 되는 범위에서 변하고, 그 범위에서는 어느 형태도 우세하지 않아요.</p>",
      // EN: <p><span class="chem">HIn <=> H+ + In-</span>. At pH 2, [H<sup>+</sup>] is high, so the equilibrium shifts to the left: HIn (red) is the main form. At pH 6, [H<sup>+</sup>] is low (or OH<sup>−</sup> removes H<sup>+</sup>), so the equilibrium shifts to the right: In<sup>−</sup> (yellow) is the main form.</p>
      answer: "<p><span class=\"chem\">HIn <=> H+ + In-</span>. pH 2에서는 [H<sup>+</sup>]가 커서 평형이 왼쪽으로 이동해요. HIn(빨강)이 주된 형태예요. pH 6에서는 [H<sup>+</sup>]가 작아서(또는 OH<sup>−</sup>가 H<sup>+</sup>를 없애서) 평형이 오른쪽으로 이동해요. In<sup>−</sup>(노랑)가 주된 형태예요.</p>",
      markscheme: [
        // EN: Equilibrium: HIn ⇌ H<sup>+</sup> + In<sup>−</sup>.
        "평형: HIn ⇌ H<sup>+</sup> + In<sup>−</sup>.",
        // EN: At low pH / high [H<sup>+</sup>] the equilibrium lies to the left, so HIn / the red form is the main species.
        "낮은 pH / 높은 [H<sup>+</sup>]에서는 평형이 왼쪽에 있으므로 HIn / 빨간색 형태가 주된 화학종이다.",
        // EN: At high pH / low [H<sup>+</sup>] the equilibrium lies to the right, so In<sup>−</sup> / the yellow form is the main species.
        "높은 pH / 낮은 [H<sup>+</sup>]에서는 평형이 오른쪽에 있으므로 In<sup>−</sup> / 노란색 형태가 주된 화학종이다.",
      ],
    },

    // ── r3-1h-q011 · mcq · foundation · AHL · Reactivity 3.1.15 · 1 mark
    "r3-1h-q011": {
      // EN: <p>Which statement best distinguishes the <strong>end point</strong> of a titration from its <strong>equivalence point</strong>?</p>
      stem: "<p>적정의 <strong>종말점</strong>과 <strong>당량점</strong>을 가장 잘 구별하는 설명은 어느 것인가요?</p>",
      options: [
        // EN: They are two names for the same point.
        "같은 지점을 가리키는 두 이름이에요.",
        // EN: The end point is where the pH is 7; the equivalence point is where the indicator changes colour.
        "종말점은 pH가 7인 지점이고, 당량점은 지시약의 색이 변하는 지점이에요.",
        // EN: The end point is where the indicator changes colour; the equivalence point is where the amounts of acid and base match the equation.
        "종말점은 지시약의 색이 변하는 지점이고, 당량점은 산과 염기의 양이 반응식과 맞는 지점이에요.",
        // EN: The end point is reached only when excess base has been added.
        "종말점은 염기를 과량으로 넣었을 때만 이르게 돼요.",
      ],
      hints: [
        // EN: One point is about the indicator. The other is about the stoichiometry.
        "한 지점은 지시약에 관한 것이고, 다른 지점은 양적 관계에 관한 것이에요.",
      ],
      // EN: <p>End point: the indicator changes colour (pH ≈ its p<i>K</i><sub>a</sub>). Equivalence point: stoichiometrically equivalent amounts of acid and base have reacted. A suitable indicator has its end point at the equivalence point.</p>
      solution: "<p>종말점: 지시약의 색이 변하는 지점(pH ≈ 그 지시약의 p<i>K</i><sub>a</sub>). 당량점: 산과 염기가 화학량론적으로 같은 양만큼 반응한 지점. 알맞은 지시약은 종말점이 당량점에 있어요.</p>",
      misconception: {
        // EN (option A): They are different ideas. A good indicator makes them coincide, but a poor choice gives an end point far from equivalence.
        "0": "서로 다른 개념이에요. 좋은 지시약은 둘이 일치하게 하지만, 잘못 고르면 종말점이 당량점에서 멀어져요.",
        // EN (option B): Neither point has to be at pH 7. Only a strong acid–strong base equivalence point is at pH 7.
        "1": "어느 지점도 pH 7일 필요는 없어요. pH 7에 있는 것은 강산-강염기의 당량점뿐이에요.",
        // EN (option D): With a well-chosen indicator, the end point comes within a drop of equivalence, not with a large excess.
        "3": "지시약을 잘 고르면 종말점은 과량을 넣지 않고 당량점에서 한 방울 안에 나와요.",
      },
    },

    // ── r3-1h-q024 · mcq · exam · AHL · Reactivity 3.1.15 · 1 mark
    "r3-1h-q024": {
      // EN: <p>Aqueous ammonia is titrated with hydrochloric acid. The equivalence point is at pH 5.3 and the steep section runs from about pH 7 to pH 3.5. Which indicator is most suitable?</p>
      stem: "<p>암모니아수를 염산으로 적정해요. 당량점은 pH 5.3이고 가파른 구간은 약 pH 7에서 pH 3.5까지예요. 가장 알맞은 지시약은 어느 것인가요?</p>",
      options: [
        // EN: phenolphthalein, range 8.3–10.0
        "phenolphthalein, 범위 8.3–10.0",
        // EN: methyl red, range 4.4–6.2
        "methyl red, 범위 4.4–6.2",
        // EN: phenol red, range 6.8–8.4
        "phenol red, 범위 6.8–8.4",
        // EN: any indicator, because all of them change colour during the titration
        "아무 지시약이나 괜찮아요. 모두 적정하는 동안 색이 변하기 때문이에요",
      ],
      hints: [
        // EN: Find the indicator whose range lies inside the steep section and includes the equivalence pH.
        "범위가 가파른 구간 안에 있고 당량점의 pH를 포함하는 지시약을 찾아요.",
      ],
      // EN: <p>Methyl red changes between 4.4 and 6.2, inside the steep section (7 to 3.5) and around the equivalence pH of 5.3. So it changes colour within a drop of equivalence.</p>
      solution: "<p>methyl red는 4.4에서 6.2 사이에서 변해요. 이 범위는 가파른 구간(7~3.5) 안에 있고 당량점의 pH 5.3 둘레에 있어요. 그래서 당량점에서 한 방울 안에 색이 변해요.</p>",
      misconception: {
        // EN (option A): Phenolphthalein changes colour in the buffer region, long before equivalence. It would give a titre that is far too small.
        "0": "phenolphthalein은 당량점보다 훨씬 앞의 완충 구간에서 색이 변해요. 적정 부피가 너무 작게 나와요.",
        // EN (option C): Most of the phenol red range lies above the steep section, so it would change colour before the equivalence point.
        "2": "phenol red의 범위는 대부분 가파른 구간 위에 있으므로 당량점 전에 색이 변해요.",
        // EN (option D): The colour must change exactly when the pH jumps at equivalence. An indicator that changes in the buffer region changes slowly and at the wrong volume.
        "3": "색은 당량점에서 pH가 급변할 때 정확히 변해야 해요. 완충 구간에서 변하는 지시약은 서서히, 그리고 엉뚱한 부피에서 변해요.",
      },
    },

    // ── r3-1h-q037 · mcq · challenge · AHL · Reactivity 3.1.15 · 1 mark
    "r3-1h-q037": {
      // EN: <p>A student titrates 25.0 <span class="unit">cm3</span> of hydrochloric acid with sodium hydroxide twice: first with both solutions at 0.100 <span class="unit">mol dm-3</span>, then with both at 0.00100 <span class="unit">mol dm-3</span>. In the dilute titration the pH changes only from about 5.4 to 8.6 within 0.2 <span class="unit">cm3</span> of equivalence. Which indicator is suitable for <strong>both</strong> titrations?</p>
      stem: "<p>한 학생이 염산 25.0 <span class=\"unit\">cm3</span>를 수산화 나트륨으로 두 번 적정해요. 처음에는 두 용액이 모두 0.100 <span class=\"unit\">mol dm-3</span>이고, 다음에는 모두 0.00100 <span class=\"unit\">mol dm-3</span>이에요. 묽은 적정에서는 당량점 ±0.2 <span class=\"unit\">cm3</span> 안에서 pH가 약 5.4에서 8.6까지만 변해요. <strong>두</strong> 적정 모두에 알맞은 지시약은 어느 것인가요?</p>",
      options: [
        // EN: methyl orange, p<i>K</i><sub>a</sub> 3.7, range 3.1–4.4
        "methyl orange, p<i>K</i><sub>a</sub> 3.7, 범위 3.1–4.4",
        // EN: phenolphthalein, p<i>K</i><sub>a</sub> 9.6, range 8.3–10.0
        "phenolphthalein, p<i>K</i><sub>a</sub> 9.6, 범위 8.3–10.0",
        // EN: bromothymol blue, p<i>K</i><sub>a</sub> 7.0, range 6.0–7.6
        "bromothymol blue, p<i>K</i><sub>a</sub> 7.0, 범위 6.0–7.6",
        // EN: none: an indicator cannot be used with dilute solutions
        "없음: 묽은 용액에는 지시약을 쓸 수 없어요",
      ],
      hints: [
        // EN: Dilution shortens the steep section at both ends, but it stays centred on pH 7.
        "묽히면 가파른 구간이 양쪽에서 짧아지지만 pH 7을 중심으로 하는 것은 그대로예요.",
        // EN: Find the p<i>K</i><sub>a</sub> that lies inside 5.4–8.6.
        "5.4–8.6 안에 p<i>K</i><sub>a</sub>가 있는 지시약을 찾아요.",
      ],
      // EN: <p>Only bromothymol blue, with p<i>K</i><sub>a</sub> 7.0 and range 6.0–7.6, lies within the dilute steep section (5.4–8.6). It also lies inside the longer steep section of the concentrated titration (about 3.4–10.6).</p>
      solution: "<p>p<i>K</i><sub>a</sub> 7.0, 범위 6.0–7.6인 bromothymol blue만 묽은 적정의 가파른 구간(5.4–8.6) 안에 있어요. 진한 적정의 더 긴 가파른 구간(약 3.4–10.6) 안에도 있어요.</p>",
      misconception: {
        // EN (option A): Methyl orange is fine for the 0.100 <span class="unit">mol dm-3</span> titration, but in the dilute one its p<i>K</i><sub>a</sub> (3.7) is below the steep section, so it changes too early.
        "0": "methyl orange는 0.100 <span class=\"unit\">mol dm-3</span> 적정에는 괜찮지만, 묽은 적정에서는 p<i>K</i><sub>a</sub>(3.7)가 가파른 구간 아래에 있어서 너무 일찍 변해요.",
        // EN (option B): Phenolphthalein works at 0.100 <span class="unit">mol dm-3</span>, but its p<i>K</i><sub>a</sub> (9.6) is above the narrower steep section of the dilute titration.
        "1": "phenolphthalein은 0.100 <span class=\"unit\">mol dm-3</span>에서는 쓸 수 있지만, 묽은 적정의 좁아진 가파른 구간보다 p<i>K</i><sub>a</sub>(9.6)가 위에 있어요.",
        // EN (option D): The dilute titration still has a jump of about 3 pH units. An indicator with p<i>K</i><sub>a</sub> inside that jump works.
        "3": "묽은 적정에도 pH 약 3 단위의 급변이 있어요. p<i>K</i><sub>a</sub>가 그 급변 안에 있는 지시약은 쓸 수 있어요.",
      },
    },

    // ── r3-1h-q012 · mcq · foundation · AHL · Reactivity 3.1.16 · 1 mark
    "r3-1h-q012": {
      // EN: <p>Which mixture is an acidic buffer solution?</p>
      stem: "<p>산성 완충 용액인 혼합물은 어느 것인가요?</p>",
      options: [
        // EN: hydrochloric acid and sodium chloride
        "염산과 염화 나트륨",
        // EN: ethanoic acid and sodium chloride
        "ethanoic acid와 염화 나트륨",
        // EN: ammonia and ammonium chloride
        "암모니아와 염화 암모늄",
        // EN: ethanoic acid and sodium ethanoate
        "ethanoic acid와 sodium ethanoate",
      ],
      hints: [
        // EN: An acidic buffer contains a weak acid and its conjugate base, both in significant amounts.
        "산성 완충 용액은 약산과 그 짝염기를 둘 다 상당한 양 포함해요.",
      ],
      // EN: <p>Ethanoic acid (weak acid) with ethanoate ions (its conjugate base, from the salt) is an acidic buffer, pH around 4.8. NH<sub>3</sub>/NH<sub>4</sub>Cl is a basic buffer.</p>
      solution: "<p>ethanoic acid(약산)와 ethanoate 이온(염에서 나온 짝염기)은 pH 약 4.8의 산성 완충 용액이에요. NH<sub>3</sub>/NH<sub>4</sub>Cl은 염기성 완충 용액이에요.</p>",
      misconception: {
        // EN (option A): HCl is a strong acid and Cl<sup>−</sup> is too weak a base to remove added H<sup>+</sup>. A buffer needs a weak acid and its conjugate base.
        "0": "HCl은 강산이고 Cl<sup>−</sup>는 너무 약한 염기라서 넣은 H<sup>+</sup>를 없애지 못해요. 완충 용액에는 약산과 그 짝염기가 필요해요.",
        // EN (option B): Cl<sup>−</sup> is not the conjugate base of ethanoic acid, and it cannot react with added H<sup>+</sup>.
        "1": "Cl<sup>−</sup>는 ethanoic acid의 짝염기가 아니고, 넣은 H<sup>+</sup>와 반응할 수 없어요.",
        // EN (option C): This is a buffer, but a basic one (pH about 9). The question asks for an acidic buffer.
        "2": "이것은 완충 용액이지만 염기성이에요(pH 약 9). 문제는 산성 완충 용액을 물어요.",
      },
    },

    // ── r3-1h-q032 · mcq · exam · AHL · Reactivity 3.1.16 · 1 mark
    "r3-1h-q032": {
      // EN: <p>A buffer contains ammonia and ammonium chloride. A small amount of hydrochloric acid is added. Which equation shows how the buffer resists the change in pH?</p>
      stem: "<p>암모니아와 염화 암모늄이 든 완충 용액에 소량의 염산을 넣어요. 이 완충 용액이 pH 변화를 막는 원리를 보여 주는 반응식은 어느 것인가요?</p>",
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
        "완충 용액의 성분 중 어느 것이 염기일까요?",
      ],
      // EN: <p>The base form, NH<sub>3</sub>, removes the added H<sup>+</sup>: <span class="chem">NH3 + H+ -> NH4+</span>. There is a large reservoir of NH<sub>3</sub>, so [H<sup>+</sup>] hardly changes.</p>
      solution: "<p>염기 형태인 NH<sub>3</sub>가 넣은 H<sup>+</sup>를 없애요: <span class=\"chem\">NH3 + H+ -> NH4+</span>. NH<sub>3</sub>의 저장량이 크므로 [H<sup>+</sup>]는 거의 변하지 않아요.</p>",
      misconception: {
        // EN (option A): This is how the buffer removes added OH<sup>−</sup>, not added acid.
        "0": "이것은 완충 용액이 넣은 산이 아니라 넣은 OH<sup>−</sup>를 없애는 방식이에요.",
        // EN (option B): NH<sub>4</sub><sup>+</sup> is already the acid form. It cannot accept another proton.
        "1": "NH<sub>4</sub><sup>+</sup>는 이미 산 형태예요. 양성자를 하나 더 받을 수 없어요.",
        // EN (option C): Cl<sup>−</sup> is the conjugate base of a strong acid. HCl does not stay un-ionized in water, so this reaction does not remove H<sup>+</sup>.
        "2": "Cl<sup>−</sup>는 강산의 짝염기예요. HCl은 물속에서 이온화하지 않은 채로 남지 않으므로 이 반응으로는 H<sup>+</sup>를 없앨 수 없어요.",
      },
    },

    // ── r3-1h-q026 · short · exam · AHL · Reactivity 3.1.16 · 3 marks
    "r3-1h-q026": {
      // EN: <p>A buffer is made from ethanoic acid, <span class="chem">CH3COOH</span>, and sodium ethanoate, <span class="chem">CH3COONa</span>. Explain, with equations, how it resists a change in pH when a small amount of acid or of alkali is added.</p>
      stem: "<p>ethanoic acid <span class=\"chem\">CH3COOH</span>와 sodium ethanoate <span class=\"chem\">CH3COONa</span>로 완충 용액을 만들었어요. 소량의 산이나 알칼리를 넣을 때 pH 변화를 어떻게 막는지 반응식을 써서 설명하시오 (explain).</p>",
      hints: [
        // EN: One component deals with added H<sup>+</sup>, the other with added OH<sup>−</sup>.
        "한 성분은 넣은 H<sup>+</sup>를 맡고, 다른 성분은 넣은 OH<sup>−</sup>를 맡아요.",
        // EN: Why is the change in pH so small?
        "pH 변화가 왜 그렇게 작을까요?",
      ],
      // EN: <p>Write one equation for each addition, then say why the pH barely moves: both forms are present in large amounts, so their ratio changes little. Do not write that the pH “stays constant”: a buffer only resists change.</p>
      solution: "<p>첨가마다 반응식을 하나씩 쓰고, pH가 거의 움직이지 않는 이유를 써요. 두 형태가 모두 많은 양 있으므로 비율이 조금만 변해요. pH가 “일정하게 유지된다”고 쓰지 마요. 완충 용액은 변화를 막을 뿐이에요.</p>",
      // EN: <p>Added acid: <span class="chem">CH3COO- + H+ -> CH3COOH</span>. Added alkali: <span class="chem">CH3COOH + OH- -> CH3COO- + H2O</span>. Both components are present in large amounts compared with what is added, so the ratio [CH<sub>3</sub>COO<sup>−</sup>]/[CH<sub>3</sub>COOH] changes only slightly, and so does the pH.</p>
      answer: "<p>산을 넣을 때: <span class=\"chem\">CH3COO- + H+ -> CH3COOH</span>. 알칼리를 넣을 때: <span class=\"chem\">CH3COOH + OH- -> CH3COO- + H2O</span>. 두 성분이 모두 넣은 양에 비해 많은 양 있으므로 [CH<sub>3</sub>COO<sup>−</sup>]/[CH<sub>3</sub>COOH]의 비가 조금만 변하고, pH도 조금만 변해요.</p>",
      markscheme: [
        // EN: Added H<sup>+</sup> is removed by ethanoate: CH<sub>3</sub>COO<sup>−</sup> + H<sup>+</sup> → CH<sub>3</sub>COOH.
        "넣은 H<sup>+</sup>는 ethanoate가 없앤다: CH<sub>3</sub>COO<sup>−</sup> + H<sup>+</sup> → CH<sub>3</sub>COOH.",
        // EN: Added OH<sup>−</sup> is removed by ethanoic acid: CH<sub>3</sub>COOH + OH<sup>−</sup> → CH<sub>3</sub>COO<sup>−</sup> + H<sub>2</sub>O.
        "넣은 OH<sup>−</sup>는 ethanoic acid가 없앤다: CH<sub>3</sub>COOH + OH<sup>−</sup> → CH<sub>3</sub>COO<sup>−</sup> + H<sub>2</sub>O.",
        // EN: Large amounts / reservoir of both acid and conjugate base, so the ratio (and [H<sup>+</sup>] / pH) changes very little.
        "산과 짝염기가 모두 많은 양 / 저장량이 있으므로 비(그리고 [H<sup>+</sup>] / pH)가 아주 조금만 변한다.",
      ],
    },

    // ── r3-1h-q039 · multi · challenge · AHL · Reactivity 3.1.16 · 2 marks
    "r3-1h-q039": {
      // EN: <p>All solutions are 0.100 <span class="unit">mol dm-3</span>. Which mixtures form a buffer solution? Select all that apply.</p>
      stem: "<p>모든 용액은 0.100 <span class=\"unit\">mol dm-3</span>이에요. 완충 용액이 되는 혼합물은 어느 것인가요? 해당하는 것을 모두 고르시오.</p>",
      options: [
        // EN: 50 <span class="unit">cm3</span> ethanoic acid + 25 <span class="unit">cm3</span> sodium hydroxide
        "ethanoic acid 50 <span class=\"unit\">cm3</span> + 수산화 나트륨 25 <span class=\"unit\">cm3</span>",
        // EN: 50 <span class="unit">cm3</span> ethanoic acid + 50 <span class="unit">cm3</span> sodium hydroxide
        "ethanoic acid 50 <span class=\"unit\">cm3</span> + 수산화 나트륨 50 <span class=\"unit\">cm3</span>",
        // EN: 50 <span class="unit">cm3</span> aqueous ammonia + 25 <span class="unit">cm3</span> hydrochloric acid
        "암모니아수 50 <span class=\"unit\">cm3</span> + 염산 25 <span class=\"unit\">cm3</span>",
        // EN: 50 <span class="unit">cm3</span> hydrochloric acid + 25 <span class="unit">cm3</span> sodium hydroxide
        "염산 50 <span class=\"unit\">cm3</span> + 수산화 나트륨 25 <span class=\"unit\">cm3</span>",
        // EN: 50 <span class="unit">cm3</span> nitric acid + 50 <span class="unit">cm3</span> sodium nitrate
        "질산 50 <span class=\"unit\">cm3</span> + 질산 나트륨 50 <span class=\"unit\">cm3</span>",
      ],
      hints: [
        // EN: A weak acid (or base) partly neutralized by a strong base (or acid) leaves both the weak species and its conjugate.
        "약산(또는 약염기)이 강염기(또는 강산)로 부분 중화되면 약한 화학종과 그 짝이 모두 남아요.",
        // EN: Work out what is left after the reaction in each mixture.
        "각 혼합물에서 반응 뒤에 무엇이 남는지 따져 봐요.",
      ],
      // EN: <p>Mixture 1: 5.0 mmol CH<sub>3</sub>COOH + 2.5 mmol OH<sup>−</sup> → 2.5 mmol CH<sub>3</sub>COOH and 2.5 mmol CH<sub>3</sub>COO<sup>−</sup>: buffer. Mixture 3: 5.0 mmol NH<sub>3</sub> + 2.5 mmol H<sup>+</sup> → 2.5 mmol each of NH<sub>3</sub> and NH<sub>4</sub><sup>+</sup>: buffer. Mixture 2 has no acid left; mixtures 4 and 5 contain only strong species.</p>
      solution: "<p>혼합물 1: CH<sub>3</sub>COOH 5.0 mmol + OH<sup>−</sup> 2.5 mmol → CH<sub>3</sub>COOH 2.5 mmol과 CH<sub>3</sub>COO<sup>−</sup> 2.5 mmol: 완충 용액. 혼합물 3: NH<sub>3</sub> 5.0 mmol + H<sup>+</sup> 2.5 mmol → NH<sub>3</sub>와 NH<sub>4</sub><sup>+</sup> 각 2.5 mmol: 완충 용액. 혼합물 2는 산이 남지 않아요. 혼합물 4와 5는 강한 화학종만 들어 있어요.</p>",
      misconception: {
        // EN (option B): Equal amounts react completely: all the acid becomes ethanoate, so there is no weak acid left. This is the equivalence point, not a buffer.
        "1": "같은 양이 완전히 반응해요. 산이 모두 ethanoate가 되므로 약산이 남지 않아요. 이것은 완충 용액이 아니라 당량점이에요.",
        // EN (option D): Both are strong. The mixture is just dilute HCl and NaCl, with no weak acid–conjugate base pair.
        "3": "둘 다 강한 화학종이에요. 이 혼합물은 묽은 HCl과 NaCl일 뿐이고 약산-짝염기 쌍이 없어요.",
        // EN (option E): HNO<sub>3</sub> is a strong acid and NO<sub>3</sub><sup>−</sup> is not a useful base, so this cannot resist added acid.
        "4": "HNO<sub>3</sub>는 강산이고 NO<sub>3</sub><sup>−</sup>는 쓸모 있는 염기가 아니므로 넣은 산을 막을 수 없어요.",
      },
    },

    // ── r3-1h-q027 · numeric · exam · AHL · Reactivity 3.1.17 · 2 marks
    "r3-1h-q027": {
      // EN: <p>A buffer contains 0.250 <span class="unit">mol dm-3</span> ammonia and 0.400 <span class="unit">mol dm-3</span> ammonium chloride. p<i>K</i><sub>b</sub>(<span class="chem">NH3</span>) = 4.75. Calculate the pH of the buffer at 298 K.</p>
      stem: "<p>완충 용액에 0.250 <span class=\"unit\">mol dm-3</span> 암모니아와 0.400 <span class=\"unit\">mol dm-3</span> 염화 암모늄이 들어 있어요. p<i>K</i><sub>b</sub>(<span class=\"chem\">NH3</span>) = 4.75. 298 K에서 이 완충 용액의 pH를 계산하시오 (calculate).</p>",
      hints: [
        // EN: <i>K</i><sub>b</sub> = [NH<sub>4</sub><sup>+</sup>][OH<sup>−</sup>]/[NH<sub>3</sub>]. Rearrange for [OH<sup>−</sup>], or use pOH = p<i>K</i><sub>b</sub> + log([NH<sub>4</sub><sup>+</sup>]/[NH<sub>3</sub>]).
        "<i>K</i><sub>b</sub> = [NH<sub>4</sub><sup>+</sup>][OH<sup>−</sup>]/[NH<sub>3</sub>]이에요. [OH<sup>−</sup>]에 대해 정리하거나, pOH = p<i>K</i><sub>b</sub> + log([NH<sub>4</sub><sup>+</sup>]/[NH<sub>3</sub>])를 써요.",
        // EN: Then pH = 14.00 − pOH.
        "그다음 pH = 14.00 − pOH예요.",
      ],
      // EN: <div class="worked__math">pOH = 4.75 + log(0.400 / 0.250) = 4.75 + 0.204 = 4.954</div><div class="worked__math">pH = 14.00 − 4.954 = <b>9.05</b></div><p>Or with p<i>K</i><sub>a</sub>(NH<sub>4</sub><sup>+</sup>) = 9.25: pH = 9.25 + log(0.250/0.400) = 9.05.</p>
      solution: "<div class=\"worked__math\">pOH = 4.75 + log(0.400 / 0.250) = 4.75 + 0.204 = 4.954</div><div class=\"worked__math\">pH = 14.00 − 4.954 = <b>9.05</b></div><p>또는 p<i>K</i><sub>a</sub>(NH<sub>4</sub><sup>+</sup>) = 9.25로: pH = 9.25 + log(0.250/0.400) = 9.05.</p>",
    },

    // ── r3-1h-q028 · numeric · exam · AHL · Reactivity 3.1.17 · 3 marks
    "r3-1h-q028": {
      // EN: <p>40.0 <span class="unit">cm3</span> of 0.150 <span class="unit">mol dm-3</span> ethanoic acid is mixed with 15.0 <span class="unit">cm3</span> of 0.200 <span class="unit">mol dm-3</span> sodium hydroxide. p<i>K</i><sub>a</sub>(<span class="chem">CH3COOH</span>) = 4.76. Calculate the pH of the mixture.</p>
      stem: "<p>0.150 <span class=\"unit\">mol dm-3</span> ethanoic acid 40.0 <span class=\"unit\">cm3</span>를 0.200 <span class=\"unit\">mol dm-3</span> 수산화 나트륨 15.0 <span class=\"unit\">cm3</span>와 섞어요. p<i>K</i><sub>a</sub>(<span class=\"chem\">CH3COOH</span>) = 4.76. 혼합물의 pH를 계산하시오 (calculate).</p>",
      hints: [
        // EN: Find the amount of each reactant in mol, then what is left after <span class="chem">CH3COOH + OH- -> CH3COO- + H2O</span>.
        "각 반응물의 양을 mol로 구하고, <span class=\"chem\">CH3COOH + OH- -> CH3COO- + H2O</span> 뒤에 남는 양을 구해요.",
        // EN: pH = p<i>K</i><sub>a</sub> + log(<i>n</i>(CH<sub>3</sub>COO<sup>−</sup>)/<i>n</i>(CH<sub>3</sub>COOH)). The total volume cancels.
        "pH = p<i>K</i><sub>a</sub> + log(<i>n</i>(CH<sub>3</sub>COO<sup>−</sup>)/<i>n</i>(CH<sub>3</sub>COOH))예요. 전체 부피는 약분돼요.",
      ],
      // EN: <div class="worked__math"><i>n</i>(CH<sub>3</sub>COOH) = 0.150 × 0.0400 = 6.00 × 10<sup>−3</sup> mol</div><div class="worked__math"><i>n</i>(OH<sup>−</sup>) = 0.200 × 0.0150 = 3.00 × 10<sup>−3</sup> mol</div><div class="worked__math">left: CH<sub>3</sub>COOH 3.00 × 10<sup>−3</sup> mol; CH<sub>3</sub>COO<sup>−</sup> 3.00 × 10<sup>−3</sup> mol</div><div class="worked__math">pH = 4.76 + log(1) = <b>4.76</b></div><p>Exactly half of the acid was neutralized: this is the half-equivalence point, where pH = p<i>K</i><sub>a</sub>.</p>
      solution: "<div class=\"worked__math\"><i>n</i>(CH<sub>3</sub>COOH) = 0.150 × 0.0400 = 6.00 × 10<sup>−3</sup> mol</div><div class=\"worked__math\"><i>n</i>(OH<sup>−</sup>) = 0.200 × 0.0150 = 3.00 × 10<sup>−3</sup> mol</div><div class=\"worked__math\">남은 양: CH<sub>3</sub>COOH 3.00 × 10<sup>−3</sup> mol; CH<sub>3</sub>COO<sup>−</sup> 3.00 × 10<sup>−3</sup> mol</div><div class=\"worked__math\">pH = 4.76 + log(1) = <b>4.76</b></div><p>산의 정확히 절반이 중화되었어요. 이것이 pH = p<i>K</i><sub>a</sub>가 되는 반당량점이에요.</p>",
    },

    // ── r3-1h-q029 · mcq · exam · AHL · Reactivity 3.1.17 · 1 mark
    "r3-1h-q029": {
      // EN: <p>A buffer of pH 4.64 is diluted with an equal volume of distilled water. What happens to its pH?</p>
      stem: "<p>pH 4.64인 완충 용액을 같은 부피의 증류수로 묽혀요. pH는 어떻게 될까요?</p>",
      options: [
        // EN: It rises by about 0.30.
        "약 0.30 올라가요.",
        // EN: It falls by about 0.30.
        "약 0.30 내려가요.",
        // EN: It rises to 7.00.
        "7.00까지 올라가요.",
        // EN: It stays almost the same.
        "거의 그대로예요.",
      ],
      hints: [
        // EN: pH = p<i>K</i><sub>a</sub> + log([A<sup>−</sup>]/[HA]). What happens to the ratio when both are halved?
        "pH = p<i>K</i><sub>a</sub> + log([A<sup>−</sup>]/[HA])예요. 둘이 모두 절반이 되면 비는 어떻게 될까요?",
      ],
      // EN: <p>Dilution changes both concentrations by the same factor, so [A<sup>−</sup>]/[HA] and the pH stay (almost) the same. The diluted buffer can, however, neutralize less added acid or alkali before it is used up.</p>
      solution: "<p>묽히면 두 농도가 같은 배수로 변하므로 [A<sup>−</sup>]/[HA]와 pH는 (거의) 그대로예요. 그렇지만 묽힌 완충 용액은 다 쓰이기 전에 중화할 수 있는 산이나 알칼리의 양이 더 적어요.</p>",
      misconception: {
        // EN (option A): That would be true for a strong acid, where [H<sup>+</sup>] halves. In a buffer, both [HA] and [A<sup>−</sup>] halve, so their ratio is unchanged.
        "0": "강산이라면 [H<sup>+</sup>]가 절반이 되므로 그 말이 맞아요. 완충 용액에서는 [HA]와 [A<sup>−</sup>]가 모두 절반이 되므로 비는 변하지 않아요.",
        // EN (option B): Adding water cannot make a solution more acidic. And the ratio of the buffer components does not change.
        "1": "물을 넣는다고 용액이 더 산성이 될 수는 없어요. 그리고 완충 용액 성분의 비도 변하지 않아요.",
        // EN (option C): Water does not neutralize the acid. The buffer keeps the ratio [A<sup>−</sup>]/[HA], which sets the pH.
        "2": "물은 산을 중화하지 않아요. 완충 용액은 pH를 정하는 비 [A<sup>−</sup>]/[HA]를 유지해요.",
      },
    },

    // ── r3-1h-q030 · order · exam · AHL · Reactivity 3.1.17 · 1 mark
    "r3-1h-q030": {
      // EN: <p>A buffer is made by adding sodium hydroxide solution to an excess of a weak acid HA. Put the steps for calculating its pH in order.</p>
      stem: "<p>과량의 약산 HA에 수산화 나트륨 용액을 넣어 완충 용액을 만들어요. 이 용액의 pH를 계산하는 단계를 순서대로 놓으시오.</p>",
      options: [
        // EN: Calculate the amounts, in mol, of HA and of OH<sup>−</sup> mixed.
        "섞은 HA와 OH<sup>−</sup>의 양을 mol로 계산한다.",
        // EN: Subtract: the OH<sup>−</sup> converts the same amount of HA into A<sup>−</sup>.
        "뺀다: OH<sup>−</sup>가 같은 양의 HA를 A<sup>−</sup>로 바꾼다.",
        // EN: Write the amounts of HA and A<sup>−</sup> left after the reaction.
        "반응 뒤에 남은 HA와 A<sup>−</sup>의 양을 쓴다.",
        // EN: Substitute into <i>K</i><sub>a</sub> = [H<sup>+</sup>][A<sup>−</sup>]/[HA] (the volume cancels) to find [H<sup>+</sup>].
        "<i>K</i><sub>a</sub> = [H<sup>+</sup>][A<sup>−</sup>]/[HA]에 대입해(부피는 약분됨) [H<sup>+</sup>]를 구한다.",
        // EN: Calculate pH = −log[H<sup>+</sup>].
        "pH = −log[H<sup>+</sup>]를 계산한다.",
      ],
      hints: [
        // EN: React first, then use the equilibrium expression.
        "먼저 반응시키고, 그다음 평형 식을 써요.",
      ],
      // EN: <p>Amounts mixed → reaction (OH<sup>−</sup> + HA → A<sup>−</sup> + H<sub>2</sub>O) → amounts left → <i>K</i><sub>a</sub> expression → pH. The most common error is to use the amounts before the reaction.</p>
      solution: "<p>섞은 양 → 반응(OH<sup>−</sup> + HA → A<sup>−</sup> + H<sub>2</sub>O) → 남은 양 → <i>K</i><sub>a</sub> 식 → pH. 가장 흔한 실수는 반응 전의 양을 쓰는 것이에요.</p>",
    },

    // ── r3-1h-q033 · numeric · challenge · AHL · Reactivity 3.1.17 · 3 marks
    "r3-1h-q033": {
      // EN: <p>What mass of sodium ethanoate, <span class="chem">CH3COONa</span> (<i>M</i> = 82.04 <span class="unit">g mol-1</span>), must be dissolved in 250.0 <span class="unit">cm3</span> of 0.100 <span class="unit">mol dm-3</span> ethanoic acid to make a buffer of pH 5.00? p<i>K</i><sub>a</sub>(<span class="chem">CH3COOH</span>) = 4.76. Assume the volume does not change.</p>
      stem: "<p>0.100 <span class=\"unit\">mol dm-3</span> ethanoic acid 250.0 <span class=\"unit\">cm3</span>에 sodium ethanoate <span class=\"chem\">CH3COONa</span>(<i>M</i> = 82.04 <span class=\"unit\">g mol-1</span>)를 몇 g 녹여야 pH 5.00의 완충 용액이 될까요? p<i>K</i><sub>a</sub>(<span class=\"chem\">CH3COOH</span>) = 4.76. 부피는 변하지 않는다고 가정해요.</p>",
      hints: [
        // EN: Use pH = p<i>K</i><sub>a</sub> + log([A<sup>−</sup>]/[HA]) to find the ratio [A<sup>−</sup>]/[HA].
        "pH = p<i>K</i><sub>a</sub> + log([A<sup>−</sup>]/[HA])로 비 [A<sup>−</sup>]/[HA]를 구해요.",
        // EN: <i>n</i>(HA) = 0.100 × 0.2500 mol. Multiply by the ratio to get <i>n</i>(A<sup>−</sup>), then the mass.
        "<i>n</i>(HA) = 0.100 × 0.2500 mol이에요. 비를 곱해서 <i>n</i>(A<sup>−</sup>)를 구하고, 그다음 질량을 구해요.",
      ],
      // EN: <div class="worked__math">log([A<sup>−</sup>]/[HA]) = 5.00 − 4.76 = 0.24, so ratio = 10<sup>0.24</sup> = 1.738</div><div class="worked__math"><i>n</i>(HA) = 0.100 × 0.2500 = 0.0250 mol</div><div class="worked__math"><i>n</i>(CH<sub>3</sub>COO<sup>−</sup>) = 1.738 × 0.0250 = 0.04345 mol</div><div class="worked__math"><i>m</i> = 0.04345 × 82.04 = <b>3.56 g</b></div>
      solution: "<div class=\"worked__math\">log([A<sup>−</sup>]/[HA]) = 5.00 − 4.76 = 0.24, 그러므로 비 = 10<sup>0.24</sup> = 1.738</div><div class=\"worked__math\"><i>n</i>(HA) = 0.100 × 0.2500 = 0.0250 mol</div><div class=\"worked__math\"><i>n</i>(CH<sub>3</sub>COO<sup>−</sup>) = 1.738 × 0.0250 = 0.04345 mol</div><div class=\"worked__math\"><i>m</i> = 0.04345 × 82.04 = <b>3.56 g</b></div>",
    },

    // ── r3-1h-q038 · numeric · challenge · AHL · Reactivity 3.1.17 · 3 marks
    "r3-1h-q038": {
      // EN: <p>100.0 <span class="unit">cm3</span> of a buffer contains 0.100 <span class="unit">mol dm-3</span> ethanoic acid and 0.100 <span class="unit">mol dm-3</span> sodium ethanoate (pH 4.76). 2.0 <span class="unit">cm3</span> of 1.00 <span class="unit">mol dm-3</span> hydrochloric acid is added. p<i>K</i><sub>a</sub> = 4.76. Calculate the new pH.</p>
      stem: "<p>완충 용액 100.0 <span class=\"unit\">cm3</span>에 0.100 <span class=\"unit\">mol dm-3</span> ethanoic acid와 0.100 <span class=\"unit\">mol dm-3</span> sodium ethanoate가 들어 있어요(pH 4.76). 여기에 1.00 <span class=\"unit\">mol dm-3</span> 염산 2.0 <span class=\"unit\">cm3</span>를 넣어요. p<i>K</i><sub>a</sub> = 4.76. 새로운 pH를 계산하시오 (calculate).</p>",
      hints: [
        // EN: <i>n</i>(H<sup>+</sup>) added = 0.0020 mol. It turns the same amount of CH<sub>3</sub>COO<sup>−</sup> into CH<sub>3</sub>COOH.
        "넣은 <i>n</i>(H<sup>+</sup>) = 0.0020 mol이에요. 같은 양의 CH<sub>3</sub>COO<sup>−</sup>를 CH<sub>3</sub>COOH로 바꿔요.",
        // EN: Start: 0.0100 mol of each. Then pH = p<i>K</i><sub>a</sub> + log(<i>n</i>(A<sup>−</sup>)/<i>n</i>(HA)).
        "처음에는 각각 0.0100 mol이에요. 그다음 pH = p<i>K</i><sub>a</sub> + log(<i>n</i>(A<sup>−</sup>)/<i>n</i>(HA))예요.",
      ],
      // EN: <div class="worked__math">start: 0.0100 mol CH<sub>3</sub>COOH, 0.0100 mol CH<sub>3</sub>COO<sup>−</sup>; add 0.0020 mol H<sup>+</sup></div><div class="worked__math">after: CH<sub>3</sub>COOH 0.0120 mol; CH<sub>3</sub>COO<sup>−</sup> 0.0080 mol</div><div class="worked__math">pH = 4.76 + log(0.0080 / 0.0120) = 4.76 − 0.18 = <b>4.58</b></div><p>The same acid added to 100 <span class="unit">cm3</span> of pure water would give [H<sup>+</sup>] = 0.0020/0.102 = 0.020 <span class="unit">mol dm-3</span>, pH 1.71: a fall of more than 5 units instead of 0.18.</p>
      solution: "<div class=\"worked__math\">처음: CH<sub>3</sub>COOH 0.0100 mol, CH<sub>3</sub>COO<sup>−</sup> 0.0100 mol; H<sup>+</sup> 0.0020 mol 넣음</div><div class=\"worked__math\">넣은 뒤: CH<sub>3</sub>COOH 0.0120 mol; CH<sub>3</sub>COO<sup>−</sup> 0.0080 mol</div><div class=\"worked__math\">pH = 4.76 + log(0.0080 / 0.0120) = 4.76 − 0.18 = <b>4.58</b></div><p>같은 산을 순수한 물 100 <span class=\"unit\">cm3</span>에 넣으면 [H<sup>+</sup>] = 0.0020/0.102 = 0.020 <span class=\"unit\">mol dm-3</span>이고 pH는 1.71이에요. 0.18이 아니라 5 단위 넘게 떨어져요.</p>",
    },

    // ── r3-1h-q040 · short · challenge · AHL · Reactivity 3.1.17 · 2 marks
    "r3-1h-q040": {
      // EN: <p>A student dilutes an ammonia–ammonium chloride buffer to ten times its volume with distilled water. Explain what happens to the pH, and to the ability of the buffer to resist added acid.</p>
      stem: "<p>한 학생이 암모니아-염화 암모늄 완충 용액을 증류수로 부피가 열 배가 되도록 묽혀요. pH와, 넣은 산에 대항하는 완충 용액의 능력이 어떻게 되는지 설명하시오 (explain).</p>",
      hints: [
        // EN: What sets the pH of a buffer: the concentrations, or their ratio?
        "완충 용액의 pH를 정하는 것은 농도일까요, 농도의 비일까요?",
        // EN: What does a buffer use up when acid is added?
        "산을 넣을 때 완충 용액은 무엇을 쓸까요?",
      ],
      // EN: <p>Ratio unchanged → pH unchanged (to a good approximation). Amount of base per cm<sup>3</sup> reduced → less acid can be absorbed before the buffer is overwhelmed.</p>
      solution: "<p>비가 그대로 → pH도 그대로(꽤 좋은 근사로). 1 cm<sup>3</sup>당 염기의 양이 줄어듦 → 완충 용액이 한계를 넘기 전에 흡수할 수 있는 산이 줄어요.</p>",
      // EN: <p>The pH stays almost the same: [NH<sub>3</sub>] and [NH<sub>4</sub><sup>+</sup>] are both divided by ten, so their ratio, which sets the pH (pOH = p<i>K</i><sub>b</sub> + log([NH<sub>4</sub><sup>+</sup>]/[NH<sub>3</sub>])), is unchanged. But the same volume now holds a tenth of the amount of NH<sub>3</sub>, so a smaller amount of added acid uses it up: the buffer resists less well.</p>
      answer: "<p>pH는 거의 그대로예요. [NH<sub>3</sub>]와 [NH<sub>4</sub><sup>+</sup>]가 모두 10분의 1이 되므로, pH를 정하는 비(pOH = p<i>K</i><sub>b</sub> + log([NH<sub>4</sub><sup>+</sup>]/[NH<sub>3</sub>]))는 변하지 않아요. 하지만 같은 부피 안에 NH<sub>3</sub>가 10분의 1만 있으므로, 더 적은 양의 산을 넣어도 다 써 버려요. 완충 능력이 떨어져요.</p>",
      markscheme: [
        // EN: pH (almost) unchanged, because the ratio [NH<sub>3</sub>]/[NH<sub>4</sub><sup>+</sup>] is unchanged (both diluted by the same factor).
        "pH는 (거의) 그대로이다. 비 [NH<sub>3</sub>]/[NH<sub>4</sub><sup>+</sup>]가 변하지 않기 때문이다(둘 다 같은 배수로 묽어짐).",
        // EN: Less NH<sub>3</sub> (and NH<sub>4</sub><sup>+</sup>) per unit volume, so a smaller amount of added acid can be neutralized before the pH changes sharply.
        "단위 부피당 NH<sub>3</sub>(와 NH<sub>4</sub><sup>+</sup>)가 적으므로, pH가 급변하기 전에 중화할 수 있는 산의 양이 더 적다.",
      ],
    },

    // ── r3-1h-q042 · mcq · foundation · AHL · Reactivity 3.1.14 · 1 mark
    "r3-1h-q042": {
      // EN: <p>Bromothymol blue is an indicator with p<i>K</i><sub>a</sub> = 7.0. Its acid form, HIn, is yellow and its conjugate base, In<sup>−</sup>, is blue. What colour does it show in a solution of pH 7.0?</p>
      stem: "<p>bromothymol blue는 p<i>K</i><sub>a</sub> = 7.0인 지시약이에요. 산 형태 HIn은 노란색이고 짝염기 In<sup>−</sup>는 파란색이에요. pH 7.0 용액에서는 어떤 색을 띨까요?</p>",
      options: [
        // EN: yellow
        "노랑",
        // EN: blue
        "파랑",
        // EN: colourless
        "무색",
        // EN: green, a mixture of the two colours
        "초록, 두 색이 섞인 색",
      ],
      hints: [
        // EN: When pH = p<i>K</i><sub>a</sub>, [H<sup>+</sup>] = <i>K</i><sub>a</sub> of the indicator. What does that say about the amounts of HIn and In<sup>−</sup>?
        "pH = p<i>K</i><sub>a</sub>이면 [H<sup>+</sup>] = 지시약의 <i>K</i><sub>a</sub>예요. 이것은 HIn과 In<sup>−</sup>의 양에 대해 무엇을 말해 줄까요?",
      ],
      // EN: <p>At pH = p<i>K</i><sub>a</sub> the two forms are present in equal amounts, [HIn] = [In<sup>−</sup>]. You see a mixture of yellow and blue: <strong>green</strong>.</p>
      solution: "<p>pH = p<i>K</i><sub>a</sub>이면 두 형태의 양이 같아요. [HIn] = [In<sup>−</sup>]. 노랑과 파랑이 섞인 <strong>초록</strong>으로 보여요.</p>",
      misconception: {
        // EN (option A): Yellow is the colour of HIn alone. It is seen well below the p<i>K</i><sub>a</sub>, when HIn is at least ten times In<sup>−</sup>.
        "0": "노랑은 HIn만 있을 때의 색이에요. p<i>K</i><sub>a</sub>보다 훨씬 낮아서 HIn이 In<sup>−</sup>의 열 배 이상일 때 잘 보여요.",
        // EN (option B): Blue is the colour of In<sup>−</sup> alone. It is seen well above the p<i>K</i><sub>a</sub>.
        "1": "파랑은 In<sup>−</sup>만 있을 때의 색이에요. p<i>K</i><sub>a</sub>보다 훨씬 높을 때 보여요.",
        // EN (option C): Both forms are coloured, so the mixture is never colourless. (Phenolphthalein, whose acid form is colourless, is a different case.)
        "2": "두 형태 모두 색이 있으므로 혼합물이 무색일 수는 없어요. (산 형태가 무색인 phenolphthalein은 다른 경우예요.)",
      },
    },

    // ── r3-1h-q043 · numeric · exam · AHL · Reactivity 3.1.14 · 2 marks
    "r3-1h-q043": {
      // EN: <p>Methyl red is a weak acid, HIn, with p<i>K</i><sub>a</sub> = 5.1. Calculate the ratio [In<sup>−</sup>] / [HIn] in a solution of pH 4.50. Give your answer to 2 significant figures.</p>
      stem: "<p>methyl red는 p<i>K</i><sub>a</sub> = 5.1인 약산 HIn이에요. pH 4.50인 용액에서 비 [In<sup>−</sup>] / [HIn]을 계산하시오 (calculate). 답은 유효 숫자 2자리로 쓰시오.</p>",
      hints: [
        // EN: Rearrange <i>K</i><sub>a</sub> = [H<sup>+</sup>][In<sup>−</sup>] / [HIn] to give [In<sup>−</sup>] / [HIn] = <i>K</i><sub>a</sub> / [H<sup>+</sup>].
        "<i>K</i><sub>a</sub> = [H<sup>+</sup>][In<sup>−</sup>] / [HIn]을 정리해서 [In<sup>−</sup>] / [HIn] = <i>K</i><sub>a</sub> / [H<sup>+</sup>]로 만들어요.",
        // EN: Or use log([In<sup>−</sup>] / [HIn]) = pH − p<i>K</i><sub>a</sub>.
        "또는 log([In<sup>−</sup>] / [HIn]) = pH − p<i>K</i><sub>a</sub>를 써요.",
      ],
      // EN: <div class="worked__math">[In<sup>−</sup>] / [HIn] = <i>K</i><sub>a</sub> / [H<sup>+</sup>] = 10<sup>−5.1</sup> / 10<sup>−4.50</sup> = 10<sup>−0.60</sup> = <strong>0.25</strong></div><p>The ratio is below 1, so more of the red acid form is present than of the yellow base form: the solution looks red-orange.</p>
      solution: "<div class=\"worked__math\">[In<sup>−</sup>] / [HIn] = <i>K</i><sub>a</sub> / [H<sup>+</sup>] = 10<sup>−5.1</sup> / 10<sup>−4.50</sup> = 10<sup>−0.60</sup> = <strong>0.25</strong></div><p>비가 1보다 작으므로 노란색 염기 형태보다 빨간색 산 형태가 더 많아요. 용액은 빨갛고 주황빛으로 보여요.</p>",
    },

    // ── r3-1h-q044 · short · exam · AHL · Reactivity 3.1.14 · 2 marks
    "r3-1h-q044": {
      // EN: <p>Only two or three drops of indicator are added to the flask in a titration. Explain why a large volume of indicator should not be used.</p>
      stem: "<p>적정에서는 플라스크에 지시약을 두세 방울만 넣어요. 지시약을 많이 넣으면 안 되는 이유를 설명하시오 (explain).</p>",
      hints: [
        // EN: Remember what an indicator is chemically: HIn ⇌ H<sup>+</sup> + In<sup>−</sup>.
        "지시약이 화학적으로 무엇인지 떠올려 봐요: HIn ⇌ H<sup>+</sup> + In<sup>−</sup>.",
      ],
      // EN: <p>Think of HIn as a very small extra amount of acid in the flask. A few drops contain a tiny amount, which is negligible. A large volume would not be.</p>
      solution: "<p>HIn을 플라스크 속 아주 작은 양의 추가된 산으로 생각해 봐요. 몇 방울에는 아주 적은 양이 들어 있어 무시할 수 있어요. 많은 양이라면 그렇지 않아요.</p>",
      // EN: <p>An indicator is itself a weak acid (or base), so it reacts with the alkali (or acid) being added. A large amount would use up some of the titrant, so the volume at the end point would no longer match the equivalence point. A few drops contain a negligible amount.</p>
      answer: "<p>지시약 자체가 약산(또는 약염기)이므로 넣는 알칼리(또는 산)와 반응해요. 많은 양을 넣으면 적정 용액의 일부가 쓰여서, 종말점의 부피가 더 이상 당량점과 맞지 않아요. 몇 방울에 든 양은 무시할 수 있어요.</p>",
      markscheme: [
        // EN: The indicator is itself a weak acid / base, so it reacts with the titrant.
        "지시약 자체가 약산 / 약염기이므로 적정 용액과 반응한다.",
        // EN: A large amount would change the volume of titrant needed, so the end point would not match the equivalence point (a few drops have a negligible effect).
        "많은 양을 넣으면 필요한 적정 용액의 부피가 바뀌어 종말점이 당량점과 맞지 않는다(몇 방울은 영향이 무시할 수 있다).",
      ],
    },

    // ── r3-1h-q045 · multi · exam · AHL · Reactivity 3.1.14 · 1 mark
    "r3-1h-q045": {
      // EN: <p>Which statements about an indicator HIn with p<i>K</i><sub>a</sub> = 6.0 are correct? Select all that apply.</p>
      stem: "<p>p<i>K</i><sub>a</sub> = 6.0인 지시약 HIn에 대한 설명 중 옳은 것은 어느 것인가요? 해당하는 것을 모두 고르시오.</p>",
      options: [
        // EN: At pH 6.0, [HIn] = [In<sup>−</sup>].
        "pH 6.0에서 [HIn] = [In<sup>−</sup>]이에요.",
        // EN: At pH 7.0, [In<sup>−</sup>] is ten times [HIn].
        "pH 7.0에서 [In<sup>−</sup>]는 [HIn]의 열 배예요.",
        // EN: The colour changes sharply at exactly pH 6.0, with no mixed colour.
        "색이 정확히 pH 6.0에서 섞인 색 없이 확 변해요.",
        // EN: A strong acid would make a better indicator, because it ionizes completely.
        "강산은 완전히 이온화하므로 더 좋은 지시약이 돼요.",
      ],
      hints: [
        // EN: Use [In<sup>−</sup>] / [HIn] = <i>K</i><sub>a</sub> / [H<sup>+</sup>] = 10<sup>pH − p<i>K</i><sub>a</sub></sup>.
        "[In<sup>−</sup>] / [HIn] = <i>K</i><sub>a</sub> / [H<sup>+</sup>] = 10<sup>pH − p<i>K</i><sub>a</sub></sup>을 써요.",
      ],
      // EN: <p>At pH = p<i>K</i><sub>a</sub> the ratio is 10<sup>0</sup> = 1, so the amounts are equal. One pH unit higher, the ratio is 10<sup>1</sup> = 10.</p>
      solution: "<p>pH = p<i>K</i><sub>a</sub>이면 비는 10<sup>0</sup> = 1이므로 양이 같아요. pH가 1 단위 높으면 비는 10<sup>1</sup> = 10이에요.</p>",
      misconception: {
        // EN (option C): Near the p<i>K</i><sub>a</sub> both forms are present, so the colour passes through a mixed colour. The eye sees a change over about 2 pH units, around the p<i>K</i><sub>a</sub>.
        "2": "p<i>K</i><sub>a</sub> 근처에서는 두 형태가 모두 있으므로 색이 섞인 색을 거쳐 변해요. 눈에는 p<i>K</i><sub>a</sub> 둘레의 약 2 pH 단위에 걸쳐 변하는 것으로 보여요.",
        // EN (option D): A strong acid is fully ionized, so there is no equilibrium between HIn and In<sup>−</sup> to respond to [H<sup>+</sup>]. An indicator must be a weak acid.
        "3": "강산은 완전히 이온화하므로 [H<sup>+</sup>]에 반응할 HIn과 In<sup>−</sup> 사이의 평형이 없어요. 지시약은 약산이어야 해요.",
      },
    },

  }
});
