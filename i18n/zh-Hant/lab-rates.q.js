/* lab-rates — zh-Hant question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('zh-Hant', 'lab-rates', {
  questions: {

    // ── lab-rates-q001 · mcq · foundation · SL · Reactivity 2.2.1 · 1 mark
    "lab-rates-q001": {
      // EN: <p>A student follows the reaction of marble chips with hydrochloric acid with a gas syringe and plots the volume of gas against time. The curve is steep at first and then flattens. Which method gives the rate of reaction at 60 s?</p>
      stem: "<p>一名學生用氣體注射器追蹤大理石碎塊與氫氯酸的反應，並繪畫氣體體積對時間的圖。曲線起初很陡，然後變得平坦。哪一種方法可以求出 60 s 時的反應速率？</p>",
      options: [
        // EN: Divide the final volume of gas by the total time taken.
        "把氣體的最終體積除以所需的總時間。",
        // EN: Draw a tangent to the curve at 60 s and find its gradient.
        "在 60 s 處畫曲線的切線，並求它的斜率。",
        // EN: Divide the volume at 60 s by 60 s.
        "把 60 s 時的體積除以 60 s。",
        // EN: Find the area under the curve between 0 and 60 s.
        "求 0 至 60 s 之間曲線下的面積。",
      ],
      hints: [
        // EN: The rate is the change in volume per unit time. Which line on a curve has the same gradient as the curve at one point?
        "速率是單位時間內體積的變化。曲線上哪一條線在某一點的斜率與曲線相同？",
      ],
      // EN: <p>The rate at an instant is the gradient of the tangent to the curve at that time. Dividing a volume by a time gives an average rate over an interval, not the rate at a particular time.</p>
      solution: "<p>某一時刻的速率，就是曲線在該時刻的切線的斜率。把體積除以時間，得到的是某段時間內的平均速率，而不是某一特定時刻的速率。</p>",
      misconception: {
        // EN (option A): That gives the average rate over the whole reaction. The rate changes during the reaction, so it is not the rate at 60 s.
        "0": "這樣得出的是整個反應的平均速率。反應進行時速率會改變，所以它不是 60 s 時的速率。",
        // EN (option C): That is the average rate over the first 60 s. Because the reaction slows down, it is larger than the rate at 60 s.
        "2": "這是首 60 s 的平均速率。由於反應逐漸減慢，它比 60 s 時的速率大。",
        // EN (option D): The area under a volume–time graph has no meaning as a rate. The rate is the gradient.
        "3": "體積對時間圖下的面積並不代表速率。速率是斜率。",
      },
    },

    // ── lab-rates-q002 · multi · foundation · SL · Reactivity 2.2.3 · 1 mark
    "lab-rates-q002": {
      // EN: <p>A student uses the “disappearing cross” method to investigate the effect of <strong>temperature</strong> on the rate of the reaction between sodium thiosulfate solution and hydrochloric acid. Which of these must be kept constant? Select all that apply.</p>
      stem: "<p>一名學生用「消失十字」法探究<strong>溫度</strong>對硫代硫酸鈉溶液與氫氯酸反應速率的影響。下列哪些必須保持不變？選出所有適用的答案。</p>",
      options: [
        // EN: The volume and concentration of the sodium thiosulfate solution.
        "硫代硫酸鈉溶液的體積和濃度。",
        // EN: The volume and concentration of the hydrochloric acid added.
        "所加入氫氯酸的體積和濃度。",
        // EN: The temperature of the mixture.
        "混合物的溫度。",
        // EN: The same cross, the same flask and the same person judging the end point.
        "相同的十字、相同的燒瓶，以及由同一個人判斷終點。",
      ],
      hints: [
        // EN: Only the independent variable is changed. Everything else that could affect the time is a controlled variable.
        "只有自變量會被改變。其他所有可能影響時間的因素，都是控制變量。",
      ],
      // EN: <p>The temperature is changed on purpose. The amounts and concentrations of both solutions, and the cross, flask and observer, must stay the same so that any change in the time is due to the temperature alone.</p>
      solution: "<p>溫度是刻意改變的。兩種溶液的用量和濃度，以及十字、燒瓶和觀察者，都必須保持不變，這樣時間的任何變化才純粹是由溫度造成的。</p>",
      misconception: {
        // EN (option C): Temperature is the independent variable here. It is the one thing the student changes on purpose.
        "2": "溫度在這裏是自變量，是學生刻意改變的唯一一項。",
      },
    },

    // ── lab-rates-q003 · numeric · foundation · SL · Reactivity 2.2.1 · 1 mark
    "lab-rates-q003": {
      // EN: <p>On a graph of volume of gas (<span class="unit">cm3</span>) against time (s), a tangent drawn at 40 s passes through the points (10 s, 18 <span class="unit">cm3</span>) and (70 s, 36 <span class="unit">cm3</span>). Calculate the rate of reaction at 40 s in <span class="unit">cm3 s-1</span>.</p>
      stem: "<p>在氣體體積 (<span class=\"unit\">cm3</span>) 對時間 (s) 的圖上，40 s 處的切線通過 (10 s, 18 <span class=\"unit\">cm3</span>) 和 (70 s, 36 <span class=\"unit\">cm3</span>)。計算 40 s 時的反應速率，單位為 <span class=\"unit\">cm3 s-1</span>。</p>",
      hints: [
        // EN: Rate = gradient of the tangent = change in volume ÷ change in time.
        "速率 = 切線的斜率 = 體積的變化 ÷ 時間的變化。",
      ],
      // EN: <div class="worked__math">gradient = (36 − 18) ÷ (70 − 10) = 18 ÷ 60 = 0.300 <span class="unit">cm3 s-1</span></div><p>The rate at 40 s is <strong>0.30 <span class="unit">cm3 s-1</span></strong>.</p>
      solution: "<div class=\"worked__math\">斜率 = (36 − 18) ÷ (70 − 10) = 18 ÷ 60 = 0.300 <span class=\"unit\">cm3 s-1</span></div><p>40 s 時的速率是 <strong>0.30 <span class=\"unit\">cm3 s-1</span></strong>。</p>",
    },

    // ── lab-rates-q004 · mcq · exam · SL · Reactivity 2.2.3 · 1 mark
    "lab-rates-q004": {
      // EN: <p>The same mass of calcium carbonate is reacted with excess hydrochloric acid, once as large marble chips and once as a powder. The powder reacts much faster. What is the best explanation?</p>
      stem: "<p>把相同質量的碳酸鈣與過量氫氯酸反應，一次用大塊大理石碎塊，一次用粉末。粉末的反應快得多。最佳的解釋是甚麼？</p>",
      options: [
        // EN: The activation energy of the reaction is lower for the powder.
        "粉末的反應活化能較低。",
        // EN: A greater fraction of the collisions has energy of at least the activation energy.
        "能量至少等於活化能的碰撞所佔的分數較大。",
        // EN: More particles of calcium carbonate are exposed to the acid, so collisions are more frequent.
        "有較多碳酸鈣粒子接觸酸，所以碰撞較頻密。",
        // EN: The particles of the powder move faster than the particles in the chips.
        "粉末的粒子比碎塊的粒子移動得更快。",
      ],
      hints: [
        // EN: Which of the factors in collision theory does a larger surface area change: the frequency of collisions, or the fraction that are successful?
        "表面面積增大，改變了碰撞理論中的哪一個因素：碰撞的頻密程度，還是有效碰撞所佔的分數？",
      ],
      // EN: <p>Powder has a much larger surface area. More calcium carbonate particles are in contact with the acid, so there are more collisions per second and more successful collisions per second. The activation energy and the fraction of collisions with enough energy are unchanged.</p>
      solution: "<p>粉末的表面面積大得多。有較多碳酸鈣粒子與酸接觸，所以每秒的碰撞較多，每秒的有效碰撞也較多。活化能和能量足夠的碰撞所佔的分數都沒有改變。</p>",
      misconception: {
        // EN (option A): The activation energy depends on the reaction, not on the size of the pieces. Only a catalyst changes it.
        "0": "活化能取決於反應，而不是碎塊的大小。只有催化劑才能改變它。",
        // EN (option B): The fraction of collisions with enough energy depends on the temperature and the activation energy, and neither has changed.
        "1": "能量足夠的碰撞所佔的分數，取決於溫度和活化能，而兩者都沒有改變。",
        // EN (option D): The temperature, and so the average kinetic energy, is the same. Particles inside a solid do not move around like those in a gas or solution.
        "3": "溫度沒有改變，所以平均動能也沒有改變。固體內的粒子不會像氣體或溶液中的粒子那樣四處移動。",
      },
    },

    // ── lab-rates-q005 · short · exam · SL · Reactivity 2.2.4 · 2 marks
    "lab-rates-q005": {
      // EN: <p>In the reaction of sodium thiosulfate with hydrochloric acid, the cross disappears after 60 s at 20 °C and after 31 s at 30 °C. Explain, using collision theory, why the reaction is faster at the higher temperature.</p>
      stem: "<p>在硫代硫酸鈉與氫氯酸的反應中，20 °C 時十字在 60 s 後消失，30 °C 時則在 31 s 後消失。利用碰撞理論，解釋為何在較高溫度下反應較快。</p>",
      hints: [
        // EN: One mark is about the energy of the collisions (activation energy), one is about how many successful collisions happen per second.
        "一分關於碰撞的能量（活化能），另一分關於每秒有多少次有效碰撞。",
      ],
      // EN: <p>At the higher temperature the particles have a greater average kinetic energy, so a larger fraction of the collisions has energy of at least the activation energy. Collisions are also a little more frequent. So more collisions per second are successful and the rate is greater.</p>
      answer: "<p>在較高溫度下，粒子的平均動能較大，所以能量至少等於活化能的碰撞所佔的分數較大。碰撞也稍為頻密一些。因此每秒有較多碰撞是有效的，速率便較大。</p>",
      markscheme: [
        // EN: The particles have more (average) kinetic energy / move faster, so a greater proportion (fraction) of particles or collisions has energy greater than or equal to the activation energy. Do not accept “more particles have enough energy” without “greater proportion”.
        "粒子有較多（平均）動能／移動得較快，所以有較大比例（分數）的粒子或碰撞，其能量大於或等於活化能。「有較多粒子有足夠能量」而沒有說「比例較大」，不接受。",
        // EN: There are more frequent collisions, so more successful collisions per unit time. Accept: more collisions per second that lead to a reaction.
        "碰撞較頻密，所以單位時間內有較多有效碰撞。接受：每秒有較多導致反應的碰撞。",
      ],
    },

    // ── lab-rates-q006 · mcq · exam · SL · Reactivity 2.2.3 · 1 mark
    "lab-rates-q006": {
      // EN: <p>Two experiments each use 0.250 g of calcium carbonate and 50.0 <span class="unit">cm3</span> of hydrochloric acid at 20 °C. In experiment 1 the acid is 0.50 <span class="unit">mol dm-3</span>. In experiment 2 it is 2.00 <span class="unit">mol dm-3</span>. The acid is in excess in both. Which comparison of the gas syringe results is correct?</p>
      stem: "<p>兩個實驗各用 0.250 g 碳酸鈣和 50.0 <span class=\"unit\">cm3</span> 氫氯酸，溫度為 20 °C。實驗 1 的酸是 0.50 <span class=\"unit\">mol dm-3</span>，實驗 2 的酸是 2.00 <span class=\"unit\">mol dm-3</span>。兩個實驗中酸都過量。以下哪一項對氣體注射器結果的比較是正確的？</p>",
      options: [
        // EN: The final volumes of gas are the same, and the initial rate is greater in experiment 2.
        "最終的氣體體積相同，而實驗 2 的初速率較大。",
        // EN: The final volume is four times greater in experiment 2, and the initial rate is the same.
        "實驗 2 的最終體積是四倍，而初速率相同。",
        // EN: The final volumes are the same, and the initial rate is the same.
        "最終體積相同，初速率也相同。",
        // EN: The final volume is greater in experiment 1, because the reaction takes longer.
        "實驗 1 的最終體積較大，因為反應需時較長。",
      ],
      hints: [
        // EN: Which reactant limits the amount of CO₂? Does the concentration of the other reactant change how much CO₂ is made, or only how fast?
        "哪一種反應物限制了 CO₂ 的量？另一種反應物的濃度，改變的是生成 CO₂ 的多少，還是只是快慢？",
      ],
      // EN: <p>0.250 g of CaCO<sub>3</sub> is 2.50 mmol and needs 5.0 mmol of HCl. Even 25 mmol (0.50 <span class="unit">mol dm-3</span> in 50.0 <span class="unit">cm3</span>) is in excess, so CaCO<sub>3</sub> limits the CO<sub>2</sub> and the final volumes are equal. The higher concentration gives more frequent collisions, so the initial rate is greater.</p>
      solution: "<p>0.250 g CaCO<sub>3</sub> 是 2.50 mmol，需要 5.0 mmol HCl。即使是 25 mmol（50.0 <span class=\"unit\">cm3</span> 中 0.50 <span class=\"unit\">mol dm-3</span>）也已過量，所以 CaCO<sub>3</sub> 限制了 CO<sub>2</sub> 的量，最終體積相等。濃度較高使碰撞較頻密，所以初速率較大。</p>",
      misconception: {
        // EN (option B): The amount of gas is set by the calcium carbonate, which is the limiting reactant and the same in both. The acid concentration changes the rate, not the final volume.
        "1": "氣體的量由碳酸鈣決定，它是限量反應物，而且兩個實驗相同。酸的濃度改變的是速率，而不是最終體積。",
        // EN (option C): A higher concentration means more H⁺ ions in each cm³, so collisions with the solid are more frequent and the initial rate is greater.
        "2": "濃度較高，即每 cm³ 中有較多 H⁺ 離子，所以與固體的碰撞較頻密，初速率較大。",
        // EN (option D): Both reactions end with the same amount of CaCO₃ used up. A longer time does not produce more gas.
        "3": "兩個反應結束時，被消耗的 CaCO₃ 份量相同。時間較長並不會生成較多氣體。",
      },
    },

    // ── lab-rates-q007 · numeric · exam · SL · Reactivity 2.2.1 · 1 mark
    "lab-rates-q007": {
      // EN: <p>A gas syringe is read to ±0.5 <span class="unit">cm3</span>. At 20 s the reading is 12.0 <span class="unit">cm3</span> and at 80 s it is 48.0 <span class="unit">cm3</span>. Calculate the percentage uncertainty in the volume of gas made between 20 s and 80 s.</p>
      stem: "<p>氣體注射器的讀數不確定度為 ±0.5 <span class=\"unit\">cm3</span>。20 s 時讀數是 12.0 <span class=\"unit\">cm3</span>，80 s 時是 48.0 <span class=\"unit\">cm3</span>。計算 20 s 至 80 s 之間所生成氣體體積的百分不確定度。</p>",
      hints: [
        // EN: The volume made is a difference of two readings. For a difference, add the absolute uncertainties, then divide by the value.
        "所生成的體積是兩個讀數之差。求差時，把絕對不確定度相加，然後除以該數值。",
      ],
      // EN: <div class="worked__math">volume made = 48.0 − 12.0 = 36.0 <span class="unit">cm3</span></div><div class="worked__math">absolute uncertainty = 0.5 + 0.5 = ±1.0 <span class="unit">cm3</span></div><div class="worked__math">percentage uncertainty = 1.0 ÷ 36.0 × 100 = 2.78 %</div><p>About <strong>2.8 %</strong>.</p>
      solution: "<div class=\"worked__math\">生成的體積 = 48.0 − 12.0 = 36.0 <span class=\"unit\">cm3</span></div><div class=\"worked__math\">絕對不確定度 = 0.5 + 0.5 = ±1.0 <span class=\"unit\">cm3</span></div><div class=\"worked__math\">百分不確定度 = 1.0 ÷ 36.0 × 100 = 2.78 %</div><p>約為 <strong>2.8 %</strong>。</p>",
    },

    // ── lab-rates-q008 · numeric · foundation · SL · Reactivity 2.2.1 · 2 marks
    "lab-rates-q008": {
      // EN: <p>0.250 g of calcium carbonate, <span class="chem">CaCO3</span> (<i>M</i> = 100.09 <span class="unit">g mol-1</span>), reacts completely with excess hydrochloric acid: <span class="chem">CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)</span>. Calculate the volume of carbon dioxide, in <span class="unit">cm3</span>, that should be collected at room temperature. Take the molar volume of a gas as 24.0 <span class="unit">dm3 mol-1</span>.</p>
      stem: "<p>0.250 g 碳酸鈣 <span class=\"chem\">CaCO3</span>（<i>M</i> = 100.09 <span class=\"unit\">g mol-1</span>）與過量氫氯酸完全反應：<span class=\"chem\">CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)</span>。計算在室溫下應收集到的二氧化碳體積，單位為 <span class=\"unit\">cm3</span>。氣體的摩爾體積取 24.0 <span class=\"unit\">dm3 mol-1</span>。</p>",
      hints: [
        // EN: Find the amount of CaCO₃ in mol. The mole ratio CaCO₃ : CO₂ is 1 : 1.
        "求出 CaCO₃ 的摩爾數。CaCO₃ : CO₂ 的摩爾比是 1 : 1。",
        // EN: Volume in dm³ = n × 24.0. Then convert to cm³.
        "以 dm³ 計的體積 = n × 24.0。然後換算為 cm³。",
      ],
      // EN: <div class="worked__math"><i>n</i>(CaCO<sub>3</sub>) = 0.250 ÷ 100.09 = 2.498 × 10<sup>−3</sup> mol</div><div class="worked__math"><i>n</i>(CO<sub>2</sub>) = 2.498 × 10<sup>−3</sup> mol (1 : 1)</div><div class="worked__math"><i>V</i> = 2.498 × 10<sup>−3</sup> × 24.0 = 0.05995 <span class="unit">dm3</span> = 59.95 <span class="unit">cm3</span></div><p>To 3 significant figures: <strong>59.9 <span class="unit">cm3</span></strong>.</p>
      solution: "<div class=\"worked__math\"><i>n</i>(CaCO<sub>3</sub>) = 0.250 ÷ 100.09 = 2.498 × 10<sup>−3</sup> mol</div><div class=\"worked__math\"><i>n</i>(CO<sub>2</sub>) = 2.498 × 10<sup>−3</sup> mol (1 : 1)</div><div class=\"worked__math\"><i>V</i> = 2.498 × 10<sup>−3</sup> × 24.0 = 0.05995 <span class=\"unit\">dm3</span> = 59.95 <span class=\"unit\">cm3</span></div><p>取 3 位有效數字：<strong>59.9 <span class=\"unit\">cm3</span></strong>。</p>",
    },

    // ── lab-rates-q009 · mcq · exam · SL · Reactivity 2.2.1 · 1 mark
    "lab-rates-q009": {
      // EN: <p>A student reacts 0.250 g of calcium carbonate with excess hydrochloric acid and expects 59.9 <span class="unit">cm3</span> of CO<sub>2</sub>, but the gas syringe finally reads 53 <span class="unit">cm3</span> in each of three repeats. Which explanation best fits this result?</p>
      stem: "<p>一名學生把 0.250 g 碳酸鈣與過量氫氯酸反應，預期得到 59.9 <span class=\"unit\">cm3</span> 的 CO<sub>2</sub>，但三次重複實驗中，氣體注射器最終的讀數每次都是 53 <span class=\"unit\">cm3</span>。哪一個解釋最符合這個結果？</p>",
      options: [
        // EN: The syringe was read from the side, which is a random error.
        "從側面讀取注射器，這是隨機誤差。",
        // EN: The stopwatch was started late in each run.
        "每次實驗開始計時都遲了。",
        // EN: The acid concentration was too low, so less CO₂ formed.
        "酸的濃度太低，所以生成的 CO₂ 較少。",
        // EN: Some CO₂ escaped before the bung was fitted and some dissolved in the liquid.
        "部分 CO₂ 在塞上塞子之前已逸出，部分則溶解在液體中。",
      ],
      hints: [
        // EN: The same shortfall in every repeat points to a systematic error. Which of these removes gas from the measurement?
        "每次重複都出現相同的不足，顯示是系統誤差。以下哪一項會令氣體不被量度到？",
      ],
      // EN: <p>CO<sub>2</sub> that escapes while the bung is being fitted is never collected, and CO<sub>2</sub> is moderately soluble in water, so some stays in the flask. Both make the volume low every time. Repeating the experiment does not remove a systematic error: the method must change (for example, tip in the solid after the bung is on).</p>
      solution: "<p>在塞上塞子時逸出的 CO<sub>2</sub> 不會被收集到，而且 CO<sub>2</sub> 在水中有中等程度的溶解度，所以有一部分留在燒瓶內。兩者都使每次的體積偏低。重複實驗並不能消除系統誤差：必須改變方法（例如在塞好塞子之後才倒入固體）。</p>",
      misconception: {
        // EN (option A): A reading error from the side would scatter the three repeats up and down. All three are low by about the same amount, which suggests a systematic error.
        "0": "從側面讀數的誤差會使三次重複的結果時高時低。三次都偏低，而且偏低的程度大致相同，這顯示是系統誤差。",
        // EN (option B): A late start changes the times recorded, not the final volume of gas.
        "1": "遲了開始計時，改變的是所記錄的時間，而不是氣體的最終體積。",
        // EN (option C): The acid is in excess, so its concentration does not change how much CO₂ forms. The amount is set by the calcium carbonate.
        "2": "酸是過量的，所以它的濃度不會改變生成 CO₂ 的量。這個量由碳酸鈣決定。",
      },
    },

    // ── lab-rates-q010 · numeric · exam · SL · Reactivity 2.2.1 · 1 mark
    "lab-rates-q010": {
      // EN: <p>In the balance method, the mass of a flask and its contents is 128.50 g at the start and 128.39 g at the end (balance ±0.01 g). The mass lost is 0.11 g. Calculate the percentage uncertainty in the mass lost.</p>
      stem: "<p>在天平法中，燒瓶及其內容物的質量在開始時是 128.50 g，結束時是 128.39 g（天平 ±0.01 g）。損失的質量是 0.11 g。計算損失質量的百分不確定度。</p>",
      hints: [
        // EN: The mass lost is a difference of two readings. Add the absolute uncertainties.
        "損失的質量是兩個讀數之差。把絕對不確定度相加。",
      ],
      // EN: <div class="worked__math">absolute uncertainty = 0.01 + 0.01 = ±0.02 g</div><div class="worked__math">percentage uncertainty = 0.02 ÷ 0.11 × 100 = 18.2 %</div><p>About <strong>18 %</strong>. This is large because only a small mass is lost, so the gas syringe (or a balance reading to 0.001 g) is a better choice.</p>
      solution: "<div class=\"worked__math\">絕對不確定度 = 0.01 + 0.01 = ±0.02 g</div><div class=\"worked__math\">百分不確定度 = 0.02 ÷ 0.11 × 100 = 18.2 %</div><p>約為 <strong>18 %</strong>。這個數值很大，是因為損失的質量很小，所以氣體注射器（或讀數準確至 0.001 g 的天平）是較佳的選擇。</p>",
    },

    // ── lab-rates-q011 · short · challenge · SL · Reactivity 2.2.1 · 2 marks
    "lab-rates-q011": {
      // EN: <p>A student repeats the thiosulfate clock reaction at 50 °C and the cross disappears after 6.2 s. Give one reason why this time is less reliable than one measured at 20 °C, and suggest one improvement that addresses your reason.</p>
      stem: "<p>一名學生在 50 °C 重複進行硫代硫酸鈉時鐘反應，十字在 6.2 s 後消失。指出這個時間為何比 20 °C 時量得的時間較不可靠的一個原因，並提出一項針對該原因的改善方法。</p>",
      hints: [
        // EN: At short times a fixed error of about 0.5 s is a large percentage. What could you change so the time is longer, or measured automatically?
        "時間很短時，約 0.5 s 的固定誤差佔很大的百分比。你可以改變甚麼，使時間較長，或改為自動量度？",
      ],
      // EN: <p>Starting and stopping the stopwatch by hand, and judging when the cross vanishes, gives an error of a few tenths of a second, which is a large percentage of a short time. Use a lower concentration of thiosulfate so the time is longer, or use a light sensor and data logger.</p>
      answer: "<p>用手啟動和停止秒錶，以及判斷十字何時消失，會造成零點幾秒的誤差，這對很短的時間來說是很大的百分比。可使用較低濃度的硫代硫酸鈉使時間較長，或使用光感應器和數據記錄器。</p>",
      markscheme: [
        // EN: A valid reason, for example: the reaction time of the person (or judging the end point) is a large percentage of a short time; or the mixture cools during the run so the temperature is lower than stated. Accept either, but not just “human error”.
        "一個合理的原因，例如：人的反應時間（或判斷終點）佔很短時間的百分比很大；或混合物在實驗期間冷卻，所以溫度比所述的低。兩者任一均接受，但只說「人為誤差」則不接受。",
        // EN: An improvement that fixes that reason, for example: lower the concentration so that the time is longer; use a light sensor or data logger; insulate the flask, or use the mean of the starting and final temperatures.
        "一項能糾正該原因的改善方法，例如：降低濃度使時間較長；使用光感應器或數據記錄器；把燒瓶隔熱，或使用起始溫度和最終溫度的平均值。",
      ],
    },

    // ── lab-rates-q012 · mcq · exam · AHL · Reactivity 2.2.9 · 1 mark
    "lab-rates-q012": {
      // EN: <p>In a thiosulfate clock experiment the total volume is kept at 50.0 <span class="unit">cm3</span> by adding water, and the rate is taken as 1/<i>t</i>.</p><div class="table-scroll"><table class="data"><caption>Disappearing cross at 20 °C</caption><thead><tr><th scope="col" class="num">Volume of 0.100 mol dm<sup>−3</sup> Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub> / cm<sup>3</sup></th><th scope="col" class="num">Time, t / s</th></tr></thead><tbody><tr><td class="num">20.0</td><td class="num">150</td></tr><tr><td class="num">40.0</td><td class="num">75</td></tr></tbody></table></div><p>What is the order of reaction with respect to thiosulfate?</p>
      stem: "<p>在一個硫代硫酸鈉時鐘實驗中，加水使總體積保持在 50.0 <span class=\"unit\">cm3</span>，並以 1/<i>t</i> 作為速率。</p><div class=\"table-scroll\"><table class=\"data\"><caption>20 °C 的消失十字實驗</caption><thead><tr><th scope=\"col\" class=\"num\">0.100 mol dm<sup>−3</sup> Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub> 的體積 / cm<sup>3</sup></th><th scope=\"col\" class=\"num\">時間 t / s</th></tr></thead><tbody><tr><td class=\"num\">20.0</td><td class=\"num\">150</td></tr><tr><td class=\"num\">40.0</td><td class=\"num\">75</td></tr></tbody></table></div><p>對硫代硫酸鈉的反應級數是多少？</p>",
      options: [
        // EN: Zero
        "零",
        // EN: Second
        "二",
        // EN: First
        "一",
        // EN: It cannot be deduced without the balanced equation.
        "沒有配平的方程式便不能推斷。",
      ],
      hints: [
        // EN: Doubling the volume doubles the concentration. How many times faster is the reaction if the time halves?
        "體積加倍，濃度便加倍。如果時間減半，反應快了多少倍？",
      ],
      // EN: <p>Concentration × 2 (20.0 to 40.0 <span class="unit">cm3</span> in the same total volume). Rate ∝ 1/<i>t</i>, so rate = (1 ÷ 75) ÷ (1 ÷ 150) = 2 times faster. 2<sup><i>n</i></sup> = 2, so <i>n</i> = 1: <strong>first order</strong>.</p>
      solution: "<p>濃度 × 2（總體積相同，由 20.0 增至 40.0 <span class=\"unit\">cm3</span>）。速率 ∝ 1/<i>t</i>，所以速率 = (1 ÷ 75) ÷ (1 ÷ 150) = 快 2 倍。2<sup><i>n</i></sup> = 2，所以 <i>n</i> = 1：<strong>一級</strong>。</p>",
      misconception: {
        // EN (option A): Zero order would mean the rate does not change when the concentration doubles. Here the time halves, so the rate doubles.
        "0": "零級表示濃度加倍時速率不變。這裏時間減半，所以速率加倍。",
        // EN (option B): Second order would give four times the rate when the concentration doubles. The time would fall to a quarter.
        "1": "二級表示濃度加倍時速率變為四倍，時間會降至四分之一。",
        // EN (option D): Orders are found from experimental data, as here, not from the coefficients in the balanced equation.
        "3": "級數是由實驗數據（如這裏的數據）求得，而不是由配平方程式中的係數得出。",
      },
    },

    // ── lab-rates-q013 · numeric · exam · AHL · Reactivity 2.2.13 · 3 marks
    "lab-rates-q013": {
      // EN: <p>A graph of ln(1/<i>t</i>) against 1/<i>T</i> for a clock reaction is a straight line. Two points on the line are (3.10 × 10<sup>−3</sup> <span class="unit">K-1</span>, −2.40) and (3.40 × 10<sup>−3</sup> <span class="unit">K-1</span>, −4.20). Calculate the activation energy, in <span class="unit">kJ mol-1</span>. <i>R</i> = 8.31 <span class="unit">J K-1 mol-1</span>.</p>
      stem: "<p>某時鐘反應的 ln(1/<i>t</i>) 對 1/<i>T</i> 的圖是一條直線。線上兩點是 (3.10 × 10<sup>−3</sup> <span class=\"unit\">K-1</span>, −2.40) 和 (3.40 × 10<sup>−3</sup> <span class=\"unit\">K-1</span>, −4.20)。計算活化能，單位為 <span class=\"unit\">kJ mol-1</span>。<i>R</i> = 8.31 <span class=\"unit\">J K-1 mol-1</span>。</p>",
      hints: [
        // EN: The gradient of a graph of ln <i>k</i> (or ln(1/<i>t</i>)) against 1/<i>T</i> is −<i>E</i><sub>a</sub>/<i>R</i>.
        "ln <i>k</i>（或 ln(1/<i>t</i>)）對 1/<i>T</i> 的圖，其斜率是 −<i>E</i><sub>a</sub>/<i>R</i>。",
        // EN: Gradient = Δy ÷ Δx. Then <i>E</i><sub>a</sub> = −gradient × <i>R</i>, in J mol⁻¹. Divide by 1000.
        "斜率 = Δy ÷ Δx。然後 <i>E</i><sub>a</sub> = −斜率 × <i>R</i>，單位為 J mol⁻¹。除以 1000。",
      ],
      // EN: <div class="worked__math">gradient = (−4.20 − (−2.40)) ÷ (3.40 × 10<sup>−3</sup> − 3.10 × 10<sup>−3</sup>) = −1.80 ÷ 3.0 × 10<sup>−4</sup> = −6.00 × 10<sup>3</sup> K</div><div class="worked__math"><i>E</i><sub>a</sub> = 6.00 × 10<sup>3</sup> × 8.31 = 4.99 × 10<sup>4</sup> <span class="unit">J mol-1</span> = 49.9 <span class="unit">kJ mol-1</span></div><p><strong>49.9 <span class="unit">kJ mol-1</span></strong>. The activation energy is positive.</p>
      solution: "<div class=\"worked__math\">斜率 = (−4.20 − (−2.40)) ÷ (3.40 × 10<sup>−3</sup> − 3.10 × 10<sup>−3</sup>) = −1.80 ÷ 3.0 × 10<sup>−4</sup> = −6.00 × 10<sup>3</sup> K</div><div class=\"worked__math\"><i>E</i><sub>a</sub> = 6.00 × 10<sup>3</sup> × 8.31 = 4.99 × 10<sup>4</sup> <span class=\"unit\">J mol-1</span> = 49.9 <span class=\"unit\">kJ mol-1</span></div><p><strong>49.9 <span class=\"unit\">kJ mol-1</span></strong>。活化能是正值。</p>",
    },

    // ── lab-rates-q014 · mcq · challenge · AHL · Reactivity 2.2.12 · 1 mark
    "lab-rates-q014": {
      // EN: <p>A student plots ln(1/<i>t</i>) against 1/<i>T</i> for a clock reaction and gets a straight line with a gradient of −6.0 × 10<sup>3</sup> K. Which change to the reaction would make the gradient less steep (a smaller size)?</p>
      stem: "<p>一名學生繪畫某時鐘反應的 ln(1/<i>t</i>) 對 1/<i>T</i> 的圖，得到一條斜率為 −6.0 × 10<sup>3</sup> K 的直線。對反應作出哪一項改變，會使斜率較不陡（絕對值較小）？</p>",
      options: [
        // EN: Adding a catalyst that lowers the activation energy.
        "加入一種能降低活化能的催化劑。",
        // EN: Using a higher concentration of one reactant.
        "使用濃度較高的其中一種反應物。",
        // EN: Measuring the temperature in °C instead of kelvin.
        "以 °C 而不是開爾文量度溫度。",
        // EN: Taking the readings over a wider range of temperature.
        "在較闊的溫度範圍內取讀數。",
      ],
      hints: [
        // EN: The gradient is −Eₐ/R. Which change alters Eₐ?
        "斜率是 −Eₐ/R。哪一項改變會改變 Eₐ？",
      ],
      // EN: <p>The gradient is −<i>E</i><sub>a</sub>/<i>R</i>. Only a change in the activation energy changes the gradient. A catalyst provides a pathway with a lower <i>E</i><sub>a</sub>, so the size of the gradient falls. Changing a concentration shifts the line up or down (the constant term) but not its gradient.</p>
      solution: "<p>斜率是 −<i>E</i><sub>a</sub>/<i>R</i>。只有活化能改變，斜率才會改變。催化劑提供一條 <i>E</i><sub>a</sub> 較低的途徑，所以斜率的絕對值下降。改變濃度會使直線向上或向下移動（常數項），但不會改變它的斜率。</p>",
      misconception: {
        // EN (option B): A higher concentration changes the rate at every temperature by the same factor. It shifts the line up, but the gradient, −Eₐ/R, is unchanged.
        "1": "較高的濃度在每個溫度下使速率改變同一倍數。它使直線向上移動，但斜率 −Eₐ/R 不變。",
        // EN (option C): The Arrhenius equation needs kelvin. Using °C gives a curve, not a line, and does not change the activation energy.
        "2": "阿瑞尼斯方程要求使用開爾文。使用 °C 會得到曲線而不是直線，而且不會改變活化能。",
        // EN (option D): A wider range gives a more reliable gradient, but the gradient of the true line is still −Eₐ/R.
        "3": "較闊的範圍使斜率較可靠，但真實直線的斜率仍然是 −Eₐ/R。",
      },
    },

  }
});
