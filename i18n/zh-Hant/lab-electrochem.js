/* lab-electrochem — zh-Hant translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('zh-Hant', 'lab-electrochem', {
  strings: {

    // page title (browser tab)
    "Lab 16 Voltaic cells and electrolysis | IB Chem Lab": "實驗 16 伏打電池和電解 | IB Chem Lab",

    // Voltaic cells and electrolysis > page header > p
    "Lab 16 · Reactivity 3.2": "實驗 16 · Reactivity 3.2",

    // Voltaic cells and electrolysis > page header > h1
    "Voltaic cells and electrolysis": "伏打電池和電解",

    // Voltaic cells and electrolysis > page header > span
    "What can the voltage of a cell, and the change in mass of its electrodes, tell us about how readily metals lose electrons?": "電池的電壓和電極質量的變化，能告訴我們金屬有多容易失去電子嗎？",

    // What you need to be able to do > h2
    "What you need to be able to do": "你要做得到的事",

    // What you need to be able to do > p
    "This lab practises the skills behind Reactivity 3.2. Voltaic cells, the anode and cathode, the salt bridge and the activity series are SL and HL core. Standard electrode potentials, cell potentials, the electrolysis of an aqueous solution and electroplating are Additional HL, and they are marked HL below. Tick each item when you can do it without help.": "本實驗練習 Reactivity 3.2 背後的技能。伏打電池、陽極和陰極、鹽橋和活潑性序列屬於 SL 和 HL 核心內容。標準電極電勢、電池電勢、水溶液的電解和電鍍屬於 Additional HL，下文以 HL 標示。能不靠協助自行做到某一項時，就把它剔選。",

    // What you need to be able to do > checklist > span
    "Plan a voltaic cell experiment: name the independent, dependent and controlled variables, and give real safety precautions.": "策劃伏打電池實驗：指出自變量、應變量和控制變量，並寫出切實可行的安全措施。",

    // What you need to be able to do > checklist > span
    "Describe how a cell is built from two half-cells, a salt bridge and a voltmeter, and read the voltmeter with the correct sign.": "描述如何以兩個半電池、一條鹽橋和一個電壓計組成電池，並正確讀出電壓計讀數的正負號。",

    // What you need to be able to do > checklist > span
    "Rank metals in order of reactivity from the cell voltages and the direction of electron flow.": "根據電池電壓和電子流動的方向，把金屬按活潑性排序。",

    // What you need to be able to do > checklist > span
    "Identify the anode and cathode, give their signs, and write the half-equation at each.": "找出陽極和陰極，寫出它們的正負極性，並寫出各電極的半方程式。",

    // What you need to be able to do > checklist > span
    "Explain the role of the salt bridge, and what the voltmeter shows without one.": "解釋鹽橋的作用，以及沒有鹽橋時電壓計會顯示甚麼。",

    // What you need to be able to do > checklist > span
    "State the uncertainty of a voltmeter reading and work out a percentage uncertainty and a percentage difference.": "寫出電壓計讀數的不確定度，並計算百分不確定度和百分差異。",

    // What you need to be able to do > checklist > span
    "Identify random and systematic errors in the method and suggest realistic improvements.": "找出方法中的隨機誤差和系統誤差，並提出切實可行的改善方法。",

    // What you need to be able to do > checklist > Additional HL > span
    "Calculate E<sup>⦵</sup><sub>cell</sub> from textbook standard electrode potentials and compare it with the measured voltage.": "根據課本的標準電極電勢計算 E<sup>⦵</sup><sub>cell</sub>，並與測量所得的電壓比較。",

    // What you need to be able to do > checklist > Additional HL > span
    "Deduce the products of electrolysing copper(II) sulfate solution with copper and with graphite electrodes.": "推斷以銅電極和石墨電極電解硫酸銅(II)溶液時的產物。",

    // What you need to be able to do > checklist > Additional HL > span
    "Compare the mass gained by the cathode with the mass lost by the anode, and judge the difference against the uncertainty of the balance.": "比較陰極增加的質量和陽極減少的質量，並對照天平的不確定度判斷兩者的差異。",

    // The chemistry behind it > data-toc attribute
    // The chemistry behind it > h2
    "The chemistry behind it": "背後的化學",

    // The chemistry behind it > p
    "A metal that is more reactive loses electrons more readily. If you put two different metals in solutions of their own ions and connect them, the more reactive metal pushes electrons round the circuit towards the less reactive one. The voltmeter measures how strongly it pushes. A bigger gap in reactivity gives a bigger voltage.": "較活潑的金屬較容易失去電子。把兩種不同的金屬分別放入含有它們自身離子的溶液，再把它們連接起來，較活潑的金屬會推動電子沿電路流向較不活潑的金屬。電壓計量度的就是這股推動力的大小。兩種金屬的活潑性相差越大，電壓就越大。",

    // The chemistry behind it > p
    "In every cell the <dfn data-def=\"The electrode where oxidation takes place.\">anode</dfn> is where oxidation happens and the <dfn data-def=\"The electrode where reduction takes place.\">cathode</dfn> is where reduction happens. In a voltaic cell the anode is the negative electrode and the cathode is the positive one. For zinc and copper:": "在每一種電池中，<dfn data-def=\"發生氧化的電極。\">陽極 <span class=\"en-term\">(anode)</span></dfn>是發生氧化的地方，<dfn data-def=\"發生還原的電極。\">陰極 <span class=\"en-term\">(cathode)</span></dfn>是發生還原的地方。在伏打電池中，陽極是負極，陰極是正極。以鋅和銅為例：",

    // The chemistry behind it > data-def attribute
    "The electrode where oxidation takes place.": "發生氧化的電極。",

    // The chemistry behind it > data-def attribute
    "The electrode where reduction takes place.": "發生還原的電極。",

    // The chemistry behind it > li
    "anode (−): <span class=\"chem\">Zn(s) -&gt; Zn^2+(aq) + 2e-</span>": "陽極 (−)：<span class=\"chem\">Zn(s) -&gt; Zn^2+(aq) + 2e-</span>",

    // The chemistry behind it > li
    "cathode (+): <span class=\"chem\">Cu^2+(aq) + 2e- -&gt; Cu(s)</span>": "陰極 (+)：<span class=\"chem\">Cu^2+(aq) + 2e- -&gt; Cu(s)</span>",

    // The chemistry behind it > p
    "Electrons travel through the wire from the anode to the cathode. The <dfn data-def=\"A strip of filter paper or a tube holding an ionic solution such as KNO3(aq) that joins two half-cells and lets ions move between them.\">salt bridge</dfn> lets ions move so that each beaker stays electrically neutral: anions drift towards the anode half-cell and cations towards the cathode half-cell. Without it the current stops almost at once.": "電子經導線由陽極流向陰極。<dfn data-def=\"一條濾紙或一根管，載有離子溶液（例如 KNO3(aq)），連接兩個半電池，讓離子在兩者之間移動。\">鹽橋 <span class=\"en-term\">(salt bridge)</span></dfn>讓離子得以移動，使每個燒杯保持電中性：陰離子移向陽極半電池，陽離子移向陰極半電池。沒有鹽橋，電流幾乎立刻停止。",

    // The chemistry behind it > data-def attribute
    "A strip of filter paper or a tube holding an ionic solution such as KNO3(aq) that joins two half-cells and lets ions move between them.": "一條濾紙或一根管，載有離子溶液（例如 KNO3(aq)），連接兩個半電池，讓離子在兩者之間移動。",

    // The chemistry behind it > p
    "A digital voltmeter has a very high resistance, so it measures the voltage of the cell while hardly any current flows. It shows a positive reading when its red (+) lead is on the positive electrode (the cathode) and a negative reading when the leads are the other way round. The sign tells you which electrode is the anode.": "數字電壓計的電阻很高，所以量度電池電壓時幾乎沒有電流通過。當它的紅色 (+) 導線接在正極（陰極）上，讀數為正；當導線接反，讀數為負。從讀數的正負號，你就知道哪一個電極是陽極。",

    // The chemistry behind it > p
    "For the full story, see <a href=\"../topics/r3-2.html#cells\">anode, cathode and primary cells</a> and <a href=\"../topics/r3-2.html#activity\">the activity series</a> in Reactivity 3.2.": "詳細內容，請參閱 Reactivity 3.2 中的<a href=\"../topics/r3-2.html#cells\">陽極、陰極和原電池</a>和<a href=\"../topics/r3-2.html#activity\">活潑性序列</a>。",

    // The chemistry behind it > common mistake > p
    "The size of the electrodes does not set the voltage of the cell: a bigger zinc strip does not give a bigger reading. The voltage depends on which metals are used (and on the concentrations of the solutions). A bigger strip lets a bigger <em>current</em> flow, which is a different thing.": "電極的大小並不決定電池的電壓：較大的鋅片不會使讀數較大。電壓取決於所用的金屬（以及溶液的濃度）。較大的金屬片只是讓較大的<em>電流</em>得以通過，這是另一回事。",

    // The chemistry behind it > Additional HL > h3
    "Putting a number on reactivity: standard electrode potentials": "用數值表示活潑性：標準電極電勢",

    // The chemistry behind it > Additional HL > p
    "At HL each half-cell has a <dfn data-def=\"The potential of a half-cell measured against the standard hydrogen electrode (0.00 V) under standard conditions: 1.0 mol dm-3 ions, 298 K, 100 kPa.\">standard electrode potential</dfn>, E<sup>⦵</sup>, written for the reduction half-equation. The more negative E<sup>⦵</sup> is, the more readily the metal is oxidized. For two half-cells:": "在 HL，每個半電池都有一個<dfn data-def=\"在標準條件下，半電池相對於標準氫電極 (0.00 V) 量度所得的電勢：離子濃度 1.0 mol dm-3、298 K、100 kPa。\">標準電極電勢 <span class=\"en-term\">(standard electrode potential)</span></dfn> E<sup>⦵</sup>，是按還原半方程式寫出的。E<sup>⦵</sup> 越負，金屬越容易被氧化。對於兩個半電池：",

    // The chemistry behind it > Additional HL > data-def attribute
    "The potential of a half-cell measured against the standard hydrogen electrode (0.00 V) under standard conditions: 1.0 mol dm-3 ions, 298 K, 100 kPa.": "在標準條件下，半電池相對於標準氫電極 (0.00 V) 量度所得的電勢：離子濃度 1.0 mol dm-3、298 K、100 kPa。",

    // The chemistry behind it > equation > Additional HL > maths line
    "E<sup>⦵</sup><sub>cell</sub> = E<sup>⦵</sup>(cathode) − E<sup>⦵</sup>(anode)": "E<sup>⦵</sup><sub>cell</sub> = E<sup>⦵</sup>(陰極) − E<sup>⦵</sup>(陽極)",

    // The chemistry behind it > equation > Additional HL > dt
    "E⦵(cathode)": "E⦵(陰極)",

    // The chemistry behind it > equation > Additional HL > dd
    "the more positive standard electrode potential <span class=\"unit\">V</span>": "較正的標準電極電勢 <span class=\"unit\">V</span>",

    // The chemistry behind it > equation > Additional HL > dt
    "E⦵(anode)": "E⦵(陽極)",

    // The chemistry behind it > equation > Additional HL > dd
    "the more negative standard electrode potential <span class=\"unit\">V</span>": "較負的標準電極電勢 <span class=\"unit\">V</span>",

    // The chemistry behind it > table > Additional HL > caption
    "Textbook standard electrode potentials used in this lab": "本實驗使用的課本標準電極電勢",

    // The chemistry behind it > table > Additional HL > th
    "Half-equation": "半方程式",

    // The chemistry behind it > table > Additional HL > td
    "<span class=\"chem\">Mg^2+(aq) + 2e- &lt;=&gt; Mg(s)</span>": "<span class=\"chem\">Mg^2+(aq) + 2e- &lt;=&gt; Mg(s)</span>",

    // The chemistry behind it > table > Additional HL > td
    "<span class=\"chem\">Zn^2+(aq) + 2e- &lt;=&gt; Zn(s)</span>": "<span class=\"chem\">Zn^2+(aq) + 2e- &lt;=&gt; Zn(s)</span>",

    // The chemistry behind it > table > Additional HL > td
    "<span class=\"chem\">Fe^2+(aq) + 2e- &lt;=&gt; Fe(s)</span>": "<span class=\"chem\">Fe^2+(aq) + 2e- &lt;=&gt; Fe(s)</span>",

    // The chemistry behind it > table > Additional HL > td
    "<span class=\"chem\">Cu^2+(aq) + 2e- &lt;=&gt; Cu(s)</span>": "<span class=\"chem\">Cu^2+(aq) + 2e- &lt;=&gt; Cu(s)</span>",

    // The chemistry behind it > table > Additional HL > td
    "<span class=\"chem\">Ag+(aq) + e- &lt;=&gt; Ag(s)</span>": "<span class=\"chem\">Ag+(aq) + e- &lt;=&gt; Ag(s)</span>",

    // The chemistry behind it > Additional HL > p
    "These are textbook values. They apply to 1.0 mol dm<sup>−3</sup> solutions at 298 K. A real cell in a school laboratory is never exactly at standard conditions, so you expect the reading to be close to the textbook difference, but not the same. The order is the same as the activity series: Mg, Zn, Fe, Cu, Ag.": "這些是課本的數值，適用於 1.0 mol dm<sup>−3</sup> 的溶液和 298 K。學校實驗室裏的真實電池從來不是剛好處於標準條件，所以你預期讀數會接近課本的數值之差，但不會完全相同。次序與活潑性序列相同：Mg、Zn、Fe、Cu、Ag。",

    // The chemistry behind it > Additional HL > p
    "Electrolysis of an aqueous solution is also HL (<a href=\"../topics/r3-2h.html#aqueous\">Reactivity 3.2.15</a>, <a href=\"../topics/r3-2h.html#electroplating\">3.2.16</a>). With a copper anode in copper(II) sulfate solution, the anode itself is oxidized, and copper moves from the anode to the cathode. The solution does not change.": "水溶液的電解也屬於 HL（<a href=\"../topics/r3-2h.html#aqueous\">Reactivity 3.2.15</a>、<a href=\"../topics/r3-2h.html#electroplating\">3.2.16</a>）。在硫酸銅(II)溶液中以銅作陽極時，陽極本身會被氧化，銅由陽極移到陰極，而溶液不會改變。",

    // The chemistry behind it > Additional HL > li
    "cathode (−): <span class=\"chem\">Cu^2+(aq) + 2e- -&gt; Cu(s)</span>": "陰極 (−)：<span class=\"chem\">Cu^2+(aq) + 2e- -&gt; Cu(s)</span>",

    // The chemistry behind it > Additional HL > li
    "anode (+): <span class=\"chem\">Cu(s) -&gt; Cu^2+(aq) + 2e-</span>": "陽極 (+)：<span class=\"chem\">Cu(s) -&gt; Cu^2+(aq) + 2e-</span>",

    // The chemistry behind it > Additional HL > p
    "In an electrolytic cell the signs are the other way round from a voltaic cell: the anode is positive and the cathode is negative. The oxidation and reduction processes are still at the same electrodes.": "在電解池中，正負極性與伏打電池相反：陽極是正極，陰極是負極。氧化和還原仍然發生在原來的電極上。",

    // The chemistry behind it > key idea > p
    "Concentration matters, but only as a trend at this level. Making the ion solution at the cathode more dilute makes the cell voltage a little lower, and making the solution at the anode more dilute raises it a little. The equation that gives the exact change is not in the IB course. Try it in the rig and see the trend.": "濃度有影響，但在這個程度只需要知道趨勢。把陰極一方的離子溶液稀釋，電池電壓會稍為降低；把陽極一方的溶液稀釋，電壓會稍為升高。IB 課程不要求用方程精確計算這個變化。在實驗裝置中試試，看看這個趨勢。",

    // Aim, variables and safety > data-toc attribute
    // Aim, variables and safety > h2
    "Aim, variables and safety": "目的、變量和安全",

    // Aim, variables and safety > p
    "<strong>Aim:</strong> to measure the voltage of voltaic cells made from pairs of metals, to put the metals in order of reactivity, and to identify the anode and cathode of each cell. <span data-level=\"ahl\">At HL: to compare the voltages with the textbook standard electrode potentials, and to electrolyse copper(II) sulfate solution with copper electrodes and compare the mass gained by the cathode with the mass lost by the anode.</span>": "<strong>目的：</strong>量度由不同金屬配對組成的伏打電池的電壓，把金屬按活潑性排序，並找出每個電池的陽極和陰極。<span data-level=\"ahl\">在 HL：把電壓與課本的標準電極電勢比較，並以銅電極電解硫酸銅(II)溶液，比較陰極增加的質量和陽極減少的質量。</span>",

    // Aim, variables and safety > table > caption
    "Variables: voltaic cells": "變量：伏打電池",

    // Aim, variables and safety > table > th
    // Aim, variables and safety > table > Additional HL > th
    "Type": "類別",

    // Aim, variables and safety > table > th
    // Aim, variables and safety > table > Additional HL > th
    "Variable": "變量",

    // Aim, variables and safety > table > th
    // Aim, variables and safety > table > Additional HL > th
    "How it is measured or kept the same": "如何量度或保持不變",

    // Aim, variables and safety > table > th
    // Aim, variables and safety > table > Additional HL > th
    "Independent": "自變量",

    // Aim, variables and safety > table > td
    "the pair of metals in the two half-cells": "兩個半電池中的一對金屬",

    // Aim, variables and safety > table > td
    "five metals, so ten possible pairs": "五種金屬，共有十種可能的配對",

    // Aim, variables and safety > table > th
    // Aim, variables and safety > table > Additional HL > th
    "Dependent": "應變量",

    // Aim, variables and safety > table > td
    "cell voltage, and which electrode is positive": "電池電壓，以及哪一個電極是正極",

    // Aim, variables and safety > table > td
    "digital voltmeter (±0.01 V); the sign of the reading": "數字電壓計 (±0.01 V)；讀數的正負號",

    // Aim, variables and safety > table > th
    // Aim, variables and safety > table > Additional HL > th
    "Controlled": "控制變量",

    // Aim, variables and safety > table > td
    "concentration of every ion solution": "每種離子溶液的濃度",

    // Aim, variables and safety > table > td
    "1.0 mol dm<sup>−3</sup>, from the same stock solutions": "1.0 mol dm<sup>−3</sup>，取自相同的儲備溶液",

    // Aim, variables and safety > table > td
    "temperature": "溫度",

    // Aim, variables and safety > table > td
    "room temperature, with solutions that have stood together in the room": "室溫，溶液已一起放在室內一段時間",

    // Aim, variables and safety > table > td
    "salt bridge, and the state of the electrodes": "鹽橋，以及電極的狀況",

    // Aim, variables and safety > table > td
    "a fresh strip of filter paper soaked in KNO<sub>3</sub>(aq) each time; electrodes rubbed with emery paper and rinsed": "每次使用一條浸過 KNO<sub>3</sub>(aq) 的新濾紙條；電極用砂紙擦過並沖洗",

    // Aim, variables and safety > table > td
    "volume of solution, same voltmeter, same time before reading": "溶液的體積、同一個電壓計、讀數前等待的時間相同",

    // Aim, variables and safety > table > td
    "about 50 cm<sup>3</sup> in each 100 cm<sup>3</sup> beaker; wait for a steady reading": "每個 100 cm<sup>3</sup> 燒杯盛約 50 cm<sup>3</sup>；等待讀數穩定",

    // Aim, variables and safety > table > Additional HL > caption
    "Variables: electrolysis of copper(II) sulfate solution (HL)": "變量：電解硫酸銅(II)溶液 (HL)",

    // Aim, variables and safety > table > Additional HL > td
    "the anode material (copper or graphite), or the time": "陽極的物料（銅或石墨），或時間",

    // Aim, variables and safety > table > Additional HL > td
    "change one at a time": "每次只改變一個",

    // Aim, variables and safety > table > Additional HL > td
    "mass gained by the cathode and mass lost by the anode": "陰極增加的質量和陽極減少的質量",

    // Aim, variables and safety > table > Additional HL > td
    "balance (±0.01 g, or ±0.001 g if available), before and after": "天平 (±0.01 g，如有則用 ±0.001 g)，前後各稱一次",

    // Aim, variables and safety > table > Additional HL > td
    "current": "電流",

    // Aim, variables and safety > table > Additional HL > td
    "ammeter, adjusted with a variable resistor; read it every few minutes and take the mean": "用安培計量度，並以可變電阻器調節；每隔數分鐘讀一次，再取平均值",

    // Aim, variables and safety > table > Additional HL > td
    "time": "時間",

    // Aim, variables and safety > table > Additional HL > td
    "stopwatch": "停錶",

    // Aim, variables and safety > table > Additional HL > td
    "electrolyte and the depth of the electrodes": "電解質和電極浸入的深度",

    // Aim, variables and safety > table > Additional HL > td
    "the same solution and the same depth each time": "每次使用相同的溶液和相同的深度",

    // Aim, variables and safety > table > Additional HL > td
    "how the electrodes are cleaned and dried before weighing": "稱量前如何清潔和弄乾電極",

    // Aim, variables and safety > table > Additional HL > td
    "rinse, then dry in the same way every time": "沖洗，然後每次都以相同的方法弄乾",

    // Aim, variables and safety > h3
    "Equipment": "器材",

    // Aim, variables and safety > li
    "Metal strips: magnesium ribbon, zinc, iron, copper and (if available) silver, about 1 cm × 5 cm; emery paper": "金屬片：鎂帶、鋅、鐵、銅，以及（如有）銀，約 1 cm × 5 cm；砂紙",

    // Aim, variables and safety > li
    "Solutions at 1.0 mol dm<sup>−3</sup> of the nitrates or sulfates of the metals, in 100 cm<sup>3</sup> beakers; 1.0 mol dm<sup>−3</sup> potassium nitrate for the salt bridge; strips of filter paper": "這些金屬的硝酸鹽或硫酸鹽溶液，濃度 1.0 mol dm<sup>−3</sup>，盛於 100 cm<sup>3</sup> 燒杯中；製作鹽橋用的 1.0 mol dm<sup>−3</sup> 硝酸鉀溶液；濾紙條",

    // Aim, variables and safety > li
    "Digital voltmeter, two leads with crocodile clips": "數字電壓計，兩條附鱷魚夾的導線",

    // Aim, variables and safety > Additional HL > li
    "Two copper foil electrodes of about 6–7 g each (and a graphite rod), copper(II) sulfate solution, a DC supply of about 6 V, an ammeter, a variable resistor, a stopwatch, a balance, propanone for drying": "兩塊銅箔電極，每塊約 6–7 g（以及一根石墨棒）、硫酸銅(II)溶液、約 6 V 的直流電源、安培計、可變電阻器、停錶、天平、用來弄乾的丙酮",

    // Aim, variables and safety > p
    "Wear eye protection. Copper(II) sulfate solution is harmful and bad for aquatic life, and silver nitrate is corrosive and stains skin and clothes black, so avoid skin contact and wash your hands afterwards. Collect used solutions for disposal: do not pour metal-ion solutions down the sink. Magnesium ribbon is safe to handle but must be kept away from flames. Do not make the salt bridge from potassium chloride if silver ions are present: white silver chloride would form in the paper. Only use the supply at the voltage your teacher gives; do not short-circuit it. Propanone is highly flammable: dry the electrodes away from flames and with a small amount only.": "要戴上護眼罩。硫酸銅(II)溶液有害，並對水生生物有害；硝酸銀有腐蝕性，會把皮膚和衣物染黑，所以要避免接觸皮膚，事後洗手。把用過的溶液收集起來處理：不要把含金屬離子的溶液倒進水槽。鎂帶可以安全地用手拿，但必須遠離火焰。如果有銀離子，不要用氯化鉀製作鹽橋：濾紙中會形成白色的氯化銀。只可使用老師指定電壓的電源，不要使它短路。丙酮極易燃：要遠離火焰弄乾電極，而且只用少量。",

    // Method > h2
    "Method": "實驗步驟",

    // Method > h3
    "Part A: voltaic cells": "A 部分：伏打電池",

    // Method > li
    "Rub each metal strip with emery paper and rinse it. <em>Why:</em> a layer of oxide on the metal (especially on magnesium) would act as a barrier and lower the voltage.": "用砂紙擦每一塊金屬片，然後沖洗。<em>原因：</em>金屬上的氧化物層（尤其是鎂）會成為屏障，使電壓降低。",

    // Method > li
    "Pour about 50 cm<sup>3</sup> of each 1.0 mol dm<sup>−3</sup> solution into its own beaker, and dip the matching metal in it.": "把每種 1.0 mol dm<sup>−3</sup> 的溶液各倒約 50 cm<sup>3</sup> 到單獨的燒杯，再把相應的金屬浸入其中。",

    // Method > li
    "Soak a strip of filter paper in potassium nitrate solution and bend it so that each end dips into a different beaker. <em>Why:</em> ions can now move between the beakers, and the circuit is complete.": "把一條濾紙浸在硝酸鉀溶液中，然後把它彎曲，使兩端各浸入不同的燒杯。<em>原因：</em>這樣離子就可以在兩個燒杯之間移動，電路也就完整了。",

    // Method > li
    "Connect the voltmeter, with the red lead on one metal and the black lead on the other. Note which metal has the red lead.": "連接電壓計，紅色導線接在一塊金屬上，黑色導線接在另一塊上。記下哪一塊金屬接了紅色導線。",

    // Method > li
    "Wait for the reading to settle, then record the voltage with its sign. <em>Why:</em> the sign tells you which electrode is positive.": "等待讀數穩定，然後記錄電壓及其正負號。<em>原因：</em>正負號顯示哪一個電極是正極。",

    // Method > li
    "Repeat for the other pairs. Use a fresh salt bridge each time, and repeat each pair at least three times.": "對其他配對重複實驗。每次使用新的鹽橋，並把每一對至少重複三次。",

    // Method > li
    "Optional: remove the salt bridge and note the reading. Repeat one pair with a more dilute solution on one side and note the change.": "選做：移去鹽橋並記下讀數。取其中一對，把一邊換成較稀的溶液重做，並記下變化。",

    // Method > Additional HL > h3
    "Part B: electrolysis of copper(II) sulfate (HL)": "B 部分：電解硫酸銅(II) (HL)",

    // Method > Additional HL > li
    "Clean two copper electrodes with emery paper, rinse them with water and then propanone, dry them and weigh each one. Mark the cathode. <em>Why:</em> a clean, dry electrode gives a reliable starting mass.": "用砂紙擦淨兩個銅電極，先用水沖洗，再用丙酮沖洗，弄乾後逐一稱量。標記陰極。<em>原因：</em>清潔乾燥的電極才能提供可靠的起始質量。",

    // Method > Additional HL > li
    "Set up the circuit: DC supply, ammeter and variable resistor in series with the cell. The electrode on the negative terminal is the cathode. Both electrodes dip into the solution to the same depth, without touching.": "裝置電路：直流電源、安培計和可變電阻器與電解池串聯。連接負極接線柱的電極是陰極。兩個電極浸入溶液的深度相同，並且互不接觸。",

    // Method > Additional HL > li
    "Switch on and adjust the resistor so that the ammeter reads about 0.40 A. Start the stopwatch. Read the current every few minutes and keep it steady.": "接通電源，調節電阻器，使安培計讀數約為 0.40 A。開始計時。每隔數分鐘讀一次電流，並保持電流穩定。",

    // Method > Additional HL > li
    "After 20 minutes switch off. Remove both electrodes carefully, rinse them gently with water, then with propanone, and dry them. <em>Why:</em> a damp electrode would weigh too much.": "20 分鐘後切斷電源。小心取出兩個電極，用水輕輕沖洗，再用丙酮沖洗，然後弄乾。<em>原因：</em>潮濕的電極稱起來會偏重。",

    // Method > Additional HL > li
    "Weigh each electrode again. Record the changes. Note what you see at each electrode and the colour of the solution.": "再次稱量每個電極，記錄變化。記下每個電極上的現象和溶液的顏色。",

    // Run the experiment > data-toc attribute
    // Run the experiment > h2
    "Run the experiment": "進行實驗",

    // Run the experiment > p
    "Choose the metals and the concentration for each half-cell, then press Take reading. The voltmeter is a digital meter with an uncertainty of ±0.01 V. Each run has its own small, hidden differences in the electrodes and solutions, just as in a real lab, so a new run gives slightly different readings.": "為每個半電池選擇金屬和濃度，然後按「記錄讀數」。電壓計是數字式的，不確定度為 ±0.01 V。就像在真實的實驗室一樣，每次實驗的電極和溶液都有各自隱藏的細微差異，所以重新做一次會得到稍為不同的讀數。",

    // Run the experiment > widget > data-title attribute
    "Voltaic cell rig": "伏打電池實驗裝置",

    // Run the experiment > widget > figcaption
    "Press “Show analysis” to see which electrode is positive and which is negative, with the order of reactivity so far. “Swap voltmeter leads” changes the sign of the reading. The model is simplified: each run has hidden surface and solution effects, and the voltmeter has a little noise. The graph and the comparison columns are for HL.": "按「顯示分析」，可以看到哪個電極是正極、哪個是負極，以及目前為止得出的活潑性次序。「對調電壓計導線」會改變讀數的正負號。這個模型是簡化的：每次實驗都有隱藏的表面效應和溶液效應，電壓計也有少量雜訊。圖表和比較欄屬於 HL。",

    // Run the experiment > h3
    // Run the experiment > Additional HL > h3
    "Runs to try": "可以嘗試的實驗",

    // Run the experiment > li
    "Zinc and copper at 1.0 mol dm<sup>−3</sup>, with a salt bridge. Take three readings. Which electrode is positive?": "鋅和銅，濃度 1.0 mol dm<sup>−3</sup>，使用鹽橋。記錄三個讀數。哪個電極是正極？",

    // Run the experiment > li
    "Swap the voltmeter leads and take a reading. What changes, and what stays the same?": "對調電壓計導線，再記錄一個讀數。甚麼改變了，甚麼沒有改變？",

    // Run the experiment > li
    "Remove the salt bridge. What does the voltmeter show, and why?": "移去鹽橋。電壓計顯示甚麼？為甚麼？",

    // Run the experiment > li
    "Take readings for as many pairs as you can at 1.0 mol dm<sup>−3</sup> and use them to put all five metals in order.": "盡量為多對金屬記錄濃度 1.0 mol dm<sup>−3</sup> 時的讀數，並用這些讀數把五種金屬排序。",

    // Run the experiment > li
    "Zinc and copper again, with the copper solution diluted to 0.010 mol dm<sup>−3</sup>. Does the voltage go up or down?": "再次使用鋅和銅，但把銅溶液稀釋至 0.010 mol dm<sup>−3</sup>。電壓上升還是下降？",

    // Run the experiment > li
    "Copper in both beakers, with 1.0 mol dm<sup>−3</sup> on one side and 0.010 mol dm<sup>−3</sup> on the other. What do you notice?": "兩個燒杯都用銅，一邊是 1.0 mol dm<sup>−3</sup>，另一邊是 0.010 mol dm<sup>−3</sup>。你注意到甚麼？",

    // Run the experiment > Additional HL > h3
    "Electrolysis with copper electrodes (HL)": "以銅電極電解 (HL)",

    // Run the experiment > Additional HL > p
    "Choose the current, the time and the balance, start the electrolysis, then remove, dry and weigh both electrodes. The model is simplified. The clock runs faster than real time.": "選擇電流、時間和天平，開始電解，然後取出、弄乾並稱量兩個電極。這個模型是簡化的。時鐘走得比真實時間快。",

    // Run the experiment > widget > Additional HL > data-title attribute
    "Electrolysis rig": "電解實驗裝置",

    // Run the experiment > widget > Additional HL > figcaption
    "The mass before and after is given with the resolution of the balance you choose. Try a damp electrode, a graphite anode and the more precise balance, and compare the points on the graph with the line where gain equals loss.": "前後質量的位數按你選用的天平的解像度給出。試試潮濕的電極、石墨陽極和較精密的天平，並把圖中的點與「增加 = 減少」的直線比較。",

    // Run the experiment > Additional HL > li
    "Copper anode, about 0.40 A, 20 minutes, dried fully. Compare the mass gained with the mass lost.": "銅陽極，約 0.40 A，20 分鐘，完全弄乾。比較增加的質量和減少的質量。",

    // Run the experiment > Additional HL > li
    "Repeat with the balance reading to 0.001 g. How does the agreement look now?": "用讀數至 0.001 g 的天平重做。兩者的吻合程度現在如何？",

    // Run the experiment > Additional HL > li
    "Weigh the electrodes while damp. What happens to the masses?": "在電極潮濕時稱量。質量有甚麼變化？",

    // Run the experiment > Additional HL > li
    "Use a graphite anode. What happens at the anode, to the anode mass, and to the colour of the solution?": "使用石墨陽極。陽極上發生甚麼？陽極的質量和溶液的顏色有甚麼變化？",

    // Run the experiment > key idea > p
    "The sign of the voltmeter reading depends on how the leads are connected, so always write down which metal has the red lead. A negative reading is not wrong: it means the red lead is on the negative electrode (the anode).": "電壓計讀數的正負號取決於導線的連接方式，所以一定要寫下哪一塊金屬接了紅色導線。負讀數並不是錯：它表示紅色導線接在負極（陽極）上。",

    // Processing the data > data-toc attribute
    // Processing the data > h2
    "Processing the data": "處理數據",

    // Processing the data > p
    "To find the order of reactivity, take each cell in turn. The electrode with the positive reading for the red lead is the cathode: that metal is less reactive. The other electrode is the anode: that metal is more reactive. Then put the metals in a chain.": "要找出活潑性次序，逐個電池分析。紅色導線讀數為正的電極是陰極：那種金屬較不活潑。另一個電極是陽極：那種金屬較活潑。然後把金屬排成一列。",

    // Processing the data > table > caption
    "Cells with 1.0 mol dm<sup>−3</sup> solutions and a salt bridge (voltmeter ±0.01 V)": "使用 1.0 mol dm<sup>−3</sup> 溶液和鹽橋的電池（電壓計 ±0.01 V）",

    // Processing the data > table > th
    "Red lead on": "紅色導線接在",

    // Processing the data > table > th
    "Black lead on": "黑色導線接在",

    // Processing the data > table > th
    "Reading / V": "讀數 / V",

    // Processing the data > table > td
    "Zn": "Zn",

    // Processing the data > table > td
    "Cu": "Cu",

    // Processing the data > table > td
    "Ag": "Ag",

    // Processing the data > table > td
    "Fe": "Fe",

    // Processing the data > worked example > h3
    "Ranking four metals from voltmeter readings": "根據電壓計讀數為四種金屬排序",

    // Processing the data > worked example > p
    "Use the table above. For each cell, identify the anode and the cathode. Then give the order of reactivity of Zn, Fe, Cu and Ag, most reactive first.": "使用上表。找出每個電池的陽極和陰極，然後寫出 Zn、Fe、Cu 和 Ag 的活潑性次序，最活潑的排最先。",

    // Processing the data > worked example > data-title attribute
    "Read the sign": "讀出正負號",

    // Processing the data > worked example > p
    "A positive reading means the red lead is on the positive electrode (cathode). A negative reading means it is on the negative electrode (anode).": "讀數為正，表示紅色導線接在正極（陰極）上。讀數為負，表示紅色導線接在負極（陽極）上。",

    // Processing the data > worked example > maths line
    "Zn/Cu −1.06 V: red on Zn, negative, so Zn is the anode and Cu is the cathode": "Zn/Cu −1.06 V：紅色導線接在 Zn 上，讀數為負，所以 Zn 是陽極，Cu 是陰極",

    // Processing the data > worked example > maths line
    "Cu/Ag −0.45 V: Cu is the anode, Ag is the cathode": "Cu/Ag −0.45 V：Cu 是陽極，Ag 是陰極",

    // Processing the data > worked example > maths line
    "Fe/Zn +0.30 V: red on Fe, positive, so Fe is the cathode and Zn is the anode": "Fe/Zn +0.30 V：紅色導線接在 Fe 上，讀數為正，所以 Fe 是陰極，Zn 是陽極",

    // Processing the data > worked example > maths line
    "Fe/Cu −0.76 V: Fe is the anode, Cu is the cathode": "Fe/Cu −0.76 V：Fe 是陽極，Cu 是陰極",

    // Processing the data > worked example > data-title attribute
    "The anode metal is more reactive": "陽極的金屬較活潑",

    // Processing the data > worked example > p
    "The metal that is oxidized more readily is the more reactive one, so it is the anode.": "較容易被氧化的金屬較活潑，所以它是陽極。",

    // Processing the data > worked example > data-title attribute
    "Make one chain": "排成一列",

    // Processing the data > worked example > p
    "Link the pairs so that each metal appears once.": "把各對金屬連接起來，使每種金屬只出現一次。",

    // Processing the data > worked example > data-title attribute
    "Check against the sizes": "對照數值大小核對",

    // Processing the data > worked example > p
    "The bigger the gap in reactivity, the bigger the voltage.": "活潑性相差越大，電壓越大。",

    // Processing the data > worked example > maths line
    "Zn–Cu (1.06 V) is bigger than Fe–Cu (0.76 V), as Zn is further from Cu than Fe is": "Zn–Cu (1.06 V) 大於 Fe–Cu (0.76 V)，因為 Zn 與 Cu 的距離比 Fe 與 Cu 的距離更遠",

    // Processing the data > worked example > p
    "Order of reactivity: <b>Zn &gt; Fe &gt; Cu &gt; Ag</b>. In each cell the more reactive metal is the anode (negative), and electrons flow through the wire from it to the less reactive metal.": "活潑性次序：<b>Zn &gt; Fe &gt; Cu &gt; Ag</b>。在每個電池中，較活潑的金屬是陽極（負極），電子經導線從它流向較不活潑的金屬。",

    // Processing the data > common mistake > p
    "Do not say “electrons flow through the salt bridge”, and do not choose the cathode by its reading alone without the lead position. Electrons go through the wire. Ions go through the salt bridge.": "不要說「電子流經鹽橋」，也不要只憑讀數而不看導線的位置就判定陰極。電子經過導線，離子經過鹽橋。",

    // Processing the data > try it > p
    "An iron–copper cell with a salt bridge gives a reading of 0.74 V on a voltmeter with an uncertainty of ±0.01 V. Calculate the percentage uncertainty of the reading.": "一個附有鹽橋的鐵銅電池，在不確定度為 ±0.01 V 的電壓計上讀數為 0.74 V。計算該讀數的百分不確定度。",

    // Processing the data > try it > li
    "Percentage uncertainty = absolute uncertainty ÷ reading × 100.": "百分不確定度 = 絕對不確定度 ÷ 讀數 × 100。",

    // Processing the data > try it > maths line
    "% uncertainty = 0.01 ÷ 0.74 × 100 = 1.35 %": "百分不確定度 = 0.01 ÷ 0.74 × 100 = 1.35 %",

    // Processing the data > try it > p
    "About 1.4 %. Quote the reading as 0.74 ± 0.01 V.": "約 1.4 %。讀數寫作 0.74 ± 0.01 V。",

    // Processing the data > Additional HL > h3
    "Comparing with the textbook values (HL)": "與課本數值比較 (HL)",

    // Processing the data > worked example > Additional HL > h3
    "Zinc–copper: measured against textbook": "鋅銅電池：測量值與課本值比較",

    // Processing the data > worked example > Additional HL > p
    "Four readings of a zinc–copper cell with 1.0 mol dm<sup>−3</sup> solutions are 1.05 V, 1.07 V, 1.06 V and 1.06 V (voltmeter ±0.01 V). Use E<sup>⦵</sup>(Cu<sup>2+</sup>/Cu) = +0.34 V and E<sup>⦵</sup>(Zn<sup>2+</sup>/Zn) = −0.76 V (textbook values). Calculate the percentage difference from the textbook cell potential and say whether random uncertainty explains it.": "使用 1.0 mol dm<sup>−3</sup> 溶液的鋅銅電池，四個讀數為 1.05 V、1.07 V、1.06 V 和 1.06 V（電壓計 ±0.01 V）。取 E<sup>⦵</sup>(Cu<sup>2+</sup>/Cu) = +0.34 V 和 E<sup>⦵</sup>(Zn<sup>2+</sup>/Zn) = −0.76 V（課本數值）。計算與課本電池電勢的百分差異，並說明隨機不確定度能否解釋這個差異。",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Mean of the readings": "讀數的平均值",

    // Processing the data > worked example > Additional HL > p
    "A mean of repeats reduces random error.": "取重複測量的平均值可減少隨機誤差。",

    // Processing the data > worked example > Additional HL > maths line
    "mean = (1.05 + 1.07 + 1.06 + 1.06) ÷ 4 = 4.24 ÷ 4 = 1.06 V": "平均值 = (1.05 + 1.07 + 1.06 + 1.06) ÷ 4 = 4.24 ÷ 4 = 1.06 V",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Textbook cell potential": "課本的電池電勢",

    // Processing the data > worked example > Additional HL > p
    "Copper has the more positive value, so it is the cathode. Zinc is the anode.": "銅的數值較正，所以銅是陰極。鋅是陽極。",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Percentage difference": "百分差異",

    // Processing the data > worked example > Additional HL > p
    "|measured − textbook| ÷ textbook × 100.": "|測量值 − 課本值| ÷ 課本值 × 100。",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Percentage uncertainty": "百分不確定度",

    // Processing the data > worked example > Additional HL > p
    "Compare the difference with the uncertainty of the measurement.": "把差異與測量的不確定度比較。",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Conclusion": "結論",

    // Processing the data > worked example > Additional HL > p
    "The difference (3.6 %) is larger than the uncertainty (0.9 %), and the repeats agree closely.": "差異 (3.6 %) 大於不確定度 (0.9 %)，而且各次重複測量的結果十分接近。",

    // Processing the data > worked example > Additional HL > maths line
    "so a <b>systematic error</b> is likely, not just reading error": "所以很可能存在<b>系統誤差</b>，而不只是讀數誤差",

    // Processing the data > worked example > Additional HL > p
    "The measured value, 1.06 V, is 3.6 % below the textbook 1.10 V. This is bigger than the 0.9 % uncertainty, so random reading error does not explain it. Likely causes: the solutions are not exactly standard (concentration, temperature), a film on the zinc, or an effect at the salt bridge.": "測量值 1.06 V 比課本的 1.10 V 低 3.6 %。這比 0.9 % 的不確定度大，所以隨機的讀數誤差不能解釋這個差異。可能的原因：溶液並非剛好處於標準條件（濃度、溫度）、鋅上有一層薄膜，或者鹽橋處有影響。",

    // Processing the data > try it > Additional HL > p
    "A copper–silver cell with 1.0 mol dm<sup>−3</sup> solutions reads 0.44 V. Use E<sup>⦵</sup>(Ag<sup>+</sup>/Ag) = +0.80 V and E<sup>⦵</sup>(Cu<sup>2+</sup>/Cu) = +0.34 V (textbook values). Calculate the percentage difference of the measured voltage from E<sup>⦵</sup><sub>cell</sub>.": "一個使用 1.0 mol dm<sup>−3</sup> 溶液的銅銀電池，讀數為 0.44 V。取 E<sup>⦵</sup>(Ag<sup>+</sup>/Ag) = +0.80 V 和 E<sup>⦵</sup>(Cu<sup>2+</sup>/Cu) = +0.34 V（課本數值）。計算測量電壓與 E<sup>⦵</sup><sub>cell</sub> 的百分差異。",

    // Processing the data > try it > Additional HL > li
    "E<sup>⦵</sup><sub>cell</sub> = E<sup>⦵</sup>(cathode) − E<sup>⦵</sup>(anode). Silver is the cathode.": "E<sup>⦵</sup><sub>cell</sub> = E<sup>⦵</sup>(陰極) − E<sup>⦵</sup>(陽極)。銀是陰極。",

    // Processing the data > try it > Additional HL > li
    "E<sup>⦵</sup><sub>cell</sub> = 0.46 V. Now use (0.46 − 0.44) ÷ 0.46 × 100.": "E<sup>⦵</sup><sub>cell</sub> = 0.46 V。現在計算 (0.46 − 0.44) ÷ 0.46 × 100。",

    // Processing the data > try it > Additional HL > maths line
    "% difference = (0.46 − 0.44) ÷ 0.46 × 100 = 4.3 %": "百分差異 = (0.46 − 0.44) ÷ 0.46 × 100 = 4.3 %",

    // Processing the data > try it > Additional HL > p
    "About 4 %. The reading itself has a percentage uncertainty of 0.01 ÷ 0.44 × 100 = 2.3 %, so the difference (4.3 %) is larger than the reading uncertainty and is not explained by reading error alone.": "約 4 %。讀數本身的百分不確定度是 0.01 ÷ 0.44 × 100 = 2.3 %，所以差異 (4.3 %) 大於讀數的不確定度，不能單靠讀數誤差來解釋。",

    // Processing the data > Additional HL > h3
    "Electrolysis: gain at the cathode, loss at the anode (HL)": "電解：陰極增加，陽極減少 (HL)",

    // Processing the data > table > Additional HL > caption
    "Copper electrodes in copper(II) sulfate solution, 0.40 A for 20 minutes (balance ±0.01 g)": "硫酸銅(II)溶液中的銅電極，0.40 A，20 分鐘（天平 ±0.01 g）",

    // Processing the data > table > Additional HL > th
    "Electrode": "電極",

    // Processing the data > table > Additional HL > th
    "Mass before / g": "之前的質量 / g",

    // Processing the data > table > Additional HL > th
    "Mass after / g": "之後的質量 / g",

    // Processing the data > table > Additional HL > th
    "cathode": "陰極",

    // Processing the data > table > Additional HL > th
    "anode": "陽極",

    // Processing the data > worked example > Additional HL > h3
    "Does the cathode gain what the anode loses?": "陰極增加的質量與陽極減少的質量相等嗎？",

    // Processing the data > worked example > Additional HL > p
    "Use the table. Calculate the change in mass of each electrode, the uncertainty of each change, and say whether the gain and the loss agree within the uncertainty.": "使用上表。計算每個電極的質量變化和每個變化的不確定度，並說明增加的質量與減少的質量在不確定度範圍內是否吻合。",

    // Processing the data > worked example > Additional HL > data-title attribute
    "The changes": "變化",

    // Processing the data > worked example > Additional HL > p
    "The change is after minus before.": "變化 = 之後減去之前。",

    // Processing the data > worked example > Additional HL > maths line
    "cathode: 6.67 − 6.52 = +0.15 g": "陰極：6.67 − 6.52 = +0.15 g",

    // Processing the data > worked example > Additional HL > maths line
    "anode: 6.31 − 6.48 = −0.17 g": "陽極：6.31 − 6.48 = −0.17 g",

    // Processing the data > worked example > Additional HL > data-title attribute
    "The uncertainties": "不確定度",

    // Processing the data > worked example > Additional HL > p
    "A difference of two readings: add the absolute uncertainties, 0.01 + 0.01.": "兩個讀數之差：把絕對不確定度相加，0.01 + 0.01。",

    // Processing the data > worked example > Additional HL > maths line
    "cathode: 0.15 ± 0.02 g (13 %); anode: 0.17 ± 0.02 g (12 %)": "陰極：0.15 ± 0.02 g (13 %)；陽極：0.17 ± 0.02 g (12 %)",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Compare": "比較",

    // Processing the data > worked example > Additional HL > p
    "The two ranges 0.13–0.17 g and 0.15–0.19 g overlap.": "0.13–0.17 g 和 0.15–0.19 g 這兩個範圍有重疊。",

    // Processing the data > worked example > Additional HL > maths line
    "difference = 0.17 − 0.15 = 0.02 g, about 12 % of the loss": "差異 = 0.17 − 0.15 = 0.02 g，約為減少量的 12 %",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Explain": "解釋",

    // Processing the data > worked example > Additional HL > p
    "Copper lost at the anode as Cu<sup>2+</sup> is the copper gained at the cathode.": "陽極以 Cu<sup>2+</sup> 形式損失的銅，就是陰極增加的銅。",

    // Processing the data > worked example > Additional HL > maths line
    "anode: Cu → Cu<sup>2+</sup> + 2e<sup>−</sup>; cathode: Cu<sup>2+</sup> + 2e<sup>−</sup> → Cu": "陽極：Cu → Cu<sup>2+</sup> + 2e<sup>−</sup>；陰極：Cu<sup>2+</sup> + 2e<sup>−</sup> → Cu",

    // Processing the data > worked example > Additional HL > p
    "The cathode gains 0.15 ± 0.02 g and the anode loses 0.17 ± 0.02 g. They agree within the uncertainty of the balance. The loss being a little bigger is typical: small pieces of copper flake off the anode and fall to the bottom of the beaker.": "陰極增加 0.15 ± 0.02 g，陽極減少 0.17 ± 0.02 g。兩者在天平的不確定度範圍內吻合。減少量稍大是常見的情況：有小塊的銅從陽極剝落，掉到燒杯底部。",

    // Processing the data > not needed for IB > Additional HL > p
    "Calculating the mass of copper from the charge, <i>Q</i> = <i>It</i>, and the Faraday constant is not required in the current IB course. If you want to check your results anyway: 0.40 A for 1200 s is 480 C, which is 480 ÷ 96 500 = 5.0 × 10<sup>−3</sup> mol of electrons, so 2.5 × 10<sup>−3</sup> mol of copper, or 0.16 g (taking M = 63.5 g mol<sup>−1</sup>). Your masses should be close to this.": "現行的 IB 課程不要求用電荷 <i>Q</i> = <i>It</i> 和法拉第常數計算銅的質量。如果你仍想核對自己的結果：0.40 A 通電 1200 s 是 480 C，即 480 ÷ 96 500 = 5.0 × 10<sup>−3</sup> mol 電子，所以是 2.5 × 10<sup>−3</sup> mol 銅，即 0.16 g（取 M = 63.5 g mol<sup>−1</sup>）。你得到的質量應該與此接近。",

    // Uncertainties > data-toc attribute
    // Uncertainties > h2
    "Uncertainties": "不確定度",

    // Uncertainties > p
    "A digital voltmeter that shows two decimal places has an uncertainty of ±0.01 V. A reading of 1.06 V has a percentage uncertainty of 0.01 ÷ 1.06 × 100 = 0.9 %. A small reading has a larger percentage uncertainty: 0.31 ± 0.01 V is 3.2 %. The sign of a reading carries information but not uncertainty.": "顯示兩位小數的數字電壓計，不確定度為 ±0.01 V。1.06 V 的讀數，百分不確定度為 0.01 ÷ 1.06 × 100 = 0.9 %。較小的讀數，百分不確定度較大：0.31 ± 0.01 V 是 3.2 %。讀數的正負號帶有資訊，但不帶有不確定度。",

    // Uncertainties > table > caption
    "Uncertainties in this lab": "本實驗的不確定度",

    // Uncertainties > table > th
    "Quantity": "物理量",

    // Uncertainties > table > th
    "Value": "數值",

    // Uncertainties > table > th
    "How the uncertainty is found": "不確定度如何得出",

    // Uncertainties > table > th
    "Cell voltage": "電池電壓",

    // Uncertainties > table > td
    "the smallest division of the digital display": "數字顯示器的最小刻度",

    // Uncertainties > table > th
    "Mean of repeats": "重複測量的平均值",

    // Uncertainties > table > td
    "the spread of the readings (here 1.05 to 1.07) is the same size as the instrument uncertainty": "讀數的分散程度（這裏是 1.05 至 1.07）與儀器的不確定度相同",

    // Uncertainties > table > Additional HL > th
    "Mass gained by the cathode": "陰極增加的質量",

    // Uncertainties > table > Additional HL > td
    "a difference of two weighings: add 0.01 + 0.01": "兩次稱量之差：相加 0.01 + 0.01",

    // Uncertainties > table > Additional HL > th
    "Same, with a 0.001 g balance": "同上，但使用 0.001 g 的天平",

    // Uncertainties > table > Additional HL > td
    "0.001 + 0.001; the percentage uncertainty falls from 13 % to 1.3 %": "0.001 + 0.001；百分不確定度由 13 % 降至 1.3 %",

    // Uncertainties > p
    "The rule for a sum or a difference is to add the absolute uncertainties. A difference of two numbers that are close together has a large percentage uncertainty, which is why a small mass change on a balance reading to 0.01 g is poorly known.": "和或差的規則是把絕對不確定度相加。兩個很接近的數相減，百分不確定度會很大，這就是為甚麼在讀數至 0.01 g 的天平上，很小的質量變化不能準確得知。",

    // Uncertainties > h3
    "Is the difference real?": "這個差異是真實的嗎？",

    // Uncertainties > p
    "Compare the percentage difference between the measured and the expected value with the percentage uncertainty of the measurement.": "把測量值與預期值之間的百分差異，與測量的百分不確定度比較。",

    // Uncertainties > li
    "If the difference is smaller than the uncertainty, the result agrees with the expected value within the uncertainty.": "如果差異小於不確定度，結果在不確定度範圍內與預期值吻合。",

    // Uncertainties > li
    "If the difference is larger and the repeats agree with one another, suspect a systematic error and say which way it moves the result.": "如果差異較大，而各次重複測量的結果互相吻合，就要懷疑有系統誤差，並說明它使結果偏向哪一方。",

    // Uncertainties > exam tip (shown in English + translation) > p
    "Give an absolute uncertainty to one significant figure and quote the value to the same decimal place: 1.06 ± 0.01 V, not 1.060 ± 0.01 V. When asked whether random error explains a difference, compare the two percentages and say which is larger.": "絕對不確定度取一位有效數字，並把數值寫到相同的小數位：寫 1.06 ± 0.01 V，而不是 1.060 ± 0.01 V。當題目問隨機誤差能否解釋某個差異時，要比較兩個百分率，並指出哪一個較大。",

    // Evaluation: errors and improvements > data-toc attribute
    // Evaluation: errors and improvements > table > caption
    "Errors and improvements": "誤差和改善方法",

    // Evaluation: errors and improvements > h2
    "Evaluation: errors and improvements": "評價：誤差和改善方法",

    // Evaluation: errors and improvements > p
    "<dfn data-def=\"Errors that scatter readings unpredictably above and below the true value. Repeating and averaging reduces their effect.\">Random errors</dfn> scatter readings both ways, so repeating and taking a mean reduces them. <dfn data-def=\"Errors that shift every reading in the same direction, for example an oxide film that lowers a cell voltage each time. Repeating does not reduce them.\">Systematic errors</dfn> push every reading the same way, so repeats do not help. You must change the method or the apparatus.": "<dfn data-def=\"使讀數不可預測地散布在真實值上下的誤差。重複測量和取平均值可減低它們的影響。\">隨機誤差 <span class=\"en-term\">(random errors)</span></dfn>使讀數向兩邊散布，所以重複測量並取平均值可以減少它們。<dfn data-def=\"使每個讀數向同一方向偏移的誤差，例如每次都使電池電壓降低的氧化物薄膜。重複測量不能減少它們。\">系統誤差 <span class=\"en-term\">(systematic errors)</span></dfn>使每個讀數都偏向同一方向，所以重複測量沒有幫助。你必須改變方法或儀器。",

    // Evaluation: errors and improvements > data-def attribute
    "Errors that scatter readings unpredictably above and below the true value. Repeating and averaging reduces their effect.": "使讀數不可預測地散布在真實值上下的誤差。重複測量和取平均值可減低它們的影響。",

    // Evaluation: errors and improvements > data-def attribute
    "Errors that shift every reading in the same direction, for example an oxide film that lowers a cell voltage each time. Repeating does not reduce them.": "使每個讀數向同一方向偏移的誤差，例如每次都使電池電壓降低的氧化物薄膜。重複測量不能減少它們。",

    // Evaluation: errors and improvements > table > th
    "Source of error": "誤差來源",

    // Evaluation: errors and improvements > table > th
    "Type and effect on the result": "類型和對結果的影響",

    // Evaluation: errors and improvements > table > th
    "Realistic improvement": "切實可行的改善方法",

    // Evaluation: errors and improvements > table > td
    "Oxide film on the metal, especially magnesium": "金屬上的氧化物薄膜，尤其是鎂",

    // Evaluation: errors and improvements > table > td
    "Systematic. The metal looks less reactive, so the cell voltage is lower than expected.": "系統誤差。金屬看來較不活潑，所以電池電壓比預期低。",

    // Evaluation: errors and improvements > table > td
    "Rub the strip with emery paper and rinse it just before use.": "使用前才用砂紙擦金屬片並沖洗。",

    // Evaluation: errors and improvements > table > td
    "Iron(II) solution partly oxidized by air to iron(III)": "鐵(II)溶液被空氣部分氧化成鐵(III)",

    // Evaluation: errors and improvements > table > td
    "Systematic. The half-cell is not what you think it is, so voltages with iron are off.": "系統誤差。半電池並非你以為的那樣，所以涉及鐵的電壓不準確。",

    // Evaluation: errors and improvements > table > td
    "Use freshly made iron(II) solution.": "使用新鮮配製的鐵(II)溶液。",

    // Evaluation: errors and improvements > table > td
    "Solutions not exactly 1.0 mol dm<sup>−3</sup>, or not at 298 K": "溶液的濃度不是剛好 1.0 mol dm<sup>−3</sup>，或溫度不是 298 K",

    // Evaluation: errors and improvements > table > td
    "Systematic. The voltage differs from the standard value (lower concentration of the cathode ion lowers it).": "系統誤差。電壓與標準值不同（陰極離子的濃度較低會使電壓降低）。",

    // Evaluation: errors and improvements > table > td
    "Make solutions carefully from the same stock; record the room temperature.": "用同一批儲備溶液小心配製溶液；記錄室溫。",

    // Evaluation: errors and improvements > table > td
    "Salt bridge dried out, contaminated, or too narrow": "鹽橋變乾、受污染或太窄",

    // Evaluation: errors and improvements > table > td
    "Systematic and random. A high resistance and a small junction voltage make the reading low or drifting.": "系統誤差和隨機誤差。高電阻和微小的接界電壓使讀數偏低或不穩定。",

    // Evaluation: errors and improvements > table > td
    "Use a fresh, well-soaked strip each time and keep the ends in the solutions.": "每次使用新的、浸透溶液的濾紙條，並使兩端保持浸在溶液中。",

    // Evaluation: errors and improvements > table > td
    "Reading taken before it is steady": "在讀數穩定前就記錄",

    // Evaluation: errors and improvements > table > td
    "Random. Readings drift for the first seconds.": "隨機誤差。最初幾秒讀數會漂移。",

    // Evaluation: errors and improvements > table > td
    "Wait for a steady value, and repeat three times.": "等待數值穩定，並重複三次。",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Small pieces of copper fall off the anode": "有小塊的銅從陽極掉下",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Systematic. The anode loses more mass than the cathode gains.": "系統誤差。陽極減少的質量比陰極增加的多。",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Filter and weigh any sludge, or use a longer, gentler run.": "把污泥過濾並稱量，或者採用較長而較溫和的實驗。",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Deposit rubbed off the cathode when it is rinsed, or electrodes weighed damp": "沖洗時陰極上的沉積物被擦掉，或電極在潮濕時稱量",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Systematic. Damp electrodes read too heavy; lost deposit makes the gain too small.": "系統誤差。潮濕的電極讀數偏重；沉積物損失使增加的質量偏小。",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Rinse gently, dry fully with propanone and warm air, and weigh when dry.": "輕輕沖洗，用丙酮和暖空氣完全弄乾，並在乾燥後稱量。",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Balance reads to 0.01 g for a change of 0.15 g": "天平讀數至 0.01 g，而質量變化只有 0.15 g",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Random. The percentage uncertainty is about 13 %.": "隨機誤差。百分不確定度約為 13 %。",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Use a balance reading to 0.001 g, or a longer time or a higher current.": "使用讀數至 0.001 g 的天平，或者延長時間，或者提高電流。",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Current drifts during the run": "實驗期間電流漂移",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Random. The mass deposited is not for the mean current you assumed.": "隨機誤差。沉積的質量並不是你所假設的平均電流所對應的質量。",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Adjust the resistor and record the current regularly, then use the mean.": "調節電阻器，定時記錄電流，然後使用平均值。",

    // Evaluation: errors and improvements > common mistake > p
    "“Human error” or “use more accurate equipment” earns no marks. Name the error, say which way it moves the result, and give an improvement that fixes that error.": "寫「人為錯誤」或「使用更準確的儀器」得不到分數。要指出誤差的名稱，說明它使結果偏向哪一方，並提出能糾正該誤差的改善方法。",

    // Exam practice > data-toc attribute
    // Exam practice > h2
    "Exam practice": "考試練習",

    // Exam practice > p
    "These questions are in the style of Paper 1B: they are built on the experiment you have just done. Questions marked HL are Additional HL. Work on paper first, then check.": "這些題目採用 Paper 1B 的風格，以你剛做的實驗為基礎。標示 HL 的題目屬於 Additional HL。先在紙上作答，再核對答案。",

    // Exam practice > data-title attribute
    "Lab 16 exam practice": "實驗 16 考試練習",

    // Exam practice > not needed for IB > p
    "You do not need to use the Nernst equation or calculate the effect of concentration on a cell voltage: the concentration effect here is a trend only. Calculations with charge, current and the Faraday constant are not in the current IB course. For standard electrode potentials, use the values you are given in the question.": "你不需要使用能斯特方程，也不需要計算濃度對電池電壓的影響：這裏的濃度效應只是一個趨勢。IB 現行課程不包括涉及電荷、電流和法拉第常數的計算。標準電極電勢要使用題目給出的數值。",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Magnesium, Mg": "鎂 Mg",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Zinc, Zn": "鋅 Zn",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Iron, Fe": "鐵 Fe",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Copper, Cu": "銅 Cu",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Silver, Ag": "銀 Ag",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "1.0 mol dm⁻³": "1.0 mol dm⁻³",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "0.10 mol dm⁻³": "0.10 mol dm⁻³",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "0.010 mol dm⁻³": "0.010 mol dm⁻³",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Left half-cell: metal": "左半電池：金屬",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Left half-cell: ion concentration": "左半電池：離子濃度",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Right half-cell: metal": "右半電池：金屬",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Right half-cell: ion concentration": "右半電池：離子濃度",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Salt bridge": "鹽橋",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Filter paper soaked in KNO₃(aq)": "浸過 KNO₃(aq) 的濾紙",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "None (circuit not complete)": "沒有（電路不完整）",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Take reading": "記錄讀數",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Swap voltmeter leads": "對調電壓計導線",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Show analysis": "顯示分析",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "New run": "新的實驗",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Voltmeter": "電壓計",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Leads": "導線",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Readings": "讀數",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Order so far": "目前的次序",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Apparatus: two beakers, each with a metal strip in a solution of its own ions, joined by a salt bridge and by a wire through a voltmeter. After you press Take reading with the analysis shown, the drawing marks the anode and cathode and the direction of electron flow.": "裝置：兩個燒杯，各有一塊金屬片浸在含有它自身離子的溶液中，以鹽橋和一條經過電壓計的導線連接。在顯示分析的情況下按「記錄讀數」後，圖中會標示陽極和陰極以及電子流動的方向。",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "{v} V": "{v} V",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "No salt bridge: the circuit is broken, so no current can flow.": "沒有鹽橋：電路中斷，所以沒有電流可以通過。",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "red lead on the right electrode, black lead on the left": "紅色導線接在右邊電極，黑色導線接在左邊電極",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "red lead on the left electrode, black lead on the right": "紅色導線接在左邊電極，黑色導線接在右邊電極",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "{order} (from 1 pair with 1.0 mol dm⁻³ solutions; the most reactive metal is first)": "{order}（根據 1 對 1.0 mol dm⁻³ 溶液的數據；最活潑的金屬排最先）",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "{order} (from {n} pairs with 1.0 mol dm⁻³ solutions; the most reactive metal is first)": "{order}（根據 {n} 對 1.0 mol dm⁻³ 溶液的數據；最活潑的金屬排最先）",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Record some readings for different metals, all at 1.0 mol dm⁻³ with a salt bridge.": "請為不同的金屬記錄一些讀數，全部使用 1.0 mol dm⁻³ 並接上鹽橋。",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Hide analysis": "隱藏分析",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Raw data: voltmeter readings": "原始數據：電壓計讀數",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Run": "次數",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Left half-cell": "左半電池",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Right half-cell": "右半電池",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Voltmeter reading / V": "電壓計讀數 / V",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "±0.01 V": "±0.01 V",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Positive electrode (cathode)": "正極（陰極）",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Negative electrode (anode)": "負極（陽極）",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Textbook ΔE⦵ / V": "課本 ΔE⦵ / V",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Difference from textbook / %": "與課本值的差異 / %",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "No readings yet. Press Take reading.": "仍未有讀數。請按「記錄讀數」。",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "yes": "有",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "none": "沒有",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Graph of measured cell voltage against textbook cell voltage for the readings with 1.0 mol dm⁻³ solutions. The line shows where perfect agreement would fall.": "測量所得的電池電壓對課本電池電壓的圖，數據取自使用 1.0 mol dm⁻³ 溶液的讀數。直線顯示完全吻合時的位置。",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Textbook E⦵ difference / V": "課本 E⦵ 之差 / V",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Measured cell voltage / V": "測量所得的電池電壓 / V",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "perfect agreement": "完全吻合",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "your readings": "你的讀數",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "cathode (+)": "陰極 (+)",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "anode (−)": "陽極 (−)",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "salt bridge": "鹽橋",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "no salt bridge": "沒有鹽橋",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "red": "紅",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "black": "黑",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "e⁻": "e⁻",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "NO₃⁻ →": "NO₃⁻ →",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "← NO₃⁻": "← NO₃⁻",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "← K⁺": "← K⁺",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "K⁺ →": "K⁺ →",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Anode (positive electrode)": "陽極（正極）",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Copper": "銅",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Graphite (inert)": "石墨（惰性）",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Current setting": "電流設定",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "about 0.20 A": "約 0.20 A",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "about 0.40 A": "約 0.40 A",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "about 0.60 A": "約 0.60 A",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Time": "時間",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "10 min": "10 min",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "20 min": "20 min",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "30 min": "30 min",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Balance": "天平",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "2 d.p., ±0.01 g": "小數點後 2 位，±0.01 g",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "3 d.p., ±0.001 g": "小數點後 3 位，±0.001 g",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Before weighing again": "再次稱量之前",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Rinse, then dry fully with propanone and warm air": "沖洗，然後用丙酮和暖空氣完全弄乾",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Rinse with water and weigh at once (damp)": "用水沖洗後立即稱量（潮濕）",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Start electrolysis": "開始電解",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Skip to the end": "跳到結束",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Remove, dry and weigh the electrodes": "取出、弄乾並稱量電極",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "New electrodes": "新的電極",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Clear table": "清除表格",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Ammeter": "安培計",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Mean current": "平均電流",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Cathode before": "陰極（之前）",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Anode before": "陽極（之前）",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Observations": "觀察",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Apparatus: a beaker of blue copper(II) sulfate solution with two electrodes connected to a direct-current supply through an ammeter. The negative electrode is the cathode and the positive electrode is the anode. Arrows show the direction of electron flow in the wire and the movement of copper ions.": "裝置：一個盛有藍色硫酸銅(II)溶液的燒杯，兩個電極經安培計連接到直流電源。負極的電極是陰極，正極的電極是陽極。箭頭顯示導線中電子流動的方向和銅離子的移動。",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "{m} min {s} s": "{m} min {s} s",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "0.00 A": "0.00 A",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "{i} A": "{i} A",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "not yet": "尚未",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "{m} g": "{m} g",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Both electrodes have been weighed and cleaned. The solution is blue. Start the electrolysis.": "兩個電極都已稱量和清潔。溶液是藍色的。請開始電解。",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Cathode: pink-brown copper deposit. Anode: thinner, dull surface, with a little dark copper sludge on the bottom of the beaker. The solution is just as blue as before.": "陰極：粉紅棕色的銅沉積物。陽極：變薄，表面暗啞，燒杯底部有少量深色的銅污泥。溶液的藍色與之前一樣深。",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Cathode: pink-brown copper deposit. Anode: unchanged, but bubbles of a colourless gas formed on it (oxygen). The blue solution is paler.": "陰極：粉紅棕色的銅沉積物。陽極：沒有改變，但上面形成了無色氣體的氣泡（氧）。藍色溶液變淺。",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Cathode: a pink-brown layer is forming. Anode: the surface turns dull. The solution stays blue.": "陰極：正在形成一層粉紅棕色的銅。陽極：表面變得暗啞。溶液仍是藍色。",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Cathode: a pink-brown layer is forming. Anode: bubbles of gas. The blue colour fades slowly.": "陰極：正在形成一層粉紅棕色的銅。陽極：有氣泡。藍色慢慢褪去。",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Pause": "暫停",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Continue": "繼續",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Run finished": "實驗完成",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Raw data: masses of the electrodes": "原始數據：電極的質量",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Anode": "陽極",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Mean current / A": "平均電流 / A",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "±0.01 A": "±0.01 A",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Time / min": "時間 / min",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Cathode before / g": "陰極之前 / g",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Cathode after / g": "陰極之後 / g",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Cathode change / g": "陰極的變化 / g",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Anode before / g": "陽極之前 / g",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Anode after / g": "陽極之後 / g",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Anode change / g": "陽極的變化 / g",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "No results yet. Run the electrolysis, then remove, dry and weigh the electrodes.": "仍未有結果。請進行電解，然後取出、弄乾並稱量電極。",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "copper": "銅",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "graphite": "石墨",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "gain = loss": "增加 = 減少",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "copper anode": "銅陽極",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "graphite anode": "石墨陽極",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Graph of the mass gained by the cathode against the mass lost by the anode for each run. The line shows where the two would be equal.": "每次實驗中陰極增加的質量對陽極減少的質量的圖。直線顯示兩者相等時的位置。",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Mass lost by the anode / g": "陽極減少的質量 / g",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Mass gained by the cathode / g": "陰極增加的質量 / g",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "DC supply": "直流電源",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "cathode (−)": "陰極 (−)",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "anode (+)": "陽極 (+)",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "CuSO₄(aq)": "CuSO₄(aq)",

  }
});
