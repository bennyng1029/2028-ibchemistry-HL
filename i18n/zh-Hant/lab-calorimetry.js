/* lab-calorimetry — zh-Hant translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('zh-Hant', 'lab-calorimetry', {
  strings: {

    // page title (browser tab)
    "Lab 11 Measuring enthalpy changes with a calorimeter | IB Chem Lab": "Lab 11 用量熱器量度焓變 | IB Chem Lab",

    // Measuring enthalpy changes with a calorimeter > page header > p
    "Lab 11 · Reactivity 1.1": "Lab 11 · Reactivity 1.1",

    // Measuring enthalpy changes with a calorimeter > page header > h1
    "Measuring enthalpy changes with a calorimeter": "用量熱器量度焓變",

    // Measuring enthalpy changes with a calorimeter > page header > span
    "What can be deduced from the temperature change that accompanies a chemical change?": "從化學變化所伴隨的溫度變化，可以推斷出甚麼？",

    // What you need to be able to do > h2
    "What you need to be able to do": "你要做得到的事",

    // What you need to be able to do > p
    "This lab practises the skills behind Reactivity 1.1.4. All of it is SL and HL core. Tick each item when you can do it without help.": "本實驗練習 Reactivity 1.1.4 背後的技能，全部屬於 SL 和 HL 核心內容。能不靠協助自行做到某一項時，就把它剔選。",

    // What you need to be able to do > checklist > span
    "Plan a calorimetry experiment (neutralization or combustion): name the independent, dependent and controlled variables, and give real safety precautions.": "策劃量熱法實驗（中和或燃燒）：指出自變量、應變量和控制變量，並寫出切實可行的安全措施。",

    // What you need to be able to do > checklist > span
    "Record temperature and time in a table with headings, units and uncertainties, including readings <em>before</em> the reaction starts.": "把溫度和時間記錄在表中，表頭要有標題、單位和不確定度，並包括反應<em>開始前</em>的讀數。",

    // What you need to be able to do > checklist > span
    "Plot temperature against time, draw a line of best fit through the cooling readings and extrapolate it back to the time of mixing (or of flame-out).": "繪畫溫度對時間的圖，通過冷卻讀數畫出最佳擬合線，並把它外推回混合（或熄火）的時間。",

    // What you need to be able to do > checklist > span
    "Read the corrected temperature change, Δ<i>T</i>, from the extrapolated line and the steady starting temperature.": "從外推線和穩定的起始溫度，讀出修正後的溫度變化 Δ<i>T</i>。",

    // What you need to be able to do > checklist > span
    "Use <i>Q</i> = <i>mc</i>Δ<i>T</i> and Δ<i>H</i> = −<i>Q</i>/<i>n</i> to find Δ<i>H</i> in <span class=\"unit\">kJ mol-1</span> with the correct sign, choosing <i>m</i> and <i>n</i> correctly.": "運用 <i>Q</i> = <i>mc</i>Δ<i>T</i> 和 Δ<i>H</i> = −<i>Q</i>/<i>n</i>，求出以 <span class=\"unit\">kJ mol-1</span> 表示、正負號正確的 Δ<i>H</i>，並正確選取 <i>m</i> 和 <i>n</i>。",

    // What you need to be able to do > checklist > span
    "Calculate a percentage error against a literature value and a percentage uncertainty for Δ<i>T</i> and Δ<i>H</i>, and compare the two.": "對照文獻值計算百分誤差，並計算 Δ<i>T</i> 和 Δ<i>H</i> 的百分不確定度，然後比較兩者。",

    // What you need to be able to do > checklist > span
    "Explain why a measured enthalpy change is smaller in size than the literature value (especially for combustion), say whether each error is random or systematic, and suggest realistic improvements.": "解釋為何量度所得的焓變在數值上比文獻值小（尤其是燃燒），說明每項誤差屬於隨機誤差還是系統誤差，並提出切實可行的改善方法。",

    // The chemistry behind it > data-toc attribute
    // The chemistry behind it > h2
    "The chemistry behind it": "背後的化學",

    // The chemistry behind it > p
    "An exothermic reaction transfers energy from the system to the surroundings, so the surroundings get warmer. If the surroundings are a known mass of water, the temperature rise tells us how much energy was transferred. Divide by the amount of reactant that reacted and you have the enthalpy change per mole.": "放熱反應把能量由系統轉移到周圍環境，所以周圍環境會變熱。如果周圍環境是已知質量的水，溫度的上升就能告訴我們轉移了多少能量。再除以起反應的反應物的量，就得到每摩爾的焓變。",

    // The chemistry behind it > equation > dd
    "heat gained by the water or solution <span class=\"unit\">J</span> (divide by 1000 for kJ)": "水或溶液所得的熱 <span class=\"unit\">J</span>（除以 1000 得 kJ）",

    // The chemistry behind it > equation > dd
    "mass of the water or solution that is heated <span class=\"unit\">g</span>": "被加熱的水或溶液的質量 <span class=\"unit\">g</span>",

    // The chemistry behind it > equation > dd
    "specific heat capacity of water, 4.18 <span class=\"unit\">J g-1 K-1</span>": "水的比熱容量，4.18 <span class=\"unit\">J g-1 K-1</span>",

    // The chemistry behind it > equation > dd
    "temperature change <span class=\"unit\">K</span> (the same number as in °C)": "溫度變化 <span class=\"unit\">K</span>（數值與 °C 的相同）",

    // The chemistry behind it > equation > dd
    "amount of the limiting reactant, or of the fuel burned <span class=\"unit\">mol</span>": "限量反應物的量，或燃燒掉的燃料的量 <span class=\"unit\">mol</span>",

    // The chemistry behind it > p
    "The minus sign matters. If the water warms up, <i>Q</i> is positive and Δ<i>H</i> is negative: the reaction is exothermic.": "負號很重要。如果水變熱，<i>Q</i> 為正，Δ<i>H</i> 為負：反應是放熱的。",

    // The chemistry behind it > p
    "Two typical school practicals use this idea. In a <strong>neutralization</strong>, a strong acid and a strong base react in solution. The reaction is essentially <span class=\"chem\">H+(aq) + OH-(aq) -&gt; H2O(l)</span>, so any strong acid with any strong base gives nearly the same Δ<i>H</i>, about −57 <span class=\"unit\">kJ mol-1</span> (textbook value). In a <strong>combustion</strong>, a spirit burner heats water in a metal can, and the fuel burned is found from the loss in mass.": "有兩個典型的中學實驗用到這個概念。在<strong>中和</strong>反應中，強酸和強鹼在溶液中反應。反應基本上是 <span class=\"chem\">H+(aq) + OH-(aq) -&gt; H2O(l)</span>，所以任何強酸與任何強鹼反應，Δ<i>H</i> 都差不多，約為 −57 <span class=\"unit\">kJ mol-1</span>（課本值）。在<strong>燃燒</strong>實驗中，用酒精燈加熱金屬罐中的水，燃燒掉的燃料量由質量的減少求得。",

    // The chemistry behind it > p
    "For the full story, see <a href=\"../topics/r1-1.html#calorimetry\">calorimetry</a> and <a href=\"../topics/r1-1.html#heat-loss\">heat loss and the cooling-curve correction</a> in Reactivity 1.1.": "完整內容請參閱 Reactivity 1.1 中的<a href=\"../topics/r1-1.html#calorimetry\">量熱法</a>和<a href=\"../topics/r1-1.html#heat-loss\">熱損失和冷卻曲線修正</a>。",

    // Aim, variables and safety > data-toc attribute
    // Aim, variables and safety > h2
    "Aim, variables and safety": "目的、變量和安全",

    // Aim, variables and safety > p
    "<strong>Aim:</strong> to determine the enthalpy change of neutralization of hydrochloric acid with sodium hydroxide, and the enthalpy change of combustion of an alcohol, from temperature changes, and to find how much heat loss affects each result.": "<strong>目的：</strong>從溫度變化，測定鹽酸與氫氧化鈉的中和焓變，以及某種醇的燃燒焓變，並找出熱損失對每項結果的影響有多大。",

    // Aim, variables and safety > table > caption
    "Variables: neutralization in a polystyrene cup": "變量：在聚苯乙烯杯中進行中和",

    // Aim, variables and safety > table > th
    "Type": "類型",

    // Aim, variables and safety > table > th
    "Variable": "變量",

    // Aim, variables and safety > table > th
    "How it is measured or kept the same": "量度方法或保持不變的方法",

    // Aim, variables and safety > table > th
    "Independent": "自變量",

    // Aim, variables and safety > table > td
    "time": "時間",

    // Aim, variables and safety > table > td
    "stopwatch, reading every 30 s; the alkali is added at a fixed time": "秒錶，每 30 s 讀數一次；在固定時間加入鹼液",

    // Aim, variables and safety > table > th
    "Dependent": "應變量",

    // Aim, variables and safety > table > td
    "temperature of the solution": "溶液的溫度",

    // Aim, variables and safety > table > td
    "thermometer or probe in the solution, stirred": "溫度計或探頭放在溶液中，並不斷攪拌",

    // Aim, variables and safety > table > th
    "Controlled": "控制變量",

    // Aim, variables and safety > table > td
    "volumes and concentrations": "體積和濃度",

    // Aim, variables and safety > table > td
    "the same measuring cylinders (±0.5 cm<sup>3</sup>); solutions from the same bottles": "使用同樣的量筒（±0.5 cm<sup>3</sup>）；溶液取自同一瓶",

    // Aim, variables and safety > table > td
    "starting temperatures": "起始溫度",

    // Aim, variables and safety > table > td
    "both solutions left in the room together, so they start at the same temperature": "兩種溶液一起放在室內，所以起始溫度相同",

    // Aim, variables and safety > table > td
    "container, lid and stirring": "容器、杯蓋和攪拌",

    // Aim, variables and safety > table > td
    "same cup, lid on, stir continuously": "同一個杯，蓋上杯蓋，不斷攪拌",

    // Aim, variables and safety > table > caption
    "Variables: combustion of an alcohol": "變量：燃燒某種醇",

    // Aim, variables and safety > table > td
    "time (or, when comparing, the alcohol)": "時間（比較不同的醇時，則為醇的種類）",

    // Aim, variables and safety > table > td
    "stopwatch; burn for a fixed time": "秒錶；燃燒固定的時間",

    // Aim, variables and safety > table > td
    "temperature of the water, and mass of fuel burned": "水的溫度，以及燃燒掉的燃料質量",

    // Aim, variables and safety > table > td
    "thermometer; burner weighed before and after (balance ±0.01 g)": "溫度計；燃燒前後為酒精燈稱量（天平 ±0.01 g）",

    // Aim, variables and safety > table > td
    "mass of water": "水的質量",

    // Aim, variables and safety > table > td
    "weigh about 100 g into the can each time": "每次在金屬罐中稱取約 100 g",

    // Aim, variables and safety > table > td
    "distance from flame to can; draught shield; same can": "火焰與金屬罐的距離；擋風罩；同一個金屬罐",

    // Aim, variables and safety > table > td
    "clamp the can at a fixed height; same shield each run": "把金屬罐夾在固定高度；每次實驗用同一個擋風罩",

    // Aim, variables and safety > table > td
    "stirring; starting temperature": "攪拌；起始溫度",

    // Aim, variables and safety > table > td
    "stir throughout; start each run with water at room temperature": "全程攪拌；每次實驗開始時，水都處於室溫",

    // Aim, variables and safety > h3
    "Equipment": "器材",

    // Aim, variables and safety > li
    "Neutralization: polystyrene cup in a beaker for support, lid with holes, two 50 cm<sup>3</sup> measuring cylinders, 1.00 mol dm<sup>-3</sup> <span class=\"chem\">HCl(aq)</span> and <span class=\"chem\">NaOH(aq)</span>, digital temperature probe (±0.1 °C) or thermometer, stirrer, stopwatch": "中和：放在燒杯中作支撐的聚苯乙烯杯、有孔的杯蓋、兩個 50 cm<sup>3</sup> 量筒、1.00 mol dm<sup>-3</sup> <span class=\"chem\">HCl(aq)</span> 和 <span class=\"chem\">NaOH(aq)</span>、數字溫度探頭（±0.1 °C）或溫度計、攪拌棒、秒錶",

    // Aim, variables and safety > li
    "Combustion: spirit burner with an alcohol, copper (or metal) can, clamp and stand, about 100 g of water, draught shield, thermometer, stirrer, balance (±0.01 g), stopwatch": "燃燒：盛有某種醇的酒精燈、銅（或金屬）罐、夾和支架、約 100 g 水、擋風罩、溫度計、攪拌棒、天平（±0.01 g）、秒錶",

    // Aim, variables and safety > p
    "Wear eye protection. Sodium hydroxide solution at 1 mol dm<sup>-3</sup> is corrosive and can damage the eyes and skin, and hydrochloric acid at this concentration is low hazard but should still be kept out of the eyes: wash any splashes off with plenty of water and tell your teacher. The alcohols are flammable, and their vapour can ignite: keep the fuel bottle capped and away from the flame, never refill a burner that is lit or still hot, and put the flame out by putting the cap on the burner. Tie back long hair, clear the bench, and have a damp cloth or fire blanket available. The can, the clamp and the water become hot, so let them cool before you touch them. Do not use the alcohols near other flames, and never taste or smell the solutions or fuels.": "要戴上護眼罩。1 mol dm<sup>-3</sup> 的氫氧化鈉溶液具腐蝕性，會傷害眼睛和皮膚；這個濃度的鹽酸危害較低，但仍須避免濺入眼睛：如有濺出，用大量清水沖洗，並告知老師。醇是易燃的，其蒸氣可以着火：燃料瓶要蓋好，並遠離火焰；絕不可為仍在燃燒或仍然很熱的酒精燈添加燃料；熄火時把燈蓋蓋上。把長髮束好，清理實驗桌，並準備濕布或防火氈。金屬罐、夾和水都會變熱，要待它們冷卻後才可觸碰。不要在其他火焰附近使用醇，也絕不可嘗或嗅溶液或燃料。",

    // Method > data-toc attribute
    // Method > h2
    "Method": "方法",

    // Method > h3
    "Neutralization (temperature–time graph)": "中和（溫度–時間圖）",

    // Method > li
    "Measure 50.0 cm<sup>3</sup> of the hydrochloric acid into the polystyrene cup, put on the lid and put in the probe and stirrer. Leave the sodium hydroxide solution beside it. <em>Why:</em> both solutions reach the same temperature, so there is a single starting temperature.": "把 50.0 cm<sup>3</sup> 鹽酸量入聚苯乙烯杯中，蓋上杯蓋，放入探頭和攪拌棒。把氫氧化鈉溶液放在旁邊。<em>原因：</em>兩種溶液會達到相同的溫度，所以只有一個起始溫度。",

    // Method > li
    "Start the stopwatch and record the temperature every 30 s for 2.5 min, stirring gently. <em>Why:</em> a run of steady readings before mixing gives a reliable starting temperature and shows that nothing is drifting.": "開始計時，每 30 s 記錄溫度一次，共 2.5 min，並輕輕攪拌。<em>原因：</em>混合前一連串穩定的讀數，能給出可靠的起始溫度，也顯示溫度沒有漂移。",

    // Method > li
    "At 150 s, add 50.0 cm<sup>3</sup> of the sodium hydroxide solution quickly and replace the lid. Do not record a reading at this moment. <em>Why:</em> the time of mixing is the point you will extrapolate back to, so it must be known.": "在 150 s 時，迅速加入 50.0 cm<sup>3</sup> 氫氧化鈉溶液，並把杯蓋蓋回。這一刻不要記錄讀數。<em>原因：</em>混合的時間是你稍後要外推回去的點，所以必須知道。",

    // Method > li
    "Keep stirring and record the temperature every 30 s until 10 min. <em>Why:</em> you need several readings on the cooling part of the graph to draw a good line.": "繼續攪拌，每 30 s 記錄溫度一次，直至 10 min。<em>原因：</em>你需要圖上冷卻部分的多個讀數，才能畫出一條好的直線。",

    // Method > li
    "Plot temperature (y-axis) against time (x-axis). Draw a line of best fit through the cooling readings and extend it back to the time of mixing. Read the extrapolated temperature there.": "繪畫溫度（y 軸）對時間（x 軸）的圖。通過冷卻讀數畫出最佳擬合線，並把它延伸回混合的時間，讀出該處的外推溫度。",

    // Method > li
    "Calculate Δ<i>T</i>, then <i>Q</i>, then Δ<i>H</i>. Repeat the whole experiment and compare.": "計算 Δ<i>T</i>，然後計算 <i>Q</i>，再計算 Δ<i>H</i>。把整個實驗重做一次，並比較結果。",

    // Method > h3
    "Combustion of an alcohol": "燃燒某種醇",

    // Method > li
    "Weigh about 100 g of water into the can (record the mass to 0.1 g). Clamp the can above the burner with the draught shield in place. Weigh the burner and its fuel and record the mass to 0.01 g. <em>Why:</em> the mass lost is the fuel burned, and the mass of water is the <i>m</i> in <i>Q</i> = <i>mc</i>Δ<i>T</i>.": "在金屬罐中稱取約 100 g 水（質量記錄至 0.1 g）。把金屬罐夾在酒精燈上方，並放好擋風罩。為酒精燈連燃料稱量，質量記錄至 0.01 g。<em>原因：</em>減少的質量就是燃燒掉的燃料，而水的質量就是 <i>Q</i> = <i>mc</i>Δ<i>T</i> 中的 <i>m</i>。",

    // Method > li
    "Stir and record the water temperature every 30 s for 1 min. <em>Why:</em> this gives the starting temperature.": "攪拌，並每 30 s 記錄水溫一次，共 1 min。<em>原因：</em>這樣可得出起始溫度。",

    // Method > li
    "Light the burner and note the time. Stir all the time and keep recording. Put out the flame after the chosen time by putting the cap on the burner, and note that time too. <em>Why:</em> capping stops further burning and stops fuel evaporating.": "點燃酒精燈，並記下時間。全程攪拌，並繼續記錄。在選定的時間後，蓋上燈蓋熄火，並同樣記下這個時間。<em>原因：</em>蓋上燈蓋可以停止繼續燃燒，也可以防止燃料蒸發。",

    // Method > li
    "Weigh the burner and fuel straight away. Keep stirring and record the temperature for another 5 min while the water cools slowly.": "立刻為酒精燈連燃料稱量。繼續攪拌，並在水慢慢冷卻的同時，再記錄溫度 5 min。",

    // Method > li
    "Plot temperature against time. Draw a line of best fit through the cooling readings and extend it back to the time the flame was put out. <em>Why:</em> this estimates the temperature rise with no heat loss after the burner was capped.": "繪畫溫度對時間的圖。通過冷卻讀數畫出最佳擬合線，並把它延伸回熄火的時間。<em>原因：</em>這可以估算酒精燈蓋上燈蓋後沒有熱損失時的升溫。",

    // Method > li
    "Calculate Δ<i>T</i>, <i>Q</i>, the amount of fuel <i>n</i> = mass burned ÷ <i>M</i>, and Δ<sub>c</sub><i>H</i>.": "計算 Δ<i>T</i>、<i>Q</i>、燃料的量 <i>n</i> = 燃燒掉的質量 ÷ <i>M</i>，以及 Δ<sub>c</sub><i>H</i>。",

    // Run the experiment > data-toc attribute
    // Run the experiment > h2
    "Run the experiment": "進行實驗",

    // Run the experiment > p
    "Choose an experiment and the apparatus, then press Start. The stopwatch runs faster than real time. Readings are logged at the interval you choose and go into the table and onto the graph. Every new run gives slightly different results, just as in a real lab. When the run has finished, the analysis tool in the next section uses your data.": "選擇實驗和儀器，然後按「開始」。秒錶走得比真實時間快。讀數會按你選擇的間隔記錄，並顯示在表中和圖上。每次新的實驗得出的結果都略有不同，就像真正的實驗室一樣。實驗完成後，下一節的分析工具會使用你的數據。",

    // Run the experiment > widget > data-title attribute
    "Calorimetry rig": "量熱器裝置",

    // Run the experiment > widget > figcaption
    "The drawing shows the thermometer level and, for combustion, whether the flame is lit. The model is simplified: each run has random scatter in the readings and small differences in the volumes, concentrations and masses, and the heat loss depends on the apparatus you choose.": "圖中顯示溫度計的液面高度，而在燃燒實驗中，還顯示火焰是否點着。這個模型經過簡化：每次實驗的讀數都有隨機分散，體積、濃度和質量也有細微差異，而熱損失則取決於你選擇的儀器。",

    // Run the experiment > h3
    "Runs to try": "可嘗試的實驗",

    // Run the experiment > li
    "Neutralization, polystyrene cup with a lid, digital probe, readings every 30 s. Run to the end and look at the graph.": "中和，用有蓋的聚苯乙烯杯，數字探頭，每 30 s 讀數一次。直接完成實驗，然後看圖。",

    // Run the experiment > li
    "Repeat with the glass beaker. How does the cooling part of the graph change? What happens to the extrapolated Δ<i>T</i>?": "改用玻璃燒杯重做。圖上的冷卻部分有甚麼變化？外推所得的 Δ<i>T</i> 有何改變？",

    // Run the experiment > li
    "Change to the glass thermometer (±0.5 °C). Do the points scatter more? How does this change the percentage uncertainty?": "改用玻璃溫度計（±0.5 °C）。數據點是否更分散？這對百分不確定度有何影響？",

    // Run the experiment > li
    "Combustion of ethanol with the draught shield, burning for 180 s. Compare the highest temperature with the extrapolated one.": "用擋風罩燃燒 ethanol，燃燒 180 s。比較最高溫度和外推溫度。",

    // Run the experiment > li
    "Repeat without the draught shield, and then with propan-1-ol and butan-1-ol. Which alcohol gives Δ<sub>c</sub><i>H</i> closest to the literature value, and why is every result so far from it?": "不用擋風罩重做，然後改用 propan-1-ol 和 butan-1-ol。哪一種醇得出的 Δ<sub>c</sub><i>H</i> 最接近文獻值？為何到目前為止每個結果都與文獻值相差這麼遠？",

    // Run the experiment > key idea > p
    "For the neutralization, the highest reading is lower than the temperature the solution would have reached with no heat loss, because heat starts leaking away the moment the reaction begins. The cooling line, extended back to the time of mixing, estimates that no-loss temperature. For the combustion, the extrapolation corrects only for loss <em>after</em> the flame is out. The energy that escaped to the air while the flame was burning is not recovered.": "在中和實驗中，最高讀數低於溶液在沒有熱損失時會達到的溫度，因為反應一開始，熱就已經開始散失。把冷卻線延伸回混合的時間，就可以估算這個沒有熱損失時的溫度。在燃燒實驗中，外推只修正火焰熄滅<em>之後</em>的損失。火焰燃燒期間散失到空氣中的能量，是追不回來的。",

    // Processing the data > data-toc attribute
    // Processing the data > h2
    "Processing the data": "處理數據",

    // Processing the data > p
    "Use the analysis tool below on a finished run: choose the part of the cooling curve to fit, and the tool draws the line of best fit, extends it back to the time of mixing (or flame-out), and works out Δ<i>T</i>, <i>Q</i> and Δ<i>H</i> both ways. Do the calculation yourself first, then use the tool to check it.": "在已完成的實驗上使用下面的分析工具：選擇冷卻曲線上要擬合的部分，工具會畫出最佳擬合線，把它延伸回混合（或熄火）的時間，並用兩種方法算出 Δ<i>T</i>、<i>Q</i> 和 Δ<i>H</i>。先自己做計算，然後用工具核對。",

    // Processing the data > widget > data-title attribute
    "Graph analysis: extrapolating to the time of mixing": "圖形分析：外推至混合的時間",

    // Processing the data > widget > figcaption
    "Fit the line only to the cooling readings after the temperature has peaked and settled into a steady fall. Readings taken just after mixing or just after the flame goes out are still affected by the thermometer lag and the hot apparatus, and are not on the straight part.": "只對溫度達到峰值並穩定下降之後的冷卻讀數擬合直線。剛混合後或剛熄火後的讀數，仍然受溫度計滯後和灼熱儀器的影響，不在直線部分上。",

    // Processing the data > table > caption
    "Neutralization: 50.0 cm<sup>3</sup> of 1.00 mol dm<sup>-3</sup> HCl + 50.0 cm<sup>3</sup> of 1.00 mol dm<sup>-3</sup> NaOH (digital probe, ±0.1 °C)": "中和：50.0 cm<sup>3</sup> 1.00 mol dm<sup>-3</sup> HCl + 50.0 cm<sup>3</sup> 1.00 mol dm<sup>-3</sup> NaOH（數字探頭，±0.1 °C）",

    // Processing the data > table > th
    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Time / s": "時間 / s",

    // Processing the data > table > th
    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Temperature / °C": "溫度 / °C",

    // Processing the data > table > th
    "Note": "備註",

    // Processing the data > table > td
    "acid in the cup": "杯中的酸",

    // Processing the data > table > td
    "NaOH added, no reading": "已加入 NaOH，沒有讀數",

    // Processing the data > table > td
    "still rising": "仍在上升",

    // Processing the data > table > td
    "highest reading": "最高讀數",

    // Processing the data > table > td
    "cooling": "冷卻",

    // Processing the data > worked example > h3
    "Δ<i>H</i> of neutralization from a temperature–time graph": "從溫度–時間圖求中和的 Δ<i>H</i>",

    // Processing the data > worked example > p
    "Use the table above. Find the enthalpy change of neutralization, in <span class=\"unit\">kJ mol-1</span>, using the extrapolated temperature rise. The textbook value is −57 <span class=\"unit\">kJ mol-1</span>. Calculate the percentage error. Assume the solutions have density 1.00 g cm<sup>-3</sup> and the specific heat capacity of water.": "使用上表。利用外推所得的升溫，求中和焓變，以 <span class=\"unit\">kJ mol-1</span> 表示。課本值為 −57 <span class=\"unit\">kJ mol-1</span>。計算百分誤差。假設溶液的密度為 1.00 g cm<sup>-3</sup>，比熱容量與水相同。",

    // Processing the data > worked example > data-title attribute
    "Find the starting temperature": "求起始溫度",

    // Processing the data > worked example > p
    "The readings before 150 s are steady, so their mean is the temperature at the moment of mixing.": "150 s 之前的讀數都很穩定，所以它們的平均值就是混合那一刻的溫度。",

    // Processing the data > worked example > maths line
    "mean = (21.2 + 21.2 + 21.3 + 21.2 + 21.2) ÷ 5 = 21.22, so <i>T</i><sub>start</sub> = 21.2 °C": "平均值 = (21.2 + 21.2 + 21.3 + 21.2 + 21.2) ÷ 5 = 21.22，所以 <i>T</i><sub>start</sub> = 21.2 °C",

    // Processing the data > worked example > data-title attribute
    "Extrapolate the cooling line": "外推冷卻線",

    // Processing the data > worked example > p
    "From 240 s the readings fall by 0.1 °C every 30 s, a straight line. Extend it back 90 s to the time of mixing, 150 s.": "由 240 s 起，讀數每 30 s 下降 0.1 °C，是一條直線。把它向回延伸 90 s，到混合的時間 150 s。",

    // Processing the data > worked example > maths line
    "fall in 90 s = 3 × 0.1 = 0.3 °C, so <i>T</i> at 150 s = 27.5 + 0.3 = 27.8 °C": "90 s 內的下降 = 3 × 0.1 = 0.3 °C，所以 150 s 時的 <i>T</i> = 27.5 + 0.3 = 27.8 °C",

    // Processing the data > worked example > data-title attribute
    "Find the temperature change": "求溫度變化",

    // Processing the data > worked example > p
    "Corrected Δ<i>T</i> is the extrapolated temperature minus the starting temperature.": "修正後的 Δ<i>T</i> 是外推溫度減去起始溫度。",

    // Processing the data > worked example > data-title attribute
    "Calculate the heat gained, Q": "計算所得的熱 Q",

    // Processing the data > worked example > p
    "The whole solution is heated: 50.0 cm<sup>3</sup> + 50.0 cm<sup>3</sup> = 100.0 cm<sup>3</sup>, which is 100.0 g. It is not the mass of the acid alone.": "被加熱的是整份溶液：50.0 cm<sup>3</sup> + 50.0 cm<sup>3</sup> = 100.0 cm<sup>3</sup>，即 100.0 g。這不是單是酸的質量。",

    // Processing the data > worked example > data-title attribute
    "Find the amount that reacted": "求起反應的量",

    // Processing the data > worked example > p
    "The equation is 1 : 1 and both solutions have the same amount, so either one gives <i>n</i>.": "方程式的比例是 1 : 1，而且兩種溶液的量相同，所以用哪一種都可以得出 <i>n</i>。",

    // Processing the data > worked example > data-title attribute
    "Calculate ΔH, with its sign, and the error": "計算帶正負號的 ΔH，以及誤差",

    // Processing the data > worked example > p
    "Δ<i>H</i> = −<i>Q</i>/<i>n</i>. The solution warmed, so the reaction was exothermic and Δ<i>H</i> is negative. Give 3 significant figures, as for the data.": "Δ<i>H</i> = −<i>Q</i>/<i>n</i>。溶液變熱，所以反應是放熱的，Δ<i>H</i> 為負。與數據一樣，答案取 3 位有效數字。",

    // Processing the data > worked example > maths line
    "% error = (57 − 55.2) ÷ 57 × 100 = <b>3.2 %</b>": "% 誤差 = (57 − 55.2) ÷ 57 × 100 = <b>3.2 %</b>",

    // Processing the data > worked example > p
    "Δ<i>H</i> = −55.2 <span class=\"unit\">kJ mol-1</span>, 3.2 % less exothermic than the textbook value.": "Δ<i>H</i> = −55.2 <span class=\"unit\">kJ mol-1</span>，放熱程度比課本值少 3.2 %。",

    // Processing the data > common mistake > p
    "Using the highest reading (27.6 °C) gives Δ<i>T</i> = 6.4 K and Δ<i>H</i> = −53.5 kJ mol<sup>-1</sup>, an error of 6.1 %. The extrapolation roughly halves the error here because it puts back the heat that leaked out while the temperature was still rising.": "用最高讀數（27.6 °C）得出 Δ<i>T</i> = 6.4 K 和 Δ<i>H</i> = −53.5 kJ mol<sup>-1</sup>，誤差為 6.1 %。在這裏外推把誤差大約減半，因為它補回了溫度仍在上升期間漏走的熱。",

    // Processing the data > try it > p
    "A student burns ethanol, <span class=\"chem\">C2H5OH</span> (<i>M</i> = 46.08 g mol<sup>-1</sup>), in a spirit burner to heat 100.0 g of water in a can. The extrapolated temperature rise is 20.7 K. The burner and ethanol have a mass of 120.50 g before and 119.64 g after. Calculate the enthalpy change of combustion of ethanol, in <span class=\"unit\">kJ mol-1</span>, with its sign.": "一名學生用酒精燈燃燒 ethanol <span class=\"chem\">C2H5OH</span>（<i>M</i> = 46.08 g mol<sup>-1</sup>），加熱金屬罐中 100.0 g 的水。外推所得的升溫為 20.7 K。酒精燈連 ethanol 的質量在燃燒前為 120.50 g，燃燒後為 119.64 g。計算 ethanol 的燃燒焓變，以 <span class=\"unit\">kJ mol-1</span> 表示，並寫出正負號。",

    // Processing the data > try it > li
    "First find <i>Q</i> for the water, in kJ, and the amount of ethanol burned from the loss in mass.": "先求水所得的 <i>Q</i>（以 kJ 表示），以及由質量減少求出燃燒掉的 ethanol 的量。",

    // Processing the data > try it > li
    "<i>Q</i> = 100.0 × 4.18 × 20.7 = 8653 J. The mass burned is 0.86 g, so <i>n</i> = 0.86 ÷ 46.08. Then Δ<i>H</i> = −<i>Q</i>/<i>n</i>.": "<i>Q</i> = 100.0 × 4.18 × 20.7 = 8653 J。燃燒掉的質量是 0.86 g，所以 <i>n</i> = 0.86 ÷ 46.08。然後 Δ<i>H</i> = −<i>Q</i>/<i>n</i>。",

    // Processing the data > try it > p
    "The textbook value is −1367 <span class=\"unit\">kJ mol-1</span>, so the percentage error is (1367 − 464) ÷ 1367 × 100 = 66 %. Only about a third of the energy released reached the water. That is typical for a spirit burner.": "課本值為 −1367 <span class=\"unit\">kJ mol-1</span>，所以百分誤差為 (1367 − 464) ÷ 1367 × 100 = 66 %。釋出的能量只有大約三分之一傳到水中。這對酒精燈來說很典型。",

    // Uncertainties > data-toc attribute
    // Uncertainties > h2
    "Uncertainties": "不確定度",

    // Uncertainties > p
    "Every measuring instrument has an uncertainty. Typical values for this lab are a digital probe ±0.1 °C, a glass thermometer with 1 °C divisions ±0.5 °C, a 50 cm<sup>3</sup> measuring cylinder ±0.5 cm<sup>3</sup>, and a balance ±0.01 g.": "每件量度儀器都有不確定度。這個實驗的典型數值：數字探頭 ±0.1 °C，每格 1 °C 的玻璃溫度計 ±0.5 °C，50 cm<sup>3</sup> 量筒 ±0.5 cm<sup>3</sup>，天平 ±0.01 g。",

    // Uncertainties > h3
    "Uncertainty in ΔT": "ΔT 的不確定度",

    // Uncertainties > p
    "Δ<i>T</i> is a difference of two temperatures, so the absolute uncertainties add. With the digital probe: Δ<i>T</i> = 6.6 ± 0.2 K, which is 0.2 ÷ 6.6 × 100 = 3.0 %. With a glass thermometer, Δ<i>T</i> = 6.6 ± 1.0 K, which is 15 %. The temperature rise is small, so the thermometer matters.": "Δ<i>T</i> 是兩個溫度的差，所以絕對不確定度要相加。用數字探頭：Δ<i>T</i> = 6.6 ± 0.2 K，即 0.2 ÷ 6.6 × 100 = 3.0 %。用玻璃溫度計：Δ<i>T</i> = 6.6 ± 1.0 K，即 15 %。升溫很小，所以溫度計的選擇很重要。",

    // Uncertainties > h3
    "Uncertainty in the final answer": "最終答案的不確定度",

    // Uncertainties > p
    "Δ<i>H</i> = −<i>mc</i>Δ<i>T</i>/<i>n</i> is a product and a quotient, so the percentage uncertainties add. Take <i>c</i> as exact.": "Δ<i>H</i> = −<i>mc</i>Δ<i>T</i>/<i>n</i> 是乘積和商，所以百分不確定度要相加。把 <i>c</i> 視為準確值。",

    // Uncertainties > table > caption
    "Percentage uncertainty in ΔH of neutralization (digital probe)": "中和 ΔH 的百分不確定度（數字探頭）",

    // Uncertainties > table > th
    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Quantity": "量",

    // Uncertainties > table > th
    "Value ± absolute uncertainty": "數值 ± 絕對不確定度",

    // Uncertainties > table > th
    "Percentage uncertainty": "百分不確定度",

    // Uncertainties > table > td
    "<span class=\"mono\">6.6 ± 0.2 K</span> (two temperatures, 0.1 + 0.1)": "<span class=\"mono\">6.6 ± 0.2 K</span>（兩個溫度，0.1 + 0.1）",

    // Uncertainties > table > th
    "<i>m</i> (total volume)": "<i>m</i>（總體積）",

    // Uncertainties > table > td
    "<span class=\"mono\">100.0 ± 1.0 g</span> (two cylinders, 0.5 + 0.5)": "<span class=\"mono\">100.0 ± 1.0 g</span>（兩個量筒，0.5 + 0.5）",

    // Uncertainties > table > th
    "<i>n</i> (from one volume)": "<i>n</i>（由一個體積求得）",

    // Uncertainties > table > td
    "<span class=\"mono\">0.0500 mol</span>, volume 50.0 ± 0.5 cm<sup>3</sup>": "<span class=\"mono\">0.0500 mol</span>，體積 50.0 ± 0.5 cm<sup>3</sup>",

    // Uncertainties > table > td
    "<span class=\"mono\">−55 ± 3 kJ mol<sup>-1</sup></span>": "<span class=\"mono\">−55 ± 3 kJ mol<sup>-1</sup></span>",

    // Uncertainties > p
    "Percentage uncertainty in Δ<i>H</i> = 3.0 + 1.0 + 1.0 = 5.0 %, and 5.0 % of 55.2 is 2.8, which is 3 to one significant figure, so Δ<i>H</i> = −55 ± 3 kJ mol<sup>-1</sup>. The percentage error against −57 was 3.2 %. That is <em>smaller</em> than the percentage uncertainty (5.0 %), so the result agrees with the textbook value within its uncertainty.": "Δ<i>H</i> 的百分不確定度 = 3.0 + 1.0 + 1.0 = 5.0 %，而 55.2 的 5.0 % 是 2.8，取 1 位有效數字是 3，所以 Δ<i>H</i> = −55 ± 3 kJ mol<sup>-1</sup>。相對 −57 的百分誤差是 3.2 %。這<em>小於</em>百分不確定度（5.0 %），所以結果在不確定度範圍內與課本值吻合。",

    // Uncertainties > try it > p
    "A student repeats the neutralization with a glass thermometer (±0.5 °C). The temperature rise is again 6.6 K, and the volumes are 50.0 ± 0.5 cm<sup>3</sup> as above. Calculate the percentage uncertainty in Δ<i>H</i>.": "一名學生改用玻璃溫度計（±0.5 °C）重做中和實驗。升溫同樣是 6.6 K，體積如上所述為 50.0 ± 0.5 cm<sup>3</sup>。計算 Δ<i>H</i> 的百分不確定度。",

    // Uncertainties > try it > li
    "Δ<i>T</i> is the difference of two readings, so add two uncertainties of ±0.5 °C.": "Δ<i>T</i> 是兩個讀數的差，所以要把兩個 ±0.5 °C 的不確定度相加。",

    // Uncertainties > try it > li
    "Percentage uncertainty of Δ<i>T</i> = 1.0 ÷ 6.6 × 100. Then add the 1.0 % for <i>m</i> and the 1.0 % for <i>n</i>.": "Δ<i>T</i> 的百分不確定度 = 1.0 ÷ 6.6 × 100。然後加上 <i>m</i> 的 1.0 % 和 <i>n</i> 的 1.0 %。",

    // Uncertainties > try it > maths line
    "Δ<i>T</i> = 6.6 ± 1.0 K, which is 1.0 ÷ 6.6 × 100 = 15.2 %": "Δ<i>T</i> = 6.6 ± 1.0 K，即 1.0 ÷ 6.6 × 100 = 15.2 %",

    // Uncertainties > try it > maths line
    "total = 15.2 + 1.0 + 1.0 = 17.2 %": "總和 = 15.2 + 1.0 + 1.0 = 17.2 %",

    // Uncertainties > try it > p
    "About 17 %: far larger than with the digital probe. The choice of thermometer dominates the uncertainty.": "約 17 %：比用數字探頭時大得多。溫度計的選擇主導了不確定度。",

    // Uncertainties > h3
    "Percentage error compared with percentage uncertainty": "百分誤差與百分不確定度的比較",

    // Uncertainties > li
    "<strong>Neutralization:</strong> percentage error 3.2 % is smaller than the percentage uncertainty 5.0 %, so random error in the readings could explain it. The extrapolation has done its job.": "<strong>中和：</strong>百分誤差 3.2 % 小於百分不確定度 5.0 %，所以讀數的隨機誤差已足以解釋這個差異。外推已發揮了作用。",

    // Uncertainties > li
    "<strong>Combustion (Try it):</strong> percentage error 66 % is far larger than the percentage uncertainty (with a digital probe: Δ<i>T</i> 1.0 %, mass of water 0.1 %, mass of fuel 0.02 ÷ 0.86 × 100 = 2.3 %, a total of 3.4 %). The difference is a <strong>systematic</strong> error: most of the heat never reached the water.": "<strong>燃燒（試一試）：</strong>百分誤差 66 % 遠大於百分不確定度（用數字探頭：Δ<i>T</i> 為 1.0 %，水的質量為 0.1 %，燃料的質量為 0.02 ÷ 0.86 × 100 = 2.3 %，合共 3.4 %）。這個差異是<strong>系統</strong>誤差：大部分的熱從未傳到水中。",

    // Uncertainties > exam tip (shown in English + translation) > p
    "Give an absolute uncertainty to one significant figure, with the value to the same decimal place. When asked whether the difference from the literature value is explained by uncertainty, compare the percentage error with the percentage uncertainty and say which is larger. If the error is larger, name a systematic error and say which way it moves the result.": "絕對不確定度取 1 位有效數字，數值則寫到相同的小數位。當題目問與文獻值的差異能否以不確定度解釋時，要比較百分誤差和百分不確定度，並指出哪一個較大。如果誤差較大，要指出一項系統誤差，並說明它令結果偏向哪一方。",

    // Evaluation: errors and improvements > data-toc attribute
    // Evaluation: errors and improvements > table > caption
    "Errors and improvements": "誤差和改善",

    // Evaluation: errors and improvements > h2
    "Evaluation: errors and improvements": "評估：誤差和改善",

    // Evaluation: errors and improvements > p
    "<dfn data-def=\"Errors that scatter readings unpredictably above and below the true value. Repeating and averaging reduces their effect.\">Random errors</dfn> scatter readings both ways, so repeating and averaging reduces them. <dfn data-def=\"Errors that shift every result in the same direction, for example heat lost to the air. Repeating does not reduce them.\">Systematic errors</dfn> push every result the same way, so you must change the method or the apparatus. Heat loss is the big one in calorimetry, and the reason that measured values of Δ<i>H</i> are usually smaller in size than literature values.": "<dfn data-def=\"使讀數在真值上下不可預測地分散的誤差。重複量度並取平均值，可減低它們的影響。\">隨機誤差 <span class=\"en-term\">(random errors)</span></dfn>使讀數向兩邊分散，所以重複量度並取平均值可以減低它們。<dfn data-def=\"使每個結果都向同一方向偏移的誤差，例如熱量散失到空氣中。重複量度並不能減低它們。\">系統誤差 <span class=\"en-term\">(systematic errors)</span></dfn>把每個結果都推向同一方向，所以必須改變方法或儀器。熱損失是量熱法中最主要的一項，也是量度所得的 Δ<i>H</i> 在數值上通常比文獻值小的原因。",

    // Evaluation: errors and improvements > data-def attribute
    "Errors that scatter readings unpredictably above and below the true value. Repeating and averaging reduces their effect.": "使讀數在真值上下不可預測地分散的誤差。重複量度並取平均值，可減低它們的影響。",

    // Evaluation: errors and improvements > data-def attribute
    "Errors that shift every result in the same direction, for example heat lost to the air. Repeating does not reduce them.": "使每個結果都向同一方向偏移的誤差，例如熱量散失到空氣中。重複量度並不能減低它們。",

    // Evaluation: errors and improvements > table > th
    "Source of error": "誤差來源",

    // Evaluation: errors and improvements > table > th
    "Type and effect on |ΔH|": "類型，以及對 |ΔH| 的影響",

    // Evaluation: errors and improvements > table > th
    "Realistic improvement": "切實可行的改善",

    // Evaluation: errors and improvements > table > td
    "Neutralization: heat lost from the solution to the cup and the air after mixing": "中和：混合後，熱從溶液散失到杯和空氣中",

    // Evaluation: errors and improvements > table > td
    "Systematic. Highest reading is too low, so Δ<i>T</i> and |Δ<i>H</i>| are too small.": "系統誤差。最高讀數偏低，所以 Δ<i>T</i> 和 |Δ<i>H</i>| 偏小。",

    // Evaluation: errors and improvements > table > td
    "Polystyrene cup with a lid; extrapolate the cooling line back to the time of mixing": "使用有蓋的聚苯乙烯杯；把冷卻線外推回混合的時間",

    // Evaluation: errors and improvements > table > td
    "The cup and thermometer absorb some energy, which is ignored in <i>mc</i>Δ<i>T</i>": "杯和溫度計會吸收一些能量，而 <i>mc</i>Δ<i>T</i> 沒有計及這部分",

    // Evaluation: errors and improvements > table > td
    "Systematic. Δ<i>T</i> too small; larger with a glass beaker than with polystyrene.": "系統誤差。Δ<i>T</i> 偏小；用玻璃燒杯時比用聚苯乙烯杯時更大。",

    // Evaluation: errors and improvements > table > td
    "Use polystyrene, which has a small heat capacity and is a good insulator": "使用聚苯乙烯，它的熱容量小，而且是良好的絕熱體",

    // Evaluation: errors and improvements > table > td
    "Assuming density 1.00 g cm<sup>-3</sup> and <i>c</i> = 4.18 J g<sup>-1</sup> K<sup>-1</sup> for the solution": "假設溶液的密度為 1.00 g cm<sup>-3</sup>，<i>c</i> = 4.18 J g<sup>-1</sup> K<sup>-1</sup>",

    // Evaluation: errors and improvements > table > td
    "Small, either way (the true <i>c</i> of the solution is a little lower)": "影響很小，方向不定（溶液真正的 <i>c</i> 稍低一些）",

    // Evaluation: errors and improvements > table > td
    "Accepted simplification; keep solutions dilute": "可接受的簡化；溶液要保持稀",

    // Evaluation: errors and improvements > table > td
    "Measuring cylinder volumes (±0.5 cm<sup>3</sup>) and the stated concentrations": "量筒的體積（±0.5 cm<sup>3</sup>）和標示的濃度",

    // Evaluation: errors and improvements > table > td
    "Random and systematic. <i>n</i> and <i>m</i> are not exactly as assumed, so |Δ<i>H</i>| can come out too high or too low.": "隨機誤差和系統誤差。<i>n</i> 和 <i>m</i> 並不完全如假設的那樣，所以 |Δ<i>H</i>| 可能偏高，也可能偏低。",

    // Evaluation: errors and improvements > table > td
    "Use a pipette or burette; standardise the solutions": "使用移液管或滴定管；標定溶液",

    // Evaluation: errors and improvements > table > td
    "Glass thermometer read to ±0.5 °C, so Δ<i>T</i> has a large percentage uncertainty": "玻璃溫度計只能讀至 ±0.5 °C，所以 Δ<i>T</i> 的百分不確定度很大",

    // Evaluation: errors and improvements > table > td
    "Random. Scatter in Δ<i>T</i> in either direction.": "隨機誤差。Δ<i>T</i> 向任何一個方向分散。",

    // Evaluation: errors and improvements > table > td
    "Digital probe (±0.1 °C) or a data logger; a bigger Δ<i>T</i> from more concentrated solutions": "數字探頭（±0.1 °C）或數據記錄器；用較濃的溶液，得到較大的 Δ<i>T</i>",

    // Evaluation: errors and improvements > table > td
    "Combustion: most of the heat from the flame goes into the air, not the water": "燃燒：火焰的大部分熱都傳到空氣中，而不是水中",

    // Evaluation: errors and improvements > table > td
    "Systematic and large. Δ<i>T</i> far too small, so |Δ<sub>c</sub><i>H</i>| much too low (often a third to a half of the literature value).": "系統誤差，而且很大。Δ<i>T</i> 太小得多，所以 |Δ<sub>c</sub><i>H</i>| 低得多（往往只有文獻值的三分之一至一半）。",

    // Evaluation: errors and improvements > table > td
    "Draught shield; clamp the can close to the flame; lid on the can; stir; use a copper can": "使用擋風罩；把金屬罐夾得靠近火焰；在金屬罐上加蓋；攪拌；使用銅罐",

    // Evaluation: errors and improvements > table > td
    "Incomplete combustion (soot on the can)": "不完全燃燒（金屬罐上有炭黑）",

    // Evaluation: errors and improvements > table > td
    "Systematic. Less energy released per mole, and soot insulates the can. |Δ<sub>c</sub><i>H</i>| too low.": "系統誤差。每摩爾釋出的能量較少，而且炭黑會令金屬罐絕熱。|Δ<sub>c</sub><i>H</i>| 偏低。",

    // Evaluation: errors and improvements > table > td
    "Adjust the wick; ensure a good air supply; clean the can between runs": "調節燈芯；確保空氣供應充足；每次實驗之間清潔金屬罐",

    // Evaluation: errors and improvements > table > td
    "Fuel evaporates from the wick after the flame is out": "火焰熄滅後，燃料從燈芯蒸發",

    // Evaluation: errors and improvements > table > td
    "Systematic. Mass lost is more than mass burned, so <i>n</i> too big and |Δ<sub>c</sub><i>H</i>| too low.": "系統誤差。減少的質量多於燃燒掉的質量，所以 <i>n</i> 偏大，|Δ<sub>c</sub><i>H</i>| 偏低。",

    // Evaluation: errors and improvements > table > td
    "Cap the burner at once and weigh immediately": "立即蓋上燈蓋，並馬上稱量",

    // Evaluation: errors and improvements > table > td
    "Water formed leaves as vapour, so the energy released as it condenses is not collected": "生成的水以蒸氣的形態離開，所以它凝結時釋出的能量沒有被收集到",

    // Evaluation: errors and improvements > table > td
    "Systematic. The literature value is for liquid water, so |Δ<sub>c</sub><i>H</i>| too low.": "系統誤差。文獻值是以液態水計算的，所以 |Δ<sub>c</sub><i>H</i>| 偏低。",

    // Evaluation: errors and improvements > table > td
    "Cannot be fixed with a burner; state it as a limitation": "用酒精燈無法糾正；把它寫成實驗的限制",

    // Evaluation: errors and improvements > table > td
    "Heat absorbed by the metal can, not included in <i>mc</i>Δ<i>T</i> of the water": "金屬罐吸收的熱，沒有計入水的 <i>mc</i>Δ<i>T</i> 中",

    // Evaluation: errors and improvements > table > td
    "Systematic. |Δ<sub>c</sub><i>H</i>| too low, but small by comparison with the heat lost to the air.": "系統誤差。|Δ<sub>c</sub><i>H</i>| 偏低，但與散失到空氣中的熱相比，影響很小。",

    // Evaluation: errors and improvements > table > td
    "Use a thin can; or find the can’s heat capacity separately (beyond the course)": "使用薄壁的罐；或另行求出罐的熱容量（超出課程範圍）",

    // Evaluation: errors and improvements > common mistake > p
    "“Human error” earns no marks, and “heat loss” on its own earns little. Say what is lost and where it goes, which way it moves the result, and give an improvement that tackles that cause. Remember too that repeating the experiment does not reduce heat loss.": "「人為錯誤」得不到分數，只寫「熱損失」也只得很少分數。要說明甚麼損失了、它去了哪裏、它令結果偏向哪一方，並提出針對該原因的改善方法。還要記住，重複實驗並不能減少熱損失。",

    // Exam practice > data-toc attribute
    // Exam practice > h2
    "Exam practice": "試題練習",

    // Exam practice > p
    "These questions are in the style of Paper 1B: they are built on the experiments you have just done. Work on paper first, then check.": "這些題目是 Paper 1B 的風格：以你剛做過的實驗為基礎。先在紙上作答，然後核對。",

    // Exam practice > data-title attribute
    "Lab 11 exam practice": "Lab 11 試題練習",

    // Exam practice > not needed for IB > p
    "The heat capacity of the calorimeter itself (a calorimeter constant), bomb calorimetry and the difference between Δ<i>H</i> and Δ<i>U</i> are not in the course. In this lab <i>Q</i> = <i>mc</i>Δ<i>T</i> uses the water or solution only. The two experiments here are typical school practicals, not a required list. Calculations of enthalpy changes from enthalpies of formation or combustion tables are Additional HL, in Reactivity 1.2.": "量熱器本身的熱容量（量熱器常數）、彈式量熱法，以及 Δ<i>H</i> 與 Δ<i>U</i> 的分別，都不在課程之內。本實驗中，<i>Q</i> = <i>mc</i>Δ<i>T</i> 只用於水或溶液。這裏的兩個實驗是典型的中學實驗，並不是必考的清單。利用生成焓或燃燒焓表計算焓變，屬於 Additional HL，在 Reactivity 1.2。",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Polystyrene cup with a lid": "有蓋的聚苯乙烯杯",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Polystyrene cup, no lid": "聚苯乙烯杯，無蓋",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Glass beaker, no lid": "玻璃燒杯，無蓋",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Ethanol, C₂H₅OH": "Ethanol, C₂H₅OH",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "ethanol": "ethanol",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Propan-1-ol, C₃H₇OH": "Propan-1-ol, C₃H₇OH",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "propan-1-ol": "propan-1-ol",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Butan-1-ol, C₄H₉OH": "Butan-1-ol, C₄H₉OH",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "butan-1-ol": "butan-1-ol",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Experiment": "實驗",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Neutralization: HCl(aq) + NaOH(aq)": "中和：HCl(aq) + NaOH(aq)",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Combustion: alcohol in a spirit burner": "燃燒：酒精燈中的醇",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Container": "容器",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Amounts": "用量",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Timing": "計時",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Thermometer": "溫度計",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Digital probe (±0.1 °C)": "數字探頭（±0.1 °C）",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Glass, 1 °C divisions (±0.5 °C)": "玻璃溫度計，每格 1 °C（±0.5 °C）",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Log a reading every": "讀數間隔",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "15 s": "15 s",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "30 s": "30 s",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "60 s": "60 s",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Clock speed": "時鐘速度",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "10 × real time": "10 × 真實時間",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "30 × real time": "30 × 真實時間",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "60 × real time": "60 × 真實時間",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Start": "開始",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Run to the end": "直接完成",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "New run": "新的實驗",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "50.0 cm³ + 50.0 cm³, both 1.00 mol dm⁻³": "50.0 cm³ + 50.0 cm³，濃度均為 1.00 mol dm⁻³",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "25.0 cm³ + 25.0 cm³, both 1.00 mol dm⁻³": "25.0 cm³ + 25.0 cm³，濃度均為 1.00 mol dm⁻³",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Add the NaOH at 150 s": "在 150 s 加入 NaOH",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "With a draught shield": "有擋風罩",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "No draught shield": "沒有擋風罩",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Burn for 120 s": "燃燒 120 s",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Burn for 180 s": "燃燒 180 s",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Time": "時間",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Stage": "階段",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Readings": "讀數",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Apparatus. Neutralization: an insulated cup of solution with a thermometer and a stirrer. Combustion: a spirit burner under a metal can of water with a thermometer and a stirrer. The drawing shows the thermometer level and whether the flame is lit.": "儀器。中和：盛有溶液的隔熱杯，附有溫度計和攪拌棒。燃燒：金屬罐中的水置於酒精燈上方，附有溫度計和攪拌棒。圖中顯示溫度計的液面高度，以及火焰是否點着。",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Run finished": "實驗完成",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Pause": "暫停",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Continue": "繼續",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "NaOH added; stirring starts": "已加入 NaOH；開始攪拌",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "mixture, stirring": "混合物，攪拌中",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "acid in the cup, stirring": "杯中的酸，攪拌中",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "flame out, stirring": "已熄火，攪拌中",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "flame lit; soot on the can": "火焰點着；金屬罐上有炭黑",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "flame lit, stirring": "火焰點着，攪拌中",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "water in the can, stirring": "罐中的水，攪拌中",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "burner lit": "酒精燈已點燃",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "flame out; burner capped": "已熄火；已蓋上燈蓋",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "{s} s": "{s} s",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "{T} °C": "{T} °C",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Measurements for this run": "這次實驗的量度數據",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Hydrochloric acid, HCl(aq)": "鹽酸，HCl(aq)",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "{V} cm³ (±0.5 cm³), 1.00 mol dm⁻³": "{V} cm³（±0.5 cm³），1.00 mol dm⁻³",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Sodium hydroxide, NaOH(aq)": "氫氧化鈉，NaOH(aq)",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Assume for the solution": "對溶液的假設",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "density 1.00 g cm⁻³, c = 4.18 J g⁻¹ K⁻¹": "密度 1.00 g cm⁻³，c = 4.18 J g⁻¹ K⁻¹",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Mass of water in the can": "罐中水的質量",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "{m} g (±0.1 g)": "{m} g (±0.1 g)",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Fuel": "燃料",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "{name}, M = {M} g mol⁻¹": "{name}, M = {M} g mol⁻¹",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Burner and fuel before": "燃燒前的酒精燈連燃料",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "{m} g (±0.01 g)": "{m} g (±0.01 g)",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Burner and fuel after": "燃燒後的酒精燈連燃料",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "not weighed yet": "尚未稱量",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Draught shield": "擋風罩",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "yes": "有",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "no": "沒有",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Raw data: {what}": "原始數據：{what}",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "neutralization": "中和",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "combustion": "燃燒",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "±1 s": "±1 s",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "±0.5 °C": "±0.5 °C",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "±0.1 °C": "±0.1 °C",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "What you see": "你所見到的",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "No readings yet.": "還沒有讀數。",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Graph of temperature against time for the readings in the table": "表中讀數的溫度對時間圖",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "readings": "讀數",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "draught shield": "擋風罩",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "no draught shield": "沒有擋風罩",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "stopwatch": "秒錶",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "thermometer": "溫度計",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "state": "狀態",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Starting temperature": "起始溫度",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Extrapolated temperature": "外推溫度",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "ΔT, extrapolated": "ΔT，外推",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "ΔH, extrapolated": "ΔH，外推",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Fit the line from": "擬合直線的起點",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Fit the line to": "擬合直線的終點",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Choose a sensible part of the curve": "請選擇曲線上合適的部分",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Empty graph: no finished run yet": "空白圖：還沒有完成的實驗",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "The run is not finished. Press “Run to the end” in the experiment above, then come back here.": "實驗尚未完成。請在上面的實驗中按「直接完成」，然後回到這裏。",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Run the experiment above first. Press “Run to the end”, then come back here.": "請先進行上面的實驗。按「直接完成」，然後回到這裏。",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Choose at least two readings after the event for the line of best fit.": "請在事件之後至少選擇兩個讀數，用來畫最佳擬合線。",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "mixing": "混合",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "flame out": "熄火",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "{T} K": "{T} K",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "{H} kJ mol⁻¹": "{H} kJ mol⁻¹",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Graph of temperature against time. The line of best fit through the chosen cooling readings is extended back to the time of {ev}.": "溫度對時間的圖。通過所選的冷卻讀數畫出的最佳擬合線，被延伸回{ev}的時間。",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "line of best fit, extrapolated": "最佳擬合線，外推",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "{T} °C at {s} s": "{s} s 時為 {T} °C",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Worked out from the line you drew (check your own working first)": "根據你所畫的直線算出（請先核對自己的運算）",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "From the highest reading": "由最高讀數得出",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "From the extrapolated line": "由外推線得出",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Temperature after": "經過下列時間後的溫度",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "{n} mol ({what})": "{n} mol（{what}）",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "limiting reactant, from c × V": "限量反應物，由 c × V 求得",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "fuel burned, from the loss in mass ÷ M": "燃燒掉的燃料，由質量減少 ÷ M 求得",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "kJ mol⁻¹": "kJ mol⁻¹",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Literature (textbook) value": "文獻（課本）值",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Percentage error": "百分誤差",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Percentage uncertainty in ΔH": "ΔH 的百分不確定度",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Slope of the line: {s} K per minute. Percentage uncertainties added: ΔT {a} %, mass {b} %, amount {c} %.": "直線的斜率：每分鐘 {s} K。相加的百分不確定度：ΔT {a} %、質量 {b} %、量 {c} %。",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "The percentage error is no bigger than the percentage uncertainty: the result agrees with the textbook value within its uncertainty.": "百分誤差不大於百分不確定度：結果在不確定度範圍內與課本值吻合。",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "The percentage error is bigger than the percentage uncertainty: look for a systematic error such as heat loss or heat absorbed by the container.": "百分誤差大於百分不確定度：要找出系統誤差，例如熱損失或容器吸收的熱。",

    // widget string (assets/js/widgets-lab-calorimetry.js)
    "Only about {p} % of the literature energy per mole shows up in the water. The rest went to the air and the apparatus, or the fuel did not burn completely. That is a systematic error, far bigger than the percentage uncertainty.": "釋出的文獻能量（以每摩爾計）只有約 {p} % 顯示在水中。其餘的去了空氣和儀器，或者燃料沒有完全燃燒。這是系統誤差，遠大於百分不確定度。",

  }
});
