/* lab-rates — zh-Hant translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('zh-Hant', 'lab-rates', {
  strings: {

    // page title (browser tab)
    "Lab 13 Investigating rates of reaction | IB Chem Lab": "實驗 13 探究反應速率 | IB Chem Lab",

    // Investigating rates of reaction > page header > p
    "Lab 13 · Reactivity 2.2": "實驗 13 · Reactivity 2.2",

    // Investigating rates of reaction > page header > h1
    "Investigating rates of reaction": "探究反應速率",

    // Investigating rates of reaction > page header > span
    "How can we measure how fast a reaction goes, and what do changes in the rate tell us about the collisions between particles?": "我們怎樣量度反應進行得多快？速率的變化又能告訴我們粒子之間的碰撞有甚麼特點？",

    // What you need to be able to do > h2
    "What you need to be able to do": "你要做得到的事",

    // What you need to be able to do > p
    "This lab practises the skills behind Reactivity 2.2.1 to 2.2.4. That part is SL and HL core. The parts marked Additional HL (orders from initial rates, and the Arrhenius plot, Reactivity 2.2.9 to 2.2.13) are hidden in “SL core only” mode. Tick each item when you can do it without help.": "這個實驗訓練 Reactivity 2.2.1 至 2.2.4 背後的技能，這部分屬於 SL 和 HL 核心內容。標示為 HL 附加內容的部分（由初速率求級數，以及阿瑞尼斯圖，Reactivity 2.2.9 至 2.2.13）在「只顯示 SL 核心」模式下會隱藏。每項技能在你不需協助也能做到時，就打勾。",

    // What you need to be able to do > checklist > span
    "Plan a rate investigation: name the independent, dependent and controlled variables, and give real safety precautions.": "策劃速率探究：說出自變量、應變量和控制變量，並寫出切實的安全措施。",

    // What you need to be able to do > checklist > span
    "Choose a property to follow (gas volume, mass lost, time for a cross to disappear) and say why it works for that reaction.": "選擇要追蹤的性質（氣體體積、損失的質量、十字消失所需的時間），並說明它為何適用於該反應。",

    // What you need to be able to do > checklist > span
    "Record readings in a table with headings, units and the uncertainty of each instrument.": "把讀數記錄在表格中，附上標題、單位和每件儀器的不確定度。",

    // What you need to be able to do > checklist > span
    "Plot volume (or mass lost) against time and draw a smooth curve of best fit.": "繪畫體積（或損失的質量）對時間的圖，並畫出平滑的最佳擬合曲線。",

    // What you need to be able to do > checklist > span
    "Find the rate at a given time, and the initial rate, from the gradient of a tangent, and give its unit.": "利用切線的斜率求出某一時刻的速率和初速率，並寫出其單位。",

    // What you need to be able to do > checklist > span
    "Compare runs that differ in concentration, temperature or surface area, and explain each result with collision theory.": "比較濃度、溫度或表面面積不同的各次實驗，並用碰撞理論解釋每項結果。",

    // What you need to be able to do > checklist > span
    "Work out percentage uncertainties and a percentage error, and say whether random error can explain a difference.": "計算百分不確定度和百分誤差，並說明隨機誤差能否解釋差異。",

    // What you need to be able to do > checklist > span
    "Identify random and systematic errors in a rate experiment, say which way each moves the result, and suggest improvements.": "找出速率實驗中的隨機誤差和系統誤差，說明各自使結果偏向哪一方，並提出改善方法。",

    // What you need to be able to do > checklist > Additional HL > span
    "Use initial rates from experiments that change one concentration at a time to find an order of reaction.": "利用每次只改變一種濃度的實驗所得的初速率，求出反應級數。",

    // What you need to be able to do > checklist > Additional HL > span
    "Plot ln(1/<i>t</i>) (or ln <i>k</i>) against 1/<i>T</i> and use the gradient, −<i>E</i><sub>a</sub>/<i>R</i>, to find the activation energy.": "繪畫 ln(1/<i>t</i>)（或 ln <i>k</i>）對 1/<i>T</i> 的圖，並利用斜率 −<i>E</i><sub>a</sub>/<i>R</i> 求出活化能。",

    // The chemistry behind it > data-toc attribute
    // The chemistry behind it > h2
    "The chemistry behind it": "背後的化學原理",

    // The chemistry behind it > p
    "The <dfn data-def=\"The change in concentration of a particular reactant or product per unit time.\">rate of reaction</dfn> is the change in concentration of a reactant or product per unit time. You rarely measure concentration directly. Instead you follow a property that changes as the reaction goes on, and use it as a measure of the rate. This lab uses three.": "<dfn data-def=\"某一反應物或產物的濃度在單位時間內的變化。\">反應速率 <span class=\"en-term\">(rate of reaction)</span></dfn>是某一反應物或產物的濃度在單位時間內的變化。你很少直接量度濃度，而是追蹤一種會隨反應進行而改變的性質，並以它來量度速率。這個實驗用了三種。",

    // The chemistry behind it > data-def attribute
    "The change in concentration of a particular reactant or product per unit time.": "某一反應物或產物的濃度在單位時間內的變化。",

    // The chemistry behind it > table > caption
    "Two reactions and what is measured": "兩個反應和所量度的量",

    // The chemistry behind it > table > th
    "Reaction": "反應",

    // The chemistry behind it > table > th
    "Property followed": "所追蹤的性質",

    // The chemistry behind it > table > th
    "Why it works": "為何可行",

    // The chemistry behind it > table > td
    "<span class=\"chem\">CaCO3(s) + 2HCl(aq) -&gt; CaCl2(aq) + H2O(l) + CO2(g)</span>": "<span class=\"chem\">CaCO3(s) + 2HCl(aq) -&gt; CaCl2(aq) + H2O(l) + CO2(g)</span>",

    // The chemistry behind it > table > td
    "volume of CO<sub>2</sub> in a gas syringe": "氣體注射器中 CO<sub>2</sub> 的體積",

    // The chemistry behind it > table > td
    "one gas is made, and it is not very soluble, so the volume grows as the reaction goes": "只生成一種氣體，而且不太易溶，所以體積隨反應進行而增加",

    // The chemistry behind it > table > td
    "(same reaction)": "（同一反應）",

    // The chemistry behind it > table > td
    "mass lost from an open flask on a balance": "置於天平上的開口燒瓶所損失的質量",

    // The chemistry behind it > table > td
    "CO<sub>2</sub> escapes, so the mass falls (a cotton wool plug stops acid spray escaping)": "CO<sub>2</sub> 逸出，所以質量下降（棉花塞可阻止酸霧濺出）",

    // The chemistry behind it > table > td
    "<span class=\"chem\">Na2S2O3(aq) + 2HCl(aq) -&gt; 2NaCl(aq) + S(s) + SO2(g) + H2O(l)</span>": "<span class=\"chem\">Na2S2O3(aq) + 2HCl(aq) -&gt; 2NaCl(aq) + S(s) + SO2(g) + H2O(l)</span>",

    // The chemistry behind it > table > td
    "time for a cross under the flask to disappear": "燒瓶下的十字消失所需的時間",

    // The chemistry behind it > table > td
    "fine sulfur makes the mixture cloudy; the same amount of sulfur hides the cross each time": "細小的硫粒令混合物變得混濁；每次都是同樣份量的硫把十字遮住",

    // The chemistry behind it > p
    "A rate from gas volume is in <span class=\"unit\">cm3 s-1</span> and from mass loss in <span class=\"unit\">g s-1</span>. These are proportional to the rate in <span class=\"unit\">mol dm-3 s-1</span>, so they are fine for comparing runs. In the clock reaction the same amount of reaction (the same cloudiness) has happened when the cross vanishes, so the average rate is proportional to 1/<i>t</i>. This is only a measure of the rate, not a rate in mol dm<sup>−3</sup> s<sup>−1</sup>.": "由氣體體積得出的速率，單位是 <span class=\"unit\">cm3 s-1</span>；由質量損失得出的速率，單位是 <span class=\"unit\">g s-1</span>。這些量都與以 <span class=\"unit\">mol dm-3 s-1</span> 表示的速率成正比，所以適合用來比較各次實驗。在時鐘反應中，十字消失時已發生了同樣份量的反應（同樣的混濁程度），所以平均速率與 1/<i>t</i> 成正比。這只是速率的一種量度，並不是以 mol dm<sup>−3</sup> s<sup>−1</sup> 表示的速率。",

    // The chemistry behind it > h3
    "Average rate, rate at an instant, initial rate": "平均速率、瞬時速率、初速率",

    // The chemistry behind it > li
    "The <b>average rate</b> over an interval is the change in the measured property divided by the time: the gradient of a chord joining two points on the curve.": "某段時間內的<b>平均速率</b>，是所量度性質的變化除以時間：即曲線上兩點之間弦線的斜率。",

    // The chemistry behind it > li
    "The <b>rate at time <i>t</i></b> is the gradient of the <dfn data-def=\"A straight line that touches a curve at one point and has the same direction as the curve there.\">tangent</dfn> to the curve at that time.": "<b>時間 <i>t</i> 的速率</b>，是曲線在該時刻的<dfn data-def=\"一條與曲線只接觸於一點，而且在該點與曲線方向相同的直線。\">切線 <span class=\"en-term\">(tangent)</span></dfn>的斜率。",

    // The chemistry behind it > data-def attribute
    "A straight line that touches a curve at one point and has the same direction as the curve there.": "一條與曲線只接觸於一點，而且在該點與曲線方向相同的直線。",

    // The chemistry behind it > li
    "The <b>initial rate</b> is the gradient of the tangent at <i>t</i> = 0, when every concentration is known exactly. It is what you use to compare experiments.": "<b>初速率</b>是 <i>t</i> = 0 時切線的斜率，這時所有濃度都是準確已知的。比較各次實驗時，用的就是初速率。",

    // The chemistry behind it > h3
    "Collision theory in this lab": "本實驗中的碰撞理論",

    // The chemistry behind it > p
    "Particles react when they collide with enough energy (at least the <dfn data-def=\"The minimum energy that colliding particles must have for the collision to lead to a reaction.\">activation energy</dfn>, <i>E</i><sub>a</sub>) and with a suitable orientation. Each factor you change affects either how often particles collide or what fraction of the collisions are successful.": "粒子要在碰撞時帶有足夠的能量（至少等於<dfn data-def=\"碰撞的粒子要使碰撞導致反應所需的最低能量。\">活化能 <span class=\"en-term\">(activation energy)</span></dfn>，<i>E</i><sub>a</sub>），而且取向適當，才會發生反應。你改變的每個因素，不是影響粒子碰撞的頻密程度，就是影響有效碰撞所佔的分數。",

    // The chemistry behind it > data-def attribute
    "The minimum energy that colliding particles must have for the collision to lead to a reaction.": "碰撞的粒子要使碰撞導致反應所需的最低能量。",

    // The chemistry behind it > table > caption
    "Factors, collision theory and what you will see": "各因素、碰撞理論和你會看到的結果",

    // The chemistry behind it > table > th
    "You change": "你改變的因素",

    // The chemistry behind it > table > th
    "Effect on the particles": "對粒子的影響",

    // The chemistry behind it > table > th
    "In the graph": "在圖中的表現",

    // The chemistry behind it > table > th
    "Concentration of HCl": "HCl 的濃度",

    // The chemistry behind it > table > td
    "More H<sup>+</sup> ions in each cm<sup>3</sup>, so more frequent collisions with the surface of the solid. The fraction of collisions with energy of at least <i>E</i><sub>a</sub> is unchanged.": "每 cm<sup>3</sup> 中有較多 H<sup>+</sup> 離子，所以與固體表面的碰撞較頻密。能量至少等於 <i>E</i><sub>a</sub> 的碰撞所佔的分數不變。",

    // The chemistry behind it > table > td
    "Steeper at the start. Same final volume (CaCO<sub>3</sub> is limiting).": "開始時較陡。最終體積相同（CaCO<sub>3</sub> 是限量反應物）。",

    // The chemistry behind it > table > th
    "Surface area of CaCO<sub>3</sub>": "CaCO<sub>3</sub> 的表面面積",

    // The chemistry behind it > table > td
    "More CaCO<sub>3</sub> particles exposed to the acid, so more collisions per second. Same fraction successful.": "有較多 CaCO<sub>3</sub> 粒子接觸酸，所以每秒的碰撞較多。有效碰撞所佔的分數相同。",

    // The chemistry behind it > table > td
    "Much steeper at the start. Same final volume.": "開始時陡得多。最終體積相同。",

    // The chemistry behind it > table > th
    "Temperature": "溫度",

    // The chemistry behind it > table > td
    "Particles move faster, so collisions are a little more frequent. The main effect is that a much larger fraction of collisions have energy of at least <i>E</i><sub>a</sub>.": "粒子移動得較快，所以碰撞稍為頻密一些。主要的影響是：能量至少等於 <i>E</i><sub>a</sub> 的碰撞所佔的分數大幅增加。",

    // The chemistry behind it > table > td
    "Steeper at the start. Same final volume.": "開始時較陡。最終體積相同。",

    // The chemistry behind it > p
    "The full story is on the topic page: <a href=\"../topics/r2-2.html#rate\">rate and tangents</a>, <a href=\"../topics/r2-2.html#collisions\">collision theory</a>, <a href=\"../topics/r2-2.html#factors\">factors that change the rate</a> and <a href=\"../topics/r2-2.html#maxwell-boltzmann\">activation energy and the Maxwell–Boltzmann distribution</a>.": "完整的說明在課題頁：<a href=\"../topics/r2-2.html#rate\">速率與切線</a>、<a href=\"../topics/r2-2.html#collisions\">碰撞理論</a>、<a href=\"../topics/r2-2.html#factors\">影響速率的因素</a>，以及<a href=\"../topics/r2-2.html#maxwell-boltzmann\">活化能與麥克斯韋–玻爾茲曼分佈</a>。",

    // The chemistry behind it > Additional HL > h3
    "Additional HL: rate equations and the Arrhenius equation": "HL 附加內容：速率方程式和阿瑞尼斯方程",

    // The chemistry behind it > Additional HL > p
    "The <dfn data-def=\"The exponent to which the concentration of a reactant is raised in the rate equation.\">order</dfn> with respect to a reactant is found from experiments, not from the balanced equation. In the initial-rates method you change one starting concentration at a time and compare the initial rates. If doubling a concentration doubles the rate, the order is 1. If it multiplies the rate by 4, the order is 2. If it does nothing, the order is 0.": "某反應物的<dfn data-def=\"在速率方程式中，該反應物的濃度所取的指數。\">級數 <span class=\"en-term\">(order)</span></dfn>是由實驗求得的，並非由配平的方程式得出。在初速率法中，你每次改變一種起始濃度，然後比較初速率。如果濃度加倍使速率加倍，級數是 1。如果速率變為 4 倍，級數是 2。如果速率不受影響，級數是 0。",

    // The chemistry behind it > Additional HL > data-def attribute
    "The exponent to which the concentration of a reactant is raised in the rate equation.": "在速率方程式中，該反應物的濃度所取的指數。",

    // The chemistry behind it > Additional HL > p
    "The rate constant <i>k</i> depends on temperature. The Arrhenius equation, <i>k</i> = <i>A</i>e<sup>−<i>E</i><sub>a</sub>/<i>RT</i></sup>, has a straight-line form that you plot.": "速率常數 <i>k</i> 取決於溫度。阿瑞尼斯方程 <i>k</i> = <i>A</i>e<sup>−<i>E</i><sub>a</sub>/<i>RT</i></sup> 有一個可用作繪圖的直線形式。",

    // The chemistry behind it > equation > Additional HL > maths line
    "ln <i>k</i> = −<span class=\"frac\"><span><i>E</i><sub>a</sub></span><span><i>R</i></span></span> × <span class=\"frac\"><span>1</span><span><i>T</i></span></span> + ln <i>A</i>": "ln <i>k</i> = −<span class=\"frac\"><span><i>E</i><sub>a</sub></span><span><i>R</i></span></span> × <span class=\"frac\"><span>1</span><span><i>T</i></span></span> + ln <i>A</i>",

    // The chemistry behind it > equation > Additional HL > dt
    "gradient": "斜率",

    // The chemistry behind it > equation > Additional HL > dd
    "−<i>E</i><sub>a</sub>/<i>R</i> <span class=\"unit\">K</span> (a graph of ln <i>k</i> against 1/<i>T</i>)": "−<i>E</i><sub>a</sub>/<i>R</i> <span class=\"unit\">K</span>（ln <i>k</i> 對 1/<i>T</i> 的圖）",

    // The chemistry behind it > equation > Additional HL > dd
    "gas constant, 8.31 <span class=\"unit\">J K-1 mol-1</span>": "氣體常數，8.31 <span class=\"unit\">J K-1 mol-1</span>",

    // The chemistry behind it > equation > Additional HL > dd
    "temperature <span class=\"unit\">K</span>": "溫度 <span class=\"unit\">K</span>",

    // The chemistry behind it > data booklet note > Additional HL > p
    "The data booklet gives the Arrhenius equation and its logarithmic (straight-line) form, and the gas constant <i>R</i> = 8.31 <span class=\"unit\">J K-1 mol-1</span>. Check your own copy. You need to know how to use them, not to memorize them.": "數據手冊載有阿瑞尼斯方程及其對數（直線）形式，以及氣體常數 <i>R</i> = 8.31 <span class=\"unit\">J K-1 mol-1</span>。請核對你自己的那一份。你需要懂得使用它們，而不必背誦。",

    // The chemistry behind it > Additional HL > p
    "In the clock reaction the same amount of reaction happens in the time <i>t</i>, so the rate constant is proportional to 1/<i>t</i>. A graph of ln(1/<i>t</i>) against 1/<i>T</i> therefore has the same gradient, −<i>E</i><sub>a</sub>/<i>R</i>, as a graph of ln <i>k</i>. See <a href=\"../topics/r2-2h.html#rate-equations\">rate equations</a>, <a href=\"../topics/r2-2h.html#orders\">orders</a> and <a href=\"../topics/r2-2h.html#arrhenius\">the Arrhenius equation</a>.": "在時鐘反應中，時間 <i>t</i> 內發生的反應份量相同，所以速率常數與 1/<i>t</i> 成正比。因此 ln(1/<i>t</i>) 對 1/<i>T</i> 的圖，其斜率 −<i>E</i><sub>a</sub>/<i>R</i> 與 ln <i>k</i> 的圖相同。參閱<a href=\"../topics/r2-2h.html#rate-equations\">速率方程式</a>、<a href=\"../topics/r2-2h.html#orders\">級數</a>和<a href=\"../topics/r2-2h.html#arrhenius\">阿瑞尼斯方程</a>。",

    // Aim, variables and safety > data-toc attribute
    // Aim, variables and safety > h2
    "Aim, variables and safety": "目的、變量和安全",

    // Aim, variables and safety > p
    "<strong>Aim:</strong> to measure how the rate of a reaction depends on the concentration of a reactant, the temperature and the surface area of a solid, and to explain the results with collision theory. These are typical school practicals; your teacher may use a different set.": "<strong>目的：</strong>量度反應速率如何取決於反應物的濃度、溫度和固體的表面面積，並用碰撞理論解釋結果。這些都是常見的學校實驗；你的老師可能會採用另一組實驗。",

    // Aim, variables and safety > table > caption
    "Variables: marble chips and hydrochloric acid": "變量：大理石碎塊與氫氯酸",

    // Aim, variables and safety > table > th
    "Type": "類型",

    // Aim, variables and safety > table > th
    "Variable": "變量",

    // Aim, variables and safety > table > th
    "How it is measured or kept the same": "量度或保持不變的方法",

    // Aim, variables and safety > table > th
    "Independent": "自變量",

    // Aim, variables and safety > table > td
    "one of: [HCl], temperature, form of CaCO<sub>3</sub>": "下列其中一項：[HCl]、溫度、CaCO<sub>3</sub> 的形態",

    // Aim, variables and safety > table > td
    "change one at a time: 0.50 to 2.00 <span class=\"unit\">mol dm-3</span>; 20 to 50 °C; large chips, small chips, powder": "每次只改變一項：0.50 至 2.00 <span class=\"unit\">mol dm-3</span>；20 至 50 °C；大塊碎塊、小塊碎塊、粉末",

    // Aim, variables and safety > table > th
    "Dependent": "應變量",

    // Aim, variables and safety > table > td
    "volume of CO<sub>2</sub> (or mass lost) against time": "CO<sub>2</sub> 的體積（或損失的質量）對時間",

    // Aim, variables and safety > table > td
    "gas syringe (±0.5 <span class=\"unit\">cm3</span>) or balance (±0.01 g), and a stopwatch": "氣體注射器（±0.5 <span class=\"unit\">cm3</span>）或天平（±0.01 g），以及秒錶",

    // Aim, variables and safety > table > th
    "Controlled": "控制變量",

    // Aim, variables and safety > table > td
    "mass of CaCO<sub>3</sub>": "CaCO<sub>3</sub> 的質量",

    // Aim, variables and safety > table > td
    "0.250 g each time, on the same balance": "每次 0.250 g，使用同一部天平",

    // Aim, variables and safety > table > td
    "volume of acid": "酸的體積",

    // Aim, variables and safety > table > td
    "50.0 <span class=\"unit\">cm3</span> in a measuring cylinder; acid is in excess, so the final volume is the same": "用量筒量取 50.0 <span class=\"unit\">cm3</span>；酸過量，所以最終體積相同",

    // Aim, variables and safety > table > td
    "the other two factors": "其餘兩個因素",

    // Aim, variables and safety > table > td
    "for example, when changing [HCl], keep 20 °C and the same chips": "例如改變 [HCl] 時，保持 20 °C 和使用相同的碎塊",

    // Aim, variables and safety > table > td
    "same apparatus and same observer": "相同的儀器和同一位觀察者",

    // Aim, variables and safety > table > td
    "same flask, syringe and bung; the same person reads and times": "相同的燒瓶、注射器和塞子；由同一個人讀數和計時",

    // Aim, variables and safety > table > caption
    "Variables: sodium thiosulfate and hydrochloric acid": "變量：硫代硫酸鈉與氫氯酸",

    // Aim, variables and safety > table > td
    "volume (so concentration) of thiosulfate, or temperature": "硫代硫酸鈉的體積（即濃度），或溫度",

    // Aim, variables and safety > table > td
    "10 to 50 <span class=\"unit\">cm3</span> of 0.100 <span class=\"unit\">mol dm-3</span> Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub>, made up to 50.0 <span class=\"unit\">cm3</span> with water; 20 to 50 °C": "10 至 50 <span class=\"unit\">cm3</span> 的 0.100 <span class=\"unit\">mol dm-3</span> Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub>，加水稀釋至 50.0 <span class=\"unit\">cm3</span>；20 至 50 °C",

    // Aim, variables and safety > table > td
    "time, <i>t</i>, for the cross to disappear": "十字消失所需的時間 <i>t</i>",

    // Aim, variables and safety > table > td
    "stopwatch; the rate is judged from 1/<i>t</i>": "秒錶；速率由 1/<i>t</i> 判斷",

    // Aim, variables and safety > table > td
    "total volume, and the acid added": "總體積，以及加入的酸",

    // Aim, variables and safety > table > td
    "always 50.0 <span class=\"unit\">cm3</span> of solution and 5.0 <span class=\"unit\">cm3</span> of 1.0 <span class=\"unit\">mol dm-3</span> HCl": "溶液一律是 50.0 <span class=\"unit\">cm3</span>，並加入 5.0 <span class=\"unit\">cm3</span> 1.0 <span class=\"unit\">mol dm-3</span> HCl",

    // Aim, variables and safety > table > td
    "the cross, the flask and the observer": "十字、燒瓶和觀察者",

    // Aim, variables and safety > table > td
    "same paper, same flask, same person, same lighting, looking from directly above": "相同的紙、相同的燒瓶、同一個人、相同的光線，並且由正上方觀察",

    // Aim, variables and safety > h3
    "Equipment": "器材",

    // Aim, variables and safety > li
    "Conical flask (100 or 250 <span class=\"unit\">cm3</span>), one-hole bung and 100 <span class=\"unit\">cm3</span> gas syringe (or a balance reading to 0.01 g and cotton wool), and a balance reading to 0.001 g to weigh the CaCO<sub>3</sub>": "錐形瓶（100 或 250 <span class=\"unit\">cm3</span>）、單孔塞和 100 <span class=\"unit\">cm3</span> 氣體注射器（或讀數準確至 0.01 g 的天平和棉花），以及讀數準確至 0.001 g、用來稱量 CaCO<sub>3</sub> 的天平",

    // Aim, variables and safety > li
    "Marble chips (large and small) and powdered CaCO<sub>3</sub>; hydrochloric acid, 0.50 to 2.00 <span class=\"unit\">mol dm-3</span>": "大理石碎塊（大塊和小塊）和粉末狀 CaCO<sub>3</sub>；氫氯酸，0.50 至 2.00 <span class=\"unit\">mol dm-3</span>",

    // Aim, variables and safety > li
    "0.100 <span class=\"unit\">mol dm-3</span> sodium thiosulfate solution, 1.0 <span class=\"unit\">mol dm-3</span> hydrochloric acid, paper with a black cross": "0.100 <span class=\"unit\">mol dm-3</span> 硫代硫酸鈉溶液、1.0 <span class=\"unit\">mol dm-3</span> 氫氯酸、畫有黑色十字的紙",

    // Aim, variables and safety > li
    "Measuring cylinders, water bath, thermometer (±0.5 °C) or temperature probe, stopwatch": "量筒、水浴、溫度計（±0.5 °C）或溫度探頭、秒錶",

    // Aim, variables and safety > p
    "Wear eye protection. Hydrochloric acid at 1 to 2 <span class=\"unit\">mol dm-3</span> irritates the skin and eyes: wipe up spills at once and rinse splashes with plenty of water. The reaction of thiosulfate with acid gives off sulfur dioxide, a toxic gas that can trigger asthma. Use only the small volumes in the method, work in a well-ventilated room or fume cupboard, keep your face away from the flask, and put the finished mixtures in the waste container your teacher gives you (the sulfur does not dissolve and can block a sink). Fit the bung quickly and keep the gas syringe plunger moving freely; a stuck plunger can pop the bung out or crack the glass. Warm water baths (up to 50 °C here) can scald, so hold flasks with a cloth or tongs, and never heat the acid directly in a flame.": "要戴上護目鏡。1 至 2 <span class=\"unit\">mol dm-3</span> 的氫氯酸會刺激皮膚和眼睛：濺出時要立即抹乾，濺到身上時用大量清水沖洗。硫代硫酸鹽與酸反應會放出二氧化硫，這是有毒氣體，可能誘發氣喘。只使用方法中列明的少量用量，在通風良好的房間或煙櫥內進行，臉要遠離燒瓶，並把用完的混合物倒進老師給你的廢液容器（硫不溶解，會堵塞水槽）。要迅速塞好塞子，並確保氣體注射器的活塞活動自如；活塞卡住可能把塞子彈出，或使玻璃破裂。溫水浴（這裏最高 50 °C）可能燙傷，所以要用布或鉗夾住燒瓶，並且絕不可把酸直接放在火焰上加熱。",

    // Method > h2
    // widget string (assets/js/widgets-lab-rates.js)
    "Method": "方法",

    // Method > h3
    "A. Gas syringe: marble chips and hydrochloric acid": "A. 氣體注射器：大理石碎塊與氫氯酸",

    // Method > li
    "Set up the flask, bung and gas syringe. Check for leaks: seal the flask, push the plunger in a little and release it. It should spring back. <em>Why:</em> gas that leaks is never measured.": "裝好燒瓶、塞子和氣體注射器。檢查有沒有漏氣：封住燒瓶，把活塞稍為推入，然後放手，它應該彈回來。<em>原因：</em>漏出的氣體不會被量度到。",

    // Method > li
    "Weigh 0.250 g of CaCO<sub>3</sub> on a balance that reads to 0.001 g. <em>Why:</em> the same mass gives the same total volume of gas, so differences are due to the rate.": "在讀數準確至 0.001 g 的天平上稱出 0.250 g CaCO<sub>3</sub>。<em>原因：</em>質量相同，氣體的總體積便相同，所以差異是由速率造成的。",

    // Method > li
    "Measure 50.0 <span class=\"unit\">cm3</span> of hydrochloric acid into the flask. For the temperature runs, warm the acid in a water bath and check it with a thermometer before you start. <em>Why:</em> the starting temperature must be known and steady.": "把 50.0 <span class=\"unit\">cm3</span> 氫氯酸量入燒瓶。進行溫度實驗時，先在水浴中把酸加熱，並在開始前用溫度計核對溫度。<em>原因：</em>起始溫度必須已知而且穩定。",

    // Method > li
    "Add the CaCO<sub>3</sub>, fit the bung at once and start the stopwatch. <em>Why:</em> the reaction starts on contact, so every second spent fitting the bung is gas not measured.": "加入 CaCO<sub>3</sub>，立即塞好塞子並開始計時。<em>原因：</em>反應一接觸就開始，所以花在塞塞子上的每一秒，都是沒有量度到的氣體。",

    // Method > li
    "Read the syringe every 10 s (every 5 s or less for powder) until the volume stops rising. <em>Why:</em> the curve must have enough points to show its shape and where it flattens.": "每 10 s 讀一次注射器（粉末則每 5 s 或更短時間讀一次），直至體積不再上升。<em>原因：</em>曲線需要足夠的點，才能顯示它的形狀和在哪裏趨於平坦。",

    // Method > li
    "Repeat, changing one thing: the acid concentration (0.50, 1.00, 1.50, 2.00 <span class=\"unit\">mol dm-3</span>), the temperature, or the form of CaCO<sub>3</sub>.": "重複實驗，每次只改變一項：酸的濃度（0.50、1.00、1.50、2.00 <span class=\"unit\">mol dm-3</span>）、溫度，或 CaCO<sub>3</sub> 的形態。",

    // Method > h3
    "B. Balance: mass lost": "B. 天平：損失的質量",

    // Method > li
    "Place the flask with the acid on the balance with a loose cotton wool plug in the neck. Add the CaCO<sub>3</sub> and plug the flask. <em>Why:</em> cotton wool lets CO<sub>2</sub> out but keeps acid spray in.": "把盛着酸的燒瓶放在天平上，瓶頸鬆鬆地塞一團棉花。加入 CaCO<sub>3</sub>，然後塞上燒瓶。<em>原因：</em>棉花讓 CO<sub>2</sub> 逸出，但阻止酸霧濺出。",

    // Method > li
    "Press the balance to zero (or note the reading), start the stopwatch and record the mass at fixed intervals. The mass lost is the first reading minus the later ones.": "把天平歸零（或記下讀數），開始計時，並每隔固定時間記錄質量。損失的質量就是第一個讀數減去其後的讀數。",

    // Method > h3
    "C. Disappearing cross: sodium thiosulfate and hydrochloric acid": "C. 消失十字：硫代硫酸鈉與氫氯酸",

    // Method > li
    "Put the flask on the paper cross. Measure <i>V</i> <span class=\"unit\">cm3</span> of 0.100 <span class=\"unit\">mol dm-3</span> sodium thiosulfate into it and add water to make 50.0 <span class=\"unit\">cm3</span>. <em>Why:</em> the total volume is fixed, so the volume of thiosulfate stands for its concentration.": "把燒瓶放在畫有十字的紙上。量取 <i>V</i> <span class=\"unit\">cm3</span> 的 0.100 <span class=\"unit\">mol dm-3</span> 硫代硫酸鈉倒入瓶中，再加水至 50.0 <span class=\"unit\">cm3</span>。<em>原因：</em>總體積固定，所以硫代硫酸鈉的體積就代表它的濃度。",

    // Method > li
    "For temperature runs, bring the flask to the chosen temperature in a water bath and record it.": "進行溫度實驗時，把燒瓶放在水浴中至所選的溫度，並記錄該溫度。",

    // Method > li
    "Add 5.0 <span class=\"unit\">cm3</span> of 1.0 <span class=\"unit\">mol dm-3</span> hydrochloric acid, swirl once and start the stopwatch together.": "加入 5.0 <span class=\"unit\">cm3</span> 1.0 <span class=\"unit\">mol dm-3</span> 氫氯酸，搖動一次，並同時開始計時。",

    // Method > li
    "Look straight down through the mixture. Stop the stopwatch when the cross can no longer be seen. <em>Why:</em> by then the same amount of sulfur has formed each time, so 1/<i>t</i> is a measure of the rate.": "從正上方向下望穿混合物。當再也看不見十字時，就按停秒錶。<em>原因：</em>到了這一刻，每次生成的硫份量相同，所以 1/<i>t</i> 是速率的一種量度。",

    // Method > li
    "Repeat each condition, and take a mean of the times that agree.": "每個條件重複進行，並取互相吻合的時間的平均值。",

    // Run the experiment > data-toc attribute
    // Run the experiment > h2
    "Run the experiment": "進行實驗",

    // Run the experiment > p
    "Choose the conditions, then press Start. The stopwatch runs faster than real time. Readings go into the table and the graph. Every new run gives slightly different data, just as in a real lab: the model has a different small random error and some systematic effects each time.": "選擇條件，然後按「開始」。秒錶走得比實際時間快。讀數會記進表格和圖中。每次新的實驗得出的數據都稍有不同，就像真正的實驗室一樣：模型每次都有不同的小隨機誤差和一些系統效應。",

    // Run the experiment > widget > data-title attribute
    "Marble chips and hydrochloric acid": "大理石碎塊與氫氯酸",

    // Run the experiment > widget > figcaption
    "Choose a method, the acid concentration, the temperature and the form of CaCO₃, then Start. Use “Show best-fit curve” and “Show tangent”, and move the slider: the gradient is worked out from the triangle on the graph. “Log the initial rate” stores the tangent at 0 s, and the lower graph plots the logged runs. The model hides its true initial rate until you press the reveal button. In the model the gas is read at room temperature, and some of it is lost before the bung is on and some stays dissolved, as in a real syringe.": "選擇方法、酸的濃度、溫度和 CaCO₃ 的形態，然後按「開始」。可使用「顯示最佳擬合曲線」和「顯示切線」，並移動滑桿：斜率由圖上的三角形算出。「記錄初速率」會儲存 0 s 的切線，下方的圖則繪出已記錄的各次實驗。在你按下顯示按鈕之前，模型不會顯示它真正的初速率。在模型中，氣體在室溫下讀取，有一部分在塞好塞子之前已經損失，另有一部分溶解了，就像真正的注射器一樣。",

    // Run the experiment > h3
    "Runs to try": "可嘗試的實驗",

    // Run the experiment > li
    "1.00 <span class=\"unit\">mol dm-3</span>, 20 °C, large chips, gas syringe. Draw the best-fit curve and a tangent at 0 s and at 100 s. Why are the two gradients different?": "1.00 <span class=\"unit\">mol dm-3</span>、20 °C、大塊碎塊、氣體注射器。畫出最佳擬合曲線，以及 0 s 和 100 s 的切線。為甚麼兩條切線的斜率不同？",

    // Run the experiment > li
    "Repeat at 0.50, 1.50 and 2.00 <span class=\"unit\">mol dm-3</span>, logging each initial rate. Compare the final volumes, then compare the initial rates with the concentrations. How many times faster is 2.00 than 0.50?": "在 0.50、1.50 和 2.00 <span class=\"unit\">mol dm-3</span> 重複實驗，並記錄每個初速率。比較最終體積，然後比較初速率與濃度。2.00 比 0.50 快多少倍？",

    // Run the experiment > li
    "Change to small chips, then powder (use a shorter reading interval). What happens to the shape of the curve and to the final volume?": "改用小塊碎塊，然後改用粉末（讀數間隔要縮短）。曲線的形狀和最終體積有甚麼變化？",

    // Run the experiment > li
    "Change the temperature to 30, 40 and 50 °C. Does a rise of 10 °C always change the rate by the same factor?": "把溫度改為 30、40 和 50 °C。溫度每上升 10 °C，速率是否總是改變同一倍數？",

    // Run the experiment > li
    "Switch to the balance. How many different values does the mass lost take? Why is the gradient less certain than with the syringe?": "改用天平。損失的質量有多少個不同的數值？為甚麼斜率比用注射器時更不確定？",

    // Run the experiment > widget > data-title attribute
    "Sodium thiosulfate and hydrochloric acid: disappearing cross": "硫代硫酸鈉與氫氯酸：消失十字",

    // Run the experiment > widget > figcaption
    "Choose the volume of thiosulfate and the temperature, then add the acid. When the cross vanishes the time goes into the table. Plot 1/<i>t</i> against concentration for one temperature and add the line of best fit. Each new batch has a slightly different set of hidden constants. The model judges the end point with about 4 % random scatter and lets the mixture cool a little during the run.": "選擇硫代硫酸鈉的體積和溫度，然後加入酸。十字消失時，時間會記進表格。繪畫某一溫度下 1/<i>t</i> 對濃度的圖，並加上最佳擬合線。每一批實驗的隱藏常數都稍有不同。模型判斷終點時帶有約 4 % 的隨機散布，並且讓混合物在實驗期間稍為冷卻。",

    // Run the experiment > key idea > p
    "Rate and time are inverse: a faster reaction takes a shorter time. In a clock experiment plot 1/<i>t</i> (or compare ratios of 1/<i>t</i>), not <i>t</i>. A straight line through the origin for 1/<i>t</i> against concentration shows the rate is proportional to the concentration.": "速率和時間成反比：反應愈快，所需時間愈短。在時鐘實驗中，要繪畫 1/<i>t</i>（或比較 1/<i>t</i> 的比值），而不是 <i>t</i>。1/<i>t</i> 對濃度的圖若是通過原點的直線，就表示速率與濃度成正比。",

    // Run the experiment > Additional HL > h3
    "Additional HL: a temperature series": "HL 附加內容：溫度系列",

    // Run the experiment > widget > Additional HL > data-title attribute
    "Arrhenius plot from the clock reaction": "由時鐘反應繪畫阿瑞尼斯圖",

    // Run the experiment > widget > Additional HL > figcaption
    "Each run gives a time at a different temperature. The table converts it to 1/<i>T</i> and ln(1/<i>t</i>). Add the line of best fit, then calculate <i>E</i><sub>a</sub> = −gradient × <i>R</i> before you compare with the model. Try the narrow temperature range: why is the result less reliable?": "每次實驗都得出不同溫度下的一個時間。表格把它換算為 1/<i>T</i> 和 ln(1/<i>t</i>)。加上最佳擬合線，然後在與模型比較之前，先計算 <i>E</i><sub>a</sub> = −斜率 × <i>R</i>。試試較窄的溫度範圍：為甚麼結果較不可靠？",

    // Processing the data > data-toc attribute
    // Processing the data > h2
    "Processing the data": "處理數據",

    // Processing the data > p
    "On a volume–time graph the curve is steepest at the start and becomes flat when the limiting reactant (here CaCO<sub>3</sub>) is used up. Draw a smooth curve through the points, not a join-the-dots line. To find a rate at one time, draw a tangent, make it long, pick two points <em>on the line</em> that are far apart, and divide the change in <i>y</i> by the change in <i>x</i>.": "在體積對時間的圖上，曲線一開始最陡，到限量反應物（這裏是 CaCO<sub>3</sub>）用盡時就變得平坦。要通過各點畫一條平滑的曲線，而不是逐點連線。要求某一時刻的速率，就畫一條切線，把它畫得長一些，在<em>線上</em>選兩個相距很遠的點，然後把 <i>y</i> 的變化除以 <i>x</i> 的變化。",

    // Processing the data > table > caption
    "CO<sub>2</sub> from 0.250 g of large marble chips and 50.0 cm<sup>3</sup> of 1.00 mol dm<sup>−3</sup> HCl at 20 °C (syringe ±0.5 cm<sup>3</sup>)": "在 20 °C 下，0.250 g 大塊大理石碎塊與 50.0 cm<sup>3</sup> 1.00 mol dm<sup>−3</sup> HCl 所生成的 CO<sub>2</sub>（注射器 ±0.5 cm<sup>3</sup>）",

    // Processing the data > table > th
    // widget string (assets/js/widgets-lab-rates.js)
    "Time / s": "時間 / s",

    // Processing the data > table > th
    "Volume / cm<sup>3</sup>": "體積 / cm<sup>3</sup>",

    // Processing the data > worked example > h3
    "Rate at 60 s from a tangent": "由切線求 60 s 的速率",

    // Processing the data > worked example > p
    "Use the table above. A smooth curve is drawn through the points. The tangent to the curve at 60 s passes through (20 s, 13 <span class=\"unit\">cm3</span>) and (100 s, 44 <span class=\"unit\">cm3</span>). (a) Find the rate of formation of CO<sub>2</sub> at 60 s in <span class=\"unit\">cm3 s-1</span>. (b) Compare it with the average rate over the first 60 s. (c) Express (a) as a rate of loss of HCl in <span class=\"unit\">mol dm-3 s-1</span>, using 24.0 <span class=\"unit\">dm3 mol-1</span> for the molar volume of a gas at room temperature (a textbook value).": "使用上表。通過各點畫出一條平滑的曲線。曲線在 60 s 的切線通過 (20 s, 13 <span class=\"unit\">cm3</span>) 和 (100 s, 44 <span class=\"unit\">cm3</span>)。(a) 求 60 s 時 CO<sub>2</sub> 的生成速率，單位為 <span class=\"unit\">cm3 s-1</span>。(b) 把它與首 60 s 的平均速率比較。(c) 把 (a) 的結果表示為 HCl 的消耗速率，單位為 <span class=\"unit\">mol dm-3 s-1</span>，並使用 24.0 <span class=\"unit\">dm3 mol-1</span> 作為室溫下氣體的摩爾體積（課本數值）。",

    // Processing the data > worked example > data-title attribute
    "Take the gradient of the tangent": "求切線的斜率",

    // Processing the data > worked example > p
    "The rate at an instant is the gradient of the tangent there. Use two points far apart on the tangent, not two data points.": "某一時刻的速率，就是該處切線的斜率。要使用切線上相距很遠的兩點，而不是兩個數據點。",

    // Processing the data > worked example > maths line
    "gradient = Δ<i>V</i> ÷ Δ<i>t</i> = (44 − 13) ÷ (100 − 20) = 31 ÷ 80 = 0.3875 <span class=\"unit\">cm3 s-1</span>": "斜率 = Δ<i>V</i> ÷ Δ<i>t</i> = (44 − 13) ÷ (100 − 20) = 31 ÷ 80 = 0.3875 <span class=\"unit\">cm3 s-1</span>",

    // Processing the data > worked example > data-title attribute
    "Round to the data": "按數據的精確度修約",

    // Processing the data > worked example > p
    "The points are read from a graph to about 2 significant figures.": "這些點是從圖上讀取的，大約準確至 2 位有效數字。",

    // Processing the data > worked example > maths line
    "rate at 60 s = <b>0.39 <span class=\"unit\">cm3 s-1</span></b>": "60 s 時的速率 = <b>0.39 <span class=\"unit\">cm3 s-1</span></b>",

    // Processing the data > worked example > data-title attribute
    "Find the average rate for 0 to 60 s": "求 0 至 60 s 的平均速率",

    // Processing the data > worked example > p
    "The average rate is the gradient of the chord from the start to 60 s.": "平均速率就是從開始到 60 s 的弦線的斜率。",

    // Processing the data > worked example > maths line
    "average rate = (29 − 0) ÷ (60 − 0) = 0.483 → <b>0.48 <span class=\"unit\">cm3 s-1</span></b>": "平均速率 = (29 − 0) ÷ (60 − 0) = 0.483 → <b>0.48 <span class=\"unit\">cm3 s-1</span></b>",

    // Processing the data > worked example > p
    "The average over the first minute is higher than the rate at 60 s, because the rate keeps falling as acid and CaCO<sub>3</sub> are used up and the surface of the chips shrinks.": "首一分鐘的平均速率比 60 s 時的速率高，因為隨着酸和 CaCO<sub>3</sub> 被消耗，而且碎塊的表面縮小，速率不斷下降。",

    // Processing the data > worked example > data-title attribute
    "Change cm³ of gas into moles of HCl": "把 cm³ 氣體換算為 HCl 的摩爾數",

    // Processing the data > worked example > p
    "The equation gives 1 mol of CO<sub>2</sub> for every 2 mol of HCl, so HCl is used twice as fast as CO<sub>2</sub> is made.": "方程式顯示每消耗 2 mol HCl 便生成 1 mol CO<sub>2</sub>，所以 HCl 的消耗速度是 CO<sub>2</sub> 生成速度的兩倍。",

    // Processing the data > worked example > maths line
    "<i>n</i>(CO<sub>2</sub>) per second = 0.3875 × 10<sup>−3</sup> <span class=\"unit\">dm3 s-1</span> ÷ 24.0 <span class=\"unit\">dm3 mol-1</span> = 1.615 × 10<sup>−5</sup> <span class=\"unit\">mol s-1</span>": "每秒 <i>n</i>(CO<sub>2</sub>) = 0.3875 × 10<sup>−3</sup> <span class=\"unit\">dm3 s-1</span> ÷ 24.0 <span class=\"unit\">dm3 mol-1</span> = 1.615 × 10<sup>−5</sup> <span class=\"unit\">mol s-1</span>",

    // Processing the data > worked example > maths line
    "<i>n</i>(HCl) used per second = 2 × 1.615 × 10<sup>−5</sup> = 3.229 × 10<sup>−5</sup> <span class=\"unit\">mol s-1</span>": "每秒消耗的 <i>n</i>(HCl) = 2 × 1.615 × 10<sup>−5</sup> = 3.229 × 10<sup>−5</sup> <span class=\"unit\">mol s-1</span>",

    // Processing the data > worked example > data-title attribute
    "Divide by the volume of acid": "除以酸的體積",

    // Processing the data > worked example > p
    "Rate in <span class=\"unit\">mol dm-3 s-1</span> is the change in concentration per second. The acid volume is 50.0 <span class=\"unit\">cm3</span> = 0.0500 <span class=\"unit\">dm3</span>.": "以 <span class=\"unit\">mol dm-3 s-1</span> 表示的速率，是每秒濃度的變化。酸的體積是 50.0 <span class=\"unit\">cm3</span> = 0.0500 <span class=\"unit\">dm3</span>。",

    // Processing the data > worked example > maths line
    "rate = 3.229 × 10<sup>−5</sup> ÷ 0.0500 = 6.458 × 10<sup>−4</sup> → <b>6.5 × 10<sup>−4</sup> <span class=\"unit\">mol dm-3 s-1</span></b>": "速率 = 3.229 × 10<sup>−5</sup> ÷ 0.0500 = 6.458 × 10<sup>−4</sup> → <b>6.5 × 10<sup>−4</sup> <span class=\"unit\">mol dm-3 s-1</span></b>",

    // Processing the data > worked example > p
    "(a) 0.39 <span class=\"unit\">cm3 s-1</span>; (b) the average rate for 0 to 60 s is 0.48 <span class=\"unit\">cm3 s-1</span>, which is higher; (c) 6.5 × 10<sup>−4</sup> <span class=\"unit\">mol dm-3 s-1</span> (rate of loss of HCl).": "(a) 0.39 <span class=\"unit\">cm3 s-1</span>；(b) 0 至 60 s 的平均速率是 0.48 <span class=\"unit\">cm3 s-1</span>，較高；(c) 6.5 × 10<sup>−4</sup> <span class=\"unit\">mol dm-3 s-1</span>（HCl 的消耗速率）。",

    // Processing the data > common mistake > p
    "Two common slips: using the average rate (total volume ÷ total time) when the question asks for the rate at a time, and drawing a tangent that cuts the curve instead of just touching it. Make the tangent long and read two points on the line.": "兩個常見的失誤：題目問某一時刻的速率，卻用了平均速率（總體積 ÷ 總時間）；以及畫出的切線穿過曲線，而不是剛好與曲線相切。要把切線畫得長一些，並讀取線上的兩點。",

    // Processing the data > try it > p
    "On a volume–time graph for CaCO<sub>3</sub> and hydrochloric acid, the tangent at 0 s passes through (0 s, 0 <span class=\"unit\">cm3</span>) and (24 s, 17 <span class=\"unit\">cm3</span>). Calculate the initial rate of formation of CO<sub>2</sub> in <span class=\"unit\">mol s-1</span>. Use 24.0 <span class=\"unit\">dm3 mol-1</span> for the molar volume of the gas.": "在 CaCO<sub>3</sub> 與氫氯酸的體積對時間圖上，0 s 的切線通過 (0 s, 0 <span class=\"unit\">cm3</span>) 和 (24 s, 17 <span class=\"unit\">cm3</span>)。計算 CO<sub>2</sub> 的初生成速率，單位為 <span class=\"unit\">mol s-1</span>。氣體的摩爾體積取 24.0 <span class=\"unit\">dm3 mol-1</span>。",

    // Processing the data > try it > li
    "First find the gradient in <span class=\"unit\">cm3 s-1</span>.": "先求斜率，單位為 <span class=\"unit\">cm3 s-1</span>。",

    // Processing the data > try it > li
    "The gradient is 17 ÷ 24 = 0.708 <span class=\"unit\">cm3 s-1</span>. Convert cm<sup>3</sup> to dm<sup>3</sup>, then divide by 24.0.": "斜率是 17 ÷ 24 = 0.708 <span class=\"unit\">cm3 s-1</span>。把 cm<sup>3</sup> 換算為 dm<sup>3</sup>，然後除以 24.0。",

    // Processing the data > try it > maths line
    "gradient = 17 ÷ 24 = 0.7083 <span class=\"unit\">cm3 s-1</span> = 7.083 × 10<sup>−4</sup> <span class=\"unit\">dm3 s-1</span>": "斜率 = 17 ÷ 24 = 0.7083 <span class=\"unit\">cm3 s-1</span> = 7.083 × 10<sup>−4</sup> <span class=\"unit\">dm3 s-1</span>",

    // Processing the data > try it > maths line
    "<i>n</i> per second = 7.083 × 10<sup>−4</sup> ÷ 24.0 = 2.95 × 10<sup>−5</sup> <span class=\"unit\">mol s-1</span>": "每秒 <i>n</i> = 7.083 × 10<sup>−4</sup> ÷ 24.0 = 2.95 × 10<sup>−5</sup> <span class=\"unit\">mol s-1</span>",

    // Processing the data > h3
    "The clock reaction": "時鐘反應",

    // Processing the data > p
    "In the clock experiment the rate is compared as 1/<i>t</i>. Use ratios: if <i>t</i> halves, the rate doubles.": "在時鐘實驗中，速率以 1/<i>t</i> 作比較。使用比值：如果 <i>t</i> 減半，速率便加倍。",

    // Processing the data > try it > p
    "In a thiosulfate clock experiment the cross disappears after 74 s at 30 °C and after 38 s at 40 °C. By what factor does the rate increase when the temperature rises from 30 °C to 40 °C?": "在硫代硫酸鈉時鐘實驗中，30 °C 時十字在 74 s 後消失，40 °C 時則在 38 s 後消失。溫度由 30 °C 升至 40 °C 時，速率增加到多少倍？",

    // Processing the data > try it > li
    "The rate is proportional to 1/<i>t</i>.": "速率與 1/<i>t</i> 成正比。",

    // Processing the data > try it > li
    "rate at 40 °C ÷ rate at 30 °C = (1/38) ÷ (1/74) = 74 ÷ 38.": "40 °C 的速率 ÷ 30 °C 的速率 = (1/38) ÷ (1/74) = 74 ÷ 38。",

    // Processing the data > try it > maths line
    "rate ratio = (1 ÷ 38) ÷ (1 ÷ 74) = 74 ÷ 38 = 1.95": "速率比 = (1 ÷ 38) ÷ (1 ÷ 74) = 74 ÷ 38 = 1.95",

    // Processing the data > try it > p
    "The rate is about 1.9 times faster. Notice it is not exactly 2: the “doubles every 10 K” rule is only a rough guide.": "速率大約快 1.9 倍。注意它不是剛好 2 倍：「每升 10 K 加倍」的規則只是粗略的指引。",

    // Processing the data > Additional HL > h3
    "Additional HL: the order from initial rates": "HL 附加內容：由初速率求級數",

    // Processing the data > Additional HL > p
    "Compare two experiments in which <em>only one</em> concentration differs. Here are initial rates for CaCO<sub>3</sub> and hydrochloric acid at 20 °C with the same chips.": "比較<em>只有一種</em>濃度不同的兩個實驗。以下是 CaCO<sub>3</sub> 與氫氯酸在 20 °C、使用相同碎塊時的初速率。",

    // Processing the data > table > Additional HL > caption
    "Initial rates, large chips, 20 °C": "初速率，大塊碎塊，20 °C",

    // Processing the data > table > Additional HL > th
    "[HCl] / mol dm<sup>−3</sup>": "[HCl] / mol dm<sup>−3</sup>",

    // Processing the data > table > Additional HL > th
    "Initial rate / cm<sup>3</sup> s<sup>−1</sup>": "初速率 / cm<sup>3</sup> s<sup>−1</sup>",

    // Processing the data > worked example > Additional HL > h3
    "Order with respect to HCl": "對 HCl 的級數",

    // Processing the data > worked example > Additional HL > p
    "Use the table to deduce the order with respect to HCl, and write the rate equation. The unit of the rate is <span class=\"unit\">cm3 s-1</span>.": "利用表格推斷對 HCl 的級數，並寫出速率方程式。速率的單位是 <span class=\"unit\">cm3 s-1</span>。",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Pick two experiments": "選出兩個實驗",

    // Processing the data > worked example > Additional HL > p
    "Only [HCl] changes, and the chips, temperature and acid volume are the same.": "只有 [HCl] 改變，碎塊、溫度和酸的體積都相同。",

    // Processing the data > worked example > Additional HL > maths line
    "0.50 and 2.00 <span class=\"unit\">mol dm-3</span> (the biggest change gives the clearest ratio)": "0.50 和 2.00 <span class=\"unit\">mol dm-3</span>（變化最大，得出的比值最清楚）",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Find the two factors": "求出兩個倍數",

    // Processing the data > worked example > Additional HL > p
    "Compare how many times the concentration and the rate have increased.": "比較濃度和速率各增加了多少倍。",

    // Processing the data > worked example > Additional HL > maths line
    "concentration: 2.00 ÷ 0.50 = 4.0; rate: 1.15 ÷ 0.29 = 3.97 ≈ 4.0": "濃度：2.00 ÷ 0.50 = 4.0；速率：1.15 ÷ 0.29 = 3.97 ≈ 4.0",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Deduce the order": "推斷級數",

    // Processing the data > worked example > Additional HL > p
    "If concentration × 4 gives rate × 4, then 4<sup>order</sup> = 4.": "如果濃度 × 4 使速率 × 4，那麼 4<sup>order</sup> = 4（order 即級數）。",

    // Processing the data > worked example > Additional HL > maths line
    "4<sup><i>n</i></sup> = 4, so <i>n</i> = <b>1</b>: first order with respect to HCl": "4<sup><i>n</i></sup> = 4，所以 <i>n</i> = <b>1</b>：對 HCl 為一級",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Write the rate equation": "寫出速率方程式",

    // Processing the data > worked example > Additional HL > p
    "Only the reactants whose order is not 0 appear. The surface area of the solid is kept the same in every run, so it is included in <i>k</i>.": "只有級數不是 0 的反應物才會出現。每次實驗中固體的表面面積都保持不變，所以它已包括在 <i>k</i> 之內。",

    // Processing the data > worked example > Additional HL > maths line
    "rate = <i>k</i>[HCl] (for this surface area of CaCO<sub>3</sub>)": "速率 = <i>k</i>[HCl]（對這種表面面積的 CaCO<sub>3</sub>）",

    // Processing the data > worked example > Additional HL > p
    "First order with respect to HCl: rate = <i>k</i>[HCl]. The rate constant <i>k</i> includes the surface area of the chips, so it changes if the chips change.": "對 HCl 為一級：速率 = <i>k</i>[HCl]。速率常數 <i>k</i> 包括了碎塊的表面面積，所以碎塊改變時，它也會改變。",

    // Processing the data > Additional HL > h3
    "Additional HL: activation energy from a temperature series": "HL 附加內容：由溫度系列求活化能",

    // Processing the data > Additional HL > p
    "In the thiosulfate clock, 50.0 <span class=\"unit\">cm3</span> of 0.100 <span class=\"unit\">mol dm-3</span> thiosulfate was timed at four temperatures. Rate ∝ 1/<i>t</i>.": "在硫代硫酸鈉時鐘實驗中，50.0 <span class=\"unit\">cm3</span> 的 0.100 <span class=\"unit\">mol dm-3</span> 硫代硫酸鈉在四個溫度下計時。速率 ∝ 1/<i>t</i>。",

    // Processing the data > table > Additional HL > caption
    "Temperature series (thermometer ±0.5 °C, times ±1 s)": "溫度系列（溫度計 ±0.5 °C，時間 ±1 s）",

    // Processing the data > table > Additional HL > th
    // widget string (assets/js/widgets-lab-rates.js)
    "Temperature / °C": "溫度 / °C",

    // Processing the data > table > Additional HL > th
    "ln(1/<i>t</i>)": "ln(1/<i>t</i>)",

    // Processing the data > worked example > Additional HL > h3
    "Activation energy from the gradient": "由斜率求活化能",

    // Processing the data > worked example > Additional HL > p
    "A graph of ln(1/<i>t</i>) against 1/<i>T</i> for the data above has a straight line of best fit. Two points on the line, far apart, are (3.10 × 10<sup>−3</sup> <span class=\"unit\">K-1</span>, −2.24) and (3.40 × 10<sup>−3</sup> <span class=\"unit\">K-1</span>, −4.05). Determine the activation energy in <span class=\"unit\">kJ mol-1</span>.": "把上述數據繪成 ln(1/<i>t</i>) 對 1/<i>T</i> 的圖，會有一條直的最佳擬合線。線上相距很遠的兩點是 (3.10 × 10<sup>−3</sup> <span class=\"unit\">K-1</span>, −2.24) 和 (3.40 × 10<sup>−3</sup> <span class=\"unit\">K-1</span>, −4.05)。求活化能，單位為 <span class=\"unit\">kJ mol-1</span>。",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Link the graph to the equation": "把圖和方程式連起來",

    // Processing the data > worked example > Additional HL > p
    "The rate constant is proportional to 1/<i>t</i>, so ln(1/<i>t</i>) = −(<i>E</i><sub>a</sub>/<i>R</i>)(1/<i>T</i>) + a constant. The gradient is −<i>E</i><sub>a</sub>/<i>R</i>.": "速率常數與 1/<i>t</i> 成正比，所以 ln(1/<i>t</i>) = −(<i>E</i><sub>a</sub>/<i>R</i>)(1/<i>T</i>) + 一個常數。斜率是 −<i>E</i><sub>a</sub>/<i>R</i>。",

    // Processing the data > worked example > Additional HL > maths line
    "gradient = −<i>E</i><sub>a</sub> ÷ <i>R</i>": "斜率 = −<i>E</i><sub>a</sub> ÷ <i>R</i>",

    // Processing the data > worked example > Additional HL > p
    "Take ln of the number of seconds: there is no unit inside a logarithm.": "要取的是秒數的 ln：對數內不帶單位。",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Calculate the gradient": "計算斜率",

    // Processing the data > worked example > Additional HL > p
    "Use two points on the line, in the order (second − first) for both <i>y</i> and <i>x</i>.": "使用線上的兩點，<i>y</i> 和 <i>x</i> 都按（第二點 − 第一點）的次序計算。",

    // Processing the data > worked example > Additional HL > maths line
    "gradient = (−4.05 − (−2.24)) ÷ (3.40 × 10<sup>−3</sup> − 3.10 × 10<sup>−3</sup>) = −1.81 ÷ 3.0 × 10<sup>−4</sup> = −6.03 × 10<sup>3</sup> K": "斜率 = (−4.05 − (−2.24)) ÷ (3.40 × 10<sup>−3</sup> − 3.10 × 10<sup>−3</sup>) = −1.81 ÷ 3.0 × 10<sup>−4</sup> = −6.03 × 10<sup>3</sup> K",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Find E_a": "求 E_a",

    // Processing the data > worked example > Additional HL > p
    "<i>E</i><sub>a</sub> = −gradient × <i>R</i>, with <i>R</i> = 8.31 <span class=\"unit\">J K-1 mol-1</span>. The answer is in <span class=\"unit\">J mol-1</span>.": "<i>E</i><sub>a</sub> = −斜率 × <i>R</i>，其中 <i>R</i> = 8.31 <span class=\"unit\">J K-1 mol-1</span>。答案的單位是 <span class=\"unit\">J mol-1</span>。",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Convert and round": "換算並修約",

    // Processing the data > worked example > Additional HL > p
    "The question asks for <span class=\"unit\">kJ mol-1</span>. Divide by 1000 and give 3 significant figures, as the gradient has.": "題目要求以 <span class=\"unit\">kJ mol-1</span> 作答。除以 1000，並給出 3 位有效數字，與斜率的位數相同。",

    // Processing the data > worked example > Additional HL > p
    "<i>E</i><sub>a</sub> ≈ 50.1 <span class=\"unit\">kJ mol-1</span>. It is positive: the gradient is negative, and the minus sign in −<i>E</i><sub>a</sub>/<i>R</i> cancels it.": "<i>E</i><sub>a</sub> ≈ 50.1 <span class=\"unit\">kJ mol-1</span>。它是正值：斜率是負值，而 −<i>E</i><sub>a</sub>/<i>R</i> 中的負號把它抵消了。",

    // Processing the data > try it > Additional HL > p
    "Another clock experiment gives <i>t</i> = 62 s at 20.0 °C and <i>t</i> = 9.0 s at 50.0 °C. Rate ∝ 1/<i>t</i>. Use ln(<i>k</i><sub>2</sub>/<i>k</i><sub>1</sub>) = (<i>E</i><sub>a</sub>/<i>R</i>)(1/<i>T</i><sub>1</sub> − 1/<i>T</i><sub>2</sub>) to calculate <i>E</i><sub>a</sub> in <span class=\"unit\">kJ mol-1</span>.": "另一個時鐘實驗得出：20.0 °C 時 <i>t</i> = 62 s，50.0 °C 時 <i>t</i> = 9.0 s。速率 ∝ 1/<i>t</i>。利用 ln(<i>k</i><sub>2</sub>/<i>k</i><sub>1</sub>) = (<i>E</i><sub>a</sub>/<i>R</i>)(1/<i>T</i><sub>1</sub> − 1/<i>T</i><sub>2</sub>) 計算 <i>E</i><sub>a</sub>，單位為 <span class=\"unit\">kJ mol-1</span>。",

    // Processing the data > try it > Additional HL > li
    "Convert both temperatures to kelvin. <i>k</i><sub>2</sub>/<i>k</i><sub>1</sub> = <i>t</i><sub>1</sub>/<i>t</i><sub>2</sub> = 62 ÷ 9.0.": "把兩個溫度都換算為開爾文。<i>k</i><sub>2</sub>/<i>k</i><sub>1</sub> = <i>t</i><sub>1</sub>/<i>t</i><sub>2</sub> = 62 ÷ 9.0。",

    // Processing the data > try it > Additional HL > li
    "<i>E</i><sub>a</sub> = <i>R</i> × ln(<i>k</i><sub>2</sub>/<i>k</i><sub>1</sub>) ÷ (1/<i>T</i><sub>1</sub> − 1/<i>T</i><sub>2</sub>). Divide by 1000 at the end.": "<i>E</i><sub>a</sub> = <i>R</i> × ln(<i>k</i><sub>2</sub>/<i>k</i><sub>1</sub>) ÷ (1/<i>T</i><sub>1</sub> − 1/<i>T</i><sub>2</sub>)。最後除以 1000。",

    // Processing the data > try it > Additional HL > maths line
    "ln(62 ÷ 9.0) = ln 6.889 = 1.930; 1/293.15 − 1/323.15 = 3.167 × 10<sup>−4</sup> <span class=\"unit\">K-1</span>": "ln(62 ÷ 9.0) = ln 6.889 = 1.930；1/293.15 − 1/323.15 = 3.167 × 10<sup>−4</sup> <span class=\"unit\">K-1</span>",

    // Uncertainties > data-toc attribute
    // Uncertainties > h2
    "Uncertainties": "不確定度",

    // Uncertainties > p
    "A gas syringe with 1 <span class=\"unit\">cm3</span> divisions is read to ±0.5 <span class=\"unit\">cm3</span>. A balance that shows two decimal places is ±0.01 g. A glass thermometer with 1 °C divisions is ±0.5 °C. A stopwatch reads to 0.01 s, but starting and stopping it by hand adds about a few tenths of a second, so ±1 s is a fair uncertainty for the readings above.": "刻度為 1 <span class=\"unit\">cm3</span> 的氣體注射器，讀數的不確定度是 ±0.5 <span class=\"unit\">cm3</span>。顯示兩個小數位的天平是 ±0.01 g。刻度為 1 °C 的玻璃溫度計是 ±0.5 °C。秒錶可讀至 0.01 s，但用手啟動和停止會增加大約零點幾秒，所以對上面的讀數而言，±1 s 是合理的不確定度。",

    // Uncertainties > table > caption
    "Uncertainties for the gas syringe experiment": "氣體注射器實驗的不確定度",

    // Uncertainties > table > th
    "Quantity": "量",

    // Uncertainties > table > th
    "Value": "數值",

    // Uncertainties > table > th
    "How the uncertainty is found": "不確定度如何求得",

    // Uncertainties > table > th
    "Final volume of gas": "氣體的最終體積",

    // Uncertainties > table > td
    "<span class=\"mono\">56 ± 0.5 cm³</span>": "<span class=\"mono\">56 ± 0.5 cm³</span>",

    // Uncertainties > table > td
    "one syringe reading; percentage uncertainty 0.5 ÷ 56 × 100 = 0.9 %": "一個注射器讀數；百分不確定度 0.5 ÷ 56 × 100 = 0.9 %",

    // Uncertainties > table > th
    "Volume made between two readings": "兩次讀數之間生成的體積",

    // Uncertainties > table > td
    "<span class=\"mono\">36 ± 1.0 cm³</span>": "<span class=\"mono\">36 ± 1.0 cm³</span>",

    // Uncertainties > table > td
    "a difference of two readings: add the absolute uncertainties, 0.5 + 0.5": "兩個讀數之差：把絕對不確定度相加，0.5 + 0.5",

    // Uncertainties > table > th
    "Mass of CaCO<sub>3</sub>": "CaCO<sub>3</sub> 的質量",

    // Uncertainties > table > td
    "balance reading to 0.001 g; percentage uncertainty 0.001 ÷ 0.250 × 100 = 0.4 %": "天平讀數準確至 0.001 g；百分不確定度 0.001 ÷ 0.250 × 100 = 0.4 %",

    // Uncertainties > table > th
    "Mass lost, balance method": "天平法損失的質量",

    // Uncertainties > table > td
    "two balance readings subtracted: 0.01 + 0.01; percentage uncertainty 0.02 ÷ 0.11 × 100 = 18 %": "兩個天平讀數相減：0.01 + 0.01；百分不確定度 0.02 ÷ 0.11 × 100 = 18 %",

    // Uncertainties > p
    "The last row shows why the gas syringe is better here: the total mass lost is only about 0.11 g, so a balance reading to 0.01 g gives a large percentage uncertainty. A balance reading to 0.001 g would help.": "最後一行顯示了為何這裏氣體注射器較佳：損失的總質量只有約 0.11 g，所以讀數準確至 0.01 g 的天平會有很大的百分不確定度。讀數準確至 0.001 g 的天平會有幫助。",

    // Uncertainties > h3
    "Is the difference from the theoretical value real?": "理論值與實驗值的差異是否真實？",

    // Uncertainties > p
    "0.250 g of CaCO<sub>3</sub> (<i>M</i> = 100.09 <span class=\"unit\">g mol-1</span>) is 2.498 × 10<sup>−3</sup> mol. At 24.0 <span class=\"unit\">dm3 mol-1</span> it should give 2.498 × 10<sup>−3</sup> × 24 000 = 59.9 <span class=\"unit\">cm3</span> of CO<sub>2</sub>. A student collects 56 <span class=\"unit\">cm3</span>.": "0.250 g CaCO<sub>3</sub>（<i>M</i> = 100.09 <span class=\"unit\">g mol-1</span>）是 2.498 × 10<sup>−3</sup> mol。在 24.0 <span class=\"unit\">dm3 mol-1</span> 下，它應生成 2.498 × 10<sup>−3</sup> × 24 000 = 59.9 <span class=\"unit\">cm3</span> 的 CO<sub>2</sub>。一名學生收集到 56 <span class=\"unit\">cm3</span>。",

    // Uncertainties > li
    "<strong>Percentage error:</strong> (59.9 − 56) ÷ 59.9 × 100 = 6.5 %.": "<strong>百分誤差：</strong>(59.9 − 56) ÷ 59.9 × 100 = 6.5 %。",

    // Uncertainties > li
    "<strong>Percentage uncertainty (mass + volume):</strong> 0.4 % + 0.9 % = 1.3 %. This is smaller than the percentage error, so random error in the measurements does not explain all of the shortfall.": "<strong>百分不確定度（質量 + 體積）：</strong>0.4 % + 0.9 % = 1.3 %。這比百分誤差小，所以測量中的隨機誤差不能解釋全部的不足之數。",

    // Uncertainties > li
    "<strong>Conclusion:</strong> a systematic error is likely. CO<sub>2</sub> is lost before the bung goes in, and some dissolves in the water in the flask. Both make the volume low.": "<strong>結論：</strong>很可能存在系統誤差。CO<sub>2</sub> 在塞上塞子之前已經損失，也有部分溶解在燒瓶的水中。兩者都使體積偏低。",

    // Uncertainties > h3
    "Uncertainty in a rate": "速率的不確定度",

    // Uncertainties > p
    "The uncertainty in a rate from a tangent is mainly the uncertainty in where you draw the line. Draw the steepest and the shallowest tangent that still look reasonable; half the difference of the gradients is the absolute uncertainty. For example, tangents of 0.62 and 0.54 <span class=\"unit\">cm3 s-1</span> give a rate of 0.58 ± 0.04 <span class=\"unit\">cm3 s-1</span>, which is 7 %.": "由切線得出的速率，其不確定度主要來自你畫線的位置不確定。畫出看來合理的最陡和最平的切線；兩個斜率之差的一半就是絕對不確定度。例如，切線斜率 0.62 和 0.54 <span class=\"unit\">cm3 s-1</span> 給出速率 0.58 ± 0.04 <span class=\"unit\">cm3 s-1</span>，即 7 %。",

    // Uncertainties > Additional HL > h3
    "Additional HL: uncertainty in <i>E</i><sub>a</sub>": "HL 附加內容：<i>E</i><sub>a</sub> 的不確定度",

    // Uncertainties > Additional HL > p
    "The same method works for the Arrhenius plot: draw the steepest and shallowest lines that pass through the points (or their error bars), find both gradients, and take half the difference. Because <i>E</i><sub>a</sub> = −gradient × <i>R</i> and <i>R</i> is a constant, the percentage uncertainty in <i>E</i><sub>a</sub> equals the percentage uncertainty in the gradient. A narrow temperature range gives a short line, so the gradient is much less certain. In kelvin the 0.5 K uncertainty is only about 0.2 % of 1/<i>T</i>, but over a 10 K range the whole change in 1/<i>T</i> is only about 3 %, so random scatter in <i>t</i> matters a lot.": "同一方法也適用於阿瑞尼斯圖：畫出通過各點（或它們的誤差棒）的最陡和最平的直線，求出兩個斜率，再取兩者之差的一半。由於 <i>E</i><sub>a</sub> = −斜率 × <i>R</i>，而 <i>R</i> 是常數，所以 <i>E</i><sub>a</sub> 的百分不確定度等於斜率的百分不確定度。溫度範圍狹窄，直線便短，斜率就不確定得多。以開爾文計，0.5 K 的不確定度只佔 1/<i>T</i> 的約 0.2 %，但在 10 K 的範圍內，1/<i>T</i> 的整個變化也只有約 3 %，所以 <i>t</i> 的隨機散布影響很大。",

    // Uncertainties > exam tip (shown in English + translation) > p
    "Give an absolute uncertainty to one significant figure, and the value to the same number of decimal places. When asked whether random error can explain a difference, compare the percentage error with the percentage uncertainty, and say which is larger.": "絕對不確定度要給出一位有效數字，數值則取相同的小數位數。當題目問隨機誤差能否解釋差異時，要比較百分誤差與百分不確定度，並說明哪一個較大。",

    // Evaluation: errors and improvements > data-toc attribute
    // Evaluation: errors and improvements > table > caption
    "Errors and improvements": "誤差與改善",

    // Evaluation: errors and improvements > h2
    "Evaluation: errors and improvements": "評估：誤差與改善",

    // Evaluation: errors and improvements > p
    "<dfn data-def=\"Errors that scatter readings unpredictably above and below the true value. Repeating and averaging reduces their effect.\">Random errors</dfn> scatter readings both ways, so repeats and means reduce them. <dfn data-def=\"Errors that shift every reading in the same direction. Repeating does not reduce them.\">Systematic errors</dfn> push every result the same way, so you must change the method or the apparatus.": "<dfn data-def=\"使讀數不可預測地散布在真實值上下兩邊的誤差。重複測量並取平均值可減低其影響。\">隨機誤差 <span class=\"en-term\">(random errors)</span></dfn>使讀數向兩邊散布，所以重複測量和取平均值可以減低它們。<dfn data-def=\"使每個讀數都向同一方向偏移的誤差。重複測量不能減低它們。\">系統誤差 <span class=\"en-term\">(systematic errors)</span></dfn>使每個結果都偏向同一方向，所以你必須改變方法或儀器。",

    // Evaluation: errors and improvements > data-def attribute
    "Errors that scatter readings unpredictably above and below the true value. Repeating and averaging reduces their effect.": "使讀數不可預測地散布在真實值上下兩邊的誤差。重複測量並取平均值可減低其影響。",

    // Evaluation: errors and improvements > data-def attribute
    "Errors that shift every reading in the same direction. Repeating does not reduce them.": "使每個讀數都向同一方向偏移的誤差。重複測量不能減低它們。",

    // Evaluation: errors and improvements > table > th
    "Source of error": "誤差來源",

    // Evaluation: errors and improvements > table > th
    "Type and effect on the result": "類型及對結果的影響",

    // Evaluation: errors and improvements > table > th
    "Realistic improvement": "切實可行的改善方法",

    // Evaluation: errors and improvements > table > td
    "Gas escapes while the bung is fitted": "裝上塞子時氣體逸出",

    // Evaluation: errors and improvements > table > td
    "Systematic. The first part of the curve is missing, so the initial rate is too low and the final volume too small.": "系統誤差。曲線的起首部分缺失，所以初速率偏低，最終體積偏小。",

    // Evaluation: errors and improvements > table > td
    "Hold the CaCO<sub>3</sub> in a small tube inside the flask and tip it into the acid after the bung is on, or use a flask with a side arm.": "把 CaCO<sub>3</sub> 放在燒瓶內的小試管中，塞好塞子後才把它倒入酸中，或使用有支管的燒瓶。",

    // Evaluation: errors and improvements > table > td
    "CO<sub>2</sub> dissolves in the water": "CO<sub>2</sub> 溶解在水中",

    // Evaluation: errors and improvements > table > td
    "Systematic. The volume (and the rate) are too low; more is lost when the solution is cooler.": "系統誤差。體積（和速率）偏低；溶液愈冷，損失愈多。",

    // Evaluation: errors and improvements > table > td
    "Use warm acid only if that is the variable being tested; reduce the volume of liquid; compare the final volume with the theoretical value and say so.": "只有在溫度正是被測試的變量時，才使用溫熱的酸；減少液體的體積；把最終體積與理論值比較，並加以說明。",

    // Evaluation: errors and improvements > table > td
    "Syringe plunger sticks or leaks": "注射器的活塞卡住或漏氣",

    // Evaluation: errors and improvements > table > td
    "Systematic or random. The readings jump, or the volume is low.": "系統誤差或隨機誤差。讀數跳動，或體積偏低。",

    // Evaluation: errors and improvements > table > td
    "Lubricate and tap the syringe, check the seal before every run, or use a pressure sensor.": "為注射器上潤滑劑並輕敲，每次實驗前檢查密封，或使用壓力感應器。",

    // Evaluation: errors and improvements > table > td
    "Starting temperature not controlled, or the acid cools or warms during the run": "起始溫度沒有控制，或酸在實驗期間冷卻或升溫",

    // Evaluation: errors and improvements > table > td
    "Systematic for the temperature runs. The true temperature is lower than stated, so the rate is lower than expected at high temperature.": "對溫度實驗而言是系統誤差。真實溫度比所述的低，所以高溫時的速率比預期低。",

    // Evaluation: errors and improvements > table > td
    "Keep the flask in a water bath, record the temperature at the start and the end, and use the mean.": "把燒瓶放在水浴中，在開始和結束時記錄溫度，並取平均值。",

    // Evaluation: errors and improvements > table > td
    "Chips differ in size and shape between runs": "各次實驗的碎塊大小和形狀不同",

    // Evaluation: errors and improvements > table > td
    "Random (between runs). The surface area is not the same, so the rate changes by an unwanted factor.": "隨機誤差（各次實驗之間）。表面面積不相同，所以速率受到不需要的倍數影響。",

    // Evaluation: errors and improvements > table > td
    "Use chips from one batch of similar size, or weigh the same mass and repeat; use powder for a reproducible surface area.": "使用同一批大小相近的碎塊，或稱取相同質量並重複實驗；使用粉末以得到可重現的表面面積。",

    // Evaluation: errors and improvements > table > td
    "Readings too far apart": "讀數相隔太遠",

    // Evaluation: errors and improvements > table > td
    "The start of the curve and the initial rate are poorly defined, especially for powder.": "曲線的起首部分和初速率定義不清，粉末尤其如此。",

    // Evaluation: errors and improvements > table > td
    "Read every 2 to 5 s at the start, or use a gas pressure sensor and data logger.": "開始時每 2 至 5 s 讀一次，或使用氣體壓力感應器和數據記錄器。",

    // Evaluation: errors and improvements > table > td
    "Balance with 0.01 g resolution": "解像度為 0.01 g 的天平",

    // Evaluation: errors and improvements > table > td
    "Random. The mass lost is only about 0.11 g, so each reading is about 9 % uncertain and the graph is a staircase.": "隨機誤差。損失的質量只有約 0.11 g，所以每個讀數約有 9 % 的不確定度，圖會呈階梯狀。",

    // Evaluation: errors and improvements > table > td
    "Use a balance to 0.001 g, or a larger mass of CaCO<sub>3</sub> and acid.": "使用準確至 0.001 g 的天平，或使用較大質量的 CaCO<sub>3</sub> 和較多的酸。",

    // Evaluation: errors and improvements > table > td
    "Mass method: acid spray or water vapour leaves the flask": "質量法：酸霧或水蒸氣離開燒瓶",

    // Evaluation: errors and improvements > table > td
    "Systematic. The mass loss is too large, more so at high temperature.": "系統誤差。質量損失偏大，高溫時更甚。",

    // Evaluation: errors and improvements > table > td
    "Use a cotton wool plug and a narrow-necked flask.": "使用棉花塞和窄頸燒瓶。",

    // Evaluation: errors and improvements > table > td
    "Clock: judging when the cross disappears": "時鐘實驗：判斷十字何時消失",

    // Evaluation: errors and improvements > table > td
    "Random. Different observers choose different moments, giving about ±5 % scatter in <i>t</i>.": "隨機誤差。不同的觀察者選擇不同的時刻，使 <i>t</i> 有約 ±5 % 的散布。",

    // Evaluation: errors and improvements > table > td
    "Use the same observer and lighting, repeat, or use a light sensor and data logger.": "由同一位觀察者在相同光線下進行，重複實驗，或使用光感應器和數據記錄器。",

    // Evaluation: errors and improvements > table > td
    "Clock: the mixture cools (or warms) during the run": "時鐘實驗：混合物在實驗期間冷卻（或升溫）",

    // Evaluation: errors and improvements > table > td
    "Systematic. At high temperature the mixture is cooler than the starting value, so <i>t</i> is too long and the rate too low.": "系統誤差。高溫時，混合物比起始值冷，所以 <i>t</i> 偏長，速率偏低。",

    // Evaluation: errors and improvements > table > td
    "Use an insulated or smaller container, take the temperature at the start and the end and use the mean.": "使用隔熱或較小的容器，在開始和結束時量度溫度並取平均值。",

    // Evaluation: errors and improvements > table > td
    "Clock: times under about 10 s": "時鐘實驗：短於約 10 s 的時間",

    // Evaluation: errors and improvements > table > td
    "The reaction time of the observer is a large percentage of <i>t</i>.": "觀察者的反應時間佔 <i>t</i> 的百分比很大。",

    // Evaluation: errors and improvements > table > td
    "Use lower concentrations so that times are longer, or an automatic timer.": "使用較低的濃度使時間較長，或使用自動計時器。",

    // Evaluation: errors and improvements > common mistake > p
    "“Human error” earns no marks. Name the error, say which way it moves the result, and give an improvement that fixes that error, not just “be more careful”.": "「人為誤差」得不到分數。要指出是甚麼誤差，說明它使結果偏向哪一方，並提出能夠糾正該誤差的改善方法，而不是只說「要更小心」。",

    // Exam practice > data-toc attribute
    // Exam practice > h2
    "Exam practice": "試題練習",

    // Exam practice > p
    "These questions are in the style of Paper 1B: they are built on the experiments you have just done. Work on paper first, then check. The last three questions are Additional HL.": "這些題目是 Paper 1B 的風格：以你剛做過的實驗為基礎。先在紙上作答，然後核對。最後三題屬 HL 附加內容。",

    // Exam practice > data-title attribute
    "Lab 13 exam practice": "實驗 13 試題練習",

    // Exam practice > not needed for IB > p
    "Half-lives, integrated rate equations and ln[A] against time plots are not in the course. At HL only whole-number orders are assessed. The mechanisms of heterogeneous catalysis are not assessed, and this lab does not use a catalyst.": "半衰期、積分速率方程式和 ln[A] 對時間的圖不在課程之內。在 HL，只評核整數級數。非均相催化的機理不會評核，而且這個實驗沒有使用催化劑。",

    // widget string (assets/js/widgets-lab-rates.js)
    "Gas syringe, 100 cm³ (±0.5 cm³)": "氣體注射器，100 cm³（±0.5 cm³）",

    // widget string (assets/js/widgets-lab-rates.js)
    "Balance, mass lost (±0.01 g)": "天平，損失的質量（±0.01 g）",

    // widget string (assets/js/widgets-lab-rates.js)
    "HCl(aq), 50.0 cm³, concentration": "HCl(aq)，50.0 cm³，濃度",

    // widget string (assets/js/widgets-lab-rates.js)
    "0.50 mol dm⁻³": "0.50 mol dm⁻³",

    // widget string (assets/js/widgets-lab-rates.js)
    "1.00 mol dm⁻³": "1.00 mol dm⁻³",

    // widget string (assets/js/widgets-lab-rates.js)
    "1.50 mol dm⁻³": "1.50 mol dm⁻³",

    // widget string (assets/js/widgets-lab-rates.js)
    "2.00 mol dm⁻³": "2.00 mol dm⁻³",

    // widget string (assets/js/widgets-lab-rates.js)
    "Temperature of the acid": "酸的溫度",

    // widget string (assets/js/widgets-lab-rates.js)
    "20 °C (room temperature)": "20 °C（室溫）",

    // widget string (assets/js/widgets-lab-rates.js)
    "30 °C": "30 °C",

    // widget string (assets/js/widgets-lab-rates.js)
    "40 °C": "40 °C",

    // widget string (assets/js/widgets-lab-rates.js)
    "50 °C": "50 °C",

    // widget string (assets/js/widgets-lab-rates.js)
    "0.250 g of CaCO₃ as": "0.250 g CaCO₃，形態為",

    // widget string (assets/js/widgets-lab-rates.js)
    "large marble chips": "大塊大理石碎塊",

    // widget string (assets/js/widgets-lab-rates.js)
    "small marble chips": "小塊大理石碎塊",

    // widget string (assets/js/widgets-lab-rates.js)
    "powder": "粉末",

    // widget string (assets/js/widgets-lab-rates.js)
    "Reading every": "讀數間隔",

    // widget string (assets/js/widgets-lab-rates.js)
    "2 s": "2 s",

    // widget string (assets/js/widgets-lab-rates.js)
    "5 s": "5 s",

    // widget string (assets/js/widgets-lab-rates.js)
    "10 s": "10 s",

    // widget string (assets/js/widgets-lab-rates.js)
    "30 s": "30 s",

    // widget string (assets/js/widgets-lab-rates.js)
    "Clock speed": "計時速度",

    // widget string (assets/js/widgets-lab-rates.js)
    "10 × real time": "實際時間的 10 倍",

    // widget string (assets/js/widgets-lab-rates.js)
    "30 × real time": "實際時間的 30 倍",

    // widget string (assets/js/widgets-lab-rates.js)
    "100 × real time": "實際時間的 100 倍",

    // widget string (assets/js/widgets-lab-rates.js)
    "Start": "開始",

    // widget string (assets/js/widgets-lab-rates.js)
    "Run to the end": "一直跑到結束",

    // widget string (assets/js/widgets-lab-rates.js)
    "New run": "新的實驗",

    // widget string (assets/js/widgets-lab-rates.js)
    "Show best-fit curve": "顯示最佳擬合曲線",

    // widget string (assets/js/widgets-lab-rates.js)
    "Show tangent": "顯示切線",

    // widget string (assets/js/widgets-lab-rates.js)
    "Tangent at time t": "時間 t 的切線",

    // widget string (assets/js/widgets-lab-rates.js)
    "Log the initial rate": "記錄初速率",

    // widget string (assets/js/widgets-lab-rates.js)
    "Reveal the model’s initial rate": "顯示模型的初速率",

    // widget string (assets/js/widgets-lab-rates.js)
    "Clear the log": "清除記錄",

    // widget string (assets/js/widgets-lab-rates.js)
    "Time": "時間",

    // widget string (assets/js/widgets-lab-rates.js)
    "Reading": "讀數",

    // widget string (assets/js/widgets-lab-rates.js)
    "Readings": "讀數",

    // widget string (assets/js/widgets-lab-rates.js)
    "Tangent": "切線",

    // widget string (assets/js/widgets-lab-rates.js)
    "Model check": "模型核對",

    // widget string (assets/js/widgets-lab-rates.js)
    "From the log": "來自記錄",

    // widget string (assets/js/widgets-lab-rates.js)
    "Apparatus: a conical flask containing hydrochloric acid and calcium carbonate. The gas goes to a gas syringe whose plunger moves out as carbon dioxide collects, or, in the other method, the open flask stands on a balance.": "裝置：一個盛有氫氯酸和碳酸鈣的錐形瓶。氣體通往氣體注射器，活塞隨二氧化碳聚集而向外移動；在另一種方法中，則把開口燒瓶放在天平上。",

    // widget string (assets/js/widgets-lab-rates.js)
    "Run finished": "實驗完成",

    // widget string (assets/js/widgets-lab-rates.js)
    "Pause": "暫停",

    // widget string (assets/js/widgets-lab-rates.js)
    "Continue": "繼續",

    // widget string (assets/js/widgets-lab-rates.js)
    "cm³": "cm³",

    // widget string (assets/js/widgets-lab-rates.js)
    "g": "g",

    // widget string (assets/js/widgets-lab-rates.js)
    "cm³ s⁻¹": "cm³ s⁻¹",

    // widget string (assets/js/widgets-lab-rates.js)
    "g s⁻¹": "g s⁻¹",

    // widget string (assets/js/widgets-lab-rates.js)
    "Not enough readings yet. Run the experiment first (at least 5 readings).": "讀數未足夠。請先進行實驗（至少 5 個讀數）。",

    // widget string (assets/js/widgets-lab-rates.js)
    "large chips": "大塊",

    // widget string (assets/js/widgets-lab-rates.js)
    "small chips": "小塊",

    // widget string (assets/js/widgets-lab-rates.js)
    "{s} s": "{s} s",

    // widget string (assets/js/widgets-lab-rates.js)
    "{v} cm³ of gas": "{v} cm³ 氣體",

    // widget string (assets/js/widgets-lab-rates.js)
    "{v} g lost": "損失 {v} g",

    // widget string (assets/js/widgets-lab-rates.js)
    "Hide best-fit curve": "隱藏最佳擬合曲線",

    // widget string (assets/js/widgets-lab-rates.js)
    "Hide tangent": "隱藏切線",

    // widget string (assets/js/widgets-lab-rates.js)
    "Hide the model’s initial rate": "隱藏模型的初速率",

    // widget string (assets/js/widgets-lab-rates.js)
    "Press “Show tangent”, then move the slider.": "請按「顯示切線」，然後移動滑桿。",

    // widget string (assets/js/widgets-lab-rates.js)
    "Not enough readings for a tangent (at least 5 are needed).": "讀數未足夠，不能畫出切線（至少需要 5 個）。",

    // widget string (assets/js/widgets-lab-rates.js)
    "at t = {t0} s the gradient is {m} {u}, from Δ{y} / Δ{x} = {dy} / {dx} s": "在 t = {t0} s，斜率為 {m} {u}，由 Δ{y} / Δ{x} = {dy} / {dx} s 得出",

    // widget string (assets/js/widgets-lab-rates.js)
    "Hidden. Log your initial rate first, then compare.": "已隱藏。請先記錄你的初速率，然後比較。",

    // widget string (assets/js/widgets-lab-rates.js)
    "model’s initial rate of CO₂ formation {a} {u}; yours (tangent at 0 s) {b} {u}; difference {p} %": "模型的 CO₂ 生成初速率為 {a} {u}；你的（0 s 的切線）為 {b} {u}；相差 {p} %",

    // widget string (assets/js/widgets-lab-rates.js)
    "model’s initial rate of CO₂ formation {a} {u}": "模型的 CO₂ 生成初速率為 {a} {u}",

    // widget string (assets/js/widgets-lab-rates.js)
    "Raw data: {c} mol dm⁻³ HCl at {T} °C, {f}": "原始數據：{c} mol dm⁻³ HCl，{T} °C，{f}",

    // widget string (assets/js/widgets-lab-rates.js)
    "±1 s": "±1 s",

    // widget string (assets/js/widgets-lab-rates.js)
    "Volume of gas / cm³": "氣體體積 / cm³",

    // widget string (assets/js/widgets-lab-rates.js)
    "±0.5 cm³": "±0.5 cm³",

    // widget string (assets/js/widgets-lab-rates.js)
    "Balance reading / g": "天平讀數 / g",

    // widget string (assets/js/widgets-lab-rates.js)
    "±0.01 g": "±0.01 g",

    // widget string (assets/js/widgets-lab-rates.js)
    "Mass lost / g": "損失的質量 / g",

    // widget string (assets/js/widgets-lab-rates.js)
    "±0.02 g": "±0.02 g",

    // widget string (assets/js/widgets-lab-rates.js)
    "No readings yet. Press Start.": "尚未有讀數。請按「開始」。",

    // widget string (assets/js/widgets-lab-rates.js)
    "Results log: initial rates (gradient of the tangent at t = 0)": "結果記錄：初速率（t = 0 時切線的斜率）",

    // widget string (assets/js/widgets-lab-rates.js)
    "Run": "次數",

    // widget string (assets/js/widgets-lab-rates.js)
    "[HCl] / mol dm⁻³": "[HCl] / mol dm⁻³",

    // widget string (assets/js/widgets-lab-rates.js)
    "CaCO₃": "CaCO₃",

    // widget string (assets/js/widgets-lab-rates.js)
    "Initial rate": "初速率",

    // widget string (assets/js/widgets-lab-rates.js)
    "Empty. Run an experiment, then press “Log the initial rate”.": "記錄是空的。請先進行實驗，然後按「記錄初速率」。",

    // widget string (assets/js/widgets-lab-rates.js)
    "readings": "讀數",

    // widget string (assets/js/widgets-lab-rates.js)
    "best-fit curve": "最佳擬合曲線",

    // widget string (assets/js/widgets-lab-rates.js)
    "tangent and triangle": "切線和三角形",

    // widget string (assets/js/widgets-lab-rates.js)
    "Δx = {v} s": "Δx = {v} s",

    // widget string (assets/js/widgets-lab-rates.js)
    "Δy = {v}": "Δy = {v}",

    // widget string (assets/js/widgets-lab-rates.js)
    "Graph of the volume of gas against time for the readings in the table": "氣體體積對時間的圖，數據來自表格中的讀數",

    // widget string (assets/js/widgets-lab-rates.js)
    "Graph of the mass lost against time for the readings in the table": "損失的質量對時間的圖，數據來自表格中的讀數",

    // widget string (assets/js/widgets-lab-rates.js)
    "Graph of the initial rate against the concentration of hydrochloric acid, for the logged runs with the same temperature and form of calcium carbonate as the current run": "初速率對氫氯酸濃度的圖，數據來自溫度和碳酸鈣形態都與目前實驗相同的已記錄實驗",

    // widget string (assets/js/widgets-lab-rates.js)
    "Initial rate / {u}": "初速率 / {u}",

    // widget string (assets/js/widgets-lab-rates.js)
    "logged initial rates": "已記錄的初速率",

    // widget string (assets/js/widgets-lab-rates.js)
    "concentration × {c}, initial rate × {r} (runs at {T} °C, {f})": "濃度 × {c}，初速率 × {r}（{T} °C 的實驗，{f}）",

    // widget string (assets/js/widgets-lab-rates.js)
    "Log runs at different concentrations (same temperature and form).": "請記錄不同濃度的實驗（溫度和形態相同）。",

    // widget string (assets/js/widgets-lab-rates.js)
    "Log runs at two or more concentrations (same temperature and form) to compare.": "請記錄兩個或以上濃度的實驗（溫度和形態相同）以作比較。",

    // widget string (assets/js/widgets-lab-rates.js)
    "gas syringe": "氣體注射器",

    // widget string (assets/js/widgets-lab-rates.js)
    "{v} cm³": "{v} cm³",

    // widget string (assets/js/widgets-lab-rates.js)
    "cotton wool plug": "棉花塞",

    // widget string (assets/js/widgets-lab-rates.js)
    "balance reading": "天平讀數",

    // widget string (assets/js/widgets-lab-rates.js)
    "mass lost": "損失的質量",

    // widget string (assets/js/widgets-lab-rates.js)
    "{c} mol dm⁻³ HCl, {T} °C, {f}": "{c} mol dm⁻³ HCl, {T} °C, {f}",

    // widget string (assets/js/widgets-lab-rates.js)
    "Volume of 0.100 mol dm⁻³ Na₂S₂O₃(aq), made up to 50.0 cm³ with water": "0.100 mol dm⁻³ Na₂S₂O₃(aq) 的體積，加水稀釋至 50.0 cm³",

    // widget string (assets/js/widgets-lab-rates.js)
    "10.0 cm³": "10.0 cm³",

    // widget string (assets/js/widgets-lab-rates.js)
    "20.0 cm³": "20.0 cm³",

    // widget string (assets/js/widgets-lab-rates.js)
    "30.0 cm³": "30.0 cm³",

    // widget string (assets/js/widgets-lab-rates.js)
    "40.0 cm³": "40.0 cm³",

    // widget string (assets/js/widgets-lab-rates.js)
    "50.0 cm³": "50.0 cm³",

    // widget string (assets/js/widgets-lab-rates.js)
    "Starting temperature": "起始溫度",

    // widget string (assets/js/widgets-lab-rates.js)
    "{x} °C": "{x} °C",

    // widget string (assets/js/widgets-lab-rates.js)
    "20 × real time": "實際時間的 20 倍",

    // widget string (assets/js/widgets-lab-rates.js)
    "60 × real time": "實際時間的 60 倍",

    // widget string (assets/js/widgets-lab-rates.js)
    "200 × real time": "實際時間的 200 倍",

    // widget string (assets/js/widgets-lab-rates.js)
    "Add 5.0 cm³ of HCl and start timing": "加入 5.0 cm³ HCl 並開始計時",

    // widget string (assets/js/widgets-lab-rates.js)
    "Skip to the end": "跳到結束",

    // widget string (assets/js/widgets-lab-rates.js)
    "Add line of best fit": "加入最佳擬合線",

    // widget string (assets/js/widgets-lab-rates.js)
    "New batch (clear the table)": "新一批（清除表格）",

    // widget string (assets/js/widgets-lab-rates.js)
    "Stopwatch": "秒錶",

    // widget string (assets/js/widgets-lab-rates.js)
    "[S₂O₃²⁻] in the mixture": "混合物中的 [S₂O₃²⁻]",

    // widget string (assets/js/widgets-lab-rates.js)
    "Best-fit line": "最佳擬合線",

    // widget string (assets/js/widgets-lab-rates.js)
    "A conical flask seen from above, standing on a paper with a black cross. As sulfur forms the mixture turns cloudy and the cross fades. The stopwatch stops when the cross can no longer be seen.": "由上方俯視一個放在畫有黑色十字的紙上的錐形瓶。隨着硫生成，混合物變得混濁，十字逐漸模糊。當再也看不見十字時，秒錶便停下來。",

    // widget string (assets/js/widgets-lab-rates.js)
    "0.0 s": "0.0 s",

    // widget string (assets/js/widgets-lab-rates.js)
    "{c} mol dm⁻³": "{c} mol dm⁻³",

    // widget string (assets/js/widgets-lab-rates.js)
    "Hide line of best fit": "隱藏最佳擬合線",

    // widget string (assets/js/widgets-lab-rates.js)
    "Raw data and processing: disappearing cross": "原始數據和處理：消失十字",

    // widget string (assets/js/widgets-lab-rates.js)
    "V(Na₂S₂O₃) / cm³": "V(Na₂S₂O₃) / cm³",

    // widget string (assets/js/widgets-lab-rates.js)
    "[S₂O₃²⁻] / mol dm⁻³": "[S₂O₃²⁻] / mol dm⁻³",

    // widget string (assets/js/widgets-lab-rates.js)
    "±0.5 °C": "±0.5 °C",

    // widget string (assets/js/widgets-lab-rates.js)
    "Time, t / s": "時間 t / s",

    // widget string (assets/js/widgets-lab-rates.js)
    "1/t / s⁻¹": "1/t / s⁻¹",

    // widget string (assets/js/widgets-lab-rates.js)
    "No runs yet. Press the first button.": "尚未有實驗。請按第一個按鈕。",

    // widget string (assets/js/widgets-lab-rates.js)
    "runs at {T} °C": "{T} °C 的實驗",

    // widget string (assets/js/widgets-lab-rates.js)
    "line of best fit": "最佳擬合線",

    // widget string (assets/js/widgets-lab-rates.js)
    "1/t = {m} × [S₂O₃²⁻] {s} {c} (intercept close to 0 means 1/t is proportional to concentration)": "1/t = {m} × [S₂O₃²⁻] {s} {c}（截距接近 0 表示 1/t 與濃度成正比）",

    // widget string (assets/js/widgets-lab-rates.js)
    "Needs at least 3 runs at the temperature shown, and the line switched on.": "需要在所示溫度下至少做 3 次實驗，並開啟最佳擬合線。",

    // widget string (assets/js/widgets-lab-rates.js)
    "Graph of 1/t against the concentration of sodium thiosulfate for the runs at the chosen starting temperature": "1/t 對硫代硫酸鈉濃度的圖，數據來自所選起始溫度下的各次實驗",

    // widget string (assets/js/widgets-lab-rates.js)
    "view from above": "俯視圖",

    // widget string (assets/js/widgets-lab-rates.js)
    "mixture": "混合物",

    // widget string (assets/js/widgets-lab-rates.js)
    "cross gone": "十字已消失",

    // widget string (assets/js/widgets-lab-rates.js)
    "cross fading": "十字漸漸模糊",

    // widget string (assets/js/widgets-lab-rates.js)
    "clear, cross visible": "清澈，看得到十字",

    // widget string (assets/js/widgets-lab-rates.js)
    "{v} cm³ Na₂S₂O₃, {T} °C": "{v} cm³ Na₂S₂O₃, {T} °C",

    // widget string (assets/js/widgets-lab-rates.js)
    "Temperatures": "溫度",

    // widget string (assets/js/widgets-lab-rates.js)
    "20 to 50 °C, seven runs": "20 至 50 °C，七次實驗",

    // widget string (assets/js/widgets-lab-rates.js)
    "20 to 30 °C, six runs": "20 至 30 °C，六次實驗",

    // widget string (assets/js/widgets-lab-rates.js)
    "Run a new series": "做新一組實驗",

    // widget string (assets/js/widgets-lab-rates.js)
    "Compare with the model’s Eₐ": "與模型的 Eₐ 比較",

    // widget string (assets/js/widgets-lab-rates.js)
    "Gradient": "斜率",

    // widget string (assets/js/widgets-lab-rates.js)
    "Eₐ from the gradient": "由斜率求得的 Eₐ",

    // widget string (assets/js/widgets-lab-rates.js)
    "Hide the model’s Eₐ": "隱藏模型的 Eₐ",

    // widget string (assets/js/widgets-lab-rates.js)
    "{g} K": "{g} K",

    // widget string (assets/js/widgets-lab-rates.js)
    "{e} kJ mol⁻¹": "{e} kJ mol⁻¹",

    // widget string (assets/js/widgets-lab-rates.js)
    "model’s Eₐ {a} kJ mol⁻¹; yours {b} kJ mol⁻¹; difference {p} %": "模型的 Eₐ 為 {a} kJ mol⁻¹；你的為 {b} kJ mol⁻¹；相差 {p} %",

    // widget string (assets/js/widgets-lab-rates.js)
    "model’s Eₐ {a} kJ mol⁻¹ (add the line to compare)": "模型的 Eₐ 為 {a} kJ mol⁻¹（加入直線以作比較）",

    // widget string (assets/js/widgets-lab-rates.js)
    "Hidden. Find Eₐ first, then compare.": "已隱藏。請先求出 Eₐ，然後比較。",

    // widget string (assets/js/widgets-lab-rates.js)
    "Graph of ln(1/t) against 1000/T for the temperature series. The points fall close to a straight line with a negative gradient.": "ln(1/t) 對 1000/T 的圖，數據來自溫度系列。各點接近一條斜率為負的直線。",

    // widget string (assets/js/widgets-lab-rates.js)
    "1/T / 10⁻³ K⁻¹": "1/T / 10⁻³ K⁻¹",

    // widget string (assets/js/widgets-lab-rates.js)
    "ln(1/t)": "ln(1/t)",

    // widget string (assets/js/widgets-lab-rates.js)
    "Temperature series: 50.0 cm³ of 0.100 mol dm⁻³ Na₂S₂O₃ each time": "溫度系列：每次使用 50.0 cm³ 0.100 mol dm⁻³ Na₂S₂O₃",

    // widget string (assets/js/widgets-lab-rates.js)
    "T / K": "T / K",

  }
});
