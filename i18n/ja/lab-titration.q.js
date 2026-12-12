/* lab-titration — ja question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'lab-titration', {
  questions: {

    // ── lab-titration-q001 · mcq · foundation · SL · Reactivity 3.1.8 · 1 mark
    "lab-titration-q001": {
      // EN: <p>In a titration the initial burette reading is 0.35 cm<sup>3</sup> and the final reading is 25.65 cm<sup>3</sup>. Each reading is uncertain by ±0.05 cm<sup>3</sup>. What is the titre, with its absolute uncertainty?</p>
      stem: "<p>ある滴定で、ビュレットの最初の読みは 0.35 cm<sup>3</sup>、最後の読みは 25.65 cm<sup>3</sup> でした。それぞれの読みの不確かさは ±0.05 cm<sup>3</sup> です。滴定値を、絶対不確かさとともに求めなさい。</p>",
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
        "滴定値は 2 つの読みの差です。差の不確かさにはどんな規則があるでしょうか。",
      ],
      // EN: <p>Titre = 25.65 − 0.35 = 25.30 cm<sup>3</sup>. The titre is a difference of two readings, so the absolute uncertainties add: 0.05 + 0.05 = 0.10 cm<sup>3</sup>. The titre is 25.30 ± 0.10 cm<sup>3</sup>.</p>
      solution: "<p>滴定値 = 25.65 − 0.35 = 25.30 cm<sup>3</sup>。滴定値は 2 つの読みの差なので、絶対不確かさを足します：0.05 + 0.05 = 0.10 cm<sup>3</sup>。滴定値は 25.30 ± 0.10 cm<sup>3</sup> です。</p>",
      misconception: {
        // EN (option A): The titre is found from two readings, and each has an uncertainty. For a difference, the absolute uncertainties are added: 0.05 + 0.05.
        "0": "滴定値は 2 つの読みから求め、それぞれに不確かさがあります。差の場合は、絶対不確かさを足します：0.05 + 0.05。",
        // EN (option C): The titre is final − initial, not the sum of the two readings.
        "2": "滴定値は 最後の読み − 最初の読み で、2 つの読みの和ではありません。",
        // EN (option D): Subtracting does not cancel the uncertainties. Each reading is uncertain, so the difference is uncertain too.
        "3": "引き算をしても不確かさは打ち消し合いません。それぞれの読みに不確かさがあるので、差にも不確かさがあります。",
      },
    },

    // ── lab-titration-q002 · mcq · foundation · SL · Reactivity 3.1.8 · 1 mark
    "lab-titration-q002": {
      // EN: <p>A student titrates 25.00 cm<sup>3</sup> samples of hydrochloric acid with sodium hydroxide from a burette. Which preparation would make the calculated concentration of the acid <strong>too high</strong>?</p>
      stem: "<p>ある生徒が、25.00 cm<sup>3</sup> の塩酸を、ビュレットの水酸化ナトリウムで滴定します。計算で求める酸の濃度が<strong>高くなりすぎる</strong>のは、どの準備をしたときですか。</p>",
      options: [
        // EN: Rinsing the conical flask with distilled water and leaving it wet.
        "三角フラスコを蒸留水ですすぎ、ぬれたまま使う。",
        // EN: Rinsing the pipette with distilled water only, then filling it with the acid.
        "ホールピペットを蒸留水だけですすいでから、酸を入れる。",
        // EN: Rinsing the burette with a little of the sodium hydroxide solution before filling it.
        "ビュレットを、水酸化ナトリウム水溶液で少量すすいでから満たす。",
        // EN: Rinsing the burette with distilled water only, then filling it with the sodium hydroxide solution.
        "ビュレットを蒸留水だけですすいでから、水酸化ナトリウム水溶液を満たす。",
      ],
      hints: [
        // EN: Which preparation changes the amount of acid or the concentration of the titrant? Decide which way each one moves the titre.
        "酸の量や滴定液の濃度を変えてしまう準備はどれでしょうか。それぞれが滴定値をどちらに動かすか考えましょう。",
      ],
      // EN: <p>Water left in the burette dilutes the sodium hydroxide, so more volume is needed to supply the same moles of OH<sup>−</sup>. The titre is too large, and since <i>c</i>(acid) = <i>c</i>(NaOH) × titre ÷ 25.00, the calculated concentration of the acid is too high. The burette and the pipette are rinsed with the solution they will hold; the conical flask is rinsed with water only.</p>
      solution: "<p>ビュレットに水が残っていると水酸化ナトリウムがうすまるので、同じ物質量の OH<sup>−</sup> を供給するのに、より多くの体積が必要になります。滴定値は大きくなりすぎ、<i>c</i>(酸) = <i>c</i>(NaOH) × 滴定値 ÷ 25.00 なので、計算した酸の濃度は高くなりすぎます。ビュレットとホールピペットは、入れる溶液ですすぎます。三角フラスコは水だけですすぎます。</p>",
      misconception: {
        // EN (option A): A wet flask does not change the amount (in mol) of acid that is put into it, so the titre is unchanged.
        "0": "ぬれたフラスコでも、入れた酸の物質量 (mol) は変わらないので、滴定値は変わりません。",
        // EN (option B): Water left in the pipette dilutes the acid, so fewer moles are delivered, the titre is too small, and the calculated concentration is too low.
        "1": "ホールピペットに水が残っていると酸がうすまり、入る物質量が少なくなります。そのため滴定値は小さくなりすぎ、計算した濃度は低くなりすぎます。",
        // EN (option C): This is the correct way to prepare the burette. It does not affect the result.
        "2": "これはビュレットの正しい準備のしかたです。結果には影響しません。",
      },
    },

    // ── lab-titration-q003 · numeric · exam · SL · Reactivity 3.1.8 · 2 marks
    "lab-titration-q003": {
      // EN: <p>A student titrates 25.00 cm<sup>3</sup> of an acid with sodium hydroxide solution. Concordant titres are within 0.10 cm<sup>3</sup> of each other.</p><div class="table-scroll"><table class="data"><caption>Titres</caption><thead><tr><th scope="col">Titration</th><th scope="col" class="num">Titre / cm³</th></tr></thead><tbody><tr><td>rough</td><td class="num">24.80</td></tr><tr><td>1</td><td class="num">23.95</td></tr><tr><td>2</td><td class="num">23.60</td></tr><tr><td>3</td><td class="num">23.70</td></tr><tr><td>4</td><td class="num">23.65</td></tr></tbody></table></div><p>Calculate the mean titre, in cm<sup>3</sup>, that should be used in the calculation.</p>
      stem: "<p>ある生徒が、25.00 cm<sup>3</sup> の酸を水酸化ナトリウム水溶液で滴定します。一致した滴定値は、互いに 0.10 cm<sup>3</sup> 以内です。</p><div class=\"table-scroll\"><table class=\"data\"><caption>滴定値</caption><thead><tr><th scope=\"col\">滴定</th><th scope=\"col\" class=\"num\">滴定値 / cm³</th></tr></thead><tbody><tr><td>予備</td><td class=\"num\">24.80</td></tr><tr><td>1</td><td class=\"num\">23.95</td></tr><tr><td>2</td><td class=\"num\">23.60</td></tr><tr><td>3</td><td class=\"num\">23.70</td></tr><tr><td>4</td><td class=\"num\">23.65</td></tr></tbody></table></div><p>計算に使う平均の滴定値を cm<sup>3</sup> で求めなさい。</p>",
      hints: [
        // EN: Ignore the rough titre. Then pick the accurate titres that agree within 0.10 cm³.
        "予備滴定の値は除きます。そのうえで、0.10 cm³ 以内で一致している本滴定の値を選びます。",
      ],
      // EN: <p>The rough titre is only a guide. Titre 1 (23.95) is 0.25 cm<sup>3</sup> or more from the others, so it is not concordant. Titres 2, 3 and 4 lie within 0.10 cm<sup>3</sup> of each other.</p><div class="worked__math">mean = (23.60 + 23.70 + 23.65) ÷ 3 = 23.65 cm³</div>
      solution: "<p>予備滴定の値は目安にすぎません。滴定 1（23.95）はほかの値から 0.25 cm<sup>3</sup> 以上はなれているので、一致していません。滴定 2、3、4 は互いに 0.10 cm<sup>3</sup> 以内に入っています。</p><div class=\"worked__math\">平均 = (23.60 + 23.70 + 23.65) ÷ 3 = 23.65 cm³</div>",
    },

    // ── lab-titration-q004 · short · exam · SL · Reactivity 3.1.8 · 2 marks
    "lab-titration-q004": {
      // EN: <p>Describe two procedures a student should follow <strong>near the end point</strong> of an accurate titration so that the titre is as precise as possible.</p>
      stem: "<p>本滴定で、滴定値をできるだけ精密にするために、生徒が<strong>終点の近く</strong>で守るべき操作を 2 つ記述しなさい (describe)。</p>",
      hints: [
        // EN: One mark is for how the titrant is added. The other is for any other good practice that helps you see or collect the end point.
        "1 点は滴定液の加え方です。もう 1 点は、終点を見つけたり正しく集めたりするのに役立つ、ほかの良い操作です。",
      ],
      // EN: <p>Add the titrant drop by drop near the end point (after a rough titration has shown where it is), swirling the flask all the time. Rinse the inside wall of the flask with distilled water so that no drops are left out of the solution. A white tile under the flask makes the first permanent colour change easier to see.</p>
      answer: "<p>終点の近く（予備滴定で終点のおおよその位置がわかったあと）では、フラスコをずっと回しながら、滴定液を 1 滴ずつ加える。フラスコの内側の壁を蒸留水で洗い流して、溶液の外にしずくが残らないようにする。フラスコの下に白いタイルを置くと、最初に消えなくなった色の変化が見やすくなる。</p>",
      markscheme: [
        // EN: Add the titrant drop by drop (slowly) near the end point, swirling. Accept: use a rough titration first so that you know when to slow down.
        "終点の近くでは、フラスコを回しながら、滴定液を 1 滴ずつ（ゆっくり）加える。許容：最初に予備滴定をして、どこでゆっくりにするかを知っておく。",
        // EN: Any one of: wash down the wall of the flask with distilled water; place the flask on a white tile; read the burette at eye level; stop at the first colour that lasts about 30 s. Do not accept: “be careful” or “use more accurate equipment”.
        "次のうち 1 つ：フラスコの壁を蒸留水で洗い流す。フラスコを白いタイルの上に置く。ビュレットを目の高さで読む。約 30 s 続く最初の色で止める。許容しない：「注意する」や「もっと正確な器具を使う」。",
      ],
    },

    // ── lab-titration-q005 · multi · foundation · SL · Reactivity 3.1.8 · 1 mark
    "lab-titration-q005": {
      // EN: <p>A student repeats a titration of the same acid three times. Which of these are <strong>controlled</strong> variables? Select all that apply.</p>
      stem: "<p>ある生徒が、同じ酸の滴定を 3 回くり返します。次のうち、<strong>制御変数</strong>はどれですか。当てはまるものをすべて選びなさい。</p>",
      options: [
        // EN: The volume of acid pipetted into each flask.
        "それぞれのフラスコにホールピペットで入れる酸の体積。",
        // EN: The titre.
        "滴定値。",
        // EN: The concentration of the sodium hydroxide in the burette.
        "ビュレットに入れた水酸化ナトリウムの濃度。",
        // EN: The indicator used and the number of drops added.
        "使う指示薬と加える滴数。",
      ],
      hints: [
        // EN: A controlled variable is one the student deliberately keeps the same in every titration.
        "制御変数とは、生徒がどの滴定でも意図的に同じに保つものです。",
      ],
      // EN: <p>The volume of acid (25.00 cm<sup>3</sup> by pipette), the concentration of the sodium hydroxide, and the indicator with the same number of drops are all kept the same. The titre is what is measured.</p>
      solution: "<p>酸の体積（ホールピペットで 25.00 cm<sup>3</sup>）、水酸化ナトリウムの濃度、指示薬と同じ滴数は、すべて同じに保たれます。滴定値ははかるものです。</p>",
      misconception: {
        // EN (option B): The titre is what is measured (the dependent variable). It is the result of the titration, not something that is kept the same.
        "1": "滴定値ははかるもの（従属変数）です。滴定の結果であって、同じに保つものではありません。",
      },
    },

    // ── lab-titration-q006 · mcq · foundation · SL · Reactivity 3.1.8 · 1 mark
    "lab-titration-q006": {
      // EN: <p>Sodium hydroxide solution is added from a burette to hydrochloric acid in a flask. Phenolphthalein is the indicator. Which observation marks the end point?</p>
      stem: "<p>フラスコの塩酸に、ビュレットから水酸化ナトリウム水溶液を加えます。指示薬はフェノールフタレインです。どの観察が終点を示しますか。</p>",
      options: [
        // EN: The solution changes from colourless to pale pink, and the pink lasts for 30 s after swirling.
        "溶液が無色からうすい赤桃色に変わり、フラスコを回したあとも、その赤桃色が 30 s 続く。",
        // EN: The solution changes from pink to colourless.
        "溶液が赤桃色から無色に変わる。",
        // EN: The solution changes from red to yellow.
        "溶液が赤から黄に変わる。",
        // EN: A pink colour appears where the drops enter, but it disappears when the flask is swirled.
        "滴が入るところに赤桃色が出るが、フラスコを回すと消える。",
      ],
      hints: [
        // EN: Phenolphthalein is colourless in acid and pink in alkali. Which way is the pH moving here?
        "フェノールフタレインは酸では無色、アルカリでは赤桃色です。ここで pH はどちらに動いているでしょうか。",
      ],
      // EN: <p>In acid the flask is colourless. When the acid has just been neutralized, one more drop of base makes the solution slightly alkaline and the indicator turns pale pink. The end point is the first pale pink that lasts (about 30 s).</p>
      solution: "<p>酸のうちは、フラスコの中は無色です。酸がちょうど中和されたあとで塩基をもう 1 滴加えると、溶液がわずかにアルカリ性になり、指示薬がうすい赤桃色になります。終点は、最初に出て消えない（約 30 s）うすい赤桃色です。</p>",
      misconception: {
        // EN (option B): Phenolphthalein is colourless in acid and pink in alkali. This colour change would be seen if acid were added to alkali.
        "1": "フェノールフタレインは酸では無色、アルカリでは赤桃色です。この色の変化が見られるのは、アルカリに酸を加えるときです。",
        // EN (option C): Red to yellow is the change for methyl orange, not phenolphthalein.
        "2": "赤から黄への変化はメチルオレンジで、フェノールフタレインではありません。",
        // EN (option D): This shows that the end point is near but not reached: the base is still being used up. The end point is the first colour that lasts.
        "3": "これは、終点が近いが、まだ着いていないことを示します。塩基がまだ使われているところです。終点は、最初に出て消えない色です。",
      },
    },

    // ── lab-titration-q007 · numeric · challenge · SL · Reactivity 3.1.8 · 3 marks
    "lab-titration-q007": {
      // EN: <p>A student dilutes 10.00 cm<sup>3</sup> of vinegar to 100.0 cm<sup>3</sup> in a volumetric flask. A 25.00 cm<sup>3</sup> portion of the diluted vinegar needs a mean titre of 20.40 cm<sup>3</sup> of 0.1000 <span class="unit">mol dm-3</span> NaOH. The only acid that reacts is ethanoic acid, <span class="chem">CH3COOH</span>. Calculate the concentration of ethanoic acid in the undiluted vinegar.</p>
      stem: "<p>ある生徒が、食酢 10.00 cm<sup>3</sup> を、メスフラスコで 100.0 cm<sup>3</sup> にうすめます。うすめた食酢 25.00 cm<sup>3</sup> を、0.1000 <span class=\"unit\">mol dm-3</span> の NaOH で滴定すると、平均の滴定値は 20.40 cm<sup>3</sup> でした。反応する酸はエタン酸 <span class=\"chem\">CH3COOH</span> だけです。うすめる前の食酢のエタン酸の濃度を計算しなさい。</p>",
      hints: [
        // EN: First find the concentration of the diluted vinegar from the titration (1 : 1 reaction).
        "まず、滴定から、うすめた食酢の濃度を求めます（1 : 1 の反応）。",
        // EN: Then multiply by the dilution factor, 100.0 ÷ 10.00.
        "次に、希釈倍率 100.0 ÷ 10.00 をかけます。",
      ],
      // EN: <div class="worked__math"><i>n</i>(NaOH) = 0.1000 × 20.40 ÷ 1000 = 2.040 × 10<sup>−3</sup> mol = <i>n</i>(CH<sub>3</sub>COOH)</div><div class="worked__math"><i>c</i>(diluted) = 2.040 × 10<sup>−3</sup> ÷ 0.02500 = 0.0816 mol dm<sup>−3</sup></div><div class="worked__math"><i>c</i>(vinegar) = 0.0816 × 100.0 ÷ 10.00 = 0.816 mol dm<sup>−3</sup></div><p>Forgetting the dilution factor gives 0.0816, which is ten times too small.</p>
      solution: "<div class=\"worked__math\"><i>n</i>(NaOH) = 0.1000 × 20.40 ÷ 1000 = 2.040 × 10<sup>−3</sup> mol = <i>n</i>(CH<sub>3</sub>COOH)</div><div class=\"worked__math\"><i>c</i>(うすめた食酢) = 2.040 × 10<sup>−3</sup> ÷ 0.02500 = 0.0816 mol dm<sup>−3</sup></div><div class=\"worked__math\"><i>c</i>(食酢) = 0.0816 × 100.0 ÷ 10.00 = 0.816 mol dm<sup>−3</sup></div><p>希釈倍率を忘れると 0.0816 になり、10 分の 1 の値になってしまいます。</p>",
    },

    // ── lab-titration-q008 · numeric · exam · SL · Reactivity 3.1.8 · 2 marks
    "lab-titration-q008": {
      // EN: <p>In a titration the mean titre is 24.80 cm<sup>3</sup>. Each burette reading has an uncertainty of ±0.05 cm<sup>3</sup>. The 25.00 cm<sup>3</sup> pipette has an uncertainty of ±0.06 cm<sup>3</sup>. The concentration of the standard solution is taken as exact. Calculate the percentage uncertainty in the calculated concentration of the unknown solution.</p>
      stem: "<p>ある滴定で、平均の滴定値は 24.80 cm<sup>3</sup> です。ビュレットの読みの不確かさは、それぞれ ±0.05 cm<sup>3</sup> です。25.00 cm<sup>3</sup> のホールピペットの不確かさは ±0.06 cm<sup>3</sup> です。標準溶液の濃度は正確であるとします。計算で求める未知の溶液の濃度の、百分率の不確かさを計算しなさい。</p>",
      hints: [
        // EN: The titre is a difference of two readings, so its absolute uncertainty is 0.10 cm³.
        "滴定値は 2 つの読みの差なので、その絶対不確かさは 0.10 cm³ です。",
        // EN: The concentration comes from a quotient, so add the percentage uncertainties of the titre and the pipette.
        "濃度は商から求めるので、滴定値とホールピペットの百分率の不確かさを足します。",
      ],
      // EN: <div class="worked__math">titre: 0.10 ÷ 24.80 × 100 = 0.403 %</div><div class="worked__math">pipette: 0.06 ÷ 25.00 × 100 = 0.240 %</div><div class="worked__math">total = 0.403 + 0.240 = 0.643 %</div><p>About <strong>0.64 %</strong>. A common error is to use 0.05 for the titre, which forgets that two readings were taken.</p>
      solution: "<div class=\"worked__math\">滴定値：0.10 ÷ 24.80 × 100 = 0.403 %</div><div class=\"worked__math\">ホールピペット：0.06 ÷ 25.00 × 100 = 0.240 %</div><div class=\"worked__math\">合計 = 0.403 + 0.240 = 0.643 %</div><p>約 <strong>0.64 %</strong> です。よくある間違いは、滴定値に 0.05 を使うことです。読みを 2 回とっていることを忘れています。</p>",
    },

    // ── lab-titration-q009 · numeric · foundation · SL · Reactivity 3.1.8 · 1 mark
    "lab-titration-q009": {
      // EN: <p>A student finds the concentration of a standard solution of hydrochloric acid as 0.0987 <span class="unit">mol dm-3</span>. The value on the bottle is 0.1000 <span class="unit">mol dm-3</span>. Calculate the percentage error.</p>
      stem: "<p>ある生徒が、標準の塩酸の濃度を 0.0987 <span class=\"unit\">mol dm-3</span> と求めました。びんに書かれた値は 0.1000 <span class=\"unit\">mol dm-3</span> です。百分率誤差を計算しなさい。</p>",
      hints: [
        // EN: Percentage error = |experimental − accepted| ÷ accepted × 100.
        "百分率誤差 = |実験値 − 認められた値| ÷ 認められた値 × 100。",
      ],
      // EN: <div class="worked__math">% error = (0.1000 − 0.0987) ÷ 0.1000 × 100 = 1.3 %</div><p>For a titre of about 25 cm³ and a 25.00 cm³ pipette, the percentage uncertainty is about 0.6 %. A percentage error larger than this cannot be explained by reading the burette alone: look for a systematic error.</p>
      solution: "<div class=\"worked__math\">百分率誤差 = (0.1000 − 0.0987) ÷ 0.1000 × 100 = 1.3 %</div><p>滴定値が約 25 cm³ で、ホールピペットが 25.00 cm³ なら、百分率の不確かさは約 0.6 % です。これより大きい百分率誤差は、ビュレットの読みだけでは説明できません。系統誤差を探します。</p>",
    },

    // ── lab-titration-q010 · mcq · exam · SL · Reactivity 3.1.8 · 1 mark
    "lab-titration-q010": {
      // EN: <p>A student titrates hydrochloric acid in the flask with sodium hydroxide from a burette. At the start, an air bubble is trapped in the burette tip. It leaves during the titration. What is the effect on the calculated concentration of the acid?</p>
      stem: "<p>ある生徒が、フラスコの塩酸を、ビュレットの水酸化ナトリウムで滴定します。はじめにビュレットの先端に空気の泡が入っていて、それが滴定中に出ていきました。計算で求める酸の濃度には、どのような影響がありますか。</p>",
      options: [
        // EN: The titre is too small, so the concentration is too low.
        "滴定値は小さくなりすぎるので、濃度は低くなりすぎる。",
        // EN: There is no effect, because the burette readings are still correct.
        "ビュレットの読みは正しいので、影響はない。",
        // EN: The titre is too large, so the concentration is too high.
        "滴定値は大きくなりすぎるので、濃度は高くなりすぎる。",
        // EN: It is a random error, so repeating the titration will remove it.
        "偶然誤差なので、滴定をくり返せばなくなる。",
      ],
      hints: [
        // EN: When the bubble leaves, the liquid level drops. Does all of that volume go into the flask as solution?
        "泡が出ていくと、液面は下がります。その体積がすべて溶液としてフラスコに入るでしょうか。",
      ],
      // EN: <p>When the bubble is expelled, liquid moves down to take its place, so the level falls by more than the volume of liquid that went into the flask. The titre read from the scale is too large. Because <i>c</i>(acid) is proportional to the titre, the calculated concentration is too high. This is a systematic error, removed by filling the tip before the first reading.</p>
      solution: "<p>泡が出ると、その場所を埋めるように液が下がるので、液面は、フラスコに入った液の体積より多く下がります。目盛りから読んだ滴定値は大きくなりすぎます。<i>c</i>(酸) は滴定値に比例するので、計算した濃度は高くなりすぎます。これは系統誤差で、最初の読みの前に先端を満たしておけばなくなります。</p>",
      misconception: {
        // EN (option A): The level in the burette falls by the volume of air that leaves as well as by the volume of liquid delivered, so the titre is too large, not too small.
        "0": "ビュレットの液面は、出た空気の体積の分も、流れ出た液の体積に加えて下がるので、滴定値は小さくではなく大きくなりすぎます。",
        // EN (option B): The readings are correct, but not all of the volume that the scale shows has been delivered as solution into the flask.
        "1": "読みは正しいのですが、目盛りが示す体積のすべてが、溶液としてフラスコに入ったわけではありません。",
        // EN (option D): A bubble that is there every time gives the same error each time: it is systematic. Repeating does not remove it; filling the tip before the first reading does.
        "3": "毎回ある泡は、毎回同じ誤差を生みます。つまり系統誤差です。くり返してもなくなりません。最初の読みの前に先端を満たすと、なくなります。",
      },
    },

    // ── lab-titration-q011 · mcq · foundation · SL · Reactivity 3.1.8 · 1 mark
    "lab-titration-q011": {
      // EN: <p>A technician makes a sodium hydroxide solution by dissolving a weighed mass of the solid, but then standardises it by titration instead of relying on the mass. Why?</p>
      stem: "<p>技術者が、固体の水酸化ナトリウムの質量をはかって溶かし、水酸化ナトリウム水溶液をつくります。しかし、質量だけを頼りにせず、滴定で標定します。それはなぜですか。</p>",
      options: [
        // EN: Sodium hydroxide is not soluble enough to make a solution of known concentration.
        "水酸化ナトリウムは溶けにくく、濃度がわかっている溶液をつくれないから。",
        // EN: Solid sodium hydroxide absorbs water and carbon dioxide from the air, so the mass weighed is not all NaOH.
        "固体の水酸化ナトリウムは空気中の水と二酸化炭素を吸収するので、はかった質量のすべてが NaOH ではないから。",
        // EN: Sodium hydroxide is such a strong base that it cannot be used in a titration.
        "水酸化ナトリウムは強すぎる塩基なので、滴定には使えないから。",
        // EN: Sodium hydroxide reacts with the water used as the solvent.
        "水酸化ナトリウムは、溶媒の水と反応するから。",
      ],
      hints: [
        // EN: What happens to solid sodium hydroxide that is left in the open air? Is the mass you weigh equal to the mass of NaOH?
        "固体の水酸化ナトリウムを空気中に置いておくと、どうなるでしょうか。はかった質量は NaOH の質量に等しいでしょうか。",
      ],
      // EN: <p>Solid NaOH takes up water vapour and reacts with carbon dioxide, so the weighed mass is partly water and sodium carbonate. The solution is therefore less concentrated than calculated, and its concentration has to be found by titration against a standard solution.</p>
      solution: "<p>固体の NaOH は水蒸気を吸収し、二酸化炭素と反応するので、はかった質量には水と炭酸ナトリウムも含まれます。そのため、溶液は計算した濃度よりうすくなり、濃度は標準溶液に対する滴定で求める必要があります。</p>",
      misconception: {
        // EN (option A): Sodium hydroxide is very soluble in water. The problem is its purity, not its solubility.
        "0": "水酸化ナトリウムは水によく溶けます。問題なのは溶解度ではなく、純度です。",
        // EN (option C): Strong bases are used in titrations all the time: they give the sharp pH change you need.
        "2": "強塩基は、滴定にいつも使われています。必要な鋭い pH 変化が得られるからです。",
        // EN (option D): Sodium hydroxide dissolves and ionizes in water. It does not react with it in a way that changes the amount of OH⁻.
        "3": "水酸化ナトリウムは水に溶けて電離します。OH⁻ の量を変えるような反応を水とはしません。",
      },
    },

    // ── lab-titration-q012 · mcq · exam · AHL · Reactivity 3.1.15 · 1 mark
    "lab-titration-q012": {
      // EN: <p>A pH meter is used when 25.00 cm<sup>3</sup> of ethanoic acid is titrated with 0.100 <span class="unit">mol dm-3</span> sodium hydroxide.</p><div class="table-scroll"><table class="data"><caption>pH readings</caption><thead><tr><th scope="col">Volume of NaOH / cm³</th><th scope="col" class="num">pH</th></tr></thead><tbody><tr><td>0.0</td><td class="num">2.88</td></tr><tr><td>12.5</td><td class="num">4.76</td></tr><tr><td>24.9</td><td class="num">7.16</td></tr><tr><td>25.0</td><td class="num">8.73</td></tr><tr><td>25.1</td><td class="num">10.30</td></tr><tr><td>30.0</td><td class="num">11.96</td></tr></tbody></table></div><p>Which indicator should be used? Methyl orange changes colour at pH 3.1–4.4 and phenolphthalein at pH 8.3–10.0.</p>
      stem: "<p>25.00 cm<sup>3</sup> のエタン酸を、0.100 <span class=\"unit\">mol dm-3</span> の水酸化ナトリウムで滴定するとき、pH メーターを使います。</p><div class=\"table-scroll\"><table class=\"data\"><caption>pH の読み</caption><thead><tr><th scope=\"col\">NaOH の体積 / cm³</th><th scope=\"col\" class=\"num\">pH</th></tr></thead><tbody><tr><td>0.0</td><td class=\"num\">2.88</td></tr><tr><td>12.5</td><td class=\"num\">4.76</td></tr><tr><td>24.9</td><td class=\"num\">7.16</td></tr><tr><td>25.0</td><td class=\"num\">8.73</td></tr><tr><td>25.1</td><td class=\"num\">10.30</td></tr><tr><td>30.0</td><td class=\"num\">11.96</td></tr></tbody></table></div><p>どの指示薬を使うべきですか。メチルオレンジは pH 3.1–4.4 で、フェノールフタレインは pH 8.3–10.0 で色が変わります。</p>",
      options: [
        // EN: Methyl orange, because the pH at the start of the titration is close to its colour-change range.
        "メチルオレンジ。滴定の最初の pH が、その変色域に近いから。",
        // EN: Methyl orange, because the pH at the half-equivalence point is 4.76.
        "メチルオレンジ。半当量点の pH が 4.76 だから。",
        // EN: Neither, because the vertical section of the curve is too short for any indicator.
        "どちらも使えない。曲線の垂直な部分が短すぎて、どの指示薬も使えないから。",
        // EN: Phenolphthalein, because its colour-change range lies on the vertical section of the curve, near the equivalence pH of 8.7.
        "フェノールフタレイン。その変色域が、曲線の垂直な部分にあり、当量点の pH 8.7 に近いから。",
      ],
      hints: [
        // EN: Find the equivalence point (the middle of the vertical section) and its pH. Which indicator changes colour at that pH?
        "当量点（垂直な部分の真ん中）とその pH を求めます。その pH で色が変わる指示薬はどちらでしょうか。",
      ],
      // EN: <p>The vertical section is at 25.0 cm<sup>3</sup>, where the pH rises from about 7 to about 10. The equivalence point is at pH 8.7. Phenolphthalein (8.3–10.0) changes colour on this vertical section, so its end point matches the equivalence point. Methyl orange (3.1–4.4) would change colour in the buffer region, near the beginning of the titration.</p>
      solution: "<p>垂直な部分は 25.0 cm<sup>3</sup> のところにあり、pH が約 7 から約 10 まで上がります。当量点は pH 8.7 です。フェノールフタレイン (8.3–10.0) はこの垂直な部分で色が変わるので、その終点は当量点と一致します。メチルオレンジ (3.1–4.4) は、滴定の初めのほうの緩衝領域で色が変わってしまいます。</p>",
      misconception: {
        // EN (option A): The starting pH is not what matters. The indicator must change colour where the pH changes sharply, at the equivalence point.
        "0": "大切なのは最初の pH ではありません。指示薬は、pH が急に変わるところ、つまり当量点で色が変わらなければなりません。",
        // EN (option B): At half-equivalence the solution is a buffer and the pH is changing slowly. An indicator that changes in this region would give a gradual colour change far too early (within the first 8 cm³ or so of NaOH).
        "1": "半当量点では溶液は緩衝液で、pH はゆっくり変わっています。この領域で色が変わる指示薬は、早すぎるところで（NaOH の最初の約 8 cm³ 以内で）、ゆるやかな色の変化を示してしまいます。",
        // EN (option C): The vertical section, from about pH 7 to about pH 10, is short but it is wide enough to contain the range of phenolphthalein.
        "2": "pH 約 7 から約 10 までの垂直な部分は短いですが、フェノールフタレインの変色域を含むのに十分な幅があります。",
      },
    },

    // ── lab-titration-q013 · short · challenge · AHL · Reactivity 3.1.15 · 3 marks
    "lab-titration-q013": {
      // EN: <p>Ethanoic acid is titrated with sodium hydroxide solution. The equivalence point is at pH 8.7. Distinguish between the equivalence point and the end point of a titration, and explain why methyl orange (colour change at pH 3.1–4.4) is not suitable for this titration.</p>
      stem: "<p>エタン酸を水酸化ナトリウム水溶液で滴定します。当量点は pH 8.7 です。滴定の当量点と終点を区別しなさい (distinguish)。また、この滴定にメチルオレンジ（pH 3.1–4.4 で変色）が適さない理由を説明しなさい (explain)。</p>",
      hints: [
        // EN: One mark for each of the two definitions, and one for the explanation using the pH values.
        "2 つの定義に 1 点ずつ、pH の値を使った説明に 1 点です。",
      ],
      // EN: <p>The equivalence point is where the amounts of acid and base are exactly in the ratio of the equation (here 1 : 1). The end point is where the indicator changes colour. Methyl orange changes colour at pH 3.1–4.4, which is in the buffer region, well before the equivalence point at pH 8.7. The end point would be reached after only a small volume of NaOH, so the titre would be much too small.</p>
      answer: "<p>当量点は、酸と塩基の物質量が反応式の比（ここでは 1 : 1）にちょうどなる点である。終点は、指示薬の色が変わる点である。メチルオレンジは pH 3.1–4.4 で色が変わり、これは緩衝領域にあって、pH 8.7 の当量点よりずっと前である。終点は NaOH を少し加えただけで来てしまうので、滴定値はかなり小さくなりすぎる。</p>",
      markscheme: [
        // EN: Equivalence point: the amount of acid and base are in the exact stoichiometric ratio (n(acid) = n(base) for a 1 : 1 reaction).
        "当量点：酸と塩基の物質量が、化学量論の比にちょうどなる点 (1 : 1 の反応では n(酸) = n(塩基))。",
        // EN: End point: the point where the indicator changes colour (its colour-change range is reached).
        "終点：指示薬の色が変わる点（その変色域に達した点）。",
        // EN: Methyl orange changes at a pH well below the equivalence pH (3.1–4.4 against 8.7), in the buffer region, so the end point is reached long before the equivalence point and the titre is too small. Accept: the pH range of methyl orange is not on the vertical section of the curve.
        "メチルオレンジは、当量点の pH よりずっと低い pH（3.1–4.4 に対して 8.7）の緩衝領域で変色するので、終点は当量点よりずっと前に来て、滴定値は小さくなりすぎる。許容：メチルオレンジの pH の範囲は、曲線の垂直な部分にない。",
      ],
    },

    // ── lab-titration-q014 · numeric · exam · AHL · Reactivity 3.1.13 · 2 marks
    "lab-titration-q014": {
      // EN: <p>A pH curve for 25.00 cm<sup>3</sup> of a weak monoprotic acid HA titrated with NaOH has its equivalence point at 24.0 cm<sup>3</sup>. At 12.0 cm<sup>3</sup> the pH is 4.60. Calculate <i>K</i><sub>a</sub> for the acid.</p>
      stem: "<p>25.00 cm<sup>3</sup> の 1 価の弱酸 HA を NaOH で滴定した pH 曲線で、当量点は 24.0 cm<sup>3</sup> にあります。12.0 cm<sup>3</sup> のとき pH は 4.60 です。この酸の <i>K</i><sub>a</sub> を計算しなさい。</p>",
      hints: [
        // EN: 12.0 cm³ is half of 24.0 cm³: the half-equivalence point.
        "12.0 cm³ は 24.0 cm³ の半分で、半当量点です。",
        // EN: At that point [HA] = [A⁻], so pH = pKa.
        "その点では [HA] = [A⁻] なので、pH = pKa です。",
      ],
      // EN: <div class="worked__math">half-equivalence: 12.0 cm³ = ½ × 24.0 cm³, so pH = p<i>K</i><sub>a</sub> = 4.60</div><div class="worked__math"><i>K</i><sub>a</sub> = 10<sup>−4.60</sup> = 2.5 × 10<sup>−5</sup> mol dm<sup>−3</sup></div><p>Check: at half-equivalence half the HA has been converted to A<sup>−</sup>, so the two are equal and <i>K</i><sub>a</sub> = [H<sup>+</sup>].</p>
      solution: "<div class=\"worked__math\">半当量点：12.0 cm³ = ½ × 24.0 cm³、よって pH = p<i>K</i><sub>a</sub> = 4.60</div><div class=\"worked__math\"><i>K</i><sub>a</sub> = 10<sup>−4.60</sup> = 2.5 × 10<sup>−5</sup> mol dm<sup>−3</sup></div><p>確認：半当量点では HA の半分が A<sup>−</sup> に変わっていて、2 つが等しいので、<i>K</i><sub>a</sub> = [H<sup>+</sup>] です。</p>",
    },

  }
});
