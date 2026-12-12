/* lab-electrochem — ja translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ja', 'lab-electrochem', {
  strings: {

    // page title (browser tab)
    "Lab 16 Voltaic cells and electrolysis | IB Chem Lab": "実験 16 ボルタ電池と電気分解 | IB Chem Lab",

    // Voltaic cells and electrolysis > page header > p
    "Lab 16 · Reactivity 3.2": "実験 16 · Reactivity 3.2",

    // Voltaic cells and electrolysis > page header > h1
    "Voltaic cells and electrolysis": "ボルタ電池と電気分解",

    // Voltaic cells and electrolysis > page header > span
    "What can the voltage of a cell, and the change in mass of its electrodes, tell us about how readily metals lose electrons?": "電池の電圧や、電極の質量の変化から、金属が電子をどれだけ失いやすいかがわかるでしょうか。",

    // What you need to be able to do > h2
    "What you need to be able to do": "できるようになること",

    // What you need to be able to do > p
    "This lab practises the skills behind Reactivity 3.2. Voltaic cells, the anode and cathode, the salt bridge and the activity series are SL and HL core. Standard electrode potentials, cell potentials, the electrolysis of an aqueous solution and electroplating are Additional HL, and they are marked HL below. Tick each item when you can do it without help.": "この実験では、Reactivity 3.2 の土台になる技能を練習します。ボルタ電池、アノードとカソード、塩橋、反応性系列は SL と HL の共通内容です。標準電極電位、電池の起電力、水溶液の電気分解、電気めっきは Additional HL の内容で、以下では HL と示しています。助けなしでできるようになったら、その項目にチェックを入れましょう。",

    // What you need to be able to do > checklist > span
    "Plan a voltaic cell experiment: name the independent, dependent and controlled variables, and give real safety precautions.": "ボルタ電池の実験を計画する：独立変数、従属変数、制御変数を挙げ、実際の安全上の注意を述べる。",

    // What you need to be able to do > checklist > span
    "Describe how a cell is built from two half-cells, a salt bridge and a voltmeter, and read the voltmeter with the correct sign.": "2 つの半電池、塩橋、電圧計から電池がどう組み立てられるかを説明し、電圧計の読みを符号つきで正しく読み取る。",

    // What you need to be able to do > checklist > span
    "Rank metals in order of reactivity from the cell voltages and the direction of electron flow.": "電池の電圧と電子の流れる向きから、金属を反応性の順に並べる。",

    // What you need to be able to do > checklist > span
    "Identify the anode and cathode, give their signs, and write the half-equation at each.": "アノードとカソードを見分け、その符号を答え、それぞれの電極での半反応式を書く。",

    // What you need to be able to do > checklist > span
    "Explain the role of the salt bridge, and what the voltmeter shows without one.": "塩橋のはたらきと、塩橋がないときに電圧計が何を示すかを説明する。",

    // What you need to be able to do > checklist > span
    "State the uncertainty of a voltmeter reading and work out a percentage uncertainty and a percentage difference.": "電圧計の読みの不確かさを述べ、百分率の不確かさと百分率の差を求める。",

    // What you need to be able to do > checklist > span
    "Identify random and systematic errors in the method and suggest realistic improvements.": "方法に含まれる偶然誤差と系統誤差を見分け、現実的な改善策を提案する。",

    // What you need to be able to do > checklist > Additional HL > span
    "Calculate E<sup>⦵</sup><sub>cell</sub> from textbook standard electrode potentials and compare it with the measured voltage.": "教科書の標準電極電位から E<sup>⦵</sup><sub>cell</sub> を計算し、測定した電圧とくらべる。",

    // What you need to be able to do > checklist > Additional HL > span
    "Deduce the products of electrolysing copper(II) sulfate solution with copper and with graphite electrodes.": "銅電極と黒鉛電極で硫酸銅(II)水溶液を電気分解したときの生成物を導く。",

    // What you need to be able to do > checklist > Additional HL > span
    "Compare the mass gained by the cathode with the mass lost by the anode, and judge the difference against the uncertainty of the balance.": "カソードの質量の増加量とアノードの質量の減少量をくらべ、その差を電子てんびんの不確かさとくらべて判断する。",

    // The chemistry behind it > data-toc attribute
    // The chemistry behind it > h2
    "The chemistry behind it": "背景にある化学",

    // The chemistry behind it > p
    "A metal that is more reactive loses electrons more readily. If you put two different metals in solutions of their own ions and connect them, the more reactive metal pushes electrons round the circuit towards the less reactive one. The voltmeter measures how strongly it pushes. A bigger gap in reactivity gives a bigger voltage.": "反応性の高い金属ほど、電子を失いやすくなります。異なる 2 種類の金属を、それぞれ自分のイオンの溶液に入れて導線でつなぐと、反応性の高い金属のほうが、反応性の低い金属に向かって回路の中へ電子を押し出します。電圧計は、その押し出す強さを測ります。反応性の差が大きいほど、電圧は大きくなります。",

    // The chemistry behind it > p
    "In every cell the <dfn data-def=\"The electrode where oxidation takes place.\">anode</dfn> is where oxidation happens and the <dfn data-def=\"The electrode where reduction takes place.\">cathode</dfn> is where reduction happens. In a voltaic cell the anode is the negative electrode and the cathode is the positive one. For zinc and copper:": "どの電池でも、<dfn data-def=\"酸化が起こる電極。\">アノード <span class=\"en-term\">(anode)</span></dfn>は酸化が起こる電極で、<dfn data-def=\"還元が起こる電極。\">カソード <span class=\"en-term\">(cathode)</span></dfn>は還元が起こる電極です。ボルタ電池では、アノードが負極、カソードが正極です。亜鉛と銅の場合は次のようになります。",

    // The chemistry behind it > data-def attribute
    "The electrode where oxidation takes place.": "酸化が起こる電極。",

    // The chemistry behind it > data-def attribute
    "The electrode where reduction takes place.": "還元が起こる電極。",

    // The chemistry behind it > li
    "anode (−): <span class=\"chem\">Zn(s) -&gt; Zn^2+(aq) + 2e-</span>": "アノード（−）：<span class=\"chem\">Zn(s) -&gt; Zn^2+(aq) + 2e-</span>",

    // The chemistry behind it > li
    "cathode (+): <span class=\"chem\">Cu^2+(aq) + 2e- -&gt; Cu(s)</span>": "カソード（+）：<span class=\"chem\">Cu^2+(aq) + 2e- -&gt; Cu(s)</span>",

    // The chemistry behind it > p
    "Electrons travel through the wire from the anode to the cathode. The <dfn data-def=\"A strip of filter paper or a tube holding an ionic solution such as KNO3(aq) that joins two half-cells and lets ions move between them.\">salt bridge</dfn> lets ions move so that each beaker stays electrically neutral: anions drift towards the anode half-cell and cations towards the cathode half-cell. Without it the current stops almost at once.": "電子は導線の中を、アノードからカソードへ移動します。<dfn data-def=\"2 つの半電池をつなぎ、その間でイオンが移動できるようにする、KNO3(aq) などのイオンの溶液をしみこませたろ紙の細片、または管。\">塩橋 <span class=\"en-term\">(salt bridge)</span></dfn>があると、イオンが移動して、どちらのビーカーも電気的に中性に保たれます。陰イオンはアノード側の半電池へ、陽イオンはカソード側の半電池へ向かって移動します。塩橋がないと、電流はほとんどすぐに止まります。",

    // The chemistry behind it > data-def attribute
    "A strip of filter paper or a tube holding an ionic solution such as KNO3(aq) that joins two half-cells and lets ions move between them.": "2 つの半電池をつなぎ、その間でイオンが移動できるようにする、KNO3(aq) などのイオンの溶液をしみこませたろ紙の細片、または管。",

    // The chemistry behind it > p
    "A digital voltmeter has a very high resistance, so it measures the voltage of the cell while hardly any current flows. It shows a positive reading when its red (+) lead is on the positive electrode (the cathode) and a negative reading when the leads are the other way round. The sign tells you which electrode is the anode.": "デジタル電圧計は抵抗がとても大きいので、ほとんど電流が流れない状態で電池の電圧を測ります。赤 (+) のリード線を正極（カソード）につなぐと正の値が表示され、つなぎ方を逆にすると負の値が表示されます。符号から、どちらの電極がアノードかがわかります。",

    // The chemistry behind it > p
    "For the full story, see <a href=\"../topics/r3-2.html#cells\">anode, cathode and primary cells</a> and <a href=\"../topics/r3-2.html#activity\">the activity series</a> in Reactivity 3.2.": "くわしくは、Reactivity 3.2 の<a href=\"../topics/r3-2.html#cells\">アノード、カソード、一次電池</a>と<a href=\"../topics/r3-2.html#activity\">反応性系列</a>を見てください。",

    // The chemistry behind it > common mistake > p
    "The size of the electrodes does not set the voltage of the cell: a bigger zinc strip does not give a bigger reading. The voltage depends on which metals are used (and on the concentrations of the solutions). A bigger strip lets a bigger <em>current</em> flow, which is a different thing.": "電極の大きさは、電池の電圧を決めません。亜鉛の板を大きくしても、読みは大きくなりません。電圧は、使う金属（と溶液の濃度）で決まります。板を大きくすると大きな<em>電流</em>が流れやすくなりますが、電流は電圧とは別のものです。",

    // The chemistry behind it > Additional HL > h3
    "Putting a number on reactivity: standard electrode potentials": "反応性を数値で表す：標準電極電位",

    // The chemistry behind it > Additional HL > p
    "At HL each half-cell has a <dfn data-def=\"The potential of a half-cell measured against the standard hydrogen electrode (0.00 V) under standard conditions: 1.0 mol dm-3 ions, 298 K, 100 kPa.\">standard electrode potential</dfn>, E<sup>⦵</sup>, written for the reduction half-equation. The more negative E<sup>⦵</sup> is, the more readily the metal is oxidized. For two half-cells:": "HL では、それぞれの半電池に<dfn data-def=\"標準状態（イオンの濃度 1.0 mol dm-3、298 K、100 kPa）で、標準水素電極（0.00 V）を基準にして測った半電池の電位。\">標準電極電位 <span class=\"en-term\">(standard electrode potential)</span></dfn> E<sup>⦵</sup> があります。これは還元の半反応式に対して書きます。E<sup>⦵</sup> が負で小さいほど、その金属は酸化されやすくなります。2 つの半電池については、次のようになります。",

    // The chemistry behind it > Additional HL > data-def attribute
    "The potential of a half-cell measured against the standard hydrogen electrode (0.00 V) under standard conditions: 1.0 mol dm-3 ions, 298 K, 100 kPa.": "標準状態（イオンの濃度 1.0 mol dm-3、298 K、100 kPa）で、標準水素電極（0.00 V）を基準にして測った半電池の電位。",

    // The chemistry behind it > equation > Additional HL > maths line
    "E<sup>⦵</sup><sub>cell</sub> = E<sup>⦵</sup>(cathode) − E<sup>⦵</sup>(anode)": "E<sup>⦵</sup><sub>cell</sub> = E<sup>⦵</sup>(カソード) − E<sup>⦵</sup>(アノード)",

    // The chemistry behind it > equation > Additional HL > dt
    "E⦵(cathode)": "E⦵(カソード)",

    // The chemistry behind it > equation > Additional HL > dd
    "the more positive standard electrode potential <span class=\"unit\">V</span>": "標準電極電位が正で大きいほう <span class=\"unit\">V</span>",

    // The chemistry behind it > equation > Additional HL > dt
    "E⦵(anode)": "E⦵(アノード)",

    // The chemistry behind it > equation > Additional HL > dd
    "the more negative standard electrode potential <span class=\"unit\">V</span>": "標準電極電位が負で大きいほう <span class=\"unit\">V</span>",

    // The chemistry behind it > table > Additional HL > caption
    "Textbook standard electrode potentials used in this lab": "この実験で使う教科書の標準電極電位",

    // The chemistry behind it > table > Additional HL > th
    "Half-equation": "半反応式",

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
    "These are textbook values. They apply to 1.0 mol dm<sup>−3</sup> solutions at 298 K. A real cell in a school laboratory is never exactly at standard conditions, so you expect the reading to be close to the textbook difference, but not the same. The order is the same as the activity series: Mg, Zn, Fe, Cu, Ag.": "これらは教科書の値です。1.0 mol dm<sup>−3</sup> の溶液、298 K での値です。学校の実験室にある本物の電池は、標準状態とまったく同じにはなりません。そのため、読みは教科書の差に近くなると期待できますが、同じにはなりません。順序は反応性系列と同じで、Mg、Zn、Fe、Cu、Ag です。",

    // The chemistry behind it > Additional HL > p
    "Electrolysis of an aqueous solution is also HL (<a href=\"../topics/r3-2h.html#aqueous\">Reactivity 3.2.15</a>, <a href=\"../topics/r3-2h.html#electroplating\">3.2.16</a>). With a copper anode in copper(II) sulfate solution, the anode itself is oxidized, and copper moves from the anode to the cathode. The solution does not change.": "水溶液の電気分解も HL の内容です（<a href=\"../topics/r3-2h.html#aqueous\">Reactivity 3.2.15</a>、<a href=\"../topics/r3-2h.html#electroplating\">3.2.16</a>）。硫酸銅(II)水溶液に銅のアノードを使うと、アノードそのものが酸化されて、銅がアノードからカソードへ移ります。溶液は変化しません。",

    // The chemistry behind it > Additional HL > li
    "cathode (−): <span class=\"chem\">Cu^2+(aq) + 2e- -&gt; Cu(s)</span>": "カソード（−）：<span class=\"chem\">Cu^2+(aq) + 2e- -&gt; Cu(s)</span>",

    // The chemistry behind it > Additional HL > li
    "anode (+): <span class=\"chem\">Cu(s) -&gt; Cu^2+(aq) + 2e-</span>": "アノード（+）：<span class=\"chem\">Cu(s) -&gt; Cu^2+(aq) + 2e-</span>",

    // The chemistry behind it > Additional HL > p
    "In an electrolytic cell the signs are the other way round from a voltaic cell: the anode is positive and the cathode is negative. The oxidation and reduction processes are still at the same electrodes.": "電解槽では、符号がボルタ電池とは逆になります。アノードが正、カソードが負です。酸化と還元が起こる電極は、変わりません。",

    // The chemistry behind it > key idea > p
    "Concentration matters, but only as a trend at this level. Making the ion solution at the cathode more dilute makes the cell voltage a little lower, and making the solution at the anode more dilute raises it a little. The equation that gives the exact change is not in the IB course. Try it in the rig and see the trend.": "濃度も影響しますが、このレベルでは傾向を知っておけば十分です。カソード側のイオンの溶液をうすくすると、電池の電圧は少し下がります。アノード側の溶液をうすくすると、少し上がります。正確な変化を表す式は、IB の内容には含まれません。実験装置で試して、傾向を確かめましょう。",

    // Aim, variables and safety > data-toc attribute
    // Aim, variables and safety > h2
    "Aim, variables and safety": "目的、変数、安全",

    // Aim, variables and safety > p
    "<strong>Aim:</strong> to measure the voltage of voltaic cells made from pairs of metals, to put the metals in order of reactivity, and to identify the anode and cathode of each cell. <span data-level=\"ahl\">At HL: to compare the voltages with the textbook standard electrode potentials, and to electrolyse copper(II) sulfate solution with copper electrodes and compare the mass gained by the cathode with the mass lost by the anode.</span>": "<strong>目的：</strong>2 種類の金属の組み合わせでボルタ電池をつくって電圧を測り、金属を反応性の順に並べ、それぞれの電池のアノードとカソードを見分けること。<span data-level=\"ahl\">HL では、電圧を教科書の標準電極電位とくらべること、そして銅電極で硫酸銅(II)水溶液を電気分解し、カソードの質量の増加量とアノードの質量の減少量をくらべること。</span>",

    // Aim, variables and safety > table > caption
    "Variables: voltaic cells": "変数：ボルタ電池",

    // Aim, variables and safety > table > th
    // Aim, variables and safety > table > Additional HL > th
    "Type": "種類",

    // Aim, variables and safety > table > th
    // Aim, variables and safety > table > Additional HL > th
    "Variable": "変数",

    // Aim, variables and safety > table > th
    // Aim, variables and safety > table > Additional HL > th
    "How it is measured or kept the same": "測り方、または同じに保つ方法",

    // Aim, variables and safety > table > th
    // Aim, variables and safety > table > Additional HL > th
    "Independent": "独立変数",

    // Aim, variables and safety > table > td
    "the pair of metals in the two half-cells": "2 つの半電池に入れる金属の組み合わせ",

    // Aim, variables and safety > table > td
    "five metals, so ten possible pairs": "金属は 5 種類なので、組み合わせは 10 通り",

    // Aim, variables and safety > table > th
    // Aim, variables and safety > table > Additional HL > th
    "Dependent": "従属変数",

    // Aim, variables and safety > table > td
    "cell voltage, and which electrode is positive": "電池の電圧と、どちらの電極が正か",

    // Aim, variables and safety > table > td
    "digital voltmeter (±0.01 V); the sign of the reading": "デジタル電圧計（±0.01 V）、読みの符号",

    // Aim, variables and safety > table > th
    // Aim, variables and safety > table > Additional HL > th
    "Controlled": "制御変数",

    // Aim, variables and safety > table > td
    "concentration of every ion solution": "すべてのイオンの溶液の濃度",

    // Aim, variables and safety > table > td
    "1.0 mol dm<sup>−3</sup>, from the same stock solutions": "1.0 mol dm<sup>−3</sup>、同じ原液から調製する",

    // Aim, variables and safety > table > td
    "temperature": "温度",

    // Aim, variables and safety > table > td
    "room temperature, with solutions that have stood together in the room": "室温。溶液は、同じ室内に置いておいたものを使う",

    // Aim, variables and safety > table > td
    "salt bridge, and the state of the electrodes": "塩橋と、電極の状態",

    // Aim, variables and safety > table > td
    "a fresh strip of filter paper soaked in KNO<sub>3</sub>(aq) each time; electrodes rubbed with emery paper and rinsed": "そのつど、KNO<sub>3</sub>(aq) をしみこませた新しいろ紙の細片を使う。電極は紙やすりでみがき、水洗いする",

    // Aim, variables and safety > table > td
    "volume of solution, same voltmeter, same time before reading": "溶液の体積、同じ電圧計、読むまでの同じ時間",

    // Aim, variables and safety > table > td
    "about 50 cm<sup>3</sup> in each 100 cm<sup>3</sup> beaker; wait for a steady reading": "100 cm<sup>3</sup> のビーカーに、それぞれ約 50 cm<sup>3</sup>。読みが安定するまで待つ",

    // Aim, variables and safety > table > Additional HL > caption
    "Variables: electrolysis of copper(II) sulfate solution (HL)": "変数：硫酸銅(II)水溶液の電気分解（HL）",

    // Aim, variables and safety > table > Additional HL > td
    "the anode material (copper or graphite), or the time": "アノードの材料（銅または黒鉛）、または時間",

    // Aim, variables and safety > table > Additional HL > td
    "change one at a time": "一度に 1 つだけ変える",

    // Aim, variables and safety > table > Additional HL > td
    "mass gained by the cathode and mass lost by the anode": "カソードの質量の増加量とアノードの質量の減少量",

    // Aim, variables and safety > table > Additional HL > td
    "balance (±0.01 g, or ±0.001 g if available), before and after": "電子てんびん（±0.01 g、あれば ±0.001 g）、電気分解の前と後",

    // Aim, variables and safety > table > Additional HL > td
    "current": "電流",

    // Aim, variables and safety > table > Additional HL > td
    "ammeter, adjusted with a variable resistor; read it every few minutes and take the mean": "電流計。可変抵抗器で調整し、数分おきに読んで平均をとる",

    // Aim, variables and safety > table > Additional HL > td
    "time": "時間",

    // Aim, variables and safety > table > Additional HL > td
    "stopwatch": "ストップウォッチ",

    // Aim, variables and safety > table > Additional HL > td
    "electrolyte and the depth of the electrodes": "電解液と、電極を入れる深さ",

    // Aim, variables and safety > table > Additional HL > td
    "the same solution and the same depth each time": "毎回、同じ溶液と同じ深さにする",

    // Aim, variables and safety > table > Additional HL > td
    "how the electrodes are cleaned and dried before weighing": "質量をはかる前の、電極の洗い方と乾かし方",

    // Aim, variables and safety > table > Additional HL > td
    "rinse, then dry in the same way every time": "水洗いしてから、毎回同じ方法で乾かす",

    // Aim, variables and safety > h3
    "Equipment": "器具",

    // Aim, variables and safety > li
    "Metal strips: magnesium ribbon, zinc, iron, copper and (if available) silver, about 1 cm × 5 cm; emery paper": "金属の板：マグネシウムリボン、亜鉛、鉄、銅、（あれば）銀。約 1 cm × 5 cm。紙やすり",

    // Aim, variables and safety > li
    "Solutions at 1.0 mol dm<sup>−3</sup> of the nitrates or sulfates of the metals, in 100 cm<sup>3</sup> beakers; 1.0 mol dm<sup>−3</sup> potassium nitrate for the salt bridge; strips of filter paper": "それぞれの金属の硝酸塩または硫酸塩の 1.0 mol dm<sup>−3</sup> 水溶液を 100 cm<sup>3</sup> のビーカーに用意する。塩橋用に 1.0 mol dm<sup>−3</sup> の硝酸カリウム水溶液。ろ紙の細片",

    // Aim, variables and safety > li
    "Digital voltmeter, two leads with crocodile clips": "デジタル電圧計、ワニ口クリップつきのリード線 2 本",

    // Aim, variables and safety > Additional HL > li
    "Two copper foil electrodes of about 6–7 g each (and a graphite rod), copper(II) sulfate solution, a DC supply of about 6 V, an ammeter, a variable resistor, a stopwatch, a balance, propanone for drying": "それぞれ約 6〜7 g の銅箔の電極 2 枚（と黒鉛棒）、硫酸銅(II)水溶液、約 6 V の直流電源、電流計、可変抵抗器、ストップウォッチ、電子てんびん、乾燥用のプロパノン",

    // Aim, variables and safety > p
    "Wear eye protection. Copper(II) sulfate solution is harmful and bad for aquatic life, and silver nitrate is corrosive and stains skin and clothes black, so avoid skin contact and wash your hands afterwards. Collect used solutions for disposal: do not pour metal-ion solutions down the sink. Magnesium ribbon is safe to handle but must be kept away from flames. Do not make the salt bridge from potassium chloride if silver ions are present: white silver chloride would form in the paper. Only use the supply at the voltage your teacher gives; do not short-circuit it. Propanone is highly flammable: dry the electrodes away from flames and with a small amount only.": "保護眼鏡をつけます。硫酸銅(II)水溶液は有害で、水生生物に害があります。硝酸銀は腐食性があり、皮膚や衣類を黒く染めます。皮膚につけないようにし、終わったら手を洗います。使った溶液は回収して処分します。金属イオンの溶液を流しに捨ててはいけません。マグネシウムリボンは手で触っても安全ですが、炎から遠ざけておきます。銀イオンがあるときは、塩化カリウムで塩橋をつくってはいけません。ろ紙の中に白い塩化銀ができてしまいます。電源は、先生が指示する電圧だけで使い、ショートさせてはいけません。プロパノンは非常に引火しやすいので、炎から離れた場所で、少量だけ使って電極を乾かします。",

    // Method > h2
    "Method": "方法",

    // Method > h3
    "Part A: voltaic cells": "パート A：ボルタ電池",

    // Method > li
    "Rub each metal strip with emery paper and rinse it. <em>Why:</em> a layer of oxide on the metal (especially on magnesium) would act as a barrier and lower the voltage.": "金属の板を紙やすりでみがき、水洗いします。<em>理由：</em>金属（特にマグネシウム）の表面の酸化物の層は障壁になり、電圧を下げてしまいます。",

    // Method > li
    "Pour about 50 cm<sup>3</sup> of each 1.0 mol dm<sup>−3</sup> solution into its own beaker, and dip the matching metal in it.": "1.0 mol dm<sup>−3</sup> の各溶液を約 50 cm<sup>3</sup> ずつ、別々のビーカーに注ぎ、対応する金属を浸します。",

    // Method > li
    "Soak a strip of filter paper in potassium nitrate solution and bend it so that each end dips into a different beaker. <em>Why:</em> ions can now move between the beakers, and the circuit is complete.": "ろ紙の細片に硝酸カリウム水溶液をしみこませ、両端がそれぞれ別のビーカーに浸るように曲げます。<em>理由：</em>これでビーカーの間をイオンが移動でき、回路がつながります。",

    // Method > li
    "Connect the voltmeter, with the red lead on one metal and the black lead on the other. Note which metal has the red lead.": "電圧計をつなぎます。赤のリード線を一方の金属に、黒のリード線をもう一方の金属につなぎます。どちらの金属に赤のリード線をつないだかを記録しておきます。",

    // Method > li
    "Wait for the reading to settle, then record the voltage with its sign. <em>Why:</em> the sign tells you which electrode is positive.": "読みが安定するのを待ち、電圧を符号つきで記録します。<em>理由：</em>符号から、どちらの電極が正かがわかります。",

    // Method > li
    "Repeat for the other pairs. Use a fresh salt bridge each time, and repeat each pair at least three times.": "ほかの組み合わせでも繰り返します。そのつど新しい塩橋を使い、それぞれの組み合わせを少なくとも 3 回繰り返します。",

    // Method > li
    "Optional: remove the salt bridge and note the reading. Repeat one pair with a more dilute solution on one side and note the change.": "発展：塩橋を外して、読みを記録します。1 つの組み合わせで、片側の溶液をもっとうすくして繰り返し、変化を記録します。",

    // Method > Additional HL > h3
    "Part B: electrolysis of copper(II) sulfate (HL)": "パート B：硫酸銅(II)の電気分解（HL）",

    // Method > Additional HL > li
    "Clean two copper electrodes with emery paper, rinse them with water and then propanone, dry them and weigh each one. Mark the cathode. <em>Why:</em> a clean, dry electrode gives a reliable starting mass.": "銅の電極 2 枚を紙やすりでみがき、水洗いしてからプロパノンで洗い、乾かして、それぞれの質量をはかります。カソードにするほうに印をつけます。<em>理由：</em>きれいで乾いた電極なら、最初の質量が信頼できます。",

    // Method > Additional HL > li
    "Set up the circuit: DC supply, ammeter and variable resistor in series with the cell. The electrode on the negative terminal is the cathode. Both electrodes dip into the solution to the same depth, without touching.": "回路をつくります。直流電源、電流計、可変抵抗器を、電解槽と直列につなぎます。負の端子につないだ電極がカソードです。2 枚の電極は、触れ合わないようにして、同じ深さまで溶液に浸します。",

    // Method > Additional HL > li
    "Switch on and adjust the resistor so that the ammeter reads about 0.40 A. Start the stopwatch. Read the current every few minutes and keep it steady.": "スイッチを入れ、電流計が約 0.40 A になるように抵抗器を調整します。ストップウォッチを始動します。数分おきに電流を読み、一定に保ちます。",

    // Method > Additional HL > li
    "After 20 minutes switch off. Remove both electrodes carefully, rinse them gently with water, then with propanone, and dry them. <em>Why:</em> a damp electrode would weigh too much.": "20 分たったらスイッチを切ります。2 枚の電極を注意して取り出し、水でそっと洗い、プロパノンで洗ってから乾かします。<em>理由：</em>ぬれた電極は、実際より重くはかれてしまいます。",

    // Method > Additional HL > li
    "Weigh each electrode again. Record the changes. Note what you see at each electrode and the colour of the solution.": "それぞれの電極の質量をもう一度はかります。変化を記録します。それぞれの電極で見えたことと、溶液の色も記録します。",

    // Run the experiment > data-toc attribute
    // Run the experiment > h2
    "Run the experiment": "実験をやってみよう",

    // Run the experiment > p
    "Choose the metals and the concentration for each half-cell, then press Take reading. The voltmeter is a digital meter with an uncertainty of ±0.01 V. Each run has its own small, hidden differences in the electrodes and solutions, just as in a real lab, so a new run gives slightly different readings.": "それぞれの半電池の金属と濃度を選び、「測定する」を押します。電圧計はデジタルで、不確かさは ±0.01 V です。実際の実験室と同じように、実験のたびに、電極や溶液にそれぞれ小さな、隠れた違いがあります。そのため、新しく実験すると、読みが少しずつ変わります。",

    // Run the experiment > widget > data-title attribute
    "Voltaic cell rig": "ボルタ電池の実験装置",

    // Run the experiment > widget > figcaption
    "Press “Show analysis” to see which electrode is positive and which is negative, with the order of reactivity so far. “Swap voltmeter leads” changes the sign of the reading. The model is simplified: each run has hidden surface and solution effects, and the voltmeter has a little noise. The graph and the comparison columns are for HL.": "「分析を表示」を押すと、どちらの電極が正でどちらが負か、そしてここまでの反応性の順序が表示されます。「電圧計のリード線を入れ替える」と、読みの符号が変わります。このモデルは単純化してあります。実験のたびに、表面や溶液の隠れた影響があり、電圧計にも少しノイズがあります。グラフと、教科書の値とくらべる列は HL の内容です。",

    // Run the experiment > h3
    // Run the experiment > Additional HL > h3
    "Runs to try": "試してみよう",

    // Run the experiment > li
    "Zinc and copper at 1.0 mol dm<sup>−3</sup>, with a salt bridge. Take three readings. Which electrode is positive?": "亜鉛と銅を 1.0 mol dm<sup>−3</sup> で、塩橋をつけて測ります。3 回測りましょう。どちらの電極が正ですか。",

    // Run the experiment > li
    "Swap the voltmeter leads and take a reading. What changes, and what stays the same?": "電圧計のリード線を入れ替えて測ります。何が変わり、何が変わりませんか。",

    // Run the experiment > li
    "Remove the salt bridge. What does the voltmeter show, and why?": "塩橋を外します。電圧計は何を示しますか。それはなぜですか。",

    // Run the experiment > li
    "Take readings for as many pairs as you can at 1.0 mol dm<sup>−3</sup> and use them to put all five metals in order.": "1.0 mol dm<sup>−3</sup> で、できるだけ多くの組み合わせを測り、その結果から 5 種類の金属すべてを順番に並べます。",

    // Run the experiment > li
    "Zinc and copper again, with the copper solution diluted to 0.010 mol dm<sup>−3</sup>. Does the voltage go up or down?": "もう一度、亜鉛と銅で測りますが、今度は銅の溶液を 0.010 mol dm<sup>−3</sup> にうすめます。電圧は上がりますか、下がりますか。",

    // Run the experiment > li
    "Copper in both beakers, with 1.0 mol dm<sup>−3</sup> on one side and 0.010 mol dm<sup>−3</sup> on the other. What do you notice?": "両方のビーカーに銅を使い、片方は 1.0 mol dm<sup>−3</sup>、もう片方は 0.010 mol dm<sup>−3</sup> にします。何に気づきますか。",

    // Run the experiment > Additional HL > h3
    "Electrolysis with copper electrodes (HL)": "銅電極での電気分解（HL）",

    // Run the experiment > Additional HL > p
    "Choose the current, the time and the balance, start the electrolysis, then remove, dry and weigh both electrodes. The model is simplified. The clock runs faster than real time.": "電流、時間、電子てんびんを選んで電気分解を始め、そのあと 2 枚の電極を取り出し、乾かして、質量をはかります。モデルは単純化してあります。時計は実際より速く進みます。",

    // Run the experiment > widget > Additional HL > data-title attribute
    "Electrolysis rig": "電気分解の実験装置",

    // Run the experiment > widget > Additional HL > figcaption
    "The mass before and after is given with the resolution of the balance you choose. Try a damp electrode, a graphite anode and the more precise balance, and compare the points on the graph with the line where gain equals loss.": "前後の質量は、選んだ電子てんびんの分解能で表示されます。ぬれた電極、黒鉛のアノード、より精密な電子てんびんを試して、グラフの点を、増加量 = 減少量の直線とくらべましょう。",

    // Run the experiment > Additional HL > li
    "Copper anode, about 0.40 A, 20 minutes, dried fully. Compare the mass gained with the mass lost.": "銅のアノード、約 0.40 A、20 分、完全に乾かします。増加した質量と減少した質量をくらべましょう。",

    // Run the experiment > Additional HL > li
    "Repeat with the balance reading to 0.001 g. How does the agreement look now?": "電子てんびんを 0.001 g まで読むものにして繰り返します。一致の具合はどう見えますか。",

    // Run the experiment > Additional HL > li
    "Weigh the electrodes while damp. What happens to the masses?": "電極がぬれたまま質量をはかります。質量はどうなりますか。",

    // Run the experiment > Additional HL > li
    "Use a graphite anode. What happens at the anode, to the anode mass, and to the colour of the solution?": "黒鉛のアノードを使います。アノードでは何が起こりますか。アノードの質量と溶液の色はどうなりますか。",

    // Run the experiment > key idea > p
    "The sign of the voltmeter reading depends on how the leads are connected, so always write down which metal has the red lead. A negative reading is not wrong: it means the red lead is on the negative electrode (the anode).": "電圧計の読みの符号は、リード線のつなぎ方で決まります。だから、どちらの金属に赤のリード線をつないだかを、必ず書き留めておきましょう。負の読みは間違いではありません。赤のリード線が負極（アノード）についている、という意味です。",

    // Processing the data > data-toc attribute
    // Processing the data > h2
    "Processing the data": "データを処理する",

    // Processing the data > p
    "To find the order of reactivity, take each cell in turn. The electrode with the positive reading for the red lead is the cathode: that metal is less reactive. The other electrode is the anode: that metal is more reactive. Then put the metals in a chain.": "反応性の順序を求めるには、電池を 1 つずつ見ていきます。赤のリード線の読みが正になる電極がカソードで、その金属は反応性が低いほうです。もう一方の電極がアノードで、その金属は反応性が高いほうです。そのうえで、金属を 1 本の鎖のようにつなげます。",

    // Processing the data > table > caption
    "Cells with 1.0 mol dm<sup>−3</sup> solutions and a salt bridge (voltmeter ±0.01 V)": "1.0 mol dm<sup>−3</sup> の溶液と塩橋を使った電池（電圧計 ±0.01 V）",

    // Processing the data > table > th
    "Red lead on": "赤のリード線",

    // Processing the data > table > th
    "Black lead on": "黒のリード線",

    // Processing the data > table > th
    "Reading / V": "読み / V",

    // Processing the data > table > td
    "Zn": "Zn",

    // Processing the data > table > td
    "Cu": "Cu",

    // Processing the data > table > td
    "Ag": "Ag",

    // Processing the data > table > td
    "Fe": "Fe",

    // Processing the data > worked example > h3
    "Ranking four metals from voltmeter readings": "電圧計の読みから 4 つの金属を順位づけする",

    // Processing the data > worked example > p
    "Use the table above. For each cell, identify the anode and the cathode. Then give the order of reactivity of Zn, Fe, Cu and Ag, most reactive first.": "上の表を使います。それぞれの電池で、アノードとカソードを見分けましょう。そのうえで、Zn、Fe、Cu、Ag を、反応性の高いものから順に並べなさい。",

    // Processing the data > worked example > data-title attribute
    "Read the sign": "符号を読む",

    // Processing the data > worked example > p
    "A positive reading means the red lead is on the positive electrode (cathode). A negative reading means it is on the negative electrode (anode).": "読みが正のときは、赤のリード線が正極（カソード）についています。読みが負のときは、負極（アノード）についています。",

    // Processing the data > worked example > maths line
    "Zn/Cu −1.06 V: red on Zn, negative, so Zn is the anode and Cu is the cathode": "Zn/Cu −1.06 V：赤は Zn、負なので、Zn がアノード、Cu がカソード",

    // Processing the data > worked example > maths line
    "Cu/Ag −0.45 V: Cu is the anode, Ag is the cathode": "Cu/Ag −0.45 V：Cu がアノード、Ag がカソード",

    // Processing the data > worked example > maths line
    "Fe/Zn +0.30 V: red on Fe, positive, so Fe is the cathode and Zn is the anode": "Fe/Zn +0.30 V：赤は Fe、正なので、Fe がカソード、Zn がアノード",

    // Processing the data > worked example > maths line
    "Fe/Cu −0.76 V: Fe is the anode, Cu is the cathode": "Fe/Cu −0.76 V：Fe がアノード、Cu がカソード",

    // Processing the data > worked example > data-title attribute
    "The anode metal is more reactive": "アノードの金属のほうが反応性が高い",

    // Processing the data > worked example > p
    "The metal that is oxidized more readily is the more reactive one, so it is the anode.": "酸化されやすい金属のほうが反応性が高いので、その金属がアノードです。",

    // Processing the data > worked example > data-title attribute
    "Make one chain": "1 本の鎖にする",

    // Processing the data > worked example > p
    "Link the pairs so that each metal appears once.": "どの金属も 1 回ずつ出てくるように、組み合わせをつなぎます。",

    // Processing the data > worked example > data-title attribute
    "Check against the sizes": "大きさをたしかめる",

    // Processing the data > worked example > p
    "The bigger the gap in reactivity, the bigger the voltage.": "反応性の差が大きいほど、電圧も大きくなります。",

    // Processing the data > worked example > maths line
    "Zn–Cu (1.06 V) is bigger than Fe–Cu (0.76 V), as Zn is further from Cu than Fe is": "Zn–Cu (1.06 V) は Fe–Cu (0.76 V) より大きい：Zn は Fe よりも Cu から離れているため",

    // Processing the data > worked example > p
    "Order of reactivity: <b>Zn &gt; Fe &gt; Cu &gt; Ag</b>. In each cell the more reactive metal is the anode (negative), and electrons flow through the wire from it to the less reactive metal.": "反応性の順序：<b>Zn &gt; Fe &gt; Cu &gt; Ag</b>。どの電池でも、反応性の高い金属がアノード（負極）で、電子は導線の中を、そこから反応性の低い金属へ流れます。",

    // Processing the data > common mistake > p
    "Do not say “electrons flow through the salt bridge”, and do not choose the cathode by its reading alone without the lead position. Electrons go through the wire. Ions go through the salt bridge.": "「電子が塩橋の中を流れる」と言ってはいけません。また、リード線の位置を見ずに、読みだけでカソードを決めてもいけません。電子が通るのは導線で、イオンが通るのが塩橋です。",

    // Processing the data > try it > p
    "An iron–copper cell with a salt bridge gives a reading of 0.74 V on a voltmeter with an uncertainty of ±0.01 V. Calculate the percentage uncertainty of the reading.": "鉄と銅の電池に塩橋をつけたところ、不確かさ ±0.01 V の電圧計で 0.74 V と読めました。この読みの百分率の不確かさを計算しなさい。",

    // Processing the data > try it > li
    "Percentage uncertainty = absolute uncertainty ÷ reading × 100.": "百分率の不確かさ = 絶対不確かさ ÷ 読み × 100。",

    // Processing the data > try it > maths line
    "% uncertainty = 0.01 ÷ 0.74 × 100 = 1.35 %": "百分率の不確かさ = 0.01 ÷ 0.74 × 100 = 1.35 %",

    // Processing the data > try it > p
    "About 1.4 %. Quote the reading as 0.74 ± 0.01 V.": "約 1.4 % です。読みは 0.74 ± 0.01 V と書きます。",

    // Processing the data > Additional HL > h3
    "Comparing with the textbook values (HL)": "教科書の値とくらべる（HL）",

    // Processing the data > worked example > Additional HL > h3
    "Zinc–copper: measured against textbook": "亜鉛と銅：測定値と教科書の値",

    // Processing the data > worked example > Additional HL > p
    "Four readings of a zinc–copper cell with 1.0 mol dm<sup>−3</sup> solutions are 1.05 V, 1.07 V, 1.06 V and 1.06 V (voltmeter ±0.01 V). Use E<sup>⦵</sup>(Cu<sup>2+</sup>/Cu) = +0.34 V and E<sup>⦵</sup>(Zn<sup>2+</sup>/Zn) = −0.76 V (textbook values). Calculate the percentage difference from the textbook cell potential and say whether random uncertainty explains it.": "1.0 mol dm<sup>−3</sup> の溶液を使った亜鉛と銅の電池を 4 回測ると、1.05 V、1.07 V、1.06 V、1.06 V でした（電圧計 ±0.01 V）。E<sup>⦵</sup>(Cu<sup>2+</sup>/Cu) = +0.34 V、E<sup>⦵</sup>(Zn<sup>2+</sup>/Zn) = −0.76 V（教科書の値）を使います。教科書の起電力との百分率の差を計算し、偶然の不確かさで説明できるかどうかを述べなさい。",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Mean of the readings": "読みの平均",

    // Processing the data > worked example > Additional HL > p
    "A mean of repeats reduces random error.": "繰り返した測定の平均をとると、偶然誤差が小さくなります。",

    // Processing the data > worked example > Additional HL > maths line
    "mean = (1.05 + 1.07 + 1.06 + 1.06) ÷ 4 = 4.24 ÷ 4 = 1.06 V": "平均 = (1.05 + 1.07 + 1.06 + 1.06) ÷ 4 = 4.24 ÷ 4 = 1.06 V",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Textbook cell potential": "教科書の起電力",

    // Processing the data > worked example > Additional HL > p
    "Copper has the more positive value, so it is the cathode. Zinc is the anode.": "銅のほうが値が正で大きいので、銅がカソードです。亜鉛がアノードです。",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Percentage difference": "百分率の差",

    // Processing the data > worked example > Additional HL > p
    "|measured − textbook| ÷ textbook × 100.": "|測定値 − 教科書の値| ÷ 教科書の値 × 100。",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Percentage uncertainty": "百分率の不確かさ",

    // Processing the data > worked example > Additional HL > p
    "Compare the difference with the uncertainty of the measurement.": "差を、測定の不確かさとくらべます。",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Conclusion": "結論",

    // Processing the data > worked example > Additional HL > p
    "The difference (3.6 %) is larger than the uncertainty (0.9 %), and the repeats agree closely.": "差 (3.6 %) は不確かさ (0.9 %) より大きく、繰り返した測定どうしもよく一致しています。",

    // Processing the data > worked example > Additional HL > maths line
    "so a <b>systematic error</b> is likely, not just reading error": "したがって、単なる読みの誤差ではなく、<b>系統誤差</b>がある可能性が高い",

    // Processing the data > worked example > Additional HL > p
    "The measured value, 1.06 V, is 3.6 % below the textbook 1.10 V. This is bigger than the 0.9 % uncertainty, so random reading error does not explain it. Likely causes: the solutions are not exactly standard (concentration, temperature), a film on the zinc, or an effect at the salt bridge.": "測定値の 1.06 V は、教科書の 1.10 V より 3.6 % 低くなっています。これは不確かさの 0.9 % より大きいので、読みの偶然誤差では説明できません。考えられる原因は、溶液が厳密には標準状態ではないこと（濃度、温度）、亜鉛の表面の膜、塩橋での影響です。",

    // Processing the data > try it > Additional HL > p
    "A copper–silver cell with 1.0 mol dm<sup>−3</sup> solutions reads 0.44 V. Use E<sup>⦵</sup>(Ag<sup>+</sup>/Ag) = +0.80 V and E<sup>⦵</sup>(Cu<sup>2+</sup>/Cu) = +0.34 V (textbook values). Calculate the percentage difference of the measured voltage from E<sup>⦵</sup><sub>cell</sub>.": "1.0 mol dm<sup>−3</sup> の溶液を使った銅と銀の電池が 0.44 V を示しました。E<sup>⦵</sup>(Ag<sup>+</sup>/Ag) = +0.80 V、E<sup>⦵</sup>(Cu<sup>2+</sup>/Cu) = +0.34 V（教科書の値）を使います。測定した電圧と E<sup>⦵</sup><sub>cell</sub> との百分率の差を計算しなさい。",

    // Processing the data > try it > Additional HL > li
    "E<sup>⦵</sup><sub>cell</sub> = E<sup>⦵</sup>(cathode) − E<sup>⦵</sup>(anode). Silver is the cathode.": "E<sup>⦵</sup><sub>cell</sub> = E<sup>⦵</sup>(カソード) − E<sup>⦵</sup>(アノード)。銀がカソードです。",

    // Processing the data > try it > Additional HL > li
    "E<sup>⦵</sup><sub>cell</sub> = 0.46 V. Now use (0.46 − 0.44) ÷ 0.46 × 100.": "E<sup>⦵</sup><sub>cell</sub> = 0.46 V。次に (0.46 − 0.44) ÷ 0.46 × 100 を使います。",

    // Processing the data > try it > Additional HL > maths line
    "% difference = (0.46 − 0.44) ÷ 0.46 × 100 = 4.3 %": "百分率の差 = (0.46 − 0.44) ÷ 0.46 × 100 = 4.3 %",

    // Processing the data > try it > Additional HL > p
    "About 4 %. The reading itself has a percentage uncertainty of 0.01 ÷ 0.44 × 100 = 2.3 %, so the difference (4.3 %) is larger than the reading uncertainty and is not explained by reading error alone.": "約 4 % です。読みそのものの百分率の不確かさは 0.01 ÷ 0.44 × 100 = 2.3 % なので、差 (4.3 %) は読みの不確かさより大きく、読みの誤差だけでは説明できません。",

    // Processing the data > Additional HL > h3
    "Electrolysis: gain at the cathode, loss at the anode (HL)": "電気分解：カソードで増え、アノードで減る（HL）",

    // Processing the data > table > Additional HL > caption
    "Copper electrodes in copper(II) sulfate solution, 0.40 A for 20 minutes (balance ±0.01 g)": "硫酸銅(II)水溶液中の銅電極、0.40 A で 20 分（電子てんびん ±0.01 g）",

    // Processing the data > table > Additional HL > th
    "Electrode": "電極",

    // Processing the data > table > Additional HL > th
    "Mass before / g": "前の質量 / g",

    // Processing the data > table > Additional HL > th
    "Mass after / g": "後の質量 / g",

    // Processing the data > table > Additional HL > th
    "cathode": "カソード",

    // Processing the data > table > Additional HL > th
    "anode": "アノード",

    // Processing the data > worked example > Additional HL > h3
    "Does the cathode gain what the anode loses?": "カソードが増えた分を、アノードは失っているか",

    // Processing the data > worked example > Additional HL > p
    "Use the table. Calculate the change in mass of each electrode, the uncertainty of each change, and say whether the gain and the loss agree within the uncertainty.": "表を使います。それぞれの電極の質量の変化と、その変化の不確かさを計算し、増加量と減少量が不確かさの範囲内で一致するかどうかを述べなさい。",

    // Processing the data > worked example > Additional HL > data-title attribute
    "The changes": "質量の変化",

    // Processing the data > worked example > Additional HL > p
    "The change is after minus before.": "変化は、後から前を引いたものです。",

    // Processing the data > worked example > Additional HL > maths line
    "cathode: 6.67 − 6.52 = +0.15 g": "カソード：6.67 − 6.52 = +0.15 g",

    // Processing the data > worked example > Additional HL > maths line
    "anode: 6.31 − 6.48 = −0.17 g": "アノード：6.31 − 6.48 = −0.17 g",

    // Processing the data > worked example > Additional HL > data-title attribute
    "The uncertainties": "不確かさ",

    // Processing the data > worked example > Additional HL > p
    "A difference of two readings: add the absolute uncertainties, 0.01 + 0.01.": "2 つの読みの差なので、絶対不確かさを足します。0.01 + 0.01。",

    // Processing the data > worked example > Additional HL > maths line
    "cathode: 0.15 ± 0.02 g (13 %); anode: 0.17 ± 0.02 g (12 %)": "カソード：0.15 ± 0.02 g (13 %)；アノード：0.17 ± 0.02 g (12 %)",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Compare": "くらべる",

    // Processing the data > worked example > Additional HL > p
    "The two ranges 0.13–0.17 g and 0.15–0.19 g overlap.": "0.13–0.17 g と 0.15–0.19 g の 2 つの範囲は重なっています。",

    // Processing the data > worked example > Additional HL > maths line
    "difference = 0.17 − 0.15 = 0.02 g, about 12 % of the loss": "差 = 0.17 − 0.15 = 0.02 g、減少量の約 12 %",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Explain": "説明する",

    // Processing the data > worked example > Additional HL > p
    "Copper lost at the anode as Cu<sup>2+</sup> is the copper gained at the cathode.": "アノードで Cu<sup>2+</sup> として失われた銅が、カソードで増えた銅です。",

    // Processing the data > worked example > Additional HL > maths line
    "anode: Cu → Cu<sup>2+</sup> + 2e<sup>−</sup>; cathode: Cu<sup>2+</sup> + 2e<sup>−</sup> → Cu": "アノード：Cu → Cu<sup>2+</sup> + 2e<sup>−</sup>；カソード：Cu<sup>2+</sup> + 2e<sup>−</sup> → Cu",

    // Processing the data > worked example > Additional HL > p
    "The cathode gains 0.15 ± 0.02 g and the anode loses 0.17 ± 0.02 g. They agree within the uncertainty of the balance. The loss being a little bigger is typical: small pieces of copper flake off the anode and fall to the bottom of the beaker.": "カソードは 0.15 ± 0.02 g 増え、アノードは 0.17 ± 0.02 g 減っています。電子てんびんの不確かさの範囲内で、両者は一致しています。減少量のほうが少し大きくなるのはよくあることです。アノードから小さな銅のかけらがはがれて、ビーカーの底に落ちるからです。",

    // Processing the data > not needed for IB > Additional HL > p
    "Calculating the mass of copper from the charge, <i>Q</i> = <i>It</i>, and the Faraday constant is not required in the current IB course. If you want to check your results anyway: 0.40 A for 1200 s is 480 C, which is 480 ÷ 96 500 = 5.0 × 10<sup>−3</sup> mol of electrons, so 2.5 × 10<sup>−3</sup> mol of copper, or 0.16 g (taking M = 63.5 g mol<sup>−1</sup>). Your masses should be close to this.": "電気量 <i>Q</i> = <i>It</i> とファラデー定数から銅の質量を計算することは、現行の IB の内容では求められていません。それでも結果をたしかめたい場合は次のようにします。0.40 A で 1200 s は 480 C で、480 ÷ 96 500 = 5.0 × 10<sup>−3</sup> mol の電子になります。したがって銅は 2.5 × 10<sup>−3</sup> mol、つまり 0.16 g です（M = 63.5 g mol<sup>−1</sup> として）。自分で求めた質量は、この値に近くなるはずです。",

    // Uncertainties > data-toc attribute
    // Uncertainties > h2
    "Uncertainties": "不確かさ",

    // Uncertainties > p
    "A digital voltmeter that shows two decimal places has an uncertainty of ±0.01 V. A reading of 1.06 V has a percentage uncertainty of 0.01 ÷ 1.06 × 100 = 0.9 %. A small reading has a larger percentage uncertainty: 0.31 ± 0.01 V is 3.2 %. The sign of a reading carries information but not uncertainty.": "小数第 2 位まで表示するデジタル電圧計の不確かさは ±0.01 V です。1.06 V という読みの百分率の不確かさは、0.01 ÷ 1.06 × 100 = 0.9 % です。読みが小さいと、百分率の不確かさは大きくなります。0.31 ± 0.01 V なら 3.2 % です。読みの符号は情報を持っていますが、不確かさは持っていません。",

    // Uncertainties > table > caption
    "Uncertainties in this lab": "この実験での不確かさ",

    // Uncertainties > table > th
    "Quantity": "量",

    // Uncertainties > table > th
    "Value": "値",

    // Uncertainties > table > th
    "How the uncertainty is found": "不確かさの求め方",

    // Uncertainties > table > th
    "Cell voltage": "電池の電圧",

    // Uncertainties > table > td
    "the smallest division of the digital display": "デジタル表示の最小の目盛り",

    // Uncertainties > table > th
    "Mean of repeats": "繰り返した測定の平均",

    // Uncertainties > table > td
    "the spread of the readings (here 1.05 to 1.07) is the same size as the instrument uncertainty": "読みのばらつき（ここでは 1.05 から 1.07）が、器具の不確かさと同じ大きさ",

    // Uncertainties > table > Additional HL > th
    "Mass gained by the cathode": "カソードの質量の増加量",

    // Uncertainties > table > Additional HL > td
    "a difference of two weighings: add 0.01 + 0.01": "2 回の質量測定の差：0.01 + 0.01 を足す",

    // Uncertainties > table > Additional HL > th
    "Same, with a 0.001 g balance": "同じ量を、0.001 g の電子てんびんではかった場合",

    // Uncertainties > table > Additional HL > td
    "0.001 + 0.001; the percentage uncertainty falls from 13 % to 1.3 %": "0.001 + 0.001。百分率の不確かさは 13 % から 1.3 % に下がる",

    // Uncertainties > p
    "The rule for a sum or a difference is to add the absolute uncertainties. A difference of two numbers that are close together has a large percentage uncertainty, which is why a small mass change on a balance reading to 0.01 g is poorly known.": "和や差の場合は、絶対不確かさを足します。近い 2 つの数の差は、百分率の不確かさが大きくなります。0.01 g まで読む電子てんびんで小さな質量変化をはかっても、その値がよくわからないのは、このためです。",

    // Uncertainties > h3
    "Is the difference real?": "差は本物か",

    // Uncertainties > p
    "Compare the percentage difference between the measured and the expected value with the percentage uncertainty of the measurement.": "測定値と期待される値との百分率の差を、測定の百分率の不確かさとくらべます。",

    // Uncertainties > li
    "If the difference is smaller than the uncertainty, the result agrees with the expected value within the uncertainty.": "差が不確かさより小さければ、結果は不確かさの範囲内で期待される値と一致しています。",

    // Uncertainties > li
    "If the difference is larger and the repeats agree with one another, suspect a systematic error and say which way it moves the result.": "差のほうが大きく、繰り返した測定どうしが一致しているなら、系統誤差を疑い、その誤差が結果をどちらに動かすかを述べます。",

    // Uncertainties > exam tip (shown in English + translation) > p
    "Give an absolute uncertainty to one significant figure and quote the value to the same decimal place: 1.06 ± 0.01 V, not 1.060 ± 0.01 V. When asked whether random error explains a difference, compare the two percentages and say which is larger.": "絶対不確かさは有効数字 1 桁で表し、値も同じ小数位までそろえて書きます。1.06 ± 0.01 V であり、1.060 ± 0.01 V ではありません。偶然誤差で差が説明できるかと問われたら、2 つの百分率をくらべて、どちらが大きいかを述べます。",

    // Evaluation: errors and improvements > data-toc attribute
    // Evaluation: errors and improvements > table > caption
    "Errors and improvements": "誤差と改善",

    // Evaluation: errors and improvements > h2
    "Evaluation: errors and improvements": "評価：誤差と改善",

    // Evaluation: errors and improvements > p
    "<dfn data-def=\"Errors that scatter readings unpredictably above and below the true value. Repeating and averaging reduces their effect.\">Random errors</dfn> scatter readings both ways, so repeating and taking a mean reduces them. <dfn data-def=\"Errors that shift every reading in the same direction, for example an oxide film that lowers a cell voltage each time. Repeating does not reduce them.\">Systematic errors</dfn> push every reading the same way, so repeats do not help. You must change the method or the apparatus.": "<dfn data-def=\"読みを、真の値の上下に予測できない形でばらつかせる誤差。繰り返して平均をとると、影響が小さくなる。\">偶然誤差 <span class=\"en-term\">(random errors)</span></dfn>は、読みを両方向にばらつかせるので、繰り返して平均をとると小さくなります。<dfn data-def=\"すべての読みを同じ向きにずらす誤差。たとえば、そのたびに電池の電圧を下げる酸化物の膜。繰り返しても小さくならない。\">系統誤差 <span class=\"en-term\">(systematic errors)</span></dfn>は、すべての読みを同じ向きにずらすので、繰り返しても役に立ちません。方法や器具を変える必要があります。",

    // Evaluation: errors and improvements > data-def attribute
    "Errors that scatter readings unpredictably above and below the true value. Repeating and averaging reduces their effect.": "読みを、真の値の上下に予測できない形でばらつかせる誤差。繰り返して平均をとると、影響が小さくなる。",

    // Evaluation: errors and improvements > data-def attribute
    "Errors that shift every reading in the same direction, for example an oxide film that lowers a cell voltage each time. Repeating does not reduce them.": "すべての読みを同じ向きにずらす誤差。たとえば、そのたびに電池の電圧を下げる酸化物の膜。繰り返しても小さくならない。",

    // Evaluation: errors and improvements > table > th
    "Source of error": "誤差の原因",

    // Evaluation: errors and improvements > table > th
    "Type and effect on the result": "誤差の種類と、結果への影響",

    // Evaluation: errors and improvements > table > th
    "Realistic improvement": "現実的な改善策",

    // Evaluation: errors and improvements > table > td
    "Oxide film on the metal, especially magnesium": "金属の表面の酸化物の膜（特にマグネシウム）",

    // Evaluation: errors and improvements > table > td
    "Systematic. The metal looks less reactive, so the cell voltage is lower than expected.": "系統誤差。金属の反応性が低く見えるので、電池の電圧が期待より低くなる。",

    // Evaluation: errors and improvements > table > td
    "Rub the strip with emery paper and rinse it just before use.": "使う直前に、板を紙やすりでみがいて水洗いする。",

    // Evaluation: errors and improvements > table > td
    "Iron(II) solution partly oxidized by air to iron(III)": "鉄(II)の溶液が、空気で一部が鉄(III)に酸化されている",

    // Evaluation: errors and improvements > table > td
    "Systematic. The half-cell is not what you think it is, so voltages with iron are off.": "系統誤差。半電池が思っているものと違うので、鉄を使った電圧がずれる。",

    // Evaluation: errors and improvements > table > td
    "Use freshly made iron(II) solution.": "つくりたての鉄(II)の溶液を使う。",

    // Evaluation: errors and improvements > table > td
    "Solutions not exactly 1.0 mol dm<sup>−3</sup>, or not at 298 K": "溶液が厳密には 1.0 mol dm<sup>−3</sup> ではない、または 298 K ではない",

    // Evaluation: errors and improvements > table > td
    "Systematic. The voltage differs from the standard value (lower concentration of the cathode ion lowers it).": "系統誤差。電圧が標準の値と違ってくる（カソード側のイオンの濃度が低いと、電圧は下がる）。",

    // Evaluation: errors and improvements > table > td
    "Make solutions carefully from the same stock; record the room temperature.": "同じ原液から注意深く溶液をつくり、室温を記録する。",

    // Evaluation: errors and improvements > table > td
    "Salt bridge dried out, contaminated, or too narrow": "塩橋が乾いた、汚れた、または細すぎる",

    // Evaluation: errors and improvements > table > td
    "Systematic and random. A high resistance and a small junction voltage make the reading low or drifting.": "系統誤差であり、偶然誤差でもある。抵抗が大きく、接合部の電圧が小さいため、読みが低くなったり、ふらついたりする。",

    // Evaluation: errors and improvements > table > td
    "Use a fresh, well-soaked strip each time and keep the ends in the solutions.": "そのつど、十分にしみこませた新しい細片を使い、両端を溶液に浸したままにする。",

    // Evaluation: errors and improvements > table > td
    "Reading taken before it is steady": "読みが安定する前に測った",

    // Evaluation: errors and improvements > table > td
    "Random. Readings drift for the first seconds.": "偶然誤差。最初の数秒間は、読みがふらつく。",

    // Evaluation: errors and improvements > table > td
    "Wait for a steady value, and repeat three times.": "安定した値になるまで待ち、3 回繰り返す。",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Small pieces of copper fall off the anode": "アノードから小さな銅のかけらが落ちる",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Systematic. The anode loses more mass than the cathode gains.": "系統誤差。アノードの質量の減少量が、カソードの増加量より大きくなる。",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Filter and weigh any sludge, or use a longer, gentler run.": "沈んだかすをろ過して質量をはかるか、もっと長い時間をかけて、おだやかに行う。",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Deposit rubbed off the cathode when it is rinsed, or electrodes weighed damp": "カソードの付着物が洗うときにはがれた、または、電極がぬれたままで質量をはかった",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Systematic. Damp electrodes read too heavy; lost deposit makes the gain too small.": "系統誤差。ぬれた電極は重くはかれ、付着物が失われると増加量が小さくなる。",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Rinse gently, dry fully with propanone and warm air, and weigh when dry.": "そっと洗い、プロパノンと温風で完全に乾かして、乾いてからはかる。",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Balance reads to 0.01 g for a change of 0.15 g": "0.15 g の変化に対して、電子てんびんは 0.01 g まで読む",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Random. The percentage uncertainty is about 13 %.": "偶然誤差。百分率の不確かさは約 13 %。",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Use a balance reading to 0.001 g, or a longer time or a higher current.": "0.001 g まで読む電子てんびんを使うか、時間を長くするか、電流を大きくする。",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Current drifts during the run": "実験中に電流がずれていく",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Random. The mass deposited is not for the mean current you assumed.": "偶然誤差。付着した質量が、仮定した平均の電流に対応しなくなる。",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Adjust the resistor and record the current regularly, then use the mean.": "抵抗器を調整し、電流を定期的に記録して、平均を使う。",

    // Evaluation: errors and improvements > common mistake > p
    "“Human error” or “use more accurate equipment” earns no marks. Name the error, say which way it moves the result, and give an improvement that fixes that error.": "「ヒューマンエラー」や「もっと正確な器具を使う」では、点数になりません。誤差の名前を挙げ、それが結果をどちらに動かすかを述べ、その誤差を解消する改善策を示します。",

    // Exam practice > data-toc attribute
    // Exam practice > h2
    "Exam practice": "試験対策",

    // Exam practice > p
    "These questions are in the style of Paper 1B: they are built on the experiment you have just done. Questions marked HL are Additional HL. Work on paper first, then check.": "これらの問題は Paper 1B 形式で、いま行った実験をもとにしています。HL と示した問題は Additional HL の内容です。まず紙の上で考えてから、答え合わせをしましょう。",

    // Exam practice > data-title attribute
    "Lab 16 exam practice": "実験 16 の試験対策",

    // Exam practice > not needed for IB > p
    "You do not need to use the Nernst equation or calculate the effect of concentration on a cell voltage: the concentration effect here is a trend only. Calculations with charge, current and the Faraday constant are not in the current IB course. For standard electrode potentials, use the values you are given in the question.": "ネルンストの式を使ったり、濃度が電池の電圧に与える影響を計算したりする必要はありません。ここでの濃度の影響は、傾向だけです。電気量、電流、ファラデー定数を使う計算は、現行の IB の内容に含まれません。標準電極電位は、問題で与えられた値を使います。",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Magnesium, Mg": "マグネシウム、Mg",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Zinc, Zn": "亜鉛、Zn",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Iron, Fe": "鉄、Fe",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Copper, Cu": "銅、Cu",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Silver, Ag": "銀、Ag",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "1.0 mol dm⁻³": "1.0 mol dm⁻³",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "0.10 mol dm⁻³": "0.10 mol dm⁻³",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "0.010 mol dm⁻³": "0.010 mol dm⁻³",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Left half-cell: metal": "左の半電池：金属",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Left half-cell: ion concentration": "左の半電池：イオンの濃度",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Right half-cell: metal": "右の半電池：金属",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Right half-cell: ion concentration": "右の半電池：イオンの濃度",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Salt bridge": "塩橋",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Filter paper soaked in KNO₃(aq)": "KNO₃(aq) をしみこませたろ紙",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "None (circuit not complete)": "なし（回路がつながっていない）",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Take reading": "測定する",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Swap voltmeter leads": "電圧計のリード線を入れ替える",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Show analysis": "分析を表示",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "New run": "新しい実験",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Voltmeter": "電圧計",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Leads": "リード線",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Readings": "測定値",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Order so far": "ここまでの順序",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Apparatus: two beakers, each with a metal strip in a solution of its own ions, joined by a salt bridge and by a wire through a voltmeter. After you press Take reading with the analysis shown, the drawing marks the anode and cathode and the direction of electron flow.": "装置：2 つのビーカーに、それぞれ金属の板を自分のイオンの溶液に入れ、塩橋と、電圧計を通る導線でつなぎます。分析を表示した状態で「測定する」を押すと、図にアノードとカソード、電子の流れる向きが示されます。",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "{v} V": "{v} V",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "No salt bridge: the circuit is broken, so no current can flow.": "塩橋なし：回路が切れているので、電流は流れません。",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "red lead on the right electrode, black lead on the left": "赤のリード線は右の電極、黒は左",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "red lead on the left electrode, black lead on the right": "赤のリード線は左の電極、黒は右",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "{order} (from 1 pair with 1.0 mol dm⁻³ solutions; the most reactive metal is first)": "{order}（1.0 mol dm⁻³ の溶液を使った 1 組から。反応性が最も高い金属が最初）",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "{order} (from {n} pairs with 1.0 mol dm⁻³ solutions; the most reactive metal is first)": "{order}（1.0 mol dm⁻³ の溶液を使った {n} 組から。反応性が最も高い金属が最初）",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Record some readings for different metals, all at 1.0 mol dm⁻³ with a salt bridge.": "金属の組み合わせを変えて、すべて 1.0 mol dm⁻³ で塩橋をつけ、いくつか測定値を記録しましょう。",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Hide analysis": "分析を隠す",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Raw data: voltmeter readings": "生データ：電圧計の読み",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Run": "回",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Left half-cell": "左の半電池",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Right half-cell": "右の半電池",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Voltmeter reading / V": "電圧計の読み / V",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "±0.01 V": "±0.01 V",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Positive electrode (cathode)": "正の電極（カソード）",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Negative electrode (anode)": "負の電極（アノード）",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Textbook ΔE⦵ / V": "教科書の ΔE⦵ / V",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Difference from textbook / %": "教科書の値との差 / %",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "No readings yet. Press Take reading.": "まだ測定値がありません。「測定する」を押してください。",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "yes": "あり",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "none": "なし",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Graph of measured cell voltage against textbook cell voltage for the readings with 1.0 mol dm⁻³ solutions. The line shows where perfect agreement would fall.": "1.0 mol dm⁻³ の溶液で測定した読みについて、測定した電池の電圧を教科書の電池の電圧に対してプロットしたグラフ。直線は、完全に一致したときの位置を示します。",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Textbook E⦵ difference / V": "教科書の E⦵ の差 / V",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Measured cell voltage / V": "測定した電池の電圧 / V",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "perfect agreement": "完全に一致",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "your readings": "自分の測定値",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "cathode (+)": "カソード (+)",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "anode (−)": "アノード (−)",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "salt bridge": "塩橋",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "no salt bridge": "塩橋なし",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "red": "赤",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "black": "黒",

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
    "Anode (positive electrode)": "アノード（正の電極）",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Copper": "銅",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Graphite (inert)": "黒鉛（不活性）",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Current setting": "電流の設定",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "about 0.20 A": "約 0.20 A",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "about 0.40 A": "約 0.40 A",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "about 0.60 A": "約 0.60 A",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Time": "時間",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "10 min": "10 分",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "20 min": "20 分",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "30 min": "30 分",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Balance": "電子てんびん",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "2 d.p., ±0.01 g": "小数第 2 位、±0.01 g",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "3 d.p., ±0.001 g": "小数第 3 位、±0.001 g",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Before weighing again": "もう一度はかる前に",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Rinse, then dry fully with propanone and warm air": "水洗いし、プロパノンと温風で完全に乾かす",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Rinse with water and weigh at once (damp)": "水洗いして、ぬれたまますぐにはかる",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Start electrolysis": "電気分解を始める",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Skip to the end": "最後まで進める",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Remove, dry and weigh the electrodes": "電極を取り出し、乾かして、質量をはかる",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "New electrodes": "新しい電極",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Clear table": "表を消す",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Ammeter": "電流計",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Mean current": "平均の電流",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Cathode before": "カソードの前",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Anode before": "アノードの前",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Observations": "観察",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Apparatus: a beaker of blue copper(II) sulfate solution with two electrodes connected to a direct-current supply through an ammeter. The negative electrode is the cathode and the positive electrode is the anode. Arrows show the direction of electron flow in the wire and the movement of copper ions.": "装置：青い硫酸銅(II)水溶液の入ったビーカーに、2 つの電極を入れ、電流計を通して直流電源につなぎます。負の電極がカソード、正の電極がアノードです。矢印は、導線の中の電子の流れる向きと、銅イオンの移動を示します。",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "{m} min {s} s": "{m} 分 {s} 秒",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "0.00 A": "0.00 A",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "{i} A": "{i} A",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "not yet": "まだ",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "{m} g": "{m} g",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Both electrodes have been weighed and cleaned. The solution is blue. Start the electrolysis.": "2 つの電極の質量をはかり、洗ってあります。溶液は青色です。電気分解を始めましょう。",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Cathode: pink-brown copper deposit. Anode: thinner, dull surface, with a little dark copper sludge on the bottom of the beaker. The solution is just as blue as before.": "カソード：赤茶色の銅が付着。アノード：うすくなり、表面はくすんで、ビーカーの底に少し黒っぽい銅のかすがたまる。溶液の青さは前と同じ。",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Cathode: pink-brown copper deposit. Anode: unchanged, but bubbles of a colourless gas formed on it (oxygen). The blue solution is paler.": "カソード：赤茶色の銅が付着。アノード：変わらないが、表面に無色の気体（酸素）の泡ができた。青い溶液の色はうすくなった。",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Cathode: a pink-brown layer is forming. Anode: the surface turns dull. The solution stays blue.": "カソード：赤茶色の層ができている。アノード：表面がくすんでいく。溶液は青いまま。",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Cathode: a pink-brown layer is forming. Anode: bubbles of gas. The blue colour fades slowly.": "カソード：赤茶色の層ができている。アノード：気体の泡が出ている。青い色がゆっくりうすくなる。",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Pause": "一時停止",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Continue": "続ける",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Run finished": "実験が終了しました",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Raw data: masses of the electrodes": "生データ：電極の質量",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Anode": "アノード",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Mean current / A": "平均の電流 / A",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "±0.01 A": "±0.01 A",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Time / min": "時間 / 分",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Cathode before / g": "カソードの前 / g",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Cathode after / g": "カソードの後 / g",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Cathode change / g": "カソードの変化 / g",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Anode before / g": "アノードの前 / g",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Anode after / g": "アノードの後 / g",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Anode change / g": "アノードの変化 / g",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "No results yet. Run the electrolysis, then remove, dry and weigh the electrodes.": "まだ結果がありません。電気分解を行い、電極を取り出し、乾かして、質量をはかってください。",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "copper": "銅",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "graphite": "黒鉛",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "gain = loss": "増加量 = 減少量",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "copper anode": "銅のアノード",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "graphite anode": "黒鉛のアノード",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Graph of the mass gained by the cathode against the mass lost by the anode for each run. The line shows where the two would be equal.": "それぞれの実験について、カソードの質量の増加量を、アノードの質量の減少量に対してプロットしたグラフ。直線は、両者が等しくなる位置を示します。",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Mass lost by the anode / g": "アノードの質量の減少量 / g",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Mass gained by the cathode / g": "カソードの質量の増加量 / g",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "DC supply": "直流電源",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "cathode (−)": "カソード (−)",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "anode (+)": "アノード (+)",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "CuSO₄(aq)": "CuSO₄(aq)",

  }
});
