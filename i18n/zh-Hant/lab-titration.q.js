/* lab-titration — zh-Hant question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('zh-Hant', 'lab-titration', {
  questions: {

    // ── lab-titration-q001 · mcq · foundation · SL · Reactivity 3.1.8 · 1 mark
    "lab-titration-q001": {
      // EN: <p>In a titration the initial burette reading is 0.35 cm<sup>3</sup> and the final reading is 25.65 cm<sup>3</sup>. Each reading is uncertain by ±0.05 cm<sup>3</sup>. What is the titre, with its absolute uncertainty?</p>
      stem: "<p>在一次滴定中，滴定管的初讀數是 0.35 cm<sup>3</sup>，末讀數是 25.65 cm<sup>3</sup>。每個讀數的不確定度為 ±0.05 cm<sup>3</sup>。滴定體積（titre）及其絕對不確定度是多少？</p>",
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
        "滴定體積是兩個讀數的差。差的不確定度有甚麼規則？",
      ],
      // EN: <p>Titre = 25.65 − 0.35 = 25.30 cm<sup>3</sup>. The titre is a difference of two readings, so the absolute uncertainties add: 0.05 + 0.05 = 0.10 cm<sup>3</sup>. The titre is 25.30 ± 0.10 cm<sup>3</sup>.</p>
      solution: "<p>滴定體積 = 25.65 − 0.35 = 25.30 cm<sup>3</sup>。滴定體積是兩個讀數的差，所以絕對不確定度要相加：0.05 + 0.05 = 0.10 cm<sup>3</sup>。滴定體積是 25.30 ± 0.10 cm<sup>3</sup>。</p>",
      misconception: {
        // EN (option A): The titre is found from two readings, and each has an uncertainty. For a difference, the absolute uncertainties are added: 0.05 + 0.05.
        "0": "滴定體積由兩個讀數求得，而每個讀數都有不確定度。求差時，要把絕對不確定度相加：0.05 + 0.05。",
        // EN (option C): The titre is final − initial, not the sum of the two readings.
        "2": "滴定體積是末讀數 − 初讀數，不是兩個讀數之和。",
        // EN (option D): Subtracting does not cancel the uncertainties. Each reading is uncertain, so the difference is uncertain too.
        "3": "相減並不會使不確定度抵消。每個讀數都不確定，所以它們的差也不確定。",
      },
    },

    // ── lab-titration-q002 · mcq · foundation · SL · Reactivity 3.1.8 · 1 mark
    "lab-titration-q002": {
      // EN: <p>A student titrates 25.00 cm<sup>3</sup> samples of hydrochloric acid with sodium hydroxide from a burette. Which preparation would make the calculated concentration of the acid <strong>too high</strong>?</p>
      stem: "<p>一名學生以滴定管中的氫氧化鈉滴定 25.00 cm<sup>3</sup> 的氫氯酸樣本。以下哪一種準備方法會令算出的酸濃度<strong>偏高</strong>？</p>",
      options: [
        // EN: Rinsing the conical flask with distilled water and leaving it wet.
        "用蒸餾水沖洗錐形瓶，並讓它保持濕潤。",
        // EN: Rinsing the pipette with distilled water only, then filling it with the acid.
        "只用蒸餾水沖洗移液管，然後用它量取酸。",
        // EN: Rinsing the burette with a little of the sodium hydroxide solution before filling it.
        "在注入氫氧化鈉溶液之前，先用少量氫氧化鈉溶液沖洗滴定管。",
        // EN: Rinsing the burette with distilled water only, then filling it with the sodium hydroxide solution.
        "只用蒸餾水沖洗滴定管，然後注入氫氧化鈉溶液。",
      ],
      hints: [
        // EN: Which preparation changes the amount of acid or the concentration of the titrant? Decide which way each one moves the titre.
        "哪一種準備方法會改變酸的量或滴定劑的濃度？判斷每一種會把滴定體積推向哪個方向。",
      ],
      // EN: <p>Water left in the burette dilutes the sodium hydroxide, so more volume is needed to supply the same moles of OH<sup>−</sup>. The titre is too large, and since <i>c</i>(acid) = <i>c</i>(NaOH) × titre ÷ 25.00, the calculated concentration of the acid is too high. The burette and the pipette are rinsed with the solution they will hold; the conical flask is rinsed with water only.</p>
      solution: "<p>滴定管內殘留的水會稀釋氫氧化鈉，所以需要更大的體積才能提供相同摩爾數的 OH<sup>−</sup>。滴定體積偏大，而因為 <i>c</i>(酸) = <i>c</i>(NaOH) × 滴定體積 ÷ 25.00，算出的酸濃度偏高。滴定管和移液管要用它們將盛載的溶液沖洗；錐形瓶則只用水沖洗。</p>",
      misconception: {
        // EN (option A): A wet flask does not change the amount (in mol) of acid that is put into it, so the titre is unchanged.
        "0": "濕潤的錐形瓶不會改變放入其中的酸的量（以 mol 計），所以滴定體積不變。",
        // EN (option B): Water left in the pipette dilutes the acid, so fewer moles are delivered, the titre is too small, and the calculated concentration is too low.
        "1": "移液管內殘留的水會稀釋酸，所以放出的摩爾數較少，滴定體積偏小，算出的濃度偏低。",
        // EN (option C): This is the correct way to prepare the burette. It does not affect the result.
        "2": "這是準備滴定管的正確方法。它不會影響結果。",
      },
    },

    // ── lab-titration-q003 · numeric · exam · SL · Reactivity 3.1.8 · 2 marks
    "lab-titration-q003": {
      // EN: <p>A student titrates 25.00 cm<sup>3</sup> of an acid with sodium hydroxide solution. Concordant titres are within 0.10 cm<sup>3</sup> of each other.</p><div class="table-scroll"><table class="data"><caption>Titres</caption><thead><tr><th scope="col">Titration</th><th scope="col" class="num">Titre / cm³</th></tr></thead><tbody><tr><td>rough</td><td class="num">24.80</td></tr><tr><td>1</td><td class="num">23.95</td></tr><tr><td>2</td><td class="num">23.60</td></tr><tr><td>3</td><td class="num">23.70</td></tr><tr><td>4</td><td class="num">23.65</td></tr></tbody></table></div><p>Calculate the mean titre, in cm<sup>3</sup>, that should be used in the calculation.</p>
      stem: "<p>一名學生以氫氧化鈉溶液滴定 25.00 cm<sup>3</sup> 的酸。相符的滴定體積彼此相差在 0.10 cm<sup>3</sup> 以內。</p><div class=\"table-scroll\"><table class=\"data\"><caption>滴定體積</caption><thead><tr><th scope=\"col\">滴定</th><th scope=\"col\" class=\"num\">滴定體積 / cm³</th></tr></thead><tbody><tr><td>粗略</td><td class=\"num\">24.80</td></tr><tr><td>1</td><td class=\"num\">23.95</td></tr><tr><td>2</td><td class=\"num\">23.60</td></tr><tr><td>3</td><td class=\"num\">23.70</td></tr><tr><td>4</td><td class=\"num\">23.65</td></tr></tbody></table></div><p>計算在計算中應使用的平均滴定體積，以 cm<sup>3</sup> 表示。</p>",
      hints: [
        // EN: Ignore the rough titre. Then pick the accurate titres that agree within 0.10 cm³.
        "忽略粗略滴定體積。然後選出相差在 0.10 cm³ 以內的準確滴定體積。",
      ],
      // EN: <p>The rough titre is only a guide. Titre 1 (23.95) is 0.25 cm<sup>3</sup> or more from the others, so it is not concordant. Titres 2, 3 and 4 lie within 0.10 cm<sup>3</sup> of each other.</p><div class="worked__math">mean = (23.60 + 23.70 + 23.65) ÷ 3 = 23.65 cm³</div>
      solution: "<p>粗略滴定體積只是參考。滴定 1（23.95）與其他相差 0.25 cm<sup>3</sup> 或以上，所以不相符。滴定 2、3 和 4 彼此相差在 0.10 cm<sup>3</sup> 以內。</p><div class=\"worked__math\">平均值 = (23.60 + 23.70 + 23.65) ÷ 3 = 23.65 cm³</div>",
    },

    // ── lab-titration-q004 · short · exam · SL · Reactivity 3.1.8 · 2 marks
    "lab-titration-q004": {
      // EN: <p>Describe two procedures a student should follow <strong>near the end point</strong> of an accurate titration so that the titre is as precise as possible.</p>
      stem: "<p>描述學生在準確滴定的<strong>終點附近</strong>應遵循的兩個步驟，使滴定體積盡可能精密。</p>",
      hints: [
        // EN: One mark is for how the titrant is added. The other is for any other good practice that helps you see or collect the end point.
        "一分是關於如何加入滴定劑。另一分是關於任何其他有助於看見或收集終點的良好做法。",
      ],
      // EN: <p>Add the titrant drop by drop near the end point (after a rough titration has shown where it is), swirling the flask all the time. Rinse the inside wall of the flask with distilled water so that no drops are left out of the solution. A white tile under the flask makes the first permanent colour change easier to see.</p>
      answer: "<p>在終點附近逐滴加入滴定劑（在粗略滴定顯示終點位置之後），並不斷搖動錐形瓶。用蒸餾水沖洗錐形瓶內壁，使沒有液滴留在溶液之外。在錐形瓶下放一塊白瓷磚，令第一次持久的顏色變化更容易看見。</p>",
      markscheme: [
        // EN: Add the titrant drop by drop (slowly) near the end point, swirling. Accept: use a rough titration first so that you know when to slow down.
        "在終點附近逐滴（緩慢地）加入滴定劑，並搖動。接受：先做粗略滴定，以便知道何時要放慢速度。",
        // EN: Any one of: wash down the wall of the flask with distilled water; place the flask on a white tile; read the burette at eye level; stop at the first colour that lasts about 30 s. Do not accept: “be careful” or “use more accurate equipment”.
        "以下任何一項：用蒸餾水沖洗錐形瓶壁；把錐形瓶放在白瓷磚上；視線與液面齊平讀取滴定管；在出現維持約 30 s 的第一種顏色時停止。不接受：「小心一點」或「使用更準確的儀器」。",
      ],
    },

    // ── lab-titration-q005 · multi · foundation · SL · Reactivity 3.1.8 · 1 mark
    "lab-titration-q005": {
      // EN: <p>A student repeats a titration of the same acid three times. Which of these are <strong>controlled</strong> variables? Select all that apply.</p>
      stem: "<p>一名學生用同一種酸重複滴定三次。以下哪些是<strong>控制</strong>變量？選出所有適用的答案。</p>",
      options: [
        // EN: The volume of acid pipetted into each flask.
        "放入每個錐形瓶的酸的體積。",
        // EN: The titre.
        "滴定體積。",
        // EN: The concentration of the sodium hydroxide in the burette.
        "滴定管中氫氧化鈉的濃度。",
        // EN: The indicator used and the number of drops added.
        "所用的指示劑和加入的滴數。",
      ],
      hints: [
        // EN: A controlled variable is one the student deliberately keeps the same in every titration.
        "控制變量是學生刻意在每次滴定中保持不變的變量。",
      ],
      // EN: <p>The volume of acid (25.00 cm<sup>3</sup> by pipette), the concentration of the sodium hydroxide, and the indicator with the same number of drops are all kept the same. The titre is what is measured.</p>
      solution: "<p>酸的體積（用移液管量取 25.00 cm<sup>3</sup>）、氫氧化鈉的濃度，以及指示劑和相同的滴數，全部都保持不變。滴定體積是被量度的量。</p>",
      misconception: {
        // EN (option B): The titre is what is measured (the dependent variable). It is the result of the titration, not something that is kept the same.
        "1": "滴定體積是被量度的量（因變量）。它是滴定的結果，不是保持不變的量。",
      },
    },

    // ── lab-titration-q006 · mcq · foundation · SL · Reactivity 3.1.8 · 1 mark
    "lab-titration-q006": {
      // EN: <p>Sodium hydroxide solution is added from a burette to hydrochloric acid in a flask. Phenolphthalein is the indicator. Which observation marks the end point?</p>
      stem: "<p>把氫氧化鈉溶液從滴定管加入錐形瓶內的氫氯酸中。指示劑是酚酞。哪一個觀察結果標示終點？</p>",
      options: [
        // EN: The solution changes from colourless to pale pink, and the pink lasts for 30 s after swirling.
        "溶液由無色變成淡粉紅色，而且搖動後粉紅色維持 30 s。",
        // EN: The solution changes from pink to colourless.
        "溶液由粉紅色變成無色。",
        // EN: The solution changes from red to yellow.
        "溶液由紅色變成黃色。",
        // EN: A pink colour appears where the drops enter, but it disappears when the flask is swirled.
        "液滴進入的地方出現粉紅色，但搖動錐形瓶後便消失。",
      ],
      hints: [
        // EN: Phenolphthalein is colourless in acid and pink in alkali. Which way is the pH moving here?
        "酚酞在酸中無色，在鹼中呈粉紅色。這裏的 pH 向哪個方向移動？",
      ],
      // EN: <p>In acid the flask is colourless. When the acid has just been neutralized, one more drop of base makes the solution slightly alkaline and the indicator turns pale pink. The end point is the first pale pink that lasts (about 30 s).</p>
      solution: "<p>在酸中，錐形瓶內是無色的。酸剛被中和時，再多加一滴鹼就令溶液略呈鹼性，指示劑變成淡粉紅色。終點就是第一次持久（約 30 s）的淡粉紅色。</p>",
      misconception: {
        // EN (option B): Phenolphthalein is colourless in acid and pink in alkali. This colour change would be seen if acid were added to alkali.
        "1": "酚酞在酸中無色，在鹼中呈粉紅色。如果是把酸加入鹼中，就會看到這種顏色變化。",
        // EN (option C): Red to yellow is the change for methyl orange, not phenolphthalein.
        "2": "由紅色變成黃色是甲基橙的變化，不是酚酞。",
        // EN (option D): This shows that the end point is near but not reached: the base is still being used up. The end point is the first colour that lasts.
        "3": "這表示終點已經接近但仍未到達：鹼仍在被消耗。終點是第一次持久的顏色。",
      },
    },

    // ── lab-titration-q007 · numeric · challenge · SL · Reactivity 3.1.8 · 3 marks
    "lab-titration-q007": {
      // EN: <p>A student dilutes 10.00 cm<sup>3</sup> of vinegar to 100.0 cm<sup>3</sup> in a volumetric flask. A 25.00 cm<sup>3</sup> portion of the diluted vinegar needs a mean titre of 20.40 cm<sup>3</sup> of 0.1000 <span class="unit">mol dm-3</span> NaOH. The only acid that reacts is ethanoic acid, <span class="chem">CH3COOH</span>. Calculate the concentration of ethanoic acid in the undiluted vinegar.</p>
      stem: "<p>一名學生在容量瓶中把 10.00 cm<sup>3</sup> 食用醋稀釋至 100.0 cm<sup>3</sup>。取 25.00 cm<sup>3</sup> 稀釋後的食用醋，需要 0.1000 <span class=\"unit\">mol dm-3</span> NaOH 的平均滴定體積為 20.40 cm<sup>3</sup>。唯一發生反應的酸是乙酸 <span class=\"chem\">CH3COOH</span>。計算未稀釋食用醋中乙酸的濃度。</p>",
      hints: [
        // EN: First find the concentration of the diluted vinegar from the titration (1 : 1 reaction).
        "先由滴定求出稀釋後食用醋的濃度（1 : 1 的反應）。",
        // EN: Then multiply by the dilution factor, 100.0 ÷ 10.00.
        "然後乘以稀釋倍數 100.0 ÷ 10.00。",
      ],
      // EN: <div class="worked__math"><i>n</i>(NaOH) = 0.1000 × 20.40 ÷ 1000 = 2.040 × 10<sup>−3</sup> mol = <i>n</i>(CH<sub>3</sub>COOH)</div><div class="worked__math"><i>c</i>(diluted) = 2.040 × 10<sup>−3</sup> ÷ 0.02500 = 0.0816 mol dm<sup>−3</sup></div><div class="worked__math"><i>c</i>(vinegar) = 0.0816 × 100.0 ÷ 10.00 = 0.816 mol dm<sup>−3</sup></div><p>Forgetting the dilution factor gives 0.0816, which is ten times too small.</p>
      solution: "<div class=\"worked__math\"><i>n</i>(NaOH) = 0.1000 × 20.40 ÷ 1000 = 2.040 × 10<sup>−3</sup> mol = <i>n</i>(CH<sub>3</sub>COOH)</div><div class=\"worked__math\"><i>c</i>(稀釋後) = 2.040 × 10<sup>−3</sup> ÷ 0.02500 = 0.0816 mol dm<sup>−3</sup></div><div class=\"worked__math\"><i>c</i>(食用醋) = 0.0816 × 100.0 ÷ 10.00 = 0.816 mol dm<sup>−3</sup></div><p>如果忘記稀釋倍數，就會得出 0.0816，小了十倍。</p>",
    },

    // ── lab-titration-q008 · numeric · exam · SL · Reactivity 3.1.8 · 2 marks
    "lab-titration-q008": {
      // EN: <p>In a titration the mean titre is 24.80 cm<sup>3</sup>. Each burette reading has an uncertainty of ±0.05 cm<sup>3</sup>. The 25.00 cm<sup>3</sup> pipette has an uncertainty of ±0.06 cm<sup>3</sup>. The concentration of the standard solution is taken as exact. Calculate the percentage uncertainty in the calculated concentration of the unknown solution.</p>
      stem: "<p>在一次滴定中，平均滴定體積是 24.80 cm<sup>3</sup>。每個滴定管讀數的不確定度為 ±0.05 cm<sup>3</sup>。25.00 cm<sup>3</sup> 移液管的不確定度為 ±0.06 cm<sup>3</sup>。標準溶液的濃度視為準確無誤。計算未知溶液算出濃度的百分不確定度。</p>",
      hints: [
        // EN: The titre is a difference of two readings, so its absolute uncertainty is 0.10 cm³.
        "滴定體積是兩個讀數的差，所以它的絕對不確定度是 0.10 cm³。",
        // EN: The concentration comes from a quotient, so add the percentage uncertainties of the titre and the pipette.
        "濃度由商求得，所以要把滴定體積和移液管的百分不確定度相加。",
      ],
      // EN: <div class="worked__math">titre: 0.10 ÷ 24.80 × 100 = 0.403 %</div><div class="worked__math">pipette: 0.06 ÷ 25.00 × 100 = 0.240 %</div><div class="worked__math">total = 0.403 + 0.240 = 0.643 %</div><p>About <strong>0.64 %</strong>. A common error is to use 0.05 for the titre, which forgets that two readings were taken.</p>
      solution: "<div class=\"worked__math\">滴定體積：0.10 ÷ 24.80 × 100 = 0.403 %</div><div class=\"worked__math\">移液管：0.06 ÷ 25.00 × 100 = 0.240 %</div><div class=\"worked__math\">總和 = 0.403 + 0.240 = 0.643 %</div><p>約 <strong>0.64 %</strong>。常見的錯誤是對滴定體積使用 0.05，這忘記了已經讀取兩個讀數。</p>",
    },

    // ── lab-titration-q009 · numeric · foundation · SL · Reactivity 3.1.8 · 1 mark
    "lab-titration-q009": {
      // EN: <p>A student finds the concentration of a standard solution of hydrochloric acid as 0.0987 <span class="unit">mol dm-3</span>. The value on the bottle is 0.1000 <span class="unit">mol dm-3</span>. Calculate the percentage error.</p>
      stem: "<p>一名學生求得氫氯酸標準溶液的濃度為 0.0987 <span class=\"unit\">mol dm-3</span>。瓶上標示的數值是 0.1000 <span class=\"unit\">mol dm-3</span>。計算百分誤差。</p>",
      hints: [
        // EN: Percentage error = |experimental − accepted| ÷ accepted × 100.
        "百分誤差 = |實驗值 − 公認值| ÷ 公認值 × 100。",
      ],
      // EN: <div class="worked__math">% error = (0.1000 − 0.0987) ÷ 0.1000 × 100 = 1.3 %</div><p>For a titre of about 25 cm³ and a 25.00 cm³ pipette, the percentage uncertainty is about 0.6 %. A percentage error larger than this cannot be explained by reading the burette alone: look for a systematic error.</p>
      solution: "<div class=\"worked__math\">百分誤差 = (0.1000 − 0.0987) ÷ 0.1000 × 100 = 1.3 %</div><p>如果滴定體積約為 25 cm³，並使用 25.00 cm³ 移液管，百分不確定度約為 0.6 %。比這更大的百分誤差，不能單靠讀取滴定管來解釋：要找出系統誤差。</p>",
    },

    // ── lab-titration-q010 · mcq · exam · SL · Reactivity 3.1.8 · 1 mark
    "lab-titration-q010": {
      // EN: <p>A student titrates hydrochloric acid in the flask with sodium hydroxide from a burette. At the start, an air bubble is trapped in the burette tip. It leaves during the titration. What is the effect on the calculated concentration of the acid?</p>
      stem: "<p>一名學生以滴定管中的氫氧化鈉滴定錐形瓶內的氫氯酸。開始時，滴定管尖有一個氣泡。氣泡在滴定期間排出。這對算出的酸濃度有甚麼影響？</p>",
      options: [
        // EN: The titre is too small, so the concentration is too low.
        "滴定體積偏小，所以濃度偏低。",
        // EN: There is no effect, because the burette readings are still correct.
        "沒有影響，因為滴定管讀數仍然正確。",
        // EN: The titre is too large, so the concentration is too high.
        "滴定體積偏大，所以濃度偏高。",
        // EN: It is a random error, so repeating the titration will remove it.
        "這是隨機誤差，所以重複滴定就可以消除它。",
      ],
      hints: [
        // EN: When the bubble leaves, the liquid level drops. Does all of that volume go into the flask as solution?
        "氣泡排出時，液面會下降。這些體積是否全部都以溶液的形式進入錐形瓶？",
      ],
      // EN: <p>When the bubble is expelled, liquid moves down to take its place, so the level falls by more than the volume of liquid that went into the flask. The titre read from the scale is too large. Because <i>c</i>(acid) is proportional to the titre, the calculated concentration is too high. This is a systematic error, removed by filling the tip before the first reading.</p>
      solution: "<p>氣泡被排出時，液體向下移動以填補它的位置，所以液面下降的幅度大於進入錐形瓶的液體體積。由刻度讀出的滴定體積偏大。因為 <i>c</i>(酸) 與滴定體積成正比，算出的濃度偏高。這是系統誤差，在第一次讀數前先充滿管尖便可消除。</p>",
      misconception: {
        // EN (option A): The level in the burette falls by the volume of air that leaves as well as by the volume of liquid delivered, so the titre is too large, not too small.
        "0": "滴定管內液面下降的幅度，等於放出的液體體積加上排出的空氣體積，所以滴定體積偏大，而不是偏小。",
        // EN (option B): The readings are correct, but not all of the volume that the scale shows has been delivered as solution into the flask.
        "1": "讀數是正確的，但刻度顯示的體積並非全部都以溶液的形式放進錐形瓶。",
        // EN (option D): A bubble that is there every time gives the same error each time: it is systematic. Repeating does not remove it; filling the tip before the first reading does.
        "3": "每次都存在的氣泡會每次造成相同的誤差：這是系統誤差。重複實驗不能消除它；在第一次讀數前先充滿管尖才可以。",
      },
    },

    // ── lab-titration-q011 · mcq · foundation · SL · Reactivity 3.1.8 · 1 mark
    "lab-titration-q011": {
      // EN: <p>A technician makes a sodium hydroxide solution by dissolving a weighed mass of the solid, but then standardises it by titration instead of relying on the mass. Why?</p>
      stem: "<p>一名技術員稱取一定質量的固體溶解，配製氫氧化鈉溶液，但之後並不依靠質量，而是用滴定來標定它。為甚麼？</p>",
      options: [
        // EN: Sodium hydroxide is not soluble enough to make a solution of known concentration.
        "氫氧化鈉的溶解度不足以配製濃度已知的溶液。",
        // EN: Solid sodium hydroxide absorbs water and carbon dioxide from the air, so the mass weighed is not all NaOH.
        "固體氫氧化鈉會從空氣吸收水分和二氧化碳，所以稱得的質量並不全是 NaOH。",
        // EN: Sodium hydroxide is such a strong base that it cannot be used in a titration.
        "氫氧化鈉是很強的鹼，不能用於滴定。",
        // EN: Sodium hydroxide reacts with the water used as the solvent.
        "氫氧化鈉會與用作溶劑的水反應。",
      ],
      hints: [
        // EN: What happens to solid sodium hydroxide that is left in the open air? Is the mass you weigh equal to the mass of NaOH?
        "放在空氣中的固體氫氧化鈉會怎樣？你稱得的質量等於 NaOH 的質量嗎？",
      ],
      // EN: <p>Solid NaOH takes up water vapour and reacts with carbon dioxide, so the weighed mass is partly water and sodium carbonate. The solution is therefore less concentrated than calculated, and its concentration has to be found by titration against a standard solution.</p>
      solution: "<p>固體 NaOH 會吸收水蒸氣，並與二氧化碳反應，所以稱得的質量有一部分是水和碳酸鈉。因此溶液的濃度低於計算所得，必須以標準溶液滴定來求出它的濃度。</p>",
      misconception: {
        // EN (option A): Sodium hydroxide is very soluble in water. The problem is its purity, not its solubility.
        "0": "氫氧化鈉極易溶於水。問題在於它的純度，而不是溶解度。",
        // EN (option C): Strong bases are used in titrations all the time: they give the sharp pH change you need.
        "2": "強鹼經常用於滴定：它們給出你所需要的急劇 pH 變化。",
        // EN (option D): Sodium hydroxide dissolves and ionizes in water. It does not react with it in a way that changes the amount of OH⁻.
        "3": "氫氧化鈉在水中溶解並電離。它不會以改變 OH⁻ 量的方式與水反應。",
      },
    },

    // ── lab-titration-q012 · mcq · exam · AHL · Reactivity 3.1.15 · 1 mark
    "lab-titration-q012": {
      // EN: <p>A pH meter is used when 25.00 cm<sup>3</sup> of ethanoic acid is titrated with 0.100 <span class="unit">mol dm-3</span> sodium hydroxide.</p><div class="table-scroll"><table class="data"><caption>pH readings</caption><thead><tr><th scope="col">Volume of NaOH / cm³</th><th scope="col" class="num">pH</th></tr></thead><tbody><tr><td>0.0</td><td class="num">2.88</td></tr><tr><td>12.5</td><td class="num">4.76</td></tr><tr><td>24.9</td><td class="num">7.16</td></tr><tr><td>25.0</td><td class="num">8.73</td></tr><tr><td>25.1</td><td class="num">10.30</td></tr><tr><td>30.0</td><td class="num">11.96</td></tr></tbody></table></div><p>Which indicator should be used? Methyl orange changes colour at pH 3.1–4.4 and phenolphthalein at pH 8.3–10.0.</p>
      stem: "<p>以 0.100 <span class=\"unit\">mol dm-3</span> 氫氧化鈉滴定 25.00 cm<sup>3</sup> 乙酸時，使用了 pH 計。</p><div class=\"table-scroll\"><table class=\"data\"><caption>pH 讀數</caption><thead><tr><th scope=\"col\">NaOH 的體積 / cm³</th><th scope=\"col\" class=\"num\">pH</th></tr></thead><tbody><tr><td>0.0</td><td class=\"num\">2.88</td></tr><tr><td>12.5</td><td class=\"num\">4.76</td></tr><tr><td>24.9</td><td class=\"num\">7.16</td></tr><tr><td>25.0</td><td class=\"num\">8.73</td></tr><tr><td>25.1</td><td class=\"num\">10.30</td></tr><tr><td>30.0</td><td class=\"num\">11.96</td></tr></tbody></table></div><p>應該使用哪一種指示劑？甲基橙在 pH 3.1–4.4 變色，酚酞在 pH 8.3–10.0 變色。</p>",
      options: [
        // EN: Methyl orange, because the pH at the start of the titration is close to its colour-change range.
        "甲基橙，因為滴定開始時的 pH 接近它的變色範圍。",
        // EN: Methyl orange, because the pH at the half-equivalence point is 4.76.
        "甲基橙，因為半當量點的 pH 是 4.76。",
        // EN: Neither, because the vertical section of the curve is too short for any indicator.
        "兩者都不是，因為曲線的垂直部分太短，沒有任何指示劑適用。",
        // EN: Phenolphthalein, because its colour-change range lies on the vertical section of the curve, near the equivalence pH of 8.7.
        "酚酞，因為它的變色範圍位於曲線的垂直部分，接近當量點的 pH 8.7。",
      ],
      hints: [
        // EN: Find the equivalence point (the middle of the vertical section) and its pH. Which indicator changes colour at that pH?
        "找出當量點（垂直部分的中間）及其 pH。哪一種指示劑在這個 pH 變色？",
      ],
      // EN: <p>The vertical section is at 25.0 cm<sup>3</sup>, where the pH rises from about 7 to about 10. The equivalence point is at pH 8.7. Phenolphthalein (8.3–10.0) changes colour on this vertical section, so its end point matches the equivalence point. Methyl orange (3.1–4.4) would change colour in the buffer region, near the beginning of the titration.</p>
      solution: "<p>垂直部分在 25.0 cm<sup>3</sup>，pH 由約 7 升至約 10。當量點的 pH 是 8.7。酚酞（8.3–10.0）在這個垂直部分變色，所以它的終點與當量點吻合。甲基橙（3.1–4.4）會在緩衝區變色，接近滴定開始的位置。</p>",
      misconception: {
        // EN (option A): The starting pH is not what matters. The indicator must change colour where the pH changes sharply, at the equivalence point.
        "0": "重要的不是起始 pH。指示劑必須在 pH 急劇改變的位置，即當量點，變色。",
        // EN (option B): At half-equivalence the solution is a buffer and the pH is changing slowly. An indicator that changes in this region would give a gradual colour change far too early (within the first 8 cm³ or so of NaOH).
        "1": "在半當量點，溶液是緩衝溶液，pH 變化緩慢。在這個區域變色的指示劑，會給出逐漸變化而且早得多的顏色變化（在加入最初約 8 cm³ NaOH 之內）。",
        // EN (option C): The vertical section, from about pH 7 to about pH 10, is short but it is wide enough to contain the range of phenolphthalein.
        "2": "垂直部分由約 pH 7 至約 pH 10，雖然短，但足以容納酚酞的範圍。",
      },
    },

    // ── lab-titration-q013 · short · challenge · AHL · Reactivity 3.1.15 · 3 marks
    "lab-titration-q013": {
      // EN: <p>Ethanoic acid is titrated with sodium hydroxide solution. The equivalence point is at pH 8.7. Distinguish between the equivalence point and the end point of a titration, and explain why methyl orange (colour change at pH 3.1–4.4) is not suitable for this titration.</p>
      stem: "<p>以氫氧化鈉溶液滴定乙酸。當量點的 pH 是 8.7。區分滴定的當量點和終點，並解釋為甚麼甲基橙（在 pH 3.1–4.4 變色）不適合這個滴定。</p>",
      hints: [
        // EN: One mark for each of the two definitions, and one for the explanation using the pH values.
        "兩個定義各佔一分，利用 pH 數值作出的解釋佔一分。",
      ],
      // EN: <p>The equivalence point is where the amounts of acid and base are exactly in the ratio of the equation (here 1 : 1). The end point is where the indicator changes colour. Methyl orange changes colour at pH 3.1–4.4, which is in the buffer region, well before the equivalence point at pH 8.7. The end point would be reached after only a small volume of NaOH, so the titre would be much too small.</p>
      answer: "<p>當量點是酸和鹼的量恰好符合方程式所示比例（這裏是 1 : 1）的一點。終點是指示劑變色的一點。甲基橙在 pH 3.1–4.4 變色，這位於緩衝區，遠早於 pH 8.7 的當量點。只加入少量 NaOH 就會到達終點，所以滴定體積會偏小很多。</p>",
      markscheme: [
        // EN: Equivalence point: the amount of acid and base are in the exact stoichiometric ratio (n(acid) = n(base) for a 1 : 1 reaction).
        "當量點：酸和鹼的量恰好符合化學計量比（在 1 : 1 的反應中 n(酸) = n(鹼)）。",
        // EN: End point: the point where the indicator changes colour (its colour-change range is reached).
        "終點：指示劑變色的一點（到達其變色範圍）。",
        // EN: Methyl orange changes at a pH well below the equivalence pH (3.1–4.4 against 8.7), in the buffer region, so the end point is reached long before the equivalence point and the titre is too small. Accept: the pH range of methyl orange is not on the vertical section of the curve.
        "甲基橙變色時的 pH 遠低於當量點的 pH（3.1–4.4 對 8.7），位於緩衝區，所以終點遠早於當量點出現，滴定體積偏小。接受：甲基橙的 pH 範圍不在曲線的垂直部分。",
      ],
    },

    // ── lab-titration-q014 · numeric · exam · AHL · Reactivity 3.1.13 · 2 marks
    "lab-titration-q014": {
      // EN: <p>A pH curve for 25.00 cm<sup>3</sup> of a weak monoprotic acid HA titrated with NaOH has its equivalence point at 24.0 cm<sup>3</sup>. At 12.0 cm<sup>3</sup> the pH is 4.60. Calculate <i>K</i><sub>a</sub> for the acid.</p>
      stem: "<p>以 NaOH 滴定 25.00 cm<sup>3</sup> 一元弱酸 HA，其 pH 曲線的當量點在 24.0 cm<sup>3</sup>。在 12.0 cm<sup>3</sup> 時，pH 是 4.60。計算這種酸的 <i>K</i><sub>a</sub>。</p>",
      hints: [
        // EN: 12.0 cm³ is half of 24.0 cm³: the half-equivalence point.
        "12.0 cm³ 是 24.0 cm³ 的一半：即半當量點。",
        // EN: At that point [HA] = [A⁻], so pH = pKa.
        "在該點 [HA] = [A⁻]，所以 pH = pKa。",
      ],
      // EN: <div class="worked__math">half-equivalence: 12.0 cm³ = ½ × 24.0 cm³, so pH = p<i>K</i><sub>a</sub> = 4.60</div><div class="worked__math"><i>K</i><sub>a</sub> = 10<sup>−4.60</sup> = 2.5 × 10<sup>−5</sup> mol dm<sup>−3</sup></div><p>Check: at half-equivalence half the HA has been converted to A<sup>−</sup>, so the two are equal and <i>K</i><sub>a</sub> = [H<sup>+</sup>].</p>
      solution: "<div class=\"worked__math\">半當量點：12.0 cm³ = ½ × 24.0 cm³，所以 pH = p<i>K</i><sub>a</sub> = 4.60</div><div class=\"worked__math\"><i>K</i><sub>a</sub> = 10<sup>−4.60</sup> = 2.5 × 10<sup>−5</sup> mol dm<sup>−3</sup></div><p>檢驗：在半當量點，一半的 HA 已轉化為 A<sup>−</sup>，所以兩者相等，<i>K</i><sub>a</sub> = [H<sup>+</sup>]。</p>",
    },

  }
});
