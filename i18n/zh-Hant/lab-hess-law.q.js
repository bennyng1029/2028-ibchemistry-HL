/* lab-hess-law — zh-Hant question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('zh-Hant', 'lab-hess-law', {
  questions: {

    // ── lab-hess-law-q001 · mcq · foundation · SL · Reactivity 1.2.2 · 1 mark
    "lab-hess-law-q001": {
      // EN: <p>The enthalpy change for <span class="chem">Mg(s) + ½O2(g) -> MgO(s)</span> is found from two experiments in which Mg and MgO each react with hydrochloric acid. Which statement explains why this works?</p>
      stem: "<p><span class=\"chem\">Mg(s) + ½O2(g) -> MgO(s)</span> 的焓變是由兩個實驗求得的：在這兩個實驗中，Mg 和 MgO 各自與鹽酸反應。以下哪項陳述解釋了為何這個方法可行？</p>",
      options: [
        // EN: The temperature change of the acid is the same in both experiments.
        "兩個實驗中酸的溫度變化相同。",
        // EN: The enthalpy change depends only on the initial and final states, so two routes between the same states have the same total.
        "焓變只取決於始態和終態，所以在相同的狀態之間的兩條途徑，總和相同。",
        // EN: Magnesium and magnesium oxide react at the same rate with the acid.
        "鎂和氧化鎂與酸反應的速率相同。",
        // EN: The same mass of each solid is used in both experiments.
        "兩個實驗所用的每種固體質量相同。",
      ],
      hints: [
        // EN: Both routes (direct, or through the acid reactions) start from the same substances and end at the same substances.
        "兩條途徑（直接途徑，或經過酸反應的途徑）都由相同的物質出發，並到達相同的物質。",
      ],
      // EN: <p>Hess’s law: the enthalpy change for a reaction is independent of the pathway between the initial and final states. Mg + ½O<sub>2</sub> + 2HCl can reach MgCl<sub>2</sub>(aq) + H<sub>2</sub>O(l) directly (through MgO) or through Mg + 2HCl, so the two routes must have the same total enthalpy change.</p>
      solution: "<p>赫斯定律：反應的焓變與始態和終態之間所經的途徑無關。Mg + ½O<sub>2</sub> + 2HCl 可以直接（經過 MgO）到達 MgCl<sub>2</sub>(aq) + H<sub>2</sub>O(l)，也可以經過 Mg + 2HCl 到達，所以兩條途徑的總焓變必定相同。</p>",
      misconception: {
        // EN (option A): The temperature changes are different (the two reactions release different amounts of energy). It is the final solution that is the same, not the temperature change.
        "0": "溫度變化並不相同（兩個反應釋出的能量不同）。相同的是最後得到的溶液，而不是溫度變化。",
        // EN (option C): Rate has no effect on an enthalpy change. Hess’s law is about the energy difference between the start and the end.
        "2": "速率對焓變沒有影響。赫斯定律關乎的是始態與終態之間的能量差。",
        // EN (option D): The masses are chosen to give a measurable temperature rise. They are not what links the two experiments; the common product, magnesium chloride solution, is.
        "3": "選擇質量是為了得到可量度的溫度上升。把兩個實驗連起來的不是它們，而是共同的產物氯化鎂溶液。",
      },
    },

    // ── lab-hess-law-q002 · mcq · foundation · SL · Reactivity 1.2.2 · 1 mark
    "lab-hess-law-q002": {
      // EN: <p>Magnesium ribbon is added to 1.00 mol dm<sup>−3</sup> hydrochloric acid in a polystyrene cup. Which is the most appropriate safety precaution?</p>
      stem: "<p>把鎂帶加入放在聚苯乙烯杯中的 1.00 mol dm<sup>−3</sup> 鹽酸。以下哪項是最適當的安全措施？</p>",
      options: [
        // EN: Warm the acid first, because the reaction is too slow when cold.
        "先把酸加熱，因為反應在低溫下太慢。",
        // EN: Seal the cup tightly with a bung so that no gas escapes.
        "用塞子把杯緊緊封住，使氣體不會逸出。",
        // EN: Wear eye protection and keep naked flames away, because hydrogen gas is made.
        "戴上護眼罩，並遠離明火，因為會生成氫氣。",
        // EN: Work in a fume cupboard because the reaction gives off chlorine.
        "在煙櫥中進行，因為反應會放出氯氣。",
      ],
      hints: [
        // EN: Write the equation for Mg with HCl. What gas is made, and what is its hazard?
        "寫出 Mg 與 HCl 的方程。生成了甚麼氣體？它有甚麼危險？",
      ],
      // EN: <p><span class="chem">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span>. Hydrogen is flammable, so keep flames away and allow it to escape. The acid can irritate the eyes, so wear eye protection.</p>
      solution: "<p><span class=\"chem\">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span>。氫是易燃的，所以要遠離火焰，並讓它逸出。酸可能刺激眼睛，所以要戴上護眼罩。</p>",
      misconception: {
        // EN (option A): Warming is unnecessary and would spoil the experiment: the reaction is already exothermic, and the starting temperature must be steady.
        "0": "不需要加熱，而且這樣會破壞實驗：反應本身已是放熱的，而且起始溫度必須穩定。",
        // EN (option B): A sealed container would build up pressure from the hydrogen gas. The lid must have a hole so that gas can escape.
        "1": "密封的容器會因氫氣而積聚壓力。杯蓋必須有一個孔，讓氣體逸出。",
        // EN (option D): The gas is hydrogen, not chlorine. Dilute hydrochloric acid does not give off chlorine in this reaction.
        "3": "生成的氣體是氫，不是氯。在這個反應中，稀鹽酸不會放出氯氣。",
      },
    },

    // ── lab-hess-law-q003 · numeric · foundation · SL · Reactivity 1.1.4 · 1 mark
    "lab-hess-law-q003": {
      // EN: <p>50.0 cm<sup>3</sup> of acid solution rises in temperature by 12.4 °C when a solid reacts with it. Assume the density of the solution is 1.00 g cm<sup>−3</sup> and its specific heat capacity is 4.18 J g<sup>−1</sup> K<sup>−1</sup>. Calculate the energy transferred to the solution, in J.</p>
      stem: "<p>一種固體與 50.0 cm<sup>3</sup> 酸溶液反應時，溶液的溫度上升 12.4 °C。假設溶液的密度為 1.00 g cm<sup>−3</sup>，比熱容量為 4.18 J g<sup>−1</sup> K<sup>−1</sup>。計算轉移到溶液的能量，以 J 表示。</p>",
      hints: [
        // EN: <i>q</i> = <i>mc</i>Δ<i>T</i>. The mass is 50.0 g.
        "<i>q</i> = <i>mc</i>Δ<i>T</i>。質量是 50.0 g。",
      ],
      // EN: <div class="worked__math"><i>q</i> = 50.0 × 4.18 × 12.4 = 2591.6 J</div><p>To 3 significant figures: <strong>2590 J</strong> (2.59 kJ).</p>
      solution: "<div class=\"worked__math\"><i>q</i> = 50.0 × 4.18 × 12.4 = 2591.6 J</div><p>取 3 位有效數字：<strong>2590 J</strong>（2.59 kJ）。</p>",
    },

    // ── lab-hess-law-q004 · numeric · exam · SL · Reactivity 1.2.2 · 3 marks
    "lab-hess-law-q004": {
      // EN: <p>0.150 g of magnesium (<i>A</i><sub>r</sub> = 24.31) is added to 50.0 cm<sup>3</sup> of 1.00 mol dm<sup>−3</sup> hydrochloric acid. The extrapolated temperature rise is 13.6 °C. Calculate Δ<i>H</i> for <span class="chem">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span> in kJ mol<sup>−1</sup>. Use <i>c</i> = 4.18 J g<sup>−1</sup> K<sup>−1</sup> and 1.00 g cm<sup>−3</sup>.</p>
      stem: "<p>把 0.150 g 鎂（<i>A</i><sub>r</sub> = 24.31）加入 50.0 cm<sup>3</sup> 的 1.00 mol dm<sup>−3</sup> 鹽酸中。外推所得的溫度上升是 13.6 °C。計算 <span class=\"chem\">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span> 的 Δ<i>H</i>，以 kJ mol<sup>−1</sup> 表示。取 <i>c</i> = 4.18 J g<sup>−1</sup> K<sup>−1</sup> 和 1.00 g cm<sup>−3</sup>。</p>",
      hints: [
        // EN: Is the acid in excess? Compare 0.0500 mol HCl with twice <i>n</i>(Mg).
        "酸是否過量？把 0.0500 mol HCl 與 <i>n</i>(Mg) 的兩倍比較。",
        // EN: Calculate <i>q</i> in joules, then divide by <i>n</i>(Mg) and convert to kJ. The reaction is exothermic.
        "先計算以焦耳表示的 <i>q</i>，再除以 <i>n</i>(Mg) 並換算為 kJ。這個反應是放熱的。",
      ],
      // EN: <div class="worked__math"><i>n</i>(Mg) = 0.150 ÷ 24.31 = 0.006170 mol; HCl needed = 0.01234 mol &lt; 0.0500 mol (excess)</div><div class="worked__math"><i>q</i> = 50.0 × 4.18 × 13.6 = 2842 J = 2.842 kJ</div><div class="worked__math">Δ<i>H</i> = −2.842 ÷ 0.006170 = −460.7 kJ mol<sup>−1</sup></div><p>To 3 s.f.: <strong>−461 kJ mol<sup>−1</sup></strong>. The sign is negative because the temperature rose.</p>
      solution: "<div class=\"worked__math\"><i>n</i>(Mg) = 0.150 ÷ 24.31 = 0.006170 mol；所需 HCl = 0.01234 mol &lt; 0.0500 mol（過量）</div><div class=\"worked__math\"><i>q</i> = 50.0 × 4.18 × 13.6 = 2842 J = 2.842 kJ</div><div class=\"worked__math\">Δ<i>H</i> = −2.842 ÷ 0.006170 = −460.7 kJ mol<sup>−1</sup></div><p>取 3 位有效數字：<strong>−461 kJ mol<sup>−1</sup></strong>。符號為負，因為溫度上升了。</p>",
    },

    // ── lab-hess-law-q005 · mcq · exam · SL · Reactivity 1.2.2 · 1 mark
    "lab-hess-law-q005": {
      // EN: <p>A student adds 0.30 g of magnesium (<i>A</i><sub>r</sub> = 24.31) to 25.0 cm<sup>3</sup> of 0.50 mol dm<sup>−3</sup> hydrochloric acid. Which statement is correct?</p>
      stem: "<p>一名學生把 0.30 g 鎂（<i>A</i><sub>r</sub> = 24.31）加入 25.0 cm<sup>3</sup> 的 0.50 mol dm<sup>−3</sup> 鹽酸中。以下哪項陳述正確？</p>",
      options: [
        // EN: Magnesium is limiting, because 0.30 g is a smaller mass than 25.0 g of acid.
        "鎂是限量反應物，因為 0.30 g 的質量比 25.0 g 的酸小。",
        // EN: Both reactants are used up exactly.
        "兩種反應物剛好完全用完。",
        // EN: Hydrochloric acid is in excess, because its volume is larger than that of the solid.
        "鹽酸過量，因為它的體積比固體的大。",
        // EN: Hydrochloric acid is limiting, so Δ<i>H</i> must be calculated from <i>n</i>(HCl) ÷ 2, not from the mass of magnesium weighed.
        "鹽酸是限量反應物，所以 Δ<i>H</i> 必須用 <i>n</i>(HCl) ÷ 2 計算，而不是用所稱鎂的質量。",
      ],
      hints: [
        // EN: Calculate <i>n</i>(Mg) and <i>n</i>(HCl), and use the 1 : 2 ratio from the equation.
        "計算 <i>n</i>(Mg) 和 <i>n</i>(HCl)，並利用方程中 1 : 2 的比例。",
      ],
      // EN: <div class="worked__math"><i>n</i>(Mg) = 0.30 ÷ 24.31 = 0.01234 mol; HCl needed = 2 × 0.01234 = 0.02468 mol</div><div class="worked__math"><i>n</i>(HCl) = 0.50 × 0.0250 = 0.0125 mol &lt; 0.02468 mol</div><p>HCl is limiting. Only 0.0125 ÷ 2 = 0.00625 mol of Mg reacts, and some magnesium is left over. Δ<i>H</i> is found by dividing <i>q</i> by 0.00625 mol.</p>
      solution: "<div class=\"worked__math\"><i>n</i>(Mg) = 0.30 ÷ 24.31 = 0.01234 mol；所需 HCl = 2 × 0.01234 = 0.02468 mol</div><div class=\"worked__math\"><i>n</i>(HCl) = 0.50 × 0.0250 = 0.0125 mol &lt; 0.02468 mol</div><p>HCl 是限量反應物。只有 0.0125 ÷ 2 = 0.00625 mol 的 Mg 起反應，而且有些鎂剩下。Δ<i>H</i> 要把 <i>q</i> 除以 0.00625 mol 求得。</p>",
      misconception: {
        // EN (option A): Limiting reagent is decided by moles and the equation ratio, not by comparing masses or volumes.
        "0": "限量反應物由摩爾數和方程的比例決定，而不是比較質量或體積。",
        // EN (option B): n(Mg) = 0.01234 mol needs 0.02468 mol HCl, but there is only 0.0125 mol HCl. They are not in the 1 : 2 ratio.
        "1": "n(Mg) = 0.01234 mol 需要 0.02468 mol HCl，但只有 0.0125 mol HCl。它們並非 1 : 2 的比例。",
        // EN (option C): Volume says nothing about amount on its own. n(HCl) = 0.50 × 0.0250 = 0.0125 mol, which is less than the 0.02468 mol needed.
        "2": "單憑體積無法知道量。n(HCl) = 0.50 × 0.0250 = 0.0125 mol，比所需的 0.02468 mol 少。",
      },
    },

    // ── lab-hess-law-q006 · mcq · exam · SL · Reactivity 1.1.4 · 1 mark
    "lab-hess-law-q006": {
      // EN: <p>In a calorimetry experiment the temperature is recorded every 30 s. The solid is added at 150 s. The student draws a line of best fit through the cooling readings and extends it back to 150 s. Why?</p>
      stem: "<p>在量熱實驗中，每 30 s 記錄一次溫度。固體在 150 s 加入。學生通過冷卻讀數繪畫一條最佳擬合線，並把它延伸回 150 s。這樣做的原因是甚麼？</p>",
      options: [
        // EN: To estimate the temperature rise there would have been if the reaction were instant and no heat were lost to the surroundings.
        "估計假如反應是瞬間完成而且沒有熱量散失到周圍環境，溫度會上升多少。",
        // EN: To remove the random error in each thermometer reading.
        "消除每個溫度計讀數中的隨機誤差。",
        // EN: To correct for a thermometer that always reads too high.
        "修正讀數總是偏高的溫度計。",
        // EN: To find the time at which the reaction stops.
        "找出反應停止的時間。",
      ],
      hints: [
        // EN: What happens to the solution’s temperature after the reaction has finished?
        "反應結束後，溶液的溫度會怎樣？",
      ],
      // EN: <p>While the solid reacts, the solution is also losing heat to the room. The highest reading is therefore lower than the temperature that the reaction alone would have caused. Extending the cooling line back to the time of mixing estimates that temperature, so ΔT is larger and nearer the true value.</p>
      solution: "<p>固體反應期間，溶液同時向室內散熱。因此最高讀數比單由反應造成的溫度低。把冷卻線延伸回混合的時刻，就能估計該溫度，所以 ΔT 較大，也較接近真值。</p>",
      misconception: {
        // EN (option B): Random errors are reduced by repeating and averaging, or by a line of best fit through many points. Extending the line back is a different correction.
        "1": "隨機誤差要靠重複量度並取平均值，或通過許多數據點繪畫最佳擬合線來減低。把線延伸回去是另一種修正。",
        // EN (option C): A constant offset in the thermometer cancels when you subtract the starting temperature from another reading. The extrapolation corrects heat loss.
        "2": "溫度計若有固定的偏差，當你用另一個讀數減去起始溫度時就會抵消。外推修正的是熱損失。",
        // EN (option D): The end of the reaction is seen from the peak and from observations (no more bubbles). The extended line is read at the time of mixing, 150 s.
        "3": "反應何時結束，可從峰值和觀察（不再有氣泡）看出。延伸線是在混合的時刻 150 s 讀取的。",
      },
    },

    // ── lab-hess-law-q007 · short · exam · SL · Reactivity 1.1.4 · 2 marks
    "lab-hess-law-q007": {
      // EN: <p>A student does the Mg + HCl experiment in an open polystyrene cup with no lid and uses the highest temperature reached to find ΔT. State the effect of this on the calculated Δ<i>H</i>, and suggest one improvement to the method that would reduce the error.</p>
      stem: "<p>一名學生在沒有蓋的敞口聚苯乙烯杯中進行 Mg + HCl 實驗，並用所達到的最高溫度求 ΔT。陳述這對計算所得 Δ<i>H</i> 的影響，並提出一項可減少這項誤差的方法改善。</p>",
      hints: [
        // EN: Does heat loss make the highest temperature too high or too low? What does that do to <i>q</i>?
        "熱損失令最高溫度偏高還是偏低？這對 <i>q</i> 有甚麼影響？",
      ],
      // EN: <p>Heat is lost to the surroundings, so the highest temperature (and ΔT) is too low and the calculated Δ<i>H</i> is less negative (smaller in size) than the true value. Improvement: use a lid (more insulation), or plot temperature against time and extrapolate the cooling line back to the time of mixing.</p>
      answer: "<p>熱量散失到周圍環境，所以最高溫度（和 ΔT）偏低，計算所得的 Δ<i>H</i> 比真值較不負（大小偏小）。改善方法：使用杯蓋（加強絕熱），或繪畫溫度對時間的圖，並把冷卻線外推回混合的時刻。</p>",
      markscheme: [
        // EN: ΔT is too small / the calculated enthalpy change is less exothermic (less negative, smaller in magnitude) than the true value because heat is lost. Do not accept “the results are inaccurate”.
        "ΔT 偏小 / 計算所得的焓變比真值較不放熱（較不負，數值較小），因為有熱損失。不接受「結果不準確」。",
        // EN: A lid or better insulation; or extrapolation of the cooling line to the time of mixing; or a data logger to take readings more often. Accept any one.
        "杯蓋或更好的絕熱；或把冷卻線外推到混合的時刻；或用數據記錄器更頻密地取得讀數。接受任何一項。",
      ],
    },

    // ── lab-hess-law-q008 · mcq · foundation · SL · Reactivity 1.2.2 · 1 mark
    "lab-hess-law-q008": {
      // EN: <p>Experiment 1 uses magnesium and Experiment 2 uses magnesium oxide, each with hydrochloric acid. Which variable must be controlled to compare the two experiments fairly?</p>
      stem: "<p>實驗 1 使用鎂，實驗 2 使用氧化鎂，兩者各自與鹽酸反應。要公平地比較兩個實驗，必須控制以下哪個變量？</p>",
      options: [
        // EN: The mass of solid, which must be 0.20 g in both.
        "固體的質量，兩者都必須是 0.20 g。",
        // EN: The volume and concentration of the acid, and its starting temperature.
        "酸的體積和濃度，以及它的起始溫度。",
        // EN: The temperature rise.
        "溫度上升。",
        // EN: The amount of acid left over at the end.
        "結束時剩下的酸的量。",
      ],
      hints: [
        // EN: A controlled variable is one you keep the same on purpose. Which quantities would change the temperature rise for reasons unrelated to the solid?
        "控制變量是你有意保持不變的變量。哪些量會因與固體無關的原因而改變溫度上升？",
      ],
      // EN: <p>The acid volume and concentration (so the same mass of solution to warm and enough acid in excess) and the starting temperature should be the same. The mass of solid is chosen for each solid separately, and the temperature rise is the measured result.</p>
      solution: "<p>酸的體積和濃度（使要加熱的溶液質量相同，而且有足夠過量的酸）以及起始溫度應該相同。固體的質量要為每種固體分別選定，而溫度上升則是量度所得的結果。</p>",
      misconception: {
        // EN (option A): Mg and MgO have different molar masses, so equal masses are different amounts in moles. Δ<i>H</i> is per mole, so each mass is chosen to give a good temperature rise and is then converted to moles.
        "0": "Mg 和 MgO 的摩爾質量不同，所以相同的質量是不同的摩爾數。Δ<i>H</i> 是每摩爾計算的，所以每個質量都是為了得到良好的溫度上升而選定，然後再換算為摩爾數。",
        // EN (option C): The temperature rise is the thing you measure (the dependent variable). It is not controlled.
        "2": "溫度上升是你要量度的量（應變量）。它不是控制變量。",
        // EN (option D): That is a result of the amounts used, not something you set. What must be the same is the amount of acid you start with.
        "3": "那是所用用量的結果，不是你設定的。必須相同的是你一開始用的酸的量。",
      },
    },

    // ── lab-hess-law-q009 · numeric · exam · SL · Reactivity 1.2.2 · 2 marks
    "lab-hess-law-q009": {
      // EN: <p>A student finds Δ<i>H</i> = −466 kJ mol<sup>−1</sup> for <span class="chem">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span> and Δ<i>H</i> = −148 kJ mol<sup>−1</sup> for <span class="chem">MgO(s) + 2HCl(aq) -> MgCl2(aq) + H2O(l)</span>. The enthalpy change for <span class="chem">H2(g) + ½O2(g) -> H2O(l)</span> is −286 kJ mol<sup>−1</sup>. Calculate Δ<i>H</i> for <span class="chem">Mg(s) + ½O2(g) -> MgO(s)</span>, in kJ mol<sup>−1</sup>.</p>
      stem: "<p>一名學生求得 <span class=\"chem\">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span> 的 Δ<i>H</i> = −466 kJ mol<sup>−1</sup>，以及 <span class=\"chem\">MgO(s) + 2HCl(aq) -> MgCl2(aq) + H2O(l)</span> 的 Δ<i>H</i> = −148 kJ mol<sup>−1</sup>。<span class=\"chem\">H2(g) + ½O2(g) -> H2O(l)</span> 的焓變是 −286 kJ mol<sup>−1</sup>。計算 <span class=\"chem\">Mg(s) + ½O2(g) -> MgO(s)</span> 的 Δ<i>H</i>，以 kJ mol<sup>−1</sup> 表示。</p>",
      hints: [
        // EN: Keep the first equation, reverse the second, keep the third, and add the Δ<i>H</i> values.
        "保留第一條方程，反轉第二條，保留第三條，然後把 Δ<i>H</i> 值相加。",
      ],
      // EN: <div class="worked__math">Δ<i>H</i> = Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub> + Δ<i>H</i>(H<sub>2</sub>O)</div><div class="worked__math">= (−466) − (−148) + (−286) = −466 + 148 − 286 = <b>−604 kJ mol<sup>−1</sup></b></div><p>Reversing the MgO equation changes the sign of its Δ<i>H</i> from −148 to +148.</p>
      solution: "<div class=\"worked__math\">Δ<i>H</i> = Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub> + Δ<i>H</i>(H<sub>2</sub>O)</div><div class=\"worked__math\">= (−466) − (−148) + (−286) = −466 + 148 − 286 = <b>−604 kJ mol<sup>−1</sup></b></div><p>把 MgO 的方程反轉，它的 Δ<i>H</i> 就由 −148 變為 +148。</p>",
    },

    // ── lab-hess-law-q010 · mcq · exam · SL · Reactivity 1.2.2 · 1 mark
    "lab-hess-law-q010": {
      // EN: <p>Δ<i>H</i><sub>1</sub> = −460 ± 30 kJ mol<sup>−1</sup> and Δ<i>H</i><sub>2</sub> = −150 ± 10 kJ mol<sup>−1</sup>. What is the absolute uncertainty in the value of Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub>?</p>
      stem: "<p>Δ<i>H</i><sub>1</sub> = −460 ± 30 kJ mol<sup>−1</sup>，Δ<i>H</i><sub>2</sub> = −150 ± 10 kJ mol<sup>−1</sup>。Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub> 的值的絕對不確定度是多少？</p>",
      options: [
        // EN: ± 10 kJ mol<sup>−1</sup>
        "± 10 kJ mol<sup>−1</sup>",
        // EN: ± 20 kJ mol<sup>−1</sup>
        "± 20 kJ mol<sup>−1</sup>",
        // EN: ± 40 kJ mol<sup>−1</sup>
        "± 40 kJ mol<sup>−1</sup>",
        // EN: ± 300 kJ mol<sup>−1</sup>
        "± 300 kJ mol<sup>−1</sup>",
      ],
      hints: [
        // EN: For a sum or a difference, add the absolute uncertainties.
        "和或差要把絕對不確定度相加。",
      ],
      // EN: <p>Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub> = −460 − (−150) = −310 kJ mol<sup>−1</sup>. The absolute uncertainties add: 30 + 10 = ±40 kJ mol<sup>−1</sup>.</p>
      solution: "<p>Δ<i>H</i><sub>1</sub> − Δ<i>H</i><sub>2</sub> = −460 − (−150) = −310 kJ mol<sup>−1</sup>。絕對不確定度相加：30 + 10 = ±40 kJ mol<sup>−1</sup>。</p>",
      misconception: {
        // EN (option A): That is the uncertainty of Δ<i>H</i><sub>2</sub> only. Both values contribute to the uncertainty of the result.
        "0": "這只是 Δ<i>H</i><sub>2</sub> 的不確定度。兩個值都會影響結果的不確定度。",
        // EN (option B): Uncertainties do not subtract, even when the values do. A difference is less certain than either value, not more.
        "1": "即使數值相減，不確定度也不會相減。差的確定程度比兩個值各自都低，而不是更高。",
        // EN (option D): That mixes up the rules. Percentage uncertainties are added for products and quotients; for a sum or difference, add the absolute uncertainties.
        "3": "這混淆了規則。積和商是把百分不確定度相加；和或差則把絕對不確定度相加。",
      },
    },

    // ── lab-hess-law-q011 · numeric · exam · SL · Reactivity 1.2.2 · 2 marks
    "lab-hess-law-q011": {
      // EN: <p>In an experiment, the mass of magnesium is 0.25 ± 0.01 g, the volume of acid is 50.0 ± 0.5 cm<sup>3</sup> and the temperature change is 12.5 ± 0.2 °C. Δ<i>H</i> is calculated from −<i>mc</i>Δ<i>T</i> ÷ <i>n</i>, with <i>n</i> from the mass of Mg. Calculate the percentage uncertainty in Δ<i>H</i>.</p>
      stem: "<p>在一個實驗中，鎂的質量是 0.25 ± 0.01 g，酸的體積是 50.0 ± 0.5 cm<sup>3</sup>，溫度變化是 12.5 ± 0.2 °C。Δ<i>H</i> 由 −<i>mc</i>Δ<i>T</i> ÷ <i>n</i> 計算，其中 <i>n</i> 由 Mg 的質量求得。計算 Δ<i>H</i> 的百分不確定度。</p>",
      hints: [
        // EN: Δ<i>H</i> is a product and quotient of measured quantities, so add the percentage uncertainties.
        "Δ<i>H</i> 是量度所得各量的積和商，所以把百分不確定度相加。",
        // EN: Percentage uncertainty = absolute ÷ value × 100 for each of the three quantities.
        "三個量各自的百分不確定度 = 絕對不確定度 ÷ 數值 × 100。",
      ],
      // EN: <div class="worked__math">mass: 0.01 ÷ 0.25 × 100 = 4.0 %</div><div class="worked__math">volume (mass of solution): 0.5 ÷ 50.0 × 100 = 1.0 %</div><div class="worked__math">ΔT: 0.2 ÷ 12.5 × 100 = 1.6 %</div><div class="worked__math">total = 4.0 + 1.0 + 1.6 = <b>6.6 %</b></div><p>The mass of magnesium gives the biggest contribution. A larger mass of Mg would reduce it.</p>
      solution: "<div class=\"worked__math\">質量：0.01 ÷ 0.25 × 100 = 4.0 %</div><div class=\"worked__math\">體積（溶液的質量）：0.5 ÷ 50.0 × 100 = 1.0 %</div><div class=\"worked__math\">ΔT：0.2 ÷ 12.5 × 100 = 1.6 %</div><div class=\"worked__math\">總和 = 4.0 + 1.0 + 1.6 = <b>6.6 %</b></div><p>鎂的質量的貢獻最大。使用較大質量的 Mg 可以減低它。</p>",
    },

    // ── lab-hess-law-q012 · numeric · exam · SL · Reactivity 1.2.2 · 1 mark
    "lab-hess-law-q012": {
      // EN: <p>A student’s result for the enthalpy change of <span class="chem">Mg(s) + ½O2(g) -> MgO(s)</span> is −595 kJ mol<sup>−1</sup>. The textbook value is −602 kJ mol<sup>−1</sup>. Calculate the percentage error.</p>
      stem: "<p>一名學生求得 <span class=\"chem\">Mg(s) + ½O2(g) -> MgO(s)</span> 的焓變結果是 −595 kJ mol<sup>−1</sup>。課本值是 −602 kJ mol<sup>−1</sup>。計算百分誤差。</p>",
      hints: [
        // EN: Percentage error = |experimental − textbook| ÷ |textbook| × 100.
        "百分誤差 = |實驗值 − 課本值| ÷ |課本值| × 100。",
      ],
      // EN: <div class="worked__math">% error = |−595 − (−602)| ÷ 602 × 100 = 7 ÷ 602 × 100 = 1.16 %</div><p>About <strong>1.2 %</strong>. If the percentage uncertainty of the result is larger than this, the difference can be explained by uncertainty alone.</p>
      solution: "<div class=\"worked__math\">% 誤差 = |−595 − (−602)| ÷ 602 × 100 = 7 ÷ 602 × 100 = 1.16 %</div><p>約 <strong>1.2 %</strong>。如果結果的百分不確定度比這個數值大，這個差異單憑不確定度便可以解釋。</p>",
    },

    // ── lab-hess-law-q013 · multi · challenge · SL · Reactivity 1.2.2 · 2 marks
    "lab-hess-law-q013": {
      // EN: <p>Which of these would make the measured Δ<i>H</i> for <span class="chem">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span> <strong>less negative</strong> than the true value? Select all that apply.</p>
      stem: "<p>以下哪些情況會令 <span class=\"chem\">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span> 的量度 Δ<i>H</i> 比真值<strong>較不負</strong>？選出所有適用的選項。</p>",
      options: [
        // EN: Some heat is lost to the room before the highest temperature is reached.
        "在達到最高溫度前，有些熱量散失到室內。",
        // EN: The magnesium ribbon is covered with a layer of magnesium oxide, which is weighed as if it were magnesium.
        "鎂帶表面覆蓋着一層氧化鎂，並被當作鎂來稱量。",
        // EN: The specific heat capacity of the solution is lower than the 4.18 J g<sup>−1</sup> K<sup>−1</sup> used in the calculation.
        "溶液的比熱容量比計算中所用的 4.18 J g<sup>−1</sup> K<sup>−1</sup> 低。",
        // EN: The thermometer is read to the nearest half division, sometimes a little above and sometimes a little below the true reading.
        "溫度計讀至最接近的半格，有時比真讀數稍高，有時稍低。",
      ],
      hints: [
        // EN: Decide for each whether ΔT, or the amount of magnesium that really reacted, is too small or too large in the calculation.
        "逐項判斷：在計算中，ΔT 或實際起反應的鎂的量是偏小還是偏大。",
      ],
      // EN: <p>Heat loss lowers the highest temperature, so <i>q</i> and the size of Δ<i>H</i> are too small. An oxide coat means the true amount of Mg is less than the mass suggests, and the oxide gives out less energy per gram, so Δ<i>H</i> per mole of Mg is too small in size. A lower real heat capacity makes the calculated value too negative, and reading to half a division is random.</p>
      solution: "<p>熱損失令最高溫度偏低，所以 <i>q</i> 和 Δ<i>H</i> 的大小都偏小。氧化物外層表示鎂的真正量比質量所顯示的少，而氧化物每克釋出的能量較少，所以每摩爾 Mg 的 Δ<i>H</i> 大小偏小。真正的熱容量較低，會令計算值過於負，而讀至半格則是隨機誤差。</p>",
      misconception: {
        // EN (option C): If the true heat capacity is lower, the real <i>q</i> is smaller than the calculated one, so the calculated Δ<i>H</i> is more negative than the true value, not less.
        "2": "如果真正的熱容量較低，真正的 <i>q</i> 比計算所得的小，所以計算所得的 Δ<i>H</i> 比真值更負，而不是較不負。",
        // EN (option D): This is a random error: it scatters results both ways and does not shift the mean in one direction.
        "3": "這是隨機誤差：它令結果向兩個方向散布，不會使平均值偏向某一方向。",
      },
    },

    // ── lab-hess-law-q014 · mcq · exam · AHL · Reactivity 1.2.3 · 1 mark
    "lab-hess-law-q014": {
      // EN: <p>Which equation represents the standard enthalpy of formation of magnesium oxide?</p>
      stem: "<p>以下哪條方程代表氧化鎂的標準生成焓？</p>",
      options: [
        // EN: <span class="chem">Mg(s) + ½O2(g) -> MgO(s)</span>
        "<span class=\"chem\">Mg(s) + ½O2(g) -> MgO(s)</span>",
        // EN: <span class="chem">2Mg(s) + O2(g) -> 2MgO(s)</span>
        "<span class=\"chem\">2Mg(s) + O2(g) -> 2MgO(s)</span>",
        // EN: <span class="chem">Mg(g) + O(g) -> MgO(s)</span>
        "<span class=\"chem\">Mg(g) + O(g) -> MgO(s)</span>",
        // EN: <span class="chem">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span>
        "<span class=\"chem\">Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)</span>",
      ],
      hints: [
        // EN: One mole of the compound, formed from its elements in their standard states.
        "1 摩爾化合物，由處於標準狀態的元素生成。",
      ],
      // EN: <p>The enthalpy of formation is the enthalpy change when one mole of a compound forms from its elements in their standard states: <span class="chem">Mg(s) + ½O2(g) -> MgO(s)</span>. This is the reaction found in the lab by Hess’s law; the textbook value is about −602 kJ mol<sup>−1</sup>.</p>
      solution: "<p>生成焓是 1 摩爾化合物由處於標準狀態的元素生成時的焓變：<span class=\"chem\">Mg(s) + ½O2(g) -> MgO(s)</span>。這就是實驗中利用赫斯定律求得的反應；課本值約為 −602 kJ mol<sup>−1</sup>。</p>",
      misconception: {
        // EN (option B): This forms two moles. Enthalpy of formation is for the formation of one mole of the compound.
        "1": "這生成了兩摩爾。生成焓是指生成 1 摩爾化合物。",
        // EN (option C): The elements must be in their standard states: magnesium is a solid and oxygen is a diatomic gas, not separate gaseous atoms.
        "2": "元素必須處於標準狀態：鎂是固體，氧是雙原子氣體，而不是分開的氣態原子。",
        // EN (option D): This is one of the reactions measured in the experiment. It does not form MgO from its elements.
        "3": "這是實驗中量度的其中一個反應。它不是由元素生成 MgO。",
      },
    },

  }
});
