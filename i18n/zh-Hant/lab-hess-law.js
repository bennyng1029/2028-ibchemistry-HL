/* lab-hess-law — zh-Hant translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('zh-Hant', 'lab-hess-law', {
  strings: {

    // page title (browser tab)
    "Lab 12 Verifying Hess’s law by experiment | IB Chem Lab": "Lab 12 用實驗驗證赫斯定律 | IB Chem Lab",

    // Verifying Hess’s law by experiment > page header > p
    "Lab 12 · Reactivity 1.2": "Lab 12 · Reactivity 1.2",

    // Verifying Hess’s law by experiment > page header > h1
    "Verifying Hess’s law by experiment": "用實驗驗證赫斯定律",

    // Verifying Hess’s law by experiment > page header > span
    "How can two reactions you can measure be combined to give the enthalpy change of a reaction you cannot?": "如何把兩個可以量度的反應結合起來，求出一個無法量度的反應的焓變？",

    // What you need to be able to do > h2
    "What you need to be able to do": "你要做得到的事",

    // What you need to be able to do > p
    "This lab practises the skills behind Reactivity 1.2.2 (Hess’s law), using the calorimetry from Reactivity 1.1. All of it is SL and HL core, apart from the one block marked Additional HL. Tick each item when you can do it without help.": "這個實驗練習 Reactivity 1.2.2（赫斯定律）背後的技能，並應用 Reactivity 1.1 的量熱法。除了標明為 HL 附加內容的一個部分外，其餘全屬 SL 和 HL 核心內容。能不靠協助做到時，就在項目旁打剔。",

    // What you need to be able to do > checklist > span
    "Plan a calorimetry experiment: name the independent, dependent and controlled variables, and give real safety precautions.": "設計量熱實驗：說出自變量、應變量和控制變量，並給出真正可行的安全措施。",

    // What you need to be able to do > checklist > span
    "Show by calculation which reactant is limiting, and use the amount of that reactant to find ΔH per mole.": "透過計算，指出哪一種反應物是限量反應物，並用該反應物的量求出每摩爾的 ΔH。",

    // What you need to be able to do > checklist > span
    "Plot temperature against time, and extrapolate the cooling line back to the time of mixing to find the temperature change.": "繪畫溫度對時間的圖，並把冷卻線外推回混合的時刻，以求出溫度變化。",

    // What you need to be able to do > checklist > span
    "Calculate q = mcΔT and then ΔH = −q ÷ n, with the correct sign, units and significant figures.": "計算 q = mcΔT，再計算 ΔH = −q ÷ n，並寫出正確的正負號、單位和有效數字。",

    // What you need to be able to do > checklist > span
    "Combine three equations in an energy cycle, reversing and adding the ΔH values, to find an enthalpy change that cannot be measured directly.": "在能量循環中結合三條方程，把 ΔH 值反轉再相加，以求出無法直接量度的焓變。",

    // What you need to be able to do > checklist > span
    "Propagate uncertainties: add percentage uncertainties for a quotient, add absolute uncertainties for a sum or difference.": "傳遞不確定度：商要把百分不確定度相加，和或差則把絕對不確定度相加。",

    // What you need to be able to do > checklist > span
    "Calculate a percentage error against a literature value and compare it with the percentage uncertainty.": "對照文獻值計算百分誤差，並與百分不確定度比較。",

    // What you need to be able to do > checklist > span
    "Identify random and systematic errors (heat loss, heat absorbed by the cup, impure solids) and say which way each moves the result.": "辨識隨機誤差和系統誤差（熱損失、杯吸收的熱、不純的固體），並說明每項誤差令結果偏向哪一方。",

    // The chemistry behind it > data-toc attribute
    // The chemistry behind it > h2
    "The chemistry behind it": "背後的化學",

    // The chemistry behind it > p
    "Burning magnesium in oxygen to make magnesium oxide releases a lot of energy, but you cannot measure it in a school calorimeter: the reaction is far too hot and fast, and some of the product is lost as smoke. <dfn data-def=\"The enthalpy change for a reaction is independent of the pathway between the initial and final states.\">Hess’s law</dfn> gets round this. Both magnesium and magnesium oxide react with hydrochloric acid, gently enough to measure the temperature rise. Each reaction ends in the same solution, magnesium chloride in water, so the two can be joined in a cycle.": "鎂在氧中燃燒生成氧化鎂會釋出大量能量，但在學校的量熱器中無法量度：反應過於猛烈和迅速，而且部分產物會變成煙而散失。<dfn data-def=\"反應的焓變與始態和終態之間所經的途徑無關。\">赫斯定律 <span class=\"en-term\">(Hess’s law)</span></dfn>能解決這個問題。鎂和氧化鎂都能與鹽酸反應，而且反應足夠和緩，可以量度溫度的上升。兩個反應最後得到相同的溶液，即氯化鎂水溶液，所以可以把兩者連成一個循環。",

    // The chemistry behind it > data-def attribute
    "The enthalpy change for a reaction is independent of the pathway between the initial and final states.": "反應的焓變與始態和終態之間所經的途徑無關。",

    // The chemistry behind it > equation > dd
    "mass of the solution (volume × 1.00 g cm<sup>−3</sup>) <span class=\"unit\">g</span>": "溶液的質量（體積 × 1.00 g cm<sup>−3</sup>） <span class=\"unit\">g</span>",

    // The chemistry behind it > equation > dd
    "specific heat capacity of water, 4.18 <span class=\"unit\">J g<sup>−1</sup> K<sup>−1</sup></span>": "水的比熱容量，4.18 <span class=\"unit\">J g<sup>−1</sup> K<sup>−1</sup></span>",

    // The chemistry behind it > equation > dd
    "temperature rise <span class=\"unit\">K</span> (the same number in °C)": "溫度上升 <span class=\"unit\">K</span>（以 °C 計數值相同）",

    // The chemistry behind it > equation > dd
    "amount of the limiting reactant <span class=\"unit\">mol</span>": "限量反應物的量 <span class=\"unit\">mol</span>",

    // The chemistry behind it > p
    "Divide <i>q</i> in joules by 1000 to get kilojoules. The temperature rises, so the reaction releases energy to the solution: it is exothermic, and Δ<i>H</i> is negative.": "把以焦耳計的 <i>q</i> 除以 1000，便得到千焦耳。溫度上升，表示反應向溶液釋出能量：這是放熱反應，Δ<i>H</i> 為負值。",

    // The chemistry behind it > h3
    "The three equations": "三條方程",

    // The chemistry behind it > li
    "<span class=\"chem\">Mg(s) + 2HCl(aq) -&gt; MgCl2(aq) + H2(g)</span><br>Δ<i>H</i><sub>1</sub>, measured in Experiment 1": "<span class=\"chem\">Mg(s) + 2HCl(aq) -&gt; MgCl2(aq) + H2(g)</span><br>Δ<i>H</i><sub>1</sub>，在實驗 1 中量度",

    // The chemistry behind it > li
    "<span class=\"chem\">MgO(s) + 2HCl(aq) -&gt; MgCl2(aq) + H2O(l)</span><br>Δ<i>H</i><sub>2</sub>, measured in Experiment 2": "<span class=\"chem\">MgO(s) + 2HCl(aq) -&gt; MgCl2(aq) + H2O(l)</span><br>Δ<i>H</i><sub>2</sub>，在實驗 2 中量度",

    // The chemistry behind it > li
    "<span class=\"chem\">H2(g) + ½O2(g) -&gt; H2O(l)</span><br>Δ<i>H</i> = −286 kJ mol<sup>−1</sup>, a textbook value, not measured here": "<span class=\"chem\">H2(g) + ½O2(g) -&gt; H2O(l)</span><br>Δ<i>H</i> = −286 kJ mol<sup>−1</sup>，這是課本值，並非在這裏量度",

    // The chemistry behind it > p
    "Target: <span class=\"chem\">Mg(s) + ½O2(g) -&gt; MgO(s)</span>, Δ<i>H</i> = ?, which is equation (1) − (2) + (3).": "目標：<span class=\"chem\">Mg(s) + ½O2(g) -&gt; MgO(s)</span>，Δ<i>H</i> = ?，即方程 (1) − (2) + (3)。",

    // The chemistry behind it > p
    "To build the target, keep (1) because Mg is a reactant. Reverse (2), because MgO is a product in the target but a reactant in (2), so its Δ<i>H</i> changes sign. Keep (3) to put ½O<sub>2</sub> on the left. Add them, and <span class=\"chem\">MgCl2(aq)</span>, <span class=\"chem\">H2(g)</span>, <span class=\"chem\">H2O(l)</span> and <span class=\"chem\">2HCl(aq)</span> all cancel:": "要得出目標方程，保留 (1)，因為 Mg 是反應物。把 (2) 反轉，因為 MgO 在目標方程中是產物，在 (2) 中卻是反應物，所以它的 Δ<i>H</i> 要變號。保留 (3)，使 ½O<sub>2</sub> 出現在左邊。把它們相加，<span class=\"chem\">MgCl2(aq)</span>、<span class=\"chem\">H2(g)</span>、<span class=\"chem\">H2O(l)</span> 和 <span class=\"chem\">2HCl(aq)</span> 全部抵消：",

    // The chemistry behind it > aria-label attribute
    "Energy cycle. Top left: magnesium, half an oxygen and hydrochloric acid. Top right: magnesium oxide and hydrochloric acid. The arrow along the top is the unknown enthalpy change of formation of magnesium oxide. Below left: magnesium chloride solution, hydrogen and half an oxygen, reached by delta H 1. Bottom: magnesium chloride solution and water, reached from the left box by minus 286 and from the top right box by delta H 2.": "能量循環。左上：鎂、半份氧和鹽酸。右上：氧化鎂和鹽酸。頂部的箭嘴是氧化鎂未知的生成焓變。左下：氯化鎂溶液、氫和半份氧，由 ΔH 1 到達。底部：氯化鎂溶液和水，由左面的方格經負 286 到達，並由右上方的方格經 ΔH 2 到達。",

    // The chemistry behind it > figcaption
    "The cycle. Route one, the direct route: Mg and O<sub>2</sub> make MgO (the unknown Δ<i>H</i>), then MgO reacts with acid (Δ<i>H</i><sub>2</sub>). Route two: Mg reacts with acid (Δ<i>H</i><sub>1</sub>), then the hydrogen burns to water (−286). Both routes start and end at the same place, so Δ<i>H</i> + Δ<i>H</i><sub>2</sub> = Δ<i>H</i><sub>1</sub> + (−286). The distances here are not to scale; the widget in the processing section draws them to scale.": "循環圖。途徑一，即直接途徑：Mg 和 O<sub>2</sub> 生成 MgO（未知的 Δ<i>H</i>），然後 MgO 與酸反應（Δ<i>H</i><sub>2</sub>）。途徑二：Mg 與酸反應（Δ<i>H</i><sub>1</sub>），然後氫燃燒成水（−286）。兩條途徑的起點和終點相同，所以 Δ<i>H</i> + Δ<i>H</i><sub>2</sub> = Δ<i>H</i><sub>1</sub> + (−286)。這裏的距離並非按比例繪畫；「數據處理」部分的小工具則按比例繪畫。",

    // The chemistry behind it > p
    "For the full story see <a href=\"../topics/r1-2.html#hess\">Hess’s law</a> in Reactivity 1.2, and <a href=\"../topics/r1-1.html\">measuring energy changes</a> in Reactivity 1.1.": "詳細內容請參閱 Reactivity 1.2 的<a href=\"../topics/r1-2.html#hess\">赫斯定律</a>，以及 Reactivity 1.1 的<a href=\"../topics/r1-1.html\">量度能量變化</a>。",

    // The chemistry behind it > key idea > Additional HL > p
    "The target equation, <span class=\"chem\">Mg(s) + ½O2(g) -&gt; MgO(s)</span>, makes one mole of the compound from its elements in their standard states. Its Δ<i>H</i> is therefore the standard enthalpy of formation of magnesium oxide, and equation (3) is the enthalpy of formation of liquid water. At HL you use data like these in Reactivity 1.2.3 and 1.2.4. In this lab the textbook values are about −602 kJ mol<sup>−1</sup> for MgO and −286 kJ mol<sup>−1</sup> for H<sub>2</sub>O(l). At SL you only need to treat (3) as a given equation.": "目標方程 <span class=\"chem\">Mg(s) + ½O2(g) -&gt; MgO(s)</span> 由處於標準狀態的元素生成 1 摩爾化合物。因此它的 Δ<i>H</i> 就是氧化鎂的標準生成焓，而方程 (3) 就是液態水的生成焓。在 HL，你會在 Reactivity 1.2.3 和 1.2.4 中使用這類數據。在這個實驗中，MgO 的課本值約為 −602 kJ mol<sup>−1</sup>，H<sub>2</sub>O(l) 的約為 −286 kJ mol<sup>−1</sup>。在 SL，你只需把 (3) 當作已給的方程。",

    // Aim, variables and safety > data-toc attribute
    // Aim, variables and safety > h2
    "Aim, variables and safety": "目的、變量和安全",

    // Aim, variables and safety > p
    "<strong>Aim:</strong> to find the enthalpy change for <span class=\"chem\">Mg(s) + ½O2(g) -&gt; MgO(s)</span> by measuring the enthalpy changes of magnesium and of magnesium oxide with hydrochloric acid, and combining them with the textbook enthalpy of formation of water, and to compare it with the textbook value of about −602 kJ mol<sup>−1</sup>.": "<strong>目的：</strong>量度鎂和氧化鎂與鹽酸反應的焓變，再與水的課本生成焓結合，以求出 <span class=\"chem\">Mg(s) + ½O2(g) -&gt; MgO(s)</span> 的焓變，並與約 −602 kJ mol<sup>−1</sup> 的課本值比較。",

    // Aim, variables and safety > table > caption
    "Variables (for each of the two experiments)": "變量（兩個實驗各自適用）",

    // Aim, variables and safety > table > th
    "Type": "類型",

    // Aim, variables and safety > table > th
    "Variable": "變量",

    // Aim, variables and safety > table > th
    "How it is measured or kept the same": "量度方法或保持不變的方法",

    // Aim, variables and safety > table > th
    "Independent": "自變量",

    // Aim, variables and safety > table > td
    "time (and which solid is added)": "時間（以及加入哪一種固體）",

    // Aim, variables and safety > table > td
    "stopwatch, reading every 30 s; Experiment 1 uses Mg, Experiment 2 uses MgO": "秒錶，每 30 s 讀數一次；實驗 1 用 Mg，實驗 2 用 MgO",

    // Aim, variables and safety > table > th
    "Dependent": "應變量",

    // Aim, variables and safety > table > td
    "temperature of the solution": "溶液的溫度",

    // Aim, variables and safety > table > td
    "digital probe or thermometer with the bulb in the solution, not touching the cup": "數字探頭或溫度計，球部浸在溶液中，不接觸杯",

    // Aim, variables and safety > table > th
    "Controlled": "控制變量",

    // Aim, variables and safety > table > td
    "volume and concentration of acid": "酸的體積和濃度",

    // Aim, variables and safety > table > td
    "the same measuring cylinder; acid from the same stock bottle": "用同一個量筒；酸取自同一瓶儲備溶液",

    // Aim, variables and safety > table > td
    "starting temperature": "起始溫度",

    // Aim, variables and safety > table > td
    "acid at room temperature; the same time (150 s) before adding the solid": "酸處於室溫；在加入固體前的時間相同（150 s）",

    // Aim, variables and safety > table > td
    "the vessel": "容器",

    // Aim, variables and safety > table > td
    "the same polystyrene cup and lid, stirring in the same way": "用同一個聚苯乙烯杯和杯蓋，以相同方式攪拌",

    // Aim, variables and safety > table > td
    "form of the solid": "固體的形態",

    // Aim, variables and safety > table > td
    "Mg ribbon cleaned and cut in short pieces; MgO as a fresh fine powder": "Mg 帶先清潔並剪成短片；MgO 用新鮮的細粉末",

    // Aim, variables and safety > p
    "The mass of solid is not a variable to keep fixed between the two experiments, because the two solids have different molar masses. What matters is that each is <em>weighed</em> accurately and that the acid is in excess.": "兩個實驗之間，固體的質量不是要保持不變的變量，因為兩種固體的摩爾質量不同。重要的是每種固體都要<em>準確稱量</em>，而且酸要過量。",

    // Aim, variables and safety > h3
    "Equipment": "器材",

    // Aim, variables and safety > li
    "Polystyrene cup in a 250 cm<sup>3</sup> beaker (for support), with a lid with a hole for the thermometer": "放在 250 cm<sup>3</sup> 燒杯中（作支撐）的聚苯乙烯杯，杯蓋有一個孔以插入溫度計",

    // Aim, variables and safety > li
    "Digital temperature probe (±0.1 °C) or a thermometer with 1 °C divisions (±0.5 °C), stopwatch": "數字溫度探頭（±0.1 °C）或每格 1 °C 的溫度計（±0.5 °C），秒錶",

    // Aim, variables and safety > li
    "50 cm<sup>3</sup> measuring cylinder, balance (±0.01 g), weighing boat": "50 cm<sup>3</sup> 量筒，天平（±0.01 g），稱量舟",

    // Aim, variables and safety > li
    "1.00 mol dm<sup>−3</sup> hydrochloric acid, magnesium ribbon (and fine sandpaper), magnesium oxide powder": "1.00 mol dm<sup>−3</sup> 鹽酸，鎂帶（和細砂紙），氧化鎂粉末",

    // Aim, variables and safety > p
    "Wear eye protection throughout. Dilute hydrochloric acid at these concentrations is a low hazard but can irritate the eyes and skin: rinse any splash with plenty of water. The reaction of magnesium with the acid makes hydrogen, which is flammable, so keep naked flames away and work in a ventilated room. Magnesium ribbon is a flammable solid: do not hold it near a flame. Magnesium oxide powder is an irritant if the dust gets in the eyes or is breathed in, so pour it gently and do not blow it. The solution warms by up to about 30 °C with the amounts in the method (more with larger masses or stronger acid) and can splash while it fizzes, so keep the lid on and do not lean over the cup.": "全程戴上護眼罩。在這些濃度下，稀鹽酸的危害較低，但可能刺激眼睛和皮膚：如有濺出，用大量清水沖洗。鎂與酸反應會生成氫，氫是易燃的，所以要遠離明火，並在通風的房間內進行。鎂帶是易燃固體：不要把它拿近火焰。氧化鎂粉末的塵若進入眼睛或被吸入，會有刺激性，所以要輕輕倒出，不要吹。按方法中的用量，溶液最多會升溫約 30 °C（用量較大或酸較濃時會更多），並且在冒泡時可能濺出，所以要蓋上杯蓋，不要俯身靠近杯。",

    // Method > data-toc attribute
    // Method > h2
    "Method": "方法",

    // Method > h3
    "For each experiment (do Experiment 1 and Experiment 2 the same way)": "每個實驗（實驗 1 和實驗 2 的做法相同）",

    // Method > li
    "Measure 50.0 cm<sup>3</sup> of 1.00 mol dm<sup>−3</sup> hydrochloric acid in the measuring cylinder and pour it into the polystyrene cup, standing in a beaker. <em>Why:</em> polystyrene is a good insulator and the beaker stops the cup tipping over.": "用量筒量取 50.0 cm<sup>3</sup> 的 1.00 mol dm<sup>−3</sup> 鹽酸，倒入放在燒杯中的聚苯乙烯杯內。<em>原因：</em>聚苯乙烯是良好的絕熱體，而燒杯可防止杯傾倒。",

    // Method > li
    "Weigh the solid in a boat: about 0.20 g of cleaned magnesium ribbon (cut in short pieces) or about 0.60 g of magnesium oxide powder. Record the mass to ±0.01 g. <em>Why:</em> these amounts give a temperature rise of about 10–20 °C, so the uncertainty of the thermometer is small compared with it. The acid must be in excess (check this by calculation).": "把固體放在稱量舟中稱量：約 0.20 g 已清潔的鎂帶（剪成短片），或約 0.60 g 氧化鎂粉末。把質量記錄至 ±0.01 g。<em>原因：</em>這些用量會令溫度上升約 10–20 °C，所以溫度計的不確定度相對於它很小。酸必須過量（用計算來檢查）。",

    // Method > li
    "Put on the lid, place the thermometer in the acid and stir gently. Record the temperature every 30 s for 2 minutes (0, 30, 60, 90, 120 s). <em>Why:</em> this gives the starting temperature, and shows whether it is steady.": "蓋上杯蓋，把溫度計放入酸中，並輕輕攪拌。每 30 s 記錄溫度一次，共 2 分鐘（0、30、60、90、120 s）。<em>原因：</em>這樣可得出起始溫度，也顯示溫度是否穩定。",

    // Method > li
    "At 150 s, tip the solid into the cup, replace the lid at once and stir gently. Do not record a reading at 150 s. <em>Why:</em> the temperature is changing too fast to read, and you will find the temperature change from the graph instead.": "在 150 s 時，把固體倒入杯中，立即蓋回杯蓋，並輕輕攪拌。不要在 150 s 記錄讀數。<em>原因：</em>溫度變化太快，無法讀取，你會改為從圖中求出溫度變化。",

    // Method > li
    "Keep stirring and record the temperature every 30 s until 600 s. Note what you see: bubbles, any solid left at the end. <em>Why:</em> leftover solid shows which reactant ran out.": "繼續攪拌，每 30 s 記錄溫度一次，直至 600 s。記下你看到的現象：氣泡，以及結束時剩下的固體。<em>原因：</em>剩下的固體顯示哪一種反應物已用完。",

    // Method > li
    "Plot temperature (y-axis) against time (x-axis). Draw a straight line of best fit through the cooling readings after the peak and extend it back to 150 s. The difference between that temperature and the starting temperature is ΔT. <em>Why:</em> the solution was losing heat to the room while it warmed up, and the extended line estimates the temperature it would have reached if the reaction had been instant and there had been no heat loss.": "繪畫溫度（y 軸）對時間（x 軸）的圖。通過峰值後的冷卻讀數，繪畫一條最佳擬合直線，並把它延伸回 150 s。該處的溫度與起始溫度之差就是 ΔT。<em>原因：</em>溶液在升溫期間一直向室內散熱，而延伸線估計的是：假如反應是瞬間完成而且沒有熱損失，溶液會達到的溫度。",

    // Method > li
    "Calculate <i>q</i> = <i>mc</i>Δ<i>T</i>, the amount of the limiting reactant, and Δ<i>H</i> = −<i>q</i> ÷ <i>n</i>.": "計算 <i>q</i> = <i>mc</i>Δ<i>T</i>、限量反應物的量，以及 Δ<i>H</i> = −<i>q</i> ÷ <i>n</i>。",

    // Run the experiment > data-toc attribute
    // Run the experiment > h2
    "Run the experiment": "進行實驗",

    // Run the experiment > p
    "Choose the reaction, the amount of acid, the mass of solid, the vessel and the thermometer, then press Start. The stopwatch runs faster than real time. The solid is added at 150 s. Readings go into the table and the graph. Every new run gives slightly different results, just as in a real lab: the starting temperature, the heat loss, the purity of the solid and the thermometer readings all change.": "選擇反應、酸的用量、固體的質量、容器和溫度計，然後按「開始」。秒錶的走動比真實時間快。固體在 150 s 加入。讀數會記入表中和圖中。每次新的實驗都會得出稍有不同的結果，就像真正的實驗室一樣：起始溫度、熱損失、固體的純度和溫度計讀數都會改變。",

    // Run the experiment > widget > data-title attribute
    "Calorimetry rig": "量熱裝置",

    // Run the experiment > widget > figcaption
    "The drawing shows the cup, the thermometer, the bubbles of hydrogen (for Mg) and any solid that is left. After the run, “Process the data” fits a straight line through the cooling readings from the time you choose, extends it back to 150 s and works through the calculation, including the limiting reagent. Try your own calculation first, and then check it. “Keep this result” stores the answer for the energy cycle further down the page. The model is simplified: heat loss, heat taken up by the vessel, the real heat capacity of the solution and the purity of the solid are all built in, but you are not told their values.": "圖中繪畫了杯、溫度計、氫的氣泡（用 Mg 時）和剩下的固體。實驗完成後，「處理數據」會通過你所選時間之後的冷卻讀數擬合一條直線，把它延伸回 150 s，並逐步完成計算，包括限量試劑。先自己嘗試計算，然後再核對。「保留此結果」會把答案儲存起來，供頁面下方的能量循環使用。這個模型已經簡化：熱損失、容器吸收的熱、溶液真正的熱容量和固體的純度全都已內建，但不會告訴你它們的數值。",

    // Run the experiment > h3
    "Runs to try": "可嘗試的實驗",

    // Run the experiment > li
    "Experiment 1, defaults (0.20 g Mg, 50.0 cm<sup>3</sup> of 1.00 mol dm<sup>−3</sup> acid, cup with lid). Process the data and note the temperature change and Δ<i>H</i><sub>1</sub>.": "實驗 1，預設值（0.20 g Mg、50.0 cm<sup>3</sup> 的 1.00 mol dm<sup>−3</sup> 酸、有蓋的杯）。處理數據，並記下溫度變化和 Δ<i>H</i><sub>1</sub>。",

    // Run the experiment > li
    "Repeat with 25.0 cm<sup>3</sup> of 0.50 mol dm<sup>−3</sup> acid and 0.20 g of Mg. Which reactant is limiting now? What do you see at the end of the run, and which amount must you use for <i>n</i>?": "改用 25.0 cm<sup>3</sup> 的 0.50 mol dm<sup>−3</sup> 酸和 0.20 g 的 Mg 重做。現在哪一種反應物是限量反應物？實驗結束時你看到甚麼？你必須用哪一個量作為 <i>n</i>？",

    // Run the experiment > li
    "Change the vessel to a glass beaker. Compare the simple ΔT (highest reading minus start) with the extrapolated ΔT, and the Δ<i>H</i> you get.": "把容器改為玻璃燒杯。比較簡單的 ΔT（最高讀數減起始讀數）與外推所得的 ΔT，以及你得出的 Δ<i>H</i>。",

    // Run the experiment > li
    "Experiment 2 with the defaults (0.60 g MgO). Process the data and keep both results.": "實驗 2 使用預設值（0.60 g MgO）。處理數據，並保留兩個結果。",

    // Run the experiment > li
    "Switch to old MgO powder, or uncleaned Mg ribbon. Which way does each move your Δ<i>H</i>, and why?": "改用舊的 MgO 粉末，或未清潔的 Mg 帶。每一項會令你的 Δ<i>H</i> 偏向哪一方？為甚麼？",

    // Run the experiment > li
    "Use the glass thermometer and compare the total percentage uncertainty with the digital probe.": "使用玻璃溫度計，並把總百分不確定度與數字探頭的比較。",

    // Run the experiment > key idea > p
    "Put the acid in excess. If the acid runs out, solid is left over at the end and only part of it has reacted. The enthalpy change is per mole of the reactant that is used up, so you must work from the amount of the limiting reactant, not from the mass you weighed.": "酸要過量。如果酸用完了，結束時便會剩下固體，而且只有一部分固體起了反應。焓變是按用完的反應物每摩爾計算的，所以你必須從限量反應物的量出發，而不是從你稱量的質量出發。",

    // Processing the data > data-toc attribute
    // Processing the data > h2
    "Processing the data": "數據處理",

    // Processing the data > p
    "Here is a full set of data for Experiment 1. A student measured 50.0 cm<sup>3</sup> of 1.00 mol dm<sup>−3</sup> hydrochloric acid with a measuring cylinder (±0.5 cm<sup>3</sup>), and weighed 0.20 g of cleaned magnesium ribbon on a balance (±0.01 g). A digital probe (±0.1 °C) recorded the temperature. The magnesium was added at 150 s.": "以下是實驗 1 的一組完整數據。一名學生用量筒（±0.5 cm<sup>3</sup>）量取 50.0 cm<sup>3</sup> 的 1.00 mol dm<sup>−3</sup> 鹽酸，並在天平（±0.01 g）上稱量 0.20 g 已清潔的鎂帶。數字探頭（±0.1 °C）記錄溫度。鎂在 150 s 加入。",

    // Processing the data > table > caption
    "Experiment 1: magnesium with hydrochloric acid (readings every 30 s, probe ±0.1 °C)": "實驗 1：鎂與鹽酸（每 30 s 讀數一次，探頭 ±0.1 °C）",

    // Processing the data > table > th
    // widget string (assets/js/widgets-lab-hess-law.js)
    "Time / s": "時間 / s",

    // Processing the data > table > th
    // widget string (assets/js/widgets-lab-hess-law.js)
    "Temperature / °C": "溫度 / °C",

    // Processing the data > table > th
    // widget string (assets/js/widgets-lab-hess-law.js)
    "What you see": "觀察到的現象",

    // Processing the data > table > td
    // widget string (assets/js/widgets-lab-hess-law.js)
    "acid only": "只有酸",

    // Processing the data > table > td
    "magnesium added; no reading": "已加入鎂；沒有讀數",

    // Processing the data > table > td
    "vigorous bubbles": "大量氣泡",

    // Processing the data > table > td
    // widget string (assets/js/widgets-lab-hess-law.js)
    "bubbles slowing": "氣泡減少",

    // Processing the data > table > td
    "no bubbles, no solid left": "沒有氣泡，沒有剩下的固體",

    // Processing the data > worked example > h3
    "Δ<i>H</i><sub>1</sub> for magnesium and hydrochloric acid": "鎂與鹽酸的 Δ<i>H</i><sub>1</sub>",

    // Processing the data > worked example > p
    "Use the table above to find the enthalpy change, in kJ mol<sup>−1</sup>, for <span class=\"chem\">Mg(s) + 2HCl(aq) -&gt; MgCl2(aq) + H2(g)</span>. <i>A</i><sub>r</sub>(Mg) = 24.31. Take <i>c</i> = 4.18 J g<sup>−1</sup> K<sup>−1</sup> and a solution density of 1.00 g cm<sup>−3</sup>.": "利用上表，求 <span class=\"chem\">Mg(s) + 2HCl(aq) -&gt; MgCl2(aq) + H2(g)</span> 的焓變，以 kJ mol<sup>−1</sup> 表示。<i>A</i><sub>r</sub>(Mg) = 24.31。取 <i>c</i> = 4.18 J g<sup>−1</sup> K<sup>−1</sup>，溶液密度為 1.00 g cm<sup>−3</sup>。",

    // Processing the data > worked example > data-title attribute
    "Check the limiting reagent": "檢查限量試劑",

    // Processing the data > worked example > p
    "The enthalpy change is per mole of the reactant that is used up. From the equation, 1 mol Mg needs 2 mol HCl.": "焓變是按用完的反應物每摩爾計算的。由方程可知，1 mol Mg 需要 2 mol HCl。",

    // Processing the data > worked example > maths line
    "<i>n</i>(HCl) = 1.00 × 0.0500 = 0.0500 mol; needed = 2 × 0.008227 = 0.01645 mol": "<i>n</i>(HCl) = 1.00 × 0.0500 = 0.0500 mol；所需 = 2 × 0.008227 = 0.01645 mol",

    // Processing the data > worked example > maths line
    "0.0500 &gt; 0.01645, so HCl is in excess and Mg is limiting. This agrees with “no solid left”.": "0.0500 &gt; 0.01645，所以 HCl 過量，Mg 是限量反應物。這與「沒有剩下的固體」相符。",

    // Processing the data > worked example > data-title attribute
    "Find the starting temperature": "求起始溫度",

    // Processing the data > worked example > p
    "Use the mean of the readings before the solid was added, not a single reading.": "使用加入固體前各讀數的平均值，而不是單一讀數。",

    // Processing the data > worked example > data-title attribute
    "Extrapolate the cooling line": "外推冷卻線",

    // Processing the data > worked example > p
    "Plot all the readings. The solution warms for about 100 s, then cools slowly as it loses heat. Fit a straight line to the cooling readings from 300 s to 600 s and extend it back to 150 s, the time of mixing.": "繪畫所有讀數。溶液升溫約 100 s，然後因為散熱而慢慢冷卻。通過 300 s 至 600 s 的冷卻讀數擬合一條直線，並把它延伸回 150 s，即混合的時刻。",

    // Processing the data > worked example > maths line
    "line of best fit (11 points): <i>T</i> = 39.75 − 0.00467 <i>t</i>": "最佳擬合線（11 個點）：<i>T</i> = 39.75 − 0.00467 <i>t</i>",

    // Processing the data > worked example > maths line
    "at <i>t</i> = 150 s: <i>T</i> = 39.75 − 0.70 = 39.05 °C": "在 <i>t</i> = 150 s：<i>T</i> = 39.75 − 0.70 = 39.05 °C",

    // Processing the data > worked example > data-title attribute
    "Find ΔT": "求 ΔT",

    // Processing the data > worked example > p
    "Subtract the starting temperature from the extrapolated temperature. A change of 1 °C is a change of 1 K.": "用外推所得的溫度減去起始溫度。1 °C 的變化等於 1 K 的變化。",

    // Processing the data > worked example > maths line
    "(The highest reading, 38.4 °C, would give only 17.4 K: it ignores the heat lost before the peak.)": "（最高讀數 38.4 °C 只會得出 17.4 K：這忽略了在峰值前已散失的熱。）",

    // Processing the data > worked example > data-title attribute
    "Calculate q and n": "計算 q 和 n",

    // Processing the data > worked example > p
    "The mass of solution is 50.0 cm<sup>3</sup> × 1.00 g cm<sup>−3</sup> = 50.0 g. Use the limiting reactant for <i>n</i>.": "溶液的質量是 50.0 cm<sup>3</sup> × 1.00 g cm<sup>−3</sup> = 50.0 g。用限量反應物求 <i>n</i>。",

    // Processing the data > worked example > data-title attribute
    "Calculate ΔH and round": "計算 ΔH 並湊整",

    // Processing the data > worked example > p
    "Energy is released, so the sign is negative. Give 3 significant figures, as in the data.": "能量被釋出，所以符號為負。取 3 位有效數字，與數據一致。",

    // Processing the data > worked example > p
    "Δ<i>H</i><sub>1</sub> = −457 kJ mol<sup>−1</sup>. Magnesium is limiting; ΔT = 18.0 K.": "Δ<i>H</i><sub>1</sub> = −457 kJ mol<sup>−1</sup>。鎂是限量反應物；ΔT = 18.0 K。",

    // Processing the data > common mistake > p
    "Using the highest temperature minus the starting temperature gives a ΔT that is too small, because some heat has already been lost to the room. In the worked example that error is 0.6 K, which is 3 %. Extrapolating the cooling line back to the time of mixing corrects for it. Do not extrapolate from the first few readings after mixing, when the solution is still warming.": "用最高溫度減起始溫度所得的 ΔT 偏小，因為一部分熱已向室內散失。在這個例子中，這項誤差是 0.6 K，即 3 %。把冷卻線外推回混合的時刻，就可以修正這項誤差。不要根據混合後最初幾個讀數來外推，因為那時溶液仍在升溫。",

    // Processing the data > try it > p
    "In Experiment 2, 0.600 g of magnesium oxide (<i>M</i> = 40.30 g mol<sup>−1</sup>) is added to 50.0 cm<sup>3</sup> of 1.00 mol dm<sup>−3</sup> hydrochloric acid. The extrapolated temperature change is 10.6 °C. Calculate Δ<i>H</i><sub>2</sub> for <span class=\"chem\">MgO(s) + 2HCl(aq) -&gt; MgCl2(aq) + H2O(l)</span>, in kJ mol<sup>−1</sup>. Take <i>c</i> = 4.18 J g<sup>−1</sup> K<sup>−1</sup> and 1.00 g cm<sup>−3</sup>.": "在實驗 2 中，把 0.600 g 氧化鎂（<i>M</i> = 40.30 g mol<sup>−1</sup>）加入 50.0 cm<sup>3</sup> 的 1.00 mol dm<sup>−3</sup> 鹽酸中。外推所得的溫度變化是 10.6 °C。計算 <span class=\"chem\">MgO(s) + 2HCl(aq) -&gt; MgCl2(aq) + H2O(l)</span> 的 Δ<i>H</i><sub>2</sub>，以 kJ mol<sup>−1</sup> 表示。取 <i>c</i> = 4.18 J g<sup>−1</sup> K<sup>−1</sup> 和 1.00 g cm<sup>−3</sup>。",

    // Processing the data > try it > li
    "Check the limiting reagent first: <i>n</i>(MgO) = 0.600 ÷ 40.30, and the acid needed is twice that.": "先檢查限量試劑：<i>n</i>(MgO) = 0.600 ÷ 40.30，所需的酸是它的兩倍。",

    // Processing the data > try it > li
    "<i>q</i> = 50.0 × 4.18 × 10.6 in joules; then Δ<i>H</i> = −<i>q</i> ÷ <i>n</i>(MgO), converted to kJ.": "<i>q</i> = 50.0 × 4.18 × 10.6，以焦耳計；然後 Δ<i>H</i> = −<i>q</i> ÷ <i>n</i>(MgO)，並換算為 kJ。",

    // Processing the data > try it > maths line
    "<i>n</i>(MgO) = 0.600 ÷ 40.30 = 0.01489 mol; HCl needed = 0.02978 mol &lt; 0.0500 mol, so MgO is limiting": "<i>n</i>(MgO) = 0.600 ÷ 40.30 = 0.01489 mol；所需 HCl = 0.02978 mol &lt; 0.0500 mol，所以 MgO 是限量反應物",

    // Processing the data > widget > data-title attribute
    "Energy cycle for MgO": "MgO 的能量循環",

    // Processing the data > widget > figcaption
    "The cycle is drawn to scale for the numbers you choose: the vertical distance between levels is proportional to the enthalpy change. Move the sliders, or load the results you kept from the rig. The result, its uncertainty and the percentage error against the textbook value update as you go. The value for water, −286 kJ mol<sup>−1</sup>, is a textbook value and is taken as exact here.": "這個循環按你所選的數值按比例繪畫：各能級之間的垂直距離與焓變成正比。移動滑桿，或載入你在實驗裝置中保留的結果。結果、它的不確定度，以及與課本值比較的百分誤差都會隨之更新。水的數值 −286 kJ mol<sup>−1</sup> 是課本值，在這裏視為準確值。",

    // Uncertainties and percentage error > data-toc attribute
    "Uncertainties": "不確定度",

    // Uncertainties and percentage error > h2
    "Uncertainties and percentage error": "不確定度和百分誤差",

    // Uncertainties and percentage error > p
    "Every measurement in a ΔH calculation has an uncertainty. For Experiment 1 in the worked example:": "ΔH 計算中的每個量度都有不確定度。以例題中的實驗 1 為例：",

    // Uncertainties and percentage error > table > caption
    "Percentage uncertainties for Δ<i>H</i><sub>1</sub>": "Δ<i>H</i><sub>1</sub> 的百分不確定度",

    // Uncertainties and percentage error > table > th
    "Quantity": "量",

    // Uncertainties and percentage error > table > th
    "Value and uncertainty": "數值和不確定度",

    // Uncertainties and percentage error > table > th
    "Percentage uncertainty": "百分不確定度",

    // Uncertainties and percentage error > table > th
    "Temperature change ΔT (a difference of two readings)": "溫度變化 ΔT（兩個讀數之差）",

    // Uncertainties and percentage error > table > th
    "Volume of acid (mass of solution)": "酸的體積（溶液的質量）",

    // Uncertainties and percentage error > table > td
    "<span class=\"mono\">50.0 ± 0.5 cm³</span>": "<span class=\"mono\">50.0 ± 0.5 cm³</span>",

    // Uncertainties and percentage error > table > th
    "Mass of Mg (so the amount, <i>n</i>)": "Mg 的質量（即量 <i>n</i>）",

    // Uncertainties and percentage error > table > th
    "Δ<i>H</i><sub>1</sub> = −<i>mc</i>Δ<i>T</i> ÷ <i>n</i> (product and quotient: add the percentages; <i>c</i> is taken as exact)": "Δ<i>H</i><sub>1</sub> = −<i>mc</i>Δ<i>T</i> ÷ <i>n</i>（積和商：把百分數相加；<i>c</i> 視為準確值）",

    // Uncertainties and percentage error > table > td
    "<span class=\"mono\">−457 ± 32 kJ mol⁻¹</span>": "<span class=\"mono\">−457 ± 32 kJ mol⁻¹</span>",

    // Uncertainties and percentage error > p
    "The mass of magnesium dominates: 0.20 g on a balance reading to 0.01 g is a 5 % uncertainty. Using 0.40 g would halve it. A larger mass also gives a larger ΔT, which reduces its percentage uncertainty too. The limit is the acid: it must stay in excess, and the solution must not get too hot.": "鎂的質量佔主導：在讀數至 0.01 g 的天平上稱 0.20 g，不確定度是 5 %。改用 0.40 g 可令它減半。質量較大也會得出較大的 ΔT，這同樣會減低它的百分不確定度。限制在於酸：酸必須保持過量，而且溶液不可變得太熱。",

    // Uncertainties and percentage error > worked example > h3
    "Combining the results: ΔH for Mg + ½O<sub>2</sub> → MgO": "結合結果：Mg + ½O<sub>2</sub> → MgO 的 ΔH",

    // Uncertainties and percentage error > worked example > p
    "Use Δ<i>H</i><sub>1</sub> = −457 ± 32 kJ mol<sup>−1</sup> (worked example) and Δ<i>H</i><sub>2</sub> = −149 ± 7 kJ mol<sup>−1</sup> (Try it), with Δ<i>H</i> for <span class=\"chem\">H2(g) + ½O2(g) -&gt; H2O(l)</span> = −286 kJ mol<sup>−1</sup> (textbook value). Find Δ<i>H</i> for <span class=\"chem\">Mg(s) + ½O2(g) -&gt; MgO(s)</span>, its uncertainty, and the percentage error against the textbook value of −602 kJ mol<sup>−1</sup>.": "使用 Δ<i>H</i><sub>1</sub> = −457 ± 32 kJ mol<sup>−1</sup>（例題）和 Δ<i>H</i><sub>2</sub> = −149 ± 7 kJ mol<sup>−1</sup>（試一試），以及 <span class=\"chem\">H2(g) + ½O2(g) -&gt; H2O(l)</span> 的 Δ<i>H</i> = −286 kJ mol<sup>−1</sup>（課本值）。求 <span class=\"chem\">Mg(s) + ½O2(g) -&gt; MgO(s)</span> 的 Δ<i>H</i> 及其不確定度，以及與課本值 −602 kJ mol<sup>−1</sup> 比較的百分誤差。",

    // Uncertainties and percentage error > worked example > data-title attribute
    "Combine the equations": "結合方程",

    // Uncertainties and percentage error > worked example > p
    "Keep (1); reverse (2), which changes the sign of its Δ<i>H</i>; keep (3). Then add.": "保留 (1)；反轉 (2)，這會令它的 Δ<i>H</i> 變號；保留 (3)。然後相加。",

    // Uncertainties and percentage error > worked example > data-title attribute
    "Add the absolute uncertainties": "把絕對不確定度相加",

    // Uncertainties and percentage error > worked example > p
    "This is a sum and a difference, so the absolute uncertainties add, even for the term that is subtracted. The value for water is a textbook value, which we treat as exact.": "這是和與差，所以絕對不確定度要相加，連被減的一項也是如此。水的數值是課本值，我們視為準確值。",

    // Uncertainties and percentage error > worked example > maths line
    "uncertainty = 32 + 7 = ±39 kJ mol<sup>−1</sup>": "不確定度 = 32 + 7 = ±39 kJ mol<sup>−1</sup>",

    // Uncertainties and percentage error > worked example > maths line
    "percentage uncertainty = 39 ÷ 594 × 100 = 6.6 %": "百分不確定度 = 39 ÷ 594 × 100 = 6.6 %",

    // Uncertainties and percentage error > worked example > data-title attribute
    // widget string (assets/js/widgets-lab-hess-law.js)
    "Percentage error": "百分誤差",

    // Uncertainties and percentage error > worked example > p
    "Compare with the textbook value: |experimental − textbook| ÷ |textbook| × 100.": "與課本值比較：|實驗值 − 課本值| ÷ |課本值| × 100。",

    // Uncertainties and percentage error > worked example > maths line
    "% error = |−594 − (−602)| ÷ 602 × 100 = 8 ÷ 602 × 100 = 1.3 %": "% 誤差 = |−594 − (−602)| ÷ 602 × 100 = 8 ÷ 602 × 100 = 1.3 %",

    // Uncertainties and percentage error > worked example > data-title attribute
    "Compare the error with the uncertainty": "比較誤差與不確定度",

    // Uncertainties and percentage error > worked example > p
    "If the percentage error is smaller than the percentage uncertainty, random uncertainty can explain the difference.": "如果百分誤差小於百分不確定度，這個差異便可以由隨機不確定度解釋。",

    // Uncertainties and percentage error > worked example > maths line
    "1.3 % &lt; 6.6 %, so the result agrees with the textbook value within the uncertainty.": "1.3 % &lt; 6.6 %，所以結果在不確定度範圍內與課本值吻合。",

    // Uncertainties and percentage error > worked example > maths line
    "Result: Δ<i>H</i> = <b>−590 ± 40 kJ mol<sup>−1</sup></b> (uncertainty to 1 s.f., value to the same place)": "結果：Δ<i>H</i> = <b>−590 ± 40 kJ mol<sup>−1</sup></b>（不確定度取 1 位有效數字，數值取至相同位置）",

    // Uncertainties and percentage error > worked example > p
    "Δ<i>H</i> = −594 kJ mol<sup>−1</sup> (reported as −590 ± 40); percentage error 1.3 %, smaller than the 6.6 % uncertainty.": "Δ<i>H</i> = −594 kJ mol<sup>−1</sup>（報告為 −590 ± 40）；百分誤差 1.3 %，小於 6.6 % 的不確定度。",

    // Uncertainties and percentage error > try it > p
    "Another student finds Δ<i>H</i><sub>1</sub> = −462 kJ mol<sup>−1</sup> and Δ<i>H</i><sub>2</sub> = −155 kJ mol<sup>−1</sup>. Use −286 kJ mol<sup>−1</sup> for the enthalpy change of H<sub>2</sub> + ½O<sub>2</sub> → H<sub>2</sub>O(l). Calculate Δ<i>H</i> for Mg + ½O<sub>2</sub> → MgO, then its percentage error against −602 kJ mol<sup>−1</sup>.": "另一名學生求得 Δ<i>H</i><sub>1</sub> = −462 kJ mol<sup>−1</sup> 和 Δ<i>H</i><sub>2</sub> = −155 kJ mol<sup>−1</sup>。H<sub>2</sub> + ½O<sub>2</sub> → H<sub>2</sub>O(l) 的焓變用 −286 kJ mol<sup>−1</sup>。計算 Mg + ½O<sub>2</sub> → MgO 的 Δ<i>H</i>，然後計算它與 −602 kJ mol<sup>−1</sup> 比較的百分誤差。",

    // Uncertainties and percentage error > try it > li
    "Δ<i>H</i> = −462 + 155 − 286 = −593. Now use |−593 − (−602)| ÷ 602 × 100.": "Δ<i>H</i> = −462 + 155 − 286 = −593。現在用 |−593 − (−602)| ÷ 602 × 100。",

    // Uncertainties and percentage error > try it > maths line
    "% error = |−593 − (−602)| ÷ 602 × 100 = 9 ÷ 602 × 100 = 1.5 %": "% 誤差 = |−593 − (−602)| ÷ 602 × 100 = 9 ÷ 602 × 100 = 1.5 %",

    // Uncertainties and percentage error > try it > p
    "About 1.5 %. Note that a −593 that looks close hides two measurements, each with its own uncertainty: the two uncertainties add.": "約 1.5 %。注意，看似接近的 −593 其實隱藏了兩個量度，每個都有各自的不確定度：這兩個不確定度要相加。",

    // Uncertainties and percentage error > exam tip (shown in English + translation) > p
    "Give the absolute uncertainty to one significant figure and the value to the same decimal place. For a sum or difference add the <em>absolute</em> uncertainties; for a product or quotient add the <em>percentage</em> uncertainties. When asked whether the result is consistent with the literature value, compare the percentage error with the percentage uncertainty, and say which is larger.": "絕對不確定度取 1 位有效數字，數值取至相同的小數位。和或差要把<em>絕對</em>不確定度相加；積或商則把<em>百分</em>不確定度相加。如果題目問結果是否與文獻值一致，就把百分誤差與百分不確定度比較，並指出哪一個較大。",

    // Evaluation: errors and improvements > data-toc attribute
    // Evaluation: errors and improvements > table > caption
    "Errors and improvements": "誤差和改善方法",

    // Evaluation: errors and improvements > h2
    "Evaluation: errors and improvements": "評價：誤差和改善方法",

    // Evaluation: errors and improvements > p
    "<dfn data-def=\"Errors that scatter readings unpredictably above and below the true value. Repeating and averaging reduces their effect.\">Random errors</dfn> scatter readings both ways, so repeating and taking a mean reduces them. <dfn data-def=\"Errors that shift every reading in the same direction, for example a thermometer that always reads 0.5 °C low. Repeating does not reduce them.\">Systematic errors</dfn> push every result the same way, so repeats do not help. In this lab several systematic errors push Δ<i>H</i><sub>1</sub> and Δ<i>H</i><sub>2</sub> towards zero (the size of each is too small), and one pushes them the other way. Because Δ<i>H</i><sub>2</sub> is subtracted, errors in the two experiments partly cancel in the final answer.": "<dfn data-def=\"令讀數不可預測地散布在真值上下的誤差。重複量度並取平均值可減低它們的影響。\">隨機誤差 <span class=\"en-term\">(Random errors)</span></dfn>令讀數向兩個方向散布，所以重複量度並取平均值可以減低它們。<dfn data-def=\"令每個讀數都向同一方向偏移的誤差，例如溫度計的讀數總是低 0.5 °C。重複量度不能減低它們。\">系統誤差 <span class=\"en-term\">(Systematic errors)</span></dfn>令每個結果都偏向同一方向，所以重複量度沒有幫助。在這個實驗中，有數項系統誤差令 Δ<i>H</i><sub>1</sub> 和 Δ<i>H</i><sub>2</sub> 趨向零（每個值的大小都偏小），另有一項則令它們偏向另一方。由於 Δ<i>H</i><sub>2</sub> 是被減去的，兩個實驗的誤差在最終答案中會部分抵消。",

    // Evaluation: errors and improvements > data-def attribute
    "Errors that scatter readings unpredictably above and below the true value. Repeating and averaging reduces their effect.": "令讀數不可預測地散布在真值上下的誤差。重複量度並取平均值可減低它們的影響。",

    // Evaluation: errors and improvements > data-def attribute
    "Errors that shift every reading in the same direction, for example a thermometer that always reads 0.5 °C low. Repeating does not reduce them.": "令每個讀數都向同一方向偏移的誤差，例如溫度計的讀數總是低 0.5 °C。重複量度不能減低它們。",

    // Evaluation: errors and improvements > table > th
    "Source of error": "誤差來源",

    // Evaluation: errors and improvements > table > th
    "Type and effect on the result": "類型和對結果的影響",

    // Evaluation: errors and improvements > table > th
    "Realistic improvement": "切實可行的改善方法",

    // Evaluation: errors and improvements > table > td
    "Heat lost to the room while the solution warms and afterwards": "溶液升溫期間及之後向室內散失的熱",

    // Evaluation: errors and improvements > table > td
    "Systematic. The highest temperature is too low, so ΔT and the size of Δ<i>H</i> are too small. Larger with no lid or a glass beaker.": "系統誤差。最高溫度偏低，所以 ΔT 和 Δ<i>H</i> 的大小都偏小。沒有杯蓋或用玻璃燒杯時更大。",

    // Evaluation: errors and improvements > table > td
    "Use a polystyrene cup with a lid, stir, and extrapolate the cooling line back to 150 s (or use a data logger to get more points).": "使用有蓋的聚苯乙烯杯，並攪拌，同時把冷卻線外推回 150 s（或用數據記錄器取得更多數據點）。",

    // Evaluation: errors and improvements > table > td
    "Heat absorbed by the cup and the thermometer, which the calculation ignores": "杯和溫度計吸收的熱，而計算忽略了這部分",

    // Evaluation: errors and improvements > table > td
    "Systematic. Some energy warms the cup, so ΔT is too small and the size of Δ<i>H</i> is too small. Much worse for a glass beaker.": "系統誤差。一部分能量用來加熱杯，所以 ΔT 偏小，Δ<i>H</i> 的大小也偏小。用玻璃燒杯時嚴重得多。",

    // Evaluation: errors and improvements > table > td
    "Use a polystyrene cup (small heat capacity), or find the heat capacity of the calorimeter in a separate experiment and include it.": "使用聚苯乙烯杯（熱容量小），或另做實驗求出量熱器的熱容量，並把它計算在內。",

    // Evaluation: errors and improvements > table > td
    "The solution’s specific heat capacity is a little below 4.18 J g<sup>−1</sup> K<sup>−1</sup>, and its density is not exactly 1.00 g cm<sup>−3</sup>": "溶液的比熱容量比 4.18 J g<sup>−1</sup> K<sup>−1</sup> 稍低，而且它的密度並非剛好是 1.00 g cm<sup>−3</sup>",

    // Evaluation: errors and improvements > table > td
    "Systematic. The value of <i>mc</i> is not exactly right, so the calculated <i>q</i> is slightly off (here too large).": "系統誤差。<i>mc</i> 的值並不完全準確，所以算出的 <i>q</i> 稍有偏差（這裏是偏大）。",

    // Evaluation: errors and improvements > table > td
    "Use data for the actual solution, or accept this as a limit of the method and state it.": "使用該溶液的實際數據，或把這視為方法的限制並加以說明。",

    // Evaluation: errors and improvements > table > td
    "Magnesium ribbon with an oxide coat": "表面有氧化層的鎂帶",

    // Evaluation: errors and improvements > table > td
    "Systematic. Some of the weighed mass is MgO, not Mg, so <i>n</i>(Mg) is too large and less heat is released per gram: the size of Δ<i>H</i><sub>1</sub> is too small.": "系統誤差。所稱的質量中有一部分是 MgO 而不是 Mg，所以 <i>n</i>(Mg) 偏大，每克釋出的熱較少：Δ<i>H</i><sub>1</sub> 的大小偏小。",

    // Evaluation: errors and improvements > table > td
    "Clean the ribbon with fine sandpaper just before weighing.": "在稱量前，才用細砂紙把鎂帶擦淨。",

    // Evaluation: errors and improvements > table > td
    "Magnesium oxide powder that has taken up water and carbon dioxide from the air": "從空氣吸收了水和二氧化碳的氧化鎂粉末",

    // Evaluation: errors and improvements > table > td
    "Systematic. Part of the sample is magnesium hydroxide or carbonate, so less heat per gram: the size of Δ<i>H</i><sub>2</sub> is too small.": "系統誤差。樣本中有一部分是氫氧化鎂或碳酸鎂，所以每克釋出的熱較少：Δ<i>H</i><sub>2</sub> 的大小偏小。",

    // Evaluation: errors and improvements > table > td
    "Use a fresh sample from a sealed bottle, kept closed.": "使用來自密封瓶的新鮮樣本，並保持蓋好。",

    // Evaluation: errors and improvements > table > td
    "MgO does not all react in the time (lumps, slow dissolving)": "MgO 在時間內並未全部反應（結塊、溶解緩慢）",

    // Evaluation: errors and improvements > table > td
    "Systematic. The temperature rise is too small and still creeping up at the end.": "系統誤差。溫度上升偏小，而且在結束時仍在慢慢上升。",

    // Evaluation: errors and improvements > table > td
    "Use a fine powder, stir well, and wait until the temperature has clearly peaked.": "使用細粉末，充分攪拌，並等到溫度明顯達到峰值。",

    // Evaluation: errors and improvements > table > td
    "Acid not in excess": "酸並非過量",

    // Evaluation: errors and improvements > table > td
    "Systematic if you use the mass of solid for <i>n</i>: too much <i>n</i>, so the size of Δ<i>H</i> is too small. Solid is left at the end.": "如果用固體的質量來求 <i>n</i>，便屬系統誤差：<i>n</i> 偏大，所以 Δ<i>H</i> 的大小偏小。結束時會剩下固體。",

    // Evaluation: errors and improvements > table > td
    "Calculate the amounts before starting; use the limiting reactant for <i>n</i>.": "開始前先計算各反應物的量；用限量反應物求 <i>n</i>。",

    // Evaluation: errors and improvements > table > td
    "Reading the cylinder, the thermometer and the balance; the balance reads only to ±0.01 g": "讀取量筒、溫度計和天平；天平只能讀至 ±0.01 g",

    // Evaluation: errors and improvements > table > td
    "Random. The largest percentage uncertainty is usually the mass of Mg (5 % for 0.20 g).": "隨機誤差。最大的百分不確定度通常是 Mg 的質量（0.20 g 時為 5 %）。",

    // Evaluation: errors and improvements > table > td
    "Use a larger mass of solid, or a balance reading to 0.001 g; repeat and take a mean.": "使用較大質量的固體，或用讀數至 0.001 g 的天平；重複量度並取平均值。",

    // Evaluation: errors and improvements > table > td
    "Hydrogen gas leaving carries a little energy away; some spray escapes": "逸出的氫氣帶走少量能量；有些飛沫會逸出",

    // Evaluation: errors and improvements > table > td
    "Small and systematic. The size of Δ<i>H</i><sub>1</sub> is slightly too small.": "微小的系統誤差。Δ<i>H</i><sub>1</sub> 的大小稍微偏小。",

    // Evaluation: errors and improvements > table > td
    "Keep the lid on and add the solid in small pieces.": "保持蓋好杯蓋，並把固體分成小塊加入。",

    // Evaluation: errors and improvements > p
    "Notice that the final answer depends on <em>two</em> measurements, each with its own random and systematic errors. A result that is within about 1 to 2 % of −602 kJ mol<sup>−1</sup> can still have a total uncertainty of 5 % to 7 %, so an agreement can be partly luck, and a disagreement of a few percent is not a surprise. Δ<i>H</i><sub>1</sub> (about −460) matters more than Δ<i>H</i><sub>2</sub> (about −150) because its absolute uncertainty is larger.": "請留意，最終答案取決於<em>兩個</em>量度，每個都有各自的隨機誤差和系統誤差。與 −602 kJ mol<sup>−1</sup> 相差約 1 至 2 % 以內的結果，總不確定度仍可能有 5 % 至 7 %，所以吻合可能部分是出於運氣，而相差幾個百分點亦不足為奇。Δ<i>H</i><sub>1</sub>（約 −460）比 Δ<i>H</i><sub>2</sub>（約 −150）更重要，因為它的絕對不確定度較大。",

    // Evaluation: errors and improvements > common mistake > p
    "“Heat loss” on its own is not enough. Say which way it moves the result: the temperature rise is too small, so the size of Δ<i>H</i> is too small (the value is less negative). Then give an improvement that deals with that error, such as an insulating lid or extrapolating the cooling line.": "只寫「熱損失」是不足夠的。要說明它令結果偏向哪一方：溫度上升偏小，所以 Δ<i>H</i> 的大小偏小（數值較不負）。然後給出一個針對該項誤差的改善方法，例如使用隔熱杯蓋或外推冷卻線。",

    // Exam practice > data-toc attribute
    // Exam practice > h2
    "Exam practice": "試題練習",

    // Exam practice > p
    "These questions are in the style of Paper 1B: they are built on the experiment you have just done. Work on paper first, then check.": "這些題目仿照 Paper 1B 的風格：以你剛做完的實驗為基礎。先在紙上作答，然後核對。",

    // Exam practice > data-title attribute
    "Lab 12 exam practice": "Lab 12 試題練習",

    // Exam practice > not needed for IB > p
    "In this lab the energy is assumed to go into the solution only, and the heat absorbed by the cup is discussed as an error, not corrected for. Using enthalpies of formation and combustion in calculations, and Born–Haber cycles, are Additional HL topics (Reactivity 1.2.3 to 1.2.5). The values of about −286 and −602 kJ mol<sup>−1</sup> used here are textbook values for the enthalpies of formation of water and magnesium oxide; the enthalpy changes of the two acid reactions in the virtual rig are model values for this lab. None of them is for memorizing.": "在這個實驗中，我們假設能量只傳入溶液，而杯吸收的熱則作為誤差來討論，並不作修正。在計算中使用生成焓和燃燒焓，以及玻恩–哈伯循環，屬於 HL 附加內容（Reactivity 1.2.3 至 1.2.5）。這裏使用的約 −286 和 −602 kJ mol<sup>−1</sup> 是水和氧化鎂生成焓的課本值；虛擬裝置中兩個酸反應的焓變則是這個實驗的模型值。它們都不需要背誦。",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Magnesium + hydrochloric acid": "鎂 + 鹽酸",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "magnesium ribbon": "鎂帶",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Magnesium oxide + hydrochloric acid": "氧化鎂 + 鹽酸",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "magnesium oxide powder": "氧化鎂粉末",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Reaction": "反應",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Experiment 1: Mg + HCl": "實驗 1：Mg + HCl",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Experiment 2: MgO + HCl": "實驗 2：MgO + HCl",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Hydrochloric acid concentration": "鹽酸濃度",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "0.50 mol dm⁻³": "0.50 mol dm⁻³",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "1.00 mol dm⁻³": "1.00 mol dm⁻³",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "2.00 mol dm⁻³": "2.00 mol dm⁻³",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Volume of acid (measuring cylinder, ±0.5 cm³)": "酸的體積（量筒，±0.5 cm³）",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "25.0 cm³": "25.0 cm³",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "50.0 cm³": "50.0 cm³",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Mass of solid (balance, ±0.01 g)": "固體的質量（天平，±0.01 g）",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Sample": "樣本",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Vessel": "容器",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Polystyrene cup with a lid": "有蓋的聚苯乙烯杯",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Polystyrene cup, no lid": "沒有蓋的聚苯乙烯杯",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Glass beaker": "玻璃燒杯",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Thermometer": "溫度計",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Digital probe (±0.1 °C)": "數字探頭（±0.1 °C）",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Glass, 1 °C divisions (±0.5 °C)": "玻璃溫度計，每格 1 °C（±0.5 °C）",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Clock speed": "時鐘速度",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "10 × real time": "10 × 真實時間",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "30 × real time": "30 × 真實時間",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "60 × real time": "60 × 真實時間",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Cooling line starts at": "冷卻線的起點",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Start": "開始",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Run to the end": "運行至結束",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "New run": "新的實驗",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Process the data": "處理數據",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Keep this result for the energy cycle": "保留此結果供能量循環使用",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Ribbon cleaned with sandpaper": "已用砂紙擦淨的鎂帶",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Ribbon not cleaned": "未清潔的鎂帶",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Fresh, dry powder": "新鮮乾燥的粉末",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Old powder left open to the air": "暴露在空氣中的舊粉末",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Time": "時間",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Readings": "讀數",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Apparatus: a cup of hydrochloric acid with a thermometer. The solid is added after 150 seconds. Bubbles show hydrogen gas being made; a pile at the bottom shows solid that has not yet reacted.": "裝置：一個盛有鹽酸的杯，附有溫度計。固體在 150 秒後加入。氣泡表示正在生成氫氣；底部的一堆表示尚未反應的固體。",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Run finished": "實驗完成",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Pause": "暫停",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Continue": "繼續",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "solid added": "已加入固體",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "vigorous bubbles of gas": "大量氣泡",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "bubbles stopped; magnesium left over": "氣泡停止；鎂有剩餘",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "no more bubbles; no solid left": "沒有氣泡；沒有剩下的固體",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "white powder dissolving": "白色粉末正在溶解",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "white solid left over": "剩下白色固體",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "clear solution; no solid left": "澄清溶液；沒有剩下的固體",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "solid added; no reading": "已加入固體；沒有讀數",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Finish the run and press “Process the data” first.": "請先完成實驗，並按「處理數據」。",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Kept: ΔH = {h} ± {u} kJ mol⁻¹ for {name}. Open the energy cycle below to use it.": "已保留：{name} 的 ΔH = {h} ± {u} kJ mol⁻¹。打開下面的能量循環來使用它。",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Finish the run (press Start or “Run to the end”), then process the data.": "請完成實驗（按「開始」或「運行至結束」），然後處理數據。",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Not enough readings on the cooling line. Move “Cooling line starts at” earlier, so that at least three readings are used.": "冷卻線上的讀數不足。請把「冷卻線的起點」移前，以使用至少三個讀數。",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Your calculation, checked: {name}": "你的計算，已核對：{name}",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Mean temperature before the solid is added": "加入固體前的平均溫度",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "{T} °C": "{T} °C",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Cooling line: temperature at 150 s (extrapolated)": "冷卻線：150 s 時的溫度（外推所得）",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Temperature change ΔT (extrapolated)": "溫度變化 ΔT（外推所得）",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "{a} ± {b} °C": "{a} ± {b} °C",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "For comparison: highest reading minus starting mean": "比較：最高讀數減起始平均值",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "{a} °C (too small: heat was lost)": "{a} °C（偏小：有熱損失）",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Amount of solid, n = m ÷ M": "固體的量，n = m ÷ M",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "{n} mol": "{n} mol",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Amount of HCl, n = cV; needed = 2 × n(solid)": "HCl 的量，n = cV；所需 = 2 × n(固體)",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "{a} mol; {b} mol": "{a} mol；{b} mol",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Limiting reagent": "限量試劑",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "HCl: the acid runs out, so use n(HCl) ÷ 2 for the amount that reacted": "HCl：酸用完了，所以用 n(HCl) ÷ 2 作為已反應的量",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "the solid (HCl is in excess)": "固體（HCl 過量）",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Energy transferred, q = mcΔT (m = volume × 1.00 g cm⁻³)": "轉移的能量，q = mcΔT（m = 體積 × 1.00 g cm⁻³）",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "{q} J": "{q} J",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Enthalpy change, ΔH = −q ÷ n": "焓變，ΔH = −q ÷ n",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "{h} kJ mol⁻¹": "{h} kJ mol⁻¹",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Percentage uncertainty: ΔT, volume, amount of limiting reagent": "百分不確定度：ΔT、體積、限量試劑的量",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "{a} % + {b} % + {c} %": "{a} % + {b} % + {c} %",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Total uncertainty": "總不確定度",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "{p} % = ± {u} kJ mol⁻¹": "{p} % = ± {u} kJ mol⁻¹",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Using n(solid) instead would give {h} kJ mol⁻¹, which is far too small in size. Always check which reactant is limiting.": "改用 n(固體) 會得出 {h} kJ mol⁻¹，在大小上偏小得多。務必檢查哪一種反應物是限量反應物。",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "{s} s": "{s} s",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Hide the processing": "隱藏數據處理",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Raw data: {name}": "原始數據：{name}",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "±1 s": "±1 s",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "±0.1 °C": "±0.1 °C",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "±0.5 °C": "±0.5 °C",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "No readings yet. Press Start.": "尚無讀數。請按「開始」。",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "readings": "讀數",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "cooling line, extended back": "冷卻線，向回延伸",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "ΔT = {a} °C": "ΔT = {a} °C",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Graph of temperature against time for the readings in the table": "表中讀數的溫度對時間圖",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "{v} cm³ HCl(aq), {c} mol dm⁻³": "{v} cm³ HCl(aq)，{c} mol dm⁻³",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "stopwatch": "秒錶",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "thermometer": "溫度計",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "contents": "內容物",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "ΔH₁ for Mg + 2HCl, kJ mol⁻¹": "Mg + 2HCl 的 ΔH₁，kJ mol⁻¹",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Uncertainty in ΔH₁": "ΔH₁ 的不確定度",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "ΔH₂ for MgO + 2HCl, kJ mol⁻¹": "MgO + 2HCl 的 ΔH₂，kJ mol⁻¹",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Uncertainty in ΔH₂": "ΔH₂ 的不確定度",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Load the results I kept from the experiment": "載入我在實驗中保留的結果",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Loaded both of your results.": "已載入你的兩個結果。",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Loaded your result for experiment {n} only. Keep a result for the other experiment in the rig above.": "只載入了你在實驗 {n} 的結果。請在上面的實驗裝置中為另一個實驗保留結果。",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "You have not kept a result yet. In the rig above, finish a run, press “Process the data”, then “Keep this result for the energy cycle”.": "你尚未保留任何結果。請在上面的實驗裝置中完成一次實驗，按「處理數據」，然後按「保留此結果供能量循環使用」。",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Reset to example values": "重設為示例數值",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "ΔH for Mg + ½O₂ → MgO": "Mg + ½O₂ → MgO 的 ΔH",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Uncertainty": "不確定度",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Textbook value": "課本值",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Compare": "比較",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Energy cycle drawn to scale. The top level is magnesium, oxygen and hydrochloric acid. Below it are the levels for magnesium chloride solution with hydrogen and oxygen, for magnesium oxide with hydrochloric acid, and for magnesium chloride solution with water at the bottom.": "按比例繪畫的能量循環。最高的能級是鎂、氧和鹽酸。其下依次是：氯化鎂溶液加氫和氧的能級、氧化鎂加鹽酸的能級，而最底部是氯化鎂溶液加水的能級。",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "± {u} kJ mol⁻¹ ({p} %)": "± {u} kJ mol⁻¹（{p} %）",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "{e} %": "{e} %",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "The percentage error is smaller than the percentage uncertainty, so the result agrees with the textbook value within the uncertainty.": "百分誤差小於百分不確定度，所以結果在不確定度範圍內與課本值吻合。",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "The percentage error is larger than the percentage uncertainty, so a systematic error is likely (heat loss, an impure sample, the heat capacity assumed).": "百分誤差大於百分不確定度，所以很可能存在系統誤差（熱損失、樣本不純、所假設的熱容量）。",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "Two routes from the top level to the bottom level": "從最高能級到最低能級的兩條途徑",

    // widget string (assets/js/widgets-lab-hess-law.js)
    "kJ mol⁻¹, drawn to scale": "kJ mol⁻¹，按比例繪畫",

  }
});
