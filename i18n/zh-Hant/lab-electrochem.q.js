/* lab-electrochem — zh-Hant question translations for IB Chem Lab.
   Each field has the English above it as a comment. Fill in the "" values; "" means "not translated yet".
   Keep every tag, number, formula and unit. Do not translate numeric answers or option order.
   Markscheme points and model answers are shown in English with your translation underneath.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('zh-Hant', 'lab-electrochem', {
  questions: {

    // ── lab-electrochem-q001 · mcq · foundation · SL · Reactivity 3.2.6 · 1 mark
    "lab-electrochem-q001": {
      // EN: <p>In a voltaic cell, a salt bridge joins the two half-cells. What is its main function?</p>
      stem: "<p>在伏打電池中，鹽橋連接兩個半電池。它的主要功能是甚麼？</p>",
      options: [
        // EN: It lets electrons travel from one half-cell to the other.
        "讓電子由一個半電池移到另一個半電池。",
        // EN: It lets ions move between the half-cells, so that charge does not build up and the circuit is complete.
        "讓離子在半電池之間移動，使電荷不會積聚，電路也得以完整。",
        // EN: It supplies the electrons that flow round the circuit.
        "供應在電路中流動的電子。",
        // EN: It increases the voltage of the cell.
        "提高電池的電壓。",
      ],
      hints: [
        // EN: What carries the charge through the solutions, and what would happen to the charge in each beaker without a bridge?
        "是甚麼在溶液中攜帶電荷？如果沒有鹽橋，每個燒杯中的電荷會怎樣？",
      ],
      // EN: <p>Electrons flow through the external wire. Ions flow through the salt bridge: anions towards the anode half-cell and cations towards the cathode half-cell. This stops positive charge building up around the anode and negative charge around the cathode, so the reaction can continue.</p>
      solution: "<p>電子經外部導線流動。離子經鹽橋流動：陰離子移向陽極半電池，陽離子移向陰極半電池。這樣可防止陽極周圍積聚正電荷、陰極周圍積聚負電荷，使反應得以持續。</p>",
      misconception: {
        // EN (option A): Electrons move only in the metal wire. In the solutions and the salt bridge, the charge is carried by ions.
        "0": "電子只在金屬導線中移動。在溶液和鹽橋中，電荷由離子攜帶。",
        // EN (option C): The electrons come from the metal that is oxidized at the anode, not from the salt bridge.
        "2": "電子來自在陽極被氧化的金屬，而不是來自鹽橋。",
        // EN (option D): The salt bridge completes the circuit. The voltage is set by the two half-cells, not by the bridge.
        "3": "鹽橋使電路完整。電壓由兩個半電池決定，而不是由鹽橋決定。",
      },
    },

    // ── lab-electrochem-q002 · mcq · foundation · SL · Reactivity 3.2.5, 3.2.6 · 1 mark
    "lab-electrochem-q002": {
      // EN: <p>A voltaic cell is made from zinc in <span class="chem">Zn^2+(aq)</span> and copper in <span class="chem">Cu^2+(aq)</span>, joined by a salt bridge and a wire through a voltmeter. Zinc is more reactive than copper. Which statement is correct?</p>
      stem: "<p>以 <span class=\"chem\">Zn^2+(aq)</span> 中的鋅和 <span class=\"chem\">Cu^2+(aq)</span> 中的銅組成伏打電池，以鹽橋和一條經過電壓計的導線連接。鋅比銅活潑。下列哪項陳述正確？</p>",
      options: [
        // EN: Copper is the anode, and it is the negative electrode.
        "銅是陽極，也是負極。",
        // EN: Electrons flow through the salt bridge from the copper half-cell to the zinc half-cell.
        "電子經鹽橋由銅半電池流向鋅半電池。",
        // EN: Zinc is the cathode, where zinc ions are reduced.
        "鋅是陰極，鋅離子在那裏被還原。",
        // EN: Electrons flow through the wire from the zinc electrode to the copper electrode.
        "電子經導線由鋅電極流向銅電極。",
      ],
      hints: [
        // EN: Oxidation happens at the anode. Which metal is oxidized?
        "氧化發生在陽極。哪一種金屬被氧化？",
      ],
      // EN: <p>Zinc is oxidized: <span class="chem">Zn(s) -> Zn^2+(aq) + 2e-</span>, so zinc is the anode (negative electrode). The electrons travel through the external wire to the copper, where <span class="chem">Cu^2+(aq) + 2e- -> Cu(s)</span>, so copper is the cathode (positive electrode).</p>
      solution: "<p>鋅被氧化：<span class=\"chem\">Zn(s) -> Zn^2+(aq) + 2e-</span>，所以鋅是陽極（負極）。電子經外部導線流向銅，在那裏 <span class=\"chem\">Cu^2+(aq) + 2e- -> Cu(s)</span>，所以銅是陰極（正極）。</p>",
      misconception: {
        // EN (option A): The more reactive metal, zinc, is oxidized, so zinc is the anode. Copper ions are reduced at the copper cathode.
        "0": "較活潑的金屬鋅被氧化，所以鋅是陽極。銅離子在銅陰極被還原。",
        // EN (option B): Electrons never enter the salt bridge. They go through the wire, and ions move in the bridge.
        "1": "電子從不進入鹽橋。它們經過導線，而離子在鹽橋中移動。",
        // EN (option C): Reduction takes place at the cathode, but it is copper(II) ions that are reduced here. Zinc metal is oxidized at the anode.
        "2": "還原確實發生在陰極，但這裏被還原的是銅(II)離子。鋅金屬是在陽極被氧化。",
      },
    },

    // ── lab-electrochem-q003 · mcq · exam · SL · Reactivity 3.2.3, 3.2.6 · 1 mark
    "lab-electrochem-q003": {
      // EN: <p>A student builds two cells with 1.0 mol dm<sup>−3</sup> solutions and a salt bridge. In each, the red (+) lead of a digital voltmeter is connected to the first metal named. The voltmeter reads positive when the red lead is on the positive electrode.</p><div class="table-scroll"><table class="data"><caption>Voltmeter readings</caption><thead><tr><th scope="col">Red lead on / black lead on</th><th scope="col" class="num">Reading / V</th></tr></thead><tbody><tr><td>Cu / Fe</td><td class="num">+0.78</td></tr><tr><td>Fe / Zn</td><td class="num">+0.31</td></tr></tbody></table></div><p>Which row gives the three metals in order of decreasing reactivity?</p>
      stem: "<p>一名學生用 1.0 mol dm<sup>−3</sup> 溶液和鹽橋組成兩個電池。在每個電池中，數字電壓計的紅色 (+) 導線都接在先提到的那種金屬上。當紅色導線接在正極上，電壓計讀數為正。</p><div class=\"table-scroll\"><table class=\"data\"><caption>電壓計讀數</caption><thead><tr><th scope=\"col\">紅色導線接在 / 黑色導線接在</th><th scope=\"col\" class=\"num\">讀數 / V</th></tr></thead><tbody><tr><td>Cu / Fe</td><td class=\"num\">+0.78</td></tr><tr><td>Fe / Zn</td><td class=\"num\">+0.31</td></tr></tbody></table></div><p>哪一行按活潑性遞減的次序列出這三種金屬？</p>",
      options: [
        // EN: Zn, Fe, Cu
        "Zn、Fe、Cu",
        // EN: Cu, Fe, Zn
        "Cu、Fe、Zn",
        // EN: Fe, Zn, Cu
        "Fe、Zn、Cu",
        // EN: Zn, Cu, Fe
        "Zn、Cu、Fe",
      ],
      hints: [
        // EN: A positive reading means the lead on the first metal is on the positive electrode (the cathode). The more reactive metal is the negative electrode (the anode).
        "讀數為正，表示接在第一種金屬上的導線接在正極（陰極）上。較活潑的金屬是負極（陽極）。",
      ],
      // EN: <p>Cell 1: copper is positive (cathode), so iron is the anode: Fe is more reactive than Cu. Cell 2: iron is positive (cathode), so zinc is the anode: Zn is more reactive than Fe.</p><div class="worked__math">Zn &gt; Fe &gt; Cu</div>
      solution: "<p>電池 1：銅是正極（陰極），所以鐵是陽極：Fe 比 Cu 活潑。電池 2：鐵是正極（陰極），所以鋅是陽極：Zn 比 Fe 活潑。</p><div class=\"worked__math\">Zn &gt; Fe &gt; Cu</div>",
      misconception: {
        // EN (option B): This is the reverse order. A positive reading means the red lead is on the positive electrode, which is the less reactive metal.
        "1": "這個次序剛好相反。讀數為正，表示紅色導線接在正極上，而正極是較不活潑的金屬。",
        // EN (option C): In the second cell iron is the positive electrode, so it is the less reactive of iron and zinc.
        "2": "在第二個電池中，鐵是正極，所以在鐵和鋅之中，鐵較不活潑。",
        // EN (option D): In the first cell copper is the positive electrode and iron the negative one, so iron is more reactive than copper.
        "3": "在第一個電池中，銅是正極，鐵是負極，所以鐵比銅活潑。",
      },
    },

    // ── lab-electrochem-q004 · numeric · exam · SL · Tool 3: uncertainties · 1 mark
    "lab-electrochem-q004": {
      // EN: <p>A digital voltmeter shows 0.74 V for an iron–copper cell. The uncertainty of the voltmeter is ±0.01 V. Calculate the percentage uncertainty of this reading.</p>
      stem: "<p>數字電壓計顯示某個鐵銅電池的電壓為 0.74 V。電壓計的不確定度為 ±0.01 V。計算這個讀數的百分不確定度。</p>",
      hints: [
        // EN: Percentage uncertainty = absolute uncertainty ÷ measured value × 100.
        "百分不確定度 = 絕對不確定度 ÷ 測量值 × 100。",
      ],
      // EN: <div class="worked__math">% uncertainty = 0.01 ÷ 0.74 × 100 = 1.35 %</div><p>About <strong>1.4 %</strong> (or 1 % to one significant figure).</p>
      solution: "<div class=\"worked__math\">百分不確定度 = 0.01 ÷ 0.74 × 100 = 1.35 %</div><p>約 <strong>1.4 %</strong>（取一位有效數字則為 1 %）。</p>",
    },

    // ── lab-electrochem-q005 · short · exam · SL · Reactivity 3.2.6 · 2 marks
    "lab-electrochem-q005": {
      // EN: <p>A student sets up a zinc–copper cell but forgets the salt bridge. The voltmeter reads 0.00 V. Explain this reading.</p>
      stem: "<p>一名學生裝置鋅銅電池，但忘了接上鹽橋。電壓計讀數為 0.00 V。解釋 (explain) 這個讀數。</p>",
      hints: [
        // EN: Think about the ions in each beaker once electrons have left one electrode and arrived at the other.
        "想想當電子離開一個電極並到達另一個電極後，每個燒杯中的離子會怎樣。",
      ],
      // EN: <p>Without the salt bridge the circuit is not complete: ions cannot move between the half-cells. As soon as a few electrons move, charge builds up in each half-cell (positive around the anode, negative around the cathode), which stops any more electrons flowing, so there is no sustained current and no voltage is measured.</p>
      answer: "<p>沒有鹽橋，電路並不完整：離子不能在半電池之間移動。只要有少量電子移動，每個半電池就會積聚電荷（陽極周圍帶正電荷，陰極周圍帶負電荷），使電子不能再繼續流動，所以沒有持續的電流，也量度不到電壓。</p>",
      markscheme: [
        // EN: The circuit is incomplete / there is no path for ions to move between the half-cells.
        "電路不完整／離子沒有途徑在半電池之間移動。",
        // EN: Charge would build up in each half-cell (excess positive ions near the anode, excess negative charge near the cathode), so the reaction cannot continue / no current flows. Accept: ions cannot flow to balance the charge.
        "每個半電池中會積聚電荷（陽極附近有過多的正離子，陰極附近有過多的負電荷），所以反應不能繼續／沒有電流流動。接受：離子不能流動以平衡電荷。",
      ],
    },

    // ── lab-electrochem-q006 · mcq · foundation · SL · Tool 1: safety · 1 mark
    "lab-electrochem-q006": {
      // EN: <p>A student prepares voltaic cells with solutions of copper(II) sulfate and silver nitrate. Which precaution is the most appropriate?</p>
      stem: "<p>一名學生用硫酸銅(II)和硝酸銀溶液製備伏打電池。哪一項預防措施最適當？</p>",
      options: [
        // EN: Hold the metal strips with bare hands, because the solutions are only at 1.0 mol dm<sup>−3</sup>.
        "徒手拿金屬片，因為溶液的濃度只有 1.0 mol dm<sup>−3</sup>。",
        // EN: Heat the solutions to make the voltage steadier.
        "加熱溶液，使電壓較穩定。",
        // EN: Wear eye protection, avoid skin contact, and wash hands afterwards. Collect the used solutions for disposal.
        "戴上護眼罩，避免接觸皮膚，事後洗手。把用過的溶液收集起來處理。",
        // EN: Pour the leftover silver nitrate solution down the sink with plenty of water.
        "用大量水把剩餘的硝酸銀溶液倒進水槽。",
      ],
      hints: [
        // EN: Think about the hazards of the solutions, and what is done with metal ions that are harmful to the environment.
        "想想這些溶液有甚麼危害，以及對環境有害的金屬離子應如何處理。",
      ],
      // EN: <p>Eye protection, avoiding skin contact, washing hands and collecting waste solutions are the sensible precautions. Heating is unnecessary, and metal-ion solutions should not go down the drain.</p>
      solution: "<p>戴護眼罩、避免接觸皮膚、洗手和收集廢液，都是合理的預防措施。加熱沒有必要，而含金屬離子的溶液不應倒進排水口。</p>",
      misconception: {
        // EN (option A): Copper(II) sulfate is harmful and silver nitrate stains skin and is corrosive to the eyes, even at 1.0 mol dm<sup>−3</sup>. Avoid skin contact.
        "0": "硫酸銅(II)有害，硝酸銀會把皮膚染黑，對眼睛有腐蝕性，即使濃度只有 1.0 mol dm<sup>−3</sup> 也是這樣。要避免接觸皮膚。",
        // EN (option B): Heating is unnecessary and adds a hazard. It would also change the voltage, because a cell voltage depends on temperature.
        "1": "加熱沒有必要，還會增加危險。加熱也會改變電壓，因為電池電壓取決於溫度。",
        // EN (option D): Silver compounds are toxic to aquatic life. The leftover solution is collected for disposal, not poured down the sink.
        "3": "銀的化合物對水生生物有毒。剩餘的溶液應收集起來處理，不可倒進水槽。",
      },
    },

    // ── lab-electrochem-q007 · short · exam · SL · Tool 1: variables · 2 marks
    "lab-electrochem-q007": {
      // EN: <p>A student measures the voltage of several voltaic cells, each made from two different metals, to compare the reactivity of the metals. State <strong>two</strong> variables that must be controlled, and how each is controlled.</p>
      stem: "<p>一名學生量度數個伏打電池的電壓，每個電池由兩種不同的金屬組成，目的是比較這些金屬的活潑性。寫出 (state) <strong>兩個</strong>必須控制的變量，以及各自如何控制。</p>",
      hints: [
        // EN: The independent variable is the pair of metals. What else changes the voltage of a cell?
        "自變量是金屬的配對。還有甚麼會改變電池的電壓？",
      ],
      // EN: <p>Concentration of the metal-ion solutions: use 1.0 mol dm<sup>−3</sup> for every half-cell (made up from the same stock solutions). Temperature: do all measurements at room temperature (or in a water bath at the same temperature). Also acceptable: the same type of salt bridge (the same KNO<sub>3</sub> solution), surface area / cleaning of the electrodes, the same voltmeter.</p>
      answer: "<p>金屬離子溶液的濃度：每個半電池都使用 1.0 mol dm<sup>−3</sup>（由同一批儲備溶液配製）。溫度：所有測量都在室溫下進行（或在溫度相同的水浴中進行）。也可接受：使用相同種類的鹽橋（相同的 KNO<sub>3</sub> 溶液）、電極的表面積／清潔方式、使用同一個電壓計。</p>",
      markscheme: [
        // EN: Concentration of the ion solutions kept the same, for example all 1.0 mol dm<sup>−3</sup>. (Do not accept: “amount of solution” alone.)
        "離子溶液的濃度保持不變，例如全部為 1.0 mol dm<sup>−3</sup>。（不接受：只寫「溶液的量」。）",
        // EN: A second controlled variable with a method, for example temperature (same room temperature), the same salt bridge solution, the same voltmeter or the electrodes cleaned in the same way.
        "第二個控制變量及其方法，例如溫度（相同的室溫）、相同的鹽橋溶液、同一個電壓計，或以相同方式清潔電極。",
      ],
    },

    // ── lab-electrochem-q008 · short · exam · SL · Tool 1: evaluation · 2 marks
    "lab-electrochem-q008": {
      // EN: <p>A student finds that the voltage readings for a magnesium–copper cell are different every time the cell is set up, and the voltmeter reading drifts for the first half minute. Suggest <strong>two</strong> changes to the method that would make the results more reliable, and say why each helps.</p>
      stem: "<p>一名學生發現，鎂銅電池每次裝置後的電壓讀數都不同，而且電壓計的讀數在最初半分鐘內不斷漂移。提出 (suggest) <strong>兩項</strong>方法上的改動，使結果更可靠，並說明每項為何有幫助。</p>",
      hints: [
        // EN: Magnesium ribbon is covered by a layer of oxide. Which kind of error does repeating and averaging reduce?
        "鎂帶表面有一層氧化物。重複測量和取平均值能減少哪一種誤差？",
      ],
      // EN: <p>Clean the metal strips with emery paper before use: this removes the oxide layer, which otherwise lowers and varies the voltage. Wait for the reading to settle and repeat each measurement with fresh solutions and a fresh salt bridge, then take a mean: this reduces random errors. (Also acceptable: use the same concentration and temperature each time; use a high-resistance digital voltmeter and connect for the same time before reading.)</p>
      answer: "<p>使用前用砂紙擦淨金屬片：這會除去氧化物層，否則它會使電壓偏低而且不穩定。等待讀數穩定，並以新的溶液和新的鹽橋重複每次測量，然後取平均值：這樣可減少隨機誤差。（也可接受：每次使用相同的濃度和溫度；使用高電阻的數字電壓計，並在讀數前連接相同的時間。）</p>",
      markscheme: [
        // EN: A change that removes a source of error, such as cleaning the electrodes (removing the oxide film), with a reason.
        "一項能消除某個誤差來源的改動，例如清潔電極（除去氧化物薄膜），並附理由。",
        // EN: A second, different change, such as repeating the readings and taking a mean (reduces random error), using fresh salt bridge and solutions, or waiting for a steady reading, with a reason. Do not accept: “be more careful” or “use more accurate equipment”.
        "第二項不同的改動，例如重複讀數並取平均值（減少隨機誤差）、使用新的鹽橋和溶液，或等待讀數穩定，並附理由。不接受：「更加小心」或「使用更準確的儀器」。",
      ],
    },

    // ── lab-electrochem-q009 · mcq · challenge · SL · Reactivity 3.2.6 (extension, not required by the guide) · 1 mark
    "lab-electrochem-q009": {
      // EN: <p>A zinc–copper cell with both solutions at 1.0 mol dm<sup>−3</sup> gives 1.06 V. The copper(II) sulfate solution is then diluted to 0.010 mol dm<sup>−3</sup>, and nothing else is changed. The cell reaction is <span class="chem">Zn(s) + Cu^2+(aq) -> Zn^2+(aq) + Cu(s)</span>. What happens to the voltage?</p>
      stem: "<p>兩種溶液的濃度均為 1.0 mol dm<sup>−3</sup> 的鋅銅電池，電壓為 1.06 V。然後把硫酸銅(II)溶液稀釋至 0.010 mol dm<sup>−3</sup>，其他一切不變。電池反應是 <span class=\"chem\">Zn(s) + Cu^2+(aq) -> Zn^2+(aq) + Cu(s)</span>。電壓會有甚麼變化？</p>",
      options: [
        // EN: It increases, because there are fewer copper ions to accept electrons.
        "上升，因為接受電子的銅離子較少。",
        // EN: It decreases, because the reaction is less strongly driven forwards when there are fewer <span class="chem">Cu^2+</span> ions.
        "下降，因為 <span class=\"chem\">Cu^2+</span> 離子較少時，反應向正方向進行的驅動力較弱。",
        // EN: It stays the same, because the metals have not changed.
        "不變，因為金屬沒有改變。",
        // EN: It becomes negative, because copper becomes the anode.
        "變成負值，因為銅變成陽極。",
      ],
      hints: [
        // EN: Use Le Chatelier’s principle on the cell reaction: what does removing a reactant do to the position of equilibrium?
        "對電池反應應用勒沙特列原理：移去反應物會使平衡位置怎樣移動？",
      ],
      // EN: <p>Lowering the concentration of a reactant (<span class="chem">Cu^2+</span>) pushes the reaction less far towards the products, so the cell voltage is lower than 1.06 V. It is still positive, and zinc is still the anode. The quantitative relationship (the Nernst equation) is not in the IB course; only this trend is a sensible prediction.</p>
      solution: "<p>降低反應物 (<span class=\"chem\">Cu^2+</span>) 的濃度，使反應向生成物方向進行的程度較低，所以電池電壓低於 1.06 V。電壓仍是正值，鋅仍是陽極。定量的關係（能斯特方程）不屬於 IB 課程；只有這個趨勢是合理的預測。</p>",
      misconception: {
        // EN (option A): Fewer reactant ions make the forward reaction less favourable, so the voltage falls.
        "0": "反應物離子減少，使正向反應較不有利，所以電壓下降。",
        // EN (option C): The standard potential belongs to the metals, but the actual cell voltage also depends on the concentrations of the ions.
        "2": "標準電勢屬於金屬本身，但實際的電池電壓也取決於離子的濃度。",
        // EN (option D): Zinc is still much more reactive than copper in dilute solution. The voltage falls a little, but zinc remains the anode.
        "3": "在稀溶液中，鋅仍然比銅活潑得多。電壓稍為下降，但鋅仍是陽極。",
      },
    },

    // ── lab-electrochem-q010 · numeric · foundation · AHL · Reactivity 3.2.13 · 1 mark
    "lab-electrochem-q010": {
      // EN: <p>A cell is made from magnesium in <span class="chem">Mg^2+(aq)</span> and silver in <span class="chem">Ag+(aq)</span> under standard conditions. Use the textbook values E<sup>⦵</sup>(<span class="chem">Mg^2+/Mg</span>) = −2.37 V and E<sup>⦵</sup>(<span class="chem">Ag+/Ag</span>) = +0.80 V. Calculate E<sup>⦵</sup><sub>cell</sub> in V.</p>
      stem: "<p>在標準條件下，以 <span class=\"chem\">Mg^2+(aq)</span> 中的鎂和 <span class=\"chem\">Ag+(aq)</span> 中的銀組成電池。使用課本數值 E<sup>⦵</sup>(<span class=\"chem\">Mg^2+/Mg</span>) = −2.37 V 和 E<sup>⦵</sup>(<span class=\"chem\">Ag+/Ag</span>) = +0.80 V。計算 (calculate) E<sup>⦵</sup><sub>cell</sub>，以 V 為單位。</p>",
      hints: [
        // EN: E<sup>⦵</sup><sub>cell</sub> = E<sup>⦵</sup>(cathode) − E<sup>⦵</sup>(anode). Which half-cell is the cathode?
        "E<sup>⦵</sup><sub>cell</sub> = E<sup>⦵</sup>(陰極) − E<sup>⦵</sup>(陽極)。哪一個半電池是陰極？",
      ],
      // EN: <div class="worked__math">Cathode: Ag (+0.80 V). Anode: Mg (−2.37 V).</div><div class="worked__math">E<sup>⦵</sup><sub>cell</sub> = +0.80 − (−2.37) = <b>+3.17 V</b></div><p>Do not multiply the silver value by 2: E<sup>⦵</sup> does not depend on how many moles of electrons the equation shows.</p>
      solution: "<div class=\"worked__math\">陰極：Ag (+0.80 V)。陽極：Mg (−2.37 V)。</div><div class=\"worked__math\">E<sup>⦵</sup><sub>cell</sub> = +0.80 − (−2.37) = <b>+3.17 V</b></div><p>不要把銀的數值乘以 2：E<sup>⦵</sup> 與方程式顯示多少摩爾電子無關。</p>",
    },

    // ── lab-electrochem-q011 · mcq · exam · AHL · Reactivity 3.2.13, Tool 3 · 1 mark
    "lab-electrochem-q011": {
      // EN: <p>A student measures a zinc–copper cell with 1.0 mol dm<sup>−3</sup> solutions at room temperature. Three readings are 1.05 V, 1.07 V and 1.06 V (voltmeter uncertainty ±0.01 V). The textbook value of E<sup>⦵</sup><sub>cell</sub> is 1.10 V. Which conclusion is best?</p>
      stem: "<p>一名學生在室溫下量度使用 1.0 mol dm<sup>−3</sup> 溶液的鋅銅電池。三個讀數為 1.05 V、1.07 V 和 1.06 V（電壓計不確定度 ±0.01 V）。E<sup>⦵</sup><sub>cell</sub> 的課本數值是 1.10 V。哪一個結論最恰當？</p>",
      options: [
        // EN: The measured value agrees with the textbook value within the uncertainty of the voltmeter.
        "測量值在電壓計的不確定度範圍內與課本數值吻合。",
        // EN: The textbook value must be wrong, because the three readings agree with each other.
        "課本數值一定是錯的，因為三個讀數互相吻合。",
        // EN: The difference is caused by random errors, because it is smaller than 5 %.
        "差異是由隨機誤差造成的，因為它小於 5 %。",
        // EN: The mean, 1.06 V, is about 3.6 % below the textbook value. This is larger than the 0.9 % uncertainty, so a systematic error is likely.
        "平均值 1.06 V 比課本數值低約 3.6 %。這大於 0.9 % 的不確定度，所以很可能存在系統誤差。",
      ],
      hints: [
        // EN: Calculate the percentage difference from the textbook value and the percentage uncertainty of the mean, and compare them.
        "計算與課本數值的百分差異和平均值的百分不確定度，然後比較兩者。",
      ],
      // EN: <div class="worked__math">mean = (1.05 + 1.07 + 1.06) ÷ 3 = 1.06 V</div><div class="worked__math">% difference = (1.10 − 1.06) ÷ 1.10 × 100 = 3.6 %</div><div class="worked__math">% uncertainty = 0.01 ÷ 1.06 × 100 = 0.9 %</div><p>The difference is bigger than the uncertainty and the readings agree with each other, so there is a systematic error: for example concentrations that are not exactly 1.0 mol dm<sup>−3</sup>, a surface film on the zinc, or a junction effect at the salt bridge.</p>
      solution: "<div class=\"worked__math\">平均值 = (1.05 + 1.07 + 1.06) ÷ 3 = 1.06 V</div><div class=\"worked__math\">百分差異 = (1.10 − 1.06) ÷ 1.10 × 100 = 3.6 %</div><div class=\"worked__math\">百分不確定度 = 0.01 ÷ 1.06 × 100 = 0.9 %</div><p>差異大於不確定度，而且各讀數互相吻合，所以存在系統誤差：例如濃度並非剛好是 1.0 mol dm<sup>−3</sup>、鋅表面有一層薄膜，或鹽橋處的接界效應。</p>",
      misconception: {
        // EN (option A): The mean is 0.04 V below the textbook value, which is more than the ±0.01 V uncertainty of the voltmeter. It is not within the uncertainty.
        "0": "平均值比課本數值低 0.04 V，這大於電壓計 ±0.01 V 的不確定度。它不在不確定度範圍之內。",
        // EN (option B): Good agreement between repeats shows that random errors are small. It does not show that the textbook value is wrong.
        "1": "重複測量的結果吻合，只說明隨機誤差很小，並不表示課本數值是錯的。",
        // EN (option C): The size of the difference alone does not tell you the type of error. Compare it with the percentage uncertainty. Repeats that agree closely suggest a systematic error.
        "2": "單憑差異的大小，並不能判斷誤差的類型。要把它與百分不確定度比較。重複測量結果十分接近，顯示可能存在系統誤差。",
      },
    },

    // ── lab-electrochem-q012 · mcq · exam · AHL · Reactivity 3.2.15, 3.2.16 · 1 mark
    "lab-electrochem-q012": {
      // EN: <p>Copper(II) sulfate solution is electrolysed using two copper electrodes. After 20 minutes, which statement describes the result?</p>
      stem: "<p>以兩個銅電極電解硫酸銅(II)溶液。20 分鐘後，哪一項陳述描述了結果？</p>",
      options: [
        // EN: The cathode gains mass, the anode loses a similar mass, and the solution stays blue.
        "陰極質量增加，陽極減少相近的質量，溶液仍是藍色。",
        // EN: The cathode gains mass, the anode does not change, and oxygen forms at the anode.
        "陰極質量增加，陽極沒有改變，並且在陽極形成氧。",
        // EN: Both electrodes lose mass, and the solution becomes paler.
        "兩個電極的質量都減少，溶液變淡。",
        // EN: The cathode loses mass and the anode gains mass, because electrons flow from the cathode to the anode.
        "陰極質量減少，陽極質量增加，因為電子從陰極流向陽極。",
      ],
      hints: [
        // EN: What is reduced at the cathode? What is oxidized at a copper anode, and what does that do to the amount of <span class="chem">Cu^2+</span> in the solution?
        "在陰極被還原的是甚麼？在銅陽極被氧化的是甚麼？這對溶液中 <span class=\"chem\">Cu^2+</span> 的量有甚麼影響？",
      ],
      // EN: <div class="worked__math">cathode: <span class="chem">Cu^2+(aq) + 2e- -> Cu(s)</span></div><div class="worked__math">anode: <span class="chem">Cu(s) -> Cu^2+(aq) + 2e-</span></div><p>Each copper atom that dissolves at the anode puts a copper(II) ion in the solution, and each copper(II) ion that is reduced at the cathode takes one out. The cathode gains about as much mass as the anode loses, and the concentration (the blue colour) stays the same. In practice the anode loses slightly more, because small pieces of copper fall off it.</p>
      solution: "<div class=\"worked__math\">陰極：<span class=\"chem\">Cu^2+(aq) + 2e- -> Cu(s)</span></div><div class=\"worked__math\">陽極：<span class=\"chem\">Cu(s) -> Cu^2+(aq) + 2e-</span></div><p>在陽極溶解的每個銅原子，都會使溶液中多一個銅(II)離子；在陰極被還原的每個銅(II)離子，則會使溶液中少一個。陰極增加的質量與陽極減少的質量大致相等，而濃度（藍色）保持不變。實際上，陽極減少的質量稍多，因為有小塊的銅從它上面掉下來。</p>",
      misconception: {
        // EN (option B): With an inert anode (graphite) this would be right. A copper anode is itself oxidized, which needs less energy than oxidizing water.
        "1": "如果陽極是惰性的（石墨），這個說法才是對的。銅陽極本身會被氧化，這比氧化水所需的能量少。",
        // EN (option C): Copper ions are reduced at the cathode, so the cathode gains copper. It does not lose mass.
        "2": "銅離子在陰極被還原，所以陰極會增加銅。它的質量不會減少。",
        // EN (option D): Reduction (copper plating) happens at the cathode, so it gains mass. The anode is where copper is oxidized and dissolves.
        "3": "還原（鍍銅）發生在陰極，所以陰極質量增加。陽極是銅被氧化並溶解的地方。",
      },
    },

    // ── lab-electrochem-q013 · short · exam · AHL · Reactivity 3.2.15 · 3 marks
    "lab-electrochem-q013": {
      // EN: <p>The electrolysis of copper(II) sulfate solution is repeated with a graphite anode instead of a copper anode. The cathode is still copper. Write the half-equation at each electrode, and state what happens to the colour of the solution.</p>
      stem: "<p>重複電解硫酸銅(II)溶液，但以石墨陽極代替銅陽極。陰極仍是銅。寫出 (write) 每個電極的半方程式，並寫出 (state) 溶液的顏色會有甚麼變化。</p>",
      hints: [
        // EN: Graphite is inert. Which species is oxidized at an inert anode in a dilute aqueous solution of a sulfate: the sulfate ion or water?
        "石墨是惰性的。在硫酸鹽的稀水溶液中，惰性陽極上被氧化的是哪一種物種：硫酸根離子還是水？",
      ],
      // EN: <p>Cathode: <span class="chem">Cu^2+(aq) + 2e- -> Cu(s)</span>. Anode: <span class="chem">2H2O(l) -> O2(g) + 4H^+(aq) + 4e-</span> (oxygen is formed; the sulfate ion is not oxidized). The blue colour fades, because copper(II) ions are removed at the cathode and none are added at the anode.</p>
      answer: "<p>陰極：<span class=\"chem\">Cu^2+(aq) + 2e- -> Cu(s)</span>。陽極：<span class=\"chem\">2H2O(l) -> O2(g) + 4H^+(aq) + 4e-</span>（形成氧；硫酸根離子不被氧化）。藍色會褪去，因為銅(II)離子在陰極被移除，而陽極沒有補充。</p>",
      markscheme: [
        // EN: Cathode: <span class="chem">Cu^2+ + 2e- -> Cu</span>. Accept: <span class="chem">Cu^2+(aq) + 2e- -> Cu(s)</span>.
        "陰極：<span class=\"chem\">Cu^2+ + 2e- -> Cu</span>。接受：<span class=\"chem\">Cu^2+(aq) + 2e- -> Cu(s)</span>。",
        // EN: Anode: <span class="chem">2H2O -> O2 + 4H^+ + 4e-</span>. Accept: <span class="chem">4OH^- -> O2 + 2H2O + 4e-</span>. Do not accept: oxidation of sulfate.
        "陽極：<span class=\"chem\">2H2O -> O2 + 4H^+ + 4e-</span>。接受：<span class=\"chem\">4OH^- -> O2 + 2H2O + 4e-</span>。不接受：硫酸根被氧化。",
        // EN: The blue colour fades / the solution becomes paler, because the concentration of <span class="chem">Cu^2+</span> falls.
        "藍色褪去／溶液變淺，因為 <span class=\"chem\">Cu^2+</span> 的濃度下降。",
      ],
    },

    // ── lab-electrochem-q014 · numeric · exam · AHL · Reactivity 3.2.16, Tool 3 · 2 marks
    "lab-electrochem-q014": {
      // EN: <p>In an electrolysis of copper(II) sulfate with copper electrodes, the cathode is weighed on a balance with an uncertainty of ±0.01 g.</p><div class="table-scroll"><table class="data"><caption>Cathode mass</caption><thead><tr><th scope="col"></th><th scope="col" class="num">Mass / g</th></tr></thead><tbody><tr><td>before</td><td class="num">6.52</td></tr><tr><td>after</td><td class="num">6.67</td></tr></tbody></table></div><p>Calculate the percentage uncertainty of the mass gained by the cathode.</p>
      stem: "<p>以銅電極電解硫酸銅(II)時，用不確定度為 ±0.01 g 的天平稱量陰極。</p><div class=\"table-scroll\"><table class=\"data\"><caption>陰極的質量</caption><thead><tr><th scope=\"col\"></th><th scope=\"col\" class=\"num\">質量 / g</th></tr></thead><tbody><tr><td>之前</td><td class=\"num\">6.52</td></tr><tr><td>之後</td><td class=\"num\">6.67</td></tr></tbody></table></div><p>計算 (calculate) 陰極增加的質量的百分不確定度。</p>",
      hints: [
        // EN: The mass gained is a difference of two readings. Add the absolute uncertainties, then divide by the mass gained.
        "增加的質量是兩個讀數之差。把絕對不確定度相加，然後除以增加的質量。",
      ],
      // EN: <div class="worked__math">mass gained = 6.67 − 6.52 = 0.15 g</div><div class="worked__math">absolute uncertainty = 0.01 + 0.01 = ±0.02 g</div><div class="worked__math">% uncertainty = 0.02 ÷ 0.15 × 100 = <b>13 %</b></div><p>A difference between two close readings has a large percentage uncertainty. A balance reading to 0.001 g, or a longer run that deposits more copper, would reduce it.</p>
      solution: "<div class=\"worked__math\">增加的質量 = 6.67 − 6.52 = 0.15 g</div><div class=\"worked__math\">絕對不確定度 = 0.01 + 0.01 = ±0.02 g</div><div class=\"worked__math\">百分不確定度 = 0.02 ÷ 0.15 × 100 = <b>13 %</b></div><p>兩個很接近的讀數之差，百分不確定度很大。使用讀數至 0.001 g 的天平，或者延長時間使沉積更多的銅，都可以減少它。</p>",
    },

  }
});
