/* lab-electrochem — ko translation overlay for IB Chem Lab (page text, attributes, widget strings).
   Each entry: a comment saying where the text appears, then "English source": "translation".
   Fill in the translation; leave "" for "not translated yet" (English is shown). Never edit the English key.
   Rules, lints and workflow: docs/TRANSLATING.md. */
S1.i18n.register('ko', 'lab-electrochem', {
  strings: {

    // page title (browser tab)
    "Lab 16 Voltaic cells and electrolysis | IB Chem Lab": "실험 16 볼타 전지와 전기 분해 | IB Chem Lab",

    // Voltaic cells and electrolysis > page header > p
    "Lab 16 · Reactivity 3.2": "실험 16 · Reactivity 3.2",

    // Voltaic cells and electrolysis > page header > h1
    "Voltaic cells and electrolysis": "볼타 전지와 전기 분해",

    // Voltaic cells and electrolysis > page header > span
    "What can the voltage of a cell, and the change in mass of its electrodes, tell us about how readily metals lose electrons?": "전지의 전압과 전극의 질량 변화를 보면, 금속이 전자를 얼마나 쉽게 잃는지 알 수 있을까요?",

    // What you need to be able to do > h2
    "What you need to be able to do": "할 수 있어야 하는 것",

    // What you need to be able to do > p
    "This lab practises the skills behind Reactivity 3.2. Voltaic cells, the anode and cathode, the salt bridge and the activity series are SL and HL core. Standard electrode potentials, cell potentials, the electrolysis of an aqueous solution and electroplating are Additional HL, and they are marked HL below. Tick each item when you can do it without help.": "이 실험에서는 Reactivity 3.2의 바탕이 되는 기능을 연습해요. 볼타 전지, 애노드와 캐소드, 염다리, 반응성 계열은 SL과 HL 공통 내용이에요. 표준 전극 전위, 전지 전위, 수용액의 전기 분해, 전기 도금은 추가 HL 내용이며 아래에 HL로 표시했어요. 도움 없이 할 수 있게 되면 각 항목에 체크하세요.",

    // What you need to be able to do > checklist > span
    "Plan a voltaic cell experiment: name the independent, dependent and controlled variables, and give real safety precautions.": "볼타 전지 실험을 계획하고, 독립변수, 종속변수, 통제변수를 말하고, 실제로 지켜야 할 안전 수칙을 쓸 수 있다.",

    // What you need to be able to do > checklist > span
    "Describe how a cell is built from two half-cells, a salt bridge and a voltmeter, and read the voltmeter with the correct sign.": "두 반쪽 전지, 염다리, 전압계로 전지를 만드는 방법을 설명하고, 전압계의 눈금을 부호까지 정확히 읽을 수 있다.",

    // What you need to be able to do > checklist > span
    "Rank metals in order of reactivity from the cell voltages and the direction of electron flow.": "전지의 전압과 전자의 이동 방향으로 금속을 반응성 순서대로 나열할 수 있다.",

    // What you need to be able to do > checklist > span
    "Identify the anode and cathode, give their signs, and write the half-equation at each.": "애노드와 캐소드를 찾아 부호를 쓰고, 각 전극에서 일어나는 반쪽 반응식을 쓸 수 있다.",

    // What you need to be able to do > checklist > span
    "Explain the role of the salt bridge, and what the voltmeter shows without one.": "염다리의 역할과, 염다리가 없을 때 전압계가 무엇을 가리키는지 설명할 수 있다.",

    // What you need to be able to do > checklist > span
    "State the uncertainty of a voltmeter reading and work out a percentage uncertainty and a percentage difference.": "전압계 측정값의 불확도를 말하고, 백분율 불확도와 백분율 차이를 구할 수 있다.",

    // What you need to be able to do > checklist > span
    "Identify random and systematic errors in the method and suggest realistic improvements.": "실험 방법의 우연 오차와 계통 오차를 찾아내고, 현실적인 개선 방법을 제안할 수 있다.",

    // What you need to be able to do > checklist > Additional HL > span
    "Calculate E<sup>⦵</sup><sub>cell</sub> from textbook standard electrode potentials and compare it with the measured voltage.": "교과서의 표준 전극 전위로 E<sup>⦵</sup><sub>cell</sub>을 계산하고 측정한 전압과 비교할 수 있다.",

    // What you need to be able to do > checklist > Additional HL > span
    "Deduce the products of electrolysing copper(II) sulfate solution with copper and with graphite electrodes.": "구리 전극과 흑연 전극으로 황산 구리(II) 수용액을 전기 분해할 때 생성물을 추론할 수 있다.",

    // What you need to be able to do > checklist > Additional HL > span
    "Compare the mass gained by the cathode with the mass lost by the anode, and judge the difference against the uncertainty of the balance.": "캐소드가 얻은 질량과 애노드가 잃은 질량을 비교하고, 그 차이를 저울의 불확도에 비추어 판단할 수 있다.",

    // The chemistry behind it > data-toc attribute
    // The chemistry behind it > h2
    "The chemistry behind it": "화학 원리",

    // The chemistry behind it > p
    "A metal that is more reactive loses electrons more readily. If you put two different metals in solutions of their own ions and connect them, the more reactive metal pushes electrons round the circuit towards the less reactive one. The voltmeter measures how strongly it pushes. A bigger gap in reactivity gives a bigger voltage.": "반응성이 큰 금속일수록 전자를 더 쉽게 잃어요. 서로 다른 두 금속을 각자의 이온이 든 용액에 담그고 연결하면, 반응성이 큰 금속이 전자를 회로를 따라 반응성이 작은 금속 쪽으로 밀어내요. 전압계는 그 밀어내는 힘이 얼마나 센지 재요. 반응성의 차이가 클수록 전압도 커요.",

    // The chemistry behind it > p
    "In every cell the <dfn data-def=\"The electrode where oxidation takes place.\">anode</dfn> is where oxidation happens and the <dfn data-def=\"The electrode where reduction takes place.\">cathode</dfn> is where reduction happens. In a voltaic cell the anode is the negative electrode and the cathode is the positive one. For zinc and copper:": "모든 전지에서 <dfn data-def=\"산화가 일어나는 전극.\">애노드 <span class=\"en-term\">(anode)</span></dfn>는 산화가 일어나는 곳이고, <dfn data-def=\"환원이 일어나는 전극.\">캐소드 <span class=\"en-term\">(cathode)</span></dfn>는 환원이 일어나는 곳이에요. 볼타 전지에서는 애노드가 음극(−)이고 캐소드가 양극(+)이에요. 아연과 구리의 경우는 다음과 같아요.",

    // The chemistry behind it > data-def attribute
    "The electrode where oxidation takes place.": "산화가 일어나는 전극.",

    // The chemistry behind it > data-def attribute
    "The electrode where reduction takes place.": "환원이 일어나는 전극.",

    // The chemistry behind it > li
    "anode (−): <span class=\"chem\">Zn(s) -&gt; Zn^2+(aq) + 2e-</span>": "애노드 (−): <span class=\"chem\">Zn(s) -&gt; Zn^2+(aq) + 2e-</span>",

    // The chemistry behind it > li
    "cathode (+): <span class=\"chem\">Cu^2+(aq) + 2e- -&gt; Cu(s)</span>": "캐소드 (+): <span class=\"chem\">Cu^2+(aq) + 2e- -&gt; Cu(s)</span>",

    // The chemistry behind it > p
    "Electrons travel through the wire from the anode to the cathode. The <dfn data-def=\"A strip of filter paper or a tube holding an ionic solution such as KNO3(aq) that joins two half-cells and lets ions move between them.\">salt bridge</dfn> lets ions move so that each beaker stays electrically neutral: anions drift towards the anode half-cell and cations towards the cathode half-cell. Without it the current stops almost at once.": "전자는 도선을 따라 애노드에서 캐소드로 이동해요. <dfn data-def=\"KNO3(aq) 같은 이온 용액이 스며 있는 거름종이 띠나 관으로, 두 반쪽 전지를 연결하고 그 사이에서 이온이 움직일 수 있게 한다.\">염다리 <span class=\"en-term\">(salt bridge)</span></dfn>는 이온이 이동하게 해서 각 비커가 전기적으로 중성을 유지하게 해요. 음이온은 애노드 쪽 반쪽 전지로, 양이온은 캐소드 쪽 반쪽 전지로 움직여요. 염다리가 없으면 전류가 거의 곧바로 멈춰요.",

    // The chemistry behind it > data-def attribute
    "A strip of filter paper or a tube holding an ionic solution such as KNO3(aq) that joins two half-cells and lets ions move between them.": "KNO3(aq) 같은 이온 용액이 스며 있는 거름종이 띠나 관으로, 두 반쪽 전지를 연결하고 그 사이에서 이온이 움직일 수 있게 한다.",

    // The chemistry behind it > p
    "A digital voltmeter has a very high resistance, so it measures the voltage of the cell while hardly any current flows. It shows a positive reading when its red (+) lead is on the positive electrode (the cathode) and a negative reading when the leads are the other way round. The sign tells you which electrode is the anode.": "디지털 전압계는 저항이 매우 커서, 전류가 거의 흐르지 않는 상태에서 전지의 전압을 재요. 빨간색(+) 도선이 양극(캐소드)에 연결되면 양수로, 도선을 반대로 연결하면 음수로 표시돼요. 부호를 보면 어느 쪽 전극이 애노드인지 알 수 있어요.",

    // The chemistry behind it > p
    "For the full story, see <a href=\"../topics/r3-2.html#cells\">anode, cathode and primary cells</a> and <a href=\"../topics/r3-2.html#activity\">the activity series</a> in Reactivity 3.2.": "더 자세한 내용은 Reactivity 3.2의 <a href=\"../topics/r3-2.html#cells\">애노드, 캐소드, 1차 전지</a>와 <a href=\"../topics/r3-2.html#activity\">반응성 계열</a>을 보세요.",

    // The chemistry behind it > common mistake > p
    "The size of the electrodes does not set the voltage of the cell: a bigger zinc strip does not give a bigger reading. The voltage depends on which metals are used (and on the concentrations of the solutions). A bigger strip lets a bigger <em>current</em> flow, which is a different thing.": "전극의 크기는 전지의 전압을 정하지 않아요. 아연 조각이 더 크다고 눈금이 더 커지지는 않아요. 전압은 어떤 금속을 쓰는지(그리고 용액의 농도)에 따라 달라요. 조각이 크면 더 큰 <em>전류</em>가 흐를 수 있지만, 전류와 전압은 다른 양이에요.",

    // The chemistry behind it > Additional HL > h3
    "Putting a number on reactivity: standard electrode potentials": "반응성을 숫자로 나타내기: 표준 전극 전위",

    // The chemistry behind it > Additional HL > p
    "At HL each half-cell has a <dfn data-def=\"The potential of a half-cell measured against the standard hydrogen electrode (0.00 V) under standard conditions: 1.0 mol dm-3 ions, 298 K, 100 kPa.\">standard electrode potential</dfn>, E<sup>⦵</sup>, written for the reduction half-equation. The more negative E<sup>⦵</sup> is, the more readily the metal is oxidized. For two half-cells:": "HL에서는 각 반쪽 전지에 <dfn data-def=\"표준 조건(이온 1.0 mol dm-3, 298 K, 100 kPa)에서 표준 수소 전극(0.00 V)을 기준으로 잰 반쪽 전지의 전위.\">표준 전극 전위 <span class=\"en-term\">(standard electrode potential)</span></dfn> E<sup>⦵</sup>이 있어요. 환원 반쪽 반응식으로 나타내요. E<sup>⦵</sup>이 더 작을수록(더 음수일수록) 그 금속은 더 쉽게 산화돼요. 두 반쪽 전지에서는 다음과 같아요.",

    // The chemistry behind it > Additional HL > data-def attribute
    "The potential of a half-cell measured against the standard hydrogen electrode (0.00 V) under standard conditions: 1.0 mol dm-3 ions, 298 K, 100 kPa.": "표준 조건(이온 1.0 mol dm-3, 298 K, 100 kPa)에서 표준 수소 전극(0.00 V)을 기준으로 잰 반쪽 전지의 전위.",

    // The chemistry behind it > equation > Additional HL > maths line
    "E<sup>⦵</sup><sub>cell</sub> = E<sup>⦵</sup>(cathode) − E<sup>⦵</sup>(anode)": "E<sup>⦵</sup><sub>cell</sub> = E<sup>⦵</sup>(cathode) − E<sup>⦵</sup>(anode)",

    // The chemistry behind it > equation > Additional HL > dt
    "E⦵(cathode)": "E⦵(cathode)",

    // The chemistry behind it > equation > Additional HL > dd
    "the more positive standard electrode potential <span class=\"unit\">V</span>": "더 큰(더 양수인) 표준 전극 전위 <span class=\"unit\">V</span>",

    // The chemistry behind it > equation > Additional HL > dt
    "E⦵(anode)": "E⦵(anode)",

    // The chemistry behind it > equation > Additional HL > dd
    "the more negative standard electrode potential <span class=\"unit\">V</span>": "더 작은(더 음수인) 표준 전극 전위 <span class=\"unit\">V</span>",

    // The chemistry behind it > table > Additional HL > caption
    "Textbook standard electrode potentials used in this lab": "이 실험에서 사용하는 교과서의 표준 전극 전위",

    // The chemistry behind it > table > Additional HL > th
    "Half-equation": "반쪽 반응식",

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
    "These are textbook values. They apply to 1.0 mol dm<sup>−3</sup> solutions at 298 K. A real cell in a school laboratory is never exactly at standard conditions, so you expect the reading to be close to the textbook difference, but not the same. The order is the same as the activity series: Mg, Zn, Fe, Cu, Ag.": "이 값들은 교과서의 값이에요. 298 K에서 1.0 mol dm<sup>−3</sup> 용액일 때 적용돼요. 학교 실험실의 실제 전지는 표준 조건과 정확히 같을 수 없으므로, 측정값은 교과서의 차이와 가깝지만 같지는 않을 것으로 예상해요. 순서는 반응성 계열과 같아요: Mg, Zn, Fe, Cu, Ag.",

    // The chemistry behind it > Additional HL > p
    "Electrolysis of an aqueous solution is also HL (<a href=\"../topics/r3-2h.html#aqueous\">Reactivity 3.2.15</a>, <a href=\"../topics/r3-2h.html#electroplating\">3.2.16</a>). With a copper anode in copper(II) sulfate solution, the anode itself is oxidized, and copper moves from the anode to the cathode. The solution does not change.": "수용액의 전기 분해도 HL 내용이에요(<a href=\"../topics/r3-2h.html#aqueous\">Reactivity 3.2.15</a>, <a href=\"../topics/r3-2h.html#electroplating\">3.2.16</a>). 황산 구리(II) 수용액에서 구리를 애노드로 쓰면 애노드 자체가 산화되고, 구리가 애노드에서 캐소드로 옮겨 가요. 용액은 변하지 않아요.",

    // The chemistry behind it > Additional HL > li
    "cathode (−): <span class=\"chem\">Cu^2+(aq) + 2e- -&gt; Cu(s)</span>": "캐소드 (−): <span class=\"chem\">Cu^2+(aq) + 2e- -&gt; Cu(s)</span>",

    // The chemistry behind it > Additional HL > li
    "anode (+): <span class=\"chem\">Cu(s) -&gt; Cu^2+(aq) + 2e-</span>": "애노드 (+): <span class=\"chem\">Cu(s) -&gt; Cu^2+(aq) + 2e-</span>",

    // The chemistry behind it > Additional HL > p
    "In an electrolytic cell the signs are the other way round from a voltaic cell: the anode is positive and the cathode is negative. The oxidation and reduction processes are still at the same electrodes.": "전해 전지에서는 부호가 볼타 전지와 반대예요. 애노드가 양극이고 캐소드가 음극이에요. 산화와 환원이 일어나는 전극은 그대로예요.",

    // The chemistry behind it > key idea > p
    "Concentration matters, but only as a trend at this level. Making the ion solution at the cathode more dilute makes the cell voltage a little lower, and making the solution at the anode more dilute raises it a little. The equation that gives the exact change is not in the IB course. Try it in the rig and see the trend.": "농도도 영향을 주지만, 이 수준에서는 경향만 알면 돼요. 캐소드 쪽 이온 용액을 묽게 하면 전지의 전압이 조금 낮아지고, 애노드 쪽 용액을 묽게 하면 조금 높아져요. 정확한 변화를 구하는 식은 IB 과정에 없어요. 실험 장치로 그 경향을 직접 확인해 보세요.",

    // Aim, variables and safety > data-toc attribute
    // Aim, variables and safety > h2
    "Aim, variables and safety": "목적, 변수, 안전",

    // Aim, variables and safety > p
    "<strong>Aim:</strong> to measure the voltage of voltaic cells made from pairs of metals, to put the metals in order of reactivity, and to identify the anode and cathode of each cell. <span data-level=\"ahl\">At HL: to compare the voltages with the textbook standard electrode potentials, and to electrolyse copper(II) sulfate solution with copper electrodes and compare the mass gained by the cathode with the mass lost by the anode.</span>": "<strong>목적:</strong> 금속 두 개씩 짝지어 만든 볼타 전지의 전압을 재고, 금속을 반응성 순서대로 나열하고, 각 전지의 애노드와 캐소드를 찾는 것. <span data-level=\"ahl\">HL에서는 전압을 교과서의 표준 전극 전위와 비교하고, 구리 전극으로 황산 구리(II) 수용액을 전기 분해해서 캐소드가 얻은 질량과 애노드가 잃은 질량을 비교해요.</span>",

    // Aim, variables and safety > table > caption
    "Variables: voltaic cells": "변수: 볼타 전지",

    // Aim, variables and safety > table > th
    // Aim, variables and safety > table > Additional HL > th
    "Type": "종류",

    // Aim, variables and safety > table > th
    // Aim, variables and safety > table > Additional HL > th
    "Variable": "변수",

    // Aim, variables and safety > table > th
    // Aim, variables and safety > table > Additional HL > th
    "How it is measured or kept the same": "측정하는 방법 또는 같게 유지하는 방법",

    // Aim, variables and safety > table > th
    // Aim, variables and safety > table > Additional HL > th
    "Independent": "독립",

    // Aim, variables and safety > table > td
    "the pair of metals in the two half-cells": "두 반쪽 전지에 쓰는 금속의 짝",

    // Aim, variables and safety > table > td
    "five metals, so ten possible pairs": "금속 5가지, 따라서 가능한 짝은 10가지",

    // Aim, variables and safety > table > th
    // Aim, variables and safety > table > Additional HL > th
    "Dependent": "종속",

    // Aim, variables and safety > table > td
    "cell voltage, and which electrode is positive": "전지의 전압, 그리고 어느 전극이 양극인지",

    // Aim, variables and safety > table > td
    "digital voltmeter (±0.01 V); the sign of the reading": "디지털 전압계(±0.01 V), 측정값의 부호",

    // Aim, variables and safety > table > th
    // Aim, variables and safety > table > Additional HL > th
    "Controlled": "통제",

    // Aim, variables and safety > table > td
    "concentration of every ion solution": "모든 이온 용액의 농도",

    // Aim, variables and safety > table > td
    "1.0 mol dm<sup>−3</sup>, from the same stock solutions": "1.0 mol dm<sup>−3</sup>, 같은 원액에서 만든 것",

    // Aim, variables and safety > table > td
    "temperature": "온도",

    // Aim, variables and safety > table > td
    "room temperature, with solutions that have stood together in the room": "실온, 실험실에 함께 놓아 둔 용액",

    // Aim, variables and safety > table > td
    "salt bridge, and the state of the electrodes": "염다리와 전극의 상태",

    // Aim, variables and safety > table > td
    "a fresh strip of filter paper soaked in KNO<sub>3</sub>(aq) each time; electrodes rubbed with emery paper and rinsed": "매번 KNO<sub>3</sub>(aq)에 적신 새 거름종이 띠, 전극은 사포로 문지르고 헹굼",

    // Aim, variables and safety > table > td
    "volume of solution, same voltmeter, same time before reading": "용액의 부피, 같은 전압계, 측정 전 기다리는 시간",

    // Aim, variables and safety > table > td
    "about 50 cm<sup>3</sup> in each 100 cm<sup>3</sup> beaker; wait for a steady reading": "100 cm<sup>3</sup> 비커마다 약 50 cm<sup>3</sup>, 눈금이 안정될 때까지 기다림",

    // Aim, variables and safety > table > Additional HL > caption
    "Variables: electrolysis of copper(II) sulfate solution (HL)": "변수: 황산 구리(II) 수용액의 전기 분해 (HL)",

    // Aim, variables and safety > table > Additional HL > td
    "the anode material (copper or graphite), or the time": "애노드의 재료(구리 또는 흑연), 또는 시간",

    // Aim, variables and safety > table > Additional HL > td
    "change one at a time": "한 번에 한 가지만 바꿈",

    // Aim, variables and safety > table > Additional HL > td
    "mass gained by the cathode and mass lost by the anode": "캐소드가 얻은 질량과 애노드가 잃은 질량",

    // Aim, variables and safety > table > Additional HL > td
    "balance (±0.01 g, or ±0.001 g if available), before and after": "저울(±0.01 g, 가능하면 ±0.001 g), 전기 분해 전과 후에 측정",

    // Aim, variables and safety > table > Additional HL > td
    "current": "전류",

    // Aim, variables and safety > table > Additional HL > td
    "ammeter, adjusted with a variable resistor; read it every few minutes and take the mean": "가변 저항으로 조절하는 전류계, 몇 분마다 읽어서 평균을 냄",

    // Aim, variables and safety > table > Additional HL > td
    "time": "시간",

    // Aim, variables and safety > table > Additional HL > td
    "stopwatch": "초시계",

    // Aim, variables and safety > table > Additional HL > td
    "electrolyte and the depth of the electrodes": "전해질과 전극이 잠기는 깊이",

    // Aim, variables and safety > table > Additional HL > td
    "the same solution and the same depth each time": "매번 같은 용액, 같은 깊이",

    // Aim, variables and safety > table > Additional HL > td
    "how the electrodes are cleaned and dried before weighing": "무게를 재기 전에 전극을 닦고 말리는 방법",

    // Aim, variables and safety > table > Additional HL > td
    "rinse, then dry in the same way every time": "매번 같은 방법으로 헹구고 말림",

    // Aim, variables and safety > h3
    "Equipment": "기구",

    // Aim, variables and safety > li
    "Metal strips: magnesium ribbon, zinc, iron, copper and (if available) silver, about 1 cm × 5 cm; emery paper": "금속 조각: 마그네슘 리본, 아연, 철, 구리, (있으면) 은, 약 1 cm × 5 cm, 사포",

    // Aim, variables and safety > li
    "Solutions at 1.0 mol dm<sup>−3</sup> of the nitrates or sulfates of the metals, in 100 cm<sup>3</sup> beakers; 1.0 mol dm<sup>−3</sup> potassium nitrate for the salt bridge; strips of filter paper": "각 금속의 질산염 또는 황산염 1.0 mol dm<sup>−3</sup> 용액(100 cm<sup>3</sup> 비커에 담음), 염다리용 1.0 mol dm<sup>−3</sup> 질산 포타슘 용액, 거름종이 띠",

    // Aim, variables and safety > li
    "Digital voltmeter, two leads with crocodile clips": "디지털 전압계, 악어 클립이 달린 도선 2개",

    // Aim, variables and safety > Additional HL > li
    "Two copper foil electrodes of about 6–7 g each (and a graphite rod), copper(II) sulfate solution, a DC supply of about 6 V, an ammeter, a variable resistor, a stopwatch, a balance, propanone for drying": "각각 약 6–7 g인 구리 포일 전극 2개(그리고 흑연 막대 1개), 황산 구리(II) 수용액, 약 6 V의 직류 전원 장치, 전류계, 가변 저항, 초시계, 저울, 건조용 propanone",

    // Aim, variables and safety > p
    "Wear eye protection. Copper(II) sulfate solution is harmful and bad for aquatic life, and silver nitrate is corrosive and stains skin and clothes black, so avoid skin contact and wash your hands afterwards. Collect used solutions for disposal: do not pour metal-ion solutions down the sink. Magnesium ribbon is safe to handle but must be kept away from flames. Do not make the salt bridge from potassium chloride if silver ions are present: white silver chloride would form in the paper. Only use the supply at the voltage your teacher gives; do not short-circuit it. Propanone is highly flammable: dry the electrodes away from flames and with a small amount only.": "보안경을 쓰세요. 황산 구리(II) 수용액은 해로우며 수생 생물에 나쁜 영향을 주고, 질산 은은 부식성이 있고 피부와 옷을 검게 물들여요. 피부에 닿지 않게 하고 실험 후에 손을 씻으세요. 쓰고 난 용액은 모아서 폐기하고, 금속 이온 용액을 싱크대에 버리지 마세요. 마그네슘 리본은 만져도 안전하지만 불꽃에서 멀리 두어야 해요. 은 이온이 있을 때는 염화 포타슘으로 염다리를 만들지 마세요. 종이 속에 흰색 염화 은이 생겨요. 전원 장치는 선생님이 알려 준 전압으로만 쓰고, 단락(합선)시키지 마세요. Propanone은 인화성이 매우 크므로, 전극은 불꽃에서 멀리 떨어진 곳에서 소량만 써서 말리세요.",

    // Method > h2
    "Method": "방법",

    // Method > h3
    "Part A: voltaic cells": "A 부분: 볼타 전지",

    // Method > li
    "Rub each metal strip with emery paper and rinse it. <em>Why:</em> a layer of oxide on the metal (especially on magnesium) would act as a barrier and lower the voltage.": "금속 조각마다 사포로 문지른 뒤 헹구세요. <em>이유:</em> 금속(특히 마그네슘) 표면의 산화물 막이 장벽처럼 작용해서 전압을 낮추기 때문이에요.",

    // Method > li
    "Pour about 50 cm<sup>3</sup> of each 1.0 mol dm<sup>−3</sup> solution into its own beaker, and dip the matching metal in it.": "1.0 mol dm<sup>−3</sup> 용액을 각각 약 50 cm<sup>3</sup>씩 비커에 따르고, 그에 맞는 금속을 담그세요.",

    // Method > li
    "Soak a strip of filter paper in potassium nitrate solution and bend it so that each end dips into a different beaker. <em>Why:</em> ions can now move between the beakers, and the circuit is complete.": "거름종이 띠를 질산 포타슘 용액에 적신 뒤 구부려서 양 끝이 서로 다른 비커에 잠기게 하세요. <em>이유:</em> 이제 이온이 비커 사이를 이동할 수 있고 회로가 완성돼요.",

    // Method > li
    "Connect the voltmeter, with the red lead on one metal and the black lead on the other. Note which metal has the red lead.": "전압계를 연결하세요. 빨간 도선은 한쪽 금속에, 검은 도선은 다른 쪽 금속에 연결해요. 빨간 도선을 어느 금속에 연결했는지 기록하세요.",

    // Method > li
    "Wait for the reading to settle, then record the voltage with its sign. <em>Why:</em> the sign tells you which electrode is positive.": "눈금이 안정되면 부호와 함께 전압을 기록하세요. <em>이유:</em> 부호를 보면 어느 전극이 양극인지 알 수 있어요.",

    // Method > li
    "Repeat for the other pairs. Use a fresh salt bridge each time, and repeat each pair at least three times.": "다른 짝들도 같은 방법으로 반복하세요. 매번 새 염다리를 쓰고, 각 짝을 3번 이상 반복하세요.",

    // Method > li
    "Optional: remove the salt bridge and note the reading. Repeat one pair with a more dilute solution on one side and note the change.": "선택 사항: 염다리를 빼고 눈금을 기록하세요. 한쪽을 더 묽은 용액으로 바꾼 짝 하나를 반복하고 변화를 기록하세요.",

    // Method > Additional HL > h3
    "Part B: electrolysis of copper(II) sulfate (HL)": "B 부분: 황산 구리(II) 수용액의 전기 분해 (HL)",

    // Method > Additional HL > li
    "Clean two copper electrodes with emery paper, rinse them with water and then propanone, dry them and weigh each one. Mark the cathode. <em>Why:</em> a clean, dry electrode gives a reliable starting mass.": "구리 전극 2개를 사포로 닦고 물로, 그다음 propanone으로 헹군 뒤 말려서 각각 무게를 재세요. 캐소드에 표시를 하세요. <em>이유:</em> 깨끗하고 마른 전극이어야 처음 질량을 믿을 수 있어요.",

    // Method > Additional HL > li
    "Set up the circuit: DC supply, ammeter and variable resistor in series with the cell. The electrode on the negative terminal is the cathode. Both electrodes dip into the solution to the same depth, without touching.": "회로를 꾸미세요. 직류 전원 장치, 전류계, 가변 저항을 전지와 직렬로 연결해요. 음극 단자에 연결한 전극이 캐소드예요. 두 전극은 서로 닿지 않게 같은 깊이로 용액에 담그세요.",

    // Method > Additional HL > li
    "Switch on and adjust the resistor so that the ammeter reads about 0.40 A. Start the stopwatch. Read the current every few minutes and keep it steady.": "전원을 켜고 전류계가 약 0.40 A를 가리키도록 저항을 조절하세요. 초시계를 시작하세요. 몇 분마다 전류를 읽고 일정하게 유지하세요.",

    // Method > Additional HL > li
    "After 20 minutes switch off. Remove both electrodes carefully, rinse them gently with water, then with propanone, and dry them. <em>Why:</em> a damp electrode would weigh too much.": "20분 뒤에 전원을 끄세요. 두 전극을 조심스럽게 꺼내 물로 살살 헹구고, 이어서 propanone으로 헹군 뒤 말리세요. <em>이유:</em> 젖은 전극은 실제보다 무거워요.",

    // Method > Additional HL > li
    "Weigh each electrode again. Record the changes. Note what you see at each electrode and the colour of the solution.": "각 전극의 무게를 다시 재고 변화를 기록하세요. 각 전극에서 보이는 것과 용액의 색을 적으세요.",

    // Run the experiment > data-toc attribute
    // Run the experiment > h2
    "Run the experiment": "실험 해 보기",

    // Run the experiment > p
    "Choose the metals and the concentration for each half-cell, then press Take reading. The voltmeter is a digital meter with an uncertainty of ±0.01 V. Each run has its own small, hidden differences in the electrodes and solutions, just as in a real lab, so a new run gives slightly different readings.": "각 반쪽 전지의 금속과 농도를 고른 뒤 ‘측정’ 버튼을 누르세요. 전압계는 불확도가 ±0.01 V인 디지털 계기예요. 실제 실험실처럼 실험할 때마다 전극과 용액에 작고 보이지 않는 차이가 있어서, 새로 실험하면 측정값이 조금씩 달라져요.",

    // Run the experiment > widget > data-title attribute
    "Voltaic cell rig": "볼타 전지 장치",

    // Run the experiment > widget > figcaption
    "Press “Show analysis” to see which electrode is positive and which is negative, with the order of reactivity so far. “Swap voltmeter leads” changes the sign of the reading. The model is simplified: each run has hidden surface and solution effects, and the voltmeter has a little noise. The graph and the comparison columns are for HL.": "‘분석 보기’를 누르면 어느 전극이 양극이고 음극인지, 지금까지 알아낸 반응성 순서와 함께 볼 수 있어요. ‘전압계 도선 바꾸기’는 측정값의 부호를 바꿔요. 이 모형은 단순화한 거예요. 실험마다 전극 표면과 용액에 보이지 않는 영향이 있고, 전압계에도 약간의 잡음이 있어요. 그래프와 비교 열은 HL 내용이에요.",

    // Run the experiment > h3
    // Run the experiment > Additional HL > h3
    "Runs to try": "해 볼 실험",

    // Run the experiment > li
    "Zinc and copper at 1.0 mol dm<sup>−3</sup>, with a salt bridge. Take three readings. Which electrode is positive?": "1.0 mol dm<sup>−3</sup>의 아연과 구리를 염다리로 연결하세요. 측정값을 3번 얻으세요. 어느 전극이 양극일까요?",

    // Run the experiment > li
    "Swap the voltmeter leads and take a reading. What changes, and what stays the same?": "전압계 도선을 바꾸고 측정하세요. 무엇이 바뀌고, 무엇이 그대로일까요?",

    // Run the experiment > li
    "Remove the salt bridge. What does the voltmeter show, and why?": "염다리를 빼세요. 전압계는 무엇을 가리키고, 그 이유는 무엇일까요?",

    // Run the experiment > li
    "Take readings for as many pairs as you can at 1.0 mol dm<sup>−3</sup> and use them to put all five metals in order.": "1.0 mol dm<sup>−3</sup>에서 가능한 한 많은 짝을 측정하고, 그 값으로 금속 5가지를 순서대로 나열하세요.",

    // Run the experiment > li
    "Zinc and copper again, with the copper solution diluted to 0.010 mol dm<sup>−3</sup>. Does the voltage go up or down?": "아연과 구리를 다시 쓰되, 구리 용액을 0.010 mol dm<sup>−3</sup>으로 묽게 하세요. 전압은 올라갈까요, 내려갈까요?",

    // Run the experiment > li
    "Copper in both beakers, with 1.0 mol dm<sup>−3</sup> on one side and 0.010 mol dm<sup>−3</sup> on the other. What do you notice?": "두 비커에 모두 구리를 넣고, 한쪽은 1.0 mol dm<sup>−3</sup>, 다른 쪽은 0.010 mol dm<sup>−3</sup>으로 하세요. 무엇을 알 수 있나요?",

    // Run the experiment > Additional HL > h3
    "Electrolysis with copper electrodes (HL)": "구리 전극으로 전기 분해 (HL)",

    // Run the experiment > Additional HL > p
    "Choose the current, the time and the balance, start the electrolysis, then remove, dry and weigh both electrodes. The model is simplified. The clock runs faster than real time.": "전류, 시간, 저울을 고르고 전기 분해를 시작한 뒤, 두 전극을 꺼내 말리고 무게를 재세요. 이 모형은 단순화한 거예요. 시계는 실제보다 빠르게 흘러가요.",

    // Run the experiment > widget > Additional HL > data-title attribute
    "Electrolysis rig": "전기 분해 장치",

    // Run the experiment > widget > Additional HL > figcaption
    "The mass before and after is given with the resolution of the balance you choose. Try a damp electrode, a graphite anode and the more precise balance, and compare the points on the graph with the line where gain equals loss.": "전과 후의 질량은 고른 저울의 분해능에 맞춰 주어져요. 젖은 전극, 흑연 애노드, 더 정밀한 저울을 써 보고, 그래프의 점들을 ‘얻은 질량 = 잃은 질량’인 직선과 비교해 보세요.",

    // Run the experiment > Additional HL > li
    "Copper anode, about 0.40 A, 20 minutes, dried fully. Compare the mass gained with the mass lost.": "구리 애노드, 약 0.40 A, 20분, 완전히 말림. 얻은 질량과 잃은 질량을 비교하세요.",

    // Run the experiment > Additional HL > li
    "Repeat with the balance reading to 0.001 g. How does the agreement look now?": "저울을 0.001 g까지 읽는 것으로 바꿔 반복하세요. 이제 일치하는 정도는 어떤가요?",

    // Run the experiment > Additional HL > li
    "Weigh the electrodes while damp. What happens to the masses?": "전극이 젖은 상태로 무게를 재세요. 질량은 어떻게 될까요?",

    // Run the experiment > Additional HL > li
    "Use a graphite anode. What happens at the anode, to the anode mass, and to the colour of the solution?": "흑연 애노드를 쓰세요. 애노드에서는 무슨 일이 일어나고, 애노드의 질량과 용액의 색은 어떻게 될까요?",

    // Run the experiment > key idea > p
    "The sign of the voltmeter reading depends on how the leads are connected, so always write down which metal has the red lead. A negative reading is not wrong: it means the red lead is on the negative electrode (the anode).": "전압계 눈금의 부호는 도선을 어떻게 연결했는지에 따라 달라지므로, 항상 어느 금속에 빨간 도선을 연결했는지 적어 두세요. 음수 눈금이 틀린 것은 아니에요. 빨간 도선이 음극(애노드)에 연결되어 있다는 뜻이에요.",

    // Processing the data > data-toc attribute
    // Processing the data > h2
    "Processing the data": "데이터 처리",

    // Processing the data > p
    "To find the order of reactivity, take each cell in turn. The electrode with the positive reading for the red lead is the cathode: that metal is less reactive. The other electrode is the anode: that metal is more reactive. Then put the metals in a chain.": "반응성의 순서를 알아내려면 전지를 하나씩 살펴보세요. 빨간 도선 쪽 눈금이 양수인 전극이 캐소드이고, 그 금속은 반응성이 더 작아요. 다른 전극이 애노드이고, 그 금속은 반응성이 더 커요. 그런 다음 금속들을 하나의 사슬로 이어 놓으세요.",

    // Processing the data > table > caption
    "Cells with 1.0 mol dm<sup>−3</sup> solutions and a salt bridge (voltmeter ±0.01 V)": "1.0 mol dm<sup>−3</sup> 용액과 염다리를 쓴 전지(전압계 ±0.01 V)",

    // Processing the data > table > th
    "Red lead on": "빨간 도선 연결",

    // Processing the data > table > th
    "Black lead on": "검은 도선 연결",

    // Processing the data > table > th
    "Reading / V": "측정값 / V",

    // Processing the data > table > td
    "Zn": "Zn",

    // Processing the data > table > td
    "Cu": "Cu",

    // Processing the data > table > td
    "Ag": "Ag",

    // Processing the data > table > td
    "Fe": "Fe",

    // Processing the data > worked example > h3
    "Ranking four metals from voltmeter readings": "전압계 눈금으로 금속 네 가지의 순서 정하기",

    // Processing the data > worked example > p
    "Use the table above. For each cell, identify the anode and the cathode. Then give the order of reactivity of Zn, Fe, Cu and Ag, most reactive first.": "위의 표를 이용하세요. 각 전지에서 애노드와 캐소드를 찾으세요. 그런 다음 Zn, Fe, Cu, Ag를 반응성이 큰 것부터 순서대로 쓰세요.",

    // Processing the data > worked example > data-title attribute
    "Read the sign": "부호 읽기",

    // Processing the data > worked example > p
    "A positive reading means the red lead is on the positive electrode (cathode). A negative reading means it is on the negative electrode (anode).": "눈금이 양수이면 빨간 도선이 양극(캐소드)에 연결된 거예요. 눈금이 음수이면 음극(애노드)에 연결된 거예요.",

    // Processing the data > worked example > maths line
    "Zn/Cu −1.06 V: red on Zn, negative, so Zn is the anode and Cu is the cathode": "Zn/Cu −1.06 V: 빨간 도선이 Zn에 연결, 음수이므로 Zn이 애노드, Cu가 캐소드",

    // Processing the data > worked example > maths line
    "Cu/Ag −0.45 V: Cu is the anode, Ag is the cathode": "Cu/Ag −0.45 V: Cu가 애노드, Ag가 캐소드",

    // Processing the data > worked example > maths line
    "Fe/Zn +0.30 V: red on Fe, positive, so Fe is the cathode and Zn is the anode": "Fe/Zn +0.30 V: 빨간 도선이 Fe에 연결, 양수이므로 Fe가 캐소드, Zn이 애노드",

    // Processing the data > worked example > maths line
    "Fe/Cu −0.76 V: Fe is the anode, Cu is the cathode": "Fe/Cu −0.76 V: Fe가 애노드, Cu가 캐소드",

    // Processing the data > worked example > data-title attribute
    "The anode metal is more reactive": "애노드 금속이 더 반응성이 커요",

    // Processing the data > worked example > p
    "The metal that is oxidized more readily is the more reactive one, so it is the anode.": "더 쉽게 산화되는 금속이 반응성이 더 큰 금속이므로, 그 금속이 애노드예요.",

    // Processing the data > worked example > data-title attribute
    "Make one chain": "하나의 사슬로 만들기",

    // Processing the data > worked example > p
    "Link the pairs so that each metal appears once.": "각 금속이 한 번씩만 나오도록 짝들을 이어 보세요.",

    // Processing the data > worked example > data-title attribute
    "Check against the sizes": "크기와 맞는지 확인하기",

    // Processing the data > worked example > p
    "The bigger the gap in reactivity, the bigger the voltage.": "반응성의 차이가 클수록 전압도 커요.",

    // Processing the data > worked example > maths line
    "Zn–Cu (1.06 V) is bigger than Fe–Cu (0.76 V), as Zn is further from Cu than Fe is": "Zn–Cu(1.06 V)가 Fe–Cu(0.76 V)보다 큰 것은 Zn이 Fe보다 Cu에서 더 멀기 때문",

    // Processing the data > worked example > p
    "Order of reactivity: <b>Zn &gt; Fe &gt; Cu &gt; Ag</b>. In each cell the more reactive metal is the anode (negative), and electrons flow through the wire from it to the less reactive metal.": "반응성 순서: <b>Zn &gt; Fe &gt; Cu &gt; Ag</b>. 각 전지에서 반응성이 더 큰 금속이 애노드(음극)이고, 전자는 도선을 통해 그 금속에서 반응성이 더 작은 금속으로 흘러요.",

    // Processing the data > common mistake > p
    "Do not say “electrons flow through the salt bridge”, and do not choose the cathode by its reading alone without the lead position. Electrons go through the wire. Ions go through the salt bridge.": "“전자가 염다리를 통해 흘러간다”고 쓰면 안 되고, 도선의 연결 위치를 보지 않고 눈금만으로 캐소드를 고르면 안 돼요. 전자는 도선을 따라 이동하고, 이온은 염다리를 통해 이동해요.",

    // Processing the data > try it > p
    "An iron–copper cell with a salt bridge gives a reading of 0.74 V on a voltmeter with an uncertainty of ±0.01 V. Calculate the percentage uncertainty of the reading.": "철–구리 전지에 염다리를 연결했더니 불확도가 ±0.01 V인 전압계가 0.74 V를 가리켰어요. 이 측정값의 백분율 불확도를 계산하세요.",

    // Processing the data > try it > li
    "Percentage uncertainty = absolute uncertainty ÷ reading × 100.": "백분율 불확도 = 절대 불확도 ÷ 측정값 × 100.",

    // Processing the data > try it > maths line
    "% uncertainty = 0.01 ÷ 0.74 × 100 = 1.35 %": "% 불확도 = 0.01 ÷ 0.74 × 100 = 1.35 %",

    // Processing the data > try it > p
    "About 1.4 %. Quote the reading as 0.74 ± 0.01 V.": "약 1.4 %예요. 측정값은 0.74 ± 0.01 V로 나타내요.",

    // Processing the data > Additional HL > h3
    "Comparing with the textbook values (HL)": "교과서의 값과 비교하기 (HL)",

    // Processing the data > worked example > Additional HL > h3
    "Zinc–copper: measured against textbook": "아연–구리: 측정값과 교과서 값 비교",

    // Processing the data > worked example > Additional HL > p
    "Four readings of a zinc–copper cell with 1.0 mol dm<sup>−3</sup> solutions are 1.05 V, 1.07 V, 1.06 V and 1.06 V (voltmeter ±0.01 V). Use E<sup>⦵</sup>(Cu<sup>2+</sup>/Cu) = +0.34 V and E<sup>⦵</sup>(Zn<sup>2+</sup>/Zn) = −0.76 V (textbook values). Calculate the percentage difference from the textbook cell potential and say whether random uncertainty explains it.": "1.0 mol dm<sup>−3</sup> 용액으로 만든 아연–구리 전지를 4번 측정했더니 1.05 V, 1.07 V, 1.06 V, 1.06 V였어요(전압계 ±0.01 V). 교과서 값인 E<sup>⦵</sup>(Cu<sup>2+</sup>/Cu) = +0.34 V와 E<sup>⦵</sup>(Zn<sup>2+</sup>/Zn) = −0.76 V를 쓰세요. 교과서의 전지 전위와 비교해서 백분율 차이를 계산하고, 우연 불확도로 그 차이를 설명할 수 있는지 말하세요.",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Mean of the readings": "측정값의 평균",

    // Processing the data > worked example > Additional HL > p
    "A mean of repeats reduces random error.": "반복 측정값의 평균을 내면 우연 오차가 줄어요.",

    // Processing the data > worked example > Additional HL > maths line
    "mean = (1.05 + 1.07 + 1.06 + 1.06) ÷ 4 = 4.24 ÷ 4 = 1.06 V": "평균 = (1.05 + 1.07 + 1.06 + 1.06) ÷ 4 = 4.24 ÷ 4 = 1.06 V",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Textbook cell potential": "교과서의 전지 전위",

    // Processing the data > worked example > Additional HL > p
    "Copper has the more positive value, so it is the cathode. Zinc is the anode.": "구리의 값이 더 크므로(더 양수이므로) 구리가 캐소드이고, 아연이 애노드예요.",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Percentage difference": "백분율 차이",

    // Processing the data > worked example > Additional HL > p
    "|measured − textbook| ÷ textbook × 100.": "|측정값 − 교과서 값| ÷ 교과서 값 × 100.",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Percentage uncertainty": "백분율 불확도",

    // Processing the data > worked example > Additional HL > p
    "Compare the difference with the uncertainty of the measurement.": "그 차이를 측정의 불확도와 비교하세요.",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Conclusion": "결론",

    // Processing the data > worked example > Additional HL > p
    "The difference (3.6 %) is larger than the uncertainty (0.9 %), and the repeats agree closely.": "차이(3.6 %)가 불확도(0.9 %)보다 크고, 반복 측정값도 서로 잘 일치해요.",

    // Processing the data > worked example > Additional HL > maths line
    "so a <b>systematic error</b> is likely, not just reading error": "따라서 단순한 눈금 읽기 오차가 아니라 <b>계통 오차</b>일 가능성이 커요",

    // Processing the data > worked example > Additional HL > p
    "The measured value, 1.06 V, is 3.6 % below the textbook 1.10 V. This is bigger than the 0.9 % uncertainty, so random reading error does not explain it. Likely causes: the solutions are not exactly standard (concentration, temperature), a film on the zinc, or an effect at the salt bridge.": "측정값 1.06 V는 교과서 값 1.10 V보다 3.6 % 낮아요. 이 차이는 불확도 0.9 %보다 크므로, 눈금을 읽을 때의 우연 오차로는 설명되지 않아요. 가능한 원인은 용액이 정확히 표준 조건(농도, 온도)이 아닌 것, 아연 표면의 막, 염다리에서 생기는 효과예요.",

    // Processing the data > try it > Additional HL > p
    "A copper–silver cell with 1.0 mol dm<sup>−3</sup> solutions reads 0.44 V. Use E<sup>⦵</sup>(Ag<sup>+</sup>/Ag) = +0.80 V and E<sup>⦵</sup>(Cu<sup>2+</sup>/Cu) = +0.34 V (textbook values). Calculate the percentage difference of the measured voltage from E<sup>⦵</sup><sub>cell</sub>.": "1.0 mol dm<sup>−3</sup> 용액으로 만든 구리–은 전지의 눈금이 0.44 V예요. 교과서 값인 E<sup>⦵</sup>(Ag<sup>+</sup>/Ag) = +0.80 V와 E<sup>⦵</sup>(Cu<sup>2+</sup>/Cu) = +0.34 V를 쓰세요. 측정한 전압이 E<sup>⦵</sup><sub>cell</sub>과 얼마나 차이 나는지 백분율 차이를 계산하세요.",

    // Processing the data > try it > Additional HL > li
    "E<sup>⦵</sup><sub>cell</sub> = E<sup>⦵</sup>(cathode) − E<sup>⦵</sup>(anode). Silver is the cathode.": "E<sup>⦵</sup><sub>cell</sub> = E<sup>⦵</sup>(cathode) − E<sup>⦵</sup>(anode). 은이 캐소드예요.",

    // Processing the data > try it > Additional HL > li
    "E<sup>⦵</sup><sub>cell</sub> = 0.46 V. Now use (0.46 − 0.44) ÷ 0.46 × 100.": "E<sup>⦵</sup><sub>cell</sub> = 0.46 V. 이제 (0.46 − 0.44) ÷ 0.46 × 100을 계산하세요.",

    // Processing the data > try it > Additional HL > maths line
    "% difference = (0.46 − 0.44) ÷ 0.46 × 100 = 4.3 %": "% 차이 = (0.46 − 0.44) ÷ 0.46 × 100 = 4.3 %",

    // Processing the data > try it > Additional HL > p
    "About 4 %. The reading itself has a percentage uncertainty of 0.01 ÷ 0.44 × 100 = 2.3 %, so the difference (4.3 %) is larger than the reading uncertainty and is not explained by reading error alone.": "약 4 %예요. 측정값 자체의 백분율 불확도는 0.01 ÷ 0.44 × 100 = 2.3 %이므로, 차이(4.3 %)가 측정값의 불확도보다 커서 눈금 읽기 오차만으로는 설명되지 않아요.",

    // Processing the data > Additional HL > h3
    "Electrolysis: gain at the cathode, loss at the anode (HL)": "전기 분해: 캐소드는 얻고 애노드는 잃어요 (HL)",

    // Processing the data > table > Additional HL > caption
    "Copper electrodes in copper(II) sulfate solution, 0.40 A for 20 minutes (balance ±0.01 g)": "황산 구리(II) 수용액 속 구리 전극, 0.40 A, 20분(저울 ±0.01 g)",

    // Processing the data > table > Additional HL > th
    "Electrode": "전극",

    // Processing the data > table > Additional HL > th
    "Mass before / g": "전 질량 / g",

    // Processing the data > table > Additional HL > th
    "Mass after / g": "후 질량 / g",

    // Processing the data > table > Additional HL > th
    "cathode": "캐소드",

    // Processing the data > table > Additional HL > th
    "anode": "애노드",

    // Processing the data > worked example > Additional HL > h3
    "Does the cathode gain what the anode loses?": "캐소드가 얻은 만큼 애노드가 잃을까요?",

    // Processing the data > worked example > Additional HL > p
    "Use the table. Calculate the change in mass of each electrode, the uncertainty of each change, and say whether the gain and the loss agree within the uncertainty.": "표를 이용하세요. 각 전극의 질량 변화와 각 변화의 불확도를 계산하고, 얻은 질량과 잃은 질량이 불확도 범위 안에서 일치하는지 말하세요.",

    // Processing the data > worked example > Additional HL > data-title attribute
    "The changes": "변화량",

    // Processing the data > worked example > Additional HL > p
    "The change is after minus before.": "변화량은 나중 값에서 처음 값을 뺀 거예요.",

    // Processing the data > worked example > Additional HL > maths line
    "cathode: 6.67 − 6.52 = +0.15 g": "캐소드: 6.67 − 6.52 = +0.15 g",

    // Processing the data > worked example > Additional HL > maths line
    "anode: 6.31 − 6.48 = −0.17 g": "애노드: 6.31 − 6.48 = −0.17 g",

    // Processing the data > worked example > Additional HL > data-title attribute
    "The uncertainties": "불확도",

    // Processing the data > worked example > Additional HL > p
    "A difference of two readings: add the absolute uncertainties, 0.01 + 0.01.": "두 측정값의 차이이므로 절대 불확도를 더해요: 0.01 + 0.01.",

    // Processing the data > worked example > Additional HL > maths line
    "cathode: 0.15 ± 0.02 g (13 %); anode: 0.17 ± 0.02 g (12 %)": "캐소드: 0.15 ± 0.02 g (13 %); 애노드: 0.17 ± 0.02 g (12 %)",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Compare": "비교",

    // Processing the data > worked example > Additional HL > p
    "The two ranges 0.13–0.17 g and 0.15–0.19 g overlap.": "두 범위 0.13–0.17 g과 0.15–0.19 g이 겹쳐요.",

    // Processing the data > worked example > Additional HL > maths line
    "difference = 0.17 − 0.15 = 0.02 g, about 12 % of the loss": "차이 = 0.17 − 0.15 = 0.02 g, 잃은 질량의 약 12 %",

    // Processing the data > worked example > Additional HL > data-title attribute
    "Explain": "설명",

    // Processing the data > worked example > Additional HL > p
    "Copper lost at the anode as Cu<sup>2+</sup> is the copper gained at the cathode.": "애노드에서 Cu<sup>2+</sup>로 잃은 구리가 캐소드에서 얻은 구리예요.",

    // Processing the data > worked example > Additional HL > maths line
    "anode: Cu → Cu<sup>2+</sup> + 2e<sup>−</sup>; cathode: Cu<sup>2+</sup> + 2e<sup>−</sup> → Cu": "anode: Cu → Cu<sup>2+</sup> + 2e<sup>−</sup>; cathode: Cu<sup>2+</sup> + 2e<sup>−</sup> → Cu",

    // Processing the data > worked example > Additional HL > p
    "The cathode gains 0.15 ± 0.02 g and the anode loses 0.17 ± 0.02 g. They agree within the uncertainty of the balance. The loss being a little bigger is typical: small pieces of copper flake off the anode and fall to the bottom of the beaker.": "캐소드는 0.15 ± 0.02 g을 얻고 애노드는 0.17 ± 0.02 g을 잃어요. 저울의 불확도 범위 안에서 일치해요. 잃은 질량이 조금 더 큰 것은 흔한 일이에요. 애노드에서 작은 구리 조각이 떨어져 나와 비커 바닥에 가라앉기 때문이에요.",

    // Processing the data > not needed for IB > Additional HL > p
    "Calculating the mass of copper from the charge, <i>Q</i> = <i>It</i>, and the Faraday constant is not required in the current IB course. If you want to check your results anyway: 0.40 A for 1200 s is 480 C, which is 480 ÷ 96 500 = 5.0 × 10<sup>−3</sup> mol of electrons, so 2.5 × 10<sup>−3</sup> mol of copper, or 0.16 g (taking M = 63.5 g mol<sup>−1</sup>). Your masses should be close to this.": "전하량 <i>Q</i> = <i>It</i>와 패러데이 상수로 구리의 질량을 계산하는 것은 현재 IB 과정에서 요구하지 않아요. 그래도 결과를 확인해 보고 싶다면: 0.40 A로 1200 s 동안 흐른 전하량은 480 C이고, 이는 480 ÷ 96 500 = 5.0 × 10<sup>−3</sup> mol의 전자이므로 구리는 2.5 × 10<sup>−3</sup> mol, 즉 0.16 g이에요(M = 63.5 g mol<sup>−1</sup>으로 계산). 여러분이 얻은 질량은 이 값에 가까워야 해요.",

    // Uncertainties > data-toc attribute
    // Uncertainties > h2
    "Uncertainties": "불확도",

    // Uncertainties > p
    "A digital voltmeter that shows two decimal places has an uncertainty of ±0.01 V. A reading of 1.06 V has a percentage uncertainty of 0.01 ÷ 1.06 × 100 = 0.9 %. A small reading has a larger percentage uncertainty: 0.31 ± 0.01 V is 3.2 %. The sign of a reading carries information but not uncertainty.": "소수점 아래 2자리까지 나타내는 디지털 전압계의 불확도는 ±0.01 V예요. 1.06 V라는 측정값의 백분율 불확도는 0.01 ÷ 1.06 × 100 = 0.9 %예요. 작은 측정값은 백분율 불확도가 더 커요: 0.31 ± 0.01 V는 3.2 %예요. 측정값의 부호는 정보를 주지만 불확도에는 영향이 없어요.",

    // Uncertainties > table > caption
    "Uncertainties in this lab": "이 실험의 불확도",

    // Uncertainties > table > th
    "Quantity": "양",

    // Uncertainties > table > th
    "Value": "값",

    // Uncertainties > table > th
    "How the uncertainty is found": "불확도를 구하는 방법",

    // Uncertainties > table > th
    "Cell voltage": "전지의 전압",

    // Uncertainties > table > td
    "the smallest division of the digital display": "디지털 표시창의 가장 작은 눈금",

    // Uncertainties > table > th
    "Mean of repeats": "반복 측정값의 평균",

    // Uncertainties > table > td
    "the spread of the readings (here 1.05 to 1.07) is the same size as the instrument uncertainty": "측정값이 퍼진 범위(여기서는 1.05에서 1.07)가 기기의 불확도와 같은 크기",

    // Uncertainties > table > Additional HL > th
    "Mass gained by the cathode": "캐소드가 얻은 질량",

    // Uncertainties > table > Additional HL > td
    "a difference of two weighings: add 0.01 + 0.01": "두 번 잰 무게의 차이: 0.01 + 0.01을 더함",

    // Uncertainties > table > Additional HL > th
    "Same, with a 0.001 g balance": "0.001 g 저울을 쓸 때",

    // Uncertainties > table > Additional HL > td
    "0.001 + 0.001; the percentage uncertainty falls from 13 % to 1.3 %": "0.001 + 0.001. 백분율 불확도가 13 %에서 1.3 %로 줄어듦",

    // Uncertainties > p
    "The rule for a sum or a difference is to add the absolute uncertainties. A difference of two numbers that are close together has a large percentage uncertainty, which is why a small mass change on a balance reading to 0.01 g is poorly known.": "합이나 차의 불확도는 절대 불확도를 더해서 구해요. 서로 가까운 두 수의 차는 백분율 불확도가 크므로, 0.01 g까지 읽는 저울로 잰 작은 질량 변화는 정확히 알기 어려워요.",

    // Uncertainties > h3
    "Is the difference real?": "차이가 진짜일까요?",

    // Uncertainties > p
    "Compare the percentage difference between the measured and the expected value with the percentage uncertainty of the measurement.": "측정값과 기대값 사이의 백분율 차이를 측정의 백분율 불확도와 비교하세요.",

    // Uncertainties > li
    "If the difference is smaller than the uncertainty, the result agrees with the expected value within the uncertainty.": "차이가 불확도보다 작으면, 불확도 범위 안에서 결과가 기대값과 일치해요.",

    // Uncertainties > li
    "If the difference is larger and the repeats agree with one another, suspect a systematic error and say which way it moves the result.": "차이가 더 크고 반복 측정값이 서로 일치하면 계통 오차를 의심하고, 그 오차가 결과를 어느 쪽으로 움직이는지 말하세요.",

    // Uncertainties > exam tip (shown in English + translation) > p
    "Give an absolute uncertainty to one significant figure and quote the value to the same decimal place: 1.06 ± 0.01 V, not 1.060 ± 0.01 V. When asked whether random error explains a difference, compare the two percentages and say which is larger.": "절대 불확도는 유효 숫자 1자리로 나타내고, 값은 같은 소수 자리까지 써요: 1.060 ± 0.01 V가 아니라 1.06 ± 0.01 V. 우연 오차로 차이가 설명되는지 물으면 두 백분율을 비교해서 어느 쪽이 더 큰지 말하세요.",

    // Evaluation: errors and improvements > data-toc attribute
    // Evaluation: errors and improvements > table > caption
    "Errors and improvements": "오차와 개선",

    // Evaluation: errors and improvements > h2
    "Evaluation: errors and improvements": "평가: 오차와 개선",

    // Evaluation: errors and improvements > p
    "<dfn data-def=\"Errors that scatter readings unpredictably above and below the true value. Repeating and averaging reduces their effect.\">Random errors</dfn> scatter readings both ways, so repeating and taking a mean reduces them. <dfn data-def=\"Errors that shift every reading in the same direction, for example an oxide film that lowers a cell voltage each time. Repeating does not reduce them.\">Systematic errors</dfn> push every reading the same way, so repeats do not help. You must change the method or the apparatus.": "<dfn data-def=\"측정값을 참값의 위아래로 예측할 수 없게 흩어지게 하는 오차. 반복하고 평균을 내면 그 영향이 줄어요.\">우연 오차 <span class=\"en-term\">(random errors)</span></dfn>는 측정값을 양쪽으로 흩어지게 하므로, 반복해서 평균을 내면 줄어요. <dfn data-def=\"모든 측정값을 같은 방향으로 치우치게 하는 오차. 예를 들어 산화물 막이 전지의 전압을 매번 낮춘다. 반복해도 줄지 않아요.\">계통 오차 <span class=\"en-term\">(systematic errors)</span></dfn>는 모든 측정값을 같은 쪽으로 밀기 때문에 반복해도 도움이 되지 않아요. 방법이나 기구를 바꿔야 해요.",

    // Evaluation: errors and improvements > data-def attribute
    "Errors that scatter readings unpredictably above and below the true value. Repeating and averaging reduces their effect.": "측정값을 참값의 위아래로 예측할 수 없게 흩어지게 하는 오차. 반복하고 평균을 내면 그 영향이 줄어요.",

    // Evaluation: errors and improvements > data-def attribute
    "Errors that shift every reading in the same direction, for example an oxide film that lowers a cell voltage each time. Repeating does not reduce them.": "모든 측정값을 같은 방향으로 치우치게 하는 오차. 예를 들어 산화물 막이 전지의 전압을 매번 낮춘다. 반복해도 줄지 않아요.",

    // Evaluation: errors and improvements > table > th
    "Source of error": "오차의 원인",

    // Evaluation: errors and improvements > table > th
    "Type and effect on the result": "종류와 결과에 미치는 영향",

    // Evaluation: errors and improvements > table > th
    "Realistic improvement": "현실적인 개선 방법",

    // Evaluation: errors and improvements > table > td
    "Oxide film on the metal, especially magnesium": "금속 표면의 산화물 막, 특히 마그네슘",

    // Evaluation: errors and improvements > table > td
    "Systematic. The metal looks less reactive, so the cell voltage is lower than expected.": "계통 오차. 금속의 반응성이 실제보다 작아 보여서 전지의 전압이 기대보다 낮아요.",

    // Evaluation: errors and improvements > table > td
    "Rub the strip with emery paper and rinse it just before use.": "사용하기 직전에 사포로 문지르고 헹구세요.",

    // Evaluation: errors and improvements > table > td
    "Iron(II) solution partly oxidized by air to iron(III)": "공기에 산화되어 일부가 철(III)이 된 철(II) 용액",

    // Evaluation: errors and improvements > table > td
    "Systematic. The half-cell is not what you think it is, so voltages with iron are off.": "계통 오차. 반쪽 전지가 생각한 것과 달라서 철을 쓴 전압이 어긋나요.",

    // Evaluation: errors and improvements > table > td
    "Use freshly made iron(II) solution.": "새로 만든 철(II) 용액을 쓰세요.",

    // Evaluation: errors and improvements > table > td
    "Solutions not exactly 1.0 mol dm<sup>−3</sup>, or not at 298 K": "용액이 정확히 1.0 mol dm<sup>−3</sup>이 아니거나 298 K가 아닌 경우",

    // Evaluation: errors and improvements > table > td
    "Systematic. The voltage differs from the standard value (lower concentration of the cathode ion lowers it).": "계통 오차. 전압이 표준값과 달라져요(캐소드 이온의 농도가 낮으면 전압이 낮아져요).",

    // Evaluation: errors and improvements > table > td
    "Make solutions carefully from the same stock; record the room temperature.": "같은 원액으로 용액을 신중하게 만들고, 실온을 기록하세요.",

    // Evaluation: errors and improvements > table > td
    "Salt bridge dried out, contaminated, or too narrow": "염다리가 말랐거나, 오염됐거나, 너무 좁은 경우",

    // Evaluation: errors and improvements > table > td
    "Systematic and random. A high resistance and a small junction voltage make the reading low or drifting.": "계통 오차와 우연 오차. 저항이 크고 접합부 전압이 작아서 눈금이 낮거나 계속 변해요.",

    // Evaluation: errors and improvements > table > td
    "Use a fresh, well-soaked strip each time and keep the ends in the solutions.": "매번 새 거름종이 띠를 충분히 적셔서 쓰고, 양 끝을 용액에 담가 두세요.",

    // Evaluation: errors and improvements > table > td
    "Reading taken before it is steady": "눈금이 안정되기 전에 측정한 경우",

    // Evaluation: errors and improvements > table > td
    "Random. Readings drift for the first seconds.": "우연 오차. 처음 몇 초 동안 눈금이 변해요.",

    // Evaluation: errors and improvements > table > td
    "Wait for a steady value, and repeat three times.": "안정된 값이 될 때까지 기다리고, 3번 반복하세요.",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Small pieces of copper fall off the anode": "애노드에서 작은 구리 조각이 떨어져 나감",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Systematic. The anode loses more mass than the cathode gains.": "계통 오차. 애노드가 잃은 질량이 캐소드가 얻은 질량보다 커져요.",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Filter and weigh any sludge, or use a longer, gentler run.": "가라앉은 찌꺼기를 걸러서 무게를 재거나, 더 길고 약한 전류로 실험하세요.",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Deposit rubbed off the cathode when it is rinsed, or electrodes weighed damp": "헹굴 때 캐소드의 석출물이 떨어져 나간 경우, 또는 젖은 채로 전극의 무게를 잰 경우",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Systematic. Damp electrodes read too heavy; lost deposit makes the gain too small.": "계통 오차. 젖은 전극은 더 무겁게 측정되고, 석출물을 잃으면 얻은 질량이 작게 나와요.",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Rinse gently, dry fully with propanone and warm air, and weigh when dry.": "살살 헹구고, propanone과 따뜻한 바람으로 완전히 말린 뒤 마른 상태에서 무게를 재세요.",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Balance reads to 0.01 g for a change of 0.15 g": "0.15 g의 변화를 0.01 g까지 읽는 저울로 잰 경우",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Random. The percentage uncertainty is about 13 %.": "우연 오차. 백분율 불확도가 약 13 %예요.",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Use a balance reading to 0.001 g, or a longer time or a higher current.": "0.001 g까지 읽는 저울을 쓰거나, 시간을 늘리거나 전류를 높이세요.",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Current drifts during the run": "실험하는 동안 전류가 변함",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Random. The mass deposited is not for the mean current you assumed.": "우연 오차. 석출된 질량이 가정한 평균 전류에 해당하는 값이 아니에요.",

    // Evaluation: errors and improvements > table > Additional HL > td
    "Adjust the resistor and record the current regularly, then use the mean.": "저항을 조절하고 전류를 규칙적으로 기록한 뒤 평균을 쓰세요.",

    // Evaluation: errors and improvements > common mistake > p
    "“Human error” or “use more accurate equipment” earns no marks. Name the error, say which way it moves the result, and give an improvement that fixes that error.": "“사람의 실수”나 “더 정확한 장비를 사용한다”는 답은 점수를 받지 못해요. 오차의 이름을 쓰고, 그 오차가 결과를 어느 쪽으로 움직이는지 말하고, 그 오차를 해결하는 개선 방법을 쓰세요.",

    // Exam practice > data-toc attribute
    // Exam practice > h2
    "Exam practice": "연습 문제",

    // Exam practice > p
    "These questions are in the style of Paper 1B: they are built on the experiment you have just done. Questions marked HL are Additional HL. Work on paper first, then check.": "이 문제들은 Paper 1B 유형으로, 방금 한 실험을 바탕으로 해요. HL로 표시된 문제는 추가 HL 내용이에요. 먼저 종이에 풀어 보고 확인하세요.",

    // Exam practice > data-title attribute
    "Lab 16 exam practice": "실험 16 연습 문제",

    // Exam practice > not needed for IB > p
    "You do not need to use the Nernst equation or calculate the effect of concentration on a cell voltage: the concentration effect here is a trend only. Calculations with charge, current and the Faraday constant are not in the current IB course. For standard electrode potentials, use the values you are given in the question.": "네른스트 식을 쓰거나 농도가 전지 전압에 미치는 영향을 계산할 필요는 없어요. 여기서 농도의 영향은 경향만 다뤄요. 전하량, 전류, 패러데이 상수를 이용한 계산은 현재 IB 과정에 없어요. 표준 전극 전위는 문제에 주어진 값을 쓰세요.",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Magnesium, Mg": "마그네슘, Mg",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Zinc, Zn": "아연, Zn",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Iron, Fe": "철, Fe",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Copper, Cu": "구리, Cu",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Silver, Ag": "은, Ag",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "1.0 mol dm⁻³": "1.0 mol dm⁻³",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "0.10 mol dm⁻³": "0.10 mol dm⁻³",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "0.010 mol dm⁻³": "0.010 mol dm⁻³",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Left half-cell: metal": "왼쪽 반쪽 전지: 금속",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Left half-cell: ion concentration": "왼쪽 반쪽 전지: 이온 농도",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Right half-cell: metal": "오른쪽 반쪽 전지: 금속",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Right half-cell: ion concentration": "오른쪽 반쪽 전지: 이온 농도",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Salt bridge": "염다리",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Filter paper soaked in KNO₃(aq)": "KNO₃(aq)에 적신 거름종이",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "None (circuit not complete)": "없음 (회로가 완성되지 않음)",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Take reading": "측정",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Swap voltmeter leads": "전압계 도선 바꾸기",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Show analysis": "분석 보기",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "New run": "새 실험",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Voltmeter": "전압계",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Leads": "도선",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Readings": "측정값",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Order so far": "지금까지의 순서",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Apparatus: two beakers, each with a metal strip in a solution of its own ions, joined by a salt bridge and by a wire through a voltmeter. After you press Take reading with the analysis shown, the drawing marks the anode and cathode and the direction of electron flow.": "장치: 비커 2개에 각각 자신의 이온이 든 용액과 금속 조각이 들어 있고, 염다리와 전압계가 달린 도선으로 연결되어 있어요. 분석이 표시된 상태에서 ‘측정’ 버튼을 누르면, 그림에 애노드와 캐소드, 전자의 이동 방향이 표시돼요.",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "{v} V": "{v} V",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "No salt bridge: the circuit is broken, so no current can flow.": "염다리가 없어요: 회로가 끊겨서 전류가 흐를 수 없어요.",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "red lead on the right electrode, black lead on the left": "빨간 도선은 오른쪽 전극, 검은 도선은 왼쪽 전극",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "red lead on the left electrode, black lead on the right": "빨간 도선은 왼쪽 전극, 검은 도선은 오른쪽 전극",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "{order} (from 1 pair with 1.0 mol dm⁻³ solutions; the most reactive metal is first)": "{order} (1.0 mol dm⁻³ 용액 1쌍으로 구함. 반응성이 가장 큰 금속이 맨 앞)",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "{order} (from {n} pairs with 1.0 mol dm⁻³ solutions; the most reactive metal is first)": "{order} (1.0 mol dm⁻³ 용액 {n}쌍으로 구함. 반응성이 가장 큰 금속이 맨 앞)",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Record some readings for different metals, all at 1.0 mol dm⁻³ with a salt bridge.": "염다리를 연결하고 모두 1.0 mol dm⁻³인 여러 금속의 측정값을 기록하세요.",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Hide analysis": "분석 숨기기",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Raw data: voltmeter readings": "원자료: 전압계 측정값",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Run": "회차",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Left half-cell": "왼쪽 반쪽 전지",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Right half-cell": "오른쪽 반쪽 전지",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Voltmeter reading / V": "전압계 측정값 / V",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "±0.01 V": "±0.01 V",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Positive electrode (cathode)": "양극 (캐소드)",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Negative electrode (anode)": "음극 (애노드)",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Textbook ΔE⦵ / V": "교과서의 ΔE⦵ / V",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Difference from textbook / %": "교과서 값과의 차이 / %",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "No readings yet. Press Take reading.": "아직 측정값이 없어요. ‘측정’ 버튼을 누르세요.",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "yes": "예",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "none": "없음",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Graph of measured cell voltage against textbook cell voltage for the readings with 1.0 mol dm⁻³ solutions. The line shows where perfect agreement would fall.": "1.0 mol dm⁻³ 용액으로 측정한 값에 대해, 측정한 전지 전압을 교과서의 전지 전압에 대해 나타낸 그래프. 직선은 완전히 일치할 때의 위치를 나타내요.",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Textbook E⦵ difference / V": "교과서의 E⦵ 차이 / V",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Measured cell voltage / V": "측정한 전지 전압 / V",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "perfect agreement": "완전 일치",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "your readings": "내 측정값",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "cathode (+)": "캐소드 (+)",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "anode (−)": "애노드 (−)",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "salt bridge": "염다리",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "no salt bridge": "염다리 없음",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "red": "빨강",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "black": "검정",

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
    "Anode (positive electrode)": "애노드 (양극)",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Copper": "구리",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Graphite (inert)": "흑연 (비활성)",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Current setting": "전류 설정",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "about 0.20 A": "약 0.20 A",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "about 0.40 A": "약 0.40 A",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "about 0.60 A": "약 0.60 A",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Time": "시간",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "10 min": "10분",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "20 min": "20분",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "30 min": "30분",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Balance": "저울",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "2 d.p., ±0.01 g": "소수점 아래 2자리, ±0.01 g",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "3 d.p., ±0.001 g": "소수점 아래 3자리, ±0.001 g",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Before weighing again": "다시 무게를 재기 전에",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Rinse, then dry fully with propanone and warm air": "헹군 뒤 propanone과 따뜻한 바람으로 완전히 말림",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Rinse with water and weigh at once (damp)": "물로 헹구고 바로 무게를 잼 (젖은 상태)",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Start electrolysis": "전기 분해 시작",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Skip to the end": "끝으로 건너뛰기",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Remove, dry and weigh the electrodes": "전극을 꺼내 말리고 무게 재기",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "New electrodes": "새 전극",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Clear table": "표 지우기",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Ammeter": "전류계",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Mean current": "평균 전류",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Cathode before": "전 캐소드",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Anode before": "전 애노드",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Observations": "관찰",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Apparatus: a beaker of blue copper(II) sulfate solution with two electrodes connected to a direct-current supply through an ammeter. The negative electrode is the cathode and the positive electrode is the anode. Arrows show the direction of electron flow in the wire and the movement of copper ions.": "장치: 파란 황산 구리(II) 수용액이 든 비커에 전극 2개가 담겨 있고, 전류계를 거쳐 직류 전원 장치에 연결되어 있어요. 음극이 캐소드이고 양극이 애노드예요. 화살표는 도선에서 전자가 이동하는 방향과 구리 이온이 움직이는 방향을 나타내요.",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "{m} min {s} s": "{m}분 {s}초",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "0.00 A": "0.00 A",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "{i} A": "{i} A",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "not yet": "아직 아님",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "{m} g": "{m} g",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Both electrodes have been weighed and cleaned. The solution is blue. Start the electrolysis.": "두 전극의 무게를 재고 닦았어요. 용액은 파란색이에요. 전기 분해를 시작하세요.",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Cathode: pink-brown copper deposit. Anode: thinner, dull surface, with a little dark copper sludge on the bottom of the beaker. The solution is just as blue as before.": "캐소드: 분홍빛 갈색의 구리가 석출돼요. 애노드: 더 얇아지고 표면이 흐려지며, 비커 바닥에 어두운 구리 찌꺼기가 조금 생겨요. 용액은 전과 똑같이 파란색이에요.",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Cathode: pink-brown copper deposit. Anode: unchanged, but bubbles of a colourless gas formed on it (oxygen). The blue solution is paler.": "캐소드: 분홍빛 갈색의 구리가 석출돼요. 애노드: 변화는 없지만 표면에 무색 기체(산소)의 기포가 생겨요. 파란색 용액이 더 옅어져요.",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Cathode: a pink-brown layer is forming. Anode: the surface turns dull. The solution stays blue.": "캐소드: 분홍빛 갈색의 층이 생기고 있어요. 애노드: 표면이 흐려져요. 용액은 파란색 그대로예요.",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Cathode: a pink-brown layer is forming. Anode: bubbles of gas. The blue colour fades slowly.": "캐소드: 분홍빛 갈색의 층이 생기고 있어요. 애노드: 기체 기포가 생겨요. 파란색이 서서히 옅어져요.",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Pause": "일시 정지",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Continue": "계속",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Run finished": "실험 끝",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Raw data: masses of the electrodes": "원자료: 전극의 질량",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Anode": "애노드",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Mean current / A": "평균 전류 / A",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "±0.01 A": "±0.01 A",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Time / min": "시간 / 분",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Cathode before / g": "전 캐소드 / g",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Cathode after / g": "후 캐소드 / g",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Cathode change / g": "캐소드 변화 / g",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Anode before / g": "전 애노드 / g",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Anode after / g": "후 애노드 / g",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Anode change / g": "애노드 변화 / g",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "No results yet. Run the electrolysis, then remove, dry and weigh the electrodes.": "아직 결과가 없어요. 전기 분해를 한 뒤 전극을 꺼내 말리고 무게를 재세요.",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "copper": "구리",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "graphite": "흑연",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "gain = loss": "얻은 질량 = 잃은 질량",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "copper anode": "구리 애노드",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "graphite anode": "흑연 애노드",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Graph of the mass gained by the cathode against the mass lost by the anode for each run. The line shows where the two would be equal.": "각 실험에서 캐소드가 얻은 질량을 애노드가 잃은 질량에 대해 나타낸 그래프. 직선은 두 질량이 같을 때의 위치를 나타내요.",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Mass lost by the anode / g": "애노드가 잃은 질량 / g",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "Mass gained by the cathode / g": "캐소드가 얻은 질량 / g",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "DC supply": "직류 전원",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "cathode (−)": "캐소드 (−)",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "anode (+)": "애노드 (+)",

    // widget string (assets/js/widgets-lab-electrochem.js)
    "CuSO₄(aq)": "CuSO₄(aq)",

  }
});
