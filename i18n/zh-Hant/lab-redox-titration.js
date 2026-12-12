/* lab-redox-titration — zh-Hant translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('zh-Hant', 'lab-redox-titration', {
  strings: {

    // page title (browser tab)
    "Lab 17 Redox titration with manganate(VII) | IB Chem Lab": "實驗 17 錳(VII)酸根氧化還原滴定 | IB Chem Lab",

    // Redox titration with manganate(VII) > page header > p
    "Lab 17 · Reactivity 3.2": "實驗 17 · Reactivity 3.2",

    // Redox titration with manganate(VII) > page header > h1
    "Redox titration with manganate(VII)": "錳(VII)酸根氧化還原滴定",

    // Redox titration with manganate(VII) > page header > span
    "How can the colour of one reagent be used to count the iron(II) ions in a sample, with no indicator at all?": "只靠一種試劑本身的顏色，不用任何指示劑，怎樣可以數出樣本中鐵(II)離子的量？",

    // What you need to be able to do > h2
    "What you need to be able to do": "你要做得到的事",

    // What you need to be able to do > p
    "This lab practises the skills behind Reactivity 3.2.2 (half-equations and redox equations in acid), together with the mole calculations from Structure 1.4.5 and the titration technique. Tick each item when you can do it without help.": "這個實驗練習 Reactivity 3.2.2（酸性溶液中的半方程式和氧化還原方程式）背後的技能，並結合 Structure 1.4.5 的摩爾計算和滴定技巧。每項做到而無需協助時，就在方格內剔選。",

    // What you need to be able to do > checklist > span
    "Write the half-equations for manganate(VII) in acid and for iron(II), and combine them into the overall equation with the mole ratio 1 : 5.": "寫出酸性溶液中錳(VII)酸根和鐵(II)的半方程式，並把它們合併成摩爾比為 1 : 5 的總方程式。",

    // What you need to be able to do > checklist > span
    "Explain why dilute sulfuric acid is used in excess, and why hydrochloric acid and nitric acid are not.": "解釋為何要使用過量的稀硫酸，而不用鹽酸和硝酸。",

    // What you need to be able to do > checklist > span
    "Explain why the titration is self-indicating, and describe the end point.": "解釋為何這個滴定是自身指示的，並描述終點。",

    // What you need to be able to do > checklist > span
    "Describe good titration technique: rinsing, filling, removing the funnel, reading the upper meniscus, a rough titration, then drop-by-drop near the end point.": "描述良好的滴定技巧：沖洗、注入溶液、移走漏斗、讀取彎液面的上緣、先做粗略滴定，接近終點時才逐滴加入。",

    // What you need to be able to do > checklist > span
    "Record burette readings correctly, choose the concordant titres and find their mean.": "正確記錄滴定管讀數，選出相符的滴定體積並求出它們的平均值。",

    // What you need to be able to do > checklist > span
    "Calculate the concentration of iron(II), or the mass and percentage by mass of iron in a tablet, from the mean titre.": "由平均滴定體積計算鐵(II)的濃度，或藥片中鐵的質量和質量百分率。",

    // What you need to be able to do > checklist > span
    "Find the uncertainty of a titre and of the result, and compare the percentage error with the percentage uncertainty.": "求出滴定體積和結果的不確定度，並比較百分誤差和百分不確定度。",

    // What you need to be able to do > checklist > span
    "Name the main random and systematic errors, say which way each moves the result, and suggest realistic improvements.": "指出主要的隨機誤差和系統誤差，說明各自令結果偏高還是偏低，並提出切實可行的改善方法。",

    // What you need to be able to do > checklist > Additional HL > span
    "Use standard electrode potentials to show why manganate(VII) can oxidize chloride ions.": "利用標準電極電勢，說明為何錳(VII)酸根能氧化氯離子。",

    // The chemistry behind it > data-toc attribute
    // The chemistry behind it > h2
    "The chemistry behind it": "背後的化學原理",

    // The chemistry behind it > p
    "Many iron supplement tablets contain iron(II) sulfate. A <dfn data-def=\"A method of finding the amount of a substance in solution by adding a reagent of known concentration from a burette until the reaction is just complete.\">titration</dfn> can find how much iron(II) is in a tablet, as long as we can tell when the reaction is just complete. Acidified potassium manganate(VII) does the job: it oxidizes iron(II) ions to iron(III) ions, and it changes colour by itself when all the iron(II) has gone.": "不少補鐵藥片含有硫酸鐵(II)。只要我們能分辨反應何時剛好完成，就可以用<dfn data-def=\"在溶液中加入濃度已知的試劑（由滴定管加入），直至反應剛好完成，以求出溶液中某物質的量的方法。\">滴定 <span class=\"en-term\">(titration)</span></dfn>求出藥片中鐵(II)的量。酸化的錳(VII)酸鉀正好適用：它把鐵(II)離子氧化為鐵(III)離子，而且當鐵(II)全部用完時，它會自行變色。",

    // The chemistry behind it > data-def attribute
    "A method of finding the amount of a substance in solution by adding a reagent of known concentration from a burette until the reaction is just complete.": "在溶液中加入濃度已知的試劑（由滴定管加入），直至反應剛好完成，以求出溶液中某物質的量的方法。",

    // The chemistry behind it > equation > dt
    "reduction": "還原",

    // The chemistry behind it > equation > dd
    "manganese goes from +7 to +2: five electrons are gained": "錳由 +7 變為 +2：獲得五個電子",

    // The chemistry behind it > equation > dt
    "oxidation": "氧化",

    // The chemistry behind it > equation > dd
    "iron goes from +2 to +3: one electron is lost": "鐵由 +2 變為 +3：失去一個電子",

    // The chemistry behind it > p
    "Five electrons are gained by each manganate(VII) ion, and each iron(II) ion loses one. So five iron(II) ions are needed to match one manganate(VII) ion. Multiply the oxidation half-equation by 5 and add:": "每個錳(VII)酸根離子獲得五個電子，而每個鐵(II)離子失去一個。所以要有五個鐵(II)離子，才能與一個錳(VII)酸根離子配對。把氧化半方程式乘以 5，然後相加：",

    // The chemistry behind it > equation > dt
    "mole ratio": "摩爾比",

    // The chemistry behind it > equation > dd
    "<i>n</i>(MnO<sub>4</sub><sup>−</sup>) : <i>n</i>(Fe<sup>2+</sup>) = 1 : 5": "<i>n</i>(MnO<sub>4</sub><sup>−</sup>) : <i>n</i>(Fe<sup>2+</sup>) = 1 : 5",

    // The chemistry behind it > p
    "Half-equations are built step by step on the topic page: <a href=\"../topics/r3-2.html#half-equations\">half-equations</a>. The mole calculation uses <i>n</i> = <i>CV</i> from <a href=\"../topics/s1-4.html#concentration\">Structure 1.4.5</a>.": "半方程式在課題頁面逐步建立：<a href=\"../topics/r3-2.html#half-equations\">半方程式</a>。摩爾計算使用 <a href=\"../topics/s1-4.html#concentration\">Structure 1.4.5</a> 的 <i>n</i> = <i>CV</i>。",

    // The chemistry behind it > h3
    "Why no indicator is needed": "為何不需要指示劑",

    // The chemistry behind it > p
    "Manganate(VII) ions are an intense purple. The product, manganese(II), is almost colourless. While iron(II) is left in the flask, every drop of purple is decolourized as soon as it mixes in. At the <dfn data-def=\"The point in a titration where the reaction is just complete. It is shown by a colour change, here the first faint pink that stays.\">end point</dfn> there is no iron(II) left to react with, so the next drop of manganate(VII) is not decolourized. The solution turns <b>faint pink</b> and stays that way for about 30 s. The reagent is its own indicator: the titration is <dfn data-def=\"A titration in which one of the reagents changes colour at the end point, so that no separate indicator is added.\">self-indicating</dfn>.": "錳(VII)酸根離子是濃烈的紫色。生成物錳(II)幾乎無色。只要錐形瓶中仍有鐵(II)，每滴紫色溶液一混入就會褪色。在<dfn data-def=\"滴定中反應剛好完成的一點，以顏色變化顯示；這裏是第一次出現並持續不褪的淡粉紅色。\">終點 <span class=\"en-term\">(end point)</span></dfn>，已經沒有鐵(II)可供反應，所以下一滴錳(VII)酸根溶液不會褪色。溶液變成<b>淡粉紅色</b>，並維持約 30 s。這種試劑本身就是指示劑：這個滴定是<dfn data-def=\"滴定中其中一種試劑在終點變色，因此不必另外加入指示劑。\">自身指示 <span class=\"en-term\">(self-indicating)</span></dfn>的。",

    // The chemistry behind it > data-def attribute
    "The point in a titration where the reaction is just complete. It is shown by a colour change, here the first faint pink that stays.": "滴定中反應剛好完成的一點，以顏色變化顯示；這裏是第一次出現並持續不褪的淡粉紅色。",

    // The chemistry behind it > data-def attribute
    "A titration in which one of the reagents changes colour at the end point, so that no separate indicator is added.": "滴定中其中一種試劑在終點變色，因此不必另外加入指示劑。",

    // The chemistry behind it > h3
    "Why dilute sulfuric acid, and why in excess": "為何用稀硫酸，而且要過量",

    // The chemistry behind it > li
    "<strong>The half-equation needs H<sup>+</sup>.</strong> Each manganate(VII) ion uses 8 H<sup>+</sup>. If there is not enough acid, a brown precipitate of manganese(IV) oxide, <span class=\"chem\">MnO2</span>, can form instead of colourless <span class=\"chem\">Mn^2+</span>. Then the 1 : 5 ratio no longer holds and the end point is hidden by the brown solid.": "<strong>半方程式需要 H<sup>+</sup>。</strong>每個錳(VII)酸根離子用去 8 個 H<sup>+</sup>。如果酸不足，就可能形成二氧化錳 <span class=\"chem\">MnO2</span> 的棕色沉澱物，而不是無色的 <span class=\"chem\">Mn^2+</span>。這樣 1 : 5 的比例便不再成立，終點也會被棕色固體遮蓋。",

    // The chemistry behind it > li
    "<strong>Sulfate is a safe choice.</strong> Sulfate ions do not react with manganate(VII) or with iron(II), so they do not change the amount of manganate(VII) used.": "<strong>硫酸根是安全的選擇。</strong>硫酸根離子不會與錳(VII)酸根或鐵(II)反應，所以不會改變所用錳(VII)酸根的量。",

    // The chemistry behind it > li
    "<strong>Not hydrochloric acid.</strong> Manganate(VII) can oxidize chloride ions to chlorine. The manganate(VII) used up in this side reaction is counted as if it had reacted with iron(II), so the titre is too large and the iron is overestimated. You may notice a smell of chlorine.": "<strong>不可用鹽酸。</strong>錳(VII)酸根會把氯離子氧化為氯氣。在這個副反應中用去的錳(VII)酸根，會被當作與鐵(II)反應了，因此滴定體積偏大，鐵的量被高估。你可能會嗅到氯氣的氣味。",

    // The chemistry behind it > li
    "<strong>Not nitric acid.</strong> Nitric acid is itself an oxidizing agent. It can oxidize iron(II), so it competes with the manganate(VII).": "<strong>不可用硝酸。</strong>硝酸本身是氧化劑。它能氧化鐵(II)，因此會與錳(VII)酸根競爭。",

    // The chemistry behind it > Additional HL > h3
    "Using electrode potentials to see why chloride is a problem": "利用電極電勢看氯離子為何構成問題",

    // The chemistry behind it > Additional HL > p
    "Standard electrode potentials (these are the data booklet values; check them against your own copy):": "標準電極電勢（這些是數據手冊的數值；請與你自己的一份核對）：",

    // The chemistry behind it > table > Additional HL > caption
    "Electrode potentials used in this lab": "本實驗用到的電極電勢",

    // The chemistry behind it > table > Additional HL > th
    "Half-equation": "半方程式",

    // The chemistry behind it > table > Additional HL > td
    "<span class=\"chem\">MnO4- + 8H+ + 5e- &lt;=&gt; Mn^2+ + 4H2O</span>": "<span class=\"chem\">MnO4- + 8H+ + 5e- &lt;=&gt; Mn^2+ + 4H2O</span>",

    // The chemistry behind it > table > Additional HL > td
    "<span class=\"chem\">Cl2 + 2e- &lt;=&gt; 2Cl-</span>": "<span class=\"chem\">Cl2 + 2e- &lt;=&gt; 2Cl-</span>",

    // The chemistry behind it > table > Additional HL > td
    "<span class=\"chem\">Fe^3+ + e- &lt;=&gt; Fe^2+</span>": "<span class=\"chem\">Fe^3+ + e- &lt;=&gt; Fe^2+</span>",

    // The chemistry behind it > Additional HL > p
    "Manganate(VII) is the more positive couple, so it is the oxidizing agent in both reactions. For iron(II): <i>E</i>°<sub>cell</sub> = +1.51 − (+0.77) = +0.74 V. For chloride: <i>E</i>°<sub>cell</sub> = +1.51 − (+1.36) = +0.15 V. Both are positive, so both reactions are feasible under standard conditions. The iron reaction is the one we want. The chloride reaction is the unwanted one, and its potential tells you that hydrochloric acid cannot be ignored as a possible oxidizable species. A positive <i>E</i>°<sub>cell</sub> says a reaction is feasible, not how fast it is.": "錳(VII)酸根的電對電勢較正，所以在兩個反應中它都是氧化劑。對鐵(II)：<i>E</i>°<sub>cell</sub> = +1.51 − (+0.77) = +0.74 V。對氯離子：<i>E</i>°<sub>cell</sub> = +1.51 − (+1.36) = +0.15 V。兩者皆為正值，所以在標準條件下兩個反應都是可行的。鐵的反應是我們想要的，氯離子的反應則是不需要的；它的電勢告訴你，鹽酸中可被氧化的物種不能忽略。正的 <i>E</i>°<sub>cell</sub> 只表示反應可行，並不表示反應有多快。",

    // The chemistry behind it > not needed for IB > p
    "You are not asked to memorize how fast the side reaction with chloride goes, or any special reagent used to avoid it. The point for this lab is to name the problem and the effect on the titre: too large, so too much iron.": "你不需要記住與氯離子的副反應有多快，也不需要記住用來避免這個副反應的特殊試劑。這個實驗的重點，是指出這個問題及其對滴定體積的影響：偏大，因此算出的鐵偏多。",

    // Aim, variables and safety > data-toc attribute
    // Aim, variables and safety > h2
    "Aim, variables and safety": "目的、變數和安全",

    // Aim, variables and safety > p
    "<strong>Aim:</strong> to find the mass of iron in an iron(II) sulfate tablet, and its percentage by mass, by titrating a solution of the tablets with 0.0100 mol dm<sup>−3</sup> potassium manganate(VII). The second sample in the experiment is an iron(II) solution of unknown concentration, to be found the same way. These are typical school practicals; the quantities below are one workable choice.": "<strong>目的：</strong>用 0.0100 mol dm<sup>−3</sup> 錳(VII)酸鉀滴定藥片溶液，求出硫酸鐵(II)藥片中鐵的質量及其質量百分率。實驗中的第二個樣本是濃度未知的鐵(II)溶液，用同樣方法求出其濃度。這些都是典型的學校實驗；下列用量只是其中一種可行的選擇。",

    // Aim, variables and safety > table > caption
    "Variables": "變數",

    // Aim, variables and safety > table > th
    "Type": "類別",

    // Aim, variables and safety > table > th
    "Variable": "變數",

    // Aim, variables and safety > table > th
    "How it is measured or kept the same": "量度或保持不變的方法",

    // Aim, variables and safety > table > th
    "Independent": "自變數",

    // Aim, variables and safety > table > td
    "volume of manganate(VII) added": "加入的錳(VII)酸根體積",

    // Aim, variables and safety > table > td
    "burette, readings to ±0.05 cm<sup>3</sup>; drop by drop near the end point": "滴定管，讀數準確至 ±0.05 cm<sup>3</sup>；接近終點時逐滴加入",

    // Aim, variables and safety > table > th
    "Dependent": "應變數",

    // Aim, variables and safety > table > td
    "colour of the solution (the end point)": "溶液的顏色（終點）",

    // Aim, variables and safety > table > td
    "first faint pink that lasts 30 s, judged against a white tile": "第一次出現並維持 30 s 的淡粉紅色，以白瓷磚作背景判斷",

    // Aim, variables and safety > table > th
    "Controlled": "控制變數",

    // Aim, variables and safety > table > td
    "volume of the iron(II) sample in each flask": "每個錐形瓶中鐵(II)樣本的體積",

    // Aim, variables and safety > table > td
    "25.00 cm<sup>3</sup> from the same pipette every time": "每次都用同一支移液管取 25.00 cm<sup>3</sup>",

    // Aim, variables and safety > table > td
    "concentration of the manganate(VII)": "錳(VII)酸根的濃度",

    // Aim, variables and safety > table > td
    "one solution for all titrations; keep the bottle stoppered": "所有滴定使用同一份溶液；瓶口要塞好",

    // Aim, variables and safety > table > td
    "acid in the flask": "錐形瓶中的酸",

    // Aim, variables and safety > table > td
    "the same excess volume of dilute sulfuric acid each time": "每次加入相同過量體積的稀硫酸",

    // Aim, variables and safety > table > td
    "how the end point is judged": "判斷終點的方法",

    // Aim, variables and safety > table > td
    "same tile, same lighting, same rule (pink for 30 s), swirling all the time": "同一塊瓷磚、同樣的光線、同一準則（粉紅色維持 30 s），並一直搖動",

    // Aim, variables and safety > h3
    "Equipment": "儀器",

    // Aim, variables and safety > li
    "Iron(II) sulfate tablets (the label of the virtual tablets says 65 mg of iron per tablet), balance reading to 0.01 g, mortar and pestle": "硫酸鐵(II)藥片（虛擬藥片的標籤註明每片含鐵 65 mg）、準確至 0.01 g 的天平、研缽和研杵",

    // Aim, variables and safety > li
    "100.0 cm<sup>3</sup> volumetric flask (±0.2 cm<sup>3</sup>), funnel, beaker, wash bottle of distilled water": "100.0 cm<sup>3</sup> 容量瓶（±0.2 cm<sup>3</sup>）、漏斗、燒杯、盛蒸餾水的洗瓶",

    // Aim, variables and safety > li
    "25.00 cm<sup>3</sup> pipette (±0.06 cm<sup>3</sup>) and pipette filler, 250 cm<sup>3</sup> conical flasks, white tile": "25.00 cm<sup>3</sup> 移液管（±0.06 cm<sup>3</sup>）和移液管膠泵、250 cm<sup>3</sup> 錐形瓶、白瓷磚",

    // Aim, variables and safety > li
    "50 cm<sup>3</sup> burette (±0.05 cm<sup>3</sup> per reading) and a small funnel": "50 cm<sup>3</sup> 滴定管（每個讀數 ±0.05 cm<sup>3</sup>）和小漏斗",

    // Aim, variables and safety > li
    "0.0100 mol dm<sup>−3</sup> potassium manganate(VII) solution, 1 mol dm<sup>−3</sup> sulfuric acid, measuring cylinder": "0.0100 mol dm<sup>−3</sup> 錳(VII)酸鉀溶液、1 mol dm<sup>−3</sup> 硫酸、量筒",

    // Aim, variables and safety > p
    "Wear eye protection and a lab coat. Potassium manganate(VII) is an oxidizing agent. The solution stains skin, clothing and benches brown, so wipe spills straight away and wash stained skin. The 1 mol dm<sup>−3</sup> sulfuric acid is irritating to the eyes and skin: rinse any splash with plenty of water. Iron(II) sulfate is harmful if swallowed, and iron tablets are dangerous for children, so never taste or take tablets from the lab and keep them away from food. Fill the burette below eye level and remove the funnel before you start. Do not pour leftover solutions down the sink: collect them in the labelled waste container.": "佩戴護眼罩並穿上實驗袍。錳(VII)酸鉀是氧化劑。這種溶液會把皮膚、衣物和實驗桌染成棕色，所以濺出後要立即抹去，沾到的皮膚要清洗。1 mol dm<sup>−3</sup> 硫酸會刺激眼睛和皮膚：濺到時用大量清水沖洗。硫酸鐵(II)吞食有害，而鐵質藥片對兒童很危險，所以切勿品嚐或服用實驗室的藥片，並要把藥片遠離食物。滴定管要在低於眼睛的高度注入溶液，開始前先移走漏斗。不要把剩餘的溶液倒入洗滌盆：請收集在貼上標籤的廢物容器內。",

    // Method > h2
    "Method": "步驟",

    // Method > h3
    "Part A: the tablet solution": "甲部：藥片溶液",

    // Method > li
    "Weigh four tablets together on the balance and record the mass. <em>Why:</em> the percentage by mass needs the mass of the whole sample.": "把四片藥片一起放在天平上稱量，並記錄質量。<em>原因：</em>質量百分率需要整個樣本的質量。",

    // Method > li
    "Crush them in a mortar and tip the powder into a beaker. Rinse the mortar into the beaker with dilute sulfuric acid. <em>Why:</em> none of the iron must be lost.": "在研缽中把藥片壓碎，再把粉末倒入燒杯。用稀硫酸把研缽中的殘餘物沖入燒杯。<em>原因：</em>不可損失任何鐵。",

    // Method > li
    "Stir with about 50 cm<sup>3</sup> of dilute sulfuric acid until dissolved. Some white binder may stay undissolved. <em>Why:</em> iron(II) is oxidized by air more slowly in acid than in neutral solution, so it should be dissolved in acid and then used soon.": "用約 50 cm<sup>3</sup> 稀硫酸攪拌至溶解。可能會有一些白色黏合劑沒有溶解。<em>原因：</em>鐵(II)在酸中被空氣氧化的速度比在中性溶液中慢，所以應該溶於酸中，並盡快使用。",

    // Method > li
    "Pour the solution through a funnel into the 100.0 cm<sup>3</sup> volumetric flask. Rinse the beaker, the stirring rod and the funnel into the flask with distilled water, make up to the mark, stopper and invert several times. <em>Why:</em> the rinsings carry over every drop of iron.": "把溶液經漏斗倒入 100.0 cm<sup>3</sup> 容量瓶。用蒸餾水把燒杯、攪拌棒和漏斗的殘餘物沖入容量瓶，加水至刻度線，塞好瓶塞並倒轉搖勻數次。<em>原因：</em>沖洗液會把每一滴鐵都帶過去。",

    // Method > h3
    "Part B: the titration": "乙部：滴定",

    // Method > li
    "Rinse the burette with a little manganate(VII) solution (not with water), then fill it. Remove the funnel, run some solution through the tap so that the tip is full of liquid, and take the starting reading at the <em>top</em> of the meniscus. <em>Why:</em> water would dilute the solution, and an air bubble in the tip would be pushed out later and counted as solution used. The purple is too dark to see the bottom of the meniscus, so the top edge is read, at eye level, every time.": "用少量錳(VII)酸根溶液（不是用水）沖洗滴定管，然後注入溶液。移走漏斗，讓一些溶液從活塞流出，使尖端充滿液體，並在彎液面的<em>上緣</em>讀取起始讀數。<em>原因：</em>水會稀釋溶液，而尖端的氣泡之後會被擠出，並被計作用去的溶液。紫色太深，看不到彎液面的底部，所以每次都要在視線平齊的位置讀取上緣。",

    // Method > li
    "Rinse the pipette with the iron(II) solution, then pipette 25.00 cm<sup>3</sup> into a conical flask. A flask rinsed with distilled water is fine, because water does not change the amount of iron in it. <em>Why:</em> the pipette must not dilute the sample, but the flask only holds it.": "用鐵(II)溶液沖洗移液管，然後把 25.00 cm<sup>3</sup> 移入錐形瓶。用蒸餾水沖洗過的錐形瓶沒有問題，因為水不會改變瓶中鐵的量。<em>原因：</em>移液管不可稀釋樣本，但錐形瓶只是盛載樣本。",

    // Method > li
    "Add about 20 cm<sup>3</sup> of 1 mol dm<sup>−3</sup> sulfuric acid from a measuring cylinder and stand the flask on the white tile. <em>Why:</em> the acid is in excess, so its exact volume does not matter.": "用量筒加入約 20 cm<sup>3</sup> 的 1 mol dm<sup>−3</sup> 硫酸，並把錐形瓶放在白瓷磚上。<em>原因：</em>酸是過量的，所以它的確切體積無關重要。",

    // Method > li
    "<strong>Rough titration.</strong> Run in manganate(VII) 1 cm<sup>3</sup> at a time, swirling all the time, until a faint pink lasts. Record it. <em>Why:</em> it only finds the approximate end point, so you know where to slow down.": "<strong>粗略滴定。</strong>每次加入 1 cm<sup>3</sup> 錳(VII)酸根，並一直搖動，直至淡粉紅色持續不褪。記錄讀數。<em>原因：</em>這只是找出大約的終點，讓你知道在哪裏要放慢。",

    // Method > li
    "<strong>Accurate titrations.</strong> Refill the burette and read it again. Add the manganate(VII) quickly to within about 2 cm<sup>3</sup> of the rough titre, then drop by drop, swirling after each drop, until one drop gives a faint pink that lasts 30 s. Record the final reading. <em>Why:</em> a drop is about 0.05 cm<sup>3</sup>, so the end point can be found to within one drop.": "<strong>準確滴定。</strong>重新注滿滴定管並再次讀數。快速加入錳(VII)酸根至距離粗略滴定體積約 2 cm<sup>3</sup> 之內，然後逐滴加入，每滴後都搖動，直至一滴使溶液變成維持 30 s 的淡粉紅色。記錄最後讀數。<em>原因：</em>一滴約為 0.05 cm<sup>3</sup>，所以終點可以準確至一滴之內。",

    // Method > li
    "Repeat until you have two or three titres that agree within 0.10 cm<sup>3</sup> (concordant titres). Calculate the titre for each by subtracting the initial reading from the final reading, and find the mean of the concordant ones.": "重複滴定，直至有兩三個滴定體積相差在 0.10 cm<sup>3</sup> 以內（相符的滴定體積）。把最後讀數減去起始讀數，算出每次的滴定體積，再求出相符者的平均值。",

    // Run the experiment > data-toc attribute
    // Run the experiment > h2
    "Run the experiment": "進行實驗",

    // Run the experiment > p
    "Choose a sample and the acid in the flask. Add manganate(VII) from the burette in steps of 5 cm<sup>3</sup>, 1 cm<sup>3</sup>, 0.1 cm<sup>3</sup> or one drop, and watch the flask. Press “Record titration” when you judge that you have reached the end point. The first titration is the rough one. Every new run has slightly different hidden values, as in a real lab.": "選擇樣本和錐形瓶中的酸。以每次 5 cm<sup>3</sup>、1 cm<sup>3</sup>、0.1 cm<sup>3</sup> 或一滴的步幅，從滴定管加入錳(VII)酸根，並觀察錐形瓶。當你判斷已到達終點時，按「記錄滴定」。第一次滴定是粗略滴定。如同真實的實驗室，每次新的實驗都有稍為不同的隱藏數值。",

    // Run the experiment > widget > data-title attribute
    "Redox titration rig": "氧化還原滴定裝置",

    // Run the experiment > widget > figcaption
    "The drawing shows the burette with its level marked, and the flask on a white tile. The burette reading is made to 0.05 cm<sup>3</sup>. The table takes the final reading minus the initial reading as the titre. “Add one careful titration” records a titration done by a skilled worker, for when you want more data without doing it by hand. The model is simplified: the manganate(VII) is a little weaker than its label, a little iron is oxidized by air, and a drop is about 0.05 cm<sup>3</sup>.": "圖中顯示標有液面的滴定管，以及放在白瓷磚上的錐形瓶。滴定管讀數準確至 0.05 cm<sup>3</sup>。表格以最後讀數減去起始讀數作為滴定體積。「加入一次仔細的滴定」會記錄熟練者做的一次滴定，供你想要更多數據而不想親手做時使用。這個模型經過簡化：錳(VII)酸根比標籤所示稍弱，有少量鐵被空氣氧化，而一滴約為 0.05 cm<sup>3</sup>。",

    // Run the experiment > h3
    "Runs to try": "可嘗試的實驗",

    // Run the experiment > li
    "Iron tablets with sulfuric acid. Do a rough titration, then three careful ones. Which titres are concordant?": "用鐵質藥片和硫酸。先做一次粗略滴定，再做三次仔細的滴定。哪些滴定體積是相符的？",

    // Run the experiment > li
    "Press “Show the calculation”, then “Reveal the accepted value”. Is the percentage error smaller or larger than the percentage uncertainty?": "按「顯示計算」，再按「顯示公認值」。百分誤差比百分不確定度小還是大？",

    // Run the experiment > li
    "Press “New run” and add a few drops past the end point in one of the accurate titrations. How does the table and the mean change?": "按「新的實驗」，並在其中一次準確滴定中，在終點之後多加幾滴。表格和平均值有甚麼變化？",

    // Run the experiment > li
    "Change the acid to hydrochloric acid and repeat. Is the end point as clear? Is the titre larger or smaller than with sulfuric acid?": "把酸改為鹽酸，然後重複。終點是否同樣清晰？滴定體積比用硫酸時大還是小？",

    // Run the experiment > li
    "Change the sample to the iron(II) solution and find its concentration.": "把樣本改為鐵(II)溶液，並求出它的濃度。",

    // Run the experiment > key idea > p
    "Near the end point, one drop of purple takes longer and longer to fade. That is your warning to go drop by drop. The end point is the first faint pink that stays for 30 s. A deep pink means you are past it.": "接近終點時，一滴紫色要越來越久才褪去。這是提醒你要逐滴加入。終點是第一次出現並維持 30 s 的淡粉紅色。深粉紅色表示已經超過終點。",

    // Processing the data > data-toc attribute
    // Processing the data > h2
    "Processing the data": "處理數據",

    // Processing the data > p
    "Subtract each initial reading from its final reading to find the titre. Ignore the rough titre. Choose the accurate titres that agree within 0.10 cm<sup>3</sup>, and take the mean of those. Do not average a titre that is clearly different: it was probably an overshoot.": "把每個最後讀數減去起始讀數，求出滴定體積。不要理會粗略滴定的結果。選出相差在 0.10 cm<sup>3</sup> 以內的準確滴定體積，並求它們的平均值。不要把明顯不同的滴定體積計入平均值：它很可能是過量滴定的結果。",

    // Processing the data > table > caption
    "Titration of 25.00 cm<sup>3</sup> portions of a solution of 4 tablets (total mass 1.36 g, made up to 100.0 cm<sup>3</sup>) with 0.0100 mol dm<sup>−3</sup> potassium manganate(VII)": "用 0.0100 mol dm<sup>−3</sup> 錳(VII)酸鉀滴定 25.00 cm<sup>3</sup> 的 4 片藥片溶液（總質量 1.36 g，配成 100.0 cm<sup>3</sup>）",

    // Processing the data > table > th
    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Titration": "滴定",

    // Processing the data > table > th
    "Initial reading / cm<sup>3</sup> ±0.05": "起始讀數 / cm<sup>3</sup> ±0.05",

    // Processing the data > table > th
    "Final reading / cm<sup>3</sup> ±0.05": "最後讀數 / cm<sup>3</sup> ±0.05",

    // Processing the data > table > th
    "Titre / cm<sup>3</sup> ±0.10": "滴定體積 / cm<sup>3</sup> ±0.10",

    // Processing the data > table > th
    // widget string (assets/js/widgets-lab-redox-titration.js)
    "rough": "粗略",

    // Processing the data > worked example > h3
    "Iron in a tablet": "一片藥片中的鐵",

    // Processing the data > worked example > p
    "Use the table above. Find the mean titre, then the mass of iron per tablet and the percentage of iron by mass in the tablets. <i>A</i><sub>r</sub>(Fe) = 55.85. The label says 65 mg of iron per tablet: calculate the percentage error.": "使用上表。求出平均滴定體積，再求出每片藥片中鐵的質量，以及藥片中鐵的質量百分率。<i>A</i><sub>r</sub>(Fe) = 55.85。標籤註明每片含鐵 65 mg：計算百分誤差。",

    // Processing the data > worked example > data-title attribute
    "Choose the concordant titres": "選出相符的滴定體積",

    // Processing the data > worked example > p
    "The rough titre is not used. Titres 1, 2 and 3 are within 0.10 cm³ of each other. Titre 4 is 0.40 cm³ higher, so it is probably an overshoot and is left out.": "粗略滴定的結果不用。滴定 1、2 和 3 的滴定體積彼此相差在 0.10 cm³ 以內。滴定 4 高出 0.40 cm³，很可能是過量滴定，所以剔除。",

    // Processing the data > worked example > data-title attribute
    "Take the mean titre": "求平均滴定體積",

    // Processing the data > worked example > p
    "Keep two decimal places, like the burette readings.": "保留兩位小數，與滴定管讀數一致。",

    // Processing the data > worked example > maths line
    "mean = (23.60 + 23.55 + 23.60) ÷ 3 = <b>23.58 cm³</b>": "平均值 = (23.60 + 23.55 + 23.60) ÷ 3 = <b>23.58 cm³</b>",

    // Processing the data > worked example > data-title attribute
    "Moles of manganate(VII)": "錳(VII)酸根的摩爾數",

    // Processing the data > worked example > p
    "Use <i>n</i> = <i>CV</i>, with the volume in dm³.": "使用 <i>n</i> = <i>CV</i>，體積以 dm³ 為單位。",

    // Processing the data > worked example > data-title attribute
    "Moles of iron(II) in the 25.00 cm³": "25.00 cm³ 中鐵(II)的摩爾數",

    // Processing the data > worked example > p
    "The equation gives 1 MnO<sub>4</sub><sup>−</sup> to 5 Fe<sup>2+</sup>, so multiply by 5.": "方程式顯示 1 個 MnO<sub>4</sub><sup>−</sup> 對應 5 個 Fe<sup>2+</sup>，所以乘以 5。",

    // Processing the data > worked example > data-title attribute
    "Scale up to the whole flask": "放大至整個容量瓶",

    // Processing the data > worked example > p
    "The 25.00 cm³ portion is one quarter of the 100.0 cm³ in the volumetric flask, and all the iron from the tablets is in that flask.": "25.00 cm³ 的部分是容量瓶中 100.0 cm³ 的四分之一，而藥片中所有的鐵都在該容量瓶內。",

    // Processing the data > worked example > maths line
    "<i>n</i>(Fe<sup>2+</sup>) in the flask = 4 × 1.179 × 10<sup>−3</sup> = 4.716 × 10<sup>−3</sup> mol": "容量瓶中 <i>n</i>(Fe<sup>2+</sup>) = 4 × 1.179 × 10<sup>−3</sup> = 4.716 × 10<sup>−3</sup> mol",

    // Processing the data > worked example > data-title attribute
    "Mass of iron": "鐵的質量",

    // Processing the data > worked example > p
    "Use <i>m</i> = <i>nM</i>. The molar mass of iron is 55.85 g mol⁻¹.": "使用 <i>m</i> = <i>nM</i>。鐵的摩爾質量是 55.85 g mol⁻¹。",

    // Processing the data > worked example > maths line
    "<i>m</i>(Fe) = 4.716 × 10<sup>−3</sup> × 55.85 = 0.2634 g, so 0.2634 ÷ 4 = 0.06585 g = <b>65.8 mg per tablet</b>": "<i>m</i>(Fe) = 4.716 × 10<sup>−3</sup> × 55.85 = 0.2634 g，所以 0.2634 ÷ 4 = 0.06585 g = <b>每片 65.8 mg</b>",

    // Processing the data > worked example > data-title attribute
    "Percentage of iron by mass": "鐵的質量百分率",

    // Processing the data > worked example > p
    "Divide the mass of iron by the mass of the four tablets, which is the mass that was weighed.": "把鐵的質量除以四片藥片的質量，即已稱量的質量。",

    // Processing the data > worked example > maths line
    "% Fe by mass = 0.2634 ÷ 1.36 × 100 = <b>19.4 %</b>": "鐵的質量百分率 = 0.2634 ÷ 1.36 × 100 = <b>19.4 %</b>",

    // Processing the data > worked example > data-title attribute
    "Percentage error": "百分誤差",

    // Processing the data > worked example > p
    "Compare the mass per tablet with the label: |experimental − label| ÷ label × 100.": "把每片藥片的質量與標籤比較：|實驗值 − 標籤值| ÷ 標籤值 × 100。",

    // Processing the data > worked example > maths line
    "% error = (65.85 − 65.0) ÷ 65.0 × 100 = <b>1.3 %</b>": "百分誤差 = (65.85 − 65.0) ÷ 65.0 × 100 = <b>1.3 %</b>",

    // Processing the data > worked example > p
    "Mean titre 23.58 cm³; 65.8 mg of iron per tablet; 19.4 % iron by mass; 1.3 % above the label value.": "平均滴定體積 23.58 cm³；每片含鐵 65.8 mg；鐵的質量百分率為 19.4 %；比標籤值高 1.3 %。",

    // Processing the data > common mistake > p
    "Three common slips: using the rough titre in the mean; forgetting the factor of 5 from the mole ratio; and forgetting to scale up from the 25.00 cm³ portion to the whole 100.0 cm³. A last one: dividing by the mass of one tablet when the iron came from four.": "三個常見的失誤：把粗略滴定的結果計入平均值；忘記摩爾比帶來的因數 5；以及忘記由 25.00 cm³ 的部分放大至整個 100.0 cm³。還有一個：鐵來自四片藥片，卻除以一片藥片的質量。",

    // Processing the data > try it > p
    "A 25.00 cm<sup>3</sup> sample of an iron(II) solution is titrated with 0.0200 mol dm<sup>−3</sup> potassium manganate(VII) in excess dilute sulfuric acid. The mean titre is 21.45 cm<sup>3</sup>. Calculate the concentration of iron(II) ions, in mol dm<sup>−3</sup>.": "用 0.0200 mol dm<sup>−3</sup> 錳(VII)酸鉀，在過量稀硫酸中滴定 25.00 cm<sup>3</sup> 鐵(II)溶液樣本。平均滴定體積是 21.45 cm<sup>3</sup>。計算鐵(II)離子的濃度，以 mol dm<sup>−3</sup> 表示。",

    // Processing the data > try it > li
    "First find <i>n</i>(MnO<sub>4</sub><sup>−</sup>) = <i>CV</i>, with <i>V</i> in dm³.": "先求 <i>n</i>(MnO<sub>4</sub><sup>−</sup>) = <i>CV</i>，其中 <i>V</i> 以 dm³ 為單位。",

    // Processing the data > try it > li
    "The mole ratio is 1 : 5. Then divide <i>n</i>(Fe<sup>2+</sup>) by 0.02500 dm³.": "摩爾比是 1 : 5。然後把 <i>n</i>(Fe<sup>2+</sup>) 除以 0.02500 dm³。",

    // Processing the data > try it > p
    "The answer has three significant figures, like the data.": "答案取三位有效數字，與數據一致。",

    // Uncertainties > data-toc attribute
    // Uncertainties > h2
    "Uncertainties": "不確定度",

    // Uncertainties > p
    "Each burette reading is ±0.05 cm<sup>3</sup>. A titre is the difference between two readings, so add the absolute uncertainties: 0.05 + 0.05 = ±0.10 cm<sup>3</sup>. The other glassware has the uncertainty marked on it or in its specification: here the pipette is ±0.06 cm<sup>3</sup>, the flask ±0.2 cm<sup>3</sup> and the balance ±0.01 g.": "每個滴定管讀數是 ±0.05 cm<sup>3</sup>。滴定體積是兩個讀數之差，所以要把絕對不確定度相加：0.05 + 0.05 = ±0.10 cm<sup>3</sup>。其他玻璃儀器的不確定度標示在儀器上或其規格中：這裏移液管是 ±0.06 cm<sup>3</sup>，容量瓶是 ±0.2 cm<sup>3</sup>，天平是 ±0.01 g。",

    // Uncertainties > table > caption
    "Uncertainties for the tablet result (mean titre 23.58 cm<sup>3</sup>, 4 tablets of mass 1.36 g)": "藥片結果的不確定度（平均滴定體積 23.58 cm<sup>3</sup>，4 片藥片，質量 1.36 g）",

    // Uncertainties > table > th
    "Measurement": "量度",

    // Uncertainties > table > th
    "Value": "數值",

    // Uncertainties > table > th
    "Percentage uncertainty": "百分不確定度",

    // Uncertainties > table > th
    "titre": "滴定體積",

    // Uncertainties > table > td
    "<span class=\"mono\">23.58 ± 0.10 cm³</span>": "<span class=\"mono\">23.58 ± 0.10 cm³</span>",

    // Uncertainties > table > th
    "pipette": "移液管",

    // Uncertainties > table > td
    "<span class=\"mono\">25.00 ± 0.06 cm³</span>": "<span class=\"mono\">25.00 ± 0.06 cm³</span>",

    // Uncertainties > table > th
    "volumetric flask": "容量瓶",

    // Uncertainties > table > td
    "<span class=\"mono\">100.0 ± 0.2 cm³</span>": "<span class=\"mono\">100.0 ± 0.2 cm³</span>",

    // Uncertainties > table > th
    "mass of tablets": "藥片的質量",

    // Uncertainties > p
    "The mass of iron comes from the titre, the pipette and the flask, by multiplying and dividing, so add their percentage uncertainties: 0.42 + 0.24 + 0.20 = 0.86 %. For the percentage of iron by mass, add the balance too: 0.86 + 0.74 = 1.60 %, which is about <b>1.6 %</b>. So the mass of iron per tablet is 65.8 ± 0.6 mg, because 0.86 % of 65.8 is 0.57 mg.": "鐵的質量由滴定體積、移液管和容量瓶經乘除得出，所以把它們的百分不確定度相加：0.42 + 0.24 + 0.20 = 0.86 %。至於鐵的質量百分率，還要加上天平：0.86 + 0.74 = 1.60 %，約為 <b>1.6 %</b>。所以每片藥片中鐵的質量是 65.8 ± 0.6 mg，因為 65.8 的 0.86 % 是 0.57 mg。",

    // Uncertainties > p
    "The uncertainty in the concentration of the manganate(VII) is not included, because it is given to three significant figures and its uncertainty was not stated. This is a simplification: say so in your evaluation.": "錳(VII)酸根濃度的不確定度沒有計算在內，因為它只給出三位有效數字，而沒有註明不確定度。這是一種簡化：請在評估中說明這一點。",

    // Uncertainties > widget > data-title attribute
    "Uncertainty budget": "不確定度總覽",

    // Uncertainties > widget > figcaption
    "Change the glassware and the balance. Which measurement dominates? A better balance helps a lot here; a better pipette would not.": "改變玻璃儀器和天平。哪一項量度佔主導？在這裏，更好的天平很有幫助；更好的移液管則沒有幫助。",

    // Uncertainties > h3
    "Is the difference from the accepted value real?": "與公認值的差異是否真實？",

    // Uncertainties > p
    "Compare the percentage error with the percentage uncertainty. In the worked example the percentage error in the mass of iron per tablet is 1.3 %, which is larger than the 0.86 % uncertainty. Random reading errors alone cannot explain the difference, so there is probably a systematic error as well. The label itself is only a nominal value, and a tablet can differ from it a little. If the error were smaller than the uncertainty, you would say the result agrees with the accepted value within the uncertainty.": "把百分誤差與百分不確定度比較。在示範例題中，每片藥片中鐵的質量的百分誤差是 1.3 %，大於 0.86 % 的不確定度。單憑隨機的讀數誤差不能解釋這個差異，所以很可能還有系統誤差。標籤上的數值只是標稱值，藥片與它有少許差異是可能的。如果誤差小於不確定度，就可以說結果在不確定度範圍內與公認值吻合。",

    // Uncertainties > exam tip (shown in English + translation) > p
    "Give an absolute uncertainty to one significant figure and quote the value to the same decimal place. Say how you found the uncertainty of the titre (two readings, so add them). When asked whether random error explains a difference from the accepted value, compare the percentage error with the percentage uncertainty and say which is larger.": "絕對不確定度取一位有效數字，並把數值寫到相同的小數位。說明你如何求出滴定體積的不確定度（兩個讀數，所以相加）。當題目問隨機誤差能否解釋與公認值的差異時，把百分誤差與百分不確定度比較，並說明哪一個較大。",

    // Evaluation: errors and improvements > data-toc attribute
    // Evaluation: errors and improvements > table > caption
    "Errors and improvements": "誤差與改善",

    // Evaluation: errors and improvements > h2
    "Evaluation: errors and improvements": "評估：誤差與改善",

    // Evaluation: errors and improvements > p
    "<dfn data-def=\"Errors that scatter readings unpredictably above and below the true value. Repeating and averaging reduces their effect.\">Random errors</dfn> scatter the titres both ways. They show up as the spread of the concordant titres. <dfn data-def=\"Errors that shift every result in the same direction, for example a solution whose concentration is lower than its label. Repeating does not reduce them.\">Systematic errors</dfn> move every titre the same way, so they do not show up as scatter and repeating does not remove them.": "<dfn data-def=\"使讀數不可預測地偏高或偏低於真值的誤差。重複量度並取平均值可以減低其影響。\">隨機誤差 <span class=\"en-term\">(random errors)</span></dfn>使滴定體積向兩邊分散，表現為相符滴定體積之間的差異。<dfn data-def=\"使所有結果向同一方向偏離的誤差，例如溶液的濃度低於其標籤所示。重複量度不能減低這種誤差。\">系統誤差 <span class=\"en-term\">(systematic errors)</span></dfn>使每個滴定體積都向同一方向偏離，所以不會表現為分散，重複量度也不能消除它們。",

    // Evaluation: errors and improvements > data-def attribute
    "Errors that scatter readings unpredictably above and below the true value. Repeating and averaging reduces their effect.": "使讀數不可預測地偏高或偏低於真值的誤差。重複量度並取平均值可以減低其影響。",

    // Evaluation: errors and improvements > data-def attribute
    "Errors that shift every result in the same direction, for example a solution whose concentration is lower than its label. Repeating does not reduce them.": "使所有結果向同一方向偏離的誤差，例如溶液的濃度低於其標籤所示。重複量度不能減低這種誤差。",

    // Evaluation: errors and improvements > table > th
    "Source of error": "誤差來源",

    // Evaluation: errors and improvements > table > th
    "Type and effect on the result": "類型及對結果的影響",

    // Evaluation: errors and improvements > table > th
    "Realistic improvement": "切實可行的改善方法",

    // Evaluation: errors and improvements > table > td
    "The manganate(VII) is weaker than its label (it slowly decomposes, and the brown solid speeds this up)": "錳(VII)酸根溶液比標籤所示的弱（它會慢慢分解，而棕色固體會加速分解）",

    // Evaluation: errors and improvements > table > td
    "Systematic. More solution is needed for the same iron, so the titre is too large and the iron is too high.": "系統誤差。同量的鐵需要更多溶液，所以滴定體積偏大，鐵的量偏高。",

    // Evaluation: errors and improvements > table > td
    "Standardize the solution just before use against a solution of known iron(II) concentration, such as one made from iron(II) ammonium sulfate. Store it in a dark bottle, and filter it if there is a brown solid.": "在使用前不久，用已知鐵(II)濃度的溶液（例如用硫酸亞鐵銨配成的溶液）標定該溶液。把它儲存在深色瓶中，如有棕色固體就要過濾。",

    // Evaluation: errors and improvements > table > td
    "Some iron(II) is oxidized by air to iron(III) while the tablets dissolve": "藥片溶解時，有些鐵(II)被空氣氧化為鐵(III)",

    // Evaluation: errors and improvements > table > td
    "Systematic. Iron(III) does not react, so the titre is too small and the iron is too low.": "系統誤差。鐵(III)不會反應，所以滴定體積偏小，鐵的量偏低。",

    // Evaluation: errors and improvements > table > td
    "Dissolve in acid, work quickly, and titrate soon after making up the solution.": "在酸中溶解，動作要快，並在配成溶液後盡快滴定。",

    // Evaluation: errors and improvements > table > td
    "Hydrochloric acid used instead of sulfuric acid": "用鹽酸代替硫酸",

    // Evaluation: errors and improvements > table > td
    "Systematic. Chloride ions use up manganate(VII), so the titre is too large.": "系統誤差。氯離子會消耗錳(VII)酸根，所以滴定體積偏大。",

    // Evaluation: errors and improvements > table > td
    "Use dilute sulfuric acid.": "使用稀硫酸。",

    // Evaluation: errors and improvements > table > td
    "Not enough acid": "酸不足",

    // Evaluation: errors and improvements > table > td
    "Systematic. Brown manganese(IV) oxide forms, the 1 : 5 ratio no longer applies and the end point is unclear.": "系統誤差。形成棕色的二氧化錳，1 : 5 的比例不再適用，終點也不清楚。",

    // Evaluation: errors and improvements > table > td
    "Add a clear excess of acid and check that the solution stays colourless or pale yellow until the end point.": "加入明顯過量的酸，並確認溶液在終點前一直保持無色或淡黃色。",

    // Evaluation: errors and improvements > table > td
    "Burette rinsed with water, not manganate(VII), or the funnel left in": "用水而不是錳(VII)酸根溶液沖洗滴定管，或漏斗沒有移走",

    // Evaluation: errors and improvements > table > td
    "Systematic. Diluted solution means a larger titre. A drip from the funnel makes the titre larger.": "系統誤差。溶液被稀釋，滴定體積因而偏大。漏斗滴下的液體也會使滴定體積偏大。",

    // Evaluation: errors and improvements > table > td
    "Rinse with the solution, and remove the funnel before the start reading.": "用溶液沖洗，並在讀取起始讀數前移走漏斗。",

    // Evaluation: errors and improvements > table > td
    "Air bubble in the burette tip that comes out during the titration": "滴定管尖端有氣泡，在滴定期間跑出來",

    // Evaluation: errors and improvements > table > td
    "Systematic. The volume read is larger than the volume delivered, so the titre is too large.": "系統誤差。所讀得的體積大於實際流出的體積，所以滴定體積偏大。",

    // Evaluation: errors and improvements > table > td
    "Run solution through the tap before the first reading until the tip is full.": "在第一次讀數前，讓溶液從活塞流出，直至尖端充滿溶液。",

    // Evaluation: errors and improvements > table > td
    "Going past the end point by an extra drop or more": "超過終點多加一滴或更多",

    // Evaluation: errors and improvements > table > td
    "Random in size but always in one direction: the titre is a little too large. One drop is about 0.05 cm³, about 0.2 % here.": "大小是隨機的，但方向總是相同：滴定體積略為偏大。一滴約為 0.05 cm³，在這裏約佔 0.2 %。",

    // Evaluation: errors and improvements > table > td
    "Add single drops near the end point, with a white tile, and repeat until the titres are concordant.": "接近終點時一滴一滴加入，並使用白瓷磚，重複直至滴定體積相符。",

    // Evaluation: errors and improvements > table > td
    "Judging the faint pink, and reading the burette scale": "判斷淡粉紅色，以及讀取滴定管刻度",

    // Evaluation: errors and improvements > table > td
    "Random. Titres scatter by about ±0.05 cm³.": "隨機誤差。滴定體積約有 ±0.05 cm³ 的分散。",

    // Evaluation: errors and improvements > table > td
    "Read at eye level from the top of the meniscus, use the same lighting, and take the mean of concordant titres.": "在視線平齊處讀取彎液面的上緣，使用相同的光線，並取相符滴定體積的平均值。",

    // Evaluation: errors and improvements > table > td
    "Binder left undissolved, and iron left on the glassware": "黏合劑沒有溶解，以及鐵殘留在玻璃儀器上",

    // Evaluation: errors and improvements > table > td
    "Systematic. Some iron is lost, so the result is too low.": "系統誤差。有些鐵損失了，所以結果偏低。",

    // Evaluation: errors and improvements > table > td
    "Rinse the beaker, the rod and the funnel into the flask several times.": "把燒杯、攪拌棒和漏斗的殘餘物多次沖入容量瓶。",

    // Evaluation: errors and improvements > table > td
    "Pipette not rinsed with the sample": "移液管沒有用樣本沖洗",

    // Evaluation: errors and improvements > table > td
    "Systematic. Water left in the pipette dilutes the sample, so the titre is too small.": "系統誤差。留在移液管內的水會稀釋樣本，所以滴定體積偏小。",

    // Evaluation: errors and improvements > table > td
    "Rinse the pipette with a little of the solution to be measured.": "用少量待量度的溶液沖洗移液管。",

    // Evaluation: errors and improvements > common mistake > p
    "Rinsing the <em>conical flask</em> with distilled water is not an error: the water does not change the amount of iron(II) that you pipetted in. Rinsing the <em>burette</em> or <em>pipette</em> with water is an error, because the solution they hold would be diluted. Do not write “human error”. Name the error, say whether the result is too high or too low, and give an improvement that fixes it.": "用蒸餾水沖洗<em>錐形瓶</em>並不是誤差：水不會改變你移入的鐵(II)的量。用水沖洗<em>滴定管</em>或<em>移液管</em>則是誤差，因為它們盛載的溶液會被稀釋。不要寫「人為誤差」。要指出是哪一種誤差，說明結果偏高還是偏低，並提出能解決它的改善方法。",

    // Exam practice > data-toc attribute
    // Exam practice > h2
    "Exam practice": "實戰練習",

    // Exam practice > p
    "These questions are in the style of Paper 1B: they are built on the experiment you have just done. Work on paper first, then check. The last question uses a different titration, iodine and thiosulfate, with the equation given, to practise the same mole-ratio method.": "這些題目仿照 Paper 1B 的風格：以你剛做完的實驗為基礎。先在紙上作答，再核對答案。最後一題使用另一個滴定（碘和硫代硫酸鹽），並給出方程式，以練習相同的摩爾比方法。",

    // Exam practice > data-title attribute
    "Lab 17 exam practice": "實驗 17 實戰練習",

    // Exam practice > not needed for IB > p
    "For this lab you need the manganate(VII) and iron(II) system. For any other redox titration, expect to be given the equation (or to deduce it from half-equations), and to use the same method: moles from <i>CV</i>, then the mole ratio from the equation.": "這個實驗需要用到錳(VII)酸根與鐵(II)的系統。至於其他氧化還原滴定，預期題目會給出方程式（或要你由半方程式推斷），並使用同樣的方法：由 <i>CV</i> 求摩爾數，再由方程式得出摩爾比。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Sample": "樣本",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Iron tablets: find the percentage of iron by mass": "鐵質藥片：求鐵的質量百分率",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Iron(II) solution: find its concentration": "鐵(II)溶液：求它的濃度",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Acid added to the flask": "加入錐形瓶的酸",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Dilute sulfuric acid, in excess": "稀硫酸，過量",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Dilute hydrochloric acid": "稀鹽酸",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "+ 5 cm³": "+ 5 cm³",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "+ 1 cm³": "+ 1 cm³",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "+ 0.1 cm³": "+ 0.1 cm³",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "+ 1 drop": "+ 1 滴",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Record titration": "記錄滴定",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Add one careful titration": "加入一次仔細的滴定",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Show the calculation": "顯示計算",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Reveal the accepted value": "顯示公認值",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "New run": "新的實驗",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Burette reading": "滴定管讀數",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "In the flask": "錐形瓶內",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Titrations recorded": "已記錄的滴定",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Concordant titres": "相符的滴定體積",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Mean titre": "平均滴定體積",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Calculation": "計算",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Accepted value": "公認值",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Note": "備註",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Apparatus: a burette of potassium manganate(VII) solution on the left, with the level marked, and a conical flask of iron(II) solution and acid standing on a white tile. The flask colour changes as the end point is reached: it is pale yellow before, a faint pink at the end point, and a deeper pink or purple after it.": "儀器：左邊是盛有錳(VII)酸鉀溶液的滴定管，並標出液面；一個盛有鐵(II)溶液和酸的錐形瓶放在白瓷磚上。錐形瓶的顏色隨着接近終點而變化：終點前是淡黃色，終點時是淡粉紅色，終點後是較深的粉紅色或紫色。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "You have recorded six titrations. Press “New run” to start again.": "你已記錄六次滴定。按「新的實驗」重新開始。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "The burette is empty. Record the titration or press “New run”.": "滴定管是空的。請記錄滴定，或按「新的實驗」。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Add some manganate(VII) to the flask first.": "請先在錐形瓶中加入一些錳(VII)酸根。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "A rough titration was added first: it is used only to find the approximate end point.": "已先加入一次粗略滴定：它只用來找出大約的終點。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "pale yellow": "淡黃色",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "pale yellow-green: iron(II) in acid. Nothing added yet.": "淡黃綠色：酸中的鐵(II)。尚未加入任何東西。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "pale yellow. Each drop of purple vanishes at once as it is swirled in.": "淡黃色。每滴紫色一搖入就立即消失。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "pale yellow. Each drop of purple fades within a second or two.": "淡黃色。每滴紫色在一兩秒內褪去。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "yellow. The purple takes several seconds to fade: go drop by drop.": "黃色。紫色要幾秒才褪去：要逐滴加入。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "almost there": "快到終點",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "yellow, and the purple lingers for 5 to 10 s before it fades: one or two drops to go.": "黃色，紫色停留 5 至 10 s 才褪去：還差一兩滴。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "faint pink": "淡粉紅色",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "faint pink, but it fades after about 10 s, and there is a smell of chlorine. The end point is hard to judge.": "淡粉紅色，但約 10 s 後褪去，並有氯氣的氣味。終點很難判斷。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "faint pink that stays for 30 s or more. This is the end point.": "淡粉紅色，維持 30 s 或以上。這就是終點。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "pink": "粉紅色",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "pink: you are past the end point.": "粉紅色：你已超過終點。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "purple": "紫色",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "purple: well past the end point.": "紫色：已遠遠超過終點。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "<i>n</i>(MnO₄⁻) = 0.0100 × {v} ÷ 1000 = {n} mol": "<i>n</i>(MnO₄⁻) = 0.0100 × {v} ÷ 1000 = {n} mol",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "<i>n</i>(Fe²⁺) in 25.00 cm³ = 5 × {a} = {n} mol": "25.00 cm³ 中 <i>n</i>(Fe²⁺) = 5 × {a} = {n} mol",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "<i>n</i>(Fe²⁺) in 100.0 cm³ = 4 × {a} = {n} mol": "100.0 cm³ 中 <i>n</i>(Fe²⁺) = 4 × {a} = {n} mol",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "<i>m</i>(Fe) = {n} × 55.85 = {m} g, so {p} mg per tablet": "<i>m</i>(Fe) = {n} × 55.85 = {m} g，即每片 {p} mg",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "mass of iron ÷ mass of tablets = {m} ÷ {M} × 100 = {pct} %": "鐵的質量 ÷ 藥片的質量 = {m} ÷ {M} × 100 = {pct} %",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "[Fe²⁺] = {n} ÷ 0.02500 dm³ = {c} mol dm⁻³": "[Fe²⁺] = {n} ÷ 0.02500 dm³ = {c} mol dm⁻³",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "{v} cm³": "{v} cm³",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "{n} of {m}": "{n} / {m}",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "{n} titres within 0.10 cm³: {list}": "{n} 個滴定體積相差在 0.10 cm³ 以內：{list}",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "{m} cm³": "{m} cm³",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "No two accurate titres are within 0.10 cm³ yet. Do another titration.": "仍未有兩次準確滴定的結果相差在 0.10 cm³ 以內。請再做一次滴定。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Do a rough titration first, then at least two careful ones.": "先做一次粗略滴定，再做至少兩次仔細的滴定。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "You need at least two concordant titres first.": "請先取得至少兩個相符的滴定體積。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Press “Show the calculation” when you have a mean titre.": "有了平均滴定體積後，按「顯示計算」。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Hidden until you ask for it.": "要求顯示後才會出現。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Hide the calculation": "隱藏計算",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Hide the accepted value": "隱藏公認值",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Find a mean titre first, then compare it.": "請先求出平均滴定體積，再作比較。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Supplier certificate: {a} mg of iron per tablet (the label says 65 mg). Your value {b} mg: percentage error {e} %, percentage uncertainty {u} %.": "供應商證書：每片含鐵 {a} mg（標籤註明 65 mg）。你的數值 {b} mg：百分誤差 {e} %，百分不確定度 {u} %。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Iron by mass: accepted {a} %, yours {b} %: percentage error {e} %, percentage uncertainty {u} %.": "鐵的質量百分率：公認值 {a} %，你的數值 {b} %：百分誤差 {e} %，百分不確定度 {u} %。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "The error is larger than the uncertainty, so a systematic error is likely: see the evaluation section.": "誤差大於不確定度，所以很可能有系統誤差：請參閱評估部分。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "The error is smaller than the uncertainty: your result agrees with the accepted value within the uncertainty of the measurements.": "誤差小於不確定度：你的結果在量度的不確定度範圍內與公認值吻合。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Prepared concentration {a} mol dm⁻³. Your value {b} mol dm⁻³: percentage error {e} %, percentage uncertainty {u} %.": "配製濃度 {a} mol dm⁻³。你的數值 {b} mol dm⁻³：百分誤差 {e} %，百分不確定度 {u} %。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Raw data: titration of {what} with 0.0100 mol dm⁻³ potassium manganate(VII)": "原始數據：用 0.0100 mol dm⁻³ 錳(VII)酸鉀滴定{what}",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "25.00 cm³ portions of the iron tablet solution": "25.00 cm³ 的鐵質藥片溶液",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "25.00 cm³ portions of the iron(II) solution": "25.00 cm³ 的鐵(II)溶液",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Initial reading / cm³": "起始讀數 / cm³",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Final reading / cm³": "最後讀數 / cm³",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Titre / cm³": "滴定體積 / cm³",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Used in the mean?": "用於計算平均值？",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "No titrations recorded yet.": "尚未記錄任何滴定。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "no: rough titre": "否：粗略滴定",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "yes: concordant": "是：相符",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "no: not concordant": "否：不相符",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "not yet known": "尚未知道",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "accurate titres": "準確的滴定體積",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "mean titre": "平均滴定體積",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Graph of the titre of each accurate titration, with a line at the mean of the concordant titres": "每次準確滴定的滴定體積圖，並以一條線標示相符滴定體積的平均值",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Accurate titration number": "準確滴定的編號",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "burette": "滴定管",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "white tile": "白瓷磚",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Quantity to find": "要求出的量",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Percentage of iron by mass in tablets": "藥片中鐵的質量百分率",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Concentration of the iron(II) solution": "鐵(II)溶液的濃度",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Mean titre / cm³": "平均滴定體積 / cm³",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Mass of the tablets / g": "藥片的質量 / g",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Burette reading uncertainty": "滴定管讀數的不確定度",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "±0.05 cm³ per reading (two readings: ±0.10 cm³)": "每個讀數 ±0.05 cm³（兩個讀數：±0.10 cm³）",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "±0.025 cm³ per reading (two readings: ±0.05 cm³)": "每個讀數 ±0.025 cm³（兩個讀數：±0.05 cm³）",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "25.00 cm³ pipette": "25.00 cm³ 移液管",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "±0.06 cm³": "±0.06 cm³",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "±0.03 cm³": "±0.03 cm³",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "100.0 cm³ volumetric flask": "100.0 cm³ 容量瓶",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "±0.2 cm³": "±0.2 cm³",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "±0.1 cm³": "±0.1 cm³",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Balance": "天平",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "±0.01 g": "±0.01 g",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "±0.001 g": "±0.001 g",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Load my results from the experiment": "載入我在實驗中的結果",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "No mean titre yet: finish some titrations in the experiment widget first.": "尚無平均滴定體積：請先在實驗工具中完成一些滴定。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Total percentage uncertainty": "總百分不確定度",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Largest contribution": "最大的貢獻",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "Bar chart of the percentage uncertainty from each measurement: the titre, the pipette, the volumetric flask and the balance, and their total.": "長條圖：顯示各項量度的百分不確定度，包括滴定體積、移液管、容量瓶和天平，以及它們的總和。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "titre (two burette readings)": "滴定體積（兩個滴定管讀數）",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "100.0 cm³ flask": "100.0 cm³ 容量瓶",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "balance (one reading)": "天平（一個讀數）",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "{p} %": "{p} %",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "{n}: {p} %": "{n}：{p} %",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "The uncertainty in the concentration of the manganate(VII) solution is left out. A percentage uncertainty is the absolute uncertainty ÷ the measured value × 100, and for a result found by multiplying and dividing these are added.": "錳(VII)酸根溶液濃度的不確定度沒有計算在內。百分不確定度是絕對不確定度 ÷ 量度值 × 100，而由乘除得出的結果，其百分不確定度要相加。",

    // widget string (assets/js/widgets-lab-redox-titration.js)
    "total": "總和",

  }
});
