/* lab-titration — zh-Hant translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('zh-Hant', 'lab-titration', {
  strings: {

    // page title (browser tab)
    "Lab 15 Acid–base titration | IB Chem Lab": "實驗 15 酸鹼滴定 | IB Chem Lab",

    // Acid–base titration > page header > p
    "Lab 15 · Reactivity 3.1": "實驗 15 · Reactivity 3.1",

    // Acid–base titration > page header > h1
    "Acid–base titration": "酸鹼滴定",

    // Acid–base titration > page header > span
    "How can careful measurements of volume tell us the concentration of an acid or a base, and how sure can we be of the answer?": "小心量度體積，怎樣可以讓我們得出酸或鹼的濃度？我們對答案又有多大把握？",

    // What you need to be able to do > h2
    "What you need to be able to do": "你要做得到的事",

    // What you need to be able to do > p
    "This lab practises the skills behind neutralization and titration in Reactivity 3.1 (and the amount-of-substance calculations of Reactivity 2.1). The checklist items marked HL are Additional HL, and are hidden in “SL core only” mode. Tick each item when you can do it without help.": "這個實驗練習 Reactivity 3.1 中中和與滴定背後的技能（以及 Reactivity 2.1 的物質的量計算）。標示 HL 的清單項目屬於 Additional HL，在「只顯示 SL 核心」模式下會隱藏。當你能獨自做到某一項時，就把它剔選。",

    // What you need to be able to do > checklist > span
    "Describe how to use a pipette and a burette correctly, including rinsing, filling, removing air from the tip and reading the meniscus.": "描述如何正確使用移液管和滴定管，包括沖洗、注入溶液、排出管尖的空氣和讀取彎液面。",

    // What you need to be able to do > checklist > span
    "Name the independent, dependent and controlled variables of a titration, and give real safety precautions.": "指出滴定的自變量、因變量和控制變量，並寫出切實的安全預防措施。",

    // What you need to be able to do > checklist > span
    "Record burette readings to ±0.05 cm³ in a table with headings and units, and work out each titre.": "把滴定管讀數記錄在附有標題和單位的表中，準確至 ±0.05 cm³，並求出每次的滴定體積（titre）。",

    // What you need to be able to do > checklist > span
    "Do a rough titration, then accurate ones until two or more titres are concordant (within 0.10 cm³), and average only those.": "先做粗略滴定，再做準確滴定，直至有兩個或以上的滴定體積相符（相差在 0.10 cm³ 以內），並只對這些數值求平均值。",

    // What you need to be able to do > checklist > span
    "Use the mole ratio from the equation to calculate the concentration of the unknown in mol dm⁻³.": "利用方程式的摩爾比，計算未知溶液的濃度，以 mol dm⁻³ 表示。",

    // What you need to be able to do > checklist > span
    "Find the uncertainty of the titre and of the pipette, add the percentage uncertainties for the result, and compare the result with a percentage error.": "求出滴定體積和移液管的不確定度，把百分不確定度相加得出結果的不確定度，並以百分誤差與結果比較。",

    // What you need to be able to do > checklist > span
    "Say what an indicator does and describe the colour change of methyl orange and phenolphthalein.": "說明指示劑的作用，並描述甲基橙和酚酞的顏色變化。",

    // What you need to be able to do > checklist > span
    "Identify random and systematic errors in a titration and suggest improvements that fix them.": "找出滴定中的隨機誤差和系統誤差，並提出能夠糾正它們的改善方法。",

    // What you need to be able to do > checklist > Additional HL > span
    "Take pH readings during a titration, plot the pH curve and find the equivalence point from the steepest section.": "在滴定期間量度 pH，繪畫 pH 曲線，並從最陡的部分找出當量點。",

    // What you need to be able to do > checklist > Additional HL > span
    "Tell the equivalence point from the end point, and choose an indicator whose colour-change range lies on the steep part of the curve.": "區分當量點和終點，並選擇一種變色範圍落在曲線陡峭部分的指示劑。",

    // The chemistry behind it > data-toc attribute
    // The chemistry behind it > h2
    "The chemistry behind it": "背後的化學",

    // The chemistry behind it > p
    "A <dfn data-def=\"A method of finding the concentration of a solution by measuring the volume of another solution of known concentration that reacts exactly with it.\">titration</dfn> measures how much of one solution is needed to react exactly with a measured volume of another. For an acid and a base the reaction is neutralization. A strong acid and a strong base, and the weak acid ethanoic acid with a strong base, react in a 1 : 1 ratio:": "<dfn data-def=\"透過量度與另一種濃度已知的溶液恰好反應所需的體積，求出該溶液濃度的方法。\">滴定 <span class=\"en-term\">(titration)</span></dfn>量度的是：要用多少某一種溶液，才能與一定體積的另一種溶液恰好反應。對酸和鹼來說，這個反應就是中和。強酸與強鹼，以及弱酸乙酸與強鹼，都以 1 : 1 的比例反應：",

    // The chemistry behind it > data-def attribute
    "A method of finding the concentration of a solution by measuring the volume of another solution of known concentration that reacts exactly with it.": "透過量度與另一種濃度已知的溶液恰好反應所需的體積，求出該溶液濃度的方法。",

    // The chemistry behind it > p
    "The solution in the burette is the <dfn data-def=\"A solution whose concentration is known accurately.\">standard solution</dfn>. The solution in the flask is the one you want to find out about. The point at which exactly equal amounts have reacted (here, equal moles of H<sup>+</sup> and OH<sup>−</sup>) is the <dfn data-def=\"The point in a titration at which the amounts of the two reactants are exactly in the ratio of the balanced equation.\">equivalence point</dfn>. You cannot see it directly, so you add an indicator that changes colour near it. The point where the indicator changes colour is the <dfn data-def=\"The point in a titration at which the indicator changes colour. It is where you stop, and it should be as close as possible to the equivalence point.\">end point</dfn>.": "滴定管內的溶液是<dfn data-def=\"濃度準確已知的溶液。\">標準溶液 <span class=\"en-term\">(standard solution)</span></dfn>。錐形瓶內的溶液是你想了解的溶液。兩者恰好完全反應（在這裏，即 H<sup>+</sup> 和 OH<sup>−</sup> 的摩爾數相等）的一點，就是<dfn data-def=\"滴定中兩種反應物的量恰好符合配平方程式所示比例的一點。\">當量點 <span class=\"en-term\">(equivalence point)</span></dfn>。你無法直接看見它，所以要加入一種在當量點附近變色的指示劑。指示劑變色的一點就是<dfn data-def=\"滴定中指示劑變色的一點。你在這一點停止滴定，而它應盡可能接近當量點。\">終點 <span class=\"en-term\">(end point)</span></dfn>。",

    // The chemistry behind it > data-def attribute
    "A solution whose concentration is known accurately.": "濃度準確已知的溶液。",

    // The chemistry behind it > data-def attribute
    "The point in a titration at which the amounts of the two reactants are exactly in the ratio of the balanced equation.": "滴定中兩種反應物的量恰好符合配平方程式所示比例的一點。",

    // The chemistry behind it > data-def attribute
    "The point in a titration at which the indicator changes colour. It is where you stop, and it should be as close as possible to the equivalence point.": "滴定中指示劑變色的一點。你在這一點停止滴定，而它應盡可能接近當量點。",

    // The chemistry behind it > equation > dd
    "amount of solute <span class=\"unit\">mol</span>": "溶質的量 <span class=\"unit\">mol</span>",

    // The chemistry behind it > equation > dd
    "concentration <span class=\"unit\">mol dm⁻³</span>": "濃度 <span class=\"unit\">mol dm⁻³</span>",

    // The chemistry behind it > equation > dd
    "volume of solution in dm³ (cm³ ÷ 1000)": "溶液體積，以 dm³ 表示（cm³ ÷ 1000）",

    // The chemistry behind it > p
    "For a 1 : 1 reaction, <i>c</i><sub>acid</sub> × <i>V</i><sub>acid</sub> = <i>c</i><sub>base</sub> × <i>V</i><sub>base</sub>, and the volumes can stay in cm³ because the 1000 cancels. For a ratio other than 1 : 1, always go through moles and the equation.": "對 1 : 1 的反應，<i>c</i><sub>acid</sub> × <i>V</i><sub>acid</sub> = <i>c</i><sub>base</sub> × <i>V</i><sub>base</sub>，而體積可以保持以 cm³ 為單位，因為 1000 會約去。如果比例不是 1 : 1，就一定要先通過摩爾數和方程式計算。",

    // The chemistry behind it > h3
    "Two indicators": "兩種指示劑",

    // The chemistry behind it > table > caption
    "Indicators used in this lab (textbook colour-change ranges)": "本實驗使用的指示劑（課本的變色範圍）",

    // The chemistry behind it > table > th
    "Indicator": "指示劑",

    // The chemistry behind it > table > th
    "pH range of the colour change": "變色的 pH 範圍",

    // The chemistry behind it > table > th
    "Colour in acid": "在酸中的顏色",

    // The chemistry behind it > table > th
    "Colour in alkali": "在鹼中的顏色",

    // The chemistry behind it > table > th
    "methyl orange": "甲基橙",

    // The chemistry behind it > table > td
    // widget string (assets/js/widgets-lab-titration.js)
    "red": "紅色",

    // The chemistry behind it > table > td
    "yellow (orange in between)": "黃色（中間為橙色）",

    // The chemistry behind it > table > th
    "phenolphthalein": "酚酞",

    // The chemistry behind it > table > td
    // widget string (assets/js/widgets-lab-titration.js)
    "colourless": "無色",

    // The chemistry behind it > table > td
    // widget string (assets/js/widgets-lab-titration.js)
    "pink": "粉紅色",

    // The chemistry behind it > p
    "These ranges are textbook values. In the simulation, the colours in the drawing are stand-ins drawn from the site’s colour palette, and the colour name is always written beside them. For why an indicator works, and for how to choose one, see <a href=\"../topics/r3-1h.html#indicators\">indicators</a> and <a href=\"../topics/r3-1h.html#choosing\">choosing an indicator</a> (Additional HL). For the strong acid–strong base curve, see <a href=\"../topics/r3-1.html#ph-curves\">titration curves</a>.": "這些範圍是課本的數值。在模擬中，圖中的顏色只是取自本網站調色板的替代色，旁邊一定寫有顏色的名稱。關於指示劑的原理，以及如何選擇指示劑，請參閱<a href=\"../topics/r3-1h.html#indicators\">指示劑</a>和<a href=\"../topics/r3-1h.html#choosing\">選擇指示劑</a>（Additional HL）。關於強酸與強鹼的曲線，請參閱<a href=\"../topics/r3-1.html#ph-curves\">滴定曲線</a>。",

    // Aim, variables and safety > data-toc attribute
    // Aim, variables and safety > h2
    "Aim, variables and safety": "目的、變量和安全",

    // Aim, variables and safety > p
    "<strong>Aim:</strong> to find the concentration of an unknown acid (or base) by titration against a standard solution, to compare the result with the accepted value, and to decide whether any difference can be explained by the uncertainties of the apparatus.": "<strong>目的：</strong>以標準溶液進行滴定，求出未知酸（或鹼）的濃度，把結果與公認值比較，並判斷兩者的差異能否以儀器的不確定度來解釋。",

    // Aim, variables and safety > table > caption
    "Variables": "變量",

    // Aim, variables and safety > table > th
    "Type": "類型",

    // Aim, variables and safety > table > th
    "Variable": "變量",

    // Aim, variables and safety > table > th
    "How it is measured or kept the same": "如何量度或保持不變",

    // Aim, variables and safety > table > th
    "Independent": "自變量",

    // Aim, variables and safety > table > td
    "the solution being analysed (and, when you compare indicators, the indicator used)": "被分析的溶液（比較指示劑時，還有所用的指示劑）",

    // Aim, variables and safety > table > td
    "the unknown acid or base; one indicator per set of titrations": "未知的酸或鹼；每組滴定只用一種指示劑",

    // Aim, variables and safety > table > th
    "Dependent": "因變量",

    // Aim, variables and safety > table > td
    "volume of standard solution needed to reach the end point (the titre)": "到達終點所需的標準溶液體積（滴定體積，titre）",

    // Aim, variables and safety > table > td
    "burette, each reading ±0.05 cm³; judge the first permanent colour change, always on the same white tile": "滴定管，每個讀數 ±0.05 cm³；判斷第一次持久的顏色變化，並一律在同一塊白瓷磚上進行",

    // Aim, variables and safety > table > th
    "Controlled": "控制變量",

    // Aim, variables and safety > table > td
    "volume of the solution in the flask": "錐形瓶內溶液的體積",

    // Aim, variables and safety > table > td
    "25.00 cm³ by pipette (±0.06 cm³) every time": "每次都用移液管量取 25.00 cm³（±0.06 cm³）",

    // Aim, variables and safety > table > td
    "concentration of the standard solution": "標準溶液的濃度",

    // Aim, variables and safety > table > td
    "same burette solution, kept stoppered; not diluted by rinsing water": "使用同一種滴定管溶液，並保持蓋緊；不會被沖洗用的水稀釋",

    // Aim, variables and safety > table > td
    "indicator and number of drops": "指示劑和滴數",

    // Aim, variables and safety > table > td
    "the same indicator, 3 drops, in every flask. The indicator is itself a weak acid or base and uses a tiny amount of titrant.": "每個錐形瓶都用同一種指示劑，3 滴。指示劑本身是弱酸或弱鹼，會消耗極少量的滴定劑。",

    // Aim, variables and safety > table > td
    "temperature": "溫度",

    // Aim, variables and safety > table > td
    "room temperature; solutions left in the room so that glassware is not warm": "室溫；把溶液放在室內，令玻璃儀器不會是暖的",

    // Aim, variables and safety > h3
    "Equipment": "儀器",

    // Aim, variables and safety > li
    "50 cm³ burette, a small funnel, retort stand with a clamp and a white tile": "50 cm³ 滴定管、小漏斗、附夾的鐵架和白瓷磚",

    // Aim, variables and safety > li
    "25.00 cm³ pipette with a pipette filler (never use your mouth)": "25.00 cm³ 移液管和移液管膠泵（絕對不可用口吸）",

    // Aim, variables and safety > li
    "250 cm³ conical flasks, wash bottle of distilled water, beakers for the solutions": "250 cm³ 錐形瓶、盛蒸餾水的洗瓶、盛溶液用的燒杯",

    // Aim, variables and safety > li
    "0.1000 mol dm⁻³ standard NaOH or HCl; the unknown acid or base; methyl orange and phenolphthalein indicator solutions": "0.1000 mol dm⁻³ 標準 NaOH 或 HCl；未知的酸或鹼；甲基橙和酚酞指示劑溶液",

    // Aim, variables and safety > p
    "Wear eye protection. At about 0.1 mol dm⁻³, sodium hydroxide can irritate the eyes and skin and hydrochloric acid is a low hazard, but keep both out of your eyes; wash off any splash with plenty of water. Take more care with any stock solution that is more concentrated. Phenolphthalein is usually supplied as a solution in ethanol, which is flammable, so keep it away from flames. Methyl orange is toxic if swallowed. Use a pipette filler and a funnel, take the funnel out of the burette before you start so a drip cannot fall in and spoil the reading, and mop up spills at once. Clamp the burette firmly, so that it cannot topple, and keep glassware away from the edge of the bench.": "佩戴護目鏡。濃度約 0.1 mol dm⁻³ 時，氫氧化鈉會刺激眼睛和皮膚，氫氯酸的危險性低，但兩者都要避免濺入眼睛；如有濺出，用大量清水沖洗。處理濃度較高的儲備溶液時要更加小心。酚酞通常是以乙醇溶液供應，乙醇易燃，所以要遠離火焰。甲基橙吞服後有毒。要使用移液管膠泵和漏斗；開始前先把漏斗從滴定管取走，以免有水滴掉入而影響讀數；溢出的液體要立即抹乾。把滴定管夾穩，使它不會傾倒，並讓玻璃儀器遠離實驗桌邊緣。",

    // Method > h2
    "Method": "實驗步驟",

    // Method > h3
    "Preparing the apparatus": "準備儀器",

    // Method > li
    "Rinse the burette with a little of the solution it will hold, running some through the tip. <em>Why:</em> water left on the wall would dilute the solution and make the titre too large.": "用少量將要盛載的溶液沖洗滴定管，並讓一些溶液流經管尖。<em>原因：</em>管壁上殘留的水會稀釋溶液，令滴定體積偏大。",

    // Method > li
    "Rinse the pipette with a little of the solution it will hold. <em>Why:</em> the same reason. Do <em>not</em> rinse the pipette or the burette with water just before use.": "用少量將要盛載的溶液沖洗移液管。<em>原因：</em>理由相同。在使用前，<em>不要</em>用水沖洗移液管或滴定管。",

    // Method > li
    "Rinse the conical flask with distilled water only. <em>Why:</em> a damp flask is fine because it does not change the number of moles of acid or base you put in. Rinsing it with the solution would add extra moles.": "錐形瓶只用蒸餾水沖洗。<em>原因：</em>瓶內有水也沒有問題，因為這不會改變你放入的酸或鹼的摩爾數。如果用溶液沖洗，就會額外增加摩爾數。",

    // Method > li
    "Fill the burette using a funnel, then take the funnel out. Open the tap so the tip is completely filled and there is no air bubble, and set the level a little below the 0 mark. <em>Why:</em> an air bubble in the tip leaves during the titration and makes the volume read from the scale larger than the volume delivered.": "用漏斗把溶液注入滴定管，然後取走漏斗。打開活塞，讓管尖完全充滿溶液而沒有氣泡，並把液面調至略低於 0 刻度。<em>原因：</em>管尖的氣泡會在滴定期間排出，令從刻度讀出的體積大於實際放出的體積。",

    // Method > h3
    "Titrating": "進行滴定",

    // Method > li
    "Use the pipette to put 25.00 cm³ of the solution in the flask, touching the tip against the wall for a moment, and add 3 drops of indicator. Stand the flask on a white tile. <em>Why:</em> the tile makes the colour change easy to see. Do not blow out the last drop.": "用移液管把 25.00 cm³ 的溶液放入錐形瓶，並讓管尖輕貼瓶壁片刻，然後加入 3 滴指示劑。把錐形瓶放在白瓷磚上。<em>原因：</em>白瓷磚令顏色變化容易看見。不要吹出最後一滴。",

    // Method > li
    "Record the initial burette reading to the nearest 0.05 cm³, with your eye level with the bottom of the meniscus.": "記錄滴定管的初讀數，準確至 0.05 cm³，視線要與彎液面底部齊平。",

    // Method > li
    "<strong>Rough titration:</strong> run in the titrant about 1 cm³ at a time, swirling all the time, until the colour changes. Record the volume. <em>Why:</em> this tells you roughly where the end point is, so that you can approach it slowly next time. The rough titre is not used in the average.": "<strong>粗略滴定：</strong>每次約加入 1 cm³ 滴定劑，並不斷搖動，直至顏色改變。記錄體積。<em>原因：</em>這可以讓你大約知道終點在哪裏，下一次就可以慢慢接近終點。粗略滴定體積不計入平均值。",

    // Method > li
    "<strong>Accurate titrations:</strong> refill to near zero and add titrant quickly until about 2 cm³ before the rough titre, then add it drop by drop. Wash the inside of the flask with distilled water from the wash bottle. <em>Why:</em> the washing water adds no moles of acid or base, and it brings drops from the wall into the solution.": "<strong>準確滴定：</strong>把滴定管重新注滿至接近零，快速加入滴定劑至比粗略滴定體積少約 2 cm³ 的位置，然後逐滴加入。用洗瓶中的蒸餾水沖洗錐形瓶內壁。<em>原因：</em>沖洗用的水不會增加酸或鹼的摩爾數，而且會把瓶壁上的液滴沖入溶液。",

    // Method > li
    "Stop at the first permanent colour change (it lasts 30 s). Record the final reading.": "在第一次持久的顏色變化出現時停止（顏色維持 30 s）。記錄末讀數。",

    // Method > li
    "Repeat until you have at least two accurate titres within 0.10 cm³ of each other (concordant). Take the mean of these titres only.": "重複實驗，直至至少有兩個準確的滴定體積彼此相差在 0.10 cm³ 以內（即相符）。只對這些滴定體積求平均值。",

    // Run the experiment > data-toc attribute
    // Run the experiment > h2
    "Run the experiment": "進行實驗",

    // Run the experiment > p
    "Choose an experiment and an indicator. Move the slider (or use the buttons) to add titrant from the burette, and watch the colour in the flask. About 1 drop is 0.05 cm³. When you reach the end point, press “Record rough titration” (the first time) or “Record accurate titration”. The burette is refilled to a new starting reading each time. Press “Analyse my titres” to get the mean of the concordant titres, the concentration and the percentage error. Each new run gives a different hidden concentration, a pipette whose true volume differs a little from 25.00 cm³, and a small random error when you read the burette, just as in a real lab.": "選擇一個實驗和一種指示劑。移動滑桿（或按按鈕），從滴定管加入滴定劑，並留意錐形瓶中的顏色。大約 1 滴是 0.05 cm³。到達終點時，按「記錄粗略滴定」（第一次）或「記錄準確滴定」。每次滴定管都會重新注滿到新的起始讀數。按「分析我的滴定體積」，就會得出相符滴定體積的平均值、濃度和百分誤差。每次新的實驗都會有不同的隱藏濃度、真實體積與 25.00 cm³ 略有差異的移液管，以及讀取滴定管時的少量隨機誤差，就像真正的實驗室一樣。",

    // Run the experiment > widget > data-title attribute
    "Titration rig": "滴定裝置",

    // Run the experiment > widget > figcaption
    "The drawing shows the burette (readings in cm³) and the flask. The colour name is written in the readout and beside the flask, because the colours on screen are only stand-ins for the real ones. The model solves the acid–base equilibria at every volume, so the end point of each indicator is where the real one would be.": "圖中顯示滴定管（讀數以 cm³ 表示）和錐形瓶。讀數欄和錐形瓶旁邊都寫有顏色的名稱，因為螢幕上的顏色只是真實顏色的替代色。模型會在每個體積下求解酸鹼平衡，所以每種指示劑的終點都在真實指示劑會出現的位置。",

    // Run the experiment > h3
    "Runs to try": "可嘗試的實驗",

    // Run the experiment > li
    "Unknown HCl with phenolphthalein. Do a rough titration, then three accurate ones, and analyse.": "用酚酞滴定未知的 HCl。先做一次粗略滴定，再做三次準確滴定，然後分析。",

    // Run the experiment > li
    "Same experiment with methyl orange. Is the end point the same? Compare the two means.": "用甲基橙做同一個實驗。終點相同嗎？比較兩個平均值。",

    // Run the experiment > li
    "Unknown ethanoic acid with phenolphthalein. Then repeat with methyl orange. What goes wrong, and how does the colour change look as you add titrant?": "用酚酞滴定未知的乙酸。然後改用甲基橙重複。哪裏出了問題？加入滴定劑時，顏色變化看來怎樣？",

    // Run the experiment > li
    "Standardise NaOH with HCl from the burette and methyl orange. Which way does the colour change, and what do you stop at?": "從滴定管加入 HCl，用甲基橙標定 NaOH。顏色變化的方向是怎樣的？你要在哪一點停止？",

    // Run the experiment > li
    "Deliberately overshoot one titration by a few drops. What happens to your mean if you include it in the average?": "故意讓其中一次滴定超過終點幾滴。如果把它計入平均值，平均值會怎樣？",

    // Run the experiment > key idea > p
    "The rough titration is not wasted: it tells you where to slow down. It is never included in the mean. When you average, use only the accurate titres that agree within 0.10 cm³, which is the combined uncertainty of reading a burette twice.": "粗略滴定並沒有白費：它告訴你應該在哪裏放慢速度。它絕不計入平均值。求平均值時，只使用彼此相差在 0.10 cm³ 以內的準確滴定體積，這個數值是兩次讀取滴定管的合併不確定度。",

    // Run the experiment > Additional HL > h3
    "AHL: measure the pH curve": "AHL：量度 pH 曲線",

    // Run the experiment > Additional HL > p
    "A pH meter dipped in the flask gives the pH after each addition. The graph of pH against volume is the <dfn data-def=\"A graph of pH against the volume of titrant added during a titration.\">pH curve</dfn>. Take the readings for each titration, find the equivalence point from the steepest part of the curve, and see whether the end point of each indicator falls on it. Try all three titrations with both indicators. (The data are simulated: each run has a small calibration error in the meter, and the readings include a little random noise.)": "把 pH 計浸入錐形瓶中，每次加入滴定劑後就可以得到 pH。pH 對體積的圖就是 <dfn data-def=\"滴定期間，pH 對所加入滴定劑體積的圖。\">pH 曲線 <span class=\"en-term\">(pH curve)</span></dfn>。取得每次滴定的讀數，從曲線最陡的部分找出當量點，並看看每種指示劑的終點是否落在其上。用兩種指示劑嘗試全部三個滴定。（數據是模擬的：每次實驗的 pH 計都有少量校準誤差，讀數也含有少量隨機雜訊。）",

    // Run the experiment > Additional HL > data-def attribute
    "A graph of pH against the volume of titrant added during a titration.": "滴定期間，pH 對所加入滴定劑體積的圖。",

    // Run the experiment > widget > Additional HL > data-title attribute
    "pH curve and indicator match": "pH 曲線與指示劑的配合",

    // Run the experiment > widget > Additional HL > figcaption
    "Horizontal lines mark the colour-change range of the chosen indicator; the vertical line is the equivalence point from your readings. The model uses textbook values: p<i>K</i><sub>a</sub> of ethanoic acid 4.76, p<i>K</i><sub>b</sub> of ammonia 4.75, and <i>K</i><sub>w</sub> = 1.0 × 10<sup>−14</sup> at 25 °C. “Suitable” is judged here as: the indicator’s end point is within 0.15 cm³ (3 drops) of the equivalence point.": "水平線標示所選指示劑的變色範圍；垂直線是根據你的讀數得出的當量點。模型使用課本的數值：乙酸的 p<i>K</i><sub>a</sub> 為 4.76，氨的 p<i>K</i><sub>b</sub> 為 4.75，25 °C 時 <i>K</i><sub>w</sub> = 1.0 × 10<sup>−14</sup>。這裏判斷「合適」的標準是：指示劑的終點與當量點相差在 0.15 cm³（3 滴）以內。",

    // Run the experiment > Additional HL > li
    "<strong>HCl with NaOH:</strong> the vertical section is long, so both methyl orange and phenolphthalein work.": "<strong>HCl 與 NaOH：</strong>垂直部分很長，所以甲基橙和酚酞都適用。",

    // Run the experiment > Additional HL > li
    "<strong>Ethanoic acid with NaOH:</strong> the equivalence point is above pH 7 and the vertical section lies at about pH 7 to 10.3. Methyl orange changes colour in the buffer region, long before the equivalence point.": "<strong>乙酸與 NaOH：</strong>當量點高於 pH 7，垂直部分大約位於 pH 7 至 10.3。甲基橙在緩衝區變色，遠早於當量點。",

    // Run the experiment > Additional HL > li
    "<strong>Ammonia with HCl:</strong> the equivalence point is below pH 7, so phenolphthalein changes colour far too early.": "<strong>氨與 HCl：</strong>當量點低於 pH 7，所以酚酞變色得太早。",

    // Processing the data > data-toc attribute
    // Processing the data > h2
    "Processing the data": "數據處理",

    // Processing the data > p
    "Find each titre as final reading − initial reading. Ignore the rough titration. Choose the accurate titres that are concordant (within 0.10 cm³ of each other), take their mean, and use the mean in your calculation. Do not average a titre that is clearly different from the others, and do not throw away a titre only because it is far from what you expected.": "把每個滴定體積求為末讀數 − 初讀數。忽略粗略滴定。選出相符的準確滴定體積（彼此相差在 0.10 cm³ 以內），求它們的平均值，並在計算中使用這個平均值。不要把明顯與其他不同的滴定體積計入平均值，但也不要只因為它與你預期的相差很遠就把它剔除。",

    // Processing the data > table > caption
    "Titration of 25.00 cm³ of hydrochloric acid with 0.1000 mol dm⁻³ sodium hydroxide, phenolphthalein indicator (burette readings ±0.05 cm³)": "以 0.1000 mol dm⁻³ 氫氧化鈉滴定 25.00 cm³ 氫氯酸，酚酞為指示劑（滴定管讀數 ±0.05 cm³）",

    // Processing the data > table > th
    // widget string (assets/js/widgets-lab-titration.js)
    "Titration": "滴定",

    // Processing the data > table > th
    // widget string (assets/js/widgets-lab-titration.js)
    "Initial reading / cm³": "初讀數 / cm³",

    // Processing the data > table > th
    // widget string (assets/js/widgets-lab-titration.js)
    "Final reading / cm³": "末讀數 / cm³",

    // Processing the data > table > th
    // widget string (assets/js/widgets-lab-titration.js)
    "Titre / cm³": "滴定體積 / cm³",

    // Processing the data > table > th
    // widget string (assets/js/widgets-lab-titration.js)
    "rough": "粗略",

    // Processing the data > worked example > h3
    "The concentration of the hydrochloric acid": "氫氯酸的濃度",

    // Processing the data > worked example > p
    "Use the table above. Find the mean titre, the concentration of the hydrochloric acid, its uncertainty, and the percentage error. The concentration marked on the stock bottle is 0.1000 mol dm⁻³. The pipette is 25.00 ± 0.06 cm³.": "使用上表。求平均滴定體積、氫氯酸的濃度及其不確定度，以及百分誤差。儲備溶液瓶上標示的濃度是 0.1000 mol dm⁻³。移液管是 25.00 ± 0.06 cm³。",

    // Processing the data > worked example > data-title attribute
    "Choose the concordant titres": "選出相符的滴定體積",

    // Processing the data > worked example > p
    "The rough titre (26.40) is only a guide. Titre 1 (25.65) is 0.35 cm³ from the others: probably a drop too many. Titres 2, 3 and 4 lie within 0.10 cm³ of one another.": "粗略滴定體積（26.40）只是參考。滴定 1（25.65）與其他相差 0.35 cm³：可能多加了一滴。滴定 2、3 和 4 彼此相差在 0.10 cm³ 以內。",

    // Processing the data > worked example > maths line
    "25.30, 25.20 and 25.25 cm³ (spread 25.30 − 25.20 = 0.10 cm³)": "25.30、25.20 和 25.25 cm³（差距 25.30 − 25.20 = 0.10 cm³）",

    // Processing the data > worked example > data-title attribute
    "Take the mean": "求平均值",

    // Processing the data > worked example > p
    "The mean of concordant titres reduces the effect of random reading error.": "相符滴定體積的平均值可以減少隨機讀數誤差的影響。",

    // Processing the data > worked example > maths line
    "mean titre = (25.30 + 25.20 + 25.25) ÷ 3 = 25.25 cm³": "平均滴定體積 = (25.30 + 25.20 + 25.25) ÷ 3 = 25.25 cm³",

    // Processing the data > worked example > data-title attribute
    "Amount of NaOH": "NaOH 的量",

    // Processing the data > worked example > p
    "Use <i>n</i> = <i>c</i><i>V</i>, with the volume in dm³.": "使用 <i>n</i> = <i>c</i><i>V</i>，體積以 dm³ 表示。",

    // Processing the data > worked example > data-title attribute
    "Use the mole ratio": "使用摩爾比",

    // Processing the data > worked example > p
    "HCl + NaOH → NaCl + H<sub>2</sub>O is 1 : 1, so the moles of HCl in the flask equal the moles of NaOH.": "HCl + NaOH → NaCl + H<sub>2</sub>O 的比例是 1 : 1，所以錐形瓶內 HCl 的摩爾數等於 NaOH 的摩爾數。",

    // Processing the data > worked example > data-title attribute
    "Concentration of the acid": "酸的濃度",

    // Processing the data > worked example > p
    "Divide by the volume of acid, 25.00 cm³ = 0.02500 dm³.": "除以酸的體積，25.00 cm³ = 0.02500 dm³。",

    // Processing the data > worked example > data-title attribute
    "Percentage uncertainty": "百分不確定度",

    // Processing the data > worked example > p
    "The titre is a difference of two readings, so its absolute uncertainty is 0.05 + 0.05 = 0.10 cm³. The concentration is found by a quotient, so add the percentage uncertainties.": "滴定體積是兩個讀數的差，所以它的絕對不確定度是 0.05 + 0.05 = 0.10 cm³。濃度是由商求得的，所以要把百分不確定度相加。",

    // Processing the data > worked example > maths line
    "titre: 0.10 ÷ 25.25 × 100 = 0.40 %; pipette: 0.06 ÷ 25.00 × 100 = 0.24 %": "滴定體積：0.10 ÷ 25.25 × 100 = 0.40 %；移液管：0.06 ÷ 25.00 × 100 = 0.24 %",

    // Processing the data > worked example > maths line
    "total = 0.40 + 0.24 = 0.64 %, so ± 0.64 % × 0.1010 = ± 0.0006 mol dm<sup>−3</sup>": "總和 = 0.40 + 0.24 = 0.64 %，所以 ± 0.64 % × 0.1010 = ± 0.0006 mol dm<sup>−3</sup>",

    // Processing the data > worked example > data-title attribute
    // widget string (assets/js/widgets-lab-titration.js)
    "Percentage error": "百分誤差",

    // Processing the data > worked example > p
    "Compare with the accepted value: |experimental − accepted| ÷ accepted × 100.": "與公認值比較：|實驗值 − 公認值| ÷ 公認值 × 100。",

    // Processing the data > worked example > maths line
    "% error = (0.1010 − 0.1000) ÷ 0.1000 × 100 = 1.0 %": "百分誤差 = (0.1010 − 0.1000) ÷ 0.1000 × 100 = 1.0 %",

    // Processing the data > worked example > p
    "<i>c</i>(HCl) = 0.1010 ± 0.0006 mol dm<sup>−3</sup>; the percentage error is 1.0 %, which is larger than the percentage uncertainty (0.64 %).": "<i>c</i>(HCl) = 0.1010 ± 0.0006 mol dm<sup>−3</sup>；百分誤差是 1.0 %，大於百分不確定度（0.64 %）。",

    // Processing the data > common mistake > p
    "Do not average all the titres “just to use more data”. The rough titre and any titre that is not concordant carry a mistake (an overshoot, a bubble, a splash). Also take care with the volume of the burette solution: the titre is the volume run in, not the final reading.": "不要為了「多用一些數據」而把所有滴定體積都求平均。粗略滴定體積和任何不相符的滴定體積都帶有錯誤（超過終點、氣泡或濺出）。此外，要留意滴定管溶液的體積：滴定體積是放出的體積，不是末讀數。",

    // Processing the data > try it > p
    "A student titrates 25.00 cm³ of ethanoic acid with 0.1000 mol dm⁻³ sodium hydroxide. The concordant titres are 22.45, 22.40 and 22.50 cm³. The ethanoic acid was made up to 0.0910 mol dm⁻³. Calculate the percentage error in the student’s concentration.": "一名學生用 0.1000 mol dm⁻³ 氫氧化鈉滴定 25.00 cm³ 乙酸。相符的滴定體積是 22.45、22.40 和 22.50 cm³。乙酸是配製成 0.0910 mol dm⁻³ 的。計算該學生所得濃度的百分誤差。",

    // Processing the data > try it > li
    "The mean of the concordant titres is 22.45 cm³. Use <i>c</i> = 0.1000 × 22.45 ÷ 25.00.": "相符滴定體積的平均值是 22.45 cm³。使用 <i>c</i> = 0.1000 × 22.45 ÷ 25.00。",

    // Processing the data > try it > li
    "The concentration is 0.0898 mol dm⁻³. Now use |0.0910 − 0.0898| ÷ 0.0910 × 100.": "濃度是 0.0898 mol dm⁻³。然後使用 |0.0910 − 0.0898| ÷ 0.0910 × 100。",

    // Processing the data > try it > maths line
    "mean titre = (22.45 + 22.40 + 22.50) ÷ 3 = 22.45 cm³": "平均滴定體積 = (22.45 + 22.40 + 22.50) ÷ 3 = 22.45 cm³",

    // Processing the data > try it > maths line
    "% error = (0.0910 − 0.0898) ÷ 0.0910 × 100 = 1.3 %": "百分誤差 = (0.0910 − 0.0898) ÷ 0.0910 × 100 = 1.3 %",

    // Processing the data > try it > p
    "The percentage uncertainty is 0.10 ÷ 22.45 × 100 + 0.06 ÷ 25.00 × 100 = 0.45 % + 0.24 % = 0.69 %, which is smaller than the error. A systematic error is likely. The value is low, which fits an end point judged a little early, or a stock solution a little weaker than its label.": "百分不確定度是 0.10 ÷ 22.45 × 100 + 0.06 ÷ 25.00 × 100 = 0.45 % + 0.24 % = 0.69 %，小於誤差。很可能有系統誤差。數值偏低，這與終點判斷得稍早，或儲備溶液比標籤所示稍稀相符。",

    // Processing the data > Additional HL > h3
    "AHL: from a pH curve to the equivalence point and an indicator": "AHL：由 pH 曲線求當量點和選擇指示劑",

    // Processing the data > table > Additional HL > caption
    "pH readings for 25.00 cm³ of ethanoic acid titrated with 0.1000 mol dm⁻³ NaOH (simulated data)": "以 0.1000 mol dm⁻³ NaOH 滴定 25.00 cm³ 乙酸的 pH 讀數（模擬數據）",

    // Processing the data > table > Additional HL > th
    "Volume of NaOH / cm³": "NaOH 的體積 / cm³",

    // Processing the data > table > Additional HL > th
    // widget string (assets/js/widgets-lab-titration.js)
    "pH": "pH",

    // Processing the data > worked example > Additional HL > h3
    "Equivalence point, concentration, p<i>K</i><sub>a</sub> and indicator": "當量點、濃度、p<i>K</i><sub>a</sub> 和指示劑",

    // Processing the data > worked example > Additional HL > p
    "Use the table. Find the equivalence volume and the concentration of the acid. Find the p<i>K</i><sub>a</sub> and <i>K</i><sub>a</sub> of ethanoic acid from the curve. Decide whether methyl orange (3.1–4.4) or phenolphthalein (8.3–10.0) is suitable.": "使用上表。求當量體積和酸的濃度。從曲線求乙酸的 p<i>K</i><sub>a</sub> 和 <i>K</i><sub>a</sub>。判斷甲基橙（3.1–4.4）還是酚酞（8.3–10.0）較合適。",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Find the steep section": "找出陡峭的部分",

    // Processing the data > worked example > Additional HL > p
    "The equivalence point is in the middle of the vertical section of the curve. The pH changes by 3.1 units between 24.9 and 25.1 cm³, and much more slowly elsewhere.": "當量點位於曲線垂直部分的中間。在 24.9 至 25.1 cm³ 之間，pH 改變了 3.1 個單位，而在其他位置的變化慢得多。",

    // Processing the data > worked example > Additional HL > maths line
    "vertical section from 24.9 to 25.1 cm³, middle = 25.0 cm³ (pH 8.73)": "垂直部分由 24.9 至 25.1 cm³，中間 = 25.0 cm³（pH 8.73）",

    // Processing the data > worked example > Additional HL > data-title attribute
    // Uncertainties > table > th
    // widget string (assets/js/widgets-lab-titration.js)
    "Concentration": "濃度",

    // Processing the data > worked example > Additional HL > p
    "1 : 1 reaction, so the acid concentration follows from the equivalence volume.": "這是 1 : 1 的反應，所以酸的濃度可以由當量體積求出。",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Half-equivalence point": "半當量點",

    // Processing the data > worked example > Additional HL > p
    "At half the equivalence volume, half of the acid has been converted to its conjugate base, so [CH<sub>3</sub>COOH] = [CH<sub>3</sub>COO<sup>−</sup>] and pH = p<i>K</i><sub>a</sub>.": "在當量體積的一半時，有一半的酸已轉化為其共軛鹼，所以 [CH<sub>3</sub>COOH] = [CH<sub>3</sub>COO<sup>−</sup>]，而 pH = p<i>K</i><sub>a</sub>。",

    // Processing the data > worked example > Additional HL > maths line
    "half-equivalence = 12.5 cm³, pH = 4.76, so p<i>K</i><sub>a</sub> = 4.76": "半當量點 = 12.5 cm³，pH = 4.76，所以 p<i>K</i><sub>a</sub> = 4.76",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Choose the indicator": "選擇指示劑",

    // Processing the data > worked example > Additional HL > p
    "An indicator is suitable if its colour changes within the vertical section, which here reaches from about pH 7 to about pH 10. Methyl orange changes at pH 3.1–4.4, in the buffer region, at about 2 cm³ of NaOH, so the end point is far from 25.0 cm³.": "如果指示劑的顏色在垂直部分內改變，它就是合適的；這裏的垂直部分大約由 pH 7 至 pH 10。甲基橙在 pH 3.1–4.4 變色，位於緩衝區，大約在加入 2 cm³ NaOH 時，所以它的終點遠離 25.0 cm³。",

    // Processing the data > worked example > Additional HL > maths line
    "phenolphthalein 8.3–10.0 lies on the vertical section; the equivalence pH is 8.7": "酚酞 8.3–10.0 位於垂直部分；當量點的 pH 是 8.7",

    // Processing the data > worked example > Additional HL > p
    "Equivalence point 25.0 cm³ (pH 8.7); <i>c</i> = 0.100 mol dm<sup>−3</sup>; p<i>K</i><sub>a</sub> = 4.76 (<i>K</i><sub>a</sub> = 1.7 × 10<sup>−5</sup>); phenolphthalein is suitable, methyl orange is not.": "當量點 25.0 cm³（pH 8.7）；<i>c</i> = 0.100 mol dm<sup>−3</sup>；p<i>K</i><sub>a</sub> = 4.76（<i>K</i><sub>a</sub> = 1.7 × 10<sup>−5</sup>）；酚酞合適，甲基橙不合適。",

    // Processing the data > try it > Additional HL > p
    "A weak acid HA is titrated with NaOH. The equivalence point is at 20.0 cm³. At 10.0 cm³ the pH is 4.35. Calculate <i>K</i><sub>a</sub> for HA.": "以 NaOH 滴定弱酸 HA。當量點在 20.0 cm³。在 10.0 cm³ 時，pH 是 4.35。計算 HA 的 <i>K</i><sub>a</sub>。",

    // Processing the data > try it > Additional HL > li
    "10.0 cm³ is half of 20.0 cm³, the half-equivalence point.": "10.0 cm³ 是 20.0 cm³ 的一半，即半當量點。",

    // Processing the data > try it > Additional HL > li
    "At half-equivalence, pH = p<i>K</i><sub>a</sub>, so p<i>K</i><sub>a</sub> = 4.35. Then <i>K</i><sub>a</sub> = 10<sup>−p<i>K</i><sub>a</sub></sup>.": "在半當量點，pH = p<i>K</i><sub>a</sub>，所以 p<i>K</i><sub>a</sub> = 4.35。然後 <i>K</i><sub>a</sub> = 10<sup>−p<i>K</i><sub>a</sub></sup>。",

    // Processing the data > key idea > Additional HL > p
    "Equivalence point and end point are not the same thing. The equivalence point is a fact about the amounts (n(acid) = n(base) in a 1 : 1 reaction). The end point is where the indicator changes colour. A good choice of indicator makes them agree to within a drop or two.": "當量點和終點並不是同一回事。當量點是關於物質的量的事實（在 1 : 1 的反應中，n(酸) = n(鹼)）。終點則是指示劑變色的一點。選對指示劑，就能令兩者相差不超過一兩滴。",

    // Uncertainties > data-toc attribute
    // Uncertainties > h2
    "Uncertainties": "不確定度",

    // Uncertainties > p
    "A burette with 0.1 cm³ divisions can be read to the nearest half division, so each reading is ±0.05 cm³. The titre is the difference of two readings, so its absolute uncertainty is the sum, ±0.10 cm³. A 25.00 cm³ pipette is marked with its own tolerance; ±0.06 cm³ is typical of a class B pipette and ±0.03 cm³ of a class A pipette (use the value printed on your glassware). The standard solution is taken to be exact in this lab.": "刻度間距為 0.1 cm³ 的滴定管，可以讀至最接近的半格，所以每個讀數是 ±0.05 cm³。滴定體積是兩個讀數的差，所以它的絕對不確定度是兩者之和，±0.10 cm³。25.00 cm³ 移液管上標有它本身的容許誤差；B 級移液管的典型值是 ±0.06 cm³，A 級移液管是 ±0.03 cm³（請使用你的玻璃儀器上印出的數值）。在這個實驗中，標準溶液視為準確無誤。",

    // Uncertainties > table > caption
    "Uncertainties in the worked example": "示範例題中的不確定度",

    // Uncertainties > table > th
    "Quantity": "量",

    // Uncertainties > table > th
    "Value": "數值",

    // Uncertainties > table > th
    "How the uncertainty is found": "不確定度的求法",

    // Uncertainties > table > th
    "Titre": "滴定體積",

    // Uncertainties > table > td
    "<span class=\"mono\">25.25 ± 0.10 cm³</span>": "<span class=\"mono\">25.25 ± 0.10 cm³</span>",

    // Uncertainties > table > td
    "two burette readings, 0.05 + 0.05 (a difference: add absolute uncertainties)": "兩個滴定管讀數，0.05 + 0.05（求差：把絕對不確定度相加）",

    // Uncertainties > table > th
    "% uncertainty of titre": "滴定體積的百分不確定度",

    // Uncertainties > table > th
    "% uncertainty of pipette": "移液管的百分不確定度",

    // Uncertainties > table > th
    "% uncertainty of <i>c</i>": "<i>c</i> 的百分不確定度",

    // Uncertainties > table > td
    "the concentration is a quotient: add the percentage uncertainties": "濃度是由商求得的：把百分不確定度相加",

    // Uncertainties > table > td
    "<span class=\"mono\">0.1010 ± 0.0006 mol dm⁻³</span>": "<span class=\"mono\">0.1010 ± 0.0006 mol dm⁻³</span>",

    // Uncertainties > p
    "Try changing the numbers in the widget below. Notice that a bigger titre makes the percentage uncertainty of the titre smaller, so it is better to choose a concentration for which the titre is about 20–25 cm³ rather than 5 cm³.": "試改變下面小工具中的數值。留意較大的滴定體積會令滴定體積的百分不確定度較小，所以最好選擇令滴定體積約為 20–25 cm³ 的濃度，而不是 5 cm³。",

    // Uncertainties > widget > data-title attribute
    "Uncertainty of a titration result": "滴定結果的不確定度",

    // Uncertainties > widget > figcaption
    "Set the sliders, then compare the bar for the percentage uncertainty with the bar for the percentage error.": "設定滑桿，然後比較百分不確定度的橫條和百分誤差的橫條。",

    // Uncertainties > h3
    "Is the difference from the accepted value real?": "與公認值的差異是真實的嗎？",

    // Uncertainties > li
    "<strong>Percentage error larger than the percentage uncertainty</strong> (as in the worked example: 1.0 % against 0.64 %). Reading the burette does not explain it. Look for a systematic error such as an unsuitable indicator, a bubble in the tip, a stock bottle that is not exactly 0.1000 mol dm⁻³, or an end point judged too late.": "<strong>百分誤差大於百分不確定度</strong>（如示範例題：1.0 % 對 0.64 %）。讀取滴定管不能解釋這個差異。要找出系統誤差，例如不合適的指示劑、管尖的氣泡、濃度不是準確的 0.1000 mol dm⁻³ 的儲備溶液瓶，或把終點判斷得太遲。",

    // Uncertainties > li
    "<strong>Percentage error smaller than the percentage uncertainty.</strong> The result agrees with the accepted value within what the apparatus can show. You cannot say that there is an error.": "<strong>百分誤差小於百分不確定度。</strong>結果與公認值相符，差異在儀器所能顯示的範圍內。你不能說有誤差。",

    // Uncertainties > exam tip (shown in English + translation) > p
    "Give an absolute uncertainty to one significant figure and quote the value to the same decimal place: 0.1010 ± 0.0006 mol dm⁻³. Add <em>absolute</em> uncertainties for a sum or a difference (the titre); add <em>percentage</em> uncertainties for a product or a quotient (the concentration).": "絕對不確定度取 1 位有效數字，數值則寫至相同的小數位：0.1010 ± 0.0006 mol dm⁻³。求和或差時，把<em>絕對</em>不確定度相加；求積或商時，把<em>百分</em>不確定度相加。",

    // Evaluation: errors and improvements > data-toc attribute
    // Evaluation: errors and improvements > table > caption
    "Errors and improvements": "誤差與改善",

    // Evaluation: errors and improvements > h2
    "Evaluation: errors and improvements": "評價：誤差與改善",

    // Evaluation: errors and improvements > p
    "<dfn data-def=\"Errors that scatter readings unpredictably above and below the true value. Repeating and averaging reduces their effect.\">Random errors</dfn> are reduced by repeating and averaging. <dfn data-def=\"Errors that shift every result in the same direction. Repeating does not reduce them.\">Systematic errors</dfn> push every result the same way, so you must change the method or the apparatus.": "<dfn data-def=\"使讀數不可預測地散布在真實值上下的誤差。重複實驗並求平均值可以減少其影響。\">隨機誤差 <span class=\"en-term\">(random errors)</span></dfn>可以靠重複實驗和求平均值來減少。<dfn data-def=\"使每個結果都偏向同一方向的誤差。重複實驗不能減少它們。\">系統誤差 <span class=\"en-term\">(systematic errors)</span></dfn>則把每個結果都推向同一方向，所以你必須改變方法或儀器。",

    // Evaluation: errors and improvements > data-def attribute
    "Errors that scatter readings unpredictably above and below the true value. Repeating and averaging reduces their effect.": "使讀數不可預測地散布在真實值上下的誤差。重複實驗並求平均值可以減少其影響。",

    // Evaluation: errors and improvements > data-def attribute
    "Errors that shift every result in the same direction. Repeating does not reduce them.": "使每個結果都偏向同一方向的誤差。重複實驗不能減少它們。",

    // Evaluation: errors and improvements > table > th
    "Source of error": "誤差來源",

    // Evaluation: errors and improvements > table > th
    "Type and effect on the result": "類型及對結果的影響",

    // Evaluation: errors and improvements > table > th
    "Realistic improvement": "切實可行的改善",

    // Evaluation: errors and improvements > table > td
    "Burette not rinsed with the titrant, or left wet with water": "滴定管沒有用滴定劑沖洗，或管內仍殘留水",

    // Evaluation: errors and improvements > table > td
    "Systematic. The titrant is diluted, so the titre is too large and the calculated concentration of the unknown is too high.": "系統誤差。滴定劑被稀釋，所以滴定體積偏大，算出的未知溶液濃度偏高。",

    // Evaluation: errors and improvements > table > td
    "Rinse with a little of the solution it will hold.": "用少量將要盛載的溶液沖洗。",

    // Evaluation: errors and improvements > table > td
    "Air bubble in the burette tip at the start": "開始時滴定管尖有氣泡",

    // Evaluation: errors and improvements > table > td
    "Systematic. The bubble leaves during the titration, so the volume read is larger than the volume delivered and the calculated concentration is too high.": "系統誤差。氣泡在滴定期間排出，所以讀出的體積大於實際放出的體積，算出的濃度偏高。",

    // Evaluation: errors and improvements > table > td
    "Run some titrant through the tip until it is full, and check for bubbles before the initial reading.": "讓一些滴定劑流經管尖直至充滿，並在記錄初讀數前檢查有沒有氣泡。",

    // Evaluation: errors and improvements > table > td
    "Overshooting the end point": "超過終點",

    // Evaluation: errors and improvements > table > td
    "Random in size but always in one direction: the titre is too large. A pale pink that fades is not an end point; a colour that stays for 30 s is.": "大小是隨機的，但方向總是相同：滴定體積偏大。逐漸褪去的淡粉紅色不是終點；維持 30 s 的顏色才是。",

    // Evaluation: errors and improvements > table > td
    "Add drop by drop near the end, use a white tile, and use a rough titration first. Repeat until titres are concordant.": "接近終點時逐滴加入，使用白瓷磚，並先做粗略滴定。重複實驗直至滴定體積相符。",

    // Evaluation: errors and improvements > table > td
    "Unsuitable indicator (methyl orange for a weak acid with a strong base)": "不合適的指示劑（對弱酸與強鹼的滴定使用甲基橙）",

    // Evaluation: errors and improvements > table > td
    "Systematic. The colour changes before the equivalence point, so the titre is far too small.": "系統誤差。顏色在當量點之前改變，所以滴定體積偏小很多。",

    // Evaluation: errors and improvements > table > td
    "Choose an indicator that changes colour on the steep part of the curve; check with a pH meter.": "選擇一種在曲線陡峭部分變色的指示劑；用 pH 計核對。",

    // Evaluation: errors and improvements > table > td
    "Reading the meniscus (parallax, judging half divisions)": "讀取彎液面（視差、判斷半格）",

    // Evaluation: errors and improvements > table > td
    "Random. Readings scatter by about ±0.05 cm³.": "隨機誤差。讀數大約有 ±0.05 cm³ 的散布。",

    // Evaluation: errors and improvements > table > td
    "Read at eye level, take the bottom of the meniscus, and average concordant titres.": "視線與液面齊平，讀取彎液面底部，並對相符的滴定體積求平均值。",

    // Evaluation: errors and improvements > table > td
    "Concentration of the standard solution not exactly as marked (NaOH absorbs carbon dioxide and water from the air)": "標準溶液的濃度與標示不完全相同（NaOH 會從空氣吸收二氧化碳和水分）",

    // Evaluation: errors and improvements > table > td
    "Systematic. Every concentration found from it is shifted by the same proportion.": "系統誤差。所有由它求得的濃度都按相同比例偏移。",

    // Evaluation: errors and improvements > table > td
    "Standardise the NaOH against a primary standard or a freshly made standard solution, and keep the bottle stoppered.": "用基準物質或新配製的標準溶液標定 NaOH，並保持瓶子蓋緊。",

    // Evaluation: errors and improvements > table > td
    "Drops left on the wall of the flask or the burette tip": "錐形瓶壁或滴定管尖上殘留的液滴",

    // Evaluation: errors and improvements > table > td
    "Random. Some titrant does not reach the solution, so the titre is slightly too large.": "隨機誤差。有些滴定劑沒有進入溶液，所以滴定體積稍微偏大。",

    // Evaluation: errors and improvements > table > td
    "Rinse the wall with distilled water from the wash bottle; touch the tip to the flask.": "用洗瓶中的蒸餾水沖洗瓶壁；讓管尖輕貼錐形瓶。",

    // Evaluation: errors and improvements > common mistake > p
    "Washing the walls of the flask with distilled water does not change the result, because the moles of acid are the same. Adding extra indicator does: the indicator is a weak acid or base and reacts with a little of the titrant. Use only 2 or 3 drops.": "用蒸餾水沖洗錐形瓶壁不會改變結果，因為酸的摩爾數沒有改變。額外加入指示劑則會：指示劑是弱酸或弱鹼，會與少量滴定劑反應。只可使用 2 或 3 滴。",

    // Exam practice > data-toc attribute
    // Exam practice > h2
    "Exam practice": "考試練習",

    // Exam practice > p
    "These questions are in the style of Paper 1B and are built on the experiment you have just done. The last three are Additional HL. Work on paper first, then check.": "這些題目採用 Paper 1B 的風格，以你剛做的實驗為基礎。最後三題屬於 Additional HL。先在紙上作答，再核對答案。",

    // Exam practice > data-title attribute
    "Lab 15 exam practice": "實驗 15 考試練習",

    // Exam practice > not needed for IB > p
    "The indicator ranges in this lab are textbook values: use the values your teacher or the data booklet gives you. Titrations in this lab use monoprotic acids and bases only. pH curves with two equivalence points are not covered here.": "本實驗的指示劑範圍是課本的數值：請使用你的老師或數據手冊提供的數值。本實驗的滴定只涉及一元酸和一元鹼。有兩個當量點的 pH 曲線不在這裏討論。",

    // widget string (assets/js/widgets-lab-titration.js)
    "Methyl orange": "甲基橙",

    // widget string (assets/js/widgets-lab-titration.js)
    "orange-red": "橙紅色",

    // widget string (assets/js/widgets-lab-titration.js)
    "orange": "橙色",

    // widget string (assets/js/widgets-lab-titration.js)
    "yellow": "黃色",

    // widget string (assets/js/widgets-lab-titration.js)
    "Phenolphthalein": "酚酞",

    // widget string (assets/js/widgets-lab-titration.js)
    "pale pink": "淡粉紅色",

    // widget string (assets/js/widgets-lab-titration.js)
    "Unknown HCl, titrated with 0.1000 mol dm⁻³ NaOH": "以 0.1000 mol dm⁻³ NaOH 滴定未知的 HCl",

    // widget string (assets/js/widgets-lab-titration.js)
    "hydrochloric acid, unknown concentration": "氫氯酸，濃度未知",

    // widget string (assets/js/widgets-lab-titration.js)
    "NaOH": "NaOH",

    // widget string (assets/js/widgets-lab-titration.js)
    "0.1000 mol dm⁻³ sodium hydroxide": "0.1000 mol dm⁻³ 氫氧化鈉",

    // widget string (assets/js/widgets-lab-titration.js)
    "HCl": "HCl",

    // widget string (assets/js/widgets-lab-titration.js)
    "Unknown ethanoic acid, titrated with 0.1000 mol dm⁻³ NaOH": "以 0.1000 mol dm⁻³ NaOH 滴定未知的乙酸",

    // widget string (assets/js/widgets-lab-titration.js)
    "ethanoic acid, unknown concentration": "乙酸，濃度未知",

    // widget string (assets/js/widgets-lab-titration.js)
    "CH₃COOH": "CH₃COOH",

    // widget string (assets/js/widgets-lab-titration.js)
    "Standardise NaOH, titrated with 0.1000 mol dm⁻³ HCl": "標定 NaOH，以 0.1000 mol dm⁻³ HCl 滴定",

    // widget string (assets/js/widgets-lab-titration.js)
    "sodium hydroxide, unknown concentration": "氫氧化鈉，濃度未知",

    // widget string (assets/js/widgets-lab-titration.js)
    "0.1000 mol dm⁻³ hydrochloric acid": "0.1000 mol dm⁻³ 氫氯酸",

    // widget string (assets/js/widgets-lab-titration.js)
    "Experiment": "實驗",

    // widget string (assets/js/widgets-lab-titration.js)
    "Indicator (3 drops in the flask)": "指示劑（錐形瓶中加 3 滴）",

    // widget string (assets/js/widgets-lab-titration.js)
    "Phenolphthalein (colour change at pH 8.3–10.0)": "酚酞（pH 8.3–10.0 變色）",

    // widget string (assets/js/widgets-lab-titration.js)
    "Methyl orange (colour change at pH 3.1–4.4)": "甲基橙（pH 3.1–4.4 變色）",

    // widget string (assets/js/widgets-lab-titration.js)
    "Titrant added from the burette": "從滴定管加入的滴定劑",

    // widget string (assets/js/widgets-lab-titration.js)
    "cm³": "cm³",

    // widget string (assets/js/widgets-lab-titration.js)
    "Add 1.00 cm³": "加入 1.00 cm³",

    // widget string (assets/js/widgets-lab-titration.js)
    "Add 1 drop (0.05 cm³)": "加入 1 滴（0.05 cm³）",

    // widget string (assets/js/widgets-lab-titration.js)
    "Record rough titration": "記錄粗略滴定",

    // widget string (assets/js/widgets-lab-titration.js)
    "Record accurate titration": "記錄準確滴定",

    // widget string (assets/js/widgets-lab-titration.js)
    "Analyse my titres": "分析我的滴定體積",

    // widget string (assets/js/widgets-lab-titration.js)
    "New run (new flask and new unknown)": "新的實驗（新錐形瓶和新的未知溶液）",

    // widget string (assets/js/widgets-lab-titration.js)
    "Burette reading": "滴定管讀數",

    // widget string (assets/js/widgets-lab-titration.js)
    "Colour in the flask": "錐形瓶中的顏色",

    // widget string (assets/js/widgets-lab-titration.js)
    "Stop when": "停止於",

    // widget string (assets/js/widgets-lab-titration.js)
    "Analysis": "分析",

    // widget string (assets/js/widgets-lab-titration.js)
    "A burette of titrant above a conical flask. The level in the burette falls as titrant is added. The flask shows the colour of the indicator, and the colour is also written beside the drawing.": "錐形瓶上方有一支盛着滴定劑的滴定管。加入滴定劑時，滴定管內的液面下降。錐形瓶顯示指示劑的顏色，顏色的名稱也寫在圖旁。",

    // widget string (assets/js/widgets-lab-titration.js)
    "the first pale pink that stays for 30 s": "第一次持久 30 s 的淡粉紅色",

    // widget string (assets/js/widgets-lab-titration.js)
    "the first full orange (not orange-red)": "第一次出現完整的橙色（不是橙紅色）",

    // widget string (assets/js/widgets-lab-titration.js)
    "the pink just disappears (colourless)": "粉紅色剛好消失（無色）",

    // widget string (assets/js/widgets-lab-titration.js)
    "the yellow first turns orange": "黃色剛開始變成橙色",

    // widget string (assets/js/widgets-lab-titration.js)
    "{x} cm³": "{x} cm³",

    // widget string (assets/js/widgets-lab-titration.js)
    "(about 1 drop = 0.05 cm³; slow down near the end point)": "（約 1 滴 = 0.05 cm³；接近終點時要放慢速度）",

    // widget string (assets/js/widgets-lab-titration.js)
    "Press “Analyse my titres” when you have at least two accurate titrations.": "做了至少兩次準確滴定後，請按「分析我的滴定體積」。",

    // widget string (assets/js/widgets-lab-titration.js)
    "No titrations recorded yet. Do a rough one first, then accurate ones.": "仍未有滴定記錄。先做一次粗略滴定，再做準確滴定。",

    // widget string (assets/js/widgets-lab-titration.js)
    "Add some titrant first.": "請先加入一些滴定劑。",

    // widget string (assets/js/widgets-lab-titration.js)
    "Raw data: {what} in the flask, {ind}": "原始數據：錐形瓶中的{what}，{ind}",

    // widget string (assets/js/widgets-lab-titration.js)
    "Colour at the end": "終點的顏色",

    // widget string (assets/js/widgets-lab-titration.js)
    "No titrations yet.": "仍未有滴定記錄。",

    // widget string (assets/js/widgets-lab-titration.js)
    "accurate {n}": "準確 {n}",

    // widget string (assets/js/widgets-lab-titration.js)
    "You need at least two accurate titrations.": "你需要至少兩次準確滴定。",

    // widget string (assets/js/widgets-lab-titration.js)
    "No two accurate titres agree within 0.10 cm³ yet. Repeat the titration, more slowly near the end point.": "仍沒有兩個準確的滴定體積相差在 0.10 cm³ 以內。請重做滴定，接近終點時要更慢。",

    // widget string (assets/js/widgets-lab-titration.js)
    "Concordant titres (within 0.10 cm³): {g} cm³": "相符的滴定體積（相差在 0.10 cm³ 以內）：{g} cm³",

    // widget string (assets/js/widgets-lab-titration.js)
    "Mean titre = {m} cm³": "平均滴定體積 = {m} cm³",

    // widget string (assets/js/widgets-lab-titration.js)
    "c({w}) = 0.1000 × {m} ÷ 25.00 = {c} mol dm⁻³": "c({w}) = 0.1000 × {m} ÷ 25.00 = {c} mol dm⁻³",

    // widget string (assets/js/widgets-lab-titration.js)
    "% uncertainty = 0.10 ÷ {m} × 100 + 0.06 ÷ 25.00 × 100 = {a} % + {b} % = {tot} %": "百分不確定度 = 0.10 ÷ {m} × 100 + 0.06 ÷ 25.00 × 100 = {a} % + {b} % = {tot} %",

    // widget string (assets/js/widgets-lab-titration.js)
    "c = {c} ± {u} mol dm⁻³": "c = {c} ± {u} mol dm⁻³",

    // widget string (assets/js/widgets-lab-titration.js)
    "Prepared (accepted) value = {a} mol dm⁻³, so the % error = {e} %": "配製（公認）值 = {a} mol dm⁻³，所以百分誤差 = {e} %",

    // widget string (assets/js/widgets-lab-titration.js)
    "The % error is larger than the % uncertainty, so random reading error does not explain the difference. Look for a systematic error: is the indicator suitable? Is the end point colour judged correctly?": "百分誤差大於百分不確定度，所以隨機讀數誤差不能解釋這個差異。請找出系統誤差：指示劑合適嗎？終點的顏色判斷正確嗎？",

    // widget string (assets/js/widgets-lab-titration.js)
    "The % error is smaller than the % uncertainty, so your result agrees with the accepted value within the uncertainty of the apparatus.": "百分誤差小於百分不確定度，所以你的結果與公認值相符，差異在儀器的不確定度範圍內。",

    // widget string (assets/js/widgets-lab-titration.js)
    "Mean titre {m} cm³, c = {c} mol dm⁻³, % error {e} %. Working shown below the table.": "平均滴定體積 {m} cm³，c = {c} mol dm⁻³，百分誤差 {e} %。計算過程顯示在表下方。",

    // widget string (assets/js/widgets-lab-titration.js)
    "burette holds": "滴定管盛着",

    // widget string (assets/js/widgets-lab-titration.js)
    "burette reading": "滴定管讀數",

    // widget string (assets/js/widgets-lab-titration.js)
    "25.00 cm³ pipetted into the flask": "用移液管放入錐形瓶的 25.00 cm³",

    // widget string (assets/js/widgets-lab-titration.js)
    "colour of the flask": "錐形瓶的顏色",

    // widget string (assets/js/widgets-lab-titration.js)
    "25.00 cm³ HCl, titrated with 0.1000 mol dm⁻³ NaOH": "25.00 cm³ HCl，以 0.1000 mol dm⁻³ NaOH 滴定",

    // widget string (assets/js/widgets-lab-titration.js)
    "25.00 cm³ ethanoic acid, titrated with 0.1000 mol dm⁻³ NaOH": "25.00 cm³ 乙酸，以 0.1000 mol dm⁻³ NaOH 滴定",

    // widget string (assets/js/widgets-lab-titration.js)
    "25.00 cm³ ammonia, titrated with 0.1000 mol dm⁻³ HCl": "25.00 cm³ 氨，以 0.1000 mol dm⁻³ HCl 滴定",

    // widget string (assets/js/widgets-lab-titration.js)
    "NH₃": "NH₃",

    // widget string (assets/js/widgets-lab-titration.js)
    "pH readings every": "pH 讀數的間隔",

    // widget string (assets/js/widgets-lab-titration.js)
    "2.0 cm³ throughout": "全程每 2.0 cm³",

    // widget string (assets/js/widgets-lab-titration.js)
    "1.0 cm³ throughout": "全程每 1.0 cm³",

    // widget string (assets/js/widgets-lab-titration.js)
    "2 cm³, then every 0.2 cm³ from 22.0 to 28.0 cm³": "2 cm³，然後在 22.0 至 28.0 cm³ 之間每 0.2 cm³",

    // widget string (assets/js/widgets-lab-titration.js)
    "Indicator to compare": "用來比較的指示劑",

    // widget string (assets/js/widgets-lab-titration.js)
    "Methyl orange (3.1–4.4)": "甲基橙（3.1–4.4）",

    // widget string (assets/js/widgets-lab-titration.js)
    "Phenolphthalein (8.3–10.0)": "酚酞（8.3–10.0）",

    // widget string (assets/js/widgets-lab-titration.js)
    "Take the pH readings": "量度 pH 讀數",

    // widget string (assets/js/widgets-lab-titration.js)
    "New run": "新的實驗",

    // widget string (assets/js/widgets-lab-titration.js)
    "Equivalence point from your data": "由你的數據得出的當量點",

    // widget string (assets/js/widgets-lab-titration.js)
    "pH at equivalence; steep part ±1 drop": "當量點的 pH；陡峭部分 ±1 滴",

    // widget string (assets/js/widgets-lab-titration.js)
    "End point of the indicator": "指示劑的終點",

    // widget string (assets/js/widgets-lab-titration.js)
    "Is the indicator suitable?": "指示劑合適嗎？",

    // widget string (assets/js/widgets-lab-titration.js)
    "{v} ± {h} cm³ (midpoint of the steepest section of the readings)": "{v} ± {h} cm³（讀數最陡部分的中點）",

    // widget string (assets/js/widgets-lab-titration.js)
    "No readings yet. Press “Take the pH readings”.": "仍未有讀數。請按「量度 pH 讀數」。",

    // widget string (assets/js/widgets-lab-titration.js)
    "pH {e} at the equivalence point; the curve goes from pH {a} to pH {b} between one drop before and one drop after it": "當量點的 pH 是 {e}；曲線在當量點前一滴與後一滴之間，由 pH {a} 升至 pH {b}",

    // widget string (assets/js/widgets-lab-titration.js)
    "The indicator never changes colour in this titration.": "在這個滴定中，指示劑從不變色。",

    // widget string (assets/js/widgets-lab-titration.js)
    "No.": "不合適。",

    // widget string (assets/js/widgets-lab-titration.js)
    "{n} changes colour at {v} cm³, which is {d} cm³ {dir} the equivalence point ({e} cm³)": "{n}在 {v} cm³ 變色，比當量點（{e} cm³）{dir} {d} cm³",

    // widget string (assets/js/widgets-lab-titration.js)
    "before": "早",

    // widget string (assets/js/widgets-lab-titration.js)
    "after": "遲",

    // widget string (assets/js/widgets-lab-titration.js)
    "Yes: the end point is within 0.15 cm³ (3 drops) of the equivalence point, so the titre would be right to within the uncertainty of the burette.": "合適：終點與當量點相差在 0.15 cm³（3 滴）以內，所以滴定體積在滴定管的不確定度範圍內是正確的。",

    // widget string (assets/js/widgets-lab-titration.js)
    "No: the end point is {d} cm³ from the equivalence point. The indicator changes colour on a flat part of the curve, not on the vertical section.": "不合適：終點與當量點相差 {d} cm³。指示劑在曲線平坦的部分變色，而不是在垂直部分。",

    // widget string (assets/js/widgets-lab-titration.js)
    "Take the readings first.": "請先量度讀數。",

    // widget string (assets/js/widgets-lab-titration.js)
    "pH readings": "pH 讀數",

    // widget string (assets/js/widgets-lab-titration.js)
    "{n} range": "{n} 範圍",

    // widget string (assets/js/widgets-lab-titration.js)
    "equivalence {v} cm³": "當量點 {v} cm³",

    // widget string (assets/js/widgets-lab-titration.js)
    "end point {v} cm³": "終點 {v} cm³",

    // widget string (assets/js/widgets-lab-titration.js)
    "Graph of pH against volume of titrant added. The readings form a pH curve. Two horizontal lines mark the colour-change range of the chosen indicator, and a vertical line marks the equivalence point found from the readings.": "pH 對所加入滴定劑體積的圖。讀數形成一條 pH 曲線。兩條水平線標示所選指示劑的變色範圍，一條垂直線標示由讀數得出的當量點。",

    // widget string (assets/js/widgets-lab-titration.js)
    "Volume of titrant added / cm³": "所加入滴定劑的體積 / cm³",

    // widget string (assets/js/widgets-lab-titration.js)
    "Mean titre": "平均滴定體積",

    // widget string (assets/js/widgets-lab-titration.js)
    "Uncertainty of ONE burette reading": "一個滴定管讀數的不確定度",

    // widget string (assets/js/widgets-lab-titration.js)
    "Uncertainty of the pipette": "移液管的不確定度",

    // widget string (assets/js/widgets-lab-titration.js)
    "Your concentration": "你的濃度",

    // widget string (assets/js/widgets-lab-titration.js)
    "mol dm⁻³": "mol dm⁻³",

    // widget string (assets/js/widgets-lab-titration.js)
    "Accepted concentration": "公認濃度",

    // widget string (assets/js/widgets-lab-titration.js)
    "Uncertainty of the titre (two readings)": "滴定體積的不確定度（兩個讀數）",

    // widget string (assets/js/widgets-lab-titration.js)
    "Percentage uncertainties": "百分不確定度",

    // widget string (assets/js/widgets-lab-titration.js)
    "Conclusion": "結論",

    // widget string (assets/js/widgets-lab-titration.js)
    "Two horizontal bars. The first is the percentage uncertainty of the result and the second is the percentage error of the result. Their lengths can be compared.": "兩條水平橫條。第一條是結果的百分不確定度，第二條是結果的百分誤差。可以比較它們的長度。",

    // widget string (assets/js/widgets-lab-titration.js)
    "±{d} cm³": "±{d} cm³",

    // widget string (assets/js/widgets-lab-titration.js)
    "titre {a} % + pipette {b} % = {c} %": "滴定體積 {a} % + 移液管 {b} % = {c} %",

    // widget string (assets/js/widgets-lab-titration.js)
    "{c} ± {u} mol dm⁻³": "{c} ± {u} mol dm⁻³",

    // widget string (assets/js/widgets-lab-titration.js)
    "{e} %": "{e} %",

    // widget string (assets/js/widgets-lab-titration.js)
    "The percentage error is larger than the percentage uncertainty: random reading error does not explain it. Suspect a systematic error.": "百分誤差大於百分不確定度：隨機讀數誤差不能解釋它。要懷疑有系統誤差。",

    // widget string (assets/js/widgets-lab-titration.js)
    "The percentage error is no larger than the percentage uncertainty: the result agrees with the accepted value within the uncertainty.": "百分誤差不大於百分不確定度：結果與公認值相符，差異在不確定度範圍內。",

    // widget string (assets/js/widgets-lab-titration.js)
    "% uncertainty {x} %": "百分不確定度 {x} %",

    // widget string (assets/js/widgets-lab-titration.js)
    "% error {x} %": "百分誤差 {x} %",

  }
});
